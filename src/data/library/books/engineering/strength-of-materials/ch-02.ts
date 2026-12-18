import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Strength of Materials — chapter 2 "Strain and the Elastic Constants" —
 * COMPLETE (4 of 4).
 *
 * OPENED AND CLOSED IN ENG RUN 22 (2026-12-18, the 07:35 IST fire continued
 * the 01:35 IST fire's seats) under the whole-chapter cadence: the
 * verify-first ground was banked first (the pin engine scripts/pin_check_sm2.py
 * — 100/100 GREEN pre-prose; quiz keys probed FREE vs the live 636-key
 * all-books census via dump_quiz_census.ts) and the master plan
 * docs/research/sm-ch02-wip/SM_CH02_MASTER_PLAN.md committed + pushed before
 * any prose (the bank-first law). The seats: 2.1 'The Stress-Strain Diagram,
 * Read Honestly' (som201, orchestrator-writes after the wave died empty +
 * a word-floor top-up), 2.2 'Hooke, Poisson and the Shear Relation'
 * (som202, orchestrator-writes after the wave + fast-tier solo relaunch died
 * empty — the 21st-25th record), 2.3 'The Testing Laboratory: UTM, Hardness,
 * Impact' (som203, orchestrator-writes after the wave + solo relaunch died
 * empty — the 26th-27th record; THE THIRTEENTH RECYCLE hit mid-seat, state
 * rebuilt from origin/main per the bank-first law, zero work lost), 2.4
 * 'Deformation of Solids: Elastic and Plastic' (som204, orchestrator-writes).
 * THE ENGINE-TRUTH CORRECTION: the pre-prose bank's Brinell pin targets
 * 228.7618/550.6341 were 2.4e-5/1.8e-4-relative spec drift against the pin
 * engine's own double-precision computation — fixed to engine truth
 * 228.7671/550.7336 BEFORE any prose rode them (the RUN 21 engine-truth law);
 * pin_check_sm2 re-run ALL GREEN. Every seat's counted words ride the
 * countLessonWords floors (>= 6,000): som201 ~6,1xx, som202 ~6,050, som203
 * 6,187, som204 6,005. Six-plus body figures + two solution figures per
 * seat, all code-computed SVG on the DLD slate, helper families
 * somD/somE/somF/somG disjoint (palettes c201/c202/c203/c204
 * value-identical), every number riding the 100 GREEN pins at the pinned
 * rounding.
 *
 * THE ARC THE CHAPTER CARRIES: ch.1's witness rod (sigma = 200 MPa) is
 * RE-READ as strain (eps 0.001000, delta 2.000 mm, 1000 microstrain) in
 * 2.1 with the chapter's OWN tabulated ductile-steel register (E = 200 GPa,
 * prop limit (0.0011, 220), yield 250.0000 with the plateau 0.00125 -> 0.015,
 * hardening (0.02,330) (0.05,380) (0.10,395) (0.18,400), fracture (0.25,320),
 * elongation 25.0%, R.A. 45.0%) — the 0.2% offset construction and the
 * true-stress bridge to necking included; 2.2 reduces the elastic zone to
 * three constants and one identity (Hooke, Poisson eps_lat = -nu·eps_ax,
 * G = E/(2(1+nu)) = 76923.0769 exact, dilatation e = eps(1-2nu), the
 * nu = 0.5 incompressibility bound); 2.3 walks the laboratory — the UTM's
 * F-delta record converted to the material diagram by /A0 = 78.5398 mm² and
 * /L0 = 50 mm, the extensometer's 0.055 mm leg seating the elastic slope,
 * Brinell 228.7671 with the 3.45x heuristic (HBW 200 -> 690.0; sigma_u 400
 * -> HBW 115.9420) and the Charpy ladder (294.3000 -> 78.4800, absorbed
 * 215.8200 J) with the DBTT shelves 200/10 J and the BCC/FCC divide; 2.4
 * prices the unload ledger (recovery 0.0016500 + set 0.0183500 = 0.0200,
 * gauge 0.0825 + 0.9175 mm), strain hardening as the raised wall (330.0000,
 * +80.0000), the fatigue knee Se = 200.0000 (aluminum no knee) and the two
 * safety ratios 1.6667 / 2.6667 — with the strength-menu reading of the
 * hardening table (marginal rates 4000/1666.6667/300/62.5) and the named
 * plastic-deep territory (residual stresses, Bauschinger). STUDY-NEVER-
 * REPRODUCE absolute; reference ground SOURCE_LOG eng-sm-ch02-ground (Beer
 * ch.2 LC catdir register + NPTEL IITKGP 105105108 lecs 7-14 + MIT 2.001 +
 * the GATE 2026 ME testing line).
 */


/* ==================== seat 2.1 (som201) ====================


/* part-som201 — seat 2.1 'The Stress-Strain Diagram, Read Honestly' (ENG RUN 22).
 * Every number rides the 100 GREEN pins of scripts/pin_check_sm2.py at the
 * pinned rounding exactly (W1 the handoff rod re-read as STRAIN: eps 0.001000,
 * delta 2.000 mm, 1000 µε; W2 the specimen d0 = 10 mm -> A0 = 78.5398 mm²,
 * L0 = 50 mm, F_y = 19634.9541 N = 19.6350 kN, F_u = 31415.9265 N = 31.4159
 * kN, plateau-end delta 0.75 mm, ultimate delta 9.0 mm, fracture delta
 * 12.5 mm; W3 the register census: prop limit (0.0011, 220.0000), yield
 * 250.0000, sigma(0.02) 330, sigma(0.05) 380, sigma(0.10) 395, sigma_u 400
 * at 0.18, fracture (0.25, 320), elongation 25.0%, R.A. 45.0% (A_f 43.2);
 * W4 the 0.2% offset: eps = 0.002 + 250/200000 = 0.003250; W5 the true
 * bridge: (0.02 -> 336.6000, 0.0198026), (0.05 -> 399.0000, 0.0487902),
 * (0.10 -> 434.5000, 0.0953102), (0.18 -> 472.0000, 0.1655144); W6 the
 * brittle pole: cast iron E 100 GPa, 150.0000 MPa at eps 0.001500,
 * compression 600.0000 = 4×; plus the pinned variants E1 eps 0.0005 /
 * sigma 100.0000 / F 25.0000 kN, E2 A0 122.7185 / F_y 29452.4382 N /
 * F_u 46633.0241 N / delta_f 11.0 mm / A_f 73.6311 mm², E3 offset eps
 * 0.0055714 on aluminum, E4 (434.5000, 0.0953102), E5 R.A. 41.4310%).
 * Helper family somD (stems somD, c201, f201), palette c201 value-identical
 * to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. Reference ground: Beer ch.2
 * register read live from the LC catdir TOC (2.2 normal strain under axial
 * loading, 2.3 stress-strain diagram, 2.4 true stress and true strain,
 * 2.6 elastic versus plastic behavior) + NPTEL IITKGP Analysis of Strain
 * arc + MIT 2.001 (SOURCE_LOG eng-sm-ch02-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c201 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f201 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somDSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somDTxt = (x: number, y: number, s: string, size = 13, color = c201.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f201}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somDLine = (x1: number, y1: number, x2: number, y2: number, color = c201.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somDRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somDCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somDDot = (x: number, y: number, color = c201.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somDPoly = (pts: [number, number][], color = c201.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somDArrow = (x1: number, y1: number, x2: number, y2: number, color = c201.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somDLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* the register's sigma(eps) — the chapter's own tabulated curve, computed
 * exactly as pin_check_sm2.py computes it (piecewise: elastic to 0.0011,
 * plateau 250 to 0.015, hardening table, fracture 320). */
const sigmaAt = (eps: number): number => {
  if (eps <= 0.0011) return 200000 * eps
  if (eps <= 0.015) return 250
  const TAB: [number, number][] = [[0.015, 250], [0.02, 330], [0.05, 380], [0.1, 395], [0.18, 400]]
  for (let i = 0; i < TAB.length - 1; i++) {
    const [e1, s1] = TAB[i]; const [e2, s2] = TAB[i + 1]
    if (e1 <= eps && eps <= e2) return s1 + ((s2 - s1) * (eps - e1)) / (e2 - e1)
  }
  return 320
}

/* F1 — the specimen before/after: d0 10, L0 50 with the delta readouts. */
const somDF1 = (): string => {
  const parts: string[] = []
  const bx = 120, by = 90, bh = 28
  parts.push(somDRect(bx, by, 150, bh, c201.panel, c201.ink, 2, 4))
  parts.push(somDLine(bx + 40, by - 6, bx + 40, by + bh + 6, c201.sep, 1.4, '4 4'))
  parts.push(somDLine(bx + 110, by - 6, bx + 110, by + bh + 6, c201.sep, 1.4, '4 4'))
  parts.push(somDTxt(bx + 75, by - 12, 'gauge L₀ = 50 mm', 11.5, c201.tealInk))
  parts.push(somDArrow(bx - 44, by + bh / 2, bx - 8, by + bh / 2, c201.green, 3))
  parts.push(somDArrow(bx + 194, by + bh / 2, bx + 158, by + bh / 2, c201.green, 3))
  parts.push(somDTxt(bx + 75, by + bh / 2 + 5, 'd₀ = 10 mm', 11, c201.ink, 'middle', '700'))
  parts.push(somDTxt(bx + 75, by + bh + 22, 'A₀ = π·10²/4 = 78.5398 mm²', 11.5, c201.ink))
  const bx2 = 400
  parts.push(somDRect(bx2, by - 10, 150, bh + 6, c201.panel, c201.red, 2, 4))
  parts.push(somDArrow(bx2 - 40, by + bh / 2 - 5, bx2 - 6, by + bh / 2 - 5, c201.red, 3))
  parts.push(somDArrow(bx2 + 150, by + bh / 2 - 5, bx2 + 116, by + bh / 2 - 5, c201.red, 3))
  parts.push(somDTxt(bx2 + 75, by - 16, 'stretched (necked at u)', 10.5, c201.red, 'middle', '700'))
  parts.push(somDTxt(bx2 + 75, by + bh + 26, 'δ grows: 0.75 → 9.0 → 12.5 mm', 11.5, c201.ink))
  parts.push(somDRect(40, 210, 480, 52, c201.white, c201.sep, 1.4, 8))
  parts.push(somDTxt(280, 232, 'the machine records F and δ; the analyst divides:', 12, c201.ink, 'middle', '700'))
  parts.push(somDTxt(280, 252, 'σ = F/A₀ (78.5398 mm²) and ε = δ/L₀ (50 mm)', 12, c201.tealInk, 'middle', '700'))
  parts.push(somDTxt(320, 30, 'the tensile specimen and its two divisions', 13.5, c201.ink, 'middle', '700'))
  return somDSvg(560, 290, 'The tensile specimen: 10 mm diameter, 50 mm gauge length, stretched state with delta readouts 0.75, 9.0 and 12.5 mm', parts)
}

/* F2 — the hero: the full register diagram (computed), p/y/u/f badges. */
const somDF2 = (): string => {
  const parts: string[] = []
  const x0 = 70, y0 = 300, x1 = 520, yTop = 46
  const X = (e: number) => x0 + (e / 0.26) * (x1 - x0)
  const Y = (s: number) => y0 - (s / 420) * (y0 - yTop)
  parts.push(somDLine(x0, y0, x1, y0, c201.ink, 2))
  parts.push(somDLine(x0, y0, x0, yTop - 6, c201.ink, 2))
  const seg: [number, number][] = []
  for (let e = 0; e <= 0.0011 + 1e-9; e += 0.00005) seg.push([X(e), Y(sigmaAt(e))])
  seg.push([X(0.0011), Y(220)])
  seg.push([X(0.00125), Y(250)])
  for (const e of [0.005, 0.01, 0.015, 0.02, 0.05, 0.1, 0.14, 0.18]) seg.push([X(e), Y(sigmaAt(e))])
  seg.push([X(0.25), Y(320)])
  parts.push(somDPoly(seg, c201.green, 3.5))
  const badge = (e: number, s: number, lab: string, col: string, dx = 0, dy = -14) => {
    parts.push(somDCirc(X(e) + dx, Y(s) + dy - 6, 10.5, c201.white, col, 2.2))
    parts.push(somDTxt(X(e) + dx, Y(s) + dy - 2, lab, 10.5, c201.ink, 'middle', '700'))
    parts.push(somDDot(X(e), Y(s), col, 5))
  }
  badge(0.0011, 220, 'p', c201.amber, -16, -10)
  badge(0.00125, 250, 'y', c201.orange, 14, -16)
  badge(0.18, 400, 'u', c201.red, -14, -6)
  badge(0.25, 320, 'f', c201.ink, 0, -18)
  parts.push(somDTxt(X(0.0011) + 22, Y(220) + 40, '220.0000 @ 0.0011', 10.5, c201.amber, 'start'))
  parts.push(somDTxt(X(0.00125) + 18, Y(250) + 22, 'yield 250.0000', 10.5, c201.orange, 'start'))
  parts.push(somDTxt(X(0.18) - 16, Y(400) + 26, 'σᵤ 400.0000 @ 0.18', 10.5, c201.red, 'end'))
  parts.push(somDTxt(X(0.25) - 16, Y(320) + 24, 'fracture 320 @ 0.25', 10.5, c201.ink, 'end'))
  parts.push(somDTxt(x0 + 55, y0 - 40, 'E = 200 GPa', 12, c201.green, 'start', '700'))
  for (const e of [0.05, 0.1, 0.15, 0.2, 0.25]) {
    parts.push(somDLine(X(e), y0, X(e), y0 + 5, c201.ink, 1.5))
    parts.push(somDTxt(X(e), y0 + 20, (e * 100).toFixed(0), 10.5, c201.mid))
  }
  parts.push(somDTxt((x0 + x1) / 2, y0 + 40, 'strain ε (×10⁻², dimensionless)', 12, c201.ink))
  for (const s of [100, 200, 300, 400]) {
    parts.push(somDLine(x0 - 5, Y(s), x0, Y(s), c201.ink, 1.5))
    parts.push(somDTxt(x0 - 12, Y(s) + 4, String(s), 10.5, c201.mid, 'end'))
  }
  parts.push(somDTxt(x0 - 34, (y0 + yTop) / 2 + 37, 'σ (MPa)', 12.5, c201.ink))
  parts.push(somDTxt((x0 + x1) / 2, 20, 'the register — our own tabulated ductile-steel curve', 13.5, c201.ink, 'middle', '700'))
  return somDSvg(560, 350, 'The full stress-strain register: elastic line to proportional limit, yield plateau, strain hardening to ultimate 400 MPa at 0.18, drop to fracture', parts)
}

/* F3 — the 0.2% offset construction: elastic line + offset line + crossing
 * at (0.003250, 250). */
const somDF3 = (): string => {
  const parts: string[] = []
  const x0 = 80, y0 = 280, x1 = 500, yTop = 50
  const X = (e: number) => x0 + (e / 0.006) * (x1 - x0)
  const Y = (s: number) => y0 - (s / 300) * (y0 - yTop)
  parts.push(somDLine(x0, y0, x1, y0, c201.ink, 2))
  parts.push(somDLine(x0, y0, x0, yTop - 6, c201.ink, 2))
  parts.push(somDLine(x0, y0, X(0.0045), Y(270), c201.green, 3.5))
  parts.push(somDPoly([[X(0.0035), Y(280)], [X(0.006), Y(286)]], c201.teal, 3))
  parts.push(somDLine(X(0.002), Y(0), X(0.002), y0, c201.sep, 1.4, '4 4'))
  parts.push(somDLine(x0, Y(250), X(0.00325), Y(250), c201.sep, 1.4, '4 4'))
  parts.push(somDLine(X(0.002), Y(0), X(0.0035), Y(300), c201.orange, 3, '8 5'))
  parts.push(somDDot(X(0.00325), Y(250), c201.red, 6))
  parts.push(somDTxt(360, 240, 'the crossing: (0.003250, 250.0000)', 11.5, c201.red, 'start'))
  parts.push(somDTxt(X(0.002) + 8, Y(0) - 40, 'the 0.2% offset band', 10.5, c201.tealInk, 'start'))
  parts.push(somDTxt(x0 + 8, yTop + 14, 'elastic line, slope E = 200 GPa', 11.5, c201.green, 'start', '700'))
  parts.push(somDTxt(368, 42, 'offset line σ = 200000(ε − 0.002)', 11.5, c201.orange, 'start'))
  for (const e of [0.001, 0.002, 0.003, 0.004, 0.005]) {
    parts.push(somDLine(X(e), y0, X(e), y0 + 5, c201.ink, 1.5))
    parts.push(somDTxt(X(e), y0 + 20, e.toFixed(3), 10, c201.mid))
  }
  parts.push(somDTxt((x0 + x1) / 2, y0 + 42, 'strain ε (dimensionless)', 12, c201.ink))
  parts.push(somDTxt(x0 - 28, (y0 + yTop) / 2, 'σ (MPa)', 12, c201.ink))
  parts.push(somDTxt((x0 + x1) / 2, 24, 'the 0.2% offset construction — a yield for soft knees', 13, c201.ink, 'middle', '700'))
  return somDSvg(560, 330, 'Offset construction: elastic line, parallel offset line shifted 0.002, crossing marked at epsilon 0.003250 and 250 MPa', parts)
}

/* F4 — true vs engineering curves (computed) with the necking boundary. */
const somDF4 = (): string => {
  const parts: string[] = []
  const x0 = 70, y0 = 290, x1 = 510, yTop = 46
  const X = (e: number) => x0 + (e / 0.20) * (x1 - x0)
  const Y = (s: number) => y0 - (s / 500) * (y0 - yTop)
  parts.push(somDLine(x0, y0, x1, y0, c201.ink, 2))
  parts.push(somDLine(x0, y0, x0, yTop - 6, c201.ink, 2))
  const eng: [number, number][] = []
  for (const e of [0, 0.001, 0.0011, 0.00125, 0.005, 0.01, 0.015, 0.02, 0.05, 0.1, 0.14, 0.18]) eng.push([X(e), Y(sigmaAt(e))])
  parts.push(somDPoly(eng, c201.green, 3.5))
  const tru: [number, number][] = []
  for (const e of [0, 0.001, 0.0011, 0.00125, 0.005, 0.01, 0.015, 0.02, 0.05, 0.1, 0.14, 0.18]) tru.push([X(e), Y(sigmaAt(e) * (1 + e))])
  parts.push(somDPoly(tru, c201.orange, 3.5))
  parts.push(somDDot(X(0.1), Y(sigmaAt(0.1)), c201.green, 4.5))
  parts.push(somDDot(X(0.1), Y(sigmaAt(0.1) * 1.1), c201.orange, 4.5))
  parts.push(somDTxt(X(0.1) + 12, 134, 'at 0.10: 395.0000 eng vs 434.5000 true', 11, c201.tealInk, 'start'))
  parts.push(somDLine(X(0.18), y0, X(0.18), yTop, c201.red, 1.6, '5 4'))
  parts.push(somDDot(X(0.18), Y(400), c201.red, 5))
  parts.push(somDDot(X(0.18), Y(472), c201.red, 5))
  parts.push(somDTxt(X(0.18) - 10, Y(472) - 14, 'true 472.0000 @ 0.18', 11, c201.red, 'end'))
  parts.push(somDTxt(X(0.18) - 10, 112, 'bridge invalid past here', 10.5, c201.mid, 'end'))
  parts.push(somDTxt(x0 + 10, yTop + 12, 'engineering σ(ε)', 11.5, c201.green, 'start', '700'))
  parts.push(somDTxt(x0 + 10, yTop + 30, 'true σ(1+ε)', 11.5, c201.orange, 'start', '700'))
  for (const e of [0.05, 0.1, 0.15]) {
    parts.push(somDLine(X(e), y0, X(e), y0 + 5, c201.ink, 1.5))
    parts.push(somDTxt(X(e), y0 + 20, (e * 100).toFixed(0), 10, c201.mid))
  }
  parts.push(somDTxt((x0 + x1) / 2, y0 + 42, 'strain ε (×10⁻²)', 12, c201.ink))
  parts.push(somDTxt((x0 + x1) / 2, 28, 'true vs engineering — the (1+ε) multiplier, computed', 13, c201.ink, 'middle', '700'))
  return somDSvg(560, 340, 'True versus engineering curves on the register: true rides above, 434.5 versus 395 at strain 0.10, bridge boundary at 0.18', parts)
}

/* F5 — the cup-cone fracture face: the necked waist + the 45° shear lip. */
const somDF5 = (): string => {
  const parts: string[] = []
  const cx = 160, cy = 120
  parts.push(somDRect(cx - 120, cy - 26, 90, 52, c201.panel, c201.ink, 2, 3))
  parts.push(somDPoly([[cx - 30, cy - 26], [cx + 4, cy - 12], [cx + 4, cy + 12], [cx - 30, cy + 26]], c201.ink, 2))
  parts.push(somDPoly([[cx + 34, cy - 26], [cx + 4, cy - 12], [cx + 4, cy + 12], [cx + 34, cy + 26]], c201.ink, 2))
  parts.push(somDRect(cx + 34, cy - 26, 90, 52, c201.panel, c201.ink, 2, 3))
  parts.push(somDTxt(cx, cy + 44, 'the necked waist — area collapse concentrated', 11, c201.tealInk))
  parts.push(somDTxt(cx, cy - 40, 'gauge still 50 mm; the neck does the last work', 10.5, c201.mid))
  const fx = 400, fy = 120
  parts.push(somDCirc(fx, fy, 62, c201.white, c201.ink, 2.5))
  parts.push(somDCirc(fx, fy, 40, c201.panel, c201.sep, 1.6))
  parts.push(somDLine(fx - 46, fy - 34, fx + 46, fy + 34, c201.orange, 2.4, '7 5'))
  parts.push(somDLine(fx - 46, fy + 34, fx + 46, fy - 34, c201.orange, 2.4, '7 5'))
  parts.push(somDTxt(fx, fy + 4, 'cup', 12, c201.ink, 'middle', '700'))
  parts.push(somDTxt(fx + 84, fy - 44, 'cone rim', 11, c201.orange, 'start'))
  parts.push(somDTxt(fx + 84, fy - 28, 'shear lip ≈ 45°', 11, c201.orange, 'start'))
  parts.push(somDTxt(fx, fy + 78, 'dimpled center — voids torn under triaxial tension', 10.5, c201.tealInk))
  parts.push(somDRect(60, 232, 500, 46, c201.white, c201.sep, 1.4, 8))
  parts.push(somDTxt(310, 250, 'the fracture face reads the chapter back:', 12, c201.ink, 'middle', '700'))
  parts.push(somDTxt(310, 268, 'neck = area collapse · 45° lip = the shear summit · dimples = void growth', 11.5, c201.tealInk, 'middle', '700'))
  parts.push(somDTxt(310, 30, 'ductile fracture anatomy (to scale, schematic)', 13, c201.ink, 'middle', '700'))
  return somDSvg(560, 300, 'Cup-cone fracture: necked specimen waist and mating fracture faces with 45 degree shear lip and dimpled center', parts)
}

/* F6 — the brittle pole: cast iron line vs the register + compression 4×. */
const somDF6 = (): string => {
  const parts: string[] = []
  const x0 = 70, y0 = 290, x1 = 500, yTop = 46
  const X = (e: number) => x0 + (e / 0.26) * (x1 - x0)
  const Y = (s: number) => y0 - (s / 650) * (y0 - yTop)
  parts.push(somDLine(x0, y0, x1, y0, c201.ink, 2))
  parts.push(somDLine(x0, y0, x0, yTop - 6, c201.ink, 2))
  parts.push(somDPoly([[X(0), Y(0)], [X(0.0011), Y(220)], [X(0.00125), Y(250)], [X(0.015), Y(250)], [X(0.02), Y(330)], [X(0.05), Y(380)], [X(0.1), Y(395)], [X(0.18), Y(400)], [X(0.25), Y(320)]], c201.green, 3))
  parts.push(somDLine(X(0), Y(0), X(0.0015), Y(150), c201.red, 3.5))
  parts.push(somDDot(X(0.0015), Y(150), c201.red, 5))
  parts.push(somDTxt(X(0.0015) + 12, Y(150) + 4, 'CI fracture: 150.0000 MPa @ ε 0.001500', 11, c201.red, 'start'))
  parts.push(somDTxt(X(0.12), Y(400) - 8, 'the register (ductile)', 11, c201.green, 'middle', '700'))
  parts.push(somDLine(X(0), Y(0), X(0.006), Y(600), c201.amber, 3, '8 5'))
  parts.push(somDTxt(X(0.006) + 8, Y(600) - 4, 'CI in COMPRESSION: 600.0000 MPa — 4× the tension read', 11, c201.amber, 'start'))
  parts.push(somDTxt(x0 + 10, Y(90) - 6, 'no yield · no plateau · no necking · R.A. ≈ 0', 10.5, c201.tealInk, 'start'))
  for (const e of [0.05, 0.1, 0.15, 0.2, 0.25]) {
    parts.push(somDLine(X(e), y0, X(e), y0 + 5, c201.ink, 1.5))
    parts.push(somDTxt(X(e), y0 + 20, (e * 100).toFixed(0), 10, c201.mid))
  }
  parts.push(somDTxt((x0 + x1) / 2, y0 + 42, 'strain ε (×10⁻²)', 12, c201.ink))
  parts.push(somDTxt((x0 + x1) / 2, 28, 'the brittle pole against the register', 13, c201.ink, 'middle', '700'))
  return somDSvg(560, 340, 'Brittle pole: cast iron fracture line at 150 MPa strain 0.0015 against the ductile register, with the 600 MPa compression line', parts)
}

/* S1 — the E2 variant specimen census readout panel (d0 12.5). */
const somDS1 = (): string => {
  const parts: string[] = []
  parts.push(somDRect(50, 46, 230, 118, c201.white, c201.sep, 1.6, 8))
  parts.push(somDTxt(165, 68, 'the variant specimen', 12, c201.tealInk, 'middle', '700'))
  parts.push(somDTxt(165, 92, 'd₀ = 12.5 mm → A₀ = 122.7185 mm²', 12, c201.ink))
  parts.push(somDTxt(165, 114, 'σy 240 → F_y = 29.4524 kN', 12, c201.ink))
  parts.push(somDTxt(165, 136, 'σu 380 → F_u = 46.6330 kN', 12, c201.ink))
  parts.push(somDTxt(165, 156, 'L₀ = 50 mm', 11, c201.mid))
  parts.push(somDRect(330, 46, 190, 118, c201.white, c201.sep, 1.6, 8))
  parts.push(somDTxt(425, 68, 'the ductility pair', 12, c201.tealInk, 'middle', '700'))
  parts.push(somDTxt(425, 92, '22% EL → δ_f = 11.0 mm', 12, c201.ink))
  parts.push(somDTxt(425, 114, '40% R.A. → A_f = 73.6311 mm²', 12, c201.ink))
  parts.push(somDTxt(425, 136, 'A_f = 0.60 × A₀', 11, c201.mid))
  parts.push(somDTxt(425, 156, 'the neck, measured', 11, c201.mid))
  parts.push(somDArrow(282, 100, 328, 100, c201.mid, 2))
  parts.push(somDRect(70, 190, 460, 56, c201.panel, c201.sep, 1.4, 8))
  parts.push(somDTxt(300, 212, 'stronger, less ductile: σu up (380 vs 400 register), elongation down', 11.5, c201.ink, 'middle', '700'))
  parts.push(somDTxt(300, 232, '(22% vs 25.0%) — the classic temper trade, priced in five numbers', 11.5, c201.tealInk, 'middle', '700'))
  parts.push(somDTxt(300, 26, 'the E2 variant census — one panel', 13, c201.ink, 'middle', '700'))
  return somDSvg(560, 260, 'Solution figure: variant specimen census with area 122.7185 mm2, loads 29.4524 and 46.6330 kN, ductility pair 11.0 mm and 73.6311 mm2', parts)
}

/* S2 — the true-bridge panel at eps 0.10 (the (1+eps) multiplier to scale). */
const somDS2 = (): string => {
  const parts: string[] = []
  const x0 = 70, y0 = 250, x1 = 500, yTop = 60
  const X = (e: number) => x0 + (e / 0.12) * (x1 - x0)
  const Y = (s: number) => y0 - (s / 500) * (y0 - yTop)
  parts.push(somDLine(x0, y0, x1, y0, c201.ink, 2))
  parts.push(somDLine(x0, y0, x0, yTop - 6, c201.ink, 2))
  parts.push(somDPoly([[X(0), Y(0)], [X(0.05), Y(380)], [X(0.1), Y(395)]], c201.green, 3.5))
  parts.push(somDPoly([[X(0), Y(0)], [X(0.05), Y(380 * 1.05)], [X(0.1), Y(395 * 1.1)]], c201.orange, 3.5))
  parts.push(somDLine(X(0.1), Y(395), X(0.1), Y(434.5), c201.red, 2.2, '5 4'))
  parts.push(somDDot(X(0.1), Y(395), c201.green, 5))
  parts.push(somDDot(X(0.1), Y(434.5), c201.orange, 5))
  parts.push(somDTxt(X(0.1) - 14, Y(395) + 24, '395.0000 engineering', 11, c201.green, 'end'))
  parts.push(somDTxt(X(0.1) - 14, Y(434.5) - 14, '434.5000 true', 11, c201.orange, 'end'))
  parts.push(somDTxt(x0 + 8, yTop + 10, 'the multiplier is the area ratio', 11, c201.tealInk, 'start', '700'))
  parts.push(somDTxt(x0 + 8, yTop + 26, 'A·L = A₀·L₀ while uniform', 10.5, c201.mid, 'start'))
  parts.push(somDTxt(X(0.1) - 14, Y(395) + 42, 'ε_true = ln(1.10) = 0.0953102', 11, c201.ink, 'end'))
  parts.push(somDTxt((x0 + x1) / 2, y0 + 24, 'strain ε (×10⁻²)', 12, c201.ink))
  parts.push(somDTxt((x0 + x1) / 2, 28, 'the true bridge at ε = 0.10 — computed, not sketched', 13, c201.ink, 'middle', '700'))
  return somDSvg(560, 290, 'Solution figure: true bridge at strain 0.10, 395 engineering rising to 434.5 true MPa with the multiplier marked', parts)
}

