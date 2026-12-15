/* part-mech801 — seat 8.1 'The Kinetic Diagram Beside the Free-Body' (ENG RUN 15).
 * Orchestrator-writes per the pointer's standing fallback law: the swarm died
 * empty a seventh and eighth time at launch (both seats, one message), so the
 * orchestrator authored this seat directly, staged saves with commit+push
 * after every stage (the ninth-recycle weather; the RUN 12/13/14 precedent).
 * Every number rides the 123 GREEN pins of scripts/pin_check_mech8.py at the
 * pinned rounding exactly. Helper family mech8A (disjoint from mech7A/mech7B),
 * palette c81 value-identical to the DLD slate. */
import type { Lesson, Block } from '../../../src/data/library/types'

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
const mech8ADim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c81.mid, off = 0): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  return mech8ALine(x1, y1, x2, y2, color, 1.2) + mech8ADot(x1, y1, color, 2.2) + mech8ADot(x2, y2, color, 2.2) +
    mech8ATxt(mx, my - 5 - off, label, 11.5, color)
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
/* mech8APinH: fixed hinge — pin on a hatched ground block */
const mech8APinH = (x: number, y: number): string =>
  mech8APin(x, y) + mech8AHatch(x - 22, y + 9, 44) + mech8ATxt(x, y + 26, 'fixed pivot O', 10.5, c81.mid)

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
  const bx = 150, by = y0 - 64, bw = 92, bh = 52
  const rot = `rotate(${-25} ${bx + bw / 2} ${by + bh})`
  b.push(`<g transform="${rot}">` + mech8ARect(bx, by, bw, bh, c81.panel, c81.ink, 2.2) + mech8ATxt(bx + bw / 2, by + bh / 2 + 4, '12 kg', 13) + '</g>')
  const gxx = bx + bw / 2, gyy = by + bh / 2
  b.push(mech8AArrow(gxx, gyy - 10, gxx, gyy + 78, c81.red, 2.4))
  b.push(mech8ATxt(gxx + 6, gyy + 92, 'W = mg = 117.72 N', 11.5, c81.red, 'start'))
  b.push(mech8AArrow(gxx + 66, gyy + 12, gxx + 10, gyy - 12, c81.teal, 2.4))
  b.push(mech8ATxt(gxx + 72, gyy + 2, 'P = 90 N', 11.5, c81.teal, 'start'))
  b.push(mech8AArrow(gxx - 40, gyy + 44, gxx + 8, gyy + 26, c81.orange, 2.4))
  b.push(mech8ATxt(gxx - 52, gyy + 62, 'f = 26.673 N', 11.5, c81.orange, 'end'))
  b.push(mech8AArrow(gxx - 62, gyy + 4, gxx - 14, gyy - 22, c81.green, 2.4))
  b.push(mech8ATxt(gxx - 70, gyy - 6, 'N = 106.691 N', 11.5, c81.green, 'end'))
  b.push(mech8ABadge(64, 46, 'FREE-BODY DIAGRAM (the forces the world applies)'))
  b.push(mech8ALine(340, 40, 340, 250, c81.sep, 1.4, '5 4'))
  b.push(mech8ABadge(420, 46, 'KINETIC DIAGRAM (the response ma)'))
  const kx = 470, ky = 200
  b.push(`<g transform="${rot}">` + mech8ARect(kx, ky - 64, 92, 52, c81.panel, c81.ink, 2.2) + mech8ATxt(kx + 46, ky - 30, '12 kg', 13) + '</g>')
  const ka = 13.575 * 2.2
  b.push(mech8AArrow(kx + 46, ky - 30, kx + 46 + ka, ky - 30, c81.amber, 3.4))
  b.push(mech8ATxt(kx + 52, ky - 44, 'm·a = 13.575 N', 11.5, c81.amber, 'start'))
  b.push(mech8ATxt(kx + 46, ky + 14, 'a = 1.131395 m s⁻² up-slope', 11.5, c81.tealInk))
  b.push(mech8ATxt(370, 275, 'the equation is the two panels read together: ΣF (left) = m·a (right)', 12, c81.mid, 'start'))
  return mech8ASvg(740, 300, 'Free-body diagram beside the kinetic diagram for a crate pushed up a twenty five degree incline with friction and a ninety newton push', b.join(''))
}
/* F2 — W2 crest read: the n-t axes at the crest, mg down, N up, the m·a_n
 * resultant into the arc. Scale 1 m of radius = 3.1 px (rho = 60 -> 186 px). */
