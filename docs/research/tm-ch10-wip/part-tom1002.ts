import type { Block, Lesson } from '../../../types'

// seat 10.2 (tom1002), ENG RUN 53 — theory-of-machines ch.10 'Vibrations',
// lesson 'Damping: the Three Regimes'. Born ELI5 (amendment 17, 2026-12-28): the
// voice of docs/project/ELI5_PEDAGOGY.md carries the whole seat. Orchestrator
// direct-write on the banked spec (spec-tom1002.md) after the wave died empty
// across the fast tier and the solo relaunch died empty too (the degraded-gateway
// law, seventh cycle; the RUN 47-52 direct-write precedent). Every number rides
// scripts/pin_check_tm10.py (172 checks, 0 FAILURES — register R10b the damped
// register), at engine truth exactly, g = 9.81 m·s⁻².
// REGISTER R10b (m = 2 kg, k = 800 N·m⁻¹ → ωₙ = 20 EXACT rad·s⁻¹):
//   c_c = 2m·ωₙ = 80 EXACT N·s·m⁻¹. ζ = c/c_c.
//   ζ = 0.25 → c = 20 EXACT; ω_d = 20√0.9375 = 19.364917 rad·s⁻¹; T_d = 0.324462 s;
//   log decrement δ = 1.622311; per-cycle amplitude ratio 0.197442; per-cycle ENERGY
//   ratio 0.038983; envelope at t = 1 s: exp(−5) = 0.006738; Q = 2 EXACT; first zero
//   crossing T_d/4 = 0.081116 s. ζ = 0.05 → c = 4 EXACT, ω_d = 19.974984 (within
//   0.13% of ωₙ). ζ = 0.5 → ω_d = 10√3 = 17.320508. ζ = 0.9 → ω_d = 8.717798,
//   T_d = 0.720731 s.
//   ζ = 1 (critical, c = 80 EXACT): release x₀ = 0.05 at rest → x(t) = x₀(1+ωₙt)exp(−ωₙt);
//   at t = 1 s: 0.05·21·e⁻²⁰ = 4.27×10⁻⁸ m. No overshoot, fastest clean return.
//   ζ = 2 (overdamped, c = 160 EXACT): roots −74.641016 and −5.358984 s⁻¹; slow time
//   constant 0.186603 s; release → x(0.5 s) = 0.003695 m (7.4% left). Family: m = 8,
//   k = 800 → c_c = 160 EXACT.
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing
// are OURS; no book figure or example appears here.

