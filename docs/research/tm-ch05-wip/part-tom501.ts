import type { Block, Lesson } from '../../../src/data/library/types'

// seat 5.1 (tom501), ENG RUN 45 — theory-of-machines ch.5 'Toothed
// Gearing', the whole-chapter open. Orchestrator direct-write on the
// banked spec (spec-tom501.md) after the wave died empty (3 launches —
// the RUN 41/42/43/44 degraded-gateway law held a fifth cycle) and the
// NINTH recycle was ridden mid-seat (the tree rolled back to abecc725
// erasing the pull + bank commit locally — all safe on GitHub 823ff516;
// restored ff, pin_check_tm5 re-run green on the restored tree). Every
// number rides scripts/pin_check_tm5.py (77 checks, 0 FAILURES) at engine
// truth exactly, SOURCE_LOG key eng-tm-ch05-ground. Helper family tomP
// (c501, f501). STUDY-NEVER-REPRODUCE absolute: the SPUR-PAIR register is
// OURS, the exposition and every drawing are ours.

// ------------------------------------------------------------------
// helper family tomP — palette c501, font f501 (seat 5.1 only)
// ------------------------------------------------------------------
const c501 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#315f5c', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff' }
const f501 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomPSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomPTxt = (x: number, y: number, s: string, size = 13, color = c501.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f501}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomPLine = (x1: number, y1: number, x2: number, y2: number, color = c501.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomPCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c501.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomPDot = (x: number, y: number, color = c501.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomPArrow = (x1: number, y1: number, x2: number, y2: number, color = c501.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomPLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomPHalo = (x: number, y: number, s: string, size = 13, color = c501.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f501}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// the SPUR-PAIR register (ours): m = 5 mm, t = 20 / T = 40, phi = 20 deg,
// omega1 = 20 rad s^-1 carried from the engine line. All numbers are
// pin_check_tm5 truth (77 checks, 0 FAILURES).
const M501 = 5.0
const PHI501 = Math.PI / 9.0 // 20 deg
const T501 = 20, TW501 = 40
const R501 = (M501 * T501) / 2, RW501 = (M501 * TW501) / 2
const RB501 = R501 * Math.cos(PHI501), RBW501 = RW501 * Math.cos(PHI501)

// ------------------------------------------------------------------
// body figure 1 — friction wheels fail, teeth hold
// ------------------------------------------------------------------
const tomPF1 = (): string => {
  const g: string[] = []
  g.push(tomPTxt(400, 24, 'FRICTION WHEELS SLIP EXACTLY WHEN THE LOAD BITES — TEETH DO NOT', 11.5, c501.ink))
  const lcx = 190, rcx = 330, cy = 165, rr = 62
  g.push(tomPCirc(lcx, cy, rr, c501.panel, c501.ink, 2.4))
  g.push(tomPCirc(rcx, cy, rr, '#eef2f6', c501.ink, 2.4))
  g.push(tomPDot(lcx, cy, c501.ink, 3.5))
  g.push(tomPDot(rcx, cy, c501.ink, 3.5))
  g.push(tomPHalo(lcx, cy - rr - 10, 'driver, 20 rad s⁻¹', 11, c501.ink))
  g.push(tomPArrow(rcx + rr - 12, cy - 38, rcx + rr + 22, cy - 52, c501.red, 2.8))
  g.push(tomPHalo(rcx + 44, cy - 66, 'load bite', 10.5, c501.red))
  g.push(tomPHalo(260, cy + rr + 16, 'creeps at 0.92 of the honest ratio', 10.5, c501.red))
  g.push(tomPTxt(260, 42, 'A', 13, c501.mid, 'middle', '700'))
  const l2 = 520, r2 = 660, rr2 = 62
  const teeth = 12
  const ring = (cx: number, phase: number): string => {
    let s = ''
    for (let i = 0; i < teeth; i++) {
      const a = (2 * Math.PI * i) / teeth + phase
      const a2 = a + Math.PI / teeth
      s += tomPLine(cx + (rr2 - 6) * Math.cos(a), cy + (rr2 - 6) * Math.sin(a), cx + (rr2 + 7) * Math.cos(a2), cy + (rr2 + 7) * Math.sin(a2), c501.ink, 2.2)
    }
    return s
  }
  g.push(tomPCirc(l2, cy, rr2 - 6, c501.panel, c501.ink, 2.4))
  g.push(ring(l2, 0))
  g.push(tomPCirc(r2, cy, rr2 - 6, '#eef2f6', c501.ink, 2.4))
  g.push(ring(r2, Math.PI / teeth))
  g.push(tomPTxt(590, 42, 'B', 13, c501.mid, 'middle', '700'))
  g.push(tomPHalo(590, cy + rr2 + 16, 'the mesh engages tooth by tooth — no slip, ever', 10.5, c501.tealInk))
  g.push(tomPArrow(r2 + rr2 - 6, cy - 30, r2 + rr2 + 26, cy - 44, c501.teal, 2.8))
  g.push(tomPHalo(r2 + 40, cy - 58, 'load carried', 10.5, c501.tealInk))
  g.push(tomPLine(420, 60, 420, 258, c501.sep, 1.4))
  g.push(tomPTxt(400, 288, 'fig 5.1.1 — the gear-drive case: contact that cannot slide out of engagement', 11, c501.mid))
  return tomPSvg(800, 300, 'Friction wheels versus toothed wheels', g.join(''))
}

// ------------------------------------------------------------------
// body figure 2 — the law of gearing: the common normal must pass through P
// ------------------------------------------------------------------
const tomPF2 = (): string => {
  const g: string[] = []
  g.push(tomPTxt(400, 24, 'THE LAW OF GEARING: THE COMMON NORMAL AT CONTACT MUST PASS THROUGH THE PITCH POINT', 11.5, c501.ink))
  const o1x = 150, o2x = 530, cy = 170, rp = 92, rwp = 184
  const px = o1x + rp
  g.push(tomPCirc(o1x, cy, rp, 'none', c501.ink, 2.2))
  g.push(tomPCirc(o2x, cy, rwp, 'none', c501.ink, 2.2))
  g.push(tomPLine(o1x, cy, o2x, cy, c501.sep, 1.4, '4 4'))
  g.push(tomPDot(o1x, cy, c501.ink, 3.5))
  g.push(tomPDot(o2x, cy, c501.ink, 3.5))
  g.push(tomPHalo(o1x, cy + 16, 'O₁', 12, c501.ink))
  g.push(tomPHalo(o2x, cy + 16, 'O₂', 12, c501.ink))
  const qy = cy - 58
  const qx = px
  g.push(tomPDot(px, cy, c501.teal, 5))
  g.push(tomPHalo(px + 26, cy + 6, 'P (pitch point)', 11, c501.tealInk))
  g.push(tomPDot(qx, qy, c501.teal, 4.5))
  g.push(tomPHalo(qx - 44, qy - 10, 'contact Q', 10.5, c501.tealInk))
  g.push(tomPLine(qx, qy, px, cy, c501.teal, 2.6))
  g.push(tomPHalo(qx - 70, (qy + cy) / 2 + 8, 'normal through P — ratio honest', 10.5, c501.tealInk))
  g.push(tomPTxt(330, 42, 'A — the law obeyed', 11.5, c501.tealInk, 'middle', '700'))
  const q2y = cy - 64, q2x = px + 46
  g.push(tomPDot(q2x, q2y, c501.red, 4.5))
  g.push(tomPHalo(q2x + 40, q2y - 10, "contact Q'", 10.5, c501.red))
  const nEndX = q2x - 88, nEndY = q2y + 96
  g.push(tomPLine(q2x + 40, q2y - 40, nEndX, nEndY, c501.red, 2.4))
  g.push(tomPDot(nEndX, nEndY, c501.red, 3.5))
  g.push(tomPHalo(nEndX - 52, nEndY + 8, 'normal misses P', 10.5, c501.red))
  g.push(tomPHalo(px, cy + 30, 'P', 11, c501.ink))
  g.push(tomPTxt(560, 42, 'B — the law broken', 11.5, c501.red, 'middle', '700'))
  g.push(tomPTxt(400, 296, 'fig 5.1.2 — the ratio stays constant only when every contact normal crosses the line of centres at the same fixed P', 11, c501.mid))
  return tomPSvg(800, 310, 'The law of gearing geometry', g.join(''))
}

// ------------------------------------------------------------------
// body figure 3 — the involute construction on our base circle
// ------------------------------------------------------------------
const tomPF3 = (): string => {
  const g: string[] = []
  g.push(tomPTxt(400, 24, 'THE INVOLUTE: A TAUT STRING UNWINDING FROM THE BASE CIRCLE (rb = 46.985 mm)', 11.5, c501.ink))
  const cx = 240, cy = 178, sc = 2.35, rb = RB501
  const P = (th: number): [number, number] => {
    const x = rb * (Math.sin(th) - th * Math.cos(th))
    const y = rb * (Math.cos(th) + th * Math.sin(th))
    return [cx + x * sc, cy - y * sc]
  }
  g.push(tomPCirc(cx, cy, rb * sc, c501.panel, c501.ink, 2.2))
  g.push(tomPHalo(cx, cy + 4, 'base circle', 10.5, c501.ink))
  const pts: string[] = []
  for (let th = 0; th <= 1.25; th += 0.025) {
    const [x, y] = P(th)
    pts.push(`${x.toFixed(2)},${y.toFixed(2)}`)
  }
  g.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c501.teal}" stroke-width="3" stroke-linecap="round"/>`)
  for (const th of [0.35, 0.75, 1.15]) {
    const [x, y] = P(th)
    const tx = cx + rb * Math.cos(th) * sc
    const ty = cy - rb * Math.sin(th) * sc
    g.push(tomPLine(tx, ty, x, y, c501.amber, 1.8))
    g.push(tomPDot(tx, ty, c501.amber, 3))
    g.push(tomPDot(x, y, c501.teal, 3.2))
  }
  g.push(tomPHalo(cx + rb * sc + 30, cy - 14, 'tangent point', 10, c501.amber, 'middle'))
  g.push(tomPHalo(520, 110, 'the string stays taut', 11.5, c501.tealInk, 'middle'))
  g.push(tomPHalo(520, 128, 'and perpendicular to the', 11.5, c501.tealInk, 'middle'))
  g.push(tomPHalo(520, 146, 'curve at every point', 11.5, c501.tealInk, 'middle'))
  g.push(tomPHalo(520, 184, 'traced curve = the tooth flank', 11, c501.ink, 'middle'))
  g.push(tomPDot(cx, cy, c501.ink, 3.5))
  g.push(tomPTxt(400, 296, 'fig 5.1.3 — the involute of our register: unwind length rb·θ, trace point at (x, y) computed exactly', 11, c501.mid))
  return tomPSvg(800, 310, 'Involute construction', g.join(''))
}

// ------------------------------------------------------------------
// body figure 4 — the line of action: common tangent to both base circles
// ------------------------------------------------------------------
const tomPF4 = (): string => {
  const g: string[] = []
  g.push(tomPTxt(400, 24, 'THE LINE OF ACTION — COMMON TANGENT TO BOTH BASE CIRCLES, THROUGH THE PITCH POINT', 11.5, c501.ink))
  const cy = 168, o1x = 210, o2x = 550, sc = 1.55
  const r1 = RB501 * sc, r2 = RBW501 * sc
  const aPx = o1x + R501 * sc, aPy = cy
  g.push(tomPCirc(o1x, cy, r1, 'none', c501.ink, 2.2))
  g.push(tomPCirc(o2x, cy, r2, 'none', c501.ink, 2.2))
  g.push(tomPHalo(o1x, cy - r1 - 10, 'pinion base 46.985', 10.5, c501.ink, 'middle'))
  g.push(tomPHalo(o2x, cy - r2 - 10, 'wheel base 93.969', 10.5, c501.ink, 'middle'))
  const dx = Math.sin(PHI501), dy = -Math.cos(PHI501)
  const L1 = 132, L2 = 148
  const xA = aPx - dx * L1, yA = aPy - dy * L1
  const xB = aPx + dx * L2, yB = aPy + dy * L2
  g.push(tomPLine(xA, yA, xB, yB, c501.teal, 2.8))
  g.push(tomPDot(aPx, aPy, c501.teal, 5))
  g.push(tomPHalo(aPx + 4, aPy + 22, 'P', 12, c501.tealInk))
  g.push(tomPHalo(150, 262, 'PM = 17.101 mm', 10.5, c501.amber, 'middle'))
  g.push(tomPHalo(646, 96, 'PN = 34.202 mm', 10.5, c501.amber, 'middle'))
  g.push(tomPHalo(400, 264, 'NM = PN + PM = 51.303 mm — the full pressure line', 11, c501.tealInk, 'middle'))
  g.push(tomPTxt(400, 294, 'fig 5.1.4 — one fixed line carries every contact: the involute signature, with φ = 20° set by the pair', 11, c501.mid))
  return tomPSvg(800, 306, 'The line of action', g.join(''))
}

// ------------------------------------------------------------------
// body figure 5 — the involute function inv a = tan a - a
// ------------------------------------------------------------------
const tomPF5 = (): string => {
  const g: string[] = []
  g.push(tomPTxt(400, 24, 'THE INVOLUTE FUNCTION inv α = tan α − α (α IN RADIANS)', 11.5, c501.ink))
  const x0 = 110, y0 = 236, w = 560, h = 170
  const maxA = 0.5
  const fx = (a: number): number => x0 + (a / maxA) * w
  const fy = (v: number): number => y0 - (v / 0.28) * h
  g.push(tomPLine(x0, y0, x0 + w, y0, c501.ink, 2))
  g.push(tomPLine(x0, y0, x0, y0 - h - 14, c501.ink, 2))
  const pts: string[] = []
  for (let a = 0.02; a <= maxA; a += 0.004) {
    pts.push(`${fx(a).toFixed(1)},${fy(Math.tan(a) - a).toFixed(1)}`)
  }
  g.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c501.teal}" stroke-width="3"/>`)
  const a20 = (20 * Math.PI) / 180, a145 = (14.5 * Math.PI) / 180
  g.push(tomPDot(fx(a20), fy(Math.tan(a20) - a20), c501.amber, 4.5))
  g.push(tomPHalo(fx(a20), fy(Math.tan(a20) - a20) + 22, '20°: 0.014904', 10.5, c501.amber, 'middle'))
  g.push(tomPDot(fx(a145), fy(Math.tan(a145) - a145), c501.orange, 4.5))
  g.push(tomPHalo(fx(a145), fy(Math.tan(a145) - a145) - 12, '14½°: 0.005545', 10.5, c501.orange, 'middle'))
  g.push(tomPHalo(fx(maxA) - 10, y0 + 16, '28.6°', 10.5, c501.mid, 'middle'))
  g.push(tomPHalo(x0 - 34, fy(0.25), '0.25', 10.5, c501.mid, 'middle'))
  g.push(tomPHalo(430, 60, 'the bookkeeping dollar of tooth geometry —', 11.5, c501.tealInk, 'middle'))
  g.push(tomPHalo(430, 78, 'small at working angles, growing fast beyond', 11.5, c501.tealInk, 'middle'))
  g.push(tomPTxt(400, 294, 'fig 5.1.5 — inv α priced across the working band; our two systems sit at its gentle foot', 11, c501.mid))
  return tomPSvg(800, 306, 'The involute function', g.join(''))
}

// ------------------------------------------------------------------
// body figure 6 — centre-distance insensitivity
// ------------------------------------------------------------------
const tomPF6 = (): string => {
  const g: string[] = []
  g.push(tomPTxt(400, 24, 'STRETCH THE CENTRE DISTANCE 6 PERCENT — THE RATIO STILL READS 2.000', 11.5, c501.ink))
  const cy = 158
  const sc = 1.05
  const o1 = 150, o2 = 150 + 150 * sc
  g.push(tomPCirc(o1, cy, RB501 * sc, 'none', c501.ink, 2))
  g.push(tomPCirc(o2, cy, RBW501 * sc, 'none', c501.ink, 2))
  g.push(tomPHalo(o1, cy - RB501 * sc - 8, 'rb 46.985', 10, c501.ink, 'middle'))
  g.push(tomPHalo(o2, cy - RBW501 * sc - 8, 'Rb 93.969', 10, c501.ink, 'middle'))
  g.push(tomPHalo((o1 + o2) / 2, cy + RB501 * sc + 26, 'a = 150 → ratio 2.000', 11, c501.tealInk, 'middle'))
  const s2 = 1.42
  const u1 = 150, u2 = 150 + 159 * s2
  g.push(tomPCirc(u1, cy, RB501 * s2, 'none', c501.orange, 2))
  g.push(tomPCirc(u2, cy, RBW501 * s2, 'none', c501.orange, 2))
  g.push(tomPHalo(u1, cy + RB501 * s2 + 16, 'rb unchanged', 10, c501.orange, 'middle'))
  g.push(tomPHalo(u2 - RBW501 * s2 - 34, cy - RBW501 * s2 - 8, 'Rb unchanged', 10, c501.orange, 'middle'))
  g.push(tomPHalo((u1 + u2) / 2, cy - RBW501 * s2 - 8, 'a = 159 → ratio still 2.000', 11, c501.orange, 'middle'))
  g.push(tomPTxt(400, 294, 'fig 5.1.6 — the ratio rides the BASE radii: rb/Rb = 0.5 at every centre distance; only φ and the pressure line move', 11, c501.mid))
  return tomPSvg(800, 306, 'Centre-distance insensitivity', g.join(''))
}

// ------------------------------------------------------------------
// solution figure s1 — the sliding-velocity law line (L3 flagship)
// ------------------------------------------------------------------
const tomPS1 = (): string => {
  const g: string[] = []
  g.push(tomPTxt(400, 24, 'SOL. — THE SLIDING LAW vs = (ω₁ + ω₂)·QP IS LINEAR IN THE CONTACT POSITION', 11.5, c501.ink))
  const x0 = 140, y0 = 232, w = 520, h = 168
  const qMin = -17.101, qMax = 12.646
  const fx = (q: number): number => x0 + ((q - qMin) / (qMax - qMin)) * w
  const fy = (v: number): number => y0 - (v / 0.45) * h
  g.push(tomPLine(x0, y0, x0 + w, y0, c501.ink, 2))
  g.push(tomPLine(fx(0), y0, fx(0), y0 - h - 16, c501.sep, 1.6, '5 4'))
  g.push(tomPHalo(fx(0), y0 - h - 24, 'P: vs = 0 — pure roll', 10.5, c501.tealInk, 'middle'))
  const pts: string[] = []
  for (let q = qMin; q <= qMax; q += 0.5) {
    pts.push(`${fx(q).toFixed(1)},${fy(30 * q / 1000).toFixed(1)}`)
  }
  g.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c501.teal}" stroke-width="3"/>`)
  g.push(tomPDot(fx(qMax), fy(0.379), c501.amber, 4.5))
  g.push(tomPHalo(fx(qMax) - 10, fy(0.379) - 10, 'K: 0.379 m s⁻¹', 10.5, c501.amber, 'middle'))
  g.push(tomPDot(fx(qMin), fy(0.344), c501.orange, 4.5))
  g.push(tomPHalo(fx(qMin) + 62, fy(0.344) + 18, 'L: 0.344 m s⁻¹', 10.5, c501.orange, 'middle'))
  g.push(tomPHalo(x0 + w / 2, y0 + 20, 'QP, mm  (wheel side ← → pinion side)', 10.5, c501.mid, 'middle'))
  g.push(tomPTxt(400, 294, 'fig s1 — the V-law: zero at the pitch point, linear both legs, the approach tip sliding faster (0.379 > 0.344)', 11, c501.mid))
  return tomPSvg(800, 306, 'Sliding velocity law', g.join(''))
}

