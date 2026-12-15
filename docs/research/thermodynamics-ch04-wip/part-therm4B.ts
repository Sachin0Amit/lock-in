import type { Lesson } from '../../../src/data/library/types'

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
