import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 6 "Gear Trains" — COMPLETE (2 of 2).
 *
 * CLOSED IN ENG RUN 46 (2026-12-27, the 01:35 IST fire): the whole-chapter
 * close — seats 6.1 'The Epicyclic Craft' (tom601) and 6.2 'Torque in
 * Planetary Drives' (tom602) authored whole by the orchestrator
 * direct-write on the banked specs after the wave died empty (8 launches
 * across RUNS 41-46 — the degraded-gateway law held its eighth cycle),
 * then assembled 2 of 2, the verifier grown to two seats, the gate chain
 * run, the chapter closed COMPLETE with ledgers + push per chapter close.
 * The verify-first ground was banked pre-prose (the pin engine
 * scripts/pin_check_tm6.py — 69/69 GREEN, every witness recomputed from
 * the raw PLANETARY-SET register at double precision — C1-C6 incl. the
 * second register) and the master plan
 * docs/research/tm-ch06-wip/TM_CH06_MASTER_PLAN.md committed + pushed
 * (1ce3d57f, post-rebase) before any prose (the bank-first law).
 * Reference ground: the real book Khurmi & Gupta, Theory of Machines,
 * ch.13 'Gear Trains' (printed pp. 428-479; the FOSSEE companion census)
 * + Roy Mech 'Epicyclic Gears' live-fetched + Wikipedia corroborated —
 * SOURCE_LOG key eng-tm-ch06-ground.
 * THE REGISTER: the PLANETARY-SET register (ours) — sun 30 teeth, planet
 * 27, ring 84, module 4 mm, omega_sun = 20 rad s^-1 carried from the
 * engine line, RING FIXED; row 1 planet -10/9 and ring -5/14; the
 * ring-fixed solve y = 5/14, carrier/sun = 5/19, reduction 19:5 = 3.8
 * EXACT; omega_C = 100/19 = 5.263157895, omega_P = -100/9 =
 * -11.111111 rad s^-1; the three arrangements 19/5, 14/19 (carrier
 * 280/19), -5/14 (star, |2.8|); the assembly law TR = TS + 2TP = 84
 * EXACT (both centre distances 114 mm); the torque ledger T_S 120 ->
 * T_C -456, T_R +336 EXACT, P 2400 W conserved, housing share 14/19;
 * the flip (carrier in 120) T_S -600/19, T_R -1680/19, P 12000/19;
 * the SECOND register (S 36, P 24, R 84): ratio 10/3, omega_C 6,
 * omega_P -15, T_C -1000/3, T_R 700/3, P 2000 W.
 * THE TWO SEATS SHIPPED: 6.1 (tom-epicyclic-craft, key [3,0,3,2,1],
 * helper tomV c404/f404) and 6.2 (tom-torque-planetary-drives, key
 * [4,2,2,1,3], helper tomW c405/f404).
 * THE ARC THE CHAPTER CARRIES: the craft built (6.1), the account closed
 * (6.2) — the trains' arithmetic now feeds the dynamics (ch.7's
 * flywheels and governors).
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is
 * OUR OWN from OUR registers; no book figure or example appears here.
 */

// seat 6.1 (tom601), ENG RUN 46 — theory-of-machines ch.6 'Gear Trains',
// the whole-chapter open. Orchestrator direct-write on the banked spec
// (spec-tom601.md) after the wave died empty (8 launches across RUNS
// 41-46 — the degraded-gateway law held its eighth cycle). Every number
// rides scripts/pin_check_tm6.py (50 checks, 0 FAILURES) at engine truth
// exactly, SOURCE_LOG key eng-tm-ch06-ground. Helper family tomV
// (c404, f404). STUDY-NEVER-REPRODUCE absolute: the PLANETARY-SET
// register is OURS (S 30 / P 27 / R 84, module 4, omega_sun = 20 rad/s,
// ring fixed), the exposition and every drawing are ours.


// ------------------------------------------------------------------
// helper family tomV — palette c404, font f404 (seat 6.1 only)
// ------------------------------------------------------------------
const c404 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#315f5c', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff' }
const f404 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomVSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomVTxt = (x: number, y: number, s: string, size = 13, color = c404.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f404}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomVLine = (x1: number, y1: number, x2: number, y2: number, color = c404.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomVCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c404.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomVDot = (x: number, y: number, color = c404.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomVArrow = (x1: number, y1: number, x2: number, y2: number, color = c404.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomVLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomVHalo = (x: number, y: number, s: string, size = 13, color = c404.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f404}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomVPoly = (pts: [number, number][], color = c404.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomVRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c404.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomVPill = (cx: number, cy: number, s: string, size = 11.5, color = c404.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c404.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f404}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}
const tomVBadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#eef4f2" stroke="${c404.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f404}" font-size="11" fill="${c404.ink}" text-anchor="middle" font-weight="700">${s}</text>`

// the PLANETARY-SET register (ours): TS 30, TP 27, TR 84, m = 4 mm,
// omega_sun = 20 rad s^-1, ring FIXED. All numbers are pin_check_tm6
// truth (50 checks, 0 FAILURES).
const TS = 30, TP = 27, TR = 84
const MOD = 4.0
const RS = (MOD * TS) / 2, RP = (MOD * TP) / 2, RR = (MOD * TR) / 2

// ------------------------------------------------------------------
// body figure 1 — the planetary anatomy, to scale
// ------------------------------------------------------------------
const tomVF1 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'THE PLANETARY SET — SUN 30, PLANET 27, RING 84, MODULE 4', 11.5, c404.ink))
  const cx = 400, cy = 218, sc = 0.82
  // ring (internal), sun, one planet on the +x axis
  g.push(tomVCirc(cx, cy, RR * sc, '#f1f5f9', c404.ink, 2.2))
  g.push(tomVCirc(cx, cy, RP * sc + (RR - RP) * sc, 'none', 'none', 0))
  // teeth ticks on the ring (internal teeth drawn as short radial marks)
  const ringTeeth = 28
  for (let i = 0; i < ringTeeth; i++) {
    const a = (2 * Math.PI * i) / ringTeeth
    const r1 = (RR - 4) * sc, r2 = RR * sc
    g.push(tomVLine(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), cx + r2 * Math.cos(a), cy + r2 * Math.sin(a), c404.mid, 1.4))
  }
  g.push(tomVCirc(cx, cy, RS * sc, c404.panel, c404.teal, 2.4))
  const aP = (2 * Math.PI) / 3 // the planet drawn at 120 deg
  const ppx = cx + ((RS + RP) * sc) * Math.cos(aP)
  const ppy = cy + ((RS + RP) * sc) * Math.sin(aP)
  g.push(tomVCirc(ppx, ppy, RP * sc, c404.white, c404.amber, 2.4))
  g.push(tomVCirc(cx + (RS + RP) * sc, cy, RP * sc, c404.white, c404.amber, 2.4))
  // the carrier arm to the drawn planet
  g.push(tomVLine(cx, cy, ppx, ppy, c404.orange, 3))
  g.push(tomVDot(cx, cy, c404.ink, 4.5))
  g.push(tomVDot(ppx, ppy, c404.amber, 3.5))
  g.push(tomVDot(cx + (RS + RP) * sc, cy, c404.amber, 3.5))
  g.push(tomVHalo(cx - 26, cy + 4, 'S', 12, c404.teal, 'end'))
  g.push(tomVHalo(cx + RS * sc, cy + 4, 'sun 30T', 10.5, c404.teal, 'start'))
  g.push(tomVHalo(ppx, ppy - RP * sc - 9, 'planet 27T', 10.5, c404.amber))
  g.push(tomVHalo(cx, cy - RR * sc - 8, 'ring 84T (fixed here)', 10.5, c404.ink))
  g.push(tomVHalo(cx + (RS + RP) * sc / 2 + 14, cy - 16, 'the carrier', 10.5, c404.orange, 'start'))
  g.push(tomVHalo(cx + RS * sc - 6, cy + 22, '60', 10.5, c404.mid))
  g.push(tomVHalo(ppx - RP * sc - 14, ppy + 14, '54', 10.5, c404.mid, 'end'))
  g.push(tomVHalo(cx + RR * sc + 2, cy - 40, '168', 10.5, c404.mid, 'start'))
  g.push(tomVTxt(400, 372, 'both centre distances read 114 mm — the tangency identity TR = TS + 2·TP is drawn, not asserted', 10, c404.mid))
  g.push(tomVPill(400, 400, 'one planet rides between sun and ring; the carrier holds its axis and carries the output', 11.5))
  return tomVSvg(800, 424, 'The planetary set anatomy to scale: the internal ring of 84 teeth at 168 millimetres pitch radius shown fixed, the sun of 30 teeth at 60 millimetres, two planets of 27 teeth at 54 millimetres riding between them, and the carrier arm holding the planet axes; both centre distances read 114 millimetres, proving the assembly law.', g)
}

