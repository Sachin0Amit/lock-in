import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Engineering Mechanics — chapter 8 "Kinetics: Force and Acceleration" —
 * COMPLETE (2 of 2).
 *
 * OPENED AND CLOSED AT ENG RUN 15 (2026-12-15, the 07:35 IST fire) under the
 * whole-chapter cadence: the verify-first ground was banked first (the pin
 * engine scripts/pin_check_mech8.py — 123/123 GREEN pre-prose, quiz keys
 * searched against all 21 banked keys of chs 1-7) and the master plan
 * docs/research/mech-ch08-wip/MECH_CH08_MASTER_PLAN.md committed before any
 * prose (the RUN 13 lost-plan lesson). The ground was REBUILT mid-run after
 * the ninth sandbox recycle erased the first ground commit locally (never
 * pushed; re-derived with identical numbers) — every stage now commit+pushed.
 *
 * The seats: 8.1 'The Kinetic Diagram Beside the Free-Body' (mech801, 7,633
 * counted words — the two-panel method, the W1 incline read a = 1.131395,
 * the W2 crest read N = 10374 = 0.7554 mg with the weightless speed
 * 24.261080, the W3 slab N-shift x = 0.254842, the W4 rod release alpha =
 * 3g/2L = 12.2625 with the dynamic pin reaction O_y = mg/4 = 14.715, the W5
 * rolling cylinder a = 2F/3m = 1.6 and the W6 pulley pair a = 3.773077,
 * quiz [0,0,1,1,4], 13 exercises) and 8.2 'Angular Momentum and the
 * Gyroscopic Glimpse' (mech802, 6,387 counted words — the straight-line
 * puck's constant L = 3.0 via r·sin(phi) = d, the bead's 0.384 both ways,
 * the disc/ring geometry lever 8.64 vs 17.28, the rate law L(t) = M·t, the
 * stool-rider conservation 5.25 rad s⁻¹ with the honest KE rise 8.4 →
 * 22.05 J, the clay capture 15 → 1.2857 J, the gyroscopic couple glimpse
 * C = I·ω_s·φ̇ = 15 N·m handed to Theory of Machines, quiz [0,0,2,2,3],
 * 13 exercises). Six body figures + two solution figures per seat, all
 * code-computed on the DLD slate.
 *
 * PROVENANCE: ground = the RUN 15 reference-scan-first pass (v9.2 amendment
 * 9): NCERT class XI keph104 'Laws of Motion' (REAL BOOK leg 1) + keph106
 * 'Systems of Particles and Rotational Motion' (REAL BOOK leg 2) + the Univ.
 * of Washington ME230 week7 planar-kinetics register (the Hibbeler Dynamics
 * ch.17 frame: the FBD + kinetic-diagram procedure, the three motion
 * species) + the aerostudents B&J 12e skeleton — logged in
 * docs/project/SOURCE_LOG.md under eng-mech-ch08-ground. Every ARITHMETIC
 * fact is brute-force pinned in scripts/pin_check_mech8.py (123/123 ALL
 * GREEN) and re-checked by scripts/verify-eng-mech-ch08.ts against the wip
 * parts. STUDY-NEVER-REPRODUCE absolute: every witness, figure, quiz item
 * and exercise below is OUR OWN. Both parts shipped on the DLD slate
 * palette (2284c81f) directly — no migration needed at assembly.
 */
/* ================================================================== */
/* lesson 8.1 — from docs/research/mech-ch08-wip/part-mech801.ts        */
/* ================================================================== */
/* part-mech801 — seat 8.1 'The Kinetic Diagram Beside the Free-Body' (ENG RUN 15).
 * Orchestrator-writes per the pointer's standing fallback law: the swarm died
 * empty a seventh and eighth time at launch (both seats, one message), so the
 * orchestrator authored this seat directly, staged saves with commit+push
 * after every stage (the ninth-recycle weather; the RUN 12/13/14 precedent).
 * Every number rides the 123 GREEN pins of scripts/pin_check_mech8.py at the
 * pinned rounding exactly. Helper family mech8A (disjoint from mech7A/mech7B),
 * palette c81 value-identical to the DLD slate. */