const mech8AF2 = (): string => {
  const b: string[] = []
  const cx = 370, cy = 348, R = 186
  b.push(mech8AArc(cx, cy, R, (35 * Math.PI) / 180, (145 * Math.PI) / 180, c81.ink, 3))
  const tx = cx, ty = cy - R
  b.push(mech8ADot(tx, ty, c81.ink, 4.5))
  b.push(mech8ATxt(tx + 26, ty - 12, 'crest (v = 12 m s⁻¹)', 12, c81.ink, 'start'))
  b.push(mech8AArrow(tx, ty, tx, ty + 64, c81.green, 2.6))
  b.push(mech8ATxt(tx + 8, ty + 40, 'N = 10374 N', 12, c81.green, 'start'))
  b.push(mech8AArrow(tx, ty, tx, ty + 122, c81.red, 2.6))
  b.push(mech8ATxt(tx + 8, ty + 116, 'mg = 13734 N', 12, c81.red, 'start'))
  b.push(mech8AArrow(tx, ty, tx, ty + 74, c81.amber, 3.2))
  b.push(mech8ATxt(tx - 8, ty + 88, 'm·aₙ = 3360 N', 12, c81.amber, 'end'))
  b.push(mech8ATxt(cx - R - 8, cy - 60, 'ρ = 60 m', 12, c81.mid, 'end'))
  b.push(mech8ALine(cx, cy, cx, cy - R, c81.mid, 1.3, '4 3'))
  b.push(mech8ATxt(tx - 128, ty - 6, 'n (toward the center — inward)', 11.5, c81.mid, 'middle'))
  b.push(mech8ATxt(tx + 108, ty + 26, 't (the travel direction)', 11.5, c81.mid, 'start'))
  b.push(mech8ATxt(370, 292, 'the crest eats normal force: N = m(g − v²/ρ); at v = √(gρ) = 24.261080 m s⁻¹ the car floats', 12, c81.mid))
  return mech8ASvg(740, 316, 'Car cresting a sixty metre convex arc: the normal force of ten thousand three hundred and seventy four newtons against weight, the resultant pointing inward', b.join(''))
}
/* F3 — W3 slab with the shifted normal: N acts x = 0.254842 m in front of G.
 * Scale 1 m = 260 px (slab 0.7 m wide -> 182 px, x -> 66 px). */
const mech8AF3 = (): string => {
  const b: string[] = []
  const sx = 120, sy = 170, sw = 182, sh = 56, gx = sx + sw / 2, gy = sy + sh / 2
  b.push(mech8AHatch(60, sy + sh + 8, 360))
  b.push(mech8ARect(sx, sy, sw, sh, c81.panel, c81.ink, 2.4))
  b.push(mech8ADot(gx, gy, c81.ink, 4))
  b.push(mech8ATxt(gx, gy + 4, 'G', 12, c81.white))
  b.push(mech8AArrow(gx, gy - 12, gx + 92, gy - 12, c81.teal, 2.6))
  b.push(mech8ATxt(gx + 96, gy - 8, 'P = 300 N at h = 0.5 m', 11.5, c81.teal, 'start'))
  b.push(mech8AArrow(gx, gy + 10, gx + 66, gy + 10, c81.amber, 3.2))
  b.push(mech8ATxt(gx + 8, gy + 2, 'm·a = 123.42 N', 11, c81.amber, 'start'))
  b.push(mech8AArrow(gx + 66, sy + sh + 4, gx + 66, sy + sh - 34, c81.green, 2.6))
  b.push(mech8ATxt(gx + 70, sy + sh - 22, 'N = 588.6 N (shifted forward)', 11.5, c81.green, 'start'))
  b.push(mech8AArrow(gx - 66, sy + sh - 34, gx - 66, sy + sh + 4, c81.orange, 2.6))
  b.push(mech8ATxt(gx - 74, sy + sh - 22, 'f = 176.58 N', 11.5, c81.orange, 'end'))
  b.push(mech8ADim(gx, sy + sh + 26, gx + 66, sy + sh + 26, 'x = 0.254842 m'))
  b.push(mech8ADim(sx + sw + 16, sy, sx + sw + 16, sy + sh, 'h = 0.5 m (P’s line)'))
  b.push(mech8ATxt(370, 64, 'the moment row ΣM_G = 0 is what MOVES the normal: N·x = P·h', 12.5, c81.tealInk))
  b.push(mech8ATxt(370, 268, 'translation without rotation is a moment budget, not an accident', 12, c81.mid))
  return mech8ASvg(740, 292, 'Slab pulled across a floor with the normal force shifted forward of the center of gravity by zero point two five five metres to balance the pull', b.join(''))
}
/* F4 — W4 rod released from horizontal: pin O left, mg at mid-span, kinetic
 * diagram: m·a_G down at G + the I_O·α couple. Scale 1 m = 230 px (L=1.2 ->
 * 276 px, a_G = 7.3575 -> 52 px at 7 px per unit). */
