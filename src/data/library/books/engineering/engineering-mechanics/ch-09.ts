import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Engineering Mechanics — chapter 9 "Work, Energy and Impulse-Momentum" —
 * COMPLETE (2 of 2).
 *
 * OPENED AND CLOSED AT ENG RUN 16 (2026-12-15, the 13:35 IST fire) under the
 * whole-chapter cadence: the verify-first ground was banked first (the pin
 * engine scripts/pin_check_mech9.py — 148/148 GREEN pre-prose, quiz keys
 * searched against all 23 banked keys of chs 1-8) and the master plan
 * docs/research/mech-ch09-wip/MECH_CH09_MASTER_PLAN.md committed before any
 * prose (the RUN 13 lost-plan lesson). The ground was RECOVERED mid-run after
 * the TENTH sandbox recycle rolled .git back to abecc725 (reset --hard to
 * origin/main bdba3522; every staged commit was pushed, nothing lost) — the
 * recycle-proofing law held: commit+push after every stage.
 *
 * The seats: 9.1 'The Work-Energy Engine' (mech901, 6,183 counted words —
 * the scalar engine's F-x integral, W1's 786.3856 J angled-pull read with the
 * zero-work census and v = 7.2406 m s⁻¹, the three named works with W5's
 * flywheel couple 376.991 J → ω = 17.7245 rad s⁻¹, the kinetic census with
 * the rolling split 282.528 + 141.264 = 423.792 J = mgh, the WE theorem as
 * Newton integrated with W2's braking ledger s = 66.6667 m and the reverse
 * read f = 4800 N, W3's fading-push trapezoid 900 − 300 = 600 J → v =
 * 6.9282 m s⁻¹, conservation with W4's spring swap x = 0.282843 m and W6's
 * KEPT PROMISE — the rod reaches vertical at ω = √(3g/L) = 4.952272 rad s⁻¹,
 * the exact number 8.1's W4 previewed by the acceleration route, K = 35.316 J
 * = mgL/2 with the parallel-axis split 26.487 + 8.829 — closed by the
 * formulation census, quiz [0,0,4,3,2], 13 exercises) and 9.2 'Linear and
 * Angular Impulse-Momentum' (mech902, 6,059 counted words — the F-t engine:
 * W1's catch J = 4 N·s with F_avg = 26.6667 N, W2's ramp pulse 120 N·s →
 * v = 3 m s⁻¹, the angular ledger with W3's brake t_stop = 12.5 s and the
 * swept θ = 187.5 rad verified via H²/(2MI), linear conservation with W4's
 * cart separation p = 600 N·s kept and the spring's +216 J release priced,
 * angular conservation with W5's turntable capture ω = 8.30769 rad s⁻¹ and
 * the honest −3.7385 J loss, the impact registers with W6's e = 0.8 drop
 * ladder and the two-body 0.5/3.0 m s⁻¹ split with the 11.25 J loss — closed
 * by the complete formulation census and the L6 hammer-pile relay
 * (√(2gh) = 5.4249 m s⁻¹, R = mgh/s = 49,050 N), quiz [0,1,0,3,4], 13
 * exercises). Six body figures + two solution figures per seat, all
 * code-computed on the DLD slate.
 *
 * PROVENANCE: ground = the RUN 16 reference-scan-first pass (v9.2 amendment
 * 9): NCERT class XI keph105 'Work, Energy and Power' (the REAL BOOK leg,
 * docs/research/mech-ch09-wip/keph105.pdf + .txt, 11,239 words) + the
 * Hibbeler Dynamics ch.14/18 + ch.15/19 registers (the UW ME230 week-plan
 * skeleton banked for ch.8) + the library's own ch.8 ground (keph104/
 * keph106) for the continuity ties — logged in docs/project/SOURCE_LOG.md
 * under eng-mech-ch09-ground. Every ARITHMETIC fact is brute-force pinned in
 * scripts/pin_check_mech9.py (148/148 ALL GREEN; it caught 11 hand-slip
 * roundings pre-prose) and re-checked by scripts/verify-eng-mech-ch09.ts
 * against the wip parts. STUDY-NEVER-REPRODUCE absolute: every witness,
 * figure, quiz item and exercise below is OUR OWN. Both parts shipped on the
 * DLD slate palette (2284c81f) directly — no migration needed at assembly.
 */
/* ================================================================== */
/* lesson 9.1 — from docs/research/mech-ch09-wip/part-mech901.ts        */
/* ================================================================== */
/* part-mech901 — seat 9.1 'The Work-Energy Engine' (ENG RUN 16, orchestrator-writes).
 * The 10-fire empty-death wall (seats 9.1+9.2 died empty at launch, runs 12/13/14/15
 * + anatomy-22 + this run's 9th+10th) triggers the pointer's standing fallback law:
 * the orchestrator authors this seat directly. Every number rides the 148 GREEN pins
 * of scripts/pin_check_mech9.py at the pinned rounding exactly (the engine caught 11
 * hand-slip roundings pre-prose — the honest verify-first record). The ground was
 * rebuilt after the TENTH sandbox recycle (HEAD rolled to abecc725; reset --hard to
 * origin/main bdba3522; everything staged was pushed, nothing lost) — the
 * recycle-proofing law holds: commit+push after every stage. Helper family mech9A
 * (disjoint from mech8A/mech8B/mech7A/mech7B), palette c91 value-identical to the
 * DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure, quiz item and
 * exercise below is OUR OWN; the keph105 register informed and verified concepts only. */

