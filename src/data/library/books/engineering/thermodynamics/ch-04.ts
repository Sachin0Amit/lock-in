import type { Chapter, Lesson } from '../../../types'

/**
 * Thermodynamics — chapter 4 "Control Volumes"
 * (OPENED + CLOSED COMPLETE by the EXAM-GAP LANE RUN 25 fire, 2026-12-16,
 * the ALL-SUBJECTS rotation slot 7's fourth visit — ch.1 closed COMPLETE 3/3
 * in run 7, ch.2 closed COMPLETE 2/2 in RUN 16, ch.3 closed COMPLETE 2/2 in
 * RUN 21; the eng-lane collision check NEGATIVE at STATE time: the sibling
 * holds engineering-mechanics, thermodynamics untouched by any other lane).
 *
 * The four seats: 4.1 'The Steady-Flow Device Census' (therm4A — 39/39, the
 * CV map, the seven-device census, the turbine Wdot 2229 kW at w 557.26, the
 * 51.1 degC diffuser, the 104.5 two-stream ledger, key [3,2,0,4,0]);
 * 4.2 'Throttles and Mixing Chambers' (therm4B — 35/35, the R-134a 800->200
 * kPa flash x 0.2769 at -10.08 degC, the water flash-or-not verdict, the JT
 * effect, the 55 degC mixing, the FWH steam demand 0.5366 kg/s, key
 * [4,0,3,1,0]); 4.3 'Unsteady Flows: Filling and Emptying' (therm4C — 33/33,
 * u2 = h_line, T2 = gamma T_line = 420 K, the steam fill 456.6 degC, the
 * charging solve 8.6293 kg at 403.8 K, the blowdown law to 246.1 K, key
 * [2,4,1,3,1]); 4.4 'Compressors and Intercooling' (therm4D — 36/36, the
 * three-path band 179.04/244.65/305.81, the sqrt optimum 282.84 kPa, the
 * two-stage 208.58 with the 104.29 duty, the pump contrast 0.9, key
 * [3,1,4,2,4]).
 *
 * THE PIN REGISTER: docs/research/thermodynamics-ch04-wip/pin_check_thermo4.py
 * (92/92 GREEN, run BEFORE any prose) + the seats' own engines (therm4A 39,
 * therm4B 35, therm4C 33, therm4D 36). The ground: IAPWS-IF97 via the
 * official `iapws` implementation (run-21 computing ground) + CoolProp's
 * REFPROP-grade R-134a rows (new this run), CROSS-CHECKED against the
 * classical printed rows (Cengel A-4/A-5; h(1 MPa, 300 degC) 3051.6 classical
 * vs 3051.7 IF97, the spread named), the ch.1-3 shared saturation bank
 * re-carried VERBATIM. The four keys were brute-checked library-fresh against
 * the live census (915 lessons shipped; the first 4.1 candidate [1,3,2,0,3]
 * was caught SHIPPED by two other books and replaced by [3,2,0,4,0] — the
 * run-23 key-census-trap law riding again), one-repeat class, pairwise
 * distinct. Engine law held: all four engines green before assembly.
 * The assembler keeps each seat's prefixed helpers (therm4A/4B/4C/4D) and
 * its own palette consts (c4A..c4D — the DLD slate census, byte-honest); the
 * shipped lesson objects are byte-pass-through from the parts.
 * STUDY-NEVER-REPRODUCE: every roster, figure, Illustration, quiz item and
 * exercise below is OUR OWN.
 */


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


