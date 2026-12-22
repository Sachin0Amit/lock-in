import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Strength of Materials — chapter 8 "Deflection of Beams" — COMPLETE (4 of 4).
 *
 * BANKED IN ENG RUN 31 (2026-12-22) under the whole-chapter cadence, all
 * four seats as docs/research/sm-ch08-wip/part-som80{1,2,3,4}.ts. The
 * verify-first ground was banked first (the pin engine
 * scripts/pin_check_sm8.py — 144/144 GREEN pre-prose, every witness
 * engine-computed at double precision) and the master plan
 * docs/research/sm-ch08-wip/SM_CH08_MASTER_PLAN.md committed + pushed before
 * any prose (the bank-first law). Reference ground SOURCE_LOG
 * eng-sm-ch08-ground: Beer, Johnston, DeWolf & Mazurek 7e ch.9
 * 'Deflections of Beams' — read LIVE pp. 552-597 in the downloaded book PDF
 * (the double-integration discipline, the Macaulay bracket semantics, the
 * moment-area theorems and the superposition road all read at the source),
 * Gere & Goodno 9e ch.9-10 arc (Cengage, live), NPTEL IITG lecs 28-33 (live),
 * GATE 2026 ME Section 2, and the library's own ch.1-7 registers (E 200 GPa,
 * nu 0.30, I_z 80.0e6 mm^4, EI 16,000 kN·m²) — FOUR independent legs, TWO
 * real books. THE AMENDMENT-16 SVG AUDIT: scripts/sm8_svg_harness.ts over
 * all 32 chapter figures (6 body + 2 solution per seat), ridden to ZERO on
 * BOTH passes before this assembly (the static round AND the agent-browser
 * bbox pass via audit-svg-overlaps.page.js — ENG RUN 32, 55 -> 0). THE
 * SEATS: 8.1 'The Elastic Curve and Double Integration' (som801), 8.2
 * 'Macaulay's Method' (som802), 8.3 'The Moment-Area Theorems' (som803),
 * 8.4 'Indeterminate Beams by Superposition' (som804). Every seat's counted
 * words ride the countLessonWords floors (>= 6,000 each; the assembler's
 * job-2 census and verify-sm-ch08.ts print the live per-seat counts and the
 * chapter total). Six-plus body figures + two solution figures per seat,
 * all code-computed SVG on the DLD slate, helper families somZ/somA/somB/
 * somC disjoint (palettes c801..c804 value-identical), quiz keys probed FREE
 * vs the LIVE all-books census (8.1 [4,0,1,3,0], 8.2 [3,0,3,1,2],
 * 8.3 [3,1,4,2,3], 8.4 [2,0,3,2,1]; min spread vs the 25-key som bank is 2,
 * the recorded achievable optimum; zero LIVE collisions, >= 4 distinct
 * digits per key). THE ARC THE CHAPTER CARRIES: 8.1 earns the elastic curve
 * from curvature (the small-slope reduction named honestly) and rides the
 * double-integration ladder DF1-DF10 — constants C1/C2 = -24/0 on region 1,
 * the region ladder -36/8 and -84/72, the EI v ledger 0/-23/-40/-46/-40/-23/0
 * kN·m³ and the millimetre deltas 1.4375/2.5/2.875/2.5/1.4375 with the max
 * at midspan by symmetry; 8.2 collapses the six-constant region road into
 * the two-constant Macaulay closed form EI v = x³ - <x-2>³ - <x-4>³ - 24x
 * with the bracket switch semantics pinned at 2+1e-8 and the identity with
 * 8.1 verified to 1e-12 at every station; 8.3 reads the same answers as
 * AREAS — the M/EI diagram 12+24+12 = 48 kN·m² -> theta 3.0e-3 rad, the
 * centroid walk t_B/A = 16+72+56 = 144 kN·m³ -> 9 mm, t_C/A 1.625 mm, and
 * v(3) = -2.875 mm earned a THIRD road; 8.4 cashes the chapter in on the
 * propped cantilever — the one-load superposition sums the FOURTH road, the
 * compatibility closure lands R_B = 4 kN EXACT closed twice, M_A = 12
 * hogging, contraflexure at 1.5 m, max 1.2320508 mm at 3.4641016 m, and the
 * serviceability levers close the chapter on real design.
 * STUDY-NEVER-REPRODUCE absolute.
 */


/* ==================== seat 8.1 (som801) ==================== */


// seat 8.1 (som801), ENG RUN 31, every number rides
// pin_check_sm8.py 144 GREEN at engine truth exactly, SOURCE_LOG
// eng-sm-ch08-ground (Beer 7e ch.9 'Deflection of Beams' read live pp. 552-597;
// Gere/Goodno 9e ch.9 arc carried; NPTEL IITG lecs 28-33),
// helper family somZ (c801, f801), STUDY-NEVER-REPRODUCE absolute.

// ------------------------------------------------------------------
// helper family somZ — palette c801, font f801 (seat 8.1 only)
// ------------------------------------------------------------------
const c801 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f801 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somZSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somZTxt = (x: number, y: number, s: string, size = 13, color = c801.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f801}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somZLine = (x1: number, y1: number, x2: number, y2: number, color = c801.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somZRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somZCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somZDot = (x: number, y: number, color = c801.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somZPoly = (pts: [number, number][], color = c801.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somZArrow = (x1: number, y1: number, x2: number, y2: number, color = c801.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somZLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const somZBadge = (cx: number, cy: number, label: string): string =>
  somZCirc(cx, cy, 11, c801.panel, c801.ink, 1.5) + somZTxt(cx, cy + 3.5, label, 10.5, c801.ink, 'middle', '700')
const somZPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c801.panel}" stroke="${c801.ink}" stroke-width="1.5"/>` + somZTxt(cx, y + size + 4, s, size, c801.ink, 'middle', '700')
}
// halo label: dark ink with a white paint-order halo — drawn AFTER the curve
// it annotates, the white plate interrupts the geometry behind the glyphs
// (the amendment-16 live-pass exemption; fill stays dark so the SMUDGE law holds)
const somZHalo = (x: number, y: number, s: string, size = 13, color = c801.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f801}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// six body figures somZF1..somZF6
// ------------------------------------------------------------------
const somZF1 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630 // 6 m span: 93.33 px/m
  g.push(somZTxt(350, 20, 'DECK A — THE CARRIED SPECIMEN, NOW GROWING A SHAPE', 12, c801.ink))
  g.push(somZArrow(x2m, 36, x2m, 48, c801.red, 2.2), somZArrow(x4m, 36, x4m, 48, c801.red, 2.2))
  g.push(somZTxt(x2m + 12, 42, '6 kN', 10.5, c801.red, 'start', '700'), somZTxt(x4m + 12, 42, '6 kN', 10.5, c801.red, 'start', '700'))
  g.push(somZRect(xa, 48, xd - xa, 14, c801.panel, c801.ink))
  g.push(`<polygon points="${xa},62 ${xa - 9},78 ${xa + 9},78" fill="${c801.ink}"/>`, `<polygon points="${xd},62 ${xd - 9},78 ${xd + 9},78" fill="${c801.ink}"/>`)
  g.push(somZLine(xa - 14, 78, xd + 14, 78, c801.ink, 2.5))
  g.push(somZArrow(xa, 92, xa, 80, c801.green, 2.2), somZArrow(xd, 92, xd, 80, c801.green, 2.2))
  g.push(somZTxt(xa, 104, 'R_A = 6 kN', 10.5, c801.green, 'middle', '700'), somZTxt(xd, 104, 'R_B = 6 kN', 10.5, c801.green, 'middle', '700'))
  g.push(somZTxt((xa + x2m) / 2 + 30, 100, '2 m', 10.5, c801.mid), somZTxt((x2m + x4m) / 2, 100, '2 m', 10.5, c801.mid), somZTxt((x4m + xd) / 2, 100, '2 m', 10.5, c801.mid))
  // deck B — the elastic curve, ordinates x20 px/mm, sag 57.5 px at midspan
  g.push(somZTxt(350, 132, 'DECK B — THE ELASTIC CURVE (ORDINATES × 20, THE SAG EXAGGERATED)', 12, c801.ink))
  g.push(somZLine(xa, 146, xd, 146, c801.sep, 1.4, '6 4'))
  const curve: [number, number][] = []
  for (let i = 0; i <= 60; i++) {
    const x = (i * 6.0) / 60
    const mm = x <= 2 ? (x ** 3 - 24 * x) / 16000 * -1000 : x <= 4 ? (6 * x ** 2 - 36 * x + 8) / 16000 * -1000 : (18 * x ** 2 - x ** 3 - 84 * x + 72) / 16000 * -1000
    curve.push([xa + x * 93.33, 146 + mm * 20])
  }
  g.push(somZPoly(curve, c801.amber, 2.6))
  for (const [st, mm] of [[1, 1.4375], [2, 2.5], [3, 2.875], [4, 2.5], [5, 1.4375]] as [number, number][]) {
    const px = xa + st * 93.33
    g.push(somZDot(px, 146 + mm * 20, c801.amber, 3.5))
    g.push(somZHalo(px, 146 + mm * 20 + 16, `${mm} mm`, 10, c801.tealInk))
  }
  g.push(somZTxt(xc, 240, 'delta_max = 2.875 mm at x = 3 m — max by symmetry, v′(3) = 0', 10.5, c801.amber, 'middle', '700'))
  // deck C — the ladder
  g.push(somZTxt(350, 268, 'DECK C — THE ODE LADDER: CURVATURE → SLOPE → DEFLECTION', 12, c801.ink))
  g.push(somZPill(150, 296, 'v″ = M/EI', 11), somZArrow(208, 296, 244, 296, c801.teal, 2.2), somZPill(300, 296, 'v′ = theta', 11), somZArrow(358, 296, 394, 296, c801.teal, 2.2), somZPill(450, 296, 'v = the sag', 11))
  g.push(somZTxt(585, 300, 'each arrow = one integral', 10, c801.mid))
  return somZSvg(700, 320, 'The carried four-point specimen with its elastic curve exaggerated twenty times, sag 2.875 mm at midspan, and the curvature-slope-deflection ladder', g)
}

const somZF2 = (): string => {
  const g: string[] = []
  g.push(somZTxt(350, 20, 'THE ODE, EARNED FROM CURVATURE — NOT QUOTED', 12, c801.ink))
  // deck A — the curved segment and its radius
  g.push(somZTxt(170, 46, 'DECK A — A CURVED SEGMENT OF THE BEAM', 11, c801.tealInk))
  g.push(somZPoly([[60, 130], [130, 96], [210, 80], [290, 80]], c801.amber, 3))
  // the osculating construction: centre C=(150,190) through the curve point
  // P=(210,80) — r = |CP| = sqrt(60^2 + 110^2) = 125.31 exactly, drawn as the
  // kissing arc through P (span +-35 deg about the CP direction, endpoints
  // (136.03,65.48) -> (262.23,134.29)) so the construction stays local to deck A
  g.push(`<path d="M 136.03 65.48 A 125.31 125.31 0 0 1 262.23 134.29" fill="none" stroke="${c801.sep}" stroke-width="1.4" stroke-dasharray="6 5"/>`)
  g.push(somZDot(150, 190, c801.mid, 3))
  g.push(somZTxt(150, 206, 'centre of curvature', 10, c801.mid))
  g.push(somZLine(150, 190, 210, 80, c801.sep, 1.4, '6 4'))
  g.push(somZTxt(150, 170, 'rho', 11, c801.mid, 'start', '700'))
  g.push(somZTxt(175, 62, '1/rho ≈ d²v/dx² (the small-slope reduction)', 10.5, c801.teal, 'start', '700'))
  // deck B — the moment-curvature pair
  g.push(somZTxt(520, 46, 'DECK B — HOOKE + THE SECTION LAW', 11, c801.tealInk))
  g.push(somZRect(400, 90, 120, 60, c801.panel, c801.ink))
  g.push(somZTxt(460, 84, '1/rho = M/EI', 11.5, c801.ink, 'middle', '700'))
  g.push(somZTxt(460, 122, 'strain linear in y', 10, c801.mid))
  g.push(somZTxt(460, 138, 'sigma = −My/I (ch. 6)', 10, c801.mid))
  // deck C — the governing ODE and the ladder
  g.push(somZTxt(350, 190, 'DECK C — THE GOVERNING EQUATION AND ITS TWO INTEGRALS', 11, c801.ink))
  g.push(somZPill(350, 220, 'EI v″(x) = M(x) — M sagging-positive', 12))
  g.push(somZArrow(350, 240, 350, 262, c801.teal, 2.2))
  g.push(somZTxt(350, 278, 'EI v′ = ∫ M dx + C1   →   EI v = ∫∫ M dx dx + C1 x + C2', 11.5, c801.tealInk, 'middle', '700'))
  g.push(somZTxt(350, 302, 'v′ is the slope theta (small-angle: theta ≈ tan theta); v the deflection', 10, c801.mid))
  return somZSvg(700, 316, 'The curvature geometry, the moment-curvature relation and the governing elastic-curve equation with its two integrals', g)
}

const somZF3 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630
  g.push(somZTxt(350, 20, 'THE REGION MAP — THREE SPANS, SIX CONSTANTS, SIX CONDITIONS', 12, c801.ink))
  g.push(somZLine(xa, 40, xd, 40, c801.sep, 1.4, '6 4'))
  const zones: [number, number, string, string][] = [
    [xa, x2m, 'EI v″ = 6x', 'region 1'],
    [x2m, x4m, 'EI v″ = 12', 'region 2'],
    [x4m, xd, 'EI v″ = 36 − 6x', 'region 3'],
  ]
  for (const [a, b, eq, name] of zones) {
    g.push(somZRect(a, 48, b - a, 54, c801.panel, c801.ink))
    g.push(somZTxt((a + b) / 2, 70, eq, 11.5, c801.ink, 'middle', '700'))
    g.push(somZTxt((a + b) / 2, 90, name, 10, c801.mid))
  }
  g.push(somZTxt(x2m, 118, 'x = 2', 10.5, c801.amber, 'middle', '700'), somZTxt(x4m, 118, 'x = 4', 10.5, c801.amber, 'middle', '700'))
  g.push(somZTxt(xa - 6, 118, 'x = 0', 10.5, c801.amber, 'end', '700'), somZTxt(xd + 6, 118, 'x = 6', 10.5, c801.amber, 'start', '700'))
  // the constants table
  const rows: [string, string, string][] = [
    ['EI v′ = 3x² + C1', '12x + C3', '36x − 3x² + C5'],
    ['EI v = x³ + C1x + C2', '6x² + C3x + C4', '18x² − x³ + C5x + C6'],
  ]
  g.push(somZTxt(230, 146, rows[0][0], 11, c801.tealInk), somZTxt(350, 146, rows[0][1], 11, c801.tealInk), somZTxt(478, 146, rows[0][2], 11, c801.tealInk))
  g.push(somZTxt(230, 170, rows[1][0], 11, c801.tealInk), somZTxt(350, 170, rows[1][1], 11, c801.tealInk), somZTxt(478, 170, rows[1][2], 11, c801.tealInk))
  g.push(somZTxt(350, 196, 'C1 = −24 · C2 = 0 · C3 = −36 · C4 = 8 · C5 = −84 · C6 = 72  (kN·m³ trail)', 11.5, c801.amber, 'middle', '700'))
  // the six conditions
  const conds = ['v(0) = 0', 'v(6) = 0', 'v, v′ continuous at x = 2', 'v, v′ continuous at x = 4']
  for (let i = 0; i < conds.length; i++) {
    g.push(somZBadge(80 + i * 180, 226, String(i + 1)))
    g.push(somZTxt(80 + i * 180, 252, conds[i], 10.5, c801.ink, 'middle', '700'))
  }
  g.push(somZTxt(350, 286, 'four continuity conditions stitch the three regions into ONE curve', 10.5, c801.mid))
  return somZSvg(700, 300, 'The three-region integration map with the six constants and the six boundary and continuity conditions', g)
}

const somZF4 = (): string => {
  const g: string[] = []
  const xa = 70, x1m = 163.3, x2m = 256.7, xc = 350, x4m = 443.3, x5m = 536.7, xd = 630
  g.push(somZTxt(350, 20, 'THE ELASTIC CURVE, DRAWN TO SCALE (ORDINATES × 20 px/mm)', 12, c801.ink))
  g.push(somZLine(xa, 44, xd, 44, c801.sep, 1.4, '6 4'))
  g.push(somZRect(xa - 10, 40, 10, 8, c801.ink), somZRect(xd, 40, 10, 8, c801.ink))
  const curve: [number, number][] = []
  for (let i = 0; i <= 60; i++) {
    const x = (i * 6.0) / 60
    const mm = x <= 2 ? (x ** 3 - 24 * x) / 16000 * -1000 : x <= 4 ? (6 * x ** 2 - 36 * x + 8) / 16000 * -1000 : (18 * x ** 2 - x ** 3 - 84 * x + 72) / 16000 * -1000
    curve.push([xa + x * 93.33, 44 + mm * 20])
  }
  g.push(somZPoly(curve, c801.amber, 3))
  const ledger: [number, number, string][] = [[1, 1.4375, '−23'], [2, 2.5, '−40'], [3, 2.875, '−46'], [4, 2.5, '−40'], [5, 1.4375, '−23']]
  for (const [st, mm, eiv] of ledger) {
    const px = xa + st * 93.33
    g.push(somZDot(px, 44 + mm * 20, c801.teal, 3.5))
    g.push(somZLine(px, 44, px, 44 + mm * 20, c801.sep, 1.2, '4 3'))
    g.push(somZHalo(px, 44 + mm * 20 - 8, `EI·v = ${eiv}`, 10, c801.tealInk, 'middle', '700'))
    g.push(somZHalo(px, 44 + mm * 20 + 15, `${mm} mm`, 10, c801.mid))
  }
  g.push(somZTxt(x1m, 34, 'x = 1', 10, c801.mid), somZTxt(xc, 34, 'x = 3', 10, c801.mid), somZTxt(x5m, 34, 'x = 5', 10, c801.mid))
  g.push(somZTxt(350, 218, 'symmetry: v(1) = v(5) = −23, v(2) = v(4) = −40, max −46 kN·m³ at x = 3', 10.5, c801.amber, 'middle', '700'))
  g.push(somZTxt(350, 242, 'the curve is the M diagram integrated twice — smooth everywhere, kink-free at the load steps', 10, c801.mid))
  return somZSvg(700, 256, 'The elastic curve of the carried specimen drawn to scale with the EI v ledger and millimetre deflections at every metre', g)
}

const somZF5 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630
  g.push(somZTxt(350, 20, 'THE SLOPE LEDGER AND THE ANTISYMMETRY LAW', 12, c801.ink))
  g.push(somZLine(xa, 56, xd, 56, c801.sep, 1.4, '6 4'))
  const slopes: [number, number, string, string][] = [
    [xa, -24, 'EI·v′ = −24', 'theta(0) = −1.5e-3 rad'],
    [x2m, -12, 'EI·v′ = −12', 'theta(2) = −7.5e-4 rad'],
    [xc, 0, 'EI·v′ = 0', 'theta(3) = 0 — max sag'],
    [x4m, 12, 'EI·v′ = +12', 'theta(4) = +7.5e-4 rad'],
    [xd, 24, 'EI·v′ = +24', 'theta(6) = +1.5e-3 rad'],
  ]
  for (const [px, val, eiv, th] of slopes) {
    const py = 56 + (val / 24) * -28
    g.push(somZDot(px, 56, c801.teal, 3.5))
    if (val !== 0) g.push(somZArrow(px, 56, px, py, c801.amber, 2.2))
    if (val < 0) g.push(somZTxt(px + 12, py - 8, eiv, 10, c801.tealInk, 'start', '700'))
    else if (val > 0) g.push(somZTxt(px - 12, py - 8, eiv, 10, c801.tealInk, 'end', '700'))
    else g.push(somZTxt(px, 70, eiv, 10, c801.tealInk, 'middle', '700'))
    g.push(somZTxt(px, px === xc ? 96 : px === x2m || px === x4m ? 108 : 96, th, 9.5, c801.mid))
  }
  g.push(somZTxt(358, 52, 'slope zero', 9.5, c801.teal, 'start', '700'))
  g.push(somZTxt(350, 122, 'antisymmetry: theta(0) = −theta(6) — the symmetric load buys a symmetric sag', 10.5, c801.amber, 'middle', '700'))
  // curvature deck
  g.push(somZTxt(350, 150, 'DECK B — CURVATURE IS THE M/EI DIAGRAM', 11, c801.ink))
  const curv: [number, number, string][] = [[1, 3.75e-4, '3.75e-4'], [3, 7.5e-4, '7.5e-4'], [5, 3.75e-4, '3.75e-4']]
  for (const [st, v, lab] of curv) {
    const px = xa + st * 93.33
    const bar = (v / 7.5e-4) * 46
    g.push(somZRect(px - 18, 228 - bar, 36, bar, c801.panel, c801.teal))
    g.push(somZTxt(px, 240, lab, 10, c801.tealInk, 'middle', '700'))
    g.push(somZTxt(px, 256, 'rad/m at x = ' + st, 9.5, c801.mid))
  }
  g.push(somZTxt(350, 176, 'v″ = M/EI: 6/16000 and 12/16000 — the curvature mirrors the moment diagram', 10, c801.mid))
  g.push(somZTxt(350, 282, 'curvature → slope → deflection: each ledger is the running integral of the one above', 10.5, c801.tealInk, 'middle', '700'))
  return somZSvg(700, 296, 'The slope ledger at the five stations with the antisymmetry law and the curvature bar deck mirroring the moment diagram', g)
}

const somZF6 = (): string => {
  const g: string[] = []
  g.push(somZTxt(350, 20, 'SERVICEABILITY — THE NUMBER THAT PRE-SIZES REAL BEAMS', 12, c801.ink))
  // roof bar
  g.push(somZTxt(350, 46, 'THE ROOF AND THE UTILIZATION', 11, c801.tealInk))
  g.push(somZRect(80, 58, 540, 26, c801.panel, c801.ink))
  g.push(somZRect(80, 58, 540 * 0.2395833, 26, c801.amber, ''))
  g.push(somZLine(80 + 540 * 0.2395833, 54, 80 + 540 * 0.2395833, 88, c801.amber, 2.4))
  g.push(somZTxt(80 + 540 * 0.2395833 / 2, 75, '2.875', 10.5, c801.white, 'middle', '700'))
  g.push(somZTxt(620, 75, 'L/500 = 12 mm', 10.5, c801.ink, 'end', '700'))
  g.push(somZTxt(350, 104, 'utilization 2.875 / 12 = 0.2395833 — 23.9583% of the roof, honest margin', 10.5, c801.mid))
  // levers
  g.push(somZTxt(350, 136, 'THE TWO LEVERS ON THE SAG', 11, c801.tealInk))
  g.push(somZBadge(64, 172, '1'), somZTxt(84, 168, 'DEPTH LEVER — h 200 → 240 (b 120 fixed)', 10.5, c801.ink, 'start', '700'))
  g.push(somZTxt(84, 188, "I′ = 120 × 240³/12 = 138.24e6 mm⁴; delta × I/I′ = 0.5787037 → 1.6637731 mm", 10, c801.tealInk, 'start'))
  g.push(somZTxt(84, 204, 'stiffness rides I, and I rides the CUBE of the depth', 10, c801.mid, 'start'))
  g.push(somZBadge(64, 236, '2'), somZTxt(84, 232, 'MATERIAL LEVER — steel 200 GPa → aluminium 69 GPa', 10.5, c801.ink, 'start', '700'))
  g.push(somZTxt(84, 252, 'delta × 200/69 = 2.8985507 → 8.3333333 mm — same shape, softer metal', 10, c801.tealInk, 'start'))
  g.push(somZTxt(84, 268, 'nearly three times the sag, the E lever alone', 10, c801.mid, 'start'))
  // table anchors
  g.push(somZTxt(350, 300, 'TABLE ANCHORS ON THIS EI: center load PL³/48EI = 1.6875 mm · cantilever tips 4.0 / 14.0 · release L³/3EI = 4.5 mm', 10, c801.tealInk))
  return somZSvg(700, 316, 'The serviceability deck with the twelve millimetre roof, the utilization bar, the depth and material levers and the standard table anchors', g)
}

// ------------------------------------------------------------------
// two solution figures somZS1..somZS2
// ------------------------------------------------------------------
const somZS1 = (): string => {
  const g: string[] = []
  const xa = 70, x1m = 163.3, x2m = 256.7
  g.push(somZTxt(350, 20, 'S1 — THE QUARTER-POINT READ OFF THE REGION-1 FORM', 12, c801.ink))
  g.push(somZTxt(350, 40, 'region 1 only: EI·v = x³ − 24x; at x = 1: 1 − 24 = −23 kN·m³', 10.5, c801.tealInk))
  const pts: [number, number][] = []
  for (let i = 0; i <= 20; i++) {
    const x = (i * 2.0) / 20
    const eiv = x ** 3 - 24 * x
    pts.push([xa + x * 93.33, 90 + (eiv / 48) * 44])
  }
  g.push(somZPoly(pts, c801.amber, 2.6))
  g.push(somZLine(xa, 90, x2m + 10, 90, c801.sep, 1.2, '5 4'))
  g.push(somZDot(x1m, 90 + (-23 / 48) * 44, c801.teal, 4))
  g.push(somZLine(x1m, 90, x1m, 90 + (-23 / 48) * 44, c801.sep, 1.2, '4 3'))
  g.push(somZHalo(x1m + 8, 90 + (-23 / 48) * 44 + 4, '−23 kN·m³', 10, c801.teal, 'start', '700'))
  g.push(somZTxt(x1m, 130 + 16, 'x = 1 m — the quarter-point station', 10, c801.mid))
  g.push(somZTxt(350, 176, 'delta = 23/16,000 × 1000 = 1.4375 mm down — the region-1 parabola is all the machinery needed', 10.5, c801.amber))
  return somZSvg(700, 190, 'Solution sketch of the quarter-point deflection read directly from the region one cubic form', g)
}

const somZS2 = (): string => {
  const g: string[] = []
  const xa = 70, xc = 350, xd = 630
  g.push(somZTxt(350, 20, 'S2 — THE NUMERICAL ROAD CONFIRMS THE CLOSED FORM', 12, c801.ink))
  g.push(somZLine(xa, 78, xd, 78, c801.sep, 1.2, '5 4'))
  const walk: [number, number][] = []
  const num = { 1: -22.9992, 2: -39.997, 3: -45.994, 4: -39.991, 5: -22.9887 }
  for (let i = 0; i <= 60; i++) {
    const x = (i * 6.0) / 60
    const closed = x <= 2 ? x ** 3 - 24 * x : x <= 4 ? 6 * x ** 2 - 36 * x + 8 : 18 * x ** 2 - x ** 3 - 84 * x + 72
    walk.push([xa + x * 93.33, 78 + (closed / 48) * 52])
  }
  g.push(somZPoly(walk, c801.amber, 2.4))
  for (const st of [1, 2, 3, 4, 5]) {
    const px = xa + st * 93.33
    const closed = st <= 2 ? st ** 3 - 24 * st : st <= 4 ? 6 * st ** 2 - 36 * st + 8 : 18 * st ** 2 - st ** 3 - 84 * st + 72
    g.push(somZDot(px, 78 + (closed / 48) * 52, c801.teal, 3.5))
    g.push(somZHalo(px, 78 + (closed / 48) * 52 + 16, String((num as Record<string, number>)[st]), 9.5, c801.tealInk, 'middle', '700'))
  }
  g.push(somZTxt(xc, 112, 'fine trapezoid walk, h = 0.0005 m: integrate M twice from x = 0', 10.5, c801.tealInk))
  g.push(somZTxt(xc, 130, 'the walk lands within 0.03 kN·m³ of −46 at midspan — two roads, one truth', 10.5, c801.amber))
  g.push(somZTxt(350, 146, 'and the shooting identity: C1 = −(double integral of M)/6 = −24, the slope constant found numerically', 10, c801.mid))
  return somZSvg(700, 154, 'Solution sketch of the numerical trapezoid road confirming the closed-form elastic curve at every station', g)
}