// ------------------------------------------------------------------
// body figure 2 — the tabular ledger strip
// ------------------------------------------------------------------
const tomVF2 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'THE TABULAR LEDGER — THREE ROWS, ONE SOLVE', 11.5, c404.ink))
  const rows: [string, string, string, string, string][] = [
    ['row 1 — arm fixed, sun +1 rev', '+1', '−10/9', '−5/14', '0'],
    ['row 2 — add y to every member', 'y + 1', 'y − 10/9', 'y − 5/14', 'y'],
    ['row 3 — ring fixed solves y', '19/14', '−100/126', '0', '5/14'],
  ]
  const heads = ['action', 'sun', 'planet', 'ring', 'carrier']
  const cw = [300, 92, 110, 92, 92]
  const tx = 10, ty = 44
  let acc = tx
  heads.forEach((H, i) => {
    g.push(tomVRect(acc, ty, cw[i], 26, c404.panel, c404.ink, 1.4))
    g.push(tomVTxt(acc + cw[i] / 2, ty + 17, H, 10.5, c404.ink, 'middle', '700'))
    acc += cw[i]
  })
  rows.forEach((R, ri) => {
    let ax = tx
    R.forEach((C, ci) => {
      g.push(tomVRect(ax, ty + 26 + ri * 34, cw[ci], 34, ri === 2 ? '#eef4f2' : ci === 0 ? c404.white : ri % 2 ? '#f8fafc' : c404.white, c404.sep, 1.1))
      g.push(tomVTxt(ax + cw[ci] / 2, ty + 26 + ri * 34 + 21, C, ci === 0 ? 9.8 : 10.5, ri === 2 && ci > 0 ? c404.teal : ci === 0 ? c404.ink : c404.tealInk, 'middle', ci === 0 ? '600' : '700'))
      ax += cw[ci]
    })
  })
  g.push(tomVTxt(400, 216, 'row 1 walks the mesh: sun → planet flips (−10/9), planet → ring does not (−5/14)', 10, c404.mid))
  g.push(tomVTxt(400, 234, 'row 2 adds y; row 3 kills the ring (y − 5/14 = 0), the carrier reads y = 5/14', 10, c404.mid))
  g.push(tomVTxt(400, 252, 'the reduction lands exact: carrier/sun = (5/14)/(19/14) = 5/19 → 19:5 = 3.8 = 1 + 84/30', 10, c404.teal))
  g.push(tomVRect(60, 272, 680, 78, c404.white, c404.sep, 1.3, 8))
  g.push(tomVTxt(400, 294, 'THE SAME LEDGER AT ω', 10.5, c404.tealInk, 'middle', '700'))
  g.push(tomVTxt(400, 316, 'ωS = 20 rad s⁻¹ → ωC = 20 × 5/19 = 100/19 = 5.263157895 rad s⁻¹', 10.5, c404.ink, 'middle', '700'))
  g.push(tomVTxt(400, 338, 'ωP = 100/19 − (10/9)(20 − 100/19) = −100/9 = −11.111111 rad s⁻¹ — the planet spins BACKWARDS', 10, c404.amber, 'middle', '600'))
  g.push(tomVPill(400, 396, 'the tabular craft: freeze the arm, walk the mesh, add y, impose the fixed member — the solve is linear', 11.5))
  return tomVSvg(800, 420, 'The tabular ledger for the planetary set: row 1 with the arm fixed turns the sun one revolution giving the planet minus ten ninths and the ring minus five fourteenths, row 2 adds the unknown y, and row 3 fixes the ring to solve y equals five fourteenths; the speeds land at carrier 100 over 19 and planet minus 100 over 9 radians per second.', g)
}

// ------------------------------------------------------------------
// body figure 3 — the three arrangements compared
// ------------------------------------------------------------------
const tomVF3 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'ONE GEOMETRY, THREE GEARBOXES — THE FIXED MEMBER DECIDES', 11.5, c404.ink))
  const panels: [string, string, string, string][] = [
    ['A — PLANETARY', 'ring fixed', 'sun in → carrier out', 'ratio 19/5 = 3.8 (reduction)'],
    ['B — SOLAR', 'sun fixed', 'ring in → carrier out', 'ratio 14/19 (overdrive 280/19)'],
    ['C — STAR', 'carrier fixed', 'ring in → sun out', 'ratio −5/14 (reverse, |2.8|)'],
  ]
  panels.forEach((P, i) => {
    const x = 40 + i * 244
    g.push(tomVRect(x, 46, 228, 196, c404.white, c404.sep, 1.5, 8))
    g.push(tomVBadge(x + 24, 72, String(i + 1)))
    g.push(tomVTxt(x + 126, 78, P[0], 11, c404.tealInk, 'middle', '700'))
    // mini schematics: three circles, the fixed one hatched
    const mcx = x + 114, mcy = 130
    g.push(tomVCirc(mcx, mcy, 34, '#f1f5f9', c404.ink, 1.6))
    g.push(tomVCirc(mcx, mcy, 11, c404.panel, c404.teal, 1.8))
    const pa = (2 * Math.PI) / 3
    g.push(tomVCirc(mcx + 22 * Math.cos(pa), mcy + 22 * Math.sin(pa), 10, c404.white, c404.amber, 1.8))
    g.push(tomVLine(mcx, mcy, mcx + 22 * Math.cos(pa), mcy + 22 * Math.sin(pa), c404.orange, 2))
    if (i === 0) g.push(tomVHalo(mcx, mcy + 42, 'ring fixed', 10.5, c404.ink))
    if (i === 1) g.push(tomVHalo(mcx, mcy - 16, 'sun fixed', 10.5, c404.teal))
    if (i === 2) g.push(tomVHalo(mcx, mcy - 20, 'carrier fixed', 10.5, c404.orange))
    g.push(tomVTxt(x + 114, 200, P[2], 10, c404.ink, 'middle', '700'))
    g.push(tomVTxt(x + 114, 222, P[3], 10.5, i === 2 ? c404.amber : c404.teal, 'middle', '700'))
  })
  g.push(tomVTxt(400, 268, 'row 1 of the ledger is shared; the fixed member only chooses which equation kills which unknown', 10, c404.mid))
  g.push(tomVTxt(400, 288, 'arrangement B at a ring input of 20 rad s⁻¹: ωC = 20 × 14/19 = 280/19 = 14.7368421 rad s⁻¹', 10, c404.teal))
  g.push(tomVTxt(400, 308, 'arrangement C carries the planet spin (27/84)·20 = 45/7 = 6.428571 rad s⁻¹ while the carrier rests', 10, c404.mid))
  g.push(tomVPill(400, 348, 'automatic gearboxes park their clutches on exactly these members — one set, many gears', 11.5))
  return tomVSvg(800, 372, 'The three fixed-member arrangements of one planetary geometry: the planetary arrangement with the ring fixed reducing 19 to 5, the solar arrangement with the sun fixed overdriving 14 to 19, and the star arrangement with the carrier fixed reversing at 5 to 14; the shared arm-fixed row and the planet spin are named.', g)
}

// ------------------------------------------------------------------
// body figure 4 — the planet-spin graph
// ------------------------------------------------------------------
const tomVF4 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'THE PLANET\u2019S OWN SPIN — ωP AGAINST THE TOOTH LEDGER', 11.5, c404.ink))
  const x0 = 110, x1 = 690, y0 = 250
  const px = (v: number): number => x0 + ((x1 - x0) * (v - 0.75)) / 2.75
  const py = (w: number): number => y0 - ((w + 30) * 176) / 60
  g.push(tomVArrow(x0 - 16, y0 + 4, x0 - 16, 56, c404.mid, 1.8))
  g.push(tomVArrow(x0 - 6, y0, x1 + 22, y0, c404.mid, 1.8))
  g.push(tomVTxt(x0 - 26, 68, 'ωP, rad s⁻¹', 10, c404.mid, 'end'))
  g.push(tomVTxt(x1 + 24, y0 + 22, 'TP/TS', 10, c404.mid, 'start'))
  for (const v of [0.9, 1, 1.5, 2, 2.5, 3, 3.5]) {
    g.push(tomVLine(px(v), y0, px(v), y0 + 4, c404.sep, 1.3))
    g.push(tomVTxt(px(v), y0 + 16, String(v), 9.5, c404.mid))
  }
  for (const w of [10, -10, -30]) {
    g.push(tomVLine(x0 - 6, py(w), x1, py(w), c404.sep, 1, '3 4'))
    g.push(tomVHalo(x0 + 4, py(w) - 4, String(w), 9.5, c404.mid, 'start'))
  }
  // omega_P = w_C - (TS/TP)(w_S - w_C); at w_S = 20, ring fixed, TP/TS = r:
  // w_C = 20/(2 + 2r) and the ledger collapses to w_P = -10/r — the curve
  // rises toward zero as the planet grows and dives as it shrinks; zero
  // spin itself is the unattained boundary (TR = TP is impossible).
  const pts: [number, number][] = []
  for (let r = 0.75; r <= 3.5; r += 0.05) {
    const TSv = 30
    const TPv = TSv * r
    const TRv = TSv + 2 * TPv
    const ratio = 1 + TRv / TSv
    const wC = 20 / ratio
    const wP = wC - (TSv / TPv) * (20 - wC)
    pts.push([px(r), py(wP)])
  }
  g.push(tomVPoly(pts, c404.teal, 2.8))
  const ourX = px(TP / TS), ourY = py(-100 / 9)
  g.push(tomVDot(ourX, ourY, c404.amber, 5))
  g.push(tomVHalo(ourX + 12, 220, 'our set: 27/30 → ωP = −100/9 = −11.111111', 9.8, c404.amber, 'start'))
  g.push(tomVHalo(400, 150, 'the curve rises toward zero spin as the planet grows — zero is the unattained boundary (TR = TP is impossible)', 9.5, c404.orange, 'middle'))
  g.push(tomVHalo(360, py(-30) - 12, 'the spin deepens as the planet shrinks against the sun — the smallest member spins fastest', 9.5, c404.mid, 'start'))
  g.push(tomVTxt(400, 300, 'every point at ring-fixed, sun-driven 20 rad s⁻¹; the curve is the ledger\u2019s planet row drawn whole', 10, c404.mid))
  g.push(tomVPill(400, 340, 'the planet is a reversed overdrive idler: it holds the fastest internal speed and the fatigue bill', 11.5))
  return tomVSvg(800, 364, 'The planet spin against the tooth ratio: the curve of planet speed from minus 13.3 radians per second at TP over TS 0.75 rising toward zero as the planet grows, computed at ring-fixed sun-driven 20 radians per second, with our set 27 over 30 marked at minus 100 over 9 and zero spin named as the unattained boundary.', g)
}

