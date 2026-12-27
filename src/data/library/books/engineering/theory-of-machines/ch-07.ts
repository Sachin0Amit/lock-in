import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 7 "Flywheels, Turning Moments and
 * Governors" — OPEN (1 of 3), the staged close of ENG RUN 47.
 *
 * AUTHORED IN ENG RUN 47 (2026-12-27, the 07:35 IST fire): seat 7.1
 * 'Turning-Moment Diagrams and the Flywheel' (tom701) authored whole by
 * the orchestrator direct-write on the banked spec after the wave died
 * empty twice this fire (cycles nine and ten — the degraded-gateway law);
 * assembled 1 of 3 with the chapter OPEN at its reached census per the
 * 35-minute law. Seats 7.2 'The Governor Family' (tom702) and
 * 7.3 'Sensitiveness, Stability, Hunting' (tom703) ride RUN 48 DEBT-FIRST
 * on their banked specs (spec-tom702.md / spec-tom703.md — bank
 * always-parse, a staged seat never ships; the RUN 53 staged-close
 * precedent). The verify-first ground was banked pre-prose (the pin
 * engine scripts/pin_check_tm7.py — 68/68 GREEN, every witness recomputed
 * from the raw registers at double precision — C1-C7) and the master plan
 * docs/research/tm-ch07-wip/TM_CH07_MASTER_PLAN.md committed + pushed
 * (ddc9fdd4) before any prose (the bank-first law).
 * Reference ground (reference-scan-first): the Governors chapter PDF
 * (rskr.irimee.in, 18 pp, live-fetched) + Roy Mech 'Flywheels' + the
 * exam-register formula sheet — SOURCE_LOG key eng-tm-ch07-ground.
 * THE REGISTERS (ours): the ENGINE-TMD register — 2-stroke single,
 * N = 300 rpm, omega_bar = 10pi = 31.415927 rad s^-1, P = 20 kW,
 * T_mean = 2000/pi = 636.619772 N m, W_cyc = 4000 J EXACT, the energy
 * walk [0,+2000,-800,-1200] -> cumulative [0,2000,1200,0], dE = 2000 J,
 * C_E = 0.5 EXACT, C_s = 0.02 -> I = 1000/pi^2 = 101.321184 kg m^2, rim
 * k = 0.45 m -> m_rim = 500.351439 kg, A 0.024578 m^2, thickness
 * 0.204818 m, omega band 31.101767..31.730086 = 297..303 rpm EXACT; the
 * PRESS register — 30 punches/min (T = 2 s), E_punch 1500 J, motor 1 kW
 * over the 0.1 s stroke -> dE = 1400 J EXACT, omega_bar 20, C_s 0.1 ->
 * I = 35 kg m^2 EXACT, k = 0.5 -> 140 kg EXACT, omega 19..21 EXACT; the
 * WATT-PORTER ledger (7.2's ground, banked): h = g/omega^2, h-N^2 =
 * 894.565 vs the 895 convention, Porter m 4/M 20/h 0.2 -> N 163.819846;
 * the HARTNELL register (banked): Fc1 197.392088, S1 592.176264, s 16000,
 * r2 0.135517, effort 189.424214, power 4.485192, the controlling-force
 * line F = 3555.556 r - 158.163 (stable form), the slope race 3555.556 >
 * 2388.444; the FRICTION dead-band (banked): 0.101937 / 0.050968.
 * THE SEAT SHIPPED: 7.1 (tom-turning-moment-flywheel, key [0,0,0,2,4],
 * helper tomU c406/f406, 6 body + 2 solution figures).
 * THE ARC THE CHAPTER CARRIES: the diary read and the wheel sized (7.1),
 * the governor family and its character traits seated next (7.2-7.3).
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is
 * OUR OWN from OUR registers; no book figure or example appears here.
 */

// seat 7.1 (tom701), ENG RUN 47 — theory-of-machines ch.7 'Flywheels, Turning
// Moments and Governors', the whole-chapter open. Orchestrator direct-write
// on the banked spec (spec-tom701.md) after the wave died empty twice this
// fire (the degraded-gateway law, cycles nine and ten). Every number rides
// scripts/pin_check_tm7.py (68 checks, 0 FAILURES) at engine truth exactly,
// SOURCE_LOG key eng-tm-ch07-ground. Helper family tomU (c406, f406).
// STUDY-NEVER-REPRODUCE absolute: the ENGINE-TMD register and the PRESS
// register are OURS (2-stroke N = 300 rpm, P = 20 kW, W_cyc = 4000 J; press
// 30 punches/min, 1500 J per punch, motor 1 kW), the exposition and every
// drawing are ours. The S1/S2 sub-registers are pinned in the comment of
// their figures below.


// ------------------------------------------------------------------
// helper family tomU — palette c406, font f406 (seat 7.1 only)
// ------------------------------------------------------------------
const c406 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#315f5c', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff' }
const f406 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomUSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomUTxt = (x: number, y: number, s: string, size = 13, color = c406.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f406}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomULine = (x1: number, y1: number, x2: number, y2: number, color = c406.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomUCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c406.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomUDot = (x: number, y: number, color = c406.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomUArrow = (x1: number, y1: number, x2: number, y2: number, color = c406.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomULine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomUHalo = (x: number, y: number, s: string, size = 13, color = c406.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f406}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomUPoly = (pts: [number, number][], color = c406.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomURect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c406.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomUPill = (cx: number, cy: number, s: string, size = 11.5, color = c406.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c406.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f406}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}
const tomUBadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#eef4f2" stroke="${c406.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f406}" font-size="11" fill="${c406.ink}" text-anchor="middle" font-weight="700">${s}</text>`

// the ENGINE-TMD register (ours): 2-stroke single, N = 300 rpm,
// omega_bar = 10pi = 31.415927 rad s^-1, P = 20 kW; T_mean = 2000/pi
// = 636.619772 N m; W_cyc = 4000 J EXACT; the torque diary: pulse
// +3333.333333 N m over [0, 0.6] rad (= +2000 J), drag −800 N m over
// [0.6, 1.6] (= −800 J), drag −256.281062 N m over [1.6, 2pi] (= −1200 J);
// the energy walk 0 -> 2000 -> 1200 -> 0; dE = 2000 J; C_E = 0.5 EXACT;
// C_s = 0.02 -> I = 1000/pi^2 = 101.321184 kg m^2; rim k = 0.45 m ->
// m_rim = 500.351439 kg; rho 7200, depth 0.12 m -> A 0.024578 m^2,
// thickness 0.204818 m. Press register: T = 2 s, E_punch 1500 J, motor
// 1 kW over 0.1 s -> dE = 1400 J; omega_bar 20, C_s 0.1 -> I = 35 kg m^2
// EXACT; k = 0.5 -> 140 kg EXACT; omega 19..21. All pin_check_tm7 truth.
const OMB = 31.415926535897931
const TMEAN = 636.6197723675814
const PEAK = TMEAN + 2000.0 / 0.6 // 3969.9533057009146
const DRAG1 = TMEAN - 800.0 // −163.38022763241858
const DRAG2 = TMEAN - 1200.0 / (2 * Math.PI - 1.6) // −256.28106240236967

// ------------------------------------------------------------------
// body figure 1 — the torque diary (TMD) with the mean line
// ------------------------------------------------------------------
const tomUF1 = (): string => {
  const g: string[] = []
  g.push(tomUTxt(400, 20, 'THE TORQUE DIARY — ONE TWO-STROKE CYCLE AT N = 300 rpm', 11.5, c406.ink))
  const x0 = 110, x1 = 690, y0 = 250
  const px = (th: number): number => x0 + ((x1 - x0) * th) / (2 * Math.PI)
  const py = (T: number): number => y0 - ((T + 700) * 170) / 4800
  // shaded pulse area (above the mean line) and drag areas (below)
  const ya = py(TMEAN)
  g.push(`<rect x="${px(0)}" y="${py(PEAK)}" width="${px(0.6) - px(0)}" height="${ya - py(PEAK)}" fill="#d9f2ee" opacity="0.85"/>`)
  g.push(`<rect x="${px(0.6)}" y="${ya}" width="${px(1.6) - px(0.6)}" height="${py(DRAG1) - ya}" fill="#fde8e8" opacity="0.85"/>`)
  g.push(`<rect x="${px(1.6)}" y="${ya}" width="${px(2 * Math.PI) - px(1.6)}" height="${py(DRAG2) - ya}" fill="#fde8e8" opacity="0.85"/>`)
  g.push(tomUArrow(x0 - 16, y0 + 4, x0 - 16, 56, c406.mid, 1.8))
  g.push(tomUArrow(x0 - 6, y0, x1 + 22, y0, c406.mid, 1.8))
  g.push(tomUTxt(x0 - 26, 68, 'T, N·m', 10, c406.mid, 'end'))
  g.push(tomUTxt(x1 + 24, y0 + 22, 'θ, rad', 10, c406.mid, 'start'))
  for (const th of [0, 0.6, 1.6, Math.PI, 2 * Math.PI]) {
    g.push(tomULine(px(th), y0, px(th), y0 + 4, c406.sep, 1.3))
    const lab = th === 2 * Math.PI ? '2π' : th === Math.PI ? 'π' : String(th)
    g.push(tomUTxt(px(th), y0 + 16, lab, 9.5, c406.mid))
  }
  for (const T of [0, 2000, 4000]) {
    g.push(tomULine(x0 - 6, py(T), x1, py(T), c406.sep, 1, '3 4'))
    g.push(tomUHalo(x0 + 4, py(T) - 6, String(T), 9.5, c406.mid, 'start'))
  }
  // the mean line (the engine's honest average)
  g.push(tomULine(x0, py(TMEAN), x1, py(TMEAN), c406.teal, 2.2, '7 5'))
  g.push(tomUHalo(560, py(TMEAN) - 8, 'the mean line T = 636.619772 N·m', 10, c406.teal, 'start'))
  // the torque profile: plateau, drag 1, drag 2
  g.push(tomUPoly([[px(0), py(TMEAN)], [px(0), py(PEAK)], [px(0.6), py(PEAK)], [px(0.6), py(DRAG1)], [px(1.6), py(DRAG1)], [px(1.6), py(DRAG2)], [px(2 * Math.PI), py(DRAG2)], [px(2 * Math.PI), py(TMEAN)]], c406.ink, 2.6))
  g.push(tomUHalo(px(0.3) + 8, py(PEAK) + 16, 'the power pulse: +2000 J', 10, c406.teal, 'start'))
  g.push(tomUHalo(px(1.1) - 4, py(DRAG1) + 18, 'compression drag: −800 J', 10, c406.amber, 'end'))
  g.push(tomUHalo(430, py(DRAG2) + 18, 'motoring drag: −1200 J', 10, c406.amber, 'middle'))
  g.push(tomUTxt(400, 300, 'areas above and below the mean line are EQUAL — the diary balances, or the engine would speed away', 10, c406.mid))
  g.push(tomUPill(400, 340, 'the turning-moment diagram is the crank\u2019s honest diary: what it gives, what it takes, and when', 11.5))
  return tomUSvg(800, 364, 'The turning-moment diagram of our two-stroke register at 300 rpm: a power pulse of plus 3333 newton metres over the first 0.6 radians delivering 2000 joules, a compression drag of minus 800 newton metres taking back 800 joules, a motoring drag taking 1200 joules, and the mean torque line at 636.62 newton metres splitting the areas equal.', g)
}

// ------------------------------------------------------------------
// body figure 2 — the energy ladder
// ------------------------------------------------------------------
const tomUF2 = (): string => {
  const g: string[] = []
  g.push(tomUTxt(400, 20, 'THE ENERGY WALK — WHERE THE CRANK BANKS AND DRAINS', 11.5, c406.ink))
  const x0 = 110, x1 = 690, y0 = 240
  const px = (th: number): number => x0 + ((x1 - x0) * th) / (2 * Math.PI)
  const py = (E: number): number => y0 - ((E + 400) * 160) / 2600
  for (const E of [0, 1000, 2000]) {
    g.push(tomULine(x0 - 6, py(E), x1, py(E), c406.sep, 1, '3 4'))
    g.push(tomUHalo(x0 - 8, py(E) - 6, String(E), 9.5, c406.mid, 'end'))
  }
  g.push(tomUArrow(x0 - 16, y0 + 4, x0 - 16, 56, c406.mid, 1.8))
  g.push(tomUArrow(x0 - 6, y0, x1 + 22, y0, c406.mid, 1.8))
  g.push(tomUTxt(x0 - 26, 68, 'E, J', 10, c406.mid, 'end'))
  g.push(tomUTxt(x1 + 24, y0 + 22, 'θ, rad', 10, c406.mid, 'start'))
  for (const th of [0, 0.6, 1.6, 2 * Math.PI]) {
    g.push(tomULine(px(th), y0, px(th), y0 + 4, c406.sep, 1.3))
    g.push(tomUTxt(px(th), y0 + 16, th === 2 * Math.PI ? '2π' : String(th), 9.5, c406.mid))
  }
  g.push(tomUPoly([[px(0), py(0)], [px(0.6), py(2000)], [px(1.6), py(1200)], [px(2 * Math.PI), py(0)]], c406.teal, 2.8))
  g.push(tomUDot(px(0.6), py(2000), c406.amber, 5))
  g.push(tomUHalo(px(0.6) + 10, py(2000) - 10, 'E_max = 2000 J — the bank after the pulse', 10, c406.amber, 'start'))
  g.push(tomUDot(px(2 * Math.PI), py(0), c406.red, 5))
  g.push(tomUHalo(px(2 * Math.PI) - 10, py(0) - 12, 'E_min = 0 — the empty store', 10, c406.red, 'end'))
  g.push(tomUTxt(400, 290, 'ΔE = E_max − E_min = 2000 J: the biggest climb the flywheel must swallow whole', 10, c406.mid))
  g.push(tomUPill(400, 330, 'the flywheel exists to ride this ladder: bank the pulse, pay the drags, land where it started', 11.5))
  return tomUSvg(800, 354, 'The energy walk of the register: the level climbs from zero to 2000 joules during the power pulse, drains to 1200 through the compression drag and back to zero through the motoring drag, so the maximum fluctuation of energy is the full 2000 joule climb.', g)
}

// ------------------------------------------------------------------
// body figure 3 — the speed band
// ------------------------------------------------------------------
const tomUF3 = (): string => {
  const g: string[] = []
  g.push(tomUTxt(400, 20, 'THE SPEED BAND — C_s DRAWS THE FLYWHEEL\u2019S TOLERANCE', 11.5, c406.ink))
  const x0 = 130, x1 = 670, y0 = 210
  const px = (w: number): number => x0 + ((x1 - x0) * (w - 30.6)) / 1.5
  g.push(tomUArrow(x0 - 16, y0 + 4, x0 - 16, 76, c406.mid, 1.8))
  g.push(tomUArrow(x0 - 6, y0, x1 + 22, y0, c406.mid, 1.8))
  g.push(tomUTxt(x0 - 26, 88, 'ω, rad s⁻¹', 10, c406.mid, 'end'))
  for (const w of [31.0, 31.415927, 31.8]) {
    g.push(tomULine(px(w), y0, px(w), y0 + 4, c406.sep, 1.3))
    const lab = w === 31.415927 ? 'ω̄ = 31.415927' : String(w)
    g.push(tomUTxt(px(w), y0 + 16, lab, 9.5, c406.mid))
  }
  g.push(`<rect x="${px(31.101767)}" y="${y0 - 26}" width="${px(31.730086) - px(31.101767)}" height="26" fill="#d9f2ee"/>`)
  g.push(tomULine(px(31.101767), y0 - 30, px(31.101767), y0, c406.teal, 2.2))
  g.push(tomULine(px(31.730086), y0 - 30, px(31.730086), y0, c406.teal, 2.2))
  g.push(tomUHalo(px(31.101767) - 6, y0 - 38, 'ω_min = 31.101767 = 297 rpm', 10, c406.teal, 'end'))
  g.push(tomUHalo(px(31.730086) + 6, y0 - 38, 'ω_max = 31.730086 = 303 rpm', 10, c406.teal, 'start'))
  g.push(tomUTxt(400, y0 - 52, 'the band is ±1% about the mean — C_s = 2(ω_max−ω_min)/(ω_max+ω_min) = 0.02', 10, c406.mid))
  g.push(tomURect(60, 250, 680, 62, c406.white, c406.sep, 1.3, 8))
  g.push(tomUTxt(400, 272, 'THE SAME NUMBER, THREE FORMS', 10.5, c406.tealInk, 'middle', '700'))
  g.push(tomUTxt(400, 296, 'C_s = (ω_max − ω_min)/ω̄ = 0.626159/31.415927 = 0.02 = 2(303−297)/(303+297) = 12/600', 10.5, c406.ink, 'middle', '700'))
  g.push(tomUPill(400, 344, 'coarse band, small flywheel; tight band, big one — the tolerance is priced in inertia', 11.5))
  return tomUSvg(800, 368, 'The speed band of the register: the flywheel holds the engine between 297 and 303 rpm about the mean 31.415927 radians per second, a coefficient of fluctuation of speed of 0.02 read three ways including the two-speed form 2 times 6 over 600.', g)
}

// ------------------------------------------------------------------
// body figure 4 — the rim cross-section, to scale
// ------------------------------------------------------------------
const tomUF4 = (): string => {
  const g: string[] = []
  g.push(tomUTxt(400, 20, 'THE RIM — WHERE THE INERTIA LIVES, DRAWN TO SCALE', 11.5, c406.ink))
  // the annulus: outer R 552.4, inner R 432.4 mm (mean 450, depth 120) — scaled 0.62
  const cx = 235, cy = 200, sc = 0.28
  g.push(tomUCirc(cx, cy, 552.4 * sc, '#f1f5f9', c406.ink, 2.2))
  g.push(tomUCirc(cx, cy, 432.4 * sc, c406.white, c406.ink, 2))
  g.push(tomUCirc(cx, cy, 60 * sc, c406.panel, c406.teal, 2))
  for (let i = 0; i < 6; i++) {
    const ang = (Math.PI * i) / 3
    g.push(tomULine(cx + 60 * sc * Math.cos(ang), cy + 60 * sc * Math.sin(ang), cx + 432.4 * sc * Math.cos(ang), cy + 432.4 * sc * Math.sin(ang), c406.sep, 1.4))
  }
  g.push(tomUHalo(cx, cy + 4, 'hub', 10.5, c406.tealInk))
  g.push(tomUHalo(cx + 246 * sc, cy - 246 * sc - 10, 'mean radius k = 0.45 m', 10.5, c406.teal, 'middle'))
  g.push(tomUHalo(cx + 492.4 * sc + 8, cy - 100 * sc, 'rim: depth 0.12 m', 10, c406.ink, 'start'))
  g.push(tomUHalo(cx + 492.4 * sc + 8, cy - 60 * sc, 'thickness 0.204818 m', 10, c406.ink, 'start'))
  g.push(tomUArrow(cx + 492.4 * sc, cy + 20, cx + 552.4 * sc, cy + 20, c406.amber, 1.8))
  g.push(tomUArrow(cx + 432.4 * sc, cy + 44, cx + 492.4 * sc, cy + 44, c406.amber, 1.8))
  g.push(tomUHalo(235, 370, 'the spokes carry bending; the rim carries the inertia', 10, c406.mid, 'middle'))
  // the ledger strip
  g.push(tomURect(500, 60, 280, 210, c406.white, c406.sep, 1.5, 8))
  g.push(tomUTxt(640, 84, 'THE RIM LEDGER, PINNED', 10.5, c406.tealInk, 'middle', '700'))
  const lines = [
    'I = ΔE/(ω̄²·C_s) = 101.321184 kg·m²',
    'the thin-rim model: I = m·k²',
    'm_rim = I/k² = 500.351439 kg',
    'ρ = 7200 kg·m⁻³ (cast iron)',
    'A = m/(ρ·2πk) = 0.024578 m²',
    'depth 0.12 m → thickness 0.204818 m',
    'the rim holds most of I because',
    'k² weights radius over mass.',
  ]
  lines.forEach((L, i) => g.push(tomUTxt(518, 112 + i * 19, L, 10.2, i >= 5 ? c406.teal : c406.ink, 'start', i >= 5 ? '700' : '400')))
  g.push(tomUTxt(400, 386, 'the spokes and hub complete the drawing; the sizing ledger is the rim\u2019s alone', 10, c406.mid))
  g.push(tomUPill(400, 424, 'inertia is bought where the radius is: a thin rim at big k beats a fat disc at small k', 11.5))
  return tomUSvg(800, 448, 'The flywheel rim drawn to scale: a rim of mean radius 0.45 metres and depth 0.12 metres carrying 500.35 kilograms of cast iron for an inertia of 101.32 kilogram metre squared, with the sizing ledger reading the inertia from the fluctuation law and the cross-section from the mass.', g)
}

// ------------------------------------------------------------------
// body figure 5 — the press duty profile
// ------------------------------------------------------------------
const tomUF5 = (): string => {
  const g: string[] = []
  g.push(tomUTxt(400, 20, 'THE PRESS DUTY — ONE 1500 J BURST EVERY 2 SECONDS', 11.5, c406.ink))
  const x0 = 110, x1 = 690, y0 = 240
  const px = (t: number): number => x0 + ((x1 - x0) * t) / 2
  const py = (P: number): number => y0 - ((P + 1000) * 160) / 17000
  for (const P of [0, 8000, 16000]) {
    g.push(tomULine(x0 - 6, py(P), x1, py(P), c406.sep, 1, '3 4'))
    g.push(tomUHalo(x0 + 4, py(P) - 6, String(P), 9.5, c406.mid, 'start'))
  }
  g.push(tomUArrow(x0 - 16, y0 + 4, x0 - 16, 56, c406.mid, 1.8))
  g.push(tomUArrow(x0 - 6, y0, x1 + 22, y0, c406.mid, 1.8))
  g.push(tomUTxt(x0 - 26, 68, 'P, W', 10, c406.mid, 'end'))
  g.push(tomUTxt(x1 + 24, y0 + 22, 't, s', 10, c406.mid, 'start'))
  for (const t of [0, 0.1, 1, 2]) {
    g.push(tomULine(px(t), y0, px(t), y0 + 4, c406.sep, 1.3))
    g.push(tomUTxt(px(t), y0 + 16, String(t), 9.5, c406.mid))
  }
  g.push(`<rect x="${px(0)}" y="${py(15000)}" width="${px(0.1) - px(0)}" height="${py(0) - py(15000)}" fill="#fde8e8"/>`)
  g.push(tomUPoly([[px(0), py(0)], [px(0), py(15000)], [px(0.1), py(15000)], [px(0.1), py(0)], [px(2), py(0)]], c406.ink, 2.6))
  g.push(tomULine(x0, py(1000), x1, py(1000), c406.teal, 2.2, '7 5'))
  g.push(tomUHalo(490, py(1000) - 8, 'the motor\u2019s flat 1 kW line', 10, c406.teal, 'start'))
  g.push(tomUHalo(px(0.05) + 26, py(15000) - 10, 'the punch: 15 kW for 0.1 s = 1500 J', 10, c406.red, 'start'))
  g.push(tomUHalo(400, 290, 'the flywheel gives 1400 J in the burst (1500 minus the motor\u2019s 100) and the motor rebuilds it over the rest', 10, c406.mid))
  g.push(tomUPill(400, 330, 'C_s = 0.1 is honest for a press: the burst is short, the tolerance is coarse, the rim is 140 kg', 11.5))
  return tomUSvg(800, 354, 'The press duty cycle: a 1500 joule punch delivered as 15 kilowatts for a tenth of a second while the motor supplies a flat kilowatt, so the flywheel gives up 1400 joules per cycle and the motor rebuilds it over the remaining 1.9 seconds.', g)
}

// ------------------------------------------------------------------
// body figure 6 — the two-loop division of labor
// ------------------------------------------------------------------
const tomUF6 = (): string => {
  const g: string[] = []
  g.push(tomUTxt(400, 20, 'TWO LOOPS, TWO OFFICES — THE DIVISION OF LABOR', 11.5, c406.ink))
  // loop 1: the cycle ripple
  g.push(tomURect(40, 52, 340, 200, c406.white, c406.sep, 1.5, 8))
  g.push(tomUBadge(64, 78, '1'))
  g.push(tomUTxt(220, 82, 'THE CYCLE LOOP', 10.5, c406.tealInk, 'middle', '700'))
  const rows1 = [
    'the crank torque rises and falls',
    'EVERY revolution — the diary of 7.1',
    'the flywheel banks the pulse and',
    'pays the drags within one cycle',
    'speed ripple: ω 31.102..31.730,',
    'C_s = 0.02 — sized, honest, done',
  ]
  rows1.forEach((L, i) => g.push(tomUTxt(210, 108 + i * 21, L, 9.6, i >= 4 ? c406.teal : c406.ink, 'middle', i >= 4 ? '700' : '400')))
  // loop 2: the load drift
  g.push(tomURect(420, 52, 340, 200, c406.white, c406.sep, 1.5, 8))
  g.push(tomUBadge(444, 78, '2'))
  g.push(tomUTxt(600, 82, 'THE LOAD LOOP', 10.5, c406.tealInk, 'middle', '700'))
  const rows2 = [
    'the load itself changes — a bigger',
    'batch, a colder billet, a hill',
    'the MEAN speed drifts over many',
    'cycles; no rim can bank a trend',
    'the governor moves the fuel supply',
    'and re-seats the mean — 7.2\u2019s office',
  ]
  rows2.forEach((L, i) => g.push(tomUTxt(590, 108 + i * 21, L, 9.6, i >= 4 ? c406.amber : c406.ink, 'middle', i >= 4 ? '700' : '400')))
  g.push(tomUArrow(410, 152, 435, 152, c406.mid, 2))
  g.push(tomUHalo(422, 140, 'hands over', 9.5, c406.mid))
  g.push(tomUTxt(400, 286, 'a flywheel cannot average a trend, and a governor cannot flatten a pulse — the pair only work as a pair', 10, c406.mid))
  g.push(tomUPill(400, 324, 'the flywheel answers the cycle; the governor answers the season', 11.5))
  return tomUSvg(800, 348, 'The division of labor: the cycle loop where the flywheel banks and pays the per-revolution energy ripple within a 0.02 speed band, and the load loop where the governor re-seats the mean speed when the load itself changes, one office per loop.', g)
}

// ------------------------------------------------------------------
// solution figure S1 — the L2 energy walk (own sub-register, pinned)
// ------------------------------------------------------------------
// S1 sub-register (pinned here): W_cyc = 1800 J, walk [0,+900,−300,−600]
// → cumulative [0,900,600,0]; ΔE = 900 J; C_E = 900/1800 = 0.5 EXACT.
const tomUS1 = (): string => {
  const g: string[] = []
  g.push(tomUTxt(400, 20, 'THE L2 WALK — A SECOND DIARY, SAME CRAFT', 11.5, c406.ink))
  const x0 = 110, x1 = 690, y0 = 210
  const px = (th: number): number => x0 + ((x1 - x0) * th) / 2
  const py = (E: number): number => y0 - ((E + 200) * 150) / 1200
  for (const E of [0, 450, 900]) {
    g.push(tomULine(x0 - 6, py(E), x1, py(E), c406.sep, 1, '3 4'))
    const off = E === 900 ? 14 : -6
    g.push(tomUHalo(x0 - 18, py(E) + off, String(E), 9.5, c406.mid, 'end'))
  }
  g.push(tomUArrow(x0 - 16, y0 + 4, x0 - 16, 56, c406.mid, 1.8))
  g.push(tomUArrow(x0 - 6, y0, x1 + 22, y0, c406.mid, 1.8))
  g.push(tomUTxt(x0 - 26, 68, 'E, J', 10, c406.mid, 'end'))
  g.push(tomUTxt(x1 + 24, y0 + 22, 'θ, rad', 10, c406.mid, 'start'))
  g.push(tomUPoly([[px(0), py(0)], [px(0.5), py(900)], [px(1.2), py(600)], [px(2), py(0)]], c406.teal, 2.8))
  g.push(tomUDot(px(0.5), py(900), c406.amber, 5))
  g.push(tomUHalo(px(0.5) + 10, py(900) - 10, 'E_max = 900 J', 10, c406.amber, 'start'))
  g.push(tomUDot(px(2), py(0), c406.red, 5))
  g.push(tomUHalo(px(2) - 10, py(0) - 12, 'E_min = 0 → ΔE = 900 J', 10, c406.red, 'end'))
  g.push(tomUTxt(400, 250, 'walk [0, +900, −300, −600] → cumulative [0, 900, 600, 0]; C_E = 900/1800 = 0.5 EXACT', 10, c406.mid))
  g.push(tomUPill(400, 290, 'same three moves: pulse, drag, drain — the craft never changes', 11.5))
  return tomUSvg(800, 314, 'The second energy walk: a 900 joule pulse over half a radian, a 300 joule drag, a 600 joule drain, cumulative 0 to 900 to 600 to 0, giving a maximum fluctuation of 900 joules and a coefficient of fluctuation of energy of one half.', g)
}

// ------------------------------------------------------------------
// solution figure S2 — the L4 press re-size (own sub-register, pinned)
// ------------------------------------------------------------------
// S2 sub-register (pinned here): E_punch = 1800 J, motor 1.2 kW over the
// 0.12 s stroke → ΔE = 1800 − 144 = 1656 J; ω̄ = 24 rad s⁻¹, C_s = 0.1 →
// I = 1656/(576·0.1) = 28.75 kg·m² EXACT; k = 0.5 → m_rim = 115 kg EXACT.
const tomUS2 = (): string => {
  const g: string[] = []
  g.push(tomUTxt(400, 20, 'THE L4 RE-SIZE — A BIGGER PRESS, SAME LAW', 11.5, c406.ink))
  g.push(tomURect(40, 46, 720, 190, c406.white, c406.sep, 1.5, 8))
  const rows: [string, string, string][] = [
    ['duty', 'E_punch = 1800 J, stroke 0.12 s', 'motor 1200 W → gives 144 J'],
    ['the deficit', 'ΔE = 1800 − 144 = 1656 J EXACT', 'the rim\u2019s whole job'],
    ['the inertia', 'I = ΔE/(ω̄²·C_s) = 1656/(576·0.1)', '= 28.75 kg·m² EXACT'],
    ['the rim', 'k = 0.5 m → m_rim = I/k²', '= 115 kg EXACT'],
  ]
  rows.forEach((R, ri) => {
    g.push(tomURect(56, 62 + ri * 42, 688, 36, ri === 3 ? '#eef4f2' : '#ffffff', c406.sep, 1.1))
    g.push(tomUTxt(74, 86 + ri * 42, R[0], 10, c406.tealInk, 'start', '700'))
    g.push(tomUTxt(230, 86 + ri * 42, R[1], 10, c406.ink, 'start'))
    g.push(tomUTxt(560, 86 + ri * 42, R[2], 10, ri === 3 ? c406.teal : c406.mid, 'start', '700'))
  })
  g.push(tomUTxt(400, 266, 'the arithmetic is the engine TMD\u2019s, re-run — bigger burst, bigger deficit, bigger rim', 10, c406.mid))
  g.push(tomUPill(400, 304, '115 kg of rim rides where 140 kg rode: the law prices any press in four rows', 11.5))
  return tomUSvg(800, 328, 'The press re-size: an 1800 joule punch against a 1.2 kilowatt motor over a 0.12 second stroke leaves a 1656 joule deficit, sizing the inertia at 28.75 kilogram metre squared and the rim mass at 115 kilograms at a 0.5 metre radius of gyration.', g)
}

export const lessonTom701: Lesson = {
  id: 'tom-turning-moment-flywheel',
  number: '7.1',
  title: 'Turning-Moment Diagrams and the Flywheel',
  concepts: [
    'the crank-effort diagram',
    'the mean-torque line',
    'the energy walk',
    'the maximum fluctuation',
    'the two coefficients',
    'the flywheel sizing law',
    'the rim geometry',
    'the press duty',
  ],
  objectives: [
    'read a turning-moment diagram as an energy ledger against crank angle',
    'walk the energy level under and over the mean-torque line to price the maximum fluctuation',
    'size the flywheel inertia from the two fluctuation coefficients',
    'convert rim inertia into mass and cross-section for an engine and a press',
  ],
  prerequisites: ['tom-torque-planetary-drives'],
  sources: [
    'roymech-flywheel',
    'testbook-flywheel-governors-formulas',
    'gate-2026-me-syllabus',
  ],
  blocks: [
    { kind: 'para', text: 'Chapter 6 priced what a gear train carries — speeds, torques, the housing reaction — and it did so for a machine assumed smooth at its heart. Real engines are not. A single crank delivers its torque in violent installments: one fierce pulse while the gas burns, then long stretches where the machinery takes its cut back. Plot the torque at the crank against the crank angle and you hold the engine\u2019s honest diary, the turning-moment diagram, and everything this chapter builds — the flywheel, the governor, the whole regulation story — begins by learning to read it. This seat builds the reading on our own register: a two-stroke single-cylinder engine at N = 300 rpm carrying 20 kW, chosen so every number lands exact and every idea lands visible. The shelf\u2019s engine line has run at ω = 20 rad s⁻¹ since chapter 1; here the crank runs at ω̄ = 2π × 300/60 = 10π = 31.415927 rad s⁻¹, and the diary\u2019s arithmetic will price the wheel that keeps that speed honest.' },
    { kind: 'figure', caption: 'fig 7.1.1 — the torque diary of one two-stroke cycle: the power pulse +2000 J over 0.6 rad, the compression drag −800 J, the motoring drag −1200 J, and the mean line at 636.619772 N·m splitting the areas equal.', svg: tomUF1() },
    { kind: 'para', text: 'Read fig 7.1.1 the way a dynamometer would. The vertical axis carries the torque delivered at the crank; the horizontal carries the crank angle through one full cycle, which for a two-stroke engine is one revolution, θ_cycle = 2π radians. (A four-stroke engine completes its cycle in two revolutions — θ_cycle = 4π — because it spends a whole revolution inhaling and another exhaling; our register is a two-stroke precisely so the whole diary fits one drawing.) The profile is drawn stepped because our register\u2019s diary is honest about its own simplification: a power pulse of +3333.333333 N·m above the mean from 0 to 0.6 radians, a compression drag of −800 N·m through the next radian, and a motoring drag of −256.281062 N·m across the remaining 4.683 radians to the cycle\u2019s end. Real diaries curve between those plateaus; every law this seat builds reads the areas, and the areas of a stepped profile and its smoothed twin agree to the shape of the drawing — the craft carries unchanged.' },
    { kind: 'para', text: 'The dashed horizontal line is the seat\u2019s anchor: the mean torque, T_mean = P/ω̄ = 20000/31.415927 = 636.619772 N·m. Multiply it by the cycle\u2019s angle and the cycle\u2019s work falls out: W_cyc = T_mean × 2π = 636.619772 × 6.283185 = 4000 J exactly — which is only the power statement in disguise, P = T_mean·ω̄ = 20000 W, the engine\u2019s rated 20 kW. Now the diary\u2019s central theorem, the one every turning-moment diagram obeys: the area ABOVE the mean line equals the area BELOW it. Above, the crank delivers more than the average — the pulse\u2019s excess is 2000 J of surplus. Below, it delivers less — the two drags take back exactly 800 + 1200 = 2000 J. The balance is not a design choice; it is what the word mean means. If the areas failed to cancel over a cycle, the engine would gain or lose energy every revolution and its speed would run away — a condition no governor could rescue, because the drift would be the engine\u2019s own arithmetic, not the load\u2019s.' },
    { kind: 'callout', tone: 'theorem', title: 'The diary balances', text: 'Over one full cycle, the areas of the turning-moment diagram above and below the mean-torque line are exactly equal. The surplus the pulse delivers is precisely what the drags repay. Everything a flywheel does is to ride that equality smoothly instead of letting the crank feel it raw.' },
    { kind: 'heading', text: 'The energy walk' },
    { kind: 'para', text: 'Torque tells you force; what the flywheel banks is energy, and the walk from one to the other is one integration. At any crank angle, the energy the flywheel holds above or below its cycle\u2019s baseline is the accumulated area of (torque − mean torque) up to that angle. Walk our diary: from 0 to 0.6 rad the surplus flows in at +3333.333333 N·m over 0.6 rad — the level climbs +2000 J. From 0.6 to 1.6 the compression drag takes −800 J — the level falls to 1200. From 1.6 to 2π the motoring drag takes −1200 J — the level drains to 0, exactly where it started, the balance theorem kept. The walk\u2019s ledger reads cumulative [0, 2000, 1200, 0], and its two extremes name the chapter\u2019s first big quantity: the maximum energy in the store is E_max = 2000 J, the minimum E_min = 0, and their difference ΔE = 2000 J is the maximum fluctuation of energy — the biggest climb the flywheel must swallow and later give back, whole.' },
    { kind: 'figure', caption: 'fig 7.1.2 — the energy walk: the level climbs to 2000 J at the pulse\u2019s end, drains to 1200, drains to 0; ΔE = 2000 J is the climb the flywheel rides.', svg: tomUF2() },
    { kind: 'para', text: 'Two readings of fig 7.1.2 are worth their weight in exam marks. First, ΔE depends on the WALK, not just the endpoints: two diaries with the same pulse and the same total drag can interleave their pieces differently, and the highest point of the walk — hence ΔE — moves. The honest procedure is always the cumulative walk, never a guess about which piece is biggest. Second, the baseline is arbitrary but ΔE is not: shift the whole walk up by 5000 J and E_max and E_min both move, yet their difference stands untouched. The flywheel\u2019s sizing law, two sections down, consumes exactly that difference and nothing else — which is why a quantity defined by subtraction is the most robust number on the diagram.' },
    { kind: 'para', text: 'One honesty note about the drawing before the walk is trusted, because it generalizes to every diary you will ever read. Real torque traces are smooth and lumpy at once — the pulse rises and falls on a combustion curve, the drags wobble with gas pressure and bearing friction — while fig 7.1.1 draws plateaus. The plateaus are not a shortcut; they are an idealization chosen so every law reads exactly. What the laws consume are AREAS and EXTREMES: the pulse\u2019s area is its torque integrated over its angle, and a smooth pulse with the same area feeds the same energy into the same climb; the walk\u2019s maximum sits at the same angle either way. A real trace\u2019s small ripples — the back-eddies around the mean line that never leave the envelope the plateaus bound — add wiggles to the walk without moving its extremes, so ΔE, the two coefficients, and the sizing law all carry over unchanged. That is why the examination register draws stepped diaries and why working engineers smooth them freely: the craft lives in the envelope, not in the texture. The one habit the idealization demands is vigilance about the envelope itself — a walk whose ripples overshoot the plateau endpoints (a resonance spike inside the compression stroke, say) breaks the idealization\u2019s promise, and the honest response is to walk the REAL trace, not to trust the tidy one.' },
    { kind: 'heading', text: 'The two coefficients' },
    { kind: 'para', text: 'Fluctuation is priced twice, once in energy and once in speed, and the two prices are the chapter\u2019s exchange rate. The coefficient of fluctuation of energy divides the energy swing by the cycle\u2019s work: C_E = ΔE/W_cyc = 2000/4000 = 0.5 exactly — our register\u2019s pulse is ferocious, half the cycle\u2019s work arriving in one-sixth of a radian, which is precisely the single-cylinder\u2019s honest character. The coefficient of fluctuation of speed does the same for the shaft: C_s = (ω_max − ω_min)/ω̄, and the engine form the exams prefer, C_s = 2(ω_max − ω_min)/(ω_max + ω_min), is the same ratio with the arithmetic mean in the denominator — identical to the ω̄ form whenever the band is symmetric about the mean, which a flywheel riding a periodic diary makes it. Our register designs to C_s = 0.02: the flywheel holds the shaft between ω_min = 31.415927 × 0.99 = 31.101767 and ω_max = 31.415927 × 1.01 = 31.730086 rad s⁻¹ — that is, between 297 and 303 rpm, a ±1% band drawn in fig 7.1.3. Check the exam form: 2 × (31.730086 − 31.101767)/(31.730086 + 31.101767) = 0.626159/62.831853 = 0.02, and in rpm 2(303 − 297)/600 = 12/600 = 0.02. Three roads, one number.' },
    { kind: 'figure', caption: 'fig 7.1.3 — the speed band: ±1% about ω̄ = 31.415927, from 297 to 303 rpm; C_s = 0.02 read three ways.', svg: tomUF3() },
    { kind: 'para', text: 'Where do design C_s values live? The exam register carries the convention honestly: alternators and electric generating sets run tight, C_s around 0.002 to 0.005, because a flickering shaft frequency is a flickering mains frequency; machine tools sit near 0.05; punching and shearing presses accept 0.1 to 0.2, because the customer buys holes, not hertz. Our engine\u2019s 0.02 and our press\u2019s 0.1 below both sit inside their classes. What matters for the craft is not memorizing the table but reading it as a price list: every tightening of the band costs flywheel mass, and the next section prices that cost exactly.' },
    { kind: 'para', text: 'A designer also reads the two coefficients TOGETHER, because their ratio tells the character of the duty before any iron is cut. C_E prices what the diary DEMANDS (the swing as a fraction of the cycle\u2019s work); C_s prices what the design GRANTS (the speed tolerance); and the sizing law is the exchange desk between them, charging inertia for the translation. A duty with a fat C_E and a thin C_s — our engine, half the cycle\u2019s work swinging inside a two-percent band — is the expensive corner: big swing, tight leash. A duty with a thin C_E granted a fat C_s — a smooth multi-cylinder engine content to wander a few percent — needs almost no wheel at all, which is why six-cylinder engines carry modest flywheels while single-cylinder farm engines carry barn-door ones. Between those poles the law is a straight exchange rate, and every design decision in this chapter is just choosing where on that line to stand.' },
    { kind: 'heading', text: 'The flywheel sizing law' },
    { kind: 'para', text: 'One line closes the loop between the diary and the iron. A flywheel of inertia I spinning at ω̄ banks kinetic energy E = I·ω̄²/2; let the speed swing by its band and the energy swing is ΔE = I·ω̄²·C_s to first order in the small band — the standard result, and exact enough that the exam register carries it as the sizing law. Solve for the inertia: I = ΔE/(ω̄²·C_s). Our register: I = 2000/(986.960440 × 0.02) = 2000/19.739209 = 101.321184 kg·m² — exactly 1000/π², a number the engine prints to the last digit because every input was chosen exact. Read the law\u2019s levers before the arithmetic: ΔE is the diary\u2019s fault, C_s is the tolerance\u2019s demand, and ω̄² is the designer\u2019s cheapest resource — the same inertia does sixteen times the smoothing work per unit band at twice the speed, which is why small high-speed flywheels beat giant slow ones and why flywheels for energy storage race toward exotic rim speeds.' },
    { kind: 'para', text: 'Inertia becomes iron through the thin-rim model. Most of a well-proportioned flywheel\u2019s inertia lives in its rim, because the model I = m·k² weights every kilogram by the SQUARE of its distance k from the axis — a kilogram at the rim counts for what dozens weigh at the hub. Our rim: k = 0.45 m (mean radius), so m_rim = I/k² = 101.321184/0.2025 = 500.351439 kg. Cast iron at ρ = 7200 kg·m⁻³ formed into a rim of depth 0.12 m: the annular cross-section must carry A = m_rim/(ρ·2πk) = 500.351439/(7200 × 2.827433) = 0.024578 m², so the radial thickness is 0.204818 m. Fig 7.1.4 draws the wheel to scale with the pinned ledger on its right: inertia, mass, section, thickness — four rows, one law each. The spokes and hub complete the drawing, and their honest role is strength, not storage: they carry the bending between rim and hub while contributing almost nothing to I, which is why the sizing ledger is the rim\u2019s alone.' },
    { kind: 'figure', caption: 'fig 7.1.4 — the rim to scale: mean radius 0.45 m, depth 0.12 m, thickness 0.204818 m, 500.35 kg of cast iron carrying the full 101.321184 kg·m² by the thin-rim model.', svg: tomUF4() },
    { kind: 'callout', tone: 'warn', title: 'The examination trap', text: 'Two classic slips live in the sizing law. First, using ω_max or ω_min where ω̄ belongs — the law prices the band about the MEAN, and C_s already carries the band\u2019s width. Second, squaring the wrong thing: ω̄² sits in the denominator squared, so a speed misread doubles its damage. And a third, quieter one: ΔE is the WALK\u2019S maximum minus minimum, not the largest single piece of the diary — walk first, subtract second.' },
    { kind: 'heading', text: 'The rim\u2019s other life: stress' },
    { kind: 'para', text: 'Inertia is only half the rim\u2019s story; the other half is the stress the spin itself creates, and it caps the speed the sizing law is allowed to run at. Spin a free ring and every element of it is flung outward, loading the ring in tension all around its circumference — the rotating-ring stress that the reference literature derives from the thick-cylinder theory with inertia forces standing in for pressure. For a thin ring the classical result is compact: the hoop tension scales as \u03c3 = \u03c1\u00b7v\u00b2, the rim material\u2019s density times the SQUARE of the rim\u2019s peripheral speed v = \u03c9\u00b7k. Read the two registers through that lens. Register E\u2019s rim spins at v = 31.415927 \u00d7 0.45 = 14.137167 m s\u207b\u00b9 — brisk but comfortable. The energy-storage world\u2019s exotic rims race toward hundreds of metres per second precisely because \u03c3 grows with v\u00b2: doubling the rim speed quadruples the stress, and every material has a tensile ceiling.' },
    { kind: 'para', text: 'The material census follows from that ceiling. Cast iron — our register\u2019s 7200 kg\u00b7m\u207b\u00b3 choice — is cheap, casts into an annulus without machining, and damps vibration, but it is weak in tension, which is why classic engine flywheels live at modest rim speeds and why cracked flywheels are a classic failure folklore. Steel carries three to five times the tensile stress, so the same C_s at the same radius can be bought with a lighter, faster rim; the modern FES machines pair high-strength steels or composites with vacuum housings and magnetic bearings to escape the air drag that would otherwise eat the store. For our registers the lesson is quieter but real: the sizing law decides HOW MUCH inertia, the stress law decides WHERE and HOW FAST it may live, and a design that ignores the second question sizes a wheel that spins apart. The rim\u2019s depth and thickness then belong to both laws at once — enough section to carry the hoop tension, enough radius to make the inertia cheap.' },
    { kind: 'heading', text: 'The press duty' },
    { kind: 'para', text: 'The engine\u2019s diary is periodic and gentle in its extremes; the punching press is the opposite animal, and the second register shows the same law carrying it. Our press makes 30 punches per minute — one cycle every 2 seconds — and each punch shears a hole costing E_punch = 1500 J, delivered almost instantly. The electric motor behind it is no giant: a flat 1 kW line, chosen because the AVERAGE demand is modest. Check the average: one punch per 2 s costs 1500/2 = 750 W of mean power, and the motor\u2019s 1000 W covers it with margin for friction. But during the 0.1 s stroke itself the motor delivers only 1000 × 0.1 = 100 J — the remaining 1500 − 100 = 1400 J must come from somewhere, instantly, or the press stalls mid-shear. That somewhere is the flywheel: it gives up 1400 J in the burst and the motor quietly rebuilds the store over the remaining 1.9 seconds. The maximum fluctuation is the deficit itself, ΔE = 1400 J — no integration needed, because the diary\u2019s biggest swing IS the burst.' },
    { kind: 'figure', caption: 'fig 7.1.5 — the press profile: the 15 kW burst for 0.1 s against the motor\u2019s flat 1 kW line; the flywheel gives 1400 J in the burst and the motor rebuilds it over 1.9 s.', svg: tomUF5() },
    { kind: 'para', text: 'Size the press rim by the same line: I = ΔE/(ω̄²·C_s) with the press running at ω̄ = 20 rad s⁻¹ and a coarse, honest C_s = 0.1: I = 1400/(400 × 0.1) = 35 kg·m² exactly. At k = 0.5 m the rim mass is 35/0.25 = 140 kg exactly — a wheel a crane forks into place, not a monument. The speed band: 20 × (1 ± 0.05) = 19 to 21 rad s⁻¹, and the exam form agrees, 2(21 − 19)/(21 + 19) = 4/40 = 0.1. Compare the two registers and the design lesson lands: the engine\u2019s flywheel is three times heavier (500.35 against 140 kg) not because its burst is bigger — 2000 J against 1400 J — but because its TOLERANCE is twelve times tighter (0.02 against 0.1) and its shaft slower. The press buys cheap smoothing with a coarse band; the alternator-class engine pays full price. C_s is where the money goes.' },
    { kind: 'para', text: 'The press register also carries the flywheel\u2019s economic argument, and it is worth stating as a design price tag. Without the flywheel, the motor driving the punch must deliver 1500 J inside the 0.1 s stroke — a 15 kW machine — sized for the burst it meets twice a second and idling near zero the rest of the cycle, fat, hot, and expensive. With the flywheel, the same press runs on a 1 kW motor: the mean demand is 1500/2 = 750 W, the nameplate carries a margin over that for friction and the return stroke, and the rim converts a 15 kW moment into a steady 0.75 kW average plus a 1400 J reservoir. The motor\u2019s copper, the supply\u2019s connection, the drive\u2019s rating — all shrink by a factor of fifteen, paid for with 140 kg of rotating iron. That trade is the flywheel\u2019s oldest commercial secret, and the reason every press shop, every hammer forge, and every reciprocating compressor carries one: the wheel buys a small motor the right to do big work slowly.' },
    { kind: 'heading', text: 'What the flywheel cannot do' },
    { kind: 'para', text: 'Close the seat with the honest boundary, because it sets the next two seats\u2019 agenda. Everything the flywheel did here rides INSIDE one cycle: the pulse and the drags balance to the joule, the speed rippling 297 to 303 rpm and returning every revolution. Ask the flywheel to answer a different disturbance — the load itself changes, a bigger batch of steel, a colder billet, a hill on the road — and it has no answer. A heavier load drains the store cycle after cycle; the MEAN speed sinks; no rim, however massive, can bank a trend, because a trend has no returning pulse to hand the energy back. Regulating that mean speed is a different office with a different instrument: the governor, which watches the shaft and moves the fuel supply until the mean re-seats. The flywheel answers the cycle; the governor answers the season. Fig 7.1.6 draws the two loops side by side, and the next two seats build the second one whole — the family (7.2) and the character traits that decide how well any member of it governs (7.3).' },
    { kind: 'figure', caption: 'fig 7.1.6 — the two loops: the flywheel\u2019s cycle-level banking at C_s = 0.02, and the governor\u2019s load-level re-seating of the mean — one office each.', svg: tomUF6() },
    { kind: 'para', text: 'One continuity note belongs in the chapter\u2019s ledger, because the shelf has been quietly preparing this seat for six chapters. The engine line has carried \u03c9 = 20 rad s\u207b\u00b9 since chapter 1\u2019s first crank turn; chapter 6 put a planetary set on that line and priced the planet\u2019s own spin; this seat put the LINE ITSELF under the diary and sized the wheel that holds it honest — register E\u2019s \u03c9\u0304 = 10\u03c0 = 31.415927 rad s\u207b\u00b9 is the same shaft read at 300 rpm. The governor seats that follow inherit the same shaft: 7.2\u2019s Watt and Porter heights, Hartnell radii and sleeve lifts all price themselves against speeds of this same class, and 7.3\u2019s hunting oscillates ABOUT this register\u2019s mean. A reader who has tracked \u03c9 from the mechanism chapters through the gear trains holds this chapter\u2019s most valuable asset — the sense that these are one machine\u2019s story told in ledgers, not a tour of disconnected topics.' },
    { kind: 'terms', items: [
      { term: 'turning-moment diagram', def: 'the torque delivered at the crank plotted against crank angle over one cycle — the engine\u2019s diary; also called the crank-effort diagram.' },
      { term: 'mean torque', def: 'T_mean = P/ω̄; the constant torque that would deliver the same cycle work, W_cyc = T_mean·θ_cycle.' },
      { term: 'maximum fluctuation of energy', def: 'ΔE = E_max − E_min, the biggest swing of the cumulative energy walk about its baseline; the flywheel\u2019s whole job, priced.' },
      { term: 'coefficient of fluctuation of energy', def: 'C_E = ΔE/W_cyc — the energy swing as a fraction of the cycle\u2019s work.' },
      { term: 'coefficient of fluctuation of speed', def: 'C_s = (ω_max − ω_min)/ω̄, exam-equivalently 2(ω_max − ω_min)/(ω_max + ω_min); the speed tolerance the design buys.' },
      { term: 'flywheel sizing law', def: 'ΔE = I·ω̄²·C_s, solved as I = ΔE/(ω̄²·C_s); converts a diary\u2019s swing and a tolerance into inertia.' },
      { term: 'thin-rim model', def: 'I = m·k² with the inertia concentrated at the rim radius of gyration k — the sizing step from inertia to rim mass and cross-section.' },
      { term: 'the division of labor', def: 'the flywheel smooths the per-cycle ripple; the governor re-seats the mean speed when the load changes — neither can do the other\u2019s office.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 7.1', items: [
      { q: 'Over one full cycle of a turning-moment diagram, the area above the mean-torque line compared with the area below it is:',
        options: [
          'exactly equal — the diary balances',
          'strictly greater — the pulse dominates',
          'strictly smaller — the drags dominate',
          'equal only for four-stroke engines',
          'unrelated to the mean speed',
        ], answer: 0, explain: 'The mean line is DEFINED as the constant torque delivering the same cycle work, so the surplus above it exactly repays the deficit below it over one cycle — otherwise the engine would gain or lose energy every revolution and run away. Options B and C describe transient slices of the cycle, not the closed integral; option D is false because the balance holds for any cycle length, 2π or 4π; option E misses that the balance is precisely what pins the mean speed the diary is drawn against.' },
      { q: 'Our register\u2019s engine runs at N = 300 rpm delivering P = 20 kW. Its mean torque T_mean is closest to:',
        options: [
          '636.619772 N·m',
          '66.666667 N·m',
          '2000 N·m',
          '3183.098862 N·m',
          '4000 N·m',
        ], answer: 0, explain: 'T_mean = P/ω̄ with ω̄ = 2π × 300/60 = 10π = 31.415927 rad s⁻¹: T_mean = 20000/31.415927 = 2000/π = 636.619772 N·m. Option B is power divided by rpm as if rpm were radians per second; option C is the raw 2000/10 slip; option D is 100π, a factor-of-5 overshoot from using 60/6 wrongly; option E is the cycle WORK in joules wearing torque\u2019s units — the unit check alone kills it.' },
      { q: 'The register\u2019s energy walk reads cumulative [0, 2000, 1200, 0]. The maximum fluctuation of energy ΔE is:',
        options: [
          '2000 J',
          '800 J',
          '1200 J',
          '3200 J',
          '4000 J',
        ], answer: 0, explain: 'ΔE = E_max − E_min = 2000 − 0 = 2000 J — the walk\u2019s highest point against its lowest, not the largest single step. The 800 J option is the compression drag alone; the 1200 J one the motoring drag; the 3200 J one sums the drags against the pulse, double-counting the balance; and 4000 J is the whole cycle work, which is the denominator of C_E, not the swing.' },
      { q: 'With ΔE = 2000 J, ω̄ = 10π rad s⁻¹ and a design C_s = 0.02, the flywheel inertia I = ΔE/(ω̄²·C_s) works out to:',
        options: [
          '10.132118 kg·m²',
          '50.660592 kg·m²',
          '101.321184 kg·m²',
          '1013.211836 kg·m²',
          '1.013212 kg·m²',
        ], answer: 2, explain: 'ω̄² = 986.960440 and ω̄²·C_s = 19.739209, so I = 2000/19.739209 = 101.321184 kg·m² — exactly 1000/π². The 1013.211836 option is the correct value ten times too large (inflating ω̄² by ten); the 10.132118 one is ten times too small; 50.660592 halves ΔE as if the band were half-symmetric; and 1.013212 loses three orders — the powers of ten around ω̄² ≈ 987 are exactly where this question earns its marks.' },
      { q: 'The press register gives the flywheel 1400 J to supply per cycle because:',
        options: [
          'the motor delivers nothing during the stroke',
          '1500 J is stored per punch and released fully',
          'the 30 punches per minute demand 1400 W of mean power',
          'friction consumes 100 J of every punch',
          'the motor supplies 100 J during the 0.1 s stroke and the rim pays the 1400 J rest',
        ], answer: 4, explain: 'During the 0.1 s stroke the 1 kW motor delivers 1000 × 0.1 = 100 J, so the deficit the flywheel must cover instantly is 1500 − 100 = 1400 J — the burst minus the motor\u2019s contribution. The nothing-during-the-stroke option forgets the motor entirely (that would make ΔE = 1500); the full-release option confuses storage with delivery; the 1400 W mean-power option fails the arithmetic (30 punches per minute costs 750 W of mean power — the motor\u2019s 1 kW covers it with margin); and the friction option invents a loss the register never priced.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 7.1', sets: [
      { level: 'L1', questions: [
        { q: 'What exactly does the mean-torque line of a turning-moment diagram represent, and why does its position make the two areas equal?',
          solution: [
            'T_mean = P/ω̄: the constant torque that would deliver the same work over the same cycle angle, W_cyc = T_mean·θ_cycle.',
            'Any torque excess above that line deposits surplus energy into the store; any deficit withdraws it.',
            'Over the closed cycle the store must return to its starting level — the engine cannot gain or lose energy per cycle and stay in steady operation.',
            'Hence ∫(T − T_mean)dθ = 0 over the cycle: the areas above and below cancel exactly.',
          ], answer: 'The constant torque delivering the same cycle work (T_mean = P/ω̄); the closed-cycle energy balance forces the areas above and below it to be exactly equal.' },
        { q: 'Distinguish the coefficient of fluctuation of energy from the coefficient of fluctuation of speed, and give our register\u2019s value of each.',
          solution: [
            'C_E = ΔE/W_cyc prices the ENERGY swing against the cycle\u2019s work — a property of the diary alone.',
            'C_s = (ω_max − ω_min)/ω̄ (equivalently 2(ω_max − ω_min)/(ω_max + ω_min)) prices the SPEED tolerance the design buys.',
            'Register E: C_E = 2000/4000 = 0.5 EXACT; C_s = 0.02 by design (297 to 303 rpm about 300).',
            'They connect only through the sizing law: I = ΔE/(ω̄²·C_s) = (C_E·W_cyc)/(ω̄²·C_s).',
          ], answer: 'C_E = 0.5 (the diary\u2019s energy swing over its 4000 J cycle work); C_s = 0.02 (the designed speed band 297–303 rpm).' },
        { q: 'Why does a well-proportioned flywheel put its mass in a thin rim rather than a fat disc?',
          solution: [
            'The kinetic store is E = I·ω²/2 with I = Σm·k² — every kilogram counts by the SQUARE of its radius.',
            'A kilogram at the rim (large k) contributes far more inertia than one near the hub.',
            'So the thin-rim model I = m·k² buys the required I with the least total mass: our register needs 500.35 kg at k = 0.45 m.',
            'The spokes and hub then carry strength duties, not storage — they add little to I.',
          ], answer: 'Because I = Σm·k² weights mass by radius squared: rim-placed kilograms buy the most inertia per kilogram, so the thin rim minimizes the wheel\u2019s mass for a required I.' },
      ] },
      { level: 'L2', questions: [
        { q: 'A second single-cylinder engine\u2019s diary walks [0, +900, −300, −600] joules over its cycle, with a cycle work of 1800 J. Find E_max, E_min, ΔE and C_E, and draw the walk.',
          figures: [{ caption: 'the L2 walk: pulse +900, drag −300, drain −600 → cumulative [0, 900, 600, 0]; ΔE = 900 J, C_E = 0.5 EXACT', svg: tomUS1() }],
          solution: [
            'Cumulate the walk: start 0; after the pulse 0 + 900 = 900; after the first drag 900 − 300 = 600; after the second drag 600 − 600 = 0 — the cycle closes, as it must.',
            'E_max = 900 J (the pulse\u2019s end), E_min = 0 (the baseline), so ΔE = 900 − 0 = 900 J.',
            'C_E = ΔE/W_cyc = 900/1800 = 0.5 EXACT — the same ferocity class as register E.',
            'The figure draws the walk: climb to 900, drain to 600, drain to 0.',
          ], answer: 'E_max = 900 J, E_min = 0, ΔE = 900 J, C_E = 900/1800 = 0.5 EXACT.' },
        { q: 'For that same engine, the design tolerance is C_s = 0.03 at ω̄ = 40 rad s⁻¹. Size the flywheel inertia I.',
          solution: [
            'Sizing law: I = ΔE/(ω̄²·C_s).',
            'Substitute: I = 900/(1600 × 0.03) = 900/48.',
            'I = 18.75 kg·m² exactly.',
            'Sanity read: a slower, tighter-tolerance job than register E needs a proportionally smaller wheel because the burst is smaller (900 against 2000 J).',
          ], answer: 'I = 900/(1600 × 0.03) = 18.75 kg·m² EXACT.' },
        { q: 'A four-stroke twin delivers its 8 kJ cycle work over θ_cycle = 4π with a mean torque of 636.619772 N·m. Verify the mean from the work, and state its shaft power at ω̄ = 10π rad s⁻¹.',
          solution: [
            'T_mean = W_cyc/θ_cycle = 8000/(4π) = 8000/12.566371 = 636.619772 N·m — the same number as register E, by construction.',
            'Power = T_mean·ω̄ = 636.619772 × 31.415927 = 20000 W.',
            'The check: 8 kJ per cycle at 300 rpm = 5 cycles per second → 8 × 5 = 40 kJ/s?? — careful: 300 rpm with a 4π cycle is 2.5 cycles per second → 8000 × 2.5 = 20000 W ✓.',
            'The two roads (per-cycle work × cycle rate, and T_mean·ω̄) agree: 20 kW.',
          ], answer: 'T_mean = 8000/(4π) = 636.619772 N·m; P = T_mean·ω̄ = 20000 W — confirmed by 2.5 cycles/s × 8 kJ.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Register E\u2019s flywheel holds the shaft to C_s = 0.02 about 300 rpm. State ω_min, ω_max, and verify C_s with the two-speed exam form.',
          solution: [
            'Band half-width: C_s/2 = 0.01 about the mean.',
            'ω_min = 31.415927 × 0.99 = 31.101767 rad s⁻¹; ω_max = 31.415927 × 1.01 = 31.730086 rad s⁻¹.',
            'In rpm: 297 and 303 EXACT.',
            'Exam form: 2(ω_max − ω_min)/(ω_max + ω_min) = 2 × 0.626159/62.831853 = 0.02 ✓ (and 2 × 6/600 = 0.02 in rpm).',
          ], answer: 'ω_min = 31.101767 (297 rpm), ω_max = 31.730086 (303 rpm); 2(303−297)/600 = 0.02 ✓.' },
        { q: 'An alternator-class set must hold C_s = 0.004 with a diary swing of ΔE = 1200 J at ω̄ = 50 rad s⁻¹. Size I, then state what doubling the tolerance to 0.008 would save.',
          solution: [
            'I = ΔE/(ω̄²·C_s) = 1200/(2500 × 0.004) = 1200/10 = 120 kg·m².',
            'At C_s = 0.008: I = 1200/(2500 × 0.008) = 1200/20 = 60 kg·m².',
            'The saving is exact halving: the inertia is inversely proportional to the tolerance.',
            'Read: two-thousandths of band costs 60 kg·m² of iron at this speed — the price list of tight frequency.',
          ], answer: 'I = 120 kg·m² at C_s = 0.004; halving to 60 kg·m² at 0.008 — I scales exactly as 1/C_s.' },
        { q: 'Register E\u2019s rim runs at k = 0.45 m with ρ = 7200 kg·m⁻³ and depth 0.12 m. Recompute the rim mass and thickness, then state the thickness if the depth were halved at the same mass.',
          solution: [
            'm_rim = I/k² = 101.321184/0.2025 = 500.351439 kg.',
            'A = m_rim/(ρ·2πk) = 500.351439/(7200 × 2.827433) = 0.024578 m²; thickness = A/depth = 0.204818 m.',
            'Halve the depth to 0.06 m at the same mass: thickness = 0.024578/0.06 = 0.409637 m.',
            'Read: the rim grows radial thickness, not radius — the mass and inertia are unchanged because k is unchanged.',
          ], answer: '500.351439 kg, 0.204818 m thick; at half depth the same rim is 0.409637 m thick.' },
      ] },
      { level: 'L4', questions: [
        { q: 'A bigger press punches with E_punch = 1800 J over a 0.12 s stroke, driven by a 1.2 kW motor at ω̄ = 24 rad s⁻¹ with C_s = 0.1. Find ΔE, size I, and give the rim mass at k = 0.5 m.',
          figures: [{ caption: 'the L4 re-size: ΔE = 1800 − 144 = 1656 J; I = 1656/57.6 = 28.75 kg·m² EXACT; m_rim = 115 kg EXACT at k = 0.5 m', svg: tomUS2() }],
          solution: [
            'The motor\u2019s contribution during the stroke: 1200 × 0.12 = 144 J.',
            'The deficit the flywheel covers: ΔE = 1800 − 144 = 1656 J EXACT.',
            'I = ΔE/(ω̄²·C_s) = 1656/(576 × 0.1) = 1656/57.6 = 28.75 kg·m² EXACT.',
            'm_rim = I/k² = 28.75/0.25 = 115 kg EXACT.',
          ], answer: 'ΔE = 1656 J; I = 28.75 kg·m² EXACT; m_rim = 115 kg EXACT at k = 0.5 m.' },
        { q: 'Why may the press accept C_s = 0.1 while the engine register insists on 0.02? Answer as a designer, with the register\u2019s two rim masses as evidence.',
          solution: [
            'The press sells holes: its customer tolerates a 19–21 rad s⁻¹ band, because punch geometry does not care about a few percent of shaft speed.',
            'The engine (alternator class) sells frequency and smooth torque: a ±1% band at 0.02 is the contract.',
            'The price evidence: register E needs 500.35 kg of rim for its 0.02 at ω̄ = 10π; the press needs 140 kg for its 0.1 at ω̄ = 20.',
            'The law I = ΔE/(ω̄²·C_s) shows tolerance is a purchased commodity: loosen C_s and the iron bill shrinks proportionally.',
          ], answer: 'The band is a bought tolerance: holes forgive 0.1, frequency does not forgive 0.02\u2019s absence — hence 140 kg against 500.35 kg of rim.' },
        { q: 'Register E\u2019s diary is redrawn so the pulse arrives LAST in the cycle (drags first, pulse last). Does ΔE change? Walk the redrawn diary to prove your answer.',
          solution: [
            'Redrawn walk: start 0; drag −800 → the store goes NEGATIVE, −800; drag −1200 → −2000; pulse +2000 → 0, closing the cycle.',
            'E_max = 0, E_min = −2000 → ΔE = 2000 J — UNCHANGED.',
            'The baseline shifted (the walk now lives below zero), but ΔE = max − min is baseline-free.',
            'The flywheel\u2019s size does not care when in the cycle the pulse lands — only how far the walk swings.',
          ], answer: 'No: the walk reads [0, −800, −2000, 0], E_max = 0, E_min = −2000, ΔE = 2000 J — the same swing on a shifted baseline.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A designer proposes meeting register E\u2019s C_s = 0.02 at HALF the speed (ω̄ = 5π rad s⁻¹) with the same ΔE = 2000 J. Compute the new inertia and the rim mass at the same k = 0.45 m, and state the design verdict.',
          solution: [
            'I = ΔE/(ω̄²·C_s) = 2000/((5π)² × 0.02) = 2000/(246.740110 × 0.02) = 2000/4.934802 = 405.284734 kg·m².',
            'm_rim = I/k² = 405.284734/0.2025 = 2001.406103 kg.',
            'That is four times register E\u2019s 500.351439 kg — the ω̄² in the denominator halves twice when the speed halves.',
            'Verdict: refuse the proposal — slow flywheels are monstrously heavy; buy speed, not iron (the reason FES rims race toward high rim speeds).',
          ], answer: 'I = 405.284734 kg·m², m_rim = 2001.406103 kg — fourfold iron for half speed; the verdict is to run faster, not heavier.' },
        { q: 'The register\u2019s engine is rebuilt as a four-stroke with the SAME 20 kW at the same 300 rpm and the same C_s = 0.02, its diary spread over θ_cycle = 4π with proportionally similar shape. What happens to ΔE and to the required I?',
          solution: [
            'Cycle work doubles with the cycle angle at the same mean torque: W_cyc = 636.619772 × 4π = 8000 J.',
            'A proportionally similar diary keeps C_E, so ΔE = C_E·W_cyc = 0.5 × 8000 = 4000 J.',
            'I = ΔE/(ω̄²·C_s) = 4000/19.739209 = 202.642367 kg·m² — exactly double register E.',
            'Read: the same power over more crank time halves the per-cycle ferocity per radian BUT doubles the cycle work — the walk\u2019s swing doubles with it; the flywheel grows because ΔE grew.',
          ], answer: 'ΔE doubles to 4000 J (same C_E over doubled W_cyc) and I doubles to 202.642367 kg·m².' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the seat as an examiner: state precisely what the flywheel CAN regulate, what it CANNOT, and which instrument takes the case it cannot — then justify with one sentence why a bigger rim is no answer to the load problem.',
          solution: [
            'CAN: the within-cycle energy ripple — the diary\u2019s own pulse and drags — held to the designed C_s (register E: 297–303 rpm about 300).',
            'CANNOT: a change in the LOAD itself, which shifts the MEAN speed over many cycles; the walk\u2019s baseline drifts and never returns on its own.',
            'The instrument: the governor, which senses the shaft and re-seats the mean by moving the fuel supply (seat 7.2\u2019s office).',
            'Why not more iron: a trend has no returning pulse to hand energy back — banking works only because the diary balances per cycle; against a one-way drift, more inertia merely delays the sink (and taxes every cycle\u2019s bearing friction while it delays).',
          ], answer: 'The flywheel regulates the per-cycle ripple (holding C_s); it cannot re-seat a drifted mean under a changed load — that is the governor\u2019s office, and no rim can bank a trend because a trend never repays.' },
      ] },
    ] },
  ],
}


export const chapter7: Chapter = {
  number: 7,
  slug: 'flywheels-and-governers',
  title: 'Flywheels, Turning Moments and Governors',
  summary:
    'Turning-moment diagrams against crank angle; coefficient of fluctuation of speed and energy; flywheel rim and spoke sizing for engines and presses; then the governor family — Porter, Proell, Hartnell and Wilson-Hartnell with sensitiveness, stability, isochronism and hunting priced; governor effort and power.',
  status: 'in-progress',
  lessons: [lessonTom701],
  plannedLessons: [
    'The Governor Family',
    'Sensitiveness, Stability, Hunting',
  ],
}
