import type { Chapter, Lesson } from '../../../types'

/**
 * Engineering Mechanics — chapter 3 "Structural Analysis" — COMPLETE (3 of 3).
 *
 * OPENED AND CLOSED by ENG RUN 4 (2026-11-29) under the whole-chapter
 * cadence: one swarm, one seat per lesson, the chapter closed COMPLETE in
 * the single run (the 3.2 seat died at the gateway deadline after staging
 * and was completed by the amendment-5 smaller-spec relaunch).
 *
 * The seats: 3.1 'Trusses: the Method of Joints' (mech301, 108/108, 8,223
 * words), 3.2 'Trusses: the Method of Sections' (mech302, 107/107, 12,848
 * words) and 3.3 'Frames and Machines: Multi-force Members' (mech303,
 * 117/117, 10,681 words). The census reconcile per the pointer's step (b):
 * the 'Engineering Aptitude Covering Logical Reasoning And Analytical
 * Ability' plannedLessons line was a Drive-TOC leak (not a mechanics lesson)
 * — trimmed per the MECH_CH01 trim law; the honest census is the THREE
 * lessons below (no unit-review seat).
 *
 * PROVENANCE: ground = the run's reference-scan-first pass (v9.2 amendment
 * 9): the LIVE re-verified Beer & Johnston 9e ch.6 section register
 * (catdir.loc.gov: 6.1-6.12), the banked Hibbeler 14e ch.5-6 register and
 * the NPTEL IIT-Madras NOC truss arc, with the library's written chs 1-2 as
 * the prerequisite base. Source keys live on the lessons and in
 * docs/project/SOURCE_LOG.md under the eng-mech-ground-ch03 block. Every
 * ARITHMETIC fact is brute-force pinned in
 * docs/research/mech-ch03-wip/pin_check_mech301.py (70/70 ALL GREEN; the
 * seats' engines refused nine first-draft pins, every catch recorded in
 * MECH_CH03_MASTER_PLAN.md) and re-pinned by scripts/verify-eng-mech-ch03.ts
 * against THIS file. STUDY-NEVER-REPRODUCE absolute: every truss witness,
 * figure, Illustration, quiz item and exercise below is OUR OWN.
 */
/* ================================================================== */
/* lesson 3.1 — from docs/research/mech-ch03-wip/part-mech301.ts        */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c31 = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, light strokes, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, highlights, key values
  red: '#dc2626', // compression / negative verdict
  green: '#16a34a', // tension — structure strokes, node circles
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  faint: '#5eead4', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const f31 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* mech3A SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const r31 = (v: number): number => Math.round(v * 10) / 10

