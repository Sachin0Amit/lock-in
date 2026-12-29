import type { Block, Lesson } from '../../../types'

// seat 10.1 (tom1001), ENG RUN 53 — theory-of-machines ch.10 'Vibrations',
// lesson 'Natural Frequency by Three Engines'. Born ELI5 (amendment 17, 2026-12-28):
// the voice of docs/project/ELI5_PEDAGOGY.md carries the whole seat — tiny sentences,
// home-first analogies, name-and-gloss, warm coach — while every formal anchor and
// every Cengage solution staircase stays. Orchestrator direct-write on the banked
// spec (spec-tom1001.md) — the wave died empty across the fast tier (the
// degraded-gateway law, sixth cycle) and the solo relaunch carried sibling seats.
// Every number rides scripts/pin_check_tm10.py (172 checks, 0 FAILURES — registers
// R10a the register oscillator + S10b the stiffness-family law + S10c the
// energy-engine witness + the seated keys C6), at engine truth exactly,
// g = 9.81 m·s⁻².
// REGISTER R10a (m = 2 kg, k = 800 N·m⁻¹): ωₙ = √(k/m) = √400 = 20 EXACT rad·s⁻¹.
//   fₙ = 3.183099 Hz; Tₙ = π/10 = 0.314159 s EXACT-family; quarter period 0.078540 s.
//   A = 0.05 m: v_max = A·ωₙ = 1 EXACT m·s⁻¹; a_max = A·ωₙ² = 20 EXACT m·s⁻².
//   Energy ledger ½kA² = 1 EXACT J = ½m·v_max²; at A/2: PE 0.25 J + KE 0.75 J;
//   at x = 0.03 m (3-4-5 triangle): v = 0.8 EXACT m·s⁻¹, KE 0.64 + PE 0.36 = 1 J EXACT;
//   at t = Tₙ/8: x = A/√2 = 0.035355 m. Rayleigh: δ_st = 0.024525 m, g/δ_st = 400
//   EXACT → √ = 20 EXACT. Compressor preview: m = 50, k = 20000 → δ_st = 0.024525 m,
//   ωₙ = 20 EXACT.
// S10b family law: m = 8, k = 800 → 10 EXACT; k = 200 → 10 EXACT; k = 3200 → 40
//   EXACT; k = 1600 or m = 1 → 20√2 = 28.284271 (both agree).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing
// are OURS; no book figure or example appears here.