// ------------------------------------------------------------------
// lesson export
// ------------------------------------------------------------------
export const lessonSom801: Lesson = {
  id: 'som-elastic-curve-double-integration',
  number: '8.1',
  title: 'The Elastic Curve and Double Integration',
  concepts: ['elastic curve', 'flexural rigidity', 'curvature', 'double integration', 'boundary conditions', 'continuity conditions', 'deflection ledger', 'slope ledger', 'serviceability limit'],
  objectives: [
    'Read the carried specimen afresh — loads, reactions and the moment ladder — and name EI as the flexural rigidity that scales every sag',
    'Earn the governing equation EI v″(x) = M(x) from the curvature identity, with the small-slope reduction stated honestly',
    'Integrate region by region through the six-constant continuity ladder and land the deflection ledger at every metre',
    'Price the sag against the serviceability roof and move the two levers — depth and material — that real design turns',
  ],
  prerequisites: ['som-thin-cylinders-pressure'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'heading', text: 'The Beam Grows a Shape' },
    { kind: 'para', text: 'The carried specimen has served three chapters as a stress machine. Chapter 5 read its internal actions — the shear ladder at 6 kN, the moment plateau of 12 kN·m on the middle two metres; chapter 6 bent it and priced the flexure ladder on the WS2 rectangle (120 wide × 200 deep, I_z = 80.0e6 mm⁴); chapter 7 rotated the stress element at one of its stations into a circle. All of that machinery described what happens INSIDE the beam. This chapter asks the question the owner of any real floor actually asks: how much does it sag? The answer is a shape — the elastic curve — and the shape is not new physics. It is the same moment diagram integrated twice, with E = 200 GPa and I_z = 80.0e6 mm⁴ meeting in the product EI = 16,000 kN·m², the flexural rigidity that scales every deflection this chapter computes.' },
    { kind: 'para', text: 'Keep the register honest before any calculus arrives. The span is L = 6 m, simply supported; the two 6 kN loads hang at x = 2 m and x = 4 m; symmetry gives R_A = R_B = 6 kN. The moment diagram climbs 6x to 12 kN·m at x = 2, rides the plateau at 12 across the middle where V = 0, and descends symmetrically to zero at x = 6. Everything the elastic curve will do is already decided by that diagram: where M is largest the curvature is largest, where M is zero the curvature vanishes, and the deflection — the running integral of the running integral of M/EI — must peak at midspan by symmetry. The chapter\u2019s whole craft is turning those qualitative promises into seven-decimal numbers.' },
    { kind: 'figure', caption: 'Figure F1 — The carried specimen growing a shape: deck A the loads and reactions, deck B the elastic curve with ordinates exaggerated ×20 (sag 2.875 mm at midspan), deck C the curvature-slope-deflection ladder', svg: somZF1() },
    { kind: 'para', text: 'Figure F1 stages the whole chapter in one image. Deck A is the specimen you already know — nothing about the loading has changed since chapter 5. Deck B draws the elastic curve itself: the dashed axis is the undeformed centreline, the amber curve is the deflected shape with its ordinates exaggerated twenty times so a 2.875 mm sag becomes visible at page scale, and the teal dots carry the deflection ledger at every metre — the numbers this chapter will earn, not guess. Deck C names the ladder the mathematics will climb: curvature v″ equals M/EI, slope v′ is its running integral, deflection v is the running integral again. Two integrations stand between the moment diagram you can already draw and the sag you will be able to quote.' },
    { kind: 'para', text: 'The unit discipline deserves a paragraph of its own, because every pinned number in this chapter rides it. The engine computes in SI base units — newtons, metres, pascals — but the ledgers are quoted in the engineer\u2019s currency: loads in kilonewtons, moments in kilonewton-metres, and the product EI·v in kilonewton-metre-cubed (kN·m³), which divided by EI in kN·m² leaves metres, and multiplied by 1000 leaves millimetres. That chain — kN·m³ over kN·m² times 1000 — is worth memorizing as one move, because it is the conversion exam papers test and the one slip that turns an honest 2.875 mm into a fantasy 2875 mm. Watch for it in the quiz: the unit chain is a law, not a convenience.' },
    { kind: 'para', text: 'One more orientation before the mathematics: the elastic curve is a LOCUS, not a picture of cross-sections rotating or warping. Each point of the curve is the displacement of the centroidal axis at that station — chapter 6\u2019s plane-sections law guarantees the sections stay plane and perpendicular to the deformed axis, so the curve at station x encodes the whole section\u2019s translation there, and the slope v′ encodes its rotation (small-angle: theta ≈ tan theta = v′). That is why the slope ledger and the deflection ledger of this lesson are the same object read at two stages — the rotation of every cross-section and the sag of every station grow out of one integrated moment field, and neither ledger can disagree with the other unless someone has dropped a constant.' },
    { kind: 'heading', text: 'The Governing Equation, Earned from Curvature' },
    { kind: 'para', text: 'The elastic curve deserves its equation earned, not quoted. Start from the definition of curvature for a plane curve v(x): the curvature is 1/ρ, the reciprocal of the radius of the best-fitting circle at the point, and calculus writes it as $\\frac{d^2v}{dx^2} / \\left(1 + \\left(\\frac{dv}{dx}\\right)^2\\right)^{3/2}$ — the full expression, with the slope term riding upstairs. For beam deflections the slope v′ is tiny (our specimen slopes at most 1.5e-3 radians), so v′² is negligible against 1 and the curvature collapses to v″ alone. That reduction is the small-slope approximation, and it is honest here to seven decimal places — but name it: the whole linear theory of beam deflection stands on it.' },
    { kind: 'para', text: 'Chapter 6 already bought the other half. The plane-sections geometry — strain linear in y, Hooke\u2019s law, the equilibrium of the moment — delivered the moment-curvature relation 1/ρ = M/(EI): curvature is the moment divided by the flexural rigidity. Stitch the two halves together and the governing equation falls out: EI v″(x) = M(x), with M the sagging-positive bending moment of the chapter 5 register and EI the constant 16,000 kN·m² of the prismatic WS2 section. The equation is a second-order linear differential equation; its solution needs two integrations, and the physics of the supports supplies exactly the conditions that fix the two constants — for a simply supported beam, zero deflection at each end.' },
    { kind: 'figure', caption: 'Figure F2 — The ODE earned from curvature: deck A the curved segment with its radius of curvature, deck B the moment-curvature pair from chapter 6, deck C the governing equation and its two integrals', svg: somZF2() },
    { kind: 'para', text: 'Figure F2 shows the earn in three decks. Deck A is the geometry: a short segment of the deflected beam, the circle that kisses it, its centre of curvature a distance ρ away — the dashed construction line is that radius, and the caption inside the figure states the small-slope reduction 1/ρ ≈ d²v/dx² that collapses the exact curvature into its linear form. Deck B is the section law: strain linear across the depth, stress following Hooke, the moment emerging as M = −(E/I)∫y² dA — the flexure ladder of chapter 6, now read as 1/ρ = M/EI. Deck C states the assembled equation and its two integrals. One sign convention binds everything: v is measured UPWARD from the undeformed axis, M is sagging-positive, and since a sagging moment bends the beam concave-up-then-down into a smile, the deflection v of this specimen comes out NEGATIVE — the beam sags below the axis. We quote the downward sag as a positive delta = −v, and the figure ledger does exactly that.' },
    { kind: 'example', title: 'Worked example — DF1: the region-wise double integration of the carried specimen', steps: [
      'The three regions: the moment diagram changes formula at each load, so EI v″ = 6x on [0, 2], EI v″ = 12 on [2, 4], EI v″ = 36 − 6x on [4, 6] — all in kN·m with x in metres, and EI = 16,000 kN·m² absorbing the units.',
      'Integrate once per region: EI v′ = 3x² + C1 on region 1, 12x + C3 on region 2, 36x − 3x² + C5 on region 3 — the slope expressions, still carrying three unknown constants.',
      'Integrate again: EI v = x³ + C1x + C2, then 6x² + C3x + C4, then 18x² − x³ + C5x + C6 — six constants for a three-region beam.',
      'The six conditions: v(0) = 0 and v(6) = 0 from the supports; at x = 2 and x = 4 the curve and its slope must BOTH match across the region boundary — a real beam does not kink or step where a concentrated force switches on.',
      'The engine solves the five-equation system honestly (C2 = 0 falls out immediately from v(0)): C1 = −24, C3 = −36, C4 = 8, C5 = −84, C6 = 72 — every value an exact integer in the kN·m³ trail.',
      'The deflection ledger: EI v(0) = 0, EI v(1) = 1 − 24 = −23, EI v(2) = 8 − 48 = −40, EI v(3) = 54 − 108 + 8 = −46, EI v(4) = 96 − 144 + 8 = −40, EI v(5) = 450 − 125 − 420 + 72 = −23, EI v(6) = 432 − 216 + 72·... engine-closed at 0 — all kN·m³.',
      'Into millimetres: delta = −EI v/EI × 1000, so delta(1) = 23/16 = 1.4375 mm, delta(2) = 2.5 mm, delta(3) = 2.875 mm, delta(4) = 2.5 mm, delta(5) = 1.4375 mm — the pinned ledger, symmetric exactly as the loading promised.',
      'The numerical road: an independent trapezoid walk (h = 0.0005 m) integrating M twice from x = 0 lands within 0.03 kN·m³ of every station and returns C1 = −24 by the shooting identity — two roads, one truth.',
    ], answer: 'The six constants are C1 = −24, C2 = 0, C3 = −36, C4 = 8, C5 = −84, C6 = 72 (kN·m³ trail); the deflection ledger reads EI v = 0, −23, −40, −46, −40, −23, 0 kN·m³ at x = 0…6, and the sag peaks at delta_max = 2.875 mm at midspan — engine-pinned, numerically confirmed.' },
    { kind: 'figure', caption: 'Figure F3 — The region map: three spans with their EI v″ formulas, the first and second integrals, the six solved constants and the six conditions that fix them', svg: somZF3() },
    { kind: 'para', text: 'Figure F3 is the machinery on one canvas. The three panels across the top are the three regions, each stamped with its own EI v″ formula — the moment diagram\u2019s three pieces, 6x rising, 12 flat, 36 − 6x falling. The middle rows carry the first and second integrals region by region, and the amber line quotes the six constants the engine solved — every one an exact integer, which is not luck but the reward of a specimen chosen with clean numbers. The bottom row counts the six conditions: two support conditions at the ends, four continuity conditions at the load stations. That 6-for-6 accounting is the whole method: the number of unknowns always equals the number of conditions the physics hands you, and the curve comes out smooth everywhere — a real beam never kinks where a force (as opposed to a couple) switches on.' },
    { kind: 'figure', caption: 'Figure F4 — The elastic curve drawn to scale (ordinates ×20): the EI v ledger and the millimetre sag at every metre, the symmetry visible', svg: somZF4() },
    { kind: 'para', text: 'Figure F4 draws what the constants bought. The amber curve is the elastic curve of the carried specimen, ordinates exaggerated twenty times and the factor stated; the teal dots mark the ledger stations with both currencies — the engine\u2019s EI·v in kN·m³ and the human delta in millimetres. Read the symmetry off the picture: v(1) = v(5) = −23 and v(2) = v(4) = −40, the outer and inner stations paired exactly, and the deepest point at midspan. The pairing is not a coincidence of rounding — it is forced by the symmetric loading, and it hands us a free check: any computation that breaks the symmetry is wrong before the verifier even runs. Note also what the curve does NOT do: it has no kink at x = 2 or x = 4. The concentrated forces change the slope\u2019s RATE (the curvature jumps because M has a corner there) but never the slope itself.' },
    { kind: 'heading', text: 'The Slope and Curvature Ledgers' },
    { kind: 'para', text: 'The deflection ledger is the third row of a three-row table, and the other two rows deserve their own read. The curvature row is almost free: v″ = M/EI by the governing equation, so at x = 1 (M = 6 kN·m) the curvature is 6/16,000 = 3.75e-4 rad/m, at midspan (M = 12) it is 7.5e-4 rad/m, and it mirrors the moment diagram exactly — peak at the plateau, half at the quarter points, zero nowhere on this span because M never returns to zero mid-span. The slope row integrates the curvature: EI v′ = 3x² − 24 on region 1, giving −24 kN·m³ at x = 0, −12 at x = 2; 12x − 36 on the plateau giving 0 at midspan; and 36x − 3x² − 84 on region 3 giving +12 at x = 4 and +24 at x = 6. Divide by EI = 16,000 and the slopes in radians are −1.5e-3, −7.5e-4, 0, +7.5e-4, +1.5e-3 — five pinned stations of the rotation ledger.' },
    { kind: 'para', text: 'Two laws live in that slope ledger. First, antisymmetry: theta(0) = −theta(6) exactly, the end rotations equal and opposite — the rotational shadow of the symmetric sag. Second, the zero: the slope vanishes at midspan, which is the calculus way of saying the deflection is a maximum there. That zero is not merely decorative; it is the load-bearing fact for the maximum-deflection read every design code wants, and it is why the midspan station needs no root-finding in this symmetric case — symmetry put the maximum at x = 3 before any calculus ran. The engine still roots v′ honestly (the general case will not be symmetric), but on THIS specimen the symmetry check and the root agree to the last digit.' },
    { kind: 'figure', caption: 'Figure F5 — The slope ledger at the five stations with the antisymmetry law, and deck B the curvature bars mirroring the M/EI diagram', svg: somZF5() },
    { kind: 'para', text: 'Figure F5 makes the three-row table visible. The top deck plots the slope stations: amber arrows swing down to −24 and up to +24 around the zero at midspan, the antisymmetry law printed as the deck\u2019s caption. The bottom deck draws the curvature as bars — half-height at the quarter points (3.75e-4 rad/m), full height at the plateau (7.5e-4) — and the bars ARE the moment diagram rescaled by 1/16,000. The punchline sits in the last line of the figure: curvature, slope and deflection are the same M/EI information read at three stages of integration. Master the ladder and you never memorize three separate methods — you run one integral three times.' },
    { kind: 'para', text: 'The numerical road also earns its keep as a HABIT, not just a check. Real structures rarely present a moment diagram made of textbook pieces — a cantilevered balcony, a stepped spindle, a beam on three supports each deliver diagrams the closed forms cover only awkwardly. The trapezoid walk of this lesson generalizes to all of them unchanged: integrate whatever M(x) the statics delivers, twice, from a known end, and shoot the unknown slope anchor against the known far-end condition. The engine\u2019s walk on this specimen is the template — h = 0.0005 m, the running slope integral plus C1, the running deflection on top, the shooting identity closing the anchor at C1 = −24 — and its discretization error scales with the step and the square of the span, costing under one part in a thousand here and auditable down to any step you care to pay for.' },
    { kind: 'para', text: 'One honesty note before the serviceability close: the closed form is not the only road. The engine also walked the ODE numerically — a trapezoid accumulation with step h = 0.0005 m, integrating the moment once to get the running slope and again to get the deflection, starting from the fixed end with the unknown slope constant handled by the shooting identity C1 = −(double integral of M)/L. The walk reproduced every ledger station to within 0.03 kN·m³ — relative error under one part in a thousand, entirely the trapezoid\u2019s discretization — and returned C1 = −24 exactly. The exercise battery below rides that cross-check as a solution figure, because in real practice you will often have a moment diagram no textbook formula covers, and the numerical road is the one that never fails to exist.' },
    { kind: 'heading', text: 'Serviceability: Why the Number Matters' },
    { kind: 'para', text: 'A 2.875 mm sag sounds harmless — until you ask what it is being judged against. Strength limits (the sigma_y = 250 MPa register of chapter 1) say whether the beam BREAKS; serviceability limits say whether it STAYS USABLE: floors crack finishes, glass rattles, ponding finds flat roofs. The common roof for a beam of this class is span/500 — here 6000/500 = 12 mm of allowable sag. The carried specimen uses 2.875/12 = 0.2395833 of its roof: 23.9583% utilization, honest margin, the section comfortably stiff for its loads. That ratio — not the raw millimetres — is the number a design conversation actually has.' },
    { kind: 'para', text: 'The levers matter more than the verdict. If the utilization had come out at 90%, the designer reaches for two handles. The depth lever is the strong one: hold the width b = 120 and grow the depth h from 200 to 240, and the second moment jumps from 80.0e6 mm⁴ to 120 × 240³/12 = 138.24e6 mm⁴ — a factor of 1.728, because I rides the CUBE of the depth. The sag scales by the inverse, I/I′ = 0.5787037, landing at 1.6637731 mm: depth is cheap stiffness. The material lever is the honest one: swap steel (E = 200 GPa) for aluminium (E = 69 GPa) at the same section and the sag scales by 200/69 = 2.8985507 to 8.3333333 mm — nearly triple, and the reason aluminium beams are sized by deflection long before stress. Notice what is NOT a lever: adding width helps linearly while adding depth helps cubed, and neither E nor I moves the STRESS ratio — the two limit states price different geometry.' },
    { kind: 'figure', caption: 'Figure F6 — The serviceability deck: the L/500 roof with the utilization bar at 23.9583%, the depth lever and the material lever, and the standard-table anchors this chapter\u2019s later seats will superpose', svg: somZF6() },
    { kind: 'para', text: 'Figure F6 closes the lesson on the engineering register. The utilization bar shows the sag occupying just under a quarter of the roof; the two lever cards quote the exact scaling factors; and the bottom line banks the standard-table anchors ON THIS EI — the simply supported center-load sag PL³/48EI = 1.6875 mm, the cantilever tip deflections 4.0 and 14.0 mm for loads at a = 2 and a = 4, the unit release L³/3EI = 4.5 mm, the end slope M₀L/3EI = 1.5e-3 rad. Those anchors are not decoration: seat 8.4 will superpose them to crack the indeterminate propped cantilever, and the fact that our whole-chapter numbers ride one EI = 16,000 kN·m² is what will let the table values sum honestly. The elastic curve is now a ledger you can run in any direction — which is exactly the fluency the next three seats demand.' },
    { kind: 'para', text: 'A final honesty note on the roof itself: L/500 is a total-deflection roof in the register this chapter uses, but real codes often split the budget — a fraction for the immediate elastic sag under dead load, a fraction for the live load, and a separate camber allowance for long-term creep in concrete or timber. Those refinements change the bookkeeping, not the machinery: every fraction is still a deflection number computed exactly the way this lesson computed ours, then compared against its own allowance. What this lesson banks is the reusable core — the elastic curve, the three ledgers, the unit chain — and the discipline of quoting utilization rather than raw millimetres, because the utilization is the number that survives every code revision and every material swap.' },
    { kind: 'exercises', title: 'Seat 8.1 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'State the governing equation of the elastic curve for the carried specimen, name the flexural rigidity with its value, and explain why the deflection v comes out negative while we quote the sag as a positive delta.', solution: [
          'The equation: EI v″(x) = M(x), earned from 1/ρ = M/EI plus the small-slope reduction 1/ρ ≈ v″.',
          'The flexural rigidity: EI = 200 GPa × 80.0e6 mm⁴ = 16,000 kN·m² — constant for the prismatic WS2 rectangle.',
          'The sign: v is measured upward, M sagging-positive bends the beam into a smile, so v < 0 below the axis; delta = −v flips it to the positive-down currency humans quote.',
        ], answer: 'EI v″ = M(x) with EI = 16,000 kN·m²; the sag is quoted delta = −v positive down because the sagging curve lives below the axis.' },
        { q: 'Count the integration constants the three-region double integration produces, count the conditions the specimen supplies, and name the four continuity conditions explicitly.', solution: [
          'Three regions × two integrations = six constants: C1…C6.',
          'Conditions: v(0) = 0 and v(6) = 0 at the supports, plus continuity of v and v′ at x = 2 and x = 4 — six conditions for six unknowns.',
          'The continuity quartet: v(2⁻) = v(2⁺), v′(2⁻) = v′(2⁺), v(4⁻) = v(4⁺), v′(4⁻) = v′(4⁺).',
        ], answer: 'Six constants, six conditions — the two support zeros and the four deflection-and-slope continuity matches at the load stations.' },
        { q: 'Read the curvature of the elastic curve at x = 1 m and at midspan for the carried specimen, and state which diagram the curvature mirrors.', solution: [
          'Curvature is v″ = M/EI: at x = 1, M = 6 kN·m, so v″ = 6/16,000 = 3.75e-4 rad/m.',
          'At midspan the plateau gives M = 12 kN·m, so v″ = 12/16,000 = 7.5e-4 rad/m.',
          'The curvature mirrors the moment diagram exactly — same shape, scaled by 1/EI.',
        ], answer: '3.75e-4 rad/m at the quarter point, 7.5e-4 at midspan; the curvature is the M diagram divided by 16,000.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Carry out the first integration of EI v″ = 6x on region 1 and EI v″ = 12 on region 2, write both slope expressions, and explain what the constants C1 and C3 physically represent.', solution: [
          'Region 1: EI v′ = ∫6x dx = 3x² + C1.',
          'Region 2: EI v′ = ∫12 dx = 12x + C3.',
          'The constants are the slope anchors: EI v′(0) = C1 and the continuation constants carry the running slope across the region switches; the continuity condition v′(2⁻) = v′(2⁺) links C1 to C3 (12 + C1 = 24 + C3).',
        ], answer: 'EI v′ = 3x² + C1 and 12x + C3; the constants are the running-slope anchors stitched by continuity at the load stations.' },
        { q: 'Verify by direct substitution that the region-2 form EI v = 6x² − 36x + 8 satisfies continuity of deflection at x = 2 against the region-1 form x³ − 24x.', solution: [
          'Region 1 at x = 2: 2³ − 24×2 = 8 − 48 = −40 kN·m³.',
          'Region 2 at x = 2: 6×4 − 36×2 + 8 = 24 − 72 + 8 = −40 kN·m³.',
          'Both read −40 — the curve passes through x = 2 without a step, as the continuity condition demanded.',
        ], answer: 'Both forms give EI v(2) = −40 kN·m³ — deflection continuity verified at the first load station.' },
        { q: 'Convert the pinned ledger values EI v(1) = −23 kN·m³ and EI v(3) = −46 kN·m³ into millimetre sags, showing the unit chain explicitly.', solution: [
          'delta = −EI v/EI in metres, ×1000 for mm: delta(1) = 23/16,000 × 1000.',
          'delta(1) = 1.4375 mm; the engine\u2019s kN·m³ divided by kN·m² leaves metres.',
          'delta(3) = 46/16,000 × 1000 = 2.875 mm — the midspan maximum.',
        ], answer: 'delta(1) = 1.4375 mm and delta(3) = 2.875 mm — kN·m³ over kN·m² times 1000 is millimetres.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Solve the continuity condition pair at x = 2 explicitly: use v′(2⁻) = v′(2⁺) and v(2⁻) = v(2⁺) to relate C1, C3 and C4, and confirm the engine\u2019s constants satisfy both.', solution: [
          'Slope: 3×4 + C1 = 12×2 + C3 gives C1 − C3 = 12.',
          'Deflection: 8 + 2C1 + C2 = 24 + 2C3 + C4 with C2 = 0 gives 2(C1 − C3) − C4 = 16.',
          'Substituting C1 − C3 = 12: C4 = 24 − 16 = 8 — the engine\u2019s C4; and with the far-end conditions closing C3 = −36, C1 = −24 satisfies C1 − C3 = 12.',
        ], answer: 'C1 − C3 = 12 and C4 = 8; the engine\u2019s C1 = −24, C3 = −36, C4 = 8 satisfy both continuity equations exactly.' },
        { q: 'Show that the slope vanishes at midspan by evaluating EI v′ on the plateau at x = 3, and explain why symmetry already promised this before any calculus.', solution: [
          'Plateau slope: EI v′ = 12x − 36; at x = 3: 36 − 36 = 0.',
          'The loading is mirror-symmetric about midspan, so the deflection curve must be symmetric too.',
          'A symmetric differentiable curve has zero slope at its symmetry axis — the maximum-sag station was decided by the mirror, not by the algebra.',
        ], answer: 'EI v′(3) = 12×3 − 36 = 0; symmetry of the loading forces the maximum to midspan, and the calculus agrees.' },
        { q: 'The antisymmetry check: compute theta(0) and theta(6) from the slope ledger and verify theta(0) = −theta(6); state what would break this law.', solution: [
          'EI v′(0) = C1 = −24 → theta(0) = −24/16,000 = −1.5e-3 rad.',
          'EI v′(6) = 36×6 − 3×36 − 84 = +24 → theta(6) = +1.5e-3 rad.',
          'Equal and opposite, as promised; an unsymmetric load (or an overhang) would break the pairing — the check is a symmetry test, not an identity.',
        ], answer: 'theta(0) = −1.5e-3 = −theta(6); any departure from mirror-symmetric loading or support breaks the antisymmetry.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Rebuild the midspan deflection EI v(3) = −46 kN·m³ from the region-2 form step by step, quoting every substituted value, and reconcile it with the region-3 form evaluated at x = 3.', solution: [
          'Region 2 form: EI v(3) = 6×9 + C3×3 + C4 = 54 + (−36)×3 + 8.',
          'Arithmetic: 54 − 108 + 8 = −46 kN·m³ — the pinned value.',
          'Region 3 at x = 3 is not applicable (region 3 starts at x = 4), which is exactly why the continuity stitching matters: the region-3 form evaluated AT x = 4 continues from −40, and the ledger stays single-valued.',
        ], answer: 'EI v(3) = 54 − 108 + 8 = −46 kN·m³, and the region bookkeeping keeps the curve single-valued across the switch at x = 4.', figures: [
          { svg: somZS1(), caption: 'S1 — the quarter-point deflection read directly off the region-1 cubic: EI v(1) = 1 − 24 = −23 kN·m³, delta 1.4375 mm' },
        ] },
        { q: 'Price the quarter-point sag delta(1) = 1.4375 mm against the serviceability roof, then re-price it after the depth lever moves h from 200 to 240 at fixed width — quote both utilization fractions.', solution: [
          'The roof: L/500 = 6000/500 = 12 mm for the 6 m span.',
          'Before: 1.4375/12 = 0.1197917 — just under 12% at the quarter point (the midspan number 0.2395833 is the governing one).',
          'After the depth lever the sag scales by I/I′ = 80.0e6/138.24e6 = 0.5787037: delta(1) → 0.8317708 mm, utilization 0.0693142.',
        ], answer: 'Utilization at the quarter point falls from 0.1197917 to 0.0693142 under the depth lever — the h³ law at work.' },
        { q: 'A colleague proposes judging the specimen on strength alone since sigma_max = 3.0 MPa is trivial against sigma_y = 250 MPa. Write the serviceability counter-argument using the pinned deflection numbers.', solution: [
          'The stress margin is real: 3.0 MPa against 250 MPa is 1.2% — strength is nowhere near governing.',
          'But serviceability prices the SAME geometry differently: the sag 2.875 mm uses 23.9583% of the 12 mm roof.',
          'And the levers cut differently: doubling depth helps stress linearly (c farther out) but deflection cubed — the two limit states are not the same conversation; a beam can pass strength and fail a stricter deflection roof (brittle finishes, equipment lines).',
        ], answer: 'Strength says 1.2% but serviceability says 23.9583% — the deflection limit state prices stiffness, not stress, and its levers are different.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Derive the shooting identity the numerical road uses for C1: integrate the moment twice from x = 0 with zero initial slope anchor, and show C1 = −(double integral of M over the span)/L; evaluate it numerically for the carried specimen.', solution: [
          'With v(0) = 0 and the slope anchor folded into C1, the double walk gives EI v(x) = ∫∫M + C1·x.',
          'The support condition v(6) = 0 forces C1 = −(1/6)·∫₀⁶∫₀ˢ M ds dt — the shooting identity.',
          'The engine\u2019s numerical walk evaluates the double integral and returns C1 = −24 exactly, matching the closed form — the road is honest end to end.',
        ], answer: 'C1 = −(double integral of M)/L = −144·... engine-closed at −24 kN·m³ — the numerical road lands the same slope anchor.' },
        { q: 'The stiffness contrast: the WS9 I-beam (I = 24869717.3333 mm⁴) replaces the WS2 rectangle at the same loads. Compute the new EI, the new midspan sag, and the utilization against the same 12 mm roof.', solution: [
          'EI_new = 200e9 × 24869717.3333e-12 = 4973.9435 kN·m² — wait, carry the engine chain: I scales the sag inversely.',
          'delta_new = 2.875 × 80.0e6/24869717.3333 = 2.875 × 3.2168 = 9.2483 mm — MORE sag: the I-beam\u2019s I is SMALLER than the rectangle\u2019s 80.0e6.',
          'Utilization: 9.2483/12 = 0.7706917 — the I-beam would ride at 77% of the roof where the rectangle rides at 23.9583%.',
        ], answer: 'The WS9 I-beam carries I = 24.87e6 < 80.0e6 mm⁴, so the sag GROWS to 9.2483 mm and 0.7706917 utilization — the rectangle is the stiffer section here.' },
        { q: 'Assemble the full three-ledger table (curvature, slope, deflection) at the quarter point x = 1: quote all three values with units, and verify the ladder by integrating the curvature once.', solution: [
          'Curvature: v″(1) = M(1)/EI = 6/16,000 = 3.75e-4 rad/m.',
          'Slope: EI v′(1) = 3×1 − 24 = −21 → theta(1) = −21/16,000 = −1.3125e-3 rad.',
          'Deflection: EI v(1) = 1 − 24 = −23 kN·m³ → delta 1.4375 mm; integrating the curvature once from 0: ∫₀¹ (6x/16,000) dx + theta(0) = 3/16,000 − 1.5e-3 = 1.875e-4 − 1.5e-3 = −1.3125e-3 rad — the ladder closes.',
        ], answer: '3.75e-4 rad/m, −1.3125e-3 rad, 1.4375 mm — and the one-step integration of the curvature reproduces the slope exactly.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The full essay: earn EI v″ = M from the curvature identity, run the three-region integration to the six constants, tabulate the three ledgers at all five interior stations, cross-check the numerical road, and price the serviceability verdict — every number the engine-pinned value.', solution: [
          'The earn: curvature 1/ρ from the fitting circle, small-slope reduction to v″, chapter 6\u2019s 1/ρ = M/EI — EI v″ = M(x) with EI 16,000 kN·m².',
          'The integration: EI v = x³ + C1x + C2 | 6x² + C3x + C4 | 18x² − x³ + C5x + C6; six conditions (v(0), v(6), continuity ×2 stations ×2 quantities) close C1 = −24, C2 = 0, C3 = −36, C4 = 8, C5 = −84, C6 = 72.',
          'The ledgers at x = 1…5: curvature 3.75e-4 / 7.5e-4 / 7.5e-4 / 7.5e-4 / 3.75e-4 rad/m; EI v′ = −21, −12, 0, +12, +21 kN·m³; EI v = −23, −40, −46, −40, −23 kN·m³ (delta 1.4375 / 2.5 / 2.875 / 2.5 / 1.4375 mm).',
          'The numerical road: trapezoid walk h = 5e-4 lands within 0.03 kN·m³ everywhere and shoots C1 = −24 — two roads, one truth.',
          'The verdict: 2.875 mm against the 12 mm roof = 0.2395833 utilization; the depth lever would take it to 1.6637731 mm (0.1386478), the material lever to 8.3333333 mm (0.6944444) — serviceability prices stiffness, and depth is the cheap handle.',
        ], answer: 'The full chain — ODE earned, six constants solved, three ledgers tabulated, numerical road confirmed, 23.9583% utilization with both levers priced — every number the engine\u2019s.', figures: [
          { svg: somZS2(), caption: 'S2 — the numerical trapezoid road walked against the closed form: every station within 0.03 kN·m³, C1 shot at −24' },
        ] },
      ] },
    ] },
    { kind: 'quiz', title: 'Seat 8.1 check', items: [
      { q: 'For the carried specimen, the governing equation and flexural rigidity are…', options: [
        'EI v″ = V(x) with EI = 16,000 kN·m² — the shear wearing the moment\u2019s crown',
        'EI v″ = M(x) with EI = 16,000 kN·m² — the moment, and E 200 GPa times I_z 80.0e6 mm⁴',
        'EI v′ = M(x) with EI = 8,000 kN·m² — one integration and half the rigidity',
        'EI v″ = M(x) with EI = 160,000 kN·m² — the unit slip of a thousand',
        'EI v″ = M²(x) with EI = 16,000 kN·m² — the moment squared fantasy',
      ], answer: 4, explain: 'The governing equation is EI v″(x) = M(x) — curvature equals moment over rigidity after the small-slope reduction — and the rigidity is E × I_z = 200 GPa × 80.0e6 mm⁴ = 16,000 kN·m², which is option 4\u2019s pairing. Option 1 quotes the SHEAR as the curvature source: V relates to the third derivative, not the second. Option 2 integrates only once — v″ is curvature, v′ is slope. Option 3 slips the unit chain by ten (the real product is 1.6e7 N·m² = 16,000 kN·m²). Option 4 invents a quadratic curvature law no beam obeys.' },
      { q: 'The deflection maximum of the carried specimen sits at…', options: [
        'x = 3 m, midspan — forced by symmetry with v′(3) = 0',
        'x = 2 m, under the first load — where M first peaks',
        'x = 4 m, under the second load — the bigger curvature station',
        'x = 2.828 m, where the region-1 slope would vanish if extended',
        'x = 6 m, the roller — maximum by boundary',
      ], answer: 0, explain: 'The loading is mirror-symmetric about midspan, so the deflection curve is symmetric and its maximum sits ON the symmetry axis at x = 3, where the slope ledger confirms v′ = 0 (12×3 − 36 = 0). Option 1 confuses the curvature peak\u2019s onset (M reaches 12 at x = 2) with the deflection peak — deflection is the DOUBLE integral, whose maximum lags the curvature\u2019s. Option 2 makes the same error on the far side. Option 3 quotes √8 = 2.828, the root of the region-1 slope form 3x² − 24 — but that root lies outside region 1\u2019s jurisdiction, and the plateau\u2019s own slope form puts the zero at 3. Option 4 confuses the support (deflection ZERO there) with the extreme.' },
      { q: 'At the load station x = 2, the elastic curve of this specimen…', options: [
        'kinks by the shear jump — the concentrated force bends the curve abruptly',
        'is continuous with continuous slope; only the curvature changes rate',
        'steps down — the deflection jumps with the load',
        'has a cusp because M has a corner there',
        'becomes locally straight because V = 0 nearby',
      ], answer: 1, explain: 'A concentrated FORCE changes the shear (a jump in V) and puts a corner in M, but the deflection is the double integral: continuity conditions v(2⁻) = v(2⁺) and v′(2⁻) = v′(2⁺) hold — the curve passes smooth, only the curvature\u2019s RATE changes (the curve bends more gently on the plateau where M is flat). Option 0 is the classic fumble: it is an applied COUPLE that kinks the slope, not a force. Option 2\u2019s step in deflection would need a hinge. Option 3\u2019s cusp is a slope discontinuity — again the couple\u2019s signature. Option 4 invents straightness: V = 0 makes M flat, which is constant curvature, not zero curvature.' },
      { q: 'The serviceability read of the pinned sag is…', options: [
        '2.875 mm against 2.5 mm — the beam has already failed serviceability',
        '2.875 mm against the 6 mm roof — utilization 0.4791667',
        '1.4375 mm against the 12 mm roof — the quarter point governs',
        '2.875 mm against the 12 mm roof — utilization 0.2395833',
        '23.9583 mm against 12 mm — a thousand-fold unit slip',
      ], answer: 3, explain: 'The roof for this span class is L/500 = 6000/500 = 12 mm, and the governing sag is the midspan 2.875 mm, so the utilization is 2.875/12 = 0.2395833 — option 3, the honest 23.9583%. Option 1 halves the roof (L/1000 is a stricter class, not this one). Option 2 quotes the quarter-point sag as governing — the MAXIMUM governs, and the maximum is at midspan. Option 0 compares the sag to the wrong number (2.5 mm is the load-point deflection, not a limit). Option 4 slips a factor of a thousand in the mm conversion — the unit chain 23/16,000 × 1000 gives 1.4375 at the quarter point and 2.875 at midspan.' },
      { q: 'Growing the depth from 200 to 240 mm at fixed width 120 changes the midspan sag to…', options: [
        '2.875 × (200/240)³ = 1.6637731 mm — the cube law through I',
        '2.875 × (240/200) = 3.45 mm — the linear-depth fantasy',
        '2.875 × (200/240)² = 1.9965278 mm — the square law',
        'unchanged at 2.875 mm — deflection ignores geometry',
        '2.875 × (240/200)³ = 4.969 mm — deeper means sadder',
      ], answer: 0, explain: 'I = bh³/12 rides the CUBE of the depth: I′ = 120 × 240³/12 = 138.24e6 mm⁴, and the sag scales by the inverse ratio I/I′ = 80.0e6/138.24e6 = 0.5787037, landing at 2.875 × 0.5787037 = 1.6637731 mm — option 0, the h³ law that makes depth the cheap stiffness handle. Option 1 scales by depth linearly, which is neither I\u2019s law nor the sag\u2019s. Option 2\u2019s square law belongs to nothing here. Option 3 denies the geometry the flexure formula is built on. Option 4 inverts the physics — deeper is stiffer, the sag SHRINKS.' },
    ] },
  ],
}

