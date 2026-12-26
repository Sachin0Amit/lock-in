// seat 6.2 (tom602), ENG RUN 46 — theory-of-machines ch.6 'Gear Trains',
// the chapter close. Orchestrator direct-write on the banked spec
// (spec-tom602.md) after the wave died empty (8 launches across RUNS
// 41-46 — the degraded-gateway law held its eighth cycle). Every number
// rides scripts/pin_check_tm6.py (69 checks, 0 FAILURES — C6 pins the
// second register), SOURCE_LOG key eng-tm-ch06-ground. Helper family
// tomW (c405, f404). STUDY-NEVER-REPRODUCE absolute: the PLANETARY-SET
// register is OURS, the exposition and every drawing are ours.

import type { Block, Lesson } from '../../../types'

// ------------------------------------------------------------------
// helper family tomW — palette c405, font f404 (seat 6.2 only)
// ------------------------------------------------------------------
const c405 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#315f5c', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff' }
const f405 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomWSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomWTxt = (x: number, y: number, s: string, size = 13, color = c405.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f405}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomWLine = (x1: number, y1: number, x2: number, y2: number, color = c405.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomWCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c405.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomWDot = (x: number, y: number, color = c405.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomWArrow = (x1: number, y1: number, x2: number, y2: number, color = c405.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomWLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomWHalo = (x: number, y: number, s: string, size = 13, color = c405.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f405}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomWRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c405.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomWPill = (cx: number, cy: number, s: string, size = 11.5, color = c405.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c405.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f405}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${s}</text>`
}
const tomWPoly = (pts: [number, number][], color = c405.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomWBadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#eef4f2" stroke="${c405.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f405}" font-size="11" fill="${c405.ink}" text-anchor="middle" font-weight="700">${s}</text>`

// the PLANETARY-SET register (ours) + the torque ledger (engine C4):
// TS/TP/TR/MOD ride seat 6.1's declarations in the merged module scope.
// TS 30, TP 27, TR 84, m 4; omega_S 20, omega_C 100/19, ring fixed;
// T_S 120 -> T_C -456, T_R +336, P 2400 W; share 14/19.
// The FLIP (carrier input 120): T_S -600/19, T_R -1680/19, P 12000/19.
// The SECOND register (engine C6): TS2 36, TP2 24, TR2 84, ratio 10/3,
// T_S2 100 -> T_C2 -1000/3, T_R2 700/3, P2 2000 W.

// ------------------------------------------------------------------
// body figure 1 — the torque free-body closing to zero
// ------------------------------------------------------------------
const tomWF1 = (): string => {
  const g: string[] = []
  g.push(tomWTxt(400, 20, 'THE TORQUE FREE-BODY — THREE EXTERNAL TORQUES, ONE BALANCE', 11.5, c405.ink))
  const cx = 220, cy = 200
  g.push(tomWCirc(cx, cy, 74, '#f1f5f9', c405.ink, 2))
  g.push(tomWCirc(cx, cy, 24, c405.panel, c405.teal, 2.2))
  const pa = (2 * Math.PI) / 3
  g.push(tomWCirc(cx + 49 * Math.cos(pa), cy + 49 * Math.sin(pa), 21, c405.white, c405.amber, 2))
  g.push(tomWCirc(cx - 49, cy, 21, c405.white, c405.amber, 2))
  g.push(tomWLine(cx, cy, cx + 49 * Math.cos(pa), cy + 49 * Math.sin(pa), c405.orange, 2.6))
  g.push(tomWLine(cx, cy, cx - 49, cy, c405.orange, 2.6))
  // torque arrows: sun in (teal), carrier out (amber), ring reaction (red)
  g.push(tomWArrow(cx, cy - 24, cx, cy - 96, c405.teal, 3))
  g.push(tomWHalo(cx + 10, cy - 88, 'T_S = +120 N·m in', 10.5, c405.teal, 'start'))
  g.push(tomWArrow(cx - 49 - 21, cy, cx - 130, cy, c405.amber, 3))
  g.push(tomWHalo(cx - 138, cy - 10, 'T_C = −456 N·m out', 10.5, c405.amber, 'end'))
  g.push(tomWArrow(cx + 74, cy + 40, cx + 132, cy + 74, c405.red, 3))
  g.push(tomWHalo(cx + 138, cy + 84, 'T_R = +336 N·m into the housing', 10.5, c405.red, 'start'))
  g.push(tomWHalo(cx, cy + 4, 'S', 11, c405.teal, 'end'))
  g.push(tomWHalo(cx - 60, cy - 30, 'ring (fixed)', 9.5, c405.mid))
  // the balance strip
  g.push(tomWRect(470, 60, 300, 150, c405.white, c405.sep, 1.5, 8))
  g.push(tomWTxt(620, 84, 'THE BALANCE, CLOSING', 10.5, c405.tealInk, 'middle', '700'))
  g.push(tomWTxt(620, 112, '+120 + 336 − 456 = 0 EXACT', 11, c405.ink, 'middle', '700'))
  g.push(tomWTxt(620, 138, 'T_S + T_R + T_C = 0', 10.5, c405.teal, 'middle', '700'))
  g.push(tomWTxt(620, 164, 'no couple: the meshes are internal,', 9.6, c405.mid, 'middle'))
  g.push(tomWTxt(620, 184, 'all three axes carry the centre', 9.6, c405.mid, 'middle'))
  g.push(tomWTxt(400, 246, 'the ring holds its torque without turning — a reaction, not a loss', 10, c405.mid))
  g.push(tomWPill(400, 284, 'three torques, one line, closed exactly — the balance is the whole machine\u2019s statics', 11.5))
  return tomWSvg(800, 308, 'The torque free-body of the planetary set: the sun input torque of 120 newton metres, the carrier output torque of minus 456 newton metres and the ring reaction of 336 newton metres drawn on the set, closing the balance exactly to zero with no couple because the meshes are internal.', g)
}

// ------------------------------------------------------------------
// body figure 2 — the power-flow strip
// ------------------------------------------------------------------
const tomWF2 = (): string => {
  const g: string[] = []
  g.push(tomWTxt(400, 20, 'THE POWER LEDGER — 2400 W IN, 2400 W OUT, 0 W THROUGH THE HOUSING', 11.5, c405.ink))
  // in box
  g.push(tomWRect(60, 70, 190, 120, c405.white, c405.teal, 2, 8))
  g.push(tomWTxt(155, 100, 'SUN IN', 11, c405.tealInk, 'middle', '700'))
  g.push(tomWTxt(155, 126, 'T_S = 120 N·m', 10.5, c405.ink, 'middle'))
  g.push(tomWTxt(155, 150, 'ω_S = 20 rad s⁻¹', 10.5, c405.ink, 'middle'))
  g.push(tomWTxt(155, 176, 'P = 2400 W', 11, c405.teal, 'middle', '700'))
  // out box
  g.push(tomWRect(550, 70, 190, 120, c405.white, c405.amber, 2, 8))
  g.push(tomWTxt(645, 100, 'CARRIER OUT', 11, c405.amber, 'middle', '700'))
  g.push(tomWTxt(645, 126, 'T_C = 456 N·m (mag)', 10.5, c405.ink, 'middle'))
  g.push(tomWTxt(645, 150, 'ω_C = 100/19 = 5.263157895', 10, c405.ink, 'middle'))
  g.push(tomWTxt(645, 176, 'P = 2400 W', 11, c405.amber, 'middle', '700'))
  // the flow arrow
  g.push(tomWArrow(258, 130, 542, 130, c405.teal, 3.2))
  g.push(tomWHalo(400, 118, 'the shaft power flows whole', 10.5, c405.teal))
  g.push(tomWHalo(400, 142, '456 × (100/19) = 120 × 20 EXACT', 10, c405.mid))
  // the housing branch
  g.push(tomWRect(330, 190, 140, 64, '#f8fafc', c405.red, 1.8, 6))
  g.push(tomWTxt(400, 214, 'HOUSING', 10, c405.red, 'middle', '700'))
  g.push(tomWTxt(400, 236, 'T_R·ω_R = 336 × 0 = 0 W', 9.8, c405.ink, 'middle'))
  g.push(tomWArrow(400, 186, 400, 188, c405.red, 2))
  g.push(tomWTxt(400, 278, 'the reaction carries torque into the casing but transmits no power — a structural path, not a loss', 10, c405.mid))
  g.push(tomWPill(400, 312, 'the power ledger is the torque balance multiplied by speed — and it closes the same way', 11.5))
  return tomWSvg(800, 336, 'The power-flow strip of the planetary set: 2400 watts entering at the sun through 120 newton metres at 20 radians per second, leaving whole at the carrier through 456 newton metres at 5.263157895 radians per second, and zero watts through the housing because the fixed ring turns no speed.', g)
}

// ------------------------------------------------------------------
// body figure 3 — the torque-ratio graph
// ------------------------------------------------------------------
const tomWF3 = (): string => {
  const g: string[] = []
  g.push(tomWTxt(400, 20, 'THE TORQUE RATIOS — OUTPUT AND HOUSING AGAINST THE TOOTH LEDGER', 11.5, c405.ink))
  const x0 = 110, x1 = 690, y0 = 250
  const px = (v: number): number => x0 + ((x1 - x0) * (v - 1)) / 4
  const py = (w: number): number => y0 - ((w + 1) * 170) / 7
  g.push(tomWArrow(x0 - 16, y0 + 4, x0 - 16, 56, c405.mid, 1.8))
  g.push(tomWArrow(x0 - 6, y0, x1 + 22, y0, c405.mid, 1.8))
  g.push(tomWTxt(x0 - 26, 68, 'T/T_S', 10, c405.mid, 'end'))
  g.push(tomWTxt(x1 + 24, y0 + 22, 'TR/TS', 10, c405.mid, 'start'))
  for (const v of [1, 2, 3, 4, 5]) {
    g.push(tomWLine(px(v), y0, px(v), y0 + 4, c405.sep, 1.3))
    g.push(tomWTxt(px(v), y0 + 16, String(v), 9.5, c405.mid))
  }
  for (const w of [0, 2, 4, 6]) {
    g.push(tomWLine(x0 - 6, py(w), x1, py(w), c405.sep, 1, '3 4'))
    g.push(tomWHalo(x0 + 4, py(w) - 4, String(w), 9.5, c405.mid, 'start'))
  }
  // T_C/T_S = -(1 + TR/TS); T_R/T_S = TR/TS
  const out: [number, number][] = []
  const house: [number, number][] = []
  for (let r = 1; r <= 5; r += 0.1) {
    out.push([px(r), py(-(1 + r))])
    house.push([px(r), py(r)])
  }
  g.push(tomWPoly(out, c405.amber, 2.8))
  g.push(tomWPoly(house, c405.red, 2.8))
  const ourX = px(TR / 30)
  g.push(tomWDot(ourX, py(-3.8), c405.amber, 5))
  g.push(tomWHalo(ourX + 14, py(-3.8) - 10, 'our output: −19/5 = −3.8', 9.8, c405.amber, 'start'))
  g.push(tomWDot(ourX, py(2.8), c405.red, 5))
  g.push(tomWHalo(ourX + 14, py(2.8) + 18, 'our housing: +2.8', 9.8, c405.red, 'start'))
  g.push(tomWHalo(300, py(-1) - 12, 'output torque = −(1 + TR/TS)·T_S — the reduction written in torque', 9.5, c405.mid, 'start'))
  g.push(tomWHalo(470, py(1) + 20, 'housing torque = +(TR/TS)·T_S — the reaction share', 9.5, c405.mid, 'start'))
  g.push(tomVTxtFix())
  return tomWSvg(800, 340, 'The torque-ratio graph: the output torque ratio sweeping as minus one plus the tooth ratio and the housing reaction as plus the tooth ratio, with our register marked at output minus 3.8 and housing plus 2.8.', g)
}
// the graph's honest footer line (kept out of the tomWF3 template above)
function tomVTxtFix(): string {
  return tomWTxt(400, 300, 'the two curves mirror about the balance: their sum is −1 — the torque balance drawn as geometry', 10, c405.mid)
}

// ------------------------------------------------------------------
// body figure 4 — the flip ledger panel
// ------------------------------------------------------------------
const tomWF4 = (): string => {
  const g: string[] = []
  g.push(tomWTxt(400, 20, 'THE AUTOMOTIVE FLIP — CARRIER IN, SUN OUT, THE OVERDRIVE LEDGER', 11.5, c405.ink))
  const rows: [string, string, string][] = [
    ['drive', 'T in = 120 N·m at ω_C = 100/19 = 5.263157895 rad s⁻¹', 'P = 12000/19 = 631.578947 W'],
    ['sun output', 'T_S = −600/19 = −31.5789474 N·m at ω_S = 20 rad s⁻¹', 'P = 12000/19 W — conserved'],
    ['ring reaction', 'T_R = −1680/19 = −88.4210526 N·m at ω_R = 0', 'P = 0 — structural again'],
  ]
  rows.forEach((R, ri) => {
    g.push(tomWRect(40, 42 + ri * 40, 720, 36, ri === 1 ? '#eef4f2' : '#ffffff', c405.sep, 1.1))
    g.push(tomWTxt(60, 66 + ri * 40, R[0], 10, c405.tealInk, 'start', '700'))
    g.push(tomWTxt(200, 66 + ri * 40, R[1], 10, c405.ink, 'start'))
    g.push(tomWTxt(560, 66 + ri * 40, R[2], 10, ri === 2 ? c405.red : c405.teal, 'start', '700'))
  })
  g.push(tomWTxt(400, 190, 'the torque economy: 120 N·m in buys 31.579 N·m out — the torque thins exactly as the speed thickens', 10, c405.mid))
  g.push(tomWTxt(400, 210, 'balance check: −1680/19 + (−600/19) + 120 = −2280/19 + 120 = −120 + 120 = 0 EXACT', 10, c405.teal))
  g.push(tomWTxt(400, 230, 'same three members, same balance — only the roles moved: the flip is a bookkeeping decision', 10, c405.mid))
  g.push(tomWPill(400, 268, 'one gearset serves reduction and overdrive: swap the drive shaft, keep the balance', 11.5))
  return tomWSvg(800, 292, 'The automotive flip ledger: carrier input of 120 newton metres at 5.263157895 radians per second delivering sun output of minus 600 over 19 newton metres at 20 radians per second with the ring reaction minus 1680 over 19, power conserved at 12000 over 19 watts and the balance closing exactly.', g)
}

// ------------------------------------------------------------------
// body figure 5 — the housing-reaction bars
// ------------------------------------------------------------------
const tomWF5 = (): string => {
  const g: string[] = []
  g.push(tomWTxt(400, 20, 'THE HOUSING AS A LOADED MEMBER — 120 IN, 336 REACTION, 456 OUT', 11.5, c405.ink))
  const bars: [string, number, string][] = [['sun in', 120, c405.teal], ['housing reaction', 336, c405.red], ['carrier out', 456, c405.amber]]
  const bx = 130, bw = 150, gap = 70, y0 = 252, scale = 0.42
  g.push(tomWArrow(bx - 26, y0 + 2, bx - 26, 66, c405.mid, 1.8))
  g.push(tomWTxt(bx - 34, 76, 'N·m', 10, c405.mid, 'end'))
  bars.forEach((B, i) => {
    const x = bx + i * (bw + gap)
    const bh = B[1] * scale
    g.push(tomWRect(x, y0 - bh, bw, bh, B[2], '', 0, 4))
    g.push(tomWTxt(x + bw / 2, y0 - bh - 8, String(B[1]), 11, c405.ink, 'middle', '700'))
    g.push(tomWTxt(x + bw / 2, y0 + 18, B[0], 10.5, c405.tealInk, 'middle', '700'))
  })
  g.push(tomWLine(bx - 12, y0, bx + 3 * (bw + gap) - 30, y0, c405.mid, 1.8))
  // the share bracket
  g.push(tomWArrow(bx + 1 * (bw + gap) + bw / 2, y0 - 336 * scale - 18, bx + 2 * (bw + gap) + bw / 2, y0 - 456 * scale - 18, c405.red, 2))
  g.push(tomWHalo(400, y0 - 456 * scale - 26, 'the reaction share: 336/456 = 14/19 — 73.7% of the output torque rides the casing', 9.8, c405.red))
  g.push(tomWTxt(400, 300, 'the ring\u2019s mounts and the casing see 2.8·T_S regardless of how gently the sun is driven', 10, c405.mid))
  g.push(tomWPill(400, 336, 'design the housing like a shaft — it is one: 336 N·m of static torque path', 11.5))
  return tomWSvg(800, 360, 'The housing-reaction bars: sun input 120 newton metres, housing reaction 336 and carrier output 456, with the share bracket reading 336 over 456 equals 14 over 19 — 73.7 percent of the output torque carried by the casing.', g)
}

// ------------------------------------------------------------------
// body figure 6 — the applications census strip
// ------------------------------------------------------------------
const tomWF6 = (): string => {
  const g: string[] = []
  g.push(tomWTxt(400, 20, 'WHERE THE LEDGER RUNS — GEARBOX, DIFFERENTIAL, POWER-SPLIT', 11.5, c405.ink))
  const panels: [string, string[]][] = [
    ['1 — THE AUTOMATIC GEARBOX', ['simple sets chained in series;', 'clutches lock the member the', 'duty names: ring for 19/5-type', 'reductions, sun for 14/19-type', 'overdrives — our ledger\u2019s two', 'duties as two gears']],
    ['2 — THE DIFFERENTIAL', ['the carrier driven, the two', 'suns as outputs to the axles;', 'the craft: speeds DIVIDE, torque', 'splits equal — the balance says', 'T_left + T_right = T_carrier-ish', 'while ω_left + ω_right = 2ω_carrier']],
    ['3 — THE POWER-SPLIT (eCVT)', ['engine → carrier, generator →', 'sun, ring → wheels: the sun\u2019s', 'speed floats on the generator', 'so the ratio varies continuously', '— the same balance, no stepped', 'clutches at all']],
  ]
  panels.forEach((P, i) => {
    const x = 40 + i * 244
    g.push(tomWRect(x, 46, 228, 210, c405.white, c405.sep, 1.5, 8))
    g.push(tomWBadge(x + 24, 72, String(i + 1)))
    g.push(tomWTxt(x + 128, 78, P[0], 9.8, c405.tealInk, 'middle', '700'))
    P[1].forEach((L, li) => g.push(tomWTxt(x + 114, 104 + li * 24, L, 9.2, c405.ink, 'middle')))
  })
  g.push(tomWTxt(400, 288, 'every panel is our balance wearing different mounts — the arithmetic never changes', 10, c405.mid))
  g.push(tomWPill(400, 326, 'the planetary set is the shimmy joint of the drivetrain: split, add, reverse, float', 11.5))
  return tomWSvg(800, 350, 'The applications census in three panels: the automatic gearbox chaining simple planetary sets under a clutch schedule, the differential dividing speed between two suns while splitting torque, and the power-split eCVT floating the sun on a generator for a continuously varying ratio.', g)
}

// ------------------------------------------------------------------
// solution figure 1 — the second register's torque ledger
// ------------------------------------------------------------------
const tomWS1 = (): string => {
  const g: string[] = []
  g.push(tomWTxt(400, 20, 'THE SECOND REGISTER\u2019S LEDGER — S 36, P 24, R 84, T_S = 100 N·m', 11.5, c405.ink))
  const rows: [string, string][] = [
    ['ratio (ring fixed)', '1 + 84/36 = 10/3 EXACT; ω_S = 20 → ω_C = 6 rad s⁻¹ EXACT; ω_P = −15 rad s⁻¹ EXACT'],
    ['output torque', 'T_C = −(10/3)·100 = −1000/3 = −333.333333 N·m'],
    ['housing reaction', 'T_R = +(84/36)·100 = 700/3 = 233.333333 N·m'],
    ['balance', '+100 + 233.333333 − 333.333333 = 0 EXACT'],
    ['power', 'P_in = 100 × 20 = 2000 W; P_out = (1000/3) × 6 = 2000 W EXACT'],
    ['reaction share', '233.333/333.333 = 7/9 — the housing carries 77.8% of the output torque'],
  ]
  rows.forEach((R, ri) => {
    g.push(tomWRect(40, 42 + ri * 38, 720, 34, ri % 2 ? '#f8fafc' : '#ffffff', c405.sep, 1.1))
    g.push(tomWTxt(60, 64 + ri * 38, R[0], 10, c405.tealInk, 'start', '700'))
    g.push(tomWTxt(230, 64 + ri * 38, R[1], 9.8, c405.ink, 'start'))
  })
  g.push(tomWPill(400, 288, 'same three-line balance, second census — the method never bends', 11.5))
  return tomWSvg(800, 312, 'The second register torque ledger: ratio ten thirds, carrier speed six, planet minus fifteen, output torque minus 1000 over 3, housing reaction 700 over 3, the balance closing exactly and power conserved at 2000 watts with the housing share seven ninths.', g)
}

// ------------------------------------------------------------------
// solution figure 2 — the power-split verification panel
// ------------------------------------------------------------------
const tomWS2 = (): string => {
  const g: string[] = []
  g.push(tomWTxt(400, 20, 'VERIFYING THE SPLIT — WHERE EVERY WATT AND EVERY NEWTON-METRE SITS', 11.5, c405.ink))
  // three-column verification table
  const heads = ['member', 'torque (N·m)', 'speed (rad s⁻¹)', 'power (W)']
  const rows: [string, string, string, string][] = [
    ['sun (in)', '+120', '20', '+2400'],
    ['ring (housing)', '+336', '0', '0'],
    ['carrier (out)', '−456', '100/19 = 5.263157895', '+2400'],
    ['SUM', '0 EXACT', '—', '0 EXACT'],
  ]
  const cw = [170, 180, 220, 150]
  let acc = 20
  heads.forEach((H, i) => {
    g.push(tomWRect(acc, 44, cw[i], 26, c405.panel, c405.ink, 1.4))
    g.push(tomWTxt(acc + cw[i] / 2, 61, H, 10.5, c405.ink, 'middle', '700'))
    acc += cw[i]
  })
  rows.forEach((R, ri) => {
    acc = 20
    R.forEach((C, ci) => {
      g.push(tomWRect(acc, 70 + ri * 30, cw[ci], 30, ri === 3 ? '#eef4f2' : ri % 2 ? '#f8fafc' : '#ffffff', c405.sep, 1.1))
      g.push(tomWTxt(acc + cw[ci] / 2, 90 + ri * 30, C, ci === 0 ? 10 : 9.8, ri === 3 ? c405.teal : c405.ink, 'middle', ri === 3 || ci === 0 ? '700' : '400'))
      acc += cw[ci]
    })
  })
  g.push(tomWTxt(400, 216, 'the torque column sums to zero and the power column sums to zero — two independent closures', 10, c405.teal))
  g.push(tomWTxt(400, 236, 'the speed column sums to nothing in particular: speeds are not a balance — torques and powers are', 10, c405.mid))
  g.push(tomWPill(400, 274, 'the split is verified the way engineers verify: two ledgers, one conclusion', 11.5))
  return tomWSvg(800, 298, 'The power-split verification table: sun plus 120 newton metres at 20 radians per second making 2400 watts, the ring reaction 336 at zero speed making zero, the carrier minus 456 at 5.263157895 making 2400, the torque and power columns each summing to exactly zero.', g)
}

export const lessonTom602: Lesson = {
  id: 'tom-torque-planetary-drives',
  number: '6.2',
  title: 'Torque in Planetary Drives',
  concepts: [
    'the torque balance',
    'the power ledger',
    'the housing reaction',
    'the reaction share',
    'the carrier-input flip',
    'torque economy of overdrives',
    'the applications census',
    'the chapter hand-off',
  ],
  objectives: [
    'assemble the three-torque balance on a planetary set from the mesh geometry',
    'price the output and housing torques from the no-loss power ledger',
    'flip the drive and read the torque economy of the overdrive',
    'place the register arithmetic in the automotive applications census',
  ],
  prerequisites: ['tom-epicyclic-craft'],
  sources: [
    'khurmi-gupta-theory-of-machines-ch13',
    'roymech-epicyclic-gears',
    'wikipedia-epicyclic-gearing',
    'gate-2026-me-syllabus',
  ],
  blocks: [
    { kind: 'para', text: 'Seat 6.1 left the planetary set fully priced in speeds: the sun driven at 20 rad s⁻¹, the carrier crawling at 100/19, the planet spinning backwards at −100/9, the ring standing still. But nobody sizes a shaft from a speed. The buyer of a gearbox asks one question — 120 N·m arrives on the input flange; what leaves, and where does the rest go? The answer is three lines long, closes exactly, and it is the quietest beautiful result in the whole machine: the three external torques sum to zero, and the power they carry sums to zero too. This seat runs that balance on our register, meets the housing as a loaded member, flips the drive to read the overdrive\u2019s torque economy, and then walks the census of machines — gearboxes, differentials, power-splits — that live on this arithmetic. Set the chapter\u2019s frame before the first equation: seat 6.1\u2019s ledger was a bookkeeping of motion, and motion bookkeeping tolerates a spectator — nothing breaks if you only watch. Torque bookkeeping does not. The moment a torque is named, a member is loaded, and every number in this seat is a sizing number: the 456 the output shaft sees, the 336 the casing bolts see, the 31.579 the overdrive\u2019s splines see. That is why the seat opens with the free body rather than the formula — the balance is a statement about a real piece of steel with three shafts crossing its boundary, and every line that follows is that steel\u2019s honest statics.' },
    { kind: 'figure', caption: 'fig 6.2.1 — the torque free-body: +120 in at the sun, +336 into the housing at the ring, −456 out at the carrier — the balance closes exactly.', svg: tomWF1() },
    { kind: 'heading', text: 'The torque balance' },
    { kind: 'para', text: 'Put the whole set on one free body — sun, planets, ring and carrier together — and ask what the outside world does to it. Three shafts cross the boundary: the sun flange, the carrier flange, and the ring\u2019s mount. Each carries a torque and nothing else, because the meshes are internal — every tooth force is internal to the free body, and because every gear axis passes through the common centre, no external couple exists either. The balance is therefore a pure torque sum: T_S + T_R + T_C = 0. That is one equation in three unknowns, and kinematics supplies the missing two, because each torque is bound to its member\u2019s speed by the power ledger.' },
    { kind: 'para', text: 'The power ledger says: with tooth friction ignored, the net power crossing the boundary must vanish — T_S·ω_S + T_R·ω_R + T_C·ω_C = 0. Now impose the duty from seat 6.1: the ring is fixed, so ω_R = 0 and the reaction term dies; the sun is the input at ω_S = 20; the carrier is the output at ω_C = 100/19. Two equations, three unknowns — but the ledger is homogeneous, so all torques scale with one free choice. Drive the sun with T_S = 120 N·m and everything lands: T_C = −T_S·ω_S/ω_C = −120 × 20 × 19/100 = −456 N·m exactly, and the balance gives T_R = −(T_S + T_C) = +336 N·m exactly. Three integers from one fraction-laced ratio — 120, −456, +336 — and their sum is zero to the last digit because the arithmetic is rational all the way down.' },
    { kind: 'para', text: 'The rational exactness is worth dwelling on, because it is the register\u2019s signature and not an accident of rounding. Our tooth counts are 30, 27 and 84, so every ratio the ledger needs is a ratio of small integers — 19/5, 5/19, 14/19, 5/14 — and every torque lands on an exact integer or an exact fraction: 456, 336, 600/19, 1680/19. A register with uglier teeth would land on uglier fractions, but never on approximations: the balance and the power ledger are LINEAR in the torques, so exact inputs force exact outputs. The engine behind this chapter exploits that linearity for its audit — it recomputes all three torques from the raw ratios at double precision, then checks both closures against zero to one part in a trillion. When this page says the balance closes, it means closed, and the reader with a pocket calculator can hold the same two audits in three lines of arithmetic.' },
    { kind: 'callout', tone: 'theorem', title: 'The balance is exact because the power ledger is exact', text: 'T_C = −(ω_S/ω_C)·T_S comes straight from the no-loss power equation, and T_R = −(T_S + T_C) closes the torque sum. One equation hides inside the other: multiply the torque balance by speed and you hold the power ledger; divide the power ledger by speed and you hold the torque balance. The two independent closures of fig 6.2.6 are the same algebra seen from two sides.' },
    { kind: 'heading', text: 'The power ledger' },
    { kind: 'para', text: 'Follow the watts, because the watts are where intuition lives. The input delivers T_S·ω_S = 120 × 20 = 2400 W. The output absorbs T_C·ω_C in magnitude: 456 × 100/19 = 456 × 5.263157895 = 2400 W — conserved to the last digit, as the no-loss ideal demands. And the housing? It carries 336 N·m of torque on a shaft that turns at zero speed: T_R·ω_R = 336 × 0 = 0 W. The reaction transmits no power because power is torque times speed and the fixed ring has none. This is the point students miss and machines do not: the housing is a full participant in the statics — it holds a third of the torque budget — while being completely absent from the power budget. It is a structural path, not a loss, and not a source either.' },
    { kind: 'para', text: 'The ledger also disciplines the units, and the discipline is worth a paragraph because examinations die there. Torques live in newton-metres, speeds in radians per second, and the product is watts with no conversion constant — precisely because the radian is dimensionless. Multiply 456 N·m by 5.263157895 rad s⁻¹ and the answer reads 2400 W with no factor of 60, no π, no gear-unit fudge: the epicyclic ledger runs in the same clean SI the engine line has used since chapter 1. The discipline extends to the sign convention, which the balance quietly enforces: power INTO a member is positive when torque and speed share sign, and OUT is negative — the carrier\u2019s −456 N·m at +5.263157895 rad s⁻¹ is the machine delivering power, the minus sign the ledger\u2019s way of saying the member pays energy out. Keep the signs honest and the two closures audit themselves.' },
    { kind: 'figure', caption: 'fig 6.2.2 — the power-flow strip: 2400 W in at the sun, 2400 W out at the carrier, and 0 W through the housing that still carries 336 N·m.', svg: tomWF2() },
    { kind: 'para', text: 'The ideal ledger deserves one honest sentence about what it ignores. Real meshes carry friction, churning and windage, so a real set returns perhaps 96 to 98 percent of the input power on a duty like ours, and the difference shows up as heat in the oil and the teeth. What friction never changes is the torque balance itself: T_S + T_R + T_C = 0 holds with losses present, because it is Newton\u2019s third law written for the whole free body — the losses only bend the relation between torque and speed (the ratio T_C/T_S drops slightly below the kinematic 19/5, and the difference exits through the casing as heat). The ideal ledger is the map; the loss model is the territory\u2019s tax, and this shelf\u2019s machine-design lane will collect it properly.' },
    { kind: 'heading', text: 'The housing as a loaded member' },
    { kind: 'para', text: 'Now the number that surprises every newcomer: the housing reaction, 336 N·m, is 73.7 percent of the output torque — the share reads exactly 336/456 = 14/19. In symbols, T_R/T_C = (TR/TS)/(1 + TR/TS), the tooth ratio\u2019s share of the reduction. Our ring is 84 teeth against the sun\u2019s 30, so the reduction 19/5 splits into 14 parts carried by the housing and 5 parts… by nothing — the split is between the housing and the balance itself. What the fraction means physically: the ring\u2019s mount bolts, the casing walls, and the bearing seats that anchor the fixed ring see 2.8 times the input torque as a static, never-turning load. Design the housing like a shaft, because it is one — a torque path from the ring teeth to the mount feet, sized for 336 N·m in our register, however gently the sun is driven.' },
    { kind: 'figure', caption: 'fig 6.2.3 — the torque-ratio graph: output −(1 + TR/TS) and housing +(TR/TS) against the tooth ratio, our register marked at −3.8 and +2.8; the curves sum to −1.', svg: tomWF3() },
    { kind: 'para', text: 'The graph earns a second reading because it is the design curve, not just the audit curve. A designer choosing TR/TS is simultaneously choosing the reduction (1 + TR/TS), the housing share (TR/TS over 1 + TR/TS) and the planet\u2019s spin consequences from seat 6.1 — one tooth census, three machines. The red housing curve\u2019s climb is the graph\u2019s warning: as the reduction deepens past 4, the housing carries more than three-quarters of the output torque, and the ring\u2019s mounts, the casing walls and the clutch that will hold the ring in a gearbox all grow with it. The amber output curve\u2019s dive is the same fact from the shaft\u2019s side: deep reductions multiply torque, and the output shaft, its splines and its bearings are sized by the very multiplication the ratio law promises. Design in this chapter is reading two curves against each other and picking the census whose both ends the hardware can carry.' },
    { kind: 'callout', tone: 'warn', title: 'The examination trap this seat exists for', text: 'Computing the output torque from the ratio — 120 × 3.8 = 456 N·m — and stopping there. The balance then fails by exactly T_R: the audit torques sum to 120 + 0 − 456 = −336 N·m, and the missing 336 is the housing reaction, quietly standing in the casing. Every epicyclic torque answer is THREE numbers, never one. The ledger\u2019s discipline: name all three shafts, or the balance will not close.' },
    { kind: 'heading', text: 'The automotive flip' },
    { kind: 'para', text: 'Swap the roles and the same three members price the overdrive. Drive the carrier at ω_C = 100/19 with 120 N·m and take the output from the sun at ω_S = 20. The power ledger now reads T_S·20 + T_C·100/19 = 0 (the ring still fixed, its term still dead), so the sun\u2019s torque is T_S = −120 × (100/19)/20 = −600/19 = −31.5789474 N·m — the output torque is barely a quarter of the input, exactly as the speed ratio promises: the output spins 3.8 times faster, so it carries 3.8 times less torque. The balance gives the ring reaction T_R = −(120 + (−600/19)) = −1680/19 = −88.4210526 N·m, and the power ledger closes at 120 × 100/19 = 12000/19 = 631.578947 W entering and leaving. The balance form is unchanged — three torques, one zero — because the flip changed the duty, not the physics.' },
    { kind: 'figure', caption: 'fig 6.2.4 — the flip ledger: carrier in 120 N·m, sun out −600/19, ring reaction −1680/19, power 12000/19 W conserved — the overdrive\u2019s torque economy.', svg: tomWF4() },
    { kind: 'para', text: 'The flip is why one planetary set can be two gears. In an automatic gearbox the same physical cluster serves a 19:5 reduction when the ring is braked and a 600/19-per-120 overdrive economy when the carrier drives the sun — the gear change is a change of fixed members, executed by clutches, and every ratio in the shift schedule is a line of this ledger. The torque economy has a practical edge too: the overdrive\u2019s output shaft, splines and bearings see 31.58 N·m where the reduction\u2019s saw 456 — the same hardware lives a fourteen-times-calmers life in overdrive, which is why overdrive gears are the cruise gears and reduction gears are the launch gears.' },
    { kind: 'para', text: 'The flip\u2019s ledger also explains a subtlety of real gearboxes that the ratio table alone hides: the SAME clutch hardware plays opposite roles in the two duties. In the reduction the ring\u2019s brake reacts +336 N·m while the sun flange carries the input\u2019s 120; in the flip the sun flange becomes the output at −31.579 and the ring\u2019s brake reacts −88.421 — the same anchoring member, roughly a quarter of the holding torque. A gearbox\u2019s clutch-and-brake schedule is therefore not just a list of fixed members; it is a list of fixed members WITH their reaction torques, and the schedule\u2019s hardware is sized by the worst duty each member ever sees. Our two duties size the ring brake at 336 N·m (the reduction\u2019s hold) and the sun clutch at whatever engagement transient the shift plan demands — the ledger prices both, and the shift engineer reads them off the same three-line balance this seat closed.' },
    { kind: 'heading', text: 'The applications census' },
    { kind: 'para', text: 'The automatic gearbox is the census\u2019s first entry and the one our ledger serves most directly. Its simple planetary sets are chained — one set\u2019s carrier driving the next set\u2019s sun — and a clutch-and-brake schedule locks the member each duty names: the ring for reductions of the 19/5 family, the sun for overdrives of the 14/19 family, sometimes two members together for direct drive (lock everything and the whole set turns as one, ratio exactly 1). Our register\u2019s two duties are literally two gears of such a box, and the torque ledger sizes the clutches: a clutch holding the fixed ring must react 2.8·T_S — the same 14/19 share, now flowing through a friction pack instead of a casing.' },
    { kind: 'para', text: 'The differential is the census\u2019s second entry and its craft is speed division rather than reduction. Its carrier is driven from the propeller shaft; its two suns drive the left and right axles. The balance still says the axle torques share the input equally — the differential\u2019s famous 50/50 torque split, which is why a car with one wheel on ice cannot move: the ice-side axle can only carry the friction it stands on, and the balance forces the gripped side to the same paltry torque. The speed side is where the craft lives: the kinematics says the two axle speeds average to the carrier — ω_left + ω_right = 2·ω_carrier — so the outer wheel speeds up exactly as the inner slows, and the car corners with both tyres rolling. Same balance, same ledger, a different duty imposed.' },
    { kind: 'para', text: 'The power-split hybrid is the third entry and the most modern: the engine drives the carrier, a motor-generator sits on the sun, and the ring drives the wheels. The generator\u2019s speed is free — it absorbs whatever sun speed the duty demands — so the effective ratio floats continuously between the planetary\u2019s limits, and the "gearbox" has no stepped gears at all. Our ledger prices its core trades exactly as it priced the flip: engine torque splits between the electrical path (through the sun) and the mechanical path (through the ring), the balance closes, and the power ledger decides how many watts detour through the battery. The architecture is named here honestly as a glance — its sizing, its battery bookkeeping and its control belong to later shelves — but the arithmetic that makes it possible is the three-line balance this seat already closed.' },
    { kind: 'para', text: 'Set the two registers side by side and the share formula earns its keep as a design instrument. Register 1 (30/27/84, ratio 19/5) carries 14/19 = 73.7% of its output torque on the housing; register 2 (36/24/84, ratio 10/3) carries 7/9 = 77.8%; the hypothetical ratio-6 census of the exercises carries 5/6 = 83.3%. Same teeth-per-millimetre family, same three-member geometry — and the housing share climbs with the reduction while the output shaft\u2019s torque climbs with it too. The comparison also prices the planet\u2019s quiet promotion: register 2\u2019s planets (24 teeth against a 36 sun) spin at −15 rad s⁻¹ where register 1\u2019s manage −100/9 = −11.111111 — the deeper ratio buys its multiplication with faster internal members and a harder-working casing. Nothing in the two ledgers disagrees; they are the same three lines solved at two censuses, and reading them together is what turns a formula into judgement.' },
    { kind: 'figure', caption: 'fig 6.2.5 — the housing-reaction bars: 120 in, 336 reaction, 456 out, with the 14/19 share bracket — the casing as a torque path.', svg: tomWF5() },
    { kind: 'figure', caption: 'fig 6.2.6 — the applications census: the automatic gearbox\u2019s clutch schedule, the differential\u2019s speed division with equal torque split, and the power-split\u2019s floating sun.', svg: tomWF6() },
    { kind: 'heading', text: 'The chapter\u2019s ledger closed' },
    { kind: 'para', text: 'Chapter 6 set out to make the arithmetic run multiplied, and it ends with the multiplication tamed: seat 6.1 built the tabular craft and the Willis equation on our sun-30, planet-27, ring-84 set; this seat closed the account with three torques — 120 in, 336 through the housing, 456 out — and two independent closures, the torque sum and the power sum, agreeing to the digit. The train-value arithmetic that seat 5.3 opened now serves machines, not just ratios. And the shelf turns with the chapter: the flywheels of chapter 7 absorb what the governors regulate, the turning-moment diagrams arrive, and the dynamics that our gearsets\u2019 torques feed is the next ledger. The epicyclic craft is the bridge from kinematics to the turning-moment world — crossed. And the crossing leaves the reader with a toolkit, not a theorem: the tabular rows for any set the reader will ever meet, the Willis line to check them, the assembly law to refuse illegal censuses, the three-torque balance to size whatever carries the load, and the two independent closures to catch every slip. Four instruments, one page of arithmetic each — and every gearbox, differential and power-split on the road is an exercise for them.' },
    { kind: 'callout', tone: 'insight', title: 'What the three-line balance buys', text: 'Three external torques, one sum, one power equation — and every shaft, clutch, casing mount and bearing load in a planetary machine falls out of them. The balance is the gear train\u2019s entire statics in one line, and it never approximates: our 120/336/456 are exact integers because the register is rational, and any register\u2019s ledger is exactly as rational as its teeth.' },
    { kind: 'terms', items: [
      { term: 'torque balance', def: 'T_S + T_R + T_C = 0 for a planetary free body: the three external torques, no external couple (the meshes are internal, the axes common).' },
      { term: 'power ledger', def: 'T_S·ω_S + T_R·ω_R + T_C·ω_C = 0 in the no-loss ideal; the torque balance multiplied by speed, closing the same way.' },
      { term: 'housing reaction', def: 'the torque the fixed member\u2019s mounts carry: T_R = (TR/TS)·T_S for a ring-fixed reduction — real torque, zero power, a structural path.' },
      { term: 'reaction share', def: 'T_R/|T_C| = (TR/TS)/(1 + TR/TS); our register reads 14/19 — 73.7% of the output torque rides the casing.' },
      { term: 'the flip', def: 'driving the carrier and taking the output from the sun: same balance, overdrive kinematics, output torque thinned by the speed ratio (600/19 per 120 in).' },
      { term: 'torque economy', def: 'the overdrive\u2019s defining trade: output torque scales with 1/reduction because power is conserved — speed thickens as torque thins.' },
      { term: 'differential split', def: 'the equal-torque division between two axle suns with the carrier driven; speeds divide by ω_left + ω_right = 2·ω_carrier.' },
      { term: 'power-split', def: 'the hybrid architecture floating the sun on a motor-generator so the effective ratio varies continuously; the balance prices the engine-torque split.' },
      { term: 'direct drive', def: 'the degenerate duty where two members are locked together: the set turns rigid at ratio 1, the meshes roll without relative motion, and the clutches carry the difference.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 6.2', items: [
      { q: 'The torque balance of a planetary set reads T_S + T_R + T_C = 0. Why is there no external couple term?',
        options: [
          'because the torques are small compared with the couple capacity',
          'because the carrier absorbs any couple through its bearings',
          'because the ring is fixed and cannot receive a couple',
          'because couples only appear in bevel epicyclics',
          'because every gear axis passes through the common centre and the meshes are internal',
        ], answer: 4, explain: 'The free body\u2019s boundary is crossed by three shafts whose axes all pass through the common centre; every tooth force is internal to the sun-plus-planets-plus-ring-plus-carrier body, so no external couple exists — option B. Option C invents a bearing couple that the symmetry forbids; option D mistakes the fixed member for a couple-free member; option E is simply false.' },
      { q: 'For our register (T_S = 120 N·m in, ring fixed, ratio 19/5), the output and housing torques are:',
        options: [
          'T_C = −456 N·m, T_R = 0 because the ring is fixed',
          'T_C = −336 N·m, T_R = +456 N·m',
          'T_C = −456 N·m, T_R = +336 N·m',
          'T_C = −120 N·m, T_R = 0 — torque passes through unchanged',
          'T_C = −228 N·m, T_R = +108 N·m — the split is 50/50',
        ], answer: 2, explain: 'The power ledger gives T_C = −(ω_S/ω_C)·T_S = −(19/5)·120 = −456 N·m, and the balance gives T_R = −(120 − 456) = +336 N·m — option A, the engine\u2019s exact integers. Option B forgets that a FIXED member still carries torque (zero speed ≠ zero torque); option C swaps the two; option D is the rigid-weld fantasy; option E invents a 50/50 split that belongs to the differential\u2019s axles, not to a planetary\u2019s members.' },
      { q: 'The housing carries T_R = 336 N·m at ω_R = 0. The power it transmits is:',
        options: [
          '336 W — torque is power at unit speed',
          '336 × 100/19 ≈ 1768 W',
          '0 W — torque times zero speed',
          'undefined, because a fixed member has no power definition',
          '−336 W, because a reaction absorbs power',
        ], answer: 2, explain: 'Power is torque times angular speed: 336 × 0 = 0 W exactly — option C. The reaction is a structural path, not an energy path. Option A confuses torque with power; option B wrongly assigns the carrier\u2019s speed to the ring; option D is false — the definition stands, it just evaluates to zero; option E invents an absorption that the fixed member cannot perform.' },
      { q: 'In the automotive flip (carrier input 120 N·m at 100/19, sun output at 20), the sun\u2019s torque reads:',
        options: [
          '−456 N·m, unchanged by the flip',
          '−600/19 ≈ −31.5789474 N·m — thinned by the speed ratio',
          '−120 N·m — torque passes through',
          '−1680/19 ≈ −88.4210526 N·m',
          '+31.5789474 N·m, because outputs are positive',
        ], answer: 1, explain: 'The power ledger with the ring\u2019s term dead: T_S = −T_C·ω_C/ω_S = −120 × (100/19)/20 = −600/19 = −31.5789474 N·m — the output torque thins exactly as the speed thickens, option B. Option A repeats the reduction\u2019s number; option C is the pass-through fantasy; option D is the RING\u2019S reaction in the flipped duty, not the sun\u2019s torque; option E drops the sign the balance forces.' },
      { q: 'The differential\u2019s famous behaviour — equal torque split, free speed division — follows because:',
        options: [
          'its suns are rigidly welded to the carrier',
          'its planets spin at −100/9 rad s⁻¹ like our register\u2019s',
          'the ring gear does the division',
          'the balance splits torque equally between the two suns while the kinematics makes ω_left + ω_right = 2·ω_carrier',
          'the balance forbids different torques on the two axles',
        ], answer: 3, explain: 'The differential is a planetary set with the carrier driven and the two suns as outputs: symmetry of the mesh gives each sun the same torque, and the epicyclic kinematics gives the axle-speed average — option B states both halves. Option A is the welded fantasy (no division at all); option C recycles our register\u2019s planet number; option D is false — the differential has no ring in the dividing role; option E says the right thing in the wrong voice — the equal split is a consequence of the symmetric mesh, not a prohibition.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 6.2', sets: [
      { level: 'L1', questions: [
        { q: 'State the torque balance and the power ledger for a planetary set, and say which one survives friction unchanged.',
          solution: [
            'Split the two statements.',
            'Take the balance: T_S + T_R + T_C = 0 — Newton\u2019s third law for the whole free body; no external couple (internal meshes, common axes).',
            'Take the ledger: T_S·ω_S + T_R·ω_R + T_C·ω_C = 0 — true in the no-loss ideal; friction bends the torque-speed relation but not the balance.',
            'Check the survival: the balance is statics — it holds with losses; the ledger\u2019s ratio form (T_C = −(ω_S/ω_C)·T_S) is what losses bend.',
            'Hence the discipline: audit torques with the balance; price power with the ideal ledger and name the efficiency separately.',
          ], answer: 'Balance T_S+T_R+T_C = 0 (survives friction); power ledger T_Sω_S+T_Rω_R+T_Cω_C = 0 (ideal — losses bend the ratio, not the balance).' },
        { q: 'For our register at T_S = 120 N·m, verify all three torques AND both closures.',
          solution: [
            'Split the torques from the closures.',
            'Take the ledger: T_C = −(ω_S/ω_C)·T_S = −(19/5)×120 = −456 N·m EXACT.',
            'Take the balance: T_R = −(T_S + T_C) = −(120 − 456) = +336 N·m EXACT.',
            'Closure 1 (torques): +120 + 336 − 456 = 0 EXACT.',
            'Closure 2 (powers): in 120×20 = 2400 W; out 456×(100/19) = 2400 W; housing 336×0 = 0 W — sum 0 EXACT. Both independent audits agree.',
          ], answer: 'T_C = −456, T_R = +336, T_S = +120 N·m; the torque sum and the power sum each close to exactly zero.' },
        { q: 'Explain in two sentences why the housing reaction transmits no power, and what it does transmit.',
          solution: [
            'Split the power from the structure.',
            'Power is torque times speed: the housing\u2019s member (the fixed ring) turns at zero, so its product is 336 × 0 = 0 W — the reaction carries torque but no energy flow.',
            'What it transmits: static load — 2.8·T_S into the ring\u2019s mounts and the casing, a structural torque path that must be designed like a shaft.',
          ], answer: 'Zero power (torque × zero speed); it transmits a static 336 N·m reaction into the casing — a structural path, not an energy path.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Run the full torque ledger on the second register (S 36, P 24, R 84) at T_S = 100 N·m, ring fixed, and price both closures.',
          figures: [{ caption: 'the second register\u2019s ledger: ratio 10/3, ω_C = 6, T_C = −1000/3, T_R = 700/3, P = 2000 W conserved', svg: tomWS1() }],
          solution: [
            'Split the kinematics from the torques.',
            'Take the ratio: 1 + 84/36 = 10/3; at ω_S = 20 the carrier runs ω_C = 6 rad s⁻¹ EXACT.',
            'Take the output: T_C = −(ω_S/ω_C)·T_S = −(20/6)×100 = −1000/3 = −333.333333 N·m.',
            'Take the reaction: T_R = −(T_S + T_C) = −(100 − 1000/3) = 700/3 = 233.333333 N·m.',
            'Close both audits: torques 100 + 233.333333 − 333.333333 = 0 EXACT; powers in 100×20 = 2000 W, out (1000/3)×6 = 2000 W, housing 233.333×0 = 0 — the reaction share reads (700/3)/(1000/3) = 7/9 = 77.8%.',
          ], answer: 'T_C = −1000/3 = −333.333333 N·m, T_R = 700/3 = 233.333333 N·m; both closures exact; P = 2000 W; share 7/9.' },
        { q: 'Derive the reaction share formula T_R/|T_C| = (TR/TS)/(1 + TR/TS) and evaluate it for both registers.',
          solution: [
            'Split the derivation from the census.',
            'Take the ledger forms: T_R = (TR/TS)·T_S (from the balance with T_C = −(1 + TR/TS)·T_S).',
            'Form the share: T_R/|T_C| = (TR/TS)/(1 + TR/TS) — the tooth ratio\u2019s share of the reduction.',
            'Evaluate register 1: (84/30)/(1 + 84/30) = 2.8/3.8 = 14/19 = 73.7%.',
            'Evaluate register 2: (84/36)/(1 + 84/36) = (7/3)/(10/3) = 7/9 = 77.8% — the deeper-ratio housing carries the larger share.',
          ], answer: 'Share = (TR/TS)/(1 + TR/TS): register 1 → 14/19 = 73.7%; register 2 → 7/9 = 77.8% — deeper reductions load the housing harder.' },
        { q: 'A clutch holds our register\u2019s ring during the 19/5 reduction at T_S = 120 N·m. What torque must the clutch pack react, and what power does it dissipate while slipping-free?',
          solution: [
            'Split the duty from the audit.',
            'Take the holding torque: the clutch replaces the casing as the ring\u2019s anchor, so it reacts T_R = +336 N·m = 2.8·T_S.',
            'Take the power while holding (no slip): the pack sees zero relative speed, so it dissipates 0 W — same argument as the housing\u2019s zero-power reaction.',
            'Check the honest boundary: if the clutch slips during engagement, the dissipated power is the slip speed times 336 — the engagement transient, not the held duty.',
            'Hence the sizing note: the pack is sized for 336 N·m of static torque and cooled for the transient, not the hold.',
          ], answer: '336 N·m static reaction; 0 W dissipated while held clean — the slip transient (336 × slip speed) is the cooling case.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Price the flip completely for our register at a carrier input of 120 N·m: sun torque, ring reaction, and both power closures.',
          solution: [
            'Split the duty from the ledger.',
            'Take the kinematics: ω_C = 100/19 (input), ω_S = 20 (output), ω_R = 0 (still fixed).',
            'Take the ledger: T_S = −T_C·ω_C/ω_S = −120 × (100/19)/20 = −600/19 = −31.5789474 N·m.',
            'Take the balance: T_R = −(T_C + T_S) = −(120 − 600/19) = −1680/19 = −88.4210526 N·m.',
            'Close: torques 120 − 88.4210526 − 31.5789474 = 0 EXACT; powers in 120 × 100/19 = 12000/19 = 631.578947 W, out (600/19)×20 = 12000/19 W — conserved.',
          ], answer: 'T_S = −600/19 = −31.5789474 N·m; T_R = −1680/19 = −88.4210526 N·m; both closures exact at 12000/19 = 631.578947 W.' },
        { q: 'A wheel on ice: explain the differential\u2019s failure mode using the equal-torque split, and name the mechanical answer.',
          solution: [
            'Split the failure from the fix.',
            'Take the split: the balance distributes input torque equally between the two axle suns — each axle gets T/2 regardless of grip.',
            'Take the failure: the ice-side axle can only react the tiny friction its tyre offers; the equal split caps the gripped side at the same paltry torque — the car sits, engine racing.',
            'Take the honest boundary: speed is NOT capped — the ice wheel spins freely (the kinematics allows ω_ice to run up while ω_grip stalls), which is the visual signature.',
            'Hence the fix: the limited-slip differential adds friction that biases the split — an engineered violation of the perfect symmetry, priced by the same balance plus a coupling torque.',
          ], answer: 'Equal split caps both axles at the ice\u2019s torque; the free wheel spins (speeds divide, torque does not); LSDs bias the split with friction.' },
        { q: 'Show that locking two members together (ring to carrier, say) forces the whole set to turn at one speed, and read the torque consequences at T_S = 120 N·m.',
          solution: [
            'Split the kinematic lock from the torques.',
            'Take the lock: ω_R = ω_C; the Willis line (ω_S − ω_C)/(ω_R − ω_C) = −TR/TS then divides by zero — the honest reading: the arm-frame relative motion vanishes, every mesh rolls at zero relative speed, and the set turns as one rigid body.',
            'Take the speed: any member\u2019s speed is the whole set\u2019s — drive the sun at 20 and everything runs 20; the ratio is exactly 1 (direct drive).',
            'Take the torques: with no relative motion the meshes carry no torque-trading duty; the balance still holds (T_S + T_R + T_C = 0) but the split is whatever the couplings impose — the clutch holding the lock reacts the difference.',
            'Hence the reading: direct drive is the ledger\u2019s degenerate line — one speed, one ratio, the clutches do the work.',
          ], answer: 'ω_R = ω_C kills the arm-frame motion: the set runs rigid at ratio 1; the balance stands but the torque split becomes the couplings\u2019 business.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Verify the register\u2019s split with the two-column audit (torques and powers), and explain why the speed column is NOT audited.',
          figures: [{ caption: 'the power-split verification table: torque and power columns each closing to exactly zero, the speed column standing outside the audit', svg: tomWS2() }],
          solution: [
            'Split the two audits from the non-audit.',
            'Take the torque column: +120 + 336 − 456 = 0 EXACT — the balance.',
            'Take the power column: 2400 + 0 − 2400 = 0 EXACT — the ideal ledger.',
            'Take the speed column: 20 + 0 + 100/19 sums to nothing meaningful — speeds are kinematic facts, not conserved quantities; no law says they add.',
            'Hence the discipline: audit the conserved pair (torque, power); read speeds from the ledger of seat 6.1, which is where they live.',
          ], answer: 'Both conserved columns close to zero EXACT; speeds are not conserved — they are seat 6.1\u2019s kinematic ledger, not part of this audit.' },
        { q: 'A power-split hybrid drives our register\u2019s carrier from the engine at 120 N·m and floats the sun on a generator. Using the flip ledger, price the mechanical path\u2019s torque to the ring/wheels and the electrical path\u2019s torque at the sun.',
          solution: [
            'Split the two paths.',
            'Take the flip arithmetic: carrier in 120 N·m; the sun (generator) torque T_S = −600/19 = −31.5789474 N·m — the electrical path\u2019s load.',
            'Take the mechanical path: the ring reaction T_R = −1680/19 = −88.4210526 N·m — the torque the ring/wheels path receives from the set.',
            'Check the shares: the electrical path takes 600/19 of the 120 (26.2%) and the mechanical path 1680/19 (73.8%) — the balance splits the engine\u2019s torque between the paths exactly.',
            'Hence the honest boundary: the power through the generator depends on ITS speed (the control floats it); the torque split above is the set\u2019s, set by the balance alone.',
          ], answer: 'Electrical path −600/19 = −31.579 N·m (26.2%), mechanical path −1680/19 = −88.421 N·m (73.8%) — the balance splits; the speeds are the controller\u2019s.' },
        { q: 'The junior asserts "the housing reaction is wasted torque — recover it and the gearbox gains 336 N·m of free output". Audit the claim with the balance.',
          solution: [
            'Split the claim into its arithmetic.',
            'Take the balance: the three torques sum to zero — the 336 at the ring is already part of the closed account; the carrier\u2019s 456 is the FULL output the kinematics allows.',
            'Take the recovery fantasy: to "recover" the reaction you must give the ring a speed — but then it is no longer the fixed member; the duty changes, the ratio changes, and the new ledger prices the NEW machine (that is the star arrangement, not free output).',
            'Check the power side: at ω_R = 0 the reaction carries 0 W — there is no energy flowing through the housing to recover.',
            'Hence the verdict: the claim double-counts — the reaction is a static path priced inside the balance, and "recovering" it is not a gain but a different gearbox.',
          ], answer: 'The reaction is already inside the closed balance at zero power; giving the ring speed changes the duty (a different arrangement), never a free gain.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Price the reaction share for a register with TR/TS = 5 and one with TR/TS = 2, and state the design trend it reveals.',
          solution: [
            'Split the two censuses.',
            'Register A: share = 5/(1 + 5) = 5/6 = 83.3% of the output torque rides the housing; the output itself is −6·T_S.',
            'Register B: share = 2/(1 + 2) = 2/3 = 66.7%; output −3·T_S.',
            'Take the trend: as the reduction deepens (bigger TR/TS), the housing share RISES toward 1 — deep reductions are housing-dominated machines.',
            'Hence the design reading: the casing and ring mounts grow with the reduction — the quiet reason deep planetary stages are built with sturdy rings and light suns.',
          ], answer: 'TR/TS 5 → 5/6 = 83.3%; TR/TS 2 → 2/3 = 66.7% — the share rises toward 1 as the reduction deepens; deep stages are housing-dominated.' },
        { q: 'Our register runs the 19/5 reduction at T_S = 120 with 3% power lost to mesh friction. Price the honest output torque and the heat path, keeping the balance exact.',
          solution: [
            'Split the ideal from the loss.',
            'Take the ideal: P_out = 2400 W at ω_C = 100/19; with 3% lost, the honest output power is 0.97 × 2400 = 2328 W.',
            'Take the honest output torque: T_C = −2328/(100/19) = −2328 × 19/100 = −442.32 N·m (against the ideal −456).',
            'Take the balance with the loss: the missing 13.68 N·m of carrier torque appears as heat — the friction torque inside the meshes now makes the FREE-BODY balance include internal loss torques, so the three EXTERNAL torques still sum to zero: T_R must absorb T_S + T_C = 120 − 442.32 = −322.32?? — the honest closure: T_R = −(T_S + T_C) = +322.32 N·m — the housing share DROPS as the carrier is starved.',
            'Hence the reading: losses bend the torque-speed ratio and re-shape the reaction split, but the external balance never opens.',
          ], answer: 'Honest T_C = −442.32 N·m (2328 W out), heat 72 W, T_R = +322.32 N·m — the balance stays exact; losses re-shape the split, not the sum.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Design the audit: for a register with reduction exactly 6 (ring fixed), state the tooth census constraint, pick a legal census, and price its full torque ledger at T_S = 90 N·m — all three torques, both closures, the share.',
          solution: [
            'Split the census from the ledger.',
            'Take the ratio law: 1 + TR/TS = 6 → TR = 5·TS; the assembly law TR = TS + 2TP → TP = (5TS − TS)/2 = 2·TS — any TS with TR = 5TS, TP = 2TS assembles.',
            'Pick TS = 20: TR = 100, TP = 40 — check the spacing gate (TS + TR)/3 = 40 integer ✓.',
            'Take the ledger at T_S = 90: ω_C = ω_S/6; T_C = −6 × 90 = −540 N·m EXACT; T_R = −(90 − 540) = +450 N·m EXACT.',
            'Close: torques 90 + 450 − 540 = 0 EXACT; powers in 90·ω_S, out 540·(ω_S/6) = 90·ω_S — conserved EXACT; the share 450/540 = 5/6 = 83.3% — the housing-dominated deep stage.',
          ], answer: 'Sun 20, planet 40, ring 100 (ratio 6); T_C = −540, T_R = +450 N·m; both closures exact; share 5/6 = 83.3%.' },
      ] },
    ] },
  ],
}