const mech8AF4 = (): string => {
  const b: string[] = []
  const ox = 90, oy = 150, L = 276
  b.push(mech8APinH(ox, oy))
  b.push(mech8ARect(ox, oy - 9, L, 18, c81.panel, c81.ink, 2.4, 4))
  b.push(mech8ATxt(ox + L + 44, oy + 4, '6 kg, L = 1.2 m', 12, c81.ink, 'start'))
  const gx = ox + L / 2
  b.push(mech8AArrow(gx, oy + 12, gx, oy + 84, c81.red, 2.6))
  b.push(mech8ATxt(gx + 8, oy + 62, 'mg = 58.86 N at mid-span', 11.5, c81.red, 'start'))
  b.push(mech8ALine(430, 60, 430, 240, c81.sep, 1.4, '5 4'))
  b.push(mech8ABadge(480, 46, 'KINETIC DIAGRAM'))
  const kx = 500
  b.push(mech8ARect(kx, oy - 9, L, 18, c81.panel, c81.ink, 2.4, 4))
  b.push(mech8APin(kx, oy))
  const kgx = kx + L / 2
  b.push(mech8AArrow(kgx, oy + 12, kgx, oy + 64, c81.amber, 3.2))
  b.push(mech8ATxt(kgx + 8, oy + 46, 'm·a_G = 44.145 N (3g/4)', 11.5, c81.amber, 'start'))
  b.push(mech8AArc(kgx, oy, 40, (-30 * Math.PI) / 180, (250 * Math.PI) / 180, c81.orange, 2))
  b.push(mech8ATxt(kgx, oy - 56, 'I_O·α = 35.316 N·m', 11.5, c81.orange))
  b.push(mech8ATxt(kx + L / 2, oy + 100, 'α = 3g/2L = 12.2625 rad s⁻²', 12, c81.tealInk))
  b.push(mech8ATxt(kx + L / 2, oy + 122, 'pin: O_x = 0, O_y = mg/4 = 14.715 N', 12, c81.tealInk))
  b.push(mech8ATxt(370, 272, 'at the release instant ω = 0, so only gravity’s moment — α comes from τ_O = I_O α', 12, c81.mid))
  return mech8ASvg(740, 296, 'Uniform rod released from horizontal about a fixed pivot: the free-body side and the kinetic diagram side with the mass acceleration and the inertia couple', b.join(''))
}
/* F5 — W5 rolling cylinder pulled at its center: FBD left, kinetic diagram
 * right, the no-slip bond a = αR annotated. Scale 1 N = 1.7 px. */