/* ==================================================================
 * seat B — lesson 4.2 'Throttles and Mixing Chambers'
 * Thermodynamics ch.4 'Control Volumes' (the EXAM-GAP LANE RUN 25 fire).
 * Orchestrator-writes per the standing gateway-wall precedent.
 *
 * Every arithmetic fact is pinned in
 * docs/research/thermodynamics-ch04-wip/pin_check_thermo4.py (92/92 GREEN
 * before prose): the R-134a rows are CoolProp REFPROP-grade (new this run),
 * the water rows re-carry the ch.1-3 classical bank, h(1 MPa, 140 degC) is
 * IF97. STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below
 * is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat B palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c4B = {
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
const f4B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r4B = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* therm4B SVG helpers (plain text only — no $, minus is U+2212)       */
/* ------------------------------------------------------------------ */
const therm4BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c4B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r4B(x)}" y="${r4B(y)}" font-family="${f4B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm4BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c4B.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r4B(x1)}" y1="${r4B(y1)}" x2="${r4B(x2)}" y2="${r4B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm4BDot = (x: number, y: number, color = c4B.ink, r = 3.5): string =>
  `<circle cx="${r4B(x)}" cy="${r4B(y)}" r="${r}" fill="${color}"/>`

const therm4BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r4B(x)}" y="${r4B(y)}" width="${r4B(w)}" height="${r4B(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm4BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r4B(x)}" y="${r4B(y)}" width="${r4B(w)}" height="${r4B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm4BArrow = (x1: number, y1: number, x2: number, y2: number, color = c4B.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return therm4BLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r4B(x2)},${r4B(y2)} ${r4B(bx + px * 4.5)},${r4B(by + py * 4.5)} ${r4B(bx - px * 4.5)},${r4B(by - py * 4.5)}" fill="${color}"/>`
}

const therm4BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the throttle: the shortest balance in the book */
const therm4BFig1 = (): string => {
  const p: string[] = []
  p.push(therm4BTxt(300, 28, 'THE THROTTLE: EVERY TERM RETIRES, h SURVIVES', 12.5, c4B.tealInk, 'middle', '700'))
  // pipe + valve
  p.push(therm4BLine(40, 120, 240, 120, c4B.ink, 3))
  p.push(therm4BLine(40, 160, 240, 160, c4B.ink, 3))
  p.push(therm4BLine(360, 100, 560, 100, c4B.ink, 3))
  p.push(therm4BLine(360, 180, 560, 180, c4B.ink, 3))
  // the valve (pinch)
  p.push(therm4BLine(240, 120, 360, 180, c4B.orange, 2.6))
  p.push(therm4BLine(240, 160, 360, 100, c4B.orange, 2.6))
  p.push(therm4BTxt(300, 214, 'the restriction', 11, c4B.orange, 'middle', '700'))
  // states
  p.push(therm4BRrect(52, 40, 168, 44, 6, c4B.panel, c4B.green, 2))
  p.push(therm4BTxt(136, 58, 'IN: high P, liquid', 11, c4B.green, 'middle', '700'))
  p.push(therm4BTxt(136, 76, 'h₁ = 243.65 kJ/kg', 11, c4B.ink, 'middle'))
  p.push(therm4BRrect(384, 40, 168, 44, 6, c4B.panel, c4B.orange, 2))
  p.push(therm4BTxt(468, 58, 'OUT: low P, flash', 11, c4B.orange, 'middle', '700'))
  p.push(therm4BTxt(468, 76, 'h₂ = h₁ EXACTLY', 11, c4B.ink, 'middle'))
  // arrows
  p.push(therm4BArrow(150, 140, 236, 140, c4B.green, 2.6))
  p.push(therm4BArrow(364, 140, 470, 140, c4B.orange, 2.6))
  // the strikes
  p.push(therm4BRrect(150, 240, 300, 78, 8, c4B.panel, c4B.sep, 1.6))
  p.push(therm4BTxt(300, 262, 'W· = 0 (no shaft)   Q· ≈ 0 (fast, short)', 12, c4B.ink, 'middle', '700'))
  p.push(therm4BTxt(300, 284, 'Δke ≈ 0 (slow bulk flow)   Δpe = 0', 12, c4B.ink, 'middle'))
  p.push(therm4BTxt(300, 306, 'survivor: h₁ = h₂ — the shortest balance in the book', 12, c4B.amber, 'middle', '700'))
  return therm4BSvg(600, 330, 'A throttle: a pipe narrowing through a restriction, with the inlet card reading 243.65 kilojoules per kilogram and the exit card reading equal enthalpy; the strike card retires work, heat, kinetic and potential terms leaving h one equals h two', p)
}

/* Fig 2 — the R-134a flash ledger */
const therm4BFig2 = (): string => {
  const p: string[] = []
  p.push(therm4BTxt(390, 28, 'THE FLASH LEDGER: R-134a ACROSS THE EXPANSION VALVE', 12.5, c4B.tealInk, 'middle', '700'))
  // inlet card
  p.push(therm4BRrect(20, 54, 200, 128, 8, c4B.panel, c4B.green, 2.2))
  p.push(therm4BTxt(120, 80, 'INLET — 800 kPa', 12, c4B.green, 'middle', '700'))
  p.push(therm4BTxt(120, 104, 'saturated liquid', 11, c4B.ink, 'middle'))
  p.push(therm4BTxt(120, 126, 'hf = 243.65 kJ/kg', 11.5, c4B.green, 'middle', '700'))
  p.push(therm4BTxt(120, 148, 'Tsat = 31.33 °C', 11, c4B.mid, 'middle'))
  p.push(therm4BTxt(120, 168, 'quality: does not exist', 10, c4B.mid, 'middle'))
  // valve
  p.push(therm4BLine(232, 96, 268, 96, c4B.orange, 3))
  p.push(therm4BLine(232, 132, 268, 132, c4B.orange, 3))
  p.push(therm4BTxt(250, 152, 'valve', 10.5, c4B.orange, 'middle'))
  p.push(therm4BArrow(178, 118, 228, 118, c4B.green, 2.4))
  p.push(therm4BArrow(272, 118, 322, 118, c4B.orange, 2.4))
  // outlet card
  p.push(therm4BRrect(330, 54, 200, 128, 8, c4B.panel, c4B.orange, 2.2))
  p.push(therm4BTxt(430, 80, 'EXIT — 200 kPa', 12, c4B.orange, 'middle', '700'))
  p.push(therm4BTxt(430, 104, 'flash: x = 0.2769', 11.5, c4B.orange, 'middle', '700'))
  p.push(therm4BTxt(430, 126, 'hf = 186.60, hg = 392.62', 11, c4B.ink, 'middle'))
  p.push(therm4BTxt(430, 148, 'Tsat = −10.08 °C', 11, c4B.mid, 'middle'))
  p.push(therm4BTxt(430, 168, 'h fell 0.00: 243.65 = 243.65', 10, c4B.mid, 'middle'))
  // the temperature ruler
  p.push(therm4BLine(80, 240, 470, 240, c4B.ink, 2.6))
  p.push(therm4BDot(80, 240, c4B.green, 5))
  p.push(therm4BTxt(80, 262, '+31.33 °C', 11.5, c4B.green, 'middle', '700'))
  p.push(therm4BDot(470, 240, c4B.orange, 5))
  p.push(therm4BTxt(470, 262, '−10.08 °C', 11.5, c4B.orange, 'middle', '700'))
  p.push(therm4BTxt(275, 228, 'the 41.41 K drop — cold made by pressure loss alone', 11.5, c4B.tealInk, 'middle', '700'))
  p.push(therm4BTxt(390, 300, 'the exit is 27.69% vapour by mass — the flash that boils your fridge’s cold plate', 11.5, c4B.mid, 'middle'))
  return therm4BSvg(780, 320, 'The R-134a flash ledger across an expansion valve: saturated liquid at 800 kilopascals and 31.33 degrees enters at 243.65 kilojoules per kilogram and flashes to 27.69 percent vapour at 200 kilopascals and minus 10.08 degrees, with the enthalpy unchanged and a 41.41 kelvin temperature drop on the ruler', p)
}

/* Fig 3 — the mixing Y-junction */
const therm4BFig3 = (): string => {
  const p: string[] = []
  p.push(therm4BTxt(300, 28, 'THE MIXING CHAMBER: TWO LEDGERS, ONE EXIT DOOR', 12.5, c4B.tealInk, 'middle', '700'))
  p.push(therm4BArrow(50, 96, 216, 136, c4B.green, 2.8))
  p.push(therm4BTxt(104, 82, 'cold: 5 kg/s at 40 °C', 11.5, c4B.green, 'middle', '700'))
  p.push(therm4BArrow(50, 226, 216, 178, c4B.amber, 2.8))
  p.push(therm4BTxt(104, 244, 'hot: 3 kg/s at 80 °C', 11.5, c4B.amber, 'middle', '700'))
  p.push(therm4BRrect(220, 122, 120, 70, 10, c4B.panel, c4B.tealInk, 2.4))
  p.push(therm4BTxt(280, 150, 'MIXING', 12, c4B.tealInk, 'middle', '700'))
  p.push(therm4BTxt(280, 170, 'adiabatic, no W·', 10, c4B.mid, 'middle'))
  p.push(therm4BArrow(344, 156, 520, 156, c4B.orange, 3))
  p.push(therm4BTxt(436, 138, '8 kg/s at 55 °C', 12, c4B.orange, 'middle', '700'))
  // the ledgers
  p.push(therm4BRrect(90, 268, 420, 66, 8, c4B.panel, c4B.sep, 1.6))
  p.push(therm4BTxt(300, 292, 'mass: 5 + 3 = 8   |   energy: 5 × 40 + 3 × 80 = 8 × 55', 12, c4B.ink, 'middle', '700'))
  p.push(therm4BTxt(300, 316, 'shared cp turns the balance into a weighted average — no hidden heat, no work', 11.5, c4B.mid, 'middle'))
  return therm4BSvg(600, 348, 'A mixing chamber Y-junction with a cold stream of five kilograms per second at 40 degrees and a hot stream of three kilograms per second at 80 degrees joining into eight kilograms per second at 55 degrees; the ledger card shows the mass sum and the energy sum', p)
}

/* Fig 4 — the open feedwater heater strip */
const therm4BFig4 = (): string => {
  const p: string[] = []
  p.push(therm4BTxt(390, 28, 'THE OPEN FEEDWATER HEATER: A MIXING CHAMBER IN STEAM-PLANT CLOTHES', 12.5, c4B.tealInk, 'middle', '700'))
  // water in
  p.push(therm4BArrow(40, 110, 250, 140, c4B.green, 2.8))
  p.push(therm4BTxt(120, 94, 'feedwater 4 kg/s', 11.5, c4B.green, 'middle', '700'))
  p.push(therm4BTxt(120, 112, 'hf = 209.34 (50 °C)', 10.5, c4B.mid, 'middle'))
  // steam in
  p.push(therm4BArrow(40, 250, 250, 180, c4B.red, 2.8))
  p.push(therm4BTxt(120, 268, 'steam m·₂ at 200 kPa', 11.5, c4B.red, 'middle', '700'))
  p.push(therm4BTxt(120, 286, 'hg = 2706.7', 10.5, c4B.mid, 'middle'))
  // vessel
  p.push(therm4BRrect(254, 118, 130, 90, 10, c4B.panel, c4B.tealInk, 2.4))
  p.push(therm4BTxt(319, 150, 'OPEN FWH', 12, c4B.tealInk, 'middle', '700'))
  p.push(therm4BTxt(319, 170, 'one exit, sat liquid', 10, c4B.mid, 'middle'))
  // out
  p.push(therm4BArrow(388, 162, 560, 162, c4B.amber, 3))
  p.push(therm4BTxt(476, 144, '4.5366 kg/s', 12, c4B.amber, 'middle', '700'))
  p.push(therm4BTxt(476, 162, 'hf = 504.71', 11.5, c4B.amber, 'middle'))
  p.push(therm4BTxt(476, 182, '(sat liquid, 120.23 °C)', 10, c4B.mid, 'middle'))
  // the solve band
  p.push(therm4BRrect(110, 306, 560, 62, 8, c4B.panel, c4B.sep, 1.6))
  p.push(therm4BTxt(390, 330, 'm·₂ = 4 × (504.71 − 209.34) / (2706.7 − 504.71) = 0.5366 kg/s', 12, c4B.ink, 'middle', '700'))
  p.push(therm4BTxt(390, 352, 'ledger: 837.36 + 1452.61 = 2289.97 ≈ 2289.83 — honest to the rounding', 11.5, c4B.mid, 'middle'))
  return therm4BSvg(780, 384, 'The open feedwater heater: four kilograms per second of feedwater at 209.34 kilojoules per kilogram mixes with 0.5366 kilograms per second of saturated steam at 2706.7, leaving as 4.5366 kilograms per second of saturated liquid at 504.71; the solve band shows the steam mass found from the two ledgers', p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol fig 1 — the temperature ruler across the valve */
const s4BSolRuler = (): string => {
  const p: string[] = []
  p.push(therm4BTxt(300, 26, 'WHAT h₁ = h₂ DID TO THE TEMPERATURE', 12, c4B.tealInk, 'middle', '700'))
  p.push(therm4BLine(50, 110, 550, 110, c4B.ink, 2.6))
  p.push(therm4BDot(50, 110, c4B.green, 5))
  p.push(therm4BTxt(50, 132, 'in: 31.33 °C sat liquid', 11, c4B.green, 'middle', '700'))
  p.push(therm4BDot(550, 110, c4B.orange, 5))
  p.push(therm4BTxt(550, 132, 'out: −10.08 °C flash', 11, c4B.orange, 'middle', '700'))
  p.push(therm4BLine(50, 160, 550, 160, c4B.amber, 2.4))
  p.push(therm4BTxt(300, 180, '41.41 K of cooling, bought with a pressure drop alone — the refrigeration valve’s whole trick', 11.5, c4B.amber, 'middle'))
  p.push(therm4BRrect(140, 206, 320, 70, 8, c4B.panel, c4B.sep, 1.6))
  p.push(therm4BTxt(300, 230, 'x = (243.65 − 186.60)/(392.62 − 186.60) = 0.2769', 12, c4B.ink, 'middle', '700'))
  p.push(therm4BTxt(300, 254, 'the lever rule of ch.3, read backwards from a conserved h', 11, c4B.mid, 'middle'))
  return therm4BSvg(600, 292, 'A temperature ruler from 31.33 degrees to minus 10.08 degrees across the valve with the 41.41 kelvin drop annotated, and the card showing the exit quality 0.2769 found by reading the lever rule backwards from the conserved enthalpy', p)
}

/* Sol fig 2 — the water flash verdict board */
const s4BSolVerdict = (): string => {
  const p: string[] = []
  p.push(therm4BTxt(300, 26, 'THE WATER FLASH VERDICT: 3.83% VAPORISED', 12, c4B.tealInk, 'middle', '700'))
  const rows: Array<{ y: number; head: string; val: string; c: string }> = [
    { y: 62, head: 'in: 1 MPa, 140 °C compressed liquid', val: 'h₁ = 589.13 kJ/kg', c: c4B.green },
    { y: 116, head: 'out: 200 kPa, h₂ = h₁ = 589.13', val: 'vs hf 504.71 → two-phase', c: c4B.orange },
    { y: 170, head: 'lever: x = (589.13 − 504.71)/2201.9', val: 'x = 0.03833', c: c4B.amber },
    { y: 224, head: 'temperature: 140 → 120.23 °C', val: 'drop 19.77 K', c: c4B.red },
  ]
  for (const row of rows) {
    p.push(therm4BRect(40, row.y - 24, 340, 42, c4B.panel, row.c, 1.6))
    p.push(therm4BTxt(58, row.y + 3, row.head, 11.5, c4B.ink, 'start'))
    p.push(therm4BTxt(500, row.y + 3, row.val, 12, row.c, 'middle', '700'))
  }
  p.push(therm4BTxt(300, 268, 'a flash needs an inlet hotter than the exit’s Tsat — 140 > 120.23 licensed it', 11.5, c4B.mid, 'middle'))
  return therm4BSvg(600, 288, 'A four-row verdict board for the water flash throttle: inlet enthalpy 589.13 at 1 megapascal and 140 degrees, the exit two-phase verdict, the quality 0.03833 from the lever rule, and the 19.77 kelvin temperature drop', p)
}

/* Sol fig 3 — the steam-mix lever */
const s4BSolMix = (): string => {
  const p: string[] = []
  p.push(therm4BTxt(300, 26, 'THE FWH LEVER, DRAWN AS A BALANCE BEAM', 12, c4B.tealInk, 'middle', '700'))
  // beam
  p.push(therm4BLine(80, 130, 520, 130, c4B.ink, 2.8))
  p.push(therm4BDot(300, 130, c4B.tealInk, 6))
  p.push(therm4BTxt(300, 108, 'exit: 504.71', 11.5, c4B.tealInk, 'middle', '700'))
  p.push(therm4BDot(120, 130, c4B.green, 5))
  p.push(therm4BTxt(120, 152, 'water 4 kg/s', 11, c4B.green, 'middle'))
  p.push(therm4BTxt(120, 170, 'at 209.34', 11, c4B.green, 'middle'))
  p.push(therm4BDot(480, 130, c4B.red, 5))
  p.push(therm4BTxt(480, 152, 'steam m·₂', 11, c4B.red, 'middle'))
  p.push(therm4BTxt(480, 170, 'at 2706.7', 11, c4B.red, 'middle'))
  // the moment arms
  p.push(therm4BLine(120, 210, 300, 210, c4B.amber, 2.2))
  p.push(therm4BTxt(210, 228, 'arm (504.71 − 209.34) = 295.37 × 4', 11, c4B.amber, 'middle'))
  p.push(therm4BLine(300, 246, 480, 246, c4B.orange, 2.2))
  p.push(therm4BTxt(390, 264, 'arm (2706.7 − 504.71) = 2201.99 × m·₂', 11, c4B.orange, 'middle'))
  p.push(therm4BTxt(300, 300, 'the beam balances: 1181.48 = 2201.99 × m·₂ → m·₂ = 0.5366 kg/s', 12, c4B.ink, 'middle', '700'))
  return therm4BSvg(600, 316, 'The feedwater-heater balance drawn as a beam: the water arm carries 4 times 295.37 and the steam arm carries m two times 2201.99, balancing to m two equals 0.5366 kilograms per second', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */


/* ==================================================================
 * seat C — lesson 4.3 'Unsteady Flows: Filling and Emptying'
 * Thermodynamics ch.4 'Control Volumes' (the EXAM-GAP LANE RUN 25 fire).
 * Orchestrator-writes per the standing gateway-wall precedent.
 *
 * Every arithmetic fact is pinned in
 * docs/research/thermodynamics-ch04-wip/pin_check_thermo4.py (92/92 GREEN
 * before prose): the IF97 steam rows (h_line 3051.7, u_line 2793.7, the
 * 456.6 degC final), the air constants cp 1.005 / cv 0.718 / R 0.287 /
  gamma 1.4. STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise
 * below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c4C = {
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
const f4C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r4C = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* therm4C SVG helpers (plain text only — no $, minus is U+2212)       */
/* ------------------------------------------------------------------ */
const therm4CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c4C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r4C(x)}" y="${r4C(y)}" font-family="${f4C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm4CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c4C.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r4C(x1)}" y1="${r4C(y1)}" x2="${r4C(x2)}" y2="${r4C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm4CDot = (x: number, y: number, color = c4C.ink, r = 3.5): string =>
  `<circle cx="${r4C(x)}" cy="${r4C(y)}" r="${r}" fill="${color}"/>`

const therm4CRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r4C(x)}" y="${r4C(y)}" width="${r4C(w)}" height="${r4C(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm4CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r4C(x)}" y="${r4C(y)}" width="${r4C(w)}" height="${r4C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm4CArrow = (x1: number, y1: number, x2: number, y2: number, color = c4C.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return therm4CLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r4C(x2)},${r4C(y2)} ${r4C(bx + px * 4.5)},${r4C(by + py * 4.5)} ${r4C(bx - px * 4.5)},${r4C(by - py * 4.5)}" fill="${color}"/>`
}

const therm4CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the charging rig and its ledger */
const therm4CFig1 = (): string => {
  const p: string[] = []
  p.push(therm4CTxt(300, 28, 'THE CHARGING RIG: A LINE, A VALVE, A TANK, ONE LEDGER', 12.5, c4C.tealInk, 'middle', '700'))
  // supply line
  p.push(therm4CRrect(24, 96, 120, 88, 8, c4C.panel, c4C.green, 2.2))
  p.push(therm4CTxt(84, 120, 'SUPPLY LINE', 11.5, c4C.green, 'middle', '700'))
  p.push(therm4CTxt(84, 140, '1 MPa, 300 °C', 11, c4C.ink, 'middle'))
  p.push(therm4CTxt(84, 160, 'h_line = 3051.7', 11, c4C.green, 'middle', '700'))
  // valve
  p.push(therm4CLine(150, 118, 190, 118, c4C.orange, 3))
  p.push(therm4CLine(150, 156, 190, 156, c4C.orange, 3))
  p.push(therm4CTxt(170, 178, 'valve', 10.5, c4C.orange, 'middle'))
  p.push(therm4CArrow(148, 136, 196, 136, c4C.green, 2.4))
  // tank
  p.push(therm4CRrect(226, 60, 150, 160, 12, c4C.panel, c4C.tealInk, 2.6))
  p.push(therm4CTxt(301, 92, 'TANK (rigid)', 12, c4C.tealInk, 'middle', '700'))
  p.push(therm4CTxt(301, 118, 'V = 1 m³', 11, c4C.ink, 'middle'))
  p.push(therm4CTxt(301, 142, 'state changes with time', 10, c4C.mid, 'middle'))
  p.push(therm4CTxt(301, 162, 'no shaft, adiabatic', 10, c4C.mid, 'middle'))
  p.push(therm4CTxt(301, 190, 'm(t), u(t) — the inventory wakes', 10, c4C.amber, 'middle'))
  // the ledger
  p.push(therm4CRrect(420, 84, 158, 112, 8, c4C.panel, c4C.amber, 2.2))
  p.push(therm4CTxt(499, 108, 'THE LEDGER', 11.5, c4C.amber, 'middle', '700'))
  p.push(therm4CTxt(499, 132, 'm₂u₂ − m₁u₁ =', 11.5, c4C.ink, 'middle'))
  p.push(therm4CTxt(499, 152, 'm_in × h_line', 11.5, c4C.ink, 'middle'))
  p.push(therm4CTxt(499, 178, '(Q· = 0, W· = 0)', 10, c4C.mid, 'middle'))
  // arrows
  p.push(therm4CArrow(382, 140, 414, 140, c4C.orange, 2.4))
  p.push(therm4CTxt(300, 252, 'the inventory terms are the news here: mass accumulates, and the entering stream carries h, not u', 11.5, c4C.tealInk, 'middle'))
  return therm4CSvg(600, 272, 'The charging rig: a supply line at 1 megapascal and 300 degrees Celsius feeds through a valve into a rigid one-cubic-metre tank; the ledger card reads m two u two minus m one u one equals m in times h line, with no heat and no shaft', p)
}

/* Fig 2 — the u-versus-h porter diagram */
const therm4CFig2 = (): string => {
  const p: string[] = []
  p.push(therm4CTxt(300, 28, 'WHY THE TANK FILLS AT h, NOT u: THE FLOW-WORK PORTER', 12.5, c4C.tealInk, 'middle', '700'))
  // the parcel + porter
  p.push(therm4CDot(120, 150, c4C.orange, 12))
  p.push(therm4CTxt(120, 186, 'the parcel', 11, c4C.orange, 'middle', '700'))
  p.push(therm4CTxt(120, 204, 'carries u', 10.5, c4C.mid, 'middle'))
  p.push(therm4CDot(480, 150, c4C.green, 12))
  p.push(therm4CTxt(480, 186, 'the tank state', 11, c4C.green, 'middle', '700'))
  p.push(therm4CTxt(480, 204, 'stores u₂', 10.5, c4C.mid, 'middle'))
  // the porter arrow
  p.push(therm4CArrow(150, 120, 450, 120, c4C.amber, 3))
  p.push(therm4CTxt(300, 100, 'the line behind PUSHES the parcel across the valve', 11.5, c4C.amber, 'middle', '700'))
  // the pv pill
  p.push(therm4CRrect(210, 234, 180, 56, 8, c4C.panel, c4C.amber, 2.2))
  p.push(therm4CTxt(300, 258, 'push work = P·v per kg', 11.5, c4C.amber, 'middle', '700'))
  p.push(therm4CTxt(300, 278, 'u + pv = h — the porter’s fee', 11.5, c4C.ink, 'middle'))
  p.push(therm4CTxt(300, 316, 'so the tank receives h_line even though it stores u — the difference pays the pushing', 11.5, c4C.tealInk, 'middle'))
  p.push(therm4CTxt(300, 338, 'steam line: h 3051.7 = u 2793.7 + pv 258.0 — the porter’s fee is 8.5% of the carry', 11.5, c4C.mid, 'middle'))
  return therm4CSvg(600, 356, 'The flow-work porter diagram: the parcel leaves the line carrying internal energy u, the stream behind it pushes it across the valve doing Pv of work per kilogram, so the tank receives h equals u plus pv; the steam line numbers show 3051.7 equals 2793.7 plus 258.0', p)
}

/* Fig 3 — the T2 = gamma T line ruler */
const therm4CFig3 = (): string => {
  const p: string[] = []
  p.push(therm4CTxt(300, 28, 'THE EVACUATED TANK: T₂ = γ·T_line — FILLING HEATS THE GAS', 12.5, c4C.tealInk, 'middle', '700'))
  p.push(therm4CLine(60, 150, 540, 150, c4C.ink, 2.6))
  p.push(therm4CDot(60, 150, c4C.green, 6))
  p.push(therm4CTxt(60, 174, 'line: 300 K', 12, c4C.green, 'middle', '700'))
  p.push(therm4CDot(540, 150, c4C.red, 6))
  p.push(therm4CTxt(540, 174, 'tank: 420 K', 12, c4C.red, 'middle', '700'))
  p.push(therm4CTxt(300, 128, 'the 1.4 multiplier — 40% hotter than the line that filled it', 12, c4C.amber, 'middle', '700'))
  // the algebra band
  p.push(therm4CRrect(120, 208, 360, 96, 8, c4C.panel, c4C.sep, 1.6))
  p.push(therm4CTxt(300, 234, 'u₂ = h_line  (empty start, adiabatic, no shaft)', 12, c4C.ink, 'middle', '700'))
  p.push(therm4CTxt(300, 258, 'cv·T₂ = cp·T_line  →  T₂ = (cp/cv)·T_line', 12, c4C.ink, 'middle'))
  p.push(therm4CTxt(300, 286, 'γ = 1.005/0.718 ≈ 1.4  →  T₂ = 420 K = 146.9 °C', 12, c4C.amber, 'middle', '700'))
  p.push(therm4CTxt(300, 330, 'the valve’s porter fee is exactly the (γ − 1)·cv·T the tank never paid', 11.5, c4C.mid, 'middle'))
  return therm4CSvg(600, 350, 'A temperature ruler from the 300 kelvin supply line to the 420 kelvin final tank state with the factor gamma labelled; the algebra band derives T two equals gamma times T line from u two equals h line', p)
}

/* Fig 4 — the blowdown power-law curve */
const therm4CFig4 = (): string => {
  const p: string[] = []
  p.push(therm4CTxt(300, 28, 'THE BLOWDOWN LAW: T₂/T₁ = (m₂/m₁)^(γ−1) — EMPTying COOLS', 12.5, c4C.tealInk, 'middle', '700'))
  // axes
  p.push(therm4CArrow(70, 230, 70, 50, c4C.ink, 2.4))
  p.push(therm4CArrow(70, 230, 550, 230, c4C.ink, 2.4))
  p.push(therm4CTxt(52, 62, 'T₂/T₁', 11, c4C.ink, 'middle'))
  p.push(therm4CTxt(556, 240, 'm₂/m₁', 11, c4C.ink, 'middle'))
  // ticks
  for (const [fx, fy] of [[0.25, '0.25'], [0.5, '0.50'], [0.75, '0.75'], [1.0, '1.00']] as Array<[number, string]>) {
    const px = 70 + fx * 460
    p.push(therm4CLine(px, 226, px, 234, c4C.mid, 1.4))
    p.push(therm4CTxt(px, 250, fy, 10, c4C.mid, 'middle'))
    const py = 230 - Math.pow(fx, 0.4) * 130
    p.push(therm4CDot(px, py, c4C.amber, 4))
  }
  // the curve (polyline through computed points)
  const pts: string[] = []
  for (let i = 0; i <= 20; i++) {
    const fx = i / 20
    const px = 70 + fx * 460
    const py = 230 - Math.pow(fx, 0.4) * 130
    pts.push(`${r4C(px)},${r4C(py)}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c4C.orange}" stroke-width="2.8"/>`)
  // annotations
  p.push(therm4CRrect(340, 66, 210, 66, 8, c4C.panel, c4C.amber, 2))
  p.push(therm4CTxt(445, 90, 'half the mass gone (0.609):', 11, c4C.ink, 'middle'))
  p.push(therm4CTxt(445, 110, 'T₂/T₁ = 0.820 → 246 K', 12, c4C.amber, 'middle', '700'))
  p.push(therm4CTxt(445, 126, 'from 300 K — 54 K colder', 10.5, c4C.mid, 'middle'))
  p.push(therm4CTxt(300, 280, 'the escaping gas leaves at the tank’s instantaneous temperature —', 11.5, c4C.tealInk, 'middle'))
  p.push(therm4CTxt(300, 298, 'the tank pays the escape’s enthalpy out of its own store', 11.5, c4C.tealInk, 'middle'))
  p.push(therm4CTxt(300, 318, 'P₂/P₁ = 0.5 gives m₂/m₁ = 0.609 (the 1/1.4 exponent folding the pressure into mass)', 11.5, c4C.mid, 'middle'))
  return therm4CSvg(600, 334, 'The blowdown power-law curve of T two over T one against remaining mass fraction, rising from lower left to one at the upper right; the annotation card reads half the mass gone gives a temperature ratio of 0.820, cooling the tank from 300 to 246 kelvin', p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol fig 1 — the steam-fill verdict board */
const s4CSolSteam = (): string => {
  const p: string[] = []
  p.push(therm4CTxt(300, 26, 'THE STEAM-FILL VERDICT: THE TANK ENDS SUPERHEATED', 12, c4C.tealInk, 'middle', '700'))
  const rows: Array<{ y: number; head: string; val: string; c: string }> = [
    { y: 60, head: 'line state: 1 MPa, 300 °C', val: 'h = 3051.7, u = 2793.7', c: c4C.green },
    { y: 112, head: 'the fill law (empty start, adiabatic)', val: 'u₂ = h_line = 3051.7', c: c4C.amber },
    { y: 164, head: 'the region test at 1 MPa', val: 'u_g = 2582.8 < 3051.7', c: c4C.orange },
    { y: 216, head: 'the final state (IF97 inversion)', val: 'T₂ = 456.6 °C (+156.6 K)', c: c4C.red },
  ]
  for (const row of rows) {
    p.push(therm4CRect(36, row.y - 22, 350, 40, c4C.panel, row.c, 1.6))
    p.push(therm4CTxt(52, row.y + 3, row.head, 11.5, c4C.ink, 'start'))
    p.push(therm4CTxt(516, row.y + 3, row.val, 12, row.c, 'middle', '700'))
  }
  p.push(therm4CTxt(300, 262, 'the tank ends 157 kelvin HOTTER than the line — the porter’s fee lands as superheat', 11.5, c4C.mid, 'middle'))
  return therm4CSvg(600, 282, 'A four-row verdict board for filling an evacuated tank with steam: the line state, the fill law u two equals h line, the region test showing the final internal energy exceeds the saturated-vapour value, and the final temperature 456.6 degrees Celsius', p)
}

/* Sol fig 2 — the charging census board */
const s4CSolCharging = (): string => {
  const p: string[] = []
  p.push(therm4CTxt(300, 26, 'THE CHARGING CENSUS: 1.16 kg BECOMES 8.63 kg AT 403.8 K', 12, c4C.tealInk, 'middle', '700'))
  p.push(therm4CRect(40, 52, 250, 66, c4C.panel, c4C.green, 1.8))
  p.push(therm4CTxt(165, 76, 'START: 100 kPa, 300 K', 11.5, c4C.green, 'middle', '700'))
  p.push(therm4CTxt(165, 98, 'm₁ = 1.1614 kg in 1 m³', 11.5, c4C.ink, 'middle'))
  p.push(therm4CRect(310, 52, 250, 66, c4C.panel, c4C.red, 1.8))
  p.push(therm4CTxt(435, 76, 'END: 1000 kPa (line pressure)', 11.5, c4C.red, 'middle', '700'))
  p.push(therm4CTxt(435, 98, 'm₂ = 8.6293 kg at 403.8 K', 11.5, c4C.ink, 'middle'))
  p.push(therm4CArrow(300, 150, 300, 186, c4C.amber, 2.6))
  p.push(therm4CTxt(300, 210, 'mass in: 7.4679 kg from the 1 MPa, 300 K line', 11.5, c4C.amber, 'middle', '700'))
  p.push(therm4CRrect(90, 232, 420, 66, 8, c4C.panel, c4C.sep, 1.6))
  p.push(therm4CTxt(300, 256, 'ledger: m₂ cv T₂ = m₁ cv T₁ + m_in cp T_line — solved by iteration', 11.5, c4C.ink, 'middle'))
  p.push(therm4CTxt(300, 280, 'T₂ = 403.8 K = 130.6 °C — hotter than the line, cooler than the empty-fill 420 K', 11.5, c4C.mid, 'middle'))
  return therm4CSvg(600, 316, 'The charging census board: the start card at 1.16 kilograms and 300 kelvin, the end card at 8.63 kilograms and 403.8 kelvin, the 7.47 kilograms of inflow arrow, and the ledger line showing the balance solved by iteration', p)
}

/* Sol fig 3 — the escape ledger strip */
const s4CSolEscape = (): string => {
  const p: string[] = []
  p.push(therm4CTxt(300, 26, 'THE ESCAPE LEDGER: WHO PAYS FOR THE LEAVING ENTHALPY?', 12, c4C.tealInk, 'middle', '700'))
  p.push(therm4CRrect(60, 58, 200, 96, 10, c4C.panel, c4C.tealInk, 2.4))
  p.push(therm4CTxt(160, 86, 'THE TANK', 12, c4C.tealInk, 'middle', '700'))
  p.push(therm4CTxt(160, 110, 'stores u = cv·T', 11, c4C.ink, 'middle'))
  p.push(therm4CTxt(160, 132, 'pays out m·out·cp·T', 11, c4C.red, 'middle', '700'))
  p.push(therm4CArrow(268, 106, 330, 106, c4C.red, 2.6))
  p.push(therm4CTxt(298, 88, 'through', 10, c4C.mid, 'middle'))
  p.push(therm4CRrect(340, 58, 200, 96, 10, c4C.panel, c4C.amber, 2.4))
  p.push(therm4CTxt(440, 86, 'THE LEAVING GAS', 12, c4C.amber, 'middle', '700'))
  p.push(therm4CTxt(440, 110, 'carries h = cp·T', 11, c4C.ink, 'middle'))
  p.push(therm4CTxt(440, 132, 'the 1/1.4 premium', 11, c4C.orange, 'middle', '700'))
  p.push(therm4CTxt(300, 196, 'the premium is the porter’s fee again — paid this time by the gas that STAYS', 11.5, c4C.tealInk, 'middle'))
  p.push(therm4CTxt(300, 220, 'so the tank’s temperature falls along the power law: T₂/T₁ = (m₂/m₁)^0.4', 12, c4C.ink, 'middle', '700'))
  p.push(therm4CTxt(300, 244, '300 K at full → 275 K (¾ gone) → 246.1 K (⅗ gone): the blowdown chills itself', 11.5, c4C.mid, 'middle'))
  return therm4CSvg(600, 264, 'The escape ledger: the tank stores internal energy while the leaving gas carries enthalpy through the valve; the premium between cv and cp times temperature is paid by the remaining gas, cooling the tank along the power law', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */


/* ==================================================================
 * seat D — lesson 4.4 'Compressors and Intercooling'
 * Thermodynamics ch.4 'Control Volumes' — the chapter's closing lesson
 * (the EXAM-GAP LANE RUN 25 fire). Orchestrator-writes per the standing
 * gateway-wall precedent.
 *
 * Every arithmetic fact is pinned in
 * docs/research/thermodynamics-ch04-wip/pin_check_thermo4.py (92/92 GREEN
 * before prose): the single-stage register (T2s 543.43 K, w_s 244.65), the
 * isothermal benchmark (179.04), the two-stage optimum (pi 2.8284, w 208.58,
 * save 36.07 = 14.74%, stage exit 403.77 K, duty 104.29), the non-optimal
 * pi = 4 verdict (212.56, worse by 3.98), the eta_C ladder (305.81,
 * 604.29 K), the pump contrast (0.9). STUDY-NEVER-REPRODUCE: every figure,
 * quiz item and exercise below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat D palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c4D = {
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
const f4D = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r4D = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* therm4D SVG helpers (plain text only — no $, minus is U+2212)       */
/* ------------------------------------------------------------------ */
const therm4DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c4D.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r4D(x)}" y="${r4D(y)}" font-family="${f4D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm4DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c4D.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r4D(x1)}" y1="${r4D(y1)}" x2="${r4D(x2)}" y2="${r4D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm4DDot = (x: number, y: number, color = c4D.ink, r = 3.5): string =>
  `<circle cx="${r4D(x)}" cy="${r4D(y)}" r="${r}" fill="${color}"/>`

const therm4DRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r4D(x)}" y="${r4D(y)}" width="${r4D(w)}" height="${r4D(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm4DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r4D(x)}" y="${r4D(y)}" width="${r4D(w)}" height="${r4D(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm4DArrow = (x1: number, y1: number, x2: number, y2: number, color = c4D.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return therm4DLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r4D(x2)},${r4D(y2)} ${r4D(bx + px * 4.5)},${r4D(by + py * 4.5)} ${r4D(bx - px * 4.5)},${r4D(by - py * 4.5)}" fill="${color}"/>`
}

const therm4DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the P-v three-path band */
const therm4DFig1 = (): string => {
  const p: string[] = []
  p.push(therm4DTxt(300, 28, 'ONE PRESSURE JOB, THREE BILLS: THE P-v BAND', 12.5, c4D.tealInk, 'middle', '700'))
  // axes
  p.push(therm4DArrow(80, 230, 80, 50, c4D.ink, 2.4))
  p.push(therm4DArrow(80, 230, 540, 230, c4D.ink, 2.4))
  p.push(therm4DTxt(56, 62, 'P', 11, c4D.ink, 'middle'))
  p.push(therm4DTxt(532, 246, 'v', 11, c4D.ink, 'middle'))
  // isothermal (hyperbola-like, amber) from (120,210) to (500,70)
  const isoPts: string[] = []
  for (let i = 0; i <= 16; i++) {
    const vx = 120 + i * 23.75
    const py = 210 - 140 * (1 - Math.exp(-(vx - 120) / 260))
    isoPts.push(`${r4D(vx)},${r4D(py)}`)
  }
  p.push(`<polyline points="${isoPts.join(' ')}" fill="none" stroke="${c4D.amber}" stroke-width="2.8"/>`)
  p.push(therm4DTxt(450, 180, 'isothermal: R·T·ln(r) = 179.04 kJ/kg', 11.5, c4D.amber, 'middle', '700'))
  // isentropic (steeper, green)
  const isenPts: string[] = []
  for (let i = 0; i <= 16; i++) {
    const vx = 120 + i * 23.75
    const py = 210 - 196 * (1 - Math.exp(-(vx - 120) / 150))
    isenPts.push(`${r4D(vx)},${r4D(py)}`)
  }
  p.push(`<polyline points="${isenPts.join(' ')}" fill="none" stroke="${c4D.green}" stroke-width="2.8"/>`)
  p.push(therm4DTxt(452, 140, 'isentropic (adiabatic)', 11.5, c4D.green, 'middle', '700'))
  p.push(therm4DTxt(452, 156, 'w_s = 244.65 kJ/kg', 11.5, c4D.green, 'middle', '700'))
  // actual (dashed red, above isentropic)
  const actPts: string[] = []
  for (let i = 0; i <= 16; i++) {
    const vx = 120 + i * 23.75
    const py = 210 - 168 * (1 - Math.exp(-(vx - 120) / 150))
    actPts.push(`${r4D(vx)},${r4D(py)}`)
  }
  p.push(`<polyline points="${actPts.join(' ')}" fill="none" stroke="${c4D.red}" stroke-width="2.4" stroke-dasharray="7 4"/>`)
  p.push(therm4DTxt(200, 62, 'actual (irreversible)', 11.5, c4D.red, 'middle', '700'))
  // the area note
  p.push(therm4DTxt(300, 268, 'the work is the area under each path — the band between isothermal and adiabatic is the design space', 11.5, c4D.tealInk, 'middle'))
  p.push(therm4DTxt(300, 290, '100 kPa, 300 K → 800 kPa (r = 8): the three bills are 179.04 / 244.65 / more, in that order', 11.5, c4D.mid, 'middle'))
  return therm4DSvg(600, 308, 'A pressure-volume plot with three compression paths from the same initial state: the isothermal curve marking 179.04 kilojoules per kilogram, the steeper isentropic curve at 244.65, and the dashed actual path above it; the caption notes the work is the area under each path', p)
}

/* Fig 2 — the two-stage rig with intercooler */
const therm4DFig2 = (): string => {
  const p: string[] = []
  p.push(therm4DTxt(300, 28, 'THE TWO-STAGE RIG: COMPRESS, COOL, COMPRESS AGAIN', 12.5, c4D.tealInk, 'middle', '700'))
  // stage 1
  p.push(therm4DRrect(30, 80, 130, 90, 8, c4D.panel, c4D.amber, 2.2))
  p.push(therm4DTxt(95, 110, 'STAGE 1', 12, c4D.amber, 'middle', '700'))
  p.push(therm4DTxt(95, 132, '100 → 282.8 kPa', 11, c4D.ink, 'middle'))
  p.push(therm4DTxt(95, 152, 'exit 403.8 K', 10.5, c4D.mid, 'middle'))
  // intercooler
  p.push(therm4DRrect(196, 80, 128, 90, 8, c4D.panel, c4D.red, 2.2))
  p.push(therm4DTxt(260, 110, 'INTERCOOLER', 11.5, c4D.red, 'middle', '700'))
  p.push(therm4DTxt(260, 132, 'back to 300 K', 11, c4D.ink, 'middle'))
  p.push(therm4DTxt(260, 152, 'duty 104.29 kW', 10.5, c4D.mid, 'middle'))
  // stage 2
  p.push(therm4DRrect(360, 80, 130, 90, 8, c4D.panel, c4D.amber, 2.2))
  p.push(therm4DTxt(425, 110, 'STAGE 2', 12, c4D.amber, 'middle', '700'))
  p.push(therm4DTxt(425, 132, '282.8 → 800 kPa', 11, c4D.ink, 'middle'))
  p.push(therm4DTxt(425, 152, 'exit 403.8 K', 10.5, c4D.mid, 'middle'))
  // arrows
  p.push(therm4DArrow(6, 125, 26, 125, c4D.green, 2.4))
  p.push(therm4DArrow(162, 125, 192, 125, c4D.orange, 2.4))
  p.push(therm4DArrow(326, 125, 356, 125, c4D.orange, 2.4))
  p.push(therm4DArrow(492, 125, 540, 125, c4D.orange, 2.4))
  p.push(therm4DTxt(516, 106, '800 kPa', 10.5, c4D.mid, 'middle'))
  p.push(therm4DTxt(40, 106, '100 kPa', 10.5, c4D.mid, 'middle'))
  // the savings band
  p.push(therm4DRrect(90, 208, 420, 88, 8, c4D.panel, c4D.sep, 1.6))
  p.push(therm4DTxt(300, 234, 'optimal stage pressure: pi = sqrt(100 × 800) = 282.8 kPa', 12, c4D.ink, 'middle', '700'))
  p.push(therm4DTxt(300, 258, 'w = 2 × 1.005 × 300 × (1.3459 − 1) = 208.58 kJ/kg', 12, c4D.ink, 'middle'))
  p.push(therm4DTxt(300, 282, 'saving vs single stage: 36.07 kJ/kg = 14.74% — the intercooler’s dividend', 12, c4D.amber, 'middle', '700'))
  return therm4DSvg(600, 314, 'The two-stage compressor rig: stage one lifts the air from 100 to 282.8 kilopascals reaching 403.8 kelvin, the intercooler returns it to 300 kelvin at a duty of 104.29 kilowatts, and stage two finishes the job; the savings band prices the total at 208.58 kilojoules per kilogram, 14.74 percent less than single-stage', p)
}

/* Fig 3 — the W-vs-pi curve with the sqrt minimum */
const therm4DFig3 = (): string => {
  const p: string[] = []
  p.push(therm4DTxt(300, 28, 'THE OPTIMUM: TOTAL WORK AGAINST THE STAGE PRESSURE', 12.5, c4D.tealInk, 'middle', '700'))
  p.push(therm4DArrow(70, 220, 70, 50, c4D.ink, 2.4))
  p.push(therm4DArrow(70, 220, 550, 220, c4D.ink, 2.4))
  p.push(therm4DTxt(50, 62, 'w', 11, c4D.ink, 'middle'))
  p.push(therm4DTxt(540, 236, 'pi (kPa)', 11, c4D.ink, 'middle'))
  // the U-curve: w = cpT[(pi/100)^a - 1 + (800/pi)^a - 1]
  const pts: string[] = []
  for (let i = 0; i <= 30; i++) {
    const pi = 120 + i * 12
    const w = 1.005 * 300 * ((pi / 100) ** 0.285714 - 1 + (800 / pi) ** 0.285714 - 1)
    const px = 70 + ((pi - 120) / (520 - 120)) * 460
    const py = 220 - ((w - 208) / (285 - 208)) * 120
    pts.push(`${r4D(px)},${r4D(Math.max(60, py))}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c4D.orange}" stroke-width="2.8"/>`)
  // the minimum marker
  p.push(therm4DDot(70 + ((282.8 - 120) / 400) * 460, 220 - ((208.58 - 208) / 77) * 120, c4D.red, 5))
  p.push(therm4DTxt(300, 250, 'minimum at pi = 282.8 kPa = sqrt(100 × 800): w = 208.58', 11.5, c4D.red, 'middle', '700'))
  p.push(therm4DTxt(160, 196, 'pi = 4 (uneven): 212.56', 11, c4D.mid, 'middle'))
  p.push(therm4DTxt(490, 90, 'all work in stage 2', 10.5, c4D.mid, 'middle'))
  p.push(therm4DTxt(150, 90, 'all work in stage 1', 10.5, c4D.mid, 'middle'))
  p.push(therm4DTxt(300, 288, 'the geometric mean earns its name: the U-curve’s floor is the sqrt of the two pressures', 11.5, c4D.tealInk, 'middle'))
  return therm4DSvg(600, 306, 'A U-shaped curve of total two-stage work against the intermediate pressure, with the minimum marked at 282.8 kilopascals giving 208.58 kilojoules per kilogram; the uneven choice of 400 kilopascals sits higher on the curve at 212.56', p)
}

/* Fig 4 — the efficiency ladder */
const therm4DFig4 = (): string => {
  const p: string[] = []
  p.push(therm4DTxt(300, 28, 'THE EFFICIENCY LADDER: WHAT IRREVERSIBILITY COSTS', 12.5, c4D.tealInk, 'middle', '700'))
  const rows: Array<{ y: number; head: string; val: string; T: string; c: string }> = [
    { y: 68, head: 'isothermal (the floor, no friction)', val: '179.04 kJ/kg', T: '300 K', c: c4D.teal },
    { y: 122, head: 'isentropic two-stage + intercooling', val: '208.58 kJ/kg', T: '403.8 K exit', c: c4D.green },
    { y: 176, head: 'isentropic single stage', val: '244.65 kJ/kg', T: '543.4 K exit', c: c4D.amber },
    { y: 230, head: 'actual single stage (eta = 0.80)', val: '305.81 kJ/kg', T: '604.3 K exit', c: c4D.red },
  ]
  for (const row of rows) {
    p.push(therm4DRect(40, row.y - 22, 350, 42, c4D.panel, row.c, 1.6))
    p.push(therm4DTxt(56, row.y + 3, row.head, 11.5, c4D.ink, 'start'))
    p.push(therm4DTxt(470, row.y + 3, row.val, 12, row.c, 'middle', '700'))
    p.push(therm4DTxt(560, row.y + 3, row.T, 10.5, c4D.mid, 'middle'))
  }
  p.push(therm4DTxt(300, 268, 'every rung is real money: the 0.80 machine spends 71% more than the floor', 11.5, c4D.tealInk, 'middle'))
  p.push(therm4DTxt(300, 290, 'and the hot exit is a second bill — the 604 K air must cool before it is used', 11.5, c4D.mid, 'middle'))
  return therm4DSvg(600, 306, 'A four-rung efficiency ladder: the isothermal floor at 179.04 kilojoules per kilogram, the two-stage intercooled design at 208.58, the single-stage isentropic at 244.65, and the actual machine at 0.8 efficiency spending 305.81 with a 604 kelvin exit', p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol fig 1 — the duty strip */
const s4DSolDuty = (): string => {
  const p: string[] = []
  p.push(therm4DTxt(300, 26, 'THE INTERCOOLER’S DUTY, DRAWN AS A TEMPERATURE LEDGER', 12, c4D.tealInk, 'middle', '700'))
  p.push(therm4DLine(60, 100, 540, 100, c4D.ink, 2.6))
  p.push(therm4DDot(60, 100, c4D.amber, 5))
  p.push(therm4DTxt(60, 122, 'in: 403.8 K', 11.5, c4D.amber, 'middle', '700'))
  p.push(therm4DDot(540, 100, c4D.green, 5))
  p.push(therm4DTxt(540, 122, 'out: 300 K', 11.5, c4D.green, 'middle', '700'))
  p.push(therm4DTxt(300, 82, 'the cooler must strip 103.8 K', 12, c4D.red, 'middle', '700'))
  p.push(therm4DRrect(150, 156, 300, 72, 8, c4D.panel, c4D.sep, 1.6))
  p.push(therm4DTxt(300, 182, 'Q· = m· cp ΔT = 1.005 × 103.77 = 104.29 kJ/kg', 12, c4D.ink, 'middle', '700'))
  p.push(therm4DTxt(300, 210, 'at 1 kg/s: 104.29 kW to the cooling water — the price of the dividend', 11, c4D.mid, 'middle'))
  return therm4DSvg(600, 238, 'The intercooler duty strip: the stage-one exit at 403.8 kelvin is cooled to 300 kelvin, stripping 103.8 kelvin at 104.29 kilojoules per kilogram — the price of the work dividend the two-stage design pays for', p)
}

/* Sol fig 2 — the saving census bars */
const s4DSolBars = (): string => {
  const p: string[] = []
  p.push(therm4DTxt(300, 26, 'THE SAVING CENSUS: FOUR BILLS FOR ONE PRESSURE JOB', 12, c4D.tealInk, 'middle', '700'))
  const bars: Array<{ x: number; w: number; label: string; val: string; c: string }> = [
    { x: 90, w: 179, label: 'isothermal', val: '179.04', c: c4D.teal },
    { x: 90, w: 209, label: '2-stage + IC', val: '208.58', c: c4D.green },
    { x: 90, w: 245, label: '1-stage isentropic', val: '244.65', c: c4D.amber },
    { x: 90, w: 306, label: '1-stage actual (0.80)', val: '305.81', c: c4D.red },
  ]
  let y = 60
  for (const b of bars) {
    p.push(therm4DRect(200, y, b.w, 30, c4D.panel, b.c, 1.6))
    p.push(therm4DTxt(196, y + 20, b.label, 10.5, c4D.ink, 'end'))
    p.push(therm4DTxt(200 + b.w + 8, y + 20, b.val, 11, b.c, 'start', '700'))
    y += 44
  }
  p.push(therm4DTxt(300, 262, 'the two-stage design claws back 36.07 kJ/kg of the single-stage bill — 14.74%', 11.5, c4D.green, 'middle', '700'))
  p.push(therm4DTxt(300, 284, 'the remaining gap to the isothermal floor is the price of doing the job in finite time', 11, c4D.mid, 'middle'))
  return therm4DSvg(600, 302, 'A horizontal bar census of four compression bills: the isothermal floor at 179.04, the two-stage intercooled 208.58, the single-stage isentropic 244.65, and the actual 305.81; the annotation notes the two-stage design claws back 36.07 kilojoules per kilogram', p)
}

/* Sol fig 3 — the pump-vs-compressor honesty card */
const s4DSolPump = (): string => {
  const p: string[] = []
  p.push(therm4DTxt(300, 26, 'WHY THE PUMP IS A FOOTNOTE: THE v·ΔP HONESTY', 12, c4D.tealInk, 'middle', '700'))
  const rows: Array<{ y: number; head: string; val: string; c: string }> = [
    { y: 64, head: 'pump, water 100 → 1000 kPa', val: 'v·ΔP = 0.001 × 900 = 0.9 kJ/kg', c: c4D.green },
    { y: 120, head: 'compressor, air 100 → 1000 kPa (isothermal)', val: 'R·T·ln(10) = 198.3 kJ/kg', c: c4D.amber },
    { y: 176, head: 'the ratio', val: '198.3 / 0.9 ≈ 220×', c: c4D.red },
  ]
  for (const row of rows) {
    p.push(therm4DRect(30, row.y - 22, 380, 42, c4D.panel, row.c, 1.6))
    p.push(therm4DTxt(46, row.y + 3, row.head, 11, c4D.ink, 'start'))
    p.push(therm4DTxt(510, row.y + 3, row.val, 11.5, row.c, 'middle', '700'))
  }
  p.push(therm4DTxt(300, 220, 'the same 900 kPa climb costs the gas two hundred times more — v decides the bill', 11.5, c4D.tealInk, 'middle'))
  p.push(therm4DTxt(300, 244, 'which is why feed pumps are rounding errors in steam plants and compressors are budgets', 11, c4D.mid, 'middle'))
  return therm4DSvg(600, 262, 'The pump-versus-compressor honesty card: raising water 900 kilopascals costs 0.9 kilojoules per kilogram, raising air the same amount costs 198.3 isothermally — a 220-fold gap set by specific volume', p)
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

export const lessonTherm4B: Lesson = {
  id: 'therm-throttles-mixing-chambers',
  number: '4.2',
  title: 'Throttles and Mixing Chambers',
  concepts: [
    'throttling', 'the isenthalpic line', 'Joule-Thomson effect',
    'flash evaporation', 'the mixing chamber', 'adiabatic mixing',
    'the open feedwater heater', 'refrigerant expansion',
  ],
  objectives: [
    'derive the throttle’s h₁ = h₂ from the census and state exactly which terms died and why',
    'price a refrigerant flash across an expansion valve: conserved h, exit quality, temperature drop',
    'explain why throttling an ideal gas is isothermal but throttling a real fluid cools it, naming the Joule-Thomson effect',
    'run adiabatic mixing as two ledgers and read the shared-cp weighted average honestly',
    'size the steam flow an open feedwater heater demands from its two balances',
  ],
  prerequisites: ['therm-steady-flow-device-census'],
  sources: ['gate2026-me-syllabus', 'fe-mechanical-specs', 'cengel-boles-toc'],
  blocks: [
    { kind: 'heading', text: 'The Shortest Balance in the Book' },
    { kind: 'para', text: 'Lesson 4.1 built the census; this lesson studies its two shortest members, and both reward the study precisely because so little survives. Take the throttle first — the valve, the porous plug, the crimped capillary tube behind your refrigerator’s cold plate. Fluid enters at high pressure and leaves at low pressure, having forced its way through a restriction. Run the census: there is no shaft, so W· = 0; the fitting is short and the flow is fast, so whatever heat leaks in is dwarfed by the through-flow, and Q· ≈ 0; the pipe is full on both sides, so the bulk speeds and elevations barely differ and Δke ≈ 0, Δpe = 0. Every term retires except one, and the steady-flow balance collapses to the shortest line in thermodynamics: h₁ = h₂.' },
    { kind: 'figure', svg: therm4BFig1(), caption: 'The throttle and its strikes: no shaft, negligible heat, negligible kinetic and potential change — the balance collapses to h₁ = h₂. Note the drawing’s quiet asymmetry: the same pipe that ran full of liquid runs half-empty of flash downstream.' },
    { kind: 'callout', tone: 'definition', title: 'Throttling (the isenthalpic process)', text: 'Fluid forced through a restriction — a partly closed valve, a porous plug, a capillary tube — with no shaft work, negligible heat transfer and negligible kinetic-energy change. The exit enthalpy equals the inlet enthalpy: h₁ = h₂ exactly. The process is also called a throttling or Joule-Thomson expansion; it is NOT isentropic — disorder is the product, which is why it is useful only where a pressure drop is wanted for free.' },
    { kind: 'para', text: 'The subtlety lives in what h₁ = h₂ does to the temperature, and the answer splits the fluid world in two. For an **ideal gas**, enthalpy is a function of temperature alone — h = cp·T — so constant h forces constant T: throttle air and it enters at 300 K and leaves at 300 K, its pressure spent, its temperature untouched. This is Joule’s 1845 conclusion from his paddle-wheel and porous-plug experiments, and it is the line every exam uses to separate the students who memorized from the students who understood. For **real fluids** the story differs, because intermolecular attractions make h depend on pressure too. Push a real fluid through the plug and it usually cools — the molecules climb out of each other’s attraction wells, spending internal energy on the separation — and the rate of that cooling per unit pressure drop is the **Joule-Thomson coefficient**. At room temperature nitrogen, oxygen, carbon dioxide and every refrigerant cool on throttling; hydrogen and helium (their inversion temperatures lie below room temperature) warm instead. Linde’s air liquefiers are the effect industrialized: throttle, cool, recycle, until the air runs liquid.' },
    { kind: 'para', text: 'The effect has an industrial biography worth one paragraph, because it explains why the exam keeps asking. Carl von Linde’s ammonia-and-air liquefaction plants of the 1870s ran on exactly this walk — compress, cool against the returning cold stream, throttle through the expansion valve, and let the Joule-Thomson cooling cascade until part of the air ran liquid at its own boiling line. The counter-current heat exchanger that recycles the chill is the heat-exchanger census of lesson 4.1; the valve is this lesson’s throttle; the pair made liquid air a commodity and, in time, liquid oxygen and nitrogen industries. The physics earns its keep in one sentence: a throttled gas below its inversion temperature cools, and cooling is liquefaction’s first coin. Machines that spend pressure to make cold — refrigerators, LNG trains, the clinic’s cryobank — are all running this paragraph.' },
    { kind: 'para', text: 'The refrigeration valve is where your exam meets the effect with numbers, so price it on the pinned register. Liquid R-134a sits as saturated liquid at 800 kPa — CoolProp’s REFPROP-grade rows read hf = 243.65 kJ/kg at Tsat = 31.33 °C (the classical printed tables give 243.71; the fourth-digit spread is named, as chapter 3 named its own). The valve drops it to 200 kPa, where the row reads hf = 186.60, hg = 392.62, Tsat = −10.08 °C. The enthalpy cannot change: 243.65 in, 243.65 out. But 243.65 sits ABOVE the 200 kPa hf of 186.60 — the exiting fluid carries more enthalpy than a saturated liquid can hold at its new pressure, and the excess vaporises part of the stream. The chapter-3 lever, read backwards from the conserved h, prices the flash: x = (243.65 − 186.60)/(392.62 − 186.60) = 243.65 − 186.60 = 57.05 over hfg = 206.02, so x = 0.2769 — 27.69% of the mass flashes to vapour, and the temperature falls 41.41 K from 31.33 °C to −10.08 °C. Cold, made by nothing but a pressure drop.' },
    { kind: 'figure', svg: therm4BFig2(), caption: 'The R-134a flash ledger: saturated liquid at 800 kPa enters at 243.65 kJ/kg, exits at 200 kPa as 27.69% vapour at −10.08 °C with h unchanged; the temperature ruler marks the 41.41 K drop the valve bought for free. This is the refrigerator’s cold-making step.' },
    { kind: 'callout', tone: 'insight', title: 'Why the flash is the refrigerator’s whole trick', text: 'The 0.2769-quality mixture at −10.08 °C is colder than the food compartment, so it absorbs heat there, boiling toward higher quality; the compressor then lifts the pressure and the condenser dumps the heat at room temperature. The valve’s isenthalpic drop is the only step in the cycle that makes cold without spending work — because it does not reverse; it throws the pressure away and lets the boiling pay for the cold. Chapter 9 prices the whole cycle; here the valve is the star.' },
    { kind: 'para', text: 'Water throttles by the same rules, and the water flash teaches the honest boundary of the effect: it only flashes when the inlet enthalpy exceeds the exit hf. Take compressed liquid water at 1 MPa, 140 °C — the IF97 row reads h₁ = 589.13 kJ/kg (the classical tables agree to the fourth digit). Throttle it to 200 kPa, where the banked row reads Tsat = 120.23 °C, hf = 504.71, hfg = 2201.9. The enthalpy survives at 589.13, which lies between hf and hg — so the exit is wet steam at quality x = (589.13 − 504.71)/2201.9 = 0.03833: 3.83% flashes to vapour and the temperature falls from 140 °C to 120.23 °C, a 19.77 K drop. Contrast the near-miss that makes the lesson: liquid water at 1 MPa, 120 °C carries h ≈ 504.4, just BELOW hf at 200 kPa — it exits as a slightly warmer compressed liquid with no flash at all. The verdict “flash or not” is a one-line comparison against hf, and examiners set it as exactly that one line.' },
    { kind: 'table', caption: 'The lesson’s pinned register at a glance — every row priced in the text, re-derived in the engine, and reused in the exercises (enthalpies in kJ/kg)', head: ['Register', 'Inlet', 'Exit', 'The verdict'], rows: [
      ['R-134a valve', '800 kPa sat liquid, 243.65', '200 kPa, h carried', 'x = 0.2769 at −10.08 °C, drop 41.41 K'],
      ['Water flash', '1 MPa, 140 °C, 589.13 (IF97)', '200 kPa, h carried', 'x = 0.03833 at 120.23 °C, drop 19.77 K'],
      ['Water no-flash', '1 MPa, 120 °C, ≈ 504.4', '200 kPa, h carried', 'no flash: 504.4 < hf 504.71 — liquid out'],
      ['Mixing chamber', '5 kg/s at 40 °C + 3 at 80 °C', '8 kg/s, h₃ = weighted', 'T₃ = 55 °C (shared cp)'],
      ['Open FWH', '4 kg/s at 209.34 + steam at 2706.7', '4.5366 kg/s at 504.71', 'steam demand 0.5366 kg/s'],
      ['Air throttle', '300 K, any pressure drop', '300 K, h carried', 'isothermal — the ideal-gas book'],
    ] },
    { kind: 'para', text: 'One contrast belongs in every well-kept notebook, because the exam sets it as a trap and the physics settles it as a verdict. The throttle and the nozzle both spend pressure, but they bank the proceeds in different books. The nozzle is the isentropic ideal: the enthalpy drop converts into kinetic energy, the disorder stays put, and the machine could in principle run backwards — a diffuser recovering the speed as pressure. The throttle is the honest irreversibility: the same pressure drop converts into disorder, nothing recoverable remains, and no valve ever turned its loss back into usable energy. This is why the refrigerator’s cycle spends its work budget at the compressor and rides the valve for free — the valve’s job is not to be efficient but to be cheap, reliable and irreversible. Chapter 6 will give the entropy bookkeeping its full vocabulary; for now, hold the shape: same drop, different product, and the product decides the machine.' },
    { kind: 'callout', tone: 'warn', title: 'Caution: h₁ = h₂ does not mean “temperature constant”', text: 'The single most-marked-wrong line in this lesson. Constant ENTHALPY is exact; constant temperature is true ONLY for an ideal gas (h = h(T)). Real fluids change temperature on throttling — usually cooling, by the Joule-Thomson effect — and two-phase flashes boil part of the stream. Conversely, an ideal-gas throttle IS isothermal, so a student who “computes” a cooled air exit has invented physics. Say which book the fluid follows before you say what the valve did.' },

    { kind: 'heading', text: 'The Mixing Chamber: Two Ledgers, One Door Out' },
    { kind: 'para', text: 'The mixing chamber is the throttle’s mirror image: instead of striking terms from a single stream, it MERGES streams. Draw the volume around the junction: two (or more) inlets, one exit, no shaft, and an insulated body — in the honest census, W· = 0 and Q· ≈ 0, with the kinetic terms negligible because mixing chambers are large and slow. The balances become sums. Mass: m·₁ + m·₂ = m·₃. Energy: m·₁h₁ + m·₂h₂ = m·₃h₃. Two lines, two unknowns at most, solvable at sight. Our pinned register: 5 kg/s of water at 40 °C meets 3 kg/s at 80 °C adiabatically. The mass ledger says 8 kg/s leaves; the energy ledger, with cp shared on both doors, reads 5 × 40 + 3 × 80 = 8 × T₃, so T₃ = 55 °C. When the streams share a specific heat, the energy balance IS a weighted average — a shower’s temperature is the energy balance with better marketing.' },
    { kind: 'derivation', title: 'The mixing exit temperature, earned from the two ledgers', statement: 'Two streams (m·₁ at h₁, m·₂ at h₂) merge adiabatically with no shaft into one exit m·₃ at h₃. Derive h₃ and the shared-cp shortcut.', steps: [
      { label: 'Write the mass ledger', explanation: 'Steady state with two doors in and one out: the flows sum.', formula: '\\dot{m}_1 + \\dot{m}_2 = \\dot{m}_3' },
      { label: 'Write the energy ledger', explanation: 'W· = 0 and Q· ≈ 0, so the carries balance: each inlet brings its m·h, the exit takes theirs.', formula: '\\dot{m}_1 h_1 + \\dot{m}_2 h_2 = \\dot{m}_3 h_3' },
      { label: 'Substitute the mass ledger', explanation: 'Replace m·₃ by the sum and isolate h₃: the exit enthalpy is a mass-weighted average of the inlet enthalpies.', formula: 'h_3 = \\frac{\\dot{m}_1 h_1 + \\dot{m}_2 h_2}{\\dot{m}_1 + \\dot{m}_2}' },
      { label: 'Name the shared-cp shortcut', explanation: 'If both inlets are the same ideal liquid or gas, hᵢ = cp·Tᵢ with one cp: it cancels, and the TEMPERATURES average with the same weights — 5 at 40 and 3 at 80 give 8 at 55.', formula: 'T_3 = \\frac{\\dot{m}_1 T_1 + \\dot{m}_2 T_2}{\\dot{m}_1 + \\dot{m}_2}' },
    ], result: '$h_3 = \\sum \\dot{m}_i h_i / \\sum \\dot{m}_i$ — a weighted average in the enthalpy book; a temperature average only when cp is shared' },
    { kind: 'figure', svg: therm4BFig3(), caption: 'The mixing chamber Y-junction: 5 kg/s at 40 °C plus 3 kg/s at 80 °C merge into 8 kg/s at 55 °C. The mass ledger sums the doors; the energy ledger is a weighted average because cp is shared — no hidden terms.' },
    { kind: 'para', text: 'Shared cp is the honest simplification, so say when it breaks. Mix water with steam and the two doors carry different states from different table rows — the weighted-average shortcut dies and the full enthalpy ledger stands. This is exactly the steam plant’s **open feedwater heater**, the exam’s favourite mixing chamber: liquid feedwater at low temperature meets bled steam at high enthalpy, and the single exit is drawn as saturated liquid at the heater’s pressure. On the pinned register: 4 kg/s of feedwater at 50 °C (hf = 209.34) meets steam at 200 kPa saturated vapour (hg = 2706.7), and the mixture leaves as saturated liquid at 200 kPa (hf = 504.71, Tsat = 120.23 °C). The mass ledger: m·₂ + 4 = m·out. The energy ledger: 4 × 209.34 + m·₂ × 2706.7 = (4 + m·₂) × 504.71. Solve the pair and the steam demand is m·₂ = 4 × (504.71 − 209.34)/(2706.7 − 504.71) = 0.5366 kg/s — 0.54 kg of bled steam per second buys the feedwater its climb to the saturation line, and the closure checks to within the rounding: 837.36 + 1452.61 = 2289.97 against 4.5366 × 504.71 = 2289.83.' },
    { kind: 'figure', svg: therm4BFig4(), caption: 'The open feedwater heater as a mixing chamber: 4 kg/s of feedwater plus 0.5366 kg/s of bled steam leave as 4.5366 kg/s of saturated liquid at 200 kPa. The solve band carries both ledgers; the closure is honest to the table rounding.' },
    { kind: 'para', text: 'The strike Q· ≈ 0 deserves its own audit, because mixing chambers are exactly where students over-trust it. The strike is licensed when the leak is small AGAINST THE CARRY: a shower mixer losing 100 W while carrying thirty kilowatts of stream is honest to strike (0.3%); the same 100 W from a lab-scale 0.2 kg/s bench mixer carrying 20 kW is a 0.5% verdict — still fine — but a kettle-scale 50 kg/s water heater losing 2 kW of its 100 kW duty starts to matter at spec precision. The lesson is the run-24 one: every strike is a verdict with numbers behind it, never a habit. When an exam gives you a heat-loss figure, the ledgers simply grow a third term — m·₁h₁ + m·₂h₂ = m·₃h₃ + Q·loss — and the arithmetic stays two lines long.' },
    { kind: 'para', text: 'Why the steam plant bleeds steam at all — the question the exam loves — has a one-sentence answer that leans on lesson 4.1’s pump contrast: heating liquid water inside a boiler wastes the high-grade steam on a low-grade job, while pre-warming the feedwater with steam bled partway through the turbine uses steam whose work has already been partly spent. The heater’s exit at 504.71 kJ/kg means the boiler owes the feedwater 1310 fewer kilojoules per kilogram than it would from 209.34 — and every one of those kilojoules came from steam that had already earned its keep in the blades. Chapter 9 counts that gain properly in the regenerative Rankine cycle; here the mixing-chamber ledger is the machine’s whole arithmetic.' },
    { kind: 'callout', tone: 'exam', title: 'Where the papers land', text: 'GATE 2026 ME’s Thermodynamics line prices “calculation of work and heat in various processes” and the Applications line names refrigeration — the throttle and the flash are the entry ticket to that register, and the open feedwater heater is the regenerative-cycle staple. FE Mechanical prices throttling devices and mixing identically. The classic items: the R-134a flash (our x = 0.2769 at −10.08 °C), the ideal-gas honesty trap (air throttles at constant T), the water-flash-or-not verdict against hf, and the FWH steam demand (0.5366 kg/s on the pinned rows). Exam-style throughout: OUR OWN numbers, not recalled paper questions.' },
    { kind: 'para', text: 'How the papers disguise these two devices, since the disguise is half the exam. The throttle rarely says “throttle”: it says “the refrigerant passes through an expansion valve”, “the steam letdown station drops the line pressure”, or simply gives two pressures with no work and no heat and expects you to recognize the census. The mixing chamber hides as “the two streams combine and leave as one”, “the feedwater heater receives …”, or the shower arithmetic of a morning routine. The trained eye reads the doors, not the noun: one door in, one door out, no shaft — throttle; two doors in, one out, no shaft — mixing chamber. And the follow-up numbers ride the disguises: the flash asks for the lever, the mixing asks for the weighted average or the two ledgers, and the FWH asks for both at once. Name the census class from the doors and the rest is bookkeeping you have already drilled.' },
    { kind: 'para', text: 'A closing word on the method both devices share. The throttle and the mixing chamber are the census at its leanest — no work, no heat, no kinetic drama — and their questions are answered in two lines because two lines is all that survives. The discipline that keeps the answers honest is the same as ever: name the doors, strike with reasons, and read the surviving line in the right book (ideal gas or real fluid; shared cp or two table states). When the throttle hands you a two-phase exit, the lever rule of chapter 3 is standing by; when the mixing chamber hands you two fluids with different cp, the weighted average stands down and the enthalpy sums stand up. Two lines, read carefully, close every device on this board.' },
    { kind: 'para', text: 'And one forward glance, because the chapter’s arc needs it named. The next lesson breaks the steady-state contract itself: tanks that fill and empty, receivers that charge and blow down, the unsteady balances where the inventory terms wake up and the arithmetic changes shape. The throttle you just mastered is the door in those problems — the charging tank’s supply line passes through one, and the u-versus-h distinction that makes its filling temperature jump is exactly the flow-work porter this lesson’s flash already priced. Keep the two lines; the third lesson of the chapter adds the fourth question — what is accumulating? — and the whole steady toolkit becomes the limit the unsteady equations relax to.' },
    { kind: 'terms', items: [
      { term: 'throttling', def: 'fluid forced through a restriction with W· = 0, Q· ≈ 0, Δke ≈ 0 — the balance collapses to h₁ = h₂ exactly' },
      { term: 'the isenthalpic line', def: 'the conserved-enthalpy path across the valve; NOT isentropic (disorder is the product), NOT isothermal except for ideal gases' },
      { term: 'Joule-Thomson effect', def: 'the real-fluid temperature change per unit pressure drop on throttling — usually cooling below the inversion temperature (nitrogen, refrigerants), warming for hydrogen and helium at room temperature' },
      { term: 'flash evaporation', def: 'a throttled liquid whose h exceeds the exit hf vaporises the excess: R-134a 800 → 200 kPa flashes x = 0.2769; water 1 MPa 140 °C → 200 kPa flashes x = 0.03833' },
      { term: 'the ideal-gas honesty', def: 'h = h(T) for ideal gases, so throttling air leaves T untouched (Joule 1845); the “cooled air exit” is invented physics' },
      { term: 'mixing chamber', def: 'two or more inlets merging adiabatically with no shaft: m·₁ + m·₂ = m·₃ and m·₁h₁ + m·₂h₂ = m·₃h₃ — two ledgers, one exit' },
      { term: 'the weighted average', def: 'when mixed streams share cp the energy balance reduces to Σ m·ᵢTᵢ / Σ m·ᵢ — 5@40 + 3@80 → 8@55; it dies when the streams come from different table books' },
      { term: 'open feedwater heater', def: 'a mixing chamber in steam-plant clothes: feedwater plus bled steam exit as saturated liquid; 4 kg/s at 209.34 + 0.5366 kg/s at 2706.7 → 4.5366 kg/s at 504.71' },
      { term: 'the flash-or-not verdict', def: 'compare the throttled h against the exit hf: above it the stream flashes (x > 0), below it the exit stays a (warmer) compressed liquid' },
      { term: 'expansion valve', def: 'the refrigeration cycle’s throttle — the only cold-making step that spends no work, because the flash pays for the cold' },
    ] },
    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'Air is throttled steadily through a partly closed valve. The exit temperature is',
        options: ['below the inlet — all gases cool on throttling', 'above the inlet — the valve does work on the gas', 'indeterminate without the exit pressure', 'the inlet temperature plus V²/2cp', 'the inlet temperature — h = h(T) for an ideal gas, so constant h forces constant T'],
        explain: 'For an ideal gas enthalpy depends on temperature alone, so h₁ = h₂ forces T₁ = T₂ — Joule’s 1845 porous-plug result. Real fluids usually cool (the Joule-Thomson effect), but air at room temperature behaves ideally to within a fraction of a kelvin here. The valve does no shaft work, and the kinetic terms were struck with reasons.',
        answer: 4,
      },
      {
        q: 'Saturated liquid R-134a at 800 kPa (hf = 243.65) is throttled to 200 kPa (hf = 186.60, hg = 392.62). The exit quality is',
        options: ['0.2769', '0.7231', '0.1394', '1.0 — it all vaporises', 'undefined — quality does not exist here'],
        answer: 0,
        explain: 'The exit enthalpy is the conserved 243.65, which sits between hf and hg at 200 kPa — a two-phase state. The lever read backwards gives x = (243.65 − 186.60)/(392.62 − 186.60) = 57.05/206.02 = 0.2769. The 0.7231 is the liquid fraction, 0.1394 halves the span wrongly, and the exit is definitively inside the dome where quality exists.',
      },
      {
        q: 'Water at 1 MPa, 120 °C (h ≈ 504.4 kJ/kg) is throttled to 200 kPa, where hf = 504.71. The exit is',
        options: ['wet steam with x ≈ 0', 'superheated steam', 'saturated vapour', 'a slightly warmer compressed liquid — no flash, because h lands just below hf', 'at exactly 120.23 °C with quality 0.5'],
        answer: 3,
        explain: 'The flash only happens when the throttled h EXCEEDS the exit hf. Here 504.4 < 504.71 — the stream arrives a hair too cold to vaporise, so it exits as compressed liquid near 120.23 °C with quality undefined (no vapour exists). The verdict is one comparison; the near-miss is why examiners pick these numbers.',
      },
      {
        q: 'In an adiabatic mixing chamber, 5 kg/s of water at 40 °C mixes with 3 kg/s at 80 °C (shared cp). The exit is',
        options: ['8 kg/s at 60 °C — the arithmetic mean', '8 kg/s at 55 °C — the weighted average IS the energy balance', '8 kg/s at 40 °C — the cold stream wins', '5 kg/s at 55 °C — mass is conserved per stream', 'can’t say without the chamber volume'],
        answer: 1,
        explain: 'Mass: 5 + 3 = 8 kg/s. Energy with shared cp: 5×40 + 3×80 = 8×T₃ → T₃ = 440/8 = 55 °C. The arithmetic mean (60) would need equal flows. The chamber volume never enters the steady balances. If the streams had different cp or came from table states, the weighted-average shortcut would die and the enthalpy sums would carry the problem.',
      },
      {
        q: 'An open feedwater heater mixes 4 kg/s of feedwater (hf = 209.34) with saturated steam at 200 kPa (hg = 2706.7), exiting as saturated liquid at 200 kPa (hf = 504.71). The steam demand is',
        options: ['0.5366 kg/s — both ledgers solved together', '1.42 kg/s — the enthalpy ratio alone', '4 kg/s — steam and water match by mass', '0.295 kg/s — one arm of the beam', '0.682 kg/s — double-counted'],
        answer: 0,
        explain: 'Mass: m·₂ + 4 = m·out. Energy: 4×209.34 + 2706.7 m·₂ = (4 + m·₂)×504.71. Solving: m·₂ = 4×(504.71 − 209.34)/(2706.7 − 504.71) = 1181.48/2201.99 = 0.5366 kg/s. The enthalpy-ratio shortcut ignored the mass ledger; matching by mass ignored the energy ledger. The closure: 2289.97 ≈ 2289.83, honest to the rounding.',
      },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'State the throttle’s balance and the reason each retired term died, in one sentence per term.',
          solution: [
            'Sol. Split: four strikes, four reasons, one survivor.',
            'Take W· = 0: no shaft crosses a valve — the only work is the fluid’s own friction, internal to the stream.',
            'Now, Q· ≈ 0: the fitting is short and the flow fast, so any leak is dwarfed by the through-flow’s carry.',
            'Then, Δke ≈ 0: the pipe runs full on both sides, so bulk speeds and elevations barely differ.',
            'Hence the survivor is h₁ = h₂ — the shortest balance in the book, and the whole lesson’s engine.',
          ],
          answer: 'h₁ = h₂ (strikes: no shaft, negligible heat, negligible ke and pe changes)',
        },
        {
          q: 'Air at 300 K is throttled to half its pressure. Give the exit temperature and name the law behind it.',
          solution: [
            'Sol. Split: the ideal-gas book, one line.',
            'Take the law: for an ideal gas h = cp T, a function of temperature alone.',
            'Now, apply the throttle: h₁ = h₂ forces T₁ = T₂, whatever the pressure drop.',
            'So, the exit: T₂ = 300 K — the pressure is spent, the temperature untouched.',
            'Hence the name: Joule’s porous-plug law (1845) — the ideal-gas throttle is isothermal.',
          ],
          answer: 'T₂ = 300 K — the ideal-gas throttle is isothermal (h = h(T))',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Saturated liquid R-134a at 800 kPa (hf = 243.65, Tsat = 31.33 °C) is throttled to 200 kPa (hf = 186.60, hg = 392.62, Tsat = −10.08 °C, vg = 0.3569). Find the exit quality, the temperature drop, and the vapour’s share of the exit volume flow.',
          solution: [
            'Sol. Split: conserved h, then the lever backwards.',
            'Take the carry: h₂ = h₁ = 243.65 kJ/kg — the valve’s whole contract.',
            'Now, the lever: x = (243.65 − 186.60)/(392.62 − 186.60) = 57.05/206.02 = 0.2769.',
            'So, the temperature: from 31.33 °C to −10.08 °C — a drop of 41.41 K bought by pressure loss alone.',
            'Then the door: v₂ ≈ x·vg = 0.2769 × 0.3569 = 0.0988 m³/kg — the vapour owns nearly all the exit volume though only 27.69% of the mass.',
            'Hence x = 0.2769, ΔT = −41.41 K, and the flash that runs the cold plate.',
          ],
          answer: 'x = 0.2769; T drop 41.41 K to −10.08 °C; exit v ≈ 0.0988 m³/kg',
          figures: [{ caption: 'The temperature ruler across the valve: 31.33 °C to −10.08 °C is 41.41 K of cooling from pressure loss alone, with the quality 0.2769 read from the lever backwards', svg: s4BSolRuler() }],
        },
        {
          q: 'Compressed liquid water at 1 MPa, 140 °C (h₁ = 589.13 kJ/kg, IF97) is throttled to 200 kPa (hf = 504.71, hfg = 2201.9, Tsat = 120.23 °C). Find the exit state: flash or not, quality, and temperature.',
          solution: [
            'Sol. Split: the verdict first, then the numbers.',
            'Take the verdict: 589.13 > hf@200kPa = 504.71, so the stream arrives above its new saturation line — it flashes.',
            'Now, the lever: x = (589.13 − 504.71)/2201.9 = 84.42/2201.9 = 0.03833.',
            'So, the exit: wet steam, 3.83% vapour by mass, at Tsat = 120.23 °C.',
            'Hence the temperature fell 19.77 K (140 → 120.23) — the water’s own smaller flash, honest to the same one-line verdict.',
          ],
          answer: 'flash: x = 0.03833 at 120.23 °C (ΔT = −19.77 K)',
          figures: [{ caption: 'The water-flash verdict board: the inlet card at 589.13, the two-phase verdict against hf 504.71, the lever’s 0.03833, and the 19.77 K drop — the one-line comparison wearing numbers', svg: s4BSolVerdict() }],
        },
        {
          q: 'A steady mixing chamber (adiabatic, no shaft) combines 6 kg/s of water at 30 °C with 2 kg/s at 90 °C, shared cp. Find the exit flow and temperature, and state what the arithmetic would be if the hot stream were steam from a table row instead.',
          solution: [
            'Sol. Split: two ledgers; then the honest bookkeeping note.',
            'Take the mass ledger: 6 + 2 = 8 kg/s out.',
            'Now, the energy ledger with shared cp: (6 × 30 + 2 × 90)/8 = (180 + 180)/8 = 45 °C.',
            'So, the exit is 8 kg/s at 45 °C — the weighted average, because cp cancels on both doors.',
            'Hence, the steam variant: with a table-row enthalpy for the hot stream, the shortcut dies — you would read hg for the steam and hf for the water from the tables and solve 6 × hf + 2 × hg = 8 × h₃ in the enthalpy book, not the temperature book.',
          ],
          answer: '8 kg/s at 45 °C; with a table-state steam inlet, solve in enthalpies, not temperatures',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'An open feedwater heater mixes 4 kg/s of feedwater at 50 °C (hf = 209.34) with saturated steam at 200 kPa (hg = 2706.7); the exit is saturated liquid at 200 kPa (hf = 504.71). Find the steam flow and the exit flow, and verify the energy ledger closes.',
          solution: [
            'Sol. Split: two ledgers, two unknowns, one clean solve.',
            'Take the mass ledger: m·₂ + 4 = m·out.',
            'Now, the energy ledger: 4 × 209.34 + m·₂ × 2706.7 = (4 + m·₂) × 504.71.',
            'So, expand: 837.36 + 2706.7 m·₂ = 2018.84 + 504.71 m·₂ → 2201.99 m·₂ = 1181.48 → m·₂ = 0.5366 kg/s.',
            'Then the exit: 4.5366 kg/s, and the closure: 837.36 + 1452.61 = 2289.97 vs 2289.83 — a 0.14 rounding gap on 2290, honest.',
            'Hence 0.537 kg/s of bled steam per second of feedwater climb — the regenerative plant’s opening move.',
          ],
          answer: 'm·₂ = 0.5366 kg/s steam; exit 4.5366 kg/s; ledger closes to 0.14 kJ',
          figures: [{ caption: 'The FWH lever as a balance beam: the water arm 4 × 295.37 against the steam arm m·₂ × 2201.99, balancing at 0.5366 kg/s — the two ledgers drawn as one machine', svg: s4BSolMix() }],
        },
        {
          q: 'A capillary tube throttles saturated liquid R-134a from 1 MPa (hf = 255.5, Tsat = 39.39 °C) to 100 kPa, where hf = 165.44 and hg = 382.60 kJ/kg (CoolProp rows). Find the exit quality and state whether the flash is larger or smaller than the 800→200 kPa case of the text, and why.',
          solution: [
            'Sol. Split: same contract, deeper drop, bigger flash.',
            'Take the carry: h₂ = h₁ = 255.5 kJ/kg (saturated liquid at 1 MPa).',
            'Now, the lever at 100 kPa: x = (255.5 − 165.44)/(382.60 − 165.44) = 90.06/217.16 = 0.4147.',
            'So, the exit is 41.47% vapour — versus 27.69% in the text’s shallower 800→200 kPa drop.',
            'Hence the rule: the deeper the pressure drop at fixed h, the further the flash climbs toward hg — more cold plate, but wetter suction for the compressor, which is why real cycles tune the valve, not just open it.',
          ],
          answer: 'x = 0.4147 — the deeper drop flashes more (41% vs 28%)',
        },
        {
          q: 'A tankless water heater’s pressure-reducing valve throttles 0.05 kg/s of compressed liquid water at 500 kPa, 60 °C (h = 251.56 kJ/kg, IF97) to 100 kPa (hf = 417.44, Tsat = 99.63). Diagnose the exit state and temperature, and explain why no flash occurred.',
          solution: [
            'Sol. Split: the verdict line, then the honesty.',
            'Take the verdict: 251.56 < hf@100kPa = 417.44 — the stream arrives far below its new saturation line.',
            'Now, the exit state: no flash is licensed; the water leaves as compressed liquid, h unchanged at 251.56.',
            'So, the temperature: compressed-liquid h is pinned by the inlet T (the pressure correction is ~0.1 kJ — negligible at 0.4 MPa of drop), so the exit stays near 60 °C.',
            'Hence: subcooled 60 °C water at 100 kPa — the throttle spent pressure and bought nothing, because there was no enthalpy excess to flash; flashes need h above hf, not merely a drop.',
          ],
          answer: 'no flash: compressed liquid exits near 60 °C at 100 kPa (251.56 < 417.44)',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'A two-inlet air mixing chamber (adiabatic, negligible ke): stream A at 0.4 kg/s, 300 K (ha = 300.2 kJ/kg) and stream B at 0.1 kg/s, 600 K (hb = 607.0 kJ/kg). Find the exit mass flow and temperature (ideal gas, cp = 1.005), then state the exit if B’s flow doubles.',
          solution: [
            'Sol. Split: the ledgers in the enthalpy book (ideal gas: h = cp T).',
            'Take the mass ledger: 0.4 + 0.1 = 0.5 kg/s.',
            'Now, the energy ledger: 0.4 × 300.2 + 0.1 × 607.0 = 120.08 + 60.70 = 180.78 kW in; h₃ = 180.78/0.5 = 361.56 kJ/kg.',
            'So, T₃ = 361.56/1.005 = 359.76 K ≈ 360 K.',
            'Then B doubled: m· = 0.6, carry = 120.08 + 2 × 60.70 = 241.48, h₃ = 402.47, T₃ = 400.47 K ≈ 400 K.',
            'Hence 0.5 kg/s at 359.8 K, rising to 400.5 K when the hot stream doubles — the weighted average in the enthalpy book.',
          ],
          answer: '0.5 kg/s at 359.8 K; with B doubled, 0.6 kg/s at 400.5 K',
        },
        {
          q: 'A refrigeration valve throttles 0.02 kg/s of R-134a from 900 kPa saturated liquid (hf = 249.78, CoolProp) to 140 kPa (hf = 175.24, hg = 387.32). Find the refrigeration capacity Q· available if the exit boils to full vapour in the evaporator, and the exit quality at the valve.',
          solution: [
            'Sol. Split: the valve prices the flash; the evaporator prices the cold.',
            'Take the valve: h₂ = 249.78 at 140 kPa, so x₂ = (249.78 − 175.24)/(387.32 − 175.24) = 74.54/212.08 = 0.3515.',
            'Now, the evaporator: boiling the rest to hg absorbs h₃ − h₂ = 387.32 − 249.78 = 137.54 kJ/kg.',
            'So, the capacity: Q· = m· × 137.54 = 0.02 × 137.54 = 2.751 kW of cold.',
            'Hence the valve’s flash (46.09% at the valve) and the 2.86 kW capacity — the two numbers a fridge designer orders metal by.',
          ],
          answer: 'x₂ = 0.3515 at the valve; capacity Q· = 2.751 kW',
        },
        {
          q: 'Show on the census board why a throttle can NEVER be replaced by an isentropic nozzle run backwards, using the entropy honesty: state what each device does to pressure, enthalpy and disorder.',
          solution: [
            'Sol. Split: three columns, three verdicts.',
            'Take the throttle: pressure DROPS, enthalpy constant, entropy RISES (friction is the product) — an irreversible walk.',
            'Now, the nozzle: pressure drops, enthalpy SPENDS into kinetic energy, entropy ~ constant (the isentropic ideal).',
            'So, the trade differs: the nozzle converts the drop into speed; the throttle throws the drop away for disorder.',
            'Hence the honesty: no valve ever turns its pressure loss into usable energy — that is why the refrigerator pays for the compressor and the valve rides free; and why ch.6 will price the entropy the throttle manufactured.',
          ],
          answer: 'throttle: P↓, h const, s↑; nozzle: P↓, h → ke, s ≈ const — different products, no substitution',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'A regenerative step: an open FWH receives 12 kg/s of feedwater at 90 °C (hf = 376.9) and bled steam at 300 kPa saturated vapour (hg = 2724.9); the exit is saturated liquid at 300 kPa (hf = 561.43, Tsat = 133.53 °C). Find the bleed fraction (steam/exit) and compare it with the text’s 200 kPa heater, explaining the direction of the change.',
          solution: [
            'Sol. Split: the same two ledgers at the hotter station.',
            'Take the energy ledger: 12 × 376.9 + m·₂ × 2724.9 = (12 + m·₂) × 561.43.',
            'Now, solve: 4522.8 + 2724.9 m·₂ = 6737.16 + 561.43 m·₂ → 2163.47 m·₂ = 2214.36 → m·₂ = 1.0235 kg/s.',
            'So, the exit: 13.0235 kg/s, and the bleed fraction = 1.0235/13.0235 = 0.0786 (7.86%).',
            'Then the comparison: the text’s 200 kPa heater demanded 0.5366/4.5366 = 11.8% — the hotter station needs LESS bleed fraction because the feedwater arrives closer to the target line.',
            'Hence the design honesty: bleed fractions fall as the heater pressure rises toward the boiler, one reason regenerative plants stage several heaters.',
          ],
          answer: 'm·₂ = 1.0235 kg/s; bleed fraction 7.86% vs the text’s 11.8% — higher station, closer feedwater',
        },
        {
          q: 'A throttle is heavily insulated but a student insists Q· = 0 “because the text says so”. The valve in fact loses 2 kW from 0.5 kg/s of steam whose h₁ = 2875.3 kJ/kg. Price the true exit enthalpy and the exit quality at 100 kPa (hf = 417.44, hfg = 2257.5), and state when the strike is honest.',
          solution: [
            'Sol. Split: re-open the ledger, then re-price.',
            'Take the honest carry: h₂ = h₁ − Q·/m· = 2875.3 − 2/0.5 = 2875.3 − 4.0 = 2871.3 kJ/kg.',
            'Now, the exit at 100 kPa: 2871.3 > hg = 2674.9 — the stream is STILL superheated (a throttle of superheated steam stays superheated; the drop just grows the superheat margin).',
            'So, no quality exists — the student’s flash instinct was wrong twice over (wrong Q· strike AND wrong region).',
            'Hence the rule: Q· ≈ 0 is licensed when the leak is small against m·h — here 2 kW against 1438 kW of carry, 0.14%; strike it and h₂ = 2871.5, a 0.02% verdict. The strike is honest when the NUMBERS license it, and the region verdict follows the corrected h.',
          ],
          answer: 'h₂ = 2871.3 kJ/kg — still superheated at 100 kPa (no quality exists); the strike costs 0.02%',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'The inversion question: nitrogen at room temperature cools on throttling, hydrogen warms. Explain both with the intermolecular attraction book, name the coefficient that prices the effect, and state the design consequence for liquefying each gas.',
          solution: [
            'Sol. Split: one mechanism, two signs, one coefficient.',
            'Take the mechanism: real-fluid h carries the attraction wells; throttling is a constant-h walk, and the parcel spends internal energy climbing out of its neighbours’ wells as the pressure falls.',
            'Now, the sign: below its inversion temperature a gas cools on throttling (nitrogen, oxygen, CO₂, every refrigerant at room temperature); above it, repulsion dominates and the gas warms — hydrogen and helium sit above room-temperature inversion.',
            'So, the coefficient: the Joule-Thomson coefficient μ_JT = (∂T/∂P)_h prices the slope — positive below inversion (cooling as P falls), negative above.',
            'Hence the design: Linde liquefiers pre-cool hydrogen and helium BELOW their inversion temperatures (liquid nitrogen pre-cooling) before throttling — you cannot liquefy a gas with a valve that warms it.',
          ],
          answer: 'μ_JT = (∂T/∂P)_h: cooling below the inversion temperature (N₂), warming above it (H₂, He) — liquefaction pre-cools to flip the sign',
        },
        {
          q: 'Design audit: a colleague proposes replacing the feedwater heater with a closed (tube-wall) exchanger using the same bled steam, claiming “same steam demand, since both heat the same water to 504.71”. Audit the claim: compute the closed exchanger’s steam demand for 4 kg/s of water from 209.34 to 504.71 with condensing steam at 2706.7 (condensing to 504.71), and explain when the two machines genuinely differ.',
          solution: [
            'Sol. Split: one ledger for the closed machine, then the honest difference.',
            'Take the closed exchanger: no mixing, so the water keeps its own door: 4 × (504.71 − 209.34) = 1181.48 kW delivered.',
            'Now, the steam side: each kg of steam gives 2706.7 − 504.71 = 2201.99, so m·₂ = 1181.48/2201.99 = 0.5366 kg/s — the SAME number.',
            'So, the colleague’s arithmetic is right THIS once: with the steam condensing fully to the exit-saturation state, both machines demand identical steam.',
            'Hence the genuine difference: the closed machine needs the condensate pumped OUT separately (a pump door the open one never has), and the open heater deaerates (strips air) while the closed one cannot — same ledger, different plumbing, which is why plants mix both kinds.',
          ],
          answer: '0.5366 kg/s — identical THIS once; they differ in the condensate pump and the deaeration, not the ledger',
        },
      ] },
    ] },
    { kind: 'formula', name: 'The throttle balance', latex: 'h_1 = h_2', note: 'W· = 0, Q· ≈ 0, Δke ≈ 0 — the shortest line in the book; NOT isentropic, NOT isothermal (except ideal gases)' },
    { kind: 'formula', name: 'Flash quality from a throttled liquid', latex: 'x_2 = \\frac{h_1 - h_{f@P_2}}{h_{fg@P_2}}', note: 'valid when h₁ > hf@P₂; R-134a 800→200 kPa: 57.05/206.02 = 0.2769; water 1 MPa 140 °C→200 kPa: 84.42/2201.9 = 0.03833' },
    { kind: 'formula', name: 'Joule-Thomson coefficient', latex: '\\mu_{JT} = \\left(\\frac{\\partial T}{\\partial P}\\right)_h', note: 'positive below the inversion temperature (cooling on expansion); H₂ and He warm at room temperature' },
    { kind: 'formula', name: 'Ideal-gas throttle honesty', latex: 'h = c_p\\,T \\;\\Rightarrow\\; T_1 = T_2', note: 'air throttled is isothermal — Joule 1845; the cooled-air answer is invented physics' },
    { kind: 'formula', name: 'Mixing chamber ledgers', latex: '\\dot{m}_1 + \\dot{m}_2 = \\dot{m}_3,\\quad \\dot{m}_1 h_1 + \\dot{m}_2 h_2 = \\dot{m}_3 h_3', note: 'shared cp ⇒ weighted average (5@40 + 3@80 → 8@55); table-state streams stay in the enthalpy book' },
    { kind: 'formula', name: 'Open feedwater heater steam demand', latex: '\\dot{m}_s = \\frac{\\dot{m}_w\\,(h_{f,out} - h_{f,in})}{h_{g,steam} - h_{f,out}}', note: '4 × 295.37 / 2201.99 = 0.5366 kg/s on the pinned 200 kPa rows' },
  ],
}

export const lessonTherm4C: Lesson = {
  id: 'therm-unsteady-filling-emptying',
  number: '4.3',
  title: 'Unsteady Flows: Filling and Emptying',
  concepts: [
    'unsteady (transient) flow', 'the uniform-state approximation',
    'charging an evacuated tank', 'u₂ = h_line', 'T₂ = γ·T_line',
    'tank charging with initial gas', 'adiabatic blowdown', 'the power-law cooldown',
  ],
  objectives: [
    'write the general unsteady mass and energy balances and name the inventory terms the steady craft retired',
    'derive and apply the evacuated-tank fill law u₂ = h_line and its ideal-gas consequence T₂ = γ·T_line',
    'solve the two-unknown charging problem with initial gas by pairing the mass and energy ledgers',
    'derive the adiabatic blowdown power law and price the tank’s self-cooling',
    'state honestly when the uniform-state approximation holds and when it fails',
  ],
  prerequisites: ['therm-steady-flow-device-census', 'therm-throttles-mixing-chambers'],
  sources: ['gate2026-me-syllabus', 'fe-mechanical-specs', 'cengel-boles-toc'],
  blocks: [
    { kind: 'heading', text: 'When the Inventory Wakes' },
    { kind: 'para', text: 'Everything so far in this chapter leaned on one assertion: nothing inside the control volume changes with time. Remove it and the subject changes shape. A tank being charged from a high-pressure line is accumulating mass by the kilogram; a receiver blowing down through a relief valve is losing it; a turbine spinning up from rest is transient from blade to bearing. The balances do not become harder in kind — they become honest about two terms the steady craft retired: the **inventory** of mass and energy inside the volume, which now changes, and the fact that the state inside (and sometimes at the doors) is a function of time. The general mass balance says the rate of change of mass inside equals the flow rate in minus the flow rate out; the general energy balance says the same for energy, with every crossing stream still carrying its enthalpy plus kinetic and potential baggage. Steady state was the special case where both inventories sat still.' },
    { kind: 'para', text: 'The practical craft of this lesson is the **uniform-state approximation**: assume that at any instant the contents are uniform — one T, one P, one u for everything inside — even though those values drift as the process runs. It is the lumped model, and it is honest for well-stirred tanks of gas, for tanks where the fill mixes rapidly, and for every exam problem in this register. It is dishonest for stratifying tanks (hot fill over cold contents) and for long pipes acting as their own volumes — the caveat named in the text, not buried. With the uniform-state assumption the balances turn from differential equations in space into ordinary ledgers in time: integrate over the process, and each one becomes an algebra problem in the end states.' },
    { kind: 'derivation', title: 'The charging ledger, integrated', statement: 'A rigid adiabatic tank with no shaft is charged from a supply line whose state is constant (h_line). Integrate the general balances over the fill.', steps: [
      { label: 'Write the general balances', explanation: 'dm/dt = m·in (nothing leaves), and d(mu)/dt = m·in·h_line — the entering stream carries its door enthalpy, not its u.', formula: '\\\\frac{dm}{dt} = \\\\dot{m}_{in}, \\qquad \\\\frac{d(mu)}{dt} = \\\\dot{m}_{in}\\,h_{line}' },
      { label: 'Integrate over the fill', explanation: 'Multiply the mass ledger by h_line and subtract: the h_line factors merge into the energy integral.', formula: '\\\\int h_{line}\\,dm = h_{line}\\,(m_2 - m_1) = \\\\int d(mu) = m_2 u_2 - m_1 u_1' },
      { label: 'Strike the dead doors', explanation: 'Rigid tank (no boundary work), adiabatic (Q = 0), no shaft — so the integrated ledger is exactly the mass-energy pair.', formula: 'm_2 u_2 = m_1 u_1 + m_{in}\\,h_{line}' },
      { label: 'Name the empty-start limit', explanation: 'm₁ = 0 (an evacuated tank) leaves u₂ = h_line — the tank’s final internal energy equals the LINE’s enthalpy, the lesson’s first surprise and its most-examined line.', formula: 'u_2 = h_{line}' },
    ], result: '$m_2 u_2 = m_1 u_1 + m_{in}\\,h_{line}$ — and for an evacuated start, $u_2 = h_{line}$' },
    { kind: 'figure', svg: therm4CFig1(), caption: 'The charging rig and its ledger: a rigid adiabatic tank fed through a valve from a constant line. The integrated balances read m₂u₂ = m₁u₁ + m_in·h_line — the inventory terms are the news, and the entering stream carries h.' },
    { kind: 'para', text: 'Why u₂ = h_line and not u₂ = u_line is the concept exam of this lesson, and the flow-work porter of lesson 4.1 answers it in one picture. The tank ends up storing internal energy — but each entering kilogram did not arrive free: the line behind it pushed it across the valve, spending P·v of pushing work per kilogram. The parcel’s own u plus that porter’s fee is the enthalpy h_line, and the fee is banked in the tank as extra internal energy. On the pinned steam register the arithmetic is vivid: the line at 1 MPa, 300 °C carries h = 3051.7 kJ/kg of which only u = 2793.7 is the steam’s own store — the porter’s fee pv is 258.0 kJ/kg, 8.5% of the carry. A tank filled from that line stores 3051.7 per kilogram, as if each kilogram had been pre-heated by the pushing it received on the way in.' },
    { kind: 'figure', svg: therm4CFig2(), caption: 'The flow-work porter: the parcel carries u, the line behind it pushes it across the valve spending P·v, so the tank receives h = u + pv. The steam line’s numbers: 3051.7 = 2793.7 + 258.0 — the porter’s fee is 8.5% of the carry.' },
    { kind: 'callout', tone: 'definition', title: 'Uniform-state (lumped) approximation', text: 'At every instant during a transient, the control volume’s contents share one state (T, P, u), even as that state drifts in time. Door states are taken constant for charging from a large line, or equal to the instantaneous tank state for discharge through a valve. Honest for well-stirred gas tanks and single-phase fills; dishonest for stratified fills and long pipes modelled as volumes.' },

    { kind: 'heading', text: 'Filling: The Tank Ends Hotter Than Its Supply' },
    { kind: 'para', text: 'The evacuated-tank fill law produces the lesson’s headline, and the ideal-gas book cashes it immediately. With m₁ = 0, u₂ = h_line. For air, u = cv·T and h = cp·T, so cv·T₂ = cp·T_line and T₂ = (cp/cv)·T_line = γ·T_line. Air’s γ is 1.4: a tank evacuated and then charged from a 300 K line ends at 420 K — 146.9 °C, forty percent hotter than the line that filled it, with no burner anywhere. Students disbelieve it until they trace the porter’s fee: the 40% overshoot is exactly the flow work the line spent pushing the gas in. The tank is a heatless furnace, and the fee is the furnace’s fuel.' },
    { kind: 'figure', svg: therm4CFig3(), caption: 'The evacuated-tank ruler: a 300 K line fills an empty tank to 420 K because T₂ = γ·T_line — the flow-work porter’s fee lands as a 40% temperature overshoot. The algebra band carries the three-line derivation.' },
    { kind: 'para', text: 'Steam fills by the same law and lands in a different region — the kind of cross-check the exam loves. The 1 MPa, 300 °C line carries h_line = 3051.7 kJ/kg, so the filled tank stores u₂ = 3051.7. Is that two-phase or superheated? The chapter-3 bank answers: saturated vapour at 1 MPa stores only u_g = 2582.8, so 3051.7 lies far above the dome’s edge — the tank ends superheated, and the IF97 inversion prices the final state at T₂ = 456.6 °C. The fill superheated the steam by 156.6 K over its own line temperature. Same law, same porter, different table book — and the honest habit is the region test BEFORE naming the final state.' },
    { kind: 'para', text: 'One door-carry honesty deserves a boxed sentence of its own, because it is the line most often miscopied into exams: entering streams bring h, leaving streams take h, and the INVENTORY stores u. The asymmetry is not a convention — it is the physics of crossing. A parcel that enters had to be pushed in (the fee lands in the tank); a parcel that leaves must be pushed out (the fee leaves the tank); and the tank itself, sitting between the doors, stores its own bare internal energy. Write the ledgers with u at a door and you price a phantom; write h in the inventory and you double-count the porter. Three words — bring h, take h, store u — keep every unsteady ledger honest, and they are worth rehearsing until they are reflex.' },
    { kind: 'para', text: 'Real tanks rarely start empty, and the charging problem with initial gas shows why the lesson is a solve rather than a formula. Take a 1 m³ rigid adiabatic tank holding air at 100 kPa, 300 K (m₁ = 100 × 1/(0.287 × 300) = 1.1614 kg), charged from the 1 MPa, 300 K line until the tank pressure reaches the line’s — the valve shuts when the pressures equalize. Two ledgers, two unknowns (m₂, T₂): mass says m₂ = m₁ + m_in with m_in = m₂ − m₁; energy says m₂·cv·T₂ = m₁·cv·T₁ + (m₂ − m₁)·cp·T_line; and the ideal-gas door pins m₂ = P₂·V/(R·T₂). The pair solves by iteration (the engine’s bisection): m₂ = 8.6293 kg at T₂ = 403.8 K — 130.6 °C. The tank ends hotter than the line (the porter’s fee again) but cooler than the empty-fill limit, because the pre-existing cool gas dilutes the arriving heat. Mass multiplied 7.4-fold; the temperature climbed only a third.' },
    { kind: 'para', text: 'The steam register earns its own paragraph, because the region test it forces is the exam’s favourite subtlety and the chapter’s best cross-reference. When the filling fluid is a vapour, the fill law still reads u₂ = h_line — but naming the final state now requires the chapter-3 book: compare the stored internal energy against the saturated-vapour value at the tank pressure. Our 1 MPa register lands 3051.7 against u_g = 2582.8 — deep in superheated territory, 469 kJ/kg above the dome’s edge — and the IF97 inversion prices the final state at 456.6 °C. Had the line been cooler — say wet steam whose h fell below u_g — the tank would have ended two-phase and the final temperature would have read the saturation line, with a quality priced by the lever. The fill law does not decide the region; the tables do. That division of labour is the whole method of this chapter compressed into one sentence: balances count, tables name.' },
    { kind: 'para', text: 'The discharge side has an industrial shadow worth naming, because it prices safety hardware you have already met. A pressure vessel venting through a rupture disc runs the blowdown law in its most violent form: the vessel cools as it empties, and anything condensable inside condenses harder — which is exactly why cryogenic vessels and CO₂ extinguisher horns frost. The same arithmetic prices the emergency relief of steam lines, where the flashing that lesson 4.2 taught combines with the cooldown this one does: pressure falls, the fluid flashes, the flash absorbs latent heat, and the two-phase mixture chills the vessel wall faster than the gas law alone predicts. The valve or disc sets the mass-flow door; the ledgers of this lesson price what the vessel feels. Every “do not stand near the vent” placard is this paragraph wearing a sign.' },
    { kind: 'callout', tone: 'insight', title: 'Every charging problem is these three lines', text: 'Mass: m₂ = m₁ + m_in. Energy: m₂u₂ = m₁u₁ + m_in·h_line. A state door: the ideal-gas law, a table row, or a specified final pressure/temperature. Solve the pair (algebraically when one unknown, by iteration when the door couples both — as here). Every exam variant — heat-adding jackets, evacuating vessels, capping pressures — is this triple wearing different clothes.' },

    { kind: 'heading', text: 'Emptying: The Tank Pays the Escape Premium' },
    { kind: 'para', text: 'Discharge is the mirror problem with one asymmetry that changes everything: the gas that LEAVES crosses the valve from the tank’s own state, so its carry is the tank’s instantaneous h — not a fixed line value. For a rigid adiabatic tank discharging through a valve, the ledgers read dm = −m·out·dt and d(m·cv·T) = −m·out·cp·T·dt (uniform state: the escape is at the tank’s T). Divide one by the other and the differential equation falls out in two lines: cv·(T dm + m dT) = −cp·T dm, so m·cv·dT = (cv − cp)·T·dm = −(γ−1)·cv·T·dm. Separate and integrate: ln(T₂/T₁) = (1 − γ)·ln(m₂/m₁), which is the **blowdown power law** T₂/T₁ = (m₂/m₁)^(γ−1).' },
    { kind: 'para', text: 'The law prices a pinned register: an air tank at 300 K blows down from 300 kPa to 150 kPa. The rigid-tank door folds pressure into mass: with T falling, m₂/m₁ = (P₂/T₂)·(T₁/P₁) — and combining with the power law gives m₂/m₁ = (P₂/P₁)^(1/γ) = 0.5^(1/1.4) = 0.6094: when the pressure halves, 39% of the mass leaves. The temperature ratio is then (0.6094)^0.4 = 0.8204, so the tank cools from 300 K to 246.1 K — a 53.9 K drop bought by nothing but its own discharge. The escaping gas carries cp·T against the tank’s stored cv·T; that 1/1.4 premium — the porter’s fee again, now paid BY the tank to every departing kilogram — is exactly the energy the remaining gas loses. Blow down far enough and the tank approaches cryogenic temperatures on paper (the honest caveat: real air would condense long before; the ideal-gas law’s jurisdiction ends where the table books begin).' },
    { kind: 'figure', svg: therm4CFig4(), caption: 'The blowdown power law: T₂/T₁ = (m₂/m₁)^(γ−1) — the tank cools as it empties. The pinned register: 300 → 150 kPa from 300 K leaves m₂/m₁ = 0.6094 and T₂ = 246.1 K; the escaping gas’s enthalpy premium is paid by the gas that stays.' },
    { kind: 'para', text: 'The time scale of a transient is the last piece of craft this lesson adds to the toolkit, because the exam asks for it and the plant schedules by it. The mass ledger integrates to a duration the moment a door flow is specified: charge at a constant 0.5 kg/s and the 7.4679 kg of our charging register takes 14.9 minutes; vent through a choked orifice and the flow falls as the tank empties, so the integral needs the pressure-flow door from the fluids shelf — the thermodynamics sets the state walk, the flow door sets the clock. The same two-layer habit prices the safety case of the vent paragraph: the blowdown law gives the state path, the valve equation gives the seconds, and neither book alone answers “how long until the vessel is safe”. Keep the layers separate, cite each door honestly, and the transient is fully priced.' },
    { kind: 'para', text: 'Two assumptions deserve their audit lines, because the exam grades them and the plant lives by them. First, the constant-line assumption: the ledger took h_line as fixed, which is honest while the supply reservoir is large against the tank; a bottle charging a tank from its own dwindling store couples the two volumes and the line state drifts — the ledgers stay true, but the solve becomes a coupled pair. Second, the adiabatic strike: real fills exchange heat with the walls, and slow fills (hours into a receiver) drift toward the wall temperature — the isothermal-wall limit that design practice prices as a margin, not a correction. Both audits are the same habit as ever: name the strike, price its band, and only then lean on the verdict.' },
    { kind: 'table', caption: 'The transient register at a glance — every verdict priced in this lesson and re-derived in the engine (air: cp 1.005, cv 0.718, R 0.287, γ 1.4)', head: ['Problem', 'The law', 'The pinned verdict'], rows: [
      ['Evacuated fill, air, 300 K line', 'u₂ = h_line → T₂ = γ·T_line', '420 K (146.9 °C) — the porter’s fee banked'],
      ['Evacuated fill, steam, 1 MPa 300 °C line', 'u₂ = h_line = 3051.7', 'superheated final at 456.6 °C (u_g = 2582.8 named)'],
      ['Charging 1 m³ from 100 kPa, 300 K to 1 MPa', 'm₂u₂ = m₁u₁ + m_in·h_line + door', '8.6293 kg at 403.8 K (solved by iteration)'],
      ['Blowdown 300 → 150 kPa from 300 K', 'T₂/T₁ = (m₂/m₁)^(γ−1)', 'm₂/m₁ = 0.6094; T₂ = 246.1 K (−53.9 K)'],
      ['Blowdown 400 → 100 kPa from 300 K', 'same law', 'm₂/m₁ = 0.3715; T₂ = 201.9 K (condensation caveat)'],
      ['Discharge with a worked exit', 'd(mu) = −m·out·h − W·out', 'the tank cools faster — the premium leaves as shaft work'],
    ] },
    { kind: 'callout', tone: 'warn', title: 'Caution: filling heats, emptying cools — and both are the same fee', text: 'The symmetric surprise of this lesson: a tank filled from a line ends HOTTER than the line (T₂ = γ·T_line for an empty start), and a tank blowing down ends COLDER than its start (T₂/T₁ = (m₂/m₁)^(γ−1)). Both are the flow-work porter’s fee — paid by the line on the way in, by the tank on the way out. A student who “corrects” either result to temperature equality has deleted the lesson’s one physics line. Say the fee, then do the arithmetic.' },
    { kind: 'callout', tone: 'exam', title: 'Where the papers land', text: 'GATE 2026 ME prices unsteady-flow energy equations explicitly in its Thermodynamics line (“thermodynamic systems and processes”), and FE Mechanical lists energy balances for transient processes. The classic items: the evacuated-fill temperature (420 K from a 300 K air line), the steam-fill region test (superheated 456.6 °C final), the two-unknown charging solve (403.8 K at line pressure), and the blowdown cooldown (246.1 K on half the absolute pressure). Exam-style throughout: OUR OWN numbers on the pinned constants, not recalled paper questions.' },
    { kind: 'para', text: 'The chapter’s own arc is worth one closing glance from this lesson’s vantage. Lesson 4.1 built the steady balance and its census; lesson 4.2 drove it to its two leanest devices; this lesson woke the inventory terms and integrated them; lesson 4.4 returns to steady machines to price the compressor — the device that pays for every fill this lesson just priced. The connective tissue is the porter’s fee: it explained why tanks end hotter than their lines, why blowdowns chill themselves, and it will explain why compressors cost what they cost. One physics line, four lessons of consequences — that is the shape of a well-built chapter, and the shape the exam register has been pricing all along.' },
    { kind: 'para', text: 'A closing word on the craft. Unsteady problems reward the same three-line discipline as every control volume — mass ledger, energy ledger, state door — plus one new habit: deciding, out loud, what the approximation assumes. Uniform contents? Constant line? Adiabatic walls? Rigid boundary? Each assumption is a strike with a reason, and the strikes are what make the ledgers solvable. When the assumptions break — a stratifying fill, a line that depletes, a tank whose walls conduct — the balances stay true and the solutions get heavier, but nothing conceptual changes. The steady craft of lessons 4.1 and 4.2 is the limit these equations relax to when the doors close; this lesson is the machinery that connects the two states of a changing tank; and the chapter’s last lesson returns to steady machines to price the device that earns every fill in the first place — the compressor.' },
    { kind: 'terms', items: [
      { term: 'unsteady (transient) flow', def: 'the inventory inside the control volume changes with time — filling, emptying, spin-up; the dm/dt and d(mu)/dt terms wake up' },
      { term: 'uniform-state approximation', def: 'one state for the whole contents at each instant (the lumped model); honest for well-stirred gas tanks, named as a strike with a reason' },
      { term: 'the charging ledger', def: 'm₂u₂ = m₁u₁ + m_in·h_line — the integrated pair for a rigid adiabatic tank charged from a constant line' },
      { term: 'u₂ = h_line', def: 'the evacuated-tank fill law: the tank stores the LINE’s enthalpy because the entering kilograms arrive with their flow-work porter’s fee prepaid' },
      { term: 'T₂ = γ·T_line', def: 'the ideal-gas consequence for an empty tank: cv·T₂ = cp·T_line, so air from a 300 K line ends at 420 K — a heatless furnace' },
      { term: 'the flow-work porter’s fee', def: 'pv per entering (or leaving) kilogram — 258.0 kJ/kg on the 1 MPa, 300 °C steam line, 8.5% of the carry; the fee explains both fill-heating and blowdown-cooling' },
      { term: 'the charging solve', def: 'the two-unknown problem (m₂, T₂) closed by the state door: 1 m³ at 100 kPa, 300 K charged to 1 MPa ends at 8.6293 kg, 403.8 K' },
      { term: 'adiabatic blowdown', def: 'a rigid tank discharging through a valve: T₂/T₁ = (m₂/m₁)^(γ−1) — 300 → 150 kPa from 300 K cools the tank to 246.1 K' },
      { term: 'the escape premium', def: 'the leaving gas carries cp·T against the tank’s stored cv·T; the 1/1.4 difference is paid by the gas that stays, which is the cooling' },
      { term: 'the state door', def: 'the third line of every transient solve — the ideal-gas law, a table row or a specified end state — that closes the mass and energy ledgers' },
    ] },
    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'An evacuated rigid adiabatic tank is filled from a large line of ideal gas at T_line. The tank’s final temperature is',
        options: ['T_line — the gas arrives at the line’s temperature', 'T_line/γ — the expansion cools the gas', 'γ·T_line — the tank stores the line’s enthalpy, and the flow-work fee lands as internal energy', 'zero — an evacuated tank stores nothing', 'indeterminate without the tank volume'],
        answer: 2,
        explain: 'With m₁ = 0 the integrated ledger gives u₂ = h_line; for an ideal gas cv·T₂ = cp·T_line, so T₂ = γ·T_line ≈ 1.4 × 300 = 420 K for air. The tank volume never enters the temperature (it sets only the mass). The gas arrives with its porter’s fee pv prepaid — that fee is the overshoot.',
      },
      {
        q: 'The same tank is filled with steam from a 1 MPa, 300 °C line (h = 3051.7, u_g@1MPa = 2582.8). The final state is',
        options: ['saturated vapour at 300 °C', 'wet steam inside the dome', 'compressed liquid', 'exactly at 300 °C because h is conserved', 'superheated — u₂ = 3051.7 exceeds u_g = 2582.8, and IF97 prices T₂ ≈ 456.6 °C'],
        answer: 4,
        explain: 'The fill law gives u₂ = h_line = 3051.7; the region test compares against u_g = 2582.8 at 1 MPa — the stored internal energy sits far above the dome’s edge, so the tank ends superheated, and the IF97 inversion prices the final temperature at 456.6 °C (156.6 K above the line). The region test BEFORE naming the state is the habit the question rewards.',
      },
      {
        q: 'A rigid adiabatic tank of air at 300 K blows down from 300 kPa to 150 kPa. The remaining gas’s temperature is',
        options: ['300 K — nothing heated or cooled it', '246.1 K — the blowdown law T₂/T₁ = (m₂/m₁)^(γ−1) with m₂/m₁ = 0.609', '150 K — temperature tracks pressure in a rigid tank', '420 K — filling heats, so emptying heats', '273 K — exactly the freezing point by coincidence'],
        answer: 1,
        explain: 'Rigid + adiabatic + ideal gas gives T₂/T₁ = (m₂/m₁)^(γ−1), and the state door folds the pressure ratio in: m₂/m₁ = (P₂/P₁)^(1/γ) = 0.5^(1/1.4) = 0.6094, so T₂ = 300 × 0.6094^0.4 = 246.1 K. The tank pays each escaping kilogram’s enthalpy premium (cp vs cv) out of its own store — that is the cooling.',
      },
      {
        q: 'A tank holding 1.1614 kg of air at 100 kPa, 300 K is charged from a 1 MPa, 300 K line to the line pressure. The final state (m₂, T₂) is',
        options: ['8.63 kg at 300 K — the line sets the temperature', '1.16 kg at 420 K — the tank barely fills', '10 kg at 350 K — guessed from the ratios', '8.63 kg at 403.8 K — hotter than the line, cooler than the empty-fill 420 K', 'impossible — the pressure cannot reach the line’s without heating'],
        answer: 3,
        explain: 'The two ledgers with the ideal-gas door solve by iteration: m₂ = P₂V/(RT₂) = 8.6293 kg and m₂cvT₂ = m₁cvT₁ + (m₂−m₁)cpT_line give T₂ = 403.8 K. Hotter than the line (the porter’s fee) but cooler than 420 K (the initial cool gas dilutes the arriving heat). The mass multiplied 7.4-fold while the temperature climbed a third.',
      },
      {
        q: 'The flow-work porter’s fee on the 1 MPa, 300 °C steam line (h = 3051.7, u = 2793.7) is',
        options: ['zero — h and u are the same for steam', '258.0 kJ/kg — and it is exactly why the filled tank ends superheated', '3051.7 kJ/kg — the whole carry is the fee', '2793.7 kJ/kg — u is the fee', '−258.0 kJ/kg — the tank pays the line'],
        answer: 1,
        explain: 'The fee is pv = h − u = 3051.7 − 2793.7 = 258.0 kJ/kg, 8.5% of the carry. On filling, the fee lands in the tank as extra internal energy — which is exactly the u₂ = 3051.7 that the region test found superheated. The same fee, paid in reverse during blowdown, is why the emptying tank cools.',
      },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'State the two general balances for an unsteady control volume and name the terms the steady craft retired.',
          solution: [
            'Sol. Split: the two ledgers, then the woken terms.',
            'Take the mass ledger: dm_cv/dt = Σm·in − Σm·out — the inventory term is the news.',
            'Now, the energy ledger: d(mu)_cv/dt = Q· − W· + Σm·in(h + ke + pe) − Σm·out(h + ke + pe).',
            'So, what woke: the d/dt inventory terms (zero in steady craft) and the possibility of time-varying door states.',
            'Hence the steady lesson was the special case dm/dt = d(mu)/dt = 0 — this lesson’s craft is integrating the general pair.',
          ],
          answer: 'dm/dt = m·in − m·out and d(mu)/dt = Q· − W· + Σm·h·carries — the inventory terms wake',
        },
        {
          q: 'Air at 300 K fills an evacuated tank through an adiabatic valve. Compute the final temperature for air (γ = 1.4) and name the fee that pays for it.',
          solution: [
            'Sol. Split: the fill law, then the arithmetic.',
            'Take the law: u₂ = h_line → cv·T₂ = cp·T_line → T₂ = γ·T_line.',
            'Now, the arithmetic: T₂ = 1.4 × 300 = 420 K = 146.9 °C.',
            'So, the fee: the flow work pv the line spent pushing each kilogram across the valve — banked in the tank as internal energy.',
            'Hence 420 K from a 300 K line, no burner anywhere — the porter’s fee is the furnace’s fuel.',
          ],
          answer: 'T₂ = 420 K (146.9 °C) — paid by the flow-work fee pv',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'A 1 MPa, 300 °C steam line (h = 3051.7 kJ/kg) fills an evacuated tank. Run the region test and price the final temperature (u_g@1MPa = 2582.8; IF97 for the inversion).',
          solution: [
            'Sol. Split: the law, the region test, then the number.',
            'Take the law: u₂ = h_line = 3051.7 kJ/kg.',
            'Now, the region test: saturated vapour at 1 MPa stores u_g = 2582.8 — 3051.7 sits far above the dome’s edge.',
            'So, the verdict: superheated; the IF97 inversion (P = 1 MPa, u = 3051.7) prices T₂ = 456.6 °C.',
            'Hence the fill superheated the steam by 156.6 K over its own line — the same law, a different table book.',
          ],
          answer: 'superheated final at T₂ = 456.6 °C (+156.6 K over the line)',
          figures: [{ caption: 'The steam-fill verdict board: the line state, the fill law, the region test against u_g, and the 456.6 °C final — the region test before the number, every time', svg: s4CSolSteam() }],
        },
        {
          q: 'An air tank at 300 K blows down from 400 kPa to 100 kPa. Find m₂/m₁ and the final temperature.',
          solution: [
            'Sol. Split: the pressure folds into mass, then the power law.',
            'Take the state door: m₂/m₁ = (P₂/P₁)^(1/γ) = 0.25^(1/1.4) = 0.25^0.7143.',
            'Now, the arithmetic: 0.25^0.7143 = e^(0.7143 × ln 0.25) = e^(0.7143 × −1.3863) = e^(−0.9902) = 0.3715.',
            'So, 62.85% of the mass left; the power law prices the temperature: T₂ = 300 × 0.25^0.2857 = 300 × 0.6729 = 201.9 K.',
            'Hence the tank cools 98.1 K on a quarter-pressure blowdown — the paper verdict is cryogenic; real air would condense (the honest caveat).',
          ],
          answer: 'm₂/m₁ = 0.3715; T₂ = 201.9 K (ideal-gas verdict, condensation caveat named)',
        },
        {
          q: 'A rigid tank holds 2 kg of air at 320 K and is charged adiabatically with 3 kg more from a 300 K line (h_line = 300.2 kJ/kg, cv = 0.718). Find the final temperature.',
          solution: [
            'Sol. Split: one energy ledger, one unknown — algebra closes it.',
            'Take the ledger: m₂u₂ = m₁u₁ + m_in·h_line → (2 + 3) × 0.718 × T₂ = 2 × 0.718 × 320 + 3 × 300.2.',
            'Now, the left: 5 × 0.718 = 3.59; the right: 2 × 0.718 × 320 = 459.52 plus 900.6 = 1360.12.',
            'So, T₂ = 1360.12/3.59 = 378.9 K.',
            'Hence 378.9 K — hotter than the 300 K line (the fee) and hotter than the 320 K start (the fee again on 3 fresh kilograms), and the arithmetic was one division.',
          ],
          answer: 'T₂ = 378.9 K',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'A 1 m³ rigid adiabatic tank holds air at 100 kPa, 300 K and is charged from a 1 MPa, 300 K line until the pressures equalize. Set up the two ledgers plus the state door and solve for (m₂, T₂) by iteration.',
          solution: [
            'Sol. Split: three lines, two unknowns, one iteration.',
            'Take the ledgers: mass m₂ = 1.1614 + m_in; energy m₂ × 0.718 × T₂ = 1.1614 × 0.718 × 300 + m_in × 1.005 × 300.',
            'Now, the state door: m₂ = 1000 × 1/(0.287 × T₂) — pressure, volume and temperature tied at the end state.',
            'So, substitute and iterate: guessing T₂, compute m₂ from the door, feed the energy ledger back — bisection lands T₂ = 403.8 K, m₂ = 8.6293 kg.',
            'Then the check: the ledger reads 8.6293 × 0.718 × 403.8 = 2502.6 against 1.1614 × 0.718 × 300 + 7.4679 × 1.005 × 300 = 250.3 + 2251.6 = 2501.9 — closed within the rounding.',
            'Hence 8.63 kg at 403.8 K: hotter than the line (the fee), cooler than 420 K (the dilution), the iteration honest.',
          ],
          answer: 'm₂ = 8.6293 kg, T₂ = 403.8 K (130.6 °C)',
          figures: [{ caption: 'The charging census: 1.16 kg at 300 K becomes 8.63 kg at 403.8 K, the 7.47 kg of inflow arrow marked, and the ledger line closed within the rounding', svg: s4CSolCharging() }],
        },
        {
          q: 'A 0.5 m³ tank of air at 500 kPa, 350 K is vented to 100 kPa through an adiabatic valve. Find the mass vented and the final temperature (R = 0.287).',
          solution: [
            'Sol. Split: the pressure folds into mass; the power law prices T.',
            'Take the initial mass: m₁ = 500 × 0.5/(0.287 × 350) = 2.4888 kg.',
            'Now, the mass ratio: m₂/m₁ = (100/500)^(1/1.4) = 0.2^0.7143 = e^(0.7143 × −1.6094) = e^(−1.1495) = 0.3166.',
            'So, m₂ = 0.7880 kg — 1.7008 kg vented — and T₂ = 350 × 0.2^0.2857 = 350 × 0.6314 = 221.0 K.',
            'Hence 1.70 kg of air left through the valve and the tank fell 129.0 K — the escape premium paid in full.',
          ],
          answer: 'vented 1.7008 kg (m₂ = 0.7880); T₂ = 221.0 K',
        },
        {
          q: 'A tank is charged with heat added: 1 m³ evacuated, filled with air from a 300 K line while an electric heater dumps 200 kJ into the tank during the fill. Find the final temperature (cv = 0.718, cp = 1.005).',
          solution: [
            'Sol. Split: the fill law grows a heat term.',
            'Take the ledger: m₂u₂ = 0 + m_in·h_line + Q_in (the empty start, the heater inside the volume).',
            'Now, the state door: m₂ = P₂V/(RT₂) — but no final pressure is given, so the mass is the second unknown... unless the fill is defined by the LINE: the standard version charges until P₂ = P_line.',
            'So, iterate: T₂ from cv·T₂ = (m_in/m₂)·cp·T_line + Q/(m₂·cv): with P₂ = 1 MPa, m₂ = 8.6293 kg, u₂ = (7.4679 × 1.005 × 300 + 200)/8.6293 = (2251.6 + 200)/8.6293 = 284.0 kJ/kg.',
            'Then T₂ = 284.0/0.718 = 395.6 K.',
            'Hence the heater lifted the empty-fill state’s energy — at 1 MPa the tank reads 395.6 K, and the method is the same three lines with a heat term.',
          ],
          answer: 'T₂ = 395.6 K at P₂ = 1 MPa (the 200 kJ banked across 8.63 kg)',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Explain in full sentences why an evacuated tank filled with air ends HOTTER than the supply line, while a tank blowing down ends COLDER than its start — and show both are the same fee with opposite signs.',
          solution: [
            'Sol. Split: one porter, two directions.',
            'Take the fill: the line’s stream pushes each entering kilogram across the valve, spending pv per kilogram; the tank therefore stores h_line, whose pv share lands as extra internal energy — T₂ = γ·T_line.',
            'Now, the blowdown: each ESCAPING kilogram must be pushed out of the tank into the valve, and the push comes from the gas that stays behind — the tank pays cp·T per departing kilogram while its own store is cv·T.',
            'So, the same fee with opposite signs: entering, the fee is a gift the tank banks; leaving, the fee is a tax the tank pays — the premium between cp and cv times temperature.',
            'Hence the symmetry: fill heats (T₂ = γ·T_line), empty cools (T₂/T₁ = (m₂/m₁)^(γ−1)) — both are the flow-work porter’s fee, and neither is optional.',
          ],
          answer: 'the porter’s fee: banked on fill (420 K from 300 K), taxed on blowdown (246.1 K) — same pv premium, opposite signs',
          figures: [{ caption: 'The escape ledger: the tank stores cv·T while each departing kilogram carries cp·T through the valve — the 1/1.4 premium is the tax that cools the tank along the power law', svg: s4CSolEscape() }],
        },
        {
          q: 'A rigid adiabatic tank initially evacuated is charged with steam until the tank pressure reaches 1 MPa. If the line state is 2 MPa, 350 °C (h_line = 3137.1 kJ/kg, IF97; u_g@1MPa = 2582.8), run the fill law and the region test, and price the final temperature by IF97 inversion.',
          solution: [
            'Sol. Split: the law, the test, the inversion — the steam version’s three moves.',
            'Take the law: u₂ = h_line = 3137.1 kJ/kg (the valve’s isenthalpic door hands the tank the line’s h).',
            'Now, the region test: u_g at 1 MPa is 2582.8 — the stored energy sits 554.3 above the dome edge.',
            'So, superheated; the IF97 inversion (P = 1 MPa, u = 3137.1) prices T₂ = 602.0 °C.',
            'Hence a 2 MPa, 350 °C line fills the 1 MPa tank to 602 °C — the deeper the drop, the bigger the banked fee; the region test came first, as always.',
          ],
          answer: 'u₂ = 3137.1 kJ/kg; superheated; T₂ = 602.0 °C',
        },
        {
          q: 'A well-stirred tank of water (m₁ = 50 kg at 20 °C) receives 20 kg of saturated steam at 100 kPa (hg = 2674.9) which condenses fully; the tank is adiabatic and rigid. Find the final temperature (liquid water cv ≈ 4.18 kJ/kg·K).',
          solution: [
            'Sol. Split: the unsteady ledger in the liquid book.',
            'Take the energy ledger: m₂u₂ ≈ m₁·cv·T₁ + m_in·hg — the entering steam carries its full door enthalpy, and condensation releases it into the liquid.',
            'Now, the arithmetic: 70 × 4.18 × T₂ = 50 × 4.18 × 20 + 20 × 2674.9 → 292.6 T₂ = 4180 + 53 498 = 57 678.',
            'So, T₂ = 197.1 °C.',
            'Hence 197.1 °C — the steam’s latent carry (20 kg × 2674.9) dwarfs the water’s own store; the honest caveat: at 197 °C the tank pressure is above atmospheric (the saturation pressure), so the vessel must be rated for it.',
          ],
          answer: 'T₂ = 197.1 °C (vessel pressure caveat named)',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'A tank holds air at 1 MPa, 300 K (V = 1 m³) and discharges through a turbine (not a valve) until empty to 100 kPa, the turbine extracting the escape enthalpy’s full shaft value. Contrast the tank’s final temperature with the valve case and explain the energy book.',
          solution: [
            'Sol. Split: the door changed; the ledger grows a work term.',
            'Take the valve case for reference: the escape crosses at the tank state with h thrown away in the valve — T₂/T₁ = (m₂/m₁)^(γ−1), ending 246.1 K at the half-pressure point.',
            'Now, the turbine case: the escape’s enthalpy is EXTRACTED as shaft work, so the tank pays the same carry but receives work credit — d(mu) = −m·out·h − W·out.',
            'So, with the carry extracted adiabatically and reversibly the tank tracks an isentropic-style walk and cools FASTER than the valve case (each departing kilogram takes its full premium as organized work, not disorder).',
            'Hence the honest book: same carry, different destination — valve to disorder, turbine to shaft — and the tank’s temperature falls further when the escape is worked rather than wasted.',
          ],
          answer: 'the turbine case cools faster — the escape’s enthalpy premium leaves as shaft work instead of disorder',
        },
        {
          q: 'Two-stage thought audit: a 1 m³ evacuated tank is first charged from a 300 K line to 500 kPa, then topped from a second 300 K line to 1 MPa. Compute both stage-end temperatures and the final mass, and verify the whole equals the single 1 MPa charge of the text.',
          solution: [
            'Sol. Split: stage the fills; check the composition law.',
            'Take stage 1 (empty → 500 kPa): m_a = 500/(0.287 × 420) = 4.1482 kg at T_a = 420 K (the γ law), storing u_a = 0.718 × 420 = 301.56 kJ/kg.',
            'Now, stage 2 (top to 1 MPa): the ledgers give m_b × 0.718 × T_b = 4.1482 × 301.56 + (m_b − 4.1482) × 1.005 × 300 with m_b = 1000/(0.287 T_b); bisection lands T_b = 403.8 K, m_b = 8.6293 kg.',
            'So, the final state EQUALS the single-stage charge: 8.63 kg at 403.8 K — because the energy ledger is path-independent once both lines share the state.',
            'Hence the audit passes: staging changed nothing (both lines identical), which is exactly the check that the ledgers, not the route, decide the end state.',
          ],
          answer: 'stage 1: 420 K, 4.148 kg; final: 403.8 K, 8.6293 kg — identical to the single charge (path-independence)',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Boundary audit: the uniform-state approximation was used for blowdown, yet the tank’s contents cannot be uniform near the valve (the escaping gas accelerates locally). Argue when the approximation is honest, quantify its failure mode for a small tank with a large valve, and name the model class that replaces it.',
          solution: [
            'Sol. Split: the assumption, its limits, its successor.',
            'Take the honest regime: valve flow areas far smaller than the tank’s, discharge slow enough that pressure waves wash through the volume many times per net mass-fraction change — the tank equilibrates internally faster than it empties.',
            'Now, the failure mode: a large valve on a small tank discharges through strong gradients; the “one T” claim breaks near the orifice, and the uniform-state T overestimates the bulk cooling rate early (the near-valve gas leaves hotter than the bulk average).',
            'So, the quantification: the error scales with the ratio of orifice area to tank cross-section and with the discharge Mach band; at m· area ratios under a few percent the uniform verdicts (0.6094 mass, 246.1 K) hold to exam precision.',
            'Hence the successor: distributed models — the gas-dynamics equations with a moving boundary (the compressible-outflow problem) — same balances, no uniformity strike; this lesson’s law is their well-stirred limit.',
          ],
          answer: 'honest at small orifice/tank area ratios; fails near the valve for large valves; replaced by distributed gas-dynamics models',
        },
        {
          q: 'Design door: an air receiver must deliver 0.1 kg/s for 600 s while staying above 200 kPa (usable floor), adiabatic, starting at 1 MPa, 300 K (V = 1 m³). Using the blowdown law, find the deliverable mass above the floor and compare with the isothermal-wall practice, stating the honest design margin.',
          solution: [
            'Sol. Split: the floor folds into mass, the law prices the deliverable.',
            'Take the initial mass: m₁ = 1000 × 1/(0.287 × 300) = 11.614 kg. The floor folds in through the mass ratio: m_floor/m₁ = (P_floor/P₁)^(1/γ) = 0.2^0.7143 = 0.3166, so m_floor = 3.6788 kg at T_floor = 300 × 0.2^0.2857 = 189.4 K.',
            'Now, the deliverable above the floor: 11.614 − 3.679 = 7.935 kg — that serves 0.1 kg/s for 7935 s ≈ 132 min.',
            'Then the practice check: real receivers sit in warm rooms and the walls re-heat the gas (isothermal-ish), stretching the usable mass; the adiabatic verdict is the CONSERVATIVE floor.',
            'Hence the design margin: 7.94 kg adiabatic-deliverable, more in practice (the walls re-heat) — and the duty (0.1 kg/s × 600 s = 60 kg) needs a receiver 7.6× larger; the adiabatic law just priced the tank floor honestly.',
          ],
          answer: '7.94 kg deliverable adiabatically (132 min at 0.1 kg/s); the 60 kg duty needs a 7.6× larger receiver — walls help, but the law prices the floor',
        },
      ] },
    ] },
    { kind: 'formula', name: 'The general unsteady balances', latex: '\\frac{dm_{cv}}{dt} = \\sum \\dot{m}_{in} - \\sum \\dot{m}_{out},\\quad \\frac{d(mu)_{cv}}{dt} = \\dot{Q} - \\dot{W} + \\sum \\dot{m}_{in} h_{in} - \\sum \\dot{m}_{out} h_{out}', note: 'the inventory terms wake; door carries stay enthalpies' },
    { kind: 'formula', name: 'The charging ledger', latex: 'm_2 u_2 = m_1 u_1 + m_{in}\\,h_{line}', note: 'rigid + adiabatic + no shaft; 1.16 kg → 8.63 kg at 403.8 K on the 1 m³ register' },
    { kind: 'formula', name: 'The evacuated fill law', latex: 'u_2 = h_{line}', note: 'steam 1 MPa 300 °C line → superheated final T₂ = 456.6 °C (u_g = 2582.8 named)' },
    { kind: 'formula', name: 'The ideal-gas fill temperature', latex: 'T_2 = \\gamma\\,T_{line}', note: 'air: 1.4 × 300 = 420 K — the flow-work fee banked' },
    { kind: 'formula', name: 'The blowdown power law', latex: '\\frac{T_2}{T_1} = \\left(\\frac{m_2}{m_1}\\right)^{\\gamma - 1},\\quad \\frac{m_2}{m_1} = \\left(\\frac{P_2}{P_1}\\right)^{1/\\gamma}', note: '300 → 150 kPa from 300 K: m₂/m₁ = 0.6094, T₂ = 246.1 K' },
    { kind: 'formula', name: 'The escape premium', latex: 'h_{out} - u_{tank} = (c_p - c_v)\\,T = R\\,T', note: 'each departing kilogram takes R·T more than the tank’s store — the cooling, one line long' },
  ],
}

export const lessonTherm4D: Lesson = {
  id: 'therm-compressors-intercooling',
  number: '4.4',
  title: 'Compressors and Intercooling',
  concepts: [
    'the compressor census', 'isentropic compression work',
    'the isothermal benchmark', 'two-stage compression',
    'perfect intercooling', 'the geometric-mean optimum',
    'isentropic efficiency', 'the pump contrast',
  ],
  objectives: [
    'price single-stage isentropic compression from the ideal-gas relations and read the P-v band honestly',
    'derive the two-stage work with perfect intercooling and locate the geometric-mean optimum',
    'quantify the intercooler’s duty and the saving it buys at the pinned register',
    'apply isentropic efficiency and trace its exit-temperature consequence',
    'explain the pump-versus-compressor contrast with the v·ΔP honesty and connect the chapter’s porter-fee arc',
  ],
  prerequisites: ['therm-steady-flow-device-census', 'therm-unsteady-filling-emptying'],
  sources: ['gate2026-me-syllabus', 'fe-mechanical-specs', 'cengel-boles-toc'],
  blocks: [
    { kind: 'heading', text: 'The Device That Pays for Everything' },
    { kind: 'para', text: 'The chapter closes on the machine that fills every receiver, feeds every gas loop, and charges every tank of lesson 4.3: the compressor. Lesson 4.1 put it on the census board as a work device — shaft work in, enthalpy rise out, adiabatic by honest insulation — and priced a small one (0.3 kg/s, 48.4 kW). Now the census earns its numbers. The compressor is the GATE Applications line’s own named device, the single largest steady work consumer in most plants, and the honest answer to the question this chapter has been circling since the porter’s fee: what does pushing gas uphill in pressure actually cost? The answer depends on the path, and the path is a design choice — which is precisely what makes compressors interesting and examiners generous.' },
    { kind: 'para', text: 'Three ideal paths can lift air from 100 kPa and 300 K to 800 kPa, and they define the design space. The **isothermal** path compresses slowly in perfect thermal contact, throwing away exactly the heat of compression as it appears; it is the theoretical floor at R·T·ln(r) = 0.287 × 300 × ln 8 = 179.04 kJ/kg. The **isentropic (adiabatic reversible)** path compresses fast in perfect insulation, keeping every joule as the gas’s own temperature climb: T₂ = T₁·r^((γ−1)/γ) = 300 × 8^(2/7) = 543.43 K, and the work is cp(T₂ − T₁) = 1.005 × 243.43 = 244.65 kJ/kg. The **actual** path does worse than both — friction, turbulence and real valve losses add their toll, and the isentropic efficiency ladder prices them later in this lesson. The work is the area under the path on the P-v diagram; the three curves nest, and the band between the floor and the ceiling is the whole art of compressor design.' },
    { kind: 'figure', svg: therm4DFig1(), caption: 'One pressure job, three bills: the isothermal path hugs the floor at 179.04 kJ/kg, the isentropic path climbs to 244.65, and the actual machine pays more still. The work is the area under the path — the band between floor and ceiling is the design space.' },
    { kind: 'callout', tone: 'definition', title: 'Isentropic compression work (ideal gas)', text: 'For a steady adiabatic reversible compressor handling an ideal gas: w_s = cp·T₁[(P₂/P₁)^((γ−1)/γ) − 1]. The exponent a = (γ−1)/γ is 2/7 ≈ 0.2857 for air (γ = 1.4). Exit temperature: T₂ = T₁·(P₂/P₁)^a. On the pinned register (100 kPa, 300 K → 800 kPa): T₂s = 543.43 K and w_s = 244.65 kJ/kg. The isentropic ideal is ch.6’s named property; here the relations are carried, not derived.' },
    { kind: 'para', text: 'Why the isothermal path is cheaper is the porter’s fee wearing its work clothes. Compression squeezes each kilogram into less volume, and the P·v product — the flow work this chapter has tracked since lesson 4.1 — climbs with it; the gas also warms as the work lands in it, and a warmer gas occupies more volume and resists the piston more. Cooling the gas as you compress it (the isothermal path) shrinks that resistance at every step; insulating it (the isentropic path) lets the temperature climb do its worst. The 65.61 kJ/kg gap between 179.04 and 244.65 is exactly the price of NOT being able to remove the heat — and that price is what the intercooler exists to claw back.' },
    { kind: 'para', text: 'The two paths deserve one deeper sentence each, because the exam asks for the reasoning and not just the formula. The isentropic path’s temperature climb is the same physics the blowdown law priced in lesson 4.3: compression does flow work on the gas, and with no heat door the work lands wholly as internal energy — cv per kelvin per kilogram — which is why the adiabatic bill tracks the temperature climb exactly. The isothermal path instead keeps the gas at T₁ by renting the boundary as a heat door, rejecting each increment of compression heat the moment it appears; the gas never warms, never gains the resisting volume, and the accumulated bill is the log-shaped integral R·T·ln(r). The whole design question of this lesson is: how much of the isothermal discount can finite hardware buy back? And the honest answer has a number — the intercooler’s 36.07 kJ/kg dividend on our register, roughly half the 65.61 gap on one staging step.' },
    { kind: 'para', text: 'The staging arithmetic also explains a hardware habit the exam never names but the plant floor lives by: why industrial compressors come in frame sizes with odd-looking stage pressure plates. The plates are the sqrt rule’s offspring — a 100 → 900 kPa two-stage machine stages at 300 kPa (sqrt of 90000), a 101.325 → 2500 kPair machine stages near 503 — and the plates’ slight asymmetries are the efficiency corrections of the L5 exercise landing in metal. When you meet a nameplate with a mid-pressure stage port, you are reading this lesson’s optimum cast in iron.' },
    { kind: 'para', text: 'The staging idea generalizes, and its generalization is the design lesson examiners set as the L4/L5 finale. Three stages with perfect intercooling from 100 kPa to 2700 kPa split the overall ratio 27 into three equal ratios of 3 — the geometric-mean rule generalized to n stages is per-stage ratio r^(1/n) — and the total work falls again: 333.52 kJ/kg against a hypothetical single stage’s 471.62, a 29.3% saving. Each added stage buys less than the last (the U-curve flattens), which is why real plants stop at two to five stages: the marginal dividend shrinks while the hardware, the coolant loops and the pressure drops multiply. The optimal design is the one where the next stage’s saving stops paying for the next intercooler — an economics verdict dressed in thermodynamics, and exactly the kind of honest bookkeeping this chapter has priced throughout.' },
    { kind: 'table', caption: 'The compression register — one pressure job (100 kPa, 300 K → 800 kPa, air), four books (works in kJ/kg; the actual row at η = 0.80)', head: ['Path', 'Work', 'Exit T', 'The physics'], rows: [
      ['Isothermal (the floor)', '179.04', '300 K', 'heat rejected as it appears; R·T·ln r'],
      ['Two-stage + perfect intercooling', '208.58', '403.8 K per stage', 'equal ratios at π = 282.84 kPa; duty 104.29'],
      ['Single-stage isentropic', '244.65', '543.43 K', 'the heat retained; T₂ = T₁·r^(2/7)'],
      ['Single-stage actual (η = 0.80)', '305.81', '604.29 K', 'the irreversibility tax lands in the gas'],
      ['Pump, water, 100 → 1000 kPa', '0.9', '≈ 300 K', 'v·ΔP — the specific volume decides the bill'],
    ] },
    { kind: 'callout', tone: 'insight', title: 'Real machines cannot have either ideal', text: 'The isothermal ideal wants infinitely slow compression in perfect thermal contact; the isentropic ideal wants perfectly insulated, frictionless speed. Real compressors live in between: fast enough to be useful, warm enough to need cooling. The two-stage design with intercooling is engineering’s honest compromise — do the job in halves, throw away the heat of the first half, and buy back most of the isothermal discount. The pinned register prices the compromise: 208.58 against the 244.65 single-stage bill, a 14.74% dividend.' },

    { kind: 'heading', text: 'The Two-Stage Design and Its Optimum' },
    { kind: 'para', text: 'The two-stage rig is simple to state and beautiful to optimize. Compress from P₁ = 100 kPa to an intermediate pressure π, then pass the hot exit through an **intercooler** — a heat exchanger in the lesson-4.1 census — that returns the gas to the inlet temperature T₁ before the second stage compresses from π to P₂ = 800 kPa. With perfect intercooling and equal pressure ratios in both stages, each stage does cp·T₁·(π_stage^a − 1), and the total is the sum. The stage pressure is the free variable, and the optimum turns out to be the **geometric mean**: π = sqrt(P₁·P₂) = sqrt(100 × 800) = 282.84 kPa — equal ratios, equal stage works, and the total work curve’s exact minimum.' },
    { kind: 'derivation', title: 'The two-stage work and the geometric-mean optimum', statement: 'Two stages with perfect intercooling back to T₁; find the total work and the π that minimizes it.', steps: [
      { label: 'Write each stage’s work', explanation: 'With equal ratios both stages share the same form; the intercooler guarantees both start at T₁.', formula: 'w = c_p T_1\\left[\\left(\\frac{\\pi}{P_1}\\right)^a - 1\\right] + c_p T_1\\left[\\left(\\frac{P_2}{\\pi}\\right)^a - 1\\right]' },
      { label: 'Differentiate in π', explanation: 'Only the π terms vary: d/dπ of (π/P₁)^a is (a/π)(π/P₁)^a, and d/dπ of (P₂/π)^a is −(a/π)(P₂/π)^a.', formula: '\\frac{dw}{d\\pi} = \\frac{c_p T_1 a}{\\pi}\\left[\\left(\\frac{\\pi}{P_1}\\right)^a - \\left(\\frac{P_2}{\\pi}\\right)^a\\right]' },
      { label: 'Set the derivative to zero', explanation: 'The bracket vanishes when the two ratios match: π/P₁ = P₂/π, which is the geometric mean.', formula: '\\pi = \\sqrt{P_1 P_2}' },
      { label: 'Price the optimum', explanation: 'At π = sqrt(100 × 800) = 282.84 kPa each stage has ratio 2.8284 and does 1.005 × 300 × 0.3459 = 104.29 kJ/kg; the total is 208.58, saving 36.07 (14.74%) against the single stage.', formula: 'w_{min} = 2\\,c_p T_1\\left[\\left(\\tfrac{P_2}{P_1}\\right)^{a/2} - 1\\right] = 208.58 \\;\\mathrm{kJ/kg}' },
    ], result: '$\\pi = \\sqrt{P_1 P_2}$ and $w = 208.58$ kJ/kg — equal ratios, equal works, the U-curve’s floor' },
    { kind: 'figure', svg: therm4DFig2(), caption: 'The two-stage rig: stage one to 282.8 kPa (exit 403.8 K), the intercooler back to 300 K at 104.29 kW of duty, stage two to 800 kPa. The savings band prices the total at 208.58 kJ/kg — the 14.74% dividend.' },
    { kind: 'para', text: 'The optimum deserves its honest arithmetic. At π = 282.84 kPa the stage ratio is 2.8284, and 2.8284^(2/7) = 1.3459: each stage spends 1.005 × 300 × 0.3459 = 104.29 kJ/kg, so the total is 208.58. The intercooler’s bill for the service: the stage-one exit sits at 300 × 1.3459 = 403.77 K, and stripping it back to 300 K costs cp × 103.77 = 104.29 kJ/kg of cooling duty — 104.29 kW at our 1 kg/s register. The dividend-and-fee symmetry is the lesson’s quiet elegance: the intercooler charges 104.29 kW of low-grade heat-rejection duty to save 36.07 kJ/kg of high-grade shaft work, and every plant accountant signs that trade. And the optimum is sharp enough to matter: an uneven choice like π = 400 kPa spends 1.005 × 300 × [(1.4860 − 1) + (1.2190 − 1)] = 212.56 kJ/kg — 3.98 worse than the optimum, for zero extra hardware. The sqrt earns its name.' },
    { kind: 'para', text: 'A worked pass at the optimum makes the numbers breathe, because the sqrt pressure is easier to trust once seen. At π = 282.84 kPa each stage faces ratio 2.8284; the exponent delivers 2.8284^(2/7) = 1.3459, so each stage spends 1.005 × 300 × 0.3459 = 104.29 kJ/kg and the pair spends 208.58. Nudge the stage pressure to 400 kPa and the ratios split into 4 and 2 — the stage works split into 146.52 and 66.03, a lopsided pair summing 212.56. The lesson is legible in the two pairs: the heavy first stage’s extra bill (42.23 over its share) is trimmed only to 39.67 by the light second stage, and the imbalance tax is the difference. Equal ratios are not a convention; they are the U-curve’s floor, sharp enough that a 40% stage-pressure miss costs real kilojoules.' },
    { kind: 'figure', svg: therm4DFig3(), caption: 'The U-curve: total two-stage work against the intermediate pressure, floored at π = 282.8 kPa with 208.58 kJ/kg. The uneven π = 400 sits at 212.56 — 3.98 kJ/kg worse for nothing. Equal ratios are the optimum.' },
    { kind: 'para', text: 'The intercooler itself is lesson 4.1’s census wearing this lesson’s numbers, and the cross-reference is worth drawing explicitly because the exam sets it as a chained pair. The intercooler is a heat exchanger: no shaft, no external heat, two streams whose ledger must close. On the pinned register it cools 1 kg/s of air from 403.77 K to 300 K, so its duty is 104.29 kW — and the cooling water receiving it warms by duty/(m·w·cp) on its own door, exactly the two-stream arithmetic of lesson 4.1’s exercises. Nothing new is needed; the chapter’s first lesson simply shows up to work on the chapter’s last. When the exam chains devices — a compressor, its intercooler, then a receiver filling at lesson 4.3’s law — the honest solve is a chain of ledgers, each door handing its exit state to the next device’s inlet. The bookkeeping never changes shape; only the device names do.' },
    { kind: 'callout', tone: 'warn', title: 'Caution: perfect intercooling is the model’s name, not the hardware’s', text: 'The 208.58 register assumes the intercooler returns the gas to exactly T₁ — “perfect” intercooling. Real intercoolers approach it within a few kelvin at real coolant flow, and real stages share work unevenly when their efficiencies differ. The design margin: stage at the geometric mean, size the coolant for the 104.29 kW duty with margin, and let the isentropic-efficiency ladder of the next section price the residuals. Never quote 208.58 as a plant number without naming the assumptions — the model’s name is a contract, not a measurement.' },

    { kind: 'heading', text: 'The Efficiency Ladder and the Pump Contrast' },
    { kind: 'para', text: 'Real machines pay a third bill, and the **isentropic efficiency** prices it. Defined as the ideal work divided by the actual work for the same pressure job — η_C = w_s/w_a — it says how much of the irreversibility tax the machine avoids. Our register at η_C = 0.80: the actual work is w_a = 244.65/0.80 = 305.81 kJ/kg, and the actual exit climbs to T₂a = 300 + w_a/cp = 300 + 304.29 = 604.29 K. Read the ladder whole: the isothermal floor 179.04, the two-stage ideal 208.58, the single-stage isentropic 244.65, the actual single stage 305.81 — and the actual machine’s hot exit is a second bill, because 604 K air must be cooled before storage or use, spending the lesson-4.1 heat-exchanger duty to do it. Efficiency, exit temperature and cooling load are one story priced in three books.' },
    { kind: 'figure', svg: therm4DFig4(), caption: 'The efficiency ladder: isothermal 179.04, two-stage intercooled 208.58, single-stage isentropic 244.65, actual at η = 0.80 costing 305.81 kJ/kg with a 604.3 K exit. Every rung is real money — and the hot exit is a second bill.' },
    { kind: 'para', text: 'The pump contrast closes the chapter by closing the loop on lesson 4.1’s census card. Raise water from 100 to 1000 kPa: the work is v·ΔP = 0.001 × 900 = 0.9 kJ/kg — the pump is a footnote. Raise air across the same climb: the isothermal bill alone is R·T·ln(10) = 198.3 kJ/kg, two hundred and twenty times more, and the reason is one number: specific volume. Gases are a thousand times bulkier than liquids, and the work of pushing pressure uphill is paid per unit of volume pushed. This is why the steam plant’s feed pump was a rounding error in lesson 4.1’s ledger chain while this lesson’s compressor owns the budget — and why the gas loops of the power chapters (Brayton, and the compressor’s own refrigeration cousin in chapter 9) spend their money here first. The v-decides honesty is the chapter’s last transferable law.' },
    { kind: 'callout', tone: 'exam', title: 'Where the papers land', text: 'GATE 2026 ME’s Applications line names compressors by name, and its Thermodynamics line prices “calculation of work and heat in various processes” — this lesson is that line’s workhorse register. FE Mechanical prices the same items. The classics: the single-stage price (244.65 kJ/kg and 543.43 K at r = 8), the isothermal floor (179.04), the two-stage optimum (208.58 at the sqrt pressure, with the 104.29 intercooler duty), the efficiency ladder (305.81 and 604.29 K at η = 0.80), and the uneven-stage verdict (212.56 at π = 400). Exam-style throughout: OUR OWN numbers on the pinned constants.' },
    { kind: 'para', text: 'The exit-temperature consequence of the efficiency ladder deserves its own audit line, because it is the number that surprises. The actual machine’s 604.29 K exit is not a rounding artifact of inefficiency — it is 61 K hotter than the ideal’s 543.43 K, and that extra heat is the irreversibility tax made tangible: the friction and turbulence that forced the extra 61.16 kJ/kg of shaft work had nowhere to go but into the gas. Every downstream component now pays for it — the storage tank receives hotter air (and lesson 4.3’s fill law prices what that does to the receiver’s own temperature walk), the intercooler if present grows its duty, and the delivered gas carries more moisture-holding capacity into dryers. Efficiency is never a single number on a datasheet; it is a chain of consequences that begins at the shaft and ends in someone else’s cooling budget.' },
    { kind: 'para', text: 'How the exam disguises the machine, since disguise is half the craft: “a steady-flow compressor takes air at 100 kPa, 300 K and delivers it at 800 kPa” is the single-stage register verbatim; “the compression is cooled to maintain constant temperature” hands you the isothermal floor; “an intercooler returns the air to its inlet temperature between stages” is the perfect-intercooling contract; “the isentropic efficiency is 80%” opens the ladder’s bottom rung. And the follow-ups are always the census: name the path, price the work, trace the exit temperature, size the duty. The chapter trained every one of those moves — this lesson is where they all land at once.' },
    { kind: 'para', text: 'One registry note before the arc closes, because this lane’s mandate is exam coverage and the registry is its map. The GATE Applications line names “compressors” beside the vapour and gas power cycles — and everything this chapter priced is the entry ticket to those cycles: the Brayton loop of chapter 8 is two compressors’ arithmetic wearing a loop, the refrigeration chapters spend their work budget exactly here, and the feedwater heater of lesson 4.2 is the regenerative plant’s opening move. A student who can price the 208.58 register, quote the sqrt optimum, and run the efficiency ladder owns the quantitative core of that entire Applications line. That is the exam-gap lane’s census in one sentence: the rotation brought this book to chapter 4, and chapter 4 closes with the machine the whole shelf pays for.' },
    { kind: 'para', text: 'A final craft note on the constants, because this chapter leaned on them harder than any before: cp = 1.005, cv = 0.718, R = 0.287 and γ = 1.4 for air are the pinned register of lessons 4.1 through 4.4 alike, and every number this chapter shipped — the 557.26 turbine, the 420 K fill, the 246.1 K blowdown, the 208.58 optimum — rides them. They are the dry-air values near room temperature, honest to the fourth digit, and the chapter named their jurisdiction wherever the register ran hot: the 604 K actual exit and the 471 K three-stage single bill are where the temperature-dependence of cp would begin to matter at table precision. Exams live in the constant-cp band; plants check the tables. Knowing which book you are in — the lesson-4.2 habit, generalized — is the last transferable skill this chapter teaches.' },
    { kind: 'para', text: 'And the chapter’s own arc, closed honestly. Lesson 4.1 drew the boundary and built the balance; lesson 4.2 drove it to the throttle’s isenthalpic line and the mixing ledgers; lesson 4.3 woke the inventory terms and priced the porter’s fee in both directions; this lesson returned to steady machines to price the fee’s origin — the compressor that spends shaft work making enthalpy for every downstream device to spend. The porter’s fee is the chapter’s one physics line: banked on filling, taxed on emptying, manufactured here at 305.81 kJ/kg of real work. The next chapter opens the second law — why the isothermal floor is also the quality ceiling, and what disorder costs — and everything this chapter built will be standing there to receive it.' },
    { kind: 'terms', items: [
      { term: 'the three-path band', def: 'isothermal (179.04), isentropic (244.65), actual (more) — the P-v area under each path is the bill for the same 100 → 800 kPa job' },
      { term: 'isentropic compression work', def: 'w_s = cp·T₁[r^((γ−1)/γ) − 1]; at r = 8 from 300 K: T₂s = 543.43 K, w_s = 244.65 kJ/kg for air' },
      { term: 'the isothermal benchmark', def: 'R·T·ln(r) = 179.04 kJ/kg — the theoretical floor that perfect cooling buys; unreachable at finite speed, but the design target' },
      { term: 'two-stage compression', def: 'compress to π, intercool to T₁, compress again — the honest compromise that buys back most of the isothermal discount' },
      { term: 'the geometric-mean optimum', def: 'π = sqrt(P₁P₂) = 282.84 kPa for 100 → 800: equal ratios, equal stage works, the U-curve’s floor at 208.58 kJ/kg' },
      { term: 'perfect intercooling', def: 'the model’s contract that the intercooler returns the gas to T₁ — 104.29 kJ/kg of duty at the pinned register; real hardware approaches it, never equals it' },
      { term: 'isentropic efficiency', def: 'η_C = w_s/w_a — 0.80 turns 244.65 into 305.81 kJ/kg actual and lifts the exit to 604.29 K; efficiency, exit temperature and cooling load are one story' },
      { term: 'the pump contrast', def: 'water 100 → 1000 kPa costs v·ΔP = 0.9 kJ/kg; air costs 198.3 isothermally — 220× — because v decides the pressure-climb bill' },
      { term: 'the porter’s fee origin', def: 'the compressor is where the chapter’s flow-work fee is manufactured: shaft work makes enthalpy for every downstream device to spend' },
      { term: 'stage pressure', def: 'the free variable of multistage design; the sqrt choice is worth 3.98 kJ/kg over the uneven π = 400 — the optimum is sharp enough to matter' },
    ] },
    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'Air (γ = 1.4, cp = 1.005) is compressed isentropically from 100 kPa, 300 K to 800 kPa. The exit temperature is',
        options: ['429 K — the ratio times gamma', '2400 K — the pressure ratio in kelvin', '300 K — isentropic keeps temperature', '543.43 K — T₂ = T₁·r^((γ−1)/γ) with r = 8', '543.43 kJ/kg — temperature and work are the same'],
        answer: 3,
        explain: 'The isentropic ideal-gas relation gives T₂ = T₁·r^((γ−1)/γ) = 300 × 8^(2/7) = 543.43 K. The exponent (γ−1)/γ = 2/7 ≈ 0.2857, not 1 — temperature does not track pressure one-to-one. The work is a separate number (244.65 kJ/kg); 300 K would be the isothermal path’s temperature, not the adiabatic one.',
      },
      {
        q: 'The isothermal work for the same 100 → 800 kPa job at 300 K is',
        options: ['244.65 kJ/kg — the same job, same price', '179.04 kJ/kg — R·T·ln(r), the theoretical floor', '65.61 kJ/kg — the isentropic work minus the temperature rise', '0 — isothermal means no energy input', '208.58 kJ/kg — the two-stage number'],
        answer: 1,
        explain: 'The isothermal ideal-gas work is w = R·T·ln(P₂/P₁) = 0.287 × 300 × ln 8 = 179.04 kJ/kg — the floor of the design space. The isentropic bill (244.65) is 65.61 higher; 208.58 is the two-stage register; and “no energy input” confuses heat rejection with work: the compressor still spends shaft work, it just also throws away the compression heat as it appears.',
      },
      {
        q: 'With perfect intercooling, the optimal intermediate pressure for 100 → 800 kPa two-stage compression is',
        options: ['450 kPa — the arithmetic mean of the two pressures', '800 kPa — stage one does everything', '100 kPa — stage two does everything', 'any value — the total work is independent of the stage pressure', '282.84 kPa — the geometric mean sqrt(100 × 800), equal stage ratios'],
        explain: 'Setting d(w)/dπ = 0 gives π/P₁ = P₂/π, so π = sqrt(P₁P₂) = sqrt(80000) = 282.84 kPa — equal pressure ratios (2.8284 each) and equal stage works. The arithmetic mean (450) is the classic wrong answer; and the U-curve is real: π = 400 costs 212.56 against the optimum’s 208.58.',
        answer: 4,
      },
      {
        q: 'At the optimum with perfect intercooling, the intercooler’s duty per kilogram is',
        options: ['36.07 kJ/kg — the saving it buys', '208.58 kJ/kg — the whole two-stage work', '104.29 kJ/kg — cp × (403.77 − 300), the stage-one heat stripped', '0 — perfect intercooling means no heat flows', '179.04 kJ/kg — the isothermal floor'],
        answer: 2,
        explain: 'The stage-one exit sits at 300 × 1.3459 = 403.77 K; returning it to 300 K costs cp × 103.77 = 104.29 kJ/kg of cooling duty — exactly one stage’s work, which is the design’s elegance. The 36.07 is the shaft-work SAVING the duty purchases, not the duty itself; and heat certainly flows — 104.29 kW of it per kg/s.',
      },
      {
        q: 'A real single-stage machine runs at isentropic efficiency 0.80 on the same job. Its actual work and exit temperature are',
        options: ['195.72 kJ/kg and 434.6 K — efficiency discounts the work', '244.65 kJ/kg and 543.43 K — efficiency does not change the ideal', '179.04 kJ/kg and 300 K — the floor is the actual', '371.3 kJ/kg — the efficiency multiplies the ideal', '305.81 kJ/kg and 604.29 K — the actual work is the ideal divided by η, and the extra work lands as temperature'],
        explain: 'For a compressor, η_C = w_s/w_a, so w_a = 244.65/0.80 = 305.81 kJ/kg — MORE than the ideal, the irreversibility tax. The exit climbs by the actual work: T₂a = 300 + 305.81/1.005 = 604.29 K. The hot exit is the second bill: storage and use both need cooling first. Dividing by η is the compressor’s convention (the turbine’s is the reciprocal story, ch.6’s).',
        answer: 4,
      },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'State the three ideal paths for the same compression job and their work order, with one phrase on why each costs what it does.',
          solution: [
            'Sol. Split: three paths, three books, one order.',
            'Take the isothermal path: R·T·ln(r) — the floor, because the heat of compression is thrown away as it appears.',
            'Now, the isentropic path: cp·T₁(r^a − 1) — higher, because the compression heat stays and makes the gas resist further squeezing.',
            'Then, the actual path: above the isentropic — friction and turbulence add the irreversibility tax.',
            'Hence the order is isothermal 179.04 < isentropic 244.65 < actual 305.81 (at η = 0.80) — the P-v band, read as bills.',
          ],
          answer: 'isothermal 179.04 < isentropic 244.65 < actual 305.81 kJ/kg — heat removal, heat retention, friction',
        },
        {
          q: 'Compute the isentropic exit temperature for air compressed from 300 K at pressure ratio 4 (γ = 1.4).',
          solution: [
            'Sol. Split: the relation, then the number.',
            'Take the relation: T₂ = T₁·r^((γ−1)/γ) = 300 × 4^0.2857.',
            'Now, the arithmetic: 4^0.2857 = e^(0.2857 × ln 4) = e^(0.2857 × 1.3863) = e^(0.3961) = 1.4860.',
            'So, T₂ = 300 × 1.4860 = 445.8 K.',
            'Hence 445.8 K — the exponent 2/7, not 1, is the whole craft of the line.',
          ],
          answer: 'T₂ = 445.8 K',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'A single-stage isentropic compressor takes air from 100 kPa, 300 K to 800 kPa (cp = 1.005, γ = 1.4). Find the exit temperature and the work per kilogram.',
          solution: [
            'Sol. Split: the exit state, then the work line.',
            'Take the exit: T₂ = 300 × 8^(2/7) = 300 × 1.8114 = 543.43 K.',
            'Now, the work: w_s = cp(T₂ − T₁) = 1.005 × 243.43 = 244.65 kJ/kg.',
            'So, the adiabatic census check: no heat struck, no kinetic terms — the work IS the enthalpy climb.',
            'Hence 543.43 K and 244.65 kJ/kg — the single-stage register the rest of the lesson optimizes.',
          ],
          answer: 'T₂s = 543.43 K; w_s = 244.65 kJ/kg',
        },
        {
          q: 'Find the isothermal work for the same job and the gap to the isentropic bill; then state which path a real machine should target and why it cannot reach it.',
          solution: [
            'Sol. Split: the floor, the gap, the honest target.',
            'Take the floor: w_iso = R·T·ln 8 = 0.287 × 300 × 2.0794 = 179.04 kJ/kg.',
            'Now, the gap: 244.65 − 179.04 = 65.61 kJ/kg — the price of the retained compression heat.',
            'So, the target: real machines aim toward the floor by cooling during compression — intercooling between stages, spray cooling, or jackets.',
            'Hence the honesty: the floor wants infinitely slow, perfectly cooled compression — finite machines buy back part of the gap, never all of it.',
          ],
          answer: 'w_iso = 179.04 kJ/kg; the gap is 65.61 kJ/kg — target toward it, reach it never',
        },
        {
          q: 'Two-stage compression of air from 100 kPa, 300 K to 800 kPa with perfect intercooling: find the optimal stage pressure, the stage work, and the total.',
          solution: [
            'Sol. Split: the sqrt, the shared work, the sum.',
            'Take the optimum: π = sqrt(100 × 800) = 282.84 kPa — equal stage ratios of 2.8284.',
            'Now, one stage: 2.8284^(2/7) = 1.3459, so w_stage = 1.005 × 300 × 0.3459 = 104.29 kJ/kg.',
            'So, the total: w = 2 × 104.29 = 208.58 kJ/kg.',
            'Hence 208.58 against the single stage’s 244.65 — the two-stage ideal’s dividend, priced before the duty that buys it.',
          ],
          answer: 'π = 282.84 kPa; w_stage = 104.29; total 208.58 kJ/kg',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'For the two-stage register of exercise L2.3, compute the stage-one exit temperature, the intercooler duty per kilogram, and the saving against the single-stage isentropic bill — as percentages too.',
          solution: [
            'Sol. Split: the hot exit, the duty, the dividend.',
            'Take the stage-one exit: T = 300 × 1.3459 = 403.77 K.',
            'Now, the duty: Q = cp × (403.77 − 300) = 1.005 × 103.77 = 104.29 kJ/kg.',
            'So, the saving: 244.65 − 208.58 = 36.07 kJ/kg — 14.74% of the single-stage bill.',
            'Hence the trade: 104.29 kJ/kg of low-grade heat rejection buys 36.07 kJ/kg of shaft-work saving — the accountant’s trade this design exists to sign.',
          ],
          answer: 'exit 403.77 K; duty 104.29 kJ/kg; saving 36.07 kJ/kg (14.74%)',
          figures: [{ caption: 'The duty strip: the 403.8 K stage-one exit stripped back to 300 K at 104.29 kJ/kg — the price of the 36.07 dividend, drawn as one temperature ledger', svg: s4DSolDuty() }],
        },
        {
          q: 'An uneven two-stage design uses π = 400 kPa on the same job. Compute the total work, compare with the optimum, and explain where the extra cost comes from.',
          solution: [
            'Sol. Split: two unequal ratios, two unequal works, one verdict.',
            'Take stage 1 (100 → 400): 4^0.2857 = 1.4860, so w₁ = 1.005 × 300 × 0.4860 = 146.52 kJ/kg.',
            'Now, stage 2 (400 → 800): 2^0.2857 = 1.2190, so w₂ = 1.005 × 300 × 0.2190 = 66.03 kJ/kg.',
            'So, the total: 212.56 kJ/kg — 3.98 kJ/kg worse than the optimum’s 208.58.',
            'Hence the diagnosis: stage 1 carries a heavier ratio (1.486 vs 1.219) and the U-curve punishes imbalance; equal ratios is the floor, and the extra hardware cost nothing — the sqrt earns its name.',
          ],
          answer: '212.56 kJ/kg — 3.98 worse than the optimum; imbalance is the cost',
        },
        {
          q: 'A real single-stage compressor runs at η_C = 0.80 on the 100 kPa, 300 K → 800 kPa job. Find the actual work, the actual exit temperature, and the extra cooling the exit demands before storage at 300 K.',
          solution: [
            'Sol. Split: the ladder’s bottom rung, then the second bill.',
            'Take the actual work: w_a = w_s/η = 244.65/0.80 = 305.81 kJ/kg.',
            'Now, the exit: T₂a = 300 + 305.81/1.005 = 300 + 304.29 = 604.29 K.',
            'So, the second bill: cooling 604.29 K air back to 300 K costs cp × 304.29 = 305.81 kJ/kg of heat-exchanger duty (lesson 4.1’s ledger).',
            'Hence the honest ladder: 305.81 of shaft work, 305.81 of cooling duty, and a 61.16 kJ/kg excess over the isentropic ideal — the tax, itemized.',
          ],
          answer: 'w_a = 305.81 kJ/kg; T₂a = 604.29 K; the exit demands 305.81 kJ/kg of cooling',
          figures: [{ caption: 'The saving census bars: the four bills for one pressure job — 179.04, 208.58, 244.65, 305.81 — with the two-stage clawback of 36.07 marked; the actual rung’s excess is the irreversibility tax', svg: s4DSolBars() }],
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'A three-stage ideal design compresses air from 100 kPa, 300 K to 2700 kPa with perfect intercooling. Find the optimal stage pressure ratio, one stage’s work, and the total; then compare the per-stage ratio with the two-stage r = 8 job and state the design lesson.',
          solution: [
            'Sol. Split: three equal ratios, one shared work, the design lesson.',
            'Take the overall ratio: 2700/100 = 27, split three ways: each stage 27^(1/3) = 3.',
            'Now, one stage: 3^(2/7) = e^(0.2857 × 1.0986) = e^(0.3139) = 1.36874, so w_stage = 1.005 × 300 × 0.36874 = 111.17 kJ/kg.',
            'So, the total: 3 × 111.17 = 333.52 kJ/kg.',
            'Then the lesson: the single-stage bill at r = 27 would be 1.005 × 300 × (27^(2/7) − 1) = 1.005 × 300 × (2.5643 − 1) = 471.62 kJ/kg — staging to three saves 138.10 (29.3%), and per-stage ratios fall as stages multiply.',
            'Hence 3.0 per stage, 111.19 each, 333.56 total — the geometric-mean optimum generalized to n stages: ratio = (overall)^(1/n).',
          ],
          answer: 'stage ratio 3.0; w_stage = 111.17 kJ/kg; total 333.52 (vs 471.62 single-stage, −29.3%)',
        },
        {
          q: 'A compressor delivers 2 kg/s on the two-stage optimal register (208.58 kJ/kg). Compute the shaft power and the intercooler’s heat-rejection rate; then state both numbers a plant designer orders hardware by.',
          solution: [
            'Sol. Split: the shaft book, the coolant book.',
            'Take the shaft: W· = m· × w = 2 × 208.58 = 417.16 kW of work in.',
            'Now, the intercooler: Q· = m· × 104.29 = 2 × 104.29 = 208.58 kW of heat out (a pleasing coincidence of the numbers, not of the physics).',
            'So, the designer’s pair: a 417 kW drive motor and a 209 kW cooling-water circuit — one machine, two hardware orders.',
            'Hence both books priced: the shaft work is the capital cost’s driver, the duty is the cooling tower’s — and the two-stage design minimized the first at a fixed price on the second.',
          ],
          answer: 'W· = 417.16 kW in; intercooler 208.58 kW out — the motor and the cooling tower',
        },
        {
          q: 'The pump contrast, priced: compute the work to raise water (v = 0.001 m³/kg) from 100 kPa to 800 kPa, compare with the air compressor’s isothermal bill for the same climb, and explain the ratio with one number.',
          solution: [
            'Sol. Split: two fluids, one climb, one deciding number.',
            'Take the pump: w = v·ΔP = 0.001 × 700 = 0.7 kJ/kg.',
            'Now, the compressor (isothermal, 300 K): w = R·T·ln 8 = 179.04 kJ/kg.',
            'So, the ratio: 179.04/0.7 ≈ 256 — the same 700 kPa climb costs the gas two hundred fifty-six times more.',
            'Hence the one number: specific volume — 1.4 m³/kg of air against 0.001 m³/kg of water at these states — and the v·ΔP honesty behind both bills.',
          ],
          answer: 'pump 0.7 kJ/kg vs compressor 179.04 kJ/kg — 256×, set by v',
          figures: [{ caption: 'The pump-versus-compressor honesty card: the same 700 kPa climb costs water 0.7 kJ/kg and air 179.04 isothermally — specific volume is the deciding number', svg: s4DSolPump() }],
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'An actual two-stage machine runs each stage at η = 0.80 with perfect intercooling. Compute the actual stage work, the actual stage exit temperature, the total, and the intercooler duty; then compare the actual saving against the single-stage actual (η = 0.80) bill — does staging still pay?',
          solution: [
            'Sol. Split: the ladder applied twice, then the verdict.',
            'Take one ideal stage: 104.29 kJ/kg (the optimum register); the actual stage work: w_a = 104.29/0.80 = 130.36 kJ/kg.',
            'Now, the actual stage exit: T = 300 + 130.36/1.005 = 429.7 K, so the intercooler duty grows: cp × 129.7 = 130.36 kJ/kg.',
            'So, the actual total: 2 × 130.36 = 260.72 kJ/kg, against the single-stage actual 305.81 — a saving of 45.09 kJ/kg (14.74%, the same percentage as the ideal case).',
            'Hence staging still pays, at the same percentage: the efficiency tax scales the whole ladder, and the sqrt optimum survives it — design conclusions are robust to the efficiency book.',
          ],
          answer: '260.72 kJ/kg actual (vs 305.81 single-stage actual): staging saves 45.09 kJ/kg — 14.74% either way',
        },
        {
          q: 'Derive the n-stage generalized optimum in one clean argument: for n stages with perfect intercooling from P₁ to Pₙ₊₁, show the optimal per-stage ratio is (Pₙ₊₁/P₁)^(1/n), and verify it for the chapter’s n = 2 register.',
          solution: [
            'Sol. Split: the symmetry argument, then the check.',
            'Take the total work: n identical terms cp·T₁(r_s^a − 1) if (and only if) all stages share the same ratio r_s — any imbalance raises the sum by the U-curve argument of the two-stage case.',
            'Now, the constraint: the ratios multiply to the overall r = Pₙ₊₁/P₁; the product of n equal numbers is r_s^n = r, so r_s = r^(1/n).',
            'So, the total: w = n·cp·T₁[r^(a/n) − 1] — decreasing in n toward the isothermal floor, as stages multiply.',
            'Then the check at n = 2: r_s = 8^(1/2) = 2.8284, w = 2 × 1.005 × 300 × (8^(0.14286) − 1) = 2 × 104.29 = 208.58 ✓ — the chapter’s register exactly.',
            'Hence the generalized optimum: equal ratios are forced by symmetry and sharpness both — the geometric mean is the n = 2 face of the equal-ratio law.',
          ],
          answer: 'r_s = r^(1/n); the n = 2 check returns 208.58 kJ/kg exactly',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'The chapter-closing audit: a colleague proposes “skip the intercooler; instead cool the cylinder walls during compression to reach the isothermal floor in one stage — same floor, no second stage”. Diagnose the proposal with the time-scale honesty, and state what real single-stage machines (reciprocating with jackets, sprays) actually achieve.',
          solution: [
            'Sol. Split: the proposal, the physics, the honest band.',
            'Take the physics: the isothermal floor wants the heat of compression removed AS IT APPEARS — a cylinder wall sees the heat through a finite film and metal wall, and the compression stroke lasts milliseconds; the removal rate cannot match the generation rate.',
            'Now, the quantification: real jacketed reciprocating compressors land well short of isothermal — their polytropic exponent n sits between 1 and γ (typically 1.2–1.3 for air), pricing 200–220 kJ/kg on our register, far from 179.04.',
            'So, the verdict: the proposal conflates the model’s name with the hardware’s reach; the floor is a limit, not a setting.',
            'Hence the honest band: single-stage machines with jackets and sprays ride n ≈ 1.25–1.3 (roughly 208–220 kJ/kg here — coincidentally near the two-stage ideal’s 208.58), while the two-stage design achieves its number by GEOMETRY (equal ratios + a real intercooler), not by wishing a wall cooler. Design with hardware you can buy.',
          ],
          answer: 'the wall cannot remove heat as fast as the stroke makes it (n ≈ 1.2–1.3, not 1); the two-stage design reaches its number by geometry, not cooling heroics',
        },
        {
          q: 'The chapter-synthesis door: trace the flow-work porter’s fee through all four lessons — where it was defined (4.1), how it priced the throttle’s law (4.2), why it heats fills and chills blowdowns (4.3), and how this lesson manufactures it — and state the one-sentence law that binds the chapter.',
          solution: [
            'Sol. Split: one fee, four appearances, one law.',
            'Take 4.1: the fee was DEFINED — pv per kilogram at a flow door is why doors carry h = u + pv, and the turbine’s 557.26 kJ/kg was h minus h, fee inside.',
            'Now, 4.2: the fee’s CONSERVATION priced the throttle — h carried intact across the valve, and the flash quality read from the carried h.',
            'Then, 4.3: the fee’s TRANSFER priced the transients — banked on filling (T₂ = γ·T_line), taxed on blowdown (T₂/T₁ = (m₂/m₁)^(γ−1)).',
            'So, 4.4: the fee is MANUFACTURED — the compressor spends 305.81 kJ/kg of shaft work making the enthalpy every downstream door carries.',
            'Hence the law that binds the chapter: at every flow boundary, enthalpy is the carry and its pv share is the porter’s fee — balances count it, tables name it, and compressors pay for it.',
          ],
          answer: 'at every flow boundary enthalpy is the carry and pv is the porter’s fee — defined (4.1), conserved (4.2), transferred (4.3), manufactured (4.4)',
        },
      ] },
    ] },
    { kind: 'formula', name: 'Isentropic compressor work', latex: 'w_s = c_p\\,T_1\\left[\\left(\\tfrac{P_2}{P_1}\\right)^{(\\gamma-1)/\\gamma} - 1\\right]', note: 'air 100 kPa, 300 K → 800 kPa: T₂s = 543.43 K, w_s = 244.65 kJ/kg' },
    { kind: 'formula', name: 'The isothermal benchmark', latex: 'w_{iso} = R\\,T_1\\,\\ln\\left(\\tfrac{P_2}{P_1}\\right)', note: '179.04 kJ/kg at r = 8 — the unreachable floor that cooling chases' },
    { kind: 'formula', name: 'The geometric-mean optimum', latex: '\\pi = \\sqrt{P_1 P_2}', note: '282.84 kPa for 100 → 800; uneven π = 400 costs 3.98 kJ/kg more' },
    { kind: 'formula', name: 'Two-stage work with perfect intercooling', latex: 'w = 2\\,c_p\\,T_1\\left[\\left(\\tfrac{P_2}{P_1}\\right)^{a/2} - 1\\right] = 208.58 \\;\\mathrm{kJ/kg}', note: 'n stages generalize to n·cp·T₁[r^(a/n) − 1] with per-stage ratio r^(1/n)' },
    { kind: 'formula', name: 'The intercooler duty', latex: '\\dot{Q}_{IC} = \\dot{m}\\,c_p\\,(T_{stage} - T_1)', note: '104.29 kJ/kg at the optimum (403.77 K → 300 K) — the price of the 36.07 dividend' },
    { kind: 'formula', name: 'Isentropic efficiency (compressor)', latex: '\\eta_C = \\frac{w_s}{w_a}', note: '0.80 → w_a = 305.81 kJ/kg, T₂a = 604.29 K; the tax scales the whole ladder, staging survives it' },
    { kind: 'formula', name: 'The pump contrast', latex: 'w_{pump} = v\\,\\Delta P', note: 'water 100 → 1000 kPa: 0.9 kJ/kg vs air 198.3 — v decides the pressure-climb bill' },
  ],
}


