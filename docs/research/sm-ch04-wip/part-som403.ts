import type { Block, Lesson } from '../../../src/data/library/types'

/* part-som403 — seat 4.3 'Indeterminate Shafts and Design' (ENG RUN 25,
 * orchestrator-writes — the wave + fast-tier solo relaunch died empty, the
 * 28th-31st record). Every number rides pin_check_sm4.py 189 GREEN at
 * engine truth exactly (W1 the two-wall shaft: T0 800 N·m at junction B,
 * steel AB d 40 L 400 + BC d 40 L 600 — T_A 480 N·m short/stiff side,
 * T_C 320, phi 0.0099313 rad = 0.5690 deg, tau AB 38.1972 / BC 25.4648;
 * W2 the mixed two-wall: f_AB 2.0689e-8, f_BC 1.2712e-8 — T_A 304.4599,
 * T_C 495.5401, phi 0.0062979, tau 24.2281 / 20.1901; W3 the parallel gear
 * pair d 40 + d 60 L 500, T 1000 — T1 164.9485, T2 835.0515, fractions
 * 0.1649485/0.8350515, phi common 0.0042660; W4 k1 38665755.7, k2
 * 195745388.4, ratio 0.1975309; W5 release-and-superpose: free twist
 * 0.0165472, X 320 = T_C; W6 the design consolidation: d_stress 27.2632 vs
 * d_twist 27.8749 GOVERNS -> d 28, tau 36.9246 margin 0.9231, phi 1.9645
 * margin 0.9823). Helper family somM (stems somM, c403, f403), palette
 * c403 value-identical to the DLD slate. STUDY-NEVER-REPRODUCE absolute:
 * every witness, figure, quiz item and exercise below is OUR OWN.
 * Reference ground: Beer ch.3 Torsion + Gere & Goodno 9e ch.3 + NPTEL
 * IITKGP 105105108 lecs 18-21 + MIT 2.001 (SOURCE_LOG eng-sm-ch04-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c403 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f403 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somMSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somMTxt = (x: number, y: number, s: string, size = 13, color = c403.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f403}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somMLine = (x1: number, y1: number, x2: number, y2: number, color = c403.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somMRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somMCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somMDot = (x: number, y: number, color = c403.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somMPoly = (pts: [number, number][], color = c403.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somMArrow = (x1: number, y1: number, x2: number, y2: number, color = c403.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somMLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — the two-wall shaft + its T-diagram: walls A and C, T0 800 applied
 * at junction B, internal 480 toward A / 320 toward C. */
const somMF1 = (): string => {
  const p: string[] = []
  p.push(somMRect(70, 74, 14, 34, c403.ink, '', 0, 2))
  p.push(somMTxt(77, 124, 'wall A', 11, c403.mid))
  p.push(somMRect(84, 82, 180, 20, c403.teal, '', 0, 3))
  p.push(somMCirc(264, 92, 20, c403.amber, c403.ink, 2))
  p.push(somMTxt(264, 96, 'B', 11, c403.white, 'middle', '700'))
  p.push(somMRect(284, 82, 200, 20, c403.teal, '', 0, 3))
  p.push(somMRect(484, 74, 14, 34, c403.ink, '', 0, 2))
  p.push(somMTxt(491, 124, 'wall C', 11, c403.mid))
  p.push(somMArrow(264, 46, 264, 68, c403.amber, 2.6))
  p.push(somMTxt(264, 38, 'T0 = 800 N·m applied at the junction', 11.5, c403.amber))
  p.push(somMTxt(174, 116, 'AB: d 40, L 400', 10.5, c403.tealInk))
  p.push(somMTxt(384, 116, 'BC: d 40, L 600', 10.5, c403.tealInk))
  p.push(somMLine(70, 160, 500, 160, c403.sep, 1.6))
  p.push(somMLine(70, 132, 70, 188, c403.sep, 1.6))
  p.push(somMRect(84, 150, 180, 14, c403.green, '', 0, 2))
  p.push(somMRect(284, 138, 200, 26, c403.orange, '', 0, 2))
  p.push(somMTxt(174, 202, 'T_AB = 480 N·m', 11.5, c403.green, 'middle', '700'))
  p.push(somMTxt(384, 202, 'T_BC = 320 N·m', 11.5, c403.orange, 'middle', '700'))
  p.push(somMTxt(285, 228, 'the SHORTER segment takes MORE — stiffness, not length, divides the torque', 12, c403.ink))
  return somMSvg(570, 248, 'The two-wall shaft with its internal torque diagram split 480 and 320', p.join(''))
}

/* F2 — the mixed-diameter two-wall flexibility map: f_AB 2.0689e-8 vs
 * f_BC 1.2712e-8 rad/(N·mm), split 304.4599 / 495.5401 N·m. */
const somMF2 = (): string => {
  const p: string[] = []
  p.push(somMRect(70, 70, 14, 34, c403.ink, '', 0, 2))
  p.push(somMRect(84, 78, 170, 18, c403.teal, '', 0, 3))
  p.push(somMTxt(169, 60, 'AB: d 40, L 400', 10.5, c403.tealInk))
  p.push(somMCirc(254, 87, 18, c403.amber, c403.ink, 2))
  p.push(somMTxt(254, 91, 'B', 10.5, c403.white, 'middle', '700'))
  p.push(somMRect(272, 72, 190, 30, c403.green, '', 0, 3))
  p.push(somMTxt(367, 60, 'BC: d 50, L 600', 10.5, c403.tealInk))
  p.push(somMRect(462, 70, 14, 34, c403.ink, '', 0, 2))
  const rows: [string, string, string][] = [['f_AB', '2.0689e-8 rad/(N·mm)', 'T_A 304.4599 N·m'], ['f_BC', '1.2712e-8 rad/(N·mm)', 'T_C 495.5401 N·m']]
  rows.forEach(([a, b, c], i) => {
    const y = 128 + i * 34
    p.push(somMRect(80, y, 160, 24, c403.panel, '', 0, 3))
    p.push(somMTxt(90, y + 16, a, 11.5, c403.ink, 'start', '700'))
    p.push(somMTxt(248, y + 16, b, 10.5, c403.ink, 'start'))
    p.push(somMTxt(470, y + 16, c, 11, c403.red, 'end', '700'))
  })
  p.push(somMTxt(285, 210, 'the FLEXIBILITY split: T_A = T0·f_BC/(f_AB + f_BC) — the softer side takes less', 12, c403.ink))
  p.push(somMTxt(285, 230, 'compatibility phi_AB = phi_BC closes what equilibrium alone cannot', 12, c403.mid))
  return somMSvg(570, 250, 'The mixed-diameter two wall with its flexibility table and torque split', p.join(''))
}

/* F3 — the parallel gear pair + share bars: shaft1 d 40 L 500, shaft2
 * d 60 L 500, rigid gears, T 1000 — 16.5% / 83.5%. */