const mech8AF5 = (): string => {
  const b: string[] = []
  const cx = 170, cy = 170, R = 62
  b.push(mech8AHatch(70, cy + R + 10, 240))
  b.push(mech8ACirc(cx, cy, R, c81.panel, c81.ink, 2.4))
  b.push(mech8ADot(cx, cy, c81.ink, 3.5))
  b.push(mech8AArc(cx, cy, 26, (-25 * Math.PI) / 180, (205 * Math.PI) / 180, c81.orange, 1.8))
  b.push(mech8AArrow(cx, cy, cx + 84, cy, c81.teal, 2.6))
  b.push(mech8ATxt(cx + 90, cy + 4, 'F = 48 N', 12, c81.teal, 'start'))
  b.push(mech8AArrow(cx, cy + R + 4, cx - 28, cy + R + 4, c81.orange, 2.4))
  b.push(mech8ATxt(cx - 34, cy + R + 20, 'f = 16 N', 11.5, c81.orange, 'end'))
  b.push(mech8AArrow(cx, cy + R + 4, cx, cy + R + 58, c81.red, 2.2))
  b.push(mech8ATxt(cx + 6, cy + R + 52, 'mg = 196.2 N', 11.5, c81.red, 'start'))
  b.push(mech8AArrow(cx, cy + R + 4, cx, cy + R - 40, c81.green, 2.2))
  b.push(mech8ATxt(cx - 8, cy + R - 46, 'N = 196.2 N', 11.5, c81.green, 'end'))
  b.push(mech8ALine(320, 56, 320, 250, c81.sep, 1.4, '5 4'))
  b.push(mech8ABadge(396, 46, 'KINETIC DIAGRAM'))
  const kx = 420, ky = 170
  b.push(mech8AHatch(kx - 60, ky + R + 10, 240))
  b.push(mech8ACirc(kx, ky, R, c81.panel, c81.ink, 2.4))
  b.push(mech8ADot(kx, ky, c81.ink, 3.5))
  b.push(mech8AArc(kx, ky, 26, (-25 * Math.PI) / 180, (205 * Math.PI) / 180, c81.orange, 1.8))
  b.push(mech8AArrow(kx, ky, kx + 82, ky, c81.amber, 3.2))
  b.push(mech8ATxt(kx + 4, ky - 12, 'm·a = 32 N', 12, c81.amber, 'start'))
  b.push(mech8ATxt(kx + 4, ky + 22, 'I_G·α = 4.8 N·m', 12, c81.amber, 'start'))
  b.push(mech8ATxt(370, 276, 'the no-slip bond closes the loop: a = αR, so f = I_G a/R² = ma/2 — a = 2F/3m = 1.6 m s⁻²', 12, c81.mid))
  return mech8ASvg(740, 300, 'Solid cylinder pulled at its center rolling without slipping: free-body with friction at contact beside the kinetic diagram with mass acceleration and inertia couple', b.join(''))
}
/* F6 — W6 pulley pair: block A on the table + hanging B; each body’s FBD
 * beside its own kinetic diagram; the shared a. Scale 1 N = 1.5 px. */
