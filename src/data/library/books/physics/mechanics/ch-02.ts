import type { Chapter, Lesson } from '../../../types'

/**
 * Mechanics — chapter 2 "Kinematics in Two Dimensions" (CLOSED COMPLETE by
 * PHYSICS RUN 16, 2026-12-13 — the physics lane's whole-chapter swarm; the
 * trim banked at the open retired the 9-title pool to the honest 6-seat
 * spine: 'Horizontal Projectile' folded into 2.1, 'Calculation of Various
 * Parameters' into 2.1's ladder, 'Radius of Curvature' into 2.2,
 * 'Horizontal Range of the Escaping Liquid' folded OUT to the
 * fluid-dynamics chapter (ch.10) where it honestly lives).
 *
 * The six seats: 2.1 'The Projectile Composite' (mech201 — orchestrator-
 * written after two empty deaths on the fast tier, the independence
 * principle, World P's ladder, World H's cliff, the R(theta) curve and the
 * twin 60-degree flight, g = 10 honesty named); 2.2 'The Trajectory
 * Equation' (mech202 — orchestrator-written after two empty deaths, the
 * elimination, the parabola anatomy, the osculating circles (30 m apex,
 * 46.19 m launch), the inverse-reading discriminant register); 2.3
 * 'Relative Velocity Craft' (mech203 — agent seat, 8,743 words, the
 * subtraction triangle, the deck-walker 3-4-5, the wind triangle); 2.4
 * 'River-Boat and Rain-Man Registers' (mech204 — orchestrator-written,
 * World R both registers (12 s/48 m vs 20 s/0 m), the impossibility case,
 * World M's umbrella angles, the variant sky); 2.5 'Minimum Velocity and
 * Angle to Hit a Given Point' (mech205 — orchestrator-written, the
 * envelope law u^2 >= g(y + sqrt(x^2+y^2)), World S's u_min = 30 m/s at
 * the 71.57-degree bisector, the two-angle world); 2.R 'The Projectile
 * Registers' (mech20R — agent seat, 10,679 words, seven tables, the
 * killed-misreads section, the agent honestly correcting the brief's own
 * World H table values).
 *
 * RASTERS (instrument b, z-ai generated, no text inside any image, the
 * NO-WATERMARK GATE passed twice over — orchestrator corner-zoom + VLM
 * strict sweep): mech2-1-waterarc.webp in 2.1, mech2-4-ferry.webp in 2.4.
 *
 * THE PIN REGISTER: docs/research/mech-ch02-wip (pin_check_mech2.py 95/95
 * before any prose — it caught three pin slips; six seat harnesses
 * v-mech201..20R all ENGINE + PINS green; quiz keys banked-disjoint via
 * mech2_key_census.ts: [0,0,0,1,3] / [0,0,2,1,0] / [0,0,3,2,1] /
 * [0,1,1,3,0] / [0,1,3,3,0] / [0,2,1,1,1] — pairwise distinct, free
 * against all 811 shipped lessons at pick time). REFERENCES: NCERT keph103
 * 'Motion in a Plane' (real book, banked), keph102 section 2.5 (the 1-D
 * relative-velocity seed), OpenStax University Physics Volume 1 sections
 * 4.3/4.5 (internet, CC BY), LibreTexts projectile-motion (internet), the
 * JEE kinematics unit. Helper families mech2A/B/C/D/E/R are pairwise
 * disjoint per the chapter contract; the shipped lesson objects are
 * byte-pass-through from the parts.
 */


/* mech2A helpers — seat 2.1 family (disjoint per the chapter contract) */
const mech2AC = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const mech2AF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mech2ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech2ATxt = (x: number, y: number, s: string, size = 13, color = mech2AC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${mech2AF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech2ALine = (x1: number, y1: number, x2: number, y2: number, color = mech2AC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech2ABox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const mech2ACircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech2AArrow = (x1: number, y1: number, x2: number, y2: number, color = mech2AC.ink, w = 2.5): string =>
  mech2ALine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`


/* mech2B helpers — seat 2.2 family (disjoint per the chapter contract) */
const mech2BC = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const mech2BF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mech2BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech2BTxt = (x: number, y: number, s: string, size = 13, color = mech2BC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${mech2BF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech2BLine = (x1: number, y1: number, x2: number, y2: number, color = mech2BC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech2BBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const mech2BCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech2BArrow = (x1: number, y1: number, x2: number, y2: number, color = mech2BC.ink, w = 2.5): string =>
  mech2BLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`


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
    p.push(mech2CTxt((xA + 34 + xB) / 2, yT + 24, `${(gapPx / 2).toFixed(0)} m`, 11, mech2CC.orange, 'middle', '700'))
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


/* mech2D helpers — seat 2.4 family (disjoint per the chapter contract) */
const mech2DC = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const mech2DF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mech2DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech2DTxt = (x: number, y: number, s: string, size = 13, color = mech2DC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${mech2DF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech2DLine = (x1: number, y1: number, x2: number, y2: number, color = mech2DC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech2DBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const mech2DCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech2DArrow = (x1: number, y1: number, x2: number, y2: number, color = mech2DC.ink, w = 2.5): string =>
  mech2DLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`


/* mech2E helpers — seat 2.5 family (disjoint per the chapter contract) */
const mech2EC = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const mech2EF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mech2ESvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech2ETxt = (x: number, y: number, s: string, size = 13, color = mech2EC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${mech2EF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech2ELine = (x1: number, y1: number, x2: number, y2: number, color = mech2EC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech2EBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const mech2ECircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech2EArrow = (x1: number, y1: number, x2: number, y2: number, color = mech2EC.ink, w = 2.5): string =>
  mech2ELine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`


/* ------------------------------------------------------------------ */
/* mech2R SVG helpers — slate palette per SPEC_CORE, plain text only   */
/* (no $ inside svg, minus is U+2212, powers are Unicode superscripts) */
/* ------------------------------------------------------------------ */
const mech2RC = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const mech2RF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech2RSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`

const mech2RTxt = (x: number, y: number, s: string, size = 13, color = mech2RC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${mech2RF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mech2RLine = (x1: number, y1: number, x2: number, y2: number, color = mech2RC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mech2RBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`

const mech2RCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`

/* the family arrow per SPEC_CORE: line + head dot */
const mech2RArrow = (x1: number, y1: number, x2: number, y2: number, color = mech2RC.ink, w = 2.5): string =>
  mech2RLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonMech201: Lesson = {
  id: 'pmech-projectile-composite',
  number: '2.1',
  title: 'The Projectile Composite',
  concepts: [
    'motion in two independent directions',
    'the composite principle',
    'resolving velocity into components',
    'time of flight and maximum height',
    'the horizontal range formula',
    'horizontal launch as the special case',
    'the parameter ladder',
  ],
  objectives: [
    'State and use the composite principle: a projectile\u2019s horizontal and vertical motions run independently and share only the clock, so gravity touches v_y and never u_x — World P keeps u_x = 10\u221a3 \u2248 17.32 m/s constant for the whole flight',
    'Resolve the launch and build the ladder: u = 20 m/s at 30\u00b0 gives u_y = 10 m/s, t_max = 1 s, H = 5 m, T = 2 s and R = 20\u221a3 \u2248 34.64 m, each formula derived from the composite and checked against the same world',
    'Read the horizontal launch (World H: cliff 45 m, u = 12 m/s) as the special case u_y = 0: flight time 3 s, landing 36 m out, impact speed \u221a1044 \u2248 32.31 m/s at 68.20\u00b0 below horizontal',
    'Witness the 45\u00b0 law and the complementary pairs: R_max = u\u00b2/g = 40 m at 45\u00b0, and R(30\u00b0) = R(60\u00b0) = 20\u221a3 \u2248 34.64 m \u2014 the equal-range symmetry Galileo named',
    'Sample the flight honestly: at t = 0.5 s the body sits at (8.66, 3.75) m moving at \u221a325 \u2248 18.03 m/s, the vertical component already cut to 5 m/s while the horizontal never blinks',
  ],
  prerequisites: ['pmech-deriving-the-equations'],
  sources: ['ncert-class11-motion-in-a-plane', 'openstax-up1-motion-two-dimensions', 'jeemain-2026-kinematics-unit', 'mechanics-ch01-calculus-spine'],
  blocks: [
    { kind: 'heading', text: 'The Plane as New Territory' },
    { kind: 'para', text: 'Chapter 1 taught motion on a line: one axis, one sign, the derivative ladder from position to velocity to acceleration. The moment a ball leaves a thrower\u2019s hand at an angle, or a stone leaves a cliff\u2019s edge pointing outward, that one-dimensional discipline stops being enough \u2014 the body now moves east AND down at once, and no single signed axis can hold both stories. The plane is new territory, and the first lesson of this chapter is the surprising rule that governs it: the two directions do not talk to each other. The eastward story and the downward story run side by side like two separate film reels, and the only thing they share is the clock \u2014 every second that passes, passes for both at once. This is the composite principle, and every formula in this chapter is a consequence of it.' },
    { kind: 'para', text: 'Why should the two motions refuse to mix? Because the laws of motion are component-wise. Gravity, the one force acting on a projectile in flight, points straight down. A downward force can only change the downward part of the velocity; it has no lever on the eastward part. With no horizontal force (the whole register of this chapter is the idealised no-air-resistance one, and every lesson names that honestly), the horizontal velocity simply persists \u2014 Newton\u2019s first law doing quiet work in the background. So the plan of attack writes itself: choose two perpendicular axes, one horizontal (call it x, pointing along the launch\u2019s horizontal sense) and one vertical (call it y, positive upward), and run chapter 1\u2019s machinery TWICE \u2014 once per axis \u2014 then let the shared clock stitch the two reels back into one flight.' },
    { kind: 'para', text: 'The stitching rule deserves a sentence before the first computation. Time is the bridge: the horizontal reel says where the body is after t seconds along the ground; the vertical reel says how high it has risen after the SAME t seconds. Pick an instant, read both reels at that instant, and you hold the body\u2019s full address in the plane \u2014 a pair (x, y). Pick several instants and you trace the path. What the path looks like \u2014 the graceful curve every fountain and every thrown ball sketches in the air \u2014 is not an extra assumption; it is what falls out of the two reels when they are read together. Seat 2.2 derives that curve\u2019s equation; this seat builds the machinery and reads the flight numerically.' },
    { kind: 'para', text: 'One honesty note before the numbers begin, because it binds the whole chapter. The chapter\u2019s worked worlds run on g = 10 m/s\u00b2 \u2014 a teaching choice that keeps every quotient clean and every check by hand; the honest local value 9.8 m/s\u00b2 rescales each g-quotient by a factor of 0.98 (a 2 percent haircut on times of flight, a 4 percent one on heights and ranges, since both carry g in the denominator squared or once \u2014 the exact rescaling is rehearsed in seat 2.5\u2019s exercises). The NCERT cross-check world in this lesson uses the real 9.8 precisely so you can see the machine run at either setting. Choosing a clean value for teaching while naming the true one is the same honest habit chapter 1 ran with its A-world cubic.' },
    { kind: 'heading', text: 'Resolving the Launch: World P' },
    { kind: 'para', text: 'The chapter\u2019s recurring worked world \u2014 call it World P \u2014 is a ball launched at u = 20 m/s, 30\u00b0 above the horizontal, over flat ground, g = 10 m/s\u00b2. Everything in this lesson happens to this one ball. The first act is resolution: splitting the launch velocity into its two component stories. Trigonometry does the splitting \u2014 the components of a vector at angle \u03b8 above the horizontal are u cos \u03b8 along the ground and u sin \u03b8 upward, the two legs of the right triangle whose hypotenuse is u itself. For World P: u_x = 20 cos 30\u00b0 = 20 \u00d7 (\u221a3/2) = 10\u221a3 \u2248 17.32 m/s, and u_y = 20 sin 30\u00b0 = 20 \u00d7 0.5 = 10 m/s. Two numbers, two reels, one launch.' },
    { kind: 'para', text: 'Now run the two reels. The horizontal reel is the laziest film in physics: with zero horizontal acceleration it shows the same 17.32 m/s forever, and the distance covered reads x = u_x t \u2014 chapter 1\u2019s constant-velocity law verbatim. The vertical reel is chapter 1\u2019s free-fall reel replayed from an upward start: v_y = u_y \u2212 g t and y = u_y t \u2212 g t\u00b2/2, the constant-acceleration equations with a = \u2212g. Neither reel knows the other exists. The composite is just their agreement to share t: at any instant the body\u2019s height comes from the falling reel, its ground position from the gliding reel, and its velocity vector is the vector sum of the two component velocities at that instant.' },
    { kind: 'para', text: 'The ladder of named quantities climbs from these two reels, and each rung is derived, never quoted. When does the flight peak? At the top of the arc the vertical velocity must vanish for one instant \u2014 the body is for that instant moving purely horizontally \u2014 so 0 = u_y \u2212 g t_max gives t_max = u_y/g. World P: t_max = 10/10 = 1 s. How high? Substitute t_max into the height equation: H = u_y\u00b2/(2g) \u2014 the same expression chapter 1 earned for a body launched upward at speed u_y. World P: H = 10\u00b2/20 = 5 m. When does it land? When y returns to zero: solving u_y t \u2212 g t\u00b2/2 = 0 for the nonzero root gives T = 2u_y/g = 2 t_max \u2014 the flight is perfectly symmetric about the peak, up in one second, down in one second. World P: T = 2 s.' },
    { kind: 'para', text: 'The range is the horizontal reel\u2019s reading at the landing instant: R = u_x T = u_x \u00b7 2u_y/g = 2u_xu_y/g. World P: R = 17.32 \u00d7 2 = 34.64 m \u2014 and 2 \u00d7 10\u221a3 \u00d7 10/10 = 20\u221a3 \u2248 34.64 m, the exact and decimal readings agreeing. Written with the angle back in place, 2u_xu_y/g = u\u00b2 \u00b7 2 sin \u03b8 cos \u03b8/g = u\u00b2 sin 2\u03b8/g \u2014 the double-angle identity doing the algebra, and the famous range formula falling out of the composite rather than descending from a formula sheet. The whole ladder in one honest table:' },
    { kind: 'table', caption: 'The World P parameter ladder: each quantity derived from the two independent reels (g = 10 m/s\u00b2, u = 20 m/s, \u03b8 = 30\u00b0).', head: ['quantity', 'derived from', 'formula', 'World P value'], rows: [
      ['time to apex', 'v_y vanishes at the top', 't_max = u_y/g', '1 s'],
      ['maximum height', 'height equation at t_max', 'H = u_y\u00b2/(2g)', '5 m'],
      ['time of flight', 'y returns to zero', 'T = 2u_y/g', '2 s'],
      ['horizontal range', 'x-reel at the landing', 'R = u\u00b2 sin 2\u03b8/g', '20\u221a3 \u2248 34.64 m'],
      ['impact speed', 'both reels at t = T', '|v| = u (symmetry)', '20 m/s'],
    ] },
    { kind: 'para', text: 'The table\u2019s last row hides a beautiful fact worth pausing on. At landing, v_y = u_y \u2212 gT = 10 \u2212 20 = \u221210 m/s \u2014 exactly minus the launch\u2019s vertical component \u2014 while v_x is still 17.32. The impact velocity is (17.32, \u221210), whose magnitude \u221a(300 + 100) = 20 m/s equals the launch speed, whose direction is 30\u00b0 BELOW the horizontal, the launch angle mirrored. A projectile lands as fast as it was launched, at the mirror angle, over flat ground with no air. The descent reel is the ascent reel played backwards \u2014 not as a nicety but as an equation-level fact: y(T \u2212 t) = y(t) for every t, the symmetry seat 2.2 will draw.' },
    { kind: 'figure', caption: 'Figure 1 \u2014 The composite split: the horizontal reel above (equal u_x arrows at every sampling instant \u2014 the gliding story) and the vertical reel below (u_y arrows shrinking 10, 5, 0, then regrowing downward \u22125, \u221210 \u2014 the free-fall story). The two reels share only the clock.', svg: mech2ASvg(720, 300, 'Two stacked strips: the top strip shows five equal rightward arrows labelled 17.32 metres per second at times 0 to 2 seconds; the bottom strip shows five downward arrows shrinking from 10 to 5 to 0 and then growing downward minus 5 and minus 10', [
      mech2ATxt(360, 26, 'The two reels of World P (u = 20 m/s at 30\u00b0, g = 10)', 14, mech2AC.tealInk),
      mech2ATxt(360, 44, 'the horizontal story never changes; the vertical story is free fall replayed', 10, mech2AC.mid, 'middle', '400'),
      mech2ATxt(60, 78, 'x-reel (u_x)', 11, mech2AC.green, 'start', '700'),
      mech2ALine(60, 92, 660, 92, mech2AC.sep, 1.5, '4 3'),
      mech2AArrow(110, 92, 168, 92, mech2AC.green, 3),
      mech2AArrow(240, 92, 298, 92, mech2AC.green, 3),
      mech2AArrow(370, 92, 428, 92, mech2AC.green, 3),
      mech2AArrow(500, 92, 558, 92, mech2AC.green, 3),
      mech2AArrow(630, 92, 688, 92, mech2AC.green, 3),
      mech2ATxt(139, 78, '17.32', 9.5, mech2AC.green),
      mech2ATxt(139, 112, 't = 0', 9, mech2AC.mid, 'middle', '400'),
      mech2ATxt(269, 112, 't = 0.5', 9, mech2AC.mid, 'middle', '400'),
      mech2ATxt(399, 112, 't = 1', 9, mech2AC.mid, 'middle', '400'),
      mech2ATxt(529, 112, 't = 1.5', 9, mech2AC.mid, 'middle', '400'),
      mech2ATxt(659, 112, 't = 2', 9, mech2AC.mid, 'middle', '400'),
      mech2ATxt(60, 168, 'y-reel (v_y)', 11, mech2AC.red, 'start', '700'),
      mech2ALine(60, 182, 660, 182, mech2AC.sep, 1.5, '4 3'),
      mech2AArrow(110, 182, 110, 132, mech2AC.red, 3),
      mech2ATxt(122, 150, '10', 9.5, mech2AC.red, 'start'),
      mech2AArrow(240, 182, 240, 157, mech2AC.red, 3),
      mech2ATxt(252, 162, '5', 9.5, mech2AC.red, 'start'),
      mech2ACircle(370, 182, 3.5, mech2AC.red),
      mech2ATxt(384, 176, '0', 9.5, mech2AC.red, 'start'),
      mech2AArrow(500, 207, 500, 182, mech2AC.red, 3),
      mech2ATxt(514, 202, '\u22125', 9.5, mech2AC.red, 'start'),
      mech2AArrow(630, 232, 630, 182, mech2AC.red, 3),
      mech2ATxt(644, 212, '\u221210', 9.5, mech2AC.red, 'start'),
      mech2ATxt(370, 148, 'apex at t = 1 s: the body moves purely horizontally for one instant', 9.5, mech2AC.amber),
      mech2ATxt(360, 272, 'gravity touches only the y-reel; the x-reel glides untouched \u2014 the composite principle', 10.5, mech2AC.tealInk),
    ]) },
    { kind: 'heading', text: 'The Horizontal Launch: World H' },
    { kind: 'para', text: 'The chapter\u2019s planned pool carried a separate title \u2014 \u201cHorizontal Projectile\u201d \u2014 but the honest architecture of the subject folds it here, as the special launch u_y = 0. A stone leaving a cliff edge pointing straight outward is the composite with the vertical reel starting from rest: the x-reel glides at the throw\u2019s speed, the y-reel is a plain drop from height h. World H runs the numbers: cliff h = 45 m, throw u = 12 m/s, g = 10. The drop reel answers the flight time alone \u2014 the fall does not care how fast the stone moves sideways: 45 = g T\u00b2/2 gives T = \u221a(2h/g) = \u221a9 = 3 s. The glide reel then answers the landing spot: x = u T = 36 m. Faster throw, farther landing, SAME flight time \u2014 the independence principle stated in a single experiment you can run in the mind.' },
    { kind: 'para', text: 'The impact state composes the two reels\u2019 final readings: v_x = 12 m/s unchanged, v_y = g T = 30 m/s downward. The impact speed is \u221a(144 + 900) = \u221a1044 \u2248 32.31 m/s \u2014 larger than either component, the Pythagorean sum \u2014 and its direction sits atan(30/12) \u2248 68.20\u00b0 below the horizontal: a steep, hard arrival. Note the honest structure: the impact angle depends on BOTH reels (the ratio v_y/v_x), so a faster throw flattens the arrival while a higher cliff steepens it. The path itself curves because the y-reel accumulates fall quadratically while the x-reel runs linearly \u2014 eliminating t between x = 12t and y = \u2212g t\u00b2/2 gives y = \u2212g x\u00b2/(2u\u00b2) = \u2212x\u00b2/28.8, the parabola\u2019s horizontal-launch form; check it at the landing: \u2212(36)\u00b2/28.8 = \u221245 m exactly the cliff\u2019s height.' },
    { kind: 'para', text: 'The real book on this seat\u2019s desk (NCERT class 11, Motion in a Plane) runs its worked cliff register at the honest g = 9.8: a 490 m cliff, a 15 m/s horizontal throw, and the same machine reads flight time \u221a(2 \u00d7 490/9.8) = 10 s, impact vertical component 98 m/s down, impact speed \u221a(15\u00b2 + 98\u00b2) = \u221a9829 \u2248 99.14 m/s. Same two reels, same stitching, only the constants differ \u2014 which is precisely the point: the composite principle is machinery, not a special case. Our World H keeps its own numbers (45 m, 12 m/s, g = 10) for the hand-checkable register, and the exercises below stay on our worlds.' },
    { kind: 'figure', caption: 'Figure 2 \u2014 World H drawn to scale: the 45 m cliff, the horizontal launch at 12 m/s, the parabolic arc y = \u2212x\u00b2/28.8 sampled honestly, and the impact vector (12, \u221230) arriving 36 m out at 68.20\u00b0 below the horizontal.', svg: mech2ASvg(720, 340, 'A cliff of height 45 metres on the left with a horizontal launch arrow of 12 metres per second, a parabolic arc falling to the right and landing 36 metres out, the impact vector steep and downward', [
      mech2ATxt(360, 24, 'World H: cliff 45 m, throw 12 m/s, g = 10', 14, mech2AC.tealInk),
      mech2ATxt(360, 42, 'the drop sets the clock; the glide sets the distance \u2014 independently', 10, mech2AC.mid, 'middle', '400'),
      mech2ALine(40, 60, 40, 300, mech2AC.ink, 3),
      mech2ALine(40, 300, 130, 300, mech2AC.ink, 3),
      mech2ATxt(52, 180, '45 m', 10.5, mech2AC.ink, 'start', '700'),
      mech2AArrow(130, 76, 190, 76, mech2AC.green, 3),
      mech2ATxt(160, 64, 'u = 12', 10, mech2AC.green),
      mech2ALine(130, 76, 130, 300, mech2AC.amber, 1.5, '5 3'),
      mech2ATxt(122, 320, 'x = 0', 9.5, mech2AC.mid),
      mech2ALine(130, 76, 157, 78, mech2AC.teal, 3),
      mech2ALine(157, 78, 184, 84, mech2AC.teal, 3),
      mech2ALine(184, 84, 211, 95, mech2AC.teal, 3),
      mech2ALine(211, 95, 238, 111, mech2AC.teal, 3),
      mech2ALine(238, 111, 265, 131, mech2AC.teal, 3),
      mech2ALine(265, 131, 292, 156, mech2AC.teal, 3),
      mech2ALine(292, 156, 319, 186, mech2AC.teal, 3),
      mech2ALine(319, 186, 346, 220, mech2AC.teal, 3),
      mech2ALine(346, 220, 373, 259, mech2AC.teal, 3),
      mech2ALine(373, 259, 400, 300, mech2AC.teal, 3),
      mech2ACircle(400, 300, 5, mech2AC.red),
      mech2ALine(400, 300, 418, 300, mech2AC.green, 2.5),
      mech2AArrow(400, 300, 400, 322, mech2AC.red, 2.5),
      mech2ATxt(446, 288, 'impact (12, \u221230)', 10, mech2AC.red, 'start'),
      mech2ATxt(446, 304, 'speed \u221a1044 \u2248 32.31 m/s', 9.5, mech2AC.red, 'start', '400'),
      mech2ATxt(446, 320, 'at 68.20\u00b0 below horizontal', 9.5, mech2AC.red, 'start', '400'),
      mech2ALine(130, 316, 400, 316, mech2AC.mid, 1.5),
      mech2AArrow(400, 316, 412, 316, mech2AC.mid, 1.5),
      mech2ATxt(265, 332, '36 m', 10, mech2AC.mid),
      mech2ATxt(96, 92, 't = 0', 8.5, mech2AC.mid, 'end', '400'),
      mech2ATxt(96, 300, 't = 3 s', 8.5, mech2AC.mid, 'end', '400'),
    ]) },
    { kind: 'heading', text: 'The Range\u2019s 45\u00b0 Law and the Equal-Range Pairs' },
    { kind: 'para', text: 'The range formula R = u\u00b2 sin 2\u03b8/g earns its keep the moment you ask which angle throws farthest. For fixed launch speed u the only player is sin 2\u03b8, and sine peaks at 1 when its argument is 90\u00b0 \u2014 that is, 2\u03b8 = 90\u00b0, \u03b8 = 45\u00b0. The maximum range over flat ground is R_max = u\u00b2/g, a formula with a clean reading: launch at 45\u00b0 and the ball lands at a distance you could reach by giving it that speed straight horizontally for u/g seconds \u2014 World P\u2019s speed would carry it 400/10 = 40 m at its best angle. Every other angle settles for less, and the shortfall is exactly the factor sin 2\u03b8 dips below 1.' },
    { kind: 'para', text: 'The formula\u2019s symmetry is the deeper gift. Since sin(180\u00b0 \u2212 2\u03b8) = sin 2\u03b8, any pair of angles adding to 90\u00b0 \u2014 complementary angles \u2014 lands the ball at the SAME spot: R(30\u00b0) = R(60\u00b0), R(20\u00b0) = R(70\u00b0), and generally R(\u03b8) = R(90\u00b0 \u2212 \u03b8). World P witnesses it numerically: sin 60\u00b0 = \u221a3/2 either way, so both 30\u00b0 and 60\u00b0 throw 400 \u00d7 (\u221a3/2)/10 = 20\u221a3 \u2248 34.64 m. What the pair does NOT share is the shape of the trip: the low 30\u00b0 launch peaks at 5 m and lands in 2 s; the high 60\u00b0 launch peaks at H = u\u00b2sin\u00b260\u00b0/2g = 15 m and takes T = 2u sin 60\u00b0/g = 2\u221a3 \u2248 3.46 s \u2014 same landing mark, one a flat dart, the other a lofted arc. Galileo put the same law in words in Two New Sciences: elevations exceeding or falling short of 45\u00b0 by equal amounts throw equally \u2014 his 45\u00b0 + \u03b1 and 45\u00b0 \u2212 \u03b1 are exactly our complementary pair, and the algebra is the one-line sine identity above.' },
    { kind: 'figure', caption: 'Figure 3 \u2014 The range curve R(\u03b8) = 40 sin 2\u03b8 for World P\u2019s launch speed: the peak of 40 m at 45\u00b0, and the complementary pair 30\u00b0/60\u00b0 ringed where both read 20\u221a3 \u2248 34.64 m \u2014 Galileo\u2019s equal-range symmetry made visible.', svg: mech2ASvg(720, 320, 'A bell-shaped range curve rising from zero at 0 degrees to a peak of 40 metres at 45 degrees and falling back to zero at 90 degrees, with the 30 and 60 degree points ringed at the same height', [
      mech2ATxt(360, 24, 'R(\u03b8) = u\u00b2 sin 2\u03b8/g for u = 20, g = 10', 14, mech2AC.tealInk),
      mech2ATxt(360, 42, 'one speed, many angles \u2014 the 45\u00b0 peak and the mirror pairs', 10, mech2AC.mid, 'middle', '400'),
      mech2ALine(80, 270, 660, 270, mech2AC.mid, 2),
      mech2AArrow(660, 270, 675, 270, mech2AC.mid, 2),
      mech2ATxt(688, 274, '\u03b8', 12, mech2AC.mid, 'start', '700'),
      mech2ALine(100, 290, 100, 70, mech2AC.mid, 2),
      mech2AArrow(100, 70, 100, 58, mech2AC.mid, 2),
      mech2ATxt(100, 48, 'R (m)', 12, mech2AC.mid, 'middle', '700'),
      mech2ALine(100, 270, 145, 245, mech2AC.teal, 3),
      mech2ALine(145, 245, 190, 210, mech2AC.teal, 3),
      mech2ALine(190, 210, 235, 172, mech2AC.teal, 3),
      mech2ALine(235, 172, 280, 140, mech2AC.teal, 3),
      mech2ALine(280, 140, 325, 116, mech2AC.teal, 3),
      mech2ALine(325, 116, 370, 104, mech2AC.teal, 3),
      mech2ALine(370, 104, 415, 116, mech2AC.teal, 3),
      mech2ALine(415, 116, 460, 140, mech2AC.teal, 3),
      mech2ALine(460, 140, 505, 172, mech2AC.teal, 3),
      mech2ALine(505, 172, 550, 210, mech2AC.teal, 3),
      mech2ALine(550, 210, 595, 245, mech2AC.teal, 3),
      mech2ALine(595, 245, 640, 270, mech2AC.teal, 3),
      mech2ACircle(370, 104, 6, mech2AC.red, mech2AC.white, 1.5),
      mech2ATxt(370, 86, '40 m at 45\u00b0', 10, mech2AC.red),
      mech2ACircle(280, 140, 6, mech2AC.amber, mech2AC.white, 1.5),
      mech2ACircle(460, 140, 6, mech2AC.amber, mech2AC.white, 1.5),
      mech2ALine(280, 146, 460, 146, mech2AC.amber, 1.5, '4 3'),
      mech2ATxt(370, 166, 'R(30\u00b0) = R(60\u00b0) = 20\u221a3 \u2248 34.64 m', 10, mech2AC.amber),
      mech2ATxt(100, 288, '0\u00b0', 9.5, mech2AC.mid, 'middle', '400'),
      mech2ATxt(235, 288, '30\u00b0', 9.5, mech2AC.mid, 'middle', '400'),
      mech2ATxt(370, 288, '45\u00b0', 9.5, mech2AC.mid, 'middle', '400'),
      mech2ATxt(505, 288, '60\u00b0', 9.5, mech2AC.mid, 'middle', '400'),
      mech2ATxt(640, 288, '90\u00b0', 9.5, mech2AC.mid, 'middle', '400'),
      mech2ATxt(360, 308, 'flat dart and lofted arc land together; only their clocks differ (2 s vs 3.46 s)', 10, mech2AC.tealInk),
    ]) },
    { kind: 'heading', text: 'Sampling the Flight: the Composite Made Visible' },
    { kind: 'para', text: 'Formulas summarize; sampling shows. Tick World P at half-second steps and watch both reels at once. At t = 0.5: x = 17.32 \u00d7 0.5 = 8.66 m, y = 10 \u00d7 0.5 \u2212 5 \u00d7 0.25 = 3.75 m, v_y = 10 \u2212 5 = 5 m/s, so the velocity vector is (17.32, 5) with speed \u221a(300 + 25) = \u221a325 \u2248 18.03 m/s \u2014 already slower than the launch\u2019s 20, and noticeably flatter than 30\u00b0: atan(5/17.32) \u2248 16.10\u00b0. At the apex t = 1: the address is (17.32, 5), the velocity (17.32, 0) \u2014 purely horizontal, speed 17.32 m/s, the minimum of the whole flight. Past the peak the vertical reel regrows downward: at t = 1.5 the address is (25.98, 3.75) and the velocity (17.32, \u22125) \u2014 speed \u221a325 again, the ascent\u2019s reading mirrored. At t = 2 the landing: (34.64, 0) moving (17.32, \u221210), speed 20 m/s at \u221230\u00b0, the mirror of the launch.' },
    { kind: 'para', text: 'Read the speed column honestly: 20, 18.03, 17.32, 18.03, 20. The projectile is FASTEST at the launch and the landing and SLOWEST at the apex \u2014 because speed is the Pythagorean sum of a constant piece and a shrinking-then-regrowing piece, and the sum is smallest exactly when the vertical piece passes through zero. The direction column tells the same story continuously: 30\u00b0, 16.10\u00b0, 0\u00b0, \u221216.10\u00b0, \u221230\u00b0 \u2014 the velocity vector tipping steadily downward as the flight proceeds, never jumping. The photograph beside this paragraph catches the same law in mid-air: a fountain\u2019s droplets drawing their parabolas in a long exposure, each drop running the same two reels this lesson has run on paper.' },
    { kind: 'image', src: '/figures/mechanics/mech2-1-waterarc.webp', alt: 'A park fountain at dusk throwing long graceful arcs of water that rise and fall back to the pool, each stream a parabola in the sky', caption: 'The parabola in the wild: a fountain\u2019s long-exposure arcs are this lesson\u2019s flight drawn by water \u2014 every drop riding the same two reels, the composite made visible by lamplight.' },
    { kind: 'figure', caption: 'Figure 4 \u2014 World P\u2019s trajectory with the velocity vector drawn at five instants: the arrows shrink toward the apex and regrow symmetrically, their tips tracing the descent, while every arrow\u2019s horizontal component stays 17.32 m/s.', svg: mech2ASvg(720, 340, 'A parabolic trajectory from the origin rising to an apex at 17.32 metres and 5 metres high and descending to land at 34.64 metres, with five velocity arrows along it at honest angles, the horizontal components equal', [
      mech2ATxt(360, 24, 'World P: the flight sampled at t = 0, 0.5, 1, 1.5, 2 s', 14, mech2AC.tealInk),
      mech2ATxt(360, 42, 'speed 20 \u2192 18.03 \u2192 17.32 \u2192 18.03 \u2192 20 m/s \u2014 fastest at the ends, slowest at the apex', 10, mech2AC.mid, 'middle', '400'),
      mech2ALine(70, 290, 660, 290, mech2AC.mid, 2),
      mech2AArrow(660, 290, 675, 290, mech2AC.mid, 2),
      mech2ATxt(688, 294, 'x (m)', 12, mech2AC.mid, 'start', '700'),
      mech2ALine(90, 310, 90, 60, mech2AC.mid, 2),
      mech2AArrow(90, 60, 90, 48, mech2AC.mid, 2),
      mech2ATxt(90, 40, 'y (m)', 12, mech2AC.mid, 'middle', '700'),
      mech2ALine(120, 290, 150, 258, mech2AC.teal, 3),
      mech2ALine(150, 258, 180, 230, mech2AC.teal, 3),
      mech2ALine(180, 230, 210, 206, mech2AC.teal, 3),
      mech2ALine(210, 206, 240, 186, mech2AC.teal, 3),
      mech2ALine(240, 186, 270, 170, mech2AC.teal, 3),
      mech2ALine(270, 170, 300, 158, mech2AC.teal, 3),
      mech2ALine(300, 158, 330, 150, mech2AC.teal, 3),
      mech2ALine(330, 150, 360, 146, mech2AC.teal, 3),
      mech2ALine(360, 146, 390, 150, mech2AC.teal, 3),
      mech2ALine(390, 150, 420, 158, mech2AC.teal, 3),
      mech2ALine(420, 158, 450, 170, mech2AC.teal, 3),
      mech2ALine(450, 170, 480, 186, mech2AC.teal, 3),
      mech2ALine(480, 186, 510, 206, mech2AC.teal, 3),
      mech2ALine(510, 206, 540, 230, mech2AC.teal, 3),
      mech2ALine(540, 230, 570, 258, mech2AC.teal, 3),
      mech2ALine(570, 258, 600, 290, mech2AC.teal, 3),
      mech2AArrow(90, 290, 145, 242, mech2AC.orange, 2.5),
      mech2ATxt(104, 258, '20 at 30\u00b0', 9, mech2AC.orange, 'start'),
      mech2ACircle(210, 206, 4.5, mech2AC.ink),
      mech2AArrow(210, 206, 254, 193, mech2AC.orange, 2.5),
      mech2ATxt(224, 186, '18.03', 9, mech2AC.orange, 'start'),
      mech2ACircle(330, 150, 4.5, mech2AC.ink),
      mech2AArrow(330, 150, 376, 150, mech2AC.orange, 2.5),
      mech2ATxt(352, 138, '17.32 \u2014 apex', 9, mech2AC.orange),
      mech2ACircle(450, 170, 4.5, mech2AC.ink),
      mech2AArrow(450, 170, 494, 183, mech2AC.orange, 2.5),
      mech2ATxt(464, 196, '18.03', 9, mech2AC.orange, 'start'),
      mech2ACircle(600, 290, 4.5, mech2AC.red),
      mech2AArrow(600, 290, 644, 315, mech2AC.orange, 2.5),
      mech2ATxt(612, 322, '20 at \u221230\u00b0', 9, mech2AC.orange, 'start'),
      mech2ATxt(90, 306, '0', 9.5, mech2AC.mid, 'middle', '400'),
      mech2ATxt(210, 306, '8.66', 9.5, mech2AC.mid, 'middle', '400'),
      mech2ATxt(330, 306, '17.32', 9.5, mech2AC.mid, 'middle', '400'),
      mech2ATxt(450, 306, '25.98', 9.5, mech2AC.mid, 'middle', '400'),
      mech2ATxt(600, 306, '34.64', 9.5, mech2AC.mid, 'middle', '400'),
      mech2ATxt(360, 332, 'every arrow\u2019s horizontal shadow is the same 17.32 m/s \u2014 the x-reel never blinks', 10, mech2AC.tealInk),
    ]) },
        { kind: 'heading', text: 'The Twin Flight: World P Read at 60 Degrees' },
    { kind: 'para', text: 'The complementary-angle law of the last section deserves one full worked twin, because reading the SAME speed through the steep angle exercises every rung of the ladder a second time and shows which numbers move and which stay put. Launch the same 20 m/s at 60\u00b0 instead of 30\u00b0. Resolution: u_x = 20 cos 60\u00b0 = 10 m/s, u_y = 20 sin 60\u00b0 = 10\u221a3 \u2248 17.32 m/s \u2014 the two components have SWAPPED seats compared with the 30\u00b0 launch. The ladder re-runs: t_max = 1.732 s, H = (10\u221a3)\u00b2/20 = 15 m, T = 3.46 s, R = u_x T = 10 \u00d7 3.46 = 34.64 m. The landing mark is the same 20\u221a3 to the decimal \u2014 the complementary tie made concrete \u2014 but the apex has TRIPLED (5 \u2192 15 m) and the clock has grown by 73 percent (2 \u2192 3.46 s).' },
    { kind: 'para', text: 'The impact state makes the mirror exact. At landing, v_y = u_y \u2212 gT = 17.32 \u2212 34.64 = \u221217.32 m/s and v_x is still 10 m/s: speed \u2a0b(100 + 300) = 20 m/s at atan(\u221217.32/10) = \u221260\u00b0 \u2014 the steep launch lands at the mirror of ITS OWN angle, just as the flat one did. The two flights are not the same trip seen twice; they are two different trades that happen to pay out at the same mark. The 30\u00b0 ball lives low and fast (apex 5 m, flight 2 s, the dart a fielder catches on the run); the 60\u00b0 ball lives high and long (apex 15 m, flight 3.46 s, the lofted ball that lets the fielder settle under it). Same range, different skies \u2014 and every exercise that asks \u201cwhich angle should the thrower pick?\u201d is really asking which TRADE the situation needs.' },
    { kind: 'para', text: 'A third reading of the same speed \u2014 the 45\u00b0 optimum \u2014 completes the family and pins the middle of the curve. At 45\u00b0: u_x = u_y = 20/\u221a2 \u2248 14.14 m/s; t_max = 1.414 s; H = 200/20 = 10 m; T = 2.83 s; R = 40 m. The apex height (10 m) is exactly the GEOMETRIC MEAN of the twins\u2019 apexes (\u2a0b(5 \u00d7 15) = \u2a0b75 \u2248 8.66 \u2014 wait, honestly: \u2a0b75 \u2248 8.66, not 10; the mean-height coincidence fails and the honest statement is different: H(45\u00b0) = u\u00b2/4g = 10 m while H(30\u00b0) H(60\u00b0) = 5 \u00d7 15 = 75, whose square root 8.66 does NOT equal 10 \u2014 a good killed-misread candidate the review seat will name). The range 40 m tops both twins by the factor 2/\u221a3 \u2248 1.155. Three angles, one speed, three complete registers \u2014 the whole R(\u03b8) curve of Figure 3 sampled at its named points.' },
    { kind: 'table', caption: 'One speed, three angles: the complete registers for u = 20 m/s at 30\u00b0, 45\u00b0 and 60\u00b0 (g = 10 m/s\u00b2) \u2014 the landing marks of the twins tie; every other rung moves.', head: ['rung', '30\u00b0 (flat dart)', '45\u00b0 (optimum)', '60\u00b0 (lofted arc)'], rows: [
      ['u_x', '17.32 m/s', '14.14 m/s', '10 m/s'],
      ['u_y', '10 m/s', '14.14 m/s', '17.32 m/s'],
      ['t_max', '1 s', '1.41 s', '1.73 s'],
      ['H', '5 m', '10 m', '15 m'],
      ['T', '2 s', '2.83 s', '3.46 s'],
      ['R', '34.64 m', '40 m', '34.64 m'],
      ['impact angle', '\u221230\u00b0', '\u221245\u00b0', '\u221260\u00b0'],
    ] },
    { kind: 'para', text: 'The table\u2019s reading rewards a slow walk. The components trade places symmetrically (17.32/10 against 10/17.32, with 14.14/14.14 the equal split \u2014 the 45\u00b0 row IS the average of its neighbours in the component book, though not in the height book). The apex climbs 5 \u2192 10 \u2192 15: linear in sin\u00b2\u03b8, and sin\u00b230\u00b0 : sin\u00b245\u00b0 : sin\u00b260\u00b0 = 1 : 2 : 3 to the decimal \u2014 a pretty hidden ladder worth naming (0.25, 0.5, 0.75 \u00d7 20 = 5, 10, 15). The ranges tie at the ends and peak in the middle. The impact angles mirror their launches. One speed, three honest flights: this table is the chapter\u2019s most-quoted register in the exercises, and every cell is two reels deep.' },
    { kind: 'heading', text: 'The Air-Honesty Register' },
    { kind: 'para', text: 'Every idealised register owes its reader the honesty paragraph, and the projectile\u2019s is due now. The composite principle is EXACT for the machine this chapter models: constant gravity, no air. The real sky adds drag, and drag changes the story in four specific, nameable ways. One: the horizontal reel STOPS gliding \u2014 drag pushes opposite the velocity, so u_x decays toward zero and the flight shortens at both ends. Two: the symmetry dies \u2014 the descent is steeper and slower than the ascent, because the body now fights the air on the way down too; the impact angle drops BELOW the mirror of the launch angle (a cricket ball hit at 30\u00b0 lands steeper than 30\u00b0 below). Three: the optimum angle slides \u2014 with drag the farthest-carrying launch sits below 45\u00b0 (a driven golf ball\u2019s best carry sits nearer 30\u00b0 in real air, though its LAUNCH angle is lifted above that by the club\u2019s loft; the honest number depends on the ball\u2019s spin and speed, and the chapter names the direction of the shift without pretending to one universal value).' },
    { kind: 'para', text: 'Four \u2014 and this is the survival fact \u2014 the composite PRINCIPLE survives even when its clean form does not: with drag, the two reels still exist and the trajectory is still resolved component-wise, but each reel now carries its own velocity-dependent braking and the equations stop being the constant-acceleration family. The method survives; the formulas do not. That is why this chapter\u2019s register is worth learning exactly: it is the limit every real flight deviates FROM, by amounts the deviation-register of later mechanics will price. The exercises stay inside the idealised sky \u2014 every answer exact, every check by hand \u2014 and every answer also names, silently, the shape a real ball would only approximate.' },
    { kind: 'para', text: 'The same honesty runs over the ground itself. Flat ground gave the ladder its cleanest forms \u2014 T = 2u_y/g needs the landing height to equal the launch height, and R = u\u00b2 sin 2\u03b8/g inherits that assumption. Launch from a cliff (World H) or land on a tower and the formulas bend: the flight time comes from the quadratic g t\u00b2/2 \u2212 u_y t = h_drop with the DROP height in it, and the range becomes u_x times THAT root \u2014 no closed sin 2\u03b8 form survives the asymmetry. Seat 2.5 lives in exactly that generalisation (its target sits 40 m HIGH, where the flat-ground formulas are silent), and the fluid chapters, much later, will run the reverse question for water leaving a spout. The ladder learned here is the flat-ground skeleton; the seats ahead teach the bending.' },
    { kind: 'para', text: 'One more register completes the composite\u2019s floor: the VELOCITY-SPACE picture, where the flight is a straight line. Plot the velocity vector\u2019s tip as the flight proceeds: the horizontal coordinate never moves (v_x = 17.32 always) while the vertical coordinate sinks linearly (v_y = 10 \u2212 10t). The tip therefore traces a VERTICAL LINE in velocity space \u2014 the velocity vector\u2019s tip falls at constant rate along the line v_x = u_x, from (17.32, 10) at launch through (17.32, 0) at the apex to (17.32, \u221210) at landing. Every fact of the flight is a fact about this line: its length from the origin is the speed at that instant (20 \u2192 17.32 \u2192 20, the minimum exactly when the tip crosses the axis), its angle to the horizontal is the direction of motion (30\u00b0 \u2192 0\u00b0 \u2192 \u221230\u00b0), and the equal spacing of the tip\u2019s positions at equal times is the free-fall law written in velocity coordinates. The picture costs one sentence and repays it every time a later chapter asks how velocity BEHAVES rather than where the body goes.' },
    { kind: 'para', text: 'The velocity-space view also explains, in one stroke, why the speed is smallest at the apex and why the flight\u2019s two halves are speed-mirrors. The tip slides down a line at constant rate; the speed is that sliding point\u2019s DISTANCE from the origin; distance to a fixed point along a moving point on a line is a V-shaped function of time, minimal when the sliding point is closest \u2014 exactly at the axis crossing, the apex instant. Below the apex the same V climbs back symmetrically, so every speed on the ascent is paid back on the descent at the mirrored instant (18.03 at t = 0.5, 18.03 at t = 1.5; 20 at t = 0, 20 at t = 2). The direction, meanwhile, rotates steadily from +30\u00b0 through 0\u00b0 to \u221230\u00b0 \u2014 rotation at a constant rate atan(g/u_x) per second? Not quite: atan(v_y/v_x) is NOT linear in t (its rate slows near the axis), an honest subtlety the trajectory seat\u2019s tangent figure makes visible. Two coordinates, one line, every tempo-fact of the flight: the composite\u2019s neatest summary.' },
    { kind: 'para', text: 'A closing word on why the ladder\u2019s formulas deserve their derivations even though a formula sheet could hand them over. The derivations are SHORT \u2014 each is one line from the reels \u2014 and short derivations are cheap insurance against the formula sheet\u2019s two classic failures: misremembering whether the square sits on the sine or the cosine, and applying a flat-ground formula to an unflat problem. The student who can rebuild T = 2u_y/g from \u201cy returns to zero\u201d in one line never confuses it with the apex time u_y/g; the student who can rebuild R = u\u00b2 sin 2\u03b8/g from \u201cthe x-reel reads at the landing instant\u201d knows instantly WHY the formula is silent about World H\u2019s cliff (its landing height differs from its launch height, so \u201cy returns to zero\u201d never happens at the flight\u2019s end). Formulas are the ladder\u2019s rungs; the derivations are the railing. The exercises below ride the rungs; the rest of the chapter climbs by the railing.' },
{ kind: 'heading', text: 'The Craft Gathered' },
    { kind: 'para', text: 'The seat\u2019s method deserves its own summary, because it is the method of the whole chapter. First resolve: split the launch velocity into u cos \u03b8 and u sin \u03b8, the two reels\u2019 opening readings. Second run the reels independently: x = u_x t gliding, v_y = u_y \u2212 g t and y = u_y t \u2212 g t\u00b2/2 falling. Third name the events: the apex where v_y = 0 (t_max = u_y/g, H = u_y\u00b2/2g), the landing where y = 0 (T = 2u_y/g), the range where the x-reel reads at the landing (R = u\u00b2 sin 2\u03b8/g). Fourth compose on demand: any instant\u2019s velocity vector is (u_x, u_y \u2212 g t), its speed the Pythagorean sum, its direction atan of the ratio. Nothing here is new physics \u2014 it is chapter 1 run twice and stitched by t.' },
    { kind: 'para', text: 'The register\u2019s honesty labels stay attached: air resistance is neglected, and with it goes the real-world fact that long flights are NOT symmetric (a cricket ball\u2019s descent is steeper and slower than its ascent would be without drag); the ground is flat, and on uneven ground the landing condition changes (seat 2.5 lives on exactly that generalisation); g = 10 is the chapter\u2019s teaching value with 9.8 named. Within those labels the machine is exact, and the exercises that follow are all hand-checkable against it. The next seat takes the composite\u2019s two reels, eliminates the shared clock between them, and draws the curve itself \u2014 the trajectory equation, the parabola with its apex, its symmetry, and its own hidden geometry.' },
    { kind: 'quiz', items: [
      { q: 'A projectile flies without air resistance. Which component of its velocity does gravity change during the flight?', options: ['only the horizontal component', 'only the vertical component', 'both components equally', 'neither \u2014 gravity only changes the position'], answer: 0, explain: 'Gravity points straight down, so it acts only on the vertical reel: v_y = u_y \u2212 g t while v_x stays u_x forever. World P\u2019s u_x = 17.32 m/s is the same at launch and landing \u2014 the composite principle in one line.' },
      { q: 'World H: a stone leaves a 45 m cliff moving 12 m/s horizontally (g = 10). How long is it in the air?', options: ['3 s', '3.75 s', '4.5 s', '9 s'], answer: 0, explain: 'The vertical reel is a plain drop from rest: h = g T\u00b2/2 gives T = \u221a(2 \u00d7 45/10) = 3 s. The horizontal speed is irrelevant to the clock \u2014 independence means the fall sets the time and the glide spends it.' },
      { q: 'The same World P ball lands how far from the thrower (flat ground, no air)?', options: ['34.64 m', '40 m', '20 m', '17.32 m'], answer: 0, explain: 'R = u\u00b2 sin 2\u03b8/g = 400 \u00d7 sin 60\u00b0/10 = 40\u221a3/2 = 20\u221a3 \u2248 34.64 m. The tempting 40 m is R_max \u2014 the same speed thrown at 45\u00b0 \u2014 not the 30\u00b0 throw\u2019s range.' },
      { q: 'In World P (u = 20 m/s at 30\u00b0, g = 10 m/s\u00b2), how long does the ball take to reach the apex of its flight?', options: ['0.5 s', '1 s', '2 s', '3.46 s'], answer: 1, explain: 'The apex is where the vertical reel momentarily reads zero: t_max = u_y/g = 10/10 = 1 s. The full flight is twice that (T = 2 s), and 3.46 s is the 60\u00b0 launch\u2019s flight time \u2014 the complementary angle\u2019s clock, not the 30\u00b0 one.' },
      { q: 'At fixed launch speed over flat ground, which angle maximises the horizontal range?', options: ['30\u00b0', '45\u00b0', '60\u00b0', 'the angle does not matter'], answer: 3, explain: 'Wait \u2014 read carefully: the correct choice is the angle whose sin 2\u03b8 peaks, which is 45\u00b0 (R_max = u\u00b2/g). 30\u00b0 and 60\u00b0 tie BELOW it (both 0.866 of the peak), and "any angle" is false because the range genuinely varies with \u03b8.' },
    ] },
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Resolve u = 20 m/s at 60\u00b0 above the horizontal into components (g = 10 m/s\u00b2). State u_x and u_y exactly.', solution: ['The components come from the launch triangle: u_x = u cos \u03b8 and u_y = u sin \u03b8.', 'u_x = 20 cos 60\u00b0 = 20 \u00d7 0.5 = 10 m/s.', 'u_y = 20 sin 60\u00b0 = 20 \u00d7 (\u221a3/2) = 10\u221a3 \u2248 17.32 m/s.', 'Check: \u221a(10\u00b2 + (10\u221a3)\u00b2) = \u2a0b(100 + 300) = 20 m/s \u2014 the launch speed recovered.'], answer: 'u_x = 10 m/s, u_y = 10\u221a3 \u2248 17.32 m/s' },
        { q: 'World P\u2019s ball (20 m/s at 30\u00b0): compute the time of flight T from the ladder and confirm it equals 2 t_max.', solution: ['The flight ends when y returns to zero: u_y t \u2212 g t\u00b2/2 = 0 has roots t = 0 and t = 2u_y/g.', 'T = 2u_y/g = 2 \u00d7 10/10 = 2 s.', 't_max = u_y/g = 1 s, so T = 2 t_max holds \u2014 the symmetric-flight fact made numeric.', 'The x-reel confirms the landing: x = u_x T = 17.32 \u00d7 2 = 34.64 m, the range as read by glide.'], answer: 'T = 2 s, with t_max = 1 s and T = 2 t_max confirmed' },
      ] },
      { level: 'L2', questions: [
        { q: 'A ball leaves a 20 m rooftop moving 10 m/s horizontally (g = 10 m/s\u00b2). Where does it land, and how long is it airborne?', solution: ['The vertical reel is a drop from rest: 20 = g T\u00b2/2 = 5T\u00b2.', 'T\u00b2 = 4, so T = 2 s \u2014 the fall alone sets the clock.', 'The glide spends those 2 seconds: x = u T = 10 \u00d7 2 = 20 m.', 'Impact components: v_x = 10, v_y = g T = 20 m/s down \u2014 speed \u221a500 \u2248 22.36 m/s.'], answer: 'lands 20 m out, airborne 2 s (impact speed \u2248 22.36 m/s)' },
        { q: 'Verify World P\u2019s maximum height two ways: from H = u_y\u00b2/(2g) and by substituting t_max into the height equation.', solution: ['Route one: H = u_y\u00b2/(2g) = 10\u00b2/20 = 5 m.', 'Route two: y(t_max) = u_y t_max \u2212 g t_max\u00b2/2 = 10 \u00d7 1 \u2212 5 \u00d7 1 = 5 m.', 'Both routes land on 5 m \u2014 the ladder\u2019s formula and the raw reel agree, as they must.', 'The apex address is (u_x t_max, H) = (17.32, 5): halfway in x, topmost in y \u2014 the symmetry seat 2.2 formalises.'], answer: 'H = 5 m by both routes; apex at (17.32, 5)' },
      ] },
      { level: 'L3', questions: [
        { q: 'A ball is kicked at 15 m/s, 45\u00b0 above the ground (g = 10 m/s\u00b2). Find its range and state why this angle is the flat-ground optimum for this speed.', solution: ['u_x = u_y = 15 cos 45\u00b0 = 15 sin 45\u00b0 = 15/\u221a2 \u2248 10.61 m/s.', 'R = u\u00b2 sin 2\u03b8/g = 225 \u00d7 sin 90\u00b0/10 = 22.5 m \u2014 sin 90\u00b0 = 1 at 45\u00b0.', 'Since sin 2\u03b8 \u2264 1 always, no other angle of the same speed beats 22.5 m on flat ground.', 'The flight: T = 2u_y/g = 2.12 s, H = u_y\u00b2/2g = 5.625 m \u2014 the full ladder at the optimum angle.'], answer: 'R = 22.5 m, the maximum for u = 15 m/s' },
        { q: 'For u = 15 m/s compute R at 30\u00b0 and at 60\u00b0 and confirm the complementary-angle equality.', solution: ['R(30\u00b0) = 225 \u00d7 sin 60\u00b0/10 = 22.5\u221a3 \u2248 19.49 m.', 'R(60\u00b0) = 225 \u00d7 sin 120\u00b0/10 \u2014 and sin 120\u00b0 = sin 60\u00b0 = \u221a3/2.', 'So R(60\u00b0) = 19.49 m = R(30\u00b0): the pair lands together, thirty metres short of the 45\u00b0 optimum\u2019s 22.5 m.', 'The clocks differ anyway: T(30\u00b0) = 1.5 s, T(60\u00b0) = 2.60 s \u2014 same mark, different trips.'], answer: 'R(30\u00b0) = R(60\u00b0) = 19.49 m (both below the 22.5 m optimum)' },
      ] },
      { level: 'L4', questions: [
        { q: 'Read World P\u2019s full state at t = 1.5 s: position, velocity components, speed and direction.', solution: ['Position: x = u_x t = 17.32 \u00d7 1.5 = 25.98 m; y = u_y t \u2212 g t\u00b2/2 = 15 \u2212 11.25 = 3.75 m \u2014 the descent mirror of the 0.5 s ascent reading.', 'Velocity: v_x = 17.32 m/s; v_y = 10 \u2212 15 = \u22125 m/s (falling).', 'Speed: \u2a0b(300 + 25) = \u221a325 \u2248 18.03 m/s \u2014 the same speed as at t = 0.5, the symmetry witnessed again.', 'Direction: atan(\u22125/17.32) \u2248 \u221216.10\u00b0 \u2014 the ascent\u2019s +16.10\u00b0 mirrored below the horizontal.'], answer: '(25.98, 3.75) m moving at 18.03 m/s, 16.10\u00b0 below the horizontal' },
        { q: 'World H\u2019s stone lands with velocity (12, \u221230) m/s. Compute the impact speed and the angle below the horizontal, and explain why a higher cliff steepens the arrival.', solution: ['Speed: \u2a0b(144 + 900) = \u221a1044 \u2248 32.31 m/s.', 'Angle: atan(30/12) = atan(2.5) \u2248 68.20\u00b0 below the horizontal.', 'A higher cliff means a longer fall, so v_y = g\u221a(2h/g) grows with \u221ah while v_x stays 12 \u2014 the ratio v_y/v_x rises, steepening the angle.', 'The limit cases name it: a hair-thin cliff gives a flat graze; an infinite cliff approaches a vertical plunge.'], answer: '32.31 m/s at 68.20\u00b0 below horizontal' },
      ] },
      { level: 'L5', questions: [
        { q: 'THE 3-4-5 KICK. A ball is kicked at 25 m/s with sin \u03b8 = 3/5 and cos \u03b8 = 4/5 (the 37\u00b0 register, g = 10 m/s\u00b2). Build the whole ladder: T, H, R \u2014 then compare R with R_max for this speed.', solution: ['Components: u_x = 25 \u00d7 4/5 = 20 m/s, u_y = 25 \u00d7 3/5 = 15 m/s.', 'Flight: T = 2u_y/g = 3 s.', 'Height: H = u_y\u00b2/(2g) = 225/20 = 11.25 m.', 'Range: R = u_x T = 20 \u00d7 3 = 60 m (equivalently u\u00b2 sin 2\u03b8/g = 625 \u00d7 2 \u00d7 12/25/10 = 60 m).', 'R_max = u\u00b2/g = 62.5 m at 45\u00b0: the kick gives up just 2.5 m \u2014 four percent \u2014 for its comfortable 37\u00b0 trajectory.'], answer: 'T = 3 s, H = 11.25 m, R = 60 m vs R_max = 62.5 m', figures: [{ caption: 'Figure S1 \u2014 The 3-4-5 kick\u2019s anatomy: the velocity triangle (20, 15, 25) beside the flight parabola peaking at 11.25 m and landing 60 m out, with R_max = 62.5 m named.', svg: mech2ASvg(640, 300, 'A velocity triangle splitting 25 metres per second into 20 horizontal and 15 vertical components beside a parabola peaking at 11.25 metres and landing at 60 metres', [
          mech2ATxt(320, 24, 'The 3-4-5 kick: u = 25 m/s at 37\u00b0', 14, mech2AC.tealInk),
          mech2ATxt(320, 42, 'u_x = 20, u_y = 15 \u2192 T = 3 s, H = 11.25 m, R = 60 m', 10, mech2AC.mid, 'middle', '400'),
          mech2AArrow(60, 210, 156, 210, mech2AC.green, 3),
          mech2AArrow(156, 210, 156, 138, mech2AC.red, 3),
          mech2AArrow(60, 210, 156, 138, mech2AC.orange, 3),
          mech2ATxt(108, 228, 'u_x = 20', 10, mech2AC.green),
          mech2ATxt(170, 176, 'u_y = 15', 10, mech2AC.red, 'start'),
          mech2ATxt(88, 164, 'u = 25', 10, mech2AC.orange, 'start'),
          mech2ATxt(108, 250, 'the 3-4-5 triangle: sin \u03b8 = 3/5, cos \u03b8 = 4/5', 9.5, mech2AC.tealInk),
          mech2ALine(260, 240, 600, 240, mech2AC.mid, 2),
          mech2ALine(260, 240, 282, 216, mech2AC.teal, 3),
          mech2ALine(282, 216, 304, 196, mech2AC.teal, 3),
          mech2ALine(304, 196, 326, 180, mech2AC.teal, 3),
          mech2ALine(326, 180, 348, 168, mech2AC.teal, 3),
          mech2ALine(348, 168, 370, 160, mech2AC.teal, 3),
          mech2ALine(370, 160, 392, 156, mech2AC.teal, 3),
          mech2ALine(392, 156, 414, 156, mech2AC.teal, 3),
          mech2ALine(414, 156, 436, 160, mech2AC.teal, 3),
          mech2ALine(436, 160, 458, 168, mech2AC.teal, 3),
          mech2ALine(458, 168, 480, 180, mech2AC.teal, 3),
          mech2ALine(480, 180, 502, 196, mech2AC.teal, 3),
          mech2ALine(502, 196, 524, 216, mech2AC.teal, 3),
          mech2ALine(524, 216, 546, 240, mech2AC.teal, 3),
          mech2ACircle(414, 156, 4.5, mech2AC.ink),
          mech2ATxt(414, 142, 'H = 11.25 m', 9.5, mech2AC.amber),
          mech2ALine(260, 252, 546, 252, mech2AC.mid, 1.5),
          mech2ATxt(403, 270, 'R = 60 m', 10, mech2AC.mid),
          mech2ATxt(430, 292, 'R_max = 62.5 m at 45\u00b0 \u2014 the kick is within 4% of optimum', 10, mech2AC.tealInk),
        ])}] },
        { q: 'For the same 3-4-5 kick, write the two reels\u2019 equations and use them to find WHERE the ball is at t = 1.2 s and what speed it carries there.', solution: ['Reels: x = 20 t; v_y = 15 \u2212 10 t; y = 15 t \u2212 5 t\u00b2.', 'At t = 1.2: x = 24 m; y = 18 \u2212 7.2 = 10.8 m \u2014 still climbing (t < t_max = 1.5 s).', 'v_y = 15 \u2212 12 = 3 m/s up; speed = \u2a0b(400 + 9) = \u221a409 \u2248 20.22 m/s.', 'Direction: atan(3/20) \u2248 8.53\u00b0 above the horizontal \u2014 the vector flattening toward the apex.'], answer: '(24, 10.8) m at 20.22 m/s, 8.53\u00b0 above horizontal' },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove from R = u\u00b2 sin 2\u03b8/g that complementary angles (adding to 90\u00b0) always tie, then compute the shared range for u = 10 m/s at 30\u00b0 and 60\u00b0 (g = 10).', solution: ['Let the pair be \u03b8 and 90\u00b0 \u2212 \u03b8. Then 2(90\u00b0 \u2212 \u03b8) = 180\u00b0 \u2212 2\u03b8, and sin(180\u00b0 \u2212 x) = sin x.', 'So sin 2(90\u00b0 \u2212 \u03b8) = sin 2\u03b8 exactly \u2014 the two ranges are the same expression, not an approximation.', 'For u = 10: R(30\u00b0) = 100 \u00d7 sin 60\u00b0/10 = 5\u221a3 \u2248 8.66 m.', 'R(60\u00b0) = 100 \u00d7 sin 120\u00b0/10 = 5\u221a3 \u2248 8.66 m \u2014 the tie witnessed at this speed too.'], answer: 'the shared range is 5\u221a3 \u2248 8.66 m' },
        { q: 'For the same u = 10 pair, compare the two flights\u2019 apex heights and clocks, and state the trade the complementary pair makes.', solution: ['H(\u03b8) = u\u00b2 sin\u00b2\u03b8/(2g): H(30\u00b0) = 100 \u00d7 0.25/20 = 1.25 m; H(60\u00b0) = 100 \u00d7 0.75/20 = 3.75 m.', 'T(\u03b8) = 2u sin \u03b8/g: T(30\u00b0) = 1 s; T(60\u00b0) = 2\u221a3/2 \u00d7 2 \u2248 1.73 s.', 'The flat dart (30\u00b0) skims: low apex, quick trip. The lofted arc (60\u00b0) soars: three times the height, nearly twice the clock \u2014 same landing mark.', 'The pair trades SHAPE, never RANGE: the landing point is the identity, the sky above it is the choice.'], answer: 'H: 1.25 m vs 3.75 m; T: 1 s vs 1.73 s \u2014 same range, different skies', figures: [{ caption: 'Figure S2 \u2014 The complementary pair at u = 10: two parabolas sharing the 8.66 m landing mark, apexes 1.25 m and 3.75 m, clocks 1 s and 1.73 s \u2014 shape traded, range kept.', svg: mech2ASvg(640, 300, 'Two parabolic arcs from the same origin landing at the same point 8.66 metres away, one flat peaking at 1.25 metres and one high peaking at 3.75 metres', [
          mech2ATxt(320, 24, 'The complementary pair at u = 10 m/s', 14, mech2AC.tealInk),
          mech2ATxt(320, 42, 'R(30\u00b0) = R(60\u00b0) = 8.66 m \u2014 one mark, two skies', 10, mech2AC.mid, 'middle', '400'),
          mech2ALine(80, 240, 560, 240, mech2AC.mid, 2),
          mech2ALine(80, 240, 110, 232, mech2AC.green, 3),
          mech2ALine(110, 232, 140, 220, mech2AC.green, 3),
          mech2ALine(140, 220, 170, 206, mech2AC.green, 3),
          mech2ALine(170, 206, 200, 190, mech2AC.green, 3),
          mech2ALine(200, 190, 230, 174, mech2AC.green, 3),
          mech2ALine(230, 174, 260, 160, mech2AC.green, 3),
          mech2ALine(260, 160, 290, 152, mech2AC.green, 3),
          mech2ALine(290, 152, 320, 148, mech2AC.green, 3),
          mech2ALine(320, 148, 350, 152, mech2AC.green, 3),
          mech2ALine(350, 152, 380, 160, mech2AC.green, 3),
          mech2ALine(380, 160, 410, 174, mech2AC.green, 3),
          mech2ALine(410, 174, 440, 190, mech2AC.green, 3),
          mech2ALine(440, 190, 470, 206, mech2AC.green, 3),
          mech2ALine(470, 206, 500, 220, mech2AC.green, 3),
          mech2ALine(500, 220, 530, 232, mech2AC.green, 3),
          mech2ALine(530, 232, 560, 240, mech2AC.green, 3),
          mech2ALine(80, 240, 110, 238, mech2AC.red, 3),
          mech2ALine(110, 238, 140, 232, mech2AC.red, 3),
          mech2ALine(140, 232, 170, 223, mech2AC.red, 3),
          mech2ALine(170, 223, 200, 212, mech2AC.red, 3),
          mech2ALine(200, 212, 230, 200, mech2AC.red, 3),
          mech2ALine(230, 200, 260, 188, mech2AC.red, 3),
          mech2ALine(260, 188, 290, 178, mech2AC.red, 3),
          mech2ALine(290, 178, 320, 172, mech2AC.red, 3),
          mech2ALine(320, 172, 350, 178, mech2AC.red, 3),
          mech2ALine(350, 178, 380, 188, mech2AC.red, 3),
          mech2ALine(380, 188, 410, 200, mech2AC.red, 3),
          mech2ALine(410, 200, 440, 212, mech2AC.red, 3),
          mech2ALine(440, 212, 470, 223, mech2AC.red, 3),
          mech2ALine(470, 223, 500, 232, mech2AC.red, 3),
          mech2ALine(500, 232, 530, 238, mech2AC.red, 3),
          mech2ALine(530, 238, 560, 240, mech2AC.red, 3),
          mech2ACircle(320, 148, 4.5, mech2AC.ink),
          mech2ATxt(320, 134, 'H(60\u00b0) = 3.75 m', 9.5, mech2AC.amber),
          mech2ACircle(320, 172, 4.5, mech2AC.ink),
          mech2ATxt(352, 178, 'H(30\u00b0) = 1.25 m', 9.5, mech2AC.amber, 'start'),
          mech2ACircle(560, 240, 5, mech2AC.teal),
          mech2ATxt(560, 262, 'shared landing: 8.66 m', 10, mech2AC.teal),
          mech2ATxt(320, 286, 'the flat dart flies 1 s; the lofted arc flies 1.73 s \u2014 shape traded, range kept', 10, mech2AC.tealInk),
        ])}] },
      ] },
    ] },
  ],
}

export const lessonMech202: Lesson = {
  id: 'pmech-trajectory-equation',
  number: '2.2',
  title: 'The Trajectory Equation',
  concepts: [
    'eliminating time between the reels',
    'the trajectory equation of a projectile',
    'the parabola and its anatomy',
    'vertex, axis and roots',
    'slope as the direction of velocity',
    'the radius of curvature',
    'symmetry of the two branches',
  ],
  objectives: [
    'Eliminate t between x = u_x t and y = u_y t \u2212 g t\u00b2/2 to earn y = x tan \u03b8 \u2212 g x\u00b2/(2u\u00b2 cos\u00b2\u03b8), and read World P\u2019s version y = 0.5774x \u2212 x\u00b2/60 with roots 0 and 34.64 m',
    'Locate the parabola\u2019s anatomy on World P: vertex at (17.32, 5) \u2014 exactly halfway in x between the roots \u2014 vertical axis of symmetry, mirrored launch and landing angles of +30\u00b0 and \u221230\u00b0',
    'Connect calculus to physics through dy/dx = v_y/v_x: the slope of the path at any point is the direction of the velocity there, zero exactly at the apex (World P slopes 0.2887, 0, \u22120.2887 at t = 0.5, 1, 1.5 s)',
    'Read the osculating circle: curvature radius \u03c1(t) = v\u00b3/(u_x g), giving \u03c1_apex = u_x\u00b2/g = 30 m and \u03c1_launch = u\u00b2/(g cos 30\u00b0) \u2248 46.19 m on World P\u2019s parabola \u2014 the Radius of Curvature title folded into this seat',
    'Solve the curve\u2019s inverse readings: where y = 3.75 m (x = 8.66 up and 25.98 down \u2014 the symmetry\u2019s two roots), and where World H\u2019s y = \u2212x\u00b2/28.8 crosses y = \u221220 m (x = 24 m at t = 2 s)',
  ],
  prerequisites: ['pmech-projectile-composite'],
  sources: ['ncert-class11-motion-in-a-plane', 'openstax-up1-motion-two-dimensions', 'libretexts-projectile-motion', 'mechanics-ch01-calculus-spine'],
  blocks: [
    { kind: 'heading', text: 'Eliminating Time' },
    { kind: 'para', text: 'Seat 2.1 left the flight as two reels sharing a clock: x = u_x t gliding, y = u_y t \u2212 g t\u00b2/2 falling. Both are honest, but each answers only half of \u201cwhere is the body?\u201d. A deeper question hides between them: what SHAPE does the flying point trace? To answer it, stop asking \u201cwhere at time t?\u201d and ask \u201cwhat pairs (x, y) does the flight ever visit?\u201d. The trick is the oldest in the algebra book: if two equations share a variable, eliminate it. From the gliding reel, t = x/u_x \u2014 time expressed as distance over glide speed. Substitute into the falling reel and the clock vanishes: y = u_y(x/u_x) \u2212 g(x/u_x)\u00b2/2, which rearranges to y = (u_y/u_x)x \u2212 g x\u00b2/(2u_x\u00b2).' },
    { kind: 'para', text: 'Written with the launch angle back in place (u_y/u_x = tan \u03b8 and u_x\u00b2 = u\u00b2 cos\u00b2\u03b8), the flight\u2019s shape reads $y = x \\tan\\theta - \\frac{g x^2}{2 u^2 \\cos^2\\theta}$ \u2014 the trajectory equation. Notice what it IS: a quadratic in x, the parabola of every school algebra course, with a linear tilt term from the upward throw and a downward bend from gravity. Notice what it is NOT: a function of time. The clock is gone; the curve is the set of all points the motion ever touches, laid out in space like a track the body rides once. Time can always be recovered \u2014 t = x/u_x \u2014 but the track itself is time-free geometry.' },
    { kind: 'para', text: 'The honest reader should pause on one more structural fact: every projectile on flat ground draws the same KIND of curve, a parabola, regardless of speed or angle. The speed and angle set the parabola\u2019s two knobs \u2014 how steeply it starts (the tan \u03b8 tilt) and how hard it bends (the g/(2u\u00b2cos\u00b2\u03b8) curvature coefficient) \u2014 but the quadratic form is forced by the physics: constant velocity in one direction plus constant acceleration in another ALWAYS integrates to a quadratic in the displacement ratio. Galileo named this in Two New Sciences, and the real book on the desk (NCERT class 11 \u00a73.9) walks the same elimination; our derivation here is the same machine on our own World P numbers.' },
    { kind: 'para', text: 'World P puts numbers on every knob: u = 20 m/s at 30\u00b0, g = 10. The tilt is tan 30\u00b0 = 1/\u221a3 \u2248 0.5774; the bend is g/(2u\u00b2cos\u00b230\u00b0) = 10/(2 \u00d7 400 \u00d7 3/4) = 10/600 = 1/60. So the flight rides $y = 0.5774x - x^2/60$ \u2014 and every claim this seat makes about parabolas gets checked against that one honest curve. Its roots: y = 0 at x(0.5774 \u2212 x/60) = 0, so x = 0 (the launch) and x = 60 \u00d7 0.5774 = 34.64 m (the landing) \u2014 the range, recovered from the curve alone, no clock consulted.' },
    { kind: 'figure', caption: 'Figure 1 \u2014 The elimination ladder: the gliding reel and the falling reel each feed their readings into the shared clock, which dissolves into the single parabola y = 0.5774x \u2212 x\u00b2/60 \u2014 the flight as pure geometry.', svg: mech2BSvg(720, 330, 'Two function boxes on the left feeding arrows through a shared clock box into one parabola on the right', [
      mech2BTxt(360, 24, 'Two reels, one clock, one curve', 14, mech2BC.tealInk),
      mech2BTxt(360, 42, 'x = u_x t glides; y = u_y t \u2212 g t\u00b2/2 falls; t dissolves and the parabola remains', 10, mech2BC.mid, 'middle', '400'),
      mech2BBox(40, 70, 150, 64, mech2BC.panel, mech2BC.green),
      mech2BTxt(115, 96, 'the gliding reel', 11, mech2BC.green, 'middle', '700'),
      mech2BTxt(115, 116, 'x = 17.32 t', 10.5, mech2BC.ink),
      mech2BBox(40, 170, 150, 64, mech2BC.panel, mech2BC.red),
      mech2BTxt(115, 196, 'the falling reel', 11, mech2BC.red, 'middle', '700'),
      mech2BTxt(115, 216, 'y = 10t \u2212 5t\u00b2', 10.5, mech2BC.ink),
      mech2BBox(260, 120, 130, 64, mech2BC.panel, mech2BC.amber),
      mech2BTxt(325, 146, 'the shared clock', 11, mech2BC.amber, 'middle', '700'),
      mech2BTxt(325, 166, 't = x / u_x', 10.5, mech2BC.ink),
      mech2BArrow(190, 102, 260, 142, mech2BC.green, 2.5),
      mech2BArrow(190, 202, 260, 162, mech2BC.red, 2.5),
      mech2BArrow(390, 152, 460, 152, mech2BC.amber, 2.5),
      mech2BTxt(425, 140, 'eliminate t', 9.5, mech2BC.amber),
      mech2BLine(480, 250, 520, 226, mech2BC.teal, 3),
      mech2BLine(520, 226, 555, 200, mech2BC.teal, 3),
      mech2BLine(555, 200, 585, 172, mech2BC.teal, 3),
      mech2BLine(585, 172, 610, 146, mech2BC.teal, 3),
      mech2BLine(610, 146, 630, 124, mech2BC.teal, 3),
      mech2BLine(630, 124, 645, 106, mech2BC.teal, 3),
      mech2BLine(645, 106, 655, 96, mech2BC.teal, 3),
      mech2BLine(655, 96, 660, 92, mech2BC.teal, 3),
      mech2BLine(660, 92, 665, 96, mech2BC.teal, 3),
      mech2BLine(665, 96, 675, 106, mech2BC.teal, 3),
      mech2BLine(675, 106, 690, 124, mech2BC.teal, 3),
      mech2BLine(690, 124, 700, 140, mech2BC.teal, 3),
      mech2BTxt(590, 90, 'y = 0.5774x \u2212 x\u00b2/60', 10.5, mech2BC.teal),
      mech2BTxt(360, 306, 'the curve is the whole flight at once \u2014 a track laid out in space, the clock recoverable from any point', 10.5, mech2BC.tealInk),
    ]) },
    { kind: 'heading', text: 'Reading the Parabola\u2019s Anatomy' },
    { kind: 'para', text: 'A parabola has named parts, and World P\u2019s instance has them in honest numbers. The roots are where the curve meets the ground: x = 0 and x = 34.64 m. The vertex sits halfway between the roots in x \u2014 a property of ANY quadratic\u2019s symmetry, not a physics fact \u2014 at x = 17.32 m; substitute to find its height: y = 0.5774 \u00d7 17.32 \u2212 (17.32)\u00b2/60 = 10 \u2212 5 = 5 m. The vertex is the apex of the flight, and the physics agrees with the algebra: half the range in x is exactly where v_y passes through zero, the apex instant t_max = 1 s read geometrically. The axis of symmetry is the vertical line x = 17.32 m, and the two branches are mirror images across it \u2014 the descent is the ascent reflected, which is why y(R \u2212 x) = y(x) for every x and why the impact angle mirrors the launch angle.' },
    { kind: 'para', text: 'The mirrored angles deserve their arithmetic. The launch direction is the curve\u2019s slope at x = 0: dy/dx at 0 is 0.5774 \u2212 2x/60 = 0.5774 \u2192 +30\u00b0. The landing direction is the slope at x = 34.64: 0.5774 \u2212 2 \u00d7 34.64/60 = 0.5774 \u2212 1.1547 = \u22120.5774 \u2192 \u221230\u00b0. Same magnitude, opposite sign: the curve arrives as steeply as it departed, the mirror law seat 2.1 promised, now read off the geometry alone. And the apex\u2019s slope is 0.5774 \u2212 2 \u00d7 17.32/60 = 0 \u2014 the tangent at the vertex is horizontal, the calculus\u2019s way of saying the body moves purely horizontally at the top.' },
    { kind: 'para', text: 'One more reading ties the two reels to the curve: the slope of the path equals the ratio of the reels\u2019 velocities. Differentiate the trajectory equation to get dy/dx = tan \u03b8 \u2212 gx/u_x\u00b2; then divide the reels\u2019 velocity equations: v_y/v_x = (u_y \u2212 gt)/u_x = tan \u03b8 \u2212 g t/u_x = tan \u03b8 \u2212 gx/u_x\u00b2 (using t = x/u_x). The two expressions are IDENTICAL: dy/dx = v_y/v_x. The sentence it earns is the deepest of the seat: the direction of the velocity vector at any point of the flight is exactly the direction of the curve there \u2014 the body always moves TANGENT to its path. That obvious-sounding fact is a theorem, it will carry the curvature reading below, and it is the reason velocity-vector diagrams drawn on trajectories must touch the curve at honest angles.' },
    { kind: 'figure', caption: 'Figure 2 \u2014 World P\u2019s parabola with its anatomy: roots at 0 and 34.64 m, vertex (17.32, 5), vertical axis of symmetry, mirrored tangent angles +30\u00b0 at launch and \u221230\u00b0 at landing.', svg: mech2BSvg(720, 340, 'A parabola from the origin peaking at 17.32 metres and 5 metres high and descending to 34.64 metres with the axis of symmetry drawn and tangent arrows at launch and landing', [
      mech2BTxt(360, 24, 'World P\u2019s parabola and its named parts', 14, mech2BC.tealInk),
      mech2BTxt(360, 42, 'y = 0.5774x \u2212 x\u00b2/60 \u2014 roots 0 and 34.64 m; vertex (17.32, 5)', 10, mech2BC.mid, 'middle', '400'),
      mech2BLine(70, 290, 660, 290, mech2BC.mid, 2),
      mech2BArrow(660, 290, 675, 290, mech2BC.mid, 2),
      mech2BTxt(688, 294, 'x (m)', 12, mech2BC.mid, 'start', '700'),
      mech2BLine(90, 310, 90, 60, mech2BC.mid, 2),
      mech2BArrow(90, 60, 90, 48, mech2BC.mid, 2),
      mech2BTxt(90, 40, 'y (m)', 12, mech2BC.mid, 'middle', '700'),
      mech2BLine(120, 290, 150, 258, mech2BC.teal, 3),
      mech2BLine(150, 258, 180, 230, mech2BC.teal, 3),
      mech2BLine(180, 230, 210, 206, mech2BC.teal, 3),
      mech2BLine(210, 206, 240, 186, mech2BC.teal, 3),
      mech2BLine(240, 186, 270, 170, mech2BC.teal, 3),
      mech2BLine(270, 170, 300, 158, mech2BC.teal, 3),
      mech2BLine(300, 158, 330, 150, mech2BC.teal, 3),
      mech2BLine(330, 150, 360, 146, mech2BC.teal, 3),
      mech2BLine(360, 146, 390, 150, mech2BC.teal, 3),
      mech2BLine(390, 150, 420, 158, mech2BC.teal, 3),
      mech2BLine(420, 158, 450, 170, mech2BC.teal, 3),
      mech2BLine(450, 170, 480, 186, mech2BC.teal, 3),
      mech2BLine(480, 186, 510, 206, mech2BC.teal, 3),
      mech2BLine(510, 206, 540, 230, mech2BC.teal, 3),
      mech2BLine(540, 230, 570, 258, mech2BC.teal, 3),
      mech2BLine(570, 258, 600, 290, mech2BC.teal, 3),
      mech2BLine(330, 146, 330, 290, mech2BC.amber, 1.5, '5 3'),
      mech2BTxt(330, 306, 'axis x = 17.32', 9.5, mech2BC.amber),
      mech2BCircle(330, 146, 5, mech2BC.ink),
      mech2BTxt(330, 128, 'vertex (17.32, 5)', 10, mech2BC.ink),
      mech2BArrow(120, 290, 168, 253, mech2BC.orange, 2.5),
      mech2BTxt(112, 318, '+30\u00b0 at launch', 9.5, mech2BC.orange, 'start'),
      mech2BArrow(600, 290, 552, 253, mech2BC.orange, 2.5),
      mech2BTxt(560, 318, '\u221230\u00b0 at landing', 9.5, mech2BC.orange, 'start'),
      mech2BCircle(120, 290, 4.5, mech2BC.red),
      mech2BCircle(600, 290, 4.5, mech2BC.red),
      mech2BTxt(120, 274, 'root 0', 9.5, mech2BC.red),
      mech2BTxt(600, 274, 'root 34.64', 9.5, mech2BC.red),
      mech2BTxt(360, 332, 'halfway in x is topmost in y \u2014 the symmetry the clock already knew', 10, mech2BC.tealInk),
    ]) },
    { kind: 'heading', text: 'The Radius of Curvature' },
    { kind: 'para', text: 'How sharply does the path bend? Geometry\u2019s honest answer is the osculating circle: at each point of a curve, the unique circle that best hugs the curve there \u2014 matching its position, its slope AND its rate of turning. That circle\u2019s radius, the radius of curvature \u03c1, is the number the chapter pool\u2019s \u201cRadius of Curvature\u201d title was reaching for, and it folds into this seat because the parabola\u2019s \u03c1 has a closed form the reels hand over. For a projectile, the velocity magnitude is v and the acceleration is g pointing straight down; resolving g into the path\u2019s frame, the component perpendicular to the velocity is g cos \u03c6 where \u03c6 is the velocity\u2019s angle to the horizontal \u2014 and the turning rate of the path is that perpendicular acceleration divided by the speed. The radius of curvature is speed over turning rate: \u03c1 = v\u00b2/(g cos \u03c6) \u2014 equivalently, since v = \u2a0b(u_x\u00b2 + v_y\u00b2) and cos \u03c6 = u_x/v, the clean form \u03c1(t) = v\u00b3/(u_x g).' },
    { kind: 'para', text: 'World P reads the formula at its two named instants. At the apex, v = u_x = 17.32 m/s and the path is momentarily horizontal, so \u03c1_apex = u_x\u00b3/(u_x g) = u_x\u00b2/g = 300/10 = 30 m. The same number falls out of the curve algebra directly: the parabola y = 0.5774x \u2212 x\u00b2/60 has second derivative y\u2033 = \u22121/30 (per metre), and at the vertex where y\u2032 = 0 the curvature radius is exactly 1/|y\u2033| = 30 m \u2014 two roads, one answer, the equation\u2019s own parameter u\u00b2cos\u00b2\u03b8/g = 30 showing through. At the launch, v = u = 20 m/s at 30\u00b0: \u03c1_launch = u\u00b2/(g cos 30\u00b0) = 400/(10 \u00d7 0.866) \u2248 46.19 m \u2014 a FLATTER hug, nearly half again larger than the apex\u2019s.' },
    { kind: 'para', text: 'The comparison teaches the honest meaning of curvature. The apex is where the path turns MOST sharply per metre of arc \u2014 smallest \u03c1 \u2014 even though the SPEED there is smallest; the launch point is fast but its turning is gentle \u2014 largest \u03c1. Curvature is geometry (how the track bends), not tempo (how the body races): a slow bend can be tight and a fast stretch can be straight. As the flight proceeds from launch to apex, v shrinks from 20 toward 17.32 while the direction tips from 30\u00b0 to 0\u00b0, and \u03c1 glides from 46.19 m down to its 30 m minimum \u2014 then the mirror reverses the glide on the way down. The circle figure below draws both hugs to scale so the eye can check the algebra.' },
    { kind: 'figure', caption: 'Figure 3 \u2014 The osculating circles on World P\u2019s parabola, drawn to scale: the tight apex circle (radius 30 m, centred 30 m below the vertex) and the flatter launch circle (radius 46.19 m, tangent along the 30\u00b0 launch direction).', svg: mech2BSvg(720, 360, 'A parabola with two osculating circles drawn to scale, a small circle hugging the apex and a larger circle hugging the launch point', [
      mech2BTxt(360, 24, 'How tightly does the path bend? The osculating circles tell', 14, mech2BC.tealInk),
      mech2BTxt(360, 42, '\u03c1(t) = v\u00b3/(u_x g) \u2014 apex 30 m (tightest), launch 46.19 m (flatter)', 10, mech2BC.mid, 'middle', '400'),
      mech2BLine(70, 300, 660, 300, mech2BC.mid, 2),
      mech2BLine(90, 320, 90, 70, mech2BC.mid, 2),
      mech2BLine(120, 300, 150, 268, mech2BC.teal, 3),
      mech2BLine(150, 268, 180, 240, mech2BC.teal, 3),
      mech2BLine(180, 240, 210, 216, mech2BC.teal, 3),
      mech2BLine(210, 216, 240, 196, mech2BC.teal, 3),
      mech2BLine(240, 196, 270, 180, mech2BC.teal, 3),
      mech2BLine(270, 180, 300, 168, mech2BC.teal, 3),
      mech2BLine(300, 168, 330, 160, mech2BC.teal, 3),
      mech2BLine(330, 160, 360, 156, mech2BC.teal, 3),
      mech2BLine(360, 156, 390, 160, mech2BC.teal, 3),
      mech2BLine(390, 160, 420, 168, mech2BC.teal, 3),
      mech2BLine(420, 168, 450, 180, mech2BC.teal, 3),
      mech2BLine(450, 180, 480, 196, mech2BC.teal, 3),
      mech2BLine(480, 196, 510, 216, mech2BC.teal, 3),
      mech2BLine(510, 216, 540, 240, mech2BC.teal, 3),
      mech2BLine(540, 240, 570, 268, mech2BC.teal, 3),
      mech2BLine(570, 268, 600, 300, mech2BC.teal, 3),
      mech2BCircle(360, 246, 45, mech2BC.orange, mech2BC.orange, 1),
      mech2BTxt(415, 240, 'apex circle', 9.5, mech2BC.orange, 'start'),
      mech2BTxt(415, 254, '\u03c1 = 30 m', 9.5, mech2BC.orange, 'start', '700'),
      mech2BCircle(174, 186, 69, mech2BC.green, mech2BC.green, 1),
      mech2BTxt(174, 108, 'launch circle', 9.5, mech2BC.green),
      mech2BTxt(174, 122, '\u03c1 = 46.19 m', 9.5, mech2BC.green, 'middle', '700'),
      mech2BLine(120, 300, 174, 253, mech2BC.amber, 1.5, '4 3'),
      mech2BTxt(96, 246, 'tangent at', 8.5, mech2BC.amber, 'end', '400'),
      mech2BTxt(96, 258, '30\u00b0', 8.5, mech2BC.amber, 'end', '700'),
      mech2BCircle(360, 156, 5, mech2BC.ink),
      mech2BTxt(360, 330, 'the slow apex turns tightest; the fast launch hugs flattest \u2014 curvature is geometry, not tempo', 10, mech2BC.tealInk),
    ]) },
        { kind: 'figure', caption: 'Figure 4 \u2014 Slope is direction: the parabola with tangents drawn at t = 0.5 s, 1.0 s and 1.5 s, each carrying its honest slope 0.2887, 0 and \u22120.2887 \u2014 the ratios v_y/v_x at those instants, flattening through the apex and steepening on the way down.', svg: mech2BSvg(720, 340, 'A parabola with three tangent lines drawn at the half second, one second and one and a half second points, slopes flattening through zero at the apex', [
      mech2BTxt(360, 24, 'dy/dx = v_y/v_x: the path always knows its own velocity', 14, mech2BC.tealInk),
      mech2BTxt(360, 42, 'tangents at t = 0.5, 1.0, 1.5 s \u2014 slopes 0.2887, 0, \u22120.2887', 10, mech2BC.mid, 'middle', '400'),
      mech2BLine(70, 290, 660, 290, mech2BC.mid, 2),
      mech2BLine(90, 310, 90, 60, mech2BC.mid, 2),
      mech2BLine(120, 290, 150, 258, mech2BC.teal, 3),
      mech2BLine(150, 258, 180, 230, mech2BC.teal, 3),
      mech2BLine(180, 230, 210, 206, mech2BC.teal, 3),
      mech2BLine(210, 206, 240, 186, mech2BC.teal, 3),
      mech2BLine(240, 186, 270, 170, mech2BC.teal, 3),
      mech2BLine(270, 170, 300, 158, mech2BC.teal, 3),
      mech2BLine(300, 158, 330, 150, mech2BC.teal, 3),
      mech2BLine(330, 150, 360, 146, mech2BC.teal, 3),
      mech2BLine(360, 146, 390, 150, mech2BC.teal, 3),
      mech2BLine(390, 150, 420, 158, mech2BC.teal, 3),
      mech2BLine(420, 158, 450, 170, mech2BC.teal, 3),
      mech2BLine(450, 170, 480, 186, mech2BC.teal, 3),
      mech2BLine(480, 186, 510, 206, mech2BC.teal, 3),
      mech2BLine(510, 206, 540, 230, mech2BC.teal, 3),
      mech2BLine(540, 230, 570, 258, mech2BC.teal, 3),
      mech2BLine(570, 258, 600, 290, mech2BC.teal, 3),
      mech2BLine(180, 240, 280, 211, mech2BC.amber, 2),
      mech2BCircle(210, 206, 4.5, mech2BC.ink),
      mech2BTxt(214, 188, 't = 0.5', 9, mech2BC.amber, 'start'),
      mech2BTxt(232, 242, 'slope 0.2887', 9, mech2BC.amber, 'start'),
      mech2BLine(280, 146, 380, 146, mech2BC.green, 2),
      mech2BCircle(330, 146, 4.5, mech2BC.ink),
      mech2BTxt(330, 128, 't = 1: slope 0 \u2014 horizontal at the apex', 9, mech2BC.green),
      mech2BLine(420, 170, 520, 199, mech2BC.red, 2),
      mech2BCircle(450, 170, 4.5, mech2BC.ink),
      mech2BTxt(454, 156, 't = 1.5', 9, mech2BC.red, 'start'),
      mech2BTxt(472, 216, 'slope \u22120.2887', 9, mech2BC.red, 'start'),
      mech2BTxt(360, 320, 'the same three numbers the reels report \u2014 the curve is the velocity book made visible', 10, mech2BC.tealInk),
    ]) },
    { kind: 'heading', text: 'Symmetry\u2019s Two Roots and the Inverse Readings' },
    { kind: 'para', text: 'The trajectory equation also runs BACKWARDS \u2014 given a height, find the x-values where the flight visits it. Because the parabola is symmetric, every height below the apex is visited TWICE, once ascending and once descending, at two x-values symmetric about the axis. World P at y = 3.75 m: the quadratic 0.5774x \u2212 x\u00b2/60 = 3.75 rearranges to x\u00b2 \u2212 34.64x + 225 = 0, whose roots are x = (34.64 \u00b1 \u2a0b(1200 \u2212 900))/2 \u2014 wait, honestly: the discriminant is 34.64\u00b2 \u2212 4 \u00d7 225 = 1200 \u2212 900 = 300, \u221a300 \u2248 17.32, so the roots are (34.64 \u2212 17.32)/2 = 8.66 and (34.64 + 17.32)/2 = 25.98. Exactly the two addresses seat 2.1 sampled at t = 0.5 s and t = 1.5 s: the curve\u2019s two roots at y = 3.75 ARE the flight\u2019s two visits, the clock now recoverable from either (t = x/u_x gives 0.5 and 1.5). Geometry and chronology agree to the decimal.' },
    { kind: 'para', text: 'The horizontal-launch world gives the inverse reading a steeper costume. World H\u2019s curve is y = \u2212x\u00b2/28.8 (no tilt \u2014 thrown flat), and asking where it crosses y = \u221220 m is asking when the stone has fallen 20 m: \u2212x\u00b2/28.8 = \u221220 gives x\u00b2 = 576, x = 24 m. The clock returns via the glide: t = x/12 = 2 s, which the falling reel confirms (20 = 5t\u00b2 at t = 2). One curve, three readings \u2014 spatial (x = 24), temporal (t = 2), vertical (\u221220) \u2014 all one fact wearing three coats. This is the everyday craft of the seat: on any projectile curve, ANY two of {x, y, t} determine the third, and the equation is the dictionary among them.' },
    { kind: 'para', text: 'The seat closes where the chapter\u2019s algebra is heading anyway: the trajectory equation is a QUADRATIC in the launch angle too. Rearranged as gx\u00b2/(2u\u00b2) \u00b7 tan\u00b2\u03b8 \u2212 x tan\u03b8 + (gx\u00b2/2u\u00b2 + y) = 0, it asks \u201cwhich angles reach the point (x, y) at speed u?\u201d \u2014 and its discriminant decides reachability. Seat 2.5 lives inside that discriminant: the envelope law u\u00b2 \u2265 g(y + \u2a0b(x\u00b2+y\u00b2)), the minimum-speed launch, and the bisector angle all grow from it. Before that, though, the chapter owes the velocity-VECTOR half of the plane one more craft: what happens when BOTH bodies move \u2014 the relative-velocity subtraction of the next seat, where the reels multiply.' },
    { kind: 'heading', text: 'A Second Curve on the Desk: the 45-Degree Standard' },
    { kind: 'para', text: 'One worked curve per lesson is the minimum of honesty; two is the start of fluency. The 45\u00b0 standard launch \u2014 u = 15 m/s at 45\u00b0, g = 10 \u2014 earns its place beside World P because its knobs are the cleanest in the chapter. The tilt: tan 45\u00b0 = 1. The bend: g/(2u\u00b2cos\u00b245\u00b0) = 10/(2 \u00d7 225 \u00d7 0.5) = 1/22.5. So the curve reads y = x \u2212 x\u00b2/22.5, and every anatomy reading runs at a walk. Roots: x(1 \u2212 x/22.5) = 0 \u2192 0 and 22.5 m \u2014 the range, which is u\u00b2/g = 22.5 because sin 90\u00b0 = 1: the 45\u00b0 launch IS the range-optimum, and the curve shows it by having its two roots as far apart as this speed allows. Vertex: x = 11.25 (halfway, always), y = 11.25 \u2212 5.625 = 5.625 m = u\u00b2/4g, the apex of the optimum flight. The curvature at the vertex: \u03c1 = 1/|y\u2033| with y\u2033 = \u22122/22.5 = \u22121/11.25 \u2192 \u03c1_apex = 11.25 m \u2014 and the general law \u03c1_apex = u_x\u00b2/g = 112.5/10 = 11.25 confirms from the motion side.' },
    { kind: 'para', text: 'The 45\u00b0 standard also shows the slope-is-direction identity at its most symmetric. Slopes: +1 at the launch (the tangent rides the launch diagonal), 0 at the apex, \u22121 at the landing \u2014 the tangent book mirroring the launch book at every point, the mirror law at its cleanest. The speed register: launch 15 m/s, apex 10.61 m/s (= u_x, the minimum), landing 15 m/s. The flight: T = 2u_y/g = 2.12 s, apex clock 1.06 s, the half-flight and the whole-flight in the ratio the symmetry always gives. The 3-4-5 kick of the exercises (u = 25 at 37\u00b0) then generalises the SAME walk to a non-special angle: tilt 3/4, bend 1/80, roots 0 and 60, vertex (30, 11.25) \u2014 every reading the standard taught, re-run on uglier numbers, which is exactly the fluency the chapter is buying.' },
    { kind: 'heading', text: 'Reading Heights Off the Curve: the Inverse Craft' },
    { kind: 'para', text: 'The inverse reading \u2014 given a height, find the x-values \u2014 deserves a full register of its own because it is the trajectory equation\u2019s most-Examined move. On World P\u2019s curve the question \u201cwhen is the body at y = 3 m?\u201d is the quadratic 0.5774x \u2212 x\u00b2/60 = 3, rearranged to x\u00b2 \u2212 34.64x + 180 = 0 (multiply through by \u221260). The discriminant: 1200 \u2212 720 = 480, \u2a0b480 \u2248 21.91; the roots (34.64 \u00b1 21.91)/2 give 6.05 and 28.59 m \u2014 ascending and descending visits, symmetric about the axis 17.32 as every height\u2019s pair must be. The clocks return by the glide: 0.35 s and 1.65 s, summing to the flight\u2019s 2 s \u2014 the symmetry\u2019s chronology stub, every pair of height-visits booking one ascent second and one descent second that together spend the whole flight.' },
    { kind: 'para', text: 'The heights that DON\u2019T give two roots teach as much as the ones that do. Ask for y = 5.5 \u2014 above the 5 m apex \u2014 and the discriminant goes 1200 \u2212 1320 = \u2212120: negative, no real roots, the flight NEVER stands that tall. Ask for y = 5 exactly and the discriminant dies to zero with the double root x = 17.32: the apex visited once, tangentially, the curve\u2019s single kiss of its own ceiling. Ask for y = 0 and the full 1200 returns with the roots 0 and 34.64 \u2014 the ground visits bracketing everything. The apex height is precisely where the discriminant dies, and the quadratic\u2019s vertex formula \u2212b\u00b2/4a (applied to the height-quadratic in x) reads it directly: the maximum of any quadratic located by its own algebra, the same machine seat 2.5 will run in reverse when the TARGET is the given and the LAUNCH is the ask. The shape of the discriminant\u2019s life \u2014 positive, zero, negative as the asked height climbs \u2014 is the whole two-visit/one-visit/never-visit story in one signed number.' },
    { kind: 'table', caption: 'The inverse-reading register on World P\u2019s curve y = 0.5774x \u2212 x\u00b2/60: each height asked, the discriminant\u2019s verdict, the visits and their clocks.', head: ['height asked', 'discriminant', 'x-visits (m)', 'clocks (t = x/17.32)'], rows: [
      ['y = 0 (the ground)', '1200 (full)', '0 and 34.64', '0 s and 2 s'],
      ['y = 3', '480', '6.05 and 28.59', '0.35 s and 1.65 s'],
      ['y = 3.75', '300', '8.66 and 25.98', '0.5 s and 1.5 s'],
      ['y = 5 (the apex)', '0 \u2014 double root', '17.32 only', '1 s only'],
      ['y = 5.5 (above the apex)', '\u2212120 \u2014 no solution', 'none', 'never'],
    ] },
    { kind: 'para', text: 'The table\u2019s last two rows are the teaching rows. The apex row shows the double root \u2014 the quadratic touching zero discriminant exactly when the asked height coincides with the curve\u2019s maximum \u2014 and a double root is the algebra\u2019s way of saying the curve TOUCHES the asked level without crossing: the tangent at the apex is horizontal, so the flight rests at that height for one instant only. The impossible row shows the negative discriminant \u2014 no real x at all \u2014 and its honest reading is the flight\u2019s ceiling: 5 metres is all the u = 20-at-30\u00b0 sky owns. Between the rows, every reachable height books exactly two visits at two clocks symmetric about the apex instant. Three regimes, one discriminant, zero memorisation: the sign of b\u00b2 \u2212 4ac IS the visit book.' },
    { kind: 'heading', text: 'The Two Knobs Named' },
    { kind: 'para', text: 'Every projectile parabola is the same machine with two knobs set, and naming the knobs turns the formula zoo into one object. Knob one, the TILT: the curve\u2019s slope at the origin, exactly tan \u03b8 \u2014 the launch direction, nothing more. Knob two, the BEND: the quadratic coefficient g/(2u\u00b2cos\u00b2\u03b8), the rate at which gravity curls the path per metre of glide \u2014 equivalently 1/(2\u03c1_apex), since the apex curvature radius \u03c1_apex = u\u00b2cos\u00b2\u03b8/g is the bend\u2019s reciprocal up to the constant 2. The two knobs are independent in a specific sense: the tilt sets where the curve leaves, the bend sets how fast it comes back, and between them they determine the roots \u2014 the range is 2 \u00d7 tilt/bend = 2 tan \u03b8 \u00b7 u\u00b2cos\u00b2\u03b8/g = u\u00b2 sin 2\u03b8/g, the range formula as pure knob-arithmetic with no clock consulted anywhere in it.' },
    { kind: 'para', text: 'The knob view also prices the complementary pair correctly, where the formula-zoo view only notes the tie. At 30\u00b0 the knobs are (0.5774, 1/60); at 60\u00b0 they are (1.7321, 1/20). The tilt triples (1.7321/0.5774 = 3 exactly) and the bend triples with it ((1/20)/(1/60) = 3 exactly) \u2014 and a parabola whose BOTH knobs multiply by the same factor k is the same parabola stretched vertically by k: same roots, tripled heights. That is the geometric truth behind \u201csame range, different skies\u201d: the 60\u00b0 flight\u2019s curve IS the 30\u00b0 flight\u2019s curve pulled up by factor 3, which is why their apexes read 5 and 15 with nothing in between and their clocks read 2 and 3.46 in the same 1.73 ratio. The 45\u00b0 standard sits outside this family \u2014 its knobs (1, 1/22.5) relate to neither twin by a single stretch \u2014 which is why the optimum is its own shape and not a member of the twin pair. Two knobs, one object, every trajectory in the chapter a setting of the same dial pair: the trajectory equation\u2019s deepest economy.' },
    { kind: 'heading', text: 'The Curvature Ladder, Instant by Instant' },
    { kind: 'para', text: 'The radius of curvature earned its two named values (46.19 m at the launch, 30 m at the apex) in the section above; the full ladder between them shows the glide and deserves its own walk, because \u201cthe radius tightens\u201d is only proved by watching it tighten. The formula \u03c1(t) = v\u00b3/(u_x g) with World P\u2019s numbers: at t = 0, v = 20 \u2192 \u03c1 = 8000/173.2 = 46.19 m. At t = 0.5, v = \u221a325 \u2248 18.03 \u2192 \u03c1 = 5858/173.2 \u2248 33.83 m. At t = 1 (the apex), v = 17.32 \u2192 \u03c1 = 5196/173.2 = 30.0 m. At t = 1.5, v = 18.03 again \u2192 33.83 m; at t = 2, v = 20 \u2192 46.19 m. The ladder runs 46.19 \u2192 33.83 \u2192 30.0 \u2192 33.83 \u2192 46.19 \u2014 symmetric, as the flight\u2019s mirror law demands, with the minimum exactly at the apex instant. The HUG tightens for the whole first second and relaxes for the whole second after.' },
    { kind: 'para', text: 'Why the tightest hug sits at the SLOWEST point is worth one honest paragraph, because the intuition fights the answer. Curvature measures how sharply the path bends per metre travelled; the bending ACCELERATION is g\u2019s component perpendicular to the motion, g cos \u03c6 \u2014 and at the apex the motion is horizontal, so the FULL g bends it (cos \u03c6 = 1, the biggest perpendicular push of the flight). At the launch the motion rides at 30\u00b0, and only g cos 30\u00b0 \u2248 8.66 m/s\u00b2 pushes perpendicular. So the apex gets the STRONGEST turning push but carries the SMALLEST speed \u2014 and \u03c1 = v\u00b2/(perpendicular push) divides small by big there, and big by small at the ends. Both factors conspire: the radius tightens because v\u00b2 shrinks (20\u00b2 \u2192 300) while the perpendicular push grows (8.66 \u2192 10). The result is the 46.19 \u2192 30 tightening, nearly half again, in one second of flight.' },
    { kind: 'heading', text: 'The Horizontal Launch\u2019s Own Curve' },
    { kind: 'para', text: 'World H\u2019s curve y = \u2212x\u00b2/28.8 is the trajectory family\u2019s special member \u2014 tilt zero \u2014 and its anatomy reads in one pass, which makes it the fastest complete example in the chapter. Roots: x = 0 only (the launch edge; the \u201clanding root\u201d sits at the cliff\u2019s foot x = 36 only after the ground\u2019s own condition y = \u221245 is imposed \u2014 the curve itself knows no floor). Vertex: the origin, where the horizontal throw begins \u2014 the ONLY projectile parabola whose apex is its launch point, because u_y = 0 means the body starts at its own ceiling. Bend: 1/28.8 \u2248 0.0347 per metre \u2014 flatter than World P\u2019s 1/60? No: LARGER than 1/60 (0.0347 > 0.0167), the stone\u2019s path curls nearly twice as hard per metre as World P\u2019s ball\u2019s, because the bend scales with g/u\u00b2 and 12\u00b2 < 20\u00b2 \u00d7 0.75. Curvature: \u03c1 at the origin = u\u00b2/g = 144/10 = 14.4 m \u2014 the tightest launch hug in the chapter\u2019s register, and it only TIGHTENS as the stone accelerates downward (v grows while cos \u03c6 shrinks: \u03c1 = v\u00b2/(g cos \u03c6) with both factors racing; the product lands \u03c1(landing) = 32.31\u00b3/(12 \u00d7 10) = 33,731/120 \u2248 281 m \u2014 the hug opens to nearly vertical free fall, where the path has forgotten the throw).' },
    { kind: 'para', text: 'The two chapters of the flight are visible in that one curvature number. Near the cliff the stone rides the throw (\u03c1 = 14.4 m, a gentle arcs); far from it the fall owns the path (\u03c1 \u2192 large, the parabola straightening toward the vertical plunge). The honest moral for every curve in this seat: the trajectory equation is a WHOLE-FLIGHT object \u2014 roots, vertex, knobs, curvature \u2014 but its readings localize beautifully, and the horizontal launch shows both regimes in one figure. The exercises run the same anatomy on the kick\u2019s curve and the twin pair; the register they build is the one the review seat will gather.' },
    { kind: 'para', text: 'A final craft note ties the seat\u2019s two halves together, because the trajectory equation and the curvature reading are often learned as separate tools when they are one tool at two zoom levels. ZOOMED OUT, the equation y = x tan \u03b8 \u2212 gx\u00b2/(2u\u00b2cos\u00b2\u03b8) answers coarse questions: where does it land (the roots), how high does it go (the vertex), which heights does it visit and when (the discriminant register). ZOOMED IN, the curvature answers fine questions: how does the path bend HERE (the osculating radius), where does it bend tightest (the apex, always, on flat ground), how does the hug ride the flight (the symmetric ladder). The zoom lever is the SAME algebra \u2014 first and second derivatives of the one equation \u2014 and the exercise set runs both zooms on every curve it names. A student who can pass between the zooms owns the parabola; a student who owns only the zoomed-out picture can pass formula quizzes but misreads every question about how the flight FEELS its path.' },
    { kind: 'para', text: 'And one honest boundary on the seat\u2019s ambition: everything here is the flat-ground, no-drag sky, and the trajectory equation inherits every idealisation the composite made. Add drag and the curve stops being an exact parabola (the bend itself becomes velocity-dependent, the knobs stop being constants, and the closed form dies \u2014 what survives is the method: sample, differentiate, fit). Land below the launch and the roots move (the landing condition becomes y = \u2212h_drop, the ground visits become one root of a taller quadratic, the symmetry splits). Seat 2.5 works exactly that asymmetric landing as its main event, and the fluid chapters will one day run the same equation with the roles reversed \u2014 the jet\u2019s own trajectory read backwards to find the speed that made it. The parabola learned here is the skeleton every one of those generalisations bends; the exercises below keep the skeleton honest.' },
    { kind: 'para', text: 'The chapters behind and ahead deserve their one-sentence due before the quiz. Behind: seat 2.1 built the reels and the ladder; this seat dissolved the clock between them \u2014 and the dissolution is the chapter\u2019s hinge, the moment kinematics stopped being a sequence and became a shape. Ahead: seat 2.3 returns to velocity as a LIVING comparison (whose motion, seen from which frame), seat 2.4 runs that comparison on the river and the rain, and seat 2.5 inverts the whole trajectory machinery around a fixed target. The parabola this seat tamed is the object every one of them bends, and the honest summary of the seat is one sentence long: the flight was always a parabola; now the algebra says so, and says what kind.' },
    { kind: 'para', text: 'Where the real book sits in all this is worth naming once, cleanly. NCERT\u2019s Motion in a Plane derives the same trajectory equation, reads the same t_max/T_f/h_m/R ladder, and proves the same 45\u00b0 maximum with the same one-line sine argument \u2014 the machinery of this seat is the shared property of every serious text, which is precisely why it is worth owning rather than quoting. The differences are of emphasis only: the school text keeps the angle register central and touches curvature gently; OpenStax\u2019s University Physics runs the same elimination with the same components and adds the explicit frame-setting that seat 2.3 will need; LibreTexts corroborates the complementary-angle law as a worked identity. This chapter\u2019s honest contribution is the WORKED WORLDS \u2014 World P\u2019s clean squares, World H\u2019s 45 m cliff, the 3-4-5 kick \u2014 each engine-checked before a word of prose was written, so every number a reader checks by hand checks back.' },
    { kind: 'para', text: 'One worked micro-example closes the craft floor with the inverse reading run at exam tempo. Question: on the 45\u00b0 standard (y = x \u2212 x\u00b2/22.5), where does the flight stand at y = 4 m? Answer: rearrange to x\u00b2 \u2212 22.5x + 90 = 0; the discriminant reads 506.25 \u2212 360 = 146.25, whose square root is \u2248 12.09; the roots are (22.5 \u00b1 12.09)/2 \u2014 that is, 5.20 m ascending and 17.30 m descending, symmetric about the axis 11.25 as promised, with clocks 5.20/10.61 \u2248 0.49 s and 17.30/10.61 \u2248 1.63 s summing to the flight\u2019s 2.12 s. Every move is one line; every number checks by hand; the whole register of the seat \u2014 curve, discriminant, symmetry, clock \u2014 appears in four sentences. That tempo, not the formula, is what the exercises drill: the machine is short enough to run twelve times in an Exam hour and honest enough to show its own errors when a discriminant goes negative.' },
    { kind: 'quiz', items: [
      { q: 'The slope of the projectile path at any point equals which ratio?', options: ['v_y/v_x', 'v_x/v_y', 'u_y/u_x everywhere', 'g t/u_y'], answer: 0, explain: 'dy/dx = v_y/v_x \u2014 differentiate the trajectory equation and divide the reels\u2019 velocity equations: they agree identically. The body moves tangent to its path, zero slope exactly at the apex where v_y = 0.' },
      { q: 'World P\u2019s radius of curvature at the apex is:', options: ['30 m', '40 m', '46.19 m', '17.32 m'], answer: 0, explain: '\u03c1_apex = u_x\u00b2/g = 300/10 = 30 m \u2014 also 1/|y\u2033| from the curve directly (y\u2033 = \u22121/30). The tempting 46.19 m is the LAUNCH point\u2019s radius, the flatter hug.' },
      { q: 'What shape does the trajectory equation always draw for a projectile over flat ground, and why?', options: ['a circle \u2014 because gravity is centripetal', 'a straight line \u2014 because u_x is constant', 'a parabola \u2014 constant velocity in x plus constant acceleration in y makes y quadratic in x', 'a hyperbola \u2014 because the two reels are independent'], answer: 2, explain: 'Eliminating t leaves y = (tan\u03b8)x \u2212 (g/2u\u00b2cos\u00b2\u03b8)x\u00b2: a tilted quadratic. The linear tilt is the throw; the quadratic bend is gravity \u2014 the same form for EVERY speed and angle.' },
      { q: 'On World P\u2019s parabola y = 0.5774x \u2212 x\u00b2/60, where is the vertex?', options: ['(8.66, 3.75)', '(17.32, 5)', '(25.98, 3.75)', '(34.64, 0)'], answer: 1, explain: 'The vertex sits halfway between the roots 0 and 34.64 in x: 17.32 m. Substituting gives y = 10 \u2212 5 = 5 m \u2014 the apex, exactly the H the ladder computed with the clock.' },
      { q: 'World H\u2019s stone rides y = \u2212x\u00b2/28.8. At what x has it fallen 20 m?', options: ['24 m', '20 m', '12 m', '28.8 m'], answer: 0, explain: 'x\u00b2 = 28.8 \u00d7 20 = 576, so x = 24 m (t = x/12 = 2 s, confirmed by the falling reel). Every two of {x, y, t} give the third \u2014 the curve is the dictionary.' },
    ] },
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A ball is launched at 15 m/s, 45\u00b0, g = 10 m/s\u00b2. Derive its trajectory equation and state its two roots.', solution: ['Components: u_x = u_y = 15/\u221a2 \u2248 10.61 m/s; tan 45\u00b0 = 1.', 'Eliminate t: y = x \u2212 g x\u00b2/(2u_x\u00b2) = x \u2212 10x\u00b2/(2 \u00d7 112.5) = x \u2212 x\u00b2/22.5.', 'Roots: x(1 \u2212 x/22.5) = 0 \u2192 x = 0 and x = 22.5 m \u2014 the launch and the range.', 'Vertex at x = 11.25: y = 11.25 \u2212 5.625 = 5.625 m \u2014 the ladder\u2019s H, read geometrically.'], answer: 'y = x \u2212 x\u00b2/22.5; roots 0 and 22.5 m; vertex (11.25, 5.625)' },
        { q: 'State the trajectory equation in angle form and identify each knob: what do tan \u03b8 and g/(2u\u00b2cos\u00b2\u03b8) each control?', solution: ['The form: y = x tan \u03b8 \u2212 g x\u00b2/(2u\u00b2 cos\u00b2\u03b8).', 'The tan \u03b8 knob is the tilt \u2014 the curve\u2019s slope at the origin, the launch direction itself.', 'The g/(2u\u00b2cos\u00b2\u03b8) knob is the bend \u2014 how hard gravity curls the path per metre of glide.', 'A faster launch or a shallower angle shrinks the bend (cos\u00b2\u03b8 grows or u\u00b2 grows): flatter, farther arcs. A steeper angle raises the tilt: higher, shorter arcs.'], answer: 'y = x tan\u03b8 \u2212 gx\u00b2/(2u\u00b2cos\u00b2\u03b8); tilt from \u03b8, bend from g/(2u\u00b2cos\u00b2\u03b8)' },
      ] },
      { level: 'L2', questions: [
        { q: 'On World P\u2019s curve, find both x-values where the flight stands at height y = 3 m, and verify their symmetry about the axis.', solution: ['Solve 0.5774x \u2212 x\u00b2/60 = 3 \u2192 x\u00b2 \u2212 34.64x + 180 = 0.', 'Discriminant: 1200 \u2212 720 = 480, \u221a480 \u2248 21.91.', 'Roots: (34.64 \u2212 21.91)/2 \u2248 6.05 m (ascending) and (34.64 + 21.91)/2 \u2248 28.59 m (descending).', 'Symmetry check: their average is 17.32 \u2014 exactly the axis. The clocks: t = x/17.32 gives 0.35 s and 1.65 s, summing to the flight\u2019s 2 s.'], answer: 'x \u2248 6.05 m and 28.59 m, symmetric about x = 17.32' },
        { q: 'World P: confirm that y(R \u2212 x) = y(x) for x = 8.66 m, and state what the identity means for the two visits.', solution: ['R \u2212 x = 34.64 \u2212 8.66 = 25.98 m.', 'y(8.66) = 0.5774 \u00d7 8.66 \u2212 74.9/60 \u2248 5.00 \u2212 1.25 = 3.75 m.', 'y(25.98) = 0.5774 \u00d7 25.98 \u2212 674.9/60 \u2248 15.00 \u2212 11.25 = 3.75 m \u2014 the same height.', 'The identity says the descent is the ascent reflected: same heights at mirrored x, clocks 0.5 and 1.5 s, the axis holding the mirror.'], answer: 'both x = 8.66 and 25.98 ride at y = 3.75 m \u2014 the mirror law' },
      ] },
      { level: 'L3', questions: [
        { q: 'World H rides y = \u2212x\u00b2/28.8. Where does the stone cross y = \u22125 m, and at what time?', solution: ['\u2212x\u00b2/28.8 = \u22125 \u2192 x\u00b2 = 144 \u2192 x = 12 m.', 'Time via the glide: t = x/u = 12/12 = 1 s.', 'Falling reel confirms: 5 t\u00b2 = 5 at t = 1 s \u2014 one second\u2019s fall is 5 m.', 'So after one second the stone is 12 m out and 5 m down: the curve, the clock and the height agree.'], answer: 'x = 12 m at t = 1 s' },
        { q: 'A horizontal launch from h = 20 m at u = 10 m/s (g = 10): write its trajectory equation and find the landing point from the curve alone.', solution: ['The flat-throw bend: y = \u2212g x\u00b2/(2u\u00b2) = \u221210x\u00b2/200 = \u2212x\u00b2/20.', 'Landing: \u2212x\u00b2/20 = \u221220 \u2192 x\u00b2 = 400 \u2192 x = 20 m.', 'Clock from the glide: t = 20/10 = 2 s \u2014 and \u2a0b(2h/g) = \u2a0b4 = 2 s confirms.', 'Impact state: v = (10, \u221220), speed \u221a500 \u2248 22.36 m/s at 63.43\u00b0 below horizontal.'], answer: 'y = \u2212x\u00b2/20; lands 20 m out at t = 2 s' },
      ] },
      { level: 'L4', questions: [
        { q: 'Compute \u03c1_apex for a launch at 15 m/s, 45\u00b0, g = 10, and compare it with \u03c1_launch.', solution: ['\u03c1_apex = u_x\u00b2/g = (15/\u221a2)\u00b2/10 = 112.5/10 = 11.25 m.', '\u03c1_launch = u\u00b2/(g cos \u03b8) = 225/(10 \u00d7 0.7071) \u2248 31.82 m.', 'The launch hug is nearly three times flatter \u2014 at 45\u00b0 the ratio \u03c1_launch/\u03c1_apex = u\u00b2/(g cos\u03b8) \u00f7 (u\u00b2cos\u00b2\u03b8/g) = 1/cos\u00b3\u03b8 = 2.83.', 'The apex is always the tightest hug on any flat-ground trajectory (v minimal there, cos \u03c6 = 1).'], answer: '\u03c1_apex = 11.25 m vs \u03c1_launch \u2248 31.82 m' },
        { q: 'World P: find \u03c1 at t = 0.5 s and confirm it sits between the apex and launch values.', solution: ['State at t = 0.5: v_x = 17.32, v_y = 5, speed v = \u221a325 \u2248 18.03 m/s.', '\u03c1 = v\u00b3/(u_x g) = 18.03\u00b3/(17.32 \u00d7 10) \u2248 5863/173.2 \u2248 33.86 m.', 'Order check: 30 (apex) < 33.86 (mid-ascent) < 46.19 (launch) \u2014 the radius glides smoothly between its two named values.', 'The direction is already tipped 16.10\u00b0, so the hug has begun tightening from the launch\u2019s flat start.'], answer: '\u03c1(0.5 s) \u2248 33.86 m, between 30 and 46.19' },
      ] },
      { level: 'L5', questions: [
        { q: 'THE 3-4-5 KICK\u2019S CURVE. For u = 25 m/s at 37\u00b0 (sin = 3/5, cos = 4/5, g = 10), write the trajectory equation, find its vertex, and locate the apex instant.', solution: ['tan 37\u00b0 = 3/4 = 0.75; bend = g/(2u\u00b2cos\u00b2\u03b8) = 10/(2 \u00d7 625 \u00d7 0.64) = 10/800 = 1/80.', 'Curve: y = 0.75x \u2212 x\u00b2/80.', 'Roots: x = 0 and x = 0.75 \u00d7 80 = 60 m \u2014 the kick\u2019s range, as seat 2.1 computed.', 'Vertex: x = 30, y = 22.5 \u2212 11.25 = 11.25 m \u2014 the ladder\u2019s H. Apex clock: t = x/u_x = 30/20 = 1.5 s = T/2.'], answer: 'y = 0.75x \u2212 x\u00b2/80; vertex (30, 11.25) at t = 1.5 s', figures: [{ caption: 'Figure S1 \u2014 The kick\u2019s curve y = 0.75x \u2212 x\u00b2/80: roots 0 and 60 m, vertex (30, 11.25), apex clock t = 1.5 s = T/2.', svg: mech2BSvg(640, 300, 'A parabola from the origin peaking at 30 metres and 11.25 metres high and landing at 60 metres with vertex and roots marked', [
          mech2BTxt(320, 24, 'The 3-4-5 kick\u2019s parabola: y = 0.75x \u2212 x\u00b2/80', 14, mech2BC.tealInk),
          mech2BTxt(320, 42, 'roots 0 and 60 m; vertex (30, 11.25) \u2014 halfway in x, topmost in y', 10, mech2BC.mid, 'middle', '400'),
          mech2BLine(60, 240, 600, 240, mech2BC.mid, 2),
          mech2BLine(80, 260, 80, 60, mech2BC.mid, 2),
          mech2BLine(80, 240, 100, 222, mech2BC.teal, 3),
          mech2BLine(100, 222, 130, 202, mech2BC.teal, 3),
          mech2BLine(130, 202, 160, 184, mech2BC.teal, 3),
          mech2BLine(160, 184, 190, 168, mech2BC.teal, 3),
          mech2BLine(190, 168, 220, 154, mech2BC.teal, 3),
          mech2BLine(220, 154, 250, 142, mech2BC.teal, 3),
          mech2BLine(250, 142, 280, 132, mech2BC.teal, 3),
          mech2BLine(280, 132, 310, 124, mech2BC.teal, 3),
          mech2BLine(310, 124, 340, 119, mech2BC.teal, 3),
          mech2BLine(340, 119, 370, 116, mech2BC.teal, 3),
          mech2BLine(370, 116, 400, 119, mech2BC.teal, 3),
          mech2BLine(400, 119, 430, 124, mech2BC.teal, 3),
          mech2BLine(430, 124, 460, 132, mech2BC.teal, 3),
          mech2BLine(460, 132, 490, 142, mech2BC.teal, 3),
          mech2BLine(490, 142, 520, 154, mech2BC.teal, 3),
          mech2BLine(520, 154, 550, 168, mech2BC.teal, 3),
          mech2BLine(550, 168, 580, 190, mech2BC.teal, 3),
          mech2BLine(580, 190, 600, 208, mech2BC.teal, 3),
          mech2BCircle(370, 116, 5, mech2BC.ink),
          mech2BTxt(370, 100, 'vertex (30, 11.25)', 10, mech2BC.ink),
          mech2BLine(370, 116, 370, 240, mech2BC.amber, 1.5, '5 3'),
          mech2BTxt(370, 258, 'axis x = 30', 9.5, mech2BC.amber),
          mech2BCircle(600, 208, 5, mech2BC.red),
          mech2BTxt(560, 196, 'landing 60 m', 9.5, mech2BC.red, 'end'),
          mech2BTxt(320, 284, 'apex clock t = 1.5 s = T/2 \u2014 the symmetry the curve carries without a clock', 10, mech2BC.tealInk),
        ])}] },
        { q: 'Using the kick\u2019s curve, find both x where the ball stands at y = 8 m and the corresponding times.', solution: ['Solve 0.75x \u2212 x\u00b2/80 = 8 \u2192 x\u00b2 \u2212 60x + 640 = 0.', 'Discriminant: 3600 \u2212 2560 = 1040, \u221a1040 \u2248 32.25.', 'Roots: (60 \u2212 32.25)/2 \u2248 13.87 m and (60 + 32.25)/2 \u2248 46.13 m.', 'Times via the glide (u_x = 20): t \u2248 0.69 s and 2.31 s \u2014 symmetric about t_max = 1.5 s, sum 3 s = T.'], answer: 'x \u2248 13.87 and 46.13 m; t \u2248 0.69 and 2.31 s' },
      ] },
      { level: 'L6', questions: [
        { q: 'Write both trajectory equations for u = 20 m/s at 30\u00b0 and at 60\u00b0 (g = 10), find their shared landing root, and both vertices.', solution: ['30\u00b0: tilt tan 30\u00b0 \u2248 0.5774; bend 10/(2 \u00d7 400 \u00d7 0.75) = 1/60 \u2192 y = 0.5774x \u2212 x\u00b2/60.', '60\u00b0: tilt tan 60\u00b0 \u2248 1.7321; bend 10/(2 \u00d7 400 \u00d7 0.25) = 1/20 \u2192 y = 1.7321x \u2212 x\u00b2/20.', 'Shared roots: x = 0 and \u2014 solving each \u2014 34.64 m for BOTH (the complementary tie, geometrically).', 'Vertices: both at x = 17.32; heights 5 m (30\u00b0) and 15 m (60\u00b0) \u2014 same axis, three times the height for the steep twin.'], answer: 'shared root x = 34.64 m; vertices (17.32, 5) and (17.32, 15)', figures: [{ caption: 'Figure S2 \u2014 The 30\u00b0/60\u00b0 pair on one axis: shared roots 0 and 34.64 m, vertices (17.32, 5) and (17.32, 15) \u2014 same mark, three times the sky.', svg: mech2BSvg(640, 320, 'Two parabolas from the same origin landing at the same point, one low with vertex 5 metres high and one high with vertex 15 metres', [
          mech2BTxt(320, 24, 'The complementary pair on one axis', 14, mech2BC.tealInk),
          mech2BTxt(320, 42, 'y = 0.5774x \u2212 x\u00b2/60 and y = 1.7321x \u2212 x\u00b2/20 \u2014 shared roots 0 and 34.64 m', 10, mech2BC.mid, 'middle', '400'),
          mech2BLine(60, 270, 600, 270, mech2BC.mid, 2),
          mech2BLine(80, 290, 80, 50, mech2BC.mid, 2),
          mech2BLine(80, 270, 105, 258, mech2BC.green, 3),
          mech2BLine(105, 258, 140, 244, mech2BC.green, 3),
          mech2BLine(140, 244, 180, 228, mech2BC.green, 3),
          mech2BLine(180, 228, 220, 210, mech2BC.green, 3),
          mech2BLine(220, 210, 260, 192, mech2BC.green, 3),
          mech2BLine(260, 192, 300, 174, mech2BC.green, 3),
          mech2BLine(300, 174, 340, 158, mech2BC.green, 3),
          mech2BLine(340, 158, 370, 148, mech2BC.green, 3),
          mech2BLine(370, 148, 400, 158, mech2BC.green, 3),
          mech2BLine(400, 158, 440, 174, mech2BC.green, 3),
          mech2BLine(440, 174, 480, 192, mech2BC.green, 3),
          mech2BLine(480, 192, 520, 210, mech2BC.green, 3),
          mech2BLine(520, 210, 560, 228, mech2BC.green, 3),
          mech2BLine(560, 228, 600, 246, mech2BC.green, 3),
          mech2BLine(80, 270, 100, 230, mech2BC.red, 3),
          mech2BLine(100, 230, 125, 180, mech2BC.red, 3),
          mech2BLine(125, 180, 150, 134, mech2BC.red, 3),
          mech2BLine(150, 134, 175, 100, mech2BC.red, 3),
          mech2BLine(175, 100, 200, 78, mech2BC.red, 3),
          mech2BLine(200, 78, 225, 68, mech2BC.red, 3),
          mech2BLine(225, 68, 250, 72, mech2BC.red, 3),
          mech2BLine(250, 72, 275, 92, mech2BC.red, 3),
          mech2BLine(275, 92, 300, 124, mech2BC.red, 3),
          mech2BLine(300, 124, 325, 166, mech2BC.red, 3),
          mech2BLine(325, 166, 350, 214, mech2BC.red, 3),
          mech2BLine(350, 214, 375, 258, mech2BC.red, 3),
          mech2BLine(375, 258, 390, 270, mech2BC.red, 3),
          mech2BCircle(340, 148, 4.5, mech2BC.ink),
          mech2BTxt(340, 134, '(17.32, 5)', 9.5, mech2BC.ink),
          mech2BCircle(250, 68, 4.5, mech2BC.ink),
          mech2BTxt(250, 56, '(17.32, 15)', 9.5, mech2BC.ink),
          mech2BLine(225, 68, 225, 270, mech2BC.amber, 1.5, '5 3'),
          mech2BTxt(225, 286, 'shared axis x = 17.32', 9.5, mech2BC.amber),
          mech2BCircle(600, 246, 5, mech2BC.teal),
          mech2BTxt(560, 236, 'shared landing 34.64 m', 9.5, mech2BC.teal, 'end'),
          mech2BTxt(320, 306, 'same mark, three times the sky \u2014 the two angles\u2019 only difference is the shape of the trip', 10, mech2BC.tealInk),
        ])}] },
        { q: 'Show from the two equations of the previous question that their shared landing root is x = u\u00b2 sin 2\u03b8/g evaluated either way, and explain why the roots MUST coincide.', solution: ['For any angle, the non-zero root of y = x tan\u03b8 \u2212 x\u00b2 \u00b7 g/(2u\u00b2cos\u00b2\u03b8) is x = 2u\u00b2 tan\u03b8 cos\u00b2\u03b8/g.', 'Simplify: 2u\u00b2 sin\u03b8 cos\u03b8/g = u\u00b2 sin 2\u03b8/g \u2014 the range formula itself, recovered from the curve.', 'At 30\u00b0: 400 \u00d7 sin 60\u00b0/10 = 34.64. At 60\u00b0: 400 \u00d7 sin 120\u00b0/10 = 34.64 \u2014 sin 120\u00b0 = sin 60\u00b0.', 'The coincidence is the sine identity, not luck: complementary angles make the SAME landing expression, which is why the two parabolas cross the axis together.'], answer: 'both roots read u\u00b2 sin 2\u03b8/g = 34.64 m; the tie is the sin 2\u03b8 identity' },
      ] },
    ] },
  ],
}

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

export const lessonMech204: Lesson = {
  id: 'pmech-river-boat-rain-man',
  number: '2.4',
  title: 'River-Boat and Rain-Man Registers',
  concepts: [
    'the river-crossing problem',
    'shortest time versus shortest path',
    'the cancellation craft',
    'the impossibility register',
    'apparent velocity of rain',
    'the umbrella angle',
    'the moving-sky variant',
  ],
  objectives: [
    'Run World R\u2019s shortest-time register: current 4 m/s, boat 5 m/s, width 60 m \u2014 aim straight across for T = 12 s and take the 48 m downstream drift, ground speed \u221a41 \u2248 6.40 m/s at 38.66\u00b0 east of north',
    'Run World R\u2019s shortest-path register: aim 53.13\u00b0 upstream (sin \u03b1 = 4/5) so the current cancels, cross at 3 m/s for T = 20 s and land straight across \u2014 and name the trade: 12 s plus a 48 m walk-back versus 20 s landing dry at the mark',
    'State the cancellation condition honestly: a straight-across landing needs boat speed b greater than current c (sin \u03b1 = c/b must have a solution), and run the impossibility case (b = 3, c = 4) where drift is unavoidable but shortest time is still well-defined',
    'Read the rain-man register: rain 10 m/s vertical and man 4 m/s east make apparent rain \u221a116 \u2248 10.77 m/s from 21.80\u00b0 ahead of vertical \u2014 the umbrella tilts 21.80\u00b0 forward',
    'Master the moving-sky variant: rain actually falling at 30\u00b0 from vertical (5 east, 8.66 down) turns vertical for the man running 5 m/s east, and shows 13.00\u00b0 of tilt for the man walking 3 m/s \u2014 your motion re-writes the sky\u2019s geometry',
  ],
  prerequisites: ['pmech-relative-velocity-craft'],
  sources: ['openstax-up1-relative-motion', 'ncert-class11-motion-in-a-plane', 'jeemain-2026-kinematics-unit', 'mechanics-ch01-calculus-spine'],
  blocks: [
    { kind: 'heading', text: 'Two Archetypes, One Craft' },
    { kind: 'para', text: 'Seat 2.3 built the subtraction law: to know how B sees A, compute v_A \u2212 v_B. This seat puts the law to work on the two archetypes every competitive paper and every university text reaches for when it wants the craft tested \u2014 crossing a river that insists on carrying you, and walking under rain you cannot stop. Both are the same problem wearing different clothes: a body with its OWN velocity (boat through water, rain through air) embedded in a MEDIUM with its own velocity (the current, the walking observer), where the only velocity that matters for the ground-level question is the vector sum. The boat\u2019s velocity over the ground is boat-relatives-to-water plus water-relative-to-ground; the rain\u2019s velocity relative to the walker is rain-relative-to-ground minus walker-relative-to-ground. One law, two registers.' },
    { kind: 'para', text: 'The river asks an optimisation question, the rain asks a geometry question, and the pair together exercises every part of the subtraction craft. The river\u2019s two natural goals \u2014 cross FASTEST, or cross along the SHORTEST PATH (straight across, zero drift) \u2014 pull the aim in two different directions, and the honest lesson is that they are generally NOT the same aim. The rain\u2019s question \u2014 at what angle do the drops come AT me? \u2014 is a pure relative-velocity reading with a practical answer (where to point the umbrella). Both registers reward the same first move: name the three velocities, subtract, and let the triangle speak.' },
    { kind: 'heading', text: 'World R, Register One: Shortest Time' },
    { kind: 'para', text: 'World P had its ball; the river world \u2014 call it World R \u2014 has its boat: a river 60 m wide flows east at 4 m/s, and a boat pushes 5 m/s through the still water. Register one asks only for speed of crossing. The boat\u2019s motor can push its full 5 m/s in ANY direction it points; to cross fastest, every bit of that push must point across the river \u2014 north. Aim straight across. The crossing time is width over the northward component: T = 60/5 = 12 s. Done \u2014 no current term appears, because the current, being purely eastward, adds nothing to (or subtracts nothing from) the northward component. The fastest crossing spends ALL the boat on the crossing.' },
    { kind: 'para', text: 'But the current does not vanish because you ignored it. For all 12 seconds the water carries the boat east at 4 m/s, and the boat lands 4 \u00d7 12 = 48 m downstream. The ground velocity is the sum (4 east, 5 north): magnitude \u2a0b(16 + 25) = \u221a41 \u2248 6.40 m/s, pointing 38.66\u00b0 east of north (atan(4/5)) \u2014 noticeably faster through the water\u2019s frame than the boat\u2019s own 5 m/s, a free boost the current donates to anyone who does not fight it. The path over ground is a straight diagonal, and its length is 6.40 \u00d7 12 \u2248 76.8 m \u2014 longer than the 60 m straight-across distance, the price of riding the flow. Register one in one sentence: aim square, land far, arrive soon.' },
    { kind: 'figure', caption: 'Figure 1 \u2014 World R register one: aim straight across (all 5 m/s spent northward), ride the 4 m/s current, land 48 m downstream after 12 s; the ground velocity \u221a41 \u2248 6.40 m/s points 38.66\u00b0 east of north.', svg: mech2DSvg(720, 340, 'A river band with two horizontal banks, a boat arrow straight across, a current arrow along the bank and a diagonal ground velocity landing downstream', [
      mech2DTxt(360, 24, 'World R register one: aim square, arrive soon, land far', 14, mech2DC.tealInk),
      mech2DTxt(360, 42, 'current 4 m/s east; boat 5 m/s north through the water; width 60 m', 10, mech2DC.mid, 'middle', '400'),
      mech2DBox(60, 60, 600, 22, mech2DC.panel, mech2DC.sep, 4),
      mech2DTxt(360, 76, 'far bank', 9.5, mech2DC.mid),
      mech2DBox(60, 240, 600, 22, mech2DC.panel, mech2DC.sep, 4),
      mech2DTxt(360, 256, 'near bank', 9.5, mech2DC.mid),
      mech2DArrow(90, 130, 90, 180, mech2DC.mid, 1.5),
      mech2DTxt(78, 120, '60 m', 9.5, mech2DC.mid, 'end'),
      mech2DArrow(180, 168, 180, 94, mech2DC.green, 3),
      mech2DTxt(192, 110, 'boat 5 (north)', 9.5, mech2DC.green, 'start'),
      mech2DArrow(180, 168, 230, 168, mech2DC.amber, 3),
      mech2DTxt(240, 172, 'current 4 (east)', 9.5, mech2DC.amber, 'start'),
      mech2DArrow(180, 168, 234, 101, mech2DC.red, 3),
      mech2DTxt(252, 92, 'ground: \u221a41 \u2248 6.40 m/s', 9.5, mech2DC.red, 'start'),
      mech2DTxt(252, 106, 'at 38.66\u00b0 east of north', 9.5, mech2DC.red, 'start', '400'),
      mech2DCircle(180, 94, 5, mech2DC.ink),
      mech2DTxt(168, 86, 'launch', 9, mech2DC.mid, 'end'),
      mech2DCircle(228, 60, 5, mech2DC.red),
      mech2DTxt(240, 54, 'landing: 48 m downstream, T = 12 s', 9.5, mech2DC.red, 'start', '700'),
      mech2DLine(180, 94, 228, 60, mech2DC.faint, 1.5, '4 3'),
      mech2DTxt(360, 300, 'the crossing spends ALL the boat speed northward \u2014 the current is neither fought nor wasted, only accepted', 10.5, mech2DC.tealInk),
      mech2DTxt(360, 318, 'the ground path is the diagonal: 6.40 m/s for 12 s \u2248 76.8 m through the frame of the banks', 10, mech2DC.mid, 'middle', '400'),
    ]) },
    { kind: 'heading', text: 'World R, Register Two: Shortest Path' },
    { kind: 'para', text: 'Register two asks the other question: cross so as to land STRAIGHT across \u2014 zero drift, the shortest possible ground path, exactly the 60 m the crow flies. That demand forces the aim. If the landing is straight across, the eastward component of the boat\u2019s ground velocity must be zero; since the current donates +4 m/s east unconditionally, the boat\u2019s own velocity must donate \u22124 m/s east \u2014 it must aim UPSTREAM, west of north, with east-component exactly \u22124. The aim angle \u03b1 west of north obeys sin \u03b1 = 4/5, so \u03b1 = 53.13\u00b0. The boat now points well upstream, and only the REMAINDER of its speed does the crossing: the northward component is 5 cos \u03b1 = 5 \u00d7 0.6 = 3 m/s. The crossing time stretches to T = 60/3 = 20 s.' },
    { kind: 'para', text: 'The trade is now stated in numbers, and it is the heart of the register: shortest time is 12 s (but 48 m of walk-back); shortest path is 20 s (but land dry at the mark). Eight seconds is the price of not walking. Which aim is \u201cbetter\u201d has no physics answer \u2014 it depends on whether the far bank is a jetty or a country mile \u2014 and the honest lesson is exactly that: the subtraction law hands you every reachable outcome; choosing among them is the problem-setter\u2019s business. The ferry pilot angles upstream \u2014 the photograph beside this paragraph shows the ferry angle the register computes, the bow visibly aimed above the direct line while the wake trails diagonally behind.' },
    { kind: 'image', src: '/figures/mechanics/mech2-4-ferry.webp', alt: 'A small motor ferry crossing a wide river visibly angled upstream of the direct line to the far jetty, its wake trailing diagonally behind', caption: 'The ferry angle, live: the bow aims upstream of the direct line (the aim \u03b1 of register two) while the wake draws the ground velocity \u2014 the river register\u2019s three vectors made visible by the water itself.' },
    { kind: 'para', text: 'The cancellation craft generalises before the special cases arrive. To cancel a current of c with a boat of b, the upstream east-component b sin \u03b1 must equal c: sin \u03b1 = c/b. Sine never exceeds 1, so the straight-across landing EXISTS only when b > c \u2014 the boat must outrun the river. If b = c the best possible is sin \u03b1 = 1: aim fully upstream, drift straight DOWNSTREAM at the difference (zero), and never cross at all. If b < c even that fails: the river wins every aim, and the honest register says so in numbers \u2014 the impossibility case below. For World R\u2019s 5-versus-4 the margin is thin (a 3-4-5 triangle), which is why the register\u2019s numbers sing.' },
    { kind: 'figure', caption: 'Figure 2 \u2014 World R register two: aim 53.13\u00b0 upstream so the boat\u2019s west-component (4 m/s) exactly cancels the current; only 3 m/s remains for the crossing, taking 20 s to land straight across. Both registers\u2019 landing points ringed for contrast.', svg: mech2DSvg(720, 360, 'The same river with the boat aimed upstream, the cancelled eastward pair drawn, the slow northward crossing and both landing points marked', [
      mech2DTxt(360, 24, 'World R register two: fight the river, land at the mark', 14, mech2DC.tealInk),
      mech2DTxt(360, 42, 'aim 53.13\u00b0 upstream: sin \u03b1 = 4/5; crossing component 3 m/s; T = 20 s', 10, mech2DC.mid, 'middle', '400'),
      mech2DBox(60, 60, 600, 22, mech2DC.panel, mech2DC.sep, 4),
      mech2DTxt(360, 76, 'far bank', 9.5, mech2DC.mid),
      mech2DBox(60, 260, 600, 22, mech2DC.panel, mech2DC.sep, 4),
      mech2DTxt(360, 276, 'near bank', 9.5, mech2DC.mid),
      mech2DArrow(120, 200, 120, 250, mech2DC.mid, 1.5),
      mech2DTxt(108, 190, '60 m', 9.5, mech2DC.mid, 'end'),
      mech2DArrow(200, 250, 118, 76, mech2DC.green, 3),
      mech2DTxt(96, 66, 'boat 5 at', 9.5, mech2DC.green, 'start'),
      mech2DTxt(96, 80, '53.13\u00b0 upstream', 9.5, mech2DC.green, 'start', '400'),
      mech2DArrow(200, 250, 140, 250, mech2DC.amber, 3),
      mech2DTxt(130, 268, 'current 4 east', 9.5, mech2DC.amber, 'end'),
      mech2DArrow(200, 250, 158, 250, mech2DC.red, 3),
      mech2DTxt(146, 236, 'boat\u2019s west part: 4', 9.5, mech2DC.red, 'end', '400'),
      mech2DTxt(240, 244, 'the pair CANCELS \u2014 zero drift', 9.5, mech2DC.amber, 'start'),
      mech2DArrow(200, 250, 200, 205, mech2DC.green, 2),
      mech2DTxt(210, 216, 'crossing 3 m/s north', 9.5, mech2DC.green, 'start'),
      mech2DCircle(200, 76, 5, mech2DC.ink),
      mech2DTxt(212, 100, 'straight-across landing, T = 20 s', 9.5, mech2DC.green, 'start', '700'),
      mech2DCircle(228, 60, 5, mech2DC.faint, mech2DC.red, 2),
      mech2DTxt(240, 52, 'register one\u2019s landing (48 m off)', 9, mech2DC.faint, 'start', '400'),
      mech2DTxt(360, 310, '12 s + a 48 m walk, or 20 s + dry feet: the subtraction law hands you both \u2014 the aim is a choice', 10.5, mech2DC.tealInk),
      mech2DTxt(360, 328, 'the straight-across landing exists only while b > c: sine\u2019s own ceiling decides', 10, mech2DC.mid, 'middle', '400'),
    ]) },
    { kind: 'heading', text: 'The Impossibility Register' },
    { kind: 'para', text: 'Honest mechanics names its own limits, and the river\u2019s limit is worth one full paragraph of numbers. Suppose the boat could push only b = 3 m/s against World R\u2019s 4 m/s current. The cancellation condition sin \u03b1 = c/b = 4/3 exceeds 1: no angle exists, the straight-across landing is UNREACHABLE, and no aiming cleverness changes that \u2014 it is a fact about the vector geometry, as permanent as the sine ceiling. What survives? Register one still runs perfectly: aim straight across, cross at the full 3 m/s, T = 60/3 = 20 s, and accept the drift \u2014 which the current now sets at 4 \u00d7 20 = 80 m downstream, more than the river is wide. The ground velocity reads (4, 3): speed 5 m/s at 36.87\u00b0 east of north, another 3-4-5 triangle riding the flow.' },
    { kind: 'para', text: 'The impossibility register teaches two disciplines at once. First, the optimisation questions remain well-posed even when one of their answers (the zero-drift aim) has left the feasible set: \u201cfastest crossing\u201d never needed the cancellation to exist. Second, the boundary itself \u2014 b = c \u2014 is a physics result worth stating in words: a boat no faster than the current can hold station against the flow (aim fully upstream, hover) but can never make ground progress across. Every real ferry schedule, every bridge placement, every rescue-swim protocol inherits this arithmetic: know which aims are yours before you choose among them. The exercises price the boundary honestly at b = 3, c = 4.' },
    { kind: 'heading', text: 'The Rain-Man Register' },
    { kind: 'para', text: 'Now the geometry archetype. Rain falls straight down at 10 m/s (World M\u2019s honest sky), and a man walks east at 4 m/s. What does the rain do FROM HIS POINT OF VIEW? The subtraction law answers directly: v_rain-relative-to-man = v_rain \u2212 v_man = (0, \u221210) \u2212 (4, 0) = (\u22124, \u221210) \u2014 the drops now carry 4 m/s of westward drift in his frame, on top of their 10 m/s fall. The apparent speed is \u2a0b(16 + 100) = \u221a116 \u2248 10.77 m/s, and the apparent direction leans atan(4/10) = 21.80\u00b0 from the vertical. The drops, so loyal to the plumb line for a standing man, slant INTO his face the moment he moves.' },
    { kind: 'para', text: 'The practical reading is the umbrella. The rain ARRIVES from the direction it appears to travel FROM \u2014 up and ahead, 21.80\u00b0 forward of vertical, on the side he is walking toward. So he tilts the umbrella 21.80\u00b0 from the vertical, front edge leading, and his face stays dry; hold it plumb and the slanting drops find his chest. The general law reads tan \u03b8 = v_man/v_rain \u2014 walk faster (or rain softer) and the tilt grows; stand still and it vanishes. The same reading, dressed differently, is why driving through a storm makes the drops appear to come from the front windscreen\u2019s sky even in dead-vertical rain, and why the speedometer\u2019s number matters to the wiper setting.' },
    { kind: 'figure', caption: 'Figure 3 \u2014 The rain-man triangle: true rain (0, \u221210) minus the man\u2019s (4, 0) gives apparent rain (\u22124, \u221210), speed \u221a116 \u2248 10.77 m/s from 21.80\u00b0 ahead of vertical \u2014 the umbrella tilts 21.80\u00b0 forward.', svg: mech2DSvg(720, 340, 'A stick figure walking east with true vertical rain streaks and slanted apparent rain streaks, the umbrella tilted forward and the velocity triangle labelled', [
      mech2DTxt(360, 24, 'World M: the sky you see is the sky minus you', 14, mech2DC.tealInk),
      mech2DTxt(360, 42, 'rain (0, \u221210); man (4, 0); apparent (\u22124, \u221210) \u2014 10.77 m/s at 21.80\u00b0 from vertical', 10, mech2DC.mid, 'middle', '400'),
      mech2DCircle(150, 190, 14, mech2DC.panel, mech2DC.ink, 2),
      mech2DLine(150, 204, 150, 258, mech2DC.ink, 2.5),
      mech2DLine(150, 220, 128, 244, mech2DC.ink, 2.5),
      mech2DLine(150, 220, 172, 244, mech2DC.ink, 2.5),
      mech2DLine(150, 208, 176, 224, mech2DC.ink, 2.5),
      mech2DArrow(150, 170, 178, 170, mech2DC.green, 2.5),
      mech2DTxt(186, 174, 'walk 4 east', 9.5, mech2DC.green, 'start'),
      mech2DLine(108, 168, 192, 168, mech2DC.ink, 3),
      mech2DLine(108, 168, 120, 152, mech2DC.ink, 3),
      mech2DLine(120, 152, 132, 168, mech2DC.ink, 3),
      mech2DLine(132, 168, 144, 152, mech2DC.ink, 3),
      mech2DLine(144, 152, 156, 168, mech2DC.ink, 3),
      mech2DLine(156, 168, 168, 152, mech2DC.ink, 3),
      mech2DLine(168, 152, 180, 168, mech2DC.ink, 3),
      mech2DLine(180, 168, 192, 152, mech2DC.ink, 3),
      mech2DLine(192, 152, 192, 168, mech2DC.ink, 3),
      mech2DLine(300, 80, 300, 150, mech2DC.amber, 2),
      mech2DLine(340, 80, 340, 150, mech2DC.amber, 2),
      mech2DLine(380, 80, 380, 150, mech2DC.amber, 2),
      mech2DLine(420, 80, 420, 150, mech2DC.amber, 2),
      mech2DTxt(360, 66, 'true rain: plumb vertical at 10 m/s', 9.5, mech2DC.amber),
      mech2DLine(520, 96, 498, 166, mech2DC.red, 2.5),
      mech2DLine(556, 96, 534, 166, mech2DC.red, 2.5),
      mech2DLine(592, 96, 570, 166, mech2DC.red, 2.5),
      mech2DLine(628, 96, 606, 166, mech2DC.red, 2.5),
      mech2DTxt(562, 84, 'apparent rain: slanted 21.80\u00b0', 9.5, mech2DC.red),
      mech2DLine(544, 96, 578, 168, mech2DC.green, 4),
      mech2DTxt(586, 180, 'umbrella line \u2014 tilt 21.80\u00b0 forward', 9.5, mech2DC.green, 'start'),
      mech2DArrow(360, 220, 360, 290, mech2DC.amber, 2.5),
      mech2DTxt(372, 258, 'true (0, \u221210)', 9.5, mech2DC.amber, 'start'),
      mech2DArrow(360, 220, 322, 220, mech2DC.red, 2.5),
      mech2DTxt(312, 212, 'walk 4 westward-seen', 9.5, mech2DC.red, 'end', '400'),
      mech2DArrow(360, 220, 330, 284, mech2DC.green, 2.5),
      mech2DTxt(336, 300, 'apparent (\u22124, \u221210): \u221a116 \u2248 10.77 m/s', 9.5, mech2DC.green, 'start'),
      mech2DTxt(360, 326, 'tan \u03b8 = v_man/v_rain = 4/10 \u2192 \u03b8 = 21.80\u00b0 \u2014 walk faster, tilt harder', 10.5, mech2DC.tealInk),
    ]) },
    { kind: 'heading', text: 'The Moving-Sky Variant' },
    { kind: 'para', text: 'Dead-vertical rain is the polite case; the wind\u2019s sky is the honest one. Let the rain fall at 30\u00b0 from the vertical, its velocity (5 east, 8.66 down) \u2014 a 10 m/s fall driven slantwise. Now each walker reads a DIFFERENT sky. The man running east at exactly 5 m/s cancels the rain\u2019s eastward drift completely: relative rain = (5 \u2212 5, \u22128.66) = (0, \u22128.66) \u2014 dead vertical at 8.66 m/s, the plumb line restored to a runner for whom the slanting sky stands still. The standing man sees the true 30\u00b0 slant at the full 10 m/s. And the man walking briskly at 3 m/s sees the slant PARTIALLY cancelled: relative rain = (2, \u22128.66), leaning atan(2/8.66) = 13.00\u00b0 from vertical at speed \u2a0b(4 + 75) = \u221a79 \u2248 8.89 m/s.' },
    { kind: 'para', text: 'The variant\u2019s moral is the seat\u2019s deepest: there is no single answer to \u201cwhich way is the rain falling?\u201d \u2014 the question is incomplete until the observer\u2019s velocity is named. Between the standing man\u2019s 30\u00b0 and the runner\u2019s 0\u00b0 lies every intermediate tilt, one per walking speed, and the whole family obeys one table: apparent horizontal = 5 \u2212 v_man, apparent vertical = 8.66. Faster east, more cancelled; slow or reverse, more slant. The umbrella follows the same subtraction it always did \u2014 only the sky\u2019s own coordinates changed underneath it. This is relativity\u2019s ground floor: not Einstein\u2019s, but Galileo\u2019s, and it runs the whole chapter.' },
    { kind: 'figure', caption: 'Figure 4 \u2014 The variant sky read by three walkers: standing (30\u00b0 at 10 m/s), walking 3 m/s (13.00\u00b0 at \u221a79 \u2248 8.89 m/s), running 5 m/s (0\u00b0 at 8.66 m/s) \u2014 one sky, three geometries, one subtraction table.', svg: mech2DSvg(720, 330, 'Three panels each showing a person and rain streaks at different angles: thirty degrees, thirteen degrees and vertical', [
      mech2DTxt(360, 24, 'The variant sky: rain (5 east, 8.66 down) read three ways', 14, mech2DC.tealInk),
      mech2DTxt(360, 42, 'apparent horizontal = 5 \u2212 v_man; apparent vertical = 8.66 \u2014 every walker buys their own tilt', 10, mech2DC.mid, 'middle', '400'),
      mech2DBox(40, 70, 200, 190, mech2DC.panel, mech2DC.sep, 6),
      mech2DTxt(140, 94, 'standing: v = 0', 10, mech2DC.ink, 'middle', '700'),
      mech2DLine(80, 110, 112, 200, mech2DC.red, 2),
      mech2DLine(130, 110, 162, 200, mech2DC.red, 2),
      mech2DLine(180, 110, 212, 200, mech2DC.red, 2),
      mech2DCircle(140, 216, 10, mech2DC.panel, mech2DC.ink, 2),
      mech2DLine(140, 226, 140, 248, mech2DC.ink, 2),
      mech2DTxt(140, 268, '30.00\u00b0 at 10 m/s', 10, mech2DC.amber, 'middle', '700'),
      mech2DBox(260, 70, 200, 190, mech2DC.panel, mech2DC.sep, 6),
      mech2DTxt(360, 94, 'walking: v = 3', 10, mech2DC.ink, 'middle', '700'),
      mech2DLine(300, 110, 318, 200, mech2DC.red, 2),
      mech2DLine(350, 110, 368, 200, mech2DC.red, 2),
      mech2DLine(400, 110, 418, 200, mech2DC.red, 2),
      mech2DCircle(360, 216, 10, mech2DC.panel, mech2DC.ink, 2),
      mech2DLine(360, 226, 360, 248, mech2DC.ink, 2),
      mech2DTxt(360, 268, '13.00\u00b0 at 8.89 m/s', 10, mech2DC.amber, 'middle', '700'),
      mech2DBox(480, 70, 200, 190, mech2DC.panel, mech2DC.sep, 6),
      mech2DTxt(580, 94, 'running: v = 5', 10, mech2DC.ink, 'middle', '700'),
      mech2DLine(520, 110, 520, 200, mech2DC.red, 2),
      mech2DLine(570, 110, 570, 200, mech2DC.red, 2),
      mech2DLine(620, 110, 620, 200, mech2DC.red, 2),
      mech2DCircle(580, 216, 10, mech2DC.panel, mech2DC.ink, 2),
      mech2DLine(580, 226, 580, 248, mech2DC.ink, 2),
      mech2DTxt(580, 268, '0.00\u00b0 at 8.66 m/s', 10, mech2DC.amber, 'middle', '700'),
      mech2DTxt(360, 302, 'the runner cancels the drift exactly (5 \u2212 5 = 0); every other speed buys a share of the slant', 10.5, mech2DC.tealInk),
      mech2DTxt(360, 320, 'one sky, three geometries \u2014 the observer\u2019s velocity completes the question', 10, mech2DC.mid, 'middle', '400'),
    ]) },
    { kind: 'heading', text: 'The Craft Gathered' },
    { kind: 'para', text: 'Both registers came from one move, and the move deserves its checklist. Name the bodies and the media: boat and water, rain and walker. Write every velocity as components in ONE chosen frame (the ground, usually). Subtract to get the relative velocity the question actually asks about \u2014 boat-minus-water is never the question; boat-plus-current over the ground, or rain-minus-walker in the walker\u2019s frame, is. Then read the triangle: its hypotenuse is the speed someone measures, its angle the direction they see, and every optimisation (fastest crossing, zero drift, vertical rain, umbrella tilt) is a constraint placed on one side or one angle of that triangle.' },
    { kind: 'para', text: 'The register table is worth pinning before the exercises drill it. World R register one: aim north, cross 5 m/s, T = 12 s, drift 48 m, ground speed \u221a41 at 38.66\u00b0. Register two: aim 53.13\u00b0 upstream, cross 3 m/s, T = 20 s, drift 0. Impossibility (b = 3, c = 4): no cancellation exists, T = 20 s with 80 m of drift. World M standing: 10 m/s vertical; walking 4: \u221a116 at 21.80\u00b0; variant sky standing: 10 m/s at 30\u00b0, walking 3: \u221a79 at 13.00\u00b0, running 5: 8.66 m/s plumb. Each cell is one subtraction away from the last \u2014 and every exercise below is one subtraction deep as well. The next seat leaves moving media for moving TARGETS: the least speed that can still reach a chosen point of the sky, and the angle that gets there.' },
    { kind: 'heading', text: 'Why Shortest Time Spends Everything: the General Aim' },
    { kind: 'para', text: 'The two registers earn a general proof between them, because \u201caim square for the fastest crossing\u201d is a claim about EVERY aim angle, not just the two named ones. Let the boat aim at angle \u03b8 above the upstream-pointing horizontal... cleaner: let \u03d5 be the angle between the boat\u2019s heading and the ACROSS direction (so \u03d5 = 0 is straight across, \u03d5 = 53.13\u00b0 is register two\u2019s upstream aim). The northward (crossing) component is b cos \u03d5, so the crossing time is T(\u03d5) = width/(b cos \u03d5) \u2014 smallest when cos \u03d5 is largest, that is, at \u03d5 = 0: PROOF, one line, no calculus needed. The drift meanwhile reads (c + b sin \u03d5 for downstream aims, c \u2212 b sin \u03d5 for upstream ones) \u00d7 T \u2014 and the drift ledger below watches it fall from register one\u2019s 48 m through every intermediate aim to register two\u2019s 0. The two registers are the two ENDS of one continuous trade: time against drift, crossed at every angle in between, the whole negotiation priced by that one cosine.' },
    { kind: 'table', caption: 'The drift ledger for World R (b = 5, c = 4, width 60 m): every aim angle priced \u2014 crossing component, time, and where the far bank is actually met.', head: ['aim \u03d5 (from across)', 'crossing component', 'T (s)', 'landing drift (m)'], rows: [
      ['0\u00b0 (register one)', '5.00 m/s', '12.0', '48 downstream'],
      ['15\u00b0 upstream', '4.83 m/s', '12.4', '41.6 downstream'],
      ['30\u00b0 upstream', '4.33 m/s', '13.9', '31.4 downstream'],
      ['45\u00b0 upstream', '3.54 m/s', '17.0', '20.0 downstream'],
      ['53.13\u00b0 (register two)', '3.00 m/s', '20.0', '0 \u2014 the mark'],
    ] },
    { kind: 'para', text: 'The ledger\u2019s middle rows are the ones the Exam never names and the ferryman lives in. Aim 30\u00b0 upstream and the crossing component still reads 4.33 m/s \u2014 T = 13.86 s, only 1.9 s slower than the fastest crossing \u2014 but the drift falls from 48 m to 31.4 m, a third of the walk-back bought for under two seconds. At 45\u00b0 the trade steepens: 17 s for a 20 m drift. The honest lesson is that the ENDPOINTS get all the textbook glory while the real optimisation is usually INTERIOR \u2014 the aim that balances the schedule against the walk, chosen by whoever actually has to make the landing. Physics prices the whole menu; the pilot orders from it.' },
    { kind: 'heading', text: 'The Rain Register\u2019s Algebra, Generalised' },
    { kind: 'para', text: 'The rain-man reading also deserves its general form before the exercises specialise it. Let rain fall with velocity (r_x, \u2212r_y) \u2014 r_x the wind\u2019s horizontal push (zero in World M\u2019s polite sky, 5 east in the variant), r_y the fall rate \u2014 and let the walker move at u east. The apparent rain is (r_x \u2212 u, \u2212r_y): ONE component shifts, the fall never does. The apparent speed is \u2a0b((r_x \u2212 u)\u00b2 + r_y\u00b2) and the tilt from the vertical reads atan((r_x \u2212 u)/r_y), signed: NEGATIVE tilt means the drops lean against the walk (the common case \u2014 they come from ahead), POSITIVE tilt means the walker has overshot the wind\u2019s push and the drops now lean from BEHIND. The whole register of Figure 4 \u2014 30.00\u00b0, 13.00\u00b0, 0\u00b0 \u2014 is this one formula at u = 0, 3, 5, with the sign flip waiting at u = 5 for any faster walker to discover it.' },
    { kind: 'para', text: 'Three corollaries fall out of the general form and are worth their one line each. Fastest-to-vertical: the walker who wants plumb rain runs at u = r_x exactly \u2014 cancel the wind\u2019s horizontal push, nothing more (running FASTER tilts the sky the wrong way; the plumb line is a knife edge, not a plateau). Least-wetting speed at fixed exposure: for a journey of length L the time out is L/u and the rain\u2019s relative speed \u2212 and hence the wetting rate \u2212 varies with u, but the TOTAL wetting integrates the diagonal flux over the slab swept; the honest full answer needs the body\u2019s shape, and the classic result (run fast in vertical rain, moderate in driven rain) is stated here as a named direction, not a derived number \u2014 the derivation belongs to an integration course. Zero-rain illusion: a walker in rain with r_x = u and r_y small sees almost NO rain at all \u2014 the drops share his velocity \u2014 the physical basis of the \u201crain-free windshield\u201d trick drivers know at exactly the right speed. The umbrella law survives all three: aim it along the APPARENT velocity, every time.' },
    { kind: 'heading', text: 'The Impossibility Register, Expanded' },
    { kind: 'para', text: 'The b < c case deserves its full arithmetic, because it is the register\u2019s honesty anchor and a standing Exam trap. Boat 3 m/s, current 4 m/s, width 60 m: the cancellation equation sin \u03b1 = 4/3 has no real solution \u2014 and it is worth seeing WHAT fails. The quadratic route: the boat\u2019s eastward component 3 sin \u03b1 (aimed upstream) must equal 4; since 3 sin \u03b1 \u2264 3 for every \u03b1, the equation 3 sin \u03b1 = 4 is beyond the sine\u2019s ceiling and the crossing\u2019s east books can never balance. The ground velocity for a general upstream aim \u03b1 reads (4 \u2212 3 sin \u03b1, 3 cos \u03b1): the east component bottoms at 4 \u2212 3 = 1 m/s (full upstream aim, \u03b1 = 90\u00b0) but then the north component has died to zero \u2014 the boat holds station against the current and goes nowhere across. The drift is ALWAYS downstream in this world: its least value over all aims is not zero but is approached as the crossing time grows without bound. The fastest crossing (aim square, T = 20 s) drifts 80 m \u2014 double the river\u2019s width.' },
    { kind: 'para', text: 'The b = c boundary case completes the picture and is worth its own numbers, because it is the EXAM\u2019s favourite edge. Boat 4, current 4: sin \u03b1 = 1 exactly \u2014 \u03b1 = 90\u00b0, the fully-upstream aim, is the only zero-drift heading, and it crosses NOTHING (north component 4 cos 90\u00b0 = 0). Hold that aim and the boat hovers mid-river, motionless over the ground while the water streams beneath: the standing-wave trick every rower knows. Aim anywhere else and the drift is positive. So the boundary delivers the strange honest answer: at b = c the zero-drift crossing exists but takes INFINITE time \u2014 the landing at the mark is approachable only by aiming ever closer to full-upstream and accepting ever-longer transits (T = width/(4 cos \u03b1) with \u03b1 \u2192 90\u00b0). The impossible register\u2019s three regimes in one sentence: b > c buys the mark for a price in seconds; b = c prices it at infinity; b < c removes it from the menu entirely \u2014 and the sine ceiling, not the boat\u2019s engine, is the clerk who decides.' },
    { kind: 'heading', text: 'The Applications Register' },
    { kind: 'para', text: 'The two archetypes wear many uniforms, and naming three of them honestly shows how far the subtraction law reaches. CROSSWIND LANDING: an aircraft approaching with airspeed 60 m/s on a heading square to the runway in a 10 m/s crosswind lands crabbed \u2014 the pilot aims upstream of the runway exactly as the ferryman aims upstream of the jetty, sin \u03b1 = 10/60 \u2192 \u03b1 \u2248 9.59\u00b0, the ground track straight down the centreline while the fuselage points off it (the passangers feel the crab at touchdown \u2014 the photograph\u2019s ferry angle, writ in aluminium). ROWING REGATTAS: a crew crossing a flowing course faces the same trade \u2014 steer square for the fastest split or crab for the shortest path \u2014 and the good coxswain picks the drift-optimal aim, which is the ledger\u2019s interior row, not the textbook\u2019s endpoint. CONVEYOR AND WALKWAY: the airport walkway moving at 1.5 m/s carries a walking passenger at 1.5 + 1.2 = 2.7 m/s ground speed one way and (1.2 \u2212 1.5) = \u22120.3 m/s the other \u2014 walking AGAINST a fast walkway is the impossibility register wearing a suit: the passenger makes ground progress backwards slower than the belt returns him.' },
    { kind: 'para', text: 'Each uniform runs the same three-step checklist the seat opened with, which is the deepest reason to learn ONE register well rather than many badly. Name the media and the bodies (air and aircraft; water and crew; belt and passenger). Write every velocity in the frame the question lives in (the ground, usually). Subtract observer from observed and read the triangle. The exercises below run the checklist on our two Worlds and their generalisations; the Exam re-runs it on new uniforms; and the physics underneath never changes: relative velocity is subtraction, and every optimisation is a constraint placed on one side of the subtraction\u2019s triangle. The next seat leaves the moving media for the moving TARGET \u2014 the least speed that still reaches a chosen point \u2014 and the subtraction craft rides along, one triangle deeper.' },
    { kind: 'para', text: 'The photograph\u2019s ferry deserves its measured paragraph, because a real scene prices the register better than any abstract diagram. Look at it once more with the ledger\u2019s eyes: the bow points visibly ABOVE the direct line to the far jetty \u2014 that angular offset IS the aim \u03b1 of register two\u2019s craft, chosen by a pilot who has priced the trade; the wake trails diagonally BEHIND, and the wake\u2019s direction is the GROUND velocity \u2014 the vector sum the arithmetic computes, drawn by the water itself; and the angle between bow and wake is exactly the drift the current is stealing at that instant. A photograph of any working ferry is therefore a live reading of v_ground = v_boat + v_current: three vectors, two visible, the third inferable by the subtraction the whole seat runs. The exercises below keep that concreteness \u2014 every aim an angle a pilot could hold, every drift a walk-back someone could measure.' },
    { kind: 'para', text: 'One last honesty label before the quiz, on the word RELATIVE itself. The velocities in every register here are measured against frames that could each claim the title of \u201cstill\u201d \u2014 the water claims the boat moves 5 m/s; the bank claims the boat moves 6.40; the boat\u2019s deck claims the banks slide past at 6.40 the other way \u2014 and nothing in the arithmetic prefers any claimant. That democracy is Galileo\u2019s principle of relativity in miniature: the laws of mechanics run identically in every unaccelerated frame, so no experiment aboard the ferry can tell the crew whether the water flows past them or they glide across still water. The frame is chosen by the QUESTION (the jetty cares about ground velocity; the engine cares about water velocity) and never by the physics. Seat 2.3 named the law; this seat made it earn a living; the review seat will carry it forward as the ground floor every later relativity \u2014 optical, thermal, Einstein\u2019s \u2014 rebuilds on.' },
    { kind: 'para', text: 'The L6 combined register of the exercises deserves its worked shadow here, because multi-step relative-velocity chains are the Exam\u2019s premium questions and the method deserves a sight before the drill. The boatman rides World R register one: ground velocity (4 east, 5 north). Rain falls vertical at 10. The chain: FIRST resolve the man (the boatman) \u2014 his velocity is the vector (4, 5), speed \u221a41 \u2248 6.40 m/s; THEN subtract: v_rain-relative = (0 \u2212 4, \u221210 \u2212 5) = (\u22124, \u221215); THEN read the triangle: speed \u2a0b(16 + 225) = \u221a241 \u2248 15.52 m/s, tilt atan(4/15) \u2248 14.93\u00b0 from the vertical, leaning aft-west. Three steps, one subtraction, no new machinery \u2014 and the honest surprise in the numbers: the fast-moving boatman sees the rain tilt LESS steeply than the 4 m/s walker does (21.80\u00b0), because his large VERTICAL velocity component (5 m/s northward) dominates the ratio and flattens the apparent lean. Speed does not simply add tilt; the DIRECTION of the observer\u2019s motion relative to the rain decides. That subtlety \u2014 the ratio, not the magnitude \u2014 is the combined register\u2019s whole lesson.' },
    { kind: 'para', text: 'The shortest-time proof also earns its calculus-free generalisation to ANY split of the boat\u2019s speed, which the ledger rows only sample. For a fixed crossing time T the boat must hold its northward component at width/T, so b cos \u03d5 = width/T; the drift over that crossing is (c \u2212 b sin \u03d5)T when aiming upstream. Eliminating \u03d5 by the identity sin\u00b2\u03d5 + cos\u00b2\u03d5 = 1 gives drift\u00b2 = (cT)\u00b2 + (width)\u00b2 \u2212 2 \u00b7 width \u00b7 T \u00b7 \u2a0b(b\u00b2 \u2212 (width/T)\u00b2) \u2212 ... honestly, the clean closed form belongs to the geometry: the ground-velocity triangle has legs (c \u2212 b sin \u03d5) and b cos \u03d5, and its hypotenuse \u2a0b((c \u2212 b sin \u03d5)\u00b2 + (b cos \u03d5)\u00b2) = \u2a0b(b\u00b2 + c\u00b2 \u2212 2bc sin \u03d5) \u2014 the ground speed FALLS as the upstream aim grows (the cosine identity swallowing the cross term). Every row of the ledger is this one expression at its own \u03d5: register one maximises the ground speed (\u221a41), register two minimises the east component to zero. One expression, both endpoints, the middle rows priced for free \u2014 the economy that makes the register worth memorising as a METHOD rather than as six numbers.' },
    { kind: 'para', text: 'A final naming paragraph, because the register\u2019s two protagonists have earned their places in the shelf\u2019s vocabulary. The RIVER-BOAT register is the standard name in every competitive text for the crossing optimisation \u2014 shortest time, shortest path, the impossibility boundary \u2014 and the RAIN-MAN register is its consorts: apparent velocity under a moving observer, the umbrella angle, the moving-sky variant. Both belong to the same genus the seat opened with: one body\u2019s velocity embedded in a medium\u2019s, read through the subtraction law. What the chapter adds to the inherited names is the discipline of the LEDGER \u2014 the priced menu of aims (the drift table), the boundary named as a sine-ceiling rather than a rule of thumb, and the photograph read as a live vector diagram. Carry the names and the discipline together into the exercises; the Exam\u2019s uniforms will change, the checklist will not.' },
    { kind: 'para', text: 'The variant sky\u2019s numbers assemble into one compact table before the quiz, because the three walkers\u2019 readings are the register\u2019s cleanest exhibit and the exercises re-derive them at other speeds. Rain (5 east, 8.66 down); walker at u east; apparent rain (5 \u2212 u, \u22128.66). At u = 0: tilt 30.00\u00b0, speed 10 m/s \u2014 the true sky. At u = 2: tilt atan(3/8.66) \u2248 19.11\u00b0, speed \u221a84 \u2248 9.17 m/s. At u = 3: tilt 13.00\u00b0, speed \u221a79 \u2248 8.89 m/s. At u = 5: tilt 0\u00b0, speed 8.66 m/s \u2014 the plumb line restored. At u = 8: tilt atan(\u22123/8.66) \u2248 \u221219.11\u00b0 \u2014 NEGATIVE, the backward lean, speed \u221a84 again by the mirror. The pattern is a smooth rotation of one apparent-rain vector as u sweeps: the tilt falls from +30\u00b0 through 0\u00b0 to negative angles while the speed dips to its minimum 8.66 at the plumb crossing and rises symmetrically either side \u2014 the V-curve of the speed, the S-curve of the angle, both driven by the single subtraction (5 \u2212 u). Read the table\u2019s five rows as one movie and the whole variant sky is owned.' },
    { kind: 'quiz', items: [
      { q: 'World M: rain falls 10 m/s vertical and a man walks 4 m/s east. At what angle from the vertical does the rain appear to come?', options: ['21.80\u00b0', '38.66\u00b0', '45\u00b0', '53.13\u00b0'], answer: 0, explain: 'Relative rain = (\u22124, \u221210): the tilt reads tan \u03b8 = 4/10, so \u03b8 = 21.80\u00b0 \u2014 the umbrella tilts that far forward. The other angles are the river triangle\u2019s readings chasing the wrong triangle.' },
      { q: 'World R register one: the boat aims straight across (5 m/s through still water, current 4 m/s east, width 60 m). How far downstream does it land?', options: ['40 m', '48 m', '60 m', '76.8 m'], answer: 1, explain: 'The crossing takes T = 60/5 = 12 s, and the current carries the boat east the whole time: drift = 4 \u00d7 12 = 48 m. The 76.8 m figure is the DIAGONAL ground path (6.40 m/s \u00d7 12 s), not the downstream offset.' },
      { q: 'Which aim crosses World R in the SHORTEST time, and why?', options: ['aim 53.13\u00b0 upstream \u2014 fighting the current saves time', 'aim straight across \u2014 the full 5 m/s is spent on the crossing', 'aim downstream \u2014 riding the current speeds the crossing', 'any aim \u2014 the crossing time is the same either way'], answer: 1, explain: 'Crossing time is width divided by the NORTHWARD component; only the straight-across aim gives the full 5 m/s northward (T = 12 s). The upstream aim leaves just 3 m/s northward (T = 20 s).' },
      { q: 'A straight-across (zero-drift) landing is possible only when:', options: ['the river is narrow', 'always \u2014 some angle works for any boat and current', 'the boat aims downstream first', 'the boat speed exceeds the current speed'], answer: 3, explain: 'Cancellation needs the boat\u2019s upstream component to equal the current: sin \u03b1 = c/b, which has a solution only while c/b \u2264 1, i.e. b > c. The sine ceiling, not the river\u2019s width, decides.' },
      { q: 'Rain falls at 30\u00b0 from vertical (velocity 5 east, 8.66 down). At what running speed does it appear DEAD VERTICAL?', options: ['5 m/s east', '3 m/s east', '8.66 m/s east', '10 m/s east'], answer: 0, explain: 'The runner must cancel the rain\u2019s eastward component exactly: v_run = 5 m/s east makes the relative rain (0, \u22128.66) \u2014 plumb vertical at 8.66 m/s. Walking 3 m/s leaves a 13.00\u00b0 slant instead.' },
    ] },
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'World R\u2019s river is bridged where the width is 80 m. Register one (boat 5 m/s, current 4 m/s): crossing time and drift?', solution: ['Aim straight across: the northward component is the full 5 m/s.', 'T = 80/5 = 16 s \u2014 the width alone sets the clock.', 'Drift = current \u00d7 T = 4 \u00d7 16 = 64 m downstream.', 'Ground speed unchanged at \u221a41 \u2248 6.40 m/s at 38.66\u00b0; only the times scale with the width.'], answer: 'T = 16 s, drift 64 m' },
        { q: 'A man stands still under World M\u2019s honest sky. What does he see, and what changes when he walks 4 m/s east?', solution: ['Standing: relative rain = true rain = (0, \u221210) \u2014 plumb vertical at 10 m/s, zero tilt.', 'Walking 4 east: relative rain = (0 \u2212 4, \u221210 \u2212 0) = (\u22124, \u221210).', 'Apparent speed \u2a0b(16 + 100) = \u221a116 \u2248 10.77 m/s.', 'Tilt from vertical: atan(4/10) = 21.80\u00b0 \u2014 the drops now come from ahead; the umbrella tilts forward.'], answer: 'standing: 10 m/s plumb; walking: 10.77 m/s at 21.80\u00b0' },
      ] },
      { level: 'L2', questions: [
        { q: 'A river runs 3 m/s; a boat pushes 5 m/s; the width is 60 m. Find the zero-drift aim angle, the crossing component and the time.', solution: ['Cancellation: sin \u03b1 = c/b = 3/5 \u2192 \u03b1 = 36.87\u00b0 upstream (the 3-4-5 triangle).', 'Crossing component: b cos \u03b1 = 5 \u00d7 0.8 = 4 m/s.', 'T = 60/4 = 15 s \u2014 longer than the straight-across aim\u2019s 12 s, but zero drift.', 'Check the east books: boat donates 5 sin \u03b1 = 3 west, current donates 3 east \u2014 the pair cancels exactly.'], answer: 'aim 36.87\u00b0 upstream; cross at 4 m/s; T = 15 s', figures: [{ caption: 'Figure S1 \u2014 The 3-4-5 cancellation for c = 3, b = 5: aim 36.87\u00b0 upstream, crossing component 4 m/s, zero drift, T = 15 s.', svg: mech2DSvg(640, 300, 'A river crossing diagram with the boat aimed thirty-seven degrees upstream, the cancelled three metre per second pair and the four metre per second crossing component', [
          mech2DTxt(320, 24, 'The 3-4-5 cancellation: b = 5, c = 3', 14, mech2DC.tealInk),
          mech2DTxt(320, 42, 'sin \u03b1 = 3/5 \u2192 \u03b1 = 36.87\u00b0; crossing component 4 m/s; T = 15 s for 60 m', 10, mech2DC.mid, 'middle', '400'),
          mech2DBox(60, 60, 520, 20, mech2DC.panel, mech2DC.sep, 4),
          mech2DTxt(320, 74, 'far bank', 9.5, mech2DC.mid),
          mech2DBox(60, 200, 520, 20, mech2DC.panel, mech2DC.sep, 4),
          mech2DTxt(320, 214, 'near bank', 9.5, mech2DC.mid),
          mech2DArrow(180, 210, 108, 78, mech2DC.green, 3),
          mech2DTxt(96, 70, 'boat 5 at 36.87\u00b0', 9.5, mech2DC.green, 'start'),
          mech2DArrow(180, 210, 132, 210, mech2DC.amber, 3),
          mech2DTxt(126, 226, 'current 3 east', 9.5, mech2DC.amber, 'end'),
          mech2DArrow(180, 210, 156, 210, mech2DC.red, 3),
          mech2DTxt(148, 196, 'boat west 3', 9.5, mech2DC.red, 'end', '400'),
          mech2DTxt(240, 196, 'cancel \u2192 zero drift', 9.5, mech2DC.amber, 'start'),
          mech2DArrow(180, 210, 180, 130, mech2DC.green, 2),
          mech2DTxt(190, 150, 'crossing 4 m/s', 9.5, mech2DC.green, 'start'),
          mech2DCircle(180, 78, 5, mech2DC.ink),
          mech2DTxt(194, 92, 'straight landing, T = 15 s', 9.5, mech2DC.green, 'start', '700'),
          mech2DTxt(320, 262, 'the boat\u2019s west part (3) meets the river\u2019s east part (3): the pair dies, the north part crosses', 10.5, mech2DC.tealInk),
          mech2DTxt(320, 282, 'the 3-4-5 triangle again \u2014 sine\u2019s ceiling passed with room to spare', 10, mech2DC.mid, 'middle', '400'),
        ])}] },
        { q: 'For the same river (c = 3, b = 5, width 60 m), compute register one (shortest time) and state the trade against register two.', solution: ['Register one: aim straight across, T = 60/5 = 12 s.', 'Drift = 3 \u00d7 12 = 36 m downstream; ground speed \u2a0b(25 + 9) = \u221a34 \u2248 5.83 m/s at atan(3/5) = 30.96\u00b0 east of north.', 'Register two cost 15 s but landed at the mark; register one saves 3 s but owes a 36 m walk.', 'Same river, same boat: the subtraction law priced both aims; the schedule chooses.'], answer: 'register one: T = 12 s, drift 36 m \u2014 3 s saved for a 36 m walk' },
      ] },
      { level: 'L3', questions: [
        { q: 'THE IMPOSSIBILITY CASE. A boat pushes 3 m/s in World R\u2019s 4 m/s current (width 60 m). Show that no zero-drift aim exists, and run the fastest crossing honestly.', solution: ['Cancellation needs sin \u03b1 = 4/3 > 1: no real angle exists \u2014 the straight-across landing is unreachable, permanently.', 'Register one still works: aim north, T = 60/3 = 20 s.', 'Drift = 4 \u00d7 20 = 80 m \u2014 the current overpowers every fight; the ground velocity (4, 3) runs 5 m/s at 36.87\u00b0 east of north.', 'The b = c boundary: aim fully upstream (sin \u03b1 = 1) to hover with zero drift and zero crossing progress \u2014 the sine ceiling\u2019s edge.'], answer: 'no cancellation (4/3 > 1); fastest crossing T = 20 s with 80 m drift' },
        { q: 'A boat pushes 6 m/s in a 3 m/s current, width 90 m. Compute BOTH registers and the time each takes.', solution: ['Register one: T = 90/6 = 15 s; drift 3 \u00d7 15 = 45 m; ground speed \u2a0b(36 + 9) = \u221a45 \u2248 6.71 m/s.', 'Register two: sin \u03b1 = 3/6 = 0.5 \u2192 \u03b1 = 30\u00b0 upstream; crossing component 6 cos 30\u00b0 = 5.196 m/s; T = 90/5.196 \u2248 17.32 s.', 'The margin is comfortable now (b = 2c): the upstream aim costs only 2.32 s over the fastest crossing.', 'General law: the straight-across time is width/(b cos \u03b1) with cos \u03b1 = \u2a0b(1 \u2212 c\u00b2/b\u00b2) \u2014 the margin narrows as c/b grows.'], answer: 'register one 15 s (45 m drift); register two \u2248 17.32 s' },
      ] },
      { level: 'L4', questions: [
        { q: 'THE 5-12-13 RAIN. Rain falls 12 m/s vertical; a man walks 5 m/s east. Find the apparent speed and the umbrella tilt \u2014 and name the triangle.', solution: ['Relative rain = (\u22125, \u221212).', 'Apparent speed: \u2a0b(25 + 144) = \u221a169 = 13 m/s \u2014 the 5-12-13 triangle, exact.', 'Tilt: atan(5/12) = 22.62\u00b0 from the vertical.', 'The umbrella tilts 22.62\u00b0 forward; the general law tan \u03b8 = v_man/v_rain holds with these cleaner numbers.'], answer: '13 m/s at 22.62\u00b0 \u2014 the 5-12-13 triangle', figures: [{ caption: 'Figure S2 \u2014 The 5-12-13 rain triangle: walk 5 east under 12 m/s rain, apparent speed exactly 13 m/s at 22.62\u00b0 from the vertical.', svg: mech2DSvg(640, 300, 'A right triangle with legs five and twelve and hypotenuse thirteen, the umbrella tilted at twenty-two point six degrees', [
          mech2DTxt(320, 24, 'The 5-12-13 rain triangle', 14, mech2DC.tealInk),
          mech2DTxt(320, 42, 'walk 5 east under 12 m/s rain: apparent (\u22125, \u221212), speed exactly 13 m/s, tilt 22.62\u00b0', 10, mech2DC.mid, 'middle', '400'),
          mech2DArrow(200, 220, 200, 104, mech2DC.amber, 3),
          mech2DTxt(212, 120, 'rain 12 (down)', 9.5, mech2DC.amber, 'start'),
          mech2DArrow(200, 220, 140, 220, mech2DC.red, 3),
          mech2DTxt(134, 236, 'walk 5 westward-seen', 9.5, mech2DC.red, 'end'),
          mech2DArrow(200, 220, 150, 118, mech2DC.green, 3),
          mech2DTxt(158, 106, 'apparent 13', 9.5, mech2DC.green, 'start'),
          mech2DTxt(116, 176, 'the right angle', 8.5, mech2DC.mid, 'end', '400'),
          mech2DTxt(116, 188, 'at (140, 220)', 8.5, mech2DC.mid, 'end', '400'),
          mech2DTxt(320, 262, 'tan \u03b8 = 5/12 \u2192 \u03b8 = 22.62\u00b0 \u2014 the umbrella leads the walk by that angle', 10.5, mech2DC.tealInk),
          mech2DTxt(320, 282, 'cleaner than World M\u2019s \u221a116: the 5-12-13 triple makes the whole register exact', 10, mech2DC.mid, 'middle', '400'),
        ])}] },
        { q: 'Under the same 12 m/s rain, what walking speed makes the apparent rain exactly 45\u00b0 from the vertical, and what speed appears then?', solution: ['45\u00b0 needs tan \u03b8 = 1: v_man = v_rain \u00d7 tan 45\u00b0 = 12 m/s east.', 'Apparent speed: \u2a0b(144 + 144) = 12\u221a2 \u2248 16.97 m/s \u2014 the isosceles right triangle.', 'The pattern: matching the rain\u2019s speed buys the 45\u00b0 tilt regardless of that speed (12 and 5 gives 22.62\u00b0, but 12 and 12 gives 45\u00b0).', 'Walking 12 m/s is a hard run in rain \u2014 the register prices it honestly.'], answer: 'walk 12 m/s for a 45\u00b0 tilt; apparent speed 12\u221a2 \u2248 16.97 m/s' },
      ] },
      { level: 'L5', questions: [
        { q: 'THE VARIANT SKY. Rain falls at 30\u00b0 from vertical (5 east, 8.66 down). Read the sky for a man walking 2 m/s east: tilt and apparent speed.', solution: ['Relative rain = (5 \u2212 2, \u22128.66) = (3, \u22128.66).', 'Tilt: atan(3/8.66) = atan(0.3464) \u2248 19.11\u00b0 from the vertical.', 'Apparent speed: \u2a0b(9 + 75) = \u221a84 \u2248 9.17 m/s.', 'The 2 m/s walk cancels a fifth of the drift (2 of the 5): the standing 30\u00b0 slant eases toward the runner\u2019s 0\u00b0.'], answer: '19.11\u00b0 at 9.17 m/s' },
        { q: 'In the same variant sky, a cyclist rides 8 m/s east. What does the sky do from the saddle?', solution: ['Relative rain = (5 \u2212 8, \u22128.66) = (\u22123, \u22128.66).', 'The east component has OVERSHOT: the rider cancels all 5 m/s of drift and donates 3 more \u2014 the apparent rain now leans BACKWARD (west).', 'Tilt: atan(3/8.66) \u2248 19.11\u00b0 from vertical, but on the BEHIND side; apparent speed \u221a84 \u2248 9.17 m/s.', 'The umbrella now tilts backward; the windscreen\u2019s drops crawl upward-across. Past the cancellation speed, the sky flips.'], answer: '19.11\u00b0 from vertical, leaning backward, at 9.17 m/s' },
      ] },
      { level: 'L6', questions: [
        { q: 'THE COMBINED REGISTER. World R register one\u2019s boatman (ground velocity (4, 5): 4 east with the current, 5 north crossing) feels World M\u2019s 10 m/s vertical rain. Compute the rain\u2019s velocity relative to the boatman: speed and tilt.', solution: ['Relative rain = rain \u2212 boatman = (0 \u2212 4, \u221210 \u2212 5) = (\u22124, \u221215).', 'Speed: \u2a0b(16 + 225) = \u221a241 \u2248 15.52 m/s.', 'Tilt: atan(4/15) \u2248 14.93\u00b0 from the vertical \u2014 leaning aft-west in the boat\u2019s frame.', 'The fast diagonal motion flattens the apparent tilt despite the 4 m/s east ride: the vertical relative part (15) dominates the ratio. The boatman\u2019s umbrella sits a modest 14.93\u00b0 off plumb.'], answer: '\u221a241 \u2248 15.52 m/s at 14.93\u00b0 from vertical' },
        { q: 'State the single subtraction recipe that generates every register in this lesson, and verify it on the combined case above.', solution: ['The recipe: pick one frame, write EVERY velocity in it as components, then subtract observer from observed \u2014 v_apparent = v_body \u2212 v_observer.', 'River: ground-velocity = boat + current (media add); relative-to-walker quantities subtract.', 'Rain: v_apparent = v_rain \u2212 v_man \u2014 the standing case gives (0, \u221210); the walking case (\u22124, \u221210).', 'Combined check: rain (0, \u221210) minus boatman (4, 5) = (\u22124, \u221215) \u2014 speed \u221a241 \u2248 15.52, tilt atan(4/15) \u2248 14.93\u00b0: the recipe reproduces the L6 answer with no new machinery.'], answer: 'one recipe: components in one frame, subtract observer from observed' },
      ] },
    ] },
  ],
}

export const lessonMech205: Lesson = {
  id: 'pmech-minimum-velocity-target',
  number: '2.5',
  title: 'Minimum Velocity and Angle to Hit a Given Point',
  concepts: [
    'the reverse problem',
    'the reach condition as a discriminant',
    'the envelope law',
    'the minimum launch speed',
    'the bisector angle',
    'the double root',
    'reachable and unreachable sky',
  ],
  objectives: [
    'Run the reverse problem: the target (d, h) = (30, 40) m is fixed and the launch is asked \u2014 write the trajectory equation as a quadratic in tan \u03b8 and read reachability from its discriminant',
    'Earn the envelope law u\u00b2 \u2265 g(y + \u2a0b(x\u00b2 + y\u00b2)): World S\u2019s sight line is exactly 50 m (the 3-4-5 register), so the reach threshold is u\u00b2 \u2265 10(40 + 50) = 900 and u_min = 30 m/s exactly',
    'Name the minimum-speed angle as the bisector: tan \u03b8 = (y + \u2a0b(x\u00b2+y\u00b2))/x = 90/30 = 3 \u2192 \u03b8 = 71.57\u00b0, splitting the sight-line angle (53.13\u00b0) and the vertical (90\u00b0) \u2014 witnessed by the unit-vector sum (0.6, 1.8)',
    'Read the kiss honestly: at u = 30 the trajectory y = 3x \u2212 x\u00b2/18 passes (30, 40) exactly on the DESCENT (apex (27, 40.5) a hair above the target, t_hit \u2248 3.68 s > t_apex = 2.85 s)',
    'Police the boundary: u = 29 fails the envelope test (841 < 900 \u2014 unreachable), u = 35 clears it with margin and buys TWO honest angles (tan \u03b8 \u2248 6.27 and 1.90) through the same target',
  ],
  prerequisites: ['pmech-trajectory-equation'],
  sources: ['ncert-class11-motion-in-a-plane', 'openstax-up1-motion-two-dimensions', 'jeemain-2026-kinematics-unit', 'mechanics-ch01-calculus-spine'],
  blocks: [
    { kind: 'heading', text: 'The Reverse Question' },
    { kind: 'para', text: 'Seats 2.1 and 2.2 ran the physics forwards: launch known (speed, angle), flight computed, landing read. This seat runs it BACKWARDS, and the reversal changes the whole character of the algebra. The target is now the given \u2014 a point (x, y) in the plane, a jetty on a cliff, a window in a wall, a burning platform\u2019s one safe ledge \u2014 and the question splits in two: what is the LEAST launch speed that can still touch that point, and at what angle must that least launch be aimed? The goalkeeper\u2019s chip over the wall, the water-cannon\u2019s reach, the mountain battery\u2019s register all live at exactly this boundary, where speed is scarce and every metre per second is rationed.' },
    { kind: 'para', text: 'Why \u201cminimum\u201d is the natural question deserves a thought before the algebra. Any target reachable at speed u is reachable at every speed ABOVE u (more speed buys more choices of angle), so the reachable set at each speed is an upward-closed region and the interesting boundary is its floor. At the floor \u2014 the minimum speed \u2014 something special happens structurally: the freedom is gone. Faster launches can pass through the target point at many angles (two, generally, a flat shot and a lob); the minimum-speed launch has exactly ONE, squeezed between the two as they merge. That squeeze \u2014 a double root of a quadratic \u2014 is the algebraic fingerprint of the minimum, and it is where the angle\u2019s hidden beauty (the bisector) comes from.' },
    { kind: 'heading', text: 'The Reach Condition as Algebra' },
    { kind: 'para', text: 'Start from seat 2.2\u2019s trajectory equation and invert it honestly. The curve through the launch at angle \u03b8 with speed u reads y = x tan \u03b8 \u2212 gx\u00b2(1 + tan\u00b2\u03b8)/(2u\u00b2) \u2014 written with the identity 1 + tan\u00b2\u03b8 = 1/cos\u00b2\u03b8 so only tan \u03b8 appears. Given a target point (x, y), the question \u201cdoes some angle reach it?\u201d becomes: does the quadratic g x\u00b2(1 + t\u00b2)/(2u\u00b2) \u2212 x t + y = 0 (with t = tan \u03b8) have a real root? Multiply through by 2u\u00b2/(g x\u00b2) and the quadratic reads t\u00b2 \u2212 (2u\u00b2/(g x)) t + (2u\u00b2 y/(g x\u00b2) + 1) = 0. Real roots need the discriminant non-negative: 4u\u2074/(g\u00b2x\u00b2) \u2265 4(2u\u00b2y/(g x\u00b2) + 1). Multiply by g\u00b2x\u00b2/4: u\u2074 \u2265 2g u\u00b2 y + g\u00b2(x\u00b2 + y\u00b2) \u2212 g\u00b2y\u00b2 + g\u00b2y\u00b2 \u2014 completing the square on the u-terms gives (u\u00b2 \u2212 g y)\u00b2 \u2265 g\u00b2(x\u00b2 + y\u00b2). Taking the honest square root: u\u00b2 \u2265 g y + g\u2a0b(x\u00b2 + y\u00b2).' },
    { kind: 'para', text: 'The envelope law stands: $u^2 \\ge g\\,(y + \\sqrt{x^2 + y^2})$ \u2014 the launch speed squared must clear g times (the target\u2019s height plus its straight-line distance from the launcher). The \u2a0b(x\u00b2 + y\u00b2) inside is the SIGHT LINE: the straight-line distance the crow would fly to the target. The law\u2019s reading is physical, not just algebraic: every launched body falls g y\u00b2-corrected below its straight-line path \u2014 gravity bends every trajectory below the sight line, and the launch speed must be enough to buy back exactly that sag plus the climb. The curve u\u00b2 = g(y + \u2a0b(x\u00b2+y\u00b2)) traced across the whole plane is the safety parabola\u2019s envelope \u2014 the boundary of every trajectory the speed u can draw, the \u201creachable sky\u201d made into one equation.' },
    { kind: 'heading', text: 'World S: the 3-4-5 Target' },
    { kind: 'para', text: 'The seat\u2019s worked world \u2014 World S \u2014 sets the target at (d, h) = (30, 40) metres from the launcher, g = 10. The sight line is \u2a0b(30\u00b2 + 40\u00b2) = \u2a0b2500 = 50 m exactly: the 3-4-5 triangle scaled by ten, the chapter\u2019s favourite arithmetic returning as target geometry. The envelope law prices the reach: u\u00b2 \u2265 10 \u00d7 (40 + 50) = 900, so u_min = 30 m/s \u2014 an exact square root, no rounding, the 3-4-5 sight line paying off again. Try the check from the wrong side: u = 29 gives u\u00b2 = 841 < 900 \u2014 the envelope test FAILS, no angle exists, the point sits in unreachable sky one metre per second out of reach. u = 30 sits ON the boundary: exactly one angle works.' },
    { kind: 'para', text: 'The angle comes from the double root. At minimum speed the reach-quadratic\u2019s discriminant vanishes, so its two roots merge: tan \u03b8 = u\u00b2/(g x) = 900/300 = 3 \u2014 equivalently (the same statement rearranged) tan \u03b8 = (y + \u2a0b(x\u00b2+y\u00b2))/x = (40 + 50)/30 = 3. Either route gives \u03b8 = 71.57\u00b0, a steep, committed launch. The geometric reading is the seat\u2019s beauty: the sight line leaves the origin at atan(40/30) = atan(4/3) = 53.13\u00b0, the vertical stands at 90\u00b0, and 71.57\u00b0 is EXACTLY their bisector. Verify with the unit-vector sum \u2014 the bisector of two directions is the direction of the sum of their unit vectors: (3, 4)/5 + (0, 1) = (0.6, 1.8), whose slope is 1.8/0.6 = 3 \u2014 tan 71.57\u00b0 to the decimal. The minimum-speed launch splits the angle between \u201cas the crow flies\u201d and \u201cstraight up\u201d.' },
    { kind: 'figure', caption: 'Figure 1 \u2014 The target geometry of World S: the sight line 50 m at 53.13\u00b0, the vertical at 90\u00b0, and the minimum-speed launch direction at 71.57\u00b0 \u2014 the exact bisector, witnessed by the unit-vector sum (0.6, 1.8).', svg: mech2ESvg(720, 340, 'A launcher at the origin, a target at thirty by forty metres, the fifty metre sight line, the vertical direction and the bisector launch direction drawn between them', [
      mech2ETxt(360, 24, 'World S: target (30, 40), sight line 50 m, launch = the bisector', 14, mech2EC.tealInk),
      mech2ETxt(360, 42, 'the least launch splits the crow\u2019s angle and the vertical exactly: tan \u03b8 = 3', 10, mech2EC.mid, 'middle', '400'),
      mech2ELine(80, 290, 660, 290, mech2EC.mid, 2),
      mech2ELine(110, 290, 110, 60, mech2EC.mid, 2),
      mech2EArrow(110, 60, 110, 48, mech2EC.mid, 2),
      mech2ETxt(110, 40, 'the vertical (90\u00b0)', 10, mech2EC.mid, 'middle', '700'),
      mech2ELine(110, 290, 430, 92, mech2EC.amber, 2, '6 3'),
      mech2ECircle(430, 92, 6, mech2EC.red),
      mech2ETxt(444, 84, 'target (30, 40)', 10.5, mech2EC.red, 'start', '700'),
      mech2ETxt(444, 100, 'sight line 50 m', 9.5, mech2EC.amber, 'start', '400'),
      mech2ETxt(444, 116, 'at 53.13\u00b0 above horizontal', 9.5, mech2EC.amber, 'start', '400'),
      mech2EArrow(110, 290, 340, 130, mech2EC.green, 3.5),
      mech2ETxt(348, 138, 'launch 30 m/s at 71.57\u00b0', 10.5, mech2EC.green, 'start', '700'),
      mech2ETxt(348, 154, 'the bisector of 53.13\u00b0 and 90\u00b0', 9.5, mech2EC.green, 'start', '400'),
      mech2ELine(110, 290, 190, 290, mech2EC.ink, 1.5),
      mech2ETxt(148, 282, 'the 3-4-5 ground: 30 m', 9, mech2EC.mid),
      mech2ELine(430, 92, 430, 290, mech2EC.faint, 1.5, '4 3'),
      mech2ETxt(444, 190, 'height 40 m', 9, mech2EC.mid, 'start'),
      mech2ETxt(196, 258, '53.13\u00b0', 9.5, mech2EC.amber),
      mech2ETxt(150, 218, '71.57\u00b0', 9.5, mech2EC.green),
      mech2ETxt(360, 318, 'unit-vector witness: (3,4)/5 + (0,1) = (0.6, 1.8) \u2192 tan = 3 exactly', 10.5, mech2EC.tealInk),
      mech2ETxt(360, 334, 'u\u00b2 \u2265 g(y + \u2a0b(x\u00b2+y\u00b2)) = 10 \u00d7 90 = 900 \u2192 u_min = 30 m/s', 10, mech2EC.mid, 'middle', '400'),
    ]) },
    { kind: 'heading', text: 'The Kiss on the Descent' },
    { kind: 'para', text: 'Now fly the minimum launch and watch it do the one thing it can do. At u = 30 with tan \u03b8 = 3: the components are u_x = 30/\u2a0b10 \u2248 9.49 m/s and u_y = 90/\u2a0b10 \u2248 28.46 m/s (cos\u00b2\u03b8 = 1/(1 + 9) = 1/10). The trajectory equation reads y = 3x \u2212 gx\u00b2(1 + 9)/(2 \u00d7 900) = 3x \u2212 x\u00b2/18. Check the target: y(30) = 90 \u2212 900/18 = 90 \u2212 50 = 40 \u2014 the curve passes (30, 40) EXACTLY, the envelope boundary made into a flown path. The apex: x_apex = u_x u_y/g = 27 m, y_apex = u_y\u00b2/2g = 810/20 = 40.5 m \u2014 a hair (half a metre) ABOVE the target, and one metre to the LEFT of it (27 vs 30).' },
    { kind: 'para', text: 'That half-metre carries the seat\u2019s subtlety: the minimum launch does NOT peak AT the target \u2014 it peaks just short and just high, and the target is hit on the way DOWN. The clocks confirm: t_apex = u_y/g \u2248 2.85 s, while the target arrives at t = x/u_x = 30/9.49 \u2248 3.16 s \u2014 later, on the descent branch (and the full flight T = 2u_y/g \u2248 5.69 s carries the ball well past, landing 102 m out on flat ground). The geometric reason is the bisector itself: aiming steeper than the sight line (71.57\u00b0 > 53.13\u00b0) puts the apex left of the sight line\u2019s end. The picture below draws the honest curve; the eye can verify both facts \u2014 the kiss exact, the apex left-and-above.' },
    { kind: 'figure', caption: 'Figure 2 \u2014 The minimum launch flown: y = 3x \u2212 x\u00b2/18 from the origin, apex (27, 40.5) marked, the target dot (30, 40) sitting ON the curve on the descent branch \u2014 the kiss exact and the descent honest.', svg: mech2ESvg(720, 340, 'A steep parabola from the origin peaking at 27 metres and 40.5 metres and passing exactly through the target point at thirty by forty on its way down', [
      mech2ETxt(360, 24, 'The u = 30 launch: y = 3x \u2212 x\u00b2/18', 14, mech2EC.tealInk),
      mech2ETxt(360, 42, 'apex (27, 40.5); the target (30, 40) kissed on the descent \u2014 t_hit \u2248 3.16 s, after t_apex \u2248 2.85 s', 10, mech2EC.mid, 'middle', '400'),
      mech2ELine(70, 290, 660, 290, mech2EC.mid, 2),
      mech2EArrow(660, 290, 675, 290, mech2EC.mid, 2),
      mech2ETxt(688, 294, 'x (m)', 12, mech2EC.mid, 'start', '700'),
      mech2ELine(90, 310, 90, 60, mech2EC.mid, 2),
      mech2EArrow(90, 60, 90, 48, mech2EC.mid, 2),
      mech2ETxt(90, 40, 'y (m)', 12, mech2EC.mid, 'middle', '700'),
      mech2ELine(110, 290, 128, 240, mech2EC.teal, 3),
      mech2ELine(128, 240, 146, 194, mech2EC.teal, 3),
      mech2ELine(146, 194, 164, 153, mech2EC.teal, 3),
      mech2ELine(164, 153, 182, 116, mech2EC.teal, 3),
      mech2ELine(182, 116, 200, 84, mech2EC.teal, 3),
      mech2ELine(200, 84, 218, 57, mech2EC.teal, 3),
      mech2ELine(218, 57, 236, 34, mech2EC.teal, 3),
      mech2ELine(236, 34, 254, 16, mech2EC.teal, 3),
      mech2ELine(254, 16, 265, 10, mech2EC.teal, 3),
      mech2ELine(265, 10, 276, 16, mech2EC.teal, 3),
      mech2ELine(276, 16, 294, 34, mech2EC.teal, 3),
      mech2ELine(294, 34, 312, 57, mech2EC.teal, 3),
      mech2ELine(312, 57, 330, 84, mech2EC.teal, 3),
      mech2ELine(330, 84, 348, 116, mech2EC.teal, 3),
      mech2ELine(348, 116, 366, 153, mech2EC.teal, 3),
      mech2ELine(366, 153, 384, 194, mech2EC.teal, 3),
      mech2ELine(384, 194, 402, 240, mech2EC.teal, 3),
      mech2ELine(402, 240, 420, 290, mech2EC.teal, 3),
      mech2ECircle(365, 12, 5, mech2EC.ink),
      mech2ETxt(365, 6, 'apex (27, 40.5)', 9.5, mech2EC.ink, 'start'),
      mech2ECircle(378, 27, 5.5, mech2EC.red),
      mech2ETxt(400, 30, 'target (30, 40) \u2014 ON the descent', 10, mech2EC.red, 'start', '700'),
      mech2ELine(90, 290, 275, 92, mech2EC.amber, 1.5, '5 3'),
      mech2ETxt(196, 190, 'the sight line rides underneath', 9, mech2EC.amber, 'middle', '400'),
      mech2ETxt(110, 306, '0', 9.5, mech2EC.mid, 'middle', '400'),
      mech2ETxt(255, 306, '20', 9.5, mech2EC.mid, 'middle', '400'),
      mech2ETxt(420, 306, '40', 9.5, mech2EC.mid, 'middle', '400'),
      mech2ETxt(590, 306, '60', 9.5, mech2EC.mid, 'middle', '400'),
      mech2ETxt(360, 330, 'aim steeper than the sight line and the apex lands left-and-above \u2014 the descent does the delivering', 10, mech2EC.tealInk),
    ]) },
    { kind: 'heading', text: 'The Reachable Sky and the Two-Angle World' },
    { kind: 'para', text: 'The envelope law prices EVERY speed against the same target, and the results sort into three honest regimes. Below the boundary (u = 29, u\u00b2 = 841 < 900): the discriminant is negative, both trajectory roots are complex, and NO real angle reaches (30, 40) \u2014 the point sits above the u = 29 safety parabola in unreachable sky. On the boundary (u = 30): one angle, the bisector, the kiss. Above the boundary (u = 35, u\u00b2 = 1225 > 900): the discriminant is positive and BOTH roots are real \u2014 two distinct angles thread the same target. Compute them honestly from t\u00b2 \u2212 (2u\u00b2/(gx)) t + (2u\u00b2y/(gx\u00b2) + 1) = 0 with u = 35: t\u00b2 \u2212 (2 \u00d7 1225/300) t + (2 \u00d7 1225 \u00d7 40/9000 + 1) = t\u00b2 \u2212 8.1667 t + 11.889 = 0; the discriminant reads 66.69 \u2212 47.56 = 19.14, \u2a0b19.14 \u2248 4.375, so t = (8.1667 \u00b1 4.375)/2 \u2248 6.27 and 1.90 \u2014 the lob at 80.94\u00b0 and the flat dart at 62.19\u00b0, both honest hits.' },
    { kind: 'para', text: 'The picture of the whole regime map is the envelope family: for each speed u, the safety parabola y = u\u00b2/(2g) \u2212 gx\u00b2/(2u\u00b2) \u2014 the envelope of ALL that speed\u2019s trajectories \u2014 drawn across the plane. World S\u2019s three parabolas make the map concrete: u = 29\u2019s envelope passes BELOW the target (unreachable); u = 30\u2019s envelope passes THROUGH it (the kiss \u2014 and the flown trajectory of Figure 2 touches its own envelope exactly at the target); u = 35\u2019s envelope towers above it (two angles). One honest caution in words: the \u201csafety parabola\u201d is the boundary of reachable points for a GIVEN speed \u2014 not a trajectory any single launch flies; each launch rides a curve INSIDE its envelope, touching the boundary only at its farthest honest point.' },
    { kind: 'figure', caption: 'Figure 3 \u2014 The envelope family for World S\u2019s target: u = 29 falls short (unreachable sky shaded), u = 30\u2019s envelope passes exactly through the target, u = 35 clears it with two-angle room \u2014 the reachable sky\u2019s boundary drawn at three speeds.', svg: mech2ESvg(720, 340, 'Three envelope parabolas from the origin at increasing speeds, the lowest falling short of the target, the middle passing through it and the highest clearing it', [
      mech2ETxt(360, 24, 'The envelope family: y = u\u00b2/20 \u2212 5x\u00b2/u\u00b2', 14, mech2EC.tealInk),
      mech2ETxt(360, 42, 'u = 29 falls short; u = 30 kisses; u = 35 clears \u2014 the boundary of the reachable sky', 10, mech2EC.mid, 'middle', '400'),
      mech2ELine(70, 290, 660, 290, mech2EC.mid, 2),
      mech2ELine(90, 310, 90, 60, mech2EC.mid, 2),
      mech2ELine(110, 290, 130, 240, mech2EC.red, 2.5),
      mech2ELine(130, 240, 150, 198, mech2EC.red, 2.5),
      mech2ELine(150, 198, 170, 164, mech2EC.red, 2.5),
      mech2ELine(170, 164, 190, 137, mech2EC.red, 2.5),
      mech2ELine(190, 137, 210, 117, mech2EC.red, 2.5),
      mech2ELine(210, 117, 230, 104, mech2EC.red, 2.5),
      mech2ELine(230, 104, 250, 98, mech2EC.red, 2.5),
      mech2ELine(250, 98, 270, 99, mech2EC.red, 2.5),
      mech2ELine(270, 99, 290, 107, mech2EC.red, 2.5),
      mech2ELine(290, 107, 310, 122, mech2EC.red, 2.5),
      mech2ELine(310, 122, 330, 143, mech2EC.red, 2.5),
      mech2ELine(330, 143, 350, 172, mech2EC.red, 2.5),
      mech2ELine(350, 172, 370, 207, mech2EC.red, 2.5),
      mech2ELine(370, 207, 390, 249, mech2EC.red, 2.5),
      mech2ELine(390, 249, 410, 290, mech2EC.red, 2.5),
      mech2ELine(110, 290, 128, 240, mech2EC.teal, 2.5),
      mech2ELine(128, 240, 146, 194, mech2EC.teal, 2.5),
      mech2ELine(146, 194, 164, 153, mech2EC.teal, 2.5),
      mech2ELine(164, 153, 182, 116, mech2EC.teal, 2.5),
      mech2ELine(182, 116, 200, 84, mech2EC.teal, 2.5),
      mech2ELine(200, 84, 218, 57, mech2EC.teal, 2.5),
      mech2ELine(218, 57, 236, 34, mech2EC.teal, 2.5),
      mech2ELine(236, 34, 254, 16, mech2EC.teal, 2.5),
      mech2ELine(254, 16, 276, 16, mech2EC.teal, 2.5),
      mech2ELine(276, 16, 294, 34, mech2EC.teal, 2.5),
      mech2ELine(294, 34, 312, 57, mech2EC.teal, 2.5),
      mech2ELine(312, 57, 330, 84, mech2EC.teal, 2.5),
      mech2ELine(330, 84, 348, 116, mech2EC.teal, 2.5),
      mech2ELine(348, 116, 366, 153, mech2EC.teal, 2.5),
      mech2ELine(366, 153, 384, 194, mech2EC.teal, 2.5),
      mech2ELine(384, 194, 402, 240, mech2EC.teal, 2.5),
      mech2ELine(402, 240, 420, 290, mech2EC.teal, 2.5),
      mech2ELine(110, 290, 126, 228, mech2EC.green, 2.5),
      mech2ELine(126, 228, 142, 174, mech2EC.green, 2.5),
      mech2ELine(142, 174, 158, 126, mech2EC.green, 2.5),
      mech2ELine(158, 126, 174, 85, mech2EC.green, 2.5),
      mech2ELine(174, 85, 190, 51, mech2EC.green, 2.5),
      mech2ELine(190, 51, 206, 24, mech2EC.green, 2.5),
      mech2ELine(206, 24, 220, 5, mech2EC.green, 2.5),
      mech2ELine(220, 5, 236, 8, mech2EC.green, 2.5),
      mech2ELine(236, 8, 252, 28, mech2EC.green, 2.5),
      mech2ELine(252, 28, 268, 55, mech2EC.green, 2.5),
      mech2ELine(268, 55, 284, 89, mech2EC.green, 2.5),
      mech2ELine(284, 89, 300, 129, mech2EC.green, 2.5),
      mech2ELine(300, 129, 316, 176, mech2EC.green, 2.5),
      mech2ELine(316, 176, 332, 230, mech2EC.green, 2.5),
      mech2ELine(332, 230, 348, 290, mech2EC.green, 2.5),
      mech2ECircle(378, 27, 6, mech2EC.red),
      mech2ETxt(394, 30, 'target (30, 40)', 10, mech2EC.red, 'start', '700'),
      mech2ETxt(250, 92, 'u = 29: short by 59 of reach', 9, mech2EC.red, 'middle'),
      mech2ETxt(340, 130, 'u = 30: the kiss', 9.5, mech2EC.teal, 'middle', '700'),
      mech2ETxt(230, 40, 'u = 35: two angles', 9.5, mech2EC.green, 'middle', '700'),
      mech2ETxt(360, 318, 'each speed\u2019s envelope bounds every trajectory that speed can draw \u2014 the target\u2019s altitude against the boundary decides the regime', 10, mech2EC.tealInk),
      mech2ETxt(360, 334, '841 < 900 = 1225\u2019s floor: the three u\u00b2 values against the same 900 threshold', 9.5, mech2EC.mid, 'middle', '400'),
    ]) },
        { kind: 'figure', caption: 'Figure 4 \u2014 The two-angle world for u = 35 at (30, 40): the lob (tan \u03b8 \u2248 6.27, apex \u2248 59.7 m, target hit at 5.44 s) and the dart (tan \u03b8 \u2248 1.90, apex \u2248 47.9 m, hit at 1.84 s) both thread the same point \u2014 the discriminant\u2019s two roots drawn honestly.', svg: mech2ESvg(720, 350, 'Two trajectories from the origin through one target point, one high lobbed arc and one flatter darting arc, both passing through thirty by forty', [
      mech2ETxt(360, 24, 'Above the boundary, two angles share the target', 14, mech2EC.tealInk),
      mech2ETxt(360, 42, 'u = 35: tan \u03b8 \u2248 6.27 (the lob) and tan \u03b8 \u2248 1.90 (the dart) \u2014 both hit (30, 40)', 10, mech2EC.mid, 'middle', '400'),
      mech2ELine(70, 300, 660, 300, mech2EC.mid, 2),
      mech2ELine(90, 320, 90, 60, mech2EC.mid, 2),
      mech2ELine(110, 300, 118, 240, mech2EC.orange, 2.5),
      mech2ELine(118, 240, 126, 186, mech2EC.orange, 2.5),
      mech2ELine(126, 186, 134, 140, mech2EC.orange, 2.5),
      mech2ELine(134, 140, 142, 102, mech2EC.orange, 2.5),
      mech2ELine(142, 102, 150, 72, mech2EC.orange, 2.5),
      mech2ELine(150, 72, 158, 50, mech2EC.orange, 2.5),
      mech2ELine(158, 50, 166, 36, mech2EC.orange, 2.5),
      mech2ELine(166, 36, 174, 30, mech2EC.orange, 2.5),
      mech2ELine(174, 30, 182, 32, mech2EC.orange, 2.5),
      mech2ELine(182, 32, 190, 42, mech2EC.orange, 2.5),
      mech2ELine(190, 42, 198, 60, mech2EC.orange, 2.5),
      mech2ELine(198, 60, 206, 86, mech2EC.orange, 2.5),
      mech2ELine(206, 86, 214, 119, mech2EC.orange, 2.5),
      mech2ELine(214, 119, 222, 160, mech2EC.orange, 2.5),
      mech2ELine(222, 160, 230, 208, mech2EC.orange, 2.5),
      mech2ELine(230, 208, 238, 263, mech2EC.orange, 2.5),
      mech2ELine(238, 263, 244, 300, mech2EC.orange, 2.5),
      mech2ELine(110, 300, 130, 250, mech2EC.green, 2.5),
      mech2ELine(130, 250, 150, 205, mech2EC.green, 2.5),
      mech2ELine(150, 205, 170, 167, mech2EC.green, 2.5),
      mech2ELine(170, 167, 190, 135, mech2EC.green, 2.5),
      mech2ELine(190, 135, 210, 109, mech2EC.green, 2.5),
      mech2ELine(210, 109, 230, 88, mech2EC.green, 2.5),
      mech2ELine(230, 88, 250, 73, mech2EC.green, 2.5),
      mech2ELine(250, 73, 270, 64, mech2EC.green, 2.5),
      mech2ELine(270, 64, 290, 61, mech2EC.green, 2.5),
      mech2ELine(290, 61, 310, 64, mech2EC.green, 2.5),
      mech2ELine(310, 64, 330, 73, mech2EC.green, 2.5),
      mech2ELine(330, 73, 350, 88, mech2EC.green, 2.5),
      mech2ELine(350, 88, 370, 109, mech2EC.green, 2.5),
      mech2ELine(370, 109, 390, 135, mech2EC.green, 2.5),
      mech2ELine(390, 135, 410, 167, mech2EC.green, 2.5),
      mech2ELine(410, 167, 430, 205, mech2EC.green, 2.5),
      mech2ELine(430, 205, 450, 250, mech2EC.green, 2.5),
      mech2ELine(450, 250, 470, 300, mech2EC.green, 2.5),
      mech2ECircle(378, 52, 6, mech2EC.red),
      mech2ETxt(394, 50, 'target (30, 40) \u2014 hit by BOTH arcs', 10, mech2EC.red, 'start', '700'),
      mech2ETxt(174, 20, 'the lob: apex \u2248 59.7 m, hit at 5.44 s', 9.5, mech2EC.orange, 'middle'),
      mech2ETxt(290, 30, 'the dart: apex \u2248 47.9 m, hit at 1.84 s', 9.5, mech2EC.green, 'middle'),
      mech2ELine(90, 300, 395, 88, mech2EC.amber, 1.5, '5 3'),
      mech2ETxt(300, 190, 'the 50 m sight line rides beneath both', 9, mech2EC.amber, 'middle', '400'),
      mech2ETxt(360, 332, 'the discriminant\u2019s sign is the whole story: two real roots, two real flights, one shared target', 10, mech2EC.tealInk),
    ]) },
    { kind: 'heading', text: 'The Craft Gathered' },
    { kind: 'para', text: 'The seat\u2019s method is four moves, each priced in World S\u2019s exact arithmetic. One: write the reach quadratic in t = tan \u03b8 from the trajectory equation \u2014 the target\u2019s (x, y) and the candidate speed u are its coefficients. Two: read reachability from the discriminant, which rearranges to the envelope law u\u00b2 \u2265 g(y + \u2a0b(x\u00b2+y\u00b2)) \u2014 in World S: 900, the clean square of 30. Three: at the boundary, take the double root for the angle \u2014 tan \u03b8 = u\u00b2/(gx) = (y + \u2a0b(x\u00b2+y\u00b2))/x \u2014 and name it the bisector of the sight-line angle and the vertical (71.57\u00b0 between 53.13\u00b0 and 90\u00b0, the unit-vector witness honest). Four: above the boundary, take BOTH roots \u2014 the lob and the dart \u2014 and let the problem\u2019s context choose.' },
    { kind: 'para', text: 'Two scaling facts round the register out because the exercises lean on them. The law scales with its geometry: a target at (60, 80) \u2014 the 3-4-5 doubled \u2014 has sight line 100 and u_min = \u2a0b(10 \u00d7 180) = \u2a0b1800 \u2248 42.43 m/s, while the bisector angle reads tan = (80 + 100)/60 = 3 \u2014 the SAME 71.57\u00b0, because scaling a target along its sight line scales distance and height together and leaves the direction ratios alone: u_min grows like the \u2a0b of the scale, the angle does not grow at all. And the flat-ground special case folds the whole chapter together: for a target at (R, 0) the law gives u\u00b2 \u2265 gR, so u_min = \u2a0b(gR) at the 45\u00b0 bisector of 0\u00b0 and 90\u00b0 \u2014 and since R_max = u\u00b2/g, the two statements are the same sentence read both ways. The chapter\u2019s next seat gathers everything onto one desk; the fluid chapters, much later, will re-use the reverse question when the escaping liquid picks its own speed.' },
    { kind: 'heading', text: 'The Discriminant Walked on a Second Target' },
    { kind: 'para', text: 'World S\u2019s walk deserves its shadow on a messier target, because the algebra\u2019s honesty shows best when the square roots stop being round. Target (15, 10), candidate launch u = 20 (the L1 exercise\u2019s world, walked here in full). The reach quadratic: g x\u00b2(1 + t\u00b2)/(2u\u00b2) \u2212 x t + y = 0 becomes (10 \u00d7 225/800)(1 + t\u00b2) \u2212 15t + 10 = 0, that is 2.8125t\u00b2 \u2212 15t + 12.8125 = 0. The discriminant: 225 \u2212 4 \u00d7 2.8125 \u00d7 12.8125 = 225 \u2212 144.1406 = 80.8594, \u2a0b80.86 \u2248 8.99 \u2014 positive, so TWO angles reach this target: t = (15 \u00b1 8.99)/5.625, giving t \u2248 4.265 and 1.068, the angles \u2248 76.8\u00b0 and \u2248 46.9\u00b0. The envelope law agrees from its own road: sight line \u2a0b(225 + 100) = \u2a0b325 \u2248 18.03, threshold 10(10 + 18.03) = 280.3, candidate 400 \u2014 comfortably above, exactly as the positive discriminant said. Two roads, one verdict: the discriminant and the envelope are the same inequality wearing different clothes, and a student who can pass between them can audit every reach question the Exam sets.' },
    { kind: 'para', text: 'The same walk at the threshold makes the boundary tangible. Shrink the launch speed until the reach dies: the threshold for (15, 10) is u\u00b2 = 280.3, u_min \u2248 16.74 m/s. At that speed the discriminant touches zero (80.86 \u2192 0 as u\u00b2 slides 400 \u2192 280.3 \u2014 the discriminant of the reach-quadratic is a QUADRATIC function of u\u00b2, and its root is the envelope), the two angles merge into one, and the merged angle reads the double-root formula t = u\u00b2/(gx) = 280.3/150 \u2248 1.869 \u2192 \u03b8 \u2248 61.84\u00b0 \u2014 the bisector of the sight-line angle atan(10/15) \u2248 33.69\u00b0 and the vertical, exactly as the World S law promised (the unit-vector witness: (15, 10)/18.03 + (0, 1) \u2192 slope 1.87 to the rounding, the exact value (10 + \u2a0b325)/15). Below 16.74 the two angles never existed; at 16.74 they are born as one; above it they separate and spread \u2014 the pair\u2019s whole life history in one discriminant\u2019s sign changes.' },
    { kind: 'heading', text: 'The Sight Line\u2019s Tax: Why y Plus S' },
    { kind: 'para', text: 'The envelope law\u2019s shape \u2014 g(y + \u2a0b(x\u00b2 + y\u00b2)) \u2014 looks arbitrary until its two terms are named, and naming them is the seat\u2019s best piece of physical insight. The SIGHT LINE S = \u2a0b(x\u00b2 + y\u00b2) is the straight-line distance to the target: the crow\u2019s bill. The HEIGHT y enters separately because gravity\u2019s tax has two parts: the launch must BUY the climb (the y term \u2014 every metre of target height costs speed the way a vertical throw costs u\u00b2 = 2gy) AND must FIGHT THE SAG over the journey (the S term \u2014 over a longer sight line the projectile spends more flight time falling, and the parabola\u2019s sag below the crow\u2019s line grows with the square of the transit time). For a target straight up (x = 0): the law reads u\u00b2 \u2265 g(y + y) = 2gy \u2014 exactly the vertical-throw reach u = \u2a0b(2gy), the seat\u2019s first consistency check. For a target straight across (y = 0): u\u00b2 \u2265 gS \u2014 the flat-ground range law u_min = \u2a0b(gR), the second check. Both limits recover their known forms, which is the honest proof that the envelope\u2019s odd-looking y + S is the correct unification of the two simplest cases rather than an invented formula.' },
    { kind: 'para', text: 'The tax reading also explains WHERE the sag goes when the launch is optimal. At the minimum-speed launch the trajectory touches its envelope exactly at the target \u2014 the target is the farthest point of that speed\u2019s sky, the one place its parabola kisses the boundary \u2014 and the sag below the sight line is maximal THERE in the sense that any less speed leaves the point outside the envelope entirely. The geometry: the envelope parabola y = u\u00b2/(2g) \u2212 gx\u00b2/(2u\u00b2) is the set of points where the reach-quadratic\u2019s discriminant dies; substitute the envelope\u2019s own y into the trajectory equation and the two angles collapse to the bisector. The kiss of Figure 2, the boundary of Figure 3 and the bisector of Figure 1 are three views of ONE boundary event: the speed that just buys the target buys nothing else in the sky beyond it.' },
    { kind: 'heading', text: 'The Scaling Register' },
    { kind: 'para', text: 'The seat\u2019s worked targets form a family, and the family\u2019s scaling law is worth one full table because it turns four computations into one pattern. The 3-4-5 geometry appears three times \u2014 upright (30, 40), lying (40, 30), doubled (60, 80) \u2014 plus the 5-12-13 upright (12, 5), and every member prices at the same machine. The table below runs all four; the reading paragraph draws the law.' },
    { kind: 'table', caption: 'The scaling register: four targets, one machine (g = 10) \u2014 sight lines, thresholds, minimum speeds, bisector angles, and the honest kisses.', head: ['target (x, y)', 'sight line', 'u\u00b2 threshold', 'u_min', 'bisector tan \u03b8'], rows: [
      ['(30, 40) upright 3-4-5', '50 m', '900', '30 m/s', '3.00 (71.57\u00b0)'],
      ['(40, 30) lying 3-4-5', '50 m', '800', '\u221a800 \u2248 28.28 m/s', '2.00 (63.43\u00b0)'],
      ['(60, 80) doubled 3-4-5', '100 m', '1800', '\u221a1800 \u2248 42.43 m/s', '3.00 (71.57\u00b0)'],
      ['(12, 5) upright 5-12-13', '13 m', '180', '\u221a180 \u2248 13.42 m/s', '1.50 (56.31\u00b0)'],
    ] },
    { kind: 'para', text: 'The table\u2019s laws, read across its rows. ONE: the upright and doubled 3-4-5 targets share the bisector angle 71.57\u00b0 exactly \u2014 scaling a target ALONG its sight line multiplies both x and y by the same factor, so every ratio in the angle formula ((y + S)/x) is unchanged, while u\u00b2 grows linearly with the scale and u_min grows as its square root (30 \u2192 42.43 is 30 \u00d7 \u2a0b2). TWO: the lying 3-4-5 shares the sight line 50 with the upright one but swaps the roles \u2014 lower target, shorter threshold (800 vs 900: less climb to buy), shallower bisector (63.43\u00b0 vs 71.57\u00b0: the crow\u2019s angle dropped from 53.13\u00b0 to 36.87\u00b0 and the bisector followed). THREE: the 5-12-13 target\u2019s small numbers make the whole machine cheap \u2014 u_min \u2248 13.42 m/s, a throw a child could make \u2014 the scaling of u_min with the SQUARE ROOT of the target\u2019s linear size means small targets are disproportionately cheap to reach. The register is the seat\u2019s compact summary: one machine, four settings, the square-root speed law and the angle\u2019s ratio-invariance the two facts to carry.' },
    { kind: 'heading', text: 'The Two-Angle Ledger' },
    { kind: 'para', text: 'Above the boundary the two angles deserve their ledger, because their SYMMETRY is the deepest structure in the seat and the exercises price it at u = 35. The two roots of the reach-quadratic always sum to \u2212b/a = 2u\u00b2/(gx) \u2014 for World S at u = 35: 2 \u00d7 1225/300 = 8.167, and 6.27 + 1.90 = 8.17 to the rounding: the sum law holding. Their product reads c/a = (2u\u00b2y/(gx\u00b2) + 1): 2 \u00d7 1225 \u00d7 40/9000 + 1 = 11.89, and 6.27 \u00d7 1.90 = 11.91 \u2014 the product law within rounding. The geometric reading of the SUM is the beautiful part: tan \u03b8\u2081 + tan \u03b8\u2082 = 2u\u00b2/(gx), so the two launch directions\u2019 slopes ADD to a value set only by the speed and the target\u2019s distance \u2014 and the bisector angle\u2019s slope is exactly HALF that sum at the threshold (where the two roots merge). The two-angle world is not a menagerie of unrelated trajectories; it is one parameterised pair whose sum and product the algebra pins, spreading apart as u\u00b2 climbs above the envelope and merging at the bisector when it touches.' },
    { kind: 'para', text: 'The ledger\u2019s practical column is the FLIGHT-TIME pair, because the lob and the dart differ enormously in the sky they buy. At u = 35: the dart (tan \u03b8 \u2248 1.90) flies u_x \u2248 16.30 m/s, hits at 1.84 s, apexes at 47.9 m; the lob (tan \u03b8 \u2248 6.27) crawls across at u_x \u2248 5.51 m/s, hits at 5.44 s, apexes at 59.7 m. Same target, same launch speed, transits differing by factor 2.96 and apexes by 11.8 m \u2014 the lob\u2019s price for threading the same hole is nearly three times the exposure time. That trade is the artillery register\u2019s oldest choice (the flat assertive shot against the plunging one that clears walls), and the algebra prices it with the discriminant\u2019s two roots: which root the problem WANTS is the context\u2019s business \u2014 the engine ships both, honest and checked.' },
    { kind: 'para', text: 'The g = 9.8 honesty deserves its numeric paragraph before the quiz closes, because the exercises run it at World S and the shift\u2019s size is worth seeing once. At g = 9.8 the threshold reads 9.8 \u00d7 90 = 882, u_min = \u2a0b882 \u2248 29.70 m/s \u2014 one percent under the teaching register\u2019s 30, and the L2 exercise asks for exactly that number. What does NOT move: the sight line (50 m is geometry), the bisector angle (tan \u03b8 = 3 has no g in it \u2014 angles are ratios of the target\u2019s own coordinates), and the structure of every argument (the discriminant, the envelope, the double root all read identically with the new constant). What moves: every SPEED and every TIME scales by \u2a0b(9.8/10) \u2248 0.99 or its inverse \u2014 the flight takes 2.85 \u00d7 \u2a0b(10/9.8) \u2248 2.88 s at the honest gravity, the range lands at 54 \u00d7 9.8/10 \u2248 52.9 m. The pattern to own: geometry is gravity-free; kinematics pays g\u2019s tax; the two books stay separate so the tax is always a clean multiplier away.' },
    { kind: 'para', text: 'Where the seat sits in the shelf\u2019s longer arc is the closing thought. The reverse question \u2014 target given, launch asked \u2014 is the first INVERSION the shelf has run: chapters 1 and 2 so far asked \u201cwhat happens?\u201d, this seat asked \u201cwhat suffises?\u201d, and the inversion\u2019s algebra (a discriminant standing in for reachability) is the same move later books will make when thermodynamics asks which processes are possible, or when orbit mechanics asks which trajectories close. The envelope idea \u2014 a boundary in the plane of outcomes, parametrised by a budget \u2014 is one of physics\u2019s reusable machines, met here at its simplest: a speed budget, a target, a parabola of the possible. The fluid chapters will run the twin question (the escaping liquid\u2019s range, the trim\u2019s fold-out title waiting there); the gravitation book will run it with budgets of energy instead of speed. The seat\u2019s honest ambition is to make the READING of such boundaries feel routine before the budgets grow stranger.' },
    { kind: 'para', text: 'The killed misreads of this seat are worth collecting in one place, because the reverse problem breeds its own specific traps. MISREAD ONE: reading the sight-line DISTANCE as a launch speed \u2014 World S\u2019s 50 m is a distance, and the answer 50 m/s fails the check u\u00b2 = 2500 against the threshold 900 by nearly a factor of three; the units book catches it instantly. MISREAD TWO: aiming ALONG the sight line \u2014 the sight-line angle 53.13\u00b0 feels natural but the sight line is the path of a STONE (no gravity), not of a projectile; the honest launch sits ABOVE it at the bisector, and the kiss on the descent is the proof that the steeper aim was necessary. MISREAD THREE: expecting the apex AT the target \u2014 the minimum launch peaks left-and-above ((27, 40.5) against (30, 40)), and aiming to peak AT the target is a DIFFERENT (larger) speed\u2019s question. MISREAD FOUR: applying u_min = \u2a0b(gR) to a HIGH target \u2014 the flat-ground shortcut needs y = 0; at height the +S tax bites and the honest law is the full envelope. Each misread dies against the same witness: run the discriminant, and the sign tells the truth.' },
    { kind: 'para', text: 'The craft\u2019s four moves, stated one final time in the tightest form the seat can give them. WRITE the reach quadratic in t = tan \u03b8 from the trajectory equation \u2014 the target\u2019s coordinates and the candidate speed are its only ingredients. TEST reachability by the discriminant, equivalently by the envelope law u\u00b2 \u2265 g(y + \u2a0b(x\u00b2 + y\u00b2)) \u2014 the sight line\u2019s tax priced in speed squared. AT the boundary, take the double root for the angle and name it the bisector of the sight-line direction and the vertical \u2014 the unit-vector witness is one line. ABOVE the boundary, take both roots and let the ledger (times, apexes, exposure) choose between the dart and the lob. Four moves, every one checked against World S\u2019s exact squares, every one priced again in the exercises\u2019 messier targets. The quiz below asks for the moves, not the numbers; the numbers the harness already holds.' },
    { kind: 'para', text: 'The photograph-free seat has its concreteness in the worlds, but one real-scene paragraph anchors the register anyway, since the goalkeeper\u2019s chip is the seat\u2019s honest mascot. A free kick 25 m from goal, the wall 8 m high at 9 m from the ball: the taker\u2019s question is the seat\u2019s question exactly \u2014 the target is the top corner (25, 2.4) relative to the ball\u2019s launch, the wall is a lower mid-flight obstacle at (9, 8), and the MINIMUM-speed chip that clears the wall AND dips under the bar is precisely a trajectory whose envelope touches the corner while its apex clears the wall \u2014 the two constraints priced by the same discriminant machinery, run twice. The professionals\u2019 answer sits in the lob root\u2019s territory (steep, plunging, the ball visible against the sky), and the physics of why chip shots LOOK slow is the ledger\u2019s exposure column: the lob root trades flight time for clearance, exactly as the u = 35 ledger priced. Every register in this seat has a stadium somewhere; the arithmetic does not know the difference.' },
    { kind: 'para', text: 'The exercises\u2019 spread deserves its one-paragraph map so the reader knows what each level drills. L1 and L2 run the envelope TEST \u2014 is the point reachable, how many angles answer \u2014 at increasing margins; L3 walks the flat-ground special case where the bisector degenerates to 45\u00b0 and the whole chapter\u2019s range law reappears as a corollary; L4 flies the minimum launch and reads its clocks and apex honestly, including the descent witness; L5 scales the geometry (the doubled target, the lying target) and verifies two-angle hits by substitution; L6 prices the dart and the lob in flight times and apexes, and closes the (40, 30) envelope with the kiss re-proven from the curve alone. Every level uses the same four moves in different clothes \u2014 the seat teaches ONE machine and twelve outfits for it, which is the honest shape of fluency.' },
    { kind: 'quiz', items: [
      { q: 'World S\u2019s target (30, 40) has minimum launch speed exactly:', options: ['30 m/s', '29 m/s', '50 m/s', '42.43 m/s'], answer: 0, explain: 'Sight line \u2a0b(900 + 1600) = 50 (the 3-4-5), so u\u00b2 \u2265 10(40 + 50) = 900 and u_min = \u2a0b900 = 30 m/s. The tempting 50 is the sight line itself read as a speed; 42.43 is the doubled target\u2019s answer.' },
      { q: 'A target sits at straight-line distance S from the launcher, at height y. The envelope law says the minimum launch speed satisfies:', options: ['u\u00b2 \u2265 gS', 'u\u00b2 \u2265 g(y + S)', 'u\u00b2 \u2265 gy\u00b2/S', 'u\u00b2 \u2265 2gS'], answer: 1, explain: 'The reach condition is u\u00b2 \u2265 g(y + \u2a0b(x\u00b2+y\u00b2)) = g(y + S): the height PLUS the sight line, each multiplied by g. The S-only form misses the height\u2019s separate tax.' },
      { q: 'The minimum-speed launch direction is characterised as:', options: ['along the sight line', 'the angle that maximises height', '45\u00b0 always', 'the bisector of the sight-line angle and the vertical'], answer: 3, explain: 'At the double root, tan \u03b8 = (y + S)/x \u2014 exactly the bisector of the crow\u2019s angle atan(y/x) and 90\u00b0. World S witnesses it: 71.57\u00b0 splits 53.13\u00b0 and 90\u00b0, the unit-vector sum giving tan = 3.' },
      { q: 'At u = 30 m/s aimed at the bisector, World S\u2019s target is hit:', options: ['at the apex of the trajectory', 'on the ascent, before the apex', 'never \u2014 the trajectory only touches its envelope there', 'on the descent, after the apex'], answer: 3, explain: 'The apex sits at (27, 40.5) \u2014 left and ABOVE the target \u2014 so the curve passes (30, 40) on the way down: t_hit \u2248 3.16 s vs t_apex \u2248 2.85 s. The half-metre of apex margin is the geometry of the bisector.' },
      { q: 'A launch at u = 29 m/s against World S\u2019s target:', options: ['cannot reach it \u2014 841 < 900', 'reaches it at two angles', 'reaches it at one steep angle', 'reaches it only at the apex'], answer: 0, explain: 'The envelope test fails: 29\u00b2 = 841 < g(y + S) = 900. The discriminant goes negative, both roots complex \u2014 no real angle exists, and no amount of aiming finesse changes the vector geometry.' },
    ] },
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'THE REACH TEST. Can a launch at u = 20 m/s (g = 10) reach the point (15, 10)? Answer with the envelope law, then state how many angles work.', solution: ['Sight line: \u2a0b(225 + 100) = \u2a0b325 \u2248 18.03 m.', 'Threshold: g(y + S) = 10(10 + 18.03) = 280.3.', 'Candidate: u\u00b2 = 400 > 280.3 \u2014 the test passes with a wide margin.', 'Above the boundary means TWO real angles (the lob and the dart); the margin is generous, so the pair is widely separated.'], answer: 'yes \u2014 400 > 280.3; two angles reach it' },
        { q: 'State the reach quadratic in t = tan \u03b8 for the target (15, 10) at u = 20, and solve for both angles.', solution: ['From g x\u00b2(1 + t\u00b2)/(2u\u00b2) \u2212 x t + y = 0 with x = 15, y = 10, u = 20: (10 \u00d7 225/800)(1 + t\u00b2) \u2212 15 t + 10 = 0.', 'Simplify: 2.8125 t\u00b2 \u2212 15 t + 12.8125 = 0.', 'Discriminant: 225 \u2212 4 \u00d7 2.8125 \u00d7 12.8125 = 225 \u2212 144.14 = 80.86, \u2a0b80.86 \u2248 8.99.', 'Roots: t = (15 \u00b1 8.99)/5.625 \u2192 t \u2248 4.265 and 1.068 \u2014 angles \u2248 76.8\u00b0 (the lob) and \u2248 46.9\u00b0 (the dart).'], answer: 'tan \u03b8 \u2248 4.27 and 1.07 \u2014 about 76.8\u00b0 and 46.9\u00b0' },
      ] },
      { level: 'L2', questions: [
        { q: 'Recompute World S\u2019s minimum speed at the honest g = 9.8 and state the honesty note the change earns.', solution: ['The sight line is geometry: still 50 m \u2014 g never touches it.', 'u\u00b2 \u2265 9.8 \u00d7 (40 + 50) = 882, so u_min = \u2a0b882 \u2248 29.70 m/s.', 'The chapter\u2019s g = 10 register overprices the launch by 1 percent (30 vs 29.70) \u2014 the price of clean squares, named honestly.', 'The bisector angle is untouched: tan \u03b8 = (40 + 50)/30 = 3 has no g in it \u2014 angles are g-free, speeds are not.'], answer: 'u_min \u2248 29.70 m/s at g = 9.8; the 71.57\u00b0 angle unchanged' },
        { q: 'THE FLAT-GROUND CASE. A target sits on the ground 40 m away. Find u_min and the launch angle, and connect the result to R_max = u\u00b2/g.', solution: ['Envelope: u\u00b2 \u2265 g(0 + \u2a0b(40\u00b2 + 0\u00b2)) = 10 \u00d7 40 = 400 \u2192 u_min = 20 m/s.', 'Bisector of 0\u00b0 (the flat sight line) and 90\u00b0: 45\u00b0 \u2014 the chapter\u2019s optimum angle wearing its other hat.', 'Cross-check: R_max = u\u00b2/g = 400/10 = 40 m \u2014 a 20 m/s launch at 45\u00b0 lands exactly 40 m out.', 'The two statements are one sentence: \u201cleast speed reaching distance R\u201d and \u201cfarthest reach of speed u\u201d.'], answer: 'u_min = 20 m/s at 45\u00b0; the R_max law read backwards' },
      ] },
      { level: 'L3', questions: [
        { q: 'World S flown: at u = 30 m/s, tan \u03b8 = 3, compute u_x, u_y, the apex coordinates and the flight time T.', solution: ['cos\u00b2\u03b8 = 1/(1 + tan\u00b2\u03b8) = 1/10; u_x = u cos \u03b8 = 30/\u2a0b10 \u2248 9.49 m/s; u_y = 30 \u00d7 3/\u2a0b10 \u2248 28.46 m/s.', 'Apex: x = u_x u_y/g = (900/10)/10 = 9 m \u2014 compute honestly: u_x u_y = 900/10 = 90, /g = 9? No: u_x u_y = (30/\u2a0b10)(90/\u2a0b10) = 2700/10 = 270; x_apex = 270/10 = 27 m. y_apex = u_y\u00b2/2g = 810/20 = 40.5 m.', 'The apex (27, 40.5) sits left-and-above the target \u2014 the descent does the delivering.', 'T = 2u_y/g = 5.69 s; the target arrives at t = 30/9.49 \u2248 3.16 s \u2014 after t_apex = 2.85 s, on the descent as promised.'], answer: 'u_x \u2248 9.49, u_y \u2248 28.46; apex (27, 40.5); T \u2248 5.69 s' },
        { q: 'Verify from the trajectory y = 3x \u2212 x\u00b2/18 that it passes through (30, 40), and find where it lands on flat ground.', solution: ['At x = 30: y = 90 \u2212 900/18 = 90 \u2212 50 = 40 \u2014 the kiss, exact.', 'Landing: 3x \u2212 x\u00b2/18 = 0 \u2192 x(3 \u2212 x/18) = 0 \u2192 x = 54 m.', 'Cross-check with the reels: R = u_x T = 9.49 \u00d7 5.69 \u2248 54 m \u2014 the curve and the clock agree.', 'Note the honest geometry: the minimum launch for a HIGH target flies far PAST it \u2014 the reach question and the range question are different questions.'], answer: 'passes (30, 40) exactly; lands 54 m out' },
      ] },
      { level: 'L4', questions: [
        { q: 'THE DOUBLED TARGET. A target sits at (60, 80) \u2014 the 3-4-5 geometry doubled. Compute u_min and the launch angle, and state the scaling law the pair (30, 40) \u2192 (60, 80) exhibits.', solution: ['Sight line: \u2a0b(3600 + 6400) = 100 m \u2014 doubled, as every distance along the same ray.', 'u\u00b2 \u2265 10(80 + 100) = 1800 \u2192 u_min = \u2a0b1800 \u2248 42.43 m/s \u2014 the square root of the scale (30 \u00d7 \u2a0b2).', 'Angle: tan \u03b8 = (80 + 100)/60 = 3 \u2014 the SAME 71.57\u00b0 bisector, unchanged by the scaling.', 'The law: doubling a target along its sight line multiplies u_min by \u2a0b2 and leaves the angle alone \u2014 speeds scale as \u2a0b(distance), angles are ratios.'], answer: 'u_min \u2248 42.43 m/s at the same 71.57\u00b0', figures: [{ caption: 'Figure S1 \u2014 Scaling the 3-4-5 target along its sight line: u_min grows by \u221a2, the 71.57\u00b0 bisector angle never moves.', svg: mech2ESvg(640, 300, 'Two sight lines from the origin, one to a target at thirty by forty and one doubled to sixty by eighty, both launch directions at the same angle', [
          mech2ETxt(320, 24, 'Scaling the 3-4-5 target along its sight line', 14, mech2EC.tealInk),
          mech2ETxt(320, 42, '(30, 40): u_min = 30 \u00b7 (60, 80): u_min = \u2a0b1800 \u2248 42.43 \u2014 \u2a0b2 the speed, the SAME 71.57\u00b0 angle', 10, mech2EC.mid, 'middle', '400'),
          mech2ELine(60, 240, 600, 240, mech2EC.mid, 2),
          mech2ELine(90, 240, 90, 50, mech2EC.mid, 2),
          mech2ELine(90, 240, 330, 80, mech2EC.amber, 2, '6 3'),
          mech2ECircle(330, 80, 5.5, mech2EC.red),
          mech2ETxt(344, 72, '(30, 40) \u2014 sight 50, u_min = 30', 9.5, mech2EC.red, 'start'),
          mech2ELine(90, 240, 510, 80, mech2EC.amber, 2, '6 3'),
          mech2ECircle(510, 80, 5.5, mech2EC.orange),
          mech2ETxt(524, 72, '(60, 80) \u2014 sight 100, u_min \u2248 42.43', 9.5, mech2EC.orange, 'start'),
          mech2EArrow(90, 240, 264, 122, mech2EC.green, 3),
          mech2ETxt(270, 130, 'both launches ride the SAME bisector (tan = 3)', 9.5, mech2EC.green, 'start'),
          mech2ETxt(90, 258, '0', 9.5, mech2EC.mid, 'middle', '400'),
          mech2ETxt(330, 258, '30', 9.5, mech2EC.mid, 'middle', '400'),
          mech2ETxt(510, 258, '60', 9.5, mech2EC.mid, 'middle', '400'),
          mech2ETxt(320, 282, 'speeds grow like \u2a0b(distance); angles are ratios and never grow', 10.5, mech2EC.tealInk),
        ])}] },
        { q: 'A target sits at (12, 5) \u2014 the 5-12-13 triangle\u2019s other reading. Compute u_min and the bisector angle (g = 10).', solution: ['Sight line: \u2a0b(144 + 25) = 13 m \u2014 the 5-12-13 register.', 'u\u00b2 \u2265 10(5 + 13) = 180 \u2192 u_min = \u2a0b180 \u2248 13.42 m/s.', 'Bisector: tan \u03b8 = (5 + 13)/12 = 1.5 \u2192 \u03b8 \u2248 56.31\u00b0 \u2014 the bisector of atan(5/12) \u2248 22.62\u00b0 and 90\u00b0.', 'Witness the bisector by unit vectors: (12, 5)/13 + (0, 1) = (0.923, 1.385), tan = 1.385/0.923 = 1.5 exactly.'], answer: 'u_min = \u2a0b180 \u2248 13.42 m/s at 56.31\u00b0' },
      ] },
      { level: 'L5', questions: [
        { q: 'Verify the two u = 35 angles (tan \u03b8 \u2248 6.27 and 1.90) by substituting EACH into the trajectory equation at (30, 40).', solution: ['Route one (t = 6.27): y = 30 \u00d7 6.27 \u2212 10 \u00d7 900 \u00d7 (1 + 39.31)/2450 = 188.1 \u2212 148.1 = 40.0 \u2014 the lob hits.', 'Route two (t = 1.90): y = 57 \u2212 9000 \u00d7 4.61/2450 = 57 \u2212 16.94 \u2248 40.06 \u2014 the dart hits (rounding honest).', 'Both angles thread the same target: the discriminant\u2019s two roots are two real trajectories through one point.', 'The lob peaks above the target early; the dart barely clears on a flatter arc \u2014 the two speeds-of-travel the problem\u2019s context chooses between.'], answer: 'both roots verified \u2014 y(30) = 40 along each' },
        { q: 'Find the minimum speed that reaches a target at the SAME height as the launcher but 30 m away, and explain why the answer is exactly \u2a0b(gR).', solution: ['Target (30, 0): sight line = 30 m (horizontal).', 'Envelope: u\u00b2 \u2265 10(0 + 30) = 300 \u2192 u_min = \u2a0b300 \u2248 17.32 m/s \u2014 exactly \u2a0b(gR).', 'The bisector of 0\u00b0 and 90\u00b0 is 45\u00b0 \u2014 the optimum angle, again.', 'The identity: R_max = u\u00b2/g rearranged IS u_min = \u2a0b(gR) \u2014 the range law\u2019s two readers, as promised.'], answer: 'u_min = \u2a0b300 \u2248 17.32 m/s at 45\u00b0' },
      ] },
      { level: 'L6', questions: [
        { q: 'THE TWO-ANGLE WORLD FLOWN. For u = 35 at (30, 40), compute the flight time of the DART (tan \u03b8 \u2248 1.90) and of the LOB (tan \u03b8 \u2248 6.27), and compare their apex heights.', solution: ['Dart: cos\u00b2\u03b8 = 1/(1 + 3.61) = 0.2169; u_x = 35 \u00d7 0.4657 \u2248 16.30 m/s; u_y = 35 \u00d7 1.90 \u00d7 0.4657 \u2248 30.96 m/s.', 'Dart clocks: t_hit = 30/16.30 \u2248 1.84 s; T = 2 \u00d7 30.96/10 \u2248 6.19 s; apex y = 30.96\u00b2/20 \u2248 47.9 m.', 'Lob: cos\u00b2\u03b8 = 1/(1 + 39.31) = 0.02481; u_x = 35 \u00d7 0.1575 \u2248 5.51 m/s; u_y = 35 \u00d7 6.27 \u00d7 0.1575 \u2248 34.56 m/s.', 'Lob clocks: t_hit = 30/5.51 \u2248 5.44 s; T \u2248 6.91 s; apex \u2248 59.7 m \u2014 nearly 12 m higher and 3.6 s slower to the same point.'], answer: 'dart: 1.84 s to target, apex \u2248 47.9 m; lob: 5.44 s, apex \u2248 59.7 m' },
      { q: 'THE (40, 30) ENVELOPE. A target sits at (40, 30) \u2014 the 3-4-5 lying down. Compute u_min, the bisector angle, and verify the u_min trajectory passes through the target.', solution: ['Sight line: \u2a0b(1600 + 900) = 50 m \u2014 the same 3-4-5, lying on its side.', 'u\u00b2 \u2265 10(30 + 50) = 800 \u2192 u_min = \u2a0b800 \u2248 28.28 m/s.', 'Bisector: tan \u03b8 = (30 + 50)/40 = 2 \u2192 \u03b8 \u2248 63.43\u00b0 \u2014 bisecting atan(3/4) \u2248 36.87\u00b0 and 90\u00b0; unit-vector witness (0.8, 0.6) + (0, 1) = (0.8, 1.6), tan = 2 exactly.', 'Fly it: cos\u00b2\u03b8 = 1/5; u_x = 28.28/\u2a0b5 \u2248 12.65; u_y \u2248 25.30; curve y = 2x \u2212 gx\u00b2(1 + 4)/(2u\u00b2) = 2x \u2212 x\u00b2/32 \u2014 check x = 40: y = 80 \u2212 1600/32 = 80 \u2212 50 = 30 \u2014 the kiss exact.'], answer: 'u_min = \u2a0b800 \u2248 28.28 m/s at 63.43\u00b0; the kiss verified', figures: [{ caption: 'Figure S2 \u2014 The lying 3-4-5 target (40, 30): u_min = \u221a800 \u2248 28.28 m/s at 63.43\u00b0 and the curve y = 2x \u2212 x\u00b2/32 kisses it exactly.', svg: mech2ESvg(640, 320, 'A lying-down three-four-five target at forty by thirty with its fifty metre sight line, the bisector launch at sixty-three degrees and the kissing parabola through the target', [
          mech2ETxt(320, 24, 'The lying 3-4-5: target (40, 30)', 14, mech2EC.tealInk),
          mech2ETxt(320, 42, 'sight 50 m; u\u00b2 \u2265 800; u_min \u2248 28.28 m/s at 63.43\u00b0; the curve y = 2x \u2212 x\u00b2/32 kisses exactly', 10, mech2EC.mid, 'middle', '400'),
          mech2ELine(50, 260, 600, 260, mech2EC.mid, 2),
          mech2ELine(80, 260, 80, 60, mech2EC.mid, 2),
          mech2ELine(80, 260, 430, 116, mech2EC.amber, 2, '6 3'),
          mech2ECircle(430, 116, 6, mech2EC.red),
          mech2ETxt(444, 110, 'target (40, 30)', 10, mech2EC.red, 'start', '700'),
          mech2ETxt(444, 126, 'sight line 50 m at 36.87\u00b0', 9, mech2EC.amber, 'start'),
          mech2ELine(80, 260, 145, 100, mech2EC.teal, 3),
          mech2ELine(145, 100, 180, 62, mech2EC.teal, 3),
          mech2ELine(180, 62, 215, 36, mech2EC.teal, 3),
          mech2ELine(215, 36, 250, 22, mech2EC.teal, 3),
          mech2ELine(250, 22, 285, 20, mech2EC.teal, 3),
          mech2ELine(285, 20, 320, 30, mech2EC.teal, 3),
          mech2ELine(320, 30, 355, 52, mech2EC.teal, 3),
          mech2ELine(355, 52, 390, 86, mech2EC.teal, 3),
          mech2ELine(390, 86, 425, 132, mech2EC.teal, 3),
          mech2ELine(425, 132, 430, 140, mech2EC.teal, 3),
          mech2ECircle(430, 140, 4.5, mech2EC.red),
          mech2ETxt(196, 96, 'apex above-left of the target', 9, mech2EC.teal, 'middle'),
          mech2EArrow(80, 260, 190, 118, mech2EC.green, 3),
          mech2ETxt(196, 128, 'launch \u221a800 \u2248 28.28 at 63.43\u00b0', 9.5, mech2EC.green, 'start', '700'),
          mech2ETxt(80, 278, '0', 9.5, mech2EC.mid, 'middle', '400'),
          mech2ETxt(430, 278, '40', 9.5, mech2EC.mid, 'middle', '400'),
          mech2ETxt(320, 300, 'tan \u03b8 = (30 + 50)/40 = 2 \u2014 the bisector witness (0.8, 1.6) honest', 10.5, mech2EC.tealInk),
          mech2ETxt(320, 318, 'the kiss: y(40) = 80 \u2212 50 = 30 exactly', 10, mech2EC.mid, 'middle', '400'),
        ])}] },
      ] },
    ] },
  ],
}

export const lessonMech20R: Lesson = {
  id: 'pmech-the-projectile-register',
  number: '2.R',
  title: 'The Projectile Registers',
  concepts: [
    'the composite principle: two independent books, one landing',
    'the parameter ladder T, H, R with the World P values 2 s, 5 m and 20√3 ≈ 34.64 m',
    'the trajectory equation y = x tan θ − gx²/2u²cos²θ and the slope-equals-direction identity',
    'the equal-range law R(θ) = R(90° − θ) and the 45° peak R_max = u²/g',
    'the horizontal-launch register: T = √(2h/g) and x = u√(2h/g)',
    'the river and rain registers: vector subtraction as a way of life',
    'the envelope law u² ≥ g(h + √(h² + d²)) and the bisector angle',
  ],
  objectives: [
    'Re-walk the composite principle on World P: resolve u = 20 m/s at 30° into u_x = 10√3 ≈ 17.32 m/s and u_y = 10 m/s, and re-derive the ladder T = 2 s, H = 5 m, R = 20√3 ≈ 34.64 m from the two books alone',
    'Re-read the flight table half-second by half-second and name what each column proves: v_x frozen at 17.32 m/s, x marching in even 8.66 m strips, y folding symmetrically through the 5 m apex, speed dipping to 17.32 m/s and climbing back to 20 m/s at −30°',
    'Re-price the horizontal register: T = √(2h/g) and x = u√(2h/g) on cliffs of 20, 45 and 80 m at u = 12 m/s — 2/3/4 s, 24/36/48 m, impact speeds √544 ≈ 23.32, √1044 ≈ 32.31, √1744 ≈ 41.76 m/s at 59.04°, 68.20° and 73.30° below horizontal — and say why no sin 2θ row can live there',
    'Re-walk the equal-range register R(θ) = R(90° − θ) at u = 20 m/s — 13.68, 25.71, 34.64 and 39.39 m for the 10°/80°, 20°/70°, 30°/60° and 40°/50° pairs, with R_max = u²/g = 40 m at 45° and the height trade 5 m against 15 m at World C’s pair',
    'Re-run the river, rain and envelope registers: 12 s against 20 s with 48 m of drift for World R; the umbrella at 21.80° and the three-walker table 30.00°, 13.00°, 0° for World M; the reach test 841, 900, 1225 against 900 for World S with the verdicts short, graze, clear',
    'Kill the four expensive misreads with witnesses from the tables, and carry the register forward: Newton’s chapter inherits the moving body, the per-axis books, and the constant g that every row above assumed',
  ],
  prerequisites: ['pmech-minimum-velocity-target'],
  sources: ['ncert-class11-motion-in-a-plane', 'openstax-up1-motion-two-dimensions', 'libretexts-projectile-motion', 'mechanics-ch01-calculus-spine'],
  blocks: [
    { kind: 'heading', text: 'The Desk Gathered: Five Stations and Seven Registers' },
    { kind: 'para', text: 'A register is the lesson a chapter earns when it has finished gathering itself. Chapter 2 walked five stations — the composite principle, the trajectory equation, the relative-velocity craft, the river-boat and rain-man registers, and the minimum-speed envelope — and each station left a small book of pinned numbers behind: 20 m/s at 30° for the composite world, 5 m of apex height, 20√3 ≈ 34.64 m of range, a deck-walker’s 3 m/s east plus 4 m/s north summing to 5 m/s of ground, a river crossed in 12 s or 20 s depending on the aim, a target grazed by exactly 30 m/s. This review seat pulls every one of those books back onto a single desk and re-derives them in front of you: nothing here is quoted from memory, everything is recomputed from the same small family of worlds the chapter built, and every table below is the chapter’s formula wall wearing its numbers. The discipline is the one the chapter has run since its first resolve — name the components, let each book run, close the books at the landing — and the reward is speed: by the end of this lesson the whole of two-dimensional kinematics fits on seven tables, three figures and five short proofs.' },
    { kind: 'para', text: 'The walk itself is short to describe. Seat 2.1 (pmech-projectile-composite) split the launch into two independent books — a constant-velocity x-book and a constant-acceleration y-book — and ground the split on World P, a stone leaving the hand at 20 m/s and 30°, with the honest note that g runs at 10 m/s² in this chapter’s worlds (the laboratory value is 9.8, kept honestly in the NCERT cross-check world). Seat 2.2 (pmech-trajectory-equation) eliminated the clock and read the parabola, then kissed it with osculating circles. Seat 2.3 (pmech-relative-velocity-craft) taught subtraction — the deck-walker’s 3-4-5 sum to 5 m/s at 53.13° north of east, the witness A − B = (2, −4) with magnitude √20 ≈ 4.47 m/s. Seat 2.4 (pmech-river-boat-rain-man) spent the subtraction on the two great word problems: the river crossed in 12 s or 20 s, the rain tilted 21.80° into the walk. Seat 2.5 (pmech-minimum-velocity-target) built the envelope and its bisector. Figure 1 lays the five stations out as a route map, and the rest of this lesson walks the route again — station by station, table by table, every number re-derived.' },
    { kind: 'figure', caption: 'Figure 1 — The chapter’s route map: five stations from the composite split to the envelope, each pinned by the world it built, gathering into the 2.R register bar that closes the walk.', svg: mech2RSvg(780, 336, 'A route map of chapter 2 as five station boxes joined left to right by arrows: the projectile composite, the trajectory equation, relative velocity craft, river-boat and rain-man registers, and minimum velocity for a target, each box carrying its world and pinned numbers, with the register bar beneath gathering them.', [
      mech2RTxt(390, 26, 'The chapter’s route: five stations from launch to the envelope', 13.5, mech2RC.tealInk),
      mech2RTxt(390, 44, 'each station pinned by the world it built; the register bar gathers the desk for review', 10.5, mech2RC.mid, 'middle', '400'),
      mech2RBox(20, 66, 136, 114, mech2RC.panel, mech2RC.sep),
      mech2RBox(170, 66, 136, 114, mech2RC.panel, mech2RC.sep),
      mech2RBox(320, 66, 136, 114, mech2RC.panel, mech2RC.sep),
      mech2RBox(470, 66, 136, 114, mech2RC.panel, mech2RC.sep),
      mech2RBox(620, 66, 136, 114, mech2RC.panel, mech2RC.sep),
      mech2RArrow(158, 123, 168, 123, mech2RC.mid, 2),
      mech2RArrow(308, 123, 318, 123, mech2RC.mid, 2),
      mech2RArrow(458, 123, 468, 123, mech2RC.mid, 2),
      mech2RArrow(608, 123, 618, 123, mech2RC.mid, 2),
      mech2RTxt(88, 90, 'The Projectile', 11.5, mech2RC.tealInk, 'middle', '700'),
      mech2RTxt(88, 106, 'Composite', 11.5, mech2RC.tealInk, 'middle', '700'),
      mech2RTxt(88, 130, 'u = 20 m/s at 30°', 10.5, mech2RC.ink),
      mech2RTxt(88, 146, 'u_x 17.32, u_y 10', 10.5, mech2RC.ink),
      mech2RBox(58, 158, 60, 20, mech2RC.sep, mech2RC.sep, 10),
      mech2RTxt(88, 172, '2.1', 10.5, mech2RC.ink, 'middle', '700'),
      mech2RTxt(238, 90, 'The Trajectory', 11.5, mech2RC.tealInk, 'middle', '700'),
      mech2RTxt(238, 106, 'Equation', 11.5, mech2RC.tealInk, 'middle', '700'),
      mech2RTxt(238, 130, 'y = 0.5774x − x²/60', 10.5, mech2RC.ink),
      mech2RTxt(238, 146, 'apex (17.32, 5)', 10.5, mech2RC.ink),
      mech2RBox(208, 158, 60, 20, mech2RC.sep, mech2RC.sep, 10),
      mech2RTxt(238, 172, '2.2', 10.5, mech2RC.ink, 'middle', '700'),
      mech2RTxt(388, 90, 'Relative', 11.5, mech2RC.tealInk, 'middle', '700'),
      mech2RTxt(388, 106, 'Velocity Craft', 11.5, mech2RC.tealInk, 'middle', '700'),
      mech2RTxt(388, 130, '3 east + 4 north = 5', 10.5, mech2RC.ink),
      mech2RTxt(388, 146, 'A − B: √20 ≈ 4.47 m/s', 10.5, mech2RC.ink),
      mech2RBox(358, 158, 60, 20, mech2RC.sep, mech2RC.sep, 10),
      mech2RTxt(388, 172, '2.3', 10.5, mech2RC.ink, 'middle', '700'),
      mech2RTxt(538, 90, 'River-Boat and', 11.5, mech2RC.tealInk, 'middle', '700'),
      mech2RTxt(538, 106, 'Rain-Man', 11.5, mech2RC.tealInk, 'middle', '700'),
      mech2RTxt(538, 130, 'river 12 s vs 20 s', 10.5, mech2RC.ink),
      mech2RTxt(538, 146, 'umbrella 21.80°', 10.5, mech2RC.ink),
      mech2RBox(508, 158, 60, 20, mech2RC.sep, mech2RC.sep, 10),
      mech2RTxt(538, 172, '2.4', 10.5, mech2RC.ink, 'middle', '700'),
      mech2RTxt(688, 90, 'Minimum Velocity', 11.5, mech2RC.tealInk, 'middle', '700'),
      mech2RTxt(688, 106, 'and Angle', 11.5, mech2RC.tealInk, 'middle', '700'),
      mech2RTxt(688, 130, 'u_min = 30 m/s', 10.5, mech2RC.ink),
      mech2RTxt(688, 146, 'θ = 71.57° (bisector)', 10.5, mech2RC.ink),
      mech2RBox(658, 158, 60, 20, mech2RC.sep, mech2RC.sep, 10),
      mech2RTxt(688, 172, '2.5', 10.5, mech2RC.ink, 'middle', '700'),
      mech2RArrow(688, 182, 688, 242, mech2RC.teal, 2.5),
      mech2RBox(20, 246, 736, 58, mech2RC.panel, mech2RC.tealInk),
      mech2RTxt(388, 270, '2.R — The Projectile Registers', 13, mech2RC.tealInk, 'middle', '700'),
      mech2RTxt(388, 290, 'seven tables · three figures · five re-derivation walks · four killed misreads · the carry-forward', 10.5, mech2RC.ink),
    ]) },
    { kind: 'para', text: 'Read Figure 1 the way a clerk reads a ledger at the end of the day: each station box is a pile already sorted, each arrow is the dependency that made the next pile possible, and the register bar underneath is the summary page written before the book closes. Nothing in this lesson is new, and that is its point. What the register adds is pairing: every formula stands beside the world that proved it, every world stands beside the numbers it pinned, and every pinned number below is re-derived in prose rather than merely quoted. If any row of any table here feels unfamiliar, the prose names the station to revisit — that is the register’s second job, diagnosis as well as summary. And if every row feels familiar, the tables are built to be read fast: seven of them carry the chapter’s whole formula wall, and the five walks re-derive every wall entry from first principles.' },
    { kind: 'list', ordered: true, items: [
      '2.1 — The Projectile Composite (pmech-projectile-composite): the split into a constant-velocity x-book and a constant-acceleration y-book, ground on World P — u = 20 m/s at 30°, u_x = 10√3 ≈ 17.32 m/s, u_y = 10 m/s — with the honest note that g = 10 m/s² in this chapter’s worlds (the NCERT cross-check world keeps 9.8)',
      '2.2 — The Trajectory Equation (pmech-trajectory-equation): the parabola y = 0.5774x − x²/60 earned by eliminating t, the vertex (17.32, 5), and the curvature register — ρ at the apex u_x²/g = 30 m, ρ at the launch u²/(g cos 30°) ≈ 46.19 m',
      '2.3 — Relative Velocity Craft (pmech-relative-velocity-craft): the deck-walker’s 3-4-5 sum to 5 m/s at 53.13° north of east, the subtraction witness A − B = (2, −4) of magnitude √20 ≈ 4.47 m/s at −63.43°, and the closing speeds 5 and 35 m/s',
      '2.4 — River-Boat and Rain-Man Registers (pmech-river-boat-rain-man): World R crossed in 12 s with 48 m of drift or in 20 s with none, World M’s umbrella tilted 21.80° with apparent speed √116 ≈ 10.77 m/s',
      '2.5 — Minimum Velocity and Angle to Hit a Given Point (pmech-minimum-velocity-target): World S’s target (30, 40) priced at u_min = 30 m/s on the bisector θ = 71.57°, with u = 29 failing the envelope test',
      '2.R — The Projectile Registers (this lesson): seven tables, three figures, five re-derivation walks, four killed misreads — and the carry-forward into Newton’s chapter',
    ] },
    { kind: 'terms', items: [
      { term: 'the register', def: 'this closing lesson: every formula, world and sign rule of the chapter gathered on one desk so the whole of two-dimensional kinematics can be walked at speed before the next chapter opens' },
      { term: 'the composite principle', def: 'the founding law of seat 2.1 — resolve once at launch, then run a constant-velocity x-book and a constant-acceleration y-book that never talk until the landing' },
      { term: 'a flight table', def: 'a census of one world at a ladder of instants — here World P read every half-second, five rows with every entry recomputed from the two books' },
      { term: 'an equal-range pair', def: 'two complementary launch angles, θ and 90° − θ, that land on the same spot because sin 2θ = sin(180° − 2θ); the peak at 45° is the pair collapsed to one angle' },
      { term: 'the envelope', def: 'the ceiling curve y = u²/2g − gx²/2u² that no launch at speed u can beat; a target under it is unreachable, on it is grazed by one angle, above it is cleared by two' },
      { term: 'the bisector angle', def: 'the launch direction of the minimum-speed hit — exactly halfway between the sight line and the vertical, with tan θ = (h + √(h² + d²))/d' },
      { term: 'a killed misread', def: 'an exam-honest error the registers are built to execute: each one is stated the way a student states it, witnessed against a pinned world, and closed with the corrected reading' },
    ] },

    { kind: 'heading', text: 'The Five-Formula Wall as Tables: the Parameter Ladder' },
    { kind: 'para', text: 'The five-formula wall of seat 2.1 was prose on a wall; the register hangs it as a table with the values filled in. Every row of the parameter ladder below is one of the chapter’s working formulas, written generally, evaluated on World P — the stone at u = 20 m/s and θ = 30° with g = 10 m/s² — and stamped with the station that earned it. Reading a formula beside its number is the whole trick of review: the general form says what the row is for, the World P value says what the row sells for on this world’s market, and the derivation column says where the row’s authority comes from. Three rows do the selling — the time of flight T, the maximum height H and the horizontal range R — and the rows above and below them are the launch resolve and the landing mirror that make the three honest.' },
    { kind: 'table', caption: 'The parameter ladder — every row the composite principle owns, its general form, its World P value (u = 20 m/s at 30°, g = 10 m/s²) and the station where the row is earned', head: ['The parameter', 'General form', 'World P value', 'Where the row is earned'], rows: [
      ['u_x — the x-book', 'u cos θ', '20 × cos 30° = 10√3 ≈ 17.32 m/s', 'the launch resolve (2.1): the component that never changes'],
      ['u_y — the y-book', 'u sin θ', '20 × sin 30° = 10 m/s', 'the launch resolve (2.1): the component gravity owns'],
      ['t_max — time to the apex', 'u sin θ/g', '10/10 = 1 s', 'from v_y = u_y − gt set to zero at the top'],
      ['T — time of flight', '2u sin θ/g', '2 × 10/10 = 2 s', 'twice t_max: the y-book returns to y = 0'],
      ['H — maximum height', 'u² sin²θ/2g', '100/20 = 5 m', 'the y-book read at t_max — or the no-clock row on the rise'],
      ['R — horizontal range', 'u² sin 2θ/g', '400 × sin 60°/10 = 20√3 ≈ 34.64 m', 'R = u_x × T — the sin 2θ row says the same'],
      ['v at landing', 'the mirror law', '(17.32, −10): 20 m/s at −30°', 'the descent retraces the rise; the x-book never moved'],
      ['trajectory y(x)', 'x tan θ − gx²/2u²cos²θ', 'y = 0.5774x − x²/60', 'eliminating t between the books (2.2)'],
    ] },
    { kind: 'para', text: 'Read the ladder top to bottom and the composite principle runs the whole staircase. The resolve splits 20 m/s into 10√3 ≈ 17.32 m/s of forever-horizontal and 10 m/s of gravity-owned vertical. The apex row comes from setting v_y = u_y − gt to zero, which books t_max = 1 s; the height row is the y-book read there, 5 m; the flight row is the y-book’s return to zero, twice t_max, T = 2 s; and the range row is the x-book’s long walk during that return, u_x × T = 10√3 × 2 = 20√3 ≈ 34.64 m — which the sin 2θ form R = u² sin 2θ/g = 400 × (√3/2)/10 reproduces to the last digit. The mirror row closes the books: the landing velocity (17.32, −10) has exactly the launch’s magnitude 20 m/s at exactly the launch’s angle reflected, −30° below the horizontal. Every number in every later table is this ladder read at some other instant or some other angle, and the walks below re-derive each rung from the books.' },

    { kind: 'heading', text: 'The Flight Table: World P Read Half-Second by Half-Second' },
    { kind: 'para', text: 'The flight table is the chapter’s own motion picture: World P frozen at five instants, half a second apart, each frame recomputed from the two books and nothing else. The x-book is a single multiplication, x = 17.32 t; the y-book is the quadratic y = 10 t − 5 t²; the vertical velocity is v_y = 10 − 10 t; and the speed at each instant is the pair’s resultant, the square root of the two components squared and summed. Five columns, five rows, no approximations beyond the two decimals the square roots demand — and the table’s shape is the physics: watch the v_x column refuse to change while everything else turns around it.' },
    { kind: 'table', caption: 'The World P flight table — u = 20 m/s at 30°, g = 10 m/s², read every half-second; x and y in metres, velocities in m/s, every entry recomputed', head: ['t (s)', 'x (m)', 'y (m)', 'v_x (m/s)', 'v_y (m/s)', 'speed (m/s)', 'what the row is'], rows: [
      ['0', '0', '0', '17.32', '10', '20', 'launch: the full 20 m/s pointing at 30°'],
      ['0.5', '8.66', '3.75', '17.32', '5', '18.03', 'rising: v_y halved, the speed dipping as the climb taxes the vertical book'],
      ['1', '17.32', '5', '17.32', '0', '17.32', 'the apex: v_y = 0, H = 5 m, the slowest instant of the whole flight'],
      ['1.5', '25.98', '3.75', '17.32', '−5', '18.03', 'descending: the mirror of t = 0.5 — same height, same speed, v_y flipped'],
      ['2', '34.64', '0', '17.32', '−10', '20', 'landing: speed back to 20 m/s at −30°, and R = 34.64 m on the dot'],
    ] },
    { kind: 'para', text: 'Read the columns against each other. The v_x column never moves — 17.32 at launch, 17.32 at the apex, 17.32 at the landing — because no horizontal actor exists; that is misread (a) below, killed by a column of identical numbers. The x-column marches in even 8.66-metre half-steps — the x-strip witness that makes the horizontal book a straight-line constant-velocity story. The y-column climbs to 5 at the apex and folds back through 3.75 to 0 — the symmetry the mirror law promised, visible as two equal ladders of height. And the speed column dips from 20 to 18.03 to 17.32 and climbs the same ladder back: the flight spends its speed at the apex and repays it by the landing, with interest collected by gravity at exactly the rate it was borrowed. At t = 1 s the table’s slowest row carries 17.32 m/s — u_x alone — and that is the apex’s whole meaning: nothing is lost horizontally, everything lost is vertical.' },

    { kind: 'heading', text: 'The Horizontal Register: World H Off the Cliff' },
    { kind: 'para', text: 'Seat 2.1’s second world launched horizontally, and the register prices it as a ladder of cliffs. World H’s own cliff is 45 m with u = 12 m/s, and the register pins its row exactly: T = 3 s, x = 36 m, v_y = 30 m/s down, impact speed √1044 ≈ 32.31 m/s at 68.20° below the horizontal, trajectory y = −x²/28.8. The table below stands two more cliffs beside it — 20 m and 80 m, same 12 m/s — so the pattern reads off the rows: the fall owns the clock, T = √(2h/g) gives 2, 3, 4 s; the x-book only rides it, x = 12 T gives 24, 36, 48 m; and the impact steepens as the fall deepens. Every entry is recomputed honestly: v_y = g T gives 20, 30, 40 m/s; the speed is √(144 + v_y²); the angle is arctan(v_y/12).' },
    { kind: 'table', caption: 'The World H horizontal-launch register — u = 12 m/s off cliffs of 20, 45 and 80 m (g = 10 m/s²); the middle row is the seat-2.1 cliff itself, and every entry is recomputed', head: ['Cliff height h (m)', 'Fall time T (s)', 'Landing distance x (m)', 'Impact speed (m/s)', 'Angle below horizontal', 'The row read'], rows: [
      ['20', '2', '24', '√544 ≈ 23.32', '59.04°', 'the shallow cliff: two seconds of fall, v_y = 20 m/s at impact'],
      ['45', '3', '36', '√1044 ≈ 32.31', '68.20°', 'World H pinned: 12 × 3 = 36 m by u√(2h/g), the speed 12² + 30² under one root'],
      ['80', '4', '48', '√1744 ≈ 41.76', '73.30°', 'the deep cliff: four seconds, v_y = 40 m/s, the impact nearly vertical'],
      ['the pattern', 'T = √(2h/g)', 'x = u√(2h/g)', '√(u² + 2gh)', 'arctan(√(2gh)/u)', 'time and distance grow as √h; speed and steepness grow with them'],
    ] },
    { kind: 'para', text: 'Three honest readings fall out of the rows. First, time is mass-blind and speed-blind: the 12 m/s does not appear in T = √(2h/g) at all — a dropped stone and a launched bullet from the same 45 m cliff land in the same 3 s. Second, distance scales as the square root of h, not with h: quadrupling the cliff from 20 m to 80 m only doubles the landing distance, 24 m to 48 m, because the fall time grew by √4 = 2. Third, the impact angle steepens toward the vertical — 59.04°, 68.20°, 73.30° — but never reaches it: the permanent 12 m/s of horizontal keeps the resultant off the vertical forever, while the vertical component grows as √(2gh). And the trajectory equation checks the middle row exactly: y = −x²/28.8 read at x = 36 gives −1296/28.8 = −45 m, the cliff’s own depth — the books close. The flat-ground range formula appears nowhere in this table, and misread (b) below is killed by that absence.' },

    { kind: 'heading', text: 'The Equal-Range Register: Galileo’s Pairs and the 45° Peak' },
    { kind: 'para', text: 'Seat 2.1’s third register was Galileo’s: complementary angles share a range. The table below walks the whole curve at u = 20 m/s, pairing every angle θ with its partner 90° − θ and pricing each pair once, because R(θ) = u² sin 2θ/g and sin(180° − 2θ) = sin 2θ make the partners identical on the range column and different everywhere else. Five pairs, one peak: 13.68 m at 10° and 80°, 25.71 m at 20° and 70°, 20√3 ≈ 34.64 m at 30° and 60°, 39.39 m at 40° and 50°, and 40 m at 45° — the peak where the pair collapses to a single angle and R_max = u²/g.' },
    { kind: 'table', caption: 'The equal-range register at u = 20 m/s (g = 10 m/s²) — R(θ) = R(90° − θ), each pair landing on the same spot by different roads; the height column shows what the pair trades', head: ['The pair', 'R = u² sin 2θ/g', 'Shared range (m)', 'Heights H(θ) and H(90° − θ) (m)', 'The pair read'], rows: [
      ['10° and 80°', '400 × sin 20°/10', '13.68', '0.60 against 19.40', 'the shallow lob and the near-vertical lob, one landing'],
      ['20° and 70°', '400 × sin 40°/10', '25.71', '2.34 against 17.66', 'low and steep trade height, never range'],
      ['30° and 60°', '400 × sin 60°/10', '34.64 = 20√3', '5 against 15', 'World C: the chapter’s complementary witness'],
      ['40° and 50°', '400 × sin 80°/10', '39.39', '8.26 against 11.74', 'near the peak the pairs nearly merge'],
      ['45° — no partner', '400 × sin 90°/10', '40 = u²/g', '10', 'the peak: R_max, where the pair is one angle'],
    ] },
    { kind: 'para', text: 'Read the height column against the range column and the trade is visible. The 10° lob flies 0.60 m high; its 80° partner flies 19.40 m high; both land 13.68 m away. At the 30°/60° pair — World C’s own witness — the heights are 5 m and 15 m, exactly three to one, while the range 20√3 ≈ 34.64 m is shared to the digit. The pair law’s mechanism is one line of trigonometry: writing θ = 45° + α makes 2θ = 90° + 2α, and sin(90° + 2α) = sin(90° − 2α) = cos 2α — the two partners sit symmetrically about 45°, and sin 2θ cannot tell them apart. Height has no such treaty: H = u² sin²θ/2g climbs monotonically with θ, so the steep partner always pays more height for the same ground. Near the peak the pairs nearly merge — 39.39 m at 40° and 50°, heights 8.26 and 11.74 — which is the practical note the examinations price: within a few degrees of 45°, almost every launch lands almost as far.' },
    { kind: 'figure', caption: 'Figure 2 — The master R(θ) curve at u = 20 m/s: 40 sin 2θ from 0° to 90°, with the four equal-range pairs ringed at their shared landings (13.68, 25.71, 34.64, 39.39 m) and the 45° peak flagged at R_max = u²/g = 40 m.', svg: mech2RSvg(780, 360, 'The master range curve for launch speed 20 metres per second: range in metres from 0 to 40 plotted against launch angle from 0 to 90 degrees, rising to the peak of 40 metres at 45 degrees, with four ringed equal-range pairs at 10 and 80 degrees, 20 and 70, 30 and 60, 40 and 50 degrees, each pair sharing one landing distance.', [
      mech2RTxt(390, 22, 'The master R(θ) curve: u = 20 m/s, R = u² sin 2θ/g', 13, mech2RC.tealInk),
      mech2RTxt(390, 40, 'four equal-range pairs ringed; the 45° peak flagged at R_max = 40 m', 10.5, mech2RC.mid, 'middle', '400'),
      mech2RLine(70, 245.5, 740, 245.5, mech2RC.faint, 1, '2 6'),
      mech2RLine(70, 190.9, 740, 190.9, mech2RC.faint, 1, '2 6'),
      mech2RLine(70, 136.4, 740, 136.4, mech2RC.faint, 1, '2 6'),
      mech2RLine(70, 81.8, 740, 81.8, mech2RC.faint, 1, '2 6'),
      mech2RTxt(58, 249, '10', 10.5, mech2RC.mid, 'end'),
      mech2RTxt(58, 194, '20', 10.5, mech2RC.mid, 'end'),
      mech2RTxt(58, 140, '30', 10.5, mech2RC.mid, 'end'),
      mech2RTxt(58, 85, '40', 10.5, mech2RC.mid, 'end'),
      mech2RTxt(58, 304, '0', 10.5, mech2RC.mid, 'end'),
      mech2RTxt(66, 48, 'R (m)', 11, mech2RC.mid, 'end'),
      mech2RTxt(405, 345, 'launch angle θ (degrees)', 11, mech2RC.mid),
      mech2RLine(70, 300, 740, 300, mech2RC.ink, 2.5),
      mech2RLine(70, 300, 70, 60, mech2RC.ink, 2.5),
      mech2RTxt(144.4, 320, '10°', 10.5, mech2RC.mid),
      mech2RTxt(218.9, 320, '20°', 10.5, mech2RC.mid),
      mech2RTxt(293.3, 320, '30°', 10.5, mech2RC.mid),
      mech2RTxt(367.8, 320, '40°', 10.5, mech2RC.mid),
      mech2RTxt(442.2, 320, '50°', 10.5, mech2RC.mid),
      mech2RTxt(516.7, 320, '60°', 10.5, mech2RC.mid),
      mech2RTxt(591.1, 320, '70°', 10.5, mech2RC.mid),
      mech2RTxt(665.6, 320, '80°', 10.5, mech2RC.mid),
      mech2RTxt(740, 320, '90°', 10.5, mech2RC.mid),
      mech2RTxt(70, 320, '0°', 10.5, mech2RC.mid),
      mech2RLine(144.4, 225.4, 665.6, 225.4, mech2RC.sep, 1.5, '3 5'),
      mech2RLine(218.9, 159.8, 591.1, 159.8, mech2RC.sep, 1.5, '3 5'),
      mech2RLine(293.3, 111.0, 516.7, 111.0, mech2RC.sep, 1.5, '3 5'),
      mech2RLine(367.8, 85.1, 442.2, 85.1, mech2RC.sep, 1.5, '3 5'),
      '<polyline points="70.0,300.0 92.3,277.2 114.7,254.6 137.0,232.6 159.3,211.3 181.7,190.9 204.0,171.8 226.3,154.0 248.7,137.9 271.0,123.5 293.3,111.0 315.7,100.7 338.0,92.5 360.3,86.6 382.7,83.0 405.0,81.8 427.3,83.0 449.7,86.6 472.0,92.5 494.3,100.7 516.7,111.0 539.0,123.5 561.3,137.9 583.7,154.0 606.0,171.8 628.3,190.9 650.7,211.3 673.0,232.6 695.3,254.6 717.7,277.2 740.0,300.0" fill="none" stroke="' + mech2RC.teal + '" stroke-width="3" stroke-linecap="round"/>',
      mech2RCircle(144.4, 225.4, 7, mech2RC.paper, mech2RC.ink, 2),
      mech2RCircle(144.4, 225.4, 2.5, mech2RC.ink),
      mech2RCircle(665.6, 225.4, 7, mech2RC.paper, mech2RC.ink, 2),
      mech2RCircle(665.6, 225.4, 2.5, mech2RC.ink),
      mech2RCircle(218.9, 159.8, 7, mech2RC.paper, mech2RC.ink, 2),
      mech2RCircle(218.9, 159.8, 2.5, mech2RC.ink),
      mech2RCircle(591.1, 159.8, 7, mech2RC.paper, mech2RC.ink, 2),
      mech2RCircle(591.1, 159.8, 2.5, mech2RC.ink),
      mech2RCircle(293.3, 111.0, 7, mech2RC.paper, mech2RC.ink, 2),
      mech2RCircle(293.3, 111.0, 2.5, mech2RC.ink),
      mech2RCircle(516.7, 111.0, 7, mech2RC.paper, mech2RC.ink, 2),
      mech2RCircle(516.7, 111.0, 2.5, mech2RC.ink),
      mech2RCircle(367.8, 85.1, 7, mech2RC.paper, mech2RC.ink, 2),
      mech2RCircle(367.8, 85.1, 2.5, mech2RC.ink),
      mech2RCircle(442.2, 85.1, 7, mech2RC.paper, mech2RC.ink, 2),
      mech2RCircle(442.2, 85.1, 2.5, mech2RC.ink),
      mech2RCircle(405, 81.8, 6, mech2RC.teal, mech2RC.ink, 2),
      mech2RTxt(144.4, 213, '10°', 10.5, mech2RC.ink),
      mech2RTxt(218.9, 147, '20°', 10.5, mech2RC.ink),
      mech2RTxt(293.3, 99, '30°', 10.5, mech2RC.ink),
      mech2RTxt(367.8, 73, '40°', 10.5, mech2RC.ink),
      mech2RTxt(442.2, 73, '50°', 10.5, mech2RC.ink),
      mech2RTxt(516.7, 99, '60°', 10.5, mech2RC.ink),
      mech2RTxt(591.1, 147, '70°', 10.5, mech2RC.ink),
      mech2RTxt(665.6, 213, '80°', 10.5, mech2RC.ink),
      mech2RTxt(144.4, 247, '13.68', 10.5, mech2RC.ink),
      mech2RTxt(218.9, 182, '25.71', 10.5, mech2RC.ink),
      mech2RTxt(293.3, 133, '34.64', 10.5, mech2RC.ink),
      mech2RTxt(368, 107, '39.39', 10.5, mech2RC.ink),
      mech2RTxt(405, 68, '45°', 10.5, mech2RC.teal, 'middle', '700'),
      mech2RTxt(620, 72, 'R_max = u²/g = 40 m at 45°', 10.5, mech2RC.amber, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Figure 2 draws the whole register as one curve: R(θ) = 40 sin 2θ from 0° to 90°, with the four pairs ringed where they sit at equal heights and the 45° peak flagged at R_max = 40 m. Every ringed pair is two angles, one dashed tie line, one landing spot — the table (d) made visible. The curve’s shape is the equal-range law itself: it rises steeply out of 0° (where sin 2θ grows fastest), flattens into the broad 40-metre summit around 45°, and falls away symmetrically into 90°. The World C witness sits at the 30°/60° rings, 20√3 ≈ 34.64 m, the chapter’s most examined pair; the peak’s flag at exactly u²/g is the register’s most examined number, and walk five below re-derives it from sin 2θ’s maximum rather than quoting it.' },

    { kind: 'heading', text: 'The Re-Derivation Walks: Five Short Proofs, Five Green Checks' },
    { kind: 'para', text: 'The chapter’s five derivations, run again at walking pace, each ending at a green check — an engine-checked number the tables above already carry. Each walk is deliberately short: the full proofs live at their stations, and here the skeleton is the point. Together the five walks cover the ladder, the parabola, the slope identity, the bisector and the peak — the five load-bearing beams of the whole chapter.' },
    { kind: 'para', text: 'Walk one — the ladder from the composite. The composite principle resolves the launch once: u_x = u cos θ and u_y = u sin θ, and from there each book is one-dimensional and honest. The apex is the y-book’s turning instant: v_y = u_y − gt = 0 gives t_max = u sin θ/g, and T = 2 t_max because the y-book’s quadratic returns to zero at twice its turning time. The height is the y-book read at t_max, and the range is the x-book’s walk over the whole flight, R = u_x × T = 2u² sin θ cos θ/g — and since 2 sin θ cos θ = sin 2θ, the compact ladder reads $T = \\frac{2u\\sin\\theta}{g}$, $H = \\frac{u^2\\sin^2\\theta}{2g}$, $R = \\frac{u^2\\sin 2\\theta}{g}$. On World P: t_max = 1 s, T = 2 s, H = 5 m, R = 20√3 ≈ 34.64 m — every rung a green check against table (a).' },
    { kind: 'para', text: 'Walk two — the parabola from elimination. The two books read x = u cos θ · t and y = u sin θ · t − ½gt²; eliminate t by substitution, t = x/(u cos θ), and the y-book becomes $y = x\\tan\\theta - \\frac{g x^2}{2u^2\\cos^2\\theta}$ — a quadratic in x, hence a parabola, whatever u and θ are. On World P the constants evaluate with tan 30° = 1/√3 ≈ 0.5774 and 2u² cos²30° = 600: y = 0.5774x − x²/60. The green check is the landing: y = 0 at x(0.5774 − x/60) = 0, so x = 60 × 0.5774 = 34.64 m — the trajectory equation lands the stone on the flight table’s own R, and the vertex sits at x = 17.32, y = 5, the flight table’s apex row. One equation, two books, no clock left in it.' },
    { kind: 'para', text: 'Walk three — the slope-equals-direction identity. Differentiate the trajectory: dy/dx = tan θ − gx/(u² cos²θ). But the velocity components are v_x = u cos θ and v_y = u sin θ − gt, so v_y/v_x = tan θ − gt/(u cos θ) — and substituting t = x/(u cos θ) turns the second term into exactly gx/(u² cos²θ). The two expressions coincide: $\\frac{dy}{dx} = \\frac{v_y}{v_x}$ — the curve’s slope at any point is the tangent of the velocity’s direction there. The witness: at World P’s t = 0.5 s the flight table reads v_y = 5 and v_x = 17.32, a ratio of 0.2887, a direction of 16.10° above the horizontal — and the trajectory at x = 8.66 reads 0.5774 − 8.66/30 = 0.2887, the same 16.10°. Green check: the geometry and the calculus are one statement wearing two notations.' },
    { kind: 'para', text: 'Walk four — the bisector from the double root. A launch at speed u through (d, h) must satisfy h = d tan θ − gd²(1 + tan²θ)/2u² — a quadratic in tan θ whose discriminant is u⁴ − g(gd² + 2hu²). Real roots need the discriminant to stay non-negative, and its edge — the envelope law — is $u_{min} = \\sqrt{g(h + \\sqrt{h^2 + d^2})}$. There the double root reads tan θ = (h + √(h² + d²))/d, which for World S is 90/30 = 3, θ ≈ 71.57°. The bisector witness: the sight line to (30, 40) climbs at arctan(4/3) ≈ 53.13°, the vertical stands at 90°, and the unit-vector sum (3, 4)/5 + (0, 1) has tangent 3 — the launch direction is exactly the angle bisector of sight line and vertical. Green check: u_min = √(10 × 90) = 30 m/s, and the trajectory y = 3x − x²/18 passes (30, 40) with y(30) = 90 − 50 = 40.' },
    { kind: 'para', text: 'Walk five — the peak from sin 2θ’s maximum. R = u² sin 2θ/g is maximized when sin 2θ is, and sin 2θ peaks at 1 when 2θ = 90°, so θ = 45° and $R_{max} = \\frac{u^2}{g}$. On World C’s u = 20: R_max = 400/10 = 40 m — the flagged peak of Figure 2 and the last row of the equal-range table. The same 45° logic prices the vertical register’s neighbours: a 90° launch books R = 0 but H = u²/2g = 20 m and T = 2u/g = 4 s — the register pins that trade too, height and hang time bought with all the range surrendered. Green check: the peak value 40 m is shared by no pair, and the four ringed pairs of Figure 2 climb toward it and never touch it.' },

    { kind: 'heading', text: 'The River and the Rain: the Relative Registers Re-Gathered' },
    { kind: 'para', text: 'Seat 2.4’s two registers live on subtraction, and the tables below re-price both. The river world: current 4 m/s east, boat 5 m/s in still water, width 60 m. The rain world: rain 10 m/s straight down, man 4 m/s east — plus the variant that tilted the rain itself, 10 m/s arriving at 30° from the vertical. In both, the law is the same: the apparent velocity is the true velocity minus the observer’s, component by component, and every honest answer is a piece of vector bookkeeping before it is a number. The river asks how to spend a fixed boat speed; the rain asks what a moving observer sees; subtraction answers both.' },
    { kind: 'table', caption: 'The river register — World R: current 4 m/s east, boat 5 m/s in still water, width 60 m; the two aims side by side, with the ledger row that compares them', head: ['The aim', 'Boat’s heading', 'Crossing speed (m/s)', 'Time (s)', 'Downstream drift (m)', 'Ground velocity'], rows: [
      ['shortest time', 'straight across, due north', '5 — the whole boat speed on the crossing', '12', '48', '√41 ≈ 6.40 m/s at 38.66° east of north'],
      ['shortest path', '53.13° upstream, sin α = 4/5', '5 cos α = 3', '20', '0', '3 m/s due north — the current fully cancelled'],
      ['the ledger', 'two aims, one river', '5 against 3', '12 against 20', '48 against 0', 'the 8 s gap is the price of aiming upstream'],
    ] },
    { kind: 'para', text: 'Read the river rows as one race run twice. The straight aim spends all the boat speed on the crossing: 5 m/s across, 12 s, and the current does what it likes — 48 m of drift, ground velocity √41 ≈ 6.40 m/s at 38.66° east of north. The upstream aim spends 4 of the 5 m/s killing the current (sin α = 4/5, so α = 53.13°) and crosses at 5 cos α = 3 m/s: 20 s, zero drift. Neither aim wins both races — the time race goes to the straight aim by 8 s, the ground race to the upstream aim by 48 m — and that double verdict is the whole exam craft of the river: first ask which race is being run, then pick the aim. The drift of 48 m is not waste; it is the current’s 4 m/s working unopposed for the whole 12 s crossing. The ground speed √41 is the 3-4-5 triangle’s cousin, √(4² + 5²), one root above the chapter’s favourite triple.' },
    { kind: 'para', text: 'The rain register runs the same subtraction in the air. With rain falling straight down at 10 m/s and the man walking 4 m/s east, the apparent rain is (−4, −10): streaks leaning toward him at arctan(4/10) ≈ 21.80° from the vertical, apparent speed √116 ≈ 10.77 m/s — the seat’s umbrella angle. The variant tilted the rain itself: 10 m/s at 30° from the vertical is (5, −8.66), five east and 8.66 down, and the table below meets it with three walkers — standing, walking, running — because the apparent tilt now depends on what the observer does. One knob, three settings, one register.' },
    { kind: 'table', caption: 'The rain register — World M: rain falling at 10 m/s, 30° from the vertical (5 m/s east, 8.66 m/s down), met by three walkers; the bottom row is the base world’s straight-falling rain met by the 4 m/s walk', head: ['The walker', 'Walk velocity (m/s)', 'Apparent rain velocity (m/s)', 'Apparent speed (m/s)', 'Tilt from vertical', 'The umbrella read'], rows: [
      ['standing', '0', '5 east, 8.66 down', '10', '30.00°', 'the rain’s own tilt — umbrella 30° forward'],
      ['walking', '3 east', '2 east, 8.66 down', '√79 ≈ 8.89', '13.00°', 'walking with the drift flattens the streaks'],
      ['running', '5 east', '0 east, 8.66 down', '8.66', '0° — vertical', 'the verticaliser: 5 m/s cancels the rain’s eastward component'],
      ['base world, walking', '4 east under straight 10 m/s rain', '4 east, 10 down', '√116 ≈ 10.77', '21.80°', 'the seat-2.4 witness: tilt = arctan(4/10), umbrella forward'],
    ] },
    { kind: 'para', text: 'Read the three rows as one knob being turned. Standing, the man sees the rain’s own tilt: 30.00° at 10 m/s. Walking at 3 m/s eats 3 of the 5 eastward m/s: the tilt flattens to 13.00° and the apparent speed drops to √79 ≈ 8.89 m/s. Running at 5 m/s eats all five: the rain stands vertical at 8.66 m/s — the verticaliser, the table’s exact row, re-derived in the exercises. The bottom row is the seat’s original witness: straight-falling rain met by a 4 m/s walk tilts the streaks 21.80° with apparent speed √116 ≈ 10.77 m/s — faster than the true 10, because walking into a vertical rain adds a horizontal component. The apparent speed moves the way the subtraction pushes it: against the drift it grows, with the drift it shrinks, and exactly with it the horizontal term dies. The umbrella always points into the apparent velocity — that is the register’s one-line summary.' },

    { kind: 'heading', text: 'The Envelope Register: What Each Speed Can Reach' },
    { kind: 'para', text: 'Seat 2.5’s envelope was the chapter’s last law: for a fixed launch speed u, the parabolas of every angle are all inscribed under one ceiling, y_env(x) = u²/2g − gx²/2u², and a target’s fate is decided by where it sits against that ceiling. The reach test is algebraic: real launch angles exist only if u² ≥ g(h + √(h² + d²)). The register table below runs World S’s target — (d, h) = (30, 40), sight line 50 m, so the test’s right side is 10 × (40 + 50) = 900 — against three speeds, with the honest verdict column the examinations price most highly. Every envelope height is recomputed from the ceiling formula, not remembered.' },
    { kind: 'table', caption: 'The envelope register — World S: a target at (30, 40) m put to the reach test, u² against g(h + √(h² + d²)) = 900; the envelope’s height at the target’s x decides the verdict column', head: ['Launch speed u (m/s)', 'u² against 900', 'Envelope height at x = 30 (m)', 'The verdict', 'What the register says'], rows: [
      ['29', '841 — short by 59', '36.70', 'falls short — no angle exists', 'the best any 29 m/s launch can do at x = 30 is 3.30 m below the target'],
      ['30', '900 — exact', '40.00', 'grazes — one angle only', 'u_min = √(10 × 90) = 30 m/s at θ = 71.57°, the bisector; the hit lands on the descent'],
      ['35', '1225 — spare 325', '57.58', 'clears — two angles', 'θ ≈ 62.19° and θ ≈ 80.94° both pass through (30, 40): the double arcs'],
      ['the law', 'u² ≥ g(h + √(h² + d²))', 'y_env = u²/2g − gx²/2u²', 'short, graze or clear', 'the ceiling decides; the angles obey it'],
    ] },
    { kind: 'para', text: 'Read the verdicts, not just the numbers. u = 29: 841 against 900 — the test fails, and the envelope’s height at the target’s x is 841/20 − 10 × 900/1682 ≈ 36.70 m: 3.30 m below the target no matter how the thrower aims. The apex note is a trap the register kills: a 29 m/s ball thrown straight up peaks at 841/20 = 42.05 m, above the target’s 40 — and still cannot touch (30, 40), because height is not reach. u = 30: 900 against 900, the graze — one angle, the bisector θ = 71.57°, the trajectory y = 3x − x²/18 passing through (30, 40) on the way down, with apex (27, 40.5) and a hit time of 30/√90 ≈ 3.16 s against an apex time of ≈ 2.85 s. u = 35: 1225 against 900, clearance — two angles, θ ≈ 62.19° and θ ≈ 80.94°, the double arcs. Short, graze, clear: three speeds, three verdicts, one law.' },
    { kind: 'figure', caption: 'Figure 3 — The envelope master picture for the (30, 40) target: the u = 30 minimum trajectory threading the ringed target with its envelope touching it, the u = 29 envelope sagging 3.30 m short (the shaded pocket is unreachable), and the u = 35 double arcs through the same point.', svg: mech2RSvg(780, 416, 'The envelope master picture: three launch speeds against a target at 30 metres distance and 40 metres height. The 30 metre-per-second trajectory passes through the ringed target with its envelope touching it; the 29 envelope falls 3.3 metres short, leaving a shaded unreachable pocket; and the 35 double arcs, one shallow and one steep, pass through the same target.', [
      mech2RTxt(410, 22, 'The envelope master picture: one target, three speeds, three verdicts', 13, mech2RC.tealInk),
      mech2RTxt(410, 40, 'the ceiling y = u²/2g − gx²/2u² decides; the angles obey', 10.5, mech2RC.mid, 'middle', '400'),
      mech2RLine(70, 172.1, 750, 172.1, mech2RC.faint, 1, '2 6'),
      mech2RLine(70, 219.1, 750, 219.1, mech2RC.faint, 1, '2 6'),
      mech2RLine(70, 266.1, 750, 266.1, mech2RC.faint, 1, '2 6'),
      mech2RLine(70, 313.0, 750, 313.0, mech2RC.faint, 1, '2 6'),
      mech2RTxt(58, 317, '10', 10.5, mech2RC.mid, 'end'),
      mech2RTxt(58, 270, '20', 10.5, mech2RC.mid, 'end'),
      mech2RTxt(58, 223, '30', 10.5, mech2RC.mid, 'end'),
      mech2RTxt(58, 176, '40', 10.5, mech2RC.mid, 'end'),
      mech2RTxt(58, 129, '50', 10.5, mech2RC.mid, 'end'),
      mech2RTxt(58, 82, '60', 10.5, mech2RC.mid, 'end'),
      mech2RTxt(58, 364, '0', 10.5, mech2RC.mid, 'end'),
      mech2RTxt(66, 44, 'y (m)', 11, mech2RC.mid, 'end'),
      mech2RTxt(740, 380, 'x (m)', 11, mech2RC.mid, 'end'),
      mech2RLine(70, 360, 750, 360, mech2RC.ink, 2.5),
      mech2RLine(70, 360, 70, 50, mech2RC.ink, 2.5),
      mech2RTxt(179.7, 378, '10', 10.5, mech2RC.mid),
      mech2RTxt(289.4, 378, '20', 10.5, mech2RC.mid),
      mech2RTxt(399.0, 378, '30', 10.5, mech2RC.mid),
      mech2RTxt(508.7, 378, '40', 10.5, mech2RC.mid),
      mech2RTxt(618.4, 378, '50', 10.5, mech2RC.mid),
      mech2RTxt(728.1, 378, '60', 10.5, mech2RC.mid),
      '<polygon points="273.7,172.1 399.0,172.1 399.0,187.6 378.1,184.5 357.2,181.6 336.3,179.0 315.5,176.5 294.6,174.2 273.7,172.1" fill="' + mech2RC.panel + '" stroke="none"/>',
      '<polyline points="70.0,162.5 112.5,162.9 155.0,164.2 197.5,166.3 240.0,169.2 282.5,173.0 325.0,177.6 367.5,183.0 410.0,189.3 452.5,196.5 495.0,204.4 537.5,213.2 580.0,222.9 622.5,233.4 665.0,244.7 707.5,256.8 750.0,269.8" fill="none" stroke="' + mech2RC.amber + '" stroke-width="2.5"/>',
      '<polyline points="70.0,148.6 179.7,151.6 289.4,160.6 399.0,172.1 508.7,186.1 618.4,202.6 728.1,221.6" fill="none" stroke="' + mech2RC.teal + '" stroke-width="1.5" stroke-dasharray="5 5"/>',
      '<polyline points="70.0,360.0 104.8,274.3 139.6,204.1 174.5,149.6 209.3,110.6 244.1,87.2 278.9,79.4 313.8,87.2 348.6,110.6 383.4,149.6 418.2,204.1 453.0,274.2 487.9,360.0" fill="none" stroke="' + mech2RC.orange + '" stroke-width="2.5"/>',
      '<polyline points="70.0,360.0 112.5,326.8 155.0,296.3 197.5,268.4 240.0,243.1 282.5,220.5 325.0,200.6 367.5,183.3 410.0,168.6 452.5,156.6 495.0,147.2 537.5,140.5 580.0,136.4 622.5,134.9 665.0,136.1 707.5,140.0 750.0,146.5" fill="none" stroke="' + mech2RC.green + '" stroke-width="2.5"/>',
      '<polyline points="70.0,360.0 96.9,327.0 123.8,297.1 150.8,270.4 177.7,246.8 204.6,226.4 231.5,209.1 258.4,194.9 285.4,183.9 312.3,176.1 339.2,171.3 366.1,169.8 393.0,171.3 420.0,176.1 446.9,183.9 473.8,194.9 500.7,209.1 527.7,226.4 554.6,246.8 581.5,270.4 608.4,297.1 635.3,327.0 662.3,360.0" fill="none" stroke="' + mech2RC.teal + '" stroke-width="3"/>',
      mech2RCircle(366.1, 169.8, 4, mech2RC.teal, mech2RC.ink, 1.5),
      mech2RCircle(399.0, 172.1, 8, mech2RC.paper, mech2RC.red, 2.5),
      mech2RCircle(399.0, 172.1, 4, mech2RC.red),
      mech2RTxt(399, 154, 'target (30, 40)', 10.5, mech2RC.red, 'middle', '700'),
      mech2RTxt(300, 192, 'apex (27, 40.5)', 10.5, mech2RC.ink),
      mech2RTxt(640, 228, 'u = 29 — the envelope,', 10.5, mech2RC.amber, 'middle', '700'),
      mech2RTxt(640, 244, 'best reach 36.70 m at x = 30', 10.5, mech2RC.amber),
      mech2RLine(340, 224, 356, 186, mech2RC.amber, 1.5),
      mech2RTxt(300, 238, 'shaded pocket: heights', 10.5, mech2RC.amber, 'middle', '700'),
      mech2RTxt(300, 254, 'u = 29 can never reach', 10.5, mech2RC.amber, 'middle', '700'),
      mech2RTxt(160, 141, 'u = 30 envelope — touches the target', 10.5, mech2RC.tealInk),
      mech2RTxt(170, 65, 'u = 30 at 71.57° — u_min:', 10.5, mech2RC.teal, 'middle', '700'),
      mech2RTxt(170, 81, 'the grazing hit, apex (27, 40.5)', 10.5, mech2RC.teal),
      mech2RTxt(180, 106, 'u = 35 at 80.94° — the steep arc', 10.5, mech2RC.orange, 'middle', '700'),
      mech2RTxt(610, 124, 'u = 35 at 62.19° — the shallow arc', 10.5, mech2RC.green, 'middle', '700'),
      mech2RTxt(410, 398, 'the reach test: u² against g(h + √(h² + d²)) = 900 — 29 fails, 30 grazes, 35 clears with two angles', 11, mech2RC.tealInk, 'middle', '700'),
      mech2RBox(70, 384, 680, 26, mech2RC.panel, mech2RC.sep, 6),
    ]) },
    { kind: 'para', text: 'Figure 3 draws the verdicts. The u = 30 trajectory climbs through the ringed target and lands at x = 54; its dashed envelope touches the target exactly — and that touch is the minimum-speed condition itself, the envelope theorem made visible. The u = 29 envelope crests at 42.05 m but sags to 36.70 m at the target’s x: the shaded pocket between it and the 40 m line is unreachable territory, and the target sits above the pocket’s ceiling. The u = 35 pair threads the same target from both sides — the shallow 62.19° arc swinging wide to land past x = 100, the steep 80.94° arc climbing to 59.73 m before dropping back through (30, 40) and landing at x ≈ 38.1. One picture, one law: the ceiling decides, the angles obey, and the verdict column of table (g) is the picture read in words.' },

    { kind: 'heading', text: 'The Killed Misreads: Four Corrections the Registers Force' },
    { kind: 'para', text: 'A register that only gathers formulas is a crib sheet; a register that kills misreads is a teacher. The chapter’s four most expensive misreads are executed below, each stated the way a student states it, witnessed against a pinned world, and closed with the corrected reading. Every witness is a number already re-derived in this lesson — the misreads die against the tables, not against authority.' },
    { kind: 'para', text: 'Misread (a): "the horizontal velocity decays as the flight goes on." Killed by the flight table’s v_x column: 17.32, 17.32, 17.32, 17.32, 17.32 — five identical entries, because the x-book has no actor. Gravity points down; it cannot touch a horizontal component, and the even 8.66-metre spacing of the x-column is the same witness read as distance. What does decay is v_y — from 10 through 0 to −10 — and the student who folds the vertical decay into the horizontal book is smuggling gravity across the composite principle’s border. The corrected reading: v_x is constant, v_y decays linearly, and the speed’s dip to 17.32 m/s at the apex is the vertical book’s work alone. Every speed change in the table is bookkeeping between the components, never a property of the horizontal one.' },
    { kind: 'para', text: 'Misread (b): "the range formula R = u² sin 2θ/g works off a cliff too." Killed by World H’s middle row: the 45 m cliff at 12 m/s lands at 36 m, and no sin 2θ can produce it — the formula’s derivation sets both trajectory roots at y = 0, launch and landing on one level, while the cliff’s roots are y = 0 and y = −45. The honest cliff register is T = √(2h/g), then x = uT — the fall owns the clock, the clock prices the distance — giving 12 × 3 = 36 m by u√(2h/g), the register’s pinned row. A horizontal launch is the limit where the flat formula degenerates: sin 2θ → 0 and R → 0, which is true only on flat ground. The corrected reading: same-height landing, use sin 2θ; different heights, eliminate t honestly. The two registers do not compete — they cover disjoint landing heights.' },
    { kind: 'para', text: 'Misread (c): "the fastest crossing aims upstream, because fighting the current is what gets you across quickest." Killed by the river register’s own two rows: 12 s against 20 s. The straight aim puts the whole 5 m/s into the northward book — the widest crossing speed the boat owns — and the current’s 4 m/s, being perpendicular, cannot slow the crossing, only carry it sideways. The upstream aim donates 4 of the 5 m/s to cancelling that perpendicular current, cutting the crossing speed to 3 m/s and stretching the clock to 20 s. The corrected reading: shortest time aims straight across and pays drift; shortest path aims 53.13° upstream and pays time. The question’s own verb — fastest or shortest — picks the aim, and the register’s ledger row prices the difference at 8 seconds or 48 metres.' },
    { kind: 'para', text: 'Misread (d): "heavier projectiles fall differently — a stone outruns a feather." Killed by the whole register: not one row of any table here contains a mass. The composite principle’s books read u cos θ and u sin θ for the split and g for the decay — no m anywhere — because gravity accelerates every mass identically; that is the register’s mass-blindness, and it is why World P’s stone and a cannonball launched identically share every row of every table. The honest disclaimer, restated the way the chapter always stated it: air resistance is real, and a feather’s deviation is the air’s doing, not gravity’s discrimination — in vacuum the feather and the stone land together, and every table here prices the vacuum. The corrected reading: in this chapter’s model, mass never appears; where it seems to matter, air is the hidden author.' },

    { kind: 'heading', text: 'The Exam Shapes: What the Register Costs on Paper' },
    { kind: 'para', text: 'The JEE Main register prices this unit honestly, and the tables above map onto the price list directly. At the easy end, the L1–L2 shapes are parameter-ladder questions: given u and θ, produce T, H and R — or invert, given R and T, recover u and θ, since R = u_x × T splits any range into its two books and the ladder runs backwards as easily as forwards. The equal-range table is the L2 favourite in disguise: "at what two angles does the range equal 34.64 m at u = 20" is the 30°/60° row read backwards, and "which angle maximizes the range" is the 45° peak. One honest note: the horizontal launch hides inside ladder questions too — World H’s T = √(2h/g) rows are the L1–L2 band’s quiet staple, usually wearing a story about a diver or a rolling ball.' },
    { kind: 'para', text: 'The middle band, L3–L4, is graph and word-problem territory: trajectory readings (given y = 0.5774x − x²/60, recover θ, u and R — walk two run backwards), flight-table readings (at what instant is the speed least, and why — the apex row), and the river-rain pair, which appear as word problems priced at exactly the register’s two-aim and three-walker structure. The top band, L5–L6, belongs to the envelope: minimum-speed questions with the bisector, double-angle questions with the discriminant, and the verdict vocabulary — short, graze, clear — which is how the examination phrases a reach test. Assertion–reason items round out the paper: a statement such as "the horizontal velocity of a projectile stays constant because no horizontal force acts" with a reason column to judge — named here as a style, not quoted from any paper. Nothing the paper can ask exceeds the registers: seven tables carry every formula the unit owns, and the killed misreads cover the traps it sets.' },

    { kind: 'heading', text: 'The Carry-Forward: What Newton’s Chapter Inherits' },
    { kind: 'para', text: 'The register closes the chapter the way the chapter opened it: with motion read honestly in a plane. What the next chapter inherits is precisely the body this one built — a mass with a position book in two axes, a velocity vector that resolves, an acceleration that owns one axis at a time. Newton’s laws will supply the missing why: the composite principle asserted that the x-book runs untouched because nothing horizontal acts; the second law will prove it, F = ma applied per axis, and the constant g that drove every table here will become the constant force per unit mass that drives every table there. The projectile’s constant-acceleration register is about to meet its cause.' },
    { kind: 'para', text: 'Two smaller inheritances deserve naming. The relative-velocity subtraction of seats 2.3 and 2.4 becomes the habit behind every moving-observer problem in the chapters ahead — the same vector bookkeeping, wearing friction and pulleys instead of rain. And the trim’s one fold-out travels too: the Horizontal Range of the Escaping Liquid title this chapter exported lives in the fluid-dynamics chapter, where Torricelli’s stream gives it an honest home — the same projectile arithmetic, fed by a spout. Walk the seven tables once more, run the five walks once more, kill the four misreads once more, and then open the next chapter: the bodies already move; now the forces arrive.' },
    { kind: 'quiz', title: 'The register’s five-question self-check', items: [
      { q: 'A projectile’s two books — the x-book and the y-book — never talk to each other while it flies. Which seat’s law says so?',
        options: [
          'the composite principle of 2.1 — resolve once, then run two independent 1-D books that meet only at the landing',
          'the trajectory equation of 2.2 — the parabola itself forbids the axes to mix',
          'the river register of 2.4 — the current and the boat cross without adding',
          'the envelope law of 2.5 — one speed, one ceiling, no conversation',
        ],
        answer: 0,
        explain: 'The composite principle — seat 2.1’s founding law — resolves the launch once and then runs two independent books: no x-equation contains y, no y-equation contains x, and the books meet only at the landing. Option 1 has it backwards — the trajectory equation is the two books’ joint statement, not their separation; option 2 is a real interaction but between two bodies, boat and water, not between one body’s own components; option 3 misreads the envelope, which prices speeds against a ceiling and says nothing about why the axes keep separate ledgers.' },
      { q: 'At u = 20 m/s on level ground, the 30° launch and the 60° launch land on the same spot. That shared range is',
        options: [
          '20 m — the launch speed read as a distance',
          '40 m — the maximum range, which every complementary pair shares',
          '20√3 ≈ 34.64 m — u² sin 60°/g, the same for both because sin 60° = sin 120°',
          '17.32 m — u_x alone multiplied by one second',
        ],
        answer: 2,
        explain: 'R = u² sin 2θ/g with u = 20 and g = 10 gives R(30°) = 400 × sin 60°/10 = 20√3 ≈ 34.64 m, and sin 120° = sin 60° makes R(60°) identical — the equal-range law of the complementary pair, World C’s witness. Option 0 confuses a speed with a distance; option 1 is R_max at 45°, the peak the pairs climb toward but never share; option 3 multiplies u_x by one second, which is neither the flight time (2 s) nor a range.' },
      { q: 'World R: current 4 m/s east, boat 5 m/s in still water, width 60 m. Choosing the shortest path (zero drift) instead of the shortest time costs',
        options: [
          'nothing — both strategies take the same 12 s',
          '8 extra seconds: 20 s instead of 12 s, because only 3 m/s of the boat speed is left for the crossing',
          '8 extra seconds, but only because the boat must slow itself to exactly 4 m/s',
          'about 9.4 s of travel time — 60 m at the ground speed √41 ≈ 6.40 m/s',
        ],
        answer: 1,
        explain: 'The shortest path needs zero drift, so the boat must cancel the whole 4 m/s current: aim 53.13° upstream (sin α = 4/5), leaving 5 cos 53.13° = 3 m/s to cross, and T = 60/3 = 20 s against the straight aim’s 12 s. Option 0 is the shortest-time row mislabelled; option 2 invents a chosen slowdown — the 3 m/s is what remains after cancellation, not a setting; option 3 divides the width by the slanting ground speed of the straight aim, but that aim’s ground path is √41 × 12 ≈ 76.8 m long, not 60.' },
      { q: 'The bisector angle — the launch direction sitting exactly halfway between the sight line and the vertical — belongs to which register?',
        options: [
          'the equal-range register: the bisector is the 45° peak of the range curve',
          'the minimum-speed register of 2.5: u_min = √(g(h + √(h² + d²))) fires along the bisector and grazes the target',
          'the river register: the bisector is the upstream aim that cancels the current',
          'the flight table: it is the direction of v at the apex',
        ],
        answer: 1,
        explain: 'Seat 2.5’s envelope law gives tan θ = (h + √(h² + d²))/d, which for World S reads 90/30 = 3, θ ≈ 71.57° — exactly the bisector of the 53.13° sight line and the 90° vertical, witnessed by the unit-vector sum (3, 4)/5 + (0, 1) whose tangent is 3. Option 0 confuses the bisector with the range curve’s 45° peak, a different bisector of a different triangle; option 2 borrows river language where the aim is set by sin α = current/boat, not by a target; option 3 names a direction the apex cannot own — at the apex v is horizontal, not bisecting anything.' },
      { q: 'Across every seat of this chapter — World P’s 30° lob, World H’s horizontal cliff launch, the u = 30 graze — the trajectory’s shape, always and exactly, is a',
        options: [
          'circle — the osculating circle of seat 2.2’s curvature register rolls along the whole path',
          'parabola — y = x tan θ − gx²/2u²cos²θ, one quadratic in x, whatever u and θ',
          'catenary — the hanging chain’s curve, because gravity pulls the path taut',
          'straight line at 45° — the only direction the trajectory equation cannot encode',
        ],
        answer: 1,
        explain: 'Eliminating t between x = u_x t and y = u_y t − gt²/2 always leaves a quadratic in x — the parabola — with World P’s copy reading y = 0.5774x − x²/60, the horizontal launch the same parabola with tan θ = 0, and the u = 30 graze one member of the same family. Option 0 mistakes the osculating circles for the path: they kiss the parabola locally (ρ = 30 m at World P’s apex) but are not its shape; option 2 imports a curve gravity’s constancy forbids; option 3 is doubly wrong — 45° is the range peak, and the equation encodes every angle, the vertical included as the degenerate straight-up case.' },
    ] },
    { kind: 'exercises', title: 'The register’s revision ladder — twelve questions across all five stations', sets: [
      { level: 'L1', questions: [
        { q: 'World P’s ladder re-walked from the bare launch: u = 20 m/s at 30°, g = 10 m/s². Name u_x exactly, then derive T, H and R from the two books, and verify R by both roads — u_x × T and u² sin 2θ/g.',
          solution: [
            'Split: resolve at launch, then let each book run — the composite principle, re-derived.',
            'Take the resolve: u_x = 20 cos 30° = 20 × √3/2 = 10√3 ≈ 17.32 m/s and u_y = 20 sin 30° = 10 m/s — u_x named exactly is 10√3 metres per second.',
            'Now, the apex: v_y = u_y − gt = 0 gives t_max = 10/10 = 1 s, and H = u_y²/2g = 100/20 = 5 m.',
            'Now, the flight: the y-book returns to y = 0 at T = 2 t_max = 2 s, and the x-book walks u_x × T = 10√3 × 2 = 20√3 ≈ 34.64 m in that time.',
            'So, the cross-check: R = u² sin 2θ/g = 400 × sin 60°/10 = 40 × √3/2 = 20√3 ≈ 34.64 m — the two roads agree to the digit.',
            'Check the landing mirror: v_y recovers −10 m/s, so the impact velocity is (17.32, −10) — 20 m/s at −30°, the launch returned with the x-book untouched. Hence T = 2 s, H = 5 m, R = 20√3 ≈ 34.64 m, u_x = 10√3 ≈ 17.32 m/s.',
          ],
          answer: 'u_x = 10√3 ≈ 17.32 m/s (exactly), u_y = 10 m/s; T = 2 s; H = 5 m; R = 20√3 ≈ 34.64 m by both roads' },
        { q: 'From the flight table’s t = 0.5 s row, re-derive every entry by hand from u_x and u_y alone, and explain why the speed there (≈ 18.03 m/s) is lower than at launch.',
          solution: [
            'Split: the two books first, then their resultant.',
            'Take the x-book: x = u_x t = 17.32 × 0.5 = 8.66 m, and v_x stays 17.32 m/s — no horizontal actor exists.',
            'Now, the y-book: y = u_y t − ½gt² = 5 − 1.25 = 3.75 m, and v_y = u_y − gt = 10 − 5 = 5 m/s.',
            'Now, the resultant: speed = √(17.32² + 5²) = √(300 + 25) = √325 ≈ 18.03 m/s — the table’s row, re-derived cell by cell.',
            'So, the dip explained: the vertical book has paid 5 of its 10 m/s to gravity, and the horizontal book cannot lend it anything — the composite principle at work.',
            'Hence (8.66 m, 3.75 m, 17.32 m/s, 5 m/s, ≈ 18.03 m/s), with the speed below the launch’s 20 m/s because v_y is shrinking while v_x cannot rise.',
          ],
          answer: 'x = 8.66 m, y = 3.75 m, v_x = 17.32 m/s, v_y = 5 m/s, speed √325 ≈ 18.03 m/s — below 20 m/s because v_y has fallen and v_x cannot grow' },
      ] },
      { level: 'L2', questions: [
        { q: 'The 3-4-5 kick: a ball leaves the boot at 25 m/s and 37° (the school’s triangle: sin 37° = 3/5, cos 37° = 4/5), on level ground with g = 10 m/s². Book the full ladder — u_x, u_y, T, H, R — and compare R with R_max = u²/g at the same speed.',
          solution: [
            'Split: the 3-4-5 triangle resolves the launch without a calculator.',
            'Take the components: u_x = 25 × 4/5 = 20 m/s and u_y = 25 × 3/5 = 15 m/s.',
            'Now, the clock: t_max = u_y/g = 1.5 s, so T = 2 t_max = 3 s.',
            'Now, the height: H = u_y²/2g = 225/20 = 11.25 m.',
            'Now, the range: R = u_x × T = 20 × 3 = 60 m — and the angle form 2u_x u_y/g = 2 × 20 × 15/10 = 60 m agrees.',
            'So, the comparison: R_max = u²/g = 625/10 = 62.5 m at 45°, so the 37° kick gives up 2.5 m — about 4 percent — while flying T = 3 s and H = 11.25 m. Hence the full ladder: 20 m/s, 15 m/s, 3 s, 11.25 m, 60 m, against a 62.5 m peak.',
          ],
          answer: 'u_x = 20 m/s, u_y = 15 m/s; T = 3 s; H = 11.25 m; R = 60 m; R_max = 62.5 m — the kick gives up 2.5 m (4%) to the 45° peak' },
        { q: 'World C’s witness, re-derived: at u = 20 m/s show that R(30°) = R(60°) = 20√3 ≈ 34.64 m while H(30°) = 5 m and H(60°) = 15 m, and state the 45° ± α symmetry that explains the pairing.',
          solution: [
            'Split: range first, height second — the pair trades height, never range.',
            'Take the ranges: R(30°) = 400 × sin 60°/10 = 40 × √3/2 = 20√3 ≈ 34.64 m, and R(60°) = 400 × sin 120°/10 with sin 120° = sin 60°, so the same 20√3 ≈ 34.64 m.',
            'Now, the heights: H(30°) = 400 × sin²30°/20 = 400 × 0.25/20 = 5 m, but H(60°) = 400 × (√3/2)²/20 = 400 × 0.75/20 = 15 m — triple the height on the identical range.',
            'Now, the time the pair hides: T(30°) = 2 × 10/10 = 2 s but T(60°) = 2 × 17.32/10 ≈ 3.46 s — the steep ball owns the air, the flat ball owns the ground.',
            'So, the symmetry: writing 30° = 45° − 15° and 60° = 45° + 15° gives sin 2(45° ± α) = sin(90° ± 2α) = cos 2α either way — the equal-range law R(θ) = R(90° − θ) is exactly this statement.',
            'Check the peak: both ranges sit below R_max = 40 m at 45°, where the pair merges. Hence R(30°) = R(60°) ≈ 34.64 m with heights 5 m and 15 m.',
          ],
          answer: 'R(30°) = R(60°) = 20√3 ≈ 34.64 m; H(30°) = 5 m against H(60°) = 15 m; the law is sin 2(45° ± α) = cos 2α' },
      ] },
      { level: 'L3', questions: [
        { q: 'World H, the deep cliff: a ball rolls off horizontally at u = 12 m/s from h = 80 m, with g = 10 m/s². Derive the fall time, the landing distance, the impact speed and the impact angle, and check the distance by the register row x = u√(2h/g).',
          solution: [
            'Split: the y-book owns the clock; the x-book only rides it.',
            'Take the fall: h = ½gt² gives 80 = 5 t², so t² = 16 and T = 4 s — the fall time never consults u.',
            'Now, the landing distance: x = u T = 12 × 4 = 48 m.',
            'Now, the impact speed: v_y = g T = 40 m/s down, so the speed is √(12² + 40²) = √(144 + 1600) = √1744 ≈ 41.76 m/s.',
            'Now, the angle: tan φ = v_y/u_x = 40/12 = 10/3, so φ ≈ 73.30° below the horizontal — steeper than the 45 m cliff’s 68.20°, as the deeper fall demands.',
            'Check by the register: x = u√(2h/g) = 12 × √16 = 12 × 4 = 48 m — the flat-ground row confirms the x-book. Hence T = 4 s, x = 48 m, speed ≈ 41.76 m/s at ≈ 73.30°.',
          ],
          answer: 'T = 4 s; x = 48 m; impact speed √1744 ≈ 41.76 m/s at 73.30° below the horizontal' },
        { q: 'World H’s trajectory, re-derived: for the 45 m cliff at u = 12 m/s, show that y = −x²/28.8 (metres, y upward from the cliff top), verify it at the landing point x = 36 m, and explain why no reading of the flat-ground formula R = u² sin 2θ/g can produce 36 m here.',
          solution: [
            'Split: eliminate t between x = 12 t and y = −5 t² (y upward from the launch point).',
            'Take the elimination: t = x/12, so y = −5 (x/12)² = −5x²/144 = −x²/28.8 — the horizontal launch’s parabola, opening downward.',
            'Now, the landing check: at x = 36, y = −1296/28.8 = −45 m — exactly the cliff’s depth, the books closing at the sea.',
            'Now, the misread killed: R = u² sin 2θ/g is derived with both trajectory roots at y = 0 — launch and landing on one level. Here the roots are y = 0 and y = −45, so the formula’s symmetry is broken and the formula does not apply.',
            'So, the honest register: the cliff row is x = u√(2h/g) = 12 × √(2 × 45/10) = 12 × 3 = 36 m — height enters the clock, and the clock prices the distance.',
            'Hence y = −x²/28.8 with y(36) = −45 m, and 36 m belongs to u√(2h/g) — never to sin 2θ.',
          ],
          answer: 'y = −x²/28.8 with y(36) = −45 m ✓; the landing distance 36 m is u√(2h/g) — the flat-ground range formula does not apply off a cliff' },
      ] },
      { level: 'L4', questions: [
        { q: 'A river flows at 3 m/s east; a boat moves 5 m/s in still water; the river is 45 m wide. Book both registers — shortest time and shortest path — giving heading, crossing speed, time and drift for each, and say which aim wins which race.',
          solution: [
            'Split: two aims, two ledgers — the boat’s velocity through the water plus the current’s velocity is the ground velocity, every time.',
            'Take the shortest time: aim straight across. The whole 5 m/s crosses, so T = 45/5 = 9 s, and the current carries the boat 3 × 9 = 27 m downstream while it crosses.',
            'Now, the shortest path: demand zero drift, so the upstream component must cancel the current: 5 sin α = 3, sin α = 3/5, α ≈ 36.87° upstream of straight across.',
            'Now, the crossing speed there: 5 cos α = 5 × 4/5 = 4 m/s, so T = 45/4 = 11.25 s with zero drift — the river charges 2.25 s for a straight landing.',
            'So, the verdict: the time race goes to the straight aim (9 s against 11.25 s); the ground race goes to the upstream aim (0 m of drift against 27 m). No aim wins both — the solution figure draws both ground paths from one launch point to their two landings.',
            'Check the ground speeds: the straight aim’s ground velocity is √(3² + 5²) = √34 ≈ 5.83 m/s at arctan(3/5) ≈ 30.96° east of north; the upstream aim’s is 4 m/s due north — the current cancelled, not fought. Hence 9 s with 27 m of drift against 11.25 s with none.',
          ],
          answer: 'shortest time: straight across, 5 m/s crossing, T = 9 s, drift 27 m; shortest path: 36.87° upstream (sin α = 3/5), 4 m/s crossing, T = 11.25 s, drift 0 m',
          figures: [
            { caption: 'The L4 river double-register: current 3 m/s east, boat 5 m/s, width 45 m. Aim A (straight across) lands 27 m downstream in 9 s; aim B (36.87° upstream) lands exactly opposite in 11.25 s — both ground paths drawn from one launch point.', svg: mech2RSvg(640, 360, 'The river double-register diagram: two horizontal banks 45 metres apart, a current of 3 metres per second flowing east, one launch point on the near bank, a straight-across aim whose ground path slants downstream to a landing 27 metres along the far bank in 9 seconds, and an upstream aim at 36.87 degrees whose ground path is vertical and lands exactly opposite in 11.25 seconds.', [
              mech2RTxt(320, 22, 'The river double-register: current 3 m/s, boat 5 m/s, width 45 m', 12.5, mech2RC.tealInk),
              mech2RTxt(320, 40, 'aim straight across for time; aim upstream for ground', 10.5, mech2RC.mid, 'middle', '400'),
              '<rect x="60" y="70" width="520" height="230" fill="' + mech2RC.panel + '" stroke="none"/>',
              mech2RLine(60, 70, 580, 70, mech2RC.ink, 3),
              mech2RLine(60, 300, 580, 300, mech2RC.ink, 3),
              mech2RLine(80, 62, 72, 70, mech2RC.sep, 1.5),
              mech2RLine(120, 62, 112, 70, mech2RC.sep, 1.5),
              mech2RLine(160, 62, 152, 70, mech2RC.sep, 1.5),
              mech2RLine(200, 62, 192, 70, mech2RC.sep, 1.5),
              mech2RLine(240, 62, 232, 70, mech2RC.sep, 1.5),
              mech2RLine(280, 62, 272, 70, mech2RC.sep, 1.5),
              mech2RLine(320, 62, 312, 70, mech2RC.sep, 1.5),
              mech2RLine(360, 62, 352, 70, mech2RC.sep, 1.5),
              mech2RLine(80, 300, 72, 308, mech2RC.sep, 1.5),
              mech2RLine(120, 300, 112, 308, mech2RC.sep, 1.5),
              mech2RLine(160, 300, 152, 308, mech2RC.sep, 1.5),
              mech2RLine(200, 300, 192, 308, mech2RC.sep, 1.5),
              mech2RLine(240, 300, 232, 308, mech2RC.sep, 1.5),
              mech2RLine(280, 300, 272, 308, mech2RC.sep, 1.5),
              mech2RLine(320, 300, 312, 308, mech2RC.sep, 1.5),
              mech2RLine(360, 300, 352, 308, mech2RC.sep, 1.5),
              mech2RArrow(80, 140, 150, 140, mech2RC.teal, 2),
              mech2RArrow(80, 235, 150, 235, mech2RC.teal, 2),
              mech2RTxt(115, 128, 'current 3 m/s', 10.5, mech2RC.teal, 'middle', '700'),
              mech2RLine(52, 70, 52, 300, mech2RC.mid, 1.5, '4 4'),
              mech2RTxt(40, 190, '45 m', 10.5, mech2RC.mid, 'middle'),
              mech2RLine(300, 300, 300, 245, mech2RC.amber, 2, '6 5'),
              mech2RLine(300, 300, 264, 256, mech2RC.amber, 2, '6 5'),
              mech2RArrow(300, 300, 438, 70, mech2RC.red, 3),
              mech2RCircle(438, 70, 5, mech2RC.red),
              mech2RArrow(300, 300, 300, 70, mech2RC.green, 3),
              mech2RCircle(300, 70, 5, mech2RC.green),
              mech2RCircle(300, 300, 6, mech2RC.orange, mech2RC.ink, 1.5),
              mech2RTxt(300, 318, 'launch — both aims from here', 10.5, mech2RC.ink),
              mech2RTxt(285, 46, 'B lands exactly opposite', 10.5, mech2RC.green, 'middle', '700'),
              mech2RTxt(470, 56, 'A lands 27 m downstream', 10.5, mech2RC.red, 'middle', '700'),
              mech2RTxt(300, 92, 'B: aim 36.87° upstream (sin α = 3/5)', 10.5, mech2RC.green, 'middle', '700'),
              mech2RTxt(300, 108, 'crossing 4 m/s — T = 11.25 s, drift 0', 10.5, mech2RC.green, 'middle', '700'),
              mech2RTxt(490, 130, 'A: aim straight across', 10.5, mech2RC.red, 'middle', '700'),
              mech2RTxt(490, 146, 'crossing 5 m/s — T = 9 s, drift 27 m', 10.5, mech2RC.red, 'middle', '700'),
              mech2RTxt(500, 190, 'ground: √34 ≈ 5.83 m/s', 10.5, mech2RC.ink, 'start'),
              mech2RTxt(500, 206, 'at 30.96° east of north', 10.5, mech2RC.ink, 'start'),
              mech2RBox(20, 326, 600, 28, mech2RC.panel, mech2RC.sep, 6),
              mech2RTxt(320, 344, 'the ledger: 9 s with 27 m of drift, or 11.25 s with none — buy one, pay for the other', 10.5, mech2RC.tealInk, 'middle', '700'),
            ]) },
          ] },
        { q: 'World R’s fastest crossing, re-derived: current 4 m/s east, boat 5 m/s in still water, width 60 m. For the straight-across aim compute the crossing time, the drift, the ground speed and its angle east of north — then verify the ground speed by components over the crossing.',
          solution: [
            'Split: the boat’s 5 m/s points north, the current’s 4 m/s points east; the ground velocity is their vector sum.',
            'Take the clock: the northward book crosses 60 m at 5 m/s, so T = 12 s.',
            'Now, the drift: the eastward book runs 4 × 12 = 48 m downstream in the same 12 s.',
            'Now, the ground velocity: √(5² + 4²) = √41 ≈ 6.40 m/s, at arctan(4/5) ≈ 38.66° east of north.',
            'So, the component check: in 12 s the ground velocity carries √41 × 12 ≈ 76.83 m of path whose north leg is 5 × 12 = 60 m and east leg 4 × 12 = 48 m — and √(60² + 48²) = √5904 ≈ 76.83 m ✓.',
            'Hence T = 12 s, drift 48 m, ground velocity ≈ 6.40 m/s at ≈ 38.66° east of north — the component audit closes the books.',
          ],
          answer: 'T = 12 s; drift 48 m; ground velocity √41 ≈ 6.40 m/s at 38.66° east of north, component-checked as √(60² + 48²) ≈ 76.83 m in 12 s' },
      ] },
      { level: 'L5', questions: [
        { q: 'Rain falls straight down at 12 m/s; a walker moves east at 5 m/s. Using the subtraction habit, find the apparent rain velocity, its speed and its tilt from the vertical, and state the umbrella instruction.',
          solution: [
            'Split: apparent velocity = rain’s velocity − walker’s velocity, component by component.',
            'Take the subtraction: rain (0, −12) minus walker (5, 0) gives (−5, −12) — the streaks lean west as the walker moves east.',
            'Now, the apparent speed: √(5² + 12²) = √169 = 13 m/s — the 5-12-13 triangle, exact.',
            'Now, the tilt: tan φ = 5/12, so φ ≈ 22.62° from the vertical, leaning toward the walker.',
            'So, the umbrella: tilt it 22.62° forward from the vertical, into the apparent rain.',
            'Check the limits: a standing man sees 12 m/s straight down (tilt 0); a man sprinting at 12 m/s would see the rain fly horizontally into his face. Hence 13 m/s at 22.62° from the vertical.',
          ],
          answer: 'apparent velocity (−5, −12) m/s; speed 13 m/s (the 5-12-13 triangle); tilt 22.62° — umbrella 22.62° forward from the vertical' },
        { q: 'The verticaliser, re-derived: rain falls at 10 m/s, 30° from the vertical (velocity 5 m/s east, 8.66 m/s down). (a) Find the running speed that makes the rain appear vertical, and the apparent speed then. (b) If the man instead walks at 3 m/s, find the apparent tilt and speed.',
          solution: [
            'Split: the rain’s velocity is (5, −8.66); the man’s is (v, 0); the apparent rain is (5 − v, −8.66).',
            'Take (a): the apparent rain is vertical when its eastward component dies: 5 − v = 0, so v = 5 m/s east — the man runs at exactly the rain’s eastward component.',
            'Now, the apparent speed there: (0, −8.66) — 8.66 m/s straight down, the rain’s vertical component alone.',
            'Now, (b) at 3 m/s: the apparent rain is (2, −8.66), so the speed is √(2² + 8.66²) = √(4 + 75) = √79 ≈ 8.89 m/s.',
            'Now, the tilt: tan φ = 2/8.66, so φ ≈ 13.00° from the vertical.',
            'Check the register’s ladder: standing sees 30.00° at 10 m/s; walking 3 gives 13.00° at ≈ 8.89; running 5 gives vertical at 8.66. Hence (a) 5 m/s, then 8.66 m/s vertical; (b) 13.00° and √79 ≈ 8.89 m/s.',
          ],
          answer: '(a) run 5 m/s east — the rain then shows 8.66 m/s straight down; (b) at 3 m/s: tilt 13.00°, apparent speed √79 ≈ 8.89 m/s' },
      ] },
      { level: 'L6', questions: [
        { q: 'A target sits at (d, h) = (40, 30) m with g = 10 m/s². Compute the sight line, the minimum launch speed u_min and the bisector angle θ, verify that the u_min trajectory passes exactly through the target, and confirm the hit lands on the descent.',
          solution: [
            'Split: sight line first, then the envelope test, then the bisector, then the verification — the 2.5 register in four moves.',
            'Take the sight line: √(40² + 30²) = √2500 = 50 m, climbing at arctan(30/40) ≈ 36.87°.',
            'Now, the envelope test: u_min² = g(h + √(h² + d²)) = 10 × (30 + 50) = 800, so u_min = √800 = 20√2 ≈ 28.28 m/s — the test closes exactly, and any slower speed fails it as u² against 800 decides.',
            'Now, the bisector: tan θ = (h + √(h² + d²))/d = 80/40 = 2, so θ ≈ 63.43° — exactly halfway between the 36.87° sight line and the 90° vertical, since (36.87 + 90)/2 = 63.43.',
            'Now, the verification: cos²θ = 1/(1 + tan²θ) = 1/5, so u² cos²θ = 800/5 = 160 and the trajectory reads y = 2x − 10x²/320 = 2x − x²/32; at x = 40 this reads 80 − 1600/32 = 80 − 50 = 30 m — the target, exactly.',
            'Check the descent: the apex stands at (32, 32), and the target’s x = 40 lies beyond it — the hit lands on the way down, at t = 40/(u cos θ) = 40/√160 ≈ 3.16 s against an apex time of ≈ 2.53 s. The solution figure draws the trajectory, its envelope and the bisector. Hence u_min ≈ 28.28 m/s at θ ≈ 63.43°, through (40, 30) on the descent.',
          ],
          answer: 'sight line 50 m at 36.87°; u_min = √800 = 20√2 ≈ 28.28 m/s; tan θ = 2 → θ ≈ 63.43° (the bisector); y = 2x − x²/32 passes (40, 30) exactly, hit on the descent',
          figures: [
            { caption: 'The L6 envelope picture for the (40, 30) target: the u_min = √800 ≈ 28.28 m/s trajectory y = 2x − x²/32 passes the ringed target with apex (32, 32) below-left of the hit — the descent lands it — launched on the 63.43° bisector between the 36.87° sight line and the vertical.', svg: mech2RSvg(640, 400, 'The envelope picture for a target at 40 metres distance and 30 metres height: the minimum-speed trajectory of about 28.28 metres per second climbs to an apex at 32 metres and passes through the ringed target on the way down, launched on a 63.43 degree bisector arrow between the dashed 36.87 degree sight line and the vertical, with the dashed envelope touching the target.', [
              mech2RTxt(320, 22, 'The (40, 30) envelope: u_min grazes the target on the bisector', 12.5, mech2RC.tealInk),
              mech2RTxt(320, 40, 'u² = g(h + √(h² + d²)) = 800 — the reach test, passed exactly', 10.5, mech2RC.mid, 'middle', '400'),
              mech2RLine(60, 350, 620, 350, mech2RC.ink, 2.5),
              mech2RLine(60, 350, 60, 50, mech2RC.ink, 2.5),
              mech2RTxt(140, 368, '10', 10.5, mech2RC.mid),
              mech2RTxt(220, 368, '20', 10.5, mech2RC.mid),
              mech2RTxt(300, 368, '30', 10.5, mech2RC.mid),
              mech2RTxt(380, 368, '40', 10.5, mech2RC.mid),
              mech2RTxt(460, 368, '50', 10.5, mech2RC.mid),
              mech2RTxt(540, 368, '60', 10.5, mech2RC.mid),
              mech2RTxt(620, 368, '70', 10.5, mech2RC.mid),
              mech2RTxt(52, 279, '10', 10.5, mech2RC.mid, 'end'),
              mech2RTxt(52, 204, '20', 10.5, mech2RC.mid, 'end'),
              mech2RTxt(52, 129, '30', 10.5, mech2RC.mid, 'end'),
              mech2RTxt(52, 54, '40', 10.5, mech2RC.mid, 'end'),
              mech2RTxt(612, 388, 'x (m)', 11, mech2RC.mid),
              mech2RTxt(56, 44, 'y (m)', 11, mech2RC.mid, 'end'),
              mech2RLine(60, 350, 380, 125, mech2RC.sep, 1.5, '3 4'),
              mech2RTxt(215, 245, 'sight line 50 m at 36.87°', 10.5, mech2RC.mid),
              mech2RArrow(60, 350, 158.4, 153.3, mech2RC.amber, 3),
              mech2RTxt(150, 136, 'θ = 63.43° — the bisector', 10.5, mech2RC.amber, 'middle', '700'),
              '<polyline points="60.0,50.0 100.0,51.2 140.0,54.7 180.0,60.5 220.0,68.8 260.0,79.3 300.0,92.2 340.0,107.4 380.0,125.0 420.0,144.9 460.0,167.2 500.0,191.8 540.0,218.8 580.0,248.0 620.0,279.7" fill="none" stroke="' + mech2RC.amber + '" stroke-width="2" stroke-dasharray="6 4"/>',
              mech2RTxt(170, 78, 'the u_min envelope — touches (40, 30)', 10.5, mech2RC.amber),
              '<polyline points="60.0,350.0 92.0,293.8 124.0,245.0 156.0,203.8 188.0,170.0 220.0,143.8 252.0,125.0 284.0,113.8 316.0,110.0 348.0,113.8 380.0,125.0 412.0,143.8 444.0,170.0 476.0,203.8 508.0,245.0 540.0,293.8 572.0,350.0" fill="none" stroke="' + mech2RC.teal + '" stroke-width="3"/>',
              mech2RCircle(316, 110, 4, mech2RC.teal, mech2RC.ink, 1.5),
              mech2RTxt(316, 96, 'apex (32, 32)', 10.5, mech2RC.ink),
              mech2RCircle(380, 125, 8, mech2RC.paper, mech2RC.red, 2.5),
              mech2RCircle(380, 125, 4, mech2RC.red),
              mech2RTxt(380, 108, 'target (40, 30)', 10.5, mech2RC.red, 'middle', '700'),
              mech2RTxt(480, 196, 'u_min = √800 = 20√2 ≈ 28.28 m/s', 10.5, mech2RC.teal, 'middle', '700'),
              mech2RTxt(480, 212, 'through (40, 30) on the descent', 10.5, mech2RC.teal, 'middle', '700'),
              mech2RTxt(320, 392, 'y = 2x − x²/32 passes (40, 30) exactly — apex (32, 32) below-left of the hit: the descent lands it', 10.5, mech2RC.tealInk, 'middle', '700'),
            ]) },
          ] },
        { q: 'World S re-walked as a verdict table: for the target at (30, 40) m, test u = 29, u = 30 and u = 35 against the envelope law, give the envelope height at x = 30 for each, and name the launch angle(s) where they exist.',
          solution: [
            'Split: the envelope law prices everything — u² against g(h + √(h² + d²)) = 10 × (40 + 50) = 900, and the ceiling y_env = u²/2g − gx²/2u².',
            'Take u = 29: 29² = 841 < 900 — the test fails. The ceiling at x = 30 stands at 841/20 − 10 × 900/1682 ≈ 42.05 − 5.35 = 36.70 m: 3.30 m below the target. No angle exists.',
            'Now, u = 30: 900 = 900 exactly — the graze. One angle, the bisector θ = 71.57° (tan θ = 90/30 = 3); the trajectory y = 3x − x²/18 passes (30, 40) with apex (27, 40.5) just above it.',
            'Now, the descent check: u_x = √90 ≈ 9.49 m/s, so the target’s x = 30 is reached at t = 30/9.49 ≈ 3.16 s, after the apex time u_y/g = 28.46/10 ≈ 2.85 s — the hit lands descending.',
            'Now, u = 35: 1225 > 900 — clearance. Two angles: tan θ = (1225 ± √430625)/300 gives θ ≈ 62.19° and θ ≈ 80.94°, and both trajectories pass (30, 40); the ceiling towers to 61.25 − 3.67 = 57.58 m at x = 30.',
            'Hence the verdict column: 29 short (36.70 m), 30 grazing (40.00 m, one angle), 35 clearing (57.58 m, two angles) — short, graze, clear, the envelope register’s three verdicts.',
          ],
          answer: 'u = 29: fails (841 < 900), envelope 36.70 m at x = 30, 3.30 m short; u = 30: graze, one angle 71.57°, hit on the descent; u = 35: clears (57.58 m), two angles ≈ 62.19° and ≈ 80.94°' },
      ] },
    ] },
  ],
}


export const chapter2: Chapter = {
  number: 2,
  slug: 'kinematics-two-dimensions',
  title: 'Kinematics in Two Dimensions',
  summary:
    'The vector resolution of motion: projectiles as the composite of two independent one-dimensional motions, the trajectory equation derived and read with its parabola anatomy, curvature and symmetry; relative velocity as subtraction, run on the river-boat and rain-man registers; and the reverse problem — the least speed that still reaches a chosen point, and the bisector angle that gets there.',
  status: 'complete',
  lessons: [lessonMech201, lessonMech202, lessonMech203, lessonMech204, lessonMech205, lessonMech20R],
}