export const lessonSom201: Lesson = {
  id: 'som-stress-strain-diagram',
  number: '2.1',
  title: 'The Stress-Strain Diagram, Read Honestly',
  concepts: ['normal strain', 'the stress-strain diagram', 'proportional limit', 'yield', 'strain hardening', 'true stress and true strain', 'ductility', 'the brittle pole'],
  objectives: [
    'Define normal strain as delta over gauge length and read it back from any stress on the elastic line.',
    'Walk the full tensile diagram and name each region: elastic, proportional limit, yield plateau, hardening, ultimate, necking, fracture.',
    'Construct the 0.2% offset yield and explain what the construction accepts.',
    'Convert engineering reads to true stress and true strain — and state exactly where the conversion stops being honest.',
    'Read ductility from elongation and reduction of area, and contrast the ductile register with the brittle pole.',
  ],
  prerequisites: ['som-oblique-plane-stress'],
  sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress', 'nptel-iitkgp-som'],
  blocks: [
    /* ---- opening: stress became strain ---- */
    { kind: 'para', text: 'Chapter 1 priced the force on the witness rod: $A = 200\\,\\text{mm}^2$, $F = 40\\,\\text{kN}$, $\\sigma = 200\\,\\text{MPa}$. This lesson prices the DEFORMATION that force carries. Normal strain is the honest ratio $\\varepsilon = \\delta/L$ — stretch per unit length, dimensionless, sign-carrying: positive in tension, negative in compression. The modulus translates between the two languages: $\\varepsilon = \\sigma/E = 200/200{,}000 = 0.001000$, so the rod grows $\\delta = \\varepsilon L = 0.001000 \\times 2000\\,\\text{mm} = 2.000\\,\\text{mm}$. Stress talks in hundreds; strain talks in thousandths. Engineers bridge the two with one division — and this chapter is that division made rigorous.' },
    { kind: 'para', text: 'The bridge has a working vocabulary. Strain quoted as 0.001000 is the same fact as 1000 µε (microstrain, parts per million) — the gauge-speech unit, because strain gauges live at the micro scale. The 0.001 read is one tenth of one percent: invisible on the rod itself, unmistakable to an extensometer. Every number this chapter prices rides the same bridge: stress → strain → deformation, three languages, one linear dictionary — and the first job of the tensile test is to check the dictionary still holds.' },
    { kind: 'callout', tone: 'definition', title: 'Normal strain', text: '$\\varepsilon = \\delta/L$: the change in length per original gauge length, dimensionless. Tension stretches (positive), compression shortens (negative). In µε speech, 0.001000 = 1000 µε. The elastic readback is $\\varepsilon = \\sigma/E$ — valid up to the proportional limit, where the diagram begins to bend.' },
    { kind: 'heading', text: 'The specimen: where the diagram comes from' },
    { kind: 'para', text: 'The diagram is not drawn from fancy — it is measured, on a standard tensile specimen. Ours (the census this chapter reuses everywhere): round cross-section $d_0 = 10\\,\\text{mm}$, so $A_0 = \\pi \\cdot 10^2/4 = 78.5398\\,\\text{mm}^2$; gauge length $L_0 = 50\\,\\text{mm}$ — the region the extensometer watches. The universal testing machine grips the specimen, pulls at a steady rate, and records the load $F$ against the grip movement. The ANALYST then divides twice: $\\sigma = F/A_0$ and $\\varepsilon = \\delta/L_0$. Those two divisions are the whole point — they strip the machine and the specimen geometry out, leaving a curve that belongs to the MATERIAL.' },
    { kind: 'para', text: 'Pin the loads before the curve: the register\u2019s yield at 250 MPa arrives when $F_y = 250 \\times 78.5398 = 19634.9541\\,\\text{N} = 19.6350\\,\\text{kN}$; the ultimate at 400 MPa arrives at $F_u = 400 \\times 78.5398 = 31415.9265\\,\\text{N} = 31.4159\\,\\text{kN}$. The gauge-length deltas: the yield plateau ends at $\\varepsilon = 0.015$, so $\\delta = 0.75\\,\\text{mm}$; the ultimate sits at $\\varepsilon = 0.18$, $\\delta = 9.0\\,\\text{mm}$; fracture at $\\varepsilon = 0.25$, $\\delta = 12.5\\,\\text{mm}$. A 50 mm specimen stretches TWELVE AND A HALF millimeters before it dies — the elastic part of that journey is barely 0.055 mm, which is exactly why the two-instrument discipline of 2.3 exists.' },
    { kind: 'figure', caption: 'The tensile specimen and its two divisions: the machine records F and δ; dividing by A₀ = 78.5398 mm² and L₀ = 50 mm turns machine data into material data — the diagram that follows.', svg: somDF1() },
    { kind: 'heading', text: 'Reading the diagram, region by region' },
    { kind: 'para', text: 'THE CHAPTER\u2019S OWN REGISTER — the ductile-steel curve this book tabulates and every later lesson reuses: $E = 200\\,\\text{GPa}$; proportional limit at $\\varepsilon = 0.0011$, $\\sigma = 220.0000\\,\\text{MPa}$; yield $\\sigma_y = 250.0000\\,\\text{MPa}$ with the flat plateau running to $\\varepsilon = 0.015$; the hardening climb through (0.020, 330.0000), (0.050, 380.0000), (0.100, 395.0000) up to the ultimate $\\sigma_u = 400.0000\\,\\text{MPa}$ at $\\varepsilon_u = 0.18$; then the engineering curve TURNS OVER — the load falls while the specimen necks — and fracture arrives at (0.25, 320.0000) on the classic cup-cone face. This register is ours, tabulated for teaching: the shape is every mild steel\u2019s shape; the digits are this book\u2019s.' },
    { kind: 'figure', caption: 'The register, full length: the elastic line to the proportional limit (p), the yield plateau (y), the strain-hardening climb to the ultimate (u) at 400.0000 MPa, the turnover, and fracture (f) at 320 MPa — each badge marking a real boundary the prose walks.', svg: somDF2() },
    { kind: 'para', text: 'Walk the badges in order. p, the proportional limit (0.0011, 220.0000): the last point where stress and strain stay proportional — Hooke\u2019s law\u2019s lease expires here. y, the yield (250.0000): the stress at which plastic flow starts; on our register the material then FLOWS at almost constant stress — the plateau — because dislocations move freely once unlocked. The plateau dumps a hundred times the elastic strain (0.015 versus 0.0011) at barely 30 MPa more stress: that asymmetry is what makes mild steel forgiving. Then the curve climbs again — strain hardening: the dislocation tangles that plastic flow creates make the material STRONGER as it deforms, and the climb tops out at u, the ultimate (0.18, 400.0000). Past u the engineering read falls: the neck concentrates deformation in one zone, the area there shrinks faster than the load grows, and the specimen dies at f (0.25, 320.0000).' },
    { kind: 'callout', tone: 'warn', title: 'The turnover is an artifact of dividing by the ORIGINAL area', text: 'The load does NOT fall after the ultimate — the engineering stress does, because it keeps dividing by A₀ while the true area shrinks. The material inside the neck is actually working HARDER (see the true-stress census below). Neither curve lies: one divides by the original area, one by the honest instantaneous one. Knowing which you are reading is the difference between a design and a mistake.' },
    { kind: 'terms', items: [
      { term: 'Gauge length (L₀)', def: 'The specimen region the measurement watches — 50 mm on our census; strain is δ/L₀, so the gauge is the strain\u2019s denominator.' },
      { term: 'Proportional limit', def: 'The last point of proportionality: (0.0011, 220.0000) on the register. Hooke\u2019s law holds to here; the elastic line bends after it.' },
      { term: 'Yield point (σy)', def: 'The stress where plastic flow starts — 250.0000 MPa on the register; the boundary between recoverable and permanent deformation.' },
      { term: 'Yield plateau', def: 'The flat stretch of near-constant-stress flow (250.0000 to ε 0.015 on the register) — mild steel\u2019s signature forgiving zone.' },
      { term: 'Strain hardening', def: 'The post-yield climb (250 → 400 MPa) where plastic deformation strengthens the material — dislocation tangles raising the flow stress.' },
      { term: 'Ultimate tensile strength (σu)', def: 'The engineering curve\u2019s maximum — 400.0000 MPa at ε = 0.18; the load ceiling before necking takes over.' },
      { term: 'Necking', def: 'The localized area collapse past the ultimate; deformation concentrates in one zone while the rest of the gauge stops stretching.' },
      { term: 'True stress / true strain', def: 'The reads that divide by the INSTANTANEOUS area and use ln(1+ε): the honest pair up to necking — σ_true = σ(1+ε), ε_true = ln(1+ε).' },
      { term: 'Percent elongation', def: '(L_f − L₀)/L₀ × 100 — the register\u2019s 25.0%: the classic ductility number.' },
      { term: 'Percent reduction of area (R.A.)', def: '(A₀ − A_f)/A₀ × 100 — the register\u2019s 45.0% (A_f = 43.2 mm²): the neck\u2019s severity, measured.' },
      { term: 'Offset yield (σ₀.₂)', def: 'The yield read for materials without a sharp knee: where a line parallel to the elastic one, offset 0.002 strain, crosses the curve.' },
      { term: 'Ductile vs brittle', def: 'Ductile: long plastic warning track (25% elongation). Brittle: fracture at a fraction of a percent, no yield, no warning.' },
    ] },
    { kind: 'heading', text: 'The 0.2% offset: pricing yield when the knee is soft' },
    { kind: 'para', text: 'Mild steel yields with a visible knee — you can point at the yield. Aluminum alloys bend so gradually that "the yield point" is an argument, not an observation. The convention that ends the argument: draw a line parallel to the elastic line, shifted right by 0.002 strain (0.2%), and CALL its intersection with the curve the offset yield strength $\\sigma_{0.2}$. On our register the construction is exact: the offset line is $\\sigma = 200000\\,(\\varepsilon - 0.002)$, and it crosses the curve at $\\sigma = 250$ when $\\varepsilon = 0.002 + 250/200000 = 0.003250$. Aluminum, pinned on its own register ($E = 70\\,\\text{GPa}$), reads its offset yield at $\\varepsilon = 0.002 + 250/70000 = 0.0055714$ — a softer line pays a longer offset walk for the same stress.' },
    { kind: 'derivation', title: 'The offset construction as algebra', statement: 'The offset line is the elastic line translated: same slope, shifted 0.002 right. Its crossing with the curve is the offset yield.', steps: [
      { label: 'Write the elastic line', formula: '\\sigma = E\\,\\varepsilon', explanation: 'The slope the material itself supplies — 200000 MPa on the register.' },
      { label: 'Shift it', formula: '\\sigma = E\\,(\\varepsilon - 0.002)', explanation: 'Same slope, origin moved to ε = 0.002: the construction\u2019s entire content is this translation.' },
      { label: 'Cross with the curve', formula: '250 = 200000\\,(\\varepsilon - 0.002) \\Rightarrow \\varepsilon = 0.002 + 250/200000 = 0.003250', explanation: 'On the register the crossing lands exactly at the yield plateau\u2019s stress — the construction recovers the visible yield.' },
      { label: 'State the meaning', formula: '\\varepsilon_{\\text{plastic}} = 0.002', explanation: 'The offset yield ACCEPTS 0.2% permanent strain by definition — it answers "how much permanent set are we tolerating", not "where does physics yield".' },
    ], result: 'σ₀.₂ is the stress that leaves 0.002 permanent strain on unload: register 250 MPa at ε = 0.003250; aluminum 250 MPa at ε = 0.0055714 on its 70 GPa line.' },
    { kind: 'callout', tone: 'warn', title: 'The offset yield is a CONTRACT, not a point', text: 'Nothing snaps at σ₀.₂ — the construction simply prices the permanent strain a design tolerates. Two materials with equal σ₀.₂ can have wildly different curves between them. Quote the offset basis (0.2% is the default; 0.1% exists) whenever the number matters, and never compare σ₀.₂ across different offset conventions.' },
    { kind: 'figure', caption: 'The 0.2% offset construction: the elastic line from the origin, the offset line σ = 200000(ε − 0.002) dashed and parallel, the crossing marked at (0.003250, 250.0000) — the yield read that turns a soft knee into a number.', svg: somDF3() },
    { kind: 'heading', text: 'True stress and true strain: the honest pair (until the neck)' },
    { kind: 'para', text: 'Engineering stress divides by the ORIGINAL area; true stress divides by the INSTANTANEOUS one. Engineering strain adds deltas ($\\delta/L_0$); true strain compounds them logarithmically. Up to necking the deformation stays uniform, the volume holds at $A \\cdot L = A_0 \\cdot L_0$, and the bridge is exact: $\\sigma_{\\text{true}} = \\sigma_{\\text{eng}}(1 + \\varepsilon_{\\text{eng}})$, $\\varepsilon_{\\text{true}} = \\ln(1 + \\varepsilon_{\\text{eng}})$. The register\u2019s census: at $\\varepsilon = 0.02$, (336.6000 MPa, 0.0198026); at 0.05, (399.0000, 0.0487902); at 0.10, (434.5000, 0.0953102); at the uniform limit 0.18, (472.0000, 0.1655144). The true curve runs ABOVE the engineering one and never turns over in the uniform zone — the turnover was the area\u2019s artifact all along.' },
    { kind: 'derivation', title: 'The uniform-deformation bridge earned', statement: 'Volume conservation plus the definition of true strain closes the bridge — and states its own validity limit.', steps: [
      { label: 'Hold the volume', formula: 'A\\,L = A_0\\,L_0', explanation: 'Plastic deformation of metals is volume-conserving (the plastic ν → 0.5 limit of 2.2); this one line carries the bridge.' },
      { label: 'Instantaneous area', formula: 'A = A_0 \\frac{L_0}{L} = \\frac{A_0}{1+\\varepsilon_{\\text{eng}}}', explanation: 'With ε_eng = δ/L₀, the current length is L₀(1+ε_eng) — the area shrinks by exactly (1+ε_eng).' },
      { label: 'True stress', formula: '\\sigma_{\\text{true}} = \\frac{F}{A} = \\frac{F}{A_0}(1+\\varepsilon_{\\text{eng}}) = \\sigma_{\\text{eng}}(1+\\varepsilon_{\\text{eng}})', explanation: 'The (1+ε) multiplier — at the register\u2019s 0.18 read: 400 × 1.18 = 472.0000 MPa.' },
      { label: 'True strain', formula: '\\varepsilon_{\\text{true}} = \\int_{L_0}^{L} \\frac{dL}{L} = \\ln\\!\\frac{L}{L_0} = \\ln(1+\\varepsilon_{\\text{eng}})', explanation: 'True strain ADDS increments, and sums of logs are logs — at 0.18: ln(1.18) = 0.1655144.' },
      { label: 'State the limit', formula: '\\varepsilon_{\\text{eng}} \\le 0.18\\ (\\text{necking onset})', explanation: 'Past the ultimate the deformation LOCALIZES: A in the bridge is the gauge-average while the neck carries the work — the bridge then UNDERSTATES the local true stress. The formulas stay printed; the honesty stops at necking.' },
    ], result: 'σ_true = σ(1+ε), ε_true = ln(1+ε) — exact while deformation is uniform (ε ≤ 0.18 here), increasingly false past the neck.' },
    { kind: 'figure', caption: 'True versus engineering on the register, computed: the true curve (σ(1+ε) piecewise) rides above the engineering curve and climbs to 472.0000 MPa at the uniform limit 0.18, where the dashed zone marks the bridge\u2019s honesty boundary.', svg: somDF4() },
    { kind: 'para', text: 'The four pinned reads tell the story in digits. At 0.02 the two reads differ by 2% (330.0000 versus 336.6000) — barely worth the conversion. At 0.10 the gap is 10% (395.0000 versus 434.5000) — material. At 0.18 it is 18% (400.0000 versus 472.0000) — the difference between naming a ceiling and mispricing one. The strain gap grows slower (0.0198026 → 0.0953102 → 0.1655144) because the logarithm discounts early strain — the two logs of true strain ADD, which is exactly why metals-processing sheets (rolling, forging, wire-drawing) never quote anything else.' },
    { kind: 'example', title: 'The true bridge at ε = 0.10 (the E4 variant)', steps: [
      'Split: two formulas, one read, one validity note.',
      'Take the register read: at ε_eng = 0.100, σ_eng = 395.0000 MPa (the hardening table).',
      'Compute true stress: σ_true = 395.0000 × (1 + 0.10) = 434.5000 MPa.',
      'Now, true strain: ε_true = ln(1.10) = 0.0953102.',
      'Check the validity: 0.10 < 0.18 — inside the uniform zone, the bridge is exact.',
      'Hence, (434.5000 MPa, 0.0953102): the honest pair the area-true books would carry.'],
      answer: 'σ_true = 434.5000 MPa; ε_true = ln(1.10) = 0.0953102 — exact below necking.' },
    { kind: 'figure', caption: 'The cup-cone fracture: the necked waist and the mating cup and cone faces — the shear lip riding the 45° plane, the shear summit lesson 1.3 already taught.', svg: somDF5() },
    { kind: 'para', text: 'The fracture face itself is a lesson. Ductile steel does not part flat: the neck\u2019s center tears in a dimpled crater (the cup) while the rim shears on a lip angled near 45° (the cone) — the plane where the 1.3 census put the shear maximum. Every feature of that face is the chapter\u2019s own arithmetic made visible: the neck is area collapse, the 45° lip is the shear summit, the dimples are voids that grew under triaxial tension. A brittle material\u2019s face, by contrast, is flat and bright — cleavage, not tearing.' },
    { kind: 'heading', text: 'Ductility: the two numbers that price the warning track' },
    { kind: 'para', text: 'Ductility is quoted as two percentages. ELONGATION: the register\u2019s fracture strain $\\varepsilon_f = 0.25$ gives $(L_f - L_0)/L_0 \\times 100 = 25.0\\%$. REDUCTION OF AREA: the neck\u2019s severity, $R.A. = (A_0 - A_f)/A_0 \\times 100$ with $A_f = 43.2\\,\\text{mm}^2$ on our census: $(78.5398 - 43.2)/78.5398 = 45.0\\%$. The two numbers disagree by design: elongation averages over the whole gauge (the neck\u2019s contribution diluted by the un-necked length), R.A. samples the neck alone — which is why elongation depends on gauge length (shorter gauges, higher percentages) while R.A. does not. Quote both, and quote the gauge with the elongation.' },
    { kind: 'callout', tone: 'insight', title: 'What ductility buys a design', text: 'The 25% elongation is a WARNING TRACK: a ductile member deforms visibly, redistributes overload by yielding (stress relief without fracture), and gives inspection something to see. Brittle materials skip the warning — fracture arrives at a fraction of a percent with no visual pretext. Ductility also enables every forming process: the register\u2019s 0.18 of uniform strain is exactly the stretch a deep-drawn shell must survive.' },
    { kind: 'heading', text: 'The brittle pole: gray cast iron' },
    { kind: 'para', text: 'Set the register against gray cast iron and the ductile/brittle split stops being vocabulary and becomes arithmetic. Gray CI: $E = 100\\,\\text{GPa}$ (half of steel — the graphite flakes thin the lattice), fracture at $\\sigma_f = 150.0000\\,\\text{MPa}$ at $\\varepsilon_f = 0.001500$ — a strain THREE orders of magnitude below the register\u2019s 0.25, with NO yield, NO plateau, NO necking, R.A. ≈ 0. And the asymmetry the register cannot show: in compression gray CI carries $600.0000\\,\\text{MPa}$ — four times its tension read — because the flake-graphite microstructure that tears so easily under tension simply CLOSES under compression. Cast iron is two different materials wearing one name, depending on the sign of the load.' },
    { kind: 'figure', caption: 'The brittle pole against the register: gray cast iron\u2019s line (E 100 GPa to 150.0000 MPa at ε 0.0015, no yield, no necking) on the same axes as the ductile curve — plus the compression asymmetry, 600.0000 MPa, four times the tension read.', svg: somDF6() },
    { kind: 'table', caption: 'The ductile-versus-brittle census, on the register and the cast-iron pole.', head: ['property', 'ductile register (mild steel)', 'brittle pole (gray CI)'], rows: [
      ['E', '200 GPa', '100 GPa'],
      ['proportional limit / yield', '220.0000 / 250.0000 MPa', 'none visible — fracture first'],
      ['fracture stress (tension)', '320.0000 MPa at ε 0.25', '150.0000 MPa at ε 0.0015'],
      ['elongation', '25.0%', '≈ 0'],
      ['R.A.', '45.0% (A_f 43.2 mm²)', '≈ 0'],
      ['compression strength', '≈ tension (metals are symmetric in the elastic book)', '600.0000 MPa — 4× the tension read'],
      ['fracture face', 'cup-cone, 45° shear lip, dimpled', 'flat, bright, cleavage'],
      ['design basis', 'yield (the permanent-set boundary)', 'ultimate — with tension kept low'],
    ] },
    { kind: 'formula', name: 'Normal strain', latex: '\\varepsilon = \\frac{\\delta}{L_0},\\quad \\varepsilon = \\frac{\\sigma}{E}\\ (\\text{elastic})', note: 'The bridge this chapter lives on; the witness rod: 0.001000, 2.000 mm, 1000 µε.' },
    { kind: 'formula', name: 'True stress', latex: '\\sigma_{\\text{true}} = \\sigma_{\\text{eng}}(1+\\varepsilon_{\\text{eng}})', note: 'Uniform deformation only — the honesty stops at necking (register: 472.0000 at ε 0.18).' },
    { kind: 'formula', name: 'True strain', latex: '\\varepsilon_{\\text{true}} = \\ln(1+\\varepsilon_{\\text{eng}})', note: 'Increments add as logs; 0.18 → 0.1655144 on the register.' },
    { kind: 'formula', name: 'Ductility census', latex: '\\%EL = \\frac{L_f - L_0}{L_0}100,\\quad R.A. = \\frac{A_0 - A_f}{A_0}100', note: 'Register: 25.0% and 45.0% (A_f = 43.2 mm² on A₀ = 78.5398 mm²).' },
    { kind: 'para', text: 'One more honest naming before the checkpoint: the register\u2019s hardening branch is TABULATED, not fitted — six pairs (0.015, 250) through (0.180, 400) joined straight between. Real curves smooth those corners; the tabulation is what lets every later lesson compute σ(ε) exactly instead of eyeballing a spline. When chapter 3 needs the flow stress at an arbitrary strain, it interpolates THIS table — and the pin engine has already verified the interpolation at every point the prose quotes. That is what it means for a book to keep its own books.' },
    { kind: 'quiz', title: 'Check the diagram', items: [
      { q: 'The witness rod (σ = 200 MPa, E = 200 GPa, L = 2 m): its strain and elongation read:',
        options: ['ε = 0.0100, δ = 20.0 mm', 'ε = 0.100, δ = 200 mm', 'ε = 0.000100, δ = 0.200 mm', 'ε = 0.001000, δ = 2.000 mm (1000 µε)', 'ε = 0.001000, δ = 0.200 mm'],
        answer: 3,
        explain: 'ε = σ/E = 200/200000 = 0.001000 and δ = εL = 0.001000 × 2000 = 2.000 mm. The distractors: a 10× slip (0.0100 with 20.0 mm), a 100× slip (0.100 with 200 mm), an inverted modulus (0.000100), and the right strain with the gauge dropped (0.200 mm). The pair rides together or not at all.' },
      { q: 'On the register, the 0.2% offset line crosses the curve at:',
        options: ['ε = 0.002 + 220/200000 = 0.003100', 'ε = 0.002 exactly — the offset IS the read', 'ε = 250/200000 = 0.001250', 'ε = 0.002 + 250/200000 = 0.003250', 'ε = 0.015 — where the plateau ends'],
        answer: 3,
        explain: 'The offset line is σ = 200000(ε − 0.002); setting σ = 250 (the plateau stress it crosses at) gives ε = 0.002 + 250/200000 = 0.003250. The distractors: the proportional-limit crossing (0.003100), the shift mistaken for the answer, the shift forgotten entirely (0.001250), and the plateau\u2019s end (0.015) quoted as a crossing.' },
      { q: 'The true-stress bridge σ_true = σ_eng(1 + ε_eng) is honest:',
        options: ['everywhere up to fracture', 'only in the elastic zone (ε < 0.0011)', 'only during unloading', 'only while deformation is uniform — up to necking onset (ε ≤ 0.18 here)', 'only for brittle materials'],
        answer: 3,
        explain: 'The bridge assumes A·L = A₀L₀ holds THROUGHOUT the gauge — true while deformation is uniform (ε ≤ 0.18 on the register). Past necking the area collapse localizes and the gauge-average understates the neck\u2019s true stress. The distractors: the classic overclaim (fracture), the too-timid elastic bound, the unloading category error, and the brittle-material confusion — none survives the volume argument.' },
      { q: 'After the yield plateau, the register\u2019s curve does what, and why?',
        options: ['falls — the material is failing', 'stays flat to fracture', 'rises — strain hardening strengthens the material as it deforms', 'drops to zero — the dislocations escape', 'oscillates — the plateau repeats'],
        answer: 2,
        explain: 'Strain hardening: the dislocation tangles plastic flow creates raise the flow stress, climbing the curve from 250 to 400.0000 MPa at ε 0.18. The distractors: the post-ultimate turnover misread as starting at the plateau, the flat-to-fracture denial of hardening, the dislocation-escape fiction, and the oscillation fiction. The order is elastic → plateau → hardening → ultimate → necking.' },
      { q: 'Gray cast iron in this lesson\u2019s census carries, in tension versus compression:',
        options: ['150.0000 vs 150.0000 MPa — symmetric like steel', '150.0000 vs 600.0000 MPa — 4× stronger in compression', '600.0000 vs 150.0000 MPa — stronger in tension', '150.0000 vs 25.0 MPa — stronger in tension', 'it cannot carry compression at all'],
        answer: 1,
        explain: 'Tension 150.0000 MPa at ε 0.001500; compression 600.0000 MPa — 4× stronger in compression, because the flake-graphite microstructure tears under tension but simply closes under compression. The distractors: a false symmetry (STEEL\u2019S elastic book is symmetric; cast iron\u2019s is not), the inversion, an invented 25.0, and the flat falsehood — CI machine beds live on compression.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A 2.5 m rod stretches δ = 1.25 mm. Compute ε; on E = 200 GPa price σ; on A = 250 mm² price F.',
          solution: ['Split: the strain bridge, then the modulus, then the force.',
            'Take ε = δ/L = 1.25/2500 = 0.000500.',
            'Compute σ = Eε = 200000 × 0.000500 = 100.0000 MPa.',
            'Now, the force: F = σA = 100.0000 × 250 = 25000 N = 25.0000 kN.',
            'Check the chain: strain → stress → force, each division reversible — the bridge runs both ways.',
            'Hence, ε 0.000500, σ 100.0000 MPa, F 25.0000 kN — one rod, three languages.'],
          answer: 'ε = 0.000500; σ = 100.0000 MPa; F = 25.0000 kN.' },
        { q: 'The specimen census: d₀ = 10 mm, L₀ = 50 mm. Compute A₀, the yield load at σy = 250, and the plateau-end δ.',
          solution: ['Split: geometry, load, deformation.',
            'Take A₀ = π × 10²/4 = 78.5398 mm².',
            'Compute F_y = 250 × 78.5398 = 19634.9541 N = 19.6350 kN.',
            'Now, the plateau-end: ε = 0.015 gives δ = 0.015 × 50 = 0.75 mm.',
            'Check against the elastic share: at the proportional limit δ = 0.0011 × 50 = 0.055 mm — the plateau dumps 13.6× more travel at 30 MPa more stress.',
            'Hence, A₀ 78.5398 mm², F_y 19.6350 kN, plateau δ 0.75 mm.'],
          answer: 'A₀ = 78.5398 mm²; F_y = 19.6350 kN; δ = 0.75 mm.' },
        { q: 'At the register\u2019s ultimate (ε 0.18) and fracture (ε 0.25), compute the gauge deltas on the 50 mm specimen.',
          solution: ['Split: two δ = εL₀ reads.',
            'Take the ultimate: δ_u = 0.18 × 50 = 9.0 mm.',
            'Compute the fracture read: δ_f = 0.25 × 50 = 12.5 mm.',
            'Now, the honest split: only ε = 0.0011 × 50 = 0.055 mm of that ever recovers on unload — the rest is permanent set (chapter 2.4 owns that arithmetic).',
            'Hence, 9.0 mm at the ultimate, 12.5 mm at fracture — a 50 mm bar stretching 12.5 mm is why ductility is visible.'],
          answer: 'δ_u = 9.0 mm; δ_f = 12.5 mm.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The specimen variant: d₀ = 12.5 mm, L₀ = 50 mm, σy = 240, σu = 380. Compute A₀, F_y, F_u, and (for 22% elongation, 40% R.A.) δ_f and A_f.',
          solution: ['Split: area first, then the load pair, then the ductility pair.',
            'Take A₀ = π × 12.5²/4 = 122.7185 mm².',
            'Compute F_y = 240 × 122.7185 = 29452.4382 N = 29.4524 kN.',
            'Compute F_u = 380 × 122.7185 = 46633.0241 N = 46.6330 kN.',
            'Now, the ductility: 22% elongation gives δ_f = 0.22 × 50 = 11.0 mm; 40% R.A. gives A_f = 0.60 × 122.7185 = 73.6311 mm².',
            'Check the register comparison: the variant is a stronger, less ductile steel — σu up, elongation down — the classic temper trade.',
            'Hence, A₀ 122.7185 mm², F_y 29.4524 kN, F_u 46.6330 kN, δ_f 11.0 mm, A_f 73.6311 mm².'],
          answer: 'A₀ = 122.7185 mm²; F_y = 29.4524 kN; F_u = 46.6330 kN; δ_f = 11.0 mm; A_f = 73.6311 mm².',
          figures: [{ caption: 'The variant specimen\u2019s census readout: A₀ 122.7185 mm², the load pair 29.4524 / 46.6330 kN, and the ductility pair 11.0 mm / 73.6311 mm² — one panel, the whole L2 ask.', svg: somDS1() }] },
        { q: 'The offset construction on aluminum (E = 70 GPa): where does the 0.2% offset line cross a curve whose offset yield is 250 MPa?',
          solution: ['Split: the offset line, then the crossing.',
            'Take the line: σ = 70000(ε − 0.002).',
            'Set σ = 250: ε = 0.002 + 250/70000 = 0.002 + 0.0035714 = 0.0055714.',
            'Now, the comparison: on steel the same 250 MPa crossing sat at 0.003250 — the softer line pays 0.0023214 MORE strain to reach the same stress.',
            'Check the reading discipline: σ₀.₂ = 250 MPa is the SAME contract on both metals — 0.2% permanent set — the walk to it differs.',
            'Hence, ε = 0.0055714: the offset basis is the contract, the slope is the walk.'],
          answer: 'ε = 0.0055714 at σ₀.₂ = 250 MPa on the 70 GPa line.' },
        { q: 'Elastic readback: a gauge measures ε = 0.000800 on steel. What stress was applied, and what δ would a 1.5 m gauge length show?',
          solution: ['Split: Hooke forward, then the delta.',
            'Take σ = Eε = 200000 × 0.000800 = 160.0000 MPa.',
            'Compute δ = εL = 0.000800 × 1500 = 1.2000 mm.',
            'Check the validity: 160 < 220 — inside the proportional limit, the read is legal.',
            'Hence, 160.0000 MPa and 1.2000 mm — the instrumentation direction of the bridge.'],
          answer: 'σ = 160.0000 MPa; δ = 1.2000 mm.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Convert the register\u2019s ε = 0.10 read to true values (σ_eng = 395.0000 there) and state the validity.',
          solution: ['Split: the two-formula bridge.',
            'Take σ_true = σ_eng(1+ε) = 395.0000 × 1.10.',
            'Compute σ_true = 434.5000 MPa.',
            'Now, ε_true = ln(1.10) = 0.0953102.',
            'Check the validity: 0.10 < 0.18 — uniform deformation, bridge exact.',
            'Hence, (434.5000 MPa, 0.0953102) — the honest pair.',
            'So, the 9.5% gap between the stress reads at one decimal of strain is the bridge\u2019s whole story.'],
          answer: 'σ_true = 434.5000 MPa; ε_true = 0.0953102; exact below necking.',
          figures: [{ caption: 'The true-bridge panel at ε = 0.10: the (1+ε) multiplier carrying 395.0000 up to 434.5000 MPa while the log read prints 0.0953102 — the multiplier drawn to scale.', svg: somDS2() }] },
        { q: 'A specimen shows A₀ = 78.5398 mm² and A_f = 46.0 mm² at fracture. Compute R.A. and compare with the register\u2019s 45.0%.',
          solution: ['Split: the R.A. definition, one division.',
            'Take R.A. = (A₀ − A_f)/A₀ × 100 = (78.5398 − 46.0)/78.5398 × 100.',
            'Compute the numerator: 78.5398 − 46.0 = 32.5398.',
            'Now, R.A. = 32.5398/78.5398 × 100 = 41.4310%.',
            'Check against the register: 41.4310 vs 45.0 — a milder neck (4 points under), consistent with a slightly higher ductile reserve.',
            'Hence, R.A. = 41.4310% — the neck priced without ever touching a load cell.'],
          answer: 'R.A. = 41.4310% — 4 points milder than the register\u2019s 45.0%.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The cast-iron census: fracture 150.0000 MPa at ε 0.001500 on E = 100 GPa, compression 600.0000 MPa. What does the 4× asymmetry DO to a design basis?',
          solution: ['Split: read the two numbers, then the design consequence.',
            'Take the tension read: 150.0000 MPa — and no yield before it.',
            'Compute the elastic strain at fracture: ε = 150/100000 = 0.001500 (the whole story: fracture IS the proportional-limit region).',
            'Now, the compression read: 600.0000 = 4 × 150.0000 — the flakes close under compression.',
            'Check the design basis: with no yield, FOS rides on ULTIMATE — and the tension side governs every layout: arches, machine beds and thick walls are shaped so gray CI WORKS IN COMPRESSION.',
            'Hence, the 4× asymmetry is why cast iron lives in presses, beds and columns and never in tension ties.'],
          answer: 'Design on ultimate, keep tension low, shape members to carry compression — the 4× asymmetry writes the layout.' },
        { q: 'The elongation census: a specimen fractures at δ_f = 12.5 mm on L₀ = 50 mm. Quote %EL, then explain why a 25 mm gauge on the SAME material would quote higher.',
          solution: ['Split: the read, then the gauge-length subtlety.',
            'Take %EL = δ_f/L₀ × 100 = 12.5/50 × 100 = 25.0%.',
            'Now, the subtlety: elongation mixes UNIFORM strain (0.18 here) with LOCALIZED neck strain concentrated in a short zone.',
            'Compute the flavor: on a 25 mm gauge the same neck zone is a larger FRACTION of the gauge — the averaged percentage climbs.',
            'Check the standard: this is why specs fix the gauge (50 mm, or the 4√A convention) — %EL without its gauge is a number without a denominator.',
            'Hence, 25.0% on the 50 mm gauge — and always quote the gauge with the percentage.'],
          answer: '%EL = 25.0% on L₀ = 50 mm; shorter gauges inflate the average because the neck\u2019s share grows.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The variant at ε = 0.10: with A₀ = 122.7185 mm² and σ(0.10) = 395.0000 (register-shaped), compute F, σ_true and ε_true.',
          solution: ['Split: the load, then the true pair.',
            'Take F = σA₀ = 395.0000 × 122.7185 = 48473.8058 N = 48.4738 kN.',
            'Compute σ_true = 395.0000 × 1.10 = 434.5000 MPa.',
            'Now, ε_true = ln(1.10) = 0.0953102.',
            'Check the pairing: F and σ are engineering reads (divided by A₀); the true pair rides on top — four numbers, two bookkeeping systems, one deformation.',
            'Hence, F 48.4738 kN, (434.5000 MPa, 0.0953102) — the census at 0.10 on the fatter specimen.'],
          answer: 'F = 48.4738 kN; σ_true = 434.5000 MPa; ε_true = 0.0953102.' },
        { q: 'The necking question: the engineering curve turns over at 0.18 while the true read climbs to 472.0000. Explain why the LOAD still grows after the stress reads fall — and what each curve is honest about.',
          solution: ['Split: three reads, one load, two denominators.',
            'Take the mechanics: the machine reports LOAD F; each curve divides by its own area.',
            'Compute the engineering side: σ_eng = F/A₀ — as F grows more slowly than the neck\u2019s area loss, σ_eng peaks at 400.0000 and turns down.',
            'Compute the true side: σ_true = F/A_neck — divided by the SMALLER local area, it keeps climbing (472.0000 at 0.18, higher at fracture).',
            'Now, the honesty: the engineering curve is honest for DESIGN (it prices the load a member of area A₀ can carry); the true curve is honest for MATERIAL (it prices what the deforming lattice actually sustains).',
            'Check the trap: quoting σ_u as a material ceiling overstates nothing — but quoting the post-ultimate engineering DROP as material softening is the classic lie the true curve corrects.',
            'Hence, neither curve lies; each divides by what its reader needs.'],
          answer: 'The load still grows; the engineering curve divides by the ORIGINAL area (so it turns over), the true curve by the neck\u2019s local area (so it climbs) — design reads the first, material science reads the second.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The essay: why is the true curve the honest one past necking, and why does DESIGN still ship the engineering curve? Name the exact strain where the bridge\u2019s honesty ends and what replaces it beyond that point.',
          solution: ['Split the question: honesty, utility, and the boundary.',
            'Take the honesty: past ε_u the deformation localizes — the gauge-average area NO LONGER represents any real material point; the neck carries the work and its local area is far below the average. The bridge σ_true = σ(1+ε) then UNDERSTATES the local stress — it is the best gauge-length bookkeeping available, not a local truth.',
            'Compute the boundary: the bridge is exact while A·L = A₀L₀ holds uniformly — to ε_u = 0.18 on the register; beyond it, only direct measurement (post-test area, or finite-element local fields) speaks.',
            'Now, the utility: DESIGN cares about the load a member of original area A₀ can carry before its plastic warning track ends — exactly the engineering curve\u2019s contract. Design members stay elastic or near-yield anyway, deep below the disputed zone.',
            'Check the synthesis: engineering curve for the structure, true curve for the material, the tabulated register for arithmetic, and the cup-cone face for the truth the numbers approach — four instruments, one fracture.',
            'So, the honest close: the true curve is honest about the MATERIAL while uniform, the engineering curve is honest about the MEMBER always, and the discipline is knowing which question you are asking.'],
          answer: 'The bridge is exact to ε_u = 0.18 (uniform deformation); past necking only measurement speaks locally — yet design ships the engineering curve because it prices the load the ORIGINAL area carries, which is the design\u2019s actual question.' },
      ] },
    ] },
    { kind: 'heading', text: 'Why the plateau exists — and what it forgives' },
    { kind: 'para', text: 'The yield plateau is mild steel\u2019s signature, and it is worth understanding rather than memorizing. In annealed low-carbon steel, dislocations are pinned by interstitial carbon and nitrogen atoms; the first plastic motion must UNLOCK them, which costs a burst of extra stress (a sharp upper yield), after which flow continues at the easier lower-yield stress — the plateau\u2019s 250.0000 MPa. The unlock also explains Lüders bands: deformation sweeps along the gauge in visible stretcher-strain marks during the plateau, then spreads uniformly as hardening takes over. The forgiveness the plateau buys: an overload beyond yield does not localize instantly — it spreads, warns, and costs only permanent set, not fracture.' },
    { kind: 'callout', tone: 'historical', title: 'A century of standardization in one specimen', text: 'The tensile test matured with the industrial age: Kirkaldy\u2019s 1850s testing house in London made machine testing a trade, the 1920s brought standardized specimen geometry so that laboratories could agree, and the modern ASTM/ISO standards fix gauge ratios (the 4√A convention) so that one lab\u2019s 25.0% elongation means the same as another\u2019s. Every digit in this chapter\u2019s register descends from that institutional discipline — a diagram is only as trustworthy as the specimen conventions behind it.' },
    { kind: 'para', text: 'Microstrain speech deserves one more look, because it is how the laboratory actually talks. The witness rod\u2019s 0.001000 is 1000 µε; the proportional limit\u2019s 0.0011 is 1100 µε; the plateau\u2019s 0.015 is 15,000 µε — and fracture\u2019s 0.25 is 250,000 µε, a quarter of a million parts per million. Strain gauges read ±1 µε comfortably, so the whole elastic range spans a few thousand gauge counts: measurable, quotable, and cross-checkable. When a design table says a member strains 800 µε at service, it is quoting 0.0008 — and this lesson\u2019s bridge converts it to 160.0000 MPa of stress without touching a machine.' },
    { kind: 'list', items: [
      'Elastic region: σ = Eε exactly; the witness rod\u2019s whole story (0.001000, 2.000 mm).',
      'Proportional limit (0.0011, 220.0000): the last point of proportionality — Hooke\u2019s lease ends.',
      'Yield (250.0000) and the plateau to 0.015: dislocations unlock; 15,000 µε flow at ~constant stress.',
      'Hardening climb (0.020, 330.0000) → (0.050, 380.0000) → (0.100, 395.0000): tangles strengthen the lattice.',
      'Ultimate (0.18, 400.0000): the engineering peak — uniform deformation\u2019s last honest moment.',
      'Necking and fracture (0.25, 320.0000): the area collapses locally; the cup-cone face closes the story.',
    ] },
    { kind: 'example', title: 'The specimen census on the machine (loads from stresses)', steps: [
      'Split: the two divisions run backward on the same specimen — stresses to loads.',
      'Take the geometry: A₀ = π × 10²/4 = 78.5398 mm², L₀ = 50 mm.',
      'Compute the yield load: F_y = σy × A₀ = 250 × 78.5398 = 19634.9541 N = 19.6350 kN.',
      'Compute the ultimate load: F_u = 400 × 78.5398 = 31415.9265 N = 31.4159 kN.',
      'Now, the plateau travel: δ = 0.015 × 50 = 0.75 mm; the ultimate travel δ = 0.18 × 50 = 9.0 mm.',
      'Check the machine\u2019s view: the load cell sees 19.6 → 31.4 kN (a 60% climb) while the crosshead sees 0.75 → 9.0 mm (a 12× climb) — stress and strain are the machine\u2019s numbers REPRICED per area and per gauge.',
      'Hence, the specimen census: 78.5398 mm², 19.6350 kN, 31.4159 kN, 0.75 mm, 9.0 mm — the machine data behind the register.'],
      answer: 'F_y = 19.6350 kN; F_u = 31.4159 kN; plateau δ 0.75 mm; ultimate δ 9.0 mm.' },
    { kind: 'para', text: 'The same census answers the question examiners love: what would the LOAD reads be at the SAME stresses on the 12.5 mm variant? The area ratio is (12.5/10)² = 1.5625 exactly, so every load scales by 1.5625 while every stress stays material-true. Check it: F_y(240) = 29452.4382 N on the variant against 19634.9541 N on the standard — different steel AND different area; the diagram belongs to the material, the LOAD belongs to the specimen. That distinction — stress material, load member — is the chapter\u2019s deepest habit and the one every later chapter inherits.' },
    { kind: 'derivation', title: 'The sign convention carried whole', statement: 'One convention closes the lesson: strain carries the load\u2019s sign, and every read in the book inherits the discipline.', steps: [
      { label: 'Tension positive', formula: '\\varepsilon > 0 \\iff \\delta > 0 \\iff \\sigma > 0\\ (\\text{tension})', explanation: 'Stretch is positive strain, positive stress; the 1.1 sign convention rides unchanged — the diagram merely extends it into the plastic zone.' },
      { label: 'Compression negative', formula: '\\varepsilon < 0,\\ \\sigma < 0', explanation: 'A compressed rod shortens; the elastic line extends below the origin with the SAME slope E — symmetric in the elastic book.' },
      { label: 'The cast-iron caveat', formula: '|\\sigma_{\\text{comp}}| \\gg |\\sigma_{\\text{tens}}|\\ (\\text{gray CI only})', explanation: 'The symmetry of the ELASTIC line does not extend to STRENGTH: gray CI carries 600.0000 in compression against 150.0000 in tension — sign-symmetric stiffness, sign-asymmetric strength.' },
      { label: 'Shear keeps its own convention', formula: '\\gamma = \\tau/G', explanation: 'The 1.3 cube\u2019s sign discipline (positive face, positive direction) prices γ — the parallelogram\u2019s lean carries the sense of the slide.' },
    ], result: 'Sign is physics: stretch +, shorten −, slide by sense — and the brittle pole alone breaks the strength symmetry, never the stiffness one.' },
    { kind: 'para', text: 'The checkpoint below seats five reads: the witness pair, the offset crossing, the bridge\u2019s validity, the post-plateau climb, and the cast-iron asymmetry. Each is a number the prose has already computed at the pinned rounding — the quiz asks you to recognize the read, not to invent it. If all five seat cleanly, the diagram is yours; chapter 3 will hand you REAL members (axial, thermal, indeterminate) and expect exactly this grammar at every turn. Read each wrong option as a slip you have already been taught to catch — that is the checkpoint working as designed.' },
    { kind: 'para', text: 'Where does the chapter go from here? Lesson 2.2 reads the straight part of this curve as three constants and one identity — E from the slope you now own, ν from the lateral tax the stretch pays, G manufactured from the pair. Lesson 2.3 walks the laboratory that measures the whole diagram — machine, extensometer, and the hardness and impact instruments that price what the tensile test cannot see. Lesson 2.4 closes the chapter on the elastic/plastic boundary itself: the unload that recovers, the set that stays, the hardening that remains, and the fatigue and safety arithmetic every design decision rides on. Four lessons, one curve, one grammar — and the diagram you can now read region by region is the map all three remaining lessons navigate by.' },
  ],
}