// ------------------------------------------------------------------
// solution figure s2 — the base-ratio proof diagram (L5 flagship)
// ------------------------------------------------------------------
const tomPS2 = (): string => {
  const g: string[] = []
  g.push(tomPTxt(400, 24, 'SOL. — WHY THE RATIO RIDES THE BASE RADII AND NOTHING ELSE', 11.5, c501.ink))
  const cy = 160, o1 = 160, o2 = 560, sc = 1.15
  g.push(tomPCirc(o1, cy, RB501 * sc, 'none', c501.ink, 2.2))
  g.push(tomPCirc(o2, cy, RBW501 * sc, 'none', c501.ink, 2.2))
  g.push(tomPCirc(o1, cy, R501 * sc, 'none', c501.sep, 1.4, '6 5'))
  g.push(tomPCirc(o2, cy, RW501 * sc, 'none', c501.sep, 1.4, '6 5'))
  g.push(tomPDot(o1, cy, c501.ink, 3.5))
  g.push(tomPDot(o2, cy, c501.ink, 3.5))
  const px = o1 + R501 * sc
  g.push(tomPDot(px, cy, c501.teal, 5))
  g.push(tomPHalo(px + 2, cy + 20, 'P', 12, c501.tealInk))
  g.push(tomPLine(o1, cy, o2, cy, c501.sep, 1.3, '4 4'))
  const dx = Math.sin(PHI501), dy = -Math.cos(PHI501)
  g.push(tomPLine(px - dx * 118, cy - dy * 118, px + dx * 132, cy + dy * 132, c501.teal, 2.6))
  g.push(tomPHalo(250, 60, 'ratio = Rb/rb = 93.969/46.985 = 2.000', 11.5, c501.tealInk, 'middle'))
  g.push(tomPHalo(250, 78, 'at ANY centre distance a — the mesh', 11, c501.ink, 'middle'))
  g.push(tomPHalo(250, 94, 'cannot tell how far apart the reels sit', 11, c501.ink, 'middle'))
  g.push(tomPHalo(620, 250, 'solid: base circles (the law)', 10.5, c501.ink, 'middle'))
  g.push(tomPHalo(620, 268, 'dashed: pitch circles (the bookkeeping)', 10.5, c501.mid, 'middle'))
  g.push(tomPTxt(400, 294, 'fig s2 — the base circles are the ratio; the pitch circles are its bookkeeping shadow', 11, c501.mid))
  return tomPSvg(800, 306, 'Base-ratio proof', g.join(''))
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonTom501: Lesson = {
  id: 'tom-gearing-law-involute',
  number: '5.1',
  title: 'The Law of Gearing and the Involute',
  concepts: [
    'law of gearing',
    'pitch point and conjugate profiles',
    'involute of a circle',
    'base circle',
    'line of action',
    'pressure angle',
    'involute function',
    'centre-distance insensitivity',
  ],
  objectives: [
    'state the law of gearing in both its kinematic and its geometric form',
    'construct the involute of a circle and price the involute function at working angles',
    'read the line of action as the common tangent of two base circles',
    'prove the velocity ratio is centre-distance-proof from the base-circle radii',
  ],
  prerequisites: ['tom-cam-pressure-angle-undercutting'],
  sources: [
    'khurmi-gupta-theory-of-machines-ch12',
    'khk-involute-gear-reference',
    'wikipedia-involute-gear',
    'gate-2026-me-syllabus',
  ],
  blocks: [
    { kind: 'para', text: 'Two smooth discs pressed against each other transmit rotation by friction alone, and they do it beautifully right up to the moment the load arrives. The instant torque rises, the driven disc needs more grip than the contact can supply, the contact lets go a little, and the driven wheel falls behind the ratio the driver dictated. The failure is not gradual — it is structural: nothing in a friction drive forces the two surfaces to advance together, so every demand heavier than the friction budget is paid in slip. The gear drive answers with geometry. Cut teeth into the rims so that the material of one wheel physically reaches into the space between the teeth of the other, and the drive stops being a prayer about friction and becomes a positive engagement: tooth pushes tooth, and the ratio is carried by metal instead of hope.' },
    { kind: 'figure', caption: 'fig 5.1.1 — friction wheels slip under load; the toothed pair cannot, because the mesh engages tooth by tooth.', svg: tomPF1() },
    { kind: 'para', text: 'But metal-to-metal engagement raises its own question, and it is the question this whole chapter turns on. Teeth are curved profiles, and two curved profiles touch at a point, not along a line. At that single point of contact, what guarantees that the driven wheel advances at exactly the ratio the design promises — not approximately, not on average, but instant by instant through the whole mesh? The answer is one of the most beautiful constraints in machine kinematics, and everything else in gearing is either its statement, its proof, or its exploitation.' },
    { kind: 'heading', text: 'The law of gearing' },
    { kind: 'para', text: 'The law of gearing says: the angular velocity ratio between two meshing gears must remain constant throughout the mesh. Not on average — at every instant. If the ratio wobbles even slightly between the moment a pair of teeth comes into engagement and the moment it leaves, the driven wheel is alternately accelerated and retarded within each tooth period, and the wobble shows up as vibration, noise, and wear on everything downstream. A gear pair that averaged a perfect 2:1 but oscillated about it would still be a failed gear pair. Constancy is the product; everything else is the manufacturing plan.' },
    { kind: 'para', text: 'The law has a geometric form, and the geometric form is what we can actually design to. Call the point where the line of centres carries the meshing geometry the pitch point P — for two pitch circles rolling together, P is the tangency point itself. The geometric law reads: the common normal to the two tooth profiles at their point of contact must always pass through the pitch point. Why this must be so is worth one careful breath: two rigid profiles in contact cannot penetrate, so their velocities along the common normal at the contact point must agree. Project the two wheel rotations onto that normal. If the normal passes through P, the projection of wheel 1 is ω₁ times one fixed lever and the projection of wheel 2 is ω₂ times the matching lever — and because P sits between the centres, those two levers keep the same ratio for as long as the normal keeps crossing the line of centres at the same fixed point. The moment the normal crosses the line of centres anywhere else, the projection ratio changes, and the driven wheel wobbles within the tooth period.' },
    { kind: 'figure', caption: 'fig 5.1.2 — the law in pictures: a contact normal through P carries the ratio honestly; a normal that misses P breaks it.', svg: tomPF2() },
    { kind: 'callout', tone: 'theorem', title: 'The two forms of the law', text: 'Kinematic form: ω₁/ω₂ is constant through the mesh. Geometric form: the common normal at every contact point passes through the pitch point. The geometric form is the design tool — we choose tooth profiles so that their contact normals cannot help but cross the line of centres at one fixed point, and constancy of the ratio follows for free.' },
    { kind: 'para', text: 'Profile pairs that satisfy the law are called conjugate. Here is the liberating surprise: conjugate pairs are infinite. For any curve you care to draw as the driving profile, there exists a matching profile that conjugates with it — the law does not care about beauty, only about the normal geometry. But infinite freedom is not free practicality. Most conjugate pairs are bespoke: change the tooth count or the centre distance and you must re-derive the partner profile from scratch, tooth by tooth, pair by pair. Real gearing standardised on exactly two families — cycloidal teeth, the old clock-and-watch tradition, and involute teeth, the modern default that this register uses. The rest of this seat is the story of why the involute won so completely that the word gear tooth now implicitly means its profile.' },
    { kind: 'para', text: 'The law\'s geometric form also explains why gearing took so long to get right, and that history earns its keep in the design mind. Any pair of curved profiles meets at a point, and the common normal there is whoever\'s geometry happens to be touching — so a profile family that does not BUILD the pitch-point crossing into its construction can only satisfy the law at the one position its designer measured. The cycloidal family threads the needle honestly — its rolling-circle construction forces each contact normal through P — but at the price of the wandering pressure line and the exact rolling circles. The involute family ends the negotiation: the normal IS a fixed line, and the pitch-point crossing is not a condition it strives for but a fact it cannot avoid. When a design\'s central constraint becomes a construction\'s automatic by-product, the whole industry changes — which is precisely what the involute did to gearing.' },
    { kind: 'heading', text: 'The pitch-point proof, priced' },
    { kind: 'para', text: 'Before we build the involute, watch what the law does with numbers we already own. Our register carries a single-reduction spur pair straight off the engine train of the previous chapters: a pinion of 20 teeth at ω₁ = 20 rad s⁻¹ driving a wheel of 40 teeth, module m = 5 mm, pressure angle φ = 20°. The pinion pitch radius is r = mt/2 = 50 mm and the wheel pitch radius is R = mT/2 = 100 mm — the 1:2 ratio of the tooth counts written directly into the rolling circles. The centre distance is a = r + R = 150 mm. At the pitch point the two circles roll without slip, so the pitch-line velocity is v = ω₁·r = 20 × 0.05 = 1.0 m s⁻¹, and the wheel makes the same velocity honest at its larger radius: ω₂ = v/R = 1.0/0.1 = 10 rad s⁻¹. The tooth counts, the radii and the rates all read the same 2:1 — that is what a well-posed register looks like, and the engine has checked every one of those identities at double precision before a word of this page was written.' },
    { kind: 'para', text: 'Now the sliding price. Pure rolling happens only at the pitch point. Everywhere else along the mesh the two profiles are in sliding contact — the tooth surfaces rub as they push — and the sliding velocity obeys a law worth memorising in one line: vs = (ω₁ + ω₂)·QP, where QP is the distance from the contact point Q to the pitch point P measured along the common tangent, and the sum takes the plus sign for external gears (the minus sign belongs to internal gears, where the rims run the same way). Our pair sums to ω₁ + ω₂ = 30 rad s⁻¹, so the sliding velocity is simply 30·QP — zero at P, growing linearly toward the tips. The engine prices the two ends: at the engagement tip K the contact sits 12.646 mm from P and slides at 0.379 m s⁻¹; at the disengagement tip L it sits 11.490 mm from P and slides at 0.344 m s⁻¹. The approach leg slides faster than the recess leg — one of those small honest asymmetries that separate real lubrication design from textbook sketches.' },
    { kind: 'callout', tone: 'insight', title: 'Where the friction fee lives', text: 'The pitch point is the only instant of pure rolling in the whole mesh; every other contact position carries a sliding bill of 30·QP metres per second per metre of offset. This linear law is why lubricant is a structural part of a gearbox and not an accessory: the oil film is what the sliding fee is paid into.' },
    { kind: 'para', text: 'Read the sliding law\'s two ends against each other, because the asymmetry is information. The engagement tip K (12.646 mm out on the wheel side) carries the run\'s maximum fee, 0.379 m s⁻¹, because the wheel\'s full-depth addendum reaches farther across the pressure line than the pinion\'s does — the approach window KP is the longer leg. The disengage tip L carries 0.344 m s⁻¹. The difference is only 0.035 m s⁻¹, but it is SYSTEMATIC: every external pair with standard addenda pays a slightly heavier fee arriving than leaving. Lubrication studies that average the window lose exactly this asymmetry — and the scuffing that begins near engagement tips is the diagnostic that reads it back.' },
    { kind: 'heading', text: 'The involute construction' },
    { kind: 'para', text: 'Take a circle — any circle — and imagine a string wound taut around it. Grab the string\'s end, keep it taut, and unwind. The curve the end traces in space is the involute of the circle. That is the entire construction: the string stays straight and taut, the unwound portion stays tangent to the circle at the point where it leaves the reel, and its length equals the arc already unwound. For gearing the circle is the base circle, and it is not an input you choose freely — it is the pitch circle shortened by the pressure angle: rb = r·cos φ. Our pinion\'s base circle measures rb = 50 × cos 20° = 46.985 mm; the wheel\'s is Rb = 100 × cos 20° = 93.969 mm. The pressure angle, seen from the construction side, is the angle between the string and the tangent to the pitch circle — the obliquity at which the drive pushes.' },
    { kind: 'figure', caption: 'fig 5.1.3 — the involute of our register\'s base circle, traced from the parametric equations with the taut-string positions drawn.', svg: tomPF3() },
    { kind: 'para', text: 'The construction converts to coordinates exactly, and the exactness matters because every tooth we ever cut is a number first and a shape second. With θ the roll angle in radians, the involute point is x = rb(sin θ − θ cos θ), y = rb(cos θ + θ sin θ) — the first term of each product is where the string\'s tangent point sits, the second is the unwound length rb·θ laid along the tangent. The figure traces this parametric curve for our 46.985 mm base circle; three amber string positions show the tangent-and-tilt anatomy at roll angles 0.35, 0.75 and 1.15 rad. Note what the curve does: it starts on the base circle itself and spirals gently outward, always bending away from the direction of rotation. The portion of that spiral outside the base circle is the usable flank; there is no involute inside the reel, a fact that will price the interference story in seat 5.2.' },
    { kind: 'derivation', title: 'The involute function inv α — the geometry\'s bookkeeping dollar', statement: 'the involute of our base circle, parameterised by the roll angle, and the wrap it accumulates at the working pressure angles.', steps: [
      { label: 'Define the roll geometry', formula: 'x = r_b(\\sin\\theta - \\theta\\cos\\theta), \\quad y = r_b(\\cos\\theta + \\theta\\sin\\theta)', explanation: 'the traced point with the reel at the origin, θ in radians, rb the base radius. The string\'s tangent point and the unwound length both ride on θ.' },
      { label: 'Read the tangent direction', formula: '\\alpha = \\theta', explanation: 'the pressure angle at the traced point equals the roll angle — the string\'s obliquity grows exactly as fast as the unwinding. This identity is the involute\'s working secret: one parameter prices the whole profile.' },
      { label: 'Price the wrap', formula: '\\operatorname{inv}\\alpha = \\tan\\alpha - \\alpha', explanation: 'the involute function: the difference between the tangent of the pressure angle and the angle itself, in radians. It measures how far the profile has wrapped around its own base circle — the standard bookmark of gear geometry.' },
      { label: 'Evaluate at our register', formula: '\\operatorname{inv} 20^\\circ = 0.014904, \\qquad \\operatorname{inv} 14.5^\\circ = 0.005545', explanation: 'both tiny — at working angles the function sits at the gentle foot of its curve. Every catalogue calculation and cutting table leans on these two numbers.' },
    ], result: 'inv α = tan α − α with α in radians; 0.014904 at 20° and 0.005545 at 14½° — the geometry\'s bookkeeping dollar.' },
    { kind: 'figure', caption: 'fig 5.1.5 — inv α across the working band: our two systems at 0.014904 and 0.005545.', svg: tomPF5() },
    { kind: 'heading', text: 'The line of action' },
    { kind: 'para', text: 'Now put two involutes in mesh and watch the law enforce itself. The contact between two mating involute flanks always lies on the common tangent to the two base circles — the string of one reel presses against the string of the other along the same straight line. That line is the line of action, also called the pressure line, and it has three properties worth engraving. First, it passes through the pitch point P, which is exactly the law of gearing\'s geometric demand — the involute cannot violate the law if it tried. Second, it is FIXED: unlike cycloidal teeth, whose contact normals swing from instant to instant, the involute\'s entire mesh plays out along one unchanging straight line. Third, its total length between the two base-circle tangent points is NM = a·sin φ, because each base radius is the pitch radius times cos φ and the geometry resolves to one clean product. Our register: NM = 150 × sin 20° = 51.303 mm, split into PN = R·sin φ = 34.202 mm on the wheel side and PM = r·sin φ = 17.101 mm on the pinion side — and the identity NM = PN + PM closes to the millimetre.' },
    { kind: 'figure', caption: 'fig 5.1.4 — the line of action: one fixed pressure line for the whole mesh, split PN + PM by the pitch point.', svg: tomPF4() },
    { kind: 'callout', tone: 'insight', title: 'The bearing-load gift', text: 'Because the line of action never moves, the force that one tooth exerts on another always points along the same fixed direction. The shaft bearings feel a thrust of constant orientation — a steadiness nothing else in the gearbox takes for granted. The cycloidal mesh, whose normals swing through the cycle, feeds its bearings a rotating load component and pays for it in support design.' },
    { kind: 'para', text: 'The pressure angle deserves its honest introduction here, because it is the pair\'s personality setting. φ is fixed for the pair — 20° in our register, the modern default — and it sets everything at once: the base circles (rb = r cos φ), the length of the pressure line (a sin φ), the fraction of the tooth thickness that carries load against the fraction that slides, and the minimum tooth count the interference floor will demand in the next seat. A bigger φ buys a stiffer, stubbier tooth and a shorter mesh; a smaller φ buys longer engagement and thinner obliquity. The standard systems sit at 14½° (the old composite heritage) and 20° (the modern default) precisely because the trade lands well there — and the inv-function curve of fig 5.1.5 shows how gently both systems sit at the foot of the geometry\'s growth.' },
    { kind: 'para', text: 'One construction detail makes the involute practical rather than merely elegant, and it closes the seat\'s geometric story. The tooth\'s flank uses only a SHORT arc of the involute — from just above the base circle to the tip circle — so the curve\'s gentle outward spiral is sampled over a narrow span where it is nearly a smooth, gradually curving arc. That is what makes the flank manufacturable: a generating rack\'s straight edge envelopes exactly that short arc as the blank rolls, and the envelope of straight lines is a curve any shop can cut. The full involute continues spiralling for many turns (the inv-function curve of fig 5.1.5 grows without bound), but gearing never asks for it — the tooth lives on the curve\'s gentlest stretch, which is the whole reason the taut-string construction and the hobbing machine meet so cleanly.' },
    { kind: 'heading', text: 'The centre-distance gift' },
    { kind: 'para', text: 'Here is the property that ended the argument. Stretch the centre distance of our pair by six percent — mount the bearings at a = 159 mm instead of 150 — and ask what the mesh does. The pitch circles no longer touch; new working pitch circles take over at the new tangency. The pressure angle shifts off its nominal 20°. The pressure line lengthens. Every dimension bookkeeper notices — and yet the velocity ratio reads exactly 2.000, to the last digit of the engine\'s double precision. Why: the ratio rides the base circles. The line of action is still the common tangent to the same two base circles, the normals still cross the line of centres at the working pitch point, and the projection argument that proved the law never once used the centre distance — only the base radii rb and Rb, which the bearings cannot change. Rb/rb = 93.969/46.985 = 2.000, at any mounting the tolerance stack cares to deliver.' },
    { kind: 'figure', caption: 'fig 5.1.6 — the same pair at a = 150 and a = 159: the ratio reads 2.000 both ways; only φ and the pressure line move.', svg: tomPF6() },
    { kind: 'para', text: 'Sit with what that means operationally, because it is the involute\'s commercial victory in one sentence. A gearbox assembled from involute gears tolerates its own manufacturing: the centre-distance tolerance that every housing must carry costs the involute nothing but a small pressure-angle shift. The cycloidal mesh, by contrast, is calibrated to its exact rolling-circle geometry — perturb the centre distance and the ratio wobbles exactly the way the broken-normal picture in fig 5.1.2 promises. Add the other two entries on the involute\'s ledger — one cutter per module-and-pressure-angle combination cuts every tooth count in its system, and the rack that generates those teeth carries straight flanks because the involute of an infinitely large base circle is a straight line — and the case closes. Clockwork keeps cycloidal teeth for their lovely low-friction convex-against-concave contact and their comfort at very small tooth counts; everything that must be made by the thousand, by the million, runs involute.' },
    { kind: 'callout', tone: 'warn', title: 'The law is not the average', text: 'The most common examination trap: computing the ratio from tooth counts and declaring the law satisfied. Tooth counts set the MEAN ratio; the law of gearing is about the INSTANT ratio. The geometric form — the common normal through the pitch point — is the actual design check, because a profile family that misses it can hold the mean while wobbling within every tooth period, and the wobble is the failure.' },
    { kind: 'para', text: 'One more piece of vocabulary before the exercises, because seat 5.2 will lean on it. The pitch-point proof and the sliding law together give the mesh its full kinematic personality: one fixed pressure line, pure roll at P, a linear sliding bill toward the tips, and a ratio that the bearings cannot corrupt. The next seat names every millimetre of the tooth itself — the circles you can see and, more importantly, the two circles you cannot — and then prices the failure mode the base circle sets up: interference, the involute\'s one honest weakness, with the remedy table the whole industry runs on.' },
    { kind: 'terms', items: [
      { term: 'law of gearing', def: 'the demand that the angular velocity ratio stay constant through the mesh; geometrically, that the common normal at every contact point pass through the pitch point.' },
      { term: 'conjugate profiles', def: 'any pair of tooth curves whose contact normals satisfy the law — infinitely many exist; practice keeps cycloidal and involute.' },
      { term: 'pitch point P', def: 'the fixed point on the line of centres where the pitch circles touch; every contact normal must cross it.' },
      { term: 'base circle', def: 'the circle the involute unwinds from; radius rb = r·cos φ. The ratio ultimately rides the base radii.' },
      { term: 'involute', def: 'the curve traced by the taut unwinding of a string from its base circle; the modern gear-tooth flank.' },
      { term: 'line of action', def: 'the common tangent to both base circles — one fixed line carrying every contact and the whole drive force.' },
      { term: 'pressure angle φ', def: 'the obliquity of the drive, fixed per pair (20° in our register); sets the base circles and the pressure-line length a·sin φ.' },
      { term: 'inv function', def: 'inv α = tan α − α (radians); the standard bookmark of gear geometry — 0.014904 at 20°, 0.005545 at 14½°.' },
      { term: 'velocity of sliding', def: 'vs = (ω₁ ± ω₂)·QP: zero at the pitch point, linear to the tips; plus for external, minus for internal gears.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 5.1', items: [
      { q: 'The geometric form of the law of gearing demands that, at every instant of contact:',
        options: [
          'the common normal at the contact point passes through the pitch point',
          'the contact point stays at a fixed distance from the pinion centre',
          'the two pitch circles overlap slightly to preload the mesh',
          'the tooth tips share the load equally between approach and recess',
          'the pressure angle stays below the friction angle of the lubricant',
        ], answer: 0, explain: 'The law\'s geometric form is precisely the common normal through the pitch point — that is what forces the projected velocity ratio to stay constant instant by instant. The other options are inventions: the contact distance varies through the mesh, pitch-circle overlap is not a gearing law, load sharing is a contact-ratio concern, and the friction angle belongs to tribology, not to the ratio law.' },
      { q: 'The involute of a circle is the curve traced by:',
        options: [
          'a point on a circle rolling along a straight line',
          'the centre of a circle rolling on the outside of another circle',
          'a taut string unwinding from around that circle',
          'a point whose distance from a focus grows with the sweep angle',
          'the reflection of a circle in a straight mirror line',
        ], answer: 2, explain: 'The involute is the taut-string construction: keep the string taut against the reel, unwind, and the end traces the involute. Option A describes a cycloid and option B an epicycloid — the cycloidal tooth family\'s ingredients — option D is a spiral description gearing does not use, and option E is not a curve family at all.' },
      { q: 'For our register (a = 150 mm, φ = 20°), the line of action NM and its split at P read:',
        options: [
          'NM = 150.000, PN = 100.000, PM = 50.000 mm',
          'NM = 46.985, PN = 23.492, PM = 23.492 mm',
          'NM = 25.685, PN = 12.646, PM = 13.039 mm',
          'NM = 34.202, PN = 17.101, PM = 17.101 mm',
          'NM = 51.303, PN = 34.202, PM = 17.101 mm',
        ], answer: 4, explain: 'The engine\'s ledger is NM = a·sin φ = 150 × sin 20° = 51.303 mm, split PN = R·sin φ = 34.202 mm (wheel side) and PM = r·sin φ = 17.101 mm (pinion side), with the identity NM = PN + PM exact. The distractors recycle other register numbers — the pitch radii, the base radii, the contact window — but none of them is the sine product the pressure line is.' },
      { q: 'A housing tolerance mounts the pair at 159 mm instead of the nominal 150. The velocity ratio:',
        options: [
          'drops toward 1.89 because the working pitch radii shrink',
          'rises toward 2.11 because the pressure line lengthens',
          'becomes angle-dependent as the new pressure angle takes over',
          'stays 2.000 — the ratio rides the unchanged base-circle radii',
          'cannot be read without a full re-cut of both tooth profiles',
        ], answer: 3, explain: 'This is the involute\'s signature gift: the law\'s projection proof uses only the base radii rb and Rb, which the mounting cannot change, so the ratio stays 2.000 exactly. The pressure angle does shift and the pressure line does lengthen — real, but cosmetic to the ratio. Option D is the seductive wrong answer: the geometry does move, but the ratio does not, and option E is how a cycloidal designer would have to answer.' },
      { q: 'Along the mesh of our external pair, the sliding velocity vs = 30·QP is:',
        options: [
          'constant at 0.379 m s⁻¹ everywhere except at the tips',
          'greatest exactly at the pitch point and zero at the tips',
          'zero everywhere because the pitch circles roll without slip',
          'linear in QP — zero at P, 0.379 m s⁻¹ at K, 0.344 m s⁻¹ at L',
          'quadratic in QP with its minimum at the mid-approach point',
        ], answer: 3, explain: 'The sliding law is linear: vs = (ω₁ + ω₂)·QP = 30·QP, zero at the pitch point (the only pure-roll instant), 0.379 m s⁻¹ at the engagement tip K (QP = 12.646 mm) and 0.344 m s⁻¹ at the disengagement tip L (QP = 11.490 mm). Option B inverts the truth — the maximum slide is at the tips, not at P — and option C confuses the pitch-point instant with the whole mesh.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 5.1', sets: [
      { level: 'L1', questions: [
        { q: 'State the law of gearing in its kinematic form and its geometric form, and say why the geometric form is the one a designer can act on.',
          solution: [
            'Split the law into its two readings and connect them.',
            'Take the kinematic form: the angular velocity ratio ω₁/ω₂ must remain constant throughout the mesh — instant by instant, not merely on average.',
            'Take the geometric form: the common normal to the two profiles at the point of contact must always pass through the pitch point P on the line of centres.',
            'Check the connection: projecting both wheel rotations onto a normal through P gives equal-advance components at a constant ratio; a normal missing P breaks the constancy.',
            'Hence the designer\'s entry point: choose profile families whose contact normals cannot help but cross the line of centres at one fixed point — the law then holds automatically.',
          ], answer: 'Ratio constant instant by instant (kinematic); common normal through the pitch point at every contact (geometric) — the geometric form is the design check that guarantees the kinematic one.' },
        { q: 'Define conjugate profiles, and name the two families practice has standardised on.',
          solution: [
            'Split the definition from the census.',
            'Take the definition: two tooth profiles are conjugate when their contact normals satisfy the law of gearing at every instant of their mesh.',
            'Take the census: infinitely many conjugate pairs exist — for nearly any chosen driving curve a matching partner can be derived.',
            'Now the standardisation: practice keeps exactly two — cycloidal teeth (the clock and watch tradition, convex-against-concave contact) and involute teeth (the modern default, one fixed line of action).',
            'Hence the design reality: conjugacy is cheap, interchangeability is not — the involute won because its conjugacy survives manufacturing tolerances.',
          ], answer: 'Conjugate = contact normals satisfy the law at every instant; the two kept families are cycloidal and involute, with the involute holding the modern default.' },
        { q: 'Explain why two smooth friction wheels cannot guarantee the law of gearing even when their mean ratio is correct.',
          solution: [
            'Split the claim into mechanism and failure mode.',
            'Take the mechanism: friction wheels transmit torque purely through tangential grip at the contact — no geometric feature constrains the advance of the driven rim.',
            'Take the failure mode: when the demanded tangential force exceeds the friction budget, the contact slides and the driven wheel falls behind, so the instantaneous ratio drops below the mean.',
            'Check the limit: even below the slip threshold, elastic micro-slip under load lets the ratio breathe with the torque — constancy is never structural.',
            'Hence the verdict: friction carries a mean, teeth carry a law — which is why the gear drive replaces grip with engagement.',
          ], answer: 'Grip is a budget, not a constraint: any demand beyond the friction budget (or even elastic micro-slip under it) breaks the instant ratio — teeth engage positively instead.' },
      ] },
      { level: 'L2', questions: [
        { q: 'For our register (m = 5 mm, φ = 20°, 20-tooth pinion), compute the base-circle radius rb.',
          solution: [
            'Split the task: base radius from pitch radius and pressure angle.',
            'Take the pitch radius: r = mt/2 = 5 × 20/2 = 50 mm.',
            'Now the law: rb = r·cos φ = 50 × cos 20° = 50 × 0.9396926 = 46.985 mm (engine truth).',
            'Check the read: the base circle sits 3.015 mm inside the pitch circle — the non-involute band seat 5.2 prices.',
          ], answer: 'rb = 46.985 mm.' },
        { q: 'Compute the base pitch pb of our pair and say what it counts.',
          solution: [
            'Split the task: base pitch from circular pitch and pressure angle.',
            'Take the circular pitch: p = πm = π × 5 = 15.708 mm — the arc allowance per tooth on the pitch circle.',
            'Now the projection: pb = p·cos φ = 15.708 × 0.9396926 = 14.761 mm (engine truth).',
            'Check the meaning: pb is the distance between corresponding points of adjacent teeth measured on the BASE circles — the yardstick the contact ratio divides by in seat 5.3.',
          ], answer: 'pb = 14.761 mm — the base-circle tooth spacing the contact ratio is measured against.' },
        { q: 'Price the full pressure line of our pair: NM, and its split PN and PM at the pitch point.',
          solution: [
            'Split the task into the total and the split.',
            'Take the total: NM = a·sin φ = 150 × sin 20° = 51.303 mm (engine truth).',
            'Take the wheel-side leg: PN = R·sin φ = 100 × 0.3420201 = 34.202 mm.',
            'Take the pinion-side leg: PM = r·sin φ = 50 × 0.3420201 = 17.101 mm.',
            'Check the identity: PN + PM = 34.202 + 17.101 = 51.303 mm = NM to the last digit — the pressure line closes exactly.',
          ], answer: 'NM = 51.303 mm = PN 34.202 + PM 17.101 — the identity closes exactly.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Our pair runs at ω₁ = 20 rad s⁻¹ (ω₂ = 10). Find the sliding velocity at the contact position QP = 8 mm.',
          figures: [{ caption: 'the sliding law across the whole mesh: linear in QP, zero at the pitch point', svg: tomPS1() }],
          solution: [
            'Split the task: sliding law, then substitution.',
            'Take the law: vs = (ω₁ + ω₂)·QP with the plus sign for external gears.',
            'Now the sum: ω₁ + ω₂ = 20 + 10 = 30 rad s⁻¹.',
            'Substitute: vs = 30 × 0.008 m = 0.240 m s⁻¹.',
            'Check the scale: the tips slide at 0.379 and 0.344 m s⁻¹, so 0.240 at QP = 8 mm sits honestly between the zero at P and the 0.379 ceiling.',
          ], answer: 'vs = 0.240 m s⁻¹.' },
        { q: 'Where in the mesh is the sliding velocity exactly zero, and why there alone?',
          solution: [
            'Split the question into the location and the reason.',
            'Take the location: at the pitch point P, where QP = 0.',
            'Now the reason: at P the two pitch circles roll on each other without slip — the surface speeds match in both magnitude and direction, so no relative slide exists.',
            'Check the neighbourhood: one millimetre off P, vs = 30 × 0.001 = 0.030 m s⁻¹ — the linear law returns immediately.',
            'Hence the design whisper: the pitch point is the mesh\'s only rest stop, and every tribological model prices the rest of the window against it.',
          ], answer: 'Zero only at the pitch point — the single pure-rolling instant of the mesh.' },
        { q: 'Find the sliding velocity at the mid-approach contact (QP = 6.323 mm) and compare it with the two tips.',
          solution: [
            'Split the task: mid-position value, then the comparison.',
            'Take the law: vs = 30·QP.',
            'Substitute: vs = 30 × 0.006323 = 0.190 m s⁻¹ (engine truth, the mid-approach price).',
            'Now the comparison: the approach tip K carries 0.379 m s⁻¹ and the recess tip L carries 0.344 m s⁻¹.',
            'Hence the honest ledger: the mid-approach contact slides at half the approach-tip rate — the bill climbs linearly from zero at P, and the approach leg is the dearer one end to end.',
          ], answer: '0.190 m s⁻¹ — half the approach-tip bill; the approach leg slides faster than the recess leg (0.379 vs 0.344).' },
      ] },
      { level: 'L4', questions: [
        { q: 'Evaluate inv 20° and confirm the engine\'s value 0.014904.',
          solution: [
            'Split the function into its two terms.',
            'Take the tangent: tan 20° = 0.3639702.',
            'Take the angle in radians: 20° × π/180 = 0.3490659 rad.',
            'Subtract: inv 20° = 0.3639702 − 0.3490659 = 0.014904 (engine truth).',
            'Check the units: the function lives in radians — the subtraction only closes when both terms speak the same language.',
          ], answer: 'inv 20° = 0.014904 rad.' },
        { q: 'Evaluate inv 14½° and explain what the smaller value says about the older system\'s teeth.',
          solution: [
            'Split the evaluation from the reading.',
            'Take the tangent: tan 14.5° = 0.2586176.',
            'Take the angle in radians: 14.5° × π/180 = 0.2530727 rad.',
            'Subtract: inv 14.5° = 0.2586176 − 0.2530727 = 0.005545 (engine truth).',
            'Now the reading: the involute function measures the profile\'s wrap around its base circle; 14½° teeth wrap less — flatter obliquity, a longer more gradual flank — which is the old system\'s gentler push, paid for in the interference floor seat 5.2 prices.',
          ], answer: 'inv 14.5° = 0.005545 rad — a flatter, less wrapped profile than the 20° system\'s.' },
        { q: 'Why must the pressure angle be in radians inside inv α = tan α − α, while the tangent alone may take degrees?',
          solution: [
            'Split the expression into its two terms and audit their units.',
            'Take the first term: tan α is a pure ratio — dimensionless whether α arrives in degrees or radians.',
            'Take the second term: α itself is an angle, and subtracting an angle from a number is only meaningful when the angle is expressed as a pure number too.',
            'Now the closure: radians ARE that pure number (arc length over radius), so the subtraction tan α − α closes only in radians.',
            'Check the cost of forgetting: inv 20° computed with 20 in the second slot gives 0.3639702 − 20 = −19.636 — nonsense, and the unit gate exists precisely to catch this class.',
          ], answer: 'The subtraction needs both terms as pure numbers — radians are the only angle measure that is one.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Prove from the base circles that mounting our pair at 159 mm instead of 150 leaves the ratio at exactly 2.000.',
          figures: [{ caption: 'the base circles carry the ratio; the pitch circles are its bookkeeping shadow', svg: tomPS2() }],
          solution: [
            'Split the proof into the law\'s ingredients and the change\'s reach.',
            'Take the ingredients: the law\'s projection argument uses the base radii rb = 46.985 and Rb = 93.969 and nothing else — the normals are the base-circle tangents, and their crossing point is set by those radii alone.',
            'Now the change\'s reach: the 9 mm stretch moves the bearings, shifts the working pitch circles, and rotates the pressure line to a slightly larger working pressure angle — none of it touches rb or Rb.',
            'Check the ratio: Rb/rb = 93.969/46.985 = 2.000 before and after — the engine\'s 6-percent-stretch identity is green to double precision.',
            'Hence the verdict: the ratio is centre-distance-proof; the mount pays in pressure angle, never in ratio.',
          ], answer: 'The ratio rides Rb/rb = 2.000, and the mounting cannot change the base radii — the stretch costs a pressure-angle shift only.' },
        { q: 'State the base-ratio law in one line and name its two operational consequences for a gearbox designer.',
          solution: [
            'Split the law from its consequences.',
            'Take the law: the velocity ratio of an involute pair equals the ratio of the base-circle radii, Rb/rb = (R·cos φ)/(r·cos φ) — the φ cancels and the tooth counts remain.',
            'Take consequence one: centre-distance tolerance is free of ratio error — housings assemble with the tolerances manufacturing demands.',
            'Take consequence two: the ratio is decided when the tooth counts are decided — no later geometric choice (pressure angle excepted as a shape, not a ratio, lever) can move it.',
            'Hence the discipline: a gearbox\'s speeds are fixed at the tooth-count table; every other drawing dimension negotiates with tolerance, not with the ratio.',
          ], answer: 'VR = Rb/rb, always — tolerances cannot corrupt it, and the tooth-count table is the final speed decision.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the seat\'s ledger: for our pair carrying 2 kW at ω₁ = 20 rad s⁻¹, verify the pitch-line velocity from both wheels and price the two torques the lossless mesh implies.',
          solution: [
            'Split the task into the velocity identity and the torque ledger.',
            'Take the velocity from the pinion: v = ω₁·r = 20 × 0.050 = 1.0 m s⁻¹.',
            'Take the velocity from the wheel: ω₂ = 20 × (20/40) = 10 rad s⁻¹, so v = ω₂·R = 10 × 0.100 = 1.0 m s⁻¹ — the same 1.0 m s⁻¹, the no-slip identity at P.',
            'Now the torque ledger, lossless: P = ω·T on each shaft, so T_pinion = 2000/20 = 100 N·m and T_wheel = 2000/10 = 200 N·m.',
            'Check the ratio: T_wheel/T_pinion = 2 = T/t — torque scales exactly as the ratio multiplies, because power has nowhere else to go.',
            'Hence the closing read: one pressure line, one pure-roll point, one linear sliding bill, and a ratio the bearings cannot corrupt — the involute\'s kinematics, priced.',
          ], answer: 'v = 1.0 m s⁻¹ from both wheels; T_pinion = 100 N·m, T_wheel = 200 N·m — the 2:1 torque ledger of the lossless mesh.' },
      ] },
    ] },
  ],
}

export default lessonTom501
