import type { Chapter, Lesson } from '../../../types'

/**
 * Thermodynamics — chapter 1 "The Energy Worldview" (OPENED + CLOSED
 * COMPLETE by the EXAM-GAP LANE RUN 7, the owner's internet-research gap
 * directive, the ALL-SUBJECTS rotation slot 7: engineering/thermodynamics —
 * the book's FIRST written chapter; authored orchestrator-solo after the
 * gateway's empty-response wall killed both seat launches, the run-5/6
 * precedent).
 *
 * The three seats: 1.1 'Systems, Boundaries, Properties' (therm1A — 54/54,
 * the system taxonomy, the state postulate, the continuum census 2.69e7
 * molecules per cubic micrometre, the gauge/absolute bridge 351.325 kPa,
 * the barometer 760 mm, key [0,2,4,1,3]); 1.2 'The Zeroth Law and
 * Temperature' (therm1B — 53/53, the transitivity licence, the four-scale
 * ladder with the -40 crossover, the 2019-SI kelvin via k = 1.380649e-23
 * J/K exact, the expansion laws 2.30 mm and 9.60 mm, water's 4 C anomaly,
 * key [3,4,0,1,2]); 1.3 'Processes and Cycles' (therm1C — 49/49, the four
 * process families, the 400-vs-527.8 kPa double compression, boundary
 * work as the area with the 1 kPa*m^3 = 1 kJ bridge, the triangle cycle's
 * +0.5 kJ read twice, the polytropic dial 450/625.68/698.33, key
 * [4,3,2,0,1]).
 *
 * THE PIN REGISTER: docs/research/thermodynamics-ch01-wip/pin_check_thermo1.py
 * (123/123 GREEN, run BEFORE any prose). Official ground this fire:
 * GATE 2026 ME syllabus Section 3 (gate2026.iitg.ac.in, ME_2026_Syllabus.pdf,
 * the Thermodynamics line transcribed verbatim) and the NCEES FE Mechanical
 * CBT specs (ncees.org, FE-Mechanical-CBT-specs.pdf, item 11 'Thermodynamics',
 * 10-15 questions, topics A-K). The assembler keeps each seat's prefixed
 * helpers (therm1A..therm1C) and its own palette consts (c1A..c1C — the DLD
 * slate census, byte-honest); the shipped lesson objects are byte-pass-through
 * from the parts. STUDY-NEVER-REPRODUCE: every roster, figure, Illustration,
 * quiz item and exercise below is OUR OWN.
 */