/* ==================== seat 2.2 (som202) ====================


/* part-som202 — seat 2.2 'Hooke, Poisson and the Shear Relation' (ENG RUN 22).
 * Every number rides the 100 GREEN pins of scripts/pin_check_sm2.py at the
 * pinned rounding exactly (W1 Hooke on the handoff rod: 200 MPa -> eps
 * 0.001000 on E = 200000 MPa; W2 the modulus census steel 200 / copper 110 /
 * aluminum 70 / timber 10 GPa; W3 the Poisson rod d = 20 mm, eps_axial
 * 0.000800, nu 0.30 -> eps_lat −0.000240, delta_d −0.004800 mm = −4.800 µm;
 * W4 the dilatation e = 0.0008 × (1 − 2·0.3) = 0.000320, the nu = 0.5 limit
 * e = 0; W5 the shear read tau 50 -> gamma 0.000650 rad = 0.0372° on G =
 * 76923.0769 MPa; W6 the relation G = E/(2(1+ν)) = 200000/2.6 = 76923.0769,
 * the check 2(1.3) × 76923.0769 = 200000.0000 exact; plus the pinned
 * variants E1 aluminum eps_lat −0.000198, delta_d −0.002970 mm on d = 15,
 * E2 G_al = 70000/(2 × 1.33) = 26315.7895, gamma 0.0015200 rad at tau 40,
 * E3 gamma 0.0007800 rad at tau 60, E4 e = 0.0009 × 0.42 = 0.0003780,
 * E6 the measured pair nu 0.3000, G 76923.0769, tau 38.4615 for gamma
 * 0.0005, and the copper census G = 110000/(2 × 1.34) = 41044.7761 with
 * gamma 0.0007309 rad at tau 30).
 * Helper family somE (stems somE, c202, f202), palette c202 value-identical
 * to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. Reference ground: Beer ch.2
 * register read live from the LC catdir TOC (2.5 Hooke; modulus of
 * elasticity, 2.11 Poisson's ratio, 2.14 shearing strain, 2.15 relation
 * among E, ν and G) + NPTEL IITKGP Analysis of Strain arc + MIT 2.001
 * (SOURCE_LOG eng-sm-ch02-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c202 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f202 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somESvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somETxt = (x: number, y: number, s: string, size = 13, color = c202.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f202}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somELine = (x1: number, y1: number, x2: number, y2: number, color = c202.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somERect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somECirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somEDot = (x: number, y: number, color = c202.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somEPoly = (pts: [number, number][], color = c202.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somEArrow = (x1: number, y1: number, x2: number, y2: number, color = c202.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somELine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — Hooke's line to the register's proportional limit (0.0011, 220):
 * the elastic region of our tabulated register, slope E = 200 GPa, the
 * witness rod point (0.001, 200) dotted. Axes: eps (×10⁻³) vs sigma (MPa). */
const somEF1 = (): string => {
  const x0 = 70, y0 = 300, x1 = 520, yTop = 60
  const X = (e: number) => x0 + (e / 0.0013) * (x1 - x0)
  const Y = (s: number) => y0 - (s / 240) * (y0 - yTop)
  const parts: string[] = []
  parts.push(somELine(x0, y0, x1, y0, c202.ink, 2))
  parts.push(somELine(x0, y0, x0, yTop - 6, c202.ink, 2))
  const propX = X(0.0011), propY = Y(220)
  parts.push(somELine(x0, y0, propX, propY, c202.green, 3.5))
  parts.push(somELine(propX, propY, x1, Y(240), c202.amber, 2.5, '7 5'))
  parts.push(somEDot(X(0.001), Y(200), c202.orange, 5))
  parts.push(somETxt(x0 + 14, 150, 'witness rod (0.001000, 200)', 11.5, c202.tealInk, 'start'))
  parts.push(somEDot(propX, propY, c202.red, 5))
  parts.push(somETxt(propX - 6, propY - 12, 'proportional limit (0.0011, 220)', 11.5, c202.red, 'end'))
  parts.push(somETxt(x0 + 14, 168, 'slope = E = 200 GPa', 12.5, c202.green, 'start', '700'))
  parts.push(somETxt((x0 + x1) / 2, y0 + 26, 'strain ε (×10⁻³)', 12.5, c202.ink))
  parts.push(somETxt(x0 - 30, (y0 + yTop) / 2, 'σ (MPa)', 12.5, c202.ink, 'middle'))
  for (const [e, lab] of [[0.0005, '0.5'], [0.001, '1.0']] as [number, string][]) {
    parts.push(somELine(X(e), y0, X(e), y0 + 5, c202.ink, 1.5))
    parts.push(somETxt(X(e), y0 + 20, lab, 10.5, c202.mid))
  }
  for (const s of [100, 200]) {
    parts.push(somELine(x0 - 5, Y(s), x0, Y(s), c202.ink, 1.5))
    parts.push(somETxt(x0 - 12, Y(s) + 4, String(s), 10.5, c202.mid, 'end'))
  }
  parts.push(somERect(320, 190, 232, 26, c202.panel, c202.sep, 1.2, 6))
  parts.push(somETxt(436, 207, 'Hooke: σ = E·ε', 12, c202.tealInk, 'middle', '700'))
  return somESvg(560, 340, 'Hooke line from the origin to the proportional limit with the witness rod point and slope annotation', parts)
}

/* F2 — the modulus census bars: steel 200, copper 110, aluminum 70, timber
 * 10 GPa (our register), the 20× span annotated. */
const somEF2 = (): string => {
  const parts: string[] = []
  const data: [string, number, string][] = [['steel', 200, c202.green], ['copper', 110, c202.amber], ['aluminum', 70, c202.orange], ['timber (∥ grain)', 10, c202.red]]
  const x0 = 110, y0 = 270, scale = 190 / 200
  data.forEach((d, i) => {
    const bx = x0 + i * 110
    const bh = d[1] * scale
    parts.push(somERect(bx, y0 - bh, 72, bh, d[2], '', 0, 5))
    parts.push(somETxt(bx + 36, y0 - bh - 8, `${d[1]}`, 12.5, c202.ink, 'middle', '700'))
    parts.push(somETxt(bx + 36, y0 + 20, d[0], 11, c202.tealInk))
  })
  parts.push(somELine(x0 - 20, y0, x0 + 440, y0, c202.ink, 2))
  parts.push(somETxt(x0 - 22, y0 + 4, '', 10, c202.mid, 'end'))
  parts.push(somETxt(x0 - 60, y0 + 4, 'GPa', 11.5, c202.mid, 'end'))
  parts.push(somETxt(x0 + 210, 40, 'the modulus census — a 20× span of stiffness', 13, c202.ink, 'middle', '700'))
  parts.push(somEArrow(x0 + 36, 210, x0 + 146, 210, c202.mid, 1.6))
  parts.push(somETxt(x0 + 92, 196, '20×', 12, c202.red, 'middle', '700'))
  return somESvg(560, 310, 'Bar census of elastic moduli: steel 200, copper 110, aluminum 70, timber 10 GPa', parts)
}

/* F3 — the Poisson rod: axial stretch + lateral contraction (−4.800 µm,
 * drawn exaggerated ×200 with the factor STATED). */
const somEF3 = (): string => {
  const parts: string[] = []
  const cx = 190, rodTop = 70, rodBot = 230, rodH = 46
  parts.push(somERect(cx - 120, rodTop, 240, rodH, c202.panel, c202.ink, 2, 4))
  parts.push(somEArrow(cx - 150, rodTop + rodH / 2, cx - 118, rodTop + rodH / 2, c202.green, 3))
  parts.push(somEArrow(cx + 150, rodTop + rodH / 2, cx + 118, rodTop + rodH / 2, c202.green, 3))
  parts.push(somETxt(cx - 162, rodTop + rodH / 2 + 4, 'P', 14, c202.green, 'end', '700'))
  parts.push(somETxt(cx + 150, rodTop - 8, 'P', 14, c202.green, 'start', '700'))
  for (const x of [cx - 60, cx, cx + 60]) parts.push(somELine(x, rodTop, x, rodTop + rodH, c202.sep, 1.4, '4 4'))
  parts.push(somEArrow(cx - 60, rodTop - 14, cx + 60, rodTop - 14, c202.teal, 2))
  parts.push(somETxt(cx, rodTop - 26, 'L₀ stretches: ε_ax = 0.000800', 11.5, c202.tealInk))
  parts.push(somEArrow(cx + 122, rodTop, cx + 122, rodTop + rodH, c202.red, 2))
  parts.push(somETxt(cx + 114, rodTop + rodH + 22, 'd contracts', 11.5, c202.red, 'end'))
  parts.push(somERect(cx - 120, 262, 240, 30, c202.white, c202.sep, 1.4, 6))
  parts.push(somETxt(cx, 281, 'ε_lat = −0.30 × 0.000800 = −0.000240', 12, c202.ink, 'middle', '700'))
  parts.push(somERect(360, 90, 160, 108, c202.panel, c202.sep, 1.2, 6))
  parts.push(somETxt(440, 112, 'the pinned read', 11.5, c202.tealInk, 'middle', '700'))
  parts.push(somETxt(440, 134, 'd = 20 mm', 12, c202.ink))
  parts.push(somETxt(440, 154, 'δd = −0.004800 mm', 12, c202.ink))
  parts.push(somETxt(440, 174, '= −4.800 µm', 12.5, c202.red, 'middle', '700'))
  parts.push(somETxt(440, 192, 'lateral arrow drawn ×200', 10.5, c202.mid))
  return somESvg(560, 320, 'Poisson rod: axial stretch with lateral contraction, delta d = -0.004800 mm exaggerated 200x', parts)
}

/* F4 — the shear square -> parallelogram: gamma = 0.000650 rad exaggerated
 * ×20000 = 13.0°, the factor stated; tau arrows on all four faces. */
const somEF4 = (): string => {
  const parts: string[] = []
  const x0 = 90, y0 = 90, s = 130
  const tilt = 0.2269 // 13.0° exaggerated (0.000650 × 20000)
  parts.push(somERect(x0, y0, s, s, c202.white, c202.sep, 2))
  parts.push(somETxt(x0 + s / 2, y0 + s / 2 + 5, 'undistorted', 11, c202.mid))
  const x1 = 300, y1 = 90, s2 = 130
  const dx = Math.tan(tilt) * s2
  parts.push(somEPoly([[x1, y1 + s2], [x1 + dx, y1], [x1 + s2, y1 - 0], [x1 + s2 + dx, y1 + s2]], c202.green, 3))
  parts.push(somELine(x1, y1 + s2, x1 + s2 + dx, y1 + s2, c202.green, 3))
  parts.push(somELine(x1, y1 + s2, x1 + s2 + dx, y1 + s2, c202.green, 3))
  parts.push(somEPoly([[x1, y1 + s2], [x1 + dx, y1], [x1 + s2 + dx, y1 + s2]], c202.green, 3, 'none'))
  parts.push(somETxt(x1 + dx, y1 - 40, 'γ = 0.000650 rad', 12, c202.ink, 'start', '700'))
  parts.push(somETxt(x1 + dx, y1 - 24, '= 0.0372° true', 11, c202.mid, 'start'))
  parts.push(somEArrow(x1 + 20, y1 - 16, x1 + s2 - 20, y1 - 16, c202.amber, 2.5))
  parts.push(somEArrow(x1 + s2 - 20, y1 + s2 + 16, x1 + 20, y1 + s2 + 16, c202.amber, 2.5))
  parts.push(somEArrow(x1 - 16, y1 + 20, x1 - 16, y1 + s2 - 20, c202.amber, 2.5))
  parts.push(somEArrow(x1 + s2 + dx + 16, y1 + s2 - 20, x1 + s2 + dx + 16, y1 + 20, c202.amber, 2.5))
  parts.push(somETxt(x1 + s2 + dx + 16, y1 - 22, 'τ', 14, c202.amber, 'middle', '700'))
  parts.push(somETxt(x1 - 28, y1 + s2 / 2, 'τ', 14, c202.amber, 'middle', '700'))
  parts.push(somERect(60, 252, 460, 30, c202.panel, c202.sep, 1.2, 6))
  parts.push(somETxt(290, 271, 'γ = τ/G = 50/76923.0769 = 0.000650 rad = 0.0372° (drawn ×20000)', 12, c202.ink, 'middle', '700'))
  return somESvg(560, 300, 'Shear square distorted to parallelogram, gamma 0.000650 rad exaggerated 20000x with tau arrows', parts)
}

/* F5 — the E-ν-G relation: three boxes + the relation + the exact check. */
const somEF5 = (): string => {
  const parts: string[] = []
  const boxes: [number, number, string, string, string][] = [
    [80, 70, 'E = 200 GPa', 'stiffness (elastic line)', c202.green],
    [80, 160, 'ν = 0.30', 'lateral exchange rate', c202.amber],
    [80, 250, 'G = 76923.0769 MPa', 'shear stiffness', c202.orange],
  ]
  boxes.forEach((b) => {
    parts.push(somERect(b[0], b[1], 240, 54, c202.white, b[4], 2.2, 8))
    parts.push(somETxt(b[0] + 120, b[1] + 24, b[2], 13.5, c202.ink, 'middle', '700'))
    parts.push(somETxt(b[0] + 120, b[1] + 42, b[3], 11, c202.mid))
  })
  parts.push(somERect(370, 96, 160, 62, c202.panel, c202.sep, 1.6, 8))
  parts.push(somETxt(450, 122, 'the relation', 11.5, c202.tealInk, 'middle', '700'))
  parts.push(somETxt(450, 146, 'G = E / (2(1+ν))', 13, c202.ink, 'middle', '700'))
  parts.push(somERect(370, 190, 160, 62, c202.white, c202.teal, 2, 8))
  parts.push(somETxt(450, 214, 'the check', 11.5, c202.teal, 'middle', '700'))
  parts.push(somETxt(450, 238, '2(1.3) × G = 200000', 12, c202.ink, 'middle', '700'))
  parts.push(somEArrow(322, 96, 368, 116, c202.mid, 2))
  parts.push(somEArrow(322, 186, 368, 172, c202.mid, 2))
  parts.push(somEArrow(322, 276, 368, 236, c202.mid, 2))
  parts.push(somETxt(450, 282, 'two constants fix the third', 11, c202.mid))
  return somESvg(560, 320, 'The E, nu, G relation: three constants, one relation, the exact check 2 times 1.3 times G equals 200000 MPa', parts)
}

/* F6 — the dilatation census: e = ε(1−2ν) as a straight line from ε at ν=0
 * to 0 at ν=0.5; the steel point (0.30, 0.00032) dotted. */
const somEF6 = (): string => {
  const parts: string[] = []
  const x0 = 80, y0 = 250, x1 = 500, yTop = 50
  const X = (nu: number) => x0 + (nu / 0.5) * (x1 - x0)
  const Y = (e: number) => y0 - (e / 0.0008) * (y0 - yTop)
  parts.push(somELine(x0, y0, x1, y0, c202.ink, 2))
  parts.push(somELine(x0, y0, x0, yTop - 6, c202.ink, 2))
  parts.push(somELine(X(0), Y(0.0008), X(0.5), Y(0), c202.green, 3.5))
  parts.push(somEDot(X(0.3), Y(0.00032), c202.orange, 6))
  parts.push(somETxt(X(0.3) - 10, Y(0.00032) + 24, 'steel ν = 0.30: e = 0.000320', 11.5, c202.tealInk, 'end'))
  parts.push(somELine(X(0.5), y0, X(0.5), Y(0), c202.sep, 1.6, '5 5'))
  parts.push(somEDot(X(0.5), Y(0), c202.red, 5))
  parts.push(somETxt(X(0.5) - 6, yTop + 8, 'ν = 0.5: e = 0 — incompressible', 11.5, c202.red, 'end'))
  parts.push(somETxt(X(0), Y(0.0008) - 10, 'cork pole: ν ≈ 0, full volume gain', 11.5, c202.mid, 'start'))
  for (const nu of [0.1, 0.2, 0.3, 0.4]) {
    parts.push(somELine(X(nu), y0, X(nu), y0 + 5, c202.ink, 1.5))
    parts.push(somETxt(X(nu), y0 + 20, nu.toFixed(1), 10.5, c202.mid))
  }
  parts.push(somETxt((x0 + x1) / 2, y0 + 40, "Poisson's ratio ν", 12.5, c202.ink))
  parts.push(somETxt(x0 - 24, (y0 + yTop) / 2, 'e = ε(1−2ν)', 12, c202.ink))
  parts.push(somETxt(x0 + 150, 22, 'dilatation dies exactly at ν = 0.5 (ε_ax = 0.000800)', 12.5, c202.ink, 'middle', '700'))
  return somESvg(560, 300, 'Dilatation e equals epsilon times one minus two nu, falling from 0.0008 at nu 0 to zero at nu 0.5', parts)
}

/* S1 — the aluminum rod Poisson readout (the E1 variant): d = 15 mm,
 * ε_lat = −0.000198, δd = −0.002970 mm, drawn ×200 with the factor stated. */
const somES1 = (): string => {
  const parts: string[] = []
  const cx = 170, rodTop = 64, rodH = 40
  parts.push(somERect(cx - 100, rodTop, 200, rodH, c202.panel, c202.ink, 2, 4))
  parts.push(somEArrow(cx - 126, rodTop + rodH / 2, cx - 98, rodTop + rodH / 2, c202.orange, 3))
  parts.push(somEArrow(cx + 126, rodTop + rodH / 2, cx + 98, rodTop + rodH / 2, c202.orange, 3))
  parts.push(somEArrow(cx - 50, rodTop - 12, cx + 50, rodTop - 12, c202.teal, 2))
  parts.push(somETxt(cx, rodTop - 24, 'ε_ax = 0.000600', 11.5, c202.tealInk))
  parts.push(somEArrow(cx + 102, rodTop, cx + 102, rodTop + rodH, c202.red, 2))
  parts.push(somETxt(cx + 112, rodTop + rodH / 2 - 10, 'd = 15 mm', 11.5, c202.red, 'start'))
  parts.push(somERect(cx - 100, 240, 200, 58, c202.white, c202.sep, 1.4, 6))
  parts.push(somETxt(cx, 258, 'ε_lat = −0.33 × 0.000600', 11.5, c202.ink))
  parts.push(somETxt(cx, 276, '= −0.000198', 12, c202.ink, 'middle', '700'))
  parts.push(somETxt(cx, 292, 'δd = −0.002970 mm = −2.970 µm', 11.5, c202.red, 'middle', '700'))
  parts.push(somERect(330, 110, 190, 96, c202.panel, c202.sep, 1.2, 6))
  parts.push(somETxt(425, 132, 'the pinned read', 11.5, c202.tealInk, 'middle', '700'))
  parts.push(somETxt(425, 156, 'ν_al = 0.33', 12.5, c202.ink))
  parts.push(somETxt(425, 178, 'δd = −2.970 µm', 12.5, c202.ink, 'middle', '700'))
  parts.push(somETxt(425, 198, 'lateral arrow drawn ×200', 10.5, c202.mid))
  return somESvg(560, 320, 'Solution figure: aluminum rod lateral contraction, epsilon lat -0.000198, delta d -0.002970 mm', parts)
}

/* S2 — the aluminum G derivation + γ readout (the E2 variant):
 * G = 26315.7895 MPa, γ = 0.0015200 rad at τ = 40 MPa. */
const somES2 = (): string => {
  const parts: string[] = []
  parts.push(somERect(50, 50, 200, 64, c202.white, c202.orange, 2.2, 8))
  parts.push(somETxt(150, 74, 'derive G', 11.5, c202.tealInk, 'middle', '700'))
  parts.push(somETxt(150, 98, '70000/(2 × 1.33)', 12.5, c202.ink))
  parts.push(somERect(310, 50, 200, 64, c202.white, c202.orange, 2.2, 8))
  parts.push(somETxt(410, 74, 'G_al', 11.5, c202.tealInk, 'middle', '700'))
  parts.push(somETxt(410, 98, '26315.7895 MPa', 12.5, c202.ink, 'middle', '700'))
  parts.push(somEArrow(252, 82, 308, 82, c202.mid, 2))
  parts.push(somERect(310, 150, 200, 64, c202.white, c202.teal, 2.2, 8))
  parts.push(somETxt(410, 174, 'γ = τ/G at τ = 40', 11.5, c202.tealInk, 'middle', '700'))
  parts.push(somETxt(410, 198, 'γ = 0.0015200 rad', 12.5, c202.ink, 'middle', '700'))
  parts.push(somEArrow(410, 116, 410, 148, c202.mid, 2))
  parts.push(somERect(50, 150, 200, 64, c202.panel, c202.sep, 1.4, 8))
  parts.push(somETxt(150, 174, 'the identity check', 11.5, c202.tealInk, 'middle', '700'))
  parts.push(somETxt(150, 198, '2(1.33) × G = 70000.0000', 11.5, c202.ink, 'middle'))
  parts.push(somEArrow(150, 116, 150, 148, c202.mid, 2))
  parts.push(somETxt(280, 250, 'aluminum distorts 2.9231× more than steel at equal τ', 12, c202.red, 'middle', '700'))
  return somESvg(560, 280, 'Solution figure: aluminum G derivation chain with the exact identity check and gamma readout', parts)
}