// ------------------------------------------------------------------
// helper family tomE — palette c513, font f513 (seat 10.2 only)
// ------------------------------------------------------------------
const c513 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#2f5f5c', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff', cream: '#f8fafc' }
const f513 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomESvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomETxt = (x: number, y: number, s: string, size = 13, color = c513.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f513}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomELine = (x1: number, y1: number, x2: number, y2: number, color = c513.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomECirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c513.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomEDot = (x: number, y: number, color = c513.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomEArrow = (x1: number, y1: number, x2: number, y2: number, color = c513.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomELine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomEHalo = (x: number, y: number, s: string, size = 13, color = c513.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f513}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomEPoly = (pts: [number, number][], color = c513.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomERect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c513.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomEPill = (cx: number, cy: number, s: string, size = 11.5, color = c513.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c513.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f513}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}
const tomEBadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#eef4f2" stroke="${c513.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f513}" font-size="11" fill="${c513.ink}" text-anchor="middle" font-weight="700">${s}</text>`

// ------------------------------------------------------------------
// body figure F1 — the SDOF with its dashpot
// ------------------------------------------------------------------
const tomEF1 = (): string => {
  const g: string[] = []
  g.push(tomETxt(400, 20, 'THE REGISTER OSCILLATOR GROWS A DASHPOT — THREE FORCES, ONE MASS', 11.5, c513.ink))
  g.push(tomELine(80, 120, 80, 340, c513.ink, 3))
  for (let i = 0; i < 6; i++) g.push(tomELine(80, 130 + i * 36, 62, 148 + i * 36, c513.mid, 1.6))
  g.push(tomEHalo(70, 108, 'wall', 10.5, c513.ink))
  g.push(tomEZig2(80, 190, 290, 190, 7, c513.teal, 2.4))
  g.push(tomEHalo(180, 168, 'spring: pull k·x = 800·x', 10.5, c513.tealInk))
  // the dashpot
  g.push(tomERect(80, 236, 60, 34, 'none', c513.orange, 2.2, 3))
  g.push(tomERect(96, 226, 12, 54, c513.panel, c513.orange, 2, 2))
  g.push(tomELine(108, 253, 290, 253, c513.orange, 2.4))
  g.push(tomEHalo(180, 288, 'dashpot: drag c·ẋ', 10.5, c513.orange))
  g.push(tomEHalo(180, 304, 'fights the SPEED, not the stretch', 10, c513.mid))
  // the mass with three arrows
  g.push(tomERect(290, 196, 96, 68, c513.panel, c513.ink, 2.2, 6))
  g.push(tomEHalo(338, 226, 'm = 2 kg', 11.5, c513.ink))
  g.push(tomEHalo(338, 246, 'x and ẋ both matter now', 10, c513.mid))
  g.push(tomEArrow(430, 214, 505, 214, c513.teal, 2.4))
  g.push(tomEHalo(468, 200, 'spring pull (size ∝ x)', 10, c513.tealInk))
  g.push(tomEArrow(430, 246, 505, 246, c513.orange, 2.4))
  g.push(tomEHalo(468, 262, 'dashpot drag (size ∝ ẋ)', 10, c513.orange))
  g.push(tomEArrow(338, 166, 338, 120, c513.red, 2.4))
  g.push(tomEHalo(338, 108, 'inertia m·ẍ', 10.5, c513.red))
  g.push(tomEPill(400, 344, 'm·ẍ + c·ẋ + k·x = 0 — the drag eats the ledger, the spring still owns the pace', 11))
  g.push(tomETxt(400, 424, 'c_c = 2m·ωₙ = 2·2·20 = 80 EXACT N·s·m⁻¹: the drag that divides swinging from gliding', 10, c513.ink))
  return tomESvg(800, 456, 'The register oscillator with a dashpot added: the spring of 800 newtons per metre pulls by the stretch, the dashpot drags by the speed, and the 2-kilogram mass carries both forces; the critical damping that divides the regimes is exactly 80 newton-seconds per metre.', g)
}
// small zigzag helper
function tomEZig2(x1: number, y1: number, x2: number, y2: number, n: number, color: string, w: number): string {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy)
  const ux = dx / L, uy = dy / L, px = -uy, py = ux
  const amp = 8
  let d = `M ${x1} ${y1} L ${x1 + dx * 0.08} ${y1 + dy * 0.08} `
  for (let i = 0; i < n; i++) {
    const t1 = 0.08 + (i + 0.5) / n * 0.84, t0 = 0.08 + i / n * 0.84
    const sgn = i % 2 === 0 ? 1 : -1
    d += `L ${x1 + dx * t0 + px * amp * sgn} ${y1 + dy * t0 + py * amp * sgn} L ${x1 + dx * t1 + px * amp * sgn * 0.55} ${y1 + dy * t1 + py * amp * sgn * 0.55} `
  }
  d += `L ${x2} ${y2}`
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"/>`
}

// ------------------------------------------------------------------
// body figure F2 — the decaying swing under its envelope
// ------------------------------------------------------------------
const tomEF2 = (): string => {
  const g: string[] = []
  g.push(tomETxt(400, 20, 'THE UNDERDAMPED SWING (ζ = 0.25) UNDER ITS SHRINKING ENVELOPE', 11.5, c513.ink))
  const x0 = 80, x1 = 740, yMid = 230
  const wn = 20, z = 0.25, A = 0.05, scale = 1500
  g.push(tomELine(x0, yMid, x1, yMid, c513.sep, 1.6, '5 4'))
  // envelope curves
  const env: [number, number][] = [], env2: [number, number][] = []
  const pts: [number, number][] = []
  for (let i = 0; i <= 300; i++) {
    const t = (i / 300) * 1.6
    const x = x0 + (i / 300) * (x1 - x0)
    const e = A * Math.exp(-z * wn * t) * scale
    env.push([x, yMid - e]); env2.push([x, yMid + e])
    pts.push([x, yMid - scale * A * Math.exp(-z * wn * t) * Math.cos(19.364916731037084 * t)])
  }
  g.push(tomEPoly(env, c513.amber, 1.8, 'none', '5 4'))
  g.push(tomEPoly(env2, c513.amber, 1.8, 'none', '5 4'))
  g.push(tomEPoly(pts, c513.teal, 2.6))
  g.push(tomEHalo(430, 84, 'the envelope A·exp(−ζωₙt) — the swing\'s shrinking ceiling', 10.5, c513.amber))
  g.push(tomEHalo(600, 388, 'time constant 1/(ζωₙ) = 1/5 = 0.2 s per e-fold', 10.5, c513.amber))
  // successive peaks marked
  const pk = (tt: number) => yMid - scale * A * Math.exp(-z * wn * tt) * Math.cos(0)
  g.push(tomEDot(x0 + (0) / 1.6 * (x1 - x0), pk(0), c513.red, 5))
  g.push(tomEDot(x0 + (0.324462) / 1.6 * (x1 - x0), pk(0.324462), c513.red, 5))
  g.push(tomEHalo(200, 96, 'peak 1', 10, c513.red))
  g.push(tomEHalo(288, 116, 'peak 2 = 0.197442 × peak 1', 10, c513.red))
  g.push(tomEHalo(370, 136, 'one lap later: T_d = 0.324462 s', 10, c513.mid))
  g.push(tomEPill(400, 424, 'same family pace as seat 10.1 (ω_d = 19.364917 ≈ ωₙ), but every lap keeps only 20% of the height', 11))
  return tomESvg(800, 456, 'The underdamped swing at damping ratio 0.25: the oscillation keeps nearly the undamped pace of 19.364917 radians per second but slides under an exponential envelope that drops to 19.7442 percent of each peak after one damped period of 0.324462 seconds.', g)
}

// ------------------------------------------------------------------
// body figure F3 — the ζ-sweep of ω_d
// ------------------------------------------------------------------
const tomEF3 = (): string => {
  const g: string[] = []
  g.push(tomETxt(400, 20, 'THE RETUNING SWEEP — WHAT DAMPING DOES TO THE PACE', 11.5, c513.ink))
  const bars: [string, number, string][] = [
    ['ζ = 0 (free)', 20, '20 EXACT'],
    ['ζ = 0.05', 19.974984, '19.974984'],
    ['ζ = 0.25', 19.364917, '19.364917'],
    ['ζ = 0.5', 17.320508, '17.320508'],
    ['ζ = 0.9', 8.717798, '8.717798'],
  ]
  const base = 320, scale = 12, bw = 76, gap = 52, bx = 110
  g.push(tomELine(80, base, 720, base, c513.ink, 2))
  bars.forEach((b, i) => {
    const x = bx + i * (bw + gap)
    const h = b[1] / scale
    g.push(tomERect(x, base - h, bw, h, i === 4 ? c513.orange : c513.teal, c513.tealInk, 1.4, 4))
    g.push(tomEHalo(x + bw / 2, base - h - 10, b[2], 10.5, c513.tealInk, 'middle', '700'))
    g.push(tomEHalo(x + bw / 2, base + 22, b[0], 10, c513.ink))
  })
  g.push(tomEHalo(400, 44, 'ω_d in rad·s⁻¹ — light damping retunes almost nothing', 10.5, c513.mid))
  g.push(tomEPill(400, 376, 'at ζ = 0.05 the pace moves 0.13% — damping EATS the height long before it moves the clock', 11))
  g.push(tomETxt(400, 424, 'ω_d = ωₙ·√(1−ζ²): the pace only dies as ζ climbs toward 1 — the regime boundary itself', 10, c513.ink))
  return tomESvg(800, 456, 'The retuning sweep: the damped pace stays 19.974984 at damping ratio 0.05, 19.364917 at 0.25, 17.320508 at 0.5, and collapses to 8.717798 at 0.9 — light damping barely retunes the swing while it eats the height.', g)
}

// ------------------------------------------------------------------
// body figure F4 — the three-regime race
// ------------------------------------------------------------------
const tomEF4 = (): string => {
  const g: string[] = []
  g.push(tomETxt(400, 20, 'THE THREE-REGIME RACE — RELEASED FROM 0.05 m AT REST, WHO GETS HOME?', 11.5, c513.ink))
  const x0 = 80, x1 = 740, yMid = 230, scale = 1500, A = 0.05
  g.push(tomELine(x0, yMid, x1, yMid, c513.sep, 1.6, '5 4'))
  // underdamped zeta 0.25
  const ptsU: [number, number][] = []
  for (let i = 0; i <= 300; i++) {
    const t = (i / 300) * 1.6
    ptsU.push([x0 + (i / 300) * (x1 - x0), yMid - scale * A * Math.exp(-5 * t) * Math.cos(19.364916731037084 * t)])
  }
  g.push(tomEPoly(ptsU, c513.teal, 2.4))
  // critical
  const ptsC: [number, number][] = []
  for (let i = 0; i <= 300; i++) {
    const t = (i / 300) * 1.6
    ptsC.push([x0 + (i / 300) * (x1 - x0), yMid - scale * A * (1 + 20 * t) * Math.exp(-20 * t)])
  }
  g.push(tomEPoly(ptsC, c513.green, 2.6))
  // overdamped zeta 2
  const s1 = -74.64101615137, s2 = -5.35898384862
  const ptsO: [number, number][] = []
  for (let i = 0; i <= 300; i++) {
    const t = (i / 300) * 1.6
    const x = A * (s1 * Math.exp(s2 * t) - s2 * Math.exp(s1 * t)) / (s1 - s2)
    ptsO.push([x0 + (i / 300) * (x1 - x0), yMid - scale * x])
  }
  g.push(tomEPoly(ptsO, c513.orange, 2.4))
  g.push(tomEHalo(150, 120, 'underdamped ζ = 0.25: crosses zero at 0.081116 s, keeps swinging', 10.5, c513.teal, 'start'))
  g.push(tomEHalo(452, 170, 'critical ζ = 1: the fastest clean return, no overshoot', 10.5, c513.green, 'start'))
  g.push(tomEHalo(452, 300, 'overdamped ζ = 2: sluggish — 0.003695 m still left at 0.5 s (7.4%)', 10.5, c513.orange, 'start'))
  g.push(tomEDot(x0 + (0.081116) / 1.6 * (x1 - x0), yMid, c513.teal, 5))
  g.push(tomEDot(x0 + (0.5) / 1.6 * (x1 - x0), yMid - scale * 0.003695, c513.orange, 5))
  g.push(tomEPill(400, 424, 'more drag is not more hurry: ζ = 2 limps home AFTER ζ = 1 — critical damping is the sweet spot', 11))
  return tomESvg(800, 456, 'The three-regime race from a 0.05-metre release: the underdamped curve crosses rest at 0.081116 seconds and keeps swinging under its envelope, the critically damped curve glides home fastest with no overshoot, and the overdamped curve crawls with 0.003695 metres still left at half a second.', g)
}

// ------------------------------------------------------------------
// body figure F5 — the regime map
// ------------------------------------------------------------------
const tomEF5 = (): string => {
  const g: string[] = []
  g.push(tomETxt(400, 20, 'THE REGIME MAP — ONE DIAL (ζ), THREE WORLDS', 11.5, c513.ink))
  const x0 = 110, x1 = 690, yMid = 200
  g.push(tomELine(x0, yMid, x1, yMid, c513.ink, 2.5))
  g.push(tomEArrow(x1, yMid, x1 + 26, yMid, c513.ink, 2.5))
  g.push(tomEHalo(400, yMid - 60, 'ζ = c / c_c — drag measured against the critical value 80 EXACT N·s·m⁻¹', 10.5, c513.mid))
  // the three bands
  g.push(tomERect(x0, yMid - 26, (x1 - x0) * 0.45, 52, '#eef4f2', c513.teal, 1.6, 6))
  g.push(tomERect(x0 + (x1 - x0) * 0.47, yMid - 26, 56, 52, '#fef3c7', c513.amber, 1.8, 6))
  g.push(tomERect(x0 + (x1 - x0) * 0.55, yMid - 26, (x1 - x0) * 0.45, 52, '#fde8e8', c513.red, 1.6, 6))
  g.push(tomEHalo(x0 + (x1 - x0) * 0.22, yMid - 2, 'UNDERDAMPED ζ < 1', 11, c513.tealInk, 'middle', '700'))
  g.push(tomEHalo(x0 + (x1 - x0) * 0.22, yMid + 16, 'c = 20 EXACT at ζ = 0.25', 10, c513.ink))
  g.push(tomEHalo(x0 + (x1 - x0) * 0.5, yMid - 2, 'ζ = 1', 11, c513.amber, 'middle', '700'))
  g.push(tomEHalo(x0 + (x1 - x0) * 0.5, yMid + 16, 'c = 80 EXACT', 10, c513.ink))
  g.push(tomEHalo(x0 + (x1 - x0) * 0.78, yMid - 2, 'OVERDAMPED ζ > 1', 11, c513.red, 'middle', '700'))
  g.push(tomEHalo(x0 + (x1 - x0) * 0.78, yMid + 16, 'c = 160 EXACT at ζ = 2', 10, c513.ink))
  // tick marks
  g.push(tomELine(x0 + (x1 - x0) * 0.5, yMid - 30, x0 + (x1 - x0) * 0.5, yMid + 30, c513.amber, 2.4))
  g.push(tomEHalo(660, yMid - 34, 'c_c = 2m·ωₙ = 80 EXACT', 10.5, c513.amber, 'end'))
  // the register dots
  g.push(tomEDot(x0 + (x1 - x0) * 0.125, yMid, c513.teal, 6))
  g.push(tomEHalo(x0 + (x1 - x0) * 0.125, yMid + 44, 'ζ = 0.05', 10, c513.teal))
  g.push(tomEDot(x0 + (x1 - x0) * 0.375, yMid, c513.teal, 6))
  g.push(tomEHalo(x0 + (x1 - x0) * 0.375, yMid + 44, 'ζ = 0.25', 10, c513.teal))
  g.push(tomEDot(x0 + (x1 - x0) * 0.875, yMid, c513.red, 6))
  g.push(tomEHalo(x0 + (x1 - x0) * 0.875, yMid + 44, 'ζ = 2', 10, c513.red))
  g.push(tomEPill(400, 300, 'heavier heads need fatter dashpots: m = 8 on k = 800 lifts c_c to 160 EXACT', 11))
  g.push(tomETxt(400, 424, 'below 1 the system swings under a shrinking ceiling; at 1 it glides; above 1 it crawls', 10, c513.ink))
  return tomESvg(800, 456, 'The regime map: one dial, the damping ratio zeta measured against the critical value of exactly 80 newton-seconds per metre, splits the underdamped world of decaying swings, the critical point of the fastest clean return, and the overdamped world of sluggish crawls; the register dots sit at 0.05, 0.25 and 2.', g)
}

// ------------------------------------------------------------------
// body figure F6 — the Q and decrement rulers
// ------------------------------------------------------------------
const tomEF6 = (): string => {
  const g: string[] = []
  g.push(tomETxt(400, 20, 'TWO RULERS FOR ONE DECAY — Q AND THE LOGARITHMIC DECREMENT', 11.5, c513.ink))
  g.push(tomERect(40, 44, 340, 220, c513.cream, c513.sep, 1.5, 8))
  g.push(tomEHalo(210, 72, 'the Q ruler', 11, c513.teal))
  const qrows: [string, string][] = [
    ['Q = 1/(2ζ)', 'the energy wallet'],
    ['ζ = 0.25 → Q', '2 EXACT'],
    ['Q = 2π × stored/lost', 'per cycle'],
    ['small ζ → big Q', 'a long ring'],
  ]
  qrows.forEach((r, i) => {
    const y = 106 + i * 34
    g.push(tomETxt(66, y, r[0], 10.5, c513.ink, 'start'))
    g.push(tomETxt(354, y, r[1], 10.5, c513.tealInk, 'end', '700'))
  })
  g.push(tomERect(420, 44, 340, 220, c513.cream, c513.sep, 1.5, 8))
  g.push(tomEHalo(590, 72, 'the decrement ruler', 11, c513.amber))
  const drows: [string, string][] = [
    ['δ = ζ·ωₙ·T_d', 'the per-lap drop'],
    ['ζ = 0.25 → δ', '1.622311'],
    ['peak ratio exp(−δ)', '0.197442'],
    ['energy ratio', '0.038983'],
  ]
  drows.forEach((r, i) => {
    const y = 106 + i * 34
    g.push(tomETxt(446, y, r[0], 10.5, c513.ink, 'start'))
    g.push(tomETxt(734, y, r[1], 10.5, c513.amber, 'end', '700'))
  })
  g.push(tomEPill(400, 300, 'read ζ off ANY decay picture: two peaks give δ, the ring length gives Q — the decay is the instrument', 11))
  g.push(tomETxt(400, 344, 'the one-second witness: the ζ = 0.25 envelope has shed to exp(−5) = 0.006738 of its start', 10, c513.ink))
  g.push(tomETxt(400, 424, 'both rulers agree on ζ — use whichever your data hands you', 10, c513.mid))
  return tomESvg(800, 456, 'The two decay rulers: the quality factor reads the pace of energy loss as exactly 2 at damping ratio 0.25, and the logarithmic decrement reads the per-lap peak drop as 1.622311, leaving 19.7442 percent of each peak and 3.8983 percent of the energy one lap later.', g)
}

// ------------------------------------------------------------------
// solution figure S1 — the three-regime ledger panel
// ------------------------------------------------------------------
const tomES1 = (): string => {
  const g: string[] = []
  g.push(tomETxt(400, 20, 'S1 — ONE OSCILLATOR, THREE DASHPOTS: THE COMPLETE LEDGER', 11.5, c513.ink))
  g.push(tomERect(40, 44, 720, 210, c513.cream, c513.sep, 1.5, 8))
  const rows: [string, string, string][] = [
    ['regime', 'the arithmetic', 'the witness'],
    ['ζ = 0.25 (c = 20 EXACT)', 'ω_d = 20√0.9375 = 19.364917', 'crosses 0 at 0.081116 s'],
    ['ζ = 1 (c = 80 EXACT)', 'x(t) = 0.05(1+20t)exp(−20t)', '4.27×10⁻⁸ m at t = 1 s'],
    ['ζ = 2 (c = 160 EXACT)', 'roots −74.641016 / −5.358984', '0.003695 m left at 0.5 s'],
  ]
  rows.forEach((r, i) => {
    const y = 80 + i * 40
    if (i === 0) {
      g.push(tomETxt(66, y, r[0], 10.5, c513.mid, 'start'))
      g.push(tomETxt(300, y, r[1], 10.5, c513.mid, 'start'))
      g.push(tomETxt(560, y, r[2], 10.5, c513.mid, 'start'))
    } else {
      g.push(tomEBadge(54, y - 4, String(i)))
      g.push(tomETxt(66, y, r[0], 10.5, c513.ink, 'start'))
      g.push(tomETxt(300, y, r[1], 10.5, c513.ink, 'start'))
      g.push(tomETxt(560, y, r[2], 10.5, c513.tealInk, 'start', '700'))
    }
  })
  g.push(tomEPill(400, 296, 'same spring, same mass, same ωₙ = 20 EXACT — only the dashpot edits the ending', 11))
  g.push(tomETxt(400, 340, 'per-cycle shares at ζ = 0.25: 0.197442 of the height, 0.038983 of the energy, one lap', 10, c513.ink))
  return tomESvg(800, 376, 'The three-dashpot ledger: at damping ratio 0.25 the damped pace is 19.364917 and the swing crosses rest at 0.081116 seconds; at critical damping the glide leaves 4.27 times ten to the minus eight metres after one second; at ratio 2 the slow root 5.358984 leaves 0.003695 metres after half a second.', g)
}

// ------------------------------------------------------------------
// solution figure S2 — the decrement ruler panel
// ------------------------------------------------------------------
const tomES2 = (): string => {
  const g: string[] = []
  g.push(tomETxt(400, 20, 'S2 — READING ζ OFF A DECAY: TWO PEAKS ARE ENOUGH', 11.5, c513.ink))
  // a small decay sketch
  const x0 = 60, x1 = 380, yMid = 190, scale = 900, A = 0.05, z = 0.25
  const pts: [number, number][] = []
  for (let i = 0; i <= 160; i++) {
    const t = (i / 160) * 1.2
    pts.push([x0 + (i / 160) * (x1 - x0), yMid - scale * A * Math.exp(-5 * t) * Math.cos(19.364916731037084 * t)])
  }
  g.push(tomELine(x0, yMid, x1, yMid, c513.sep, 1.4, '4 4'))
  g.push(tomEPoly(pts, c513.teal, 2.2))
  const p1x = x0, p2x = x0 + (0.324462) / 1.2 * (x1 - x0)
  g.push(tomEDot(p1x, yMid - scale * A, c513.red, 5))
  g.push(tomEDot(p2x, yMid - scale * A * 0.197442, c513.red, 5))
  g.push(tomEHalo(150, 84, 'peak 1', 10, c513.red))
  g.push(tomEHalo(285, 128, 'peak 2', 10, c513.red))
  g.push(tomELine(p1x, yMid - scale * A + 8, p1x, yMid - scale * A * 0.197442, c513.amber, 1.6, '3 3'))
  g.push(tomEHalo(96, 148, 'δ = ln(1/0.197442) = 1.622311', 10, c513.amber, 'start'))
  // the reading panel
  g.push(tomERect(410, 44, 350, 220, c513.cream, c513.sep, 1.5, 8))
  const rows: [string, string][] = [
    ['δ = ln(x₁/x₂)', 'the two-peak ruler'],
    ['δ = ζ·ωₙ·T_d', 'the theory twin'],
    ['ζ = δ/√(4π²+δ²)', 'the inversion'],
    ['1.622311 → ζ', '0.25 EXACT-family'],
  ]
  rows.forEach((r, i) => {
    const y = 80 + i * 34
    g.push(tomETxt(430, y, r[0], 10.5, c513.ink, 'start'))
    g.push(tomETxt(734, y, r[1], 10.5, c513.tealInk, 'end', '700'))
  })
  g.push(tomEPill(400, 300, 'measure two peaks, take one log, land on ζ — the decay curve is a ζ-meter', 11))
  g.push(tomETxt(400, 344, 'the same read gives Q = 1/(2ζ) = 2 EXACT — both rulers, one truth', 10, c513.ink))
  return tomESvg(800, 376, 'Reading the damping ratio from a decay: two successive peaks 0.324462 seconds apart stand in the ratio 0.197442, the natural log of the reciprocal is the decrement 1.622311, and the inversion returns zeta 0.25 with the quality factor exactly 2.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonTom1002: Lesson = {
  id: 'tom-damping-three-regimes',
  number: '10.2',
  title: 'Damping: the Three Regimes',
  concepts: [
    'the dashpot',
    'the damping coefficient c',
    'the damping ratio ζ',
    'critical damping c_c',
    'the underdamped regime',
    'the critically damped regime',
    'the overdamped regime',
    'the logarithmic decrement',
  ],
  objectives: [
    'Write the damped equation of motion and land the critical damping c_c = 2m·ωₙ so you can measure any drag against its own critical value.',
    'Read the underdamped decay (ω_d, the envelope, the log decrement) so you can price a real swing from two peaks.',
    'Explain why ζ = 1 glides home fastest while ζ = 2 crawls so you can pick the right regime for doors, needles and mounts.',
    'Convert between the three decay rulers (ζ, δ, Q) so you can answer whichever form the examiner or the data hands you.',
  ],
  prerequisites: ['tom-natural-frequency-three-engines'],
  sources: ['eng-tm-ch10-feynman-oscillator', 'eng-tm-ch10-univphys-periodic', 'eng-tm-ch10-feynman-transients', 'gate-2026-me-syllabus'],
  blocks: [
    { kind: 'para', text: 'A door with a hydraulic closer is a small miracle you walk through every day. Push it hard and it does NOT slam. Let it swing from wide open and it does NOT hang. It glides home once — smoothly, quietly, done. A raw hinge would swing back and forth a dozen times. The closer hides a dashpot: a piston crawling in oil, turning motion into heat. This seat adds that dashpot to seat 10.1\'s oscillator and discovers something surprising: the drag does not just slow the swing down. It changes the swing\'s whole CHARACTER, and the change happens at one exact value of the drag — the critical damping. On one side of that value, systems swing and fade. On the other side, systems crawl. At the value itself, systems glide. Three regimes, one dial. Our register stays the seat 10.1 family: m = 2 kg, k = 800 N·m⁻¹, ωₙ = 20 EXACT rad·s⁻¹ — and its critical damping lands on c_c = 80 EXACT N·s·m⁻¹. Keep that number close. The whole seat is measured against it.' },
    { kind: 'figure', caption: 'fig 10.2.1 — the damped register: the spring pull k·x grows with the stretch, the dashpot drag c·ẋ grows with the speed, and the mass carries both; c_c = 2m·ωₙ = 80 EXACT N·s·m⁻¹ is the drag that divides the regimes.', svg: tomEF1() },
    { kind: 'heading', text: 'The drag force and the damping ratio' },
    { kind: 'para', text: 'Name the new force honestly. A dashpot does not care how far the mass is from home — it cares how FAST the mass is moving. Drag the piston through oil twice as fast and the oil pushes back twice as hard: the drag is c·ẋ, a coefficient times the velocity, always opposing the motion. The register\'s dashpot at c = 20 N·s·m⁻¹ pushes back 20 newtons for every metre per second of speed. Now the equation of motion grows a middle term: m·ẍ + c·ẋ + k·x = 0. Three forces, one mass. Seat 10.1 solved the two-force version with a cosine; the drag breaks that trick — exponentials exp(λt) are the natural shape now. Try x = exp(λt) and the equation hands back a quadratic: m·λ² + c·λ + k = 0. Two roots, λ = (−c ± √(c² − 4mk))/2m. Everything — every regime, every ending — hangs on what sits under that square root. It is the drag versus the spring-mass product, and the tie is the boundary.' },
    { kind: 'callout', tone: 'definition', title: 'The damping ratio, formally and in five-year-old words', text: 'The damping ratio is said to be ζ = c/c_c, where the critical damping coefficient is c_c = 2m·ωₙ = 2√(km) — the damping at which the roots collapse from complex to real, the double root λ = −ωₙ. For the register, c_c = 2 × 2 × 20 = 80 EXACT N·s·m⁻¹, so a 20 N·s·m⁻¹ dashpot sits at ζ = 20/80 = 0.25. In five-year-old words: ζ is the drag measured in "criticals". Below one critical, the toy swings. Above one critical, the toy crawls. Exactly one critical, the toy glides.' },
    { kind: 'para', text: 'Why does the square root divide the world? Under the root sits c² − 4mk. If the drag is small (c² < 4mk), the root is imaginary, and imaginary parts of exponents are COSINES in disguise — the swing survives, wrapped in a shrinking blanket. If the drag is big (c² > 4mk), the root is real, and real exponents are pure die-aways — two of them, no oscillation anywhere. At the tie c² = 4mk, the two roots merge into one: λ = −ωₙ. That tie is the critical damping, and 2√(km) = 2m·ωₙ is the same number read two ways — check it on the register: 2√(800 × 2) = 2√1600 = 80 EXACT. The damping ratio ζ = c/c_c is therefore the cleanest dial in vibration engineering: dimensionless, one number, three worlds. Half a critical (ζ = 0.5), a quarter (0.25), twice (2.0) — every real dashpot sits somewhere on that line, and seat 10.3 will show why mounts deliberately sit far below one while door closers sit exactly on it.' },
    { kind: 'para', text: 'Where does the drag actually COME from in real machines? The ideal dashpot — a piston crawling in oil — is the cleanest provider, and door closers and shock absorbers really do work this way. But the c·ẋ term is also the honest bookkeeper for messier sources. A spinning shaft loses energy to the oil mist in its bearings and to the slight internal squirming of the metal itself as it flexes — both leak energy in proportion to how fast the parts move, which is exactly what c·ẋ records. Even air resistance on a swinging part plays the same game. The modeling honesty to carry: real damping is a SUM of small leaks, and the single coefficient c is the tidy stand-in that makes the mathematics solvable. Engineers measure the SUM (with the decay rulers later in this seat) rather than audit every leak. And the register\'s numbers now make sense as hardware: c = 20 N·s·m⁻¹ is a dashpot that resists with 20 newtons at one metre per second — modest oil, a quarter of critical. When seat 10.3 fits c = 200 EXACT to the compressor\'s mounts, it will be fitting the same idea to fifty times the mass.' },
    { kind: 'heading', text: 'The underdamped regime (ζ < 1)' },
    { kind: 'para', text: 'Small drag: the swing lives. The two roots are complex — −ζωₙ ± i·ω_d — and the i-parts reconstruct the cosine at a slightly slower pace. The motion is a cosine wearing a shrinking coat: x(t) = exp(−ζωₙt)·(A·cos(ω_d t) + B·sin(ω_d t)). Two new readings fall out of it. The damped pace is ω_d = ωₙ·√(1−ζ²): at ζ = 0.25, ω_d = 20·√0.9375 = 19.364917 rad·s⁻¹ — barely slower than the free 20 EXACT. The damped period is T_d = 2π/ω_d = 0.324462 s. And the shrinking coat is the envelope exp(−ζωₙt): for the register at ζ = 0.25, that is exp(−5t) — the swing\'s ceiling loses about 99.3% of a factor e every second, and at t = 1 s the envelope sits at exp(−5) = 0.006738 of the start. In five-year-old words: the toy still swings at almost the old tempo, but every lap the ceiling above it drops — the drag eats the height long before it touches the clock.' },
    { kind: 'callout', tone: 'theorem', title: 'The underdamped law, formally and in five-year-old words', text: 'For ζ < 1 the motion is said to be x(t) = exp(−ζωₙt)·(A·cos(ω_d t) + B·sin(ω_d t)) with the damped frequency ω_d = ωₙ·√(1−ζ²) — an oscillation at ω_d under the exponential envelope exp(−ζωₙt), whose successive peaks stand in the constant ratio exp(−δ) with the logarithmic decrement δ = ζ·ωₙ·T_d. For the register at ζ = 0.25: ω_d = 19.364917 rad·s⁻¹, T_d = 0.324462 s, δ = 1.622311, peak ratio 0.197442. In five-year-old words: a swing under a shrinking ceiling — same tempo, smaller and smaller, until the eye calls it still.' },
    { kind: 'figure', caption: 'fig 10.2.2 — the underdamped decay at ζ = 0.25: the swing keeps nearly the free pace (ω_d = 19.364917) under the envelope A·exp(−5t); successive peaks stand 0.197442 apart, one damped period T_d = 0.324462 s per lap.', svg: tomEF2() },
    { kind: 'para', text: 'Walk one lap of the register\'s decay with a stopwatch mind, because the numbers tell the whole story of dying. Release at the far right, 0.05 m, at t = 0. The swing crosses rest at t = 0.081116 s — briskly, with the envelope still at 0.6670 of its start (the crossing is EARLY because the pace barely moved). It swings out to the far LEFT and crests there at t = 0.324462 s — one damped period gone — but the crest only reaches 0.197442 of the start: the envelope took four fifths of the height during that single lap. The next crest (right side again) comes at 0.648924 s and stands at 0.197442² = 0.038983 of the start — under four percent. Lap three: 0.007693. The eye calls the motion finished around the fourth lap, though the mathematics never quite reaches zero. Now feel the two clocks: the POSITION clock still ticks at almost the free pace (19.364917 against 20 EXACT), while the HEIGHT clock runs at the envelope\'s rate — a factor of e every 0.2 s, five e-folds a second. Two clocks, one motion: that is the whole underdamped regime in one paragraph.' },
    { kind: 'heading', text: 'Measuring the decay' },
    { kind: 'para', text: 'The envelope hands you a measuring trick that real engineers use on real machines: read two peaks and you own the damping. The peaks stand in a FIXED ratio — that is the beauty of exponential decay. One lap of the damped period T_d = 0.324462 s, the envelope multiplies by exp(−ζωₙT_d). That exponent is the logarithmic decrement δ = ζ·ωₙ·T_d = 0.25 × 20 × 0.324462 = 1.622311, and the per-lap height ratio is exp(−δ) = 0.197442 — each lap keeps about a fifth of the last peak\'s height. The ENERGY drops much faster, because energy rides the square: 0.197442² = 0.038983 — under 4% of the energy survives a lap. Feel that asymmetry: heights shrink by five per lap, energy by twenty-five. Now the second ruler: the quality factor Q = 2π × (energy stored)/(energy lost per cycle) = 1/(2ζ) = 2 EXACT for our register. A low Q means a thud; a high Q (a light drag, ζ = 0.05) means a long ring. The ζ = 0.05 sister barely retunes at all — ω_d = 19.974984, within 0.13% of the free pace — yet its ledger still leaks, just slowly: that is why tuning forks ring at their free pitch for ages. The decay, not the detune, is damping\'s signature.' },
    { kind: 'figure', caption: 'fig 10.2.3 — the retuning sweep: ω_d holds 19.974984 at ζ = 0.05, 19.364917 at 0.25, 17.320508 at 0.5, and collapses to 8.717798 at ζ = 0.9 — the pace only dies as ζ climbs toward the regime boundary.', svg: tomEF3() },
    { kind: 'para', text: 'The decay test itself deserves a minute, because it is how every real ζ in this book\'s world was measured. Take the machine, pluck it (hit the frame with a soft mallet, or release it from a known pull), record the response with any vibration pickup, and READ THE PEAKS. Two successive peaks x₁ and x₂ hand you the decrement: δ = ln(x₁/x₂) — one logarithm, one number. A third peak confirms it: the ratio must be the same every lap, and if it is not, your damping is not the simple c·ẋ kind (friction that sticks gives unequal laps — a different, nastier animal). From δ, the inversion ζ = δ/√(4π²+δ²) lands the damping ratio without touching the pace. The pace itself is a second witness: compare the damped period T_d against what the free pace would predict, and the gap (tiny at small ζ — 0.13% at ζ = 0.05) cross-checks the same story. Mechanics do this on shop floors with a laptop and a sensor clipped to the frame: pluck, record, two peaks, one log — and the dashpot\'s soul is measured.' },
    { kind: 'heading', text: 'The critically damped regime (ζ = 1)' },
    { kind: 'para', text: 'Exactly one critical of drag: the square root hits zero, the two roots merge, and the solution changes character. A merged root does not give two copies of the same exponential — it gives the exponential times t: x(t) = (A + B·t)·exp(−ωₙt). Release the register from x₀ = 0.05 m at rest and the constants come out A = 0.05, B = ωₙ·x₀, so x(t) = 0.05·(1 + 20t)·exp(−20t). Walk it: the (1+20t) factor starts the return briskly, the exp(−20t) factor strangles it, and the curve glides to rest WITHOUT crossing — no overshoot, ever. At t = 1 s the motion is 0.05 × 21 × exp(−20) = 4.27×10⁻⁸ m: half an angstrom, gone for every practical purpose. Why is critical the FASTEST clean return? Go faster (ζ < 1) and you pay for speed with overshoot — the swing crosses rest and must be pulled back. Go slower (ζ > 1) and the drag itself becomes the delay. Critical is the knife-edge: all of the drag\'s strength spent on braking, none left to swing and none wasted crawling. In five-year-old words: the perfect door closer — never slams, never hangs, home in one glide.' },
    { kind: 'callout', tone: 'definition', title: 'Critical damping, formally and in five-year-old words', text: 'Critical damping is said to be the damping c_c = 2m·ωₙ = 2√(km) at which the characteristic roots merge to the double root λ = −ωₙ, giving the return x(t) = (A + Bt)exp(−ωₙt) — the fastest approach to rest without oscillation. For the register: c_c = 80 EXACT N·s·m⁻¹, and the release from 0.05 m lands within 4.27×10⁻⁸ m after one second. In five-year-old words: the exact amount of oil that turns a swing into a single smooth glide — every drop less still swings, every drop more just drags.' },
    { kind: 'figure', caption: 'fig 10.2.4 — the three-regime race from the same 0.05 m release: underdamped ζ = 0.25 crosses rest at 0.081116 s and keeps swinging; critical ζ = 1 glides home fastest with no overshoot; overdamped ζ = 2 still carries 0.003695 m (7.4%) at t = 0.5 s.', svg: tomEF4() },
    { kind: 'heading', text: 'The overdamped regime (ζ > 1)' },
    { kind: 'para', text: 'More than one critical of drag, and the square root goes real: two genuine exponential die-aways, no cosine hiding anywhere. x(t) = C·exp(s₁t) + D·exp(s₂t) with roots s = −ωₙ(ζ ± √(ζ²−1)). At ζ = 2 the register\'s dashpot carries c = 160 EXACT N·s·m⁻¹ and the roots are −20(2 + √3) = −74.641016 s⁻¹ (fast) and −20(2 − √3) = −5.358984 s⁻¹ (slow). And here is the regime\'s quiet secret: the SLOW root runs the show. Release the register from 0.05 m at rest and the motion is the two-exponential blend x(t) = x₀·(s₁exp(s₂t) − s₂exp(s₁t))/(s₁ − s2) — and by t = 0.5 s it still sits at 0.003695 m, 7.4% of the start, crawling home on the slow root\'s time constant 1/5.358984 = 0.186603 s. Compare the race: the underdamped sister crossed rest at 0.081116 s; the critical brother was effectively home; the overdamped straggler is STILL 7.4% out at half a second. More oil, less hurry. The drag that was supposed to help has become the delay. In five-year-old words: stir your tea with a spoon in honey — the spoon obeys, but slowly, slowly.' },
    { kind: 'para', text: 'The regime map deserves one more walk, because the DIAL is the exam question. ζ = 0.05 (c = 4 EXACT): rings like a fork, dies slowly, pace untouched. ζ = 0.25 (c = 20 EXACT): a proper decay — five laps to die, pace 19.364917. ζ = 0.5 (c = 40 EXACT): pace 17.320508, a couple of small overshoots, mostly glide. ζ = 1 (c = 80 EXACT): the perfect return, 4.27×10⁻⁸ m left after a second. ζ = 2 (c = 160 EXACT): the crawl, 0.003695 m at half a second. And the map is REUSABLE: a heavier head needs a fatter dashpot — m = 8 kg on the same spring lifts c_c to 160 EXACT, so yesterday\'s overdamped dashpot becomes exactly critical on the fatter head. That is why damping is always quoted as ζ and never as c: the number means nothing until you know the system it rides. Seat 10.3 will hold the mounts far below one — ζ = 0.1 — and will show the honest reason: at high speed ratios, a LITTLE drag is kind and a LOT of drag is cruel.' },
    { kind: 'figure', caption: 'fig 10.2.5 — the regime map: ζ below 1 swings under a shrinking ceiling (c = 20 EXACT at 0.25), ζ = 1 glides (c = 80 EXACT), ζ > 1 crawls (c = 160 EXACT at 2); the same dashpot can change regimes when the head changes — m = 8 lifts c_c to 160 EXACT.', svg: tomEF5() },
    { kind: 'para', text: 'The middle of the underdamped world deserves its own visit, because real designs rarely sit at the tidy quarter mark. At ζ = 0.5 — half critical, c = 40 EXACT for the register — the pace has slipped to ω_d = 17.320508 rad·s⁻¹ (13.4% slow of free) and the per-lap height ratio falls to a small fraction: the swing dies in one or two visible laps, each with a modest overshoot past rest. The character is "glide with a small wobble": faster to stillness than the ζ = 0.25 ring, but no longer the pure single-crest arc the display needle wants. Push toward the boundary — ζ = 0.9, ω_d = 8.717798, T_d = 0.720731 s — and the pace itself is nearly strangled: the system barely crosses before the envelope crushes the attempt, and the return looks like a hesitant lurch. The boundary\'s own shape teaches the design rule: the RETUNE cost stays negligible below ζ ≈ 0.2 and becomes brutal past ζ ≈ 0.7. That is why instruments that must keep their pitch (seat 10.3\'s mounts among them) live at small ζ, while devices that must stop living in the underdamped world at all jump straight to the next section\'s regime.' },
    { kind: 'example', title: 'One oscillator, three dashpots', steps: [
      'Sol. The register: m = 2 kg, k = 800 N·m⁻¹, ωₙ = 20 EXACT rad·s⁻¹, so c_c = 2m·ωₙ = 80 EXACT N·s·m⁻¹.',
      'Now, the underdamped fit: c = 20 EXACT gives ζ = 0.25, ω_d = 20·√0.9375 = 19.364917 rad·s⁻¹, T_d = 0.324462 s, first zero crossing at T_d/4 = 0.081116 s.',
      'So, its decay: δ = ζ·ωₙ·T_d = 1.622311 per lap; heights hold 0.197442, energies hold 0.038983; the envelope sheds to exp(−5) = 0.006738 of the start at t = 1 s; Q = 2 EXACT.',
      'Hence the other two: critical c = 80 EXACT glides by x₀(1+20t)exp(−20t) — 4.27×10⁻⁸ m left at t = 1 s; overdamped c = 160 EXACT carries roots −74.641016 and −5.358984, the slow time constant 0.186603 s, 0.003695 m (7.4%) left at t = 0.5 s.',
      '∴ One system, three endings: swing-and-fade at 0.25, fastest clean glide at 1, sluggish crawl at 2 — the dashpot, not the spring, picks the ending.',
    ], answer: 'c_c = 80 EXACT N·s·m⁻¹; ζ = 0.25 → ω_d = 19.364917, δ = 1.622311, Q = 2 EXACT, zero crossing 0.081116 s; ζ = 1 → the clean glide (4.27×10⁻⁸ m at 1 s); ζ = 2 → the crawl (0.003695 m at 0.5 s, slow root −5.358984).', figures: [{ caption: 'the complete three-dashpot ledger: the damped paces, the regime witnesses and the decay shares side by side on the register numbers', svg: tomES1() }] },
    { kind: 'para', text: 'A short tour of real machines on the ζ line completes the picture, because the map is only useful if you know where the residents live. Musical instruments and tuning forks sit near ζ ≈ 0.005 — practically undamped, ringing for thousands of laps at their free pitch; that is the whole art of a bell. Isolation mounts (seat 10.3\'s register) sit near ζ = 0.1 — deep in the underdamped world, for reasons that seat prices honestly. Car suspensions sit near ζ = 0.25 to 0.3 — a couple of gentle overshoots after a bump, then calm: comfort is a damped art. Meter needles, door closers and laboratory galvanometers sit AT ζ = 1 — the glide, because a needle that overshoots lies and a needle that crawls reads late. Large structures\' supplemental dampers sometimes ride ζ = 2 and beyond — the crawl, where rebound certainty matters more than return speed. Five neighborhoods, one dial. And the measuring habit transfers whole: whatever the machine, pluck it, read two peaks, take one logarithm, and you know which neighborhood it lives in — no nameplate required.' },
    { kind: 'figure', caption: 'fig 10.2.6 — the two decay rulers: Q = 1/(2ζ) reads the ring length (2 EXACT at ζ = 0.25); the logarithmic decrement δ = 1.622311 reads the per-lap drop (peaks 0.197442, energy 0.038983) — two instruments, one ζ.', svg: tomEF6() },
    { kind: 'heading', text: 'Which regime should a machine want?' },
    { kind: 'para', text: 'The regimes are not good or bad — they are TOOLS, and each machine picks its edge. Door closers and meter needles buy critical: one glide, no overshoot, no hang. Instruments that must RING — tuning forks, bells, the quartz in your watch — buy far underdamped: ζ small, Q huge, the pace undisturbed while the energy leaks slowly. Isolation mounts (seat 10.3\'s whole story) buy moderately underdamped — ζ around 0.1 to 0.25: enough drag to tame the resonance hill, little enough to keep the high-speed isolation valley deep. Safety dampers on big structures sometimes go deliberately over — they trade speed for the certainty of no rebound. And the measuring trade runs all ways: a decay picture gives ζ from two peaks (the decrement ruler), a ringing frequency pair gives ζ from the pace shift (ω_d against ωₙ), a resonance test gives ζ from Q. Whichever your data hands you, the three rulers — ζ, δ, Q — convert into each other, and the conversion is seat-exam arithmetic. In five-year-old words: pick your oil by what the machine must DO — ring, glide, or crawl — and read the oil back from any decay you can see.' },
    { kind: 'para', text: 'One last honest sentence, the bridge to seat 10.3. Everything here decayed because nothing PUSHED. The ledger only leaked. But machines get pushed — compressors pump, fans blade, engines fire every revolution — and a pushed oscillator answers at the pusher\'s pace with an amplitude you must control. The drag you just learned to price becomes the safety rope: near the natural pace the push lands with terrible efficiency, and the drag is the only thing holding the amplitude to a finite bill. Seat 10.3 builds that push-and-answer machine, prices the magnifier, and then asks the question this chapter exists for: how do you mount a shaking machine so the floor barely feels it? The answer will be a frequency ratio, a corner at √2, and a honest irony — the drag that saves you at the corner quietly taxes you in the valley. Bring your three regimes; you will need every one.' },
    { kind: 'terms', items: [
      { term: 'Dashpot', def: 'A piston-in-oil device whose drag grows with SPEED (c·ẋ), not with stretch — the door closer\'s heart. In five-year-old words: the oil that fights how fast, not how far.' },
      { term: 'Damping coefficient c', def: 'The drag per unit speed, in N·s·m⁻¹ — the register\'s underdamped fit is 20 EXACT. In five-year-old words: how strong the oil pushes back per metre per second.' },
      { term: 'Critical damping c_c', def: 'The drag 2m·ωₙ = 2√(km) that divides swinging from gliding — 80 EXACT for the register. In five-year-old words: the exact oil that turns a swing into one glide.' },
      { term: 'Damping ratio ζ', def: 'The drag measured in criticals, ζ = c/c_c — three regimes hang on it. In five-year-old words: drag measured against the perfect-glide amount.' },
      { term: 'Damped frequency ω_d', def: 'The underdamped pace ω_d = ωₙ·√(1−ζ²) — 19.364917 rad·s⁻¹ at ζ = 0.25. In five-year-old words: the tempo after the oil taxes it a little.' },
      { term: 'Logarithmic decrement δ', def: 'The per-lap exponent ζ·ωₙ·T_d — 1.622311 for the register, so each lap holds 0.197442 of the last peak. In five-year-old words: how much height one lap costs.' },
      { term: 'Quality factor Q', def: 'Q = 2π × (energy stored)/(energy lost per cycle) = 1/(2ζ) — 2 EXACT for the register. In five-year-old words: how long the toy rings before the oil hushes it.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 10.2', items: [
      { q: 'The register oscillator (m = 2 kg, k = 800 N·m⁻¹) grows a dashpot of c = 20 N·s·m⁻¹. Where does it sit on the regime map?',
        options: ['Overdamped at ζ = 2', 'Critically damped at ζ = 1', 'Underdamped at ζ = 0.25', 'Un-damped — c does not enter', 'Underdamped at ζ = 4'],
        answer: 2,
        explain: 'c_c = 2m·ωₙ = 2·2·20 = 80 EXACT N·s·m⁻¹, so ζ = 20/80 = 0.25 — a quarter critical, deep in the swinging regime. Option b quotes the critical c itself, option e inverts the ratio.' },
      { q: 'At ζ = 0.25, the damped pace ω_d is 19.364917 rad·s⁻¹. What does that tell you about damping\'s two effects?',
        options: ['Damping barely retunes the pace (0.13% at ζ = 0.05) but eats the height fast', 'Damping retunes the pace strongly and leaves the height alone', 'Damping speeds the pace up', 'Damping changes neither pace nor height', 'Damping only matters at ζ > 1'],
        answer: 0,
        explain: 'At ζ = 0.05 the pace moves to 19.974984 — within 0.13% of ωₙ — while the envelope at ζ = 0.25 already sheds 80% of each peak per lap. Damping\'s signature is the DECAY, not the detune: heights die before clocks move.' },
      { q: 'Two successive peaks of a decay stand in the ratio 0.197442 per lap. What is the logarithmic decrement?',
        options: ['ln(0.197442) ≈ −1.622311, quoted as δ = 1.622311', '0.197442', '2π', '1/(2·0.197442) = 2.532', 'The decrement cannot be read from peak ratios'],
        answer: 0,
        explain: 'δ = ln(x₁/x₂) = ln(1/0.197442) = 1.622311 — the per-lap exponent of the envelope. The energy ratio rides the square: 0.038983. Peak ratios ARE the decay instrument.' },
      { q: 'Why does the critically damped return (ζ = 1) beat both neighbours for a clean, fast stop?',
        options: ['It crosses rest faster than any swing could', 'It does not — overdamping is always faster', 'Because exp(−ωₙt) decays faster than any cosine', 'Because the double root doubles the speed', 'It is the fastest return WITHOUT overshoot: less drag swings, more drag crawls'],
        answer: 4,
        explain: 'At ζ = 1 all the drag is spent braking: the return x₀(1+ωₙt)exp(−ωₙt) never crosses rest. Below 1 buys speed with overshoot; above 1 the slow root (−5.358984 at ζ = 2, 0.003695 m left at 0.5 s) becomes the delay itself.' },
      { q: 'The same dashpot (c = 160 N·s·m⁻¹) moves from the register head (m = 2 kg) to a fatter head (m = 8 kg, same spring). What happens?',
        options: ['Nothing — ζ depends on c only', 'It becomes MORE overdamped: ζ grows to 4', 'It becomes underdamped at ζ = 0.25', 'It becomes exactly critical: the fatter head lifts c_c to 160 EXACT', 'The system stops oscillating entirely at any c'],
        answer: 3,
        explain: 'c_c = 2m·ωₙ = 2·8·10 = 160 EXACT on the fatter head (ωₙ halves to 10 EXACT), so ζ = 160/160 = 1 — the same dashpot that crawled at ζ = 2 now glides. Damping ratios belong to SYSTEMS, not to dashpots alone.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 10.2', sets: [
      { level: 'L1', questions: [
        { q: 'Price the critical damping of the register (m = 2 kg, k = 800 N·m⁻¹), two ways.',
          solution: [
            'Sol. The inertia route: c_c = 2m·ωₙ = 2 × 2 × 20 = 80 EXACT N·s·m⁻¹.',
            'Now, the product route: c_c = 2√(km) = 2√(800 × 2) = 2√1600 = 80 EXACT.',
            'So, the two routes agree to the digit — as they must, since ωₙ² = k/m.',
            'Hence the tie in m·λ² + c·λ + k = 0 sits exactly at c = 80.',
            '∴ c_c = 80 EXACT N·s·m⁻¹ by both routes.',
          ], answer: 'c_c = 2m·ωₙ = 2√(km) = 80 EXACT N·s·m⁻¹ — the inertia and product routes agree.' },
        { q: 'A dashpot of c = 4 N·s·m⁻¹ is fitted. Price ζ and ω_d.',
          solution: [
            'Sol. The ratio: ζ = c/c_c = 4/80 = 0.05.',
            'Now, the pace: ω_d = ωₙ·√(1−ζ²) = 20·√0.9975 = 19.974984 rad·s⁻¹.',
            'So, the detune: 19.974984 against 20 EXACT — within 0.13%.',
            'Hence a light drag rings nearly at the free pitch while it slowly eats the ledger.',
            '∴ ζ = 0.05; ω_d = 19.974984 rad·s⁻¹.',
          ], answer: 'ζ = 0.05; ω_d = 20·√0.9975 = 19.974984 rad·s⁻¹ — a 0.13% detune, the tuning-fork regime.' },
        { q: 'The register wears c = 160 N·s·m⁻¹. Name the regime, the roots, and the slow time constant.',
          solution: [
            'Sol. The ratio: ζ = 160/80 = 2 — overdamped.',
            'Now, the roots: s = −ωₙ(ζ ± √(ζ²−1)) = −20(2 ± √3): fast −74.641016, slow −5.358984 s⁻¹.',
            'So, the crawl: the slow root\'s time constant is 1/5.358984 = 0.186603 s.',
            'Hence the slow root runs the show — released from 0.05 m, 0.003695 m (7.4%) remains at t = 0.5 s.',
            '∴ ζ = 2; roots −74.641016 and −5.358984 s⁻¹; slow time constant 0.186603 s.',
          ], answer: 'ζ = 2 (overdamped); roots −74.641016 and −5.358984 s⁻¹; the slow time constant 0.186603 s leaves 0.003695 m at t = 0.5 s.' },
      ] },
      { level: 'L2', questions: [
        { q: 'For the register at ζ = 0.25, price T_d, δ, the per-lap height ratio and the per-lap energy ratio.',
          solution: [
            'Sol. The damped period: T_d = 2π/ω_d = 2π/19.364917 = 0.324462 s.',
            'Now, the decrement: δ = ζ·ωₙ·T_d = 0.25 × 20 × 0.324462 = 1.622311.',
            'So, the heights: each lap holds exp(−1.622311) = 0.197442 of the last peak.',
            'Hence the energies: 0.197442² = 0.038983 — under 4% of the energy survives a lap.',
            '∴ T_d = 0.324462 s; δ = 1.622311; height ratio 0.197442; energy ratio 0.038983.',
          ], answer: 'T_d = 0.324462 s; δ = 1.622311; per-lap height 0.197442; per-lap energy 0.038983.', figures: [{ caption: 'the three-dashpot ledger: the damped paces, the regime witnesses and the decay shares side by side on the register numbers', svg: tomES1() }] },
        { q: 'Show that the underdamped register crosses rest for the first time at 0.081116 s.',
          solution: [
            'Sol. The crossing: x = 0 when cos(ω_d t) = 0, at ω_d t = π/2.',
            'Now, the time: t = (π/2)/19.364917 = 0.081116 s — exactly a quarter damped period.',
            'So, the check: T_d/4 = 0.324462/4 = 0.081116 s — the same read two ways.',
            'Hence the swing passes rest briskly while the envelope is still near full: exp(−5×0.081116) = 0.6670.',
            '∴ First crossing at 0.081116 s (T_d/4), envelope then at 0.6670 of the start.',
          ], answer: 't = (π/2)/ω_d = T_d/4 = 0.081116 s, with the envelope still at 0.6670 — the swing crosses rest early and often.' },
        { q: 'Price the register\'s one-second witnesses at ζ = 0.25 and ζ = 1, and compare them honestly.',
          solution: [
            'Sol. Underdamped envelope: exp(−ζωₙt) at t = 1 s gives exp(−5) = 0.006738 of the start.',
            'Now, critical: x(1) = 0.05·(1+20)·exp(−20) = 0.05·21·4.8517×10⁻⁹ = 4.27×10⁻⁸ m.',
            'So, the compare: 0.67% versus 4.27×10⁻⁸ m — the glide is gone gone; the swing still shimmers.',
            'Hence "gone" means different things: the envelope lingers as a fading ring, the glide simply ends.',
            '∴ exp(−5) = 0.006738 (underdamped) vs 4.27×10⁻⁸ m (critical) at the one-second mark.',
          ], answer: 'At t = 1 s: the ζ = 0.25 envelope holds 0.006738 of its start (a faint ring); the critical return sits at 4.27×10⁻⁸ m (practically nothing) — decay and glide end differently.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Derive the root structure λ = −ζωₙ ± ωₙ√(ζ²−1) from the quadratic, and name what each branch gives.',
          solution: [
            'Sol. Try x = exp(λt) in m·ẍ + c·ẋ + k·x = 0: the quadratic m·λ² + c·λ + k = 0.',
            'Now, the standard solve: λ = (−c ± √(c² − 4mk))/2m = −c/2m ± √(c²−4mk)/2m.',
            'So, rename: c/2m = ζ·ωₙ and √(c²−4mk)/2m = ωₙ√(ζ²−1) — check the register: √(1600−6400)/2 = imaginary at ζ = 0.25.',
            'Hence λ = −ζωₙ ± ωₙ√(ζ²−1): ζ < 1 gives imaginary parts → swings under exp(−ζωₙt); ζ = 1 the double root −ωₙ → the glide; ζ > 1 two real roots → the crawl.',
            '∴ λ = −ζωₙ ± ωₙ√(ζ²−1) — the square root of ζ²−1 is the regime gate.',
          ], answer: 'λ = (−c ± √(c²−4mk))/2m = −ζωₙ ± ωₙ√(ζ²−1); the branch under the root picks the regime: swings (ζ < 1), the merged glide (ζ = 1), the two-root crawl (ζ > 1).' },
        { q: 'A decay trace shows two successive peaks 0.324462 s apart standing 0.197442 to 1. Price ζ and Q.',
          solution: [
            'Sol. The decrement: δ = ln(1/0.197442) = 1.622311.',
            'Now, the theory twin: δ = ζ·ωₙ·T_d — with ωₙ·T_d = 2π/√(1−ζ²) close to 2π at small ζ.',
            'So, invert exactly: ζ = δ/√(4π² + δ²) = 1.622311/√(39.478 + 2.632) = 1.622311/6.4901 = 0.25.',
            'Hence Q = 1/(2ζ) = 2 EXACT — both rulers agree on the same dashpot.',
            '∴ ζ = 0.25; Q = 2 EXACT — read off two peaks alone.',
          ], answer: 'δ = 1.622311 → ζ = δ/√(4π²+δ²) = 0.25; Q = 1/(2ζ) = 2 EXACT — the decay picture is a complete ζ-meter.', figures: [{ caption: 'the decrement ruler: two peaks 0.324462 s apart in the ratio 0.197442 give δ = 1.622311, the inversion lands ζ = 0.25 and Q = 2 EXACT', svg: tomES2() }] },
        { q: 'Explain in engine terms why ζ = 2 returns MORE SLOWLY than ζ = 1, with the numbers.',
          solution: [
            'Sol. At ζ = 2 the roots are −74.641016 and −5.358984 s⁻¹; the return rides BOTH exponentials.',
            'Now, the slow root −5.358984 has time constant 0.186603 s — it sets the pace no matter how fast the other root dies.',
            'So, released from 0.05 m at rest, the blend still holds 0.003695 m (7.4%) at t = 0.5 s.',
            'Hence at ζ = 1 there IS no slow root — the double root −ωₙ = −20 spends all its drag on braking, and 4.27×10⁻⁸ m remains at t = 1 s.',
            '∴ Extra oil past critical adds a slow root: ζ = 2 crawls (0.186603 s time constant) where ζ = 1 glided.',
          ], answer: 'Overdamping splits the roots and the SLOW one (−5.358984 s⁻¹ at ζ = 2, time constant 0.186603 s) sets the return; critical has no slow root, so it wins the clean-return race.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Derive the critically damped return x(t) = x₀(1+ωₙt)exp(−ωₙt) for a release from x₀ at rest.',
          solution: [
            'Sol. At ζ = 1 the double root λ = −ωₙ gives the trial x = (A + Bt)exp(−ωₙt).',
            'Now, the start: x(0) = A = x₀.',
            'So, the start speed: ẋ = B·exp(−ωₙt) − ωₙ(A+Bt)exp(−ωₙt); at t = 0: ẋ(0) = B − ωₙA = 0 → B = ωₙ·x₀.',
            'Hence x(t) = x₀(1 + ωₙt)exp(−ωₙt) — the glide; the register lands at 0.05·21·exp(−20) = 4.27×10⁻⁸ m at t = 1 s.',
            '∴ x(t) = x₀(1+ωₙt)exp(−ωₙt), no overshoot, the fastest clean return.',
          ], answer: 'x = (A+Bt)exp(−ωₙt) with x(0) = x₀ and ẋ(0) = 0 gives A = x₀, B = ωₙx₀: x(t) = x₀(1+ωₙt)exp(−ωₙt) — the monotone glide.' },
        { q: 'A mount must be UNDERdamped at ζ = 0.1. What c serves the compressor (m = 50 kg, k = 20000 N·m⁻¹)?',
          solution: [
            'Sol. The compressor\'s critical: ωₙ = √(20000/50) = 20 EXACT, so c_c = 2m·ωₙ = 2·50·20 = 2000 N·s·m⁻¹.',
            'Now, the fit: c = ζ·c_c = 0.1 × 2000 = 200 EXACT N·s·m⁻¹.',
            'So, the pace check: ω_d = 20·√0.99 = 19.899749 rad·s⁻¹ — within 0.5% of free.',
            'Hence the mount rings at nearly the free pace with a slow leak — the isolation-friendly regime seat 10.3 will price.',
            '∴ c = 200 EXACT N·s·m⁻¹ serves; ω_d = 19.899749 rad·s⁻¹.',
          ], answer: 'c_c = 2000 N·s·m⁻¹ → c = ζ·c_c = 200 EXACT N·s·m⁻¹ at ζ = 0.1; ω_d = 19.899749 rad·s⁻¹ — nearly the free pace.' },
        { q: 'Convert between the three rulers: given ζ = 0.25, price δ and Q; given Q = 5, price ζ and the per-lap height ratio.',
          solution: [
            'Sol. Forward: δ = ζ·ωₙ·T_d = ζ·2π/√(1−ζ²) = 0.25 × 2π/0.968246 = 1.622311; Q = 1/(2ζ) = 2 EXACT.',
            'Now, the inversion: Q = 5 → ζ = 1/(2·5) = 0.1 EXACT-family.',
            'So, its decrement: δ = 0.1 × 2π/√(1−0.01) = 0.632456.',
            'Hence its per-lap height: exp(−0.632456) = 0.531352 — each lap keeps 53%.',
            '∴ ζ = 0.25 gives δ = 1.622311, Q = 2 EXACT; Q = 5 gives ζ = 0.1, height ratio 0.531352.',
          ], answer: 'ζ = 0.25 → δ = 1.622311 and Q = 2 EXACT; Q = 5 → ζ = 0.1, δ = 0.632456, per-lap height exp(−δ) = 0.531352 — the three rulers interconvert.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Three dashpots (4, 80, 160 N·s·m⁻¹) are tried on the register in turn. Build the complete ending table.',
          solution: [
            'Sol. c = 4: ζ = 0.05 — the ring; ω_d = 19.974984, pace nearly free, slow leak.',
            'Now, c = 80: ζ = 1 — the glide; x(t) = 0.05(1+20t)exp(−20t), 4.27×10⁻⁸ m at t = 1 s, no overshoot.',
            'So, c = 160: ζ = 2 — the crawl; roots −74.641016/−5.358984, 0.003695 m (7.4%) at t = 0.5 s.',
            'Hence the endings differ in CHARACTER, not just speed: ring, glide, crawl — one dial, three worlds.',
            '∴ ζ = 0.05 / 1 / 2; ω_d 19.974984 / (merged) / (two roots); witnesses exp(−5) family, 4.27×10⁻⁸ m, 0.003695 m.',
          ], answer: 'c = 4 → the ring (ζ = 0.05, ω_d = 19.974984); c = 80 → the glide (ζ = 1, 4.27×10⁻⁸ m at 1 s); c = 160 → the crawl (ζ = 2, slow root −5.358984, 0.003695 m at 0.5 s).' },
        { q: 'Essay: why do isolation mounts sit at small ζ while door closers sit exactly at ζ = 1? Argue from this seat, and hand the reader to seat 10.3.',
          solution: [
            'Sol. A door closer sells ONE thing: a clean stop — critical buys the fastest no-overshoot return, 4.27×10⁻⁸ m at one second.',
            'Now, a mount sells a different thing: peace at HIGH speed ratios — it must NOT ring (so some drag tames the resonance hill) and must NOT fill the isolation valley (so not too much drag).',
            'So, ζ ≈ 0.1 is the compromise: enough oil to soften the hill, little enough to keep the valley deep.',
            'Hence the regimes are tools, not virtues: the machine\'s job picks the dial.',
            '∴ Seat 10.3 prices that compromise with the magnifier and the transmissibility corner — where a little drag is kind and a lot is cruel.',
          ], answer: 'Door closers want the fastest clean stop → ζ = 1. Mounts want a tamed resonance hill without filling their isolation valley → small ζ ≈ 0.1. The dial follows the job; seat 10.3 prices the corner where the trade flips.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the seat as an examiner: state the register\'s damped pins, the three regimes with their witnesses, and hand the reader to seat 10.3.',
          solution: [
            'Sol. The pins: ωₙ = 20 EXACT, c_c = 80 EXACT N·s·m⁻¹; ζ = 0.25 → c = 20 EXACT, ω_d = 19.364917, T_d = 0.324462, δ = 1.622311, height 0.197442, energy 0.038983, Q = 2 EXACT, zero crossing 0.081116 s.',
            'Now, the regimes: under (swings under exp(−ζωₙt)), critical (the glide x₀(1+ωₙt)exp(−ωₙt), 4.27×10⁻⁸ m at 1 s), over (roots −74.641016/−5.358984, 0.003695 m at 0.5 s).',
            'So, the rulers: ζ, δ, Q interconvert — two peaks give ζ, the ring gives Q.',
            'Hence the dial follows the job: ring, glide, or crawl.',
            '∴ Seat 10.3 adds the push: the magnifier, the corner at √2, and the honest tax that drag pays in the isolation valley.',
          ], answer: 'Pins: c_c = 80 EXACT; ζ = 0.25 gives ω_d = 19.364917, δ = 1.622311, Q = 2 EXACT; the three regimes end ring / glide / crawl. On to seat 10.3 — the pushed oscillator, the magnifier, and the transmissibility corner.' },
      ] },
    ] },
  ],
}

export default lessonTom1002
