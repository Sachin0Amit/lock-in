import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 7 "Flywheels, Turning Moments and
 * Governors" — OPEN (2 of 3), the staged close of ENG RUN 48.
 *
 * AUTHORED IN ENG RUN 47 (2026-12-27, the 07:35 IST fire): seat 7.1
 * 'Turning-Moment Diagrams and the Flywheel' (tom701) authored whole by
 * the orchestrator direct-write on the banked spec after the wave died
 * empty twice (cycles nine and ten — the degraded-gateway law).
 * AUTHORED IN ENG RUN 48 (2026-12-27, the 13:35 IST fire): seat 7.2
 * 'The Governor Family' (tom702) authored whole by the swarm first-try
 * (the wave landed — 7,554 counted words, key [0,0,1,0,3], 6 body + 2
 * solution figures, programmatic bbox audit 0 text overlaps); seat 7.3's
 * agent died empty twice and the 35-minute law closed the run — 7.3 rides
 * RUN 49 DEBT-FIRST on its banked spec (spec-tom703.md — bank
 * always-parse, a staged seat never ships; the RUN 53 staged-close
 * precedent). RUN 48 also PAID the thrice-ridden ch.5 90-issue SVG audit
 * bank at source (ch-05.ts re-audit 0 issues × 24 figures via the run-48
 * file:// harness).
 * The verify-first ground was banked pre-prose (the pin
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
 * THE SEATS SHIPPED: 7.1 (tom-turning-moment-flywheel, key [0,0,0,2,4],
 * helper tomU c406/f406) and 7.2 (tom-governor-family, key [0,0,1,0,3],
 * helper tomV c407/f407) — each 6 body + 2 solution figures.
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

// seat 7.2 (tom702), ENG RUN 48 — theory-of-machines ch.7 'Flywheels, Turning
// Moments and Governors', lesson 'The Governor Family'. Authored on the banked
// spec (spec-tom702.md) per the staged-writing law: helper family tomV (c407,
// f407), fully self-contained — no imports from any other part. Every number
// rides scripts/pin_check_tm7.py (68 checks, 0 FAILURES) sections C3-C4 at
// engine truth exactly, g = 9.81 m s⁻².
// REGISTER W (Watt): h = g/ω²; N=60 → h=0.248490 m; N=120 → h=0.062123 m;
//   h·N² = 894.565 (the textbook's 895 convention, named honestly as rounded).
// Porter ledger: m=4, M=20, equal arms (K=1), h=0.2 → ω²=294.3 rad² s⁻²,
//   N=163.819846 rpm; at h=0.19: sensitiveness 0.025978.
// REGISTER H (Hartnell): m=2 kg balls, a=0.15 m ball arm, b=0.10 m roller arm
//   (a/b=1.5), r₁=0.10 m at N₁=300 rpm (ω₁=31.415927): Fc₁=197.392088 N;
//   S₁=2(a/b)·Fc₁=592.176264 N; spring s=16000 N·m⁻¹ → preload y₀=0.037011 m;
//   at N₂=330 rpm (+10%, ω₂=34.557519): r₂=0.135517 m, Δy=0.023678 m,
//   S₂=971.024692 N; effort (S₂−S₁)/2=189.424214 N; power 4.485192 J;
//   stability check: reflected stiffness s·b²/(2a²)=3555.556 > m·ω₂²=2388.444.
// Exercise sub-registers (pinned in the spec): S1 the Watt re-read at N=90 →
//   h=0.11044009 m, h·N²=894.565; S2 the Hartnell re-solve at N₂=315 (+5%):
//   ω₂=32.986723, r₂=0.11466873, Δy=0.00977915, S₂=748.642683, effort
//   78.233209 N, power 0.765054 J.
// Derived-in-prose numbers (each trivially recomputed from the registers at
// double precision): ω(60)=6.283185, ω(120)=12.566371, ω(90)=9.424778;
//   ω²(60)=39.478418, ω²(120)=157.913670, ω²(90)=88.826440; Porter
//   ω=17.155174, h=0.19 → ω²=309.789474, N₂=168.075616; Hartnell
//   ω₂²=1194.222133, Fc₂=323.674897, y₂=S₂/s=0.060689; 315-case
//   Fc₂=249.547561, ω₂²=1088.123885; m·g=39.24, M·g=196.2 N.
// STUDY-NEVER-REPRODUCE absolute: the Watt/Porter/Hartnell registers are OURS,
// the exposition and every drawing are ours.


// ------------------------------------------------------------------
// helper family tomV — palette c407, font f407 (seat 7.2 only)
// ------------------------------------------------------------------
const c407 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#315f5c', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff' }
const f407 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomVSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomVTxt = (x: number, y: number, s: string, size = 13, color = c407.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f407}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomVLine = (x1: number, y1: number, x2: number, y2: number, color = c407.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomVCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c407.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomVDot = (x: number, y: number, color = c407.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomVArrow = (x1: number, y1: number, x2: number, y2: number, color = c407.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomVLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomVHalo = (x: number, y: number, s: string, size = 13, color = c407.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f407}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomVPoly = (pts: [number, number][], color = c407.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomVRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c407.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomVPill = (cx: number, cy: number, s: string, size = 11.5, color = c407.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c407.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f407}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}
const tomVBadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#eef4f2" stroke="${c407.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f407}" font-size="11" fill="${c407.ink}" text-anchor="middle" font-weight="700">${s}</text>`

// ------------------------------------------------------------------
// body figure F1 — the two-loop division of labor with the fuel linkage
// ------------------------------------------------------------------
const tomVF1 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'TWO OFFICES ON ONE SHAFT — THE ENGINE FEEDS BOTH', 11.5, c407.ink))
  // the engine at the left
  g.push(tomVCirc(150, 200, 56, '#f1f5f9', c407.ink, 2.2))
  g.push(tomVTxt(150, 196, 'the ENGINE', 11, c407.ink, 'middle', '700'))
  g.push(tomVTxt(150, 214, 'shaft N₁ = 300 rpm', 10.5, c407.mid))
  g.push(tomVDot(150, 156, c407.amber, 4))
  // office 1: the flywheel (cycle loop)
  g.push(tomVRect(330, 52, 430, 126, c407.white, c407.sep, 1.5, 8))
  g.push(tomVBadge(356, 80, '1'))
  g.push(tomVTxt(560, 84, 'THE CYCLE OFFICE — the flywheel', 10.5, c407.tealInk, 'middle', '700'))
  const rows1 = [
    'sees the torque diary rise and fall EVERY revolution',
    'banks the pulse, pays the drags, rides the ripple',
    'the mean speed is NOT its business — the mean',
    're-seats itself every closed cycle, unaided',
  ]
  rows1.forEach((L, i) => g.push(tomVTxt(352, 108 + i * 17, L, 9.6, c407.ink, 'start')))
  // office 2: the governor (load loop)
  g.push(tomVRect(330, 218, 430, 126, c407.white, c407.sep, 1.5, 8))
  g.push(tomVBadge(356, 246, '2'))
  g.push(tomVTxt(560, 250, 'THE LOAD OFFICE — the governor', 10.5, c407.amber, 'middle', '700'))
  const rows2 = [
    'watches the MEAN speed drift over many cycles',
    'a changed load sinks the mean; no rim can bank a trend',
    'the governor moves the FUEL SUPPLY until the',
    'mean re-seats — the loop closes through the linkage',
  ]
  rows2.forEach((L, i) => g.push(tomVTxt(352, 274 + i * 17, L, 9.6, c407.ink, 'start')))
  // arrows engine -> offices
  g.push(tomVArrow(196, 172, 324, 122, c407.teal, 2))
  g.push(tomVHalo(238, 134, 'the cycle', 9.5, c407.teal, 'middle'))
  g.push(tomVArrow(196, 228, 324, 274, c407.amber, 2))
  g.push(tomVHalo(240, 266, 'the trend', 9.5, c407.amber, 'middle'))
  // the fuel linkage: governor -> engine (closes the control loop)
  g.push(tomVPoly([[545, 344], [545, 372], [150, 372], [150, 262]], c407.orange, 2.2, 'none'))
  g.push(`<polygon points="150,262 144,274 156,274" fill="${c407.orange}"/>`)
  g.push(tomVHalo(348, 364, 'the fuel linkage: flyball → sleeve → throttle — the governor acts where the fuel enters', 9.5, c407.orange, 'middle'))
  g.push(tomVTxt(400, 404, 'a flywheel cannot average a trend, and a governor cannot flatten a pulse — one shaft, two instruments, two timescales', 10, c407.mid))
  g.push(tomVPill(400, 438, 'the flywheel answers the cycle; the governor answers the season — and acts only through the fuel supply', 11.5))
  return tomVF1Inner(g)
}
const tomVF1Inner = (g: string[]): string =>
  tomVSvg(800, 462, 'The division of labor on one shaft: the engine at 300 rpm feeds two offices — the flywheel in the cycle office banks the per-revolution pulse and drag ripple, while the governor in the load office watches the mean speed drift when the load changes and closes its control loop through the fuel linkage back to the throttle.', g)

// ------------------------------------------------------------------
// body figure F2 — the Watt height law h against N, both register points
// ------------------------------------------------------------------
const tomVF2 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'THE WATT HEIGHT LAW — h = g/ω², THE HEIGHT THE BALLS CAN AFFORD', 11.5, c407.ink))
  const x0 = 100, x1 = 740, yBase = 320, yTop = 62
  const px = (N: number): number => x0 + ((N - 30) * (x1 - x0)) / 210
  const py = (h: number): number => yBase - (h / 0.27) * (yBase - yTop)
  const LAW = 894.5647303782002
  // gridlines + labels
  for (const h of [0, 0.1, 0.2]) {
    g.push(tomVLine(x0 - 6, py(h), x1, py(h), c407.sep, 1, '3 4'))
    g.push(tomVHalo(x0 - 24, py(h) - 6, h === 0 ? '0' : String(h), 9.5, c407.mid, 'end'))
  }
  for (const N of [30, 60, 90, 120, 150, 180, 210, 240]) {
    g.push(tomVLine(px(N), yBase, px(N), yBase + 4, c407.sep, 1.3))
    g.push(tomVTxt(px(N), yBase + 16, String(N), 9.5, c407.mid))
  }
  g.push(tomVArrow(x0 - 16, yBase + 4, x0 - 16, yTop - 6, c407.mid, 1.8))
  g.push(tomVArrow(x0 - 6, yBase, x1 + 22, yBase, c407.mid, 1.8))
  g.push(tomVTxt(x0 - 26, yTop + 6, 'h, m', 10, c407.mid, 'end'))
  g.push(tomVTxt(x1 + 24, yBase + 18, 'N, rpm', 10, c407.mid, 'start'))
  // guide drops for the two register points
  const h60 = 0.2484902028828334, h120 = 0.06212255072070835
  g.push(tomVLine(px(60), py(h60), px(60), yBase, c407.sep, 1.1, '4 4'))
  g.push(tomVLine(x0, py(h60), px(60), py(h60), c407.sep, 1.1, '4 4'))
  g.push(tomVLine(px(120), py(h120), px(120), yBase, c407.sep, 1.1, '4 4'))
  g.push(tomVLine(x0, py(h120), px(120), py(h120), c407.sep, 1.1, '4 4'))
  // the hyperbola h = LAW / N² (the loop starts where h fits the 0.27 m
  // y-scale — below that the curve is honestly off-scale above the canvas)
  const pts: [number, number][] = []
  for (let N = 58; N <= 240.01; N += 2) pts.push([px(N), py(LAW / (N * N))])
  g.push(tomVPoly(pts, c407.ink, 2.6))
  // register points
  g.push(tomVDot(px(60), py(h60), c407.teal, 6))
  g.push(tomVHalo(px(60) + 12, py(h60) - 4, 'N = 60 → h = 0.248490 m', 10.5, c407.teal, 'start', '700'))
  g.push(tomVDot(px(120), py(h120), c407.amber, 6))
  g.push(tomVHalo(px(120) + 12, py(h120) - 10, 'N = 120 → h = 0.062123 m', 10.5, c407.amber, 'start', '700'))
  g.push(tomVHalo(508, 128, 'h·N² = 894.565 everywhere on the curve', 10, c407.tealInk, 'middle', '700'))
  g.push(tomVHalo(508, 146, 'the textbook\u2019s “895” is this constant, rounded', 9.5, c407.mid))
  g.push(tomVHalo(262, 108, 'doubling N QUARTERS h:', 10, c407.ink, 'middle', '700'))
  g.push(tomVHalo(262, 124, 'the same balls, four times less travel', 9.5, c407.mid))
  g.push(tomVTxt(400, 346, 'the collapse of sensitiveness: a 1% speed change swings the balls 4.97 mm at 60 rpm but only 1.24 mm at 120 rpm', 10, c407.mid))
  g.push(tomVPill(400, 382, 'Watt\u2019s governor is gravity\u2019s: the faster the shaft, the smaller the swing the same balls can afford — until it has none left', 11.5))
  return tomVSvg(800, 408, 'The Watt height law: the equilibrium height h equals 9.81 over omega squared, a hyperbola in the shaft speed with the constant h times N squared equal to 894.565; the register points at 60 rpm with height 0.248490 metres and 120 rpm with height 0.062123 metres show the quartering of travel when speed doubles.', g)
}