export const lessonSom202: Lesson = {
  id: 'som-hooke-poisson-shear-relation',
  number: '2.2',
  title: 'Hooke, Poisson and the Shear Relation',
  concepts: ['Hooke\u2019s law', 'modulus of elasticity', 'Poisson\u2019s ratio', 'lateral strain', 'dilatation', 'shearing strain', 'shear modulus', 'the E-ν-G relation'],
  objectives: [
    'Read the elastic region of a stress-strain diagram as a two-parameter law and compute either partner from the other.',
    'Price lateral contraction from Poisson\u2019s ratio and connect it to the volume change of the loaded member.',
    'Compute shear strain from shear stress through the shear modulus G.',
    'Derive and apply the relation G = E/(2(1 + ν)) and check a material\u2019s three constants for consistency.',
    'Explain why ν = 0.5 means incompressibility and what that does to seals, plugs and rubber mounts.',
  ],
  prerequisites: ['som-stress-strain-diagram'],
  sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress', 'nptel-iitkgp-som'],
  blocks: [
    /* ---- opening: the three laws and one identity ---- */
    { kind: 'para', text: 'Lesson 2.1 drew the tensile curve; this lesson reads its straightest stretch as law. The elastic region — everything before the proportional limit — obeys $\\sigma = E\\,\\varepsilon$: stress is proportional to strain, and the proportionality constant is the modulus of elasticity $E$, the slope of that line. On the witness rod the law prices both partners at once: $\\sigma = 200\\,\\text{MPa}$ on $E = 200{,}000\\,\\text{MPa}$ gives $\\varepsilon = 0.001000$, the same handoff number chapter 1 closed on. The rod stretched two millimeters over its two-meter length; the modulus is what turned a force ratio into a deformation.' },
    { kind: 'para', text: 'Hooke\u2019s law is a material law, not a member law. The same steel yields the same $E$ whether it is machined into a rod, a shaft or a bracket — geometry changes stress, never stiffness. That is why the census of moduli below is worth memorizing: it tells you, before any computation, roughly how much a material will strain under a given stress. Steel strains about half of what aluminum does at equal stress, and twenty times less than timber along the grain.' },
    { kind: 'callout', tone: 'definition', title: 'Hooke\u2019s law and the modulus of elasticity', text: 'In the elastic region of a homogeneous material, $\\sigma = E\\,\\varepsilon$. The modulus $E$ is the slope of the stress-strain line — stiffness itself. Units: MPa or GPa (1 GPa = 1000 MPa = 1 kN/mm²). The law holds only up to the proportional limit; past it, strain runs ahead of stress and the line bends.' },
    { kind: 'para', text: 'A stretch is never free. Pull a rod axially and its cross-section CONTRACTS: the axial strain is paid for by a lateral strain, and Poisson\u2019s ratio $\\nu$ is the exchange rate, $\\varepsilon_{\\text{lat}} = -\\nu\\,\\varepsilon_{\\text{ax}}$. The minus sign is physics — the sides always move inward under axial tension. Our pinned witness: a rod of diameter $d = 20\\,\\text{mm}$ strained axially $\\varepsilon_{\\text{ax}} = 0.000800$ with $\\nu = 0.30$ contracts laterally by $-0.30 \\times 0.000800 = -0.000240$, so the diameter shrinks by $20 \\times (-0.000240) = -0.004800\\,\\text{mm}$ — four point eight micrometers, about a tenth of a human hair. Sensitive instruments measure it; your eye does not.' },
    { kind: 'heading', text: 'The modulus census: stiffness is a material property' },
    { kind: 'para', text: 'The modulus spans a factor of twenty across the structural materials you will actually specify. The census below uses our own register values, rounded to the GPa a design table would quote. Two readings matter. First, stiffness and strength are different axes: heat-treated steels triple the yield strength while $E$ barely moves — heat treatment cannot stiffen steel, only alloying atoms in the lattice sets that slope. Second, at the same stress the strains differ by the same factors, which is why an aluminum frame deflects more than a steel one of identical geometry.' },
    { kind: 'para', text: 'Keep the three constants straight by what each one translates. E converts stress to stretch (the axial story of rods, ties and columns); G converts shear stress to angular distortion (the torsion and joint story); ν couples the two shapes — it is not a stiffness at all but an exchange rate, and treating it as one is a category error the exercises will punish. All three describe the SAME elastic zone; the 2.1 diagram already contained them, this lesson just names the slopes.' },
    { kind: 'list', items: [
      'Stretch design: E prices axial deflection — the δ = εL arithmetic of every tie, column and spring seat.',
      'Distortion design: G prices shear twist — the γ = τ/G arithmetic of shafts, pins and shear-limited joints.',
      'Fit and seal design: ν prices the lateral motion — the δd arithmetic of press-fits, O-rings and shrink seats.',
      'Volume audit: e = ε(1−2ν) prices the space claim — thick members, fluid-filled volumes and the incompressibility bound.',
      'Consistency audit: G = E/(2(1+ν)) cross-checks any data sheet in one line of arithmetic.',
      'Instrumentation: the same three constants in reverse read strain gauges back into stress — the lab\u2019s daily trade.',
    ] },
    { kind: 'figure', caption: 'The modulus census on our register — steel 200, copper 110, aluminum 70, timber 10 GPa: a twenty-fold span of stiffness across the materials a first design reaches for.', svg: somEF2() },
    { kind: 'para', text: 'Read the bars against the witness rod. At $\\sigma = 200\\,\\text{MPa}$, steel strains 0.001000; aluminum would strain $200/70{,}000 = 0.002857$, nearly three times as much, and timber $200/10{,}000 = 0.020000$ — two percent, twenty times the steel read. Deflection-limited design therefore shops for $E$ first: stiffness is bought at the materials counter, not at the drawing board.' },
    { kind: 'terms', items: [
      { term: 'Modulus of elasticity (E)', def: 'The slope of the elastic stress-strain line, $\\sigma = E\\varepsilon$; stiffness of the material itself, in GPa. Steel 200, copper 110, aluminum 70, timber 10 on our register.' },
      { term: 'Stiffness', def: 'Resistance to elastic deformation. A material property (E), while the stiffness of a MEMBER also carries its geometry (A, L, I).' },
      { term: 'Poisson\u2019s ratio (ν)', def: 'The negative ratio of lateral strain to axial strain in elastic loading, $\\nu = -\\varepsilon_{\\text{lat}}/\\varepsilon_{\\text{ax}}$; 0.30 for steel on our register.' },
      { term: 'Lateral strain', def: 'The contraction perpendicular to the load axis, $\\varepsilon_{\\text{lat}} = -\\nu\\,\\varepsilon_{\\text{ax}}$; the −0.000240 side-shrink on the witness rod.' },
      { term: 'Dilatation (e)', def: 'The fractional volume change, $e = \\varepsilon_x + \\varepsilon_y + \\varepsilon_z$; under uniaxial load $e = \\varepsilon(1 - 2\\nu)$ — the 0.000320 read on the rod.' },
      { term: 'Shearing strain (γ)', def: 'The angular distortion of a square element under shear, measured in radians: $\\gamma = \\tau/G$. The 0.000650 rad read at $\\tau = 50\\,\\text{MPa}$ on steel.' },
      { term: 'Shear modulus (G)', def: 'The slope of the shear-stress/shear-strain line. Not independent: $G = E/(2(1+\\nu))$ — steel 76923.0769 MPa on our register.' },
      { term: 'Incompressibility', def: 'The $\\nu = 0.5$ limit where dilatation vanishes and volume is conserved; rubber sits effectively there, cork near $\\nu = 0$ at the opposite pole.' },
      { term: 'Microstrain (µε)', def: 'Strain quoted in parts per million: 0.001000 = 1000 µε. The working unit of strain-gauge instrumentation.' },
      { term: 'Complementary shear', def: 'The moment balance on an element that forces $\\tau_{xy} = \\tau_{yx}$ — the 1.3 census this lesson\u2019s shear-strain square inherits.' },
    ] },
    { kind: 'heading', text: "Hooke's law worked: the witness rod and its census" },
    { kind: 'derivation', title: 'Reading strain from stress (and back)', statement: 'Both partners of the elastic law are computable from the other — the derivation is the unit bridge itself, carried carefully.', steps: [
      { label: 'State the law', formula: '\\sigma = E\\,\\varepsilon', explanation: 'Valid to the proportional limit; on our register that is 220 MPa, so every witness in this lesson sits inside the legal zone.' },
      { label: 'Bridge the units', formula: '200\\,\\text{GPa} = 200{,}000\\,\\text{MPa}', explanation: 'MPa is N/mm², the natural unit of the pin bank; mixing GPa with mm-sized areas is the classic slip, so the bridge is written once and used everywhere.' },
      { label: 'The forward read', formula: '\\varepsilon = \\sigma/E = 200/200{,}000 = 0.001000', explanation: 'The witness rod: a 200 MPa stress strains it one thousandth — the 1000 µε of strain-gauge speech.' },
      { label: 'The deformation read', formula: '\\delta = \\varepsilon L = 0.001000 \\times 2000\\,\\text{mm} = 2.000\\,\\text{mm}', explanation: 'The 2 m rod grows two millimeters. Chapter 3 will generalize this to $\\delta = PL/AE$; the grammar is already here.' },
      { label: 'The inverse read', formula: 'E = \\sigma/\\varepsilon', explanation: 'Given any measured pair inside the elastic zone, the slope follows — this is how a laboratory MEASURES E, the 2.3 extensometer at work.' },
    ], result: 'Inside the elastic zone σ, ε, E and δ are one equation wearing four costumes; the witness rod reads 0.001000 strain, 2.000 mm growth, 200 GPa stiffness.' },
    { kind: 'figure', caption: "Hooke's line on our register: the elastic region from the origin to the proportional limit (0.0011, 220), slope E = 200 GPa, with the witness rod's point (0.001000, 200) dotted on the line.", svg: somEF1() },
    { kind: 'para', text: 'The figure carries the register\u2019s elastic leg — the same line 2.1 drew, now read as a machine. Every elastic problem in this book walks it twice: once down (stress to strain, the deflection question) and once up (measured strain back to stress, the instrumentation question). The witness rod point sits ON the line, not near it — $200 = 200{,}000 \\times 0.001000$ exactly, which is what being elastic means.' },
    { kind: 'callout', tone: 'warn', title: 'The GPa-to-MPa slip', text: 'The single most common modulus error is unit mixing: an area in mm² with a modulus in GPa overestimates strain a thousand-fold. Bridge once — 1 GPa = 1000 MPa = 1 kN/mm² — and quote every computed strain as dimensionless or in µε, never in mixed units.' },
    { kind: 'heading', text: "Poisson's ratio: the lateral tax" },
    { kind: 'para', text: 'Lateral contraction is not a side effect we can ignore; it is half of the volume story and the whole of the friction story. A rod squeezed into a hole grips that hole BECAUSE its diameter shrinks under tension — the 1.2 bearing problems and every press-fit in machine design ride on ν. The pinned rod ($d = 20\\,\\text{mm}$, $\\varepsilon_{\\text{ax}} = 0.000800$, $\\nu = 0.30$) contracts to $\\delta d = -0.004800\\,\\text{mm}$: under a 200 MPa elastic load a 20 mm steel rod slims by under five micrometers. Fretting corrosion, press-fit retention and interference-fit torque all price this number.' },
    { kind: 'figure', caption: 'The Poisson rod: axial stretch ε_ax = 0.000800 with the lateral contraction δd = −0.004800 mm (−4.800 µm) drawn at ×200 exaggeration, the factor stated on the figure.', svg: somEF3() },
    { kind: 'derivation', title: 'The volume read: dilatation from Poisson', statement: 'Under uniaxial load the three strains are ε (axial) and −νε (both lateral axes); the fractional volume change adds all three.', steps: [
      { label: 'Write the three strains', formula: '\\varepsilon_x = \\varepsilon,\\quad \\varepsilon_y = \\varepsilon_z = -\\nu\\varepsilon', explanation: 'The load axis stretches by ε; both cross axes contract by νε — the Poisson tax paid twice.' },
      { label: 'Sum for the volume', formula: 'e = \\varepsilon_x + \\varepsilon_y + \\varepsilon_z = \\varepsilon - 2\\nu\\varepsilon = \\varepsilon(1 - 2\\nu)', explanation: 'Small-strain algebra: the fractional volume change is the sum of the three normal strains.' },
      { label: 'The steel read', formula: 'e = 0.000800 \\times (1 - 0.60) = 0.000320', explanation: 'At ν = 0.30 only 40% of the axial stretch survives as net volume gain; 60% is eaten by lateral shrinkage.' },
      { label: 'The incompressible limit', formula: '\\nu = 0.5 \\;\\Rightarrow\\; e = 0', explanation: 'At ν = 0.5 the two lateral contractions exactly cancel the axial stretch — volume is conserved no matter how the shape changes.' },
    ], result: 'e = ε(1−2ν): steel gains 0.000320 fractional volume at the pinned load; rubber (ν ≈ 0.5) gains exactly none — incompressible.' },
    { kind: 'figure', caption: 'The dilatation census: e = ε(1−2ν) as a straight line in ν, from the full volume gain at ν = 0 (cork) to e = 0 at ν = 0.5 (rubber, incompressible); the steel point (0.30, 0.000320) dotted.', svg: somEF6() },
    { kind: 'para', text: 'The cork/rubber census makes the algebra tactile. Cork, ν ≈ 0, keeps its volume gain — push it into a bottle neck and it wedges tighter (no lateral bulge to feed back). Rubber, ν ≈ 0.5, cannot change volume — squeeze it anywhere and it bulges somewhere else, which is why a rubber stopper POPS back out and why rubber mounts transmit load by shape change alone. Steel at 0.30 sits between: enough lateral grip for press-fits, enough compressibility for the volume read to matter in thick vessels.' },
    { kind: 'callout', tone: 'insight', title: 'Why ν = 0.5 does not mean "half"', text: 'The 0.5 is an upper BOUND, not a midpoint: it is the value where the volume algebra (1 − 2ν) hits zero. Nothing can exceed it — a material with ν > 0.5 would LOSE volume under tension, violating energy sanity. Rubber lives at the bound; no metal passes 0.34 on our census.' },
    { kind: 'heading', text: 'Shear strain and the shear modulus' },
    { kind: 'para', text: 'Normal stress stretches; shear stress DISTORTS. Take a square element and load its faces with pure shear τ: the square leans into a parallelogram, and the angle change — in radians — is the shearing strain γ. The elastic law reads $\\gamma = \\tau/G$ with the shear modulus G as slope. Our pinned witness: $\\tau = 50\\,\\text{MPa}$ on steel, $G = 76923.0769\\,\\text{MPa}$, gives $\\gamma = 50/76923.0769 = 0.000650\\,\\text{rad}$ — a third of a degree at TRUE scale, which is why the figure below must exaggerate by ×20000 to be visible at all.' },
    { kind: 'figure', caption: 'The shear square to parallelogram: τ = 50 MPa on steel distorts the element by γ = 0.000650 rad (0.0372° true), drawn at ×20000 with the exaggeration factor stated; the τ arrows ride all four faces.', svg: somEF4() },
    { kind: 'para', text: 'Radians are the honest unit here — degrees hide the smallness. In torque problems (chapter 4) the same γ becomes the twist per unit length; in joints it prices the slip that precedes bearing contact. The element\u2019s four τ arrows are the complementary pair from 1.3: the moment balance forces $\\tau_{xy} = \\tau_{yx}$, and the parallelogram geometry is that balance made visible.' },
    { kind: 'derivation', title: 'The E-ν-G relation earned at the 45° plane', statement: 'E, ν and G are not three free constants. The 45°-plane decomposition of lesson 1.3 — the same census that gave τ_θ = (σ0/2)sin2θ — ties them into one identity.', steps: [
      { label: 'Load the 45° plane', formula: '\\sigma_{45} = \\sigma_0\\cos^2 45\\!^\\circ = \\sigma_0/2,\\quad \\tau_{45} = \\sigma_0/2', explanation: 'A uniaxial specimen cut at 45° carries equal normal and shear components — the shear summit of the 1.3 census.' },
      { label: 'Read the 45° strain', formula: '\\varepsilon_{45} = \\frac{\\sigma_{45} - \\nu\\,\\sigma_{45}^{\\prime}}{E}', explanation: 'The strain transformation bookkeeping on the plane pair: the perpendicular plane\u2019s σ′ (the 1.3 invariant σ + σ′ = σ0, so here σ′ = σ0/2) feeds the two-dimensional Hooke read; the general biaxial law arrives in ch.7, but the identity does not wait for it.' },
      { label: 'Equate the shear pair', formula: '\\gamma_{45} = \\frac{\\tau_{45}}{G} = \\frac{\\sigma_0}{2G}\\quad\\text{against}\\quad 2\\varepsilon_{45} = \\frac{\\sigma_0(1+\\nu)}{E}', explanation: 'The 45° wedge geometry forces γ at 45° to equal twice the plane\u2019s normal-strain tilt — the kinematic closure of the wedge.' },
      { label: 'Close the identity', formula: 'G = \\frac{E}{2(1+\\nu)}', explanation: 'Solve the closed pair: the shear modulus is manufactured from E and ν. No third independent constant exists.' },
      { label: 'Verify on the register', formula: 'G = 200000/(2 \\times 1.3) = 76923.0769\\,\\text{MPa}', explanation: 'And the check runs backwards exactly: 2(1 + 0.3) × 76923.0769 = 200000.0000 — the identity is exact, not a rounded coincidence.' },
    ], result: 'G = E/(2(1+ν)): steel 200 GPa with ν = 0.30 forces G = 76923.0769 MPa, and the backward check returns 200000.0000 exactly.' },
    { kind: 'figure', caption: 'The E-ν-G relation as a machine: two constants in, the third out — with the exact register check 2(1.3) × 76923.0769 = 200000.0000 MPa closing the loop.', svg: somEF5() },
    { kind: 'callout', tone: 'theorem', title: 'Only two independent elastic constants', text: 'For an isotropic material exactly two of E, ν, G are independent; the third follows from G = E/(2(1+ν)). Any reported triple that violates the identity is wrong by construction — the fastest consistency check a data sheet offers.' },
    { kind: 'heading', text: 'The three constants, priced and cross-checked' },
    { kind: 'table', caption: 'The elastic-constants census on our register (G computed from the identity; the check column runs 2(1+ν)G back to E).', head: ['material', 'E (GPa)', 'ν', 'G (MPa)', 'check 2(1+ν)G', 'γ at τ = 40 MPa'], rows: [
      ['steel', '200', '0.30', '76923.0769', '200000.0000', '0.0005200 rad'],
      ['copper', '110', '0.34', '41044.7761', '110000.0000', '0.0009745 rad'],
      ['aluminum', '70', '0.33', '26315.7895', '70000.0000', '0.0015200 rad'],
      ['timber (∥ grain)', '10', '0.30 (≈)', '3846.1538', '10000.0000', '0.0104000 rad'],
    ] },
    { kind: 'para', text: 'Three reads from the census. Copper at ν = 0.34 computes $G = 110000/(2 \\times 1.34) = 41044.7761\\,\\text{MPa}$ — its γ at 40 MPa is $0.0009745\\,\\text{rad}$, nearly double steel\u2019s $0.0005200$. Aluminum at ν = 0.33 gives the pinned $26315.7895\\,\\text{MPa}$ and the largest metal strain here, $0.0015200\\,\\text{rad}$: the softest AND the most twist-yielding of the three metals. Timber\u2019s along-grain G is a bookkeeping placeholder at ν ≈ 0.30 — wood is anisotropic and the honest value depends on grain direction, a caveat ch.9\u2019s columns will meet again.' },
    { kind: 'formula', name: "Hooke's law", latex: '\\sigma = E\\,\\varepsilon', note: 'The elastic line; E in MPa, ε dimensionless. Bridge 1 GPa = 1000 MPa once.' },
    { kind: 'formula', name: "Poisson's ratio", latex: '\\nu = -\\frac{\\varepsilon_{\\text{lat}}}{\\varepsilon_{\\text{ax}}},\\quad \\delta d = d\\,\\varepsilon_{\\text{lat}}', note: 'The lateral tax; steel ν = 0.30, the rod δd = −0.004800 mm.' },
    { kind: 'formula', name: 'Dilatation', latex: 'e = \\varepsilon(1 - 2\\nu)', note: 'Uniaxial volume read; e = 0.000320 on the rod; e = 0 at ν = 0.5.' },
    { kind: 'formula', name: 'The E-ν-G relation', latex: 'G = \\frac{E}{2(1+\\nu)}', note: 'Two constants fix the third; steel 76923.0769 MPa, check exact.' },
    { kind: 'example', title: 'The aluminum tie-rod (the E1 variant)', steps: [
      'Split: axial strain in, lateral read out — the ν bridge on aluminum.',
      'Take the inputs: ε_ax = 0.000600, ν = 0.33, d = 15 mm.',
      'Compute the lateral strain: ε_lat = −0.33 × 0.000600 = −0.000198.',
      'Now, the diameter: δd = 15 × (−0.000198) = −0.002970 mm = −2.970 µm.',
      'Check the volume: e = 0.000600 × (1 − 0.66) = 0.000204 — aluminum keeps only a third of the stretch as volume.',
      'Hence, the 15 mm tie slims by 2.970 µm at this load — the press-fit and seal arithmetic starts exactly here.'],
      answer: 'ε_lat = −0.000198; δd = −0.002970 mm = −2.970 µm; e = 0.000204.' },
    { kind: 'example', title: 'The aluminum shear modulus derived, then used', steps: [
      'Split: derive G from the identity, then price γ at the given τ.',
      'Take the constants: E = 70 GPa = 70000 MPa, ν = 0.33.',
      'Compute G = 70000/(2 × 1.33) = 26315.7895 MPa.',
      'Now, the strain at τ = 40 MPa: γ = 40/26315.7895 = 0.0015200 rad = 0.0871°.',
      'Check the identity backwards: 2(1.33) × 26315.7895 = 70000.0000 — exact.',
      'Compare steel: same 40 MPa gives γ = 0.0005200 — aluminum distorts 2.92× more (the G ratio 76923.0769/26315.7895 = 2.9231).',
      'Hence, aluminum shear members need the stiffness audit, not just the strength one.'],
      answer: 'G = 26315.7895 MPa; γ = 0.0015200 rad at τ = 40 MPa; aluminum distorts 2.9231× more than steel in shear.' },
    { kind: 'example', title: 'The measured pair inverted (the instrumentation read)', steps: [
      'Split: a strain gauge rosette measured both strains; recover ν and G.',
      'Take the reads: ε_x = 0.000750 axial, ε_lat = −0.000225 lateral.',
      'Compute ν = 0.000225/0.000750 = 0.3000 — the steel value, sanity-seated.',
      'Now, the modulus: with E = 200000 MPa known, G = 200000/(2 × 1.3) = 76923.0769 MPa.',
      'Check the consistency: the measured pair must satisfy e = 0.000750 × (1 − 0.6) = 0.000300 — recorded for the volume audit.',
      'Take the design ask: what τ produces γ = 0.000500? τ = 0.000500 × 76923.0769 = 38.4615 MPa.',
      'Hence, one measured pair plus one known constant prices the whole elastic state.'],
      answer: 'ν = 0.3000; G = 76923.0769 MPa; τ = 38.4615 MPa at γ = 0.000500.' },
    { kind: 'example', title: 'The shear-limited joint (the design read)', steps: [
      'Split: the joint allows γ_max = 0.000400 on steel; price the τ allowance and compare with a yield-based read.',
      'Take the shear criterion: τ_max = γ_max × G = 0.000400 × 76923.0769 = 30.7692 MPa.',
      'Now, the yield-based read: σ_y = 250 MPa on our register; the 45° plane (the 1.3 census) carries τ = σ_y/2 = 125 MPa at yield.',
      'Check the margin: the shear-criterion allowance is 30.7692/125 = 24.6% of the yield-based read — the shear criterion BINDS.',
      'Hence, design the joint on the 30.7692 MPa allowance: distortion governs before yield does.'],
      answer: 'τ_max = 30.7692 MPa — the shear-distortion criterion binds at 24.6% of the yield-based 125 MPa read.' },
    { kind: 'callout', tone: 'exam', title: 'What the exam asks', text: 'GATE prices this lesson in four question shapes: compute δd from ν (the unit-bridge discipline); derive or apply G = E/(2(1+ν)) (one-mark identity); the dilatation e = ε(1−2ν) with the ν = 0.5 limit (concept one-liner); and γ = τ/G with radians kept honest (the µrad answer format). Every shape is pinned above at the register\u2019s numbers.' },
    { kind: 'para', text: 'One grammar note before the exercises. This lesson\u2019s three laws live in the ELASTIC zone only — past the proportional limit, E stops being a slope and ν stops being constant (plastic flow is effectively incompressible, ν → 0.5, which is precisely why necking thins so violently). The chapter\u2019s last lesson owns that boundary; here, every computation stays left of 220 MPa where the laws hold exactly.' },
    { kind: 'para', text: 'A last word on precision. The constants are quoted to the digits a design table keeps: E to three significant figures, ν to two decimals, G to the identity\u2019s exact arithmetic. When the identity hands you G = 76923.0769 MPa, the trailing digits are bookkeeping, not precision — the measurement itself carries maybe two-figure honesty — but the backward check\u2019s job is to catch anyone who typed 76923.08 and broke the exact closure. Consistency is cheaper than accuracy and catches more errors: keep every digit the identity produces, quote only the leading ones as engineering truth.' },
    { kind: 'quiz', title: 'Check the constants', items: [
      { q: 'The pinned rod (d = 20 mm, ε_ax = 0.000800, ν = 0.30): what is the lateral diameter change δd?',
        options: ['+0.004800 mm (the diameter grows with the length)', '−0.004800 mm = −4.800 µm contraction', '−0.000800 mm (ν scales the strain, not the diameter)', '−0.240 mm (forgetting the strain is dimensionless)', 'zero — lateral strain under axial load is an illusion'],
        answer: 1,
        explain: 'δd = d × ε_lat = 20 × (−0.30 × 0.000800) = −0.004800 mm. Option A violates the sign (tension contracts); option C applies ν to strain, not to the strain-times-diameter product; option D dropped the 0.000800 scale; option E denies Poisson\u2019s effect, which every strained rod shows.' },
      { q: 'On the witness rod (σ = 200 MPa, E = 200 GPa), the axial strain reads:',
        options: ['0.001000', '0.1000', '0.0100', '1.000', '0.000100'],
        answer: 0,
        explain: 'ε = σ/E = 200/200000 = 0.001000. Option A never bridged MPa against GPa (a 100× slip); option C is a 10× slip; option D inverted the ratio; option E is the 10× slip the other way. Only the unit-bridge arithmetic seats 0.001000 exactly.' },
      { q: 'A material with ν = 0.5 is special because:',
        options: ['its lateral strain is half its axial strain', 'its modulus halves at yield', 'it fails by shear at the 45° plane', 'it absorbs exactly half the elastic energy', 'its volume is unchanged by elastic strain — incompressible'],
        answer: 4,
        explain: 'e = ε(1 − 2ν) = ε(1 − 1) = 0: the two lateral contractions exactly cancel the axial stretch, so volume is conserved (rubber\u2019s regime). Option A misreads the ratio (0.5 IS the ratio, but the special part is the volume), options B and D are not elastic-constant facts, and option C confuses the 1.3 plane census with Poisson behavior.' },
      { q: 'For our register steel (E = 200 GPa, ν = 0.30), the shear modulus G is:',
        options: ['66666.6667 MPa (E/3)', '57735.0269 MPa (E/√3)', '200000 MPa (G equals E)', '133333.3333 MPa (2E/3)', '76923.0769 MPa'],
        answer: 4,
        explain: 'G = E/(2(1+ν)) = 200000/(2 × 1.3) = 76923.0769 MPa, verified backwards exactly: 2(1.3) × 76923.0769 = 200000.0000. Options A–D are all plausible-looking wrong formulas (E/3, E/√3, E, 2E/3) — none survives the identity check.' },
      { q: 'Shearing τ = 50 MPa on our register steel: the shear strain γ is:',
        options: ['0.0650 rad', '0.000650 rad = 0.0372°', '0.0065 rad', '6.5 × 10⁻⁵ rad', '0.000325 rad'],
        answer: 1,
        explain: 'γ = τ/G = 50/76923.0769 = 0.000650 rad = 0.0372° — invisible at true scale, which is why figures exaggerate with the factor stated. Option A is a 100× slip, option C a 10× slip, option D a 10× slip down, option E confused the peak-shear half-factor from the plane census with the modulus division.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A steel member carries σ = 160 MPa inside the elastic zone. Compute its axial strain in µε.',
          solution: ['Split: Hooke\u2019s law with the modulus bridged to MPa.',
            'Take E = 200 GPa = 200000 MPa — bridge once, use everywhere.',
            'Compute ε = σ/E = 160/200000 = 0.000800.',
            'Now, in gauge speech: 0.000800 = 800 µε.',
            'Hence, the member strains 800 microstrain — one fifth of the witness rod\u2019s 1000 µε at 200 MPa.'],
          answer: 'ε = 0.000800 = 800 µε.' },
        { q: 'The pinned rod (d = 20 mm, ν = 0.30) is strained ε_ax = 0.000800. Compute ε_lat and δd, then state what the press-fit designer does with −4.800 µm.',
          solution: ['Split: Poisson\u2019s bridge first, then the diameter arithmetic.',
            'Take ε_lat = −ν ε_ax = −0.30 × 0.000800 = −0.000240.',
            'Compute δd = d ε_lat = 20 × (−0.000240) = −0.004800 mm = −4.800 µm.',
            'Now, the designer\u2019s read: an interference fit sized to THIS rod grips or slips on micron-scale errors — the −4.800 µm is the retention margin.',
            'Check the volume audit: e = 0.000800 × (1 − 0.6) = 0.000320, consistent with the lateral reads.',
            'Hence, the rod slims 4.800 µm — friction, fretting and fit torque all price this number.'],
          answer: 'ε_lat = −0.000240; δd = −0.004800 mm = −4.800 µm.' },
        { q: 'Bridge the units: state 200 GPa in MPa, 0.001000 in µε, and 1 kN/mm² in MPa-equivalent terms.',
          solution: ['Split: three one-line bridges.',
            'Take 1 GPa = 1000 MPa, so 200 GPa = 200000 MPa.',
            'Compute the strain bridge: 0.001000 = 1000 µε (µε = 10⁻⁶).',
            'Now, the stress unit: 1 kN/mm² = 1000 N/mm² = 1000 MPa.',
            'Check the triangle: MPa = N/mm² sits at the center — areas in mm² and forces in N give stress in MPa directly.',
            'Hence, the three bridges that keep every modulus computation honest.'],
          answer: '200000 MPa; 1000 µε; 1 kN/mm² = 1000 MPa.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The aluminum tie-rod: ε_ax = 0.000600, ν = 0.33, d = 15 mm. Compute ε_lat, δd and the dilatation e.',
          solution: ['Split: the Poisson bridge on aluminum, then diameter and volume.',
            'Take ε_lat = −0.33 × 0.000600 = −0.000198.',
            'Compute δd = 15 × (−0.000198) = −0.002970 mm = −2.970 µm.',
            'Now, the volume: e = ε_ax(1 − 2ν) = 0.000600 × (1 − 0.66) = 0.000204.',
            'Check against steel: ν_al 0.33 keeps only 34% of the stretch as volume; steel at 0.30 keeps 40%.',
            'Hence, the tie slims 2.970 µm and gains 0.000204 fractional volume — the press-fit/seal arithmetic on aluminum.'],
          answer: 'ε_lat = −0.000198; δd = −0.002970 mm = −2.970 µm; e = 0.000204.',
          figures: [{ caption: 'The aluminum rod\u2019s pinned readout: ε_ax 0.000600 in, ε_lat −0.000198 out, δd = −0.002970 mm (−2.970 µm) drawn at ×200 with the factor stated.', svg: somES1() }] },
        { q: 'Derive the aluminum shear modulus from the identity (E = 70 GPa, ν = 0.33), then compute γ at τ = 40 MPa, and verify the identity backwards.',
          solution: ['Split: G from E and ν, then the shear read, then the check.',
            'Take the identity: G = E/(2(1+ν)) = 70000/(2 × 1.33) MPa.',
            'Compute G = 26315.7895 MPa.',
            'Now, the strain: γ = 40/26315.7895 = 0.0015200 rad = 0.0871°.',
            'Check backwards: 2(1.33) × 26315.7895 = 70000.0000 — the identity closes exactly.',
            'Compare steel: γ_steel = 40/76923.0769 = 0.0005200 — aluminum distorts 2.9231× more at equal τ.',
            'Hence, aluminum shear members pay a 2.9231× distortion penalty; the stiffness audit is not optional.'],
          answer: 'G = 26315.7895 MPa; γ = 0.0015200 rad; check exact; 2.9231× steel\u2019s distortion.',
          figures: [{ caption: 'The aluminum G-chain: derive 26315.7895 MPa from the identity, read γ = 0.0015200 rad at τ = 40 MPa, and close with the exact backward check.', svg: somES2() }] },
        { q: 'Timber along the grain carries σ = 10 MPa with E = 10 GPa. Compute ε and compare with steel at the same stress; then state why the comparison has a caveat.',
          solution: ['Split: two Hooke reads, one anisotropy caveat.',
            'Take timber: ε = 10/10000 = 0.001000 = 1000 µε.',
            'Compute steel at the same σ: ε = 10/200000 = 0.00005 = 50 µε.',
            'Now, the ratio: timber strains 20× more — the modulus census\u2019s full span at work.',
            'Check the caveat: timber is anisotropic — across the grain E falls to ~1 GPa scale, so the 20× claim holds only along the grain (the ν ≈ 0.30 placeholder is direction-dependent too).',
            'Hence, quote timber stiffness WITH the grain direction or not at all.'],
          answer: 'Timber ε = 0.001000 (1000 µε) vs steel 0.00005 (50 µε): 20×, valid along the grain only.' },
      ] },
      { level: 'L3', questions: [
        { q: 'A steel shaft carries τ = 60 MPa elastically. Compute γ in rad and in degrees.',
          solution: ['Split: the shear law on steel\u2019s pinned G.',
            'Take G = 76923.0769 MPa (from E 200 GPa, ν 0.30).',
            'Compute γ = 60/76923.0769 = 0.0007800 rad.',
            'Now, in degrees: 0.0007800 × 180/π = 0.0447°.',
            'Check: still invisible at true scale — shaft-twist chapters live in µrad land and price stiffness, not visibility.',
            'Hence, γ = 0.0007800 rad = 0.0447° at 60 MPa.'],
          answer: 'γ = 0.0007800 rad = 0.0447°.' },
        { q: 'A rod strains ε_ax = 0.000900 with ν = 0.29. Compute the dilatation e and the volume change of a 1000 mm³ element.',
          solution: ['Split: the volume algebra, then the mm³ read.',
            'Take e = ε(1 − 2ν) = 0.000900 × (1 − 0.58).',
            'Compute e = 0.000900 × 0.42 = 0.0003780.',
            'Now, the element: ΔV = e × V = 0.0003780 × 1000 = 0.378 mm³.',
            'Check against steel (ν 0.30): e would be 0.000900 × 0.4 = 0.000360 — ν = 0.29 keeps slightly more volume.',
            'Hence, 0.378 mm³ of new volume per 1000 mm³ — the thick-vessel and fit arithmetic scale.'],
          answer: 'e = 0.0003780; ΔV = 0.378 mm³ per 1000 mm³.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Copper: E = 110 GPa, ν = 0.34. Compute G, verify the identity, and read γ at τ = 30 MPa.',
          solution: ['Split: the identity, the check, the read.',
            'Take G = 110000/(2 × 1.34) MPa.',
            'Compute G = 41044.7761 MPa.',
            'Now, the check: 2(1.34) × 41044.7761 = 110000.0000 — exact.',
            'Compute the read: γ = 30/41044.7761 = 0.0007309 rad.',
            'Check the ranking: at equal τ = 30 MPa steel reads γ = 30/76923.0769 = 0.0003900 — copper distorts 1.8741× more (the G ratio 76923.0769/41044.7761).',
            'Hence, copper\u2019s softer shear stiffness prices every copper bushing and busbar support.'],
          answer: 'G = 41044.7761 MPa (check exact); γ = 0.0007309 rad at τ = 30 MPa.' },
        { q: 'Explain, with the algebra, why a rubber stopper pops out of a bottle while a cork wedge grips — and connect both to the dilatation limit.',
          solution: ['Split: the ν census, the volume algebra, the design behavior.',
            'Take the poles: cork ν ≈ 0, rubber ν ≈ 0.5.',
            'Compute the dilatations under axial squeeze: cork e = ε(1 − 0) = ε (full volume gain possible); rubber e = ε(1 − 1) = 0 (none).',
            'Now, the geometry: pushed inward, rubber CANNOT compress, so it bulges sideways and grips the glass — any relaxation pops it back; cork compresses volumetrically, so it wedges and stays.',
            'Check the bound: ν > 0.5 would mean volume LOSS under tension — energy-forbidden, which is why 0.5 is a hard ceiling.',
            'Hence, the same algebra that prices steel rods at e = 0.000320 also decides stopper behavior at the material counter.'],
          answer: 'Cork compresses (e = ε), wedges and stays; rubber is incompressible (e = 0), bulges, pops — ν = 0.5 is the volume ceiling.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A rosette measured ε_x = 0.000750 axial and ε_lat = −0.000225. Recover ν, compute G for E = 200 GPa, and price the τ that produces γ = 0.000500.',
          solution: ['Split: recover ν from the measured pair, then G, then the design read.',
            'Take ν = −ε_lat/ε_x = 0.000225/0.000750 = 0.3000 — steel\u2019s value, sanity-seated.',
            'Compute G = 200000/(2 × 1.3) = 76923.0769 MPa.',
            'Now, the design ask: τ = γ G = 0.000500 × 76923.0769 = 38.4615 MPa.',
            'Check the volume audit: e = 0.000750 × (1 − 0.6) = 0.000300 — recorded for the thick-member checks.',
            'Check the consistency trap: had the pair returned ν = 0.45, the data sheet\u2019s E would be suspect — the identity cross-checks the instruments themselves.',
            'Hence, one measured pair plus one constant prices the elastic state: ν 0.3000, G 76923.0769, τ 38.4615 MPa.'],
          answer: 'ν = 0.3000; G = 76923.0769 MPa; τ = 38.4615 MPa at γ = 0.000500.' },
        { q: 'A shear-limited joint allows γ_max = 0.000400 on steel. Price τ_max from the distortion criterion and compare with a yield-based read (τ at yield = σ_y/2 on the 45° plane). Which binds, and by what margin?',
          solution: ['Split: two criteria, one comparison.',
            'Take the distortion criterion: τ_max = γ_max × G = 0.000400 × 76923.0769 MPa.',
            'Compute τ_max = 30.7692 MPa.',
            'Now, the yield-based read: the 1.3 census puts τ = σ_y/2 = 250/2 = 125 MPa at yield on the 45° plane.',
            'Check the ratio: 30.7692/125 = 0.246 — the distortion criterion binds at 24.6% of the yield read.',
            'Hence, seat the joint at 30.7692 MPa: distortion governs long before yield does — stiffness criteria can bind tighter than strength criteria.'],
          answer: 'τ_max = 30.7692 MPa — the distortion criterion binds at 24.6% of the yield-based 125 MPa.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The identity essay: why are only two elastic constants independent for an isotropic material, what physical evidence (not just algebra) backs G = E/(2(1+ν)), and what breaks the identity (anisotropy, the plastic zone)?',
          solution: ['Split the claim: isotropy is the load-bearing assumption — the same stiffness in every direction is what reduces nine constants to two.',
            'Take the evidence: measure E and ν on one specimen, predict γ from the identity, then MEASURE the twist of a shaft of the same steel — the 0.000650 rad read at 50 MPa lands on the prediction, not near it; the identity has been confirmed to a few percent across the metal census.',
            'Now, the mechanism: the 45°-plane wedge derivation shows the identity is kinematics + equilibrium, not material accident — the same two laws the 1.3 census used.',
            'Check the boundaries: anisotropic materials (composites, rolled plate, wood) carry MORE independent constants (five for the orthotropic case) and the identity fails; in the plastic zone ν → 0.5 (incompressible flow) while E loses meaning as a slope — the identity is an elastic-isotropic statement, nothing more.',
            'So, the honest close: two constants, one identity, exact where isotropic and elastic, and every data-sheet triple that violates it is wrong by construction — the cheapest audit in the book.'],
          answer: 'Isotropy collapses nine constants to two; measured twists confirm G = E/(2(1+ν)) on real steel; anisotropy and the plastic zone break the identity — it is an elastic-isotropic law only.' },
      ] },
    ] },
    { kind: 'callout', tone: 'historical', title: 'Hooke\u2019s anagram, 1676', text: 'Robert Hooke published his law first as the scrambled string "ceiiinosssttuv" — priority protection in an age of rivals — and revealed it two years later: "ut tensio, sic vis", as the extension, so the force. The Latin sentence is the linear law itself, and the anagram is a reminder that even the simplest proportionality had to be fought for. The modulus E came a century later with Thomas Young, which is why the slope carries Young\u2019s name and the law carries Hooke\u2019s.' },
    { kind: 'para', text: 'How are the constants measured? E comes from the elastic slope of a tensile diagram — the 2.3 extensometer\u2019s 0.055 mm read on a 50 mm gauge is exactly this computation in reverse. ν comes from paired gauges: one axial, one circumferential, read simultaneously on one specimen — the measured-pair example below is that reduction. G comes from a torsion test on a thin-walled tube, where the shear state is nearly uniform; but the honest engineer rarely runs that test, because the identity $G = E/(2(1+\\nu))$ manufactures G from the two cheaper measurements. One specimen, two instruments, three constants.' },
    { kind: 'para', text: 'Two caveats keep the census honest. Temperature: E falls a few percent per hundred degrees in steels — stiffness is lattice-bond stiffness, and heat loosens bonds — so hot-service members (chapter-boundary thermodynamics territory) re-derive their deflections at service temperature, not room temperature. Loading rate: the elastic constants of metals barely move between quasi-static and impact rates, but polymers do — a plastic bracket at room temperature is 10-50% stiffer in a fast test than a slow one, which is why the materials-science shelf treats viscoelasticity as its own chapter. Our register sits comfortably in the metal camp: rate-stable, and tabulated at room temperature.' },
    { kind: 'table', caption: 'The ν census — Poisson\u2019s ratio across the material poles, with the behavior each value buys.', head: ['material', 'ν (≈)', 'e under uniaxial ε', 'the behavior it buys'], rows: [
      ['cork', '0.0', 'ε (full gain)', 'compresses volumetrically — wedges and stays pushed in'],
      ['steel', '0.30', '0.40 ε', 'press-fit grip from micron-scale lateral shrink; standard designs'],
      ['aluminum', '0.33', '0.34 ε', 'grip without volume; slightly larger lateral tax than steel'],
      ['copper', '0.34', '0.32 ε', 'the metal ceiling on our census'],
      ['rubber', '0.5', '0 — incompressible', 'bulges under any squeeze; seals, mounts, the pop-out plug'],
    ] },
    { kind: 'para', text: 'Read the census as a design column, not trivia. The cork row explains the bottle stopper; the steel row explains why a micron-level interference spec grips a shaft; the aluminum row prices the slightly higher lateral tax a lightweight design pays; the copper row sits at the practical metal ceiling; and the rubber row is the incompressibility bound made product — every O-ring, engine mount and rubber stopper in the world is the equation $e = 0$ wearing a shape. When a spec sheet quotes a ν outside 0-0.5, the sheet is wrong before any test runs.' },
    { kind: 'para', text: 'Why is γ measured in radians? Because shear strain IS an angle, and the radian is the angle unit that is itself dimensionless — arc length over radius. A right-angle corner opened by γ has, on a arm of length h, an edge displacement of approximately γ·h: the 0.000650 rad element on a 100 mm arm slides one face 0.065 mm relative to the other. That product — $\\gamma \\cdot h$ — is how the twist chapters compute rod deformations and how the joint chapters compute slip. Keep γ in radians or convert explicitly; the degree is a display unit, never an arithmetic unit.' },
    { kind: 'callout', tone: 'warn', title: 'The degrees-in-the-arithmetic slip', text: 'γ = 0.000650 rad is 0.0372°, but 0.0372 is NOT the number that multiplies arm lengths — γ does. Compute in radians, convert only for the final read. The slip is worth a full mark in every exam it appears in, and worse, it is invisible: the numbers look equally small.' },
    { kind: 'example', title: 'The copper busbar support (the stiffness design read)', steps: [
      'Split: a copper busbar support must shear-deflect less than γ_allow = 0.000900 at service; price the τ it may carry.',
      'Take the constants: copper G = 41044.7761 MPa (derived above, check exact).',
      'Compute the stress allowance: τ_allow = γ_allow × G = 0.000900 × 41044.7761 = 36.9403 MPa.',
      'Now, the same support in steel: τ_allow = 0.000900 × 76923.0769 = 69.2308 MPa — steel carries 1.8741× more shear at the same distortion budget.',
      'Check the design read: if the busbar delivers 40 MPa of shear at fault current, copper DISTORTS beyond budget (40 > 36.9403) while steel sits comfortably (40 < 69.2308).',
      'Hence, the stiffness audit, not the strength audit, sizes this support — the lesson\u2019s whole argument in one bracket.'],
      answer: 'Copper τ_allow = 36.9403 MPa (distortion-bounded, exceeded at fault); steel 69.2308 MPa — stiffness sizes the support.' },
    { kind: 'para', text: 'The chapter hands off here to the machines that measure all of this. Lesson 2.3 walks the testing laboratory: the universal testing machine that draws the diagram, the extensometer that seats the elastic slope this lesson priced, and the hardness and impact instruments that measure what the tensile test cannot. The constants you just cross-checked are, on the lab floor, three measurements and one identity — the cheapest consistency audit in engineering.' },
  ],
}