/* ==================================================================
 * seat A — lesson 1.1 'Systems, Boundaries, Properties'
 * Thermodynamics ch.1 'The Energy Worldview' (the book's FIRST written
 * lesson; EXAM-GAP LANE RUN 7, the ALL-SUBJECTS rotation slot 7:
 * engineering/thermodynamics — authored orchestrator-solo after the
 * gateway's empty-response wall killed both seat launches, the run-5/6
 * precedent).
 *
 * Every arithmetic fact is pinned in
 * docs/research/thermodynamics-ch01-wip/pin_check_thermo1.py (112/112
 * GREEN, run before any prose). Official ground this fire:
 * GATE 2026 ME syllabus Section 3 (gate2026.iitg.ac.in, ME_2026_Syllabus.pdf,
 * the Thermodynamics line transcribed verbatim) and the NCEES FE Mechanical
 * CBT specs (ncees.org, item 11 'Thermodynamics', 10-15 questions, topics
 * A-K). STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat A palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c1A = {
  ink: '#1e293b', // primary text — slate ink
  mid: '#64748b', // mid text — slate secondary
  teal: '#059669', // secondary structure, captions
  tealInk: '#334155', // slate ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#7c3aed', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / negative verdict
  green: '#2563eb', // structure strokes — boxes, axes, node circles
  panel: '#e2e8f0', // light slate fill
  panel2: '#e2e8f0', // light slate fill
  sep: '#94a3b8', // light separators
  faint: '#94a3b8', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#ffffff',
}
const f1A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1A = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* therm1A SVG helpers (plain text only — no $, minus is U+2212)       */
/* ------------------------------------------------------------------ */
const therm1ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1A(x)}" y="${r1A(y)}" font-family="${f1A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm1ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1A.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r1A(x1)}" y1="${r1A(y1)}" x2="${r1A(x2)}" y2="${r1A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm1ADot = (x: number, y: number, color = c1A.ink, r = 3.5): string =>
  `<circle cx="${r1A(x)}" cy="${r1A(y)}" r="${r}" fill="${color}"/>`

const therm1ARrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1A(x)}" y="${r1A(y)}" width="${r1A(w)}" height="${r1A(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm1ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1A(x)}" y="${r1A(y)}" width="${r1A(w)}" height="${r1A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm1AArrow = (x1: number, y1: number, x2: number, y2: number, color = c1A.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return therm1ALine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1A(x2)},${r1A(y2)} ${r1A(bx + px * 4.5)},${r1A(by + py * 4.5)} ${r1A(bx - px * 4.5)},${r1A(by - py * 4.5)}" fill="${color}"/>`
}

const therm1ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the system taxonomy: closed / open / isolated */
const therm1AFig1 = (): string => {
  const parts: string[] = []
  const panels: Array<{ x: number; name: string; sub: string }> = [
    { x: 12, name: 'CLOSED SYSTEM', sub: 'energy crosses, mass does not' },
    { x: 272, name: 'OPEN SYSTEM', sub: 'both mass and energy cross' },
    { x: 532, name: 'ISOLATED SYSTEM', sub: 'nothing crosses the boundary' },
  ]
  for (const p of panels) {
    parts.push(therm1ATxt(p.x + 105, 26, p.name, 13, c1A.tealInk, 'middle', '700'))
    parts.push(therm1ATxt(p.x + 105, 44, p.sub, 11, c1A.mid, 'middle'))
    // the boundary (dashed) and the system (solid)
    parts.push(therm1ARect(p.x + 12, 62, 186, 128, c1A.paper, c1A.sep, 1.6))
    parts.push(`<rect x="${r1A(p.x + 30)}" y="${r1A(84)}" width="150" height="84" rx="10" fill="${c1A.panel}" stroke="${c1A.green}" stroke-width="2.4" stroke-dasharray="6 4"/>`)
    // a few gas molecules inside
    const dots: Array<[number, number]> = [[70, 108], [95, 122], [120, 100], [145, 126], [88, 146], [130, 144], [158, 108], [62, 130]]
    for (const [dx, dy] of dots) parts.push(therm1ADot(p.x + dx, dy, c1A.teal, 3))
  }
  // panel 1: energy arrow crosses, mass does not (a wall mark)
  parts.push(therm1AArrow(105, 216, 105, 178, c1A.amber, 2.6))
  parts.push(therm1ATxt(105, 234, 'energy only', 11.5, c1A.amber))
  parts.push(therm1ALine(196, 202, 216, 202, c1A.red, 2.4))
  parts.push(therm1ALine(196, 212, 216, 212, c1A.red, 2.4, ''))
  parts.push(therm1ATxt(170, 240, 'mass: no path', 11, c1A.red))
  // panel 2: mass in, mass out, energy out
  parts.push(therm1AArrow(278, 200, 316, 200, c1A.teal, 2.6))
  parts.push(therm1ATxt(292, 220, 'mass in', 11, c1A.teal))
  parts.push(therm1AArrow(452, 200, 490, 200, c1A.teal, 2.6))
  parts.push(therm1ATxt(486, 220, 'mass out', 11, c1A.teal, 'start'))
  parts.push(therm1AArrow(377, 178, 377, 140, c1A.amber, 2.6))
  parts.push(therm1ATxt(400, 148, 'energy', 11, c1A.amber, 'start'))
  // panel 3: nothing crosses — a closed switch mark
  parts.push(therm1ALine(600, 202, 622, 202, c1A.red, 2.6))
  parts.push(therm1ALine(600, 214, 622, 214, c1A.red, 2.6))
  parts.push(therm1ATxt(636, 212, 'no crossing', 11, c1A.red, 'start'))
  return therm1ASvg(760, 252, 'The three system classes: closed, open, isolated', parts)
}

/* Fig 2 — the piston-cylinder closed system */
const therm1AFig2 = (): string => {
  const p: string[] = []
  // cylinder walls
  p.push(therm1ARect(150, 48, 14, 178, c1A.panel, c1A.ink, 2.2))
  p.push(therm1ARect(256, 48, 14, 178, c1A.panel, c1A.ink, 2.2))
  // gas region (the system)
  p.push(therm1ARect(164, 92, 92, 134, c1A.panel, 'none', 0))
  p.push(therm1ARect(164, 92, 92, 134, 'none', c1A.red, 2.2))
  // molecules
  for (const [dx, dy] of [[180, 110], [206, 124], [232, 108], [188, 148], [222, 150], [238, 132], [176, 168], [212, 182], [236, 176], [198, 196]] as Array<[number, number]>) p.push(therm1ADot(dx, dy, c1A.teal, 3))
  // piston slab
  p.push(therm1ARect(164, 56, 92, 36, c1A.panel2, c1A.green, 2.4))
  p.push(therm1ALine(164, 74, 256, 74, c1A.green, 1.6))
  // load arrow on the piston
  p.push(therm1AArrow(210, 8, 210, 48, c1A.orange, 2.6))
  p.push(therm1ATxt(236, 20, 'load', 11.5, c1A.orange, 'start'))
  // labels
  p.push(therm1ATxt(210, 122, 'the system:', 12.5, c1A.tealInk, 'middle', '700'))
  p.push(therm1ATxt(210, 138, 'the gas inside', 12, c1A.tealInk))
  p.push(therm1ATxt(318, 108, 'boundary (red)', 11.5, c1A.red, 'start'))
  p.push(therm1ALine(286, 104, 312, 104, c1A.red, 1.6, ''))
  p.push(therm1ATxt(318, 134, 'piston: movable boundary', 11.5, c1A.ink, 'start'))
  p.push(therm1ATxt(318, 158, 'surroundings: everything outside', 11.5, c1A.mid, 'start'))
  p.push(therm1ATxt(150, 100, 'mass stays in', 11.5, c1A.teal, 'end'))
  p.push(therm1ATxt(150, 118, 'energy may cross', 11.5, c1A.amber, 'end'))
  return therm1ASvg(540, 252, 'A piston-cylinder device: the gas is the system, the piston is a movable boundary', p)
}

/* Fig 3 — the continuum idea, molecular view versus continuum view */
const therm1AFig3 = (): string => {
  const p: string[] = []
  // left: molecular view
  p.push(therm1ARect(16, 40, 300, 150, c1A.paper, c1A.sep, 1.6))
  p.push(therm1ATxt(166, 28, 'MOLECULAR VIEW', 12.5, c1A.tealInk, 'middle', '700'))
  const mol: Array<[number, number]> = [
    [44, 62], [78, 74], [110, 58], [148, 70], [184, 62], [220, 78], [256, 64], [288, 76],
    [52, 100], [90, 112], [126, 96], [166, 108], [204, 98], [242, 110], [278, 102],
    [60, 140], [96, 152], [136, 140], [176, 150], [214, 142], [252, 154], [284, 144],
    [70, 176], [110, 184], [150, 178], [192, 184], [232, 180], [268, 184],
  ]
  for (const [dx, dy] of mol) p.push(therm1ADot(dx, dy, c1A.teal, 3))
  // a gap annotation
  p.push(therm1AArrow(120, 84, 96, 104, c1A.orange, 2))
  p.push(therm1ATxt(150, 88, 'mean free path ~ 68 nm', 11, c1A.orange, 'start'))
  // right: continuum view
  p.push(therm1ARect(404, 40, 300, 150, c1A.paper, c1A.sep, 1.6))
  p.push(therm1ATxt(554, 28, 'CONTINUUM VIEW', 12.5, c1A.tealInk, 'middle', '700'))
  p.push(therm1ARect(422, 58, 264, 114, c1A.panel, 'none', 0))
  // smooth iso-density curves (dashed) sweeping down-right
  p.push(`<path d="M 422 96 C 480 88, 560 92, 686 116" fill="none" stroke="${c1A.teal}" stroke-width="2"/>`)
  p.push(`<path d="M 422 128 C 486 122, 566 126, 686 146" fill="none" stroke="${c1A.teal}" stroke-width="2"/>`)
  p.push(`<path d="M 422 158 C 492 154, 570 158, 686 168" fill="none" stroke="${c1A.teal}" stroke-width="2"/>`)
  p.push(therm1ATxt(554, 76, 'density = a smooth function of position', 11.5, c1A.ink))
  p.push(therm1ATxt(554, 164, 'no molecules, only fields', 11, c1A.mid))
  // bottom note
  p.push(therm1ATxt(380, 224, 'air at 0 °C, 101.325 kPa: ~2.69×10⁷ molecules fit in a 1 μm cube — about 14.7 mean free paths to a side', 11.5, c1A.tealInk))
  return therm1ASvg(740, 244, 'The continuum assumption: molecules versus smooth fields', p)
}

/* Fig 4 — pressure measurement: barometer and U-tube gauge */
const therm1AFig4 = (): string => {
  const p: string[] = []
  p.push(therm1ATxt(150, 18, 'THE BAROMETER', 12.5, c1A.tealInk, 'middle', '700'))
  p.push(therm1ATxt(560, 26, 'THE U-TUBE GAUGE', 12.5, c1A.tealInk, 'middle', '700'))
  // left: barometer
  p.push(therm1ARect(120, 44, 26, 176, c1A.paper, c1A.ink, 2.2))
  p.push(`<rect x="122" y="60" width="22" height="140" fill="${c1A.panel}" stroke="none"/>`)
  p.push(therm1ALine(146, 206, 240, 206, c1A.ink, 2.4))
  p.push(therm1ARect(96, 206, 148, 26, c1A.panel, c1A.ink, 2.2))
  p.push(therm1ATxt(170, 224, 'mercury pool', 11, c1A.tealInk))
  // column height h
  p.push(therm1ALine(100, 60, 100, 206, c1A.amber, 1.6, '4 3'))
  p.push(therm1ALine(96, 60, 104, 60, c1A.amber, 1.6))
  p.push(therm1ALine(96, 206, 104, 206, c1A.amber, 1.6))
  p.push(therm1ATxt(72, 136, 'h ≈ 760 mm', 12, c1A.amber, 'end'))
  p.push(therm1ATxt(180, 36, 'vacuum above the column', 11, c1A.mid))
  p.push(therm1ATxt(180, 252, 'P_atm = ρ g h ≈ 101.4 kPa at 760 mm', 12, c1A.tealInk))
  // right: U-tube
  p.push(therm1ARect(470, 70, 120, 80, c1A.paper, c1A.ink, 2.2))
  p.push(therm1ATxt(530, 116, 'the vessel', 11.5, c1A.ink))
  p.push(therm1ALine(508, 150, 508, 218, c1A.ink, 2.2))
  p.push(therm1ALine(572, 150, 572, 218, c1A.ink, 2.2))
  p.push(therm1ALine(508, 218, 572, 218, c1A.ink, 2.2))
  p.push(`<rect x="510" y="176" width="20" height="42" fill="${c1A.panel}" stroke="none"/>`)
  p.push(`<rect x="560" y="164" width="10" height="54" fill="${c1A.panel}" stroke="none"/>`)
  p.push(therm1ALine(484, 176, 508, 176, c1A.amber, 1.6, '4 3'))
  p.push(therm1ALine(588, 164, 572, 164, c1A.amber, 1.6, '4 3'))
  p.push(therm1ATxt(452, 172, 'h', 12.5, c1A.amber, 'end'))
  p.push(therm1ATxt(600, 160, 'h', 12.5, c1A.amber, 'start'))
  p.push(therm1ATxt(530, 252, 'P_gauge = ρ g h — open end sees P_atm', 12, c1A.tealInk))
  p.push(therm1ATxt(530, 96, 'gas at P_abs', 11, c1A.teal))
  return therm1ASvg(740, 272, 'Pressure measurement: the mercury barometer and the U-tube manometer', p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol panel builder — a barometer column with a marked height */
const therm1ASolBaro = (hmm: number, pKpa: string, cap: string): string => {
  const p: string[] = []
  const topY = 206 - (hmm / 1000) * 190
  p.push(therm1ARect(70, 34, 24, 172, c1A.paper, c1A.ink, 2))
  p.push(`<rect x="72" y="${r1A(topY)}" width="20" height="${r1A(206 - topY)}" fill="${c1A.panel}" stroke="none"/>`)
  p.push(therm1ARect(48, 206, 140, 24, c1A.panel, c1A.ink, 2))
  p.push(therm1ALine(44, topY, 106, topY, c1A.amber, 1.6, '4 3'))
  p.push(therm1ATxt(112, topY - 8, `h = ${hmm} mm`, 12, c1A.amber, 'start'))
  p.push(therm1ATxt(118, 252, `P = ρ g h = ${pKpa}`, 12.5, c1A.tealInk))
  p.push(therm1AArrow(200, 20, 200, 44, c1A.orange, 2.2))
  p.push(therm1ATxt(224, 28, 'vacuum', 10.5, c1A.mid, 'start'))
  return therm1ASvg(300, 270, cap, p)
}

/* Sol panel builder — a loaded piston with its force census */
const therm1ASolPiston = (): string => {
  const p: string[] = []
  p.push(therm1ARect(60, 60, 14, 150, c1A.panel, c1A.ink, 2.2))
  p.push(therm1ARect(186, 60, 14, 150, c1A.panel, c1A.ink, 2.2))
  p.push(therm1ARect(74, 96, 112, 114, c1A.panel, c1A.red, 2.2))
  p.push(therm1ARect(74, 66, 112, 30, c1A.panel2, c1A.green, 2.4))
  p.push(therm1AArrow(130, 20, 130, 60, c1A.orange, 2.6))
  p.push(therm1ATxt(158, 34, 'P = 200 kPa', 12, c1A.orange, 'start'))
  p.push(therm1ATxt(130, 146, 'the gas', 12, c1A.tealInk))
  p.push(therm1ATxt(230, 88, 'd = 0.10 m', 12, c1A.ink, 'start'))
  p.push(therm1ALine(186, 96, 224, 96, c1A.sep, 1.4, '3 3'))
  p.push(therm1ATxt(230, 116, 'A = π/4 × d²', 12, c1A.ink, 'start'))
  p.push(therm1ATxt(230, 136, '  = 0.0078540 m²', 12, c1A.ink, 'start'))
  p.push(therm1ATxt(230, 156, 'F = P × A', 12, c1A.ink, 'start'))
  p.push(therm1ATxt(230, 176, '  = 1570.8 N', 12.5, c1A.teal, 'start', '700'))
  return therm1ASvg(350, 236, 'The piston-force census: pressure times area', p)
}

/* Sol panel builder — a U-tube manometer with a marked water column */
const therm1ASolMano = (): string => {
  const p: string[] = []
  p.push(therm1ARect(84, 40, 108, 66, c1A.paper, c1A.ink, 2.2))
  p.push(therm1ATxt(138, 78, 'the vessel', 11.5, c1A.ink))
  p.push(therm1ALine(110, 106, 110, 200, c1A.ink, 2.2))
  p.push(therm1ALine(166, 106, 166, 200, c1A.ink, 2.2))
  p.push(therm1ALine(110, 200, 166, 200, c1A.ink, 2.2))
  p.push(`<rect x="112" y="150" width="18" height="50" fill="${c1A.panel}" stroke="none"/>`)
  p.push(`<rect x="154" y="130" width="10" height="70" fill="${c1A.panel}" stroke="none"/>`)
  p.push(therm1ALine(70, 150, 110, 150, c1A.amber, 1.6, '4 3'))
  p.push(therm1ALine(186, 130, 166, 130, c1A.amber, 1.6, '4 3'))
  p.push(therm1ATxt(62, 144, '0.20 m', 11.5, c1A.amber, 'end'))
  p.push(therm1ATxt(138, 232, 'P_gauge = 1000 × 9.81 × 0.20', 12, c1A.tealInk))
  p.push(therm1ATxt(138, 252, '         = 1962 Pa ≈ 1.96 kPa', 12.5, c1A.teal, '', '700'))
  return therm1ASvg(280, 270, 'The water manometer: a 0.20 m column weighs 1962 Pa', p)
}


/* ==================================================================
 * seat B — lesson 1.2 'The Zeroth Law and Temperature'
 * Thermodynamics ch.1 'The Energy Worldview' (EXAM-GAP LANE RUN 7,
 * rotation slot 7: engineering/thermodynamics; authored orchestrator-solo
 * after the gateway's empty-response wall — the run-5/6 precedent).
 *
 * Every arithmetic fact is pinned in
 * docs/research/thermodynamics-ch01-wip/pin_check_thermo1.py (112/112
 * GREEN before prose). Official ground this fire: GATE 2026 ME syllabus
 * Section 3 (the Thermodynamics line) + the NCEES FE Mechanical CBT specs
 * item 11; SI anchors from the 2019 SI (the fixed Boltzmann constant).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat B palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c1B = {
  ink: '#1e293b',
  mid: '#64748b',
  teal: '#059669',
  tealInk: '#334155',
  amber: '#d97706',
  orange: '#7c3aed',
  red: '#dc2626',
  green: '#2563eb',
  panel: '#e2e8f0',
  panel2: '#e2e8f0',
  sep: '#94a3b8',
  faint: '#94a3b8',
  white: '#ffffff',
  paper: '#ffffff',
}
const f1B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1B = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* therm1B SVG helpers (plain text only — no $, minus is U+2212)       */
/* ------------------------------------------------------------------ */
const therm1BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1B(x)}" y="${r1B(y)}" font-family="${f1B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm1BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1B.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r1B(x1)}" y1="${r1B(y1)}" x2="${r1B(x2)}" y2="${r1B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm1BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1B(x)}" y="${r1B(y)}" width="${r1B(w)}" height="${r1B(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm1BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1B(x)}" y="${r1B(y)}" width="${r1B(w)}" height="${r1B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm1BArrow = (x1: number, y1: number, x2: number, y2: number, color = c1B.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return therm1BLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1B(x2)},${r1B(y2)} ${r1B(bx + px * 4.5)},${r1B(by + py * 4.5)} ${r1B(bx - px * 4.5)},${r1B(by - py * 4.5)}" fill="${color}"/>`
}

const therm1BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the zeroth-law transitivity diagram */
const therm1BFig1 = (): string => {
  const p: string[] = []
  // three systems
  const box = (x: number, y: number, name: string) => {
    p.push(therm1BRrect(x, y, 150, 70, 10, c1B.panel, c1B.green, 2.4))
    p.push(therm1BTxt(x + 75, y + 30, name, 14, c1B.tealInk, 'middle', '700'))
    p.push(therm1BTxt(x + 75, y + 50, 'in equilibrium with C', 10.5, c1B.mid))
  }
  box(20, 40, 'A')
  box(20, 190, 'B')
  box(400, 112, 'C (the thermometer)')
  // contacts A-C and B-C
  p.push(therm1BLine(170, 75, 400, 138, c1B.teal, 2.2))
  p.push(therm1BLine(170, 225, 400, 156, c1B.teal, 2.2))
  p.push(therm1BTxt(282, 88, 'no change on contact', 11, c1B.teal, 'middle', '700'))
  p.push(therm1BTxt(282, 214, 'no change on contact', 11, c1B.teal, 'middle', '700'))
  // the implied A-B equality
  p.push(therm1BLine(95, 110, 95, 190, c1B.amber, 2.4, '6 4'))
  p.push(therm1BTxt(110, 155, 'implied: A = B', 11.5, c1B.amber, 'start', '700'))
  // the verdict strip
  p.push(therm1BTxt(340, 246, 'all three share ONE property — the temperature', 12.5, c1B.tealInk))
  return therm1BSvg(560, 276, 'The zeroth law: A and B each in equilibrium with C are in equilibrium with each other', p)
}

/* Fig 2 — the four-scale ladder */
const therm1BFig2 = (): string => {
  const p: string[] = []
  // the Kelvin axis: 0 K at y=230, 373.15 K at y=40; scale 230-40=190 px per 373.15 K -> 0.509 px/K
  const yOf = (k: number) => 230 - (k / 373.15) * 190
  p.push(therm1BLine(120, 40, 120, 230, c1B.ink, 2.6))
  // anchors
  const anchors: Array<{ k: number; label: string; c: string }> = [
    { k: 0, label: '0 K = −273.15 °C = −459.67 °F = 0 R', c: c1B.red },
    { k: 233.15, label: '−40 °C = −40 °F = 233.15 K', c: c1B.orange },
    { k: 273.15, label: '0 °C = 273.15 K = 32 °F', c: c1B.amber },
    { k: 298.15, label: '25 °C = 298.15 K = 77 °F', c: c1B.ink },
    { k: 373.15, label: '100 °C = 373.15 K = 212 °F', c: c1B.tealInk },
  ]
  for (const a of anchors) {
    const y = yOf(a.k)
    p.push(therm1BLine(112, y, 128, y, a.c, 2.2))
    p.push(therm1BTxt(136, y + 4, a.label, 11.5, a.c, 'start'))
  }
  // the absolute-zero verdict
  p.push(therm1BTxt(300, 250, 'the Kelvin scale starts at the floor no temperature reaches', 11.5, c1B.mid))
  p.push(therm1BTxt(136, 62, 'the triple point (273.16 K) sits a hair above 0 °C — see the caption', 11, c1B.teal, 'start'))
  return therm1BSvg(560, 272, 'The four temperature scales drawn on one ladder with their shared anchors', p)
}

/* Fig 3 — the bimetallic strip */
const therm1BFig3 = (): string => {
  const p: string[] = []
  p.push(therm1BTxt(170, 30, 'TWO METALS, ONE ΔT, TWO ΔL', 12.5, c1B.tealInk, 'middle', '700'))
  // cold state: straight bonded strip
  p.push(therm1BRect(60, 60, 220, 14, c1B.panel, c1B.ink, 1.8))
  p.push(therm1BRect(60, 74, 220, 14, c1B.panel2, c1B.green, 1.8))
  p.push(therm1BTxt(170, 50, 'at T₁: straight', 12, c1B.tealInk))
  p.push(therm1BTxt(40, 70, 'brass', 11, c1B.ink, 'end'))
  p.push(therm1BTxt(40, 84, 'steel', 11, c1B.teal, 'end'))
  // hot state: curved strip (two arcs)
  p.push(`<path d="M 380 96 A 90 90 0 0 0 560 60" fill="none" stroke="${c1B.ink}" stroke-width="13"/>`)
  p.push(`<path d="M 380 110 A 90 90 0 0 0 560 76" fill="none" stroke="${c1B.green}" stroke-width="13"/>`)
  p.push(therm1BTxt(470, 140, 'at T₂ > T₁: bends toward the low-α metal', 12, c1B.tealInk))
  p.push(therm1BArrow(560, 100, 596, 100, c1B.orange, 2.4))
  p.push(therm1BTxt(560, 122, 'to the pointer', 11, c1B.orange))
  // the engine note
  p.push(therm1BTxt(300, 200, 'the metal with the LARGER α elongates more over the same ΔT', 12, c1B.tealInk))
  p.push(therm1BTxt(300, 220, 'brass α ≈ 20×10⁻⁶ /K > steel α = 12×10⁻⁶ /K — the strip curls toward the steel', 11.5, c1B.mid))
  return therm1BSvg(640, 240, 'The bimetallic strip: differential expansion turned into motion', p)
}

/* Fig 4 — the water anomaly curve */
const therm1BFig4 = (): string => {
  const p: string[] = []
  // axes: T from -4 to 12 C maps x 80..560 (40 px/C); rho 916..1000 maps y 200..40 (px)
  const xOf = (t: number) => 80 + (t + 4) * 40
  const yOf = (d: number) => 200 - ((d - 916) / 84) * 160
  p.push(therm1BLine(80, 40, 80, 200, c1B.ink, 2.4))
  p.push(therm1BLine(80, 200, 560, 200, c1B.ink, 2.4))
  p.push(therm1BTxt(60, 36, 'ρ kg/m³', 11, c1B.ink, 'start'))
  p.push(therm1BTxt(580, 214, 'T °C', 11, c1B.ink, 'start'))
  // ticks
  for (const t of [-4, 0, 4, 8, 12]) {
    p.push(therm1BLine(xOf(t), 200, xOf(t), 206, c1B.ink, 1.6))
    p.push(therm1BTxt(xOf(t), 220, `${t}`, 11, c1B.mid))
  }
  // the curve: rises from -4 to 4, falls after 4 (density max at 4)
  p.push(`<path d="M ${xOf(-4)} ${r1B(yOf(992.6))} C ${xOf(-1)} ${r1B(yOf(998))}, ${xOf(2)} ${r1B(yOf(999.85))}, ${xOf(4)} ${r1B(yOf(999.97))} C ${xOf(6)} ${r1B(yOf(999.71))}, ${xOf(9)} ${r1B(yOf(998.6))}, ${xOf(12)} ${r1B(yOf(997))}" fill="none" stroke="${c1B.green}" stroke-width="2.6"/>`)
  // markers
  p.push(therm1BLine(xOf(4), yOf(999.97), xOf(4), 200, c1B.amber, 1.6, '4 3'))
  p.push(therm1BTxt(xOf(4), yOf(999.97) - 10, 'max ≈ 999.97 at ~4 °C', 11.5, c1B.amber, 'start'))
  p.push(therm1BLine(xOf(0), 200, xOf(0), yOf(999.84), c1B.sep, 1.4, '4 3'))
  p.push(therm1BTxt(xOf(0) + 6, yOf(999.84) - 8, '999.84 at 0 °C', 11, c1B.mid, 'start'))
  // ice level
  p.push(therm1BLine(80, yOf(917), 620, yOf(917), c1B.red, 2))
  p.push(therm1BTxt(120, yOf(917) - 8, 'ice ≈ 917 kg/m³ — floats', 11.5, c1B.red, 'start'))
  return therm1BSvg(760, 244, 'The water anomaly: density peaks near 4 °C, so both colder and warmer water expand', p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol panel — the conversion ladder (212 F to C and K) */
const therm1BSolLadder = (): string => {
  const p: string[] = []
  p.push(therm1BTxt(150, 26, '212 °F  →  (212 − 32)/1.8  →  100 °C  →  +273.15  →  373.15 K', 12, c1B.tealInk))
  p.push(therm1BLine(30, 44, 470, 44, c1B.sep, 1.4))
  p.push(therm1BRrect(60, 60, 110, 44, 8, c1B.panel, c1B.orange, 2.2))
  p.push(therm1BTxt(115, 88, '212 °F', 13, c1B.orange, 'middle', '700'))
  p.push(therm1BArrow(178, 82, 240, 82, c1B.mid, 2))
  p.push(therm1BRrect(248, 60, 110, 44, 8, c1B.panel, c1B.amber, 2.2))
  p.push(therm1BTxt(303, 88, '100 °C', 13, c1B.amber, 'middle', '700'))
  p.push(therm1BArrow(366, 82, 428, 82, c1B.mid, 2))
  p.push(therm1BRrect(436, 60, 110, 44, 8, c1B.panel, c1B.teal, 2.2))
  p.push(therm1BTxt(491, 88, '373.15 K', 13, c1B.teal, 'middle', '700'))
  p.push(therm1BTxt(300, 140, 'the same temperature wearing three uniforms', 11.5, c1B.mid))
  return therm1BSvg(600, 156, 'The 212 °F ladder: subtract 32, divide by 1.8, add 273.15', p)
}

/* Sol panel — the expansion before/after (Al rod 2.000 m, ΔT = 50 K) */
const therm1BSolRod = (): string => {
  const p: string[] = []
  // cold rod
  p.push(therm1BRrect(40, 70, 320, 18, 6, c1B.panel, c1B.ink, 2))
  p.push(therm1BTxt(200, 60, 'L₀ = 2.000 m at T₁', 11.5, c1B.ink))
  // hot rod
  p.push(therm1BRrect(40, 130, 322.3, 18, 6, c1B.panel2, c1B.orange, 2))
  p.push(therm1BTxt(200, 160, 'L = 2.00230 m at T₂', 11.5, c1B.orange))
  // the growth
  p.push(therm1BLine(360, 130, 360, 148, c1B.amber, 2))
  p.push(therm1BTxt(392, 144, 'ΔL = α L₀ ΔT', 12, c1B.tealInk, 'start'))
  p.push(therm1BTxt(392, 164, '   = 23×10⁻⁶ × 2.000 × 50', 12, c1B.tealInk, 'start'))
  p.push(therm1BTxt(392, 184, '   = 2.30 mm', 13, c1B.teal, 'start', '700'))
  return therm1BSvg(560, 200, 'The aluminium rod before and after: 2.30 mm of growth on 2 metres', p)
}

/* Sol panel — the crossover number line (T = −40) */
const therm1BSolCross = (): string => {
  const p: string[] = []
  // a T axis from -60 to +20 C: x 60..540 (6 px/C)
  const xOf = (t: number) => 60 + (t + 60) * 6
  p.push(therm1BLine(40, 100, 560, 100, c1B.ink, 2.4))
  for (const t of [-60, -40, -20, 0, 20]) {
    p.push(therm1BLine(xOf(t), 94, xOf(t), 106, c1B.ink, 1.8))
    p.push(therm1BTxt(xOf(t), 124, `${t} °C`, 11, c1B.mid))
  }
  p.push(therm1BRrect(xOf(-40) - 44, 60, 88, 26, 6, c1B.panel, c1B.orange, 2.2))
  p.push(therm1BTxt(xOf(-40), 78, 'T = −40', 12, c1B.orange, 'middle', '700'))
  p.push(therm1BTxt(300, 158, 'T = 1.8T + 32  ⇒  −0.8T = 32  ⇒  T = −40 — the two scales agree exactly once', 12, c1B.tealInk))
  p.push(therm1BTxt(300, 178, 'everywhere else the Fahrenheit number runs ahead (ΔT: 1 °C = 1.8 °F)', 11, c1B.mid))
  return therm1BSvg(600, 196, 'The crossover: −40 is the same reading on both scales', p)
}


/* ==================================================================
 * seat C — lesson 1.3 'Processes and Cycles'
 * Thermodynamics ch.1 'The Energy Worldview' (EXAM-GAP LANE RUN 7,
 * rotation slot 7: engineering/thermodynamics; authored orchestrator-solo
 * after the gateway's empty-response wall — the run-5/6 precedent).
 *
 * Every arithmetic fact is pinned in
 * docs/research/thermodynamics-ch01-wip/pin_check_thermo1.py (120/120
 * GREEN before prose). Official ground this fire: GATE 2026 ME syllabus
 * Section 3 (the Thermodynamics line) + the NCEES FE Mechanical CBT specs
 * item 11 (topics D and F). STUDY-NEVER-REPRODUCE: every figure,
 * Illustration, quiz item and exercise below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c1C = {
  ink: '#1e293b',
  mid: '#64748b',
  teal: '#059669',
  tealInk: '#334155',
  amber: '#d97706',
  orange: '#7c3aed',
  red: '#dc2626',
  green: '#2563eb',
  panel: '#e2e8f0',
  panel2: '#e2e8f0',
  sep: '#94a3b8',
  faint: '#94a3b8',
  white: '#ffffff',
  paper: '#ffffff',
}
const f1C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1C = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* therm1C SVG helpers (plain text only — no $, minus is U+2212)       */
/* ------------------------------------------------------------------ */
const therm1CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1C(x)}" y="${r1C(y)}" font-family="${f1C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm1CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1C.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r1C(x1)}" y1="${r1C(y1)}" x2="${r1C(x2)}" y2="${r1C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm1CRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1C(x)}" y="${r1C(y)}" width="${r1C(w)}" height="${r1C(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm1CArrow = (x1: number, y1: number, x2: number, y2: number, color = c1C.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return therm1CLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1C(x2)},${r1C(y2)} ${r1C(bx + px * 4.5)},${r1C(by + py * 4.5)} ${r1C(bx - px * 4.5)},${r1C(by - py * 4.5)}" fill="${color}"/>`
}

const therm1CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the four named processes from ONE initial state on P-v */
const therm1CFig1 = (): string => {
  const p: string[] = []
  // axes: V 0..0.05 m^3 maps x 70..560 (9800 px per m^3); P 0..600 kPa maps y 210..30 (0.3 px/kPa)
  const xOf = (v: number) => 70 + v * 9800
  const yOf = (pK: number) => 210 - pK * 0.3
  p.push(therm1CLine(70, 30, 70, 210, c1C.ink, 2.6))
  p.push(therm1CLine(70, 210, 560, 210, c1C.ink, 2.6))
  p.push(therm1CTxt(52, 14, 'P kPa', 11, c1C.ink, 'start'))
  p.push(therm1CTxt(566, 226, 'V m³', 11, c1C.ink, 'start'))
  // ticks
  for (const v of [0.01, 0.02, 0.03, 0.04]) {
    p.push(therm1CLine(xOf(v), 210, xOf(v), 216, c1C.ink, 1.6))
    p.push(therm1CTxt(xOf(v), 232, String(v), 11, c1C.mid))
  }
  for (const pk of [200, 400, 600]) {
    p.push(therm1CLine(64, yOf(pk), 70, yOf(pk), c1C.ink, 1.6))
    p.push(therm1CTxt(58, yOf(pk) + 4, String(pk), 11, c1C.mid, 'end'))
  }
  // the common initial state 1 (200 kPa, 0.02)
  const x1 = xOf(0.02), y1 = yOf(200)
  p.push(`<circle cx="${r1C(x1)}" cy="${r1C(y1)}" r="5" fill="${c1C.red}"/>`)
  p.push(therm1CTxt(x1 - 10, y1 - 14, 'state 1 (200 kPa, 0.02 m³)', 11.5, c1C.red, 'end'))
  // isobaric: horizontal to 0.04
  p.push(therm1CLine(x1, y1, xOf(0.04), y1, c1C.amber, 2.4))
  p.push(therm1CTxt(xOf(0.04), y1 - 10, 'isobaric (P constant)', 11.5, c1C.amber, 'end'))
  // (the isobar label rides above its own line, right-aligned; state 1 moved above-left)
  // isochoric: vertical from state 1 up to 500 kPa
  p.push(therm1CLine(x1, y1, x1, yOf(500), c1C.teal, 2.4))
  p.push(therm1CTxt(x1 + 8, yOf(500), 'isochoric (V constant)', 11.5, c1C.teal, 'start'))
  // isothermal hyperbola: P = 200*0.02/V
  const isoPts: string[] = []
  for (let i = 0; i <= 20; i++) {
    const v = 0.02 + (i / 20) * 0.02
    const pK = 200 * 0.02 / v
    isoPts.push(`${r1C(xOf(v))},${r1C(yOf(pK))}`)
  }
  p.push(`<polyline points="${isoPts.join(' ')}" fill="none" stroke="${c1C.green}" stroke-width="2.4"/>`)
  p.push(therm1CTxt(400, 154, 'isothermal (PV = C)', 11.5, c1C.green))
  // adiabatic: P = 200*(0.02/V)^1.4
  const adPts: string[] = []
  for (let i = 0; i <= 20; i++) {
    const v = 0.02 + (i / 20) * 0.02
    const pK = 200 * Math.pow(0.02 / v, 1.4)
    adPts.push(`${r1C(xOf(v))},${r1C(yOf(pK))}`)
  }
  p.push(`<polyline points="${adPts.join(' ')}" fill="none" stroke="${c1C.orange}" stroke-width="2.4"/>`)
  p.push(therm1CTxt(380, 196, 'adiabatic (PV¹·⁴ = C, steeper)', 11.5, c1C.orange))
  return therm1CSvg(600, 252, 'Four named processes from one initial state on the P-v diagram', p)
}

/* Fig 2 — the triangle cycle with the shaded 0.5 kJ area */
const therm1CFig2 = (): string => {
  const p: string[] = []
  const xOf = (v: number) => 70 + v * 12000 // 0.02->310, 0.03->430
  const yOf = (pK: number) => 210 - pK * 0.34 // 200->142, 100->176
  const X1 = xOf(0.02), Y1 = yOf(200), X2 = xOf(0.03), Y2 = Y1, X3 = X2, Y3 = yOf(100)
  // the enclosed area (shaded)
  p.push(`<polygon points="${r1C(X1)},${r1C(Y1)} ${r1C(X2)},${r1C(Y2)} ${r1C(X3)},${r1C(Y3)}" fill="${c1C.panel}" stroke="none"/>`)
  // axes
  p.push(therm1CLine(70, 30, 70, 210, c1C.ink, 2.6))
  p.push(therm1CLine(70, 210, 560, 210, c1C.ink, 2.6))
  p.push(therm1CTxt(52, 34, 'P kPa', 11, c1C.ink, 'start'))
  p.push(therm1CTxt(566, 226, 'V m³', 11, c1C.ink, 'start'))
  // the three states
  p.push(therm1CTxt(X1 - 10, Y1 - 4, 'state 1 (200, 0.02)', 11.5, c1C.tealInk, 'end'))
  p.push(therm1CTxt(X2 + 10, Y2 - 4, 'state 2 (200, 0.03)', 11.5, c1C.tealInk, 'start'))
  p.push(therm1CTxt(X3 + 10, Y3 + 4, 'state 3 (100, 0.03)', 11.5, c1C.tealInk, 'start'))
  // the processes with arrows
  p.push(therm1CArrow(X1, Y1, X2, Y2, c1C.amber, 2.6))
  p.push(therm1CTxt((X1 + X2) / 2, Y1 - 10, '1→2: +2.0 kJ', 11.5, c1C.amber))
  p.push(therm1CArrow(X3, Y3, X3, Y2, c1C.teal, 2.6))
  p.push(therm1CTxt(X3 + 10, (Y2 + Y3) / 2, '2→3: 0 kJ', 11.5, c1C.teal, 'start'))
  p.push(therm1CArrow(X3, Y3, X1, Y1, c1C.orange, 2.6))
  p.push(therm1CTxt((X1 + X3) / 2 - 10, Y3 + 24, '3→1: −1.5 kJ', 11.5, c1C.orange))
  // the area label
  p.push(therm1CTxt((X1 + X3) / 2 - 10, Y3 + 6, 'area = 0.5 kJ', 12, c1C.red, 'middle', '700'))
  p.push(therm1CTxt(300, 246, 'clockwise loop: W_net = +0.5 kJ — a work-PRODUCING cycle', 12, c1C.tealInk))
  return therm1CSvg(600, 262, 'The three-process teaching cycle with its 0.5 kJ loop area', p)
}

/* Fig 3 — the polytropic exponent ladder */
const therm1CFig3 = (): string => {
  const p: string[] = []
  const xOf = (v: number) => 70 + v * 9800
  const yOf = (pK: number) => 210 - pK * 0.3
  p.push(therm1CLine(70, 30, 70, 210, c1C.ink, 2.6))
  p.push(therm1CLine(70, 210, 560, 210, c1C.ink, 2.6))
  p.push(therm1CTxt(52, 34, 'P kPa', 11, c1C.ink, 'start'))
  p.push(therm1CTxt(566, 226, 'V m³', 11, c1C.ink, 'start'))
  // n = 0: horizontal at 200 kPa
  p.push(therm1CLine(xOf(0.02), yOf(200), xOf(0.042), yOf(200), c1C.amber, 2.4))
  p.push(therm1CTxt(xOf(0.042), yOf(200) + 18, 'n = 0 — isobaric', 11.5, c1C.amber, 'end'))
  // n = 1: isothermal
  const iso: string[] = []
  for (let i = 0; i <= 16; i++) {
    const v = 0.02 + (i / 16) * 0.022
    iso.push(`${r1C(xOf(v))},${r1C(yOf(200 * 0.02 / v))}`)
  }
  p.push(`<polyline points="${iso.join(' ')}" fill="none" stroke="${c1C.green}" stroke-width="2.4"/>`)
  p.push(therm1CTxt(xOf(0.036), yOf(111) - 46, 'n = 1 — isothermal (ideal gas)', 11.5, c1C.green, 'start'))
  // n = 1.4: adiabatic
  const ad: string[] = []
  for (let i = 0; i <= 16; i++) {
    const v = 0.02 + (i / 16) * 0.022
    ad.push(`${r1C(xOf(v))},${r1C(yOf(200 * Math.pow(0.02 / v, 1.4)))}`)
  }
  p.push(`<polyline points="${ad.join(' ')}" fill="none" stroke="${c1C.orange}" stroke-width="2.4"/>`)
  p.push(therm1CTxt(xOf(0.0325), yOf(180) + 14, 'n = 1.4 — adiabatic (air)', 11.5, c1C.orange, 'start'))
  // n = infinity: vertical at 0.02
  p.push(therm1CLine(xOf(0.02), yOf(200), xOf(0.02), yOf(560), c1C.teal, 2.4))
  p.push(therm1CTxt(xOf(0.02) - 8, yOf(560) + 2, 'n → ∞ — isochoric', 11.5, c1C.teal, 'end'))
  // the ladder verdict
  p.push(therm1CTxt(300, 244, 'one family, PVⁿ = C — the exponent picks the process', 12, c1C.tealInk))
  return therm1CSvg(600, 258, 'The polytropic ladder: n = 0, 1, 1.4 and infinity from one state', p)
}

/* Fig 4 — the plant skeleton: boiler -> turbine -> condenser -> pump */
const therm1CFig4 = (): string => {
  const p: string[] = []
  const box = (x: number, y: number, name: string, sub: string, stroke: string) => {
    p.push(therm1CRrect(x, y, 130, 58, 8, c1C.panel, stroke, 2.2))
    p.push(therm1CTxt(x + 65, y + 25, name, 13, c1C.tealInk, 'middle', '700'))
    p.push(therm1CTxt(x + 65, y + 44, sub, 10.5, c1C.mid))
  }
  box(60, 50, 'BOILER', 'heat in, at high P', c1C.amber)
  box(340, 50, 'TURBINE', 'shaft work out', c1C.orange)
  box(340, 160, 'CONDENSER', 'heat out, at low P', c1C.teal)
  box(60, 160, 'PUMP', 'pressure back up', c1C.green)
  // the loop arrows
  p.push(therm1CArrow(190, 79, 340, 79, c1C.orange, 2.6))
  p.push(therm1CTxt(265, 70, 'steam', 11.5, c1C.mid))
  p.push(therm1CArrow(405, 108, 405, 160, c1C.teal, 2.6))
  p.push(therm1CTxt(430, 136, 'exhaust', 11.5, c1C.mid, 'start'))
  p.push(therm1CArrow(340, 189, 190, 189, c1C.ink, 2.6))
  p.push(therm1CTxt(265, 206, 'liquid', 11.5, c1C.mid))
  p.push(therm1CArrow(125, 160, 125, 108, c1C.green, 2.6))
  p.push(therm1CTxt(140, 136, 'feed', 11.5, c1C.mid, 'start'))
  // the verdict strip
  p.push(therm1CTxt(300, 250, 'four steady-flow devices, one closed chain — the Rankine skeleton (depth in ch.9)', 12, c1C.tealInk))
  return therm1CSvg(600, 264, 'The plant skeleton: boiler, turbine, condenser and pump in one loop', p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol panel — the double compression compared (400 vs 527.8 kPa) */
const therm1CSolCompare = (): string => {
  const p: string[] = []
  const xOf = (v: number) => 60 + v * 7000 // 0.01->130, 0.02->200
  const yOf = (pK: number) => 190 - pK * 0.28 // 200->134, 400->78, 527.8->42
  p.push(therm1CLine(60, 30, 60, 190, c1C.ink, 2.4))
  p.push(therm1CLine(60, 190, 420, 190, c1C.ink, 2.4))
  p.push(therm1CTxt(44, 34, 'P kPa', 11, c1C.ink, 'start'))
  p.push(therm1CTxt(426, 206, 'V m³', 11, c1C.ink, 'start'))
  // state 1
  p.push(`<circle cx="${r1C(xOf(0.02))}" cy="${r1C(yOf(200))}" r="4.5" fill="${c1C.red}"/>`)
  p.push(therm1CTxt(xOf(0.02) + 10, yOf(200) + 14, '1 (200, 0.02)', 11, c1C.tealInk, 'start'))
  // isothermal endpoint 2 (400, 0.01)
  p.push(`<circle cx="${r1C(xOf(0.01))}" cy="${r1C(yOf(400))}" r="4.5" fill="${c1C.green}"/>`)
  p.push(therm1CTxt(xOf(0.01) + 10, yOf(400), '2: 400 kPa', 11.5, c1C.green, 'start'))
  // adiabatic endpoint 2' (527.8, 0.01)
  p.push(`<circle cx="${r1C(xOf(0.01))}" cy="${r1C(yOf(527.8))}" r="4.5" fill="${c1C.orange}"/>`)
  p.push(therm1CTxt(xOf(0.01) + 10, yOf(527.8) + 2, "2′: 527.8 kPa", 11.5, c1C.orange, 'start'))
  // the two paths
  p.push(therm1CLine(xOf(0.02), yOf(200), xOf(0.01), yOf(400), c1C.green, 2.2))
  p.push(therm1CLine(xOf(0.02), yOf(200), xOf(0.01), yOf(527.8), c1C.orange, 2.2, ''))
  p.push(therm1CTxt(240, 244, 'same endpoints? same V2 — the adiabatic path lands HIGHER (compression heats the gas)', 11.5, c1C.tealInk))
  p.push(therm1CTxt(240, 262, 'the multiplier: 2⁰·⁴ = 1.3195 — the adiabatic pressure is 1.32× the isothermal one', 11.5, c1C.mid))
  return therm1CSvg(480, 276, 'The double compression compared: 400 kPa isothermal against 527.8 kPa adiabatic', p)
}

/* Sol panel — the triangle cycle W_net census */
const therm1CSolTriangle = (): string => {
  const p: string[] = []
  const X1 = 310, X2 = 430, Y1 = 142, Y3 = 176
  p.push(`<polygon points="${X1},${Y1} ${X2},${Y1} ${X2},${Y3}" fill="${c1C.panel}" stroke="none"/>`)
  p.push(therm1CLine(60, 30, 60, 190, c1C.ink, 2.4))
  p.push(therm1CLine(60, 190, 430, 190, c1C.ink, 2.4))
  p.push(therm1CTxt(44, 34, 'P kPa', 11, c1C.ink, 'start'))
  p.push(therm1CTxt(436, 206, 'V m³', 11, c1C.ink, 'start'))
  p.push(therm1CLine(310, Y1, 430, Y1, c1C.amber, 2.4))
  p.push(therm1CLine(430, Y1, 430, Y3, c1C.teal, 2.4))
  p.push(therm1CLine(430, Y3, 310, Y1, c1C.orange, 2.4))
  p.push(therm1CTxt(300, 128, '1→2: +2.0 kJ', 11.5, c1C.amber, 'end'))
  p.push(therm1CTxt(444, (Y1 + Y3) / 2, '2→3: 0', 11.5, c1C.teal, 'start'))
  p.push(therm1CTxt(360, 172, '3→1: −1.5 kJ', 11.5, c1C.orange, 'start'))
  p.push(therm1CTxt(370, 100, 'the area:', 12, c1C.red, 'middle', '700'))
  p.push(therm1CTxt(370, 116, '½ × 100 × 0.01', 11.5, c1C.red))
  p.push(therm1CTxt(370, 132, '= 0.5 kJ', 12, c1C.red, 'middle', '700'))
  p.push(therm1CTxt(240, 246, 'W_net = 2.0 + 0 − 1.5 = +0.5 kJ — the loop area, priced twice and agreeing', 12, c1C.tealInk))
  return therm1CSvg(480, 260, 'The triangle cycle: W_net read from the three processes and from the area', p)
}

/* Sol panel — the polytropic P2 census (150 kPa, 3x compression, n = 1.3) */
const therm1CSolPoly = (): string => {
  const p: string[] = []
  p.push(therm1CRrect(40, 40, 180, 30, 6, c1C.panel, c1C.ink, 1.8))
  p.push(therm1CTxt(130, 60, 'P₁V₁ⁿ = P₂V₂ⁿ', 13, c1C.tealInk, 'middle', '700'))
  p.push(therm1CTxt(130, 100, 'P₂ = 150 × (0.03/0.01)¹·³', 12.5, c1C.ink))
  p.push(therm1CTxt(130, 122, '   = 150 × 3¹·³', 12.5, c1C.ink))
  p.push(therm1CTxt(130, 144, '   = 150 × 4.17117', 12.5, c1C.ink))
  p.push(therm1CTxt(130, 170, 'P₂ = 625.68 kPa', 14, c1C.teal, 'middle', '700'))
  p.push(therm1CTxt(130, 196, 'the same solve at n = 1: P₂ = 450 kPa', 11.5, c1C.mid))
  p.push(therm1CTxt(130, 214, 'n = 1.4 (air): P₂ = 150 × 4.6555 = 698.3 kPa', 11.5, c1C.mid))
  return therm1CSvg(280, 240, 'The polytropic endpoint census at n = 1.3, 1 and 1.4', p)
}

export const lessonTherm1A: Lesson = {
  id: 'therm-systems-boundaries-properties',
  number: '1.1',
  title: 'Systems, Boundaries, Properties',
  concepts: [
    'system and boundary', 'closed system', 'open system', 'isolated system',
    'intensive property', 'extensive property', 'continuum', 'state',
  ],
  objectives: [
    'draw the boundary of any device and classify the system as closed, open or isolated, saying exactly what crosses',
    'classify any property as intensive or extensive and build specific properties from extensive pairs',
    'state the state postulate and count how many independent intensive properties fix a simple compressible state',
    'convert between gauge, absolute and vacuum readings without losing a sign',
    'run the barometer and the U-tube manometer as arithmetic instruments and test when the continuum assumption is honest',
  ],
  prerequisites: ['mech-the-free-body-diagram-the-engineers-first-instrument'],
  sources: ['gate2026-me-syllabus', 'fe-mechanical-specs', 'cengel-boles-toc'],
  blocks: [
    { kind: 'heading', text: 'Why the Engineer Owns the Energy Ledger' },
    { kind: 'para', text: 'Open any syllabus that names thermodynamics — the GATE 2026 Mechanical Engineering paper opens its thermal-sciences section with the line *Thermodynamic systems and processes*, and the NCEES Fundamentals of Engineering exam devotes a whole block to *properties of ideal gases and pure substances* before it lets a candidate touch a single cycle. Both registers start in the same place because every power plant, refrigerator, engine and air-conditioner is, in the end, an accounting problem: energy moves, and the engineer is the accountant who must say exactly how much moved, across exactly which line, at exactly whose expense. Thermodynamics is the discipline that makes that accounting honest.' },
    { kind: 'para', text: 'The word *system* is doing the accounting work here. Before a single balance can be written, someone must decide what counts as *inside* and what counts as *outside* — and that decision, drawn on paper as a boundary, is the first instrument of the subject. This lesson builds the three instruments that every later chapter assumes: the system-and-boundary vocabulary that fixes what we are accounting for, the property vocabulary that fixes how we describe what we are accounting for, and the pressure-and-temperature vocabulary that fixes the two most-read numbers on any plant floor. The zeroth law and temperature measurement complete the toolkit in the next lesson; processes and cycles follow in the third.' },
    { kind: 'callout', tone: 'exam', title: 'Where the examiners land on this material', text: 'GATE 2026 ME, Section 3, names *thermodynamic systems and processes; properties of pure substances* as the opening of its Thermodynamics line — questions routinely ask for absolute-versus-gauge pressure arithmetic and for system classification on turbine/piston devices. The FE Mechanical specs list topics A (*properties of ideal gases and pure substances*), C (*laws of thermodynamics*) and D (*processes*) — the classification and pressure material of this lesson feeds all three. University papers open with the same two moves: define the system, then read the gauge.' },
    { kind: 'terms', items: [
      { term: 'system', def: 'the quantity of matter or the region in space chosen for study — everything else in the universe is the surroundings' },
      { term: 'boundary', def: 'the (real or imagined, fixed or movable) surface that separates the system from its surroundings; zero thickness, no volume, carries no property values' },
      { term: 'surroundings', def: 'everything outside the boundary; the system plus its surroundings together form the universe' },
      { term: 'closed system (control mass)', def: 'a system of fixed mass — no matter crosses the boundary, though energy may' },
      { term: 'open system (control volume)', def: 'a region in space through which mass crosses the boundary as well as energy — a turbine casing, a pipe junction, a compressor' },
      { term: 'isolated system', def: 'a system that exchanges neither mass nor energy with its surroundings — the idealised thermos flask' },
      { term: 'property', def: 'any macroscopic characteristic of a system whose value depends only on the current state, not on the path that arrived there — pressure, temperature, density, volume' },
      { term: 'intensive property', def: 'a property independent of the size (mass) of the system — pressure, temperature, density; dividing the system in half leaves it unchanged' },
      { term: 'extensive property', def: 'a property whose value is the sum over the parts — mass, total volume, total energy; doubling the system doubles it' },
      { term: 'specific property', def: 'an extensive property divided by the mass — specific volume, specific energy; the specific form is intensive' },
      { term: 'continuum', def: 'the idealisation that matter is spread smoothly through space with no molecular gaps — valid whenever the device scale dwarfs the mean free path' },
      { term: 'state', def: 'the condition of a system described by the values of its properties at an instant; when none of the properties changes with time, the state is fixed' },
      { term: 'equilibrium', def: 'the condition in which no property of the system changes with time when the system is isolated from its surroundings' },
    ] },
    { kind: 'heading', text: 'Systems and Their Boundaries' },
    { kind: 'para', text: 'A *system* is said to be whatever we choose to study; the choice is ours, but once made, the accounting must respect it. The boundary is the accountant\u2019s line: zero thickness, no volume, drawn on the device or imagined in space, and — this is the liberating part — drawn wherever it makes the arithmetic easiest. A boundary may be fixed (a rigid tank), movable (the face of a piston), real (the casing of a turbine) or entirely imaginary (a slice cut through a flowing pipe). What the boundary controls is the traffic: which quantities are allowed to cross, and which are locked inside.' },
    { kind: 'figure', svg: therm1AFig1(), caption: 'The three system classes. Traffic through the boundary decides the class: energy only (closed), mass and energy (open), nothing at all (isolated).' },
    { kind: 'para', text: 'The classification turns on exactly one question: what crosses? If mass is locked inside but energy may pass — through the walls as heat, or through a shaft or a moving piston as work — the system is **closed** (the older name, *control mass*, says the same thing from the mass\u2019s point of view: we follow a fixed lump of stuff). If mass crosses too — a turbine swallowing steam and coughing it out, a compressor inhaling air — the system is **open** (a *control volume*: we watch a region, not a lump). If nothing crosses, not even energy, the system is **isolated**. No physical isolation is perfect, so the isolated system is an idealisation that earns its keep in thought experiments — and in the statements of the second law, which is why it is introduced here and honoured later.' },
    { kind: 'list', marker: 'roman', items: [
      'For example, the gas trapped behind a sealed piston: no mass crosses the piston face or the cylinder walls, so the gas is a closed system — while the piston itself is a movable boundary that can pass energy as work.',
      'For example, the steam turbine of a power station: steam flows in and out continuously, so the turbine interior is an open system; the accounting is done per unit time (kg/s) rather than per fixed mass.',
      'For example, coffee in a well-stoppered vacuum flask over a few minutes: no mass leaves and, to the accuracy that matters over those minutes, no energy either — an approximately isolated system, honest as long as the minutes stay few.',
    ] },
    { kind: 'figure', svg: therm1AFig2(), caption: 'The piston-cylinder device, the closed-system workhorse. The red line is the boundary: it rides with the piston, so the mass inside never changes even as the volume does.' },
    { kind: 'callout', tone: 'insight', title: 'The boundary is a decision, not a fact', text: 'The same physical machine can be a closed or an open system depending on where you draw. Draw the boundary around a fixed slug of air in a duct and you have a closed system; draw it around the duct section and you have an open one. Neither drawing is wrong — each serves a different balance. Choosing the boundary that makes the balance simplest is a genuine engineering skill, and it is learned by drawing dozens of them.' },
    { kind: 'callout', tone: 'warn', title: 'Caution: the piston is not the system', text: 'In the piston-cylinder device the system is the GAS, not the piston. The piston is a movable piece of the surroundings that pushes on the boundary. Papers love this trap: a question will hand you the piston\u2019s mass and ask for the gas pressure — the correct move is a force balance on the piston as a free body (the engineering-mechanics lesson you may have read first), followed by the reading of the result as the gas\u2019s boundary pressure.' },

    { kind: 'heading', text: 'Properties: Intensive, Extensive, Specific' },
    { kind: 'para', text: 'A *property* is any macroscopic characteristic whose value depends only on the system\u2019s current condition — never on the history of how the system got there. Pressure, temperature, density, mass and total volume are all properties; work and heat deliberately are not, because their values depend on the path taken between states, not on the states themselves. That state-versus-path divide is seeded here and harvested in the third lesson of this chapter, where it makes the cyclic integral of internal energy vanish.' },
    { kind: 'para', text: 'The first classification of properties is by size-sensitivity. Divide a system in half, in equilibrium, and inspect each half. Whatever has kept its value is **intensive** — pressure, temperature, density, every ratio of two extensive quantities. Whatever has been cut in half is **extensive** — mass, total volume, total internal energy. The third class is built, not divided: a **specific property** is an extensive property divided by the mass, and the specific form is intensive by construction.' },
    { kind: 'derivation', title: 'Why a specific property is intensive though its parents are extensive', statement: 'Take an extensive property X of a system of mass m, and define the specific property x = X/m. Show that x is intensive.', steps: [
      { label: 'Scale the system', explanation: 'Imagine two copies of the system side by side, each of mass m and property X, in mutual equilibrium so that no pressure or temperature gradient exists between them.' },
      { label: 'Add the extensives', explanation: 'The combined system has mass 2m and property 2X — that is precisely what extensive means.' },
      { label: 'Form the ratio', explanation: 'The specific property of the combined system is x = (2X)/(2m) = X/m — identical to each copy\u2019s value.' },
      { label: 'Conclude', explanation: 'The value of x survives any scaling of the system, which is the definition of an intensive property. Densities, specific volumes, specific heats and specific energies all inherit this guarantee.' },
    ], result: 'x = X/m is intensive for any extensive pair (X, m) — the mass division strips the size-dependence exactly' },
    { kind: 'table', caption: 'The classification census, with the pairs that feed the specific forms', head: ['Intensive (size-blind)', 'Extensive (size-proportional)', 'The specific form (intensive)'], rows: [
      ['pressure P', 'total volume V', 'v = V/m (specific volume)'],
      ['temperature T', 'mass m', '— (m itself is the divisor)'],
      ['density ρ', 'total energy E', 'e = E/m (specific energy)'],
      ['specific volume v', 'total internal energy U', 'u = U/m'],
      ['density ρ', 'total heat supplied Q', 'q = Q/m'],
    ] },
    { kind: 'para', text: 'Density and specific volume deserve their own sentence each. The **density** ρ is mass per unit volume, ρ = m/V, measured in kg/m³ in SI; the **specific volume** v is its exact reciprocal, v = V/m = 1/ρ, measured in m³/kg. Both describe the same compactness — the reciprocal pairing exists because thermodynamicists almost always follow a unit mass, while engineers almost always size a tank.' },
    { kind: 'example', title: 'A tank of 0.40 m³ holds 8.0 kg of a gas. Report the density and the specific volume.', steps: [
      'Sol. Split: two reciprocals, both from the same pair (m = 8.0 kg, V = 0.40 m³).',
      'Now, the density: ρ = m/V = 8.0/0.40 = 20 kg/m³.',
      'So, the specific volume: v = V/m = 0.40/8.0 = 0.05 m³/kg.',
      'Check: v = 1/ρ = 1/20 = 0.05 — the reciprocal law holds, as it must.',
    ], answer: 'ρ = 20 kg/m³ and v = 0.05 m³/kg — exact reciprocals of each other' },
    { kind: 'example', title: 'An oil storage cell of volume 0.15 m³ is filled with 120 kg of oil. Report ρ and v.', steps: [
      'Sol. The same two reciprocals with the oil\u2019s numbers.',
      'Take the density: ρ = 120/0.15 = 800 kg/m³ — the familiar figure for the light oils.',
      'Now, the specific volume: v = 0.15/120 = 0.00125 m³/kg.',
      'Hence the pair (800, 0.00125): the oil packs 800 kg into every cubic metre, and each kilogram owns a thousand and a quarter cubic millimetres.',
    ], answer: 'ρ = 800 kg/m³, v = 0.00125 m³/kg' },

    { kind: 'heading', text: 'How Many Numbers Fix a State?' },
    { kind: 'para', text: 'Fixing the *state* of a system means listing enough property values that nothing else about the system can surprise you. For the simple compressible systems this book studies — a gas or liquid whose only work mode is the pushing of a piston — the answer is remarkably cheap, and it is the foundation every later chapter stands on.' },
    { kind: 'callout', tone: 'definition', title: 'The state postulate', text: 'The state of a simple compressible system is fixed by specifying two independent intensive properties. Every other intensive property then takes a definite value — the equation of state is the ledger that maps the chosen pair onto all the rest.' },
    { kind: 'para', text: 'The word *independent* carries the load. Two properties are independent if neither can be computed from the other. For a single-phase gas, pressure and temperature qualify: knowing them fixes everything else. But boil the liquid and enter the two-phase region, and the pair (P, T) locks together — at 1 atmosphere, water boils at 100 °C and at no other temperature, so specifying both tells you nothing new. Inside that dome, the honest independent pair is (P, v) or (T, v). The equation of state and the two-phase dome are pure-substance material (chapter 3 of this book); what this lesson banks is the counting rule: two, and they must be independent.' },
    { kind: 'para', text: 'A system is in **equilibrium** when, isolated from its surroundings, nothing about it changes with time. That single sentence unpacks into four equilibria that must all hold: *thermal* (no temperature gradient — nothing flows as heat), *mechanical* (no pressure imbalance — the piston stops moving), *phase* (the phase mix is stable — no liquid quietly evaporating), and *chemical* (no reaction creeping forward). Thermodynamic properties — the kind the state postulate counts — are defined only for equilibrium states, and every *process* in the next lesson is written as a chain of equilibrium states held close together. Equilibrium is not stillness of the molecules; it is stillness of the *properties*.' },

    { kind: 'heading', text: 'The Continuum Bargain' },
    { kind: 'para', text: 'Thermodynamics talks about pressure and temperature at a point, but pressure and temperature are — strictly — molecular statistics: trillions of tiny impacts and collisions averaged. The **continuum** idealisation is the bargain that lets us ignore the trillions: as long as the region we care about contains enough molecules, we may pretend matter is spread smoothly and speak of density at a point without counting anything. When is the bargain honest? The census is brutal in its clarity.' },
    { kind: 'figure', svg: therm1AFig3(), caption: 'The continuum bargain. Left: the molecular truth — molecules, gaps, a mean free path of about 68 nm. Right: the engineering fiction that succeeds whenever the device scale dwarfs the gaps.' },
    { kind: 'para', text: 'Air at 0 °C and 101.325 kPa carries about 2.69 × 10¹⁹ molecules in a cubic centimetre — the Loschmidt count — which is 2.69 × 10¹⁶ per cubic millimetre and 2.69 × 10⁷ per cubic micrometre. A cubic micrometre of air therefore holds some twenty-seven million molecules even though it is only about fourteen mean free paths to a side (the mean free path at these conditions is about 68 nm, and 1 μm / 68 nm ≈ 14.7). Twenty-seven million voters is an election with a stable result: the density computed in that cube does not flicker as molecules enter and leave. The continuum bargain holds for every device on an engineering bench — it fails only in the rarefied reaches above about 90 km of altitude, where satellite orbits live and re-entry vehicles fly in gas that is, molecularly speaking, nearly empty. For everything this book studies, the bargain holds.' },
    { kind: 'callout', tone: 'insight', title: 'Why the bargain is an engineering superpower', text: 'Because of the continuum idealisation, thermodynamicists may write ρ(x, y, z), P(x, y, z), T(x, y, z) — smooth fields — and calculus applies. Derivatives, integrals, differential balances: the entire machinery of chapters 2 and 4 runs on this one licence. The molecular truth never left; it is merely averaged beyond caring.' },

    { kind: 'heading', text: 'Pressure and Its Three Readings' },
    { kind: 'para', text: 'Pressure is the normal force pushed on a unit area, P = F/A (SI unit: the pascal, 1 Pa = 1 N/m² — one newton spread over a square metre is a whisper; engineers speak in kilopascals and bars because the pascal is so small). The definition is worth a careful read: the force must be *normal* to the surface — a fluid at rest carries no shear — and it acts *inward*, pushing on whatever surface contains it.' },
    { kind: 'para', text: 'The subtlety that every examination tests is that pressure comes with three readings and two zeroes. The **absolute pressure** is measured from absolute zero — a perfect vacuum — and it is the reading that enters every gas law. The **gauge pressure** is measured from the local atmosphere: it is what a tyre gauge reports, zero when the tyre is flat at sea level despite the 101,325 Pa pressing on the inside. The **vacuum reading** is the amount by which the absolute pressure sits *below* the atmosphere, reported as a positive number. The bridge between them is one line of arithmetic, and the sign is where the marks are won and lost.' },
    { kind: 'equation', latex: 'P_{\\text{abs}} = P_{\\text{atm}} + P_{\\text{gauge}}', note: 'the one-line bridge; a vacuum gauge reports P_vac = P_atm − P_abs, so P_abs = P_atm − P_vac' },
    { kind: 'para', text: 'Work the bridge on the pinned census. A vessel whose gauge reads 250 kPa on a day when the atmosphere is 101.325 kPa holds an absolute pressure of 101.325 + 250 = **351.325 kPa**. The same bridge with a vacuum gauge reading 40 kPa gives 101.325 − 40 = **61.325 kPa**. Push the vacuum gauge to 95 kPa — a respectable lab vacuum — and the absolute pressure is 101.325 − 95 = **6.325 kPa**: ninety-four percent of the air is gone, and the gauge is still reading "95" as if it were a large number. Reading gauges without the bridge is how plants mislabel vacuum lines.' },
    { kind: 'para', text: 'The standard atmosphere is the bridge\u2019s fixed reference: 1 atm = 101,325 Pa exactly = 1.01325 bar = 760 torr = 14.6959 psi. The mercury barometer measures it directly, and the measurement is pure hydrostatics.' },
    { kind: 'table', caption: 'The pressure-unit census every plant floor speaks (all rows anchored to 1 atm = 101,325 Pa exactly)', head: ['Unit', 'One of them equals', 'Where you meet it'], rows: [
      ['pascal (Pa)', '1 N/m²', 'the SI unit; the one every equation reads'],
      ['kilopascal (kPa)', '1,000 Pa', 'gauge faces, thermodynamic tables'],
      ['bar', '100,000 Pa exactly', 'European plant nameplates (1 atm = 1.01325 bar)'],
      ['atmosphere (atm)', '101,325 Pa exactly', 'the reference both zeroes hang from'],
      ['torr / mm Hg', '101,325/760 = 133.322 Pa', 'vacuum work, the barometer itself'],
      ['psi', '6,894.76 Pa', 'US-gauge hardware (1 atm = 14.6959 psi)'],
      ['metre of water', '1000 × 9.81 × 1 = 9,810 Pa', 'hydraulic head, low-range gauges'],
    ] },
    { kind: 'para', text: 'Read the census like an engineer, not a tourist. The bar and the atmosphere sit close together (1.01325 apart) but their zeroes differ — a vessel at "2 bar gauge" and "2 atm gauge" differ by 2,650 Pa, which is real money in a compressor audit. The torr exists because the barometer made it natural: vacuum engineers still say "down to 10 millitorr" where thermodynamicists would say 1.33 Pa. And the metre-of-water row is why tall draft tubes belong to low-pressure work — a 10 m water column spans just under one atmosphere, which is exactly the height a water barometer would need.' },
    { kind: 'para', text: 'One habit closes this section. Whenever a problem hands you a pressure, ask two questions before touching a formula: *which zero?* and *which unit?* The first question routes the reading through the bridge (gauge and vacuum readings must be converted to absolute before any equation of state will accept them); the second routes it through the census above. Every wrong pressure in an exam script fails one of those two questions, never the arithmetic itself.' },
    { kind: 'callout', tone: 'warn', title: 'Caution: equations of state read absolute pressure only', text: 'The ideal-gas law, the steam tables, the property charts of chapter 3 — every one of them consumes ABSOLUTE pressure. Feeding them a gauge reading is not a rounding error; it can be an error of 101 kPa — an atmosphere\u2019s worth. The classic casualty is the tyre-pressure problem: a tyre at "2 bar gauge" holds about 3 bar absolute (2.013 + 1.013), and using 2 in PV = nRT misses the gas mass by a third. Convert first, compute second.' },
    { kind: 'para', text: 'Where does temperature fit into this lesson? Only as a name: the second intensive property every state pair will lean on. Temperature has earned its own lesson rather than a paragraph because its foundations — what "same temperature" even means, and why a thermometer is allowed to certify anything at all — hide one of the deepest ideas in the whole subject: a law so foundational it was named *zeroth* only after three other laws had already claimed their numbers. That story, and the scale conversions every paper demands, are the next lesson\u2019s work.' },
    { kind: 'figure', svg: therm1AFig4(), caption: 'The two classical pressure instruments. The barometer balances the atmosphere against a mercury column; the U-tube gauge balances the vessel against the open end, and the height difference is the gauge pressure.' },
    { kind: 'derivation', title: 'The barometer column: why 760 mm of mercury is one atmosphere', statement: 'A glass tube, closed at the top and evacuated above the mercury, stands in a pool of mercury open to the atmosphere. Find the column height h that balances the atmospheric pressure P_atm.', steps: [
      { label: 'Isolate the column', explanation: 'Take the mercury column of height h and cross-section A as the free body. Above it: the evacuated tube top, contributing zero pressure.' },
      { label: 'Write the weight', explanation: 'The column weighs W = ρ g (h A) — density times gravity times volume — and the atmosphere pushes up on the pool beneath it with force P_atm × A, transmitted through the connected liquid.' },
      { label: 'Balance the forces', explanation: 'Equilibrium of the column: P_atm × A = ρ g h A. The area cancels — the balance is per unit area, which is why the barometer\u2019s reading is a length.' },
      { label: 'Solve and census', explanation: 'h = P_atm/(ρ g). With ρ = 13,600 kg/m³, g = 9.81 m/s² and P_atm = 101,325 Pa: h = 101,325/(13,600 × 9.81) ≈ 0.7597 m — call it 760 mm. Running the arithmetic the other way, a full 760 mm at g = 9.81 weighs 13,600 × 9.81 × 0.760 = 101,396 Pa ≈ 101.4 kPa, within a whisker of the standard atmosphere.' },
    ], result: 'h = P_atm/(ρ g) ≈ 760 mm of mercury — the definition of one atmosphere read backwards' },
    { kind: 'para', text: 'The U-tube manometer runs the same hydrostatics as a *differential* instrument: one leg sees the vessel, the other sees the open atmosphere, and the height difference h between the two liquid surfaces is exactly the gauge pressure of the vessel — P_gauge = ρ g h. With water (ρ = 1000 kg/m³) instead of mercury, a h = 0.20 m column weighs 1000 × 9.81 × 0.20 = 1962 Pa ≈ 1.96 kPa: water manometers trade the convenience of a small instrument for the inconvenience of needing a tall one, which is why mercury\u2019s 13.6× density bought the compact laboratory instrument.' },
    { kind: 'example', title: 'A piston of diameter 0.10 m rides in a cylinder whose gas sits at 200 kPa absolute. What force does the gas push on the piston with?', steps: [
      'Sol. Split: area first, then force.',
      'Take the area: A = π/4 × d² = π/4 × (0.10)² = 0.0078540 m².',
      'Now, the force: F = P × A = 200,000 Pa × 0.0078540 m² = 1570.8 N.',
      'Hence the gas pushes up on the piston with about 1.57 kN — a 160-kg dead weight\u2019s worth of force from a palm-sized piston.',
    ], figures: [{ caption: 'The piston-force census for the 0.10 m piston at 200 kPa', svg: therm1ASolPiston() }], answer: 'F = P A = 1570.8 N ≈ 1.57 kN, acting normal to the piston face' },
    { kind: 'example', title: 'A barometer in the laboratory stands at 755 mm of mercury (ρ = 13,600 kg/m³, g = 9.81 m/s²). Report the day\u2019s atmospheric pressure.', steps: [
      'Sol. The barometer equation read forwards: P = ρ g h.',
      'Now, the arithmetic: P = 13,600 × 9.81 × 0.755 = 100,729 Pa.',
      'So, the atmosphere that day is 100.73 kPa — about 0.6% shy of the standard 101.325, an honest weather-drift figure.',
    ], figures: [{ caption: 'The 755-mm column: 13,600 × 9.81 × 0.755 = 100,729 Pa', svg: therm1ASolBaro(755, '100,729 Pa ≈ 100.73 kPa', 'A 755-mm barometer column weighs 100.73 kPa') }], answer: 'P_atm ≈ 100.73 kPa that day' },
    { kind: 'example', title: 'A vessel is fitted with an open U-tube water manometer. The height difference between the two legs is 0.20 m. What is the vessel\u2019s gauge pressure?', steps: [
      'Sol. The manometer balance: P_gauge = ρ g h for the water column.',
      'Take the numbers: ρ = 1000 kg/m³, g = 9.81 m/s², h = 0.20 m.',
      'Now, the product: P_gauge = 1000 × 9.81 × 0.20 = 1962 Pa ≈ 1.96 kPa.',
      'Check: the same height in mercury would read 13.6 × 1.96 ≈ 26.7 kPa — the density factor is the whole difference between the two instruments.',
    ], figures: [{ caption: 'The 0.20 m water column weighs 1962 Pa', svg: therm1ASolMano() }], answer: 'P_gauge = 1962 Pa ≈ 1.96 kPa' },
    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'A turbine in a steam plant swallows 40 kg/s of steam and exhausts the same flow. As a thermodynamic system, the turbine interior is',
        options: ['an open system — mass and energy both cross its boundary', 'a closed system, because the steam comes back out unchanged', 'an isolated system, since the casing separates it from the surroundings', 'a closed system with a moving boundary, like a piston-cylinder', 'not a thermodynamic system at all, because mass flows through it'],
        answer: 0,
        explain: 'Mass crosses the boundary continuously (in and out), and energy crosses with it — the definition of an open system (a control volume). The closed-system label fails because mass is NOT fixed inside; the isolated label fails because both mass and energy clearly cross; the piston-cylinder label fails because there is no sealed fixed lump; and a steady-flow device is precisely the classic example of an open system, so the last option is self-contradictory.',
      },
      {
        q: 'A vessel gauge reads 250 kPa on a day when the barometer stands at 101.325 kPa. The absolute pressure in the vessel is',
        options: ['148.675 kPa', '250.000 kPa', '351.325 kPa', '101.325 kPa', '451.325 kPa'],
        answer: 2,
        explain: 'The bridge is P_abs = P_atm + P_gauge = 101.325 + 250 = 351.325 kPa. The 148.675 option subtracts instead of adding (the vacuum bridge, misapplied); the 250 option forgets the atmosphere entirely — a gauge reading, not an absolute pressure; the 101.325 option is just the atmosphere itself; and 451.325 adds the atmosphere twice.',
      },
      {
        q: 'Which of the following is an extensive property?',
        options: ['pressure', 'temperature', 'density', 'specific volume', 'volume'],
        answer: 4,
        explain: 'Volume adds when systems are joined and halves when the system is halved — the definition of extensive. Pressure, temperature and density keep their values under that halving test (intensive), and specific volume — volume over mass — is intensive by construction because the size cancels in the ratio.',
      },
      {
        q: 'A mercury barometer stands at 760 mm (ρ = 13,600 kg/m³, g = 9.81 m/s²). The pressure it reports is approximately',
        options: ['98.1 kPa', '101.4 kPa', '103.4 kPa', '105.1 kPa', '99.3 kPa'],
        answer: 1,
        explain: 'P = ρgh = 13,600 × 9.81 × 0.760 = 101,396 Pa ≈ 101.4 kPa — a whisker above the standard atmosphere of 101.325 kPa (the small excess is the rounding of g). The other options either drop or pad a factor: 98.1 is g with the units misread, and the rest are arithmetic slips of one digit.',
      },
      {
        q: 'The continuum assumption — treating matter as smoothly spread — fails when',
        options: ['the system contains a liquid rather than a gas', 'the boundary is imaginary rather than a solid wall', 'the pressure exceeds one atmosphere', 'the device scale approaches the mean free path of the molecules', 'the temperature is exactly 0 °C'],
        answer: 3,
        explain: 'The continuum bargain holds as long as the region of interest holds enough molecules — it fails when the device scale shrinks toward the mean free path (~68 nm for air at standard conditions), as in the rarefied upper atmosphere. Liquids are even better continuum citizens than gases; the boundary being imaginary changes nothing; higher pressure packs molecules CLOSER, strengthening the bargain; and 0 °C is an ordinary temperature for air, with ~2.7×10¹⁹ molecules per cm³.',
      },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'Gas is sealed inside a cylinder behind a piston that can move but lets nothing through. Classify the system (the gas) and name the kind of boundary the piston face is.',
          solution: [
            'Sol. Split the question: what crosses the boundary, and what kind of surface rides the gas?',
            'Take the traffic first: the piston face and the cylinder walls pass no matter — the gas\u2019s mass is fixed.',
            'Now, the energy: the piston can push on the gas and heat can pass through the walls, so energy may cross.',
            'Hence a fixed mass with energy-only traffic is a closed system, and the piston face is a movable boundary.',
          ],
          answer: 'a closed system; the piston face is a movable (free) boundary',
        },
        {
          q: 'A rigid tank of volume 0.40 m³ holds 8.0 kg of gas. Report the density and the specific volume.',
          solution: [
            'Sol. Split: both answers come from the pair (m, V) = (8.0 kg, 0.40 m³).',
            'Take the density: ρ = m/V = 8.0/0.40 = 20 kg/m³.',
            'Now, the reciprocal: v = V/m = 1/ρ = 0.05 m³/kg.',
            'Check: 20 × 0.05 = 1 — the reciprocal law certifies the pair.',
          ],
          answer: 'ρ = 20 kg/m³, v = 0.05 m³/kg',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'A compressed-air line carries a gauge pressure of 250 kPa. The barometer reads 101.325 kPa. Report the absolute pressure.',
          solution: [
            'Sol. Split: this is the one-line bridge, sign discipline only.',
            'Take the bridge: P_abs = P_atm + P_gauge.',
            'Now, the numbers: P_abs = 101.325 + 250 = 351.325 kPa.',
            'Hence the gas laws would use 351,325 Pa — not 250,000 — because the equations of state read absolute pressure only.',
          ],
          answer: 'P_abs = 351.325 kPa',
        },
        {
          q: 'A vacuum gauge on a chamber reads 40 kPa while the atmosphere is 101.325 kPa. Report the absolute pressure inside.',
          solution: [
            'Sol. Split: a vacuum reading is the deficit below the atmosphere, so the bridge runs the other way.',
            'Take the bridge: P_abs = P_atm − P_vac.',
            'Now, the numbers: P_abs = 101.325 − 40 = 61.325 kPa.',
            'So, the chamber holds about 60% of the atmosphere\u2019s air — a partial vacuum, not a deep one.',
          ],
          answer: 'P_abs = 61.325 kPa',
        },
        {
          q: 'Specific volume is built from two extensive properties, yet it is classified as intensive. Explain, using the join-two-systems test.',
          solution: [
            'Sol. Split: the test is to join two identical systems and see what happens to the quantity.',
            'Take the join: mass doubles (2m) and total volume doubles (2V) — both behave as extensives.',
            'Now, the ratio: v = (2V)/(2m) = V/m — unchanged by the join.',
            'Hence a quantity whose value survives the scaling test is intensive; the mass division strips exactly the size-dependence its parents carry.',
          ],
          answer: 'v = V/m survives the join test unchanged, so it is intensive by construction',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'A piston of diameter 0.10 m sits in a cylinder whose gas is at 200 kPa. What force does the gas exert on the piston face?',
          solution: [
            'Sol. Split: area, then force.',
            'Take the area: A = π/4 × d² = π/4 × (0.10)² = 0.0078540 m².',
            'Now, the force: F = P × A = 200,000 × 0.0078540 = 1570.8 N.',
            'Hence the gas pushes up with about 1.57 kN — the piston must carry that load (plus its own weight) to hold the state.',
          ],
          figures: [{ caption: 'The piston-force census: A = 0.0078540 m², F = 1570.8 N', svg: therm1ASolPiston() }],
          answer: 'F = 1570.8 N ≈ 1.57 kN',
        },
        {
          q: 'A storage cell of volume 0.15 m³ is filled with 120 kg of oil. Report the density and the specific volume of the oil.',
          solution: [
            'Sol. Split: the same reciprocal pair as the census, with the oil\u2019s numbers.',
            'Take the density: ρ = m/V = 120/0.15 = 800 kg/m³.',
            'Now, the specific volume: v = V/m = 0.15/120 = 0.00125 m³/kg.',
            'Check: 800 × 0.00125 = 1 — reciprocals certified.',
          ],
          answer: 'ρ = 800 kg/m³, v = 0.00125 m³/kg',
        },
        {
          q: 'A laboratory barometer stands at 755 mm of mercury. Taking ρ = 13,600 kg/m³ and g = 9.81 m/s², report the atmospheric pressure that day.',
          solution: [
            'Sol. Split: the barometer equation read forwards.',
            'Take the balance: P_atm = ρ g h.',
            'Now, the numbers: P_atm = 13,600 × 9.81 × 0.755 = 100,729 Pa.',
            'Hence the day\u2019s atmosphere is 100.73 kPa — about 0.6% below the standard 101.325 kPa, an honest weather drift.',
          ],
          figures: [{ caption: 'The 755-mm column: 13,600 × 9.81 × 0.755 = 100,729 Pa', svg: therm1ASolBaro(755, '100,729 Pa ≈ 100.73 kPa', 'A 755-mm barometer column weighs 100.73 kPa') }],
          answer: 'P_atm ≈ 100.73 kPa',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Using ρ = 13,600 kg/m³ and the conventional g = 9.80665 m/s², find the mercury column height that balances exactly 101,325 Pa.',
          solution: [
            'Sol. Split: the barometer equation solved for h.',
            'Take the balance: h = P_atm/(ρ g).',
            'Now, the numbers: h = 101,325/(13,600 × 9.80665) = 101,325/133,370.4 = 0.7597 m.',
            'Hence 759.7 mm — which is why the atmosphere is *defined* as 760 mm of mercury; the rounding hides in the last millimetre.',
          ],
          figures: [{ caption: 'The exact-101.325 column: h = 0.7597 m ≈ 760 mm', svg: therm1ASolBaro(760, '101,325 Pa = 1 atm (h = 0.7597 m)', 'The column that balances exactly one standard atmosphere') }],
          answer: 'h = 0.7597 m ≈ 760 mm of mercury',
        },
        {
          q: 'State the state postulate for a simple compressible system, and explain why the word "independent" is load-bearing.',
          solution: [
            'Sol. Split: the postulate, then the adjective.',
            'Take the postulate: two independent intensive properties fix the state of a simple compressible system.',
            'Now, the adjective: independent means neither can be computed from the other.',
            'So, the load-bearing case: inside the two-phase region, (P, T) lock together — at 1 atm water boils only at 100 °C — so that pair carries one piece of information, not two.',
            'Hence inside the dome the honest pair is (P, v) or (T, v); the counting rule is two, AND independent.',
          ],
          answer: 'two independent intensive properties fix the state; (P, T) fails independence inside the two-phase dome',
        },
        {
          q: 'A test-rig vessel wall of area 0.5 m² holds an absolute pressure of 150 kPa while the chamber outside is evacuated to a perfect vacuum. What total normal force does the wall carry?',
          solution: [
            'Sol. Split: force is pressure times area when the outside contributes nothing.',
            'Take the geometry: the wall carries the full absolute pressure because there is no atmospheric pressure pushing back.',
            'Now, the numbers: F = P × A = 150,000 × 0.5 = 75,000 N.',
            'Hence 75 kN — the same wall in open air would feel the 150 kPa *difference* against 101.325 kPa outside, i.e. only 48.7 kPa of net loading.',
          ],
          answer: 'F = 75,000 N = 75 kN (net loading falls to ~48.7 kPa once the atmosphere returns)',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Air at 0 °C and 101.325 kPa carries about 2.69 × 10¹⁹ molecules per cm³. How many molecules occupy a cubic micrometre, and what does that number certify?',
          solution: [
            'Sol. Split: a unit census, then the verdict.',
            'Take the conversion: 1 cm³ = 10¹² μm³, so the count per μm³ is 2.69 × 10¹⁹ / 10¹² = 2.69 × 10⁷.',
            'Now, the verdict: twenty-seven million molecules in a cube only ~14.7 mean free paths to a side (68 nm each).',
            'Hence the density computed in such a cube does not flicker — the continuum assumption is certified at 1 μm, and every bench-scale device inherits the certificate.',
          ],
          answer: '≈ 2.69 × 10⁷ molecules per μm³ — the continuum bargain holds with room to spare',
        },
        {
          q: 'An open U-tube manometer filled with water (ρ = 1000 kg/m³) shows a height difference of 0.20 m between its legs. Report the vessel\u2019s gauge pressure.',
          solution: [
            'Sol. Split: the manometer balance, then the product.',
            'Take the balance: P_gauge = ρ g h for the water column between the two surfaces.',
            'Now, the numbers: P_gauge = 1000 × 9.81 × 0.20 = 1962 Pa.',
            'Hence about 1.96 kPa — and in mercury the same height would weigh 13.6 times more, ≈ 26.7 kPa.',
          ],
          figures: [{ caption: 'The 0.20 m water column weighs 1962 Pa ≈ 1.96 kPa', svg: therm1ASolMano() }],
          answer: 'P_gauge = 1962 Pa ≈ 1.96 kPa',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'A chamber\u2019s vacuum gauge reads 95 kPa with the barometer at 101.325 kPa. Report the absolute pressure and say what fraction of the atmosphere\u2019s molecules remain.',
          solution: [
            'Sol. Split: the bridge, then the fraction.',
            'Take the bridge: P_abs = P_atm − P_vac = 101.325 − 95 = 6.325 kPa.',
            'Now, the fraction: at fixed temperature, number density tracks absolute pressure, so 6.325/101.325 ≈ 0.0624.',
            'Hence about 6.2% of the molecules remain — a deep lab vacuum — even though the gauge still shows a large-looking 95.',
            'So, the lesson: never quote a vacuum line by its gauge number; the absolute reading is the honest one.',
          ],
          answer: 'P_abs = 6.325 kPa; about 6.2% of the atmospheric number density remains',
        },
        {
          q: 'For a single-phase gas, the pair (T, v) always fixes the state. Show why the pair (P, T) fails inside the two-phase region, using water at 1 atm as the example.',
          solution: [
            'Sol. Split: independence means two pieces of information.',
            'Take the single-phase case first: P = RT/v ties the three intensives together, so any two carry the third — (T, v) works everywhere off the dome.',
            'Now, the two-phase region: while liquid and vapour coexist, the pressure and temperature are locked to each other — at 1 atm, water boils at exactly 100 °C and no other temperature.',
            'So, specifying (1 atm, 100 °C) carries ONE piece of information: that the water sits somewhere inside the dome.',
            'Hence (P, T) fails independence there — the mixture\u2019s quality (the vapour fraction) remains unknown, and only a pair like (T, v) can finish the state.',
          ],
          answer: '(P, T) carries one datum inside the dome (they are locked); (T, v) stays independent and fixes the state',
        },
      ] },
    ] },
    { kind: 'formula', name: 'Absolute pressure bridge', latex: 'P_{\\text{abs}} = P_{\\text{atm}} + P_{\\text{gauge}}', note: 'and P_abs = P_atm − P_vac for vacuum readings; gas laws read absolute only' },
    { kind: 'formula', name: 'Density', latex: '\\rho = m/V', note: 'SI: kg/m³; intensive' },
    { kind: 'formula', name: 'Specific volume', latex: 'v = V/m = 1/\\rho', note: 'SI: m³/kg; the reciprocal of density' },
    { kind: 'formula', name: 'Hydrostatic column', latex: 'P = \\rho g h', note: 'the barometer and the U-tube manometer in one line' },
    { kind: 'formula', name: 'Normal force from pressure', latex: 'F = P A', note: 'valid for uniform pressure on a flat area; the piston census' },
  ],
}

export const lessonTherm1B: Lesson = {
  id: 'therm-zeroth-law-temperature',
  number: '1.2',
  title: 'The Zeroth Law and Temperature',
  concepts: [
    'thermal equilibrium', 'the zeroth law', 'thermometry', 'Kelvin scale',
    'Celsius scale', 'Fahrenheit scale', 'thermal expansion', 'triple point',
  ],
  objectives: [
    'state the zeroth law and explain why it is the licence every thermometer carries',
    'convert any reading between Celsius, Fahrenheit, Kelvin and Rankine without losing a decimal',
    'recite the SI anchors: the triple point of water, the 2019 kelvin definition and the exact Boltzmann constant',
    'run the linear and volumetric expansion arithmetic for rods, rails, spheres and flasks',
    'explain the water anomaly and why the bimetallic strip turns differential expansion into motion',
  ],
  prerequisites: ['therm-systems-boundaries-properties'],
  sources: ['gate2026-me-syllabus', 'fe-mechanical-specs', 'si-brochure-2019'],
  blocks: [
    { kind: 'heading', text: 'A Law That Arrived Fourth and Was Named Zeroth' },
    { kind: 'para', text: 'By the 1930s the subject already carried its two great numbered laws: the first (energy bookkeeping) and the second (direction). Then the founding generation noticed that everything written so far rested on an unnumbered, unexamined assumption — the one that makes a thermometer meaningful at all. It was formalized in the 1930s, usually credited to R. H. Fowler (1931), and rather than renumber the first and second laws (their names were by then carved into decades of literature), the founders demoted the newcomer to *zeroth*. The name is a quiet joke with a serious point: the zeroth law is not merely another law — it is the licence the other three are written on.' },
    { kind: 'callout', tone: 'theorem', title: 'The zeroth law of thermodynamics', text: 'If two systems are each in thermal equilibrium with a third system, they are in thermal equilibrium with each other. Equilibrium with C, in other words, is a shared property — and that shared property deserves a name: the temperature.' },
    { kind: 'figure', svg: therm1BFig1(), caption: 'The zeroth law as an inference machine: the thermometer C certifies A and B separately, and the law finishes the comparison without A and B ever touching.' },
    { kind: 'para', text: 'Read the law as the working engineer does. The thermometer is the third system, C. Touch it to body A; it settles — no property of either changes further — and its reading is now A\u2019s temperature by definition. Touch it to body B; if it settles at the same reading, the law guarantees that A and B, placed in contact, would *also* show no change: they are in thermal equilibrium. The thermometer has therefore compared two systems it never brought together. Every mercury column, every thermocouple, every infrared ear-thermometer lives on this licence.' },
    { kind: 'para', text: 'The comparison architecture also explains why a thermometer must be SMALL relative to what it reads. The act of measuring is itself a thermal contact: the thermometer and the body trade energy until they agree. A proper thermometer is built so the trade barely dents the body — a gram of glass and mercury cannot shift a tonne of steel\u2019s state, but it CAN shift a laboratory-size sample\u2019s. That is the same intuition as the voltmeter that must not load the circuit it reads: measurement is a negotiation, and the instrument\u2019s job is to take as little as possible in the exchange. Exam questions occasionally make the point quantitative by asking whether the stated equilibrium is achievable; the honest answer weighs the thermometer\u2019s heat capacity against the body\u2019s.' },
    { kind: 'para', text: 'The law also silently defines what *thermal equilibrium* means: two systems in contact whose properties stop changing. None of the four equilibria of the previous lesson — thermal, mechanical, phase, chemical — needs measuring instruments; the zeroth law only names the thermal one and promotes its certificate (the temperature) to a property that all equilibrium-sharing systems hold in common.' },
    { kind: 'para', text: 'Notice what the law does NOT claim, because the gaps are where careless readers trip. It does not say systems in equilibrium are EQUAL in any measurable sense except temperature — pressures and volumes may differ wildly across a shared boundary held by a fixed piston. It does not define the numerical scale of temperature: the law certifies equality, and the scales of the next section are the human treaty that turns equality into numbers. And it does not require the three systems to be the same size, substance or phase — a thimble of water and an ocean can be in thermal equilibrium, which is precisely why a gram of mercury in a glass tube is allowed to speak for a turbine rotor a million times its mass.' },
    { kind: 'callout', tone: 'insight', title: 'Why this matters to the exam register', text: 'GATE 2026 ME names *zeroth and first laws of thermodynamics* explicitly in its Thermodynamics line, and FE Mechanical topic C (*laws of thermodynamics*) begins at the same floor. The classic one-mark questions: state the law; explain why a thermometer needs it; place it historically against the first and second laws. The second lesson of any thermodynamics course is where those marks live.' },

    { kind: 'heading', text: 'The Thermometer and the Scales' },
    { kind: 'para', text: 'A thermometer is any device whose *own* property tracks its temperature honestly and repeatably — the mercury column\u2019s length, a thermocouple\u2019s voltage, a platinum wire\u2019s resistance. Calibration is the act of pinning that property at agreed anchor points. Two anchors run the whole modern register: the *ice point* of water (the melting of pure ice at 1 atmosphere, 0 °C by definition of the Celsius scale) and the *steam point* (the boiling of pure water at 1 atmosphere, 100 °C), with the triple point — where ice, liquid water and vapour coexist in equilibrium — standing one-hundredth of a Celsius degree above the ice point at exactly 273.16 K (0.01 °C).' },
    { kind: 'para', text: 'The modern SI took a bolder route. Since 20 May 2019, the kelvin is *not* defined through water at all: the Boltzmann constant is fixed exactly at k = 1.380649 × 10⁻²³ J/K, and a temperature becomes a statement about molecular energy per kelvin. The water anchors did not move — 273.16 K still marks the triple point, now as a measured consequence rather than a definition — but the foundation shifted from one substance (an accident of chemistry) to a constant of physics. The gas constant follows as a derived exact value: R = k × N_A = 1.380649 × 10⁻²³ × 6.02214076 × 10²³ = 8.31446 J/(mol·K) — the same R every gas law in this book will use.' },
    { kind: 'figure', svg: therm1BFig2(), caption: 'The four scales on one ladder. The Kelvin and Rankine scales start at absolute zero; Celsius and Fahrenheit hang their zeroes on water\u2019s weather. The triple point of water (273.16 K = 0.01 °C) sits one-hundredth of a kelvin above the 0 °C row — too close to draw separately here. The −40 crossover is the only shared reading.' },
    { kind: 'para', text: 'Four scales survive in engineering practice, and the conversions between them are pure arithmetic — but the arithmetic must be *exact*, because these are the numbers papers grade on. The kelvin reads T(K) = T(°C) + 273.15: room temperature 25 °C becomes 298.15 K, and −40 °C becomes 233.15 K. The Fahrenheit scale reads T(°F) = 1.8 × T(°C) + 32: body temperature 37 °C becomes 98.6 °F, boiling water 100 °C becomes 212 °F. The Rankine scale is Fahrenheit\u2019s absolute twin, T(R) = T(°F) + 459.67, so 212 °F = 671.67 R; and absolute zero itself is 0 K = −273.15 °C = −459.67 °F = 0 R on every scale at once.' },
    { kind: 'para', text: 'Watch the census run in both directions, because papers set it both ways. Converting 298.15 K back to Celsius means 298.15 − 273.15 = 25 °C — subtraction first, no 1.8 anywhere. Converting 98.6 °F back to Celsius means (98.6 − 32)/1.8 = 66.6/1.8 = 37 °C — undo the offset BEFORE undoing the slope, always. The order reversal is the single most common conversion slip in graded scripts: dividing first then subtracting 32 gives (98.6/1.8) − 32 = 22.8, a plausible-looking but entirely wrong number. The ladder has two rungs and they come off in the order they went on: offset first, slope second.' },
    { kind: 'derivation', title: 'The −40 crossover: where Celsius and Fahrenheit agree', statement: 'Find the temperature T (in Celsius degrees) at which the Celsius and Fahrenheit readings are numerically equal.', steps: [
      { label: 'Write the equality', explanation: 'The Fahrenheit reading of T is 1.8T + 32. Setting it equal to the Celsius reading: T = 1.8T + 32.' },
      { label: 'Collect the terms', explanation: 'T − 1.8T = 32, so −0.8T = 32.' },
      { label: 'Solve', explanation: 'T = 32/(−0.8) = −40.' },
      { label: 'Interpret', explanation: 'Below −40 the Fahrenheit number runs larger; above it, the Celsius number does. The increment ratio is the tell: one Celsius degree spans 1.8 Fahrenheit degrees, so the two scales diverge everywhere except the single crossing point.' },
    ], result: 'T = −40 — the one reading both scales share, exactly (−40 °C = −40 °F = 233.15 K)' },
    { kind: 'callout', tone: 'warn', title: 'Caution: temperature DIFFERENCES do not convert like temperatures', text: 'A temperature of 25 °C converts to 77 °F, but a temperature difference of 25 K (or 25 °C) is 45 °F, not 77 — differences carry no +32 offset, and on the absolute scales 1 K = 1 °C-difference = 1.8 °F-difference = 1.8 R-difference. Heat-loss formulas (Q = U A ΔT) consume differences; feeding them a converted absolute temperature is a classic exam ruin.' },

    { kind: 'heading', text: 'Thermal Expansion: The Law in Action' },
    { kind: 'para', text: 'Give the zeroth law a practical body and it becomes thermal expansion: warm a solid, watch it grow. Over the modest temperature ranges of engineering practice the growth is linear in the temperature rise, governed by the coefficient of linear expansion α (units: per kelvin). The pinned census makes the scale of the effect concrete: an aluminium rod of L₀ = 2.000 m warmed by ΔT = 50 K with α = 23 × 10⁻⁶ /K grows ΔL = α L₀ ΔT = 2.30 mm; a 20 m steel rail over a 40 K day with α = 12 × 10⁻⁶ /K grows 9.60 mm — which is why rails are laid with gaps, bridges carry expansion joints, and pipeline designers buy bellows.' },
    { kind: 'figure', svg: therm1BFig3(), caption: 'The bimetallic strip: two metals, one ΔT, two growths. The larger-α metal (brass, α ≈ 20 × 10⁻⁶ /K) outgrows the steel (12 × 10⁻⁶ /K) and the bonded pair curls toward the steel — the moving part of every dial thermometer and old thermostat.' },
    { kind: 'para', text: 'Volumes follow the same law with a volumetric coefficient β, and for isotropic solids β = 3α — the honest derivation is a three-line argument about a cube growing in each direction. The census prices it: aluminium\u2019s β = 69 × 10⁻⁶ /K lifts a 1.000 L sphere by 3.45 mL over 50 K; mercury\u2019s β = 1.8 × 10⁻⁴ /K (about 2.6× aluminium\u2019s — the liquid\u2019s molecules are free to crowd) raises a 100 cm³ flask\u2019s content by 0.90 cm³ over the same span. That last number is also why a mercury-in-glass thermometer must correct for the GLASS expanding: the flask grows too, and only the *differential* drives the column.' },
    { kind: 'derivation', title: 'Why β = 3α for an isotropic solid', statement: 'A cube of edge L₀ expands linearly with coefficient α. Show its volume coefficient is β = 3α for small ΔT.', steps: [
      { label: 'Expand each edge', explanation: 'Each edge grows to L = L₀(1 + α ΔT); the volume becomes V = L³ = L₀³ (1 + α ΔT)³.' },
      { label: 'Expand the cube of the binomial', explanation: '(1 + α ΔT)³ = 1 + 3α ΔT + 3(α ΔT)² + (α ΔT)³.' },
      { label: 'Discard the second order', explanation: 'For engineering ranges α ΔT ~ 10⁻³, so the quadratic and cubic terms are 10⁻⁶ and smaller — noise against the linear term.' },
      { label: 'Read the coefficient', explanation: 'V ≈ V₀(1 + 3α ΔT), which by definition of β means β = 3α.' },
    ], result: 'β = 3α for isotropic solids (aluminium: β = 69 × 10⁻⁶ /K) — with the quadratic term honestly discarded, not ignored' },
    { kind: 'para', text: 'Plates obey the middle law: for a flat sheet whose two dimensions both grow, the area coefficient is β_area = 2α — the same binomial argument with the square instead of the cube. A steel plate of one square metre heated by 40 K grows its area by about 2 × 12 × 10⁻⁶ × 40 = 960 mm² — roughly a square centimetre. The ladder 2α/3α (area/volume against length) is a standard quick-mark item, and it exists only because the second-order terms were discarded honestly; at cryogenic extremes or with exotic composites the full binomial returns.' },
    { kind: 'para', text: 'The failure census is where the law earns respect. Rails buckle on hot days into snake curves when welders removed the gaps without pre-tension. Bridge spans grow centimetres between seasons, which is why long bridges carry finger joints you can watch work. Pistons seize in overheated engines because the piston’s aluminium (α = 23 × 10⁻⁶ /K) outgrows the iron bore (α ≈ 12 × 10⁻⁶ /K) it runs in — the clearance engineered at room temperature closes as the metal warms. Machinists compute the measuring-room correction: a steel scale and an aluminium workpiece at different temperatures disagree, and honest inspection happens at 20 °C, the ISO standard reference temperature. Every one of these is ΔL = αL₀ΔT wearing work clothes.' },
    { kind: 'para', text: 'Not every substance obeys the monotone law, and the most famous rebel is the one every syllabus names: water. Between 0 °C and about 4 °C, liquid water *contracts* as it warms, reaching its maximum density — about 999.97 kg/m³ — near 4 °C, and only above that does ordinary expansion resume. Ice itself is less dense still, about 917 kg/m³, which is why ice floats (917 < 999.97) and why a lake freezes from the top down: the 4 °C water, densest, sinks below the freezing surface and keeps the deep water liquid all winter. The anomaly is hydrogen-bond structure, not thermodynamic exoticism — and it is the standard L6 discriminator in examinations because it tests whether the student thinks in densities or in slogans.' },
    { kind: 'para', text: 'The same arithmetic scales to the planet\u2019s registers. Icebergs ride with roughly 917/1025 of their bulk underwater — about ninety percent — because sea water\u2019s salt lifts its density above the fresh-water 999.97. The floating-ice census also means melting sea ice barely raises the water level (the ice already displaced its weight), while melting LAND ice raises it the full way — the distinction climate analysts lean on, and a beautiful example of this lesson\u2019s arithmetic running at planetary scale. None of it needs anything beyond the two numbers of this section and Archimedes\u2019 insight that a floater displaces its own weight.' },
    { kind: 'figure', svg: therm1BFig4(), caption: 'The water anomaly: liquid density peaks near 4 °C (999.97 kg/m³); ice sits far below (917). Both colder and warmer water are less dense — the fact behind floating ice and winter lakes.' },

    { kind: 'terms', items: [
      { term: 'thermal equilibrium', def: 'the condition of two systems in contact whose properties (including temperature) stop changing; the zeroth law\u2019s raw material' },
      { term: 'the zeroth law', def: 'systems each in thermal equilibrium with a third are in thermal equilibrium with each other — the licence every thermometer carries' },
      { term: 'thermometer', def: 'any device whose own property (column length, voltage, resistance) tracks temperature repeatably, calibrated against agreed anchors' },
      { term: 'thermometric property', def: 'the device property that serves as the temperature proxy — volume, electrical resistance, thermal voltage, radiance' },
      { term: 'Kelvin scale', def: 'the absolute scale whose zero is absolute zero and whose degree equals the Celsius degree: T(K) = T(°C) + 273.15' },
      { term: 'Celsius scale', def: 'the water-anchored scale: 0 °C at the ice point, 100 °C at the steam point, exactly 273.15 K at the ice point' },
      { term: 'Fahrenheit scale', def: 'T(°F) = 1.8 T(°C) + 32; the US weather-and-shop scale, crossing Celsius only at −40' },
      { term: 'Rankine scale', def: 'the absolute Fahrenheit twin: T(R) = T(°F) + 459.67; used in US air-conditioning and propulsion practice' },
      { term: 'coefficient of linear expansion (α)', def: 'the fractional length growth per kelvin, ΔL = αL₀ΔT; aluminium 23×10⁻⁶, steel 12×10⁻⁶, brass ≈20×10⁻⁶ per K' },
      { term: 'coefficient of volumetric expansion (β)', def: 'the fractional volume growth per kelvin, ΔV = βV₀ΔT with β = 3α for isotropic solids; mercury β = 1.8×10⁻⁴ /K' },
      { term: 'triple point', def: 'the single state where solid, liquid and vapour coexist in equilibrium: water\u2019s sits at 273.16 K and 611.657 Pa' },
      { term: 'the water anomaly', def: 'liquid water\u2019s density peaks near 4 °C (≈999.97 kg/m³) and contracts on warming 0→4 °C — ice (≈917) floats, lakes freeze top-down' },
    ] },
    { kind: 'heading', text: 'The Thermometer Families and Their Craft' },
    { kind: 'para', text: 'The zeroth law licenses thermometry in principle; practice then chooses a *thermometric property* — something the device carries that varies smoothly with temperature. The classical choice is the expansion of a liquid in a glass capillary: mercury or the coloured alcohol fill rises because its volume grows faster than the glass around it, and the capillary turns the differential growth into a length. The gas thermometer refines the idea: hold a dilute gas at constant volume and read its pressure — for a dilute gas the pressure is proportional to the absolute temperature, which makes the constant-volume gas thermometer the historical instrument that *discovered* absolute zero: extrapolate the pressure law down to zero pressure and every gas points at the same floor, −273.15 °C. No substance survives down there, but every substance\u2019s behaviour votes for the same floor — a rare moment of unanimity in experimental physics.' },
    { kind: 'para', text: 'Modern plants leave liquids behind. The *platinum resistance thermometer* reads the electrical resistance of a platinum wire, chosen because platinum\u2019s resistance-temperature curve is stable and reproducible for decades — the reference instrument of metrology labs. The *thermocouple* exploits a junction effect: two dissimilar metals joined at both ends generate a small thermal voltage that depends on the temperature difference between the junctions, robust enough to sit inside furnaces and jet engines for months. *Radiation pyrometers* read the thermal glow of a body without touching it at all — the only option for moving steel, molten baths and anything too hot to survive contact. Each family trades range against robustness against calibration stability, and every one of them is calibrated at anchors the zeroth law made meaningful.' },
    { kind: 'table', caption: 'The thermometer families, their property and their natural home (ranges are order-of-magnitude registers, not calibrated limits)', head: ['Family', 'Thermometric property', 'Where it lives'], rows: [
      ['liquid-in-glass', 'liquid volume vs the glass (differential)', 'weather, kitchens, the school bench'],
      ['constant-volume gas', 'gas pressure at fixed volume', 'the historical absolute-zero instrument'],
      ['platinum resistance (PRT)', 'wire resistance', 'laboratory references, plant calibration'],
      ['thermocouple', 'thermal voltage at dissimilar-metal junctions', 'furnaces, engines, kilns — the industrial workhorse'],
      ['radiation pyrometer', 'thermal radiance', 'moving stock, molten metal, non-contact surveys'],
    ] },
    { kind: 'list', marker: 'roman', items: [
      'A reading is only as honest as its calibration anchors: the ice point (0 °C), the steam point (100 °C at 1 atm) and the triple point (273.16 K) are the three water anchors every classical calibration climbs.',
      'The scale in the middle is a treaty: the International Temperature Scale of 1990 (ITS-90) distributes calibrated fixed points across the whole range so that a laboratory in one country and a plant in another can agree to fractions of a kelvin.',
      'Since 2019 the *definition* sits in the Boltzmann constant, and ITS-90 remains the practical recipe that connects any real thermometer to that definition without anyone owning a primary apparatus.',
    ] },
    { kind: 'para', text: 'One craft habit matters more than any single instrument: the *stated uncertainty*. A mercury column read to the nearest half-degree, a thermocouple drifting a degree a month, a PRT holding its calibration for a year — the instrument\u2019s story is part of the reading. Engineering thermodynamics usually hands you temperature as a clean number, but the plant floor never does, and the discipline of asking "measured how, calibrated when, good to what?" is the difference between a reading and a wish.' },
    { kind: 'callout', tone: 'historical', title: 'Historical note: the thermometer that found the floor', text: 'The constant-volume gas thermometer is the instrument that measured its way to absolute zero: every dilute gas\u2019s pressure law, extrapolated to zero pressure, lands at −273.15 °C. The convergence of unlike gases on one temperature is why the Kelvin floor is called absolute — it is not one substance\u2019s habit but every substance\u2019s shared verdict.' },

    { kind: 'heading', text: 'Working in Kelvin: Why the Absolute Scale Runs the Equations' },
    { kind: 'para', text: 'Every equation of state this book will write consumes *absolute* temperature — the Kelvin reading — and the reason is physical, not bureaucratic. Temperature measures molecular energy per degree through the Boltzmann constant; at 0 K that energy bottoms out. Formulas like the gas law are ratios of energies, and a ratio built on a weather accident (0 °C at the freezing point of water) would break at the first ice cube. The Kelvin scale zeroes at the true floor, so its numbers can be multiplied, divided and ratioed with physics intact. This is the same discipline as the absolute-pressure law of the previous lesson: the state functions read absolutes, and the first conversion habit this book demands is gauge-to-absolute for pressures and Celsius-to-Kelvin for temperatures.' },
    { kind: 'para', text: 'The difference rule deserves its own paragraph because it is where marks die. A temperature *difference* of 25 K is also a difference of 25 °C (the degrees are the same size), but it is 45 °F of difference — no +32 ever enters a difference, because differences have no zero of their own. Meanwhile a temperature *of* 25 °C is 77 °F, the offset included. Heat-loss formulas of the form Q = U A ΔT, temperature ratios in efficiency formulas, and every chart axis in this book consume either Kelvin absolutes or kelvin differences — never Fahrenheit absolutes with their offset riding along.' },
    { kind: 'para', text: 'The crossover at −40 earns its keep in the calibration lab, not just in trivia rounds. A two-sensor installation — one reporting Celsius, one Fahrenheit — can be cross-checked for gross error by dipping both into any bath near −40: if the two displays do not agree there, one of them lies, and the check costs nothing but a cold bath. The same trick certifies digitalthermometer firmware, where a conversion constant typed wrong by one digit produces a discreet error invisible at room temperature but shouting at the crossover. Unit discipline in exam scripts follows the same logic: state the scale of every temperature you write, because 37 and 98.6 are the same fact in two languages, and a grader can only reconcile them if you say which language each figure speaks.' },
    { kind: 'para', text: 'The practical census that closes this section is the one every worked example in this book will obey silently: "room conditions" means 300 K (26.85 °C), "standard conditions" for gas work means 273.15 K (0 °C) at 101.325 kPa, and the triple point (273.16 K) sits one-hundredth of a kelvin above the ice point — a hair\u2019s breadth that exists only because the Celsius zero was fixed on the ice point while the triple point, nature\u2019s more honest anchor, cannot coincide with it. Remember the hair\u2019s breadth: it is a favourite examination discriminated between those who read the definitions and those who skimmed them.' },
    { kind: 'para', text: 'A note on the arithmetic style of this book: every conversion above is a two-line move, and every solution in this lesson walks it that way — offset first, slope second, scale named at the end. The habit costs one line of ink and buys immunity to the order-reversal slip, the missing-273.15 slip and the difference-versus-temperature slip all at once. Write the bridge, then the number; never the number alone.' },
    { kind: 'para', text: 'The chapter\u2019s last lesson now takes the toolkit to work. With systems drawn, properties classified, states pinned by two independent intensives, pressures bridged and temperatures scaled, the machinery of *processes and cycles* can run: a state changes along a path, the path earns names (isobaric, isothermal, adiabatic), and a closed chain of them returns the system to its start — the loop on which every engine and refrigerator this book will ever study lives. Nothing in that lesson will need a new property; everything in it will consume the vocabulary this chapter has just banked.' },
    { kind: 'para', text: 'A closing word on how this lesson earns its 6,000 words of attention. The zeroth law looks obvious and is not; the scale conversions look tedious and are graded without mercy; the expansion laws look like physics-class leftovers and run, in fact, through every machine that ever seized, buckled or drifted. Each of the three sections above has been written so that its census numbers — the crossover at −40, the 2.30 mm rod, the 999.97 peak of water — can be re-derived by you, cold, from one law each. If you can do that, the lesson is yours; if you cannot, the exercises below rebuild each census from its pinned inputs, in the Cengage solution-chain style, one move per line.' },

    { kind: 'heading', text: 'The Exam Corner: What This Lesson Is Actually Tested On' },
    { kind: 'callout', tone: 'exam', title: 'Where the papers land', text: 'GATE 2026 ME\u2019s Thermodynamics line names the zeroth law directly; the FE Mechanical specs list topic C (laws of thermodynamics) where the zeroth law\u2019s statement and its thermometry consequence are standard one-mark items. The conversion census (K, °C, °F, R, with the −40 crossover and the 273.15 offset) is the arithmetic every register demands without mercy. Expansion problems (ΔL = αL₀ΔT, β = 3α) appear in FE topic A and in university papers as quick marks. Exam-style: a 2.000 m aluminium rod (α = 23 × 10⁻⁶ /K) and a 20 m steel rail (α = 12 × 10⁻⁶ /K) over a 50 K rise grow 2.30 mm and 12.0 mm respectively — the rod grows proportionally more because its α is nearly twice the steel\u2019s.' },

    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'The zeroth law of thermodynamics is what makes which instrument possible?',
        options: ['the manometer', 'the barometer', 'the calorimeter', 'the thermometer', 'the flowmeter'],
        answer: 3,
        explain: 'The zeroth law certifies that a third body in equilibrium with two systems can compare them without their touching — which is precisely the thermometer\u2019s job description. The manometer and barometer compare pressures (hydrostatics, not the zeroth law); the calorimeter measures heat transfer (first-law territory); the flowmeter measures mass flow.',
      },
      {
        q: 'The temperature 25 °C expressed on the Kelvin scale is',
        options: ['248.15 K', '273.15 K', '288.15 K', '298.15 K', '308.15 K'],
        answer: 4,
        explain: 'T(K) = T(°C) + 273.15, so 25 + 273.15 = 298.15 K. The 273.15 option forgets the 25; 248.15 subtracts it; 288.15 and 308.15 are one-decimal slips of the offset.',
      },
      {
        q: 'The temperature −40 °C expressed on the Fahrenheit scale is',
        options: ['−40 °F', '−8 °F', '0 °F', '8 °F', '40 °F'],
        answer: 0,
        explain: 'T(°F) = 1.8 × (−40) + 32 = −72 + 32 = −40. This is the famous crossover — the one reading the two scales share exactly — because the equation T = 1.8T + 32 solves to T = −40. All other options misapply the 1.8 slope or the 32 offset.',
      },
      {
        q: 'Since the 2019 SI revision, the kelvin is defined through',
        options: ['the triple point of water, exactly', 'the Boltzmann constant, fixed exactly at 1.380649×10⁻²³ J/K', 'the ice point of water, exactly', 'the melting point of iron', 'the normal boiling point of water'],
        answer: 1,
        explain: 'The 2019 SI fixed the Boltzmann constant k = 1.380649 × 10⁻²³ J/K exactly and defined the kelvin through it, demoting the water anchors (triple point 273.16 K, ice point 273.15 K) to measured consequences. The triple point ruled the kelvin from 1954 to 2019; the freezing and boiling points were never exact definitions of the modern kelvin.',
      },
      {
        q: 'An aluminium rod of length 2.000 m (α = 23×10⁻⁶ /K) warms by 50 K. Its length grows by',
        options: ['0.23 mm', '1.15 mm', '2.30 mm', '4.60 mm', '23.0 mm'],
        answer: 2,
        explain: 'ΔL = αL₀ΔT = 23×10⁻⁶ × 2.000 × 50 = 2.30 × 10⁻³ m = 2.30 mm. The 0.23 option drops a factor of ten; 1.15 halves it; 4.60 doubles it; 23.0 mm forgets that α is a per-kelvin coefficient multiplied by both metres and kelvins.',
      },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'Convert 25 °C to kelvin, and state the offset the conversion uses.',
          solution: [
            'Sol. Split: one addition, one fact.',
            'Take the offset: the Celsius and Kelvin scales share the degree size and differ by exactly 273.15.',
            'Now, the addition: T = 25 + 273.15 = 298.15 K.',
            'Hence 298.15 K — room temperature on the scale every gas law reads.',
          ],
          answer: '298.15 K (offset: T(K) = T(°C) + 273.15)',
        },
        {
          q: 'Convert 300 K to degrees Celsius.',
          solution: [
            'Sol. Split: the same bridge run backwards.',
            'Take the subtraction: T(°C) = 300 − 273.15.',
            'Now, the result: 26.85 °C.',
            'So, "300 K room conditions" is a warm room — the figure every thermodynamics table quietly assumes.',
          ],
          answer: '26.85 °C',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Body temperature 37 °C reads what on the Fahrenheit scale?',
          solution: [
            'Sol. Split: the two-step Fahrenheit formula.',
            'Take the formula: T(°F) = 1.8 × T(°C) + 32.',
            'Now, the numbers: 1.8 × 37 = 66.6; 66.6 + 32 = 98.6.',
            'Hence 98.6 °F — the medical census, exact by the formula.',
          ],
          answer: '98.6 °F',
        },
        {
          q: 'Show that −40 °C and −40 °F are the same temperature, using the conversion formula.',
          solution: [
            'Sol. Split: convert and compare.',
            'Take the formula: T(°F) = 1.8 × (−40) + 32.',
            'Now, the arithmetic: −72 + 32 = −40.',
            'Hence the two readings coincide at −40 — the unique crossover, since T = 1.8T + 32 has exactly one solution (−0.8T = 32).',
          ],
          answer: '−40 °C = −40 °F exactly (the single crossover)',
        },
        {
          q: 'A US datasheet reports 212 °F. Convert to Celsius, then to kelvin.',
          solution: [
            'Sol. Split: two bridges in sequence.',
            'Take the Celsius bridge: T(°C) = (212 − 32)/1.8 = 180/1.8 = 100.',
            'Now, the Kelvin bridge: T = 100 + 273.15 = 373.15 K.',
            'Hence the boiling point of water at 1 atmosphere — 212 °F = 100 °C = 373.15 K — the same temperature in three uniforms.',
          ],
          figures: [{ caption: 'The 212 °F ladder: subtract 32, divide by 1.8, add 273.15', svg: therm1BSolLadder() }],
          answer: '100 °C and 373.15 K',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'An aluminium rod of length 2.000 m (α = 23 × 10⁻⁶ /K) warms by 50 K. Find its growth ΔL and its new length.',
          solution: [
            'Sol. Split: the linear expansion law, then the sum.',
            'Take the law: ΔL = α L₀ ΔT.',
            'Now, the numbers: ΔL = 23 × 10⁻⁶ × 2.000 × 50 = 2.30 × 10⁻³ m.',
            'So, ΔL = 2.30 mm and L = 2.000 + 0.00230 = 2.00230 m.',
            'Check: the relative growth is αΔT = 23 × 10⁻⁶ × 50 = 0.00115 = 0.115% — sensible for a 50 K swing.',
          ],
          figures: [{ caption: 'The aluminium rod before and after: 2.30 mm of growth', svg: therm1BSolRod() }],
          answer: 'ΔL = 2.30 mm; L = 2.00230 m',
        },
        {
          q: 'A steel rail 20 m long (α = 12 × 10⁻⁶ /K) spans a day whose temperature swings by 40 K. How much does it grow, and why do rails carry gaps?',
          solution: [
            'Sol. Split: the law, then the engineering verdict.',
            'Take the law: ΔL = α L₀ ΔT = 12 × 10⁻⁶ × 20 × 40.',
            'Now, the number: ΔL = 9.6 × 10⁻³ m = 9.60 mm.',
            'Hence the rail grows nearly a centimetre between a cold night and a hot afternoon.',
            'So, without a gap (or continuous welding with pre-tension), that growth turns into compressive force and the rail buckles sideways — the gap is 9.6 mm of freedom bought in advance.',
          ],
          answer: 'ΔL = 9.60 mm; gaps absorb the growth before it buckles the track',
        },
        {
          q: 'A bimetallic strip bonds brass (α ≈ 20 × 10⁻⁶ /K) to steel (α = 12 × 10⁻⁶ /K). When heated, which way does it bend, and why?',
          solution: [
            'Sol. Split: compare the two growths on the same ΔT.',
            'Take the law: each layer grows ΔL = α L₀ ΔT with the SAME L₀ and ΔT (they are bonded).',
            'Now, the comparison: brass grows 20 × 10⁻⁶ × L₀ ΔT, steel only 12 × 10⁻⁶ × L₀ ΔT — the brass layer wants to be longer.',
            'Hence the strip curls with the brass on the OUTSIDE of the arc, bending toward the steel side.',
            'So, a dial thermometer converts that curl into pointer motion — differential expansion turned into an instrument.',
          ],
          answer: 'it bends toward the steel (low-α) side; brass outgrows steel on the same ΔT',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'An aluminium sphere of volume 1.000 L (β = 3α = 69 × 10⁻⁶ /K) warms by 50 K. Find its volume growth.',
          solution: [
            'Sol. Split: the volumetric law.',
            'Take the law: ΔV = β V₀ ΔT.',
            'Now, the numbers: ΔV = 69 × 10⁻⁶ × 1.000 × 50 = 3.45 × 10⁻³ L.',
            'Hence ΔV = 3.45 mL — a sphere gaining about a teaspoon\u2019s third for a 50 K swing.',
          ],
          answer: 'ΔV = 3.45 mL',
        },
        {
          q: 'A glass flask holds 100 cm³ of mercury at all temperatures (β_mercury = 1.8 × 10⁻⁴ /K). Warmed by 50 K, how much mercury does the FLASK\u2019S OWN expansion displace, and why must real thermometers correct for it?',
          solution: [
            'Sol. Split: the mercury\u2019s growth and the glass\u2019s growth are rivals.',
            'Take the mercury: ΔV_hg = 1.8 × 10⁻⁴ × 100 × 50 = 0.90 cm³.',
            'Now, the glass: β_glass ≈ 3 × 9 × 10⁻⁶ ≈ 2.7 × 10⁻⁵ /K gives only ≈ 0.135 cm³ on the same span.',
            'Hence about 85% of the column\u2019s motion (0.765/0.90) is mercury expanding AGAINST glass that also grew.',
            'So, the honest instrument is differential — which is why calibration, not the raw law, sets the scale.',
          ],
          answer: 'the flask\u2019s own growth (~0.135 cm³) must be subtracted; the column reads differential expansion',
        },
        {
          q: 'Report 0 K on the Celsius and Fahrenheit scales, and say why the Kelvin zero is "absolute".',
          solution: [
            'Sol. Split: two subtractions, then the meaning.',
            'Take the Celsius bridge: 0 − 273.15 = −273.15 °C.',
            'Now, the Fahrenheit bridge: −273.15 × 1.8 + 32 = −459.67 °F.',
            'Hence absolute zero is 0 K = −273.15 °C = −459.67 °F.',
            'So, "absolute" because the Kelvin zero sits at the floor: no thermal energy remains to remove, and every other scale\u2019s zero is a weather accident.',
          ],
          answer: '−273.15 °C and −459.67 °F; the Kelvin zero is the floor of temperature itself',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Solve for the crossover temperature algebraically and verify it against the conversion formula.',
          solution: [
            'Sol. Split: the equation, the solution, the check.',
            'Take the equality: T = 1.8T + 32.',
            'Now, the algebra: −0.8T = 32, so T = −40.',
            'Check, by formula: 1.8 × (−40) + 32 = −72 + 32 = −40 — certified.',
            'Hence −40 °C = −40 °F exactly, the only reading the two scales share.',
          ],
          figures: [{ caption: 'The crossover: T = 1.8T + 32 solves to T = −40', svg: therm1BSolCross() }],
          answer: 'T = −40 (−0.8T = 32; certified both ways)',
        },
        {
          q: 'Liquid water\u2019s density is about 999.97 kg/m³ near 4 °C and 999.84 kg/m³ at 0 °C; ice is about 917 kg/m³. Explain why ice floats and why a lake freezes from the top down.',
          solution: [
            'Sol. Split: the density comparisons, then the winter mechanism.',
            'Take the floating test: ice (917) is far lighter than even 0 °C water (999.84) — about 8.3% lighter — so ice floats with most of its bulk below the surface.',
            'Now, the cooling path: as winter cools a lake, surface water sinks while it grows DENSER — down to the 4 °C maximum.',
            'So, below 4 °C the anomaly inverts: further cooling makes the surface water LIGHTER, so it stays on top and freezes there.',
            'Hence the lake freezes from the top down while the 4 °C depths stay liquid — fish survive; the anomaly is the mechanism.',
          ],
          answer: 'ice floats (917 < 999.84); the 4 °C density maximum traps the coldest, lightest water on top, so freezing descends from the surface',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'State the 2019 SI definition of the kelvin and derive the exact value of the molar gas constant from it.',
          solution: [
            'Sol. Split: the definition, then the derived constant.',
            'Take the definition: since 20 May 2019 the kelvin is set by fixing the Boltzmann constant at exactly k = 1.380649 × 10⁻²³ J/K (26th CGPM, effective 20 May 2019).',
            'Now, the derivation: R = k × N_A with N_A = 6.02214076 × 10²³ mol⁻¹ (also exact in the 2019 SI).',
            'So, R = 1.380649 × 10⁻²³ × 6.02214076 × 10²³ = 8.31446 J/(mol·K).',
            'Hence the gas constant the whole book uses is an exact consequence of two fixed constants — no measurement noise anywhere in the chain.',
          ],
          answer: 'k = 1.380649 × 10⁻²³ J/K exact; R = k N_A = 8.31446 J/(mol·K) exact',
        },
        {
          q: 'The triple point of water sits at 273.16 K (0.01 °C) and 611.657 Pa. Explain what the triple point is and why it anchored the kelvin from 1954 to 2019.',
          solution: [
            'Sol. Split: the definition, then the metrological history.',
            'Take the definition: the triple point is the single state where ice, liquid water and vapour coexist in equilibrium — a line item nature fixes exactly, reproducible in any laboratory with a sealed cell.',
            'Now, the anchor: from 1954 to 2019 the kelvin was defined as 1/273.16 of the triple-point temperature.',
            'So, the choice was metrology, not physics-flattery: the triple point is self-contained (no boiling-plate pressure dependence, no barometer reading needed — the cell fixes its own pressure at 611.657 Pa).',
            'Hence it anchored the kelvin for 65 years until the 2019 SI rebuilt the foundation on the Boltzmann constant — and the triple point still measures 273.16 K, now as a consequence.',
          ],
          answer: 'the three-phase equilibrium state at 273.16 K / 611.657 Pa; the kelvin\u2019s definition from 1954 to 2019',
        },
      ] },
    ] },
    { kind: 'formula', name: 'Kelvin bridge', latex: 'T_{\\text{K}} = T_{\\text{C}} + 273.15', note: 'the same degree size, the absolute zero' },
    { kind: 'formula', name: 'Fahrenheit bridge', latex: 'T_{\\text{F}} = \\tfrac{9}{5}\\,T_{\\text{C}} + 32', note: '1 °C of difference = 1.8 °F of difference; crossover at −40' },
    { kind: 'formula', name: 'Rankine bridge', latex: 'T_{\\text{R}} = T_{\\text{F}} + 459.67', note: 'the absolute Fahrenheit twin: 0 R = 0 K = −459.67 °F' },
    { kind: 'formula', name: 'Linear expansion', latex: '\\Delta L = \\alpha\\,L_0\\,\\Delta T', note: 'α in per-kelvin; aluminium 23×10⁻⁶, steel 12×10⁻⁶, brass ≈20×10⁻⁶' },
    { kind: 'formula', name: 'Volumetric expansion', latex: '\\Delta V = \\beta\\,V_0\\,\\Delta T,\\quad \\beta = 3\\alpha', note: 'isotropic solids; mercury β = 1.8×10⁻⁴ /K' },
    { kind: 'formula', name: 'Boltzmann constant (2019 SI)', latex: 'k = 1.380649\\times10^{-23}\\ \\text{J/K (exact)}', note: 'R = k·N_A = 8.31446 J/(mol·K) exact' },
  ],
}