// ------------------------------------------------------------------
// body figure F3 — the Porter free-body with the pinned weights
// ------------------------------------------------------------------
const tomVF3 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'THE PORTER FREE BODY — GRAVITY PLUS THE SLEEVE\u2019S DEAD WEIGHT', 11.5, c407.ink))
  // spindle axis (broken above the sleeve so no text sits on it)
  g.push(tomVLine(400, 54, 400, 262, c407.sep, 1.6, '5 4'))
  // pivot and arms
  g.push(tomVCirc(400, 70, 6, c407.white, c407.ink, 2))
  g.push(tomVTxt(322, 92, 'equal arms, K = 1', 9.5, c407.mid, 'end'))
  // left ball (arms stop at the rim so the label sits clear)
  g.push(tomVLine(400, 70, 322, 174, c407.ink, 2.4))
  g.push(tomVCirc(310, 190, 20, '#d9f2ee', c407.teal, 2.2))
  g.push(tomVTxt(310, 194, 'm', 11, c407.tealInk, 'middle', '700'))
  // right ball
  g.push(tomVLine(400, 70, 478, 174, c407.ink, 2.4))
  g.push(tomVCirc(490, 190, 20, '#d9f2ee', c407.teal, 2.2))
  g.push(tomVTxt(490, 194, 'm', 11, c407.tealInk, 'middle', '700'))
  // lower links to the sleeve (from the rims down)
  g.push(tomVLine(311, 207, 370, 280, c407.ink, 2))
  g.push(tomVLine(489, 207, 430, 280, c407.ink, 2))
  // the sleeve
  g.push(tomVRect(365, 265, 70, 44, c407.panel, c407.ink, 1.8, 3))
  g.push(tomVTxt(400, 292, 'M = 20 kg', 10, c407.ink, 'middle', '700'))
  // weight arrows
  g.push(tomVArrow(310, 214, 310, 252, c407.amber, 2.2))
  g.push(tomVTxt(300, 238, 'm·g = 39.24 N', 9.5, c407.amber, 'end', '700'))
  g.push(tomVArrow(490, 214, 490, 252, c407.amber, 2.2))
  g.push(tomVTxt(500, 238, 'm·g = 39.24 N', 9.5, c407.amber, 'start', '700'))
  g.push(tomVArrow(400, 311, 400, 342, c407.amber, 2.2))
  g.push(tomVTxt(410, 332, 'M·g = 196.2 N', 9.5, c407.amber, 'start', '700'))
  // centrifugal arrows
  g.push(tomVArrow(288, 190, 240, 190, c407.red, 2.2))
  g.push(tomVTxt(250, 164, 'Fc = m·ω²·r', 9.5, c407.red, 'middle', '700'))
  g.push(tomVArrow(512, 190, 560, 190, c407.red, 2.2))
  g.push(tomVTxt(540, 162, 'Fc = m·ω²·r', 9.5, c407.red, 'middle', '700'))
  // h dimension bracket (right)
  g.push(tomVLine(660, 70, 660, 190, c407.mid, 1.4))
  g.push(tomVLine(650, 70, 666, 70, c407.mid, 1.4))
  g.push(tomVLine(650, 190, 666, 190, c407.mid, 1.4))
  g.push(tomVTxt(668, 126, 'h = 0.2 m', 10, c407.ink, 'start', '700'))
  g.push(tomVTxt(668, 142, 'pivot to ball plane', 8.5, c407.mid, 'start'))
  // ledger box
  g.push(tomVRect(60, 360, 680, 62, c407.white, c407.sep, 1.5, 8))
  g.push(tomVTxt(400, 382, 'THE PORTER LEDGER, PINNED', 10.5, c407.tealInk, 'middle', '700'))
  g.push(tomVTxt(400, 404, 'ω² = g(m+M)/(m·h) = 9.81 × 24/(4 × 0.2) = 235.44/0.8 = 294.3 rad² s⁻² → N = 163.819846 rpm', 10.5, c407.ink, 'middle', '700'))
  g.push(tomVPill(400, 444, 'the sleeve\u2019s dead weight is the Porter\u2019s whole idea: gravity\u2019s extra pull buys fuel-moving authority at a sane height', 11.5))
  return tomVSvg(800, 470, 'The Porter governor free body: two 4 kilogram balls on equal arms under a pivot, each carrying its 39.24 newton weight and an outward centrifugal force, linked down to a 20 kilogram sleeve whose 196.2 newton dead weight enters the balance; the pinned ledger reads omega squared equals 294.3 and the speed 163.819846 rpm at a height of 0.2 metres.', g)
}

// ------------------------------------------------------------------
// body figure F4 — the Hartnell mechanism to scale, both radii + pinned values
// ------------------------------------------------------------------
const tomVF4 = (): string => {
  const g: string[] = []
  const SC = 700 // 1 m = 700 px
  const OX = 120, OY = 130
  const aPx = 0.15 * SC // ball arm 105 px
  const bPx = 0.10 * SC // roller arm 70 px
  const r1x = OX + 0.10 * SC // 190
  const r2x = OX + 0.1355170400820159 * SC // 214.86
  const drop1 = Math.sqrt(aPx * aPx - (r1x - OX) * (r1x - OX)) // 78.26
  const drop2 = Math.sqrt(aPx * aPx - (r2x - OX) * (r2x - OX)) // 45.01
  const b1y = OY + drop1, b2y = OY + drop2
  g.push(tomVTxt(400, 20, 'THE HARTNELL MECHANISM, DRAWN TO SCALE (1 m = 700 px)', 11.5, c407.ink))
  // spindle axis (extended up so the radius arrows start on it)
  g.push(tomVLine(OX, 84, OX, 402, c407.sep, 1.6, '5 4'))
  // radius arrows
  g.push(tomVArrow(OX, 90, r1x, 90, c407.teal, 2))
  g.push(tomVTxt(r1x + 8, 94, 'r₁ = 0.10 m', 10, c407.teal, 'start', '700'))
  g.push(tomVArrow(OX, 106, r2x, 106, c407.amber, 2))
  g.push(tomVTxt(r2x + 8, 110, 'r₂ = 0.135517 m', 10, c407.amber, 'start', '700'))
  // bell crank pivot
  g.push(tomVCirc(OX, OY, 7, c407.white, c407.ink, 2.2))
  g.push(tomVTxt(OX - 14, OY - 10, 'O', 10.5, c407.ink, 'end', '700'))
  // ball arms: solid to r1 ball (stops at the rim), dashed to r2 position
  const armEndX = OX + (aPx - 13) * (r1x - OX) / aPx
  const armEndY = OY + (aPx - 13) * drop1 / aPx
  g.push(tomVLine(OX, OY, armEndX, armEndY, c407.teal, 2.6))
  g.push(tomVLine(OX, OY, r2x, b2y, c407.amber, 2, '5 4'))
  g.push(tomVCirc(r1x, b1y, 13, '#d9f2ee', c407.teal, 2.4))
  g.push(tomVTxt(r1x, b1y + 4, 'm', 10.5, c407.tealInk, 'middle', '700'))
  g.push(tomVCirc(r2x, b2y, 13, c407.white, c407.amber, 2.4, '4 3'))
  g.push(tomVTxt(r1x + 16, 232, 'r₁ = 0.10 m at N₁ = 300 rpm', 10, c407.teal, 'start', '700'))
  g.push(tomVTxt(r2x + 16, 158, 'r₂ = 0.135517 m at N₂ = 330 rpm (+10%)', 10, c407.amber, 'start', '700'))
  g.push(tomVTxt(OX - 12, 190, 'a = 0.15 m', 10, c407.ink, 'end', '700'))
  // spring arm + roller + sleeve
  g.push(tomVLine(OX, OY, OX, OY + bPx, c407.ink, 2.6))
  g.push(tomVTxt(206, 200, 'b = 0.10 m', 10, c407.ink, 'start', '700'))
  g.push(tomVCirc(OX, OY + bPx + 8, 7, c407.white, c407.ink, 2))
  g.push(tomVRect(OX - 20, OY + bPx + 15, 40, 10, c407.teal, c407.tealInk, 1.4)) // sleeve plate at N1
  g.push(tomVRect(OX - 20, OY + bPx + 25, 40, 30, c407.panel, c407.ink, 1.6, 2)) // sleeve body
  g.push(tomVTxt(150, 240, 'sleeve', 9, c407.ink, 'start'))
  // N2 position: dashed, lifted by dy = 0.023678 m = 16.57 px
  const dyPx = 0.02367802672134393 * SC
  g.push(tomVCirc(OX, OY + bPx + 8 - dyPx, 7, 'none', c407.amber, 1.8, '3 3'))
  g.push(tomVRect(OX - 20, OY + bPx + 15 - dyPx, 40, 40, 'none', c407.amber, 1.4, 2))
  // lift dimension bracket (left)
  const yTopPlate = OY + bPx + 15 - dyPx
  const yBotPlate = OY + bPx + 15
  g.push(tomVLine(78, yTopPlate, 78, yBotPlate, c407.orange, 1.6))
  g.push(tomVLine(70, yTopPlate, 86, yTopPlate, c407.orange, 1.4))
  g.push(tomVLine(70, yBotPlate, 86, yBotPlate, c407.orange, 1.4))
  g.push(tomVTxt(66, 178, 'Δy = 0.023678 m', 10, c407.orange, 'middle', '700'))
  // spring zigzag to fixed collar
  let sy = OY + bPx + 55
  const zig: [number, number][] = [[OX, sy]]
  for (let i = 0; i < 6; i++) zig.push([OX + (i % 2 === 0 ? 14 : -14), sy + 8])
  zig.push([OX, sy + 52])
  g.push(tomVPoly(zig, c407.teal, 2.2))
  g.push(tomVRect(OX - 24, sy + 52, 48, 12, c407.panel, c407.ink, 1.8))
  g.push(tomVTxt(152, 333, 'fixed collar', 9, c407.mid, 'start'))
  // ledger box
  g.push(tomVRect(480, 66, 290, 220, c407.white, c407.sep, 1.5, 8))
  g.push(tomVTxt(625, 88, 'THE HARTNELL LEDGER, PINNED', 10.5, c407.tealInk, 'middle', '700'))
  const rows = [
    'm = 2 kg, a = 0.15 m, b = 0.10 m',
    'a/b = 1.5 — the bell-crank ratio',
    'r₁ = 0.10 m at N₁ = 300 rpm',
    'ω₁ = 31.415927 rad s⁻¹',
    'Fc₁ = m·ω₁²·r₁ = 197.392088 N',
    'S₁ = 2(a/b)·Fc₁ = 592.176264 N',
    's = 16000 N·m⁻¹ → y₀ = 0.037011 m',
    'N₂ = 330 (+10%): ω₂ = 34.557519',
    'r₂ = 0.135517 m, Δy = 0.023678 m',
    'S₂ = 971.024692 N',
  ]
  rows.forEach((L, i) => g.push(tomVTxt(498, 110 + i * 17.5, L, 10, i === 5 || i === 9 ? c407.teal : c407.ink, 'start', i === 5 || i === 9 ? '700' : '400')))
  g.push(tomVTxt(400, 424, 'the ball swings out Δr = 0.035517 m while the sleeve lifts only (b/a) of it — the crank trades force for motion', 10, c407.mid))
  g.push(tomVPill(400, 454, 'one mechanism, two levers: force arrives multiplied by a/b, motion returns divided by it — the bell crank prices both', 11.5))
  return tomVSvg(800, 480, 'The Hartnell governor drawn to scale: a bell crank pivoted at O on the spindle with a 0.15 metre ball arm and a 0.10 metre roller arm, the ball swinging from radius 0.10 metres at 300 rpm out to 0.135517 metres at 330 rpm while the roller lifts the sleeve 0.023678 metres against a spring of stiffness 16000 newtons per metre, with the pinned ledger of forces from 592.176264 to 971.024692 newtons.', g)
}