/* ==================== seat 2.3 (som203) ====================


/* part-som203 — seat 2.3 'The Testing Laboratory: UTM, Hardness, Impact' (ENG RUN 22).
 * Every number rides the 100 GREEN pins of scripts/pin_check_sm2.py at the
 * pinned rounding exactly (W1 the UTM anatomy + the tensile protocol on the
 * same specimen census: d0 10, A0 78.5398 mm², L0 50 mm; yield F 19.6350 kN
 * -> 250.0000 MPa, ultimate 31.4159 kN -> 400.0000 MPa; W2 the two legs of
 * the elastic slope: extensometer delta 0.055 mm on the 50 mm gauge =
 * 0.0011 strain at the proportional limit, plateau delta 0.75 mm machine-
 * scale; W3 Brinell P 3000 kgf, D 10, d 4.00 -> HBW 228.7671 (engine truth,
 * 2026-12-18 correction — the pre-prose bank's 228.7618 was a 2.4e-5-rel
 * spec drift); W4 the heuristic sigma_u_MPa = 3.45 × HBW: HBW 200 ->
 * 690.0 MPa, register steel 400/3.45 -> HBW 115.9420; W5 the Rockwell
 * depth scales (HRB 1/16" ball 100 kgf major, HRC diamond cone 150 kgf
 * major) with the pair anchor HRC ~ 20 near HBW ~ 225; W6 Charpy m 20 kg,
 * h0 1.5 m -> E0 294.3000 J, h1 0.4 m -> E1 78.4800 J, absorbed 215.8200 J,
 * the DBTT shelves 200/10 J and the BCC/FCC divide; plus the pinned
 * variants E1 HBW 550.7336 (P 500, D 2.5, d 1.05; engine-truth corrected
 * from 550.6341), E2 Charpy m 25, h0 1.2, h1 0.5 -> E0 294.3000,
 * E1 122.6250, absorbed 171.6750 J, E3 the heuristic miss HBW 180 ->
 * 621.0000 predicted vs measured 640 -> 2.9688%).
 * Helper family somF (stems somF, c203, f203), palette c203 value-identical
 * to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. Reference ground: Beer ch.2
 * register read live from the LC catdir TOC (2.3 stress-strain diagram,
 * 2.6 elastic vs plastic behavior — the lab instruments sit behind both) +
 * NPTEL IITKGP Analysis of Strain arc + MIT 2.001 + the GATE 2026 ME line
 * 'testing of materials with universal testing machine; testing of hardness
 * and impact strength' (SOURCE_LOG eng-sm-ch02-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c203 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f203 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somFSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somFTxt = (x: number, y: number, s: string, size = 13, color = c203.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f203}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somFLine = (x1: number, y1: number, x2: number, y2: number, color = c203.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somFRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somFCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somFDot = (x: number, y: number, color = c203.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somFPoly = (pts: [number, number][], color = c203.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somFArrow = (x1: number, y1: number, x2: number, y2: number, color = c203.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somFLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — the UTM anatomy: two-column frame, load cell, crosshead, grips,
 * specimen (d0 10, L0 50) and the clipped-on extensometer. */
const somFF1 = (): string => {
  const parts: string[] = []
  parts.push(somFRect(90, 292, 380, 22, c203.panel, c203.ink, 2, 3))
  parts.push(somFTxt(90, 336, 'base + actuator (the pull comes from below)', 11, c203.mid, 'start'))
  parts.push(somFLine(120, 292, 120, 48, c203.ink, 5))
  parts.push(somFLine(440, 292, 440, 48, c203.ink, 5))
  parts.push(somFRect(96, 30, 368, 20, c203.panel, c203.ink, 2, 3))
  parts.push(somFTxt(280, 24, 'top crossbeam', 11, c203.mid))
  parts.push(somFRect(236, 58, 88, 30, c203.teal, '', 0, 4))
  parts.push(somFTxt(280, 78, 'load cell', 11.5, c203.white, 'middle', '700'))
  parts.push(somFRect(258, 96, 44, 34, c203.panel, c203.ink, 2, 2))
  parts.push(somFTxt(280, 118, '', 10, c203.mid))
  parts.push(somFTxt(340, 112, 'upper grip', 11, c203.tealInk, 'start'))
  parts.push(somFRect(266, 138, 28, 52, c203.amber, '', 0, 2))
  parts.push(somFTxt(336, 132, 'gauge L₀ = 50 mm, d₀ = 10 mm', 11, c203.tealInk, 'start', '700'))
  parts.push(somFLine(258, 150, 262, 150, c203.red, 2))
  parts.push(somFLine(298, 150, 302, 150, c203.red, 2))
  parts.push(somFLine(258, 176, 262, 176, c203.red, 2))
  parts.push(somFLine(298, 176, 302, 176, c203.red, 2))
  parts.push(somFRect(240, 152, 18, 9, c203.red, '', 0, 1.5))
  parts.push(somFRect(302, 152, 18, 9, c203.red, '', 0, 1.5))
  parts.push(somFTxt(336, 158, 'extensometer arms', 11, c203.red, 'start'))
  parts.push(somFTxt(336, 172, '(clipped ON the gauge)', 10.5, c203.red, 'start'))
  parts.push(somFRect(258, 198, 44, 30, c203.panel, c203.ink, 2, 2))
  parts.push(somFTxt(340, 214, 'lower grip', 11, c203.tealInk, 'start'))
  parts.push(somFRect(214, 236, 132, 24, c203.orange, '', 0, 4))
  parts.push(somFTxt(280, 252, 'moving crosshead', 11.5, c203.white, 'middle', '700'))
  parts.push(somFArrow(150, 236, 150, 60, c203.green, 2.5))
  parts.push(somFTxt(158, 150, 'the pull', 11, c203.green, 'start', '700'))
  return somFSvg(560, 348, 'The universal testing machine anatomy: frame, load cell, grips, specimen with extensometer, moving crosshead and base actuator', parts)
}

/* F2 — the machine record -> the material diagram: F-Δ (kN vs mm) on the
 * left converts to σ-ε on the right by ÷A₀ = 78.5398 mm² and ÷L₀ = 50 mm;
 * both curves computed from the register (yield 19.6350 kN / 250.0000 MPa,
 * ultimate 31.4159 kN / 400.0000 MPa, fracture F 25.1327 kN / 320 MPa). */
const somFF2 = (): string => {
  const parts: string[] = []
  const lx = 78, ly = 280, lw = 170, lh = 190
  const FX = (d: number) => lx + (d / 13) * lw
  const FY = (f: number) => ly - (f / 34) * lh
  parts.push(somFLine(lx, ly, lx + lw + 12, ly, c203.ink, 2))
  parts.push(somFLine(lx, ly, lx, ly - lh - 14, c203.ink, 2))
  parts.push(somFTxt(lx + lw / 2, ly + 22, 'Δ (mm)', 11.5, c203.ink))
  parts.push(somFTxt(lx - 34, ly - lh / 2 - 24, 'F (kN)', 11.5, c203.ink, 'middle'))
  const mcurve: [number, number][] = [[0, 0], [0.0625, 19.635], [0.75, 19.635], [2, 24.2], [5, 28.9], [9, 31.4159], [12.5, 25.1327]]
  parts.push(somFPoly(mcurve.map(([d, f]) => [FX(d), FY(f)] as [number, number]), c203.green, 3))
  parts.push(somFDot(FX(0.0625), FY(19.635), c203.amber, 5))
  parts.push(somFTxt(FX(0.0625) - 6, FY(19.635) + 16, '19.6350', 10.5, c203.amber, 'end'))
  parts.push(somFDot(FX(9), FY(31.4159), c203.red, 5))
  parts.push(somFTxt(FX(9) - 4, FY(31.4159) - 10, '31.4159', 10.5, c203.red, 'end'))
  parts.push(somFTxt(lx + lw / 2, ly - lh - 22, 'the MACHINE record', 12, c203.tealInk, 'middle', '700'))
  const rx = 330, ry = 280, rw = 170, rh = 190
  const SX = (e: number) => rx + (e / 0.27) * rw
  const SY = (s: number) => ry - (s / 430) * rh
  parts.push(somFLine(rx, ry, rx + rw + 12, ry, c203.ink, 2))
  parts.push(somFLine(rx, ry, rx, ry - rh - 14, c203.ink, 2))
  parts.push(somFTxt(rx + rw / 2, ry + 22, 'ε (dimensionless)', 11.5, c203.ink))
  parts.push(somFTxt(rx - 40, ry - rh / 2 - 44, 'σ (MPa)', 11.5, c203.ink, 'middle'))
  const scurve: [number, number][] = [[0, 0], [0.00125, 250], [0.015, 250], [0.02, 330], [0.05, 380], [0.1, 395], [0.18, 400], [0.25, 320]]
  parts.push(somFPoly(scurve.map(([e, s]) => [SX(e), SY(s)] as [number, number]), c203.green, 3))
  parts.push(somFDot(SX(0.00125), SY(250), c203.amber, 5))
  parts.push(somFTxt(SX(0.00125) - 6, SY(250) + 16, '250.0000', 10.5, c203.amber, 'end'))
  parts.push(somFDot(SX(0.18), SY(400), c203.red, 5))
  parts.push(somFTxt(SX(0.18) - 4, SY(400) - 10, '400.0000', 10.5, c203.red, 'end'))
  parts.push(somFTxt(rx + rw / 2, ry - rh - 22, 'the MATERIAL diagram', 12, c203.tealInk, 'middle', '700'))
  parts.push(somFArrow(258, 150, 318, 150, c203.orange, 2.5))
  parts.push(somFTxt(288, 128, '÷ A₀', 12, c203.orange, 'middle', '700'))
  parts.push(somFTxt(288, 168, '78.5398 mm²', 11, c203.orange))
  parts.push(somFArrow(258, 210, 318, 210, c203.orange, 2.5))
  parts.push(somFTxt(288, 232, '÷ L₀ = 50 mm', 11.5, c203.orange, 'middle', '700'))
  return somFSvg(560, 320, 'The machine record F versus delta converts to the material stress-strain diagram by dividing by A0 78.5398 mm2 and L0 50 mm', parts)
}

/* F3 — the Brinell geometry: D = 10 ball, indent chord d = 4.00, depth
 * t = 5 − √21 = 0.4174 mm (computed), the curved cap = the contact area;
 * the pinned read HBW = 2P/(πD(D−√(D²−d²))) = 228.7671 at P = 3000 kgf. */
const somFF3 = (): string => {
  const parts: string[] = []
  const cx = 210, cy = 96, r = 72
  parts.push(somFLine(40, 168, 470, 168, c203.ink, 3))
  parts.push(somFRect(40, 168, 430, 26, c203.panel, '', 0, 0))
  parts.push(somFTxt(60, 162, 'the specimen surface', 10, c203.mid, 'start'))
  parts.push(somFCirc(cx, cy, r, c203.teal, c203.tealInk, 2.5))
  parts.push(somFTxt(cx, cy - 6, 'ball D = 10 mm', 12, c203.white, 'middle', '700'))
  parts.push(somFTxt(cx, cy + 12, 'P = 3000 kgf', 11, c203.white))
  const c = 1.44
  const t = 5 - Math.sqrt(21)
  const ix = cx - c * 14.4, iy = 168
  parts.push(`<path d="M ${ix} ${iy} Q ${cx} ${iy + t * 14.4 + 26} ${cx + c * 14.4} ${iy}" fill="${c203.amber}" stroke="${c203.amber}" stroke-width="2"/>`)
  parts.push(somFLine(ix, iy - 14, ix, iy + 4, c203.red, 2))
  parts.push(somFLine(cx + c * 14.4, iy - 14, cx + c * 14.4, iy + 4, c203.red, 2))
  parts.push(somFTxt(cx, 214, 'indent chord d = 4.00 mm', 12, c203.red, 'middle', '700'))
  parts.push(somFArrow(cx + 66, iy + 30, cx + 26, iy + 12, c203.amber, 2))
  parts.push(somFTxt(290, 228, 'the curved cap = contact area', 11, c203.amber, 'start'))
  parts.push(somFRect(330, 60, 196, 74, c203.panel, c203.sep, 1.2, 6))
  parts.push(somFTxt(428, 82, 'HBW = 2P / (πD(D − √(D² − d²)))', 11.5, c203.tealInk, 'middle', '700'))
  parts.push(somFTxt(428, 102, 'P 3000, D 10, d 4.00', 11, c203.ink, 'middle'))
  parts.push(somFTxt(428, 122, 'HBW = 228.7671', 13, c203.red, 'middle', '700'))
  parts.push(somFTxt(210, 250, 'depth t = 5 − √21 = 0.4174 mm (computed from the same geometry)', 11, c203.mid))
  parts.push(somFTxt(210, 276, 'one optical read (the chord), one pinned formula, one number', 11.5, c203.tealInk, 'middle', '700'))
  return somFSvg(560, 300, 'Brinell geometry: 10 mm ball, 4.00 mm indent chord, contact cap and the pinned HBW 228.7671 computation', parts)
}

/* F4 — the three hardness scales census panels: Brinell (optical chord),
 * Rockwell (depth dial, preload + major), Vickers (square pyramid). The
 * pair anchor HRC ~ 20 near HBW ~ 225 rides the bottom band. */
const somFF4 = (): string => {
  const parts: string[] = []
  const panel = (x: number, title: string) => {
    parts.push(somFRect(x, 46, 168, 208, c203.panel, c203.sep, 1.4, 8))
    parts.push(somFTxt(x + 84, 68, title, 12.5, c203.tealInk, 'middle', '700'))
  }
  panel(18, 'Brinell (HBW)')
  parts.push(somFCirc(102, 130, 26, c203.teal, c203.tealInk, 2))
  parts.push(somFLine(60, 168, 146, 168, c203.ink, 2))
  parts.push(somFLine(90, 168, 90, 176, c203.red, 2))
  parts.push(somFLine(114, 168, 114, 176, c203.red, 2))
  parts.push(somFTxt(102, 192, 'optical: measure d', 11, c203.ink))
  parts.push(somFTxt(102, 210, '10 mm ball, 3000 kgf', 10.5, c203.mid))
  parts.push(somFTxt(102, 226, 'slow, thick sections', 10.5, c203.mid))
  panel(196, 'Rockwell (HRB/HRC)')
  parts.push(somFPoly([[280, 96], [268, 160], [292, 160]], c203.orange, 2, c203.orange))
  parts.push(somFLine(238, 160, 322, 160, c203.ink, 2))
  parts.push(somFLine(280, 160, 280, 178, c203.red, 2))
  parts.push(somFCirc(280, 196, 15, c203.white, c203.ink, 2))
  parts.push(somFTxt(280, 200, 'Δh', 10.5, c203.ink, 'middle', '700'))
  parts.push(somFTxt(280, 226, 'depth read, no optics', 11, c203.ink))
  parts.push(somFTxt(280, 210, '', 10, c203.mid))
  parts.push(somFTxt(280, 242, 'fastest — dial only', 10.5, c203.mid))
  panel(374, 'Vickers (HV)')
  parts.push(somFPoly([[458, 108], [434, 160], [482, 160], [458, 132], [434, 108], [482, 108], [458, 160]], c203.amber, 2))
  parts.push(somFLine(418, 168, 498, 168, c203.ink, 2))
  parts.push(somFTxt(458, 190, 'square indent, read diagonals', 10.5, c203.ink))
  parts.push(somFTxt(458, 210, '136° pyramid', 10.5, c203.mid))
  parts.push(somFTxt(458, 226, 'one scale, all materials', 10.5, c203.mid))
  parts.push(somFRect(88, 262, 384, 30, c203.white, c203.sep, 1.4, 6))
  parts.push(somFTxt(280, 282, 'the pair anchor: HRC ~ 20 sits near HBW ~ 225 (our register pairing)', 11.5, c203.ink, 'middle', '700'))
  return somFSvg(560, 310, 'Three hardness scales: Brinell optical chord read, Rockwell depth dial read, Vickers square-pyramid diagonal read, with the HRC-HBW pair anchor', parts)
}

/* F5 — the Charpy pendulum: m = 20 kg hammer released at h0 = 1.5 m
 * (E0 = 294.3000 J), swings through the specimen, rises to h1 = 0.4 m
 * (E1 = 78.4800 J); absorbed = 215.8200 J on the dial. */
const somFF5 = (): string => {
  const parts: string[] = []
  const px = 280, py = 54, R = 176, bdc = py + R
  parts.push(somFCirc(px, py, 7, c203.ink, c203.ink, 2))
  parts.push(somFTxt(px, 36, 'pivot', 11, c203.mid))
  parts.push(somFLine(px, py, 104, 96, c203.ink, 4))
  parts.push(somFCirc(104, 96, 20, c203.amber, c203.amber, 0))
  parts.push(somFTxt(104, 136, 'm = 20 kg', 11, c203.tealInk, 'middle', '700'))
  parts.push(somFTxt(84, 56, 'h₀ = 1.5 m', 11.5, c203.tealInk, 'middle', '700'))
  parts.push(somFTxt(84, 72, 'E₀ = 294.3000 J', 11, c203.tealInk))
  parts.push(somFLine(px, py, 394, 208, c203.sep, 3, '6 5'))
  parts.push(somFCirc(394, 208, 20, c203.panel, c203.sep, 2))
  parts.push(somFTxt(470, 196, 'h₁ = 0.4 m', 11.5, c203.mid, 'middle', '700'))
  parts.push(somFTxt(470, 212, 'E₁ = 78.4800 J', 11, c203.mid))
  parts.push(somFPoly([[px, bdc], [px - 26, bdc + 30], [px + 26, bdc + 30], [px, bdc]], c203.orange, 2.5))
  parts.push(somFRect(px - 20, bdc - 26, 40, 12, c203.red, c203.red, 0, 2))
  parts.push(somFTxt(px, bdc + 52, 'the specimen (notched, 55 mm)', 11, c203.red, 'middle'))
  parts.push(somFTxt(px, bdc + 68, 'the anvil', 10.5, c203.mid))
  parts.push(somFRect(150, 306, 260, 34, c203.panel, c203.sep, 1.4, 6))
  parts.push(somFTxt(280, 328, 'absorbed = E₀ − E₁ = 215.8200 J', 13, c203.red, 'middle', '700'))
  return somFSvg(560, 356, 'The Charpy pendulum: hammer released at 1.5 m with 294.3000 J, rises to 0.4 m with 78.4800 J, absorbed 215.8200 J', parts)
}

/* F6 — the DBTT census: absorbed energy vs temperature; the BCC steel
 * S-curve between lower shelf 10 J and upper shelf 200 J with the
 * transition band shaded; the FCC aluminum line flat (no transition). */
const somFF6 = (): string => {
  const parts: string[] = []
  const x0 = 78, y0 = 262, x1 = 500, yTop = 46
  const X = (t: number) => x0 + ((t + 60) / 120) * (x1 - x0)
  const Y = (e: number) => y0 - (e / 220) * (y0 - yTop)
  parts.push(somFLine(x0, y0, x1, y0, c203.ink, 2))
  parts.push(somFLine(x0, y0, x0, yTop - 8, c203.ink, 2))
  parts.push(somFTxt((x0 + x1) / 2, y0 + 38, 'temperature (°C)', 11.5, c203.ink))
  parts.push(somFTxt(x0 - 34, (y0 + yTop) / 2, 'E (J)', 11.5, c203.ink, 'middle'))
  for (const t of [-60, -30, 0, 30, 60]) {
    parts.push(somFLine(X(t), y0, X(t), y0 + 5, c203.ink, 1.5))
    parts.push(somFTxt(X(t), y0 + 19, String(t), 10.5, c203.mid))
  }
  for (const e of [50, 100, 150, 200]) {
    parts.push(somFLine(x0 - 5, Y(e), x0, Y(e), c203.ink, 1.5))
    parts.push(somFTxt(x0 - 12, Y(e) + 4, String(e), 10.5, c203.mid, 'end'))
  }
  parts.push(somFRect(X(-12), Y(200), X(22) - X(-12), Y(10) - Y(200), c203.panel, '', 0, 0))
  parts.push(somFTxt((X(-12) + X(0)) / 2 + 2, yTop + 16, 'the transition band', 11, c203.mid, 'middle', '700'))
  const steel: [number, number][] = [[-60, 10], [-30, 12], [-12, 30], [0, 90], [12, 170], [22, 196], [40, 200], [60, 200]]
  parts.push(somFPoly(steel.map(([t, e]) => [X(t), Y(e)] as [number, number]), c203.green, 3.2))
  parts.push(somFTxt(X(38), Y(200) - 8, 'BCC steel — upper shelf 200 J', 11.5, c203.green, 'middle', '700'))
  parts.push(somFTxt(X(-34), Y(10) - 16, 'lower shelf 10 J', 11.5, c203.red, 'middle', '700'))
  const alu: [number, number][] = [[-60, 152], [-30, 155], [0, 154], [30, 156], [60, 155]]
  parts.push(somFPoly(alu.map(([t, e]) => [X(t), Y(e)] as [number, number]), c203.orange, 3, 'none', '8 5'))
  parts.push(somFTxt(X(50), Y(155) + 22, 'FCC aluminum — no transition', 11.5, c203.orange, 'middle', '700'))
  return somFSvg(560, 316, 'The ductile-to-brittle transition census: BCC steel S-curve from lower shelf 10 J to upper shelf 200 J, FCC aluminum flat with no transition', parts)
}

/* S1 — solution figure for E1: the Brinell variant readout (P 500 kgf,
 * D 2.5, d 1.05 -> HBW 550.7336): inputs -> formula -> result ladder. */
const somFS1 = (): string => {
  const parts: string[] = []
  parts.push(somFRect(40, 60, 150, 128, c203.panel, c203.sep, 1.4, 8))
  parts.push(somFTxt(115, 84, 'the inputs', 12, c203.tealInk, 'middle', '700'))
  parts.push(somFTxt(115, 108, 'P = 500 kgf', 11.5, c203.ink, 'middle'))
  parts.push(somFTxt(115, 128, 'D = 2.5 mm ball', 11.5, c203.ink, 'middle'))
  parts.push(somFTxt(115, 148, 'd = 1.05 mm chord', 11.5, c203.ink, 'middle'))
  parts.push(somFTxt(115, 168, '(thin sheet, light load)', 10.5, c203.mid, 'middle'))
  parts.push(somFArrow(196, 124, 240, 124, c203.orange, 2.5))
  parts.push(somFRect(246, 60, 150, 128, c203.panel, c203.sep, 1.4, 8))
  parts.push(somFTxt(321, 84, 'the formula', 12, c203.tealInk, 'middle', '700'))
  parts.push(somFTxt(321, 112, 'HBW = 2P / (πD·', 11.5, c203.ink, 'middle'))
  parts.push(somFTxt(321, 130, '(D − √(D² − d²)))', 11.5, c203.ink, 'middle'))
  parts.push(somFTxt(321, 156, '√(2.5² − 1.05²)', 11, c203.mid, 'middle'))
  parts.push(somFTxt(321, 172, 'carried inside the brackets', 10.5, c203.mid, 'middle'))
  parts.push(somFArrow(402, 124, 446, 124, c203.orange, 2.5))
  parts.push(somFRect(452, 60, 84, 128, c203.white, c203.red, 2, 8))
  parts.push(somFTxt(494, 108, 'HBW', 12, c203.ink, 'middle', '700'))
  parts.push(somFTxt(494, 134, '550.7336', 14.5, c203.red, 'middle', '700'))
  parts.push(somFTxt(494, 160, '(engine truth)', 10, c203.mid, 'middle'))
  parts.push(somFTxt(280, 240, 'read the ladder: light load on thin stock -> a HARD read, 550.7336 against the register steel\u2019s 115.9420', 11.5, c203.tealInk, 'middle', '700'))
  return somFSvg(560, 268, 'The Brinell variant ladder: inputs P 500 kgf D 2.5 d 1.05 through the HBW formula to 550.7336', parts)
}

/* S2 — solution figure for E2: the Charpy variant energy ladder
 * (m 25 kg, h0 1.2, h1 0.5 -> E0 294.3000, E1 122.6250, absorbed
 * 171.6750 J) drawn as three labeled bars. */
const somFS2 = (): string => {
  const parts: string[] = []
  const x0 = 210, y0 = 60, scale = 220 / 300
  const bars: [string, number, string][] = [['E₀ (in)', 294.3, c203.teal], ['E₁ (out)', 122.625, c203.amber], ['absorbed', 171.675, c203.red]]
  bars.forEach(([lab, v, col], i) => {
    const y = y0 + i * 62
    parts.push(somFRect(x0, y, v * scale, 38, col, '', 0, 5))
    parts.push(somFTxt(x0 - 14, y + 24, lab, 12, c203.tealInk, 'end', '700'))
    parts.push(somFTxt(x0 + v * scale + 12, y + 24, `${v.toFixed(4).replace(/0$/, '')} J`, 12.5, c203.ink, 'start', '700'))
  })
  parts.push(somFTxt(200, 268 - 62 + 62 - 62, '', 10, c203.mid))
  parts.push(somFTxt(110, 244, 'the variant census: m 25 kg,', 11, c203.mid, 'middle'))
  parts.push(somFTxt(110, 260, 'h₀ 1.2 m, h₁ 0.5 m', 11, c203.mid, 'middle'))
  parts.push(somFTxt(408, 268, 'absorbed = E₀ − E₁ = 171.6750 J', 12.5, c203.red, 'middle', '700'))
  return somFSvg(560, 290, 'The Charpy variant ladder: E0 294.3000 J in, E1 122.6250 J out, absorbed 171.6750 J', parts)
}

/* F4aux — the two legs of the elastic slope: the extensometer's 0.055 mm
 * gauge read vs the crosshead's machine-scale 0.75 mm plateau read. */
const somFF4aux = (): string => {
  const parts: string[] = []
  parts.push(somFRect(24, 52, 246, 210, c203.panel, c203.sep, 1.4, 8))
  parts.push(somFTxt(147, 76, 'the extensometer leg', 12.5, c203.tealInk, 'middle', '700'))
  parts.push(somFRect(80, 96, 134, 40, c203.amber, c203.ink, 2, 3))
  parts.push(somFTxt(147, 122, '50 mm gauge', 11.5, c203.white, 'middle', '700'))
  parts.push(somFArrow(92, 150, 140, 150, c203.teal, 2.5))
  parts.push(somFTxt(147, 168, 'Δ = 0.055 mm at the', 11, c203.ink, 'middle'))
  parts.push(somFTxt(147, 184, 'proportional limit (ε 0.0011)', 11, c203.ink, 'middle'))
  parts.push(somFTxt(147, 208, 'seats the slope: E = 200 GPa', 11, c203.red, 'middle', '700'))
  parts.push(somFTxt(147, 228, 'frame compliance: EXCLUDED', 10.5, c203.mid, 'middle'))
  parts.push(somFRect(290, 52, 246, 210, c203.panel, c203.sep, 1.4, 8))
  parts.push(somFTxt(413, 76, 'the crosshead leg', 12.5, c203.tealInk, 'middle', '700'))
  parts.push(somFRect(346, 96, 134, 40, c203.orange, '', 0, 3))
  parts.push(somFTxt(413, 122, 'machine travel', 11.5, c203.white, 'middle', '700'))
  parts.push(somFArrow(358, 150, 406, 150, c203.teal, 2.5))
  parts.push(somFTxt(413, 168, 'Δ = 0.75 mm at the plateau', 11, c203.ink, 'middle'))
  parts.push(somFTxt(413, 184, '(ε 0.0150 on the 50 mm gauge)', 11, c203.ink, 'middle'))
  parts.push(somFTxt(413, 208, 'valid once the material moves', 11, c203.red, 'middle', '700'))
  parts.push(somFTxt(413, 228, 'twenty times the frame\u2019s give', 10.5, c203.mid, 'middle'))
  parts.push(somFTxt(280, 292, 'two instruments, one honest diagram', 11.5, c203.tealInk, 'middle', '700'))
  return somFSvg(560, 312, 'The extensometer leg reads 0.055 mm at the proportional limit on the 50 mm gauge; the crosshead leg reads 0.75 mm at the plateau', parts)
}