const somMF3 = (): string => {
  const p: string[] = []
  p.push(somMCirc(80, 90, 24, c403.amber, c403.ink, 2))
  p.push(somMTxt(80, 94, 'G1', 10.5, c403.white, 'middle', '700'))
  p.push(somMCirc(80, 170, 24, c403.amber, c403.ink, 2))
  p.push(somMTxt(80, 174, 'G2', 10.5, c403.white, 'middle', '700'))
  p.push(somMRect(104, 82, 220, 16, c403.teal, '', 0, 3))
  p.push(somMTxt(214, 76, 'shaft 1: d 40, L 500', 10.5, c403.tealInk))
  p.push(somMRect(104, 162, 220, 16, c403.green, '', 0, 3))
  p.push(somMTxt(214, 156, 'shaft 2: d 60, L 500', 10.5, c403.tealInk))
  p.push(somMCirc(324, 90, 24, c403.amber, c403.ink, 2))
  p.push(somMCirc(324, 170, 24, c403.amber, c403.ink, 2))
  p.push(somMLine(324, 114, 324, 146, c403.ink, 3))
  p.push(somMTxt(348, 134, 'rigid coupling', 10.5, c403.mid, 'start'))
  p.push(somMTxt(80, 210, 'T 1000 N·m in', 11, c403.ink, 'middle', '700'))
  const bars: [string, number, string][] = [['shaft 1', 0.1649485, '164.9485'], ['shaft 2', 0.8350515, '835.0515']]
  bars.forEach(([nm, fr, lab], i) => {
    const y = 64 + i * 60
    p.push(somMRect(400, y, 150, 22, c403.panel, '', 0, 3))
    p.push(somMRect(400, y, Math.round(140 * fr), 22, i === 0 ? c403.teal : c403.green, '', 0, 3))
    p.push(somMTxt(392, y + 15, nm, 11.5, c403.ink, 'end'))
    p.push(somMTxt(556, y + 15, `${lab} N·m`, 11.5, c403.ink, 'start', '700'))
  })
  p.push(somMTxt(475, 212, 'shares by J (same L, same G): 16.5% / 83.5%', 12, c403.ink))
  return somMSvg(570, 240, 'The parallel gear pair with its torque share bars', p.join(''))
}

/* F4 — the stiffness-fraction map: k = GJ/L; k1 38665755.7 vs k2
 * 195745388.4 N·mm/rad; the fraction law T_i = T·k_i/Σk. */
const somMF4 = (): string => {
  const p: string[] = []
  const bars: [string, number, string][] = [['k1 (d 40, L 500)', 0.1975309, '3.8666e7'], ['k2 (d 60, L 500)', 1.0, '1.9575e8']]
  bars.forEach(([nm, fr, lab], i) => {
    const y = 70 + i * 54
    p.push(somMRect(190, y, 220, 26, c403.panel, '', 0, 3))
    p.push(somMRect(190, y, Math.round(200 * fr), 26, i === 0 ? c403.teal : c403.green, '', 0, 3))
    p.push(somMTxt(182, y + 17, nm, 11, c403.ink, 'end'))
    p.push(somMTxt(416, y + 17, `${lab} N·mm/rad`, 11.5, c403.ink, 'start', '700'))
  })
  p.push(somMTxt(300, 40, 'the stiffness law: k = G·J/L', 13, c403.ink, 'middle', '700'))
  p.push(somMTxt(300, 196, 'T_i = T·k_i / Σk — the fraction law (ch.3\\u2019s W3, in torsion)', 12, c403.ink, 'middle', '700'))
  p.push(somMTxt(300, 216, 'k ratio 0.1975309 — and the shares follow it exactly: 0.1649485', 12, c403.mid))
  return somMSvg(570, 236, 'The stiffness fraction map for the parallel pair', p.join(''))
}

/* F5 — the release-and-superpose picture: release wall C -> free twist
 * 0.0165472 at the junction; closing torque X 320 restores. */
const somMF5 = (): string => {
  const p: string[] = []
  p.push(somMRect(60, 66, 14, 32, c403.ink, '', 0, 2))
  p.push(somMTxt(67, 114, 'wall A', 11, c403.mid))
  p.push(somMRect(74, 74, 170, 16, c403.teal, '', 0, 3))
  p.push(somMCirc(244, 82, 18, c403.amber, c403.ink, 2))
  p.push(somMTxt(244, 86, 'B', 10.5, c403.white, 'middle', '700'))
  p.push(somMRect(262, 74, 180, 16, c403.teal, '', 0, 3, ))
  p.push(somMRect(442, 66, 14, 32, c403.panel, c403.red, 2, 2))
  p.push(somMTxt(449, 114, 'wall C (released)', 11, c403.red))
  p.push(somMArrow(244, 40, 244, 62, c403.amber, 2.4))
  p.push(somMTxt(244, 32, 'T0 = 800 N·m', 11, c403.amber))
  p.push(somMPoly([[244, 82], [290, 60], [322, 88]], c403.orange, 2.2))
  p.push(somMTxt(340, 56, 'free twist at B: φ_free = 0.0165472 rad', 11.5, c403.orange, 'start', '700'))
  p.push(somMArrow(449, 140, 449, 170, c403.green, 2.4))
  p.push(somMTxt(449, 186, 'apply X at C', 11, c403.green, 'middle', '700'))
  p.push(somMTxt(255, 218, 'X·(L_A + L_B)/(GJ) = φ_free → X = 320 N·m = T_C — the same road ch.3 walked', 12, c403.ink))
  p.push(somMTxt(255, 238, 'release, twist, close: the superposition ledger', 12, c403.mid))
  return somMSvg(570, 258, 'The release and superpose picture for the two wall shaft', p.join(''))
}

/* F6 — the four-line design checklist flow: torque 159.1549 -> stress
 * 27.2632 / twist 27.8749 -> governing 28 -> re-checks 36.9246 / 1.9645. */
const somMF6 = (): string => {
  const p: string[] = []
  const rows: [string, string, string][] = [
    ['1. torque from the power line', '10 kW @ 600 rpm → T = 159.1549 N·m', c403.teal],
    ['2. stress branch', 'd³ ≥ 16T/(π·40) → 27.2632 mm', c403.green],
    ['3. twist branch', 'J ≥ TL/(G·0.0349066) → 27.8749 mm GOVERNS', c403.amber],
    ['4. margin on both', 'd 28: τ 36.9246 (0.9231), φ 1.9645° (0.9823)', c403.red],
  ]
  rows.forEach(([a, b, col], i) => {
    const y = 48 + i * 46
    p.push(somMRect(60, y, 460, 36, c403.panel, '', 0, 4))
    p.push(somMRect(60, y, 8, 36, col, '', 0, 4))
    p.push(somMTxt(80, y + 15, a, 12, c403.ink, 'start', '700'))
    p.push(somMTxt(80, y + 30, b, 11, c403.tealInk, 'start'))
  })
  p.push(somMTxt(290, 244, 'the four-line checklist — the whole chapter\\u2019s craft in four rows', 12.5, c403.ink, 'middle', '700'))
  return somMSvg(580, 264, 'The four line design checklist with the register numbers', p.join(''))
}