// ------------------------------------------------------------------
// body figure F5 — the sleeve ledger strip S1 -> S2, lift and prices
// ------------------------------------------------------------------
const tomVF5 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'THE SLEEVE LEDGER — S₁ TO S₂ OVER THE LIFT, THE POWER AS A TRIANGLE', 11.5, c407.ink))
  const x0 = 110, x1 = 700, yBase = 300
  const px = (y: number): number => x0 + ((y - 0.03) * (x1 - x0)) / 0.04
  const py = (S: number): number => yBase - S * 0.24
  const S1 = 592.1762640882199, S2 = 971.0246916068643, s = 16000.0
  const y0 = S1 / s, y2 = S2 / s
  const Ax = px(y0), Bx = px(y2)
  // gridlines
  for (const S of [0, 250, 500, 750, 1000]) {
    g.push(tomVLine(x0 - 6, py(S), x1, py(S), c407.sep, 1, '3 4'))
    g.push(tomVHalo(x0 - 24, py(S) - 6, String(S), 9.5, c407.mid, 'end'))
  }
  g.push(tomVArrow(x0 - 16, yBase + 4, x0 - 16, 56, c407.mid, 1.8))
  g.push(tomVArrow(x0 - 6, yBase, x1 + 22, yBase, c407.mid, 1.8))
  g.push(tomVTxt(x0 - 26, 68, 'S, N', 10, c407.mid, 'end'))
  g.push(tomVTxt(112, 48, 'the spring force at the sleeve', 9.5, c407.mid, 'start'))
  g.push(tomVTxt(x1 + 24, yBase + 18, 'y, m', 10, c407.mid, 'start'))
  // the shaded power triangle
  g.push(`<polygon points="${Ax},${py(S1)} ${Bx},${py(S1)} ${Bx},${py(S2)}" fill="#d9f2ee" opacity="0.9"/>`)
  // guide at S1 and the force line
  g.push(tomVLine(Ax, py(S1), Bx, py(S1), c407.teal, 1.6, '5 4'))
  g.push(tomVLine(Ax, py(S1), Bx, py(S2), c407.ink, 2.6))
  // the mean-of-the-change line (effort)
  g.push(tomVLine(Ax, py((S1 + S2) / 2), Bx, py((S1 + S2) / 2), c407.amber, 1.8, '7 4'))
  g.push(tomVHalo(575, py((S1 + S2) / 2) - 3, 'P = (S₂−S₁)/2 = 189.424214 N', 10, c407.amber, 'start', '700'))
  // endpoints
  g.push(tomVDot(Ax, py(S1), c407.teal, 6))
  g.push(tomVDot(Bx, py(S2), c407.amber, 6))
  g.push(tomVHalo(222, py(S1) + 16, 'S₁ = 592.176264 N', 10.5, c407.teal, 'start', '700'))
  g.push(tomVHalo(575, py(S2) + 4, 'S₂ = 971.024692 N', 10.5, c407.amber, 'start', '700'))
  // triangle labels (inside, clear of the rising line and the S₁ dash)
  g.push(tomVHalo(460, 141, 'the shaded triangle IS the governor power', 9.5, c407.tealInk, 'middle', '700'))
  g.push(tomVHalo(460, 153, '½ × 378.848428 × 0.023678 = 4.485192 J', 9.5, c407.ink, 'middle', '700'))
  // x ticks for the lift
  g.push(tomVLine(Ax, py(S1), Ax, yBase, c407.sep, 1.1, '4 4'))
  g.push(tomVLine(Bx, py(S2), Bx, yBase, c407.sep, 1.1, '4 4'))
  g.push(tomVTxt(Ax, yBase + 18, 'y₀ = 0.037011', 9.5, c407.mid))
  g.push(tomVTxt(Bx, yBase + 18, 'y₂ = 0.060689', 9.5, c407.mid))
  g.push(tomVTxt(400, 336, 'the sleeve already carries S₁ without help at N₁ — the effort is the MEAN OF THE CHANGE', 10, c407.mid))
  g.push(tomVTxt(400, 352, 'it must newly overcome, and its work over the lift Δy = 0.023678 m is the triangle\u2019s area', 10, c407.mid))
  g.push(tomVPill(400, 374, 'governor power = mean-of-the-change effort × sleeve lift — one strip of spring ledger, priced to the digit', 11.5))
  return tomVSvg(800, 398, 'The sleeve ledger strip: the spring force at the sleeve rises linearly from 592.176264 newtons at compression 0.037011 metres to 971.024692 newtons at 0.060689 metres, so the mean-of-the-change effort of 189.424214 newtons times the 0.023678 metre lift is exactly the shaded triangle area of 4.485192 joules, the governor power.', g)
}

// ------------------------------------------------------------------
// body figure F6 — the four-panel family portrait
// ------------------------------------------------------------------
const tomVF6 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'THE FAMILY PORTRAIT — FOUR ANSWERS TO ONE QUESTION', 11.5, c407.ink))
  // panel 1: Watt
  g.push(tomVRect(30, 50, 360, 160, c407.white, c407.sep, 1.5, 8))
  g.push(tomVBadge(52, 74, '1'))
  g.push(tomVTxt(232, 78, 'WATT — gravity alone', 10.5, c407.tealInk, 'middle', '700'))
  g.push(tomVDot(78, 92, c407.ink, 4))
  g.push(tomVLine(78, 92, 60, 122, c407.ink, 2))
  g.push(tomVLine(78, 92, 96, 122, c407.ink, 2))
  g.push(tomVCirc(60, 126, 7, '#d9f2ee', c407.teal, 1.8))
  g.push(tomVCirc(96, 126, 7, '#d9f2ee', c407.teal, 1.8))
  const rowsW = [
    'h = g/ω² — the height does the governing',
    'h·N² = 894.565; 0.248490 m at 60 rpm,',
    '0.062123 m at 120 rpm',
    'simple, elegant — dies at high speed',
  ]
  rowsW.forEach((L, i) => g.push(tomVTxt(126, 104 + i * 17, L, 9.6, i === 3 ? c407.amber : c407.ink, 'start', i === 3 ? '700' : '400')))
  // panel 2: Porter
  g.push(tomVRect(410, 50, 360, 160, c407.white, c407.sep, 1.5, 8))
  g.push(tomVBadge(432, 74, '2'))
  g.push(tomVTxt(612, 78, 'PORTER — gravity + dead weight', 10.5, c407.tealInk, 'middle', '700'))
  g.push(tomVDot(458, 92, c407.ink, 4))
  g.push(tomVLine(458, 92, 440, 122, c407.ink, 2))
  g.push(tomVLine(458, 92, 476, 122, c407.ink, 2))
  g.push(tomVCirc(440, 126, 7, '#d9f2ee', c407.teal, 1.8))
  g.push(tomVCirc(476, 126, 7, '#d9f2ee', c407.teal, 1.8))
  g.push(tomVRect(446, 142, 24, 14, c407.panel, c407.ink, 1.6))
  const rowsP = [
    'ω²h = g(m+M)/m — the sleeve joins the balance',
    'm = 4, M = 20, h = 0.2 → ω² = 294.3,',
    'N = 163.819846 rpm; sens. 0.025978 at h = 0.19',
    'the classic: authority you can feel',
  ]
  rowsP.forEach((L, i) => g.push(tomVTxt(506, 104 + i * 17, L, 9.6, i === 3 ? c407.amber : c407.ink, 'start', i === 3 ? '700' : '400')))
  // panel 3: Proell
  g.push(tomVRect(30, 225, 360, 160, c407.white, c407.sep, 1.5, 8))
  g.push(tomVBadge(52, 249, '3'))
  g.push(tomVTxt(232, 253, 'PROELL — the extended arm', 10.5, c407.tealInk, 'middle', '700'))
  g.push(tomVDot(78, 267, c407.ink, 4))
  g.push(tomVLine(78, 267, 62, 294, c407.ink, 2))
  g.push(tomVLine(62, 294, 52, 312, c407.ink, 2, '4 3'))
  g.push(tomVCirc(52, 318, 7, '#d9f2ee', c407.teal, 1.8))
  const rowsPr = [
    'balls on arm extensions — the a/e lever',
    'N² = (895/h)·(a/e)·(m+M)/m, the textbook glance',
    'more sensitivity from the same balls',
    'no register here — the spring carries the story',
  ]
  rowsPr.forEach((L, i) => g.push(tomVTxt(126, 279 + i * 17, L, 9.6, i === 3 ? c407.mid : c407.ink, 'start', i === 3 ? '700' : '400')))
  // panel 4: Hartnell
  g.push(tomVRect(410, 225, 360, 160, c407.white, c407.sep, 1.5, 8))
  g.push(tomVBadge(432, 249, '4'))
  g.push(tomVTxt(612, 253, 'HARTNELL — the spring set', 10.5, c407.tealInk, 'middle', '700'))
  g.push(tomVDot(458, 267, c407.ink, 4))
  g.push(tomVLine(458, 267, 486, 288, c407.ink, 2))
  g.push(tomVCirc(486, 292, 7, '#d9f2ee', c407.teal, 1.8))
  g.push(tomVLine(458, 267, 458, 292, c407.ink, 2))
  const zigH: [number, number][] = [[458, 292]]
  for (let i = 0; i < 4; i++) zigH.push([458 + (i % 2 === 0 ? 7 : -7), 299 + i * 6])
  zigH.push([458, 320])
  g.push(tomVPoly(zigH, c407.teal, 1.8))
  const rowsH = [
    'S = 2(a/b)·Fc — a/b = 1.5 transforms the pull',
    'r₁ = 0.10 → r₂ = 0.135517 m at +10% (330 rpm)',
    'Δy = 0.023678 m; effort 189.424214 N',
    'power 4.485192 J — compact, high-speed',
  ]
  rowsH.forEach((L, i) => g.push(tomVTxt(506, 279 + i * 17, L, 9.6, i === 3 ? c407.amber : c407.ink, 'start', i === 3 ? '700' : '400')))
  g.push(tomVTxt(400, 410, 'each panel\u2019s witness is our own register\u2019s number: the family is not four machines but one trade — what supplies the controlling force', 10, c407.mid))
  g.push(tomVPill(400, 438, 'gravity governs slowly and dies at speed; springs govern fast — 7.3 asks how WELL any member governs', 11.5))
  return tomVSvg(800, 462, 'The governor family portrait in four panels, each with its register witness: Watt governed by height alone with h times N squared at 894.565, Porter adding the sleeve dead weight for 163.819846 rpm, Proell extending the ball arms for sensitivity per the textbook glance, and Hartnell carrying a spring through a 1.5 bell-crank ratio for a 4.485192 joule sleeve power.', g)
}