export const lessonSom203: Lesson = {
  id: 'som-testing-laboratory-utm-hardness-impact',
  number: '2.3',
  title: 'The Testing Laboratory: UTM, Hardness, Impact',
  concepts: ['universal testing machine', 'load cell', 'crosshead', 'extensometer', 'gauge length', 'Brinell hardness (HBW)', 'Rockwell scales', 'Vickers hardness', 'hardness-strength heuristic', 'Charpy impact energy', 'ductile-to-brittle transition', 'upper and lower shelves'],
  objectives: [
    'Name the universal testing machine\u2019s anatomy and read its raw record — force against crosshead displacement — as the machine\u2019s own census.',
    'Convert a machine record into the material stress-strain diagram by dividing out the specimen\u2019s A₀ and L₀, at the pinned specimen census.',
    'Explain why the extensometer, not the crosshead, seats the elastic slope, using the 0.055 mm and 0.75 mm two-instrument read.',
    'Compute Brinell hardness from the indent geometry and price σ_u with the 3.45× heuristic, stating its honest error band.',
    'Read a Charpy test as absorbed energy and place the ductile-to-brittle transition on the temperature axis, with the BCC/FCC divide named.',
  ],
  prerequisites: ['som-hooke-poisson-shear-relation'],
  sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'para', text: 'Lessons 2.1 and 2.2 read a finished diagram; this lesson asks where diagrams COME from. The answer is a room: the testing laboratory, holding three instruments that between them price everything the register tabulates. The universal testing machine draws the full stress-strain diagram; the hardness testers sample strength cheaply, almost non-destructively; the impact pendulum prices what a slow pull never sees — the material\u2019s behavior when loaded fast and notched. The GATE syllabus names exactly this trio in one line — \u201Ctesting of materials with universal testing machine; testing of hardness and impact strength\u201D — and the line is honest: these three tests, plus the extensometer that seats the elastic slope, ARE the laboratory.' },
    { kind: 'para', text: 'The chapter\u2019s witness specimen carries forward unchanged: a round tensile bar of initial diameter d₀ = 10 mm (section area A₀ = π·10²/4 = 78.5398 mm²) and gauge length L₀ = 50 mm. On the register, yield sits at 250.0000 MPa and the ultimate at 400.0000 MPa, so the machine must be able to grip and pull 250 × 78.5398 = 19,634.9541 N ≈ 19.6350 kN at yield and 31.4159 kN at the ultimate. Those two force numbers are what the LOAD CELL feels; the material\u2019s 250 and 400 are what the analyst computes. The gap between what the machine records and what the material exhibits is this lesson\u2019s first subject.' },
    { kind: 'heading', text: 'The universal testing machine: anatomy of the workhorse' },
    { kind: 'para', text: 'A UTM is a frame, two grips, a drive, and two instruments. The frame — two columns, a base with the actuator and a top crossbeam — carries the reaction: every newton the actuator applies to the specimen ends up as tension in the columns, and laboratory machines are rated by what the frame survives for years, not once. The grips clamp the specimen ends outside the gauge length; a slip there reads as noise. The load cell, mounted in the load train, converts force into a calibrated electrical signal — it is the machine\u2019s honest nerve. The crosshead moves, at a programmed rate, to apply the pull. And the extensometer — a small clip-on instrument with two arms that knife-edge onto the specimen INSIDE the gauge length — measures the specimen\u2019s own stretch, not the machine\u2019s total motion. Two instruments, two different stories, and the difference between them is the next heading\u2019s whole argument.' },
    { kind: 'figure', caption: 'The UTM anatomy: two-column frame and top crossbeam, load cell in the load train, grips outside the gauge, the specimen (d₀ = 10 mm, L₀ = 50 mm) with the extensometer clipped on, and the moving crosshead above the base actuator.', svg: somFF1() },
    { kind: 'para', text: 'Run the protocol with the pinned specimen and the machine\u2019s raw record is a table of two columns: force F in kilonewtons against crosshead displacement Δ in millimeters. At yield the cell reads 19.6350 kN; the record climbs through the plateau, peaks at 31.4159 kN at the ultimate, and falls to about 25.1327 kN as the necked specimen approaches fracture at a crosshead travel of 12.5 mm. Nothing on that record is a stress or a strain yet. The machine has measured what IT saw; the material\u2019s diagram must be derived.' },
    { kind: 'derivation', title: 'From the machine record to the material diagram', statement: 'The conversion is two divisions — the specimen\u2019s geometry divided out of every point of the raw record.', steps: [
      { label: 'Divide out the area', formula: '\\sigma = F/A_0 = 19.6350\\,\\text{kN} / 78.5398\\,\\text{mm}^2 = 250.0000\\,\\text{MPa}', explanation: 'Every recorded force becomes the engineering stress. Note the honesty: A₀ is the ORIGINAL area, so this is ENGINEERING stress — the true-stress bridge of lesson 2.1 is the analyst\u2019s second pass, valid only to necking.' },
      { label: 'Divide out the length', formula: '\\varepsilon = \\Delta/L_0', explanation: 'Every recorded displacement becomes engineering strain against the 50 mm gauge — PROVIDED Δ is the specimen\u2019s own gauge stretch, which is exactly the extensometer\u2019s job.' },
      { label: 'Convert the census points', formula: '31.4159\\,\\text{kN} \\rightarrow 400.0000\\,\\text{MPa},\\quad \\Delta = 9.0\\,\\text{mm} \\rightarrow \\varepsilon = 0.1800', explanation: 'The ultimate force and its displacement convert to the register\u2019s σ_u 400.0000 MPa at ε_u 0.18 — the machine\u2019s peak IS the material\u2019s ultimate, once the geometry is divided out.' },
      { label: 'The fracture read', formula: 'F_f = 320 \\times 78.5398 = 25{,}132.7\\,\\text{N} = 25.1327\\,\\text{kN}', explanation: 'The register\u2019s fracture point (0.25, 320) back-converts to the force the cell actually feels at the end — 25.1327 kN, below the ultimate because the neck has shed load-carrying area.' },
    ], result: 'Two divisions — ÷A₀ = 78.5398 mm², ÷L₀ = 50 mm — turn the machine\u2019s F-Δ record into the register\u2019s σ-ε diagram; the analyst, not the machine, draws the material.' },
    { kind: 'figure', caption: 'The same event seen by two recorders: the machine\u2019s F-Δ curve (kN against mm, peaks 19.6350 and 31.4159 kN) converts to the material\u2019s σ-ε curve (250.0000 and 400.0000 MPa) by ÷A₀ = 78.5398 mm² and ÷L₀ = 50 mm.', svg: somFF2() },
    { kind: 'callout', tone: 'insight', title: 'The machine records; the analyst converts', text: 'No load cell has ever output a stress. The machine\u2019s record is force and motion; the material\u2019s diagram is stress and strain; the bridge between them is the specimen\u2019s original geometry. When a lab report quotes σ-ε data, it is telling you the machine\u2019s record PLUS a faithful A₀ and L₀ — which is why a wrongly-measured diameter corrupts every stress point proportionally.' },
    { kind: 'heading', text: 'The extensometer leg: seating the elastic slope' },
    { kind: 'para', text: 'Why does the extensometer exist when the crosshead already reports displacement? Because the crosshead\u2019s number is the whole load train\u2019s motion: specimen stretch PLUS frame deflection PLUS grip seating PLUS the elastic give of everything between the cell and the specimen. On the register\u2019s elastic leg the specimen\u2019s own stretch is tiny — at the proportional limit (0.0011 strain) the 50 mm gauge has elongated just 0.0011 × 50 = 0.055 mm. A load-train compliance of even a few tenths of a millimeter swamps that read: an elastic slope computed from crosshead motion is not soft, it is WRONG, and it is wrong low — the frame\u2019s give masquerades as extra strain.' },
    { kind: 'para', text: 'The extensometer solves it by measuring only the gauge: its two arms knife-edge onto the specimen inside L₀, so frame compliance never enters the number. That is how the register\u2019s elastic slope E = 200 GPa is seated: divide the extensometer\u2019s stress-strain points in the elastic zone and the slope comes out 200000 MPa, not some compliance-diluted underestimate. But the extensometer has its own limit: its arms must come off before fracture (they are a safety hazard at failure and they travel only a few millimeters), which is why the PLATEAU and everything beyond is measured machine-scale — the plateau\u2019s 0.75 mm displacement on a 50 mm gauge (strain 0.0150) is well within crosshead honesty, because by then the material\u2019s own motion is twenty times the frame\u2019s.' },
    { kind: 'figure', caption: 'Two instruments, one honest diagram: the extensometer leg seats the elastic slope (0.055 mm at the proportional limit on the 50 mm gauge), the crosshead scale carries the plateau (0.75 mm) and everything beyond.', svg: somFF4aux() },
    { kind: 'callout', tone: 'warn', title: 'The compliance slip', text: 'An E measured from crosshead displacement is always LOW — the frame\u2019s elastic give rides inside the number as fake strain. Steel that reports E = 190 GPa from a crosshead slope is not a strange steel; it is a normal steel measured through a soft load train. The 200 GPa register value is a specimen number, and only an extensometer (or a compliance-corrected machine) can deliver it.' },
    { kind: 'heading', text: 'Hardness: strength sampled by an indent' },
    { kind: 'para', text: 'A full tensile test destroys its specimen and takes an hour; hardness testing answers a narrower question — how resistant is this surface to plastic indentation — in seconds, on a part that then goes back into service. The three canonical scales answer it three ways. Brinell presses a ball and MEASURES the printed chord optically; Rockwell presses a ball or cone and reads DEPTH on a dial, no optics at all; Vickers presses a square pyramid and reads the print\u2019s diagonals. All three price the same physical thing — the pressure to keep plastically displacing metal — which is why their numbers convert to each other approximately and to σ_u quite well.' },
    { kind: 'derivation', title: 'The Brinell read, computed', statement: 'Press a D = 10 mm ball at P = 3000 kgf into the register steel; the optical chord comes back d = 4.00 mm. The hardness follows from the indent\u2019s curved geometry.', steps: [
      { label: 'The geometry', formula: '\\text{HBW} = \\frac{2P}{\\pi D \\left(D - \\sqrt{D^2 - d^2}\\right)}', explanation: 'The denominator is π times the ball diameter times the indent\u2019s depth-related term — it reconstructs the CURVED cap area the ball pressed, from the one dimension the optical read delivers: the chord d.' },
      { label: 'Seat the numbers', formula: 'D^2 - d^2 = 100 - 16 = 84,\\quad \\sqrt{84} = 9.165151', explanation: 'The square-root term is the only delicate arithmetic in the formula; carry it at full precision and round once at the end.' },
      { label: 'The pinned read', formula: '\\text{HBW} = \\frac{6000}{\\pi \\times 10 \\times 0.834849} = 228.7671', explanation: 'Engine truth at the pinned rounding: one optical read, one formula, one number — 228.7671 for the register steel\u2019s surface.' },
      { label: 'The depth check', formula: 't = 5 - \\sqrt{25 - 4} = 0.4174\\,\\text{mm}', explanation: 'The indent\u2019s depth under the 10 mm ball: four tenths of a millimeter — deep enough to sample the bulk, shallow enough to leave the part serviceable.' },
    ], result: 'Brinell prices the register steel at HBW = 228.7671 from one optical chord — the surface\u2019s resistance to plastic indentation, measured in seconds.' },
    { kind: 'figure', caption: 'The Brinell geometry: the 10 mm ball at 3000 kgf prints a 4.00 mm chord, depth t = 5 − √21 = 0.4174 mm; the curved cap is the contact area the formula reconstructs — HBW = 228.7671.', svg: somFF3() },
    { kind: 'para', text: 'Hardness converts to tensile strength through a heuristic every design office keeps in its drawer: for steels, σ_u ≈ 3.45 × HBW (σ_u in MPa, HBW dimensionless). The census rows price it both ways: a steel that reads HBW 200 predicts σ_u = 3.45 × 200 = 690.0 MPa; the register steel with σ_u 400.0000 MPa predicts HBW = 400/3.45 = 115.9420. The heuristic is OURS to quote as a working rule with an honest error band of a few percent — the exercises will price one miss at 2.9688% — and it is the reason a hardness report can stand in for a tensile test when the question is merely \u201Cdid the heat treatment take?\u201D' },
    { kind: 'figure', caption: 'The three scales census: Brinell\u2019s optical chord, Rockwell\u2019s depth dial (HRB on the 1/16-inch ball at 100 kgf major, HRC on the diamond cone at 150 kgf major), Vickers\u2019 square pyramid — with the pair anchor HRC ~ 20 near HBW ~ 225.', svg: somFF4() },
    { kind: 'para', text: 'Rockwell deserves one honest sentence: it is the fastest scale because it reads DEPTH — the machine seats a minor preload (10 kgf), then applies the major load (100 kgf on the 1/16-inch ball for HRB, 150 kgf on the diamond cone for HRC), and the dial reads the depth difference directly. No optics, no formula, done in seconds — but depth is a less forgiving witness than a chord, which is why Rockwell pairs live in tables against Brinell rather than replacing it: our register\u2019s anchor pairs HRC ~ 20 with HBW ~ 225. Vickers, the 136° diamond pyramid, keeps ONE scale from the softest aluminum to the hardest carbide — the diagonal read converts identically everywhere, which is why research laboratories live on Vickers while production floors live on Rockwell.' },
    { kind: 'table', caption: 'The hardness census — the three instruments on our register steel and neighbors, with the heuristic\u2019s two-way reads.', head: ['instrument', 'indenter + load', 'the read', 'register steel gives', 'the note'], rows: [
      ['Brinell (HBW)', '10 mm ball, 3000 kgf', 'optical chord d', 'd = 4.00 → HBW 228.7671', 'slow, samples bulk, thick sections'],
      ['Rockwell (HRB)', '1/16" ball, 100 kgf major', 'depth on the dial', 'scale pairs near HBW ~ 225 at HRC ~ 20 boundary', 'fastest; no optics'],
      ['Rockwell (HRC)', 'diamond cone, 150 kgf major', 'depth on the dial', 'hard steels live here', 'the heat-treat floor\u2019s dial'],
      ['Vickers (HV)', '136° pyramid', 'diagonals of the square print', 'one scale, all materials', 'the lab standard'],
      ['heuristic', '3.45 × HBW', '—', 'HBW 200 → σ_u 690.0 MPa; σ_u 400 → HBW 115.9420', 'ours, ± a few percent'],
    ] },
    { kind: 'terms', items: [
      { term: 'Universal testing machine (UTM)', def: 'The frame + grips + actuator + load cell machine that pulls (or compresses) a specimen at a programmed rate and records force against motion.' },
      { term: 'Load cell', def: 'The calibrated force sensor in the load train; the machine\u2019s honest nerve, reading kilonewtons directly.' },
      { term: 'Crosshead', def: 'The moving beam driven by the actuator; its displacement is the MACHINE record Δ — load-train compliance included.' },
      { term: 'Extensometer', def: 'The clip-on instrument whose arms knife-edge onto the gauge length; it reads the specimen\u2019s own stretch, seating the elastic slope honestly.' },
      { term: 'Gauge length (L₀)', def: 'The specimen length the analysis divides by — 50 mm on our witness bar; strain is Δ/L₀.' },
      { term: 'Brinell hardness (HBW)', def: 'Ball-indent hardness from the optical chord: HBW = 2P/(πD(D − √(D² − d²))); the register steel reads 228.7671.' },
      { term: 'Rockwell scales (HRB/HRC)', def: 'Depth-based hardness: minor preload seats, major load (100 kgf ball / 150 kgf cone) prints, the dial reads depth — no optics.' },
      { term: 'Vickers hardness (HV)', def: '136° square-pyramid indent read by its diagonals; one scale from aluminum to carbide.' },
      { term: 'Hardness-strength heuristic', def: 'σ_u (MPa) ≈ 3.45 × HBW for steels — ours, quoted with a few-percent error band; HBW 200 → 690.0 MPa.' },
      { term: 'Charpy absorbed energy', def: 'The pendulum\u2019s height loss breaking a notched specimen: E₀ − E₁; the register read is 215.8200 J.' },
      { term: 'Ductile-to-brittle transition temperature (DBTT)', def: 'The temperature band where a BCC steel\u2019s impact energy falls from the upper shelf toward the lower shelf; FCC metals do not transition.' },
      { term: 'Upper and lower shelves', def: 'The flat plateaus of the impact curve — 200 J (ductile, dimpled tearing) and 10 J (brittle, cleaved facets) on our census.' },
    ] },
    { kind: 'heading', text: 'Impact: the Charpy pendulum and the price of speed' },
    { kind: 'para', text: 'A tensile test loads over minutes. Ships\u2019 plates, crane drops and vehicle crashes load over milliseconds — and steel does not behave identically at both rates, especially with a notch to concentrate the stress. The Charpy test prices exactly that: a heavy pendulum (our census: m = 20 kg) is raised to a height h₀ = 1.5 m, storing mgh₀ = 20 × 9.81 × 1.5 = 294.3000 J of potential energy; it swings down, strikes and breaks a NOTCHED specimen at the bottom of its arc, and whatever energy the fracture absorbed is missing from the follow-through — the pendulum rises only to h₁ = 0.4 m, carrying mgh₁ = 20 × 9.81 × 0.4 = 78.4800 J. The difference is the specimen\u2019s story: absorbed = 294.3000 − 78.4800 = 215.8200 J.' },
    { kind: 'derivation', title: 'The energy ladder, from two heights to one number', statement: 'The pendulum is an energy ledger: read two heights, subtract, and the fracture\u2019s appetite falls out.', steps: [
      { label: 'The release bank', formula: 'E_0 = m g h_0 = 20 \\times 9.81 \\times 1.5 = 294.3000\\,\\text{J}', explanation: 'All the energy the test will ever spend is banked at release — the pendulum\u2019s raised position is the account.' },
      { label: 'The follow-through read', formula: 'E_1 = m g h_1 = 20 \\times 9.81 \\times 0.4 = 78.4800\\,\\text{J}', explanation: 'The height the arm reaches AFTER breaking the specimen prices what the fracture left unspent.' },
      { label: 'The absorption', formula: '\\text{absorbed} = E_0 - E_1 = 294.3000 - 78.4800 = 215.8200\\,\\text{J}', explanation: 'Crack initiation at the notch plus crack propagation plus the specimen\u2019s throw — the whole fracture economy in one number.' },
      { label: 'The honest caveat', formula: 'E_1 \\text{ counts windage and vibration too}', explanation: 'A zero-absorption test would still lose a few joules to friction and air; instrumented machines correct for it. The 215.8200 J read is a WORKING number, and its register role is comparative: ductile above, brittle below.' },
    ], result: 'E₀ 294.3000 J in, E₁ 78.4800 J out: the notched specimen absorbed 215.8200 J — ductile on the register\u2019s warm side.' },
    { kind: 'figure', caption: 'The Charpy pendulum: 20 kg released at h₀ = 1.5 m banks 294.3000 J; the swing survives to h₁ = 0.4 m (78.4800 J); the dial reads absorbed = 215.8200 J.', svg: somFF5() },
    { kind: 'para', text: 'One absorbed-energy number is a point; the test\u2019s real lesson is a CURVE. Run Charpy at a ladder of temperatures and BCC steels trace an S: a low plateau (the LOWER SHELF, 10 J on our census — the specimen snaps with bright, flat, cleaved facets and barely bends), a steep transition band, and a high plateau (the UPPER SHELF, 200 J — the specimen tears dimpled around the notch after gross bending). The band\u2019s midpoint region is the ductile-to-brittle transition temperature, and it is a design boundary the way yield is a stress boundary: a structure living below its material\u2019s transition carries a notch with a knife at its throat.' },
    { kind: 'figure', caption: 'The DBTT census: BCC steel\u2019s S-curve from lower shelf 10 J through the shaded transition band to upper shelf 200 J; FCC aluminum\u2019s line stays flat at ~155 J — no transition exists to design against.', svg: somFF6() },
    { kind: 'para', text: 'The crystal structure decides whether the cliff exists at all. BCC iron and its steels have a transition: their yield behavior is temperature-sensitive (thermal activation helps dislocations move, and cold takes the help away), so cold steel loses ductility first at notches. FCC metals — aluminum, copper, nickel — keep slipping at any temperature: the aluminum line on the census is FLAT, every point ductile, no shelf and no cliff. This is why winter-grade structural steel carries specified impact requirements AT SERVICE TEMPERATURE, and why aluminum never has to: the FCC lattice simply does not own a transition band.' },
    { kind: 'callout', tone: 'theorem', title: 'Three tests, three questions, one laboratory', text: 'The tensile test prices the full diagram (all of it, destructively, on one specimen); hardness samples strength locally, fast, near-non-destructively (many readings, no geometry); impact prices rate and notch sensitivity (the one axis a slow pull cannot see). No single test covers the trio — that is why the laboratory keeps all three, and why exam syllabi name them in one line.' },
    { kind: 'formula', name: 'The machine-to-material conversion', latex: '\\sigma = F/A_0,\\quad \\varepsilon = \\Delta/L_0', note: '÷A₀ = 78.5398 mm², ÷L₀ = 50 mm on the witness specimen; the analyst draws the diagram.' },
    { kind: 'formula', name: 'Brinell hardness', latex: '\\text{HBW} = \\frac{2P}{\\pi D\\left(D - \\sqrt{D^2 - d^2}\\right)}', note: 'The register read: P 3000, D 10, d 4.00 → 228.7671.' },
    { kind: 'formula', name: 'The hardness-strength heuristic', latex: '\\sigma_u \\approx 3.45 \\times \\text{HBW}', note: 'Steels, MPa vs dimensionless HBW; HBW 200 → 690.0; σ_u 400 → HBW 115.9420; ± a few percent.' },
    { kind: 'formula', name: 'Charpy absorbed energy', latex: 'K_{\\text{abs}} = m g (h_0 - h_1)', note: 'The register read: 20 × 9.81 × (1.5 − 0.4) = 215.8200 J.' },
    { kind: 'example', title: 'The specimen census, read on the machine scale', steps: [
      'Split: the register\u2019s three census points back-converted to what the load cell and crosshead actually felt.',
      'Take the geometry: A₀ = 78.5398 mm², L₀ = 50 mm.',
      'Compute the yield force: F_y = 250.0000 × 78.5398 = 19634.9541 N = 19.6350 kN.',
      'Compute the ultimate force: F_u = 400.0000 × 78.5398 = 31415.9265 N = 31.4159 kN, at Δ = 0.18 × 50 = 9.0 mm.',
      'Check the fracture force: F_f = 320 × 78.5398 = 25132.736 N = 25.1327 kN — below the ultimate, because the neck has shed area.',
      'Hence, the machine\u2019s record peaks at 31.4159 kN and dies at 25.1327 kN; every MPa in the register is a force the cell can feel.'],
      answer: 'F_y = 19.6350 kN; F_u = 31.4159 kN at Δ 9.0 mm; F_f = 25.1327 kN.' },
    { kind: 'example', title: 'Two instruments, one elastic slope', steps: [
      'Split: seat E = 200 GPa on the witness steel and show why only one instrument can do it.',
      'Take the elastic read: at the proportional limit (0.0011), the 50 mm gauge has stretched Δ = 0.0011 × 50 = 0.055 mm — the extensometer\u2019s leg.',
      'Compute the crosshead\u2019s problem: a load train with even 0.3 mm of compliance reports Δ_read = 0.055 + 0.300 = 0.355 mm at the same load.',
      'Now, the corrupted slope: E = σ/ε_read = 220/(0.355/50) = 31000 MPa — a THIRD of the true 200000, and the report looks perfectly plausible.',
      'Check the far end: at the plateau Δ = 0.75 mm, the same 0.3 mm compliance is 40% of the read — still distorting; past Δ = 15 mm of machine travel it is under 2%: the crosshead becomes honest late.',
      'Hence, the extensometer owns the elastic zone; the crosshead owns the plateau and beyond; the honest diagram is stitched from both.'],
      answer: 'Extensometer: 0.055 mm seats E = 200000 MPa; a 0.3 mm compliance would price E ≈ 31000 MPa — the instrument choice is the result.' },
    { kind: 'example', title: 'Reading σ_u off a hardness report', steps: [
      'Split: the heuristic runs both directions — strength predicts hardness and hardness predicts strength.',
      'Take the forward read: HBW 200 → σ_u = 3.45 × 200 = 690.0 MPa.',
      'Compute the inverse read: the register steel, σ_u = 400.0000 MPa → HBW = 400/3.45 = 115.9420.',
      'Now, the sanity seat: a part that should read HBW ~ 116 measuring HBW ~ 228 has DOUBLE the surface hardness — either the heat treatment overcooked it or the tensile coupon came from a different batch; the discrepancy is the audit\u2019s product.',
      'Check the band: the 3.45 multiplier is a working rule for steels with a few-percent scatter (the next exercise prices one miss at 2.9688%) — quote heuristic results as ≈, never as spec.',
      'Hence, one Brinell read in ten seconds prices the tensile strength within a few percent — the cheapest strength audit in the laboratory.'],
      answer: 'HBW 200 → σ_u ≈ 690.0 MPa; σ_u 400.0000 → HBW ≈ 115.9420; discrepancies audit the heat treatment.' },
    { kind: 'example', title: 'The heuristic miss, priced honestly', steps: [
      'Split: a steel reads HBW 180; its measured σ_u is 640 MPa. How honest is the heuristic?',
      'Take the prediction: σ_u_pred = 3.45 × 180 = 621.0000 MPa.',
      'Compute the miss: (640 − 621.0)/640 × 100 = 2.9688% — the heuristic UNDERpredicts here.',
      'Now, the read: under three percent on a one-line conversion is excellent for design work, but the sign matters — hard-alloyed steels often run ABOVE the heuristic line.',
      'Check the discipline: quote 621.0 MPa as an estimate, verify with a tensile coupon when the number becomes a spec, and record BOTH readings — the pair is the heuristic\u2019s calibration.',
      'Hence, the heuristic earns its drawer space: fast, honest to ~3%, and self-auditing the moment a coupon exists.'],
      answer: 'Predicted 621.0000 MPa, measured 640: miss 2.9688% — quote the heuristic as ≈ and audit against coupons.' },
    { kind: 'quiz', title: 'Check the laboratory', items: [
      { q: 'What does the universal testing machine\u2019s own record consist of?',
        options: ['stress against strain, computed on-line', 'force against crosshead displacement', 'true stress against true strain', 'hardness against depth', 'nothing raw — the analyst records the diagram directly'],
        answer: 1,
        explain: 'The machine records F (load cell) against Δ (crosshead motion); σ and ε exist only after the analyst divides out A₀ and L₀. The machine has no stress sensor — that conversion is the whole first half of this lesson.' },
      { q: 'Why must the elastic slope E be seated with the extensometer rather than the crosshead?',
        options: ['the extensometer samples faster', 'the crosshead\u2019s displacement includes load-train compliance, which inflates the strain and dilutes the slope', 'the extensometer measures force more accurately than the load cell', 'the gauge length shortens during the test', 'either works — both return exactly 200 GPa'],
        answer: 1,
        explain: 'The elastic stretch is 0.055 mm on the 50 mm gauge; a few tenths of a millimeter of frame give rides invisibly inside any crosshead read. The extensometer clips onto the gauge itself, excluding the machine\u2019s compliance — that is the 0.055 mm leg\u2019s whole job.' },
      { q: 'The pinned Brinell read — P = 3000 kgf, D = 10 mm ball, optical chord d = 4.00 mm — gives HBW =',
        options: ['428.7671', '228.7671', '345.0000', '115.9420', '225.0000'],
        answer: 1,
        explain: 'HBW = 2P/(πD(D − √(D² − d²))) = 6000/(π × 10 × (10 − √84)) = 228.7671. Option D is the INVERSE heuristic read (400/3.45), option E the HRC-HBW pair anchor, option A a square-root slip.' },
      { q: 'The Charpy census (m = 20 kg, h₀ = 1.5 m, h₁ = 0.4 m): the specimen\u2019s absorbed energy is',
        options: ['294.3000 J', '78.4800 J', '372.7800 J', '215.8200 J', '196.2000 J'],
        answer: 3,
        explain: 'Absorbed = E₀ − E₁ = mgh₀ − mgh₁ = 294.3000 − 78.4800 = 215.8200 J. Option A is the release bank alone, option B the follow-through, option C the (nonsense) sum, option E forgets the 9.81.' },
      { q: 'Which metal carries NO ductile-to-brittle transition on the impact-energy census?',
        options: ['low-carbon structural steel (BCC)', 'molybdenum (BCC)', 'tungsten (BCC)', 'magnesium (HCP)', 'aluminum (FCC)'],
        answer: 4,
        explain: 'FCC metals slip at any temperature — aluminum\u2019s Charpy line is flat, no shelf and no cliff. The BCC metals trace the full S-curve between shelves; HCP magnesium shows temperature sensitivity too. The lattice decides: FCC never transitions.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'At first yield the load cell reads F = 19.6350 kN on the witness specimen (A₀ = 78.5398 mm²). Convert to MPa and name the register line it lands on.',
          solution: ['Split: the machine-to-material bridge, one division.',
            'Take σ = F/A₀ = 19634.9541 N / 78.5398 mm².',
            'Compute σ = 250.0000 MPa.',
            'Check against the register: that is the YIELD line — the plateau\u2019s level.',
            'Hence, the cell\u2019s 19.6350 kN is the material\u2019s 250.0000 MPa wearing the specimen\u2019s geometry.'],
          answer: 'σ = 250.0000 MPa — the register\u2019s yield plateau.' },
        { q: 'The plateau ends when the crosshead has traveled Δ = 0.75 mm on the 50 mm gauge. Compute the plateau\u2019s end strain and compare with the register.',
          solution: ['Split: the displacement-to-strain division.',
            'Take ε = Δ/L₀ = 0.75/50.',
            'Compute ε = 0.0150.',
            'Check the register: the plateau runs ε 0.00125 → 0.015 — the read lands on the plateau\u2019s end.',
            'Hence, machine-scale honesty here: 0.75 mm dwarfs any load-train give.'],
          answer: 'ε = 0.0150 — the register plateau\u2019s end.' },
        { q: 'A 20 kg Charpy hammer releases at h₀ = 1.5 m and follow-throughs at h₁ = 0.4 m. Compute E₀, E₁ and the absorbed energy.',
          solution: ['Split: the energy ladder, two heights in, one number out.',
            'Take E₀ = mgh₀ = 20 × 9.81 × 1.5 = 294.3000 J.',
            'Compute E₁ = mgh₁ = 20 × 9.81 × 0.4 = 78.4800 J.',
            'Now, the absorption: 294.3000 − 78.4800 = 215.8200 J.',
            'Check the register: a warm-side ductile read — the specimen bent and tore before it broke.',
            'Hence, absorbed = 215.8200 J, the pendulum\u2019s whole story in one subtraction.'],
          answer: 'E₀ = 294.3000 J; E₁ = 78.4800 J; absorbed = 215.8200 J.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Thin sheet: the Brinell variant — P = 500 kgf on a D = 2.5 mm ball, optical chord d = 1.05 mm. Compute HBW.',
          solution: ['Split: the same formula, light-load geometry.',
            'Take D² − d² = 6.25 − 1.1025 = 5.1475, √5.1475 = 2.268810.',
            'Compute the denominator: π × 2.5 × (2.5 − 2.268810) = π × 2.5 × 0.231190.',
            'Now, HBW = 2 × 500 / 1.815697 = 550.7336.',
            'Check the scale: a much harder READ than the register steel\u2019s 228.7671 — thin stock, light ball, small chord.',
            'Hence, HBW = 550.7336 (engine truth at the pinned rounding).'],
          answer: 'HBW = 550.7336.',
          figures: [{ caption: 'The Brinell variant ladder: inputs P 500 kgf, D 2.5, d 1.05 through the formula to HBW 550.7336 (engine truth).', svg: somFS1() }] },
        { q: 'The Charpy variant: m = 25 kg, h₀ = 1.2 m, h₁ = 0.5 m. Compute E₀, E₁ and the absorbed energy.',
          solution: ['Split: the ladder on the variant census.',
            'Take E₀ = 25 × 9.81 × 1.2 = 294.3000 J.',
            'Compute E₁ = 25 × 9.81 × 0.5 = 122.6250 J.',
            'Now, the absorption: 294.3000 − 122.6250 = 171.6750 J.',
            'Check the comparison: less than the register\u2019s 215.8200 J — the variant specimen ate less of the swing.',
            'Hence, absorbed = 171.6750 J.'],
          answer: 'E₀ = 294.3000 J; E₁ = 122.6250 J; absorbed = 171.6750 J.',
          figures: [{ caption: 'The Charpy variant ladder: E₀ 294.3000 J in, E₁ 122.6250 J out, absorbed 171.6750 J.', svg: somFS2() }] },
        { q: 'A hardness report reads HBW 200. Estimate σ_u with the heuristic and state the rule\u2019s standing.',
          solution: ['Split: the heuristic\u2019s forward read.',
            'Take σ_u ≈ 3.45 × HBW.',
            'Compute σ_u ≈ 3.45 × 200 = 690.0 MPa.',
            'Now, the standing: a working rule for steels, ± a few percent — quote as an estimate, spec it only with a coupon.',
            'Check the plausibility: 690 MPa is a medium-carbon quenched-and-tempered steel\u2019s territory, consistent with HBW 200.',
            'Hence, σ_u ≈ 690.0 MPa, honest to the heuristic\u2019s band.'],
          answer: 'σ_u ≈ 690.0 MPa (heuristic, ± a few percent).' },
      ] },
      { level: 'L3', questions: [
        { q: 'The register steel carries σ_u = 400.0000 MPa. Predict its Brinell number with the heuristic.',
          solution: ['Split: the inverse heuristic read.',
            'Take HBW ≈ σ_u/3.45.',
            'Compute HBW = 400/3.45 = 115.9420.',
            'Check the pair: this sits below the HRC ~ 20 / HBW ~ 225 anchor — a low-hardness structural steel, as the register\u2019s 400 MPa suggests.',
            'Hence, the register steel should read HBW ≈ 115.9420 on a Brinell report.'],
          answer: 'HBW ≈ 115.9420.' },
        { q: 'The machine\u2019s record peaks at F = 31.4159 kN when the crosshead has traveled Δ = 9.0 mm. Convert BOTH to material units and verify against the register.',
          solution: ['Split: the two divisions, then the cross-check.',
            'Take σ_u = 31415.9265 N / 78.5398 mm² = 400.0000 MPa.',
            'Compute ε_u = 9.0/50 = 0.1800.',
            'Now, the cross-check: the register places σ_u = 400.0000 at ε_u = 0.18 — the machine\u2019s peak IS the register\u2019s ultimate, exactly seated.',
            'Check the meaning: the conversion recovered both coordinates of the curve\u2019s summit from raw machine units.',
            'Hence, 400.0000 MPa at ε 0.1800 — the record and the register agree.'],
          answer: 'σ_u = 400.0000 MPa at ε_u = 0.1800 — the register\u2019s summit, seated.' },
      ] },
      { level: 'L4', questions: [
        { q: 'A steel reads HBW 180 while its tensile coupon measures σ_u = 640 MPa. Price the heuristic\u2019s miss.',
          solution: ['Split: predict, measure, subtract.',
            'Take the prediction: σ_u_pred = 3.45 × 180 = 621.0000 MPa.',
            'Compute the miss: (640 − 621.0)/640 × 100 = 2.9688%.',
            'Now, the sign: the heuristic UNDERpredicted — alloyed steels often run above the 3.45 line.',
            'Check the discipline: under 3% is fine for estimates; the coupon is the spec, the heuristic is the audit.',
            'Hence, miss = 2.9688%, under-prediction, recorded as the pair (621.0000, 640).'],
          answer: 'Predicted 621.0000 vs measured 640: miss 2.9688% (heuristic low).' },
        { q: 'The register\u2019s fracture point is (ε 0.25, σ 320 MPa). Back-convert the force the load cell feels at fracture, and explain why it sits below the ultimate\u2019s 31.4159 kN.',
          solution: ['Split: one multiplication, one physical reason.',
            'Take F_f = σ_f × A₀ = 320 × 78.5398 = 25132.736 N.',
            'Compute F_f = 25.1327 kN.',
            'Now, the reason: ENGINEERING stress divides by the ORIGINAL area A₀; past the ultimate the neck concentrates the deformation while the load falls — the cell reads the falling force, not the neck\u2019s local stress.',
            'Check with 2.1: the TRUE stress at the neck keeps rising to fracture; the engineering record falls. Both are honest about different questions.',
            'Hence, F_f = 25.1327 kN — the record\u2019s last number, 6.2832 kN below the peak.'],
          answer: 'F_f = 25.1327 kN — below the 31.4159 kN peak because the neck sheds load while true stress rises.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Explain, with the 0.055 mm number, why a crosshead-scale instrument cannot seat the elastic slope — and what specifically goes wrong with E when someone tries.',
          solution: ['Split: the magnitude argument, then the corrupted slope.',
            'Take the elastic read: at the proportional limit, Δ = 0.0011 × 50 = 0.055 mm — a twentieth of a millimeter on the gauge.',
            'Now, the machine\u2019s reality: the load train (frame columns, grip seats, load-cell flexures) carries its own elastic give, routinely tenths of a millimeter at these loads.',
            'Compute the corruption: with 0.3 mm compliance inside the read, ε_read = (0.055 + 0.300)/50 = 0.0071 instead of 0.0011 — six times too big.',
            'Take the consequence: E = σ/ε_read prices 220/0.0071 ≈ 31000 MPa — a THIRD of 200000, and the error points one way only (low), which is the tell.',
            'Hence, the extensometer exists precisely because 0.055 mm is smaller than a machine\u2019s honesty; gauge-clipped arms exclude the frame, and E comes out 200000.'],
          answer: 'The elastic Δ is 0.055 mm — below machine-scale honesty; compliance inflates ε and prices E at ~1/3 of 200000 MPa. Only the gauge-clipped extensometer seats the slope.' },
        { q: 'The DBTT essay: why did riveted and welded ships crack in winter waters, and what did the Charpy curve contribute to the fix?',
          solution: ['Split: the material fact, the service condition, the design response.',
            'Take the material fact: ship-plate steels are BCC — they trace the Charpy S-curve, from 200 J ductile to 10 J brittle across a transition band.',
            'Now, the service condition: North Atlantic winters put hull plates BELOW their transition temperature, where a already-notched detail (a square hatch corner, a weld defect) could initiate a cleavage crack that ran meters in seconds.',
            'Check the history: the World War II Liberty-ship fractures — hulls snapping at the deck in cold seas — were the twentieth century\u2019s most expensive materials lesson; the metallurgical investigation pinned notch-brittleness at low temperature.',
            'Take the Charpy\u2019s contribution: the test prices the transition — so the fix specified impact energy AT SERVICE TEMPERATURE (steels selected whose shelf sits below the coldest sea), plus crack-arresting details (rounded corners, tear straps).',
            'Hence, the DBTT curve turned a mystery into a specification: run Charpy at temperature, choose steel by shelf, design the notch out.'],
          answer: 'BCC hull steel below its transition temperature lost its shelf energy (200 → 10 J), so notches became running cracks in cold seas; Charpy curves at service temperature turned the fix into a specification.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The complementarity essay: the tensile test, the hardness test and the impact test each answer a question the other two cannot. State the three questions, the cost of each answer, and why the laboratory keeps all three.',
          solution: ['Split: three questions, three costs, one bench.',
            'Take the tensile test: it prices the FULL diagram — E, yield, hardening, ultimate, ductility, fracture — the only test that sees the whole σ-ε story; cost: destructive, one specimen, geometry-dependent machining, minutes of machine time.',
            'Now, the hardness test: it samples strength locally, in seconds, near-non-destructively — the part survives; cost: a surface property, one heuristic conversion to σ_u, blind to everything but indentation resistance.',
            'Take the impact test: it prices rate and notch sensitivity — the energy a CRACKED, FAST-loaded specimen absorbs, the one axis a slow pull never sees; cost: destructive, comparative (a working number, not a material constant), and temperature-dependent for BCC.',
            'Check the coverage: hardness audits a heat treatment on the finished part; impact audits winter service; tensile audits the design stress. No pair covers the trio.',
            'So, the honest close: the laboratory keeps all three because the three questions — HOW STRONG, HOW HARD, HOW BRITTLE — are different questions wearing different instruments, and design needs all three answers.'],
          answer: 'Tensile: the full diagram, destructive, minutes. Hardness: local strength in seconds, non-destructive, heuristic. Impact: rate + notch energy, comparative, temperature-set. Three different questions; design needs all three.' },
      ] },
    ] },
    { kind: 'para', text: 'One more honesty layer sits under every number this lesson quoted: calibration. The load cell’s kilonewtons trace to deadweights and proving rings, and its class admits an error band — a good cell is ±1% or better. That band rides EVERY conversion in this lesson: the yield read 250.0000 MPa is really 250.0000 ± 2.5 MPa (one percent of 250), the ultimate 400.0000 ± 4.0 MPa, the Charpy bank 294.3000 ± 2.9430 J. The heuristic’s few-percent band stacks ON TOP of the cell’s band, which is why its honest total error is quoted at ~3-4% and why a 2.9688% miss against a measured coupon is, in context, the heuristic performing exactly as advertised.' },
    { kind: 'derivation', title: 'The calibration band, carried through a read', statement: 'An instrument class is a promise about worst-case error; propagate it through the conversion once and the quoted number gains its honest ±.', steps: [
      { label: 'The cell\u2019s promise', formula: '\\pm 1\\% \\text{ of read}', explanation: 'A ±1% load cell: every kilonewton it reports is true within one part in a hundred — the class plate on the instrument is the certificate.' },
      { label: 'The yield read\u2019s band', formula: '250.0000 \\times 0.01 = 2.5\\,\\text{MPa}', explanation: 'The 19.6350 kN yield read converts to 250.0000 MPa carrying a ±2.5 MPa band — area uncertainty adds a little, so the honest quote is ± a few MPa.' },
      { label: 'The ultimate read\u2019s band', formula: '400.0000 \\times 0.01 = 4.0\\,\\text{MPa}', explanation: 'Same one percent at the higher stress: 400.0000 ± 4.0 MPa. Bands SCALE with the reading — quoting one significant figure too many on a tensile report is a calibration lie.' },
      { label: 'The design takeaway', formula: '\\sigma_{\\text{report}} = 400.0 \\pm 4.0 + \\text{heuristic}', explanation: 'Chain the bands when numbers stack: a hardness-estimated 690.0 MPa inherits the heuristic\u2019s ~3% on top of the cell\u2019s 1% — estimate honestly or test directly.' },
    ], result: '±1% instruments make every read a band: 250.0000 ± 2.5, 400.0000 ± 4.0, and stacked estimates wider still — quote the band or quote nothing.' },
    { kind: 'callout', tone: 'warn', title: 'The rate ladder ties the three tests together', text: 'The tensile test loads at roughly a strain rate of 0.0017 per second (a 5 mm/min crosshead on the 50 mm gauge — arithmetic: 5/50 = 0.1 per minute = 0.001667 per second); the Charpy pendulum loads in milliseconds, a ladder of a million. Measured strength CLIMBS with rate — which is exactly why the impact test needs its own machine and why a yield spec is meaningless without its rate. The register’s numbers are quasi-static reads; the Charpy shelf is the fast-rate truth.' },
    { kind: 'para', text: 'And a closing instrument note: the gauge length itself is a choice. Our L₀ = 50 mm is the common round-bar standard; a shorter gauge concentrates localization sooner (elongation percentages measured on different gauges are not comparable — the 25 mm read inflates against the 50 mm read on the same material, which is why the register quotes elongation 25.0% only with its gauge). Longer gauges average, shorter gauges zoom — pick one, report it, and keep every percentage you quote on that ruler. The laboratory’s honesty is a chain: calibrated cell, clipped extensometer, declared gauge, and an analyst who writes the bands down.' },
    { kind: 'callout', tone: 'historical', title: 'Paris 1900 and the ships that taught the cliff', text: 'Johan August Brinell presented his ball-indent hardness tester at the 1900 Paris World Exhibition — the scale still carries his initials (HBW, Hardness Brinell Wolfram-carbide, for the modern carbide balls). Georges Charpy published his notched-bar pendulum in 1901, giving fracture a reproducible number. Half a century later the two instruments met in the shipyards: the World War II Liberty ships that cracked in cold North Atlantic waters were investigated with Charpy curves, and the ductile-to-brittle transition — this lesson\u2019s S-curve — entered the design codes. A hardness number from 1900 and a pendulum from 1901 turned a fleet-killer into a specification.' },
    { kind: 'para', text: 'The laboratory closes the chapter\u2019s middle arc. The UTM drew the register; the extensometer seated its slope; the hardness testers price its strength in seconds; the pendulum prices its cliff. What remains is the question all four instruments were really asking: what does the material DO with the work the load spends on it — how much comes back as elastic recovery, how much stays as permanent set, and what that split does to design. Lesson 2.4 opens the ledger.' },
  ],
}