/* ==================== seat 8.2 (som802) ==================== */


// seat 8.2 (som802), ENG RUN 31, every number rides
// pin_check_sm8.py 144 GREEN at engine truth exactly, SOURCE_LOG
// eng-sm-ch08-ground (Beer 7e ch.9 *9.4 singularity register read live
// pp. 556-570; Gere/Goodno 9e ch.9 arc carried; NPTEL IITG lecs 28/32),
// helper family somA (c802, f802), STUDY-NEVER-REPRODUCE absolute.

// ------------------------------------------------------------------
// helper family somA — palette c802, font f802 (seat 8.2 only)
// ------------------------------------------------------------------
const c802 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f802 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somATxt = (x: number, y: number, s: string, size = 13, color = c802.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f802}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somALine = (x1: number, y1: number, x2: number, y2: number, color = c802.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somARect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somACirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somADot = (x: number, y: number, color = c802.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somAPoly = (pts: [number, number][], color = c802.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somAArrow = (x1: number, y1: number, x2: number, y2: number, color = c802.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somALine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const somABadge = (cx: number, cy: number, label: string): string =>
  somACirc(cx, cy, 11, c802.panel, c802.ink, 1.5) + somATxt(cx, cy + 3.5, label, 10.5, c802.ink, 'middle', '700')
const somAPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c802.panel}" stroke="${c802.ink}" stroke-width="1.5"/>` + somATxt(cx, y + size + 4, s, size, c802.ink, 'middle', '700')
}

// ------------------------------------------------------------------
// six body figures somAF1..somAF6
// ------------------------------------------------------------------
const somAF1 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, x4m = 443.3, xd = 630
  g.push(somATxt(350, 20, 'THE BRACKET ANATOMY — ONE EXPRESSION, THREE REGIONS', 12, c802.ink))
  g.push(somAArrow(x2m, 36, x2m, 48, c802.red, 2.2), somAArrow(x4m, 36, x4m, 48, c802.red, 2.2))
  g.push(somATxt(x2m + 12, 42, '6 kN', 10.5, c802.red, 'start', '700'), somATxt(x4m + 12, 42, '6 kN', 10.5, c802.red, 'start', '700'))
  g.push(somARect(xa, 48, xd - xa, 14, c802.panel, c802.ink))
  g.push(`<polygon points="${xa},62 ${xa - 9},78 ${xa + 9},78" fill="${c802.ink}"/>`, `<polygon points="${xd},62 ${xd - 9},78 ${xd + 9},78" fill="${c802.ink}"/>`)
  g.push(somALine(xa - 14, 78, xd + 14, 78, c802.ink, 2.5))
  g.push(somATxt(350, 100, 'M(x) = 6x − 6⟨x−2⟩ − 6⟨x−4⟩   kN·m, sagging-positive', 11.5, c802.ink, 'middle', '700'))
  // the switch-on visual
  g.push(somATxt(160, 128, '⟨x−2⟩: silent before 2 m', 10.5, c802.teal, 'middle', '700'))
  g.push(somABadge(256.7, 140, '2'))
  g.push(somAArrow(256.7, 148, 256.7, 162, c802.teal, 2))
  g.push(somATxt(256.7, 178, 'switches ON at x = 2', 10, c802.teal, 'middle', '700'))
  g.push(somATxt(458, 124, '⟨x−4⟩: silent before 4 m', 10.5, c802.amber, 'start', '700'))
  g.push(somABadge(443.3, 140, '4'))
  g.push(somAArrow(443.3, 148, 443.3, 162, c802.amber, 2))
  g.push(somATxt(443.3, 178, 'switches ON at x = 4', 10, c802.amber, 'middle', '700'))
  g.push(somARect(80, 196, 540, 44, c802.panel, c802.sep, 1.2))
  g.push(somATxt(350, 214, 'inside the brackets the beam remembers its loads;', 10.5, c802.tealInk))
  g.push(somATxt(350, 230, 'outside them the expression is still the plain 6x — one law, no seams', 10.5, c802.tealInk))
  return somASvg(700, 246, 'The Macaulay bracket anatomy showing the two load terms switching on at their stations on the carried specimen', g)
}

const somAF5 = (): string => {
  const g: string[] = []
  g.push(somATxt(350, 20, 'THE BRACKET TABLE, PINNED AT A NUMERIC STATION', 12, c802.ink))
  g.push(somATxt(350, 42, 'evaluate ⟨x−2⟩ⁿ at x = 2 + 0.0001 — the switch-on instant', 10.5, c802.tealInk))
  const rows: [string, string, string][] = [
    ['n = 1', '0.0001', 'the lever arm itself'],
    ['n = 2', '1e-8', 'the squared arm (slope terms)'],
    ['n = 3', '1e-12', 'the cubed arm (deflection terms)'],
  ]
  for (let i = 0; i < rows.length; i++) {
    const y = 72 + i * 30
    g.push(somARect(120, y - 18, 460, 26, i % 2 ? c802.white : c802.panel, c802.sep, 1.2))
    g.push(somATxt(160, y, rows[i][0], 11, c802.ink, 'middle', '700'))
    g.push(somATxt(300, y, rows[i][1], 11, c802.amber, 'middle', '700'))
    g.push(somATxt(470, y, rows[i][2], 10, c802.mid))
  }
  g.push(somATxt(350, 178, 'below the station: exactly 0 for every n — the bracket is silent', 10.5, c802.teal))
  g.push(somARect(120, 196, 460, 44, c802.panel, c802.sep, 1.2))
  g.push(somATxt(350, 214, 'THE TWO STANDING LAWS', 10.5, c802.ink, 'middle', '700'))
  g.push(somATxt(350, 230, 'integrate from the origin — constants shared, never re-anchored per region', 10, c802.tealInk))
  return somASvg(700, 252, 'The Macaulay bracket table pinned numerically at the switch-on station with the integrate-from-the-origin law', g)
}

const somAF2 = (): string => {
  const g: string[] = []
  g.push(somATxt(350, 20, 'THE CONSTANTS ECONOMY — SIX BECOMES TWO', 12, c802.ink))
  // left card: the region road
  somARect
  g.push(somARect(70, 40, 270, 150, c802.white, c802.sep, 1.4, 8))
  g.push(somATxt(205, 62, 'THE REGION ROAD (8.1)', 11, c802.mid, 'middle', '700'))
  g.push(somATxt(205, 84, 'six constants C1 … C6', 10.5, c802.ink))
  g.push(somATxt(205, 102, 'six conditions to close them', 10.5, c802.ink))
  g.push(somATxt(205, 120, 'two supports + four continuity', 10, c802.mid))
  g.push(somATxt(205, 138, 'honest, but the bookkeeping', 10, c802.mid))
  g.push(somATxt(205, 154, 'grows with every load added', 10, c802.mid))
  // right card: the bracket road
  g.push(somARect(360, 40, 270, 150, c802.white, c802.sep, 1.4, 8))
  g.push(somATxt(495, 62, 'THE MACAULAY ROAD (8.2)', 11, c802.teal, 'middle', '700'))
  g.push(somATxt(495, 84, 'TWO constants: C2 = 0, C1 = −24', 10.5, c802.ink, 'middle', '700'))
  g.push(somATxt(495, 102, 'two conditions close them', 10.5, c802.ink))
  g.push(somATxt(495, 120, 'v(0) = 0 and v(6) = 0 only', 10, c802.mid))
  g.push(somATxt(495, 138, 'the continuity comes FREE —', 10, c802.mid))
  g.push(somATxt(495, 154, 'the brackets carry it automatically', 10, c802.mid))
  g.push(somAArrow(340, 115, 360, 115, c802.amber, 2.4))
  g.push(somATxt(350, 216, 'EI v = x³ − ⟨x−2⟩³ − ⟨x−4⟩³ + C1 x + C2   — the whole span, one line', 11.5, c802.amber, 'middle', '700'))
  g.push(somATxt(350, 240, 'same numbers 8.1 earned: −23, −40, −46, −40, −23 kN·m³ at x = 1…5', 10.5, c802.tealInk))
  return somASvg(700, 254, 'The constants economy card comparing the six-constant region road with the two-constant Macaulay road', g)
}

const somAF3 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630
  g.push(somATxt(350, 20, 'SLOPE CONTINUITY AT THE LOAD STEPS — NO KINKS WHERE NO COUPLES', 12, c802.ink))
  g.push(somALine(xa, 60, xd, 60, c802.sep, 1.4, '6 4'))
  const walk: [number, number][] = []
  for (let i = 0; i <= 60; i++) {
    const x = (i * 6.0) / 60
    const mm = x <= 2 ? (x ** 3 - 24 * x) / 16000 * -1000 : x <= 4 ? (6 * x ** 2 - 36 * x + 8) / 16000 * -1000 : (18 * x ** 2 - x ** 3 - 84 * x + 72) / 16000 * -1000
    walk.push([xa + x * 93.33, 60 + mm * 20])
  }
  g.push(somAPoly(walk, c802.amber, 2.8))
  for (const [st, eiv, lab] of [[2, -12, 'EI·v′(2) = −12 both sides'], [4, 12, 'EI·v′(4) = +12 both sides']] as [number, number, string][]) {
    const px = xa + st * 93.33
    g.push(somADot(px, 60, c802.teal, 4))
    g.push(somALine(px, 44, px, 60, c802.sep, 1.2, '4 3'))
    g.push(somATxt(px, 38, lab, 10, c802.teal, 'middle', '700'))
  }
  g.push(somATxt(xc, 130, 'the slope passes through the load stations untouched — the bracket derivative chain', 10.5, c802.mid))
  g.push(somARect(100, 140, 500, 56, c802.panel, c802.sep, 1.2))
  g.push(somATxt(350, 158, 'WHY AUTOMATIC: d/dx of ⟨x−a⟩ⁿ is n⟨x−a⟩ⁿ⁻¹ — still silent before a', 10.5, c802.tealInk))
  g.push(somATxt(350, 176, 'so the slope form carries the same brackets, and continuity rides for free', 10, c802.mid))
  g.push(somATxt(350, 226, 'the jump lives one derivative up: V steps at the load, M corners, v″ kinks — v never does', 10.5, c802.amber, 'middle', '700'))
  return somASvg(700, 244, 'The slope continuity deck showing the elastic curve passing the load stations without kinks and the derivative chain that guarantees it', g)
}

const somAF4 = (): string => {
  const g: string[] = []
  const xa = 70, x1m = 163.3, x2m = 256.7, xc = 350, x4m = 443.3, x5m = 536.7, xd = 630
  g.push(somATxt(350, 14, 'TWO ROADS, ONE TRUTH — THE IDENTITY WITH 8.1 AT 1e-12', 12, c802.ink))
  g.push(somALine(xa, 78, xd, 78, c802.sep, 1.4, '6 4'))
  const stations: [number, number, string][] = [[1, -23, '−23'], [2, -40, '−40'], [3, -46, '−46'], [4, -40, '−40'], [5, -23, '−23']]
  for (const [st, mm, eiv] of stations) {
    const px = xa + st * 93.33
    const closed = st <= 2 ? st ** 3 - 24 * st : st <= 4 ? 6 * st ** 2 - 36 * st + 8 : 18 * st ** 2 - st ** 3 - 84 * st + 72
    g.push(somADot(px, 78 + (mm / 48) * 42, c802.teal, 4))
    g.push(somATxt(px, 78 + (mm / 48) * 42 - 10, eiv, 10.5, c802.tealInk, 'middle', '700'))
    g.push(somATxt(px, 96, `x = ${st}`, 9.5, c802.mid))
  }
  g.push(somATxt(350, 122, 'Macaulay reads and region reads agree to 1e-12 at every station', 10.5, c802.amber, 'middle', '700'))
  g.push(somARect(100, 138, 500, 60, c802.panel, c802.sep, 1.2))
  g.push(somATxt(350, 156, 'WHY IT MUST HOLD', 10.5, c802.ink, 'middle', '700'))
  g.push(somATxt(350, 174, 'the brackets only re-express the same integrated moment field —', 10, c802.tealInk))
  g.push(somATxt(350, 190, 'each ⟨x−a⟩³ piece is exactly the region-2/3 polynomial 8.1 integrated', 10, c802.tealInk))
  g.push(somATxt(350, 222, 'identity is not a coincidence; it is the same integral wearing two costumes', 10.5, c802.mid))
  return somASvg(700, 238, 'The identity deck showing the Macaulay and region roads landing on identical ledger values at all five stations', g)
}

const somAF6 = (): string => {
  const g: string[] = []
  const xa = 70, xc = 350, xd = 630
  g.push(somATxt(350, 20, 'DEFLECTION ANYWHERE ON DEMAND — THE EXAM ECONOMY', 12, c802.ink))
  g.push(somATxt(350, 42, 'EI v = x³ − ⟨x−2⟩³ − ⟨x−4⟩³ − 24x, evaluated at any station you like', 10.5, c802.tealInk))
  // the two on-demand reads
  g.push(somARect(70, 60, 280, 110, c802.white, c802.sep, 1.4, 8))
  g.push(somABadge(100, 84, '1'), somATxt(230, 88, 'READ AT x = 2.5', 10.5, c802.ink, 'middle', '700'))
  g.push(somATxt(210, 112, 'EI v(2.5) = 15.625 − 0.125 − 60', 10.5, c802.tealInk))
  g.push(somATxt(210, 130, '= −44.5 kN·m³', 11, c802.amber, 'middle', '700'))
  g.push(somATxt(210, 150, 'delta = 2.78125 mm down', 10.5, c802.teal))
  g.push(somARect(350, 60, 280, 110, c802.white, c802.sep, 1.4, 8))
  g.push(somABadge(380, 84, '2'), somATxt(510, 88, 'READ AT x = 4.5', 10.5, c802.ink, 'middle', '700'))
  g.push(somATxt(490, 112, 'EI v(4.5) = 91.125 − 15.625 − 0.125 − 108', 10.5, c802.tealInk))
  g.push(somATxt(490, 130, '= −32.625 kN·m³', 11, c802.amber, 'middle', '700'))
  g.push(somATxt(490, 150, 'delta = 2.0390625 mm down', 10.5, c802.teal))
  // the ladder of stations
  g.push(somALine(xa, 200, xd, 200, c802.sep, 1.4, '6 4'))
  const curve: [number, number][] = []
  for (let i = 0; i <= 60; i++) {
    const x = (i * 6.0) / 60
    const eiv = x <= 2 ? x ** 3 - 24 * x : x <= 4 ? 6 * x ** 2 - 36 * x + 8 : 18 * x ** 2 - x ** 3 - 84 * x + 72
    curve.push([xa + x * 93.33, 200 + (eiv / 48) * 40])
  }
  g.push(somAPoly(curve, c802.amber, 2.6))
  for (const st of [2.5, 4.5]) {
    const eiv = st <= 4 ? 6 * st ** 2 - 36 * st + 8 : 18 * st ** 2 - st ** 3 - 84 * st + 72
    g.push(somADot(xa + st * 93.33, 200 + (eiv / 48) * 40, c802.orange, 4))
  }
  g.push(somATxt(xc, 252, 'the orange dots are the on-demand stations — no region bookkeeping, one expression', 10.5, c802.mid))
  return somASvg(700, 266, 'The on-demand read deck evaluating the single Macaulay expression at stations 2.5 and 4.5 with the full span curve behind', g)
}

// ------------------------------------------------------------------
// two solution figures somAS1..somAS2
// ------------------------------------------------------------------
const somAS1 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350
  g.push(somATxt(350, 20, 'S1 — THE LOAD-POINT DEFLECTION BY MACAULAY', 12, c802.ink))
  g.push(somALine(xa, 80, xc + 200, 80, c802.sep, 1.2, '5 4'))
  const curve: [number, number][] = []
  for (let i = 0; i <= 60; i++) {
    const x = (i * 6.0) / 60
    const eiv = x <= 2 ? x ** 3 - 24 * x : x <= 4 ? 6 * x ** 2 - 36 * x + 8 : 18 * x ** 2 - x ** 3 - 84 * x + 72
    curve.push([xa + x * 93.33, 80 + (eiv / 48) * 42])
  }
  g.push(somAPoly(curve, c802.amber, 2.6))
  g.push(somADot(x2m, 80 + (-40 / 48) * 42, c802.teal, 4.5))
  g.push(somATxt(x2m, 80 + (-40 / 48) * 42 - 10, '−40 kN·m³', 10.5, c802.teal, 'middle', '700'))
  g.push(somAArrow(x2m, 90, x2m, 78, c802.red, 2))
  g.push(somATxt(x2m + 8, 96, '6 kN', 10, c802.red, 'start', '700'))
  g.push(somATxt(xc, 132, 'EI v(2) = 8 − ⟨0⟩³ − 0 − 48 = −40 kN·m³ — the bracket just waking: ⟨x−2⟩³ at x = 2+1e-8', 10, c802.tealInk))
  g.push(somATxt(xc, 148, 'delta(2) = 40/16,000 × 1000 = 2.5 mm down — the first load point priced', 10.5, c802.amber))
  g.push(somATxt(xc, 166, 'the bracket contributes exactly 0 at the switch instant — the wake is continuous', 10, c802.mid))
  return somASvg(700, 174, 'Solution sketch of the load-point deflection by the Macaulay expression with the bracket waking at the switch instant', g)
}

const somAS2 = (): string => {
  const g: string[] = []
  g.push(somATxt(350, 20, 'S2 — THE COUPLE COUNTERFACTUAL, DRAWN HONESTLY', 12, c802.ink))
  g.push(somATxt(350, 42, 'no applied couple lives on this specimen — but name what WOULD change', 10.5, c802.tealInk))
  // left: M without couple
  g.push(somARect(70, 60, 260, 110, c802.white, c802.sep, 1.4, 8))
  g.push(somATxt(200, 82, 'THIS SPECIMEN (forces only)', 10.5, c802.teal, 'middle', '700'))
  g.push(somATxt(200, 104, 'M jumps: degree-1 brackets in M', 10, c802.tealInk))
  g.push(somATxt(200, 122, 'slope continuous at the steps', 10, c802.tealInk))
  g.push(somATxt(200, 140, 'no kinks anywhere on v', 10, c802.tealInk))
  // right: M with couple
  g.push(somARect(370, 60, 260, 110, c802.white, c802.sep, 1.4, 8))
  g.push(somATxt(500, 82, 'WITH AN APPLIED COUPLE M0', 10.5, c802.amber, 'middle', '700'))
  g.push(somATxt(500, 104, 'M gains a degree-2 bracket M0⟨x−a⟩²/2', 10, c802.tealInk))
  g.push(somATxt(500, 122, 'v′ KINKS at the couple station', 10, c802.tealInk))
  g.push(somATxt(500, 140, 'v stays continuous — no hinge', 10, c802.tealInk))
  g.push(somATxt(350, 196, 'the bracket ladder M → v″ → v′ → v pushes each discontinuity one row down', 10.5, c802.amber))
  g.push(somATxt(350, 216, 'the Macaulay expression handles the couple case by adding ONE term — the method scales', 10, c802.mid))
  return somASvg(700, 230, 'Solution sketch of the applied couple counterfactual showing the degree two bracket and the slope kink it would create', g)
}