const mech3ATxt = (
  x: number, y: number, s: string,
  size = 13, color = c31.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r31(x)}" y="${r31(y)}" font-family="${f31}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mech3ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c31.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${r31(x1)}" y1="${r31(y1)}" x2="${r31(x2)}" y2="${r31(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mech3ADot = (x: number, y: number, color = c31.ink, r = 4): string =>
  `<circle cx="${r31(x)}" cy="${r31(y)}" r="${r}" fill="${color}"/>`

const mech3ACircle = (x: number, y: number, r: number, fill: string, stroke: string, w = 2.4): string =>
  `<circle cx="${r31(x)}" cy="${r31(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const mech3AHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r31(x)},${r31(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const mech3AArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c31.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return mech3ALine(x1, y1, x2, y2, color, w, dash) + mech3AHead(x2, y2, a, color, 8.5)
}

const mech3ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const mech3ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`

/* ------------------------------------------------------------------ */
/* the triangle builder — F1, the Ex1/Ex8/Ex9 solution figures          */
/* A(0,0) B(4,0) C(cx,cy); labels auto-offset OUTWARD along the normal  */
/* ------------------------------------------------------------------ */
const mech3ATri = (o: {
  aria: string
  title: string
  foot: string
  C?: [number, number]
  k?: number
  apexV?: number
  apexH?: number
  memAB: [string, string]
  memAC: [string, string]
  memBC: [string, string]
  rAx?: number
  rAy?: number
  rBy?: number
}): string => {
  const W = 660, H = 440
  const k = o.k ?? 78
  const Ax = 150, Ay = 330
  const C = o.C ?? [2, 3]
  const Bx = Ax + 4 * k
  const Cx = Ax + C[0] * k
  const Cy = Ay - C[1] * k
  const parts: string[] = []
  parts.push(mech3ATxt(330, 34, o.title, 13, c31.ink, 'middle', '700'))
  // the three members, strokes in T/C colours
  parts.push(mech3ALine(Ax, Ay, Bx, Ay, o.memAB[1], 4))
  parts.push(mech3ALine(Ax, Ay, Cx, Cy, o.memAC[1], 4))
  parts.push(mech3ALine(Bx, Ay, Cx, Cy, o.memBC[1], 4))
  // member labels: outward normal offsets (end-anchored left, start-anchored right)
  const G = [(Ax + Bx + Cx) / 3, (Ay + Ay + Cy) / 3]
  const outward = (px: number, py: number, dx: number, dy: number): [number, number] => {
    const L = Math.hypot(dx, dy)
    const n1: [number, number] = [dy / L, -dx / L]
    return (G[0]! - px) * n1[0]! + (G[1]! - py) * n1[1]! > 0 ? [-n1[0]!, -n1[1]!] : n1
  }
  {
    const mx = (Ax + Cx) / 2, my = (Ay + Cy) / 2
    const n = outward(mx, my, Cx - Ax, Cy - Ay)
    parts.push(mech3ATxt(mx + 20 * n[0], my + 20 * n[1], o.memAC[0], 12.5, c31.ink, n[0]! < 0 ? 'end' : 'start'))
  }
  {
    const mx = (Bx + Cx) / 2, my = (Ay + Cy) / 2
    const n = outward(mx, my, Cx - Bx, Cy - Ay)
    parts.push(mech3ATxt(mx + 20 * n[0], my + 20 * n[1], o.memBC[0], 12.5, c31.ink, n[0]! < 0 ? 'end' : 'start'))
  }
  parts.push(mech3ATxt((Ax + Bx) / 2, Ay - 24, o.memAB[0], 12.5, c31.ink))
  // node dots + labels
  parts.push(mech3ADot(Ax, Ay, c31.ink, 5))
  parts.push(mech3ATxt(Ax - 14, Ay - 8, 'A (0, 0)', 12, c31.ink, 'end'))
  parts.push(mech3ADot(Bx, Ay, c31.ink, 5))
  parts.push(mech3ATxt(Bx + 14, Ay - 8, 'B (4, 0)', 12, c31.ink, 'start'))
  parts.push(mech3ADot(Cx, Cy, c31.ink, 5))
  parts.push(mech3ATxt(Cx - 18, Cy + 8, `C (${C[0]}, ${C[1]})`, 12, c31.ink, 'end'))
  // the loads at C
  if (o.apexV !== undefined) {
    parts.push(mech3AArrow(Cx, Cy - 48, Cx, Cy - 6, c31.orange, 3))
    parts.push(mech3ATxt(Cx + 14, Cy - 26, `${o.apexV} N`, 12.5, c31.orange, 'start'))
  }
  if (o.apexH !== undefined) {
    parts.push(mech3AArrow(Cx + 8, Cy - 4, Cx + 82, Cy - 4, c31.orange, 3))
    parts.push(mech3ATxt(Cx + 90, Cy, `${o.apexH} N`, 12.5, c31.orange, 'start'))
  }
  // supports + reactions
  parts.push(`<polygon points="${Ax},${Ay + 6} ${Ax - 10},${Ay + 20} ${Ax + 10},${Ay + 20}" fill="${c31.panel2}" stroke="${c31.green}" stroke-width="2"/>`)
  parts.push(mech3ACircle(Bx, Ay + 14, 7, c31.panel2, c31.green, 2.4))
  if (o.rAy !== undefined && o.rAy !== 0) {
    if (o.rAy > 0) parts.push(mech3AArrow(Ax, 398, Ax, 356, c31.green, 3))
    else parts.push(mech3AArrow(Ax, 356, Ax, 398, c31.green, 3))
    parts.push(mech3ATxt(Ax - 14, 392, `R_A = ${Math.abs(o.rAy)} N`, 12, c31.green, 'end', '700'))
  }
  if (o.rAx !== undefined && o.rAx !== 0) {
    parts.push(mech3AArrow(Ax - 16, Ay, Ax - 86, Ay, c31.green, 3))
    parts.push(mech3ATxt(Ax - 92, Ay + 4, `${Math.abs(o.rAx)} N`, 12, c31.green, 'end', '700'))
  }
  if (o.rBy !== undefined && o.rBy !== 0) {
    parts.push(mech3AArrow(Bx, 398, Bx, 360, c31.green, 3))
    parts.push(mech3ATxt(Bx + 14, 392, `R_B = ${o.rBy} N`, 12, c31.green, 'start', '700'))
  }
  parts.push(mech3ATxt(330, 426, o.foot, 12.5, c31.tealInk))
  return mech3ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* the king post builder — F2 (apex only, BD = 0) and F3 (both loads)   */
/* A(0,0) B(3,0) C(6,0) D(3,4) at k = 58; every label placed clear      */
/* ------------------------------------------------------------------ */
const mech3AKing = (o: {
  aria: string
  title: string
  foot: string
  apexV: number
  midV?: number
  memAD: string
  memCD: string
  memAB: string
  memBC: string
  bdLabel: [string, string]
  bdColor: string
  bdDash?: boolean
  rA: string
  rC: string
}): string => {
  const W = 660, H = 440
  const A: [number, number] = [159, 330]
  const B: [number, number] = [333, 330]
  const C: [number, number] = [507, 330]
  const D: [number, number] = [333, 98]
  const parts: string[] = []
  parts.push(mech3ATxt(330, 30, o.title, 13, c31.ink, 'middle', '700'))
  // members: chord in tension green, rafters in compression red, the post per case
  parts.push(mech3ALine(A[0], A[1], B[0], B[1], c31.green, 4))
  parts.push(mech3ALine(B[0], B[1], C[0], C[1], c31.green, 4))
  parts.push(mech3ALine(A[0], A[1], D[0], D[1], c31.red, 4))
  parts.push(mech3ALine(C[0], C[1], D[0], D[1], c31.red, 4))
  if (o.bdDash) parts.push(mech3ALine(B[0], B[1], D[0], D[1], c31.panel, 10))
  parts.push(mech3ALine(B[0], B[1], D[0], D[1], o.bdColor, o.bdDash ? 3.5 : 4, o.bdDash ? '7 5' : ''))
  // member labels
  parts.push(mech3ATxt(232, 206, o.memAD, 12.5, c31.ink, 'end'))
  parts.push(mech3ATxt(448, 206, o.memCD, 12.5, c31.ink, 'start'))
  parts.push(mech3ATxt(258, 306, o.memAB, 12.5, c31.ink))
  parts.push(mech3ATxt(408, 306, o.memBC, 12.5, c31.ink))
  parts.push(mech3ATxt(349, 246, o.bdLabel[0], 12.5, o.bdColor === c31.red ? c31.red : c31.green, 'start', '700'))
  parts.push(mech3ATxt(349, 274, o.bdLabel[1], 12, c31.ink, 'start'))
  // node dots + labels
  parts.push(mech3ADot(A[0], A[1], c31.ink, 5))
  parts.push(mech3ATxt(A[0] - 14, A[1] - 8, 'A (0, 0)', 12, c31.ink, 'end'))
  parts.push(mech3ADot(B[0], B[1], c31.ink, 5))
  parts.push(mech3ATxt(348, 354, 'B (3, 0)', 12, c31.ink, 'start'))
  parts.push(mech3ADot(C[0], C[1], c31.ink, 5))
  parts.push(mech3ATxt(C[0] + 14, C[1] - 8, 'C (6, 0)', 12, c31.ink, 'start'))
  parts.push(mech3ADot(D[0], D[1], c31.ink, 5))
  parts.push(mech3ATxt(D[0] - 12, D[1] - 6, 'D (3, 4)', 12, c31.ink, 'end'))
  // the loads
  parts.push(mech3AArrow(D[0], 50, D[0], 90, c31.orange, 3))
  parts.push(mech3ATxt(D[0] + 12, 72, `${o.apexV} N`, 12.5, c31.orange, 'start'))
  if (o.midV !== undefined) {
    parts.push(mech3AArrow(B[0], 262, B[0], 318, c31.orange, 3))
    parts.push(mech3ATxt(B[0] - 12, 280, `${o.midV} N`, 12.5, c31.orange, 'end'))
  }
  // supports + reactions
  parts.push(mech3AArrow(A[0], 398, A[0], 356, c31.green, 3))
  parts.push(mech3ATxt(A[0] - 14, 392, o.rA, 12, c31.green, 'end', '700'))
  parts.push(`<polygon points="${A[0]},${A[1] + 6} ${A[0] - 10},${A[1] + 20} ${A[0] + 10},${A[1] + 20}" fill="${c31.panel2}" stroke="${c31.green}" stroke-width="2"/>`)
  parts.push(mech3ACircle(C[0], 344, 7, c31.panel2, c31.green, 2.4))
  parts.push(mech3AArrow(C[0], 398, C[0], 360, c31.green, 3))
  parts.push(mech3ATxt(C[0] + 14, 392, o.rC, 12, c31.green, 'start', '700'))
  parts.push(mech3ATxt(330, 426, o.foot, 12.5, c31.tealInk))
  return mech3ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 — the joint-order decision diagram (the at-most-2 rule + badges)  */
/* ------------------------------------------------------------------ */
const mech3AOrder = (o: { aria: string }): string => {
  const W = 660, H = 420
  const parts: string[] = []
  parts.push(mech3ATxt(330, 34, 'the joint-order rule: solve where the unknowns are fewest', 13, c31.ink, 'middle', '700'))
  parts.push(mech3ARect(36, 70, 276, 140, c31.panel, c31.green))
  parts.push(mech3ATxt(174, 98, 'THE JOINT-ORDER RULE', 13, c31.ink, 'middle', '700'))
  parts.push(mech3ATxt(174, 126, 'each joint gives 2 equations,', 12, c31.ink))
  parts.push(mech3ATxt(174, 148, 'so a joint can be solved only when', 12, c31.ink))
  parts.push(mech3ATxt(174, 170, 'at most 2 member forces are unknown', 12, c31.ink))
  parts.push(mech3ATxt(174, 192, 'reactions come first (whole body)', 12, c31.tealInk))
  parts.push(mech3ARect(36, 272, 276, 84, c31.panel2, c31.amber))
  parts.push(mech3ATxt(174, 296, 'THE COUNT BEHIND THE ORDER', 13, c31.ink, 'middle', '700'))
  parts.push(mech3ATxt(174, 322, '2j joint equations, m + 3 unknowns', 12, c31.ink))
  parts.push(mech3ATxt(174, 344, 'determinate exactly when m + 3 = 2j', 12, c31.tealInk))
  // the mini king post with the solve-order badges: A, D, B, C
  const A: [number, number] = [370, 330]
  const B: [number, number] = [478, 330]
  const C: [number, number] = [586, 330]
  const D: [number, number] = [478, 186]
  parts.push(mech3ALine(A[0], A[1], B[0], B[1], c31.ink, 3.5))
  parts.push(mech3ALine(B[0], B[1], C[0], C[1], c31.ink, 3.5))
  parts.push(mech3ALine(A[0], A[1], D[0], D[1], c31.ink, 3.5))
  parts.push(mech3ALine(B[0], B[1], D[0], D[1], c31.ink, 3.5))
  parts.push(mech3ALine(C[0], C[1], D[0], D[1], c31.ink, 3.5))
  parts.push(mech3ADot(A[0], A[1], c31.ink, 4.5))
  parts.push(mech3ADot(B[0], B[1], c31.ink, 4.5))
  parts.push(mech3ADot(C[0], C[1], c31.ink, 4.5))
  parts.push(mech3ADot(D[0], D[1], c31.ink, 4.5))
  parts.push(mech3ATxt(362, 318, 'A', 12.5, c31.ink, 'end'))
  parts.push(mech3ATxt(462, 356, 'B', 12.5, c31.ink, 'end'))
  parts.push(mech3ATxt(598, 318, 'C', 12.5, c31.ink, 'start'))
  parts.push(mech3ATxt(490, 178, 'D', 12.5, c31.ink, 'start'))
  const badge = (bx: number, by: number, n: string): void => {
    parts.push(mech3ACircle(bx, by, 11, c31.panel2, c31.orange, 2.6))
    parts.push(mech3ATxt(bx, by + 4.5, n, 12, c31.ink, 'middle', '700'))
  }
  badge(350, 352, '1')
  badge(456, 176, '2')
  badge(500, 356, '3')
  badge(606, 352, '4')
  parts.push(mech3ATxt(174, 240, 'solve order: A, then D, then B; C closes', 12.5, c31.tealInk))
  parts.push(mech3ATxt(330, 400, 'reactions first; then walk to joints with at most 2 unknowns', 12.5, c31.tealInk))
  return mech3ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F5 — the zero-force rules panel (two mini joints, two verdicts)      */
/* ------------------------------------------------------------------ */
const mech3ARules = (o: { aria: string }): string => {
  const W = 660, H = 400
  const parts: string[] = []
  parts.push(mech3ATxt(330, 34, 'the two zero-force rules — and when they hold', 13, c31.ink, 'middle', '700'))
  // LEFT panel — rule 1
  parts.push(mech3ARect(30, 60, 290, 300, c31.panel, c31.green))
  parts.push(mech3ATxt(175, 88, 'RULE 1', 13.5, c31.ink, 'middle', '700'))
  parts.push(mech3ATxt(175, 114, 'two non-collinear members,', 12, c31.ink))
  parts.push(mech3ATxt(175, 138, 'no load at the joint', 12, c31.ink))
  parts.push(mech3ADot(175, 262, c31.ink, 5))
  parts.push(mech3ALine(175, 262, 115, 212, c31.red, 3.5, '7 5'))
  parts.push(mech3ALine(175, 262, 235, 212, c31.red, 3.5, '7 5'))
  parts.push(mech3ATxt(103, 224, 'F = 0', 12, c31.red, 'end', '700'))
  parts.push(mech3ATxt(247, 224, 'F = 0', 12, c31.red, 'start', '700'))
  parts.push(mech3ATxt(175, 290, 'the unloaded joint', 12, c31.tealInk))
  parts.push(mech3ATxt(175, 330, '→ both members are zero', 12.5, c31.red, 'middle', '700'))
  // RIGHT panel — rule 2
  parts.push(mech3ARect(340, 60, 290, 300, c31.panel2, c31.amber))
  parts.push(mech3ATxt(485, 88, 'RULE 2', 13.5, c31.ink, 'middle', '700'))
  parts.push(mech3ATxt(485, 114, 'three members, two collinear,', 12, c31.ink))
  parts.push(mech3ATxt(485, 138, 'no load at the joint', 12, c31.ink))
  parts.push(mech3ADot(485, 262, c31.ink, 5))
  parts.push(mech3ALine(405, 262, 565, 262, c31.green, 3.5))
  parts.push(mech3ALine(485, 262, 485, 202, c31.red, 3.5, '7 5'))
  parts.push(mech3ATxt(505, 214, 'the third: F = 0', 12, c31.red, 'start', '700'))
  parts.push(mech3ATxt(485, 290, 'the collinear pair', 12, c31.tealInk))
  parts.push(mech3ATxt(485, 330, '→ the third member is zero', 12.5, c31.red, 'middle', '700'))
  parts.push(mech3ATxt(330, 388, 'both rules need NO load at the joint — check the member count first', 12.5, c31.tealInk))
  return mech3ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the one-joint FBD (Ex2)                        */
/* ------------------------------------------------------------------ */
const mech3AJointFBD = (o: { aria: string }): string => {
  const W = 660, H = 390
  const parts: string[] = []
  parts.push(mech3ATxt(330, 34, 'one joint, two members, one load — the FBD that solves in one line', 13, c31.ink, 'middle', '700'))
  const J: [number, number] = [330, 210]
  parts.push(mech3AArrow(J[0], J[1], 452, 210, c31.green, 3))
  parts.push(mech3ATxt(391, 186, 'F = 300 N (T)', 12.5, c31.ink))
  parts.push(mech3AArrow(J[0], J[1], 330, 110, c31.green, 3))
  parts.push(mech3ATxt(344, 150, 'F = 400 N (T)', 12.5, c31.ink, 'start'))
  parts.push(mech3AArrow(J[0], J[1], 226, 342, c31.orange, 3))
  parts.push(mech3ATxt(220, 330, '500 N', 12.5, c31.orange, 'end'))
  parts.push(mech3ADot(J[0], J[1], c31.ink, 5))
  parts.push(mech3ATxt(344, 238, 'the joint', 12, c31.tealInk, 'start'))
  parts.push(mech3ATxt(460, 214, 'x', 12, c31.tealInk, 'start'))
  parts.push(mech3ATxt(330, 94, 'y', 12, c31.tealInk, 'middle'))
  parts.push(mech3ATxt(330, 372, 'tension assumed on both members — the components balance the load piece by piece', 12.5, c31.tealInk))
  return mech3ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: the zero-force rule at B (Ex3)                 */
/* ------------------------------------------------------------------ */
const mech3AZeroB = (o: { aria: string }): string => {
  const W = 660, H = 360
  const parts: string[] = []
  parts.push(mech3ATxt(330, 34, 'joint B of the king post — the zero-force read', 13, c31.ink, 'middle', '700'))
  const B: [number, number] = [330, 230]
  parts.push(mech3ALine(180, 230, 330, 230, c31.green, 3.5))
  parts.push(mech3ALine(330, 230, 480, 230, c31.green, 3.5))
  parts.push(mech3ALine(330, 230, 330, 120, c31.red, 3.5, '7 5'))
  parts.push(mech3ADot(B[0], B[1], c31.ink, 5))
  parts.push(mech3ATxt(255, 206, 'AB: 450 N (T)', 12.5, c31.ink))
  parts.push(mech3ATxt(405, 206, 'BC: 450 N (T)', 12.5, c31.ink))
  parts.push(mech3ATxt(344, 144, 'BD = 0', 12.5, c31.red, 'start', '700'))
  parts.push(mech3ATxt(344, 176, 'no load at B', 12, c31.ink, 'start'))
  parts.push(mech3ATxt(330, 266, 'B', 12.5, c31.ink))
  parts.push(mech3ATxt(330, 340, 'rule 2: three members, two collinear, no load — the third carries nothing', 12.5, c31.tealInk))
  return mech3ASvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* LESSON 3.1 — Trusses: the Method of Joints                           */
/* ================================================================== */
export const lessonMech301: Lesson = {
  id: 'mech-trusses-the-method-of-joints',
  number: '3.1',
  title: 'Trusses: the Method of Joints',
  concepts: [
    'truss',
    'two-force member',
    'pin joint',
    'tension',
    'compression',
    'method of joints',
    'zero-force member',
    'static determinacy',
  ],
  objectives: [
    'State the three assumptions that make every truss member a two-force member, and say why the pin forces must act along the member',
    'Write the two equilibrium equations at a joint, assume tension throughout, and read compression from a negative sign',
    'Order the joints so each one carries at most two unknowns, and solve a plane truss joint by joint',
    'Apply both zero-force-member rules — and recognise the joints where they do NOT apply',
    'Run the determinacy census $m + 3 = 2j$ before solving, and classify a given count as determinate, a mechanism or indeterminate',
    'Extend the count to space trusses and solve the simple tripod',
  ],
  prerequisites: ['mech-moments-couples-and-their-algebra', 'mech-distributed-loads-and-their-resultants'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation — the forest of bars                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'A forest of bars, one joint at a time' },
    {
      kind: 'para',
      text: 'Stand under a railway bridge, or look up at the timber roof of an old hall, and you see a forest of bars — straight pieces of steel or wood, meeting at pinned connections, crossing and recrossing until the whole web disappears into the distance. A train rolls onto the bridge and tons of load pour into that forest. Which bar carries what? How much force travels down each diagonal, each vertical, each chord? A beam answers the question with one internal force that varies along its length; a truss answers it with dozens of members, each carrying exactly one axial force — and the method of joints is the bookkeeping that finds every one of them, one small free-body diagram at a time.',
    },
    {
      kind: 'para',
      text: 'The truss is the structural engineer\u2019s answer to the beam\u2019s great weakness. A beam must resist bending, so its material must be spread through a deep profile; a truss achieves the same depth with a skeleton of slender bars, each loaded purely along its length, where material is used most efficiently. The price of the skeleton is analysis: where a beam hides one moment diagram, a truss exposes a force in every member. The reward is that each of those forces is found from nothing more than Lesson 2.1\u2019s equilibrium equations applied to a single point — a joint where two or three members meet.',
    },
    {
      kind: 'para',
      text: 'Three assumptions buy this simplicity, and they should be stated honestly because everything downstream depends on them. First, every member is STRAIGHT — a curved bar would bend as well as stretch, and its force would no longer act along a clean line. Second, every connection is a FRICTIONLESS PIN — a smooth round hinge that transmits force through its centre but no moment, so the members may rotate freely about it. Third, all loads and all reactions are applied AT THE JOINTS — never along a member\u2019s length. Railway bridges honour the third assumption literally: the rails sit on stringers, the stringers on floor beams, and only at the joints does the load enter the truss. Roof trusses honour it through purlins that land on the panel points.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Truss',
      text: 'A TRUSS is said to be a structure composed of straight members connected at their endpoints by frictionless pin joints, with all external loads applied at the joints. Thus, under these assumptions every member is a TWO-FORCE member: the only forces acting on it are the pin forces at its two ends, and by Lesson 2.1 those two forces must be equal, opposite and collinear — they act along the member itself.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Truss', def: 'A structure of straight members joined by frictionless pins at their endpoints, loaded only at the joints — a skeleton built to carry its loads axially.' },
        { term: 'Two-force member', def: 'A body held by exactly two forces; equilibrium forces them to be equal, opposite and collinear, so each truss member carries one axial force — tension or compression — and nothing else.' },
        { term: 'Pin joint', def: 'A smooth, frictionless hinge connecting the ends of several members; it transmits forces through its centre but cannot transmit a moment.' },
        { term: 'Tension', def: 'The state of a member pulled apart by its end forces, each drawn AWAY from the joint it acts on; by convention tension is reported as a positive member force.' },
        { term: 'Compression', def: 'The state of a member pushed together by its end forces, each drawn TOWARD the joint; a negative answer under the tension convention.' },
        { term: 'Method of joints', def: 'The procedure of cutting each joint out as a free body in turn and applying $\\Sigma F_x = 0$ and $\\Sigma F_y = 0$ to find the member forces, starting where no more than two are unknown.' },
        { term: 'Zero-force member', def: 'A member that carries no force under a particular loading — recognised on sight at joints with special geometry, though it is still needed for stability or against other loadings.' },
        { term: 'Static determinacy', def: 'The condition that the equilibrium equations alone suffice to find every unknown; for a plane truss with a pin and a roller, the census $m + 3 = 2j$ decides it.' },
      ],
    },
    {
      kind: 'para',
      text: 'The two-force-member conclusion is worth a second look, because it is where this lesson cashes in the theorem of Lesson 2.1. Isolate any member of the truss — say a diagonal — and consider everything that can act on it: the pin force at one end, the pin force at the other end, and nothing else, because its own weight is neglected and no load touches its middle. Two forces in equilibrium must share a line of action; since both act through the pin centres, that line IS the member. So a truss member is a pure axial element: it pulls or pushes along its own axis, and the joint at each end feels that pull or push as a single force of known direction. The whole truss problem collapses to finding one scalar per member.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the method stated                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The method of joints stated' },
    {
      kind: 'para',
      text: 'Cut a joint out of the truss: remove the members around it and replace each by the force it exerts on the joint. Because every member is a two-force member, each replacement force acts along its member\u2019s axis, and only its magnitude is unknown. The joint itself is a particle under a concurrent force system — exactly the situation Lesson 1.3 prepared — so two equations close it: the sum of horizontal components is zero and the sum of vertical components is zero.',
    },
    {
      kind: 'equation',
      latex: '\\Sigma F_x = 0, \\qquad \\Sigma F_y = 0 \\qquad \\text{(at every joint of the truss)}',
      note: 'Two scalar equations per joint; each member contributes its force times the direction cosine of its axis.',
    },
    {
      kind: 'formula',
      name: 'Joint equilibrium (the method of joints)',
      latex: '\\Sigma F_x = 0, \\quad \\Sigma F_y = 0 \\quad \\text{at each joint}',
      note: 'Assume every member in TENSION — the force drawn away from the joint along the member; a negative answer is compression.',
    },
    {
      kind: 'para',
      text: 'The working convention matters and should be adopted without compromise: ASSUME TENSION EVERYWHERE. Draw every member force pulling away from the joint, along the member, with magnitude $F$; then solve. If the algebra returns $F = +450$ N, the member is in tension and the drawing was right. If it returns $F = -750$ N, the member is in compression — the arrow you drew points the wrong way and the member actually pushes on the joint — but the NUMBERS are already correct, and no line needs redoing. This is the same sign discipline that made moments and couples safe in Chapter 2: commit to a convention, let the sign speak.',
    },
    {
      kind: 'para',
      text: 'One counting fact decides the whole strategy. Each joint supplies exactly two equations, so a joint can be solved only when at most TWO member forces there are unknown. Start at a joint with two unknowns (a support joint, once the reactions are known, usually qualifies); each solved joint converts one member force from unknown to known for the joints further in; walk through the truss until every force is found. The reactions come first — computed for the WHOLE truss as a rigid body, exactly as in Lesson 2.2 — because a support joint carries its member unknowns PLUS the reaction unknowns, and only after the reactions are known does its count drop to two.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why two equations, and why the order matters',
      text: 'The joint is a particle in a plane: two equilibrium equations, no more. A joint with three unknown member forces cannot be solved when you reach it — the equations are two and the unknowns are three. The cure is never more algebra; it is patience. Solve the joints that CAN be solved, and the unsolvable ones become solvable as their members are determined elsewhere. The joint order is not a trick — it is forced by the counting, and the counting is forced by the geometry of a plane.',
    },
    {
      kind: 'figure',
      caption: 'The starter triangle: A(0, 0), B(4, 0), C(2, 3), carrying 600 N at C with a pin at A and a roller at B. The reactions are 300 N at each support; the base AB carries 200 N in tension (green) and the two rafters carry 360.555128 N in compression (red) each. Every label on this figure is a number the joint equations produce.',
      svg: mech3ATri({
        aria: 'The starter triangle truss with a 600 newton load at the apex, a pin support at A and a roller at B; the base member AB carries 200 newtons in tension and both rafters carry 360.555128 newtons in compression, with reactions of 300 newtons at each support.',
        title: 'the starter triangle: the whole method in one drawing',
        foot: 'joint C closes: (200, 300) + (−200, 300) + (0, −600) = (0, 0)',
        apexV: 600,
        memAB: ['F_AB = 200 N (T)', c31.green],
        memAC: ['F_AC = −360.555128 N (C)', c31.red],
        memBC: ['F_BC = −360.555128 N (C)', c31.red],
        rAy: 300,
        rBy: 300,
      }),
    },
    /* -------------------------------------------------------------- */
    /* 3. the starter triangle                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The starter triangle: the whole method in one drawing' },
    {
      kind: 'para',
      text: 'Begin with the smallest truss that is genuinely a truss: the triangle A(0, 0), B(4, 0), C(2, 3), pinned at A, on a roller at B, carrying 600 N straight down at C. The member lengths follow from the coordinates: AB is 4 m, AC and BC are $\\sqrt{2^2 + 3^2} = \\sqrt{13}$ m each. Before any joint is cut, the reactions: the load is vertical and sits midway between the supports, so by symmetry each support takes half — $R_{Ay} = R_{By} = 300$ N, both upward, and $R_{Ax} = 0$ since no horizontal load exists. The whole-body accounting is done; now the joints.',
    },
    {
      kind: 'para',
      text: 'Joint A carries the reaction (0, 300) N and two unknown member forces. Member AB is horizontal, so its tension $F_{AB}$ pulls the joint toward B — purely in the $+x$ direction. Member AC runs from A toward C, and its direction cosines are $2/\\sqrt{13} = 0.554700$ along $x$ and $3/\\sqrt{13} = 0.832050$ along $y$; its tension $F_{AC}$ therefore pulls the joint with components $F_{AC} \\times 0.554700$ and $F_{AC} \\times 0.832050$. The vertical equation contains only one unknown, so it goes first: $F_{AC} \\times 0.832050 + 300 = 0$, which gives $F_{AC} = -300\\sqrt{13}/3 = -100\\sqrt{13} = -360.555128$ N. Negative: the rafter is in COMPRESSION. The horizontal equation then reads $F_{AB} + F_{AC} \\times 0.554700 = 0$, so $F_{AB} = +200$ N — and the $\\sqrt{13}$ cancels exactly, because $-F_{AC} \\times 2/\\sqrt{13} = 100\\sqrt{13} \\times 2/\\sqrt{13} = 200$. Tension.',
    },
    {
      kind: 'para',
      text: 'Joint B is joint A mirrored: the reaction is 300 N up, member BC climbs toward C with the same $\\sqrt{13}$ direction cosines, and member AB arrives horizontally. The same vertical equation gives $F_{BC} = -360.555128$ N (compression), and the horizontal equation checks out with the already-known $F_{AB} = +200$ N. Joint C now has no unknowns left — which is precisely its value. The force AC exerts on C is $F_{AC}$ along the direction from C toward A: components $(-360.555128) \\times (-0.554700, -0.832050) = (+200, +300)$ N. The force BC exerts on C is $F_{BC}$ toward B: $(-360.555128) \\times (0.554700, -0.832050) = (-200, +300)$ N. Add the load $(0, -600)$ N and everything vanishes: $(200 - 200 + 0, \\; 300 + 300 - 600) = (0, 0)$. The truss closes, and the closure of the last joint is the receipt that every earlier number was right.',
    },
    {
      kind: 'example',
      title: 'Solve the starter triangle completely: A(0,0), B(4,0), C(2,3), 600 N down at C, pin at A, roller at B',
      steps: [
        'Sol. Take the whole truss first: the 600 N load is vertical and symmetric about mid-span, so $R_{Ay} = R_{By} = 300$ N upward and $R_{Ax} = 0$.',
        'Now cut joint A: unknowns $F_{AB}$ (horizontal) and $F_{AC}$ (along $2/\\sqrt{13}, \\; 3/\\sqrt{13}$), both assumed in tension, pulling away from the joint.',
        'The vertical equation isolates one unknown: $F_{AC} \\times 3/\\sqrt{13} + 300 = 0$, hence $F_{AC} = -100\\sqrt{13} = -360.555128$ N — negative, so COMPRESSION.',
        'Then the horizontal equation: $F_{AB} = -F_{AC} \\times 2/\\sqrt{13} = 100\\sqrt{13} \\times 2/\\sqrt{13} = +200$ N — the $\\sqrt{13}$ cancels exactly and the base is in TENSION.',
        'Joint B by the same two moves: $F_{BC} = -360.555128$ N (C), with $F_{AB} = +200$ N confirming the horizontal balance.',
        'Hence the full census: $F_{AB} = +200$ N (T), $F_{AC} = F_{BC} = -360.555128$ N (C), reactions 300 N and 300 N; joint C closes the check: $(200, 300) + (-200, 300) + (0, -600) = (0, 0)$.',
      ],
      answer: 'F_AB = +200 N (T); F_AC = F_BC = −360.555128 N (C); R_Ay = R_By = 300 N',
    },
    /* -------------------------------------------------------------- */
    /* 4. the king post                                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The king post: the 3-4-5 workhorse' },
    {
      kind: 'para',
      text: 'The starter triangle teaches the mechanics but flatters the arithmetic — one member at each joint, one equation each time. A real roof truss has joints where three members meet, and the next witness is the classic KING POST: joints A(0, 0), B(3, 0), C(6, 0) along the tie beam, apex D(3, 4), with a pin at A and a roller at C. The five members are AB, BC (the horizontal tie beam), AD and CD (the rafters, each $\\sqrt{3^2 + 4^2} = 5$ m — the 3-4-5 triangle in its most useful disguise), and BD, the vertical king post of length 4 m. Hang 1200 N from the apex.',
    },
    {
      kind: 'para',
      text: 'Reactions first: the 1200 N hangs at mid-span, so each support takes 600 N vertically and there is no horizontal reaction. Joint A then presents two unknowns — $F_{AB}$ along the beam and $F_{AD}$ along the rafter, whose direction cosines are $3/5 = 0.6$ and $4/5 = 0.8$. The vertical equation: $F_{AD} \\times 0.8 + 600 = 0$, so $F_{AD} = -750$ N — the rafter is in compression, and it is a bigger force than the load it carries, because only its vertical component fights the reaction. The horizontal equation: $F_{AB} = -F_{AD} \\times 0.6 = +450$ N — the tie beam is in tension, holding the two rafters apart at their feet. By symmetry the right half matches: $F_{CD} = -750$ N (C), $F_{BC} = +450$ N (T).',
    },
    {
      kind: 'para',
      text: 'And the king post itself — the vertical member BD at the middle of the tie beam? Cut joint B: the two beam members arrive horizontally (AB pulling left, BC pulling right) and the post rises vertically toward D. There is no load at B. The vertical equation contains exactly one term — the post\u2019s force — so that force is ZERO. The post of the king-post truss, under a load hung at the apex, carries nothing at all. This is not a trick of the numbers; it is the ZERO-FORCE MEMBER, and it deserves its own section. Note the honesty of the reading: the post is still in the truss for good reasons — it shortens the unsupported length of the tie beam, and under wind uplift or a load at B it goes to work — but under THIS load its force is exactly zero, and recognising that on sight saves an entire joint solution.',
    },
    {
      kind: 'figure',
      caption: 'The king post truss under the apex load alone: A(0, 0), B(3, 0), C(6, 0), D(3, 4), 1200 N at D. The rafters carry 750 N in compression (red), the tie beam 450 N in tension (green), and the vertical post BD — dashed — carries exactly ZERO: at the unloaded joint B the two beam members are collinear, so rule 2 zeroes the third member on sight.',
      svg: mech3AKing({
        aria: 'The king post truss with a 1200 newton load at the apex; the rafters carry 750 newtons in compression, the tie beam 450 newtons in tension, and the vertical king post is dashed because it carries zero force.',
        title: 'the king post: apex load only',
        foot: 'at the unloaded joint B the beam is collinear — rule 2 zeroes the post BD',
        apexV: 1200,
        memAD: 'F_AD = −750 N (C)',
        memCD: 'F_CD = −750 N (C)',
        memAB: 'F_AB = +450 N (T)',
        memBC: 'F_BC = +450 N (T)',
        bdLabel: ['F_BD = 0', 'no load at B'],
        bdColor: c31.red,
        bdDash: true,
        rA: 'R_A = 600 N',
        rC: 'R_C = 600 N',
      }),
    },
    {
      kind: 'example',
      title: 'Solve the king post for the apex load alone and identify the zero-force member',
      steps: [
        'Sol. Whole truss: the 1200 N hangs at mid-span, so $R_{Ay} = R_{Cy} = 600$ N and $R_{Ax} = 0$.',
        'Joint A has two unknowns; the rafter AD runs along $(3, 4)/5$, so $\\Sigma F_y$: $0.8 F_{AD} + 600 = 0$ gives $F_{AD} = -750$ N (C).',
        'Then $\\Sigma F_x$: $F_{AB} + 0.6 F_{AD} = 0$, so $F_{AB} = +450$ N (T) — the tie beam holds the rafter feet apart.',
        'Joint C mirrors joint A: $F_{CD} = -750$ N (C) and $F_{BC} = +450$ N (T).',
        'Now joint B: AB and BC are both horizontal — collinear — and no load acts at B, so by rule 2 the third member is zero: $F_{BD} = 0$.',
        'Hence the census: AD = CD = 750 N (C), AB = BC = 450 N (T), BD = 0; joint D closes: $(-750)(-0.6, -0.8) + (-750)(0.6, -0.8) + (0, -1200) = (0, 0)$.',
      ],
      figures: [
        {
          caption: 'The zero-force read at joint B: the collinear pair AB and BC carries the beam forces, no load acts at the joint, and the post BD carries nothing.',
          svg: mech3AZeroB({ aria: 'Joint B of the king post close up: the horizontal members AB and BC each carry 450 newtons in tension, the vertical post BD is dashed because its force is zero, and no load acts at the joint.' }),
        },
      ],
      answer: 'AD = CD = 750 N (C); AB = BC = 450 N (T); BD = 0 (the zero-force member)',
    },
    /* -------------------------------------------------------------- */
    /* 5. load the mid-span                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Load the mid-span: the same truss, a new answer' },
    {
      kind: 'para',
      text: 'Keep the same king post and add a second load: 600 N straight down at B, the middle of the tie beam, in addition to the 1200 N at D. Both loads lie on the mid-span line, so the reactions stay symmetric: 1800 N total, 900 N at A and 900 N at C. Nothing about the truss has changed — same joints, same members, same 3-4-5 geometry — and yet the member forces are all different, and one difference is the point of this section.',
    },
    {
      kind: 'para',
      text: 'Joint A again: $0.8 F_{AD} + 900 = 0$ gives $F_{AD} = -1125$ N (C), and $F_{AB} = -0.6 F_{AD} = +675$ N (T). Joint C mirrors: $F_{CD} = -1125$ N (C), $F_{BC} = +675$ N (T). But joint B now reads differently: the beam members still arrive horizontally, and the post still rises vertically — but a 600 N load hangs ON the joint. The vertical equation is $F_{BD} - 600 = 0$, so $F_{BD} = +600$ N — the post is in TENSION, carrying the load at B straight up to the apex. The member that was idle under the apex-only load is now a working part of the structure, and the zero-force read from the previous section is simply gone.',
    },
    {
      kind: 'para',
      text: 'The lesson is worth stating as a law of honesty: MEMBER FORCES ARE PROPERTIES OF THE LOADING, NOT OF THE TRUSS. The same bar is a zero-force member under one load and a load-carrying member under another; a zero-force member is never removed on the evidence of one analysis. What the rules of the next section offer is a fast read UNDER A GIVEN LOAD — and what they never offer is permission to forget the load.',
    },
    {
      kind: 'figure',
      caption: 'The same king post with both loads: 1200 N at the apex D and 600 N at the mid-span joint B. The reactions rise to 900 N each, the rafters to 1125 N compression, the beam to 675 N tension — and the post BD, dashed and idle in the previous figure, now carries 600 N in tension (green): it lifts the load at B up to the apex.',
      svg: mech3AKing({
        aria: 'The king post truss with a 1200 newton load at the apex and a 600 newton load at the mid-span joint B; the rafters carry 1125 newtons in compression, the tie beam 675 newtons in tension, and the king post now carries 600 newtons in tension.',
        title: 'the king post: both loads',
        foot: 'the post now works — it carries the 600 N at B up to the apex as 600 N (T)',
        apexV: 1200,
        midV: 600,
        memAD: 'F_AD = −1125 N (C)',
        memCD: 'F_CD = −1125 N (C)',
        memAB: 'F_AB = +675 N (T)',
        memBC: 'F_BC = +675 N (T)',
        bdLabel: ['F_BD', '= 600 N (T)'],
        bdColor: c31.green,
        rA: 'R_A = 900 N',
        rC: 'R_C = 900 N',
      }),
    },
    {
      kind: 'example',
      title: 'Solve the king post with 1200 N at D AND 600 N at B, and compare with the apex-only case',
      steps: [
        'Sol. Whole truss: both loads sit on the mid-span line, so $R_{Ay} = R_{Cy} = 1800/2 = 900$ N and $R_{Ax} = 0$.',
        'Joint A: $\\Sigma F_y$: $0.8 F_{AD} + 900 = 0$, so $F_{AD} = -1125$ N (C); $\\Sigma F_x$: $F_{AB} = -0.6 F_{AD} = +675$ N (T).',
        'Joint C mirrors: $F_{CD} = -1125$ N (C) and $F_{BC} = +675$ N (T).',
        'Joint B, with its 600 N load: $\\Sigma F_y$: $F_{BD} - 600 = 0$, so $F_{BD} = +600$ N — the post is now in TENSION.',
        'Check $\\Sigma F_x$ at B: $-675 + 675 = 0$, and joint D closes: $(-1125)(-0.6, -0.8) + (-1125)(0.6, -0.8) + (600)(0, -1) + (0, -1200) = (0, 0)$.',
        'Hence the full census: AD = CD = 1125 N (C), AB = BC = 675 N (T), BD = 600 N (T) — every force changed, and the zero-force member of the apex-only case is now carrying load.',
      ],
      answer: 'AD = CD = 1125 N (C); AB = BC = 675 N (T); BD = +600 N (T); R_A = R_C = 900 N',
    },
    /* -------------------------------------------------------------- */
    /* 6. the zero-force rules                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The zero-force rules: reading members on sight' },
    {
      kind: 'para',
      text: 'Twice now a joint has surrendered a member force without any algebra: the post BD under the apex-only load came out zero the moment its joint was inspected. That reading is not a coincidence of the king post — it is one of two general rules, and both are one-line proofs from the joint equations. They are the method of joints\u2019 greatest time-saver, and — as the fine print insists — they hold only under their own strict conditions.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The two zero-force-member rules',
      text: 'RULE 1: at a joint where exactly TWO non-collinear members meet and NO external load acts, BOTH members are zero-force. RULE 2: at a joint where exactly THREE members meet, TWO of them collinear, and no external load acts, the THIRD member — the odd one out — is zero-force. Thus, in both cases, the joint\u2019s own equilibrium equations force the odd force to vanish.',
    },
    {
      kind: 'derivation',
      title: 'Why the zero-force rules hold',
      statement: 'Prove both zero-force-member rules directly from the two joint equilibrium equations.',
      steps: [
        { label: 'Free the joint', formula: '\\Sigma F_x = 0, \\quad \\Sigma F_y = 0', explanation: 'The joint is a particle under the member forces and any applied load; with no load, only the member forces remain.' },
        { label: 'Rule 1 — resolve perpendicular to the first member', formula: 'F_2 \\sin\\theta = 0 \\;\\Rightarrow\\; F_2 = 0', explanation: 'Take components along the direction perpendicular to member 1. Member 1 contributes nothing there; member 2 contributes $F_2 \\sin\\theta$, and $\\sin\\theta \\neq 0$ because the members are NOT collinear. So $F_2 = 0$.' },
        { label: 'Rule 1 — then the first member', formula: 'F_1 = 0', explanation: 'With $F_2 = 0$, the equation along member 1 contains $F_1$ alone, so it too is zero: both members carry nothing.' },
        { label: 'Rule 2 — resolve perpendicular to the collinear pair', formula: 'F_3 = 0', explanation: 'The two collinear members act along one common line and contribute nothing perpendicular to it; with no load at the joint, the third member\u2019s perpendicular component must vanish on its own — so $F_3 = 0$. The collinear pair then balances along their line, and their common magnitude is fixed by the adjacent joints.' },
      ],
      result: 'Thus, at an unloaded joint: two non-collinear members are BOTH zero, and among three members with two collinear the THIRD is zero — the geometry alone decides, before any numbers are known.',
    },
    {
      kind: 'para',
      text: 'Where the rules apply — and where they loudly do not — is best seen as a run of cases. For example, consider the joints this lesson has already solved:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) the king-post joint B under the apex-only load: three members (AB, BC collinear along the beam, BD the post), no load — rule 2 applies, and $F_{BD} = 0$ exactly as the solver confirmed;',
        '(ii) the same joint B under the mid-span load: the geometry is unchanged, but a 600 N load acts at the joint — rule 2 does NOT apply, and indeed the post carries $F_{BD} = +600$ N;',
        '(iii) the Pratt bridge joint E of Lesson 3.2 (members AE, EB, EF, unloaded): three members, but NO two of them are collinear — AE runs along $(3, 4)/5$, EB vertically, EF horizontally — so rule 2 does not apply, and rule 1 does not apply either because E has three members, not two; the solved forces there are $-1000$ N, $+800$ N and $-600$ N — not one of them zero;',
        '(iv) the Pratt joint F under the same load: FOUR members meet (EF, BF, FC, FD) — beyond both rules, which speak only of two- and three-member joints — and all four forces solve non-zero.',
      ],
    },
    {
      kind: 'figure',
      caption: 'The two zero-force rules as panels. Left: rule 1 — two non-collinear members at an unloaded joint, both zero. Right: rule 2 — three members with the horizontal pair collinear and no load at the joint: the vertical third member is zero. Both verdicts are forced by the joint\u2019s own two equations.',
      svg: mech3ARules({ aria: 'Two panels: on the left, a joint with two non-collinear members and no load, both members carrying zero force; on the right, a joint with three members where the two horizontal ones are collinear, so the vertical third member carries zero force.' }),
    },
    {
      kind: 'formula',
      name: 'The zero-force member rules',
      latex: '\\text{unloaded joint: } \\; 2 \\text{ non-collinear members} \\Rightarrow \\text{both zero}; \\quad 3 \\text{ members, 2 collinear} \\Rightarrow \\text{the third is zero}',
      note: 'A sight-read under a GIVEN loading — never a licence to remove the member: the same bar may work hard under the next load.',
    },
    /* -------------------------------------------------------------- */
    /* 7. the determinacy census                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The determinacy census: counting before solving' },
    {
      kind: 'para',
      text: 'Before a single joint is cut, one addition tells whether the whole programme can succeed. A plane truss with a pin at one support and a roller at the other has exactly $m + 3$ unknowns — one scalar tension per member, two reaction components at the pin, one at the roller — and exactly $2j$ equations, two per joint. The method of joints can deliver every force if and only if these two counts match.',
    },
    {
      kind: 'derivation',
      title: 'The determinacy census of a plane truss',
      statement: 'Count the unknowns and the independent equilibrium equations of a plane truss supported by a pin and a roller, and derive the condition for static determinacy.',
      steps: [
        { label: 'Count the unknowns', formula: 'm \\text{ member forces} + 3 \\text{ reaction components} = m + 3', explanation: 'Each of the $m$ members carries one unknown scalar (its tension); the pin supplies two reaction components and the roller one.' },
        { label: 'Count the equations', formula: '2j', explanation: 'Every joint is a concurrent planar force system, so each of the $j$ joints contributes exactly two scalar equations — $\\Sigma F_x = 0$ and $\\Sigma F_y = 0$.' },
        { label: 'Match the counts', formula: 'm + 3 = 2j', explanation: 'The equations determine the unknowns exactly when the two counts agree; this is the CENSUS, and it is checked before any algebra begins.' },
        { label: 'Read the two failures', formula: 'm + 3 < 2j \\;\\Rightarrow\\; \\text{a mechanism}; \\quad m + 3 > 2j \\;\\Rightarrow\\; \\text{indeterminate}', explanation: 'Too few members: the equations outnumber the unknowns, the structure can move — it is unstable. Too many: the unknowns outnumber the equations, and statics alone cannot split the forces; deformation theory must.' },
      ],
      result: 'Thus, $m + 3 = 2j$ is the census of a determinate plane truss. The starter triangle passes it as $3 + 3 = 6 = 2 \\times 3$, the king post as $5 + 3 = 8 = 2 \\times 4$, and the Pratt bridge of Lesson 3.2 as $9 + 3 = 12 = 2 \\times 6$.',
    },
    {
      kind: 'formula',
      name: 'The determinacy census (plane truss)',
      latex: 'm + 3 = 2j \\quad (\\text{pin} + \\text{roller supports})',
      note: 'Fewer members than the census: a mechanism (unstable). More: statically indeterminate — statics alone cannot solve it.',
    },
    {
      kind: 'para',
      text: 'Run the census on the three trusses of this lesson. The starter triangle: 3 members, 3 joints, $3 + 3 = 6 = 2 \\times 3$ — determinate, and the count also explains why the triangle is the RIGID unit from which simple trusses are built. The king post: 5 members, 4 joints, $5 + 3 = 8 = 2 \\times 4$ — determinate. The Pratt bridge: 9 members, 6 joints, $9 + 3 = 12 = 2 \\times 6$ — determinate. Each of them can be solved joint by joint, and the census is what guarantees the walk will never get stuck for good: a joint with three unknowns now will have two after its neighbours are solved.',
    },
    {
      kind: 'para',
      text: 'The census also explains how simple trusses are BUILT. Start from the rigid triangle — three joints, three members, the count exactly balanced. Add a new joint outside it and connect it with exactly two members: the member count rises by two, the joint count by one, and $m + 3$ and $2j$ rise by the same two — the census stays closed, and the new joint is solvable precisely because its two members are its only unknowns. Every king post and every Pratt bridge in this chapter is an accumulation of that single move; every determinate truss you will ever meet by the method of joints is a triangle with extra joints hung on it two members at a time.',
    },
    {
      kind: 'figure',
      caption: 'The joint-order decision diagram for the king post. Left: the rule — each joint gives two equations, so a joint is solvable only when at most two member forces are unknown, and the reactions come first from the whole body. Right: the resulting walk, badged 1 to 4 — joint A (two unknowns once the reactions are known), then D, then B, with C closing as the check.',
      svg: mech3AOrder({ aria: 'The joint-order decision diagram: on the left, two panels stating that each joint gives two equations so a joint needs at most two unknown member forces, and the census 2j equations against m plus 3 unknowns; on the right, the king post truss with numbered badges giving the solve order A first, then D, then B, with C closing.' }),
    },
    {
      kind: 'table',
      caption: 'The witness census: every truss of this lesson, its reactions, its member forces and its count. Read a row, then re-derive it — the joint equations reproduce every entry.',
      head: ['Truss and loading', 'Reactions', 'Member forces', 'The census'],
      rows: [
        ['Starter triangle — 600 N at C', 'R_Ay = R_By = 300 N', 'AB = +200 N (T); AC = BC = −360.555128 N (C)', '3 + 3 = 6 = 2·3'],
        ['King post — 1200 N at D only', 'R_A = R_C = 600 N', 'AD = CD = −750 N (C); AB = BC = +450 N (T); BD = 0', '5 + 3 = 8 = 2·4'],
        ['King post — 1200 N at D + 600 N at B', 'R_A = R_C = 900 N', 'AD = CD = −1125 N (C); AB = BC = +675 N (T); BD = +600 N (T)', '5 + 3 = 8 = 2·4'],
        ['Pratt bridge — 600 N at B, 1200 N at C', 'R_Ay = 800 N; R_D = 1000 N', 'AB = 600 N (T); BC = CD = 750 N (T); EF = 600 N (C); AE = 1000 N (C); EB = 800 N (T); BF = 250 N (C); FC = 1200 N (T); FD = 1250 N (C)', '9 + 3 = 12 = 2·6'],
        ['Overhang — 1800 N at D', 'R_Ay = −900 N (hold-down); R_C = 2700 N', 'AB = 675 N (C); BC = CD = 1350 N (C); EF = 675 N (T); AE = 1125 N (T); EB = 900 N (C); BF = 1125 N (T); FC = 2700 N (C); FD = 2250 N (T)', '9 + 3 = 12 = 2·6'],
      ],
    },
    /* -------------------------------------------------------------- */
    /* 8. space trusses                                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Space trusses: the same method, one more axis' },
    {
      kind: 'para',
      text: 'Everything in this lesson lifts verbatim into three dimensions. A space truss is built of straight two-force members joined at ball-and-socket connections, loaded only at the joints; the joint is now a particle in space, so each joint contributes THREE equilibrium equations — $\\Sigma F_x$, $\\Sigma F_y$ and $\\Sigma F_z$ — against $m$ member forces plus the reaction components of the supports, six for the usual three-legged arrangement. The census becomes $m + 6 = 3j$, and the joint order follows the same at-most-two-unknowns discipline (three, now, at a joint whose third equation is also available). The method of joints itself does not change: assume tension, cut a joint, sum components, read the sign.',
    },
    {
      kind: 'formula',
      name: 'The space-truss census',
      latex: 'm + 6 = 3j',
      note: 'Three equations per joint; six support unknowns for the usual arrangement. The tripod — three legs, three ground points — balances the books exactly.',
    },
    {
      kind: 'para',
      text: 'The simplest witness is the TRIPOD: three straight legs of equal length running from one apex down to three ground points spaced evenly apart, so that each leg makes the same angle with the vertical — take 60° — and a load of 900 N hung from the apex. Symmetry gives each leg the same axial force $F$, and the vertical equilibrium of the apex reads $3F \\cos 60° = 900$, so $F = 900/(3 \\times 0.5) = 600$ N. The horizontal components, $600 \\sin 60° = 519.615242$ N each, point outward at 120° from one another and cancel to zero — which is exactly what the symmetry promised. The legs slope inward toward the apex, so each is pushed together at its ends: 600 N of COMPRESSION in every leg, from one line of algebra.',
    },
    {
      kind: 'example',
      title: 'The tripod: three symmetric legs at 60° from the vertical carry 900 N — find the force in each leg',
      steps: [
        'Sol. By symmetry all three legs carry the same axial force $F$; assume tension (the force drawn away from the apex along each leg).',
        'Vertical equilibrium of the apex: the three vertical components add, $3F \\cos 60° = 900$.',
        'So $F = 900/(3 \\times 0.5) = 600$ N — and the force is positive under the tension assumption, meaning each leg pulls the apex DOWNWARD along itself; reversed, the legs push up on the apex.',
        'Hence each leg carries 600 N of COMPRESSION: the legs are squeezed between the load and the ground.',
        'Check the horizontal bookkeeping: each leg contributes $600 \\sin 60° = 519.615242$ N horizontally, and three such components at 120° apart sum to zero, so the apex has no tendency to slide.',
      ],
      answer: 'each leg carries 600 N (C); the horizontal components 519.615242 N cancel by symmetry',
    },
    /* -------------------------------------------------------------- */
    /* 9. exam corner                                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exam corner: how truss problems are graded' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Five laws for the truss examination',
      text: '(1) Assume tension everywhere and let the sign speak: a negative member force is compression, and no arrow ever needs redrawing — examiners award the sign discipline even when a number slips. (2) Count unknowns before choosing a joint: never solve a joint with three unknowns, because the joint has only two equations; the solve order is forced by the counting, and writing three equations for three unknowns at one joint forfeits the method mark. (3) Run the determinacy census $m + 3 = 2j$ BEFORE any algebra: a mechanism or an indeterminate truss announced at the start earns more than perfect arithmetic on an impossible structure. (4) Use the zero-force rules as time-savers — but check their conditions first: NO load at the joint, and exactly the member geometry the rule names; the Pratt joint E of Lesson 3.2 looks like a rule-2 joint and is not, because no two of its three members are collinear. (5) Close the last joint as a check: if its equations do not vanish, an earlier sign is wrong — the closure is the receipt, and showing it signals that you know what equilibrium means.',
    },
    /* -------------------------------------------------------------- */
    /* 10. quiz                                                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The method of joints writes, at each joint of a plane truss —',
          options: [
            'one equation: the moment of the member forces about the joint',
            'three equations: two force sums and one moment sum',
            'two equilibrium equations, ΣFx = 0 and ΣFy = 0 — the joint is a concurrent force system with no moment arm',
            'as many equations as there are members meeting at the joint',
          ],
          answer: 2,
          explain: 'A joint is a PARTICLE under concurrent forces: the lines of action all pass through the joint, so moments about it vanish identically and only the two force sums remain — option (c). Option (a) invents a moment equation that is identically zero at a joint. Option (b) overcounts: a particle in a plane has exactly two independent equations, never three. Option (d) confuses equations with unknowns — the member count decides how many UNKNOWNS there are, and the joint stays solvable only while that count is at most two.',
        },
        {
          q: 'A member force computes to −750 N under the tension convention. The member —',
          options: [
            'must be removed from the truss and redesigned',
            'is in tension of 750 N; the minus sign is only a bookkeeping artefact',
            'shows that the joint was solved in the wrong order',
            'is in compression — it pushes on the joint with 750 N along itself',
          ],
          answer: 3,
          explain: 'The tension convention draws every member force AWAY from the joint; a negative result means the force actually acts TOWARD the joint — the member is in compression, with magnitude 750 N — option (d). Option (a) misreads compression as failure: the king-post rafters work at −750 N by design. Option (b) discards the sign and with it the very information the convention exists to deliver. Option (c) mistakes a sign for an error: the joint order affects whether a joint CAN be solved, not the sign of a correct answer.',
        },
        {
          q: 'At a joint where exactly three members meet, two of them collinear, and no external load acts —',
          options: [
            'all three members carry equal forces',
            'the third member is a zero-force member',
            'the two collinear members carry zero force',
            'the joint cannot be solved by the method of joints',
          ],
          answer: 1,
          explain: 'Rule 2: resolve perpendicular to the common line of the collinear pair — neither of them contributes there, no load does, so the third member\u2019s perpendicular component must vanish: the THIRD member is zero — option (b). Option (a) has no basis in equilibrium. Option (c) zeroes the wrong member: the collinear pair carries whatever the adjacent joints demand (the king-post beam carries 450 N while the post carries 0). Option (d) is backwards — the rule makes the joint EASIER, and the joint stays solvable in any case.',
        },
        {
          q: 'A plane truss has m = 5 members and j = 4 joints — the king post. It is —',
          options: [
            'statically determinate: 5 + 3 = 8 = 2 × 4',
            'a mechanism: the members outnumber the equations',
            'statically indeterminate of degree one',
            'determinate only if the king post BD is removed',
          ],
          answer: 0,
          explain: 'The census: unknowns m + 3 = 8 against equations 2j = 8 — the counts agree, so the truss is DETERMINATE — option (a). Option (b) reverses the inequality: a mechanism has FEWER unknowns than equations. Option (c) would need m + 3 = 9, one member too many. Option (d) contradicts the census: removing BD leaves 4 + 3 = 7 < 8, a mechanism — the zero-force member is still needed for stability and for other loadings.',
        },
        {
          q: 'The tripod: three symmetric legs at 60° from the vertical carry 900 N at the apex. Each leg carries —',
          options: [
            '300 N in tension — one third of the load',
            '900 N in compression — the full load in each leg',
            '600 N in compression, because each leg\u2019s vertical component is only half its force',
            '519.615242 N in tension — the horizontal component of one leg',
          ],
          answer: 2,
          explain: 'Vertical equilibrium of the apex: 3·F·cos60° = 900, and cos60° = 0.5, so F = 900/1.5 = 600 N — option (c). Each leg\u2019s vertical share is only 300 N, but its force is 600 N because the leg is inclined: the oblique member always carries more than its vertical component. Option (a) counts the vertical component and calls it the force. Option (b) ignores the sharing entirely. Option (d) quotes the horizontal component 600·sin60° = 519.615242 N — real, but it cancels between the legs and is not the axial force.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 11. graded exercises (15, L1–L6, full Cengage chains)            */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — trusses and the method of joints',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'The starter triangle A(0, 0), B(4, 0), C(2, 3) — pin at A, roller at B — carries 900 N straight down at C. Find the reactions and all three member forces, and state tension or compression for each.',
              solution: [
                'Sol. Take the whole truss: the 900 N hangs on the mid-span line, so the reactions split evenly: $R_{Ay} = R_{By} = 450$ N and $R_{Ax} = 0$.',
                'Joint A, with both members assumed in tension: $\\Sigma F_y$: $F_{AC} \\times 3/\\sqrt{13} + 450 = 0$, so $F_{AC} = -150\\sqrt{13} = -540.832691$ N — negative, so COMPRESSION.',
                'Then $\\Sigma F_x$: $F_{AB} = -F_{AC} \\times 2/\\sqrt{13} = 150\\sqrt{13} \\times 2/\\sqrt{13} = +300$ N — the $\\sqrt{13}$ cancels exactly and the base is in TENSION.',
                'Joint B mirrors joint A: $F_{BC} = -540.832691$ N (C), and the known $F_{AB} = +300$ N checks the horizontal balance.',
                'Joint C closes the account: $(300, 450) + (-300, 450) + (0, -900) = (0, 0)$.',
              ],
              figures: [
                {
                  caption: 'The starter triangle under 900 N: reactions 450 N at each support, the base in tension at 300 N and both rafters in compression at 540.832691 N; joint C closes.',
                  svg: mech3ATri({
                    aria: 'The starter triangle truss carrying 900 newtons at the apex; both supports react with 450 newtons, the base member carries 300 newtons in tension and each rafter carries 540.832691 newtons in compression.',
                    title: 'the starter triangle at 900 N',
                    foot: 'joint C closes: (300, 450) + (−300, 450) + (0, −900) = (0, 0)',
                    apexV: 900,
                    memAB: ['F_AB = +300 N (T)', c31.green],
                    memAC: ['F_AC = −540.832691 N (C)', c31.red],
                    memBC: ['F_BC = −540.832691 N (C)', c31.red],
                    rAy: 450,
                    rBy: 450,
                  }),
                },
              ],
              answer: 'R_Ay = R_By = 450 N; F_AB = +300 N (T); F_AC = F_BC = −540.832691 N (C)',
            },
            {
              q: 'A joint connects two members: one running along the +x direction, one along +y. A 500 N load acts on the joint along the direction (−3, −4)/5. Find the force in each member.',
              solution: [
                'Sol. Draw the joint free: the +x member pulls with unknown $F_x$ (tension assumed, away from the joint), the +y member with unknown $F_y$, and the load resolves to $500 \\times (-3/5, -4/5) = (-300, -400)$ N.',
                '$\\Sigma F_x$: $F_x - 300 = 0$, so $F_x = +300$ N — TENSION.',
                '$\\Sigma F_y$: $F_y - 400 = 0$, so $F_y = +400$ N — TENSION.',
                'Both answers are positive, so the tension assumption was right on both counts: the members pull the joint against the load, component for component.',
              ],
              figures: [
                {
                  caption: 'The one-joint free-body diagram: the +x member carries 300 N in tension, the +y member 400 N in tension, and together they balance the 500 N load component by component.',
                  svg: mech3AJointFBD({ aria: 'A single joint with a member pulling 300 newtons along the positive x direction, a member pulling 400 newtons along the positive y direction, and a 500 newton load pointing down and to the left.' }),
                },
              ],
              answer: 'the member along +x carries 300 N (T); the member along +y carries 400 N (T)',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The king post A(0, 0), B(3, 0), C(6, 0), D(3, 4) — pin at A, roller at C — carries 1200 N at the apex D only. Find the reactions and all five member forces, and identify the zero-force member.',
              solution: [
                'Sol. Whole truss: the 1200 N hangs at mid-span, so $R_{Ay} = R_{Cy} = 600$ N and $R_{Ax} = 0$.',
                'Joint A: $\\Sigma F_y$: $0.8 F_{AD} + 600 = 0$, so $F_{AD} = -750$ N (C); $\\Sigma F_x$: $F_{AB} = -0.6 F_{AD} = +450$ N (T).',
                'Joint C mirrors joint A: $F_{CD} = -750$ N (C) and $F_{BC} = +450$ N (T).',
                'Joint B: AB and BC are collinear along the beam and no load acts at B, so by rule 2 the third member is zero: $F_{BD} = 0$ — the zero-force member.',
                'Joint D closes the check: $(-750)(-0.6, -0.8) + (-750)(0.6, -0.8) + (0, -1200) = (0, 0)$.',
              ],
              figures: [
                {
                  caption: 'The zero-force read at joint B of the king post: the collinear beam members carry the 450 N pair, no load acts at the joint, and the post BD carries nothing.',
                  svg: mech3AZeroB({ aria: 'Joint B of the king post: the two horizontal beam members each carry 450 newtons in tension, the vertical post carries zero force and is drawn dashed, and no load acts at the joint.' }),
                },
              ],
              answer: 'R_A = R_C = 600 N; AD = CD = 750 N (C); AB = BC = 450 N (T); BD = 0 (the zero-force member)',
            },
            {
              q: 'The same king post carries 900 N at the mid-span joint B only (no apex load). Find the reactions and all five member forces.',
              solution: [
                'Sol. Whole truss: only the 900 N at B acts, on the mid-span line, so $R_{Ay} = R_{Cy} = 450$ N and $R_{Ax} = 0$.',
                'Joint A: $\\Sigma F_y$: $0.8 F_{AD} + 450 = 0$, so $F_{AD} = -562.5$ N (C); $\\Sigma F_x$: $F_{AB} = -0.6 F_{AD} = +337.5$ N (T).',
                'Joint C mirrors: $F_{CD} = -562.5$ N (C) and $F_{BC} = +337.5$ N (T).',
                'Joint B now carries its 900 N load: $\\Sigma F_y$: $F_{BD} - 900 = 0$, so $F_{BD} = +900$ N — the post carries the whole joint load in TENSION; $\\Sigma F_x$ checks: $-337.5 + 337.5 = 0$.',
                'Note the contrast with the apex-only case: the same post that was a zero-force member now works at 900 N — the force depends on the loading, not on the truss.',
              ],
              answer: 'R_A = R_C = 450 N; AD = CD = 562.5 N (C); AB = BC = 337.5 N (T); BD = +900 N (T)',
            },
            {
              q: 'The king post carries 1500 N at the apex D only. Find the reactions and all five member forces.',
              solution: [
                'Sol. Whole truss: the 1500 N hangs at mid-span, so $R_{Ay} = R_{Cy} = 750$ N and $R_{Ax} = 0$.',
                'Joint A: $\\Sigma F_y$: $0.8 F_{AD} + 750 = 0$, so $F_{AD} = -937.5$ N (C); $\\Sigma F_x$: $F_{AB} = -0.6 F_{AD} = +562.5$ N (T).',
                'Joint C mirrors: $F_{CD} = -937.5$ N (C) and $F_{BC} = +562.5$ N (T).',
                'Joint B: no load, AB collinear with BC — rule 2 again: $F_{BD} = 0$.',
                'Joint D closes: $(-937.5)(-0.6, -0.8) + (-937.5)(0.6, -0.8) + (0, -1500) = (0, 0)$ — every force scaled by 1500/1200 = 1.25 from the first case.',
              ],
              answer: 'R_A = R_C = 750 N; AD = CD = 937.5 N (C); AB = BC = 562.5 N (T); BD = 0',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The Pratt bridge A(0, 0), B(3, 0), C(6, 0), D(9, 0), E(3, 4), F(6, 4) — pin at A, roller at D — carries 600 N at B and 1200 N at C. Find the reactions and all nine member forces by the method of joints.',
              solution: [
                'Sol. Whole truss: $\\Sigma M_A$: $9 R_D = 600 \\times 3 + 1200 \\times 6 = 9000$, so $R_D = 1000$ N; $\\Sigma F_y$: $R_{Ay} = 1800 - 1000 = 800$ N; $R_{Ax} = 0$.',
                'Joint A: $\\Sigma F_y$: $0.8 F_{AE} + 800 = 0$, so $F_{AE} = -1000$ N (C); $\\Sigma F_x$: $F_{AB} = -0.6 F_{AE} = +600$ N (T).',
                'Joint E (unloaded): $\\Sigma F_y$: $-0.8 F_{AE} - F_{EB} = 0$, so $F_{EB} = +800$ N (T); $\\Sigma F_x$: $-0.6 F_{AE} + F_{EF} = 0$, so $F_{EF} = -600$ N (C).',
                'Joint B: $\\Sigma F_y$: $0.8 F_{BF} + 800 - 600 = 0$, so $F_{BF} = -250$ N (C); $\\Sigma F_x$: $-600 + F_{BC} + 0.6(-250) = 0$, so $F_{BC} = +750$ N (T).',
                'Joint C: $\\Sigma F_y$: $F_{FC} - 1200 = 0$, so $F_{FC} = +1200$ N (T); $\\Sigma F_x$: $-750 + F_{CD} = 0$, so $F_{CD} = +750$ N (T).',
                'Joint D: $\\Sigma F_y$: $0.8 F_{FD} + 1000 = 0$, so $F_{FD} = -1250$ N (C); $\\Sigma F_x$ checks: $-750 - 0.6(-1250) = 0$.',
                'Joint F closes the account: $\\Sigma F_x$: $+600 + 150 - 750 = 0$ and $\\Sigma F_y$: $200 - 1200 + 1000 = 0$.',
              ],
              answer: 'R_Ay = 800 N; R_D = 1000 N; AB = 600 T; BC = CD = 750 T; EF = 600 C; AE = 1000 C; EB = 800 T; BF = 250 C; FC = 1200 T; FD = 1250 C (all N)',
            },
            {
              q: 'For the Pratt bridge of the previous exercise, show that under the same loads neither joint E nor joint F qualifies for either zero-force rule — and confirm it from the solved forces.',
              solution: [
                'Sol. Inspect joint E: three members meet — AE along $(-3, -4)/5$, EB vertically downward, EF horizontally — and no load acts at E.',
                'Rule 2 requires a COLLINEAR pair. Test the three pairs by their direction cross products: $0.6$, $0.8$ and $1$ — all non-zero — so no two members at E are collinear and rule 2 fails.',
                'Rule 1 requires exactly TWO members at the joint; E has three, so rule 1 fails as well.',
                'Inspect joint F: FOUR members meet there (EF, BF, FC, FD) — beyond both rules, which speak only of two- and three-member joints.',
                'Confirmation from the full solve: $F_{AE} = -1000$ N, $F_{EB} = +800$ N, $F_{EF} = -600$ N — and at F all four forces solve non-zero ($-600$, $-250$, $+1200$, $-1250$ N). No zero-force member exists at E or F under this loading.',
              ],
              answer: 'neither joint qualifies: no collinear pair at E (three members, rule 1 needs two) and four members at F; all the solved forces there are non-zero',
            },
            {
              q: 'The starter triangle A(0, 0), B(4, 0), C(2, 3) — pin at A, roller at B — carries a 300 N horizontal load acting in the +x direction at C. Find the reactions and all three member forces.',
              solution: [
                'Sol. Whole truss: $\\Sigma F_x$: $R_{Ax} + 300 = 0$, so $R_{Ax} = -300$ N; $\\Sigma M_A$: $4 R_{By} - 3 \\times 300 = 0$, so $R_{By} = 225$ N; $\\Sigma F_y$: $R_{Ay} = -225$ N — the pin pulls DOWN.',
                'Joint A: $\\Sigma F_y$: $F_{AC} \\times 3/\\sqrt{13} - 225 = 0$, so $F_{AC} = +75\\sqrt{13} = +270.416346$ N (T).',
                'Then $\\Sigma F_x$: $F_{AB} + 270.416346 \\times 2/\\sqrt{13} - 300 = 0$, so $F_{AB} = 300 - 150 = +150$ N (T).',
                'Joint B: $\\Sigma F_y$: $F_{BC} \\times 3/\\sqrt{13} + 225 = 0$, so $F_{BC} = -75\\sqrt{13} = -270.416346$ N (C); $\\Sigma F_x$ checks: $-150 + 150 = 0$.',
                'Joint C closes: $(-150, -225) + (-150, +225) + (300, 0) = (0, 0)$ — the horizontal load breaks the symmetry: AC is in tension, BC in compression.',
              ],
              answer: 'R_A = (−300, −225) N; R_By = 225 N; F_AB = 150 N (T); F_AC = 270.416346 N (T); F_BC = −270.416346 N (C)',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The right isoceles triangle A(0, 0), B(4, 0), C(2, 2) — pin at A, roller at B — carries 800 N straight down at C. Find the reactions and all three member forces.',
              solution: [
                'Sol. Whole truss: the 800 N hangs on the mid-span line, so $R_{Ay} = R_{By} = 400$ N and $R_{Ax} = 0$.',
                'The member lengths: AB = 4 m; AC and BC = $\\sqrt{2^2 + 2^2} = 2\\sqrt{2}$ m each, with direction cosines $1/\\sqrt{2}$ on both axes.',
                'Joint A: $\\Sigma F_y$: $F_{AC}/\\sqrt{2} + 400 = 0$, so $F_{AC} = -400\\sqrt{2} = -565.685425$ N (C).',
                'Then $\\Sigma F_x$: $F_{AB} + F_{AC}/\\sqrt{2} = 0$, so $F_{AB} = +400$ N (T).',
                'Joint B mirrors: $F_{BC} = -565.685425$ N (C), and joint C closes: $(400, 400) + (-400, 400) + (0, -800) = (0, 0)$.',
              ],
              figures: [
                {
                  caption: 'The right isoceles triangle under 800 N: reactions 400 N at each support, the base in tension at 400 N and both equal rafters in compression at 565.685425 N.',
                  svg: mech3ATri({
                    aria: 'The right isoceles triangle truss carrying 800 newtons at the apex; each support reacts with 400 newtons, the base carries 400 newtons in tension and each rafter carries 565.685425 newtons in compression.',
                    title: 'the right isoceles triangle at 800 N',
                    foot: 'joint C closes: (400, 400) + (−400, 400) + (0, −800) = (0, 0)',
                    C: [2, 2],
                    k: 80,
                    apexV: 800,
                    memAB: ['F_AB = +400 N (T)', c31.green],
                    memAC: ['F_AC = −565.685425 N (C)', c31.red],
                    memBC: ['F_BC = −565.685425 N (C)', c31.red],
                    rAy: 400,
                    rBy: 400,
                  }),
                },
              ],
              answer: 'R_Ay = R_By = 400 N; F_AB = +400 N (T); F_AC = F_BC = −565.685425 N (C)',
            },
            {
              q: 'The overhang truss A(0, 0), B(3, 0), C(6, 0), D(9, 0), E(3, 4), F(6, 4) — pin at A, roller at C — carries 1800 N straight down at the overhanging joint D. Find the reactions and all nine member forces.',
              solution: [
                'Sol. Whole truss: $\\Sigma M_A$: $6 R_C = 9 \\times 1800 = 16200$, so $R_C = 2700$ N; $\\Sigma F_y$: $R_{Ay} = 1800 - 2700 = -900$ N — the pin must HOLD THE TRUSS DOWN.',
                'Joint A: $\\Sigma F_y$: $0.8 F_{AE} - 900 = 0$, so $F_{AE} = +1125$ N (T); $\\Sigma F_x$: $F_{AB} = -0.6 \\times 1125 = -675$ N (C).',
                'Joint E (unloaded): $\\Sigma F_y$: $-0.8 F_{AE} - F_{EB} = 0$, so $F_{EB} = -900$ N (C); $\\Sigma F_x$: $-0.6 F_{AE} + F_{EF} = 0$, so $F_{EF} = +675$ N (T).',
                'Joint B: $\\Sigma F_y$: $0.8 F_{BF} - 900 = 0$, so $F_{BF} = +1125$ N (T); $\\Sigma F_x$: $675 + F_{BC} + 0.6 \\times 1125 = 0$, so $F_{BC} = -1350$ N (C).',
                'Joint D, under its 1800 N load: $\\Sigma F_y$: $0.8 F_{FD} - 1800 = 0$, so $F_{FD} = +2250$ N (T); $\\Sigma F_x$: $-F_{CD} - 0.6 \\times 2250 = 0$, so $F_{CD} = -1350$ N (C).',
                'Joint C closes: $\\Sigma F_y$: $F_{FC} + 2700 = 0$, so $F_{FC} = -2700$ N (C); $\\Sigma F_x$ checks: $+1350 - 1350 = 0$.',
              ],
              answer: 'R_C = 2700 N; R_Ay = −900 N; AB = 675 C; BC = CD = 1350 C; EF = 675 T; AE = 1125 T; EB = 900 C; BF = 1125 T; FC = 2700 C; FD = 2250 T (all N)',
            },
            {
              q: 'Classify each truss by the determinacy census: (a) m = 9, j = 6; (b) m = 13, j = 8; (c) m = 11, j = 7; (d) m = 10, j = 7; (e) m = 12, j = 7.',
              solution: [
                'Sol. The census: a plane truss with pin-and-roller supports is determinate exactly when $m + 3 = 2j$; fewer members than the census is a mechanism, more is indeterminate.',
                '(a) $9 + 3 = 12 = 2 \\times 6$ — determinate (this is the Pratt bridge).',
                '(b) $13 + 3 = 16 = 2 \\times 8$ — determinate.',
                '(c) $11 + 3 = 14 = 2 \\times 7$ — determinate.',
                '(d) $10 + 3 = 13 < 14$ — the equations outnumber the unknowns: a MECHANISM, unstable.',
                '(e) $12 + 3 = 15 > 14$ — the unknowns outnumber the equations by one: INDETERMINATE of degree 1.',
              ],
              answer: '(9, 6), (13, 8) and (11, 7) are determinate; (10, 7) is a mechanism (unstable); (12, 7) is indeterminate of degree 1',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The king post A(0, 0), B(3, 0), C(6, 0), D(3, 4) — pin at A, roller at C — carries THREE loads: 1200 N down at D, 600 N down at B, and 300 N in the +x direction at D. Find the reactions and all five member forces.',
              solution: [
                'Sol. Whole truss: $\\Sigma F_x$: $R_{Ax} + 300 = 0$, so $R_{Ax} = -300$ N. $\\Sigma M_A$: $6 R_C - 3 \\times 1200 - 3 \\times 600 - 4 \\times 300 = 0$, so $R_C = 6600/6 = 1100$ N. $\\Sigma F_y$: $R_{Ay} = 1800 - 1100 = 700$ N.',
                'Joint A: $\\Sigma F_y$: $0.8 F_{AD} + 700 = 0$, so $F_{AD} = -875$ N (C); $\\Sigma F_x$: $F_{AB} + 0.6(-875) - 300 = 0$, so $F_{AB} = +825$ N (T).',
                'Joint B: $\\Sigma F_y$: $F_{BD} - 600 = 0$, so $F_{BD} = +600$ N (T); $\\Sigma F_x$: $-825 + F_{BC} = 0$, so $F_{BC} = +825$ N (T).',
                'Joint C: $\\Sigma F_y$: $0.8 F_{CD} + 1100 = 0$, so $F_{CD} = -1375$ N (C); $\\Sigma F_x$ checks: $-825 - 0.6(-1375) = 0$.',
                'Joint D closes: $(-875)(-0.6, -0.8) + (-1375)(0.6, -0.8) + (600)(0, -1) + (300, -1200) = (0, 0)$ — the horizontal load has broken the symmetry: AD works at 875 N, CD at 1375 N.',
              ],
              answer: 'R_A = (−300, 700) N; R_C = 1100 N; AD = 875 N (C); DC = 1375 N (C); AB = BC = 825 N (T); BD = 600 N (T)',
            },
            {
              q: 'A space tripod has three equal legs from a common apex to three ground points spaced evenly around it, each leg at 60° from the vertical. A 900 N load hangs from the apex. Find the force in each leg.',
              solution: [
                'Sol. By symmetry all three legs carry the same axial force $F$; assume tension, the force drawn away from the apex along each leg.',
                'Vertical equilibrium of the apex: the three vertical components add, $3F \\cos 60° = 900$, and $\\cos 60° = 0.5$.',
                'So $F = 900/1.5 = 600$ N — positive under the tension assumption, meaning each leg pulls the apex downward along itself; reversed, the legs push up on the apex.',
                'Hence each leg carries 600 N of COMPRESSION: the legs are squeezed between the hanging load and the ground.',
                'Check the horizontal bookkeeping: each leg contributes $600 \\sin 60° = 519.615242$ N horizontally, and three such components at 120° apart sum to zero, so the apex has no tendency to slide.',
              ],
              answer: 'each leg carries 600 N (C); the horizontal components 519.615242 N cancel by symmetry',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The king post A(0, 0), B(3, 0), C(6, 0), D(3, 4) — pin at A, roller at C — carries 1200 N down at D and a 300 N horizontal load in the +x direction applied at the roller joint C. Find the reactions and all five member forces.',
              solution: [
                'Sol. Whole truss: $\\Sigma F_x$: $R_{Ax} + 300 = 0$, so $R_{Ax} = -300$ N — the horizontal load at the roller travels through the truss to the pin. $\\Sigma M_A$: the 300 N at C acts along the ground line, so its moment about A is zero: $6 R_C - 3 \\times 1200 = 0$, giving $R_C = 600$ N. $\\Sigma F_y$: $R_{Ay} = 1200 - 600 = 600$ N.',
                'Joint A: $\\Sigma F_y$: $0.8 F_{AD} + 600 = 0$, so $F_{AD} = -750$ N (C); $\\Sigma F_x$: $F_{AB} + 0.6(-750) - 300 = 0$, so $F_{AB} = +750$ N (T).',
                'Joint C, with the 300 N load: $\\Sigma F_y$: $0.8 F_{CD} + 600 = 0$, so $F_{CD} = -750$ N (C); $\\Sigma F_x$: $-F_{BC} - 0.6(-750) + 300 = 0$, so $F_{BC} = +750$ N (T).',
                'Joint B: no load, AB collinear with BC — rule 2 still holds: $F_{BD} = 0$; $\\Sigma F_x$ checks: $-750 + 750 = 0$.',
                'Joint D closes: $(450, 600) + (-450, 600) + (0, -1200) = (0, 0)$ — the horizontal load changed the beam forces but left the post idle.',
              ],
              answer: 'R_A = (−300, 600) N; R_C = 600 N; AD = DC = 750 N (C); AB = BC = 750 N (T); BD = 0',
            },
            {
              q: 'The design read. In the apex-only king post, the rafter AD carries five-eighths of the apex load and the post BD carries nothing, whatever the load. If AD is rated at 1200 N of compression, what is the largest apex load the truss can carry? Verify the five-eighths ratio on two solved cases.',
              solution: [
                'Sol. From joint A under an apex load $P$: $\\Sigma F_y$: $0.8 F_{AD} + P/2 = 0$, so $F_{AD} = -0.625 P = -(5/8)P$ — the ratio is fixed by the geometry alone.',
                'Verify on two solved cases: at $P = 1200$ N, AD = 750 N and $750/1200 = 5/8$; at $P = 1500$ N, AD = 937.5 N and $937.5/1500 = 5/8$. The post BD = 0 at apex loads of 900 N, 1200 N and 1500 N alike — it never sees the apex load.',
                'The design condition: AD may carry at most 1200 N of compression, so the largest apex load satisfies $(5/8) P = 1200$.',
                'Hence $P = 1200 \\times 8/5 = 1920$ N — at that load AD works at exactly its rating, AB = BC = 720 N (T), and BD still carries nothing.',
              ],
              answer: '1920 N — at it AD = 1200 N (C) exactly, AB = BC = 720 N (T), BD = 0',
            },
          ],
        },
      ],
    },
  ],
}