const c91 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f91 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech9ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech9ATxt = (x: number, y: number, s: string, size = 13, color = c91.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f91}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech9ALine = (x1: number, y1: number, x2: number, y2: number, color = c91.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech9ARect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech9ACirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech9APoly = (pts: [number, number][], fill: string, stroke = '', sw = 1.8): string =>
  `<polygon points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech9ADot = (x: number, y: number, color = c91.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech9AArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c91.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech9AArrow = (x1: number, y1: number, x2: number, y2: number, color = c91.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${x1 === x2 && y1 === y2 ? y2 + 0.01 : y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech9AHatch = (x: number, y: number, w: number, color = c91.mid): string => {
  const out: string[] = [mech9ALine(x, y, x + w, y, color, 2.2)]
  for (let i = 0; i <= w; i += 9) out.push(mech9ALine(x + i, y + 7, x + i - 6, y, color, 1.3))
  return out.join('')
}
const mech9ADim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c91.mid, off = 14): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const vertical = Math.abs(x2 - x1) < Math.abs(y2 - y1)
  const lbl = vertical
    ? mech9ATxt(mx + 9, my + 4, label, 11.5, color, 'start')
    : mech9ATxt(mx, my - off, label, 11.5, color)
  return mech9ALine(x1, y1, x2, y2, color, 1.2) + mech9ADot(x1, y1, color, 2.2) + mech9ADot(x2, y2, color, 2.2) + lbl
}
const mech9ABadge = (x: number, y: number, label: string, fill = c91.green): string => {
  const wpx = Math.max(26, label.length * 7.4 + 14)
  return `<rect x="${x - wpx / 2}" y="${y - 11}" width="${wpx}" height="22" rx="11" fill="${fill}"/>` +
    mech9ATxt(x, y + 4.5, label, 11, c91.white, 'middle', '700')
}
const mech9APill = (x: number, y: number, label: string, fill = c91.panel, ink = c91.tealInk): string => {
  const wpx = label.length * 6.6 + 18
  return `<rect x="${x}" y="${y - 10}" width="${wpx}" height="20" rx="10" fill="${fill}"/>` +
    mech9ATxt(x + wpx / 2, y + 4.5, label, 10.5, ink, 'middle', '600')
}
const mech9APin = (x: number, y: number): string =>
  `<circle cx="${x}" cy="${y}" r="7" fill="${c91.white}" stroke="${c91.ink}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.6" fill="${c91.ink}"/>`
const mech9AZone = (x: number, y: number, w: number, h: number, fill: string, op = 0.35): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" opacity="${op}"/>`

/* ============ figure builders (computed from the pinned bank) ============ */
/* F1 — W1: the angled pull and the s·cos(theta) lever arm. True geometry: the
 * pull runs 35 deg above the floor; the displacement 12 m drawn at 1 m = 16 px
 * (192 px); the work shaded as the projection band F·cos(theta) x s. */
const mech9AF1 = (): string => {
  const b: string[] = []
  b.push(mech9ALine(50, 210, 400, 210, c91.ink, 2.6))
  b.push(mech9AHatch(50, 210, 350))
  const bx = 150, by = 158, bw = 76, bh = 50
  b.push(mech9ARect(bx, by, bw, bh, c91.panel, c91.ink, 2.2))
  b.push(mech9ATxt(bx + bw / 2, by + 30, '30 kg', 12.5))
  const th = (35 * Math.PI) / 180
  const ax = bx + bw / 2, ay = by + bh / 2
  const dx = 110 * Math.cos(th), dy = -110 * Math.sin(th)
  b.push(mech9AArrow(ax, ay, ax + dx, ay + dy, c91.teal, 2.6))
  b.push(mech9ATxt(ax + dx + 10, ay + dy - 4, 'F = 80 N', 12, c91.teal, 'start'))
  b.push(mech9ADim(bx, 250, bx + 192, 250, 's = 12 m', c91.mid, 16))
  const px0 = ax, py0 = 210
  b.push(mech9AZone(px0, py0 - 16, dx, 16, c91.amber, 0.4))
  b.push(mech9ALine(px0 + dx, py0, px0 + dx, py0 - 16, c91.amber, 1.4, '3 3'))
  b.push(mech9ALine(px0, py0 - 16, px0 + dx, py0 - 16, c91.amber, 1.4, '3 3'))
  b.push(mech9ATxt(px0 + dx / 2, py0 - 24, 'F·cosθ = 65.532 N  ×  12 m', 11.5, c91.amber))
  b.push(mech9ABadge(560, 120, 'W = 786.3856 J', c91.teal))
  b.push(mech9ATxt(560, 156, 'the projection does the work', 11.5, c91.mid))
  b.push(mech9ATxt(560, 178, 'N and mg ride perpendicular', 11.5, c91.mid))
  b.push(mech9ATxt(560, 200, 'to the motion: zero work each', 11.5, c91.mid))
  b.push(mech9ATxt(560, 232, 'v = 7.2406 m s⁻¹ from rest', 12.5, c91.tealInk, 'middle', '700'))
  return mech9ASvg(740, 280, 'A thirty kilogram crate pulled twelve metres by an eighty newton force at thirty five degrees; the projection band shows the work of seven hundred eighty six point three eight five six joules', b.join(''))
}
/* F2 — W2: the braking ledger. The K = 240,000 J bar is consumed by the
 * constant brake force; the area under f = 3600 N over s = 66.6667 m IS the
 * ledger: 1 m = 4.5 px of distance (300 px), 1 N = 0.08 px of force height. */
const mech9AF2 = (): string => {
  const b: string[] = []
  const y0 = 230, x0 = 60, sLen = 300
  b.push(mech9ALine(x0, y0, x0 + sLen + 40, y0, c91.ink, 2.4))
  b.push(mech9AHatch(x0, y0, sLen + 40))
  b.push(mech9AZone(x0, y0 - 58, sLen, 58, c91.red, 0.32))
  b.push(mech9ALine(x0, y0 - 58, x0 + sLen, y0 - 58, c91.red, 2.2))
  b.push(mech9ATxt(x0 + sLen / 2, y0 - 72, 'the brake ledger: f = 3600 N constant', 12, c91.red))
  b.push(mech9ATxt(x0 + sLen / 2, y0 - 26, 'area = f · s = 240,000 J', 11.5, c91.ink))
  b.push(mech9ADim(x0, y0 + 18, x0 + sLen, y0 + 18, 's = 66.6667 m', c91.mid, 18))
  const carY = y0 - 96
  b.push(mech9ARect(x0 + 20, carY, 64, 26, c91.panel, c91.ink, 2))
  b.push(mech9ATxt(x0 + 52, carY + 17, '1200 kg', 10.5, c91.ink))
  b.push(mech9AArrow(x0 + 100, carY + 13, x0 + 62, carY + 13, c91.red, 2.2))
  b.push(mech9ATxt(x0 + 106, carY + 17, 'f', 12, c91.red, 'start'))
  b.push(mech9ATxt(x0 + 40, carY - 12, 'v = 20 m s⁻¹', 11.5, c91.tealInk))
  b.push(mech9ABadge(560, 110, 'K = 240,000 J', c91.amber))
  b.push(mech9ATxt(560, 146, 'one scalar row, no force census', 11.5, c91.mid))
  b.push(mech9ATxt(560, 168, 'reverse read: f = 4800 N for s = 50 m', 11.5, c91.mid))
  b.push(mech9ATxt(560, 200, 'the engine asks endpoints only', 11.5, c91.mid))
  return mech9ASvg(740, 290, 'The braking ledger of a twelve hundred kilogram car: the kinetic energy bar of two hundred forty thousand joules consumed by a constant brake force over sixty six point six six six seven metres', b.join(''))
}
/* F3 — W3: the trapezoid F-x curve 90 -> 30 over 15 m, the friction band at
 * 20 N below, areas labelled. Scale: 1 m = 20 px (300 px), 1 N = 1.6 px. */
const mech9AF3 = (): string => {
  const b: string[] = []
  const x0 = 70, y0 = 210, sLen = 300
  const fH = (n: number) => n * 1.6
  b.push(mech9ALine(x0, y0, x0 + sLen + 30, y0, c91.ink, 2.2))
  b.push(mech9ALine(x0, y0 - fH(90) - 14, x0, y0 + 8, c91.ink, 1.6))
  const fx1 = x0, fy1 = y0 - fH(90), fx2 = x0 + sLen, fy2 = y0 - fH(30)
  b.push(mech9APoly([[fx1, y0], [fx1, fy1], [fx2, fy2], [fx2, y0]], '#d97706', c91.amber, 1))
  b.push(mech9AZone(x0, y0 - fH(20), sLen, fH(20), c91.red, 0.3))
  b.push(mech9ALine(x0, y0 - fH(20), x0 + sLen, y0 - fH(20), c91.red, 1.8, '5 4'))
  b.push(mech9ATxt(fx1 + 10, fy1 - 10, '90 N', 11.5, c91.amber, 'start'))
  b.push(mech9ATxt(fx2, fy2 - 10, '30 N', 11.5, c91.amber))
  b.push(mech9ATxt(x0 + sLen / 2, y0 - fH(20) / 2 + 4, 'friction 20 N', 11, c91.red))
  b.push(mech9ADim(x0, y0 + 18, fx2, y0 + 18, '15 m', c91.mid, 16))
  b.push(mech9ATxt(x0 + 10, y0 - fH(60), 'W_applied = 900 J', 12, c91.amber, 'start', '700'))
  b.push(mech9ATxt(x0 + 10, y0 - fH(60) + 20, 'W_friction = −300 J', 12, c91.red, 'start', '700'))
  b.push(mech9ABadge(560, 110, 'ΔK = 600 J', c91.teal))
  b.push(mech9ATxt(560, 146, 'areas ARE the works', 11.5, c91.mid))
  b.push(mech9ATxt(560, 168, 'm = 25 kg from rest', 11.5, c91.mid))
  b.push(mech9ATxt(560, 190, 'v = 6.9282 m s⁻¹', 12.5, c91.tealInk, 'middle', '700'))
  return mech9ASvg(740, 280, 'The trapezoid force distance curve decaying from ninety to thirty newtons over fifteen metres with a twenty newton friction band; the areas give the works', b.join(''))
}
/* F4 — W4: the spring swap. K = 16 J bar sinks as V_e = ½kx² bar rises; the
 * meeting at x = 0.282843 m. Bars drawn at 1 J = 3.4 px. */
const mech9AF4 = (): string => {
  const b: string[] = []
  const gy = 226
  b.push(mech9ALine(60, gy, 400, gy, c91.ink, 2.2))
  const kH = 16 * 3.4
  b.push(mech9ARect(110, gy - kH, 70, kH, c91.amber, c91.amber, 1.4, 4))
  b.push(mech9ATxt(145, gy - kH - 10, 'K = 16 J', 12, c91.amber))
  b.push(mech9ATxt(145, gy + 20, 'arrival', 11, c91.mid))
  b.push(mech9ARect(300, gy - kH / 2, 70, kH / 2, c91.teal, c91.teal, 1.4, 4))
  b.push(mech9ATxt(335, gy - kH / 2 - 10, 'V_e = 16 J', 12, c91.teal))
  b.push(mech9ATxt(335, gy + 20, 'max squeeze', 11, c91.mid))
  b.push(mech9AArrow(200, gy - 46, 284, gy - 46, c91.mid, 2))
  b.push(mech9ATxt(242, gy - 56, 'the swap', 11, c91.mid))
  const wx = 470, wy = 130
  b.push(mech9ALine(wx - 60, wy + 44, wx + 90, wy + 44, c91.ink, 2.4))
  b.push(mech9AHatch(wx - 60, wy + 44, 150))
  let spring = ''
  for (let i = 0; i < 7; i++) spring += `<polyline points="${wx + i * 10},${wy + 44 - (i % 2 === 0 ? 16 : 0)} ${wx + i * 10 + 5},${wy + 44} ${wx + i * 10 + 10},${wy + 44 - (i % 2 === 0 ? 0 : 16)}" fill="none" stroke="${c91.ink}" stroke-width="1.8"/>`
  b.push(spring)
  b.push(mech9ARect(wx - 18, wy + 12, 36, 32, c91.panel, c91.ink, 2))
  b.push(mech9ATxt(wx, wy + 2, '2 kg', 11.5))
  b.push(mech9ADim(wx + 76, wy + 64, wx + 110, wy + 64, 'x', c91.mid, 12))
  b.push(mech9ABadge(620, 110, 'x = 0.282843 m', c91.green))
  b.push(mech9ATxt(620, 146, 'F_spring = 113.1371 N at max', 11.5, c91.mid))
  b.push(mech9ATxt(620, 168, 'the swap is exact when elastic', 11.5, c91.mid))
  return mech9ASvg(740, 280, 'The energy swap of a two kilogram block meeting a four hundred newton per metre spring: the kinetic bar of sixteen joules transfers fully into spring energy at compression zero point two eight two eight four three metres', b.join(''))
}
/* F5 — W5: the flywheel and the couple work M·theta. The wheel drawn true;
 * the swept arc 4 revolutions summarized as the 8pi read; W = 376.991 J. */
const mech9AF5 = (): string => {
  const b: string[] = []
  const cx = 210, cy = 150, R = 92
  b.push(mech9ACirc(cx, cy, R, c91.panel, c91.ink, 2.6))
  b.push(mech9ACirc(cx, cy, 16, c91.white, c91.ink, 2))
  for (let i = 0; i < 4; i++) {
    const a = (i * 90 * Math.PI) / 180
    b.push(mech9ALine(cx + 20 * Math.cos(a), cy - 20 * Math.sin(a), cx + (R - 12) * Math.cos(a), cy - (R - 12) * Math.sin(a), c91.sep, 1.4))
  }
  b.push(mech9AArc(cx, cy, R + 14, (20 * Math.PI) / 180, (70 * Math.PI) / 180, c91.amber, 3))
  const lx = cx + (R + 30) * Math.cos((45 * Math.PI) / 180)
  const ly = cy - (R + 30) * Math.sin((45 * Math.PI) / 180)
  b.push(mech9ATxt(lx + 8, ly + 4, 'M = 15 N·m', 12, c91.amber, 'start'))
  b.push(mech9ATxt(cx, cy + R + 34, '4 revolutions = 8π rad', 12, c91.ink))
  b.push(mech9ABadge(560, 110, 'W = 376.991 J', c91.amber))
  b.push(mech9ATxt(560, 146, 'a couple works through its angle', 11.5, c91.mid))
  b.push(mech9ATxt(560, 168, 'I = 2.4 kg·m², spun from rest', 11.5, c91.mid))
  b.push(mech9ATxt(560, 200, 'ω = 17.7245 rad s⁻¹', 12.5, c91.tealInk, 'middle', '700'))
  b.push(mech9ATxt(560, 222, 'one row retires the spin-up', 11.5, c91.mid))
  return mech9ASvg(740, 290, 'A flywheel of inertia two point four spun from rest by a fifteen newton metre couple through four revolutions; the couple work is three hundred seventy six point nine nine one joules', b.join(''))
}
/* F6 — W6: the rod fall — the promise 8.1 made, kept. Horizontal release
 * about O; at vertical the omega = sqrt(3g/L) = 4.952272 badge; the energy
 * ledger −mgL/2 = 35.316 J. The rod drawn at L = 1.2 m = 150 px. */
const mech9AF6 = (): string => {
  const b: string[] = []
  const ox = 170, oy = 120, L = 150
  b.push(mech9APin(ox, oy))
  b.push(mech9ALine(ox - 26, oy + 12, ox + 26, oy + 12, c91.mid, 2.2))
  b.push(mech9AHatch(ox - 26, oy + 12, 52))
  b.push(mech9ALine(ox, oy, ox + L, oy, c91.ink, 3.4))
  b.push(mech9ADot(ox + L / 2, oy, c91.orange, 4.5))
  b.push(mech9ATxt(ox + L / 2, oy - 14, 'G', 12, c91.orange, 'middle', '700'))
  b.push(mech9AArc(ox, oy, 44, (0 * Math.PI) / 180, (80 * Math.PI) / 180, c91.sep, 1.6, '4 4'))
  b.push(mech9ATxt(ox + 62, oy + 52, 'falls', 11.5, c91.mid, 'start'))
  b.push(mech9ALine(ox, oy, ox, oy + L, c91.ink, 3.4, '6 5'))
  b.push(mech9ADot(ox, oy + L / 2, c91.orange, 4.5))
  b.push(mech9ATxt(ox - 14, oy + L / 2, 'G', 12, c91.orange, 'end', '700'))
  b.push(mech9ADim(ox + 30, oy, ox + 30, oy + L / 2, 'L/2 = 0.6 m', c91.mid, 16))
  b.push(mech9AArrow(ox, oy + L / 2, ox, oy + L / 2 + 40, c91.amber, 2.2))
  b.push(mech9ATxt(ox + 10, oy + L / 2 + 56, 'ω', 12, c91.amber, 'start', '700'))
  b.push(mech9ABadge(560, 110, 'ω = 4.952272 rad s⁻¹', c91.green))
  b.push(mech9ATxt(560, 146, 'the number 8.1 previewed', 11.5, c91.mid))
  b.push(mech9ATxt(560, 168, 'by the acceleration route', 11.5, c91.mid))
  b.push(mech9ATxt(560, 200, '−mgL/2 = −35.316 J → K', 12.5, c91.tealInk, 'middle', '700'))
  b.push(mech9ATxt(560, 222, '26.487 + 8.829 = 35.316 J', 11.5, c91.mid))
  return mech9ASvg(740, 290, 'The rod of length one point two metres released from horizontal about its end pivot falls to vertical with omega four point nine five two two seven two radians per second, the energy route delivering the promised number', b.join(''))
}
/* Solution figures — L3-1 the graphical trapezoid variant, L5-1 the rod swing. */
const mech9ASol1 = (): string => {
  const b: string[] = []
  const x0 = 80, y0 = 200, sLen = 240
  const fH = (n: number) => n * 1.9
  b.push(mech9ALine(x0, y0, x0 + sLen + 26, y0, c91.ink, 2))
  const fx1 = x0, fy1 = y0 - fH(70), fx2 = x0 + sLen, fy2 = y0 - fH(20)
  b.push(mech9APoly([[fx1, y0], [fx1, fy1], [fx2, fy2], [fx2, y0]], '#d97706', c91.amber, 1))
  b.push(mech9AZone(x0, y0 - fH(15), sLen, fH(15), c91.red, 0.3))
  b.push(mech9ALine(x0, y0 - fH(15), x0 + sLen, y0 - fH(15), c91.red, 1.6, '5 4'))
  b.push(mech9ATxt(fx1 + 6, fy1 - 8, '70 N', 11, c91.amber, 'start'))
  b.push(mech9ATxt(fx2, fy2 - 8, '20 N', 11, c91.amber))
  b.push(mech9ATxt(x0 + sLen / 2, y0 - fH(15) / 2 + 4, 'friction 15 N', 10.5, c91.red))
  b.push(mech9ADim(x0, y0 + 16, fx2, y0 + 16, '12 m', c91.mid, 14))
  b.push(mech9ATxt(x0 + 8, y0 - fH(45), '540 J', 11.5, c91.amber, 'start', '700'))
  b.push(mech9ATxt(x0 + 8, y0 - fH(45) + 18, '−180 J', 11.5, c91.red, 'start', '700'))
  b.push(mech9ATxt(x0 + sLen + 60, y0 - fH(40), 'ΔK = 360 J', 12, c91.teal, 'start', '700'))
  b.push(mech9ATxt(x0 + sLen + 60, y0 - fH(40) + 22, 'v = 6.7082 m s⁻¹', 11.5, c91.tealInk, 'start'))
  return mech9ASvg(740, 240, 'The graphical trapezoid ledger for the L1 exercise: seventy to twenty newtons over twelve metres with a fifteen newton friction band', b.join(''))
}
const mech9ASol2 = (): string => {
  const b: string[] = []
  const ox = 140, oy = 116, L = 170
  b.push(mech9APin(ox, oy))
  b.push(mech9AHatch(ox - 26, oy + 12, 52))
  b.push(mech9ALine(ox - 26, oy + 12, ox + 26, oy + 12, c91.mid, 2))
  b.push(mech9ALine(ox, oy, ox + L, oy, c91.ink, 3))
  b.push(mech9ADot(ox + L / 2, oy, c91.orange, 4))
  b.push(mech9ALine(ox, oy, ox, oy + L, c91.ink, 3, '6 5'))
  b.push(mech9ADot(ox, oy + L / 2, c91.orange, 4))
  b.push(mech9AArc(ox, oy, 40, 0, (90 * Math.PI) / 180, c91.sep, 1.5, '4 4'))
  b.push(mech9ATxt(ox + L / 2 + 10, oy - 14, 'horizontal: V = 0 (datum)', 10.5, c91.mid, 'start'))
  b.push(mech9ATxt(ox - 12, oy + L / 2, 'vertical: V = −mgL/2', 10.5, c91.tealInk, 'end'))
  b.push(mech9ABadge(520, 110, 'ω = 4.4294 rad s⁻¹', c91.green))
  b.push(mech9ATxt(520, 146, 'v_G = 3.3221 m s⁻¹', 12, c91.tealInk))
  b.push(mech9ATxt(520, 172, 'K = 36.7875 J = mgL/2', 12, c91.tealInk))
  b.push(mech9ATxt(520, 198, 'm = 5 kg, L = 1.5 m', 11, c91.mid))
  return mech9ASvg(740, 240, 'The rod swing ledger for the L5 exercise: a five kilogram rod of length one point five metres released from horizontal swings to vertical', b.join(''))
}

/* ==================== opening ==================== */
const openingBlocks: Block[] = [
  { kind: 'heading', text: 'The second engine of kinetics' },
  { kind: 'para', text: 'Chapter 8 read kinetics the Newton way: force rows balanced against the response panel, acceleration first, velocity second. That engine answers everything — but it answers by force census, and some questions do not want a census. How far does a car slide before stopping? How fast is a rod swinging at the bottom of its fall? How fast does the flywheel spin after four revolutions of a given couple? Each of these asks for a velocity from a history of push, and the Newton route pays for the answer by integrating accelerations one instant at a time.' },
  { kind: 'para', text: 'The work-energy engine trades that moment-by-moment bookkeeping for one scalar row. Integrate the force along the displacement and you have the work; the work equals the change in kinetic energy; the kinetic energy is a single number per body. No directions to carry, no component rows to write, no reaction forces to retire — because reactions ride perpendicular to their sliding contacts and do no work at all. The engine is coarser than Newton (it forgets time and direction) and precisely because of that coarseness it is faster on the questions it can reach.' },
  { kind: 'callout', tone: 'insight', title: 'What this chapter adds to ch.8', text: 'Chapter 8 built the kinetic diagram — the response panel m·a and I_G·α. This lesson builds the energy engine over the same ground: the same witnesses return (the rod of 8.1 falls again, the flywheel of 8.2 stops again), and the numbers agree. Two engines, one mechanics — and by the end of ch.9 you will know which engine each question honestly deserves.' },
]

/* ==================== section 1 — why a scalar engine ==================== */
const sec1Blocks: Block[] = [
  { kind: 'heading', text: '1. Work as a projection: the constant force' },
  { kind: 'para', text: 'Work is the first scalar in mechanics that carries a force and a displacement together. When a constant force F acts on a body that translates a distance s along a straight line, the work is the component of the force along the motion times the distance travelled: W = F·s·cosθ, with θ the angle between the force and the displacement. The projection is everything. A force sideways to the motion transfers nothing; a force opposed to the motion transfers a negative number — work taken out of the body.' },
  { kind: 'para', text: 'The units are newton-metres, named joules. One joule is one newton pushing through one metre. The sign convention is not a convention at all but the definition speaking: work measures energy transferred BY the agent named. A push doing +800 J adds 800 J to the ledger; friction doing −300 J removes 300 J. The books balance because the same displacement appears in both rows.' },
  { kind: 'example', title: 'W1 — the angled pull, priced end to end', steps: [
    'A 30 kg crate slides 12 m across a frictionless floor while a steady 80 N pull acts 35° above the horizontal. Work of the pull: W = F·s·cosθ = 80 × 12 × cos35° = 786.3856 J.',
    'The zero-work census: the normal force N and the weight mg both ride perpendicular to the horizontal motion — cos90° = 0 — so neither adds nor removes energy. On a frictionless floor the pull is the ONLY working agent.',
    'The whole work lands in kinetic energy: 786.3856 J = ½mv² − 0. Solve the scalar row: v² = 2W/m = 2 × 786.3856 / 30 = 52.4257, so v = 7.2406 m s⁻¹.',
    'Check the shape of the answer: no direction appears anywhere in the work — the crate\'s velocity is asked and answered as a speed, which is exactly the species of question the engine is built for.',
  ], answer: 'W = 786.3856 J; v = 7.2406 m s⁻¹ from rest. (pin-check: pin_check_mech9 91 W1)' },
  { kind: 'figure', caption: 'Figure 1 — W1: the angled pull. Only the projection F·cos35° = 65.532 N works across the 12 m; the shaded band is the 786.3856 J ledger. N and mg ride perpendicular and pay nothing.', svg: mech9AF1() },
  { kind: 'para', text: 'The engine also imposes a discipline Newton never needed: only FORCES ON THE BODY appear in the ledger, and only along the displacement of their own point of application. A person leaning on a wall does no work — the wall\'s force never moves its point of application. A conveyor belt pushing a box DOES work, because the contact point travels with the load. The audit habit this builds — name the agent, name the displacement of its point of application, project, sign — is the same discipline that makes section 6\'s conservation rows trustworthy: a ledger is only as good as its census.' },
  { kind: 'callout', tone: 'warn', title: 'The perpendicular blindness is a feature', text: 'Students read "N does no work" as a failure of the method. It is the method\'s power: every force that rides perpendicular to its contact\'s motion — normals on rigid floors, pin reactions at fixed pivots, the normal of a track on a bead — drops out of the energy ledger automatically. Newton\'s rows must carry those forces; the energy row does not even meet them.' },
]

/* ==================== section 2 — the special works ==================== */
const sec2Blocks: Block[] = [
  { kind: 'heading', text: '2. Three works every engineer owns' },
  { kind: 'para', text: 'Beyond the general F·s·cosθ read, three working patterns recur so often that their results are carried as named equipment. Gravity: a weight mg descending a height h does W = +mgh, and climbing costs −mgh — the path does not matter, only the elevation change, which is the signature of a conservative force. The spring: compressed or stretched x from its free length it stores V_e = ½kx², energy it took from whoever loaded it and will return to whoever releases it. The couple: a torque M turning through an angle θ does W = M·θ — the rotational sibling of force-times-distance, with the angle in radians as the travelled quantity.' },
  { kind: 'para', text: 'The spring\'s ½kx² is not a mnemonic to memorize but an integral to own. The spring force is F = kx, restorative, opposing the displacement x from free length. Loading it from 0 to x collects W = ∫₀ˣ kx dx = ½kx². The half appears because the force GROWS as the spring yields: the first millimetre costs almost nothing, the last costs twice the average. Every area-under-a-curve read carries this shape-honesty; the trapezoid of section 5 is the same lesson in slower motion.' },
  { kind: 'derivation', title: 'The spring energy derived, not recalled', statement: 'A spring of stiffness k N m⁻¹ is loaded slowly from free length to deflection x. What energy is stored?', steps: [
    { label: 'Hooke\'s register', formula: 'F(x) = k x', explanation: 'The restorative force grows linearly with the deflection — the definition of the stiffness k.' },
    { label: 'Work as the integral', formula: 'W = \\int_0^x F(x^{\\prime})\\, dx^{\\prime} = \\int_0^x k x^{\\prime}\\, dx^{\\prime}', explanation: 'Each increment of deflection dx′ is pushed against the force already present at that deflection.' },
    { label: 'Evaluate', formula: 'W = \\tfrac{1}{2} k x^2', explanation: 'The half is the area of the growing triangle under the F-x line — the shape-honesty of a linear spring.' },
    { label: 'The release promise', formula: 'V_e = \\tfrac{1}{2} k x^2', explanation: 'Store it loading, return it releasing: the spring is the ledger\'s honest broker, provided the steel stays elastic.' },
  ], result: 'V_e = ½kx² — the spring\'s stored energy, priced from the integral.' },
  { kind: 'example', title: 'W5 — the flywheel spun by a couple', steps: [
    'A flywheel of I = 2.4 kg·m² starts from rest. A couple M = 15 N·m drives it through 4 revolutions. The angle: θ = 4 × 2π = 8π rad.',
    'Work of the couple: W = M·θ = 15 × 8π = 376.991 J. The couple\'s work needs no force census — only the torque and the swept angle.',
    'All of it becomes spin kinetic energy: 376.991 J = ½Iω². Solve: ω² = 2W/I = 314.159, ω = 17.7245 rad s⁻¹.',
    'Note what the engine refused to price: the time taken and the angular acceleration history. The couple could have ramped, pulsed or paused — the swept angle is all the energy row ever asks.',
  ], answer: 'W = 376.991 J; ω = 17.7245 rad s⁻¹. (pin-check: pin_check_mech9 91 W5)' },
  { kind: 'figure', caption: 'Figure 2 — W5: the flywheel ledger. The couple M = 15 N·m works through 8π rad; one scalar row hands ω = 17.7245 rad s⁻¹ with no acceleration census.', svg: mech9AF5() },
  { kind: 'callout', tone: 'exam', title: 'The GATE register\'s three named works', text: 'Exam papers price exactly these three faster than any other energy item: gravity (mgh, sign by direction), spring (½kx², always positive in storage), couple (Mθ, θ in RADIANS — the classic lost mark is degrees). Say each aloud with its sign rule before the exam, not during it.' },
]

/* ==================== section 3 — the kinetic census ==================== */
const sec3Blocks: Block[] = [
  { kind: 'heading', text: '3. Kinetic energy: three bodies, one census' },
  { kind: 'para', text: 'The engine\'s left side is a census of motion-energy species, and the rigid body owns two. A particle of mass m moving at speed v carries K = ½mv². A rigid body spinning at ω about a fixed axis through its mass centre with inertia I_G carries K = ½I_Gω². A rigid body in GENERAL PLANE MOTION carries both at once: K = ½mv_G² + ½I_Gω², translation of the mass centre plus rotation about it — the kinetic sibling of the two-panel method chapter 8 drew for forces.' },
  { kind: 'para', text: 'Rolling without slipping folds the two terms into one useful form. The contact condition v_G = ωR locks the spin to the translation, so K = ½mv² + ½I(v/R)² = ½mv²(1 + I/(mR²)). The bracket is the geometry tax: a solid cylinder (I = ½mR²) pays ½mv² × 1.5 — a third of its energy rides in the spin. A thin hoop (I = mR²) pays double. The lever is pure geometry: same mass, same speed, different energy bill.' },
  { kind: 'table', caption: 'The kinetic census and the rolling tax', head: ['body and motion', 'kinetic energy', 'rolling bracket 1 + I/(mR²)'], rows: [
    ['particle, translating', 'K = ½mv²', '— (no spin)'],
    ['rigid body, pure rotation about G', 'K = ½I_Gω²', '— (no translation)'],
    ['solid cylinder, rolling', 'K = ½mv²(1 + ½) = ¾mv²', '1.5 — the spin carries one third'],
    ['thin hoop, rolling', 'K = ½mv²(1 + 1) = mv²', '2.0 — the spin carries one half'],
    ['solid sphere, rolling', 'K = ½mv²(1 + 2/5) = 0.7mv²', '1.4 — the spin carries two sevenths'],
  ] },
  { kind: 'para', text: 'One more entry earns its place in the census: the rotating body\'s K = ½Iω² form is the parallel-axis theorem\'s energy shadow. A rod spinning about its END carries K = ½(mL²/3)ω², which decomposes — by the algebra of section 6\'s W6 audit — into ½mv_G² + ½I_Gω² with v_G = (L/2)ω. The split is not an extra bookkeeping burden but a teaching instrument: it shows WHICH share of the energy rides with the mass centre and which with the spin about it, and it makes the rolling bracket of the next example feel inevitable rather than memorized.' },
  { kind: 'example', title: 'The rolling descent priced honestly', steps: [
    'A solid cylinder (m = 18 kg, R = 0.25 m) rolls without slipping down a 2.4 m drop from rest. The engine\'s row: mgh = ½mv²(1 + I/(mR²)) with I = ½mR², so the bracket is 1.5.',
    'v² = 2gh/1.5 = 2 × 9.81 × 2.4 / 1.5 = 31.392, v = 5.6029 m s⁻¹; the spin follows from the no-slip bond: ω = v/R = 22.411 rad s⁻¹.',
    'The split, priced: translation ½mv² = 282.528 J, rotation ½Iω² = 141.264 J. Total 423.792 J — and mgh = 18 × 9.81 × 2.4 = 423.792 J. The ledger closes to the joule.',
    'A frictionless BLOCK of the same mass on the same drop would arrive at √(2gh) = 6.8621 m s⁻¹ — faster, because it pays no geometry tax. The cylinder\'s deficit is exactly the spin\'s share.',
  ], answer: 'v = 5.6029 m s⁻¹; the split 282.528 + 141.264 = 423.792 J = mgh. (pin-check: pin_check_mech9 91ex L4q2)' },
  { kind: 'callout', tone: 'insight', title: 'Why the no-slip bond makes friction free', text: 'On a ROLLING body the contact point is instantaneously at rest, so the static friction there does NO work — the geometry tax is paid by internal energy redistribution, not by friction losses. That is why the ledger closes exactly on mgh. When the body SLIPS, kinetic friction returns to the ledger with negative sign and the split is no longer clean — ch.8\'s sliding rows take over.' },
]

/* ==================== section 4 — the WE theorem ==================== */
const sec4Blocks: Block[] = [
  { kind: 'heading', text: '4. The work-energy theorem, derived and read' },
  { kind: 'para', text: 'The engine\'s central row is a theorem, not a definition: the net work of all forces on a body equals the change of its kinetic energy. Newton\'s second law prices it in one line for a particle moving along its path. Take dK/dt with K = ½mv²: the chain rule gives dK/dt = mv·dv/dt = F·v (the second law projected on the motion). Each instant\'s transfer is dK = F·ds; integrate along the path and K_f − K_i = W_net. The theorem is Newton, integrated — an integral law that forgot the instants and kept the endpoints.' },
  { kind: 'derivation', title: 'The WE theorem as the integral of N2', statement: 'For a particle under net force F moving from state 1 to state 2 along its path, price K₂ − K₁.', steps: [
    { label: 'Differentiate the energy', formula: '\\frac{dK}{dt} = \\frac{d}{dt}\\left(\\tfrac{1}{2}mv^2\\right) = m v \\frac{dv}{dt}', explanation: 'The chain rule turns the speed\'s derivative into the acceleration along the path.' },
    { label: 'Project N2 on the motion', formula: 'm\\frac{dv}{dt} = F \\Rightarrow \\frac{dK}{dt} = F v', explanation: 'Only the component of F along the velocity survives the projection — sideways forces transfer nothing per instant.' },
    { label: 'Integrate over the path', formula: 'K_2 - K_1 = \\int_{1}^{2} F\\, ds = W_{\\text{net}}', explanation: 'v = ds/dt folds time into distance: the endpoint row the engine reads.' },
    { label: 'What was paid for it', formula: '\\text{no } t, \\text{ no directions}', explanation: 'The theorem is scalar and timeless: it cannot find when, or which way — only how fast at the endpoints.' },
  ], result: 'K₂ − K₁ = W_net — the work-energy theorem, Newton integrated.' },
  { kind: 'example', title: 'W2 — the braking ledger', steps: [
    'A 1200 kg car runs at 20 m s⁻¹ (72 km/h) and brakes with a constant 3600 N. Kinetic energy banked: K = ½ × 1200 × 20² = 240,000 J.',
    'The brake is the only working force (level road: N and mg ride perpendicular). The stop distance: K = f·s → s = 240,000 / 3600 = 66.6667 m.',
    'The reverse read is the same row read backwards: to stop in s = 50 m the ledger demands f = 240,000 / 50 = 4800 N. One row serves both questions.',
    'What the engine did NOT price: the stopping TIME (the deceleration history is needed for that — Newton\'s rows, or the impulse engine of section 9.2). Direction, time, forces between the endpoints — all outside the energy row\'s sight.',
  ], answer: 's = 66.6667 m; reverse read f = 4800 N. (pin-check: pin_check_mech9 91 W2)' },
  { kind: 'para', text: 'The reverse read deserves its own discipline. The braking row K = f·s is one equation in several unknowns, and each unknown the problem hides becomes a different question served by the SAME row: hide s and you are asked the stop distance; hide f and you are asked the grip the ledger demands; hide v₁ and you are asked the entry speed. Practising the reverse reads on one witness is cheaper than meeting five fresh problems — and it trains the eye for the exam\'s favourite trick, the problem that hands you the distance and asks for the force as if it were a new method.' },
  { kind: 'figure', caption: 'Figure 3 — W2: the braking ledger. The area under the constant brake force over the stop distance IS the kinetic energy bar of 240,000 J; the reverse read f = 4800 N rides the same row.', svg: mech9AF2() },
  { kind: 'callout', tone: 'warn', title: 'Net work means NET', text: 'The row reads W_NET — the algebraic sum of every working force. Students add only the push and forget friction\'s negative entry; the ledger then lies by the friction\'s worth. On any rough surface, friction\'s −μN·s row is mandatory. The zero entries (N, mg on horizontal motion, pin reactions) are optional in the writing and mandatory in the audit.' },
]

/* ==================== section 5 — variable forces as areas ==================== */
const sec5Blocks: Block[] = [
  { kind: 'heading', text: '5. Variable forces: the area is the answer' },
  { kind: 'para', text: 'The moment the force is not constant, the integral stops being a multiplication and becomes an area. Plot force against displacement; the area under the curve between the endpoints IS the work — positive where the force rides with the motion, negative where it opposes. The tired-woman register of the reference shelf prices this honestly: a push that fades from 90 N to 30 N over 15 m works less than a constant 60 N over the same stretch would suggest by nothing — the trapezoid area IS the average-force times the distance, and the average of a LINEAR fade is the midpoint value.' },
  { kind: 'example', title: 'W3 — the fading push against standing friction', steps: [
    'A 25 kg cart starts from rest. The applied force fades linearly from 90 N to 30 N across 15 m while friction holds a constant 20 N.',
    'Work of the push (trapezoid): W_ap = ½(90 + 30) × 15 = 900 J. Work of friction (rectangle): W_fr = −20 × 15 = −300 J.',
    'Net ledger: ΔK = 900 − 300 = 600 J. From rest, ½mv² = 600 → v² = 48 → v = 6.9282 m s⁻¹.',
    'The audit ritual: name every working agent (push, friction — N and mg perpendicular again), sign each work, sum, then read the speed. The F-x sketch is not decoration; it is the proof that no area was missed.',
  ], answer: 'ΔK = 600 J; v = 6.9282 m s⁻¹. (pin-check: pin_check_mech9 91 W3)' },
  { kind: 'figure', caption: 'Figure 4 — W3: the fading push as an area. The amber trapezoid (900 J) less the red friction band (−300 J) leaves ΔK = 600 J; from rest the cart reaches 6.9282 m s⁻¹.', svg: mech9AF3() },
  { kind: 'para', text: 'Variable forces are also where the energy engine shows its deepest advantage over the force census. Newton\'s second law with a position-dependent force gives m·dv/dt = F(x) — a differential equation in time that resists casual reading. The energy row with the same force gives ½mv² = ∫F(x)dx — an area, often geometric, always elementary. When the force history is a shape on a graph, the energy engine reads it directly; the acceleration route would need the whole time-solve to reach the same speed.' },
  { kind: 'para', text: 'The average-force read keeps the areas honest. A linear fade\'s average is its midpoint value — 60 N here — so the trapezoid\'s area is the average times the distance: 60 × 15 = 900 J, the same number the ½(F₁ + F₂)·s formula gives. For a NON-linear fade (the reference register\'s curves, or a spring\'s growing force) the average is NOT the midpoint, and the integral or the area count becomes mandatory. The discipline: never quote an average force without its pedigree — midpoint-of-linear, or computed-from-the-area — and never average an average across different displacements.' },
  { kind: 'callout', tone: 'exam', title: 'The two-variety exam questions', text: 'Variable-force items come in two shapes and both are area reads: the given CURVE (read or compute the area — trapezoids, rectangles, triangles) and the given FORMULA (integrate F(x)dx between the endpoints). In both, draw the F-x sketch first; the sketch catches sign slips better than any algebra check.' },
]

/* ==================== section 6 — conservation and the census ==================== */
const sec6Blocks: Block[] = [
  { kind: 'heading', text: '6. Conservation, the rod\'s kept promise, and the census' },
  { kind: 'para', text: 'When every working force is CONSERVATIVE — gravity, springs, the ideal track normal — the work it does can be booked as a loss of potential energy, and the ledger closes into the conservation form: K₁ + V₁ = K₂ + V₂. Gravity books V_g = mgh (height above any datum you choose); the spring books V_e = ½kx² (measured from free length). A force whose work depends on the PATH taken (friction, drag, any push with a motor behind it) is non-conservative: it keeps its work on the work side of the row and the conservation form is off the table.' },
  { kind: 'example', title: 'W4 — the spring swap', steps: [
    'A 2 kg block slides at 4 m s⁻¹ into a light spring of k = 400 N m⁻¹. Kinetic energy banked: K = ½ × 2 × 16 = 16 J.',
    'At maximum compression the block stops for an instant: all 16 J sit in the spring. ½kx² = 16 → x² = 32/400 = 0.08 → x = 0.282843 m.',
    'The spring force at that instant: F = kx = 400 × 0.282843 = 113.1371 N — the ledger prices the peak load the mount must carry, which the speed alone never states.',
    'If the steel is elastic, the spring returns every joule: the block leaves at 4 m s⁻¹ again. The swap is exact — V_e in, V_e out — and the row proves it in one line each way.',
  ], answer: 'x = 0.282843 m; F at max = 113.1371 N. (pin-check: pin_check_mech9 91 W4)' },
  { kind: 'figure', caption: 'Figure 5 — W4: the energy swap. The 16 J kinetic bar sinks into the spring\'s V_e bar; the meeting pins x = 0.282843 m and the mount\'s peak load 113.1371 N.', svg: mech9AF4() },
  { kind: 'example', title: 'W6 — the rod\'s promise, kept', steps: [
    'Chapter 8 (seat 8.1, witness W4) released a 6 kg rod of L = 1.2 m from horizontal about its end pivot and PREVIEWED the vertical angular speed with the acceleration route: ω = √(3g/L), the comment "energy preview" in the margin. Here the promise is kept by the energy engine itself.',
    'The datum at the pivot level: horizontal release books V₁ = 0 with the mass centre at pivot height; at vertical the mass centre has descended L/2 = 0.6 m. Ledger: V₂ = −mgL/2 = −6 × 9.81 × 0.6 = −35.316 J.',
    'The pin at O does no work (fixed pivot, no displacement). K₂ = +35.316 J = ½I_Oω² with I_O = mL²/3 = 2.88 kg·m². Solve: ω = √(2 × 35.316/2.88) = √24.525 = 4.952272 rad s⁻¹.',
    'The parallel-axis audit: ½mv_G² + ½I_Gω² = ½ × 6 × 2.9714² + ½ × 0.72 × 24.525 = 26.487 + 8.829 = 35.316 J. Two engines, one number — the promise kept to the last decimal.',
  ], answer: 'ω = 4.952272 rad s⁻¹; K = 35.316 J. (pin-check: pin_check_mech9 91 W6)' },
  { kind: 'figure', caption: 'Figure 6 — W6: the rod\'s kept promise. Released from horizontal about O, the rod reaches vertical at ω = 4.952272 rad s⁻¹ — the exact number ch.8\'s acceleration route previewed.', svg: mech9AF6() },
  { kind: 'para', text: 'The formulation census closes the chapter\'s first half. The energy engine is the honest tool when the question asks a SPEED from a POSITION history (how fast at the bottom, how far to stop, how high does it rise); when reactions ride perpendicular and the ledger wants them ignored; when the force is a given shape on a graph. It is the WRONG tool when time is the unknown (call the impulse engine of 9.2), when a direction or an acceleration is wanted (Newton\'s rows), or when two unknowns of different species share one equation and no second row exists. The crest question shows the census in action: at the top of a hill of radius R, N = 0 demands v² = gR — a Newton row — while the height that delivers that speed is pure energy: from rest, mgh = mg(2R) + ½mv², h = 1.5R. Two engines, one answer, each row doing what only it can.' },
  { kind: 'para', text: 'A final discipline: the datum is FREE, and the freedom is a tool. Heights measured from the mass centre\'s LOWEST point, from the pivot, or from the desk — all give the same ΔV between two states, because only differences enter the row. The craft is choosing the datum that makes ONE of the states read zero, because every zero is a term the algebra never has to carry. The W6 audit chose pivot level; the crest monster chose the crest; the exercises below expect you to make the choice deliberately and say so.' },
  { kind: 'callout', tone: 'theorem', title: 'The formulation census, stated', text: 'Speed-vs-position: energy. Time-vs-force-history: impulse. Direction, acceleration, individual forces: Newton. No single engine owns mechanics; the craft is matching the question\'s species to the engine\'s sight. The exercises below are built to make the match reflexive.' },
]

/* ==================== terms + formulas ==================== */
const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'work', def: 'The scalar W = ∫F·ds — energy transferred by a force along a displacement; positive with the motion, negative against.' },
    { term: 'joule', def: 'One newton-metre: the work of one newton pushing through one metre.' },
    { term: 'kinetic energy', def: 'The energy of motion: K = ½mv² for a particle, ½I_Gω² for pure spin, their sum for general plane motion.' },
    { term: 'potential energy', def: 'Booked energy of position or configuration: V_g = mgh for gravity, V_e = ½kx² for a spring.' },
    { term: 'conservative force', def: 'A force whose work depends only on the endpoints (gravity, ideal spring); it can be booked as a potential-energy change.' },
    { term: 'non-conservative force', def: 'A force whose work depends on the path (friction, drag, motor pushes); it stays on the work side of the ledger.' },
    { term: 'work-energy theorem', def: 'K₂ − K₁ = W_net: Newton\'s second law integrated along the path — the endpoints kept, the instants forgotten.' },
    { term: 'work of a couple', def: 'W = M·θ for a torque turning through θ radians — the rotational sibling of force-times-distance.' },
    { term: 'rolling energy split', def: 'For no-slip rolling, K = ½mv²(1 + I/(mR²)); the bracket prices the spin\'s share of the motion.' },
    { term: 'formulation census', def: 'The craft rule: match the question\'s species (speed/position, time/history, direction) to the engine whose sight covers it.' },
  ] },
]
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'Work of a constant force', latex: 'W = F\\, s \\cos\\theta', note: 'θ between force and displacement; the projection does the work.' },
  { kind: 'formula', name: 'Gravity\'s work', latex: 'W_g = m g h', note: 'Sign by direction of the drop; path-independent.' },
  { kind: 'formula', name: 'Spring energy', latex: 'V_e = \\tfrac{1}{2} k x^2', note: 'Stored loading, returned releasing; x from free length.' },
  { kind: 'formula', name: 'Work of a couple', latex: 'W = M \\theta', note: 'θ in radians — the classic lost mark is degrees.' },
  { kind: 'formula', name: 'Kinetic energy census', latex: 'K = \\tfrac{1}{2} m v_G^2 + \\tfrac{1}{2} I_G \\omega^2', note: 'Translation of G plus rotation about G.' },
  { kind: 'formula', name: 'Rolling kinetic energy', latex: 'K = \\tfrac{1}{2} m v^2 \\left(1 + \\frac{I}{m R^2}\\right)', note: 'The geometry tax: 1.5 cylinder, 2 hoop, 1.4 sphere.' },
  { kind: 'formula', name: 'Work-energy theorem', latex: 'K_2 - K_1 = W_{\\text{net}}', note: 'Net work of ALL working forces, signs included.' },
  { kind: 'formula', name: 'Conservation row', latex: 'K_1 + V_1 = K_2 + V_2', note: 'Only when every working force is conservative.' },
]