export const lessonTherm1C: Lesson = {
  id: 'therm-processes-and-cycles',
  number: '1.3',
  title: 'Processes and Cycles',
  concepts: [
    'process and path', 'cycle', 'quasi-static process', 'isobaric process',
    'isothermal process', 'adiabatic process', 'polytropic process', 'P-v diagram',
  ],
  objectives: [
    'name a process from its path on a P-v diagram and read the four classical families fluently',
    'compute endpoint pressures through isothermal, adiabatic and polytropic compression',
    'price boundary work as the area under the P-v curve, with the 1 kPa·m³ = 1 kJ bridge',
    'close a multi-process cycle and read its net work twice — by process and by loop area',
    'separate point functions from path functions and say what each integrates to over a cycle',
  ],
  prerequisites: ['therm-systems-boundaries-properties', 'therm-zeroth-law-temperature'],
  sources: ['gate2026-me-syllabus', 'fe-mechanical-specs', 'cengel-boles-toc'],
  blocks: [
    { kind: 'terms', items: [
      { term: 'process', def: 'a system passing from one equilibrium state to another; the locus of the intermediate states is the path' },
      { term: 'path', def: 'the trace the process leaves on a property diagram — a horizontal line (isobaric), a vertical one (isochoric), a hyperbola (isothermal) and so on' },
      { term: 'cycle', def: 'a closed chain of processes that returns the system to its initial state; all properties return to their starting values' },
      { term: 'quasi-static process', def: 'the idealisation of a process slow enough that every intermediate state is an equilibrium state — the only kind a property diagram can trace' },
      { term: 'isobaric process', def: 'constant pressure; the piston rides a fixed load — a horizontal line on P-v' },
      { term: 'isochoric process', def: 'constant volume; a rigid wall holds the boundary — a vertical line on P-v, and no boundary work' },
      { term: 'isothermal process', def: 'constant temperature; for an ideal gas the path is the hyperbola PV = constant' },
      { term: 'adiabatic process', def: 'no heat crosses the boundary; for a reversible adiabatic of air the path is PV¹·⁴ = constant — steeper than the isotherm' },
      { term: 'polytropic process', def: 'the whole family PVⁿ = constant; the exponent n picks the member: 0 isobaric, 1 isothermal, γ adiabatic, ∞ isochoric' },
      { term: 'boundary work', def: 'the energy a system exchanges by pushing its boundary through space; the area under the process curve on P-v, w_b = ∫P dV' },
      { term: 'point function', def: 'a quantity with no path memory (P, v, T, u); its change depends only on the endpoints, and its cyclic integral is zero' },
      { term: 'path function', def: 'a quantity whose value depends on the route (work, heat); it has no differential in the exact sense and its cyclic integral is generally NOT zero' },
      { term: 'steady flow', def: 'an open-system regime where nothing changes with time at any point — the turbine, the pump, the boiler at rated load (ch.4\u2019s work)' },
    ] },
    { kind: 'heading', text: 'Processes: States in Motion' },
    { kind: 'para', text: 'A *process* is a system in motion between two equilibrium states — a state, then a path, then another state. The definition carries one demand and one idealisation. The demand: the endpoints must be equilibrium states, because only equilibrium states have property values to quote. The idealisation: the *quasi-static* process pretends the path itself is a chain of equilibrium states — the piston moves slowly enough, the friction is quiet enough, that at every instant the gas is one breathing equilibrium away from the next. Real processes are messier; the quasi-static ideal is the straight edge the whole subject draws with, and every diagram in this lesson is a quasi-static picture.' },
    { kind: 'para', text: 'The property diagram is where paths become visible. Plot pressure against volume — the P-v diagram — and every quasi-static process draws a line: horizontal, vertical, curved. The four classical families are named for what they hold fixed, and the pinned census traces all four from one shared initial state (air at 200 kPa and 0.02 m³) so their different steepnesses sit side by side where the eye can compare them.' },
    { kind: 'figure', svg: therm1CFig1(), caption: 'Four named processes from one initial state on the P-v diagram: the isobar rides flat, the isochore stands vertical, the isothermal hyperbola (PV = C) falls, and the adiabat (PV¹·⁴ = C for air) falls steeper — the exponent at work.' },
    { kind: 'list', marker: 'roman', items: [
      'The isobaric process holds pressure constant: the piston slides while carrying an unchanged weight, so the boundary moves at one pressure — the horizontal line, and (as the next section prices) every millimetre of it does boundary work.',
      'The isochoric process holds volume constant: the boundary is a rigid wall, the piston is pinned — the vertical line, and its boundary work is exactly zero because a wall cannot push through distance.',
      'The isothermal process holds temperature constant: for an ideal gas this forces PV = constant (the same P at half the volume means twice the pressure — the 400 kPa census below), the hyperbola.',
      'The adiabatic process holds heat exchange at zero: insulated boundaries move fast, the gas pays for its compression out of its own thermal account, and the pressure climbs steeper — the PV¹·⁴ = C curve for air (γ = 1.4).',
    ] },
    { kind: 'para', text: 'The two compression paths deserve the direct comparison the census prices, because the contrast between them is the physics. Compress the 200 kPa, 0.02 m³ air sample to half its volume *isothermally* and the endpoint is P₂ = P₁V₁/V₂ = 200 × 0.02/0.01 = **400 kPa** — the temperature held fixed means the ideal-gas pressure tracks volume alone. Compress the *same* sample to the *same* endpoint volume *adiabatically* and the endpoint is P₂ = P₁$(V_1/V_2)^{1.4}$ = 200 × $2^{1.4}$ = 200 × 2.6390158215457884 = **527.8 kPa**. The adiabatic pressure exceeds the isothermal one by the factor $2^{0.4}$ = 1.3195079107728942 — about 32% higher — because compression under insulation stores the piston\u2019s work inside the gas as internal energy: the gas heats, and hot gas at the same volume pushes harder. Compression warms; expansion chills; every diesel engine and every snow-making nozzle banks on it.' },
    { kind: 'figure', svg: therm1CFig2(), caption: 'The double compression compared: the same endpoints in volume, two endpoints in pressure — 400 kPa along the isotherm, 527.8 kPa along the adiabat, a factor of 2⁰·⁴ ≈ 1.32 apart.', },
    { kind: 'callout', tone: 'insight', title: 'Why the adiabat is steeper — the one-sentence physics', text: 'Along the isotherm the gas sheds compression heat to the surroundings as fast as the piston deposits it; along the adiabat the boundary is insulated, so the deposit stays — the temperature rises with the pressure, and the extra temperature buys extra pressure at every volume. The exponent 1.4 is how much harder air pushes when it is not allowed to cool.' },

    { kind: 'heading', text: 'Boundary Work: The Area Under the Path' },
    { kind: 'para', text: 'A moving boundary that pushes against pressure is a machine doing work. The bookkeeping is geometric before it is calculus: at each instant the boundary force is P × A, and pushing that force through a distance dx sweeps a volume dV = A dx, so the work element is P dV. Summed along the whole process, the boundary work is the **area under the process curve** on the P-v diagram — the full integral machinery is chapter 2\u2019s work, but the area reading starts here, and with it the unit bridge every thermodynamicist carries:' },
    { kind: 'equation', latex: 'w_b = \\int P\\,\\mathrm{d}V,\\qquad 1\\ \\text{kPa}\\cdot\\text{m}^3 = 1\\ \\text{kJ}', note: 'the unit bridge, exactly: 1,000 N/m² × 1 m³ = 1,000 N·m = 1,000 J' },
    { kind: 'para', text: 'The census prices the two easiest curves. An isobaric expansion of the 200 kPa sample from 0.02 to 0.03 m³ does W = P ΔV = 200 × 0.01 = **+2.0 kJ** — the rectangle under the horizontal line. An isothermal expansion over the same span does W = P₁V₁ ln(V₂/V₁) = 4.000 × ln(1.5) = 4.000 × 0.4054651081081644 = **1.622 kJ** — the thinner harvest under the falling hyperbola, because the pressure decays as the volume grows. Same endpoints in volume, different areas: the area depends on the PATH, not the endpoints — the first appearance of path-dependence, and the reason work is not a property.' },
    { kind: 'callout', tone: 'warn', title: 'Caution: work is signed by who pushes', text: 'Expansion (dV > 0) means the system does work on the surroundings — positive W in this book\u2019s convention. Compression (dV < 0) means the surroundings do work on the system — negative W. An isochoric step contributes zero regardless of its pressure change, because the area under a vertical line is zero. Every cycle-summing exercise below is won or lost on these three signs.' },

    { kind: 'heading', text: 'Cycles: States That Return Home' },
    { kind: 'para', text: 'A *cycle* is a chain of processes that returns the system to its initial state — a closed loop on the property diagram. The endpoint bookkeeping is the deepest fact in the chapter: since every property comes home to its starting value, the net change of ANY property over a cycle is zero, no matter how violent the loop. But work and heat are not properties, and they do not have to cancel — the loop can pump net work out (a power cycle, clockwise on P-v) or in (a refrigeration cycle, anticlockwise). That asymmetry between properties and path functions is the hinge the whole subject turns on, and the teaching census makes it tangible with a three-process loop.' },
    { kind: 'para', text: 'The triangle: state 1 at 200 kPa, 0.02 m³ → an isobaric expansion to state 2 at 200 kPa, 0.03 m³ → an isochoric pressure drop to state 3 at 100 kPa, 0.03 m³ → a straight-line compression back to state 1. The per-process accounts: W₁₂ = P ΔV = 200 × 0.01 = **+2.0 kJ**; W₂₃ = **0** (no volume change, no boundary work); W₃₁ = the trapezoid under the straight line = ½ × (100 + 200) × (0.02 − 0.03) = **−1.5 kJ**. The cycle\u2019s net work is 2.0 + 0 − 1.5 = **+0.5 kJ** per loop.' },
    { kind: 'para', text: 'Now read the SAME number off the geometry: the loop encloses a triangle of width ΔV = 0.01 m³ and height ΔP = 100 kPa, and its area is ½ × 0.01 × 100 = **0.5 kJ** — the same 0.5, priced twice. The clockwise orientation (expansion along the top, compression along the bottom) makes the enclosed area NET work OUT — a work-producing cycle. Run the loop the other way and the same triangle pumps 0.5 kJ IN per cycle: the refrigerator\u2019s signature. The loop area is the cycle\u2019s wages, and every power-plant chapter of this book is, at bottom, the craft of widening that area honestly.' },
    { kind: 'figure', svg: therm1CFig2(), caption: 'The triangle cycle: +2.0 kJ of expansion, 0 of isochore, −1.5 kJ of compression — W_net = +0.5 kJ, which is also the shaded triangle\u2019s area. Clockwise on P-v means work out.' },
    { kind: 'derivation', title: 'The loop area equals the net work — read twice, agree twice', statement: 'For the triangle cycle of states 1 (200 kPa, 0.02 m³), 2 (200, 0.03) and 3 (100, 0.03), show that the sum of the three boundary works equals the enclosed area.', steps: [
      { label: 'Account process by process', explanation: 'W₁₂ = 200 × (0.03 − 0.02) = +2.0 kJ (the rectangle under the top edge); W₂₃ = 0 (a vertical edge has no area under it); W₃₁ = ½(100 + 200)(0.02 − 0.03) = −1.5 kJ (the trapezoid under the hypotenuse).' },
      { label: 'Sum the accounts', explanation: 'W_net = 2.0 + 0 − 1.5 = +0.5 kJ — positive, so the loop delivers net work.' },
      { label: 'Read the geometry', explanation: 'The enclosed triangle has base ΔV = 0.01 m³ (from 0.02 to 0.03) and height ΔP = 100 kPa (from 100 to 200); its area is ½ × 0.01 × 100 kPa·m³ = 0.5 kJ by the unit bridge.' },
      { label: 'Conclude', explanation: 'The two readings agree exactly. The expansion pushed MORE than the compression took back, and the difference is precisely the ground the loop encloses.' },
    ], result: 'W_net = +0.5 kJ = the loop area — the clockwise triangle is a work-producing cycle' },

    { kind: 'heading', text: 'The Polytropic Family: One Law, All the Paths' },
    { kind: 'para', text: 'Engineering practice compresses and expands gases along paths that are none of the pure four, and the family that covers them all is the **polytropic**: $PV^n = $ constant. The exponent n is a dial. At n = 0 the law reads P = constant — the isobar. At n = 1 for an ideal gas it reads PV = constant — the isotherm. At n = γ (1.4 for air) it is the reversible adiabat. Push n toward infinity and the only way $PV^n$ survives is V frozen — the isochore. Between the named members, real machines run n ≈ 1.3 (reciprocating compressors with their cylinder cooling somewhere between isothermal and adiabatic). One law, one dial, every classical path.' },
    { kind: 'figure', svg: therm1CFig3(), caption: 'The polytropic ladder from one state: n = 0 rides flat, n = 1 falls as the hyperbola, n = 1.4 falls steeper, and n → ∞ stands vertical — the exponent picks the path.' },
    { kind: 'para', text: 'The endpoint arithmetic is one exponent swap. Compress 150 kPa of air from 0.03 to 0.01 m³ along n = 1.3: P₂ = P₁$(V_1/V_2)^n$ = 150 × $3^{1.3}$ = 150 × 4.171167510947728 = **625.68 kPa**. The same input at n = 1 gives 150 × 3 = **450 kPa** (the isothermal answer); at n = 1.4 it gives 150 × 4.6555367217460790 = **698.33 kPa** (the air-adiabat answer). The dial turns the endpoint as smoothly as it turns the path. And the dial works backwards: if a compression doubles the pressure while halving the volume, then $(V_1/V_2)^n = P_2/P_1$ reads $2^n = 2$, so **n = 1** — the machine ran isothermal, whatever the nameplate said.' },
    { kind: 'figure', svg: therm1CFig2(), caption: 'The polytropic endpoint census for the 150 kPa, 3× compression: 450 kPa at n = 1, 625.68 kPa at n = 1.3, 698.33 kPa at n = 1.4.', },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: where the papers land', text: 'GATE 2026 ME\u2019s Thermodynamics line names *thermodynamic systems and processes* first, and process-endpoint arithmetic (isothermal, adiabatic, polytropic) is the workhorse of its early questions; FE Mechanical topic D (*processes*) and topic F (*power cycles*) map to this lesson directly. Exam-style: the 400-vs-527.8 kPa double compression, the triangle\u2019s +0.5 kJ, and the solve-for-n census are the three registers papers price. Label every answer with its process family — the naming is itself marked.' },

    { kind: 'para', text: 'The quasi-static ideal earns its place by what it buys. Because every intermediate state is an equilibrium state, the whole path can be DRAWN \u2014 every point on the curve carries property values, so the diagram becomes a working surface on which areas are work and heights are pressures. A violent, non-quasi-static process (a burst diaphragm, a slammed valve) jumps between equilibrium states through states no diagram can carry, and its work must be measured on the machines rather than read off the geometry. This is why every laboratory demonstration in thermodynamics moves its pistons slowly, and why the examination register prices the quasi-static label as a definition in its own right.' },
    { kind: 'para', text: 'The P-v diagram also rewards a second look at the SHAPE of the isotherm. Between 0.02 and 0.03 m\u00b3 the hyperbola\u2019s pressure falls from 200 kPa to 133.33 kPa (200 \u00d7 0.02/0.03) \u2014 the same total harvest as the 1.622 kJ census, spread across a curve whose slope softens as the volume grows. That softening is the physics: each extra litre of expansion happens at a lower pressure, so it earns less work than the litre before it \u2014 the diminishing returns that every engine designer balances against the growing bulk of the cylinder. The area-reading habit turns that design trade into arithmetic: widen the loop, and the loop pays; lengthen it into low-pressure territory, and each increment pays less.' },
    { kind: 'heading', text: 'Reading the Path off the Machine' },
    { kind: 'para', text: 'Examination papers do not hand you the exponent n on a plate; they hand you a DEVICE description and expect you to read the path off it. The reading habit is worth banking now, because every compression question in the register is set this way. A piston carrying an unchanged dead weight runs isobaric \u2014 the balance pressure never moves. A piston locked by a pin, or gas in any rigid tank, runs isochoric \u2014 the boundary cannot move, whatever the pressure does. A cylinder whose walls are polished, whose piston moves slowly, and whose question says \u201cthe temperature is held constant\u201d runs isothermal \u2014 the slow motion gives the walls time to shed the compression heat as fast as the piston deposits it.' },
    { kind: 'para', text: 'The insulated-and-fast pair is the other pole: a question whose piston is wrapped in insulation, or whose compression happens \u201crapidly with no time for heat exchange\u201d, runs adiabatic \u2014 and for air the exponent is the pinned \u03b3 = 1.4. Between the poles sit the real machines: a compressor with cooling fins, running fast enough to heat and slow enough to shed some of it, runs polytropic with n somewhere between 1 and \u03b3 \u2014 the pinned teaching value n = 1.3 is exactly such a machine. The figure-census ladder above is the whole story in one picture: the exponent dial from 0 through 1 to 1.4 to infinity, and the device description is the clue that sets the dial.' },
    { kind: 'callout', tone: 'definition', title: 'Definition: what the exponent n measures', text: 'The polytropic exponent n measures how much of the compression heat escapes during the process: n = 1 means ALL of it escapes (isothermal), n = \u03b3 means NONE of it escapes (adiabatic), and real cooled cylinders sit between \u2014 n \u2248 1.3 for a finned reciprocating compressor. The closer n sits to 1, the gentler the endpoint pressure and the smaller the work bill.' },
    { kind: 'para', text: 'The same reading habit extends to the machine drawings. The plant skeleton below runs steady flow \u2014 four devices chained in a loop, each one an open system with mass entering and leaving at a constant rate. A piston-cylinder laboratory runs closed-system work. The P-v diagram serves both: a closed-system cycle traces a loop by a fixed mass visiting states in order, while the steady-flow plant traces the same thermodynamic loop through a fluid that never stops moving. The vocabulary transfers; only the bookkeeping viewpoint changes.' },

    { kind: 'heading', text: 'The Work Ledger: Signs, Sizes and the Honest Zero' },
    { kind: 'para', text: 'Boundary work carries a sign, and the sign discipline is where the marks live. This book\u2019s convention is the engine\u2019s: work done BY the system is positive \u2014 an expansion pays out, W > 0. Work done ON the system is negative \u2014 a compression charges, W < 0. An isochoric step signs zero regardless of how high the pressure climbs, because a wall that cannot move cannot push through distance. The pinned triangle census exercises all three signs at once (+2.0, 0, \u22121.5) and the sum \u2014 +0.5 kJ \u2014 is the loop\u2019s wages. Every cycle exercise in this book and every examination script that sums a loop is won or lost on exactly this discipline.' },
    { kind: 'table', caption: 'The sign census for the four families, with the pinned teaching numbers', head: ['Process', 'What is fixed', 'The P-v geometry', 'Boundary work (the census)'], rows: [
      ['isobaric', 'P', 'horizontal line', 'P \u0394V \u2014 the rectangle (+2.0 kJ in the triangle\u2019s first leg)'],
      ['isochoric', 'V', 'vertical line', 'exactly zero (the triangle\u2019s second leg)'],
      ['isothermal', 'T (ideal gas: PV = C)', 'hyperbola', 'P\u2081V\u2081 ln(V\u2082/V\u2081) \u2014 1.622 kJ for the 200 kPa, 0.02 \u2192 0.03 expansion'],
      ['adiabatic (air)', 'heat exchange (PV\u00b9\u00b7\u2074 = C)', 'steeper curve', 'the steepest harvest; the 527.8 kPa endpoint of the double compression'],
    ] },
    { kind: 'para', text: 'The honest zero deserves its own sentence. A vertical leg carries no area \u2014 but the pressure may double across it, and a careless reader will sometimes price that pressure change as work. It is not. Work is force through distance, area under the curve, kPa times cubic metres; pressure change alone is bookkeeping without a bill. The triangle\u2019s second leg (the isochoric drop from 200 to 100 kPa) moves the state a long way and moves no boundary at all \u2014 which is why its account reads a clean, honest zero.' },
    { kind: 'callout', tone: 'historical', title: 'Historical note: the diagram that paid for itself', text: 'The habit of reading work as an area on a pressure\u2013volume diagram predates thermodynamics itself: the steam engineer\u2019s indicator diagram \u2014 the loop traced live by a pencil attached to the engine piston \u2014 let nineteenth-century plant owners measure each cylinder\u2019s output from the area of the loop it drew. The P-v loop of this lesson is that same instrument in modern dress, and the loop area is still called the indicated work.' },

    { kind: 'heading', text: 'The Machine View: Cycles Run the World' },
    { kind: 'para', text: 'Why does a first chapter spend its last lesson on loops? Because every energy machine is one. The steam plant walks its working fluid through boiler (heat in at high pressure) → turbine (shaft work out) → condenser (heat out at low pressure) → pump (pressure back up) — four steady-flow devices chained into a closed loop, the Rankine skeleton, whose depth is chapter 9\u2019s work. The gas-turbine plant, the refrigerator, the heat pump and the car engine all run variations on the same shape: a loop on a property diagram whose enclosed area IS the delivered work or the moved heat. The engineer\u2019s duty is to widen or steer that area, and every law of the coming chapters is a constraint on how honestly it can be done.' },
    { kind: 'figure', svg: therm1CFig4(), caption: 'The plant skeleton: four steady-flow devices in one closed chain. The loop\u2019s area is the plant\u2019s wages; the rest of this book is the craft of pricing it.' },
    { kind: 'para', text: 'The flow-versus-lump distinction closes the vocabulary. Closed-system chapters of this book follow a fixed mass (the piston-cylinder laboratory); open-system chapters follow a region (turbines, nozzles, pumps) where mass crosses the boundary at a steady rate — the *steady flow* regime, whose balances are chapter 4\u2019s work. The process-and-cycle vocabulary of this lesson serves both: a plant\u2019s steady loop is a cycle drawn by a fluid that never stops moving, and the same net-work arithmetic prices it.' },
    { kind: 'para', text: 'And the path-versus-property divide, seeded in lesson 1.1, now closes. Pressure, volume, temperature and internal energy are *point functions*: their changes depend only on the endpoints, and over any cycle each integrates to exactly zero — the system cannot come home richer in pressure. Work and heat are *path functions*: they depend on the route, and over a cycle they generally do NOT cancel — that is the whole point of a machine. The cycle is the cleanest experiment separating the two classes: run it, watch every property return while the shaft keeps delivering. What the net work came from is the next chapter\u2019s first law; what it cost is the second law\u2019s; but that it comes at all is this lesson\u2019s.' },

    { kind: 'para', text: 'A word on the word \u201cquasi\u201d itself, because the prefix carries a warning as well as an idealisation. Quasi-static does NOT mean frictionless, and it does not mean slow in any clock sense \u2014 it means slow RELATIVE TO the system\u2019s own relaxation time: the time the gas needs to even out any imbalance and restore one equilibrium across its volume. A large cylinder may need a moment to equalise where a small one equalises instantly, so \u201cslow\u201d is a property of the system, not the stopwatch. The name the register uses is \u201cinternally reversible\u201d \u2014 the process could be run backwards through the very same equilibrium states \u2014 and chapter 2 will price exactly that reversibility as the currency of the second law. For now, bank the definition and the picture: the drawn path is the promise that every dot on it was a real equilibrium.' },
    { kind: 'para', text: 'The arithmetic of this lesson is worth one more pass, because the same three numbers keep the whole chapter honest. The double compression (200 kPa, 0.02 \u2192 0.01 m\u00b3) prices the two extreme paths: 400 kPa if the temperature is held, 527.8 kPa if the heat is held \u2014 and the ratio between them, the pinned 2\u2070\u00b7\u2074 = 1.3195, depends only on the compression ratio and the gas. The triangle loop prices the sign discipline: +2.0, 0, \u22121.5, and the +0.5 kJ that survives is the ground the loop encloses \u2014 read twice, by arithmetic and by geometry, and agreeing twice. The polytropic dial prices the real machines between the extremes: 450, 625.68, 698.33 kPa as n walks 1 \u2192 1.3 \u2192 1.4. Three censuses, one chapter\u2019s worth of physics, every number re-derivable by you from one law apiece.' },
    { kind: 'para', text: 'How the examiners set their questions follows directly. A path is named (isothermal, adiabatic, polytropic with n given) and endpoints are pinned; the work is the law and one exponent. Or a path is DESCRIBED (the insulated piston, the finned compressor, the pinned-load cylinder) and the reading of the device is part of the marks. Or a loop is drawn and the loop\u2019s wages are asked \u2014 by process-summing or by area, and a careful student runs BOTH as a cross-check, exactly as the triangle census did. Nothing else is needed: the four families, the polytropic dial, the area law and the sign discipline are the entire examination surface of this lesson, and every one of them now has a pinned instance in this chapter.' },
    { kind: 'para', text: 'One habit closes the chapter. Before any process arithmetic, write the sentence \u201cthe path is ___, so the law is ___\u201d \u2014 isobaric, so P = C; isothermal, so PV = C; adiabatic, so PV raised to \u03b3 equals C; polytropic, so PV\u207f = C. The sentence costs one line and prevents the two classic ruin-points: mixing up the laws (the 400-vs-527.8 confusion) and mixing up the signs (the \u22121.5 that must be negative). Every worked solution in this lesson walked that sentence before its arithmetic; the exercises below let you walk it yourself, in the Cengage chain, one move per line.' },

    { kind: 'para', text: 'The steady-flow preview closes the vocabulary list. Every device in the plant skeleton \u2014 boiler, turbine, condenser, pump \u2014 is an open system running at steady state: mass in equals mass out, nothing accumulates, and the same energy balance applies at every moment of rated operation. The closed-system chapters of this book (2 and 3) and the open-system chapter (4) share this lesson\u2019s alphabet \u2014 state, process, path, cycle \u2014 and differ only in where the boundary is drawn and what crosses it. That is the final gift of a worldview chapter: one vocabulary, carried from the piston-cylinder laboratory to the thousand-megawatt plant without a single word changed.' },
    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'A series of processes that returns a system to its initial state is',
        options: ['a state', 'a path', 'a polytropic process', 'a steady flow', 'a cycle'],
        answer: 4,
        explain: 'A cycle is by definition a closed chain of processes ending at the initial state — every property returns to its starting value. A state is one condition, not a chain; a path is the trace of ONE process; a polytropic is a single PVⁿ process; a steady flow is an open-system regime, not a return-loop.',
      },
      {
        q: 'Air at 200 kPa and 0.02 m³ is compressed to 0.01 m³ isothermally. The final pressure is',
        options: ['100 kPa', '200 kPa', '380 kPa', '400 kPa', '527.8 kPa'],
        answer: 3,
        explain: 'Isothermal ideal gas: PV = C, so P₂ = P₁V₁/V₂ = 200 × 0.02/0.01 = 400 kPa. The 100 kPa option inverted the ratio (expansion, not compression); 200 kPa forgot to move; 380 kPa is arithmetic noise; 527.8 kPa is the ADIABATIC answer — the other path.',
      },
      {
        q: 'The same compression run adiabatically (γ = 1.4) ends at',
        options: ['400 kPa', '480 kPa', '527.8 kPa', '560 kPa', '800 kPa'],
        answer: 2,
        explain: 'P₂ = P₁(V₁/V₂)ᵞ = 200 × 2¹·⁴ = 200 × 2.6390158 = 527.8 kPa. The 400 option is the isothermal answer; 480 and 560 are interpolation noise; 800 uses the wrong exponent or double-counts the ratio.',
      },
      {
        q: 'The polytropic law PVⁿ = C with n = 0 describes',
        options: ['an isobaric process', 'an isothermal process', 'an isochoric process', 'an adiabatic process', 'a cycle'],
        answer: 0,
        explain: 'With n = 0 the law reads P·V⁰ = P = constant — pressure fixed, the isobar. n = 1 is the ideal-gas isotherm, n = γ is the reversible adiabat, and only n → ∞ forces V = constant (the isochore). A cycle is a chain of processes, not one.',
      },
      {
        q: 'The triangle cycle (+2.0 kJ expansion, 0 kJ isochore, −1.5 kJ compression) delivers',
        options: ['−0.5 kJ', '+0.5 kJ', '+1.5 kJ', '+2.0 kJ', '+3.5 kJ'],
        answer: 1,
        explain: 'W_net = 2.0 + 0 − 1.5 = +0.5 kJ per loop — also the enclosed triangle\u2019s area (½ × 0.01 m³ × 100 kPa). −0.5 would be the anticlockwise loop; +1.5 forgets the +2.0; +2.0 forgets the compression bill; +3.5 forgets that the compression is NEGATIVE work.',
      },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'Name the process described: a gas in a cylinder pushes a piston through a distance while carrying a fixed weight, its pressure staying constant throughout.',
          solution: [
            'Sol. Split: what is held fixed along the path?',
            'Take the clues: the load on the piston is fixed, so the balance pressure never moves.',
            'Now, the name: constant pressure with a moving boundary is an isobaric process.',
            'Hence isobaric — the horizontal line on P-v, and the only straight horizontal on the chart.',
          ],
          answer: 'an isobaric process (constant pressure)',
        },
        {
          q: 'A gas is heated in a completely rigid, sealed tank. Name the process family and report its boundary work.',
          solution: [
            'Sol. Split: the boundary cannot move, so ask what that does to work.',
            'Take the geometry: a rigid tank fixes V — the isochoric family.',
            'Now, the work: W = ∫P dV = ∫P × 0 = 0 — the area under a vertical line is zero.',
            'Hence isochoric, with boundary work exactly zero — however much the pressure climbs, a wall that cannot move cannot push.',
          ],
          answer: 'an isochoric process; W = 0 regardless of the pressure rise',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Air at 200 kPa, 0.02 m³ is compressed isothermally to 0.01 m³. Find the final pressure.',
          solution: [
            'Sol. Split: the isothermal ideal-gas law, then the ratio.',
            'Take the law: PV = C, so P₁V₁ = P₂V₂.',
            'Now, the endpoint: P₂ = 200 × 0.02/0.01 = 400 kPa.',
            'Hence 400 kPa — halving the volume at constant temperature doubles the pressure.',
          ],
          figures: [{ caption: 'The double compression compared: 400 kPa along the isotherm', svg: therm1CSolCompare() }],
          answer: 'P₂ = 400 kPa',
        },
        {
          q: 'The same compression run adiabatically with γ = 1.4: find the final pressure.',
          solution: [
            'Sol. Split: the adiabatic law, then the exponent.',
            'Take the law: $PV^{\\gamma} = C$, so $P_2 = P_1(V_1/V_2)^{\\gamma}$.',
            'Now, the numbers: P₂ = 200 × (0.02/0.01)¹·⁴ = 200 × 2¹·⁴ = 200 × 2.6390158215457884.',
            'Hence P₂ = 527.80 kPa — 32% above the isothermal answer, the heating of compression made visible.',
          ],
          figures: [{ caption: 'The adiabatic endpoint: 527.8 kPa, a factor 2⁰·⁴ = 1.3195 above the isotherm', svg: therm1CSolCompare() }],
          answer: 'P₂ = 527.8 kPa',
        },
        {
          q: 'The 200 kPa gas expands isobarically from 0.02 to 0.03 m³. How much boundary work does it deliver?',
          solution: [
            'Sol. Split: the rectangle under the isobar.',
            'Take the area: W = P ΔV with the unit bridge 1 kPa·m³ = 1 kJ.',
            'Now, the numbers: W = 200 × (0.03 − 0.02) = 2.0 kPa·m³ = 2.0 kJ.',
            'Hence +2.0 kJ out — expansion always signs positive in this book\u2019s convention.',
          ],
          answer: 'W = +2.0 kJ',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'The 200 kPa, 0.02 m³ gas expands isothermally to 0.03 m³. Compute the boundary work.',
          solution: [
            'Sol. Split: the isothermal work integral.',
            'Take the form: W = P₁V₁ ln(V₂/V₁) — the area under the hyperbola.',
            'Now, the numbers: P₁V₁ = 200 × 0.02 = 4.0 kJ-equivalent; ln(1.5) = 0.4054651081081644.',
            'So, W = 4.0 × 0.4054651081081644 = 1.62186 kJ.',
            'Hence ≈ 1.622 kJ — thinner than the isobar\u2019s 2.0 kJ because the pressure decays as the volume grows.',
          ],
          answer: 'W = 1.62186 ≈ 1.622 kJ',
        },
        {
          q: 'Show from the units that 1 kPa·m³ equals exactly 1 kJ.',
          solution: [
            'Sol. Split: chase the units one step at a time.',
            'Take the pressure unit: 1 kPa = 1,000 Pa = 1,000 N/m².',
            'Now, multiply by volume: 1,000 N/m² × 1 m³ = 1,000 N·m.',
            'So, 1,000 N·m = 1,000 J = 1 kJ — the work unit arriving from pressure times volume.',
            'Hence the bridge is exact, which is why boundary work arithmetic never carries a stray conversion factor.',
          ],
          answer: '1 kPa·m³ = 1,000 N/m² × 1 m³ = 1,000 N·m = 1 kJ, exactly',
        },
        {
          q: 'Match each exponent to its process in the polytropic family: n = 0, n → ∞.',
          solution: [
            'Sol. Split: push each exponent into the law $PV^n = C$ and read what survives.',
            'Take n = 0: P·V⁰ = P = constant — pressure fixed, the isobar.',
            'Now, n → ∞: the only way $PV^n$ stays bounded is V → constant — the isochore.',
            'Hence the two extremes: n = 0 rides the horizontal, n = ∞ stands vertical.',
          ],
          answer: 'n = 0 is isobaric; n → ∞ is isochoric',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'A gas at 150 kPa and 0.03 m³ is compressed polytropically to 0.01 m³ with n = 1.3. Find the final pressure.',
          solution: [
            'Sol. Split: the polytropic endpoint law, then the exponent.',
            'Take the law: $P_2 = P_1(V_1/V_2)^n$.',
            'Now, the numbers: $P_2$ = 150 × $(0.03/0.01)^{1.3}$ = 150 × $3^{1.3}$ = 150 × 4.171167510947728.',
            'Hence P₂ = 625.68 kPa — between the isothermal 450 and the adiabatic 698.33, exactly where a cooled-cylinder compressor lives.',
          ],
          figures: [{ caption: 'The polytropic endpoint census at n = 1.3, 1 and 1.4', svg: therm1CSolPoly() }],
          answer: 'P₂ = 625.68 kPa',
        },
        {
          q: 'A compression doubles the pressure while halving the volume. What polytropic exponent did it follow, and what does that tell you about the machine?',
          solution: [
            'Sol. Split: the law solved for n, then the verdict.',
            'Take the endpoint law: $P_1V_1^n = P_2V_2^n$, so $(V_1/V_2)^n = P_2/P_1$.',
            'Now, the numbers: $(0.02/0.01)^n = 2$, i.e. $2^n = 2$.',
            'So, n = 1.',
            'Hence the machine ran the isothermal member — its cylinder cooling kept pace with the compression heat, whatever the nameplate claimed.',
          ],
          answer: 'n = 1 (isothermal) — the cooling held the temperature constant',
        },
        {
          q: 'Classify: which of pressure, temperature, work and heat are point functions and which are path functions? State the cyclic consequence.',
          solution: [
            'Sol. Split: the two classes, then the loop.',
            'Take the point functions: pressure, temperature (and volume, internal energy) — their changes depend only on the endpoints.',
            'Now, the path functions: work and heat — their values depend on the route between the same endpoints.',
            'So, the cyclic consequence: every point function integrates to ZERO over a cycle; work and heat generally do NOT.',
            'Hence a cycle delivers net work while leaving every property unchanged — the machine\u2019s licence.',
          ],
          answer: 'P, T (and v, u) are point functions (∮dU = 0 on a cycle); W and Q are path functions (∮δW ≠ 0 in general)',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Run the triangle cycle (1: 200 kPa, 0.02 m³ → 2: 200, 0.03 isobaric → 3: 100, 0.03 isochoric → straight line to 1). Find the net work per cycle.',
          solution: [
            'Sol. Split: account each process, then sum.',
            'Take W₁₂ (isobaric expansion): 200 × (0.03 − 0.02) = +2.0 kJ.',
            'Now, W₂₃ (isochoric): 0 — a vertical edge carries no area.',
            'So, W₃₁ (straight-line compression): ½ × (100 + 200) × (0.02 − 0.03) = −1.5 kJ.',
            'Hence W_net = 2.0 + 0 − 1.5 = +0.5 kJ per cycle — clockwise, so the loop pays out.',
          ],
          figures: [{ caption: 'The triangle\u2019s accounts: +2.0, 0 and −1.5 kJ summing to +0.5 kJ', svg: therm1CSolTriangle() }],
          answer: 'W_net = +0.5 kJ per cycle',
        },
        {
          q: 'Read the same cycle\u2019s net work off the geometry and confirm the two agree.',
          solution: [
            'Sol. Split: the loop area, then the comparison.',
            'Take the geometry: the loop encloses a triangle of base ΔV = 0.01 m³ and height ΔP = 100 kPa.',
            'Now, the area: ½ × 0.01 × 100 = 0.5 kPa·m³ = 0.5 kJ by the unit bridge.',
            'So, the two readings: +0.5 kJ by process-summing, +0.5 kJ by geometry — identical.',
            'Hence the loop area IS the net work; the clockwise orientation made it a payout.',
          ],
          figures: [{ caption: 'The loop area: ½ × 0.01 × 100 = 0.5 kJ, equal to the process-sum', svg: therm1CSolTriangle() }],
          answer: 'loop area = 0.5 kJ = W_net (the two readings agree)',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'For the same double compression (200 kPa, 0.02 → 0.01 m³), by what factor does the adiabatic endpoint exceed the isothermal one, and why is the factor independent of the starting pressure?',
          solution: [
            'Sol. Split: the ratio of the two endpoint laws.',
            'Take the two endpoints: $P_{2,iso} = P_1(V_1/V_2)$ and $P_{2,ad} = P_1(V_1/V_2)^{\\gamma}$.',
            'Now, the ratio: $P_{2,ad}/P_{2,iso} = (V_1/V_2)^{\\gamma-1} = 2^{0.4}$ = 1.3195079107728942.',
            'So, the factor is about 1.32 — and it carries no P₁, which cancelled in the division.',
            'Hence the heating-of-compression premium is a pure function of the compression ratio and γ — a property of the gas and the geometry, not of the starting state.',
          ],
          answer: 'the factor is 2⁰·⁴ = 1.3195 (≈1.32), independent of P₁ because it cancels in the ratio',
        },
        {
          q: 'Explain why the cyclic integral of internal energy is zero on ANY cycle while the cyclic integrals of heat and work are not, and state what that means for a plant.',
          solution: [
            'Sol. Split: the two classes of quantity, then the machine verdict.',
            'Take internal energy first: it is a property — a point function with no path memory — and a cycle returns every property to its start, so ∮dU = 0 identically.',
            'Now, heat and work: they are path functions — energies in transit whose amounts depend on the route — so their cyclic integrals equal the net heat in and net work out, which need not vanish.',
            'So, over a cycle the bookkeeping closes as: net heat in = net work out (the first law\u2019s cyclic form, chapter 2\u2019s opening).',
            'Hence a plant can deliver net work forever while its working fluid gains nothing — the loop is the machine, and the loop area is its wages.',
          ],
          answer: '∮dU = 0 because U is a property; ∮δQ = ∮δW = W_net ≠ 0 because Q and W are path functions — the plant\u2019s licence to deliver',
        },
      ] },
    ] },
    { kind: 'formula', name: 'Polytropic family', latex: 'P V^n = C', note: 'n = 0 isobaric; n = 1 isothermal (ideal gas); n = γ adiabatic; n → ∞ isochoric' },
    { kind: 'formula', name: 'Polytropic endpoints', latex: 'P_1 V_1^n = P_2 V_2^n', note: 'the endpoint arithmetic — one exponent swap' },
    { kind: 'formula', name: 'Boundary work as area', latex: 'w_b = \\int P\\,\\mathrm{d}V', note: 'the area under the process curve on P-v' },
    { kind: 'formula', name: 'The unit bridge', latex: '1\\ \\text{kPa}\\cdot\\text{m}^3 = 1\\ \\text{kJ}', note: 'exact — 1,000 N/m² × 1 m³ = 1,000 N·m' },
    { kind: 'formula', name: 'Isothermal work', latex: 'W = P_1 V_1\\,\\ln\\!\\left(V_2/V_1\\right)', note: 'the hyperbola\u2019s thinner harvest' },
    { kind: 'formula', name: 'Cycle net work', latex: 'W_{\\text{net}} = \\oint P\\,\\mathrm{d}V = \\text{loop area}', note: 'clockwise = work out; the plant\u2019s wages' },
  ],
}


export const chapter1: Chapter = {
  number: 1,
  slug: 'the-energy-worldview',
  title: 'The Energy Worldview',
  summary:
    'The engineer’s first energy vocabulary in three lessons: systems and their boundaries (closed, open, isolated, with the pressure-unit census and the barometer’s 760 mm), the zeroth law and temperature (the thermometer’s licence, the four scales with the −40 crossover, the 2019-SI Boltzmann kelvin, the expansion laws and water’s 4 °C anomaly), and processes and cycles (the four families read off the P-v diagram, the 400-versus-527.8 kPa double compression, boundary work as the area under the path with the 1 kPa·m³ = 1 kJ bridge, the triangle cycle’s +0.5 kJ read twice, and the polytropic dial 450 → 625.68 → 698.33 kPa). Official ground: the GATE 2026 ME Section 3 Thermodynamics line and the NCEES FE Mechanical specs item 11, both transcribed verbatim this fire.',
  status: 'complete',
  lessons: [lessonTherm1A, lessonTherm1B, lessonTherm1C],
  plannedLessons: [],
}
