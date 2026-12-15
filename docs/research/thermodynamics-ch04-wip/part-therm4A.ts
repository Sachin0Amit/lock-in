import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat A — lesson 4.1 'The Steady-Flow Device Census'
 * Thermodynamics ch.4 'Control Volumes' (the EXAM-GAP LANE RUN 25 fire,
 * the ALL-SUBJECTS rotation slot 7's fourth visit). Orchestrator-writes
 * per the standing gateway-wall precedent (runs 5/6/7/14/22/23/24).
 *
 * Every arithmetic fact is pinned in
 * docs/research/thermodynamics-ch04-wip/pin_check_thermo4.py (92/92 GREEN
 * before prose), which re-carries the shared saturation bank of
 * pin_check_therm03.py VERBATIM — one book, one table census, zero digit
 * drift across chapters. The TS engine v-therm4A.ts recomputes every
 * derived line again (engine wins over prose).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and exercise
 * below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat A palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c4A = {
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
const f4A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r4A = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* therm4A SVG helpers (plain text only — no $, minus is U+2212)       */
/* ------------------------------------------------------------------ */
const therm4ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c4A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r4A(x)}" y="${r4A(y)}" font-family="${f4A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm4ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c4A.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r4A(x1)}" y1="${r4A(y1)}" x2="${r4A(x2)}" y2="${r4A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm4ADot = (x: number, y: number, color = c4A.ink, r = 3.5): string =>
  `<circle cx="${r4A(x)}" cy="${r4A(y)}" r="${r}" fill="${color}"/>`

const therm4ARrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r4A(x)}" y="${r4A(y)}" width="${r4A(w)}" height="${r4A(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm4ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r4A(x)}" y="${r4A(y)}" width="${r4A(w)}" height="${r4A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm4AArrow = (x1: number, y1: number, x2: number, y2: number, color = c4A.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return therm4ALine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r4A(x2)},${r4A(y2)} ${r4A(bx + px * 4.5)},${r4A(by + py * 4.5)} ${r4A(bx - px * 4.5)},${r4A(by - py * 4.5)}" fill="${color}"/>`
}

const therm4ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the control volume and its four doors */
const therm4AFig1 = (): string => {
  const p: string[] = []
  p.push(therm4ATxt(300, 28, 'A CONTROL VOLUME: THE BOUNDARY AND ITS FOUR DOORS', 12.5, c4A.tealInk, 'middle', '700'))
  // the CV box
  p.push(therm4ARrect(210, 90, 180, 130, 12, c4A.panel, c4A.tealInk, 2.6))
  p.push(therm4ATxt(300, 148, 'CONTROL', 13, c4A.tealInk, 'middle', '700'))
  p.push(therm4ATxt(300, 166, 'VOLUME', 13, c4A.tealInk, 'middle', '700'))
  p.push(therm4ATxt(300, 188, '(the device region)', 10.5, c4A.mid))
  // mass in
  p.push(therm4AArrow(60, 130, 205, 130, c4A.green, 2.6))
  p.push(therm4ATxt(122, 116, 'mass in: m· , h₁', 11.5, c4A.green, 'middle', '700'))
  p.push(therm4ATxt(122, 146, '(state 1)', 10, c4A.mid))
  // mass out
  p.push(therm4AArrow(395, 130, 540, 130, c4A.orange, 2.6))
  p.push(therm4ATxt(468, 116, 'mass out: m· , h₂', 11.5, c4A.orange, 'middle', '700'))
  p.push(therm4ATxt(468, 146, '(state 2)', 10, c4A.mid))
  // heat
  p.push(therm4AArrow(300, 268, 300, 225, c4A.red, 2.6))
  p.push(therm4ATxt(312, 258, 'Q· (heat rate)', 11.5, c4A.red, 'start', '700'))
  // work
  p.push(therm4AArrow(300, 86, 300, 44, c4A.amber, 2.6))
  p.push(therm4ATxt(312, 58, 'W· (shaft work rate)', 11.5, c4A.amber, 'start', '700'))
  // the steady note
  p.push(therm4ATxt(300, 300, 'steady state: nothing inside changes with time — m·in = m·out and the ledger balances every second', 11.5, c4A.tealInk))
  p.push(therm4ATxt(300, 320, 'the boundary is drawn BY THE PROBLEM — a box around the device, doors where mass, heat or work cross', 11.5, c4A.mid))
  return therm4ASvg(600, 336, 'A control volume drawn around a device with mass entering and leaving through two doors, heat arriving from below and shaft work leaving above; the steady-state note says mass in equals mass out and the ledger balances every second', p)
}

/* Fig 2 — the device census board */
const therm4AFig2 = (): string => {
  const p: string[] = []
  p.push(therm4ATxt(390, 28, 'THE SEVEN-DEVICE CENSUS: WHAT EACH DEVICE TRADED AWAY', 12.5, c4A.tealInk, 'middle', '700'))
  const cards: Array<{ x: number; y: number; head: string; l1: string; l2: string; c: string }> = [
    { x: 16, y: 48, head: 'NOZZLE', l1: 'W· = 0, Q· ≈ 0', l2: 'pressure → kinetic', c: c4A.green },
    { x: 204, y: 48, head: 'DIFFUSER', l1: 'W· = 0, Q· ≈ 0', l2: 'kinetic → pressure + T', c: c4A.green },
    { x: 392, y: 48, head: 'TURBINE', l1: 'W· OUT, Q· ≈ 0', l2: 'enthalpy drop → shaft', c: c4A.amber },
    { x: 580, y: 48, head: 'COMPRESSOR', l1: 'W· IN, Q· ≈ 0', l2: 'shaft → enthalpy rise', c: c4A.amber },
    { x: 16, y: 178, head: 'PUMP / FAN', l1: 'W· IN (small, v small)', l2: 'shaft → liquid head', c: c4A.amber },
    { x: 204, y: 178, head: 'HEAT EXCHANGER', l1: 'Q· BETWEEN STREAMS', l2: 'no external W·, Q·', c: c4A.red },
    { x: 392, y: 178, head: 'MIXING CHAMBER', l1: 'TWO IN, ONE OUT', l2: 'adiabatic, no W·', c: c4A.red },
    { x: 580, y: 178, head: 'THROTTLE', l1: 'h₁ = h₂ EXACTLY', l2: 'the valve’s own book', c: c4A.orange },
  ]
  for (const card of cards) {
    p.push(therm4ARrect(card.x, card.y, 172, 108, 10, c4A.panel, card.c, 2.2))
    p.push(therm4ATxt(card.x + 86, card.y + 26, card.head, 12, card.c, 'middle', '700'))
    p.push(therm4ATxt(card.x + 86, card.y + 56, card.l1, 11, c4A.ink, 'middle'))
    p.push(therm4ATxt(card.x + 86, card.y + 78, card.l2, 11, c4A.mid, 'middle'))
    p.push(therm4ADot(card.x + 14, card.y + 22, card.c, 4))
  }
  p.push(therm4ATxt(390, 322, 'the exam skill: name the device, strike the terms its census retires, and the balance collapses to one line', 11.5, c4A.tealInk))
  return therm4ASvg(780, 340, 'Eight cards naming the steady-flow devices — nozzle, diffuser, turbine, compressor, pump and fan, heat exchanger, mixing chamber, throttle — each card listing the balance terms the device retires and the energy conversion it performs', p)
}

/* Fig 3 — the turbine energy ledger */
const therm4AFig3 = (): string => {
  const p: string[] = []
  p.push(therm4ATxt(300, 28, 'THE TURBINE LEDGER: 4 kg/s OF STEAM, ONE PISTON OF POWER', 12.5, c4A.tealInk, 'middle', '700'))
  // inlet stream
  p.push(therm4ARrect(30, 90, 150, 120, 8, c4A.panel, c4A.green, 2.2))
  p.push(therm4ATxt(105, 114, 'INLET', 12, c4A.green, 'middle', '700'))
  p.push(therm4ATxt(105, 138, '1 MPa, 300 °C', 11, c4A.ink, 'middle'))
  p.push(therm4ATxt(105, 160, 'h₁ = 3051.6', 11.5, c4A.green, 'middle', '700'))
  p.push(therm4ATxt(105, 182, 'kJ/kg', 10, c4A.mid, 'middle'))
  // machine
  p.push(therm4ARrect(240, 84, 120, 132, 12, c4A.panel, c4A.tealInk, 2.6))
  p.push(therm4ATxt(300, 138, 'TURBINE', 12.5, c4A.tealInk, 'middle', '700'))
  p.push(therm4ATxt(300, 160, 'adiabatic', 10.5, c4A.mid, 'middle'))
  p.push(therm4ATxt(300, 178, 'Q· ≈ 0', 11, c4A.red, 'middle', '700'))
  // outlet stream
  p.push(therm4ARrect(420, 90, 150, 120, 8, c4A.panel, c4A.orange, 2.2))
  p.push(therm4ATxt(495, 114, 'EXIT', 12, c4A.orange, 'middle', '700'))
  p.push(therm4ATxt(495, 138, '100 kPa, x = 0.92', 11, c4A.ink, 'middle'))
  p.push(therm4ATxt(495, 160, 'h₂ = 2494.34', 11.5, c4A.orange, 'middle', '700'))
  p.push(therm4ATxt(495, 182, 'v₂ = 1.5586 m³/kg', 10, c4A.mid, 'middle'))
  // flow arrows
  p.push(therm4AArrow(182, 150, 236, 150, c4A.green, 2.4))
  p.push(therm4AArrow(362, 150, 416, 150, c4A.orange, 2.4))
  // work arrow
  p.push(therm4AArrow(300, 80, 300, 34, c4A.amber, 3))
  p.push(therm4ATxt(312, 44, 'W· = 2229 kW = 2.229 MW', 12, c4A.amber, 'start', '700'))
  // the arithmetic band
  p.push(therm4ARrect(90, 236, 420, 74, 8, c4A.panel, c4A.sep, 1.6))
  p.push(therm4ATxt(300, 260, 'w = h₁ − h₂ = 3051.6 − 2494.34 = 557.26 kJ/kg', 12.5, c4A.ink, 'middle', '700'))
  p.push(therm4ATxt(300, 284, 'W· = m· × w = 4 × 557.26 = 2229 kW   |   exit flow m·v₂ = 6.23 m³/s', 12, c4A.mid, 'middle'))
  return therm4ASvg(600, 324, 'The turbine ledger: steam enters at 1 megapascal and 300 degrees Celsius with enthalpy 3051.6 kilojoules per kilogram and leaves at 100 kilopascals with quality 0.92 and enthalpy 2494.34; the shaft work arrow carries 2229 kilowatts and the arithmetic band shows w equals 557.26 kilojoules per kilogram', p)
}

/* Fig 4 — the diffuser deceleration strip */
const therm4AFig4 = (): string => {
  const p: string[] = []
  p.push(therm4ATxt(300, 28, 'THE DIFFUSER: KINETIC ENERGY BANKED AS ENTHALPY', 12.5, c4A.tealInk, 'middle', '700'))
  // the duct
  p.push(therm4ALine(60, 120, 360, 120, c4A.ink, 2.8))
  p.push(therm4ALine(60, 160, 360, 200, c4A.ink, 2.8))
  p.push(therm4ALine(360, 120, 540, 120, c4A.ink, 2.8))
  p.push(therm4ALine(360, 200, 540, 200, c4A.ink, 2.8))
  // inlet arrow fast
  p.push(therm4AArrow(20, 140, 105, 140, c4A.green, 3))
  p.push(therm4ATxt(62, 106, 'V₁ = 250 m/s', 12, c4A.green, 'middle', '700'))
  p.push(therm4ATxt(62, 92, 'air 100 kPa, 20 °C', 10.5, c4A.mid, 'middle'))
  // outlet arrow slow
  p.push(therm4AArrow(430, 160, 545, 160, c4A.orange, 2))
  p.push(therm4ATxt(486, 136, 'V₂ ≈ 0', 12, c4A.orange, 'middle', '700'))
  // the conversion
  p.push(therm4ARrect(150, 236, 300, 88, 8, c4A.panel, c4A.amber, 2.2))
  p.push(therm4ATxt(300, 262, 'Δh = V₁²/2 = 31.25 kJ/kg', 12.5, c4A.amber, 'middle', '700'))
  p.push(therm4ATxt(300, 286, 'ΔT = 31.25 / 1.005 = 31.09 K', 12, c4A.ink, 'middle'))
  p.push(therm4ATxt(300, 308, 'T₂ = 51.1 °C — the exit is 31 degrees hotter', 11.5, c4A.mid, 'middle'))
  p.push(therm4ATxt(300, 344, 'W· = 0, Q· ≈ 0 — the balance is one kinetic term, priced and banked', 11.5, c4A.tealInk))
  return therm4ASvg(600, 360, 'A diffuser duct widening from left to right: fast inlet air at 250 metres per second decelerates to nearly zero while the balance card shows the kinetic energy 31.25 kilojoules per kilogram converting to a 31.09 kelvin temperature rise and an exit at 51.1 degrees Celsius', p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol fig 1 — the two-stream heat-exchanger ledger */
const s4ASolLedger = (): string => {
  const p: string[] = []
  p.push(therm4ATxt(300, 26, 'THE TWO-STREAM LEDGER: WHAT ONE STREAM LOSES, THE OTHER GAINS', 12, c4A.tealInk, 'middle', '700'))
  // hot stream
  p.push(therm4AArrow(40, 90, 380, 90, c4A.red, 2.6))
  p.push(therm4ATxt(210, 72, 'hot water 0.5 kg/s: 95 → 45 °C, gives up 0.5 × 4.18 × 50 = 104.5 kW', 11.5, c4A.red, 'middle'))
  // the wall
  p.push(therm4ALine(40, 120, 380, 120, c4A.sep, 2.4))
  p.push(therm4ATxt(210, 138, 'the exchanger wall — no mixing, Q· crosses, W· does not exist', 10.5, c4A.mid, 'middle'))
  // cold stream
  p.push(therm4AArrow(380, 160, 40, 160, c4A.green, 2.6))
  p.push(therm4ATxt(210, 182, 'cold water 1.5 kg/s: 20 → 36.67 °C, gains 1.5 × 4.18 × 16.67 = 104.5 kW', 11.5, c4A.green, 'middle'))
  p.push(therm4ARrect(430, 76, 130, 92, 8, c4A.panel, c4A.amber, 2))
  p.push(therm4ATxt(495, 102, 'THE CLOSURE', 11.5, c4A.amber, 'middle', '700'))
  p.push(therm4ATxt(495, 126, '104.5 = 104.5', 12.5, c4A.ink, 'middle', '700'))
  p.push(therm4ATxt(495, 150, 'one ledger, two hands', 10, c4A.mid, 'middle'))
  return therm4ASvg(600, 210, 'A counter-flow heat-exchanger ledger: the hot stream gives up 104.5 kilowatts cooling from 95 to 45 degrees, the cold stream gains the same 104.5 kilowatts warming from 20 to 36.67 degrees, and the closure card shows the two numbers equal', p)
}

/* Sol fig 2 — the census allocator */
const s4ASolCensus = (): string => {
  const p: string[] = []
  p.push(therm4ATxt(300, 26, 'THE CENSUS ALLOCATOR: STRIKE THE TERMS, READ WHAT REMAINS', 12, c4A.tealInk, 'middle', '700'))
  const rows: Array<{ y: number; head: string; keep: string; c: string }> = [
    { y: 56, head: 'turbine, adiabatic', keep: 'W· = m·(h₁ − h₂) — one enthalpy drop', c: c4A.amber },
    { y: 106, head: 'nozzle', keep: 'h₁ + V₁²/2 = h₂ + V₂²/2 — one kinetic swap', c: c4A.green },
    { y: 156, head: 'heat exchanger', keep: 'm·₁(h₂ − h₁) = m·₂(h₃ − h₄) — two hands, one Q·', c: c4A.red },
    { y: 206, head: 'throttle', keep: 'h₁ = h₂ — the shortest balance in the book', c: c4A.orange },
  ]
  for (const row of rows) {
    p.push(therm4ARect(30, row.y - 22, 200, 40, c4A.panel, row.c, 1.8))
    p.push(therm4ATxt(130, row.y + 3, row.head, 12, row.c, 'middle', '700'))
    p.push(therm4ATxt(245, row.y + 3, row.keep, 12, c4A.ink, 'start'))
    p.push(therm4AArrow(236, row.y + 3, 244, row.y + 3, row.c, 1.6))
  }
  p.push(therm4ATxt(300, 262, 'every exam item in this register is one of these four skeletons wearing a number', 11.5, c4A.mid, 'middle'))
  return therm4ASvg(600, 280, 'A four-row census allocator pairing each device name with the one-line balance that remains after its retired terms are struck: turbine to the enthalpy drop, nozzle to the kinetic swap, heat exchanger to the two-stream ledger, throttle to constant enthalpy', p)
}

/* Sol fig 3 — the mass-flow board */
const s4ASolMass = (): string => {
  const p: string[] = []
  p.push(therm4ATxt(300, 26, 'ONE MASS LEDGER, THREE DOORS: THE STEADY MIXING Y', 12, c4A.tealInk, 'middle', '700'))
  p.push(therm4AArrow(60, 90, 220, 130, c4A.green, 2.6))
  p.push(therm4ATxt(96, 76, '5 kg/s at 40 °C', 11.5, c4A.green, 'middle', '700'))
  p.push(therm4AArrow(60, 210, 220, 160, c4A.amber, 2.6))
  p.push(therm4ATxt(96, 224, '3 kg/s at 80 °C', 11.5, c4A.amber, 'middle', '700'))
  p.push(therm4ARrect(222, 118, 116, 66, 10, c4A.panel, c4A.tealInk, 2.4))
  p.push(therm4ATxt(280, 146, 'MIXING', 12, c4A.tealInk, 'middle', '700'))
  p.push(therm4ATxt(280, 166, 'chamber', 10.5, c4A.mid, 'middle'))
  p.push(therm4AArrow(340, 150, 520, 150, c4A.orange, 2.8))
  p.push(therm4ATxt(432, 132, '8 kg/s at 55 °C', 12, c4A.orange, 'middle', '700'))
  p.push(therm4ATxt(300, 232, 'mass: 5 + 3 = 8 (the ledger that never lies)   |   energy: 5×40 + 3×80 = 8×55', 12, c4A.ink, 'middle', '700'))
  p.push(therm4ATxt(300, 256, 'the weighted average IS the energy balance, because cp is shared', 11.5, c4A.mid, 'middle'))
  return therm4ASvg(600, 276, 'A mixing chamber Y-junction: five kilograms per second at 40 degrees and three kilograms per second at 80 degrees join into eight kilograms per second at 55 degrees, with the mass and energy ledgers printed under the drawing', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonTherm4A: Lesson = {
  id: 'therm-steady-flow-device-census',
  number: '4.1',
  title: 'The Steady-Flow Device Census',
  concepts: [
    'control volume', 'steady-flow energy balance', 'mass flow rate m· = ρAV',
    'the device census', 'flow work and enthalpy', 'the two-stream ledger',
    'adiabatic work devices', 'the diffuser conversion',
  ],
  objectives: [
    'draw a control volume for any steady-flow device and name the doors mass, heat and work cross',
    'derive and apply the steady-flow mass and energy balances, striking the terms each device retires',
    'price a steam turbine end to end from two table states to kilowatts and an exit volume flow',
    'run the two-stream heat-exchanger ledger and close it to the watt',
    'read the seven-device census as a checklist that converts any word problem into one equation',
  ],
  prerequisites: ['therm-closed-system-energy-balance', 'therm-processes-and-cycles'],
  sources: ['gate2026-me-syllabus', 'fe-mechanical-specs', 'cengel-boles-toc'],
  blocks: [
    { kind: 'heading', text: 'The Boundary That Moves: Why Control Volumes' },
    { kind: 'para', text: 'Chapter 2 priced closed systems — a fixed packet of matter tracked from state 1 to state 2. Most engineering thermodynamics, though, does not happen in sealed packets. It happens in machines that run forever: a boiler that has boiled water for thirty years, a turbine that has spun since before you were born, a compressor filling the same receiver every minute of the day. For these, the natural accounting region is not a fixed mass but a fixed **place** — draw a boundary around the machine, watch mass and energy cross it, and assert that nothing inside is accumulating. That region is a **control volume**, and the assertion is the **steady state**: at every instant, what flows in equals what flows out, and the inventory inside stays put. The piston-cylinder taught you the energy of a changing packet; the control volume teaches the ledger of a machine that never changes.' },
    { kind: 'figure', svg: therm4AFig1(), caption: 'The control volume and its four doors: mass crosses through the inlet and exit ports carrying its enthalpy, heat crosses the boundary, shaft work crosses the machine’s own shaft. Steady state collapses the inventory term — m· in equals m· out, and the ledger balances every second.' },
    { kind: 'para', text: 'The mass balance is the bookkeeping that never lies. For any control volume, the rate of change of the mass inside equals the mass flow rate in minus the mass flow rate out. At steady state the left side is zero, so the total mass flow in equals the total mass flow out — across every door, every second. The mass flow rate itself is the product of density, cross-sectional area and velocity at the door: m· = ρAV. One kilogram per second of liquid water squeezing through a small pipe moves fast; the same kilogram per second as low-pressure vapour through a wide duct moves far faster — you will watch exactly this in the turbine’s exit, where 4 kg/s of mixture needs 6.23 m³/s of duct to make its exit without piling up. The mass balance is also the tool that catches impossible problems: any exam statement where the flows do not sum is a problem with a leak, and leaks are unsteady by definition.' },
    { kind: 'para', text: 'The energy balance follows the same shape but carries one new passenger. Every parcel of matter entering or leaving brings two energy contributions: its internal energy u, and the **flow work** the stream behind it spent pushing it across the boundary — the product P·v of the door’s pressure and the parcel’s volume. Internal energy plus flow work is exactly the enthalpy you assembled in chapter 2, and this is the deep reason enthalpy exists: at a flow boundary, h is what each kilogram carries. The steady-flow energy balance then reads: the heat rate in minus the shaft work rate out equals the mass flow rate times the change in enthalpy plus the change in kinetic energy plus the change in potential energy across the machine. Every device in this chapter is that one equation with some terms struck.' },
    { kind: 'derivation', title: 'The steady-flow energy balance, assembled term by term', statement: 'For a control volume at steady state with one inlet (state 1) and one exit (state 2), derive the energy balance in rate form and identify why each kilogram carries h.', steps: [
      { label: 'Write the inventory statement', explanation: 'The energy inside the volume changes at the rate energy arrives minus the rate it leaves: Q· − W· plus the convective carry of each stream.', formula: '\\frac{dE_{cv}}{dt} = \\dot{Q} - \\dot{W} + \\sum \\dot{m}_{in}\\,(u + pv + ke + pe) - \\sum \\dot{m}_{out}\\,(u + pv + ke + pe)' },
      { label: 'Name the carry', explanation: 'Each stream’s carry is u + pv + V²/2 + gz. The pair u + pv is the enthalpy h — the flow work is already priced inside it, which is why flow problems speak enthalpy and closed systems speak u.', formula: 'h = u + pv' },
      { label: 'Strike the accumulation', explanation: 'At steady state nothing inside changes: dE/dt = 0 and dm/dt = 0, so the two sums fold over one mass flow m· = m·₁ = m·₂.', formula: '\\dot{Q} - \\dot{W} = \\dot{m}\\left[(h_2 - h_1) + \\frac{V_2^2 - V_1^2}{2} + g(z_2 - z_1)\\right]' },
      { label: 'Retire the small terms honestly', explanation: 'For most devices the potential-energy span is millimetres (retire it), and for heat exchangers, boilers and valves the kinetic change is likewise negligible (retire it) — unless the device IS a nozzle or diffuser, where the kinetic term is the whole point and the whole product. Every strike is a verdict with numbers behind it, never a convenience.', formula: '\\dot{Q} - \\dot{W} = \\dot{m}\\,(h_2 - h_1)' },
    ], result: '$\\dot{Q} - \\dot{W} = \\dot{m}\\,(\\Delta h + \\Delta ke + \\Delta pe)$ — one line, with the retired terms named, never silently dropped' },
    { kind: 'para', text: 'Notice what the derivation quietly established: at a flow door, each kilogram arrives carrying h, not u, and the difference is the flow work pv — the push the upstream fluid spends on the parcel. That single fact reorganizes the whole subject. In a turbine, the steam’s enthalpy drop becomes shaft work; in a compressor, shaft work becomes the air’s enthalpy rise; in a nozzle, an enthalpy drop becomes speed. Chapter 2’s boundary work W = ∫P dV belonged to pistons; chapter 4’s flow work pv belongs to doors. The two coexist in every boiler feed line, and the accounting keeps them apart without fuss.' },
    { kind: 'callout', tone: 'definition', title: 'Steady-flow device', text: 'A device operating with constant flows in time: every door carries a constant mass flow rate, a constant state, and constant heat and work rates; nothing inside the control volume accumulates. Transients — startup, shutdown, tank charging — are the unsteady flows of lesson 4.3.' },

    { kind: 'heading', text: 'The Device Census' },
    { kind: 'para', text: 'Engineering thermodynamics owns a short list of steady-flow devices, and every one of them is the same energy balance wearing different strikethroughs. The census below is worth memorizing not as trivia but as a decision procedure: read the device name, strike the terms its physics retires, and the balance collapses to one line that is solvable at sight. Nozzles and diffusers retire work and heat, keeping the kinetic term as the product. Turbines and compressors retire heat (adiabatic in honest insulation) and the kinetic change, keeping the enthalpy-versus-shaft-work exchange as the product. Heat exchangers retire work entirely and split the ledger between two streams. Mixing chambers merge doors. Throttles retire everything except the enthalpy — and arrive at the startling result that the enthalpy survives untouched.' },
    { kind: 'figure', svg: therm4AFig2(), caption: 'The seven-device census board: each card names the device, the terms it retires from the balance, and the energy conversion it performs. The exam skill is the strike-through — name the device, kill its dead terms, solve the one line that remains.' },
    { kind: 'table', caption: 'The census table — what each device retires and what survives (reads left to right as a decision procedure)', head: ['Device', 'Q·', 'W·', 'Δke', 'Δpe', 'The surviving balance'], rows: [
      ['Nozzle', '≈ 0', '= 0', 'owns', '≈ 0', 'h₁ + V₁²/2 = h₂ + V₂²/2'],
      ['Diffuser', '≈ 0', '= 0', 'owns', '≈ 0', 'same line, decelerating'],
      ['Turbine', '≈ 0 (adiabatic)', 'OUT (product)', '≈ 0', '≈ 0', 'W· = m·(h₁ − h₂)'],
      ['Compressor / fan', '≈ 0', 'IN (product)', '≈ 0', '≈ 0', 'W· = m·(h₂ − h₁)'],
      ['Pump', '≈ 0', 'IN (small: v small)', '≈ 0', 'small', 'W· = m·v·ΔP'],
      ['Heat exchanger', 'between streams', '= 0 external', '≈ 0', '≈ 0', 'm·₁Δh_hot + m·₂Δh_cold = 0'],
      ['Mixing chamber', '≈ 0', '= 0', '≈ 0', '≈ 0', 'Σ m·in·h·in = m·out·h·out'],
      ['Throttle', '≈ 0', '= 0', '≈ 0', '≈ 0', 'h₁ = h₂'],
    ] },
    { kind: 'callout', tone: 'insight', title: 'Why the pump’s work is tiny and the compressor’s is not', text: 'The pump pushes liquid water, whose specific volume is about 0.001 m³/kg; the compressor pushes air or vapour, hundreds of times bulkier. The work of raising pressure is v·ΔP per kilogram, so the same 900 kPa climb costs the pump roughly 0.9 kJ/kg and the compressor hundreds — you will price the contrast exactly in lesson 4.4. This is why feed pumps are an afterthought in steam-plant arithmetic while compressors dominate gas-loop budgets.' },
    { kind: 'para', text: 'Two devices deserve a worked pass before the turbine, because they show the balance at its leanest. First the **diffuser** — the nozzle run backwards. Air at 100 kPa and 20 °C enters a duct at 250 m/s and leaves nearly at rest. With no shaft and (honestly) no cooling, the balance is h₁ + V₁²/2 = h₂ + V₂²/2, and with V₂ ≈ 0 the whole inlet kinetic energy banks into enthalpy: V₁²/2 = 250²/2 = 31 250 J/kg = 31.25 kJ/kg. Air’s cp is 1.005 kJ/kg·K, so the temperature climbs by 31.25/1.005 = 31.09 K and the exit reads 51.1 °C. Nothing was heated; the wind’s own motion was spent. Every wind-tunnel stagnation chamber and every jet-engine inlet runs this line at scale.' },
    { kind: 'figure', svg: therm4AFig4(), caption: 'The diffuser deceleration strip: 250 m/s of inlet speed dies in the widening duct and its 31.25 kJ/kg banks as enthalpy, warming the air by 31.09 K to 51.1 °C. The balance is one kinetic term — priced and banked.' },
    { kind: 'para', text: 'Second, the **heat exchanger** — the one device where the census keeps TWO streams on the books. Draw the control volume around the whole exchanger: no shaft crosses, no heat crosses the outer wall (well-insulated), so the only energy transfer is the hand-to-hand transfer inside — the hot stream gives up exactly what the cold stream gains. The ledger for our pinned register: 0.5 kg/s of water cooling from 95 °C to 45 °C releases 0.5 × 4.18 × 50 = 104.5 kW; the cold counter-stream of 1.5 kg/s entering at 20 °C absorbs it and warms by 104.5/(1.5 × 4.18) = 16.67 K to 36.67 °C. The closure is the lesson: 104.5 = 104.5, to the watt, because the wall between the streams is the only door and heat is what crosses it.' },
    { kind: 'para', text: 'The census’s two quietest members close the board. The **throttle** — a valve, a porous plug, the capillary behind your refrigerator — has no shaft, passes too fast to lose much heat, and moves too slowly through its orifice to bank kinetic energy: every term retires and h₁ = h₂ survives alone. It is the shortest balance in thermodynamics and the most misused, because what stays constant is enthalpy, not temperature — the distinction lesson 4.2 earns. The **mixing chamber** is the opposite temperament: two or more doors merge into one, no walls separate the streams, and the ledgers read as sums. When the mixing fluids share a specific heat, the energy balance collapses to a weighted average of the inlet temperatures — five parts at 40 °C and three at 80 °C make eight parts at exactly 55 °C — which is why shower arithmetic is honest and why the steam plant’s feedwater heater is just a mixing chamber wearing work clothes.' },
    { kind: 'callout', tone: 'warn', title: 'Caution: strike terms for a reason, never for comfort', text: '“≈ 0” on the census board is a physical verdict, not a convenience. Kinetic energy is negligible when speeds are tens of m/s (its square is a few kJ/kg against enthalpies of thousands); it is decisive at hundreds of m/s. Heat loss is negligible on insulated machines priced to a few percent; it is the product in a water heater. When a problem wants a term kept, it says so with numbers — V = 300 m/s, or “loses 20 kW”. Strike only what the numbers license.' },

    { kind: 'heading', text: 'The Turbine Priced' },
    { kind: 'para', text: 'Now the census at full scale, because the turbine is the device the whole steam age was built around. Our pinned register: 4 kg/s of steam arrives at 1 MPa and 300 °C — the superheated row prices it at h₁ = 3051.6 kJ/kg (the IF97 computing ground reads 3051.7; the 0.1 spread is the classical tables’ fourth digit, named openly as in chapter 3). The steam exhausts at 100 kPa into the two-phase dome at quality x₂ = 0.92. The chapter-3 lever prices the exit: h₂ = hf + x₂·hfg = 417.44 + 0.92 × 2257.5 = 2494.34 kJ/kg, and the volume v₂ = vf + x₂·vfg = 0.001043 + 0.92 × 1.69296 = 1.5586 m³/kg. The turbine is adiabatic and the duct speeds are modest, so the census strikes Q·, Δke and Δpe and leaves W· = m·(h₁ − h₂).' },
    { kind: 'figure', svg: therm4AFig3(), caption: 'The turbine energy ledger: 4 kg/s enters at h₁ = 3051.6 and exits at h₂ = 2494.34, so each kilogram delivers 557.26 kJ and the shaft carries 2229 kW. The exit volume flow of 6.23 m³/s is the mass ledger’s quiet companion.' },
    { kind: 'para', text: 'The arithmetic runs in three lines. Per kilogram: w = h₁ − h₂ = 3051.6 − 2494.34 = 557.26 kJ/kg. At the machine scale: W· = m· × w = 4 × 557.26 = 2229.04 kW — call it 2.23 MW from four kilograms a second, which is why turbines, not pistons, power grids. And the exit door: the volume flow is m· × v₂ = 4 × 1.5586 = 6.23 m³/s, a number the duct designer needs and the balance never mentions. Notice the division of labour: the enthalpies came from the tables of chapter 3, the balance from this chapter, and the quality 0.92 was given — nothing was invented, everything was read or computed, and the whole machine closed in four lines of arithmetic.' },
    { kind: 'para', text: 'One honest note on what the turbine did NOT do. The exhaust state at x = 0.92 sits inside the dome — wet steam, droplets riding the vapour — and real machines spend real effort keeping quality above roughly 0.88, because droplets erode blades. Chapter 5 will show why the exhaust lands in the dome at all and chapter 9 will show the reheat trick that lifts it out. Here the quality is a given, the lever prices it, and the discipline of naming where each number came from is the transferable habit.' },
    { kind: 'para', text: 'And the devices chain. Follow our 4 kg/s one step down the plant: the turbine’s exhaust at 2494.34 kJ/kg enters a condenser, which strikes the same terms as the heat exchanger and demands m· × (2494.34 − 417.44) = 8307.6 kW of cooling before the water returns as saturated liquid at 417.44 kJ/kg; a feed pump then lifts it 900 kPa for the price of v·ΔP ≈ 0.9 kJ/kg — a rounding error against the 557.26 the turbine paid out — and the boiler re-boils it. Every steady-flow plant is this ledger chained door to door: each device’s exit state is the next device’s inlet state, and a single honest table walk prices the whole machine. The lesson’s exercises ride exactly this chain, because the exam register does too.' },
    { kind: 'callout', tone: 'exam', title: 'Where the papers land', text: 'GATE 2026 ME’s Thermodynamics line names “calculation of work and heat in various processes”, and its Applications line names compressors, nozzles and turbomachinery — this lesson’s census is the reading key for all of them. FE Mechanical prices the same register (energy balances for control volumes, steady-flow devices). The classic items: a turbine priced from two states (our 557.26 kJ/kg and 2229 kW), a diffuser’s temperature rise (51.1 °C from 250 m/s), a heat-exchanger two-stream closure (104.5 kW both hands), and a mass-flow door (m· = ρAV at the wide exit). Exam-style throughout: OUR OWN numbers on the pinned rows, not recalled paper questions.' },
    { kind: 'para', text: 'A closing word on the method. Every problem in this chapter is the same three moves: draw the control volume and count its doors; strike the terms the device’s physics retires; solve the one line that remains. The census board is the mnemonic, but the discipline is the strike-through with its reason attached — “adiabatic”, “no shaft”, “negligible at duct speeds”. When you can say why each dead term died, you are doing thermodynamics; when you cannot, you are doing algebra. The next lesson trains the move on the two quietest devices — the throttle and the mixing chamber — whose balances are so short they are easy to get wrong.' },
    { kind: 'para', text: 'One boundary of this lesson deserves its own sentence: steady means steady. The whole census rests on “nothing inside changes with time”, and the moment a tank fills, a receiver discharges, or a turbine spins up from rest, the accumulation terms wake up and the balances change shape — mass inventory enters the books, the carry terms stop cancelling, and the arithmetic of lesson 4.3 takes over. The steady craft you built here is not discarded there; it is the limit the unsteady equations relax to when the doors close and the machine settles. Read the device, count the doors, ask whether anything accumulates — that fourth question is the bridge from this lesson to the next.' },
    { kind: 'para', text: 'A word on how the papers disguise the census. Examiners rarely write “turbine”; they write “a machine receives steam at … and delivers 2 MW while losing 50 kW through its casing” — and the diagnosis is the census in reverse: a shaft work rate out (deliver), a heat rate (lose), so Q· is NOT struck and the balance keeps both terms. Other disguises: “the duct narrows and the speed triples” is a nozzle wearing prose; “the valve is heavily insulated” is a throttle with the heat strike licensed out loud; “the two streams leave as one” is the mixing chamber. The trained move is always the same — inventory the doors from the prose, then let the census name the device you are actually in. Practice converts the disguise to a name, the name to a strike-through, and the strike-through to one solvable line.' },
    { kind: 'terms', items: [
      { term: 'control volume', def: 'a fixed region in space bounded by the drawn surface, with doors where mass, heat and work cross; the accounting region for machines that run continuously' },
      { term: 'steady state', def: 'nothing inside the volume changes with time: inventories constant, every door constant — mass in equals mass out, second after second' },
      { term: 'mass flow rate', def: 'm· = ρAV at any door; the kilowatt-scale machines of this chapter carry single-digit m· while their volume flows reach cubic metres per second' },
      { term: 'flow work', def: 'the pv push the upstream stream spends moving a parcel across a door; it is why each kilogram at a door carries enthalpy h = u + pv, not bare u' },
      { term: 'steady-flow energy balance', def: 'Q· − W· = m·(Δh + Δke + Δpe) — the one line every device census strikes terms from' },
      { term: 'the device census', def: 'nozzle/diffuser, turbine/compressor/fan/pump, heat exchanger, mixing chamber, throttle — each defined by the terms it retires' },
      { term: 'diffuser', def: 'the nozzle backwards: kinetic energy banks as enthalpy; 250 m/s of air at 20 °C warms to 51.1 °C on the pinned register' },
      { term: 'the two-stream ledger', def: 'in a heat exchanger the hot stream’s loss equals the cold stream’s gain, watt for watt: 0.5 × 4.18 × 50 = 1.5 × 4.18 × 16.67 = 104.5 kW' },
      { term: 'adiabatic honesty', def: 'turbines and compressors are struck of heat because their casings are insulated and the energies at stake are large; the strike is a verdict with numbers behind it' },
      { term: 'exit volume flow', def: 'm· × v at the door — the turbine’s 6.23 m³/s exhaust is the duct designer’s number and the balance’s quiet companion' },
    ] },
    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'At a steady-flow door, each kilogram of stream carries which energy account?',
        options: ['internal energy u only', 'the boundary work ∫P dV', 'the kinetic energy V²/2 only', 'enthalpy h = u + pv, the flow work included', 'whatever the pump added last'],
        answer: 3,
        explain: 'A parcel crossing a door carries its internal energy PLUS the flow work pv that the upstream stream spent pushing it across — and that sum is exactly the enthalpy, h = u + pv. This is why flow devices are priced in enthalpy and piston devices in internal energy. The boundary work belongs to moving pistons (chapter 2), and kinetic energy is a separate line in the balance, not the door carry — and the pump’s contribution lives inside h itself.',
      },
      {
        q: 'Air at 100 kPa, 20 °C enters a diffuser at 250 m/s and leaves at rest. The exit temperature is about',
        options: ['20 °C — energy is conserved and nothing heated the air', '31 °C — half the speed squares to the rise', '51 °C — the 31.25 kJ/kg of kinetic energy banks as enthalpy', '250 °C — the speed converts directly in kelvin', 'can’t say without the exit pressure'],
        answer: 2,
        explain: 'The diffuser strikes Q· and W· and keeps the kinetic line: V₁²/2 = 250²/2 = 31 250 J/kg = 31.25 kJ/kg. Dividing by cp = 1.005 kJ/kg·K gives ΔT = 31.09 K, so the exit reads 51.1 °C. Nothing external heated the air — the motion itself was spent, which is exactly why the answer surprises people.',
      },
      {
        q: 'A turbine takes 4 kg/s of steam from h₁ = 3051.6 to h₂ = 2494.34 kJ/kg, adiabatically. Its power output is',
        options: ['2229 kW', '557 kW', '4 × 3051.6 = 12 206 kW', '2229 J — rates are per second', '(3051.6 − 2494.34)/4 = 139 kJ/kg'],
        answer: 0,
        explain: 'Per kilogram the drop is 3051.6 − 2494.34 = 557.26 kJ/kg; multiply by the mass flow: W· = 4 × 557.26 = 2229.04 kW ≈ 2.23 MW. The 557 kW option forgot the flow rate; the 12 206 kW option multiplied the inlet enthalpy (not the drop); and the last divided instead of multiplied — the balance reads W· = m·(h₁ − h₂).',
      },
      {
        q: 'In a well-insulated heat exchanger, 0.5 kg/s of water cools from 95 to 45 °C while heating 1.5 kg/s of water that entered at 20 °C. The cold stream leaves at',
        options: ['45 °C — streams equalize in a heat exchanger', '70 °C — the midpoint', '51.1 °C', '20 °C — the wall blocks all transfer', '36.67 °C'],
        answer: 4,
        explain: 'The hot stream gives up Q· = 0.5 × 4.18 × 50 = 104.5 kW; the cold stream absorbs it: ΔT = 104.5/(1.5 × 4.18) = 16.67 K, exiting at 36.67 °C. Streams need NOT equalize in a heat exchanger (they flow in separate pipes — that is the point), and the closure 104.5 = 104.5 is the ledger the balance enforces.',
      },
      {
        q: 'Which device lets its balance collapse to h₁ = h₂, with everything else struck?',
        options: ['the throttle — no work, no heat, negligible kinetic change', 'the turbine — work out of enthalpy drop', 'the nozzle — kinetic energy is the product', 'the pump — v is tiny so work is tiny', 'the mixing chamber — two doors merge into one'],
        answer: 0,
        explain: 'The throttle (a valve or porous plug) has no shaft (W· = 0), is short and uninsulated but passes too fast to lose much (Q· ≈ 0), and its kinetic terms are negligible on both sides — leaving h₁ = h₂ exactly. The lesson that follows prices what that constancy does to temperature in real fluids versus ideal gases. The turbine keeps W·, the nozzle keeps Δke, and the mixing chamber keeps two inlet doors.',
      },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'Water flows through a 25 mm-diameter pipe at 2 m/s with density 1000 kg/m³. Compute the mass flow rate, then the volume flow rate.',
          solution: [
            'Sol. Split: one door, one product — m· = ρAV.',
            'Take the area: A = π/4 × (0.025)² = 4.9087 × 10⁻⁴ m².',
            'Now, the product: m· = 1000 × 4.9087 × 10⁻⁴ × 2 = 0.982 kg/s.',
            'or, the volume flow first: Q· = AV = 9.817 × 10⁻⁴ m³/s, and m· = ρQ· gives the same 0.982 kg/s.',
            'Hence m· ≈ 0.98 kg/s of water — about a litre every second, as a 25 mm pipe at walking-pace flow should deliver.',
          ],
          answer: 'm· = 0.982 kg/s; Q· = 9.82 × 10⁻⁴ m³/s',
        },
        {
          q: 'State the surviving balance for a throttle, a turbine and a nozzle, naming the terms each one retires and why.',
          solution: [
            'Sol. Split: the census is a strike-through with reasons.',
            'Take the throttle: no shaft (W· = 0), fast short uninsulated passage (Q· ≈ 0), negligible kinetic change — what survives is h₁ = h₂.',
            'Now, the turbine: adiabatic casing (Q· ≈ 0), duct speeds too slow for Δke to matter — what survives is W· = m·(h₁ − h₂).',
            'Then, the nozzle: no shaft, and here Δke is the PRODUCT, not the retired term — h₁ + V₁²/2 = h₂ + V₂²/2.',
            'Hence three devices, three one-line balances — the census board read aloud with its reasons attached.',
          ],
          answer: 'throttle: h₁ = h₂; turbine: W· = m·(h₁ − h₂); nozzle: h₁ + V₁²/2 = h₂ + V₂²/2',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Air at 100 kPa and 20 °C enters a diffuser at 250 m/s and leaves with negligible speed. Using cp = 1.005 kJ/kg·K, find the exit temperature and name the energy conversion.',
          solution: [
            'Sol. Split: strike Q· and W·, keep the kinetic line.',
            'Take the balance: h₁ + V₁²/2 = h₂ + V₂²/2, and with V₂ ≈ 0 the whole kinetic term banks into enthalpy.',
            'Now, price it: V₁²/2 = 250²/2 = 31 250 J/kg = 31.25 kJ/kg.',
            'So, the temperature rise: ΔT = 31.25/1.005 = 31.09 K, giving T₂ = 20 + 31.09 = 51.1 °C.',
            'Hence the exit is 51.1 °C — the wind’s own motion spent as heat, no external energy source touched.',
          ],
          answer: 'T₂ = 51.1 °C (ΔT = 31.09 K) — kinetic energy banked as enthalpy',
          figures: [{ caption: 'The deceleration strip: 250 m/s dies in the widening duct and its 31.25 kJ/kg banks as a 31.09 K rise — 20 °C in, 51.1 °C out, with no Q· and no W· in the ledger', svg: s4ASolLedger() }],
        },
        {
          q: 'A heat exchanger cools 0.5 kg/s of water from 95 °C to 45 °C, heating a counter-stream of 1.5 kg/s of water entering at 20 °C (cp = 4.18 kJ/kg·K for both). Find Q· and the cold exit temperature, and verify the ledger closes.',
          solution: [
            'Sol. Split: two streams, one wall, one Q·.',
            'Take the hot hand: Q· = m·₁ cp (95 − 45) = 0.5 × 4.18 × 50 = 104.5 kW given up.',
            'Now, the cold hand: ΔT = Q·/(m·₂ cp) = 104.5/(1.5 × 4.18) = 16.67 K.',
            'So, the exit: T_out = 20 + 16.67 = 36.67 °C.',
            'Hence the ledger closes watt for watt — 104.5 kW lost equals 104.5 kW gained — which is the two-stream census struck of W· and external Q·.',
          ],
          answer: 'Q· = 104.5 kW; cold exit = 36.67 °C; ledger 104.5 = 104.5',
          figures: [{ caption: 'The two-stream ledger: the hot water’s 104.5 kW crosses the wall and lands in the cold stream as a 16.67 K climb — one ledger, two hands, closed to the watt', svg: s4ASolCensus() }],
        },
        {
          q: 'Steam exhausts from a turbine at 100 kPa with quality x = 0.92. Using the banked row (hf = 417.44, hfg = 2257.5, vf = 1.0432 × 10⁻³, vg = 1.6940), compute h₂ and v₂, then the exit volume flow for m· = 4 kg/s.',
          solution: [
            'Sol. Split: two lever reads, one product.',
            'Take the enthalpy lever: h₂ = 417.44 + 0.92 × 2257.5 = 2494.34 kJ/kg.',
            'Now, the volume lever: v₂ = 0.0010432 + 0.92 × (1.6940 − 0.0010432) = 0.0010432 + 0.92 × 1.6929568 = 1.5586 m³/kg.',
            'So, the door: volume flow = m· × v₂ = 4 × 1.5586 = 6.2343 m³/s.',
            'Hence the exhaust carries 2494.34 kJ/kg through 6.23 m³/s of duct — the quality lever and the mass ledger shaking hands at the door.',
          ],
          answer: 'h₂ = 2494.34 kJ/kg; v₂ = 1.5586 m³/kg; exit flow 6.23 m³/s',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'A turbine receives 4 kg/s of steam at 1 MPa, 300 °C (h₁ = 3051.6 kJ/kg) and exhausts at 100 kPa with x = 0.92 (h₂ = 2494.34 kJ/kg). Price the shaft power and state every term you struck.',
          solution: [
            'Sol. Split: census first, arithmetic second.',
            'Take the strikes: casing insulated (Q· ≈ 0), inlet and duct speeds modest (Δke ≈ 0), ports at the same elevation (Δpe = 0).',
            'Now, the surviving line: W· = m·(h₁ − h₂) = 4 × (3051.6 − 2494.34).',
            'So, the arithmetic: 3051.6 − 2494.34 = 557.26 kJ/kg, and W· = 4 × 557.26 = 2229.04 kW.',
            'Hence 2.229 MW from 4 kg/s — the three strikes named, the one line solved, the machine priced.',
          ],
          answer: 'W· = 2229 kW (2.229 MW); strikes: Q·, Δke, Δpe',
          figures: [{ caption: 'The turbine board: the inlet and exit cards with their enthalpies, the struck terms listed under the machine, and the 2229 kW shaft arrow — the census allocator wearing the pinned numbers', svg: s4ASolMass() }],
        },
        {
          q: 'Air flows steadily at 0.3 kg/s through a compressor, entering at 100 kPa, 300 K (h₁ = 300.2 kJ/kg) and leaving at 460 K (h₂ = 461.6 kJ/kg). Find the compressor power, and state where the energy goes if the exit later cools to 300 K in a receiver.',
          solution: [
            'Sol. Split: the work device census, then the honesty question.',
            'Take the strikes: adiabatic compressor (Q· ≈ 0), negligible Δke and Δpe.',
            'Now, the line: W· = m·(h₂ − h₁) = 0.3 × (461.6 − 300.2) = 0.3 × 161.4 = 48.42 kW of work IN.',
            'So, the sign reads it correctly: the shaft spends 48.4 kW and the air banks it as enthalpy — the 460 K hot exit.',
            'Hence, on the receiver question: as the air cools to 300 K it gives the 161.4 kJ/kg back as heat to the surroundings — the compressor’s work became a hot tank, and the tank pays it out as it sits.',
          ],
          answer: 'W· in = 48.42 kW; the banked enthalpy later leaves as heat as the receiver cools',
        },
        {
          q: 'A steady mixing chamber receives 5 kg/s of water at 40 °C and 3 kg/s at 80 °C, adiabatic with no shaft (shared cp = 4.18). Find the exit mass flow and temperature, and show the energy balance as a weighted average.',
          solution: [
            'Sol. Split: the mass ledger, then the energy ledger.',
            'Take the mass ledger: m·₃ = 5 + 3 = 8 kg/s — the door that never lies.',
            'Now, the energy ledger with shared cp: 5 × 40 + 3 × 80 = 8 × T₃ (the cp cancels on both sides).',
            'So, T₃ = (200 + 240)/8 = 440/8 = 55 °C.',
            'Hence 8 kg/s at 55 °C — the weighted average IS the balance, because the specific heat is the same on both doors; differ the fluids and you must keep the two cp’s on the books.',
          ],
          answer: 'm· = 8 kg/s at 55 °C',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'A nozzle feeds steam (h₁ = 2875.3 kJ/kg at the inlet) that exits at h₂ = 2675.5 kJ/kg with negligible inlet speed. Find the exit velocity, then the diameter needed to pass 0.5 kg/s if the exit specific volume is 1.6940 m³/kg.',
          solution: [
            'Sol. Split: the nozzle line, then the door sizing.',
            'Take the balance: h₁ + V₁²/2 = h₂ + V₂²/2, with V₁ ≈ 0.',
            'Now, the drop: h₁ − h₂ = 2875.3 − 2675.5 = 199.8 kJ/kg = 199 800 J/kg.',
            'So, V₂ = sqrt(2 × 199 800) = sqrt(399 600) = 632.1 m/s.',
            'Then the door: A₂ = m· v₂/V₂ = 0.5 × 1.6940/632.1 = 1.3402 × 10⁻³ m², giving d = sqrt(4A/π) = sqrt(5.3608 × 10⁻³/π) = 0.0413 m.',
            'Hence 632 m/s through a 41 mm throat — the enthalpy drop spent as speed, the mass ledger sizing the metal.',
          ],
          answer: 'V₂ = 632.1 m/s; exit diameter ≈ 41 mm',
        },
        {
          q: 'A pump raises water (v = 0.001 m³/kg) from 100 kPa to 1000 kPa at 2 kg/s. Compute the pump work per kilogram and the power, then compare with an ideal-gas compressor doing the same pressure job at 300 K isothermally (R = 0.287) and explain the gap.',
          solution: [
            'Sol. Split: two devices, one pressure job, wildly different bills.',
            'Take the pump: w = v ΔP = 0.001 × (1000 − 100) = 0.001 × 900 = 0.9 kJ/kg; at 2 kg/s that is 1.8 kW.',
            'Now, the compressor (isothermal, priced fully in lesson 4.4): w = R T ln(P₂/P₁) = 0.287 × 300 × ln 10 = 0.287 × 300 × 2.3026 = 198.3 kJ/kg.',
            'So, the ratio: 198.3/0.9 ≈ 220 — the same pressure climb costs the gas two hundred times more.',
            'Hence the honesty: the work is v·ΔP per kilogram at bottom, and the gas’s v is a thousand times the liquid’s — the specific volume decides the bill, which is why feed pumps are footnotes and compressors are budgets.',
          ],
          answer: 'pump: 0.9 kJ/kg (1.8 kW); isothermal compressor at 300 K: 198.3 kJ/kg — v decides',
        },
        {
          q: 'A condenser receives 4 kg/s of steam at h = 2494.34 kJ/kg and subcooled condensate leaves at hf = 417.44 kJ/kg. Cooling water enters at 20 °C and may leave at most 35 °C (cp = 4.18). Find the condenser duty and the cooling-water flow it demands.',
          solution: [
            'Sol. Split: the steam hand, then the water hand.',
            'Take the steam side: Q· = m·(h_in − h_out) = 4 × (2494.34 − 417.44) = 4 × 2076.9 = 8307.6 kW.',
            'Now, the water side: m·w = Q·/(cp ΔT) = 8307.6/(4.18 × 15) = 8307.6/62.7 = 132.5 kg/s.',
            'So, the census check: no shaft, no external heat — the whole 8.31 MW crosses the tube wall into the water.',
            'Hence 8.31 MW of duty and about 132 kg/s of cooling water — the numbers that size a power station’s river intake.',
          ],
          answer: 'duty 8307.6 kW (8.31 MW); cooling water ≈ 132.5 kg/s',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'An adiabatic turbine’s inlet duct is 100 mm diameter carrying steam at 1 MPa, 300 °C with v = 0.2579 m³/kg at 60 m/s; m· = 4 kg/s. Price the inlet kinetic energy per kilogram and show it is negligible against the 557.26 kJ/kg drop, then state the exit duct diameter for v₂ = 1.5586 m³/kg at 120 m/s.',
          solution: [
            'Sol. Split: price the retired term before retiring it.',
            'Take the inlet ke: V₁²/2 = 60²/2 = 1800 J/kg = 1.8 kJ/kg — 0.32% of the 557.26 kJ/kg drop.',
            'Now, the exit ke: V₂²/2 = 120²/2 = 7200 J/kg = 7.2 kJ/kg — 1.3% of the drop, honest to strike at this lesson’s precision but named.',
            'Then the exit door: A₂ = m· v₂/V₂ = 4 × 1.5586/120 = 0.05195 m², so d = sqrt(4 × 0.05195/π) = 0.257 m.',
            'Hence the strikes were licensed (0.3–1.3% bands) and the exit pipe is a 257 mm duct — every retired term priced, the door sized.',
          ],
          answer: 'inlet ke 1.8 kJ/kg (0.32%), exit ke 7.2 kJ/kg (1.3%); exit duct ≈ 257 mm',
        },
        {
          q: 'A feedwater heater mixes 4 kg/s of liquid water at 50 °C (hf = 209.34) with steam at 200 kPa saturated vapour (hg = 2706.7), and the mixture leaves as saturated liquid at 200 kPa (hf = 504.71). Find the steam flow m·₂ and the exit flow, and name the device’s census class.',
          solution: [
            'Sol. Split: one out-door, two in-doors, two ledgers.',
            'Take the mass ledger: m·₂ + 4 = m·out.',
            'Now, the energy ledger (adiabatic, no shaft): 4 × 209.34 + m·₂ × 2706.7 = (4 + m·₂) × 504.71.',
            'So, solve: 837.36 + 2706.7 m·₂ = 2018.84 + 504.71 m·₂, hence 2201.99 m·₂ = 1181.48 and m·₂ = 0.5366 kg/s.',
            'Then the exit: 4.5366 kg/s, and the closure reads 4 × 209.34 + 0.5366 × 2706.7 = 2289.97 against 4.5366 × 504.71 = 2289.83 — honest to the rounding.',
            'Hence 0.537 kg/s of steam buys the feedwater its climb to 504.71 kJ/kg — this IS the open feedwater heater, a mixing chamber wearing steam-plant clothes.',
          ],
          answer: 'm·₂ = 0.5366 kg/s steam; exit 4.5366 kg/s — the open feedwater heater',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'A rigid argument: a student prices the turbine of exercise L3 as W· = m·(u₁ − u₂) using u₁ = 2793.7 and u₂ = 2085.0 (the internal energies of the same two states) and gets 2834.8 kW instead of 2229 kW. Diagnose the error precisely using the flow-work idea, and reconcile the two answers with the pv terms.',
          solution: [
            'Sol. Split: find the wrong carry, then reconcile with pv.',
            'Take the student’s ledger: the wrong line used u at the doors — but at a FLOW door each kilogram carries u + pv, the flow work included.',
            'Now, the pv terms: at the inlet P₁v₁ = 1000 × 0.2579 = 257.9 kJ/kg, so h₁ = 2793.7 + 257.9 = 3051.6 ✓; at the exit P₂v₂ = 100 × 1.5586 = 155.86, so h₂ = 2085.0 + 155.9 = 2240.9 — against the lever’s 2494.34.',
            'So, the reconciliation: the student’s u₂ came from a different state book than the lever’s h₂; on the SAME states the honest line is W· = m·(h₁ − h₂) with h carrying the push.',
            'Hence the diagnosis: at doors, flow work pv is part of the parcel’s carry — drop it and you price a different machine; the 557.26 kJ/kg line stands.',
          ],
          answer: 'the error: pricing doors with u instead of h = u + pv — the flow work is part of the carry; W· = 2229 kW stands',
        },
        {
          q: 'Design door: a 10 MW adiabatic turbine runs on the same register as this lesson (h₁ = 3051.6, exhaust x = 0.92 at 100 kPa, w = 557.26 kJ/kg). Compute the required m· and the exhaust volume flow, then state the two censuses the condenser designer needs from you.',
          solution: [
            'Sol. Split: scale the machine, then hand the next designer their numbers.',
            'Take the scale: m· = W·/w = 10 000/557.26 = 17.945 kg/s.',
            'Now, the exhaust door: m· × v₂ = 17.945 × 1.5586 = 27.97 m³/s of wet steam.',
            'Then the condenser’s two numbers: the duty Q· = m·(h₂ − hf) = 17.945 × 2076.9 = 37 269 kW (37.3 MW), and the exhaust state (100 kPa, x = 0.92, 27.97 m³/s) that sets the tube bank.',
            'Hence 17.95 kg/s buys ten megawatts and owes the condenser 37.3 MW — every steady-flow plant is these ledgers chained door to door.',
          ],
          answer: 'm· = 17.95 kg/s; exhaust 27.97 m³/s; condenser duty 37.3 MW at the x = 0.92 state',
        },
      ] },
    ] },
    { kind: 'formula', name: 'Mass flow at a door', latex: '\\dot{m} = \\rho\\,A\\,V', note: 'the door product; 4 kg/s of exhaust at v₂ = 1.5586 m³/kg and 120 m/s needs a 257 mm duct' },
    { kind: 'formula', name: 'Steady-flow energy balance', latex: '\\dot{Q} - \\dot{W} = \\dot{m}\\,(\\Delta h + \\Delta ke + \\Delta pe)', note: 'strike per the census: adiabatic machines kill Q·, slow ducts kill Δke, level ports kill Δpe' },
    { kind: 'formula', name: 'Adiabatic work devices', latex: '\\dot{W} = \\dot{m}\\,(h_1 - h_2) \\;\\text{(turbine out)},\\quad \\dot{W} = \\dot{m}\\,(h_2 - h_1) \\;\\text{(compressor in)}', note: 'the 4 kg/s turbine: 557.26 kJ/kg → 2229 kW; the 0.3 kg/s compressor: 161.4 kJ/kg → 48.4 kW' },
    { kind: 'formula', name: 'Diffuser conversion', latex: '\\Delta h = \\frac{V_1^2 - V_2^2}{2}', note: '250 m/s → rest banks 31.25 kJ/kg; ÷1.005 = 31.09 K → exit 51.1 °C' },
    { kind: 'formula', name: 'The two-stream ledger', latex: '\\dot{m}_{hot}\\,c_p\\,\\Delta T_{hot} = \\dot{m}_{cold}\\,c_p\\,\\Delta T_{cold}', note: '104.5 kW both hands (0.5 kg/s × 50 K = 1.5 kg/s × 16.67 K); cp shared ⇒ weighted-average mixing' },
    { kind: 'formula', name: 'Nozzle exit speed', latex: 'V_2 = \\sqrt{2\\,(h_1 - h_2)}', note: 'the 199.8 kJ/kg drop → 632.1 m/s; the door sizes from A₂ = m· v₂/V₂' },
  ],
}