/* ==================== quiz ==================== */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Check yourself — 9.1', items: [
    {
      q: 'A crate slides horizontally while three forces act: the pull P at 35° above the floor, the normal N, and the weight mg. Which forces carry entries in the energy ledger?',
      options: [
        'Only P — N and mg ride perpendicular to the horizontal motion and do zero work',
        'All three, because all three are forces acting on the crate',
        'P and mg only, because weight always does work on a moving body',
        'P and N only, because the normal force is a contact force',
        'None — work needs a vertical displacement',
      ],
      answer: 0,
      explain: 'Work is the projection of force on the displacement. N and mg both stand at 90° to the horizontal motion, cos90° = 0: neither adds nor removes a joule. Only the pull\'s horizontal projection works.',
    },
    {
      q: 'A couple of 15 N·m drives a flywheel through exactly one quarter of a revolution. The work done reads:',
      options: [
        '15 × 0.25 = 3.75 J',
        '15 × (π/2) = 23.56 J — the angle must be in radians',
        '15 × 45 = 675 J — degrees are the natural angle unit',
        '15 × π = 47.12 J — a quarter turn is half of π radians',
        'Zero, because a couple has no resultant force',
      ],
      answer: 0,
      explain: 'W = M·θ with θ in radians. A quarter revolution is 2π/4 = π/2 rad, so W = 15 × π/2 ≈ 23.56 J. The couple\'s zero resultant is irrelevant — a couple works through its angle.',
    },
    {
      q: 'A solid cylinder and a thin hoop of equal mass roll without slipping at the same speed. Their kinetic energies compare as:',
      options: [
        'Equal, because kinetic energy only depends on mass and speed',
        'The cylinder\'s is larger, since a cylinder is heavier per volume',
        'The hoop\'s is larger: its bracket (1 + I/mR²) = 2 against the cylinder\'s 1.5',
        'The cylinder\'s is larger, because it spins faster at the same speed',
        'The comparison depends on the radius in both cases',
      ],
      answer: 4,
      explain: 'K = ½mv²(1 + I/mR²): the hoop (I = mR²) carries bracket 2.0, the cylinder (I = ½mR²) 1.5. Same m and v, so the hoop bills 4/3 of the cylinder\'s energy. The radius cancels — it is pure geometry of mass distribution.',
    },
    {
      q: 'The work-energy theorem K₂ − K₁ = W_net is the integral of Newton\'s second law. What did the integration pay away?',
      options: [
        'Nothing — the theorem is strictly stronger than Newton\'s laws',
        'The mass, which is why energy methods fail on heavy bodies',
        'The instantaneous history: time, directions and the forces between the endpoints',
        'Only the sign convention of work',
        'The distinction between conservative and non-conservative forces',
      ],
      answer: 3,
      explain: 'Integrating dK = F·ds over the path keeps the endpoints and discards the instants: the row is scalar and timeless. It cannot find stopping times, accelerations, or the direction of the velocity — those need Newton\'s rows or the impulse engine.',
    },
    {
      q: 'A block slides into a spring on a rough floor: friction is NOT negligible. Which row prices the maximum compression honestly?',
      options: [
        '½mv² = ½kx², because friction acts perpendicular to the motion',
        '½kx² = μmg·s, the spring energy equals the friction work',
        '½mv² = ½kx² + μmg·s, the kinetic energy split between the spring and friction\'s negative entry over the path',
        'mv = kx, matching momentum to spring stiffness',
        '½mv² + μmg·s = ½kx², adding friction\'s work to the incoming energy',
      ],
      answer: 2,
      explain: 'Friction is non-conservative: its −μmg·s stays on the work side. The honest row is ½mv² − μmg·s = ½kx² (spring energy = kinetic minus friction\'s taking). Adding friction on the left hands the spring MORE energy than arrived.',
    },
  ] },
]