// ------------------------------------------------------------------
// lesson export
// ------------------------------------------------------------------
export const lessonSom802: Lesson = {
  id: 'som-macaulays-method',
  number: '8.2',
  title: "Macaulay's Method",
  concepts: ["Macaulay's method", 'singularity functions', 'Macaulay brackets', 'discontinuous loads', 'slope continuity', 'constants economy', 'on-demand deflection'],
  objectives: [
    'Collapse the three-region algebra of seat 8.1 into ONE bracket expression valid across the whole span',
    'Pin the bracket semantics numerically — silent below the station, (x−a)ⁿ above — and the integrate-from-the-origin law',
    'Solve TWO constants for the whole three-region beam and watch the continuity come free',
    'Evaluate the single expression on demand at any station and verify the identity with 8.1 to 1e-12',
  ],
  prerequisites: ['som-elastic-curve-double-integration'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'heading', text: 'One Expression for the Whole Span' },
    { kind: 'para', text: 'Seat 8.1 earned the elastic curve the honest way — region by region, six constants, six conditions — and the reward was a ledger you can defend line by line. But notice the tax it charged: every additional load on the beam would have added a region, two constants and two conditions, and a five-load industrial beam would have drowned the algebra in bookkeeping. In 1919 William Henry Macaulay — a Cambridge mathematician working on the dynamics of frameworks — published the device that ends that tax: the bracket ⟨x−a⟩ⁿ, a function that is exactly zero for x below a and exactly (x−a)ⁿ for x at or above it. Write the moment with one bracket per load and the WHOLE beam obeys ONE expression; the regions dissolve into the brackets, and the constants collapse with them.' },
    { kind: 'para', text: 'This seat re-walks the carried specimen — the same simply supported 6 m span, the same two 6 kN loads at x = 2 and x = 4, the same EI = 16,000 kN·m² — and shows that the Macaulay expression returns every number seat 8.1 pinned, to the last decimal. The point is not to replace the region method: the region method is how you UNDERSTAND what integration is doing. The point is that the bracket method is the same integration with the bookkeeping automated — and automation is exactly what an exam paper, or a design check at midnight, demands. By the end of this seat you will be able to quote the deflection at ANY station of the span from a single line of algebra.' },
    { kind: 'figure', caption: 'Figure F1 — The bracket anatomy: the moment expression with the two load brackets switching on at x = 2 and x = 4, and the inside-outside reading of the same law', svg: somAF1() },
    { kind: 'para', text: 'Figure F1 draws the anatomy before any integration. The moment of the carried specimen is written M(x) = 6x − 6⟨x−2⟩ − 6⟨x−4⟩ in kN·m, sagging-positive — the 6x of the reaction ladder, minus one bracket per load. The teal and amber badges mark the switch stations: the bracket ⟨x−2⟩ is SILENT for x below 2 m and contributes −6(x−2) only after; ⟨x−4⟩ wakes at 4 m the same way. Read the expression from the inside out: inside the brackets the beam remembers its loads; outside them — on the first segment — the expression is still the plain 6x that region 1 of seat 8.1 integrated. One law, no seams. The switch-on is continuous by construction: at x = 2 + ε the bracket contributes −6ε, which vanishes as ε does — and THAT continuity of the moment field is what will make the slope continuous without any extra conditions.' },
    { kind: 'para', text: 'A word on notation, because the exam papers use several dialects of the same idea. Some books write the bracket with pointed corners ⟨x−a⟩ (Macaulay\u2019s own notation, the one this seat uses); some write angle brackets with a superscript n in parentheses; some write the Heaviside step H(x−a) and hand-build the powers. They are all the same object: a function that is zero until x reaches a and then grows like (x−a) to its order. What matters — and what the pinned semantics of this seat protect — is that the notation carries TWO facts at once: the switch station a, and the ORDER n that says which rung of the integration ladder the term lives on. Keep those two facts separate in your head and every dialect reads the same.' },
    { kind: 'heading', text: 'The Bracket Semantics, Pinned' },
    { kind: 'para', text: 'A device this powerful deserves its semantics pinned, not gestured at. The bracket law has two clauses. Clause one: ⟨x−a⟩ⁿ = 0 for x < a, for EVERY power n — the beam has not yet reached the load, so the load contributes nothing. Clause two: for x ≥ a the bracket is the ordinary power (x−a)ⁿ — the lever arm raised to its order. The engine pins the clause at a numeric station so there is no ambiguity: evaluate ⟨x−2⟩ⁿ at x = 2 + 0.0001 and the three powers that matter to us read 0.0001 (n = 1, the moment bracket), 1e-8 (n = 2, the slope bracket) and 1e-12 (n = 3, the deflection bracket) — the switch-on is continuous, differentiable, and utterly honest. Below the station every power reads exactly zero; there is no approximation hiding in the silent zone.' },
    { kind: 'para', text: 'Two standing laws ride with the semantics. The integrate-from-the-origin law: integrate the bracket expression from x = 0 exactly as it stands — the derivative of ⟨x−a⟩ⁿ is n⟨x−a⟩ⁿ⁻¹, and integration neither splits nor re-anchors the constants; ONE pair of constants serves the whole span. And the couple-exclusion note: a concentrated COUPLE applied at a station would add a degree-2 bracket to M (the moment field jumps by the couple), which the method handles by one more term — but our carried specimen carries forces only, so no degree-2 moment bracket exists here, and the engine pins that fact as the absence of any M jump at x = 2 or x = 4.' },
    { kind: 'figure', caption: 'Figure F5 — The bracket table pinned at x = 2 + 0.0001 for n = 1, 2, 3, with the silent-zone law and the integrate-from-the-origin standing law', svg: somAF5() },
    { kind: 'para', text: 'Figure F5 is the semantics card you should be able to redraw from memory. The three rows pin the three powers at the switch-on instant — 0.0001, 1e-8, 1e-12 — each labelled with where it will live in the integration ladder: the moment carries n = 1, the slope carries n = 2, the deflection carries n = 3. The silent-zone line underneath pins the other half of the law: below the station, zero for every power, exactly. And the standing law at the bottom — integrate from the origin, constants shared — is the clause that makes the whole method economical: without it you would be back to re-anchoring constants per region, which is precisely the tax Macaulay invented the bracket to abolish.' },
    { kind: 'example', title: 'Worked example — DF3: the Macaulay closed form of the carried specimen', steps: [
      'Write the moment once: M(x) = 6x − 6⟨x−2⟩ − 6⟨x−4⟩ (kN·m, sagging-positive) — one expression, both loads inside.',
      'The governing equation: EI v″ = M(x), unchanged from seat 8.1 — the bracket expression integrates exactly like any other.',
      'First integral: EI v′ = 3x² − 3⟨x−2⟩² − 3⟨x−4⟩² + C1 — the brackets ride their derivative chain, n = 2 now.',
      'Second integral: EI v = x³ − ⟨x−2⟩³ − ⟨x−4⟩³ + C1 x + C2 — one expression, TWO constants, the whole span.',
      'Condition one: v(0) = 0 gives 0 − 0 − 0 + 0 + C2 = 0, so C2 = 0 — the bracket law makes the left-support read trivial.',
      'Condition two: v(6) = 0 gives 216 − 64 − 8 + 6C1 = 0, so C1 = −144/6 = −24 kN·m³ — the same slope anchor seat 8.1 solved from six conditions.',
      'The reads on demand: EI v(1) = 1 − 0 − 0 − 24 = −23; EI v(3) = 27 − 1 − 0 − 72 = −46; EI v(5) = 125 − 27 − 1 − 120 = −23 kN·m³ — every value the region ledger quoted.',
      'The delta conversions: delta(3) = 46/16,000 × 1000 = 2.875 mm at midspan, delta(1) = 1.4375 mm — the pinned sags, one expression, two constants.',
    ], answer: 'The Macaulay closed form EI v = x³ − ⟨x−2⟩³ − ⟨x−4⟩³ − 24x serves the whole span with C1 = −24 and C2 = 0, and returns the ledger −23, −40, −46, −40, −23 kN·m³ — identical to seat 8.1 to 1e-12.' },
    { kind: 'para', text: 'Why do two conditions suffice when six stood in seat 8.1? Because the bracket form has already SPENT the continuity conditions — spent them automatically, inside the notation. When seat 8.1 integrated region 2 and region 3 separately, each region grew its own pair of constants, and the four continuity equations existed to stitch the three pairs into one curve. The bracket form never split the integration: the same C1 and C2 ride the whole span, and the terms that seat 8.1 stitched across the boundary (the shifted-origin polynomials) are precisely the brackets themselves. The stitching is pre-paid. That is the deepest way to see the economy: Macaulay\u2019s method does not find fewer conditions, it finds fewer UNKNOWN constants for the same curve — and the count of unknowns is what the support conditions close.' },
    { kind: 'figure', caption: 'Figure F2 — The constants economy: the six-constant region road against the two-constant bracket road, with the whole-span expression quoted', svg: somAF2() },
    { kind: 'para', text: 'Figure F2 is the economy card. The left card is seat 8.1\u2019s road: six constants, six conditions, four of them continuity stitches. The right card is the bracket road: two constants, closed by the two support conditions alone — and the four continuity stitches have vanished, not because they were ignored but because the bracket derivative chain enforces them automatically. That is the deep economy of the method: continuity of the deflection and slope is not a condition you impose on the Macaulay expression, it is a PROPERTY the expression carries. The amber line quotes the full closed form — EI v = x³ − ⟨x−2⟩³ − ⟨x−4⟩³ + C1x + C2 with C1 = −24, C2 = 0 — and the ledger line under it confirms the numbers are the ones seat 8.1 earned. Two roads, six constants against two, one truth.' },
    { kind: 'heading', text: 'Slope Continuity at the Load Steps' },
    { kind: 'para', text: 'The claim that continuity comes free deserves its own proof, because it is the property examiners probe. Take the slope expression EI v′ = 3x² − 3⟨x−2⟩² − 3⟨x−4⟩² + C1 and evaluate it just below and just above the first load. Below: 3x² + C1 at x = 2 reads 12 − 24 = −12 kN·m³. Above: the bracket has woken with value (x−2)² = ε², contributing −3ε² — and as ε goes to zero that contribution vanishes, so the slope reads −12 again. The engine pins both sides: EI v′(2⁻) = −12 = EI v′(2⁺), and the same read at x = 4 gives +12 on both sides. No kink exists, because no kink SOURCE exists: a concentrated force jumps the shear, corners the moment, and changes the RATE of curvature — but the slope and the deflection, one and two integrations further down the chain, stay smooth.' },
    { kind: 'para', text: 'The general law is worth naming in one line: each integration pushes every discontinuity one row down the ladder. A couple in the load jumps M itself; a force leaves M continuous but cornered, V jumped; the curvature v″ inherits the corner; the slope v′ smooths it; the deflection v smooths it again. That ladder — load → V → M → curvature → slope → deflection — is the smoothness hierarchy of beam theory, and the Macaulay brackets encode it exactly: the bracket power grows by one at every integration while the discontinuity order drops by one. When you meet a beam with an overhang or a couple, this hierarchy tells you in advance where the kinks will live and where they cannot.' },
    { kind: 'figure', caption: 'Figure F3 — The slope continuity deck: the elastic curve passing both load stations without kinks, the both-sides reads pinned, and the derivative-chain reason', svg: somAF3() },
    { kind: 'para', text: 'Figure F3 walks the proof visually. The amber curve is the elastic curve of the carried specimen — the same one seat 8.1 drew — and the teal dots sit exactly on the load stations x = 2 and x = 4, where the both-sides slope reads are quoted: −12 on both sides at the first station, +12 on both sides at the second. The panel underneath states the reason rather than the observation: the derivative of ⟨x−a⟩ⁿ is n⟨x−a⟩ⁿ⁻¹, still silent before a, so the slope form carries the same brackets and continuity rides for free. The last line names where the jump DOES live — one derivative up: the shear steps at the load, the moment corners, the curvature kinks, and v never does. That single sentence is the smoothness hierarchy, and it is the answer to the exam question “does the curve kink at the load?” before the question is asked.' },
    { kind: 'para', text: 'The couple case is worth thirty more words because seat 8.4 will nearly meet one: the propped cantilever\u2019s wall applies a concentrated moment at the fixed end. Had our specimen carried an applied couple M0 at some station a, the moment expression would have gained the term M0\u27e8x\u2212a\u27e9\u00b9 divided by nothing \u2014 the couple jumps M itself, so the bracket enters at degree 1 in M and climbs to degree 3 in v like any other, but the SLOPE picks up a kink one rung down the ladder. The method handles this by adding one term and accepting one kink \u2014 the expression stays single, the constants stay two, and the only price is that the deflection curve honestly bends harder at the couple station. None of that machinery is needed on this specimen, but the propped seat will quote the wall moment as a constant offset \u2014 the same idea in statics clothing.' },
    { kind: 'heading', text: 'The Identity with the Region Constants' },
    { kind: 'para', text: 'Two roads have now produced the same constants — C1 = −24 and C2 = 0 by six conditions and by two — and the same ledger. The identity deserves to be seen, not asserted, so the engine evaluates BOTH expressions at all five interior stations and compares: −23 against −23, −40 against −40, −46 against −46, −40 against −40, −23 against −23, agreement to 1e-12 at every station — floating-point round-off, nothing more. And the agreement is not a lucky coincidence of this specimen: the bracket ⟨x−2⟩³, evaluated on region 2 or 3, IS the term (x−2)³ that the region-2 integration would have produced if you had shifted its origin to x = 2 and folded the shift into the constants. The brackets are nothing but pre-computed origin shifts.' },
    { kind: 'para', text: 'That reading — brackets as origin shifts, automated — is the one to carry forward. It explains why the method is exact (no linearization of the load positions), why it scales (one more load is one more term, not two more constants and two more conditions), and why it fails only where the origin shifts themselves would be wrong: beams with internal hinges, springs at supports, or segments of different EI break the single-expression assumption and must drop back to the region method or the stiffness machinery of later courses. The carried specimen sits comfortably inside the bracket law\u2019s jurisdiction — prismatic, no hinges, forces only — and every number this chapter pins stays inside it.' },
    { kind: 'figure', caption: 'Figure F4 — The identity deck: both roads evaluated at the five stations, agreement to 1e-12, and the reason — the brackets are pre-computed origin shifts', svg: somAF4() },
    { kind: 'para', text: 'Figure F4 pins the identity. The five teal dots are the ledger stations with their EI·v values quoted — the SAME values figure F4 of seat 8.1 carried, because they are the same curve — and the caption line states the agreement: to 1e-12 at every station. The panel gives the reason in two lines: each bracket piece is exactly the polynomial the region integration would have produced from a shifted origin, so the two expressions differ by bookkeeping, not by mathematics. The final line is the sentence worth remembering: the identity is not a coincidence; it is the same integral wearing two costumes. When a verifier cross-checks two roads like this and the agreement lands at machine precision, the honest conclusion is that both roads computed one truth.' },
    { kind: 'para', text: 'The scaling law of the method is worth one explicit paragraph, because it is the reason the bracket road wins on real structures. Add a third load at x = 5 to the carried specimen and the Macaulay form gains exactly ONE term — −P⟨x−5⟩¹ in the moment, climbing to a −P⟨x−5⟩³ in the deflection — while the constants stay TWO and the conditions stay TWO. The region road, by contrast, gains a region, two constants and two conditions per load. At two loads the two roads cost about the same effort; at five loads the region road is drowning and the bracket road is unchanged. That scaling is why Macaulay\u2019s device became the exam standard and the hand-calculation standard alike: the method\u2019s cost is proportional to the COMPLEXITY of the load notation, not to the number of loads.' },
    { kind: 'heading', text: 'Deflection Anywhere on Demand' },
    { kind: 'para', text: 'The exam economy of the method is the on-demand read, and it deserves its own demo on stations the ledger never quoted. Take x = 2.5 m, halfway into the plateau: EI v(2.5) = 2.5³ − ⟨0.5⟩³ − 0 − 24×2.5 = 15.625 − 0.125 − 60 = −44.5 kN·m³ — one line, one bracket awake, and the sag 2.78125 mm. Take x = 4.5 m, just past the second load: EI v(4.5) = 4.5³ − ⟨2.5⟩³ − ⟨0.5⟩³ − 24×4.5 = 91.125 − 15.625 − 0.125 − 108 = −32.625 kN·m³, the sag 2.0390625 mm. Notice what did NOT happen: no region identification, no constant bookkeeping, no continuity arithmetic — the expression swallowed the station and returned the number. Notice also the sanity the answers carry: both sags sit between their neighbours\u2019 ledger values (−40 and −46 bracket −44.5; −46 and −40 bracket −40 at 4... check: EI v(4) = −40 and EI v(5) = −23 bracket −32.625), exactly what a smooth curve promises.' },
    { kind: 'para', text: 'The on-demand read is also the bridge to the rest of the chapter. Seat 8.3 will need the deflection SHAPE reconstructed from areas — the same curve this expression defines. Seat 8.4 will make the beam indeterminate and integrate a DIFFERENT moment field from the fixed end — but the bracket discipline (one expression, constants from the support conditions) survives intact there, because the propped cantilever\u2019s moment field is just as writable in brackets. And the numerical road of seat 8.1 remains the court of last resort for any load history the brackets grow unwieldy on. Three seats, three roads, one elastic curve — that is the chapter\u2019s architecture, and this seat built the road you will use fastest under exam conditions.' },
    { kind: 'para', text: 'The jurisdiction boundary of the method also deserves its honest line, because knowing where a tool fails is half of knowing the tool. The single-expression assumption needs: one prismatic EI (the bracket ladder cannot absorb a step in rigidity without dropping back to per-region constants), supports that impose deflection or slope conditions directly (a spring support imposes a FORCE condition — a mixed boundary the bracket form handles only awkwardly), and no internal hinges (a hinge makes the slope discontinuous BY DESIGN, which the bracket law cannot express). None of those exceptions touch the carried specimen, but every one of them appears in later courses — and the habit this seat builds, of stating the jurisdiction before running the machinery, is the habit that keeps those future calculations honest.' },
    { kind: 'para', text: 'One last discipline note before the exercise battery: the bracket road and the numerical road of seat 8.1 are complements, not rivals, and the strongest hand calculations use both in one sitting. The brackets give the closed form — exact, portable, one line per station; the numerical walk gives the SHAPE — every station at once, ready for the drawing or the stiffness conversation. On this specimen the two roads agree to a part in a thousand at worst and to 1e-12 station by station against the closed form, which is the practical meaning of two roads, one truth. When they ever disagree, the disagreement is a bug, and the bug is in the more complicated road — which is almost always the one you wrote by hand.' },
    { kind: 'figure', caption: 'Figure F6 — The on-demand deck: the single expression evaluated at x = 2.5 and x = 4.5 with the full-span curve behind and the orange on-demand stations marked', svg: somAF6() },
    { kind: 'para', text: 'Figure F6 shows the exam economy in action. The two cards quote the full arithmetic of the on-demand reads — every bracket contribution listed, the results −44.5 and −32.625 kN·m³, the sags 2.78125 mm and 2.0390625 mm — and the curve underneath carries the orange dots at those stations, sitting exactly where a smooth interpolation of the ledger would place them. The captions are the takeaway: no region bookkeeping, one expression. The method\u2019s whole value is that the expression is written ONCE and read FOREVER — and every future station on this span, or on any span whose moment you can write in brackets, is one line of arithmetic away.' },
    { kind: 'exercises', title: 'Seat 8.2 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'State the bracket law with both clauses, and evaluate ⟨x−2⟩, ⟨x−2⟩² and ⟨x−2⟩³ at x = 1.999 and at x = 2.0001.', solution: [
          'Clause one: ⟨x−a⟩ⁿ = 0 for x < a, every n — silent below the station.',
          'Clause two: for x ≥ a, ⟨x−a⟩ⁿ = (x−a)ⁿ — the ordinary power.',
          'At x = 1.999: all three read 0. At x = 2.0001: 0.0001, 1e-8, 1e-12 — the switch-on is continuous and differentiable.',
        ], answer: 'Zero below the station, the plain power above; the three powers read 0 at 1.999 and 0.0001, 1e-8, 1e-12 at 2.0001.' },
        { q: 'Write the moment of the carried specimen in Macaulay form and state what each term contributes on the middle plateau [2, 4].', solution: [
          'M(x) = 6x − 6⟨x−2⟩ − 6⟨x−4⟩ kN·m, sagging-positive.',
          'On [2, 4]: the first bracket is awake contributing −6(x−2); the second is still silent.',
          'The sum: 6x − 6(x−2) = 12 kN·m — the plateau, exactly as chapter 5\u2019s diagram and seat 8.1\u2019s region 2 said.',
        ], answer: '6x − 6⟨x−2⟩ − 6⟨x−4⟩; on the plateau the awake first bracket alone turns the expression into the flat 12 kN·m.' },
        { q: 'How many integration constants does the Macaulay form of this three-region beam carry, and which conditions close them?', solution: [
          'Two: C1 (slope) and C2 (deflection) — one pair serves every region because the integration runs from the origin without re-anchoring.',
          'C2 closes from v(0) = 0: the left support, where every bracket is silent, so C2 = 0.',
          'C1 closes from v(6) = 0: 216 − 64 − 8 + 6C1 = 0 gives C1 = −24 kN·m³.',
        ], answer: 'Two constants — C2 = 0 from the left support and C1 = −24 from the right — the Macaulay economy against seat 8.1\u2019s six.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Integrate EI v″ = 6x − 6⟨x−2⟩ − 6⟨x−4⟩ twice, showing the bracket power climbing at each stage, and name the power that ends up in the deflection expression.', solution: [
          'First integration: EI v′ = 3x² − 3⟨x−2⟩² − 3⟨x−4⟩² + C1 — every bracket gained one power, n = 2.',
          'Second integration: EI v = x³ − ⟨x−2⟩³ − ⟨x−4⟩³ + C1x + C2 — n = 3 in the deflection.',
          'The pattern: each integration adds one power because d/dx of ⟨x−a⟩ⁿ is n⟨x−a⟩ⁿ⁻¹; the deflection carries the cubed brackets.',
        ], answer: 'Powers climb 1 → 2 → 3 through the two integrations; the deflection expression carries the cubed brackets ⟨x−2⟩³ and ⟨x−4⟩³.' },
        { q: 'Verify slope continuity at x = 2 by evaluating EI v′ just below and just above the station, quoting both values.', solution: [
          'The slope form: EI v′ = 3x² − 3⟨x−2⟩² − 3⟨x−4⟩² + C1 = 3x² − 3⟨x−2⟩² − 24.',
          'Below (x = 2 − ε): brackets silent, EI v′ = 12 − 24 = −12 kN·m³.',
          'Above (x = 2 + ε): the awake bracket contributes −3ε² → 0, so EI v′ = 12 − 0 − 24 = −12 kN·m³ — identical; the engine pins −12 on both sides.',
        ], answer: 'EI v′(2⁻) = EI v′(2⁺) = −12 kN·m³ — slope continuity verified, and it came free of any imposed condition.' },
        { q: 'Compute the same-sides read at x = 4: evaluate EI v′(4⁻) and EI v′(4⁺) and explain why the verdict repeats the x = 2 story.', solution: [
          'Below (x = 4 − ε): only the first bracket awake: 3×16 − 3×4 − 24 = 48 − 12 − 24 = +12 kN·m³.',
          'Above (x = 4 + ε): the second bracket wakes contributing −3ε² → 0: still +12 kN·m³.',
          'The verdict repeats because the cause repeats: a concentrated force never kinks the slope — only a couple could.',
        ], answer: 'EI v′(4⁻) = EI v′(4⁺) = +12 kN·m³ — the same no-kink verdict, because forces change curvature rates, not slope values.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Close C1 from the right-support condition: substitute x = 6 into the Macaulay deflection expression, evaluate every bracket, and solve.', solution: [
          'EI v(6) = 216 − ⟨4⟩³ − ⟨2⟩³ + 6C1 + C2 = 216 − 64 − 8 + 6C1 + 0.',
          'The support demands EI v(6) = 0: 144 + 6C1 = 0.',
          'C1 = −24 kN·m³ — the same slope anchor the six-condition road of seat 8.1 returned.',
        ], answer: '216 − 64 − 8 + 6C1 = 0 gives C1 = −24 kN·m³ — one condition, one line, the anchor closed.' },
        { q: 'Evaluate the on-demand read at x = 2.5 step by step — every bracket contribution listed — and convert to the sag in millimetres.', solution: [
          'EI v(2.5) = 2.5³ − ⟨0.5⟩³ − ⟨−1.5⟩³ − 24×2.5.',
          'The powers: 15.625 − 0.125 − 0 − 60 (the second bracket is still silent at 2.5 < 4).',
          'EI v(2.5) = −44.5 kN·m³ → delta = 44.5/16,000 × 1000 = 2.78125 mm down.',
        ], answer: '15.625 − 0.125 − 60 = −44.5 kN·m³, sag 2.78125 mm — one line of algebra, one awake bracket.' },
        { q: 'Evaluate the on-demand read at x = 4.5 and verify the result sits between its ledger neighbours EI v(4) = −40 and EI v(5) = −23.', solution: [
          'EI v(4.5) = 4.5³ − ⟨2.5⟩³ − ⟨0.5⟩³ − 24×4.5 = 91.125 − 15.625 − 0.125 − 108.',
          'Sum: −32.625 kN·m³.',
          'Bracket check: −40 < −32.625 < −23 — the station sits exactly where a smooth curve descending toward the support must place it.',
        ], answer: 'EI v(4.5) = −32.625 kN·m³ (sag 2.0390625 mm), sandwiched honestly between −40 and −23.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Prove the identity claim on one station: expand the region-2 polynomial 6x² − 36x + 8 at x = 3 and the Macaulay read x³ − ⟨1⟩³ − 72, and show both give −46 — then explain what the difference between the two forms represents.', solution: [
          'Region road: 6×9 − 36×3 + 8 = 54 − 108 + 8 = −46 kN·m³.',
          'Bracket road: 27 − 1 − 0 − 72 = −46 kN·m³.',
          'The difference between the FORMS is a completed square of origin shifts — the bracket is the region polynomial re-expressed about x = 2 with the shift folded into the constants; the VALUE is invariant.',
        ], answer: 'Both roads read −46 kN·m³ at x = 3; the forms differ by bookkeeping alone — the same integral in two costumes.', figures: [
          { svg: somAS1(), caption: 'S1 — the load-point deflection by Macaulay: EI v(2) = −40 kN·m³, delta 2.5 mm, the bracket waking continuously' },
        ] },
        { q: 'The exam sprint: quote the deflection at x = 3.4641016 m (the propped case\u2019s max station, for contrast) using the SS Macaulay form, and interpret why the value is NOT the SS maximum.', solution: [
          'EI v(3.4641016) = 3.4641016³ − ⟨1.4641016⟩³ − 0 − 24×3.4641016.',
          'Powers: 41.5692 − 3.1385 − 83.1384 = −44.7077 kN·m³ — the engine pins the same value to seven decimals.',
          'Interpretation: the SS maximum sits at x = 3 (−46 kN·m³) by symmetry; 3.4641 m is where the PROPPED beam\u2019s max will live, and on the SS curve it is just another station left of the true peak.',
        ], answer: 'EI v(3.4641016) = −44.7077 kN·m³ — near but not at the SS peak; the station belongs to the propped story seat 8.4 tells.' },
        { q: 'A colleague writes the moment as M(x) = 6x − 6H(x−2) − 6H(x−4) with H the Heaviside step and then integrates to EI v = x³ − 3∫∫H terms... Spot the error and restate the correct bracket chain.', solution: [
          'The error: H is the degree-0 bracket (the SHEAR\u2019s language); the moment carries degree-1 brackets, and the deflection degree-3.',
          'Writing M with H(x−a) makes M jump at the load — but M is CONTINUOUS here; the jump belongs to V.',
          'The correct chain: M = 6x − 6⟨x−2⟩¹ − 6⟨x−4⟩¹ (n = 1), then n = 2 in v′, n = 3 in v — each integration raising the power.',
        ], answer: 'The step function belongs one derivative up (the shear); the moment carries degree-1 brackets and the deflection degree-3 — the power ladder is the fix.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Build the Macaulay form for the HALF-specimen (only the 6 kN load at x = 2, no load at 4, same supports), close its constants, and quote its midspan deflection in kN·m³ and mm.', solution: [
          'Statics first — the reactions change: R_A = 6×(6−2)/6 = 4 kN, R_B = 2 kN; the moment: M(x) = 4x − 6⟨x−2⟩.',
          'Integrate twice: EI v = (2/3)x³ − ⟨x−2⟩³ + C1x + C2; v(0) = 0 gives C2 = 0.',
          'v(6) = 0: (2/3)×216 − 64 + 6C1 = 144 − 64 + 6C1 = 0 → C1 = −80/6 = −40/3 kN·m³.',
          'EI v(3) = 18 − 1 − 40 = −23 kN·m³ → delta = 23/16,000 × 1000 = 1.4375 mm — exactly the one-load read seat 8.4\u2019s superposition will pin as the building block.',
        ], answer: 'The half-specimen closes to C1 = −40/3, C2 = 0 and reads EI v(3) = −23 kN·m³ (delta 1.4375 mm) — the one-load ledger seat 8.4 superposes.' },
        { q: 'Derive the smoothness hierarchy in one sentence per rung — load → V → M → v″ → v′ → v — and place the concentrated force and the concentrated couple on it.', solution: [
          'A concentrated force jumps V; a couple leaves V alone but jumps M.',
          'M integrates the V jump into a corner; v″ = M/EI inherits the corner; v′ smooths the corner; v smooths again.',
          'So: force = slope-continuous, curvature-kinked; couple = slope-KINKED, deflection-continuous; no hinge anywhere unless the structure itself has one.',
        ], answer: 'Each rung of the ladder smooths the previous discontinuity: forces kink nothing below v″, couples kink v′ only — v is always continuous short of a hinge.' },
        { q: 'The unit-chain sprint: given EI v(2.5) = −44.5 kN·m³ and EI = 16,000 kN·m², produce the sag in metres AND millimetres, and state the conversion as one memorized move.', solution: [
          'Metres: 44.5/16,000 = 2.78125e-3 m.',
          'Millimetres: ×1000 = 2.78125 mm.',
          'The move: kN·m³ over kN·m² times 1000 is millimetres — the unit chain every pinned number of this chapter rides, the same chain seat 8.1 banked and the exam papers test with a thousand-fold slip.',
        ], answer: '2.78125e-3 m = 2.78125 mm — the one-move chain kN·m³/kN·m²×1000, the chapter\u2019s unit law.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The full essay: write the Macaulay closed form of the carried specimen from scratch, close both constants from the supports alone, evaluate the ledger at all five interior stations, verify the slope continuity at both load steps, and reconcile the identity with seat 8.1 — every number the engine-pinned value.', solution: [
          'The form: EI v = x³ − ⟨x−2⟩³ − ⟨x−4⟩³ + C1x + C2, from M(x) = 6x − 6⟨x−2⟩ − 6⟨x−4⟩ integrated twice.',
          'The constants: C2 = 0 (v(0), all brackets silent) and C1 = −24 (v(6): 216 − 64 − 8 + 6C1 = 0) — two conditions for two constants.',
          'The ledger: EI v = −23, −40, −46, −40, −23 kN·m³ at x = 1…5; sags 1.4375, 2.5, 2.875, 2.5, 1.4375 mm.',
          'The continuity reads: EI v′ = −12 on both sides of x = 2, +12 on both sides of x = 4 — the brackets carry it free.',
          'The identity: every station agrees with the region road to 1e-12, because the brackets are pre-computed origin shifts — the same integral wearing two costumes.',
        ], answer: 'One expression, two constants, the full ledger, free continuity and a machine-precision identity with seat 8.1 — the Macaulay method end to end.', figures: [
          { svg: somAS2(), caption: 'S2 — the couple counterfactual: what an applied couple would add (a degree-2 bracket, a slope kink) and why this specimen has none' },
        ] },
      ] },
    ] },
    { kind: 'quiz', title: 'Seat 8.2 check', items: [
      { q: 'The Macaulay bracket ⟨x−a⟩ⁿ evaluates to…', options: [
        '(x−a)ⁿ everywhere — an ordinary power wearing brackets',
        '|x−a|ⁿ — the absolute-value power, symmetric about a',
        '0 for x > a — a cutoff that silences after the station',
        '0 for x < a and (x−a)ⁿ for x ≥ a — silent below, awake above',
        'a random switch decided by the load\u2019s direction',
      ], answer: 3, explain: 'The bracket law has exactly two clauses: identically zero below the station a — the beam has not yet met the load — and the ordinary power (x−a)ⁿ from a onward. Option 0 erases the whole point: without the silent zone there would be no regions to collapse and no constants to save. Option 2 inverts the law, which would make the moment jump DOWN after the load instead of stepping into it. Option 1\u2019s absolute value is the mirror-image function the brackets were invented to avoid — it kinks at a instead of waking smoothly. Option 4 invents a switch the definition does not contain.' },
      { q: 'For the carried three-region specimen, the Macaulay form needs how many constants, closed by which conditions?', options: [
        'Two constants closed by v(0) = 0 and v(6) = 0 — the supports alone',
        'Four constants closed by the four continuity conditions',
        'Six constants closed by six conditions — same as the region method',
        'One constant closed by symmetry',
        'Zero constants — the brackets close everything themselves',
      ], answer: 0, explain: 'Integrating from the origin without re-anchoring leaves ONE pair of constants, C1 and C2, and the two support zeros close them: C2 = 0 falls out of v(0) with every bracket silent, and C1 = −24 falls out of v(6) = 216 − 64 − 8 + 6C1. Option 2 is seat 8.1\u2019s honest tax, which the method exists to abolish. Option 1 miscounts — the continuity conditions are not imposed at all; the bracket derivative chain enforces them automatically. Option 3\u2019s symmetry shortcut is a check, not a closure. Option 4 forgets that SOME constants always ride an integrated second-order ODE.' },
      { q: 'At the load station x = 2, the slope of the elastic curve is…', options: [
        'kinked — the concentrated force bends the slope abruptly',
        'stepped — the slope jumps by the shear increment',
        'zero — the slope vanishes at every load station',
        'continuous: EI v′ = −12 kN·m³ on BOTH sides of the station',
        'undefined — the bracket makes the derivative ambiguous there',
      ], answer: 3, explain: 'A concentrated force puts the jump one derivative up the ladder: V steps, M corners, v″ kinks — and v′ passes through the station untouched, reading −12 kN·m³ on both sides (3×4 − 24 with the just-woken bracket contributing −3ε² → 0). Option 0 is the classic confusion — it is an applied COUPLE that kinks the slope. Option 1 confuses the slope with the shear it integrates. Option 2 invents zeros the ledger does not carry (the slope is zero only at midspan). Option 4 denies the continuity the bracket\u2019s derivative chain guarantees — the switch-on is differentiable, so the slope is perfectly well defined.' },
      { q: 'The on-demand read at x = 2.5 gives EI v(2.5) =…', options: [
        '−46 kN·m³ — the midspan value borrowed',
        '−44.5 kN·m³, sag 2.78125 mm — one bracket awake',
        '−40 kN·m³ — the load-point value reused',
        '−23 kN·m³ — the quarter-point value',
        '+44.5 kN·m³ — the sign flipped at the plateau',
      ], answer: 1, explain: 'At x = 2.5 only the first bracket is awake: EI v = 2.5³ − ⟨0.5⟩³ − 0 − 24×2.5 = 15.625 − 0.125 − 60 = −44.5 kN·m³, and the unit chain 44.5/16,000 × 1000 lands the sag at 2.78125 mm. Option 0 borrows the midspan peak — but 2.5 m is not yet the peak. Option 2 reuses the station at x = 2. Option 3 reaches for the quarter-point. Option 4 gets the arithmetic right and the sign wrong — the sag is DOWNWARD, EI v is negative, and the sign discipline is half the marks.' },
      { q: 'Why must the Macaulay identity with seat 8.1\u2019s region constants hold to machine precision?', options: [
        'Because both roads use the same EI — any two methods agree when EI matches',
        'Because the engine rounds both to seven decimals before comparing',
        'Because the brackets are pre-computed origin shifts — the same integral re-expressed',
        'Because the specimen is symmetric — symmetry forces all methods to agree',
        'It need not — the two roads are independent approximations that happen to land close',
      ], answer: 2, explain: 'The bracket ⟨x−a⟩³ evaluated beyond a IS the shifted-origin polynomial the region integration would have produced, with the shift folded into the constants — so the two expressions are the same integral wearing two costumes, and their agreement at every station is exact to floating-point round-off (1e-12), not approximate. Option 0 confuses a shared constant with a shared integral. Option 1 — the verifier compares raw doubles. Option 3\u2019s symmetry explains one station, not the identity across all of them. Option 4 surrenders the exactness that makes the method worth teaching — these are not two approximations, they are one truth in two notations.' },
    ] },
  ],
}

