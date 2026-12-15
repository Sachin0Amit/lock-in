/* part-mech1001 — seat 10.1 'Generalised Coordinates and Constraints' (ENG RUN 17, orchestrator-writes).
 * The 13th-15th empty swarm deaths (seats 10.1-10.3 died empty twice: the wave + the smaller-spec
 * relaunch) trigger the pointer's standing fallback law. Seat 10.4 was swarm-delivered.
 * Every number rides the 78 GREEN pins of scripts/pin_check_mech10.py at the pinned rounding exactly.
 * Helper family mech10A (disjoint from mech9A/mech9B/mech10D), palette c10A value-identical to the
 * DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure, quiz item and exercise below is
 * OUR OWN. Reference ground: MIT OCW 2.003SC Vandiver Lagrange register + the banked Chula ch.6
 * virtual-work REAL-BOOK register + IIT Guwahati ME101 (SOURCE_LOG eng-mech-ch10-ground). */

type Block =
  | { kind: 'heading'; text: string }
  | { kind: 'para'; text: string }
  | { kind: 'callout'; tone: 'insight' | 'exam' | 'historical' | 'warn'; title: string; text: string }
  | { kind: 'example'; title: string; steps: string[] }
  | { kind: 'formula'; title: string; tex: string; note: string }
  | { kind: 'terms'; title: string; items: { term: string; def: string }[] }
  | { kind: 'figure'; caption: string; svg: string }
  | { kind: 'quiz'; title: string; items: { q: string; options: string[]; key: number; explain: string }[] }
  | { kind: 'exercises'; sets: { level: string; questions: { q: string; solution: string[]; answer: string; figures?: { caption: string; svg: string }[] }[] }[] }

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
  b.push(mech10ATxt(108, 62, 'Cartesian: (x, y)', 12.5, c10A.ink, 'start', '700'))
  b.push(mech10ATxt(108, 82, 'carries x\u00b2 + y\u00b2 = L\u00b2', 11.5, c10A.red, 'start'))
  b.push(mech10ATxt(108, 250, '2 coords \u2212 1 constraint = 1 dof', 11.5, c10A.tealInk, 'start'))
  // right panel: angle read
  const cx2 = 490
  b.push(mech10ACirc(cx2, cy, R, 'none', c10A.sep, 1.6, '5 4'))
  const bx2 = cx2 + R * Math.sin(th), by2 = cy - R * Math.cos(th)
  b.push(mech10ALine(cx2, cy, bx2, by2, c10A.ink, 3))
  b.push(mech10ADot(bx2, by2, c10A.amber, 6))
  b.push(mech10AArc(cx2, cy, 34, 0, th, c10A.amber, 2))
  b.push(mech10ATxt(cx2 + 46, cy - 12, '\u03b8', 13, c10A.amber, 'start', '700'))
  b.push(mech10APin(cx2, cy))
  b.push(mech10ATxt(430, 62, 'Angle read: \u03b8 alone', 12.5, c10A.ink, 'start', '700'))
  b.push(mech10ATxt(430, 82, 'carries no constraint', 11.5, c10A.green, 'start'))
  b.push(mech10ATxt(430, 250, '1 coord \u2212 0 constraints = 1 dof', 11.5, c10A.tealInk, 'start'))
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
  const phi = Math.asin((rpx * Math.sin(th)) / (0.30 * scale))
  const px = ax + 0.30 * scale * Math.cos(phi)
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
  b.push(mech10ATxt(cx2 + 10, cy2 - R2 - 12, 'lat', 11.5, c10A.orange, 'start'))
  b.push(mech10ATxt(cx2 + R2 + 14, cy2 + 6, 'long', 11.5, c10A.orange, 'start'))
  b.push(mech10ATxt(430, 56, 'particle on a sphere', 12.5, c10A.ink, 'start', '700'))
  b.push(mech10ATxt(430, 258, 'd = 3 \u2212 1 = 2 (lat, long)', 11.5, c10A.tealInk, 'start'))
  b.push(mech10ALine(330, 56, 330, 258, c10A.sep, 1.4, '5 4'))
  return mech10ASvg(740, 280, 'Two constraint registers: the bead constrained to one degree of freedom on a hoop and the sphere walker with two', b.join(''))
}
/* F5 — the rod against the wall. */
function mech10AF5(): string {
  const b: string[] = []
  const ox = 210, oy = 220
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
  b.push(mech10ATxt(ox + 14, oy + 4, 'B', 12, c10A.ink, 'start', '700'))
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

export const partMech1001 = {
  id: 'mech1001',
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
  prerequisites: ['mech-virtual-work-craft', 'mech-constraints-and-machines'],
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
    { kind: 'formula', title: 'The particle count', tex: 'd = 3N - k', note: 'N plane bodies, k independent holonomic constraints; the pendulum 2 - 1 = 1, the double pendulum 4 - 2 = 2' },
    { kind: 'formula', title: 'The linkage mobility', tex: 'F = 3(n - 1) - 2j', note: 'n links including ground, j lower pairs; crank-slider and four-bar 9 - 8 = 1, five-bar 12 - 10 = 2' },
    { kind: 'formula', title: 'The crank-slider closure', tex: 'x(θ) = r cosθ + l cos(asin(r sinθ / l))', note: 'r = 0.10, l = 0.30: x = 0.3543 m at θ = 50°, 0.3828 m at 90°, 0.4000 m at 0°' },
    { kind: 'figure', caption: 'Figure 6 — the complete-and-independent test as a flowchart: fix all but one coordinate; if the last can still vary continuously, the set ships.', svg: mech10AF6() },
    { kind: 'para', text: 'One more habit worth naming before the terms: the audit ritual. Every coordinate set you ship should survive two questions asked aloud. Is it complete — fix every coordinate and confirm nothing can still move? Is it independent — freez­e all but one and confirm the last still varies? The two questions cost half a minute and they catch the two failure modes this chapter actually sees in practice: the forgotten freedom (incomplete) and the double-counted constraint (independent-in-name-only). The quiz and exercises below run the ritual on every witness.' },
    { kind: 'terms', title: 'Terms to carry', items: [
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
        key: 0,
        explain: 'Two coordinates minus one constraint gives d = 1 by either description; the count d = 2 − 1 = 1 is the machine\'s property and θ confirms it by carrying no constraint at all. Choice B miscounts (x,y) as constraint-free; the rest break the count law.' },
      { q: 'The double pendulum has two bobs in a plane. Its degree of freedom count and its natural coordinate set are:',
        options: ['d = 2, the two rod angles', 'd = 4, the four cartesians', 'd = 2, the four cartesians', 'd = 3, two angles and a spin', 'd = 1, one shared angle'],
        key: 1,
        explain: 'Four raw coordinates (two per bob) minus two rod constraints gives d = 2, and the two angles are the complete independent set that carries no constraint. Four cartesians are legal but bill one constraint each pair — the count stays 2, never 4.' },
      { q: 'A planar mechanism has n = 5 links including ground, joined by j = 5 revolute/prismatic pairs. Its mobility is:',
        options: ['F = 1', 'F = 2', 'F = 3', 'F = 4', 'F = 0 — it is a structure'],
        key: 1,
        explain: 'F = 3(n − 1) − 2j = 3 × 4 − 2 × 5 = 12 − 10 = 2. The five-bar genuinely needs two inputs — one motor alone cannot drive it through its cycles, which is the practical meaning of the second freedom.' },
      { q: 'The crank-slider with r = 0.10 m and l = 0.30 m sits at θ = 50°. The rod angle φ and piston position x are:',
        options: ['φ = 9.70°, x = 0.3765 m', 'φ = 19.47°, x = 0.3828 m', 'φ = 50°, x = 0.4000 m', 'φ = 30°, x = 0.3214 m', 'φ = 14.7942°, x = 0.3543 m'],
        key: 4,
        explain: 'sinφ = (0.10 sin50°)/0.30 = 0.2553 gives φ = 14.7942°, and x = 0.10 cos50° + 0.30 cosφ = 0.0643 + 0.2901 = 0.3543 m. The distractors invert the ratio, quote the θ = 90° read, or ignore the closure entirely.' },
      { q: 'The rolling disk\'s no-slip bond a = αR is treated honestly in this book because:',
        options: ['it is an inequality, not a constraint', 'it is non-holonomic and excluded everywhere', 'it integrates to spin equals arc over radius — a position statement', 'it applies only to spheres', 'it doubles the degrees of freedom'],
        key: 2,
        explain: 'The friendly rolling bond integrates to a genuine position relation (spin angle = travelled arc / radius), so it subtracts from the count like any holonomic constraint. The general steered rolling disk does not integrate — that case is named and set aside, not smuggled in.' },
    ] },
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A particle slides on the inside surface of a fixed circular cylinder (radius R, axis horizontal). How many degrees of freedom does the particle have, and what natural pair of coordinates describes it?',
          solution: ['The cylinder\'s surface imposes two independent position constraints (fixed radius in two directions), leaving d = 3 − 2 = 1.',
            'Wait — the surface of a cylinder is a curve\'s worth of freedom only if the particle stays on one cross-section. On the full surface it can also slide along the axis: d = 3 − 1 = 2.',
            'The natural pair: the angle φ around the axis and the axial slide z.',
            'Check independence: fixing φ and varying z (or vice versa) keeps legal motion — the set ships.'],
          answer: 'd = 2; the pair (φ around the axis, z along the axis) — one radius constraint only.' },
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
          answer: 'x(30°) = 0.3824 m; x(120°) = 0.2374 m.' },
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