/* ==================== exercises ==================== */
const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Practice — 9.1 (L1 recall · L2 read · L3 build · L4 connect · L5 price · L6 stretch)', sets: [
    { level: 'L1', questions: [
      { q: 'A 45 kg crate slides 8 m across a frictionless level floor while a steady 120 N rope pulls 40° above the horizontal. Find the rope\'s work.',
        solution: ['Split: on a frictionless floor only the rope works — N and mg ride perpendicular to the motion and carry zero entries.',
          'Take the projection: F cos40° = 120 × 0.766044 = 91.9253 N along the motion.',
          'So: W = 91.9253 × 8 = 735.403 J.',
          'Check: the unprojected force would bill 960 J — the 40° tilt keeps the ledger honest, not generous.',
          'Hence: W = 735.403 J.'],
        answer: 'W = 735.403 J (pin-check: pin_check_mech9 91ex L1q1)' },
      { q: 'A 600 kg elevator car rises 9 m at constant speed. Find the cable\'s work and the NET work over the trip.',
        solution: ['Split: the cable pulls up, gravity pulls down, the guide rails ride perpendicular — two working agents.',
          'Take the cable row: W_T = +mgh = 600 × 9.81 × 9 = 52,974 J (the pull rides with the rise).',
          'So: W_g = −mgh = −52,974 J (the weight opposes it).',
          'Check the net against the theorem: constant speed → ΔK = 0 → W_net must read zero, and 52,974 − 52,974 = 0 ✓.',
          'Hence: W_T = 52,974 J; W_net = 0 J — the cable\'s entry is spent entirely against gravity.'],
        answer: 'W_T = 52,974 J; W_net = 0 J (pin-check: pin_check_mech9 91ex L1q2)' },
      { q: 'A 25 kg box slides 4.5 m down a smooth ramp. Find gravity\'s work and the speed gained from rest.',
        solution: ['Split: gravity is the only working force (the normal rides perpendicular; frictionless).',
          'Take the drop, not the slope angle — gravity books mgh regardless of path: W_g = +25 × 9.81 × 4.5 = 1103.625 J.',
          'So: the theorem reads ½mv² = 1103.625 → v² = 88.29.',
          'Check: v = √88.29 = 9.3963 m s⁻¹, and ½ × 25 × 88.29 = 1103.625 J ✓.',
          'Hence: W_g = +1103.625 J; v = 9.3963 m s⁻¹ from rest.'],
        answer: 'W_g = +1103.625 J; v = 9.3963 m s⁻¹ (pin-check: pin_check_mech9 91ex L1q3)' },
    ] },
    { level: 'L2', questions: [
      { q: 'A 1500 kg car runs at 90 km/h on a level road and brakes with a constant 5000 N. Find the stopping distance.',
        solution: ['Split: convert first — 90 km/h ÷ 3.6 = 25 m s⁻¹; on a level road only the brake works.',
          'Take the bank: K = ½ × 1500 × 25² = 468,750 J.',
          'So: the ledger row K = f·s hands s = 468,750 / 5000.',
          'Check: s = 93.75 m, and f·s = 5000 × 93.75 = 468,750 J ✓.',
          'Hence: s = 93.75 m — heavier and faster than the W2 car, a proportionally longer ledger.'],
        answer: 's = 93.75 m (pin-check: pin_check_mech9 91ex L2q1)' },
      { q: 'An 18 kg crate starts from rest and the net work done on it is 810 J. Find its speed.',
        solution: ['Split: from rest the row is ½mv² = W_net with no initial bank.',
          'Take: v² = 2 × 810 / 18 = 90.',
          'So: v = 9.4868 m s⁻¹.',
          'Check: ½ × 18 × 90 = 810 J ✓.',
          'Hence: v = 9.4868 m s⁻¹.'],
        answer: 'v = 9.4868 m s⁻¹ (pin-check: pin_check_mech9 91ex L2q2)' },
      { q: 'A 20 kg sled runs at 2 m s⁻¹; a 140 N push drives it 10 m while friction takes a constant 45 N. Find the final speed.',
        solution: ['Split: two working forces, signs named — push with the motion, friction against.',
          'Take the works: W_push = 140 × 10 = +1400 J; W_fr = −45 × 10 = −450 J.',
          'So: ΔK = 950 J, banked on K₁ = ½ × 20 × 2² = 40 J.',
          'Check: K₂ = 990 J = ½ × 20 × v² → v² = 99 → v = 9.9499 m s⁻¹, and ½ × 20 × 99 = 990 ✓.',
          'Hence: v = 9.9499 m s⁻¹.'],
        answer: 'v = 9.9499 m s⁻¹ (pin-check: pin_check_mech9 91ex L2q3)' },
    ] },
    { level: 'L3', questions: [
      { q: 'A push fades linearly from 70 N to 20 N across 12 m while friction holds 15 N; the 16 kg cart starts from rest. Find the final speed.',
        solution: ['Split: sketch F-x first — the applied line falls 70 → 20, friction is the flat 15 N band.',
          'Take the areas: W_ap = ½(70 + 20) × 12 = 540 J (the trapezoid); W_fr = −15 × 12 = −180 J (the rectangle).',
          'So: ΔK = 540 − 180 = 360 J.',
          'Check: from rest, v = √(2 × 360 / 16) = √45 = 6.7082 m s⁻¹; ½ × 16 × 45 = 360 ✓.',
          'Hence: v = 6.7082 m s⁻¹ — the areas ARE the works.'],
        answer: 'v = 6.7082 m s⁻¹ (pin-check: pin_check_mech9 91ex L3q1)',
        figures: [{ caption: 'The graphical ledger for L3-1: the amber trapezoid (540 J) less the red friction band (−180 J) leaves ΔK = 360 J.', svg: mech9ASol1() }] },
      { q: 'A spring of k = 300 N m⁻¹ is compressed 0.25 m and launches a 0.3 kg ball horizontally (frictionless). Find the launch speed.',
        solution: ['Split: the storage is ½kx²; the launch is the swap of Figure 5.',
          'Take: V_e = ½ × 300 × 0.25² = 9.375 J.',
          'So: ½mv² = 9.375 → v² = 2 × 9.375 / 0.3 = 62.5.',
          'Check: v = 7.9057 m s⁻¹, and ½ × 0.3 × 62.5 = 9.375 J ✓.',
          'Hence: v = 7.9057 m s⁻¹.'],
        answer: 'v = 7.9057 m s⁻¹ (pin-check: pin_check_mech9 91ex L3q2)' },
    ] },
    { level: 'L4', questions: [
      { q: 'A flywheel of I = 3.2 kg·m² starts from rest under a 20 N·m couple that drives it through 3 revolutions. Find the work done and the final angular speed.',
        solution: ['Split: the couple\'s work needs the angle in RADIANS — θ = 3 × 2π = 18.8496 rad.',
          'Take: W = M·θ = 20 × 18.8496 = 376.991 J.',
          'So: ½Iω² = W → ω² = 2 × 376.991 / 3.2 = 235.619.',
          'Check: ω = 15.3499 rad s⁻¹, and ½ × 3.2 × 235.619 = 376.991 ✓.',
          'Hence: W = 376.991 J; ω = 15.3499 rad s⁻¹.'],
        answer: 'W = 376.991 J; ω = 15.3499 rad s⁻¹ (pin-check: pin_check_mech9 91ex L4q1)' },
      { q: 'A solid cylinder (m = 18 kg, R = 0.25 m) rolls without slipping from rest down a 2.4 m drop. Find its speed at the bottom and the translation/rotation split.',
        solution: ['Split: the rolling row carries the geometry tax — I/mR² = ½ for a solid cylinder, bracket 1.5.',
          'Take: mgh = ½mv²(1.5) → v² = 2 × 9.81 × 2.4 / 1.5 = 31.392 → v = 5.6029 m s⁻¹.',
          'So: the no-slip bond ω = v/R = 22.411 rad s⁻¹.',
          'Check the split: ½mv² = 282.528 J; ½Iω² with I = 0.5625 kg·m² gives 141.264 J; the sum 423.792 J equals mgh = 18 × 9.81 × 2.4 to the joule ✓.',
          'Hence: v = 5.6029 m s⁻¹; the split 282.528 + 141.264 = 423.792 J — one third of the ledger rides in the spin.'],
        answer: 'v = 5.6029 m s⁻¹; 282.528 + 141.264 = 423.792 J (pin-check: pin_check_mech9 91ex L4q2)' },
    ] },
    { level: 'L5', questions: [
      { q: 'A 5 kg rod of length 1.5 m is released from horizontal about its end pivot O. Find the angular speed at the vertical instant and the kinetic energy.',
        solution: ['Split: datum at pivot level — horizontal release books V₁ = 0; vertical books V₂ = −mg(L/2).',
          'Take: K₂ = mgL/2 = 5 × 9.81 × 0.75 = 36.7875 J (the pin at O does no work).',
          'So: I_O = mL²/3 = 3.75 kg·m² and ½I_Oω² = 36.7875 → ω² = 19.62.',
          'Check: ω = 4.4294 rad s⁻¹ = √(3g/L) — the law the W6 witness verified at L = 1.2 ✓.',
          'Hence: ω = 4.4294 rad s⁻¹; K = 36.7875 J; the mass centre rides at v_G = 0.75 × 4.4294 = 3.3221 m s⁻¹.'],
        answer: 'ω = 4.4294 rad s⁻¹; K = 36.7875 J (pin-check: pin_check_mech9 91ex L5q1)',
        figures: [{ caption: 'The rod swing ledger for L5-1: horizontal release to vertical, the pin\'s zero-work riding the whole story.', svg: mech9ASol2() }] },
      { q: 'A 0.8 kg pendulum bob on a 1.1 m string is released from 35° from vertical. Find its speed at the lowest point.',
        solution: ['Split: the tension rides perpendicular to the arc — it never enters the ledger.',
          'Take the drop: h = L(1 − cos35°) = 1.1 × 0.180846 = 0.19893 m.',
          'So: mgh = ½mv² → v² = 2 × 9.81 × 0.19893 = 3.90235.',
          'Check: v = 1.9756 m s⁻¹, and the mass cancels — a 5 kg bob would arrive at the same speed ✓.',
          'Hence: v = 1.9756 m s⁻¹.'],
        answer: 'v = 1.9756 m s⁻¹ (pin-check: pin_check_mech9 91ex L5q2)' },
    ] },
    { level: 'L6', questions: [
      { q: 'A bead slides from rest down a smooth track into a vertical loop of radius 2.2 m. Find the release height above the crest that loses contact exactly at the crest, and the crest speed.',
        solution: ['Split: two engines, one question — the crest condition is Newton\'s, the height is energy\'s.',
          'Take the crest census: at the top, mg + N = mv²/R downward; N = 0 demands v² = gR.',
          'So: v_top = √(9.81 × 2.2) = 4.6456 m s⁻¹.',
          'Check the energy row from rest at height H above the crest: mgH = mg(2R) + ½mv² — with v² = gR, H = 2R + R/2 = 1.5R = 3.3 m ✓.',
          'Hence: h = 1.5R = 3.3 m above the crest; v_top = 4.6456 m s⁻¹ — the formulation census priced in one problem.'],
        answer: 'h = 3.3 m; v_top = 4.6456 m s⁻¹ (pin-check: pin_check_mech9 91ex L6q1)' },
    ] },
  ] },
]