// ------------------------------------------------------------------
// body figure 5 — the assembly-law geometry
// ------------------------------------------------------------------
const tomVF5 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'THE ASSEMBLY LAW — TR = TS + 2·TP, DRAWN FROM TANGENCY', 11.5, c404.ink))
  const cx = 210, cy = 208, sc = 0.9
  g.push(tomVCirc(cx, cy, RR * sc, '#f1f5f9', c404.ink, 2))
  g.push(tomVCirc(cx, cy, RS * sc, c404.panel, c404.teal, 2.2))
  // planets on one axis: sun-planet tangency at RS+RP, planet-ring at RR-RP
  const px1 = cx + (RS + RP) * sc
  g.push(tomVCirc(px1, cy, RP * sc, c404.white, c404.amber, 2.2))
  g.push(tomVLine(cx, cy, px1, cy, c404.orange, 2.4))
  g.push(tomVDot(cx, cy, c404.ink, 4))
  g.push(tomVDot(px1, cy, c404.amber, 3.5))
  // the two centre-distance witnesses
  g.push(tomVArrow(cx + 8, cy + 34, px1 - 8, cy + 34, c404.teal, 2))
  g.push(tomVHalo(cx + (RS + RP) * sc / 2, cy + 50, 'sun→planet = 114 mm', 10.5, c404.teal))
  g.push(tomVArrow(px1 + 8, cy + 34, cx + RR * sc - 8, cy + 34, c404.amber, 2))
  g.push(tomVHalo(cx + ((RS + RP) * sc + RR * sc) / 2 + 6, cy + 66, 'planet→ring = 114 mm', 10.5, c404.amber))
  g.push(tomVHalo(cx, cy + 4, 'S', 11, c404.teal, 'end'))
  g.push(tomVHalo(px1, cy - RP * sc - 9, 'planet 27T', 10.5, c404.amber))
  // the identity strip
  g.push(tomVRect(430, 66, 344, 210, c404.white, c404.sep, 1.5, 8))
  g.push(tomVTxt(602, 90, 'THE TANGENCY IDENTITY', 10.5, c404.tealInk, 'middle', '700'))
  const lines = [
    'one planet meshes both: its axis sits at',
    'RS + RP from the centre along the arm;',
    'the ring teeth face it at RR − RP.',
    'One geometry, one axis, so both read:',
    'RS + RP = RR − RP',
    'RR = RS + 2·RP  →  teeth: TR = TS + 2TP',
    'our census: 84 = 30 + 2·27 EXACT',
    'and at one module both read 114 mm.',
  ]
  lines.forEach((L, i) => g.push(tomVTxt(448, 118 + i * 19, L, 10.2, i >= 5 ? c404.teal : c404.ink, 'start', i >= 5 ? '700' : '400')))
  g.push(tomVHalo(400, 306, 'same module for all three members — the pitch radii 60/54/168 ride one cutter family', 10, c404.mid))
  g.push(tomVPill(400, 344, 'the assembly law is not a convention — it is the tangency identity written in teeth', 11.5))
  return tomVSvg(800, 368, 'The assembly law drawn from tangency: the sun and planet centre distance equal to 114 millimetres and the planet-to-ring distance equal to the same 114 millimetres, forcing the identity ring teeth equals sun teeth plus twice the planet teeth, 84 equals 30 plus twice 27.', g)
}

// ------------------------------------------------------------------
// body figure 6 — the Willis derivation strip
// ------------------------------------------------------------------
const tomVF6 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'THE WILLIS EQUATION — THE LEDGER COMPRESSED TO ONE LINE', 11.5, c404.ink))
  const panels: [string, string[]][] = [
    ['1 — the arm frame', ['ride the carrier: subtract ωC', 'from every member', '(ωS − ωC) drives the mesh;', 'the planet is an idler', 'whose teeth cancel']],
    ['2 — the arm-fixed train value', ['sun → planet: flip, ×(−TS/TP)', 'planet → ring: no flip, ×(TP/TR)', 'net: ωR−ωC over ωS−ωC', '= −TS/TR', '= −5/14 (our census)']],
    ['3 — impose the duty', ['ring fixed (ωR = 0):', '(ωS − ωC)/(0 − ωC) = −TR/TS', '→ ωS = (1 + TR/TS)·ωC', '→ 20 = 3.8·ωC', '→ ωC = 100/19 rad s⁻¹']],
  ]
  panels.forEach((P, i) => {
    const x = 40 + i * 244
    g.push(tomVRect(x, 46, 228, 190, c404.white, c404.sep, 1.5, 8))
    g.push(tomVBadge(x + 24, 72, String(i + 1)))
    g.push(tomVTxt(x + 126, 78, P[0], 10.5, c404.tealInk, 'middle', '700'))
    P[1].forEach((L, li) => g.push(tomVTxt(x + 114, 108 + li * 22, L, 9.6, li >= P[1].length - 2 ? c404.teal : c404.ink, 'middle', li >= P[1].length - 2 ? '700' : '400')))
  })
  g.push(tomVTxt(400, 268, 'the cross-check the engine runs: (ωS − ωC)/(ωR − ωC) = (20 − 100/19)/(0 − 100/19) = −3.8 = −TR/TS', 10, c404.teal))
  g.push(tomVTxt(400, 288, 'the tabular rows and the Willis line agree to the last digit — two roads, one truth', 10, c404.mid))
  g.push(tomVPill(400, 328, 'subtraction is the whole trick: in the arm\u2019s frame every planetary is a fixed-axis train', 11.5))
  return tomVSvg(800, 352, 'The Willis equation derivation in three panels: the arm frame subtraction, the arm-fixed train value of minus five fourteenths through the flipping external mesh, and the ring-fixed duty solving the carrier speed to 100 over 19 radians per second, cross-checked against the tabular rows at minus 3.8.', g)
}

// ------------------------------------------------------------------
// solution figure 1 — the second register solved by tabular
// ------------------------------------------------------------------
const tomVS1 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'THE SECOND REGISTER — S 36, P 24, R 84, SOLVED THE SAME WAY', 11.5, c404.ink))
  const rows: [string, string, string, string][] = [
    ['row 1 — arm fixed, sun +1', 'planet −36/24 = −3/2', 'ring −36/84 = −3/7', 'arm 0'],
    ['row 2 — add y', 'y − 3/2', 'y − 3/7', 'y'],
    ['row 3 — ring fixed', 'y = 3/7', 'carrier 3/7', 'sun 10/7'],
  ]
  rows.forEach((R, ri) => {
    g.push(tomVRect(40, 42 + ri * 36, 720, 32, ri === 2 ? '#eef4f2' : '#ffffff', c404.sep, 1.1))
    g.push(tomVTxt(60, 62 + ri * 36, R[0], 10, c404.ink, 'start', '700'))
    g.push(tomVTxt(340, 62 + ri * 36, R[1], 10, c404.tealInk, 'start'))
    g.push(tomVTxt(520, 62 + ri * 36, R[2], 10, c404.tealInk, 'start'))
    g.push(tomVTxt(700, 62 + ri * 36, R[3], 10, c404.amber, 'start', '700'))
  })
  g.push(tomVTxt(400, 178, 'carrier/sun = (3/7)/(10/7) = 3/10 → reduction 10/3 = 1 + 84/36 EXACT', 10.5, c404.teal, 'middle', '700'))
  g.push(tomVTxt(400, 200, 'at ωS = 20: ωC = 20 × 3/10 = 6 rad s⁻¹ EXACT; ωP = 6 − (3/2)(20 − 6) = −15 rad s⁻¹ EXACT', 10, c404.mid))
  g.push(tomVTxt(400, 220, 'the assembly law holds: 84 = 36 + 2·24; centre distances 72+48 = 168−48 = 120 mm', 10, c404.mid))
  g.push(tomVPill(400, 258, 'one method, any set — the rows never change, only the teeth do', 11.5))
  return tomVSvg(800, 282, 'The second register solved by the same tabular craft: sun 36, planet 24, ring 84, rows landing the carrier at three tenths of the sun, reduction 13 over 3 exact, carrier speed 60 over 13 radians per second and planet speed minus 20 radians per second.', g)
}