/* ================================================================== */
/* lesson 3.2 — from docs/research/mech-ch03-wip/part-mech302.ts        */
/* (palette c31 + font f31 shared with lesson 3.1 above — the part's    */
/*  byte-identical re-definitions are dropped at assembly)              */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* mech3B SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const r1 = (v: number): number => Math.round(v * 10) / 10

const mech3BTxt = (
  x: number, y: number, s: string,
  size = 13, color = c31.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1(x)}" y="${r1(y)}" font-family="${f31}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mech3BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c31.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mech3BNode = (x: number, y: number, fill = c31.paper, r = 4.5): string =>
  `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}" stroke="${c31.ink}" stroke-width="2"/>`

const mech3BHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r1(x)},${r1(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const mech3BArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c31.amber, w = 2.6, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return mech3BLine(x1, y1, x2, y2, color, w, dash) + mech3BHead(x2, y2, a, color, 9.5)
}

const mech3BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const mech3BRing = (x: number, y: number, color = c31.tealInk): string =>
  `<circle cx="${r1(x)}" cy="${r1(y)}" r="13" fill="none" stroke="${color}" stroke-width="2"/>` +
  `<circle cx="${r1(x)}" cy="${r1(y)}" r="3" fill="${c31.orange}"/>`

const mech3BRect = (x: number, y: number, w: number, h: number, fill: string, stroke = c31.sep, rx = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`

/* pin support: triangle + hatched ground line */
const mech3BPin = (x: number, y: number): string => {
  const b = y + 16
  const hatch = [0, 1, 2].map((i) => mech3BLine(x - 12 + i * 12, b, x - 17 + i * 12, b + 7, c31.amber, 1.6)).join('')
  return (
    `<polygon points="${x - 12},${b} ${x + 12},${b} ${x},${y}" fill="${c31.panel2}" stroke="${c31.ink}" stroke-width="2"/>` +
    mech3BLine(x - 18, b, x + 18, b, c31.ink, 2.2) +
    hatch
  )
}

/* roller support: triangle + two rollers + hatched ground line */
const mech3BRoller = (x: number, y: number): string => {
  const b = y + 14
  const g = y + 22
  const hatch = [0, 1, 2].map((i) => mech3BLine(x - 12 + i * 12, g, x - 17 + i * 12, g + 7, c31.amber, 1.6)).join('')
  return (
    `<polygon points="${x - 12},${b} ${x + 12},${b} ${x},${y}" fill="${c31.panel2}" stroke="${c31.ink}" stroke-width="2"/>` +
    `<circle cx="${x - 6}" cy="${b + 4}" r="3.6" fill="${c31.paper}" stroke="${c31.ink}" stroke-width="1.6"/>` +
    `<circle cx="${x + 6}" cy="${b + 4}" r="3.6" fill="${c31.paper}" stroke="${c31.ink}" stroke-width="1.6"/>` +
    mech3BLine(x - 18, g, x + 18, g, c31.ink, 2.2) +
    hatch
  )
}

/* ------------------------------------------------------------------ */
/* THE TRUSS GEOMETRY — computed true to scale from the joint coords  */
/* A(0,0) B(3,0) C(6,0) D(9,0), E(3,4) F(6,4): 3 m panels, 4 m height  */
/* ------------------------------------------------------------------ */
const k3B = 56 // px per metre
const ox3B = 64
const oy3B = 296
const J3B: Record<string, [number, number]> = { A: [0, 0], B: [3, 0], C: [6, 0], D: [9, 0], E: [3, 4], F: [6, 4] }
const px3B = (j: string): [number, number] => {
  const [x, y] = J3B[j]!
  return [ox3B + x * k3B, oy3B - y * k3B]
}
/* [a, b, Pratt census force, overhang census force] — tension positive */
const M3B: Array<[string, string, number, number]> = [
  ['A', 'B', 600, -675],
  ['B', 'C', 750, -1350],
  ['C', 'D', 750, -1350],
  ['E', 'F', -600, 675],
  ['A', 'E', -1000, 1125],
  ['E', 'B', 800, -900],
  ['B', 'F', -250, 1125],
  ['F', 'C', 1200, -2700],
  ['F', 'D', -1250, 2250],
]

const mech3BMembers = (forces: number[], w = 3.4): string[] =>
  M3B.map(([a, b], i) => {
    const [x1, y1] = px3B(a)
    const [x2, y2] = px3B(b)
    return mech3BLine(x1, y1, x2, y2, forces[i]! < 0 ? c31.red : c31.green, w)
  })

type Lbl = Record<string, [number, number, string]>
const LBL_PRATT: Lbl = { A: [44, 300, 'end'], B: [208, 268, 'end'], C: [422, 268, 'start'], D: [568, 322, 'middle'], E: [232, 52, 'middle'], F: [400, 52, 'middle'] }
/* Overhang labels. C is the roller joint (400, 296) with the upward reaction arrow and
   its label "R_C = 2700 N" (box x 414..515, y 239.5..256.4) on the upper RIGHT, so the
   joint letter moves to the upper LEFT (372, 268, end -> box x 364..372, y 255..272.6):
   28 px from the FC member / reaction arrow (x = 400), 23 px above the BC chord (y = 296),
   42 px from the R_C label and 31 px from the C node circle — the old spot (422, 268)
   overlapped the R_C label box. */
const LBL_OVER: Lbl = { A: [44, 300, 'end'], B: [208, 268, 'end'], C: [372, 268, 'end'], D: [584, 276, 'start'], E: [232, 52, 'middle'], F: [400, 52, 'middle'] }
const LBL_RING: Lbl = { A: [44, 300, 'end'], B: [208, 268, 'end'], C: [422, 268, 'start'], D: [568, 322, 'middle'], E: [232, 52, 'middle'], F: [422, 40, 'start'] }

const mech3BJoints = (labels: Lbl, tint?: Set<string>): string[] => {
  const parts: string[] = []
  for (const j of Object.keys(J3B)) {
    const [x, y] = px3B(j)
    parts.push(mech3BNode(x, y, tint?.has(j) ? c31.panel2 : c31.paper))
  }
  for (const [j, [lx, ly, anc]] of Object.entries(labels)) parts.push(mech3BTxt(lx, ly, j, 13, c31.ink, anc, '700'))
  return parts
}

/* downward load arrow at a joint, label to the right (or left) */
const mech3BLoadDown = (j: string, label: string, side: 'right' | 'left' = 'right', len = 50): string[] => {
  const [x, y] = px3B(j)
  return [
    mech3BArrow(x, y, x, y + len, c31.orange, 2.6),
    mech3BTxt(x + (side === 'right' ? 14 : -14), y + len - 8, label, 12.5, c31.orange, side === 'right' ? 'start' : 'end'),
  ]
}
/* upward reaction arrow at a joint, label on the chosen side */
const mech3BReactUp = (j: string, label: string, side: 'right' | 'left' = 'right', len = 60): string[] => {
  const [x, y] = px3B(j)
  return [
    mech3BArrow(x, y, x, y - len, c31.amber, 2.8),
    mech3BTxt(x + (side === 'right' ? 14 : -18), y - len + 16, label, 12.5, c31.amber, side === 'right' ? 'start' : 'end'),
  ]
}
/* the T/C colour legend */
const mech3BLegend = (y: number): string[] => [
  mech3BLine(64, y, 96, y, c31.green, 3.4),
  mech3BTxt(104, y + 4, 'tension (T)', 12, c31.tealInk, 'start'),
  mech3BLine(204, y, 236, y, c31.red, 3.4),
  mech3BTxt(244, y + 4, 'compression (C) — from the full joints census', 12, c31.tealInk, 'start'),
]
/* the nine-force census panel */
const mech3BCensus = (x: number, y: number, forces: number[], title: string): string[] => {
  const w = 136
  const rowH = 24
  const h = 46 + 9 * rowH
  const parts: string[] = [mech3BRect(x, y, w, h, c31.panel), mech3BTxt(x + w / 2, y + 24, title, 13, c31.ink, 'middle', '700')]
  M3B.forEach(([a, b], i) => {
    const f = forces[i]!
    parts.push(mech3BTxt(x + 14, y + 48 + i * rowH, `${a}${b}  ${Math.abs(f)} N ${f < 0 ? 'C' : 'T'}`, 12.5, f < 0 ? c31.red : c31.tealInk, 'start'))
  })
  return parts
}
const PRATT_C = M3B.map((m) => m[2])
const OVER_C = M3B.map((m) => m[3])

/* ------------------------------------------------------------------ */
/* F1 — the Pratt bridge: the full census, all nine forces            */
/* ------------------------------------------------------------------ */
const mech3BCensusFig = (o: { aria: string }): string => {
  const parts: string[] = []
  parts.push(...mech3BMembers(PRATT_C))
  parts.push(mech3BPin(...px3B('A')), mech3BRoller(...px3B('D')))
  parts.push(...mech3BJoints(LBL_PRATT))
  parts.push(...mech3BReactUp('A', '800 N', 'left'))
  parts.push(...mech3BLoadDown('B', '600 N'))
  parts.push(...mech3BLoadDown('C', '1200 N'))
  parts.push(...mech3BReactUp('D', '1000 N', 'right'))
  parts.push(...mech3BLegend(372))
  parts.push(...mech3BCensus(650, 40, PRATT_C, 'census (by joints)'))
  return mech3BSvg(800, 392, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 — the section cut through EF, BF, BC with the moment centres    */
/* ------------------------------------------------------------------ */
const mech3BSectionFig = (o: { aria: string }): string => {
  const parts: string[] = []
  parts.push(...mech3BMembers(PRATT_C))
  parts.push(mech3BPin(...px3B('A')), mech3BRoller(...px3B('D')))
  parts.push(...mech3BJoints(LBL_RING, new Set(['A', 'B', 'E'])))
  parts.push(...mech3BReactUp('A', '800 N', 'left'))
  parts.push(...mech3BLoadDown('B', '600 N', 'left'))
  parts.push(...mech3BLoadDown('C', '1200 N'))
  parts.push(...mech3BReactUp('D', '1000 N', 'right'))
  // the section: a straight dashed line at x = 300 crosses exactly EF, BF and BC
  const cx = 300
  parts.push(mech3BLine(cx, 28, cx, 364, c31.tealInk, 2.4, '8 6'))
  parts.push(mech3BTxt(cx, 20, 'the section', 12.5, c31.tealInk, 'middle', '700'))
  // the three cut forces on the kept left body, drawn along the cut members, away from the body
  parts.push(mech3BArrow(cx + 4, 72, cx + 68, 72, c31.orange, 2.6))
  parts.push(mech3BTxt(352, 56, 'EF 600 C', 12.5, c31.orange, 'middle', '700'))
  parts.push(mech3BArrow(cx + 4, 296, cx + 68, 296, c31.orange, 2.6))
  parts.push(mech3BTxt(350, 282, 'BC 750 T', 12.5, c31.orange, 'middle', '700'))
  const by = 296 - (cx - 232) / 0.75 // BF at x = cx
  parts.push(mech3BArrow(cx + 4, by - 5, cx + 4 + 0.6 * 44, by - 5 - 0.8 * 44, c31.orange, 2.6))
  parts.push(mech3BTxt(380, 182, 'BF 250 C', 12.5, c31.orange, 'middle', '700'))
  // moment centres B and F
  parts.push(mech3BRing(...px3B('B')), mech3BRing(...px3B('F')))
  parts.push(mech3BTxt(400, 388, 'ringed joints: the moment centres — ΣM about B kills BF and BC, ΣM about F kills EF and BF', 12, c31.tealInk))
  parts.push(mech3BTxt(400, 410, 'orange arrows: the cut members replaced by forces pulling away from the kept left body (tension positive)', 12, c31.tealInk))
  return mech3BSvg(800, 424, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F3 — the moment-arm diagram for ΣM_B and ΣM_F                       */
/* ------------------------------------------------------------------ */
const mech3BArmsFig = (o: { aria: string }): string => {
  const parts: string[] = []
  // halo the two members whose forces the moments find
  const [ex, ey] = px3B('E')
  const [fx, fy] = px3B('F')
  const [bx, by] = px3B('B')
  const [cx2, cy2] = px3B('C')
  parts.push(mech3BLine(ex, ey, fx, fy, c31.sep, 9))
  parts.push(mech3BLine(bx, by, cx2, cy2, c31.sep, 9))
  parts.push(...mech3BMembers(PRATT_C))
  parts.push(mech3BPin(...px3B('A')), mech3BRoller(...px3B('D')))
  parts.push(...mech3BJoints(LBL_PRATT))
  parts.push(...mech3BReactUp('A', '800 N', 'left'))
  parts.push(...mech3BLoadDown('B', '600 N'))
  parts.push(...mech3BLoadDown('C', '1200 N'))
  parts.push(...mech3BReactUp('D', '1000 N', 'right'))
  // the arm of EF about B: 4 m, drawn as a dimension line beside EB
  const d1 = 212
  parts.push(mech3BLine(d1, 296, d1, 72, c31.tealInk, 2))
  parts.push(mech3BLine(d1 - 6, 296, d1 + 6, 296, c31.tealInk, 2))
  parts.push(mech3BLine(d1 - 6, 72, d1 + 6, 72, c31.tealInk, 2))
  parts.push(mech3BTxt(170, 250, '4 m', 12.5, c31.tealInk, 'middle', '700'))
  // the arm of BC about F: 4 m, drawn as a dimension line beside FC
  const d2 = 420
  parts.push(mech3BLine(d2, 72, d2, 296, c31.tealInk, 2))
  parts.push(mech3BLine(d2 - 6, 72, d2 + 6, 72, c31.tealInk, 2))
  parts.push(mech3BLine(d2 - 6, 296, d2 + 6, 296, c31.tealInk, 2))
  parts.push(mech3BTxt(452, 250, '4 m', 12.5, c31.tealInk, 'middle', '700'))
  parts.push(mech3BTxt(196, 388, 'ΣM about B: only EF has an arm (4 m) — M = 2400', 12, c31.tealInk, 'middle'))
  parts.push(mech3BTxt(600, 388, 'ΣM about F: only BC has an arm (4 m) — M = 3000', 12, c31.tealInk, 'middle'))
  void by
  return mech3BSvg(800, 404, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 — the overhang truss: the hold-down reaction at the pin          */
/* ------------------------------------------------------------------ */
const mech3BOverhangFig = (o: { aria: string }): string => {
  const parts: string[] = []
  parts.push(...mech3BMembers(OVER_C))
  parts.push(mech3BPin(...px3B('A')), mech3BRoller(...px3B('C')))
  parts.push(...mech3BJoints(LBL_OVER))
  // the hold-down: the pin reaction points DOWN
  const [ax, ay] = px3B('A')
  parts.push(mech3BArrow(ax, ay + 26, ax, ay + 70, c31.red, 3))
  parts.push(mech3BTxt(ax + 14, ay + 64, 'R_A = −900 N (hold-down)', 12.5, c31.red, 'start', '700'))
  parts.push(...mech3BReactUp('C', 'R_C = 2700 N', 'right'))
  parts.push(...mech3BLoadDown('D', '1800 N'))
  // the legend sits 24 px under the hold-down label (box bottom 364.4) instead of 3.6 px
  parts.push(...mech3BLegend(396))
  parts.push(...mech3BCensus(650, 40, OVER_C, 'census (by joints)'))
  return mech3BSvg(800, 412, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F5 — the valid-cut rules panel                                      */
/* ------------------------------------------------------------------ */
/* Label clearance (RUN 4, P09h/P09i): the engine estimates a label as 0.62 em per
   character, so a 12 px line of 27 characters is 200.9 px wide and sits >= 21.5 px
   inside its 244 px panel (borders at x and x + 244), while the lines of two
   neighbouring panels are >= 61 px apart (panel gap 18 px + 2 × 21.5 px). The earlier
   35-38 character lines were 261-283 px wide: they crossed the panel borders and
   collided with the neighbouring panel's text. Body lines are therefore wrapped to
   <= 27 characters on a 20 px pitch (y = 76..156); the miniatures move down to
   y0 = 276, their captions sit at y = 200 (28 px below the last text line's box
   bottom 160.2) and the cut lines start at y = 225 (20.8 px below the captions). */
const mech3BRulesFig = (o: { aria: string }): string => {
  const parts: string[] = []
  const H = 336
  const box = (x: number, fill: string): void => {
    parts.push(mech3BRect(x, 24, 244, 286, fill))
  }
  box(16, c31.panel)
  box(278, c31.panel2)
  box(540, c31.panel)
  parts.push(mech3BTxt(138, 50, 'Rule 1 — cut at most three', 13.5, c31.ink, 'middle', '700'))
  parts.push(mech3BTxt(400, 50, 'Rule 2 — or find a concurrency', 13.5, c31.ink, 'middle', '700'))
  parts.push(mech3BTxt(662, 50, 'Rule 3 — arrows point away', 13.5, c31.ink, 'middle', '700'))
  const line = (x: number, y: number, s: string): void => {
    parts.push(mech3BTxt(x + 122, y, s, 12, c31.ink))
  }
  line(16, 76, 'A rigid body gives')
  line(16, 96, 'three equations. Three cut')
  line(16, 116, 'members: one unknown each —')
  line(16, 136, 'solve directly. The daily')
  line(16, 156, 'case.')
  line(278, 76, 'Four cut members:')
  line(278, 96, 'indeterminate UNLESS three')
  line(278, 116, 'of them meet at one point')
  line(278, 136, '(take moments there) or run')
  line(278, 156, 'parallel.')
  line(540, 76, 'Draw each cut member as a')
  line(540, 96, 'force pulling AWAY from')
  line(540, 116, 'the kept body. A negative')
  line(540, 136, 'answer means compression.')
  // mini truss for rule 1: a(70,276) b(138,276) c(206,276) d(138,240); the zigzag enters
  // above a-d, crosses a-d at (100, 260), d-b at (138, 268) and b-c at (156, 276), then exits
  type Pt = { x: number; y: number }
  const drawMini = (x0: number, y0: number): Record<string, Pt> => {
    const p: Record<string, Pt> = { a: { x: x0, y: y0 }, b: { x: x0 + 68, y: y0 }, c: { x: x0 + 136, y: y0 }, d: { x: x0 + 68, y: y0 - 36 } }
    const seg = (i: string, j: string): string => mech3BLine(p[i]!.x, p[i]!.y, p[j]!.x, p[j]!.y, c31.green, 2.6)
    parts.push(seg('a', 'b'), seg('b', 'c'), seg('a', 'd'), seg('d', 'c'), seg('d', 'b'))
    for (const q of Object.values(p)) parts.push(mech3BNode(q.x, q.y, c31.paper, 3.6))
    return p
  }
  drawMini(70, 276)
  parts.push(`<polyline points="100,225 100,264 156,270 156,292" fill="none" stroke="${c31.tealInk}" stroke-width="2" stroke-dasharray="7 5" stroke-linecap="round"/>`)
  parts.push(mech3BTxt(138, 200, '3 cuts — fine', 12, c31.tealInk, 'middle', '700'))
  // mini truss for rule 2: a(332,276) b(400,276) c(468,276) d(400,240); the line crosses
  // a-d at (389, 246), d-b at (400, 249), d-c at (434, 258) and b-c at (434, 276)
  drawMini(332, 276)
  parts.push(`<polyline points="366,225 366,240 434,258 434,292" fill="none" stroke="${c31.red}" stroke-width="2" stroke-dasharray="7 5" stroke-linecap="round"/>`)
  parts.push(mech3BRing(332 + 68, 240, c31.red))
  parts.push(mech3BTxt(400, 200, '4 cuts — need the ringed point', 11, c31.red, 'middle', '700'))
  // mini FBD for rule 3: a body with two arrows pulling away
  parts.push(`<polygon points="600,236 660,216 722,236 700,266 622,266" fill="${c31.panel2}" stroke="${c31.ink}" stroke-width="2"/>`)
  parts.push(mech3BArrow(722, 236, 760, 222, c31.orange, 2.6))
  parts.push(mech3BArrow(700, 266, 724, 288, c31.orange, 2.6))
  parts.push(mech3BTxt(612, 200, 'kept body', 12, c31.ink, 'start', '700'))
  parts.push(mech3BTxt(760, 300, 'away', 12, c31.orange, 'middle', '700'))
  return mech3BSvg(800, H, o.aria, parts)
}

/* A note longer than 60 characters (60 × 12 × 0.62 = 446 px of the 520 px canvas) is
   split into two lines at its last "; " or " — " so that neither line clips the viewBox
   (P09h) — the 71-character overhang note of the Illustration was 528 px wide. */
const mech3BNoteLines = (s: string): string[] => {
  if (s.length <= 60) return [s]
  const cut = Math.max(s.lastIndexOf('; ', 60), s.lastIndexOf(' — ', 60))
  if (cut < 0) return [s]
  const sep = s[cut] === ';' ? 2 : 3
  return [s[cut] === ';' ? s.slice(0, cut + 1) : s.slice(0, cut), s.slice(cut + sep).trim()]
}

/* ------------------------------------------------------------------ */
/* SF-a — the left-body section free-body diagram (Pratt)              */
/* ------------------------------------------------------------------ */
const mech3BLeftBody = (o: { aria: string; rA: string; rAdown?: boolean; ef: string; bc: string; bf: string; note: string; loadLabel?: string }): string => {
  const parts: string[] = []
  const A: [number, number] = [120, 260]
  const B: [number, number] = [288, 260]
  const E: [number, number] = [288, 36]
  parts.push(mech3BLine(...A, ...E, c31.green, 3.4))
  parts.push(mech3BLine(...E, ...B, c31.green, 3.4))
  parts.push(mech3BLine(...A, ...B, c31.green, 3.4))
  // cut forces pulling away from the body
  parts.push(mech3BArrow(288, 36, 360, 36, c31.orange, 2.8))
  parts.push(mech3BTxt(374, 40, o.ef, 12.5, c31.orange, 'start', '700'))
  parts.push(mech3BArrow(288, 260, 360, 260, c31.orange, 2.8))
  parts.push(mech3BTxt(374, 264, o.bc, 12.5, c31.orange, 'start', '700'))
  parts.push(mech3BArrow(288, 260, 288 + 0.6 * 62, 260 - 0.8 * 62, c31.orange, 2.8))
  parts.push(mech3BTxt(360, 172, o.bf, 12.5, c31.orange, 'start', '700'))
  // reaction at A
  if (o.rAdown) {
    parts.push(mech3BArrow(120, 260, 120, 322, c31.red, 3))
    parts.push(mech3BTxt(134, 316, o.rA, 12.5, c31.red, 'start', '700'))
  } else {
    parts.push(mech3BArrow(120, 260, 120, 196, c31.amber, 3))
    parts.push(mech3BTxt(106, 212, o.rA, 12.5, c31.amber, 'end', '700'))
  }
  if (!o.rAdown) {
    parts.push(mech3BArrow(288, 260, 288, 310, c31.orange, 2.6))
    parts.push(mech3BTxt(302, 304, o.loadLabel ?? '600 N', 12.5, c31.orange, 'start'))
  }
  parts.push(mech3BNode(...A), mech3BNode(...B), mech3BNode(...E))
  parts.push(mech3BTxt(120, 284, 'A', 13, c31.ink, 'middle', '700'))
  parts.push(mech3BTxt(264, 230, 'B', 13, c31.ink, 'end', '700'))
  parts.push(mech3BTxt(288, 22, 'E', 13, c31.ink, 'middle', '700'))
  const note = mech3BNoteLines(o.note)
  note.forEach((s, i) => parts.push(mech3BTxt(260, 338 + i * 20, s, 12, c31.tealInk)))
  return mech3BSvg(520, 352 + (note.length - 1) * 20, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* SF-b — the moment-centre diagram: B kills BF + BC, F kills EF + BF  */
/* ------------------------------------------------------------------ */
const mech3BMoment = (o: { aria: string }): string => {
  const parts: string[] = []
  parts.push(...mech3BMembers(PRATT_C))
  parts.push(mech3BPin(...px3B('A')), mech3BRoller(...px3B('D')))
  parts.push(...mech3BJoints(LBL_RING))
  parts.push(...mech3BReactUp('A', '800 N', 'left'))
  parts.push(...mech3BLoadDown('B', '600 N'))
  parts.push(...mech3BLoadDown('C', '1200 N'))
  parts.push(...mech3BReactUp('D', '1000 N', 'right'))
  parts.push(mech3BRing(...px3B('B')), mech3BRing(...px3B('F')))
  /* the two captions are 402-417 px wide (0.62 em/char): side by side at x = 170 and
     560 they overlapped and the first clipped the left edge — stacked on their own rows,
     centred at x = 400, each sits >= 190 px inside the canvas and 22 px from its neighbour */
  parts.push(mech3BTxt(400, 384, 'ΣM about B: BF and BC pass through B — only EF survives', 12, c31.tealInk))
  parts.push(mech3BTxt(400, 406, 'ΣM about F: EF and BF pass through F — only BC survives', 12, c31.tealInk))
  parts.push(mech3BTxt(400, 428, 'ringed joints are the moment centres; the third force then comes from ΣFy', 12, c31.tealInk))
  return mech3BSvg(800, 442, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* SF-c — the four-member cut EF, BF, FC, CD and the concurrency at F  */
/* ------------------------------------------------------------------ */
const mech3BFourCut = (o: { aria: string }): string => {
  const parts: string[] = []
  parts.push(...mech3BMembers(PRATT_C))
  parts.push(mech3BPin(...px3B('A')), mech3BRoller(...px3B('D')))
  parts.push(...mech3BJoints(LBL_RING, new Set(['A', 'B', 'C', 'E'])))
  parts.push(...mech3BReactUp('A', '800 N', 'left'))
  parts.push(...mech3BLoadDown('B', '600 N'))
  parts.push(...mech3BLoadDown('C', '1200 N', 'right', 50))
  parts.push(...mech3BReactUp('D', '1000 N', 'right'))
  const pts = [[316, 30], [316, 60], [316, 150], [366, 170], [400, 176], [438, 240], [452, 330]]
  parts.push(`<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="none" stroke="${c31.tealInk}" stroke-width="2" stroke-dasharray="8 6" stroke-linecap="round"/>`)
  parts.push(mech3BTxt(316, 20, 'the section', 12.5, c31.tealInk, 'middle', '700'))
  parts.push(mech3BRing(...px3B('F')))
  parts.push(mech3BTxt(456, 120, 'EF, BF and FC all pass through F', 12, c31.red, 'start', '700'))
  parts.push(mech3BTxt(400, 384, 'the cut crosses four members — EF, BF, FC and CD — keeping the body A, B, C, E', 12, c31.tealInk))
  parts.push(mech3BTxt(400, 408, 'ΣM about F still gives CD; the remaining equations in EF, BF, FC are rank 2 (indeterminate)', 12, c31.tealInk))
  return mech3BSvg(800, 424, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* SF-d — the influence coefficients of EF for unit loads              */
/* ------------------------------------------------------------------ */
const mech3BInfluence = (o: { aria: string }): string => {
  const parts: string[] = []
  const y0 = 110
  parts.push(mech3BLine(48, y0, 486, y0, c31.ink, 2))
  parts.push(mech3BTxt(40, y0 + 4, '0', 12, c31.ink, 'end'))
  const stem = (x: number, v: number, top: string, val: string): void => {
    const len = (Math.abs(v) / 0.5) * 100
    parts.push(mech3BLine(x, y0, x, y0 + len, c31.orange, 5))
    parts.push(mech3BTxt(x, y0 - 10, top, 12.5, c31.ink, 'middle', '700'))
    parts.push(mech3BTxt(x, y0 + len + 18, val, 12.5, c31.orange, 'middle', '700'))
  }
  stem(130, -0.5, 'load at B', '−0.5')
  stem(260, -0.25, 'load at C', '−0.25')
  stem(390, -0.5, 'load at E', '−0.5')
  parts.push(mech3BTxt(260, 36, 'influence coefficients for member EF', 13.5, c31.ink, 'middle', '700'))
  parts.push(mech3BTxt(260, 60, 'EF force per newton of downward load (N/N)', 12, c31.tealInk))
  parts.push(mech3BTxt(260, 268, 'linear in the loads: F(EF) = −0.5 P(B) − 0.25 P(C) − 0.5 P(E)', 12.5, c31.tealInk))
  return mech3BSvg(520, 288, o.aria, parts)
}

/* ------------------------------------------------------------------ */
export const lessonMech302: Lesson = {
  id: 'mech-trusses-the-method-of-sections',
  number: '3.2',
  title: 'Trusses: the Method of Sections',
  concepts: [
    'method of sections',
    'section cut',
    'moment centre',
    'three-member rule',
    'compound truss',
    'influence coefficient',
    'hold-down reaction',
    'chord force',
  ],
  objectives: [
    'Cut a truss through at most three members and draw the kept part\u2019s free-body diagram with the cut forces in tension',
    'Choose the moment centre that eliminates two cut members at once and read the third directly',
    'Audit a section answer against the joint-by-joint census and against the other body',
    'Recognise when a four-member cut is saved by concurrency or parallelism — and when it is truly indeterminate',
    'Read a negative support reaction as a hold-down and explain the uplift it demands of the design',
    'Build influence coefficients for a chord member and use them to reconstruct a result or set a load limit',
  ],
  prerequisites: ['mech-trusses-the-method-of-joints'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'One cut instead of six joints' },
    {
      kind: 'para',
      text: 'Picture the nine-member bridge truss of Lesson 3.1 — four joints along the deck, two on the top chord, diagonals tying them together — carrying a 600 N load at the first interior floor joint and 1200 N at the second. The question every designer asks first is not about a joint. It is about the middle of the top chord: how hard does that member work? The method of joints answers it, but grudgingly. To reach the top-chord member by joints you must first solve the pin joint, then the loaded joint beside it, then the top-chord joint above that — three joints, six equations, three intermediate members you never wanted — before the wanted force appears in a ΣFx line. Multiply that by the dozen members a real truss carries and the joint method, honest as it is, becomes a march.',
    },
    {
      kind: 'para',
      text: 'The method of sections is the shortcut, and it is not a trick — it is the same equilibrium written once instead of six times. Slice the truss with an imaginary cut that passes through the member you want and no more than two others, throw away one of the two pieces, and write the three rigid-body equilibrium equations for the piece you keep. Three equations, three unknown cut forces: the wanted member is solved together with its two neighbours, directly, with nothing intermediate. For our bridge, the single question about the top chord costs one moment equation and produces $F_{EF} = -600$ N — compression, 600 N — before any other member has been touched.',
    },
    {
      kind: 'para',
      text: 'The two methods are partners, not rivals. Sections go straight to the member you care about; joints sweep the whole truss systematically. In practice an engineer solves the few members the design needs by sections, then — when the whole census is wanted — runs the joints and checks that the two routes agree. This lesson builds the method on the same Pratt bridge and the same overhang truss of the chapter plan, where every force comes out an integer, so that you can see the method working without arithmetic fog: the cut, the kept body, the moment centre that kills two unknowns at once, the receipts that prove the books balance, the four-member cut that fails and the reason it fails, and finally the design reading — influence coefficients — that turns one section into a load rating for the whole bridge.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The Pratt truss',
      text: 'The bridge of this lesson is a Pratt truss — verticals under the top chord, diagonals sloping down toward the centre — the form Thomas Willis Pratt and his father Caleb patented in 1844 in the United States. In iron and then in steel it became one of the most built railway trusses of the nineteenth century, because its diagonals are placed so that under gravity loads the longer diagonals work in tension and only the short verticals in compression — exactly the arrangement that a material like wrought iron, strong in tension and slender in compression, prefers. When the method of sections was formalised in the textbooks, the Pratt bridge was the canonical witness; it remains so today.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the method stated                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The method stated' },
    {
      kind: 'callout',
      tone: 'definition',
      text: 'The METHOD OF SECTIONS is said to analyse a truss if, instead of isolating a single joint, we imagine the whole truss cut into two parts by a section that passes through the members whose forces are wanted, keep one part as a rigid body in equilibrium, replace every cut member by the force it exerted on the kept part, and write the equations of equilibrium for that part. Thus, for a cut through the members $i$, $j$, $k$ with the kept part $\\mathcal{B}$: $\\sum M_P = 0$, $\\sum F_x = 0$, $\\sum F_y = 0$ on $\\mathcal{B}$ determine $F_i$, $F_j$, $F_k$.',
      title: 'Method of sections',
    },
    {
      kind: 'para',
      text: 'Three moves make up the method, and each has a law of its own. The first move is THE CUT: an imaginary curve, drawn anywhere across the truss, that must pass through the wanted member and should pass through no more than two others. The second move is THE KEPT BODY: one of the two pieces is kept — usually the one with fewer loads and simpler geometry — and drawn as a free-body diagram showing everything that still acts on it: its own applied loads, any support reactions that fall on it, and the forces of the cut members. The third move is THE EQUATIONS: the kept piece is a rigid body in equilibrium, so the three rigid-body equations hold for it exactly as they held for a whole structure in Lesson 2.1 — two force sums and one moment sum — and the moment sum may be taken about any point in the plane.',
    },
    {
      kind: 'para',
      text: 'The cut members appear on the free-body diagram as forces, and the sign convention is the one Lesson 3.1 used for joints: every cut member is drawn as TENSION, pulling the kept body toward the piece that was thrown away. The arrow therefore points away from the kept body along the member\u2019s axis, exactly as a member in tension pulls on a joint. A positive answer confirms the drawing — the member is in tension; a negative answer reverses the arrow — the member is in compression, pushing on the body. Nothing about the algebra changes; only the reading of the sign does. This convention is worth adopting without exception, because it makes the two methods of this chapter speak the same language: a force computed by sections carries the same sign as the same force computed by joints, and the two can be compared member by member without a translation table.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Section cut', def: 'An imaginary curve drawn across a truss, passing through the members whose forces are wanted; the cut members are the ones the curve crosses.' },
        { term: 'Kept body', def: 'One of the two pieces left by the section cut, isolated as a rigid body in equilibrium with its loads, its reactions and the cut-member forces.' },
        { term: 'Moment centre', def: 'The point about which moments are taken on the kept body. Chosen where two cut members intersect, it removes both from the moment equation and leaves the third cut force alone.' },
        { term: 'Three-member rule', def: 'A section should cut no more than three members whose forces are not already known: three equations of equilibrium, three unknowns. A four-member cut needs a concurrency or a parallelism to supply a fourth, independent equation.' },
        { term: 'Compound truss', def: 'A truss built from two or more simple trusses connected by extra members or a common joint; it is analysed by a section through the connecting members, after which each simple truss is solved on its own.' },
        { term: 'Influence coefficient', def: 'The force induced in one member by a unit load at one joint, all other loads absent; because the truss is linear, the member force under any set of loads is the sum of load times coefficient.' },
        { term: 'Hold-down reaction', def: 'A support reaction that comes out negative — pointing away from the structure — so that the support must pull as well as push; a pin or anchor must be designed for the uplift.' },
        { term: 'Chord force', def: 'The axial force in a top- or bottom-chord member of a truss; in a parallel-chord bridge truss it is the moment of the outer forces divided by the panel height.' },
      ],
    },
    {
      kind: 'para',
      text: 'Why three members, and not four? The answer is counting, and it is exact. A rigid body in the plane obeys three independent equations of equilibrium — $\\sum F_x = 0$, $\\sum F_y = 0$, $\\sum M_P = 0$ about any one point — and no fourth exists: a fourth moment equation about a different point is a combination of the first three, as Lesson 2.1 proved. If the cut passes through three members whose forces are unknown, the kept body carries three unknown forces and the three equations determine them. If the cut passes through four unknown members, there are four unknowns and still only three equations: one degree of indeterminacy remains, and the method, honestly applied, stops. Later sections show the two honest escapes — three of the four cut members meeting at one point, or all four running parallel — and the degeneracy that results when neither escape is available.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three is a limit, not a habit',
      text: 'The rule "cut at most three members" is often memorised as a procedure. It is a theorem about counting. Three equations, three unknowns; if a cut crosses four members, no choice of moment centre and no amount of algebra will produce a fourth independent equation from the kept body alone. When you find yourself with four unknowns on a free-body diagram, do not start eliminating — redraw the cut, or look for the concurrency the next section describes.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the moment-centre trick                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The moment-centre trick' },
    {
      kind: 'para',
      text: 'The whole economy of the method lives in one observation about the moment equation. The moment of a force about a point is its magnitude times the perpendicular distance from the point to its line of action; if the point lies ON the line of action, that distance is zero and the force drops out of the equation, however large it is. Two cut members whose lines of action cross at a point $P$ therefore both vanish from $\\sum M_P$ — the moment centre $P$ kills them simultaneously — and the moment equation, reduced to a single unknown, gives the third cut force directly. One equation, one division, the member solved.',
    },
    {
      kind: 'derivation',
      title: 'The moment-centre elimination',
      statement: 'A section cuts three members with forces $F_1$, $F_2$, $F_3$ acting on the kept body along lines $\\ell_1$, $\\ell_2$, $\\ell_3$. Show that if $P$ is the intersection of $\\ell_1$ and $\\ell_2$, the equation $\\sum M_P = 0$ contains $F_3$ alone, and give the value of $F_3$.',
      steps: [
        { label: 'Write the moment of a cut force about P', formula: 'M_P(F_i) = \\pm F_i \\, d_i, \\quad d_i = \\text{the perpendicular distance from } P \\text{ to } \\ell_i', explanation: 'The sign is set by the sense of the turning (counterclockwise positive); the magnitude is the force times the perpendicular distance from $P$ to its line of action.' },
        { label: 'Let P lie on two lines of action', formula: 'P \\in \\ell_1 \\cap \\ell_2 \\;\\Rightarrow\\; d_1 = d_2 = 0 \\;\\Rightarrow\\; M_P(F_1) = M_P(F_2) = 0', explanation: 'A force whose line of action passes through the moment centre has zero arm, so $F_1$ and $F_2$ contribute nothing to $\\sum M_P$, whatever their values.' },
        { label: 'Reduce the moment equation', formula: '\\sum M_P = M_P(\\text{loads, reactions on the body}) + M_P(F_3) = 0', explanation: 'Only the third cut force survives among the unknowns; everything else in the equation is known from the loads and the support reactions computed beforehand.' },
        { label: 'Solve for the third force', formula: 'F_3 = -\\,\\frac{\\sum M_P(\\text{knowns})}{\\pm d_3}', explanation: 'One division. The sign of the result is read with the tension-positive convention: positive is tension, negative compression.' },
      ],
      result: 'Thus the moment centre is chosen at the intersection of two cut members: $\\sum M_P = 0$ then contains the third cut force alone, $F_3 = -\\sum M_P(\\text{knowns})/(\\pm d_3)$, and the other two follow from a second moment centre or from the force sums.',
    },
    {
      kind: 'para',
      text: 'In a parallel-chord bridge truss the trick has a particularly clean shape, because the cut members meet in pairs at the joints. A section through one panel cuts the top chord, the diagonal and the bottom chord of that panel. The diagonal and the bottom chord meet at the bottom joint of the panel; the diagonal and the top chord meet at the top joint. Take moments about the bottom joint and the top chord is the lone survivor; take moments about the top joint and the bottom chord is the lone survivor. The diagonal, present in both equations, is eliminated twice — and then comes back through the vertical force sum, whose job is to catch it. The two arms are both the panel height, 4 m in our bridge, because the chords are horizontal and 4 m apart; so each chord force is simply "the moment of the outer forces, divided by 4".',
    },
    {
      kind: 'para',
      text: 'The other two equations are not wasted. Once the three cut forces are found, the unused equations become RECEIPTS: substitute the solved values into them and they must return zero. For the bridge, the horizontal force sum is spare after the two moments and the vertical sum have done the work — so it is the natural receipt, and so are the three equations of the OTHER body, the piece that was thrown away. A section solution that passes its receipts is not merely probably right; it is checked by three independent sums, and a slip in a sign or an arm cannot survive all of them. Throughout this lesson, every section is followed by its receipts, and the habit is worth copying into every problem you solve.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the Pratt bridge witness                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Pratt bridge witness' },
    {
      kind: 'para',
      text: 'The witness is the chapter\u2019s Pratt bridge, drawn true to scale in the first figure: a pin at $A = (0, 0)$, a roller at $D = (9, 0)$, floor joints $B = (3, 0)$ and $C = (6, 0)$, top-chord joints $E = (3, 4)$ and $F = (6, 4)$. The nine members are $AB$, $BC$, $CD$, $EF$, $AE$, $EB$, $BF$, $FC$, $FD$ — nine members and six joints, and $9 + 3 = 12 = 2 \\times 6$, so the truss is statically determinate and the census count of Lesson 3.1 is satisfied. Every member has an integer length: the chords are 3 m, the verticals $EB$ and $FC$ are 4 m, and the three diagonals $AE$, $BF$, $FD$ are 5 m (the 3-4-5 family). A 600 N load acts downward at $B$ and 1200 N at $C$. Before any cut is drawn the reactions must be known, because they act on the kept body and enter its equations.',
    },
    {
      kind: 'figure',
      caption: 'The Pratt bridge truss with its full census. Pin at A, roller at D, 600 N at B and 1200 N at C; the reactions are 800 N at A and 1000 N at D. Every member is coloured by its force — green for tension, red for compression — and the panel lists all nine forces as found by the method of joints: the three members of the first interior panel (EF 600 C, BF 250 C, BC 750 T) are the ones the section will find directly.',
      svg: mech3BCensusFig({ aria: 'A Pratt bridge truss with joints A, B, C, D along the bottom and E, F along the top, supports at A and D, downward loads of 600 newtons at B and 1200 newtons at C, upward reactions of 800 newtons at A and 1000 newtons at D, every member coloured green for tension or red for compression, and a census panel listing the nine member forces.' }),
    },
    {
      kind: 'example',
      title: 'The Pratt bridge carries 600 N at B and 1200 N at C, with a pin at A and a roller at D. Find the reactions, then find the forces in EF, BF and BC by a single section through the first interior panel, keeping the left part.',
      steps: [
        'Sol. Reactions first, from the whole truss: $\\sum M_A = 0$ gives $9 R_D = 600 \\times 3 + 1200 \\times 6 = 1800 + 7200 = 9000$, so $R_D = 1000$ N upward.',
        'Now, $\\sum F_y = 0$: $R_A + 1000 = 1800$, so $R_A = 800$ N upward; and $\\sum F_x = 0$ gives $R_{Ax} = 0$ — all loads are vertical.',
        'Cut through EF, BF and BC and keep the left body A, B, E. On it act $R_A = 800$ N up at A, the 600 N load at B, and the three cut forces drawn in tension: $F_{EF}$ horizontal along the top chord, $F_{BC}$ horizontal along the floor, $F_{BF}$ along the diagonal whose direction cosines are $(3/5, 4/5)$.',
        'Take moments about B, where BF and BC both pass: only EF survives, with arm 4 m — $\\sum M_B = 0$: $-3 \\times 800 - 4 F_{EF} = 0$, hence $F_{EF} = -2400/4 = -600$ N.',
        'Take moments about F, where EF and BF both pass: only BC survives, again with arm 4 m — $\\sum M_F = 0$: $-6 \\times 800 + 3 \\times 600 + 4 F_{BC} = 0$, so $-4800 + 1800 + 4 F_{BC} = 0$ and $F_{BC} = +750$ N.',
        'Now, the vertical sum catches the diagonal: $\\sum F_y = 0$ on the left body: $800 - 600 + F_{BF} \\cdot (4/5) = 0$, so $F_{BF} = -200 \\times 5/4 = -250$ N.',
        'Check the receipts: $\\sum F_x$ on the left body gives $-600 + 750 + (-250)(3/5) = -600 + 750 - 150 = 0$; on the right body $\\sum F_x$ gives $600 + 150 - 750 = 0$ and $\\sum F_y$ gives $1000 - 1200 + 200 = 0$.',
        'Hence $F_{EF} = -600$ N (compression), $F_{BC} = +750$ N (tension), $F_{BF} = -250$ N (compression) — three equations, three integers, six receipts all zero.',
      ],
      answer: '$R_D = 1000$ N, $R_A = 800$ N; $F_{EF} = -600$ N (C), $F_{BC} = +750$ N (T), $F_{BF} = -250$ N (C)',
      figures: [
        {
          caption: 'The left body A, B, E of the section through EF, BF and BC — a free-body diagram. The reaction 800 N and the 600 N load act on it; the three cut members are replaced by forces pulling away from the body (tension positive), and the solved values are written beside them.',
          svg: mech3BLeftBody({ aria: 'A free-body diagram of the left part A, B, E of the Pratt truss: an upward reaction of 800 newtons at A, a downward load of 600 newtons at B, and three cut forces pulling away from the body — EF with 600 newtons compression, BC with 750 newtons tension, BF with 250 newtons compression.', rA: 'R_A = 800 N', ef: 'EF force → 600 C', bc: 'BC force → 750 T', bf: 'BF force → 250 C', note: 'kept body A, B, E — cut members replaced by tension-away forces' }),
        },
      ],
    },
    {
      kind: 'figure',
      caption: 'The section that answers the top-chord question. The dashed line crosses exactly three members — EF, BF and BC — and the left body A, B, E is kept (its joints tinted). The orange arrows are the cut members replaced by forces pulling away from the kept body; the ringed joints B and F are the moment centres. Taking moments about B removes BF and BC and leaves EF alone; taking them about F removes EF and BF and leaves BC alone.',
      svg: mech3BSectionFig({ aria: 'The Pratt truss with a vertical dashed section line crossing the members EF, BF and BC; orange arrows along those members pointing away from the kept left body; ringed moment-centre markers at joints B and F; loads of 600 and 1200 newtons and reactions of 800 and 1000 newtons.' }),
    },
    {
      kind: 'figure',
      caption: 'The moment arms. EF lies 4 m above B, so its moment about B is 4 times its force — and the moment of the outer forces about B is $3 \\times 800 = 2400$ N·m. BC lies 4 m below F, so its moment about F is 4 times its force — and the moment of the outer forces about F is $6 \\times 800 - 3 \\times 600 = 3000$ N·m. The two chord forces are those moments divided by the panel height: $-2400/4 = -600$ N and $3000/4 = +750$ N.',
      svg: mech3BArmsFig({ aria: 'The Pratt truss with dimension lines showing that member EF lies 4 metres above joint B and member BC lies 4 metres below joint F; the two members are highlighted, and the moments 2400 and 3000 newton metres about B and F are written below.' }),
    },
    {
      kind: 'para',
      text: 'Read the three equations again as mechanics rather than algebra. The top-chord equation $\\sum M_B = 0$ says: the left reaction, 800 N, pushes up 3 m to the left of B and so turns the body clockwise with moment 2400 N·m; the only cut force with an arm about B is the top chord, 4 m above it, and to balance the turning it must PUSH on the body from the right — that is compression, $F_{EF} = -600$ N. The bottom-chord equation $\\sum M_F = 0$ says: about F the left reaction turns clockwise with 4800 N·m and the load at B turns the other way with 1800 N·m; the net 3000 N·m clockwise must be met by the bottom chord 4 m below F pulling the body to the right — tension, $F_{BC} = +750$ N. The vertical sum then says: of the 200 N by which the reaction exceeds the load at B, the diagonal must carry the rest, and a downward component of 200 N along a direction whose cosine is $4/5$ means a force of 250 N pointing the opposite way to the assumed tension — compression. Every sign has a mechanical reason before it has an algebraic one.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The chord force is a bending moment divided by a depth',
      text: 'Notice what the two chord equations really compute. The moment of the OUTER forces (reactions and loads on the kept side) about a panel joint is exactly the bending moment a beam of the same span would feel at that joint; the chord force is that moment divided by the distance between the chords. Here $M_B = 2400$ N·m and $M_F = 3000$ N·m over a depth of 4 m give chord forces of 600 N and 750 N. A deeper truss carries the same loads in smaller chord forces — the first law of bridge proportion, read straight off a section.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the census by joints — the honest audit                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The census by joints: the honest audit' },
    {
      kind: 'para',
      text: 'A section gives three members; a design usually wants all nine. The method of joints supplies the rest, and — more importantly — it supplies an INDEPENDENT audit of the section. Solve the bridge joint by joint, in the order Lesson 3.1 prescribes (start where no more than two unknowns meet: the pin $A$), and every force arrives as an integer. Joint $A$: $\\sum F_y$ gives $F_{AE} \\cdot 4/5 + 800 = 0$, so $F_{AE} = -1000$ N, and $\\sum F_x$ gives $F_{AB} = -F_{AE} \\cdot 3/5 = +600$ N. Joint $E$: $F_{EB} = -F_{AE} \\cdot 4/5 = +800$ N and $F_{EF} = F_{AE} \\cdot 3/5 = -600$ N — the section\u2019s top-chord value, reached by a different road. Joint $B$: $F_{BF} \\cdot 4/5 = 600 - 800 = -200$, so $F_{BF} = -250$ N, and $F_{BC} = 600 + 250 \\cdot 3/5 = +750$ N — the section\u2019s diagonal and bottom chord. Joint $D$ then gives $F_{FD} = -1000 \\cdot 5/4 = -1250$ N and $F_{CD} = +750$ N; joint $C$ closes with $F_{FC} = +1200$ N.',
    },
    {
      kind: 'table',
      caption: 'The Pratt bridge census by joints, with the section\u2019s three values for comparison — the audit passes member for member.',
      head: ['Member', 'Length', 'Force by joints', 'Force by the section', 'Verdict'],
      rows: [
        ['AB', '3 m', '$+600$ N (T)', '—', 'joints only'],
        ['BC', '3 m', '$+750$ N (T)', '$+750$ N (T)', 'agree'],
        ['CD', '3 m', '$+750$ N (T)', '—', 'joints only'],
        ['EF', '3 m', '$-600$ N (C)', '$-600$ N (C)', 'agree'],
        ['AE', '5 m', '$-1000$ N (C)', '—', 'joints only'],
        ['EB', '4 m', '$+800$ N (T)', '—', 'joints only'],
        ['BF', '5 m', '$-250$ N (C)', '$-250$ N (C)', 'agree'],
        ['FC', '4 m', '$+1200$ N (T)', '—', 'joints only'],
        ['FD', '5 m', '$-1250$ N (C)', '—', 'joints only'],
      ],
    },
    {
      kind: 'para',
      text: 'The agreement is not a coincidence to be admired; it is a check to be demanded. The two methods share only the reactions — the section never uses the joint values, and the joints never use the section values — so a member that comes out the same by both routes has survived two independent derivations. Notice also how the census reads as a pattern: the top chord is in compression everywhere, the bottom chord in tension everywhere, the end post $AE$ in heavy compression, the verticals in tension growing toward the centre, and the diagonal $BF$ in light compression. That is the signature of a Pratt truss under gravity — the pattern the historical note promised — and it is visible only when the whole census is in front of you, which is why the design office runs both methods even when only one member was asked for.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the witnesses keep coming out whole',
      text: 'Every force in this lesson is an integer because the geometry was chosen that way: the chords are 3 m, the panel height 4 m, the diagonals 5 m — so every direction cosine is a fraction with a small denominator ($3/5$, $4/5$) and every moment arm is a whole number of metres. Real trusses are rarely so obliging, but the method is identical; the arithmetic just carries more decimals. When you write your own problems, choose the 3-4-5 family first and verify the method on whole numbers before trusting it on messy ones.',
    },
    /* -------------------------------------------------------------- */
    /* 6. the overhang truss — the hold-down reaction                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The overhang truss: the hold-down reaction' },
    {
      kind: 'para',
      text: 'Change two things and the lesson turns honest. Keep the same six joints and nine members, move the roller from $D$ to $C = (6, 0)$, and hang the 1800 N load at $D = (9, 0)$ — now the tip of a 3 m overhang beyond the roller. The truss is still determinate ($9 + 3 = 12 = 2 \\times 6$), the method of sections is unchanged, and yet one number comes out that a beginner is sure is a mistake: the pin reaction is NEGATIVE. Take moments about $A$ for the whole truss: $\\sum M_A = 0$ gives $6 R_C = 1800 \\times 9 = 16200$, so $R_C = 2700$ N upward — one and a half times the load, because the roller sits only two-thirds of the way out. Then $\\sum F_y = 0$ demands $R_A + 2700 = 1800$, and the only solution is $R_A = -900$ N. The pin does not push up on the truss; it pulls DOWN with 900 N.',
    },
    {
      kind: 'figure',
      caption: 'The overhang truss: the same nine members with the roller moved to C and 1800 N hung at the overhang D. The roller carries 2700 N upward; the pin at A carries −900 N — it must pull DOWN on the truss (the red arrow), the hold-down reaction. The census panel lists all nine forces: compared with the Pratt, the two chords have swapped roles — the top chord EF is now in tension and the bottom chord in compression.',
      svg: mech3BOverhangFig({ aria: 'The overhang truss: pin at A, roller at C, a downward load of 1800 newtons at the overhanging joint D; the roller reaction is 2700 newtons upward and the pin reaction is 900 newtons downward, marked as a hold-down; members coloured green for tension or red for compression with a census panel of the nine forces.' }),
    },
    {
      kind: 'example',
      title: 'The overhang truss (roller at C, pin at A) carries 1800 N at D. Find the reactions, then the forces in EF, BF and BC by the same section as before, keeping the left part, and verify every receipt.',
      steps: [
        'Sol. Reactions for the whole truss: $\\sum M_A = 0$ gives $6 R_C = 1800 \\times 9$, so $R_C = 2700$ N upward; then $\\sum F_y = 0$ gives $R_A = 1800 - 2700 = -900$ N — the pin pulls DOWN, the hold-down reaction.',
        'Cut through EF, BF and BC and keep the left body A, B, E. Nothing else acts on it: the load at D is on the far side of the cut, so the only knowns are $R_A = -900$ N (downward) and the three cut forces drawn in tension.',
        'Take moments about B: $-3 \\times (-900) - 4 F_{EF} = 0$, so $2700 - 4 F_{EF} = 0$ and $F_{EF} = +675$ N — the top chord is now in TENSION.',
        'Take moments about F: $-6 \\times (-900) + 4 F_{BC} = 0$, so $5400 + 4 F_{BC} = 0$ and $F_{BC} = -1350$ N — the bottom chord is in COMPRESSION.',
        'Now, the vertical sum: $\\sum F_y = 0$: $-900 + F_{BF} \\cdot (4/5) = 0$, so $F_{BF} = +1125$ N — the diagonal is in tension, four and a half times the Pratt value.',
        'Check the receipts: $\\sum F_x$ on the left body gives $675 - 1350 + 1125 \\times 3/5 = 675 - 1350 + 675 = 0$; the two moment equations already returned $2700 - 4 \\times 675 = 0$ and $4 \\times (-1350) + 5400 = 0$; the vertical sum returned $-900 + 0.8 \\times 1125 = 0$.',
        'Hence $F_{EF} = +675$ N (T), $F_{BC} = -1350$ N (C), $F_{BF} = +1125$ N (T), under a pin that pulls down with 900 N — the chords have swapped signs because the overhang bends the truss the other way.',
      ],
      answer: '$R_C = 2700$ N, $R_A = -900$ N (hold-down); $F_{EF} = +675$ N (T), $F_{BC} = -1350$ N (C), $F_{BF} = +1125$ N (T)',
      figures: [
        {
          caption: 'The overhang section as a free-body diagram: the kept left body A, B, E with the pin pulling DOWN (−900 N), no loads of its own, and the three cut members replaced by tension-away forces — solved as 675 N tension in EF, 1350 N compression in BC and 1125 N tension in BF.',
          svg: mech3BLeftBody({ aria: 'A free-body diagram of the left part A, B, E of the overhang truss: the pin reaction at A points downward with 900 newtons, the hold-down; three cut forces pull away from the body — EF with 675 newtons tension, BC with 1350 newtons compression, BF with 1125 newtons tension.', rA: 'R_A = −900 N (pulls down)', rAdown: true, ef: 'EF force → 675 T', bc: 'BC force → 1350 C', bf: 'BF force → 1125 T', note: 'overhang left body — the pin pulls down; cut forces 675 T, 1350 C, 1125 T' }),
        },
      ],
    },
    {
      kind: 'para',
      text: 'The full census by joints confirms the swap and the whole pattern: $AB$ 675 C, $BC$ 1350 C, $CD$ 1350 C, $EF$ 675 T, $AE$ 1125 T, $EB$ 900 C, $BF$ 1125 T, $FC$ 2700 C, $FD$ 2250 T. Every chord has changed sign relative to the Pratt bridge, the end post $AE$ has gone from 1000 N compression to 1125 N tension, and the roller vertical $FC$ carries the whole 2700 N reaction in compression. The mechanics is plain: the overhang loads the truss like a cantilever beyond the roller, so the truss sags between A and C — top chord stretched, bottom chord squeezed — exactly the opposite of the sagging span between the two supports of the Pratt bridge.',
    },
    {
      kind: 'table',
      caption: 'The overhang census by joints (roller at C, 1800 N at D) — the section\u2019s three values agree member for member.',
      head: ['Member', 'Length', 'Force by joints', 'Force by the section', 'Verdict'],
      rows: [
        ['AB', '3 m', '$-675$ N (C)', '—', 'joints only'],
        ['BC', '3 m', '$-1350$ N (C)', '$-1350$ N (C)', 'agree'],
        ['CD', '3 m', '$-1350$ N (C)', '—', 'joints only'],
        ['EF', '3 m', '$+675$ N (T)', '$+675$ N (T)', 'agree'],
        ['AE', '5 m', '$+1125$ N (T)', '—', 'joints only'],
        ['EB', '4 m', '$-900$ N (C)', '—', 'joints only'],
        ['BF', '5 m', '$+1125$ N (T)', '$+1125$ N (T)', 'agree'],
        ['FC', '4 m', '$-2700$ N (C)', '—', 'joints only'],
        ['FD', '5 m', '$+2250$ N (T)', '—', 'joints only'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'A negative reaction is a message about the support, not about the algebra',
      text: 'When a reaction comes out negative, the structure is telling you that the support must act in the opposite sense to the one you assumed. A roller can only push; a pin held down by bolts or weight can pull. The overhang truss therefore cannot stand on a roller at A — it needs an anchor there, designed for an UPLIFT of 900 N. Real structures fail exactly here: a nominally "resting" connection that was never checked for the downward pull of an overhang, a wind uplift, or an unbalanced load. The honest reading of $R_A = -900$ N is not "minus 900 N upward" but "900 N downward — design for it".',
    },
    {
      kind: 'para',
      text: 'There is a second lesson hiding in the receipts. The three cut forces of the overhang section depend only on what lies on the kept side of the cut: $R_A$ and the loads between $A$ and the cut. Loads beyond the cut — the 1800 N at D, or any load added at C or D — change $R_C$ and the right-hand members, but they reach the left body only through $R_A$, and $R_A$ is fixed by the whole-truss moment equation. The Exercises return to this point: a load added on the far side of the cut leaves all three cut forces untouched. That is the section method\u2019s version of Saint-Venant\u2019s idea — what a cut "sees" is only what is on its own side — and it is the reason sections are the natural tool for influence studies, the last topic of this lesson.',
    },
    /* -------------------------------------------------------------- */
    /* 7. compound trusses and the valid cut                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Compound trusses and the valid cut' },
    {
      kind: 'para',
      text: 'Not every truss is a simple truss — one triangle extended two members at a time. A COMPOUND TRUSS is built from two or more simple trusses joined by extra members or by a shared joint: a roof truss made of two halves bolted at the ridge and tied by a collar, a bridge made of two Pratt halves connected by a span-length panel. The joint count still decides determinacy — adding a joint with two members keeps $m + 3 = 2j$, so a compound truss built that way is determinate — but the method of joints can stall: no starting joint with only two unknowns may exist, because the connecting members sit between the halves where three or four members meet. The remedy is a section through the CONNECTING members. Once the connectors are known, each half is a simple truss with known boundary forces, and joints finish the job. The rule is the same as before — cut through no more than three unknown members — only now the three are the connectors, and the kept body is one whole half.',
    },
    {
      kind: 'figure',
      caption: 'The three rules of a valid cut, with miniatures. Left: a section crossing three members is the daily case — three equations, three unknowns. Centre: a section crossing four members is saved only when three of them meet at one point (the ringed joint) or run parallel, so that a moment or force equation supplies the missing information. Right: every cut member is drawn pulling AWAY from the kept body; a negative result means the member is in compression.',
      svg: mech3BRulesFig({ aria: 'A three-panel rules diagram: rule one, cut at most three members, with a miniature truss and a dashed line crossing three members; rule two, four cut members need a concurrency or a parallelism, with a dashed line crossing four members and a ringed point where three meet; rule three, cut forces are drawn pulling away from the kept body, with a small body and two arrows pointing outward.' }),
    },
    {
      kind: 'derivation',
      title: 'Why three members is the limit — and how four can be rescued',
      statement: 'A kept body carries $n$ cut members with unknown forces $F_1, \\dots, F_n$ along lines $\\ell_1, \\dots, \\ell_n$. Show that the equilibrium equations determine the forces when $n \\le 3$, that they cannot when $n = 4$ in general, and that they can when three of the four lines are concurrent or all four are parallel.',
      steps: [
        { label: 'Count the independent equations', formula: '\\sum F_x = 0, \\quad \\sum F_y = 0, \\quad \\sum M_P = 0 \\qquad (3 \\text{ equations, any } P)', explanation: 'A rigid body in the plane has exactly three independent equilibrium equations; a moment equation about a second point is a combination of these three (Lesson 2.1), so it adds information only if the first three have not been used.' },
        { label: 'Write them as a linear system', formula: '\\sum_i F_i \\cos\\theta_i = L_x, \\quad \\sum_i F_i \\sin\\theta_i = L_y, \\quad \\sum_i F_i \\, d_i(P) = M_P', explanation: 'Each equation is linear in the unknown forces with known coefficients: direction cosines for the force sums, perpendicular distances to $P$ for the moment sum; the right-hand sides come from the known loads and reactions.' },
        { label: 'Case n = 3', formula: '\\det \\begin{pmatrix} \\cos\\theta_1 & \\cos\\theta_2 & \\cos\\theta_3 \\\\ \\sin\\theta_1 & \\sin\\theta_2 & \\sin\\theta_3 \\\\ d_1 & d_2 & d_3 \\end{pmatrix} \\ne 0 \\;\\Rightarrow\\; \\text{unique solution}', explanation: 'For three non-concurrent, non-parallel cut members the determinant is nonzero and the three equations give a unique solution — the moment-centre trick is just a convenient way of solving this system.' },
        { label: 'Case n = 4', formula: '3 \\text{ equations} < 4 \\text{ unknowns} \\;\\Rightarrow\\; \\text{rank} \\le 3: \\text{a one-parameter family of solutions}', explanation: 'No choice of moment centre changes the count; the kept body alone cannot distinguish the members. Either redraw the cut through three members, or find a geometric condition that hands over an extra equation.' },
        { label: 'Rescue by concurrency', formula: '\\ell_1, \\ell_2, \\ell_3 \\ni P: \\; \\sum M_P = F_4 d_4 \\;\\Rightarrow\\; F_4 \\text{ known}; \\; \\ell_1 \\| \\ell_2 \\| \\ell_3 \\| \\ell_4: \\; \\sum F_{\\perp} = L_\\perp', explanation: 'If three cut members pass through one point, moments about it give the fourth directly — but only the fourth; the other three still need more information. If all four are parallel, the force sum perpendicular to them involves none of them and is a check, while a moment equation about a point on one line leaves three unknowns — again a partial rescue.' },
      ],
      result: 'Thus a section is determinate when it cuts at most three unknown members; a four-member cut is indeterminate for the kept body unless three cut members are concurrent (moments about their meeting point give the fourth alone) or all four are parallel — and even then the rescue is partial, delivering one member, not the whole set.',
    },
    {
      kind: 'para',
      text: 'The bridge shows the failure and the partial rescue concretely. Draw a section that sweeps through the second panel as well as the first — crossing EF, BF, FC and the far bottom chord CD, and keeping the body A, B, C, E. Four unknowns. Three of them — EF, BF and FC — pass through the joint F, so $\\sum M_F$ is still a clean equation: $-6 \\times 800 + 3 \\times 600 + 0 + 4 F_{CD} = 0$, giving $F_{CD} = +750$ N. That is the rescue at work. But the other three equations are now short: $\\sum M_B$ reads $-4 F_{EF} + 3 F_{FC} = 6000$, $\\sum F_x$ reads $F_{EF} + \\tfrac{3}{5} F_{BF} + 750 = 0$ and $\\sum F_y$ reads $\\tfrac{4}{5} F_{BF} + F_{FC} = 1000$ — and the first is exactly the combination $\\sum M_F - 4\\sum F_x + 3\\sum F_y$ of the other three — the $F_{CD}$ and $F_{BF}$ terms cancel and the right-hand side is $3000 - 0 + 3000 = 6000$, the identity $6000 = 6000$. Three independent equations for four unknowns; a one-parameter family of "solutions" satisfies them all, and only the joints can decide which one is real.',
    },
    {
      kind: 'example',
      title: 'A section of the Pratt bridge crosses EF, BF, FC and CD, keeping the body A, B, C, E. Show that ΣM_F still determines CD, and that the remaining equations are dependent — so the cut is indeterminate.',
      steps: [
        'Sol. The kept body carries $R_A = 800$ N, the loads 600 N at B and 1200 N at C, and four unknown cut forces $F_{EF}$, $F_{BF}$, $F_{FC}$, $F_{CD}$.',
        'EF, BF and FC all pass through F, so $\\sum M_F = 0$ contains only CD: $-6 \\times 800 + 3 \\times 600 + 0 \\times 1200 + 4 F_{CD} = 0$, hence $F_{CD} = 3000/4 = +750$ N — the rescue.',
        'Now, write the other three equations: $\\sum M_B$: $-2400 - 3600 - 4 F_{EF} + 3 F_{FC} = 0$, i.e. $-4 F_{EF} + 3 F_{FC} = 6000$; $\\sum F_x$: $F_{EF} + \\tfrac{3}{5} F_{BF} + F_{CD} = 0$; $\\sum F_y$: $800 - 600 - 1200 + \\tfrac{4}{5} F_{BF} + F_{FC} = 0$.',
        'Eliminate $F_{BF}$ between the force sums: $F_{EF} = -750 - \\tfrac{3}{5} F_{BF}$ and $F_{FC} = 1000 - \\tfrac{4}{5} F_{BF}$; substitute into the moment equation: $3000 + \\tfrac{12}{5} F_{BF} + 3000 - \\tfrac{12}{5} F_{BF} = 6000$ — an identity, $6000 = 6000$.',
        'So, the three equations in $F_{EF}$, $F_{BF}$, $F_{FC}$ have rank 2: any value of $F_{BF}$ yields a "solution", and only the joint census ($F_{BF} = -250$ N, $F_{EF} = -600$ N, $F_{FC} = +1200$ N) selects the true one.',
        'Hence the four-member cut determines CD alone; the concurrency rescued one member, not the section. Redraw through three members, or use the joints.',
      ],
      answer: '$F_{CD} = +750$ N from $\\sum M_F$; the remaining equations collapse to the identity $6000 = 6000$ (rank 3 for 4 unknowns) — indeterminate without the joints',
      figures: [
        {
          caption: 'The four-member cut: the dashed section sweeps through EF, BF, FC and CD, keeping the body A, B, C, E. EF, BF and FC all pass through the ringed joint F, so moments about F give CD alone; the remaining equations are dependent.',
          svg: mech3BFourCut({ aria: 'The Pratt truss with a curved dashed section crossing four members EF, BF, FC and CD and keeping the tinted body A, B, C, E; a ringed marker at joint F where three of the cut members meet; the caption notes that the remaining equations are rank 2.' }),
        },
      ],
    },
    {
      kind: 'para',
      text: 'The left end of the bridge shows a second kind of degeneracy, quieter and more instructive. Cut through the end panel — $AE$, $EB$, $BF$ and $BC$ — and keep the body A, B: four unknowns again. Moments about B kill $EB$, $BF$ and $BC$ (all three pass through it) and leave $AE$ alone: $-\\tfrac{12}{5} F_{AE} = 2400$, so $F_{AE} = -1000$ N. Moments about E kill $AE$ and $EB$ and leave $\\tfrac{12}{5} F_{BF} + 4 F_{BC} = 2400$; the horizontal sum, once $F_{AE}$ is known, says $\\tfrac{3}{5} F_{BF} + F_{BC} = 600$ — which is the moment equation divided by 4. The identity $2400 = 2400$ is the dependency made visible: rank 3 for four unknowns, one member rescued, the rest handed back to the joints. And notice what the rescued equation was: moments about B on the body A, B is precisely the joint-A equation. A section through the end of a panel is a joint in disguise — the degeneracy is not a failure of the method but the method collapsing gracefully into its sibling.',
    },
    /* -------------------------------------------------------------- */
    /* 8. influence coefficients — the design reading                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Influence coefficients: the design reading' },
    {
      kind: 'para',
      text: 'The section through EF produces one number for one set of loads. A designer wants more: how does the top chord respond to a load placed ANYWHERE on the bridge, and where is the worst place? The answer falls out of the section by linearity. Solve the same cut for a UNIT load at one joint, with every other load absent; the resulting force in EF is the INFLUENCE COEFFICIENT of EF for that joint — the force per newton of load placed there. Because the truss is linear, the force under any combination of loads is the sum of each load times its coefficient, and the design question becomes a table lookup. The coefficient is computed exactly like the witness: unit reactions from the whole-truss moment equation, then the same $\\sum M_B$ on the same kept body.',
    },
    {
      kind: 'example',
      title: 'Find the influence coefficients of member EF of the Pratt bridge for unit downward loads at B, at C and at E; then reconstruct F_EF for the witness loads 600 N at B and 1200 N at C.',
      steps: [
        'Sol. Unit load at B: the whole-truss moment equation gives $R_A = 2/3$ and $R_D = 1/3$; on the left body $\\sum M_B = 0$ reads $-3 \\times \\tfrac{2}{3} - 4 F_{EF} = 0$, so the coefficient is $F_{EF}/P_B = -\\tfrac{2}{4} = -0.5$.',
        'Unit load at C: $R_A = 1/3$, and the load is on the far side of the cut; $\\sum M_B = 0$ reads $-3 \\times \\tfrac{1}{3} - 4 F_{EF} = 0$, so the coefficient is $-\\tfrac{1}{4} = -0.25$.',
        'Unit load at E: E sits directly above B, so its moment about A is $1 \\times 3$ — the same as a load at B — and $R_A = 2/3$ again; its arm about B is zero, so $\\sum M_B = 0$ reads $-3 \\times \\tfrac{2}{3} - 4 F_{EF} = 0$ and the coefficient is $-0.5$, identical to B.',
        'Now, reconstruct the witness by linearity: $F_{EF} = 600 \\times (-0.5) + 1200 \\times (-0.25) = -300 - 300 = -600$ N — exactly the section\u2019s answer.',
        'Check with a third load: adding 600 N at E contributes $600 \\times (-0.5) = -300$ N, so the top chord would carry $-900$ N — the Exercises confirm this by solving the loaded truss outright.',
        'Hence the coefficient table for EF is $-0.5$ at B, $-0.25$ at C, $-0.5$ at E per newton, and the witness reconstruction returns $-600$ N.',
      ],
      answer: 'coefficients $-0.5$ (B), $-0.25$ (C), $-0.5$ (E) per newton; reconstruction $600(-0.5) + 1200(-0.25) = -600$ N = the witness',
      figures: [
        {
          caption: 'The influence coefficients of member EF for a unit downward load: −0.5 per newton at B, −0.25 at C and −0.5 at E (E lies directly above B, so it behaves like a load at B). The member force under any loads is the sum of load times coefficient.',
          svg: mech3BInfluence({ aria: 'A bar diagram of the influence coefficients of member EF: stems of length proportional to the coefficients minus 0.5 for a load at B, minus 0.25 for a load at C and minus 0.5 for a load at E, with a note that the force is linear in the loads.' }),
        },
      ],
    },
    {
      kind: 'para',
      text: 'Two readings of the table deserve emphasis. First, the coefficients are negative everywhere: a downward load at any of the three joints puts the top chord in compression, and the worst single position is the joint directly under the member\u2019s own panel — B or its twin E — with $-0.5$ per newton, twice the effect of the far joint C. Second, the table is a DESIGN tool, not just a summary: if the top chord is rated at 1200 N, the limit on equal loads $P$ at B and C follows from $|F_{EF}| = 0.75P \\le 1200$, so $P_{\\max} = 1600$ N — one line of algebra, no new truss analysis. The coefficient for E also carries a caution about geometry: it equals B\u2019s coefficient only because E is directly above B. On the overhang truss, where the reactions differ ($R_A = 1/2$ for a unit load at E), the same joint gives $-3 \\times \\tfrac{1}{2} / 4 = -0.375$ — coefficients belong to a truss AND its supports, never to a joint name alone.',
    },
    {
      kind: 'formula',
      name: 'The three section equations (left body of a parallel-chord cut)',
      latex: '\\sum M_B = -3R_A - 4F_{EF} = 0, \\quad \\sum M_F = -6R_A + 3P_B + 4F_{BC} = 0, \\quad \\sum F_y = R_A - P_B + \\tfrac{4}{5}F_{BF} = 0',
      note: 'Moment centres at the two joints of the cut panel; each chord force is the outer moment divided by the panel height 4 m, and the diagonal comes from the vertical sum.',
    },
    {
      kind: 'formula',
      name: 'The moment-centre rule',
      latex: 'F_3 = -\\,\\frac{\\sum M_P(\\text{loads and reactions on the kept body})}{\\pm d_3}, \\qquad P = \\ell_1 \\cap \\ell_2',
      note: 'Take moments where two cut members meet: both vanish, and the third cut force is the outer moment divided by its arm (sign by the tension-positive convention).',
    },
    {
      kind: 'formula',
      name: 'The three-member rule',
      latex: 'n_{\\text{cut}} \\le 3 \\;\\Rightarrow\\; \\text{determinate}; \\qquad n_{\\text{cut}} = 4 \\;\\Rightarrow\\; \\text{indeterminate unless three are concurrent or all parallel}',
      note: 'Three independent equilibrium equations exist for a rigid body in the plane; a fourth cut member needs a geometric rescue, and the rescue delivers only one member.',
    },
    {
      kind: 'formula',
      name: 'The influence coefficient',
      latex: 'F_{EF} = \\sum_k c_k \\, P_k, \\qquad c_B = -\\tfrac{1}{2}, \\; c_C = -\\tfrac{1}{4}, \\; c_E = -\\tfrac{1}{2} \\;\\; (\\text{N per N})',
      note: 'Each coefficient is the member force under a unit load at that joint, found by the same section with the unit reactions; the member force is linear in the loads.',
    },
    /* -------------------------------------------------------------- */
    /* 9. the witness census                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The witness census' },
    {
      kind: 'para',
      text: 'Every number this lesson has printed, in one place, so that the receipts can be audited at a glance. The Pratt bridge section: reactions 800 N and 1000 N; EF −600 N, BC +750 N, BF −250 N; receipts $-600 + 750 - 150 = 0$, $600 + 150 - 750 = 0$, $1000 - 1200 + 200 = 0$. The overhang section: reactions −900 N and 2700 N; EF +675 N, BC −1350 N, BF +1125 N; receipts $2700 - 4 \\times 675 = 0$, $4 \\times (-1350) + 5400 = 0$, $-900 + 0.8 \\times 1125 = 0$, $675 - 1350 + 675 = 0$. The four-member cut: CD = +750 N rescued by the concurrency at F, the remaining equations rank 2 with the identity $6000 = 6000$; the end-panel cut: AE = −1000 N rescued by moments about B, identity $2400 = 2400$. The influence coefficients: −0.5, −0.25, −0.5 per newton, reconstructing −600 N and rating the chord at $P_{\\max} = 1600$ N.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'The Pratt section (EF, BF, BC; left body): $R_D = 1000$ N, $R_A = 800$ N; $F_{EF} = -600$ N, $F_{BC} = +750$ N, $F_{BF} = -250$ N — the joint census agrees member for member.',
        'The overhang section (same cut): $R_C = 2700$ N, $R_A = -900$ N (hold-down); $F_{EF} = +675$ N, $F_{BC} = -1350$ N, $F_{BF} = +1125$ N — every chord has changed sign.',
        'The four-member cuts: rank 3 for 4 unknowns; the concurrency at F rescues CD = +750 N (identity $6000 = 6000$); the end-panel cut rescues AE = −1000 N (identity $2400 = 2400$).',
        'The influence coefficients of EF: $-0.5$ at B, $-0.25$ at C, $-0.5$ at E per newton; reconstruction $-600$ N; with the chord rated 1200 N, equal loads $P_{\\max} = 1600$ N.',
      ],
    },
    /* -------------------------------------------------------------- */
    /* 10. exam corner                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exam corner: how section problems are graded' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner',
      text: 'Section problems are marked in four places, and each is a habit rather than a talent. (1) THE REACTIONS: compute them from the whole truss before any cut, by $\\sum M$ about one support — a section built on wrong reactions fails every later line. (2) THE MOMENT CENTRE: write it down in words ("about B, where BF and BC meet") before writing the equation; examiners award the method mark for the choice, not only the number. (3) THE SIGN CONVENTION: draw every cut member in tension pulling away from the kept body, and state the final sense in words — "600 N compression" — never leave a bare minus sign. (4) THE RIGHT BODY: when time allows, check one equation on the piece you threw away; it costs ten seconds and catches the commonest slip, a mis-signed diagonal component. Two further cautions from the lesson: a section through four members is acceptable only if you SAY which three are concurrent (or that all four are parallel) and show the extra equation; and a negative reaction is read as a hold-down — say what the support must be designed for, since that sentence is often the mark that separates a complete answer from a numerical one.',
    },
    {
      kind: 'para',
      text: 'Exam-style questions on this topic come in three shapes. The first asks for one or two specific members — the top chord of the middle panel, the diagonal next to a support — and rewards the candidate who cuts directly rather than solving six joints. The second asks for "the forces in the members of the panel to the left of X" — a section through three members, then perhaps a second section one panel over. The third is conceptual: explain why a section should not cut more than three members, or why a particular four-member cut is still solvable, or what a negative reaction means for the support. For all three, the structure of the answer is the same and should be visible on the page: reactions, cut, kept body with tension-away arrows, the moment centre named, three equations, three forces with their senses, a receipt.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Sections, joints, and the whole chapter',
      text: 'Chapter 3 so far has two tools and one habit. Joints: two equations per joint, start where two unknowns meet, sweep the truss. Sections: three equations per cut, cut where the wanted member lives, choose the moment centre to kill two unknowns. The habit: audit — joints against sections, the kept body against the discarded one, every receipt to zero. The next lesson carries the same equilibrium onto frames and machines, where members are no longer two-force members and the free-body diagram of a PART of a structure becomes the daily tool. The section cut of this lesson is the first rehearsal of that idea: isolate a piece, keep it rigid, and let three equations speak.',
    },
    /* -------------------------------------------------------------- */
    /* 11. quiz                                                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A section cuts three members whose forces are unknown. How many independent equations does the kept body supply for them?',
          options: [
            'Three — two force sums and one moment sum, one per unknown',
            'Two — the moment sum is not independent of the force sums',
            'Four — one moment sum at each of the two joints of the panel, plus the two force sums',
            'It depends on the loads on the kept body',
          ],
          answer: 0,
          explain: 'A rigid body in the plane has exactly three independent equilibrium equations — $\\sum F_x$, $\\sum F_y$ and one moment sum — so three unknown cut forces are determined: option (a). Option (b) is wrong because the moment equation is independent of the force sums. Option (c) double-counts: a second moment centre gives a combination of the first three, not a fourth equation — that is why a four-member cut fails. Option (d) confuses the number of equations with the values that enter them; the count is fixed by the body, not by the loads.',
        },
        {
          q: 'In the Pratt section through EF, BF and BC (left body kept), taking moments about joint B removes which forces from the equation?',
          options: [
            'EF and BF',
            'BF and BC — both pass through B',
            'EF and BC',
            'None — all three keep their arms about B',
          ],
          answer: 1,
          explain: 'BF and BC both pass through the joint B, so their perpendicular distances to B are zero and both vanish from $\\sum M_B$; only EF, 4 m above B, survives — option (b). Option (a) is the other moment centre: EF and BF pass through F, so they vanish from $\\sum M_F$. Option (c) names the two chords, which are the two members that do NOT share a joint in this panel. Option (d) would be true only for a point lying on none of the three lines of action.',
        },
        {
          q: 'The overhang truss\u2019s pin reaction comes out as R_A = −900 N. What does the negative sign mean?',
          options: [
            'The truss is unstable and the equations are inconsistent',
            'The arithmetic is wrong — a support reaction cannot be negative',
            'The roller at C carries no load',
            'The pin must pull DOWN on the truss with 900 N — it must be designed for uplift',
          ],
          answer: 3,
          explain: 'The reaction was assumed upward; a negative result means it acts downward — the pin holds the truss down with 900 N, and the support must be an anchor designed for that uplift: option (d). Option (a) is wrong: the truss is determinate and every equation is consistent. Option (b) is the beginner\u2019s reading — negative reactions are common whenever loads lie beyond a support. Option (c) contradicts the solution: the roller carries 2700 N, more than the applied load.',
        },
        {
          q: 'A section cuts four members with unknown forces. When can the kept body still determine them, or some of them?',
          options: [
            'Never — four unknowns always exceed three equations, nothing can be done',
            'Always — a second moment centre supplies a fourth independent equation',
            'When three of the cut members are concurrent — they meet at one point, so moments there give the fourth — or all four are parallel: a partial rescue',
            'Only when all the loads on the kept body are vertical',
          ],
          answer: 2,
          explain: 'A rigid body has only three independent equations, so four unknowns are indeterminate in general — but if three cut members are concurrent, moments about their meeting point contain the fourth alone, and if all four are parallel a perpendicular force sum or a well-chosen moment equation helps: option (c). The rescue is partial: it delivers one member, not the section. Option (a) forgets the geometric escapes; option (b) is false because a second moment centre is a combination of the first three equations; option (d) is irrelevant to the counting.',
        },
        {
          q: 'The influence coefficients of EF in the Pratt bridge are −0.5 per newton at B and −0.25 at C. With 600 N at B and 1200 N at C, F_EF is —',
          options: [
            '−600 N — 600(−0.5) + 1200(−0.25)',
            '−750 N — the loads added and multiplied by −0.5',
            '−300 N — only the load at B matters',
            '+600 N — compression is reported positive',
          ],
          answer: 0,
          explain: 'By linearity the member force is the sum of each load times its coefficient: $600 \\times (-0.5) + 1200 \\times (-0.25) = -300 - 300 = -600$ N, matching the section: option (a). Option (b) applies one coefficient to the total load, ignoring that C\u2019s coefficient is half of B\u2019s. Option (c) drops the C load, which contributes an equal −300 N. Option (d) reverses the sign convention of the whole chapter — tension is positive, so the top chord in compression is negative.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 12. exercises — the pinned register Ex1..Ex15, L1..L6           */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — trusses and the method of sections',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'The Pratt bridge of the lesson (pin at A, roller at D, 600 N at B and 1200 N at C) has its loads doubled: 1200 N at B and 2400 N at C. Find the reactions, then the forces in EF, BF and BC by the section through the first interior panel, keeping the left body. Compare every result with the lesson’s witness.',
              solution: [
                'Sol. Reactions from the whole truss: $\\sum M_A = 0$ gives $9 R_D = 1200 \\times 3 + 2400 \\times 6 = 3600 + 14400 = 18000$, so $R_D = 2000$ N upward; then $\\sum F_y = 0$ gives $R_A = 3600 - 2000 = 1600$ N upward and $\\sum F_x = 0$ gives $R_{Ax} = 0$.',
                'Cut through EF, BF and BC and keep the left body A, B, E: on it act $R_A = 1600$ N up at A, the 1200 N load at B, and the three cut forces drawn in tension — $F_{EF}$ along the top chord, $F_{BC}$ along the floor, $F_{BF}$ along the diagonal with direction cosines $(3/5, 4/5)$.',
                'Take moments about B, where BF and BC both pass: only EF survives, 4 m above B — $\\sum M_B = 0$: $-3 \\times 1600 - 4 F_{EF} = 0$, so $F_{EF} = -4800/4 = -1200$ N — compression.',
                'Take moments about F, where EF and BF both pass: only BC survives, 4 m below F — $\\sum M_F = 0$: $-6 \\times 1600 + 3 \\times 1200 + 4 F_{BC} = 0$, so $-9600 + 3600 + 4 F_{BC} = 0$ and $F_{BC} = +1500$ N — tension.',
                'Now the vertical sum catches the diagonal: $\\sum F_y = 0$ on the left body gives $1600 - 1200 + F_{BF} \\cdot 4/5 = 0$, so $F_{BF} = -400 \\times 5/4 = -500$ N — compression.',
                'Check the receipts: $\\sum F_x$ on the left body gives $-1200 + 1500 + (-500)(3/5) = -1200 + 1500 - 300 = 0$; on the right body $\\sum F_x$ gives $1200 + 300 - 1500 = 0$ and $\\sum F_y$ gives $2000 - 2400 + 400 = 0$.',
                'Hence every force is exactly twice the witness — reactions 1600 and 2000 N against 800 and 1000, cut forces $-1200$, $+1500$, $-500$ N against $-600$, $+750$, $-250$: equilibrium is linear in the loads, and a proportional load set gives a proportional answer.',
              ],
              answer: '$R_A = 1600$ N, $R_D = 2000$ N; $F_{EF} = -1200$ N (C), $F_{BC} = +1500$ N (T), $F_{BF} = -500$ N (C) — every value twice the witness',
              figures: [
                {
                  caption: 'The left body A, B, E of the doubled-load bridge: the reaction 1600 N and the 1200 N load act on it, and the three cut members pull away with 1200 N compression in EF, 1500 N tension in BC and 500 N compression in BF — every arrow twice the lesson’s witness.',
                  svg: mech3BLeftBody({ aria: 'A free-body diagram of the left part A, B, E of the Pratt truss with doubled loads: an upward reaction of 1600 newtons at A, a downward load of 1200 newtons at B, and three cut forces pulling away from the body — EF with 1200 newtons compression, BC with 1500 newtons tension, BF with 500 newtons compression.', rA: 'R_A = 1600 N', loadLabel: '1200 N', ef: 'EF force → 1200 C', bc: 'BC force → 1500 T', bf: 'BF force → 500 C', note: 'kept body A, B, E with the doubled loads; every force is twice the witness' }),
                },
              ],
            },
            {
              q: 'The overhang truss of the lesson (pin at A, roller at C, 1800 N at the overhanging joint D) has its load reduced to 1200 N at D. Find the reactions, then the forces in EF, BF and BC by the section through the first interior panel, keeping the left body, and verify the receipts.',
              solution: [
                'Sol. Whole truss: $\\sum M_A = 0$ gives $6 R_C = 1200 \\times 9 = 10800$, so $R_C = 1800$ N upward; $\\sum F_y = 0$ gives $R_A = 1200 - 1800 = -600$ N — the pin again pulls DOWN, the hold-down reaction.',
                'Cut through EF, BF and BC and keep the left body A, B, E. No load lies on it; the only known is $R_A = -600$ N (downward) at A, and the three cut forces are drawn in tension.',
                'Take moments about B: BF and BC pass through it, so only EF survives — $\\sum M_B = 0$: $-3 \\times (-600) - 4 F_{EF} = 0$, that is $1800 - 4 F_{EF} = 0$, so $F_{EF} = +450$ N — the top chord is in tension.',
                'Take moments about F: EF and BF pass through it, so only BC survives — $\\sum M_F = 0$: $-6 \\times (-600) + 4 F_{BC} = 0$, that is $3600 + 4 F_{BC} = 0$, so $F_{BC} = -900$ N — the bottom chord is in compression.',
                'Now the vertical sum: $\\sum F_y = 0$ gives $-600 + F_{BF} \\cdot 4/5 = 0$, so $F_{BF} = 600 \\times 5/4 = +750$ N — the diagonal is in tension.',
                'Check the receipts: $\\sum F_x$ on the left body gives $450 - 900 + 750 \\times 3/5 = 450 - 900 + 450 = 0$; on the right body $\\sum F_y$ gives $1800 - 1200 - 600 = 0$ and $\\sum F_x$ gives $-450 + 900 - 450 = 0$.',
                'Hence $F_{EF} = +450$ N (T), $F_{BC} = -900$ N (C), $F_{BF} = +750$ N (T) — two thirds of the lesson’s overhang values, under a pin that pulls down with 600 N.',
              ],
              answer: '$R_C = 1800$ N, $R_A = -600$ N (hold-down); $F_{EF} = +450$ N (T), $F_{BC} = -900$ N (C), $F_{BF} = +750$ N (T)',
              figures: [
                {
                  caption: 'The overhang section with 1200 N at D: the kept left body A, B, E carries only the pin’s downward pull of 600 N, and the three cut members pull away with 450 N tension in EF, 900 N compression in BC and 750 N tension in BF.',
                  svg: mech3BLeftBody({ aria: 'A free-body diagram of the left part A, B, E of the overhang truss with 1200 newtons at D: the pin reaction at A points downward with 600 newtons, the hold-down; three cut forces pull away from the body — EF with 450 newtons tension, BC with 900 newtons compression, BF with 750 newtons tension.', rA: 'R_A = −600 N (pulls down)', rAdown: true, ef: 'EF force → 450 T', bc: 'BC force → 900 C', bf: 'BF force → 750 T', note: 'overhang left body with 1200 N at D; the pin pulls down; cut forces 450 T, 900 C, 750 T' }),
                },
              ],
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The overhang truss (pin at A, roller at C) carries 2400 N at the overhanging joint D. Find the reactions and the forces in EF, BF and BC by the usual section, keeping the left body; then check the right body in both directions.',
              solution: [
                'Sol. Whole truss: $\\sum M_A = 0$ gives $6 R_C = 2400 \\times 9 = 21600$, so $R_C = 3600$ N upward — one and a half times the load; $\\sum F_y = 0$ gives $R_A = 2400 - 3600 = -1200$ N: the pin pulls down with 1200 N.',
                'Cut through EF, BF and BC and keep the left body A, B, E. It carries only $R_A = -1200$ N (downward) and the three cut forces in tension.',
                'Take moments about B, which BF and BC pass through: $\\sum M_B = 0$ reads $-3 \\times (-1200) - 4 F_{EF} = 0$, so $3600 = 4 F_{EF}$ and $F_{EF} = +900$ N — tension.',
                'Take moments about F, which EF and BF pass through: $\\sum M_F = 0$ reads $-6 \\times (-1200) + 4 F_{BC} = 0$, so $7200 + 4 F_{BC} = 0$ and $F_{BC} = -1800$ N — compression.',
                'Now the vertical sum: $\\sum F_y = 0$ gives $-1200 + F_{BF} \\cdot 4/5 = 0$, so $F_{BF} = 1200 \\times 5/4 = +1500$ N — tension.',
                'Check the receipts: on the left body $\\sum F_x$ gives $900 - 1800 + 1500 \\times 3/5 = 900 - 1800 + 900 = 0$; on the right body $\\sum F_y$ gives $3600 - 2400 - 1200 = 0$ and $\\sum F_x$ gives $-900 + 1800 - 900 = 0$.',
                'Hence $F_{EF} = +900$ N (T), $F_{BC} = -1800$ N (C), $F_{BF} = +1500$ N (T) — four thirds of the lesson’s 675, 1350 and 1125 N, as linearity demands for a load scaled by 4/3.',
              ],
              answer: '$R_C = 3600$ N, $R_A = -1200$ N (hold-down); $F_{EF} = +900$ N (T), $F_{BC} = -1800$ N (C), $F_{BF} = +1500$ N (T)',
              figures: [
                {
                  caption: 'The overhang section with 2400 N at D: the kept left body with the pin pulling down with 1200 N, and the cut members 900 N tension in EF, 1800 N compression in BC, 1500 N tension in BF.',
                  svg: mech3BLeftBody({ aria: 'A free-body diagram of the left part A, B, E of the overhang truss with 2400 newtons at D: the pin reaction at A points downward with 1200 newtons; three cut forces pull away from the body — EF with 900 newtons tension, BC with 1800 newtons compression, BF with 1500 newtons tension.', rA: 'R_A = −1200 N (pulls down)', rAdown: true, ef: 'EF force → 900 T', bc: 'BC force → 1800 C', bf: 'BF force → 1500 T', note: 'overhang left body with 2400 N at D; the pin pulls down with 1200 N; cut forces 900 T, 1800 C, 1500 T' }),
                },
              ],
            },
            {
              q: 'For the overhang truss (pin at A, roller at C, 1800 N at D) a section is drawn just to the left of the overhanging joint, keeping only the body D. It crosses FD and CD — two members. Find both forces from the kept body alone, and say what this section really is.',
              solution: [
                'Sol. The kept body is the single joint D with its 1800 N load; the cut forces are FD, pulling along the diagonal toward F with direction cosines $(-3/5, 4/5)$, and CD, pulling along the floor toward C with direction $(-1, 0)$.',
                'Take the vertical sum: $\\sum F_y = 0$ gives $F_{FD} \\cdot 4/5 - 1800 = 0$, so $F_{FD} = 1800 \\times 5/4 = +2250$ N — tension.',
                'Then the horizontal sum: $\\sum F_x = 0$ gives $-F_{FD} \\cdot 3/5 - F_{CD} = 0$, so $F_{CD} = -2250 \\times 3/5 = -1350$ N — compression.',
                'Check against the lesson’s census: FD 2250 T and CD 1350 C — the right-body values of the overhang, reached without touching a single other member.',
                'Notice the count: two cut members, two unknowns, and the moment equation about D is the trivial identity $0 = 0$ — the kept body is a point, so the section has collapsed into the method of joints: a section through the tip of an overhang is a joint in disguise.',
              ],
              answer: '$F_{FD} = +2250$ N (T), $F_{CD} = -1350$ N (C) — two cut members on a one-joint body: the section is joint D',
            },
            {
              q: 'A section is drawn across the left end of the Pratt bridge (600 N at B, 1200 N at C, reactions 800 N at A and 1000 N at D) so that the kept body is the single joint A; the cut crosses AE and AB, while EB lies entirely on the discarded side. Find the two cut forces by the section equations, then explain why the wider section that keeps A and B — crossing AE, EB, BF and BC — cannot deliver more than AE.',
              solution: [
                'Sol. The kept body is joint A: the reaction 800 N up at A, and the cut forces AE pulling toward E with direction $(3/5, 4/5)$ and AB pulling toward B with direction $(1, 0)$.',
                'Take the vertical sum: $\\sum F_y = 0$ gives $F_{AE} \\cdot 4/5 + 800 = 0$, so $F_{AE} = -800 \\times 5/4 = -1000$ N — compression.',
                'Then the horizontal sum: $\\sum F_x = 0$ gives $F_{AB} + F_{AE} \\cdot 3/5 = 0$, so $F_{AB} = -(-1000)(3/5) = +600$ N — tension.',
                'Now widen the section to keep A and B, cutting AE, EB, BF and BC — four unknowns. Take moments about B, which EB, BF and BC pass through: $-3 \\times 800 - F_{AE} \\cdot 12/5 = 0$, so $F_{AE} = -2400 \\times 5/12 = -1000$ N — the same value, rescued by the concurrency.',
                'Take moments about E, which AE and EB pass through: $-3 \\times 800 + F_{BF} \\cdot 12/5 + 4 F_{BC} = 0$, that is $F_{BF} \\cdot 12/5 + 4 F_{BC} = 2400$; the horizontal sum says $F_{BF} \\cdot 3/5 + F_{BC} = 600$ — the moment equation divided by 4. The identity $2400 = 2400$ is the dependency made visible.',
                'Hence the four-member cut is rank 3 for 4 unknowns: it rescues AE alone and hands BF and BC back to the joints — while the one-joint section, with two cut members and two force sums, is simply joint A. A section through the end of a panel is a joint; $F_{AE} = -1000$ N (C), $F_{AB} = +600$ N (T).',
              ],
              answer: '$F_{AE} = -1000$ N (C), $F_{AB} = +600$ N (T); the four-member cut rescues AE alone — its remaining equations collapse to $2400 = 2400$',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The Pratt bridge (pin at A, roller at D) carries 1800 N at B and 900 N at C — the witness loads swapped and rescaled. Find the reactions and the forces in EF, BF and BC by the section keeping the left body. Watch the sign of the diagonal.',
              solution: [
                'Sol. Whole truss: $\\sum M_A = 0$ gives $9 R_D = 1800 \\times 3 + 900 \\times 6 = 5400 + 5400 = 10800$, so $R_D = 1200$ N upward; $\\sum F_y = 0$ gives $R_A = 2700 - 1200 = 1500$ N upward — the reactions are no longer equal, because the heavier load sits nearer A.',
                'Cut through EF, BF and BC and keep the left body A, B, E: $R_A = 1500$ N up at A, the 1800 N load at B, and the three cut forces in tension.',
                'Take moments about B: only EF survives, 4 m above B — $\\sum M_B = 0$: $-3 \\times 1500 - 4 F_{EF} = 0$, so $F_{EF} = -4500/4 = -1125$ N — compression.',
                'Take moments about F: only BC survives, 4 m below F — $\\sum M_F = 0$: $-6 \\times 1500 + 3 \\times 1800 + 4 F_{BC} = 0$, so $-9000 + 5400 + 4 F_{BC} = 0$ and $F_{BC} = +900$ N — tension.',
                'Now the vertical sum: $\\sum F_y = 0$ gives $1500 - 1800 + F_{BF} \\cdot 4/5 = 0$, so $F_{BF} = +300 \\times 5/4 = +375$ N — POSITIVE: the load at B exceeds the reaction, the diagonal must push its share of the load up through the body, and the member is in tension where the witness had compression.',
                'Check the receipts: $\\sum F_x$ on the left body gives $-1125 + 900 + 375 \\times 3/5 = -1125 + 900 + 225 = 0$; on the right body $\\sum F_x$ gives $1125 - 225 - 900 = 0$ and $\\sum F_y$ gives $1200 - 900 - 300 = 0$.',
                'Hence $F_{EF} = -1125$ N (C), $F_{BC} = +900$ N (T), $F_{BF} = +375$ N (T) — the sign of the diagonal is decided by whether the reaction at A exceeds the load at B, which is exactly what $\\sum F_y$ on the left body measures.',
              ],
              answer: '$R_A = 1500$ N, $R_D = 1200$ N; $F_{EF} = -1125$ N (C), $F_{BC} = +900$ N (T), $F_{BF} = +375$ N (T) — the diagonal has changed sign',
            },
            {
              q: 'The Pratt bridge (pin at A, roller at D) carries the witness loads 600 N at B and 1200 N at C plus an extra 600 N at the top-chord joint E. Find the reactions and the forces in EF, BF and BC by the section keeping the left body. Which equation does the load at E leave untouched, and which does it change?',
              solution: [
                'Sol. Whole truss: the load at E is 3 m from A, the same arm as the load at B, so $\\sum M_A = 0$ gives $9 R_D = 600 \\times 3 + 1200 \\times 6 + 600 \\times 3 = 1800 + 7200 + 1800 = 10800$, $R_D = 1200$ N upward, and $R_A = 2400 - 1200 = 1200$ N upward — the reactions are equal again.',
                'Cut through EF, BF and BC and keep the left body A, B, E: it now carries $R_A = 1200$ N up at A, 600 N down at B, 600 N down at E — the new load is on the KEPT side — and the three cut forces in tension.',
                'Take moments about B: the load at E acts straight down the vertical EB, so its arm about B is zero — $\\sum M_B = 0$ reads $-3 \\times 1200 - 4 F_{EF} = 0$, so $F_{EF} = -3600/4 = -900$ N — compression, 300 N more than the witness.',
                'Take moments about F: the load at E is 3 m to the left of F and turns the body counterclockwise like the load at B — $\\sum M_F = 0$: $-6 \\times 1200 + 3 \\times 600 + 3 \\times 600 + 4 F_{BC} = 0$, so $-7200 + 1800 + 1800 + 4 F_{BC} = 0$ and $F_{BC} = +900$ N — tension.',
                'Now the vertical sum: $\\sum F_y = 0$ gives $1200 - 600 - 600 + F_{BF} \\cdot 4/5 = 0$, so $F_{BF} = 0$ — a zero by the section: the reaction exactly balances the two loads on the body, and the diagonal has nothing left to carry.',
                'Check the receipts: $\\sum F_x$ on the left body gives $-900 + 900 + 0 = 0$; on the right body $\\sum F_y$ gives $1200 - 1200 + 0 = 0$ and $\\sum F_x$ gives $900 + 0 - 900 = 0$.',
                'Hence $F_{EF} = -900$ N (C), $F_{BC} = +900$ N (T), $F_{BF} = 0$ — the load at E enters $\\sum M_B$ only through the reaction (zero arm about B), enters $\\sum M_F$ with a 3 m arm, and is caught fully by $\\sum F_y$, which is where the diagonal’s zero is decided.',
              ],
              answer: '$R_A = R_D = 1200$ N; $F_{EF} = -900$ N (C), $F_{BC} = +900$ N (T), $F_{BF} = 0$ — the load at E has zero arm about B and is caught by the vertical sum',
            },
            {
              q: 'Solve the Pratt bridge of the lesson joint by joint (pin at A, roller at D, 600 N at B, 1200 N at C) and tabulate all nine member forces with their senses. Then compare the three members the section found — EF, BF, BC — with the census.',
              solution: [
                'Sol. Reactions first: $\\sum M_A = 0$ gives $9 R_D = 600 \\times 3 + 1200 \\times 6 = 9000$, $R_D = 1000$ N up, and $R_A = 1800 - 1000 = 800$ N up with $R_{Ax} = 0$.',
                'Joint A (two unknowns): $\\sum F_y$ gives $F_{AE} \\cdot 4/5 + 800 = 0$, so $F_{AE} = -1000$ N (C); $\\sum F_x$ gives $F_{AB} = -F_{AE} \\cdot 3/5 = +600$ N (T).',
                'Joint E: $\\sum F_y$ gives $F_{EB} = -F_{AE} \\cdot 4/5 = +800$ N (T); $\\sum F_x$ gives $F_{EF} = F_{AE} \\cdot 3/5 = -600$ N (C) — the section’s top chord, reached by a different road.',
                'Joint B (600 N down): $\\sum F_y$ gives $800 + F_{BF} \\cdot 4/5 - 600 = 0$, so $F_{BF} = -250$ N (C); $\\sum F_x$ gives $F_{BC} = 600 + 250 \\times 3/5 = +750$ N (T) — the section’s diagonal and bottom chord.',
                'Joint D (1000 N up): $\\sum F_y$ gives $F_{FD} \\cdot 4/5 + 1000 = 0$, so $F_{FD} = -1250$ N (C); $\\sum F_x$ gives $F_{CD} = -F_{FD} \\cdot 3/5 = +750$ N (T).',
                'Joint C (1200 N down): $\\sum F_y$ gives $F_{FC} = +1200$ N (T); $\\sum F_x$ checks $-750 + 750 = 0$. Joint F closes the census: $\\sum F_x$ gives $600 + 150 - 750 = 0$ and $\\sum F_y$ gives $200 - 1200 + 1000 = 0$.',
                'Hence the census is AB 600 T, BC 750 T, CD 750 T, EF 600 C, AE 1000 C, EB 800 T, BF 250 C, FC 1200 T, FD 1250 C — and the three section values $-600$, $+750$, $-250$ N agree member for member: two independent routes, one answer.',
              ],
              answer: 'AB 600 T, BC 750 T, CD 750 T, EF 600 C, AE 1000 C, EB 800 T, BF 250 C, FC 1200 T, FD 1250 C — the section’s EF, BF, BC agree exactly',
              figures: [
                {
                  caption: 'The moment-centre diagram of the section whose three values the census must reproduce: moments about the ringed B leave EF alone, moments about the ringed F leave BC alone, and the vertical sum then catches BF. Joint by joint, the census returns the same three integers.',
                  svg: mech3BMoment({ aria: 'The Pratt truss with ringed moment-centre markers at joints B and F: taking moments about B leaves only member EF in the equation and taking moments about F leaves only BC, the two chord forces that the joint-by-joint census must reproduce.' }),
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Solve the overhang truss joint by joint (pin at A, roller at C, 1800 N at D) and tabulate all nine member forces with their senses. Compare the three members the section found — EF, BF, BC — with the census, and describe how the pattern differs from the Pratt bridge.',
              solution: [
                'Sol. Reactions: $\\sum M_A = 0$ gives $6 R_C = 1800 \\times 9 = 16200$, $R_C = 2700$ N up, and $R_A = 1800 - 2700 = -900$ N — the pin pulls down with 900 N (the hold-down).',
                'Joint A (the reaction acts downward): $\\sum F_y$ gives $F_{AE} \\cdot 4/5 - 900 = 0$, so $F_{AE} = +1125$ N (T) — the end post is in tension where the Pratt had 1000 N compression; $\\sum F_x$ gives $F_{AB} = -1125 \\times 3/5 = -675$ N (C).',
                'Joint E: $\\sum F_y$ gives $F_{EB} = -F_{AE} \\cdot 4/5 = -900$ N (C); $\\sum F_x$ gives $F_{EF} = F_{AE} \\cdot 3/5 = +675$ N (T) — the section’s top chord, now in tension.',
                'Joint B (no load): $\\sum F_y$ gives $-900 + F_{BF} \\cdot 4/5 = 0$, so $F_{BF} = +1125$ N (T); $\\sum F_x$ gives $675 + F_{BC} + 1125 \\times 3/5 = 0$, so $F_{BC} = -1350$ N (C) — the section’s diagonal and bottom chord.',
                'Joint D (1800 N down): $\\sum F_y$ gives $F_{FD} \\cdot 4/5 - 1800 = 0$, so $F_{FD} = +2250$ N (T); $\\sum F_x$ gives $F_{CD} = -2250 \\times 3/5 = -1350$ N (C).',
                'Joint C (2700 N up): $\\sum F_y$ gives $F_{FC} + 2700 = 0$, so $F_{FC} = -2700$ N (C) — the roller vertical carries the whole reaction in compression; $\\sum F_x$ checks $1350 - 1350 = 0$. Joint F closes: $\\sum F_x$ gives $-675 - 675 + 1350 = 0$, $\\sum F_y$ gives $-900 + 2700 - 1800 = 0$.',
                'Hence the census is AB 675 C, BC 1350 C, CD 1350 C, EF 675 T, AE 1125 T, EB 900 C, BF 1125 T, FC 2700 C, FD 2250 T: every chord has changed sign relative to the Pratt, and the three section values $+675$, $-1350$, $+1125$ N agree member for member.',
              ],
              answer: 'AB 675 C, BC 1350 C, CD 1350 C, EF 675 T, AE 1125 T, EB 900 C, BF 1125 T, FC 2700 C, FD 2250 T — the section’s EF, BF, BC agree; every chord has changed sign',
            },
            {
              q: 'The Pratt bridge (600 N at B, 1200 N at C, pin at A, roller at D) is also loaded by a horizontal force of 300 N in the +x direction at B. Find all three reaction components, then the forces in EF, BF and BC by the section keeping the left body, and explain why they do or do not change.',
              solution: [
                'Sol. Whole truss: $\\sum F_x = 0$ gives $R_{Ax} + 300 = 0$, so $R_{Ax} = -300$ N — the roller cannot take horizontal force, so the pin does. $\\sum M_A = 0$: the 300 N acts along the floor line through A, with zero arm — $9 R_D = 600 \\times 3 + 1200 \\times 6 = 9000$, so $R_D = 1000$ N and $R_A = 800$ N upward, unchanged.',
                'Cut through EF, BF and BC and keep the left body A, B, E: it now carries $R_{Ax} = -300$ N and $R_A = 800$ N at A, 600 N down and 300 N in the +x direction at B, and the three cut forces in tension.',
                'Take moments about B: the 300 N load acts AT B (zero arm) and $R_{Ax}$ acts along the line AB (zero arm about B) — $\\sum M_B = 0$ reads $-3 \\times 800 - 4 F_{EF} = 0$, so $F_{EF} = -600$ N — unchanged.',
                'Take moments about F: the horizontal pair now has arms — $R_{Ax}$ is 4 m below F and turns the body with $-4 \\times 300 = -1200$ N·m, the load at B is 4 m below F and turns it with $+4 \\times 300 = +1200$ N·m — they cancel, and $\\sum M_F = 0$ reads $-4800 - 1200 + 1800 + 1200 + 4 F_{BC} = 0$, so $F_{BC} = +750$ N — unchanged.',
                'Now the vertical sum: no horizontal force enters it — $\\sum F_y = 0$ gives $800 - 600 + F_{BF} \\cdot 4/5 = 0$, so $F_{BF} = -250$ N — unchanged.',
                'Check the receipts: $\\sum F_x$ on the left body gives $-300 + 300 - 600 + 750 - 150 = 0$; on the right body $\\sum F_x$ gives $600 + 150 - 750 = 0$ and $\\sum F_y$ gives $1000 - 1200 + 200 = 0$.',
                'Hence $F_{EF} = -600$ N (C), $F_{BC} = +750$ N (T), $F_{BF} = -250$ N (C) — all three unchanged. A horizontal load applied on the floor line reaches the left body only as itself and as the pin’s horizontal reaction, a pair of equal and opposite forces on one line with zero moment about every point; the vertical sums and the moments about B and F never see it.',
              ],
              answer: '$R_{Ax} = -300$ N, $R_A = 800$ N, $R_D = 1000$ N; $F_{EF} = -600$ N (C), $F_{BC} = +750$ N (T), $F_{BF} = -250$ N (C) — unchanged',
            },
            {
              q: 'The overhang truss (pin at A, roller at C) carries 1800 N at D as in the lesson, and now an additional 900 N straight down at the roller joint C. Find the reactions and the forces in EF, BF and BC by the section keeping the left body. Which of the five numbers change, and why?',
              solution: [
                'Sol. Whole truss: $\\sum M_A = 0$ gives $6 R_C = 1800 \\times 9 + 900 \\times 6 = 16200 + 5400 = 21600$, so $R_C = 3600$ N upward; $\\sum F_y = 0$ gives $R_A = 2700 - 3600 = -900$ N — the pin still pulls down with 900 N, exactly as before.',
                'Why $R_A$ is unchanged: the new load at C sits directly above the roller, 6 m from A, and the extra reaction it calls up is $5400/6 = 900$ N — also at C. Load and extra reaction share the same line and cancel in $\\sum F_y$, leaving $R_A$ untouched.',
                'Cut through EF, BF and BC and keep the left body A, B, E. The 900 N at C is on the far side of the cut; the kept body still carries only $R_A = -900$ N (downward) and the three cut forces in tension — its free-body diagram is identical to the lesson’s.',
                'Take moments about B: $-3 \\times (-900) - 4 F_{EF} = 0$, so $2700 = 4 F_{EF}$ and $F_{EF} = +675$ N (T); take moments about F: $-6 \\times (-900) + 4 F_{BC} = 0$, so $5400 + 4 F_{BC} = 0$ and $F_{BC} = -1350$ N (C).',
                'Now the vertical sum: $-900 + F_{BF} \\cdot 4/5 = 0$, so $F_{BF} = +1125$ N (T) — all three cut forces unchanged.',
                'Check the receipts: on the left body $\\sum F_x$ gives $675 - 1350 + 675 = 0$; on the right body $\\sum F_y$ gives $3600 - 1800 - 900 - 900 = 0$ (the last 900 N is the diagonal’s downward component) and $\\sum F_x$ gives $-675 + 1350 - 675 = 0$. The roller vertical still carries $F_{FC} = -(3600 - 900) = -2700$ N (C), so no member force alters at all.',
                'Hence $R_C = 3600$ N, $R_A = -900$ N; $F_{EF} = +675$ N (T), $F_{BC} = -1350$ N (C), $F_{BF} = +1125$ N (T). Only $R_C$ changed: a load placed beyond the cut reaches the kept body solely through $R_A$, and a load on the support’s own line does not even do that.',
              ],
              answer: '$R_C = 3600$ N (was 2700 N), $R_A = -900$ N (unchanged); $F_{EF} = +675$ N (T), $F_{BC} = -1350$ N (C), $F_{BF} = +1125$ N (T) — all three cut forces unchanged',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Compute the influence coefficients of member EF of the Pratt bridge (pin at A, roller at D) for a unit downward load at B, at C and at E, by the section keeping the left body. Reconstruct F_EF for the witness loads (600 N at B, 1200 N at C) and for the witness plus 600 N at E. Why does the joint E carry the same coefficient as B on this truss, and what would it be on the overhang truss?',
              solution: [
                'Sol. Unit load at B: the whole-truss moment equation gives $R_A = 2/3$ and $R_D = 1/3$; on the left body $\\sum M_B = 0$ reads $-3 \\times 2/3 - 4 F_{EF} = 0$, so the coefficient is $F_{EF}/P_B = -2/4 = -0.5$ per newton.',
                'Unit load at C: $R_A = 1/3$, and the load is on the far side of the cut; $\\sum M_B = 0$ reads $-3 \\times 1/3 - 4 F_{EF} = 0$, so the coefficient is $-1/4 = -0.25$ per newton — half of B’s, because a load at C is twice as far from A and so calls up half the reaction at A.',
                'Unit load at E: E is 3 m from A, the same arm as B, so $R_A = 2/3$ again; and E lies directly above B, so the load’s arm about B is zero — $\\sum M_B = 0$ reads $-3 \\times 2/3 - 4 F_{EF} = 0$ and the coefficient is $-0.5$ per newton, identical to B’s.',
                'Now reconstruct by linearity: for 600 N at B and 1200 N at C, $F_{EF} = 600 \\times (-0.5) + 1200 \\times (-0.25) = -300 - 300 = -600$ N — exactly the section’s and the census’s value.',
                'Add 600 N at E: it contributes $600 \\times (-0.5) = -300$ N, so the top chord would carry $-600 - 300 = -900$ N — which is what the full section on the three-load truss gives.',
                'Check each coefficient through the vertical sum as well: for the unit load at B, $\\sum F_y$ on the left body gives $2/3 - 1 + 0.8 F_{BF} = 0$, so $F_{BF} = +5/12$ per newton, and $\\sum F_x$ then gives $F_{BC} = 0.5 - 0.6 \\times 5/12 = 0.25$ per newton — the chord coefficients are the beam moments at B and at F divided by the depth 4 m.',
                'Hence the coefficient table for EF is $-0.5$ at B, $-0.25$ at C, $-0.5$ at E per newton. E matches B only because it sits on B’s vertical; on the overhang truss, where a unit load at E gives $R_A = 1/2$, the same joint has coefficient $-3 \\times 0.5/4 = -0.375$ — a coefficient belongs to a truss and its supports, never to a joint name alone.',
              ],
              answer: 'coefficients $-0.5$ per newton at B, $-0.25$ at C, $-0.5$ at E; reconstruction $600(-0.5) + 1200(-0.25) = -600$ N; with 600 N at E added, $-900$ N; on the overhang the E coefficient would be $-0.375$',
              figures: [
                {
                  caption: 'The influence coefficients of EF for a unit downward load — −0.5 per newton at B, −0.25 at C, −0.5 at E — drawn as stems. The member force under any loads is the sum of load times coefficient, which is how the −600 N witness and the −900 N three-load case are reconstructed without re-solving the truss.',
                  svg: mech3BInfluence({ aria: 'A bar diagram of the influence coefficients of member EF of the Pratt truss: stems proportional to the coefficients minus 0.5 for a unit load at B, minus 0.25 at C and minus 0.5 at E, with the linear formula for the member force under any loads.' }),
                },
              ],
            },
            {
              q: 'The top-chord member EF of the Pratt bridge is rated at 1200 N (either sense). Use the influence coefficients of EF to find the largest equal loads P that may be placed at B and C simultaneously, and verify the rating by solving the truss at that load. Also state the reactions at the limit.',
              solution: [
                'Sol. By linearity, equal loads P at B and C give $F_{EF} = -0.5P - 0.25P = -0.75P$ — a downward load at either joint compresses the top chord, and B’s coefficient is twice C’s.',
                'Set the magnitude equal to the rating: $0.75P = 1200$, so $P = 1200/0.75 = 1600$ N — the limit is 1600 N at each joint, a total load of 3200 N on the bridge.',
                'Check by solving the truss at $P = 1600$ N: $\\sum M_A = 0$ gives $9 R_D = 1600 \\times 3 + 1600 \\times 6 = 14400$, so $R_D = 1600$ N and $R_A = 3200 - 1600 = 1600$ N — equal reactions, as equal loads at equal distances from the supports must give.',
                'Section through EF, BF and BC, left body: $\\sum M_B = 0$ gives $-3 \\times 1600 - 4 F_{EF} = 0$, so $F_{EF} = -4800/4 = -1200$ N — exactly the rating, in compression.',
                'The companions: $\\sum M_F = 0$ gives $-9600 + 4800 + 4 F_{BC} = 0$, so $F_{BC} = +1200$ N (T); $\\sum F_y = 0$ gives $1600 - 1600 + 0.8 F_{BF} = 0$, so $F_{BF} = 0$ — the diagonal is idle at equal loads.',
                'Check the receipts: $\\sum F_x$ on the left body gives $-1200 + 1200 + 0 = 0$; on the right body $\\sum F_y$ gives $1600 - 1600 + 0 = 0$.',
                'Hence the largest equal loads are 1600 N at each of B and C, with reactions of 1600 N at each support; the bottom chord BC reaches +1200 N at the same time, so a designer rating the whole panel would size BC as well as EF for this load case — and would check the diagonal under unequal loads, where it is no longer idle.',
              ],
              answer: '$P_{\\max} = 1600$ N at each joint, with $F_{EF} = -0.75P = -1200$ N at the limit; reactions 1600 N at A and at D',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'On the Pratt bridge (600 N at B, 1200 N at C, reactions 800 N and 1000 N) a section sweeps through the second panel as well as the first, crossing EF, BF, FC and CD and keeping the body A, B, C, E. Write all four equilibrium equations of the kept body, show that one of them is a combination of the others, and exhibit two different "solutions" that satisfy the equations. Which single member does the section determine?',
              solution: [
                'Sol. The kept body A, B, C, E carries $R_A = 800$ N, the loads 600 N at B and 1200 N at C, and four unknown cut forces $F_{EF}$, $F_{BF}$, $F_{FC}$, $F_{CD}$ drawn in tension.',
                'Moments about F, where EF, BF and FC all pass: only CD survives, 4 m below F — $\\sum M_F = 0$: $-6 \\times 800 + 3 \\times 600 + 0 + 4 F_{CD} = 0$, so $F_{CD} = 3000/4 = +750$ N (T) — the concurrency at F rescues the bottom chord.',
                'Moments about B, where BF passes and CD runs along the floor line: only EF (4 m above) and FC (3 m to the right) survive — $\\sum M_B = 0$: $-2400 - 3600 - 4 F_{EF} + 3 F_{FC} = 0$, that is $-4 F_{EF} + 3 F_{FC} = 6000$.',
                'The force sums: $\\sum F_x = 0$ gives $F_{EF} + 0.6 F_{BF} + F_{CD} = 0$, that is $F_{EF} + 0.6 F_{BF} = -750$; $\\sum F_y = 0$ gives $800 - 600 - 1200 + 0.8 F_{BF} + F_{FC} = 0$, that is $0.8 F_{BF} + F_{FC} = 1000$.',
                'Now eliminate $F_{BF}$ between the force sums: $F_{EF} = -750 - 0.6 F_{BF}$ and $F_{FC} = 1000 - 0.8 F_{BF}$; substitute into the moment equation: $-4(-750 - 0.6 F_{BF}) + 3(1000 - 0.8 F_{BF}) = 3000 + 2.4 F_{BF} + 3000 - 2.4 F_{BF} = 6000$ — an identity, $6000 = 6000$: the equation $\\sum M_B$ is exactly $\\sum M_F - 4\\sum F_x + 3\\sum F_y$ and adds nothing.',
                'So any value of $F_{BF}$ yields a "solution": $F_{BF} = 0$ gives $F_{EF} = -750$ N, $F_{FC} = +1000$ N; the true census value $F_{BF} = -250$ N gives $F_{EF} = -600$ N, $F_{FC} = +1200$ N. Both sets satisfy all four equations — three independent equations for four unknowns, rank 3, a one-parameter family.',
                'Hence the four-member cut determines CD alone, $F_{CD} = +750$ N (T); EF, BF and FC are indeterminate for this body and must come from a three-member cut or from the joints. The rule stands: a concurrency rescues one member, never the section.',
              ],
              answer: '$F_{CD} = +750$ N (T) from $\\sum M_F$ alone; $\\sum M_B$ is the identity $6000 = 6000$ (it equals $\\sum M_F - 4\\sum F_x + 3\\sum F_y$), so EF, BF, FC form a one-parameter family — three independent equations for four unknowns',
            },
            {
              q: 'The Pratt bridge (pin at A, roller at D) carries 900 N at each of B, C and the top-chord joint E. Find the reactions and the forces in EF, BF and BC by the section keeping the left body. Before solving, predict whether the reactions will be equal, and check the arm of the load at E about A.',
              solution: [
                'Sol. The arm of the load at E about A is the HORIZONTAL distance from A to the line of action of E’s load — 3 m, not the 4 m height of E. So $\\sum M_A = 0$ gives $9 R_D = 900 \\times 3 + 900 \\times 6 + 900 \\times 3 = 2700 + 5400 + 2700 = 10800$, $R_D = 1200$ N upward, and $R_A = 2700 - 1200 = 1500$ N upward: the reactions are NOT equal — the loads at B and E share one 3 m arm, the load at C has a 6 m arm, and the centroid of the three loads lies right of mid-span.',
                'Cut through EF, BF and BC and keep the left body A, B, E: on it act $R_A = 1500$ N up at A, 900 N down at B and 900 N down at E — two thirds of the load is on the kept side — plus the three cut forces in tension.',
                'Take moments about B: the load at E hangs down the vertical EB and has zero arm — $\\sum M_B = 0$: $-3 \\times 1500 - 4 F_{EF} = 0$, so $F_{EF} = -4500/4 = -1125$ N (C).',
                'Take moments about F: the loads at B and at E are both 3 m to the left of F and turn the body counterclockwise — $\\sum M_F = 0$: $-6 \\times 1500 + 3 \\times 900 + 3 \\times 900 + 4 F_{BC} = 0$, so $-9000 + 2700 + 2700 + 4 F_{BC} = 0$ and $F_{BC} = +900$ N (T).',
                'Now the vertical sum: $\\sum F_y = 0$ gives $1500 - 900 - 900 + 0.8 F_{BF} = 0$, so $0.8 F_{BF} = 300$ and $F_{BF} = +375$ N (T) — the diagonal is in tension because the kept side carries 1800 N against a reaction of 1500 N.',
                'Check the receipts: $\\sum F_x$ on the left body gives $-1125 + 900 + 375 \\times 0.6 = -1125 + 900 + 225 = 0$; on the right body $\\sum F_x$ gives $1125 - 225 - 900 = 0$ and $\\sum F_y$ gives $1200 - 900 - 300 = 0$.',
                'Hence $F_{EF} = -1125$ N (C), $F_{BC} = +900$ N (T), $F_{BF} = +375$ N (T) — identical to the bridge with 1800 N at B and 900 N at C: the left body’s three equations see the same reaction, the same moment about B and the same vertical load, because E’s load is 3 m from A and has zero arm about B. A coefficient belongs to the truss, and the E arm is 3 m here, not 4.',
              ],
              answer: '$R_A = 1500$ N, $R_D = 1200$ N (not equal — E is 3 m from A); $F_{EF} = -1125$ N (C), $F_{BC} = +900$ N (T), $F_{BF} = +375$ N (T)',
            },
          ],
        },
      ],
    },
  ],
}

/* ================================================================== */
/* lesson 3.3 — from docs/research/mech-ch03-wip/part-mech303.ts        */
/* (palette c31 + font f31 shared with lesson 3.1 above — the part's    */
/*  byte-identical re-definitions are dropped at assembly)              */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* mech3C SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const mech3CTxt = (
  x: number, y: number, s: string,
  size = 13, color = c31.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f31}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mech3CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c31.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mech3CDot = (x: number, y: number, color = c31.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const mech3CCircle = (x: number, y: number, r: number, fill: string, stroke: string, w = 2.4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const mech3CHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const mech3CArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c31.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return mech3CLine(x1, y1, x2, y2, color, w, dash) + mech3CHead(x2, y2, a, color, 8.5)
}

/** arrow from (x1,y1) by a WORLD force (fx, fy) scaled by k px/N (screen y is flipped) */
const mech3FForce = (x: number, y: number, fx: number, fy: number, k: number, color = c31.orange, w = 2.6): string =>
  mech3CArrow(x, y, x + fx * k, y - fy * k, color, w)

const mech3CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const mech3CArc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** a curved moment arrow (CCW on screen = CW in the world) with a head at the end */
const mech3CMoment = (cx: number, cy: number, r: number, a0: number, a1: number, color = c31.red): string => {
  const hx = cx + r * Math.cos(a1), hy = cy + r * Math.sin(a1)
  const tangent = (a1 * 180) / Math.PI + (a1 < a0 ? 90 : -90)
  return mech3CArc(cx, cy, r, a0, a1, color, 2.4) + mech3CHead(hx, hy, tangent, color, 8.5)
}

/** pin support: a filled circle on a small triangle, hatch below */
const mech3CPin = (x: number, y: number, size = 14): string =>
  `<polygon points="${x},${y} ${x - size},${y + size * 1.3} ${x + size},${y + size * 1.3}" fill="${c31.panel}" stroke="${c31.green}" stroke-width="2"/>` +
  mech3CCircle(x, y, 5.5, c31.white, c31.ink, 2.4)

/** a hatched wall on the left of x (hatch strokes drawn to the left) */
const mech3CWall = (x: number, y0: number, y1: number, step = 28): string => {
  const parts = [mech3CLine(x, y0, x, y1, c31.ink, 3)]
  for (let y = y0; y <= y1; y += step) parts.push(mech3CLine(x, y, x - 12, y + 10, c31.teal, 1.6))
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* F1 — the three-hinged frame (portal: legs 4 m, beam 6 m, crown at    */
/* C(3, 4)); k = 70 px/m, A at (140, 340); forces scaled 0.1 px/N       */
/* ------------------------------------------------------------------ */
const mech3CFrame = (o: { aria: string }): string => {
  const W = 700, H = 420
  const k = 70, Ax = 140, Ay = 340
  const px = (x: number): number => Ax + x * k
  const py = (y: number): number => Ay - y * k
  const parts: string[] = []
  // ground with light hatch (kept above y = 352 so the labels below stay clear)
  parts.push(mech3CLine(60, Ay, 640, Ay, c31.ink, 2.5))
  for (let x = 80; x <= 630; x += 50) parts.push(mech3CLine(x, Ay + 2, x - 7, Ay + 11, c31.teal, 1.6))
  // the two halves (rigid corners at the knees)
  parts.push(mech3CLine(px(0), py(0), px(0), py(4), c31.green, 5))
  parts.push(mech3CLine(px(0), py(4), px(3), py(4), c31.green, 5))
  parts.push(mech3CLine(px(3), py(4), px(6), py(4), c31.teal, 5))
  parts.push(mech3CLine(px(6), py(4), px(6), py(0), c31.teal, 5))
  parts.push(mech3CDot(px(0), py(4), c31.green, 5))
  parts.push(mech3CDot(px(6), py(4), c31.teal, 5))
  // supports: pins at A and B, crown hinge at C
  parts.push(mech3CPin(px(0), py(0)))
  parts.push(mech3CPin(px(6), py(0)))
  parts.push(mech3CCircle(px(3), py(4), 7, c31.white, c31.red, 2.6))
  // the 900 N load at C along +x (drawn on the beam, from the hinge toward B)
  parts.push(mech3CArrow(px(3) + 8, py(4), px(3) + 98, py(4), c31.orange, 3))
  parts.push(mech3CTxt(px(3) + 53, py(4) - 26, '900 N', 13, c31.orange))
  // reactions: A = (−450, −600), B = (−450, 600) at 0.1 px/N
  parts.push(mech3FForce(px(0), py(0), -450, -600, 0.1))
  parts.push(mech3FForce(px(6), py(0), -450, 600, 0.1))
  parts.push(mech3CTxt(px(0) + 20, 395, 'A = (−450, −600) N', 13, c31.orange, 'start'))
  parts.push(mech3CTxt(px(6) - 20, 395, 'B = (−450, 600) N', 13, c31.orange, 'end'))
  // point labels + dimensions
  parts.push(mech3CTxt(px(0) - 12, py(0) - 18, 'A', 13, c31.ink, 'end'))
  parts.push(mech3CTxt(px(6) + 12, py(0) - 18, 'B', 13, c31.ink, 'start'))
  parts.push(mech3CTxt(px(3) - 14, py(4) - 16, 'C', 13, c31.red, 'end'))
  parts.push(mech3CTxt(px(0) - 36, py(2), '4 m', 12.5, c31.amber, 'end'))
  parts.push(mech3CTxt(px(3), py(0) - 26, '6 m', 12.5, c31.amber))
  parts.push(mech3CTxt(px(3), py(2) - 26, 'crown hinge: ΣM about C is zero for each half', 12.5, c31.tealInk))
  return mech3CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 — the left half as a free body: a force AND a couple at the cut   */
/* A(0,0) at (120, 360), k = 70; forces at 0.1 px/N                     */
/* ------------------------------------------------------------------ */
const mech3CHalf = (o: { aria: string }): string => {
  const W = 560, H = 440
  const k = 70, Ax = 120, Ay = 360
  const px = (x: number): number => Ax + x * k
  const py = (y: number): number => Ay - y * k
  const parts: string[] = []
  // the left half (bent member) and the cut at (0, 2)
  parts.push(mech3CLine(px(0), py(0), px(0), py(4), c31.green, 5))
  parts.push(mech3CLine(px(0), py(4), px(3), py(4), c31.green, 5))
  parts.push(mech3CDot(px(0), py(4), c31.green, 5))
  parts.push(mech3CLine(px(0) - 14, py(2), px(0) + 14, py(2), c31.red, 2.6, '6 4'))
  // the pin force at A and the hinge force at C
  parts.push(mech3CCircle(px(0), py(0), 5.5, c31.white, c31.ink, 2.4))
  parts.push(mech3FForce(px(0), py(0), -450, -600, 0.1))
  parts.push(mech3CCircle(px(3), py(4), 6, c31.white, c31.red, 2.4))
  parts.push(mech3FForce(px(3), py(4), 450, 600, 0.1))
  // the internal action on the LOWER piece at the cut: force (450, 600) + couple 900 N·m CCW
  parts.push(mech3FForce(px(0), py(2), 450, 600, 0.1, c31.amber))
  parts.push(mech3CMoment(px(0), py(2), 26, -0.35, 2.6))
  parts.push(mech3CTxt(px(0) + 15, 415, 'A = (−450, −600) N', 13, c31.orange, 'start'))
  parts.push(mech3CTxt(px(3) + 66, 46, 'C = (450, 600) N', 13, c31.orange, 'start'))
  parts.push(mech3CTxt(px(0) + 70, 146, 'internal force (450, 600) N', 12.5, c31.amber, 'start'))
  parts.push(mech3CTxt(px(0) + 36, 268, 'M = 900 N·m', 12.5, c31.red, 'start'))
  parts.push(mech3CTxt(px(0) - 28, 196, '(0, 2)', 12, c31.tealInk, 'end'))
  parts.push(mech3CTxt(px(0) - 24, 66, '(0, 4)', 12, c31.tealInk, 'end'))
  parts.push(mech3CTxt(px(1.5), 114, '3 m', 12.5, c31.amber))
  parts.push(mech3CTxt(px(0) - 12, py(0) - 18, 'A', 13, c31.ink, 'end'))
  parts.push(mech3CTxt(px(3) - 14, py(4) - 16, 'C', 13, c31.red, 'end'))
  return mech3CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F3 — the pulley bracket: tie AC + strut BC + the rope resultant      */
/* A(0, 0.6) at (110, 164), B(0,0) at (110, 320), C(0.8, 0.6) at        */
/* (318, 164): k = 260 px/m; pulley r = 22; forces at 0.08 px/N         */
/* ------------------------------------------------------------------ */
const mech3CPulley = (o: { aria: string }): string => {
  const W = 660, H = 400
  const Bx = 110, By = 320, k = 260
  const px = (x: number): number => Bx + x * k
  const py = (y: number): number => By - y * k
  const parts: string[] = []
  parts.push(mech3CWall(Bx, 140, 350))
  // members
  parts.push(mech3CLine(px(0), py(0.6), px(0.8), py(0.6), c31.green, 5))
  parts.push(mech3CLine(px(0), py(0), px(0.8), py(0.6), c31.teal, 5))
  parts.push(mech3CCircle(px(0), py(0.6), 6, c31.white, c31.ink, 2.4))
  parts.push(mech3CCircle(px(0), py(0), 6, c31.white, c31.ink, 2.4))
  // pulley + rope (one side down from the right tangent, one side +x from the top)
  parts.push(mech3CCircle(px(0.8), py(0.6), 22, c31.paper, c31.tealInk, 3))
  parts.push(mech3CDot(px(0.8), py(0.6), c31.ink, 4))
  parts.push(mech3CArrow(px(0.8) + 22, py(0.6), px(0.8) + 22, py(0.6) + 104, c31.red, 2.6))
  parts.push(mech3CArrow(px(0.8), py(0.6) - 22, px(0.8) + 112, py(0.6) - 22, c31.red, 2.6))
  // the rope resultant on the pin (600, −600)
  parts.push(mech3FForce(px(0.8), py(0.6), 600, -600, 0.08, c31.orange, 3))
  // labels
  parts.push(mech3CTxt(px(0) - 14, py(0.6) + 4, 'A', 13, c31.ink, 'end'))
  parts.push(mech3CTxt(px(0) - 14, py(0) + 4, 'B', 13, c31.ink, 'end'))
  parts.push(mech3CTxt(px(0.8) - 30, py(0.6) - 30, 'C', 13, c31.tealInk, 'end'))
  parts.push(mech3CTxt(px(0.4), 136, 'F_AC = +1400 N (T)', 12.5, c31.green))
  parts.push(mech3CTxt(300, 330, 'F_BC = −1000 N (C)', 12.5, c31.tealInk, 'start'))
  parts.push(mech3CTxt(px(0.8), 236, '600 N', 12.5, c31.red, 'end'))
  parts.push(mech3CTxt(px(0.8) + 134, 146, '600 N', 12.5, c31.red, 'start'))
  parts.push(mech3CTxt(px(0.8) + 72, 228, '600√2 = 848.528137 N at 45°', 12.5, c31.orange, 'start'))
  parts.push(mech3CTxt(60, 110, 'A = (−1400, 0) N', 12.5, c31.orange, 'start'))
  parts.push(mech3FForce(px(0), py(0.6), -1400, 0, 0.04, c31.orange, 2.6))
  parts.push(mech3CTxt(px(0) + 40, 352, 'B = (800, 600) N', 12.5, c31.orange, 'start'))
  parts.push(mech3FForce(px(0), py(0), 800, 600, 0.06, c31.orange, 2.6))
  parts.push(mech3CTxt(px(0) - 34, 134, '0.6 m', 12, c31.amber, 'end'))
  parts.push(mech3CTxt(200, 198, '0.8 m', 12, c31.amber))
  return mech3CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 — the bent bracket: the SAME load, one multi-force member         */
/* B(0,0) at (118, 320), A(0, 0.6) at (118, 164), C(0.8, 0.6) at        */
/* (326, 164): k = 260 px/m; forces at 0.08 px/N (reactions at 0.04)    */
/* ------------------------------------------------------------------ */
const mech3CBent = (o: { aria: string }): string => {
  const W = 660, H = 400
  const Bx = 118, By = 320, k = 260
  const px = (x: number): number => Bx + x * k
  const py = (y: number): number => By - y * k
  const parts: string[] = []
  parts.push(mech3CWall(110, 140, 350))
  // the bent member B -> A -> C
  parts.push(mech3CLine(px(0), py(0), px(0), py(0.6), c31.green, 5))
  parts.push(mech3CLine(px(0), py(0.6), px(0.8), py(0.6), c31.green, 5))
  parts.push(mech3CCircle(px(0), py(0.6), 6, c31.white, c31.ink, 2.4))
  parts.push(mech3CCircle(px(0), py(0), 7, c31.panel, c31.ink, 2.4))
  // the same load (600, −600) at C
  parts.push(mech3FForce(px(0.8), py(0.6), 600, -600, 0.08, c31.red, 3))
  parts.push(mech3CTxt(px(0.8) + 72, 230, 'the same load: (600, −600) N', 12.5, c31.red, 'start'))
  // reactions
  parts.push(mech3FForce(px(0), py(0.6), -1400, 600, 0.04, c31.orange, 2.6))
  parts.push(mech3CTxt(60, 110, 'A = (−1400, 600) N', 12.5, c31.orange, 'start'))
  parts.push(mech3FForce(px(0), py(0), 800, 0, 0.06, c31.orange, 2.6))
  parts.push(mech3CTxt(px(0) + 58, 356, 'B = (800, 0) N', 12.5, c31.orange, 'start'))
  // the design couple at the corner A
  parts.push(mech3CMoment(px(0), py(0.6), 34, -2.4, 0.5))
  parts.push(mech3CTxt(px(0) + 42, 126, 'M_A = 480 N·m', 12.5, c31.red, 'start'))
  parts.push(mech3CTxt(px(0) - 14, py(0.6) + 4, 'A', 13, c31.ink, 'end'))
  parts.push(mech3CTxt(px(0) - 14, py(0) + 4, 'B', 13, c31.ink, 'end'))
  parts.push(mech3CTxt(px(0.8) + 14, py(0.6) - 14, 'C', 13, c31.ink, 'start'))
  parts.push(mech3CTxt(px(0) + 26, 250, '0.6 m', 12, c31.amber, 'start'))
  parts.push(mech3CTxt(px(0.4), 198, '0.8 m', 12, c31.amber))
  parts.push(mech3CTxt(330, 388, 'one bent member — the load now needs a 480 N·m couple at the corner', 12.5, c31.tealInk))
  return mech3CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F5 — machines: the pliers (ratio 5) and the toggle press (100 → 80)  */
/* ------------------------------------------------------------------ */
const mech3CMachines = (o: { aria: string }): string => {
  const W = 720, H = 420
  const parts: string[] = []
  parts.push(mech3CLine(340, 60, 340, 400, c31.faint, 1.6))
  /* --- pliers: pivot C, handle arm 0.10 m (1200 px/m = 120 px), jaw 0.02 m (24 px) --- */
  const Cx = 180, Cy = 220, u = [0.908, -0.42]
  const H1 = [Cx - 120 * u[0]!, Cy - 120 * u[1]!], J1 = [Cx + 24 * u[0]!, Cy + 24 * u[1]!]
  const H2 = [Cx - 120 * u[0]!, Cy + 120 * u[1]!], J2 = [Cx + 24 * u[0]!, Cy - 24 * u[1]!]
  parts.push(mech3CLine(H1[0]!, H1[1]!, J1[0]!, J1[1]!, c31.green, 4))
  parts.push(mech3CLine(H2[0]!, H2[1]!, J2[0]!, J2[1]!, c31.teal, 4))
  parts.push(mech3CCircle(Cx, Cy, 5.5, c31.white, c31.ink, 2.4))
  parts.push(mech3CArrow(H1[0]!, H1[1]!, H1[0]!, H1[1]! - 38, c31.orange, 2.6))
  parts.push(mech3CArrow(H2[0]!, H2[1]!, H2[0]!, H2[1]! + 38, c31.orange, 2.6))
  parts.push(mech3CArrow(J1[0]! + 2, J1[1]!, J1[0]! + 2, J1[1]! + 9, c31.red, 2.2))
  parts.push(mech3CArrow(J2[0]! + 2, J2[1]!, J2[0]! + 2, J2[1]! - 9, c31.red, 2.2))
  parts.push(mech3CTxt(H1[0]! - 32, H1[1]! - 16, '50 N', 12.5, c31.orange, 'end'))
  parts.push(mech3CTxt(H2[0]! - 32, H2[1]! + 16, '50 N', 12.5, c31.orange, 'end'))
  parts.push(mech3CTxt(J1[0]! + 32, Cy + 6, 'Q = 250 N', 12.5, c31.red, 'start'))
  parts.push(mech3CTxt(Cx + 36, Cy + 52, '0.10 m', 12, c31.amber))
  parts.push(mech3CTxt(J1[0]! + 32, Cy - 20, '0.02 m', 12, c31.amber, 'start'))
  parts.push(mech3CTxt(Cx - 4, Cy + 20, 'C', 13, c31.ink))
  parts.push(mech3CTxt(180, 30, 'pliers: 50 N in, 250 N out (ratio 5)', 13, c31.ink))
  /* --- toggle press: A(0,0) at (400, 320), B(0.3, 0.4) at (472, 224), C(0.7, 0.1) at (568, 296) --- */
  const Ax = 400, Ay = 320, k = 240
  const px = (x: number): number => Ax + x * k
  const py = (y: number): number => Ay - y * k
  parts.push(mech3CLine(px(0) - 22, py(0) + 14, px(0) + 22, py(0) + 14, c31.ink, 2.5))
  parts.push(mech3CPin(px(0), py(0)))
  parts.push(mech3CLine(px(0), py(0), px(0.3), py(0.4), c31.green, 5))
  parts.push(mech3CLine(px(0.3), py(0.4), px(0.7), py(0.1), c31.teal, 4))
  parts.push(mech3CCircle(px(0.3), py(0.4), 5.5, c31.white, c31.ink, 2.4))
  // P at B along (0.8, −0.6) world
  parts.push(mech3FForce(px(0.3), py(0.4), 80, -60, 0.7, c31.orange, 2.8))
  parts.push(mech3CTxt(px(0.7) + 14, 244, 'P = 100 N', 12.5, c31.orange, 'start'))
  parts.push(mech3CTxt(px(0.3) + 24, 204, 'F_link = 100 N', 12.5, c31.tealInk, 'start'))
  // slider block + guides
  parts.push(`<rect x="${px(0.7) - 14}" y="${py(0.1) - 12}" width="28" height="24" fill="${c31.panel}" stroke="${c31.ink}" stroke-width="2"/>`)
  parts.push(mech3CLine(px(0.125), py(0.1) - 22, 660, py(0.1) - 22, c31.ink, 2.5))
  parts.push(mech3CLine(px(0.125), py(0.1) + 22, 660, py(0.1) + 22, c31.ink, 2.5))
  parts.push(mech3CArrow(px(0.7) + 14, py(0.1), px(0.7) + 72, py(0.1), c31.orange, 2.8))
  parts.push(mech3CArrow(px(0.7) - 28, py(0.1) + 22, px(0.7) - 28, py(0.1) + 2, c31.green, 2.6))
  parts.push(mech3CTxt(px(0.7) + 22, 352, 'Q = 80 N', 12.5, c31.orange, 'start'))
  parts.push(mech3CTxt(px(0.7) - 116, 352, 'N = 60 N', 12.5, c31.green, 'start'))
  parts.push(mech3CTxt(px(0) - 16, py(0) + 20, 'A', 13, c31.ink, 'end'))
  parts.push(mech3CTxt(px(0.3) - 12, py(0.4) - 12, 'B', 13, c31.ink, 'end'))
  parts.push(mech3CTxt(px(0.7) - 6, 340, 'C', 13, c31.ink))
  parts.push(mech3CTxt(px(0) + 10, 246, '0.5 m', 12, c31.amber, 'end'))
  parts.push(mech3CTxt(530, 30, 'toggle press: 100 N in, 80 N out', 13, c31.ink))
  return mech3CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the RIGHT half of the three-hinged frame as    */
/* a free body (Ex3: 1200 N at C; C = (600, 800), B = (−600, 800))       */
/* ------------------------------------------------------------------ */
const mech3CSolFrameHalf = (o: { aria: string; load: number; cx: number; cy: number; bx: number; by: number }): string => {
  const W = 520, H = 380
  const k = 60, Bx = 440, By = 300
  const px = (x: number): number => Bx + (x - 6) * k
  const py = (y: number): number => By - y * k
  const kk = 180 / o.load
  const parts: string[] = []
  parts.push(mech3CLine(px(6) - 40, By, px(6) + 40, By, c31.ink, 2.5))
  parts.push(mech3CLine(px(6), py(0), px(6), py(4), c31.teal, 5))
  parts.push(mech3CLine(px(6), py(4), px(3), py(4), c31.teal, 5))
  parts.push(mech3CDot(px(6), py(4), c31.teal, 5))
  parts.push(mech3CPin(px(6), py(0)))
  parts.push(mech3CCircle(px(3), py(4), 6, c31.white, c31.red, 2.4))
  parts.push(mech3CArrow(px(3) + 8, py(4), px(3) + 8 + 120 * (o.load / 1200), py(4), c31.orange, 3))
  parts.push(mech3CTxt(px(3) + 68, py(4) - 28, `${o.load} N`, 13, c31.orange))
  // hinge force on the right half = (−cx, −cy); reaction B = (bx, by)
  parts.push(mech3FForce(px(3), py(4), -o.cx, -o.cy, kk, c31.red, 2.8))
  parts.push(mech3FForce(px(6), py(0), o.bx, o.by, kk, c31.orange, 2.8))
  parts.push(mech3CTxt(40, 240, `C on this half: (−${o.cx}, −${o.cy}) N`, 12.5, c31.red, 'start'))
  parts.push(mech3CTxt(300, 340, `B = (${o.bx < 0 ? '−' : ''}${Math.abs(o.bx)}, ${o.by}) N`, 12.5, c31.orange, 'start'))
  parts.push(mech3CTxt(110, 340, 'ΣM_B: 3·800 + 4·600 − 3600 = 0', 12.5, c31.tealInk, 'start'))
  parts.push(mech3CTxt(px(3) - 14, py(4) - 16, 'C', 13, c31.red, 'end'))
  parts.push(mech3CTxt(px(6) + 14, py(0) - 18, 'B', 13, c31.ink, 'start'))
  return mech3CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: the pulley pin as a particle (Ex5)             */
/* ------------------------------------------------------------------ */
const mech3CSolJoint = (o: { aria: string }): string => {
  const W = 540, H = 340
  const Cx = 240, Cy = 170
  const parts: string[] = []
  parts.push(mech3CDot(Cx, Cy, c31.ink, 5))
  parts.push(mech3CArrow(Cx, Cy, Cx - 130, Cy, c31.green, 3))
  parts.push(mech3CArrow(Cx, Cy, Cx + 72, Cy - 54, c31.teal, 3))
  parts.push(mech3CArrow(Cx, Cy, Cx + 70, Cy + 70, c31.red, 3))
  parts.push(mech3CTxt(170, 138, 'tie AC: 1400 N', 12.5, c31.green, 'end'))
  parts.push(mech3CTxt(336, 100, 'strut BC: (800, 600) N', 12.5, c31.tealInk, 'start'))
  parts.push(mech3CTxt(334, 256, 'rope: (1000, −1000) N', 12.5, c31.red, 'start'))
  parts.push(mech3CTxt(Cx - 12, Cy + 24, 'C', 13, c31.ink, 'end'))
  parts.push(mech3CTxt(240, 316, 'ΣF at the pin: (−1400 + 800 + 1000, 600 − 1000) = (0, 0)', 12.5, c31.tealInk))
  return mech3CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S3 — solution figure: one pliers lever as a free body (Ex1, 40 N)    */
/* ------------------------------------------------------------------ */
const mech3CSolLever = (o: { aria: string; hand: number; jawArm: number }): string => {
  const W = 480, H = 300
  const k = 2200, Hx = 80, Hy = 150
  const Cx = Hx + 0.1 * k, Jx = Cx + o.jawArm * k
  const Q = (o.hand * 0.1) / o.jawArm
  const CyForce = Q - o.hand
  const parts: string[] = []
  parts.push(mech3CLine(Hx, Hy, Jx, Hy, c31.green, 5))
  parts.push(mech3CCircle(Cx, Hy, 5.5, c31.white, c31.ink, 2.4))
  parts.push(mech3CArrow(Hx, Hy, Hx, Hy + 48, c31.orange, 2.8))
  parts.push(mech3CArrow(Jx, Hy, Jx, Hy - 38, c31.red, 2.8))
  parts.push(mech3CArrow(Cx, Hy, Cx, Hy + 40, c31.teal, 2.6))
  parts.push(mech3CTxt(Hx - 30, Hy + 34, `${o.hand} N`, 12.5, c31.orange, 'end'))
  parts.push(mech3CTxt(Jx + 30, Hy - 32, `Q = ${Q} N`, 12.5, c31.red, 'start'))
  parts.push(mech3CTxt(Cx, Hy + 76, `pin C: ${CyForce} N`, 12.5, c31.tealInk))
  parts.push(mech3CTxt((Hx + Cx) / 2, Hy - 28, '0.10 m', 12, c31.amber))
  parts.push(mech3CTxt(Jx + 10, Hy + 36, `${o.jawArm} m`, 12, c31.amber))
  parts.push(mech3CTxt(Hx, Hy - 10, 'H', 13, c31.ink))
  parts.push(mech3CTxt(Cx - 10, Hy - 10, 'C', 13, c31.ink))
  parts.push(mech3CTxt(Jx + 8, Hy - 10, 'J', 13, c31.ink))
  return mech3CSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* THE LESSON                                                          */
/* ================================================================== */
export const lessonMech303: Lesson = {
  id: 'mech-frames-and-machines-multi-force-members',
  number: '3.3',
  title: 'Frames and Machines: Multi-force Members',
  concepts: [
    'frame',
    'machine',
    'multi-force member',
    'two-force member',
    'crown hinge',
    'action-reaction at pins',
    'mechanical advantage',
    'pulley force',
  ],
  objectives: [
    'Apply the two-force test to every member of a structure before drawing its free-body diagram, and name the members that fail it as multi-force members',
    'Disassemble a frame at its pins, draw a free-body diagram for each member, and apply Newton\u2019s third law at every pin',
    'Count unknowns against equations for a frame, and explain why an internal hinge adds exactly one equation',
    'Solve a three-hinged frame member by member and compute the bending moment at a point of a multi-force member',
    'Compute the force a frictionless pulley exerts on its pin as the vector sum of the rope tensions, and carry it into the joint equilibrium equations',
    'Analyse simple machines (pliers, a toggle press, a bell crank) and compute the input-output ratio from the geometry of the moment arms',
  ],
  prerequisites: ['mech-trusses-the-method-of-sections'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Beyond the truss: loads between the pins' },
    {
      kind: 'para',
      text: 'Lessons 3.1 and 3.2 built a beautiful machine: the truss. Straight bars, pinned at their ends, loaded only at the joints — and because of those three facts every bar was a TWO-FORCE member, its two end forces equal, opposite and collinear, so that each bar carried either pure tension or pure compression. The method of joints and the method of sections then turned the whole structure into a sequence of small concurrent-force problems. It is worth pausing on how much the truss assumptions bought: a single number per bar, a single sign per bar, and a joint-by-joint arithmetic that never needed a moment equation at all.',
    },
    {
      kind: 'para',
      text: 'Real structures do not cooperate. A portal frame carries the wind load on the middle of its beam, not at a joint. A pulley bracket holds a pulley whose rope pulls somewhere between the pins. A pair of pliers is pushed at the handles and resists at the jaws — and the pivot is in between. In every one of these a member carries forces at THREE or more points, or a load applied between its pins, and the moment it must sustain at an interior point is no longer zero. Such a member is called a MULTI-FORCE member, and it is the new object of this lesson. The moment machinery of Lesson 2.1 and the third law of Lesson 1.1 now have to be used at every pin, because the joint-by-joint shortcut of the truss no longer suffices.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The one-sentence difference',
      text: 'A truss bar is a two-force member: it carries a single axial force. A frame or machine member is a multi-force member: it carries an axial force, a SHEAR, and a BENDING MOMENT that vary from point to point. Statics can find all three once we draw a free-body diagram for each member and let Newton\u2019s third law pass the pin forces from one body to the next — equal, opposite, and on DIFFERENT bodies.',
    },
    {
      kind: 'para',
      text: 'The plan is short. First we make the two-force test precise and learn to apply it on sight, because every member that passes it collapses to a single unknown and every member that fails it must be drawn as a full rigid body. Second we analyse a FRAME — a structure built of multi-force members that is rigid and at rest — by disassembling it at its pins; the three-hinged frame, with its crown hinge, becomes the lesson\u2019s signature witness and shows a leg carrying 900 N·m of bending. Third we analyse a MACHINE — a frame designed to transmit and modify force, with moving parts — and see that its mechanical advantage is pure geometry. Along the way a pulley bracket and a bent bracket carry the SAME load in two different ways, and the contrast between them is the whole lesson in one picture.',
    },
    /* -------------------------------------------------------------- */
    /* 2. multi-force members defined                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Multi-force members and the two-force test' },
    {
      kind: 'para',
      text: 'We begin with the formal definitions, because everything that follows is an application of them.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Multi-force member and two-force member',
      text: 'A member of a structure is said to be a MULTI-FORCE member if forces act on it at three or more points, or if a load is applied at some point between its pins. A member that is held at exactly two points, by pins or by other members, and that carries no load between those points, is said to be a TWO-FORCE member. Thus a member is a two-force member if and only if the complete list of forces acting on it consists of two forces; otherwise it is a multi-force member. A multi-force member generally carries shear and bending as well as axial force; a straight two-force member carries axial force only.',
    },
    {
      kind: 'para',
      text: 'The definition is deliberately a counting rule, so that it can be applied the instant a structure is inspected. For a bar of a truss the count is two — the pins at its ends — and the bar passes. For the beam of a portal frame with a load in mid-span the count is three — two pins and the load — and it fails. For the handle of a wrench with the hand force at one end, the bolt reaction at the other, and nothing else, the count is two, and the wrench passes (which is why a wrench can be treated as a two-force body when the hand pushes along its length, and a multi-force body when the hand pushes across it). The test is about the FORCES, not the shape: a bent bar with forces at two points only is still a two-force member by the count, and we shall meet exactly that case in the frame below.',
    },
    {
      kind: 'derivation',
      title: 'The two-force member theorem',
      statement: 'Prove that a body held by exactly two forces, with no other loads acting on it, is in equilibrium only when the two forces are equal, opposite, and directed along the line joining their points of application.',
      steps: [
        { label: 'Name the two forces', formula: '\\vec F_1 \\text{ at } A, \\quad \\vec F_2 \\text{ at } B, \\quad \\text{no other loads}', explanation: 'Take moments about $A$. The force $\\vec F_1$ passes through $A$ and has zero arm; only $\\vec F_2$ contributes.' },
        { label: 'Apply the moment equation about A', formula: '\\Sigma M_A = 0 \\;\\Rightarrow\\; d_2 F_2 = 0', explanation: 'Since $F_2$ is not zero, its perpendicular distance $d_2$ from $A$ must be zero: the line of action of $\\vec F_2$ passes THROUGH $A$.' },
        { label: 'Apply the moment equation about B', formula: '\\Sigma M_B = 0 \\;\\Rightarrow\\; d_1 F_1 = 0', explanation: 'By the same argument the line of action of $\\vec F_1$ passes through $B$. Both forces therefore lie on the line $AB$ — they are collinear.' },
        { label: 'Apply the force equation', formula: '\\Sigma \\vec F = \\vec F_1 + \\vec F_2 = \\vec 0', explanation: 'Two collinear forces that sum to zero are equal in magnitude and opposite in sense: the member is in pure tension or pure compression along $AB$.' },
      ],
      result: 'Thus a two-force member in equilibrium carries two forces that are equal, opposite and collinear along the line joining the two points of application: a straight two-force member carries a single axial force, $F$, in tension or compression, and that single number is the only unknown it contributes to any joint it touches.',
    },
    {
      kind: 'para',
      text: 'The theorem is the engine behind the counting rule. When a member passes the test, the two forces it exerts on its neighbours are known in DIRECTION (along the line joining the pins) and only the magnitude is unknown; when a member fails the test, each pin force on it has two unknown components and a moment equation becomes necessary. The practical discipline is therefore a two-pass inspection: walk around the structure once, labelling every member \u201ctwo-force\u201d or \u201cmulti-force\u201d; only then start drawing free-body diagrams, choosing the bodies with the fewest unknowns first.',
    },
    {
      kind: 'list',
      items: [
        'Two-force members you will meet below: the tie $AC$ of the pulley bracket (pin at $A$, pin at $C$, nothing between) and its strut $BC$; both bars of the two-member frame of section 7; the link $BC$ of the toggle press.',
        'Multi-force members you will meet below: the halves of the three-hinged frame the moment a load sits on one of them (two pins plus a load); the bent bracket (a pin, a roller and a load — three points); the handle of the toggle press (a pin, a hand force, a link force — three points); the pulley itself (two rope tensions and the pin force — three points).',
        'A boundary case worth naming: a BENT bar with forces at two points only. It passes the count, its two end forces are collinear along the line joining the pins, yet the member bends wherever its own axis leaves that line. The two-force theorem constrains the END FORCES; it does not say the member is straight.',
      ],
    },
    {
      kind: 'figure',
      caption: 'The left half of the three-hinged frame of the next section as a FREE BODY, cut at the mid-height point (0, 2) of its leg. The pin force A = (−450, −600) N acts at the bottom and the crown-hinge force C = (450, 600) N at the top. The piece below the cut carries the pin force alone, so the cut must transmit an internal force of (450, 600) N — 600 N axial up the leg and 450 N shear across it — AND a couple of 900 N·m. This is the multi-force member\u2019s signature: a force and a couple at every cut, where a truss bar has a force alone.',
      svg: mech3CHalf({ aria: 'Free-body diagram of the left half of a portal frame: a vertical leg from A at the origin to a knee four metres up and a horizontal beam to the crown hinge C three metres across. The pin force at A is minus 450 and minus 600 newtons; the hinge force at C is 450 and 600 newtons; a cut at two metres up the leg shows an internal force of 450 and 600 newtons and a couple of 900 newton metres.' }),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Test first, draw second',
      text: 'The costliest habit in frame analysis is drawing every pin force as two unknown components at every member before testing for two-force status. A straight member pinned at both ends with nothing in between contributes ONE unknown, not two, and treating it as two wastes an equation and usually spoils the moment balance. Apply the test to every member first; write \u201c2F\u201d beside the ones that pass and \u201cMF\u201d beside the ones that fail; then draw.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the frame method                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The frame method: disassemble, then apply the third law' },
    {
      kind: 'para',
      text: 'A FRAME is a structure built of members that may be multi-force members; it is rigid and it is at rest, so every part of it satisfies the rigid-body equilibrium equations of Lesson 2.1. The method of analysis is a direct consequence of that fact: DISASSEMBLE the frame at its pins, draw a free-body diagram for each member (or for each convenient group of members), and write the equilibrium equations for each free body. At every pin that connected two members, Newton\u2019s third law supplies the pair of forces: the force the pin of member 1 exerts on member 2 is equal and opposite to the force member 2 exerts on member 1, and the two forces act on DIFFERENT bodies. This is the cashing-in of Lesson 1.1\u2019s law — the action-reaction pair that the truss method used implicitly, now used explicitly on every pin.',
    },
    {
      kind: 'para',
      text: 'Because the members of a frame may carry loads between their pins, each free body generally needs all three equations — two force balances and a moment balance — and the unknowns accumulate quickly. The accountant\u2019s question must be asked before any algebra: how many unknowns, and how many independent equations? A single rigid body in the plane supplies three equations. Two pins on one rigid body supply four unknown reaction components — one too many, the indeterminate case of Lesson 2.1. A frame made of TWO members joined by an internal hinge supplies six equations (three per member) against four reaction components plus two hinge components — six unknowns. The hinge ADDS one equation net, because the condition that the moment about the hinge vanishes for either half is one more equation than the two hinge components cost. That is why the three-hinged frame is determinate, and why a two-hinged frame is not.',
    },
    {
      kind: 'derivation',
      title: 'Why an internal hinge adds exactly one equation',
      statement: 'Show that a plane frame of $n$ rigid members held by pins with $r$ reaction components in total and $h$ internal pin connections is statically determinate when $3n = r + 2h$, and deduce the role of the hinge.',
      steps: [
        { label: 'Count the equations', formula: '\\text{equations} = 3n', explanation: 'Each of the $n$ members is a rigid body in equilibrium with three independent planar equations: $\\Sigma F_x = 0$, $\\Sigma F_y = 0$, $\\Sigma M = 0$.' },
        { label: 'Count the unknowns', formula: '\\text{unknowns} = r + 2h', explanation: 'The supports contribute $r$ reaction components (a pin 2, a roller 1, a fixed support 3); each internal pin contributes two force components, one pair per connected member with the third law already applied.' },
        { label: 'Set the ledger equal', formula: '3n = r + 2h \\quad \\text{(determinate)}', explanation: 'Equal counts mean the unknowns can be found from statics alone; more unknowns mean indeterminate; fewer mean a mechanism.' },
        { label: 'Read the two-member frame', formula: 'n = 2: \\quad 6 = r + 2h', explanation: 'With two pin supports ($r = 4$) and one internal hinge ($h = 1$) the ledger closes exactly: $6 = 4 + 2$. Remove the hinge and the two members become one rigid body with $n = 1$, $r = 4$: $3 < 4$, indeterminate to the first degree.' },
      ],
      result: 'Thus an internal hinge in a frame adds two unknown force components and three new equations (the second member\u2019s equilibrium), for a net gain of one equation — which is exactly what is needed to make a frame with two pin supports determinate: the condition $\\Sigma M_C = 0$ for either half about the hinge is the extra equation.',
    },
    {
      kind: 'para',
      text: 'The frame method, written as a procedure, has four moves. (1) Identify the two-force members by the test of the previous section and mark their forces as single unknowns along the lines joining their pins. (2) Choose a first body — a member, or the whole frame — with no more than three unknowns; often the whole frame is the right first body, because the internal pin forces do not appear on it and the external reactions can be found directly. (3) Move to a member that contains an internal hinge, write its moment equation ABOUT the hinge so that the hinge force drops out, and solve for the remaining unknown. (4) Pass every pin force to the neighbouring member with its sign reversed, and check the final member with an unused equation — a receipt that the whole analysis is consistent. The three-hinged frame below runs through all four moves with exact integers.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the three-hinged frame witness                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The three-hinged frame: the signature witness' },
    {
      kind: 'para',
      text: 'Consider a portal frame with vertical legs 4 m high at $x = 0$ and $x = 6$, a horizontal beam at the height $y = 4$, and a hinge at the crown $C = (3, 4)$. The feet are pins at $A = (0, 0)$ and $B = (6, 0)$. A horizontal load of 900 N acts at $C$ in the $+x$ direction, applied to the RIGHT half. Every number in the problem is an integer by design, and the ledger reads: two members, six equations; two pins, four reaction components; one hinge, two components; $6 = 4 + 2$. The frame is determinate, and the extra equation is the crown-hinge condition.',
    },
    {
      kind: 'figure',
      caption: 'The three-hinged frame: a portal 6 m wide and 4 m high with pins at A and B and a crown hinge at C = (3, 4), carrying a 900 N horizontal load at C. Split at the crown hinge and take moments about A for the left half and about B for the right half: the hinge force on the left half comes out as C = (450, 600) N and the reactions as A = (−450, −600) N and B = (−450, 600) N. The crown hinge is drawn in red because it is the structure\u2019s extra equation.',
      svg: mech3CFrame({ aria: 'A portal frame six metres wide and four metres high with pinned feet A and B and a crown hinge C at mid-span; a 900 newton horizontal load acts at C; reactions at A are minus 450 and minus 600 newtons and at B minus 450 and plus 600 newtons.' }),
    },
    {
      kind: 'para',
      text: 'Split the frame at the crown hinge. The left half carries the pin reaction $(A_x, A_y)$ at $A$ and the force $(C_x, C_y)$ that the right half exerts on it through the hinge; the right half carries the reaction $(B_x, B_y)$, the force $(−C_x, −C_y)$ that the left half exerts back — the third law — and the 900 N load. Taking moments about $A$ for the left half kills $A_x$ and $A_y$, leaving one equation in the two hinge components; taking moments about $B$ for the right half kills $B_x$ and $B_y$, leaving a second. Two equations, two unknowns, and the geometry does the rest: the hinge at $(3, 4)$ gives the moment arms 3 m horizontally and 4 m vertically about either foot.',
    },
    {
      kind: 'equation',
      latex: '\\Sigma M_A^{\\text{left}} = 3 C_y - 4 C_x = 0, \\qquad \\Sigma M_B^{\\text{right}} = 3 C_y + 4 C_x - 3600 = 0 \\tag{1}',
      note: 'The two crown-hinge equations. The left half has no load, so its hinge force must point along $AC$; the right half supplies the second equation. $3600 = 4 \\times 900$ is the moment of the load about $B$.',
    },
    {
      kind: 'para',
      text: 'From the first equation $C_y = \\tfrac{4}{3} C_x$; substituting into the second, $4 C_x + 4 C_x = 3600$, so $C_x = 450$ N and $C_y = 600$ N. The left half\u2019s force balance then gives $A = (−450, −600)$ N, and the right half\u2019s gives $B = (−450, 600)$ N — note that $B_x = C_x − 900 = −450$, because the load enters the right half\u2019s horizontal balance directly. Three receipts close the books: $\\Sigma F_x = −450 + 900 − 450 = 0$; $\\Sigma F_y = −600 + 600 = 0$; $\\Sigma M_A = 6 \\times 600 − 4 \\times 900 = 0$.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The crown-hinge condition',
      text: 'For a frame with an internal hinge at $C$, the moment of ALL forces acting on either half about $C$ is zero: $\\Sigma M_C^{\\text{left}} = 0$ and $\\Sigma M_C^{\\text{right}} = 0$. Each is a consequence of that half\u2019s equilibrium, and either one may be used as the extra equation that makes a two-pin frame determinate. Written about a SUPPORT pin instead — $\\Sigma M_A$ for the left half — the same condition reads $3 C_y − 4 C_x = 0$ here, and says that the hinge force on an unloaded half points along the line from the support to the hinge.',
    },
    {
      kind: 'para',
      text: 'Now the moment that a truss could never have. The left half carries only two forces — the pin at $A$ and the hinge at $C$ — so by the counting rule it is a two-force member, and indeed $A = (−450, −600)$ and $C = (450, 600)$ are equal, opposite and collinear along the line $AC$ (the ratio $3 : 4$). But the member is BENT: its own axis runs up the leg and along the beam, and leaves the line $AC$ everywhere between the pins. Cut the leg at its mid-height point $(0, 2)$ and consider the piece below the cut. It carries the pin force alone, so the cut must transmit an internal force of $(450, 600)$ N — 600 N of axial compression up the leg and 450 N of shear across it — together with a COUPLE equal to the moment of the pin force about the cut, $|{-2 \\times (-450)}| = 900$ N·m. At the knee $(0, 4)$ the couple has grown to $4 \\times 450 = 1800$ N·m, and the same 1800 N·m is read from the beam side as $3 \\times 600$. A straight bar from $A$ to $C$ would have carried $|A| = 750$ N of pure axial force and ZERO moment at every interior point. The 900 N·m is the whole difference between a frame and a truss.',
    },
    {
      kind: 'example',
      title: 'The three-hinged frame: A(0,0) and B(6,0) pins, crown hinge C(3,4), a 900 N horizontal load at C on the right half. Find the hinge force, the reactions, and the bending moment in the left leg at (0, 2).',
      steps: [
        'Sol. Test the members first: the left half has forces at two points only ($A$ and $C$) — a two-force member by the count; the right half has $B$, $C$ and the load — three points, a multi-force member. So the hinge force on the left half must point along $AC$.',
        'Take moments about $A$ for the left half: $3 C_y − 4 C_x = 0$, so $C_y = \\tfrac{4}{3} C_x$ — the direction $(3, 4)$ of the line $AC$, as the two-force test promised.',
        'Take moments about $B$ for the right half, where the hinge force is $(−C_x, −C_y)$ and the 900 N load acts at $C$: $3 C_y + 4 C_x − 4 \\times 900 = 0$.',
        'Substitute: $4 C_x + 4 C_x = 3600$, hence $C_x = 450$ N and $C_y = 600$ N.',
        'Now the left half\u2019s force balance: $A_x + 450 = 0$ and $A_y + 600 = 0$, so $A = (−450, −600)$ N; the right half\u2019s: $B_x − 450 + 900 = 0$ and $B_y − 600 = 0$, so $B = (−450, 600)$ N.',
        'Check the whole frame: $\\Sigma F_x = −450 + 900 − 450 = 0$, $\\Sigma F_y = −600 + 600 = 0$, $\\Sigma M_A = 6 \\times 600 − 4 \\times 900 = 0$.',
        'Hence the moment at the cut $(0, 2)$ in the left leg is the moment of the pin force about the cut: $M = |{-2 \\times (-450)}| = 900$ N·m, with 600 N axial and 450 N shear across the leg — a multi-force member\u2019s signature.',
      ],
      answer: '$C = (450, 600)$ N, $A = (−450, −600)$ N, $B = (−450, 600)$ N; $M_{(0,2)} = 900$ N·m (1800 N·m at the knee)',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Frames that are not rigid without their supports',
      text: 'Detach the portal frame from its pins and it collapses: two halves joined by one hinge have four degrees of freedom as a mechanism, and only the supports remove them. Such a frame is rigid ONLY WITH its supports, and the honest way to say it is the ledger $3n = r + 2h$: with $n = 2$, $h = 1$ the frame needs $r = 4$ reaction components, which is exactly what two pins supply. A triangle, by contrast, is rigid on its own ($n = 1$ after the joints are made rigid) and needs only $r = 3$. Counting unknowns against equations is not a formality; it tells you whether the structure can stand at all.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the pulley bracket                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The pulley bracket: two two-force members and a rope' },
    {
      kind: 'para',
      text: 'The next witness shows how much the two-force test buys when a frame also contains a pulley. A bracket is pinned to a wall at $A = (0, 0.6)$ and at $B = (0, 0)$; a horizontal tie $AC$ runs from $A$ to the pulley pin at $C = (0.8, 0.6)$, and a strut $BC$ runs from $B$ to the same pin. A rope passes over the frictionless pulley at $C$; one side hangs vertically and the other leaves the pulley horizontally toward $+x$, away from the wall. The rope tension is the same on both sides — the pulley law of Lesson 1.1, true for a frictionless pulley in equilibrium — and here it is 600 N.',
    },
    {
      kind: 'para',
      text: 'Start with the pulley, treated as a body. Two rope tensions act on it, 600 N down along the hanging side and 600 N along $+x$ on the horizontal side, and the pin at $C$ supplies a third force. The pulley is therefore a three-force body, and the pin force must be the negative of the rope resultant. The rope resultant is the VECTOR SUM of the two tensions, $(600, −600)$ N, of magnitude $600\\sqrt{2} = 848.528137$ N, directed at $45°$ below the horizontal. By the third law the pulley pushes its pin — the bracket joint $C$ — with exactly that force. The pulley\u2019s contribution to the bracket is not \u201c600 N\u201d but a 600√2 N force at $45°$, and any analysis that forgets the horizontal component will not close.',
    },
    {
      kind: 'figure',
      caption: 'The pulley bracket. The tie AC (green) and the strut BC (teal) are both two-force members — pinned at each end with nothing between — so each acts along the line joining its pins. The rope exerts (600, −600) N on the pulley pin: a resultant of 600√2 = 848.528137 N at 45°. Joint C then gives F_BC = −1000 N (compression) and F_AC = +1400 N (tension), and the wall reactions follow: A = (−1400, 0) N, B = (800, 600) N.',
      svg: mech3CPulley({ aria: 'A bracket on a wall: pin A high, pin B low, tie AC horizontal to a pulley pin C, strut BC diagonal; a rope over the pulley pulls 600 newtons down and 600 newtons to the right, resultant 848.528137 newtons at 45 degrees; the strut carries 1000 newtons of compression and the tie 1400 newtons of tension.' }),
    },
    {
      kind: 'para',
      text: 'Now test the members. The tie $AC$ is pinned at $A$ and at $C$ with no load between: a two-force member, horizontal, so its force on the joint $C$ is $(−F_{AC}, 0)$ — one unknown. The strut $BC$ is pinned at $B$ and at $C$ with no load between: a two-force member along $BC$, whose length is $\\sqrt{0.8^2 + 0.6^2} = 1.0$ m — a 3-4-5 triangle in disguise — so its force on the joint is $F_{BC}\\,(−0.8, −0.6)$, again one unknown. The joint $C$ is a particle under three forces: the tie, the strut, and the pulley\u2019s $(600, −600)$ N. Two equations, two unknowns, and the vertical equation is already free of the tie because the tie is horizontal.',
    },
    {
      kind: 'equation',
      latex: '\\Sigma F_y: \\; -0.6\\, F_{BC} - 600 = 0 \\;\\Rightarrow\\; F_{BC} = -1000 \\text{ N (C)}, \\qquad \\Sigma F_x: \\; -F_{AC} + 800 + 600 = 0 \\;\\Rightarrow\\; F_{AC} = +1400 \\text{ N (T)} \\tag{2}',
      note: 'The joint equations. The strut\u2019s horizontal push on the joint is $-0.8 \\times (-1000) = +800$ N; the rope adds its own $+600$ N; the tie must pull back with 1400 N. The 600 N in the first equation is the rope\u2019s VERTICAL component — the hanging side.',
    },
    {
      kind: 'para',
      text: 'The strut carries 1000 N of compression and the tie 1400 N of tension. The reactions at the wall follow from the third law applied to each member\u2019s other end: the tie pulls the wall at $A$ toward $+x$ with 1400 N, so $A = (−1400, 0)$ N; the strut pushes the wall at $B$ along its own direction, $B = 1000\\,(0.8, 0.6) = (800, 600)$ N. The receipts close: $\\Sigma F_x = −1400 + 800 + 600 = 0$ and $\\Sigma F_y = 600 − 600 = 0$, and the whole bracket has zero moment about $B$: $0.6 \\times 1400 − 0.6 \\times 600 − 0.8 \\times 600 = 840 − 360 − 480 = 0$. Both straight members carry pure axial force; neither bends; the frame has routed an 848.528137 N oblique load through two straight bars without a single bending moment.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The pulley force is the vector sum — both components',
      text: 'The commonest slip in pulley problems is to carry only the hanging tension into the bracket, as if the rope\u2019s other side did not exist. Do that here and the horizontal equation reads $−F_{AC} + 800 = 0$, giving $F_{AC} = 800$ N — but then the joint carries a residual of 600 N in the $+x$ direction and is NOT in equilibrium. The pulley is a three-force body; its pin feels the resultant of BOTH tensions, 600√2 N at 45°, and that resultant — both components — is what the joint must balance. When the two rope sides are parallel the resultant is a simple sum (both sides vertical give $2T$ straight down); when they are at right angles it is $T\\sqrt{2}$; in general it is the diagonal of the tension rectangle.',
    },
    {
      kind: 'example',
      title: 'The pulley bracket: A(0, 0.6) and B(0, 0) pins on a wall, tie AC and strut BC meeting at the pulley pin C(0.8, 0.6); a 600 N rope hangs vertically on one side and leaves horizontally on the other. Find the member forces and the wall reactions.',
      steps: [
        'Sol. Pulley first: a frictionless pulley has equal tensions on both sides, 600 N; the two sides pull the pulley $(0, −600)$ N and $(600, 0)$ N, so the pin force on the pulley is their negative and the pulley pushes the joint $C$ with $(600, −600)$ N — magnitude $600\\sqrt{2} = 848.528137$ N at $45°$.',
        'Test the members: $AC$ is pinned at both ends with nothing between — two-force, horizontal; $BC$ is pinned at both ends with nothing between — two-force along $BC$, with $|BC| = \\sqrt{0.64 + 0.36} = 1.0$ m and direction cosines $(0.8, 0.6)$.',
        'Draw the joint $C$ as a particle with three forces: the tie $(−F_{AC}, 0)$, the strut $F_{BC}(−0.8, −0.6)$, the pulley $(600, −600)$.',
        'Now, $\\Sigma F_y = 0$: $−0.6 F_{BC} − 600 = 0$, so $F_{BC} = −1000$ N — negative, so the strut is in COMPRESSION, pushing the joint up and to the right with $(800, 600)$ N.',
        'So, $\\Sigma F_x = 0$: $−F_{AC} + 800 + 600 = 0$, so $F_{AC} = +1400$ N — tension; the tie pulls the joint back toward the wall.',
        'Check the reactions by the third law: $A = (−1400, 0)$ N, $B = (800, 600)$ N; the whole bracket closes with $\\Sigma F = (−1400 + 800 + 600, \\; 600 − 600) = (0, 0)$ and $\\Sigma M_B = 840 − 360 − 480 = 0$.',
        'Hence $F_{BC} = 1000$ N (C), $F_{AC} = 1400$ N (T), $A = (−1400, 0)$ N, $B = (800, 600)$ N — and neither straight member bends.',
      ],
      answer: '$F_{BC} = -1000$ N (C), $F_{AC} = +1400$ N (T), $A = (-1400, 0)$ N, $B = (800, 600)$ N; the pulley pin carries $600\\sqrt{2} = 848.528137$ N',
    },
    /* -------------------------------------------------------------- */
    /* 6. the bent bracket contrast                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The bent bracket: the same load, one multi-force member' },
    {
      kind: 'para',
      text: 'Remove the strut and the pulley\u2019s frame and the lesson\u2019s core insight appears. Replace the bracket by a single BENT member that runs from a roller at $B = (0, 0)$ up to a pin at $A = (0, 0.6)$ and then horizontally to $C = (0.8, 0.6)$, and hang the SAME load at $C$ — the pulley\u2019s $(600, −600)$ N. The member now has forces at three points: the roller at $B$, the pin at $A$, and the load at $C$. It is a multi-force member by the count, and it must be drawn as one rigid body with all three forces on it.',
    },
    {
      kind: 'figure',
      caption: 'The bent bracket: the SAME (600, −600) N load applied to one bent member B → A → C, held by a roller at B (horizontal reaction) and a pin at A. Taking moments about A gives Bx = 800 N; the force balances give Ax = −1400 N and Ay = 600 N; and the member must resist a couple of 0.8 × 600 = 480 N·m at the corner A. The two-force bracket of the previous figure carried this load axially; the bent member must bend.',
      svg: mech3CBent({ aria: 'A bent bracket on a wall: a roller at the bottom B, a pin at A above it, a horizontal arm to C; a load of 600 newtons right and 600 newtons down at C; reactions at A minus 1400 and 600 newtons and at B 800 newtons; a couple of 480 newton metres at the corner.' }),
    },
    {
      kind: 'para',
      text: 'Take moments about $A$: the pin forces drop out, the roller force $B_x$ acts 0.6 m below $A$, and the load\u2019s vertical component acts 0.8 m to the right of $A$ (its horizontal component passes through $A$\u2019s height and has zero arm). So $0.6 B_x − 0.8 \\times 600 = 0$ and $B_x = 800$ N — the roller pushes the member away from the wall. The horizontal balance gives $B_x + A_x + 600 = 0$, so $A_x = −1400$ N; the vertical balance gives $A_y = 600$ N. And the design moment at the corner $A$ is the moment of the load about $A$, $0.8 \\times 600 = 480$ N·m, falling linearly to 240 N·m half-way down the leg at $(0, 0.3)$ and to zero at the roller. The member bends everywhere between the load and the roller, and most at the corner.',
    },
    {
      kind: 'para',
      text: 'Compare the two structures. Same load, same point of application, same wall. The two-force bracket routed the load through two straight bars — 1400 N of tension in the tie, 1000 N of compression in the strut, zero bending anywhere. The bent bracket needs a 480 N·m couple at its corner and a bending diagram along its leg, because a single member cannot carry a force at three points by axial action alone. A designer chooses between the two by asking which is cheaper: an extra bar, or a member strong enough in bending. The statics is the same in both cases; the DIFFERENCE is entirely in whether the members pass the two-force test.',
    },
    {
      kind: 'example',
      title: 'The bent bracket: one member B(0,0) → A(0,0.6) → C(0.8,0.6), a roller at B against the wall and a pin at A, with the load (600, −600) N at C. Find the reactions and the design moment at A.',
      steps: [
        'Sol. One member, three forces — a multi-force member; draw the whole thing as one free body with $B_x$ horizontal (roller), $(A_x, A_y)$ at the pin, and the load at $C$.',
        'Take moments about $A$: $0.6 B_x − 0.8 \\times 600 + 0 \\times 600 = 0$ — the horizontal component of the load has zero arm about $A$ because it acts at $A$\u2019s height.',
        'So, $B_x = 480 / 0.6 = 800$ N, pushing the member away from the wall.',
        'Now, $\\Sigma F_x = 0$: $800 + A_x + 600 = 0$, so $A_x = −1400$ N; $\\Sigma F_y = 0$: $A_y − 600 = 0$, so $A_y = 600$ N.',
        'Check with $\\Sigma M_B$: $0.6 \\times 1400 − 0.6 \\times 600 − 0.8 \\times 600 = 840 − 360 − 480 = 0$.',
        'Hence the design moment at the corner is the moment of the load about $A$: $M_A = 0.8 \\times 600 = 480$ N·m — with 240 N·m at $(0, 0.3)$ and zero at the roller.',
      ],
      answer: '$B_x = 800$ N, $A = (-1400, 600)$ N, $M_A = 480$ N·m at the corner',
    },
    /* -------------------------------------------------------------- */
    /* 7. frames that are really trusses                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Frames that turn out to be trusses' },
    {
      kind: 'para',
      text: 'The two-force test also tells you when a structure dressed as a frame is really a truss. Take two straight members from $A = (0, 0)$ and $B = (6, 0)$ to a common pin at $C = (3, 4)$, pin the feet, and hang 1000 N at $C$. Each member is pinned at both ends with nothing between, so each is a two-force member along its own length — direction cosines $(∓3/5, 4/5)$ from $C$ toward the feet — and the joint $C$ is a particle with three forces. By symmetry the two member forces are equal; the vertical balance reads $-2 \\times \\tfrac{4}{5} F − 1000 = 0$, so $F = −625$ N in each member: compression, as the load squeezes the A-frame. The reactions follow from the third law, $A = (375, 500)$ N and $B = (−375, 500)$ N, and the receipts close: $\\Sigma F_y = 500 + 500 − 1000 = 0$ and $\\Sigma M_A = 6 \\times 500 − 3 \\times 1000 = 0$. The method of joints of Lesson 3.1 was never anything but the frame method applied to a structure whose every member passes the two-force test; the frame method is the general case, and the joint method is its special case.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A test worth doing twice',
      text: 'Apply the two-force test BEFORE drawing any free-body diagram, and apply it again AFTER the loads are known: a member that would be two-force under one loading may be a multi-force member under another. The left half of the portal frame was a two-force member (bent, but two forces) under the load at the crown; move that load onto the leg and the same member becomes a three-force body with a different hinge force. The classification belongs to the member UNDER A GIVEN LOADING, not to the member once and for all.',
    },
    /* -------------------------------------------------------------- */
    /* 8. machines                                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Machines: frames designed to change force' },
    {
      kind: 'para',
      text: 'A MACHINE is a frame that is designed to transmit and modify force — and, unlike the structures above, its parts are meant to MOVE. The handle turns, the slider travels, the jaws close. Statics still applies at every instant, because we analyse the machine HELD at one position: the same disassembly, the same third-law pairs at the pins, the same equilibrium equations. What changes is the question: not \u201cwhat does each member carry?\u201d but \u201cwhat is the ratio of the output force to the input force?\u201d That ratio is the MECHANICAL ADVANTAGE, and — this is the honest lesson of the toggle press — it is fixed by geometry alone.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Machine and mechanical advantage',
      text: 'A machine is said to be a frame that is designed to transmit and modify a force, with parts intended to move relative to one another. Its mechanical advantage at a given position is the ratio of the magnitude of the output force $Q$ it exerts to the magnitude of the input force $P$ supplied to it, $MA = Q / P$. For a machine in equilibrium the ratio follows from the moment arms: $MA = Q/P = (\\text{arm of } P) / (\\text{arm of } Q)$ about the pivot of a lever, and more generally from the equilibrium equations of its members. A machine transmits force; a frame carries it.',
    },
    {
      kind: 'para',
      text: 'The pliers are the simplest machine with a bent member. Two levers cross at a pivot $C$; the hand squeezes the handles with 50 N at a distance of 0.10 m from the pivot, and the jaws grip a nail at a distance of 0.02 m. Each lever is a three-force body — hand, pivot, jaw — so the two-force test fails for both, and each is drawn as a rigid body. Taking moments about the pivot for one lever, $50 \\times 0.10 = Q \\times 0.02$, so $Q = 250$ N: the mechanical advantage is $0.10 / 0.02 = 5$. The pivot itself carries the vector sum of the hand force and the jaw force on that lever, $250 − 50 = 200$ N, and the lever carries a bending moment that rises from zero at the jaw to a maximum at the pivot — a multi-force member in the fullest sense.',
    },
    {
      kind: 'para',
      text: 'The toggle press shows the other side of the coin. A handle $AB$ of length 0.5 m is pinned at $A$; the hand pushes at $B$ with $P = 100$ N perpendicular to the handle; a link $BC$, also 0.5 m long and perpendicular to the handle, carries the motion to a slider that moves horizontally along $+x$. The handle is a three-force body (pin, hand, link); the link is a two-force member; the slider is a three-force body (link, guide, workpiece). Because the link is perpendicular to the handle, the two moment arms about $A$ are EQUAL, $0.5 = 0.5$, and the handle\u2019s moment balance gives $F_{\\text{link}} \\times 0.5 = 100 \\times 0.5$, so $F_{\\text{link}} = 100$ N — no gain at all. The link is a 3-4-5 member, so the force it delivers to the slider has components $0.8 \\times 100 = 80$ N along the slide and $0.6 \\times 100 = 60$ N across it; the guide takes the 60 N and the workpiece feels $Q = 80$ N. A mechanical advantage of $0.8$: an honest DISadvantage at this wide-open geometry.',
    },
    {
      kind: 'figure',
      caption: 'Two machines. Left: the pliers — a 50 N hand force at 0.10 m from the pivot balances a 250 N jaw force at 0.02 m; ratio 5. Right: the toggle press — the handle AB and the link BC are both 0.5 m and perpendicular, so the hand\u2019s 100 N passes through the link unchanged; the 3-4-5 link delivers 80 N along the slide and 60 N across it, which the guide takes. The press\u2019s famous gain appears only when the handle and link close up toward a straight line.',
      svg: mech3CMachines({ aria: 'Left: pliers with a pivot, handles 0.10 metres long pushed with 50 newtons and jaws 0.02 metres long resisting with 250 newtons. Right: a toggle press with a 0.5 metre handle pinned at A, a perpendicular 0.5 metre link to a slider; 100 newtons in, 80 newtons along the slide, 60 newtons taken by the guide.' }),
    },
    {
      kind: 'para',
      text: 'Why is a toggle press called a press, then? Because the ratio depends on the GEOMETRY, and the geometry changes as the handle swings. Write the angle between the handle and the link as $\\theta$: the link\u2019s moment arm about $A$ is $0.5 \\sin\\theta$, which equals the hand\u2019s arm only at $\\theta = 90°$. As the handle closes and $\\theta$ approaches zero — handle and link nearly in line, the singular geometry near the end of the stroke — the link\u2019s arm shrinks, and for the SAME 100 N hand force the link force grows without bound: $F_{\\text{link}} = 100 \\times 0.5 / (0.5 \\sin\\theta) = 100 / \\sin\\theta$. That is the toggle: the gain lives near the singular position, where the arms nearly vanish, and at the open position of our witness it is simply not there. A machine\u2019s ratio is geometry, not magic — and the same geometry that gives the gain also decides how far the slider moves for a given handle travel.',
    },
    {
      kind: 'derivation',
      title: 'The lever ratio of a machine',
      statement: 'For a lever pivoted at $C$ with an input force $P$ perpendicular to the lever at distance $a$ and an output force $Q$ perpendicular to it at distance $b$ on the other side, derive the mechanical advantage from equilibrium.',
      steps: [
        { label: 'Draw the lever as a three-force body', formula: '\\vec P \\text{ at } A, \\quad \\vec Q \\text{ at } B, \\quad \\vec R \\text{ at the pivot } C', explanation: 'The lever fails the two-force test (three forces), so it is drawn as a rigid body with the pivot reaction $\\vec R$ unknown in both components.' },
        { label: 'Take moments about the pivot', formula: '\\Sigma M_C = P a - Q b = 0', explanation: 'The pivot force has zero arm about $C$ and disappears; only the two applied forces remain.' },
        { label: 'Solve for the ratio', formula: '\\frac{Q}{P} = \\frac{a}{b}', explanation: 'The mechanical advantage is the ratio of the moment arms — a pure geometry statement, independent of the forces themselves.' },
        { label: 'Recover the pivot force', formula: '\\vec R = -(\\vec P + \\vec Q)', explanation: 'The force balance gives the pivot force as the negative vector sum; for the pliers $R = 250 - 50 = 200$ N along the jaw direction.' },
      ],
      result: 'Thus $Q / P = a / b$: a machine built on a lever multiplies force by the ratio of the arm of the input to the arm of the output, and the pivot carries the vector sum of the two. For the pliers $a/b = 0.10/0.02 = 5$; for the toggle press at $90°$ the ratio is $0.8$, and only the closing geometry raises it.',
    },
    {
      kind: 'example',
      title: 'Machines: (a) pliers with a 0.10 m handle arm and a 0.02 m jaw arm squeezed with 50 N; (b) the toggle press with handle AB and link BC both 0.5 m and perpendicular, P = 100 N at B. Find the output force of each and the reactions at the pivot, the guide and the pin.',
      steps: [
        'Sol. (a) Each lever of the pliers has three forces — hand, pivot, jaw — so it is a multi-force member; take moments about the pivot $C$ so that the pivot force drops out.',
        'Now, $50 \\times 0.10 = Q \\times 0.02$, so $Q = 250$ N; the mechanical advantage is $0.10/0.02 = 5$.',
        'The pivot carries $\\vec R = -(\\vec P + \\vec Q)$ on that lever, which along the jaw direction is $250 − 50 = 200$ N.',
        '(b) The handle $AB$: three forces (pin $A$, hand at $B$, link at $B$) — multi-force; the link $BC$: two pins, nothing between — two-force along $BC$. Take moments about $A$: the hand\u2019s arm is 0.5 m; the link is perpendicular to the handle, so its arm about $A$ is also 0.5 m.',
        'So, $F_{\\text{link}} \\times 0.5 = 100 \\times 0.5$ and $F_{\\text{link}} = 100$ N — the hand force passes through unchanged at this geometry.',
        'The slider: the link pushes along $BC$ with direction cosines $(0.8, 0.6)$; the slide takes $Q = 0.8 \\times 100 = 80$ N and the guide takes $N = 0.6 \\times 100 = 60$ N across it.',
        'Check the slider: $(80, −60) + (0, 60) + (−80, 0) = (0, 0)$.',
        'Hence the pliers deliver $Q = 250$ N (ratio 5) and the press $Q = 80$ N (ratio 0.8) with guide reaction 60 N — the ratio is geometry, not magic.',
      ],
      answer: '(a) $Q = 250$ N, ratio 5, pivot force 200 N; (b) $F_{\\text{link}} = 100$ N, $Q = 80$ N, $N = 60$ N',
    },
    /* -------------------------------------------------------------- */
    /* 9. the witness census                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The witness census' },
    {
      kind: 'para',
      text: 'Every structure of this lesson has been solved twice — by the prose and by an independent exact-arithmetic check — and the results agree to the last digit. The table collects them so that the pattern can be read at a glance: the frame\u2019s integer reactions, the pulley bracket\u2019s axial members against the bent bracket\u2019s couple, the truss in disguise, and the two machines. Numbers in the same row are the SAME load carried by DIFFERENT structures; read across the rows and the lesson\u2019s claim is visible without a single equation.',
    },
    {
      kind: 'table',
      caption: 'The witness census — every value recomputed by exact rational equilibrium (ΣFx, ΣFy, ΣM) before the prose was written',
      head: ['Structure', 'Load', 'Hinge or joint force', 'Reactions', 'Member forces / moments'],
      rows: [
        ['Three-hinged portal frame, 900 N (+x) at C', '$(900, 0)$ N at $(3, 4)$', '$C = (450, 600)$ N', '$A = (−450, −600)$ N, $B = (−450, 600)$ N', 'left leg: 900 N·m at $(0, 2)$, 1800 N·m at the knee'],
        ['Pulley bracket, 600 N rope at 90°', '$600\\sqrt{2} = 848.528137$ N at $45°$', '$F_{BC} = −1000$ N (C)', '$A = (−1400, 0)$ N, $B = (800, 600)$ N', '$F_{AC} = +1400$ N (T); no bending in either bar'],
        ['Bent bracket, the SAME load', '$(600, −600)$ N at $C$', '— (one member)', '$B_x = 800$ N, $A = (−1400, 600)$ N', 'couple 480 N·m at the corner, 240 N·m at $(0, 0.3)$'],
        ['Two-member frame, 1000 N at C', '$(0, −1000)$ N at $(3, 4)$', '$F = −625$ N (C) each', '$A = (375, 500)$ N, $B = (−375, 500)$ N', 'both members two-force — a truss in disguise'],
        ['Pliers, 50 N hand', '$50$ N at $0.10$ m', '$Q = 250$ N at $0.02$ m', 'pivot 200 N', 'ratio 5; each lever a multi-force member'],
        ['Pulley bracket, both rope sides vertical, 1200 N', '$(0, -1200)$ N at $C$', '$F_{BC} = -2000$ N (C)', '$A = (-1600, 0)$ N, $B = (1600, 1200)$ N', '$F_{AC} = 1600$ N (T); no horizontal rope component'],
        ['Toggle press, P = 100 N', '$100$ N at $B$, arm $0.5$ m', '$F_{\\text{link}} = 100$ N', 'pin $A$ by force balance', '$Q = 80$ N along the slide, $N = 60$ N on the guide'],
      ],
    },
    /* -------------------------------------------------------------- */
    /* 10. terms + formula cards                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Terms and formulas to carry forward' },
    {
      kind: 'terms',
      items: [
        { term: 'frame', def: 'A structure built of members that may be multi-force members, rigid and at rest; analysed by disassembling it at its pins, drawing a free-body diagram for each member, and applying Newton\u2019s third law at every pin. A frame may be rigid only together with its supports — count unknowns against equations before solving.' },
        { term: 'machine', def: 'A frame designed to transmit and modify force, with parts intended to move relative to one another; analysed at one held position with the same equilibrium equations. Its mechanical advantage is the ratio of output force to input force and is fixed by the geometry of the moment arms.' },
        { term: 'multi-force member', def: 'A member with forces acting at three or more points, or with a load applied between its pins. It carries axial force, shear and a bending moment that vary from point to point; each of its pins contributes two unknown force components unless a moment equation removes them.' },
        { term: 'two-force member', def: 'A member held at exactly two points with no load between them: its two forces are equal, opposite and collinear along the line joining the points of application, so it carries a single axial force — tension or compression — and contributes ONE unknown to any joint it touches. A bent bar with two forces passes the test but still bends where its axis leaves that line.' },
        { term: 'crown hinge (three-hinged frame)', def: 'An internal pin at the crown of a two-member frame. It adds two force components and three equations — the second member\u2019s equilibrium — for a net gain of one equation, which is exactly what makes a frame with two pin supports determinate: $\\Sigma M_C = 0$ for either half.' },
        { term: 'action-reaction at pins', def: 'Newton\u2019s third law applied at a pin that connects two members: the force the pin of one member exerts on the other is equal in magnitude, opposite in direction, and acts on a DIFFERENT body. Drawing the pair with a single symbol and reversing its sign on the neighbouring free-body diagram is the whole bookkeeping of the frame method.' },
        { term: 'mechanical advantage', def: 'The ratio $MA = Q/P$ of the output force a machine exerts to the input force supplied to it. For a lever in equilibrium $MA = a/b$, the ratio of the moment arms; for a toggle press the ratio depends on the opening angle and grows without bound only near the singular, nearly-straight geometry.' },
        { term: 'pulley force', def: 'The force a frictionless pulley exerts on its pin: the VECTOR SUM of the two rope tensions (equal on both sides). Both components must be carried into the bracket\u2019s joint equations — $2T$ when the sides are parallel, $T\\sqrt{2}$ when they are at right angles.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The two-force test',
      latex: '\\text{forces at exactly two points, no load between} \\;\\Leftrightarrow\\; \\text{two-force member}: \\; \\vec F_1 = -\\vec F_2 \\text{ along } AB',
      note: 'Pass: one unknown per member (axial). Fail: a multi-force member — two unknowns per pin plus a moment equation.',
    },
    {
      kind: 'formula',
      name: 'Moment about a pin (kills its reaction)',
      latex: '\\Sigma M_A = \\sum_i \\big( (x_i - x_A) F_{iy} - (y_i - y_A) F_{ix} \\big) + \\sum M_{\\text{couples}} = 0',
      note: 'The frame method\u2019s favourite equation: taken about a pin or a hinge, that pin\u2019s two force components never appear. Left half about A: 3·600 − 4·450 = 0.',
    },
    {
      kind: 'formula',
      name: 'The crown-hinge condition',
      latex: '\\Sigma M_C^{\\text{left}} = 0, \\qquad \\Sigma M_C^{\\text{right}} = 0, \\qquad 3n = r + 2h',
      note: 'An internal hinge is one extra equation net (two unknowns, three new equations). For two members with two pin supports: 6 = 4 + 2 — determinate.',
    },
    {
      kind: 'formula',
      name: 'The pulley force as a vector sum',
      latex: '\\vec F_{\\text{pin}} = -(\\vec T_1 + \\vec T_2), \\qquad |\\vec T_1| = |\\vec T_2| = T \\;\\text{(frictionless)}',
      note: 'Right-angle sides: $T\\sqrt{2}$ at 45° (600√2 = 848.528137 N). Parallel sides: 2T. Both components enter the joint equations.',
    },
    {
      kind: 'formula',
      name: 'The machine ratio (mechanical advantage)',
      latex: 'MA = \\frac{Q}{P} = \\frac{a}{b} \\quad \\text{(lever arms about the pivot)}, \\qquad \\vec R_{\\text{pivot}} = -(\\vec P + \\vec Q)',
      note: 'Pliers 0.10/0.02 = 5; the toggle press at 90° gives 0.8 — the gain appears only as the handle and link approach a straight line.',
    },
    {
      kind: 'formula',
      name: 'The bending moment at a cut of a multi-force member',
      latex: 'M_{\\text{cut}} = \\Sigma M_{\\text{cut}} (\\text{all forces on ONE side of the cut}), \\qquad M_{(0,2)} = |{-2 A_x}| = 900 \\text{ N·m}',
      note: 'A truss bar gives zero at every interior cut; a frame member gives a force AND a couple at every cut.',
    },
    /* -------------------------------------------------------------- */
    /* 11. exam corner                                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exam corner: how frame and machine problems are graded' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Five laws for the frames-and-machines question',
      text: '(1) TEST EVERY MEMBER for two-force status before drawing its free-body diagram — a straight member pinned at both ends with nothing between is ONE unknown along the line joining the pins, and the examiner awards the mark for saying so. (2) Apply the THIRD LAW at every pin: equal, opposite, on different bodies — one symbol, reversed sign on the neighbouring diagram; never draw two \u201cindependent\u201d pin forces at one pin. (3) COUNT unknowns against equations before solving: three per rigid body; two pins on one body is indeterminate unless an internal hinge adds the equation $\\Sigma M_C = 0$. (4) The MACHINE\u2019S ratio is geometry, not magic — moments about the pivot give $Q/P = a/b$, and a press that looks powerful may be a disadvantage when wide open. (5) The PULLEY\u2019S pin force is the vector sum of both rope tensions, and both components go into the joint equations; a joint that does not close is the tell that one of them was dropped.',
    },
    {
      kind: 'para',
      text: 'Marks follow the recipe. The labelled free-body diagrams — one per member, with the two-force members already reduced to single unknowns — carry the first mark and survive even when the algebra slips. The moment equation taken about the hinge or the pin that kills two unknowns is the second; the back-substitution through the third law is the third; the unused equation as a receipt ($\\Sigma F_x = −450 + 900 − 450 = 0$, or $\\Sigma M_B = 840 − 360 − 480 = 0$) is the fourth. State the BENDING MOMENT at the requested point with its sign and units: a frame question that asks for \u201cthe moment in the leg\u201d wants the moment of the forces on ONE side of the cut about the cut, 900 N·m here, not the axial force and not the hinge force. And when a question says \u201cpulley\u201d, write the tension on both sides before anything else — it costs one line and saves the whole problem.',
    },
    /* -------------------------------------------------------------- */
    /* 12. quiz                                                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A member of a structure is a multi-force member when —',
          options: [
            'it carries forces at exactly two points and nothing between them',
            'its shape is bent, even if forces act at only two points',
            'it carries pure axial force in tension or compression',
            'forces act on it at three or more points, or a load is applied between its pins',
          ],
          answer: 3,
          explain: 'The counting rule: three or more points of application, or a load between the pins — option (d). Such a member carries shear and bending as well as axial force. Option (a) is the two-force member\u2019s definition. Option (b) is a trap: a bent bar with only two forces PASSES the count (its end forces are collinear along the line joining the pins) even though it bends internally — shape is not the test, forces are. Option (c) describes what a two-force member carries, the very property a multi-force member loses.',
        },
        {
          q: 'For a member in equilibrium under exactly two forces, the two forces are —',
          options: [
            'equal in magnitude and perpendicular to the line joining their points of application',
            'equal in magnitude, with directions that depend on the member\u2019s shape',
            'equal, opposite and collinear along the line joining their points of application',
            'opposite in direction but generally different in magnitude',
          ],
          answer: 2,
          explain: 'Taking moments about each point of application in turn forces each line of action through the other point, so the forces are collinear along $AB$; the force balance then makes them equal and opposite — option (c). Option (a) has the wrong direction; a perpendicular force could not have zero moment about the other pin. Option (b) is false — the theorem says nothing about shape: the end forces lie along $AB$ whether the bar is straight or bent. Option (d) violates $\\Sigma \\vec F = 0$.',
        },
        {
          q: 'A frame held by two pin supports (four reaction unknowns) is made determinate by an internal hinge at its crown because the hinge —',
          options: [
            'adds one equation net: two new force components but three new member equations, so the ledger closes at 6 = 4 + 2',
            'removes one of the pin supports\u2019 reaction components',
            'doubles the number of members without adding unknowns',
            'makes the frame rigid without any supports at all',
          ],
          answer: 0,
          explain: 'Each of the two members supplies three equations (six in all) against four reaction components plus two hinge components (six unknowns): $3n = r + 2h$ reads $6 = 4 + 2$ — option (a). The hinge\u2019s own extra condition is $\\Sigma M_C = 0$ for either half. Option (b) is false — the supports are untouched. Option (c) miscounts: doubling members adds unknowns too. Option (d) inverts the truth — the two-hinged frame is a mechanism without its supports; it is rigid only WITH them.',
        },
        {
          q: 'The force a frictionless pulley in equilibrium exerts on its pin equals —',
          options: [
            'the tension in either side of the rope',
            'the vector sum of the tensions in the two sides of the rope',
            'twice the tension in the rope, whatever the angle between the sides',
            'zero, because the two tensions cancel',
          ],
          answer: 1,
          explain: 'The pulley is a three-force body; its pin force balances BOTH tensions, so it is their vector sum — option (b). With the sides at right angles and $T = 600$ N that is $600\\sqrt{2} = 848.528137$ N at $45°$. Option (a) ignores a side. Option (c) is true only when the two sides are parallel (both hanging: $2T$ straight down). Option (d) confuses the net force on the ROPE (which is balanced by the pulley\u2019s reaction) with the force on the pin, which is not zero unless the rope tensions cancel — impossible for a rope that wraps the pulley.',
        },
        {
          q: 'The mechanical advantage of a simple machine held in equilibrium —',
          options: [
            'depends on the material the machine is made of',
            'is always greater than one, which is why it is called an advantage',
            'equals the input force divided by the output force',
            'is fixed by geometry — the ratio of the moment arms of the output and input forces about the pivot',
          ],
          answer: 3,
          explain: 'For a lever in equilibrium, moments about the pivot give $P a = Q b$, so $Q/P = a/b$ — the ratio of the arms, pure geometry — option (d). The pliers give $0.10/0.02 = 5$; the toggle press at $90°$ gives $0.8$, a DISadvantage. Option (a) is wrong — statics never asks the material. Option (b) is false by the toggle press. Option (c) inverts the ratio.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 13. graded exercises (15, L1–L6, full Cengage chains)            */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — frames and machines',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Four members are inspected: (i) a straight bar pinned at both ends with no load between; (ii) a bar pinned at both ends with a load at its mid-point; (iii) a pulley with a rope on two sides and a pin at its centre; (iv) a bent bar held by a pin at each end with nothing between. Classify each as two-force or multi-force. Then squeeze pliers with a 40 N hand force on a 0.10 m handle arm against a jaw arm of 0.02 m, and find the jaw force.',
              solution: [
                'Sol. Apply the counting rule to each: (i) forces at exactly two points — TWO-FORCE; (ii) two pins plus a load between them — MULTI-FORCE; (iii) two rope tensions plus the pin force — three points, MULTI-FORCE; (iv) forces at two points only — TWO-FORCE by the count, though it bends where its axis leaves the line joining the pins.',
                'Now, the pliers: each lever has three forces (hand, pivot, jaw), so it is a multi-force member; take moments about the pivot $C$ so that the pivot force drops out.',
                'Compute: $40 \\times 0.10 = Q \\times 0.02$, so $Q = 4 / 0.02 = 200$ N.',
                'Check the ratio: $Q / P = 0.10 / 0.02 = 5$, and $5 \\times 40 = 200$ N — the geometry decides, not the hand.',
                'Hence (i) and (iv) are two-force, (ii) and (iii) multi-force, and the jaw force is 200 N.',
              ],
              answer: '(i) two-force, (ii) multi-force, (iii) multi-force, (iv) two-force (bent); $Q = 40 \\times 0.10 / 0.02 = 200$ N',
              figures: [
                {
                  caption: 'One pliers lever as a free body: the 40 N hand force at the 0.10 m handle arm, the 200 N jaw force at the 0.02 m jaw arm, and the 160 N pivot force — a multi-force lever in equilibrium (ΣM about the pivot, then ΣF for the pin).',
                  svg: mech3CSolLever({ aria: 'A straight lever with the hand force of 40 newtons down at the left end, a pivot 0.10 metres along carrying 160 newtons, and a jaw force of 200 newtons up at 0.02 metres beyond the pivot.', hand: 40, jawArm: 0.02 }),
                },
              ],
            },
            {
              q: 'The same pliers are redesigned with a jaw arm of 0.025 m (the handle arm stays 0.10 m). With a 50 N hand force, find the new jaw force and the new ratio, and explain the trade-off in words.',
              solution: [
                'Sol. Each lever is again a three-force body; take moments about the pivot $C$.',
                'Now, $50 \\times 0.10 = Q \\times 0.025$, so $Q = 5 / 0.025 = 200$ N.',
                'The ratio is $0.10 / 0.025 = 4$ — down from 5 with the shorter jaw.',
                'So, the trade-off is geometry: lengthening the jaw arm lowers the force ratio (the jaw moves further for the same handle travel, but squeezes less hard).',
                'Hence $Q = 200$ N and the mechanical advantage is 4.',
              ],
              answer: '$Q = 50 \\times 0.10 / 0.025 = 200$ N; ratio 4',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Solve the three-hinged portal frame of the lesson (A(0,0), B(6,0) pins, crown hinge C(3,4), legs 4 m, beam 6 m) when the horizontal load at C is 1200 N in the +x direction, applied to the right half. Find the hinge force and both reactions, and check the whole frame.',
              solution: [
                'Sol. The left half has two forces only — two-force — so its hinge force points along $AC$; take moments about $A$: $3 C_y − 4 C_x = 0$.',
                'The right half: moments about $B$ with the hinge force $(−C_x, −C_y)$ and the load at $C$: $3 C_y + 4 C_x − 4 \\times 1200 = 0$.',
                'Substitute $C_y = \\tfrac{4}{3} C_x$: $4 C_x + 4 C_x = 4800$, so $C_x = 600$ N and $C_y = 800$ N.',
                'Now, the left half\u2019s balance: $A = (−600, −800)$ N; the right half\u2019s: $B_x = 600 − 1200 = −600$ N and $B_y = 800$ N, so $B = (−600, 800)$ N.',
                'Check: $\\Sigma F_x = −600 + 1200 − 600 = 0$, $\\Sigma F_y = −800 + 800 = 0$, $\\Sigma M_A = 6 \\times 800 − 4 \\times 1200 = 0$.',
                'Hence $C = (600, 800)$ N, $A = (−600, −800)$ N, $B = (−600, 800)$ N — the lesson\u2019s witness scaled by $1200/900 = 4/3$.',
              ],
              answer: '$C = (600, 800)$ N, $A = (-600, -800)$ N, $B = (-600, 800)$ N',
              figures: [
                {
                  caption: 'The right half of the three-hinged frame as a free body: the 1200 N load at C, the hinge force (−600, −800) N from the left half (third law), and the reaction B = (−600, 800) N. ΣM_B kills B and leaves 3·800 + 4·600 − 3600 = 0.',
                  svg: mech3CSolFrameHalf({ aria: 'The right half of a portal frame as a free body: a vertical leg from the pinned foot B to the knee and a horizontal beam to the crown hinge C; a 1200 newton load at C; the hinge force on this half is minus 600 and minus 800 newtons; the reaction at B is minus 600 and plus 800 newtons.', load: 1200, cx: 600, cy: 800, bx: -600, by: 800 }),
                },
              ],
            },
            {
              q: 'The same frame carries a 900 N load directed DOWNWARD at the crown C, applied to the LEFT half. Find the hinge force and the reactions.',
              solution: [
                'Sol. The load sits on the left half this time, so the left half is the multi-force member; take moments about $A$ for it: $3 C_y − 4 C_x − 3 \\times 900 = 0$.',
                'The right half now carries two forces only — two-force — so its hinge force points along $BC$: moments about $B$ give $3 C_y + 4 C_x = 0$, i.e. $C_y = −\\tfrac{4}{3} C_x$.',
                'Substitute: $−4 C_x − 4 C_x − 2700 = 0$, so $C_x = −337.5$ N and $C_y = 450$ N.',
                'Now, the left half\u2019s balance: $A_x = 337.5$ N and $A_y = 900 − 450 = 450$ N; the right half\u2019s: $B = (−337.5, 450)$ N.',
                'Check: $\\Sigma F_y = 450 + 450 − 900 = 0$ and $\\Sigma M_A = 6 \\times 450 − 3 \\times 900 = 0$.',
                'Hence $C = (−337.5, 450)$ N, $A = (337.5, 450)$ N, $B = (−337.5, 450)$ N — the two feet share the vertical load equally and pull toward each other horizontally.',
              ],
              answer: '$C = (-337.5, 450)$ N, $A = (337.5, 450)$ N, $B = (-337.5, 450)$ N',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The pulley bracket of the lesson (A(0, 0.6) and B(0, 0) pins, tie AC horizontal to the pulley pin C(0.8, 0.6), strut BC of length 1.0 m) carries a rope of 1000 N tension, one side hanging vertically and one leaving horizontally toward +x. Find the member forces and the wall reactions.',
              solution: [
                'Sol. The pulley pushes the joint $C$ with the vector sum of the tensions: $(1000, −1000)$ N, magnitude $1000\\sqrt{2} = 1414.213558$ N at $45°$.',
                'Test the members: $AC$ two-force and horizontal, force $(−F_{AC}, 0)$ on the joint; $BC$ two-force along $(0.8, 0.6)$, force $F_{BC}(−0.8, −0.6)$ on the joint.',
                'Now, $\\Sigma F_y = 0$: $−0.6 F_{BC} − 1000 = 0$, so $F_{BC} = −1666.666667$ N (C).',
                'So, $\\Sigma F_x = 0$: $−F_{AC} + 0.8 \\times 1666.666667 + 1000 = 0$, so $F_{AC} = 1333.333333 + 1000 = 2333.333333$ N (T).',
                'Check the wall: $A = (−2333.333333, 0)$ N, $B = (0.8, 0.6) \\times 1666.666667 = (1333.333333, 1000)$ N; $\\Sigma F_x = −2333.333333 + 1333.333333 + 1000 = 0$ and $\\Sigma F_y = 1000 − 1000 = 0$.',
                'Hence $F_{BC} = 1666.666667$ N (C), $F_{AC} = 2333.333333$ N (T), $A = (−2333.333333, 0)$ N, $B = (1333.333333, 1000)$ N — the lesson\u2019s values scaled by $1000/600$.',
              ],
              answer: '$F_{BC} = -1666.666667$ N (C), $F_{AC} = 2333.333333$ N (T), $A = (-2333.333333, 0)$ N, $B = (1333.333333, 1000)$ N',
              figures: [
                {
                  caption: 'The pulley pin C as a particle — the joint free-body diagram. The tie pulls toward A, the strut pushes along CB, and the rope resultant (the vector sum of both tensions) pulls down and to the right; ΣF = 0 in both directions.',
                  svg: mech3CSolJoint({ aria: 'A point C with three forces: a tie pulling left with 1400 newtons, a strut pushing up and right with components 800 and 600 newtons, and a rope pulling down and right with components 1000 and minus 1000 newtons; the forces sum to zero.' }),
                },
              ],
            },
            {
              q: 'The bent bracket of the lesson (roller at B(0,0), pin at A(0, 0.6), arm to C(0.8, 0.6)) carries a rope load of (800, −800) N at C. Find the reactions and the design moment at the corner A.',
              solution: [
                'Sol. One member, three forces — multi-force; take moments about $A$: the horizontal component has zero arm, so $0.6 B_x − 0.8 \\times 800 = 0$.',
                'Compute: $B_x = 640 / 0.6 = 1066.666667$ N, pushing the member away from the wall.',
                'Now, $\\Sigma F_x = 0$: $1066.666667 + A_x + 800 = 0$, so $A_x = −1866.666667$ N; $\\Sigma F_y = 0$: $A_y = 800$ N.',
                'Check with $\\Sigma M_B$: $0.6 \\times 1866.666667 − 0.6 \\times 800 − 0.8 \\times 800 = 1120 − 480 − 640 = 0$.',
                'Hence the design moment at the corner is $M_A = 0.8 \\times 800 = 640$ N·m, and $B_x = 1066.666667$ N, $A = (−1866.666667, 800)$ N.',
              ],
              answer: '$B_x = 1066.666667$ N, $A_x = -1866.666667$ N, $A_y = 800$ N, $M_A = 640$ N·m',
            },
            {
              q: 'The three-hinged portal frame of the lesson carries a 600 N downward load on the LEFT half, at the mid-point (1.5, 4) of the beam between the left knee and the crown. Find the hinge force and the reactions.',
              solution: [
                'Sol. Left half: moments about $A$ — the load at $x = 1.5$ gives $−1.5 \\times 600 = −900$ — so $3 C_y − 4 C_x − 900 = 0$.',
                'Right half: two forces only — two-force along $BC$ — so $3 C_y + 4 C_x = 0$, i.e. $C_y = −\\tfrac{4}{3} C_x$.',
                'Substitute: $−4 C_x − 4 C_x − 900 = 0$, so $C_x = −112.5$ N and $C_y = 150$ N.',
                'Now, the left half\u2019s balance: $A_x = 112.5$ N, $A_y = 600 − 150 = 450$ N; the right half\u2019s: $B = (−112.5, 150)$ N.',
                'Check: $\\Sigma F_y = 450 + 150 − 600 = 0$ and $\\Sigma M_A = 6 \\times 150 − 1.5 \\times 600 = 900 − 900 = 0$.',
                'Hence $C = (−112.5, 150)$ N, $A = (112.5, 450)$ N, $B = (−112.5, 150)$ N — the loaded foot carries three-quarters of the vertical load.',
              ],
              answer: '$C = (-112.5, 150)$ N, $A = (112.5, 450)$ N, $B = (-112.5, 150)$ N',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The toggle press of the lesson (handle AB 0.5 m pinned at A, link BC 0.5 m perpendicular to the handle, slider along +x) is driven with a hand force of P = 250 N. Find the link force, the force on the workpiece and the guide reaction.',
              solution: [
                'Sol. The handle is a three-force body; the link is two-force and perpendicular to the handle, so both moment arms about $A$ are 0.5 m.',
                'Now, $F_{\\text{link}} \\times 0.5 = 250 \\times 0.5$, so $F_{\\text{link}} = 250$ N — the hand force passes through unchanged at this geometry.',
                'The 3-4-5 link delivers components $0.8 \\times 250 = 200$ N along the slide and $0.6 \\times 250 = 150$ N across it.',
                'So, the workpiece feels $Q = 200$ N and the guide takes $N = 150$ N.',
                'Check the slider: $(200, −150) + (0, 150) + (−200, 0) = (0, 0)$.',
                'Hence $F_{\\text{link}} = 250$ N, $Q = 200$ N, $N = 150$ N — the ratio 0.8 is unchanged, because it is geometry.',
              ],
              answer: '$F_{\\text{link}} = 250$ N, $Q = 0.8 \\times 250 = 200$ N, $N = 0.6 \\times 250 = 150$ N',
            },
            {
              q: 'A two-member frame consists of straight bars from pins A(0,0) and B(6,0) to a common pin C(3,4); a 1000 N load hangs at C. Classify the members, find the force in each and the reactions at A and B.',
              solution: [
                'Sol. Each bar is pinned at both ends with nothing between — both are two-force members along their own lengths, direction cosines $(3/5, 4/5)$ from each foot to $C$.',
                'By symmetry the two forces are equal, $F$; the joint $C$ is a particle: $\\Sigma F_y = 2 \\times \\tfrac{4}{5} F + (-1000) = 0$ with tension positive, so $F = -625$ N — compression in both bars.',
                'Now, the reactions by the third law: $A = 625 \\times (3/5, 4/5) = (375, 500)$ N and $B = 625 \\times (-3/5, 4/5) = (−375, 500)$ N.',
                'Check: $\\Sigma F_y = 500 + 500 − 1000 = 0$, $\\Sigma F_x = 375 − 375 = 0$, $\\Sigma M_A = 6 \\times 500 − 3 \\times 1000 = 0$.',
                'Hence $F = 625$ N (C) in each bar, $A = (375, 500)$ N, $B = (−375, 500)$ N — a truss in disguise, solved by the frame method.',
              ],
              answer: 'Both two-force; $F = -625$ N (C) each, $A = (375, 500)$ N, $B = (-375, 500)$ N',
            },
            {
              q: 'The pulley bracket of the lesson carries a rope of 1200 N tension in which BOTH sides hang vertically (the rope passes under the pulley). Find the member forces and the wall reactions, and explain why this case is simpler than the right-angle case.',
              solution: [
                'Sol. The two tensions are parallel, so the pulley pushes the joint straight down with $2T = 1200$ N: the load on the joint is $(0, −1200)$ N — no horizontal component at all.',
                'Test the members: $AC$ two-force and horizontal, $BC$ two-force along $(0.8, 0.6)$.',
                'Now, $\\Sigma F_y = 0$: $−0.6 F_{BC} − 1200 = 0$, so $F_{BC} = −2000$ N (C).',
                'So, $\\Sigma F_x = 0$: $−F_{AC} + 0.8 \\times 2000 = 0$, so $F_{AC} = 1600$ N (T).',
                'Check the wall: $A = (−1600, 0)$ N, $B = (1600, 1200)$ N; $\\Sigma F_x = −1600 + 1600 = 0$, $\\Sigma F_y = 1200 − 1200 = 0$.',
                'Hence $F_{BC} = 2000$ N (C), $F_{AC} = 1600$ N (T), $A = (−1600, 0)$ N, $B = (1600, 1200)$ N — simpler because the rope\u2019s resultant has no horizontal component, so the tie balances the strut alone.',
              ],
              answer: '$F_{BC} = -2000$ N (C), $F_{AC} = 1600$ N (T), $A = (-1600, 0)$ N, $B = (1600, 1200)$ N',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The bent bracket of the lesson carries a distributed load of w = 1500 N/m over the whole 0.8 m of its horizontal top (from A(0, 0.6) to C(0.8, 0.6)). Find the resultant and its line of action, the reactions, and the design moment at the corner A; compare with the rope case of the lesson.',
              solution: [
                'Sol. Replace the distributed load by its resultant: $R = w L = 1500 \\times 0.8 = 1200$ N, acting at the centroid, $0.4$ m from $A$ along the top.',
                'Take moments about $A$: $0.6 B_x − 0.4 \\times 1200 = 0$, so $B_x = 480 / 0.6 = 800$ N.',
                'Now, $\\Sigma F_x = 0$: $A_x = −800$ N; $\\Sigma F_y = 0$: $A_y = 1200$ N.',
                'Check with $\\Sigma M_B$: $0.6 \\times 800 + 0.6 \\times 1200 − 0.8 \\times 1200 = 480 + 720 − 960 = 0$.',
                'The design moment at the corner is $M_A = 1200 \\times 0.4 = 480$ N·m — the SAME 480 N·m as the lesson\u2019s 600 N vertical rope at $C$: an equal resultant at the same centroid gives the same corner moment.',
                'Hence $R = 1200$ N at $0.4$ m, $B_x = 800$ N, $A = (−800, 1200)$ N, $M_A = 480$ N·m.',
              ],
              answer: '$R = 1200$ N at 0.4 m from A; $B_x = 800$ N, $A_x = -800$ N, $A_y = 1200$ N, $M_A = 480$ N·m',
            },
            {
              q: 'The three-hinged portal frame of the lesson carries a 900 N horizontal load in the +x direction applied to the RIGHT leg at the point (6, 3), three metres above the pin B. Find the hinge force and the reactions.',
              solution: [
                'Sol. Left half: two forces only — two-force along $AC$ — so $3 C_y − 4 C_x = 0$ and $C_y = \\tfrac{4}{3} C_x$.',
                'Right half: moments about $B$ with the hinge force $(−C_x, −C_y)$ at $C$ and the load at $(6, 3)$: $3 C_y + 4 C_x − 3 \\times 900 = 0$.',
                'Substitute: $4 C_x + 4 C_x = 2700$, so $C_x = 337.5$ N and $C_y = 450$ N.',
                'Now, the left half: $A = (−337.5, −450)$ N; the right half: $B_x = 337.5 − 900 = −562.5$ N, $B_y = 450$ N.',
                'Check: $\\Sigma F_x = −337.5 − 562.5 + 900 = 0$, $\\Sigma F_y = −450 + 450 = 0$, $\\Sigma M_A = 6 \\times 450 − 3 \\times 900 = 2700 − 2700 = 0$.',
                'Hence $C = (337.5, 450)$ N, $A = (−337.5, −450)$ N, $B = (−562.5, 450)$ N — the load\u2019s height, not its position along the leg, fixes the moments.',
              ],
              answer: '$C = (337.5, 450)$ N, $A = (-337.5, -450)$ N, $B = (-562.5, 450)$ N',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A bell crank ABC is pinned at B(0, 0). The input arm runs to A(0.3, 0.4) where a 200 N force acts downward; the output arm runs to C(−0.4, 0.3), perpendicular to BA and of the same length 0.5 m, where a horizontal rod is attached. Find the rod force and the pin reaction at B, and state whether the rod is in tension or compression.',
              solution: [
                'Sol. Three forces act on the crank — the 200 N at $A$, the horizontal rod force at $C$, the pin at $B$ — a multi-force member; take moments about $B$ so that the pin drops out.',
                'The input\u2019s moment: the 200 N acts at $x = 0.3$, so $M = −0.3 \\times 200 = −60$ N·m (clockwise).',
                'The rod at $C$ is horizontal at height $0.3$, so its arm about $B$ is $0.3$ m: $0.3 F_{rod} = 60$, so $F_{rod} = 200$ N, pulling the crank toward $−x$ (the rod is in TENSION).',
                'Check the arms: $|BA| = \\sqrt{0.09 + 0.16} = 0.5$ m and $|BC| = \\sqrt{0.16 + 0.09} = 0.5$ m with $BA \\cdot BC = −0.12 + 0.12 = 0$ — perpendicular, so the ratio is $0.3/0.3 = 1$.',
                'Now, $\\Sigma F_x = 0$: $B_x − 200 = 0$, so $B_x = 200$ N; $\\Sigma F_y = 0$: $B_y − 200 = 0$, so $B_y = 200$ N.',
                'Hence $F_rod = 200$ N (tension) and $B = (200, 200)$ N — equal arms, equal forces.',
              ],
              answer: '$F_rod = 200$ N (T); $B = (200, 200)$ N',
            },
            {
              q: 'The three-hinged portal frame of the lesson carries no external load but a couple of 600 N·m applied counterclockwise to the LEFT half. Find the hinge force and the reactions, and verify that the two reactions form a couple that balances the applied one.',
              solution: [
                'Sol. Left half: moments about $A$ include the applied couple: $3 C_y − 4 C_x + 600 = 0$.',
                'Right half: two forces only — two-force along $BC$ — so $3 C_y + 4 C_x = 0$, i.e. $C_y = −\\tfrac{4}{3} C_x$.',
                'Substitute: $−4 C_x − 4 C_x + 600 = 0$, so $C_x = 75$ N and $C_y = −100$ N.',
                'Now, the left half: $A = (−75, 100)$ N; the right half: $B = (75, −100)$ N — equal and opposite, since there is no net load.',
                'Check: $\\Sigma F = (−75 + 75, \\; 100 − 100) = (0, 0)$; the reactions form a couple whose moment about $A$ is $6 \\times (−100) = −600$ N·m — clockwise, balancing the applied $+600$ N·m.',
                'Hence $C = (75, −100)$ N, $A = (−75, 100)$ N, $B = (75, −100)$ N — a pure couple is resisted by a pure couple.',
              ],
              answer: '$C = (75, -100)$ N, $A = (-75, 100)$ N, $B = (75, -100)$ N; the reactions form a −600 N·m couple',
            },
            {
              q: 'The three-hinged portal frame of the lesson carries TWO loads: the lesson\u2019s 900 N horizontal force at C applied to the right half, AND a 600 N downward force at (1.5, 4) on the left half. Find the hinge force and the reactions, using superposition of the two single-load cases as a check.',
              solution: [
                'Sol. Left half: moments about $A$ with the 600 N at $x = 1.5$: $3 C_y − 4 C_x − 1.5 \\times 600 = 0$, i.e. $3 C_y − 4 C_x − 900 = 0$.',
                'Right half: moments about $B$ with the hinge force $(−C_x, −C_y)$ and the 900 N at $C$: $3 C_y + 4 C_x − 3600 = 0$.',
                'Add the two equations: $6 C_y = 4500$, so $C_y = 750$ N; then $4 C_x = 3 \\times 750 − 900 = 1350$, so $C_x = 337.5$ N.',
                'Now, the left half\u2019s balance: $A_x = −337.5$ N, $A_y = 600 − 750 = −150$ N (the hold-down); the right half\u2019s: $B_x = 337.5 − 900 = −562.5$ N, $B_y = 750$ N.',
                'Check by superposition: the 900 N case gave $C = (450, 600)$, the 600 N case $C = (−112.5, 150)$; their sum is $(337.5, 750)$ — the same hinge force.',
                'Check the whole frame: $\\Sigma F_x = −337.5 − 562.5 + 900 = 0$, $\\Sigma F_y = −150 + 750 − 600 = 0$, $\\Sigma M_A = 6 \\times 750 − 4 \\times 900 − 1.5 \\times 600 = 4500 − 3600 − 900 = 0$.',
                'Hence $C = (337.5, 750)$ N, $A = (−337.5, −150)$ N, $B = (−562.5, 750)$ N — the loaded foot must be held DOWN.',
              ],
              answer: '$C = (337.5, 750)$ N, $A = (-337.5, -150)$ N, $B = (-562.5, 750)$ N',
            },
          ],
        },
      ],
    },
  ],
}

export const chapter3: Chapter = {
  number: 3,
  slug: 'structural-analysis',
  title: 'Structural Analysis',
  summary:
    'The classic determinate structures: plane trusses by the method of joints and the method of sections (zero-force members read honestly), space trusses, frames and machines analysed member-by-member — every member a two-force member or not, said out loud. The chapter the civil shelf\u2019s Structural Engineering book leans on for its determinate catalogue.',
  status: 'complete',
  lessons: [lessonMech301, lessonMech302, lessonMech303],
  plannedLessons: [],
}