/* ==================== lesson export ==================== */
export const lessonMech901: Lesson = {
  id: 'mech-work-energy-engine',
  number: '9.1',
  title: 'The Work-Energy Engine',
  concepts: ['work', 'kinetic energy', 'work-energy theorem', 'potential energy', 'conservation of energy', 'spring energy', 'work of a couple', 'rolling energy split', 'conservative force', 'formulation census'],
  objectives: [
    'Read work as the projection W = F·s·cosθ and run the zero-work census: the W1 crate\'s 786.3856 J from the 80 N pull at 35°, with N and mg riding perpendicular, and v = 7.2406 m s⁻¹ from rest.',
    'Own the three named works — gravity mgh, spring ½kx² derived from the integral, couple M·θ in radians — priced on the W5 flywheel: 15 N·m through 8π rad gives 376.991 J and ω = 17.7245 rad s⁻¹.',
    'Carry the kinetic census K = ½mv_G² + ½I_Gω² and the rolling bracket: the descent priced 282.528 + 141.264 = 423.792 J = mgh to the joule.',
    'Derive the work-energy theorem as Newton integrated (dK = F·ds) and read it as a ledger: the W2 car\'s K = 240,000 J stops in s = 66.6667 m, the reverse read f = 4800 N for s = 50 m.',
    'Price variable forces as areas: the W3 fading push (900 J trapezoid) against standing friction (−300 J) hands ΔK = 600 J and v = 6.9282 m s⁻¹.',
    'Run conservation honestly (K₁ + V₁ = K₂ + V₂ only for conservative forces) and keep ch.8\'s promise: the W6 rod reaches vertical at ω = √(3g/L) = 4.952272 rad s⁻¹ with K = 35.316 J = mgL/2 — then apply the formulation census: speed-vs-position to energy, time to impulse, direction to Newton.',
  ],
  prerequisites: ['mech-kinetic-diagram-free-body', 'mech-potential-energy-reading'],
  sources: ['ncert-keph105-work-energy-power', 'hibbeler-14e-dynamics', 'beer-johnston-dynamics'],
  blocks: [...openingBlocks, ...sec1Blocks, ...sec2Blocks, ...sec3Blocks, ...sec4Blocks, ...sec5Blocks, ...sec6Blocks, ...termsBlocks, ...formulaBlocks, ...quizBlocks, ...exerciseBlocks],
}

/* ================================================================== */
/* lesson 9.2 — from docs/research/mech-ch09-wip/part-mech902.ts        */
/* (the part's c92 palette + f92 font + mech9B* helpers ride their  */
/*  own names — value-identical DLD slate, disjoint stems, no surgery)  */
/* ================================================================== */
/* part-mech902 — seat 9.2 'Linear and Angular Impulse-Momentum' (ENG RUN 16, orchestrator-writes).
 * The 10-fire empty-death wall (this seat died empty at launch for the 10th consecutive
 * time) triggers the pointer's standing fallback law: orchestrator-writes. Every number
 * rides the 148 GREEN pins of scripts/pin_check_mech9.py at the pinned rounding exactly.
 * Helper family mech9B (disjoint from mech9A/mech8A/mech8B/mech7A/mech7B), palette c92
 * value-identical to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness,
 * figure, quiz item and exercise below is OUR OWN. */

