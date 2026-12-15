import type { Lesson } from '../../../src/data/library/types'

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