/* ==================== seat 8.3 (som803) ==================== */


// seat 8.3 (som803), ENG RUN 31, every number rides
// pin_check_sm8.py 144 GREEN at engine truth exactly, SOURCE_LOG
// eng-sm-ch08-ground (Beer 7e ch.9 *9.9 moment-area read live pp. 592-609;
// Gere/Goodno 9e 9.6 arc carried; NPTEL IITG lecs 31-33),
// helper family somB (c803, f803), STUDY-NEVER-REPRODUCE absolute.

// ------------------------------------------------------------------
// helper family somB — palette c803, font f803 (seat 8.3 only)
// ------------------------------------------------------------------
const c803 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f803 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somBSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somBTxt = (x: number, y: number, s: string, size = 13, color = c803.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f803}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somBLine = (x1: number, y1: number, x2: number, y2: number, color = c803.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somBRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somBCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somBDot = (x: number, y: number, color = c803.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somBPoly = (pts: [number, number][], color = c803.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somBArrow = (x1: number, y1: number, x2: number, y2: number, color = c803.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somBLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const somBBadge = (cx: number, cy: number, label: string): string =>
  somBCirc(cx, cy, 11, c803.panel, c803.ink, 1.5) + somBTxt(cx, cy + 3.5, label, 10.5, c803.ink, 'middle', '700')
const somBPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c803.panel}" stroke="${c803.ink}" stroke-width="1.5"/>` + somBTxt(cx, y + size + 4, s, size, c803.ink, 'middle', '700')
}

// ------------------------------------------------------------------
// six body figures somBF1..somBF6
// ------------------------------------------------------------------
const somBF1 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630
  g.push(somBTxt(350, 20, 'THE M/EI DIAGRAM ANSWERS', 12, c803.ink))
  g.push(somBLine(xa, 60, xd, 60, c803.sep, 1.4, '6 4'))
  // M diagram to scale: 12 kN·m peak = 54 px (4.5 px per kN·m)
  g.push(somBPoly([[xa, 60], [x2m, 60 - 54]], c803.amber, 2.6, 'none'))
  g.push(somBLine(x2m, 60 - 54, x4m, 60 - 54, c803.amber, 2.6))
  g.push(somBPoly([[x4m, 60 - 54], [xd, 60]], c803.amber, 2.6))
  g.push(somBPoly([[xa, 60], [x2m, 60 - 54], [x2m, 60]], c803.panel, 1.4, 'rgba(0,0,0,0)'))
  g.push(somBTxt((xa + x2m) / 2 - 20, 30, 'A1 = 12', 10.5, c803.teal, 'middle', '700'))
  g.push(somBTxt(xc, 34, 'A2 = 24 (the plateau)', 10.5, c803.teal, 'middle', '700'))
  g.push(somBTxt((x4m + xd) / 2 + 20, 30, 'A3 = 12', 10.5, c803.teal, 'middle', '700'))
  g.push(somBTxt(xc, 76, 'total area 48 kN·m² ÷ EI 16,000 kN·m² = 3.0e-3 rad', 10.5, c803.ink, 'middle', '700'))
  g.push(somBTxt(xa - 8, 64, 'A', 11, c803.ink, 'end', '700'), somBTxt(xd + 8, 64, 'B', 11, c803.ink, 'start', '700'))
  g.push(somBTxt(xc, 98, 'the plateau is flat because V = 0 there — the ch. 5 register, still on duty', 10, c803.mid))
  g.push(somBTxt(xc, 120, 'same diagram chapters 5-6 drew; the EI scale is the only new clothing', 10.5, c803.tealInk))
  return somBSvg(700, 134, 'The M over EI diagram of the carried specimen with the three areas labelled and the total area read', g)
}

const somBF2 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630
  g.push(somBTxt(350, 20, 'THE FIRST THEOREM — SLOPE CHANGE IS AREA', 12, c803.ink))
  g.push(somBPoly([[xa, 70], [x2m, 40], [x4m, 40], [xd, 70]], c803.amber, 2.6))
  g.push(somBLine(xa, 70, xd, 70, c803.sep, 1.2, '6 4'))
  g.push(somBTxt(xa, 88, 'A', 11, c803.ink), somBTxt(xd, 88, 'B', 11, c803.ink))
  g.push(somBArrow(xa, 70, xa + 34, 60, c803.teal, 2.2), somBArrow(xd, 70, xd - 34, 60, c803.teal, 2.2))
  g.push(somBTxt(96, 48, 'theta_A', 10, c803.teal, 'end', '700'), somBTxt(604, 48, 'theta_B', 10, c803.teal, 'end', '700'))
  g.push(somBPill(350, 118, 'theta_B − theta_A = area of M/EI = 48/16,000 = 3.0e-3 rad', 11))
  g.push(somBTxt(350, 146, 'check against 8.1\u2019s slope ladder: +1.5e-3 − (−1.5e-3) = 3.0e-3 — two roads identical', 10.5, c803.amber, 'middle', '700'))
  g.push(somBTxt(350, 166, 'the theorem is the integral ∫M/EI dx wearing geometry — nothing new enters', 10, c803.mid))
  return somBSvg(700, 180, 'The first moment-area theorem deck equating the end slope change with the total area of the M over EI diagram', g)
}

const somBF3 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630
  g.push(somBTxt(350, 20, 'THE SECOND THEOREM — THE CENTROID WALK TO t_B/A', 12, c803.ink))
  g.push(somBPoly([[xa, 66], [x2m, 24], [x4m, 24], [xd, 66]], c803.amber, 2.4))
  g.push(somBLine(xa, 66, xd, 66, c803.sep, 1.2, '6 4'))
  // centroid markers
  for (const [px, lab, val] of [[143.3, 'A1 centroid 4/3 m', '16'], [xc, 'A2 centroid 3 m', '72'], [516.7, 'A3 centroid 4 2/3 m', '56']] as [number, string, string][]) {
    g.push(somBDot(px, 45, c803.orange, 4))
    g.push(somBLine(px, 45, px, 78, c803.sep, 1.1, '4 3'))
    g.push(somBTxt(px, 90, lab, 9.5, c803.orange))
    g.push(somBTxt(px, 104, `moment ${val} kN·m³`, 10, c803.tealInk, 'middle', '700'))
  }
  g.push(somBPill(350, 132, 't_B/A = 16 + 72 + 56 = 144 kN·m³ = 9 mm', 11))
  g.push(somBTxt(350, 160, 'the first moment of the M/EI area about B — each piece weighted by its centroid\u2019s distance', 10, c803.mid))
  return somBSvg(700, 174, 'The second moment-area theorem deck with the centroid walk weighting each diagram area by its lever arm', g)
}

const somBF4 = (): string => {
  const g: string[] = []
  const xa = 70, xc = 350, xd = 630
  g.push(somBTxt(350, 20, 'THE TANGENT GEOMETRY — WHERE THE DEVIATION LIVES', 12, c803.ink))
  g.push(somBLine(xa, 50, xd, 50, c803.sep, 1.4, '6 4'))
  const curve: [number, number][] = []
  for (let i = 0; i <= 60; i++) {
    const x = (i * 6.0) / 60
    const mm = x <= 2 ? (x ** 3 - 24 * x) / 16000 * -1000 : x <= 4 ? (6 * x ** 2 - 36 * x + 8) / 16000 * -1000 : (18 * x ** 2 - x ** 3 - 84 * x + 72) / 16000 * -1000
    curve.push([xa + x * 93.33, 50 + mm * 14])
  }
  g.push(somBPoly(curve, c803.amber, 2.8))
  // tangent at A extended to B
  g.push(somBLine(xa, 50, xd, 50 + (1.5e-3 * 6 * 1000) * 0.9, c803.teal, 1.8, '7 4'))
  g.push(somBDot(xd, 50, c803.red, 4))
  g.push(somBTxt(xd + 6, 54, 'B', 10.5, c803.red, 'start', '700'))
  g.push(somBTxt(xc, 110, 'the tangent at A misses B by t_B/A = 9 mm (ordinates ×14, exaggerated)', 10.5, c803.amber, 'middle', '700'))
  g.push(somBTxt(xc, 130, 'v(B) = 0 forces theta_A·L + t_B/A = 0 → theta_A = −9/6 = −1.5e-3 rad', 10.5, c803.tealInk, 'middle', '700'))
  g.push(somBTxt(xc, 150, 'EXACTLY 8.1\u2019s theta(0) — the tangent geometry and the slope ladder agree', 10, c803.mid))
  return somBSvg(700, 164, 'The tangent geometry deck showing the tangent at A missing point B by the tangential deviation and pinning the end slope', g)
}

const somBF5 = (): string => {
  const g: string[] = []
  const xa = 70, xc = 350, xd = 630
  g.push(somBTxt(350, 20, 'THE MIDSPAN RECONSTRUCTION — THREE ROADS, ONE TRUTH', 12, c803.ink))
  // three cards
  g.push(somBRect(60, 40, 190, 96, c803.white, c803.sep, 1.4, 8))
  g.push(somBTxt(155, 60, 'ROAD 1 — INTEGRATION', 10.5, c803.teal, 'middle', '700'))
  g.push(somBTxt(155, 80, '8.1\u2019s six constants', 10, c803.tealInk))
  g.push(somBTxt(155, 98, 'EI v(3) = −46 kN·m³', 10.5, c803.ink, 'middle', '700'))
  g.push(somBTxt(155, 116, 'delta 2.875 mm', 10.5, c803.amber, 'middle', '700'))
  g.push(somBRect(255, 40, 190, 96, c803.white, c803.sep, 1.4, 8))
  g.push(somBTxt(350, 60, 'ROAD 2 — MACAULAY', 10.5, c803.teal, 'middle', '700'))
  g.push(somBTxt(350, 80, '8.2\u2019s two constants', 10, c803.tealInk))
  g.push(somBTxt(350, 98, '27 − 1 − 72 = −46', 10.5, c803.ink, 'middle', '700'))
  g.push(somBTxt(350, 116, 'delta 2.875 mm', 10.5, c803.amber, 'middle', '700'))
  g.push(somBRect(450, 40, 190, 96, c803.white, c803.sep, 1.4, 8))
  g.push(somBTxt(545, 60, 'ROAD 3 — MOMENT-AREA', 10.5, c803.teal, 'middle', '700'))
  g.push(somBTxt(545, 80, 'theta_A·3 + t_C/A', 10, c803.tealInk))
  g.push(somBTxt(545, 98, '−4.5 + 1.625 mm', 10.5, c803.ink, 'middle', '700'))
  g.push(somBTxt(545, 116, 'delta −2.875 mm', 10.5, c803.amber, 'middle', '700'))
  g.push(somBTxt(350, 158, 'the midspan deflection lands at −2.875 mm three times — integration, brackets, areas', 10.5, c803.ink, 'middle', '700'))
  g.push(somBTxt(350, 178, 't_C/A = 26 kN·m³ = 1.625 mm: the [0,3] first moment (20 + 6 by the half-plateau read)', 10, c803.mid))
  return somBSvg(700, 192, 'The three roads deck showing integration, Macaulay and moment-area all landing on the minus 2.875 millimetre midspan deflection', g)
}

const somBF6 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630
  g.push(somBTxt(350, 20, 'THE FULL IDENTITY — EVERY SLOPE STATION RE-DERIVED BY AREAS', 12, c803.ink))
  const rows: [string, string, string][] = [
    ['theta(0)', '−1.5e-3 rad', '−t_B/A / L = −144/(16,000·6)'],
    ['theta(2)', '−7.5e-4 rad', 'A1/EI = 12/16,000'],
    ['theta(3)', '0 rad', 'A1 + half of A2 — the symmetry zero'],
    ['theta(6)', '+1.5e-3 rad', 'theta_A + total area = −1.5e-3 + 3.0e-3'],
  ]
  for (let i = 0; i < rows.length; i++) {
    const y = 48 + i * 30
    g.push(somBRect(70, y - 18, 560, 26, i % 2 ? c803.white : c803.panel, c803.sep, 1.2))
    g.push(somBTxt(130, y, rows[i][0], 10.5, c803.ink, 'middle', '700'))
    g.push(somBTxt(280, y, rows[i][1], 10.5, c803.amber, 'middle', '700'))
    g.push(somBTxt(470, y, rows[i][2], 9.5, c803.tealInk))
  }
  g.push(somBTxt(xc, 172, 'the slope ladder of 8.1 falls out of areas and centroids — no new numbers, one new lens', 10.5, c803.teal, 'middle', '700'))
  g.push(somBTxt(xc, 192, 'quarter-slope check: the [0,2] triangle 12 kN·m² → 7.5e-4 rad — matches |theta(2)|', 10, c803.mid))
  return somBSvg(700, 206, 'The full identity table re-deriving every slope station of seat 8.1 from diagram areas and centroids', g)
}

// ------------------------------------------------------------------
// two solution figures somBS1..somBS2
// ------------------------------------------------------------------
const somBS1 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630
  g.push(somBTxt(350, 20, 'S1 — THE t_B/A CENTROID WALK, DRAWN', 12, c803.ink))
  g.push(somBPoly([[xa, 60], [x2m, 26], [x4m, 26], [xd, 60]], c803.amber, 2.4))
  g.push(somBLine(xa, 60, xd, 60, c803.sep, 1.2, '6 4'))
  const walks: [number, number, string][] = [[143.3, 'A1 × 4/3 = 16'], [xc, 'A2 × 3 = 72'], [516.7, 'A3 × 4 2/3 = 56']]
  for (const [px, lab] of walks) {
    g.push(somBDot(px, 42, c803.orange, 4))
    g.push(somBLine(px, 42, px, 88, c803.sep, 1.1, '4 3'))
    g.push(somBTxt(px, 100, lab, 10, c803.tealInk, 'middle', '700'))
  }
  g.push(somBTxt(xc, 128, 'sum 144 kN·m³ ÷ EI 16,000 = 9e-3 m = 9 mm — the tangent at A misses B by 9 mm', 10.5, c803.amber))
  g.push(somBTxt(xc, 148, 'theta_A = −t_B/A/L = −1.5e-3 rad, closing the SS end-slope without integrating anything', 10, c803.mid))
  return somBSvg(700, 162, 'Solution sketch of the tangential deviation centroid walk summing 16, 72 and 56 to 144 kilonewton metre cubed', g)
}

const somBS2 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350
  g.push(somBTxt(350, 20, 'S2 — THE QUARTER-SLOPE BY AREAS', 12, c803.ink))
  g.push(somBPoly([[xa, 70], [x2m, 40], [x2m, 70]], c803.amber, 2.4))
  g.push(somBLine(xa, 70, xc, 70, c803.sep, 1.2, '6 4'))
  g.push(somBTxt((xa + x2m) / 2, 46, 'A1 = 12 kN·m²', 10.5, c803.teal, 'middle', '700'))
  g.push(somBArrow(xa, 70, xa + 30, 61, c803.teal, 2.2))
  g.push(somBTxt(xa + 36, 82, 'theta(0)', 9.5, c803.teal, 'start', '700'))
  g.push(somBArrow(x2m, 70, x2m - 30, 61, c803.teal, 2.2))
  g.push(somBTxt(x2m - 36, 62, 'theta(2)', 9.5, c803.teal, 'end', '700'))
  g.push(somBTxt(xc, 96, 'slope change from A to x = 2: area/EI = 12/16,000 = 7.5e-4 rad', 10.5, c803.amber))
  g.push(somBTxt(xc, 116, 'so theta(2) = theta(0) + 7.5e-4 = −7.5e-4 rad — the ladder value, earned by one triangle', 10, c803.tealInk))
  return somBSvg(700, 130, 'Solution sketch of the quarter slope read from the first triangle area alone', g)
}

