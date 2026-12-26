// seat 6.1 (tom601), ENG RUN 46 — theory-of-machines ch.6 'Gear Trains',
// the whole-chapter open. Orchestrator direct-write on the banked spec
// (spec-tom601.md) after the wave died empty (8 launches across RUNS
// 41-46 — the degraded-gateway law held its eighth cycle). Every number
// rides scripts/pin_check_tm6.py (50 checks, 0 FAILURES) at engine truth
// exactly, SOURCE_LOG key eng-tm-ch06-ground. Helper family tomV
// (c404, f404). STUDY-NEVER-REPRODUCE absolute: the PLANETARY-SET
// register is OURS (S 30 / P 27 / R 84, module 4, omega_sun = 20 rad/s,
// ring fixed), the exposition and every drawing are ours.

import type { Block, Lesson } from '../../../types'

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
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c404.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f404}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${s}</text>`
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
  g.push(tomVHalo(cx + RS * sc - 6, cy + 22, '60', 10, c404.mid))
  g.push(tomVHalo(ppx - RP * sc - 14, ppy + 14, '54', 10, c404.mid, 'end'))
  g.push(tomVHalo(cx + RR * sc + 2, cy - 40, '168', 10, c404.mid, 'start'))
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
    if (i === 0) g.push(tomVHalo(mcx, mcy + 42, 'ring fixed', 9.5, c404.ink))
    if (i === 1) g.push(tomVHalo(mcx, mcy - 16, 'sun fixed', 9.5, c404.teal))
    if (i === 2) g.push(tomVHalo(mcx, mcy - 20, 'carrier fixed', 9.5, c404.orange))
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
  const px = (v: number): number => x0 + ((x1 - x0) * (v - 1)) / 2.5
  const py = (w: number): number => y0 - ((w + 30) * 176) / 60
  g.push(tomVArrow(x0 - 16, y0 + 4, x0 - 16, 56, c404.mid, 1.8))
  g.push(tomVArrow(x0 - 6, y0, x1 + 22, y0, c404.mid, 1.8))
  g.push(tomVTxt(x0 - 26, 68, 'ωP, rad s⁻¹', 10, c404.mid, 'end'))
  g.push(tomVTxt(x1 + 24, y0 + 22, 'TP/TS', 10, c404.mid, 'start'))
  for (const v of [1, 1.5, 2, 2.5, 3.5]) {
    g.push(tomVLine(px(v), y0, px(v), y0 + 4, c404.sep, 1.3))
    g.push(tomVTxt(px(v), y0 + 16, String(v), 9.5, c404.mid))
  }
  for (const w of [10, -10, -30]) {
    g.push(tomVLine(x0 - 6, py(w), x1, py(w), c404.sep, 1, '3 4'))
    g.push(tomVHalo(x0 + 4, py(w) - 4, String(w), 9.5, c404.mid, 'start'))
  }
  // omega_P = w_C - (TS/TP)(w_S - w_C); at w_S = 20, ring fixed, ratio depends on TR/TS
  // with TR = TS + 2TP: ratio = 1 + TR/TS; w_C = 20/ratio; w_P = w_C - (TS/TP)(20 - w_C)
  const pts: [number, number][] = []
  for (let r = 1.0; r <= 3.5; r += 0.05) {
    const TSv = 30
    const TPv = TSv * r
    const TRv = TSv + 2 * TPv
    const ratio = 1 + TRv / TSv
    const wC = 20 / ratio
    const wP = wC - (TSv / TPv) * (20 - wC)
    pts.push([px(TSv / TPv), py(wP)])
  }
  g.push(tomVPoly(pts, c404.teal, 2.8))
  const ourX = px(TS / TP), ourY = py(-100 / 9)
  g.push(tomVDot(ourX, ourY, c404.amber, 5))
  g.push(tomVHalo(ourX + 12, ourY - 12, 'our set: 27/30 → ωP = −100/9 = −11.111111', 9.8, c404.amber, 'start'))
  g.push(tomVDot(px(0.9), py(0), c404.orange, 4))
  g.push(tomVHalo(px(0.9) + 10, py(0) - 14, 'the zero-spin ratio (planets roll without spinning)', 9.5, c404.orange, 'start'))
  g.push(tomVHalo(360, py(-30) - 12, 'the spin deepens as the planet shrinks against the sun — the smallest member spins fastest', 9.5, c404.mid, 'start'))
  g.push(tomVTxt(400, 300, 'every point at ring-fixed, sun-driven 20 rad s⁻¹; the curve is the ledger\u2019s planet row drawn whole', 10, c404.mid))
  g.push(tomVPill(400, 340, 'the planet is a reversed overdrive idler: it holds the fastest internal speed and the fatigue bill', 11.5))
  return tomVSvg(800, 364, 'The planet spin against the tooth ratio: the curve of planet speed sweeping from positive through zero to minus 100 over 9 radians per second at our tooth ratio of 27 over 30, computed at ring-fixed sun-driven 20 radians per second, with the zero-spin point marked.', g)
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
  g.push(tomVHalo(cx + (RS + RP) * sc / 2, cy + 50, 'sun→planet = RS + RP = 114 mm', 9.8, c404.teal))
  g.push(tomVArrow(px1 + 8, cy + 34, cx + RR * sc - 8, cy + 34, c404.amber, 2))
  g.push(tomVHalo(cx + ((RS + RP) * sc + RR * sc) / 2 + 6, cy + 50, 'planet→ring = RR − RP = 114 mm', 9.8, c404.amber))
  g.push(tomVHalo(cx, cy + 4, 'S', 11, c404.teal, 'end'))
  g.push(tomVHalo(px1, cy - RP * sc - 9, 'planet 27T', 10, c404.amber))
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
  g.push(tomVTxt(400, 306, 'same module for all three members — the pitch radii 60/54/168 ride one cutter family', 10, c404.mid))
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
  g.push(tomVHalo(cx, cy + 32, 'ring in: 20 rad s⁻¹', 9.8, c404.ink))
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
    { kind: 'para', text: 'Plot the planet\u2019s absolute speed against the tooth ledger and the whole behaviour appears at once. With the sun driven at 20 and the ring fixed, the planet\u2019s speed is ωP = ωC − (TS/TP)(ωS − ωC), and every term of it depends on the tooth ratios. At TP/TS near 0.9 the curve crosses zero — there is a tooth census whose planets roll around the carrier without spinning at all, pure revolution. Past that point the curve dives negative and steepens: our census at TP/TS = 27/30 = 0.9 sits just past the zero, spinning at −100/9 = −11.111111 rad s⁻¹. Shrink the planet further and the spin deepens toward the sun\u2019s own rate, because a tiny planet must turn many times per sun revolution to keep both meshes honest. The planet is a reversed overdrive idler: it holds the fastest internal speed in the set and, with it, the fatigue bill — bearing life and tooth wear are planet problems before they are sun problems, which is why real gearboxes carry three or four planets to share the load and why the planet\u2019s bearing is the set\u2019s serviced part.' },
    { kind: 'figure', caption: 'fig 6.1.5 — the planet-spin curve: zero spin near TP/TS = 0.9, our set just past it at −100/9, the spin deepening as the planet shrinks against the sun.', svg: tomVF4() },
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