const mech8AF6 = (): string => {
  const b: string[] = []
  b.push(mech8AHatch(50, 208, 250))
  b.push(mech8ARect(80, 158, 110, 50, c81.panel, c81.ink, 2.4))
  b.push(mech8ATxt(135, 187, 'A: 8 kg', 12.5))
  const pul = { x: 300, y: 100 }
  b.push(mech8ACirc(pul.x, pul.y, 22, c81.white, c81.ink, 2.2))
  b.push(mech8APin(pul.x, pul.y))
  b.push(mech8ALine(190, 183, pul.x - 22, pul.y + 6, c81.mid, 1.6))
  b.push(mech8ALine(pul.x + 22, pul.y + 6, pul.x + 22, 200, c81.mid, 1.6))
  b.push(mech8ARect(pul.x - 40, 200, 80, 46, c81.panel, c81.ink, 2.4))
  b.push(mech8ATxt(pul.x, 227, 'B: 5 kg', 12.5))
  b.push(mech8AArrow(135, 158, 135, 116, c81.green, 2.2))
  b.push(mech8ATxt(140, 112, 'N', 12, c81.green, 'start'))
  b.push(mech8AArrow(190, 175, 244, 175, c81.teal, 2.4))
  b.push(mech8ATxt(218, 168, 'T', 12, c81.teal))
  b.push(mech8AArrow(135, 208, 135, 244, c81.orange, 2.2))
  b.push(mech8ATxt(140, 250, 'f = 0 (smooth)', 11.5, c81.orange, 'start'))
  b.push(mech8AArrow(pul.x + 44, 200, pul.x + 44, 254, c81.red, 2.4))
  b.push(mech8ATxt(pul.x + 50, 248, 'm_B g = 49.05', 11.5, c81.red, 'start'))
  b.push(mech8ATxt(60, 300, 'per-body bookkeeping: A pulls T right; B is pulled T up and 49.05 down; BOTH carry a = 3.773077', 12, c81.mid, 'start'))
  b.push(mech8APill(60, 322, 'add the two kinetic rows: m_B g = (m_A + m_B)·a'))
  b.push(mech8APill(300, 322, 'a = 5 × 9.81/13 = 3.773077 m s⁻²'))
  b.push(mech8APill(530, 322, 'T = 8a = 30.184615 N'))
  return mech8ASvg(740, 344, 'Connected bodies over a light pulley: an eight kilogram block on a smooth table and a five kilogram hanging block sharing one acceleration', b.join(''))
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
    'Hence: the kinetic diagram carries m·a = 13.575 N pointing up-slope; the two panels read together ARE the solution (figure F1).',
  ] },
  { kind: 'para', text: 'When the path curves, the honest axes are n-t, not x-y. The normal-tangential frame of chapter 7 pays twice here: the acceleration decomposes into aₜ = dv/dt along the path and aₙ = v²/ρ toward the center of curvature, so the second law rows become ΣFₜ = m·aₜ and ΣFₙ = m·v²/ρ. The normal row is where the money is: it is the row that prices ride comfort, bridge loads and the weightless speed, because the forces pointing toward the center of curvature must SUM to the value the kinematics demands. On a convex crest the demanded resultant points DOWN (the direction is turning), so the road’s normal force must be LESS than the weight — the car is, in the load sense, lighter.' },
  { kind: 'example', title: 'Witness W2 — the crest read (the n-t form at work)', steps: [
    'Split: a 1400 kg car crosses a convex bridge modeled as an arc of ρ = 60 m at a steady v = 12 m s⁻¹; g = 9.81 m s⁻². Wanted: the normal force at the crest.',
    'Draw: at the crest the n direction points straight DOWN (toward the arc’s center below); the FBD carries N up and W = 1400 × 9.81 = 13734 N down.',
    'Take: the n-row (inward positive, inward = down at the crest): W − N = m·aₙ with aₙ = v²/ρ = 144/60 = 2.4 m s⁻².',
    'So: N = W − m·aₙ = 13734 − 1400 × 2.4 = 13734 − 3360 = 10374 N — only 0.7554 of the static weight.',
    'Check: push the speed to the weightless value where N → 0: v = √(gρ) = √(9.81 × 60) = √588.6 = 24.261080 m s⁻¹ — above it, the car leaves the road and the t-row still holds but the n-row has nothing left to enforce.',
    'Hence: the same car on a concave dip would read N = m(g + v²/ρ) — the sign of the curvature decides whether the road carries less or more (figure F2).',
  ] },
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
    'Hence: the normal force under a dragged cabinet is NOT centered, and its offset is computable to six decimals (figure F3) — the honesty of ΣM_G = 0 priced in millimetres.',
  ] },
  { kind: 'para', text: 'Curvilinear translation — the body keeps its orientation while its mass center rides a curve, like a cabin on a Ferris wheel with the gondola level — runs the same rows in n-t dress: ΣFₙ = m·(a_G)ₙ = m·v²/ρ and ΣFₜ = m·(a_G)ₜ, with ΣM_G = 0 unchanged. The UW ME230 register (the Hibbeler ch.17 frame) builds exactly this ladder — translation first because it is the rigid-body species with no couple on the kinetic side — and its procedure card is worth memorizing in five steps: establish the axes; draw FBD and kinetic diagram; identify unknowns; apply the three rows; and remember friction opposes the relative motion it fights, not the direction you hope for. Five steps, every translation problem, no exceptions.' },
  { kind: 'table', caption: 'The three motion species and their active equation rows (the chapter-7 census, now with kinetics)', head: ['Species', 'Force rows', 'Moment row', 'Kinetic diagram carries'], rows: [
    ['Particle (any path)', 'ΣFₙ = m v²/ρ; ΣFₜ = m aₜ (or ΣFx, ΣFy)', '— (no rotational side)', 'single vector m·a'],
    ['Rigid body, translation', 'ΣFx = m(a_G)x; ΣFy = m(a_G)y', 'ΣM_G = 0', 'vector m·a_G only'],
    ['Rigid body, fixed-axis rotation', 'ΣFx = m(a_G)x; ΣFy = m(a_G)y', 'ΣM_O = I_O α', 'm·a_G + the couple I_O α'],
    ['Rigid body, general plane motion', 'ΣFx = m(a_G)x; ΣFy = m(a_G)y', 'ΣM_G = I_G α', 'm·a_G + the couple I_G α'],
  ] },
  { kind: 'callout', tone: 'warn', title: 'The exam’s quietest trap lives in this table', text: 'Forgetting ΣM_G = 0 on a translating body does not fail the algebra — it fails the PHYSICS: without that row there is nothing forcing the normal force to shift, and the tipping answer silently becomes “it never tips.” If the problem asks where N acts, the moment row is not optional. Write all three rows every time, then cross out the ones the species retires.' },
]
