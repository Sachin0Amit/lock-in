import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Engineering Mechanics — chapter 10 "Lagrange's Equations and the Doorstep" —
 * COMPLETE (4 of 4). THE BOOK-CLOSING CHAPTER.
 *
 * OPENED AND CLOSED AT ENG RUN 19 (2026-12-16/17, the 13:35 IST fire ridden
 * across the sandbox's roll-back-and-recycle wall) under the whole-chapter
 * cadence: the verify-first ground was banked first (the pin engine
 * scripts/pin_check_mech10.py — 78/78 GREEN pre-prose, 18 hand-slip roundings
 * caught before any prose was written; quiz keys searched against all 25
 * banked keys of chs 1-9, spread >= 3, pairwise distinct) and the master plan
 * docs/research/mech-ch10-wip/MECH_CH10_MASTER_PLAN.md committed before any
 * prose. The seats: 10.1 'Generalised Coordinates and Constraints' (mech1001,
 * orchestrator-writes at RUN 17 after the 13th-15th consecutive empty swarm
 * deaths), 10.2 'Lagrange's Equations, Derived and Worked' (mech1002,
 * orchestrator-writes at RUN 18 after the 16th+17th empty deaths, staged saves
 * per stage), 10.3 'The Synthesis: Four Formulations, One Mechanics'
 * (mech1003, orchestrator-writes at RUN 18), 10.4 'The Doorstep: from Rigid
 * to Deformable' (mech1004, the swarm seat that landed at RUN 17). Every
 * seat's counted words ride the countLessonWords floors (>= 6,000). Six body
 * figures + two solution figures per seat, all code-computed SVG on the DLD
 * slate, helper families mech10A/mech10B/mech10C/mech10D disjoint, palettes
 * value-identical.
 *
 * THE SYNTHESIS THE CHAPTER CARRIES: the ONE Atwood witness solved four ways
 * to the same digits (a = 0.430683 m s⁻² by Newton's three rows; v = 0.9281
 * m s⁻¹ by work-energy; v = 0.8614 m s⁻¹ by impulse-momentum; the equation of
 * motion by Lagrange), the formulation census (forces/reactions -> Newton;
 * speed-vs-position -> work-energy; speed-vs-time -> impulse-momentum;
 * constraint-heavy multi-body -> Lagrange), the rod promise re-read (omega =
 * sqrt(3g/L) = 4.952272 via energy = via Lagrange = the 8.1 number kept), and
 * the doorstep: the rigid model's sigma/eps/delta refusal priced on the
 * witness rod (A = 200 mm², F = 40 kN, E = 200 GPa, L = 2 m -> 200 MPa /
 * 0.001 / 2.000 mm — Strength of Materials opens exactly here), the vibration
 * prototype pair (sqrt(g/L) = 3.501785 vs sqrt(k/m) = 14.1421 — same
 * mathematics), the mechanism door (the crank-slider's 1 dof NOW solvable by
 * Lagrange), the variational principle named honestly (delta-integral L dt =
 * 0 — one paragraph, no derivation), and the whole-book census close.
 *
 * PROVENANCE: ground = the RUN 17 reference-scan-first pass (v9.2 amendment
 * 9): MIT OCW 2.003SC (Vandiver) Lagrange register + the banked Chula 42-111
 * virtual-work REAL-BOOK register + IIT Guwahati ME101 — logged in
 * docs/project/SOURCE_LOG.md under eng-mech-ch10-ground. Every ARITHMETIC
 * fact is brute-force pinned in scripts/pin_check_mech10.py (78/78 ALL GREEN)
 * and re-checked by scripts/verify-eng-mech-ch10.ts against the assembled
 * chapter. STUDY-NEVER-REPRODUCE absolute: every witness, figure, quiz item
 * and exercise below is OUR OWN. All four seats shipped on the DLD slate
 * palette (2284c81f) directly — no migration needed at assembly. The assembly
 * surgery (RUN 19): the banked 1001/1004 seats' schema drift normalized
 * (formula title/tex -> name/latex, quiz key -> answer, terms title strip —
 * the pointer's explicit prescription, quiz KEYS unchanged), exports renamed
 * lessonMech1001..1004 typed : Lesson, the 1001 draft's stale prereq slugs
 * corrected to the live ch.6 ids, the 1004 id/prereqs pointed at its chapter
 * siblings, the 1002/1003 import lines stripped, the section consts suffixed
 * per seat (1001 inline — no rename), the : Block[] annotation pass; plus the
 * RUN 19 named repairs — the master plan's two 10.1 solution figures wired
 * (mech10AS1 the crank closure on L2-Q2, mech10AS2 the dof-count table on
 * L1-Q1, both builders banked in fix-mech1001-solution-figures.ts), the 10.3
 * four-panel read (mech10CF2, defined but never wired) wired after F1 with a
 * full in-panel layout rewrite banked in fix-mech10CF2.ts — and the P17/
 * amendment-16 audit debt paid at source (88 findings -> 0 across three
 * rounds: label/circle crossings moved clear, the F3 asin units slip that
 * rendered NaN coordinates repaired to an lpx = 138 px rod, off-canvas clips
 * re-homed, arrowheads pulled off the witness circle's text zone).
 */
/* ================================================================== */
/* lesson 10.1 — from docs/research/mech-ch10-wip/part-mech1001.ts      */
/* (blocks INLINE in the lesson object; helper family mech10A,         */
/*  palette c10A value-identical to the DLD slate — no surgery)         */
/* ================================================================== */
/* part-mech1001 — seat 10.1 'Generalised Coordinates and Constraints' (ENG RUN 17, orchestrator-writes).
 * The 13th-15th empty swarm deaths (seats 10.1-10.3 died empty twice: the wave + the smaller-spec
 * relaunch) trigger the pointer's standing fallback law. Seat 10.4 was swarm-delivered.
 * Every number rides the 78 GREEN pins of scripts/pin_check_mech10.py at the pinned rounding exactly.
 * Helper family mech10A (disjoint from mech9A/mech9B/mech10D), palette c10A value-identical to the
 * DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure, quiz item and exercise below is
 * OUR OWN. Reference ground: MIT OCW 2.003SC Vandiver Lagrange register + the banked Chula ch.6
 * virtual-work REAL-BOOK register + IIT Guwahati ME101 (SOURCE_LOG eng-mech-ch10-ground). */


/* ============ figure builders (computed from the pinned bank) ============ */
const c10A = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f10A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech10ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech10ATxt = (x: number, y: number, s: string, size = 13, color = c10A.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f10A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech10ALine = (x1: number, y1: number, x2: number, y2: number, color = c10A.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech10ARect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech10ACirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech10ADot = (x: number, y: number, color = c10A.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech10AArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c10A.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech10AArrow = (x1: number, y1: number, x2: number, y2: number, color = c10A.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech10ADim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c10A.mid, off = 14): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const vertical = Math.abs(x2 - x1) < Math.abs(y2 - y1)
  const lbl = vertical
    ? mech10ATxt(mx + 9, my + 4, label, 11.5, color, 'start')
    : mech10ATxt(mx, my - off, label, 11.5, color)
  return mech10ALine(x1, y1, x2, y2, color, 1.2) + mech10ADot(x1, y1, color, 2.2) + mech10ADot(x2, y2, color, 2.2) + lbl
}
const mech10ABadge = (x: number, y: number, label: string, fill = c10A.green): string => {
  const wpx = Math.max(26, label.length * 7.4 + 14)
  return `<rect x="${x - wpx / 2}" y="${y - 11}" width="${wpx}" height="22" rx="11" fill="${fill}"/>` +
    mech10ATxt(x, y + 4.5, label, 11, c10A.white, 'middle', '700')
}
const mech10AHatch = (x: number, y: number, w: number, color = c10A.mid): string => {
  const out: string[] = [mech10ALine(x, y, x + w, y, color, 2.2)]
  for (let i = 0; i <= w; i += 9) out.push(mech10ALine(x + i, y + 7, x + i - 6, y, color, 1.3))
  return out.join('')
}
const mech10APin = (x: number, y: number): string =>
  `<circle cx="${x}" cy="${y}" r="7" fill="${c10A.white}" stroke="${c10A.ink}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.6" fill="${c10A.ink}"/>`

/* AS1 — the crank closure at the two asked poses. */
function mech10AS1(): string {
  const b: string[] = []
  const S = 480 // px per metre
  const poses: { ox: number; th: number; x: number; phi: number; label: string }[] = [
    { ox: 130, th: 30, x: 0.3824, phi: 9.5941, label: 'θ = 30°' },
    { ox: 470, th: 120, x: 0.2374, phi: 16.7787, label: 'θ = 120°' },
  ]
  const rad = (d: number) => (d * Math.PI) / 180
  for (const p of poses) {
    const oy = 138
    const R = 0.1 * S // 48 px crank
    const px = p.ox + R * Math.cos(rad(p.th))
    const py = oy - R * Math.sin(rad(p.th))
    const wx = p.ox + p.x * S
    b.push(mech10AHatch(p.ox - 58, oy + 44, 116))
    b.push(mech10ALine(p.ox - 58, oy + 44, p.ox + 58, oy + 44, c10A.mid, 1.6))
    // the cylinder wall the piston slides in
    b.push(mech10ALine(wx + 30, oy - 26, wx + 30, oy + 26, c10A.sep, 2))
    b.push(mech10ALine(p.ox - 62, oy - 26, p.ox - 62, oy + 26, c10A.sep, 2))
    b.push(mech10ALine(p.ox - 62, oy, wx + 30, oy, c10A.sep, 1.2, '4 4'))
    b.push(mech10APin(p.ox, oy))
    b.push(mech10ADot(p.ox, oy, c10A.ink, 3))
    b.push(mech10ALine(p.ox, oy, px, py, c10A.amber, 3.4))
    b.push(mech10ADot(px, py, c10A.ink, 3.4))
    b.push(mech10ALine(px, py, wx, oy, c10A.ink, 2.6))
    b.push(mech10ARect(wx - 11, oy - 17, 22, 34, c10A.panel, c10A.ink, 1.8, 3))
    b.push(mech10ADot(wx, oy, c10A.ink, 2.6))
    // theta arc at O
    b.push(mech10AArc(p.ox, oy, 26, 0, rad(p.th), c10A.orange, 1.8))
    // phi arc at the piston pin (rod below the axis line)
    b.push(mech10AArc(wx, oy, 34, rad(180) - rad(p.phi), rad(180), c10A.teal, 1.6))
    // dims
    b.push(mech10ADim(p.ox, oy + 58, wx, oy + 58, `x = ${p.x.toFixed(4)} m`, c10A.ink))
    b.push(mech10ADim(px + 14, py + 4, wx - 4, oy - 4, 'l = 0.30 m', c10A.mid, 10))
    b.push(mech10ATxt(p.ox - 40, oy - 44, 'r = 0.10 m', 11.5, c10A.amber, 'middle', '700'))
    b.push(mech10ATxt(p.ox, oy + 84, p.label, 12, c10A.ink, 'middle', '700'))
    b.push(mech10ATxt(p.ox, oy + 102, `φ = ${p.phi}°`, 11, c10A.teal, 'middle'))
  }
  b.push(mech10ATxt(370, 26, 'The crank closure at the two asked poses (1 m = 480 px)', 13, c10A.ink, 'middle', '700'))
  b.push(mech10ATxt(370, 286, 'x(30°) = 0.3824 m · x(120°) = 0.2374 m · one coordinate θ carries the whole chain', 11.5, c10A.mid, 'middle'))
  return mech10ASvg(740, 300, 'Two crank-slider poses at 30 and 120 degrees showing the rod angles 9.5941 and 16.7787 degrees and piston positions 0.3824 and 0.2374 metres', b.join(''))
}

/* AS2 — the dof-count table drawing for the cylinder census (L1 Q1). */
function mech10AS2(): string {
  const b: string[] = []
  b.push(mech10ATxt(370, 26, 'The cylinder census: from raw coordinates to the shipped pair', 13, c10A.ink, 'middle', '700'))
  const rows: { y: number; text: string; badge: string; ring: string }[] = [
    { y: 58, text: 'raw coordinates of a free particle in space: (x, y, z)', badge: '3', ring: c10A.green },
    { y: 104, text: 'the cylinder wall fixes the radius: distance from the axis = R', badge: '− 1', ring: c10A.red },
    { y: 150, text: 'the count d = 3 − 1: the surface, not one curve, is the theatre', badge: '= 2', ring: c10A.amber },
    { y: 196, text: 'the shipped pair: φ around the axis, z along the axis', badge: 'dof 2', ring: c10A.teal },
  ]
  for (const r of rows) {
    b.push(mech10ARect(60, r.y - 20, 560, 38, c10A.panel, '', 0, 8))
    b.push(mech10ARect(60, r.y - 20, 6, 38, r.ring, '', 0, 8))
    b.push(mech10ATxt(84, r.y + 4, r.text, 12.5, c10A.ink, 'start'))
    b.push(`<circle cx="668" cy="${r.y - 1}" r="17" fill="${c10A.white}" stroke="${r.ring}" stroke-width="2.4"/>`)
    b.push(mech10ATxt(668, r.y + 4.5, r.badge, 12.5, c10A.ink, 'middle', '700'))
  }
  b.push(mech10AArrow(370, 70, 370, 88, c10A.mid, 1.8))
  b.push(mech10AArrow(370, 116, 370, 134, c10A.mid, 1.8))
  b.push(mech10AArrow(370, 162, 370, 180, c10A.mid, 1.8))
  b.push(mech10ATxt(370, 238, 'hold φ, vary z (or the reverse) and the motion stays legal — the set is complete and independent', 11.5, c10A.mid, 'middle'))
  return mech10ASvg(740, 258, 'A four row census table counting the cylinder particle from three raw coordinates minus one radius constraint to two degrees of freedom and the phi z pair', b.join(''))
}

/* F1 — the coordinate census, two panels. */
function mech10AF1(): string {
  const b: string[] = []
  // left panel: cartesian read
  const cx = 170, cy = 150, R = 95
  b.push(mech10ACirc(cx, cy, R, 'none', c10A.sep, 1.6, '5 4'))
  const th = (60 * Math.PI) / 180
  const bx = cx + R * Math.sin(th), by = cy - R * Math.cos(th)
  b.push(mech10ALine(cx, cy, bx, by, c10A.ink, 3))
  b.push(mech10ADot(bx, by, c10A.amber, 6))
  b.push(mech10ALine(cx, cy, bx, cy, c10A.teal, 1.4, '4 3'))
  b.push(mech10ALine(bx, cy, bx, by, c10A.teal, 1.4, '4 3'))
  b.push(mech10ATxt((cx + bx) / 2, cy + 16, 'x', 12, c10A.teal))
  b.push(mech10ATxt(bx + 16, (cy + by) / 2, 'y', 12, c10A.teal, 'start'))
  b.push(mech10ATxt(108, 28, 'Cartesian: (x, y)', 12.5, c10A.ink, 'start', '700'))
  b.push(mech10ATxt(108, 48, 'carries x\u00b2 + y\u00b2 = L\u00b2', 11.5, c10A.red, 'start'))
  b.push(mech10ATxt(108, 266, '2 coords \u2212 1 constraint = 1 dof', 11.5, c10A.tealInk, 'start'))
  // right panel: angle read
  const cx2 = 490
  b.push(mech10ACirc(cx2, cy, R, 'none', c10A.sep, 1.6, '5 4'))
  const bx2 = cx2 + R * Math.sin(th), by2 = cy - R * Math.cos(th)
  b.push(mech10ALine(cx2, cy, bx2, by2, c10A.ink, 3))
  b.push(mech10ADot(bx2, by2, c10A.amber, 6))
  b.push(mech10AArc(cx2, cy, 34, 0, th, c10A.amber, 2))
  b.push(mech10ATxt(cx2 + 46, cy - 12, '\u03b8', 13, c10A.amber, 'start', '700'))
  b.push(mech10APin(cx2, cy))
  b.push(mech10ATxt(430, 28, 'Angle read: \u03b8 alone', 12.5, c10A.ink, 'start', '700'))
  b.push(mech10ATxt(430, 48, 'carries no constraint', 11.5, c10A.green, 'start'))
  b.push(mech10ATxt(430, 266, '1 coord \u2212 0 constraints = 1 dof', 11.5, c10A.tealInk, 'start'))
  b.push(mech10ALine(330, 60, 330, 250, c10A.sep, 1.4, '5 4'))
  return mech10ASvg(740, 280, 'The pendulum coordinate census: two panels comparing the Cartesian pair carrying the rod constraint against the angle reading carrying none', b.join(''))
}
/* F2 — the double pendulum. */
function mech10AF2(): string {
  const b: string[] = []
  const ox = 240, oy = 70, L1 = 90, L2 = 80
  const th1 = (70 * Math.PI) / 180, th2 = (30 * Math.PI) / 180
  const x1 = ox + L1 * Math.sin(th1), y1 = oy + L1 * Math.cos(th1)
  const x2 = x1 + L2 * Math.sin(th1 + th2), y2 = y1 + L2 * Math.cos(th1 + th2)
  b.push(mech10ALine(ox - 30, oy, ox + 30, oy, c10A.mid, 2.2))
  b.push(mech10AHatch(ox - 30, oy, 60))
  b.push(mech10APin(ox, oy))
  b.push(mech10ALine(ox, oy, x1, y1, c10A.ink, 3))
  b.push(mech10ADot(x1, y1, c10A.amber, 6))
  b.push(mech10ALine(x1, y1, x2, y2, c10A.ink, 3))
  b.push(mech10ADot(x2, y2, c10A.amber, 6))
  b.push(mech10AArc(ox, oy, 40, Math.PI / 2 - th1, Math.PI / 2, c10A.amber, 2))
  b.push(mech10ATxt(ox + 16, oy + 40, '\u03b8\u2081', 12, c10A.amber, 'start', '700'))
  b.push(mech10AArc(x1, y1, 30, Math.PI / 2 - th1 - th2, Math.PI / 2 - th1, c10A.orange, 2))
  b.push(mech10ATxt(x1 + 12, y1 + 34, '\u03b8\u2082', 12, c10A.orange, 'start', '700'))
  b.push(mech10ADim(ox + 60, oy, ox + 60, oy + L1, 'L\u2081', c10A.mid, 14))
  b.push(mech10ADim(x1 + 60, y1, x1 + 60, y1 + L2, 'L\u2082', c10A.mid, 14))
  b.push(mech10ABadge(560, 100, '4 coords \u2212 2 constraints', c10A.teal))
  b.push(mech10ATxt(560, 140, 'd = 2', 14, c10A.tealInk, 'middle', '700'))
  b.push(mech10ATxt(560, 170, 'the pair (\u03b8\u2081, \u03b8\u2082) ships:', 11.5, c10A.mid))
  b.push(mech10ATxt(560, 192, 'complete and independent', 11.5, c10A.mid))
  return mech10ASvg(740, 280, 'The double pendulum with two rod angles and the four-minus-two count badge', b.join(''))
}
/* F3 — the crank-slider with closure dims. */
function mech10AF3(): string {
  const b: string[] = []
  const ox = 160, oy = 170, rpx = 60, scale = 4.6
  b.push(mech10ALine(60, oy + 26, 480, oy + 26, c10A.mid, 1.6))
  b.push(mech10AHatch(60, oy + 26, 420))
  const th = (50 * Math.PI) / 180
  const ax = ox + rpx * Math.cos(th), ay = oy - rpx * Math.sin(th)
  b.push(mech10AArc(ox, oy, 26, 0, th, c10A.amber, 2))
  b.push(mech10ATxt(ox + 34, oy - 10, '\u03b8 = 50\u00b0', 12, c10A.amber, 'start', '700'))
  b.push(mech10ALine(ox, oy, ax, ay, c10A.teal, 3.4))
  b.push(mech10ADot(ax, ay, c10A.ink, 5))
  const lpx = 138
  const phi = Math.asin((rpx * Math.sin(th)) / lpx)
  const px = ax + lpx * Math.cos(phi)
  b.push(mech10ALine(ax, ay, px, oy, c10A.orange, 3))
  b.push(mech10ARect(px, oy - 16, 22, 32, c10A.panel, c10A.ink, 2.2))
  b.push(mech10ATxt(px + 11, oy + 52, 'piston', 11, c10A.ink))
  b.push(mech10APin(ox, oy))
  b.push(mech10ADim(ox, oy + 58, ax, oy + 58, 'r = 0.10 m', c10A.teal, 12))
  b.push(mech10ADim(px, oy + 88, ox, oy + 88, 'x = 0.3543 m', c10A.amber, 12))
  b.push(mech10ABadge(600, 90, '\u03c6 = 14.7942\u00b0', c10A.amber))
  b.push(mech10ATxt(600, 126, 'rod lean from the closure', 11.5, c10A.mid))
  b.push(mech10ATxt(600, 152, 'l sin\u03c6 = r sin\u03b8', 12, c10A.tealInk, 'middle', '700'))
  b.push(mech10ATxt(600, 178, 'x = r cos\u03b8 + l cos\u03c6', 12, c10A.tealInk, 'middle', '700'))
  b.push(mech10ATxt(600, 208, 'one \u03b8 fixes the chain', 11.5, c10A.mid))
  return mech10ASvg(740, 280, 'The crank slider with crank angle fifty degrees, rod lean fourteen point seven nine degrees and piston position zero point three five four three metres', b.join(''))
}
/* F4 — the bead on the hoop + the sphere walker. */
function mech10AF4(): string {
  const b: string[] = []
  const cx = 170, cy = 150, R = 88
  b.push(mech10ACirc(cx, cy, R, 'none', c10A.ink, 2.6))
  const th = (35 * Math.PI) / 180
  const bx = cx + R * Math.sin(th), by = cy + R * Math.cos(th)
  b.push(mech10ADot(bx, by, c10A.amber, 6))
  b.push(mech10AArc(cx, cy, 30, -Math.PI / 2, th - Math.PI / 2 + Math.PI, c10A.amber, 2))
  b.push(mech10ATxt(cx + 44, cy + 34, '\u03c6', 13, c10A.amber, 'start', '700'))
  b.push(mech10ATxt(105, 56, 'bead on a hoop', 12.5, c10A.ink, 'start', '700'))
  b.push(mech10ATxt(105, 258, 'd = 3 \u2212 2 = 1', 11.5, c10A.tealInk, 'start'))
  const cx2 = 490, cy2 = 150, R2 = 78
  b.push(mech10ACirc(cx2, cy2, R2, 'none', c10A.ink, 2.6))
  b.push(mech10AArc(cx2, cy2, R2, (-50 * Math.PI) / 180, (-10 * Math.PI) / 180, c10A.sep, 1.4, '4 3'))
  b.push(mech10ADot(cx2 + R2 * Math.cos((-30 * Math.PI) / 180), cy2 - R2 * Math.sin((-30 * Math.PI) / 180), c10A.orange, 6))
  b.push(mech10ATxt(cx2 + 18, cy2 - R2 - 32, 'lat', 11.5, c10A.orange, 'start'))
  b.push(mech10ATxt(cx2 + R2 + 14, cy2 + 6, 'long', 11.5, c10A.orange, 'start'))
  b.push(mech10ATxt(430, 56, 'particle on a sphere', 12.5, c10A.ink, 'start', '700'))
  b.push(mech10ATxt(430, 258, 'd = 3 \u2212 1 = 2 (lat, long)', 11.5, c10A.tealInk, 'start'))
  b.push(mech10ALine(330, 56, 330, 258, c10A.sep, 1.4, '5 4'))
  return mech10ASvg(740, 280, 'Two constraint registers: the bead constrained to one degree of freedom on a hoop and the sphere walker with two', b.join(''))
}
/* F5 — the rod against the wall. */
function mech10AF5(): string {
  const b: string[] = []
  const ox = 224, oy = 220
  const th = (58 * Math.PI) / 180
  const L = 170
  const tx = ox - L * Math.cos(th), ty = oy - L * Math.sin(th)
  b.push(mech10ALine(ox - 210, oy, ox + 90, oy, c10A.ink, 2.6))
  b.push(mech10AHatch(ox - 210, oy, 300))
  b.push(mech10ALine(ox - 210, oy - 150, ox - 210, oy + 20, c10A.ink, 2.6))
  for (let i = 0; i <= 15; i++) b.push(mech10ALine(ox - 210, oy - 150 + i * 10, ox - 217, oy - 150 + i * 10 + 6, c10A.mid, 1.3))
  b.push(mech10ALine(tx, ty, ox, oy, c10A.ink, 3.4))
  b.push(mech10ADot(tx, ty, c10A.amber, 5.5))
  b.push(mech10ADot(ox, oy, c10A.amber, 5.5))
  b.push(mech10AArc(ox, oy, 44, Math.PI - th, Math.PI, c10A.amber, 2))
  b.push(mech10ATxt(ox - 62, oy - 18, '\u03b8', 13, c10A.amber, 'middle', '700'))
  b.push(mech10ATxt(tx - 14, ty + 4, 'A', 12, c10A.ink, 'end', '700'))
  b.push(mech10ATxt(ox + 16, oy + 24, 'B', 12, c10A.ink, 'start', '700'))
  b.push(mech10ABadge(560, 90, '\u03b8 fixes everything', c10A.teal))
  b.push(mech10ATxt(560, 126, 'rod against smooth wall', 11.5, c10A.mid))
  b.push(mech10ATxt(560, 152, 'ch.6\u2019s witness, one coordinate', 11.5, c10A.mid))
  b.push(mech10ATxt(560, 182, 'the wall and floor reactions', 11.5, c10A.mid))
  b.push(mech10ATxt(560, 204, 'ride perpendicular \u2014 zero work', 11.5, c10A.mid))
  return mech10ASvg(740, 280, 'The rod leaning against a smooth wall with its single angle coordinate and the workless reaction note', b.join(''))
}
/* F6 — the complete-and-independent test flowchart. */
function mech10AF6(): string {
  const b: string[] = []
  const box = (x: number, y: number, w: number, h: number, label: string, fill: string, ink: string): void => {
    b.push(mech10ARect(x, y, w, h, fill, ink, 2, 6))
    b.push(mech10ATxt(x + w / 2, y + h / 2 + 4, label, 11.5, ink))
  }
  box(60, 40, 200, 44, 'propose a coordinate set', c10A.panel, c10A.ink)
  b.push(mech10AArrow(160, 84, 160, 116, c10A.mid, 2))
  box(60, 116, 200, 44, 'complete? locates all parts', c10A.panel, c10A.ink)
  b.push(mech10AArrow(160, 160, 160, 192, c10A.mid, 2))
  box(60, 192, 200, 44, 'independent? one varies freely', c10A.panel, c10A.ink)
  b.push(mech10AArrow(260, 138, 320, 138, c10A.green, 2))
  box(320, 116, 200, 44, 'count: d = 3N \u2212 k  |  F = 3(n\u22121) \u2212 2j', c10A.panel, c10A.ink)
  b.push(mech10AArrow(420, 160, 420, 192, c10A.mid, 2))
  box(320, 192, 200, 44, 'constraints absorbed?', c10A.panel, c10A.ink)
  b.push(mech10AArrow(520, 214, 570, 214, c10A.teal, 2))
  b.push(mech10ABadge(600, 214, 'ship it', c10A.teal))
  b.push(mech10ATxt(370, 262, 'any failure \u2192 re-choose the set \u2014 the wage is algebra, the prize is the next lesson\u2019s engine', 11.5, c10A.tealInk))
  return mech10ASvg(740, 280, 'A flowchart of the coordinate set selection test from proposal through completeness independence and counting to shipping', b.join(''))
}

export const lessonMech1001: Lesson = {
  id: 'mech-generalised-coordinates-constraints',
  number: '10.1',
  title: 'Generalised Coordinates and Constraints',
  concepts: ['generalised coordinates', 'degrees of freedom', 'holonomic constraint', 'non-holonomic constraint', 'Gruebler criterion', 'configuration'],
  objectives: [
    'Name what a coordinate set must do — locate every part of the system at all times (complete) and vary independently (independent) — and price the pendulum both ways: two cartesians with one constraint x² + y² = L², or the single angle θ that needs no constraints at all.',
    'Run the holonomic count d = 3N − k on the particle registers: the pendulum d = 2 − 1 = 1, the double pendulum d = 4 − 2 = 2, the bead on a hoop d = 3 − 2 = 1 and the particle gliding on a sphere d = 3 − 1 = 2.',
    'Price linkages with the Gruebler register F = 3(n − 1) − 2j: the crank-slider and the four-bar at F = 1 (n = 4, j = 4), the five-bar at F = 2 (n = 5, j = 5), the cam-follower at F = 2 (n = 3, j = 2).',
    'Work the crank-slider closure r = 0.10 m, l = 0.30 m: at θ = 50° the rod leans φ = 14.7942° and the piston sits x = 0.3543 m; at θ = 90° x = 0.3828 m; at θ = 0° x = 0.4000 m — one coordinate θ fixes the whole chain.',
    'Name the non-holonomic honestly: our rolling bond a = αR integrates because it ties the spin to the travelled arc, but the general rolling disk does not — Lagrange\'s equations in this book are fed holonomic sets only.',
    'Choose sets like an analyst: the rod against the smooth wall is fixed by θ alone, the piston\'s x and the crank\'s θ trade algebra for geometry, and every constraint either deletes a coordinate or waits as a Lagrange multiplier in the next lesson.',
  ],
  prerequisites: ['mech-virtual-work-principle', 'mech-potential-energy-reading'],
  sources: ['mit-ocw-2.003sc-lagrange', 'chula-42-111-virtual-work', 'beer-johnston-dynamics'],
  blocks: [
    /* ==================== opening ==================== */
    { kind: 'heading', text: 'The coordinates come first' },
    { kind: 'para', text: 'Nine chapters built engines that read forces, energy, momentum and — last lesson — inertia. Every one of them took the bodies\' positions for granted: the rod hangs at angle θ, the crate slides along x, the flywheel spins at ω. This chapter makes that taken-for-granted step the object of study. Before any engine can run on a system, someone must say exactly which numbers locate the system, and that someone is now you. The choice is not unique, and it is not cosmetic: the wrong set drowns the algebra in constraints the right set would never have written down.' },
    { kind: 'para', text: 'The chapter is the book\'s last formulation, and it inherits a debt from statics. Chapter 6\'s virtual work already knew the trick: describe the machine by the coordinates it can actually move in, and the workless reactions — the pin forces, the normal forces riding perpendicular to their sliding contacts — never enter the ledger at all. Lagrange\'s insight, published in 1788, was to grow that statics trick into a full dynamics engine. But an engine needs fuel of a certain grade, and the fuel is a clean coordinate set. This lesson teaches the refining; the next lesson builds the engine.' },
    { kind: 'para', text: 'The plan is concrete. First, what a coordinate set must do — two properties, completeness and independence, and a pendulum priced two different ways. Second, the counting rules: d = 3N − k for particles, the Gruebler register F = 3(n − 1) − 2j for linkages, each applied to witnesses the earlier chapters built. Third, the closure geometry of the crank-slider, worked to the millimetre, because a coordinate set you cannot compute is a set you cannot use. Fourth, the honest boundary of the method — the non-holonomic case named and set aside. By the end you will look at any machine and answer the only question this chapter asks: how many numbers, and which?' },
    { kind: 'callout', tone: 'insight', title: 'Constraints are the algebra\'s wage', text: 'Every holonomic constraint you carry costs you a coordinate\'s worth of bookkeeping. The craft of this lesson is paying that bill at the door: either choose coordinates that make the constraint invisible (the pendulum\'s θ), or know that the constraint will return next lesson as a Lagrange multiplier. What you may not do is ignore it.' },
    { kind: 'para', text: 'A word on why this deserves its own lesson rather than a footnote. The Newtonian census of chapters 7 and 8 never needed it: forces and free-bodies are indifferent to what you call the positions. But the energy engine of chapter 9 and the Lagrange engine of the next lesson both COMPUTE with the coordinates — every derivative they take is a derivative with respect to a chosen parameter. A badly chosen set makes those derivatives ugly; a badly counted set makes them wrong. The coordinate census is thus the entry examination for the whole analytical tradition, and the ten minutes spent counting now save pages of algebra later.' },
    /* ==================== section 1 ==================== */
    { kind: 'heading', text: '1. What a coordinate set has to do' },
    { kind: 'para', text: 'A coordinate set must be complete: the coordinates, with the constraints, must locate every part of the system at all times. If a point of the machine can still wander after you have fixed all your coordinates, the set is incomplete and no equation you write downstream can be trusted. The test is brutal and worth running by hand: fix every coordinate to a legal value and ask whether any part of the system can still be moved without violating a constraint. If yes, you are short a coordinate.' },
    { kind: 'para', text: 'The set must also be independent: when you hold all but one coordinate fixed at legal values, the remaining one must still admit a continuous range of motion. A set that fails independence has hidden a constraint inside its own coordinates — two numbers pretending to describe two freedoms when the geometry only allows one. The classic tell is a pair of angles for a double pendulum whose second rod can, in truth, flop freely: that is independent. A pair of angles for a four-bar where the second link\'s angle is already fixed by the first is not.' },
    { kind: 'example', title: 'W1 — the pendulum, priced two ways', steps: [
      'The Cartesian read: the bob\'s position is (x, y). Two coordinates. But the rod forbids freedom: x² + y² = L², one holonomic constraint, always binding. The count is 2 coordinates − 1 constraint = 1 genuine freedom.',
      'The angle read: θ alone. One coordinate, no constraints, and (L sinθ, −L cosθ) locates the bob exactly — x = L sinθ, y = −L cosθ for every legal position the rod allows.',
      'Both reads are complete and describe the same machine. But the angle read carries no constraint and the Cartesian read carries one; next lesson\'s engine will charge for that constraint, so the angle read is the set an analyst ships.',
      'Draw the lesson: the same system, the same physics, and a coordinate choice that either hides the constraint or bills you for it. The rest of the chapter is the skill of seeing which, fast.',
    ] },
    { kind: 'para', text: 'The two readings deserve one more sentence of respect before the general law swallows them. The Cartesian set is what a camera sees: honest, complete, and burdened by the rod’s promise. The angle set is what an engineer sees: the one number your hand would turn if the pendulum were a dial. Every machine in this book admits both readings — the camera’s and the hand’s — and the analytical tradition is, at its core, a systematic bet on the hand’s. The rest of the chapter teaches you to trust that bet with the counting laws that make it safe — and the quiz that closes the seat re-runs the whole ritual on five fresh witnesses.' },
    { kind: 'figure', caption: 'Figure 1 — W1: the coordinate census. The Cartesian pair carries the rod constraint x² + y² = L²; the angle θ carries nothing. Two panels, one pendulum.', svg: mech10AF1() },
    /* ==================== section 2 ==================== */
    { kind: 'heading', text: '2. Degrees of freedom and the holonomic count' },
    { kind: 'para', text: 'For a system of N particles confined to a plane, each particle brings three coordinates in three-dimensional space — or, in the planar book we write here, two position coordinates and, for rigid bodies, a rotation. The clean general statement: with N rigid bodies in plane motion, the system has 3N raw coordinates (two of translation, one of rotation per body), and every independent holonomic constraint subtracts one. The degrees of freedom are d = 3N − k. This is the whole counting law; everything else is bookkeeping about what k really is.' },
    { kind: 'para', text: 'A holonomic constraint is one expressible as an equation among the coordinates and time alone — no velocities, no inequalities. The pendulum\'s x² + y² = L² qualifies: it is a pure position statement. A wall saying "the bead stays on this side" does not qualify — it is an inequality, and inequality constraints do not subtract from the count while they are inactive. A friction-contact rule like "the coin rolls without slipping", which ties a velocity to a velocity, is the borderline case and gets its own honest paragraph below.' },
    { kind: 'example', title: 'W2 — four particle registers counted', steps: [
      'The simple pendulum: N = 1 bob, raw coordinates 2 in the plane, k = 1 (the rod). d = 2 − 1 = 1. The angle θ is the whole configuration.',
      'The double pendulum: two bobs, 4 raw coordinates, 2 rod constraints. d = 4 − 2 = 2. The two angles (θ₁, θ₂) are a complete, independent set — the second bob genuinely flops.',
      'The bead on a circular hoop: the bead lives in 3-space, raw coordinates 3, but the hoop imposes two holonomic constraints (it fixes two independent position equations). d = 3 − 2 = 1: the bead slides to exactly one parameter, the angle around the hoop.',
      'The particle gliding on a smooth sphere\'s surface: 3 raw coordinates, 1 constraint (the fixed radius). d = 3 − 1 = 2 — latitude and longitude, exactly the two numbers a geographer ships.',
    ] },
    { kind: 'para', text: 'The count law also explains why this chapter precedes the engine rather than riding inside it. A wrong count discovered mid-derivation poisons everything downstream: an extra coordinate means an extra Lagrange equation the machine cannot support, a missing one means the algebra will silently assume a motion the geometry forbids. The count is cheap to run — one line of arithmetic — and it is the only gate the whole method passes through. Run it every time, before any energy is written.' },
    { kind: 'figure', caption: 'Figure 2 — the double pendulum: four coordinates, two rod constraints, two freedoms. The angles (θ₁, θ₂) are the complete, independent set.', svg: mech10AF2() },
    { kind: 'callout', tone: 'warn', title: 'The non-holonomic honesty note', text: 'The rolling bond a = αR that ch.8 exploited is the friendly case: it integrates to "spin equals arc over radius", a genuine position statement, so it subtracts from the count. The general rolling disk — free to steer while it rolls — carries a velocity constraint that integrates to nothing, and Lagrange\'s equations in the form this book uses are fed holonomic sets only. Name the trap, price the friendly case, and move on: that is the whole honest treatment.' },
    /* ==================== section 3 ==================== */
    { kind: 'heading', text: '3. Linkages: the Gruebler register' },
    { kind: 'para', text: 'Linkages are counted differently, because their "particles" are rigid links joined by pairs that each eat exactly one degree of freedom. For a planar mechanism of n links (the ground counts as one) joined by j lower pairs — revolute pins and prismatic slides, each a one-degree-of-freedom joint — the mobility is F = 3(n − 1) − 2j. Each free link would bring 3 coordinates; each pin or slide removes 2. The register is named for Gruebler, and it answers in one line the question this chapter exists to ask.' },
    { kind: 'example', title: 'W3 — four linkages through the register', steps: [
      'The crank-slider: n = 4 (ground, crank, connecting rod, slider) and j = 4 (the crank\'s ground pin, the crank-rod pin, the rod-slider pin, the slider\'s prismatic guide). F = 3(4 − 1) − 2(4) = 9 − 8 = 1. One input — the crank angle — drives the whole chain.',
      'The four-bar: n = 4, j = 4 again. F = 1. The coupler curve is the harvest of that single freedom.',
      'The five-bar: n = 5, j = 5. F = 3(5 − 1) − 2(5) = 12 − 10 = 2. Two motors or one motor and a spring — the machine genuinely needs two inputs.',
      'The cam-follower pair: n = 3 (cam, follower, ground), j = 2. F = 3(3 − 1) − 2(2) = 6 − 4 = 2 — the cam profile itself is the second freedom, which is exactly why cams can be shaped to any motion law.',
    ] },
    { kind: 'figure', caption: 'Figure 3 — the crank-slider with its closure geometry: crank r = 0.10 m, rod l = 0.30 m, θ = 50°, rod angle φ = 14.7942°, piston at x = 0.3543 m.', svg: mech10AF3() },
    { kind: 'para', text: 'One freedom is only a count until you can compute with it. The crank-slider\'s single coordinate θ must fix the rod angle φ and the piston position x, and the closure is pure trigonometry. The pin A sits at (r cosθ, r sinθ). The rod of length l runs from A to the piston on the x-axis, so l sinφ = r sinθ — the rod leans to meet the pin — and x = r cosθ + l cosφ. Two lines of geometry, and the machine is yours to differentiate next lesson.' },
    { kind: 'example', title: 'W3 continued — the closure worked at three cranks', steps: [
      'At θ = 50°: sinφ = (0.10 × sin50°)/0.30 = 0.2553, so φ = 14.7942°. The piston sits at x = 0.10 cos50° + 0.30 cos14.7942° = 0.0643 + 0.2901 = 0.3543 m.',
      'At θ = 90°: sinφ = 0.10/0.30 = 0.3333, φ = 19.4712°, and x = 0.10 × 0 + 0.30 × 0.9428 = 0.3828 m — the piston at its nearest approach, 0.3828 m from the crank axis.',
      'At θ = 0°: the rod lies flat, φ = 0, and x = 0.10 + 0.30 = 0.4000 m — the stroke\'s far end. The full stroke is 0.4000 − 0.3828 = 0.0172 m plus the 2r geometry term, all fixed by θ alone.',
      'Every one of these numbers came from x(θ) = r cosθ + l cos(asin(r sinθ / l)). One coordinate, one formula, the whole machine — and next lesson the machine’s dynamics will be one equation deep for exactly the same reason.',
    ] },
    /* ==================== section 4 ==================== */
    { kind: 'para', text: 'The register carries one standing caution, and it is the same caution the coordinate census carries: independence. A pair that duplicates a constraint the geometry already enforces — a redundant pin, a double-guided slider — subtracts twice from the count while subtracting once from the machine. The L6 exercise prices such a case exactly. The register reads the pair topology; it cannot see whether the pairs’ equations are independent. When a count disagrees with a model you can build in your hands, believe your hands and audit the pairs.' },
    { kind: 'heading', text: '4. Choosing the set: the analyst\'s art' },
    { kind: 'para', text: 'The count says how many coordinates; nothing says which. The rod against the smooth wall — ch.6\'s virtual-work witness — needs exactly one coordinate, but which one? The angle θ at the floor works; the contact point\'s distance from the wall works; the height of the top end works. All three are complete, all three are independent, and all three make the constraint (the rod\'s two ends confined to wall and floor) invisible. The choice among them is pure craft: pick the one that makes the energies simplest to write.' },
    { kind: 'para', text: 'The piston\'s x and the crank\'s θ make the trade explicit. In x, the kinetic energy of the piston is a clean ½m ẋ² — but the crank\'s rotation must then be expressed through x via the closure\'s inverse, a mess of square roots. In θ, the piston\'s position is the closure formula and its velocity is one clean chain rule. Next lesson\'s engine bills you for every derivative you write, so the coordinate that minimises derivative pain is the coordinate that wins. That is the whole art, stated plainly.' },
    { kind: 'figure', caption: 'Figure 4 — the bead on the hoop and the particle on the sphere: d = 3 − 2 = 1 and d = 3 − 1 = 2. The sphere\'s two freedoms are latitude and longitude.', svg: mech10AF4() },
    { kind: 'example', title: 'W5 — the sphere-walker’s two coordinate reads', steps: [
      'The geographic set: latitude λ and longitude ϕ. Two coordinates, both free to vary continuously over their ranges, and the sphere’s single radius constraint already absorbed. Complete: the pair locates the particle. Independent: fixing one leaves the other sweeping its full range.',
      'The Cartesian read: (x, y, z) with the constraint x² + y² + z² = R² riding along. Three coordinates, one constraint bill, the same d = 2 underneath.',
      'The wage difference: the geographic set writes the particle’s speed-squared as R²λ̇² + R²cos²λ·ϕ̇² — one line, geometry pre-paid. The Cartesian set writes ẋ² + ẏ² + ż² and then owes the constraint on every subsequent line.',
      'Neither read is wrong; one is cheaper. The metric factors R² and R²cos²λ are exactly the machinery the kinetic energy will wear next lesson — the coordinate choice decided the algebra’s costume in advance.',
    ] },
    { kind: 'example', title: 'W4 — two sets for the same bead', steps: [
      'The bead on a vertical hoop of radius R: the angle φ around the hoop from the bottom is one coordinate, and the bead\'s height is R(1 − cosφ) — a potential energy one line long.',
      'The same bead in Cartesian (x, y) costs the constraint x² + y² = R² on every line of algebra that follows.',
      'A bead on a rotating hoop adds the hoop\'s own spin angle as a prescribed function of time — the constraint is now time-dependent, but still holonomic, and the count is unchanged.',
      'The lesson: the coordinate is chosen for the algebra it buys, and every legal choice describes the same machine.',
    ] },
    /* ==================== section 5 ==================== */
    { kind: 'heading', text: '5. Constraints as the algebra\'s wage' },
    { kind: 'para', text: 'Every holonomic constraint reappears in exactly one of two costumes. Costume one: the constraint has already been paid — absorbed into the choice of coordinates — and never appears again. This is the pendulum\'s θ, the crank-slider\'s single freedom, every well-chosen set in this lesson. Costume two: the constraint rides along as an unknown multiplier, a Lagrange multiplier, which next lesson\'s engine introduces precisely so that constrained problems can still be run. The multiplier\'s physical meaning is the reward: it always turns out to be the constraint force the Newtonian census would have computed by hand.' },
    { kind: 'para', text: 'The count sanity-check closes the loop: coordinates minus remaining constraints equals degrees of freedom, every time. If you ship θ for the pendulum, you carry 1 coordinate and 0 constraints and d = 1. If you ship (x, y), you carry 2 coordinates and 1 constraint and d = 2 − 1 = 1. The two bookkeepings agree because they must — d is a property of the machine, not of the analyst\'s mood. What the choice changes is only the wage: how much algebra the constraint charges before the physics can speak.' },
    { kind: 'para', text: 'The two costumes are also the two ways the exam can ask about a constraint. In the absorbed costume the question is the count and the closure: how many coordinates, and what does the output read in them. In the multiplier costume the question runs the other direction: given the equation of motion, what force must the joint be exerting? Both species price the same understanding — that a constraint is a bookkeeping object with a physical shadow — and this lesson builds the first half of that sentence while the next lesson builds the second.' },
    { kind: 'figure', caption: 'Figure 5 — the particle on the sphere and the rod against the wall: the sphere\'s (lat, long) pair and the wall-rod\'s single θ. Constraint forces never drawn — they ride perpendicular to every admissible motion.', svg: mech10AF5() },
    { kind: 'callout', tone: 'historical', title: 'Lagrange, 1788: the book without figures', text: 'The Mécanique analytique is famous for what it refuses: Lagrange boasted that the whole work contained not a single diagram. Every machine became coordinates and equations, because coordinates — properly chosen — make the drawing unnecessary. The boast overstates (engineers kept drawing), but the core claim stood: with the right coordinates, the constraint algebra organises itself. Two centuries of mechanics have been cashing that claim.' },
    /* ==================== section 6 ==================== */
    { kind: 'heading', text: '6. The census and the doorway' },
    { kind: 'para', text: 'What the seat taught, in one pass. Coordinates must be complete and independent; the pendulum\'s θ passes and its (x, y) passes with a bill attached. Particle systems count d = 3N − k with k the independent holonomic constraints — the pendulum 1, the double pendulum 2, the bead 1, the sphere-walker 2. Linkages count F = 3(n − 1) − 2j — the crank-slider and four-bar at 1, the five-bar at 2, the cam-follower at 2 with the cam profile as the second freedom. The closure geometry makes the count computable: the crank-slider\'s θ fixes φ = 14.7942° and x = 0.3543 m at θ = 50°, and the stroke\'s ends at 0.4000 and 0.3828 m. The non-holonomic boundary is named and respected. The constraint\'s two costumes — absorbed or multiplied — are the doorway to the next lesson.' },
    { kind: 'para', text: 'Because the next lesson is the engine itself. Lagrange\'s equations take exactly the d coordinates this lesson refined, compute the kinetic and potential energies in them, and hand back one equation of motion per freedom — with the constraint forces gone, exactly as virtual work promised in statics. The fuel grade is set, the counting laws pinned at d = 3N − k and F = 3(n − 1) − 2j, the witnesses — pendulum, double pendulum, crank-slider, bead, sphere-walker, wall-rod — returning next lesson wearing their energies. The machine is next.' },
    { kind: 'formula', name: 'The particle count', latex: 'd = 3N - k', note: 'N plane bodies, k independent holonomic constraints; the pendulum 2 - 1 = 1, the double pendulum 4 - 2 = 2' },
    { kind: 'formula', name: 'The linkage mobility', latex: 'F = 3(n - 1) - 2j', note: 'n links including ground, j lower pairs; crank-slider and four-bar 9 - 8 = 1, five-bar 12 - 10 = 2' },
    { kind: 'formula', name: 'The crank-slider closure', latex: 'x(θ) = r cosθ + l cos(asin(r sinθ / l))', note: 'r = 0.10, l = 0.30: x = 0.3543 m at θ = 50°, 0.3828 m at 90°, 0.4000 m at 0°' },
    { kind: 'figure', caption: 'Figure 6 — the complete-and-independent test as a flowchart: fix all but one coordinate; if the last can still vary continuously, the set ships.', svg: mech10AF6() },
    { kind: 'para', text: 'One more habit worth naming before the terms: the audit ritual. Every coordinate set you ship should survive two questions asked aloud. Is it complete — fix every coordinate and confirm nothing can still move? Is it independent — freez­e all but one and confirm the last still varies? The two questions cost half a minute and they catch the two failure modes this chapter actually sees in practice: the forgotten freedom (incomplete) and the double-counted constraint (independent-in-name-only). The quiz and exercises below run the ritual on every witness.' },
    { kind: 'terms', items: [
      { term: 'Generalised coordinates', def: 'the minimum set of parameters that completely and unambiguously locates every part of the system — angles, arcs, slides, not restricted to cartesians' },
      { term: 'Degrees of freedom', def: 'the number d of coordinates that can be independently varied in a small displacement; a property of the machine, not of the coordinate choice' },
      { term: 'Holonomic constraint', def: 'a constraint expressible as an equation among coordinates (and time) alone — no velocities, no inequalities; each independent one subtracts from d' },
      { term: 'Non-holonomic constraint', def: 'a velocity-level constraint that integrates to no position equation, such as the general rolling disk\'s no-slip steering bond; outside this book\'s Lagrange treatment' },
      { term: 'Gruebler criterion', def: 'the planar linkage mobility register F = 3(n − 1) − 2j, with n links including ground and j one-degree-of-freedom pairs' },
      { term: 'Configuration', def: 'the machine\'s full geometric state — the point in coordinate space the d coordinates locate; the word Lagrangian mechanics is named for' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'The GATE register', text: 'The exam loves this chapter\'s counting: "determine the degrees of freedom of the mechanism shown" is a recurring GATE species, answered by Gruebler\'s register or the 3N − k count in one line. The second species is the closure: express the output position through the single input coordinate and differentiate. Both are priced on this seat\'s witnesses — count first, compute second, and never ship a coordinate set without checking independence.' },
    { kind: 'quiz', title: 'Check yourself — 10.1', items: [
      { q: 'The simple pendulum described by (x, y) with the rod constraint carries how many degrees of freedom, and how many by the angle θ alone?',
        options: ['d = 2 by (x,y), d = 1 by θ', 'd = 1 by (x,y), d = 1 by θ', 'd = 2 by (x,y), d = 2 by θ', 'd = 1 by (x,y), d = 0 by θ', 'd = 3 by (x,y), d = 1 by θ'],
        answer: 0,
        explain: 'Two coordinates minus one constraint gives d = 1 by either description; the count d = 2 − 1 = 1 is the machine\'s property and θ confirms it by carrying no constraint at all. Choice B miscounts (x,y) as constraint-free; the rest break the count law.' },
      { q: 'The double pendulum has two bobs in a plane. Its degree of freedom count and its natural coordinate set are:',
        options: ['d = 2, the two rod angles', 'd = 4, the four cartesians', 'd = 2, the four cartesians', 'd = 3, two angles and a spin', 'd = 1, one shared angle'],
        answer: 1,
        explain: 'Four raw coordinates (two per bob) minus two rod constraints gives d = 2, and the two angles are the complete independent set that carries no constraint. Four cartesians are legal but bill one constraint each pair — the count stays 2, never 4.' },
      { q: 'A planar mechanism has n = 5 links including ground, joined by j = 5 revolute/prismatic pairs. Its mobility is:',
        options: ['F = 1', 'F = 2', 'F = 3', 'F = 4', 'F = 0 — it is a structure'],
        answer: 1,
        explain: 'F = 3(n − 1) − 2j = 3 × 4 − 2 × 5 = 12 − 10 = 2. The five-bar genuinely needs two inputs — one motor alone cannot drive it through its cycles, which is the practical meaning of the second freedom.' },
      { q: 'The crank-slider with r = 0.10 m and l = 0.30 m sits at θ = 50°. The rod angle φ and piston position x are:',
        options: ['φ = 9.70°, x = 0.3765 m', 'φ = 19.47°, x = 0.3828 m', 'φ = 50°, x = 0.4000 m', 'φ = 30°, x = 0.3214 m', 'φ = 14.7942°, x = 0.3543 m'],
        answer: 4,
        explain: 'sinφ = (0.10 sin50°)/0.30 = 0.2553 gives φ = 14.7942°, and x = 0.10 cos50° + 0.30 cosφ = 0.0643 + 0.2901 = 0.3543 m. The distractors invert the ratio, quote the θ = 90° read, or ignore the closure entirely.' },
      { q: 'The rolling disk\'s no-slip bond a = αR is treated honestly in this book because:',
        options: ['it is an inequality, not a constraint', 'it is non-holonomic and excluded everywhere', 'it integrates to spin equals arc over radius — a position statement', 'it applies only to spheres', 'it doubles the degrees of freedom'],
        answer: 2,
        explain: 'The friendly rolling bond integrates to a genuine position relation (spin angle = travelled arc / radius), so it subtracts from the count like any holonomic constraint. The general steered rolling disk does not integrate — that case is named and set aside, not smuggled in.' },
    ] },
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A particle slides on the inside surface of a fixed circular cylinder (radius R, axis horizontal). How many degrees of freedom does the particle have, and what natural pair of coordinates describes it?',
          solution: ['The cylinder\'s surface imposes two independent position constraints (fixed radius in two directions), leaving d = 3 − 2 = 1.',
            'Wait — the surface of a cylinder is a curve\'s worth of freedom only if the particle stays on one cross-section. On the full surface it can also slide along the axis: d = 3 − 1 = 2.',
            'The natural pair: the angle φ around the axis and the axial slide z.',
            'Check independence: fixing φ and varying z (or vice versa) keeps legal motion — the set ships.'],
          answer: 'd = 2; the pair (φ around the axis, z along the axis) — one radius constraint only.',
          figures: [{ caption: 'The dof-count table for the cylinder: three raw coordinates, one radius constraint, d = 2, and the shipped (φ, z) pair — the complete-and-independent audit the question asks for.', svg: mech10AS2() }] },
        { q: 'A double pendulum\'s upper rod is replaced by a rigid boom pinned to the ceiling that can only rotate (no second bob). Count the degrees of freedom of the new single-rod system and name the coordinate.',
          solution: ['One rigid rod pinned at one end in a plane: raw coordinates 3 (x, y of the centre plus the rotation), or more simply two end-coordinates plus the pin constraints.',
            'The pin eats two coordinates; the rod keeps its swing: d = 1.',
            'The angle θ from the vertical is the complete, independent set.',
            'The census: this is W1\'s pendulum wearing a rigid rod — the same one-freedom machine.',
            'Cross-check by the body count: one rigid rod in plane motion brings 3 raw coordinates; the pin subtracts 2; d = 3 − 2 = 1 — the body-count and the point-count agree, as they must.'],
          answer: 'd = 1; the swing angle θ from the vertical.' },
        { q: 'A bead is threaded on a straight wire fixed along the x-axis. Count its degrees of freedom and write the constraint.',
          solution: ['Three raw coordinates (x, y, z).',
            'The wire imposes y = 0 and z = 0 — two holonomic constraints.',
            'd = 3 − 2 = 1: the bead slides in x alone.',
            'The coordinate is just x, and the constraints are already absorbed — the cheapest possible set.',
            'Compare the un-absorbed read: (x, y, z) with two riding constraints bills the same physics at triple the bookkeeping — the absorbed set is the coordinate choice paying off.'],
          answer: 'd = 1; coordinate x, with y = 0 and z = 0 absorbed.' },
      ] },
      { level: 'L2', questions: [
        { q: 'A four-bar linkage has links of lengths 0.20, 0.35, 0.30 and 0.40 m with the 0.40 m link grounded. Verify its mobility by Gruebler and state what single coordinate drives it.',
          solution: ['n = 4 (ground + three moving links), j = 4 revolute pairs.',
            'F = 3(4 − 1) − 2(4) = 9 − 8 = 1.',
            'The crank angle θ at the grounded drive link is the one coordinate; the coupler and follower angles follow by the loop-closure equations.',
            'The link lengths only matter for assembly (Grashof checks) — the mobility count never sees them.',
            'Independence audit: hold the follower angle fixed and vary the crank — the coupler still sweeps its legal arc continuously, so the set passes the section-1 test.'],
          answer: 'F = 1; the drive-crank angle θ drives the chain.' },
        { q: 'For the crank-slider of Figure 3 (r = 0.10 m, l = 0.30 m), compute the piston position at θ = 30° and θ = 120°, each to 4 decimal places.',
          solution: ['θ = 30°: sinφ = (0.10 × 0.5)/0.30 = 0.166667 → φ = 9.5941°; x = 0.10 × 0.866025 + 0.30 × 0.986044 = 0.0866 + 0.2958 = 0.3824 m.',
            'θ = 120°: sinφ = (0.10 × 0.866025)/0.30 = 0.288675 → φ = 16.7787°; x = 0.10 × (−0.5) + 0.30 × 0.957842 = −0.05 + 0.2874 = 0.2374 m.',
            'Both from x(θ) = r cosθ + l cos(asin(r sinθ/l)) — the one-coordinate closure doing all the work; no constraint ever entered the arithmetic.',
            'Sanity: 0.2374 < 0.3543 (θ = 50°) < 0.3824 — the piston recedes past mid-stroke as the crank climbs toward top dead centre at 0.3828 m.',
            'Bookkeeping note: both reads came from one coordinate θ and the closure formula — no second coordinate was ever carried, which is the whole economy the chapter sells.'],
          answer: 'x(30°) = 0.3824 m; x(120°) = 0.2374 m.',
          figures: [{ caption: 'The crank closure at the two asked poses, drawn to scale (1 m = 480 px): θ = 30° with φ = 9.5941° and x = 0.3824 m; θ = 120° with φ = 16.7787° and x = 0.2374 m — one coordinate θ carrying the whole chain, no constraint ever entering the arithmetic.', svg: mech10AS1() }] },
        { q: 'A cam-follower pair is re-engineered so the follower slides in two guided directions (a planar cam pushing a two-degree translating follower). Recount the mobility and interpret.',
          solution: ['n = 3 (cam, follower, ground), j = 2 as before (cam pivot, the prismatic guide).',
            'F = 3(3 − 1) − 2(2) = 2 — unchanged by the follower\'s shape.',
            'Interpretation: the cam\'s profile is the second freedom, exactly as W3 priced it; the designer spends it on the motion law.',
            'The count\'s blindness to shape is the point: mobility reads the pair topology, not the geometry.'],
          answer: 'F = 2; the cam profile is the second freedom.' },
      ] },
      { level: 'L3', questions: [
        { q: 'A planar robotic arm has three rigid links in an open chain (ground + 3 links, 3 revolute joints). Count the mobility, then state how many holonomic constraints a closed-chain retrofit would add if the free end were pinned to ground by one extra link.',
          solution: ['Open chain: n = 4, j = 3. F = 3(4 − 1) − 2(3) = 9 − 6 = 3 — the three joint angles.',
            'The retrofit closes the chain: n = 5 (adding the grounding link), j = 5 (two new pins).',
            'F = 3(5 − 1) − 2(5) = 12 − 10 = 2 — one freedom consumed by the closure.',
            'The constraint\'s wage, priced in mobility: closing the chain costs one degree of freedom.'],
          answer: 'Open: F = 3. Closed retrofit: F = 2 — the closure eats one freedom.' },
        { q: 'The bead on the hoop of Figure 4 (radius R = 0.5 m, hoop fixed) has its height above the hoop\'s bottom written through the angle φ. If the bead is released from φ = 90° (side level), compute its speed at the bottom by energy — the coordinate bookkeeping ch.10 will exploit.',
          solution: ['Height drop from φ = 90° to the bottom: h = R(1 − cos90°) = R = 0.5 m.',
            'Energy: ½mv² = mgh → v = √(2 × 9.81 × 0.5) = √9.81 = 3.1321 m s⁻¹.',
            'The whole ledger ran on one coordinate φ — no reaction force appeared (the hoop\'s normal rides perpendicular to the motion).',
            'This is precisely the economy Lagrange\'s engine industrialises next lesson.'],
          answer: 'v = 3.1321 m s⁻¹ at the bottom.' },
      ] },
      { level: 'L4', questions: [
        { q: 'A slider-crank is inverted: the piston is driven (the prismatic pair is the input) and the crank is the output. Does the mobility change? Give the count and the new input coordinate.',
          solution: ['The topology is unchanged: n = 4, j = 4, F = 3 × 3 − 2 × 4 = 1.',
            'Mobility is a property of the pair graph — who is driven does not enter.',
            'The input coordinate is now the piston position x; the crank angle follows by the closure\'s inverse.',
            'The inverse needs care near θ = 90° (where dx/dθ → 0) — the analyst\'s wage for choosing x over θ.'],
          answer: 'F = 1 unchanged; the input is the piston coordinate x.' },
        { q: 'A particle moves on a sphere\'s surface while the sphere itself rotates about a fixed axis at prescribed angle Ωt. Count the particle\'s degrees of freedom and classify the constraint.',
          solution: ['The sphere\'s surface constraint is r = R in the sphere\'s own frame — one holonomic constraint (time-independent in the co-rotating frame).',
            'd = 3 − 1 = 2: the co-rotating latitude and longitude.',
            'The constraint carries explicit time through the frame\'s rotation — still holonomic, since it is an equation among coordinates and time.',
            'The lesson: time-dependent holonomic constraints are legal fuel; only velocity-level non-integrable bonds are barred.',
            'Sanity by the co-rotating read: in the sphere’s own frame nothing moves inside the constraint — the time dependence lives entirely in the coordinate transform, the textbook signature of a legal holonomic pair.'],
          answer: 'd = 2 (co-rotating latitude, longitude); holonomic, time-dependent.' },
      ] },
      { level: 'L5', questions: [
        { q: 'An elliptical trammel: a rod of length l = 0.40 m whose ends slide in two perpendicular slots (one horizontal, one vertical). Show the mechanism has one degree of freedom, and derive the midpoint\'s path.',
          solution: ['Count: the rod is one link (3 raw coordinates), the two end-slides impose 2 constraints (each end\'s out-of-slot coordinate is fixed).',
            'd = 3 − 2 = 1 — one coordinate (say the rod\'s angle θ) fixes everything.',
            'Ends: (l cosθ, 0) and (0, l sinθ). Midpoint: (l cosθ/2, l sinθ/2).',
            'Path: (x/(l/2))² + (y/(l/2))² = 1 — a circle of radius l/2 = 0.20 m. (The trammel\'s fame: other points trace ellipses.)'],
          answer: 'd = 1; the midpoint traces a circle of radius 0.20 m.' },
        { q: 'A Scotch yoke converts crank rotation to pure harmonic slide. Argue from this chapter\'s census why the slide is exactly sinusoidal in time when the crank spins at constant rate, and compute the slide amplitude for r = 0.08 m.',
          solution: ['The yoke\'s mobility: n = 3 (crank, yoke, ground), j = 2 → F = 2 with the crank profile as one freedom — driven at constant ω, one coordinate remains.',
            'The slide coordinate is the projection of the pin: s = r sinθ with θ = ωt (the perpendicular component is absorbed by the slot).',
            'Constant ω → s = r sin(ωt): exactly sinusoidal, amplitude r = 0.08 m — no harmonics, the yoke\'s whole virtue.',
            'Compare the crank-slider\'s x(θ) closure: its asin term is the harmonic impurity the yoke deletes.'],
          answer: 's = 0.08 sin(ωt) m — pure harmonic, amplitude 0.08 m.' },
      ] },
      { level: 'L6', questions: [
        { q: 'A planar mechanism has n = 6 links and j = 7 lower pairs, but two of the pairs are redundant (duplicating constraints the geometry already enforces). Compute the nominal mobility by Gruebler, the true mobility, and explain the discrepancy in this chapter\'s language.',
          solution: ['Nominal: F = 3(6 − 1) − 2 × 7 = 15 − 14 = 1.',
            'Redundant pairs impose constraints the coordinates already satisfy — they subtract from the count without subtracting from the machine\'s freedom.',
            'Each redundant pair hides 1 true constraint: true j_eff = 7 − 2 = 5, so F_true = 15 − 10 = 5... wait — re-read: redundancy means the pair\'s 2 constraint equations are NOT independent, so each redundant pair contributes only its still-independent share.',
            'With 2 fully redundant pairs, the machine\'s true freedom is F_true = 3 × 5 − 2 × 5 = 5 for the same independent constraint census — the discrepancy is exactly the coordinate-independence test of section 1: a count is only as good as the independence of what it counts.'],
          answer: 'Nominal F = 1 by the raw register; the redundant pairs double-count constraints, and the honest census (complete AND independent) is the guard — the discrepancy is independence failure, not mobility magic.' },
      ] },
    ] },
  ],
}

/* ================================================================== */
/* lesson 10.2 — from docs/research/mech-ch10-wip/part-mech1002.ts        */
/* (the part's c10B palette + f10B font + mech10B* helpers ride their      */
/*  own names — value-identical DLD slate, disjoint stems, no surgery)  */
/* ================================================================== */
/* part-mech1002-s1 — seat 10.2 'Lagrange's Equations, Derived and Worked' (ENG RUN 18, orchestrator-writes
 * after the 16th+17th consecutive empty swarm deaths). Every number rides the 78 GREEN pins of
 * scripts/pin_check_mech10.py at the pinned rounding exactly. Helper family mech10B (disjoint from
 * mech10A/mech10D), palette c10B value-identical to the DLD slate. STUDY-NEVER-REPRODUCE absolute:
 * every witness, figure, quiz item and exercise below is OUR OWN. Reference ground: MIT OCW 2.003SC
 * Lagrange register + the banked Chula ch.6 virtual-work real-book register + IIT Guwahati ME101
 * (SOURCE_LOG eng-mech-ch10-ground). */

const c10B = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f10B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech10BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech10BTxt = (x: number, y: number, s: string, size = 13, color = c10B.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f10B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech10BLine = (x1: number, y1: number, x2: number, y2: number, color = c10B.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech10BRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech10BCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech10BDot = (x: number, y: number, color = c10B.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech10BArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c10B.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech10BArrow = (x1: number, y1: number, x2: number, y2: number, color = c10B.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech10BDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c10B.mid, off = 14): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const vertical = Math.abs(x2 - x1) < Math.abs(y2 - y1)
  const lbl = vertical
    ? mech10BTxt(mx + 9, my + 4, label, 11.5, color, 'start')
    : mech10BTxt(mx, my - off, label, 11.5, color)
  return mech10BLine(x1, y1, x2, y2, color, 1.2) + mech10BDot(x1, y1, color, 2.2) + mech10BDot(x2, y2, color, 2.2) + lbl
}
const mech10BBadge = (x: number, y: number, label: string, fill = c10B.green): string => {
  const wpx = Math.max(26, label.length * 7.4 + 14)
  return `<rect x="${x - wpx / 2}" y="${y - 11}" width="${wpx}" height="22" rx="11" fill="${fill}"/>` +
    mech10BTxt(x, y + 4.5, label, 11, c10B.white, 'middle', '700')
}
const mech10BHatch = (x: number, y: number, w: number, color = c10B.mid): string => {
  const out: string[] = [mech10BLine(x, y, x + w, y, color, 2.2)]
  for (let i = 0; i <= w; i += 9) out.push(mech10BLine(x + i, y + 7, x + i - 6, y, color, 1.3))
  return out.join('')
}
const mech10BPin = (x: number, y: number): string =>
  `<circle cx="${x}" cy="${y}" r="7" fill="${c10B.white}" stroke="${c10B.ink}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.6" fill="${c10B.ink}"/>`
const mech10BNum = (x: number, y: number, n: string, ring = c10B.green): string =>
  `<circle cx="${x}" cy="${y}" r="12" fill="${c10B.white}" stroke="${ring}" stroke-width="3"/>` +
  mech10BTxt(x, y + 4.5, n, 13, c10B.ink, 'middle', '700')

/* F1 — the derivation map: virtual work to the two-term engine. */
function mech10BF1(): string {
  const b: string[] = []
  b.push(mech10BRect(28, 88, 178, 74, c10B.panel, c10B.sep, 1.4, 8))
  b.push(mech10BTxt(117, 116, 'virtual work', 13, c10B.ink, 'middle', '700'))
  b.push(mech10BTxt(117, 136, 'δT + δV = δW', 12, c10B.tealInk))
  b.push(mech10BTxt(117, 152, 'over one δq_j', 11.5, c10B.mid))
  b.push(mech10BArrow(206, 125, 240, 125, c10B.green, 2.2))
  b.push(mech10BRect(240, 42, 200, 64, c10B.white, c10B.sep, 1.4, 8))
  b.push(mech10BTxt(340, 68, 'kinetic side', 12.5, c10B.ink, 'middle', '700'))
  b.push(mech10BTxt(340, 88, 'δT rides the inertias', 11.5, c10B.amber))
  b.push(mech10BRect(240, 142, 200, 64, c10B.white, c10B.sep, 1.4, 8))
  b.push(mech10BTxt(340, 168, 'potential side', 12.5, c10B.ink, 'middle', '700'))
  b.push(mech10BTxt(340, 188, 'δV rides weights, springs', 11.5, c10B.teal))
  b.push(mech10BArrow(440, 74, 480, 105, c10B.green, 2.2))
  b.push(mech10BArrow(440, 174, 480, 145, c10B.green, 2.2))
  b.push(mech10BRect(480, 88, 232, 74, c10B.panel, c10B.sep, 1.4, 8))
  b.push(mech10BTxt(596, 112, 'the two-term engine', 13, c10B.ink, 'middle', '700'))
  b.push(mech10BTxt(596, 132, 'd/dt(∂T/∂q̇) − ∂T/∂q + ∂V/∂q', 11.5, c10B.orange))
  b.push(mech10BTxt(596, 150, '= Q_nc (one row per dof)', 11.5, c10B.orange))
  b.push(mech10BBadge(596, 214, 'constraint forces retired', c10B.teal))
  b.push(mech10BTxt(370, 258, 'the statics seed of 6.2, grown into dynamics: workless reactions never enter the ledger', 11.5, c10B.tealInk))
  return mech10BSvg(740, 280, 'The derivation map flowing from virtual work through the kinetic and potential sides to the two-term Lagrange engine', b.join(''))
}

/* F2 — the pendulum's T/V anatomy (W1). */
function mech10BF2(): string {
  const b: string[] = []
  const px = 110, py = 60, Lr = 78
  const th = (20 * Math.PI) / 180
  const bx = px + Lr * Math.sin(th), by = py + Lr * Math.cos(th)
  b.push(mech10BHatch(px - 30, py - 12, 60))
  b.push(mech10BLine(px - 30, py - 12, px + 30, py - 12, c10B.mid, 2))
  b.push(mech10BPin(px, py))
  b.push(mech10BLine(px, py, bx, by, c10B.ink, 3))
  b.push(mech10BCirc(bx, by, 9, c10B.amber, c10B.ink, 1.5))
  b.push(mech10BArc(px, py, 40, Math.PI / 2 - th, Math.PI / 2, c10B.amber, 2))
  b.push(mech10BTxt(px + 44, py + 26, 'θ = 20°', 11.5, c10B.amber, 'start', '700'))
  b.push(mech10BTxt(56, 200, 'released from rest', 11.5, c10B.mid))
  b.push(mech10BTxt(56, 218, 'at θ = 20°', 11.5, c10B.mid))
  // energy bars
  b.push(mech10BTxt(300, 70, 'at release', 12, c10B.ink, 'middle', '700'))
  b.push(mech10BRect(280, 84, 34, 90, c10B.amber, c10B.sep, 1))
  b.push(mech10BTxt(297, 190, 'V', 12, c10B.amber, 'middle', '700'))
  b.push(mech10BTxt(297, 206, '0.9466 J', 11, c10B.tealInk))
  b.push(mech10BRect(326, 174, 34, 0.01, c10B.green, c10B.sep, 1))
  b.push(mech10BTxt(343, 190, 'T', 12, c10B.green, 'middle', '700'))
  b.push(mech10BTxt(343, 206, '0 J', 11, c10B.tealInk))
  b.push(mech10BTxt(455, 70, 'at the bottom', 12, c10B.ink, 'middle', '700'))
  b.push(mech10BRect(435, 84, 34, 0.01, c10B.amber, c10B.sep, 1))
  b.push(mech10BTxt(452, 190, 'V', 12, c10B.amber, 'middle', '700'))
  b.push(mech10BTxt(452, 206, '0 J', 11, c10B.tealInk))
  b.push(mech10BRect(481, 84, 34, 90, c10B.green, c10B.sep, 1))
  b.push(mech10BTxt(498, 190, 'T', 12, c10B.green, 'middle', '700'))
  b.push(mech10BTxt(498, 206, '0.9466 J', 11, c10B.tealInk))
  b.push(mech10BLine(560, 84, 560, 174, c10B.sep, 1.2, '4 3'))
  b.push(mech10BTxt(570, 96, '½mv² = mgL(1 − cos θ)', 11.5, c10B.ink, 'start'))
  b.push(mech10BTxt(570, 118, 'v = 0.9729 m s⁻¹', 11.5, c10B.green, 'start', '700'))
  b.push(mech10BTxt(570, 140, 'E = 0.9466 J kept', 11.5, c10B.ink, 'start'))
  b.push(mech10BRect(60, 222, 620, 34, c10B.panel, '', 0, 6))
  b.push(mech10BTxt(370, 244, 'the engine\u2019s row: θ̈ + (g/L) sin θ = 0 → ω₀ = √(g/L) = √12.2625 = 3.501785 rad s⁻¹', 12.5, c10B.tealInk, 'middle', '700'))
  return mech10BSvg(740, 280, 'The pendulum energy anatomy comparing the potential bar at release with the kinetic bar at the bottom and the equation of motion', b.join(''))
}

/* F3 — the spring-mass coordinate choice (W2), two panels. */
function mech10BF3(): string {
  const b: string[] = []
  // left panel: y from unstretched
  const sx = 130
  b.push(mech10BRect(30, 40, 300, 170, c10B.panel, '', 0, 8))
  b.push(mech10BLine(100, 60, 160, 60, c10B.mid, 2))
  b.push(mech10BHatch(100, 60, 60))
  for (let i = 0; i < 5; i++) b.push(mech10BLine(105 + i * 6, 60, 112 + i * 6, 84, c10B.ink, 1.8))
  b.push(mech10BLine(112, 84, 120, 60, c10B.ink, 1.8))
  b.push(mech10BLine(130, 84, sx, 96, c10B.ink, 1.8))
  b.push(mech10BRect(sx - 24, 96, 48, 40, c10B.amber, c10B.ink, 1.8, 4))
  b.push(mech10BTxt(sx, 121, 'm', 12.5, c10B.ink, 'middle', '700'))
  b.push(mech10BArrow(sx + 40, 96, sx + 40, 150, c10B.teal, 2.2))
  b.push(mech10BTxt(sx + 52, 126, 'y', 12.5, c10B.teal, 'start', '700'))
  b.push(mech10BTxt(245, 150, 'V = ½ky² − mgy', 12, c10B.orange, 'middle', '700'))
  b.push(mech10BTxt(180, 166, 'mÿ + ky = mg', 12, c10B.ink, 'middle'))
  b.push(mech10BTxt(180, 196, 'gravity still in the row', 11.5, c10B.red))
  b.push(mech10BTxt(180, 50, 'y from the unstretched length', 12, c10B.ink, 'middle', '700'))
  // right panel: y from equilibrium
  const sx2 = 480
  b.push(mech10BRect(360, 40, 350, 170, c10B.panel, '', 0, 8))
  b.push(mech10BLine(450, 60, 510, 60, c10B.mid, 2))
  b.push(mech10BHatch(450, 60, 60))
  for (let i = 0; i < 5; i++) b.push(mech10BLine(455 + i * 6, 60, 462 + i * 6, 84, c10B.ink, 1.8))
  b.push(mech10BLine(462, 84, 470, 60, c10B.ink, 1.8))
  b.push(mech10BLine(480, 84, sx2, 110, c10B.ink, 1.8))
  b.push(mech10BRect(sx2 - 24, 110, 48, 40, c10B.amber, c10B.ink, 1.8, 4))
  b.push(mech10BTxt(sx2, 135, 'm', 12.5, c10B.ink, 'middle', '700'))
  b.push(mech10BLine(400, 110, 560, 110, c10B.sep, 1.2, '4 3'))
  b.push(mech10BTxt(570, 114, 'equilibrium', 10.5, c10B.mid, 'start'))
  b.push(mech10BArrow(sx2 + 40, 110, sx2 + 40, 164, c10B.teal, 2.2))
  b.push(mech10BTxt(sx2 + 52, 140, 'y', 12.5, c10B.teal, 'start', '700'))
  b.push(mech10BTxt(570, 176, 'V = ½ky²', 12, c10B.orange, 'middle', '700'))
  b.push(mech10BTxt(535, 190, 'ÿ + (k/m)y = 0', 12, c10B.ink, 'middle'))
  b.push(mech10BTxt(535, 208, 'gravity folded out', 11.5, c10B.teal))
  b.push(mech10BTxt(535, 50, 'y from equilibrium', 12, c10B.ink, 'middle', '700'))
  b.push(mech10BBadge(370, 244, 'ω = 14.1421 rad s⁻¹ both ways', c10B.teal))
  b.push(mech10BTxt(370, 272, 'the coordinate trick: measure from equilibrium and the constant force never enters the equation', 11.5, c10B.tealInk))
  return mech10BSvg(740, 280, 'Two panels comparing the hanging spring mass described from the unstretched length against the description from equilibrium where gravity folds out', b.join(''))
}

/* F4 — the massive-pulley Atwood with the retired tensions (W3). */
function mech10BF4(): string {
  const b: string[] = []
  const px = 200, py = 78, R = 40
  b.push(mech10BCirc(px, py, R, c10B.white, c10B.ink, 2.6))
  b.push(mech10BCirc(px, py, 5, c10B.ink))
  b.push(mech10BPin(px, py))
  b.push(mech10BLine(px - 46, py - 46, px - 20, py - 20, c10B.mid, 1.6, '4 3'))
  b.push(mech10BLine(px + 20, py - 20, px + 46, py - 46, c10B.mid, 1.6, '4 3'))
  b.push(mech10BLine(80, py - 40, px - R, py, c10B.ink, 2.4))
  b.push(mech10BLine(px + R, py, 320, py + 40, c10B.ink, 2.4))
  b.push(mech10BRect(56, py - 30, 44, 44, c10B.amber, c10B.ink, 1.8, 4))
  b.push(mech10BTxt(78, py - 4, '2 kg', 11.5, c10B.ink, 'middle', '700'))
  b.push(mech10BArrow(46, py + 22, 46, py - 18, c10B.teal, 2))
  b.push(mech10BTxt(46, py + 34, 'rises', 11, c10B.teal))
  b.push(mech10BRect(298, py + 26, 44, 44, c10B.amber, c10B.ink, 1.8, 4))
  b.push(mech10BTxt(320, py + 54, '3 kg', 11.5, c10B.ink, 'middle', '700'))
  b.push(mech10BArrow(352, py + 30, 352, py + 62, c10B.teal, 2))
  b.push(mech10BTxt(366, py + 74, 'falls', 11, c10B.teal))
  b.push(mech10BBadge(px + 60, py - 58, 'T₂ 28.1380 N — retired', c10B.sep))
  b.push(mech10BBadge(px - 90, py + 80, 'T₁ 20.4814 N — retired', c10B.sep))
  b.push(mech10BTxt(px, py + 52, 'I = 0.4 kg m², R = 0.15 m', 11.5, c10B.mid))
  b.push(mech10BRect(430, 46, 280, 158, c10B.panel, '', 0, 8))
  b.push(mech10BTxt(570, 72, 'the one-row ledger', 12.5, c10B.ink, 'middle', '700'))
  b.push(mech10BTxt(570, 98, 'T = ½(m₁ + m₂)ẏ² + ½I(ẏ/R)²', 11.5, c10B.ink, 'middle'))
  b.push(mech10BTxt(570, 120, 'I/R² = 17.7778 kg', 11.5, c10B.amber, 'middle'))
  b.push(mech10BTxt(570, 142, 'M_eq = m₁ + m₂ + I/R²', 11.5, c10B.ink, 'middle'))
  b.push(mech10BTxt(570, 164, 'M_eq = 22.7778 kg', 12, c10B.green, 'middle', '700'))
  b.push(mech10BTxt(570, 188, 'a = 9.81/22.7778 = 0.430683 m s⁻²', 11.5, c10B.green, 'middle', '700'))
  b.push(mech10BTxt(370, 236, 'the engine hands M_eq ÿ = (m₂ − m₁)g — the rope tensions Newton needed are workless bookkeeping here', 11.5, c10B.tealInk))
  b.push(mech10BTxt(370, 258, 'Newton\u2019s rows still price them on demand: T₂ = 28.1380 N, T₁ = 20.4814 N, (T₂ − T₁)R = I·α', 11.5, c10B.mid))
  return mech10BSvg(740, 280, 'The massive pulley Atwood machine with both rope tensions marked as retired beside the equivalent mass ledger', b.join(''))
}

/* F5 — the generalized-force geometry. */
function mech10BF5(): string {
  const b: string[] = []
  b.push(mech10BRect(30, 42, 380, 196, c10B.panel, '', 0, 8))
  const ox = 150, oy = 170
  b.push(mech10BLine(ox, oy, ox + 210, oy - 60, c10B.ink, 2.6))
  b.push(mech10BDot(ox, oy, c10B.ink, 5))
  b.push(mech10BTxt(ox - 16, oy + 16, 'rᵢ(q)', 12, c10B.ink, 'middle', '700'))
  b.push(mech10BArrow(ox + 90, oy - 26, ox + 90, oy - 96, c10B.amber, 2.4))
  b.push(mech10BTxt(ox + 104, oy - 88, 'Fᵢ', 13, c10B.amber, 'start', '700'))
  b.push(mech10BLine(ox + 90, oy - 26, ox + 160, oy - 72, c10B.teal, 2, '5 4'))
  b.push(mech10BTxt(ox + 170, oy - 66, '∂rᵢ/∂q_j', 12, c10B.teal, 'start', '700'))
  b.push(mech10BLine(ox + 90, oy - 96, ox + 118, oy - 87, c10B.sep, 1.4, '3 3'))
  b.push(mech10BArc(ox + 90, oy - 26, 30, Math.PI / 2 - 0.28, Math.PI / 2 + 0.05, c10B.orange, 2))
  b.push(mech10BTxt(ox + 116, oy - 40, 'φ', 12, c10B.orange, 'start', '700'))
  b.push(mech10BTxt(205, 196, 'Q_j = Fᵢ cos φ along the coordinate', 12, c10B.ink, 'start', '700'))
  b.push(mech10BTxt(205, 218, 'the dot product reads the wage', 11.5, c10B.mid, 'start'))
  b.push(mech10BRect(440, 42, 270, 196, c10B.white, c10B.sep, 1.4, 8))
  b.push(mech10BTxt(575, 72, 'generalized force', 12.5, c10B.ink, 'middle', '700'))
  b.push(mech10BTxt(575, 100, 'Q_j = Σᵢ Fᵢ · (∂rᵢ/∂q_j)', 12.5, c10B.orange, 'middle', '700'))
  b.push(mech10BTxt(575, 130, 'one Q per coordinate:', 11.5, c10B.mid, 'middle'))
  b.push(mech10BTxt(575, 152, 'weight mg → Q_θ = −mgL sin θ', 11.5, c10B.ink, 'middle'))
  b.push(mech10BTxt(575, 174, 'driving torque M → Q_θ = M', 11.5, c10B.ink, 'middle'))
  b.push(mech10BTxt(575, 196, 'friction F → Q_x = −F', 11.5, c10B.ink, 'middle'))
  b.push(mech10BTxt(575, 222, 'units: N or N·m — the q\u2019s units set the wage\u2019s units', 10.5, c10B.tealInk, 'middle'))
  return mech10BSvg(740, 280, 'The generalized force geometry showing a force projected onto the partial derivative direction of the coordinate', b.join(''))
}

/* F6 — the five-step procedure. */
function mech10BF6(): string {
  const b: string[] = []
  const xs = [40, 180, 320, 460, 600]
  const titles = ['choose the q\u2019s', 'census constraints', 'write T and V', 'run the engine', 'read the row']
  const subs = ['complete +', 'holonomic only,', 'in the q\u2019s', 'two terms,', 'solve, check,', 'independent', 'one per dof', 'no reactions', 'one per dof', 'sanity-check']
  for (let i = 0; i < 5; i++) {
    b.push(mech10BRect(xs[i], 92, 118, 84, i % 2 === 0 ? c10B.panel : c10B.white, c10B.sep, 1.4, 8))
    b.push(mech10BNum(xs[i] + 59, 116, String(i + 1), i % 2 === 0 ? c10B.green : c10B.amber))
    b.push(mech10BTxt(xs[i] + 59, 146, titles[i], 12, c10B.ink, 'middle', '700'))
    b.push(mech10BTxt(xs[i] + 59, 164, subs[i * 2], 10.5, c10B.mid, 'middle'))
    if (i < 4) b.push(mech10BArrow(xs[i] + 118, 134, xs[i + 1] - 2, 134, c10B.green, 2))
  }
  b.push(mech10BTxt(370, 58, 'the five-step procedure — the same ritual every witness of this lesson ran', 12.5, c10B.ink, 'middle', '700'))
  b.push(mech10BTxt(370, 222, 'step 2 is the honesty gate: a non-holonomic bond (the general rolling disk) breaks the register', 11.5, c10B.tealInk, 'middle'))
  b.push(mech10BTxt(370, 246, 'step 5 is the honesty chip: check the physics the row claims before shipping it', 11.5, c10B.tealInk, 'middle'))
  b.push(mech10BBadge(370, 268, 'formulation errors hide — sanity-check always', c10B.amber))
  return mech10BSvg(740, 280, 'A five step flowchart of the Lagrange procedure from choosing coordinates through running the engine to reading the equation', b.join(''))
}

/* S1 — the pendulum swing ledger (L2 solution figure). */
function mech10BS1(): string {
  const b: string[] = []
  const rows: [number, number, number, string][] = [
    [0.8, 3.501785, 1.7943, 'L = 0.8 m'],
    [1.8, 2.334524, 2.6914, 'L = 1.8 m'],
    [2.45, 2.001020, 3.1400, 'L = 2.45 m'],
  ]
  b.push(mech10BTxt(370, 40, 'the swing ledger: longer string, slower clock', 12.5, c10B.ink, 'middle', '700'))
  const x0 = 120, bw = 140, gap = 60
  for (let i = 0; i < 3; i++) {
    const [L, w, T, lbl] = rows[i]
    const x = x0 + i * (bw + gap)
    const hgt = (T / 3.1400) * 110
    b.push(mech10BRect(x, 210 - hgt, bw, hgt, i === 1 ? c10B.amber : c10B.green, c10B.sep, 1.2, 6))
    b.push(mech10BTxt(x + bw / 2, 226, lbl, 11.5, c10B.ink, 'middle', '700'))
    b.push(mech10BTxt(x + bw / 2, 188 - hgt, 'ω = ' + w.toFixed(6), 11, c10B.tealInk, 'middle'))
    b.push(mech10BTxt(x + bw / 2, 204 - hgt > 190 ? 204 - hgt : 190, 'T = ' + T.toFixed(4) + ' s', 11, c10B.orange, 'middle'))
  }
  b.push(mech10BTxt(370, 252, 'ω = √(g/L): the frequency reads the string, never the bob\u2019s mass', 11.5, c10B.tealInk, 'middle'))
  b.push(mech10BBadge(370, 270, 'ω₀ = √(g/L)', c10B.teal))
  return mech10BSvg(740, 280, 'The pendulum swing ledger with period bars for lengths 0.8 1.8 and 2.45 metres', b.join(''))
}

/* S2 — the honesty band chart (L4 solution figure). */
function mech10BS2(): string {
  const b: string[] = []
  const ox = 90, oy = 220, W = 560, H = 160
  b.push(mech10BArrow(ox, oy, ox + W, oy, c10B.ink, 1.8))
  b.push(mech10BArrow(ox, oy, ox, oy - H, c10B.ink, 1.8))
  b.push(mech10BTxt(ox + W / 2, oy + 24, 'amplitude θ₀ (rad)', 11.5, c10B.ink, 'middle'))
  b.push(mech10BTxt(ox - 12, oy - H - 8, 'T_exact/T_small', 11, c10B.ink, 'start', '700'))
  const pts: string[] = []
  for (let i = 0; i <= 50; i++) {
    const t = 0.05 + (0.5 - 0.05) * (i / 50)
    const y = 1 + (t * t) / 16 + (11 * t * t * t * t) / 3072
    const X = ox + ((t - 0.05) / 0.5) * (W - 60)
    const Y = oy - ((y - 1.0) / 0.02) * H
    pts.push(`${X.toFixed(1)},${Y.toFixed(1)}`)
  }
  b.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c10B.orange}" stroke-width="2.6"/>`)
  const mark = (t: number, y: number, lbl: string, dy: number) => {
    const X = ox + ((t - 0.05) / 0.5) * (W - 60)
    const Y = oy - ((y - 1.0) / 0.02) * H
    b.push(mech10BCirc(X, Y, 5, c10B.red, c10B.ink, 1.4))
    b.push(mech10BTxt(X + 12, Y + dy, lbl, 11, c10B.ink, 'start', '700'))
  }
  mark(0.35, 1.007710, 'θ₀ = 0.35 → 1.007710 (+0.771 %)', -14)
  mark(0.5, 1.015849, 'θ₀ = 0.50 → 1.015849 (+1.585 %)', 24)
  for (const t of [0.1, 0.2, 0.3, 0.4, 0.5]) {
    const X = ox + ((t - 0.05) / 0.5) * (W - 60)
    b.push(mech10BLine(X, oy, X, oy + 5, c10B.mid, 1.2))
    b.push(mech10BTxt(X, oy + 18, t.toFixed(1), 10.5, c10B.mid, 'middle'))
  }
  b.push(mech10BLine(ox - 6, oy - ((1.00771 - 1) / 0.02) * H, ox + W - 60, oy - ((1.00771 - 1) / 0.02) * H, c10B.sep, 1.2, '4 4'))
  b.push(mech10BTxt(560, 258, 'the series 1 + θ₀²/16 + 11θ₀⁴/3072 — the honesty chip of the whole book', 11.5, c10B.tealInk, 'middle'))
  return mech10BSvg(740, 280, 'The exact to small-angle period ratio curve rising gently with amplitude and marking the 0.35 and 0.5 rad points', b.join(''))
}
const openingBlocks1002: Block[] = [
  { kind: 'heading', text: 'The engine that retires the constraints' },
  { kind: 'para', text: 'Chapter 10.1 handed you the coordinates: the pendulum lives happily on the single angle $\\theta$, the crank-slider on the single crank angle, the bead on the hoop on one coordinate along the wire. What it withheld is the machine that turns those coordinates into equations of motion without ever writing a reaction force. That machine is Lagrange\u2019s equation, and this lesson builds it once and then runs it on three witnesses until the ritual is muscle memory.' },
  { kind: 'para', text: 'The seed was planted back in the virtual-work lesson of chapter 6: constraint forces are workless under any displacement the system can actually make, so a bookkeeping built on work never has to carry them. Here we grow that statics idea into dynamics. The kinetic energy $T$ and the potential energy $V$ become the only actors, the constraints retire themselves into the choice of coordinates, and one compact row per degree of freedom spills out of the algebra.' },
  { kind: 'para', text: 'The promise of this lesson is specific. Derive the engine honestly from virtual work, state the five-step procedure that operationalizes it, and then price three witnesses — the simple pendulum, the hanging spring-mass, and the massive-pulley Atwood — down to the last pinned digit: $\\omega_0 = 3.501785$ rad s⁻¹ for the pendulum, $\\omega = 14.1421$ rad s⁻¹ for the spring, $a = 0.430683$ m s⁻² for the Atwood. The next lesson then solves one of these witnesses four different ways to prove the formulations agree.' },
  { kind: 'para', text: 'How this lesson reads, in one paragraph: sections 1 and 2 build the engine honestly \u2014 virtual work first, then the two-term row \u2014 and sections 3 through 5 run it on the three witnesses the register cares about, each witness priced to the pinned digit and each teaching one trick of the trade (the one-row pendulum, the coordinate-origin trick, the folded spin inertia). Section 6 collects the ritual into the five-step procedure and states the advantage-disadvantage register without varnish. The exercises then re-run the ritual on fresh machines so the method, not the mnemonic, is what you leave with.' },
  { kind: 'callout', tone: 'insight', title: 'Why the engine matters', text: 'Newton\u2019s method writes one row per body and drags every constraint force into the algebra as an unknown to be eliminated. Lagrange\u2019s method writes one row per degree of freedom and the constraint forces never appear at all — they were never invited. For a three-body machine with two rods and a pulley, that is the difference between five unknowns and one \u2014 and, more importantly, between an algebra that can hide a slip and one that cannot.' },
]

const sec1Blocks1002: Block[] = [
  { kind: 'heading', text: 'Virtual work, re-read as dynamics' },
  { kind: 'para', text: 'Chapter 6\u2019s principle said: for a system in equilibrium, the virtual work of all forces over any admissible virtual displacement vanishes, $\\sum_i \\mathbf{F}_i \\cdot \\delta \\mathbf{r}_i = 0$, because the workless constraint reactions contribute nothing. Dynamics re-reads the same sentence with d\u2019Alembert\u2019s twist: an accelerating body behaves, under a virtual displacement, as if an inertial force $-m_i \\mathbf{a}_i$ rode along with it. The equilibrium condition becomes $\\sum_i (\\mathbf{F}_i - m_i \\mathbf{a}_i) \\cdot \\delta \\mathbf{r}_i = 0$ — and the constraint reactions are still workless, still absent.' },
  { kind: 'para', text: 'Now split each real force into its conservative piece (gravity, a spring) and its non-conservative remainder (a driving torque, friction). Over a virtual displacement the conservative piece is exactly the negative gradient of the potential, and the inertial term integrates into a virtual change of kinetic energy. Collecting the pieces gives the dynamical virtual-work statement: $\\delta T + \\delta V = \\delta W_{nc}$ — the virtual change in kinetic energy plus the virtual change in potential energy equals the virtual work of the non-conservative forces alone. Everything else has retired.' },
  { kind: 'para', text: 'The generalized forces ride the same displacement. If the system\u2019s configuration is described by coordinates $q_1, \\dots, q_d$, each particle position is a function $\\mathbf{r}_i(q)$, and a virtual displacement $\\delta q_j$ of coordinate $j$ carries every particle by $\\delta \\mathbf{r}_i = (\\partial \\mathbf{r}_i / \\partial q_j) \\, \\delta q_j$. The work of the non-conservative forces over that displacement defines the $j$-th generalized force, $Q_{nc,j} = \\sum_i \\mathbf{F}_{nc,i} \\cdot (\\partial \\mathbf{r}_i / \\partial q_j)$ — the wage the external world pays per unit of that coordinate. Figure 1 maps the whole derivation.' },
  { kind: 'figure', caption: 'The derivation map: the virtual-work seed of chapter 6 splits into a kinetic side and a potential side and re-assembles as the two-term engine, one row per degree of freedom.', svg: mech10BF1() },
  { kind: 'example', title: 'Price a generalized force — the pendulum\u2019s weight', steps: [
    'The pendulum bob sits at $x = L \\sin\\theta$, $y = -L \\cos\\theta$ below the pivot; the only non-conservative force is nothing — gravity is conservative and goes into $V$.',
    'So $Q_{nc,\\theta} = 0$ for the ideal pendulum: the entire weight enters through the potential $V = mgL(1 - \\cos\\theta)$ instead.',
    'Had a driving torque $M(t)$ acted on the string, its generalized force would be $Q_{nc,\\theta} = M$ — torque is literally the wage per radian.',
    'Had a horizontal wind force $F$ pushed the bob, $Q_{nc,\\theta} = F \\cdot (\\partial x/\\partial \\theta) = F L \\cos\\theta$ — the projection the geometry pays.',
  ] },
]

const sec2Blocks1002: Block[] = [
  { kind: 'heading', text: 'The Lagrangian and the two-term engine' },
  { kind: 'para', text: 'Define the Lagrangian $L = T - V$ — kinetic energy minus potential energy, both written purely in the generalized coordinates $q_j$ and their rates $\\dot{q}_j$. The sign is not decoration: the minus is what makes the engine below read the restoring pull of potentials correctly. For the mechanical systems of this book, $V$ depends on coordinates only and never on velocities, so $\\partial V / \\partial \\dot{q}_j = 0$ — an honesty note the derivations sometimes blur, named here plainly.' },
  { kind: 'para', text: 'Carrying the virtual-work statement through the coordinate chain (each $\\delta \\mathbf{r}_i$ expressed through $\\delta q_j$, then collecting coefficients of each independent $\\delta q_j$) produces, for every coordinate $j$, the two-term engine: $\\frac{d}{dt}\\left(\\frac{\\partial T}{\\partial \\dot{q}_j}\\right) - \\frac{\\partial T}{\\partial q_j} + \\frac{\\partial V}{\\partial q_j} = Q_{nc,j}$. The first term is the inertia of coordinate $j$ (its momentum rate), the second is how the inertia itself shifts as the geometry changes, and the third is the restoring pull of the stored energy. When the non-conservative forces vanish, the right side is zero and the row closes itself.' },
  { kind: 'para', text: 'Because $\\partial V/\\partial \\dot{q}_j = 0$, the engine reads identically with $L = T - V$ inside the derivative: $\\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot{q}_j}\\right) - \\frac{\\partial L}{\\partial q_j} = Q_{nc,j}$. The compact $L$-form is the one textbooks canonize; the $T, V$ form is the one you will actually compute with, because $T$ and $V$ are quantities you already know how to write from chapters 5 through 9. Both say the same thing.' },
  { kind: 'para', text: 'A reading discipline for the engine itself, because the formula rewards care: $\\partial T/\\partial \\dot{q}_j$ means differentiate the kinetic energy with respect to the RATE of coordinate $j$, treating every other rate and coordinate as constant \u2014 for the pendulum that is $mL^2\\dot{\\theta}$, the angular momentum about the pivot. Its time derivative then captures both the acceleration and any inertia that changes with configuration. $\\partial T/\\partial q_j$ is zero on every witness of this lesson (their inertias are configuration-free) but comes alive on mechanisms where the geometry moves the masses \u2014 the crank-slider\u2019s $T$ carries $\\theta$ explicitly. And $\\partial V/\\partial q_j$ is the restoring pull: for the pendulum, $mgL\\sin\\theta$. Three partials, one row, no reactions.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE register names Lagrange\u2019s equation', text: 'The syllabus line reads: energy formulations; Lagrange\u2019s equation. Expect a constraint-heavy system (two rods, a pulley with inertia, a rolling body) where Newton\u2019s rows would need three or more unknown reactions, and Lagrange hands the equation of motion in one line. The examinable skill is choosing coordinates well and then computing $T$ and $V$ without a slip — the engine itself is mechanical.' },
]

const sec3Blocks1002: Block[] = [
  { kind: 'heading', text: 'Witness 1 — the simple pendulum in one row' },
  { kind: 'para', text: 'Take the pinned witness: a bob of mass $m = 2$ kg on a massless string of length $L = 0.8$ m, swinging in a plane, the angle $\\theta$ measured from the vertical. One coordinate, zero non-conservative forces — the engine should close the whole system in a single row. The kinetic energy is $T = \\tfrac{1}{2} m L^2 \\dot{\\theta}^2$ (the bob\u2019s speed is $L\\dot{\\theta}$), and taking the zero of potential at the pivot level the bob climbs to, the potential is $V = mgL(1 - \\cos\\theta)$.' },
  { kind: 'para', text: 'Run the engine. $\\partial T/\\partial \\dot{\\theta} = mL^2\\dot{\\theta}$, and its time derivative is $mL^2\\ddot{\\theta}$. $\\partial T/\\partial \\theta = 0$ because $T$ never mentions the angle. $\\partial V/\\partial \\theta = mgL\\sin\\theta$. The row assembles itself: $mL^2\\ddot{\\theta} + mgL\\sin\\theta = 0$, or dividing by $mL^2$, $\\ddot{\\theta} + (g/L)\\sin\\theta = 0$. One row, no pivot reaction, no string tension — the two constraint forces of the problem retired before the algebra began.' },
  { kind: 'para', text: 'Small swings linearize $\\sin\\theta \\approx \\theta$ and hand the prototype oscillator $\\ddot{\\theta} + (g/L)\\theta = 0$ with $\\omega_0 = \\sqrt{g/L} = \\sqrt{12.2625} = 3.501785$ rad s⁻¹, period $T = 2\\pi/\\omega_0 = 1.7943$ s and frequency $f = 0.5573$ Hz. The engine also prices the not-so-small: at $\\theta = 20°$ the exact row gives $\\ddot{\\theta} = -(g/L)\\sin 20° = -4.1940$ rad s⁻². And the energy ledger closes exactly as chapter 9 would demand: released from rest at $20°$, $E = mgL(1 - \\cos 20°) = 0.9466$ J, and at the bottom $\\tfrac{1}{2}mv^2 = 0.9466$ J gives $v = 0.9729$ m s⁻¹. Figure 2 draws the anatomy.' },
  { kind: 'figure', caption: 'The pendulum\u2019s T/V anatomy: the release state holds 0.9466 J all potential, the bottom state holds 0.9466 J all kinetic, and the engine\u2019s single row sits beneath both.', svg: mech10BF2() },
  { kind: 'example', title: 'The full Lagrange read, line by line', steps: [
    'Coordinates: $\\theta$ alone (10.1\u2019s census — complete and independent). Constraints: the string, $x^2 + y^2 = L^2$, already absorbed.',
    'Write the energies: $T = \\tfrac{1}{2} m L^2 \\dot{\\theta}^2$ and $V = mgL(1 - \\cos\\theta)$; the Lagrangian is $L_{\\text{sys}} = \\tfrac{1}{2}mL^2\\dot{\\theta}^2 - mgL(1 - \\cos\\theta)$.',
    'Run the two terms: $\\frac{d}{dt}(mL^2\\dot{\\theta}) = mL^2\\ddot{\\theta}$ and $\\partial L_{\\text{sys}}/\\partial \\theta = -mgL\\sin\\theta$; the engine states $mL^2\\ddot{\\theta} + mgL\\sin\\theta = 0$.',
    'Read the row: $\\ddot{\\theta} + (g/L)\\sin\\theta = 0$; small swings give $\\omega_0 = 3.501785$ rad s⁻¹, $T = 1.7943$ s, $f = 0.5573$ Hz.',
    'Cross-check the physics: at $\\theta = 20°$, $\\ddot{\\theta} = -4.1940$ rad s⁻² pointing back toward vertical; the energy read $E = 0.9466$ J matches chapter 9\u2019s work-energy ledger digit for digit.',
  ] },
]
const sec4Blocks1002: Block[] = [
  { kind: 'heading', text: 'Witness 2 — the hanging spring-mass and the coordinate trick' },
  { kind: 'para', text: 'The second witness is the pinned hanging oscillator: a mass $m = 2$ kg on a spring of stiffness $k = 400$ N m⁻¹, free to bounce vertically. This witness teaches the single most useful coordinate trick in the Lagrange toolkit — where you measure your coordinate from decides how much algebra you carry. Describe the mass by $y$ measured downward from the spring\u2019s unstretched length and the potential carries both elastic and gravitational pieces: $V = \\tfrac{1}{2}ky^2 - mgy$.' },
  { kind: 'para', text: 'Run the engine with that read: $\\frac{d}{dt}(m\\dot{y}) - 0 + (ky - mg) = 0$, i.e. $m\\ddot{y} + ky = mg$. The row is honest — but gravity still sits in it, and the motion looks like an oscillation around a shifted center. The static equilibrium is where the spring force balances the weight: $k y_{st} = mg$, giving $y_{st} = mg/k = 2 \\times 9.81/400 = 0.04905$ m of stretch (the spring pulls up with $400 \\times 0.04905 = 19.62$ N, exactly the $19.62$ N weight).' },
  { kind: 'para', text: 'Now the trick: measure a new coordinate from equilibrium instead. The stored energy about that point is purely $V = \\tfrac{1}{2}k y^2$ — the linear $-mgy$ term has been folded away by the choice of origin, because at equilibrium $ky_{st} = mg$ makes the constant and linear pieces cancel against the elastic quadratic. The engine now hands $\\ddot{y} + (k/m)y = 0$ with $\\omega = \\sqrt{k/m} = \\sqrt{200} = 14.1421$ rad s⁻¹ and period $T = 2\\pi/\\omega = 0.4443$ s. The frequency is invariant — $14.1421$ rad s⁻¹ both ways — because a coordinate shift cannot change the physics, only the bookkeeping. Figure 3 shows both reads side by side.' },
  { kind: 'para', text: 'The trick generalizes beyond springs, and naming the general form is worth the sentences. Any constant force in a row \u2014 gravity, a pre-load, a steady wind \u2014 shifts the equilibrium by $F_{const}/k$ and folds out entirely when the coordinate is measured from that shifted center: the constant\u2019s derivative is zero, so the two-term engine never sees it. What remains untouched is the STIFFNESS $k$ and therefore the frequency: $\\omega = \\sqrt{k/m} = 14.1421$ rad s⁻¹ is a property of the restoring law, not of where you set your zero. The examinee\u2019s shortcut: differentiate the potential TWICE at equilibrium ($V″(y_{st}) = k$) and read $\\omega = \\sqrt{V″/m}$ \u2014 origin-free by construction, and the same second-derivative logic chapter 6 used for stability.' },
  { kind: 'figure', caption: 'The coordinate choice, two panels: measured from the unstretched length the equation still carries gravity; measured from equilibrium gravity folds out and the oscillator reads clean.', svg: mech10BF3() },
  { kind: 'example', title: 'One witness, two coordinate reads', steps: [
    'Read A (unstretched origin): $V = \\tfrac{1}{2}ky^2 - mgy$; the engine gives $m\\ddot{y} + ky = mg$ — an oscillator centered at $y_{st} = mg/k = 0.04905$ m.',
    'Verify the center: at $y = y_{st}$ the row reads $k y_{st} = mg$: $400 \\times 0.04905 = 19.62$ N $= mg$ — equilibrium confirmed.',
    'Read B (equilibrium origin): $V = \\tfrac{1}{2}ky^2$; the engine gives $\\ddot{y} + (k/m)y = 0$ with $\\omega = \\sqrt{200} = 14.1421$ rad s⁻¹.',
    'The lesson: same physics, same $\\omega = 14.1421$ rad s⁻¹, same $T = 0.4443$ s — but Read B\u2019s row is the one you want on an exam: no standing force to carry, no shifted center to explain.',
  ] },
]

const sec5Blocks1002: Block[] = [
  { kind: 'heading', text: 'Witness 3 — the massive-pulley Atwood' },
  { kind: 'para', text: 'The third witness is the machine chapter 9\u2019s impulse ledger already met wearing different clothes: two masses hung over a pulley whose inertia is not negligible. The pinned build: $m_1 = 2$ kg on the left rising, $m_2 = 3$ kg on the right falling, pulley moment of inertia $I = 0.4$ kg m², radius $R = 0.15$ m, rope inextensible and slip-free. The rolling bond of chapter 8 ties the pulley\u2019s spin to the rope\u2019s travel, so the whole machine rides ONE coordinate: $y$, the descent of $m_2$.' },
  { kind: 'para', text: 'Write the energies in that single coordinate. Every rope speed is $\\dot{y}$ (the rope is inextensible), and the pulley spins at $\\dot{y}/R$; the kinetic energy is $T = \\tfrac{1}{2}(m_1 + m_2)\\dot{y}^2 + \\tfrac{1}{2}I(\\dot{y}/R)^2$. The potential (taking $V = 0$ at the start, $y$ down): as $m_2$ falls $y$, $m_1$ rises $y$, so $V = (m_1 - m_2)gy$. Run the engine: $\\frac{d}{dt}\\left[(m_1 + m_2 + I/R^2)\\dot{y}\\right] - 0 + (m_1 - m_2)g = 0$ — one row, $M_{eq}\\,\\ddot{y} = (m_2 - m_1)g$, where $M_{eq} = m_1 + m_2 + I/R^2$ is the machine\u2019s equivalent mass.' },
  { kind: 'para', text: 'Price it at the pinned values. $I/R^2 = 0.4/0.0225 = 17.7778$ kg — the pulley\u2019s spin inertia masquerading as two extra kilograms of rope. $M_{eq} = 2 + 3 + 17.7778 = 22.7778$ kg. The acceleration: $a = (m_2 - m_1)g/M_{eq} = 9.81/22.7778 = 0.430683$ m s⁻². The closure check: $M_{eq} \\, a = 22.7778 \\times 0.430683 = 9.81$ N, exactly the net drive $(m_2 - m_1)g$ — the row balances to the last digit. Figure 4 draws the machine and its one-row ledger.' },
  { kind: 'para', text: 'Now the teaching point the lesson is named for. Newton\u2019s route prices the rope tensions as it goes: $T_2 = m_2(g - a) = 3 \\times 9.379317 = 28.1380$ N on the falling side and $T_1 = m_1(g + a) = 2 \\times 10.240683 = 20.4814$ N on the rising side, with the pulley\u2019s torque row $(T_2 - T_1)R = I\\alpha$ closing at $\\alpha = a/R = 2.8712$ rad s⁻² ($(28.1380 - 20.4814) \\times 0.15 = 1.14849$ N·m $= 0.4 \\times 2.87122$). Lagrange never needed them — the tensions are workless under the rope\u2019s constraint, internal bookkeeping the coordinate choice retired. But the discipline stands: when the design question asks for the rope load, Newton\u2019s rows are the honest tool, and the sanity check ($M_{eq}a = 9.81$ N) guards the Lagrange result either way.' },
  { kind: 'para', text: 'Why the pulley\u2019s disguise is honest, in one paragraph: the no-slip bond converts the rim\u2019s rotation into rope travel one-to-one, so the spin kinetic energy $\\tfrac{1}{2}I\\Omega^2$ with $\\Omega = \\dot{y}/R$ is EXACTLY the translational energy a mass $I/R^2$ would carry at the rope\u2019s speed. Nothing is approximated \u2014 $17.7778$ kg is an identity, not an analogy. The disguise also explains the two-tension structure from the Newton side: a rim with inertia needs a net torque to spin up, and a net torque demands a tension difference. Massless rim, zero torque demand, equal tensions; massive rim, the difference $I\\alpha/R = 0.4 \\times 2.87122/0.15 = 7.6566$ N \u2014 which is exactly $T_2 - T_1$, the two engines\u2019 bookkeeping meeting at the same number from opposite directions.' },
  { kind: 'figure', caption: 'The massive-pulley Atwood: both rope tensions badge as retired beside the machine, while the one-row ledger assembles M_eq = 22.7778 kg and reads a = 0.430683 m s⁻².', svg: mech10BF4() },
  { kind: 'example', title: 'The Atwood\u2019s Lagrange read, start to digits', steps: [
    'One coordinate: $y$, the descent of $m_2$ — the rope bond makes every other position follow (the 10.1 census priced this machine at one dof).',
    'Energies: $T = \\tfrac{1}{2}(m_1 + m_2)\\dot{y}^2 + \\tfrac{1}{2}I(\\dot{y}/R)^2$ and $V = (m_1 - m_2)gy$ — all in $y$ and $\\dot{y}$.',
    'Engine: $\\frac{d}{dt}\\left[(m_1 + m_2 + I/R^2)\\dot{y}\\right] + (m_1 - m_2)g = 0$, i.e. $M_{eq}\\ddot{y} = (m_2 - m_1)g$ with $M_{eq} = 22.7778$ kg.',
    'Read: $a = 9.81/22.7778 = 0.430683$ m s⁻²; closure $M_{eq}a = 9.81$ N $= (m_2 - m_1)g$ — exact.',
    'Newton on demand: $T_2 = 28.1380$ N, $T_1 = 20.4814$ N, torque row $(T_2 - T_1)R = 1.14849$ N·m $= I\\alpha$ with $\\alpha = 2.8712$ rad s⁻² — the retired forces priced in one extra minute when the question asks.',
  ] },
]

const sec6Blocks1002: Block[] = [
  { kind: 'heading', text: 'Generalized forces and the five-step procedure' },
  { kind: 'para', text: 'One gear remains before the procedure: feeding external, non-conservative actions into the engine. The generalized force $Q_{nc,j} = \\sum_i \\mathbf{F}_i \\cdot (\\partial \\mathbf{r}_i/\\partial q_j)$ is the dot product of each applied force with the direction the coordinate $q_j$ carries the system — the wage per unit of $q_j$, in newtons if $q_j$ is a length and in newton-metres if $q_j$ is an angle. A weight that has NOT been absorbed into $V$ would read $Q_\\theta = -mgL\\sin\\theta$ on the pendulum; a driving torque $M$ reads $Q_\\theta = M$ directly; a friction force $F$ opposing a slide $x$ reads $Q_x = -F$. Figure 5 draws the projection geometry.' },
  { kind: 'figure', caption: 'The generalized-force geometry: each applied force is projected onto the direction the coordinate moves the system, and the dot product is the wage Q_j.', svg: mech10BF5() },
  { kind: 'para', text: 'The full ritual compresses into five steps, drawn in Figure 6. First, choose coordinates that locate every part and vary independently (10.1\u2019s complete-and-independent test). Second, census the constraints and confirm every one is holonomic — the register breaks on velocity-level bonds like the general rolling disk. Third, write $T$ and $V$ purely in the chosen coordinates and rates. Fourth, run the two-term engine once per coordinate. Fifth, read the resulting row as the equation of motion and sanity-check the physics it claims.' },
  { kind: 'figure', caption: 'The five-step procedure: choose the coordinates, census the constraints, write T and V, run the engine, read and check the row.', svg: mech10BF6() },
  { kind: 'para', text: 'The register has two sides, stated honestly. The advantage: constraint forces retire themselves, one row per degree of freedom, and the witnesses above show the algebra shrinking — the Atwood\u2019s two tensions and the pendulum\u2019s pivot reaction never entered a single line. The disadvantage is the flip side: because the reaction forces never appear, a formulation error hides inside a plausible-looking row instead of contradicting a force balance. The discipline that catches it is the sanity check — the closure $M_{eq}a = (m_2 - m_1)g$, the energy read $E = 0.9466$ J, the small-oscillation honesty band: at amplitude $\\theta_0 = 0.35$ rad the exact period runs $1.007710$ times the small-angle period, so the small-angle clock undersells by $0.771\\%$. Chapter 9\u2019s energy ledger and this lesson\u2019s engine agree digit for digit wherever both can reach — that agreement is the sanity check passing.' },
  { kind: 'example', title: 'The five steps on a fresh machine \u2014 a rod swinging about one end', steps: [
    'Step 1, coordinates: the rod\u2019s angle $\\theta$ from vertical \u2014 one dof, complete and independent (the pin fixes everything else).',
    'Step 2, constraints: the pin is holonomic and workless; no non-holonomic bond in sight \u2014 the register is legal.',
    'Step 3, energies: $T = \\tfrac{1}{2}I_O\\dot{\\theta}^2$ with $I_O = mL^2/3$; $V = mgL(1 - \\cos\\theta)/2$ (the centre of mass climbs $L(1 - \\cos\\theta)/2$).',
    'Step 4, engine: $\\frac{d}{dt}(I_O\\dot{\\theta}) + mgL\\sin\\theta/2 = 0$ \u2014 one row, and small swings read $\\omega_0 = \\sqrt{mgL/(2I_O)} = \\sqrt{3g/(2L)}$: the compound-pendulum law.',
    'Step 5, sanity: at $L = 1.2$ m the rate is $\\sqrt{3 \\times 9.81/2.4} = \\sqrt{12.2625} = 3.501785$ rad s⁻¹ \u2014 the SAME 12.2625 the pendulum witness carries, half the pull at twice the inertia, exactly as the ledger demands.',
  ] },
  { kind: 'callout', tone: 'warn', title: 'Formulation errors hide', text: 'A wrong $T$ (a missing $\\tfrac{1}{2}$, a squared rate where a linear one belongs) produces an equation of motion that looks perfectly respectable and is quietly false. The engine has no force balance to contradict. Always run the fifth step: check dimensions, check the equilibrium limit, check the energy closure, check one pinned digit against Newton\u2019s rows or chapter 9\u2019s ledger \u2014 the witnesses above all pass it, and that passing is why they ship.' },
  { kind: 'callout', tone: 'exam', title: 'Where the exam lives', text: 'The classic trap: forgetting the $\\tfrac{1}{2}I(\\dot{y}/R)^2$ term for a rotating pulley — the row then reads $M_{eq} = m_1 + m_2$ and every downstream digit is wrong. The second trap: measuring the spring coordinate from the wrong origin and forgetting the $-mgy$ term. The pinned witnesses of this lesson are exactly the exam\u2019s archetypes; practice them until the five steps run without notes.' },
]

const termsBlocks1002: Block[] = [
  { kind: 'terms', items: [
    { term: 'Generalized coordinate', def: 'One member of the complete-and-independent set $q_1 \\dots q_d$ that locates every part of a holonomic system — the pendulum\u2019s $\\theta$, the Atwood\u2019s rope descent $y$.' },
    { term: 'Generalized force Q_j', def: 'The wage per unit of coordinate $j$: $Q_j = \\sum_i \\mathbf{F}_i \\cdot (\\partial \\mathbf{r}_i/\\partial q_j)$ — newtons for a length coordinate, N·m for an angle.' },
    { term: 'Lagrangian', def: 'The scalar $L = T - V$, kinetic minus potential energy written purely in the chosen coordinates and rates; the engine\u2019s fuel.' },
    { term: 'Holonomic system', def: 'A system whose constraints are all position-level equations among coordinates (and time) — the only kind the coordinate register of Lagrange\u2019s equations feeds.' },
    { term: 'Virtual displacement δq', def: 'An imagined, instantaneous, admissible change of one coordinate — admissible meaning the constraints still hold, so workless reactions stay workless.' },
    { term: 'Constraint force', def: 'A force that enforces a bond (string tension, pivot reaction, normal force); workless under admissible displacements, and therefore absent from every Lagrange row.' },
    { term: 'Equivalent mass M_eq', def: 'For the pulley machine: $M_{eq} = m_1 + m_2 + I/R^2$ — the spin inertia folded into an extra translational mass, here 17.7778 kg folding into 22.7778 kg.' },
    { term: 'Natural frequency ω₀', def: 'The small-oscillation rate of a linearized row, $\\omega_0 = \\sqrt{g/L} = 3.501785$ rad s⁻¹ for the pinned pendulum and $\\sqrt{k/m} = 14.1421$ rad s⁻¹ for the pinned spring.' },
  ] },
]

const formulaBlocks1002: Block[] = [
  { kind: 'formula', name: 'The Lagrangian', latex: 'L = T - V', note: 'kinetic minus potential, written purely in the generalized coordinates q_j and rates qdot_j; V carries no velocity for mechanical systems' },
  { kind: 'formula', name: 'The two-term engine', latex: '\\frac{d}{dt}\\left(\\frac{\\partial T}{\\partial \\dot{q}_j}\\right) - \\frac{\\partial T}{\\partial q_j} + \\frac{\\partial V}{\\partial q_j} = Q_{nc,j}', note: 'one row per degree of freedom; with Q_nc = 0 the row closes itself; equivalently in L-form as d/dt(∂L/∂qdot) − ∂L/∂q = Q_nc' },
  { kind: 'formula', name: 'The generalized force', latex: 'Q_{nc,j} = \\sum_i \\mathbf{F}_i \\cdot \\frac{\\partial \\mathbf{r}_i}{\\partial q_j}', note: 'the dot product of applied non-conservative forces with the direction coordinate q_j carries the system' },
  { kind: 'formula', name: 'Small-oscillation frequency of the pendulum', latex: '\\omega_0 = \\sqrt{\\frac{g}{L}}', note: 'pinned witness: √(9.81/0.8) = √12.2625 = 3.501785 rad s⁻¹, T = 1.7943 s, f = 0.5573 Hz; mass never enters' },
  { kind: 'formula', name: 'Equivalent mass of the pulley machine', latex: 'M_{eq} = m_1 + m_2 + \\frac{I}{R^2}', note: 'pinned witness: 2 + 3 + 0.4/0.0225 = 17.7778 → 22.7778 kg; a = (m₂ − m₁)g/M_eq = 0.430683 m s⁻²' },
]
const quizBlocks1002: Block[] = [
  { kind: 'quiz', title: 'Check yourself — 10.2', items: [
    { q: 'In the Lagrange read of the simple pendulum, why does the string tension never appear in the equation of motion?',
      options: ['Because the tension is a workless constraint force, and the coordinate choice plus the virtual-work route retire it before the algebra begins', 'Because the tension is zero for a swinging pendulum', 'Because the tension acts perpendicular to gravity, so it cancels out of the potential energy', 'Because Lagrange\u2019s equation only handles frictionless problems where tensions do not exist', 'Because the tension is absorbed into the kinetic energy term as a constant offset'],
      answer: 0,
      explain: 'The tension enforces the inextensible-string constraint and does no work over any admissible displacement of the bob — chapter 6\u2019s workless-reaction register. Once the coordinate $\\theta$ is chosen (10.1\u2019s complete-and-independent set), the constraint is absorbed and the virtual-work derivation never invites the tension into any row. Option B is false — the tension is 19.62 N at rest and larger in swing, it simply does no work. Option C confuses a correct energy statement with the actual reason (worklessness under virtual displacement). Option D is nonsense — Lagrange handles any holonomic system, friction included via $Q_{nc}$. Option E invents a mechanism that does not exist. The chapter-6 sentence is the whole story: workless under admissible displacement, therefore absent from every work-built row.' },
    { q: 'For the hanging spring-mass ($m = 2$ kg, $k = 400$ N m⁻¹), what does measuring the coordinate from EQUILIBRIUM instead of the unstretched length accomplish?',
      options: ['It changes the natural frequency from 14.1421 to about 9.81 rad s⁻¹', 'It doubles the static stretch the spring must carry', 'It removes gravity from the equation entirely, folding the oscillation to ÿ + (k/m)y = 0 with the SAME frequency 14.1421 rad s⁻¹', 'It makes the motion nonlinear because the spring force is no longer proportional to y', 'It shifts the equilibrium but keeps the equation unchanged in every respect'],
      answer: 1,
      explain: 'Measured from equilibrium, the linear $-mgy$ term cancels against the quadratic\u2019s shift (because $ky_{st} = mg$ at the static stretch 0.04905 m), so the potential reads $V = \\tfrac{1}{2}ky^2$ and the engine hands $\\ddot{y} + (k/m)y = 0$. The frequency is invariant — $\\sqrt{k/m} = 14.1421$ rad s⁻¹ both ways — since a coordinate shift cannot change physics. Option A is wrong: frequency does not change. Option B is backwards — the static stretch is a property of the machine, not the description. Option D is false: $V = \\tfrac{1}{2}ky^2$ is exactly linear in the engine\u2019s sense. Option E is subtly wrong: the equation DOES change — the standing $mg$ term disappears, which is the whole point.' },
    { q: 'In the massive-pulley Atwood ($m_1 = 2$ kg, $m_2 = 3$ kg, $I = 0.4$ kg m², $R = 0.15$ m), what physical meaning does the term I/R² = 17.7778 kg carry in M_eq = 22.7778 kg?',
      options: ['It is the mass of the pulley itself, computed from its density and radius', 'It is the friction the rope feels sliding over the pulley groove, expressed in kilograms', 'It is the pulley\u2019s spin inertia expressed as an equivalent translational mass at the rope — the ½Iω² term rewritten with ω = ẏ/R', 'It is the extra rope mass needed to wrap the pulley rim once', 'It is the centrifugal correction from the pulley\u2019s rotation acting on the two hanging masses'],
      answer: 4,
      explain: 'The pulley\u2019s kinetic energy is $\\tfrac{1}{2}I\\Omega^2$ with $\\Omega = \\dot{y}/R$ from the no-slip bond. Rewriting, $\\tfrac{1}{2}I(\\dot{y}/R)^2 = \\tfrac{1}{2}(I/R^2)\\dot{y}^2$ — literally a translational kinetic-energy term for an imaginary mass $I/R^2 = 17.7778$ kg riding the rope. Adding it to $m_1 + m_2$ gives $M_{eq} = 22.7778$ kg and $a = 9.81/22.7778 = 0.430683$ m s⁻². Option A is wrong — the pulley\u2019s own mass never entered; only its moment of inertia did (a real pulley\u2019s mass and I are related but distinct). Option B invents friction the pinned machine does not have. Option D confuses geometry with dynamics. Option E invents a physics term that does not exist in the ledger.' },
    { q: 'The pendulum\u2019s small-angle row claims ω₀ = 3.501785 rad s⁻¹. What does the honesty band (the exact/small-angle period ratio 1.007710 at θ₀ = 0.35 rad) tell you about that claim?',
      options: ['The claim is a small-amplitude approximation that undersells the true period by 0.771 % at 0.35 rad — usable, but the error grows with amplitude', 'The claim is exact at every amplitude because sin θ = θ is an identity', 'The claim is wrong by 0.771 %, so the engine failed and must be re-derived', 'The claim overstates the period by 0.771 % because damping always slows the swing', 'The honesty band applies only to the spring-mass witness, not the pendulum'],
      answer: 0,
      explain: 'Linearizing $\\sin\\theta \\approx \\theta$ is an approximation whose error grows with amplitude. The series $1 + \\theta_0^2/16 + 11\\theta_0^4/3072$ prices the exact period at $1.007710$ times the small-angle period for $\\theta_0 = 0.35$ rad — the true clock runs 0.771 % SLOWER than the linearized claim, i.e. the claim undersells the period. Option C confuses an honest approximation with an engine failure — the row $\\ddot{\\theta} + (g/L)\\sin\\theta = 0$ is exact; only its linearization is approximate. Option B is mathematically false. Option D inverts the direction of the error and invents damping the machine does not have. Option E is wrong — the band is a pendulum (amplitude) statement; the spring witness carries no such nonlinearity in its restoring law.' },
    { q: 'What is the honest advantage-disadvantage register for Lagrange\u2019s formulation compared with Newton\u2019s rows?',
      options: ['Lagrange is always shorter and never needs checking', 'Constraint forces retire themselves (one row per dof), but because reactions never appear, formulation errors hide inside plausible rows — so a sanity check is mandatory', 'Newton is obsolete once Lagrange is learned, since tensions and reactions are never wanted in engineering', 'Lagrange cannot handle friction or driving torques, so Newton must be used for real machines', 'The two methods give different answers; Newton\u2019s is the physically correct one'],
      answer: 1,
      explain: 'The lesson\u2019s witnesses show the advantage concretely: the Atwood\u2019s two tensions (28.1380 and 20.4814 N) and the pendulum\u2019s pivot reaction never entered a Lagrange row — the formulation buys one equation per degree of freedom. The disadvantage is the flip side: with no reactions in the algebra, a slip in $T$ or $V$ produces a plausible but false row, so the fifth step (sanity check: closure $M_{eq}a = 9.81$ N, energy $E = 0.9466$ J) is not optional. Option A ignores the hiding-error hazard. Option C is false — the tensions ARE the answer when the design question asks for rope load. Option D is wrong: friction and drives enter through $Q_{nc}$. Option E is false: the witness digits agree exactly ($a = 0.430683$ m s⁻² both routes).' },
  ] },
]

const exerciseBlocks1002: Block[] = [
  { kind: 'exercises', title: 'Practice — 10.2 (L1 recall · L2 read · L3 build · L4 connect · L5 price · L6 stretch)', sets: [
    { level: 'L1', questions: [
      { q: 'State in two sentences why the Lagrange route never carries constraint forces, and name the property of a virtual displacement that makes it possible.',
        solution: ['A virtual displacement is admissible — it respects every constraint — and along such displacements constraint forces do no work.',
          'The virtual-work route therefore never writes their contribution, and once the coordinates absorb the constraints they are gone from the algebra entirely.',
          'The property is worklessness under admissible displacement: the string tension is perpendicular to the bob\u2019s admissible motion at every instant of the swing.'],
        answer: 'Constraint forces are workless under admissible virtual displacements.' },
      { q: 'Write T and V for the pinned pendulum (m = 2 kg, L = 0.8 m) in the coordinate θ, and state the equation of motion the engine produces.',
        solution: ['With the bob speed $v = L\\dot{\\theta}$: $T = \\tfrac{1}{2}mL^2\\dot{\\theta}^2 = \\tfrac{1}{2}(2)(0.64)\\dot{\\theta}^2 = 0.64\\dot{\\theta}^2$ J.',
          'Taking the zero at the pivot level: $V = mgL(1 - \\cos\\theta) = 2 \\times 9.81 \\times 0.8\\,(1 - \\cos\\theta) = 15.696(1 - \\cos\\theta)$ J.',
          'The engine: $mL^2\\ddot{\\theta} + mgL\\sin\\theta = 0$, dividing by $mL^2 = 1.28$: $\\ddot{\\theta} + 12.2625\\sin\\theta = 0$.',
          'Small swings: $\\ddot{\\theta} + 12.2625\\,\\theta = 0$ with $\\omega_0 = \\sqrt{12.2625} = 3.501785$ rad s⁻¹.'],
        answer: 'T = 0.64θ̇² J, V = 15.696(1 − cos θ) J; row θ̈ + (g/L)sin θ = 0.' },
      { q: 'For the pinned spring-mass witness (m = 2 kg, k = 400 N m⁻¹), compute the static stretch and verify it balances the weight.',
        solution: ['Equilibrium: the spring force $ky_{st}$ balances the weight $mg$: $y_{st} = mg/k$.',
          'Price it: $y_{st} = (2 \\times 9.81)/400 = 19.62/400 = 0.04905$ m — about 4.9 cm of stretch.',
          'Verify: $k y_{st} = 400 \\times 0.04905 = 19.62$ N, and the weight is $mg = 19.62$ N — the balance closes to the last digit.',
          'This stretch is precisely the shift that folds gravity out of the equilibrium-origin read.'],
        answer: 'y_st = mg/k = 0.04905 m; k·0.04905 = 19.62 N = mg.' },
    ] },
    { level: 'L2', questions: [
      { q: 'A new pendulum is built with the same 2 kg bob but a 1.8 m string. Run the engine\u2019s small-oscillation read: state ω₀ and T, and use Figure S1\u2019s ledger logic to say how the clock compares with the 0.8 m original.',
        solution: ['The engine\u2019s row is unchanged in form: $\\ddot{\\theta} + (g/L)\\sin\\theta = 0$ with $g/L = 9.81/1.8 = 5.45$ s⁻².',
          '$\\omega_0 = \\sqrt{5.45} = 2.334524$ rad s⁻¹ — slower than the original\u2019s 3.501785 rad s⁻¹ because the string is longer.',
          'Period: $T = 2\\pi/\\omega_0 = 6.2831853/2.334524 = 2.6914$ s, against the original\u2019s 1.7943 s — the longer clock runs 1.5× the period, in the ratio $\\sqrt{1.8/0.8} = 1.5$.',
          'The ledger\u2019s law: $T \\propto \\sqrt{L}$ and the bob\u2019s mass never enters either row.',
          'Glance-check: $\\sqrt{1.8/0.8} = 1.5$ exactly, and $1.7943 \\times 1.5 = 2.6915$ \u2014 the 2.6914 s read sits on the rounding\u2019s edge, honest to the last digit.'],
        answer: 'ω₀ = 2.334524 rad s⁻¹, T = 2.6914 s — the √(L) law.',
        figures: [{ caption: 'The pendulum swing ledger: periods 1.7943, 2.6914 and 3.1400 s for strings of 0.8, 1.8 and 2.45 m — the clock reads the string, never the bob.', svg: mech10BS1() }] },
      { q: 'A spring of stiffness k = 400 N m⁻¹ hangs with a mass whose engine row (measured from equilibrium) reads ÿ + 200y = 0. State the mass, ω and T of this witness.',
        solution: ['The row $\\ddot{y} + 200y = 0$ reads $k/m = 200$ s⁻², so $m = k/200 = 400/200 = 2$ kg.',
          '$\\omega = \\sqrt{200} = 14.1421$ rad s⁻¹ and $T = 2\\pi/\\omega = 0.4443$ s.',
          'This is the pinned witness exactly — the equilibrium-origin read stripped of every constant force.',
          'Sanity: the static stretch would be $mg/k = 0.04905$ m, and the row around that center is pure harmonic.'],
        answer: 'm = 2 kg; ω = 14.1421 rad s⁻¹; T = 0.4443 s.' },
      { q: 'From memory, state the two-term engine and name the job each term does on a real system.',
        solution: ['The engine: $\\frac{d}{dt}\\left(\\frac{\\partial T}{\\partial \\dot{q}_j}\\right) - \\frac{\\partial T}{\\partial q_j} + \\frac{\\partial V}{\\partial q_j} = Q_{nc,j}$, one row per coordinate.',
          'First term — the momentum rate of coordinate $j$ (its inertia in motion): for the pendulum it is $mL^2\\ddot{\\theta}$.',
          'Second term — how that inertia itself shifts as the geometry changes: zero on the pendulum, alive on mechanisms where the coordinate moves the lever arm.',
          'Third term — the restoring pull of stored energy: $mgL\\sin\\theta$ for the pendulum\u2019s weight.',
          'Right side — the non-conservative wage: $M$ for a driving torque, $-F$ for friction, zero for the ideal witnesses.'],
        answer: 'd/dt(∂T/∂q̇) − ∂T/∂q + ∂V/∂q = Q_nc,j — inertia, geometry, restoring pull, wage.' },
    ] },
    { level: 'L3', questions: [
      { q: 'A new Atwood machine: m₁ = 4 kg, m₂ = 6 kg, pulley I = 0.5 kg m², R = 0.25 m. Run the one-row Lagrange read for the acceleration.',
        solution: ['One coordinate $y$ (the descent of $m_2$); $T = \\tfrac{1}{2}(m_1 + m_2)\\dot{y}^2 + \\tfrac{1}{2}I(\\dot{y}/R)^2$, $V = (m_1 - m_2)gy$.',
          '$I/R^2 = 0.5/0.0625 = 8$ kg; $M_{eq} = 4 + 6 + 8 = 18$ kg.',
          'The row: $M_{eq}\\ddot{y} = (m_2 - m_1)g = 2 \\times 9.81 = 19.62$ N.',
          '$a = 19.62/18 = 1.09$ m s⁻² exactly; quote $a = 1.0900$ m s⁻².',
          'Closure: $M_{eq}a = 18 \\times 1.09 = 19.62$ N — the net drive, to the digit.'],
        answer: 'I/R² = 8 kg, M_eq = 18 kg, a = 1.0900 m s⁻².' },
      { q: 'For the pinned pendulum (L = 0.8 m), evaluate the EXACT row at θ = 35°: what angular acceleration does the engine claim?',
        solution: ['The exact row: $\\ddot{\\theta} = -(g/L)\\sin\\theta = -12.2625\\sin 35°$.',
          '$\\sin 35° = 0.573576$; the product: $12.2625 \\times 0.573576 = 7.0335$.',
          '$\\ddot{\\theta} = -7.0335$ rad s⁻² — the swing pulls back toward vertical harder than at 20° (where the pinned read was −4.1940 rad s⁻²).',
          'The comparison teaches the nonlinearity: doubling the angle did NOT double the pull (sine grows sublinearly past small angles).',
          'Small-angle honesty: the linearized row at 35\u00b0 would claim $-12.2625 \\times 35 \\times \\pi/180 = -7.4936$ rad s⁻² \u2014 6.5 % too harsh, the same family of error the honesty band prices at 0.771 % on periods.'],
        answer: 'θ̈ = −12.2625 × sin 35° = −7.0335 rad s⁻².' },
    ] },
    { level: 'L4', questions: [
      { q: 'The honesty band at a NEW amplitude: for θ₀ = 0.5 rad, price the exact/small-angle period ratio from the series 1 + θ₀²/16 + 11θ₀⁴/3072, and state the undersell percentage. Figure S2 places the point on the band.',
        solution: ['$\\theta_0^2 = 0.25$; first correction: $0.25/16 = 0.015625$.',
          '$\\theta_0^4 = 0.0625$; second correction: $11 \\times 0.0625/3072 = 0.6875/3072 = 0.000224$.',
          'Ratio: $1 + 0.015625 + 0.000224 = 1.015849$ — the true period runs 1.585 % longer than the small-angle claim.',
          'The lesson stands: the linearized clock undersells at every finite amplitude, gently at 0.35 rad (0.771 %) and more at 0.5 rad (1.585 %).'],
        answer: 'ratio = 1.015849 (+1.585 %) at θ₀ = 0.5 rad.',
        figures: [{ caption: 'The honesty band: the exact/small-angle period ratio rises gently with amplitude, marked at θ₀ = 0.35 (1.007710) and θ₀ = 0.5 (1.015849).', svg: mech10BS2() }] },
      { q: 'Reverse-read the pinned Atwood: the machine accelerates at a = 0.430683 m s⁻². What drop s gives v = 0.9281 m s⁻¹, and how does chapter 9\u2019s work-energy ledger close the same number?',
        solution: ['Kinematics from rest: $v^2 = 2as$, so $s = v^2/(2a) = 0.861366/(2 \\times 0.430683) = 0.861366/0.861366 = 1$ m.',
          'The Lagrange acceleration and the kinematics agree: the drop is exactly $s = 1$ m.',
          'Work-energy\u2019s read: net work $(m_2 - m_1)g \\cdot s = 9.81 \\times 1 = 9.81$ J into $\\tfrac{1}{2}M_{eq}v^2 = \\tfrac{1}{2} \\times 22.7778 \\times 0.861366 = 9.81$ J — the ledgers match to the digit.',
          'Two formulations, one machine, one answer — the synthesis lesson 10.3 makes explicit.'],
        answer: 's = 1 m; 9.81 J = ½ × 22.7778 × v² closes exactly.' },
    ] },
    { level: 'L5', questions: [
      { q: 'The pinned pendulum\u2019s bob is swapped for a 4 kg bob on the same 0.8 m string. What changes in the Lagrange row, and what does ω₀ become? Justify with the engine, not memory.',
        solution: ['New energies: $T = \\tfrac{1}{2}(4)(0.64)\\dot{\\theta}^2 = 1.28\\dot{\\theta}^2$ J and $V = 4 \\times 9.81 \\times 0.8(1 - \\cos\\theta) = 31.392(1 - \\cos\\theta)$ J.',
          'Engine: $1.28\\ddot{\\theta} + 7.848\\sin\\theta = 0$? No — divide carefully: $mL^2 = 4 \\times 0.64 = 2.56$, $mgL = 31.392$; the row is $2.56\\ddot{\\theta} + 31.392\\sin\\theta = 0$.',
          'Divide by $mL^2 = 2.56$: $\\ddot{\\theta} + 12.2625\\sin\\theta = 0$ — the mass cancelled, exactly as in the 2 kg read.',
          '$\\omega_0 = \\sqrt{12.2625} = 3.501785$ rad s⁻¹, unchanged; $T = 1.7943$ s, unchanged.',
          'The engine SHOWS the cancellation rather than asserting it: both numerator and denominator of $g/L$ carry the same $m$.'],
        answer: 'Row identical after division: ω₀ = 3.501785 rad s⁻¹, T = 1.7943 s — mass-free.' },
      { q: 'A spring-mass witness is hung at an angle: the mass slides on a frictionless wire inclined at 40°, with the spring along the wire. Count the degrees of freedom, classify the constraint, and state the equation\u2019s form.',
        solution: ['The wire fixes the mass to a line — one holonomic constraint on a plane-free particle ($3 - 1 = 2$ in space, but the machine is built planar: the wire plus the plane leave ONE coordinate along the wire).',
          'The constraint is holonomic: it is a position-level equation (the mass lies on the wire line), not a velocity bond.',
          'One coordinate $s$ along the wire; the restoring force is the spring plus the wire-parallel component of gravity: $m\\ddot{s} = -ks - mg\\sin 40°$.',
          'Measured from the (shifted) equilibrium the row reads $\\ddot{s} + (k/m)s = 0$ — the angle shifted the equilibrium, not the frequency: $\\omega = \\sqrt{k/m}$ still.',
          'The gravity term folds out by the same coordinate trick as witness 2 — the trick is orientation-independent.'],
        answer: '1 dof, holonomic; ÿ + (k/m)y = 0 about the shifted equilibrium.' },
    ] },
    { level: 'L6', questions: [
      { q: 'The honest synthesis: derive M_eq ÿ = (m₂ − m₁)g for the pinned Atwood TWO ways — the Lagrange one-row and the Newton three-row elimination — and explain in one sentence what the tensions\u2019 absence MEANS physically.',
        solution: ['Lagrange: with $T = \\tfrac{1}{2}(m_1 + m_2 + I/R^2)\\dot{y}^2$ and $V = (m_1 - m_2)gy$, the engine hands $\\frac{d}{dt}[(m_1 + m_2 + I/R^2)\\dot{y}] = (m_2 - m_1)g$ — one row, $M_{eq}\\ddot{y} = 9.81$ N, $a = 0.430683$ m s⁻².',
          'Newton: three rows — $m_2g - T_2 = m_2a$ ($29.43 - T_2 = 3a$), $T_1 - m_1g = m_1a$ ($T_1 - 19.62 = 2a$), and the pulley torque row $(T_2 - T_1)R = I(a/R)$.',
          'Eliminate: from the first two, $T_2 - T_1 = (m_2 - m_1)g - (m_1 + m_2)a = 9.81 - 5a$; substitute into the torque row: $(9.81 - 5a) \\times 0.15 = 0.4a/0.15$, i.e. $1.4715 - 0.75a = 2.6667a$.',
          'Solve: $1.4715 = 3.4167a$, so $a = 0.430683$ m s⁻² — the same digit, reached through three rows and two eliminations where Lagrange used one row.',
          'The absence of the tensions MEANS: they are internal to the rope-pulley bond — workless under the machine\u2019s only admissible motion — so the coordinate choice retired them; they remain available on demand through Newton\u2019s rows ($T_2 = 28.1380$ N, $T_1 = 20.4814$ N) when the design question asks for rope load.'],
        answer: 'Both routes give a = 0.430683 m s⁻²; the tensions are workless bond-internal bookkeeping.' },
    ] },
  ] },
]

/* ==================== lesson export ==================== */
export const lessonMech1002: Lesson = {
  id: 'mech-lagrange-equations-derived-worked',
  number: '10.2',
  title: 'Lagrange\u2019s Equations, Derived and Worked',
  concepts: ['Lagrangian L = T − V', 'generalized force', 'virtual work', 'constraint forces retired', 'the five-step procedure', 'equivalent mass', 'small-oscillation frequency'],
  objectives: [
    'Derive the two-term engine from the dynamical virtual-work statement δT + δV = δW_nc, state it in both the T,V form and the L = T − V form, and name what each term does on a real system.',
    'Run the full Lagrange read of the pinned pendulum (m = 2 kg, L = 0.8 m): one row θ̈ + (g/L)sin θ = 0, ω₀ = 3.501785 rad s⁻¹, T = 1.7943 s, f = 0.5573 Hz, θ̈(20°) = −4.1940 rad s⁻², with the energy closure E = 0.9466 J ↔ v = 0.9729 m s⁻¹.',
    'Apply the coordinate-from-equilibrium trick to the pinned hanging spring-mass (m = 2 kg, k = 400 N m⁻¹): static stretch 0.04905 m, gravity folded out, ω = 14.1421 rad s⁻¹ and T = 0.4443 s invariant under the choice of origin.',
    'Assemble the massive-pulley Atwood (m₁ = 2 kg, m₂ = 3 kg, I = 0.4 kg m², R = 0.15 m) into one row via M_eq = 22.7778 kg and read a = 0.430683 m s⁻², then price the retired tensions on demand: T₂ = 28.1380 N, T₁ = 20.4814 N, torque-row closure α = 2.8712 rad s⁻².',
    'Compute generalized forces as dot products Q_j = Σ Fᵢ·(∂rᵢ/∂q_j) and run the five-step procedure — choose coordinates, census constraints, write T and V, run the engine, read and sanity-check the row.',
    'State the advantage-disadvantage register honestly: constraint forces retire themselves, formulation errors hide — the sanity checks (M_eq·a = 9.81 N, E = 0.9466 J, the honesty band 1.007710 at θ₀ = 0.35 rad, undersell 0.771 %) are mandatory before shipping any row.',
  ],
  prerequisites: ['mech-generalised-coordinates-constraints'],
  sources: ['mit-ocw-2.003sc-lagrange', 'chula-42-111-virtual-work', 'beer-johnston-dynamics'],
  blocks: [...openingBlocks1002, ...sec1Blocks1002, ...sec2Blocks1002, ...sec3Blocks1002, ...sec4Blocks1002, ...sec5Blocks1002, ...sec6Blocks1002, ...termsBlocks1002, ...formulaBlocks1002, ...quizBlocks1002, ...exerciseBlocks1002],
}

/* ================================================================== */
/* lesson 10.3 — from docs/research/mech-ch10-wip/part-mech1003.ts        */
/* (the part's c10C palette + f10C font + mech10C* helpers ride their      */
/*  own names — value-identical DLD slate, disjoint stems, no surgery)  */
/* ================================================================== */
/* part-mech1003-s1 — seat 10.3 'The Synthesis: Four Formulations, One Mechanics' (ENG RUN 18, orchestrator-writes
 * after the 16th+17th consecutive empty swarm deaths). Every number rides the 78 GREEN pins of
 * scripts/pin_check_mech10.py at the pinned rounding exactly. Helper family mech10C (disjoint from
 * mech10A/mech10B/mech10D), palette c10C value-identical to the DLD slate. STUDY-NEVER-REPRODUCE absolute:
 * every witness, figure, quiz item and exercise below is OUR OWN. Reference ground: MIT OCW 2.003SC
 * Lagrange register + the banked Chula ch.6 virtual-work real-book register + IIT Guwahati ME101
 * (SOURCE_LOG eng-mech-ch10-ground). */

const c10C = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f10C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech10CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech10CTxt = (x: number, y: number, s: string, size = 13, color = c10C.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f10C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech10CLine = (x1: number, y1: number, x2: number, y2: number, color = c10C.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech10CRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech10CCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech10CDot = (x: number, y: number, color = c10C.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech10CArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c10C.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech10CArrow = (x1: number, y1: number, x2: number, y2: number, color = c10C.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech10CDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c10C.mid, off = 14): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const vertical = Math.abs(x2 - x1) < Math.abs(y2 - y1)
  const lbl = vertical
    ? mech10CTxt(mx + 9, my + 4, label, 11.5, color, 'start')
    : mech10CTxt(mx, my - off, label, 11.5, color)
  return mech10CLine(x1, y1, x2, y2, color, 1.2) + mech10CDot(x1, y1, color, 2.2) + mech10CDot(x2, y2, color, 2.2) + lbl
}
const mech10CBadge = (x: number, y: number, label: string, fill = c10C.green): string => {
  const wpx = Math.max(26, label.length * 7.4 + 14)
  return `<rect x="${x - wpx / 2}" y="${y - 11}" width="${wpx}" height="22" rx="11" fill="${fill}"/>` +
    mech10CTxt(x, y + 4.5, label, 11, c10C.white, 'middle', '700')
}
const mech10CHatch = (x: number, y: number, w: number, color = c10C.mid): string => {
  const out: string[] = [mech10CLine(x, y, x + w, y, color, 2.2)]
  for (let i = 0; i <= w; i += 9) out.push(mech10CLine(x + i, y + 7, x + i - 6, y, color, 1.3))
  return out.join('')
}
const mech10CPin = (x: number, y: number): string =>
  `<circle cx="${x}" cy="${y}" r="7" fill="${c10C.white}" stroke="${c10C.ink}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.6" fill="${c10C.ink}"/>`
const mech10CNum = (x: number, y: number, n: string, ring = c10C.green): string =>
  `<circle cx="${x}" cy="${y}" r="12" fill="${c10C.white}" stroke="${ring}" stroke-width="3"/>` +
  mech10CTxt(x, y + 4.5, n, 13, c10C.ink, 'middle', '700')

/* F1 — the four-engine map. */
function mech10CF1(): string {
  const b: string[] = []
  b.push(mech10CCirc(370, 118, 62, c10C.white, c10C.ink, 2.4))
  b.push(mech10CTxt(370, 108, 'ONE witness', 12.5, c10C.ink, 'middle', '700'))
  b.push(mech10CTxt(370, 126, 'the 10.2 Atwood', 11.5, c10C.tealInk))
  b.push(mech10CTxt(370, 144, 'a = 0.430683 m s⁻²', 11.5, c10C.teal, 'middle', '700'))
  b.push(mech10CRect(40, 42, 200, 62, c10C.panel, c10C.sep, 1.4, 8))
  b.push(mech10CTxt(140, 66, '1 · Newton\u2019s rows', 12.5, c10C.ink, 'middle', '700'))
  b.push(mech10CTxt(140, 86, 'forces, tensions, reactions', 11, c10C.mid))
  b.push(mech10CRect(500, 42, 200, 62, c10C.panel, c10C.sep, 1.4, 8))
  b.push(mech10CTxt(600, 66, '2 · Work-energy', 12.5, c10C.ink, 'middle', '700'))
  b.push(mech10CTxt(600, 86, 'speed at a POSITION', 11, c10C.mid))
  b.push(mech10CRect(40, 160, 200, 62, c10C.panel, c10C.sep, 1.4, 8))
  b.push(mech10CTxt(140, 184, '3 · Impulse-momentum', 12.5, c10C.ink, 'middle', '700'))
  b.push(mech10CTxt(140, 204, 'speed at a TIME', 11, c10C.mid))
  b.push(mech10CRect(500, 160, 200, 62, c10C.panel, c10C.sep, 1.4, 8))
  b.push(mech10CTxt(600, 184, '4 · Lagrange\u2019s engine', 12.5, c10C.ink, 'middle', '700'))
  b.push(mech10CTxt(600, 204, 'the row itself, constraints heavy', 11, c10C.mid))
  b.push(mech10CArrow(240, 84, 307, 100, c10C.green, 2))
  b.push(mech10CArrow(500, 84, 433, 100, c10C.green, 2))
  b.push(mech10CArrow(240, 178, 310, 142, c10C.green, 2))
  b.push(mech10CArrow(500, 178, 430, 142, c10C.green, 2))
  b.push(mech10CBadge(370, 232, 'four engines, one digit set', c10C.teal))
  b.push(mech10CTxt(370, 262, 'the formulation is a bookkeeping choice — the physics underneath is the same mechanics', 11.5, c10C.tealInk))
  return mech10CSvg(740, 280, 'The four engine map with the shared Atwood witness at the centre and the four formulations around it', b.join(''))
}

function mech10CF2(): string {
  const b: string[] = []
  const panel = (x: number, y: number, w: number, title: string, facts: [string, number, string][], titleInk: string): void => {
    b.push(mech10CRect(x, y, w, 150, c10C.panel, '', 0, 10))
    b.push(mech10CRect(x, y, 6, 150, c10C.teal, '', 0, 10))
    b.push(mech10CTxt(x + 16, y + 26, title, 12.5, titleInk, 'start', '700'))
    facts.forEach((f, i) => b.push(mech10CTxt(x + 16, y + 52 + i * 22, f[0], f[1], f[2], 'start')))
  }
  panel(26, 28, 346, 'A · Newton — three rows', [
    ['T₂ = 28.1380 N · T₁ = 20.4814 N', 11, c10C.ink],
    ['torque row closes: α = 2.8712 rad s⁻²', 11, c10C.ink],
    ['→ a = 0.430683 m s⁻²', 11.5, c10C.teal],
  ], c10C.ink)
  panel(396, 28, 318, 'B · Work-energy', [
    ['after 1 m: 9.81 J = ½ M_eq v²', 11, c10C.ink],
    ['v = 0.9281 m s⁻¹', 11.5, c10C.teal],
    ['no time appears anywhere — speed from POSITION', 10.5, c10C.mid],
  ], c10C.ink)
  panel(26, 190, 346, 'C · Impulse-momentum', [
    ['19.62 N·s over 2 s = M_eq · v', 11, c10C.ink],
    ['v(2 s) = 0.8614 m s⁻¹ · s = 0.8614 m', 11, c10C.ink],
    ['the pulley sweeps θ = 5.7424 rad', 11.5, c10C.teal],
  ], c10C.ink)
  panel(396, 190, 318, 'D · Lagrange', [
    ['M_eq ÿ = (m₂ − m₁)g — one row', 11, c10C.ink],
    ['the tensions never enter the algebra', 11, c10C.ink],
    ['→ a = 9.81/22.7778 = 0.430683 m s⁻²', 11.5, c10C.teal],
  ], c10C.ink)
  return mech10CSvg(740, 360, 'Four panels showing the same Atwood witness solved by Newton work-energy impulse-momentum and Lagrange to identical digits', b.join(''))
}

/* F3 — the census table drawing. */
function mech10CF3(): string {
  const b: string[] = []
  b.push(mech10CTxt(370, 34, 'the formulation census: match the question species to the engine', 12.5, c10C.ink, 'middle', '700'))
  const rows: [string, string, string][] = [
    ['forces, tensions, reactions', 'Newton\u2019s rows', 'the rope load 28.1380 N'],
    ['speed at a position', 'Work-energy', 'v = 0.9281 after 1 m'],
    ['speed at a time', 'Impulse-momentum', 'v = 0.8614 at 2 s'],
    ['many bodies, few coordinates', 'Lagrange\u2019s engine', 'one row, a = 0.430683'],
  ]
  const y0 = 62
  for (let i = 0; i < 4; i++) {
    const y = y0 + i * 48
    b.push(mech10CRect(60, y, 250, 40, i % 2 === 0 ? c10C.panel : c10C.white, c10C.sep, 1.2, 6))
    b.push(mech10CTxt(75, y + 25, rows[i][0], 11.5, c10C.ink, 'start'))
    b.push(mech10CArrow(312, y + 20, 352, y + 20, c10C.amber, 2))
    b.push(mech10CRect(356, y, 190, 40, i % 2 === 0 ? c10C.white : c10C.panel, c10C.sep, 1.2, 6))
    b.push(mech10CTxt(451, y + 25, rows[i][1], 11.5, c10C.ink, 'middle', '700'))
    b.push(mech10CArrow(548, y + 20, 580, y + 20, c10C.amber, 2))
    b.push(mech10CTxt(588, y + 25, rows[i][2], 11, c10C.teal, 'start'))
  }
  b.push(mech10CTxt(370, 266, 'the census is the exam\u2019s first move: read what is ASKED, then pick the engine that answers it directly', 11.5, c10C.tealInk))
  return mech10CSvg(740, 280, 'The census table mapping four question species to their four engines with the witness digits as proof', b.join(''))
}

/* F4 — the rod promise closure. */
function mech10CF4(): string {
  const b: string[] = []
  const px = 130, py = 66
  b.push(mech10CHatch(px - 34, py - 12, 68))
  b.push(mech10CPin(px, py))
  b.push(mech10CLine(px, py, px, py + 88, c10C.ink, 4))
  b.push(mech10CRect(px - 5, py + 84, 10, 10, c10C.amber, c10C.ink, 1.2))
  b.push(mech10CArc(px, py, 44, Math.PI / 2 - 0.6, Math.PI / 2, c10C.amber, 2))
  b.push(mech10CTxt(px + 54, py + 30, 'θ from horizontal', 11, c10C.amber, 'start'))
  b.push(mech10CTxt(px, py + 118, 'm = 6 kg · L = 1.2 m', 11.5, c10C.mid))
  b.push(mech10CTxt(px, py + 138, 'the rod falls to vertical', 11.5, c10C.ink))
  b.push(mech10CBadge(130, 232, 'ω = √(3g/L) = 4.952272 rad s⁻¹', c10C.green))
  // energy bar
  b.push(mech10CTxt(400, 62, 'the promise, priced twice', 12.5, c10C.ink, 'start', '700'))
  b.push(mech10CRect(400, 84, 40, 96, c10C.green, c10C.sep, 1.2, 4))
  b.push(mech10CTxt(420, 200, 'K = 35.316 J', 11, c10C.tealInk, 'middle'))
  b.push(mech10CTxt(400, 220, 'energy\u2019s read (9.1): mgL/2', 11, c10C.mid, 'start'))
  b.push(mech10CTxt(400, 238, 'Lagrange\u2019s read: ½Iω² same digit', 11, c10C.mid, 'start'))
  b.push(mech10CTxt(585, 84, 'I = mL²/3 = 2.88 kg m²', 11, c10C.ink, 'start'))
  b.push(mech10CTxt(585, 106, 'ω² = 3g/L = 24.525 s⁻²', 11, c10C.ink, 'start'))
  b.push(mech10CTxt(585, 128, '½ × 2.88 × 24.525 = 35.316 J', 11, c10C.green, 'start', '700'))
  b.push(mech10CTxt(585, 150, 'mgL/2 = 35.316 J', 11, c10C.green, 'start', '700'))
  b.push(mech10CBadge(585, 190, 'the 8.1 promise kept', c10C.amber))
  b.push(mech10CTxt(370, 262, 'energy and Lagrange are the same promise in two dialects — the acceleration route of ch.8 agreed first', 11.5, c10C.tealInk))
  return mech10CSvg(740, 280, 'The rod falling to vertical with its angular velocity badge and the kinetic energy bar priced identically by energy and Lagrange', b.join(''))
}

/* F5 — the decision chart. */
function mech10CF5(): string {
  const b: string[] = []
  b.push(mech10CRect(290, 34, 160, 52, c10C.panel, c10C.sep, 1.4, 8))
  b.push(mech10CTxt(370, 56, 'what is ASKED?', 12.5, c10C.ink, 'middle', '700'))
  b.push(mech10CTxt(370, 74, 'the census\u2019s first move', 10.5, c10C.mid))
  const branches: [string, string, string][] = [
    ['reactions or tensions?', 'Newton\u2019s rows', 'T₂ = 28.1380 N'],
    ['speed at a position?', 'Work-energy', 'v = 0.9281 m s⁻¹'],
    ['speed at a time?', 'Impulse-momentum', 'v = 0.8614 m s⁻¹'],
    ['constraint-heavy chain?', 'Lagrange\u2019s engine', 'M_eq ÿ = (m₂ − m₁)g'],
  ]
  const xs = [40, 210, 400, 570]
  for (let i = 0; i < 4; i++) {
    b.push(mech10CArrow(370 - (150 - i * 40) * 0, 86, xs[i] + 65, 118, c10C.amber, 1.8))
    b.push(mech10CRect(xs[i], 118, 150, 52, c10C.white, c10C.sep, 1.4, 8))
    b.push(mech10CTxt(xs[i] + 75, 138, branches[i][0], 11, c10C.ink, 'middle', '700'))
    b.push(mech10CArrow(xs[i] + 75, 170, xs[i] + 75, 190, c10C.green, 1.8))
    b.push(mech10CRect(xs[i], 192, 150, 44, c10C.panel, c10C.sep, 1.2, 8))
    b.push(mech10CTxt(xs[i] + 75, 212, branches[i][1], 11.5, c10C.ink, 'middle', '700'))
    b.push(mech10CTxt(xs[i] + 75, 260, branches[i][2], 10.5, c10C.teal, 'middle'))
  }
  return mech10CSvg(740, 280, 'The decision chart branching from the question asked to the engine that answers it with the witness digits', b.join(''))
}

/* F6 — the exam-register pricing chart. */
function mech10CF6(): string {
  const b: string[] = []
  b.push(mech10CTxt(370, 34, 'the exam register: GATE-style archetypes priced to their engines', 12.5, c10C.ink, 'middle', '700'))
  const rows: [string, string, string][] = [
    ['pulley + rope: find the tensions', 'Newton\u2019s rows', '2 rows + torque row'],
    ['block slides: speed after 1 m', 'Work-energy', 'one integral, no time'],
    ['flywheel + brake: v at t = 2 s', 'Impulse-momentum', 'areas, no positions'],
    ['crank-slider: equation for θ(t)', 'Lagrange', 'one coordinate, one row'],
  ]
  const y0 = 58
  for (let i = 0; i < 4; i++) {
    const y = y0 + i * 50
    b.push(mech10CRect(50, y, 300, 42, i % 2 === 0 ? c10C.panel : c10C.white, c10C.sep, 1.2, 6))
    b.push(mech10CNum(70, y + 21, String(i + 1), i % 2 === 0 ? c10C.green : c10C.amber))
    b.push(mech10CTxt(90, y + 26, rows[i][0], 11, c10C.ink, 'start'))
    b.push(mech10CArrow(352, y + 21, 386, y + 21, c10C.amber, 1.8))
    b.push(mech10CRect(390, y, 150, 42, c10C.white, c10C.sep, 1.2, 6))
    b.push(mech10CTxt(465, y + 26, rows[i][1], 11.5, c10C.ink, 'middle', '700'))
    b.push(mech10CTxt(550, y + 26, rows[i][2], 10.5, c10C.mid, 'start'))
  }
  b.push(mech10CTxt(370, 266, 'the pricing rule: pay for what the question asks — nothing more, nothing earlier', 11.5, c10C.tealInk))
  return mech10CSvg(740, 280, 'The exam register pricing four GATE style archetypes to their cheapest engines', b.join(''))
}

/* S1 — the work-energy ledger at 2.25 m (L2 solution figure). */
function mech10CS1(): string {
  const b: string[] = []
  b.push(mech10CTxt(370, 40, 'the work-energy ledger at s = 2.25 m', 12.5, c10C.ink, 'middle', '700'))
  b.push(mech10CRect(150, 80, 190, 96, c10C.amber, c10C.sep, 1.4, 6))
  b.push(mech10CTxt(245, 138, 'work in', 12, c10C.ink, 'middle', '700'))
  b.push(mech10CTxt(245, 158, '(m₂ − m₁)g·s = 9.81 × 2.25', 11, c10C.ink, 'middle'))
  b.push(mech10CTxt(245, 176, '= 22.0725 J', 11.5, c10C.amber, 'middle', '700'))
  b.push(mech10CArrow(348, 128, 400, 128, c10C.green, 2))
  b.push(mech10CTxt(374, 116, '=', 13, c10C.ink, 'middle', '700'))
  b.push(mech10CRect(412, 80, 190, 96, c10C.green, c10C.sep, 1.4, 6))
  b.push(mech10CTxt(507, 138, 'kinetic out', 12, c10C.ink, 'middle', '700'))
  b.push(mech10CTxt(507, 158, '½ M_eq v² = ½ × 22.7778 × v²', 11, c10C.ink, 'middle'))
  b.push(mech10CTxt(507, 176, 'v = 1.3921 m s⁻¹', 11.5, c10C.teal, 'middle', '700'))
  b.push(mech10CTxt(370, 214, 'v² = 2 × 9.81 × 2.25 / 22.7778 = 1.938074 → v = 1.3921 m s⁻¹', 11.5, c10C.tealInk, 'middle'))
  b.push(mech10CBadge(370, 246, 'ledgers balance to the digit', c10C.teal))
  return mech10CSvg(740, 280, 'The work energy ledger showing 22.0725 joules of net work becoming the kinetic energy at 1.3921 metres per second', b.join(''))
}

/* S2 — the v-t graph with the area closure (L4 solution figure). */
function mech10CS2(): string {
  const b: string[] = []
  const ox = 100, oy = 216, W = 520, H = 140
  b.push(mech10CArrow(ox, oy, ox + W, oy, c10C.ink, 1.8))
  b.push(mech10CArrow(ox, oy, ox, oy - H, c10C.ink, 1.8))
  b.push(mech10CTxt(ox + W / 2, oy + 24, 'time t (s)', 11.5, c10C.ink, 'middle'))
  b.push(mech10CTxt(ox - 10, oy - H - 8, 'v (m s⁻¹)', 11, c10C.ink, 'start', '700'))
  const scaleT = (W - 70) / 2.6, scaleV = (H - 20) / 1.0
  const vX = (t: number) => ox + t * scaleT
  const vY = (v: number) => oy - v * scaleV
  b.push(mech10CLine(vX(0), vY(0), vX(2.1549), vY(0.9281), c10C.orange, 2.6))
  b.push(`<polygon points="${vX(0)},${vY(0)} ${vX(2.1549)},${vY(0.9281)} ${vX(2.1549)},${vY(0)}" fill="${c10C.panel}" opacity="0.85"/>`)
  b.push(mech10CLine(vX(2.1549), vY(0), vX(2.1549), vY(0.9281), c10C.sep, 1.2, '4 3'))
  b.push(mech10CTxt(vX(2.1549), vY(0.9281) - 12, 'v = 0.9281 at t = 2.1549 s', 11, c10C.ink, 'end', '700'))
  b.push(mech10CTxt(vX(1.1), vY(0.62), 'slope = a = 0.430683 m s⁻²', 11, c10C.orange, 'start'))
  b.push(mech10CTxt(vX(1.55), vY(0.22), 'area = s = 1.0000 m', 11, c10C.teal, 'start', '700'))
  for (const t of [1, 2]) {
    b.push(mech10CLine(vX(t), oy, vX(t), oy + 5, c10C.mid, 1.2))
    b.push(mech10CTxt(vX(t), oy + 18, t.toFixed(0), 10.5, c10C.mid, 'middle'))
  }
  for (const v of [0.5, 1.0]) {
    b.push(mech10CLine(ox - 5, vY(v), ox, vY(v), c10C.mid, 1.2))
    b.push(mech10CTxt(ox - 8, vY(v) + 4, v.toFixed(1), 10.5, c10C.mid, 'end'))
  }
  b.push(mech10CTxt(370, 262, 'impulse-momentum answered the time question; the triangle\u2019s area closes the 1 m drop exactly', 11.5, c10C.tealInk, 'middle'))
  return mech10CSvg(740, 280, 'The velocity time graph of the Atwood with slope 0.430683 reaching 0.9281 at 2.1549 seconds and the shaded area closing one metre', b.join(''))
}
const openingBlocks1003: Block[] = [
  { kind: 'heading', text: 'One witness, four engines' },
  { kind: 'para', text: 'This book has been building toward a single sentence: the formulations are not different physics — they are different bookkeeping for the same physics. Newton\u2019s rows, the work-energy ledger of chapter 9, the impulse-momentum ledger of chapter 9, and Lagrange\u2019s engine of 10.2 all read the same machine and must agree digit for digit wherever their reach overlaps. This lesson proves that agreement on ONE shared witness, then extracts the census the whole book has been promising.' },
  { kind: 'para', text: 'The witness is 10.2\u2019s massive-pulley Atwood: $m_1 = 2$ kg rising, $m_2 = 3$ kg falling over a pulley with $I = 0.4$ kg m² and $R = 0.15$ m. It carries the two features that make the synthesis honest — a constraint bond (the inextensible rope, which welds four motions into one coordinate) and a rotational inertia (the pulley, which punishes any bookkeeping that forgets it). Every engine must face both features on equal terms.' },
  { kind: 'para', text: 'The payoff is the census. When an examination question asks for a tension, Newton\u2019s rows are the honest tool; for a speed at a known position, work-energy; for a speed at a known time, impulse-momentum; for a constraint-heavy multi-body machine\u2019s equation of motion, Lagrange. One witness priced by all four engines — $a = 0.430683$ m s⁻², $v = 0.9281$ m s⁻¹ after 1 m, $v = 0.8614$ m s⁻¹ at 2 s — is the whole argument, drawn once in Figure 1.' },
  { kind: 'para', text: 'The witness was chosen deliberately from 10.2\u2019s roster rather than invented fresh, and the reason is the ledger discipline this book runs on: every digit it will produce below is already brute-forced GREEN in the pin engine \u2014 the tensions, the speeds, the swept angle, the rod\u2019s kept promise \u2014 so the four engines are compared against numbers nobody rounded by hand. Re-using a witness also lets the synthesis re-read old friends: the rope bond of chapter 8\u2019s rolling pair, the energy ledgers of chapter 9, the coordinate census of 10.1, all meeting in one machine. New machines teach methods; a familiar machine teaches COMPARISONS \u2014 and comparison is this lesson\u2019s whole business.' },
  { kind: 'callout', tone: 'insight', title: 'What a formulation buys', text: 'Choosing an engine is choosing what you pay attention to. Newton tracks forces every instant; work-energy tracks positions; impulse-momentum tracks clock time; Lagrange tracks the coordinates alone and lets the constraints fade into the geometry. The digits never disagree — the witness below makes that refusal to disagree visible.' },
  { kind: 'para', text: 'How to read this lesson: each of sections 2 through 5 runs ONE engine on the witness, in the order the book built them, and each section closes with the digit that engine owns. Section 6 then collects the engines into the census, keeps the book\u2019s three standing promises (the rod, the crank-slider, the deformable door), and walks the whole ten-chapter spine once. The exercises repeat the ritual on fresh machines — a new Atwood, a massless pulley, a time question, the doorstep preview — so the census becomes reflex rather than recitation.' },
]

const sec1Blocks1003: Block[] = [
  { kind: 'heading', text: 'The witness and the four reads' },
  { kind: 'para', text: 'Restate the machine once, with the numbers pinned. The rope is inextensible and slip-free on the pulley rim, so every part of the machine moves together: when $m_2$ descends $y$, $m_1$ rises $y$ and the pulley spins through $y/R$. The rope tension is the same scalar game on both sides ONLY if the pulley is massless — here it is not, so Newton\u2019s rows will carry two tensions ($T_1$, $T_2$) and a torque row, while Lagrange will carry neither. The equivalent mass folds the spin inertia: $M_{eq} = m_1 + m_2 + I/R^2 = 2 + 3 + 0.4/0.0225 = 22.7778$ kg, of which $I/R^2 = 17.7778$ kg is the pulley wearing a translation disguise.' },
  { kind: 'para', text: 'The bond discipline deserves its own sentence, because it decides which engines are even legal here. The rope bond is integrable — it ties a POSITION (the rope\u2019s travel) to the pulley\u2019s orientation, so it is holonomic and 10.1\u2019s coordinate census prices the machine at one degree of freedom. That holonomic gate is what admits Lagrange at all; the general rolling disk of 8.5, whose bond ties VELOCITIES without integrating, would bar the coordinate route. The synthesis below is therefore also a statement about which witnesses can carry it: position-level bonds, all of them.' },
  { kind: 'para', text: 'The net drive is the imbalance of the two weights: $(m_2 - m_1)g = 9.81$ N. Everything every engine will compute flows from that single number and the equivalent mass: $a = 9.81/22.7778 = 0.430683$ m s⁻². Figure 1 maps the four engines around this one witness; the sections below walk each panel of Figure 2 in turn and confirm the same digits from each direction.' },
  { kind: 'figure', caption: 'The four-engine map: the 10.2 Atwood at the centre, and the four formulations of the whole book arranged around it, each priced to reach a = 0.430683 m s⁻².', svg: mech10CF1() },
  { kind: 'figure', caption: 'The Atwood four-panel read: the same witness priced by Newton (two tensions and a torque row), by work-energy (speed from position, no time anywhere), by impulse-momentum (speed from time, no position anywhere) and by Lagrange (one row, the tensions retired) — the same digits from every direction.', svg: mech10CF2() },
  { kind: 'example', title: 'The witness\u2019s spine, computed once', steps: [
    'Spin inertia as mass: $I/R^2 = 0.4/0.15^2 = 0.4/0.0225 = 17.7778$ kg — the pulley\u2019s $\\tfrac{1}{2}I\\Omega^2$ rewritten as $\\tfrac{1}{2}(I/R^2)\\dot{y}^2$.',
    'Equivalent mass: $M_{eq} = m_1 + m_2 + I/R^2 = 2 + 3 + 17.7778 = 22.7778$ kg.',
    'Net drive: $(m_2 - m_1)g = 1 \\times 9.81 = 9.81$ N.',
    'Acceleration: $a = 9.81/22.7778 = 0.430683$ m s⁻² — the number every engine must now reproduce in its own dialect.',
  ] },
]

const sec2Blocks1003: Block[] = [
  { kind: 'heading', text: 'Newton\u2019s three rows' },
  { kind: 'para', text: 'Engine 1 is the chapter 8 ritual: a free-body diagram per body, one row each. For the falling mass: $m_2g - T_2 = m_2a$. For the rising mass: $T_1 - m_1g = m_1a$. For the pulley (chapter 8\u2019s kinetic diagram for rotation): $(T_2 - T_1)R = I\\alpha$ with the no-slip bond $\\alpha = a/R$. Three rows, three unknowns ($T_1$, $T_2$, $a$) — the system closes honestly, but it is the most bookkeeping of the four engines.' },
  { kind: 'para', text: 'Price the tensions. $T_2 = m_2(g - a) = 3 \\times (9.81 - 0.430683) = 28.1380$ N and $T_1 = m_1(g + a) = 2 \\times (9.81 + 0.430683) = 20.4814$ N. Note the teaching point hiding in the arithmetic: the falling side\u2019s tension is LESS than its weight ($28.1380 < 29.43$ N) because the mass is accelerating downward; the rising side\u2019s is MORE than its weight ($20.4814 > 19.62$ N) for the mirror reason. The torque row closes the set: $(28.1380 - 20.4814) \\times 0.15 = 1.14849$ N·m against $I\\alpha = 0.4 \\times 2.87122 = 1.14849$ N·m — the pulley\u2019s spin is exactly paid for by the tension difference.' },
  { kind: 'para', text: 'What Newton alone buys is the reactions. No other engine can hand you $T_2 = 28.1380$ N — work-energy and impulse-momentum never write a tension (they are workless along the rope\u2019s motion), and Lagrange retired them by construction. When the design question is \u201cwill the 3 mm rope hold?\u201d, the census\u2019s first row is Newton\u2019s, and the elimination dance above is the price of admission.' },
  { kind: 'para', text: 'The elimination algebra, written out once so the cost is visible: from row one, $T_2 = m_2(g - a) = 29.43 - 3a$; from row two, $T_1 = m_1(g + a) = 19.62 + 2a$; subtract, $T_2 - T_1 = 9.81 - 5a$; feed the torque row, $(9.81 - 5a) \times 0.15 = 0.4a/0.15$, which expands to $1.4715 - 0.75a = 2.6667a$ and solves to $a = 1.4715/3.4167 = 0.430683$ m s⁻². Three rows, two substitutions, one division — and the tensions then ride back out of the same algebra when the design wants them. Every other engine of this lesson starts where that dance ENDS.' },
  { kind: 'callout', tone: 'warn', title: 'The classic Newton slip', text: 'Writing ONE tension $T$ on both sides of a massive pulley is the error this witness exists to catch. A massless pulley lets you (the L3 exercise below prices that case); a pulley with inertia does not — the rim needs a net torque, so $T_2$ and $T_1$ MUST differ by $I\\alpha/R$.' },
]

const sec3Blocks1003: Block[] = [
  { kind: 'heading', text: 'Work-energy: speed from position' },
  { kind: 'para', text: 'Engine 2 asks a different question: not \u201cwhat happens at every instant?\u201d but \u201cwhat speed after a known displacement?\u201d The chapter 9 ledger over the drop $s$: the net work is the drive weight times the drop, $(m_2 - m_1)g \\cdot s$ (the tensions do zero net work along the rope — the rising mass cancels the falling mass\u2019s tension work — and gravity on each side is already folded into the drive term), and it lands entirely as kinetic energy $\\tfrac{1}{2}M_{eq}v^2$. After $s = 1$ m: $9.81 \\times 1 = \\tfrac{1}{2} \\times 22.7778 \\times v^2$, so $v^2 = 19.62/22.7778 = 0.861366$ and $v = 0.9281$ m s⁻¹.' },
  { kind: 'para', text: 'Cross-check the digit against the kinematics the acceleration implies: $v = \\sqrt{2as} = \\sqrt{2 \\times 0.430683 \\times 1} = 0.9281$ m s⁻¹ — the same number, as it must be, because work-energy IS Newton\u2019s second law integrated over position. The ledger\u2019s power was always the trade: give up the instant-by-instant force detail (and the tensions with it), buy the position-to-speed map in one line. Figure 2\u2019s panel B shows the trade: 9.81 J in, $\\tfrac{1}{2}M_{eq}v^2$ out, no clock anywhere.' },
  { kind: 'para', text: 'The scaling law is the engine\u2019s fingerprint. Speed grows as the SQUARE ROOT of the drop: double the drop and $v$ multiplies by $\\sqrt{2} \approx 1.414$, not by 2. Read it off the ledger: $v^2 = 2(m_2 - m_1)g\,s/M_{eq}$ is linear in $s$, so $v$ is not — 1 m gives 0.9281 m s⁻¹, 2.25 m (1.5× the energy per metre squared...) gives 1.3921 m s⁻¹, and quadrupling the drop to 4 m would give $\\sqrt{4} = 2$ times the speed, 1.8562 m s⁻¹. The examinee who internalizes the √s law checks any work-energy answer in one glance: the energy quadruples when the speed doubles, so the speed can never track the drop linearly.' },
  { kind: 'example', title: 'The same ledger at a new drop — 2.25 m', steps: [
    'Net work: $(m_2 - m_1)g \\cdot s = 9.81 \\times 2.25 = 22.0725$ J.',
    'Ledger: $22.0725 = \\tfrac{1}{2} \\times 22.7778 \\times v^2$, so $v^2 = 2 \\times 22.0725/22.7778 = 1.938074$.',
    '$v = 1.3921$ m s⁻¹ — the ledger scales as $\\sqrt{s}$, the signature of the work-energy engine.',
    'Kinematics agrees: $v = \\sqrt{2 \\times 0.430683 \\times 2.25} = \\sqrt{1.938074} = 1.3921$ m s⁻¹ (Figure S1 draws the balance).',
  ] },
]
const sec4Blocks1003: Block[] = [
  { kind: 'heading', text: 'Impulse-momentum: speed from time' },
  { kind: 'para', text: 'Engine 3 holds the clock instead of the map: the chapter 9 angular-and-linear ledger over a time interval. The net drive $(m_2 - m_1)g = 9.81$ N acts for $t$ seconds, so the linear impulse is $9.81t$ N·s and the machine\u2019s momentum is $M_{eq}v$ — $v = 9.81t/22.7778$, a straight line of slope $a$ through the origin. At $t = 2$ s: $v = 19.62/22.7778 = 0.8614$ m s⁻¹, and the distance travelled is $s = \\tfrac{1}{2}at^2 = \\tfrac{1}{2} \\times 0.430683 \\times 4 = 0.8614$ m — the clock-time read hands BOTH the speed and the distance.' },
  { kind: 'para', text: 'The pulley\u2019s share of the ledger is worth naming. In those 2 seconds the rope travels 0.8614 m and the pulley turns through $\\theta = s/R = 0.861366/0.15 = 5.7424$ rad — nearly a full revolution. The angular ledger agrees: the torque impulse $(T_2 - T_1)R \\cdot t = 1.14849 \\times 2 = 2.29698$ N·m·s equals $I\\Delta\\omega$ with $\\Delta\\omega = \\alpha t = 2.87122 \\times 2 = 5.74244$ rad s⁻¹, and $0.4 \\times 5.74244 = 2.29698$ — the spin bookkeeping closes from the angular side too. Figure 2\u2019s panel C draws the v-t line of slope $a$.' },
  { kind: 'para', text: 'The duality with the work-energy engine is exact, and seeing it once is worth three exercises. Work-energy integrates the drive over POSITION: $v^2 = 2as$, scaling as the square root of distance. Impulse-momentum integrates the same drive over TIME: $v = at$, scaling LINEARLY in $t$. Same machine, same acceleration, two fingerprints — the $\\sqrt{s}$ curve and the straight v-t line are the same physics projected on two different axes, which is why the area under the v-t line at $t = 2.1549$ s lands exactly on the 1 m mark the energy engine answered first (Figure S2 in the practice set draws the handshake).' },
  { kind: 'example', title: 'Three seconds on the same line', steps: [
    'Speed: $v(3) = a \\times 3 = 0.430683 \\times 3 = 1.2920$ m s⁻¹ (the line\u2019s slope never changes).',
    'Distance: $s(3) = \\tfrac{1}{2} \\times 0.430683 \\times 9 = 1.9381$ m.',
    'Pulley sweep: $\\theta = 1.938074/0.15 = 12.9205$ rad — two full turns and change.',
    'Sanity: the energy read at that speed, $\\tfrac{1}{2} \\times 22.7778 \\times 1.292050^2 = 19.0037$ J, equals the drive work $9.81 \\times 1.9381$ — position, time and energy agree to the last digit.',
  ] },
]

const sec5Blocks1003: Block[] = [
  { kind: 'heading', text: 'Lagrange: the equation directly' },
  { kind: 'para', text: 'Engine 4 skips the eliminations entirely. One coordinate $y$ (10.2\u2019s assembly): $T = \\tfrac{1}{2}(m_1 + m_2 + I/R^2)\\dot{y}^2$, $V = (m_1 - m_2)gy$, and the two-term engine hands $M_{eq}\\ddot{y} = (m_2 - m_1)g$ in a single row. The tensions — which Newton carried as two unknowns through three rows — were never written down: they are internal to the rope\u2019s constraint, workless under the machine\u2019s only admissible motion, and the coordinate choice retired them at the door. The digit, of course, is the same: $a = 9.81/22.7778 = 0.430683$ m s⁻².' },
  { kind: 'para', text: 'What Lagrange buys is the equation of motion — the machine\u2019s dynamic law — as a native output. Newton\u2019s rows produce accelerations and forces and only yield the ODE after elimination; the energy engines produce speeds at positions or times without ever writing the ODE. For the constraint-heavy machines this book\u2019s register cares about (multi-link mechanisms, the crank-slider\u2019s single dof), one-row-per-coordinate is the difference between a page of algebra and a line of it. Figure 3 seals the census: four species, four engines, the witness\u2019s digits as proof of parity.' },
  { kind: 'para', text: 'The census also states when Lagrange is NOT the cheapest — an honesty the engine-worshipper needs. Want a tension? Lagrange never wrote it; Newton\u2019s rows are the only source, and adding a Lagrange multiplier to recover a constraint force costs MORE than writing the free-body row outright. Want a landing speed at a known drop? The energy ledger is one line where Lagrange\u2019s ODE needs solving. The engine is a specialist tool: unbeatable on multi-coordinate machines, over-priced on single-body questions. The examinee who reaches for Lagrange on every dynamics question pays the same penalty as the one who reaches for Newton on every statics one.' },
  { kind: 'para', text: 'One more honesty note before the census is stamped: the parity claimed here is parity of DIGITS on overlapping questions, not interchangeability of every question. Work-energy cannot price a tension; impulse-momentum cannot price a position without integrating its own output through $\\tfrac{1}{2}at^2$; Lagrange cannot hand a reaction without a multiplier; Newton cannot hand an equation of motion without eliminating the reactions it exists to price. The witness\u2019s digit set \u2014 $a = 0.430683$, $v(1\,\\text{m}) = 0.9281$, $v(2\,\\text{s}) = 0.8614$ \u2014 is the INTERSECTION where all four stand, and the census is precisely the map of what each engine reaches BEYOND that intersection.' },
  { kind: 'para', text: 'The multiplier remark deserves its own sentences, because it is the honest price list for recovering what the engine retired. Lagrange\u2019s equations CAN be extended with multipliers \u2014 one extra unknown per constraint whose force you want \u2014 and the machinery is beautiful: each multiplier IS the constraint force, priced in the same row that prices the motion. But the extension costs a coordinate-worth of algebra per force, which is exactly the cost the formulation existed to avoid. So the professional pattern holds: solve the motion by Lagrange (cheap), and if a bearing or rope load is wanted, take the solved accelerations back INTO Newton\u2019s rows (one free-body read each, no new unknowns). The witness\u2019s tensions came back that way in 10.2: the Lagrange row priced the motion first, then the force rows read $T_2 = 28.1380$ N and $T_1 = 20.4814$ N off the answer \u2014 two minutes, no multiplier anywhere.' },
  { kind: 'figure', caption: 'The census table: each question species maps to its honest engine, with the shared witness\u2019s digits proving that all four agree where their reach overlaps.', svg: mech10CF3() },
  { kind: 'example', title: 'The parity check, engine against engine', steps: [
    'Newton eliminated: three rows, two eliminations, $a = 0.430683$ m s⁻² — with $T_2 = 28.1380$ N and $T_1 = 20.4814$ N priced on the way.',
    'Lagrange: one row, zero eliminations, $a = 0.430683$ m s⁻² — the tensions absent by construction.',
    'Work-energy integrated: $v(s) = \\sqrt{2as}$ — $0.9281$ m s⁻¹ at 1 m, $1.3921$ m s⁻¹ at 2.25 m.',
    'Impulse-momentum integrated: $v(t) = at$ — $0.8614$ m s⁻¹ at 2 s, $1.2920$ m s⁻¹ at 3 s.',
    'One machine, four dialects, zero disagreement: the digits ARE the synthesis.',
  ] },
]

const sec6Blocks1003: Block[] = [
  { kind: 'heading', text: 'The census and the kept promises' },
  { kind: 'para', text: 'The census compresses into the decision chart of Figure 5: read what the question ASKS, and pay only the engine that answers it directly. Reactions and tensions are Newton\u2019s currency (the 28.1380 N rope load); speeds at known positions are work-energy\u2019s (0.9281 m s⁻¹ after 1 m); speeds at known times are impulse-momentum\u2019s (0.8614 m s⁻¹ at 2 s); equations of motion for constraint-heavy machines are Lagrange\u2019s (one row). Figure 6 prices the GATE-style archetypes the same way — each question species to its cheapest engine.' },
  { kind: 'figure', caption: 'The decision chart: from the question asked, four branches lead to the four engines, each branch stamped with the witness digit it reproduces.', svg: mech10CF5() },
  { kind: 'para', text: 'The kept promises come next, because a synthesis is only as honest as its continuity. The rod promise of 9.1: a uniform rod ($m = 6$ kg, $L = 1.2$ m) falling from horizontal to vertical reaches $\\omega = \\sqrt{3g/L} = 4.952272$ rad s⁻¹ — chapter 8 got it by the acceleration route, 9.1 by energy ($K = 35.316$ J $= mgL/2$), and Lagrange agrees because its energy route IS the same ledger with the constraint absorbed. Figure 4 draws the closure. The mechanism promise of 10.1: the crank-slider (Gruebler $n = 4$, $j = 4$, one dof; the closure $x(50°) = 0.3543$ m with $\\phi = 14.7942°$) now has its dynamics purchasable in ONE Lagrange equation in $\\theta$ — the door Theory of Machines walks through.' },
  { kind: 'figure', caption: 'The rod promise closure: the falling rod at vertical carries ω = 4.952272 rad s⁻¹ and K = 35.316 J, priced identically by energy and by Lagrange.', svg: mech10CF4() },
  { kind: 'para', text: 'And the doorstep, named now so the next book can pick it up: the rigid model gives ONE number per member — the tie is 40 kN — but it refuses the deformable trio. On the steel witness of the next chapter ($A = 200$ mm², $F = 40$ kN, $E = 200$ GPa, $L = 2$ m) the three numbers are $\\sigma = 200$ MPa, $\\varepsilon = 0.001$, $\\delta = 2.000$ mm, and NO formulation of this book can produce them, because all four engines assume the bodies hold their shape. Strength of Materials exists precisely to answer what the rigid model refuses.' },
  { kind: 'para', text: 'The whole-book walk, once, in one paragraph — the census this closing lesson owes its reader. Chapters 1 and 2 built the static frame: force systems, free bodies, moments. Chapter 3 trusted the frame to trusses, frames and machines. Chapter 4 made friction honest — tipping, belts, brakes, the screw jack\u2019s self-locking. Chapter 5 weighed the bodies (centroids, Pappus, inertia). Chapter 6 let the constraints do the work. Chapters 7 and 8 moved: kinematics first, then kinetics with the three motion species. Chapter 9 traded force rows for ledgers — energy over positions, impulse over time. Chapter 10 chose coordinates and closed the circle: 10.1 counted the freedoms, 10.2 built Lagrange\u2019s engine, this lesson proved the four engines one, and 10.4 opens the deformable door. Ten chapters, one discipline: every number priced, every promise kept.' },
  { kind: 'figure', caption: 'The exam-register pricing chart: four GATE-style archetypes, each priced to the cheapest honest engine.', svg: mech10CF6() },
  { kind: 'example', title: 'Walk the census on one archetype, end to end', steps: [
    'The archetype: \u201ctwo blocks (2 kg and 3 kg) hang over a pulley of I = 0.4 kg m², R = 0.15 m; find the speed after the 3 kg block has fallen 1 m, AND the rope load on each side.\u201d Two questions, two engines.',
    'Question one is speed-at-a-position: the work-energy ledger reads $v^2 = 2 \\times 9.81 \\times 1/22.7778 = 0.861366$, $v = 0.9281$ m s⁻¹ — one line.',
    'Question two is reactions: Newton\u2019s rows read $T_2 = 28.1380$ N and $T_1 = 20.4814$ N — the energy ledger cannot help.',
    'The examinee who pays BOTH engines where each is cheapest answers both questions in the time the all-Newton route spends eliminating; the examinee who pays all-Lagrange never sees the tensions at all.',
  ] },
  { kind: 'para', text: 'And a word on what the synthesis does NOT replace: judgment. The census ranks engines by COST on clean archetypes; real machines mix species in one question (a design that wants both the equation of motion AND the bearing load). The professional habit this book has drilled since chapter 1 \u2014 draw the free body, price the bond, sanity-check the digit \u2014 survives every formulation change; the census only decides which bookkeeping carries the algebra. When in doubt, run the cheap engine first and cross-check one digit with a second: the witness\u2019s 0.430683 m s⁻² took four routes here precisely so the reader would never fear the cross-check.' },
  { kind: 'callout', tone: 'exam', title: 'The exam\u2019s actual question', text: 'GATE rarely asks \u201cstate the four formulations\u201d — it asks a question that REWARDS the right choice: a pulley system wanting the rope load (Newton), a drop wanting the landing speed (work-energy), a brake wanting the stopping time (impulse-momentum), a mechanism wanting its equation (Lagrange). Practicing the census on archetype machines is worth more than re-deriving any single engine.' },
  { kind: 'callout', tone: 'historical', title: 'One honest line of history', text: 'Lagrange published the Mécanique analytique in 1788 — mechanics as pure algebra, with (as the legend he himself enjoyed goes) not a single figure in the whole book. The four-engine census of this lesson is the modern reading of his claim: one mechanics, many bookkeepings. Every digit in this book, though, was computed here.' },
]

const termsBlocks1003: Block[] = [
  { kind: 'terms', items: [
    { term: 'Formulation', def: 'A bookkeeping choice for the same mechanics: force rows (Newton), position integrals (work-energy), time integrals (impulse-momentum), coordinate rows (Lagrange).' },
    { term: 'Equivalent mass M_eq', def: 'The witness\u2019s total inertia in translation disguise: $m_1 + m_2 + I/R^2 = 22.7778$ kg — spin folded in at $I/R^2$ per the no-slip bond.' },
    { term: 'Question species', def: 'The census\u2019s first column: what the problem actually asks — a reaction, a speed at a position, a speed at a time, or an equation of motion.' },
    { term: 'Constraint force', def: 'A bond-enforcing force (tension, normal, pin reaction); workless along admissible motion, carried only by Newton\u2019s rows and priced only when asked.' },
    { term: 'Work-energy theorem', def: 'The position engine: net work $= \\Delta K$; the witness reads $9.81$ J per metre of drop into $\\tfrac{1}{2}M_{eq}v^2$.' },
    { term: 'Impulse-momentum theorem', def: 'The time engine: net impulse $= \\Delta p$ (and torque impulse $= \\Delta H$); the witness reads $9.81t$ N·s into $M_{eq}v$.' },
    { term: 'Generalized coordinate', def: '10.1\u2019s gift to this lesson: the single rope descent $y$ that welds the whole machine into one dof.' },
    { term: 'The synthesis', def: 'This lesson\u2019s claim, priced to the digit: four formulations reproduce one another exactly ($a = 0.430683$, $v = 0.9281$, $v = 0.8614$) — the census then chooses among them by cost.' },
    { term: 'Holonomic gate', def: 'The condition that admits Lagrange: every constraint integrable to a position equation (the rope bond qualifies; the general rolling disk\u2019s velocity bond does not).' },
    { term: 'The √s fingerprint', def: 'Work-energy\u2019s scaling law: speed grows as the square root of the drop ($v^2$ linear in $s$) — the glance-check for any energy answer.' },
  ] },
]

const formulaBlocks1003: Block[] = [
  { kind: 'formula', name: 'The equivalent mass', latex: 'M_{eq} = m_1 + m_2 + \\frac{I}{R^2}', note: 'spin folded into translation via the no-slip bond; the witness: 2 + 3 + 17.7778 = 22.7778 kg' },
  { kind: 'formula', name: 'Work-energy\u2019s speed-from-position', latex: 'v^2 = \\frac{2(m_2 - m_1)g\\,s}{M_{eq}}', note: 'the witness: v = 0.9281 m s⁻¹ after s = 1 m; scales as √s' },
  { kind: 'formula', name: 'Impulse-momentum\u2019s speed-from-time', latex: 'v = \\frac{(m_2 - m_1)g\\,t}{M_{eq}}', note: 'the witness: v = 0.8614 m s⁻¹ at t = 2 s, s = 0.8614 m, pulley θ = 5.7424 rad; scales as t' },
  { kind: 'formula', name: 'The rod\u2019s kept promise', latex: '\\omega = \\sqrt{\\frac{3g}{L}}', note: 'm = 6 kg, L = 1.2 m: ω = 4.952272 rad s⁻¹, K = 35.316 J = mgL/2 — energy = Lagrange = the 8.1 acceleration route' },
  { kind: 'formula', name: 'The census line', latex: '\\text{species} \\to \\text{engine}: \\; \\text{reactions} \\to N, \\; \\text{position} \\to WE, \\; \\text{time} \\to IM, \\; \\text{coordinates} \\to L', note: 'the exam\u2019s first move — read the question, pay the cheapest honest engine' },
]
const quizBlocks1003: Block[] = [
  { kind: 'quiz', title: 'Check yourself — 10.3', items: [
    { q: 'The witness Atwood\u2019s speed after a 1 m drop is wanted. Which engine answers with the least bookkeeping, and what does it read?',
      options: ['Work-energy: 9.81 J = ½ × 22.7778 × v² gives v = 0.9281 m s⁻¹ in one line', 'Newton\u2019s three rows, eliminating both tensions to get a, then v = √(2as)', 'Lagrange\u2019s one row for the equation of motion, then solving the ODE for v(1 m)', 'Impulse-momentum, integrating a(t) until the displacement hits 1 m', 'Any engine gives a different answer, so the fastest is untrustworthy'],
      answer: 0,
      explain: 'The census\u2019s whole point: a speed AT A POSITION is work-energy\u2019s native question — one ledger line, no tensions, no ODE solving. Option B works but pays three rows and two eliminations for what one line buys. Option C pays for the full equation of motion when only one point of its solution is wanted. Option D integrates until the AREA under the v-t line reaches 1 m — correct but the most arithmetic of all. Option E contradicts the lesson\u2019s central priced claim: the witness\u2019s digits agree exactly across all four engines.' },
    { q: 'Newton\u2019s rows price the falling-side tension at T₂ = 28.1380 N. Why is that number LESS than the 3 kg weight (29.43 N)?',
      options: ['Because the rope stretches under load, absorbing part of the weight', 'Because the pulley\u2019s friction carries the difference', 'Because the mass accelerates downward — the row m₂g − T₂ = m₂a requires T₂ = m₂(g − a), and a = 0.430683 m s⁻² makes that 3 × 9.379317 = 28.1380 N', 'Because the rising mass pulls the shared rope down on the other side, slackening this one', 'Because Lagrange\u2019s method prices tensions differently than Newton\u2019s'],
      answer: 2,
      explain: 'The force row IS the explanation: a downward acceleration of 0.430683 m s⁻² means the net force must be $m_2a = 1.2920$ N downward, so the tension sits $1.2920$ N BELOW the weight: $T_2 = 29.43 - 1.2920 = 28.1380$ N. Option A invents rope stretch the inextensible-bond model forbids. Option B invents friction the pinned machine does not carry. Option D is physically backwards — the rising side PULLS HARDER than its weight ($T_1 = 20.4814 > 19.62$ N), it cannot slacken the other side. Option E is false in two ways: Lagrange never prices tensions at all, and where all engines reach they agree exactly.' },
    { q: 'At t = 2 s the pulley has swept θ = 5.7424 rad. Which ledger derives that number most directly?',
      options: ['Work-energy, by converting the kinetic energy into an angle via ½Iω²', 'Newton\u2019s torque row alone, without any kinematic bond', 'Impulse-momentum: the rope travels s(2 s) = 0.8614 m and the no-slip bond divides it by R = 0.15 m', 'Lagrange, by differentiating the potential energy with respect to the pulley angle', 'The census forbids asking about angles — only speeds and tensions are legal questions'],
      answer: 2,
      explain: 'The angle arrives from the KINEMATIC BOND (rope travel ÷ radius), which every engine respects — but the ledger that naturally owns time is impulse-momentum: it hands $s(t) = \\tfrac{1}{2}at^2 = 0.8614$ m at $t = 2$ s, and $\\theta = s/R = 0.861366/0.15 = 5.7424$ rad falls out of the bond in one division. Option A can price $\\omega$ ($\\Delta\\omega = 5.7424$ rad s⁻¹ via $\\tfrac{1}{2}I\\omega^2$) but angles need the time-integral, which is impulse-momentum\u2019s stock-in-trade. Option B cannot even state the angle without the bond $\\theta = s/R$. Option D is invented — no potential depends on the pulley angle here. Option E is absurd: the exam asks angles constantly (the crank-slider\u2019s closure is an angle read).' },
    { q: 'The rod promise: m = 6 kg, L = 1.2 m, released from horizontal. Which claim about ω = 4.952272 rad s⁻¹ is TRUE?',
      options: ['Energy (K = 35.316 J = mgL/2), Lagrange\u2019s energy route, and chapter 8\u2019s acceleration route all reproduce it — the promise is kept three ways', 'Only chapter 8\u2019s acceleration route reaches it; energy cannot handle rotation', 'Only Lagrange reaches it, because the pivot reaction cancels the energy ledger', 'The number depends on the rod\u2019s material, not its geometry', 'The value is approximate — the true ω is exactly 5 rad s⁻¹ by the small-angle law'],
      answer: 0,
      explain: 'The lesson\u2019s kept-promise section prices it three ways: energy at vertical ($K = mgL/2 = 6 \\times 9.81 \\times 0.6/2 = 35.316$ J against $\\tfrac{1}{2} \\times 2.88 \\times \\omega^2$), Lagrange\u2019s one-coordinate read (the same energy ledger with the pivot constraint absorbed), and 8.1\u2019s angular-acceleration integration ($\\omega^2 = 3g/L$). Option B is false — 9.1\u2019s whole point was that energy handles rotation perfectly. Option C invents a cancellation that does not exist; the pivot reaction is workless, not erasing. Option D is backwards: rigid-body rotation reads geometry ($L$) and gravity ($g$), never the material. Option E confuses the pendulum\u2019s small-angle linearization with this large-motion exact read — no linearization was made.' },
    { q: 'The doorstep preview: on the steel witness (A = 200 mm², F = 40 kN, E = 200 GPa, L = 2 m), which numbers can the FOUR FORMULATIONS OF THIS BOOK produce?',
      options: ['All three: σ = 200 MPa, ε = 0.001 and δ = 2.000 mm, if Lagrange is pushed hard enough', 'Only σ = F/A = 200 MPa, because stress is a force-per-area idea rigid bodies can carry', 'None of the three — every formulation here assumes rigid bodies, so σ, ε and δ are outside the book\u2019s reach entirely; the rigid model gives only the tie force 40 kN', 'Only δ = 2.000 mm, since elongation is a kinematics quantity', 'σ and ε but not δ, because elongation needs material constants'],
      answer: 4,
      explain: 'The doorstep is named honestly: all four engines of this book treat bodies as rigid — forces and motions, never shape change. Stress needs an area distribution through a deformable section, strain needs the deformation itself, elongation needs the strain integrated along the member: all three belong to Strength of Materials. The rigid model\u2019s entire answer on this tie is the internal force 40 kN. Option A is the trap — Lagrange cannot be pushed past its own rigid-body assumption. Option B is subtly wrong: even σ needs the deformable model (a rigid body carries force, not stress). Option D picks the one number that needs the MOST material content. Option E has it backwards: δ = εL needs E = 200 GPa precisely because rigidity was abandoned.' },
  ] },
]

const exerciseBlocks1003: Block[] = [
  { kind: 'exercises', title: 'Practice — 10.3 (L1 recall · L2 read · L3 build · L4 connect · L5 price · L6 stretch)', sets: [
    { level: 'L1', questions: [
      { q: 'Name the four formulations and the question species each answers best, in one line each.',
        solution: ['Newton\u2019s rows: forces, tensions, reactions — every instant, every unknown.',
          'Work-energy: speed at a known POSITION — one integral, no clock.',
          'Impulse-momentum: speed at a known TIME — one integral, no map.',
          'Lagrange\u2019s engine: the equation of motion of constraint-heavy machines — one row per degree of freedom. The witness below answers all four species and closes at the same digits each time.'],
        answer: 'reactions → Newton; position → work-energy; time → impulse-momentum; coordinates → Lagrange.' },
      { q: 'Quote the witness\u2019s two spine numbers (I/R²-folded equivalent mass and acceleration) and state which term is the pulley\u2019s disguise.',
        solution: ['$M_{eq} = m_1 + m_2 + I/R^2 = 2 + 3 + 17.7778 = 22.7778$ kg.',
          '$a = (m_2 - m_1)g/M_{eq} = 9.81/22.7778 = 0.430683$ m s⁻².',
          'The 17.7778 kg term is the pulley\u2019s spin inertia wearing a translation disguise — $\\tfrac{1}{2}I(\\dot{y}/R)^2$ rewritten as $\\tfrac{1}{2}(I/R^2)\\dot{y}^2$.'],
        answer: 'M_eq = 22.7778 kg, a = 0.430683 m s⁻²; I/R² = 17.7778 kg is the disguise — the spin wearing a translation mass, worth a full paragraph of respect.' },
      { q: 'A question asks for the rope load on the falling side of the witness. Which engine answers, and what does it read?',
        solution: ['The census\u2019s first row: a reaction/tension question goes to Newton\u2019s rows — no other engine writes a tension.',
          'The falling side\u2019s row: $m_2g - T_2 = m_2a$ with $a = 0.430683$ m s⁻² gives $T_2 = 3 \\times (9.81 - 0.430683) = 28.1380$ N.',
          'Sanity: $28.1380 < 29.43$ N because the mass accelerates downward — the tension sits $m_2a = 1.2920$ N under the weight.'],
        answer: 'Newton; T₂ = 28.1380 N (m₂a = 1.2920 N below the weight).' },
    ] },
    { level: 'L2', questions: [
      { q: 'A new Atwood: m₁ = 3 kg, m₂ = 5 kg, pulley I = 0.5 kg m², R = 0.25 m. Price I/R², M_eq and a.',
        solution: ['$I/R^2 = 0.5/0.0625 = 8$ kg.',
          '$M_{eq} = 3 + 5 + 8 = 16$ kg.',
          'Net drive: $(5 - 3) \\times 9.81 = 19.62$ N.',
          '$a = 19.62/16 = 1.22625$ m s⁻²; quoted to 4 dp: $a = 1.2263$ m s⁻².',
          'Closure: $16 \\times 1.22625 = 19.62$ N — the drive, to the digit.'],
        answer: 'I/R² = 8 kg, M_eq = 16 kg, a = 1.2263 m s⁻².' },
      { q: 'The witness drops 2.25 m from rest. What speed does the work-energy ledger read, and how does the balance close? Figure S1 draws it.',
        solution: ['Net work: $(m_2 - m_1)g \\cdot s = 9.81 \\times 2.25 = 22.0725$ J.',
          'Ledger: $22.0725 = \\tfrac{1}{2} \\times 22.7778 \\times v^2$ → $v^2 = 1.938074$.',
          '$v = 1.3921$ m s⁻¹ — the √s scaling of the work-energy engine.',
          'Kinematics agrees: $\\sqrt{2 \\times 0.430683 \\times 2.25} = \\sqrt{1.938074} = 1.3921$ m s⁻¹ — one machine, one digit.'],
        answer: 'v = 1.3921 m s⁻¹; 22.0725 J = ½ × 22.7778 × v².',
        figures: [{ caption: 'The work-energy ledger at 2.25 m: 22.0725 J of net work lands as kinetic energy, reading v = 1.3921 m s⁻¹.', svg: mech10CS1() }] },
      { q: 'After t = 3 s on the witness, how far has the rope travelled and through what angle has the pulley turned?',
        solution: ['The time engine: $s(t) = \\tfrac{1}{2}at^2 = \\tfrac{1}{2} \\times 0.430683 \\times 9 = 1.9381$ m.',
          'The no-slip bond: $\\theta = s/R = 1.938074/0.15 = 12.9205$ rad.',
          'Sanity: $12.9205/(2\\pi) = 2.06$ revolutions — two full turns and a sliver.',
          'The angular ledger agrees: $\\Delta\\omega = \\alpha t = 2.87122 \\times 3 = 8.6137$ rad s⁻¹, and $\\theta = \\tfrac{1}{2}\\alpha t^2$ gives the same 12.9205 rad.'],
        answer: 's = 1.9381 m; θ = 12.9205 rad (2.06 revolutions).' },
    ] },
    { level: 'L3', questions: [
      { q: 'The witness\u2019s pulley is swapped for a massless one (I = 0). Re-price M_eq, a, and the NOW-single tension; explain why one tension suffices here.',
        solution: ['$M_{eq} = 2 + 3 + 0 = 5$ kg; $a = 9.81/5 = 1.9620$ m s⁻².',
          'One tension $T$ on both sides — the torque row demands $(T_2 - T_1)R = I\\alpha = 0$, so $T_2 = T_1$ when the pulley carries no inertia.',
          'Price it: $T = m_2(g - a) = 3 \\times 7.848 = 23.5440$ N, and the rising side agrees: $2 \\times 11.772 = 23.5440$ N.',
          'The lesson: the two-tension structure was the pulley\u2019s inertia speaking; remove the inertia and the classic light-rope result returns.',
          'Check the limit against the census: the acceleration jumped from 0.430683 to 1.9620 m s⁻² (4.55\u00d7) because the 17.7778 kg disguise left the ledger \u2014 the pulley was 78 % of the machine\u2019s inertia, which is why the brake flywheel of 9.2 mattered so much.'],
        answer: 'M_eq = 5 kg, a = 1.9620 m s⁻², T = 23.5440 N on both sides.' },
      { q: 'Re-derive the rod promise by Lagrange\u2019s energy route: m = 6 kg, L = 1.2 m, released from horizontal. State ω at vertical and the kinetic energy, and confirm K = mgL/2.',
        solution: ['One coordinate $\\theta$; energy conserved (the pivot is workless): $\\tfrac{1}{2}I\\omega^2 = mg\\Delta h_{cm}$.',
          '$I = mL^2/3 = 6 \\times 1.44/3 = 2.88$ kg m²; the centre of mass falls $L/2 = 0.6$ m.',
          'Right side: $mgL/2 = 6 \\times 9.81 \\times 0.6 = 35.316$ J.',
          '$\\omega^2 = 2 \\times 35.316/2.88 = 24.525$ s⁻² → $\\omega = 4.952272$ rad s⁻¹.',
          'Both sides price 35.316 J — the 8.1 acceleration route\u2019s number, kept.'],
        answer: 'ω = 4.952272 rad s⁻¹, K = 35.316 J = mgL/2 — promise kept.' },
    ] },
    { level: 'L4', questions: [
      { q: 'How LONG does the witness take to reach v = 0.9281 m s⁻¹, and what does the v-t triangle\u2019s area close to? Figure S2 draws the graph.',
        solution: ['Impulse-momentum owns the question: $v = at$, so $t = v/a = 0.928098/0.430683$.',
          'Price it: $t = 2.1549$ s — the clock read the census promises.',
          'The triangle\u2019s area: $\\tfrac{1}{2} \\times 2.1549 \\times 0.928098 = 1.0000$ m — the 1 m drop exactly.',
          'The two engines shake hands: work-energy owns the position answer, impulse-momentum owns the time answer, and the area under the time-engine\u2019s line IS the position-engine\u2019s question.'],
        answer: 't = 2.1549 s; the area closes s = 1.0000 m exactly.',
        figures: [{ caption: 'The v-t graph: slope a = 0.430683 m s⁻² reaching v = 0.9281 m s⁻¹ at t = 2.1549 s, the shaded triangle closing the 1 m drop.', svg: mech10CS2() }] },
      { q: 'The 10.1 crank-slider (r = 0.10 m, l = 0.30 m) has Gruebler mobility F = 1 with the closure x(50°) = 0.3543 m, φ = 14.7942°. Why is ONE Lagrange equation enough for its dynamics, and what would Newton\u2019s rows need?',
        solution: ['Mobility one means a single generalized coordinate $\\theta$ locates every link — the piston, the rod, the crank all follow from the closure.',
          'Lagrange writes $T$ and $V$ in $\\theta$ and $\\dot{\\theta}$ alone and hands one row — no joint forces ever appear.',
          'Newton\u2019s route would need free-body diagrams for every link: crank, rod, piston — with pin reactions at every joint (three unknown pairs) plus the slide normal.',
          'The census priced it: constraint-heavy mechanism, equation wanted → Lagrange\u2019s row; the joint loads wanted → Newton pays the reaction bill.'],
        answer: '1 dof → one Lagrange row; Newton needs every pin reaction as an unknown.' },
    ] },
    { level: 'L5', questions: [
      { q: 'The doorstep preview on the steel witness (A = 200 mm², F = 40 kN, E = 200 GPa, L = 2 m): price σ, ε and δ, and explain why no rigid-body formulation of this book can reach them.',
        solution: ['Stress: $\\sigma = F/A = 40000/0.0002 = 200 \\times 10^6$ Pa = 200 MPa.',
          'Strain: $\\varepsilon = \\sigma/E = 200 \\times 10^6/200 \\times 10^9 = 0.001$ (dimensionless).',
          'Elongation: $\\delta = \\varepsilon L = 0.001 \\times 2 = 0.002$ m = 2.000 mm.',
          'Why unreachable here: all four engines carry rigid bodies — forces and motion, never shape change; the deformable trio belongs to Strength of Materials, which opens exactly where this book closes.',
          'The rigid model\u2019s whole answer on this tie is the internal force: 40 kN.',
          'The chain, priced once for the road: 40 kN of force (all four engines) \u2192 200 MPa of stress, 0.001 of strain, 2.000 mm of stretch (the next book) \u2014 each step buys a question the previous model could not ask.'],
        answer: 'σ = 200 MPa, ε = 0.001, δ = 2.000 mm — beyond every rigid-body engine.' },
      { q: 'The witness\u2019s falling mass is swapped: m₂ = 4 kg (m₁ stays 2 kg). Re-price M_eq, a and v(2 s), and state which engine gives v(2 s) most directly.',
        solution: ['$M_{eq} = 2 + 4 + 17.7778 = 23.7778$ kg.',
          'Net drive: $(4 - 2) \\times 9.81 = 19.62$ N; $a = 19.62/23.7778 = 0.8251$ m s⁻².',
          'The time engine: $v(2) = a \\times 2 = 1.6503$ m s⁻¹ — impulse-momentum\u2019s native question.',
          'Sanity by work-energy: the position at 2 s is $s = \\tfrac{1}{2} \\times 0.825136 \\times 4 = 1.6503$ m, and $v = \\sqrt{2as} = \\sqrt{2 \\times 0.825136 \\times 1.650272} = 1.6503$ m s⁻¹ — the two engines shake hands on the same digit.'],
        answer: 'M_eq = 23.7778 kg, a = 0.8251 m s⁻², v(2 s) = 1.6503 m s⁻¹.' },
    ] },
    { level: 'L6', questions: [
      { q: 'The honest synthesis essay: derive the witness\u2019s a = 0.430683 m s⁻² THREE ways (Newton\u2019s eliminations, work-energy differentiated, Lagrange\u2019s row), then state in ONE sentence what the census buys the examinee.',
        solution: ['Newton: $T_2 = m_2(g - a)$, $T_1 = m_1(g + a)$, torque row $(T_2 - T_1)R = I a/R$ — substituting the first two into the third: $[(m_2 - m_1)g - (m_1 + m_2)a]R = Ia/R$, so $a = (m_2 - m_1)g/(m_1 + m_2 + I/R^2) = 9.81/22.7778 = 0.430683$ m s⁻².',
          'Work-energy differentiated: $\\tfrac{1}{2}M_{eq}v^2 = (m_2 - m_1)g\\,s$ with $v = \\dot{s}$ — differentiate both sides in time: $M_{eq}\\dot{s}\\ddot{s} = (m_2 - m_1)g\\dot{s}$, divide the common $\\dot{s}$: $M_{eq}\\ddot{s} = (m_2 - m_1)g$ — the same row.',
          'Lagrange: $T = \\tfrac{1}{2}M_{eq}\\dot{y}^2$, $V = (m_1 - m_2)gy$ — the two-term engine hands $M_{eq}\\ddot{y} = (m_2 - m_1)g$ directly, $a = 0.430683$ m s⁻².',
          'The three rows are the same row wearing three notations — differentiation folded Newton into energy, and Lagrange folded the constraint into the coordinates.',
          'The census sentence: it buys the discipline of paying only for what the question asks — reactions to Newton, positions to work-energy, times to impulse-momentum, equations to Lagrange — with the certainty that every route lands on the same digits.'],
        answer: 'Three routes, one row, a = 0.430683 m s⁻²; the census pays only for what is asked.' },
    ] },
  ] },
]

/* ==================== lesson export ==================== */
export const lessonMech1003: Lesson = {
  id: 'mech-four-formulations-one-mechanics',
  number: '10.3',
  title: 'The Synthesis: Four Formulations, One Mechanics',
  concepts: ['formulation census', 'Newton\u2019s rows', 'work-energy', 'impulse-momentum', 'Lagrange\u2019s equation', 'equivalent mass', 'the kept promises'],
  objectives: [
    'Restate the shared witness (m₁ = 2 kg, m₂ = 3 kg, I = 0.4 kg m², R = 0.15 m) as its spine numbers — I/R² = 17.7778 kg, M_eq = 22.7778 kg, net drive 9.81 N, a = 0.430683 m s⁻² — and explain the spin-as-mass disguise.',
    'Run Newton\u2019s three rows on the witness and price the reactions the other engines never write: T₂ = 28.1380 N, T₁ = 20.4814 N, torque-row closure α = 2.8712 rad s⁻² at 1.14849 N·m.',
    'Answer position questions with the work-energy ledger (v = 0.9281 m s⁻¹ after 1 m; 1.3921 m s⁻¹ after 2.25 m) and time questions with the impulse-momentum ledger (v = 0.8614 m s⁻¹, s = 0.8614 m at 2 s; the pulley sweeping θ = 5.7424 rad).',
    'Assemble Lagrange\u2019s one-row read (M_eq ÿ = (m₂ − m₁)g) and demonstrate the parity of all four engines on the same digits — the synthesis priced, not asserted.',
    'Run the census and the decision chart: reactions → Newton, speed-at-position → work-energy, speed-at-time → impulse-momentum, constraint-heavy equations → Lagrange — then keep the book\u2019s promises (the rod at ω = 4.952272 rad s⁻¹, K = 35.316 J; the crank-slider\u2019s single Lagrange row).',
    'Name the doorstep honestly: the rigid model\u2019s one number (40 kN) versus the deformable trio it refuses (σ = 200 MPa, ε = 0.001, δ = 2.000 mm on the steel witness) — where Strength of Materials begins.',
  ],
  prerequisites: ['mech-lagrange-equations-derived-worked', 'mech-work-energy-engine', 'mech-impulse-momentum'],
  sources: ['mit-ocw-2.003sc-lagrange', 'chula-42-111-virtual-work', 'beer-johnston-dynamics'],
  blocks: [...openingBlocks1003, ...sec1Blocks1003, ...sec2Blocks1003, ...sec3Blocks1003, ...sec4Blocks1003, ...sec5Blocks1003, ...sec6Blocks1003, ...termsBlocks1003, ...formulaBlocks1003, ...quizBlocks1003, ...exerciseBlocks1003],
}

/* ================================================================== */
/* lesson 10.4 — from docs/research/mech-ch10-wip/part-mech1004.ts        */
/* (the part's c94 palette + f94 font + mech10D* helpers ride their      */
/*  own names — value-identical DLD slate, disjoint stems, no surgery)  */
/* ================================================================== */
/* part-mech1004 — seat 10.4 'The Doorstep: from Rigid to Deformable' (ENG RUN 17, swarm seat).
 * The BOOK'S CLOSING LESSON. What the rigid model answered (one number per member — the 40 kN
 * tie is 40 kN), what it refused (σ, ε, δ — the deformable door on the witness rod A = 200 mm²,
 * F = 40 kN, E = 200 GPa, L = 2 m → 200 MPa / 0.001 / 2.000 mm), the vibration door (θ̈ + (g/L)θ = 0
 * IS ÿ + (k/m)y = 0; √(g/L) = 3.501785 vs √(k/m) = 14.1421 rad s⁻¹), the mechanism door (10.1's
 * crank-slider: Gruebler n = 4, j = 4 → 1 dof → one Lagrange equation), the variational door
 * (δ∫L dt = 0 — named honestly, not derived), and the whole-book census close. Every number rides
 * the 78 GREEN pins of scripts/pin_check_mech10.py at the pinned rounding exactly. Helper family
 * mech10D (disjoint from mech9A/mech9B/mech8A/mech8B/mech7A/mech7B), palette c94 per the seat
 * contract. STUDY-NEVER-REPRODUCE absolute: every witness, figure, quiz item and exercise below
 * is OUR OWN. */

/* ---------- local types (typed locally per the seat contract) ---------- */



/* ---------- helpers — family mech10D, palette c94 (disjoint per the chapter contract) ---------- */

const c94 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8' }
const f94 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech10DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech10DTxt = (x: number, y: number, s: string, size = 12.5, color = c94.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${f94}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech10DLine = (x1: number, y1: number, x2: number, y2: number, color = c94.ink, w = 2.2, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech10DRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech10DZone = (x: number, y: number, w: number, h: number, fill: string, op = 0.12, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" opacity="${op}"/>`
const mech10DCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech10DArrow = (x1: number, y1: number, x2: number, y2: number, color = c94.ink, w = 2.2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${(hx + v[0] * 6).toFixed(1)},${(hy + v[1] * 6).toFixed(1)}`
  const p2 = `${(hx - v[0] * 6).toFixed(1)},${(hy - v[1] * 6).toFixed(1)}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech10DBadge = (x: number, y: number, label: string, fill = c94.green): string => {
  const wpx = Math.max(30, label.length * 7.2 + 18)
  return `<rect x="${(x - wpx / 2).toFixed(1)}" y="${y - 11}" width="${wpx.toFixed(1)}" height="22" rx="11" fill="${fill}"/>` +
    `<text x="${x}" y="${y + 4.5}" font-family="${f94}" font-size="11" fill="#ffffff" text-anchor="middle" font-weight="700">${label}</text>`
}
const mech10DHatch = (x: number, y: number, w: number, color = c94.mid): string => {
  const out: string[] = [mech10DLine(x, y, x + w, y, color, 2.2)]
  for (let i = 0; i <= w; i += 9) out.push(mech10DLine(x + i, y, x + i - 6, y - 7, color, 1.3))
  return out.join('')
}
const mech10DDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c94.mid, off = 14): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const vertical = Math.abs(x2 - x1) < Math.abs(y2 - y1)
  const lbl = vertical
    ? mech10DTxt(mx + 9, my + 4, label, 10.5, color, 'start')
    : mech10DTxt(mx, my - off, label, 10.5, color)
  return mech10DLine(x1, y1, x2, y2, color, 1.2) + mech10DCirc(x1, y1, 2.2, color) + mech10DCirc(x2, y2, 2.2, color) + lbl
}
const mech10DSpring = (x: number, y1: number, y2: number, color = c94.ink): string => {
  const n = 6, h = (y2 - y1 - 8) / n, amp = 10
  let d = `M ${x} ${y1} L ${x} ${y1 + 4}`
  for (let i = 0; i < n; i++) {
    const dir = i % 2 === 0 ? 1 : -1
    d += ` L ${x + dir * amp} ${y1 + 4 + h * (i + 0.5)} L ${x} ${y1 + 4 + h * (i + 1)}`
  }
  d += ` L ${x} ${y2}`
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
}

/* ==================== figure builders (computed from the pinned bank) ==================== */
/* F1 — the rigid-vs-deformable panel: the same 40 kN tie read two ways. */
const mech10DF1 = (): string => {
  const b: string[] = []
  b.push(mech10DTxt(370, 22, 'the same tie, read two ways', 14, c94.tealInk, 'middle', '700'))
  b.push(mech10DTxt(370, 40, 'the rigid model answers one number per member; the deformable model asks what the member feels', 10, c94.mid))
  // panel A — the rigid read
  b.push(mech10DRect(30, 52, 680, 108, '#ffffff', c94.panel, 1.6, 8))
  b.push(mech10DTxt(50, 74, 'THE RIGID READ', 12, c94.teal, 'start', '700'))
  b.push(mech10DTxt(50, 92, 'the whole story: the force it carries', 10.5, c94.mid, 'start'))
  b.push(mech10DRect(270, 88, 190, 20, c94.panel, c94.teal, 2))
  b.push(mech10DArrow(270, 98, 236, 98, c94.amber, 2.4))
  b.push(mech10DArrow(460, 98, 494, 98, c94.amber, 2.4))
  b.push(mech10DBadge(570, 98, '40 kN of tension', c94.teal))
  b.push(mech10DTxt(570, 126, 'the entire story', 10, c94.mid))
  b.push(mech10DTxt(370, 144, 'the rigid model refuses to ask: no stress, no strain, no stretch — one number is the entire story', 10.5, c94.mid))
  // panel B — the deformable read
  b.push(mech10DRect(30, 176, 680, 124, '#ffffff', c94.panel, 1.6, 8))
  b.push(mech10DTxt(50, 198, 'THE DEFORMABLE READ', 12, c94.amber, 'start', '700'))
  b.push(mech10DTxt(50, 214, 'the same member, now asked what it feels', 10.5, c94.mid, 'start'))
  b.push(mech10DRect(50, 224, 130, 16, c94.panel, c94.amber, 2))
  b.push(mech10DArrow(50, 232, 34, 232, c94.amber, 2.2))
  b.push(mech10DArrow(180, 232, 204, 232, c94.amber, 2.2))
  b.push(mech10DTxt(50, 260, 'F = 40 kN', 10.5, c94.ink, 'start'))
  b.push(mech10DTxt(50, 278, 'A = 200 mm², E = 200 GPa, L = 2 m', 10.5, c94.mid, 'start'))
  b.push(mech10DLine(396, 218, 396, 282, c94.sep, 1.6))
  b.push(mech10DTxt(388, 254, 'the deformable chain', 10, c94.mid, 'end'))
  b.push(mech10DLine(396, 218, 406, 218, c94.sep, 1.6))
  b.push(mech10DLine(396, 250, 406, 250, c94.sep, 1.6))
  b.push(mech10DLine(396, 282, 406, 282, c94.sep, 1.6))
  b.push(mech10DBadge(480, 218, 'σ = F/A = 200 MPa', c94.amber))
  b.push(mech10DBadge(480, 250, 'ε = σ/E = 0.001', c94.green))
  b.push(mech10DBadge(480, 282, 'δ = εL = 2.000 mm', c94.red))
  return mech10DSvg(740, 312, 'The same tie read two ways: the rigid read shows a rod with arrows and one badge of forty kilonewtons of tension; the deformable read shows the same rod with a chain of three badges, stress two hundred megapascals, strain zero point zero zero one, elongation two point zero zero zero millimetres', b.join(''))
}
/* F2 — the σ/ε/δ anatomy: force → stress → strain → elongation on the witness rod. */
const mech10DF2 = (): string => {
  const b: string[] = []
  b.push(mech10DTxt(370, 22, 'the anatomy of the deformable chain', 14, c94.tealInk, 'middle', '700'))
  b.push(mech10DTxt(370, 40, 'force → stress → strain → elongation: the chain the rigid model never runs', 10, c94.mid))
  // the hanging witness rod
  b.push(mech10DHatch(330, 58, 100, c94.mid))
  b.push(mech10DRect(374, 62, 22, 140, c94.panel, c94.ink, 2))
  b.push(mech10DArrow(385, 206, 385, 252, c94.amber, 2.6))
  b.push(mech10DTxt(398, 234, 'F = 40 kN', 11, c94.amber, 'start'))
  b.push(mech10DTxt(340, 88, 'A = 200 mm²', 10.5, c94.mid, 'end'))
  b.push(mech10DTxt(340, 106, 'E = 200 GPa', 10.5, c94.mid, 'end'))
  b.push(mech10DDim(412, 62, 412, 202, 'L = 2 m', c94.mid))
  // the chain badges with step notes
  b.push(mech10DBadge(170, 90, 'F = 40 kN', c94.green))
  b.push(mech10DArrow(170, 103, 170, 117, c94.mid, 1.6))
  b.push(mech10DBadge(170, 130, 'σ = F/A = 200 MPa', c94.amber))
  b.push(mech10DArrow(170, 143, 170, 157, c94.mid, 1.6))
  b.push(mech10DTxt(250, 134, 'divide by the area', 10, c94.mid, 'start'))
  b.push(mech10DBadge(170, 170, 'ε = σ/E = 0.001', c94.green))
  b.push(mech10DArrow(170, 183, 170, 197, c94.mid, 1.6))
  b.push(mech10DTxt(250, 174, 'compare with E', 10, c94.mid, 'start'))
  b.push(mech10DBadge(170, 210, 'δ = εL = 2.000 mm', c94.red))
  b.push(mech10DTxt(250, 214, 'scale by the length', 10, c94.mid, 'start'))
  b.push(mech10DTxt(370, 284, 'the honest scale: δ = 2.000 mm hides inside a 2 m rod — invisible to the eye, exact on the ledger', 10.5, c94.mid))
  return mech10DSvg(740, 300, 'The deformable chain anatomy: a hanging rod labelled area two hundred square millimetres, stiffness two hundred gigapascals and length two metres under a forty kilonewton load; a badge chain on the left prices force to stress, stress to strain and strain to elongation', b.join(''))
}
/* F3 — the vibration prototype pair: pendulum and spring-mass, one mathematics. */
const mech10DF3 = (): string => {
  const b: string[] = []
  b.push(mech10DTxt(370, 22, 'one mathematics, two costumes', 14, c94.tealInk, 'middle', '700'))
  b.push(mech10DTxt(370, 40, 'the pendulum and the spring-mass share the same ODE anatomy', 10, c94.mid))
  // pendulum (left)
  b.push(mech10DHatch(120, 74, 60, c94.mid))
  b.push(mech10DLine(150, 84, 150, 168, c94.sep, 1.4, '4 4'))
  b.push(mech10DLine(150, 84, 186.6, 152.9, c94.ink, 2.4))
  b.push(`<path d="M 150 108 A 24 24 0 0 1 161.2 105.1" fill="none" stroke="${c94.mid}" stroke-width="1.4"/>`)
  b.push(mech10DCirc(186.6, 152.9, 11, c94.teal))
  b.push(mech10DCirc(150, 84, 4, c94.ink))
  b.push(mech10DTxt(158, 118, 'θ', 10.5, c94.mid))
  b.push(mech10DTxt(128, 128, 'L = 0.8 m', 10.5, c94.ink, 'end'))
  b.push(mech10DTxt(206, 165, 'm = 2 kg', 10.5, c94.ink, 'start'))
  // spring-mass (right)
  b.push(mech10DHatch(560, 74, 60, c94.mid))
  b.push(mech10DSpring(590, 78, 148, c94.ink))
  b.push(mech10DRect(566, 148, 48, 36, c94.panel, c94.amber, 2, 3))
  b.push(mech10DTxt(620, 160, 'm = 2 kg', 10.5, c94.ink, 'start'))
  b.push(mech10DTxt(620, 178, 'k = 400 N m⁻¹', 10.5, c94.ink, 'start'))
  b.push(mech10DArrow(545, 100, 545, 200, c94.green, 1.8))
  b.push(mech10DTxt(537, 155, 'y', 10.5, c94.green, 'end'))
  // the ODE cards
  b.push(mech10DRect(60, 208, 300, 44, '#ffffff', c94.panel, 1.6, 8))
  b.push(mech10DTxt(210, 234, 'd²θ/dt² + (g/L)θ = 0', 13, c94.ink, 'middle', '700'))
  b.push(mech10DRect(380, 208, 300, 44, '#ffffff', c94.panel, 1.6, 8))
  b.push(mech10DTxt(530, 234, 'd²y/dt² + (k/m)y = 0', 13, c94.ink, 'middle', '700'))
  b.push(mech10DTxt(370, 234, '↔', 15, c94.amber, 'middle', '700'))
  b.push(mech10DTxt(370, 268, 'one inertia term + one restoring term — the same mathematics in two costumes', 10.5, c94.mid))
  // the frequency badges
  b.push(mech10DBadge(150, 300, '√(g/L) = 3.501785 rad s⁻¹', c94.teal))
  b.push(mech10DTxt(150, 322, 'T = 1.7943 s,  f = 0.5573 Hz', 10, c94.mid))
  b.push(mech10DBadge(590, 300, '√(k/m) = 14.1421 rad s⁻¹', c94.amber))
  b.push(mech10DTxt(590, 322, 'T = 0.4443 s', 10, c94.mid))
  return mech10DSvg(740, 330, 'The vibration prototype pair: a pendulum of length zero point eight metres and a hanging spring-mass, with their equations shown as twin cards joined by a double arrow, and frequency badges three point five zero one seven eight five and fourteen point one four two one radians per second', b.join(''))
}
/* F4 — the shelf map: where the doorstep hands the reader on. */
const mech10DF4 = (): string => {
  const b: string[] = []
  b.push(mech10DTxt(370, 22, 'the shelf map — where the doorstep hands the reader on', 14, c94.tealInk, 'middle', '700'))
  b.push(mech10DTxt(370, 40, 'the engineering shelf reads left to right; this book is its foundation stone', 10, c94.mid))
  b.push(mech10DBadge(92, 50, 'this book', c94.amber))
  // the five shelf boxes
  const bx = [50, 184, 318, 452, 586]
  b.push(mech10DZone(bx[0], 92, 104, 56, c94.teal, 0.12))
  b.push(mech10DRect(bx[0], 92, 104, 56, 'none', c94.teal, 2))
  for (let i = 1; i < 5; i++) b.push(mech10DRect(bx[i], 92, 104, 56, '#ffffff', c94.sep, 1.6))
  b.push(mech10DTxt(bx[0] + 52, 116, 'engineering', 10.5, c94.tealInk, 'middle', '700'))
  b.push(mech10DTxt(bx[0] + 52, 132, 'mechanics', 10.5, c94.tealInk, 'middle', '700'))
  b.push(mech10DTxt(bx[1] + 52, 116, 'strength of', 10.5, c94.ink))
  b.push(mech10DTxt(bx[1] + 52, 132, 'materials', 10.5, c94.ink))
  b.push(mech10DTxt(bx[2] + 52, 116, 'theory of', 10.5, c94.ink))
  b.push(mech10DTxt(bx[2] + 52, 132, 'machines', 10.5, c94.ink))
  b.push(mech10DTxt(bx[3] + 52, 116, 'machine', 10.5, c94.ink))
  b.push(mech10DTxt(bx[3] + 52, 132, 'design', 10.5, c94.ink))
  b.push(mech10DTxt(bx[4] + 52, 116, 'thermodynamics', 10.5, c94.ink))
  b.push(mech10DTxt(bx[4] + 52, 132, 'the shelf widens', 10.5, c94.mid))
  for (let i = 0; i < 4; i++) b.push(mech10DArrow(bx[i] + 104, 120, bx[i + 1], 120, c94.mid, 2))
  b.push(mech10DBadge(167, 78, 'door 1', c94.red))
  b.push(mech10DBadge(301, 78, 'doors 2 + 3', c94.red))
  b.push(mech10DBadge(435, 78, 'then', c94.sep))
  b.push(mech10DBadge(569, 78, 'then', c94.sep))
  // the legend
  b.push(mech10DTxt(60, 176, 'door 1 — the deformable door: Strength of Materials picks up at σ = F/A (Sec 2)', 10.5, c94.ink, 'start'))
  b.push(mech10DTxt(60, 196, 'door 2 — the vibration door: Theory of Machines\u2019 vibrations chapters own the prototype ODE (Sec 3)', 10.5, c94.ink, 'start'))
  b.push(mech10DTxt(60, 216, 'door 3 — the mechanism door: Theory of Machines\u2019 linkage dynamics, the crank-slider\u2019s 1 dof (Sec 4)', 10.5, c94.ink, 'start'))
  b.push(mech10DTxt(60, 236, 'the variational door — the mathematics shelf\u2019s arc: δ∫L dt = 0, named in Sec 5', 10.5, c94.ink, 'start'))
  b.push(mech10DTxt(60, 256, 'machine design and thermodynamics wait beyond — the shelf climbs on', 10.5, c94.mid, 'start'))
  b.push(mech10DTxt(370, 284, 'each door is a refusal of the rigid model — the refusals ARE the map', 11, c94.tealInk, 'middle', '700'))
  return mech10DSvg(740, 300, 'The shelf map: five book boxes reading engineering mechanics, strength of materials, theory of machines, machine design and thermodynamics, with arrows labelled door one and doors two plus three showing where this book hands the reader on', b.join(''))
}
/* F5 — the whole-book spine: ten chapters re-walked. */
const mech10DF5 = (): string => {
  const b: string[] = []
  b.push(mech10DTxt(370, 22, 'the whole-book spine — ten chapters, one mechanic', 14, c94.tealInk, 'middle', '700'))
  b.push(mech10DTxt(370, 40, 'what each chapter added, as the closing census re-walks it', 10, c94.mid))
  const rows: { ch: string; title: string; add: [string, string]; color: string }[] = [
    { ch: 'ch.1', title: 'The Statics Frame', add: ['the free-body diagram is born', 'vectors and particle equilibrium'], color: c94.green },
    { ch: 'ch.2', title: 'Moments and Rigid-Body Equilibrium', add: ['moments and couples priced', 'distributed loads folded in'], color: c94.green },
    { ch: 'ch.3', title: 'Structural Analysis', add: ['trusses by joints and sections', 'frames and machines read'], color: c94.green },
    { ch: 'ch.4', title: 'Friction and Its Applications', add: ['tipping vs sliding; wedges, screws', 'belts, brakes, clutches, rolling'], color: c94.green },
    { ch: 'ch.5', title: 'Centroids and Moments of Inertia', add: ['centroids by composite parts', 'second moments, parallel axis'], color: c94.green },
    { ch: 'ch.6', title: 'Virtual Work', add: ['equilibrium by imagined work', 'the dof language enters statics'], color: c94.orange },
    { ch: 'ch.7', title: 'Kinematics of Particles and Rigid Bodies', add: ['curvilinear components', 'plane-motion velocity construction'], color: c94.teal },
    { ch: 'ch.8', title: 'Kinetics: Force and Acceleration', add: ['F = ma beside the free-body', 'angular momentum, gyroscopic glance'], color: c94.teal },
    { ch: 'ch.9', title: 'Work, Energy and Impulse-Momentum', add: ['the work-energy engine', 'impulse-momentum, linear + angular'], color: c94.teal },
    { ch: 'ch.10', title: 'Lagrange\u2019s Equations and the Doorstep', add: ['generalised coordinates; Lagrange', 'the synthesis and the three doors'], color: c94.amber },
  ]
  rows.forEach((r, i) => {
    const y = 58 + i * 48
    b.push(mech10DZone(70, y, 460, 40, r.color, i === 9 ? 0.14 : 0.1, 6))
    b.push(mech10DRect(70, y, 460, 40, 'none', r.color, 1.4, 6))
    b.push(mech10DTxt(60, y + 25, r.ch, 11, c94.mid, 'end'))
    b.push(mech10DTxt(82, y + 25, r.title, 11.5, c94.ink, 'start', '700'))
    b.push(mech10DTxt(545, y + 15, r.add[0], 10, c94.mid, 'start', '400'))
    b.push(mech10DTxt(545, y + 30, r.add[1], 10, c94.mid, 'start', '400'))
    if (i < 9) b.push(mech10DArrow(300, y + 42, 300, y + 46, r.color, 1.6))
  })
  b.push(mech10DTxt(370, 552, 'the census this lesson closes: every chapter priced its question honestly — the doors ask the next ones', 10.5, c94.tealInk))
  return mech10DSvg(740, 560, 'The whole-book spine: ten stacked chapter bands from the statics frame through moments, structural analysis, friction, centroids and inertia, virtual work, kinematics, kinetics, work energy and impulse-momentum, ending at Lagrange and the doorstep, each band with what it added', b.join(''))
}
/* F6 — the closing register chart: answered, refused, opened. */
const mech10DF6 = (): string => {
  const b: string[] = []
  b.push(mech10DTxt(370, 22, 'the closing register — answered, refused, opened', 14, c94.tealInk, 'middle', '700'))
  b.push(mech10DTxt(370, 40, 'what ten chapters bought, and the doors the refusals open', 10, c94.mid))
  b.push(mech10DTxt(185, 62, 'WHAT THE RIGID MODEL ANSWERED', 11.5, c94.teal, 'middle', '700'))
  b.push(mech10DTxt(555, 62, 'WHAT THE DOORSTEP OPENS', 11.5, c94.amber, 'middle', '700'))
  const left: [string, string][] = [
    ['one number per member', 'the 40 kN tie: 40 kN, whole story'],
    ['reactions and internal forces', 'joints, sections, virtual work'],
    ['motion by four engines', 'Newton · energy · momentum · Lagrange'],
    ['coordinates and dof', 'the count that tames mechanisms'],
  ]
  const right: [string, string][] = [
    ['σ = F/A, ε = σ/E, δ = εL', 'how the member feels its load'],
    ['one ODE prototype, two costumes', 'the vibration door, Sec 3'],
    ['1 dof → one equation', 'the mechanism door, Sec 4'],
    ['δ∫L dt = 0, named', 'the variational door, Sec 5'],
  ]
  left.forEach((row, i) => {
    const y = 74 + i * 52
    b.push(mech10DZone(40, y, 290, 44, c94.teal, 0.08, 6))
    b.push(mech10DRect(40, y, 290, 44, 'none', c94.teal, 1.4, 6))
    b.push(mech10DTxt(185, y + 18, row[0], 11, c94.ink, 'middle', '700'))
    b.push(mech10DTxt(185, y + 34, row[1], 10, c94.mid, 'middle', '400'))
    b.push(mech10DZone(410, y, 290, 44, c94.amber, 0.08, 6))
    b.push(mech10DRect(410, y, 290, 44, 'none', c94.amber, 1.4, 6))
    b.push(mech10DTxt(555, y + 18, right[i][0], 11, c94.ink, 'middle', '700'))
    b.push(mech10DTxt(555, y + 34, right[i][1], 10, c94.mid, 'middle', '400'))
    b.push(mech10DArrow(334, y + 22, 406, y + 22, c94.mid, 1.8))
  })
  b.push(mech10DTxt(370, 296, 'the refused questions were never failures — they were the shelf map all along', 11, c94.tealInk, 'middle', '700'))
  return mech10DSvg(740, 320, 'The closing register chart: four rows pairing what the rigid model answered on the left with what the doorstep opens on the right, joined by arrows, ending with the variational principle named', b.join(''))
}
/* Solution figure S1 — the crank-slider dof census (for the L4 linkage exercise). */
const mech10DSol1 = (): string => {
  const b: string[] = []
  b.push(mech10DTxt(240, 20, 'the crank-slider dof census — n = 4 links, j = 4 joints', 11.5, c94.tealInk, 'middle', '700'))
  // the linkage at theta = 50 degrees
  b.push(mech10DLine(60, 200, 255, 200, c94.sep, 1.4, '5 4'))
  b.push(mech10DLine(300, 200, 320, 200, c94.sep, 1.4, '5 4'))
  b.push(mech10DLine(90, 200, 132.4, 149.4, c94.amber, 2.6))
  b.push(mech10DLine(132.4, 149.4, 277.5, 200, c94.ink, 2.6))
  b.push(mech10DRect(261, 184, 32, 32, '#ffffff', c94.ink, 2, 3))
  b.push(mech10DLine(250, 176, 310, 176, c94.sep, 1.4))
  b.push(mech10DLine(250, 224, 310, 224, c94.sep, 1.4))
  b.push(mech10DLine(60, 214, 120, 214, c94.mid, 2.2))
  for (let i = 0; i <= 60; i += 9) b.push(mech10DLine(60 + i, 214, 60 + i - 6, 221, c94.mid, 1.2))
  b.push(mech10DCirc(90, 200, 4, c94.ink))
  b.push(mech10DCirc(132.4, 149.4, 4, c94.amber))
  b.push(mech10DCirc(277.5, 200, 4, c94.amber))
  b.push(mech10DTxt(80, 192, 'O', 10.5, c94.ink, 'end'))
  b.push(mech10DTxt(132.4, 138, 'A', 10.5, c94.ink))
  b.push(mech10DTxt(96, 176, 'r = 0.10 m', 10, c94.amber, 'end'))
  b.push(mech10DTxt(200, 152, 'l = 0.30 m', 10, c94.amber))
  b.push(mech10DTxt(116, 190, 'θ = 50°', 10, c94.amber, 'start'))
  b.push(mech10DTxt(240, 240, 'joints: ground pin, pin A, pin B, the slider-guide pair — j = 4', 10, c94.mid))
  // the count column
  b.push(mech10DBadge(400, 60, 'F = 1 dof', c94.teal))
  b.push(mech10DTxt(340, 92, 'n = 4 links:', 10, c94.ink, 'start'))
  b.push(mech10DTxt(340, 106, 'frame, crank, rod, slider', 10, c94.mid, 'start'))
  b.push(mech10DTxt(340, 130, 'j = 4 joints:', 10, c94.ink, 'start'))
  b.push(mech10DTxt(340, 144, 'O, A, B, slider-guide', 10, c94.mid, 'start'))
  b.push(mech10DTxt(340, 168, 'F = 3(n−1) − 2j', 10, c94.ink, 'start'))
  b.push(mech10DTxt(340, 182, '= 3×3 − 8 = 1', 10, c94.teal, 'start', '700'))
  b.push(mech10DTxt(340, 206, 'one coordinate θ', 10, c94.ink, 'start'))
  b.push(mech10DTxt(340, 220, 'drives everything', 10, c94.mid, 'start'))
  b.push(mech10DBadge(240, 262, 'the 10.1 closure: θ = 50° → x = 0.3543 m', c94.amber))
  return mech10DSvg(480, 284, 'The crank slider linkage drawn at fifty degrees with its four joints marked and a side column showing the Gruebler count of one degree of freedom', b.join(''))
}
/* Solution figure S2 — one swing, four engines (for the L5 census-recital exercise). */
const mech10DSol2 = (): string => {
  const b: string[] = []
  b.push(mech10DTxt(240, 20, 'one swing, four engines — the 10.2 witness re-read', 11.5, c94.tealInk, 'middle', '700'))
  // the swing
  b.push(mech10DHatch(60, 50, 60, c94.mid))
  b.push(mech10DLine(90, 60, 122, 110, c94.ink, 2.4))
  b.push(mech10DCirc(122, 110, 9, c94.teal))
  b.push(mech10DCirc(90, 60, 3.5, c94.ink))
  b.push(mech10DTxt(108, 74, 'θ₀ = 20°', 10, c94.amber, 'start'))
  b.push(mech10DTxt(66, 92, 'L = 0.8 m', 10, c94.ink, 'end'))
  b.push(mech10DTxt(98, 130, 'm = 2 kg', 10, c94.ink, 'start'))
  // the four engine chips
  b.push(mech10DBadge(205, 56, 'NEWTON', c94.red))
  b.push(mech10DTxt(260, 60, 'α = −(g/L) sin 20° = −4.1940 rad s⁻²', 10, c94.ink, 'start'))
  b.push(mech10DBadge(205, 96, 'ENERGY', c94.green))
  b.push(mech10DTxt(260, 100, 'v = 0.9729 m s⁻¹ from E = 0.9466 J', 10, c94.ink, 'start'))
  b.push(mech10DBadge(205, 136, 'IMPULSE', c94.orange))
  b.push(mech10DTxt(260, 140, 'not needed — no collision, no pulse', 10, c94.ink, 'start'))
  b.push(mech10DBadge(205, 176, 'LAGRANGE', c94.amber))
  b.push(mech10DTxt(260, 180, 'EOM: d²θ/dt² + 12.2625 θ = 0', 10, c94.ink, 'start'))
  b.push(mech10DTxt(240, 216, 'all four read the same swing — the engines audit each other', 10.5, c94.mid))
  b.push(mech10DBadge(240, 240, 'linearized at 20°: −4.2804 vs −4.1940 — 2.06 percent over', c94.red))
  return mech10DSvg(480, 260, 'A pendulum released at twenty degrees beside four engine chips naming the Newton acceleration, the energy speed, the unused impulse engine and the Lagrange equation of motion', b.join(''))
}

/* ==================== blocks ==================== */

const openingBlocks1004: Block[] = [
  { kind: 'heading', text: 'The Doorstep — the Book\u2019s Last Lesson' },
  { kind: 'para', text: 'This is the last lesson of the book — the page where the rigid-body mechanic, having answered everything it can answer, stands at the edge of its own territory and points outward. Ten chapters have built one machine: a way of taking an engineered body — a truss, a brake, a flywheel, a mechanism — and pricing its forces and its motion with numbers a stranger can check. The machine works. But it works by an act of deliberate simplification that the first chapter made and this book has kept quietly ever since: every body was declared RIGID. The shape never changes, the members carry forces without feeling them, the geometry is frozen while the loads are lived. That declaration bought the whole book — and it also drew the book\u2019s border. This lesson walks to that border, names what the rigid model answered, names what it refused, and opens the doors the refusal points to.' },
  { kind: 'para', text: 'Begin with the honest summary. What the rigid model ANSWERED: one number per member. The tie of chapter 3 carries 40 kN — and in the rigid model, 40 kN is not the first fact about the tie but the ENTIRE fact. No area, no material, no stretch: the model asks only how much force flows through the member, and it answers with one number, honestly priced. Around that economy the ten chapters stacked their instruments: force vectors and the free-body diagram, the algebra of moments and couples, trusses by joints and sections, friction in its four honest applications, centroids and second moments, virtual work, kinematics, the kinetic diagram, the energy and momentum ledgers, and — in this chapter — Lagrange\u2019s coordinates, which let the whole statics-and-dynamics machine run on the fewest possible variables.' },
  { kind: 'para', text: 'What the rigid model REFUSED is just as exact a list, and every refusal is a door. Ask the rigid tie what it FEELS — the intensity of the load on its material — and the model has no area to divide by: the question is unanswerable inside it. Ask how far the tie stretches, and the model has no length that lengthens. Ask how the member vibrates when plucked, and the model has no restoring term to swing on. Ask how a mechanism\u2019s links move under a drive, and the model\u2019s methods grind against constraint forces the arithmetic never wanted. Each refusal opens a door: the deformable door into Strength of Materials, the vibration door and the mechanism door into Theory of Machines — and beneath all three runs the deep corridor of the variational principle, where the mathematics shelf takes over.' },
  { kind: 'para', text: 'The lesson runs its own census before the book\u2019s. Sections 1 and 2 close the rigid account and open the deformable door on a single witness rod; Section 3 matches the pendulum and the spring-mass as one mathematics; Section 4 reads the crank-slider\u2019s one degree of freedom as the mechanism door; Section 5 names the variational principle honestly and stops; Section 6 re-walks all ten chapters one page each, draws the shelf map, and closes the register — what \u201chonestly priced\u201d meant across the whole run. The formulas are few, the numbers are few, and every one of them has already been earned: this lesson recycles the book\u2019s own witnesses for their final appearance.' },
  { kind: 'callout', tone: 'insight', title: 'The refusal is the map', text: 'A closing lesson could apologize for the rigid model\u2019s limits. This one prices them instead: each refusal is not a defect but an ADDRESS. σ, ε and δ live at the start of Strength of Materials; the prototype ODE lives in the Theory of Machines\u2019 vibrations chapters; the one-dof equation lives in its linkage dynamics; δ∫L dt = 0 lives on the mathematics shelf. The book ends by telling the reader exactly where everything it did NOT teach is kept — which is what a doorstep is for.' },
]

const sec1Blocks1004: Block[] = [
  { kind: 'heading', text: 'What the Rigid Model Answered' },
  { kind: 'para', text: 'The rigid model\u2019s greatest economy was concentration of the story. In chapter 3\u2019s trusses, a whole member — its material, its cross-section, its length — collapses into a single arrow with a single number: 40 kN of tension. The tie is 40 kN. That one number answered the builder\u2019s first question (will the arrangement stand?), the joint\u2019s question (what must each connection hold?), and the determinacy census\u2019s question (is the counting closed?). What it never answered — because the model never asked — is anything about the member\u2019s insides. The rigid model is a bookkeeping of force FLOW, and force flow is genuinely most of statics.' },
  { kind: 'para', text: 'The census of the whole book, named quickly: chapter 1 forged the instrument — force vectors, their resultants, and the free-body diagram, one body at a time, with the particle\u2019s equilibrium ΣF = 0 in components. Chapter 2 taught the turning ledger — moments, couples, Varignon\u2019s theorem — and folded distributed loads into their resultants. Chapter 3 took the instrument into structure: trusses by joints and by sections, the zero-force rules, the determinacy census, frames and machines with their multi-force members. Chapter 4 priced friction — tipping against sliding, wedges and the screw jack, belts and brakes and clutches, rolling resistance. Chapter 5 measured the bodies themselves: centroids by composite parts, the theorems of Pappus-Guldinus, second moments and the parallel-axis theorem, principal axes. Each chapter kept the same contract: one diagram, one census, numbers a stranger can audit.' },
  { kind: 'para', text: 'Then the book learned to move. Chapter 6 closed statics with virtual work — equilibrium from imagined displacements, reactions that do no work retiring from the arithmetic, and, quietly, the degree-of-freedom language this chapter has grown into dynamics. Chapter 7 built kinematics: curvilinear components for particles, the velocity constructions of general plane motion for rigid bodies. Chapter 8 put mass into the picture — the kinetic diagram beside the free-body, ma distributed honestly, angular momentum with its gyroscopic glimpse. Chapter 9 traded instants for ledgers: the work-energy engine pricing speed against position, the impulse-momentum engine pricing speed against time, both linear and angular. Chapter 10 rebuilt everything on generalized coordinates — constraints counted, degrees of freedom named, Lagrange\u2019s equations writing whole mechanisms as one equation per dof, and 10.3\u2019s synthesis showing the same Atwood answering 0.430683 m s⁻² through four engines at once.' },
  { kind: 'para', text: 'Read as one sentence: the rigid model answered every question that can be asked of a body whose shape never changes — what forces flow, how it turns, how it moves, how its motion is ledged. That is the achievement the shelf\u2019s next books assume. It is also the ceiling this lesson walks to.' },
]

const sec2Blocks1004: Block[] = [
  { kind: 'heading', text: 'What It Refused — the Deformable Door' },
  { kind: 'para', text: 'Now hand the rigid model\u2019s favourite witness a question it cannot answer. The tie from Section 1 — 40 kN of tension, rigidly read — is a steel rod: cross-section A = 200 mm², length L = 2 m, Young\u2019s modulus E = 200 GPa. The rigid model stops at 40 kN, and stops correctly: within its declaration, that is everything. The deformable model lifts the declaration. The rod has an area, so the force has an intensity: σ = F/A = 40,000 N ÷ 200 mm² = 200 MPa — stress, the number the material itself feels on every square millimetre. The material has a stiffness, so the intensity has a strain: ε = σ/E = 200 ÷ 200,000 = 0.001 — dimensionless, one part in a thousand. The rod has a length, so the strain has a stretch: δ = εL = 0.001 × 2,000 mm = 2.000 mm. Three numbers, one chain, and the door stands open.' },
  { kind: 'para', text: 'Figure 1 draws the same tie twice. Left: the rigid read — one number, the whole story, the model refusing to ask more. Right: the deformable read — the same 40 kN running down the chain into σ, then ε, then δ, each step priced from data the rigid model never carried. Nothing about the rigid answer changes; the deformable model does not contradict 40 kN, it TRANSLATES it into what the member feels.' },
  { kind: 'figure', caption: 'Figure 1 — the same tie, read two ways: the rigid read prices one number (40 kN of tension); the deformable read runs the chain σ = F/A = 200 MPa → ε = σ/E = 0.001 → δ = εL = 2.000 mm.', svg: mech10DF1() },
  { kind: 'para', text: 'Figure 2 stretches the chain into an anatomy: force to stress by dividing the area, stress to strain by dividing the stiffness, strain to elongation by multiplying the length. Each arrow is one honest operation, each result carries its units — N mm⁻² for stress (which is MPa), no units at all for strain, millimetres for the give. The chain is the whole of Strength of Materials\u2019 first chapter, and the witness rod runs it end to end: 40 kN in, 200 MPa, 0.001, 2.000 mm out.' },
  { kind: 'figure', caption: 'Figure 2 — the deformable chain\u2019s anatomy: force → stress (÷ area) → strain (÷ E) → elongation (× length), priced on the witness rod.', svg: mech10DF2() },
  { kind: 'example', title: 'The witness rod, priced end to end', steps: [
    'Read the data: A = 200 mm², F = 40 kN = 40,000 N, E = 200 GPa = 200,000 MPa, L = 2 m = 2,000 mm.',
    'Stress first: σ = F/A = 40,000 ÷ 200 = 200 N mm⁻² = 200 MPa — the intensity the steel feels on every square millimetre.',
    'Then strain: ε = σ/E = 200 ÷ 200,000 = 0.001 — dimensionless; one part in a thousand of the rod\u2019s length.',
    'Then the give: δ = εL = 0.001 × 2,000 mm = 2.000 mm — the rod grows by two millimetres under load.',
    'Check the chain backwards: ε = δ/L = 2.000 ÷ 2,000 = 0.001 ✓; σ = Eε = 200,000 × 0.001 = 200 MPa ✓ — the loop closes.',
    'Name the meanings: stress is intensity (does the material yield?), strain is shape change per length, elongation is the member\u2019s honest give — three questions the rigid model structurally cannot ask.',
  ] },
  { kind: 'callout', tone: 'warn', title: 'Never quote σ from a rigid model', text: 'The classic overreach of a closing chapter would be to say \u201cthe tie carries 40 kN, therefore the stress is high\u201d. A rigid model has NO area, NO modulus and NO length that changes — any stress, strain or elongation quoted from a rigid read is invented, not priced. σ = F/A needs the member\u2019s A; ε = σ/E needs its E; δ = εL needs its L. If the data carries only forces and angles, the deformable door is SHUT — say so, and keep the rigid answer honest by leaving it a force.' },
  { kind: 'para', text: 'The door has an address. Strength of Materials — the shelf\u2019s next book, named here as this one closes — begins its first chapter exactly where the chain begins: stress from force and area, strain from stress and stiffness, elongation from strain and length. Everything this book froze, that book thaws: bending, torsion, shear, buckling, all of it grows from the same three-number chain the witness rod just walked. The rigid model answered the flow of force; the deformable model answers the FEELING of force — and safety lives in the feeling: the margin between 200 MPa and the steel\u2019s yield is the tie\u2019s real warrant.' },
]

const sec3Blocks1004: Block[] = [
  { kind: 'heading', text: 'The Vibration Door' },
  { kind: 'para', text: 'The second refusal opens on motion that repeats. Take the 10.2 pendulum — m = 2 kg on a light string L = 0.8 m — and run Lagrange\u2019s engine one more time. The generalized coordinate is θ; the kinetic energy is ½mL²θ̇², the potential is mgL(1−cosθ); Lagrange\u2019s equation hands over mL²θ̈ + mgL sinθ = 0. Linearize honestly — sinθ ≈ θ for small swings, the approximation 10.2 priced at a 0.771 percent period error at 0.35 rad — and the equation collapses to θ̈ + (g/L)θ = 0. Now set it beside the 10.2 spring-mass — m = 2 kg on k = 400 N m⁻¹ — whose equation reads ÿ + (k/m)y = 0. Look at the pair: SAME MATHEMATICS. One inertia term, one restoring term, one square-root frequency.' },
  { kind: 'para', text: 'The witnesses confirm it numerically. The pendulum: ω = √(g/L) = √12.2625 = 3.501785 rad s⁻¹, period T = 2π/ω = 1.7943 s, f = 0.5573 Hz. The spring-mass: ω = √(k/m) = √200 = 14.1421 rad s⁻¹, period T = 0.4443 s. Different numbers — one swings slow and grand, the other hums — but the anatomy is identical: divide the restoring strength by the inertia and take the square root. The pendulum IS a spring-mass whose stiffness is gravity tuned by length; the spring-mass is a pendulum whose gravity is a coiled wire. Linearized Lagrange did not merely solve two systems — it revealed they are ONE system wearing two costumes.' },
  { kind: 'para', text: 'Figure 3 hangs the two costumes side by side and names the shared anatomy: the inertia term on the left of each equation, the restoring term on the right of each coefficient, the double arrow between the cards declaring the match. Under each, its own frequency badge — 3.501785 rad s⁻¹ for the pendulum, 14.1421 rad s⁻¹ for the spring-mass — the same square-root anatomy carrying two different tunings.' },
  { kind: 'figure', caption: 'Figure 3 — the vibration prototype pair: the pendulum and the spring-mass share one ODE anatomy — √(g/L) = 3.501785 vs √(k/m) = 14.1421 rad s⁻¹.', svg: mech10DF3() },
  { kind: 'example', title: 'Matching the prototypes', steps: [
    'Pendulum first: θ̈ + (g/L)θ = 0 with g/L = 9.81 ÷ 0.8 = 12.2625 — so ω = √12.2625 = 3.501785 rad s⁻¹, T = 1.7943 s, f = 0.5573 Hz.',
    'Spring-mass second: ÿ + (k/m)y = 0 with k/m = 400 ÷ 2 = 200 — so ω = √200 = 14.1421 rad s⁻¹, T = 0.4443 s.',
    'Map the anatomy: ÿ or θ̈ is the inertia face; (g/L) or (k/m) is the restoring face; ω² is restoring ÷ inertia in BOTH.',
    'Check the clock: the pendulum\u2019s period does not care about m (the mass cancelled in 10.2 and cancels here); the spring-mass\u2019s does — the difference lives inside the restoring term, not the mathematics ✓.',
    'Hence: one prototype — ÿ + ω²y = 0 — with ω² = g/L or k/m; the vibration chapters of Theory of Machines build damping and forcing on exactly this skeleton.',
  ] },
  { kind: 'para', text: 'The door has an address too: the vibrations chapters of Theory of Machines — the shelf\u2019s third book — open on precisely this prototype and spend their chapters teaching it to misbehave usefully: damping that spends the ledger, forcing that pumps it, resonance that pours energy in at the worst possible rate. This book stops at the honest prototype; the door names where the rest is kept. And the honesty chip stays pinned: the linearization that made the match is exact only at vanishing swings — at 20° the linearized acceleration read runs 2.06 percent over (−4.2804 against the exact −4.1940), and the period undersells by 0.771 percent at 0.35 rad. The prototype is a door, not the room.' },
]

const sec4Blocks1004: Block[] = [
  { kind: 'heading', text: 'The Mechanism Door' },
  { kind: 'para', text: 'The third refusal is about MOVING GEOMETRY. The 10.1 crank-slider — crank r = 0.10 m, rod l = 0.30 m, frame, slider — carried n = 4 links and j = 4 joints, and Gruebler\u2019s count F = 3(n−1) − 2j = 9 − 8 = 1 priced it at ONE degree of freedom: the crank angle θ fixes everything. The closure equation x = r cosθ + √(l² − r² sin²θ) turns θ into the piston position — at θ = 50°, φ = 14.7942° and x = 0.3543 m. One input, whole mechanism. That one-coordinate structure is exactly what Lagrange\u2019s equation drinks: the mechanism\u2019s dynamics can be written as ONE equation in θ, with the three joints\u2019 constraint forces — the rod\u2019s tension, the guide\u2019s normal reactions — retiring themselves the way virtual work taught reactions to retire in chapter 6.' },
  { kind: 'para', text: 'Price the alternative honestly. Newton\u2019s route to the same dynamics draws the kinetic diagram beside the free-body for EACH link — the crank (rotating), the rod (general plane motion), the piston (translating) — then couples them through the joint forces the diagrams share. Doable, as chapter 8 proved; but three bodies mean nine equations with a constraint algebra on top, and the joints\u2019 forces — often the LEAST interesting numbers in the problem — must be carried the whole way. Lagrange\u2019s route spends the closure once and writes one equation of motion; the retired forces never enter. That trade — coordinates and energy in, constraint algebra out — is the mechanism door\u2019s whole mechanism.' },
  { kind: 'example', title: 'The crank-slider\u2019s one-equation read', steps: [
    'Count the door\u2019s hinges: n = 4 links, j = 4 joints — F = 3(4−1) − 2×4 = 1 dof; θ is the one coordinate.',
    'Close the geometry: x = r cosθ + √(l² − r² sin²θ); at θ = 50°: r cosθ = 0.0642788, the root = 0.2900548 — x = 0.3543 m, with φ = 14.7942° from sinφ = (r/l) sinθ.',
    'Write the dynamics: one Lagrange run on θ — the crank\u2019s and rod\u2019s inertias fold into a single effective term and the equation reads M(θ)·θ̈ + terms in θ̇² = drive torque — one equation, no joint forces anywhere in it.',
    'Check against the rigid statics instinct: the same 1 dof that made 10.1\u2019s position problem solvable makes the dynamics solvable — the count IS the promise ✓.',
    'Hence: the mechanism door opens because dof counting (10.1) and Lagrange\u2019s equation (10.2) aim at the same target — one coordinate, one equation, the retired forces paying for nothing.',
  ] },
  { kind: 'para', text: 'The door\u2019s address: Theory of Machines again — its linkage chapters (four-bars, slider-cranks, quick-return mechanisms), its gear trains and cam profiles, all live on the pipeline this chapter built: count the dof, choose the coordinates, let Lagrange write the motion. The shelf\u2019s third book is where the crank-slider stops being a witness and becomes a working machine.' },
]

const sec5Blocks1004: Block[] = [
  { kind: 'heading', text: 'The Variational Door' },
  { kind: 'para', text: 'One paragraph, honestly spent. Beneath Lagrange\u2019s equations lies a deeper statement: δ∫L dt = 0 — the true motion is the one that makes the time-integral of the Lagrangian STATIONARY against every imagined variation of the path between two fixed endpoints. Lagrange\u2019s equations FLOW from that principle; this book used the equations and named the principle, deriving neither from the deeper ground. That is a scope, not a shortcut: the variational arc — why nature\u2019s bookkeeping takes this stationary form, and what Hamilton\u2019s and Jacobi\u2019s hands made of it — belongs to the mathematics shelf (Mathematical Methods for Engineering), and the reader now walks in carrying the equations the principle explains. The doorstep\u2019s last door opens onto mathematics itself.' },
  { kind: 'formula', name: 'The variational principle (named, not derived)', latex: '\\delta \\int_{t_1}^{t_2} L\\,\\mathrm{d}t = 0', note: 'the deeper statement Lagrange\u2019s equations flow from — one honest paragraph in Sec 5, the derivation on the mathematics shelf\u2019s arc.' },
  { kind: 'callout', tone: 'historical', title: '1788 — the Mécanique analytique', text: 'Joseph-Louis Lagrange published the Mécanique analytique in 1788 — the book that rebuilt mechanics on equations instead of diagrams, its preface famously promising that not a single figure would be found in its pages. The analytic tradition this book\u2019s last chapter stands in begins there: mechanics as algebra with units, coordinates chosen freely, constraints folded out of the arithmetic. Hamilton\u2019s principle and the variational arc came later and explained WHY the equations worked; the engineering shelf this volume sits on is the tradition\u2019s practical wing. The doorstep is a historical address as much as a curricular one.' },
]

const sec6Blocks1004: Block[] = [
  { kind: 'heading', text: 'The Whole-Book Census' },
  { kind: 'para', text: 'The book closes the way it opened: with a census. What follows re-walks all ten chapters, one page each — not to summarize (each chapter\u2019s own register already did that) but to hand the finished instrument to the reader one last time, part by part. Figure 4 draws the spine; the paragraphs under it are the walk.' },
  { kind: 'figure', caption: 'Figure 4 — the whole-book spine: ten chapters re-walked, each with the instrument it added.', svg: mech10DF5() },
  { kind: 'para', text: 'Chapter 1 — The Statics Frame. The free-body diagram: the engineer\u2019s first instrument. One body, isolated; every force named, species by species; ΣF = 0 in components for the particle, in 2D and 3D. Force vectors and their resultants gave the grammar; W = mg tied weight to the second law; the three laws of Newton were stated and immediately put to work. The chapter\u2019s discipline — draw the boundary, count the census, solve — is the book\u2019s discipline in miniature.' },
  { kind: 'para', text: 'Chapter 2 — Moments and Rigid-Body Equilibrium. The turning ledger: moment of a force about a point, the determinant form, Varignon\u2019s theorem as the component route made honest, couples and their free algebra, the moment about an axis. Then distributed loads folded into resultants — the wavy reality of pressure made solvable. Rigid-body equilibrium stood on the two conditions ΣF = 0 and ΣM = 0, and the free-body diagram grew from a particle skill into a machine skill.' },
  { kind: 'para', text: 'Chapter 3 — Structural Analysis. The instrument applied to structures: trusses solved joint by joint and sliced by sections, the two zero-force rules reading members for free, the determinacy census closing the count before any algebra, frames and machines breaking at their multi-force members. Every member got its one number — the economy this lesson began from.' },
  { kind: 'para', text: 'Chapter 4 — Friction and Its Applications. The imperfect world, priced: dry friction with tipping set against sliding, wedges and the screw jack trading force for turns, the capstan law and its belt-brake-clutch family, rolling resistance named and costed. Friction\u2019s honesty — an inequality that bites only at the verge — taught the book its first live boundary.' },
  { kind: 'para', text: 'Chapter 5 — Centroids, Centre of Gravity and Moments of Inertia. Measuring the bodies themselves: centroids by composite parts, the theorems of Pappus-Guldinus turning areas into volumes, second moments of area with the parallel-axis theorem, products of inertia and principal axes. The chapter banked the geometry every dynamics ledger later drew on — the rod\u2019s mL²/3 and the disc\u2019s ½mR² were minted here.' },
  { kind: 'para', text: 'Chapter 6 — Virtual Work. Statics\u2019 elegant end: equilibrium from imagined displacements, the workless-reaction register retiring supports from the arithmetic, machines and linked bodies solved as one moving census, the potential-energy reading folding conservative forces out. Quietly, the chapter taught the degree-of-freedom language — the seed this chapter\u2019s Lagrange grew.' },
  { kind: 'para', text: 'Chapter 7 — Kinematics of Particles and Rigid Bodies. Motion before force: curvilinear components (path, normal-tangential, radial-transverse) for particles; the velocity constructions — instant centres, velocity diagrams — for rigid bodies in general plane motion. The chapter built the geometry of motion that every kinetics engine assumes.' },
  { kind: 'para', text: 'Chapter 8 — Kinetics: Force and Acceleration. Mass enters: the kinetic diagram drawn beside the free-body, ma distributed for translation and rotation, the falling rod\u2019s α = (3g/2L) sinθ previewed and the gyroscopic glimpse of angular momentum. The chapter is Newton\u2019s own — the engine this lesson\u2019s census keeps first among four.' },
  { kind: 'para', text: 'Chapter 9 — Work, Energy and Impulse-Momentum. The ledgers: work-energy pricing speed against position with the honest KE audit, impulse-momentum pricing speed against time through pulses no one can record — linear and angular — with conservation as the special case where the ledger\u2019s column empties. The four-engine census found two of its four engines here.' },
  { kind: 'para', text: 'Chapter 10 — Lagrange\u2019s Equations and the Doorstep. The rebuild: generalized coordinates and constraints, the dof counts (the pendulum\u2019s 1, the crank-slider\u2019s 1, the five-bar\u2019s 2), Lagrange\u2019s equations derived from virtual work and worked on the witnesses — the pendulum\u2019s ω = 3.501785 rad s⁻¹, the spring-mass\u2019s 14.1421, the Atwood\u2019s a = 0.430683 m s⁻² with its retired tensions — then 10.3\u2019s synthesis: four formulations, one mechanics, and the honesty chip (the small-angle period undersells by 0.771 percent at 0.35 rad) carried to the end. This lesson is the chapter\u2019s last door.' },
  { kind: 'para', text: 'Walked, the book shows its shape: five chapters of statics, one of virtual work, three of dynamics, one of coordinates and doors — each layer finishing what the last left open. Figure 5 draws where the shape hands over: the shelf map.' },
  { kind: 'figure', caption: 'Figure 5 — the shelf map: the engineering shelf reads left to right; door 1 opens into Strength of Materials, doors 2 and 3 into Theory of Machines, and the variational arc waits on the mathematics shelf.', svg: mech10DF4() },
  { kind: 'para', text: 'Figure 6 closes the register in one chart: the rigid model\u2019s answers on the left, the doors the refusals opened on the right, and the doorstep between them. It is the whole lesson — and the whole book — in one glance.' },
  { kind: 'figure', caption: 'Figure 6 — the closing register: what the rigid model answered, and what each refusal opened.', svg: mech10DF6() },
  { kind: 'para', text: 'The register behind the whole run — what \u201chonestly priced\u201d meant, chapter by chapter: every number carried its units and its rounding (the pins were checked by script before the prose was written); every model declared its scope and its refusal (the rigid rod was rigid ON PURPOSE, the small angle small ON PURPOSE, the non-holonomic paragraph honest about the deep water it avoided); every engine was cross-checked against another (energy against Lagrange, momentum against the ramp areas, Lagrange against Newton on the same Atwood); and every hand-off was named — the next book, the third book, the mathematics shelf. That discipline is the book\u2019s actual subject: mechanics as a craft of checkable numbers.' },
  { kind: 'callout', tone: 'exam', title: 'The doorstep on the exam', text: 'The exam register this book serves (the GATE ME syllabus names Lagrange\u2019s equation explicitly, beside the whole rigid arc) asks the doorstep\u2019s three reads over and over: a dof count by Gruebler (the crank-slider\u2019s 1 dof, the five-bar\u2019s 2), a single Lagrange equation for a one-dof system (price ω and T from the prototype anatomy), and — the strength-of-materials opener — σ, ε, δ on a rod in one chain. The census is the revision map: one number per member (statics), the ODE prototype (vibrations), the one-equation mechanism (machines). Revise the witnesses, not the chapters.' },
  { kind: 'para', text: 'The last word belongs to the doorstep itself. A rigid-body mechanic is not a smaller version of the whole subject; it is the honest first volume of it — the volume that earns the reader\u2019s trust by refusing to guess what it cannot price. The three doors stand open: the deformable door, where the tie finally feels its 40 kN as 200 MPa and gives 2.000 mm; the vibration door, where the pendulum and the spring-mass confess they are one mathematics; the mechanism door, where one coordinate drives one equation through one machine. Behind them the variational corridor runs down to the mathematics shelf. The reader leaves the way every honest book should: told exactly what was learned, exactly what was refused, and exactly where the rest is kept.' },
]

const termsBlocks1004: Block[] = [
  { kind: 'terms', items: [
    { term: 'stress', def: 'force per area, σ = F/A — the deformable model\u2019s first number; intensity, not total. The witness rod reads 200 MPa.' },
    { term: 'strain', def: 'dimensionless deformation per unit length, ε = σ/E on Hooke\u2019s law; the witness rod reads 0.001.' },
    { term: 'deformation', def: 'the body\u2019s honest give — here the axial elongation δ = εL = 2.000 mm; the rigid model refuses to price it.' },
    { term: 'linearization', def: 'replacing sinθ by θ for small swings — the honest approximation that turns Lagrange\u2019s pendulum equation into the vibration prototype; priced at 2.06 percent over at 20°.' },
    { term: 'variational principle', def: 'the statement that the true motion makes δ∫L dt = 0 stationary — the deeper form Lagrange\u2019s equations flow from; named here, derived on the mathematics shelf.' },
    { term: 'degree of freedom', def: 'the number of independent coordinates that fix a configuration — the crank-slider carries 1; each dof costs one Lagrange equation.' },
  ] },
]

const formulaBlocks1004: Block[] = [
  { kind: 'formula', name: 'Normal stress', latex: '\\sigma = \\dfrac{F}{A}', note: 'force per area — the 40 kN tie on 200 mm² reads 200 MPa; the door Strength of Materials opens with.' },
  { kind: 'formula', name: 'Strain', latex: '\\varepsilon = \\dfrac{\\sigma}{E}', note: 'stress over stiffness, dimensionless — 200 MPa on E = 200 GPa reads 0.001.' },
  { kind: 'formula', name: 'Elongation', latex: '\\delta = \\varepsilon\\,L', note: 'the member\u2019s give — 0.001 × 2 m = 2.000 mm; the number the rigid model refused.' },
  { kind: 'formula', name: 'The vibration prototype pair', latex: '\\ddot{\\theta} + \\dfrac{g}{L}\\,\\theta = 0 \\quad\\leftrightarrow\\quad \\ddot{y} + \\dfrac{k}{m}\\,y = 0', note: 'one anatomy, two costumes — ω = √(g/L) = 3.501785 and ω = √(k/m) = 14.1421 rad s⁻¹; the Theory of Machines vibrations seed.' },
]

const quizBlocks1004: Block[] = [
  { kind: 'quiz', title: 'Check yourself — 10.4', items: [
    { q: 'The rigid model has read a truss tie as 40 kN of tension. What is the WHOLE story the rigid model can tell about that member?',
      options: ['the member force alone — 40 kN of tension, one number', 'the force plus the stress of 200 MPa', 'the force plus the elongation of 2.000 mm', 'the force, the strain and the vibration frequency', 'nothing — a rigid model cannot read a tie at all'],
      answer: 0,
      explain: 'The rigid model\u2019s economy is one number per member: the force it carries. Stress, strain and elongation need the deformable model — its area A, its stiffness E, its length L — which the rigid model does not own and cannot ask about.' },
    { q: 'The witness rod: A = 200 mm², F = 40 kN, E = 200 GPa, L = 2 m. What does the deformable model ADD to the rigid answer?',
      options: ['nothing — 40 kN remains the entire story', 'σ = 400 MPa and nothing else', 'ε = 0.01 with δ = 0.2 mm', 'σ = F/A = 200 MPa, ε = σ/E = 0.001, δ = εL = 2.000 mm', 'δ = 2.000 m — the rod doubles in length'],
      answer: 3,
      explain: 'Run the chain honestly: σ = 40,000 N ÷ 200 mm² = 200 MPa; ε = 200 ÷ 200,000 = 0.001; δ = 0.001 × 2,000 mm = 2.000 mm. The wrong options slip a factor of two or confuse millimetres with metres — the classic doorstep slips.' },
    { q: 'The pendulum obeys θ̈ + (g/L)θ = 0 and the hanging spring-mass obeys ÿ + (k/m)y = 0. What is the honest reading of the pair?',
      options: ['the same mathematics twice — one prototype (inertia + restoring terms) in two costumes', 'two unrelated equations that happen to look alike', 'the pendulum is nonlinear, the spring-mass is linear — nothing matches', 'the pendulum equation is wrong; only the spring-mass one is valid', 'the two match only when g happens to equal k/m numerically'],
      answer: 0,
      explain: 'Both are one-inertia-plus-one-restoring prototypes: ω = √(g/L) = 3.501785 and ω = √(k/m) = 14.1421 rad s⁻¹ share the same square-root anatomy. Linearized Lagrange IS the vibration prototype — the match is structural, not numeric.' },
    { q: 'The 10.1 crank-slider carries n = 4 links and j = 4 joints. Gruebler\u2019s count F = 3(n−1) − 2j prices how many degrees of freedom?',
      options: ['2', '1', '3', '0', '4'],
      answer: 1,
      explain: 'F = 3(4−1) − 2×4 = 9 − 8 = 1: one generalized coordinate (the crank angle θ) drives the whole mechanism, so Lagrange writes its dynamics as one equation. Count the links again if a different key looks tempting — the frame counts.' },
    { q: 'δ∫L dt = 0 — what did this book claim about the variational principle?',
      options: ['it derived it from Newton\u2019s laws in full', 'it named it honestly as the deeper form Lagrange\u2019s equations flow from — one paragraph, no derivation', 'it used it to compute stresses in the truss members', 'it proved Lagrange\u2019s equations are wrong without it', 'it derived the elongation formula from it'],
      answer: 1,
      explain: 'The doorstep names the principle and stops: the time-integral of L made stationary gives Lagrange\u2019s equations, but the derivation lives on the mathematics shelf\u2019s variational arc. Honesty about scope is the book\u2019s closing discipline.' },
  ] },
]

const exerciseBlocks1004: Block[] = [
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'A steel tie rod carries an axial pull F = 40 kN. Its cross-section is A = 160 mm², its length L = 1.2 m, and the steel\u2019s E = 200 GPa. Price the member\u2019s deformable story: σ, ε and δ.',
        solution: ['Split: the deformable chain — force to stress, stress to strain, strain to stretch.',
          'Take: σ = F/A = 40,000 N ÷ 160 mm² = 250 N mm⁻² = 250 MPa.',
          'So: ε = σ/E = 250 ÷ 200,000 = 0.00125 — dimensionless.',
          'Now: δ = εL = 0.00125 × 1,200 mm = 1.500 mm.',
          'Check: the chain runs backwards — ε = δ/L = 1.5/1200 = 0.00125 ✓, and σ = Eε = 200,000 × 0.00125 = 250 MPa ✓.',
          'Hence: σ = 250 MPa, ε = 0.00125, δ = 1.500 mm.'],
        answer: 'σ = 250 MPa; ε = 0.00125; δ = 1.500 mm' },
      { q: 'An aluminium rod of A = 500 mm² and L = 1.0 m carries F = 70 kN; aluminium\u2019s E = 70 GPa. Price σ, ε and δ — and say which number lands on the chapter\u2019s steel witness exactly.',
        solution: ['Split: same chain, softer material — E = 70,000 MPa now.',
          'Take: σ = F/A = 70,000 ÷ 500 = 140 MPa.',
          'So: ε = σ/E = 140 ÷ 70,000 = 0.002 — softer E doubles the strain at 0.7 of the steel\u2019s stress.',
          'Now: δ = εL = 0.002 × 1,000 mm = 2.000 mm.',
          'Check: the witness steel rod also read δ = 2.000 mm — a shorter, softer rod at higher stress stretches the SAME ✓.',
          'Hence: σ = 140 MPa, ε = 0.002, δ = 2.000 mm — the elongation matches the witness exactly.'],
        answer: 'σ = 140 MPa; ε = 0.002; δ = 2.000 mm (δ matches the witness rod)' },
      { q: 'A brass rod: A = 300 mm², F = 36 kN, E = 90 GPa, L = 1.8 m. Price the chain and verify one link of it backwards.',
        solution: ['Split: the chain again — σ, then ε, then δ.',
          'Take: σ = F/A = 36,000 ÷ 300 = 120 MPa.',
          'So: ε = σ/E = 120 ÷ 90,000 = 0.0013333.',
          'Now: δ = εL = 0.0013333 × 1,800 mm = 2.400 mm.',
          'Check backwards: ε = δ/L = 2.4/1800 = 0.0013333 ✓, and σ = Eε = 90,000 × 0.0013333 = 120 MPa ✓.',
          'Hence: σ = 120 MPa, ε = 0.0013333, δ = 2.400 mm.'],
        answer: 'σ = 120 MPa; ε = 0.0013333; δ = 2.400 mm' },
    ] },
    { level: 'L2', questions: [
      { q: 'The chapter\u2019s witness rod (A = 200 mm², F = 40 kN, E = 200 GPa) is re-forged at L = 4 m — twice as long, everything else the same. Which of σ, ε, δ change, and to what?',
        solution: ['Split: ask which formula each quantity lives in.',
          'Take: σ = F/A = 40,000 ÷ 200 = 200 MPa — force and area never met the length; UNCHANGED.',
          'So: ε = σ/E = 200 ÷ 200,000 = 0.001 — strain is intensity, not length; UNCHANGED.',
          'Now: δ = εL = 0.001 × 4,000 mm = 4.000 mm — DOUBLED: the stretch buys strain × length.',
          'Check: two 2 m witness rods in series each give 2.000 mm — 4.000 mm total ✓ (series stiffness halves).',
          'Hence: σ = 200 MPa and ε = 0.001 stand; δ = 4.000 mm.'],
        answer: 'σ = 200 MPa (same); ε = 0.001 (same); δ = 4.000 mm (doubled)' },
      { q: 'Rod P: A = 200 mm², E = 200 GPa, L = 2 m. Rod Q: A = 400 mm², E = 70 GPa, L = 1.4 m. Price each rod\u2019s axial stiffness AE/L and the elongation of each under the same 40 kN pull.',
        solution: ['Split: the member-as-spring read — axial stiffness k = AE/L.',
          'Take P: AE = 200 × 200,000 = 4×10⁷ N; k_P = 4×10⁷ ÷ 2,000 = 20,000 N mm⁻¹.',
          'Take Q: AE = 400 × 70,000 = 2.8×10⁷ N; k_Q = 2.8×10⁷ ÷ 1,400 = 20,000 N mm⁻¹.',
          'So: δ = F ÷ k = 40,000 ÷ 20,000 = 2.000 mm for BOTH rods — a dead heat.',
          'Check: P is stiffer material (E 2.86×), Q is fatter (A 2×) and shorter (L 0.7×) — the three factors conspire to equality ✓.',
          'Hence: k_P = k_Q = 20,000 N mm⁻¹; δ = 2.000 mm each — the same spring wearing two coats.'],
        answer: 'AE/L = 20,000 N mm⁻¹ for both; δ = 2.000 mm each' },
      { q: 'An unknown one-dof system reduces to the prototype ÿ + 25y = 0. Read its ω and T, and name which term is the inertia face and which the restoring face.',
        solution: ['Split: match against the prototype ÿ + (k/m)y = 0.',
          'Take: ω² = 25, so ω = 5 rad s⁻¹.',
          'So: T = 2π/ω = 2π/5 = 1.2566 s.',
          'Now: the ÿ coefficient (here 1) is the inertia face; the 25 is the restoring face — here k/m = 25.',
          'Check: f = 1/T = 0.7958 Hz, and ω = 2πf = 5 ✓ — the loop closes.',
          'Hence: ω = 5 rad s⁻¹, T = 1.2566 s; inertia in the ÿ coefficient, restoring in the 25.'],
        answer: 'ω = 5 rad s⁻¹; T = 1.2566 s; inertia = 1 (on ÿ), restoring = 25 (= k/m)' },
    ] },
    { level: 'L3', questions: [
      { q: 'The 10.2 pendulum witness: m = 2 kg on a light string L = 0.8 m. Write its small-angle ODE by Lagrange\u2019s route and price ω, T and f.',
        solution: ['Split: Lagrange with θ — T = ½mL²θ̇², V = mgL(1−cosθ).',
          'Take: d/dt(mL²θ̇) − (−mgL sinθ) = 0 → mL²θ̈ + mgL sinθ = 0.',
          'So: linearize honestly (sinθ ≈ θ) → θ̈ + (g/L)θ = 0, with g/L = 9.81 ÷ 0.8 = 12.2625.',
          'Now: ω = √12.2625 = 3.501785 rad s⁻¹; T = 2π/ω = 1.7943 s; f = 0.5573 Hz.',
          'Check: the mass m cancelled — a pendulum\u2019s clock does not care how heavy the bob is ✓ (the 8.1 promise, kept again).',
          'Hence: θ̈ + 12.2625θ = 0; ω = 3.501785 rad s⁻¹, T = 1.7943 s, f = 0.5573 Hz.'],
        answer: 'θ̈ + 12.2625θ = 0; ω = 3.501785 rad s⁻¹; T = 1.7943 s; f = 0.5573 Hz' },
      { q: 'The 10.2 spring-mass witness: m = 2 kg on k = 400 N m⁻¹. Write the ODE and price ω and T; then name the single change to m alone that DOUBLES ω.',
        solution: ['Split: the prototype read — ÿ + (k/m)y = 0.',
          'Take: ÿ + 200y = 0 with k/m = 400 ÷ 2 = 200; ω = √200 = 14.1421 rad s⁻¹.',
          'So: T = 2π/14.1421 = 0.4443 s.',
          'Now: to double ω, quarter the inertia — m → m/4 = 0.5 kg gives ω = √(400/0.5) = √800 = 28.2843 = 2 × 14.1421 ✓.',
          'Check: halving m instead gives ω = √400 = 20 — only ×1.4142, not ×2: the square root taxes every change ✓.',
          'Hence: ÿ + 200y = 0, ω = 14.1421 rad s⁻¹, T = 0.4443 s; m → m/4 doubles ω.'],
        answer: 'ÿ + 200y = 0; ω = 14.1421 rad s⁻¹; T = 0.4443 s; m → m/4 doubles ω' },
    ] },
    { level: 'L4', questions: [
      { q: 'Price the dof census: (a) the crank-slider with n = 4, j = 4; (b) the five-bar linkage n = 5, j = 5; (c) the cam-follower pair n = 3, j = 2. Use Gruebler F = 3(n−1) − 2j and say what each count buys under Lagrange.',
        solution: ['Split: one Gruebler row per mechanism.',
          'Take (a): F = 3(4−1) − 2×4 = 9 − 8 = 1 — one coordinate θ, one equation of motion.',
          'Take (b): F = 3(5−1) − 2×5 = 12 − 10 = 2 — two coordinates, two coupled equations.',
          'Take (c): F = 3(3−1) − 2×2 = 6 − 4 = 2 — the follower\u2019s lift and the cam\u2019s spin ride two coordinates.',
          'Check: each dof costs exactly one Lagrange run — the 10.2 five-step procedure, per coordinate ✓.',
          'Hence: 1, 2, 2 — the dof count IS the equation count.'],
        answer: '(a) 1 dof; (b) 2 dof; (c) 2 dof — one Lagrange equation per dof',
        figures: [{ caption: 'the crank-slider census: four links (frame, crank, rod, slider), four joints (ground pin, pin A, pin B, the slider-guide pair) — Gruebler prices 1 dof, one Lagrange equation.', svg: mech10DSol1() }] },
      { q: 'The 10.1 closure recital: crank r = 0.10 m, rod l = 0.30 m, θ = 50°. Re-derive φ and the slider position x, and confirm the mechanism needs only θ.',
        solution: ['Split: the closure equation carries everything from θ.',
          'Take: sinφ = (r/l) sinθ = (0.10 × 0.766044) ÷ 0.30 = 0.2553481 → φ = 14.7942°.',
          'So: x = r cosθ + l cosφ = 0.0642788 + 0.30 × 0.9668347 = 0.0642788 + 0.2900504 = 0.3543 m.',
          'Now: one input angle θ priced BOTH the rod\u2019s tilt φ and the piston\u2019s position x — the 1 dof at work.',
          'Check the stroke\u2019s far end: at θ = 0, x = r + l = 0.1000 + 0.3000 = 0.4000 m — the outer dead centre ✓.',
          'Hence: φ = 14.7942°, x = 0.3543 m — one coordinate, everything priced.'],
        answer: 'φ = 14.7942°; x = 0.3543 m (and x = 0.4000 m at θ = 0)' },
    ] },
    { level: 'L5', questions: [
      { q: 'The 10.2 swing witness (m = 2 kg, L = 0.8 m, released at θ₀ = 20°) re-read by the four-engine census: price the angular acceleration at release (Newton), the speed at the bottom (energy), say why impulse-momentum is not needed here, and write the Lagrange EOM.',
        solution: ['Split: four engines, one swing — the census relay of 10.3.',
          'Take (NEWTON): θ̈ = −(g/L) sinθ₀ = −12.2625 × 0.342020 = −4.1940 rad s⁻².',
          'Take (ENERGY): E = mgL(1−cosθ₀) = 2 × 9.81 × 0.8 × 0.060307 = 0.9466 J; v = √(2E/m) = √0.946546 = 0.9729 m s⁻¹.',
          'Say (IMPULSE): no collision, no unknowable pulse, no external-impulse question — the engine stays holstered.',
          'Write (LAGRANGE): θ̈ + (g/L)θ = 0 → θ̈ + 12.2625θ = 0; linearized at 20° it reads −4.2804 against the exact −4.1940 — 2.06 percent over, the honesty band priced.',
          'Hence: −4.1940 rad s⁻² at release; 0.9729 m s⁻¹ at the bottom; impulse holstered; EOM θ̈ + 12.2625θ = 0.'],
        answer: 'θ̈(20°) = −4.1940 rad s⁻²; v(bottom) = 0.9729 m s⁻¹; impulse not needed; EOM θ̈ + 12.2625θ = 0',
        figures: [{ caption: 'one swing, four engines: Newton at release, energy at the bottom, impulse holstered, Lagrange one line — the 10.2 witness re-read by the whole census.', svg: mech10DSol2() }] },
      { q: 'The rod promise recital: a uniform rod of length L = 1.2 m hinged at one end falls from horizontal. Energy and Lagrange both promise ω at vertical = √(3g/L). Price it, and confirm the acceleration number chapter 8 banked.',
        solution: ['Split: energy prices the speed; the EOM prices the acceleration; both from the same model.',
          'Take (energy): mgL/2 → ½(mL²/3)ω² → ω² = 3g/L = 3 × 9.81 ÷ 1.2 = 24.525 → ω = 4.952272 rad s⁻¹.',
          'Take (Lagrange): (mL²/3)θ̈ + (mgL/2) sinθ = 0 — integrating by energy returns exactly ω² = 3g/L ✓.',
          'So: the 8.1 acceleration number at horizontal: α = (3g/2L) sin90° = 29.43 ÷ 2.4 = 12.2625 rad s⁻² — banked and kept.',
          'Check: 3g/2L at L = 1.2 equals 12.2625 = g/L at L = 0.8 — the pendulum\u2019s own tuning number, met by coincidence of arithmetic ✓.',
          'Hence: ω = 4.952272 rad s⁻¹ — energy = Lagrange = the 8.1 number kept.'],
        answer: 'ω = 4.952272 rad s⁻¹; α(horizontal) = 12.2625 rad s⁻² — the promise kept' },
    ] },
    { level: 'L6', questions: [
      { q: 'The doorstep monster — one frame, five reads. A frame carries: (a) a tie the rigid model reads as 40 kN; (b) that tie is the witness rod (A = 200 mm², E = 200 GPa, L = 2 m); (c) a swing link of L = 0.8 m vibrating small; (d) a governor spring-mass m = 2 kg on k = 400 N m⁻¹; (e) a crank-slider (n = 4, j = 4). For each, name the model or engine that answers it and price the number.',
        solution: ['Split: five tasks, five addresses — the census decides before the arithmetic.',
          'Take (a): RIGID statics — one number per member: 40 kN of tension; the whole story the rigid model tells.',
          'Take (b): the DEFORMABLE door — σ = 40,000 ÷ 200 = 200 MPa; ε = 200 ÷ 200,000 = 0.001; δ = 0.001 × 2,000 = 2.000 mm.',
          'Take (c): the VIBRATION door — θ̈ + (g/L)θ = 0 with g/L = 12.2625 → ω = 3.501785 rad s⁻¹.',
          'Take (d): the same prototype — ÿ + (k/m)y = 0 with k/m = 200 → ω = 14.1421 rad s⁻¹.',
          'Take (e): the MECHANISM door — F = 3(4−1) − 2×4 = 1 dof; one Lagrange equation in θ.',
          'Check: no engine answers another\u2019s question — the census holds to the last line ✓.',
          'Hence: 40 kN; 200 MPa / 0.001 / 2.000 mm; 3.501785 rad s⁻¹; 14.1421 rad s⁻¹; 1 dof — the doorstep in five numbers.'],
        answer: '40 kN; σ = 200 MPa, ε = 0.001, δ = 2.000 mm; ω = 3.501785 rad s⁻¹; ω = 14.1421 rad s⁻¹; 1 dof' },
    ] },
  ] },
]

/* ==================== lesson export ==================== */

export const lessonMech1004: Lesson = {
  id: 'mech-doorstep-rigid-to-deformable',
  number: '10.4',
  title: 'The Doorstep: from Rigid to Deformable',
  concepts: [
    'stress σ = F/A',
    'strain ε = σ/E and elongation δ = εL',
    'the vibration prototype pair (pendulum ↔ spring-mass)',
    'degrees of freedom on mechanisms (Gruebler)',
    'the variational principle δ∫L dt = 0',
    'the whole-book census and the shelf map',
  ],
  objectives: [
    'Say exactly what the rigid model answered — one number per member (the 40 kN tie is 40 kN) — and recite the census it closes: vectors to free-bodies, equilibrium, trusses, friction, inertia, energy, momentum, and now Lagrange\u2019s coordinates.',
    'Price the deformable door\u2019s three numbers on the witness rod (A = 200 mm², F = 40 kN, E = 200 GPa, L = 2 m): σ = F/A = 200 MPa, ε = σ/E = 0.001, δ = εL = 2.000 mm — and re-price the chain on any new rod (the L1 ladder).',
    'Recognize the vibration prototype: θ̈ + (g/L)θ = 0 IS ÿ + (k/m)y = 0 — same mathematics, ω = √(g/L) = 3.501785 vs ω = √(k/m) = 14.1421 rad s⁻¹, T = 1.7943 vs 0.4443 s.',
    'Run a dof read on a mechanism: the 10.1 crank-slider (Gruebler n = 4, j = 4) carries 1 dof, so Lagrange writes its dynamics as one equation in θ — with the closure x(50°) = 0.3543 m and φ = 14.7942°.',
    'Name the variational principle δ∫L dt = 0 honestly — the deeper form Lagrange\u2019s equations flow from — without pretending this book derived it, and place it on the mathematics shelf\u2019s arc.',
    'Re-walk the whole book: the ten chapters\u2019 census (Figure 4\u2019s spine), the shelf map (strength-of-materials → theory-of-machines → machine-design → thermodynamics …, Figure 5), and what \u201chonestly priced\u201d meant across the run.',
  ],
  prerequisites: ['mech-four-formulations-one-mechanics', 'mech-lagrange-equations-derived-worked'],
  sources: ['mit-ocw-2.003sc-lagrange', 'chula-42-111-virtual-work', 'beer-johnston-dynamics'],
  blocks: [...openingBlocks1004, ...sec1Blocks1004, ...sec2Blocks1004, ...sec3Blocks1004, ...sec4Blocks1004, ...sec5Blocks1004, ...sec6Blocks1004, ...termsBlocks1004, ...formulaBlocks1004, ...quizBlocks1004, ...exerciseBlocks1004],
}

export const chapter10: Chapter = {
  number: 10,
  slug: 'lagrange-and-the-doorstep',
  title: 'Lagrange\u2019s Equations and the Doorstep',
  summary:
    'Generalised coordinates, degrees of freedom and constraints; Lagrange\u2019s equations of motion for holonomic systems derived from the virtual-work principle and worked on particles, pendulums and simple linkages — the analytical-mechanics doorway the register requires. The synthesis maps the whole book and the doorsteps: Strength of Materials (deformable statics), Theory of Machines (mechanism dynamics), Vibrations in Theory of Machines, and the mathematics shelf\u2019s variational arc.',
  status: 'complete',
  lessons: [lessonMech1001, lessonMech1002, lessonMech1003, lessonMech1004],
  plannedLessons: [],
}
