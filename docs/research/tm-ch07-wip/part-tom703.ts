// seat 7.3 (tom703), ENG RUN 49 — theory-of-machines ch.7 'Flywheels, Turning
// Moments and Governors', lesson 'Sensitiveness, Stability, Hunting'. Born
// ELI5 (amendment 17, 2026-12-28): the voice of docs/project/ELI5_PEDAGOGY.md
// carries the whole seat — tiny sentences, home-first analogies, name-and-
// gloss, warm coach — while every formal anchor and every Cengage solution
// staircase stays. Authored by the orchestrator direct-write on the banked
// spec (spec-tom703.md) after the swarm wave died empty FOUR times across
// RUNS 48-49 (the degraded-gateway law; the RUN 47/41-48 direct-write
// precedent). Every number rides scripts/pin_check_tm7.py (75 checks, 0
// FAILURES — C1-C7 carried + the new C8 solution-figure sub-registers), at
// engine truth exactly, g = 9.81 m·s⁻².
// REGISTER H (carried from 7.2): the Hartnell at m = 2 kg, a = 0.15 m,
//   b = 0.10 m (a/b = 1.5), s = 16000 N·m⁻¹, r₁ = 0.10 m at N₁ = 300 rpm
//   (ω₁ = 31.415927, ω₁² = 986.960440, Fc₁ = 197.392088 N, S₁ = 592.176264 N,
//   y₀ = 0.037011 m); at N₂ = 330 rpm (ω₂ = 34.557519, ω₂² = 1194.222133):
//   r₂ = 0.135517 m, Δy = 0.023678 m, S₂ = 971.024692 N. Controlling-force
//   line per ball F(r) = 3555.556·r − 158.163 N — the STABLE form F = ar − b;
//   parabola slopes at N₁/N₂: 1973.921 and 2388.444; crossings r = 0.100000
//   EXACT and r₂; slope race 3555.556 > 2388.444; isochronous comparator
//   F = ar → N = 402.633696 rpm at every radius; sensitiveness 30/300 = 0.1
//   EXACT; Porter companion 0.025978.
// REGISTER F (friction dead-band): Porter sleeve friction F = 12 N,
//   m+M = 24 kg: (N₂²−N₁²)/N² = 2F/((m+M)·g) = 0.101937; mean-speed
//   approximation (N₂−N₁)/N ≈ F/((m+M)·g) = 0.050968.
// SOLUTION SUB-REGISTERS (C8): S1 — the third parabola N₃ = 360 rpm
//   (ω₃ = 12π = 37.699112, slope m·ω₃² = 2842.446068) crosses the same line
//   at r = 0.221794 (ordering r₁ < r₂ < r₃); S2 — the band re-priced at
//   F = 20 N, m+M = 24 kg: 0.169895 and 0.084947 (the band rides the
//   friction, ×20/12 = 1.667; the two forms hold the factor 2 between them).
// CARRIED LAW (C7): ω_P = −ω_S/(2r) for the ring-fixed sun-driven planetary
//   (the ch.6 F4 curve law), verified at r = 0.75/0.9/1/2/3.5 — glanced back
//   in the division-of-labor close.
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every
// drawing are OURS; no book figure or example appears here.

import type { Block, Lesson } from '../../../types'