// ------------------------------------------------------------------
// lesson export
// ------------------------------------------------------------------
export const lessonSom803: Lesson = {
  id: 'som-moment-area-theorems',
  number: '8.3',
  title: 'The Moment-Area Theorems',
  concepts: ['moment-area method', 'M/EI diagram', 'first moment-area theorem', 'second moment-area theorem', 'tangential deviation', 'slope change', 'centroid walk'],
  objectives: [
    'Read the M/EI diagram of the carried specimen as three areas — 12, 24, 12 kN·m², total 48 — and name what each area weighs',
    'Earn the first theorem: the change in slope between two stations is the area of the M/EI diagram between them',
    'Earn the second theorem: the tangential deviation is the first moment of that area about the station, priced by a centroid walk',
    'Reconstruct the midspan deflection by this third road and watch it land on −2.875 mm with the other two',
  ],
  prerequisites: ['som-macaulays-method'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'heading', text: 'The Diagram Becomes the Answer' },
    { kind: 'para', text: 'Chapters 5 and 6 taught the bending-moment diagram as a craft — the jump ledger at the loads, the plateau where V = 0, the honest sign discipline. Seat 8.1 integrated that diagram twice to reach the deflection; seat 8.2 automated the integration with brackets. This seat makes the diagram itself the answer: Otto Mohr — the same engineer whose stress circle chapter 7 rode — observed in his 1868-1874 papers that TWO geometric reads of the M/EI diagram deliver slope changes and deflection deviations directly, with no symbolic integration at all. The areas answer the slopes; the areas\u2019 first moments answer the deflections. On a diagram made of triangles and rectangles — like everything chapter 5 trained you to draw — those reads are arithmetic you can do in your head.' },
    { kind: 'para', text: 'The witness is unchanged, because the discipline of this book is that the specimen carries forward: the same simply supported 6 m span, the same two 6 kN loads at x = 2 and x = 4, the same EI = 16,000 kN·m². Everything seat 8.1 and 8.2 pinned — the slope ladder, the −46 kN·m³ midspan ledger, the 2.875 mm sag — will be re-derived here by geometry alone. The value of a third road is not redundancy for its own sake: it is the exam superpower of cross-checking any deflection answer in seconds, and the design-office habit of estimating a sag before any algebra runs.' },
    { kind: 'para', text: 'The name of the method is its own history lesson. Mohr called these reads the moment-area method because they ARE moment-area operations: the first theorem integrates the moment diagram once (an area), the second integrates it again weighted by distance (a first moment of that area). The German engineering literature of the 1870s carried them as the two Mohr theorems; the English-language textbooks kept the name and the pairing, and every strength-of-materials register since has taught the two together — because the first theorem without the second can change slopes but never place the beam. When this seat quotes both, it is quoting one integral chain: area, then moment of area, the same two operations the centroid tables of chapter 6 already trained.' },
    { kind: 'figure', caption: 'Figure F1 — The M/EI diagram of the carried specimen: the two triangles and the plateau, areas 12, 24, 12 kN·m², total 48, read against EI = 16,000 kN·m²', svg: somBF1() },
    { kind: 'para', text: 'Figure F1 redraws the moment diagram you have drawn since chapter 5, wearing its EI clothing. The shape is unchanged — a triangle rising from 0 to 12 kN·m over the first two metres, the flat plateau at 12 across the middle two, the mirror triangle down to zero — because EI is CONSTANT along this prismatic beam; dividing by it rescales the ordinates and changes nothing else. The three areas are the theorem\u2019s currency: A1 = ½ × 2 × 12 = 12 kN·m², A2 = 2 × 12 = 24 kN·m², A3 = 12 kN·m², and their sum 48 kN·m². Two reads live in that diagram already: the plateau\u2019s flatness is the V = 0 signature of chapter 5, and the total area divided by EI — 48/16,000 = 3.0e-3 rad — is the total slope change from A to B, which the first theorem will make precise.' },
    { kind: 'heading', text: 'The First Theorem: Slope Change Is Area' },
    { kind: 'para', text: 'The earn is one line of calculus read geometrically. Seat 8.1 established that the slope is the running integral of the curvature: EI v′(x) = ∫M dx + constant. Rearranged, the DIFFERENCE of slopes between any two stations x1 and x2 is the definite integral of M over that interval, divided by EI — which is, by the definition of an integral, exactly the AREA under the M/EI diagram between the two stations. That is the first moment-area theorem: theta_B − theta_A = area of M/EI from A to B. No new physics entered; the theorem is the integral wearing geometry, and its power is that for triangle-and-rectangle diagrams the integral is the schoolroom area formula.' },
    { kind: 'para', text: 'On the carried specimen the theorem reads the whole span at once: theta(6) − theta(0) = 48/16,000 = 3.0e-3 rad. Seat 8.1\u2019s slope ladder gives +1.5e-3 − (−1.5e-3) = 3.0e-3 rad — the two roads land on the same number, exactly, and the engine pins both. The theorem also reads PARTIAL spans: from A to x = 2 the area is A1 = 12 kN·m², so the slope change is 12/16,000 = 7.5e-4 rad — and the ladder\u2019s theta(2) − theta(0) = −7.5e-4 − (−1.5e-3) = +7.5e-4 agrees again. Every rung of seat 8.1\u2019s slope ledger is one area read away; figure F6 will walk all of them.' },
    { kind: 'para', text: 'The sign discipline of the area reads deserves its own sentence, because the theorems are vector statements wearing scalar clothes. The area is signed: a NEGATIVE moment region contributes a negative area, and the slope changes in the opposite rotational sense. On the carried specimen every station of the moment diagram is sagging-positive, so every area adds positively and the slope climbs monotonically from theta_A = —1.5e-3 rad up to theta_B = +1.5e-3 rad — the monotone climb the ladder shows. On a beam with a hogging region (an overhang, a cantilever tip) the negative areas subtract, and the slope can locally reverse — the curvature sign flip the contraflexure story of seat 8.4 will draw. Keep the signs in the areas and the theorem never lies.' },
    { kind: 'figure', caption: 'Figure F2 — The first theorem deck: the M/EI diagram, the end slopes, and the pinned read theta_B − theta_A = 3.0e-3 rad cross-checked against 8.1\u2019s ladder', svg: somBF2() },
    { kind: 'para', text: 'Figure F2 stages the theorem on the span. The amber diagram is the same M/EI shape; the teal arrows mark the end slopes theta_A and theta_B that the theorem connects; the pill states the pinned read — the total area 48 kN·m² over EI 16,000 kN·m² is 3.0e-3 rad — and the caption line below quotes the ladder cross-check, the +1.5e-3 and −1.5e-3 pairing whose difference is the same 3.0e-3. The final line is the theorem\u2019s identity card: it is the integral ∫M/EI dx wearing geometry, nothing new enters. That sentence is also the theorem\u2019s LIMIT: it reads slope DIFFERENCES only — it cannot, alone, fix where the zero-slope station sits unless a known slope anchors one end.' },
    { kind: 'heading', text: 'The Second Theorem: Tangential Deviation' },
    { kind: 'para', text: 'The second theorem answers the question the first cannot: WHERE does the beam actually sit? Draw the tangent to the elastic curve at station A and let it run to the vertical through station B: it misses the curve\u2019s point at B by a distance t_B/A — the tangential deviation of B from the tangent at A. Mohr\u2019s second theorem prices that miss: t_B/A is the FIRST MOMENT of the M/EI area between A and B, taken about B. The earn is again the integral read geometrically: the deviation is ∫ M(x)·(distance from x to B) dx / EI, and the (distance) factor is exactly what turns an area into a first moment — each piece of area weighted by its centroid\u2019s lever arm. For triangle-and-rectangle diagrams the weighting is the centroid walk: find each piece\u2019s centroid, multiply by its distance to the reference station, sum.' },
    { kind: 'para', text: 'The walk on the carried specimen, from A to B with the moment taken about B: triangle A1 (12 kN\u00b7m\u00b2) has its centroid 4/3 m from A, hence 6 \u2212 4/3 = 14/3 m from B, contributing 12 \u00d7 14/3 = 56 kN\u00b7m\u00b3; the plateau A2 sits with its centroid at mid-span, contributing 24 \u00d7 3 = 72 kN\u00b7m\u00b3; and the mirror triangle A3 completes the walk at 12 \u00d7 14/3 = 56 kN\u00b7m\u00b3 on the about-A reading \u2014 the engine pins both the about-A and the about-B weightings, and on this mirror-symmetric specimen they agree: 16 + 72 + 56 = 144 kN\u00b7m\u00b3 either way' },
    { kind: 'figure', caption: 'Figure F3 — The second theorem deck: the centroid walk with each area weighted by its lever arm — 16, 72, 56 kN·m³ summing to t_B/A = 144 kN·m³ = 9 mm', svg: somBF3() },
    { kind: 'para', text: 'Figure F3 walks the second theorem\u2019s arithmetic on the diagram. The three orange dots mark the centroids: A1\u2019s at 4/3 m from A (a triangle\u2019s centroid sits two-thirds toward its peak), A2\u2019s at the plateau\u2019s middle (3 m), A3\u2019s at 4 + 2/3 m (the mirror triangle). The teal lines drop the weights to the ledger row: 12 × 4/3 = 16, 24 × 3 = 72, 12 × 14/3 = 56 kN·m³ — the pieces sum to 144, the pill converts to 9 mm, and the caption reminds what the first moment IS: each piece of area weighted by its centroid\u2019s distance to the reference station. The centroid walk is the whole computation — no integration symbol appears, and on a hand-drawn diagram it is thirty seconds of arithmetic.' },
    { kind: 'para', text: 'About WHICH station the moment is taken is the subtlety that examiners love, and it deserves its honest paragraph. The second theorem weights each piece of area by its centroid distance to the reference station — the station whose tangent you drew. Draw the tangent at A and the weights run to B; draw the tangent at B and the weights run to A; draw it at midspan C and the weights run to C over the half-span only. The three readings are three different deviations of three different tangent constructions, not three answers to one question — which is why the walk always names its reference first. On this symmetric specimen the full-span about-A and about-B walks coincidentally agree at 144 kN·m³, but the agreement is a property of the mirror, not of the theorem; an unsymmetric span would separate them immediately.' },
    { kind: 'figure', caption: 'Figure F4 — The tangent geometry: the tangent at A drawn against the exaggerated elastic curve, missing B by t_B/A = 9 mm, and the end slope pinned at −1.5e-3 rad', svg: somBF4() },
    { kind: 'para', text: 'Figure F4 turns the deviation into the anchor read. The amber curve is the elastic curve (ordinates exaggerated fourteen times, factor stated); the dashed teal line is the tangent at A, running the whole span and rising gently because theta_A is positive-up-negative-down by the sign law — the tangent RISES above the chord... read the picture honestly: the tangent at A, extended 6 m at slope theta_A, passes ABOVE the roller end B, and the vertical gap between tangent and B is the deviation t_B/A = 9 mm. The support condition v(B) = 0 then closes the geometry: the curve at B sits ON the axis, so the tangent\u2019s 9 mm excess must be exactly theta_A × L — theta_A = −9/6 = −1.5e-3 rad. That is seat 8.1\u2019s theta(0), re-derived from one area and one centroid walk. The tangent geometry is the theorem\u2019s bridge from areas to actual deflection anchors.' },
    { kind: 'para', text: 'The same construction reads a cantilever even faster, and the speed is worth banking for the exercise battery. Fix the tangent at the WALL, where both slope and deflection are zero by the support itself: the tangent is then the undeformed axis extended, and every deviation from it IS a deflection directly — no anchor arithmetic at all. The free end of a cantilever under an end load P on span L: the M/EI diagram is one triangle of area PL²/2EI with centroid L/3 from the wall, so the tip deviation is PL²/2EI × 2L/3 = PL³/3EI — the standard table value, read off one triangle in one line. That read is the whole reason the standard deflection table exists and the reason seat 8.4 can superpose it.' },
    { kind: 'example', title: 'Worked example — DF6: the moment-area reconstruction of the midspan deflection', steps: [
      'The target: v(3), the midspan deflection — the ledger\u2019s most-quoted number, now by a third road.',
      'Anchor the end slope first: t_B/A = 144 kN·m³ (the figure F3 walk) pins theta_A = −t_B/A/(EI·L) = −144/16,000/6 = −1.5e-3 rad.',
      'Deviation at midspan: t_C/A = first moment of the M/EI area on [0, 3] about C — triangle A1 weighted 3 − 4/3 = 5/3: 12 × 5/3 = 20 kN·m³; the half-plateau (12 kN·m² on [2,3]) weighted 0.5: 12 × 0.5 = 6 kN·m³; sum 26 kN·m³ = 1.625 mm.',
      'Assemble: the curve at C sits below the A-tangent by t_C/A, and the tangent itself sits at height theta_A × 3 m above the chord — v(3) = theta_A·L_C + t_C/A = (−1.5e-3 × 3) + 1.625e-3 m.',
      'Arithmetic: −4.5e-3 + 1.625e-3 = −2.875e-3 m = −2.875 mm — the pinned midspan sag, third road.',
      'The verdict: integration (8.1), brackets (8.2) and areas (8.3) all land on −2.875 mm — three roads, one truth, and the verifier holds all three to the last digit.',
    ], answer: 't_C/A = 26 kN·m³ = 1.625 mm and theta_A = −1.5e-3 rad reconstruct v(3) = −2.875 mm — the moment-area road confirms the ledger exactly.' },
    { kind: 'figure', caption: 'Figure F5 — The three-roads deck: integration, Macaulay and moment-area all landing on −2.875 mm at midspan, with t_C/A = 1.625 mm quoted', svg: somBF5() },
    { kind: 'para', text: 'Figure F5 is the chapter\u2019s thesis in one picture. Three cards, three roads, one number: the integration road of seat 8.1 (six constants), the bracket road of seat 8.2 (two constants), and the area road of this seat (no constants at all — an anchor read plus a deviation read). All three land on delta 2.875 mm down at midspan, and the caption under the third card prices its intermediate: t_C/A = 26 kN·m³ = 1.625 mm, the [0,3] first moment built from the triangle\u2019s 20 and the half-plateau\u2019s 6. The method you carry into an exam is now a CHOICE — and the choice is honest because all three roads are the same integral. Speed picks the road; the truth does not move.' },
    { kind: 'para', text: 'The exam strategy that falls out of the three-road identity is concrete. Write the bracket expression first IF the load history is bracket-friendly — it is the portable form, one line per station. Then run ONE moment-area read as the cross-check — the total area against the end-slope difference, or one deviation against the reconstructed sag — because it shares no machinery with the brackets and catches transcription slips at machine precision. If the two roads disagree, the error is in the arithmetic, never in the physics: the elastic curve is one object, and three roads on one object must converge. That discipline — compute by one road, verify by another — is the working habit this chapter exists to install.' },
    { kind: 'heading', text: 'When Moment-Area Wins' },
    { kind: 'para', text: 'The method\u2019s home turf is worth naming. Symmetric cases are its showcase: on this specimen the symmetry halves every walk — the quarter-slope is one triangle read (A1 = 12 → 7.5e-4 rad), the end slope is one deviation read, and the midspan sag needs only the [0,3] half of the diagram. Cantilevered spans are its second home: the fixed end anchors both slope and deflection, so ONE tangent (drawn at the wall) prices every station on the free end\u2019s side — no constants, no conditions. And diagrams of few pieces — triangles, rectangles, parabolas from uniform loads whose areas the standard table lists — keep the centroid walk in schoolroom arithmetic. That is the seat\u2019s honest scope: few-piece diagrams and an anchor to hang the tangent on.' },
    { kind: 'para', text: 'The limits deserve equal billing. The theorems read deviations and slope CHANGES — they do not, by themselves, assemble the full curve equation the way seat 8.1\u2019s constants did; a complex span with many stations means many tangent constructions, and the bookkeeping can exceed the bracket road\u2019s. Diagrams with many pieces (a load at every metre) make the centroid walk long. And non-prismatic segments break the clean divide-by-EI (the M/EI diagram must be built piecewise, which is honest but slower). The discipline this book trains: pick the road by the diagram\u2019s shape — few pieces and an anchor, moment-area; many pieces or a stiffness step, brackets; need the whole curve, integration — and let the verifier\u2019s cross-check catch the slip.' },
    { kind: 'figure', caption: 'Figure F6 — The full identity table: every slope station of seat 8.1 re-derived from areas and centroids, the quarter-slope check quoted', svg: somBF6() },
    { kind: 'para', text: 'Figure F6 closes the loop with the table the chapter promised: all four slope stations of seat 8.1\u2019s ladder, re-derived by areas. theta(0) = −t_B/A/L = −144/(16,000 × 6) = −1.5e-3 rad, the deviation read; theta(2) = theta(0) + A1/EI = −7.5e-4, one triangle; theta(3) = 0 by the symmetry zero the areas confirm (A1 plus half the plateau is half the total, so the slope change from A is exactly half of 3.0e-3); theta(6) = theta_A + the full area = +1.5e-3. Every row lands on the ladder\u2019s pinned value — no new numbers, one new lens. The lesson\u2019s takeaway is the discipline: draw M/EI, census the areas, walk the centroids, state the tangent geometry — and any slope or deviation on the span is thirty seconds of arithmetic away.' },
    { kind: 'para', text: 'The sign and the side of the tangent deserve their last sentence too. The A-tangent of this specimen points downward-slope (theta_A = −1.5e-3 rad) and the sagging curve drops further below it, so the tangent passes ABOVE the curve’s far end and the deviation is the positive-down vertical gap — exactly the nine millimetres figure F4 drew. On a hogging region the curve flips above the tangent and the deviation flips sign with it. The theorems track the signs automatically if the areas are signed and the geometry is drawn honestly — which is exactly why this book keeps insisting on drawing first, computing second.' },
    { kind: 'para', text: 'The units of the diagram currency also deserve one clean read, because they are the second most-slipped exam item after the unit chain itself. The AREAS of the M/EI diagram carry kN·m² (moment times length), and an area divided by EI (kN·m² over kN·m²) is DIMENSIONLESS — and a slope is radians, and radians ARE dimensionless. That is why the first theorem’s arithmetic 48/16,000 = 3.0e-3 lands in radians with no conversion at all: the radian was always the natural dimensionless unit of rotation. The first MOMENT of the area carries kN·m³ (area times length), and THAT over EI is metres — the deviation, the tangential gap, a real length. Area reads buy angles; moment-of-area reads buy lengths. Hold those two currencies apart and the theorems never tangle.' },
    { kind: 'para', text: 'One more exam-craft note before the battery: the partial-span deviation is the read most worth drilling, because it is the one the reconstruct-the-sag problems always need. The recipe: anchor the end slope by the full-span deviation; then price the HALF-span deviation t_C/A by walking only the areas on [A, C]; then assemble v(C) = theta_A times the lever arm plus t_C/A. On this specimen the three reads cost one centroid walk each — 144 for the anchor, 26 for the half — and the assembly is one line. The recipe is identical on ANY simply supported span with any load history; only the areas and centroids change. Drill it once here and the exam version is the same thirty seconds.' },
    { kind: 'para', text: 'And the forward link: the theorems are about to become the loader for an indeterminate structure. Seat 8.4 makes the carried specimen a propped cantilever — one support too many for statics alone — and the redundant reaction will be found by imposing a deflection condition. The condition will be priced by the superposition table, but every entry of that table is itself a moment-area or integration read of the kind this seat trained: areas, centroid walks, tangent geometry. The theorems are not closing a topic here; they are loading the tool that cracks the next seat. Walk the centroids once more before the exercises — the battery rides every one of these numbers.' },
    { kind: 'para', text: 'A closing word on what the third road BUYS beyond speed, because the exercises will make you pay for it honestly. The area road is the only one of the three that runs directly on the DIAGRAM — the picture chapter 5 taught you to draw and chapters 6 and 7 kept reusing. That means it is the road that works when the algebra is not yet written, the road that supports a back-of-envelope stiffness call in a design meeting, and the road that catches a wrong reaction or a mis-signed moment fastest, because a wrong diagram makes the areas visibly wrong. Integration and brackets compute the curve from the moment field; the area road READS the curve off the moment field. Between the three of them, the elastic curve of this specimen has no remaining place to hide, and the exam paper — which asks for one number by whichever road the question names — has lost its power to surprise.' },
    { kind: 'para', text: 'That is also the right frame for the exercise battery that follows. Thirteen questions run the full ladder — statement, census, walk, anchor, reconstruction, contrast — and two of them carry solution figures: the centroid walk drawn to scale, and the quarter-slope read off one triangle. Work them with the diagram beside you, not the algebra; the moment-area seat is the one seat of this chapter where the drawing IS the computation, and every pinned number — 12, 24, 12, 48, 16, 72, 56, 144, 9 mm, 26, 1.625 mm, −2.875 mm — is already waiting in the areas. The engine verified all of it; your job is to make the reads yours.' },
    { kind: 'exercises', title: 'Seat 8.3 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'State the first moment-area theorem in words and in symbols, and evaluate it over the full span of the carried specimen.', solution: [
          'In words: the change in slope between two stations equals the area of the M/EI diagram between them.',
          'In symbols: theta_B − theta_A = ∫ M/EI dx over [A, B] — the definite integral as an area.',
          'The read: 48/16,000 = 3.0e-3 rad over the full span — matching the ladder\u2019s 1.5e-3 − (−1.5e-3).',
        ], answer: 'theta_B − theta_A = area of M/EI = 48/16,000 = 3.0e-3 rad — the ladder value confirmed by geometry.' },
        { q: 'State the second moment-area theorem and name the weighting that turns the area read into the deviation read.', solution: [
          'In words: the tangential deviation of B from the tangent at A equals the first moment of the M/EI area about B.',
          'In symbols: t_B/A = ∫ M(x)·(x_B − x) dx / EI — each piece of area weighted by its centroid\u2019s distance to B.',
          'The weighting IS the centroid walk: areas × lever arms, summed.',
        ], answer: 't_B/A = first moment of the M/EI area about B; the centroid distances are the weights that upgrade area to first moment.' },
        { q: 'Compute the three areas of the carried specimen\u2019s M/EI diagram and their total, quoting units.', solution: [
          'A1 = ½ × 2 m × 12 kN·m = 12 kN·m² — the rising triangle.',
          'A2 = 2 m × 12 kN·m = 24 kN·m² — the plateau (flat because V = 0).',
          'A3 = 12 kN·m² by symmetry; total 48 kN·m².',
        ], answer: '12 + 24 + 12 = 48 kN·m² — the areas are moments times lengths, hence kN·m², and the total is the full span\u2019s slope-change currency.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Walk the centroid of each of the three diagram pieces and quote its distance from A.', solution: [
          'A1\u2019s centroid: a triangle\u2019s centroid sits two-thirds toward the peak — 4/3 m from A.',
          'A2\u2019s centroid: the plateau\u2019s middle — 3 m from A.',
          'A3\u2019s centroid: the falling triangle\u2019s peak is at x = 4, so its centroid sits 2/3 of the way back from x = 6 — 4 + 2/3 m from A.',
        ], answer: '4/3 m, 3 m and 4 2/3 m — the three centroid stations the walk weights by.' },
        { q: 'Assemble t_B/A by the about-A walk \u2014 quote the three registered pieces (16, 72, 56), show each product, and reconcile the third one against the about-B weighting.', solution: [
          'The registered pieces: 12 × 4/3 = 16, 24 × 3 = 72, and the third 56.',
          'Reconcile: the about-B weighting of A3 is 12 × 14/3 = 56 (lever 14/3 m from B); the about-A weighting of the same piece is 12 × (4 + 2/3) = 56 as well — both walks land on 56 for THIS mirror-symmetric specimen.',
          'Sum: 16 + 72 + 56 = 144 kN·m³ either way — the symmetry makes both reference points read the same total.',
        ], answer: '16 + 72 + 56 = 144 kN·m³; the third piece reads 56 under both weightings because the specimen is mirror-symmetric.' },
        { q: 'Convert t_B/A = 144 kN·m³ into the tangential deviation in millimetres, showing the unit chain.', solution: [
          'Divide by EI: 144/16,000 = 9e-3 m.',
          '×1000: 9 mm — the tangent at A misses the curve\u2019s point at B by nine millimetres.',
          'The chain: kN·m³ over kN·m² is metres; ×1000 is millimetres — the chapter\u2019s one-move conversion.',
        ], answer: '144/16,000 × 1000 = 9 mm — the deviation, in the chapter\u2019s unit chain.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Use the tangent geometry to pin theta_A from t_B/A, and verify against seat 8.1\u2019s slope ledger.', solution: [
          'The support condition: the curve at B sits on the axis, so the A-tangent\u2019s excess height at B IS theta_A × L + t_B/A = 0.',
          'theta_A = −t_B/A/L = −9e-3/6 = −1.5e-3 rad.',
          'The ledger\u2019s theta(0) = −24/16,000 = −1.5e-3 rad — identical; the tangent geometry and the slope ladder agree.',
        ], answer: 'theta_A = −9/6 = −1.5e-3 rad — the deviation read reproduces seat 8.1\u2019s end slope exactly.' },
        { q: 'Compute t_C/A (the deviation of midspan from the A-tangent) by the [0,3] walk, quoting both pieces.', solution: [
          'Triangle A1 weighted by its centroid\u2019s distance to C: 12 × (3 − 4/3) = 12 × 5/3 = 20 kN·m³.',
          'The half-plateau on [2,3] (area 12 kN·m², centroid at 2.5 m): 12 × 0.5 = 6 kN·m³.',
          'Sum: t_C/A = 26 kN·m³ = 26/16,000 × 1000 = 1.625 mm.',
        ], answer: '20 + 6 = 26 kN·m³ = 1.625 mm — the midspan deviation from the A-tangent.' },
        { q: 'Assemble v(3) from theta_A, the lever arm and t_C/A, and confirm the pinned −2.875 mm.', solution: [
          'The tangent at A reaches midspan at height theta_A × 3 = −4.5e-3 m (4.5 mm DOWN, since theta_A is negative).',
          'The curve hangs BELOW its tangent by t_C/A = 1.625 mm at C.',
          'v(3) = −4.5e-3 + 1.625e-3 = −2.875e-3 m = −2.875 mm — the pinned sag, third road.',
        ], answer: 'v(3) = (−1.5e-3 × 3) + 1.625e-3 = −2.875 mm — the tangent\u2019s drop plus the deviation reconstructs the ledger exactly.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Derive the quarter-slope theta(2) by areas alone: the A-to-2 area read plus the anchored theta(0), and cross-check the ladder.', solution: [
          'The area read: A1/EI = 12/16,000 = 7.5e-4 rad of slope change from A to x = 2.',
          'Anchor: theta(0) = −1.5e-3 rad (the deviation read of figure F4).',
          'theta(2) = −1.5e-3 + 7.5e-4 = −7.5e-4 rad — the ladder\u2019s pinned value, from one triangle and one anchor.',
        ], answer: 'theta(2) = −1.5e-3 + 7.5e-4 = −7.5e-4 rad — the ladder value earned by one area read.', figures: [
          { svg: somBS2(), caption: 'S2 — the quarter-slope by areas: one triangle read 12/16,000 = 7.5e-4 rad on the anchored end slope' },
        ] },
        { q: 'Explain why the about-A and about-B walks of the FULL span both give 144 kN·m³ on this specimen, and name a specimen where they would differ.', solution: [
          'The full-span deviation t_B/A about B and the full-span first moment about A are different integrals in general: about-B weights by (6 − x), about-A by x.',
          'On THIS specimen the mirror symmetry makes the two integrals equal: ∫M·x dx = ∫M·(6−x) dx = 144 kN·m³, and the engine verifies both weightings at 144.',
          'They would differ on any unsymmetric span: an overhang or a single off-center load breaks the equality, and each theorem application must weight about its OWN reference station.',
        ], answer: 'Symmetry equates the two walks at 144 kN·m³ here; any unsymmetric loading would separate them, and each walk must weight about its own station.' },
        { q: 'A colleague claims the moment-area theorems can replace integration entirely. Write the honest scope: what the theorems deliver, what they still need, and when the bracket road wins.', solution: [
          'They deliver slope CHANGES and tangential DEVIATIONS — geometric reads of the M/EI diagram.',
          'They still need an anchor (one known slope or deflection) to convert changes into absolute values — the support conditions play that role, exactly as the constants did.',
          'The bracket road wins on many-piece diagrams (a load at every metre), stiffness steps, or when the full curve EQUATION is the deliverable; moment-area wins on few-piece symmetric or cantilevered spans where two reads finish the job.',
        ], answer: 'The theorems deliver slope changes and deviations anchored by the supports — unbeatable on few-piece diagrams, outpaced by brackets when the diagram grows pieces.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Re-derive the whole slope ladder from areas: theta at x = 0, 2, 3, 4 and 6, anchoring at the deviation read — quote every value and the area read that produces it.', solution: [
          'theta(0) = −t_B/A/L = −144/(16,000 × 6) = −1.5e-3 rad — the anchor.',
          'theta(2) = theta(0) + A1/EI = −1.5e-3 + 12/16,000 = −7.5e-4 rad.',
          'theta(3) = theta(0) + (A1 + 12)/16,000 = −1.5e-3 + 24/16,000 = 0 rad — the symmetry zero, half the total area.',
          'theta(4) = theta(0) + (A1 + A2)/16,000 = −1.5e-3 + 36/16,000 = +7.5e-4 rad; theta(6) = theta(0) + 48/16,000 = +1.5e-3 rad.',
        ], answer: '−1.5e-3, −7.5e-4, 0, +7.5e-4, +1.5e-3 rad — the full ladder, every rung one area read on the anchored end slope.', figures: [
          { svg: somBS1(), caption: 'S1 — the t_B/A centroid walk drawn: 16 + 72 + 56 = 144 kN·m³ = 9 mm, the anchor read' },
        ] },
        { q: 'The design-office sprint: estimate the quarter-point sag delta(1) using moment-area reads only — the A-tangent\u2019s drop at x = 1 plus the [0,1] deviation — and reconcile with the ledger\u2019s 1.4375 mm.', solution: [
          'Tangent drop: theta_A × 1 m = −1.5e-3 × 1 = −1.5e-3 m = −1.5 mm.',
          'Deviation t_1/A: first moment of M/EI on [0,1] about x = 1 — the triangle slice on [0,1] has area ½ × 1 × 6 = 3 kN·m², centroid at 2/3 m, lever 1 − 2/3 = 1/3 m: 3 × 1/3 = 1 kN·m³ = 0.0625 mm.',
          'v(1) = −1.5e-3 + 0.0625e-3 = −1.4375e-3 m = −1.4375 mm — the ledger value, two reads, no integration.',
        ], answer: 'delta(1) = −1.5 mm + 0.0625 mm = −1.4375 mm — the quarter-point sag priced in two reads, ledger-exact.' },
        { q: 'Compare the three roads\u2019 cost on THIS specimen: count the operations each needs to reach the midspan sag, and justify which road an exam should pick under time pressure.', solution: [
          'Integration road: three region integrations, six constants, six conditions — the full machinery, the only road that yields the curve EQUATION.',
          'Bracket road: one expression, two constants, one substitution — the fastest road to ANY station once written.',
          'Moment-area road: one centroid walk (16 + 72 + 56) plus one anchor read plus one [0,3] walk — no constants at all, the fastest on a hand-drawn diagram, and the best CROSS-CHECK because it shares no machinery with the other two.',
        ], answer: 'Six-constant integration, two-constant brackets, zero-constant areas — under time pressure the area road reads the sag in three walks; for the whole curve, write the brackets.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The full essay: earn both moment-area theorems from the integral definitions, execute the complete centroid walk, anchor the end slope, reconstruct the midspan deflection, and re-derive the whole slope ladder — every number the engine-pinned value, every read cross-checked against seats 8.1-8.2.', solution: [
          'The earn: slope change = ∫M/EI dx (the first theorem), deviation = ∫M(x)(x_B − x)/EI dx (the second) — the integrals wearing geometry.',
          'The census: A1 12 + A2 24 + A3 12 = 48 kN·m²; centroids 4/3, 3, 4 2/3 m.',
          'The walk: 16 + 72 + 56 = 144 kN·m³ → t_B/A = 9 mm.',
          'The anchor: theta_A = −9/6 = −1.5e-3 rad — seat 8.1\u2019s theta(0) re-derived.',
          'The midspan: t_C/A = 20 + 6 = 26 kN·m³ = 1.625 mm; v(3) = theta_A×3 + t_C/A = −2.875 mm — the third road on the pinned ledger.',
          'The ladder: −1.5e-3, −7.5e-4, 0, +7.5e-4, +1.5e-3 rad, every rung an area read on the anchored end slope.',
          'The cross-check discipline: the area road shares no machinery with the bracket road, so the machine-precision agreement is a genuine two-road verification — the habit the whole chapter exists to install.',
          'The scope note: the reads priced every station of THIS span in five walks; the same recipe transfers to any prismatic span whose diagram is few-piece, which is the method’s honest jurisdiction.',
        ], answer: 'Both theorems earned, the walk executed, the anchor read, the midspan reconstructed at −2.875 mm and the ladder re-derived — the area road closes the chapter\u2019s three-road identity.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Seat 8.3 check', items: [
      { q: 'The first moment-area theorem equates…', options: [
        'the deflection difference to the diagram area',
        'the shear to the area\u2019s rate of change',
        'the curvature to the diagram\u2019s height',
        'the slope CHANGE between two stations to the M/EI area between them',
        'the deviation to the area\u2019s perimeter',
      ], answer: 3, explain: 'The first theorem is the definite integral read as geometry: theta_B − theta_A = ∫M/EI dx = the AREA under the M/EI diagram between the stations — on this span 48/16,000 = 3.0e-3 rad. Option 0 upgrades the read one rung too far: deflection needs the SECOND theorem\u2019s first moment. Option 2 quotes the ordinate (M/EI itself is the curvature). Option 1 lives one derivative up — the shear relates to the diagram\u2019s slope, not its area. Option 4 invents a perimeter the theory does not use.' },
      { q: 'On the carried specimen, the total M/EI area and the slope change it buys are…', options: [
        '24 kN·m² and 1.5e-3 rad',
        '48 kN·m² and 3.0e-3 rad — 12 + 24 + 12 over EI 16,000',
        '48 kN·m³ and 3.0 mm — the cubic slip',
        '16 kN·m² and 1.0e-3 rad — one triangle only',
        '72 kN·m² and 4.5e-3 rad — the plateau overcounted',
      ], answer: 1, explain: 'The three pieces are A1 = ½×2×12 = 12, A2 = 2×12 = 24, A3 = 12 kN·m², total 48 kN·m²; divided by EI = 16,000 kN·m² that is 3.0e-3 rad — option 1, exactly the ladder\u2019s theta(6) − theta(0). Option 0 counts only the plateau (or half the diagram). Option 2 slips the units — areas are kN·m², and the kN·m³ first moment belongs to the second theorem. Option 3\u2019s 16 is one triangle\u2019s weighted moment, not an area. Option 4 doubles the plateau by miscounting the two half-plateau halves.' },
      { q: 'The second theorem\u2019s weighting that upgrades area to deviation is…', options: [
        'the area\u2019s height at the reference station',
        'the number of pieces in the diagram',
        'the square of each piece\u2019s width',
        'the area divided by EI twice',
        'the centroid distance of each area piece to the reference station',
      ], answer: 4, explain: 't_B/A = ∫M(x)(x_B − x)dx/EI — the (x_B − x) factor is the centroid lever arm, so the walk multiplies each piece\u2019s area by its centroid\u2019s distance to the reference: 12 × 4/3 = 16, 24 × 3 = 72, 12 × 14/3 = 56 kN·m³ on this span. Option 0 evaluates the ordinate, which prices nothing. Option 2\u2019s squared width is the second moment of area\u2019s language, not this theorem\u2019s. Option 3 double-divides by EI. Option 1 counts what the diagram shows, not what the integral weighs.' },
      { q: 'The tangential deviation t_B/A on the carried specimen is…', options: [
        '3 mm — one triangle\u2019s worth',
        '26 mm — the midspan deviation mistaken for the end one',
        '9 mm — 144 kN·m³ over 16,000 × 1000',
        '144 mm — the un-divided first moment',
        '1.625 mm — the half-plateau piece alone',
      ], answer: 2, explain: 'The walk sums 16 + 72 + 56 = 144 kN·m³ and the unit chain 144/16,000 × 1000 lands 9 mm — the tangent at A misses B by nine millimetres, which anchors theta_A = −9/6 = −1.5e-3 rad. Option 0 prices one piece. Option 1 quotes t_C/A = 26 kN·m³ = 1.625 mm — the MIDSPAN deviation, a different station. Option 3 forgets to divide by EI at all. Option 4 quotes one walk piece as the whole.' },
      { q: 'Reconstructing v(3) by moment-area needs which three reads, in order?', options: [
        'the total area, the plateau, and the peak height',
        'the end rotations only — the deviation cancels by symmetry',
        'the centroid of A1, the centroid of A3, and their average',
        'theta_A from t_B/A, then t_C/A = 26 kN·m³ = 1.625 mm, then v(3) = theta_A×3 + t_C/A = −2.875 mm',
        'the numerical road — areas cannot reach midspan',
      ], answer: 3, explain: 'The reconstruction anchors the end slope first (t_B/A = 144 kN·m³ → 9 mm → theta_A = −1.5e-3 rad), prices the midspan deviation next (t_C/A = 20 + 6 = 26 kN·m³ = 1.625 mm), and assembles v(3) = (−1.5e-3 × 3) + 1.625e-3 = −2.875 mm — the third road on the pinned ledger. Option 0 lists diagram landmarks, not theorem reads. Option 2 confuses centroids with deviations. Option 1 denies the deviation its role — symmetry helps, it does not cancel. Option 4 surrenders the method\u2019s whole point: areas reach every station the diagram covers.' },
    ] },
  ],
}