const c92 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f92 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech9BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech9BTxt = (x: number, y: number, s: string, size = 13, color = c92.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f92}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech9BLine = (x1: number, y1: number, x2: number, y2: number, color = c92.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech9BRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech9BCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech9BPoly = (pts: [number, number][], fill: string, stroke = '', sw = 1.8): string =>
  `<polygon points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech9BDot = (x: number, y: number, color = c92.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech9BArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c92.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech9BArrow = (x1: number, y1: number, x2: number, y2: number, color = c92.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech9BHatch = (x: number, y: number, w: number, color = c92.mid): string => {
  const out: string[] = [mech9BLine(x, y, x + w, y, color, 2.2)]
  for (let i = 0; i <= w; i += 9) out.push(mech9BLine(x + i, y + 7, x + i - 6, y, color, 1.3))
  return out.join('')
}
const mech9BDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c92.mid, off = 14): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const vertical = Math.abs(x2 - x1) < Math.abs(y2 - y1)
  const lbl = vertical
    ? mech9BTxt(mx + 9, my + 4, label, 11.5, color, 'start')
    : mech9BTxt(mx, my - off, label, 11.5, color)
  return mech9BLine(x1, y1, x2, y2, color, 1.2) + mech9BDot(x1, y1, color, 2.2) + mech9BDot(x2, y2, color, 2.2) + lbl
}
const mech9BBadge = (x: number, y: number, label: string, fill = c92.green): string => {
  const wpx = Math.max(26, label.length * 7.4 + 14)
  return `<rect x="${x - wpx / 2}" y="${y - 11}" width="${wpx}" height="22" rx="11" fill="${fill}"/>` +
    mech9BTxt(x, y + 4.5, label, 11, c92.white, 'middle', '700')
}
const mech9BPill = (x: number, y: number, label: string, fill = c92.panel, ink = c92.tealInk): string => {
  const wpx = label.length * 6.6 + 18
  return `<rect x="${x}" y="${y - 10}" width="${wpx}" height="20" rx="10" fill="${fill}"/>` +
    mech9BTxt(x + wpx / 2, y + 4.5, label, 10.5, ink, 'middle', '600')
}
const mech9BZone = (x: number, y: number, w: number, h: number, fill: string, op = 0.35): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" opacity="${op}"/>`

/* ============ figure builders (computed from the pinned bank) ============ */
/* F1 — W1: the catch pulse. The F-t rectangle-average read beside the true
 * pulse: J = 4 N·s is the AREA, and the equal-area rectangle stands at
 * F_avg = 26.6667 N over 0.15 s. 1 N = 2.2 px, 0.05 s = 60 px. */
const mech9BF1 = (): string => {
  const b: string[] = []
  const x0 = 70, y0 = 210
  b.push(mech9BLine(x0, y0, x0 + 320, y0, c92.ink, 2.2))
  b.push(mech9BLine(x0, y0 - 66, x0, y0 + 8, c92.ink, 1.6))
  // the true pulse: a hump peaking at ~53 N mid-catch (schematic, unlabelled scale)
  b.push(`<path d="M ${x0} ${y0} C ${x0 + 60} ${y0 - 100}, ${x0 + 150} ${y0 - 100}, ${x0 + 210} ${y0}" fill="none" stroke="${c92.teal}" stroke-width="2.6"/>`)
  b.push(mech9BZone(x0, y0 - 40, 210, 40, c92.teal, 0.25))
  b.push(mech9BTxt(x0 + 105, y0 - 108, 'the true pulse (a glove\'s give, recorded)', 11, c92.teal))
  // equal-area rectangle
  const rx = x0 + 250, rw = 60, rh = 40
  b.push(mech9BRect(rx, y0 - rh, rw, rh, c92.amber, c92.amber, 1.6, 3))
  b.push(mech9BTxt(rx + rw / 2, y0 - rh - 10, 'F_avg', 11, c92.amber))
  b.push(mech9BDim(rx, y0 + 16, rx + rw, y0 + 16, '0.15 s', c92.mid, 14))
  b.push(mech9BTxt(x0 + 105, y0 + 40, 'areas ARE the impulses', 11.5, c92.mid))
  b.push(mech9BBadge(580, 110, 'J = 4 N·s', c92.teal))
  b.push(mech9BTxt(580, 146, '0.16 kg × 25 m s⁻¹ = Δp', 11.5, c92.mid))
  b.push(mech9BTxt(580, 168, 'F_avg = 26.6667 N', 12.5, c92.tealInk, 'middle', '700'))
  b.push(mech9BTxt(580, 190, 'the glove asks the ledger, not the pulse', 11, c92.mid))
  return mech9BSvg(740, 280, 'The catch pulse of a cricket ball: the force time hump and its equal area rectangle at the average force of twenty six point six six six seven newtons over fifteen hundredths of a second', b.join(''))
}
/* F2 — W2: the F = 60t ramp. Triangle base 2 s, height 120 N; J = 120 N·s.
 * 1 s = 130 px, 1 N = 0.9 px. */
const mech9BF2 = (): string => {
  const b: string[] = []
  const x0 = 70, y0 = 210, base = 260
  b.push(mech9BLine(x0, y0, x0 + base + 40, y0, c92.ink, 2.2))
  b.push(mech9BLine(x0, y0 - 130, x0, y0 + 8, c92.ink, 1.6))
  b.push(mech9BPoly([[x0, y0], [x0 + base, y0], [x0 + base, y0 - 108]], c92.amber, c92.amber, 1.2))
  b.push(mech9BLine(x0, y0, x0 + base, y0 - 108, c92.amber, 2.6))
  b.push(mech9BTxt(x0 + base, y0 - 118, 'F(2) = 120 N', 11.5, c92.amber))
  b.push(mech9BTxt(x0 + base + 12, y0 + 4, '2 s', 11.5, c92.mid, 'start'))
  b.push(mech9BTxt(x0 + base / 2 + 20, y0 - 40, 'J = ½ × 120 × 2', 11.5, c92.amber, 'start', '700'))
  b.push(mech9BTxt(x0 + base / 2 + 20, y0 - 20, '  = 120 N·s', 11.5, c92.amber, 'start', '700'))
  b.push(mech9BBadge(580, 110, 'J = 120 N·s', c92.amber))
  b.push(mech9BTxt(580, 146, 'm = 40 kg from rest', 11.5, c92.mid))
  b.push(mech9BTxt(580, 190, 'v = 3 m s⁻¹', 12.5, c92.tealInk, 'middle', '700'))
  b.push(mech9BTxt(580, 212, 'the area IS the momentum change', 11, c92.mid))
  return mech9BSvg(740, 280, 'The force time ramp growing linearly to one hundred twenty newtons over two seconds; the triangular area of one hundred twenty newton seconds is the momentum change', b.join(''))
}
/* F3 — W3: the brake ramp. omega(t) from 30 to 0 in 12.5 s under M = 6;
 * the swept-angle area 187.5 rad shaded. 1 s = 17 px, 1 rad/s = 3.4 px. */
const mech9BF3 = (): string => {
  const b: string[] = []
  const x0 = 70, y0 = 200, base = 212
  const h = 102
  b.push(mech9BLine(x0, y0, x0 + base + 46, y0, c92.ink, 2.2))
  b.push(mech9BLine(x0, y0 - h - 14, x0, y0 + 8, c92.ink, 1.6))
  b.push(mech9BPoly([[x0, y0 - h], [x0 + base, y0]], c92.red, c92.red, 1.2))
  b.push(mech9BLine(x0, y0 - h, x0 + base, y0, c92.red, 2.6))
  b.push(mech9BTxt(x0, y0 - h - 8, 'ω₀ = 30 rad s⁻¹', 11.5, c92.red, 'start'))
  b.push(mech9BDim(x0, y0 + 16, x0 + base, y0 + 16, 't_stop = 12.5 s', c92.mid, 16))
  b.push(mech9BTxt(x0 + base / 2, y0 - 58, 'the swept angle', 11, c92.amber, 'middle', '700'))
  b.push(mech9BTxt(x0 + base / 2, y0 - 38, 'θ = ½ × 30 × 12.5', 11, c92.amber, 'middle', '700'))
  b.push(mech9BBadge(580, 110, 'θ = 187.5 rad', c92.amber))
  b.push(mech9BTxt(580, 146, 'I = 2.5 kg·m², M = 6 N·m', 11.5, c92.mid))
  b.push(mech9BTxt(580, 168, 't_stop = Iω/M = 12.5 s', 11.5, c92.mid))
  b.push(mech9BTxt(580, 200, 'the ramp area prices the stop', 11, c92.mid))
  return mech9BSvg(740, 260, 'The angular brake ramp: the flywheel spinning at thirty radians per second stops in twelve point five seconds under a six newton metre brake, sweeping one hundred eighty seven point five radians', b.join(''))
}
/* F4 — W4: the two-cart separation ledger. Before: coupled 200 kg at 3;
 * after: A (120) at 1.8, B (80) at 4.8. p = 600 both sides; ΔK = 216 J. */
const mech9BF4 = (): string => {
  const b: string[] = []
  const y0 = 120
  // before panel
  b.push(mech9BRect(70, y0, 70, 40, c92.panel, c92.ink, 2.2))
  b.push(mech9BRect(146, y0, 50, 40, c92.panel, c92.ink, 2.2))
  b.push(mech9BTxt(105, y0 + 25, '120 kg', 10.5))
  b.push(mech9BTxt(171, y0 + 25, '80 kg', 10.5))
  b.push(mech9BPoly([[136, y0 - 6], [140, y0 + 2], [132, y0 + 2]], c92.amber, c92.amber, 1))
  b.push(mech9BLine(70, y0 + 52, 196, y0 + 52, c92.mid, 1.6))
  b.push(mech9BArrow(196, y0 + 20, 250, y0 + 20, c92.teal, 2.2))
  b.push(mech9BTxt(226, y0 - 6, '3.0 m s⁻¹', 11, c92.teal))
  b.push(mech9BTxt(133, y0 + 82, 'BEFORE: p = 200 × 3.0 = 600 N·s', 11.5, c92.ink, 'middle', '700'))
  // after panel
  const yA = 196
  b.push(mech9BRect(70, yA, 70, 40, c92.panel, c92.ink, 2.2))
  b.push(mech9BRect(330, yA, 50, 40, c92.panel, c92.ink, 2.2))
  b.push(mech9BTxt(105, yA + 25, '120 kg', 10.5))
  b.push(mech9BTxt(355, yA + 25, '80 kg', 10.5))
  b.push(mech9BArrow(196, yA + 20, 146, yA + 20, c92.amber, 2.2))
  b.push(mech9BTxt(150, yA - 6, '1.8', 11, c92.amber, 'end'))
  b.push(mech9BArrow(380, yA + 20, 430, yA + 20, c92.green, 2.2))
  b.push(mech9BTxt(405, yA - 6, '4.8 m s⁻¹', 11, c92.green))
  b.push(mech9BLine(70, yA + 52, 470, yA + 52, c92.mid, 1.6))
  b.push(mech9BTxt(270, yA + 82, 'AFTER: 120 × 1.8 + 80 × 4.8 = 216 + 384 = 600 N·s', 11.5, c92.ink, 'middle', '700'))
  b.push(mech9BBadge(580, 110, 'p = 600 N·s kept', c92.teal))
  b.push(mech9BTxt(580, 146, 'the spring\'s 216 J release:', 11.5, c92.mid))
  b.push(mech9BTxt(580, 168, 'K 900 → 1116 J, priced honestly', 11.5, c92.mid))
  return mech9BSvg(740, 300, 'The two cart separation ledger: before, two hundred kilograms coupled at three metres per second; after, one hundred twenty at one point eight and eighty at four point eight with momentum kept', b.join(''))
}
/* F5 — W5: the turntable capture. Disc I = 1.2 at ω = 9; clay 0.4 drops at
 * r = 0.5; after: ω = 8.30769. The H ledger and the −3.7385 J loss priced. */
const mech9BF5 = (): string => {
  const b: string[] = []
  const cx = 200, cy = 160, R = 86
  b.push(mech9BCirc(cx, cy, R, c92.panel, c92.ink, 2.6))
  b.push(mech9BArc(cx, cy, 46, (30 * Math.PI) / 180, (150 * Math.PI) / 180, c92.amber, 2.4))
  b.push(mech9BArrow(cx + 46 * Math.cos((150 * Math.PI) / 180), cy - 46 * Math.sin((150 * Math.PI) / 180), cx + 46 * Math.cos((150 * Math.PI) / 180) - 4, cy - 46 * Math.sin((150 * Math.PI) / 180) + 12, c92.amber, 1.8))
  b.push(mech9BTxt(cx + 66, cy + 20, 'ω = 9', 12, c92.amber, 'start', '700'))
  b.push(mech9BDot(cx + 42, cy - 42, c92.orange, 5))
  b.push(mech9BArrow(cx + 42, cy - 96, cx + 42, cy - 52, c92.orange, 2.2))
  b.push(mech9BTxt(cx + 54, cy - 84, 'clay 0.4 kg', 11, c92.orange, 'start'))
  b.push(mech9BTxt(cx + 54, cy - 102, 'lands at r = 0.5 m', 11, c92.mid, 'start'))
  b.push(mech9BCirc(cx + 42, cy - 42, 8, c92.orange, '', 0))
  b.push(mech9BTxt(cx, cy + R + 30, 'I: 1.2 → 1.3 kg·m²', 12, c92.ink))
  b.push(mech9BBadge(580, 110, 'ω = 8.30769 rad s⁻¹', c92.teal))
  b.push(mech9BTxt(580, 146, 'H = 10.8 N·m·s, kept', 11.5, c92.mid))
  b.push(mech9BTxt(580, 168, 'K: 48.6 → 44.8615 J', 11.5, c92.mid))
  b.push(mech9BTxt(580, 200, 'loss −3.7385 J priced', 12.5, c92.red, 'middle', '700'))
  return mech9BSvg(740, 300, 'The turntable capture: a disc of inertia one point two spinning at nine radians per second catches four tenths kilogram of clay at half a metre radius and slows to eight point three zero seven six nine', b.join(''))
}
/* F6 — W6: the impact register. Left: the drop-rebound ladder (2.0 m →
 * 1.28 m, e = 0.8). Right: the two-body before/after bars (2 kg at 5 on
 * 3 kg at rest; after 0.5 and 3.0; loss 11.25 J). */
const mech9BF6 = (): string => {
  const b: string[] = []
  const gy = 214
  // drop-rebound ladder
  b.push(mech9BLine(60, gy, 320, gy, c92.ink, 2.2))
  b.push(mech9BHatch(60, gy, 260))
  b.push(mech9BDim(80, gy - 116, 80, gy, 'h₀ = 2.0 m', c92.mid, 16))
  b.push(mech9BCirc(80, gy - 116, 12, c92.amber, c92.ink, 1.6))
  b.push(mech9BArrow(80, gy - 96, 80, gy - 18, c92.red, 2.2))
  b.push(mech9BTxt(96, gy - 52, 'v_in = 6.2642', 11, c92.red, 'start'))
  b.push(mech9BDim(160, gy - 74, 160, gy, 'h₁ = 1.28 m', c92.teal, 16))
  b.push(mech9BCirc(160, gy - 74, 12, c92.teal, c92.ink, 1.6))
  b.push(mech9BArrow(160, gy - 56, 160, gy - 96, c92.teal, 2.2))
  b.push(mech9BTxt(176, gy - 74, 'v_out = 5.0113', 11, c92.teal, 'start'))
  b.push(mech9BTxt(210, gy - 122, 'e = √(h₁/h₀) = 0.8', 12, c92.ink, 'middle', '700'))
  // two-body bars
  const bx = 420
  b.push(mech9BTxt(bx + 60, 34, 'the two-body ledger (e = 0.5)', 12, c92.ink, 'middle', '700'))
  b.push(mech9BRect(bx, 48, 90, 26, c92.amber, c92.ink, 1.6, 4))
  b.push(mech9BTxt(bx + 45, 65, '2 kg', 11, c92.ink))
  b.push(mech9BRect(bx + 120, 48, 130, 26, c92.panel, c92.ink, 1.6, 4))
  b.push(mech9BTxt(bx + 185, 65, '3 kg at rest', 11, c92.mid))
  b.push(mech9BArrow(bx + 96, 61, bx + 116, 61, c92.amber, 2))
  b.push(mech9BTxt(bx + 106, 44, '5', 10.5, c92.amber))
  b.push(mech9BTxt(bx, 92, 'BEFORE: p = 10 N·s, K = 25 J', 11, c92.mid, 'start'))
  b.push(mech9BRect(bx + 10, 110, 34, 26, c92.amber, c92.ink, 1.6, 4))
  b.push(mech9BTxt(bx + 27, 127, '2', 10.5, c92.ink))
  b.push(mech9BRect(bx + 90, 110, 60, 26, c92.teal, c92.ink, 1.6, 4))
  b.push(mech9BTxt(bx + 120, 127, '3 kg', 10.5, c92.ink))
  b.push(mech9BTxt(bx + 10, 152, 'AFTER: 0.5 and 3.0 m s⁻¹ — p = 10 kept, K = 13.75 J, loss 11.25 J', 10.5, c92.mid, 'start'))
  b.push(mech9BBadge(580, 200, 'e = |sep| / |appr|', c92.green))
  b.push(mech9BTxt(580, 232, 'elastic e = 1 · plastic e = 0', 11, c92.mid))
  return mech9BSvg(740, 260, 'The impact register: the drop rebound ladder pricing e as zero point eight, and the two body collision ledger before and after with the energy loss priced', b.join(''))
}
/* Solution figures — L4-1 the turntable variant, L5-2 the two-body impact. */
const mech9BSol1 = (): string => {
  const b: string[] = []
  const cx = 150, cy = 120, R = 62
  b.push(mech9BCirc(cx, cy, R, c92.panel, c92.ink, 2.4))
  b.push(mech9BDot(cx, cy, c92.ink, 4))
  b.push(mech9BArc(cx, cy, 34, (40 * Math.PI) / 180, (140 * Math.PI) / 180, c92.amber, 2.2))
  b.push(mech9BTxt(cx + 40, cy + 30, 'ω = 6', 11.5, c92.amber, 'start', '700'))
  b.push(mech9BPoly([[cx + 12, cy - R - 6], [cx + 20, cy - R + 8], [cx + 4, cy - R + 8]], c92.orange, c92.orange, 1))
  b.push(mech9BTxt(cx + 30, cy - R - 4, 'arms in: I = 2.0', 10.5, c92.orange, 'start'))
  b.push(mech9BTxt(cx + 30, cy - R + 26, 'arms out: I = 1.4? no — arms in shrink I', 10.5, c92.mid, 'start'))
  b.push(mech9BBadge(490, 96, 'H = 12 kept', c92.teal))
  b.push(mech9BTxt(490, 128, 'ω: 6 → 12/1.4 = 8.5714 rad s⁻¹', 11.5, c92.tealInk, 'start'))
  b.push(mech9BTxt(490, 152, 'K: 36 → 51.43 J — the rider\'s muscles', 11, c92.mid, 'start'))
  b.push(mech9BTxt(490, 172, 'paid the rise, priced honestly', 11, c92.mid, 'start'))
  return mech9BSvg(740, 210, 'The turntable variant solution figure: the rider pulling arms in shrinks the inertia from two point zero to one point four and the spin rises to eight point five seven one four', b.join(''))
}
const mech9BSol2 = (): string => {
  const b: string[] = []
  const y0 = 96
  b.push(mech9BTxt(240, 30, '1.5 kg at 4 m s⁻¹ → 2.5 kg at rest, e = 0.6', 12, c92.ink, 'middle', '700'))
  b.push(mech9BRect(120, y0, 62, 30, c92.amber, c92.ink, 1.8, 4))
  b.push(mech9BTxt(151, y0 + 19, '1.5 kg', 10.5, c92.ink))
  b.push(mech9BRect(260, y0, 78, 30, c92.panel, c92.ink, 1.8, 4))
  b.push(mech9BTxt(299, y0 + 19, '2.5 kg', 10.5, c92.mid))
  b.push(mech9BArrow(196, y0 + 15, 250, y0 + 15, c92.amber, 2.2))
  b.push(mech9BTxt(223, y0 - 8, '4', 11, c92.amber))
  b.push(mech9BTxt(240, y0 + 56, 'BEFORE: p = 6 N·s · K = 12 J', 11, c92.mid))
  const y1 = 150
  b.push(mech9BRect(120, y1, 20, 26, c92.amber, c92.ink, 1.8, 4))
  b.push(mech9BTxt(130, y1 - 8, '0', 10.5, c92.red, 'middle', '700'))
  b.push(mech9BRect(200, y1, 40, 26, c92.teal, c92.ink, 1.8, 4))
  b.push(mech9BTxt(220, y1 + 17, '2.5', 10, c92.ink))
  b.push(mech9BArrow(252, y1 + 13, 300, y1 + 13, c92.teal, 2.2))
  b.push(mech9BTxt(276, y1 - 8, '2.4 m s⁻¹', 10.5, c92.teal))
  b.push(mech9BTxt(240, y1 + 50, 'AFTER: v_A = 0 (stops dead), v_B = 2.4 — p = 6 kept', 11, c92.mid))
  b.push(mech9BTxt(240, y1 + 72, 'K = 7.2 J · loss 4.8 J (40%) — e = 0.6 honest', 11, c92.red, 'middle', '700'))
  return mech9BSvg(740, 250, 'The two body impact solution figure: the one point five kilogram ball stops dead and the two point five kilogram ball leaves at two point four metres per second', b.join(''))
}

/* ==================== opening ==================== */
const openingBlocks902: Block[] = [
  { kind: 'heading', text: 'The time engine of kinetics' },
  { kind: 'para', text: 'Chapter 9\'s first half traded Newton\'s instants for energy\'s endpoints; this lesson trades them for a different currency — TIME. The energy engine priced a force against DISTANCE and went blind to when; the impulse engine prices a force against TIME and goes blind to where. What survives is the momentum ledger: J = ∫F dt = Δp for the linear story, ∫M dt = ΔH for the rotational one. Where the force\'s history is a given function of time, the engine integrates it; where the history is UNKNOWABLE — the half-second chaos inside a collision — the engine\'s conservation forms price the outcome without ever needing the pulse.' },
  { kind: 'para', text: 'The chapter\u2019s three engines also divide the LABOR inside a single body\u2019s story. A ball\u2019s flight against drag can be sliced honestly: Newton prices the instant-by-instant curve of the trajectory, energy prices the speed at any HEIGHT (the F-x book), impulse prices the speed at any TIME (the F-t book) \u2014 and the three answers must agree wherever their questions overlap. When they disagree, one of the books was kept with the wrong force census. That mutual audit is the quiet discipline underneath every verification this library runs: engines are cheapest when they check each other.' },
  { kind: 'callout', tone: 'insight', title: 'The tie-back to ch.8', text: 'Seat 8.2 read a spinning flywheel\'s angular momentum and previewed the brake question "when does it stop?" — the answer needed the impulse route this lesson formalizes. Seat 8.2\'s clay capture conserved angular momentum and priced the kinetic loss; this lesson\'s W5 runs the same audit with the impulse engine\'s language, then adds the restitution register 8.2 had no room for.' },
]

/* ==================== section 1 — impulse and the linear theorem ==================== */
const sec1Blocks902: Block[] = [
  { kind: 'heading', text: '1. Impulse: the force-time product' },
  { kind: 'para', text: 'Impulse is to force what work is to displacement — the accumulated product, this time over the clock. A constant force F acting for a duration t delivers J = F·t; a varying force delivers J = ∫F dt, the area under the force-time curve. The units are newton-seconds, and the theorem they serve is the mirror of the work-energy row: J = Δp, the impulse equals the CHANGE OF LINEAR MOMENTUM. Where energy integrated Newton along the path, impulse integrates Newton along the time: m·dv/dt = F becomes m·dv = F·dt becomes m·v₂ − m·v₁ = J.' },
  { kind: 'para', text: 'The theorem\'s most useful face is the AVERAGE-FORCE read. Any pulse, however wild its shape, is equivalent — for momentum purposes — to a flat rectangle of the same area standing at the average force: F_avg = J/t. The glove catching the hard ball never records a flat force, but the hand\'s designer, the exam problem and the safety engineer all read the same ledger: the average load over the contact time, and the peak that rides above it.' },
  { kind: 'example', title: 'W1 — the catch, priced by the ledger', steps: [
    'A 0.16 kg cricket ball arrives at 25 m s⁻¹ and is brought to rest in 0.15 s. The momentum change: Δp = m·Δv = 0.16 × 25 = 4 N·s (the sign set by the catch\'s direction).',
    'The impulse the glove delivered: J = 4 N·s — no pulse shape needed, the ledger only counts the area.',
    'The average force: F_avg = J/t = 4 / 0.15 = 26.6667 N. The PEAK rode higher — the pulse\'s hump — but the momentum row never needed it.',
    'The honest boundary: the glove\'s cushioning exists to stretch t and lower F_avg. Same 4 N·s of momentum change, gentler ledger — the physics behind every cricketer\'s soft hands.',
  ], answer: 'J = 4 N·s; F_avg = 26.6667 N. (pin-check: pin_check_mech9 92 W1)' },
  { kind: 'para', text: 'The safety register is where this row earns its keep in practice. The momentum change of a 60 kg occupant stopping from 15 m s⁻¹ is fixed — 900 N·s, non-negotiable, the same whether the stop takes ten metres of crumple or one tenth of a second of windshield. What the DESIGN varies is the TIME, and the average force follows: 0.5 s of controlled deformation prices the same ledger at 1800 N; 0.02 s against rigid steel prices it at 45,000 N. Every crumple zone, airbag and helmet is an argument about stretching t — the physics is the one row this lesson has already stated.' },
  { kind: 'figure', caption: 'Figure 1 — W1: the catch pulse and its equal-area rectangle. The ledger counts the area (J = 4 N·s); the average force 26.6667 N over 0.15 s stands in for the wild true pulse.', svg: mech9BF1() },
  { kind: 'para', text: 'The theorem\'s two halves deserve their own sentence each. The LEFT half — the impulse — belongs to the world outside the body: every force the environment applies, integrated over the clock, signs included. The RIGHT half — the momentum change — belongs to the body\'s state, and it is read identically before and after: compute m·v at each endpoint, subtract. The discipline that makes impulse rows trustworthy is endpoint hygiene: fix a positive direction FIRST, carry every velocity\'s sign in that convention, and let the algebra keep the books. A catch, a kick and a recoil all run the same row; only the signs differ.' },
  { kind: 'para', text: 'A worked boundary closes the row\'s sight. The impulse ledger prices the WHOLE contact interval — but it cannot split the interval: ask "what is the ball\'s speed a third of the way into the catch?" and the average-force rectangle cannot answer, because the true pulse\'s early shape differs from its average. Newton\'s rows price any instant; the energy row prices any position; the impulse row prices the endpoints of TIME. The three engines\' sights tile mechanics without overlapping: the craft is asking each question in the currency its engine trades.' },
  { kind: 'callout', tone: 'warn', title: 'Impulse is a vector; work is a scalar', text: 'The two engines differ in what they remember. Work adds algebraically in every direction (a scalar row); impulse keeps the DIRECTION of the momentum change (a vector row). In 1-D the sign convention carries it; in 2-D collisions the x and y rows are written separately. Mixing the two engines\' books — adding impulse magnitudes like energies — is the classic corruption.' },
]

/* ==================== section 2 — the pulse ledger ==================== */
const sec2Blocks902: Block[] = [
  { kind: 'heading', text: '2. The pulse ledger: areas under F-t curves' },
  { kind: 'para', text: 'When the force is a GIVEN function of time, the impulse row is an integral — and like all the chapter\'s integrals, it is a shape on a graph. A force that ramps linearly F = 60t (newtons, at t in seconds) from zero over two seconds draws a triangle: base 2 s, height F(2) = 120 N. The area — the impulse — is ½ × 120 × 2 = 120 N·s. A 40 kg cart starting from rest takes the whole ledger: v = J/m = 120/40 = 3 m s⁻¹.' },
  { kind: 'para', text: 'The two areas of this chapter now stand side by side, and comparing them is the formulation census\'s first lesson. The F-x area (work) prices ENERGY — it forgets time entirely. The F-t area (impulse) prices MOMENTUM — it forgets distance entirely. The same cart pushed by the same engine answers "how fast after 2 seconds?" by impulse in one row, while "how far did it travel?" needs the kinematics of the velocity history. Force as a function of position → the energy engine; force as a function of time → the impulse engine; the graph tells you which book to open.' },
  { kind: 'example', title: 'W2 — the ramp-driven cart', steps: [
    'The motor\'s force ramps F(t) = 60t N from switch-on. At t = 2 s the force reads F = 120 N.',
    'Impulse by the area: J = ½ × base × height = ½ × 2 × 120 = 120 N·s. (Equivalently ∫₀² 60t dt = 30t² |₀² = 120.)',
    'The 40 kg cart from rest: Δp = J → 40v = 120 → v = 3 m s⁻¹.',
    'The honest audit: nothing here priced the DISTANCE travelled (the energy engine\'s currency) or the peak load\'s fatigue consequence — the row did exactly what impulse rows do, no more.',
  ], answer: 'J = 120 N·s; v = 3 m s⁻¹. (pin-check: pin_check_mech9 92 W2)' },
  { kind: 'figure', caption: 'Figure 2 — W2: the ramp ledger. The triangular F-t area is the 120 N·s impulse; the 40 kg cart reads v = 3 m s⁻¹ from one row.', svg: mech9BF2() },
  { kind: 'para', text: 'Impulse rows also retire the kinematics middleman. Newton\'s route to the cart\'s speed after a ramp-force push would integrate the acceleration twice — acceleration, then velocity, then position — three tables of numbers where the ledger needs one area. The energy route, for its part, would need the position history of the force (F as a function of WHERE the cart is), which a motor\'s programmed ramp simply is not. The impulse row is not a shortcut AROUND mechanics; it is the honest row for the species of problem the other two engines cannot even address.' },
  { kind: 'callout', tone: 'exam', title: 'The pulse-shape traps', text: 'Exams price three pulse shapes and one trap. Rectangles: J = F·t. Triangles: J = ½·F_peak·t (the peak, NOT the average of the endpoints — the triangle\'s average is half the peak). Trapezoids: ½(F₁ + F₂)·t. The trap: reading the SIGNED area — a force that reverses direction mid-pulse subtracts from the ledger after the crossing. Sketch first, sum signed areas second.' },
]

/* ==================== section 3 — the angular impulse-momentum ==================== */
const sec3Blocks902: Block[] = [
  { kind: 'heading', text: '3. The angular ledger: ∫M dt = ΔH' },
  { kind: 'para', text: 'Rotate the whole story by ninety degrees and it serves the spin. The angular impulse of a couple M acting for time t is ∫M dt; the angular momentum it changes is H = Iω (about the fixed axis, on the symmetry register ch.8 built). The angular impulse-momentum theorem reads ∫M dt = ΔH = I·Δω. Chapter 8\'s brake backread — "given ω and I, the braking torque" — was this theorem used in reverse; the time form makes the clock explicit: t_stop = I·ω₀ / M for a constant brake.' },
  { kind: 'example', title: 'W3 — the flywheel\'s stop, priced in time', steps: [
    'A flywheel of I = 2.5 kg·m² spins at ω₀ = 30 rad s⁻¹. A brake couple of 6 N·m opposes it. The angular momentum bank: H₀ = Iω₀ = 75 N·m·s.',
    'The stop time: the brake empties the bank at 6 N·m·s⁻¹ — t_stop = H₀/M = 75/6 = 12.5 s. (Chapter 8\'s backread priced the SAME ledger in force language: α = M/I, ω(t) = ω₀ − αt.)',
    'The swept angle: ω falls linearly from 30 to 0, so the angle is the ramp\'s area: θ = ½ × 30 × 12.5 = 187.5 rad.',
    'The identity, verified: θ = H₀²/(2MI) = 75²/(2 × 6 × 2.5) = 187.5 ✓ — the same number the ENERGY engine would have handed (M·θ = ½Iω₀², work against the brake). Three engines, one stop, each row its own currency.',
  ], answer: 't_stop = 12.5 s; θ = 187.5 rad. (pin-check: pin_check_mech9 92 W3)' },
  { kind: 'figure', caption: 'Figure 3 — W3: the brake ramp. ω falls linearly from 30 to 0 in 12.5 s; the shaded ramp area is the 187.5 rad swept on the way to rest.', svg: mech9BF3() },
  { kind: 'para', text: 'The angular row\'s reach extends past single flywheels to any rigid assembly about a fixed axis: a drum winding a cable (the cable\'s tension acts as a couple through the drum\'s radius), a door closing on its hinge under a spring closer, a grinding wheel spun up by a belted pulley. In each, the same two moves serve: bank the system\'s inertia about the axis (sum the I\'s of every part locked together), then run the fill-or-empty ledger ∫M dt against it. The chapter\'s exercises price the drum and the rotor exactly this way — and the Newton cross-check (α = M/I, constant) agrees line for line whenever the couple is constant.' },
  { kind: 'callout', tone: 'insight', title: 'Why the ramp area is exact', text: 'Under a CONSTANT brake torque the angular deceleration is constant (α = M/I), so ω(t) is a straight line and the swept angle is EXACTLY the triangular area — no trapezoid-approximation honesty needed. The same exactness held for W2\'s ramp force (constant jerk). The ledger\'s geometry is exact whenever the driving history is linear; the exam\'s curves are chosen to keep it so.' },
]

/* ==================== section 4 — conservation of linear momentum ==================== */
const sec4Blocks902: Block[] = [
  { kind: 'heading', text: '4. When the ledger closes itself: linear conservation' },
  { kind: 'para', text: 'Strip the external forces from a system and the impulse row closes into conservation: ΣF_ext = 0 → Δp_total = 0. The system\'s total linear momentum is CONSTANT — not approximately, exactly — no matter how violently the parts shove each other, because every internal push appears twice (once on each body, opposite) and cancels in the sum. The separated carts, the recoiling rifle, the exploding shell: all read the same closed ledger.' },
  { kind: 'para', text: 'The conservation\'s fine print is the SYSTEM definition, and it is worth its own audit line. Conservation holds for the TOTAL of whatever bodies you include — so the craft is drawing the boundary wide enough that every shove between the bodies is internal. The carts\' spring: internal (it pushes both carts). The track\'s friction: external (it touches the carts from outside) — hence the frictionless-track clause in every separation problem, or the honest admission that p leaks at μmg per second. The Earth itself is the final member of every vertical ledger; gravity\'s pulls between the parts cancel inside the boundary, which is why a falling body\u2019s problem books momentum only when the Earth is counted in.' },
  { kind: 'example', title: 'W4 — the two carts\' separation', steps: [
    'Carts A (120 kg) and B (80 kg) roll coupled at 3.0 m s⁻¹; a compressed spring between them releases and they part company on frictionless track.',
    'The bank: p_before = (120 + 80) × 3.0 = 600 N·s. Horizontal external force: none (level track) — the ledger closes.',
    'After the separation A rides at 1.8 m s⁻¹. Conservation: 120 × 1.8 + 80 × v_B = 600 → v_B = 384/80 = 4.8 m s⁻¹.',
    'The energy audit, priced honestly: K_before = ½ × 200 × 9 = 900 J; K_after = ½ × 120 × 3.24 + ½ × 80 × 23.04 = 194.4 + 921.6 = 1116 J. The RISE of 216 J is the spring\'s stored energy released — momentum conservation says nothing about K, and the +216 J is where the spring\'s work went.',
  ], answer: 'v_B = 4.8 m s⁻¹; p = 600 N·s kept; K rose 216 J (the spring\'s release). (pin-check: pin_check_mech9 92 W4)' },
  { kind: 'figure', caption: 'Figure 4 — W4: the two-cart separation. The p = 600 N·s ledger closes on both panels; the spring\'s 216 J release rides the KE rise, priced honestly.', svg: mech9BF4() },
  { kind: 'para', text: 'The separation ledger also teaches what NOT to ask. The problem gave A\'s outgoing speed and asked B\'s — one unknown, one conservation row. When TWO unknowns ride one closed ledger (both outgoing speeds unknown, no spring energy given), the row alone cannot close: a second, independent account is needed — the spring\'s stored energy priced, or the impact\'s restitution coefficient, or an external measurement. The census\'s discipline is recognizing which ledgers are closed (conservation applies, no unknowns beyond the row) and which are open (conservation applies, but the row cannot finish alone). The impact section\'s two-row solve is the standing answer to the open case.' },
  { kind: 'callout', tone: 'warn', title: 'Momentum conservation does NOT conserve energy', text: 'The single most corrupted sentence in elementary mechanics. Momentum conservation needs ONLY zero external force; the kinetic energy is free to rise (springs, explosions — internal stored energy released) or fall (sticking captures — the inelastic loss). The two ledgers have different custodians: p answers to Newton\'s third law, K answers to the work-energy book of section 9.1. Keep both, price each.' },
]

/* ==================== section 5 — conservation of angular momentum ==================== */
const sec5Blocks902: Block[] = [
  { kind: 'heading', text: '5. When the ledger closes itself: angular conservation' },
  { kind: 'para', text: 'The rotational twin closes identically: ΣM_ext = 0 about the axis → H_total = ΣIω is CONSTANT. The turntable rider pulling arms in, the figure skater\'s spin, the captain\'s walk that leans the ship — all ride the same closed ledger: shrink the system\'s inertia about the axis and the angular velocity rises in exact compensation. Chapter 8\'s clay capture previewed it; here the ledger is run with the impulse engine\'s full ritual — including the kinetic-energy audit that conservation never promised.' },
  { kind: 'example', title: 'W5 — the capture, priced honestly', steps: [
    'A disc of I = 1.2 kg·m² spins freely at ω = 9 rad s⁻¹. A 0.4 kg wad of clay drops vertically and sticks at r = 0.5 m from the axis (zero tangential speed of its own).',
    'The bank: H = Iω = 1.2 × 9 = 10.8 N·m·s. The clay\'s landing force is internal to the disc+clay system; the axle\'s moment about its own axis is zero. The ledger closes.',
    'After: I_new = 1.2 + m·r² = 1.2 + 0.4 × 0.25 = 1.3 kg·m². Conservation: ω_new = 10.8/1.3 = 8.30769 rad s⁻¹.',
    'The KE audit: before ½ × 1.2 × 81 = 48.6 J; after ½ × 1.3 × 8.30769² = 44.8615 J. The LOSS of 3.7385 J is the capture\'s inelastic cost — the clay\'s slam bought spin-down, and the heat is priced. Same ritual as 8.2\'s capture: H kept, K not, the difference honest.',
  ], answer: 'ω_new = 8.30769 rad s⁻¹; the loss −3.7385 J priced. (pin-check: pin_check_mech9 92 W5)' },
  { kind: 'figure', caption: 'Figure 5 — W5: the turntable capture. H = 10.8 N·m·s kept while I grows 1.2 → 1.3; the spin falls to 8.30769 rad s⁻¹ and the 3.7385 J loss is priced.', svg: mech9BF5() },
  { kind: 'para', text: 'The rider\'s KE rise repays a second look, because it is the audit\'s most instructive entry. Pulling arms inward does positive work AGAINST the spin\'s own centrifugal pull — the muscles haul mass toward the axis against an outward tendency — and that work is banked as extra kinetic energy. Nothing external donated it: the axle carries no moment about itself, no motor runs. The ledger\'s lesson is that kinetic energy is NOT a conserved quantity even on the cleanest spin — it answers to work done, and work was done, internally. The same physics prices the neutron star\'s spin-up as it shrinks; the campus turntable and the collapsing star run one ledger.' },
  { kind: 'callout', tone: 'theorem', title: 'The capture law, stated', text: 'For ANY capture on a free spin (clay, ring, rider, clutch plate): H_before = H_after decides the final ω, and the KE difference decides the heat. The clutch register — two spinning bodies of DIFFERENT ω coupled on one axis — is the same ledger: H₁ + H₂ kept, the speed difference paid in the plates\' friction.' },
]

/* ==================== section 6 — impact and the census ==================== */
const sec6Blocks902: Block[] = [
  { kind: 'heading', text: '6. Impact preliminaries and the formulation census' },
  { kind: 'para', text: 'A collision is the impulse engine\'s home ground: the forces are enormous, brief and unknowable — no pulse shape will ever be recorded — yet the OUTCOME is priced exactly by two ledgers. First, momentum: the total p of the colliding pair is conserved through the impact (the contact forces are internal). Second, the restitution register: the coefficient of restitution e — the ratio of the SEPARATION speed to the APPROACH speed along the contact normal — prices how much of the approach\'s kinetic energy survives. e = 1 is the elastic pole (K conserved); e = 0 is the plastic pole (the bodies couple and K takes the maximum honest loss); real impacts live between.' },
  { kind: 'example', title: 'W6 — the two registers priced', steps: [
    'The drop-rebound register: a ball dropped from h₀ = 2.0 m rebounds to h₁ = 1.28 m. Impact speed √(2gh₀) = 6.2642 m s⁻¹; rebound speed √(2gh₁) = 5.0113 m s⁻¹. The ratio IS the coefficient: e = 5.0113/6.2642 = 0.8 — equivalently e = √(h₁/h₀), the ladder law.',
    'The two-body register: A (2 kg) at 5 m s⁻¹ overtakes B (3 kg) at rest, e = 0.5. Momentum: 2 × 5 = 2v_A + 3v_B. Restitution: v_B − v_A = e × 5 = 2.5 (B pulls away at half the approach).',
    'Solve the pair: v_A = (mA·u − mB·e·u)/(mA + mB) = (10 − 7.5)/5 = 0.5 m s⁻¹; v_B = 0.5 + 2.5 = 3.0 m s⁻¹.',
    'The KE audit: 25 J before → ½ × 2 × 0.25 + ½ × 3 × 9 = 13.75 J after. The loss of 11.25 J is e\'s honest price — e = 0.5 took it, and the ledger shows exactly where mechanics books the crash.',
  ], answer: 'e = 0.8 (drop); v_A = 0.5, v_B = 3.0 m s⁻¹, loss 11.25 J (two-body). (pin-check: pin_check_mech9 92 W6)' },
  { kind: 'para', text: 'The e register earns its place by being MEASURABLE on both sides of the equation. Drop a ball, measure two heights, take a square root — the coefficient is priced from the object\'s own behavior, no lab force-plate needed. The ladder law h₁ = e²h₀ then predicts every later bounce: after two bounces the ball stands at e⁴h₀, after n bounces the ball stands at $e^{2n}h_0$ of the drop height — a geometric ladder that the e = 0.8 ball walks down from 2.0 m through 1.28 and 0.8192 toward rest. The exam register prices the ladder\'s early rungs exactly this way; the honest boundary is that e itself drifts with speed for real materials, so the register is read per-bounce, not assumed constant forever.' },
  { kind: 'figure', caption: 'Figure 6 — W6: the impact registers. The drop-rebound ladder prices e = 0.8; the two-body ledger hands 0.5 and 3.0 m s⁻¹ with the 11.25 J loss priced.', svg: mech9BF6() },
  { kind: 'para', text: 'The two-row solve deserves its worked ritual, because it is the template every collision exam question follows. Row one — momentum — is written from the SYSTEM before and after, no e anywhere in it. Row two — restitution — is written from the CONTACT: the separation speed equals e times the approach speed along the line of impact, and e arrives either as data or as a register read (the drop ladder). Two rows, two unknowns, linear algebra closes. The perfectly-plastic special case collapses the pair into one row (v_A = v_B = the common velocity) and hands the MAXIMUM honest loss; the perfectly-elastic special case lets K serve as the second row instead of e. Between the poles, e is the honest dial.' },
  { kind: 'para', text: 'The chapter closes on the formulation census, now complete. Three engines, three currencies: ENERGY prices speed from position and pays with the F-x area; IMPULSE prices momentum from the clock and pays with the F-t area; NEWTON prices directions and accelerations instant by instant. The hammer-pile question shows all three in one honest sequence: the hammer\'s fall from 1.5 m is ENERGY (impact speed √(2gh) = 5.4249 m s⁻¹); the hammer-pile contact is IMPULSE (momentum conserved through an unknowable pulse); the pile\'s drive against resistance R is WORK against a distance (R = mgh/s = 49,050 N for a 0.12 m drive). No engine could price the whole problem alone — the craft is the relay, each runner taking its own leg.' },
  { kind: 'para', text: 'One professional note closes the lesson. Real pile drivers, real bumpers and real crash barriers live BELOW the ideal ledgers this chapter priced — restitution below the nameplate, resistance above the constant, drives scattering around the mean. The engineering habit the census builds is not blind faith in one engine\'s number but the relay\'s CROSS-CHECK: price the same event two honest ways where possible, and let disagreement name the modelling gap. The W3 stop verified three engines to the same 187.5 rad; the L6 monster prices three legs that must sum to one ledger. Agreement is the audit; disagreement is the next question.' },
  { kind: 'callout', tone: 'theorem', title: 'The census, complete', text: 'Speed-vs-position: energy. Velocity-vs-time or outcome-of-collision: impulse. Direction, acceleration, individual forces: Newton. The GATE register\'s exam problems are built to test the RELAY — one problem, two or three engines, each leg priced where it is honest. The L6 exercise is the template.' },
]

/* ==================== terms + formulas ==================== */
const termsBlocks902: Block[] = [
  { kind: 'terms', items: [
    { term: 'impulse', def: 'J = ∫F dt — the accumulated force-time product; the area under the F-t curve; equals the momentum change.' },
    { term: 'linear momentum', def: 'p = mv; the quantity impulse changes and conservation protects.' },
    { term: 'impulse-momentum theorem', def: 'J = m·Δv: Newton\'s second law integrated over time — the endpoints kept, the path forgotten.' },
    { term: 'average force', def: 'F_avg = J/t: the flat rectangle whose area equals the true pulse\'s; the safety engineer\'s read.' },
    { term: 'angular impulse', def: '∫M dt — the couple-time product; empties or fills the angular momentum bank.' },
    { term: 'angular momentum', def: 'H = Iω about the fixed axis (symmetry register); conserved when the external moment vanishes.' },
    { term: 'conservation of momentum', def: 'Zero external force/moment → p (or H) of the system is constant; internal shoves cancel in pairs.' },
    { term: 'impact', def: 'A brief collision with unknowable force history; outcomes priced by momentum plus restitution.' },
    { term: 'coefficient of restitution', def: 'e = separation speed / approach speed along the contact normal; 1 elastic, 0 plastic.' },
    { term: 'formulation census', def: 'The relay rule: energy for position questions, impulse for time and collision questions, Newton for directions — one problem, several legs.' },
  ] },
]
const formulaBlocks902: Block[] = [
  { kind: 'formula', name: 'Impulse-momentum theorem', latex: 'J = \\int F\\, dt = m \\Delta v', note: 'The F-t area IS the momentum change.' },
  { kind: 'formula', name: 'Average force', latex: 'F_{\\text{avg}} = \\frac{J}{t}', note: 'The equal-area rectangle\'s height.' },
  { kind: 'formula', name: 'Angular impulse-momentum', latex: '\\int M \\, dt = I \\Delta \\omega', note: 'The rotational twin; the brake\'s stop time Iω₀/M.' },
  { kind: 'formula', name: 'Linear conservation', latex: '\\sum F_{\\text{ext}} = 0 \\Rightarrow p_{\\text{total}} = \\text{const}', note: 'Internal forces cancel in pairs.' },
  { kind: 'formula', name: 'Angular conservation', latex: '\\sum M_{\\text{ext}} = 0 \\Rightarrow \\sum I \\omega = \\text{const}', note: 'The capture and clutch ledgers.' },
  { kind: 'formula', name: 'Restitution register', latex: 'e = \\frac{v_{\\text{sep}}}{v_{\\text{appr}}}', note: 'Along the contact normal; e = √(h₁/h₀) for drops.' },
  { kind: 'formula', name: 'Two-body impact row', latex: 'm_A u_A + m_B u_B = m_A v_A + m_B v_B', note: 'Momentum kept through ANY impact; e prices the split.' },
]

/* ==================== quiz ==================== */
const quizBlocks902: Block[] = [
  { kind: 'quiz', title: 'Check yourself — 9.2', items: [
    {
      q: 'A 0.16 kg ball at 25 m s⁻¹ is caught and held in 0.15 s. What does the impulse-momentum theorem hand the catcher?',
      options: [
        'J = 4 N·s and F_avg = 26.6667 N — the ledger counts the pulse\'s area',
        'J = 0.024 N·s — momentum times time',
        'J = 4 J of energy absorbed by the glove',
        'F_avg = 166.7 N — the mass divided by the contact time',
        'Nothing — impulse needs the exact pulse shape first',
      ],
      answer: 0,
      explain: 'J = Δp = 0.16 × 25 = 4 N·s; the average force is the equal-area rectangle F_avg = J/t = 26.6667 N. The theorem needs only the endpoints — the pulse shape never enters.',
    },
    {
      q: 'The F-t graph of a kick is a triangle peaking at 200 N over 0.1 s. The impulse delivered reads:',
      options: [
        '20 N·s — base times peak',
        '10 N·s — half the base-peak area, because the force ramps through the triangle',
        '40 N·s — peak times twice the base',
        '2 N·s — the average of the endpoints',
        'Undetermined without the kick\'s mass',
      ],
      answer: 1,
      explain: 'The triangular pulse\'s impulse is its area: ½ × 0.1 × 200 = 10 N·s. The peak alone (20 N·s) double-counts; the trap is forgetting the ½ that the ramp\'s growth earns.',
    },
    {
      q: 'The angular impulse-momentum theorem prices a flywheel brake. Given I = 2.5 kg·m², ω₀ = 30 rad s⁻¹, brake couple 6 N·m, the stop time reads:',
      options: [
        't = 12.5 s — the bank H = 75 N·m·s emptied at 6 N·m·s⁻¹ per second',
        't = 30/6 = 5 s — the spin over the torque',
        't = 75 s — the angular momentum over the mass',
        't = 2.4 s — the inertia over the torque',
        't = 62.5 s — the swept angle over the torque',
      ],
      answer: 0,
      explain: 'The bank is H₀ = Iω₀ = 75 N·m·s; the brake empties it at 6 N·m·s⁻¹; t_stop = 75/6 = 12.5 s. The swept angle (187.5 rad) is a DIFFERENT currency — the ramp area, not the time.',
    },
    {
      q: 'Two coupled carts separate on a frictionless track via an internal spring. Which sentence prices the event honestly?',
      options: [
        'Momentum AND kinetic energy are both conserved, because the track is frictionless',
        'Kinetic energy is conserved; momentum falls by the spring\'s impulse',
        'Neither is conserved — the spring is a source of both',
        'Momentum is conserved; the kinetic energy RISES by exactly the spring\'s released energy',
        'Momentum is conserved only if the carts have equal masses',
      ],
      answer: 3,
      explain: 'Zero external horizontal force closes the p ledger exactly. The spring is an internal ENERGY source: K rises by its release (the W4 audit: 900 → 1116 J, +216 J). Frictionless helps energy, but momentum never needed friction at all.',
    },
    {
      q: 'A ball drops from 2.0 m and rebounds to 0.5 m. The coefficient of restitution reads:',
      options: [
        'e = 0.25 — the height ratio directly',
        'e = 0.75 — the average of the speeds',
        'e = 1.0 — energy is conserved in a bounce',
        'e = 4.0 — the inverse height ratio',
        'e = 0.5 — the square root of the height ratio',
      ],
      answer: 4,
      explain: 'The speeds carry the square root: e = √(h₁/h₀) = √0.25 = 0.5. The height ratio alone double-counts the free-fall square; and K is NOT conserved — e = 0.5 took its honest share.',
    },
  ] },
]

/* ==================== exercises ==================== */
const exerciseBlocks902: Block[] = [
  { kind: 'exercises', title: 'Practice — 9.2 (L1 recall · L2 read · L3 build · L4 connect · L5 price · L6 stretch)', sets: [
    { level: 'L1', questions: [
      { q: 'A 20 kg cart starts from rest; a steady 85 N push acts for 1.6 s on a frictionless floor. Find the impulse and the final speed.',
        solution: ['Split: constant force, constant direction — the rectangle read.',
          'Take: J = F·t = 85 × 1.6 = 136 N·s.',
          'So: Δp = J → 20v = 136 → v = 6.8 m s⁻¹.',
          'Check: ½ × 20 × 6.8² = 462.4 J, and the work row would agree (85 × s over the same interval) ✓.',
          'Hence: J = 136 N·s; v = 6.8 m s⁻¹.'],
        answer: 'J = 136 N·s; v = 6.8 m s⁻¹ (pin-check: pin_check_mech9 92ex L1q1)' },
      { q: 'A 0.145 kg baseball arrives at 38 m s⁻¹ and is stopped by the mitt in 0.12 s. Find the impulse and the average force.',
        solution: ['Split: the ledger counts the momentum change, whatever the pulse.',
          'Take: J = m·Δv = 0.145 × 38 = 5.51 N·s.',
          'So: F_avg = J/t = 5.51 / 0.12 = 45.917 N.',
          'Check: the peak rode above 45.917 N — the mitt\'s job is stretching t to keep that peak survivable ✓.',
          'Hence: J = 5.51 N·s; F_avg = 45.917 N.'],
        answer: 'J = 5.51 N·s; F_avg = 45.917 N (pin-check: pin_check_mech9 92ex L1q2)' },
      { q: 'A 900 kg boat\'s thrust fades linearly from 400 N to 200 N over 5.0 s (still water, drag neglected). Find the impulse and the speed gained from rest.',
        solution: ['Split: a trapezoid pulse — the area read.',
          'Take: J = ½(400 + 200) × 5 = 1500 N·s.',
          'So: v = J/m = 1500 / 900 = 1.6667 m s⁻¹.',
          'Check: the average thrust 300 N for 5 s gives the same ledger ✓.',
          'Hence: J = 1500 N·s; v = 1.6667 m s⁻¹.'],
        answer: 'J = 1500 N·s; v = 1.6667 m s⁻¹ (pin-check: pin_check_mech9 92ex L1q3)' },
    ] },
    { level: 'L2', questions: [
      { q: 'A flywheel of I = 4.0 kg·m² spins at 22 rad s⁻¹ under a constant 8 N·m brake couple. Find the stop time.',
        solution: ['Split: the bank is H₀ = Iω₀.',
          'Take: H₀ = 4.0 × 22 = 88 N·m·s.',
          'So: t_stop = H₀/M = 88 / 8 = 11 s.',
          'Check: the swept angle would read θ = ½ × 22 × 11 = 121 rad — a different currency, priced by the ramp ✓.',
          'Hence: t_stop = 11 s.'],
        answer: 't_stop = 11 s (pin-check: pin_check_mech9 92ex L2q1)' },
      { q: 'A rotor of I = 1.5 kg·m² starts from rest under a 9 N·m drive couple for 4.0 s. Find the angular momentum banked and the final ω.',
        solution: ['Split: the drive fills the bank at 9 N·m·s⁻¹ per second.',
          'Take: H = ∫M dt = 9 × 4 = 36 N·m·s.',
          'So: ω = H/I = 36 / 1.5 = 24 rad s⁻¹.',
          'Check: the energy row would read W = M·θ with θ = ½ × 24 × 4 = 48 rad → W = 432 J = ½ × 1.5 × 576 ✓.',
          'Hence: H = 36 N·m·s; ω = 24 rad s⁻¹.'],
        answer: 'H = 36 N·m·s; ω = 24 rad s⁻¹ (pin-check: pin_check_mech9 92ex L2q2)' },
      { q: 'A drum of I = 2.0 kg·m² (from rest) is driven by a 12 N·m couple for 3.0 s. Find the final angular speed.',
        solution: ['Split: the same fill-ledger as L2-2.',
          'Take: H = 12 × 3 = 36 N·m·s.',
          'So: ω = H/I = 36 / 2.0 = 18 rad s⁻¹.',
          'Check: α = M/I = 6 rad s⁻² constant → ω = αt = 18 ✓ — the Newton route agrees.',
          'Hence: ω = 18 rad s⁻¹.'],
        answer: 'ω = 18 rad s⁻¹ (pin-check: pin_check_mech9 92ex L2q3)' },
    ] },
    { level: 'L3', questions: [
      { q: 'Carts A (90 kg) and B (60 kg) roll coupled at 2.4 m s⁻¹ on a frictionless track; an internal spring separates them. After, A rides at 3.6 m s⁻¹ forward. Find B\'s speed and the KE change.',
        solution: ['Split: the horizontal ledger closes (no external force).',
          'Take: p_before = 150 × 2.4 = 360 N·s.',
          'So: 90 × 3.6 + 60 × v_B = 360 → v_B = (360 − 324)/60 = 0.6 m s⁻¹ forward.',
          'Check the energy honestly: K_before = ½ × 150 × 5.76 = 432 J; K_after = ½ × 90 × 12.96 + ½ × 60 × 0.36 = 583.2 + 10.8 = 594 J. The RISE of 162 J is the spring\'s release ✓.',
          'Hence: v_B = 0.6 m s⁻¹; ΔK = +162 J (the spring\'s own ledger).'],
        answer: 'v_B = 0.6 m s⁻¹; ΔK = +162 J (pin-check: pin_check_mech9 92ex L3q1)' },
      { q: 'A 5.5 kg rifle fires a 0.02 kg bullet at 380 m s⁻¹. Find the recoil speed.',
        solution: ['Split: pre-shot everything rests; the explosion is internal.',
          'Take: p_before = 0 = 0.02 × 380 + 5.5 × v_r (signs: the rifle recoils opposite).',
          'So: |v_r| = 7.6 / 5.5 = 1.3818 m s⁻¹.',
          'Check: K_after = ½ × 0.02 × 380² + ½ × 5.5 × 1.3818² = 1444 + 5.25 J — the powder\'s chemical ledger, priced ✓.',
          'Hence: recoil 1.3818 m s⁻¹ opposite the bullet.'],
        answer: 'v_r = 1.3818 m s⁻¹ (pin-check: pin_check_mech9 92ex L3q2)' },
    ] },
    { level: 'L4', questions: [
      { q: 'A turntable rider spins at 6 rad s⁻¹ with arms out (I = 2.0 kg·m²); pulling the arms in shrinks the inertia to 1.4 kg·m². Find the new spin and the KE change.',
        solution: ['Split: no external moment about the axle — the ledger closes.',
          'Take: H = 2.0 × 6 = 12 N·m·s, kept.',
          'So: ω_new = 12 / 1.4 = 8.5714 rad s⁻¹.',
          'Check the KE honestly: before ½ × 2.0 × 36 = 36 J; after ½ × 1.4 × 8.5714² = 51.43 J. The RISE of 15.43 J is the rider\'s own muscles working against the spin ✓.',
          'Hence: ω_new = 8.5714 rad s⁻¹; K rose 15.43 J — paid by the rider, priced by the audit.'],
        answer: 'ω_new = 8.5714 rad s⁻¹; ΔK = +15.43 J (pin-check: pin_check_mech9 92ex L4q1)',
        figures: [{ caption: 'The turntable variant: arms in, I shrinks 2.0 → 1.4, the spin rises to 8.5714 rad s⁻¹; the KE rise is the rider\'s muscle work.', svg: mech9BSol1() }] },
      { q: 'A clutch couples a disc (I = 0.9 kg·m², spinning at 12 rad s⁻¹) to a ring (I = 0.6 kg·m², at 4 rad s⁻¹) on one axle. Find the common final ω and the KE lost.',
        solution: ['Split: the clutch plates\' friction is internal; the axle carries no moment about itself.',
          'Take: H = 0.9 × 12 + 0.6 × 4 = 10.8 + 2.4 = 13.2 N·m·s.',
          'So: ω_common = 13.2 / (0.9 + 0.6) = 8.8 rad s⁻¹.',
          'Check the KE: before ½ × 0.9 × 144 + ½ × 0.6 × 16 = 64.8 + 4.8 = 69.6 J; after ½ × 1.5 × 77.44 = 58.08 J. The LOSS of 11.52 J is the plates\' slip heat ✓.',
          'Hence: ω = 8.8 rad s⁻¹; loss 11.52 J — the clutch-capture register.'],
        answer: 'ω = 8.8 rad s⁻¹; loss 11.52 J (pin-check: pin_check_mech9 92ex L4q2)' },
    ] },
    { level: 'L5', questions: [
      { q: 'A ball drops from 1.8 m and rebounds with e = 0.75. Find the rebound height and the impact/rebound speeds.',
        solution: ['Split: the ladder law e = √(h₁/h₀) reads backwards for heights.',
          'Take the impact speed: v_in = √(2 × 9.81 × 1.8) = 5.9427 m s⁻¹.',
          'So: v_out = e × v_in = 0.75 × 5.9427 = 4.457 m s⁻¹.',
          'Check: h₁ = v_out²/(2g) = 19.865/19.62 = 1.0125 m, and e = √(1.0125/1.8) = 0.75 ✓.',
          'Hence: h₁ = 1.0125 m; v_in = 5.9427, v_out = 4.457 m s⁻¹.'],
        answer: 'h₁ = 1.0125 m; v_in = 5.9427 m s⁻¹; v_out = 4.457 m s⁻¹ (pin-check: pin_check_mech9 92ex L5q1)' },
      { q: 'A 1.5 kg ball at 4 m s⁻¹ strikes a 2.5 kg ball at rest head-on with e = 0.6. Find both outgoing speeds and the KE loss.',
        solution: ['Split: two rows — momentum kept, restitution priced.',
          'Take momentum: 1.5 × 4 = 1.5 v_A + 2.5 v_B → 6 = 1.5 v_A + 2.5 v_B.',
          'So restitution: v_B − v_A = e × u = 0.6 × 4 = 2.4.',
          'Solve: substitute v_B = v_A + 2.4 → 6 = 4 v_A + 6 → v_A = 0, v_B = 2.4 m s⁻¹ — the striker stops DEAD.',
          'Check the KE: 12 J before → ½ × 2.5 × 5.76 = 7.2 J after; the loss 4.8 J (40 percent) is e\'s honest price ✓.',
          'Hence: v_A = 0; v_B = 2.4 m s⁻¹; loss 4.8 J.'],
        answer: 'v_A = 0; v_B = 2.4 m s⁻¹; loss 4.8 J (pin-check: pin_check_mech9 92ex L5q2)',
        figures: [{ caption: 'The two-body impact: the striker stops dead and the target leaves at 2.4 m s⁻¹; momentum kept, K down 4.8 J.', svg: mech9BSol2() }] },
    ] },
    { level: 'L6', questions: [
      { q: 'A 400 kg hammer drops 1.5 m onto a pile and drives it 0.12 m per blow against a constant resistance R. Price the fall, the impact and the drive — naming the engine for each leg.',
        solution: ['Split: three legs, three engines — the census relay.',
          'Take the fall (ENERGY): v = √(2gh) = √(2 × 9.81 × 1.5) = 5.4249 m s⁻¹.',
          'So the impact (IMPULSE): the hammer-pile contact conserves momentum through an unknowable pulse — no pulse shape needed, the outcome row is the ledger.',
          'The drive (WORK against resistance): the hammer\'s banked energy mgh = R × s → R = 400 × 9.81 × 1.5 / 0.12.',
          'Check: R = 5886 / 0.12 = 49,050 N — and the pile driver\'s plate would read exactly this average load ✓.',
          'Hence: v_impact = 5.4249 m s⁻¹; R = 49,050 N — energy for the fall, impulse for the instant, work for the drive.'],
        answer: 'v_impact = 5.4249 m s⁻¹; R = 49,050 N (pin-check: pin_check_mech9 92ex L6q1)' },
    ] },
  ] },
]

/* ==================== lesson export ==================== */
export const lessonMech902: Lesson = {
  id: 'mech-impulse-momentum',
  number: '9.2',
  title: 'Linear and Angular Impulse-Momentum',
  concepts: ['impulse', 'linear momentum', 'impulse-momentum theorem', 'angular impulse', 'angular momentum', 'conservation of momentum', 'rigid-body momentum', 'impact', 'coefficient of restitution', 'formulation census'],
  objectives: [
    'Read impulse as the F-t area and run the theorem J = m·Δv: the W1 catch priced J = 4 N·s and F_avg = 26.6667 N without ever recording the pulse.',
    'Price given force histories by their areas: the W2 ramp (F = 60t over 2 s) hands J = 120 N·s and the 40 kg cart reads v = 3 m s⁻¹ in one row.',
    'Carry the angular ledger ∫M dt = ΔH: the W3 flywheel\'s bank 75 N·m·s empties in t_stop = 12.5 s while the ramp area prices the swept θ = 187.5 rad — the identity H²/(2MI) verified.',
    'Run linear conservation with the honest KE audit: the W4 carts part at 1.8/4.8 m s⁻¹ with p = 600 N·s kept and the spring\'s 216 J release priced as the KE rise.',
    'Run angular conservation the same way: the W5 capture slows 9 → 8.30769 rad s⁻¹ with H = 10.8 kept and the inelastic loss −3.7385 J priced — the same audit ritual 8.2 taught.',
    'Price impacts by momentum plus restitution (e = √(h₁/h₀) = 0.8 on the drop; the two-body ledger 0.5/3.0 m s⁻¹ with the 11.25 J loss) and close the formulation census: the L6 hammer-pile relay — energy for the fall, impulse for the instant, work-resistance R = 49,050 N for the drive.',
  ],
  prerequisites: ['mech-angular-momentum-gyroscopic-glimpse', 'mech-kinetic-diagram-free-body'],
  sources: ['ncert-keph105-work-energy-power', 'hibbeler-14e-dynamics', 'beer-johnston-dynamics'],
  blocks: [...openingBlocks902, ...sec1Blocks902, ...sec2Blocks902, ...sec3Blocks902, ...sec4Blocks902, ...sec5Blocks902, ...sec6Blocks902, ...termsBlocks902, ...formulaBlocks902, ...quizBlocks902, ...exerciseBlocks902],
}

export const chapter9: Chapter = {
  number: 9,
  slug: 'work-energy-and-impulse',
  title: 'Work, Energy and Impulse-Momentum',
  summary:
    'The energy formulation — work of a force and a couple, kinetic energy of bodies in plane motion, conservative forces and potential energy, conservation of energy and the work-energy relation — and the impulse-momentum formulation, linear and angular, impact of rigid bodies included. The formulation census the GATE register names: when each engine is the honest tool.',
  status: 'complete',
  lessons: [lessonMech901, lessonMech902],
  plannedLessons: [],
}