// ------------------------------------------------------------------
// helper family tomW — palette c408, font f408 (seat 7.3 only)
// ------------------------------------------------------------------
const c408 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#315f5c', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff' }
const f408 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomWSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomWTxt = (x: number, y: number, s: string, size = 13, color = c408.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f408}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomWLine = (x1: number, y1: number, x2: number, y2: number, color = c408.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomWCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c408.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomWDot = (x: number, y: number, color = c408.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomWArrow = (x1: number, y1: number, x2: number, y2: number, color = c408.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomWLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomWHalo = (x: number, y: number, s: string, size = 13, color = c408.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f408}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomWPoly = (pts: [number, number][], color = c408.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomWRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c408.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomWPill = (cx: number, cy: number, s: string, size = 11.5, color = c408.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c408.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f408}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}
const tomWBadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#eef4f2" stroke="${c408.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f408}" font-size="11" fill="${c408.ink}" text-anchor="middle" font-weight="700">${s}</text>`

// ------------------------------------------------------------------
// body figure F1 — the speed-band read: Hartnell 0.1 vs Porter 0.025978
// ------------------------------------------------------------------
const tomWF1 = (): string => {
  const g: string[] = []
  g.push(tomWTxt(400, 20, 'THE SPEED-BAND READ — SENSITIVENESS PRICES THE BAND', 11.5, c408.ink))
  const x0 = 110, x1 = 730, yBase = 360
  const px = (N: number): number => x0 + ((N - 140) * (x1 - x0)) / 210
  // axis
  g.push(tomWArrow(x0 - 14, yBase, x1 + 10, yBase, c408.mid, 1.8))
  for (const N of [150, 175, 200, 225, 250, 275, 300, 325, 350]) {
    g.push(tomWLine(px(N), yBase, px(N), yBase + 4, c408.sep, 1.3))
    g.push(tomWTxt(px(N), yBase + 16, String(N), 9.5, c408.mid))
  }
  g.push(tomWHalo(420, yBase + 34, 'shaft speed N (rpm)', 10, c408.mid, 'middle'))
  // Hartnell band 300 -> 330
  g.push(tomWRect(px(300), 118, px(330) - px(300), 40, '#d7ece8', c408.teal, 1.6, 6))
  g.push(tomWDot(px(300), 138, c408.teal, 4.5))
  g.push(tomWDot(px(330), 138, c408.teal, 4.5))
  g.push(tomWHalo(px(300), 112, 'N₁ = 300', 9.5, c408.tealInk))
  g.push(tomWHalo(px(330), 112, 'N₂ = 330', 9.5, c408.tealInk))
  g.push(tomWHalo(px(315), 172, 'the +10% step — a 30 rpm band', 9.5, c408.tealInk))
  g.push(tomWPill(px(315), 78, 'Hartnell: (N₂−N₁)/N = 30/300 = 0.1 EXACT', 11))
  // Porter band 163.819846 -> 168.075616 (12.6 px wide — the honest width)
  g.push(tomWRect(px(163.819846), 268, px(168.075616) - px(163.819846), 40, '#f7e8d0', c408.amber, 1.6, 6))
  g.push(tomWDot(px(163.819846), 288, c408.amber, 4.5))
  g.push(tomWDot(px(168.075616), 288, c408.amber, 4.5))
  g.push(tomWHalo(px(163.819846), 330, 'N₁ = 163.819846', 9.5, c408.amber, 'end'))
  g.push(tomWHalo(px(168.075616) + 6, 330, 'N₂ = 168.075616', 9.5, c408.amber, 'start'))
  g.push(tomWHalo(px(166), 260, 'a 1 cm height wander — a 4.26 rpm band', 9.5, c408.amber))
  g.push(tomWPill(px(166), 230, 'Porter: (N₂−N₁)/N = 0.025978', 11))
  // the read
  g.push(tomWArrow(610, 300, 500, 300, c408.orange, 1.8))
  g.push(tomWHalo(676, 290, 'the SMALLER the ratio,', 9.5, c408.orange, 'middle'))
  g.push(tomWHalo(676, 306, 'the MORE sensitive the governor', 9.5, c408.orange, 'middle'))
  g.push(tomWHalo(400, 410, 'the axis width is not the price tag — the RATIO is: the band as a fraction of the speed it lives on', 10, c408.ink))
  g.push(tomWPill(400, 438, 'one diagram, two bands: 0.025978 against 0.1 — the sleeve-lift read sits beside the ratio read', 11))
  return tomWSvg(800, 452, 'The speed-band read on a common rpm axis: the Hartnell band runs 300 to 330 rpm for a sensitiveness ratio of 30/300 = 0.1 exact, while the Porter band from 163.819846 to 168.075616 rpm — a 1 cm height wander — carries the smaller ratio 0.025978 and so reads the more sensitive; the sleeve-lift definition sits beside the ratio definition.', g)
}

// ------------------------------------------------------------------
// body figure F2 — the isochronous comparator F = ar against our stable line
// ------------------------------------------------------------------
const tomWF2 = (): string => {
  const g: string[] = []
  g.push(tomWTxt(400, 20, 'THE ISOCHRONOUS COMPARATOR — F = ar, ONE SPEED FOR EVERY RADIUS', 11.5, c408.ink))
  const x0 = 110, x1 = 730, yBase = 360, yTop = 70
  const px = (r: number): number => x0 + r * 2480
  const py = (F: number): number => yBase - (F / 950) * (yBase - yTop)
  for (const F of [0, 200, 400, 600, 800]) {
    g.push(tomWLine(x0 - 6, py(F), x1, py(F), c408.sep, 1, '3 4'))
    g.push(tomWHalo(x0 - 24, py(F) - 6, String(F), 9.5, c408.mid, 'end'))
  }
  for (const r of [0, 0.05, 0.1, 0.15, 0.2, 0.25]) {
    g.push(tomWLine(px(r), yBase, px(r), yBase + 4, c408.sep, 1.3))
    g.push(tomWHalo(px(r), yBase + 16, r === 0 ? '0' : r.toFixed(2), 9.5, c408.mid))
  }
  g.push(tomWArrow(x0 - 16, yBase + 4, x0 - 16, yTop - 6, c408.mid, 1.8))
  g.push(tomWHalo(x0 - 34, yTop + 30, 'F (N)', 9.5, c408.mid, 'middle'))
  g.push(tomWHalo(420, yBase + 34, 'ball radius r (m)', 10, c408.mid))
  // comparator line through the origin
  g.push(tomWLine(x0, yBase, x1, py(888.889), c408.teal, 2.8))
  g.push(tomWHalo(258, 268, 'F = ar — the isochronous comparator', 9.8, c408.tealInk, 'start'))
  g.push(tomWCirc(px(0.135517), py(481.84), 5.5, c408.white, c408.teal, 2.2))
  g.push(tomWHalo(px(0.135517) + 8, py(481.84) - 10, 'same point, every radius —', 9.5, c408.tealInk, 'start'))
  g.push(tomWHalo(px(0.135517) + 8, py(481.84) + 6, 'ω² = a/m = 1777.778 → N = 402.633696 rpm', 9.5, c408.tealInk, 'start'))
  // our spring line with the negative intercept
  g.push(tomWLine(px(0.044482), yBase, x1, py(730.725), c408.amber, 2.8))
  g.push(tomWHalo(520, 152, 'our spring line: F = 3555.556·r − 158.163', 9.8, c408.amber, 'start'))
  g.push(tomWDot(px(0.044482), yBase, c408.amber, 4.5))
  g.push(tomWHalo(px(0.044482), yBase - 12, 'F = 0 at r = 0.044482 — the intercept −158.163', 9.5, c408.amber, 'start'))
  g.push(tomWHalo(400, 408, 'same stiffness, different birthplace: through the origin the line names ONE speed for ALL radii; lifted off the origin it names a radius for each speed', 10, c408.ink))
  g.push(tomWPill(400, 440, 'isochronism = infinite sensitiveness — the sleeve would answer a whisper, and friction would make it chatter', 11))
  return tomWSvg(800, 470, 'The isochronous comparator against the register spring line: the line F = ar through the origin holds ω² = a/m = 1777.778 for every radius — one speed, N = 402.633696 rpm, at all radii — while our Hartnell spring line F = 3555.556·r − 158.163 crosses zero force at r = 0.044482 and names a unique radius for each speed.', g)
}

// ------------------------------------------------------------------
// body figure F3 — the controlling-force diagram: the intercept sign decides
// ------------------------------------------------------------------
const tomWF3 = (): string => {
  const g: string[] = []
  g.push(tomWTxt(400, 20, 'THE CONTROLLING-FORCE DIAGRAM — THE INTERCEPT SIGN DECIDES', 11.5, c408.ink))
  const x0 = 110, x1 = 730, yBase = 360, yTop = 70
  const px = (r: number): number => x0 + r * 2480
  const py = (F: number): number => yBase - (F / 780) * (yBase - yTop)
  for (const F of [0, 200, 400, 600]) {
    g.push(tomWLine(x0 - 6, py(F), x1, py(F), c408.sep, 1, '3 4'))
    g.push(tomWHalo(x0 - 24, py(F) - 6, String(F), 9.5, c408.mid, 'end'))
  }
  for (const r of [0, 0.05, 0.1, 0.15, 0.2, 0.25]) {
    g.push(tomWLine(px(r), yBase, px(r), yBase + 4, c408.sep, 1.3))
    g.push(tomWHalo(px(r), yBase + 16, r === 0 ? '0' : r.toFixed(2), 9.5, c408.mid))
  }
  g.push(tomWArrow(x0 - 16, yBase + 4, x0 - 16, yTop - 6, c408.mid, 1.8))
  g.push(tomWHalo(x0 - 34, yTop + 30, 'F (N)', 9.5, c408.mid, 'middle'))
  g.push(tomWHalo(420, yBase + 34, 'ball radius r (m)', 10, c408.mid))
  // the two speed lines (F = m·ω²·r, linear in r at fixed speed)
  g.push(tomWLine(x0, yBase, x1, py(493.48), c408.green, 2.4))
  g.push(tomWHalo(560, 196, 'N₁ = 300 rpm — slope m·ω₁² = 1973.921', 9.5, c408.green, 'start'))
  g.push(tomWLine(x0, yBase, x1, py(597.11), c408.amber, 2.4))
  g.push(tomWHalo(560, 158, 'N₂ = 330 rpm — slope m·ω₂² = 2388.444', 9.5, c408.amber, 'start'))
  // the spring line (stable form, negative intercept)
  g.push(tomWLine(px(0.044482), yBase, x1, py(730.725), c408.red, 2.8))
  g.push(tomWHalo(500, 106, 'the spring line F = 3555.556·r − 158.163', 9.8, c408.red, 'start'))
  g.push(tomWHalo(500, 122, 'the STABLE form F = ar − b', 9.5, c408.red, 'start'))
  // crossings
  g.push(tomWDot(px(0.1), py(197.392), c408.ink, 5))
  g.push(tomWHalo(px(0.1) + 4, py(197.392) + 18, 'r₁ = 0.100000', 9.8, c408.ink, 'start'))
  g.push(tomWDot(px(0.135517), py(323.675), c408.ink, 5))
  g.push(tomWHalo(px(0.135517) + 6, py(323.675) + 18, 'r₂ = 0.135517', 9.8, c408.ink, 'start'))
  // the intercept
  g.push(tomWDot(px(0.044482), yBase, c408.red, 4.5))
  g.push(tomWHalo(px(0.044482), yBase - 12, 'intercept −158.163 — NEGATIVE: stable', 9.5, c408.red, 'start'))
  g.push(tomWHalo(400, 408, 'after each crossing the spring line sits ABOVE the speed line — push the ball out and the spring wins it back', 10, c408.ink))
  g.push(tomWPill(400, 440, 'the slope race: reflected stiffness 3555.556 vs centrifugal gradient 2388.444 — the spring wins, the governor returns', 11))
  return tomWSvg(800, 470, 'The controlling-force diagram: the spring line F = 3555.556·r − 158.163 with its negative intercept at r = 0.044482 crosses the 300 rpm speed line (slope 1973.921) at r = 0.100000 and the 330 rpm line (slope 2388.444) at r = 0.135517; above each crossing the spring out-slopes the centrifugal line, which is the stability of the form F = ar − b.', g)
}

// ------------------------------------------------------------------
// body figure F4 — hunting: the loop that chases itself
// ------------------------------------------------------------------
const tomWF4 = (): string => {
  const g: string[] = []
  g.push(tomWTxt(400, 20, 'HUNTING — THE LOOP THAT CHASES ITSELF', 11.5, c408.ink))
  const x0 = 110, x1 = 730, yBase = 330, yTop = 70
  const px = (t: number): number => x0 + t * 62
  const py = (N: number): number => yBase - ((N - 270) / 60) * (yBase - yTop)
  // the ±15 rpm sketch band
  g.push(tomWRect(x0, py(315), x1 - x0, py(285) - py(315), '#f1f5f9', '', 0))
  g.push(tomWHalo(x1 - 12, py(315) - 8, '±15 rpm about the mean (5%)', 9.5, c408.mid, 'end'))
  // mean line
  g.push(tomWLine(x0, py(300), x1, py(300), c408.teal, 2, '6 5'))
  g.push(tomWHalo(x1 - 8, py(300) - 12, 'the mean N̄ = 300 rpm', 9.8, c408.tealInk, 'end'))
  // the trace (an honest sketch, labeled as one)
  const trace: [number, number][] = [[0, 300], [0.6, 314], [1.2, 321], [1.8, 309], [2.6, 291], [3.2, 283], [4.0, 289], [4.8, 303], [5.4, 307], [6.2, 296], [7.0, 297], [7.8, 302], [8.6, 300], [9.3, 299]]
  g.push(tomWPoly(trace.map(([t, N]) => [px(t), py(N)] as [number, number]), c408.amber, 2.6))
  g.push(tomWHalo(px(1.2), py(321) - 12, 'the fuel over-corrects', 9.5, c408.amber))
  g.push(tomWHalo(px(3.2), py(283) + 18, 'then under-corrects', 9.5, c408.amber))
  // the lag
  g.push(tomWArrow(px(4.4), py(300) + 4, px(2.9), py(295) + 4, c408.orange, 1.8))
  g.push(tomWHalo(px(3.9), py(299) + 20, 'the governor acts LATE — the loop chases its own tail', 9.5, c408.orange, 'start'))
  for (const N of [280, 290, 300, 310, 320]) {
    g.push(tomWLine(x0 - 6, py(N), x1, py(N), c408.sep, 1, '3 4'))
    g.push(tomWHalo(x0 - 24, py(N) - 6, String(N), 9.5, c408.mid, 'end'))
  }
  for (const t of [0, 2, 4, 6, 8]) {
    g.push(tomWLine(px(t), yBase, px(t), yBase + 4, c408.sep, 1.3))
    g.push(tomWHalo(px(t), yBase + 16, `${t} s`, 9.5, c408.mid))
  }
  g.push(tomWHalo(420, yBase + 34, 'time (an honest sketch — the real trace depends on the loop\u2019s lag and the dead-band)', 10, c408.mid))
  g.push(tomWPill(400, 400, 'isochronous governors hunt hardest — the cures: a dashpot, a little friction, a stiffer spring', 11))
  return tomWSvg(800, 430, 'Hunting: an honestly-labeled sketch of the shaft speed oscillating about the mean 300 rpm inside a ±15 rpm band — the fuel over-corrects to 321, under-corrects to 283, and the loop settles only as the oscillation decays; isochronous governors, with no unique equilibrium radius, hunt hardest.', g)
}

// ------------------------------------------------------------------
// body figure F5 — the friction dead-band
// ------------------------------------------------------------------
const tomWF5 = (): string => {
  const g: string[] = []
  g.push(tomWTxt(400, 20, 'THE FRICTION DEAD-BAND — WHERE THE SLEEVE GOES DEAF', 11.5, c408.ink))
  const x0 = 130, x1 = 700, yBase = 330
  const px = (N: number): number => x0 + ((N - 280) * (x1 - x0)) / 70
  // the dead-band
  g.push(tomWRect(px(300), 150, px(330) - px(300), 56, '#e2e8f0', c408.sep, 1.6, 8))
  g.push(tomWDot(px(300), 178, c408.ink, 5))
  g.push(tomWDot(px(330), 178, c408.ink, 5))
  g.push(tomWHalo(px(300), 196, 'N₁ = 300', 9.8, c408.ink))
  g.push(tomWHalo(px(330), 196, 'N₂ = 330', 9.8, c408.ink))
  g.push(tomWHalo(px(315), 172, 'the sleeve holds STILL between the shifted equilibria', 9.8, c408.ink))
  g.push(tomWHalo(px(315), 138, 'F = 12 N of sleeve friction must be beaten first', 9.8, c408.amber))
  // the ±F/g construction note
  g.push(tomWArrow(px(300) - 8, 226, px(300) - 8, 258, c408.orange, 1.8))
  g.push(tomWArrow(px(330) + 8, 226, px(330) + 8, 258, c408.orange, 1.8))
  g.push(tomWHalo(px(300) - 10, 274, '−F/g on the sleeve mass', 9.5, c408.orange, 'end'))
  g.push(tomWHalo(px(330) + 10, 274, '+F/g on the sleeve mass', 9.5, c408.orange, 'start'))
  // axis
  g.push(tomWArrow(x0 - 14, yBase, x1 + 10, yBase, c408.mid, 1.8))
  for (const N of [280, 290, 300, 310, 320, 330, 340, 350]) {
    g.push(tomWLine(px(N), yBase, px(N), yBase + 4, c408.sep, 1.3))
    g.push(tomWTxt(px(N), yBase + 16, String(N), 9.5, c408.mid))
  }
  g.push(tomWHalo(415, yBase + 34, 'shaft speed N (rpm) — the Porter register, m+M = 24 kg', 10, c408.mid))
  g.push(tomWPill(px(315), 306, '(N₂²−N₁²)/N² = 2F/((m+M)·g) = 0.101937   ·   (N₂−N₁)/N ≈ 0.050968', 11))
  g.push(tomWHalo(400, 378, 'friction buys calm and pays sensitivity — inside the band the governor cannot feel the load change at all', 10, c408.ink))
  return tomWSvg(800, 400, 'The friction dead-band on the Porter register: sleeve friction F = 12 N shifts both equilibria by ±F/g on the sleeve mass, so between N₁ = 300 and N₂ = 330 the sleeve cannot feel the change — the dead-band priced as (N₂²−N₁²)/N² = 0.101937 in the squared form and 0.050968 in the mean-speed form.', g)
}

// ------------------------------------------------------------------
// body figure F6 — the design tension triangle
// ------------------------------------------------------------------
const tomWF6 = (): string => {
  const g: string[] = []
  g.push(tomWTxt(400, 20, 'THE DESIGN TENSION — THREE CORNERS, ONE REGISTER', 11.5, c408.ink))
  const T: [number, number] = [400, 120], BL: [number, number] = [215, 340], BR: [number, number] = [585, 340]
  g.push(tomWPoly([T, BL, BR, T], c408.sep, 2.2))
  g.push(tomWHalo(T[0], T[1] - 14, 'SENSITIVENESS', 10.5, c408.tealInk, 'middle', '700'))
  g.push(tomWHalo(BL[0], BL[1] + 22, 'STABILITY', 10.5, c408.green, 'middle', '700'))
  g.push(tomWHalo(BR[0], BR[1] + 22, 'SMOOTHNESS', 10.5, c408.amber, 'middle', '700'))
  g.push(tomWHalo(258, 210, 'the slope race:', 9.5, c408.mid, 'end'))
  g.push(tomWHalo(258, 226, 'spring vs fling', 9.5, c408.mid, 'end'))
  g.push(tomWHalo(544, 210, 'friction calms the hunt', 9.5, c408.mid, 'start'))
  g.push(tomWHalo(544, 226, 'but deafens the sleeve', 9.5, c408.mid, 'start'))
  g.push(tomWHalo(400, 356, 'a soft spring sensitizes — a stiff spring steadies', 9.5, c408.mid))
  // our register as the plotted point
  g.push(tomWDot(415, 252, c408.amber, 7))
  g.push(tomWCirc(415, 252, 11, 'none', c408.amber, 1.6))
  g.push(tomWHalo(415, 284, 'our Hartnell register', 9.8, c408.amber, 'middle', '700'))
  g.push(tomWLine(415, 262, 330, 306, c408.amber, 1.4, '3 3'))
  g.push(tomWHalo(326, 306, 'sensitiveness 0.1', 9.5, c408.ink, 'end'))
  g.push(tomWLine(421, 244, 505, 196, c408.amber, 1.4, '3 3'))
  g.push(tomWHalo(509, 192, 'stable margin: 3555.556 > 2388.444', 9.5, c408.ink, 'start'))
  g.push(tomWLine(425, 258, 540, 300, c408.amber, 1.4, '3 3'))
  g.push(tomWHalo(544, 302, 'dead-band accepted: 0.050968', 9.5, c408.ink, 'start'))
  g.push(tomWHalo(400, 398, 'you cannot max all three corners: sensitivity wants a soft spring, stability wants a stiff one, smoothness wants friction — design is choosing the compromise', 10, c408.ink))
  g.push(tomWPill(400, 426, 'our register: sensitive enough at 0.1, stable with margin, and honest about the band it pays', 11))
  return tomWSvg(800, 450, 'The design tension as a triangle: sensitiveness, stability and smoothness pull against each other — sensitivity wants a soft spring, stability wants the spring to out-slope the centrifugal gradient, smoothness wants friction that then deafens the sleeve; the Hartnell register is plotted as a point holding sensitiveness 0.1, the stability margin 3555.556 over 2388.444, and the accepted dead-band 0.050968.', g)
}

// ------------------------------------------------------------------
// solution figure S1 — the line re-read by the THIRD parabola (N3 = 360 rpm)
// ------------------------------------------------------------------
const tomWS1 = (): string => {
  const g: string[] = []
  g.push(tomWTxt(400, 20, 'THE LINE RE-READ — A THIRD SPEED\u2019S PARABOLA CROSSES AT r₃', 11.5, c408.ink))
  const x0 = 100, x1 = 700, yBase = 380, yTop = 70
  const px = (r: number): number => x0 + r * 2400
  const py = (F: number): number => yBase - (F / 780) * (yBase - yTop)
  for (const F of [0, 200, 400, 600]) {
    g.push(tomWLine(x0 - 6, py(F), x1, py(F), c408.sep, 1, '3 4'))
    g.push(tomWHalo(x0 - 24, py(F) - 6, String(F), 9.5, c408.mid, 'end'))
  }
  for (const r of [0, 0.05, 0.1, 0.15, 0.2, 0.25]) {
    g.push(tomWLine(px(r), yBase, px(r), yBase + 4, c408.sep, 1.3))
    g.push(tomWHalo(px(r), yBase + 16, r === 0 ? '0' : r.toFixed(2), 9.5, c408.mid))
  }
  g.push(tomWArrow(x0 - 16, yBase + 4, x0 - 16, yTop - 6, c408.mid, 1.8))
  g.push(tomWHalo(x0 - 32, yTop + 30, 'F (N)', 9.5, c408.mid, 'middle'))
  g.push(tomWHalo(400, yBase + 34, 'ball radius r (m)', 10, c408.mid))
  // the three speed lines
  g.push(tomWLine(x0, yBase, x1, py(493.48), c408.green, 2.2))
  g.push(tomWHalo(566, 206, 'N₁ = 300 — slope 1973.921', 9.5, c408.green, 'start'))
  g.push(tomWLine(x0, yBase, x1, py(597.11), c408.amber, 2.2))
  g.push(tomWHalo(566, 172, 'N₂ = 330 — slope 2388.444', 9.5, c408.amber, 'start'))
  g.push(tomWLine(x0, yBase, x1, py(710.61), c408.orange, 2.2))
  g.push(tomWHalo(452, 112, 'N₃ = 360 — slope m·ω₃² = 2842.446068', 9.5, c408.orange, 'start'))
  // the spring line
  g.push(tomWLine(px(0.044482), yBase, x1, py(730.725), c408.red, 2.8))
  g.push(tomWHalo(196, 356, 'F = 3555.556·r − 158.163', 9.8, c408.red, 'start'))
  // crossings
  g.push(tomWDot(px(0.1), py(197.392), c408.ink, 5))
  g.push(tomWHalo(px(0.1) - 4, py(197.392) + 20, 'r₁ = 0.100000', 9.8, c408.ink, 'end'))
  g.push(tomWDot(px(0.135517), py(323.675), c408.ink, 5))
  g.push(tomWHalo(px(0.135517) - 4, py(323.675) + 20, 'r₂ = 0.135517', 9.8, c408.ink, 'end'))
  g.push(tomWDot(px(0.221794), py(630.437), c408.ink, 5))
  g.push(tomWHalo(px(0.25) - 2, 84, 'r₃ = 0.221794', 9.8, c408.ink, 'end'))
  g.push(tomWHalo(400, 424, 'r = B/(A − m·ω²): raise the speed and the crossing walks out the line — r₁ < r₂ < r₃', 10, c408.ink))
  g.push(tomWPill(400, 452, 'the same line answers every speed — one formula, three crossings, zero new physics', 11))
  return tomWSvg(760, 478, 'Solution figure: the controlling-force line F = 3555.556·r − 158.163 re-read by a third speed — the N₃ = 360 rpm parabola of slope 2842.446068 crosses at r₃ = 0.221794, walking the crossing out along the line beyond r₁ = 0.100000 and r₂ = 0.135517; each radius is B/(A − m·ω²).', g)
}

// ------------------------------------------------------------------
// solution figure S2 — the dead-band re-priced at F = 20 N
// ------------------------------------------------------------------
const tomWS2 = (): string => {
  const g: string[] = []
  g.push(tomWTxt(400, 20, 'THE BAND RE-PRICED — F = 20 N AGAINST F = 12 N', 11.5, c408.ink))
  const x0 = 150, x1 = 690
  const px = (f: number): number => x0 + f * 5400
  // F = 12 strip
  g.push(tomWRect(x0, 108, px(0.050968) - x0, 44, '#d7ece8', c408.teal, 1.6, 6))
  g.push(tomWDot(x0, 130, c408.teal, 4))
  g.push(tomWDot(px(0.050968), 130, c408.teal, 4))
  g.push(tomWHalo(px(0.050968) + 10, 130, '0.050968', 10, c408.tealInk, 'start', '700'))
  g.push(tomWHalo(x0 + (px(0.050968) - x0) / 2, 96, 'F = 12 N — the register\u2019s band (mean-speed form)', 9.8, c408.tealInk))
  // F = 20 strip
  g.push(tomWRect(x0, 225, px(0.084947) - x0, 44, '#f7e8d0', c408.amber, 1.6, 6))
  g.push(tomWDot(x0, 247, c408.amber, 4))
  g.push(tomWDot(px(0.084947), 247, c408.amber, 4))
  g.push(tomWHalo(px(0.084947) + 10, 247, '0.084947', 10, c408.amber, 'start', '700'))
  g.push(tomWHalo(x0 + (px(0.084947) - x0) / 2, 288, 'F = 20 N — the re-priced band', 9.8, c408.amber))
  // the scaling arrow
  g.push(tomWArrow(560, 176, 665, 214, c408.orange, 2))
  g.push(tomWHalo(430, 200, 'the band rides the friction: ×20/12 = 1.667', 9.5, c408.orange, 'middle'))
  // the squared-form row
  g.push(tomWHalo(x0, 336, 'squared form: 0.101937 → 0.169895 — the two forms keep their factor 2 ((N₂²−N₁²)/N² = 2·(N₂−N₁)/N approx)', 9.8, c408.ink, 'start'))
  g.push(tomWHalo(400, 362, 'same sleeve, same m+M = 24 kg — only F changed; every extra newton of friction re-prices the deafness', 10, c408.mid))
  return tomWSvg(760, 386, 'Solution figure: the dead-band re-priced at F = 20 N beside the register band at F = 12 N on one proportional scale — the mean-speed form grows 0.050968 to 0.084947 and the squared form 0.101937 to 0.169895, the band riding the friction by the factor 20/12 = 1.667 on the same sleeve of m+M = 24 kg.', g)
}

export const lessonTom703: Lesson = {
  id: 'tom-sensitiveness-stability-hunting',
  number: '7.3',
  title: 'Sensitiveness, Stability, Hunting',
  concepts: [
    'the sensitiveness ratio',
    'isochronism',
    'the controlling force',
    'the stability intercept',
    'hunting',
    'the friction dead-band',
    'the design tension',
    'the chapter close',
  ],
  objectives: [
    'price a governor\u2019s sensitiveness as the range-over-mean ratio',
    'draw the controlling-force diagram and read stability from the intercept sign',
    'explain isochronism and hunting as the two faces of infinite sensitiveness',
    'price the friction dead-band and close the chapter\u2019s division of labor',
  ],
  prerequisites: ['tom-governor-family'],
  sources: [
    'eng-tm-ch07-governor-chapter',
    'testbook-flywheel-governors-formulas',
    'gate-2026-me-syllabus',
  ],
  blocks: [
    { kind: 'para', text: 'Seat 7.2 gave you a family. The Watt governor, the Porter, the Proell, the Hartnell — four machines that all watch a spinning shaft. But knowing WHO is on watch is not the same as knowing how WELL they watch. Think of four babysitters. All four can watch a sleeping baby. Some jump at every tiny sound. Some sleep through a cry. One over-reacts and rocks the cradle so hard the baby wakes up. This seat asks the babysitter question about governors. It prices three things. How finely does the governor FEEL a speed change? That is sensitiveness. Does it come home when pushed? That is stability. Does it over-react and shake? That is hunting. And there is a fourth word hiding in the same diagram: isochronism, the strange case where the governor would answer ANY radius with the SAME speed. Here is the lovely part. You do not need four new diagrams for four new ideas. You need ONE diagram, read four ways. It is the controlling-force diagram, and this seat draws it for the same Hartnell register you met in seat 7.2 — the m = 2 kg balls, the a = 0.15 m and b = 0.10 m bell-crank arms, the s = 16000 N·m⁻¹ spring, the design speed N₁ = 300 rpm. Every number is already pinned. We only have to read it.' },
    { kind: 'figure', caption: 'fig 7.3.1 — the speed-band read on one common axis: the Hartnell\u2019s 300 → 330 rpm band carries the ratio 30/300 = 0.1 EXACT, the Porter\u2019s 163.819846 → 168.075616 rpm wander carries 0.025978 — and the smaller ratio is the more sensitive governor.', svg: tomWF1() },
    { kind: 'heading', text: 'The sensitiveness ratio' },
    { kind: 'para', text: 'Start with the question every governor must answer. The load changed a little. Did the sleeve notice? A governor acts only through its sleeve. If the sleeve will not move, the fuel valve will not move, and the engine never finds out. So we need a number for how easily the sleeve speaks. That number is called **sensitiveness** — how keenly a governor notices a small speed change (think of a dog that hears the treat bag rustle from another room). The definition is said to be: a governor is sensitive when the speed change needed to move the sleeve is a small FRACTION of the mean speed. We price it as a ratio: (N₂ − N₁)/N, the band divided by the middle of the band. Small ratio, keen governor. Big ratio, sleepy governor. It is that simple, and fig 7.3.1 draws it as two bands on one axis.' },
    { kind: 'para', text: 'Run our register. The Hartnell steps from N₁ = 300 rpm to N₂ = 330 rpm. The band is 330 − 300 = 30 rpm. The middle of the band is 300 (well, (300 + 330)/2 = 315 — but the mean-speed convention prices the band over the DESIGN speed, N = 300, and the register states the ratio as 30/300). So the sensitiveness is (N₂ − N₁)/N = 30/300 = 0.1 EXACT. One tenth. To wake this governor, the shaft must change speed by ten percent. Now the Porter companion carried from seat 7.2: pin the height at h = 0.2 m and read N = 163.819846 rpm; let the height wander one centimetre to h = 0.19 m and the ledger reads N₂ = 168.075616 rpm. The band is 4.255770 rpm and the ratio is 4.255770/163.819846 = 0.025978. Compare: 0.025978 against 0.1. The Porter is the KEENER watcher — it noticed a one-centimetre nudge with a ratio the Hartnell spends a whole ten-percent step to match.' },
    { kind: 'para', text: 'But hold on — look again at fig 7.3.1. The Hartnell band LOOKS bigger on the axis. Thirty rpm against four. Is the big band the sensitive one? No — and this is the trap the ratio exists to catch. The band width alone tells you nothing, because a band of 30 rpm on a fast shaft is a smaller FRACTION than a band of 4 rpm on a slow one. Always divide by the speed the band lives on. The ratio, not the ruler, is the price tag. And there is a second, older way to say the same thing: the sleeve-lift definition. A governor is sensitive if a SMALL speed change buys a LARGE sleeve lift — big movement per small nudge. Both definitions agree, because both are really asking the same question: how much does the sleeve answer per unit of speed? The ratio prices the speed side; the lift definition watches the sleeve side. Seat 7.2 already did the sleeve side once: our Hartnell lifted its sleeve Δy = 0.023678 m for the 30 rpm step — call it 23.7 millimetres of lift per ten percent of speed, the sleeve\u2019s exchange rate.' },
    { kind: 'callout', tone: 'insight', title: 'Sensitiveness, formally and in five-year-old words', text: 'A governor is said to be sensitive if the difference between the maximum and minimum equilibrium speeds, taken as a fraction of the mean speed, is small — (N₂ − N₁)/N small — equivalently, if a small fractional speed change produces a large sleeve movement. In five-year-old words: a sensitive governor is a door with a light touch — the tiniest push makes it swing. A less sensitive one is a heavy sticky door. You must shove hard before anything happens. The ratio (N₂ − N₁)/N is exactly how sticky the door is.' },
    { kind: 'heading', text: 'Isochronism' },
    { kind: 'para', text: 'Now chase the ratio toward zero and watch something strange appear. What if the governor answered EVERY radius with the SAME speed? Picture a see-saw that balances no matter where the children sit. Weird — but that is the dream case, and it has a name. A governor is said to be **isochronous** if the equilibrium speed is the same for all radii of the balls (the word means "same time" — one speed, every position, forever). In five-year-old words: an isochronous governor is like a magic see-saw. However far the balls fly out, the balance speed never changes. The sleeve is free to glide anywhere, and the speed number never moves.' },
    { kind: 'para', text: 'When does a spring governor do this? The controlling-force diagram holds the answer, and the next heading draws it properly — but we can already price our register\u2019s dream case. Take the spring\u2019s line and remove its intercept, so the restoring force is a pure F = ar through the origin. Set it against the centrifugal pull m·ω²·r and the radius cancels: ω² = a/m. Our a is the reflected stiffness 3555.556 N·m⁻¹ and our m is 2 kg, so ω² = 3555.556/2 = 1777.778 rad²·s⁻² — and the speed is N = √1777.778 × 60/(2π) = 402.633696 rpm. At radius 0.05 m, that speed. At radius 0.20 m, the same speed. At every radius, N = 402.633696 rpm. That is the isochronous speed of our register\u2019s comparator — one number, everywhere on the axis, as fig 7.3.2 draws.' },
    { kind: 'figure', caption: 'fig 7.3.2 — the isochronous comparator: the line F = ar through the origin holds ω² = a/m = 1777.778 → N = 402.633696 rpm for EVERY radius, while our spring line F = 3555.556·r − 158.163 crosses zero at r = 0.044482 and names a unique radius for each speed.', svg: tomWF2() },
    { kind: 'para', text: 'Now connect this back to sensitiveness, because they are the same story told twice. An isochronous governor changes its sleeve position at CONSTANT speed — the speed never has to change at all for the sleeve to glide. Its sensitiveness ratio, in the limit, is zero: any whisper of imbalance slides the sleeve somewhere new, because somewhere new charges the same price. Isochronism is infinite sensitiveness — the keenest watchdog imaginable, one that barks before anything happens. That sounds like the perfect governor. It is not. Here is the trouble, and it is the seed of the whole next section: a watchdog that barks at nothing cannot be told to stop. With no unique equilibrium radius, there is no position for the governor to SETTLE in. And real machines always have friction — friction plus infinite sensitiveness equals a sleeve that rattles between its limits forever. That rattling has a name too: hunting. It gets its own heading in a moment. First we owe the diagram that ties all of this together.' },
    { kind: 'callout', tone: 'insight', title: 'Isochronism, formally and in five-year-old words', text: 'A governor is said to be isochronous if the equilibrium speed is the same for all radii of rotation of the balls — for a spring governor the condition is a controlling force of the pure form F = ar, giving ω² = a/m and one constant speed for every radius. In five-year-old words: the magic see-saw. Wherever the children sit, the same balance. Wonderful sensitivity — and a terrible place to try to stand still, because every spot is equally "home", so no spot is home.' },
    { kind: 'heading', text: 'The controlling-force diagram' },
    { kind: 'para', text: 'Time to draw the one diagram this whole seat reads four ways. The **controlling force** is the inward force that holds each spinning ball in its circle — the strap holding the whirling bucket on its string (the name for whatever supply holds the ball in). For a fast ball that supply must be F = m·ω²·r: the centrifugal demand. At ONE speed this demand is a straight line through the origin — at fixed ω it grows in exact proportion to r, so on the F-versus-r axes each speed draws its own ray, steeper the faster the shaft spins. Our register\u2019s rays have slopes m·ω₁² = 1973.921 N·m⁻¹ at N₁ = 300 rpm and m·ω₂² = 2388.444 N·m⁻¹ at N₂ = 330 rpm. Against them, the spring draws its own line — the force it reflects back to each ball through the bell crank. Seat 7.2 already solved that reflection: F(r) = 3555.556·r − 158.163 N per ball. Put the rays and the line on one pair of axes and you have fig 7.3.3 — the controlling-force diagram. Equilibrium lives where the demand ray meets the supply line, because that is where what the ball needs equals what the spring gives.' },
    { kind: 'figure', caption: 'fig 7.3.3 — the controlling-force diagram: the spring line F = 3555.556·r − 158.163 crosses the 300 rpm ray (slope 1973.921) at r₁ = 0.100000 and the 330 rpm ray (slope 2388.444) at r₂ = 0.135517; the intercept −158.163 at r = 0.044482 is the sign that decides stability.', svg: tomWF3() },
    { kind: 'para', text: 'Read the crossings first, because they are numbers you already own. The 300 rpm ray meets the spring line at r₁ = 0.100000 EXACT — that is the register\u2019s design radius, no accident, the spring was PRELOADED to put it there. The 330 rpm ray meets the line at r₂ = 0.135517 m — the same radius seat 7.2 solved from the sleeve ledger, now arriving from the diagram side. One register, two doors, same room. And the intercept: extend the spring line left and it hits F = 0 at r = 0.044482 m — the spring reflects no force below that radius. That leftward reach, the −158.163 N cut into the axis, is where the sign story lives.' },
    { kind: 'para', text: 'Now the sign itself, because it decides everything. Write any governor\u2019s supply line as F = ar + b, where a is the slope and b the intercept. Our spring line has b = −158.163 NEGATIVE — the form F = ar − b. Ask what happens when the ball is pushed a little out of equilibrium. Past the crossing, the spring line sits ABOVE the speed ray — the spring supplies MORE than the spin demands, so the surplus pushes the ball back in. Below the crossing, the demand outruns the supply and the ball falls back inward. Either way, the ball comes home. That is **stability** — pushed aside and returning home, like a ball at the bottom of a bowl (a governor is stable when a small displacement creates a restoring imbalance). It happens exactly when the supply slope beats the demand slope: the restoring gradient must exceed the centrifugal gradient. Our race: 3555.556 against 2388.444. The spring wins by a wide margin, and the margin is the bowl\u2019s depth.' },
    { kind: 'para', text: 'And the other two signs? If the intercept is ZERO — the pure F = ar through the origin — the line and every ray meet at the SAME angle and the geometry collapses into the isochronous case of the last heading: one speed, every radius, no unique home. If the intercept is POSITIVE — the form F = ar + b — the spring line starts ABOVE the origin and the race flips: past the crossing the demand ray now out-slopes the supply, so a pushed ball keeps falling outward. The bowl turns into a hilltop. That is **unstable** — displaced and running further away, like a pencil balanced on its point. So the whole character of a governor hides in one sign: −b stable, 0 isochronous, +b unstable. One minus sign, one whole machine\u2019s personality.' },
    { kind: 'callout', tone: 'theorem', title: 'Stability is a slope race', text: 'The spring\u2019s reflected stiffness 3555.556 N·m⁻¹ races the centrifugal gradient 2388.444 N·m⁻¹; the spring wins, so the governor returns. In five-year-old words: two arms wrestling over the ball. The spring arm must be stronger along the radius than the spin arm. If the spin arm wins, the ball runs away. Equal strength is the see-saw that never settles — isochronism, the wobbling happiness that cannot stand still.' },
    { kind: 'heading', text: 'Hunting' },
    { kind: 'para', text: 'Now meet the failure mode you were promised. Take the keenest governor — the isochronous dream — and put it on a real engine. The load drops a little. The speed rises a little. The governor answers instantly, because everything makes it move. It slides the fuel valve, but the fuel valve has inertia, the engine has inertia, the shaft does not respond yet — so the governor, seeing nothing happen, pushes FURTHER. Too far. The speed overshoots the mean. The governor sees the overshoot and slams the fuel back. Too hard. The speed undershoots. Around and around: the sleeve swings, the fuel swings, the shaft speed swings about the mean like a puppy chasing its own tail. That is **hunting** — the governor over-correcting back and forth so the speed oscillates instead of settling (named for exactly what it looks like: a hunter stalking a target it keeps overshooting). Fig 7.3.4 draws the trace honestly — an overshoot to 321, an undershoot to 283, the loop chasing itself about the mean of 300 rpm.' },
    { kind: 'figure', caption: 'fig 7.3.4 — hunting, as an honestly-labeled sketch: the fuel over-corrects, the speed overshoots the 300 rpm mean, the governor slams back and undershoots; the loop settles only as the swings decay. Isochronous governors hunt hardest.', svg: tomWF4() },
    { kind: 'para', text: 'Why do isochronous governors hunt hardest? Because hunting is infinite sensitiveness wearing its work clothes. Remember the magic see-saw: no unique equilibrium radius, every position charges the same price. A governor with no favorite position has no reason to STOP at any position. Any nudge — friction noise, fuel surge, a gull landing on the roof, anything — sets it sliding, and nothing in its own geometry says "here, rest here". The stable governor, by contrast, has a bowl: push it, it returns; overshoot the bowl a little and the same slope that caught it catches again. The dead-strict law from the last heading applies here too — as the intercept approaches zero the bowl flattens toward the tabletop, and a flat bowl is a weaving path. Infinite sensitiveness and hunting are not two defects. They are the two faces of one coin.' },
    { kind: 'para', text: 'So how do real engineers tame the hunter? The cures are honest and physical, and each one is a face of something you have already met. The classic cure is the **dashpot** — an oil-filled piston glued to the sleeve, a shock absorber for governors (from the French "damper"): the oil resists FAST motion and ignores slow motion, so the sleeve can still re-seat the mean over minutes but cannot slam in a blink. The oscillation dies in the oil. The second cure is a measured pinch of plain friction — which sounds backwards, because friction is the villain of the very next heading. But here it earns its keep: friction is a blunt, always-on brake on sleeve motion, and a little of it stops the chatter the way a pinch of sand stops a ringing bell. The trick is the DOSE — too much and the sleeve goes deaf, which is the next heading\u2019s price tag. The third cure is design-side: choose a stiffer spring (a deeper bowl) or detune the linkage speeds so the loop\u2019s lag shrinks. Notice what all three cures really are: ways to slow the sleeve\u2019s answer or deepen its bowl. You are trading away a little of that keen sensitiveness to buy the ability to stand still. Every governor design lives somewhere on that trade.' },
    { kind: 'heading', text: 'The friction dead-band' },
    { kind: 'para', text: 'Now give friction its own honest bill. Our cures just used friction as medicine — here is the disease it doses. A real sleeve rubs in its guides; the linkage has pins; nothing moves for free. Suppose the Porter sleeve of our carried register feels F = 12 N of friction, with the loaded sleeve mass m + M = 24 kg. Friction is a stubborn friend: it pushes OPPOSITE to motion, whichever way the sleeve tries to move. To lift the sleeve you must beat gravity PLUS friction; to lower it, gravity beats friction only if gravity wins by more than friction. So the equilibrium speed — the SAME sleeve, the SAME geometry — has TWO possible homes depending on which way things are heading. Friction splits one equilibrium into two, and between them the sleeve simply refuses to move. That zone of deafness is called **insensitiveness**, and the speed-width of the zone is the friction dead-band — the band of load changes the governor cannot feel at all (like a scale whose needle sticks until you tap it). Fig 7.3.5 draws the band between the two shifted equilibria.' },
    { kind: 'figure', caption: 'fig 7.3.5 — the friction dead-band: F = 12 N on the sleeve of m+M = 24 kg shifts both equilibria by ±F/g, so between N₁ = 300 and N₂ = 330 the sleeve holds still; the band prices as 0.101937 (squared form) and 0.050968 (mean-speed form).', svg: tomWF5() },
    { kind: 'para', text: 'Price the band with the register\u2019s arithmetic. The construction is the equilibrium-shift: put ±F/g of extra acceleration on the sleeve mass and watch the two equilibria separate. The exact ledger for the speed band is (N₂² − N₁²)/N² = 2F/((m + M)·g) = 2 × 12/(24 × 9.81) = 24/235.44 = 0.101937. And the mean-speed approximation, for small bands, halves it: (N₂ − N₁)/N ≈ F/((m + M)·g) = 12/235.44 = 0.050968. Read those numbers against seat\u2019s opening: the Hartnell\u2019s whole working band was a ratio of 0.1. The friction band of the Porter sleeve is 0.101937 in the squared form — the same SIZE as the governor\u2019s entire designed response. In five-year-old words: the sticky door is as sticky as the whole doorway is wide. A load change smaller than the band simply does not exist for this sleeve — the fuel valve never hears about it.' },
    { kind: 'para', text: 'Notice the two-faced verdict, because it is the honest one. Friction BUYS calm: the hunter\u2019s chatter dies in it, the sleeve stops answering every speck of noise — that was cure number two last heading. Friction PAYS deafness: inside the dead-band the governor is asleep on watch, and a real load change can walk right past it. There is no friction-free governor and no friction-friendly one; there is only a chosen dose. The examiner\u2019s form of this trade is the pair of numbers we just pinned — 0.101937 and 0.050968 — and knowing which form a question wants (the squared-form ledger, or its mean-speed half) is half the marks. The other half is the construction: ±F/g on the sleeve mass, two equilibria, one deaf band between them.' },
    { kind: 'callout', tone: 'insight', title: 'Insensitiveness, formally and in five-year-old words', text: 'A governor is said to be insensitive if the sleeve does not move for a small change of speed — friction F on the sleeve of total mass m + M creates a dead-band of width (N₂² − N₁²)/N² = 2F/((m + M)·g) in the exact squared-speed form, approximately (N₂ − N₁)/N = F/((m + M)·g) in the mean-speed form. In five-year-old words: a sticky drawer. You push and push, nothing happens, then suddenly it jumps. Everything inside the sticking zone is invisible to the drawer — and the stickier it is, the wider the invisible zone.' },
    { kind: 'heading', text: 'The design tension' },
    { kind: 'para', text: 'Stand back and count the demands, because they do not cooperate. Demand one: BE SENSITIVE — notice small load changes, keep the dead-band thin, keep the ratio small. Demand two: BE STABLE — keep the spring out-sloping the fling, keep the bowl deep, return home when pushed. Demand three: BE SMOOTH — no hunting, no chatter, a sleeve that settles instead of swinging. Here is the tension in one breath. Sensitivity wants a soft spring and a live sleeve; stability wants a stiff spring that out-slopes the centrifugal gradient; smoothness wants friction or damping that deadens the sleeve\u2019s answers. Feed one demand and you starve another: the stiffer spring deepens the bowl (stability up) but coarsens the ratio (sensitivity down); the friction dose quiets the hunt (smoothness up) but widens the dead-band (sensitivity down); the softer spring sharpens the senses (sensitivity up) but flattens the bowl toward the isochronous tabletop where hunting lives. Fig 7.3.6 draws it as a triangle — three corners, and no design sits at all three at once.' },
    { kind: 'figure', caption: 'fig 7.3.6 — the design tension: sensitiveness, stability and smoothness pull three ways; our Hartnell register is plotted as a point — sensitive enough at 0.1, stable with margin 3555.556 > 2388.444, honest about the dead-band it accepts.', svg: tomWF6() },
    { kind: 'para', text: 'Now read our own register as what it really is: a chosen compromise, not a natural law. The Hartnell carries sensitiveness 0.1 — a tenth of its speed to wake; keen enough for the job, nowhere near the isochronous zero that hunts. It carries stability with MARGIN — the reflected stiffness 3555.556 N·m⁻¹ over the worst centrifugal gradient 2388.444 N·m⁻¹, a bowl deep enough that the +10% step lands firmly inside it. And it carries a dead-band it does not pretend away — the sleeve\u2019s own friction deafens a slice of load changes, accepted honestly as the price of a linkage that does not chatter. Point by point, fig 7.3.6\u2019s plotted dot is the same three numbers this seat has pinned since the first figure. That is what a designed machine is: not the best of everything, but a stated price for each demand, paid on purpose.' },
    { kind: 'heading', text: 'The chapter\u2019s ledger closed' },
    { kind: 'para', text: 'Close the chapter the way the chapter opened: one shaft, two offices, one ledger. Seat 7.1 built the flywheel — the iron that absorbs the CYCLE, banking the torque diary\u2019s pulse and drag inside every single revolution, sized from ΔE = 2000 J and C_s = 0.02 into I = 101.321184 kg·m² of rim. Seat 7.2 built the family that watches the MEAN — Watt, Porter, Proell, Hartnell — and seated our Hartnell spring at N₁ = 300 rpm with its sleeve ledger priced to the digit. Seat 7.3 — this seat — priced how WELL the watch is kept: sensitiveness 0.1 for the step, the intercept −158.163 that signs stability, the slope race 3555.556 against 2388.444, the isochronous horizon at 402.633696 rpm where sensitivity becomes infinite, the hunting it breeds, and the friction dead-band 0.101937 that buys quiet at the cost of deafness. The engine\u2019s whole speed story now closes: the flywheel answers the pulse, the governor answers the season, and each instrument\u2019s quality is a number someone chose.' },
    { kind: 'para', text: 'One glance back before the shelf moves on, because the chapter\u2019s last law is a borrower. In seat 6.2 the planetary train left behind its speed ledger, ω_P = −ω_S/(2r) for the ring-fixed sun-driven planetary — the planet spins backward against the sun\u2019s turn, priced by the ratio r, verified at r = 0.75, 0.9, 1, 2 and 3.5. Look at what that law and this seat\u2019s laws have in common: both are ledger equations. A speed change somewhere must be paid somewhere else — the planet\u2019s spin against the carrier\u2019s turn, the sleeve\u2019s lift against the band\u2019s width, the flywheel\u2019s swing against its inertia. Machinery never gives a speed change for free; it moves the bill. And the shelf\u2019s next stop carries the bill further: chapter 8 takes the ROTATING MASSES themselves — balancing, the craft of arranging iron so the spin\u2019s own forces cancel before any governor or flywheel ever has to answer for them. When every wheel is balanced, the diary is quiet before it is written; the ledger\u2019s next page starts with masses, not speeds.' },
    { kind: 'terms', items: [
      { term: 'the sensitiveness ratio', def: 'how keenly a governor notices speed changes, priced as (N₂ − N₁)/N — the band over the mean speed. Our Hartnell: 30/300 = 0.1 EXACT; the Porter companion 0.025978. The smaller the ratio, the more sensitive the governor; the sleeve-lift definition (large lift per small change) says the same thing from the sleeve\u2019s side.' },
      { term: 'isochronism', def: 'the equilibrium speed the same for ALL radii — for a spring governor the pure F = ar form, ω² = a/m. Our register\u2019s comparator holds N = 402.633696 rpm at every radius. Infinite sensitiveness — and no unique equilibrium radius to settle in, which is hunting\u2019s seed.' },
      { term: 'the controlling force', def: 'the inward force holding each ball in its circle, drawn against radius as the controlling-force diagram: each speed lays a ray of slope m·ω²·r (ours 1973.921 and 2388.444), the spring lays its reflected line F = 3555.556·r − 158.163, and equilibrium lives at the crossings r₁ = 0.100000 and r₂ = 0.135517.' },
      { term: 'the stability intercept', def: 'the sign of b in F = ar + b decides the governor\u2019s character: b negative (our −158.163, the form F = ar − b) is STABLE — the spring out-slopes the fling and the ball comes home; b zero is isochronous; b positive is unstable, a hilltop.' },
      { term: 'hunting', def: 'the governor over-correcting back and forth so the speed oscillates about the mean instead of settling — the fuel swings, the shaft swings, the sleeve chases itself. Isochronous governors hunt hardest (no unique home); the cures are a dashpot, a measured dose of friction, or a stiffer spring.' },
      { term: 'the friction dead-band', def: 'the speed band the sleeve cannot feel because friction F must be beaten first: (N₂² − N₁²)/N² = 2F/((m + M)·g) = 0.101937 exactly, ≈ F/((m + M)·g) = 0.050968 in the mean-speed form, for F = 12 N on m + M = 24 kg. Friction buys calm and pays deafness — the ±F/g shift splits one equilibrium into two.' },
      { term: 'the design tension', def: 'sensitiveness, stability and smoothness pull three ways — sensitivity wants a soft spring, stability wants a stiff one, smoothness wants friction or damping. Every design is a chosen compromise; our register holds 0.1, the slope-race margin 3555.556 > 2388.444, and an accepted dead-band, all on purpose.' },
      { term: 'the chapter close', def: 'the division of labor priced and done: the flywheel absorbed the cycle (ΔE = 2000 J, C_s = 0.02, I = 101.321184 kg·m²), the governor family watches the mean (Watt 894.565, Porter 163.819846, Hartnell\u2019s sleeve ledger), and 7.3 priced the quality of the watch — with the carried planetary law ω_P = −ω_S/(2r) glanced back as the same speed-ledger thinking, and ch.8 balancing taking the rotating masses next.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 7.3', items: [
      { q: 'Our Hartnell steps from N₁ = 300 rpm to N₂ = 330 rpm. Its sensitiveness ratio is:', options: ['30/300 = 0.1 — the band over the mean speed', '330/300 = 1.1 — the speeds divided directly', '30/330 = 0.0909 — the band over the TOP speed', '330 − 300 = 30 rpm — band width alone', '0.025978 — the Porter\u2019s number'], answer: 0, explain: 'The ratio prices the BAND as a fraction of the mean speed: (N₂ − N₁)/N = 30/300 = 0.1 exactly, the pinned register. Option B divides the speeds, not the band; option C divides by the top speed instead of the mean-speed convention the register states (30/300); option D forgets the division entirely — 30 rpm on a 300 rpm shaft and 30 rpm on a 3000 rpm shaft are different machines; option E quotes the Porter companion carried from seat 7.2, a different governor\u2019s band.' },
      { q: 'A spring governor\u2019s controlling force is the pure form F = ar (no intercept). Its equilibrium speed for ALL radii is:', options: ['one constant speed — ω² = a/m, here N = 402.633696 rpm', 'zero — no radius can balance', 'proportional to r — faster at big radii', 'proportional to 1/r — faster at small radii', 'undefined — the governor cannot run at all'], answer: 0, explain: 'Setting the pure supply F = ar against the demand m·ω²·r cancels the radius: ω² = a/m = 3555.556/2 = 1777.778, N = 402.633696 rpm at EVERY radius — the isochronous case, infinite sensitiveness. Option C and D re-attach a radius dependence that the cancellation removed; option B confuses the speed\u2019s constancy with impossibility; option E forgets that isochronous governors exist in textbooks precisely because the mathematics allows them — the defect is not arithmetic, it is that they hunt.' },
      { q: 'The intercept sign in the controlling-force line F = ar + b decides stability. Our spring line F = 3555.556·r − 158.163 is:', options: ['unstable — any negative number means runaway', 'isochronous — every spring is isochronous', 'stable — b = −158.163 is negative, the spring out-slopes the fling (3555.556 > 2388.444)', 'critical — 3555.556 equals 2388.444 so it teeters', 'stable only below r = 0.135517'], answer: 2, explain: 'The NEGATIVE intercept puts the spring line below the demand ray past the crossing, so the spring supplies more than the spin demands and the ball is pushed back — the stable form F = ar − b, with the margin 3555.556 over 2388.444 the bowl\u2019s depth. Option A (unstable) confuses the sign of b with the sign of the slope race; option B (isochronous) forgets that isochronism needs the intercept ZERO, not merely present; option D misquotes the race — equality (not our register) is the critical teeter; option E invents a boundary at r₂, where the diagram actually shows the spring ABOVE the 330 rpm ray — stability grows with radius here, it does not end.' },
      { q: 'An isochronous governor is fitted to a real engine with friction in the sleeve. What happens?', options: ['it settles instantly — isochronism is the most stable case', 'it becomes more stable as friction grows to infinity', 'it stops responding to load entirely', 'it hunts — with no unique equilibrium radius, nothing tells it where to stop', 'its equilibrium speed drops to zero'], answer: 3, explain: 'Isochronism is infinite sensitiveness: every radius charges the same price, so there is no unique home to settle in — the first nudge sets the sleeve sliding and friction noise keeps it sliding: hunting, the two faces of one coin. Option A has the stability story backwards (the deep-bowl STABLE form settles; the flat isochronous case wanders); option B is the honest nuance about friction calming a hunter, but no dose of friction removes the missing unique radius, and infinite friction is option C — a governor asleep on watch, not a cure; option E confuses the speed\u2019s constancy over radii with a drop to zero.' },
      { q: 'The Porter sleeve carries F = 12 N of friction with m + M = 24 kg. The mean-speed dead-band is approximately:', options: ['0.101937 — the exact squared form, mislabeled as the mean form', '0.012 — the friction force divided by 1000', '0.050968 — F/((m + M)·g) = 12/235.44', '1.0 — the band covers everything', '0.025464 — half the mean-speed form'], answer: 2, explain: 'The mean-speed approximation is (N₂ − N₁)/N ≈ F/((m + M)·g) = 12/(24 × 9.81) = 12/235.44 = 0.050968 — the pinned register. Option A quotes the exact squared-speed ledger (N₂² − N₁²)/N² = 2F/((m + M)·g) = 0.101937 under the wrong name — knowing WHICH form a question wants is half the marks; option B divides by an invented 1000; option D confuses the band with total insensitivity; option E halves the already-halved form — the factor 2 belongs between the two FORMS, not inside the mean-speed one.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 7.3', sets: [
      { level: 'L1', questions: [
        { q: 'A governor is said to be sensitive if the speed band needed to move its sleeve is a small fraction of the mean speed. Write the ratio, price our Hartnell\u2019s step from N₁ = 300 rpm to N₂ = 330 rpm, and say which governor is keener: ours at 0.1 or the Porter companion at 0.025978.',
          solution: [
            'Sol. The ratio prices the band over the speed it lives on: sensitiveness = (N₂ − N₁)/N, the band divided by the mean speed.',
            'Now, our Hartnell\u2019s band is N₂ − N₁ = 330 − 300 = 30 rpm, and the register prices it over the design speed N = 300 rpm.',
            'So, the ratio is 30/300 = 0.1 EXACT — one tenth of the shaft\u2019s speed to wake the sleeve.',
            'The Porter companion from seat 7.2 wandered h = 0.2 → 0.19 m: N = 163.819846 → 168.075616 rpm, a band of 4.255770 rpm over 163.819846 — ratio 0.025978.',
            'Hence, the SMALLER ratio is the keener governor: 0.025978 < 0.1, so the Porter notices its one-centimetre nudge more keenly than the Hartnell notices a full ten-percent step.',
            '∴ Hartnell sensitiveness = 0.1 EXACT; the Porter (0.025978) is the keener watcher.',
          ], answer: '(N₂ − N₁)/N = 30/300 = 0.1 EXACT for the Hartnell; 0.025978 < 0.1, so the Porter is the more sensitive governor.' },
        { q: 'The same band can look big or small depending on what you divide by. A governor has a 30 rpm band on a 300 rpm shaft; a second has a 30 rpm band on a 3000 rpm shaft. Price both and explain why the ruler alone never decides sensitiveness.',
          solution: [
            'Sol. Price each band as a fraction: ratio = band/mean speed.',
            'Now, the first governor: 30/300 = 0.1 — a tenth of its speed.',
            'The second governor: 30/3000 = 0.01 — a hundredth of its speed.',
            'So, the SAME 30 rpm band is ten times more keenly felt on the fast shaft, because the fast shaft\u2019s speed is ten times bigger.',
            'Hence the ruler (the rpm band alone) never decides sensitiveness — the RATIO does, which is why fig 7.3.1\u2019s axis widths are not the price tags.',
            '∴ 0.1 against 0.01 — same band, ten-fold difference in sensitiveness; always divide by the speed the band lives on.',
          ], answer: 'The first governor: 0.1; the second: 0.01 — the same 30 rpm band is ten times keener on the fast shaft, so the ratio, never the raw rpm width, prices sensitiveness.' },
        { q: 'State the sleeve-lift definition of sensitiveness and connect it to the register: our Hartnell lifted Δy = 0.023678 m for its +10% step. What is the sleeve\u2019s exchange rate in millimetres per percent of speed?',
          solution: [
            'Sol. The sleeve-lift definition: a governor is sensitive if a SMALL speed change buys a LARGE sleeve movement — big lift per small nudge.',
            'Now, the register\u2019s step is +10% of speed (300 → 330 rpm) and the sleeve answered with Δy = 0.023678 m.',
            'So, the exchange rate is 23.678 mm per 10 percent — divide by ten for the per-percent rate.',
            'That gives 2.3678 mm of sleeve lift per one percent of speed change.',
            'Hence both definitions agree — the ratio watches the speed side, the lift definition watches the sleeve side, and the register holds both: 0.1 of speed buys 23.678 mm of sleeve.',
            '∴ The sleeve\u2019s exchange rate is 2.3678 mm per percent of speed.',
          ], answer: '2.3678 mm of sleeve lift per 1% of speed — the sleeve side of the same sensitiveness the ratio prices at 0.1.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Draw (or describe) the controlling-force diagram of our Hartnell register and read both crossings from it: where does the spring line F = 3555.556·r − 158.163 meet the N₁ = 300 rpm ray (slope 1973.921) and the N₂ = 330 rpm ray (slope 2388.444)?',
          solution: [
            'Sol. The diagram plots each speed\u2019s demand F = m·ω²·r as a ray through the origin, and the spring\u2019s reflected supply F = 3555.556·r − 158.163 as a straight line with intercept −158.163.',
            'Now, at a crossing the supply equals the demand: 3555.556·r − 158.163 = m·ω²·r, so r = 158.163/(3555.556 − m·ω²).',
            'For N₁: r = 158.163/(3555.556 − 1973.921) = 158.163/1581.635 = 0.100000 EXACT — the preloaded design radius.',
            'For N₂: r = 158.163/(3555.556 − 2388.444) = 158.163/1167.112 = 0.135517 — the radius seat 7.2 solved from the sleeve ledger, now arriving from the diagram.',
            'Hence the two doors agree: the diagram reads the same register the algebra solved, r₁ = 0.100000 and r₂ = 0.135517.',
            '∴ Crossings: r₁ = 0.100000 EXACT at 300 rpm, r₂ = 0.135517 m at 330 rpm.',
          ], answer: 'r₁ = 0.100000 EXACT (N₁ ray) and r₂ = 0.135517 m (N₂ ray) — the diagram and the sleeve ledger are one register read two ways.' },
        { q: 'A third speed joins the diagram: N₃ = 360 rpm. Compute the slope of its ray, the radius where it crosses the SAME spring line, and check the ordering r₁ < r₂ < r₃.',
          figures: [{ caption: 'the L2 re-read: the third parabola N₃ = 360 rpm (slope 2842.446068) crosses the same line F = 3555.556·r − 158.163 at r₃ = 0.221794 — the ordering r₁ < r₂ < r₃ drawn', svg: tomWS1() }],
          solution: [
            'Sol. The ray\u2019s slope is m·ω₃² with ω₃ = 2π × 360/60 = 37.699112 rad·s⁻¹.',
            'Now, ω₃² = 1421.223034, so the slope is m·ω₃² = 2 × 1421.223034 = 2842.446068 N·m⁻¹.',
            'So, the crossing radius is r₃ = B/(A − m·ω₃²) = 158.163/(3555.556 − 2842.446068) = 158.163/713.110 = 0.221794 m.',
            'Check it from the other side: the line at r₃ is 3555.556 × 0.221794 − 158.163 = 630.437 N, and the ray is 2842.446068 × 0.221794 = 630.437 N — the same force, the crossing closes.',
            'Hence the ordering holds: r₁ = 0.100000 < r₂ = 0.135517 < r₃ = 0.221794 — raise the speed and the crossing walks OUT along the spring line, one formula, no new physics.',
            '∴ Slope 2842.446068 N·m⁻¹; r₃ = 0.221794 m; ordering r₁ < r₂ < r₃ confirmed.',
          ], answer: 'Slope m·ω₃² = 2842.446068 N·m⁻¹; the 360 rpm ray crosses the line at r₃ = 0.221794 m — r₁ < r₂ < r₃.' },
        { q: 'Three governors carry controlling-force lines F = ar − b, F = ar and F = ar + b. Read each one\u2019s character from the intercept sign, and name the slope race that backs the verdict for our register.',
          solution: [
            'Sol. The intercept sign decides: b negative is stable, b zero is isochronous, b positive is unstable.',
            'Now, F = ar − b (our form, b = −158.163): past any crossing the spring out-slopes the demand ray — restoring gradient beats centrifugal gradient — so a pushed ball comes home. Stable.',
            'F = ar: the radius cancels against every ray, ω² = a/m, one speed for all radii — isochronous, infinitely sensitive, no unique home.',
            'F = ar + b: past the crossing the demand out-slopes the supply — a pushed ball falls further outward. Unstable, the hilltop.',
            'Hence our register\u2019s verdict is the slope race: reflected stiffness 3555.556 N·m⁻¹ against the worst centrifugal gradient 2388.444 N·m⁻¹ — the spring wins by 1167.112, and that margin is the bowl\u2019s depth.',
            '∴ −b stable (ours), 0 isochronous, +b unstable — the sign of one number carries the whole machine\u2019s personality.',
          ], answer: 'F = ar − b stable (our register: 3555.556 > 2388.444), F = ar isochronous (ω² = a/m), F = ar + b unstable — the intercept sign decides.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Explain hunting in one paragraph a five-year-old could follow, then say why an isochronous governor hunts hardest of all.',
          solution: [
            'Sol. Hunting is the governor over-correcting back and forth: the speed rises, the sleeve answers too hard, the speed overshoots the mean, the governor slams back, the speed undershoots — the loop chases its own tail and the shaft speed swings about the mean instead of settling.',
            'Now, an isochronous governor has NO unique equilibrium radius — every position charges the same speed, so no position is home.',
            'So, any nudge sets the sleeve sliding, and nothing in its own geometry says "stop here"; friction noise and fuel surges keep feeding the slide.',
            'Hence infinite sensitiveness and hunting are the two faces of one coin: the flattest bowl (zero intercept) is the easiest bowl to rattle.',
            'A stable governor hunts least: its bowl has depth (our margin 3555.556 > 2388.444), and the same slope that catches the ball catches the overshoot too.',
            '∴ The isochronous governor hunts hardest because it has no unique equilibrium radius to settle in.',
          ], answer: 'Hunting is the loop chasing its own tail; the isochronous governor hunts hardest because with no unique equilibrium radius, nothing tells the sleeve where to stop.' },
        { q: 'Fig 7.3.4\u2019s trace overshoots to about 321 rpm and undershoots to about 283 rpm about the 300 rpm mean. What fraction of the mean are the two swings, and what does it mean that the trace DECAYS?',
          solution: [
            'Sol. Price each swing as a fraction of the mean speed.',
            'Now, the overshoot: (321 − 300)/300 = 21/300 = 0.07 — seven percent above the mean.',
            'The undershoot: (300 − 283)/300 = 17/300 = 0.0567 — about 5.7 percent below the mean.',
            'So, the swings live inside the sketch band drawn about the mean (±15 rpm = ±5% shown, with the first overshoot poking past the band — an honest sketch of a loop that lags).',
            'A DECAYING trace means each swing is smaller than the last: the loop\u2019s bowl is winning, the oscillation dies out, and the sleeve finally settles — hunting that fades is hunting tamed.',
            'Hence a trace that GROWS would be the disaster case: each over-correction bigger than the last, the loop destabilized — which is why the slope race\u2019s margin matters.',
            '∴ Overshoot 0.07, undershoot ≈ 0.0567 of the mean; a decaying trace is a loop winning its own bowl.',
          ], answer: 'The swings are 0.07 above and about 0.0567 below the 300 rpm mean; decay means each swing is smaller — the bowl is winning and the hunt dies out.' },
        { q: 'Name the three classic cures for hunting and explain what each one trades away.',
          solution: [
            'Sol. The cures: a dashpot, a measured dose of friction, or a stiffer spring (and detuned linkages).',
            'Now, the DASHPOT — an oil-filled piston on the sleeve: the oil resists FAST motion and ignores slow motion, so the sleeve still re-seats the mean over minutes but cannot slam in a blink. Trade: the sleeve\u2019s fastest answers are slowed.',
            'The FRICTION DOSE — a pinch of always-on brake: it stops the chatter like sand stops a ringing bell. Trade: the same friction widens the dead-band — the sleeve goes a little deaf. The dose is everything.',
            'The STIFFER SPRING — a deeper bowl: the slope race\u2019s margin grows, the overshoot gets caught sooner. Trade: the stiffer spring coarsens the sleeve\u2019s exchange rate — less lift per nudge, sensitiveness down.',
            'Hence all three cures are the same trade in three costumes: slow the sleeve or deepen the bowl — buy smoothness with sensitiveness.',
            '∴ Dashpot, friction dose, stiffer spring — each buys calm by trading away a slice of keenness.',
          ], answer: 'Dashpot (slams die in oil), friction dose (chatter dies in the brake — dose it), stiffer spring (deeper bowl) — each trades sensitiveness for smoothness.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Re-price the Porter sleeve\u2019s friction dead-band at F = 20 N (same sleeve, m + M = 24 kg): give the exact squared-speed form and the mean-speed approximation, and say how the band moved against the register\u2019s F = 12 N values.',
          figures: [{ caption: 'the L4 re-price: the dead-band at F = 20 N (0.169895 / 0.084947) drawn against the register band at F = 12 N (0.101937 / 0.050968) — the band rides the friction, ×20/12 = 1.667', svg: tomWS2() }],
          solution: [
            'Sol. The ledger: squared form (N₂² − N₁²)/N² = 2F/((m + M)·g); mean-speed form ≈ F/((m + M)·g).',
            'Now, with F = 20 N and (m + M)·g = 24 × 9.81 = 235.44 N: the exact form is 2 × 20/235.44 = 40/235.44 = 0.169895.',
            'The mean-speed form is 20/235.44 = 0.084947.',
            'So, against the register (F = 12 N: 0.101937 and 0.050968), the band grew by the friction ratio 20/12 = 1.667 — the band rides the friction, newton for newton.',
            'The two forms keep their factor 2: 0.169895 = 2 × 0.084947, exactly as 0.101937 = 2 × 0.050968 — the squared form is always double the mean-speed approximation for small bands.',
            'Hence a heavier-friction sleeve is a deaf-er sleeve: load changes inside the wider band never reach the fuel valve.',
            '∴ F = 20 N: 0.169895 (squared form) and 0.084947 (mean-speed form) — the band grew ×20/12 = 1.667 over the register.',
          ], answer: '0.169895 exact and 0.084947 approximate — the dead-band grew by the factor 20/12 = 1.667 against the F = 12 N register, the two forms keeping their factor 2.' },
        { q: 'Carry out the equilibrium-shift construction: show how ±F/g on the sleeve mass splits ONE equilibrium into TWO, and connect the split to the two forms of the dead-band.',
          solution: [
            'Sol. Friction pushes opposite to motion, whichever way the sleeve moves — so put ±F/g of extra acceleration on the sleeve mass and solve the equilibrium twice.',
            'Now, lifting the sleeve: the balls must beat gravity PLUS F — the sleeve behaves as if it weighed m + M + F/g·(m + M)... state it cleanly: the effective sleeve load grows by F, so the required speed rises: N₂, the upper home.',
            'Lowering the sleeve: the balls must only beat gravity MINUS F — the effective load falls by F, so the equilibrium speed falls: N₁, the lower home.',
            'So, ONE geometry now owns TWO homes: N₂ above and N₁ below, split by the friction shift — and between them the sleeve holds still, deaf to any change inside.',
            'Hence the band: the exact ledger squares the speeds, (N₂² − N₁²)/N² = 2F/((m + M)·g) = 0.101937 for F = 12 N; for small bands the speed split is nearly symmetric and the mean-speed form halves it: ≈ 0.050968.',
            'The factor 2 between the forms is the trace of the ±: two shifted equilibria, one band, two bookkeepings.',
            '∴ ±F/g splits one equilibrium into two; the split prices as 0.101937 (squared) ≈ 2 × 0.050968 (mean-speed).',
          ], answer: 'The ±F/g shift gives the sleeve two homes (N₂ up, N₁ down) with a deaf band between; the band prices 0.101937 exact, 0.050968 mean-speed — a factor 2 that is the ± itself.' },
        { q: 'A cold morning doubles the guide friction: F rises from 12 N to 24 N on the same sleeve of m + M = 24 kg. Price the new dead-band in BOTH forms and explain the coincidence a sharp examiner will notice about the numbers.',
          solution: [
            'Sol. Same ledger, new friction: exact form (N₂² − N₁²)/N² = 2F/((m + M)·g); mean-speed form ≈ F/((m + M)·g).',
            'Now, with F = 24 N and (m + M)·g = 235.44 N: the exact form is 2 × 24/235.44 = 48/235.44 = 0.203875.',
            'The mean-speed form is 24/235.44 = 0.101937.',
            'So, the coincidence: the new mean-speed form 0.101937 is EXACTLY the register\u2019s old squared form at F = 12 N — doubling the friction moves F = 12\u2019s exact band onto the mean-speed slot.',
            'That is no mystery, it is the factor 2 again: double F doubles BOTH forms, and the squared form was always double the mean-speed form.',
            'Hence the cold sleeve is deaf across a band wider than the register\u2019s whole working response — the sticky drawer froze shut.',
            '∴ F = 24 N: 0.203875 exact and 0.101937 mean-speed — double friction, doubled deafness, the factor 2 intact.',
          ], answer: '0.203875 exact and 0.101937 mean-speed — doubling F doubles both forms, and the new mean-speed number coincides exactly with the register\u2019s old squared form.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Our register is a designed compromise. List its three prices — sensitiveness, stability margin, dead-band — with their numbers, and say what each one bought.',
          solution: [
            'Sol. The three prices, all pinned in this seat.',
            'Now, SENSITIVENESS 0.1: the +10% step wakes the sleeve — keen enough to govern a real load change, far from the hunting-zero of isochronism.',
            'STABILITY MARGIN: reflected stiffness 3555.556 N·m⁻¹ over the worst centrifugal gradient 2388.444 N·m⁻¹ — the spring out-slopes the fling by 1167.112, the bowl\u2019s depth; the intercept −158.163 signs the stable form.',
            'THE DEAD-BAND ACCEPTED: the sleeve\u2019s own friction deafens a slice of load changes (the construction of L4) — accepted honestly as the price of a linkage that does not chatter.',
            'So, each demand paid another: the margin (stability) coarsens the senses; the accepted friction (smoothness) widens the deafness; the 0.1 ratio (sensitiveness) stays alive because neither was pushed to the corner.',
            'Hence fig 7.3.6\u2019s plotted point: not the best of everything — a stated price for each demand, paid on purpose.',
            '∴ Sensitiveness 0.1, margin 3555.556 > 2388.444, an accepted dead-band — the compromise, chosen and honest.',
          ], answer: 'Sensitiveness 0.1 (alive, not hunting), stability margin 3555.556 > 2388.444 (the bowl), an accepted friction dead-band (the calm) — each demand priced and paid on purpose.' },
        { q: 'Design experiment: the spring is swapped for a stiffer one, s = 24000 N·m⁻¹, still preloaded to carry S₁ = 592.176264 N at r₁ = 0.10 m and N₁ = 300 rpm. Compute the new reflected stiffness A, the new intercept B, the new r₂ at N₂ = 330 rpm, and say what the stiffness did to each corner of the design triangle.',
          solution: [
            'Sol. The reflected stiffness is A = s·b²/(2a²) = 24000 × 0.01/(2 × 0.0225) = 240/0.045 = 5333.333 N·m⁻¹.',
            'Now, the preload must still carry S₁ = 592.176264 N: the new compression is y₀ = S₁/s = 592.176264/24000 = 0.024674 m.',
            'The spring line per ball: F(r) = (b/(2a))·s·(y₀ + (b/a)(r − r₁)) = 8000 × (0.024674 + 0.666667(r − 0.1)) = 5333.333·r − 335.941.',
            'So, the new intercept is B = 335.941 N (deeper negative), and the new crossing at N₂: r₂ = B/(A − 2388.444) = 335.941/(5333.333 − 2388.444) = 335.941/2944.889 = 0.114084 m.',
            'The sleeve lift: Δy = (b/a)(r₂ − r₁) = 0.666667 × 0.014084 = 0.009389 m — under half the register\u2019s 0.023678 m.',
            'Hence the triangle: STABILITY up (the margin now 5333.333 > 2388.444, a far deeper bowl); SENSITIVENESS down (the sleeve answers 9.389 mm where it answered 23.678 mm — the same speed step, a much smaller voice); SMOOTHNESS unchanged-but-easier (the deeper bowl catches overshoots sooner, so the same dashpot has less to do).',
            '∴ A = 5333.333 N·m⁻¹, B = 335.941 N, r₂ = 0.114084 m — stiffness deepened the bowl and muted the sleeve: the design tension, lived.',
          ], answer: 'A = 5333.333 N·m⁻¹, B = 335.941 N, r₂ = 0.114084 m, Δy = 0.009389 m — the stiffer spring bought stability with sensitiveness: the same trade the triangle drew.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the chapter as an examiner: state the engine\u2019s two-office division of labor with each office\u2019s priced witness, the one diagram that read the governor\u2019s character four ways, and the shelf\u2019s next stop.',
          solution: [
            'Sol. The two offices, one shaft: the FLYWHEEL answers the CYCLE, the GOVERNOR answers the SEASON.',
            'Now, the flywheel\u2019s witnesses (seat 7.1): the torque diary\u2019s energy walk [0, 2000, 1200, 0], ΔE = 2000 J, C_E = 0.5, C_s = 0.02, I = 101.321184 kg·m², the rim 500.351439 kg — iron that banks the pulse every revolution.',
            'The governor\u2019s witnesses (seat 7.2): Watt h·N² = 894.565, Porter N = 163.819846 rpm, the Hartnell sleeve ledger S₁ = 592.176264 → S₂ = 971.024692 N, effort 189.424214 N, power 4.485192 J — the family that watches the mean.',
            'The character read (seat 7.3): ONE diagram, the controlling-force plane, read four ways — sensitiveness 0.1, stability by the intercept −158.163 and the slope race 3555.556 > 2388.444, isochronism the F = ar horizon at 402.633696 rpm, hunting its seed, and the friction dead-band 0.101937/0.050968 the price of quiet.',
            'Hence the chapter\u2019s one sentence: the flywheel absorbs the cycle, the governor watches the mean, and the controlling-force diagram prices how well the watch is kept.',
            'The shelf\u2019s next stop: chapter 8, BALANCING — arranging the rotating masses so the spin\u2019s own forces cancel before any governor or flywheel must answer for them.',
            '∴ Two offices, one diagram, four reads — and balancing next, masses before speeds.',
          ], answer: 'The flywheel banks the cycle (ΔE = 2000 J, I = 101.321184 kg·m²), the governor watches the mean (the sleeve ledger), and the controlling-force diagram priced the watch (0.1, −158.163, 3555.556 > 2388.444, 402.633696, 0.101937); next: ch.8 balancing.' },
      ] },
    ] },
  ],
}

export default lessonTom703
