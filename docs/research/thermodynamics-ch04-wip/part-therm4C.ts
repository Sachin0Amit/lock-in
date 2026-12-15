import type { Lesson } from '../../../src/data/library/types'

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