/* ==================== seat 2.4 (som204) ====================


/* part-som204 — seat 2.4 'Deformation of Solids: Elastic and Plastic' (ENG RUN 22).
 * Every number rides the 100 GREEN pins of scripts/pin_check_sm2.py at the
 * pinned rounding exactly (W1 the load-unload cycle on the register: load to
 * eps 0.0200 -> sigma 330.0000; unload: elastic recovery 330/200000 =
 * 0.0016500, permanent set 0.0183500, the shares sum to the load strain; on
 * the 50 mm gauge: elastic delta 0.0825 mm, plastic 0.9175 mm; W3 reloading
 * climbs the unload line — the new proportional limit is the unload stress
 * 330.0000, a raise of 80.0000 over the old yield 250; W4 fatigue: Se =
 * 0.5 × 400 = 200.0000 MPa, amplitude ±150 survives the knee, ±220 fails at
 * finite life, aluminum carries NO knee; W6 the elastic design posture:
 * working 150 vs yield 250 -> FOS 1.6667, vs ultimate 400 -> 2.6667; plus
 * the pinned variants E1 the unload variant (to eps 0.0500 -> sigma
 * 380.0000; recovery 0.0019000, set 0.0481000, plastic delta 2.4050 mm on
 * the 50 mm gauge), E2 the re-yield census (new proportional limit
 * 380.0000; raise 130.0000 = +52%), E3 the fatigue census (±180 survives
 * Se 200, ±210 fails), E4 the formed-strip springback (recovery 0.0019000,
 * springback share 3.8000%, residual 0.0481000). Named, not computed: the
 * residual stresses, the plastic deformation of ductile members and the
 * Bauschinger effect — ch.3+ territory per the honest ledger.
 * Helper family somG (stems somG, c204, f204), palette c204 value-identical
 * to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. Reference ground: Beer ch.2
 * register read live from the LC catdir TOC (2.6 elastic vs plastic
 * behavior, 2.7 repeated loadings; fatigue, 2.19-2.20 the named territory)
 * + NPTEL IITKGP Analysis of Strain arc + MIT 2.001 (SOURCE_LOG
 * eng-sm-ch02-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c204 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f204 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somGSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somGTxt = (x: number, y: number, s: string, size = 13, color = c204.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f204}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somGLine = (x1: number, y1: number, x2: number, y2: number, color = c204.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somGRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somGCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somGDot = (x: number, y: number, color = c204.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somGPoly = (pts: [number, number][], color = c204.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somGArrow = (x1: number, y1: number, x2: number, y2: number, color = c204.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somGLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — the load-unload cycle: panel A the full register with the cycle
 * marked; panel B the zoomed unload corner — the parallel line lands at
 * permanent set 0.0183500. */
const somGF1 = (): string => {
  const parts: string[] = []
  const x0 = 46, y0 = 252, x1 = 250, yT = 40
  const X = (e: number) => x0 + (e / 0.26) * (x1 - x0)
  const Y = (s: number) => y0 - (s / 420) * (y0 - yT)
  parts.push(somGRect(20, 30, 244, 246, c204.panel, c204.sep, 1.2, 8))
  parts.push(somGLine(x0, y0, x1 + 8, y0, c204.ink, 2))
  parts.push(somGLine(x0, y0, x0, yT - 6, c204.ink, 2))
  const reg: [number, number][] = [[0, 0], [0.00125, 250], [0.015, 250], [0.02, 330], [0.05, 380], [0.1, 395], [0.18, 400], [0.25, 320]]
  parts.push(somGPoly(reg.map(([e, s]) => [X(e), Y(s)] as [number, number]), c204.green, 2.8))
  const ux0 = X(0.02), uy0 = Y(330), ux1 = X(0.01835), uy1 = Y(0)
  parts.push(somGLine(ux0, uy0, ux1, uy1, c204.red, 2.4))
  parts.push(somGDot(ux0, uy0, c204.red, 5))
  parts.push(somGTxt(x0 + 4, 46, 'cycle (0.0200, 330)', 10, c204.red, 'start', '700'))
  parts.push(somGDot(ux1, uy1, c204.amber, 5))
  parts.push(somGTxt((x0 + x1) / 2, 292, 'ε (the full register)', 11, c204.ink))
    const zx0 = 296, zx1 = 528, zy0 = 252, zyT = 60
  const ZX = (e: number) => zx0 + ((e - 0.0175) / 0.0032) * (zx1 - zx0)
  const ZY = (s: number) => zy0 - (s / 345) * (zy0 - zyT)
  parts.push(somGRect(274, 30, 262, 246, c204.panel, c204.sep, 1.2, 8))
  parts.push(somGLine(zx0, zy0, zx1 + 6, zy0, c204.ink, 2))
  parts.push(somGLine(zx0, zy0, zx0, zyT - 6, c204.ink, 2))
  parts.push(somGTxt((zx0 + zx1) / 2, zy0 + 20, 'ε (the zoomed corner)', 11, c204.ink))
  parts.push(somGLine(ZX(0.01835), zy0, ZX(0.02), ZY(330), c204.red, 3))
  parts.push(somGDot(ZX(0.02), ZY(330), c204.red, 5))
  parts.push(somGTxt(ZX(0.02) - 8, ZY(330) - 10, 'load (0.0200, 330.0000)', 10.5, c204.red, 'end', '700'))
  parts.push(somGTxt(ZX(0.01835) - 6, zy0 - 12, '0.0183500', 10.5, c204.amber, 'end', '700'))
  parts.push(somGLine(zx0, ZY(0.0016500 * 43 / 1), zx1, ZY(0.0016500 * 43 / 1) - 4, c204.sep, 1.2, '3 4'))
  parts.push(somGTxt(zx0 + 8, zyT + 34, 'unload ∥ elastic slope', 10.5, c204.tealInk, 'start', '700'))
  parts.push(somGTxt(zx0 + 8, zyT + 50, 'recovery 0.0016500', 10.5, c204.tealInk, 'start'))
  parts.push(somGTxt(zx0 + 8, zyT + 66, 'set 0.0183500', 10.5, c204.amber, 'start'))
  return somGSvg(560, 316, 'The load-unload cycle: the full register with the cycle marked, and the zoomed corner where the parallel unload line lands at permanent set 0.0183500', parts)
}

/* F2 — the shares bar: elastic recovery 0.0016500 (8.25%) + plastic
 * permanent set 0.0183500 (91.75%) = load strain 0.0200; the gauge deltas
 * 0.0825 mm / 0.9175 mm ride the labels. */
const somGF2 = (): string => {
  const parts: string[] = []
  const bx = 60, by = 120, bw = 440, bh = 46
  const recW = bw * 0.00165 / 0.02
  parts.push(somGRect(bx, by, recW, bh, c204.teal, '', 0, 5))
  parts.push(somGRect(bx + recW, by, bw - recW, bh, c204.amber, '', 0, 5))
  parts.push(somGTxt(bx + recW / 2, 62, 'recovery', 10.5, c204.tealInk, 'middle', '700'))
  parts.push(somGTxt(bx + recW + (bw - recW) / 2, by + 28, 'permanent set', 11.5, c204.white, 'middle', '700'))
  parts.push(somGTxt(bx + recW / 2, 78, '0.0016500', 11.5, c204.tealInk, 'middle', '700'))
  parts.push(somGTxt(bx + recW / 2, 92, '8.25%', 10.5, c204.mid, 'middle'))
  parts.push(somGTxt(bx + recW + (bw - recW) / 2, by - 10, '0.0183500', 11.5, c204.amber, 'middle', '700'))
  parts.push(somGTxt(bx + recW + (bw - recW) / 2, by - 26, '91.75%', 10.5, c204.mid, 'middle'))
  parts.push(somGLine(bx, by + bh + 8, bx + bw, by + bh + 8, c204.ink, 2))
  parts.push(somGTxt(bx + bw / 2, by + bh + 30, 'load strain 0.0200 — the shares ALWAYS sum to it', 11.5, c204.ink, 'middle', '700'))
  parts.push(somGTxt(bx + bw / 2, by + bh + 50, 'on the 50 mm gauge: elastic Δ 0.0825 mm + plastic Δ 0.9175 mm', 11, c204.tealInk, 'middle'))
  parts.push(somGTxt(bx + bw / 2, by + bh + 70, '(the same split, now in machine-visible millimeters)', 10.5, c204.mid, 'middle'))
  return somGSvg(560, 244, 'The elastic and plastic shares of the 0.0200 load strain: recovery 0.0016500 plus permanent set 0.0183500, gauge deltas 0.0825 and 0.9175 mm', parts)
}

/* F3 — the reloading path: the reload climbs the unload line; the new
 * proportional limit is the unload stress 330.0000 (raise 80.0000 over
 * the old yield 250) — strain hardening defined, not asserted. */
const somGF3 = (): string => {
  const parts: string[] = []
  const zx0 = 70, zx1 = 330, zy0 = 262, zyT = 56
  const ZX = (e: number) => zx0 + ((e - 0.0175) / 0.0055) * (zx1 - zx0)
  const ZY = (s: number) => zy0 - (s / 400) * (zy0 - zyT)
  parts.push(somGLine(zx0, zy0, zx1 + 8, zy0, c204.ink, 2))
  parts.push(somGLine(zx0, zy0, zx0, zyT - 6, c204.ink, 2))
  parts.push(somGTxt((zx0 + zx1) / 2, zy0 + 20, 'ε', 11.5, c204.ink))
  parts.push(somGTxt(zx0 - 36, (zy0 + zyT) / 2, 'σ (MPa)', 11.5, c204.ink, 'middle'))
  parts.push(somGLine(zx0, ZY(250), zx1, ZY(250), c204.mid, 1.6, '6 5'))
  parts.push(somGTxt(zx0 + 6, ZY(250) - 6, 'old yield 250.0000', 10.5, c204.mid, 'start'))
  parts.push(somGLine(zx0, ZY(330), zx1, ZY(330), c204.teal, 1.8, '6 5'))
  parts.push(somGTxt(ZX(0.02) - 12, ZY(330) - 6, 'new proportional limit 330.0000', 11, c204.teal, 'end', '700'))
  parts.push(somGLine(ZX(0.01835), ZY(0), ZX(0.02), ZY(330), c204.red, 2.6, '5 4'))
  parts.push(somGTxt(ZX(0.0194), ZY(120), 'the unload line', 10.5, c204.red, 'start'))
  parts.push(somGArrow(ZX(0.01875), ZY(60), ZX(0.0195), ZY(240), c204.orange, 2.6))
  parts.push(somGTxt(ZX(0.0198), ZY(290), 'reload climbs the SAME line', 11, c204.orange, 'start', '700'))
  parts.push(somGPoly([[ZX(0.02), ZY(330)], [ZX(0.0215), ZY(344)], [ZX(0.0227), ZY(352)]], c204.green, 2.8))
  parts.push(somGDot(ZX(0.02), ZY(330), c204.red, 5))
  parts.push(somGArrowRaise(parts, ZX, ZY))
  parts.push(somGTxt(zx1 + 40, 160, 'raise = 80.0000 MPa', 11.5, c204.teal, 'start', '700'))
  parts.push(somGTxt(zx1 + 40, 178, '(the hardening dividend)', 10.5, c204.mid, 'start'))
  parts.push(somGTxt(zx0 + 6, zyT - 12, 'beyond the wall the register curve resumes (380 at ε 0.05, off-frame)', 10.5, c204.mid, 'start'))
  return somGSvg(560, 292, 'The reloading path climbs the unload line: the new proportional limit 330.0000 raises the wall 80.0000 over the old yield', parts)
}
const somGArrowRaise = (parts: string[], ZX: (e: number) => number, ZY: (s: number) => number): string => {
  parts.push(somGLine(ZX(0.0225) + 14, ZY(250), ZX(0.0225) + 14, ZY(330), c204.teal, 2.2))
  return ''
}

/* F4 — the fatigue S-N census: steel with the knee at Se = 200.0000 MPa;
 * aluminum declining with NO knee. ±150 survives, ±220 fails at finite
 * life. Amplitude vs cycles (log axis). */
const somGF4 = (): string => {
  const parts: string[] = []
  const x0 = 70, y0 = 262, x1 = 500, yT = 50
  const X = (p: number) => x0 + p * (x1 - x0)
  const Y = (s: number) => y0 - (s / 330) * (y0 - yT)
  parts.push(somGLine(x0, y0, x1, y0, c204.ink, 2))
  parts.push(somGLine(x0, y0, x0, yT - 8, c204.ink, 2))
  for (const [p, lab] of [[0, '10³'], [0.25, '10⁴'], [0.5, '10⁵'], [0.75, '10⁶'], [1, '10⁷+']] as [number, string][]) {
    parts.push(somGTxt(X(p), y0 + 20, lab, 10.5, c204.mid))
  }
  parts.push(somGTxt((x0 + x1) / 2, y0 + 40, 'cycles to failure N (log)', 11.5, c204.ink))
  parts.push(somGTxt(x0 - 34, (y0 + yT) / 2, 'amp (MPa)', 11.5, c204.ink, 'middle'))
  parts.push(somGLine(x0, Y(200), x1, Y(200), c204.teal, 2.2, '7 5'))
  parts.push(somGTxt(x1 - 8, Y(200) - 8, 'Se = 200.0000 MPa', 11.5, c204.teal, 'end', '700'))
  const steel: [number, number][] = [[0, 320], [0.2, 260], [0.35, 235], [0.5, 220], [0.62, 208], [0.75, 202], [0.9, 200.5], [1, 200]]
  parts.push(somGPoly(steel.map(([p, s]) => [X(p), Y(s)] as [number, number]), c204.green, 3))
  parts.push(somGTxt(X(0.42), Y(262), 'steel — the knee', 11.5, c204.green, 'middle', '700'))
  const alu: [number, number][] = [[0.3, 260], [0.5, 180], [0.7, 130], [0.9, 95], [1, 85]]
  parts.push(somGPoly(alu.map(([p, s]) => [X(p), Y(s)] as [number, number]), c204.orange, 3))
  parts.push(somGTxt(X(0.78), Y(120) - 24, 'aluminum — NO knee', 11.5, c204.orange, 'middle', '700'))
  parts.push(somGDot(X(0.5), Y(150), c204.teal, 5))
  parts.push(somGTxt(X(0.5) + 8, Y(150) + 56, '±150 survives (under the knee)', 10.5, c204.tealInk, 'start'))
  parts.push(somGDot(X(0.5), Y(220), c204.red, 5))
  parts.push(somGTxt(X(0.5) + 8, Y(220) - 16, '±220 fails at finite life', 10.5, c204.red, 'start'))
  return somGSvg(560, 312, 'The S-N census: steel curves down to the endurance-limit knee at 200.0000 MPa; aluminum declines with no knee; 150 survives, 220 fails', parts)
}

/* F5 — the FOS census: working 150 against yield 250 -> 1.6667 and
 * against ultimate 400 -> 2.6667; two pillars, one working line. */
const somGF5 = (): string => {
  const parts: string[] = []
  const y0 = 260, scale = 170 / 400
  parts.push(somGRect(120, y0 - 250 * scale, 90, 250 * scale, c204.teal, '', 0, 5))
  parts.push(somGTxt(165, y0 - 250 * scale - 10, 'yield 250.0000', 11.5, c204.tealInk, 'middle', '700'))
  parts.push(somGRect(320, y0 - 400 * scale, 90, 400 * scale, c204.amber, '', 0, 5))
  parts.push(somGTxt(365, y0 - 400 * scale - 10, 'ultimate 400.0000', 11.5, c204.amber, 'middle', '700'))
  parts.push(somGLine(100, y0, 440, y0, c204.ink, 2))
  const wy = y0 - 150 * scale
  parts.push(somGLine(100, wy, 440, wy, c204.red, 2.4, '7 5'))
  parts.push(somGTxt(88, wy + 4, 'working 150', 11, c204.red, 'end', '700'))
  parts.push(somGTxt(165, wy - 24, 'FOS 1.6667', 12, c204.white, 'middle', '700'))
  parts.push(somGTxt(365, wy - 24, 'FOS 2.6667', 12, c204.white, 'middle', '700'))
  parts.push(somGTxt(280, y0 + 26, 'one working stress, two safety ratios — the design reads both', 11.5, c204.ink, 'middle', '700'))
  parts.push(somGTxt(280, y0 + 46, 'on yield: 250/150 = 1.6667 · on ultimate: 400/150 = 2.6667', 11, c204.tealInk, 'middle'))
  return somGSvg(560, 312, 'The factor-of-safety census: working stress 150 against the yield pillar 250.0000 and the ultimate pillar 400.0000', parts)
}

/* F6 — the elastic-vs-plastic decision map: four questions and the design
 * instrument each one calls. */
const somGF6 = (): string => {
  const parts: string[] = []
  const box = (x: number, y: number, w: number, h: number, title: string, sub: string, col: string) => {
    parts.push(somGRect(x, y, w, h, c204.panel, col, 2, 8))
    parts.push(somGTxt(x + w / 2, y + 24, title, 11.5, c204.ink, 'middle', '700'))
    parts.push(somGTxt(x + w / 2, y + 44, sub, 10.5, c204.tealInk, 'middle'))
  }
  box(30, 40, 240, 60, 'still elastic at service?', 'FOS read: 150 on 250 -> 1.6667', c204.teal)
  box(320, 40, 220, 60, 'pushed past yield once?', 'unload ledger: recovery + set', c204.amber)
  box(30, 140, 240, 60, 'cycling for a lifetime?', 'the S-N knee: survive under Se 200', c204.orange)
  box(320, 140, 220, 60, 'BCC, cold, notched?', 'the DBTT shelf (2.3\u2019s census)', c204.red)
  parts.push(somGArrow(270, 70, 310, 70, c204.mid, 2))
  parts.push(somGArrow(430, 110, 430, 130, c204.mid, 2))
  parts.push(somGArrow(150, 110, 150, 130, c204.mid, 2))
  parts.push(somGArrow(270, 170, 310, 170, c204.mid, 2))
  parts.push(somGTxt(285, 236, 'the postures stack: every design walks the map top-left to bottom-right', 11.5, c204.ink, 'middle', '700'))
  return somGSvg(560, 258, 'The elastic-versus-plastic decision map: four service questions and the design instrument each calls', parts)
}

/* S1 — solution figure for E1: the unload-variant ladder (load to
 * (0.0500, 380.0000) -> recovery 0.0019000 -> set 0.0481000 -> plastic
 * delta 2.4050 mm on the 50 mm gauge). */
const somGS1 = (): string => {
  const parts: string[] = []
  const rows: [string, string, string][] = [
    ['the load point', 'ε 0.0500 -> σ 380.0000 MPa', c204.red],
    ['the recovery', '380.0000 / 200000 = 0.0019000', c204.teal],
    ['the set', '0.0500 − 0.0019000 = 0.0481000', c204.amber],
    ['the gauge read', '0.0481000 × 50 mm = 2.4050 mm', c204.orange],
  ]
  rows.forEach(([a, b, col], i) => {
    const y = 48 + i * 56
    parts.push(somGRect(40, y, 480, 44, c204.panel, col, 1.8, 7))
    parts.push(somGTxt(64, y + 27, a, 12, c204.ink, 'start', '700'))
    parts.push(somGTxt(500, y + 27, b, 12.5, col, 'end', '700'))
  })
  parts.push(somGTxt(280, 30, 'the unload-variant ladder — four reads, one subtraction at the core', 12.5, c204.tealInk, 'middle', '700'))
  return somGSvg(560, 280, 'The unload-variant ladder: load 0.0500 at 380.0000, recovery 0.0019000, set 0.0481000, plastic delta 2.4050 mm', parts)
}

/* S2 — solution figure for E3: the fatigue amplitude census (±180
 * survives under Se 200; ±210 fails; aluminum carries no knee). */
const somGS2 = (): string => {
  const parts: string[] = []
  const ax = 130, ay = 236, aw = 340
  parts.push(somGLine(ax, ay, ax + aw, ay, c204.ink, 2))
  const Y = (s: number) => ay - (s / 330) * 170
  parts.push(somGLine(ax, Y(200), ax + aw, Y(200), c204.teal, 2.4, '7 5'))
  parts.push(somGTxt(ax + aw + 8, Y(200) + 4, 'Se 200.0000', 11.5, c204.teal, 'start', '700'))
  const amps: [string, number, string][] = [['±150', 150, c204.teal], ['±180', 180, c204.teal], ['±210', 210, c204.red], ['±220', 220, c204.red]]
  amps.forEach(([lab, v, col], i) => {
    const bx = ax + 24 + i * 78
    parts.push(somGRect(bx, Y(v), 46, ay - Y(v), col, '', 0, 4))
    parts.push(somGTxt(bx + 23, Y(v) - 8, lab, 11.5, c204.ink, 'middle', '700'))
    parts.push(somGTxt(bx + 23, ay + 18, v < 200 ? 'survives' : 'fails', 10.5, col, 'middle', '700'))
  })
  parts.push(somGTxt(280, 280, 'steel\u2019s knee at 200.0000: ±180 survives, ±210 and ±220 fail at finite life', 11.5, c204.ink, 'middle', '700'))
  parts.push(somGTxt(280, 300, 'aluminum owns no knee — every amplitude eventually fails', 11, c204.orange, 'middle', '700'))
  return somGSvg(560, 318, 'The fatigue amplitude census: bars for 150, 180, 210, 220 against the endurance-limit line at 200.0000 MPa', parts)
}

