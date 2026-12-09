import type { Lesson } from '../../../src/data/library/types'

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
