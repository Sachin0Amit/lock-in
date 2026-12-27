import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 5 "Toothed Gearing" — COMPLETE (3 of 3).
 *
 * CLOSED IN ENG RUN 45 (2026-12-26, the 13:35 IST fire): the whole-chapter
 * close — seats 5.1 'The Law of Gearing and the Involute' (tom501),
 * 5.2 'Tooth Terminology and Interference' (tom502) and 5.3 'Velocity
 * Ratio Bookkeeping' (tom503) authored whole by the orchestrator
 * direct-write on the banked specs after the wave died empty (3 launches —
 * the RUN 41/42/43/44 degraded-gateway law held a fifth cycle), then
 * assembled 3 of 3, the verifier grown to three seats, the full gate chain
 * run, the chapter closed COMPLETE with ledgers + push per chapter close.
 * The verify-first ground was banked pre-prose (the pin engine
 * scripts/pin_check_tm5.py — 77/77 GREEN, every witness recomputed from
 * the raw SPUR-PAIR register at double precision — the C1-C5 ledger) and
 * the master plan docs/research/tm-ch05-wip/TM_CH05_MASTER_PLAN.md
 * committed + pushed (823ff516) before any prose (the bank-first law).
 * Reference ground: the real book Khurmi & Gupta, Theory of Machines,
 * ch.12 'Toothed Gearing' (printed pp. 382+) read from the downloaded
 * working copy + KHK Gear Technical Reference 'Involute Gear Profile'
 * live-fetched + Wikipedia 'Involute gear' live-fetched (METU OCW probed
 * negative, logged) — SOURCE_LOG key eng-tm-ch05-ground.
 * THE REGISTER: the SPUR-PAIR register (ours) — 20-tooth pinion at the
 * carried omega = 20 rad s^-1, 40-tooth wheel, module 5 mm, pressure angle
 * 20 deg, 20-deg full-depth proportions; contact ledger KP 12.646 / PL
 * 11.490 / KL 24.136 / arc 25.685 / eps 1.635 (stub 1.347); sliding ledger
 * vs = 30*QP with the 0.379/0.344 tips; the rack min-teeth floors 18/32/14
 * derived from raw triangle geometry; the pair's interference margins
 * 21.556 / 5.611 mm.
 * THE THREE SEATS SHIPPED: 5.1 (tom-gearing-law-involute, key [0,2,4,3,3],
 * helper tomP c501/f501), 5.2 (tom-tooth-terms-interference, key
 * [1,1,2,0,4], helper tomQ c502/f502) and 5.3 (tom-velocity-ratio-
 * bookkeeping, key [4,0,1,4,2], helper tomR c503/f503).
 * THE ARC THE CHAPTER CARRIES: the law armed (5.1), the tooth named and
 * the floor priced (5.2), the ledger closed (5.3) — the kinematics of the
 * gear complete, handed to gear trains (ch.6) where the arithmetic runs
 * multiplied.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is
 * OUR OWN from OUR registers; no book figure or example appears here.
 */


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
  const o1x = 150, o2x = 530, cy = 170, rp = 92, rwp = 184
  const px = o1x + rp
  // the true-scale construction circles ride a viewBox clip group: the wheel
  // circle grazes the canvas edge by design (detector-honest, run-48 law)
  g.push(`<defs><clipPath id="tm51f2c"><rect x="0" y="0" width="800" height="310"/></clipPath></defs>`)
  g.push(`<g clip-path="url(#tm51f2c)">`)
  g.push(tomPCirc(o1x, cy, rp, 'none', c501.ink, 2.2))
  g.push(tomPCirc(o2x, cy, rwp, 'none', c501.ink, 2.2))
  g.push(`</g>`)
  g.push(tomPLine(o1x, cy, o2x, cy, c501.sep, 1.4, '4 4'))
  g.push(tomPDot(o1x, cy, c501.ink, 3.5))
  g.push(tomPDot(o2x, cy, c501.ink, 3.5))
  g.push(tomPHalo(o1x, cy + 16, 'O₁', 12, c501.ink))
  g.push(tomPHalo(o2x, cy + 16, 'O₂', 12, c501.ink))
  const qy = cy - 58
  const qx = px
  g.push(tomPDot(px, cy, c501.teal, 5))
  g.push(tomPDot(qx, qy, c501.teal, 4.5))
  g.push(tomPLine(qx, qy, px, cy, c501.teal, 2.6))
  g.push(tomPHalo(px + 26, cy + 6, 'P (pitch point)', 11, c501.tealInk))
  g.push(tomPHalo(qx - 44, qy - 10, 'contact Q', 10.5, c501.tealInk))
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
  // title + caption haloed LAST: every geometry element precedes them, so
  // the paint-order knockout keeps the bands readable over the big circles
  g.push(tomPHalo(400, 24, 'THE LAW OF GEARING: THE COMMON NORMAL AT CONTACT MUST PASS THROUGH THE PITCH POINT', 11.5, c501.ink))
  g.push(tomPHalo(400, 296, 'fig 5.1.2 — the ratio stays constant only when every contact normal crosses the line of centres at the same fixed P', 11, c501.mid))
  return tomPSvg(800, 310, 'The law of gearing geometry', g.join(''))
}

// ------------------------------------------------------------------
// body figure 3 — the involute construction on our base circle
// ------------------------------------------------------------------
const tomPF3 = (): string => {
  const g: string[] = []
  const cx = 240, cy = 178, sc = 2.35, rb = RB501
  const P = (th: number): [number, number] => {
    const x = rb * (Math.sin(th) - th * Math.cos(th))
    const y = rb * (Math.cos(th) + th * Math.sin(th))
    return [cx + x * sc, cy - y * sc]
  }
  g.push(tomPCirc(cx, cy, rb * sc, c501.panel, c501.ink, 2.2))
  g.push(tomPDot(cx, cy, c501.ink, 3.5))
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
  // title + caption haloed last (all geometry precedes)
  g.push(tomPHalo(400, 24, 'THE INVOLUTE: A TAUT STRING UNWINDING FROM THE BASE CIRCLE (rb = 46.985 mm)', 11.5, c501.ink))
  g.push(tomPHalo(400, 296, 'fig 5.1.3 — the involute of our register: unwind length rb·θ, trace point at (x, y) computed exactly', 11, c501.mid))
  return tomPSvg(800, 310, 'Involute construction', g.join(''))
}