const c81 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f81 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech8ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech8ATxt = (x: number, y: number, s: string, size = 13, color = c81.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f81}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech8ALine = (x1: number, y1: number, x2: number, y2: number, color = c81.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech8ARect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech8ACirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech8APoly = (pts: [number, number][], fill: string, stroke = '', sw = 1.8): string =>
  `<polygon points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech8ADot = (x: number, y: number, color = c81.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech8AArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c81.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech8AArrow = (x1: number, y1: number, x2: number, y2: number, color = c81.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech8AHatch = (x: number, y: number, w: number, color = c81.mid): string => {
  const out: string[] = [mech8ALine(x, y, x + w, y, color, 2.2)]
  for (let i = 0; i <= w; i += 9) out.push(mech8ALine(x + i, y + 7, x + i - 6, y, color, 1.3))
  return out.join('')
}
const mech8ADim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c81.mid, off = 14): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const vertical = Math.abs(x2 - x1) < Math.abs(y2 - y1)
  const lbl = vertical
    ? mech8ATxt(mx + 9, my + 4, label, 11.5, color, 'start')
    : mech8ATxt(mx, my - off, label, 11.5, color)
  return mech8ALine(x1, y1, x2, y2, color, 1.2) + mech8ADot(x1, y1, color, 2.2) + mech8ADot(x2, y2, color, 2.2) + lbl
}
const mech8ABadge = (x: number, y: number, label: string, fill = c81.green): string => {
  const wpx = Math.max(26, label.length * 7.4 + 14)
  return `<rect x="${x - wpx / 2}" y="${y - 11}" width="${wpx}" height="22" rx="11" fill="${fill}"/>` +
    mech8ATxt(x, y + 4.5, label, 11, c81.white, 'middle', '700')
}
const mech8APill = (x: number, y: number, label: string, fill = c81.panel, ink = c81.tealInk): string => {
  const wpx = label.length * 6.6 + 18
  return `<rect x="${x}" y="${y - 10}" width="${wpx}" height="20" rx="10" fill="${fill}"/>` +
    mech8ATxt(x + wpx / 2, y + 4.5, label, 10.5, ink, 'middle', '600')
}
const mech8APin = (x: number, y: number): string =>
  `<circle cx="${x}" cy="${y}" r="7" fill="${c81.white}" stroke="${c81.ink}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.6" fill="${c81.ink}"/>`
/* mech8APinH: fixed hinge — pin on a hatched ground block; label clear below the hatch */
const mech8APinH = (x: number, y: number): string =>
  mech8APin(x, y) + mech8AHatch(x - 22, y + 9, 44) + mech8ATxt(x, y + 34, 'fixed pivot O', 10.5, c81.mid)

/* ============ figure builders (computed from the pinned bank) ============ */
/* F1 — W1 crate on the incline: FBD left, kinetic diagram right. Scale: the
 * incline drawn at the true 25 deg; force arrows length-scaled to 1 N = 0.85 px
 * (P=90 -> 76.5 px, W=117.72 -> 100 px full mg, N=106.691 -> 90.7 px, f=26.673 ->
 * 22.7 px, m·a=13.58 -> 11.5 px drawn bolded x2 for legibility, noted). */
const mech8AF1 = (): string => {
  const b: string[] = []
  const th = (25 * Math.PI) / 180
  const x0 = 40, y0 = 240, x1s = 300, y1s = 240
  b.push(mech8ALine(x0, y0, x1s, y1s, c81.ink, 2.6))
  b.push(mech8AHatch(x0, y0, x1s - x0))
  const bx = 150, by = 130, bw = 92, bh = 52
  const rot = `rotate(${-25} ${bx + bw / 2} ${by + bh / 2})`
  b.push(`<g transform="${rot}">` + mech8ARect(bx, by, bw, bh, c81.panel, c81.ink, 2.2) + mech8ATxt(bx + bw / 2, by + bh / 2 + 4, '12 kg', 13) + '</g>')
  const gxx = bx + bw / 2, gyy = by + bh / 2
  b.push(mech8AArrow(gxx, gyy - 44, gxx, gyy + 52, c81.red, 2.4))
  b.push(mech8ATxt(gxx + 8, gyy + 64, 'W = mg = 117.72 N', 11.5, c81.red, 'start'))
  b.push(mech8AArrow(gxx + 84, gyy - 30, gxx + 26, gyy - 6, c81.teal, 2.4))
  b.push(mech8ATxt(gxx + 90, gyy - 34, 'P = 90 N', 11.5, c81.teal, 'start'))
  b.push(mech8AArrow(gxx - 58, gyy + 40, gxx - 10, gyy + 20, c81.orange, 2.4))
  b.push(mech8ATxt(gxx - 64, gyy + 56, 'f = 26.673 N', 11.5, c81.orange, 'end'))
  b.push(mech8AArrow(gxx - 72, gyy - 24, gxx - 22, gyy - 44, c81.green, 2.4))
  b.push(mech8ATxt(gxx - 78, gyy - 32, 'N = 106.691 N', 11.5, c81.green, 'end'))
  b.push(mech8ABadge(120, 30, 'FREE-BODY DIAGRAM'))
  b.push(mech8ATxt(120, 58, 'the forces the world applies', 10.5, c81.mid))
  b.push(mech8ALine(340, 26, 340, 250, c81.sep, 1.4, '5 4'))
  b.push(mech8ABadge(452, 30, 'KINETIC DIAGRAM'))
  b.push(mech8ATxt(452, 58, 'the response m·a', 10.5, c81.mid))
  const kx = 430, ky = 130
  b.push(`<g transform="${rot}">` + mech8ARect(kx, ky, 92, 52, c81.panel, c81.ink, 2.2) + mech8ATxt(kx + 46, ky + bh / 2 + 4, '12 kg', 13) + '</g>')
  const kcx = kx + 46, kcy = ky + bh / 2
  const ka = 13.575 * 2.2
  b.push(mech8AArrow(kcx - 20, kcy + 40, kcx - 20 + ka, kcy + 40, c81.amber, 3.2))
  b.push(mech8ATxt(kcx + 16, kcy + 56, 'm·a = 13.575 N', 11.5, c81.amber, 'start'))
  b.push(mech8ATxt(kcx - 20, kcy + 76, 'a = 1.131395 m s⁻² up-slope', 11.5, c81.tealInk, 'middle'))
  b.push(mech8ATxt(370, 282, 'the equation is the two panels read together: ΣF (left) = m·a (right)', 12, c81.mid, 'middle'))
  return mech8ASvg(740, 300, 'Free-body diagram beside the kinetic diagram for a crate pushed up a twenty five degree incline with friction and a ninety newton push', b.join(''))
}
/* F2 — W2 crest read: the n-t axes at the crest, mg down, N up, the m·a_n
 * resultant into the arc. Scale 1 m of radius = 3.1 px (rho = 60 -> 186 px). */
const mech8AF2 = (): string => {
  const b: string[] = []
  const cx = 300, cy = 312, R = 150
  b.push(mech8AArc(cx, cy, R, (35 * Math.PI) / 180, (145 * Math.PI) / 180, c81.ink, 3))
  const tx = cx, ty = cy - R
  b.push(mech8ADot(tx, ty, c81.ink, 4.5))
  b.push(mech8ATxt(tx + 30, ty - 6, 'crest (v = 12 m s⁻¹)', 12, c81.ink, 'start'))
  b.push(mech8AArrow(tx + 10, ty + 6, tx + 10, ty + 58, c81.green, 2.6))
  b.push(mech8ATxt(tx + 18, ty + 44, 'N = 10374 N', 12, c81.green, 'start'))
  b.push(mech8AArrow(tx + 44, ty + 6, tx + 44, ty + 112, c81.red, 2.6))
  b.push(mech8ATxt(tx + 52, ty + 104, 'mg = 13734 N', 12, c81.red, 'start'))
  b.push(mech8AArrow(tx - 10, ty + 6, tx - 10, ty + 66, c81.amber, 3.2))
  b.push(mech8ATxt(tx - 18, ty + 60, 'm·aₙ = 3360 N', 12, c81.amber, 'end'))
  b.push(mech8ALine(cx, cy, cx + R * Math.cos((100 * Math.PI) / 180), cy - R * Math.sin((100 * Math.PI) / 180), c81.mid, 1.3, '4 3'))
  b.push(mech8ATxt(cx - 66, cy - 74, 'ρ = 60 m', 12, c81.mid, 'middle'))
  b.push(mech8ATxt(596, 128, 'n (inward)', 11.5, c81.mid, 'start'))
  b.push(mech8ATxt(596, 146, '(toward the arc center)', 10.5, c81.mid, 'start'))
  b.push(mech8ATxt(596, 168, 't (the travel direction)', 11.5, c81.mid, 'start'))
  b.push(mech8ATxt(370, 296, 'the crest eats normal force: N = m(g − v²/ρ)', 12, c81.mid, 'middle'))
  b.push(mech8ATxt(370, 252, 'weightless speed: v = √(gρ) = 24.261080 m s⁻¹', 12, c81.tealInk, 'middle'))
  return mech8ASvg(740, 316, 'Car cresting a sixty metre convex arc: the normal force of ten thousand three hundred and seventy four newtons against weight, the resultant pointing inward', b.join(''))
}
/* F3 — W3 slab with the shifted normal: N acts x = 0.254842 m in front of G.
 * Scale 1 m = 260 px (slab 0.7 m wide -> 182 px, x -> 66 px). */
const mech8AF3 = (): string => {
  const b: string[] = []
  const sx = 110, sy = 150, sw = 150, sh = 50, gx = sx + sw / 2, gy = sy + sh / 2
  b.push(mech8AHatch(90, sy + sh + 16, 260))
  b.push(mech8ARect(sx, sy, sw, sh, c81.panel, c81.ink, 2.4))
  b.push(mech8ADot(gx, gy, c81.ink, 4))
  b.push(mech8ATxt(gx - 12, gy + 4, 'G', 12, c81.ink, 'end', '700'))
  b.push(mech8AArrow(gx, gy - 16, gx + 62, gy - 16, c81.teal, 2.4))
  b.push(mech8ATxt(gx + 72, gy - 12, 'P = 300 N', 11.5, c81.teal, 'start'))
  b.push(mech8AArrow(gx + 44, sy + sh - 2, gx + 44, sy + sh - 30, c81.green, 2.4))
  b.push(mech8ATxt(gx + 50, sy + sh + 14, 'N = 588.6 N', 11.5, c81.green, 'start'))
  b.push(mech8ATxt(gx + 50, sy + sh + 30, '(shifted forward of G)', 10.5, c81.green, 'start'))
  b.push(mech8AArrow(gx - 36, sy + sh - 2, gx - 60, sy + sh - 2, c81.orange, 2.4))
  b.push(mech8ATxt(gx - 66, sy + sh + 14, 'f = 176.58 N', 11.5, c81.orange, 'end'))
  b.push(mech8ATxt(205, 58, 'FBD — the pull rides h = 0.5 m above the contact line', 12, c81.tealInk, 'middle'))
  b.push(mech8ALine(400, 84, 400, 240, c81.sep, 1.4, '5 4'))
  b.push(mech8ABadge(480, 58, 'KINETIC DIAGRAM'))
  const kx = 440, ky = 150
  b.push(mech8AHatch(kx - 20, ky + sh + 16, 240))
  b.push(mech8ARect(kx, ky, sw, sh, c81.panel, c81.ink, 2.4))
  b.push(mech8ADot(kx + sw / 2, ky + sh / 2, c81.ink, 4))
  const kcx = kx + sw / 2, kcy = ky + sh / 2
  b.push(mech8AArrow(kcx, kcy - 16, kcx + 62, kcy - 16, c81.amber, 3))
  b.push(mech8ATxt(kcx + 68, kcy - 12, 'm·a = 123.42 N', 11.5, c81.amber, 'start'))
  b.push(mech8ATxt(kcx - 14, kcy + 40, 'a_G = 2.057', 12, c81.tealInk, 'middle'))
  b.push(mech8ATxt(kcx - 14, kcy + 56, 'm s⁻²', 12, c81.tealInk, 'middle'))
  b.push(mech8ATxt(240, 262, 'the moment row ΣM_G = 0 moves the normal:', 12, c81.tealInk, 'middle'))
  b.push(mech8ATxt(240, 280, 'x = P·h/N = 0.254842 m in front of G', 12, c81.mid, 'middle'))
  return mech8ASvg(740, 296, 'Slab pulled across a floor drawn in two panels: the free-body side with the shifted normal and the kinetic side with the mass acceleration', b.join(''))
}
/* F4 — W4 rod released from horizontal: pin O left, mg at mid-span, kinetic
 * diagram: m·a_G down at G + the I_O·α couple. Scale 1 m = 230 px (L=1.2 ->
 * 276 px, a_G = 7.3575 -> 52 px at 7 px per unit). */
const mech8AF4 = (): string => {
  const b: string[] = []
  const ox = 80, oy = 140, L = 240
  b.push(mech8APinH(ox, oy))
  b.push(mech8ARect(ox, oy - 9, L, 18, c81.panel, c81.ink, 2.4, 4))
  b.push(mech8ATxt(ox + L + 14, oy - 26, '6 kg, L = 1.2 m', 12, c81.ink, 'start'))
  const gx = ox + L / 2
  b.push(mech8AArrow(gx, oy + 12, gx, oy + 78, c81.red, 2.6))
  b.push(mech8ATxt(gx + 8, oy + 58, 'mg = 58.86 N', 11.5, c81.red, 'start'))
  b.push(mech8ALine(390, 50, 390, 240, c81.sep, 1.4, '5 4'))
  b.push(mech8ABadge(480, 34, 'KINETIC DIAGRAM'))
  const kx = 410
  b.push(mech8ARect(kx, oy - 9, L, 18, c81.panel, c81.ink, 2.4, 4))
  b.push(mech8APin(kx, oy))
  const kgx = kx + L / 2
  b.push(mech8AArrow(kgx, oy + 12, kgx, oy + 58, c81.amber, 3.2))
  b.push(mech8ATxt(kgx + 8, oy + 44, 'm·a_G = 44.145 N (3g/4)', 11.5, c81.amber, 'start'))
  b.push(mech8AArc(kgx, oy, 40, (-30 * Math.PI) / 180, (250 * Math.PI) / 180, c81.orange, 2))
  b.push(mech8ATxt(kgx + 6, oy - 62, 'I_O·α = 35.316 N·m', 11.5, c81.orange, 'start'))
  b.push(mech8ATxt(480, oy + 88, 'α = 3g/2L = 12.2625 rad s⁻²', 12, c81.tealInk, 'middle'))
  b.push(mech8ATxt(200, oy + 116, 'pin: O_x = 0, O_y = mg/4 = 14.715 N', 12, c81.tealInk, 'middle'))
  b.push(mech8ATxt(370, 276, 'at the release instant ω = 0, so only gravity’s moment — α comes from τ_O = I_O α', 12, c81.mid, 'middle'))
  return mech8ASvg(740, 296, 'Uniform rod released from horizontal about a fixed pivot: the free-body side and the kinetic diagram side with the mass acceleration and the inertia couple', b.join(''))
}
/* F5 — W5 rolling cylinder pulled at its center: FBD left, kinetic diagram
 * right, the no-slip bond a = αR annotated. Scale 1 N = 1.7 px. */
const mech8AF5 = (): string => {
  const b: string[] = []
  const cx = 140, cy = 140, R = 52
  b.push(mech8AHatch(50, cy + R + 8, 200))
  b.push(mech8ACirc(cx, cy, R, c81.panel, c81.ink, 2.4))
  b.push(mech8ADot(cx, cy, c81.ink, 3.5))
  b.push(mech8AArc(cx, cy, 22, (-25 * Math.PI) / 180, (205 * Math.PI) / 180, c81.orange, 1.8))
  b.push(mech8AArrow(cx, cy, cx + 66, cy, c81.teal, 2.6))
  b.push(mech8ATxt(cx + 72, cy - 16, 'F = 48 N', 12, c81.teal, 'start'))
  b.push(mech8AArrow(cx - 10, cy + R + 4, cx - 42, cy + R + 4, c81.orange, 2.4))
  b.push(mech8ATxt(cx + 4, cy + R + 26, 'f = 16 N', 11.5, c81.orange, 'start'))
  b.push(mech8AArrow(cx - R - 12, cy + R + 2, cx - R - 12, cy - R + 6, c81.green, 2.4))
  b.push(mech8ATxt(cx - R - 20, cy - R - 4, 'N = 196.2 N', 11.5, c81.green, 'end'))
  b.push(mech8AArrow(cx + R + 12, cy + 4, cx + R + 12, cy + 58, c81.red, 2.4))
  b.push(mech8ATxt(cx + R + 18, cy + 44, 'mg = 196.2 N', 11.5, c81.red, 'start'))
  b.push(mech8ALine(300, 40, 300, 232, c81.sep, 1.4, '5 4'))
  b.push(mech8ABadge(390, 30, 'KINETIC DIAGRAM'))
  const kx = 340, ky = 140
  b.push(mech8AHatch(kx - 40, ky + R + 8, 200))
  b.push(mech8ACirc(kx, ky, R, c81.panel, c81.ink, 2.4))
  b.push(mech8ADot(kx, ky, c81.ink, 3.5))
  b.push(mech8AArc(kx, ky, 22, (-25 * Math.PI) / 180, (205 * Math.PI) / 180, c81.orange, 1.8))
  b.push(mech8AArrow(kx, ky, kx + 66, ky, c81.amber, 3))
  b.push(mech8ATxt(kx + 58, ky - 16, 'm·a = 32 N', 12, c81.amber, 'start'))
  b.push(mech8ATxt(kx + 58, ky + 30, 'I_G·α = 4.8 N·m', 12, c81.amber, 'start'))
  b.push(mech8ATxt(400, 246, 'the no-slip bond closes the loop: a = αR', 12, c81.tealInk, 'middle'))
  b.push(mech8ATxt(400, 268, 'f = I_G a/R² = ma/2 — a = 2F/3m = 1.6 m s⁻²', 12, c81.mid, 'middle'))
  return mech8ASvg(740, 288, 'Solid cylinder pulled at its center rolling without slipping: free-body with friction at contact beside the kinetic diagram with mass acceleration and inertia couple', b.join(''))
}
/* F6 — W6 pulley pair: block A on the table + hanging B; each body’s FBD
 * beside its own kinetic diagram; the shared a. Scale 1 N = 1.5 px. */
const mech8AF6 = (): string => {
  const b: string[] = []
  b.push(mech8AHatch(50, 196, 230))
  b.push(mech8ARect(80, 146, 110, 50, c81.panel, c81.ink, 2.4))
  b.push(mech8ATxt(135, 175, 'A: 8 kg', 12.5))
  const pul = { x: 300, y: 88 }
  b.push(mech8ACirc(pul.x, pul.y, 22, c81.white, c81.ink, 2.2))
  b.push(mech8APin(pul.x, pul.y))
  b.push(mech8ALine(190, 171, pul.x - 22, pul.y + 8, c81.mid, 1.6))
  b.push(mech8ALine(pul.x + 22, pul.y + 8, pul.x + 22, 188, c81.mid, 1.6))
  b.push(mech8ARect(pul.x - 40, 188, 80, 46, c81.panel, c81.ink, 2.4))
  b.push(mech8ATxt(pul.x, 215, 'B: 5 kg', 12.5))
  b.push(mech8AArrow(118, 146, 118, 104, c81.green, 2.2))
  b.push(mech8ATxt(112, 96, 'N', 12, c81.green, 'end'))
  b.push(mech8AArrow(190, 163, 244, 163, c81.teal, 2.4))
  b.push(mech8ATxt(218, 156, 'T', 12, c81.teal))
  b.push(mech8AArrow(96, 196, 96, 232, c81.orange, 2.2))
  b.push(mech8ATxt(90, 246, 'f = 0 (smooth)', 11.5, c81.orange, 'end'))
  b.push(mech8AArrow(360, 188, 360, 236, c81.red, 2.4))
  b.push(mech8ATxt(374, 240, 'm_B g = 49.05 N', 11.5, c81.red, 'start'))
  b.push(mech8ATxt(370, 282, 'per-body bookkeeping: BOTH bodies carry a = 3.773077 m s⁻²', 12, c81.mid, 'middle'))
  b.push(mech8ATxt(370, 304, 'add the two kinetic rows: m_B g = (m_A + m_B)·a; T = 8a = 30.184615 N', 12, c81.tealInk, 'middle'))
  return mech8ASvg(740, 324, 'Connected bodies over a light pulley: an eight kilogram block on a smooth table and a five kilogram hanging block sharing one acceleration', b.join(''))
}

/* ==================== opening ==================== */
const openingBlocks: Block[] = [
  { kind: 'heading', text: 'Kinetics: giving the acceleration a cause' },
  { kind: 'para', text: 'Chapter 7 taught you to describe motion — to read a braking car’s acceleration into n-t components, to build the velocity of a piston out of a crank’s rotation, to find the point of a rolling wheel that touches the road with zero speed. Describing is kinematics. This chapter asks the harder question one line earlier: WHAT MADE IT MOVE LIKE THAT? Kinetics is Newton’s second law put to work — every acceleration you computed last chapter is now the unknown on the right side of an equation whose left side is the forces you can see. The method is one line long: ΣF = m·a. The craft is everything around that line.' },
  { kind: 'para', text: 'The craft lives in a single drawing habit that the great dynamics texts drilled for a century and that this lesson makes the spine of the whole chapter: draw TWO pictures, not one. The first is the free-body diagram — the body alone, carrying every force the world applies to it: gravity, contacts, tensions, friction, pushes. The second is the kinetic diagram — the same body, carrying not forces but the RESULTANT RESPONSE: for a particle a single vector m·a in the direction of the acceleration; for a rigid body the pair m·a_G at the mass center and the couple I_G·α. The second law is simply the statement that these two pictures are the same picture read in two languages — the force side and the response side. Every worked example in this lesson carries the pairing side by side, and every exam solution that forgets the pairing eventually forgets a term.' },
  { kind: 'para', text: 'Why insist on the second picture when the equation already fits on one line? Because the kinetic diagram is where the direction of the acceleration is DECIDED before algebra begins. A crate pushed up a slope accelerates up the slope; a car cresting a bridge accelerates DOWNWARD even at constant speed (the direction is turning); a rod falling about its pin accelerates its mass center at three quarters of g while its far end races ahead. None of those directions are guessable from the forces alone — they come from the motion you already understand from chapter 7. The kinetic diagram is chapter 7 and chapter 8 shaking hands: the kinematics you computed becomes the response side, and the forces must now explain it.' },
  { kind: 'callout', tone: 'insight', title: 'The chapter in one sentence', text: 'Draw the free-body diagram (what the world does) beside the kinetic diagram (what the body does), and the equations of motion are the equality between them — with a different set of active rows for each of the three motion species.' },
]

/* ==================== sec 1 — the second law, read properly ==================== */
const sec1Blocks: Block[] = [
  { kind: 'heading', text: '1 · The second law as an engine, not a slogan' },
  { kind: 'para', text: 'Write the law in its honest form first: ΣF = dp/dt = m·a, the rate of change of momentum equals the resultant external force. Three readings of that line are load-bearing for everything that follows. It is a VECTOR equation — the force sum and the acceleration agree component by component, so one scalar ΣF = ma is really two or three equations (x and y here, plus n and t when the path curves). It is a LOCAL law — the force at this instant fixes the acceleration at this instant, with no memory of what happened a second ago; that is why kinetics problems are solved at named instants (“the moment of release”) with no integration unless you ask one. And it reads EXTERNAL forces only — the forces between parts of the body or of the system cancel in pairs and never appear on the left side.' },
  { kind: 'para', text: 'The mass m in m·a is the inertia register: the body’s resistance to having its velocity changed. The NCERT class XI mechanics register carries the same line we do — Newton’s second law as the relation between the net external force and the acceleration of the system as a whole — and adds the caution that makes kinetic problems honest: F at a point determines a at that same point. If the resultant is zero the acceleration is zero and the body coasts; that sentence is the whole of statics (chapters 1 through 6 of this book) living as a special case of kinetics. Every equilibrium problem you solved was a kinetics problem whose kinetic diagram happened to be empty. That is not a trick of wording; it is why the two-diagram habit is safe — in statics the right panel is blank, and the left panel must close by itself.' },
  { kind: 'para', text: 'Units deserve one honest paragraph because exam papers police them. With mass in kilograms and acceleration in m s⁻², the force unit is the newton: 1 N = 1 kg·m s⁻² — a definition, not a conversion. For a rigid body the rotational rows need the mass moment of inertia I (kg·m²), which chapter 5’s area machinery mass-produced: the rod about its end carries I = mL²/3, the solid disc about its center I = mR²/2, the sphere I = 2mR²/5. The moment of inertia is the rotational inertia register — how far the body’s mass sits from the spin axis — and it enters the moment rows exactly where m enters the force rows. A couple in N·m produces angular acceleration α in rad s⁻² through I in kg·m², and the arithmetic closes only when every unit is honest.' },
  { kind: 'callout', tone: 'definition', title: 'The kinetic diagram, formally', text: 'For a particle: a single vector m·a drawn at the body, pointing along the acceleration. For a rigid body in plane motion: the vector m·a_G drawn at the mass center G, PLUS the couple I_G·α drawn on the body. The free-body diagram and the kinetic diagram are equal panel by panel: force rows equal the vector, moment rows equal the couple.' },
  { kind: 'derivation', title: 'Why the moment row of a translating rigid body says ΣM_G = 0', statement: 'A rigid body in pure translation has every point sharing the same acceleration a (chapter 7’s species table). With no rotation, α = 0, so the angular side of the second law about the mass center reads zero. But about any OTHER point P the moment rows must still balance — the kinetic diagram carries m·a at G, whose moment about P must be paid by the forces.',
    steps: [
      { label: 'Take moments about an arbitrary point P', explanation: 'ΣM_P = r_G/P × m·a_G + I_G·α; for pure translation α = 0, leaving ΣM_P = (m·a_G)·d where d is the perpendicular arm from P to the line of m·a_G.' },
      { label: 'About G itself the arm vanishes', explanation: 'd = 0 when P = G, so ΣM_G = 0 — the forces must moment-balance about the mass center even while the body accelerates. This is the row exam solutions forget.' },
      { label: 'The W3 slab will spend this row', explanation: 'In section 3 a 60 kg slab pulled by a rope at 0.5 m above the floor has NO moment to spare about G — so the normal force N shifts forward by x = P·h/N = 0.254842 m to pay the pull’s moment. The physics of tipping starts exactly here.' },
    ],
    result: 'Translation: ΣFx = m·(a_G)x, ΣFy = m·(a_G)y, ΣM_G = 0 — three rows, zero rotation.' },
]

/* ==================== sec 2 — the particle reads ==================== */
const sec2Blocks: Block[] = [
  { kind: 'heading', text: '2 · Particle kinetics: the x-y read and the n-t read' },
  { kind: 'para', text: 'A particle has no rotation to budget, so its kinetic diagram is one vector and the method is one force-sum per direction. The x-y form needs only a consistent sign convention: pick the positive directions, draw the free-body diagram with every force honestly placed, draw the kinetic diagram with m·a in the KNOWN direction of the acceleration, and write one row per axis. The classic trap is not algebra but bookkeeping — a force drawn on the wrong side, a normal forgotten, friction pointed in the direction the writer wished the motion had. The free-body diagram is a contract: whatever you draw on it must be a real external force with a real origin (gravity at G, contact along the normal, friction along the surface opposing relative sliding).' },
  { kind: 'example', title: 'Witness W1 — the crate pushed up the incline (the x-form read)', steps: [
    'Split: a 12 kg crate rides a 25° incline with μk = 0.25, pushed up-slope by P = 90 N parallel to the slope; g = 9.81 m s⁻². Wanted: the acceleration.',
    'Draw the two panels: FBD carries W = mg = 12 × 9.81 = 117.72 N straight down, N perpendicular to the slope, f up-slope (the crate slides UP, so friction fights DOWN-slope — draw it against the motion), and P up-slope.',
    'Take: the perpendicular row first, because it fixes the friction. No acceleration perpendicular to the slope, so N = W cos25° = 117.72 × 0.906308 = 106.691 N.',
    'So: f = μk·N = 0.25 × 106.691 = 26.673 N. The along-slope row now closes: P − W sin25° − f = m·a → 90 − 117.72 × 0.422618 − 26.673 = 90 − 49.755 − 26.673 = 13.575 N.',
    'Check: a = 13.575/12 = 1.131395 m s⁻² up the slope — small but positive: the push wins by a nose over gravity-and-friction’s 76.428 N of opposition.',
    'Hence: the kinetic diagram carries m·a = 13.575 N pointing up-slope; the two panels read together ARE the solution.',
  ] },
  { kind: 'figure', caption: 'W1 drawn as the method demands — the free-body diagram (W = 117.72, N = 106.691, f = 26.673, P = 90) beside the kinetic diagram (m·a = 13.575 N up-slope); the equation is the two panels read together', svg: mech8AF1() },
  { kind: 'para', text: 'When the path curves, the honest axes are n-t, not x-y. The normal-tangential frame of chapter 7 pays twice here: the acceleration decomposes into aₜ = dv/dt along the path and aₙ = v²/ρ toward the center of curvature, so the second law rows become ΣFₜ = m·aₜ and ΣFₙ = m·v²/ρ. The normal row is where the money is: it is the row that prices ride comfort, bridge loads and the weightless speed, because the forces pointing toward the center of curvature must SUM to the value the kinematics demands. On a convex crest the demanded resultant points DOWN (the direction is turning), so the road’s normal force must be LESS than the weight — the car is, in the load sense, lighter.' },
  { kind: 'example', title: 'Witness W2 — the crest read (the n-t form at work)', steps: [
    'Split: a 1400 kg car crosses a convex bridge modeled as an arc of ρ = 60 m at a steady v = 12 m s⁻¹; g = 9.81 m s⁻². Wanted: the normal force at the crest.',
    'Draw: at the crest the n direction points straight DOWN (toward the arc’s center below); the FBD carries N up and W = 1400 × 9.81 = 13734 N down.',
    'Take: the n-row (inward positive, inward = down at the crest): W − N = m·aₙ with aₙ = v²/ρ = 144/60 = 2.4 m s⁻².',
    'So: N = W − m·aₙ = 13734 − 1400 × 2.4 = 13734 − 3360 = 10374 N — only 0.7554 of the static weight.',
    'Check: push the speed to the weightless value where N → 0: v = √(gρ) = √(9.81 × 60) = √588.6 = 24.261080 m s⁻¹ — above it, the car leaves the road and the t-row still holds but the n-row has nothing left to enforce.',
    'Hence: the same car on a concave dip would read N = m(g + v²/ρ) — the sign of the curvature decides whether the road carries less or more.',
  ] },
  { kind: 'figure', caption: 'W2 at the crest — the n axis pointing down into the arc, N = 10374 N up against mg = 13734 down, the m·aₙ = 3360 N resultant inward; the weightless register sits at 24.261080 m s⁻¹', svg: mech8AF2() },
  { kind: 'callout', tone: 'exam', title: 'The crest-and-dip pair is the exam’s favourite n-t question', text: 'One sign flip separates them: on a crest the inward direction is down so N = m(g − v²/ρ); in a dip the inward direction is up so N = m(g + v²/ρ). The demanded aₙ = v²/ρ never changes sign — only your choice of which way is “inward” does. Draw the n axis FIRST, then fill the row.' },
]

/* ==================== sec 3 — rigid-body translation ==================== */
const sec3Blocks: Block[] = [
  { kind: 'heading', text: '3 · Rigid-body translation: the row nobody writes' },
  { kind: 'para', text: 'When a rigid body translates — wardrobe sliding across a floor, cabinet riding a truck, the fork of a forklift lifting a pallet without tilting — every point of it shares one acceleration a_G and the angular side sleeps. The force rows are the particle’s rows with m·a_G on the kinetic side. But the moment row ΣM_G = 0 is the translation-specific discipline, and it is the row that turns “will it tip?” from a guess into arithmetic: the forces must moment-balance about the mass center even though the body accelerates. That single row relocates the normal force along the contact face, and the normal force’s position IS the tipping question.' },
  { kind: 'example', title: 'Witness W3 — the slab and the shifted normal (the ΣM_G = 0 read)', steps: [
    'Split: a 60 kg slab is dragged across a rough floor by a rope pulling P = 300 N horizontally at h = 0.5 m above the floor; μk = 0.3; g = 9.81 m s⁻². Wanted: the acceleration and where N acts.',
    'Draw: FBD carries W = 60 × 9.81 = 588.6 N down at G, N up somewhere along the base, f = μk·N opposing the slide, P at height h. Kinetic diagram: m·a_G horizontal.',
    'Take the force rows: vertical — N = W = 588.6 N (no vertical acceleration); horizontal — P − f = m·a_G with f = 0.3 × 588.6 = 176.58 N, so 300 − 176.58 = 123.42 = 60·a_G.',
    'So: a_G = 2.057 m s⁻². Now the moment row about G: P acts at arm h below-ish G, N acts at arm x in FRONT of G: P·h − N·x = 0 → x = P·h/N = 300 × 0.5/588.6 = 0.254842 m.',
    'Check: the shift is forward — the normal hurries ahead of the mass center to pay the pull’s tipping moment, exactly as the kinetic-diagram moment row demands. If x ever tried to leave the base (x > half the base length), rotation begins and this lesson’s method hands the body to the general-plane rows of section 5.',
    'Hence: the normal force under a dragged cabinet is NOT centered, and its offset is computable to six decimals — the honesty of ΣM_G = 0 priced in millimetres.',
  ] },
  { kind: 'figure', caption: 'W3 with the shift visible — the pull P = 300 N at h = 0.5 m above G is paid by N = 588.6 N moving x = 0.254842 m forward of G; the moment row ΣM_G = 0 is what moves the normal', svg: mech8AF3() },
  { kind: 'para', text: 'Curvilinear translation — the body keeps its orientation while its mass center rides a curve, like a cabin on a Ferris wheel with the gondola level — runs the same rows in n-t dress: ΣFₙ = m·(a_G)ₙ = m·v²/ρ and ΣFₜ = m·(a_G)ₜ, with ΣM_G = 0 unchanged. The UW ME230 register (the Hibbeler ch.17 frame) builds exactly this ladder — translation first because it is the rigid-body species with no couple on the kinetic side — and its procedure card is worth memorizing in five steps: establish the axes; draw FBD and kinetic diagram; identify unknowns; apply the three rows; and remember friction opposes the relative motion it fights, not the direction you hope for. Five steps, every translation problem, no exceptions.' },
  { kind: 'table', caption: 'The three motion species and their active equation rows (the chapter-7 census, now with kinetics)', head: ['Species', 'Force rows', 'Moment row', 'Kinetic diagram carries'], rows: [
    ['Particle (any path)', 'ΣFₙ = m v²/ρ; ΣFₜ = m aₜ (or ΣFx, ΣFy)', '— (no rotational side)', 'single vector m·a'],
    ['Rigid body, translation', 'ΣFx = m(a_G)x; ΣFy = m(a_G)y', 'ΣM_G = 0', 'vector m·a_G only'],
    ['Rigid body, fixed-axis rotation', 'ΣFx = m(a_G)x; ΣFy = m(a_G)y', 'ΣM_O = I_O α', 'm·a_G + the couple I_O α'],
    ['Rigid body, general plane motion', 'ΣFx = m(a_G)x; ΣFy = m(a_G)y', 'ΣM_G = I_G α', 'm·a_G + the couple I_G α'],
  ] },
  { kind: 'callout', tone: 'warn', title: 'The exam’s quietest trap lives in this table', text: 'Forgetting ΣM_G = 0 on a translating body does not fail the algebra — it fails the PHYSICS: without that row there is nothing forcing the normal force to shift, and the tipping answer silently becomes “it never tips.” If the problem asks where N acts, the moment row is not optional. Write all three rows every time, then cross out the ones the species retires.' },
]

/* ==================== sec 4 — fixed-axis rotation ==================== */
const sec4Blocks: Block[] = [
  { kind: 'heading', text: '4 · Fixed-axis rotation: the couple does the talking' },
  { kind: 'para', text: 'A body pinned to rotate about a fixed axis O keeps chapter 7’s kinematic promises — a_G = r_G/O · α tangentially plus the centripetal v²r terms — and gains one new engine row: ΣM_O = I_O·α, the moment of the external forces about the PIN equals the moment of inertia about the pin times the angular acceleration. Taking the moment row about the pin is the whole trick: the pin’s unknown reaction components O_x and O_y have zero arm there, so they vanish from the α-row and the rotation is priced without them; the force rows then sell those same reactions afterwards. This order — moment row first for α, force rows second for the reactions — is the fixed-axis habit, and it is why the pin is the kinetically kindest point on the body.' },
  { kind: 'example', title: 'Witness W4 — the rod released from horizontal (the dynamic pin reaction)', steps: [
    'Split: a uniform rod, m = 6 kg and L = 1.2 m, is pinned at its end O and released from rest in the horizontal position; g = 9.81 m s⁻². Wanted: α at release and the pin reaction.',
    'Draw: FBD carries W = 6 × 9.81 = 58.86 N down at mid-span (G at L/2) and the pin components at O; the kinetic diagram carries m·a_G down (at release ω = 0, so no centripetal term yet) and the couple I_O·α.',
    'Take the moment row about O: I_O = mL²/3 = 6 × 1.44/3 = 2.88 kg·m²; the only moment is gravity’s: τ_O = mg·(L/2) = 58.86 × 0.6 = 35.316 N·m.',
    'So: α = τ_O/I_O = 35.316/2.88 = 12.2625 rad s⁻² — the honest general result 3g/2L wearing numbers.',
    'Check the mass-center row: a_G = (L/2)·α = 0.6 × 12.2625 = 7.3575 m s⁻² down — exactly 3g/4: the free end outruns g while G falls at three quarters of it, and the pin must be HOLDING the near end back.',
    'Hence the force rows sell the pin: ΣFy = m·a_Gy → O_y − mg = −m·a_G, so O_y = m(g − a_G) = 6 × (9.81 − 7.3575) = 14.715 N — exactly mg/4 — and O_x = 0 because nothing accelerates horizontally at this instant. The pin carries a QUARTER of the weight at release: the dynamic pin reaction, invisible to any static read.',
  ] },
  { kind: 'figure', caption: 'W4 at the release instant — gravity’s 58.86 N at mid-span against the kinetic side’s m·a_G = 44.145 N (3g/4) and the I_O·α = 35.316 N·m couple; the pin read O_y = mg/4, O_x = 0', svg: mech8AF4() },
  { kind: 'para', text: 'The rod’s release instant teaches the discipline of INSTANT-kinetics: the rows are written at a named configuration, with the kinematic terms that belong to it switched on or off honestly. At release ω = 0 kills every centripetal acceleration; a moment later the rod has swung and a_G grows an inward component (L/2)ω² pointing along the rod toward the pin, the pin’s O_x wakes up, and the α has fallen because gravity’s arm shortened to mg(L/2)cosθ. The same three rows price every one of those instants — only the kinematic dressing changes. And when the question asks for ω at the bottom, that is an energy question (chapter 9’s engine): the honest preview here is ω = √(3g/L) = 4.952272 rad s⁻¹, and the two engines will agree because both descend from the same second law.' },
  { kind: 'callout', tone: 'insight', title: 'Why the pin reaction is “dynamic”', text: 'A static read of the horizontal rod predicts the pin carries the full weight mg = 58.86 N. The kinetic read gives mg/4 = 14.715 N. The difference is not an error in either — it is the sentence “the mass center is accelerating downward at 3g/4, so the support only supplies the balance.” Machines live in these gaps: bearings, pins and hinges are sized by dynamic reactions, never by static ones.' },
]

/* ==================== sec 5 — general plane motion ==================== */
const sec5Blocks: Block[] = [
  { kind: 'heading', text: '5 · General plane motion: both rows live' },
  { kind: 'para', text: 'General plane motion — translation and rotation happening at once, the rolling wheel and the crank-slider and the connecting rod of chapter 7 — is the full engine: the force rows price m·a_G, the moment row about the mass center prices I_G·α, and the two rows are TIED by the kinematic bond that made chapter 7’s rolling wheel honest: a = α·R for rolling without slipping. The kinetic diagram carries BOTH the vector and the couple, and the method is to treat the pair as a system of equations in (a_G, α) with the no-slip bond closing the loop. Rolling bodies are the archetype, so the rolling witness below is the one to internalize.' },
  { kind: 'example', title: 'Witness W5 — the cylinder pulled at its center (rolling without slipping)', steps: [
    'Split: a solid cylinder, m = 20 kg and R = 0.3 m (I_G = mR²/2 = 0.9 kg·m²), is pulled right by a horizontal F = 48 N applied at its center on a floor with enough grip; g = 9.81 m s⁻². Wanted: a_G, α, and the minimum μs for the no-slip claim to hold.',
    'Draw: FBD carries F right at the hub, f left at the contact (whichever way friction really points, the algebra fixes it — assume left, keep signs honest), W = 196.2 N down, N = 196.2 N up (no vertical acceleration). Kinetic diagram: m·a_G right + I_G·α clockwise.',
    'Take the force row: F − f = m·a → 48 − f = 20a. Take the moment row about G: f·R = I_G·α → f × 0.3 = 0.9α.',
    'So the bond closes it: a = αR → α = a/0.3, so f = 0.9a/0.3 = 3a. Then 48 − 3a = 20a → a = 48/23 = 2.0870? — NO: f = I_G·a/R² = 0.9a/0.09 = 10a, so 48 − 10a = 20a → a = 1.6 m s⁻² and f = 16 N. The first slip is exactly the exam’s trap — I_G a/R², not I_G a/R.',
    'Check: α = a/R = 1.6/0.3 = 5.333333 rad s⁻², and the moment row reads f·R = 16 × 0.3 = 4.8 = I_G·α = 0.9 × 5.333333 ✓. The general closed form is worth memorizing: a = F/(m + I_G/R²) = F/(1.5m) for a solid disc — here 48/30 = 1.6 ✓.',
    'Hence: grip must supply μs ≥ f/N = 16/196.2 = 0.081549; below that the wheel spins and the kinetic diagram needs the sliding rewrite.',
  ] },
  { kind: 'figure', caption: 'W5 in two panels — left: F = 48 N at the hub, f = 16 N at the contact opposing the roll, W and N equal at 196.2 N; right: the kinetic diagram carrying both m·a = 32 N and I_G·α = 4.8 N·m, tied by the bond a = αR', svg: mech8AF5() },
  { kind: 'example', title: 'Witness W6 — the pulley pair (one kinetic diagram per body)', steps: [
    'Split: block A (8 kg) lies on a smooth table, tied over a light frictionless pulley to hanging block B (5 kg); g = 9.81 m s⁻². Wanted: a and T.',
    'Draw BOTH pairs: A’s FBD (N up, W_A = 78.48 down, T toward the pulley) beside A’s kinetic diagram (m_A·a toward the pulley); B’s FBD (T up, W_B = 49.05 down) beside B’s kinetic diagram (m_B·a down).',
    'Take: one row each — for A: T = m_A·a; for B: m_B·g − T = m_B·a.',
    'So: add them (T cancels — the pulley merely bends the rope): m_B·g = (m_A + m_B)·a → a = 5 × 9.81/13 = 3.773077 m s⁻².',
    'Check: T = m_A·a = 8 × 3.773077 = 30.184615 N, and B’s row replays it: 49.05 − 30.184615 = 18.865385 = 5 × 3.773077 ✓.',
    'Hence: connected bodies are ONE system in the acceleration and SEPARATE diagrams in the forces — the adding trick is legal precisely because the tension is internal to the pair.',
  ] },
  { kind: 'figure', caption: 'W6 bookkept honestly — block A (8 kg) on the smooth table and block B (5 kg) hanging, each with its own force row, both carrying the shared a = 3.773077 m s⁻²; the tension T = 30.184615 N is internal to the pair', svg: mech8AF6() },
  { kind: 'callout', tone: 'exam', title: 'The rolling closed-form family, priced once', text: 'a = F/(m + I/R²) at the hub: solid disc → F/1.5m; ring → F/2m; solid sphere → F/(7m/5). The denominator m + I/R² is the translational mass PLUS the rotational inertia expressed in mass units — that is why the ring accelerates worst at equal m: all its inertia lives at R. Every rolling exam question is this line with different furniture.' },
]

/* ==================== sec 6 — the species table and the traps ==================== */
const sec6Blocks: Block[] = [
  { kind: 'heading', text: '6 · The choice procedure and the trap census' },
  { kind: 'para', text: 'Close the lesson with the working procedure as a checklist, because under exam pressure the three species blur. One: NAME THE SPECIES from the constraints — pin (fixed axis), rolling or link (general plane), nothing but sliding (translation), a dot (particle). Two: DRAW THE TWO PANELS — free-body with every external force honestly placed, kinetic diagram with m·a_G and, when the species demands, the couple I·α in the direction the kinematics say. Three: CHOOSE THE MOMENT POINT that retires unknowns — the pin for fixed axis (reactions vanish), the mass center for plane motion (ΣM_G = I_G·α is always legal). Four: WRITE THE BOND — a = αR rolling, the rope constraint for pulleys, a_G = r·α at named radii for pinned bodies. Five: SOLVE THE ROWS in the order kinematics-suggests, and CHECK by replaying one row in the closed form.' },
  { kind: 'list', items: [
    'Forgetting ΣM_G = 0 in translation — the N-shift question then has no equation to answer it.',
    'Pointing friction “against the push” instead of against the relative sliding — on the incline of W1 the crate slides UP, so friction points DOWN-slope; assume, then let the algebra confirm.',
    'Moment rows taken about a non-pin point in general plane motion without carrying the (m·a_G)·d term — ΣM_G = I_G·α is always legal; ΣM_P needs the kinetic-diagram moment added.',
    'The rolling slip of writing f = I·a/R instead of I·a/R² — witness W5’s deliberately-raced wrong branch exists so you price it once, correctly, here.',
    'Dynamic pin reactions quoted from a static read — the rod’s pin carries mg/4 at release, not mg; machines are sized in the gap.',
    'Sign discipline on the n-axis — the crest and the dip differ only in which way “inward” points; draw the axis before writing the row.',
  ] },
  { kind: 'para', text: 'Where does this engine hand off? The second law is the INSTANT engine — it answers “what is happening now.” Two sibling formulations await in chapter 9: the work-energy engine integrates the rows over a path to trade force for speed without timing the trip, and the impulse-momentum engine integrates over time to trade force for velocity change during an interval. Exam papers name the trio “the formulation census,” and the skill they test is choosing: acceleration now (this chapter), velocity after a journey or a height change (work-energy), velocity after a push or a collision (impulse-momentum). Chapter 8’s kinetic diagram remains the ground floor of all three — every energy and momentum statement is this chapter’s rows wearing integrals.' },
  { kind: 'callout', tone: 'historical', title: 'The two-diagram habit’s century of service', text: 'The pairing of “free-body diagram” with “kinetic diagram” was drilled into a century of engineering curricula by the texts this shelf cites — Beer & Johnston’s Vector Mechanics carried the mv (later m·a) diagram beside the FBD from its earliest editions, and Hibbeler’s Dynamics still numbers it as a named procedure step. The habit survives because it catches errors the equation alone forgives until exam day.' },
]

/* ==================== terms ==================== */
const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'kinetics', def: 'the study of forces as CAUSES of motion — Newton’s second law connecting ΣF to m·a; kinematics described the motion, kinetics explains it.' },
    { term: 'free-body diagram (FBD)', def: 'the body alone with every EXTERNAL force applied to it — gravity at G, normals along contacts, friction against sliding, pulls and tensions; the force side of the second law.' },
    { term: 'kinetic diagram', def: 'the companion panel carrying the response — the vector m·a for a particle; m·a_G plus the couple I_G·α for a rigid body; the second law says the two panels are equal.' },
    { term: 'mass moment of inertia (I)', def: 'the rotational inertia register in kg·m²: rod about its end mL²/3, solid disc mR²/2, sphere 2mR²/5; enters the moment rows exactly where m enters the force rows.' },
    { term: 'equations of motion', def: 'the per-species rows: translation ΣF = m·a_G with ΣM_G = 0; fixed axis ΣM_O = I_O·α; general plane motion ΣF = m·a_G with ΣM_G = I_G·α.' },
    { term: 'fixed-axis rotation', def: 'motion pinned to one axis; the moment row taken about the pin retires the reaction unknowns, and the force rows sell them afterwards.' },
    { term: 'general plane motion', def: 'translation and rotation together; both the vector and the couple live on the kinetic diagram, tied by the kinematic bond (rolling: a = αR).' },
    { term: 'no-slip bond', def: 'for rolling without slipping, a_G = α·R joins the two rows; the closed form a = F/(m + I/R²) folds mass and rotational inertia into one denominator.' },
    { term: 'dynamic pin reaction', def: 'the support force computed WITH the acceleration terms — the released rod’s pin carries mg/4, not mg; bearings and hinges are sized by these, never by static reads.' },
    { term: 'connected bodies', def: 'bodies tied by ropes or contact sharing one acceleration: one kinetic diagram per body, the tension internal to the pair, the adding trick legal because it cancels.' },
  ] },
]

/* ==================== formula bank ==================== */
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'Newton’s second law (particle)', latex: '\\sum F = m\\,a', note: 'vector equation; one row per chosen direction; F at an instant fixes a at that instant' },
  { kind: 'formula', name: 'n-t rows (curved path)', latex: '\\sum F_n = m\\,v^2/\\rho \\quad \\sum F_t = m\\,a_t', note: 'W2: crest N = m(g − v²/ρ) = 10374 N; dip adds instead' },
  { kind: 'formula', name: 'translation (rigid body)', latex: '\\sum F_x = m(a_G)_x,\\ \\sum F_y = m(a_G)_y,\\ \\sum M_G = 0', note: 'W3: N shifts x = P·h/N = 0.254842 m to pay the pull’s moment' },
  { kind: 'formula', name: 'fixed-axis rotation', latex: '\\sum M_O = I_O\\,\\alpha', note: 'W4: rod release α = 3g/2L = 12.2625 rad s⁻², O_y = mg/4 = 14.715 N' },
  { kind: 'formula', name: 'general plane motion', latex: '\\sum M_G = I_G\\,\\alpha \\quad\\text{with}\\quad \\sum F = m\\,a_G', note: 'W5: rolling a = F/(m + I/R²) = 2F/3m = 1.6 m s⁻², f = F/3 = 16 N' },
  { kind: 'formula', name: 'no-slip bond', latex: 'a_G = \\alpha\\,R', note: 'closes the rolling pair of rows; μ_min = f/N = 0.081549 must hold' },
]

/* ==================== quiz ==================== */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Check yourself — 8.1', items: [
    {
      q: 'In the two-diagram method, what does the KINETIC diagram carry that the free-body diagram does not?',
      options: [
        'The response side: the vector m·a for a particle, or m·a_G with the couple I_G·α for a rigid body',
        'The weight of the body drawn at the geometric center instead of the mass center',
        'The internal forces between the parts of the body, which the FBD leaves out',
        'The friction force drawn in whatever direction the motion ends up taking',
        'The normal force, which only acts when the body touches the kinetic diagram',
      ],
      answer: 0,
      explain: 'The kinetic diagram is the response panel — m·a (or m·a_G + I_G·α) — while the FBD carries only external forces. Internal forces appear on neither panel; weight sits at G on BOTH panels, and friction belongs to the FBD only.',
    },
    {
      q: 'A rigid body translates across a floor while accelerating. Its moment row about the mass center reads:',
      options: [
        'ΣM_G = 0, and the forces must moment-balance about G even as the body accelerates',
        'ΣM_G = I_G·α, because every rigid body spins a little while it slides',
        'ΣM_G = m·a_G·d for any point chosen as the moment center',
        'No moment row exists for translation — only the force rows are written',
        'ΣM_G = mg·h, with h the height of the pull above the floor',
      ],
      answer: 0,
      explain: 'For pure translation α = 0, so the moment row about G reads zero: the normal force must shift to balance the pull’s moment (W3). The I_G·α row belongs to plane motion; the m·a_G·d arm statement holds about OTHER points, not about G itself; and erasing the row is precisely the error that makes tipping questions unanswerable.',
    },
    {
      q: 'A car crosses a convex bridge crest at speed v on an arc of radius ρ. The normal force from the road is:',
      options: [
        'N = m(g + v²/ρ), larger than the weight because the car presses harder on a curve',
        'N = mg, unchanged — curvature affects only the horizontal force rows',
        'N = m(g − v²/ρ), smaller than the weight because the demanded aₙ points downward at the crest',
        'N = m·v²/ρ alone, the weight having no component along the n axis',
        'N = m(g − v), the speed entering the row directly rather than squared over the radius',
      ],
      answer: 1,
      explain: 'At the crest the inward (n) direction points down, so W − N = m·v²/ρ and N = m(g − v²/ρ): the road carries LESS. The plus-sign version belongs to a concave dip; weight always acts; and v enters as v²/ρ, never linearly.',
    },
    {
      q: 'A uniform rod pinned at one end is released from rest in the horizontal position. At that instant the pin carries a vertical reaction of:',
      options: [
        'The full weight mg, because nothing has started moving yet',
        'mg/4, because the mass center accelerates downward at 3g/4 and the pin supplies only the balance',
        'Zero, since the rod is in free fall about its pin',
        'mg/2, split evenly by symmetry between the two halves of the rod',
        '2mg, the dynamic overshoot of a rotating release',
      ],
      answer: 1,
      explain: 'At release α = 3g/2L so a_G = (L/2)α = 3g/4 downward; the row O_y − mg = −m·a_G gives O_y = mg − 3mg/4 = mg/4. The static answer mg is exactly the trap — pin reactions are DYNAMIC quantities; the free-fall and symmetry options misread both rows, and no release ever doubles the load here.',
    },
    {
      q: 'A solid cylinder is pulled at its center by a horizontal force F and rolls WITHOUT slipping. Its center acceleration is:',
      options: [
        'a = F/m — rolling transfers the whole pull to the mass, friction doing no work',
        'a = 2F/m, friction doubling the pull as it pushes the cylinder forward',
        'a = F/(2m) — the no-slip bond halves the effective mass of any rolling body',
        'a = F·R/I_G, the acceleration set by the rotational side alone',
        'a = F/(m + I_G/R²) = F/1.5m for the solid disc, the rotational inertia riding in the denominator',
      ],
      answer: 4,
      explain: 'The bond a = αR ties f = I_G·a/R² into the force row, giving a = F/(m + I_G/R²); for a solid disc I_G = mR²/2 so the denominator is 1.5m. The ring would ride at F/2m — geometry, not a universal halving — and friction points OPPOSITE the pull here, subtracting, never adding.',
    },
  ] },
]

/* ==================== exercises ==================== */
const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Practice — 8.1 (L1 recall · L2 read · L3 build · L4 connect · L5 price · L6 stretch)', sets: [
    { level: 'L1', questions: [
      { q: 'A 15 kg crate on a 30° incline (μk = 0.2) is pushed up-slope by P = 120 N parallel to the slope. Find the normal force, the friction force, and the acceleration (g = 9.81 m s⁻²).',
        solution: ['Split: the FBD carries W = 147.15 N down, N ⊥ slope, f down-slope (the crate slides up), P up-slope; the kinetic diagram carries m·a up-slope.', 'Take the ⊥ row (no ⊥ acceleration): N = W cos30° = 147.15 × 0.866025 = 127.435638 N.', 'So: f = μk·N = 0.2 × 127.435638 = 25.487128 N.', 'The along row: P − W sin30° − f = m·a → 120 − 73.575 − 25.487128 = 20.937872 N.', 'So: a = 20.937872/15 = 1.395858 m s⁻² up-slope.', 'Check: replay the closed form — W sin30° + μk·W cos30° = 73.575 + 25.487128 = 99.062128; P beats it by 20.937872 ✓.', 'Hence: N = 127.435638 N, f = 25.487128 N, a = 1.395858 m s⁻² up-slope.'],
        answer: 'N = 127.435638 N; f = 25.487128 N; a = 1.395858 m s⁻² up-slope' },
      { q: 'A 70 kg passenger stands on a lift’s scale. What does the scale read when the lift accelerates (a) upward at 2 m s⁻², (b) downward at 2 m s⁻² (g = 9.81 m s⁻²)?',
        solution: ['Split: the FBD carries N up and mg = 686.7 N down; the kinetic diagram carries m·a up or down.', 'Take row (a), up positive: N − mg = m·a → N = 70 × (9.81 + 2) = 826.7 N.', 'Take row (b): N − mg = −m·a → N = 70 × (9.81 − 2) = 546.7 N.', 'Check: at a = 0 both collapse to 686.7 N — the static special case ✓.', 'Hence: the scale reads 826.7 N riding up and 546.7 N descending — the same two-diagram row with the sign of a flipped.'],
        answer: '826.7 N upward-accelerating; 546.7 N downward-accelerating' },
      { q: 'A 40 kg crate on a level floor (μk = 0.35) is pulled horizontally with P = 150 N. Find the acceleration.',
        solution: ['Split: N = mg = 392.4 N (no vertical motion), f = μk·N = 0.35 × 392.4 = 137.34 N opposing the slide.', 'Take: P − f = m·a → 150 − 137.34 = 12.66 = 40a.', 'So: a = 0.3165 m s⁻².', 'Check: the pull beats friction by only 3.2 percent — a slow, honest slide ✓.', 'Hence: a = 0.3165 m s⁻² in the pull direction.'],
        answer: 'a = 0.3165 m s⁻²' },
    ] },
    { level: 'L2', questions: [
      { q: 'A 1000 kg car crosses a convex crest of radius 45 m at 15 m s⁻¹. Find the normal force at the crest and the speed at which the car would just leave the road (g = 9.81 m s⁻²).',
        solution: ['Split: at the crest the n axis points down; the FBD carries N up and W = 9810 N down; aₙ = v²/ρ.', 'Take: W − N = m·v²/ρ → aₙ = 225/45 = 5 m s⁻², so N = 1000 × (9.81 − 5) = 4810 N.', 'So: the road carries 4810/9810 = 0.4903 of the static weight — the crest halves the load.', 'The leave-the-road speed: N → 0 requires v² = gρ → v = √(9.81 × 45) = √441.45 = 21.010712 m s⁻¹.', 'Check: below 21.010712 the row still has an N to solve for; above it, the crest’s curvature demands more than gravity can supply ✓.', 'Hence: N = 4810 N; the weightless speed is 21.010712 m s⁻¹ ≈ 75.6 km/h.'],
        answer: 'N = 4810 N (0.4903 of weight); v_float = 21.010712 m s⁻¹' },
      { q: 'The same car model (800 kg) crosses a concave dip of radius 40 m at 12 m s⁻¹. Find the normal force in the dip bottom.',
        solution: ['Split: in a dip the n axis points UP (toward the arc’s center above); the FBD carries N up and W = 7848 N down.', 'Take: N − W = m·v²/ρ → aₙ = 144/40 = 3.6 m s⁻², so N = 800 × (9.81 + 3.6) = 10728 N.', 'So: the dip loads the suspension at 10728/7848 = 1.3670 of static weight.', 'Check: the crest variant with the same numbers would have read 800 × (9.81 − 3.6) = 4968 N — one sign, 2.16× the load swing ✓.', 'Hence: N = 10728 N in the dip — the sign of curvature is the whole answer.'],
        answer: 'N = 10728 N (1.3670 of static weight)' },
      { q: 'A cyclist takes a flat curve of radius 75 m at a steady 18 m s⁻¹ while braking at 2 m s⁻². Find the magnitude and direction of the total acceleration.',
        solution: ['Split: braking makes aₜ = −2 m s⁻² along the path; turning makes aₙ = v²/ρ toward the curve center.', 'Take: aₙ = 324/75 = 4.32 m s⁻².', 'So: |a| = √(aₜ² + aₙ²) = √(4 + 18.6624) = √22.6624 = 4.760504 m s⁻².', 'Check: the n-share dominates (4.32 vs 2) — the rider is spending more grip on steering than on slowing ✓.', 'Hence: |a| = 4.760504 m s⁻², angled atan(4.32/2) = 65.166046° from the path toward the curve center.'],
        answer: '|a| = 4.760504 m s⁻² at 65.166046° from the path direction' },
    ] },
    { level: 'L3', questions: [
      { q: 'An 80 kg crate is dragged by a rope pulling P = 240 N horizontally at h = 0.6 m above the floor (μk = 0.25). Find the acceleration and the offset x of the normal force from the mass center. Will a base of half-length 0.2 m tip?',
        solution: ['Split: N = mg = 784.8 N; f = 0.25 × 784.8 = 196.2 N; the kinetic diagram carries m·a_G horizontal.', 'Take the horizontal row: P − f = m·a → 240 − 196.2 = 43.8 = 80a → a = 0.5475 m s⁻².', 'So the moment row about G: P·h − N·x = 0 → x = 240 × 0.6/784.8 = 0.183486 m.', 'Check: 0.183486 m < 0.2 m half-length — the shifted normal still lands INSIDE the base, so the crate slides without tipping, but with only 8.3 percent of the half-length in reserve.', 'Hence: a = 0.5475 m s⁻² and x = 0.183486 m forward of G — no tip, by a margin worth checking every time.',],
        answer: 'a = 0.5475 m s⁻²; x = 0.183486 m; no tip (x < 0.2 m half-length)',
        figures: [{ caption: 'The crate’s two panels: the pull at height h is paid by the normal shifting x = 0.183486 m forward of G — the moment row ΣM_G = 0 drawn to scale (1 m = 240 px).', svg: (() => { const s: string[] = []; const sx = 170, sy = 138, sw = 170, sh = 52, gx = sx + sw / 2, gy = sy + sh / 2; s.push(mech8AHatch(110, sy + sh + 6, 310)); s.push(mech8ARect(sx, sy, sw, sh, c81.panel, c81.ink, 2.4)); s.push(mech8ADot(gx, gy, c81.ink, 4)); s.push(mech8ATxt(gx - 12, gy + 4, 'G', 12, c81.ink, 'end', '700')); s.push(mech8AArrow(gx, gy - 16, gx + 60, gy - 16, c81.teal, 2.4)); s.push(mech8ATxt(gx + 68, gy - 12, 'P = 240 N', 11.5, c81.teal, 'start')); s.push(mech8AArrow(gx + 40, sy + sh + 2, gx + 40, sy + sh - 26, c81.green, 2.4)); s.push(mech8ATxt(gx + 46, sy + sh + 24, 'N = 784.8 N', 11.5, c81.green, 'start')); s.push(mech8ADim(gx, sy + sh + 52, gx + 40, sy + sh + 52, 'x = 0.183486 m')); s.push(mech8ADim(sx + sw + 40, sy, sx + sw + 40, sy + sh, 'h = 0.6 m')); s.push(mech8ATxt(370, 56, 'P·h = 144 N·m paid by N·x = 784.8 × 0.183486 = 144 N·m', 12.5, c81.tealInk, 'middle')); return mech8ASvg(740, 226, 'Crate pulled at height with the normal force shifted forward of the center of gravity', s.join('')) })() }] },
      { q: 'A 4 kg uniform rod of length 0.9 m is pinned at one end and released from rest horizontal. Find α, the acceleration of G, and the pin reaction at that instant.',
        solution: ['Split: I_O = mL²/3 = 4 × 0.81/3 = 1.08 kg·m²; the FBD carries mg = 39.24 N at mid-span plus the pin pair.', 'Take the moment row about the pin: τ_O = mg·(L/2) = 39.24 × 0.45 = 17.658 N·m.', 'So: α = τ/I_O = 17.658/1.08 = 16.35 rad s⁻² — the general 3g/2L wearing these numbers.', 'Check the force row: a_G = (L/2)·α = 0.45 × 16.35 = 7.3575 m s⁻² = 3g/4 down; O_y = m(g − a_G) = 4 × 2.4525 = 9.81 N = mg/4 ✓.',],
        answer: 'α = 16.35 rad s⁻²; a_G = 7.3575 m s⁻² down; O_x = 0, O_y = 9.81 N',
        figures: [{ caption: 'The 4 kg rod at release: α = 16.35 rad s⁻², a_G = 3g/4, and the pin already carries only a quarter of the weight (1 m = 240 px, arrows at 7 px per unit).', svg: (() => { const s: string[] = []; const ox = 110, oy = 128, L = 216; s.push(mech8APinH(ox, oy)); s.push(mech8ARect(ox, oy - 9, L, 18, c81.panel, c81.ink, 2.4, 4)); const gx = ox + L / 2; s.push(mech8AArrow(gx, oy + 12, gx, oy + 62, c81.red, 2.6)); s.push(mech8ATxt(gx + 8, oy + 52, 'mg = 39.24 N', 11.5, c81.red, 'start')); s.push(mech8ALine(400, 52, 400, 196, c81.sep, 1.4, '5 4')); const kx = 440; s.push(mech8ARect(kx, oy - 9, L, 18, c81.panel, c81.ink, 2.4, 4)); s.push(mech8APin(kx, oy)); const kgx = kx + L / 2; s.push(mech8AArrow(kgx, oy + 12, kgx, oy + 54, c81.amber, 3.2)); s.push(mech8ATxt(kgx + 8, oy + 44, 'm·a_G = 29.43 N (3g/4)', 11.5, c81.amber, 'start')); s.push(mech8AArc(kgx, oy, 34, (-30 * Math.PI) / 180, (250 * Math.PI) / 180, c81.orange, 2)); s.push(mech8ATxt(kgx + 6, oy - 52, 'I_O·α = 17.658 N·m', 11.5, c81.orange, 'start')); s.push(mech8ATxt(kx + L / 2, oy + 84, 'α = 16.35 rad s⁻², O_y = 9.81 N = mg/4', 12, c81.tealInk, 'middle')); return mech8ASvg(740, 236, 'Rod released from horizontal with its kinetic diagram beside the free-body', s.join('')) })() }] },
    ] },
    { level: 'L4', questions: [
      { q: 'A solid cylinder (m = 30 kg, R = 0.2 m) is pulled at its hub by F = 90 N on a floor with grip. Find a, f, α, and the minimum μs for no slip.',
        solution: ['Split: I_G = mR²/2 = 0.6 kg·m²; the bond a = αR ties the rows.', 'Take: F − f = m·a and f = I_G·a/R² = 0.6a/0.04 = 15a → 90 − 15a = 30a.', 'So: a = 2 m s⁻² (= F/1.5m = 90/45 ✓), f = 30 N, α = a/R = 10 rad s⁻².', 'Check: moment row f·R = 30 × 0.2 = 6 = I_G·α = 0.6 × 10 ✓; μs ≥ f/N = 30/(30 × 9.81) = 0.101937.', 'Hence: a = 2 m s⁻², f = 30 N, α = 10 rad s⁻², μs_min = 0.101937.'],
        answer: 'a = 2 m s⁻²; f = 30 N; α = 10 rad s⁻²; μs_min = 0.101937' },
      { q: 'Blocks A (6 kg, smooth table) and B (4 kg, hanging) are tied over a light pulley. Find a and T.',
        solution: ['Split: one row per body — T = 6a for A; 4 × 9.81 − T = 4a for B.', 'So: add: 39.24 = 10a → a = 3.924 m s⁻².', 'Then: T = 6 × 3.924 = 23.544 N.', 'Check: B’s row replays: 39.24 − 23.544 = 15.696 = 4 × 3.924 ✓.', 'Hence: a = 3.924 m s⁻², T = 23.544 N — the adding trick legal because T is internal to the pair.'],
        answer: 'a = 3.924 m s⁻²; T = 23.544 N' },
    ] },
    { level: 'L5', questions: [
      { q: 'A flywheel (I = 1.8 kg·m²) is driven by a rope pulling F = 24 N at its rim radius R = 0.3 m, against a bearing-friction torque of 1.2 N·m. Find α.',
        solution: ['Split: the drive moment is F·R = 24 × 0.3 = 7.2 N·m; the net moment is 7.2 − 1.2 = 6 N·m.', 'Take: ΣM_O = I_O·α → α = 6/1.8 = 3.333333 rad s⁻².', 'Check: units honest — (N·m)/(kg·m²) = rad s⁻² ✓.', 'Hence: α = 3.333333 rad s⁻² — the pin rows retire the bearing reactions, exactly as in W4.'],
        answer: 'α = 3.333333 rad s⁻²' },
      { q: 'A 50 kg rider swings at the bottom of a chair-swing arc of radius 5 m at 6 m s⁻¹. Find the seat force on the rider.',
        solution: ['Split: at the bottom the n axis points UP; the FBD carries N up and W = 490.5 N down.', 'Take: N − W = m·v²/ρ → aₙ = 36/5 = 7.2 m s⁻².', 'So: N = 50 × (9.81 + 7.2) = 850.5 N — 1.7339 of static weight.', 'Check: the swing bottom is the dip case of L2-2 wearing a rider ✓.', 'Hence: the seat pushes with 850.5 N at the bottom — the ride’s “heavy” moment, priced.'],
        answer: 'N = 850.5 N (1.7339 × weight)' },
    ] },
    { level: 'L6', questions: [
      { q: 'A solid sphere (m = 10 kg, R = 0.25 m, I = 2mR²/5) is pulled at its center by F = 36 N on a grippy floor. Find a, f, and μs_min, and say WHY the sphere beats the same-mass solid disc.',
        solution: ['Split: I = 2 × 10 × 0.0625/5 = 0.25 kg·m²; bond a = αR.', 'Take: f = I·a/R² = 0.25a/0.0625 = 4a; force row 36 − 4a = 10a → a = 36/14 = 2.571429 m s⁻².', 'So: f = 10.285714 N, α = a/R = 10.285714 rad s⁻², μs_min = f/(mg) = 10.285714/98.1 = 0.104849.', 'Check: a = F/(m + I/R²) = 36/(10 + 4) = 36/14 ✓ — the sphere’s denominator is 1.4m against the disc’s 1.5m: less inertia at radius (2/5 vs 1/2) means more of the pull goes to translation.', 'Hence: a = 2.571429 m s⁻², f = 10.285714 N, μs_min = 0.104849 — the geometry lever of the closed-form family, stretched one shape further.'],
        answer: 'a = 2.571429 m s⁻²; f = 10.285714 N; μs_min = 0.104849 (denominator m + I/R² = 1.4m < the disc’s 1.5m)' },
    ] },
  ] },
]

/* ==================== lesson export ==================== */
export const lessonMech801: Lesson = {
  id: 'mech-kinetic-diagram-free-body',
  number: '8.1',
  title: 'The Kinetic Diagram Beside the Free-Body',
  concepts: ['kinetics', 'free-body diagram', 'kinetic diagram', 'newton second law', 'equations of motion', 'translation', 'rotation about a fixed axis', 'general plane motion', 'normal-tangential components', 'rolling without slipping'],
  objectives: [
    'Draw the free-body diagram and the kinetic diagram as two equal panels and read the second law as the equality between them, for a particle (m·a) and for a rigid body (m·a_G + I_G·α).',
    'Price the incline read end to end: the W1 crate’s N = 106.691 N, f = 26.673 N and a = 1.131395 m s⁻² from one perpendicular row and one along-slope row.',
    'Run the n-t form where the path curves: the W2 crest read N = 10374 N = 0.7554 mg and the weightless speed √(gρ) = 24.261080 m s⁻¹, with the dip’s sign flip named.',
    'Enforce the translation row ΣM_G = 0: the W3 slab’s normal shifting x = 0.254842 m forward of G to pay a pull applied at h = 0.5 m.',
    'Take moment rows about the pin to retire reactions, then sell them by force rows: the W4 rod’s α = 3g/2L = 12.2625 rad s⁻², a_G = 3g/4 and the dynamic pin reaction O_y = mg/4 = 14.715 N.',
    'Close the rolling loop with the no-slip bond: the W5 cylinder’s a = F/(m + I/R²) = 2F/3m = 1.6 m s⁻² with f = 16 N and μ_min = 0.081549, and the W6 pulley pair’s shared a = 3.773077 m s⁻² with T = 30.184615 N.',
  ],
  prerequisites: ['mech-curvilinear-motion-components', 'mech-general-plane-motion-velocity', 'mech-force-vectors-and-their-resultants'],
  sources: ['ncert-keph104-laws-of-motion', 'ncert-keph106-particles-rotation', 'hibbeler-14e-dynamics', 'beer-johnston-dynamics'],
  blocks: [...openingBlocks, ...sec1Blocks, ...sec2Blocks, ...sec3Blocks, ...sec4Blocks, ...sec5Blocks, ...sec6Blocks, ...termsBlocks, ...formulaBlocks, ...quizBlocks, ...exerciseBlocks],
}

/* ================================================================== */
/* lesson 8.2 — from docs/research/mech-ch08-wip/part-mech802.ts        */
/* (the part's c82 palette + f82 font + mech8B* helpers ride their  */
/*  own names — value-identical DLD slate, disjoint stems, no surgery)  */
/* ================================================================== */
/* part-mech802 — seat 8.2 'Angular Momentum and the Gyroscopic Glimpse' (ENG RUN 15).
 * Orchestrator-writes per the pointer's standing fallback law (the swarm died
 * empty a seventh and eighth time at launch; the RUN 12/13/14 precedent),
 * staged saves with commit+push after every stage. Every number rides the 123
 * GREEN pins of scripts/pin_check_mech8.py at the pinned rounding exactly.
 * Helper family mech8B (disjoint from mech7A/mech7B/mech8A), palette c82
 * value-identical to the DLD slate. */

const c82 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f82 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech8BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech8BTxt = (x: number, y: number, s: string, size = 13, color = c82.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f82}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech8BLine = (x1: number, y1: number, x2: number, y2: number, color = c82.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech8BRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech8BCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech8BPoly = (pts: [number, number][], fill: string, stroke = '', sw = 1.8): string =>
  `<polygon points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech8BDot = (x: number, y: number, color = c82.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech8BArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c82.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech8BArrow = (x1: number, y1: number, x2: number, y2: number, color = c82.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech8BHatch = (x: number, y: number, w: number, color = c82.mid): string => {
  const out: string[] = [mech8BLine(x, y, x + w, y, color, 2.2)]
  for (let i = 0; i <= w; i += 9) out.push(mech8BLine(x + i, y + 7, x + i - 6, y, color, 1.3))
  return out.join('')
}
const mech8BDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c82.mid, off = 0): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  return mech8BLine(x1, y1, x2, y2, color, 1.2) + mech8BDot(x1, y1, color, 2.2) + mech8BDot(x2, y2, color, 2.2) +
    mech8BTxt(mx, my - 5 - off, label, 11.5, color)
}
const mech8BBadge = (x: number, y: number, label: string, fill = c82.green): string => {
  const wpx = Math.min(Math.max(26, label.length * 7.4 + 14), 2 * x - 8)
  return `<rect x="${x - wpx / 2}" y="${y - 11}" width="${wpx}" height="22" rx="11" fill="${fill}"/>` +
    mech8BTxt(x, y + 4.5, label, 11, c82.white, 'middle', '700')
}
const mech8BPill = (x: number, y: number, label: string, fill = c82.panel, ink = c82.tealInk): string => {
  const wpx = Math.min(label.length * 6.6 + 18, 732 - x)
  return `<rect x="${x}" y="${y - 10}" width="${wpx}" height="20" rx="10" fill="${fill}"/>` +
    mech8BTxt(x + wpx / 2, y + 4.5, label, 10.5, ink, 'middle', '600')
}
const mech8BPin = (x: number, y: number): string =>
  `<circle cx="${x}" cy="${y}" r="7" fill="${c82.white}" stroke="${c82.ink}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.6" fill="${c82.ink}"/>`

/* ============ figure builders (computed from the pinned bank) ============ */
/* F1 — W1 the straight-line puck: the path line, the closest-approach arm
 * d = 1.5 m, and a second position 2.5 m along with the SAME perpendicular arm.
 * Scale 1 m = 62 px (d -> 93 px, 2.5 -> 155 px, r = 2.915476 -> 181 px). */
const mech8BF1 = (): string => {
  const b: string[] = []
  const ox = 420, oy = 60, px = 180, py = 240
  b.push(mech8BLine(px - 60, py + 44, px + 300, py - 63, c82.ink, 2.6))
  b.push(mech8BDot(px, py, c82.ink, 5))
  b.push(mech8BTxt(px - 10, py + 20, 'P (closest approach)', 11.5, c82.ink, 'end'))
  b.push(mech8BDot(ox, oy, c82.teal, 5.5))
  b.push(mech8BTxt(ox + 8, oy + 4, 'O', 13, c82.teal, 'start'))
  const dxp = px - ox, dyp = py - oy
  const ux = dxp / Math.hypot(dxp, dyp), uy = dyp / Math.hypot(dxp, dyp)
  const arm = 93
  b.push(mech8BLine(ox, oy, ox + ux * arm, oy + uy * arm, c82.green, 1.8, '5 4'))
  b.push(mech8BTxt(ox + ux * arm - 6, oy + uy * arm + 18, 'd = 1.5 m', 11.5, c82.green, 'end'))
  b.push(mech8BLine(ox, oy, px, py, c82.mid, 1.3, '3 4'))
  b.push(mech8BTxt(ox + 44, oy + 66, 'r = 2.915476 m', 11, c82.mid, 'start'))
  b.push(mech8BTxt(ox + 58, oy + 88, 'sin φ = 0.514496 (φ = 30.963757°)', 11, c82.mid, 'start'))
  const p2x = px + 155, p2y = py - 47
  b.push(mech8BDot(p2x, p2y, c82.ink, 5))
  const d2x = p2x - ox, d2y = p2y - oy
  const u2x = d2x / Math.hypot(d2x, d2y), u2y = d2y / Math.hypot(d2x, d2y)
  b.push(mech8BLine(ox, oy, ox + u2x * 93, oy + u2y * 93, c82.green, 1.8, '5 4'))
  b.push(mech8BTxt(p2x - 16, p2y - 28, 'further along — arm STILL 1.5 m', 11, c82.green, 'end'))
  b.push(mech8BArrow(px + 6, py - 6, px + 72, py - 29, c82.amber, 2.4))
  b.push(mech8BTxt(px + 78, py - 34, 'v = 4 m s⁻¹', 11.5, c82.amber, 'start'))
  b.push(mech8BBadgePill(b))
  b.push(mech8BTxt(370, 300, 'L = m·v·d = 0.5 × 4 × 1.5 = 3.0 kg·m² s⁻¹ — CONSTANT all along the line', 12.5, c82.tealInk))
  return mech8BSvg(740, 322, 'A puck sliding straight past a point: the perpendicular arm of one point five metres is the same at every position, so the angular momentum never changes', b.join(''))
}
/* helper for F1 badge row */
const mech8BBadgePill = (b: string[]): string =>
  mech8BBadge(120, 52, 'moment arm = the perpendicular distance') + mech8BPill(120, 84, 'L_O = m·v·d, no θ in sight')
/* F2 — W2 the circular-orbit bead: the track circle r = 0.8 m (1 m = 110 px),
 * v tangential, L out of the plane. */
const mech8BF2 = (): string => {
  const b: string[] = []
  const cx = 250, cy = 160, R = 88
  b.push(mech8BCirc(cx, cy, R, c82.panel, c82.ink, 2.4))
  const bx = cx + R * Math.cos((-50 * Math.PI) / 180), by = cy + R * Math.sin((-50 * Math.PI) / 180)
  b.push(mech8BDot(bx, by, c82.ink, 5))
  b.push(mech8BTxt(bx + 12, by - 8, 'bead 0.2 kg', 11.5, c82.ink, 'start'))
  b.push(mech8BArrow(bx + 30, by + 24, bx + 76, by + 42, c82.amber, 2.4))
  b.push(mech8BTxt(bx + 82, by + 56, 'v = 2.4 m s⁻¹ (tangent)', 11.5, c82.amber, 'start'))
  b.push(mech8BLine(cx, cy, bx, by, c82.mid, 1.4, '4 3'))
  b.push(mech8BDim(cx, cy, cx + R * Math.cos((-6 * Math.PI) / 180), cy + R * Math.sin((-6 * Math.PI) / 180), 'r = 0.8 m', c82.mid, 8))
  b.push(mech8BDot(cx, cy, c82.teal, 4.5))
  b.push(mech8BTxt(cx, cy + 18, 'O', 12, c82.teal, 'middle', '700'))
  b.push(mech8BBadge(560, 96, 'L = m·v·r = m·ω·r²'))
  b.push(mech8BPill(520, 132, 'L = 0.2 × 2.4 × 0.8 = 0.384 kg·m² s⁻¹'))
  b.push(mech8BPill(520, 160, 'ω = v/r = 3 rad s⁻¹'))
  b.push(mech8BTxt(370, 288, 'on a circle the arm is always r — the angular momentum is the motion’s out-of-plane ledger', 12, c82.mid))
  return mech8BSvg(740, 310, 'A bead on a circular track of radius zero point eight metres with its velocity tangential and the angular momentum constant', b.join(''))
}
/* F3 — W3 the spinning disc: I = mR²/2, L along the axis, the ring lever.
 * Scale 1 kg·m²/s of L = 13 px. */
const mech8BF3 = (): string => {
  const b: string[] = []
  const cx = 200, cy = 150, R = 74
  b.push(mech8BCirc(cx, cy, R, c82.panel, c82.ink, 2.4))
  b.push(mech8BCirc(cx, cy, R * 0.62, 'none', c82.mid, 1.2, '4 4'))
  b.push(mech8BArc(cx, cy, 30, (-20 * Math.PI) / 180, (200 * Math.PI) / 180, c82.orange, 2))
  b.push(mech8BTxt(cx + 84, cy - 46, 'ω = 12 rad s⁻¹', 11.5, c82.orange, 'start'))
  b.push(mech8BLine(cx, cy, cx, cy - 118, c82.teal, 2.6))
  b.push(mech8BArrow(cx, cy - 100, cx, cy - 132, c82.teal, 3))
  b.push(mech8BTxt(cx + 8, cy - 128, 'L = I·ω = 8.64', 12, c82.teal, 'start'))
  b.push(mech8BTxt(cx + 86, cy + 16, 'm = 9 kg', 11.5, c82.ink, 'start', '700'))
  b.push(mech8BTxt(cx + 86, cy + 36, 'R = 0.4 m', 11.5, c82.ink, 'start'))
  b.push(mech8BBadge(560, 76, 'the geometry lever'))
  b.push(mech8BPill(470, 112, 'disc: I = mR²/2 = 0.72 → L = 8.64'))
  b.push(mech8BPill(470, 140, 'ring: I = mR² = 1.44 → L = 17.28'))
  b.push(mech8BTxt(370, 286, 'same mass, same radius, same spin — the ring stores DOUBLE the angular momentum because its mass sits at R', 12, c82.mid))
  return mech8BSvg(740, 308, 'A spinning disc with its angular momentum vector along the spin axis and the ring comparison doubling the value', b.join(''))
}
/* F4 — W4 the stool rider: before/after panels, L conserved, KE rise annotated. */
const mech8BF4 = (): string => {
  const b: string[] = []
  const y = 130
  b.push(mech8BBadge(150, 44, 'BEFORE — arms out'))
  b.push(mech8BCirc(150, y, 30, c82.panel, c82.ink, 2.2))
  b.push(mech8BLine(120, y, 180, y, c82.ink, 3))
  b.push(mech8BDot(120, y, c82.ink, 4)); b.push(mech8BDot(180, y, c82.ink, 4))
  b.push(mech8BArc(150, y, 44, (-30 * Math.PI) / 180, (210 * Math.PI) / 180, c82.orange, 2))
  b.push(mech8BTxt(150, y + 64, 'I₁ = 4.2 kg·m², ω₁ = 2.0 rad s⁻¹', 11.5, c82.ink))
  b.push(mech8BTxt(150, y + 86, 'L = 8.4, K = 8.4 J', 11.5, c82.teal, 'middle', '700'))
  b.push(mech8BLine(300, 60, 300, 220, c82.sep, 1.4, '5 4'))
  b.push(mech8BArrow(320, y - 10, 380, y - 10, c82.amber, 2.6))
  b.push(mech8BTxt(350, y - 24, 'arms fold in', 11.5, c82.amber))
  b.push(mech8BBadge(560, 44, 'AFTER — arms folded'))
  b.push(mech8BCirc(560, y, 22, c82.panel, c82.ink, 2.2))
  b.push(mech8BLine(544, y, 576, y, c82.ink, 3))
  b.push(mech8BArc(560, y, 34, (-30 * Math.PI) / 180, (210 * Math.PI) / 180, c82.orange, 2.4))
  b.push(mech8BTxt(560, y + 64, 'I₂ = 1.6 kg·m², ω₂ = 5.25 rad s⁻¹', 11.5, c82.ink))
  b.push(mech8BTxt(560, y + 86, 'L = 8.4 (SAME), K = 22.05 J', 11.5, c82.teal, 'middle', '700'))
  b.push(mech8BTxt(370, 244, 'L conserved: 4.2 × 2.0 = 1.6 × 5.25 — but K ROSE 13.65 J: the rider’s own muscles paid it', 12.5, c82.tealInk))
  b.push(mech8BTxt(370, 270, 'no free spin: pulling mass inward does work, and the work shows up as speed', 12, c82.mid))
  return mech8BSvg(740, 292, 'A rider on a rotating stool pulls their arms in: the moment of inertia falls from four point two to one point six and the spin rate rises to five point two five while the angular momentum stays fixed', b.join(''))
}
/* F5 — W5 the torque rate read: L(t) = M·t climbing to 18 at t = 3. Scale
 * 1 kg·m²/s = 11 px vertical, 1 s = 80 px horizontal. */
const mech8BF5 = (): string => {
  const b: string[] = []
  const x0 = 90, y0 = 240, xt = 560, yt = 56
  b.push(mech8BArrow(x0, y0, xt, y0, c82.ink, 2))
  b.push(mech8BArrow(x0, y0, x0, yt, c82.ink, 2))
  b.push(mech8BTxt(xt + 8, y0 + 4, 't (s)', 12, c82.ink, 'start'))
  b.push(mech8BTxt(x0 - 10, yt + 4, 'L (kg·m² s⁻¹)', 12, c82.ink, 'end'))
  const slope = 6 * 11
  b.push(mech8BLine(x0, y0, x0 + 3 * 80, y0 - 3 * slope, c82.teal, 3))
  for (let t = 1; t <= 3; t++) {
    b.push(mech8BDot(x0 + t * 80, y0 - t * slope, c82.teal, 4))
    b.push(mech8BTxt(x0 + t * 80, y0 + 20, String(t), 11, c82.mid))
  }
  b.push(mech8BTxt(x0 + 3 * 80 + 8, y0 - 3 * slope + 4, 'L(3) = 18 = M·t', 12, c82.teal, 'start'))
  b.push(mech8BTxt(x0 + 200, y0 - 175, 'slope = M = 6 N·m', 12, c82.amber, 'start'))
  b.push(mech8BPill(330, 96, 'I = 2.5, α = M/I = 2.4 rad s⁻²'))
  b.push(mech8BPill(330, 124, 'ω(3) = 2.4 × 3 = 7.2 rad s⁻¹'))
  b.push(mech8BTxt(370, 288, 'a constant torque writes a straight line on the angular-momentum ledger: L(t) = M·t exactly', 12, c82.mid))
  return mech8BSvg(740, 310, 'A line graph of angular momentum climbing linearly from zero to eighteen over three seconds under a constant six newton metre torque', b.join(''))
}
/* F6 — W6 the gyroscopic glimpse: the spinning disc on its axle, the spin
 * vector, the precession arc, the couple C = 15 N·m. */
const mech8BF6 = (): string => {
  const b: string[] = []
  const cx = 230, cy = 150
  b.push(mech8BCirc(cx, cy, 58, c82.panel, c82.ink, 2.4))
  b.push(mech8BArc(cx, cy, 24, (-25 * Math.PI) / 180, (205 * Math.PI) / 180, c82.orange, 2))
  b.push(mech8BTxt(cx + 66, cy - 28, 'spin ω_s = 120 rad s⁻¹', 11, c82.orange, 'start'))
  b.push(mech8BLine(cx - 96, cy, cx + 96, cy, c82.ink, 3))
  b.push(mech8BLine(cx, cy, cx, cy - 96, c82.teal, 2.6))
  b.push(mech8BArrow(cx, cy - 76, cx, cy - 108, c82.teal, 3))
  b.push(mech8BTxt(cx + 12, cy - 84, 'L_spin = I·ω_s = 60', 11.5, c82.teal, 'start'))
  b.push(mech8BArc(cx, cy - 108, 34, (-20 * Math.PI) / 180, (170 * Math.PI) / 180, c82.green, 2.4))
  b.push(mech8BTxt(cx + 50, cy - 112, 'precession φ̇ = 0.25 rad s⁻¹', 11, c82.green, 'start'))
  b.push(mech8BBadge(560, 96, 'the glimpse'))
  b.push(mech8BPill(460, 132, 'C = I·ω_s·φ̇ = 0.5 × 120 × 0.25'))
  b.push(mech8BPill(460, 160, 'C = 15 N·m — turn it, pay a couple'))
  b.push(mech8BTxt(370, 286, 'the full pricing — bearing reactions, ships, aircraft — lives in Theory of Machines; here, the door', 12, c82.mid))
  return mech8BSvg(740, 308, 'A spinning disc whose axle is being turned about the vertical at a quarter radian per second, requiring a fifteen newton metre gyroscopic couple', b.join(''))
}

/* ==================== opening ==================== */
const openingBlocks802: Block[] = [
  { kind: 'heading', text: 'The angular ledger: momentum the world cannot take quietly' },
  { kind: 'para', text: 'Seat 8.1 armed you with the instant engine — forces in, acceleration out, the kinetic diagram beside the free-body diagram. This seat arms you with the other half of the formulation census: angular momentum, the quantity that a spinning or orbiting body carries and that the outside world can only change through a TORQUE. The two seats are one subject read from two sides: ΣF = m·a answers “why is it accelerating NOW”, while the angular-momentum ledger answers a question the force rows handle clumsily — “what does the motion do when the world LEAVES IT ALONE?” The conservation reads in this lesson (the stool rider, the clay capture) are the exam’s favourite way to test that distinction.' },
  { kind: 'para', text: 'The method is the same two-panel discipline as 8.1, dressed in angular clothes. Where the linear ledger carried momentum p = m·v, the angular ledger about a point O carries L_O — for a particle, m times the moment of the velocity about O; for a rigid body spinning about a fixed axis, the moment of inertia times the spin rate. The outside world’s influence is torque, and the rate law is the angular twin of Newton’s second law: the net external torque equals the rate of change of angular momentum. When the torque is zero the ledger does not move — and THAT sentence, not any formula, is what makes a figure skater spin faster by folding her arms and a neutron star spin in milliseconds by collapsing.' },
  { kind: 'para', text: 'The lesson closes at a doorway. A spinning body whose axis is being TURNED — precessed — demands a couple to steer it, and the couple’s magnitude is the product of the spin’s angular momentum and the turning rate. That product, the gyroscopic couple, is named and priced once here in its simplest form; the full treatment — the reactive couple’s direction rule, bearing reactions on ships’ engines, aircraft propellers, wheels on a turning bicycle — is Theory of Machines territory, exactly as the chapter summary promised. What this lesson buys you is the honest size of the effect and the ability to say WHY a spinning thing resists being steered.' },
  { kind: 'callout', tone: 'insight', title: 'The seat in one sentence', text: 'Angular momentum is the motion a torque alone can touch: L_O = m·v·d for a particle, H_O = I_O·ω for a fixed-axis body, τ_ext = dL/dt as the rate law, L = constant when τ_ext = 0 — and a turning spin axis costs a couple C = I·ω_s·φ̇ (the glimpse; the full price in Theory of Machines).' },
]

/* ==================== sec 1 — the particle's angular momentum ==================== */
const sec1Blocks802: Block[] = [
  { kind: 'heading', text: '1 · Angular momentum of a particle: the arm decides' },
  { kind: 'para', text: 'Take a particle of mass m moving with velocity v, and a point O. The particle’s linear momentum p = m·v is fixed by the motion — but its angular momentum about O depends on WHERE O sits, because L_O = r × p, the moment of the momentum about the chosen point. Its magnitude has the form L = m·v·d, where d is the perpendicular arm from O to the LINE of motion — the same moment-of-a-force geometry chapter 2 drilled, applied to momentum instead of force. A particle sliding directly toward or away from O carries ZERO angular momentum about O (the arm is zero); the same particle sliding past O on a near-miss line carries a large one. The quantity is chosen-point-dependent, and every conservation claim in this lesson is a claim about ONE named point at a time.' },
  { kind: 'example', title: 'Witness W1 — the straight-line puck (angular momentum that refuses to change)', steps: [
    'Split: a 0.5 kg puck slides in a straight line at v = 4 m s⁻¹; its line of motion passes at perpendicular distance d = 1.5 m from the point O. Wanted: L_O.',
    'Take: L = m·v·d = 0.5 × 4 × 1.5 = 3.0 kg·m² s⁻¹ — no angle needed, the arm does all the work.',
    'Now slide the puck 2.5 m along its line from closest approach: the distance to O grows to r = √(1.5² + 2.5²) = √8.5 = 2.915476 m, but the velocity now MEETS that radius at an angle with sin φ = d/r = 1.5/2.915476 = 0.514496 (φ = 30.963757°).',
    'So: L = m·v·r·sin φ = 0.5 × 4 × 2.915476 × 0.514496 = 3.0 kg·m² s⁻¹ — the SAME value, because r·sin φ = d always: as r grows, the arm shrinks to pay.',
    'Check: no force acts on the puck (smooth ice), so no torque about O, so the ledger cannot move — the constancy is the conservation law, verified twice ✓.',
    'Hence: a straight line past a point carries CONSTANT angular momentum about that point — the fact Kepler’s second law wears for planets and the fact the clay-capture exam question will spend.',
  ] },
  { kind: 'figure', caption: 'W1 drawn twice — at closest approach and 2.5 m along, the perpendicular arm stays 1.5 m while r grows to 2.915476 m; L = m·v·d = 3.0 kg·m² s⁻¹ never moves', svg: mech8BF1() },
  { kind: 'para', text: 'On a circular path the arm is always the radius, so the ledger reads at its simplest: L = m·v·r, and since v = ω·r it also reads L = m·ω·r². That double form is worth a second look because it previews the rigid body’s formula: the rigid body is just MANY particles at many radii sharing one ω, so its angular momentum is the SUM of m·ω·r² over all particles — and the sum Σm·r² is exactly the moment of inertia I that chapter 5 mass-produced. The circular-orbit bead below is the one-particle version of the spinning disc in section 2; the two formulas differ only in whether the radius list has one entry or a million.' },
  { kind: 'example', title: 'Witness W2 — the circular-orbit bead', steps: [
    'Split: a 0.2 kg bead rides a circular track of r = 0.8 m at v = 2.4 m s⁻¹. Wanted: L about the center.',
    'Take: L = m·v·r = 0.2 × 2.4 × 0.8 = 0.384 kg·m² s⁻¹.',
    'So: ω = v/r = 3 rad s⁻¹, and the second form replays it: L = m·ω·r² = 0.2 × 3 × 0.64 = 0.384 ✓.',
    'Check: the track’s normal force points at the center — zero arm, zero torque about O — so this L is conserved while the bead coasts on the track.',
    'Hence: both forms agree; the bead is the one-entry preview of the body that follows.',
  ] },
  { kind: 'figure', caption: 'W2 on the track — the arm is always the radius 0.8 m, so L = m·v·r = m·ω·r² = 0.384 kg·m² s⁻¹ by either route', svg: mech8BF2() },
  { kind: 'callout', tone: 'definition', title: 'The arm, formally', text: 'L_O = m·(r × v): magnitude m·v·d with d the perpendicular distance from O to the velocity’s line of action. Equivalently m·v·r·sin φ where φ is the angle between r and v. The direction is normal to the plane of r and v — for our plane problems, out of the page or into it.' },
]

/* ==================== sec 2 — the rigid body's fixed-axis stock ==================== */
const sec2Blocks802: Block[] = [
  { kind: 'heading', text: '2 · The rigid body’s fixed-axis stock: H = I·ω' },
  { kind: 'para', text: 'A rigid body spinning about a fixed axis carries the sum of all its particles’ ledgers: H = Σm·ω·r² = ω·Σm·r² = I·ω. Every particle shares the same ω, so the spin rate factors out and the geometry term — the moment of inertia — takes over as the body’s angular-momentum capacity. The NCERT rotation register carries the honest fine print and this lesson keeps it: L and ω are not necessarily parallel vectors in general, but for rotation about a fixed axis that is an AXIS OF SYMMETRY of the body (our discs, rods and wheels — every plane body this shelf spins), the scalar relation H = I·ω holds exactly. That is the register every engineering exam writes in, and the two rows above it — τ = I·α from seat 8.1 and H = I·ω here — are the same body seen at an instant and as a stock.' },
  { kind: 'example', title: 'Witness W3 — the spinning disc (and the geometry lever)', steps: [
    'Split: a solid disc, m = 9 kg and R = 0.4 m, spins at ω = 12 rad s⁻¹ about its symmetry axis. Wanted: H and the rotational kinetic energy.',
    'Take: I = mR²/2 = 9 × 0.16/2 = 0.72 kg·m².',
    'So: H = I·ω = 0.72 × 12 = 8.64 kg·m² s⁻¹.',
    'The energy side: K = I·ω²/2 = 0.72 × 144/2 = 51.84 J — the stock and the energy are different ledgers on the same motion.',
    'Check with the ring: the same mass and radius as a RING (all mass at R) gives I = mR² = 1.44 and H = 1.44 × 12 = 17.28 kg·m² s⁻¹ — DOUBLE the disc’s, at the same spin rate.',
    'Hence: geometry, not mass alone, stores angular momentum — the same lever seat 8.1’s rolling closed form showed from the force side: the ring is hardest to spin up and hardest to stop.',
  ] },
  { kind: 'figure', caption: 'W3 with the lever visible — the disc’s angular-momentum vector along the axis at 8.64 kg·m² s⁻¹; the same-mass ring at the same spin stores 17.28, double, because its mass all sits at R', svg: mech8BF3() },
  { kind: 'para', text: 'Bodies stacked on ONE shaft simply add their stocks: a flywheel of I₁ plus a coupling disc of I₂ spinning together at ω carries (I₁ + I₂)·ω. This is the exercise roster’s shaft-pair read, and it is also the design intuition behind flywheels — the reason a punch press stores its motor’s work in a heavy disc and spends it in one stroke. Note what the stock formula does NOT say: it does not say the body is in equilibrium, and it does not say the motion continues by itself forever — it says the spin exists, the rate law below says how it changes, and conservation says when it cannot.' },
  { kind: 'callout', tone: 'exam', title: 'H = I·ω holds on the symmetry axis — quote the fine print', text: 'Exam questions love the phrase “rotating about its symmetry axis.” For plane bodies (discs, rods in the plane, wheels) the axis of spin IS a symmetry axis and the scalar law is exact. The exotic cases — a spinning top tilted off its symmetry line, the gyroscope’s three-dimensional ballet — are Theory of Machines territory; if an engineering-mechanics exam asks for H on a plane body, H = I·ω is the law, no apology needed.' },
]

/* ==================== sec 3 — the rate law ==================== */
const sec3Blocks802: Block[] = [
  { kind: 'heading', text: '3 · The rate law: torque writes on the ledger' },
  { kind: 'para', text: 'The angular twin of Newton’s second law is one line: τ_ext = dH/dt. The net external torque about a point equals the rate at which that point’s angular-momentum ledger changes. Seat 8.1 already used its fixed-axis face — τ_O = I_O·α — because with H = I·ω on a symmetry axis, dH/dt = I·dω/dt = I·α. But the general line is stronger: it works even when I changes with time (the stool rider of section 4), and it works for particles (the straight-line puck’s zero-torque/zero-rate read). Every conservation claim in engineering mechanics is this line with the left side set to zero.' },
  { kind: 'example', title: 'Witness W5 — the constant torque writes a straight line', steps: [
    'Split: a body with I = 2.5 kg·m² about its axis is driven by a constant torque M = 6 N·m. Wanted: α, ω(3), L(3).',
    'Take: α = M/I = 6/2.5 = 2.4 rad s⁻² — the 8.1 row, honestly.',
    'So: ω(t) = α·t = 2.4·t, and the ledger climbs L(t) = I·ω = 6·t — exactly M·t, to the last decimal, for any t.',
    'At t = 3 s: L(3) = 18 kg·m² s⁻¹ and ω(3) = 7.2 rad s⁻¹ (figure F5).',
    'Check: the slope of the L-line IS the torque — 6 N·m drawn as 6 units per second; the graph and the algebra are the same statement ✓.',
    'Hence: a constant torque writes a straight line on the ledger, L(t) = M·t — the seed of the angular impulse-momentum engine that chapter 9 integrates: ∫M dt = ΔH over any interval.',
  ] },
  { kind: 'figure', caption: 'W5 as the graph it is — the ledger climbing at slope M = 6 N·m to L(3) = 18 kg·m² s⁻¹ while ω climbs 2.4·t to 7.2 rad s⁻¹; chapter 9 will integrate this line', svg: mech8BF5() },
  { kind: 'para', text: 'The same law read BACKWARD prices braking: a flywheel spinning with H = I·ω against a constant opposing torque M loses its stock at rate M, so the stopping time is I·ω/M. That one-line result is the roster’s brake question, and it is the angular cousin of the linear “how long does friction take to stop this block” — the same division, dressed in rotational units. What the rate law does NOT do is tell you how far the body TURNED while stopping (that is an energy question) or what the speed is after a COLLISION (that is the conservation read of the next section, because collisions are torque-free at the instant they act).' },
]

/* ==================== sec 4 — conservation ==================== */
const sec4Blocks802: Block[] = [
  { kind: 'heading', text: '4 · Conservation: the ledger nobody touches' },
  { kind: 'para', text: 'Set the rate law’s left side to zero and the most exam-productive sentence in mechanics appears: if the net external torque about a point is zero, the angular momentum about that point is CONSTANT. The classics fall out immediately. The figure skater folding her arms: gravity and the ice’s reaction pass through (or parallel to) the spin axis, so they exert no torque about it, and the stock I·ω must survive the arms’ inward trip — I falls, so ω rises. The planet swinging around the sun: gravity is central (it points at the sun, zero arm, zero torque), so the orbit’s m·v·d is constant — Kepler’s equal areas in one line of rate-law algebra. And the swivel chair of the NCERT register — the reader spun with arms out who speeds up on the fold-in — is the same event as the skater, in office furniture.' },
  { kind: 'example', title: 'Witness W4 — the stool rider (conservation priced, honestly)', steps: [
    'Split: a rider on a light rotating stool spins at ω₁ = 2.0 rad s⁻¹ with arms out, I₁ = 4.2 kg·m²; folding the arms takes the body to I₂ = 1.6 kg·m². Wanted: ω₂ and the kinetic-energy change.',
    'Take: no torque about the stool axis (the supports carry weight, not torque), so I₁·ω₁ = I₂·ω₂.',
    'So: ω₂ = I₁·ω₁/I₂ = 4.2 × 2.0/1.6 = 5.25 rad s⁻¹ — the spin more than doubles.',
    'The energy side HONESTLY: K₁ = I₁·ω₁²/2 = 0.5 × 4.2 × 4 = 8.4 J; K₂ = 0.5 × 1.6 × 27.5625 = 22.05 J. The kinetic energy ROSE by 13.65 J.',
    'Check: where did the energy come from? The rider’s own muscles, doing work against the “outward pull” of the moving arms as they travel inward — conservation of angular momentum does NOT mean conservation of kinetic energy ✓.',
    'Hence: L conserved, K not — the exam’s deepest one-liner about this section (figure F4).',
  ] },
  { kind: 'para', text: 'The capture event — a moving body slamming into and sticking to a spinning one — is conservation’s other great stage, and it carries the SAME honest split. Angular momentum is conserved during the capture because the impact forces are internal to the pair (equal and opposite at the same point, zero net torque about the axis). Kinetic energy is NOT: the sticking is plastic, the deformation eats the energy, and the merged body’s stock of K is only a small fraction of what arrived. The roster’s clay-on-rod question prices the whole story: arrive with 15 J, leave with about 1.29 J, lose the rest to the dent. Any exam solution that claims kinetic energy survives a sticking collision has already failed.' },
  { kind: 'figure', caption: 'W4 as two panels — arms out at I₁ = 4.2 spinning 2.0, arms folded at I₂ = 1.6 spinning 5.25; the ledger L = 8.4 does not move, and the 13.65 J rise is the rider’s own muscular work', svg: mech8BF4() },
  { kind: 'callout', tone: 'warn', title: 'Conservation needs a named point AND a zero-torque audit', text: 'Before writing I₁·ω₁ = I₂·ω₂, say WHERE: the stool axis (supports carry no torque about it), the collision axis (impact forces internal). An axle WITH bearing friction, a shaft with a motor attached mid-event — any of these writes on the ledger, and the conservation line is then false. Conservation is a conclusion from a torque audit, never an assumption.' },
]

/* ==================== sec 5 — the gyroscopic glimpse ==================== */
const sec5Blocks802: Block[] = [
  { kind: 'heading', text: '5 · The gyroscopic glimpse: steering a spin costs a couple' },
  { kind: 'para', text: 'Everything so far kept the spin axis FIXED. Now tilt the problem: a disc spins about its axle, and the axle is being TURNED — precessed — about a vertical axis. The angular-momentum vector (along the axle, magnitude I·ω_s) is changing DIRECTION even if its size never wavers, and a changing vector demands a cause: the rate law τ = dH/dt requires a torque — a couple — of magnitude C = I·ω_s·φ̇, where ω_s is the spin rate and φ̇ the precession rate at which the axle turns. This is the gyroscopic couple: the price of steering anything that spins. Hold a spinning bicycle wheel by its axle and try to turn it — the twist you feel in your wrists IS this couple, wearing your hands as its bearings.' },
  { kind: 'example', title: 'Witness W6 — the glimpse, priced once', steps: [
    'Split: a disc with I = 0.5 kg·m² spins about a horizontal axle at ω_s = 120 rad s⁻¹; the axle is precessed about the vertical at φ̇ = 0.25 rad s⁻¹. Wanted: the couple the steering requires.',
    'Take: the spin’s angular momentum is L = I·ω_s = 0.5 × 120 = 60 kg·m² s⁻¹ along the axle.',
    'So: turning that 60-unit vector at 0.25 rad s⁻¹ demands C = I·ω_s·φ̇ = 0.5 × 120 × 0.25 = 15 N·m.',
    'Check the lever: double the precession rate and the couple doubles to 30 N·m (the roster’s second read) — the product is linear in BOTH rates, which is why slow spins steer cheaply and fast spins fight hard.',
    'Hence: C = 15 N·m at this configuration — the door the chapter summary promised. The direction rule (the reactive couple’s sense, the bearing reactions it produces on ships and aircraft) is Theory of Machines’s gyroscopic chapter, and this shelf’s hand-off is now explicit: engineering-mechanics prices the SIZE, theory-of-machines prices the CONSEQUENCE.',
  ] },
  { kind: 'figure', caption: 'W6 at the doorway — the spin’s 60-unit angular-momentum vector along the axle being turned at 0.25 rad s⁻¹ about the vertical; the steering couple is the product 15 N·m', svg: mech8BF6() },
  { kind: 'para', text: 'Why the glimpse and not the full treatment here? Honesty about scope. The full gyroscopic story needs the three-dimensional angular-momentum vector and its geometry — the top’s steady precession, the aircraft’s reactive couple on its propeller shaft, the ship’s engine bearing loads when it pitches and rolls. That story belongs to the machines that live with it, and this shelf’s registry routes it to Theory of Machines (whose TOC carries “gyroscopic couple” as a named chapter). What engineering-mechanics owes you is the recognition: a spinning body is not just spinning — it is a reservoir of directional momentum, and steering the direction has a price tag computed from ONE product.' },
  { kind: 'callout', tone: 'historical', title: 'The gyroscope’s century of surprises', text: 'Foucault hung one in 1852 and named it from the Greek for “to look at rotation”; the same physics steadies ships, aimed torpedoes, guided the Apollo inertial platforms and keeps today’s phones knowing which way is up. Every one of those devices is the rate law wearing hardware: a spin whose axis fights being turned, C = I·ω_s·φ̇, at sizes from a wrist-watch sensor to a ship’s diesel-driven flywheel.' },
]

/* ==================== sec 6 — the two-formulation map ==================== */
const sec6Blocks802: Block[] = [
  { kind: 'heading', text: '6 · The map and the trap census' },
  { kind: 'para', text: 'Close the seat with the formulation map this chapter’s two seats have built. Seat 8.1 gave the instant engine: ΣF = m·a (with its moment twins) — reach for it when the question asks for an acceleration, a reaction or a friction force NOW. This seat gave the angular momentum ledger: H = I·ω as the stock, τ = dH/dt as the rate, H = constant as the conservation read — reach for it when the question involves a spin that survives untouched (the skater, the capture), or an angular quantity that must balance before and after an event. Chapter 9 completes the census with the time-and-path integrals: work-energy (forces traded for speed along a path) and impulse-momentum (forces traded for velocity change over an interval), linear and angular.' },
  { kind: 'list', items: [
    'Using H = I·ω off the symmetry axis without saying so — the scalar law needs the symmetry line; quote the fine print or solve the honest 3-D problem.',
    'Claiming kinetic energy is conserved through a skater fold-in or a clay capture — L is conserved, K is NOT; the W4 and capture reads both price the rise/loss honestly.',
    'Conservation without a torque audit — name the point, check what writes on the ledger about it, THEN write I₁·ω₁ = I₂·ω₂.',
    'The capture bookkeeping slip — the captured clay ADDS its m·r² to the body’s I before the final ω is read: ω_f = L_in/(I_body + m·r²), never L_in/I_body.',
    'Forgetting that the gyroscopic couple is linear in BOTH rates — doubling the precession doubles the price; the roster’s second read exists to catch the square-it slip.',
    'Sign and direction discipline in the glimpse — the couple STEERS the spin vector; its reactive partner acts on the steering frame, and which-is-which is Theory of Machines’s first lesson, not this one’s.',
  ] },
  { kind: 'para', text: 'One more honest paragraph on the conservation audits, because exams grade the audit, not the formula. The stool rider’s axis passes the audit because BOTH forces that touch the rider — gravity and the seat’s normal — either point along the spin axis or cross it through the axis, giving both zero moment arm about it. The clay capture passes because the impact forces are INTERNAL: equal, opposite, and acting at the same point, so their torques about any axis cancel in pairs. The brake FAILS the audit on purpose — the brake’s friction torque is the external writer, and that is exactly the point of the exercise. The skill being graded is this three-line ritual: name the axis, list the external torques about it, classify each as a writer or a passenger. Students who skip the ritual and reach for I₁·ω₁ = I₂·ω₂ directly are guessing; students who run it are doing mechanics.' },
  { kind: 'para', text: 'And the synthesis this book has been walking since chapter 1: statics balanced the world; kinematics described the motion; kinetics has now explained the cause — by forces (8.1) and by momentum ledgers (this seat). The remaining planned chapters of this book hand the same machinery its integral engines (chapter 9) and its analytical crowning (chapter 10, Lagrange), and then the shelf’s second book, Strength of Materials, takes the rigid body you have mastered and lets it bend. The kinetic diagram and the angular-momentum ledger are the two tools that survive every one of those doors — carry them well.' },
  { kind: 'callout', tone: 'exam', title: 'The chapter-closing checklist for any spin question', text: 'One: name the axis and audit the torques about it. Two: H = I·ω at each named instant (add every body sharing the shaft; add m·r² for anything captured). Three: rate law if a torque writes, conservation if none does. Four: K honestly — it rises when muscles pull mass in, it dies in captures. Five: steering a spin? C = I·ω_s·φ̇, and the full direction story hands off to Theory of Machines.' },
]

/* ==================== terms ==================== */
const termsBlocks802: Block[] = [
  { kind: 'terms', items: [
    { term: 'angular momentum (L_O)', def: 'the motion a torque alone can touch: for a particle m·(r × v) with magnitude m·v·d; for a fixed-axis symmetric body I·ω; always about a NAMED point or axis.' },
    { term: 'perpendicular arm (d)', def: 'the distance from the chosen point to the velocity’s line of action — the whole game for a particle: as r grows along a straight line, d stays fixed and L stays constant.' },
    { term: 'moment of inertia (I)', def: 'the geometry-weighted mass in kg·m²: disc mR²/2, ring mR², rod mL²/3, sphere 2mR²/5; the body’s angular-momentum capacity and its price of spin-up.' },
    { term: 'rate law (τ = dH/dt)', def: 'the net external torque about a point equals the rate of change of that point’s angular momentum — the fixed-axis face is τ = I·α; the general line works even while I changes.' },
    { term: 'conservation of angular momentum', def: 'zero net external torque about an axis forces I·ω constant there: the skater speeds up as I falls; a capture inherits the arriving momentum whole.' },
    { term: 'capture', def: 'a sticking collision: angular momentum about the impact axis is conserved (impact forces internal), kinetic energy is NOT (plastic deformation eats it) — and the body’s I grows by m·r².' },
    { term: 'angular impulse', def: 'the time-integral of torque, ∫τ dt — chapter 9 prices it as ΔH; the constant-torque read L(t) = M·t is its simplest face.' },
    { term: 'gyroscopic couple (C = I·ω_s·φ̇)', def: 'the couple demanded to TURN a spinning axis at precession rate φ̇ — linear in both the spin rate and the turning rate; named here, priced fully in Theory of Machines.' },
    { term: 'precession', def: 'the turning of a spin axis about another axis — the motion that makes the angular-momentum VECTOR change direction and calls the couple into existence.' },
    { term: 'spin rate (ω_s)', def: 'the body’s rotation about its own symmetry axis, in rad s⁻¹ — the first factor of the gyroscopic product and the H = I·ω stock’s multiplier.' },
  ] },
]

/* ==================== formula bank ==================== */
const formulaBlocks802: Block[] = [
  { kind: 'formula', name: 'Particle angular momentum', latex: 'L_O = m\\,v\\,d = m\\,v\\,r\\sin\\varphi', note: 'W1: 0.5 × 4 × 1.5 = 3.0 kg·m² s⁻¹ constant along the whole line' },
  { kind: 'formula', name: 'Circular-orbit form', latex: 'L = m\\,v\\,r = m\\,\\omega\\,r^2', note: 'W2: 0.384 kg·m² s⁻¹ both ways, ω = 3 rad s⁻¹' },
  { kind: 'formula', name: 'Rigid-body fixed-axis stock', latex: 'H_O = I_O\\,\\omega', note: 'W3: disc I = 0.72 → H = 8.64; ring same m,R → 17.28; symmetry-axis fine print' },
  { kind: 'formula', name: 'Rate law', latex: '\\tau_{ext} = \\frac{dH}{dt}', note: 'W5: constant M = 6 on I = 2.5 → L(t) = M·t exactly; ω(3) = 7.2' },
  { kind: 'formula', name: 'Conservation (zero torque)', latex: 'I_1\\,\\omega_1 = I_2\\,\\omega_2', note: 'W4: 4.2 × 2.0 = 1.6 × 5.25; K rises 8.4 → 22.05 J (muscles, not magic)' },
  { kind: 'formula', name: 'Gyroscopic couple (the glimpse)', latex: 'C = I\\,\\omega_s\\,\\dot{\\varphi}', note: 'W6: 0.5 × 120 × 0.25 = 15 N·m; linear in both rates; full pricing in Theory of Machines' },
]

/* ==================== quiz ==================== */
const quizBlocks802: Block[] = [
  { kind: 'quiz', title: 'Check yourself — 8.2', items: [
    {
      q: 'A puck slides in a straight line at constant speed, passing a point O at perpendicular distance d. Its angular momentum about O, as the puck travels:',
      options: [
        'Stays constant at m·v·d — as the distance r to O grows, the arm of the velocity shrinks so the product never moves',
        'Grows without bound as the puck recedes, because r appears in L = m·v·r·sin φ',
        'Falls steadily toward zero once the puck passes its closest approach',
        'Is zero everywhere, because straight-line motion has no rotation in it',
        'Changes sign at the closest-approach point, from negative to positive',
      ],
      answer: 0,
      explain: 'L = m·v·d with d the perpendicular arm, and d is the same at every position on the line — equivalently r·sin φ = d always. The r in the r·sin φ form grows while sin φ shrinks; the product is fixed; and straight-line motion carries angular momentum about any point off the line.',
    },
    {
      q: 'A rigid body spins about a fixed symmetry axis. Its angular momentum stock reads:',
      options: [
        'H = I·ω, the moment of inertia about the axis times the spin rate — exact on a symmetry axis',
        'H = m·ω, the whole mass times the spin rate',
        'H = I·α, using the angular acceleration because stocks and rates are interchangeable',
        'H = m·v²/2, the kinetic energy relabeled as a momentum',
        'H = I·ω², carrying the square because angular momentum is an energy-like quantity',
      ],
      answer: 0,
      explain: 'H = I·ω on the symmetry-axis register (the NCERT fine print this lesson keeps): the stock is inertia × rate. I·α is the torque side of seat 8.1, the energy rows carry ω² not ω, and plain mass ignores the geometry that makes the ring store double the disc’s stock.',
    },
    {
      q: 'A skater on a light stool pulls her arms in, cutting her moment of inertia from 4.2 to 1.6 kg·m². What happens?',
      options: [
        'Her spin rate falls in proportion, because spreading less inertia means slowing down',
        'Both her spin rate and her kinetic energy stay exactly as they were',
        'Her spin rate rises to 2.0 × 4.2/1.6 = 5.25 rad s⁻¹ and her kinetic energy RISES from 8.4 J to 22.05 J — the muscles paid for the rise',
        'Her spin rate rises but her kinetic energy falls, the two ledgers trading against each other',
        'Nothing measurable changes, because angular momentum conservation freezes the whole motion',
      ],
      answer: 2,
      explain: 'Zero torque about the stool axis pins I·ω: 4.2 × 2.0 = 1.6 × 5.25. But K = I·ω²/2 doubles-plus (8.4 → 22.05 J) — the deficit is real work done by the arms against the inertial pull. L is conserved, K is NOT; the trading option has the ledger backwards.',
    },
    {
      q: 'A lump of clay hits and sticks to a rotating rod. During the capture event:',
      options: [
        'Both angular momentum and kinetic energy are conserved, as in every collision',
        'Kinetic energy is conserved but angular momentum dies, because the rod’s rotation is disturbed',
        'Angular momentum about the rod’s axis is conserved, while kinetic energy is partly destroyed by the plastic sticking',
        'Neither survives — a capture erases both ledgers completely',
        'Angular momentum is conserved only if the clay arrived along the rod’s axis',
      ],
      answer: 2,
      explain: 'The impact forces are internal to the rod+clay pair, so the angular ledger about the axis cannot move; the sticking is plastic, so K is eaten by deformation (the roster’s read: 15 J in, about 1.29 J out). The arriving clay need not ride the axis — its m·v·d is what lands, and its m·r² joins the body’s I.',
    },
    {
      q: 'A spinning disc’s axle is being turned (precessed) about a vertical axis. The couple this steering requires is:',
      options: [
        'C = I·ω_s², growing with the square of the spin because the vector turns fastest at high spin',
        'C = I·φ̇ alone — the spin rate drops out once the direction change is specified',
        'Zero, because the spin rate never changes during precession',
        'C = I·ω_s·φ̇, the product of the moment of inertia, the spin rate and the precession rate — linear in both rates',
        'C = I·ω_s/φ̇, falling as the steering gets faster, since a quick turn needs less force',
      ],
      answer: 3,
      explain: 'Steering a spin costs the product C = I·ω_s·φ̇ (W6: 0.5 × 120 × 0.25 = 15 N·m), linear in both rates. The spin’s magnitude never changes but its DIRECTION does, so dH/dt is not zero; the square option invents energy physics, and dividing by φ̇ has the steering cost upside down.',
    },
  ] },
]

/* ==================== exercises ==================== */
const exerciseBlocks802: Block[] = [
  { kind: 'exercises', title: 'Practice — 8.2 (L1 recall · L2 read · L3 build · L4 connect · L5 price · L6 stretch)', sets: [
    { level: 'L1', questions: [
      { q: 'A 0.8 kg puck slides at 3.5 m s⁻¹ along a line passing 1.2 m from point O. Find the puck’s angular momentum about O.',
        solution: ['Split: the arm d = 1.2 m is the perpendicular distance from O to the line of motion.', 'Take: L = m·v·d = 0.8 × 3.5 × 1.2.', 'So: L = 3.36 kg·m² s⁻¹, constant for as long as the puck coasts.', 'Check: no force acts, so no torque about O, so the stock cannot move ✓.', 'Hence: L_O = 3.36 kg·m² s⁻¹.'],
        answer: 'L_O = 3.36 kg·m² s⁻¹' },
      { q: 'A 0.4 kg bead slides at 5 m s⁻¹ along a line whose closest approach to O is 0.9 m. At the instant it is 1.5 m from O, find sin φ and confirm L two ways.',
        solution: ['Split: the arm form gives L = m·v·d = 0.4 × 5 × 0.9 = 1.8 kg·m² s⁻¹.', 'Take: at r = 1.5 m, sin φ = d/r = 0.9/1.5 = 0.6 (φ = 36.869898°).', 'So: the r-form replays L = m·v·r·sin φ = 0.4 × 5 × 1.5 × 0.6 = 1.8 ✓.', 'Check: r·sin φ = 1.5 × 0.6 = 0.9 = d — the identity that keeps the line’s ledger flat ✓.', 'Hence: sin φ = 0.6 and L = 1.8 kg·m² s⁻¹ by both routes.'],
        answer: 'sin φ = 0.6 (36.869898°); L = 1.8 kg·m² s⁻¹ both ways' },
      { q: 'A 0.3 kg bead rides a circular track of radius 1.0 m at 2.5 m s⁻¹. Find L about the center and ω.',
        solution: ['Split: on a circle the arm is always r.', 'Take: L = m·v·r = 0.3 × 2.5 × 1.0 = 0.75 kg·m² s⁻¹.', 'So: ω = v/r = 2.5 rad s⁻¹, and L = m·ω·r² = 0.3 × 2.5 × 1 = 0.75 ✓.', 'Check: the track’s normal force has zero arm about the center — the stock is safe ✓.', 'Hence: L = 0.75 kg·m² s⁻¹, ω = 2.5 rad s⁻¹.'],
        answer: 'L = 0.75 kg·m² s⁻¹; ω = 2.5 rad s⁻¹' },
    ] },
    { level: 'L2', questions: [
      { q: 'A solid disc (m = 6 kg, R = 0.5 m) spins at 8 rad s⁻¹ about its symmetry axis. Find I, H, and K.',
        solution: ['Split: I = mR²/2 = 6 × 0.25/2 = 0.75 kg·m².', 'Take: H = I·ω = 0.75 × 8 = 6 kg·m² s⁻¹.', 'So: K = I·ω²/2 = 0.75 × 64/2 = 24 J.', 'Check: K = H·ω/2 = 6 × 8/2 = 24 ✓ — stock times rate over two.', 'Hence: I = 0.75, H = 6 kg·m² s⁻¹, K = 24 J.'],
        answer: 'I = 0.75 kg·m²; H = 6 kg·m² s⁻¹; K = 24 J' },
      { q: 'The same mass and radius as a RING (all mass at R) spins at the same 8 rad s⁻¹. Find I, H, K — and say in one sentence why they differ from the disc.',
        solution: ['Split: ring I = mR² = 6 × 0.25 = 1.5 kg·m².', 'Take: H = 1.5 × 8 = 12 kg·m² s⁻¹; K = 1.5 × 64/2 = 48 J.', 'So: every rotational quantity is exactly DOUBLE the disc’s at the same spin rate.', 'Check: the lever is geometric — the ring’s mass all sits at radius R while the disc’s averages R/√2 in the r² sum ✓.', 'Hence: I = 1.5, H = 12, K = 48 — geometry, not mass, sets the stock.'],
        answer: 'I = 1.5 kg·m²; H = 12 kg·m² s⁻¹; K = 48 J (all double the disc: the mass lives at R)' },
      { q: 'Two discs share one shaft: I₁ = 0.5 and I₂ = 0.9 kg·m², spinning together at 10 rad s⁻¹. Find the shaft’s angular momentum.',
        solution: ['Split: stocks on one shaft simply add — both bodies share ω.', 'Take: I_total = 0.5 + 0.9 = 1.4 kg·m².', 'So: H = 1.4 × 10 = 14 kg·m² s⁻¹.', 'Check: each disc’s stock (5 and 9) sums to 14 ✓.', 'Hence: H = 14 kg·m² s⁻¹ — the flywheel-plus-coupling read.'],
        answer: 'H = 14 kg·m² s⁻¹' },
    ] },
    { level: 'L3', questions: [
      { q: 'A skater spins at 1.8 rad s⁻¹ with arms out (I₁ = 5.0 kg·m²), then folds to I₂ = 2.0 kg·m². Find ω₂ and the kinetic-energy change, and say who paid it.',
        solution: ['Split: the stool-axis torque audit is clean — gravity and the support carry no torque about the spin axis.', 'Take: I₁·ω₁ = I₂·ω₂ → ω₂ = 5.0 × 1.8/2.0 = 4.5 rad s⁻¹.', 'So: K₁ = 0.5 × 5.0 × 3.24 = 8.1 J; K₂ = 0.5 × 2.0 × 20.25 = 20.25 J.', 'So: ΔK = 20.25 − 8.1 = 12.15 J — the KE ROSE.', 'Check: the payee is the skater herself — her muscles did 12.15 J of work pulling her arms inward against the inertial pull ✓.', 'Hence: ω₂ = 4.5 rad s⁻¹, ΔK = +12.15 J, paid by the skater — L conserved, K not.'],
        answer: 'ω₂ = 4.5 rad s⁻¹; ΔK = +12.15 J (her own muscles paid)' },
      { q: 'A rod spinning on a smooth table has I = 0.8 kg·m² about its axis and is at rest. A 0.3 kg clay ball hits at r = 0.5 m from the axis with v = 10 m s⁻¹ (the velocity ⊥ to the radius) and sticks. Find the final ω, and the kinetic-energy loss.',
        solution: ['Split: the impact forces are internal to the rod+clay pair, so angular momentum about the axis is conserved.', 'Take the arriving stock: L_in = m·v·r = 0.3 × 10 × 0.5 = 1.5 kg·m² s⁻¹.', 'So the merged body: I_f = 0.8 + m·r² = 0.8 + 0.3 × 0.25 = 0.875 kg·m².', 'Then: ω_f = L_in/I_f = 1.5/0.875 = 1.714286 rad s⁻¹.', 'Check the energy honestly: K_in = 0.5 × 0.3 × 100 = 15 J; K_f = 0.5 × 0.875 × (1.714286)² = 1.2857 J — the capture destroyed 13.7143 J of motion, exactly as plastic sticking must.',
        ],
        answer: 'ω_f = 1.714286 rad s⁻¹; K falls 15 → 1.2857 J (13.7143 J into the dent)',
        figures: [          { caption: 'The capture in two frames — before: the clay carries L = 1.5 kg·m² s⁻¹ at r = 0.5 m; after: the merged I = 0.875 kg·m² turns at 1.714286 rad s⁻¹ with only 1.2857 J of the arriving 15 J', svg: (() => { const s: string[] = []; s.push(mech8BBadge(150, 44, 'BEFORE')); s.push(mech8BCirc(150, 150, 66, c82.panel, c82.ink, 2.2)); s.push(mech8BDot(216, 150, c82.red, 5)); s.push(mech8BArrow(216, 150, 262, 150, c82.amber, 2.4)); s.push(mech8BTxt(220, 168, 'clay 0.3 kg @ 10 m s⁻¹', 11, c82.ink, 'start')); s.push(mech8BDim(150, 150, 216, 150, 'r = 0.5 m')); s.push(mech8BTxt(150, 236, 'rod at rest, I = 0.8 — L arrives 1.5, K arrives 15 J', 11.5, c82.ink)); s.push(mech8BLine(330, 60, 330, 250, c82.sep, 1.4, '5 4')); s.push(mech8BBadge(520, 44, 'AFTER (stuck)')); s.push(mech8BCirc(520, 150, 66, c82.panel, c82.ink, 2.2)); s.push(mech8BDot(586, 150, c82.red, 5)); s.push(mech8BArc(520, 150, 40, (-25 * Math.PI) / 180, (205 * Math.PI) / 180, c82.orange, 2)); s.push(mech8BTxt(520, 236, 'I_f = 0.875, ω_f = 1.714286 — K kept 1.2857 J', 11.5, c82.tealInk)); s.push(mech8BTxt(370, 284, 'L: 1.5 → 1.5 (conserved) · K: 15 → 1.2857 (the dent ate 13.7143 J)', 12.5, c82.tealInk)); return mech8BSvg(740, 306, 'A clay ball captured by a spinning rod: the angular momentum survives while nearly all the kinetic energy is destroyed', s.join('')) })() }] },
    ] },
    { level: 'L4', questions: [
      { q: 'A body with I = 3.0 kg·m² is driven by a constant torque M = 9 N·m. Find α, ω(4) and L(4).',
        solution: ['Split: the fixed-axis rows — α = M/I.', 'Take: α = 9/3 = 3 rad s⁻².', 'So: ω(4) = α·t = 12 rad s⁻¹ and L(4) = M·t = 36 kg·m² s⁻¹.', 'Check: I·ω = 3 × 12 = 36 ✓ — the stock and the straight line agree.', 'Hence: α = 3 rad s⁻², ω(4) = 12 rad s⁻¹, L(4) = 36 kg·m² s⁻¹.'],
        answer: 'α = 3 rad s⁻²; ω(4) = 12 rad s⁻¹; L(4) = 36 kg·m² s⁻¹' },
      { q: 'A flywheel (I = 2.4 kg·m²) spins at 15 rad s⁻¹. A brake applies a constant opposing torque of 6 N·m. Find the initial stock and the stopping time.',
        solution: ['Split: the initial ledger H₀ = I·ω.', 'Take: H₀ = 2.4 × 15 = 36 kg·m² s⁻¹.', 'So: the brake writes at rate −6, so t_stop = I·ω/M = 36/6 = 6 s.', 'Check: the angular-impulse view ∫M dt = ΔH gives 6·t = 36 — the same line ✓.', 'Hence: H₀ = 36 kg·m² s⁻¹ and the brake needs 6 s — the rate law read backward.'],
        answer: 'H₀ = 36 kg·m² s⁻¹; t_stop = 6 s',
        figures: [{ caption: 'The brake’s ledger — H falls linearly from 36 to 0 in 6 s under the constant −6 N·m torque; the slope IS the braking couple', svg: (() => { const s: string[] = []; const x0 = 90, y0 = 240, xt = 560, yt = 70; s.push(mech8BArrow(x0, y0, xt, y0, c82.ink, 2)); s.push(mech8BArrow(x0, y0, x0, yt, c82.ink, 2)); s.push(mech8BTxt(xt + 8, y0 + 4, 't (s)', 12, c82.ink, 'start')); s.push(mech8BTxt(x0 - 10, yt + 4, 'H (kg·m² s⁻¹)', 12, c82.ink, 'end')); s.push(mech8BLine(x0, y0 - 36 * 4.4, x0 + 6 * 70, y0, c82.teal, 3)); for (let t = 0; t <= 6; t += 2) { s.push(mech8BDot(x0 + t * 70, y0 - (36 - 6 * t) * 4.4, c82.teal, 4)); s.push(mech8BTxt(x0 + t * 70, y0 + 20, String(t), 11, c82.mid)) } s.push(mech8BTxt(x0 + 6 * 70 + 8, y0 + 4, 'stop', 12, c82.red, 'start', '700')); s.push(mech8BTxt(x0 + 190, y0 - 150, 'slope = −6 N·m (the brake)', 12, c82.amber, 'start')); s.push(mech8BTxt(370, 290, 'H₀ = 36 → 0 in exactly 6 s: I·ω/M, the rate law read backward', 12, c82.mid)); return mech8BSvg(740, 310, 'A line graph of angular momentum falling from thirty six to zero over six seconds under a constant braking torque', s.join('')) })() }] },
    ] },
    { level: 'L5', questions: [
      { q: 'A disc (I = 0.8 kg·m²) spins at 150 rad s⁻¹ while its axle is precessed at 0.2 rad s⁻¹. Find the gyroscopic couple.',
        solution: ['Split: C = I·ω_s·φ̇ — the glimpse product, linear in both rates.', 'Take: C = 0.8 × 150 × 0.2.', 'So: C = 24 N·m.', 'Check: double the precession to 0.4 and the couple doubles to 48 — linear, never squared ✓.', 'Hence: C = 24 N·m (the consequence story rides Theory of Machines).'],
        answer: 'C = 24 N·m',
        figures: [{ caption: 'The precession geometry for the 24 N·m read — the spin vector of magnitude 120 kg·m² s⁻¹ being turned at 0.2 rad s⁻¹; the steering couple is the product, not a square', svg: (() => { const s: string[] = []; const cx = 250, cy = 170; s.push(mech8BCirc(cx, cy, 52, c82.panel, c82.ink, 2.4)); s.push(mech8BArc(cx, cy, 22, (-25 * Math.PI) / 180, (205 * Math.PI) / 180, c82.orange, 2)); s.push(mech8BLine(cx - 84, cy, cx + 84, cy, c82.ink, 3)); s.push(mech8BLine(cx, cy, cx, cy - 88, c82.teal, 2.6)); s.push(mech8BArrow(cx, cy - 68, cx, cy - 100, c82.teal, 3)); s.push(mech8BTxt(cx + 16, cy - 80, 'H = I·ω_s = 120', 11.5, c82.teal, 'start')); s.push(mech8BArc(cx, cy - 114, 36, (-20 * Math.PI) / 180, (170 * Math.PI) / 180, c82.green, 2.4)); s.push(mech8BTxt(cx + 46, cy - 136, 'φ̇ = 0.2 rad s⁻¹', 11, c82.green, 'start')); s.push(mech8BPill(460, 120, 'C = 0.8 × 150 × 0.2 = 24 N·m')); s.push(mech8BPill(460, 148, 'linear in ω_s AND φ̇')); s.push(mech8BTxt(370, 284, 'the spin fights the steering with exactly this couple — the door to Theory of Machines', 12, c82.mid)); return mech8BSvg(740, 306, 'A spinning disc with its axle turned at a fifth of a radian per second, requiring a twenty four newton metre couple', s.join('')) })() }] },
      { q: 'A bicycle wheel (I = 0.12 kg·m²) spins at 60 rad s⁻¹; the rider leans the bike into a turn, precessing the axle at 1.5 rad s⁻¹. Find the couple at the rider’s hands.',
        solution: ['Split: C = I·ω_s·φ̇.', 'Take: C = 0.12 × 60 × 1.5.', 'So: C = 10.8 N·m.', 'Check: a slow spin (6 rad s⁻¹) would cut the feel tenfold — the product’s linearity is why a parked bike steers effortlessly ✓.', 'Hence: C = 10.8 N·m at the hands — the twist every rider knows, priced.'],
        answer: 'C = 10.8 N·m' },
    ] },
    { level: 'L6', questions: [
      { q: 'A ship’s engine flywheel (I = 1.2 kg·m²) spins at 90 rad s⁻¹ about a fore-aft shaft. When the ship pitches at 0.15 rad s⁻¹, find the gyroscopic couple and the spin’s angular momentum.',
        solution: ['Split: the pitch precesses the spin axis; C = I·ω_s·φ̇.', 'Take: L_spin = I·ω_s = 1.2 × 90 = 108 kg·m² s⁻¹.', 'So: C = 1.2 × 90 × 0.15 = 16.2 N·m.', 'Check: the couple acts on the BEARINGS — which is precisely why Theory of Machines prices the reactions next ✓.', 'Hence: L_spin = 108 kg·m² s⁻¹, C = 16.2 N·m — the ship’s steering bill, glimpsed.'],
        answer: 'L_spin = 108 kg·m² s⁻¹; C = 16.2 N·m' },
    ] },
  ] },
]

/* ==================== lesson export ==================== */
export const lessonMech802: Lesson = {
  id: 'mech-angular-momentum-gyroscopic-glimpse',
  number: '8.2',
  title: 'Angular Momentum and the Gyroscopic Glimpse',
  concepts: ['angular momentum', 'rigid body', 'fixed-axis rotation', 'conservation of angular momentum', 'moment of inertia', 'angular impulse', 'gyroscopic couple', 'precession', 'spin rate'],
  objectives: [
    'Compute a particle’s angular momentum about a named point from the arm — L = m·v·d — and prove its constancy along a straight line with the r·sin φ = d identity (W1: 3.0 kg·m² s⁻¹ at every position).',
    'Move from the one-particle ledger to the rigid body’s stock H = I·ω on the symmetry-axis register, with the geometry lever priced (W3: disc 8.64 vs ring 17.28 at the same spin).',
    'Apply the rate law τ = dH/dt forward and backward — the constant-torque line L(t) = M·t (W5: 18 at t = 3) and the brake time I·ω/M (6 s for the roster’s flywheel).',
    'Run the conservation audit honestly: name the axis, verify zero torque, then price I₁·ω₁ = I₂·ω₂ (W4: 5.25 rad s⁻¹) and the KE rise the rider’s own muscles paid (8.4 → 22.05 J).',
    'Bookkeep a capture event: angular momentum conserved (1.5 kg·m² s⁻¹ lands), kinetic energy not (15 J → 1.2857 J), the merged I grown by m·r².',
    'Price the gyroscopic couple C = I·ω_s·φ̇ once (W6: 15 N·m; bicycle 10.8; ship 16.2) and hand the direction story to Theory of Machines as the chapter summary promises.',
  ],
  prerequisites: ['mech-kinetic-diagram-free-body', 'mech-general-plane-motion-velocity', 'mech-force-vectors-and-their-resultants'],
  sources: ['ncert-keph106-particles-rotation', 'ncert-keph104-laws-of-motion', 'hibbeler-14e-dynamics', 'beer-johnston-dynamics'],
  blocks: [...openingBlocks802, ...sec1Blocks802, ...sec2Blocks802, ...sec3Blocks802, ...sec4Blocks802, ...sec5Blocks802, ...sec6Blocks802, ...termsBlocks802, ...formulaBlocks802, ...quizBlocks802, ...exerciseBlocks802],
}

export const chapter8: Chapter = {
  number: 8,
  slug: 'kinetics-force-and-acceleration',
  title: 'Kinetics: Force and Acceleration',
  summary:
    'Newton\u2019s second law for particles and for rigid bodies in plane motion (translation, fixed-axis rotation, general plane motion with the kinetic diagram drawn beside the free-body diagram), angular momentum of a rigid body, and the gyroscopic effect named here and priced fully in Theory of Machines.',
  status: 'complete',
  lessons: [lessonMech801, lessonMech802],
  plannedLessons: [],
}