export const lessonSom403: Lesson = {
  id: 'som-indeterminate-shafts-design',
  number: '4.3',
  title: 'Indeterminate Shafts and Design',
  concepts: ['statically indeterminate shafts', 'compatibility equation', 'flexibility split', 'torsional stiffness k = GJ/L', 'parallel gear shares', 'release and superpose', 'the design checklist'],
  objectives: [
    'Recognize when a torsion problem outgrows equilibrium — one equation, two unknown wall torques',
    'Write the compatibility equation φ_AB = φ_BC and solve the two-wall split both directly and by flexibilities',
    'Share torque between parallel shafts through the stiffness law k = GJ/L',
    'Use release-and-superpose as the second road to the same split',
    'Consolidate the chapter into the four-line design checklist with margins on both limits',
  ],
  prerequisites: ['som-angle-of-twist-power-transmission'],
  sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'heading', text: 'When equilibrium goes quiet' },
    { kind: 'para', text: 'Every shaft so far gave its internal torques to a single cut: draw the T-diagram, read the numbers, done. That peace is a gift of STATIC DETERMINACY — exactly enough unknowns for the equilibrium equations to name them all. This seat crosses the line where the gift runs out. Fix a shaft between TWO walls and apply a torque T0 somewhere along it: now TWO unknown wall torques react, and equilibrium about the axis offers exactly ONE equation, T_A + T_C = T0. One equation, two unknowns — the arithmetic stalls, and no cleverness with free-body diagrams can restart it. The shaft is statically INDETERMINATE, and the missing information is not force bookkeeping at all: it is GEOMETRY.' },
    { kind: 'para', text: 'The missing equation is the compatibility condition — the same second book chapter 3 opened for axially indeterminate assemblies, now written in angles. Both segments join at the junction B, and the junction can only rotate by ONE angle: whatever twist the wall-side segment sees, the motor-side segment sees the same. φ_AB = φ_BC. Each φ expands through the earned twist formula into torque, length, and stiffness, and the stalling equilibrium equation suddenly has a partner. Two equations, two unknowns, and the walls divide the torque in proportions GEOMETRY decides — not symmetry, not habit, but stiffness. The chapter\\u2019s central honest lesson lives here: where statics cannot speak, deformation does.' },
    { kind: 'terms', items: [
      { term: 'statically indeterminate', def: 'more unknown reactions than equilibrium equations — the split must come from deformation' },
      { term: 'compatibility equation', def: 'the geometric book the members share: φ_AB = φ_BC for the two-wall shaft; one equation per degree of redundancy' },
      { term: 'flexibility f', def: 'the twist per unit torque of a segment, f = L/(GJ), in rad/(N·mm); flexibilities add in series' },
      { term: 'torsional stiffness k', def: 'the torque per unit twist of a segment, k = GJ/L, in N·mm/rad; stiffnesses add in parallel' },
      { term: 'degree of redundancy', def: 'the count of extra unknowns beyond equilibrium — one per compatibility equation required' },
      { term: 'release-and-superpose', def: 'the two-step road: release one constraint, twist freely, then apply the closing torque that restores compatibility' },
    ] },
    { kind: 'heading', text: 'The two-wall shaft, solved directly' },
    { kind: 'para', text: 'The central witness: a steel shaft d 40 throughout, held between wall A and wall C, with a torque T0 = 800 N·m applied at the junction B — 400 mm of shaft on the left, 600 on the right. Equilibrium says T_A + T_C = 800000 N·mm (magnitudes). Compatibility says the junction rotates identically seen from either side: T_A·L_A/(GJ) = T_C·L_B/(GJ) — the common GJ cancels, leaving T_A·400 = T_C·600. Two lines, two unknowns: T_A = 800000·600/1000 = 480000 N·mm = 480 N·m, T_C = 320 N·m. The SHORTER segment takes MORE — 60 percent of the torque from 40 percent of the length — because stiffness, not length, divides the load.' },
    { kind: 'figure', caption: 'The two-wall shaft and its internal torque diagram: AB carries 480 N·m, BC carries 320 N·m — the short stiff side takes more, the split set by geometry.', svg: somMF1() },
    { kind: 'para', text: 'A worked re-read of the direct solve rewards the patient eye, because the algebra hides a design insight. The compatibility line T_A·L_A = T_C·L_B says the walls divide the torque in INVERSE proportion to the segment lengths — and inverse proportion is stiffness language: k = GJ/L makes the shorter segment proportionally stiffer, so it attracts proportionally more torque. In the witness the ratio is 600/400 = 1.5, and indeed T_A/T_C = 480/320 = 1.5 exactly. Whenever the sections are identical, the whole indeterminate solve collapses to one ratio of lengths — worth knowing for exams, and worth distrusting everywhere else, because the moment a diameter changes, the length-only rule breaks and the full flexibility machinery must run.' },
    { kind: 'para', text: 'The moment-equation arithmetic also rewards a units check that catches a whole family of slips. T_A + T_C = T0 lives in N·mm when the compatibility equation multiplies by lengths in mm — so every wall torque carried through the algebra is an N·mm number (480000, 320000) until the final division by 1000 reports it in N·m. Mixing the units mid-stream — a torque in N·m against a length in mm — produces answers wrong by a factor of 1000, and the error is invisible to inspection because the numbers stay plausible. The shelf\u2019s discipline applies with full force: write the unit on every line, convert once at the boundary (kW to W, rpm to rad/s, m to mm), and let the final line do the cosmetic division.' },
    { kind: 'para', text: 'The stress reads price the split honestly. Segment AB, carrying 480 N·m on the d 40 section, runs τ_AB = 16·480000/(π·40³) = 38.1972 MPa; segment BC runs 16·320000/(π·40³) = 25.4648 MPa. The common twist: φ = 480000·400/(251327.4123·76923.0769) = 0.0099313 rad = 0.5690° — verifiable from the other side as 320000·600/(GJ), the compatibility check closing the loop. Notice the design consequence hiding in the arithmetic: the loaded wall-side segment AB is where yield will arrive first, and its 38.1972 MPa against the 144.3376 yield line gives a factor of safety of 3.7787 — seat 4.3\\u2019s own margin ladder, returned below as an exercise.' },
    { kind: 'heading', text: 'The flexibility road' },
    { kind: 'para', text: 'When the two segments differ in DIAMETER, the clean cancellation of GJ dies, and the honest general tool is the flexibility — the twist per unit torque, f = L/(GJ), in rad/(N·mm). The mixed two-wall: AB stays d 40 (J 251327.4123) but BC grows to d 50 (J 613592.3152). The flexibilities: f_AB = 400/(251327.4123·76923.0769) = 2.0689e-8 and f_BC = 600/(613592.3152·76923.0769) = 1.2712e-8 rad/(N·mm). Compatibility now reads T_A·f_AB = T_C·f_BC, and with T_A + T_C = 800000 the split is T_A = 800000·f_BC/(f_AB + f_BC) = 304.4599 N·m, T_C = 495.5401 N·m. The THICK side now takes the bigger share — 495.54 against 304.46 — because stiffness, measured here through the thin side\\u2019s eyes, still divides the load.' },
    { kind: 'figure', caption: 'The mixed-diameter two-wall and its flexibility table: f_AB 2.0689e-8 against f_BC 1.2712e-8 — the thick side takes 495.5401 N·m.', svg: somMF2() },
    { kind: 'para', text: 'The mixed two-wall also prices the COST of stiffness honestly, and the ledger is worth reading twice. Segment BC grew from d 40 to d 50 — 56 percent more steel by area — and bought its share from 40 percent (the equal-section witness would have given it 320) to 61.9 percent (495.54). The flexibility f_BC fell from 1.9333e-8 to 1.2712e-8, a 34 percent cut. Stiffness is bought with the FOURTH power of diameter but paid for LINEARLY in weight, which is the same exchange rate seat 4.1 priced in the hollow trade — and the indeterminate split is where that exchange rate cashes out in LOAD SHARE rather than in twist. Every doubler, sleeve, and bearing-seat thickening on a real line shifts the wall shares exactly this way; the design tool is the same flexibility table, sized to the job.' },
    { kind: 'para', text: 'The stress reads on the mixed split deserve their own sentence, because they complete the design picture the split opened. Segment AB runs 16·304459.8612/(π·40³) = 24.2281 MPa and BC runs 16·495540.1388/(π·50³) = 20.1901 MPa — the THIN side now carries the higher stress (24.2281 against 20.1901), the same share/d³ inversion the parallel pair showed. The mixed witness\u2019s factors of safety: 5.9553 on AB and 7.1514 on BC — both comfortable, but the thin side is again the yield frontier. The pattern is now a law of the indeterminate world: the split follows stiffness, the STRESS follows share divided by strength of section, and the two rankings need not agree — so BOTH members get their own margin row in the ledger, and neither is assumed safe because it is strong.' },
    { kind: 'para', text: 'The two witnesses together teach the rule better than either alone. In the first, the short side won (480/320); in the second, the thick side won (304.46/495.54 — the thick side is also the long side, and it still won). The share never follows length or diameter alone; it follows k = GJ/L, the stiffness — the ratio that folds both geometry facts into one number. Students who memorize “short side takes more” will mispredict the second witness; students who compute the stiffness will predict both. The shelf\\u2019s habit holds: compute, never recall.' },
    { kind: 'callout', tone: 'warn', title: 'The sign discipline of the split', text: 'The two-wall split is a MAGNITUDE split — T_A + T_C = T0 with both walls resisting the same applied torque, their internal torques pointing opposite ways along the shaft. The classic slip is adding a sign to the compatibility equation because the axial twin (chapter 3\\u2019s W1) carried one: here both segments twist in the SAME direction at the junction, so φ_AB = φ_BC compares magnitudes. Write the diagram first, mark which way each wall resists, and the signs stay honest.' },
    { kind: 'heading', text: 'The parallel gear pair' },
    { kind: 'para', text: 'Indeterminacy has a second face: not one shaft held twice, but TWO shafts sharing one duty. Couple a d 40 shaft and a d 60 shaft of equal length 500 mm between the same pair of rigid gears: the gears force both to twist by the SAME angle — parallel action — and the total torque divides between them. This is the torsion twin of chapter 3\\u2019s parallel pair, and the tool is the stiffness k = GJ/L rather than the flexibility: k1 = 76923.0769·251327.4123/500 = 38665755.7 N·mm/rad, k2 = 76923.0769·1272345.0247/500 = 195745388.4 N·mm/rad. The shares: T1 = 1000000·k1/(k1 + k2) = 164.9485 N·m, T2 = 835.0515 N·m — fractions 0.1649485 and 0.8350515 of the duty, the ratio tracking the J ratio 0.1975309.' },
    { kind: 'figure', caption: 'The parallel gear pair and its share bars: 164.9485 N·m on the d 40 shaft, 835.0515 N·m on the d 60 — 16.5% and 83.5% of the duty.', svg: somMF3() },
    { kind: 'figure', caption: 'The stiffness fraction map: k1 3.8666e7 against k2 1.9575e8 N·mm/rad — T_i = T·k_i/Σk reproduces the shares exactly.', svg: somMF4() },
    { kind: 'para', text: 'The parallel pair earns one more honest paragraph, because its arithmetic conceals a failure mode. The rigid gears FORGIVE nothing: if one shaft is even slightly loose in its coupling, the OTHER carries the whole duty until the backlash closes — the share law prices the perfect-fit world. Real duplex drives therefore preload their couplings, key both shafts, and design each member to survive TEMPORARILY carrying everything (the d 40 member of the witness pair would run 63.6620 MPa at the full 1000 N·m — exactly the witness shaft\u2019s stress, still inside the yield line with margin 2.2672). The lesson generalizes: indeterminate structures are only as shared as their connections are rigid, and the honest designer prices the unshared world too.' },
    { kind: 'para', text: 'The common twist closes the census: both shafts rotate together by φ = T1·L/(GJ1) = 164948.4536·500/(251327.4123·76923.0769) = 0.0042660 rad — and the same number falls out of shaft 2\\u2019s books, 835051.5464·500/(1272345.0247·76923.0769) = 0.0042660. That double check IS the compatibility equation wearing its verification clothes. The structural story is worth naming too: the pair acts as ONE composite shaft whose effective J is the SUM 1523672.437 mm⁴ — stiffer than either member, the whole point of parallel driveshafts, duplex propeller shafts, and multi-motor gear trains.' },
    { kind: 'para', text: 'Why does the composite-J view matter to a designer rather than just a mathematician? Because it is the road to SIMPLER drawings. Once the pair\u2019s combined stiffness is known (J_effective 1523672.437 mm⁴ on the shared length), the whole parallel assembly can be REPLACED on the next drawing by one equivalent shaft — the equivalent-J notation that makes multi-shaft gear trains drawable at all. The same trick prices duplex propeller shafts, twin motor couplings, and the multi-plate clutch stacks of the machine-design chapters ahead. The indeterminate machinery exists precisely so that complicated assemblies can be collapsed into honest equivalents: solve the share once, carry the equivalent forward, and never draw the redundancy twice.' },
    { kind: 'para', text: 'The parallel-pair arithmetic hides one more exam-grade gem worth digging out: the composite twist can be read TWO ways that must agree, and the agreement is a free answer-check on any problem. Read directly, phi = T·L/(G·J_effective) with the summed J; read member-wise, phi = T_i·L/(G·J_i) with the member\u2019s own share. In the witness pair the first gives 1000000·500/(76923.0769·1523672.437) = 0.0042660 rad and the second gives 164948.4536·500/(76923.0769·251327.4123) = 0.0042660 rad — the same number by two entirely different books. Whenever a parallel solve leaves time on the clock, run both roads; they cost two lines and catch every share-arithmetic slip the marker will otherwise find.' },
    { kind: 'callout', tone: 'theorem', title: 'Series and parallel, stated once', text: 'Torsion members combine exactly like springs. IN SERIES (one shaft, segments end to end): the same torque crosses each, flexibilities ADD, φ_total = T·Σf. IN PARALLEL (members coupled to twist together): the same twist lives in each, stiffnesses ADD, T_i = T·k_i/Σk with k = GJ/L. The two-wall shaft is series (both segments carry the wall torque chain); the gear pair is parallel. One rule each, and every indeterminate torsion problem in this book submits to one of them.' },
    { kind: 'heading', text: 'Release-and-superpose: the second road' },
    { kind: 'para', text: 'The direct solve and the flexibility split are one road; the classical second road releases a constraint and superposes — the same walk chapter 3 took for the two-wall bar. Release wall C: the shaft becomes free at C, and the applied T0 twists the junction freely by φ_free = T0·L_A/(GJ) = 800000·400/(251327.4123·76923.0769) = 0.0165472 rad. Now apply an unknown closing torque X at C and demand the junction return to its true seat: X must twist the WHOLE shaft (length L_A + L_B = 1000 mm) back through φ_free: X·1000/(GJ) = 0.0165472, so X = 320000 N·mm = 320 N·m — exactly T_C, the direct solve\\u2019s answer. Two roads, one truth, and the redundancy of the check is the point: an indeterminate solve that agrees with itself two ways is a solve worth shipping.' },
    { kind: 'figure', caption: 'The release-and-superpose picture: wall C released, the junction twists freely 0.0165472 rad, and the closing torque X 320 N·m restores compatibility.', svg: somMF5() },
    { kind: 'para', text: 'The release-and-superpose road also explains WHY the answer must come out identical, and the argument is worth one paragraph because it generalizes far past torsion. The true state of the shaft — walls and torque all active — is a single physical fact; the release and the closing torque are two BOOKKEEPING fictions whose sum reproduces that fact exactly. The released shaft violates the true boundary condition at C (it twists there freely); the closing torque X restores the condition while adding its own load. Superposition — licensed because every relation in the elastic book is linear in the loads — says the fictions\u2019 sum is the truth, so the X that repairs the boundary must be the reaction the wall actually supplies. Two roads, one truth, ALWAYS — linearity is the license, and the license expires exactly where the material goes nonlinear.' },
    { kind: 'heading', text: 'The design checklist, consolidated' },
    { kind: 'para', text: 'The chapter\\u2019s craft now fits four lines, and the register design runs them end to end. Line one, the torque: 10 kW at 600 rpm gives ω 62.8318531 rad/s and T 159.1549 N·m. Line two, the stress branch: d³ ≥ 16·159154.9431/(π·40) = 20263.2 mm³, d_stress 27.2632 mm. Line three, the twist branch: J ≥ 159154.9431·1000/(76923.0769·0.0349066) = 59272.8924 mm⁴, d_twist 27.8749474 mm — the larger, so twist GOVERNS. Line four, the close-out: round up to the standard d 28 and re-check BOTH — τ = 36.9246 MPa against the 40 allowance (margin 0.9231), φ = 1.9645° against the 2° limit (margin 0.9823). Both inside; the design honestly closed with its margins recorded.' },
    { kind: 'figure', caption: 'The four-line design checklist with the register numbers: torque, stress branch, twist branch, margins — the whole chapter in four rows.', svg: somMF6() },
    { kind: 'para', text: 'The checklist\\u2019s value is what it FORBIDS as much as what it commands. No shaft sized from a nameplate alone (line one exists), no design trusting one branch (lines two and three both run), no catalog size shipped unchecked (line four re-checks). And when the shaft is INDETERMINATE — this seat\\u2019s new territory — the checklist gains a line zero: solve the split first (compatibility), because the T-diagram cannot be drawn until the walls have agreed on their shares. The four lines assume a statically determinate line; the indeterminate census buys its T-diagram with a compatibility equation before line one can even start.' },
    { kind: 'para', text: 'One more class of indeterminate question belongs in this seat\u2019s toolkit even though our witnesses solved the simpler kind: the PRESTRAUGHT assembly — the misfit cousin of chapter 3\u2019s bolt-and-sleeve witness. If a coupling flange is shrunk onto a shaft slightly out of true, or a gear is pressed on with a small angular offset, the assembly is born stressed: the flange drags the shaft toward its own trueing, the shaft resists, and the residual torques are found by the same compatibility book — the misfit angle plays the role of T0, and the members\u2019 stiffnesses split it. No external load is present, yet real torques exist and real margins are consumed. The chapter\u2019s language prices it without new machinery: line zero becomes the misfit\u2019s compatibility equation, and the checklist runs unchanged.' },
    { kind: 'para', text: 'The exam framing of the two-wall problem deserves a moment of respect, because it is one of the oldest continuous examination questions in strength of materials — asked in substantially the same form for a century, from the line-shafting apprenticeship papers to the modern GATE paper. The reason examiners love it is the reason this book taught it first: the problem is SMALL enough to solve in three lines and RICH enough to test the whole indeterminate discipline — equilibrium first, compatibility second, stiffness bookkeeping third, and the margin arithmetic last. A candidate who can run the 480/320 split, price both segment stresses, and name which side yields first has demonstrated the entire craft in ninety seconds of algebra. The costumes listed below are that ninety seconds, drawn to scale.' },
    { kind: 'callout', tone: 'exam', title: 'The exam-corner pattern', text: 'This seat\\u2019s examination costumes: the two-wall split (equilibrium + compatibility, the 480/320 ladder); the mixed-diameter split (flexibilities, 304.4599/495.5401); the parallel share (k = GJ/L fractions, 164.9485/835.0515); the release-and-superpose re-derivation (X = T_C = 320); the redundancy census (one compatibility equation per degree); the FOS ladder on the split (3.7787 / 5.6681); and the four-line design with margins (0.9231 / 0.9823). Name the costume, run the pinned split, and always state WHICH side governs the stress.' },
    { kind: 'callout', tone: 'historical', title: 'The line-shafting halls and the second equation', text: 'The nineteenth-century factory floor ran dozens of machines off one overhead line shaft held in bearings at every bay — and every bearing was a redundant support whose load no equilibrium equation could name. The engineers who sized those line shafts and their hangers worked the compatibility idea daily, decades before it wore a textbook name: the shaft winds, the hangers share, and the shares follow the stiffness. When elastic theory formalized the second book — Navier\\u2019s school, then Saint-Venant\\u2019s memoirs — it wrote down what the millwrights already priced: geometry decides where statics cannot. The two-wall shaft is that whole century in one diagram. No quotes invented; the practice is the record.' },
    { kind: 'para', text: 'A final craft note binds the seat to the workshop, where indeterminate shafts are not textbook curiosities but the daily bread of rotating machinery. Every motor mounted between two bearings, every spur pinion cantilevered off a wall, every pump shaft running in its own frame — all are two-wall or multi-support systems whose bearing loads are statically indeterminate, and whose real designs are finished by the deflection book this chapter built: twist here, bending deflection in the beam chapters ahead. The compatibility habit — find the geometric book, add it to equilibrium, solve — transfers unchanged. The notation will grow (matrix methods will eventually automate it), but the STRUCTURE of the thinking is fully formed in this seat: statics names the sum, geometry names the split, and the margins close the design.' },
    { kind: 'para', text: 'And a structural note on the third wall, promised by the census: a shaft held at THREE supports with loads between is 2 degrees redundant, and the two compatibility equations now talk to each other — the junction rotations are not independent facts but links in one winding curve. The classical hand road is the force method (release two supports, superpose the closings) or the displacement method (stiffness matrix, two unknown rotations); both are the same book with different columns, and both are the vibration-and-structures chapters\u2019 formal territory. This seat\u2019s job was the 1-degree discipline that the bigger systems generalize — and the generalization is faithful: statics names the sums, geometry names the splits, and the margins close the design no matter how many walls hold the line.' },
    { kind: 'para', text: 'The hand-off: one seat remains in the chapter, and it is the honest one — where the circular formula\\u2019s passport runs out. Squares and rectangles WARP under torsion and their stress peaks hide mid-side while corners loaf at zero; thin-walled members compress the whole ladder into a single circulating shear flow; and the concentration reads multiply the surface stress exactly where the skin already works hardest. Seat 4.4 closes the chapter by naming every limit the first three seats quietly assumed away — and pricing three shafts at one torque to show what the honesty buys.' },
    { kind: 'quiz', title: 'Seat 4.3 check', items: [
      { q: 'In the two-wall witness (T0 800 N·m at the junction, AB 400 mm, BC 600 mm, same d 40), which wall takes more torque and why?',
        options: ['The far wall C, 320 N·m — farther walls always take more', 'The split cannot be found — the shaft is indeterminate', 'Both exactly 400 N·m — symmetry of the material demands it', 'Wall A with 320 N·m — longer segments carry more torque', 'Wall A with 480 N·m — the SHORTER segment is STIFFER (k = GJ/L), and stiffness divides the load'],
        answer: 4,
        explain: 'Compatibility phi_AB = phi_BC expands to T_A·L_A = T_C·L_B (common GJ cancels): T_A·400 = T_C·600, so T_A = 480, T_C = 320. The short side is stiffer (k proportional to 1/L) and stiffness — not length, not position — divides the load. Indeterminate means equilibrium alone cannot FIND the split, not that the split does not exist: compatibility finds it exactly.' },
      { q: 'The mixed two-wall (AB d 40 L 400, BC d 50 L 600) splits as T_A 304.4599 / T_C 495.5401. Which tool produced those numbers?',
        options: ['The symmetry rule — split by the diameter ratio 40/50', 'The flexibility split: T_A = T0·f_BC/(f_AB + f_BC) with f = L/(GJ), f_AB 2.0689e-8, f_BC 1.2712e-8', 'The stress ladder applied to each segment independently', 'Trial and error on the wall reactions', 'The parallel-share law with k = GJ/L — but the shafts are in SERIES, not parallel'],
        answer: 1,
        explain: 'The two segments are in SERIES (one torque chain), so the tool is the flexibility f = L/(GJ) — the twist per unit torque — and compatibility reads T_A·f_AB = T_C·f_BC. The parallel-share law with k = GJ/L belongs to members forced to twist TOGETHER (the gear pair); applying it here would split the torque by the wrong book entirely — the series/parallel confusion is exactly what this seat names and prices.' },
      { q: 'The parallel gear pair (d 40 + d 60, both L 500, rigid gears) carries T 1000 N·m. The d 40 shaft\u2019s share is —',
        options: ['500 N·m — equal lengths, equal shares', '197.5 N·m — the share by AREA ratio', '835.0515 N·m — the thin shaft works harder', '164.9485 N·m — the share by J ratio: k1/(k1+k2) = 0.1649485', 'Zero — the thick shaft carries everything'],
        answer: 3,
        explain: 'Parallel members twist together, so the split follows stiffness k = GJ/L: k1/k2 = J1/J2 = 0.1975309, and T1 = 1000·k1/(k1+k2) = 164.9485 N·m (T2 = 835.0515). The 50/50 split ignores geometry; the area-based numbers misprice the fourth-power law; and the thin shaft surely does not carry everything. The thick shaft takes 5.07 times the thin one\u2019s torque.' },
      { q: 'Release-and-superpose on the two-wall witness: after releasing wall C, the junction twists freely by phi_free = 0.0165472 rad. The closing torque X that restores compatibility is —',
        options: ['800 N·m — reapply the full torque at the released end', '480 N·m — wall A\u2019s share, misplaced at C', 'Zero — releasing means nothing closes it', '160 N·m — half the far wall\u2019s share', '320 N·m — X = phi_free·GJ/(L_A + L_B), and it equals T_C exactly'],
        answer: 4,
        explain: 'The closing torque acts over the WHOLE free length 1000 mm: X·1000/(GJ) = 0.0165472, so X = 320000 N·mm = 320 N·m — identical to T_C from the direct solve. That agreement is the method\u2019s proof: two independent roads to the same 320. 800 would reapply the whole load; 480 is wall A\u2019s share, not the far wall\u2019s closing torque.' },
      { q: 'In the four-line design checklist, which line FORBIDS shipping the catalog size untouched, and what does the register re-check actually read?',
        options: ['Line one — the torque line, and the re-check repeats T = 159.1549', 'No line — catalog sizes are pre-checked by the manufacturer', 'Line two — the stress branch re-derives 27.2632 at d 28', 'Line four — the margin line: at d 28, tau 36.9246 MPa (margin 0.9231) and phi 1.9645 degrees (margin 0.9823), both inside', 'Line three — the twist branch, and the re-check gives 2.0000 degrees exactly'],
        answer: 3,
        explain: 'Line four is the close-out discipline: round UP to the standard 28 mm, then recompute BOTH limits on the chosen size — tau 36.9246 against the 40 MPa ceiling (92.31% used) and phi 1.9645 against the 2 degree ceiling (98.23% used). Both inside, margins recorded. The manufacturer checked nothing about YOUR duty; only line four ships a size.' },
    ] },
    { kind: 'exercises', title: 'Seat 4.3 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A steel shaft d 40 is held between two walls; a torque T0 400 N·m is applied at a junction 300 mm from wall A and 500 mm from wall C. Find the two wall torques and the common twist angle (J 251327.4123 mm⁴, G 76923.0769 MPa).',
          solution: ['Split: equilibrium first, compatibility second.',
            'Take: T_A + T_C = 400000 N·mm (magnitudes).',
            'Take: compatibility — T_A·300 = T_C·500 (common GJ cancels).',
            'Take: solve — T_A = 400000·500/800 = 250000 N·mm = 250 N·m; T_C = 150 N·m.',
            'Check: phi = 250000·300/(251327.4123·76923.0769) = 0.0038793 rad — and from the BC side, 150000·500/(GJ) = 0.0038793. The loop closes.',
            'Hence: T_A 250 N·m, T_C 150 N·m, phi 0.0038793 rad — the short/stiff side takes more, again.'],
          answer: 'T_A 250 N·m, T_C 150 N·m; phi 0.0038793 rad — verified from both segments.',
          figures: [{ caption: 'The E1 variant two-wall shaft with its T-ladder 250/150 and common twist 0.0038793 rad (S1).', svg: somMSvg(560, 190, 'The E1 two wall variant with its split and twist', [somMRect(60, 70, 13, 30, c403.ink, '', 0, 2), somMRect(73, 78, 160, 16, c403.teal, '', 0, 3), somMCirc(233, 86, 17, c403.amber, c403.ink, 2), somMTxt(233, 90, 'B', 10, c403.white, 'middle', '700'), somMRect(250, 78, 180, 16, c403.teal, '', 0, 3), somMRect(430, 70, 13, 30, c403.ink, '', 0, 2), somMTxt(153, 64, 'L_A 300', 10.5, c403.tealInk), somMTxt(340, 64, 'L_B 500', 10.5, c403.tealInk), somMArrow(233, 36, 233, 58, c403.amber, 2.4), somMTxt(233, 30, 'T0 400 N·m', 10.5, c403.amber), somMTxt(120, 116, 'T_A 250 N·m', 11, c403.green, 'middle', '700'), somMTxt(340, 116, 'T_C 150 N·m', 11, c403.orange, 'middle', '700'), somMTxt(250, 146, 'phi = 0.0038793 rad = 0.2223 degrees, both segments', 12, c403.ink), somMTxt(250, 168, 'the short side takes 62.5% of the duty', 11, c403.mid)]) }] },
        { q: 'Re-read the two-wall witness split (480/320) and state in one sentence WHY the shorter side takes more.',
          solution: ['Split: the compatibility line, then the stiffness meaning.',
            'Take: compatibility forced T_A·L_A = T_C·L_B — the share is inversely proportional to the length.',
            'Take: stiffness k = GJ/L — the 400 mm segment is 1.5 times stiffer than the 600 mm one.',
            'Hence: the shorter side takes more because the walls must rotate the junction by ONE angle, and the stiffer segment resists with more torque — geometry, not habit.'],
          answer: 'The short side is stiffer (k = GJ/L), and compatibility gives the stiffer segment the larger torque — 480 against 320.' },
        { q: 'Express the witness\u2019s common twist 0.0099313 rad in degrees.',
          solution: ['Split: the degree/radian ledger.',
            'Take: 0.0099313·180/pi = 0.5690198 degrees.',
            'Check: about a sixth of the free witness shaft\u2019s 3.5564 degrees — the second wall holds most of the rotation back.',
            'Hence: 0.5690 degrees — indeterminacy buys stiffness, and the number is the receipt.'],
          answer: '0.5690198 degrees (display 0.5690).' },
      ] },
      { level: 'L2', questions: [
        { q: 'Two steel shafts — d 40 and d 80, both L 400 mm — are coupled between rigid gears and together carry T 2000 N·m. Find each share and the common twist (J40 251327.4123, J80 4021238.5966 mm⁴).',
          solution: ['Split: parallel action — the stiffness law.',
            'Take: k ratio = J ratio = 251327.4123/4021238.5966 = 0.0625 exactly (the fourth-power law, inverted).',
            'Take: T1 = 2000000·251327.4123/(251327.4123 + 4021238.5966) = 117647.0588 N·mm = 117.6471 N·m.',
            'Take: T2 = 2000 − 117.6471 = 1882.3529 N·m.',
            'Check: phi = 117647.0588·400/(251327.4123·76923.0769) = 0.0024341344 rad — and via shaft 2, 1882352.9412·400/(4021238.5966·G) = 0.0024341344. The double road closes.',
            'Hence: 117.6471 / 1882.3529 N·m, phi 0.0024341344 rad — the d 80 shaft takes 16 times the torque of its twin.'],
          answer: 'T1 117.6471, T2 1882.3529 N·m; phi 0.0024341344 rad — the fourth-power wall again.',
          figures: [{ caption: 'The E4 parallel variant: d 40 and d 80 in rigid-gear parallel — the J ratio (40/80)⁴ = 1/16 splits the duty 117.6471/1882.3529 N·m (S2).', svg: somMSvg(560, 214, 'The E4 parallel variant shafts with their share bars', [somMTxt(232, 46, 'rigid gear plates at both ends', 10.5, c403.mid), somMRect(52, 58, 10, 64, c403.ink, '', 0, 2), somMRect(392, 58, 10, 64, c403.ink, '', 0, 2), somMRect(62, 62, 330, 14, c403.teal, '', 0, 3), somMTxt(227, 58, 'shaft 1: d 40, L 400', 10.5, c403.tealInk), somMRect(62, 96, 330, 26, c403.green, '', 0, 3), somMTxt(227, 113, 'shaft 2: d 80, L 400', 10.5, c403.white, 'middle', '700'), somMArrow(406, 90, 444, 90, c403.amber, 2.6), somMTxt(476, 94, 'T 2000 N·m', 11, c403.amber, 'middle', '700'), somMTxt(62, 150, 'T1 117.6471 N·m — 5.9% of the duty', 10.5, c403.tealInk, 'start', '700'), somMRect(62, 156, 400, 16, c403.panel, '', 0, 3), somMRect(62, 156, 24, 16, c403.teal, '', 0, 3), somMRect(86, 156, 376, 16, c403.green, '', 0, 3), somMTxt(274, 168, 'T2 1882.3529 N·m — 94.1%', 10.5, c403.white, 'middle', '700'), somMTxt(280, 192, 'J ratio = (40/80)⁴ = 1/16 — the fourth-power wall, inverted', 11.5, c403.ink), somMTxt(280, 208, 'phi 0.0024341344 rad = 0.1395 deg — common to both shafts', 11.5, c403.mid)]) }] },
        { q: 'The parallel pair\u2019s fractions are 0.1649485 and 0.8350515. Compute each shaft\u2019s working stress (T 1000 N·m total) and name the honest surprise.',
          solution: ['Split: the percentages, then the stresses.',
            'Take: shaft 1 (d 40): T1 164.9485 N·m, tau = 16·164948.4536/(pi·40³) = 13.0824 MPa.',
            'Take: shaft 2 (d 60): T2 835.0515 N·m, tau = 16·835051.5464/(pi·60³) = 19.6865 MPa.',
            'Check: the THICK shaft runs the HIGHER stress despite the bigger share — tau scales as fraction·c/J, which grows like share/d³, and the share (5.07x) outruns the d³ growth only partially (2.16x at d 60 vs d 40: (60/40)³ = 3.375... the thin shaft\u2019s 13.0824 vs thick 19.6865 — the thick one loses).',
            'Hence: 13.0824 vs 19.6865 MPa — the surprise is real: the big shaft is the stressed one, and margins must be checked per member, never assumed.'],
          answer: '13.0824 MPa on d 40, 19.6865 MPa on d 60 — the thick shaft is the stressed one (share/d³ arithmetic), the honest surprise.' },
        { q: 'The mixed two-wall splits 304.4599/495.5401 while the witness split 480/320 the other way. Explain in two sentences why the answers flip.',
          solution: ['Split: two witnesses, one law.',
            'Take: in the mixed pair the THICK side is also the LONG side — but stiffness k = GJ/L folds both facts, and J\u2019s fourth power beats L\u2019s first: k_BC/k_AB = (J50/J40)·(400/600) = 2.4414·0.6667 = 1.6276 — the thick side is stiffer despite being longer.',
            'Hence: the share follows k, never L or d alone — the flip is the law\u2019s proof, not its exception.'],
          answer: 'The thick side\u2019s J (fourth power) outweighs its extra length (first power): k_BC/k_AB = 1.6276, so it takes 495.5401 — stiffness decides, always.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Re-derive the witness split by release-and-superpose (free twist at the junction, then the closing torque X), and confirm X equals T_C.',
          solution: ['Split: release, twist freely, close.',
            'Take: release wall C — the shaft is free there; T0 twists the junction through phi_free = 800000·400/(251327.4123·76923.0769) = 0.0165472 rad.',
            'Take: the closing torque X acts over the WHOLE 1000 mm: X·1000/(GJ) = 0.0165472.',
            'Take: solve — X = 0.0165472·251327.4123·76923.0769/1000 = 320000 N·mm = 320 N·m.',
            'Check: X = 320 = T_C from the direct solve — two roads, one truth, the check the method exists for.',
            'Hence: X 320 N·m — superposition confirmed the compatibility split.'],
          answer: 'X = 320 N·m = T_C — the second road lands on the first road\u2019s answer exactly.' },
        { q: 'The census: count the degrees of static indeterminacy and the matching compatibility equations for (a) the two-wall shaft, (b) the parallel gear pair, (c) a three-wall shaft with torques applied at two junctions.',
          solution: ['Split: unknowns minus equilibrium equations, per case.',
            'Take: (a) two wall torques, one equilibrium equation — 1 degree redundant, ONE compatibility equation (phi_AB = phi_BC).',
            'Take: (b) two shaft torques summing to the duty, one equation — 1 degree redundant, ONE compatibility equation (equal twists).',
            'Take: (c) three wall torques, one equilibrium equation — 2 degrees redundant, TWO compatibility equations (the junction rotations consistent along the shaft).',
            'Check: the rule — one compatibility equation per degree of redundancy, each a geometric book the members share.',
            'Hence: 1/1/2 — the census that sizes the solve before the algebra starts.'],
          answer: '(a) 1 degree, (b) 1 degree, (c) 2 degrees — one compatibility equation per degree, always.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Design variant: T 500 N·m, tau_allow 50 MPa, twist limit 4 degrees over L 1200 mm. Run both branches and name the governing diameter.',
          solution: ['Split: the full ladder, both branches.',
            'Take: stress branch — d³ = 16·500000/(pi·50) = 50929.6, so d_stress = 37.0672 mm.',
            'Take: twist branch — phi_allow = 4 degrees = 0.0698132 rad; J_min = 500000·1200/(76923.0769·0.0698132) = 111726.77 mm⁴, so d_twist = 32.6617 mm.',
            'Take: the larger wins — 37.0672 > 32.6617: STRESS governs (the mirror of the register design).',
            'Check: the flip\u2019s cause — the loose 4-degree allowance over a modest span relaxed serviceability while the tight 50 MPa allowance and bigger torque tightened strength.',
            'Hence: governing d 37.0672 — round UP to 38 mm standard, then re-check both branches on the chosen size.'],
          answer: 'd_stress 37.0672 GOVERNS over d_twist 32.6617 — take 38 mm standard and re-check.' },
        { q: 'The FOS ladder on the two-wall witness: compute each segment\u2019s factor of safety against shear yield (tau_y 144.3376 MPa) and say which segment yields first if the torque climbs.',
          solution: ['Split: the per-segment margin ladder.',
            'Take: tau_AB = 38.1972 MPa, so FOS_AB = 144.3376/38.1972 = 3.7787467.',
            'Take: tau_BC = 25.4648 MPa, so FOS_BC = 144.3376/25.4648 = 5.6681210.',
            'Take: the smaller margin wins the race — AB yields first, at about 3.78 times the present duty (about 3023 N·m at the junction).',
            'Check: the margin ratio 5.6681/3.7787 = 1.5 equals the inverse torque ratio 480/320 — margins track segment stresses exactly.',
            'Hence: AB first (3.7787), BC later (5.6681) — the loaded wall-side segment is the yield frontier.'],
          answer: 'FOS_AB 3.7787, FOS_BC 5.6681 — the short stiff segment AB is the yield frontier.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The essay: why does statics alone fail on the two-wall shaft, and what exactly does the compatibility equation contribute? Name the axial twin from chapter 3 in passing.',
          solution: ['Split: the failure, the fix, the lineage.',
            'Take: the failure — two unknown wall torques, one moment equation: the equilibrium set is UNDERDETERMINED by exactly one equation; no diagram extracts a second equation from forces alone.',
            'Take: the fix — compatibility supplies the missing equation from GEOMETRY: the junction has one rotation, so both segment books must agree (T_A·f_AB = T_C·f_BC); two equations, two unknowns.',
            'Take: the lineage — chapter 3\u2019s two-wall bar walked the same road in displacement language (delta_AB + delta_BC = 0 there, the flange force opposing the walls; here phi_AB = phi_BC, magnitudes equal): the twin laws of the axial and torsion worlds.',
            'Check: the unifying sentence — wherever members share a constraint, equilibrium undercounts and deformation finishes the sentence.',
            'Hence: statics names the sum, compatibility names the split — the indeterminate craft in one line.'],
          answer: 'Equilibrium gives only T_A + T_C = T0; compatibility adds the geometric book phi_AB = phi_BC (the ch.3 twin) — and the two together name the 480/320 split.' },
        { q: 'The essay: stiffnesses add in parallel and flexibilities add in series — argue it from the definitions, then verify both halves on this seat\u2019s witnesses.',
          solution: ['Split: the argument, then the two verifications.',
            'Take: the argument — parallel members share ONE twist: phi = T_i/k_i equal for all, so T_i = phi·k_i and T = phi·Sum(k): the composite stiffness is the sum. Series members share ONE torque: phi_i = T·f_i and the twists add: the composite flexibility is the sum.',
            'Take: verify parallel — the gear pair\u2019s shares 0.1649485/0.8350515 reproduce k1/(k1+k2) exactly; the composite twist 0.0042660 = T/(k1+k2) on the summed stiffness.',
            'Take: verify series — the mixed two-wall\u2019s flexibilities 2.0689e-8 + 1.2712e-8 = 3.3401e-8 rad/(N·mm) price the whole-shaft twist book: the two segment twists ADD, exactly as the serial rule claims.',
            'Hence: parallel sums stiffness, series sums flexibility — and each witness verified its own half.'],
          answer: 'Parallel: same twist, T_i = phi·k_i, composite stiffness the sum (verified 0.1649485/0.8350515). Series: same torque, twists add (verified on the mixed pair) — one rule per topology.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The synthesis: run the four-line design checklist on the register duty INCLUDING a new line zero — the shaft now runs wall-to-wall with the load applied at MID-SPAN. Solve the split, re-run the branches, and state how the design changes.',
          solution: ['Split: line zero, then the four lines on the halved duty.',
            'Take: line zero — wall-to-wall, load at mid-span: compatibility T_left·L_left = T_right·L_right with equal halves and equal sections gives T_left = T_right = 79.5775 N·m — each wall takes HALF (equal stiffness).',
            'Take: line one — the per-segment torque is 79.5775 N·m, HALF the free-shaft duty (the walls share what one wall would have carried alone).',
            'Take: line two — stress branch: d³ = 16·79577.4716/(pi·40) = 10132.1, d_stress = 21.6 mm.',
            'Take: line three — twist branch: J_min = 79577.4716·500/(76923.0769·0.0349066) = 29636.4 mm⁴, d_twist = 23.4 mm — twist still governs.',
            'Take: line four — round UP to 24 mm standard and re-check both branches on the chosen size.',
            'Hence: the design SHRANK from 28 to 24 because the second wall shared the duty — the checklist absorbs indeterminacy cleanly, and the walls\u2019 gift is priced at 4 mm of steel.'],
          answer: 'Line zero halves the duty (79.5775/79.5775); branches re-run to 21.6/23.4 (twist governs) — 24 mm standard, 4 mm bought back by the second wall.' },
      ] },
    ] },
  ],
}