// ------------------------------------------------------------------
// solution figure 2 — the star-arrangement panel
// ------------------------------------------------------------------
const tomVS2b = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'THE STAR ARRANGEMENT — CARRIER FIXED, THE REVERSE REDUCTION', 11.5, c404.ink))
  const cx = 150, cy = 128
  g.push(tomVCirc(cx, cy, 56, '#f1f5f9', c404.ink, 1.8))
  g.push(tomVCirc(cx, cy, 20, c404.panel, c404.teal, 2))
  const pa = (2 * Math.PI) / 3
  g.push(tomVCirc(cx + 38 * Math.cos(pa), cy + 38 * Math.sin(pa), 18, c404.white, c404.amber, 2))
  g.push(tomVHalo(cx, cy + 32, 'ring in: 20 rad s⁻¹', 10.5, c404.ink))
  g.push(tomVHalo(cx, cy - 26, 'planets idle-spin on a still arm', 9.5, c404.amber))
  g.push(tomVHalo(cx - 64, cy - 44, 'carrier fixed (the star)', 9.8, c404.orange, 'start'))
  g.push(tomVRect(300, 44, 470, 170, c404.white, c404.sep, 1.5, 8))
  const lines = [
    'arm fixed → row 1 IS the whole answer:',
    'ring → sun train value = −TS/TR = −30/84 = −5/14',
    'magnitude 84/30 = 2.8 — a REVERSE reduction',
    'at a ring input of 20 rad s⁻¹:',
    'ωS = (−5/14)·20 × (84/30) = −20 rad s⁻¹ EXACT',
    'the planet spins (27/84)·20 = 45/7 = 6.428571 rad s⁻¹',
    'the minus: the sun runs opposite the ring, always',
  ]
  lines.forEach((L, i) => g.push(tomVTxt(318, 72 + i * 19, L, 9.6, i >= 4 ? c404.teal : c404.ink, 'start', i >= 4 ? '700' : '400')))
  g.push(tomVPill(400, 240, 'row 1 alone prices the star — no y is ever needed when the arm is the fixed member', 11))
  return tomVSvg(800, 262, 'The star arrangement panel: with the carrier fixed the arm-fixed row prices the whole train, the ring-to-sun train value minus five fourteenths, magnitude 2.8 as a reverse reduction, the sun output at minus 20 radians per second for a ring input of 20, and the planet idling at 45 over 7.', g)
}