// ------------------------------------------------------------------
// body figure 4 — the line of action: common tangent to both base circles
// ------------------------------------------------------------------
const tomPF4 = (): string => {
  const g: string[] = []
  const cy = 168, o1x = 210, o2x = 550, sc = 1.55
  const r1 = RB501 * sc, r2 = RBW501 * sc
  const aPx = o1x + R501 * sc, aPy = cy
  // true-scale base circles graze the canvas edge by design — clip group
  g.push(`<defs><clipPath id="tm51f4c"><rect x="0" y="0" width="800" height="306"/></clipPath></defs>`)
  g.push(`<g clip-path="url(#tm51f4c)">`)
  g.push(tomPCirc(o1x, cy, r1, 'none', c501.ink, 2.2))
  g.push(tomPCirc(o2x, cy, r2, 'none', c501.ink, 2.2))
  g.push(`</g>`)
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
  g.push(tomPHalo(400, 24, 'THE LINE OF ACTION — COMMON TANGENT TO BOTH BASE CIRCLES, THROUGH THE PITCH POINT', 11.5, c501.ink))
  g.push(tomPHalo(400, 294, 'fig 5.1.4 — one fixed line carries every contact: the involute signature, with φ = 20° set by the pair', 11, c501.mid))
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
  const cy = 158
  const sc = 1.05
  const o1 = 150, o2 = 150 + 150 * sc
  // all four true-scale circles first, then every label (halo + order law)
  g.push(tomPCirc(o1, cy, RB501 * sc, 'none', c501.ink, 2))
  g.push(tomPCirc(o2, cy, RBW501 * sc, 'none', c501.ink, 2))
  const s2 = 1.42
  const u1 = 150, u2 = 150 + 159 * s2
  g.push(tomPCirc(u1, cy, RB501 * s2, 'none', c501.orange, 2))
  g.push(tomPCirc(u2, cy, RBW501 * s2, 'none', c501.orange, 2))
  g.push(tomPHalo(o1, cy - RB501 * sc - 8, 'rb 46.985', 10.5, c501.ink, 'middle'))
  g.push(tomPHalo(250, cy - RBW501 * sc - 8, 'Rb 93.969', 10.5, c501.ink, 'middle'))
  g.push(tomPHalo(u1, cy + RB501 * s2 + 16, 'rb unchanged', 10.5, c501.orange, 'middle'))
  g.push(tomPHalo(u1, cy + RB501 * s2 + 34, 'a = 150 → ratio 2.000', 10.5, c501.tealInk, 'middle'))
  g.push(tomPHalo(445, 105, 'Rb unchanged', 10.5, c501.orange, 'middle'))
  g.push(tomPHalo(450, 125, 'a = 159 → 2.000', 10.5, c501.orange, 'middle'))
  g.push(tomPHalo(400, 24, 'STRETCH THE CENTRE DISTANCE 6 PERCENT — THE RATIO STILL READS 2.000', 11.5, c501.ink))
  g.push(tomPHalo(400, 294, 'fig 5.1.6 — the ratio rides the BASE radii: rb/Rb = 0.5 at every centre distance; only φ and the pressure line move', 11, c501.mid))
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
  // the V drawn from its three PINNED readings: L 0.344 at the approach tip,
  // zero at P, K 0.379 at the recess tip (the pinned values, no invented slope)
  g.push(`<polyline points="${fx(qMin).toFixed(1)},${fy(0.344).toFixed(1)} ${fx(0).toFixed(1)},${y0.toFixed(1)} ${fx(qMax).toFixed(1)},${fy(0.379).toFixed(1)}" fill="none" stroke="${c501.teal}" stroke-width="3"/>`)
  g.push(tomPDot(fx(qMax), fy(0.379), c501.amber, 4.5))
  g.push(tomPHalo(fx(qMax) - 10, fy(0.379) - 10, 'K: 0.379 m s⁻¹', 10.5, c501.amber, 'middle'))
  g.push(tomPDot(fx(qMin), fy(0.344), c501.orange, 4.5))
  g.push(tomPHalo(fx(qMin) + 62, fy(0.344) + 18, 'L: 0.344 m s⁻¹', 10.5, c501.orange, 'middle'))
  g.push(tomPHalo(x0 + w / 2, y0 + 20, 'QP, mm  (wheel side ← → pinion side)', 10.5, c501.mid, 'middle'))
  g.push(tomPHalo(400, 294, 'fig s1 — the V-law: zero at the pitch point, linear both legs, the approach tip sliding faster (0.379 > 0.344)', 11, c501.mid))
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



// seat 5.2 (tom502), ENG RUN 45 — theory-of-machines ch.5 'Toothed
// Gearing'. Orchestrator direct-write on the banked spec (spec-tom502.md)
// after the wave died empty (3 launches — the degraded-gateway law's fifth
// cycle) and the ninth recycle was ridden mid-run. Every number rides
// scripts/pin_check_tm5.py (77 checks, 0 FAILURES) at engine truth
// exactly, SOURCE_LOG key eng-tm-ch05-ground. Helper family tomQ
// (c502, f502). STUDY-NEVER-REPRODUCE absolute: the SPUR-PAIR register is
// OURS, the exposition and every drawing are ours.

// ------------------------------------------------------------------
// helper family tomQ — palette c502, font f502 (seat 5.2 only)
// ------------------------------------------------------------------
const c502 = { ink: '#263238', mid: '#78909c', teal: '#00796b', tealInk: '#37474f', amber: '#bf360c', orange: '#4527a0', red: '#c62828', green: '#1565c0', panel: '#dfe6ec', sep: '#90a4ae', white: '#ffffff' }
const f502 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomQSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomQTxt = (x: number, y: number, s: string, size = 13, color = c502.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f502}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomQLine = (x1: number, y1: number, x2: number, y2: number, color = c502.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomQCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c502.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomQDot = (x: number, y: number, color = c502.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomQHalo = (x: number, y: number, s: string, size = 13, color = c502.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f502}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// the SPUR-PAIR register (ours): m = 5 mm, t = 20 / T = 40, phi = 20 deg.
// pin_check_tm5 truth: rA = 55, RA = 105, roots 43.75/93.75, p = 15.708,
// thickness 7.854, pb = 14.761; contact KP 12.646 / PL 11.490 / eps 1.635;
// stub rA 54 / RA 104, KP 10.360 / PL 9.516 / eps 1.347; rack floors
// 18 / 32 / 14; pair margins 21.556 / 5.611 mm; zones 3.015 / 6.031 mm.
const M502 = 5.0
const PH502 = Math.PI / 9.0
const T502 = 20, TW502 = 40
const R502 = (M502 * T502) / 2, RW502 = (M502 * TW502) / 2
const RB502 = R502 * Math.cos(PH502), RBW502 = RW502 * Math.cos(PH502)

// ------------------------------------------------------------------
// body figure 1 — the tooth anatomy, drawn to scale
// ------------------------------------------------------------------
const tomQF1 = (): string => {
  const g: string[] = []
  g.push(tomQTxt(400, 24, 'THE ANATOMY OF OUR PINION TOOTH — EVERY MILLIMETRE NAMED', 11.5, c502.ink))
  const cx = 250, cy = 165, sc = 2.1
  const rr = R502 * sc, ra = (R502 + 5) * sc, rt = (R502 - 6.25) * sc
  g.push(tomQCirc(cx, cy, rt, '#eef2f6', c502.mid, 1.6))
  g.push(tomQCirc(cx, cy, rr, 'none', c502.ink, 2.2))
  g.push(tomQCirc(cx, cy, ra, 'none', c502.teal, 2))
  g.push(tomQDot(cx, cy, c502.ink, 3.5))
  g.push(tomQHalo(cx + 4, cy + 16, 'root 43.75', 10.5, c502.mid))
  g.push(tomQHalo(cx + 60, cy + 16, 'pitch 50', 10.5, c502.ink))
  g.push(tomQHalo(cx + 50, cy + 34, 'tip 55', 10.5, c502.teal))
  // one tooth: thickness 7.854 mm at pitch circle => half-angle arcsin(3.927/50)
  const half = Math.asin(3.927 / R502)
  const a0 = -Math.PI / 2 - half, a1 = -Math.PI / 2 + half
  const arc = (r: number, a: number, a2: number): [number, number] => [cx + r * Math.cos(a), cy + r * Math.sin(a)]
  const [tx0, ty0] = arc(ra, a0, a1), [tx1, ty1] = arc(ra, a1, a1)
  const [px0, py0] = arc(rr, a0, a1), [px1, py1] = arc(rr, a1, a1)
  const [rx0, ry0] = arc(rt, a0 - 0.16, a1), [rx1, ry1] = arc(rt, a1 + 0.16, a1)
  g.push(`<path d="M ${tx0.toFixed(1)} ${ty0.toFixed(1)} A ${(ra).toFixed(1)} ${(ra).toFixed(1)} 0 0 1 ${tx1.toFixed(1)} ${ty1.toFixed(1)} L ${px1.toFixed(1)} ${py1.toFixed(1)} L ${rx1.toFixed(1)} ${ry1.toFixed(1)} A ${(rt + 8).toFixed(1)} ${(rt + 8).toFixed(1)} 0 0 0 ${rx0.toFixed(1)} ${ry0.toFixed(1)} L ${px0.toFixed(1)} ${py0.toFixed(1)} Z" fill="${c502.panel}" stroke="${c502.ink}" stroke-width="2"/>`)
  g.push(tomQHalo(cx + ra * Math.cos(-Math.PI / 2) - 6, cy + ra * Math.sin(-Math.PI / 2) + 22, 'top land', 10.5, c502.tealInk))
  g.push(tomQHalo(cx + 132, 84, 'addendum = 1m = 5 mm', 10.5, c502.tealInk, 'middle'))
  g.push(tomQHalo(cx + 132, 100, 'dedendum = 1.25m = 6.25 mm', 10.5, c502.amber, 'middle'))
  g.push(tomQHalo(cx + 132, 116, 'thickness 7.854 mm = p/2', 10.5, c502.ink, 'middle'))
  g.push(tomQHalo(cx + 132, 132, 'whole depth 11.25 mm', 10.5, c502.ink, 'middle'))
  g.push(tomQHalo(cx + 132, 148, 'face above pitch · flank below', 10.5, c502.mid, 'middle'))
  // right: the mating breathing room
  const bx = 560, by = 168
  g.push(tomQCirc(bx, by, rt * 0.82, '#eef2f6', c502.mid, 1.4))
  g.push(tomQCirc(bx, by, rr * 0.82, 'none', c502.ink, 1.8))
  g.push(tomQHalo(bx + 12, by - rr * 0.82 - 8, 'the mating tip stops 1.25 mm', 10.5, c502.tealInk, 'middle'))
  g.push(tomQHalo(bx + 12, by - rr * 0.82 - 24, 'short of this root — the clearance', 10.5, c502.tealInk, 'middle'))
  g.push(tomQHalo(bx, by + rt * 0.82 + 18, 'clearance = dedendum − addendum = 0.25m', 10.5, c502.ink, 'middle'))
  g.push(tomQHalo(400, 296, 'fig 5.2.1 — the tooth anatomy and the breathing room: addendum, dedendum, clearance, working and whole depth', 11, c502.mid))
  return tomQSvg(800, 310, 'Tooth anatomy', g.join(''))
}

// ------------------------------------------------------------------
// body figure 2 — the three systems side by side
// ------------------------------------------------------------------
const tomQF2 = (): string => {
  const g: string[] = []
  g.push(tomQTxt(400, 18, 'THE THREE SYSTEMS ON THE SAME 20-TOOTH PINION (m = 5 mm)', 11.5, c502.ink))
  const labels: [number, string, string][] = []
  const draw = (cx: number, add: number, ded: number, phiDeg: number, label: string, col: string): void => {
    const cy = 170, sc = 2.35
    const rr = R502 * sc, ra = (R502 + add) * sc, rt = (R502 - ded) * sc
    g.push(tomQCirc(cx, cy, rt, 'none', c502.mid, 1.3))
    g.push(tomQCirc(cx, cy, rr, 'none', c502.ink, 1.8))
    g.push(tomQCirc(cx, cy, ra, 'none', col, 2))
    const half = Math.asin(3.927 / R502)
    const tilt = (Math.PI / 2) * (phiDeg / 20 - 1)
    const a0 = -Math.PI / 2 - half + tilt, a1 = -Math.PI / 2 + half + tilt
    const pt = (r: number, a: number): [number, number] => [cx + r * Math.cos(a), cy + r * Math.sin(a)]
    const [tx0, ty0] = pt(ra, a0), [tx1, ty1] = pt(ra, a1)
    const [rx0, ry0] = pt(rt, a0 - 0.14), [rx1, ry1] = pt(rt, a1 + 0.14)
    g.push(`<path d="M ${tx0.toFixed(1)} ${ty0.toFixed(1)} A ${ra.toFixed(1)} ${ra.toFixed(1)} 0 0 1 ${tx1.toFixed(1)} ${ty1.toFixed(1)} L ${rx1.toFixed(1)} ${ry1.toFixed(1)} A ${(rt + 6).toFixed(1)} ${(rt + 6).toFixed(1)} 0 0 0 ${rx0.toFixed(1)} ${ry0.toFixed(1)} Z" fill="none" stroke="${col}" stroke-width="2.2"/>`)
    labels.push([cx, label, col])
  }
  draw(150, 5, 6.25, 20, '20° full-depth: add 5, ded 6.25', c502.teal)
  draw(400, 4, 5, 20, '20° stub: add 4, ded 5', c502.amber)
  draw(650, 5, 6.25, 14.5, '14½° full-depth: same depth, flatter flank', c502.orange)
  // every wheel's label rides ABOVE its addendum circle, pushed after all geometry
  for (const [cx, label, col] of labels) g.push(tomQHalo(cx, 34, label, 10.5, col, 'middle'))
  g.push(tomQHalo(400, 66, 'the stub trades 1 mm of tip for undercut insurance; the 14½° flank leans', 11, c502.ink, 'middle'))
  g.push(tomQHalo(400, 296, 'fig 5.2.2 — the systems compared: stub teeth are shorter (rA 54 vs 55), the 14½° flank carries a thinner obliquity', 11, c502.mid))
  return tomQSvg(800, 310, 'Systems comparison', g.join(''))
}

// ------------------------------------------------------------------
// body figure 3 — the non-involute zones
// ------------------------------------------------------------------
const tomQF3 = (): string => {
  const g: string[] = []
  g.push(tomQTxt(400, 24, 'THE INVOLUTE EXISTS ONLY OUTSIDE THE BASE CIRCLE — THE ZONES BELOW IT DO NOT', 11.5, c502.ink))
  const cy = 158
  const draw = (cx: number, r: number, rb: number, sc: number, zone: number, label: string): void => {
    g.push(tomQCirc(cx, cy, r * sc, 'none', c502.ink, 2))
    g.push(tomQCirc(cx, cy, rb * sc, 'none', c502.teal, 2))
    g.push(`<circle cx="${cx}" cy="${cy}" r="${((r + rb) / 2) * sc}" fill="none" stroke="${c502.red}" stroke-width="${(zone * sc).toFixed(1)}" stroke-opacity="0.25"/>`)
    g.push(tomQDot(cx, cy, c502.ink, 3.5))
    g.push(tomQHalo(cx, cy + r * sc + 18, label, 10.5, c502.ink, 'middle'))
  }
  draw(220, 50, RB502, 2.0, 3.015, 'pinion: zone r − rb = 3.015 mm')
  draw(560, 100, RBW502, 1.0, 6.031, 'wheel: zone R − Rb = 6.031 mm — the deeper one')
  g.push(tomQHalo(400, 58, 'the red band is flank material no involute ever generates —', 11, c502.red, 'middle'))
  g.push(tomQHalo(400, 76, 'a mating tip reaching into it gouges the root: interference', 11, c502.red, 'middle'))
  g.push(tomQTxt(400, 296, 'fig 5.2.3 — the non-involute bands of our pair: the bigger wheel owns the deeper zone', 11, c502.mid))
  return tomQSvg(800, 310, 'Non-involute zones', g.join(''))
}

// ------------------------------------------------------------------
// body figure 4 — the interference geometry with our margins
// ------------------------------------------------------------------
const tomQF4 = (): string => {
  const g: string[] = []
  const cy = 150, o1 = 170, sc = 1.5
  const o2 = o1 + 150 * sc
  g.push(tomQCirc(o1, cy, RB502 * sc, 'none', c502.teal, 1.8))
  g.push(tomQCirc(o2, cy, RBW502 * sc, 'none', c502.teal, 1.8))
  const px = o1 + 50 * sc
  const dx = Math.sin(PH502), dy = -Math.cos(PH502)
  const L = 132
  const pt = (s: number): [number, number] => [px + dx * s * sc * 0.62, cy + dy * s * sc * 0.62]
  g.push(tomQLine(px - dx * L, cy - dy * L, px + dx * L, cy + dy * L, c502.ink, 2.4))
  g.push(tomQDot(px, cy, c502.ink, 4.5))
  g.push(tomQHalo(px + 25, cy + 22, 'P', 11, c502.ink))
  // tangent points N (wheel side, 34.202) and M (pinion side, 17.101)
  const [nx, ny] = pt(34.202), [mx, my] = pt(-17.101)
  // tip crossings K (12.646 wheel side) and L (11.490 pinion side)
  const [kx, ky] = pt(12.646), [lx, ly] = pt(-11.490)
  g.push(tomQDot(nx, ny, c502.teal, 4))
  g.push(tomQDot(mx, my, c502.teal, 4))
  g.push(tomQDot(kx, ky, c502.amber, 4))
  g.push(tomQDot(lx, ly, c502.amber, 4))
  g.push(tomQHalo(nx + 6, ny - 10, 'N (34.202)', 10.5, c502.tealInk))
  g.push(tomQHalo(mx - 8, my - 10, 'M (17.101)', 10.5, c502.tealInk))
  g.push(tomQHalo(kx + 8, ky - 6, 'K 12.646', 10.5, c502.amber))
  g.push(tomQHalo(lx - 26, ly + 22, 'L 11.490', 10.5, c502.amber))
  g.push(tomQHalo(400, 236, 'margins: K stops 21.556 mm short of N; L stops 5.611 mm short of M —', 11, c502.tealInk, 'middle'))
  g.push(tomQHalo(400, 254, 'both crossings inside the window: our 20/40 pair does NOT interfere', 11, c502.tealInk, 'middle'))
  g.push(tomQHalo(400, 24, 'THE CONTACT WINDOW: TIP CROSSINGS MUST STAY INSIDE THE TANGENT-POINT SPAN', 11.5, c502.ink))
  g.push(tomQHalo(400, 296, 'fig 5.2.4 — the interference check, priced: the wheel side carries the thin margin (5.611 mm)', 11, c502.mid))
  return tomQSvg(800, 310, 'Interference geometry', g.join(''))
}

// ------------------------------------------------------------------
// body figure 5 — the rack floor curve
// ------------------------------------------------------------------
const tomQF5 = (): string => {
  const g: string[] = []
  g.push(tomQTxt(400, 24, 'THE RACK FLOOR t_min = 2A/sin²φ — THE PHI LEVER, COMPUTED', 11.5, c502.ink))
  const x0 = 120, y0 = 232, w = 560, h = 158
  const fx = (deg: number): number => x0 + ((deg - 14) / 12) * w
  const fy = (v: number): number => y0 - ((v - 10) / 26) * h
  g.push(tomQLine(x0, y0, x0 + w, y0, c502.ink, 2))
  g.push(tomQLine(x0, y0, x0, y0 - h - 12, c502.ink, 2))
  const line = (A: number, col: string, dash = ''): void => {
    const pts: string[] = []
    for (let d = 14; d <= 26; d += 0.4) {
      pts.push(`${fx(d).toFixed(1)},${fy(2 * A / Math.sin((d * Math.PI) / 180) ** 2).toFixed(1)}`)
    }
    g.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="2.8"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`)
  }
  line(1, c502.teal)
  line(0.8, c502.amber, '6 5')
  const lm = (deg: number, A: number, floor: number, col: string, dy: number): void => {
    const x = fx(deg), y = fy(2 * A / Math.sin((deg * Math.PI) / 180) ** 2)
    g.push(tomQDot(x, y, col, 4.5))
    g.push(tomQHalo(x, y + dy, `${floor} teeth`, 10.5, col))
  }
  lm(14.5, 1, 32, c502.orange, 16)
  lm(20, 1, 18, c502.teal, -12)
  lm(20, 0.8, 14, c502.amber, 16)
  g.push(tomQHalo(430, 58, 'full-depth (A = 1m) solid · stub (A = 0.8m) dashed', 11, c502.ink, 'middle'))
  g.push(tomQHalo(430, 76, 'the 20° floor 17.097 → 18; the 14½° floor 31.903 → 32', 11, c502.tealInk, 'middle'))
  g.push(tomQHalo(x0 + w / 2, y0 + 20, 'pressure angle φ, degrees', 10.5, c502.mid, 'middle'))
  g.push(tomQTxt(400, 296, 'fig 5.2.5 — the phi lever: 5.5 degrees of angle more than halves the floor (32 → 18)', 11, c502.mid))
  return tomQSvg(800, 310, 'Rack floor curve', g.join(''))
}

// ------------------------------------------------------------------
// body figure 6 — the remedy ladder
// ------------------------------------------------------------------
const tomQF6 = (): string => {
  const g: string[] = []
  g.push(tomQTxt(400, 24, 'THE REMEDY LADDER — FOUR WAYS OUT OF UNDERCUTTING, EACH PRICED', 11.5, c502.ink))
  const rows: [string, string, string][] = [
    ['more teeth (t ≥ the floor)', '18 at 20° full-depth on the rack law', 'teeth + space'],
    ['bigger φ (the 14½° → 20° step)', 'floor 32 → 18 for the same teeth', 'thicker obliquity, shorter mesh'],
    ['stub teeth (A = 0.8m)', 'floor 13.678 → 14', 'contact ratio 1.635 → 1.347'],
    ['profile shift / centre distance', 'the cutter offset grows the effective tooth', 'new working φ, tuned pair'],
  ]
  let y = 58
  for (const [name, price, cost] of rows) {
    g.push(`<rect x="90" y="${y}" width="620" height="40" rx="8" fill="${c502.panel}" stroke="${c502.mid}" stroke-width="1.4"/>`)
    g.push(tomQHalo(110, y + 17, name, 11, c502.ink, 'start', '700'))
    g.push(tomQHalo(110, y + 32, price, 10, c502.tealInk, 'start'))
    g.push(tomQHalo(700, y + 25, cost, 10, c502.amber, 'end'))
    y += 50
  }
  g.push(tomQTxt(400, 296, 'fig 5.2.6 — every remedy exits undercutting by paying somewhere else: teeth, angle, tooth height, or a tuned centre distance', 11, c502.mid))
  return tomQSvg(800, 310, 'Remedy ladder', g.join(''))
}

// ------------------------------------------------------------------
// solution figure s1 — the undercut tooth (L4/L6 flagship)
// ------------------------------------------------------------------
const tomQS1 = (): string => {
  const g: string[] = []
  g.push(tomQTxt(400, 24, 'SOL. — WHAT THE CUTTER DOES TO A 12-TOOTH PINION AT 20° FULL DEPTH', 11.5, c502.ink))
  const cx = 250, cy = 168, sc = 3.0
  const rr = 12 * M502 / 2 * sc, ra = rr + 5 * sc, rt = rr - 6.25 * sc
  g.push(tomQCirc(cx, cy, rt, '#eef2f6', c502.mid, 1.4))
  g.push(tomQCirc(cx, cy, rr, 'none', c502.ink, 2))
  g.push(tomQCirc(cx, cy, ra, 'none', c502.teal, 1.8))
  // gouge arc: the cutter path dips below the base circle
  const rb = 30 * Math.cos(PH502) * sc
  g.push(tomQCirc(cx, cy, rb, 'none', c502.teal, 1.6, '5 4'))
  g.push(`<path d="M ${cx - 34} ${cy - 40} A ${ra.toFixed(1)} ${ra.toFixed(1)} 0 0 1 ${cx + 34} ${cy - 40}" fill="none" stroke="${c502.red}" stroke-width="3"/>`)
  g.push(`<path d="M ${cx - 30} ${cy - 52} A ${(rb + 12).toFixed(1)} ${(rb + 12).toFixed(1)} 0 0 1 ${cx + 30} ${cy - 52}" fill="none" stroke="${c502.red}" stroke-width="1.6" stroke-dasharray="4 4"/>`)
  // right: the sound tooth for contrast
  const bx = 560, by = 168
  g.push(tomQCirc(bx, by, rr * 1.2, 'none', c502.ink, 2))
  g.push(tomQCirc(bx, by, rb * 1.2, 'none', c502.teal, 1.4, '5 4'))
  // every label pushed AFTER all geometry (halo + order law, run-48)
  g.push(tomQHalo(cx, cy + rt + 16, '12 teeth: pitch 30 mm — BELOW the 18-tooth floor', 10.5, c502.red, 'middle'))
  g.push(tomQHalo(cx + 96, cy - 58, 'the cutter path (red)', 10.5, c502.red, 'middle'))
  g.push(tomQHalo(cx + 96, cy - 42, 'gouges below the base circle', 10.5, c502.red, 'middle'))
  g.push(tomQHalo(cx + 96, cy - 26, 'the root is undercut — thinned', 10.5, c502.red, 'middle'))
  g.push(tomQHalo(cx, cy - rb - 8, 'base circle (dashed teal)', 10.5, c502.tealInk, 'middle'))
  g.push(tomQHalo(bx, 50, '18 teeth: the flank clears its own base circle', 10.5, c502.tealInk, 'middle'))
  g.push(tomQHalo(400, 296, 'fig s1 — undercutting is the cutter removing root material the involute needed: 12 < 18 undercuts at 20° full depth', 11, c502.mid))
  return tomQSvg(800, 310, 'Undercut tooth', g.join(''))
}

// ------------------------------------------------------------------
// solution figure s2 — our pair's clearance ledger (L5 flagship)
// ------------------------------------------------------------------
const tomQS2 = (): string => {
  const g: string[] = []
  const cy = 160, cx = 250, sc = 1.35
  const root = 43.75 * sc
  g.push(tomQCirc(cx, cy, root, '#eef2f6', c502.mid, 1.6))
  g.push(tomQCirc(cx, cy, 50 * sc, 'none', c502.ink, 2))
  g.push(tomQCirc(cx, cy, rb55(sc), 'none', c502.teal, 1.4, '5 4'))
  const wx = cx + 150 * sc
  g.push(tomQCirc(wx, cy, 100 * sc, 'none', c502.ink, 2))
  g.push(tomQCirc(wx, cy, 105 * sc, 'none', c502.amber, 1.8))
  g.push(tomQDot(wx, cy, c502.ink, 3))
  const tip = DOMPointLike(cx, cy, wx, cy, 45 * sc)
  g.push(tomQDot(tip.x, tip.y, c502.red, 5))
  g.push(tomQHalo(tip.x + 10, tip.y - 12, 'the wheel tip passes here', 10.5, c502.red, 'middle'))
  g.push(tomQHalo(cx, cy + root + 18, 'pinion root 43.75 — the tip never reaches: 1.25 mm of daylight', 10.5, c502.tealInk, 'middle'))
  g.push(tomQHalo(wx, 130, 'wheel addendum circle 105', 10.5, c502.amber, 'middle'))
  g.push(tomQHalo(400, 24, "SOL. — THE MATING TIP'S CLOSEST PASS: 45 mm FROM THE PINION CENTRE vs A 43.75 mm ROOT", 11.5, c502.ink))
  g.push(tomQHalo(400, 296, 'fig s2 — clearance is structural: a − RA = 150 − 105 = 45 > 43.75 by the 0.25m the systems table guarantees', 11, c502.mid))
  return tomQSvg(800, 310, 'Clearance ledger', g.join(''))
}
// local helper for s2: the pinion base circle at scale
function rb55(sc: number): number { return 50 * Math.cos(Math.PI / 9) * sc }
// tiny local point helper (keeps the s2 builder honest about geometry)
function DOMPointLike(x0: number, y0: number, x1: number, y1: number, d: number): { x: number; y: number } {
  const dx = x1 - x0, dy = y1 - y0
  const len = Math.hypot(dx, dy)
  return { x: x0 + (dx / len) * d, y: y0 + (dy / len) * d }
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonTom502: Lesson = {
  id: 'tom-tooth-terms-interference',
  number: '5.2',
  title: 'Tooth Terminology and Interference',
  concepts: [
    'module and circular pitch',
    'addendum and dedendum',
    'clearance and working depth',
    'systems of gear teeth',
    'interference',
    'undercutting',
    'minimum teeth floor',
    'profile shift remedy',
  ],
  objectives: [
    'name every circle and depth of a gear tooth and compute them from the module',
    'compare the 20° full-depth, 20° stub and 14½° systems from their proportions tables',
    'derive the rack minimum-teeth floor from pure triangle geometry',
    "audit a real pair for interference using the tangent-point window and the pair's margins",
  ],
  prerequisites: ['tom-gearing-law-involute'],
  sources: [
    'khurmi-gupta-theory-of-machines-ch12',
    'khk-involute-gear-reference',
    'wikipedia-involute-gear',
    'gate-2026-me-syllabus',
  ],
  blocks: [
    { kind: 'para', text: 'A gear tooth looks like a simple bump on a rim. It is nothing of the kind: it is the most tightly named millimetre in the whole machine shop, because every one of its circles and depths is a design decision with consequences downstream — in the cutter geometry, in the mesh kinematics, and in the failure modes this seat prices. The vocabulary is not pedantry. When a drawing says addendum 1m and dedendum 1.25m, it is declaring how far the tooth rises above and drops below the pitch circle, and those two numbers alone decide whether the mating tip has breathing room, whether the tooth can be cut honestly, and whether the mesh will interfere at the root. Learn the names and the numbers together, because in gearing the names ARE the numbers.' },
    { kind: 'para', text: 'One practical reading makes the whole register concrete: the module is the cutter selector. A gear-cutting shop stocks hobs and cutters by module-and-pressure-angle — an m = 5, 20° hob cuts every 20° full-depth gear of module 5 regardless of tooth count — so the module line of a drawing is really a note about which tool will make the part. That is why the module is standardised in discrete steps (the ISO series: 1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10 …) and why designers snap their pitch diameters to the standard modules rather than the reverse: the tooth is sized around the tool that must cut it. Our register sits on the m = 5 step — mid-series, big enough for the engine-line powers the previous chapters carried, small enough that the pair\'s centre distance stays a hand-portable 150 mm.' },
    { kind: 'figure', caption: 'fig 5.2.1 — the tooth anatomy at scale: pitch 50, tip 55, root 43.75, thickness 7.854, and the 1.25 mm of clearance daylight.', svg: tomQF1() },
    { kind: 'heading', text: 'The terminology register' },
    { kind: 'para', text: 'Start with the two circles everything hangs from. The pitch circle is the rolling-equivalent friction disc — the circle whose circumference would transmit the same motion by pure rolling; for our pinion it sits at r = mt/2 = 50 mm. The base circle, from seat 5.1, is the reel the involute unwinds from: rb = r·cos φ = 46.985 mm, invisible on the finished tooth but governing everything the flank does. Between those two circles lies the tooth\'s pitch-line business. The circular pitch p = πm is the arc allowance each tooth occupies on the pitch circumference — π × 5 = 15.708 mm for our register — and the tooth thickness is half of it, 7.854 mm, the material width at the pitch circle. Module m itself is the master dollar: one number (D/T, millimetres of pitch diameter per tooth) that sizes every radius, every depth, every cutter. The inch world keeps the reciprocal — diametral pitch, teeth per inch of pitch diameter — and the two convert as m = 25.4/P.' },
    { kind: 'para', text: 'Now the depths. The addendum is the rise above the pitch circle: 1m = 5 mm in our full-depth register, so the tip circle sits at rA = 55 mm. The dedendum is the fall below it: 1.25m = 6.25 mm, putting the root circle at 43.75 mm. The difference between those two depths is the clearance, 0.25m = 1.25 mm — the deliberate daylight by which the mating tip passes the root without touching. The working depth is the depth of actual engagement, addendum plus addendum = 2m = 10 mm; the whole depth is the total cut, dedendum plus addendum = 2.25m = 11.25 mm; and the systems table carries both identities exactly (working = 2 × addendum for equal-addendum pairs, whole = working + clearance). Above the pitch circle the flank is called the face; below it, the flank proper. The top land is the tip\'s flat; the root fillet blends the flank into the root circle; and backlash is the deliberate thinning of the tooth below p/2 so the pair can mesh without jamming on thermal growth and cutting error.' },
    { kind: 'table', caption: 'the systems proportions (all identities engine-checked: working = 2 × add; whole = working + clearance)', head: ['particular', '14½° full / 20° full', '20° stub'], rows: [
      ['addendum', '1m', '0.8m'],
      ['dedendum', '1.25m', '1m'],
      ['working depth', '2m', '1.6m'],
      ['whole (total) depth', '2.25m', '1.8m'],
      ['tooth thickness', '1.5708m', '1.5708m'],
      ['clearance', '0.25m', '0.2m'],
      ['fillet radius', '0.4m', '0.4m'],
    ] },
    { kind: 'para', text: 'Backlash deserves its honest paragraph, because it is the one deliberate imperfection in the register. A mesh cut with teeth exactly p/2 thick would jam the moment temperature or cutting error made either wheel grow: the flanks would bind before the load could pass. So the tooth is thinned — a few hundredths of the module per flank — and the mesh runs with a small circumferential freedom at the pitch point. The bookkeeping reads it as lost motion: reverse the drive and the output pauses while the backlash gap closes, an error instrumentation gears cannot afford. The three-way settlement is standard: power gears carry measurable backlash (roughly 0.04·m for our class of pair), instrument gears are cut nearly tight and adjusted by spring-loading or by twin-wide gears riding the flanks, and every drawing states the number it wants rather than leaving it to the shop.' },
    { kind: 'heading', text: 'The three systems' },
    { kind: 'para', text: 'The proportions above are not one design but a family of standardised systems, and choosing among them is choosing a personality. The 14½° composite system is the Brown-and-Sharpe heritage — its tooth blends cycloidal flanks with an involute arc, and its 14½° pressure angle survives in old American gear trains. The 14½° full-depth involute keeps the angle but goes pure involute. The 20° full-depth involute is our register\'s system and the modern default. The 20° stub shortens the tooth to addendum 0.8m and dedendum 1m — on our module that is a 4 mm tip and a 5 mm root instead of 5 and 6.25 — trading tooth height for root strength. On the same 20-tooth pinion, fig 5.2.2 draws all three personalities to scale: the stub tip visibly shorter, the 14½° flank visibly leaning flatter.' },
    { kind: 'figure', caption: 'fig 5.2.2 — the three personalities on the same pinion: full-depth, stub, and the leaning 14½° flank.', svg: tomQF2() },
    { kind: 'para', text: 'Read the comparison figure once more with the register\'s numbers in hand, because the drawing is honest to the tenth of a millimetre. The full-depth tooth rises 5 mm above the pitch circle and falls 6.25 below it — tip circle 55, root 43.75. The stub tooth rises 4 and falls 5 — tip 54, root 45 — and its working depth shrinks from 10 mm to 8: the whole engagement window the mesh ever gets. The 14½° variant keeps the full-depth depths but leans its flanks: the pressure angle governs the base circle (46.985 mm at 20°, a larger 48.299 mm at 14½° — cos 14.5° keeps more of the radius), which is precisely why the old angle needs bigger minimum tooth counts: a bigger base circle leaves a shallower involute span below the pitch point, and the rack floor climbs. One angle, one circle, one floor — the systems are not style choices but a single geometric dial.' },
    { kind: 'callout', tone: 'historical', title: 'Where 14½° came from', text: 'The 14½° angle is 29/4 degrees — half of 29°, chosen by the old American composite system so that the sine of the angle works out to almost exactly one quarter (sin 14.5° = 0.2504). Shop arithmetic of the 1900s loved a quarter: the floor law\'s trigonometry dropped to simple division by four. The angle\'s convenience made it standard for half a century; the interference floor is what unmade it.' },
    { kind: 'para', text: 'The table\'s depths also carry the vocabulary\'s quiet redundancy, and knowing which identities are DEFINITIONS versus CHECKS is the examiner\'s edge. Working depth = 2 × addendum is true only for equal-addendum systems — the standard ones — while whole = working + clearance is true by construction for every system on the table. When a problem quotes three of the four depths, the fourth falls out of the identity chain rather than the memory: whole 11.25 mm, working 10 mm, clearance 1.25 mm on our register — each closable from the others, each engine-checked before this page was written. Learn the identities, not the numbers; the numbers follow from m = 5 in one multiplication each.' },
    { kind: 'para', text: 'Before leaving the systems, price the fillet line at the bottom of the table. The 0.4m fillet radius is not decoration: the root blend is where tooth bending stress concentrates, and a generous, cleanly generated fillet is worth real fatigue life. The generating cutter builds the fillet automatically — its tip corners sweep the root space between teeth — and the systems table\'s clearance (0.25m full-depth, 0.2m stub) exists precisely so the mating tip can pass the fillet\'s crest without touching it. Cut the clearance away and the mesh runs to a hard stop at engagement; the table\'s last rows are the quiet difference between a gearbox that runs cool for decades and one that flogs its own root circles at every start-up.' },
    { kind: 'para', text: 'The module\'s series steps close the register\'s arithmetic neatly. Drop to m = 4 on the same tooth counts and every radius shrinks by a fifth — pitch circles 40/80, centre distance 120 — but the tooth thickens relative to its loads only if the module\'s rise in tooth size outpaces the load, which is the whole sizing game: bigger module for more torque at the same speed, smaller module for more teeth in the same space. The systems table\'s coefficients never change with the step — 1m is always 1m — so a design\'s module choice moves every dimension together while the vocabulary stays fixed. That single-knob behaviour is why the module, not the pitch diameter, is the number stamped on the cutter.' },
    { kind: 'heading', text: 'The interference problem' },
    { kind: 'para', text: 'Here is the involute\'s one honest weakness, and it grows straight out of seat 5.1\'s construction. The involute exists only outside its base circle — the string cannot unwind inside the reel. The flank zone between the base circle and the root circle is therefore NOT involute material: on our pinion that band measures r − rb = 50 − 46.985 = 3.015 mm of radial depth, and on the wheel — the bigger wheel, the deeper band — R − Rb = 100 − 93.969 = 6.031 mm. Fig 5.2.3 shades both. Everything the mesh does above those bands is honest involute contact along the fixed pressure line; the bands themselves are the profile\'s forbidden zone.' },
    { kind: 'para', text: 'Interference is what happens when a mating tip tries to reach into that zone. The contact window along the line of action is bounded by the two base-circle tangent points — N on the wheel side at PN = R·sin φ = 34.202 mm from the pitch point, M on the pinion side at PM = r·sin φ = 17.101 mm. If the wheel\'s tip crosses the line of action farther out than N, or the pinion\'s tip farther out than M, the contact would have to happen on non-involute flank — and rigid profiles cannot negotiate that gracefully: the tip gouges the root instead. The engine prices our pair\'s crossings: the approach tip K lands at KP = 12.646 mm from P — 21.556 mm short of N — and the recess tip L lands at PL = 11.490 mm — 5.611 mm short of M. Both crossings sit inside the window with margin to spare: our 20/40 pair at 20° full depth does NOT interfere. Note the honest asymmetry: the wheel side carries the thin margin, because the wheel is the greedy side of this pair.' },
    { kind: 'figure', caption: 'fig 5.2.3 — the forbidden bands: 3.015 mm of pinion flank and 6.031 mm of wheel flank live below their base circles.', svg: tomQF3() },
    { kind: 'para', text: 'The generating view makes the band concrete. A rack cutter does not carve the finished profile in one pass — it generates it: the blank and the rack roll together as the cutter strokes, and the involute flank emerges as the envelope of the rack\'s straight cutting edges. Every point of the finished flank is therefore a witness of a rolling instant, and the envelope only exists where the rolling geometry reaches — above the base circle. Below it, the cutter\'s tip path still sweeps (that is what cuts the root clearance and the fillet), but what it leaves there is not involute and never can be. Interference is precisely a mating tip demanding contact from that swept-but-not-generated zone: the geometry cannot answer, the metal yields, and the gouge is the record.' },
    { kind: 'para', text: 'Which tip is the dangerous one is worth fixing in memory, because the two remedies differ. The approach contact begins when the WHEEL\'s tip first meets the pinion\'s flank — so a greedy wheel addendum threatens the pinion\'s root, and the wheel-side window N is the pinion\'s shield. The recess contact ends when the PINION\'s tip last touches the wheel\'s flank — so a greedy pinion addendum threatens the wheel\'s root, and the pinion-side window M is the wheel\'s shield. In our pair the wheel is the bigger body with the farther-reaching addendum circle (105 mm against the pinion\'s 55), yet its margin is the thin one: 5.611 mm against 21.556 mm. The reason is the window geometry, not the sizes — the pinion\'s shield M is intrinsically the narrow one (r·sin φ against R·sin φ), so the recess crossing, though shorter in absolute terms, sits proportionally closer to its limit. Interference audits always price BOTH margins; the thin one is the design\'s true verdict.' },
    { kind: 'figure', caption: 'fig 5.2.4 — the interference check priced: K and L inside the tangent window with margins 21.556 and 5.611 mm.', svg: tomQF4() },
    { kind: 'derivation', title: 'The rack floor, derived from triangle geometry', statement: 'the minimum pinion tooth count for a standard-addendum rack, from the tangent-window geometry alone.', steps: [
      { label: 'Set the rack case', formula: 'R \\to \\infty', explanation: 'a rack is a wheel of infinite pitch radius — its base-circle tangent point N recedes to infinity, so the wheel-side limit vanishes and the pinion-side window M carries the whole constraint.' },
      { label: 'Locate the rack tip crossing', formula: 'KP_{rack} = \\frac{a}{\\sin\\varphi}', explanation: 'the rack\'s addendum line crosses the line of action at a/sin φ from the pitch point — one clean similar-triangles read on the inclined pressure line.' },
      { label: 'Impose the window', formula: '\\frac{a}{\\sin\\varphi} \\le r\\sin\\varphi \\;\\Rightarrow\\; a \\le r\\sin^2\\varphi', explanation: 'the crossing must not pass the pinion-side tangent point M at r·sin φ — the standard-addendum tooth is honest only inside its own involute span.' },
      { label: 'Solve for the tooth count', formula: 't_{min} = \\frac{2A}{\\sin^2\\varphi}', explanation: 'with a = A·m and r = mt/2 the module cancels: the floor depends only on the addendum coefficient and the pressure angle. Pure geometry, no memorised constant.' },
    ], result: 't_min = 2A/sin²φ — 17.097 → 18 teeth at 20° full depth, 31.903 → 32 at 14½°, 13.678 → 14 at 20° stub.' },
    { kind: 'para', text: 'The engine runs the law and floors it against the systems table — and all three rows close. At 20° full depth the floor is 2/sin²20° = 17.097, which rounds UP to 18 teeth: the table\'s row. At 14½° full depth it is 2/sin²14.5° = 31.903 → 32 teeth: the second row, and the reason the old angle needed big pinions. At 20° stub the smaller addendum coefficient softens the floor to 1.6/sin²20° = 13.678 → 14 teeth: the stub row. One derivation, three table rows, zero memorisation — this is what verify-first gearing looks like. The KHK industry reference quotes 17 teeth as the 20° no-undercut floor; the honest reconciliation is that 17.097 is the exact continuous threshold, so 17 teeth sit just below it and undercut, while 18 clears. Our floor agrees with theirs to the rounding.' },
    { kind: 'figure', caption: 'fig 5.2.5 — the φ lever computed: 2A/sin²φ across the working band, the three table rows floored.', svg: tomQF5() },
    { kind: 'para', text: 'The floor also has a shop-floor reading, and it closes the loop back to the module\'s cutter-selector role. Because the generating rack\'s straight edges must reach the whole flank, the minimum tooth count is really a statement about the cutter\'s tip corner clearance: below the floor, the corner sweeps through the flank\'s own territory and the tooth leaves the machine already undercut. Inspection therefore watches the root: a gear that passes the floor check shows a smooth involute from base circle outward and a clean fillet below it, while an undercutter shows the gouge\'s tell-tale nick where the flank should have met the fillet. The designer\'s floor law and the inspector\'s root check are the same fact read in two rooms.' },
    { kind: 'heading', text: 'Undercutting and the remedies' },
    { kind: 'para', text: 'What actually happens when a gear is cut below its floor? The cutter is a rack-tooth shape generating the involute, and on a too-small pinion its path sweeps below the base circle into the forbidden band: it removes root material the profile needed, leaving a thinned, undercut root. Undercutting is not a cosmetic flaw — it removes the tooth\'s strongest cross-section at exactly the point bending stress concentrates, and it also cuts away part of the working flank, shortening the mesh. Fig s1 in the exercises draws the gouge on a 12-tooth pinion at 20° full depth: 12 < 18, so the cutter bites and the root pays.' },
    { kind: 'para', text: 'The remedy ladder prices four exits. More teeth: run the pinion at or above the floor — the cleanest cure, paid in space and centre distance. A bigger pressure angle: the φ lever of fig 5.2.5, which moved the whole industry from 14½° to 20° and halves the floor. Stub teeth: shrink the addendum to 0.8m and the floor drops to 14 — bought with the contact ratio, which on our own pair falls from 1.635 to 1.347 when the teeth are stubbed. Profile shift: slide the cutter outward relative to the blank, growing the effective tooth and relocating the profile — the modern precision answer, paid in a tuned pair of shifts that must balance across the mesh. And the fifth, subtler lever: a larger centre distance relaxes the approach-side window the same way it did in seat 5.1\'s stretch test. Every exit is honest; every exit pays. Fig 5.2.6 carries the ladder.' },
    { kind: 'figure', caption: 'fig 5.2.6 — the remedy ladder: four exits, each priced where it pays.', svg: tomQF6() },
    { kind: 'para', text: 'The profile-shift remedy deserves three more sentences, because it is the one the modern shop reaches for and the one the examiners love to price. Sliding the cutting rack outward by x·m (the shift coefficient x times the module) grows the tooth\'s effective thickness at the pitch circle and pushes the generated involute outward — the flank the cutter leaves starts higher above the base circle, so the forbidden band is effectively avoided even at tooth counts below the standard floor. The price is bookkeeping: a shifted pinion needs a shifted mate (or a tuned centre distance) so the mesh\'s working pressure angle and backlash come out right, and the strength gain at the root arrives with a slightly pointed tip at large shifts. The systems table\'s neat 1m/1.25m depths are the x = 0 default; every deviation from them is a deliberate, priced, balanced decision — never an accident.' },
    { kind: 'callout', tone: 'warn', title: 'The floor is about the CUTTER, not the mesh', text: 'The rack floor 2A/sin²φ is the condition for generating an honest involute flank with a standard rack cutter. A pair can sometimes RUN below the floor (the tips simply miss the fillet) — but the tooth is weakened by the undercut, and the examination answer is the floor, not the luck of the mesh.' },
    { kind: 'para', text: 'The register also shows why the vocabulary pays its way in conversation. Say addendum circle and every listener in the shop knows the same 55 mm circle; say tip circle and half the room draws a different edge. The standard terms are load-bearing: a drawing note that reads dedendum 1.25m to the 1.5708m thickness transmits a complete cutting instruction in six words, and the shop three cities away machines exactly the part the designer imagined. That shared precision is the systems table\'s real product — the vocabulary is the interface between design and manufacture, and this seat\'s register is its working example.' },
    { kind: 'para', text: 'A final shop-floor note ties the vocabulary to the inspection bench. The register\'s circles are checked with the tools the names deserve: the pitch diameter by measurement over precision pins seated in the tooth spaces (the pin size computed from the module and pressure angle), the root by ball-ended probes that trace the fillet, the profile by involute-testing machines that roll a master disc and compare the flank against the true inv-function curve. A gear that measures true on those instruments is the vocabulary made metal — every named depth where the drawing put it, the forbidden band clean, the fillet smooth. The terminology of this seat is not drawing decoration; it is the inspection plan\'s table of contents.' },
    { kind: 'para', text: 'Close the seat with the pair we actually own. Our 20/40 register at 20° full depth clears both tangent limits with margins 21.556 and 5.611 mm — no interference, no undercut, full-depth teeth at the standard 1m addendum. Its contact ratio, priced in the next seat, runs 1.635 — comfortably above the 1.2 design band. That is what a well-chosen pair looks like: every floor cleared with margin, every remedy unspent, and the vocabulary to prove it. The next seat closes the chapter with the bookkeeping — the ratios, the contact window and the sliding fee, all priced on the same register you can now name millimetre by millimetre.' },
    { kind: 'terms', items: [
      { term: 'module m', def: 'pitch diameter per tooth, D/T = 5 mm in our register; the one number that sizes every radius and depth.' },
      { term: 'circular pitch', def: 'p = πm — the arc allowance per tooth on the pitch circle (15.708 mm); tooth thickness is its half.' },
      { term: 'addendum / dedendum', def: 'the rise above (1m = 5 mm) and fall below (1.25m = 6.25 mm) the pitch circle; tip and root circles 55 and 43.75 mm.' },
      { term: 'clearance', def: 'dedendum − addendum = 0.25m — the daylight the mating tip passes the root by (1.25 mm on our pair).' },
      { term: 'working / whole depth', def: '2m of engagement depth; 2.25m of total cut — both identities engine-checked.' },
      { term: 'interference', def: 'a mating tip contacting flank below the base circle — the non-involute band gouged instead of rolled.' },
      { term: 'undercutting', def: 'the cutter removing root material below the base circle on a sub-floor tooth; the root thinned where stress concentrates.' },
      { term: 'rack floor', def: 't_min = 2A/sin²φ — the minimum-tooth law derived from the tangent window; 18 at 20° full depth, 32 at 14½°, 14 at 20° stub.' },
      { term: 'profile shift', def: 'the cutter offset that grows the effective tooth and dodges the floor — paid in a balanced pair of shifts and a tuned centre distance.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 5.2', items: [
      { q: 'For our register (m = 5 mm), the circular pitch p and tooth thickness read:',
        options: [
          'p = 15.708 mm, thickness = 5.000 mm',
          'p = 15.708 mm, thickness = 7.854 mm',
          'p = 14.761 mm, thickness = 7.381 mm',
          'p = 10.000 mm, thickness = 5.000 mm',
          'p = 15.708 mm, thickness = 15.708 mm',
        ], answer: 1, explain: 'p = πm = π × 5 = 15.708 mm and the thickness is its half, 7.854 mm. The 14.761 option is the BASE pitch (p·cos φ) — a different yardstick for a different circle; the other distractors misread the half-thickness law or confuse module with pitch.' },
      { q: 'The 20° stub system shortens the tooth to:',
        options: [
          'addendum 1.25m, dedendum 1m — a taller tip, shorter root',
          'addendum 0.8m, dedendum 1m — on our register a 4 mm tip and 5 mm root',
          'addendum 0.5m, dedendum 0.5m — a half-height tooth',
          'addendum 1m, dedendum 1.1m — a deeper root only',
          'addendum 1m, dedendum 1.25m — identical to full depth',
        ], answer: 1, explain: 'The stub system\'s defining move is the shortened addendum: 0.8m up, 1m down — 4 mm and 5 mm at our module. The proportions table carries the whole set (working 1.6m, whole 1.8m, clearance 0.2m), and the identity checks close exactly on those coefficients.' },
      { q: 'The rack minimum-teeth floor at 20° full depth is:',
        options: [
          '12 teeth, floored from 11.4',
          '14 teeth, floored from 13.678 — the stub row mistaken for full depth',
          '18 teeth, floored from the continuous threshold 17.097',
          '17 teeth exactly, by the KHK convention',
          '32 teeth, floored from 31.903',
        ], answer: 2, explain: 'The law 2A/sin²φ gives 17.097 at 20° with A = 1 — and the tooth count must clear the threshold, so 18 is the floor. The 17 quote is the industry\'s shorthand for the continuous threshold (17 teeth sit below 17.097 and undercut); 14 is the stub row and 32 the 14½° row.' },
      { q: 'Interference becomes possible when:',
        options: [
          'a mating tip crosses the line of action beyond a base-circle tangent point',
          'the base circle is larger than the pitch circle',
          'the circular pitch exceeds the base pitch',
          'the pressure angle exceeds the friction angle',
          'the tooth thickness drops below half the circular pitch',
        ], answer: 0, explain: 'The contact window along the line of action is bounded by the tangent points N and M; a tip crossing outside the window demands contact on non-involute flank, which gouges. The base circle is always the SMALLER circle (rb = r·cos φ), the pitch/base relation is normal geometry, and the friction angle belongs to lubrication.' },
      { q: 'Stubbing our pair (full-depth → stub) moves the contact ratio from 1.635 to 1.347. The honest reading is:',
        options: [
          'the ratio changed because the tooth counts changed',
          'the sliding velocity doubled with the shorter teeth',
          'nothing changed — contact ratio is tooth-count-only',
          'the mesh is now broken — below 1 the pair disengages',
          'the mesh stays continuous but carries less margin — the stub remedy\'s price',
        ], answer: 4, explain: 'Both ratios sit above 1 (continuity) and above the 1.2 design floor — the mesh is healthy, just with less load-sharing margin. Stubbing shortened the teeth, which shortened the contact window (KL 24.136 → 19.876 mm) while the base pitch stayed 14.761. The tooth counts never moved, so the velocity ratio is untouched, and the sliding law rides QP, not the tooth height.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 5.2', sets: [
      { level: 'L1', questions: [
        { q: 'Define module, and explain why one number sizes the whole tooth.',
          solution: [
            'Split the definition from its reach.',
            'Take the definition: module m = pitch diameter / tooth count — 5 mm in our register.',
            'Take the reach: every radial dimension of the standard systems is a coefficient times m — pitch radius mt/2, addendum 1m, dedendum 1.25m, thickness 1.5708m.',
            'Check the consequence: one cutter per module-and-pressure-angle cuts every tooth count in the system — the module is what makes gears interchangeable.',
          ], answer: 'm = D/T; every standard depth and radius is a fixed coefficient of it.' },
        { q: 'Name the two circles of a tooth and say which one is invisible on the finished gear but governs the flank.',
          solution: [
            'Split the two circles and their roles.',
            'Take the pitch circle: the rolling-equivalent disc, visible in every drawing, carrying the circular pitch and thickness bookkeeping.',
            'Take the base circle: rb = r·cos φ = 46.985 mm — never machined, never seen, yet the involute unwinds from it and the ratio ultimately rides it.',
            'Hence the paradox: the most important circle of the tooth is the one the finished gear cannot show.',
          ], answer: 'Pitch circle (the bookkeeping) and base circle (the law) — the base circle is invisible and decisive.' },
        { q: 'What is backlash, and why is a gear tooth deliberately cut thin?',
          solution: [
            'Split the quantity from its purpose.',
            'Take the quantity: backlash is the deliberate gap between mating flanks — the tooth cut slightly thinner than p/2.',
            'Take the purpose: thermal growth, cutting error and bearing play would otherwise jam the mesh; the gap lets the pair run free.',
            'Check the cost: backlash adds a small lost motion at reversal — instrumentation gears pay for tightness by cutting backlash nearly out.',
          ], answer: 'Deliberate flank clearance so the mesh never jams — paid in reversal lost-motion.' },
      ] },
      { level: 'L2', questions: [
        { q: 'For our register (m = 5 mm), compute the circular pitch, the tooth thickness, and the whole depth.',
          solution: [
            'Split the three quantities and run the coefficients.',
            'Take the circular pitch: p = πm = 15.708 mm.',
            'Take the thickness: p/2 = 7.854 mm (the 1.5708m coefficient of the systems table).',
            'Take the whole depth: 2.25m = 2.25 × 5 = 11.25 mm (dedendum 6.25 + addendum 5).',
            'Check the identity: working depth 2m = 10 mm + clearance 0.25m = 1.25 mm gives 11.25 mm — the table\'s total-depth identity closes.',
          ], answer: 'p = 15.708 mm; thickness 7.854 mm; whole depth 11.25 mm.' },
        { q: 'Compute the clearance on our pair and explain what it protects.',
          solution: [
            'Split the number from the protection.',
            'Take the number: clearance = dedendum − addendum = 6.25 − 5 = 1.25 mm = 0.25m (engine-checked identity).',
            'Take the protection: the mating wheel tip passes the pinion root at a − RA = 150 − 105 = 45 mm from the pinion centre against a 43.75 mm root — 1.25 mm of daylight, exactly the clearance.',
            'Hence the design law: the tip never drags the root even at full engagement — the systems table builds the breathing room in.',
          ], answer: '1.25 mm — the daylight between the mating tip\'s closest pass (45 mm) and the root circle (43.75 mm).' },
        { q: 'A wheel of our register has 40 teeth. Compute its root-circle radius and its non-involute zone depth.',
          solution: [
            'Split the two radii.',
            'Take the root: R − 1.25m = 100 − 6.25 = 93.75 mm.',
            'Take the base: Rb = R·cos 20° = 93.969 mm (engine truth).',
            'Now the zone: R − Rb = 100 − 93.969 = 6.031 mm of flank below the base circle — non-involute material.',
            'Check the comparison: the wheel\'s zone is twice the pinion\'s 3.015 mm — the bigger wheel owns the deeper forbidden band, which is why the interference margins are thinnest on the wheel side.',
          ], answer: 'Root 93.75 mm; zone 6.031 mm — twice the pinion\'s band.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Convert our pair to the stub system: compute the new tip and root circles and the new working depth.',
          solution: [
            'Split the conversion into the two coefficient changes.',
            'Take the tip: rA_stub = r + 0.8m = 50 + 4 = 54 mm (was 55).',
            'Take the root: root_stub = r − 1m = 50 − 5 = 45 mm (was 43.75).',
            'Take the working depth: 1.6m = 8 mm (was 10) — the engagement window shrank 2 mm.',
            'Check the whole: working 8 + clearance 1 = 9 mm = 1.8m — the stub row\'s identity closes.',
            'Check the window: the stub\'s shorter teeth shrink the contact ledger to KP = 10.360 + PL = 9.516 = KL 19.876 mm — the ε 1.347 the remedy ladder charged.',
          ], answer: 'Tip 54 mm, root 45 mm, working depth 8 mm.' },
        { q: 'Compare the two systems\' tooth thickness at the pitch circle and say why it does not change.',
          solution: [
            'Split the coefficient from the geometry it touches.',
            'Take the coefficient: thickness = 1.5708m in BOTH systems — 7.854 mm at our module.',
            'Take the reason: stubbing changes the tooth\'s HEIGHT (addendum and dedendum), not its arc allowance at the pitch circle.',
            'Check the bookkeeping: the pitch circle, circular pitch and thickness belong to the pitch geometry the two systems share; only the depths above and below it move.',
          ], answer: 'Unchanged at 7.854 mm — stubbing trims height, not pitch-circle width.' },
        { q: 'The 14½° composite system appears in heritage gear trains. State its place in the proportions table and the one number that makes it a different personality.',
          solution: [
            'Split the row from the personality.',
            'Take the row: the composite system shares the full-depth coefficients — addendum 1m, dedendum 1.25m, thickness 1.5708m, clearance 0.25m, fillet 0.4m.',
            'Take the personality: the 14½° pressure angle — the flank leans flatter, the obliquity is thinner, the inv-function sits lower (0.005545 vs 0.014904).',
            'Hence the cost: the same geometry carries the 32-tooth rack floor — the old angle needed big pinions, which is the number that retired it.',
          ], answer: 'Same depths as full-depth, but at 14½° — and that angle prices the 32-tooth floor.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Derive the rack floor value at 20° full depth and floor it to the systems-table row.',
          solution: [
            'Split the derivation from the floor.',
            'Take the law: t_min = 2A/sin²φ with A = 1, φ = 20°.',
            'Compute: sin²20° = 0.116978, so t_min = 2/0.116978 = 17.097 (engine truth).',
            'Floor: a tooth count must CLEAR the threshold, so 18 teeth — the table\'s row.',
            'Check the neighbourhood: 17 teeth sit below 17.097 and undercut — the KHK 17-quote is the continuous threshold itself.',
          ], answer: '17.097 → 18 teeth.' },
        { q: 'Compute the stub-system floor at 20° and explain how the shorter tooth bought it.',
          figures: [{ caption: 'what the cutter does below the floor: the 12-tooth gouge', svg: tomQS1() }],
          solution: [
            'Split the computation from the mechanism.',
            'Take the law: t_min = 2A/sin²φ with A = 0.8.',
            'Compute: 1.6/0.116978 = 13.678 → floor 14 teeth (engine truth) — four teeth below the full-depth floor.',
            'Now the mechanism: the stub\'s shorter addendum pulls the cutter\'s tipping path up, away from the base circle, so the forbidden band is reached later — smaller pinions clear.',
            'Hence the price ledger: the rescue costs contact ratio (1.635 → 1.347 on our pair) — shorter teeth, shorter window, less load-sharing margin.',
          ], answer: '13.678 → 14 teeth; the shorter addendum buys the lower floor at the contact ratio\'s expense.' },
        { q: 'A heritage pair runs a 14½° full-depth pinion. What is its floor, and what does that number explain about old gearboxes?',
          solution: [
            'Split the computation from the explanation.',
            'Take the law: 2/sin²14.5° = 2/0.062724 = 31.903.',
            'Floor: 32 teeth — the table\'s row.',
            'Now the explanation: every pinion in a 14½° train needed at least 32 teeth to be cut honestly — big pinions, big centres, heavy boxes.',
            'Hence the history: the 20° step (floor 18) is what let gearboxes shrink; the old angle survives where the teeth are already big and slow.',
          ], answer: '31.903 → 32 teeth — the number that kept 14½° gearboxes large.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Audit our 20/40 pair for interference using the tangent-point window: price both margins.',
          figures: [{ caption: 'the wheel tip\'s closest pass vs the pinion root — the structural clearance', svg: tomQS2() }],
          solution: [
            'Split the audit into the two windows.',
            'Take the wheel-side window: PN = R·sin φ = 34.202 mm; the approach tip crosses at KP = 12.646 mm — a margin of 21.556 mm.',
            'Take the pinion-side window: PM = r·sin φ = 17.101 mm; the recess tip crosses at PL = 11.490 mm — a margin of 5.611 mm.',
            'Check the verdict: both crossings inside the window with healthy margin — the pair does NOT interfere.',
            'Hence the honest note: the wheel side carries the thin margin (5.611 mm) — the greedy side of this pair.',
          ], answer: 'Margins 21.556 mm (wheel side) and 5.611 mm (pinion side) — clean pair, thin side noted.' },
        { q: 'Explain why the wheel\'s non-involute zone (6.031 mm) is deeper than the pinion\'s (3.015 mm) yet the interference margins favour the wheel side.',
          solution: [
            'Split the two facts and resolve the apparent tension.',
            'Take the zones: the band depth is r(1 − cos φ) — it grows with the pitch radius, so the wheel\'s 6.031 mm is twice the pinion\'s 3.015 mm.',
            'Take the margins: the window half-widths are r·sin φ and R·sin φ — the wheel side window (34.202 mm) is the WIDE one, and the tips (12.646/11.490 mm) sit far inside it.',
            'Resolve: the zone is about the FLANK\'s own material; the margin is about the TIP\'s crossing — a big wheel has both a deeper band and a much wider window, and the window wins.',
            'Hence the read: zone depth scales with radius, but so does the window — interference is decided by the crossing, not the band.',
          ], answer: 'The band scales with radius but so does the tangent window — the wheel\'s wide window (34.202 mm) is what saves it.' },
      ] },
      { level: 'L6', questions: [
        { q: 'A design brief demands a 12-tooth pinion at 20° full depth. Diagnose, then prescribe with numbers from the remedy ladder.',
          solution: [
            'Split the diagnosis from the prescription.',
            'Take the diagnosis: the floor at 20° full depth is 17.097 → 18 teeth; 12 < 18, so the cutter undercuts the root — fig s1\'s gouge.',
            'Now remedy one, teeth: raise the pinion to 18 — the clean cure, paid in centre distance and space.',
            'Now remedy two, stub: at A = 0.8m the floor is 13.678 → 14; 12 still undercuts — stub alone does not save this pinion.',
            'Now remedy three, profile shift: the cutter offset grows the effective tooth; the precision answer, paid in a balanced shift pair.',
            'Hence the prescription: 18 full-depth teeth if the housing allows; otherwise a profile-shifted 12-tooth pinion against a shifted mate — and never a bare 12-tooth full-depth cut.',
          ], answer: '12 < 18 undercuts; the exits are 18 teeth (space) or a profile-shifted pair (precision) — stub alone stops at 14.' },
      ] },
    ] },
  ],
}



// seat 5.3 (tom503), ENG RUN 45 — theory-of-machines ch.5 'Toothed
// Gearing', the chapter close. Orchestrator direct-write on the banked
// spec (spec-tom503.md) after the wave died empty (3 launches — the
// degraded-gateway law's fifth cycle) and the ninth recycle was ridden
// mid-run. Every number rides scripts/pin_check_tm5.py (77 checks,
// 0 FAILURES) at engine truth exactly, SOURCE_LOG key eng-tm-ch05-ground.
// Helper family tomR (c503, f503). STUDY-NEVER-REPRODUCE absolute: the
// SPUR-PAIR register is OURS, the exposition and every drawing are ours.

// ------------------------------------------------------------------
// helper family tomR — palette c503, font f503 (seat 5.3 only)
// ------------------------------------------------------------------
const c503 = { ink: '#1a2332', mid: '#5f6b7a', teal: '#0e7490', tealInk: '#155e75', amber: '#92400e', orange: '#5b21b6', red: '#991b1b', green: '#166534', panel: '#dde5ed', sep: '#8fa0b0', white: '#ffffff' }
const f503 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomRSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomRTxt = (x: number, y: number, s: string, size = 13, color = c503.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f503}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomRLine = (x1: number, y1: number, x2: number, y2: number, color = c503.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomRCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c503.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomRDot = (x: number, y: number, color = c503.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomRHalo = (x: number, y: number, s: string, size = 13, color = c503.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f503}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// the SPUR-PAIR register (ours): w1 = 20 rad s^-1, t = 20 / T = 40,
// w2 = 10, VR = 2, v = 1.0 m/s; pb = 14.761; KL = 24.136; eps = 1.635.
// pin_check_tm5 truth throughout.
const W1503 = 20.0
const T503 = 20, TW503 = 40
const W2503 = W1503 * T503 / TW503
const N1503 = (W1503 * 60) / (2 * Math.PI)
const N2503 = (W2503 * 60) / (2 * Math.PI)

// ------------------------------------------------------------------
// body figure 1 — the four readings of one ratio
// ------------------------------------------------------------------
const tomRF1 = (): string => {
  const g: string[] = []
  g.push(tomRTxt(400, 24, 'ONE RATIO, FOUR READINGS — THE LEDGER CARD OF OUR 20/40 PAIR', 11.5, c503.ink))
  const cy = 150, cx1 = 190, cx2 = 560, sc = 0.95
  g.push(tomRCirc(cx1, cy, 50 * sc, 'none', c503.ink, 2.2))
  g.push(tomRCirc(cx2, cy, 100 * sc, 'none', c503.ink, 2.2))
  g.push(tomRDot(cx1, cy, c503.ink, 3.5))
  g.push(tomRDot(cx2, cy, c503.ink, 3.5))
  g.push(tomRHalo(cx1, cy + 4, '20 T', 10.5, c503.ink))
  g.push(tomRHalo(cx2, cy + 4, '40 T', 10.5, c503.ink))
  g.push(tomRHalo(cx1, cy - 50 * sc - 10, 'ω₁ 20 rad s⁻¹ · 190.986 rpm', 10.5, c503.tealInk, 'middle'))
  g.push(tomRHalo(cx2, cy - 100 * sc - 10, 'ω₂ 10 rad s⁻¹ · 95.493 rpm', 10.5, c503.tealInk, 'middle'))
  g.push(tomRHalo(cx1, cy + 50 * sc + 16, 'D₁ 100 mm', 10.5, c503.mid, 'middle'))
  g.push(tomRHalo(cx2, cy + 100 * sc + 16, 'D₂ 200 mm', 10.5, c503.mid, 'middle'))
  const rows: [string, string][] = [
    ['teeth', 'ω₁/ω₂ = T/t = 40/20 = 2'],
    ['diameters', 'D₂/D₁ = 200/100 = 2'],
    ['speeds', 'N₁/N₂ = 190.986/95.493 = 2'],
    ['rates', 'ω₁·r = ω₂·R = 1.0 m s⁻¹ at P'],
  ]
  let y = 62
  for (const [k, v] of rows) {
    g.push(tomRHalo(368, y + 8, k, 10.5, c503.amber, 'end'))
    g.push(tomRHalo(384, y + 8, v, 10.5, c503.ink, 'start'))
    y += 24
  }
  g.push(tomRTxt(400, 288, 'fig 5.3.1 — the ledger card: teeth, diameters, rpm and rates all read the same 2:1', 11, c503.mid))
  return tomRSvg(800, 300, 'Four readings of one ratio', g.join(''))
}

// ------------------------------------------------------------------
// body figure 2 — the rolling pitch circles, no slip at P
// ------------------------------------------------------------------
const tomRF2 = (): string => {
  const g: string[] = []
  g.push(tomRTxt(400, 24, 'WHY THE RATIO IS EXACT: THE PITCH CIRCLES ROLL WITHOUT SLIP AT P', 11.5, c503.ink))
  const cy = 160, o1 = 200, o2 = 200 + 150 * 1.05
  const sc = 1.05
  g.push(tomRCirc(o1, cy, 50 * sc, 'none', c503.ink, 2.2))
  g.push(tomRCirc(o2, cy, 100 * sc, 'none', c503.ink, 2.2))
  g.push(tomRCirc(o1, cy, 46.985 * sc, 'none', c503.teal, 1.4, '5 4'))
  g.push(tomRCirc(o2, cy, 93.969 * sc, 'none', c503.teal, 1.4, '5 4'))
  const px = o1 + 50 * sc
  g.push(tomRDot(px, cy, c503.amber, 5))
  g.push(tomRHalo(px + 4, cy + 20, 'P', 12, c503.amber))
  g.push(tomRHalo(px - 6, cy - 26, 'v = 1.0 m s⁻¹', 10.5, c503.amber, 'middle'))
  g.push(tomRHalo(o1, cy - 50 * sc - 10, 'rb 46.985 (dashed)', 10.5, c503.tealInk, 'middle'))
  g.push(tomRHalo(o2, cy - 100 * sc - 10, 'Rb 93.969 (dashed)', 10.5, c503.tealInk, 'middle'))
  g.push(tomRHalo(o1, cy + 50 * sc - 14, 'r 50', 10.5, c503.ink, 'middle'))
  g.push(tomRHalo(o2, cy + 100 * sc - 14, 'R 100', 10.5, c503.ink, 'middle'))
  g.push(tomRTxt(400, 288, 'fig 5.3.2 — the no-slip instant: solid pitch circles carry 1.0 m s⁻¹ at P; dashed base circles carry the law', 11, c503.mid))
  return tomRSvg(800, 300, 'No-slip at the pitch point', g.join(''))
}

// ------------------------------------------------------------------
// body figure 3 — the contact window and the contact ratio
// ------------------------------------------------------------------
const tomRF3 = (): string => {
  const g: string[] = []
  g.push(tomRTxt(400, 24, 'THE CONTACT WINDOW: KL = 24.136 mm LAID AGAINST THE BASE PITCH pb = 14.761 mm', 11.5, c503.ink))
  const x0 = 110, y0 = 200
  const sc = 11
  const len = 24.136 * sc
  g.push(tomRLine(x0, y0, x0 + len, y0, c503.teal, 5))
  g.push(tomRDot(x0, y0, c503.amber, 4.5))
  g.push(tomRHalo(x0, y0 - 14, 'K (approach)', 10.5, c503.amber, 'middle'))
  g.push(tomRDot(x0 + len, y0, c503.orange, 4.5))
  g.push(tomRHalo(x0 + len, y0 - 14, 'L (recess)', 10.5, c503.orange, 'middle'))
  const px = x0 + (24.136 - 11.490) * sc
  g.push(tomRDot(px, y0, c503.ink, 4))
  g.push(tomRHalo(px, y0 + 20, 'P (no slip)', 10.5, c503.ink, 'middle'))
  // base-pitch ticks
  let x = x0
  let i = 0
  while (x < x0 + len) {
    g.push(tomRLine(x, y0 - 8, x, y0 + 8, c503.mid, 1.8))
    x += 14.761 * sc
    i++
  }
  g.push(tomRHalo(x0 + len + 8, y0 + 8, 'the ' + (24.136 / 14.761).toFixed(3) + '-th tick', 10.5, c503.mid, 'start'))
  g.push(tomRHalo(400, 96, 'approach KP 12.646 + recess PL 11.490 = KL 24.136 mm', 11, c503.tealInk, 'middle'))
  g.push(tomRHalo(400, 116, 'ε = KL/pb = 1.635 tooth-pairs in mesh — more than one, always', 11, c503.tealInk, 'middle'))
  g.push(tomRHalo(400, 250, 'the stub variant: KL 19.876 → ε 1.347 — shorter teeth, thinner margin', 10.5, c503.amber, 'middle'))
  g.push(tomRTxt(400, 288, 'fig 5.3.3 — the load-sharing insurance: 1.635 pairs share every load instant', 11, c503.mid))
  return tomRSvg(800, 300, 'Contact window and ratio', g.join(''))
}

// ------------------------------------------------------------------
// body figure 4 — the sliding profile
// ------------------------------------------------------------------
const tomRF4 = (): string => {
  const g: string[] = []
  g.push(tomRTxt(400, 24, 'THE SLIDING BILL: vs = 30·QP, ZERO AT P, LINEAR TO THE TIPS', 11.5, c503.ink))
  const x0 = 140, y0 = 224, w = 520, h = 158
  const qMin = -17.101, qMax = 12.646
  const fx = (q: number): number => x0 + ((q - qMin) / (qMax - qMin)) * w
  const fy = (v: number): number => y0 - (v / 0.45) * h
  g.push(tomRLine(x0, y0, x0 + w, y0, c503.ink, 2))
  g.push(tomRLine(fx(0), y0, fx(0), y0 - h - 14, c503.sep, 1.6, '5 4'))
  g.push(tomRHalo(fx(0), y0 - h - 22, 'P: 0 — pure roll', 10.5, c503.tealInk, 'middle'))
  // the V drawn from its three PINNED readings: L 0.344, zero at P, K 0.379
  g.push(`<polyline points="${fx(qMin).toFixed(1)},${fy(0.344).toFixed(1)} ${fx(0).toFixed(1)},${y0.toFixed(1)} ${fx(qMax).toFixed(1)},${fy(0.379).toFixed(1)}" fill="none" stroke="${c503.teal}" stroke-width="3"/>`)
  g.push(tomRDot(fx(qMax), fy(0.379), c503.amber, 4.5))
  g.push(tomRHalo(fx(qMax) - 10, fy(0.379) - 10, 'K 0.379', 10.5, c503.amber, 'middle'))
  g.push(tomRDot(fx(qMin), fy(0.344), c503.orange, 4.5))
  g.push(tomRHalo(fx(qMin) + 58, fy(0.344) + 16, 'L 0.344', 10.5, c503.orange, 'middle'))
  g.push(tomRHalo(x0 + w / 2, y0 + 20, 'QP, mm  (wheel side ← → pinion side)', 10.5, c503.mid, 'middle'))
  g.push(tomRHalo(400, 288, 'fig 5.3.4 — the friction fee\'s shape: the approach tip slides 0.035 m s⁻¹ faster than the recess tip', 11, c503.mid))
  return tomRSvg(800, 300, 'Sliding profile', g.join(''))
}

// ------------------------------------------------------------------
// body figure 5 — the torque-power ledger
// ------------------------------------------------------------------
const tomRF5 = (): string => {
  const g: string[] = []
  g.push(tomRTxt(400, 24, 'THE BALANCE: ω HALVED, TORQUE DOUBLED, POWER FLAT (LOSSLESS)', 11.5, c503.ink))
  const rows: [string, string, string, string][] = [
    ['pinion', '20 rad s⁻¹', 'T = 100 N·m', 'P = 2000 W'],
    ['wheel', '10 rad s⁻¹', 'T = 200 N·m', 'P = 2000 W'],
  ]
  let y = 70
  for (const [name, om, tq, pw] of rows) {
    g.push(`<rect x="120" y="${y}" width="560" height="56" rx="10" fill="${c503.panel}" stroke="${c503.mid}" stroke-width="1.4"/>`)
    g.push(tomRHalo(160, y + 33, name, 12, c503.ink, 'middle', '700'))
    g.push(tomRHalo(320, y + 33, om, 11.5, c503.tealInk, 'middle'))
    g.push(tomRHalo(470, y + 33, tq, 11.5, c503.amber, 'middle'))
    g.push(tomRHalo(610, y + 33, pw, 11.5, c503.green, 'middle'))
    y += 74
  }
  g.push(tomRHalo(400, 240, 'P = ω·T closes on both shafts: 20 × 100 = 2000 = 10 × 200', 11, c503.ink, 'middle'))
  g.push(tomRHalo(400, 260, 'the friction fee rides the sliding legs — priced qualitatively here, fully in ch.6', 10.5, c503.mid, 'middle'))
  g.push(tomRTxt(400, 288, 'fig 5.3.5 — the torque-power ledger of the lossless mesh', 11, c503.mid))
  return tomRSvg(800, 300, 'Torque-power ledger', g.join(''))
}

// ------------------------------------------------------------------
// body figure 6 — the ratio ladder
// ------------------------------------------------------------------
const tomRF6 = (): string => {
  const g: string[] = []
  g.push(tomRTxt(400, 24, 'THE RATIO LADDER: ONE 2:1 PAIR AS THE UNIT, COMPOUND TRAINS MULTIPLY', 11.5, c503.ink))
  // circles first, labels after — the halo + order law
  const r1 = 10 * 10 * 0.45 * 0.5 + 16, r40 = 20 * 10 * 0.45 * 0.5 + 16, r60 = 30 * 10 * 0.45 * 0.5 + 16
  g.push(tomRCirc(130, 105, r1, 'none', c503.teal, 2))
  g.push(tomRCirc(130 + r1 + r40, 105, r40, 'none', c503.teal, 2))
  g.push(tomRCirc(400, 105, r1, 'none', c503.amber, 2))
  g.push(tomRCirc(400 + r1 + r40, 105, r40, 'none', c503.amber, 2))
  g.push(tomRCirc(400, 195, r1, 'none', c503.orange, 2))
  g.push(tomRCirc(400 + r1 + r60, 195, r60, 'none', c503.orange, 2))
  g.push(tomRCirc(635, 150, r1, 'none', c503.mid, 2))
  g.push(tomRCirc(635 + r1 + r40, 150, r40, 'none', c503.mid, 2))
  g.push(tomRHalo(130, 105 + 56.5, 'one pair: 2:1', 10, c503.teal, 'middle'))
  g.push(tomRHalo(400, 105 + 56.5, 'compound: 2 × 2 = 4:1', 10, c503.amber, 'middle'))
  g.push(tomRHalo(400, 195 + 56.5, 'compound: 2 × 3 = 6:1', 10, c503.orange, 'middle'))
  g.push(tomRHalo(635, 150 + 56.5, 'idler between: 2:1, direction flipped', 10, c503.mid, 'middle'))
  g.push(tomRHalo(400, 272, 'the stage-count decision — few big steps vs many small ones — opens ch.6', 11, c503.ink, 'middle'))
  g.push(tomRHalo(400, 290, 'fig 5.3.6 — the bookkeeping beyond the pair: multiply entries, flip directions with idlers', 11, c503.mid))
  return tomRSvg(800, 300, 'Ratio ladder', g.join(''))
}

// ------------------------------------------------------------------
// solution figure s1 — the epsilon arithmetic (L3 flagship)
// ------------------------------------------------------------------
const tomRS1 = (): string => {
  const g: string[] = []
  g.push(tomRTxt(400, 24, 'SOL. — ε = KL/pb, THE ARITHMETIC OF LOAD SHARING', 11.5, c503.ink))
  const x0 = 120, y0 = 190, sc = 13
  const len = 24.136 * sc
  g.push(tomRLine(x0, y0, x0 + len, y0, c503.teal, 6))
  g.push(tomRHalo(x0 + len / 2, y0 - 16, 'KL = 24.136 mm (the whole window)', 11, c503.tealInk, 'middle'))
  let x = x0
  while (x <= x0 + len) {
    g.push(tomRLine(x, y0 - 9, x, y0 + 9, c503.amber, 2.2))
    x += 14.761 * sc
  }
  g.push(tomRHalo(x0 + 26, y0 + 26, 'pb 14.761', 10, c503.amber, 'middle'))
  g.push(tomRHalo(x0 + 26 + 14.761 * sc, y0 + 26, 'pb 14.761', 10, c503.amber, 'middle'))
  g.push(tomRHalo(400, 240, '24.136 / 14.761 = 1.635 — the second tooth always inside the window:', 11, c503.ink, 'middle'))
  g.push(tomRHalo(400, 258, 'every load instant is shared, and no hand-off is ever unloaded', 11, c503.ink, 'middle'))
  g.push(tomRTxt(400, 288, 'fig s1 — one window, 1.635 base pitches: the ε arithmetic made visible', 11, c503.mid))
  return tomRSvg(800, 300, 'Contact ratio arithmetic', g.join(''))
}

// ------------------------------------------------------------------
// solution figure s2 — the sliding fee picture (L4/L5 flagship)
// ------------------------------------------------------------------
const tomRS2 = (): string => {
  const g: string[] = []
  g.push(tomRTxt(400, 24, 'SOL. — WHERE THE FRICTION FEE IS PAID: THE MESH SHADED BY THE vs LAW', 11.5, c503.ink))
  const cy = 150, o1 = 190, sc = 1.0
  const o2 = o1 + 150 * sc
  g.push(tomRCirc(o1, cy, 50 * sc, 'none', c503.ink, 2))
  g.push(tomRCirc(o2, cy, 100 * sc, 'none', c503.ink, 2))
  const px = o1 + 50 * sc
  const dx = Math.sin(Math.PI / 9), dy = -Math.cos(Math.PI / 9)
  // sliding zones: darker near the tips
  const seg = (s1: number, s2: number, op: number): void => {
    const a = [px + dx * s1 * sc * 0.6, cy + dy * s1 * sc * 0.6]
    const b = [px + dx * s2 * sc * 0.6, cy + dy * s2 * sc * 0.6]
    g.push(tomRLine(a[0], a[1], b[0], b[1], `rgba(153,27,27,${op})`, 7))
  }
  seg(-11.490, -7, 0.42)
  seg(-7, -3, 0.28)
  seg(-3, 3, 0.12)
  seg(3, 8, 0.30)
  seg(8, 12.646, 0.46)
  g.push(tomRDot(px, cy, c503.teal, 4.5))
  g.push(tomRHalo(px + 6, cy + 18, 'P: zero fee', 10, c503.tealInk))
  g.push(tomRHalo(400, 236, 'darker = dearer: the tips carry 0.379 and 0.344 m s⁻¹, the P-band nearly nothing', 10.5, c503.ink, 'middle'))
  g.push(tomRHalo(400, 254, 'the approach half (right of P) is the dearer half end to end', 10.5, c503.ink, 'middle'))
  g.push(tomRTxt(400, 288, 'fig s2 — the lubricant\'s map: where the oil film earns its keep', 11, c503.mid))
  return tomRSvg(800, 300, 'Sliding fee map', g.join(''))
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonTom503: Lesson = {
  id: 'tom-velocity-ratio-bookkeeping',
  number: '5.3',
  title: 'Velocity Ratio Bookkeeping',
  concepts: [
    'velocity ratio laws',
    'pitch-line velocity',
    'path of contact',
    'arc of contact',
    'contact ratio',
    'sliding velocity ledger',
    'torque and power balance',
    'compound train preview',
  ],
  objectives: [
    'read the velocity ratio four ways — teeth, diameters, rpm and rates — and know they agree',
    'price the contact window: path of approach, recess, arc of contact and the contact ratio',
    'run the sliding-velocity ledger across the whole mesh and find where friction feeds',
    'close the torque-power ledger of the lossless mesh and see where ch.6 picks it up',
  ],
  prerequisites: ['tom-tooth-terms-interference'],
  sources: [
    'khurmi-gupta-theory-of-machines-ch12',
    'khk-involute-gear-reference',
    'wikipedia-involute-gear',
    'gate-2026-me-syllabus',
  ],
  blocks: [
    { kind: 'para', text: 'A gearbox is a ledger. Every mesh is an entry: speed comes in one side, torque goes out the other, and a small sliding-friction fee is paid at the contact along the way. The previous two seats built the vocabulary — the profiles that keep the ratio honest and the tooth depths that keep the mesh clear — and this seat closes the chapter by doing the accounting the vocabulary was built for. By the end of it, every rate, every window and every torque in our 20/40 register will have been priced to the engine\'s double precision, and the one question the pair cannot answer by itself — how to stack pairs into trains — will be waiting as chapter 6\'s opening move.' },
    { kind: 'figure', caption: 'fig 5.3.1 — the ledger card: one ratio, four readings, all agreeing.', svg: tomRF1() },
    { kind: 'para', text: 'The ledger card also fixes what a gearbox engineer means by reduction and overdrive. A pair whose driven wheel is the bigger one reduces — speed down, torque up, the 2:1 of our register; flip the shafts and the same hardware overdrives — speed up, torque down, the hardware blind to which end feeds it. The tooth counts do not know the direction of power; only the operator\'s intent does. That symmetry is why the same drawing serves a reducer and an overdrive, and why the ledger\'s four readings never mention which shaft is the input: the ratio is a property of the hardware, the bookkeeping only prices it.' },
    { kind: 'heading', text: 'The ratio laws' },
    { kind: 'para', text: 'One fact, four costumes. For any pair of meshing gears the velocity ratio reads ω₁/ω₂ = N₂/N₁ = D₂/D₁ = T₂/T₁ — angular speeds, rpm, diameters and tooth counts all carrying the same number, with the tooth-count and diameter readings inverted (the BIGGER wheel turns SLOWER). Our register: ω₁/ω₂ = 40/20 = 2 exactly; the pinion runs 20 rad s⁻¹ = 190.986 rpm and the wheel 10 rad s⁻¹ = 95.493 rpm; the diameters read 200/100 = 2. Four readings, one 2:1, no rounding anywhere — because none of these is an approximation of the others; they are the same fact counted in different units. The engine has closed all four readings at double precision, and the rpm figures themselves (190.986 and 95.493) are 60/2π conversions the engine carries, not rounded mental arithmetic.' },
    { kind: 'para', text: 'The tooth-count reading deserves one more breath, because its exactness is the quiet foundation of every gearbox drawing ever made. Watch a single tooth pass the pitch point: the driver\'s tooth hands its arc allowance to the driven wheel\'s space, and for the surfaces to roll without slip, the arcs swept per tooth must be equal — one circular pitch on each wheel per engagement. If the pinion turns one revolution, its t teeth have all passed P; the wheel must have received t arc-allowances, which is t/T of its own T — hence exactly t/T of a revolution per pinion revolution, and the ratio T/t falls out with no approximation anywhere. The ledger\'s four readings are the same counting done in four units; nothing in the derivation ever rounded.' },
    { kind: 'para', text: 'Two special cases complete the law\'s family. Internal gears — teeth cut on the INSIDE of a ring — keep the magnitude of the ratio but flip the direction: the ring and its pinion turn the same way, and the sliding law\'s (ω₁ − ω₂) difference replaces the external sum. The rack is the limiting special case: a wheel of infinite radius, converting rotary motion to linear at v = ω·r exactly — the same no-slip bookkeeping with one of the circles unrolled. Neither case breaks the ledger; both are the same entry written in a different hand.' },
    { kind: 'para', text: 'The internal-gear case also rewrites the sliding fee, and the rewrite is worth a design moment. With the ring running the same way as its pinion, the surfaces at contact move in the same direction — the sliding law\'s sum becomes a difference: vs = (ω₂ − ω₁)·QP, with the ring\'s rate minus the pinion\'s. The immediate consequence: an internal pair\'s sliding fee is structurally SMALLER than an external pair\'s at the same pitch-line speed, because subtraction beats addition — one reason internal gears in epicyclic runs survive without exotic lubrication. The direction convention flips too: the contact geometry walks the pressure line from the far side, and the approach/recess roles swap relative to the external picture. The ratio laws never notice; the tribology does.' },
    { kind: 'heading', text: 'Why the ratio is exact' },
    { kind: 'para', text: 'The teeth-count reading is exact because the pitch circles roll on each other without slip at the pitch point. That sentence is the whole proof: if the two circles roll without sliding, their surface speeds at P are equal — v = ω₁·r = ω₂·R — and with r/R = t/T by construction, ω₁/ω₂ = R/r = T/t follows in one line. Our register: v = 20 × 0.05 = 1.0 m s⁻¹ from the pinion, and v = 10 × 0.10 = 1.0 m s⁻¹ from the wheel — the same number twice, the no-slip identity made arithmetic. Seat 5.1 added the deeper guarantee: the ratio actually rides the BASE circles, so the identity survives the mounting tolerances that scatter every real housing — the 6-percent stretch test left the ratio at 2.000 to the last digit.' },
    { kind: 'figure', caption: 'fig 5.3.2 — the no-slip instant: solid pitch circles carry 1.0 m s⁻¹ at P; dashed base circles carry the law.', svg: tomRF2() },
    { kind: 'callout', tone: 'insight', title: 'The no-slip identity as a design check', text: 'v = ω₁·r = ω₂·R at the pitch point is not just a proof — it is a checker. Every gearbox drawing can be audited in one line: run the pitch radius times the rate on both wheels; if the products disagree, the drawing carries a wrong tooth count, a wrong module or a wrong rpm somewhere. The identity catches in one line what would otherwise surface as a scuffed pitch line in the first hour of running.' },
    { kind: 'para', text: 'Before the window, one more bookkeeping habit worth building: the direction ledger. Every mesh carries a rotation sense — external pairs flip direction, internal pairs keep it — and a multi-stage box\'s output sense is the parity of its external meshes. The convention keeps drawings honest: pick the input\'s arrow, flip at every external mesh, ignore the idlers\' size (they only carry the flip), and the output arrow falls out of the count. It is trivial arithmetic that has saved whole assemblies from being machined mirrored — the arrow is the cheapest dimension on the drawing and the most expensive to get wrong.' },
    { kind: 'heading', text: 'The contact ledger' },
    { kind: 'para', text: 'Now price the window through which that ratio is delivered. As a pair of teeth engages, the contact point enters the line of action at the approach tip K — 12.646 mm from the pitch point on the wheel side — sweeps through P, and leaves at the recess tip L — 11.490 mm on the pinion side. The path of contact is their sum, KL = 12.646 + 11.490 = 24.136 mm. The same window read as an angle is the arc of contact: KL/cos φ = 24.136/0.9396926 = 25.685 mm of pitch-circle arc. One window, two readings — the line-of-action length and the arc it corresponds to, differing by exactly the cosine of the pressure angle.' },
    { kind: 'derivation', title: 'The contact ratio — the window divided by the tooth spacing', statement: 'how many tooth pairs share the mesh, priced from the contact window and the base pitch.', steps: [
      { label: 'Read the window in base pitches', formula: '\\varepsilon = \\frac{KL}{p_b} = \\frac{KL}{\\pi m \\cos\\varphi}', explanation: 'the base pitch pb = 14.761 mm is the spacing of corresponding tooth points on the base circles — the natural yardstick of the mesh.' },
      { label: 'Substitute our ledger', formula: '\\varepsilon = \\frac{24.136}{14.761} = 1.635', explanation: 'engine truth: the window spans 1.635 base pitches — more than one whole tooth spacing plus a third of another.' },
      { label: 'Read the load sharing', formula: '\\varepsilon > 1', explanation: 'more than one tooth pair is engaged at every instant — when one pair hands off, the next has already taken share. No hand-off is ever unloaded.' },
      { label: 'Check the design band', formula: '1.2 \\le \\varepsilon \\le 2.0', explanation: 'the healthy band for spur pairs: above 1.2 keeps noise and hand-off shocks down; near 2 would mean two full pairs share. Our 1.635 sits well inside.' },
    ], result: 'ε = KL/pb = 24.136/14.761 = 1.635 — more than one pair always in mesh, inside the healthy 1.2–2.0 band.' },
    { kind: 'figure', caption: 'fig 5.3.3 — the window laid against the base pitch: ε = 1.635, the load-sharing insurance.', svg: tomRF3() },
    { kind: 'para', text: 'The sharing arithmetic is worth one worked breath. With ε = 1.635, a full 0.635 of a second tooth pair rides alongside the primary pair — and the split is not fifty-fifty: the pair nearest the pitch-point side of its window carries the lion\'s share because its contact sits closer to the line-of-action\'s deepest overlap, while the second pair, nearer its own entry or exit, carries the remainder. Designers read ε\'s fraction as the duty cycle of that second pair: at ε = 1.635 the secondary carries load for about 64 percent of every tooth period. The practical ledger: tooth stiffness calculations assume the mean share, noise models care about the hand-off moments, and the ε margin above 1.0 is the buffer that keeps those hand-offs from ever opening a gap.' },
    { kind: 'para', text: 'The stub variant of seat 5.2 shows what the window is worth in money. Shorten the teeth to addendum 0.8m and the window shrinks to KP 10.360 + PL 9.516 = KL 19.876 mm — ε falls to 1.347. Still continuous, still above the design floor, but a third of the load-sharing margin spent buying the undercut insurance. The full-depth tooth\'s extra millimetre of tip is, quite literally, extra shared load.' },
    { kind: 'example', title: 'The ledger at 5 kW — a worked pass over the whole pair', steps: [
      'Split the ledger into its four lines: speeds, window, fee, torque.',
      'Take the speeds line: ω₁ = 20 rad s⁻¹ = 190.986 rpm on the pinion; ω₂ = 10 rad s⁻¹ = 95.493 rpm on the wheel; the ratio 2 exactly by the tooth counts.',
      'Take the window line: KP = 12.646 + PL = 11.490 gives KL = 24.136 mm; against the base pitch pb = 14.761 mm the contact ratio reads ε = 1.635 — every load instant shared.',
      'Take the fee line: vs = 30·QP — zero at P, 0.190 m s⁻¹ at mid-approach, 0.379 m s⁻¹ at the engagement tip K and 0.344 m s⁻¹ at the disengage tip L.',
      'Take the torque line, lossless: T_pinion = 5000/20 = 250 N·m; T_wheel = 5000/10 = 500 N·m; both shafts close at P = 5000 W.',
      'Hence the whole mesh on one card: two speeds, one window, one sliding fee, one torque ledger — all closed to the engine\'s double precision.',
    ], answer: '2:1 exact; ε = 1.635; the fee tops at 0.379 m s⁻¹; 250 N·m in, 500 N·m out, 5 kW flat.' },
    { kind: 'heading', text: 'The sliding ledger' },
    { kind: 'para', text: 'The friction fee has a shape, and seat 5.1 drew it: vs = (ω₁ + ω₂)·QP = 30·QP — zero at the pitch point, growing linearly toward both tips. The engine prices the whole profile: 0.379 m s⁻¹ at the approach tip K, 0.344 m s⁻¹ at the recess tip L, 0.190 m s⁻¹ at the mid-approach contact. Read the asymmetry honestly: the approach half of the mesh slides faster than the recess half — 0.379 against 0.344, a 0.035 m s⁻¹ difference that real lubrication studies care about, because the oil film\'s thinnest hours are spent where the sliding is fastest. That is why fig 5.3.4 shades the approach side as the dearer half, and it is why gear-oil formulations are tested against tip sliding speeds, not just pitch-line speeds.' },
    { kind: 'para', text: 'One more reading of the fee, because it explains a running-in phenomenon every mechanic has seen. A new mesh slides along its pressure line with the full 30·QP bill from the first revolution — and the sliding, acting on fresh cut surfaces, micro-polishes the flanks along exactly the path the load will later follow. The involute\'s fixed pressure line means the polishing is repeatable and convergent: the profile wears TOWARD its own theoretical shape, not away from it, as long as the tooth counts sit inside the contact-ratio band and the lubricant holds. That is the involute\'s quiet self-correction — a cycloidal mesh, whose contact line wanders, wears toward no such target — and it is one more entry on the ledger the modern default won on.' },
    { kind: 'figure', caption: 'fig 5.3.4 — the sliding profile: the V-law from −17.101 to +12.646 mm, priced at both tips.', svg: tomRF4() },
    { kind: 'para', text: 'The fee\'s two legs also explain a maintenance truth: the mesh\'s wear is not symmetric along the tooth. Because the approach half slides faster and the approach window is longer, the flank\'s approach-side portion accumulates more sliding distance per revolution than the recess-side — real measured wear profiles show the approach flank running slightly warmer and slightly faster-worn. Rotating a gear pair end-for-end at overhaul (where the design allows it) evens the exposure; ignoring the asymmetry means the box\'s overhaul interval is set by the approach flank\'s budget while the recess flank retires with margin unspent. The sliding ledger, read against the calendar, is a maintenance schedule.' },
    { kind: 'callout', tone: 'insight', title: 'What the fee buys', text: 'Sliding under load is what wears metal — but sliding along a good oil film is also what POLISHES the flank. The linear sliding bill of the involute mesh is the same mechanism as the running-in phenomenon: the profile burns in along the pressure line and then spends its life there. The fee is real; so is what it pays for.' },
    { kind: 'para', text: 'The window\'s position also fixes WHERE the load crosses the teeth, and that fixes where wear asks its questions. The approach half (K to P) loads the driven flank while the surfaces slide the faster way; the recess half (P to L) loads while the slide relaxes toward the pinion tip. The same nominal force therefore spends its life differently on the two halves of every flank — a fact quality shops read directly off used gears: polishing bands heavier toward the approach side, and any scoring beginning where the fee peaks. Our pair\'s 1.635 ratio and its 12.646/11.490 split sit comfortably inside the healthy practice; the ledger\'s job is to keep every future pair comfortably there too.' },
    { kind: 'heading', text: 'The torque-power ledger' },
    { kind: 'para', text: 'Now the output side of the ledger card. Power flows through the mesh at P = ω·T on each shaft, and in the lossless mesh that power is conserved: ω₁·T₁ = ω₂·T₂, so the torque ratio is the inverse of the speed ratio. Our register at a convenient 2 kW: the pinion shaft carries T₁ = 2000/20 = 100 N·m and the wheel shaft carries T₂ = 2000/10 = 200 N·m — speed halved, torque doubled, power flat. The engine\'s identity check closes both shafts to double precision. This is the bookkeeping\'s quiet beauty: the tooth profiles and the pressure line decided the KINEMATICS, and the torque ledger follows from nothing but conservation — no new geometry needed.' },
    { kind: 'figure', caption: 'fig 5.3.5 — the balance: 20 × 100 = 2000 = 10 × 200.', svg: tomRF5() },
    { kind: 'para', text: 'The efficiency glance, kept honest by naming what it ignores. A well-made spur pair at our register\'s size runs in the high nineties of a percent — the loss is the sliding fee converted to heat at the contact, plus the churning the oil itself pays as the wheels pump it. The full accounting prices the friction coefficient against the approach/recess split and the load\'s walk along the pressure line; it belongs to ch.6\'s ground, and this chapter deliberately leaves it as a glance rather than a promise. What the glance already fixes is the design direction: anything that shortens the sliding legs (the stub trade), anything that raises the sliding speed (higher rpm at the same module), and anything that starves the film (the fee\'s payment medium) all move the efficiency number — the sliding ledger and the efficiency ledger are the same physics wearing two hats.' },
    { kind: 'para', text: 'The rpm view rounds out the bookkeeping for the operator\'s side of the box. A motor plate reads 190.986 rpm onto our pinion shaft; after the pair the wheel shaft reads 95.493; the nameplate arithmetic of any multi-stage box is this same division chained through the stages — 190.986 into 2:1 then 3:1 reads 31.831 at the output. The ratios multiply, the rpm divide, the torques multiply back the other way, and the power (minus the glanced-away losses) threads the whole chain unchanged. Every gearbox nameplate is this seat\'s ledger card, printed in cast metal.' },
    { kind: 'para', text: 'The honest footnote: real meshes are not lossless. The sliding fee of fig 5.3.4 is paid in friction, and the efficiency of a good spur pair runs in the high-nineties — the exact accounting, with the friction coefficient and the approach/recess split priced properly, is gear-train territory and this chapter deliberately leaves it there as its glance. What the lossless ledger already buys is the DESIGN side: tooth counts fix speeds, conservation fixes torques, and the two together fix the shaft sizes, the bearing loads and the housing dimensions that the next chapters of the book will price.' },
    { kind: 'para', text: 'One customer-facing consequence of the window deserves its own paragraph: the noise ledger. Gear whine is the mesh\'s stiffness Variation heard through the housing — and its pitch is set by the tooth-passing frequency (teeth per second times rpm), while its roughness is set by the hand-off quality the contact ratio governs. Our pair at 190.986 rpm passes 20 teeth per second — a 20 Hz fundamental, felt as much as heard — and the ε = 1.635 margin is what keeps the hand-off from stepping each pass. Designs pushed below ε = 1.2 whistle; designs coasting at 1.6 run library-quiet by comparison. The acoustics engineer\'s first question — what is your contact ratio — is this seat\'s ledger read out loud.' },
    { kind: 'example', title: 'The sliding fee at three positions — a worked pass', steps: [
      'Split the fee audit into three positions across the window: mid-approach, pitch point, near-tip recess.',
      'Take mid-approach, QP = +6.323 mm: vs = 30 × 0.006323 = 0.190 m s⁻¹ — the fee climbs at 0.03 m s⁻¹ per millimetre of offset.',
      'Take the pitch point, QP = 0: vs = 0 exactly — the pure-rolling instant; the only place the surfaces agree completely.',
      'Take near-tip recess, QP = −9 mm: vs = 30 × 0.009 = 0.270 m s⁻¹ — the recess half\'s bill, still below the approach tip\'s 0.379.',
      'Check the law\'s linearity: each position\'s fee is 30·QP, no curvature anywhere — the V of fig 5.3.4 is straight-lined by construction.',
      'Hence the lubrication read: the film\'s duty is position-dependent, heaviest at the engagement tip, and the oil\'s formulation must clear the WORST position, not the mean.',
    ], answer: '0.190 / 0 / 0.270 m s⁻¹ at the three positions — the linear fee, priced position by position.' },
    { kind: 'para', text: 'The arc-of-contact reading of the window deserves its own sentence of practice, because examiners price it separately and shops quote it separately. The path of contact KL = 24.136 mm is a length on the pressure line — the involute geometry\'s own yardstick. The arc of contact, KL/cos φ = 25.685 mm, is the same engagement read as pitch-circle arc — the drawing\'s yardstick. Dividing by cos φ converts one to the other because the pressure line meets the pitch circles at the pressure angle; the two readings will never disagree by more than that cosine. Whichever a problem quotes, check which circle it lives on before dividing: the classic half-mistake is dividing a line reading by a base pitch that belongs to the arc reading\'s circle.' },
    { kind: 'para', text: 'The idler\'s cancellation is worth proving once in algebra, because it is the ladder\'s first theorem. Chain three meshes: pinion A (t teeth) drives idler B (b teeth), idler B drives wheel C (c teeth). The first mesh gives ω_B = ω_A·t/b; the second gives ω_C = ω_B·b/c. Substitute: ω_C = ω_A·(t/b)·(b/c) = ω_A·t/c — the idler\'s tooth count appears once in a numerator and once in a denominator and vanishes. What survives is the end ratio t/c and one direction flip per mesh. This is why idlers exist as shaft-position fillers and direction reversers, never as ratio changers — and why a compound train\'s ratio is read by multiplying only the meshed pairs, never the gear list.' },
    { kind: 'para', text: 'A closing caution on rounding discipline, because the ledger\'s exactness is easy to spoil by hand. The engine\'s figures — 190.986 rpm, 95.493 rpm, ε 1.635, the 0.379 and 0.344 tips — are double-precision values displayed at their honest precision; rounding them mid-chain (190.99 into 6 then reporting 31.83) is harmless, but rounding a RATIO (2.000 into 1.9999) or a base pitch before dividing compounds quietly. The rule the whole chapter ran on: carry full precision through the arithmetic, round once at the final read-out, and let the pin engine — not mental arithmetic — own every repeated calculation.' },
    { kind: 'heading', text: 'The ratio ladder beyond the pair' },
    { kind: 'para', text: 'One pair, one entry: 2:1. Real gearboxes need more, and the bookkeeping extends by multiplication. Compound trains — two pairs on shared shafts — multiply their ratios: our 2:1 pair followed by another 2:1 gives 4:1; followed by a 3:1 stage, 6:1. Idlers — gears inserted between driver and driven — change nothing but direction: a 2:1 mesh through an idler is still 2:1, because the idler\'s tooth count enters the ledger twice, once as driven and once as driver, and cancels itself. The design question this opens — whether to climb in few big steps (fewer meshes, bigger teeth, more sliding per stage) or many small ones (more stages, smaller ratios each) — is exactly where chapter 6, Gear Trains, begins. The ladder of fig 5.3.6 is that chapter\'s first picture, borrowed early.' },
    { kind: 'figure', caption: 'fig 5.3.6 — the ratio ladder: multiply entries in compound trains, flip direction with idlers.', svg: tomRF6() },
    { kind: 'para', text: 'One last audit habit completes the bookkeeping: the nameplate cross-check. Every manufactured gearbox carries its ratio on the plate, and the field engineer\'s first diagnostic is to re-derive it: count teeth on both wheels of each stage (the covers come off anyway), multiply the readings, compare with the plate. Agreement says the box is what it claims and the fault lies elsewhere; disagreement says the plate is lying or the box was rebuilt wrong — either way, the next hour of diagnosis just changed direction. The whole audit is this seat\'s ledger read backwards, from metal back to numbers, and it works because the ratio laws are exact.' },
    { kind: 'para', text: 'Close the chapter\'s ledger with the entries it leaves open for the run-out: ch.6 takes the efficiency accounting, the compound designs and the epicyclic books; ch.7 puts the flywheel on the shaft this chapter\'s torques sized. The kinematics of the gear — profiles, teeth, window, fee, ledger — is complete. What remains is trains, and trains are just this chapter\'s arithmetic, multiplied. The register you have priced — 20 teeth at 20 rad s⁻¹ into 40 teeth at 10 — is the unit entry the whole next chapter spends its pages multiplying, balancing and cheating with friction. Keep the card.' },
    { kind: 'terms', items: [
      { term: 'velocity ratio', def: 'ω₁/ω₂ = N₂/N₁ = D₂/D₁ = T₂/T₁ — four readings of one exact fact; the tooth-count reading inverted (bigger wheel, slower turn).' },
      { term: 'pitch-line velocity', def: 'v = ω·r at the pitch point — 1.0 m s⁻¹ on both wheels of our pair; the no-slip identity made arithmetic.' },
      { term: 'path of contact', def: 'KL = KP + PL — the approach 12.646 + recess 11.490 = 24.136 mm of pressure line the mesh plays out on.' },
      { term: 'arc of contact', def: 'the same window read as pitch-circle arc: KL/cos φ = 25.685 mm.' },
      { term: 'contact ratio', def: 'ε = KL/pb = 1.635 tooth-pairs in mesh — above 1 always, inside the healthy 1.2–2.0 band; the load-sharing insurance.' },
      { term: 'sliding velocity ledger', def: 'vs = 30·QP: zero at P, 0.379 at K, 0.344 at L — the approach half the dearer half.' },
      { term: 'torque ratio', def: 'T₂/T₁ = ω₁/ω₂ = 2 at constant power — conservation\'s inverse reading of the speed ratio.' },
      { term: 'idler', def: 'a gear that flips direction without touching the ratio — its tooth count cancels from the compound ledger.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 5.3', items: [
      { q: 'The four readings of our pair\'s ratio agree at 2:1. Which statement is the LAW rather than the arithmetic?',
        options: [
          'the rpm ratio equals the diameter ratio',
          'the tooth-count ratio is inverted in the speed ratio',
          'the torque ratio equals the speed ratio',
          'the base circles touch at the pitch point',
          'the pitch circles roll without slip at the pitch point',
        ], answer: 4, explain: 'Everything else on the list is bookkeeping that FOLLOWS from the no-slip law at P — the surface speeds equal there, so the radii, diameters, tooth counts and rates all fall into the same ratio. The base circles never touch (they sit inside the pitch circles), and the torque ratio is the speed ratio\'s INVERSE.' },
      { q: 'Our register\'s contact window and contact ratio read:',
        options: [
          'KL = 24.136 mm, ε = 1.635',
          'KL = 25.685 mm, ε = 1.740',
          'KL = 19.876 mm, ε = 1.347',
          'KL = 14.761 mm, ε = 1.000',
          'KL = 12.646 mm, ε = 0.857',
        ], answer: 0, explain: 'The full-depth window is KP 12.646 + PL 11.490 = KL 24.136 mm, and ε = KL/pb = 24.136/14.761 = 1.635 — engine truth. The 25.685 number is the ARC of contact (KL/cos φ) with its mismatched ratio; 19.876 and 1.347 are the stub variant\'s ledger; 14.761 is the base pitch itself.' },
      { q: 'The sliding velocity across our mesh is:',
        options: [
          'constant at the pitch-line velocity of 1.0 m s⁻¹',
          'linear in QP: 0 at P, 0.379 m s⁻¹ at K, 0.344 m s⁻¹ at L',
          'zero everywhere — involute teeth roll, never slide',
          'quadratic in QP with peaks at the tips',
          'greatest at mid-recess where the curvature peaks',
        ], answer: 1, explain: 'vs = (ω₁ + ω₂)·QP = 30·QP is linear in the offset from the pitch point: zero at P (pure roll), 0.379 m s⁻¹ at the approach tip and 0.344 m s⁻¹ at the recess tip. Option B is the classic confusion — pure roll happens ONLY at P; option A mistakes the pitch-line speed for the sliding speed, which are different quantities.' },
      { q: 'The lossless mesh carries 2 kW. The wheel-shaft torque reads:',
        options: [
          '100 N·m — the same as the pinion, power being conserved',
          '400 N·m — torque scales with the square of the ratio',
          '50 N·m — torque halves with the speed',
          '2000 N·m — torque equals power directly',
          '200 N·m — torque doubles as speed halves, P = ω·T on each shaft',
        ], answer: 4, explain: 'Conservation closes it: T_wheel = P/ω₂ = 2000/10 = 200 N·m against the pinion\'s 2000/20 = 100 N·m — the 2:1 torque ledger, the inverse of the speed ledger. The 400 option invents a square law; the 2000 option skips the division by ω.' },
      { q: 'An idler gear inserted between our pinion and wheel:',
        options: [
          'halves the ratio and reverses the direction',
          'doubles the ratio through its own tooth count',
          'leaves the ratio at 2:1 and reverses the output direction',
          'leaves both ratio and direction unchanged',
          'makes the ratio depend on the idler\'s module',
        ], answer: 2, explain: 'The idler\'s tooth count appears twice in the compound product — once as a driven wheel, once as a driver — and cancels, so the ratio stays 2:1. What changes is direction: each mesh flips the rotation, and the idler\'s single extra mesh reverses the output. Its module must match the mesh it sits in, but the ratio never reads it.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 5.3', sets: [
      { level: 'L1', questions: [
        { q: 'Write the velocity ratio of a gear pair in its four readings and mark which are inverted.',
          solution: [
            'Split the four readings and audit each.',
            'Take the readings: ω₁/ω₂ = N₂/N₁ = D₂/D₁ = T₂/T₁.',
            'Mark the inversions: the speed readings (ω and N) run driver-over-driven on the left; the size readings (D and T) run driven-over-driver — the big wheel turns slow.',
            'Check the agreement: all four collapse to the same number — in our register, 2.',
          ], answer: 'ω₁/ω₂ = N₂/N₁ = D₂/D₁ = T₂/T₁; the size readings are inverted relative to the speed readings.' },
        { q: 'Where is the mesh\'s only pure-rolling instant, and what is sliding everywhere else?',
          solution: [
            'Split the location from the law.',
            'Take the location: the pitch point P.',
            'Take the law: vs = (ω₁ + ω₂)·QP — zero exactly at P and growing linearly with the offset.',
            'Check the magnitude: at 1 mm off P the fee is already 30 × 0.001 = 0.030 m s⁻¹.',
          ], answer: 'Pure roll only at P; everywhere else the bill is 30·QP.' },
        { q: 'Define the contact ratio and state the two floors it must clear.',
          solution: [
            'Split the definition from the floors.',
            'Take the definition: ε = KL/pb — the contact window measured in base pitches, the number of tooth pairs sharing each load instant.',
            'Take floor one: ε > 1 — continuity; some pair is always in mesh.',
            'Take floor two: ε ≥ about 1.2 — the design band that keeps hand-offs quiet and load sharing comfortable (our pair: 1.635).',
          ], answer: 'ε = KL/pb; above 1 for continuity, above ~1.2 for quiet load sharing.' },
      ] },
      { level: 'L2', questions: [
        { q: 'For our register, compute the wheel\'s angular speed and both shafts\' rpm.',
          solution: [
            'Split the speeds and run the conversions.',
            'Take the ratio: ω₂ = ω₁·(t/T) = 20 × (20/40) = 10 rad s⁻¹.',
            'Take the rpm conversion: N = 60ω/2π.',
            'Compute: N₁ = 60 × 20/2π = 190.986 rpm; N₂ = 60 × 10/2π = 95.493 rpm (engine truth).',
            'Check the ledger: 190.986/95.493 = 2 exactly — the rpm reading agrees.',
          ], answer: 'ω₂ = 10 rad s⁻¹; 190.986 → 95.493 rpm.' },
        { q: 'Verify the pitch-line velocity from both wheels of our pair.',
          solution: [
            'Split the verification by wheel.',
            'Take the pinion: v = ω₁·r = 20 × 0.050 = 1.0 m s⁻¹.',
            'Take the wheel: ω₂ = 10 and R = 0.100 m, so v = 10 × 0.100 = 1.0 m s⁻¹.',
            'Check: the same 1.0 m s⁻¹ from both sides — the no-slip identity at P, closed to double precision.',
          ], answer: 'v = 1.0 m s⁻¹ from both wheels.' },
        { q: 'Compute the base pitch of our pair and the arc of contact.',
          solution: [
            'Split the two quantities.',
            'Take the base pitch: pb = πm·cos φ = 15.708 × 0.9396926 = 14.761 mm.',
            'Take the window: KL = KP + PL = 12.646 + 11.490 = 24.136 mm.',
            'Take the arc: KL/cos φ = 24.136/0.9396926 = 25.685 mm (engine truth).',
            'Check: the arc exceeds the line reading by exactly the cosine — one window, two readings.',
          ], answer: 'pb = 14.761 mm; arc of contact 25.685 mm.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Price the full contact ledger of our pair: KP, PL, KL and ε.',
          figures: [{ caption: 'the ε arithmetic: one window, 1.635 base pitches', svg: tomRS1() }],
          solution: [
            'Split the ledger into its three entries and the ratio.',
            'Take the approach: KP = √(RA² − R²cos²φ) − R·sin φ = 12.646 mm (engine truth).',
            'Take the recess: PL = √(rA² − r²cos²φ) − r·sin φ = 11.490 mm.',
            'Take the window: KL = 12.646 + 11.490 = 24.136 mm.',
            'Take the ratio: ε = 24.136/14.761 = 1.635 — inside the healthy 1.2–2.0 band, above the continuity floor.',
          ], answer: 'KP 12.646 + PL 11.490 = KL 24.136 mm; ε = 1.635.' },
        { q: 'Explain why ε > 1 matters more to a gear design than any single-tooth strength margin.',
          solution: [
            'Split the claim into the hand-off mechanics and the load sharing.',
            'Take the hand-off: teeth enter and leave the mesh one pair at a time; with ε = 1 exactly, the leaving pair would finish its share exactly as the next begins — any error opens a gap.',
            'Take the sharing: with ε = 1.635, every load instant is carried by two pairs (one full, one partial) — deflections halve their individual share.',
            'Hence the design read: strength margins protect a tooth; the contact ratio protects the HAND-OFF — the moment teeth actually fail in service.',
          ], answer: 'ε > 1 means no hand-off is ever unloaded — the insurance that single-tooth margins cannot buy.' },
        { q: 'The stub variant of our pair runs ε = 1.347. Quantify what the undercut insurance bought.',
          solution: [
            'Split the two ledgers and price the trade.',
            'Take the full-depth ledger: KL 24.136, ε 1.635.',
            'Take the stub ledger: KP 10.360 + PL 9.516 = KL 19.876, ε = 19.876/14.761 = 1.347 (engine truth).',
            'Take the price: 0.288 of contact ratio spent — about 18 percent of the margin — for a floor lowered from 18 to 14 teeth.',
            'Hence the read: the stub remedy buys undercut insurance with load-sharing margin; both stay above the design floor, so the trade is honest when the tooth count demands it.',
          ], answer: '0.288 of ε (1.635 → 1.347) bought a 14-tooth floor against the full-depth 18.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Find the sliding velocity at QP = 10 mm and say which leg of the mesh QP = 10 mm belongs to.',
          figures: [{ caption: 'where the fee is paid: the mesh shaded by the vs law', svg: tomRS2() }],
          solution: [
            'Split the computation from the leg identification.',
            'Take the law: vs = 30·QP.',
            'Compute: vs = 30 × 0.010 = 0.300 m s⁻¹.',
            'Identify the leg: the window spans QP = −17.101 (L) to +12.646 (K); +10 mm lies on the positive side — the approach (wheel-side) leg, near the engagement tip.',
            'Check: 0.300 sits between the mid-approach 0.190 and the tip 0.379 — the linear law\'s honest ladder.',
          ], answer: '0.300 m s⁻¹ on the approach leg.' },
        { q: 'The approach tip slides faster than the recess tip (0.379 vs 0.344 m s⁻¹). Why, and what does that asymmetry cost?',
          solution: [
            'Split the geometry from the consequence.',
            'Take the geometry: the approach window KP = 12.646 mm is longer than the recess window PL = 11.490 mm — the wheel\'s addendum reaches farther across the pressure line than the pinion\'s.',
            'Take the law: vs = 30·QP scales with the offset, so the longer approach leg ends at the higher fee.',
            'Take the consequence: the lubrication duty is heavier on the approach half — the film\'s thinnest hours are spent where engagement begins.',
            'Hence the honest note: 0.035 m s⁻¹ of extra sliding is the asymmetry\'s whole price — real, priced, and one reason gear oils are tested at engagement conditions.',
          ], answer: 'The longer approach window (12.646 > 11.490) sets the higher tip fee — the engagement half is the dearer half.' },
        { q: 'Our pair drives at QP = 6.323 mm (mid-approach). Price the sliding and compare with the pitch point.',
          solution: [
            'Split the computation and the comparison.',
            'Take the law: vs = 30·QP = 30 × 0.006323 = 0.190 m s⁻¹ (engine truth).',
            'Take the comparison: at P the fee is exactly zero — pure roll.',
            'Hence the read: half-way to the tip, the fee is already 0.190 m s⁻¹ — the linear law climbs fast; the pitch point\'s rest is a single instant, not a neighbourhood.',
          ], answer: '0.190 m s⁻¹ against zero at P — the bill returns within millimetres of the pitch point.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Our pair carries 5 kW losslessly. Price both shaft torques and verify the ledger closes.',
          solution: [
            'Split the two shafts and run conservation.',
            'Take the pinion: T₁ = P/ω₁ = 5000/20 = 250 N·m.',
            'Take the wheel: T₂ = P/ω₂ = 5000/10 = 500 N·m.',
            'Check the ledger: T₂/T₁ = 2 = ω₁/ω₂ — the inverse-speed law; and ω₁T₁ = 20 × 250 = 5000 = 10 × 500 = ω₂T₂ — power flat on both shafts.',
          ], answer: 'T₁ = 250 N·m, T₂ = 500 N·m — the 2:1 torque ledger, power conserved.' },
        { q: 'Explain why the torque ledger needs no new geometry beyond the tooth counts, while the sliding ledger needs the whole contact window.',
          solution: [
            'Split the two ledgers by what they depend on.',
            'Take the torque ledger: conservation (P = ω·T) plus the tooth-count ratio is the whole story — geometry decides the SPEEDS, conservation does the rest.',
            'Take the sliding ledger: vs = 30·QP needs the actual window — KP and PL — because QP is a position along the pressure line, priced from the addendum circles and the tangent geometry.',
            'Hence the asymmetry: torque is conservation\'s reading of the ratio; sliding is geometry\'s reading of the window — one needs only the tooth counts, the other needs the whole register.',
          ], answer: 'Torque rides conservation on the tooth counts; sliding rides the contact window\'s geometry — different ledgers, different dependencies.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Design the bookkeeping chain: our pair (2:1) is followed by a 3:1 stage. Price the overall ratio, the output rpm from 190.986 rpm input, and say what an idler between the stages would and would not change.',
          solution: [
            'Split the compound ledger and the idler\'s audit.',
            'Take the compound ratio: 2 × 3 = 6:1 — compound trains multiply their entries.',
            'Take the output speed: N_out = 190.986/6 = 31.831 rpm (engine-consistent division).',
            'Take the idler audit: an idler inserted between the stages adds its tooth count twice — once driven, once driving — and the product cancels it: the ratio stays 6:1.',
            'Now what it changes: each mesh flips direction, so the idler reverses the output shaft — direction, never ratio.',
            'Hence the chapter hand-off: the stage-count decision (few big steps vs many small) and the efficiency accounting of compound trains open ch.6, Gear Trains — this register\'s arithmetic, multiplied.',
          ], answer: '6:1 overall; 31.831 rpm out; an idler flips direction and leaves the ratio alone — ch.6\'s opening ledger.' },
      ] },
    ] },
  ],
}



export const chapter5: Chapter = {
  number: 5,
  slug: 'toothed-gearing',
  title: 'Toothed Gearing',
  summary:
    'The law of gearing; gear tooth terminology (module, circular pitch, addendum circle); involute versus cycloidal profiles with the involute\u2019s honest victory; velocity ratio and slip; tooth interference and undercutting; arc of contact; and the efficiency-and-friction glance GATE prices.',
  status: 'complete',
  lessons: [lessonTom501, lessonTom502, lessonTom503],
  plannedLessons: [
    'The Law of Gearing and the Involute',
    'Tooth Terminology and Interference',
    'Velocity Ratio Bookkeeping',
  ],
}