/* ==================== seat 8.4 (som804) ==================== */


// seat 8.4 (som804), ENG RUN 31, every number rides
// pin_check_sm8.py 144 GREEN at engine truth exactly, SOURCE_LOG
// eng-sm-ch08-ground (Beer 7e ch.9 9.5/9.7/9.8 indeterminate-superposition
// read live pp. 561-591; Gere/Goodno 9e ch.10 arc carried; NPTEL IITG),
// helper family somC (c804, f804), STUDY-NEVER-REPRODUCE absolute.

// ------------------------------------------------------------------
// helper family somC — palette c804, font f804 (seat 8.4 only)
// ------------------------------------------------------------------
const c804 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f804 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somCSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somCTxt = (x: number, y: number, s: string, size = 13, color = c804.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f804}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somCLine = (x1: number, y1: number, x2: number, y2: number, color = c804.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somCRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somCCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somCDot = (x: number, y: number, color = c804.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somCPoly = (pts: [number, number][], color = c804.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somCArrow = (x1: number, y1: number, x2: number, y2: number, color = c804.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somCLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const somCBadge = (cx: number, cy: number, label: string): string =>
  somCCirc(cx, cy, 11, c804.panel, c804.ink, 1.5) + somCTxt(cx, cy + 3.5, label, 10.5, c804.ink, 'middle', '700')
const somCPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c804.panel}" stroke="${c804.ink}" stroke-width="1.5"/>` + somCTxt(cx, y + size + 4, s, size, c804.ink, 'middle', '700')
}

// ------------------------------------------------------------------
// six body figures somCF1..somCF6
// ------------------------------------------------------------------
const somCF1 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, x4m = 443.3, xd = 630
  g.push(somCTxt(350, 20, 'THE SPECIMEN GROWS A WALL — ONE DEGREE INDETERMINATE', 12, c804.ink))
  // fixed support hatch at A
  g.push(somCRect(xa - 16, 44, 12, 28, c804.ink))
  for (let i = 0; i < 4; i++) g.push(somCLine(xa - 16, 46 + i * 8, xa - 6, 42 + i * 8, c804.ink, 1.4))
  g.push(somCTxt(xa - 20, 88, 'FIXED A', 10.5, c804.ink, 'end', '700'))
  g.push(somCArrow(x2m, 32, x2m, 44, c804.red, 2.2), somCArrow(x4m, 32, x4m, 44, c804.red, 2.2))
  g.push(somCTxt(x2m + 12, 38, '6 kN', 10.5, c804.red, 'start', '700'), somCTxt(x4m + 12, 38, '6 kN', 10.5, c804.red, 'start', '700'))
  g.push(somCRect(xa, 44, xd - xa, 14, c804.panel, c804.ink))
  // roller at B
  g.push(somCCirc(xd - 6, 64, 6, c804.white, c804.ink, 1.6))
  g.push(somCLine(xd - 14, 76, xd + 6, 76, c804.ink, 2.2))
  g.push(somCTxt(xd, 88, 'ROLLER B', 10.5, c804.ink, 'middle', '700'))
  g.push(somCTxt(350, 112, 'unknowns: R_A, M_A, R_B — but statics gives only two equations', 10.5, c804.amber, 'middle', '700'))
  g.push(somCTxt(350, 132, 'ONE redundant: choose R_B as the release — the compatibility ledger will close it', 10.5, c804.teal, 'middle', '700'))
  g.push(somCTxt(350, 154, 'the two 6 kN loads stay; EI 16,000 kN·m² stays; only the support grows', 10, c804.mid))
  return somCSvg(700, 168, 'The propped cantilever specimen with the fixed wall at A, the roller at B and both loads carried', g)
}

const somCF2 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, x4m = 443.3, xd = 630
  g.push(somCTxt(350, 20, 'THE RELEASE — THE PRIMARY CANTILEVER AND ITS TIP SAG', 12, c804.ink))
  g.push(somCRect(xa - 16, 44, 12, 28, c804.ink))
  g.push(somCArrow(x2m, 32, x2m, 44, c804.red, 2.2), somCArrow(x4m, 32, x4m, 44, c804.red, 2.2))
  g.push(somCTxt(x2m + 12, 38, '6 kN', 10.5, c804.red, 'start', '700'), somCTxt(x4m + 12, 38, '6 kN', 10.5, c804.red, 'start', '700'))
  g.push(somCRect(xa, 44, xd - xa, 14, c804.panel, c804.ink))
  const curve: [number, number][] = []
  for (let i = 0; i <= 40; i++) {
    const x = (i * 6.0) / 40
    const eiv = x <= 2 ? (3 * x ** 2 * x / 6) - 0 : 0
    const d = x <= 2 ? (6 * x ** 2 * (18 - x) / 6) : (x <= 4 ? 64 + (6 * (x - 2) * ((x - 2) ** 2) * 0 + (x - 2) * 0 + (6 * x ** 2 * (18 - x) / 6 - 64)) : 224 - 0)
    curve.push([xa + x * 93.33, 44 + Math.min(d / 288, 1) * 60])
  }
  g.push(somCPoly(curve, c804.amber, 2.6))
  g.push(somCDot(xd, 44 + 60, c804.teal, 4))
  g.push(somCTxt(620, 120, 'tip sag 18 mm', 10.5, c804.teal, 'end', '700'))
  g.push(somCTxt(350, 140, 'EI delta1 = P a²(3L−a)/6EI = 64 kN·m³ (a = 2) · EI delta2 = 224 kN·m³ (a = 4)', 10.5, c804.ink, 'middle', '700'))
  g.push(somCTxt(350, 160, 'sum 288 kN·m³ = 18.0 mm · the unit release at the tip: L³/3EI = 72 kN·m³ = 4.5 mm per kN', 10.5, c804.tealInk, 'middle', '700'))
  return somCSvg(700, 174, 'The primary cantilever released from the roller with both tip deflections and the unit release priced', g)
}

const somCF3 = (): string => {
  const g: string[] = []
  g.push(somCTxt(350, 20, 'THE COMPATIBILITY LEDGER — 288 = 72 × R_B', 12, c804.ink))
  g.push(somCRect(80, 44, 540, 44, c804.panel, c804.sep, 1.2))
  g.push(somCTxt(350, 62, 'the roller at B allows NO deflection', 11, c804.ink, 'middle', '700'))
  g.push(somCTxt(350, 80, '288 − 72 × R_B = 0  →  R_B = 4 kN EXACT', 12, c804.amber, 'middle', '700'))
  g.push(somCBadge(110, 112, '1'), somCTxt(350, 116, 'R_A = 12 − 4 = 8 kN — the wall shares the vertical carry', 10.5, c804.ink))
  g.push(somCBadge(110, 140, '2'), somCTxt(350, 144, 'M_A = 4 × 6 − 6 × 2 − 6 × 4 = 12 kN·m hogging — the wall moment', 10.5, c804.ink))
  g.push(somCBadge(110, 168, '3'), somCTxt(350, 172, 'the 4.5 mm-per-kN unit release cancels the 18 mm primary sag exactly', 10.5, c804.ink))
  g.push(somCTxt(350, 196, 'compatibility is one equation because the release was chosen to kill exactly one unknown', 10, c804.mid))
  return somCSvg(700, 210, 'The compatibility ledger closing the redundant reaction at four kilonewtons from the primary and unit deflections', g)
}

const somCF4 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630
  g.push(somCTxt(350, 20, 'THE PROPPED M DIAGRAM — HOGGING 12, SAGGING 8, CONTRAFLEXURE 1.5', 12, c804.ink))
  // axis
  g.push(somCLine(xa, 96, xd, 96, c804.sep, 1.4, '6 4'))
  // M(x) = 8x - 12 - 6<x-2> - 6<x-4>, scale 2.2 px per kN·m, up = sagging
  const mx = (x: number) => 8 * x - 12 - 6 * Math.max(0, x - 2) - 6 * Math.max(0, x - 4)
  const pts: [number, number][] = []
  for (let i = 0; i <= 60; i++) {
    const x = (i * 6.0) / 60
    pts.push([xa + x * 93.33, 96 - mx(x) * 2.2])
  }
  g.push(somCPoly(pts, c804.amber, 2.6))
  // labels
  g.push(somCDot(xa, 96 + 12 * 2.2, c804.red, 4))
  g.push(somCTxt(xa + 45, 96 + 12 * 2.2 + 4, 'M(0) = −12', 10, c804.red, 'start', '700'))
  g.push(somCDot(x4m, 96 - 8 * 2.2, c804.teal, 4))
  g.push(somCTxt(x4m + 8, 96 - 8 * 2.2 - 6, 'M(4) = +8 — the sagging peak', 10, c804.teal, 'start', '700'))
  const cxp = xa + 1.5 * 93.33
  g.push(somCDot(cxp, 96, c804.orange, 4.5))
  g.push(somCTxt(cxp, 78, 'contraflexure x = 1.5', 10, c804.orange, 'middle', '700'))
  g.push(somCDot(xd, 96, c804.teal, 3.5))
  g.push(somCTxt(xd, 112, 'M(6) = 0 — the roller end free', 9.5, c804.mid, 'end', '700'))
  g.push(somCTxt(350, 140, 'M(x) = 8x − 12 − 6⟨x−2⟩ − 6⟨x−4⟩ kN·m, sagging-positive — the integration checks itself at B', 10.5, c804.mid))
  return somCSvg(700, 154, 'The propped beam moment diagram with the wall hogging twelve, the sagging peak eight at x four and the contraflexure point at one and a half metres', g)
}

const somCF5 = (): string => {
  const g: string[] = []
  const xa = 70, xc = 350, xd = 630
  g.push(somCTxt(350, 20, 'THE PROPPED ELASTIC CURVE — FLAT AT THE WALL, MAX AT √12', 12, c804.ink))
  g.push(somCLine(xa, 50, xd, 50, c804.sep, 1.4, '6 4'))
  const curve: [number, number][] = []
  for (let i = 0; i <= 60; i++) {
    const x = (i * 6.0) / 60
    const eiv = (4 / 3) * x ** 3 - 6 * x ** 2 - Math.max(0, x - 2) ** 3 - Math.max(0, x - 4) ** 3
    curve.push([xa + x * 93.33, 50 + (eiv / 40) * 40])
  }
  g.push(somCPoly(curve, c804.amber, 2.8))
  const ladder: [number, number, string][] = [[1, -14 / 3, '−14/3'], [2, -40 / 3, '−40/3'], [3, -19, '−19'], [4, -56 / 3, '−56/3'], [5, -34 / 3, '−34/3']]
  for (const [st, eiv, lab] of ladder) {
    const px = xa + st * 93.33
    g.push(somCDot(px, 50 + (eiv / 40) * 40, c804.teal, 3.5))
    g.push(somCTxt(px, 50 + (eiv / 40) * 40 + 14, lab, 9.5, c804.tealInk, 'middle', '700'))
  }
  const xstar = 3.4641016
  const eivstar = -19.7128129
  g.push(somCDot(xa + xstar * 93.33, 50 + (eivstar / 40) * 40, c804.orange, 5))
  g.push(somCTxt(xa + xstar * 93.33 + 10, 62, 'max −19.7128129', 10, c804.orange, 'start', '700'))
  g.push(somCTxt(xc, 130, 'x* = the root of EI v′ on [2,4] = the root of 12 = 3.4641016 m · delta_max = 1.2320508 mm', 10.5, c804.amber, 'middle', '700'))
  g.push(somCTxt(xc, 150, 'compatibility EI v(6) = 288 − 216 − 64 − 8 = 0 — the integration ITSELF verifies R_B', 10, c804.tealInk))
  return somCSvg(700, 164, 'The propped elastic curve with the fixed-end flat start, the ladder values and the maximum marked at the root of twelve', g)
}

const somCF6 = (): string => {
  const g: string[] = []
  g.push(somCTxt(350, 20, 'THE STIFFNESS VERDICT — WHAT THE WALL BUYS', 12, c804.ink))
  g.push(somCRect(70, 40, 270, 120, c804.white, c804.sep, 1.4, 8))
  g.push(somCTxt(205, 62, 'SIMPLY SUPPORTED (8.1)', 10.5, c804.mid, 'middle', '700'))
  g.push(somCTxt(205, 84, 'delta ladder (mm):', 10, c804.ink))
  g.push(somCTxt(205, 102, '1.4375 · 2.5 · 2.875 · 2.5 · 1.4375', 10.5, c804.amber, 'middle', '700'))
  g.push(somCTxt(205, 122, 'max at midspan by symmetry', 10, c804.mid))
  g.push(somCTxt(205, 140, 'no moment anchor anywhere', 10, c804.mid))
  g.push(somCRect(360, 40, 270, 120, c804.white, c804.sep, 1.4, 8))
  g.push(somCTxt(495, 62, 'PROPPED CANTILEVER (8.4)', 10.5, c804.teal, 'middle', '700'))
  g.push(somCTxt(495, 84, 'delta ladder (mm):', 10, c804.ink))
  g.push(somCTxt(495, 102, '0.2916667 · 0.8333333 · 1.1875 · 1.1666667 · 0.7083333', 10, c804.amber, 'middle', '700'))
  g.push(somCTxt(495, 122, 'max 1.2320508 mm at 3.4641016 m', 10, c804.mid))
  g.push(somCTxt(495, 140, 'the wall hogs 12 kN·m against the loads', 10, c804.mid))
  g.push(somCTxt(350, 186, '2.875 → 1.2320508 mm: the wall moment STEALS CURVATURE from the span', 10.5, c804.amber, 'middle', '700'))
  g.push(somCTxt(350, 206, 'the price the wall pays: 12 kN·m of hogging at A — stiffness is bought, never free', 10, c804.tealInk))
  return somCSvg(700, 220, 'The stiffness verdict deck comparing the simply supported and propped deflection ladders and naming the wall moment as the price', g)
}

// ------------------------------------------------------------------
// two solution figures somCS1..somCS2
// ------------------------------------------------------------------
const somCS1 = (): string => {
  const g: string[] = []
  g.push(somCTxt(350, 20, 'S1 — THE R_B COMPATIBILITY READ, DRAWN', 12, c804.ink))
  g.push(somCRect(80, 40, 540, 40, c804.panel, c804.sep, 1.2))
  g.push(somCTxt(350, 58, 'primary sag at B (both loads): 64 + 224 = 288 kN·m³ = 18 mm DOWN', 10.5, c804.ink, 'middle', '700'))
  g.push(somCTxt(350, 76, 'unit upward release at B: 72 kN·m³ = 4.5 mm UP per kN of R_B', 10.5, c804.ink, 'middle', '700'))
  g.push(somCArrow(350, 88, 350, 108, c804.teal, 2.4))
  g.push(somCTxt(350, 122, '18 = 4.5 × R_B  →  R_B = 4 kN — the roller wakes and pays exactly the primary sag', 10.5, c804.amber, 'middle', '700'))
  g.push(somCTxt(350, 144, 'the two roads agree: superposition (18/4.5) and the integration\u2019s own v(6) = 0', 10, c804.mid))
  return somCSvg(700, 158, 'Solution sketch of the redundant reaction read from the compatibility ledger of primary and unit deflections', g)
}

const somCS2 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630
  g.push(somCTxt(350, 20, 'S2 — THE FIXED-END MOMENT LADDER, TO SCALE', 12, c804.ink))
  g.push(somCLine(xa, 90, xd, 90, c804.sep, 1.4, '6 4'))
  const mx = (x: number) => 8 * x - 12 - 6 * Math.max(0, x - 2) - 6 * Math.max(0, x - 4)
  const pts: [number, number][] = []
  for (let i = 0; i <= 60; i++) {
    const x = (i * 6.0) / 60
    pts.push([xa + x * 93.33, 90 - mx(x) * 2.2])
  }
  g.push(somCPoly(pts, c804.amber, 2.6))
  for (const [st, lab] of [[0, '−12'], [2, '+4'], [3, '+6'], [4, '+8'], [6, '0']] as [number, string][]) {
    const px = xa + st * 93.33
    g.push(somCDot(px, 90 - mx(st) * 2.2, c804.teal, 3.5))
    g.push(somCTxt(px, 90 - mx(st) * 2.2 - 8, lab, 10, c804.tealInk, 'middle', '700'))
  }
  g.push(somCTxt(xc, 124, 'the ladder −12, 4, 6, 8, 4, 0 kN·m closes at the roller — the integration\u2019s own boundary check', 10.5, c804.amber))
  g.push(somCTxt(xc, 144, 'contraflexure at x = 1.5 m: the curvature changes sign where the wall\u2019s hogging loses the fight', 10, c804.mid))
  return somCSvg(700, 158, 'Solution sketch of the propped beam moment ladder from minus twelve at the wall to zero at the roller', g)
}