// ------------------------------------------------------------------
// solution figure S1 — the L2 Watt-height re-read (own sub-register, pinned)
// ------------------------------------------------------------------
// S1 sub-register (pinned in the spec): N = 90 rpm → ω = 3π = 9.424778,
// ω² = 88.826440; h = 9.81/88.826440 = 0.11044009 m; h·N² = 894.565 — the
// same law and constant as the body register.
const tomVS1 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'THE L2 RE-READ — THE SAME HYPERBOLA, ONE MORE STATION', 11.5, c407.ink))
  const x0 = 70, x1 = 420, yBase = 250, yTop = 60
  const px = (N: number): number => x0 + ((N - 40) * (x1 - x0)) / 110
  const py = (h: number): number => yBase - (h / 0.27) * (yBase - yTop)
  const LAW = 894.5647303782002
  for (const h of [0, 0.1, 0.2]) {
    g.push(tomVLine(x0 - 6, py(h), x1, py(h), c407.sep, 1, '3 4'))
    g.push(tomVHalo(x0 - 22, py(h) - 6, String(h), 9.5, c407.mid, 'end'))
  }
  for (const N of [40, 60, 90, 120, 150]) {
    g.push(tomVLine(px(N), yBase, px(N), yBase + 4, c407.sep, 1.3))
    g.push(tomVTxt(px(N), yBase + 16, String(N), 9.5, c407.mid))
  }
  g.push(tomVArrow(x0 - 16, yBase + 4, x0 - 16, yTop - 4, c407.mid, 1.8))
  g.push(tomVArrow(x0 - 6, yBase, x1 + 20, yBase, c407.mid, 1.8))
  g.push(tomVTxt(x0 - 26, yTop + 6, 'h, m', 10, c407.mid, 'end'))
  g.push(tomVTxt(x1 + 22, yBase + 18, 'N, rpm', 10, c407.mid, 'start'))
  const pts: [number, number][] = []
  for (let N = 58; N <= 150.01; N += 2) pts.push([px(N), py(LAW / (N * N))])
  g.push(tomVPoly(pts, c407.ink, 2.4))
  const stations: [number, number, string, string][] = [
    [60, 0.2484902028828334, c407.teal, 'N = 60 → 0.248490'],
    [90, 0.11044009017014818, c407.amber, 'N = 90 → 0.11044009'],
    [120, 0.06212255072070835, c407.orange, 'N = 120 → 0.062123'],
  ]
  stations.forEach(([N, h, col, lab], i) => {
    g.push(tomVDot(px(N), py(h), col as string, 6))
    const ly = i === 0 ? py(h) - 6 : i === 1 ? py(h) - 12 : py(h) + 22
    g.push(tomVHalo(px(N) + (i === 2 ? -10 : 10), ly, lab as string, 9.5, col as string, i === 2 ? 'end' : 'start', '700'))
  })
  // the ledger box
  g.push(tomVRect(460, 58, 310, 196, c407.white, c407.sep, 1.5, 8))
  g.push(tomVTxt(615, 80, 'THE HEIGHT LEDGER AT N = 90', 10.5, c407.tealInk, 'middle', '700'))
  const rows = [
    'ω = 2π × 90/60 = 9.424778 rad s⁻¹',
    'ω² = 88.826440 rad² s⁻²',
    'h = g/ω² = 9.81/88.826440',
    'h = 0.11044009 m',
    'check: 0.11044009 × 8100',
    '       = 894.565 ✓ (the same constant)',
    'the same law, the same hyperbola —',
    'one more station pinned on it',
  ]
  rows.forEach((L, i) => g.push(tomVTxt(478, 104 + i * 18, L, 10, i === 3 || i === 5 ? c407.teal : c407.ink, 'start', i === 3 || i === 5 ? '700' : '400')))
  g.push(tomVTxt(400, 296, 'the L2 question asks the height at N = 90 rpm: read it off the law, then verify it against h·N² = 894.565', 10, c407.mid))
  g.push(tomVPill(400, 328, 'a law you can re-run at ANY speed is a law you own — 90 rpm is just the hyperbola\u2019s third station', 11.5))
  return tomVSvg(800, 352, 'The L2 Watt-height re-read: the same height hyperbola carrying three stations, 60 rpm at 0.248490 metres, the asked 90 rpm at 0.11044009 metres, and 120 rpm at 0.062123 metres, with the ledger solving omega 9.424778 squared to 88.826440 and verifying 0.11044009 times 8100 against the constant 894.565.', g)
}

// ------------------------------------------------------------------
// solution figure S2 — the L4 Hartnell sleeve-ledger re-solve at N2 = 315
// (own sub-register, pinned in the spec)
// ------------------------------------------------------------------
const tomVS2 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'THE L4 RE-SOLVE — THE SAME REGISTER AT N₂ = 315 rpm (+5%)', 11.5, c407.ink))
  // left: the ledger rows
  g.push(tomVRect(40, 46, 460, 214, c407.white, c407.sep, 1.5, 8))
  const rows: [string, string][] = [
    ['speed step', 'N₂ = 315 rpm (+5%): ω₂ = 32.986723 rad s⁻¹'],
    ['equilibrium', '2(a/b)·m·ω₂²·r = s(y₀ + (b/a)(r − r₁))'],
    ['the solve', 'r₂ = 0.11466873 m; Δy = (b/a)(r₂ − r₁)'],
    ['the lift', 'Δy = 0.00977915 m;  S₂ = 748.642683 N'],
    ['the effort', 'P = (S₂ − S₁)/2 = 78.233209 N'],
    ['the price', 'power = P × Δy = 78.233209 × 0.00977915'],
    ['result', 'power = 0.765054 J'],
  ]
  rows.forEach((R, ri) => {
    g.push(tomVRect(52, 58 + ri * 27, 436, 23, ri === 6 ? '#eef4f2' : '#ffffff', c407.sep, 1.1))
    g.push(tomVTxt(66, 74 + ri * 27, R[0], 9.5, c407.tealInk, 'start', '700'))
    g.push(tomVTxt(150, 74 + ri * 27, R[1], 9.5, ri === 6 ? c407.teal : c407.ink, 'start', ri === 6 ? '700' : '400'))
  })
  // right: the smaller strip
  g.push(tomVTxt(645, 72, 'THE +5% STRIP', 9.5, c407.tealInk, 'middle', '700'))
  const Ax = 570, Bx = 720, Ay = 170, By = 110
  g.push(`<polygon points="${Ax},${Ay} ${Bx},${Ay} ${Bx},${By}" fill="#d9f2ee" opacity="0.9"/>`)
  g.push(tomVLine(Ax, Ay, Bx, Ay, c407.teal, 1.4, '5 4'))
  g.push(tomVLine(Ax, Ay, Bx, By, c407.ink, 2.2))
  g.push(tomVDot(Ax, Ay, c407.teal, 5))
  g.push(tomVDot(Bx, By, c407.amber, 5))
  g.push(tomVHalo(Ax + 8, Ay + 16, 'S₁ = 592.176264', 9.5, c407.teal, 'start', '700'))
  g.push(tomVHalo(626, By - 10, 'S₂ = 748.642683', 9.5, c407.amber, 'start', '700'))
  g.push(tomVHalo(645, 204, 'the triangle = 0.765054 J', 9.5, c407.ink, 'middle', '700'))
  g.push(tomVLine(Ax, Ay, Ax, 258, c407.sep, 1.1, '4 4'))
  g.push(tomVLine(Bx, By, Bx, 258, c407.sep, 1.1, '4 4'))
  g.push(tomVLine(Ax + 4, 250, 704, 250, c407.orange, 1.6))
  g.push(tomVLine(Ax, 242, Ax, 258, c407.orange, 1.4))
  g.push(tomVLine(Bx, 242, Bx, 258, c407.orange, 1.4))
  g.push(`<polygon points="716,250 704,244 704,256" fill="${c407.orange}"/>`)
  g.push(tomVTxt(645, 266, 'Δy = 0.00977915 m', 9.5, c407.orange, 'middle', '700'))
  g.push(tomVTxt(400, 292, 'the same bell crank, a gentler step: +5% prices the sleeve at 0.765054 J where the register\u2019s +10% priced 4.485192 J', 10, c407.mid))
  g.push(tomVPill(400, 326, 'one register, two speeds, one method — the sleeve ledger re-solves exactly the same way', 11.5))
  return tomVSvg(800, 350, 'The L4 Hartnell re-solve at 315 rpm: the sleeve-ledger equation solved for radius 0.11466873 metres, lift 0.00977915 metres, spring force 748.642683 newtons, effort 78.233209 newtons and power 0.765054 joules, with the smaller ledger strip showing the triangle that price as the mean-of-the-change times the lift.', g)
}