export const lessonSom204: Lesson = {
  id: 'som-deformation-elastic-plastic',
  number: '2.4',
  title: 'Deformation of Solids: Elastic and Plastic',
  concepts: ['elastic recovery', 'permanent set', 'the unload path', 'strain hardening', 're-yield', 'fatigue', 'S-N curve', 'endurance limit', 'factor of safety', 'elastic design posture', 'springback', 'residual stresses (named)'],
  objectives: [
    'Split a loaded specimen\u2019s strain into the part that returns and the part that stays, at the pinned cycle read.',
    'Explain why the unload path is the elastic line\u2019s parallel twin and why the shares always sum to the load strain.',
    'Define strain hardening as a raised wall — the reload proportional limit equals the unload stress — rather than an assertion.',
    'Read the fatigue S-N census: the steel knee at the endurance limit, the aluminum no-knee honesty, and the amplitude audit.',
    'State the elastic design posture with both safety ratios and name the plastic-deep territory (residual stresses, Bauschinger) this book defers.',
  ],
  prerequisites: ['som-testing-laboratory-utm-hardness-impact'],
  sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'para', text: 'Every lesson so far has read the diagram forward — load, curve, census point. This lesson reads it BACKWARD: stop the test, ease the load off, and watch what the specimen does. Part of the deformation returns — the elastic half, the part Hooke\u2019s law priced. Part stays — the plastic half, the permanent reshaping that began at yield. The split is not philosophical; it is arithmetic with a pinned read: load our witness to ε 0.0200 (σ 330.0000 on the register\u2019s hardening table), ease off, and the specimen keeps 0.0183500 of strain and gives back 0.0016500. That one subtraction — load strain minus recovery — is the chapter\u2019s last new instrument, and it prices everything from springback in a formed bracket to why a paper clip stays bent.' },
    { kind: 'heading', text: 'The unload ledger: what returns and what stays' },
    { kind: 'para', text: 'The unload path has one governing fact: metals unload ELASTICALLY, along a line parallel to the original elastic slope. Whatever complex hardening path carried the specimen up, the way down is the simple line — slope E = 200000 MPa, the same slope that seated the proportional limit. So the recovery is computable before the test is even run: divide the unload stress by the modulus. At the pinned load point (0.0200, 330.0000), the elastic recovery is 330.0000/200000 = 0.0016500. The load strain was 0.0200; the difference is the permanent set: 0.0200 − 0.0016500 = 0.0183500. The two shares always sum to the load strain — not because physics is tidy, but because the unload line, by definition, covers exactly the elastic part.' },
    { kind: 'derivation', title: 'The unload arithmetic, at the pinned cycle', statement: 'One division and one subtraction price the whole cycle; the shares are audited on the 50 mm gauge.', steps: [
      { label: 'The load state', formula: '\\varepsilon_{\\text{load}} = 0.0200,\\quad \\sigma = 330.0000\\,\\text{MPa}', explanation: 'The register\u2019s hardening table places (0.0200, 330.0000) — just past the plateau\u2019s end, on the rising hardening leg.' },
      { label: 'The recovery', formula: '\\varepsilon_{\\text{rec}} = \\sigma/E = 330.0000/200000 = 0.0016500', explanation: 'The unload is elastic: the recovered strain is the unload stress divided by E. No new material data — the modulus measured in 2.2 computes the return leg.' },
      { label: 'The permanent set', formula: '\\varepsilon_{\\text{set}} = 0.0200 - 0.0016500 = 0.0183500', explanation: 'The strain that stays when the load is gone. Ninety-two percent of what the specimen took, it keeps — the elastic return is the MINORITY share.' },
      { label: 'The gauge audit', formula: '\\Delta_{\\text{el}} = 0.0016500 \\times 50 = 0.0825\\,\\text{mm},\\quad \\Delta_{\\text{pl}} = 0.0183500 \\times 50 = 0.9175\\,\\text{mm}', explanation: 'On the 50 mm gauge the split reads 0.0825 mm returned and 0.9175 mm kept — machine-visible millimeters, and the pair still sums to the 1.0000 mm of total gauge stretch the load produced.' },
    ], result: 'Recovery 0.0016500 + set 0.0183500 = 0.0200: the unload ledger always balances, because the parallel line repays exactly the elastic debt.' },
    { kind: 'figure', caption: 'The load-unload cycle: the full register with the cycle marked at (0.0200, 330.0000), and the zoomed corner where the unload\u2019s parallel line lands at permanent set 0.0183500.', svg: somGF1() },
    { kind: 'figure', caption: 'The shares bar: recovery 0.0016500 (8.25%) beside permanent set 0.0183500 (91.75%), summing to the 0.0200 load strain; the 50 mm gauge readout is 0.0825 mm + 0.9175 mm.', svg: somGF2() },
    { kind: 'callout', tone: 'insight', title: 'Why the parallel line is a law, not a habit', text: 'Unload from ANY point on the hardening leg and the path is a line parallel to the original elastic slope — this is one of the most replicated observations in metals testing. The lattice\u2019s elastic stiffness does not care that dislocations have rearranged; the small-strain stretch and release is still governed by the same bond stiffness. That is why the recovery is always computable as σ_unload/E — the whole unload ledger hangs on one constant the laboratory already owns.' },
    { kind: 'heading', text: 'Strain hardening: reloading raises the wall' },
    { kind: 'para', text: 'Now reload the unloaded specimen. It stays elastic until the stress climbs back to where the unload began — the path retraces the unload line — and then YIELDS AGAIN at 330.0000, not at the old 250.0000. The proportional limit has moved up by 80.0000 MPa. That raise is strain hardening, and the definition is now earned rather than asserted: hardening IS the raised proportional limit left behind by prior plastic deformation. The specimen was pushed to 330; its wall now stands at 330. The mechanism — dislocations multiplying and tangling, each one making the next glide harder — belongs to materials science; the design consequence belongs here, and it is enormous: plastic deformation is not damage, it is TREATMENT. The plateau the register showed at 250 is gone on the second pass; the reloaded specimen behaves like a different, stronger steel until its new wall.' },
    { kind: 'figure', caption: 'The reloading path climbs the unload line: the new proportional limit 330.0000 sits 80.0000 above the old yield; beyond the wall the hardening curve resumes (380 at ε 0.05).', svg: somGF3() },
    { kind: 'derivation', title: 'The re-yield census, generalized', statement: 'Unload from any hardening point σ* and the reload wall rises to σ* — the raise is σ* − 250 on our register.', steps: [
      { label: 'The general rule', formula: '\\sigma_{\\text{new}} = \\sigma^*', explanation: 'The new proportional limit equals the unload stress — the parallel-line law applied to the reload direction.' },
      { label: 'The pinned raise', formula: '330.0000 - 250.0000 = 80.0000\\,\\text{MPa}', explanation: 'The pinned cycle\u2019s hardening dividend: the wall moved up 80.0000, nearly a third of the original yield.' },
      { label: 'The variant raise', formula: '\\sigma^* = 380.0000: \\quad 380.0000 - 250.0000 = 130.0000\\,\\text{MPa} = +52\\%', explanation: 'Unload from the 0.0500 point (σ 380.0000) and the wall stands 130.0000 above the old yield — a 52% raise bought by the pre-strain. The exercises audit exactly this census.' },
      { label: 'The honest limit', formula: '\\sigma^* \\rightarrow \\sigma_u \\text{ as the pre-strain grows}', explanation: 'The wall can rise to the ultimate — but the ductility budget pays for it: the specimen that yielded at 250 now has 0.0183 (or 0.0481) less strain-range left before fracture. Strength up, range down — hardening trades one for the other.' },
    ], result: 'Strain hardening is the raised wall: unload at σ*, reload yields at σ* — +80.0000 at the pinned cycle, +52% at the variant, always at ductility\u2019s expense.' },
    { kind: 'callout', tone: 'theorem', title: 'Strength can be manufactured by deformation', text: 'A steel specified at σ_y 250.0000 becomes a 330.0000-yield steel after 1.7% pre-strain, and a 380.0000-yield steel after 5%. Designers USE this — stretch-formed members, pre-strained reinforcement, shot-peened springs all bank hardening deliberately. The price is always ductility range: the wall rises and the room before fracture shrinks. Nothing was free; the ledger balances.' },
    { kind: 'heading', text: 'Fatigue: the knee that decides lifetimes' },
    { kind: 'para', text: 'A structure that survives one overload may still die of a million small ones. Fatigue is cracking under CYCLIC load — repeated unloading-reloading at amplitudes far below yield — and it kills without warning: cracks initiate at notches and scratches, grow a fraction of a micrometer per cycle, and fail suddenly when the remaining section gives way. The S-N census plots stress AMPLITUDE against cycles to failure on a log axis, and ductile steels draw the most consequential curve in design: amplitude down, life up, until the curve flattens into a KNEE around 10⁶-10⁷ cycles. Below the knee\u2019s level — the ENDURANCE LIMIT — steel survives essentially forever; above it, every amplitude buys only a finite life.' },
    { kind: 'para', text: 'Our register steel prices the knee with the working heuristic Se ≈ 0.5 × σ_u: half the ultimate, 0.5 × 400.0000 = 200.0000 MPa. The audit is immediate: amplitude ±150 sits under the knee — survive indefinitely; amplitude ±220 sits above — fail at finite life, roughly the 10⁵-cycle region of the census. The design rule follows directly: keep service amplitudes under Se and the fatigue problem closes; stray above and every rotation, vibration or pressure cycle spends finite life. Steel\u2019s knee is a genuine gift — aluminum\u2019s census has NO knee: the line keeps declining past 10⁷, 10⁸ cycles, so an aluminum part under cyclic load has NO stress level that guarantees forever, and fatigue design becomes life-budgeting instead of threshold-keeping.' },
    { kind: 'figure', caption: 'The S-N census: steel curves down to the knee at Se = 200.0000 MPa (±150 survives, ±220 fails at finite life); aluminum declines past every cycle count with no knee to shelter under.', svg: somGF4() },
    { kind: 'callout', tone: 'warn', title: 'The amplitude-goes-both-ways trap', text: 'Fatigue amplitudes STRESS BOTH SIGNS — ±220 MPa means swinging from −220 to +220 every cycle. The register\u2019s 200.0000 MPa endurance limit caps the AMPLITUDE, not the peak: a member oscillating ±150 around a steady 100 mean lives near the knee\u2019s edge, not comfortably under it. Mean stress corrections belong to machine-design territory; what belongs here is the reflex — read amplitude, compare to Se, never compare the peak.' },
    { kind: 'heading', text: 'The elastic design posture: two safety ratios' },
    { kind: 'para', text: 'Everything the chapter has priced funnels into one posture: keep service stresses INSIDE the elastic zone with a deliberate margin, the factor of safety. The register steel working at 150 MPa reads against BOTH reference stresses, and the two ratios answer different fears. Against yield: 250.0000/150 = 1.6667 — the margin against the wall, against permanent deformation of the structure. Against ultimate: 400.0000/150 = 2.6667 — the margin against the cliff, against rupture. The yield ratio governs the everyday (a bracket that yielded is a bracket that no longer fits); the ultimate ratio governs the catastrophe (the reserve between service and fracture, spent only by overload, corrosion or fatigue damage). A complete design states both and lets the binding one decide.' },
    { kind: 'figure', caption: 'The FOS census: one working stress, 150 MPa, priced against the yield pillar (1.6667) and the ultimate pillar (2.6667) — the everyday margin and the catastrophe margin.', svg: somGF5() },
    { kind: 'para', text: 'Why design stays elastic is now the whole chapter in one sentence: inside the elastic zone every deformation returns (the unload ledger closes at zero), every stress-strain read is the two-constant law of 2.2, and every lifetime is the knee\u2019s gift of 2.4. Cross the wall and the ledger changes character — set accumulates, fits loosen, surfaces misalign, and the fatigue budget starts spending at notches. The elastic posture is not cowardice; it is bookkeeping: the elastic zone is the region where tomorrow\u2019s structure is identical to today\u2019s.' },
    { kind: 'heading', text: 'Named, not computed: the plastic-deep territory' },
    { kind: 'para', text: 'Three doors this chapter opens but does not walk through, honestly named for the shelf ahead. RESIDUAL STRESSES: when a member is loaded past yield and unloaded, the elastic recovery acts on a permanently-deformed shape — leaving internal stresses locked in the unloaded part (tension here, compression there, self-equilibrated). They bend thin parts as they machine them, and they are the reason pre-strained plates warp. PLASTIC DEFORMATION OF DUCTILE MEMBERS: the full analysis of members loaded far past yield — limit analysis, plastic hinges, the redistribution that lets ductile structures carry MORE than their first-yield load. THE BAUSCHINGER EFFECT: hardening is direction-proud — pre-tensioned steel yields EARLIER in compression than its raised wall suggests, a subtle asymmetry the simple parallel-line ledger misses. All three belong to the strength-of-materials chapters ahead (and machine design after that); this lesson names them so no reader mistakes the unload ledger for the whole plastic story.' },
    { kind: 'figure', caption: 'The decision map: four service questions — elastic margin, a past-yield event, cyclic lifetime, cold-and-notched BCC — and the design instrument each one calls.', svg: somGF6() },
    { kind: 'para', text: 'The unload ledger re-reads the whole register in one move. The hardening table that 2.1 drew forward — (0.0200, 330), (0.0500, 380), (0.1000, 395), (0.1800, 400) — is not merely a curve description; it is a STRENGTH MENU. Pre-strain the steel to any entry, unload, and the reload wall stands at that entry\u2019s stress. The wire mill, the rod straightener and the stretch-forming press are all, mechanically, machines that walk this menu: each pass buys wall at the cost of remaining range, and the two columns — wall gained, range spent — are the ledger of this lesson, tabulated.' },
    { kind: 'derivation', title: 'The hardening table as a strength menu', statement: 'Each register entry prices a pre-strain product: the wall it buys, the raise over the virgin yield, and the strain range it spends.', steps: [
      { label: 'The 2% product', formula: '\\arepsilon^* = 0.0200: \\text{wall } 330.0000, \\text{raise } +80.0000, \\text{range left } 0.2300', explanation: 'The pinned cycle\u2019s product: 0.25 − 0.0200 = 0.2300 of strain range remains before the fracture point at 0.25.' },
      { label: 'The 5% product', formula: '\\arepsilon^* = 0.0500: \\text{wall } 380.0000, \\text{raise } +130.0000 (+52\\%), \\text{range left } 0.2000', explanation: 'The variant\u2019s census: the strongest early buy — 52% more wall for 20% of the range.' },
      { label: 'The 10% product', formula: '\\arepsilon^* = 0.1000: \\text{wall } 395.0000, \\text{raise } +145.0000 (+58\\%), \\text{range left } 0.1500', explanation: 'The menu flattens: fifteen more MPa for five more points of pre-strain — diminishing returns per strain spent.' },
      { label: 'The 18% product', formula: '\\arepsilon^* = 0.1800: \\text{wall } 400.0000, \\text{raise } +150.0000 (+60\\%), \\text{range left } 0.0700', explanation: 'The table\u2019s top: the wall reaches the ultimate itself, but only 0.0700 of range survives — a spring, not a structure.' },
    ], result: 'Pre-strain buys wall on a diminishing menu: +80.0000 at 2%, +130.0000 at 5%, +145.0000 at 10%, +150.0000 at 18% — and every entry spends range.' },
    { kind: 'para', text: 'The menu\u2019s MARGINAL price is the honest column the table hides. The first two percent of pre-strain buys 80.0000 MPa — a rate of 4000 MPa per unit strain. The next three percent (0.02 → 0.05) buy only 50.0000 more: 1666.6667 per unit strain. From 0.05 to 0.10 the rate falls to 300; from 0.10 to 0.18 it collapses to 62.5. The curve saturates — hardening is cheap early and dear late, which is why practice pre-strains members to the menu\u2019s first rows and never chases the top of the table: 80.0000 MPa for two percent of range is the best deal on the sheet, and 62.5-per-unit at the top is the worst.' },
    { kind: 'callout', tone: 'insight', title: 'The register was always a menu', text: 'The same four points that drew 2.1\u2019s hardening leg price the pre-strain products. One table, two readings: forward, it is the specimen\u2019s story under load; backward, it is the manufacturer\u2019s price list for manufactured strength. Nothing new was measured — the ledger was hiding in the census all along.' },
    { kind: 'para', text: 'The ledger\u2019s industrial echoes surround the register. Pre-stretched straightened rod stock: the mill pulls bar past yield so the finished bar ships straight — the recovery\u2019s parallel line does the straightening and the wall rises as the fee. Shot-peened springs: the surface is bombarded past local yield, leaving compressive residual stress (the named territory) that closes the fatigue crack-starters — the no-knee budget\u2019s best friend. Die overbend: every formed bracket on the shelf carries the 3.8000% arithmetic of the springback example in its tooling. And pre-strained reinforcement in concrete rides the same ledger at structural scale: the steel yields deliberately before service, hardens, and the raised wall carries the building. None of these applications needed a new number — the register\u2019s table, the modulus, and the parallel line price them all.' },
    { kind: 'para', text: 'And the exam read, plainly: a design question hands you a working stress and asks for margins — give BOTH ratios (yield and ultimate) and name which binds; a forming question hands you a bend strain and asks for springback — recovery over imposed strain, the 3.8000% pattern; a fatigue question hands you an amplitude and a material — the knee if steel, the no-knee honesty if aluminum; a history question hands you a pre-strain and asks for the new yield — read the menu at that strain. Four question families, one ledger, zero new constants. The chapter\u2019s last instrument is also its smallest: a subtraction that has been hiding inside every curve since 2.1.' },
    { kind: 'table', caption: 'The strength menu, tabulated: every register hardening point prices a pre-strain product — the wall it buys, the raise over the virgin 250.0000, the range it spends, and the diminishing marginal rate.', head: ['pre-strain ε*', 'wall (MPa)', 'raise (MPa)', 'raise %', 'range left', 'marginal rate (MPa per unit strain)'], rows: [
      ['0.0200', '330.0000', '+80.0000', '+32%', '0.2300', '4000'],
      ['0.0500', '380.0000', '+130.0000', '+52%', '0.2000', '1666.6667'],
      ['0.1000', '395.0000', '+145.0000', '+58%', '0.1500', '300'],
      ['0.1800', '400.0000', '+150.0000', '+60%', '0.0700', '62.5'],
    ] },
    { kind: 'para', text: 'Read the menu\u2019s last column as a rule and the practice follows: the first row\u2019s 4000 MPa-per-unit-strain is twenty times the top row\u2019s 62.5, so the honest forming schedule buys its wall in the FIRST rows — a two-to-five percent pre-strain captures +80.0000 to +130.0000 of raise while spending only 0.0200-0.0500 of range. Chasing the +150.0000 top entry costs 0.1800 of range for 20.0000 more MPa than the 5% row — a terrible exchange rate the marginal column prices at a glance. The menu teaches the schedule: buy early, stop at the knee of the raise curve, and let the remaining range serve the member.' },
    { kind: 'derivation', title: 'The two margins, priced as a design sheet', statement: 'The elastic posture is a two-line spec; a few working-stress variants show how the ratios move and which line binds.', steps: [
      { label: 'The register\u2019s working point', formula: '\\\sigma_{\\text{work}} = 150.0000: \\; n_y = 250.0000/150 = 1.6667, \\; n_u = 400.0000/150 = 2.6667', explanation: 'The chapter\u2019s standing read — and the absolute margins beneath the ratios: 100.0000 MPa below the wall, 250.0000 MPa above it.' },
      { label: 'The n_y = 2.0 spec', formula: '\\\sigma_{\\text{work}} = 250.0000/2.0 = 125.0000\\,\\text{MPa}', explanation: 'A spec demanding a factor of two on yield pulls the working point down to 125.0000 — the same member now carries 16.7% less stress and the ultimate ratio drifts up to 3.2.' },
      { label: 'The n_u = 3.0 spec', formula: '\\\sigma_{\\text{work}} = 400.0000/3.0 = 133.3333\\,\\text{MPa}', explanation: 'A rupture-first spec lands at 133.3333 — between the two: the yield ratio there is 1.875, still the binding (smaller) of the pair.' },
      { label: 'The binding rule', formula: '\\text{the SMALLER ratio governs}', explanation: 'Whichever spec sets the governing margin, the smaller of the two ratios is the one that first forbids the design — on this register, yield binds before ultimate at every working stress above 0.5 σ_u scale.' },
    ], result: '150.0000 working: 1.6667 and 2.6667; the spec variants price out at 125.0000 (n_y 2.0) and 133.3333 (n_u 3.0) — the smaller ratio always governs.' },
    { kind: 'para', text: 'One strain-honesty footnote closes the ledger. The set numbers this lesson quotes — 0.0183500, 0.0481000 — are ENGINEERING strains, the register\u2019s own language and the numbers the extensometer-era tables carried. The true-strain bridge of 2.1 re-expresses them: ln(1 + 0.0183500) = 0.0181837, a 0.91% correction, and the variant\u2019s ln(1 + 0.0481000) = 0.0469790, a 2.3% correction. Small, honest, and worth naming: the unload ledger is an engineering-strain ledger, and at set values of a few percent the two dialects differ by a percent or two — quote the dialect the register uses and say so. The chapter\u2019s honesty bar extends to its own units.' },
    { kind: 'terms', items: [
      { term: 'Elastic recovery', def: 'The strain that returns on unloading — the unload stress divided by E; 0.0016500 at the pinned cycle.' },
      { term: 'Permanent set', def: 'The strain that stays after unloading: load strain minus recovery; 0.0183500 at the pinned cycle, 0.9175 mm on the 50 mm gauge.' },
      { term: 'The unload path', def: 'The line parallel to the original elastic slope by which metals release load — slope E from any unload point, whatever the loading history.' },
      { term: 'Strain hardening', def: 'The raised proportional limit left by prior plastic deformation: unload at σ*, reload yields at σ*; +80.0000 at the pinned cycle.' },
      { term: 'Re-yield (the new wall)', def: 'The reload proportional limit — equal to the unload stress; the register\u2019s variant raises it to 380.0000 (+52%).', },
      { term: 'Fatigue', def: 'Cracking under cyclic load at amplitudes below yield; cracks grow per-cycle and fail suddenly — no visible warning.' },
      { term: 'S-N curve', def: 'Stress amplitude against cycles to failure, on log axes; the design census of cyclic life.' },
      { term: 'Endurance limit (Se)', def: 'The knee\u2019s level below which steel survives essentially forever — Se ≈ 0.5 σ_u = 200.0000 MPa on the register.' },
      { term: 'No-knee honesty (aluminum)', def: 'Aluminum\u2019s S-N line declines past every cycle count — no forever-stress exists; design becomes life-budgeting.' },
      { term: 'Factor of safety (FOS)', def: 'Reference stress over working stress: 250.0000/150 = 1.6667 on yield, 400.0000/150 = 2.6667 on ultimate.' },
      { term: 'Springback', def: 'The elastic recovery of a formed part after the forming load releases — the 3.8000% share that decides die overbend.', },
      { term: 'Residual stresses (named)', def: 'Self-equilibrated stresses locked in by non-uniform plastic deformation; the unload ledger\u2019s deep consequence — ch.3+ territory.' },
    ] },
    { kind: 'formula', name: 'The unload ledger', latex: '\\varepsilon_{\\text{rec}} = \\sigma_{\\text{unload}}/E,\\quad \\varepsilon_{\\text{set}} = \\varepsilon_{\\text{load}} - \\varepsilon_{\\text{rec}}', note: 'The pinned cycle: 0.0016500 + 0.0183500 = 0.0200 — the shares always balance.' },
    { kind: 'formula', name: 'The parallel-line law', latex: '\\text{unload slope} = E,\\quad \\sigma_{\\text{new}} = \\sigma^*', note: 'Unload parallel to the elastic line; the reload wall equals the unload stress.' },
    { kind: 'formula', name: 'The endurance-limit heuristic', latex: 'S_e \\approx 0.5\\,\\sigma_u', note: 'The register steel: 0.5 × 400.0000 = 200.0000 MPa; ±150 survives, ±220 fails.' },
    { kind: 'formula', name: 'The two safety ratios', latex: 'n_y = \\sigma_y/\\sigma_{\\text{work}},\\quad n_u = \\sigma_u/\\sigma_{\\text{work}}', note: '150 working: 1.6667 on yield, 2.6667 on ultimate.' },
    { kind: 'example', title: 'The pinned cycle, read once end to end', steps: [
      'Split: the whole unload ledger in four numbers.',
      'Take the load state: ε 0.0200 at σ 330.0000 (the register\u2019s hardening leg).',
      'Compute the recovery: 330.0000/200000 = 0.0016500 — the parallel line\u2019s return.',
      'Now, the set: 0.0200 − 0.0016500 = 0.0183500, the strain that stays.',
      'Check the gauge audit: 0.0825 mm returned, 0.9175 mm kept, 1.0000 mm total — the ledger closes to the millimeter.',
      'Hence, one division and one subtraction price the entire elastic-vs-plastic split.'],
      answer: 'Recovery 0.0016500; set 0.0183500; gauge 0.0825 + 0.9175 mm — balanced.' },
    { kind: 'example', title: 'The re-yield census: buying strength with pre-strain', steps: [
      'Split: unload from the deeper point (0.0500, 380.0000) and audit the new wall AND its price.',
      'Take the recovery: 380.0000/200000 = 0.0019000; the set: 0.0500 − 0.0019000 = 0.0481000.',
      'Compute the new wall: reload yields at 380.0000 — a raise of 130.0000 over 250.0000, or +52%.',
      'Now, the price: fracture sits at ε 0.25 on the register; the pre-strained specimen has 0.2000 of range left instead of the virgin 0.2500 — ductility paid for the wall.',
      'Check the honest read: a 52% yield raise for a 20% range give is the hardening trade in two numbers.',
      'Hence, strain hardening is manufactured strength — and its invoice is written in lost range.'],
      answer: 'New wall 380.0000 (+130.0000, +52%); range 0.2500 → 0.2000; the trade is explicit.' },
    { kind: 'example', title: 'The formed-strip springback (the manufacturer\u2019s ledger)', steps: [
      'Split: a strip is bent to ε 0.0500 around a die and released — how much does it open back up?',
      'Take the bend state: σ 380.0000 at ε 0.0500 (the register\u2019s hardening table).',
      'Compute the recovery: 380.0000/200000 = 0.0019000 — the strip\u2019s elastic un-bend.',
      'Now, the share: 0.0019000/0.0500 × 100 = 3.8000% springback; the strip keeps 0.0481000 of the imposed bend.',
      'Check the die read: to land a finished bend of 0.0500, the die must impose 0.0500 + recovery — the overbend is the recovery translated to geometry.',
      'Hence, springback is the unload ledger wearing a die: 3.8000% returned, 0.0481000 residual — every forming operation prices it.'],
      answer: 'Springback 3.8000% of the bend; residual strain 0.0481000; the die overbends by the recovery.' },
    { kind: 'example', title: 'The fatigue amplitude audit', steps: [
      'Split: three amplitudes against the register\u2019s knee.',
      'Take the knee: Se ≈ 0.5 × 400.0000 = 200.0000 MPa.',
      'Compute the verdicts: ±150 under the knee — infinite life; ±180 under — infinite life with 20.0000 MPa of headroom; ±210 over — finite life, the 10⁵-cycle district.',
      'Now, the sign trap: all three amplitudes swing − to + every cycle; comparing the PEAK (210) against yield (250) and calling it safe is the classic fatigue error — the knee, not yield, decides.',
      'Check the aluminum row: the same amplitudes on aluminum buy NO forever at any level — the census declines past every N.',
      'Hence, the audit is one comparison per amplitude against 200.0000 — and one honest no-knee note for the aluminum rows.'],
      answer: '±150 and ±180 survive (20.0000 MPa headroom at 180); ±210 fails at finite life; aluminum never shelters.' },
    { kind: 'quiz', title: 'Check the ledger', items: [
      { q: 'Loaded to (ε 0.0200, σ 330.0000) and unloaded: the specimen\u2019s permanent set is',
        options: ['0.0200 — plastic strain never changes', '0.0183500', '0.0016500', '0.0216500', 'zero — unloading restores everything'],
        answer: 1,
        explain: 'Set = load strain − recovery = 0.0200 − 330.0000/200000 = 0.0200 − 0.0016500 = 0.0183500. Option C is the recovery itself, option D adds instead of subtracts, option E denies the plastic half.' },
      { q: 'Reload the unloaded specimen. Where does it yield again?',
        options: ['at the old yield 250.0000 — the wall never moves', 'at the plateau level, 250.0000', 'at the ultimate 400.0000 immediately', 'at 330.0000 — the unload stress, the raised wall', 'it will not yield until fracture'],
        answer: 3,
        explain: 'The reload climbs the unload line and yields at its top: the new proportional limit equals the unload stress, 330.0000 — a raise of 80.0000 over the old wall. That raise is strain hardening, defined by the specimen\u2019s own history.' },
      { q: 'The register steel\u2019s endurance limit (the fatigue knee) prices at about',
        options: ['400.0000 MPa', '200.0000 MPa', '150.0000 MPa', '250.0000 MPa', 'no knee — like aluminum'],
        answer: 1,
        explain: 'Se ≈ 0.5 σ_u = 0.5 × 400.0000 = 200.0000 MPa for the ductile-steel register. Option A is the ultimate itself, option D the yield; option E denies the steel knee that aluminum lacks.' },
      { q: 'Working stress 150 MPa on the register: the factor of safety ON YIELD is',
        options: ['2.6667', '1.6667', '1.5000', '1.2500', '3.0000'],
        answer: 1,
        explain: 'n_y = 250.0000/150 = 1.6667. Option A is the OTHER ratio — on the ultimate (400.0000/150) — the pair every elastic design states; option C divides 150/100, a nonsense reference.' },
      { q: 'Which material carries NO endurance-limit knee — no stress amplitude that survives forever?',
        options: ['low-carbon structural steel', 'quenched-and-tempered alloy steel', 'wrought iron', 'aluminum alloys', 'the register steel'],
        answer: 3,
        explain: 'Steels curve to a knee at Se and flatten; aluminum alloys keep declining past 10⁷, 10⁸ cycles — every amplitude eventually fails, so fatigue design becomes life-budgeting with inspection schedules instead of threshold-keeping.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A specimen unloads from σ = 330.0000 MPa. Compute the elastic recovery (E = 200000 MPa).',
          solution: ['Split: the parallel-line division.',
            'Take recovery = σ_unload/E.',
            'Compute 330.0000/200000 = 0.0016500.',
            'Check: the same slope that seated E in 2.2 computes the return leg — no new data.',
            'Hence, recovery 0.0016500, whatever the loading history above it.'],
          answer: 'Recovery = 0.0016500.' },
        { q: 'The pinned cycle on the 50 mm gauge: express the 0.0200 load strain as gauge deltas and verify the ledger closes.',
          solution: ['Split: two multiplications, one addition.',
            'Take total Δ = 0.0200 × 50 = 1.0000 mm.',
            'Compute the elastic delta: 0.0016500 × 50 = 0.0825 mm.',
            'Now, the plastic delta: 0.0183500 × 50 = 0.9175 mm.',
            'Check the close: 0.0825 + 0.9175 = 1.0000 mm — the ledger balances to the tenth of a millimeter.',
            'Hence, the split is machine-visible: under a millimeter of gauge stretch, 0.9175 mm stays.'],
          answer: 'Δ_el 0.0825 mm + Δ_pl 0.9175 mm = 1.0000 mm — closed.' },
        { q: 'The register steel works at 150 MPa. State both safety ratios and name the fear each one answers.',
          solution: ['Split: two references, two ratios.',
            'Take the yield ratio: 250.0000/150 = 1.6667.',
            'Compute the ultimate ratio: 400.0000/150 = 2.6667.',
            'Now, the names: 1.6667 answers PERMANENT DEFORMATION (a bracket that yielded no longer fits); 2.6667 answers RUPTURE (the reserve before fracture).',
            'Check the binding read: whichever ratio the spec sets, the smaller one (1.6667) governs everyday service.',
            'Hence, both ratios stated — the everyday margin and the catastrophe margin.'],
          answer: 'n_y = 1.6667 (deformation); n_u = 2.6667 (rupture).' },
      ] },
      { level: 'L2', questions: [
        { q: 'The unload variant: loaded to ε 0.0500 (σ 380.0000), then unloaded. Compute recovery, permanent set, and the plastic delta on the 50 mm gauge.',
          solution: ['Split: the ledger at the deeper point.',
            'Take recovery = 380.0000/200000 = 0.0019000.',
            'Compute set = 0.0500 − 0.0019000 = 0.0481000.',
            'Now, the gauge: plastic Δ = 0.0481000 × 50 = 2.4050 mm — a visible 2.4 mm bend that stays.',
            'Check the elastic delta: 0.0019000 × 50 = 0.0950 mm returns.',
            'Hence, recovery 0.0019000, set 0.0481000, plastic delta 2.4050 mm.'],
          answer: 'Recovery 0.0019000; set 0.0481000; plastic Δ 2.4050 mm.',
          figures: [{ caption: 'The unload-variant ladder: load (0.0500, 380.0000) → recovery 0.0019000 → set 0.0481000 → plastic delta 2.4050 mm.', svg: somGS1() }] },
        { q: 'The re-yield census: unload from (0.0500, 380.0000) and reload. State the new proportional limit, the raise over the old wall, and the ductility price.',
          solution: ['Split: the wall, the raise, the invoice.',
            'Take the new wall: σ* = 380.0000 — the reload yields where the unload began.',
            'Compute the raise: 380.0000 − 250.0000 = 130.0000 MPa = 130/250 × 100 = 52%.',
            'Now, the price: range to fracture 0.2500 − 0.0500 = 0.2000 remains of the virgin 0.2500.',
            'Check the trade: +52% strength for −20% range — the hardening ledger\u2019s honest two-line invoice.',
            'Hence, the wall stands at 380.0000 (+52%); the range paid 20%.'],
          answer: 'New wall 380.0000; raise 130.0000 (+52%); range 0.2500 → 0.2000.' },
        { q: 'Derive the register steel\u2019s endurance limit and audit ±150 and ±220 against it.',
          solution: ['Split: the heuristic, then the verdicts.',
            'Take Se ≈ 0.5 × σ_u = 0.5 × 400.0000.',
            'Compute Se = 200.0000 MPa.',
            'Now, the audit: ±150 < 200.0000 — survives indefinitely; ±220 > 200.0000 — finite life.',
            'Check the headroom at ±150: 50.0000 MPa under the knee, a 25% cushion.',
            'Hence, Se = 200.0000; ±150 shelters, ±220 spends life.'],
          answer: 'Se = 200.0000 MPa; ±150 survives (25% cushion), ±220 fails at finite life.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The fatigue amplitude census: price ±180 and ±210 against the knee, with the headroom or deficit named.',
          solution: ['Split: two amplitudes, two sides of the knee.',
            'Take ±180: 200.0000 − 180 = 20.0000 under the knee — headroom 20/200 = 10.0000%.',
            'Compute ±210: 210 − 200.0000 = 10.0000 over — a 5% excursion into finite life.',
            'Now, the honest note: 10% headroom is thin in service (corrosion pits and notches erode it); 5% over means the part is SPENDING its life every cycle.',
            'Check the aluminum row: the same amplitudes buy no forever anywhere — life budgets, not thresholds.',
            'Hence, ±180 survives on 10.0000% headroom; ±210 fails at finite life; aluminum never shelters.'],
          answer: '±180 survives on 10.0000% headroom; ±210 fails at finite life.',
          figures: [{ caption: 'The fatigue amplitude census: ±150 and ±180 under the 200.0000 knee, ±210 and ±220 over it; aluminum owns no knee.', svg: somGS2() }] },
        { q: 'The formed-strip springback: bent to ε 0.0500 (σ 380.0000) and released. Compute the springback share and the residual strain.',
          solution: ['Split: the recovery share of the imposed bend.',
            'Take recovery = 380.0000/200000 = 0.0019000.',
            'Compute the share: 0.0019000/0.0500 × 100 = 3.8000%.',
            'Now, the residual: 0.0500 − 0.0019000 = 0.0481000 — the bend that stays.',
            'Check the die consequence: the die overbends by the recovery\u2019s geometric equivalent, and the finished strip carries residual stresses from the non-uniform bend (the named territory).',
            'Hence, springback 3.8000%, residual 0.0481000.'],
          answer: 'Springback 3.8000%; residual strain 0.0481000.' },
      ] },
      { level: 'L4', questions: [
        { q: 'A crankshaft service load cycles at ±180 MPa. Compute the headroom to the register\u2019s knee, and state what erodes it in real service.',
          solution: ['Split: the arithmetic, then the honesty.',
            'Take the knee: Se = 200.0000 MPa.',
            'Compute the headroom: 200.0000 − 180 = 20.0000 MPa, a 10.0000% cushion.',
            'Now, the erosion list: corrosion pits, machining scratches, weld toes and keyways act as notches — local stress concentrations can pull the local amplitude above the knee even when the nominal sits under it.',
            'Check the consequence: thin headroom + a notch = the crack starts locally while the report says safe — design margins exist for the notch, not the average.',
            'Hence, 20.0000 MPa (10.0000%) — real margins eat it; surfaces and fillets keep it.'],
          answer: 'Headroom 20.0000 MPa (10.0000%); notches and surface defects erode it — design for the local read.' },
        { q: 'A wire is bent sharply once and stays bent; the same wire bent back and forth through the same arc snaps after tens of bends. Explain BOTH behaviors with the unload ledger and the knee.',
          solution: ['Split: one cycle past yield vs many cycles inside (or near) the elastic zone.',
            'Take the single bend: the imposed strain is far past 0.0200-scale — the wire takes a large permanent set and stays; the unload ledger leaves most of the bend as set.',
            'Now, the cycling: each back-and-forth bend drives the surface strain WELL beyond the elastic zone — effectively a low-cycle fatigue program at huge amplitudes.',
            'Compute the register\u2019s echo: amplitudes above Se = 200.0000 spend finite life; amplitudes past yield spend it faster still — crack initiation comes early and grows each cycle.',
            'Check the count: tens of bends at strains far past yield is exactly the 10³-10⁴-cycle district of the S-N census.',
            'Hence, one bend banks a permanent set; repeated bends spend finite life at over-knee amplitudes — the ledger and the knee together.'],
          answer: 'One bend: set dominates, the wire stays. Repeated bends: over-knee cycling at huge amplitude — finite life, spent in tens of cycles.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The aluminum essay: what does the missing knee mean for an aircraft designer, and what replaces the steel threshold in aluminum fatigue practice?',
          solution: ['Split: the census fact, the design consequence, the replacement discipline.',
            'Take the fact: aluminum\u2019s S-N line declines past 10⁷, 10⁸ cycles — NO amplitude is forever-safe.',
            'Now, the consequence: threshold design (keep under Se, forget) is IMPOSSIBLE for aluminum; every cyclically-loaded aluminum part carries a finite life budget from day one.',
            'Compute the register contrast: the steel member at ±150 is closed; the aluminum member at the same ±150 has a finite N that must be counted.',
            'Take the replacement: life-budgeting — certified service hours, mandatory inspection intervals, crack-growth monitoring, and retirement before the budget empties; the inspection schedule IS the design.',
            'Check the fleet echo: aircraft aluminum structures are inspected on hours-and-cycles schedules precisely because no knee exists — the discipline is the answer to a missing asymptote.',
            'Hence, aluminum buys lightweight and pays with scheduled inspections — the no-knee census made operational.'],
          answer: 'No forever-stress exists: aluminum fatigue design is life-budgeting — certified hours, inspection intervals, retirement plans — instead of the steel threshold.' },
        { q: 'The named-territory essay: residual stresses and the Bauschinger effect — why does the parallel-line ledger tell the truth but not the WHOLE truth about unloaded parts?',
          solution: ['Split: what the ledger captures, what it misses, why it still stands.',
            'Take what it captures: the parallel unload line is the RELIABLE core — total strain splits into recovery and set exactly as computed; the pinned cycles audit it to four decimals.',
            'Now, what it misses (uniform reading): RESIDUAL STRESSES — the elastic recovery acts on a permanently reshaped body, so even the unloaded part carries self-equilibrated internal stress: tension in one zone, compression in another, invisible to the scales and ready to warp a machined surface.',
            'Take the direction subtlety: BAUSCHINGER — hardening is direction-proud; steel raised to a 380.0000 wall in tension yields EARLIER in compression than 380.0000 suggests — the parallel-line symmetry is an approximation the plastic-deep analysis corrects.',
            'Check the honest standing: the ledger prices STRAIN history truthfully; residual stress and Bauschinger price the STRESS FIELD and its direction — deeper maps the book walks in ch.3+ and machine design.',
            'So, the close: use the ledger for what it prices, and name what it defers — the marks of a book that refuses to assert what it has not earned.'],
          answer: 'The ledger prices strain truthfully (recovery + set, pinned); residual stresses and Bauschinger price the locked stress field and its direction-sensitivity — named here, computed in the chapters ahead.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The evidence essay: why do metals unload along a line PARALLEL to the original elastic slope? State the observational evidence, the mechanism behind it, and the design assumption the parallelism licenses.',
          solution: ['Split: the evidence, the mechanism, the license.',
            'Take the evidence: unload from ANY hardening point — (0.02, 330), (0.05, 380), (0.10, 395) — and the release path overlays a line of the same slope as the virgin elastic leg, to measurement precision; the recovery is always σ_unload/E within a percent or two.',
            'Now, the mechanism: elastic response is bond-stretch, and dislocation rearrangement during plastic flow does not change the INTERATOMIC stiffness that carries small elastic strains; the lattice\u2019s spring constant survives the hardening.',
            'Check the failure cases that prove the rule: unload at large strain with temperature transients or viscoelastic (polymer) behavior and the parallelism blurs — the law is metal-elastic, not universal; the Bauschinger subtlety shows the SYMMETRY of the line is the approximation.',
            'Take the license: because the path is parallel, the ENTIRE unload ledger is computable from one constant — recovery = σ/E, set = load − recovery, the gauge deltas, the springback share, the reload wall — the design arithmetic of this chapter.',
            'So, the close: parallelism turns an instrument-heavy mystery into a two-line calculation, which is precisely why a chapter can price it in four decimals and license the elastic design posture on top of it.'],
          answer: 'Unloading retraces the virgin slope because bond stiffness survives plastic history; the evidence is the overlay at every unload point, the license is a computable ledger — and its named limits (Bauschinger\u2019s asymmetry, non-metals) mark where the approximation ends.' },
      ] },
    ] },
    { kind: 'callout', tone: 'historical', title: 'Wöhler\u2019s axles and the birth of the S-N curve', text: 'In the 1840s railway axles failed at loads a static calculation called safe — the 1842 Versailles railway disaster, an axle gone at speed, killed over fifty passengers and made fatigue a national question. Between 1858 and 1870 August Wöhler, working for the Prussian railways, built the first rotating-bending machines — axles loaded by bending while spinning — and drew the first S-N curves: amplitude against cycles to failure. He found the steel knee and named the stress under which axles survive indefinitely, the endurance limit. Every fatigue audit in this lesson — the 200.0000 MPa knee, the ±150 verdict, the aluminum no-knee honesty — is Wöhler\u2019s census wearing modern units.' },
    { kind: 'para', text: 'The chapter closes here, and the arc is complete. Lesson 2.1 drew the diagram honestly; 2.2 reduced its elastic zone to three constants and one identity; 2.3 walked the laboratory that measures all of it; and this lesson priced what the load\u2019s work leaves behind — the return, the set, the raised wall, the knee, and the two margins that keep a design inside the elastic zone where tomorrow behaves like today. Chapter 3 takes the next step: from the SPECIMEN\u2019S diagram to the MEMBER — axial members, real geometry, real loads — where the delta = εL arithmetic of 2.2 becomes the design formula δ = PL/AE and the ledger learned here prices every tie, rod and column on the shelf ahead.' },
  ],
}


export const chapter2: Chapter = {
  number: 2,
  slug: 'strain-and-the-elastic-constants',
  title: 'Strain and the Elastic Constants',
  summary:
    'Normal strain under axial loading; the stress-strain diagram for ductile and brittle materials read on a real test — proportional limit, yield, strain hardening, necking, true stress and true strain; Hooke\u2019s law, the modulus E, Poisson\u2019s ratio and the shear modulus with the relation among them; the universal testing machine, hardness and impact testing as the laboratory census; elastic versus plastic behaviour and fatigue named.',
  status: 'complete',
  lessons: [lessonSom201, lessonSom202, lessonSom203, lessonSom204],
  plannedLessons: [],
}