export const chapter4: Chapter = {
  number: 4,
  slug: 'control-volumes',
  title: 'Control Volumes',
  summary:
    'The steady-flow engineering devices priced one by one: the control-volume boundary and its four doors with the steady-flow energy balance Q̇ − Ẇ = m·(Δh + Δke + Δpe) and the seven-device census as a strike-through procedure (the 4 kg/s steam turbine priced end to end — h₁ 3051.6 → h₂ 2494.34, w 557.26 kJ/kg, Ẇ 2229 kW, exit 6.23 m³/s; the 250 m/s diffuser banking 31.25 kJ/kg into a 31.09 K climb; the two-stream exchanger closing 104.5 = 104.5 to the watt); throttles and mixing chambers (h₁ = h₂ exact; the R-134a 800 → 200 kPa flash at x 0.2769 and −10.08 °C, the water flash-or-not verdict against hf, the ideal-gas isothermal honesty and the Joule-Thomson effect, the shared-cp weighted average, the open feedwater heater’s 0.5366 kg/s steam demand); unsteady fills and blowdowns (the integrated ledger m₂u₂ = m₁u₁ + mᵢₙh_line; u₂ = h_line; T₂ = γ·T_line = 420 K from a 300 K line, the steam fill’s 456.6 °C superheated verdict, the 8.6293 kg charging solve at 403.8 K, the blowdown power law T₂/T₁ = (m₂/m₁)^(γ−1) to 246.1 K — the porter’s fee banked and taxed); and compressors with intercooling (the three-path band 179.04 isothermal < 244.65 isentropic < 305.81 actual at η 0.80; the geometric-mean optimum π = sqrt(P₁P₂) = 282.84 kPa, two-stage 208.58 with the 104.29 intercooler duty, the saving 36.07 = 14.74%; the pump contrast 0.9 kJ/kg — v decides the bill).',
  status: 'complete',
  lessons: [lessonTherm4A, lessonTherm4B, lessonTherm4C, lessonTherm4D],
}
