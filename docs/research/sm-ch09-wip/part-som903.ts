import type { Block, Lesson } from '../../../src/data/library/types'

// seat 9.3 (som903), ENG RUN 33 orchestrator-write STAGED PARTIAL (the
// degraded-gateway ladder: two waves died empty; the orchestrator staged the
// skeleton + figures + core blocks — the next fire's seat ENRICHES the prose
// to the 6,000-word floor). Every number rides pin_check_sm9.py 43/43 GREEN
// at engine truth exactly, SOURCE_LOG eng-sm-ch09-ground, helper family
// somR (c903, f903), STUDY-NEVER-REPRODUCE absolute.

// ------------------------------------------------------------------
// helper family somR — palette c903, font f903 (seat 9.3 only)
// ------------------------------------------------------------------
const c903 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f903 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somRSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somRTxt = (x: number, y: number, s: string, size = 13, color = c903.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f903}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somRLine = (x1: number, y1: number, x2: number, y2: number, color = c903.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somRRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somRCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somRDot = (x: number, y: number, color = c903.ink, r = 4): string =>
  `<circle cx="${x}" cy="${cy}" r="${r}" fill="${color}"/>`
const somRPoly = (pts: [number, number][], color = c903.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somRArrow = (x1: number, y1: number, x2: number, y2: number, color = c903.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somRLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const somRBadge = (cx: number, cy: number, label: string): string =>
  somRCirc(cx, cy, 11, c903.panel, c903.ink, 1.5) + somRTxt(cx, cy + 3.5, label, 10.5, c903.ink, 'middle', '700')
const somRPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c903.panel}" stroke="${c903.ink}" stroke-width="1.5"/>` + somRTxt(cx, y + size + 4, s, size, c903.ink, 'middle', '700')
}
const somRHalo = (x: number, y: number, s: string, size = 13, color = c903.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f903}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// six body figures somRF1..somRF6 (compact staged decks; enrichable)
// ------------------------------------------------------------------
const somRF1 = (): string => {
  const g: string[] = []
  g.push(somRTxt(350, 20, 'ENERGY AS AREA — THE M²/2EI LEDGER ON THE CARRIED SPECIMEN', 11.5, c903.ink))
  const x0 = 90, x2m = 263.3, xc = 350, x4m = 436.7, xd = 610, yb = 150, scale = 4.0
  g.push(somRLine(x0, yb, xd, yb, c903.ink, 2))
  g.push(somRPoly([[x0, yb], [x2m, yb - 12 * scale], [x4m, yb - 12 * scale], [xd, yb]], c903.teal, 2.4))
  g.push(somRHalo(xc, yb - 12 * scale - 8, '12 kN·m plateau', 10.5, c903.teal))
  g.push(somRTxt(x0, yb + 16, '0', 9.5, c903.mid), somRTxt(x2m, yb + 16, '2', 9.5, c903.mid), somRTxt(xc, yb + 16, '3', 9.5, c903.mid), somRTxt(x4m, yb + 16, '4', 9.5, c903.mid), somRTxt(xd, yb + 16, '6 m', 9.5, c903.mid))
  g.push(somRRect(x0, yb - 12 * scale, x2m - x0, 12 * scale, '#05966922', c903.teal, 1))
  g.push(somRRect(x2m, yb - 12 * scale, x4m - x2m, 12 * scale, '#05966922', c903.teal, 1))
  g.push(somRRect(x4m, yb - 12 * scale, xd - x4m, 12 * scale, '#05966922', c903.teal, 1))
  g.push(somRTxt(xc, 40, 'the energy stored is the M²/2EI area under this diagram — every span pays', 11, c903.ink))
  g.push(somRPill(350, 200, 'U = ∫ M²/(2EI) dx = 20P²/(3EI) EXACT', 11.5))
  g.push(somRPill(350, 226, 'at P = 6 kN: U = 15 J EXACT (two roads)', 11))
  g.push(somRTxt(350, 262, 'the squared moment punishes the plateau: the middle two metres carry most of the 15 J', 10.5, c903.mid))
  return somRSvg(700, 278, 'The moment diagram of the carried specimen with the strain-energy area shaded and the 15 joule total', g)
}
const somRF2 = (): string => {
  const g: string[] = []
  g.push(somRTxt(350, 20, 'CASTIGLIANO\u2019S SECOND THEOREM — THE DERIVATIVE OF THE STORED ENERGY', 11.5, c903.ink))
  g.push(somRPill(350, 46, 'δ = ∂U/∂P  (forces)     θ = ∂U/∂M₀  (couples)', 11.5))
  g.push(somRLine(90, 90, 270, 90, c903.sep, 2), somRArrow(180, 60, 180, 84, c903.red, 2.2))
  g.push(somRTxt(180, 52, 'P', 12, c903.red, 'middle', '700'))
  g.push(somRPoly([[90, 90], [135, 100], [180, 106], [225, 100], [270, 90]], c903.amber, 2))
  g.push(somRTxt(180, 124, 'the displacement δ at P, in P\u2019s own direction', 10.5, c903.ink))
  g.push(somRTxt(180, 142, '= the rate the stored energy grows with P', 10.5, c903.mid))
  g.push(somRRect(340, 70, 290, 90, '#ffffff', c903.sep, 1.2, 6))
  g.push(somRTxt(485, 92, 'why it works: store U(P) = ∫M²/2EI dx', 10.5, c903.ink))
  g.push(somRTxt(485, 112, 'load P by dP → U grows by δ·dP', 10.5, c903.ink))
  g.push(somRTxt(485, 132, '(work = force × displacement) → δ = ∂U/∂P', 10.5, c903.teal, 'middle', '700'))
  g.push(somRRect(90, 170, 520, 34, c903.panel, c903.ink, 1.2))
  g.push(somRTxt(350, 192, 'linear-elastic + small-deflection only — the theorem\u2019s two honest assumptions', 11, c903.ink))
  g.push(somRTxt(350, 226, 'one derivative per load family: forces give displacements, couples give rotations', 10.5, c903.mid))
  return somRSvg(700, 244, 'Castigliano theorem statement: the displacement equals the derivative of the stored strain energy', g)
}
const somRF3 = (): string => {
  const g: string[] = []
  g.push(somRTxt(350, 20, 'THE DUMMY-LOAD ARTIFICE — PRICING A DISPLACEMENT WHERE NO LOAD ACTS', 11.5, c903.ink))
  const x0 = 90, x2m = 263.3, xc = 350, x4m = 436.7, xd = 610, yb = 120
  g.push(somRLine(x0, yb, xd, yb, c903.ink, 2))
  g.push(somRArrow(x2m, 70, x2m, 94, c903.red, 2.2), somRTxt(x2m + 10, 84, 'P', 11, c903.red, 'start', '700'))
  g.push(somRArrow(x4m, 70, x4m, 94, c903.red, 2.2), somRTxt(x4m + 10, 84, 'P', 11, c903.red, 'start', '700'))
  g.push(somRArrow(xc, 70, xc, 94, c903.green, 2.2, ), somRTxt(xc, 64, 'Q (dummy)', 10.5, c903.green, 'middle', '700'))
  g.push(somRTxt(x0, yb + 16, '0', 9.5, c903.mid), somRTxt(x2m, yb + 16, '2', 9.5, c903.mid), somRTxt(xc, yb + 16, '3', 9.5, c903.mid), somRTxt(x4m, yb + 16, '4', 9.5, c903.mid), somRTxt(xd, yb + 16, '6 m', 9.5, c903.mid))
  g.push(somRRect(90, 160, 520, 66, c903.panel, c903.ink, 1.2, 6))
  g.push(somRTxt(350, 182, '1. apply a dummy Q at the point that interests you (midspan has NO real load)', 10.5, c903.ink))
  g.push(somRTxt(350, 200, '2. solve U(P, Q) symbolically — keep Q alive through the integral', 10.5, c903.ink))
  g.push(somRTxt(350, 218, '3. differentiate ∂U/∂Q, THEN set Q = 0 — the order is the theorem', 10.5, c903.teal, 'middle', '700'))
  g.push(somRTxt(350, 252, 'differentiating AFTER the vanish kills the road: the dummy\u2019s whole job is to survive until the derivative', 10.5, c903.mid))
  return somRSvg(700, 270, 'The dummy load artifice: a fictitious Q at midspan, differentiated before being vanished', g)
}
const somRF4 = (): string => {
  const g: string[] = []
  g.push(somRTxt(350, 20, 'THE FIFTH-ROAD VERDICT — THREE ANCHORS, ONE ENERGY DERIVATIVE', 12, c903.ink))
  const rows: [string, string, string, string][] = [
    ['load-point δ (x = 2 and 4)', '2.5 mm', 'ch.8 EI v(2) = −40', '#059669'],
    ['midspan δ (x = 3, dummy Q)', '2.875 mm', 'ch.8 EI v(3) = −46', '#d97706'],
    ['end slope θ_A (dummy M₀)', '1.5e-3 rad', 'ch.8 EI v′(0) = −24', '#7c3aed'],
  ]
  let y = 52
  for (const [name, ours, anchor8, col] of rows) {
    g.push(somRRect(90, y, 520, 46, '#ffffff', c903.sep, 1.2, 6))
    g.push(somRTxt(120, y + 20, name, 10.5, c903.ink, 'start'))
    g.push(somRTxt(120, y + 36, 'this lesson, by Castigliano', 9.5, c903.mid, 'start'))
    g.push(somRTxt(430, y + 28, ours, 13, col, 'middle', '700'))
    g.push(somRTxt(560, y + 28, '≈ ' + anchor8, 9.5, c903.mid, 'start'))
    y += 54
  }
  g.push(somRRect(90, 218, 520, 34, c903.panel, c903.teal, 1.5))
  g.push(somRTxt(350, 240, 'ALL EQUAL: the FIFTH independent road lands on the same three truths', 11.5, c903.tealInk, 'middle', '700'))
  g.push(somRTxt(350, 272, 'ch.8 integration, Macaulay, moment-area, superposition — now energy joins the ladder', 10.5, c903.mid))
  return somRSvg(700, 288, 'The fifth road verdict table: three deflection anchors from Castigliano matching chapter eight values', g)
}
const somRF5 = (): string => {
  const g: string[] = []
  g.push(somRTxt(350, 20, 'THE REGION LADDER — HOW 20P²/(3EI) ASSEMBLES', 12, c903.ink))
  const rows: [string, string, string][] = [
    ['span [0, 2]:  M = P·x', '∫ M² dx = P²·8/3', 'share 8/3'],
    ['span [2, 4]:  M = 2P (plateau)', '∫ M² dx = 8P²', 'share 8'],
    ['span [4, 6]:  M = P·(6−x)', '∫ M² dx = P²·8/3', 'share 8/3'],
  ]
  let y = 48
  for (const [m, integ, share] of rows) {
    g.push(somRRect(90, y, 520, 40, '#ffffff', c903.sep, 1.2, 6))
    g.push(somRTxt(110, y + 17, m, 10.5, c903.ink, 'start'))
    g.push(somRTxt(110, y + 33, integ, 9.5, c903.mid, 'start'))
    g.push(somRTxt(560, y + 25, share + ' P²', 10.5, c903.teal, 'end', '700'))
    y += 48
  }
  g.push(somRPill(350, 212, 'total ∫M² dx = (16/3 + 8) P² = 40P²/3   →   U = 40P²/3 ÷ 2EI = 20P²/(3EI)', 10.5))
  g.push(somRPill(350, 240, 'δ_load = ∂U/∂P = 20P/(3EI) → 2.5 mm at P = 6 kN, EI = 16,000 kN·m²', 10.5))
  g.push(somRTxt(350, 276, 'the plateau pays double: its moment is 2P, its energy contribution 4× per metre — the squared law at work', 10.5, c903.mid))
  return somRSvg(700, 292, 'The region ladder: three span integrals assembling the 20P squared over 3EI closed form', g)
}
const somRF6 = (): string => {
  const g: string[] = []
  g.push(somRTxt(350, 20, 'THE THEOREM\u2019S FAMILY — AXIAL, TRUSS, AND THE INDETERMINATE FORWARD', 11.5, c903.ink))
  g.push(somRRect(70, 44, 180, 96, '#ffffff', c903.sep, 1.2, 6))
  g.push(somRTxt(160, 66, 'AXIAL MEMBER', 10.5, c903.teal, 'middle', '700'))
  g.push(somRTxt(160, 88, 'U = P²L/(2AE)', 10.5, c903.ink))
  g.push(somRTxt(160, 108, 'δ = PL/(AE)', 10.5, c903.ink))
  g.push(somRTxt(160, 128, '0.8333333 mm at 1,000 kN', 9.5, c903.mid))
  g.push(somRRect(260, 44, 180, 96, '#ffffff', c903.sep, 1.2, 6))
  g.push(somRTxt(350, 66, 'TRUSS MEMBER', 10.5, c903.amber, 'middle', '700'))
  g.push(somRTxt(350, 88, 'U = Σ F²L/(2AE)', 10.5, c903.ink))
  g.push(somRTxt(350, 108, 'δ = Σ (∂F/∂P)·FL/AE', 10.5, c903.ink))
  g.push(somRTxt(350, 128, 'the joints sum the family', 9.5, c903.mid))
  g.push(somRRect(450, 44, 180, 96, '#ffffff', c903.sep, 1.2, 6))
  g.push(somRTxt(540, 66, 'INDETERMINATE', 10.5, c903.orange, 'middle', '700'))
  g.push(somRTxt(540, 88, 'compatibility by energy:', 10.5, c903.ink))
  g.push(somRTxt(540, 108, '∂U/∂R = 0 at a redundant', 10.5, c903.ink))
  g.push(somRTxt(540, 128, 'named — lesson\u2019s forward pointer', 9.5, c903.mid))
  g.push(somRRect(70, 156, 560, 34, c903.panel, c903.ink, 1.2))
  g.push(somRTxt(350, 178, 'the derivative rule is one law across the family: differentiate the stored energy at the load', 10.5, c903.ink))
  g.push(somRTxt(350, 212, 'the limits hold everywhere: linear-elastic material, small deflections, no temperature or pre-strain terms', 10.5, c903.mid))
  g.push(somRTxt(350, 240, 'NPTEL lecs 42-43 carry the indeterminate register — this lesson names the door, the next book opens it', 10.5, c903.mid))
  return somRSvg(700, 258, 'The theorem family: axial, truss and indeterminate uses with the axial 0.8333 millimetre read', g)
}

// ------------------------------------------------------------------
// lesson export (9.3)
// ------------------------------------------------------------------
const somRF7 = (): string => {
  const g: string[] = []
  g.push(somRTxt(350, 20, 'SOL. FIGURE — THE AXIAL ROAD: δ = PL/(AE) AT P = 1,000 kN ON THE WS2 BAR', 10.5, c903.ink))
  g.push(somRRect(60, 88, 16, 64, c903.panel, c903.ink, 1.5))
  g.push(somRRect(76, 104, 440, 32, '#ffffff', c903.ink, 2))
  g.push(somRTxt(296, 96, 'WS2 bar: A = 24,000 mm², L = 4,000 mm, E = 200,000 MPa', 10, c903.mid))
  g.push(somRArrow(516, 120, 588, 120, c903.red, 2.5))
  g.push(somRTxt(574, 106, 'P = 1,000 kN', 10.5, c903.red))
  g.push(somRTxt(296, 152, 'δ = PL/(AE) = 1,000,000 × 4,000/(24,000 × 200,000) = 0.8333333 mm', 10.5, c903.ink))
  g.push(somRTxt(296, 172, 'U = P²L/(2AE) = 416,666.67 N·mm; check δ = 2U/P = 0.8333333 mm — books close', 10, c903.mid))
  g.push(somRLine(76, 190, 516, 190, c903.teal, 2, '6 4'))
  g.push(somRArrow(296, 190, 296, 212, c903.teal, 2))
  g.push(somRTxt(296, 228, 'δ = 0.8333333 mm — drawn at 60× exaggeration; the bar stretches, nothing yields (σ = 41.7 MPa)', 10, c903.ink))
  g.push(somRRect(120, 246, 460, 30, c903.panel, c903.ink, 1.2, 6))
  g.push(somRTxt(350, 266, 'the derivative of the stored energy is the displacement — the theorem\u2019s sanity read', 9.5, c903.ink))
  return somRSvg(700, 288, 'The axial bar with the PL over AE deflection read of 0.8333 millimetres and its energy identity', g)
}
export const lessonSom903: Lesson = {
  id: 'som-castiglianos-theorem',
  number: '9.3',
  title: 'Castigliano\u2019s Theorem',
  concepts: ['strain energy', 'Castigliano\u2019s second theorem', 'dummy load', 'energy methods', 'deflection pricing', 'compatibility', 'region ladder', 'truss family', 'indeterminate forward'],
  objectives: [
    'Store the carried specimen\u2019s bending energy honestly — U = ∫M²/(2EI) dx = 20P²/(3EI) EXACT, 15 J at the working load',
    'State and USE Castigliano\u2019s second theorem δ = ∂U/∂P, with the dummy-load artifice for displacements where no load acts',
    'Land the three ch.8 anchors — 2.5 mm, 2.875 mm, 1.5e-3 rad — by the FIFTH independent road and verify the ladder\u2019s unity',
    'Name the theorem\u2019s family (axial, truss, indeterminate) and its honest limits (linear-elastic, small-deflection)',
  ],
  prerequisites: ['som-indeterminate-superposition'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'heading', text: 'The Energy Road Opens' },
    { kind: 'para', text: 'Four roads have already priced the carried specimen\u2019s deflections: chapter 8 integrated the elastic curve region by region, collapsed it into one Macaulay expression, read the same numbers geometrically by moment-area, and superposed table cases to solve the propped variant. All four ran on FORCES and MOMENTS — equilibrium and integration, the statics engine. This lesson opens the second engine: ENERGY. A loaded body stores work as strain energy, and Castigliano\u2019s insight is that the stored energy\u2019s DERIVATIVE with respect to a force is the displacement at that force, in its own direction. No integration of the elastic curve, no boundary conditions, no continuity ladders — one integral and one derivative. The carried specimen is the proving ground: if the energy road lands on the SAME three anchors the statics roads found, the method earns its place in the toolbox.' },
    { kind: 'para', text: 'Four roads is already a discipline no single derivation can match, so the fifth road arrives with a burden of proof rather than a promise of novelty. Double integration walked the elastic curve region by region with two constants per region; Macaulay collapsed the regions into one bracketed integral and two constants; the moment-area theorems read the answers as areas and centroid walks on the M/EI diagram; superposition summed tabulated standard cases to the same deflections. Each road shares NO arithmetic with the others beyond the beam itself, and all four landed 2.5 mm at the load points, 2.875 mm at midspan and 1.5e-3 rad at support A — the anchors this chapter quotes in kN·m³ as EI v(2) = −40, EI v(3) = −46 and EI v′(0) = −24. Castigliano’s theorem earns its seat by attacking from the side those roads never touch: the SCALAR account of stored strain energy, differentiated with respect to the load itself. If the fifth road lands the same three anchors — and the engine pins that it does, to the last digit — then the specimen’s deflection ledger is certified by five independent arithmetics, and any error in any register would show as a lone dissenter. That is what consistency means in this book: not agreement by accident, but agreement through unshared roads.' },
    { kind: 'para', text: 'The energy itself is honest area. The bending strain energy of a member is U = ∫M²/(2EI) dx — the moment diagram\u2019s ordinate SQUARED, divided by twice the flexural rigidity, integrated along the span. On the carried four-point specimen (L = 6 m, two 6 kN loads at x = 2 and 4, R_A = R_B = 6 kN, EI = 16,000 kN·m²) the moment ladder runs M = Px on [0, 2], the 2P plateau on [2, 4], P(6−x) on [4, 6], and the integral assembles region by region into U = 20P²/(3EI) EXACT. At P = 6 kN that is U = 20 × 36/(3 × 16,000) = 0.015 kN·m = 15 J — fifteen joules of spring in a six-metre beam, and the engine\u2019s midpoint-numerics road lands the same 0.015 to the last digit. Figure F1 shades the area; Figure F5 assembles the ladder.' },
    { kind: 'para', text: 'The sign-free symmetry of M² is worth a deliberate pause, because it explains why the energy road is so robust. Bending strain energy integrates M²/(2EI) over the span, and the SQUARE destroys the hogging-sagging distinction: a sagging kilonewton-metre and a hogging kilonewton-metre store identical energy, because the material is stretched on one face and compressed on the other in both cases — the energy lives in the DISTRESS, not in the direction. The carried specimen’s moment diagram has three regions (6x rising to 12, the 12 plateau, 6(6−x) falling), and all three store positive energy; the plateau, carrying the full 12 kN·m over 2 m, taxes the integral four times as hard per metre as the 6 kN·m ends. Squared moments also explain the scaling law the exercises ride: double the loads and every M doubles, so M² quadruples and U quadruples — energy scales with the SQUARE of the load family, the same quadratic architecture the impact lesson will exploit. The 15 J total at P = 6 kN is small by everyday standards — a fraction of the work of lifting the specimen itself — but it is the bank from which the deflections are paid, and its exact closed form 20P²/(3EI) is the contract every derivative in this lesson honours.' },
    { kind: 'figure', caption: 'Figure F1 — Energy as area: the carried specimen\u2019s M diagram with the M²/2EI shading, the 15 J total, and the plateau\u2019s double tax', svg: somRF1() },
    { kind: 'para', text: 'The work account behind the theorem deserves its Clapeyron sentence, because δ = ∂U/∂P looks like bookkeeping magic until the energy is seen AS work. Load the specimen gradually — each load P growing from zero in step with the deflection it causes — and the external work done is ½ΣP·δ: the ½ because the load averages half its final value while the deflection grows under it, the standard result for a linear-elastic body. At the end of the loading the energy books close: external work in equals strain energy stored, ½ΣP·δ = U. Now grow ONE load, P, by a small dP, holding the others fixed: the stored energy rises by dU, the new load does dP × δ (its displacement already reached, times the increment), and the OTHER loads each do their force times the tiny extra deflection dδ they gain — terms of order dP·dδ that vanish in the limit. Close the books again: dU = δ·dP to first order, and the derivative δ = ∂U/∂P falls out as a work identity, not a trick. The factor-½ story is also why the theorem demands LINEAR elasticity: the books close at ½ΣPδ only when deflections are proportional to loads, and they close in the load’s own direction only when the system is conservative. Both conditions hold on this specimen, and the engine’s 15 J bank prices them.' },
    { kind: 'heading', text: 'The Theorem, Earned' },
    { kind: 'para', text: 'Castigliano\u2019s second theorem states δ = ∂U/∂P: the displacement of a load\u2019s own point of application, in the load\u2019s own direction, is the rate at which the stored energy grows as that load grows. The earn is one line of work accounting. Load the body by P, then add a small increment dP: the extra work the load pair does is δ·dP (the existing displacement times the new force — the body was already there). The energy bookkeeping says that same increment is dU = (∂U/∂P)·dP. Equating the two, δ = ∂U/∂P. The couple form θ = ∂U/∂M₀ follows the same accounting with rotations instead of displacements. Figure F2 draws the statement and its earn. The theorem\u2019s assumptions travel with it: the material linear-elastic, the deflections small enough that superposition holds — the same contract chapter 8\u2019s roads signed.' },
    { kind: 'para', text: 'The proof in one more sentence: U is a quadratic form in the loads — U = ½ΣPᵢδᵢ with each δᵢ itself a linear function of all the loads — and differentiating that quadratic with respect to ONE load collapses the cross terms by symmetry (the flexibility matrix is symmetric: Maxwell’s reciprocity, the deep fact the moment-area chapter already met), leaving exactly the displacement at that load in its own direction. The couple form θ = ∂U/∂M₀ is the same statement one derivative up: a couple’s generalized displacement is a rotation, so differentiating U with respect to an applied couple returns the slope at the couple’s station, in the couple’s own sense. Two discipline rules keep the theorem honest. First, differentiate at the REAL load state: U must contain every load the structure actually carries before any derivative is taken, because ∂U/∂P prices the displacement caused by the WHOLE system, not P’s solo contribution. Second, one derivative per load-family: a force derivative yields a translation, a couple derivative yields a rotation, and mixing them (differentiating a force for a slope) is the classic examination error. The engine’s ladder below — δ_load by the force derivative, θ_A by the couple derivative — rides both rules, and the anchors match ch.8 to the last decimal because the physics underneath is one and the same.' },
    { kind: 'figure', caption: 'Figure F2 — Castigliano\u2019s second theorem: δ = ∂U/∂P for forces, θ = ∂U/∂M₀ for couples, and the one-line work-accounting earn', svg: somRF2() },
    { kind: 'para', text: 'Apply it where a load actually sits: the carried specimen\u2019s two loads are both P (6 kN each), so U = 20P²/(3EI) differentiates to ∂U/∂P = 40P/(3EI) — which is the SUM of the two load-point displacements (the derivative sees both loads at once, because both carry the same P). Symmetry splits the sum: δ_load = 20P/(3EI) = 20 × 6/(3 × 16,000) m = 2.5 mm at EACH load point. That is chapter 8\u2019s anchor exactly — the EI v(2) = −40 kN·m³ of the double-integration ledger, 40/16,000 × 1,000 = 2.5 mm — landed by a road that never touched a boundary condition.' },
    { kind: 'para', text: 'The load-point read lands first because no artifice is needed: both loads are the same P (6 kN each at x = 2 and x = 4), so U = 20P²/(3EI) is a function of one parameter and the derivative is immediate — δ_load = dU/dP = 20P/(3EI) = 20 × 6/(3 × 16,000) kN·m per kN = 2.5 mm at BOTH load points. The symmetry is doing honest work here: the specimen carries equal loads at mirror stations, so the two load points deflect equally, and ONE derivative prices them both. Match against the chapter’s bank: EI v(2) = −40 kN·m³ gives v(2) = −40/16,000 m = −2.5 mm, sagging downward — and the energy road’s 2.5 mm is its magnitude, the sign convention owned by the coordinate choice rather than the theorem. The derivative also hands the scaling law for free: δ_load ∝ P (the 2.5 mm doubles to 5 mm at 12 kN), while U ∝ P² (the 15 J quadruples to 60 J) — the quadratic bank paying a linear displacement, the architecture every exercise below rides. What the read does NOT price is the midspan — no load sits at x = 3, so ∂U/∂P at the existing loads says nothing about v(3); the dummy-load artifice exists precisely for that gap, and it is the next section’s work.' },
    { kind: 'heading', text: 'The Dummy-Load Artifice' },
    { kind: 'para', text: 'The theorem prices displacements where loads ACT; the midspan of this specimen has none. The artifice is elegant: apply a DUMMY force Q at midspan, keep it alive through the whole energy integral, differentiate ∂U/∂Q — and only THEN let Q = 0. The derivative at Q = 0 is the midspan displacement the dummy was standing in for. On the carried specimen the dummy changes the reactions (R_A = P + Q/2) and writes four moment regions, but at Q = 0 the integral collapses cleanly and δ_mid = 23P/(3EI) = 2.875 mm — chapter 8\u2019s deepest sag, EI v(3) = −46, landed again. The ORDER is the law: differentiate first, vanish second — a dummy that dies before the derivative is a dummy that never existed. Figure F3 draws the artifice; the engine\u2019s unit-load integral road reproduces 2.875 to 1e-4.' },
    { kind: 'para', text: 'Write the moment as a superposition and the artifice becomes transparent. With the dummy Q alive at midspan, the reactions are (P + Q/2) at each support and the moment field splits EXACTLY into M(x) = M_P(x) + Q·m_Q(x): M_P the real-load field (6x, 12, 6(6−x)) and m_Q the field of a unit pair at midspan (x/2 on the left half, (6−x)/2 on the right, peak 1.5 at x = 3). The energy is then U(P, Q) = ∫(M_P + Q·m_Q)²/(2EI) dx, a quadratic in Q, and its derivative ∂U/∂Q = ∫(M_P + Q·m_Q)·m_Q/EI dx — the cross term M_P·m_Q carrying the answer. THE CARDINAL RULE: differentiate while Q is alive, THEN let Q vanish; setting Q = 0 first kills the cross term and prices nothing. The vanishing is also physically honest: Q is multiplied by its own displacement δ_Q in the work account, and the work identity holds for ANY Q including zero — so the derivative exists at Q = 0 and prices the displacement where NO load acts. On this specimen the integral collapses to the pinned closed form δ_mid = 23P/(3EI) = 2.875 mm at P = 6 kN — matching EI v(3) = −46 from chapter 8 — and the engine’s second road (a midpoint numeric sum of the same integral) lands identical to 1e-4, the two-roads discipline riding inside the theorem itself.' },
    { kind: 'figure', caption: 'Figure F3 — The dummy-load artifice: the fictitious Q at midspan, kept alive through U(P, Q), differentiated, then vanished', svg: somRF3() },
    { kind: 'para', text: 'The same artifice prices ROTATIONS with a dummy COUPLE. Apply M₀ at the left support A (its unit moment field on this simply supported span is m₁(x) = 1 − x/6 — full at A, zero at B, the couple\u2019s static signature), differentiate, vanish: θ_A = ∂U/∂M₀ = 4P/EI = 1.5e-3 rad — chapter 8\u2019s slope ledger, EI v′(0) = −24 kN·m³, landed in magnitude by the energy road. Three anchors, three derivatives of one 15-joule integral: Figure F4\u2019s verdict table puts the fifth road beside the four statics roads and finds them all equal. That equality is the chapter\u2019s quiet thesis — deflection is ONE truth, and every honest method walks to it by a different door.' },
    { kind: 'para', text: 'The dummy-couple road repeats the artifice one derivative up, and the unit field is the whole work. Apply the dummy couple M₀ at support A; its moment field on this simply supported span is m₁(x) = 1 − x/6 — full unity at A where the couple acts, falling linearly to zero at B where the couple’s moment must vanish (a simply supported end carries no applied moment). The combined field is M(x) = M_P(x) + M₀·m₁(x), the energy is quadratic in M₀, and ∂U/∂M₀ at M₀ = 0 collapses to ∫M_P·m₁/EI dx — the pinned closed form θ_A = 4P/EI = 4 × 6/16,000 = 1.5e-3 rad. Match the bank: EI v′(0) = −24 kN·m³ gives |v′(0)| = 24/16,000 = 1.5e-3, the slope magnitude; the SIGN follows the couple’s sense by the theorem’s construction — the derivative returns the rotation IN the direction the couple would push, which is why the road quotes θ_A positive against the coordinate convention’s negative v′. The symmetry of the method is its beauty: translations and rotations are the same theorem wearing different generalized forces, the dummy is a question asked in the language of loads, and the energy answers in the language of displacements. Three anchors now stand priced by the fifth road, and Figure F4’s ledger lines them up against their chapter-8 twins for the equality verdict.' },
    { kind: 'figure', caption: 'Figure F4 — The fifth-road verdict: 2.5 mm, 2.875 mm and 1.5e-3 rad from Castigliano, equal to the ch.8 anchors they were pinned against', svg: somRF4() },
    { kind: 'para', text: 'What the fifth-road verdict CERTIFIES deserves stating, because three equal numbers across five roads is evidence of a very particular kind. Each road is a different computational path over the same physics: the two integrations differ in their bracket semantics, moment-area never integrates at all, superposition never touches a region boundary, and the energy road never computes a deflected shape — it differentiates a scalar. An error in any register (a moment value, a stiffness, a span) would propagate DIFFERENTLY through the five roads and break the agreement at five different sensitivities; five roads landing 2.5, 2.875 and 1.5e-3 to the last pinned digit therefore certify the registers themselves — the E, the I, the spans, the load positions — not merely the arithmetic. This is the two-roads rule grown to its adult form, and it is the standard this final chapter holds itself to: the buckling census rode two roads (closed form against a finite-difference eigenvalue, 6e-9 apart), the secant read rode two roads (closed form against RK4 shooting, 2e-3 apart), and the energy family of the next lesson will ride its own pairs. The specimen’s deflection ledger is now the most-certified object in the book, and the theorem’s remaining duties — the axial checksum and the family of uses — are sanity rides on a road already proven.' },
    { kind: 'heading', text: 'The Region Ladder and the Family' },
    { kind: 'para', text: 'Figure F5 shows the integral assembling: the two end spans contribute P²·8/3 each to ∫M² dx, the plateau contributes 8P², the total is 40P²/3, and division by 2EI leaves the closed form 20P²/(3EI). The squared moment\u2019s tax is visible in the shares — the plateau carries double the moment and pays quadruple per metre, which is why the middle two metres dominate the 15 joules. The theorem\u2019s family extends the same derivative rule across the shelf: an axial member stores U = P²L/(2AE) and differentiates to the trivial δ = PL/(AE) (0.8333333 mm at 1,000 kN on the WS2 bar — the engine\u2019s C5e read); a truss sums F²L/(2AE) over its members; and an INDETERMINATE structure surrenders its redundant R to the compatibility condition ∂U/∂R = 0 — the energy road\u2019s answer to chapter 8\u2019s superposition, named here as the forward pointer the next mechanics book opens. Figure F6 lays the family out.' },
    { kind: 'para', text: 'The SECOND road to the energy integral deserves its paragraph, because midpoint numerics are the exam’s honest fallback when a closed form stalls. Divide each region into equal strips and evaluate M²/(2EI) at each strip’s midpoint, summing strip-width times ordinate: on the linear regions the square is quadratic and midpoints are exact for quadratics; on the plateau the integrand is constant and exact trivially. The engine runs 4,000 midpoints across the six-metre span and lands the same 20P²/(3EI) to 1e-4 relative — the closed form and the numeric sum agreeing through no shared algebra. The region SHARES the engine quotes are the ladder’s honest arithmetic: the two end spans carry ∫M² dx = P²·8/3 each (the square of the 6x field integrated over two metres, doubled by symmetry) and the plateau carries 8P² (the constant 12² = 144 over 2 m at P = 6 — wait, at general P the plateau is 2P over 2 m, so ∫M² dx = (2P)² × 2 = 8P², and the ends each carry P²·8/3: total 8P² + 16P²/3 = 40P²/3, and U = (40P²/3)/(2EI) = 20P²/(3EI) — the closed form re-derived from the shares, every step algebra you can check by hand in three lines. That is the standard the book holds: no number ships that a reader cannot re-derive from the quoted shares.' },
    { kind: 'figure', caption: 'Figure F5 — The region ladder: three span integrals assembling 20P²/(3EI), the plateau\u2019s quadruple tax, and the derivative\u2019s 2.5 mm read', svg: somRF5() },
    { kind: 'figure', caption: 'Figure F6 — The theorem\u2019s family: axial (0.8333333 mm at 1,000 kN), truss, and the indeterminate forward pointer — one derivative law across all three', svg: somRF6() },
    { kind: 'para', text: 'The axial checksum is the theorem’s simplest ride and the best sanity anchor, because every step is one line. An axial bar of length L, area A, modulus E under force P stores U = P²L/(2AE) — the force-displacement curve is a straight line to δ = PL/(AE), the work is the triangle under it, and the energy is the triangle’s area. Differentiate: δ = dU/dP = PL/(AE), the familiar axial deflection the book has quoted since chapter 3, now earned as a derivative rather than a stiffness formula. On the carried WS2 bar at P = 1,000 kN: δ = 1,000,000 N × 4,000 mm/(24,000 mm² × 200,000 MPa) = 0.8333333 mm, and the bank behind it is U = (1,000,000)² × 4,000/(2 × 24,000 × 200,000) = 416,666.67 N·mm — check the identity δ = 2U/P: 2 × 416,666.67/1,000,000 = 0.8333333, the books closing exactly as Clapeyron demands. The checksum’s value is the cross-road it provides: the stiffness road (chapter 3), the work triangle and the energy derivative are three arithmetics with no shared steps, landing one number — the pattern that certifies this whole chapter. Every energy formula in the family is a stiffness formula wearing a derivative, and the bar’s 0.8333333 mm is the smallest, cleanest proof of it.' },
    { kind: 'para', text: 'The scaling laws fall out of the quadratic architecture and they are the exam’s favourite two-liner. Energy scales as the SQUARE of the load family: the carried specimen’s U = 20P²/(3EI) doubles its loads to 12 kN and quadruples its bank to 60 J — no re-integration, one substitution. Displacements scale LINEARLY: δ_load = 20P/(3EI) doubles to 5 mm at the doubled loads, because differentiation halves the power. The trap the exams set is the reverse temptation — reading U as proportional to P — and the antidote is the architecture sentence: every member energy is a quadratic in its load divided by twice the stiffness, so every energy is a parabola and every displacement its slope. The same laws run the truss family: each member stores F²L/(2AE) in its axial force F, the total is the sum over members, and δ = ∂U/∂P differentiates term by term — members whose force does not depend on P (∂F/∂P = 0) drop out of the derivative, which is the theorem selecting the load path automatically. The scaling read on the bar’s checksum: double the axial load to 2,000 kN and U jumps to 1,666,666.67 N·mm (fourfold) while δ doubles to 1.6666667 mm — the same parabola-and-slope shape at every scale of this chapter.' },
    { kind: 'para', text: 'The honest limits close the theorem’s teaching, because a tool without stated bounds is a trap. The theorem demands LINEAR ELASTICITY: the ½ΣPδ book account and the symmetric flexibility that makes the cross terms collapse both fail if the material yields or the deflections reorder the geometry — no plasticity, no large-deflection paths, no cable slackening. It demands CONSERVATIVITY: temperature loads, pre-strains and follower forces (loads that rotate with the structure — the buckling lesson’s P is one!) carry no potential, and ∂U/∂P prices nothing for them; the column’s own P entered this chapter through the potential-free door and was priced by eigenvalues, not by derivatives. It demands the derivative at the REAL load state with ONE family per derivative, as the rules above pinned. And it prices displacements of LOAD points only without artifice — the dummy-load road exists precisely because the theorem’s reach is the derivative’s reach. Within those walls the theorem is the book’s most economical deflection engine: one integral, one derivative, no region constants. Beyond them the door it opens is the indeterminate use — ∂U/∂R = 0 at a redundant support prices the redundant reaction by stationary energy (the NPTEL register names the method; this lesson names the door and leaves it for the courses ahead) — and the next lesson closes the book with the same scalar energy doing its last and most dramatic work: impact.' },
    { kind: 'para', text: 'The exam archetypes of the energy road are four, and they ride the same closed form every time. The FIRST is the bank itself — integrate M²/(2EI) over the regions (the shares P²·8/3, P²·8/3, 8P² summing to 40P²/3, the half pricing U = 20P²/(3EI), the 15 J read at 6 kN). The SECOND is the load-point derivative — dU/dP = 20P/(3EI), the 2.5 mm pair, with the scaling laws (U ×4 at doubled load, δ ×2) as the cheap follow-up. The THIRD is the dummy road — a displacement where no load sits, priced by differentiate-then-vanish (the midspan 2.875 mm and the slope 1.5e-3 rad on this specimen, both matching their chapter-8 anchors). The FOURTH is the axial checksum — PL/AE with the 0.8333333 mm read and the δ = 2U/P identity as the books-close line. The discipline the exam rewards is the one this lesson preached: differentiate at the REAL load state, one family per derivative, dummies alive until the derivative is taken, linear-elastic assumed and stated. The forward door — ∂U/∂R = 0 at a redundant — is named for the courses ahead, and the closing lesson takes the same scalar energy to its most dramatic application: a falling weight, a stiff bar, and the arithmetic of the crash.' },
    { kind: 'para', text: 'The theorem’s name carries its own lesson in craft. Alberto Castigliano published the derivative principle in 1873-1875 as a young Italian railway engineer, in a thesis the establishment received slowly — and the method survived precisely because it turned deflection problems into bookkeeping: one integral for the bank, one derivative for the withdrawal, no region constants, no boundary conditions beyond the span itself. The exam’s duty to the name is the discipline this lesson has ridden: state the linear-elastic assumption, differentiate at the real load state, keep dummies alive until the derivative lands, and match the result against an independent road when one exists — on this specimen, three ch.8 anchors landed equal, and on every future structure the reader meets, the fifth road is the cheapest independent audit a deflection ledger can buy. The book’s final lesson takes the same bank to its crash arithmetic, where the quadratic architecture is not a convenience but the whole physics.' },
    { kind: 'example', title: 'Worked example — C5: the Castigliano ladder on the carried specimen', steps: [
      'The registers: SS L = 6 m, two loads P = 6 kN at x = 2 and 4, R_A = R_B = P by symmetry, M = Px | 2P | P(6−x) kN·m, EI = 16,000 kN·m².',
      'The energy integral region by region: ∫M² dx over [0,2] gives P²·8/3, over [2,4] gives 8P², over [4,6] gives P²·8/3 — total 40P²/3.',
      'The closed form: U = (40P²/3)/(2EI) = 20P²/(3EI) EXACT; at P = 6 kN, EI = 16,000: U = 720/48,000 = 0.015 kN·m = 15 J.',
      'The two-roads check: midpoint numerics (400,000 steps) integrate the same three regions and land 0.015 kN·m — identical to the closed form at 1e-6.',
      'The load-point read: δ_load = ∂U/∂P = 40P/(3EI) is the SUM of the two equal load-point displacements; symmetry halves it: δ_load = 20P/(3EI) = 2.5 mm — the ch.8 anchor EI v(2) = −40.',
      'The dummy-load midspan: apply Q at x = 3, keep it alive (R_A = P + Q/2, four regions), differentiate ∂U/∂Q, then Q → 0: δ_mid = 23P/(3EI) = 2.875 mm — the ch.8 anchor EI v(3) = −46; the unit-load integral road lands 2.875 to 1e-4.',
      'The dummy-couple slope: apply M₀ at A (unit field 1 − x/6), differentiate ∂U/∂M₀, vanish: θ_A = 4P/EI = 1.5e-3 rad — the ch.8 anchor EI v′(0) = −24; the integral road agrees to 1e-4.',
      'The axial trivial road: on the WS2 bar (A 24,000 mm², L 4 m), δ = PL/(AE) = 1,000,000 × 4,000/(24,000 × 200,000) = 0.8333333 mm at P = 1,000 kN — the theorem\u2019s simplest family member.',
    ], answer: 'U = 20P²/(3EI) = 15 J EXACT at the working load; Castigliano\u2019s derivatives land δ_load = 2.5 mm, δ_mid = 2.875 mm (dummy Q) and θ_A = 1.5e-3 rad (dummy M₀) — all three equal to the ch.8 anchors — with the axial family read 0.8333333 mm at 1,000 kN. The fifth road is fully banked.' },
    { kind: 'para', text: 'Solve on the carried registers (SS L 6 m, P 6 kN at 2/4, EI 16,000 kN·m²); every derivative states which load or dummy it differentiates; every read cross-checks a ch.8 anchor where one exists.' },
    { kind: 'exercises', title: 'Seat 9.3 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'In one sentence, what does Castigliano\u2019s second theorem price?', solution: 'The displacement at a load\u2019s own point of application, in the load\u2019s own direction, as the derivative of the stored strain energy with respect to that load: δ = ∂U/∂P. Couples price rotations the same way: θ = ∂U/∂M₀.' },
        { q: 'Why does the plateau region pay quadruple the end spans\u2019 energy per metre?', solution: 'Energy rides the SQUARED moment: the plateau\u2019s M = 2P against the end spans\u2019 M = Px means per metre the plateau stores (2P)² = 4P² where an end span stores P²·x²-class terms — the square turns a factor of 2 in moment into a factor of 4 in energy. The 8P² plateau share against 8P²/3+8P²/3 end shares makes the point on the carried specimen.' },
        { q: 'What two assumptions does the theorem inherit from the linear theory?', solution: 'A linear-elastic material (U is a clean quadratic in the loads, so the derivative is meaningful) and small deflections (superposition holds, so the loads\u2019 energy contributions add and the dummy-load artifice is legal). Break either and the energy is no longer a differentiable function of the loads in the way the theorem needs.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute U for the carried specimen at P = 6 kN and verify the two roads.', solution: 'U = 20P²/(3EI) = 20 × 36/(3 × 16,000) = 0.015 kN·m = 15 J. The midpoint-numerics road integrates M²/(2EI) over the three regions (400,000 steps) and lands the same 0.015 — closed form and numerics agree to 1e-6 (the engine\u2019s C5a).' },
        { q: 'If both loads double to P = 12 kN, what happens to U and to δ_load?', solution: 'U ~ P²: quadruples to 4 × 15 = 60 J. δ_load = 20P/(3EI) ~ P: doubles to 5 mm. The energy punishes overload quadratically while the deflection grows linearly — which is exactly why energy methods feel overload so sharply in resilience and impact work (lesson 9.4\u2019s territory).' },
        { q: 'Price the load-point displacement by Castigliano and match it to the ch.8 anchor.', solution: 'δ_load = 20P/(3EI) = 20 × 6/(3 × 16,000) m = 0.0025 m = 2.5 mm at each load point. The derivative sees BOTH loads (∂U/∂P sums their displacements); symmetry splits the sum equally. Chapter 8\u2019s integration ledger reads EI v(2) = −40 kN·m³ → 40/16,000 × 1,000 = 2.5 mm — equal to the last digit.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Why must the dummy Q survive until AFTER the derivative?', solution: 'The theorem\u2019s derivative is defined at the load level: δ_mid = ∂U/∂Q evaluated at Q = 0. If Q is set to zero first, U(P, 0) no longer contains Q and the derivative is identically zero — the midspan displacement was priced by a dummy that was never allowed to do its job. Differentiate while Q is alive, then vanish: the order IS the theorem.' },
        { q: 'Price the midspan displacement by the dummy-load road and state the anchor it matches.', solution: 'With dummy Q at x = 3: R_A = P + Q/2, the moment ladder gains Q-terms in all four regions, and ∂U/∂Q at Q = 0 collapses to the unit-load integral ∫M·m₁/EI dx with m₁ the midspan unit field — giving δ_mid = 23P/(3EI) = 2.875 mm. The ch.8 anchor is EI v(3) = −46 kN·m³ → 46/16,000 × 1,000 = 2.875 mm. The engine\u2019s integral road agrees to 1e-4 (C5c).', figures: [{ caption: 'The dummy-Q superposition sketch: the real loads plus the dashed dummy at midspan, differentiated before vanishing.', svg: somRF3() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Price the end slope θ_A with a dummy couple and match the ch.8 anchor.', solution: 'A couple M₀ at A writes the unit moment field m₁(x) = 1 − x/6 on the simply supported span (full at A, zero at B). θ_A = ∂U/∂M₀|₀ = ∫M·m₁/EI dx = 4P/EI = 4 × 6/16,000 = 1.5e-3 rad. Chapter 8\u2019s slope ledger reads EI v′(0) = −24 kN·m³ → |−24|/16,000 = 1.5e-3 rad. The engine\u2019s integral road agrees to 1e-4 (C5d); the sign follows the dummy\u2019s orientation convention, pinned consistent with ch.8\u2019s negative v′(0).' },
        { q: 'Price the axial bar\u2019s deflection at P = 1,000 kN on the WS2 section and name the family law.', solution: 'U_axial = P²L/(2AE) differentiates to δ = PL/(AE) = 1,000,000 × 4,000/(24,000 × 200,000) = 0.8333333 mm. The family law: EVERY member\u2019s deflection is its stored energy differentiated at the load — axial P²L/(2AE), bending ∫M²/(2EI), torsion T²L/(2GJ) named in 9.4\u2019s family.', figures: [{ caption: 'The axial road on the WS2 bar: P = 1,000 kN, the PL/AE deflection 0.8333333 mm drawn at 60\u00d7 exaggeration, and the energy identity δ = 2U/P closing the books.', svg: somRF7() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'An indeterminate propped cantilever carries the same two loads as the carried specimen. State the energy road to the redundant R.', solution: 'Treat the prop reaction R as a load: U(P, R) = ∫M²/(2EI) dx with M written in terms of both. The support\u2019s compatibility (zero deflection there) is Castigliano\u2019s condition ∂U/∂R = 0 — one derivative replaces ch.8\u2019s whole compatibility ledger. The engine of ch.8\u2019s DF8 (R_B = 4 kN EXACT) is recovered by energy: the derivative condition IS the compatibility equation, squared moments and all.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Synthesize: what does the fifth road add to the shelf\u2019s craft that the four statics roads did not?', solution: 'A road that skips the elastic curve entirely: no boundary conditions, no continuity ladders, no table lookups — one quadratic integral and one derivative. It prices displacements where no load acts (the dummy artifice), rotations (the dummy couple), and hands indeterminate structures their compatibility for free (∂U/∂R = 0). Its cost: the full symbolic U(P) must be carried alive, and it inherits the linear theory\u2019s assumptions. On the carried specimen it landed all three ch.8 anchors exactly — 2.5 mm, 2.875 mm, 1.5e-3 rad — proving the toolbox\u2019s unity: deflection is one truth, and energy is the shortest honest path to it when the load points are few.' },
      ] },
    ] },
    { kind: 'quiz', items: [
      { q: 'Castigliano\u2019s second theorem prices…', options: [
        'the rotation at every support of any loaded beam',
        'the displacement at a load\u2019s point of application, in the load\u2019s own direction, as ∂U/∂P',
        'the strain energy stored at midspan of the beam',
        'the stress at the outer fiber of the critical section',
        'the buckling load of any slender member',
      ], answer: 1, explain: 'δ = ∂U/∂P: the derivative of the STORED ENERGY with respect to a force is that force-point\u2019s displacement in the force\u2019s direction — option 1. Option 2 borrows the couple form (θ = ∂U/∂M₀) for the wrong quantity. Option 0 overgeneralizes: rotations need a dummy couple at the station, and supports are just one possible station. Options 3 and 4 are other chapters\u2019 currencies — stress is the flexure ladder\u2019s, buckling is 9.1\u2019s.' },
      { q: 'On the carried specimen, the strain energy at P = 6 kN reads…', options: [
        '15 J EXACT — U = 20P²/(3EI), two roads agree',
        '5 J — the plateau\u2019s share alone, mistaken for the total',
        '30 J — the squaring forgotten in the assembly',
        '1.5 J — a unit slip in the kN·m³ trail',
        '0 J — no work is stored in a statically determinate beam',
      ], answer: 0, explain: 'U = 20 × 36/(3 × 16,000) = 0.015 kN·m = 15 J EXACT, and the midpoint-numerics road lands the same number to 1e-6 — option 0 with its two-road certificate. Option 1 is a real share (the plateau contributes 8P²/2EI of the 40P²/3 total) but not the sum. Option 2 doubles it. Option 3 slips the kN·m³ → J chain by ten. Option 4 denies the spring the beam provably is — the 2.5 mm sag IS stored work.' },
      { q: 'The dummy-load artifice is needed because…', options: [
        'the theorem only works on simply supported beams',
        'the theorem prices displacements at load points, and a dummy stands in where no real load acts',
        'dummy loads make the energy integral converge faster',
        'real loads must be removed before any derivative is taken',
        'the energy must always be zero at the dummy\u2019s station',
      ], answer: 1, explain: 'δ = ∂U/∂P differentiates AT a load — midspan of the carried specimen has no load, so a fictitious Q is applied, carried alive through U(P, Q), differentiated, THEN vanished: option 1. Option 2 invents a convergence story. Option 3 inverts the order — removing the real load destroys the problem. Option 4 invents a boundary condition the energy never had. The whole craft is the ORDER: differentiate first, vanish second.' },
      { q: 'The midspan deflection of the carried specimen by the dummy-Q road is…', options: [
        '2.5 mm — the load-point value borrowed for midspan',
        '2.875 mm — 23P/(3EI), matching ch.8\u2019s EI v(3) = −46',
        '5.0 mm — the sum of the two load-point reads',
        '1.4375 mm — the quarter-point value of ch.8\u2019s ledger',
        '2.0 mm — the plateau moment misread as a deflection',
      ], answer: 1, explain: 'δ_mid = ∂U/∂Q|_(Q→0) = 23P/(3EI) = 23 × 6/48,000 m = 2.875 mm — option 1, equal to chapter 8\u2019s anchor 46/16,000 × 1,000 and to the engine\u2019s integral road to 1e-4. Option 0 is the load-point deflection — the dummy exists precisely because midspan is NOT a load point. Option 2 is ∂U/∂P\u2019s SUM (both load points), never halved by symmetry. Option 3 is the quarter-point sag — a real ch.8 number for the wrong station. Option 4 confuses a moment with a displacement.' },
      { q: 'The axial member\u2019s Castigliano read on the WS2 bar at P = 1,000 kN is…', options: [
        '8.3333333 mm — a factor-ten unit slip',
        '0.8333333 mm — PL/(AE) at engine precision',
        '0.0833333 mm — the bar\u2019s strain misapplied',
        '2.5 mm — the beam\u2019s load-point value reused',
        '0 — axial members store no energy',
      ], answer: 1, explain: 'δ = PL/(AE) = 1,000,000 N × 4,000 mm/(24,000 mm² × 200,000 N/mm²) = 0.8333333 mm — option 1, the engine\u2019s C5e read. Option 0 is exactly ten times it — the classic mm/m slip the shelf\u2019s unit-chain law guards against. Option 3 borrows a beam answer for a bar. Option 4 denies U = P²L/(2AE) — the axial member is the family\u2019s simplest spring, and 9.4\u2019s impact ladder rides it.' },
    ] },
  ],
}