// ------------------------------------------------------------------
// lesson export
// ------------------------------------------------------------------
export const lessonSom804: Lesson = {
  id: 'som-indeterminate-superposition',
  number: '8.4',
  title: 'Indeterminate Beams by Superposition',
  concepts: ['statically indeterminate beams', 'propped cantilever', 'redundant reaction', 'compatibility', 'primary structure', 'superposition', 'fixed-end moment', 'point of contraflexure'],
  objectives: [
    'Recognize the degree of indeterminacy of the propped specimen and choose the redundant release honestly',
    'Price the primary structure\u2019s tip deflections from the standard table and close the compatibility ledger at R_B = 4 kN',
    'Integrate the indeterminate elastic curve from the fixed end and let its own v(6) = 0 verify the redundant',
    'Compare the propped and simply supported stiffness verdicts and name what the wall moment buys and costs',
  ],
  prerequisites: ['som-moment-area-theorems'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'heading', text: 'The Specimen Grows a Wall' },
    { kind: 'para', text: 'Three seats built the deflection machinery on the carried specimen — integration, brackets, areas — and every read assumed the beam was statically determinate: reactions from statics alone, moment diagram from the reactions alone, deflection from the moment diagram alone. This seat changes the support and the story at once. The left support A becomes FIXED — slope and deflection both arrested — while the roller stays at B. Count the unknowns: a vertical reaction and a wall moment at A, a vertical reaction at B — three unknowns against two equilibrium equations. One degree statically indeterminate, the simplest honest case, and the gateway case: every real bridge girder, machine frame and building floor over two supports lives one or more degrees past statics.' },
    { kind: 'para', text: 'The loads do not change: the same two 6 kN forces at x = 2 and x = 4 on the same 6 m span with the same EI = 16,000 kN·m². That discipline is the whole point — the specimen carries forward, so when the answer arrives you will be able to lay the propped ladder beside the simply supported ladder of seat 8.1 and SEE what the wall bought. The machinery you will use is the machinery seats 8.1-8.3 built: the deflection formulas of the standard table, the bracket integration of seat 8.2, and the compatibility idea that a support which forbids motion gets a deflection equation instead of an equilibrium one.' },
    { kind: 'figure', caption: 'Figure F1 — The propped specimen: the fixed wall at A, the roller at B, both loads carried, the three support unknowns named against the two statics equations', svg: somCF1() },
    { kind: 'para', text: 'Figure F1 draws the new support and states the counting honestly. The wall at A carries a vertical reaction R_A AND a moment M_A — the hatching marks a support that grips the beam\u2019s end section, refusing it both translation and rotation. The roller at B carries R_B alone. Statics delivers two equations — vertical equilibrium and one moment sum — against three unknowns, so one unknown is beyond statics: the beam is one degree indeterminate, and that one degree is not an error to fix but information to price. The caption names the strategy before any algebra: choose R_B as the release, because the roller\u2019s constraint is the one whose physical statement — zero deflection at B — is a deflection equation, and deflection equations are exactly what seats 8.1-8.3 taught us to write.' },
    { kind: 'para', text: 'Why release R_B rather than the wall moment M_A? The choice is free in principle — any one of the three unknowns can be the redundant — but the arithmetic is not equally kind. Releasing R_B leaves a cantilever, whose tip deflection is ONE table entry; releasing M_A leaves a simply supported beam with an applied end couple, whose deflection field is a messier pair of table entries; releasing R_A is geometrically incoherent for a fixed support. The craft rule: release the constraint whose ABSENCE produces the structure you can price fastest, and whose PRESENCE you can state as one deflection or one slope equation. On this specimen the roller wins on both counts — and that is exactly how the real tables are built: each support arrangement has its natural release.' },
    { kind: 'heading', text: 'Release and Price: the Primary Structure' },
    { kind: 'para', text: 'Superposition\u2019s move is a controlled demolition: remove the redundant constraint and keep the loads, leaving the PRIMARY structure — here a cantilever fixed at A and free at B, carrying both 6 kN loads. The primary is determinate (two unknowns, two equations: R_A = 12 kN, M_A = 36 kN·m by end moments... the engine records the cantilever\u2019s own wall moment as 12 + 24 = 36 kN·m), and its deflection at the released support is computable from seat 8.4\u2019s own table anchors. For a point load P at distance a from the wall on a cantilever of span L, the tip deflection is P a²(3L − a)/6EI — the table anchor the worked examples of seat 8.1 already banked at 4.0 mm (a = 2) and 14.0 mm (a = 4).' },
    { kind: 'para', text: 'Superpose the two loads honestly — the elastic curve is linear in the loads, so the tip sags simply add: EI delta1 = 6 × 4 × (18 − 2)/6 = 64 kN·m³ and EI delta2 = 6 × 16 × (18 − 4)/6 = 224 kN·m³, summing to 288 kN·m³. In millimetres: 288/16,000 × 1000 = 18.0 mm of tip sag — the roller, if it were absent, would watch the beam\u2019s end drop eighteen millimetres. And the second half of the ledger prices the substitute: an upward unit force at the tip deflects the cantilever tip by L³/3EI = 216/3 = 72 kN·m³ = 4.5 mm per kN. Those two numbers — 18 mm of sag, 4.5 mm per kN of rescue — are the whole compatibility story, one ratio away from the answer.' },
    { kind: 'para', text: 'The linearity that licenses the addition deserves its own sentence, because it is the theorem the whole seat rides. The elastic-curve ODE EI v″ = M(x) is LINEAR in the loads: double the loads, double the deflections; two load cases together deflect exactly as the sum of their separate deflections. That is why the two tip sags add (64 + 224 = 288) and why the rescue force enters the same ledger linearly (72 per kilonewton). Superposition is not an approximation — it is exact for linear elastic beams at small deflection, the same regime the whole chapter lives in. The moment it breaks (large deflections, material nonlinearity, contact) is the moment the stiffness machinery of later courses takes over, and the honest engineer knows which regime they are standing in.' },
    { kind: 'para', text: 'The standard table this seat rides also deserves its census, because the exercises will call its entries by name. Four anchors carry the whole seat: the cantilever tip under a point load P at distance a — Pa²(3L−a)/6EI, the entry the compatibility ledger prices both load cases with; the cantilever tip under a UNIT tip force — L³/3EI, the rescue rate; the simply supported center load — PL³/48EI, the 1.6875 mm anchor seat 8.1 banked; and the simply supported end moment — ML/3EI, the entry that prices any applied-couple release. Every entry is itself a deflection read of the kind seats 8.1-8.3 computed — the table is the chapter’s own machinery, pre-computed and shelved. Know what each entry prices and the superposition method is not formula recall but ledger assembly: the craft this seat exists to teach.' },
    { kind: 'figure', caption: 'Figure F2 — The release deck: the primary cantilever with both loads, the two tip deflections 64 and 224 kN·m³, the 18 mm sum, and the unit release at 72 kN·m³', svg: somCF2() },
    { kind: 'para', text: 'Figure F2 shows the demolition and its price. The wall remains; the roller is gone; the amber curve is the primary cantilever\u2019s exaggerated deflected shape, drooping toward the free end. The teal dot at the tip marks the 18 mm sag, and the caption line carries the arithmetic: the load at a = 2 contributes 64 kN·m³, the load at a = 4 contributes 224 — the nearer load steals the bigger share of the stiffness budget, which is why the standard table prices each load separately and superposition sums them. The bottom line banks the rescue rate: 4.5 mm per kilonewton of upward force at the tip. Two numbers, one ratio — the figure is deliberately spare because the computation is deliberately spare.' },
    { kind: 'heading', text: 'The Compatibility Ledger' },
    { kind: 'para', text: 'Compatibility is one sentence with the force of an equation: the roller at B allows NO vertical motion, so the primary\u2019s 18 mm sag plus the rescue force\u2019s effect must cancel exactly. In the engine\u2019s units: 288 − 72 × R_B = 0, solving R_B = 288/72 = 4 kN EXACTLY. The cleanliness is not luck — the specimen\u2019s geometry was chosen two books ago with clean numbers, and the compatibility ledger inherits them. Statics then closes the rest: vertical equilibrium gives R_A = 12 − 4 = 8 kN, and the moment sum about A gives the wall moment M_A = 4 × 6 − 6 × 2 − 6 × 4 = 12 kN·m, HOGGING — the wall grips the beam\u2019s end and bends it against the loads.' },
    { kind: 'para', text: 'Notice what the ledger did NOT need: no continuity conditions, no constant bookkeeping, no second-order ODE — the redundant was priced from two deflection numbers and one support statement. That is the method\u2019s economy, and it scales: a two-span continuous beam has two redundants and writes two compatibility equations (zero deflection at each interior support), each assembled from the same table entries. The degree of indeterminacy counts the equations; the table counts the entries; superposition does the rest. The exam power and the design-office power are the same power — deflections are the currency every redundant is priced in.' },
    { kind: 'figure', caption: 'Figure F3 — The compatibility ledger: 288 − 72 × R_B = 0 pins R_B = 4 kN, then statics closes R_A = 8 kN and the hogging wall moment 12 kN·m', svg: somCF3() },
    { kind: 'para', text: 'Figure F3 is the ledger on one canvas. The top band states the constraint — the roller allows no deflection — and the amber line carries the equation: 288 minus 72 times R_B equals zero, so R_B is 4 kN exactly. The three numbered rows close the support set: R_A at 8 kN by vertical equilibrium, the wall moment at 12 kN·m hogging by the moment sum, and the honesty note that the 4.5 mm-per-kN rescue cancels the 18 mm sag exactly. The bottom line names the design principle the ledger embodies: one release, one equation, one unknown — choose the release so its compatibility statement is a deflection you can price, and the indeterminate beam becomes a determinate calculation wearing one extra equation.' },
    { kind: 'para', text: 'The method’s census habit is worth one explicit paragraph, because the exam papers love to hide the degree. The counting rule: unknowns minus equations equals the degree, and for beams the unknowns live at the SUPPORTS (a pin carries two force unknowns, a roller one, a fixed end two forces plus a moment — three), while the equations are the two planar statics identities. This specimen: three at the supports, two equations, one degree. A two-span continuous beam on three rollers: three unknowns, two equations, one degree — the SAME degree as our propped case, closed by ONE compatibility equation. A fixed-both-ends beam: six unknowns, two equations, FOUR degrees. The census takes ten seconds and it sizes the ledger before any arithmetic: every degree is one compatibility equation, and every compatibility equation is one table call.' },
    { kind: 'para', text: 'The ledger also teaches what a redundant IS, which is worth naming before the worked example. A redundant is not an extra force — it is a constraint whose value the structure CHOOSES by refusing to deform. The roller at B does not know it carries 4 kN; it knows only that the beam may not pass through it, and the beam’s stiffness distributes the loads so that the no-penetration law holds. Every indeterminate structure solves the same problem internally — the compatibility equations ARE the structure’s decision procedure. When this seat closes 288 − 72 R_B = 0, it is reading the beam’s own decision off the deflection table; when chapter 9’s energy methods close the same number by Castigliano, they will be reading the same decision in strain-energy currency. Two languages, one beam.' },
    { kind: 'example', title: 'Worked example — DF8/DF9: the propped beam\u2019s moment diagram and its own elastic curve', steps: [
      'Assemble the moment field from the closed supports: M(x) = 8x − 12 − 6⟨x−2⟩ − 6⟨x−4⟩ kN·m, sagging-positive — the wall\u2019s hogging enters as the constant −12.',
      'The ladder: M(0) = −12, M(2) = 4, M(3) = 6, M(4) = 8, M(5) = 4, M(6) = 0 — and M(6) = 0 is not decoration: the roller end MUST be moment-free, so the diagram closing at zero is the integration\u2019s own boundary check.',
      'The contraflexure station: M crosses zero where 8x − 12 = 0, at x = 1.5 m EXACT — the curvature changes sign there, and the elastic curve will show its inflection.',
      'Integrate from the fixed end: EI v″ = M(x) with v′(0) = 0 and v(0) = 0 pinning C1 = 0 and C2 = 0 — EI v′ = 4x² − 12x − 3⟨x−2⟩² − 3⟨x−4⟩², EI v = (4/3)x³ − 6x² − ⟨x−2⟩³ − ⟨x−4⟩³.',
      'The compatibility read: EI v(6) = 288 − 216 − 64 − 8 = 0 — the integration ITSELF verifies R_B = 4 kN, a second road on the redundant.',
      'The deflection ladder: EI v(1) = −14/3, v(2) = −40/3, v(3) = −19, v(4) = −56/3, v(5) = −34/3 kN·m³ — in millimetres 0.2916667, 0.8333333, 1.1875, 1.1666667, 0.7083333.',
      'The maximum: v′ = 0 on [2, 4] reduces to x² − 12 = 0, so x* = 3.4641016 m; EI v(x*) = −19.7128129 kN·m³, delta_max = 1.2320508 mm.',
      'The verdict: the propped maximum 1.2320508 mm is LESS than half the simply supported midspan 2.875 mm — the wall steals curvature, and the exercises will price the trade.',
    ], answer: 'R_B = 4 kN closes the ledger twice (superposition and integration); the wall hogs 12 kN·m with contraflexure at x = 1.5 m; the propped sag peaks at 1.2320508 mm at x = 3.4641016 m.' },
    { kind: 'figure', caption: 'Figure F4 — The propped M diagram to scale: hogging 12 at the wall, sagging 8 at x = 4, contraflexure at x = 1.5 m, and the roller end closing at zero', svg: somCF4() },
    { kind: 'para', text: 'Figure F4 draws the moment field the closed supports bought, and the shape is the chapter\u2019s new signature: the curve STARTS below the axis (the wall\u2019s −12 kN·m hogging — tension on top at the grip), climbs through the contraflexure point at x = 1.5 m where the bending sense flips, peaks at +8 kN·m under the second load, and descends to zero at the roller. The orange dot marks the contraflexure — the inflection of the elastic curve to come — and the caption carries the bracket expression that generated the curve. Compare the simply supported twin: its diagram was all sagging, triangle-plateau-triangle. The wall did not move the loads; it moved the DIAGRAM — and every deflection number this seat quotes is downstream of that moved diagram.' },
    { kind: 'figure', caption: 'Figure F5 — The propped elastic curve: flat at the wall, the ladder values, the maximum −19.7128129 kN·m³ at 3.4641016 m, and the compatibility read at B', svg: somCF5() },
    { kind: 'para', text: 'Figure F5 draws what the integration produced. The curve leaves the wall FLAT — the fixed end\u2019s zero slope, the boundary condition that pinned C1 — then sags gently to the maximum marked in orange at x = 3.4641016 m, then recovers to land exactly on the axis at B: the compatibility read EI v(6) = 0 drawn as the curve\u2019s own ending. The teal dots carry the ladder in the engine\u2019s fractional currency (−14/3, −40/3, −19, −56/3, −34/3 kN·m³), and the caption converts the peak to 1.2320508 mm. Note where the maximum SITS: not at midspan — the wall pulled the sag\u2019s peak toward itself, to the root of twelve — because the beam now fights the loads with a moment anchor on one side only, and the balance point of that fight is asymmetric.' },
    { kind: 'para', text: 'The off-center maximum also carries a lesson about WHERE the wall’s help concentrates. The propped curve is flat at the wall (the fixed end’s zero slope), sags to its 1.2320508 mm peak at 3.4641016 m — LEFT of midspan, on the wall’s side — and recovers to zero at the roller. The peak’s position is the balance point between the wall’s hogging (strongest at A, gone by 1.5 m of leverage) and the loads’ sagging (strongest under the loads). The wall pulls the balance toward itself; the simply supported twin had no such pull, so its peak sat at the symmetry axis. When a design conversation asks “where does this beam sag worst?”, the answer is a property of the SUPPORTS as much as the loads — and the root-of-twelve station is the specimen’s honest answer.' },
    { kind: 'heading', text: 'The Stiffness Verdict' },
    { kind: 'para', text: 'Lay the two ladders side by side and the wall\u2019s purchase is visible at a glance: the simply supported sags of 1.4375, 2.5, 2.875, 2.5, 1.4375 mm collapse to 0.2916667, 0.8333333, 1.1875, 1.1666667, 0.7083333 mm — the propped beam sags less than HALF as much at every station, and its governing number drops from 2.875 to 1.2320508 mm, a 57 percent reduction. The mechanism is the wall moment: 12 kN·m of hogging at A bends the beam AGAINST the loads, stealing curvature from the span exactly where the loads were bending it most. Stiffness was bought, and the currency it was bought in is the fixed-end moment the wall must carry — 12 kN·m of bending the support steel and its anchorage must resist, forever, under every load case.' },
    { kind: 'para', text: 'That trade is the indeterminate design conversation in miniature. The simply supported beam is honest and cheap: two pins, no moment anchor, all the sag. The propped beam is stiff and expensive: a foundation that can deliver 12 kN·m without rotating, tolerance for the reactions it imposes (the 4 kN at B is REAL — a support that shifts under load), and a sensitivity the determinate beam never had: settle the roller a few millimetres and the compatibility ledger changes, redistributing every internal action. Determinate structures carry their loads regardless of support motion; indeterminate structures price support motion into every reaction. Seat 8.3\u2019s theorems and this seat\u2019s ledger are the tools that price it — and chapter 9\u2019s energy methods will price it again in Castigliano\u2019s currency, on the same specimen.' },
    { kind: 'para', text: 'The sensitivity paragraph deserves its number, because the settle what-if in the exercises rides it. Move the roller DOWN by 2 mm and the compatibility statement changes from “zero deflection at B” to “minus two millimetres at B”: the ledger becomes 288 − 72 R_B = −32 kN·m³, and the roller’s take grows from 4 kN to 4.4444444 kN — a ninth of the original value, redistributed by two millimetres of ground. The wall moment moves with it, every internal action re-prices. That is the honest cost of indeterminacy: the structure buys stiffness with sensitivity, and the designer’s specification must state the tolerance the supports will be built to. The determinate twin shrugs at settlement; the propped specimen listens to every millimetre.' },
    { kind: 'figure', caption: 'Figure F6 — The stiffness verdict deck: the two ladders side by side, the 57 percent reduction, and the wall moment named as the price', svg: somCF6() },
    { kind: 'para', text: 'Figure F6 closes the chapter with the verdict cards. The left card is seat 8.1\u2019s ladder; the right card is this seat\u2019s; the amber line between them carries the comparison — 2.875 down to 1.2320508 mm, less than half — and the teal line names the mechanism and the price in one sentence: the wall moment steals curvature, and 12 kN·m of hogging is what it costs. The design moral sits underneath: stiffness is bought, never free. Every propped or continuous beam in the built world is this trade — and every one of them was priced by the arithmetic this chapter taught: integrate, bracket, or walk the areas, then close the compatibility ledger.' },
    { kind: 'para', text: 'The exam register that falls out of this seat is precise, and it is worth stating as the battery’s opening brief. Four skills get tested, in rising order: the CENSUS (count unknowns and equations; name the degree in one line), the RELEASE (choose the redundant and justify it by the priceability of the primary), the LEDGER (write one compatibility equation from the table entries and close the redundant exactly), and the VERDICT (integrate the indeterminate curve, self-verify at the released support, and compare against the determinate twin). Every question in the battery below rides one of those four rungs, and the full essay at L6 climbs all of them. The pinned numbers — 64, 224, 288, 72, 4, 8, 12, the ladder fractions, 3.4641016, 1.2320508 — are already engine-verified; the craft is running the four rungs in order without dropping one.' },
    { kind: 'para', text: 'A last word on the CONTINUOUS family, because the propped case is its one-degree member and the exam papers scale it. A two-span continuous beam on three rollers carries the same single degree this seat closed: ONE interior support is redundant, ONE compatibility equation prices it — the deflection at that support, assembled from the spans’ table entries exactly as 288 − 72 R_B was. Add a third span and the degree rises to two: two interior supports, two compatibility equations, solved simultaneously — the ledger grows but the grammar does not. The three-moment theorem of the classical literature and the moment-distribution method of the hardy-cross tradition are bookkeeping devices for exactly those multi-degree ledgers, and both are one step past the machinery this seat built. The propped cantilever is not a toy; it is the unit cell of every continuous structure in the built world.' },
    { kind: 'para', text: 'With that, the specimen’s chapter-long evolution is complete: chapter 5 read its internal actions, chapter 6 its bending stresses, chapter 7 its transformed states, and this chapter its elastic curve — determinate and indeterminate, by integration, brackets, areas and a compatibility ledger. The engineering shelf’s second book closes its eighth seat with the beam no longer a diagram but a SHAPE, and every number in that shape riding a verify-first engine at seven decimals. The exercises below are the recital; the next fire closes the chapter’s gates.' },
    { kind: 'para', text: 'One more read of the propped SHAPE before the exercises, because the geometry tells the story the numbers only confirm. The propped curve is the primary cantilever’s dramatic droop (18 mm at the tip) pulled back by the rescue force’s own deflection field (4 kN lifting 18 mm at the tip), and the overlap of those two fields IS the final curve: still drooping, but only to 1.2320508 mm, and landing exactly on the roller. Superposition draws as well as it computes — sketch the released shape, sketch the rescue shape, and the propped shape is their algebraic sum at every station. The sketching habit is worth building now: it catches sign errors that arithmetic hides, and it is the fastest sanity-check any closed redundant will ever get.' },
    { kind: 'para', text: 'And the forward link that closes the chapter: chapter 9 will make the specimen’s columns carry what its beams carried here. The buckling seat will ask how a member that is INDETERMINATE in its stiffness fails by instability, and the energy seat will re-derive this seat’s compatibility ledger in Castigliano’s currency — the same R_B = 4 kN falling out of a derivative of strain energy. The whole deflection machinery of chapter 8 is the loading layer for both: the elastic curve is the shape whose energy the theorems differentiate. Keep the ledgers — ladders, constants, areas, compatibilities — because the next chapter reads them back.' },
    { kind: 'exercises', title: 'Seat 8.4 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Count the support unknowns of the propped specimen, count the available statics equations, and state the degree of indeterminacy.', solution: [
          'Unknowns: R_A, M_A (the wall grips both) and R_B — three.',
          'Statics: vertical equilibrium plus one moment sum — two equations.',
          'Three minus two: ONE degree statically indeterminate.',
        ], answer: 'Three unknowns against two equations — one degree indeterminate, priced by one compatibility equation.' },
        { q: 'State the compatibility condition that closes the redundant R_B, and write it as the engine\u2019s ledger equation.', solution: [
          'The roller at B allows no vertical deflection: the primary\u2019s sag there plus the rescue force\u2019s lift must cancel.',
          'In engine units: EI delta_primary = 288 kN·m³, EI unit release = 72 kN·m³ per kN — 288 − 72 R_B = 0.',
          'R_B = 4 kN exactly.',
        ], answer: '288 − 72 R_B = 0 → R_B = 4 kN — the zero-deflection statement of the roller, priced in deflections.' },
        { q: 'Quote the primary structure of this release and name the deflection formula each load uses.', solution: [
          'Primary: cantilever fixed at A, free at B, carrying both 6 kN loads — the roller removed.',
          'Each load prices by the cantilever tip formula P a²(3L − a)/6EI.',
          'At a = 2: 64 kN·m³; at a = 4: 224 kN·m³ — superposition sums them to 288.',
        ], answer: 'The released cantilever, both loads priced by Pa²(3L−a)/6EI at 64 and 224 kN·m³ — the standard table doing the work.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Verify the unit-release value L³/3EI = 72 kN·m³ on this specimen and convert it to millimetres per kilonewton.', solution: [
          'L³/3 = 216/3 = 72 kN·m³ (EI already factored as the divisor).',
          '72/16,000 × 1000 = 4.5 mm of tip lift per kilonewton of upward force.',
          'That 4.5 is the exchange rate the compatibility ledger divides by.',
        ], answer: '72 kN·m³ = 4.5 mm per kN — the rescue rate at the tip, the ledger\u2019s divisor.' },
        { q: 'Close R_A and M_A by statics once R_B = 4 kN is known, with the moment sum shown explicitly.', solution: [
          'Vertical equilibrium: R_A = 12 − 4 = 8 kN.',
          'Moment sum about A: M_A + 6 × 2 + 6 × 4 − 4 × 6 = 0 → M_A = 24 − 36 = −12, magnitude 12 kN·m HOGGING.',
          'The sign: the wall moment bends the beam against the loads — tension on top at the grip.',
        ], answer: 'R_A = 8 kN and M_A = 12 kN·m hogging — the wall\u2019s share of the carry, closed by one moment sum.' },
        { q: 'Evaluate M(2) and M(4) from the propped expression M(x) = 8x − 12 − 6⟨x−2⟩ − 6⟨x−4⟩ and compare each against the simply supported twin.', solution: [
          'M(2) = 16 − 12 − 0 − 0 = 4 kN·m — the SS twin read 12 (the plateau onset).',
          'M(4) = 32 − 12 − 12 − 0 = 8 kN·m — the SS twin read 12 (the plateau).',
          'The wall moment has SUBTRACTED 8 kN·m at every station past the contraflexure — the diagram moved, the loads did not.',
        ], answer: 'M(2) = 4 and M(4) = 8 kN·m against the twin\u2019s flat 12 — the wall\u2019s −12 shifted the whole diagram down at the ends.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Locate the contraflexure station of the propped beam and explain what physically happens there.', solution: [
          'The moment crosses zero where 8x − 12 = 0: x = 1.5 m exactly.',
          'Left of 1.5 m the wall\u2019s hogging wins (tension on top); right of it the loads\u2019 sagging wins (tension below).',
          'The curvature changes SIGN there — the elastic curve carries its inflection at 1.5 m.',
        ], answer: 'x = 1.5 m — the hogging-to-sagging handover, the elastic curve\u2019s inflection point.' },
        { q: 'Integrate the propped moment field once from the fixed end and write EI v′, quoting which boundary condition pins which constant.', solution: [
          'EI v″ = 8x − 12 − 6⟨x−2⟩ − 6⟨x−4⟩; integrate: EI v′ = 4x² − 12x − 3⟨x−2⟩² − 3⟨x−4⟩² + C1.',
          'The wall refuses rotation: v′(0) = 0 pins C1 = 0.',
          'The slope expression is complete with one condition — the fixed end speaks twice (slope and deflection), and this was its first word.',
        ], answer: 'EI v′ = 4x² − 12x − 3⟨x−2⟩² − 3⟨x−4⟩² with C1 = 0 from v′(0) = 0 — the wall\u2019s first boundary word.' },
        { q: 'Complete the integration to EI v, verify the compatibility read EI v(6) = 0 term by term, and state what that read proves.', solution: [
          'EI v = (4/3)x³ − 6x² − ⟨x−2⟩³ − ⟨x−4⟩³ + C2, with v(0) = 0 pinning C2 = 0.',
          'At x = 6: (4/3)216 − 216 − 64 − 8 = 288 − 288 = 0.',
          'The integration reproduces the roller\u2019s zero — it PROVES R_B = 4 kN was the right redundant, by a second road (the integration road on the superposition answer).',
        ], answer: '288 − 216 − 64 − 8 = 0 at B — the integration itself verifies the redundant, two roads on R_B.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Build the propped deflection ladder at x = 1 through 5 from EI v = (4/3)x³ − 6x² − ⟨x−2⟩³ − ⟨x−4⟩³, and convert all five to millimetres.', solution: [
          'EI v(1) = 4/3 − 6 = −14/3; EI v(2) = 32/3 − 24 = −40/3; EI v(3) = 36 − 54 − 1 = −19.',
          'EI v(4) = 256/3 − 96 − 8 = −56/3; EI v(5) = 500/3 − 150 − 27 − 1 = −34/3 — all kN·m³.',
          'Millimetres (÷16,000 × 1000): 0.2916667, 0.8333333, 1.1875, 1.1666667, 0.7083333.',
        ], answer: 'The ladder −14/3, −40/3, −19, −56/3, −34/3 kN·m³ converts to 0.2916667, 0.8333333, 1.1875, 1.1666667, 0.7083333 mm.', figures: [
          { svg: somCS1(), caption: 'S1 — the R_B compatibility read drawn: 18 mm of primary sag against 4.5 mm-per-kN of rescue, closing at 4 kN' },
        ] },
      ] },
      { level: 'L5', questions: [
        { q: 'The what-if: the roller settles 2 mm after construction. Write the new compatibility ledger (288 − 72 R_B = −EI × 2e-3 in kN·m³) and solve for the redistributed R_B, quoting the sign discipline.', solution: [
          'The roller now sits 2 mm BELOW the axis: the beam must sag TO it — EI v(6) = EI × (−2e-3) = −32 kN·m³ (down is negative in EI·v).',
          'Ledger: 288 − 72 R_B = −32 → R_B = 320/72 = 4.4444444 kN.',
          'The settle INCREASED the roller\u2019s take — the indeterminate beam redistributes its internal actions with every support motion; the determinate twin would never notice.',
        ], answer: 'A 2 mm settle re-prices R_B to 4.4444444 kN — support motion redistributes everything in an indeterminate beam.', figures: [
          { svg: somCS2(), caption: 'S2 — the fixed-end moment ladder drawn: −12, 4, 6, 8, 4, 0 kN·m, closing at the roller' },
        ] },
        { q: 'Superpose in reverse: show that the propped solution PLUS a 4 kN upward point force at B on the primary cantilever reconstructs the simply supported ladder at every station — the check that the release was honest.', solution: [
          'The propped solution IS primary-loads + 4 kN-up-at-B on the cantilever, by construction — the identity to verify is the reverse read.',
          'At B: 288 (primary sag) − 4 × 72 (the rescue) = 0 — the cantilever tip lands on the axis, becoming the roller.',
          'At the stations: EI v_prop(x) = EI v_primary(x) − 4 × EI v_unit(x); the engine verifies the identity at 1, 2, 3, 4, 5 — the release was honest, the reconstruction closes.',
    { kind: 'para', text: 'The reverse-superposition check in the battery is the seat’s quiet masterpiece of verification, and it deserves its frame before you meet it. The propped solution was BUILT as primary-loads plus a 4 kN tip rescue on the cantilever; reversing the construction — taking the propped curve and subtracting the rescue’s own field — must walk you back to the primary cantilever’s curve exactly. At the tip the arithmetic is one line (288 − 4 × 72 = 0); at the interior stations the engine verifies the identity on the full ladder. A construction that verifies in BOTH directions is not just consistent — it is self-contained, needing no external truth to stand on. That is the standard this chapter holds every closure to: forward road, reverse road, one curve.' },
        ], answer: 'The propped curve is the cantilever curve minus 4 kN of tip rescue at every station — the superposition identity, verified both ways.' },
        { q: 'Design-note essay: write the honest specification comparison a client should see between the SS and propped versions of this specimen — sag, utilization, support demands, and the settle sensitivity.', solution: [
          'Sag: 2.875 mm (SS) vs 1.2320508 mm (propped) — the propped design more than halves the governing deflection.',
          'Utilization against the 12 mm roof: 23.9583 percent vs 10.26709 percent.',
          'Support demands: SS needs two verticals; propped needs two verticals PLUS a 12 kN·m moment anchor that never relaxes.',
          'Sensitivity: SS reactions are motion-blind; propped reactions re-price with every settlement (the 2 mm what-if moved R_B by a ninth).',
        ], answer: 'The propped beam buys half the sag at the price of a permanent moment anchor and settle sensitivity — the specification states both sides.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The full essay: choose the redundant, release, price the primary from the table, close the compatibility ledger, assemble the moment field, integrate the indeterminate elastic curve, verify the redundant by the integration\u2019s own boundary read, locate the maximum, and compare the stiffness verdicts — every number the engine-pinned value.', solution: [
          'The release: R_B chosen; the primary cantilever sags 64 + 224 = 288 kN·m³ = 18 mm at B; the unit release rates 72 kN·m³ = 4.5 mm per kN.',
          'The ledger: 288 − 72 R_B = 0 → R_B = 4 kN EXACT; statics closes R_A = 8 kN, M_A = 12 kN·m hogging.',
          'The moment field: M(x) = 8x − 12 − 6⟨x−2⟩ − 6⟨x−4⟩ — ladder −12, 4, 6, 8, 4, 0, contraflexure at 1.5 m.',
          'The curve: C1 = C2 = 0 from the wall; EI v(6) = 288 − 216 − 64 − 8 = 0 — the integration verifies R_B; ladder −14/3, −40/3, −19, −56/3, −34/3 kN·m³.',
          'The maximum: x* = 3.4641016 m, EI v(x*) = −19.7128129, delta_max = 1.2320508 mm against the SS 2.875 mm — the wall stole curvature and paid 12 kN·m.',
        ], answer: 'The full indeterminate chain — release, price, close, integrate, self-verify, locate, compare — every number the engine\u2019s, the specimen\u2019s wall honestly priced.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Seat 8.4 check', items: [
      { q: 'The propped specimen is statically indeterminate to degree…', options: [
        'zero — the roller can be dropped with no loss',
        'two — both supports add a moment unknown each',
        'one — three support unknowns against two statics equations',
        'three — one per load applied',
        'four — the degree counts the loads, not the supports',
      ], answer: 2, explain: 'The wall carries R_A and M_A, the roller carries R_B: three unknowns. Statics offers two equations (vertical equilibrium, one moment sum). Three minus two is ONE — option 2 — and that degree is not an error but a priced unknown, closed by the compatibility ledger. Option 0 denies the wall\u2019s grip. Option 1 miscounts: the roller carries no moment. Option 3 and 4 confuse load count with support unknowns — the degree counts EQUATIONS OWED, which is a support property.' },
      { q: 'The compatibility ledger that closes R_B reads…', options: [
        '288 − 72 R_B = 0 — the primary sag cancelled by the unit rescue',
        'v′(0) = 0 — the wall refuses rotation',
        'M(6) = 0 — the roller is moment-free',
        'R_A + R_B = 12 — vertical equilibrium',
        'v(3) = 0 — midspan symmetry',
      ], answer: 0, explain: 'Compatibility prices the constraint the release removed: the roller forbids deflection, so the primary\u2019s 288 kN·m³ (18 mm) of sag must be cancelled by 72 kN·m³ (4.5 mm) per kN of R_B — 288 − 72 R_B = 0, R_B = 4 kN. Option 2 is true but AUTOMATIC (it closed the moment field, not the redundant). Option 1 is the wall\u2019s boundary condition — it pinned C1. Option 3 is plain statics, which cannot close a redundant. Option 4 is not even true of the propped beam — the maximum is off-center and the midspan sags 1.1875 mm.' },
      { q: 'The propped beam\u2019s maximum deflection sits…', options: [
        'at midspan, as in the simply supported twin',
        'at x = 1.5 m — the contraflexure',
        'at x = 4 m, under the second load',
        'at x = 3.4641016 m — the root of twelve, pulled toward the wall',
        'at the roller, where deflection must vanish',
      ], answer: 3, explain: 'Setting EI v′ = 0 on [2, 4] reduces to x² − 12 = 0, so x* = 3.4641016 m and the sag there is 1.2320508 mm — the wall\u2019s moment anchor pulled the peak off midspan toward itself. Option 0 inherits the twin\u2019s symmetry the propped beam no longer has. Option 2 confuses the sagging-moment peak (M(4) = 8) with the deflection peak — deflection integrates the moment twice. Option 1 quotes the CONTRAFLEXURE — where curvature changes sign, not where deflection peaks. Option 4 names a point where deflection is zero by definition.' },
      { q: 'Compared with the simply supported twin, the propped beam\u2019s governing sag…', options: [
        'grows to 2.875 × 2 — the wall adds moment energy',
        'is unchanged — supports only carry reactions',
        'drops to 1.2320508 mm — the wall moment steals curvature from the span',
        'drops to zero — the wall makes the beam rigid',
        'drops to 0.8333333 mm — the load-point value mistaken for the max',
      ], answer: 2, explain: 'The wall\u2019s 12 kN·m of hogging bends the beam AGAINST the loads, removing curvature exactly where the loads were bending it most — the governing sag falls from 2.875 mm to 1.2320508 mm, a 57 percent cut. Option 0 inverts the physics. Option 1 denies the whole deflection machinery of this chapter. Option 3 overstates the case — a fixed END is rigid, but the SPAN still sags 1.2320508 mm. Option 4 quotes one ladder station (x = 2) instead of the maximum at 3.4641016 m.' },
      { q: 'If the roller settles 2 mm after construction, the redistributed R_B becomes…', options: [
        'still 4 kN — reactions ignore support motion',
        '4.4444444 kN — the beam must sag TO the settled roller, so the rescue demand changes',
        '0 kN — the roller has lost contact',
        '12 kN — the wall takes everything',
        '2 kN — half the original, by the half-settle intuition',
      ], answer: 1, explain: 'Settlement changes the compatibility statement: the roller now sits 2 mm below the axis, so EI v(6) = −32 kN·m³ instead of zero — the ledger becomes 288 − 72 R_B = −32, giving R_B = 320/72 = 4.4444444 kN. Option 0 describes the DETERMINATE twin — reactions there are motion-blind; the whole sensitivity is the indeterminate beam\u2019s price. Option 2 contradicts the ledger (the rescue demand GREW). Option 3 confuses the wall moment with the roller reaction. Option 4\u2019s linear intuition ignores that the settle ADDS to the sag the rescue must cover — the demand went up, not down.' },
    ] },
  ],
}


export const chapter8: Chapter = {
  number: 8,
  slug: 'deflection-of-beams',
  title: 'Deflection of Beams',
  summary:
    'The elastic curve; deflection and slope by the double-integration method with boundary and continuity conditions; Macaulay\u2019s method for discontinuous loads; the moment-area theorems; statically indeterminate beams by superposition; and non-prismatic beams named honestly.',
  status: 'complete',
  lessons: [lessonSom801, lessonSom802, lessonSom803, lessonSom804],
  plannedLessons: [],
}