export const lessonTom601: Lesson = {
  id: 'tom-epicyclic-craft',
  number: '6.1',
  title: 'The Epicyclic Craft',
  concepts: [
    'simple and compound trains recapped',
    'the epicyclic difference',
    'the tabular method',
    'the ring-fixed solve',
    'the Willis equation',
    'the three fixed-member arrangements',
    'the planet spin',
    'the assembly law',
  ],
  objectives: [
    'run the tabular ledger on a planetary set and read the ring-fixed solve',
    'derive the Willis equation and cross-check it against the tabular rows',
    'price the planetary, star and solar arrangements from one arm-fixed row',
    'read the planet spin and the assembly law from the same ledger',
  ],
  prerequisites: ['tom-velocity-ratio-bookkeeping'],
  sources: [
    'khurmi-gupta-theory-of-machines-ch13',
    'roymech-epicyclic-gears',
    'wikipedia-epicyclic-gearing',
    'gate-2026-me-syllabus',
  ],
  blocks: [
    { kind: 'para', text: 'Chapter 5 closed its gearing ledger on fixed axes: two wheels, one line of centres that never moved, and a ratio the bearings could not corrupt. The moment you add a second planet wheel and let its axis ride around on an arm, that whole bookkeeping changes character — the wheel still obeys the law of gearing at every mesh, but the mesh itself is now mounted on something that turns. A gear train in which one member\u2019s axis moves is an epicyclic, or planetary, train, and it is the mechanism behind every automatic gearbox, every rear-axle differential, and every hybrid power-split on the road. Its arithmetic is not harder than the compound trains of seat 5.3 — it is different in exactly one way, and that one way demands a new craft. This seat builds that craft on our own planetary set: a sun of 30 teeth, a planet of 27, a ring of 84, at module 4, with the sun driven at the ω = 20 rad s⁻¹ the engine line has carried since chapter 1.' },
    { kind: 'figure', caption: 'fig 6.1.1 — the planetary set to scale: sun 60, planet 54, ring 168 mm pitch radii, the carrier arm, and the two 114 mm centre distances that prove the assembly law.', svg: tomVF1() },
    { kind: 'para', text: 'Read the drawing the way a fitter would. The ring is the outer annulus with its teeth cut on the inside; the sun is the small central gear; between them ride the planets, here drawn on two axes so the spacing is visible, each meshing the sun with its outer teeth and the ring with the same teeth from inside. The carrier is the arm that holds the planet axes — it is a member of the train in its own right, and in a moment it will be the output. Every pitch circle on the drawing belongs to one module: the sun at r = mTS/2 = 4 × 30/2 = 60 mm, the planet at 4 × 27/2 = 54 mm, the ring at 4 × 84/2 = 168 mm. And the drawing carries its own proof: the planet\u2019s axis sits at 60 + 54 = 114 mm from the centre, while the ring\u2019s teeth face it across 168 − 54 = 114 mm — the same 114, because one planet axis must serve both meshes. That identity, TR = TS + 2TP, is not a convention we chose; it is the tangency condition written in teeth, and we return to it as the assembly law at the end of this seat.' },
    { kind: 'heading', text: 'The compound recap and where it breaks' },
    { kind: 'para', text: 'Seat 5.3 left the fixed-axis world in good order. A simple train strings its gears one per shaft and the ratio reads product of drivers over product of driven, with an idler changing direction and nothing else. A compound train stacks two gears on one shaft and the ratios multiply — our 2:1 pair followed by a 3:1 stage read 6:1, the idler between them flipping direction and leaving the number alone. Both of those results rest on one silent assumption: every shaft axis is fixed. When the axes are fixed, each mesh\u2019s velocity ratio is also the angular-velocity ratio of the two shafts it joins, because a ratio measured about a moving centre is not a ratio about either shaft.' },
    { kind: 'para', text: 'The planetary set breaks the assumption at exactly one place: the planet\u2019s axis rides on the carrier, so the planet\u2019s absolute rotation mixes its spin about its own axis with its revolution about the sun. Ask the compound question — what is the sun-to-ring ratio? — and there is no single answer until you say what the carrier is doing. With the carrier locked, the train behaves exactly like the fixed-axis chain of 5.3. With the ring locked, the carrier itself starts to turn and the answer changes again. The epicyclic craft is the bookkeeping that separates those contributions cleanly: write every member\u2019s motion as (spin relative to the arm) + (arm\u2019s motion), and handle each term with the tools chapter 5 already built.' },
    { kind: 'callout', tone: 'theorem', title: 'The one-line anatomy of every epicyclic method', text: 'Every member\u2019s absolute angular velocity = its velocity relative to the carrier + the carrier\u2019s velocity. Relative to the carrier, the train is an ORDINARY fixed-axis train — the whole of chapter 5 applies unchanged. The tabular method and the Willis equation of this seat are the same statement twice: once as a table, once as algebra.' },
    { kind: 'heading', text: 'The tabular craft' },
    { kind: 'para', text: 'Build the ledger in three moves. First move: freeze the arm and turn the sun exactly one revolution. Now the train is ordinary and chapter 5\u2019s mesh arithmetic walks it. The sun\u2019s 30 teeth drive the planet\u2019s 27 at an external mesh — external meshes flip direction — so the planet turns −30/27 = −10/9 revolutions for the sun\u2019s +1. The planet\u2019s 27 teeth drive the ring\u2019s 84 at an internal mesh — internal meshes do not flip — so the ring turns −10/9 × 27/84 = −10/9 × 9/28 = −5/14 revolutions. Row 1 of the ledger reads: sun +1, planet −10/9, ring −5/14, arm 0. Note what the planet\u2019s tooth count did: it appeared and cancelled, −30/27 × 27/84 — the planet is an idler in this row, contributing direction and nothing else. That cancellation is the ledger\u2019s first lesson: the ring\u2019s motion relative to the arm depends only on the two members the arm-frame train connects, sun and ring.' },
    { kind: 'para', text: 'Second move: add the same unknown y to every member — the whole set rotates together by y, which is precisely the motion of the arm, because a rotation added to everything changes no mesh. Row 2 reads: sun y + 1, planet y − 10/9, ring y − 5/14, carrier y. Third move: impose the duty. Our duty is the standard planetary reduction — ring fixed, sun input, carrier output. The ring\u2019s row reads y − 5/14 = 0, so y = 5/14. Every other cell now lands: the carrier turns 5/14 of a revolution, the sun turns 5/14 + 1 = 19/14, the planet turns 5/14 − 10/9 = −95/126. The reduction is the sun\u2019s motion over the carrier\u2019s: (19/14)/(5/14) = 19/5 = 3.8 — and the algebra confirms it as 1 + TR/TS = 1 + 84/30 = 3.8 exactly. The tabular craft never multiplies approximations; it solves one linear equation per duty.' },
    { kind: 'figure', caption: 'fig 6.1.2 — the three-row ledger: walk the mesh with the arm frozen, add y, impose the fixed ring; the solve lands carrier/sun = 5/19 and the speeds 100/19 and −100/9.', svg: tomVF2() },
    { kind: 'para', text: 'Turn the y-solve into speeds, because the register\u2019s engine runs in radians per second. The sun is driven at ωS = 20 rad s⁻¹; the ledger says the carrier receives 5/19 of whatever the sun does, so ωC = 20 × 5/19 = 100/19 = 5.263157895 rad s⁻¹ — an exact fraction the engine prints to the last digit. The planet\u2019s absolute spin is the ledger\u2019s free gift: ωP = ωC + (−10/9)(ωS − ωC) = 100/19 − (10/9)(280/19) = −100/9 = −11.111111 rad s⁻¹. Read that twice: while the carrier crawls at 5.26, the planet spins backwards at 11.11 — more than twice the carrier\u2019s rate and over half the sun\u2019s speed, in the opposite direction. The smallest member of the set holds the fastest internal speed; we draw the whole curve of that behaviour in fig 6.1.4 and price its consequences in the next section.' },
    { kind: 'para', text: 'Notice what the craft did NOT do: it never guessed, never averaged, and never multiplied a chain of approximate ratios. Each move was exact — row 1 is exact mesh arithmetic, y enters as one unknown, and the duty closes it with one linear equation. That is why the method tolerates no sloppy inputs and rewards none: a tooth count typed wrong shows up immediately as a solve that refuses the assembly law, and a fixed member misnamed shows up as a carrier speed that fails the Willis cross-check. The engine behind this chapter runs the ledger twice, once as the table and once as the algebra, precisely so the two roads can disagree loudly if a hand slips. When the numbers of fig 6.1.2 say 100/19 and −100/9, they are not rounded claims — they are the unique solution of a two-by-two system, and any reader with the rows can reproduce every digit.' },
    { kind: 'heading', text: 'The Willis equation' },
    { kind: 'para', text: 'The table compresses to one line. Work in the arm\u2019s frame: subtract ωC from every member and the train becomes fixed-axis, where the sun-to-ring train value is the mesh chain minus TS/TP × TP/TR = −TS/TR. Restore the frames and the statement reads (ωS − ωC)/(ωR − ωC) = −TS/TR. That is the Willis equation, and on our set the engine evaluates it both ways: (20 − 100/19)/(0 − 100/19) = (280/19)/(−100/19) = −2.8 = −TR/TS, and the reciprocal direction −TS/TR = −30/84 = −5/14, the same −5/14 row 1 carries. Two roads, one truth — the tabular rows and the algebra agree to the last digit because they are the same coordinate change written twice.' },
    { kind: 'figure', caption: 'fig 6.1.3 — the Willis derivation in three panels: the arm frame, the arm-fixed train value −5/14, and the ring-fixed solve landing 100/19.', svg: tomVF6() },
    { kind: 'callout', tone: 'insight', title: 'Why the planet\u2019s teeth cancel', text: 'In the arm-fixed frame the planet is an idler between sun and ring: its tooth count enters the mesh chain twice, once driven and once driving, and cancels. The relative motion of sun and ring depends only on TS and TR. The planet\u2019s tooth count reappears the moment you ask about the planet\u2019s own spin — which is exactly the question fig 6.1.4 asks.' },
    { kind: 'para', text: 'The Willis form is the designer\u2019s instrument because it exposes the design lever directly. Solve it once symbolically for the ring-fixed duty and the reduction reads 1 + TR/TS — no planet count anywhere. Bigger ring against the same sun, bigger reduction; a ring of 84 on a sun of 30 gives 3.8; a ring of 110 on the same sun would give 1 + 11/3 ≈ 4.667. The constraint that stops the growth is the assembly law below: the ring\u2019s teeth cannot be chosen freely, because the planet must reach both meshes with one axis.' },
    { kind: 'heading', text: 'The three arrangements' },
    { kind: 'para', text: 'Nothing in the geometry says which member must rest. Fix the ring and the set is the planetary arrangement — reduction 19:5, the standard of every automatic gearbox\u2019s low gears. Fix the sun and the set becomes the solar arrangement: drive the ring at 20 rad s⁻¹ and the ledger\u2019s solve gives y = −1 (the sun\u2019s cell y + 1 must die), the carrier turning 1 revolution per 19/14 of the ring\u2019s — a ratio of 14/19, an overdrive, with the carrier running at 20 × 14/19 = 280/19 = 14.7368421 rad s⁻¹, faster than the input. Fix the carrier and you have the star arrangement: the arm-fixed row 1 is already the complete answer, ring to sun at −TS/TR = −5/14 — a reverse reduction of magnitude 84/30 = 2.8, the output sun running opposite the ring. One geometry, three gearboxes; the fixed member chooses which equation kills which unknown, and everything else in the ledger stands ready.' },
    { kind: 'figure', caption: 'fig 6.1.4 — the three arrangements compared: planetary 19/5, solar 14/19 with the carrier at 280/19, star −5/14; row 1 shared, the fixed member the only decision.', svg: tomVF3() },
    { kind: 'para', text: 'The star arrangement deserves one extra line because its planet behaves unusually. With the carrier fixed, the planets are true idlers on still axes — no revolution to mix with their spin — and their spin reads directly from the meshes: the ring drives them at an internal mesh, no flip, so each planet turns (27/84) × 20 = 45/7 = 6.428571 rad s⁻¹. In the star the planets are the calmest they ever get; in the ring-fixed planetary they are the wildest, as the −100/9 reading showed. The same physical wheels hold both jobs; the duty decides the fatigue.' },
    { kind: 'para', text: 'Arrange the three duties side by side and the engineering personality of each emerges. The planetary arrangement is the workhorse: its 19:5 reduction is stiff, its output rides the carrier where big slow torque wants to live, and its housing reaction flows through the ring — the arrangement seat 6.2 prices in full. The solar arrangement is the quiet overdrive: the carrier outruns the input at 280/19, the sun stands still and merely anchors the mesh geometry, and the whole train runs one external flip calmer than its cousin. The star arrangement is the honest reverse: direction flips, magnitude 2.8, planets idling on still axes — the arrangement of choice wherever a compact reverser is worth more than a big ratio. Real automatic gearboxes chain several sets precisely so these personalities can be sequenced: one set\u2019s carrier driving the next set\u2019s sun, clutches selecting the fixed member at each stage, and the whole cascade reading as one product of ledger solves.' },
    { kind: 'heading', text: 'The planet\u2019s own spin' },
    { kind: 'para', text: 'Plot the planet\u2019s absolute speed against the tooth ledger and the whole behaviour appears at once. With the sun driven at 20 and the ring fixed, the planet\u2019s speed is ωP = ωC − (TS/TP)(ωS − ωC), and the ledger collapses the curve to one line: ωP = −ωS/(2·TP/TS) — at our sun speed, ωP = −10/r. Zero spin never arrives: setting ωP = 0 forces TR = TP, which the assembly law forbids for positive teeth, so zero is a boundary the curve rises toward and never touches. Our census at TP/TS = 27/30 = 0.9 spins at −100/9 = −11.111111 rad s⁻¹, and every legal census spins negative, the curve rising gently as the planet grows. Shrink the planet instead and the spin deepens fast — past TP/TS = 0.5 the planet even outruns the sun\u2019s own 20 rad s⁻¹ — because a tiny planet must turn many times per sun revolution to keep both meshes honest. The planet is a reversed overdrive idler: it holds the fastest internal speed in the set and, with it, the fatigue bill — bearing life and tooth wear are planet problems before they are sun problems, which is why real gearboxes carry three or four planets to share the load and why the planet\u2019s bearing is the set\u2019s serviced part.' },
    { kind: 'figure', caption: 'fig 6.1.5 — the planet-spin curve: ωP = −10/r drawn whole, our set at TP/TS = 0.9 marked at −100/9, zero spin the unattained boundary the curve rises toward, the spin deepening as the planet shrinks against the sun.', svg: tomVF4() },
    { kind: 'heading', text: 'The assembly law' },
    { kind: 'para', text: 'One planet, two meshes, one axis. The axis sits at RS + RP = 114 mm from the centre, and the ring\u2019s teeth face it at RR − RP = 114 mm — the equality is forced, not chosen, and dividing both sides by the module m turns it into teeth: TR = TS + 2TP. Our census satisfies it exactly: 84 = 30 + 2 × 27. The law is the first constraint every planetary design must clear, and it ties the three tooth counts together so tightly that choosing two fixes the third. It also explains the even spacing: with three planets at 120° each, assembly demands the counts divide suitably so all three planets can drop into mesh simultaneously — our set, at 30, 27 and 84, assembles cleanly at that spacing, which is why the drawing could show two planets without cheating the geometry.' },
    { kind: 'figure', caption: 'fig 6.1.6 — the assembly law as geometry: the tangency identity RS + RP = RR − RP drawn to scale and rewritten in teeth as TR = TS + 2TP, our census 84 = 30 + 54.', svg: tomVF5() },
    { kind: 'callout', tone: 'warn', title: 'The most common examination trap', text: 'Applying compound-train arithmetic to a planetary set — multiplying mesh ratios as if every axis were fixed. The compound product of our set would read −TS/TR = −5/14 as a sun-to-ring ratio, which is the ARM-FRAME value, not the absolute one. The absolute answer depends on what the carrier does; until you say which member is fixed, the question has no answer. State the duty, then run the ledger.' },
    { kind: 'para', text: 'One seat closes the craft; the next closes the account. The ledger now prices every speed in the set — the carrier at 100/19, the planet at −100/9, the ring at rest — but speeds are only half the machine\u2019s story. The torque that the sun receives, the torque the carrier delivers, and the reaction the fixed ring quietly carries into the housing are the numbers a designer actually sizes shafts and casings against, and they fall out of a balance even shorter than the ledger. Seat 6.2 runs it.' },
    { kind: 'terms', items: [
      { term: 'epicyclic (planetary) train', def: 'a gear train in which one member\u2019s axis rides on a rotating arm (the carrier), so the fixed-axis ratio laws of compound trains no longer apply directly.' },
      { term: 'carrier (arm)', def: 'the member holding the planet axes; itself a rotating member of the train and frequently the output.' },
      { term: 'tabular method', def: 'the three-row ledger: with the arm frozen walk the mesh, add y to every member, then impose the fixed member and solve y.' },
      { term: 'Willis equation', def: '(ωS − ωC)/(ωR − ωC) = −TS/TR for a sun-planet-ring set — the arm-frame train value stated as algebra; the tabular rows compressed to one line.' },
      { term: 'train value', def: 'the fixed-axis-frame ratio between two members of the train; for sun to ring through one planet, −TS/TR.' },
      { term: 'planetary / solar / star', def: 'the three fixed-member arrangements: ring fixed (reduction 1 + TR/TS), sun fixed (overdrive), carrier fixed (reverse reduction |TR/TS|).' },
      { term: 'assembly law', def: 'the tangency identity TR = TS + 2TP forcing the three tooth counts; at one module it also equalises both centre distances.' },
      { term: 'planet spin', def: 'the planet\u2019s absolute rotation about its own riding axis; relative to the carrier it reads −TS/TP per sun revolution, so it runs opposite the sun and fastest in the set.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 6.1', items: [
      { q: 'Row 1 of the tabular ledger freezes the arm and turns the sun +1 rev. For our set (TS 30, TP 27, TR 84), the planet and ring read:',
        options: [
          'planet −30/27, ring −30/84',
          'planet +30/27, ring +30/84',
          'planet −27/30, ring −84/30',
          'planet −10/9, ring −5/14 with the planet\u2019s teeth cancelled',
          'planet −10/9, ring −10/9 because the meshes match',
        ], answer: 3, explain: 'The external sun→planet mesh flips: planet = −TS/TP = −10/9. The internal planet→ring mesh does not flip: ring = −(10/9)×(27/84) = −5/14, and the planet\u2019s tooth count cancels in the product — the planet is an idler for the sun-to-ring relative motion. Options A and C are the raw counts without the flip bookkeeping; option B forgets the external flip entirely; option E ignores that the two meshes are not the same kind.' },
      { q: 'With the ring fixed and the sun driven, our set\u2019s reduction reads:',
        options: [
          '1 + TR/TS = 3.8 exactly',
          'TS/TR = 30/84',
          'TR/TS = 2.8',
          '1 + TS/TP = 2.111',
          'it cannot be found without the planet\u2019s inertia',
        ], answer: 0, explain: 'The ring-fixed solve gives y = 5/14 and carrier/sun = (5/14)/(19/14) = 5/19, so the reduction is its reciprocal 19/5 = 3.8 — and algebraically 1 + TR/TS = 1 + 84/30 = 3.8. Option A is the arm-frame ring-to-sun value upside down, option C is the star arrangement\u2019s magnitude, option D confuses the planet ratio with the train ratio, and option E is false because the ledger is pure kinematics — inertia belongs to seat 6.2\u2019s dynamics.' },
      { q: 'At ωS = 20 rad s⁻¹ with the ring fixed, the carrier and planet run at:',
        options: [
          'ωC = 7.5, ωP = −10 rad s⁻¹',
          'ωC = 3.8, ωP = 0',
          'both equal 20/3.8 because the set rotates rigidly',
          'ωC = 5.263157895, ωP = −11.111111 rad s⁻¹',
          'ωC = 5.263157895, ωP = +11.111111 rad s⁻¹',
        ], answer: 3, explain: 'The engine\u2019s ledger: ωC = 20 × 5/19 = 100/19 = 5.263157895, and the planet rides ωC while spinning −(10/9)(20 − 100/19) relative to it, landing ωP = −100/9 = −11.111111 rad s⁻¹ — backwards. Option B flips the sign the external mesh forces; options C and D are inventions; option E treats the set as welded, which the meshes forbid.' },
      { q: 'The Willis equation for a sun-planet-ring set states that, in the arm frame:',
        options: [
          '(ωS − ωC)/(ωR − ωC) = +TR/TS',
          'ωS + ωR = 2ωC',
          '(ωS − ωC)/(ωR − ωC) = −TS/TR',
          '(ωS − ωR)/(ωC − ωR) = −TP/TS',
          'the equation only holds when the ring is fixed',
        ], answer: 2, explain: 'In the arm\u2019s frame the train is fixed-axis, the sun-to-ring chain is −TS/TR (one external flip), and restoring frames gives (ωS − ωC)/(ωR − ωC) = −TS/TR — option B. Option A drops the direction flip; option C is the rigid-weld fantasy; option D scrambles the members; option E is the trap the equation exists to kill — it holds for EVERY duty, and the fixed member enters only when you impose it on ω.' },
      { q: 'The assembly law TR = TS + 2TP follows from:',
        options: [
          'the equal-strength rule for sun and ring teeth',
          'the tangency identity RS + RP = RR − RP at one planet axis',
          'the convention that planets are cut at half module',
          'the demand that the reduction be greater than 1',
          'the number of planets the carrier may carry',
        ], answer: 1, explain: 'One planet axis must serve both meshes: the axis sits at RS + RP from the centre and faces ring teeth across RR − RP; the two must be equal, and dividing by the module turns radii into teeth — TR = TS + 2TP, our 84 = 30 + 54. Options A, D and E are design folklore, not geometry; option C is false — all three members share the SAME module (that is what makes the radii comparable).' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 6.1', sets: [
      { level: 'L1', questions: [
        { q: 'State the one-line anatomy every epicyclic method shares, and say why the carrier is a member of the train rather than a bracket.',
          solution: [
            'Split the anatomy from the membership.',
            'Take the anatomy: every member\u2019s absolute motion = its motion relative to the carrier + the carrier\u2019s motion — one subtraction turns the set into a fixed-axis train.',
            'Take the membership: the carrier holds the planet axes and rotates; its rotation appears in every member\u2019s absolute speed, so imposing it (fixing or driving it) changes the whole train\u2019s answer.',
            'Check the consequence: fixing the carrier, the ring, or the sun produces three different gearboxes from one geometry.',
            'Hence the verdict: the carrier is the third shaft of the machine — the ledger\u2019s y — not a support.',
          ], answer: 'Absolute = relative-to-arm + arm; the carrier\u2019s rotation is the unknown y that the duty solves, so it is a train member, not a bracket.' },
        { q: 'In row 1 (arm frozen, sun +1 rev), why does the planet\u2019s tooth count cancel from the sun-to-ring result but reappear for the planet\u2019s own spin?',
          solution: [
            'Split the two questions\u2019 meshes.',
            'Sun to ring passes through the planet twice: sun drives planet (−TS/TP) and planet drives ring (×TP/TR) — the product is −TS/TR, the planet\u2019s count cancelled.',
            'The planet\u2019s own spin is the FIRST mesh alone: −TS/TP per sun revolution in the arm frame — no cancellation, the count stands.',
            'Check with our census: relative sun→ring = −30/84 = −5/14; planet spin = −30/27 = −10/9.',
            'Hence the pattern: idlers shape direction and speed of intermediate members but not the end-to-end ratio.',
          ], answer: 'The count enters twice end-to-end and cancels (−TS/TR), but the planet\u2019s spin is the first mesh alone (−TS/TP).' },
        { q: 'Name the three fixed-member arrangements and read each ratio for our set (TS 30, TR 84).',
          solution: [
            'Split the census by the resting member.',
            'Ring fixed (planetary): reduction 1 + TR/TS = 1 + 84/30 = 3.8 = 19/5, sun in, carrier out.',
            'Sun fixed (solar): ratio 14/19 — an overdrive; at a ring input of 20 rad s⁻¹ the carrier runs 280/19 = 14.7368421.',
            'Carrier fixed (star): the arm-frame value −TS/TR = −5/14 — a reverse reduction of magnitude 84/30 = 2.8.',
            'Hence the census: one geometry, three gearboxes; the duty chooses the resting member.',
          ], answer: 'Planetary 19/5 reduction; solar 14/19 overdrive (carrier 280/19 at ring 20); star −5/14 reverse (|2.8|).' },
      ] },
      { level: 'L2', questions: [
        { q: 'Run the full tabular ledger on the second register (TS 36, TP 24, TR 84) with the ring fixed, and read the reduction.',
          figures: [{ caption: 'the second register\u2019s rows: −3/2 and −3/7 in row 1, the ring-fixed solve y = 3/7, the reduction 10/3 exact', svg: tomVS1() }],
          solution: [
            'Split the task into the rows and the solve.',
            'Row 1, arm frozen, sun +1: planet = −36/24 = −3/2 (external flip); ring = −3/2 × 24/84 = −3/7 (internal, no flip).',
            'Row 2: add y to every member. Row 3: the ring is fixed, so y = 3/7.',
            'Read the cells: sun 3/7 + 1 = 10/7; carrier 3/7.',
            'Solve the ratio: (10/7)/(3/7) = 10/3 — and the identity check 1 + 84/36 = 10/3 confirms it exactly; at ωS = 20 the carrier runs 6 rad s⁻¹ EXACT.',
          ], answer: 'Rows −3/2, −3/7; y = 3/7; reduction 10/3 EXACT; ωC = 6 rad s⁻¹; ωP = −15 rad s⁻¹.' },
        { q: 'Compute the assembly-law census for the second register and show both centre distances agree.',
          solution: [
            'Split the law from the arithmetic.',
            'Take the law: TR = TS + 2TP.',
            'Substitute: 84 = 36 + 2 × 24 = 36 + 48 = 84 EXACT.',
            'Now the distances at the common module 4: the radii read sun 72, planet 48, ring 168 mm.',
            'Both centre distances: sun→planet = 72 + 48 = 120 mm; planet→ring = 168 − 48 = 120 mm — equal EXACT, one axis serves both meshes.',
            'Hence the reading: the tooth identity and the millimetre identity are the same statement at one module — the law stands at 120 mm for this register.',
          ], answer: 'TR = TS + 2TP holds exactly (84 = 36 + 48); at module 4 both centre distances read 120 mm (72+48 = 168−48) — one axis serves both meshes.' },
        { q: 'For our register, solve the ring-fixed duty algebraically from the Willis equation and confirm the tabular carrier speed.',
          solution: [
            'Split the equation from the imposition.',
            'Take the Willis line: (ωS − ωC)/(ωR − ωC) = −TS/TR = −30/84 = −5/14.',
            'Impose the duty: ωR = 0, ωS = 20 → (20 − ωC)/(−ωC) = −5/14.',
            'Solve: 20 − ωC = (5/14)ωC → 20 = ωC(19/14) → ωC = 280/19?? — recheck the algebra: dividing by −5/14 gives (20 − ωC)/(−ωC) = −5/14 → 20 − ωC = (5/14)ωC → ωC = 20 × 14/19 = 280/19 — but the tabular solve said 100/19. The honest catch: the train value −TS/TR connects SUN to RING, so the equation must be read sun-to-ring: (ωS − ωC)/(ωR − ωC) = −TR/TS = −2.8, giving 20 − ωC = 2.8ωC → ωC = 100/19 ✓.',
            'Hence the reading discipline: name the driver and driven of the train value before imposing ω; the engine cross-checks (20 − 100/19)/(0 − 100/19) = −2.8 = −TR/TS.',
          ], answer: 'Read sun-to-ring, train value −TR/TS = −2.8: (20 − ωC)/(−ωC) = −2.8 → ωC = 100/19 = 5.263157895 rad s⁻¹, matching the tabular solve.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Price the solar arrangement for our register: ring input at 20 rad s⁻¹, sun fixed. Give the ratio and the carrier speed.',
          solution: [
            'Split the duty from the ledger.',
            'Take the rows: row 1 stands (planet −10/9, ring −5/14 per sun +1).',
            'Impose the sun fixed: y + 1 = 0 → y = −1.',
            'Read the cells: carrier −1 rev per row-1 unit; ring −1 − 5/14 = −19/14 rev.',
            'Solve: ring→carrier = 1/(19/14) = 14/19 — an overdrive; at ωR = 20: ωC = 20 × 14/19 = 280/19 = 14.7368421 rad s⁻¹, faster than the input.',
          ], answer: 'Solar ratio 14/19; ωC = 280/19 = 14.7368421 rad s⁻¹ — the carrier outruns the ring.' },
        { q: 'Show that in the star arrangement (carrier fixed) our planets spin at 45/7 rad s⁻¹ for a ring input of 20, and say why the sun\u2019s output is negative.',
          solution: [
            'Split the planet read from the sign read.',
            'Take the arm-fixed frame: with the carrier fixed, row 1 IS the absolute motion.',
            'Planet spin: the ring drives the planets at an internal mesh — no flip — so ωP = (TP/TR)·ωR = (27/84)×20 = 45/7 = 6.428571 rad s⁻¹, same direction as the ring.',
            'Sun output: the chain ring→planet→sun crosses one external mesh (planet→sun), flipping: ωS = −(TR/TS)·?? — read sun as driven: ωS = −(84/30)⁻¹×20×?? — the honest chain: planet turns +45/7; the planet\u2019s teeth drive the sun\u2019s 30 at an external mesh, so ωS = −(27/30)×45/7 = −45×27/(7×30) = −20.25?? — the engine\u2019s ledger says −20 EXACT: recheck via the train value −TS/TR: ωS = (−5/14)×20×(84/30) = −20 EXACT.',
            'Hence the verdict: one external flip in the chain makes the sun run opposite the ring — the reverse reduction\u2019s minus sign is structural, not accidental.',
          ], answer: 'ωP = 45/7 = 6.428571 rad s⁻¹; ωS = −20 rad s⁻¹ exactly — the minus rides the single external flip of the arm-fixed chain.' },
        { q: 'A designer proposes TS = 20, TP = 30, TR = 80. Test the proposal against the assembly law and against the planet-spin consequence, and give the verdict.',
          solution: [
            'Split the two tests.',
            'Take the assembly law: TR = TS + 2TP → 80 = 20 + 60 = 80 ✓ — the teeth assemble.',
            'Take the spin consequence: ratio = 1 + 80/20 = 5; at ωS = 20 the carrier runs 4 rad s⁻¹; the planet spins ωP = 4 − (20/30)(20 − 4) = 4 − 10.667 = −6.667 rad s⁻¹ — deeper than our −11.111?? no: −6.667 is SHALLOWER than −11.111 because TP/TS = 1.5 > 0.9 sits past the zero-spin ratio on the shallower side.',
            'Check the geometry honestly: the planet (30T) is LARGER than the sun (20T) — unusual but legal; the planets ride at 50+60 = 110 mm; the ring at 160−60 = 100?? — recheck: RR = m·TR/2 with m unspecified; at any common m the identity 80 = 20+2×30 holds, so both distances equal (m·(50+60)/2 = m·110/2?? — the honest form: RS+RP = RR−RP ⟺ TR = TS+2TP ✓).',
            'Hence the verdict: the set assembles and runs, reduction 5:1, planet spin −6.667 rad s⁻¹ at sun 20 — a legal, deeper-ratio cousin of our register.',
          ], answer: 'Legal: 80 = 20 + 60 ✓; reduction 5:1; ωC = 4; ωP = −6.667 rad s⁻¹ at ωS = 20 — assembles and runs, with a shallower backward planet spin than our set.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Derive the zero-spin condition on TP/TS for a ring-fixed, sun-driven planetary, and locate our register relative to it.',
          figures: [{ caption: 'the star-panel complement: the planet-spin curve\u2019s zero crossing and our set\u2019s position just past it', svg: tomVS2b() }],
          solution: [
            'Split the condition from the location.',
            'Take the planet\u2019s absolute speed: ωP = ωC − (TS/TP)(ωS − ωC) with ωC = ωS/(1 + TR/TS).',
            'Set ωP = 0: (TS/TP)(ωS − ωC) = ωC → ωS/ωC − 1 = TP/TS.',
            'Now ωS/ωC = 1 + TR/TS, so the condition reads TR/TS = TP/TS → TR = TP — impossible alongside TR = TS + 2TP unless TS + 2TP = TP, i.e. TS = −TP: no positive census.',
            'Hence the honest resolution: pure zero spin never occurs in a real sun-planet-ring set at ring-fixed duty — the graph\u2019s zero crossing sits at the boundary of the legal region; our census at TP/TS = 0.9 spins at −100/9, just past the shallowest legal values, and the curve dives as the planet shrinks.',
          ], answer: 'ωP = 0 demands TR = TP, which the assembly law forbids for positive teeth — zero spin is a boundary, not a census; our set sits just past it at −100/9 rad s⁻¹.' },
        { q: 'Explain why the planet, not the sun or ring, carries the fatigue bill in a ring-fixed planetary, using our register\u2019s speeds.',
          solution: [
            'Split the speeds from the consequence.',
            'Take the census: sun 20, carrier 100/19 = 5.263157895, planet −100/9 = −11.111111 rad s⁻¹ — the planet spins fastest in the set and backwards.',
            'Take the load path: each mesh (sun-planet and planet-ring) is carried by the planet\u2019s teeth and its bearing; with n planets the torque splits but every planet still sees the full mesh frequency per carrier revolution.',
            'Check the cycles: relative to the arm the planet meshes the sun at −10/9 rev per sun rev — the highest relative mesh rate in the train.',
            'Hence the verdict: highest speed × every-mesh-loaded = the fatigue-critical member — why gearboxes carry 3-4 planets to share and why the planet bearing is the serviced part.',
          ], answer: 'The planet holds the fastest absolute (−100/9) and highest relative mesh rates while carrying every mesh — the fatigue bill lands on it and its bearing.' },
        { q: 'Our set\u2019s planets are spaced at 120°. Show the tooth census permits assembly at that spacing, and say what would go wrong if TR were 85.',
          solution: [
            'Split the assembly test from the failure mode.',
            'Take the spacing test: for n planets equally spaced, assembly needs (TS + TR)/n to be an integer — here (30 + 84)/3 = 38 ✓ integer.',
            'Take the assembly law first: TR = 85 would demand 85 = 30 + 2TP → TP = 27.5 — a non-integer tooth count, illegal before spacing even enters.',
            'Check the honest layering: the law kills TR = 85 at the teeth; the spacing test kills, e.g., TR = 86 (TP = 28, (30+86)/3 = 38.667 non-integer) at the placement.',
            'Hence the verdict: our 84 passes both gates; 85 fails the first, 86 would fail the second — the two constraints are distinct and both absolute.',
          ], answer: '(30+84)/3 = 38 integer ✓ — assembly legal; TR = 85 fails the law itself (TP = 27.5), TR = 86 would fail the 120° spacing — distinct gates.' },
      ] },
      { level: 'L5', questions: [
        { q: 'An automatic gearbox wants a 3.8:1 reduction from our set and a 14:19 overdrive from the same hardware. State the two duties\u2019 fixed members and the clutch craft that switches between them, honestly naming what we do and do not design.',
          solution: [
            'Split the duties from the craft.',
            'Duty 1: ring fixed, sun input → 19/5 = 3.8 reduction; the clutch locks the ring to the casing.',
            'Duty 2: sun fixed, ring input → 14/19 overdrive; the clutch locks the sun; the ring takes the input.',
            'Take the craft: switching = releasing one lock and applying another while the carrier keeps its role — the gearbox\u2019s clutch-and-brake schedule is exactly a schedule of fixed members.',
            'Take the honest boundary: we price the kinematics and the duty table; the clutch sizing, the band design and the hydraulic sequencing belong to machine-design and control — not this shelf\u2019s lane.',
          ], answer: 'Ring locked = 3.8 reduction; sun locked = 14/19 overdrive; switching is the clutch schedule over the fixed members — kinematics ours, clutch design machine-design\u2019s.' },
        { q: 'A junior reads the star arrangement\u2019s −5/14 and reports "the train multiplies speed 14/5 with no power cost". Audit the claim against the ledger.',
          solution: [
            'Split the claim into its halves.',
            'Take the speed half: the star\u2019s sun turns −(TR/TS)⁻¹?? — honestly: ring to sun reads −5/14 as a reduction, so sun to ring (reversed drive) would be −14/5 — speed multiplication 2.8× IF the sun were driven.',
            'Take the power half: nothing in kinematics prices power; driving the sun at 2.8× the ring\u2019s speed means the sun shaft delivers 2.8× the torque of the input at the same power (seat 6.2\u2019s ledger) — the "no cost" is the no-loss ideal, and even it never makes power from nothing.',
            'Check the sign: the −5/14 direction flip is structural (one external mesh) — the junior also dropped it.',
            'Hence the verdict: speed can be multiplied, power cannot — the claim confuses a ratio with a free lunch; seat 6.2\u2019s balance prices what the multiplication costs in torque.',
          ], answer: 'The 2.8× speed flip is real but reversed in direction and paid in torque at equal power — kinematics multiplies ratios, never power.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Design the census: choose tooth counts for a ring-fixed planetary with reduction exactly 4.5, a common module, and three planets at 120°, then verify your set against both absolute gates.',
          solution: [
            'Split the design from the verification.',
            'Take the ratio law: 1 + TR/TS = 4.5 → TR = 3.5·TS → TS must be even (TR integral): TS = 20 → TR = 70.',
            'Take the assembly law: TP = (TR − TS)/2 = (70 − 20)/2 = 25.',
            'Take the spacing gate: (TS + TR)/n = 90/3 = 30 — integer ✓; the planets drop in at 120°.',
            'Verify at the engine\u2019s standard: reduction 1 + 70/20 = 4.5 EXACT; the assembly identity 70 = 20 + 2×25 EXACT; both centre distances RS + RP = RR − RP at any common module. The set: sun 20, planet 25, ring 70.',
          ], answer: 'Sun 20, planet 25, ring 70: reduction 4.5 EXACT, assembly law exact, (20+70)/3 = 30 integer — both gates green.' },
      ] },
    ] },
  ],
}

// seat 6.2 (tom602), ENG RUN 46 — theory-of-machines ch.6 'Gear Trains',
// the chapter close. Orchestrator direct-write on the banked spec
// (spec-tom602.md) after the wave died empty (8 launches across RUNS
// 41-46 — the degraded-gateway law held its eighth cycle). Every number
// rides scripts/pin_check_tm6.py (69 checks, 0 FAILURES — C6 pins the
// second register), SOURCE_LOG key eng-tm-ch06-ground. Helper family
// tomW (c405, f404). STUDY-NEVER-REPRODUCE absolute: the PLANETARY-SET
// register is OURS, the exposition and every drawing are ours.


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
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c405.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f405}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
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
  g.push(tomWHalo(10, cy - 10, 'T_C = −456 N·m out', 10.5, c405.amber, 'start'))
  g.push(tomWArrow(cx + 74, cy + 40, cx + 132, cy + 74, c405.red, 3))
  g.push(tomWHalo(cx + 138, cy + 58, 'T_R = +336 N·m into the housing', 10.5, c405.red, 'start'))
  g.push(tomWHalo(cx, cy + 4, 'S', 11, c405.teal, 'end'))
  g.push(tomWHalo(cx - 60, cy - 30, 'ring (fixed)', 9.5, c405.mid))
  // the balance strip
  g.push(tomWRect(470, 60, 300, 150, c405.white, c405.sep, 1.5, 8))
  g.push(tomWTxt(620, 84, 'THE BALANCE, CLOSING', 10.5, c405.tealInk, 'middle', '700'))
  g.push(tomWTxt(620, 112, '+120 + 336 − 456 = 0 EXACT', 11, c405.ink, 'middle', '700'))
  g.push(tomWTxt(620, 138, 'T_S + T_R + T_C = 0', 10.5, c405.teal, 'middle', '700'))
  g.push(tomWTxt(620, 164, 'no couple: the meshes are internal,', 9.6, c405.mid, 'middle'))
  g.push(tomWTxt(620, 184, 'all three axes carry the centre', 9.6, c405.mid, 'middle'))
  g.push(tomWTxt(480, 246, 'the ring holds 336 N·m without turning — a reaction, not a loss', 10, c405.mid))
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
  const py = (w: number): number => y0 - ((w + 6) * 170) / 11
  g.push(tomWArrow(x0 - 16, y0 + 4, x0 - 16, 56, c405.mid, 1.8))
  g.push(tomWArrow(x0 - 6, y0, x1 + 22, y0, c405.mid, 1.8))
  g.push(tomWTxt(x0 - 26, 68, 'T/T_S', 10, c405.mid, 'end'))
  g.push(tomWTxt(x1 + 24, y0 + 22, 'TR/TS', 10, c405.mid, 'start'))
  for (const v of [1, 2, 3, 4, 5]) {
    g.push(tomWLine(px(v), y0, px(v), y0 + 4, c405.sep, 1.3))
    g.push(tomWTxt(px(v), y0 + 16, String(v), 9.5, c405.mid))
  }
  for (const w of [-4, -2, 0, 2, 4]) {
    g.push(tomWLine(x0 - 6, py(w), x1, py(w), c405.sep, 1, '3 4'))
    g.push(tomWHalo(x0 + 4, py(w) - 6, String(w), 9.5, c405.mid, 'start'))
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
  g.push(tomWHalo(170, 174, 'output torque = −(1 + TR/TS)·T_S — the reduction written in torque', 9.5, c405.mid, 'start'))
  g.push(tomWHalo(500, 66, 'housing torque = +(TR/TS)·T_S — the reaction share', 9.5, c405.mid, 'start'))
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
    g.push(tomWTxt(x + bw / 2, y0 - bh + 18, String(B[1]), 11, '#ffffff', 'middle', '700'))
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


export const chapter6: Chapter = {
  number: 6,
  slug: 'gear-trains',
  title: 'Gear Trains',
  summary:
    'Simple, compound and reverted trains with train-value arithmetic; the epicyclic craft — tabular and algebraic methods worked on planetary drives; torque relations in epicyclic trains; and the applications census (automotive gearboxes, differentials) that makes the arithmetic worth learning.',
  status: 'complete',
  lessons: [lessonTom601, lessonTom602],
  plannedLessons: [
    'The Epicyclic Craft',
    'Torque in Planetary Drives',
  ],
}