export const lessonTom702: Lesson = {
  id: 'tom-governor-family',
  number: '7.2',
  title: 'The Governor Family',
  concepts: [
    'the division of labor',
    'the watt height law',
    'the porter ledger',
    'the proell extension',
    'the hartnell spring',
    'the bell-crank ratio',
    'the sleeve effort',
    'the governor power',
  ],
  objectives: [
    'state the flywheel-versus-governor division of labor precisely',
    'run the Watt height law and the Porter equilibrium ledger on our registers',
    'set a Hartnell spring from the bell-crank ratio and solve its radius swing',
    'price the governor effort and power from the sleeve ledger',
  ],
  prerequisites: ['tom-turning-moment-flywheel'],
  sources: [
    'eng-tm-ch07-governor-chapter',
    'testbook-flywheel-governors-formulas',
    'gate-2026-me-syllabus',
  ],
  blocks: [
    { kind: 'para', text: 'Seat 7.1 closed on an honest limit, and this seat opens by taking that limit seriously. The flywheel rode the cycle beautifully — banked the pulse, paid the drags, held the shaft inside its designed band every single revolution — and then, asked to answer a changed load, it had nothing to say. A heavier batch of steel sinks the MEAN speed cycle after cycle, and no rim can bank a trend, because a trend never repays what it takes. Regulating that mean speed is a different office with a different instrument: the governor, the mean-speed office of the engine. The family of instruments that fill that office splits on one design question — what supplies the controlling force? The old answers lean on gravity: the Watt governor lets the flyballs\u2019 own weight do the steering through the geometry of their swing, the Porter adds a dead weight on the sleeve to buy authority, the Proell extends the ball arms for sensitivity. The modern answer carries a spring: the Hartnell governor packs the same control into a compact, high-speed mechanism by letting a spring\u2019s compression, not a pendulum\u2019s height, carry the equilibrium. This seat walks the whole family on our own registers — Watt heights of 0.248490 and 0.062123 m at 60 and 120 rpm, a Porter ledger reading N = 163.819846 rpm, and a Hartnell spring set at N₁ = 300 rpm whose sleeve ledger prices effort and power to the last digit — and hands the deeper question, how WELL any member governs, to seat 7.3.' },
    { kind: 'figure', caption: 'fig 7.2.1 — the two offices on one shaft: the flywheel\u2019s cycle office and the governor\u2019s load office, with the fuel linkage closing the governor\u2019s control loop back to the throttle.', svg: tomVF1() },
    { kind: 'para', text: 'Read fig 7.2.1 as an organizational chart, because that is exactly what it is. The engine\u2019s shaft feeds two instruments simultaneously, and the two operate on two different timescales. The flywheel lives in the CYCLE office: its whole business is inside one revolution, the diary\u2019s pulse and drags, and when a cycle closes its books balance and its job is done — nothing about it survives the revolution except the iron itself. The governor lives in the LOAD office: it ignores the per-revolution ripple entirely (a flyball literally cannot respond to a disturbance that returns before it finishes moving) and watches instead the slow drift of the mean speed over many cycles as the load changes. Note the arrow that makes the governor different from every passive element on the shaft: the fuel linkage. The governor is the only instrument here that ACTS — it moves the throttle, the actual valve through which the engine\u2019s energy enters — and so it closes a genuine control loop: shaft speed moves the flyballs, the flyballs move the sleeve, the sleeve moves the fuel, and the fuel moves the speed back. That loop, not any single part of it, is what the word governor means.' },
    { kind: 'heading', text: 'The division of labor' },
    { kind: 'para', text: 'State the division precisely, because exam questions and real designs both live in its edges. The FLYWHEEL regulates the within-cycle energy ripple: it is sized from the diary\u2019s maximum fluctuation and the speed tolerance, and its authority is exactly the inertia you give it — it stores and returns energy but never creates or destroys any, so when the disturbance itself is periodic it rides it passively, forever, with no moving parts beyond the shaft. The GOVERNOR regulates the mean-speed drift under load: it must SENSE the speed (the flyballs do), DECIDE (the geometry compares centrifugal effect against the controlling force), and ACT (the sleeve moves the fuel supply). Three verbs, three mechanisms, one loop. The flywheel\u2019s office is energy storage; the governor\u2019s office is feedback control. Neither can borrow the other\u2019s power: storage cannot create the energy a bigger load demands, and feedback cannot smooth a pulse that repeats faster than the loop can follow.' },
    { kind: 'para', text: 'The family itself divides by class before it divides by member. Centrifugal governors — every member this seat studies — sense speed through the centrifugal effect on rotating flyballs: the faster the shaft, the harder the balls are flung outward, and the equilibrium of that outward pull against a restoring force positions the sleeve. Inertia governors form the other class: they sense speed changes through the moment of inertia of a spinning mass — a weighted pendulum whose lag against shaft acceleration works the fuel — and they respond to ACCELERATION rather than to speed itself, which makes them quick but fiddly to link and rare on real engines. The examination register, and this seat, belong to the centrifugal class; we name the inertia class honestly and move on. Within the centrifugal class the controlling force is the family tree: gravity alone (Watt), gravity plus a sleeve dead weight (Porter, and Proell with extended arms), or a spring (Hartnell). One question — what holds the balls in? — organizes everything that follows.' },
    { kind: 'heading', text: 'The Watt height law' },
    { kind: 'para', text: 'Begin with the founding member, because its law is the family\u2019s first principles. A Watt governor is two heavy balls on arms pivoted at the top of the spindle; spin the spindle and each ball, of mass m, swings out until the geometry balances. Two forces act on it: its weight m·g pulling straight down, and the centrifugal effect m·ω²·r pushing outward horizontally, where r is the radius of the ball\u2019s circle. Resolve along the taut arm and the balance is pure geometry: the arm\u2019s tilt must carry a horizontal pull m·ω²·r against a vertical pull m·g, and the mass cancels — the tilt depends on the ratio ω²·r/g alone. Write r in terms of the arm\u2019s vertical drop h below the pivot and the equilibrium closes into one line: h = g/ω². The height of the governor\u2019s cone — how far the balls sit below the pivot — is set by the speed and nothing else. Spin faster and the balls flatten toward horizontal; spin slower and they hang down; the sleeve linked to them rises and falls with the speed\u2019s verdict, and that motion is the fuel linkage\u2019s raw signal.' },
    { kind: 'figure', caption: 'fig 7.2.2 — the Watt height law as a curve: h = g/ω² against N, with the register points h = 0.248490 m at 60 rpm and h = 0.062123 m at 120 rpm; the constant h·N² = 894.565 everywhere on the hyperbola.', svg: tomVF2() },
    { kind: 'para', text: 'Run the law on the register. At N = 60 rpm the shaft turns at ω = 2π × 60/60 = 6.283185 rad s⁻¹, so ω² = 39.478418 and the height is h = 9.81/39.478418 = 0.248490 m — a governor nearly a quarter of a metre tall, a dignified cone of swinging iron. At N = 120 the speed doubles to ω = 12.566371, ω² = 157.913670, and the height quarters to h = 0.062123 m. Multiply each height by the SQUARE of its rpm and the same number returns both times: 0.248490 × 3600 = 0.062123 × 14400 = 894.565 — the constant h·N² of the height law, the hyperbola\u2019s fingerprint in fig 7.2.2. Here the register names a convention honestly: the textbooks write the same law as N² = 895/h, and that 895 is our 894.565 ROUNDED — g × 3600/(4π²) with g = 9.81, truncated for the examining hall. When a solution quotes 895 it is using the convention; when our register quotes 894.565 it is using the engine\u2019s truth; they are one law at two rounding depths, and knowing which you hold is part of the craft.' },
    { kind: 'para', text: 'The curve\u2019s shape, not its height, is what kills the Watt governor at speed, and fig 7.2.2 shows the death precisely. Sensitiveness — the sleeve travel a given speed change buys — is the CURVE\u2019S slope, and the hyperbola flattens as N grows. Use the law\u2019s differential: dh/h = −2 dN/N, so a 1% speed rise cuts the height 2%. At 60 rpm that is 2% of 0.248490 m = 4.97 mm of ball travel — a visible, useful motion. At 120 rpm it is 2% of 0.062123 m = 1.24 mm — quarter the travel for the same fractional speed change, and every further doubling quarters it again. Push a Watt governor onto a modern shaft and the whole cone shrinks toward a disc whose 1% wobbles are fractions of a millimetre — the sleeve stops speaking, and the fuel linkage stops listening. The height law also fixes the speed ceiling from below: since h cannot exceed the machine\u2019s physical height, a Watt governor simply cannot run above the speed whose g/ω² fits the frame. Watt\u2019s instrument governed his era\u2019s slow beams beautifully and was structurally blind to the fast shafts the next century built — which is exactly why the family grew.' },
    { kind: 'callout', tone: 'insight', title: 'Travel is the governor\u2019s voice', text: 'A governor acts only through how far its sleeve moves, and the Watt height law shows that travel shrinking as 1/N². The lesson generalizes to every member: sensitivity is bought by GEOMETRY (bigger heights, longer arms, extended levers) or by MECHANISM (springs and ratios that multiply small motions) — never by wishing. Seat 7.3 will price this idea formally as sensitiveness.' },
    { kind: 'heading', text: 'The Porter ledger' },
    { kind: 'para', text: 'The Porter governor is Watt\u2019s geometry carrying a passenger: a central sleeve of mass M rides the spindle, linked to the balls, and its dead weight joins the balance. The free body in fig 7.2.3 shows the cast — each ball of mass m holds its own weight m·g against the centrifugal pull m·ω²·r, the lower links hand the balls\u2019 pull down to the sleeve, and the sleeve\u2019s weight M·g leans back up through those same links into the arms. Work the moment balance about the pivot for equal arms — the ball arm and the link arm the same length, the ratio K = 1 — and the sleeve\u2019s weight enters as a simple multiplier: ω²h = g(m + M)/m. The height law\u2019s right side has grown a factor (m + M)/m, the dead-weight loading, and every number the Watt governor taught is still there underneath it. The generalization to unequal arms — the ratio K that weights the two lever lengths differently — exists and the textbooks carry it as ω²h = g·(m + (M/2)(1 + K))/m in its common form; our register runs equal arms, so we name K honestly and leave its algebra to the reference shelf. The physics needs no K to be seen: a heavier sleeve demands more centrifugal authority to lift, so the same balls at the same height must spin faster.' },
    { kind: 'figure', caption: 'fig 7.2.3 — the Porter free body with the pinned weights: m = 4 kg balls against m·g = 39.24 N each, the M = 20 kg sleeve pressing M·g = 196.2 N, equal arms, and the ledger ω² = 294.3 rad² s⁻² → N = 163.819846 rpm at h = 0.2 m.', svg: tomVF3() },
    { kind: 'para', text: 'Run the register. m = 4 kg, M = 20 kg, equal arms, h = 0.2 m: the ledger gives ω² = g(m + M)/(m·h) = 9.81 × 24/(4 × 0.2) = 235.44/0.8 = 294.3 rad² s⁻², and the speed is N = √294.3 × 60/(2π) = 163.819846 rpm. Compare with the Watt governor at the same height: h·N² = 894.565 would put a Watt cone at √(894.565/0.04) = 149.546375 rpm — the Porter\u2019s dead weight has bought the same height at a higher speed, about 9.5 percent up, which is the ledger\u2019s whole point: the sleeve mass is not a passenger but a price, paid in speed, for a mechanism that can actually move a throttle against its own friction and the fuel\u2019s resistance. Now the companion read at h = 0.19 m: the same ledger gives ω² = 9.81 × 24/(4 × 0.19) = 309.789474 and N₂ = 168.075616 rpm. A centimetre of height bought 4.255770 rpm of speed, and the ratio (N₂ − N₁)/N₁ = 0.025978 is the governor\u2019s sensitiveness for that one-centimetre sleeve wander — the number seat 7.3 will chase formally. Both reads are one ledger run twice: pin h, read N; pin two heights, read the sensitiveness between them.' },
    { kind: 'heading', text: 'The Proell extension' },
    { kind: 'para', text: 'The Proell governor answers the sensitivity problem with the oldest tool in the mechanic\u2019s kit: a longer lever. Its balls do not sit ON the ball arms — they hang on EXTENSIONS of them, below and beyond the pivot, so the ball\u2019s weight and centrifugal pull act with an extra moment arm on the same pivot. That extended-arm ratio, the lever a/e of the textbooks, multiplies every effect the ball produces: the same ball, swinging through the same fractional speed change, now delivers a bigger change of pull at the sleeve. The textbook convention compresses the whole mechanism into the Porter\u2019s familiar costume: N² = (895/h)·(a/e)·(m + M)/m — the height law\u2019s 895 convention, the dead-weight loading, and the new lever ratio stacked in one line, with a/e ≠ 1 meaning the extension is doing the work. We give the formula the glance it deserves and no register of our own, and the reason is craft, not laziness: our Hartnell register already carries the sensitivity story through a spring and a ratio, with numbers the sleeve ledger can price to the digit, and a second gravity-family register would spend a section rehearsing the same equilibrium algebra to say what a/e already says — geometry buys sensitivity. The honest summary stands: Proell is the gravity family\u2019s answer to a sleeve that stopped speaking, bought with bent levers instead of taller frames.' },
    { kind: 'para', text: 'One historical note earns its place, because the family\u2019s shapes are its biographies. Watt\u2019s balls flew on mill engines of a few dozen rpm, where a quarter-metre cone speaks plainly; the century that followed pushed shafts faster and loads heavier, and every gravity-family member is a renegotiation of one trade — the sleeve must carry more authority (heavier M, stiffer linkages, more fuel work) while the height law shrinks the geometry that supplies it. Porter paid with dead weight, Proell with lever extensions; both kept gravity as the restoring force and so inherited its ceiling. The spring, the next heading\u2019s subject, breaks the ceiling by removing the pendulum entirely: no height to shrink, no gravity to lean on — just a stiffness chosen by design and a ratio chosen by geometry. The family\u2019s history is the controlling force migrating from something the Earth provides to something the designer specifies.' },
    { kind: 'heading', text: 'The Hartnell spring' },
    { kind: 'para', text: 'The Hartnell governor replaces the pendulum with a bell crank and the height with a spring, and the register we carry is worth stating whole before it is read. Two balls of m = 2 kg fly on bell cranks pivoted at O on the spindle; each crank\u2019s ball arm is a = 0.15 m long and carries the ball at radius r, while its roller arm is b = 0.10 m long and presses a roller against the sleeve plate. A spring of stiffness s = 16000 N·m⁻¹ sits under the sleeve, compressed by the sleeve\u2019s position and pushing back up through the rollers. The bell crank\u2019s job is transformation: the ball\u2019s centrifugal force Fc = m·ω²·r acts with moment Fc·a about the pivot, the roller\u2019s force acts with moment (S/2)·b, where S is the TOTAL spring force the two cranks jointly balance — so equilibrium per crank prices the transformation as (S/2)·b = Fc·a, or S = 2(a/b)·Fc. Our ratio a/b = 1.5 makes the crank a 1.5-times force multiplier: the ball\u2019s pull arrives at the sleeve half again as strong, and conversely the sleeve\u2019s lift returns to the ball two-thirds scaled.' },
    { kind: 'figure', caption: 'fig 7.2.4 — the Hartnell mechanism to scale (1 m = 700 px): the bell crank at O with ball arm a = 0.15 m and roller arm b = 0.10 m, the ball\u2019s two radii r₁ = 0.10 m and r₂ = 0.135517 m, the sleeve lift Δy = 0.023678 m, and the pinned ledger from Fc₁ = 197.392088 N to S₂ = 971.024692 N.', svg: tomVF4() },
    { kind: 'para', text: 'Now run the whole register that fig 7.2.4 draws, one entry at a time. At N₁ = 300 rpm the shaft turns at ω₁ = 2π × 300/60 = 31.415927 rad s⁻¹ and the balls sit at r₁ = 0.10 m: the centrifugal pull is Fc₁ = m·ω₁²·r₁ = 2 × 986.960440 × 0.10 = 197.392088 N, and the crank delivers it to the sleeve as S₁ = 2(a/b)·Fc₁ = 3 × 197.392088 = 592.176264 N. That sleeve load is the SPRING\u2019S compression duty: a 16000 N·m⁻¹ spring carrying 592.176264 N sits at y₀ = S₁/s = 0.037011 m of preload — the designer\u2019s first free choice, the compression the spring must already hold when the governor rides its design speed. Now the step the mechanism exists for: raise the speed ten percent to N₂ = 330 rpm. The balls are flung harder, ω₂ = 2π × 330/60 = 34.557519 rad s⁻¹, the cranks swing outward, the rollers lift the sleeve and compress the spring further, and a NEW equilibrium must be found — because the spring\u2019s resistance grows as the sleeve moves, the ball cannot simply fly out to any radius it likes; it must find the one radius where centrifugal growth and spring growth agree. Solve the sleeve-ledger equation 2(a/b)·m·ω₂²·r = s(y₀ + (b/a)(r − r₁)) — left side, the cranks\u2019 delivered pull at radius r; right side, the spring force at the sleeve it implies — and the register answers: r₂ = 0.135517 m. The balls swung out Δr = 0.035517 m, the sleeve lifted Δy = (b/a)(r₂ − r₁) = (2/3) × 0.035517 = 0.023678 m, and the spring now carries S₂ = 971.024692 N.' },
    { kind: 'callout', tone: 'theorem', title: 'The bell crank is a force transformer', text: 'The ball\u2019s centrifugal growth arrives at the sleeve multiplied by a/b, and the sleeve\u2019s motion returns to the ball divided by it. Force up by 1.5, motion down by 2/3: the product is conserved (work in = work out, the crank is a lever), but the governor\u2019s designer now holds two independent dials — the spring\u2019s stiffness s and the ratio a/b — where Watt held only a height. That is the whole reason the spring family rules high-speed governing.' },
    { kind: 'heading', text: 'Effort and power' },
    { kind: 'para', text: 'The sleeve ledger\u2019s last two entries are the pair an examiner reaches for and a designer prices jobs by, so define them FIRST and compute second. The governor\u2019s EFFORT is the mean force the sleeve must newly overcome for a given percentage rise of speed — not the total force on the sleeve, but the mean of the CHANGE the speed step adds. The governor\u2019s POWER is the effort multiplied by the sleeve\u2019s lift: the work the governor does on its sleeve (or the sleeve on its linkage) in making the change, joules per governing event. The definitions are deliberately about the change, because the sleeve was already in equilibrium at N₁: whatever force it carried there, it was carrying without help, and crediting the governor for forces nothing needs to overcome would be billing for work nobody asked for. The honest reading of \u201cmean force over the lift\u201d is the mean of what is NEW.' },
    { kind: 'figure', caption: 'fig 7.2.5 — the sleeve ledger strip for the register\u2019s +10% step: the spring force rising S₁ = 592.176264 N → S₂ = 971.024692 N over the lift Δy = 0.023678 m; the effort P = 189.424214 N is the mean-of-the-change line and the shaded triangle\u2019s area is the power 4.485192 J.', svg: tomVF5() },
    { kind: 'para', text: 'Price the register\u2019s step. The spring force grows linearly with the lift — s is a straight-line law — from S₁ = 592.176264 N to S₂ = 971.024692 N over the lift Δy = 0.023678 m. The change ΔS = 378.848428 N ramps from zero at the old equilibrium to its full value at the new one, and the mean of a linear ramp is half of it: the effort is P = (S₂ − S₁)/2 = 189.424214 N. The power is that mean effort doing its work across the whole lift: P × Δy = 189.424214 × 0.023678 = 4.485192 J. Fig 7.2.5 draws the arithmetic as geometry — the rising spring line from S₁ to S₂, the dashed effort line at the ramp\u2019s mean height, and the shaded triangle whose area is exactly half the change times the lift — because the triangle IS the power: ½ × 378.848428 × 0.023678 = 4.485192 J, the same number by the same geometry. This is why the /2 is not an examiner\u2019s quirk but the honest integral of a linear growth: mean-of-the-change × lift = area of the change\u2019s triangle, every time, whatever the register.' },
    { kind: 'para', text: 'One boundary check belongs here, because the register carries it and the next seat formalizes it. A spring governor is stable in its radius only if the spring\u2019s resistance grows faster with the ball\u2019s radius than the centrifugal pull does. Reflected through the bell crank to the ball, our spring\u2019s stiffness is s·b²/(2a²) = 16000 × 0.01/0.045 = 3555.556 N·m⁻¹, while the centrifugal pull\u2019s growth rate per metre of radius at the top speed is m·ω₂² = 2 × 1194.222133 = 2388.444 N·m⁻¹. The spring out-slopes the centrifugal effect — 3555.556 against 2388.444 — so the register\u2019s governor is stable across its band: pushed out of equilibrium, the restoring side wins and the ball comes home. What happens at the exact equality, and what the margin buys in hunting and isochronism, is precisely seat 7.3\u2019s law; here we bank the check and the numbers, and move on honestly.' },
    { kind: 'heading', text: 'The family\u2019s ledger' },
    { kind: 'para', text: 'Read the family as one trade written four ways, because that is what fig 7.2.6\u2019s four panels show. The WATT governor buys simplicity at the price of speed: nothing to adjust, nothing to fatigue, the mass even cancelling from its own law — but its controlling force is only the balls\u2019 weight, so its height shrinks as 1/N² and its sleeve falls silent on fast shafts; our register\u2019s quarter-metre cone at 60 rpm is already down to 6.2 centimetres at 120. The PORTER buys authority by adding the sleeve\u2019s dead weight M = 20 kg into the balance: the same balls at the same height now run at 163.819846 rpm and the heavier sleeve can actually shove a throttle through its friction — the classic engine-house governor — but gravity still supplies the restoring pull, so the ceiling stands and the dead weight must be hauled around by the balls\u2019 own centrifugal budget. The PROELL buys sensitivity with geometry alone, the extended arm a/e multiplying the same balls\u2019 moment — the gravity family\u2019s last word before the ceiling. The HARTNELL breaks the ceiling by replacing gravity with a spring: no height to shrink, a stiffness and a bell-crank ratio that are design choices, a compact mechanism happy at 300 rpm and beyond — priced by the sleeve ledger, effort 189.424214 N and power 4.485192 J for its +10% step, and stable here because the spring out-slopes the centrifugal growth.' },
    { kind: 'figure', caption: 'fig 7.2.6 — the four-panel family portrait, each panel carrying its register witness: Watt\u2019s height law, Porter\u2019s dead-weight ledger, Proell\u2019s a/e glance, Hartnell\u2019s spring and bell crank with the pinned sleeve numbers.', svg: tomVF6() },
    { kind: 'para', text: 'The ledger\u2019s closing line is a hand-off, and it is honest about what this seat did and did not answer. We know what each member IS — where its controlling force comes from, what its equilibrium law says, what its sleeve ledger prices. We do not yet know how well any of them GOVERNS: how sensitive each is to a given percentage load change, how fast it returns to equilibrium, whether it overshoots and oscillates about the mean (hunting) or settles cleanly, and what the controlling-force curve\u2019s shape has to say about all of it. Those are the traits of a governor, not its identity, and they get their own seat: 7.3 takes the sensitiveness number we previewed in the Porter ledger (0.025978 for a one-centimetre height wander), the stability check we banked in the Hartnell register (3555.556 against 2388.444), and the isochronous horizon, and builds the character theory of the family. One continuity note before the terms: the Hartnell register\u2019s N₁ = 300 rpm is the same class of shaft this chapter\u2019s first seat sized a flywheel for — one engine, one mean speed, one flywheel to hold the cycle and one governor to hold the mean. The machine\u2019s story is still one story, told in ledgers.' },
    { kind: 'terms', items: [
      { term: 'the division of labor', def: 'the flywheel regulates the within-cycle energy ripple by storage; the governor regulates the mean-speed drift under load by feedback — sensing speed, deciding, and acting on the fuel supply. Neither can do the other\u2019s office.' },
      { term: 'the watt height law', def: 'h = g/ω² for the gravity governor\u2019s equilibrium height; equivalently h·N² = 894.565 (the textbooks\u2019 rounded 895 convention). The mass cancels; the height shrinks as 1/N², killing sensitiveness at speed.' },
      { term: 'the porter ledger', def: 'the sleeve\u2019s dead weight M joining the moment balance: ω²h = g(m + M)/m for equal arms (K = 1). Our register: m = 4, M = 20, h = 0.2 → ω² = 294.3, N = 163.819846 rpm.' },
      { term: 'the proell extension', def: 'balls hung on extensions of the ball arms — the a/e lever — multiplying the same balls\u2019 moment for more sensitivity: N² = (895/h)·(a/e)·(m + M)/m in the textbook convention form. Glanced, not registered, here.' },
      { term: 'the hartnell spring', def: 'the spring-set governor: bell cranks with ball arm a and roller arm b, spring stiffness s at the sleeve. Equilibrium: 2(a/b)·m·ω²·r = s(y₀ + (b/a)(r − r₁)); our register solved it for r₂ = 0.135517 m at 330 rpm.' },
      { term: 'the bell-crank ratio', def: 'a/b = 1.5 in our register — the force transformer\u2019s dial: the ball\u2019s centrifugal growth reaches the sleeve multiplied by a/b (S = 2(a/b)·Fc); the sleeve\u2019s motion returns to the ball divided by it.' },
      { term: 'the sleeve effort', def: 'the mean force the sleeve must NEWLY overcome for a percentage speed rise: P = (S₂ − S₁)/2 = 189.424214 N for the register\u2019s +10% step — the mean of the linear ramp of change, not the total sleeve force.' },
      { term: 'the governor power', def: 'effort × sleeve lift = the work of one governing event: 189.424214 × 0.023678 = 4.485192 J — exactly the area of the change triangle ½·ΔS·Δy on the sleeve ledger strip.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 7.2', items: [
      { q: 'A heavy batch of steel is loaded onto the engine\u2019s flywheel-side machinery and the MEAN speed begins to sink, cycle after cycle. Which instrument answers, and through what?',
        options: [
          'the governor, by moving the fuel supply through its linkage until the mean re-seats',
          'a bigger flywheel, by banking more energy per revolution',
          'the flywheel, by shifting stored energy from one cycle to the next',
          'the governor, by storing energy in its spring and returning it each cycle',
          'nothing on the shaft — a sunk mean speed is permanent',
        ], answer: 0, explain: 'A load change is a TREND, not a cycle ripple: the mean drifts and only feedback can re-seat it, which is the governor\u2019s office — flyballs sense the mean\u2019s fall, the sleeve moves, and the fuel linkage opens the throttle until the mean recovers. Option B and C are the flywheel\u2019s office: storage banks the within-cycle pulse and pays the drags, but a trend never repays, so no rim can bank it. Option D mistakes the governor for a storage device — its spring sets an equilibrium, it does not shuttle cycle energy. Option E surrenders to the drift the whole fuel linkage exists to cure.' },
      { q: 'A Watt governor runs at N = 120 rpm. Its equilibrium height h is closest to:',
        options: [
          '0.062123 m, from h = g/ω² with ω = 12.566371 rad s⁻¹',
          '0.248490 m — the height does not change with speed',
          '0.124245 m — half the 60 rpm height, speed scales h directly',
          '0.015531 m — the height falls as N, not N²',
          '0.496980 m — the height doubles with speed',
        ], answer: 0, explain: 'ω = 2π × 120/60 = 12.566371 rad s⁻¹, ω² = 157.913670, and h = 9.81/157.913670 = 0.062123 m — equivalently h = 894.565/120² from the constant h·N². Option B quotes the 60 rpm register height and denies the law; option C scales h linearly when the law quarters it (double the speed, one-QUARTER the height); option D divides by N where the law divides by N² — its 0.015531 is the law read at 240 rpm, not 120; option E inverts the law\u2019s direction entirely.' },
      { q: 'In the Porter register (m = 4 kg, M = 20 kg, equal arms, h = 0.2 m), the equilibrium ω² = g(m + M)/(m·h) works out to:',
        options: [
          '147.15 rad² s⁻²',
          '294.3 rad² s⁻², giving N = 163.819846 rpm',
          '392.4 rad² s⁻²',
          '9.81 × 20/4 = 49.05 rad² s⁻²',
          '58.86 rad² s⁻²',
        ], answer: 1, explain: 'ω² = 9.81 × (4 + 20)/(4 × 0.2) = 9.81 × 24/0.8 = 235.44/0.8 = 294.3 rad² s⁻², and N = √294.3 × 60/(2π) = 163.819846 rpm — the pinned register. Option A drops the ball\u2019s mass from the numerator (g·M/(m·h)); option C invents a factor 4/3; option D forgets the ball mass m = 4 entirely and never divides by h; option E is g/(m·h) alone — the ball mass left out of the numerator but h kept, a pure sign-structure slip. Every distractor here is a misplaced mass or a missing division, which is exactly where Porter ledger marks are won and lost.' },
      { q: 'In the Hartnell register, the spring load at N₁ = 300 rpm with Fc₁ = 197.392088 N and a/b = 1.5 is:',
        options: [
          'S₁ = 2(a/b)·Fc₁ = 592.176264 N, fixing the preload y₀ = 0.037011 m on the s = 16000 N·m⁻¹ spring',
          'S₁ = Fc₁ = 197.392088 N — the crank passes the force through unchanged',
          'S₁ = (a/b)·Fc₁ = 296.088132 N — the factor 2 is double-counting',
          'S₁ = 197.392088/1.5 = 131.594725 N — the crank divides force',
          'S₁ = 16000 × 0.037011 = 592.176264 N but with no relation to Fc₁',
        ], answer: 0, explain: 'Two cranks each deliver Fc·a of moment, balanced by (S/2)·b each, so S = 2(a/b)·Fc₁ = 3 × 197.392088 = 592.176264 N — and the spring carrying it compresses to y₀ = S₁/s = 592.176264/16000 = 0.037011 m. Option B forgets both the ratio and the factor of two balls; option C remembers the ratio but not the two cranks (296.088132 is ONE crank\u2019s share, S₁/2); option D inverts the multiplier; option E states the preload arithmetic correctly but severs the causal chain from the flyballs — and the question\u2019s point is exactly that chain.' },
      { q: 'For the register\u2019s +10% step (S₁ = 592.176264 N, S₂ = 971.024692 N, lift Δy = 0.023678 m), the governor\u2019s power is:',
        options: [
          '971.024692 × 0.023678 = 22.991949 J',
          '378.848428 × 0.023678 = 8.970383 J',
          '592.176264 × 0.023678 = 14.021565 J',
          '(S₂ − S₁)/2 × Δy = 189.424214 × 0.023678 = 4.485192 J',
          '189.424214 J — force alone, no lift needed',
        ], answer: 3, explain: 'The effort is the mean of the CHANGE, (S₂ − S₁)/2 = 189.424214 N, and the power is effort × lift = 189.424214 × 0.023678 = 4.485192 J — exactly the shaded triangle\u2019s area ½ × 378.848428 × 0.023678 on the sleeve ledger strip. Option A uses the full S₂ (billing forces already carried at N₁); option B skips the mean (the full change, double the truth); option C uses S₁, which the sleeve overcame without help; option E stops at force and never multiplies by the lift — a power with no distance is not a work at all.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 7.2', sets: [
      { level: 'L1', questions: [
        { q: 'State the flywheel-versus-governor division of labor precisely: what each regulates, through what mechanism, and why neither can do the other\u2019s job.',
          solution: [
            'The flywheel regulates the within-cycle energy ripple: it stores and returns energy so the diary\u2019s pulse and drags ride inside a designed speed band, every revolution.',
            'The governor regulates the mean-speed drift under load: it senses the mean (flyballs), decides (equilibrium geometry), and acts (the fuel linkage moves the throttle).',
            'Storage cannot answer a trend: a changed load never repays what it takes, so no inertia can re-seat a mean.',
            'Feedback cannot answer a pulse: the loop cannot follow a disturbance that returns every revolution — and the governor only ever acts through the fuel supply.',
          ], answer: 'The flywheel smooths the per-cycle ripple by storage; the governor re-seats the mean under load by feedback acting on the fuel — storage cannot bank a trend, feedback cannot flatten a pulse.' },
        { q: 'Write the Watt height law, evaluate the constant h·N², and explain honestly how the textbook\u2019s 895 relates to it.',
          solution: [
            'The law: h = g/ω² — the equilibrium height depends on speed alone; the ball\u2019s mass cancelled in the moment balance.',
            'The constant: h·N² is the same at every speed on the hyperbola — at N = 60, h = 0.248490 → h·N² = 894.565; at N = 120, h = 0.062123 → 894.565 again.',
            'Equivalently h·N² = g × (60/(2π))² = 9.81 × 91.189065 = 894.565 — one number for every N on the hyperbola.',
            'The textbooks write N² = 895/h: the 895 is 894.565 ROUNDED — the convention\u2019s rounding is the whole difference, and the engine\u2019s truth is the fuller digit.',
          ], answer: 'h = g/ω² with h·N² = 894.565; the textbook 895 is that same constant rounded for the convention.' },
        { q: 'Census the centrifugal family by controlling force: which members lean on gravity, which add dead weight, which extend the lever, and which carries a spring — one line each on what that choice buys.',
          solution: [
            'Watt — gravity alone through the ball\u2019s weight: the simplest equilibrium, h = g/ω², no parts to set; priced by height shrinking as 1/N².',
            'Porter — gravity plus the sleeve\u2019s dead weight M in the balance: authority the sleeve can feel (our M = 20 kg), paid in a higher running speed at the same height.',
            'Proell — gravity, with the balls on arm extensions (the a/e lever): the same balls deliver more moment, i.e. sensitivity bought with geometry.',
            'Hartnell — a spring of stiffness s through a bell crank (a/b): the restoring force is a design choice, compact and happy at high speed; the sleeve ledger prices it (S₁ = 592.176264 N, effort 189.424214 N, power 4.485192 J here).',
          ], answer: 'Watt: gravity alone. Porter: gravity + dead weight M. Proell: gravity + extended lever a/e. Hartnell: spring s through ratio a/b — the family tree is the controlling force migrating from Earth to designer.' },
      ] },
      { level: 'L2', questions: [
        { q: 'A Watt governor is to be read at N = 90 rpm. Find its equilibrium height h and verify the result against the law\u2019s constant h·N².',
          figures: [{ caption: 'the L2 re-read: ω = 9.424778 rad s⁻¹ at 90 rpm, ω² = 88.826440, h = 0.11044009 m, and the check 0.11044009 × 8100 = 894.565 — the same constant as 60 and 120 rpm', svg: tomVS1() }],
          solution: [
            'Speed to angular rate: ω = 2π × 90/60 = 9.424778 rad s⁻¹.',
            'Square it: ω² = 88.826440 rad² s⁻².',
            'The height law: h = g/ω² = 9.81/88.826440 = 0.11044009 m.',
            'Verify with the constant: h·N² = 0.11044009 × 8100 = 894.565 ✓ — the same constant the 60 rpm and 120 rpm stations returned, as the law demands.',
          ], answer: 'h = 0.11044009 m, and h·N² = 894.565 ✓ — the third station on the same hyperbola.' },
        { q: 'A Watt governor is built with an equilibrium height of h = 0.15 m. At what shaft speed N does it ride equilibrium?',
          solution: [
            'Invert the constant: h·N² = 894.565 → N² = 894.565/0.15.',
            'N² = 5963.764869 → N = 77.225416 rpm.',
            'Sanity read: a taller cone (0.15 m against the register\u2019s 0.248490 m at 60) must mean a HIGHER speed than 60 — 77.2 sits between 60 and the 0.062123 m station at 120 ✓.',
            'The lever you hold: height and speed trade on a fixed constant — set one, the other is spoken for.',
          ], answer: 'N = √(894.565/0.15) = 77.225416 rpm.' },
        { q: 'The Porter ledger\u2019s companion read: with m = 4, M = 20, equal arms, the height wanders one centimetre from 0.20 to 0.19 m. Find the new speed and the sensitiveness of this governor.',
          solution: [
            'The ledger at h = 0.19: ω² = 9.81 × 24/(4 × 0.19) = 235.44/0.76 = 309.789474 rad² s⁻².',
            'N₂ = √309.789474 × 60/(2π) = 168.075616 rpm (against the register\u2019s N₁ = 163.819846 at h = 0.20).',
            'Sensitiveness = (N₂ − N₁)/N₁ = 4.255770/163.819846 = 0.025978 for that one-centimetre wander.',
            'Read: a 5% height change bought a 2.6% speed change — the ratio is the governor\u2019s voice, and 7.3 makes the number formal.',
          ], answer: 'N₂ = 168.075616 rpm; sensitiveness (N₂ − N₁)/N₁ = 0.025978.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The Porter ledger run again with the height halved: m = 4, M = 20, equal arms, h = 0.1 m. Find ω² and N, and show the check against the register\u2019s h = 0.2 answer.',
          solution: [
            'ω² = g(m + M)/(m·h) = 9.81 × 24/(4 × 0.1) = 235.44/0.4 = 588.6 rad² s⁻².',
            'N = √588.6 × 60/(2π) = 231.676248 rpm.',
            'The check: halving h doubles ω², and N scales as √ω² — so N should be the register\u2019s 163.819846 × √2.',
            '163.819846 × 1.414214 = 231.676248 ✓ — exact, and the lesson is the square root: heights buy speed, but at a halving-rate discount.',
          ], answer: 'ω² = 588.6 rad² s⁻², N = 231.676248 rpm = 163.819846 × √2 ✓.' },
        { q: 'The register\u2019s spring carries S₁ = 592.176264 N at preload. Find y₀ for s = 16000 N·m⁻¹, then the spring force if the sleeve stood at compression y = 0.05 m.',
          solution: [
            'Preload: y₀ = S₁/s = 592.176264/16000 = 0.037011 m — the compression the spring already holds at N₁ = 300 rpm.',
            'At y = 0.05 m the spring\u2019s straight-line law gives S = s·y = 16000 × 0.05 = 800 N EXACT.',
            'The step from preload: Δy = 0.05 − 0.037011 = 0.012989 m of lift, costing ΔS = 800 − 592.176264 = 207.823736 N of force.',
            'Read: the spring is the governor\u2019s price list — every millimetre of sleeve travel is billed at s = 16000 N·m⁻¹.',
          ], answer: 'y₀ = 0.037011 m; at y = 0.05 m the spring carries 800 N exactly.' },
        { q: 'The bell-crank ratio as a force transformer: with Fc = 197.392088 N at the ball and a/b = 1.5, find the sleeve load S. Then state S if the crank were built with a/b = 1, and what the comparison teaches.',
          solution: [
            'Transformation: S = 2(a/b)·Fc = 2 × 1.5 × 197.392088 = 592.176264 N — the register\u2019s value.',
            'At a/b = 1: S = 2 × 1 × 197.392088 = 394.784176 N — the two balls pass their pull through undignified, merely doubled.',
            'The factor 2 is the PAIR of cranks; the ratio is the crank\u2019s own leverage — separating them separates design choices from ball-count.',
            'Read: the ratio dial moves sleeve force without touching the balls — Watt had no such dial.',
          ], answer: 'S = 592.176264 N at a/b = 1.5; 394.784176 N at a/b = 1 — the ratio is pure leverage on the same balls.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The register re-solved at a gentler step: N₂ = 315 rpm (+5%). Run the whole sleeve ledger — ω₂, r₂, Δy, S₂, effort, power.',
          figures: [{ caption: 'the L4 re-solve at 315 rpm: ω₂ = 32.986723 rad s⁻¹, r₂ = 0.11466873 m, Δy = 0.00977915 m, S₂ = 748.642683 N, effort P = 78.233209 N, power 0.765054 J — the same ledger, a smaller triangle', svg: tomVS2() }],
          solution: [
            'Speed step: ω₂ = 2π × 315/60 = 32.986723 rad s⁻¹ (against ω₁ = 31.415927 at 300).',
            'Equilibrium, same as the register: 2(a/b)·m·ω₂²·r = s(y₀ + (b/a)(r − r₁)) with S₁ = 592.176264, y₀ = 0.037011 unchanged.',
            'Solve for the radius: r₂ = 0.11466873 m — the balls swung out Δr = 0.01466873 m.',
            'Lift: Δy = (b/a)(r₂ − r₁) = (2/3) × 0.01466873 = 0.00977915 m.',
            'Sleeve load: S₂ = s(y₀ + Δy) = 16000 × 0.046790167 = 748.642683 N.',
            'Effort: P = (S₂ − S₁)/2 = (748.642683 − 592.176264)/2 = 78.233209 N.',
            'Power: P × Δy = 78.233209 × 0.00977915 = 0.765054 J — the smaller triangle.',
          ], answer: 'ω₂ = 32.986723; r₂ = 0.11466873 m; Δy = 0.00977915 m; S₂ = 748.642683 N; effort 78.233209 N; power 0.765054 J.' },
        { q: 'Definitions under pressure: a colleague prices the register\u2019s +10% step as S₂ × Δy and calls it the governor power. Give the correct effort and power, and explain precisely why the mean-of-the-change is the honest reading.',
          solution: [
            'The register\u2019s step: S₁ = 592.176264 → S₂ = 971.024692 over Δy = 0.023678 m.',
            'Effort: P = (S₂ − S₁)/2 = 189.424214 N — the mean of the CHANGE, not of the total force.',
            'Power: P × Δy = 189.424214 × 0.023678 = 4.485192 J (the colleague\u2019s S₂ × Δy = 22.991949 J bills forces the sleeve already overcame unaided at N₁).',
            'Why the mean-of-the-change: the sleeve carries S₁ at N₁ without help; what is NEW is the ramp ΔS, growing linearly 0 → 378.848428 across the lift.',
            'The mean of a linear ramp is its half — and the geometry agrees: the change triangle\u2019s area is ½ × ΔS × Δy = 4.485192 J, the same number.',
          ], answer: 'Effort P = (S₂ − S₁)/2 = 189.424214 N; power = 4.485192 J — the mean-of-the-change is honest because S₁ was never a burden to overcome.' },
        { q: 'The stability check as numbers: the register\u2019s reflected spring stiffness is s·b²/(2a²) and the centrifugal growth rate at N₂ is m·ω₂². Compute both, state which wins, and find the spring stiffness s at which the race would end in a tie at 330 rpm.',
          solution: [
            'Reflected stiffness: k_refl = s·b²/(2a²) = 16000 × 0.01/(2 × 0.0225) = 160/0.045 = 3555.556 N·m⁻¹.',
            'Centrifugal gradient: m·ω₂² = 2 × 34.557519² = 2388.444 N·m⁻¹.',
            'The verdict: 3555.556 > 2388.444 — the spring out-slopes the centrifugal growth, so the register is stable across its band.',
            'The tie: stability\u2019s boundary is k_refl = m·ω₂² → s_tie = m·ω₂²·2a²/b² = 2388.444 × 0.045 = 107.480 N·m⁻¹ — far softer than our 16000, which is why the register sits deep in stable territory.',
            'The hand-off: what the margin buys (clean settle versus hunting) is 7.3\u2019s law.',
          ], answer: 'k_refl = 3555.556 vs m·ω₂² = 2388.444 N·m⁻¹ — stable; the tie would come at s = 107.480 N·m⁻¹.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The sensitiveness collapse, quantified: using dh/h = −2 dN/N, find how far a 1% speed rise moves a Watt governor\u2019s balls at 60 rpm and at 120 rpm, and state the design verdict for a fast shaft.',
          solution: [
            'The differential: dh = −2h(dN/N) — a 1% speed rise cuts the height 2%.',
            'At 60 rpm: h = 0.248490 → dh = 2 × 0.248490 × 0.01 = 0.004969804 m ≈ 4.97 mm of ball travel.',
            'At 120 rpm: h = 0.062123 → dh = 2 × 0.062123 × 0.01 = 0.001242451 m ≈ 1.24 mm.',
            'The ratio is exact: the same 1% buys quarter the travel at double the speed — and it keeps quartering.',
            'Verdict: a Watt governor on a fast shaft goes mute — its sleeve\u2019s signal drowns in friction and backlash; sensitivity must be bought by mechanism (Porter, Proell) or by spring (Hartnell).',
          ], answer: '4.97 mm at 60 rpm against 1.24 mm at 120 rpm — travel collapses as 1/N², so gravity-only governors are slow-shaft instruments.' },
        { q: 'A design seminar asks: could a Porter governor hold our register\u2019s height h = 0.2 m on a 600 rpm shaft with the same m = 4 kg balls? Find the dead weight M the sleeve would need, and give the verdict with the Hartnell as the alternative.',
          solution: [
            'The shaft: ω = 2π × 600/60 = 62.831853 rad s⁻¹, ω² = 3947.841760 rad² s⁻².',
            'The ledger inverted for M: h = g(m + M)/(m·ω²) → m + M = m·ω²·h/g = 4 × 3947.841760 × 0.2/9.81.',
            'm + M = 3158.273408/9.81 = 322.067382 → M = 318.067382 kg.',
            'The verdict: a 318 kg sleeve — a dead weight bigger than the engine\u2019s own flywheel rim — hauled around by 4 kg balls; absurd, and it is the honest price of gravity at speed.',
            'The Hartnell answer: the spring supplies the sleeve force without any pendulum geometry (our register carries it at 300 rpm with s = 16000 N·m⁻¹ and a/b = 1.5), which is why the spring family rules fast shafts.',
          ], answer: 'M = 318.067382 kg — gravity-family governing at 600 rpm is a dead-weight farce; the Hartnell spring is the family\u2019s answer at speed.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the seat as an examiner: state the family\u2019s one-line organizing law, place all four members on it with their register witnesses, and name the question this seat deliberately left for 7.3.',
          solution: [
            'The organizing law: WHAT SUPPLIES THE CONTROLLING FORCE decides the governor\u2019s character — gravity (slow, simple, dies at speed) versus spring (design-chosen, compact, fast).',
            'Watt — gravity alone: h = g/ω², h·N² = 894.565; 0.248490 m at 60 rpm, 0.062123 m at 120 rpm.',
            'Porter — gravity + dead weight: m = 4, M = 20, h = 0.2 → ω² = 294.3, N = 163.819846 rpm; sensitiveness 0.025978 at h = 0.19. Proell — the a/e extension: N² = (895/h)·(a/e)·(m+M)/m, the sensitivity multiplier, glanced not registered.',
            'Hartnell — the spring: a/b = 1.5, S₁ = 592.176264, y₀ = 0.037011; r₂ = 0.135517, Δy = 0.023678, effort 189.424214 N, power 4.485192 J; stable (3555.556 > 2388.444).',
            'Left for 7.3: how WELL any member governs — sensitiveness formalized, the stability/hunting law of the controlling-force curve, and the isochronous horizon the reflected stiffness hints at.',
          ], answer: 'The controlling force organizes the family (Watt, Porter, Proell on gravity\u2019s variants; Hartnell on a spring), each with its register witness above; the how-well-does-it-govern question — sensitiveness, stability, hunting — is 7.3\u2019s inheritance.' },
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
  lessons: [lessonTom701, lessonTom702],
  plannedLessons: [
    'Sensitiveness, Stability, Hunting',
  ],
}