// ------------------------------------------------------------------
// helper family tomD — palette c512, font f512 (seat 10.1 only)
// ------------------------------------------------------------------
const c512 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#2f5f5c', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff', cream: '#f8fafc' }
const f512 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomDSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomDTxt = (x: number, y: number, s: string, size = 13, color = c512.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f512}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomDLine = (x1: number, y1: number, x2: number, y2: number, color = c512.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomDCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c512.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomDDot = (x: number, y: number, color = c512.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomDArrow = (x1: number, y1: number, x2: number, y2: number, color = c512.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomDLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomDHalo = (x: number, y: number, s: string, size = 13, color = c512.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f512}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomDPoly = (pts: [number, number][], color = c512.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomDRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c512.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomDPill = (cx: number, cy: number, s: string, size = 11.5, color = c512.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c512.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f512}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}
const tomDBadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#eef4f2" stroke="${c512.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f512}" font-size="11" fill="${c512.ink}" text-anchor="middle" font-weight="700">${s}</text>`
const tomDZig = (x1: number, y1: number, x2: number, y2: number, n: number, color = c512.ink, w = 2.2): string => {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy)
  const ux = dx / L, uy = dy / L, px = -uy, py = ux
  const amp = 9
  let d = `M ${x1} ${y1} L ${x1 + dx * 0.08} ${y1 + dy * 0.08} `
  for (let i = 0; i < n; i++) {
    const t1 = 0.08 + (i + 0.5) / n * 0.84, t0 = 0.08 + i / n * 0.84
    const sgn = i % 2 === 0 ? 1 : -1
    d += `L ${x1 + dx * t0 + px * amp * sgn} ${y1 + dy * t0 + py * amp * sgn} L ${x1 + dx * t1 + px * amp * sgn * 0.55} ${y1 + dy * t1 + py * amp * sgn * 0.55} `
  }
  d += `L ${x2 - dx * 0.06} ${y2 - dy * 0.06} L ${x2} ${y2}`
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"/>`
}

// ------------------------------------------------------------------
// body figure F1 — the register oscillator
// ------------------------------------------------------------------
const tomDF1 = (): string => {
  const g: string[] = []
  g.push(tomDTxt(400, 20, 'THE REGISTER OSCILLATOR — ONE MASS, ONE SPRING, ONE COORDINATE', 11.5, c512.ink))
  // wall
  g.push(tomDLine(80, 120, 80, 340, c512.ink, 3))
  for (let i = 0; i < 6; i++) g.push(tomDLine(80, 130 + i * 36, 62, 148 + i * 36, c512.mid, 1.6))
  g.push(tomDHalo(70, 108, 'wall', 10.5, c512.ink))
  // spring to the rest position of the mass
  g.push(tomDZig(80, 230, 300, 230, 7, c512.teal, 2.6))
  g.push(tomDHalo(190, 208, 'spring k = 800 N·m⁻¹', 10.5, c512.tealInk))
  // the mass block (rest position, ghost) and the swung position
  g.push(tomDRect(300, 196, 96, 68, c512.panel, c512.ink, 2.2, 6))
  g.push(tomDHalo(348, 226, 'm = 2 kg', 11.5, c512.ink))
  g.push(tomDHalo(348, 246, 'the whole story is x', 10, c512.mid))
  // ghost at A = 0.05 m swing right
  g.push(tomDRect(446, 196, 96, 68, 'none', c512.mid, 1.6, 6))
  g.push(tomDHalo(494, 234, 'x = +0.05 m', 10.5, c512.mid))
  g.push(tomDArrow(396, 150, 546, 150, c512.amber, 2.6))
  g.push(tomDHalo(470, 138, 'the swing A = 0.05 m', 10.5, c512.amber))
  // x axis arrow and rest line
  g.push(tomDLine(120, 290, 700, 290, c512.sep, 1.6, '5 4'))
  g.push(tomDDot(348, 290, c512.ink, 4.5))
  g.push(tomDHalo(348, 312, 'rest line x = 0', 10.5, c512.mid))
  g.push(tomDArrow(120, 330, 210, 330, c512.orange, 2.4))
  g.push(tomDHalo(240, 334, 'x, the one coordinate', 10.5, c512.orange, 'start'))
  g.push(tomDPill(400, 376, 'one mass, one spring, one number x — the single-degree-of-freedom system', 11))
  g.push(tomDTxt(400, 424, 'press it, release it, and it swings at its own pace: ωₙ = √(k/m) = 20 EXACT rad·s⁻¹, Tₙ = 0.314159 s', 10, c512.ink))
  return tomDSvg(800, 456, 'The register oscillator: a wall holds a spring of stiffness 800 newtons per metre that carries a mass of 2 kilograms; the mass slides horizontally on one coordinate x, swings 0.05 metres each side of rest, and every point of its motion is priced by the natural frequency of 20 exact radians per second, a period of 0.314159 seconds.', g)
}

// ------------------------------------------------------------------
// body figure F2 — the cosine walk
// ------------------------------------------------------------------
const tomDF2 = (): string => {
  const g: string[] = []
  g.push(tomDTxt(400, 20, 'THE COSINE WALK — x(t) = A·cos(ωₙt) FOR TWO NATURAL PERIODS', 11.5, c512.ink))
  const x0 = 90, x1 = 740, yMid = 240, amp = 110
  g.push(tomDLine(x0, yMid, x1, yMid, c512.sep, 1.6, '5 4'))
  const pts: [number, number][] = []
  for (let i = 0; i <= 220; i++) {
    const t = (i / 220) * (2 * Math.PI * 2)
    pts.push([x0 + (i / 220) * (x1 - x0), yMid - amp * Math.cos(t)])
  }
  g.push(tomDPoly(pts, c512.teal, 3))
  // amplitude guides
  g.push(tomDLine(x0, yMid - amp, x1, yMid - amp, c512.amber, 1.4, '4 4'))
  g.push(tomDLine(x0, yMid + amp, x1, yMid + amp, c512.amber, 1.4, '4 4'))
  g.push(tomDHalo(700, yMid - amp - 8, '+A = +0.05 m', 10.5, c512.amber, 'end'))
  g.push(tomDHalo(700, yMid + amp + 20, '−A = −0.05 m', 10.5, c512.amber, 'end'))
  // period brace
  const T = (x1 - x0) / 4
  g.push(tomDLine(x0, 386, x0 + T, 386, c512.orange, 2))
  g.push(tomDLine(x0, 380, x0, 392, c512.orange, 2))
  g.push(tomDLine(x0 + T, 380, x0 + T, 392, c512.orange, 2))
  g.push(tomDHalo(x0 + T / 2, 404, 'one period Tₙ = 0.314159 s', 10.5, c512.orange))
  // v_max and a_max callouts
  g.push(tomDDot(x0 + T / 2, yMid, c512.red, 5))
  g.push(tomDHalo(x0 + T / 2, yMid + 22, 'fastest here: v_max = A·ωₙ = 1 EXACT m·s⁻¹', 10.5, c512.red))
  g.push(tomDDot(x0, yMid - amp, c512.red, 5))
  g.push(tomDHalo(x0 + 6, yMid - amp - 8, 'turning points: a_max = A·ωₙ² = 20 EXACT m·s⁻²', 10.5, c512.red, 'start'))
  g.push(tomDPill(400, 424, 'the pace is the system own tempo: press soft or hard, the period never moves', 11))
  return tomDSvg(800, 456, 'The cosine walk of the register oscillator: the displacement stays between plus and minus 0.05 metres, repeats every 0.314159 seconds, runs fastest through the middle at exactly 1 metre per second, and turns hardest at the ends at exactly 20 metres per second squared.', g)
}

// ------------------------------------------------------------------
// body figure F3 — the energy swap ledger
// ------------------------------------------------------------------
const tomDF3 = (): string => {
  const g: string[] = []
  g.push(tomDTxt(400, 20, 'THE ENERGY SWAP LEDGER — ½kx² + ½mv² = 1 J EXACT, EVERY INSTANT', 11.5, c512.ink))
  const bars: [string, number, number, string, string][] = [
    ['end: x = A', 0, 1, 'PE 1 J', c512.teal],
    ['half-way: x = A/2', 0.25, 0.75, 'PE ¼ + KE ¾', c512.orange],
    ['3-4-5 point: x = 0.03 m', 0.36, 0.64, 'PE 0.36 + KE 0.64', c512.amber],
    ['middle: x = 0', 1, 0, 'KE 1 J', c512.red],
  ]
  const bx = 130, bw = 110, gap = 60, base = 330, scale = 200
  bars.forEach((b, i) => {
    const x = bx + i * (bw + gap)
    const hPE = b[1] * scale, hKE = b[2] * scale
    if (hPE > 0) g.push(tomDRect(x, base - hPE, bw / 2 - 2, hPE, c512.teal, c512.teal, 1.2))
    if (hKE > 0) g.push(tomDRect(x + bw / 2, base - hKE, bw / 2 - 2, hKE, c512.orange, c512.orange, 1.2))
    g.push(tomDLine(x, base, x + bw, base, c512.ink, 2))
    g.push(tomDHalo(x + bw / 2, base + 22, b[0], 10, c512.ink))
    g.push(tomDHalo(x + bw / 2, base - scale - 12, b[3], 10, b[4]))
    g.push(tomDBadge(x + bw / 2, base - 14, i === 3 ? 'K' : i === 0 ? 'P' : 'P+K'))
  })
  g.push(tomDLine(100, base - scale, 720, base - scale, c512.red, 1.6, '6 4'))
  g.push(tomDHalo(716, base - scale - 8, 'the 1 J EXACT total line', 10.5, c512.red, 'end'))
  g.push(tomDPill(400, 386, 'the ledger never leaks: spring and mass trade the same 1 joule back and forth forever', 11))
  g.push(tomDTxt(400, 430, 'the v_max = 1 EXACT m·s⁻¹ reading falls out: ½·m·v² = ½·k·A² at x = 0', 10, c512.ink))
  return tomDSvg(800, 456, 'The energy swap ledger: at the swing ends all one exact joule is potential in the spring; half-way the split is a quarter potential and three quarters kinetic; at the 3-4-5 point 0.36 joules sit in the spring and 0.64 in the motion; at the middle all one exact joule is kinetic. The total line never moves.', g)
}

// ------------------------------------------------------------------
// body figure F4 — the three engines
// ------------------------------------------------------------------
const tomDF4 = (): string => {
  const g: string[] = []
  g.push(tomDTxt(400, 20, 'THE THREE ENGINES — THREE ROUTES, ONE ANSWER: 20 EXACT rad·s⁻¹', 11.5, c512.ink))
  const panel = (ox: number, title: string, lines: string[], verdict: string, col: string) => {
    g.push(tomDRect(ox, 56, 226, 260, c512.cream, c512.sep, 1.5, 8))
    g.push(tomDHalo(ox + 113, 84, title, 11, col))
    lines.forEach((s, i) => g.push(tomDTxt(ox + 16, 116 + i * 26, s, 10, c512.ink, 'start')))
    g.push(tomDRect(ox + 30, 262, 166, 40, '#eef4f2', col, 1.6, 6))
    g.push(tomDHalo(ox + 113, 288, verdict, 11, col))
  }
  panel(24, 'engine 1: stiffness', ['ωₙ = √(k/m)', '= √(800/2)', '= √400', 'the recipe route'], '20 EXACT rad·s⁻¹', c512.teal)
  panel(288, 'engine 2: energy', ['½mv² = ½kA²', 'v_max = A·ωₙ', '1 = 0.05·ωₙ', 'the ledger route'], '20 EXACT rad·s⁻¹', c512.amber)
  panel(552, 'engine 3: Rayleigh', ['δ_st = mg/k', '= 0.024525 m', 'ωₙ = √(g/δ_st)', '= √400'], '20 EXACT rad·s⁻¹', c512.orange)
  g.push(tomDArrow(250, 186, 288, 186, c512.mid, 2))
  g.push(tomDArrow(514, 186, 552, 186, c512.mid, 2))
  g.push(tomDPill(400, 344, 'one ruler, one ledger, one formula — all three land on the same pace, or your arithmetic is wrong', 11))
  g.push(tomDTxt(400, 424, 'the Rayleigh route needs NO spring constant: measure the static sag once, take √(g/δ_st)', 10, c512.ink))
  return tomDSvg(800, 456, 'The three engines side by side: the stiffness route computes the square root of 800 over 2, the energy route reads the pace from the swap ledger where the peak speed of exactly 1 metre per second equals amplitude times omega-n, and the Rayleigh route takes the square root of g over the static sag of 0.024525 metres — all three land on 20 exact radians per second.', g)
}

// ------------------------------------------------------------------
// body figure F5 — the stiffness-family map
// ------------------------------------------------------------------
const tomDF5 = (): string => {
  const g: string[] = []
  g.push(tomDTxt(400, 20, 'THE STIFFNESS-FAMILY MAP — WHO SWINGS SLOW, WHO SWINGS FAST', 11.5, c512.ink))
  const rows: [string, string, string, string][] = [
    ['m = 8 kg, k = 800', '4× the mass', '10 EXACT', 'half the pace'],
    ['m = 2 kg, k = 200', '¼ the stiffness', '10 EXACT', 'half the pace'],
    ['m = 2 kg, k = 800', 'the register', '20 EXACT', 'the home row'],
    ['m = 1 kg, k = 800', '½ the mass', '28.284271', '× √2'],
    ['m = 2 kg, k = 1600', '2× the stiffness', '28.284271', '× √2 — the SAME'],
    ['m = 2 kg, k = 3200', '4× the stiffness', '40 EXACT', 'double the pace'],
  ]
  g.push(tomDRect(60, 48, 680, 260, c512.cream, c512.sep, 1.5, 8))
  g.push(tomDTxt(80, 76, 'the family', 10.5, c512.mid, 'start'))
  g.push(tomDTxt(330, 76, 'what changed', 10.5, c512.mid, 'start'))
  g.push(tomDTxt(520, 76, 'ωₙ rad·s⁻¹', 10.5, c512.mid, 'start'))
  g.push(tomDTxt(640, 76, 'the law', 10.5, c512.mid, 'start'))
  rows.forEach((r, i) => {
    const y = 106 + i * 32
    const home = i === 2
    if (home) g.push(tomDRect(66, y - 18, 668, 28, '#eef4f2', c512.teal, 1.4, 5))
    g.push(tomDTxt(80, y, r[0], 10.5, home ? c512.tealInk : c512.ink, 'start', home ? '700' : '600'))
    g.push(tomDTxt(330, y, r[1], 10.5, c512.mid, 'start'))
    g.push(tomDTxt(520, y, r[2], 10.5, home ? c512.tealInk : c512.orange, 'start', '700'))
    g.push(tomDTxt(640, y, r[3], 10.5, c512.mid, 'start'))
  })
  g.push(tomDPill(400, 348, 'mass and stiffness pull opposite ways: heavy and soft swings slow, light and stiff swings fast', 11))
  g.push(tomDTxt(400, 424, 'halve the mass or double the stiffness — BOTH land on 28.284271: the √ ratio law at engine truth', 10, c512.ink))
  return tomDSvg(800, 456, 'The stiffness-family map: quadrupling the mass or quartering the stiffness both halve the pace to 10 exact, the register row sits at 20 exact, halving the mass and doubling the stiffness both give 28.284271, and quadrupling the stiffness doubles the pace to 40 exact.', g)
}

// ------------------------------------------------------------------
// body figure F6 — the SDOF gallery
// ------------------------------------------------------------------
const tomDF6 = (): string => {
  const g: string[] = []
  g.push(tomDTxt(400, 20, 'THE SDOF GALLERY — ONE COORDINATE EACH, EVERY ONE A SPRING AND A MASS', 11.5, c512.ink))
  // panel 1: the bouncer
  g.push(tomDRect(40, 44, 170, 200, c512.cream, c512.sep, 1.5, 8))
  g.push(tomDCirc(125, 110, 26, c512.panel, c512.ink, 2))
  g.push(tomDHalo(125, 114, 'baby', 10, c512.ink))
  g.push(tomDZig(125, 136, 125, 196, 4, c512.teal, 2))
  g.push(tomDHalo(125, 222, 'the door bouncer', 10.5, c512.ink))
  g.push(tomDHalo(125, 60, 'spring: the elastic strap', 9.8, c512.mid))
  // panel 2: the ruler
  g.push(tomDRect(230, 44, 170, 200, c512.cream, c512.sep, 1.5, 8))
  g.push(tomDRect(244, 216, 22, 14, c512.panel, c512.ink, 1.6, 3))
  g.push(tomDPoly([[266, 223], [330, 196], [388, 200]], c512.teal, 3))
  g.push(tomDHalo(310, 232, 'the twanged ruler', 10.5, c512.ink))
  g.push(tomDHalo(316, 60, 'spring: the overhang bends', 9.8, c512.mid))
  // panel 3: the car
  g.push(tomDRect(420, 44, 170, 200, c512.cream, c512.sep, 1.5, 8))
  g.push(tomDRect(446, 140, 118, 40, c512.panel, c512.ink, 2, 6))
  g.push(tomDCirc(468, 196, 12, 'none', c512.ink, 2))
  g.push(tomDCirc(542, 196, 12, 'none', c512.ink, 2))
  g.push(tomDZig(468, 180, 468, 196, 3, c512.teal, 1.8))
  g.push(tomDZig(542, 180, 542, 196, 3, c512.teal, 1.8))
  g.push(tomDHalo(505, 232, 'the car on its springs', 10.5, c512.ink))
  g.push(tomDHalo(505, 60, 'spring: the suspension', 9.8, c512.mid))
  // panel 4: the beam-disc
  g.push(tomDRect(610, 44, 170, 200, c512.cream, c512.sep, 1.5, 8))
  g.push(tomDLine(624, 160, 766, 160, c512.ink, 2.4))
  g.push(tomDEllipse705(695, 132))
  g.push(tomDHalo(695, 232, 'the shaft and its disc', 10.5, c512.ink))
  g.push(tomDHalo(695, 60, 'spring: the shaft bends', 9.8, c512.mid))
  g.push(tomDPill(400, 274, 'the coordinate is ONE per system: bounce height, tip wiggle, body bob, disc sag', 11))
  g.push(tomDTxt(400, 330, 'name the spring and the mass and ωₙ = √(k/m) prices the pace — seat 10.4 will bend the shaft for real', 10, c512.ink))
  return tomDSvg(800, 456, 'The single-degree-of-freedom gallery: a baby bouncing in a door bouncer where the strap is the spring, a ruler twanged on a desk edge where the overhang bends, a car body bobbing on its suspension springs, and a disc on a bent shaft — each system carries one coordinate and the same square-root law prices its pace.', g)
}
// small ellipse helper for the disc in F6
function tomDEllipse705(cx: number, cy: number): string {
  return `<ellipse cx="${cx}" cy="${cy}" rx="26" ry="16" fill="${c512.panel}" stroke="${c512.teal}" stroke-width="2.2"/><line x1="${cx - 18}" y1="${cy + 10}" x2="${cx + 18}" y2="${cy + 28}" stroke="${c512.ink}" stroke-width="2.4"/>`
}

// ------------------------------------------------------------------
// solution figure S1 — the three-engine cross-check panel
// ------------------------------------------------------------------
const tomDS1 = (): string => {
  const g: string[] = []
  g.push(tomDTxt(400, 20, 'S1 — THE CROSS-CHECK: THREE ENGINES, ONE NUMBER, ZERO DRIFT', 11.5, c512.ink))
  g.push(tomDRect(40, 44, 720, 210, c512.cream, c512.sep, 1.5, 8))
  const rows: [string, string, string][] = [
    ['engine', 'the arithmetic', 'the landing'],
    ['1 stiffness', '√(k/m) = √(800/2) = √400', '20 EXACT'],
    ['2 energy', 'v_max = A·ωₙ → ωₙ = 1/0.05', '20 EXACT'],
    ['2 ledger', '½·2·1² = ½·800·0.05² = 1 J EXACT', 'closes EXACTLY'],
    ['3 Rayleigh', '√(g/δ_st) = √(9.81/0.024525) = √400', '20 EXACT'],
  ]
  rows.forEach((r, i) => {
    const y = 78 + i * 34
    if (i === 0) {
      g.push(tomDTxt(70, y, r[0], 10.5, c512.mid, 'start'))
      g.push(tomDTxt(250, y, r[1], 10.5, c512.mid, 'start'))
      g.push(tomDTxt(660, y, r[2], 10.5, c512.mid, 'start'))
    } else {
      g.push(tomDBadge(58, y - 4, String(i)))
      g.push(tomDTxt(70, y, r[0], 10.5, c512.ink, 'start'))
      g.push(tomDTxt(250, y, r[1], 10.5, c512.ink, 'start'))
      g.push(tomDTxt(660, y, r[2], 10.5, i === 3 ? c512.amber : c512.tealInk, 'start', '700'))
    }
  })
  g.push(tomDPill(400, 296, 'disagreeing engines are a gift: they catch the arithmetic slip before the examiner does', 11))
  g.push(tomDTxt(400, 340, 'the compressor preview rides along: m = 50, k = 20000 squashes the SAME 0.024525 m — same ωₙ = 20 EXACT', 10, c512.ink))
  return tomDSvg(800, 376, 'The three-engine cross-check panel: the stiffness route, the energy route with the exact one-joule ledger closing, and the Rayleigh route through the static sag all land on 20 exact radians per second with zero drift between them.', g)
}

// ------------------------------------------------------------------
// solution figure S2 — the family-law panel
// ------------------------------------------------------------------
const tomDS2 = (): string => {
  const g: string[] = []
  g.push(tomDTxt(400, 20, 'S2 — THE FAMILY LAWS: 4× MASS HALVES, 4× STIFFNESS DOUBLES', 11.5, c512.ink))
  g.push(tomDRect(40, 44, 340, 210, c512.cream, c512.sep, 1.5, 8))
  g.push(tomDHalo(210, 70, 'the mass law', 11, c512.teal))
  const mrows: [string, string][] = [
    ['m = 2 (register)', '20 EXACT'],
    ['m = 8 (4×)', '10 EXACT'],
    ['m = 1 (½)', '28.284271'],
    ['the ratio law', 'ωₙ ~ 1/√m'],
  ]
  mrows.forEach((r, i) => {
    const y = 104 + i * 34
    g.push(tomDTxt(66, y, r[0], 10.5, c512.ink, 'start'))
    g.push(tomDTxt(350, y, r[1], 10.5, c512.tealInk, 'end', '700'))
  })
  g.push(tomDRect(420, 44, 340, 210, c512.cream, c512.sep, 1.5, 8))
  g.push(tomDHalo(590, 70, 'the stiffness law', 11, c512.amber))
  const krows: [string, string][] = [
    ['k = 800 (register)', '20 EXACT'],
    ['k = 200 (¼)', '10 EXACT'],
    ['k = 3200 (4×)', '40 EXACT'],
    ['the ratio law', 'ωₙ ~ √k'],
  ]
  krows.forEach((r, i) => {
    const y = 104 + i * 34
    g.push(tomDTxt(446, y, r[0], 10.5, c512.ink, 'start'))
    g.push(tomDTxt(730, y, r[1], 10.5, c512.amber, 'end', '700'))
  })
  g.push(tomDPill(400, 296, 'the √ handshake: ½ mass and 2× stiffness both land on 28.284271 — same pace, two doors', 11))
  g.push(tomDTxt(400, 340, 'design dial: soften the mount or fatten the head to slow a machine; stiffen the leg to speed it', 10, c512.ink))
  return tomDSvg(800, 376, 'The family-law panel: on the mass side, four times the mass halves the pace to 10 exact and half the mass raises it to 28.284271; on the stiffness side, a quarter stiffness halves it and four times doubles it to 40 exact; the square-root ratio laws sit under both columns.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonTom1001: Lesson = {
  id: 'tom-natural-frequency-three-engines',
  number: '10.1',
  title: 'Natural Frequency by Three Engines',
  concepts: [
    'the single-degree-of-freedom system',
    'the stiffness engine',
    'the energy engine',
    'the Rayleigh static-deflection engine',
    'the natural frequency',
    'the natural period',
    'the energy swap ledger',
    'the stiffness-family laws',
  ],
  objectives: [
    'Write the equation of motion of a spring-mass system and read ωₙ = √(k/m) off it so you can price any one-coordinate system.',
    'Run the energy swap ledger to land v_max = A·ωₙ and the 1 J closing so you can prove the pace without the stiffness route.',
    'Use the Rayleigh ruler ωₙ = √(g/δ_st) from one static-sag measurement so you can price real hardware with a tape measure.',
    'Apply the family laws (4× mass halves, 4× k doubles, the √ handshake) so you can design a pace, not just compute one.',
  ],
  prerequisites: ['tom-gyroscopic-stability-priced'],
  sources: ['eng-tm-ch10-feynman-oscillator', 'eng-tm-ch10-univphys-periodic', 'gate-2026-me-syllabus'],
  blocks: [
    { kind: 'para', text: 'Press a plastic ruler against the edge of a desk and let the overhang hang free. Now flick it, gently. It wiggles. Flick it hard. It wiggles again — and if you watch closely, the wiggle takes the SAME time whether you flicked hard or soft. The pace belongs to the ruler, not to your finger. Try a baby in a door bouncer: one bounce, two bounces — the rhythm stays the same no matter who gave the first push. This chapter names that pace and prices it. The pace is called the natural frequency, and this seat reaches it by THREE different roads — a formula road, an energy road, and a one-measurement road — and all three must land on the same number, or something is wrong. Our register system for the whole chapter is a mass of m = 2 kg riding a spring of k = 800 N·m⁻¹. It swings with amplitude A = 0.05 m, and its pace is ωₙ = 20 EXACT rad·s⁻¹ — one natural period of Tₙ = 0.314159 s. Keep those numbers warm. Everything in this seat, and most of what follows in the book, is the story of who swings at what pace and why.' },
    { kind: 'figure', caption: 'fig 10.1.1 — the register oscillator: one wall, one spring k = 800 N·m⁻¹, one mass m = 2 kg, one coordinate x, one swing A = 0.05 m — and one pace, ωₙ = 20 EXACT rad·s⁻¹.', svg: tomDF1() },
    { kind: 'heading', text: 'The equation of motion' },
    { kind: 'para', text: 'Start with the only two actors. The spring pulls the mass toward rest with a force that grows with the stretch: pull it x metres off rest and the spring answers with k·x, always pointing home. The mass answers forces the way Newton taught: m·ẍ, mass times acceleration. Put them together and you get the cleanest equation in machine dynamics: m·ẍ = −k·x. Read it slowly. The pull-back grows with the distance out, and it always pushes TOWARD rest — that is the minus sign. Nothing else acts (no drag yet, no motor yet). The whole motion is carried by ONE number, x, the slide of the mass: name x and you have named everything. In five-year-old words: one toy on one spring, and one number — how far it is from home — tells the whole story.' },
    { kind: 'callout', tone: 'definition', title: 'The single-degree-of-freedom system, formally and in five-year-old words', text: 'A single-degree-of-freedom system is said to be a system whose configuration at every instant is fixed by ONE coordinate — here x, the slide of the mass against the spring — so a single function of time carries the whole motion. For our register system, m = 2 kg on k = 800 N·m⁻¹, that coordinate is the horizontal slide x. In five-year-old words: some toys need many numbers to describe them; this toy needs one — how far it has slid. One number, one story.' },
    { kind: 'para', text: 'Now guess the shape of the motion. The pull-back grows as x grows, so the mass decelerates as it leaves home and accelerates as it returns — that is the signature of a cosine. Try the guess x = A·cos(ωₙt): twice-differentiate to get ẍ = −ωₙ²·cos(ωₙt), feed both into m·ẍ = −k·x, and the cosines cancel to leave the condition m·ωₙ² = k. The pace is not negotiable: it is fixed by the two ingredients, and the guess only works at one speed. Solve it: ωₙ² = k/m. Any size of swing, any starting moment — but always this pace. The system carries its own metronome inside it. And because cosine and sine both solve the equation (they differ only by a time shift), the full motion is x(t) = A·cos(ωₙt) + B·sin(ωₙt): the two constants A and B soak up how far you pulled and how fast you let go, but the PACE never changes. Can you feel why that is the deep fact? The start is your choice. The tempo is not.' },
    { kind: 'callout', tone: 'theorem', title: 'The natural frequency, formally and in five-year-old words', text: 'The natural circular frequency of a spring-mass system is said to be ωₙ = √(k/m) rad·s⁻¹, with the natural frequency fₙ = ωₙ/2π in hertz and the natural period Tₙ = 2π/ωₙ in seconds; it depends only on the system — the stiffness k and the mass m — and never on the size of the motion. For the register system, ωₙ = √(800/2) = 20 EXACT rad·s⁻¹, fₙ = 3.183099 Hz, Tₙ = 0.314159 s. In five-year-old words: the toy carries its own metronome. You choose how big the swing is; the swing\'s SPEED was decided the day the spring and the mass were bolted together.' },
    { kind: 'para', text: 'The general solution deserves one more friendly look, because it quietly hands you the STARTING rules for free. The two constants A and B are not decoration — they are the two facts you know about any real start: where the mass was, and how fast it was moving when you let go. Release it from rest at x = 0.05 m and the answer is pure cosine: A = 0.05, B = 0 (no initial speed means no sine term). Give it a shove from the rest point instead and the answer is pure sine: A = 0, B carries the shove. Start it somewhere in between — pulled to 0.03 m and pushed — and the two blend, with the blend angle set by the ratio of the two starts. Every motion the system can ever perform is a family portrait with these two dials, and the metronome never appears among them. That is the sentence to carry into the exercises: the START sets the portrait; the INGREDIENTS set the tempo. Examiners who ask "why does the amplitude not change the period?" are really asking "where did the amplitude go in your derivation?" — and the answer is: it cancelled, honestly, at the one step where the cosine had to agree with the equation.' },
    { kind: 'heading', text: 'Engine one: the stiffness route' },
    { kind: 'para', text: 'The first road is the formula we just earned, and the register makes it beautiful. Engine one says: read the two ingredients and divide. ωₙ = √(k/m) = √(800/2) = √400 = 20 EXACT rad·s⁻¹ — no rounding, no approximation, a perfect square. Convert to the units you will actually say out loud: fₙ = ωₙ/2π = 20/6.283185 = 3.183099 Hz — about three and a bit wiggles every second. The natural period is the reciprocal rhythm: Tₙ = 2π/ωₙ = 0.314159 s — a bit under a third of a second per full back-and-forth. Slice that period and the quarters come out even: a quarter period, from one end of the swing to the middle, is Tₙ/4 = 0.078540 s. That is the time the mass spends falling from its turning point to top speed. Four such quarters make the lap. Keep the picture: 20 EXACT is the pace in rad·s⁻¹, 3.183099 is the same pace in wiggles per second, 0.314159 is the same pace in seconds per wiggle — one fact wearing three coats.' },
    { kind: 'figure', caption: 'fig 10.1.2 — the cosine walk: x(t) = A·cos(ωₙt) for two natural periods; the swing stays inside ±0.05 m, repeats every Tₙ = 0.314159 s, runs fastest through the middle (v_max = 1 EXACT m·s⁻¹) and turns hardest at the ends (a_max = 20 EXACT m·s⁻²).', svg: tomDF2() },
    { kind: 'para', text: 'The three coats of one pace are worth a slow walk, because exam questions switch coats mid-sentence and the unwary trip. The radian coat — 20 EXACT rad·s⁻¹ — is the derivation\'s native tongue: it is what √(k/m) hands you, and it is what every formula in this chapter wants. The hertz coat — 3.183099 Hz — is the conversational one: about three full wiggles every second, a pace your eye can literally follow on the twanged ruler. The seconds coat — Tₙ = 0.314159 s — is the stopwatch coat: how long one lap takes, and the one you will actually measure with a phone against a real oscillator. Convert without fear: multiply by 2π to go from hertz to radians, divide by 2π to go back, and flip for the period. One caution to carry: rad·s⁻¹ and Hz are NOT the same number wearing different hats — 20 rad·s⁻¹ is 3.183099 Hz, and writing 20 Hz on an answer sheet is the classic slip this chapter exists to cure. The quarter period, 0.078540 s, is the practical slice: it is the fall from turning point to top speed, and it is the number a stopwatch user actually times first.' },
    { kind: 'heading', text: 'Engine two: the energy route' },
    { kind: 'para', text: 'The second road never touches the formula. It watches the ENERGY, and the energy tells the pace for free. Two kinds of energy live in this system. The spring stores potential energy — the amount grows with the square of the stretch: PE = ½·k·x². The mass carries kinetic energy — the amount grows with the square of the speed: KE = ½·m·v². No drag acts, so the total never changes: the spring and the mass trade the same sum back and forth forever. Follow one full swing and watch the trade. At the far end of the swing the mass stops for an instant — all the energy sits in the stretched spring: PE = ½·k·A² = ½·800·0.0025 = 1 EXACT J. At the middle the spring is relaxed — all the energy rides the mass: KE = ½·m·v_max², and this must equal the same 1 J EXACT. Solve for the top speed: v_max = √(2·1/2) = 1 EXACT m·s⁻¹. Now the punchline: the same trade says v_max = A·ωₙ — the top speed is amplitude times pace — so ωₙ = v_max/A = 1/0.05 = 20 EXACT rad·s⁻¹. The ledger just derived the frequency, with no calculus at all. In five-year-old words: count the coins at the slowest moment, count them at the fastest moment, and the exchange rate hands you the tempo.' },
    { kind: 'para', text: 'The ledger earns its keep in the middle of the swing too, where the split is at its prettiest. At exactly half-amplitude, x = A/2, the spring holds PE = ½·k·(A/2)² = ¼ of the full 0.25 J — one quarter of the ledger — and the mass carries the rest: KE = 0.75 J, three quarters. The square in ½kx² is why the split is lopsided: halve the stretch and you quarter the stored energy. And there is a gorgeous middle stop on the route: at x = 0.03 m the geometry makes a 3-4-5 triangle. The stretch is 0.6 of the amplitude (0.03/0.05), so the speed must be 0.8 of the top speed: v = 0.8 EXACT m·s⁻¹ — the same 3-4-5 family Pythagoras gave the carpenters. Check the ledger there: PE = ½·800·0.0009 = 0.36 J, KE = ½·2·0.64 = 0.64 J, sum 1 J EXACT. The engine also prices the turning-point violence: at the ends the acceleration is a_max = A·ωₙ² = 0.05 × 400 = 20 EXACT m·s⁻² — twice gravity, at the ends of a five-centimetre swing. Big machines pay this at full scale.' },
    { kind: 'figure', caption: 'fig 10.1.3 — the energy swap ledger: the same 1 J EXACT trades between spring and mass; the end holds PE 1 J, half-way splits ¼ + ¾, the 3-4-5 point splits 0.36 + 0.64, the middle holds KE 1 J — the total line never moves.', svg: tomDF3() },
    { kind: 'para', text: 'Why do SQUARES own this whole subject? Look at the two energy laws side by side: the spring stores ½·k·x², the mass carries ½·m·v² — both square their input. Squares make the ledger lopsided in a useful way: halve the stretch and you QUARTER the stored spring energy (the 0.25 J at A/2), while the speed only halves to keep the ledger balanced (0.866025 m·s⁻¹ at A/2, since √(3/4) = 0.866025). Squares also make the two portraits complement: at any instant the stretch fraction (x/A) and the speed fraction (v/(A·ωₙ)) square-sum to one — 0.6² + 0.8² = 1 EXACT at the 3-4-5 point, 0.5² + 0.866025² = 1 at half-amplitude. The mass and the spring are never both rich; one\'s gain is the other\'s bill, to the last decimal. And the a_max reading deserves respect: at the turning points the mass briefly carries 20 EXACT m·s⁻² — twice gravity — from a five-centimetre swing. Scale that to a machine head of real size and the turning-point forces become the bearing-sizing question that seat 10.4\'s whirl ledger will price again from the rotating side.' },
    { kind: 'heading', text: 'Engine three: the Rayleigh route' },
    { kind: 'para', text: 'The third road is the one engineers use when the hardware is real and the spring constant is not written on it. Lord Rayleigh asked a lazy question with a powerful answer: what does the system do at REST? The mass sits on the spring and squashes it by the static deflection δ_st = m·g/k — for the register, δ_st = 2 × 9.81/800 = 0.024525 m, about two and a half centimetres of sag. Now rearrange the stiffness engine: k = m·g/δ_st, so ωₙ² = k/m = g/δ_st. The masses cancel. The frequency depends only on the sag: ωₙ = √(g/δ_st). Check it on the register: g/δ_st = 9.81/0.024525 = 400 EXACT, and √400 = 20 EXACT rad·s⁻¹ — the third engine lands on the same number with zero drift. One ruler measurement — how far the weight squashes the spring — prices the whole system. No spring tester, no calculus, no stopwatch. In five-year-old words: press the toy down gently and see how far it sinks; that one number, run through a square root, IS the tempo.' },
    { kind: 'callout', tone: 'definition', title: 'The Rayleigh method, formally and in five-year-old words', text: 'The Rayleigh method is said to price a natural frequency from the static deflection δ_st the system suffers under its own weight as ωₙ = √(g/δ_st) — the one-mass case of the broader Rayleigh ratio that bears his name. For the register, the sag is 0.024525 m and g/δ_st = 400 EXACT, so ωₙ = 20 EXACT rad·s⁻¹. In five-year-old words: the sag IS the spring test. Heavy head, soft spring — big sag, slow tempo. Stiff leg, light head — small sag, quick tempo.' },
    { kind: 'para', text: 'And the compressor of seat 10.3 is already hiding in this engine. Take a machine of m = 50 kg on mounts of k = 20,000 N·m⁻¹: the sag is δ_st = 50 × 9.81/20000 = 0.024525 m — the SAME squash as the register, digit for digit — so the same engine returns ωₙ = 20 EXACT rad·s⁻¹. Fifty kilograms on twenty-thousand-per-metre mounts sits at exactly the pace of two kilograms on eight hundred. That is the Rayleigh route\'s quiet lesson: nature books the tempo by the SQUASH, not by the mass. When seat 10.3 needs to isolate that compressor from its floor, the whole design question will be "how much sag do we allow the mounts?" — because sag and frequency are the same dial. File the number 0.024525 m warmly; it comes back with a floor under it.' },
    { kind: 'para', text: 'A short sag catalogue makes the Rayleigh engine a working tool rather than a formula. The register\'s sag of 0.024525 m priced 20 EXACT rad·s⁻¹. Double the sag to 0.049050 m — a softer spring or a heavier head — and g/δ_st halves to 200, giving √200 = 14.142136 rad·s⁻¹. Double it again to 0.098100 m and the pace halves cleanly to 10 EXACT (√100). Squash ten times the register sag — 0.245250 m — and the pace drops to √40 = 6.324555 rad·s⁻¹: a barge of a system, slow as a porch swing. Read the pattern: the pace falls as the SQUARE ROOT of the sag, so a factor of four in sag buys only a factor of two in slowness. That asymmetry is the design lesson hiding in the engine: meaningful slowing costs real space. The compressor of seat 10.3 will spend exactly this currency — its mounts may not sag more than the machine\'s pipe connections allow — and the shaft of seat 10.4 will read the same ruler from the other end, where a THIN sag (a stiff shaft) is the goal and every millimetre of droop pushes the danger line down. One ruler, two design temperaments.' },
    { kind: 'figure', caption: 'fig 10.1.4 — the three engines side by side: stiffness √400, the energy ledger closing at 1 J EXACT, and the Rayleigh sag √(g/0.024525) — three routes, one landing at 20 EXACT rad·s⁻¹.', svg: tomDF4() },
    { kind: 'heading', text: 'The stiffness-family laws' },
    { kind: 'para', text: 'One formula, and already a design handbook. The family laws are the square root talking. QUADRUPLE the mass, keep the spring: ωₙ = √(800/8) = 10 EXACT — four times the inertia, HALF the pace. QUARTER the stiffness instead, keep the mass: ωₙ = √(200/2) = 10 EXACT — the same slowing by the other door. QUADRUPLE the stiffness: ωₙ = √(3200/2) = 40 EXACT — four times the leg, double the pace. Now the handshake that examiners love: HALVE the mass (m = 1, k = 800) gives √800 = 28.284271; DOUBLE the stiffness (m = 2, k = 1600) gives √800 = 28.284271 — the same number to six decimals, from two different edits. The square root makes mass and stiffness pull in opposite directions with the same √ grip: heavy-and-soft is slow, light-and-stiff is fast, and every halving or doubling of an ingredient moves the pace by a clean factor of √2. When a machine runs too close to a bad pace, these are the four dials — and seat 10.3 will turn the softest one on purpose.' },
    { kind: 'figure', caption: 'fig 10.1.5 — the stiffness-family map: six families, one register row, the 4×-mass and ¼-k doors both landing at 10 EXACT, the ½-mass and 2×-k handshake landing together at 28.284271, and 4× stiffness doubling to 40 EXACT.', svg: tomDF5() },
    { kind: 'para', text: 'One worked design walk makes the family laws a habit instead of a table. Suppose the register pace of 20 EXACT is DANGEROUS for a machine that must run at a pace near it (seat 10.3 will show why running near your own pace is the one thing a mounted machine must never do), and the designer wants 10 EXACT — half the tempo. The family offers three doors. Door one: quadruple the mass to m = 8 kg on the same spring — heavy, and often impossible. Door two: quarter the stiffness to k = 200 N·m⁻¹ — the soft-mount door, and the one real designers open, at the price of a sag that grows four-fold (0.024525 → 0.098100 m — the compressor\'s own trade, pre-priced here). Door three: do BOTH a little — m = 4 kg with k = 400 N·m⁻¹ gives √(400/4) = 10 EXACT too, splitting the edits. Notice what ALL doors share: the ratio k/m fell by four, because that ratio is the whole story. The pace never remembers which door you used. When seat 10.3 prices the compressor\'s isolation, remember this walk: the design conversation is always "how do we move the ratio?", and the sag catalogue is where the answer lives.' },
    { kind: 'example', title: 'The register oscillator, priced three ways', steps: [
      'Sol. The stiffness engine: ωₙ = √(k/m) = √(800/2) = √400 = 20 EXACT rad·s⁻¹, so fₙ = 20/2π = 3.183099 Hz and Tₙ = 2π/20 = 0.314159 s.',
      'Now, the energy engine: at the ends PE = ½·k·A² = ½·800·0.0025 = 1 EXACT J; at the middle ½·m·v_max² must equal it, so v_max = 1 EXACT m·s⁻¹, and v_max = A·ωₙ gives ωₙ = 1/0.05 = 20 EXACT rad·s⁻¹.',
      'So, the ledger mid-stops: at A/2 the split is 0.25 J + 0.75 J; at the 3-4-5 point (x = 0.03 m) it is 0.36 J + 0.64 J = 1 J EXACT, with v = 0.8 EXACT m·s⁻¹.',
      'Hence the Rayleigh engine: δ_st = m·g/k = 0.024525 m, g/δ_st = 400 EXACT, ωₙ = √400 = 20 EXACT — three engines, one landing, zero drift.',
      '∴ ωₙ = 20 EXACT rad·s⁻¹ (fₙ = 3.183099 Hz, Tₙ = 0.314159 s), v_max = 1 EXACT m·s⁻¹, a_max = 20 EXACT m·s⁻², sag 0.024525 m — priced three ways and agreeing to the last digit.',
    ], answer: 'ωₙ = √(k/m) = 20 EXACT rad·s⁻¹ by all three engines (stiffness √400; energy ledger 1 J EXACT → v_max = 1 EXACT → ωₙ = v_max/A; Rayleigh √(g/0.024525)); fₙ = 3.183099 Hz; Tₙ = 0.314159 s.' },
    { kind: 'figure', caption: 'fig 10.1.6 — the SDOF gallery: the door bouncer (strap = spring, baby = mass), the twanged ruler (overhang = spring, tip = mass), the car on its suspension (springs = springs, body = mass), and the shaft with its disc (bending shaft = spring, disc = mass) — one coordinate each, one law for all.', svg: tomDF6() },
    { kind: 'heading', text: 'Where the frequency comes from' },
    { kind: 'para', text: 'Look back at the three engines and notice they all failed in the same place if you let them: with no spring there is no restoring pull, and the equation of motion loses its minus sign — the mass just drifts. With no mass, there is nothing to accelerate — k·x = 0 says rest, instantly. The pace is a two-ingredient recipe: stiffness makes the tempo WANT to happen, mass makes it take TIME to happen. That is why the square root has one ingredient upstairs and one downstairs, and why every real frequency question starts with the same two-part homework: what plays the spring, and what plays the mass? The bouncer answers "strap and baby". The ruler answers "the overhang and the tip". The car answers "suspension and body". Seat 10.4 will answer "the bent shaft and the disc" — and the same square root will price the speed at which a whole rotor line must not run. One law, endlessly re-dressed.' },
    { kind: 'para', text: 'One honest boundary before the exercises, because it keeps the whole chapter honest. Everything in this seat swung FREE — pushed once, then left alone, no drag, no motor. The real world adds two riders. The first is damping: a drag force that eats the ledger, so the 1 J trickles away as heat and the swing dies — seat 10.2 prices the three regimes of that dying, and the door closer that glides home without slamming. The second is forcing: a motor that pushes the mass every cycle, so the system swings at the DRIVER\'s pace, not its own — and near the natural pace that push lands with brutal efficiency, which is both the resonance story and the isolation story of seat 10.3. The free pace you priced here is the skeleton the next two seats hang the real world on. Price it right, by three engines, and nothing later can surprise you.' },
    { kind: 'terms', items: [
      { term: 'Single-degree-of-freedom system', def: 'A system whose whole motion is fixed by one coordinate, such as the slide x of a mass on a spring. In five-year-old words: one number tells the whole story.' },
      { term: 'Stiffness k', def: 'The spring\'s pull per metre of stretch, in N·m⁻¹ — for the register, 800. In five-year-old words: how hard the spring yanks home.' },
      { term: 'Natural circular frequency ωₙ', def: 'The system\'s own pace in rad·s⁻¹, ωₙ = √(k/m) — for the register, 20 EXACT. In five-year-old words: the toy\'s built-in metronome.' },
      { term: 'Natural frequency fₙ', def: 'The same pace in hertz, fₙ = ωₙ/2π — for the register, 3.183099 Hz. In five-year-old words: wiggles per second.' },
      { term: 'Natural period Tₙ', def: 'Seconds per full back-and-forth, Tₙ = 2π/ωₙ — for the register, 0.314159 s. In five-year-old words: one lap of the wiggle.' },
      { term: 'Static deflection δ_st', def: 'The sag the mass presses into the spring at rest, δ_st = m·g/k — for the register, 0.024525 m. In five-year-old words: how far the weight squashes the spring.' },
      { term: 'Rayleigh method', def: 'Pricing the natural frequency from the static sag alone: ωₙ = √(g/δ_st). In five-year-old words: one ruler measurement is the whole spring test.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 10.1', items: [
      { q: 'The register oscillator has k = 800 N·m⁻¹ and m = 2 kg. What is its natural circular frequency?',
        options: ['400 rad·s⁻¹', '20 EXACT rad·s⁻¹', '3.183099 rad·s⁻¹', '28.284271 rad·s⁻¹', '10 EXACT rad·s⁻¹'],
        answer: 1,
        explain: 'ωₙ = √(k/m) = √(800/2) = √400 = 20 EXACT rad·s⁻¹. Option a quotes k/m without the square root, option e is the 4×-mass family pace, option d is the √2-handshake pace, and option c is the hertz value wearing rad·s⁻¹ clothes.' },
      { q: 'At half-amplitude (x = A/2), how does the register\'s 1 J ledger split?',
        options: ['PE 0.5 J + KE 0.5 J, an even split', 'PE 0.75 J + KE 0.25 J', 'PE 0.25 J + KE 0.75 J, because the stretch squared quarters', 'PE 1 J + KE 0 J everywhere', 'The ledger cannot be split except at the ends'],
        answer: 2,
        explain: 'PE = ½·k·(A/2)² = ¼ of ½kA² = 0.25 J, so the mass carries 0.75 J. Halving the stretch quarters the stored energy — the square in ½kx² is the lopsidedness.' },
      { q: 'The mass squashes its spring 0.024525 m at rest. What does the Rayleigh engine return?',
        options: ['√(δ_st/g) = 0.05 rad·s⁻¹', '√(g/δ_st) = 20 EXACT rad·s⁻¹', 'g/δ_st = 400 rad·s⁻¹ without the root', '9.81/0.024525 Hz', 'It cannot price anything without k'],
        answer: 1,
        explain: 'ωₙ = √(g/δ_st) = √(9.81/0.024525) = √400 = 20 EXACT rad·s⁻¹ — the third engine lands exactly on the stiffness route. Option c forgets the square root; the whole point is that no spring constant is needed.' },
      { q: 'A family member has 4× the mass on the same spring. Its pace is:',
        options: ['4× the register pace = 80 rad·s⁻¹', '2× the register pace = 40 rad·s⁻¹', 'unchanged at 20 rad·s⁻¹', '10 EXACT rad·s⁻¹ — 4× mass halves the pace', '√(1/4) of nothing — pace does not depend on mass'],
        answer: 3,
        explain: 'ωₙ = √(800/8) = √100 = 10 EXACT rad·s⁻¹. The mass sits UNDER the square root, so 4× the mass gives √(1/4) = half the pace. Quadrupling the stiffness instead would double it to 40 EXACT.' },
      { q: 'At the 3-4-5 point x = 0.03 m, what does the energy ledger hand you?',
        options: ['v = 1 EXACT m·s⁻¹, all kinetic', 'v = 0.6 m·s⁻¹ and PE 0.64 J', 'Nothing — the ledger only closes at the middle', 'v = 0.05 m·s⁻¹ and PE 1 J', 'v = 0.8 EXACT m·s⁻¹ with the ledger closing at 1 J EXACT'],
        answer: 4,
        explain: 'x/A = 0.6, so v/(A·ωₙ) = 0.8 by the 3-4-5 triangle: v = 0.8 EXACT m·s⁻¹. The ledger closes: PE 0.36 J + KE 0.64 J = 1 J EXACT. The square-complement pairing (0.6 stretch, 0.8 speed) is the Pythagoras gift.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 10.1', sets: [
      { level: 'L1', questions: [
        { q: 'Price ωₙ, fₙ and Tₙ for the register oscillator (m = 2 kg, k = 800 N·m⁻¹).',
          solution: [
            'Sol. The stiffness engine: ωₙ = √(k/m) = √(800/2) = √400 = 20 EXACT rad·s⁻¹.',
            'Now, the hertz coat: fₙ = ωₙ/2π = 20/6.283185 = 3.183099 Hz.',
            'So, the seconds coat: Tₙ = 2π/ωₙ = 0.314159 s — one full wiggle per period.',
            'Hence the quarter slice: Tₙ/4 = 0.078540 s from end to middle.',
            '∴ ωₙ = 20 EXACT rad·s⁻¹; fₙ = 3.183099 Hz; Tₙ = 0.314159 s.',
          ], answer: 'ωₙ = 20 EXACT rad·s⁻¹; fₙ = 3.183099 Hz; Tₙ = 2π/20 = 0.314159 s (quarter period 0.078540 s).' },
        { q: 'The register swings at A = 0.05 m. Price the top speed and the end acceleration.',
          solution: [
            'Sol. The ledger at the middle: v_max = A·ωₙ = 0.05 × 20 = 1 EXACT m·s⁻¹.',
            'Now, the ends: a_max = A·ωₙ² = 0.05 × 400 = 20 EXACT m·s⁻².',
            'So, the check: 20 m·s⁻² is about 2g — the turning points are violent for their size.',
            'Hence small swings on stiff springs still hit hard accelerations at the ends.',
            '∴ v_max = 1 EXACT m·s⁻¹; a_max = 20 EXACT m·s⁻².',
          ], answer: 'v_max = A·ωₙ = 1 EXACT m·s⁻¹; a_max = A·ωₙ² = 20 EXACT m·s⁻² (about 2g at the ends).' },
        { q: 'How far does the register mass squash its spring at rest, and what frequency does that sag price?',
          solution: [
            'Sol. The sag: δ_st = m·g/k = 2 × 9.81/800 = 0.024525 m.',
            'Now, the Rayleigh engine: g/δ_st = 9.81/0.024525 = 400 EXACT.',
            'So, the root: ωₙ = √400 = 20 EXACT rad·s⁻¹ — the same landing as engine one.',
            'Hence one ruler measurement repriced the whole system, no spring tester needed.',
            '∴ δ_st = 0.024525 m and ωₙ = 20 EXACT rad·s⁻¹ by the sag route.',
          ], answer: 'δ_st = 0.024525 m; ωₙ = √(g/δ_st) = √400 = 20 EXACT rad·s⁻¹.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Walk the energy ledger at x = A/2 and at the 3-4-5 point x = 0.03 m, and show both close.',
          solution: [
            'Sol. At A/2: PE = ½·800·(0.025)² = 0.25 J; KE = 1 − 0.25 = 0.75 J.',
            'Now, the speed there: v = ωₙ·√(A² − x²) = 20·√(0.0025 − 0.000625) = 20·0.043301 = 0.866025 m·s⁻¹.',
            'So, at the 3-4-5 point: PE = ½·800·0.0009 = 0.36 J, v = 20·√0.0016 = 0.8 EXACT m·s⁻¹, KE = 0.64 J.',
            'Hence both ledgers close at 1 J EXACT — the square-complement trade never leaks.',
            '∴ A/2 splits 0.25/0.75; the 3-4-5 point splits 0.36/0.64 at v = 0.8 EXACT m·s⁻¹.',
          ], answer: 'At x = A/2: PE 0.25 J + KE 0.75 J; at x = 0.03 m: PE 0.36 J + KE 0.64 J = 1 J EXACT with v = 0.8 EXACT m·s⁻¹.', figures: [{ caption: 'the cross-check witness: the three engines and both mid-stops land on the same 20 EXACT pace and the same 1 J ledger with zero drift', svg: tomDS1() }] },
        { q: 'A family member carries m = 8 kg on the same k = 800 N·m⁻¹ spring. Price its pace and compare.',
          solution: [
            'Sol. The stiffness engine: ωₙ = √(800/8) = √100 = 10 EXACT rad·s⁻¹.',
            'Now, the family law: 4× the mass sits under the root, √(1/4) = ½ — half the pace.',
            'So, the period: Tₙ = 2π/10 = 0.628319 s, double the register lap.',
            'Hence heavy and soft swings slow: the same spring walks a fatter head at half speed.',
            '∴ ωₙ = 10 EXACT rad·s⁻¹, Tₙ = 0.628319 s — exactly half the register pace.',
          ], answer: 'ωₙ = √(800/8) = 10 EXACT rad·s⁻¹ (Tₙ = 0.628319 s) — 4× the mass halves the pace.' },
        { q: 'The register spring is replaced by one of k = 3200 N·m⁻¹, mass unchanged. Price the new pace.',
          solution: [
            'Sol. The stiffness engine: ωₙ = √(3200/2) = √1600 = 40 EXACT rad·s⁻¹.',
            'Now, the family law: 4× the stiffness sits ON TOP of the root — double the pace.',
            'So, the sag shrinks too: δ_st = 2 × 9.81/3200 = 0.006131 m, and g/δ_st = 1600 EXACT.',
            'Hence the Rayleigh engine agrees: √1600 = 40 EXACT — stiff and quick, sag and small.',
            '∴ ωₙ = 40 EXACT rad·s⁻¹, δ_st = 0.006131 m — double pace, quarter sag.',
          ], answer: 'ωₙ = √(3200/2) = 40 EXACT rad·s⁻¹; the sag quarters to 0.006131 m and the Rayleigh root agrees.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Show that halving the mass and doubling the stiffness give the SAME pace, and price it.',
          solution: [
            'Sol. Halve the mass: ωₙ = √(800/1) = √800 = 28.284271 rad·s⁻¹.',
            'Now, double the stiffness: ωₙ = √(1600/2) = √800 = 28.284271 rad·s⁻¹.',
            'So, the two edits land on the same number to six decimals — the √ handshake.',
            'Hence one factor of 2 anywhere under the root moves the pace by √2, from either door.',
            '∴ Both edits give ωₙ = 28.284271 rad·s⁻¹ (= 20√2).',
          ], answer: 'ωₙ = √800 = 28.284271 rad·s⁻¹ from either edit — the √ ratio law makes one factor of 2 cost √2 wherever it sits.' },
        { q: 'A machine of m = 50 kg must sit at ωₙ = 20 EXACT rad·s⁻¹. What mount stiffness and sag does that ask?',
          solution: [
            'Sol. The stiffness engine inverted: k = m·ωₙ² = 50 × 400 = 20000 N·m⁻¹.',
            'Now, the sag: δ_st = m·g/k = 50 × 9.81/20000 = 0.024525 m.',
            'So, the Rayleigh check: g/δ_st = 400 EXACT, √ = 20 EXACT — the engines agree.',
            'Hence the compressor of seat 10.3 books exactly the register pace: the same squash, the same tempo.',
            '∴ k = 20000 N·m⁻¹, δ_st = 0.024525 m, ωₙ = 20 EXACT rad·s⁻¹.',
          ], answer: 'k = m·ωₙ² = 20000 N·m⁻¹ gives δ_st = 0.024525 m and ωₙ = 20 EXACT rad·s⁻¹ — the register squash, priced for the compressor.' },
        { q: 'Explain in two sentences why the natural pace cannot depend on how hard you press.',
          solution: [
            'Sol. The pace condition came from m·ωₙ² = k — an identity between the two INGREDIENTS, with the amplitude cancelled out.',
            'Now, the amplitude A rides only in the size of x(t), never in the condition the cosine must satisfy.',
            'So, any size of swing obeys the same tempo: the metronome is bolted to k and m, not to your finger.',
            'Hence flicking harder changes the height and the speeds, never the period.',
            '∴ The pace is the system\'s own: ωₙ = √(k/m), independent of A.',
          ], answer: 'The cosine guess only works when m·ωₙ² = k; the amplitude cancels out of that condition, so the pace depends on the ingredients alone and never on how hard the system was started.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Derive ωₙ² = k/m from the equation of motion, naming every step a reader must check.',
          solution: [
            'Sol. The pull-back: stretch x gives force k·x toward rest, so m·ẍ = −k·x.',
            'Now, the guess: try x = A·cos(ωₙt), so ẍ = −A·ωₙ²·cos(ωₙt).',
            'So, feed it in: −m·A·ωₙ²·cos(ωₙt) = −k·A·cos(ωₙt); the cosine and amplitude cancel.',
            'Hence the condition m·ωₙ² = k — the ONLY pace the guess permits: ωₙ = √(k/m).',
            '∴ ωₙ² = k/m, with the general motion x(t) = A·cos(ωₙt) + B·sin(ωₙt) at that pace.',
          ], answer: 'Substituting x = A·cos(ωₙt) into m·ẍ = −k·x leaves m·ωₙ²·cos(ωₙt) = k·cos(ωₙt); the cosine cancels, forcing ωₙ² = k/m — the pace the equation permits.' },
        { q: 'Derive the Rayleigh ruler ωₙ = √(g/δ_st) from the stiffness engine, and state what it buys you.',
          solution: [
            'Sol. At rest the spring carries the weight: k·δ_st = m·g, so k = m·g/δ_st.',
            'Now, feed that k into the stiffness engine: ωₙ² = k/m = (m·g/δ_st)/m = g/δ_st.',
            'So, the mass cancels: ωₙ = √(g/δ_st) — the sag alone prices the pace.',
            'Hence one measurement replaces a spring test: sag 0.024525 m gave 400 EXACT and 20 EXACT.',
            '∴ ωₙ = √(g/δ_st); the buy is a one-ruler frequency test for any one-mass system.',
          ], answer: 'k·δ_st = m·g gives k = m·g/δ_st; substituting into ωₙ² = k/m cancels m and leaves ωₙ = √(g/δ_st) — the static sag is the whole spring test.' },
        { q: 'A designer wants the register pace doubled without touching the spring. What mass serves, and what sag results?',
          solution: [
            'Sol. The target: ωₙ = 40 EXACT rad·s⁻¹ on k = 800 N·m⁻¹.',
            'Now, invert the engine: m = k/ωₙ² = 800/1600 = 0.5 kg EXACT.',
            'So, the sag: δ_st = 0.5 × 9.81/800 = 0.006131 m, and g/δ_st = 1600 EXACT.',
            'Hence quarter the mass, double the pace, quarter the sag — all three dials agree.',
            '∴ m = 0.5 kg EXACT serves; δ_st = 0.006131 m; the Rayleigh root confirms 40 EXACT.',
          ], answer: 'm = k/ωₙ² = 800/1600 = 0.5 kg EXACT; the sag drops to 0.006131 m and √(g/δ_st) = 40 EXACT confirms the doubled pace.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Two systems share one spring k = 800 N·m⁻¹: head P of 2 kg and head Q of 8 kg. Price both paces and the beat between them.',
          solution: [
            'Sol. Head P: ωₙ = √(800/2) = 20 EXACT rad·s⁻¹ (the register).',
            'Now, head Q: ωₙ = √(800/8) = 10 EXACT rad·s⁻¹ — half the pace.',
            'So, in hertz: P at 3.183099 Hz, Q at 1.591550 Hz — a clean 2:1 ratio.',
            'Hence released together they realign every 0.628319 s (Q\'s lap): the beat IS the ratio.',
            '∴ P 20 EXACT / Q 10 EXACT rad·s⁻¹; fₙ 3.183099 / 1.591550 Hz; Q laps P twice per Q-period.',
          ], answer: 'ωₙ = 20 EXACT (P) and 10 EXACT (Q) rad·s⁻¹; fₙ = 3.183099 and 1.591550 Hz; the 2:1 pace ratio makes Q\'s period the beat length 0.628319 s.', figures: [{ caption: 'the family-law panel: 4× mass halves the pace, ¼ stiffness halves it too, ½ mass and 2× stiffness both land on 28.284271 — the √ laws side by side', svg: tomDS2() }] },
        { q: 'Essay: the register and the compressor share δ_st = 0.024525 m yet differ 25× in mass. What does that teach about frequency design?',
          solution: [
            'Sol. The register: m = 2 kg, k = 800 N·m⁻¹; the compressor: m = 50 kg, k = 20000 N·m⁻¹.',
            'Now, both sag 0.024525 m, so both Rayleigh engines return √400 = 20 EXACT rad·s⁻¹.',
            'So, the tempo books by the SQUASH, not the mass: k and m scale together here (25× both), leaving the ratio k/m fixed.',
            'Hence to change a pace you must change the RATIO — soften one mount (seat 10.3\'s softer mounts at k = 5000 halve the pace to 10 EXACT) or lighten the head.',
            '∴ Same sag, same pace: frequency is a ratio story, and the sag is its one-number summary.',
          ], answer: 'Both systems sag 0.024525 m, so both sit at ωₙ = 20 EXACT rad·s⁻¹; frequency design edits the k/m ratio (the sag), not the mass or the stiffness alone — the sag is the design dial.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the seat as an examiner: state the register\'s pinned numbers, the three engines, and hand the reader to seat 10.2.',
          solution: [
            'Sol. The pins: m = 2 kg, k = 800 N·m⁻¹, A = 0.05 m, ωₙ = 20 EXACT rad·s⁻¹, Tₙ = 0.314159 s, v_max = 1 EXACT m·s⁻¹, a_max = 20 EXACT m·s⁻², δ_st = 0.024525 m.',
            'Now, the engines: stiffness √(k/m); energy (ledger 1 J EXACT, v_max = A·ωₙ); Rayleigh √(g/δ_st) — all land on 20 EXACT.',
            'So, the family laws: 4× mass or ¼ stiffness halve the pace; 4× stiffness doubles it; one factor of 2 anywhere costs √2 (28.284271).',
            'Hence the free skeleton is priced; the real world now adds the drag rider.',
            '∴ Seat 10.2 grows the dashpot: the drag eats the ledger, and the three regimes — under, critical, over — take the stage.',
          ], answer: 'Pins: 2 kg, 800 N·m⁻¹, 0.05 m, 20 EXACT rad·s⁻¹, 0.314159 s, 1 EXACT m·s⁻¹, 20 EXACT m·s⁻², 0.024525 m. Three engines agree on 20 EXACT; the family laws move it by √ factors. On to seat 10.2 — damping and the three regimes.' },
      ] },
    ] },
  ],
}

export default lessonTom1001
