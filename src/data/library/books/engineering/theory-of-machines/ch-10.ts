import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 10 "Vibrations" — CLOSED COMPLETE (4 of 4),
 * ENG RUN 53 (2026-12-30, the 01:35 IST fire).
 *
 * AUTHORED IN ENG RUN 53: seats 10.1 'Natural Frequency by Three Engines'
 * (tom1001), 10.2 'Damping: the Three Regimes' (tom1002), 10.3 'Isolation and
 * Transmissibility' (tom1003) and 10.4 'Critical Speed and Whirling of Shafts'
 * (tom1004) — all four ORCHESTRATOR DIRECT-WRITTEN on the banked specs
 * (spec-tom1001..1004.md) after the swarm wave died empty four-for-four across
 * the fast tier AND the solo relaunch died empty too (the degraded-gateway law,
 * seventh cycle; the RUN 47-52 direct-write precedent) — and BORN ELI5
 * (amendment 17, 2026-12-28): the docs/project/ELI5_PEDAGOGY.md voice carries
 * every seat (tiny sentences, home-first analogies, name-and-gloss, warm coach),
 * with the formal definition anchors ("X is said to be…" + "In five-year-old
 * words: …" glosses) and the Cengage solution staircase kept, and EVERY pin
 * intact.
 * The verify-first ground was banked pre-prose (the pin engine
 * scripts/pin_check_tm10.py — 172/172 GREEN, 22 hand-constant slips caught
 * BEFORE any prose: the T_d 0.324462/log-decrement 1.622311 family, the N_c
 * 301.975273 family, the safe omega 23.717082, the whirl-peak r_peak 1.002509
 * leaning SUPERcritical vs the magnifier's subcritical 0.989949) and the master
 * plan docs/research/tm-ch10-wip/TM_CH10_MASTER_PLAN.md committed + pushed
 * (bc134a7f) before any prose (the bank-first law).
 * Reference ground (reference-scan-first): SOURCE_LOG keys
 * eng-tm-ch10-feynman-oscillator (Feynman Vol. I ch.21/23/24 — REAL BOOK,
 * Drive), eng-tm-ch10-univphys-periodic (University Physics 15e ch.14 — REAL
 * BOOK, Drive), eng-tm-ch10-whirling-hannah (Hannah & Stephens ch.15 — REAL
 * BOOK pages) and eng-tm-ch10-critical-speed-web + eng-tm-ch10-isolation-web
 * (live 2026-12-29).
 * THE REGISTERS (ours): R10a the register oscillator (m = 2 kg, k = 800 N·m⁻¹):
 * ωₙ = 20 EXACT rad·s⁻¹ by all three engines (stiffness √400; energy swap
 * ½kA² = 1 J EXACT = ½m·v_max² with v_max = 1 EXACT, a_max = 20 EXACT;
 * Rayleigh δ_st = 0.024525 m, g/δ_st = 400 EXACT), Tₙ = 0.314159 s,
 * fₙ = 3.183099 Hz, the family laws (4× mass → 10 EXACT, 4× k → 40 EXACT, the
 * √ handshake 28.284271); R10b the damped register: c_c = 80 EXACT N·s·m⁻¹,
 * ζ = 0.25 → ω_d = 19.364917, T_d = 0.324462 s, δ = 1.622311, height ratio
 * 0.197442, energy ratio 0.038983, Q = 2 EXACT, zero crossing 0.081116 s,
 * envelope e^(−5) = 0.006738 at 1 s; critical (80 EXACT) glide 4.27×10⁻⁸ m at
 * 1 s; overdamped (160 EXACT) roots −74.641016/−5.358984, 0.003695 m at 0.5 s;
 * R10c the compressor register (m = 50 kg, k = 20000 N·m⁻¹, ωₙ = 20 EXACT,
 * ζ = 0.1 → c = 200 EXACT): run 151.843645 rad·s⁻¹ (1450 rpm), r = 7.592182,
 * magnifier peak 5.025189 at 0.989949, T_res = 5.099020, undamped T = 0.017655,
 * damped T = 0.032088 → 96.791% isolated (12.835 vs 7.062 N — the honest tax),
 * corner T = 1 EXACT at r = √2 for every ζ (270.094895 rpm), softer mounts
 * k = 5000 → ωₙ = 10 EXACT, T_und = 0.004356; R10d the shaft register (k = 6000
 * N·m⁻¹, m = 6 kg, e = 0.0002 m): ω_c = √1000 = 31.622777 rad·s⁻¹, N_c =
 * 301.975273 rpm, δ_st = 0.009810 m, g/δ_st = 1000 EXACT, whirl y = e·r²/(1−r²)
 * (+e/3 at 0.5 → +1.777778e at 0.8 → −4/3e at 2 → −25/24e at 5 → |y| → e),
 * damped ζ = 0.05 peak 10.012523e at r_peak = 1.002509 (supercritical lean),
 * 75% rule 23.717082 rad·s⁻¹ = 226.481454 rpm, k doubled → 44.721360, m doubled
 * → 22.360680.
 * Keys seated FREE vs the fresh LIVE census (1,182 lessons / 834 distinct keys,
 * dumped 2026-12-29T08:20:57.001Z): tom1001 [1,2,1,3,4], tom1002 [2,0,0,4,3],
 * tom1003 [1,2,4,4,3], tom1004 [2,1,3,2,4] — pairwise ≥ 3, disjoint from the
 * live bank, the tm bank and every chs 1–9 seated key.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is OUR OWN
 * from OUR registers; no book figure or example appears here.
 */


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



// seat 10.3 (tom1003), ENG RUN 53 — theory-of-machines ch.10 'Vibrations',
// lesson 'Isolation and Transmissibility'. Born ELI5 (amendment 17, 2026-12-28):
// the voice of docs/project/ELI5_PEDAGOGY.md carries the whole seat. Orchestrator
// direct-write on the banked spec (spec-tom1003.md) — the degraded-gateway law,
// seventh cycle. Every number rides scripts/pin_check_tm10.py (172 checks,
// 0 FAILURES — register R10c the compressor register), at engine truth exactly,
// g = 9.81 m·s⁻².
// REGISTER R10c (compressor: m = 50 kg, k = 20000 N·m⁻¹ → ωₙ = 20 EXACT rad·s⁻¹;
// δ_st = 0.024525 m; mounts ζ = 0.1 → c = 200 EXACT N·s·m⁻¹):
//   run 1450 rpm → ω = 151.843645 rad·s⁻¹; r = ω/ωₙ = 7.592182; r² = 57.641239.
//   magnifier M = 1/√((1−r²)² + (2ζr)²): at r = 1, M ≈ 1/(2ζ) = 5 EXACT; true peak
//   M_peak = 5.025189 at r_peak = √0.98 = 0.989949 (below 1); at the run speed
//   M = 0.017649 (far-field ~ 1/r²).
//   transmissibility T = √(1+(2ζr)²)/√((1−r²)² + (2ζr)²): undamped T = 1/(r²−1) =
//   0.017655; damped 2ζr = 1.518436, numerator 1.818144, denominator 56.661581 →
//   T = 0.032088 → 96.791% isolated.
//   the corner law: T = 1 EXACT at r = √2 for EVERY ζ (engine-verified ζ ∈ {0, 0.1,
//   0.25, 0.5}); corner speed ω = 20√2 = 28.284271 → 270.094895 rpm.
//   at r = 1: T_res = √1.04/0.2 = 5.099020 (mounts AMPLIFY at resonance).
//   force ledger: F₀ = 400 N → floor feels 12.835 N damped vs 7.062 N undamped —
//   damping WORSENS isolation at high r.
//   softer mounts k = 5000: ωₙ = 10 EXACT; δ_st = 0.098100 m; r = 15.184365;
//   T_und = 0.004356 (halving ωₙ ≈ quarters the far-field share).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing
// are OURS; no book figure or example appears here.

// ------------------------------------------------------------------
// helper family tomF — palette c514, font f514 (seat 10.3 only)
// ------------------------------------------------------------------
const c514 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#2f5f5c', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff', cream: '#f8fafc' }
const f514 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomFSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomFTxt = (x: number, y: number, s: string, size = 13, color = c514.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f514}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomFLine = (x1: number, y1: number, x2: number, y2: number, color = c514.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomFCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c514.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomFRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c514.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomFDot = (x: number, y: number, color = c514.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomFArrow = (x1: number, y1: number, x2: number, y2: number, color = c514.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomFLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomFHalo = (x: number, y: number, s: string, size = 13, color = c514.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f514}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomFPoly = (pts: [number, number][], color = c514.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomFPill = (cx: number, cy: number, s: string, size = 11.5, color = c514.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c514.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f514}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}
const tomFBadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#eef4f2" stroke="${c514.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f514}" font-size="11" fill="${c514.ink}" text-anchor="middle" font-weight="700">${s}</text>`
const tomFZig3 = (x1: number, y1: number, x2: number, y2: number, n: number, color: string, w: number): string => {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy)
  const ux = dx / L, uy = dy / L, px = -uy, py = ux
  const amp = 7
  let d = `M ${x1} ${y1} L ${x1 + dx * 0.1} ${y1 + dy * 0.1} `
  for (let i = 0; i < n; i++) {
    const t1 = 0.1 + (i + 0.5) / n * 0.8, t0 = 0.1 + i / n * 0.8
    const sgn = i % 2 === 0 ? 1 : -1
    d += `L ${x1 + dx * t0 + px * amp * sgn} ${y1 + dy * t0 + py * amp * sgn} L ${x1 + dx * t1 + px * amp * sgn * 0.55} ${y1 + dy * t1 + py * amp * sgn * 0.55} `
  }
  d += `L ${x2} ${y2}`
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"/>`
}

// ------------------------------------------------------------------
// body figure F1 — the mounted machine
// ------------------------------------------------------------------
const tomFF1 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(400, 20, 'THE MOUNTED MACHINE — A SHAKER ON ITS SOFT LEGS', 11.5, c514.ink))
  // the floor
  g.push(tomFLine(120, 350, 680, 350, c514.ink, 3))
  for (let i = 0; i < 12; i++) g.push(tomFLine(140 + i * 44, 350, 132 + i * 44, 366, c514.mid, 1.4))
  g.push(tomFHalo(160, 384, 'the floor (what we protect)', 10.5, c514.ink))
  // the machine block
  g.push(tomFRect(280, 160, 240, 90, c514.panel, c514.ink, 2.4, 6))
  g.push(tomFHalo(400, 200, 'compressor m = 50 kg', 11.5, c514.ink))
  g.push(tomFHalo(400, 222, 'unbalance F₀·cos(ωt) = 400·cos(ωt) N', 10, c514.red))
  // unbalance arrow rotating inside
  g.push(tomFCirc(340, 180, 14, 'none', c514.red, 1.6))
  g.push(tomFDot(340, 180, c514.red, 4))
  // mounts: springs + dashpots
  g.push(tomFZig3(290, 250, 290, 350, 5, c514.teal, 2.2))
  g.push(tomFZig3(510, 250, 510, 350, 5, c514.teal, 2.2))
  g.push(tomFRect(276, 288, 28, 30, 'none', c514.orange, 2))
  g.push(tomFRect(496, 288, 28, 30, 'none', c514.orange, 2))
  g.push(tomFHalo(245, 300, 'k = 20000 N·m⁻¹', 10, c514.tealInk, 'end'))
  g.push(tomFHalo(556, 300, 'ζ = 0.1 (c = 200 EXACT)', 10, c514.orange, 'start'))
  // force arrows
  g.push(tomFArrow(400, 148, 400, 100, c514.red, 2.6))
  g.push(tomFHalo(400, 88, 'the shaking force lives inside the machine', 10, c514.red))
  g.push(tomFArrow(620, 350, 700, 350, c514.amber, 2.6))
  g.push(tomFHalo(660, 336, 'the force the floor feels: T × F₀', 10, c514.amber))
  g.push(tomFPill(400, 424, 'the mounts are the only road to the floor: frequency ratio r = ω/ωₙ = 7.592182 decides what crosses', 11))
  return tomFSvg(800, 456, 'The mounted compressor: a 50-kilogram machine with an internal shaking force of 400 newtons sits on spring mounts of 20000 newtons per metre with dashpots at damping ratio 0.1; the force that reaches the floor is the transmissibility times the shaking force.', g)
}

// ------------------------------------------------------------------
// body figure F2 — the magnifier curves
// ------------------------------------------------------------------
const tomFF2 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(400, 20, 'THE MAGNIFIER — HOW BIG THE ANSWER SWINGS FOR A GIVEN PUSH', 11.5, c514.ink))
  const x0 = 80, x1 = 740, yBase = 300, scale = 46
  g.push(tomFLine(x0, yBase, x1, yBase, c514.ink, 2))
  g.push(tomFLine(x0, yBase, x0, 60, c514.mid, 1.6))
  const curve = (z: number, col: string, w: number) => {
    const pts: [number, number][] = []
    for (let i = 0; i <= 260; i++) {
      const r = 0.02 + (i / 260) * 2.4
      const M = 1 / Math.sqrt((1 - r * r) ** 2 + (2 * z * r) ** 2)
      pts.push([x0 + (r / 2.6) * (x1 - x0), yBase - Math.min(M, 10.6) * scale])
    }
    g.push(tomFPoly(pts, col, w))
  }
  curve(0.05, c514.mid, 1.6)
  curve(0.1, c514.teal, 2.8)
  // r = 1 line
  g.push(tomFLine(x0 + (1 / 2.6) * (x1 - x0), 60, x0 + (1 / 2.6) * (x1 - x0), yBase, c514.sep, 1.4, '4 4'))
  g.push(tomFHalo(x0 + (1 / 2.6) * (x1 - x0) + 6, 74, 'r = 1', 10.5, c514.mid, 'start'))
  // peak markers
  const rp = 0.989949
  g.push(tomFDot(x0 + (rp / 2.6) * (x1 - x0), yBase - 5.025189 * scale, c514.red, 5))
  g.push(tomFHalo(x0 + (rp / 2.6) * (x1 - x0) - 8, yBase - 5.025189 * scale - 12, 'peak 5.025189 at r = 0.989949', 10, c514.red, 'end'))
  g.push(tomFDot(x0 + (1 / 2.6) * (x1 - x0), yBase - 5 * scale, c514.amber, 5))
  g.push(tomFHalo(x0 + (1 / 2.6) * (x1 - x0) + 8, yBase - 5 * scale + 14, 'M ≈ 1/(2ζ) = 5 EXACT at r = 1', 10, c514.amber, 'start'))
  // far field
  g.push(tomFDot(x0 + (7.592182 / 2.6) * (x1 - x0), yBase, c514.teal, 5))
  g.push(tomFHalo(640, 278, 'the run point: M = 0.017649 (~1/r²)', 10, c514.tealInk))
  // axis labels
  for (const r of [1, 2]) {
    const x = x0 + (r / 2.6) * (x1 - x0)
    g.push(tomFLine(x, yBase, x, yBase + 6, c514.mid, 1.4))
    g.push(tomFHalo(x, yBase + 22, `r = ${r}`, 10, c514.mid))
  }
  g.push(tomFPill(400, 424, 'below 1 the push lands hard (the hill); above 1 the mass\'s laziness cancels it (the tail)', 11))
  return tomFSvg(800, 456, 'The magnifier curves: at damping ratios 0.05 and 0.1 the response climbs to a peak of 5.025189 just below the drive ratio of one, passes five exact at resonance, and falls away as one over r squared — the compressor run point at ratio 7.592182 sits at a magnifier of 0.017649.', g)
}

// ------------------------------------------------------------------
// body figure F3 — the transmissibility curve
// ------------------------------------------------------------------
const tomFF3 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(400, 20, 'THE TRANSMISSIBILITY CURVE — WHAT THE FLOOR FEELS (ζ = 0.1)', 11.5, c514.ink))
  const x0 = 80, x1 = 740, yBase = 310, scale = 40
  g.push(tomFLine(x0, yBase, x1, yBase, c514.ink, 2))
  // T = 1 line
  const y1line = yBase - 1 * scale
  g.push(tomFLine(x0, y1line, x1, y1line, c514.sep, 1.6, '4 4'))
  g.push(tomFHalo(710, y1line - 8, 'T = 1: no benefit, no harm', 10.5, c514.mid, 'end'))
  const pts: [number, number][] = []
  for (let i = 0; i <= 280; i++) {
    const r = 0.05 + (i / 280) * 2.4
    const T = Math.sqrt(1 + (0.2 * r) ** 2) / Math.sqrt((1 - r * r) ** 2 + (0.2 * r) ** 2)
    pts.push([x0 + (r / 2.6) * (x1 - x0), yBase - Math.min(T, 5.6) * scale])
  }
  g.push(tomFPoly(pts, c514.teal, 2.8))
  // the corner
  const cornerX = x0 + (1.414214 / 2.6) * (x1 - x0)
  g.push(tomFDot(cornerX, y1line, c514.red, 6))
  g.push(tomFHalo(cornerX + 10, y1line - 14, 'the corner: T = 1 EXACT at r = √2', 10.5, c514.red, 'start'))
  // resonance hill mark
  const rX = x0 + (1 / 2.6) * (x1 - x0)
  g.push(tomFDot(rX, yBase - 5.09902 * scale, c514.amber, 5))
  g.push(tomFHalo(rX - 8, yBase - 5.09902 * scale - 10, 'T_res = 5.099020 at r = 1: the hill', 10, c514.amber, 'end'))
  // run point
  const runX = x0 + (7.592182 / 2.6) * (x1 - x0)
  g.push(tomFDot(runX, yBase - 0.032088 * scale, c514.teal, 5))
  g.push(tomFHalo(runX - 10, yBase - 0.032088 * scale - 12, 'the run point: T = 0.032088 → 96.791% isolated', 10, c514.tealInk, 'end'))
  for (const r of [1, 2]) {
    const x = x0 + (r / 2.6) * (x1 - x0)
    g.push(tomFLine(x, yBase, x, yBase + 6, c514.mid, 1.4))
    g.push(tomFHalo(x, yBase + 22, `r = ${r}`, 10, c514.mid))
  }
  g.push(tomFPill(400, 424, 'left of the corner mounts AMPLIFY; right of it they ISOLATE — run well right of √2', 11))
  return tomFSvg(800, 456, 'The transmissibility curve at damping ratio 0.1: the force ratio climbs to 5.099020 at resonance, crosses exactly 1 at the corner ratio of root two, and falls to 0.032088 at the compressor run ratio of 7.592182 — 96.791 percent of the shaking force never reaches the floor.', g)
}

// ------------------------------------------------------------------
// body figure F4 — the family of T curves and the corner crossing
// ------------------------------------------------------------------
const tomFF4 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(400, 20, 'THE FAMILY OF T CURVES — EVERY ζ CROSSES AT ONE POINT', 11.5, c514.ink))
  const x0 = 80, x1 = 740, yBase = 300, scale = 34
  g.push(tomFLine(x0, yBase, x1, yBase, c514.ink, 2))
  const y1line = yBase - scale
  g.push(tomFLine(x0, y1line, x1, y1line, c514.sep, 1.4, '4 4'))
  const curve = (z: number, col: string, w: number) => {
    const pts: [number, number][] = []
    for (let i = 0; i <= 260; i++) {
      const r = 0.05 + (i / 260) * 2.4
      const T = Math.sqrt(1 + (2 * z * r) ** 2) / Math.sqrt((1 - r * r) ** 2 + (2 * z * r) ** 2)
      pts.push([x0 + (r / 2.6) * (x1 - x0), yBase - Math.min(T, 5.6) * scale])
    }
    g.push(tomFPoly(pts, col, w))
  }
  curve(0, c514.mid, 1.6)
  curve(0.1, c514.teal, 2.6)
  curve(0.25, c514.orange, 2.2)
  const cornerX = x0 + (1.414214 / 2.6) * (x1 - x0)
  g.push(tomFDot(cornerX, y1line, c514.red, 7))
  g.push(tomFHalo(cornerX + 12, y1line - 16, 'all ζ cross here: T = 1 EXACT at r = √2', 10.5, c514.red, 'start'))
  g.push(tomFHalo(150, 108, 'ζ = 0 (undamped)', 10.5, c514.mid))
  g.push(tomFHalo(214, 84, 'ζ = 0.1 (the mounts)', 10.5, c514.teal))
  g.push(tomFHalo(300, 66, 'ζ = 0.25', 10.5, c514.orange))
  g.push(tomFHalo(560, 130, 'more damping: kinder hill, fuller valley', 10.5, c514.mid))
  for (const r of [1, 2]) {
    const x = x0 + (r / 2.6) * (x1 - x0)
    g.push(tomFLine(x, yBase, x, yBase + 6, c514.mid, 1.4))
    g.push(tomFHalo(x, yBase + 22, `r = ${r}`, 10, c514.mid))
  }
  g.push(tomFPill(400, 424, 'the corner is democracy: every damping agrees at r = √2 — then they disagree about everything else', 11))
  return tomFSvg(800, 456, 'The family of transmissibility curves for damping ratios zero, 0.1 and 0.25: higher damping shrinks the resonance hill but fills the isolation valley, and every curve passes through exactly the same corner point where the ratio equals root two and the transmissibility is exactly one.', g)
}

// ------------------------------------------------------------------
// body figure F5 — the mount-squash design map
// ------------------------------------------------------------------
const tomFF5 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(400, 20, 'THE MOUNT-SQUASH DESIGN MAP — δ_st IS THE DIAL', 11.5, c514.ink))
  const x0 = 90, x1 = 730, yBase = 300, scale = 250
  g.push(tomFLine(x0, yBase, x1, yBase, c514.ink, 2))
  g.push(tomFLine(x0, yBase, x0, 80, c514.mid, 1.6))
  const pts: [number, number][] = []
  for (let i = 0; i <= 200; i++) {
    const d = 0.008 + (i / 200) * 0.14
    const wn = Math.sqrt(9.81 / d)
    pts.push([x0 + ((d - 0.008) / 0.14) * (x1 - x0), yBase - ((wn - 8) / 30) * (yBase - 80)])
  }
  g.push(tomFPoly(pts, c514.teal, 2.8))
  // register point
  const regX = x0 + ((0.024525 - 0.008) / 0.14) * (x1 - x0)
  g.push(tomFDot(regX, yBase - ((20 - 8) / 30) * (yBase - 80), c514.red, 6))
  g.push(tomFHalo(regX + 12, yBase - ((20 - 8) / 30) * (yBase - 80) - 6, 'the mounts: sag 0.024525 m → ωₙ = 20 EXACT', 10, c514.red, 'start'))
  // soft point
  const softX = x0 + ((0.0981 - 0.008) / 0.14) * (x1 - x0)
  g.push(tomFDot(softX, yBase - ((10 - 8) / 30) * (yBase - 80), c514.amber, 6))
  g.push(tomFHalo(softX - 12, yBase - ((10 - 8) / 30) * (yBase - 80) + 20, 'softer mounts: sag 0.098100 m → ωₙ = 10 EXACT', 10, c514.amber, 'end'))
  // run speed line
  g.push(tomFLine(x0, 92, x1, 92, c514.mid, 1.4, '4 4'))
  g.push(tomFHalo(720, 84, 'run speed 151.843645 rad·s⁻¹ (1450 rpm)', 10, c514.mid, 'end'))
  g.push(tomFPill(400, 424, 'allow more sag and ωₙ falls by √(g/δ_st): 4× the sag halves the pace, quarters r², quarters the far-field share', 11))
  return tomFSvg(800, 456, 'The mount-squash design map: the natural pace falls as the square root of g over the static sag; the register mounts sag 0.024525 metres for a pace of 20 exact, the softer pair sags 0.098100 metres for 10 exact, and the machine runs at 151.843645 radians per second above both.', g)
}

// ------------------------------------------------------------------
// body figure F6 — the story map
// ------------------------------------------------------------------
const tomFF6 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(400, 20, 'THE ISOLATION STORY MAP — THREE REGIONS, ONE RUN POINT', 11.5, c514.ink))
  const x0 = 90, x1 = 710, yMid = 210
  g.push(tomFLine(x0, yMid, x1, yMid, c514.ink, 2.5))
  tomEArrowFix(g, x1, yMid, x1 + 24, yMid)
  // regions
  g.push(tomFRect(x0, yMid - 40, (x1 - x0) * 0.28, 80, '#fde8e8', c514.red, 1.6, 6))
  g.push(tomFHalo(x0 + (x1 - x0) * 0.14, yMid - 8, 'AMPLIFY', 11.5, c514.red, 'middle', '700'))
  g.push(tomFHalo(x0 + (x1 - x0) * 0.14, yMid + 14, 'r < √2: T > 1', 10, c514.ink))
  g.push(tomFRect(x0 + (x1 - x0) * 0.32, yMid - 40, (x1 - x0) * 0.16, 80, '#fef3c7', c514.amber, 1.6, 6))
  g.push(tomFHalo(x0 + (x1 - x0) * 0.4, yMid - 8, 'THE CORNER', 11.5, c514.amber, 'middle', '700'))
  g.push(tomFHalo(x0 + (x1 - x0) * 0.4, yMid + 14, 'r = √2: T = 1 EXACT', 10, c514.ink))
  g.push(tomFRect(x0 + (x1 - x0) * 0.52, yMid - 40, (x1 - x0) * 0.48, 80, '#e7f6f1', c514.teal, 1.6, 6))
  g.push(tomFHalo(x0 + (x1 - x0) * 0.76, yMid - 8, 'ISOLATE', 11.5, c514.tealInk, 'middle', '700'))
  g.push(tomFHalo(x0 + (x1 - x0) * 0.76, yMid + 14, 'r > √2: T < 1', 10, c514.ink))
  // the run point
  const runX = x0 + (x1 - x0) * 0.93
  g.push(tomFDot(runX, yMid - 52, c514.teal, 6))
  tomELineFix(g, runX, yMid - 46, runX, yMid)
  g.push(tomFHalo(runX, yMid - 66, 'r = 7.592182 → T = 0.032088', 10.5, c514.tealInk, 'end', '700'))
  g.push(tomFBadge(430, 300, '1'))
  g.push(tomFHalo(456, 304, 'the push: F₀·cos(ωt) inside the machine', 10.5, c514.ink, 'start'))
  g.push(tomFBadge(430, 336, '2'))
  g.push(tomFHalo(456, 340, 'the mounts: ωₙ = 20 EXACT, ζ = 0.1 — the only road down', 10.5, c514.ink, 'start'))
  g.push(tomFBadge(430, 372, '3'))
  g.push(tomFHalo(456, 376, 'the floor: feels 12.835 N of the 400 N — 96.791% never lands', 10.5, c514.ink, 'start'))
  g.push(tomFPill(400, 424, 'sit deep in the teal: soft legs + a fast machine = a quiet floor', 11))
  return tomFSvg(800, 456, 'The isolation story map: below the corner ratio of root two the mounts amplify the force, at the corner the transmissibility is exactly one, above it they isolate; the compressor runs at ratio 7.592182 deep in the isolating region, delivering 12.835 newtons of its 400-newton shake to the floor.', g)
}
function tomEArrowFix(g: string[], x1: number, y1: number, x2: number, y2: number): void { g.push(tomFArrow(x1, y1, x2, y2, c514.ink, 2.5)) }
function tomELineFix(g: string[], x1: number, y1: number, x2: number, y2: number): void { g.push(tomFLine(x1, y1, x2, y2, c514.teal, 1.4, '3 3')) }

// ------------------------------------------------------------------
// solution figure S1 — the corner-crossing proof panel
// ------------------------------------------------------------------
const tomFS1 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(400, 20, 'S1 — THE CORNER LAW, PROVEN: T = 1 EXACT AT r = √2 FOR EVERY ζ', 11.5, c514.ink))
  g.push(tomFRect(40, 44, 720, 210, c514.cream, c514.sep, 1.5, 8))
  const rows: [string, string, string][] = [
    ['ζ', 'numerator √(1+(2ζr)²) at r = √2', 'denominator √((1−r²)²+(2ζr)²) at r = √2'],
    ['0 (undamped)', '√1 = 1', '√(1) = 1 → T = 1 EXACT'],
    ['0.1 (the mounts)', '√(1+0.08) = 1.039230', '√(0.08) = 1.039230 → T = 1 EXACT'],
    ['0.25 / 0.5', 'both grow by √(1+4ζ²)', 'and cancel: T = 1 EXACT every time'],
  ]
  rows.forEach((r, i) => {
    const y = 80 + i * 42
    if (i === 0) {
      g.push(tomFTxt(66, y, r[0], 10.5, c514.mid, 'start'))
      g.push(tomFTxt(220, y, r[1], 10.5, c514.mid, 'start'))
      g.push(tomFTxt(470, y, r[2], 10.5, c514.mid, 'start'))
    } else {
      g.push(tomFBadge(54, y - 4, String(i)))
      g.push(tomFTxt(66, y, r[0], 10.5, c514.ink, 'start'))
      g.push(tomFTxt(220, y, r[1], 10.5, c514.ink, 'start'))
      g.push(tomFTxt(470, y, r[2], 10.5, c514.tealInk, 'start', '700'))
    }
  })
  g.push(tomFTxt(400, 236, 'the walk: at r² = 2, (1−r²)² = 1, and (2ζr)² = 8ζ² — the SAME term sits in numerator and denominator', 10, c514.ink))
  tomEPill2(g, 400, 296, 'the corner speed for the mounts: ω = 20√2 = 28.284271 rad·s⁻¹ = 270.094895 rpm — briskly past it', 11)
  g.push(tomFTxt(400, 340, 'the honest irony already visible: above the corner the damped T (0.032088) beats the undamped 0.017655 — drag taxes', 10, c514.ink))
  return tomFSvg(800, 376, 'The corner-law proof panel: at the frequency ratio of root two the square of twice zeta times r appears identically in numerator and denominator, so every damping ratio from zero to 0.5 crosses at a transmissibility of exactly one; the mounts cross at 270.094895 rpm.', g)
}
function tomEPill2(g: string[], cx: number, cy: number, s: string, size: number): void {
  const w = s.length * size * 0.52 + 28
  g.push(`<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c514.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f514}" font-size="${size}" fill="${c514.ink}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`)
}

// ------------------------------------------------------------------
// solution figure S2 — the mount-squash inversion panel
// ------------------------------------------------------------------
const tomFS2 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(400, 20, 'S2 — THE SAG INVERSIONS: BUYING ISOLATION WITH MOUNT SQUASH', 11.5, c514.ink))
  g.push(tomFRect(40, 44, 340, 210, c514.cream, c514.sep, 1.5, 8))
  g.push(tomFHalo(210, 72, 'the sag → pace law', 11, c514.teal))
  const rowsL: [string, string][] = [
    ['δ_st = 0.024525 m', 'ωₙ = 20 EXACT'],
    ['δ_st = 0.049050 m', 'ωₙ = 14.142136'],
    ['δ_st = 0.098100 m', 'ωₙ = 10 EXACT'],
    ['the law', 'ωₙ = √(g/δ_st)'],
  ]
  rowsL.forEach((r, i) => {
    const y = 106 + i * 34
    g.push(tomFTxt(66, y, r[0], 10.5, c514.ink, 'start'))
    g.push(tomFTxt(354, y, r[1], 10.5, c514.tealInk, 'end', '700'))
  })
  g.push(tomFRect(420, 44, 340, 210, c514.cream, c514.sep, 1.5, 8))
  g.push(tomFHalo(590, 72, 'the pace → share law', 11, c514.amber))
  const rowsR: [string, string][] = [
    ['r = 7.592182 (20 EXACT)', 'T_und 0.017655'],
    ['r = 10.743097 (14.142136)', 'T_und 0.008708'],
    ['r = 15.184365 (10 EXACT)', 'T_und 0.004356'],
    ['the law', 'T_und ≈ 1/r²'],
  ]
  rowsR.forEach((r, i) => {
    const y = 106 + i * 34
    g.push(tomFTxt(446, y, r[0], 10.5, c514.ink, 'start'))
    g.push(tomFTxt(734, y, r[1], 10.5, c514.amber, 'end', '700'))
  })
  tomEPill2(g, 400, 296, 'double the sag → halve ωₙ → double r → QUARTER the far-field share: squash is the isolation budget', 11)
  g.push(tomFTxt(400, 340, 'the softer mounts (k = 5000 N·m⁻¹) cost 0.098100 m of sag and return T_und = 0.004356 — four times quieter', 10, c514.ink))
  return tomFSvg(800, 376, 'The sag inversion panel: doubling the static sag from 0.024525 to 0.049050 metres halves the natural pace to 14.142136, quadrupling it to 0.098100 halves again to 10 exact; the undamped transmissibility then falls from 0.017655 through 0.008708 to 0.004356 as the ratio squares.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonTom1003: Lesson = {
  id: 'tom-isolation-transmissibility',
  number: '10.3',
  title: 'Isolation and Transmissibility',
  concepts: [
    'the forced oscillator',
    'the dynamic magnifier',
    'resonance',
    'the frequency ratio r',
    'the transmissibility T',
    'the corner law at r = √2',
    'the vibration-isolation mounts',
    'the damping penalty at high r',
  ],
  objectives: [
    'Write the steady-state response of the forced oscillator and price it with the magnifier M(r) so you can predict any amplitude bill.',
    'Explain resonance via the magnifier peak (5.025189 at r = 0.989949 for the mounts) so you can argue why machines must pass it briskly.',
    'Apply the transmissibility curve and its corner law (T = 1 EXACT at r = √2 for every ζ) so you can place a machine deep in the isolation valley.',
    'Design mounts by the static sag (ωₙ = √(g/δ_st)) so you can buy isolation with squash and price the damping tax honestly.',
  ],
  prerequisites: ['tom-damping-three-regimes'],
  sources: ['eng-tm-ch10-feynman-resonance', 'eng-tm-ch10-univphys-periodic', 'eng-tm-ch10-isolation-web', 'gate-2026-me-syllabus'],
  blocks: [
    { kind: 'para', text: 'An unbalanced washing machine on a rigid concrete floor is a small earthquake. On spin it thumps, walks, and tries to leave the room. Put the same machine on four soft rubber feet and it hums quietly in place — same drum, same imbalance, same spin speed. The feet did not remove any force. They changed WHO answers it. This seat builds that trick from parts you already own. The machine is a forced oscillator: seat 10.1\'s spring and mass, seat 10.2\'s dashpot, plus a motor that pushes every revolution. The pusher dictates the pace — and the machine\'s own pace decides how much of the push reaches the floor. There is a magic ratio where the mounts stop helping and start hurting (r = √2), and there is a deep valley beyond it where 96.791% of the shake simply never lands. Our register for the seat is a compressor: m = 50 kg on mounts of k = 20,000 N·m⁻¹, ωₙ = 20 EXACT rad·s⁻¹, mount damping ζ = 0.1, running at 1450 rpm — a frequency ratio of r = 7.592182, deep in the valley. Keep those five numbers warm: the whole seat is their story.' },
    { kind: 'figure', caption: 'fig 10.3.1 — the mounted machine: the 50 kg compressor with its internal 400 N shaking force sits on spring mounts (k = 20000 N·m⁻¹) and dashpots (ζ = 0.1); the floor receives T × F₀ — the transmissibility is the only question.', svg: tomFF1() },
    { kind: 'para', text: 'Where does the shaking force come from? Almost always from an UNBALANCE — the same honest imperfection seat 10.4 will meet inside its disc. A rotor whose centre of mass sits a small distance e_r from its spin axis delivers, every revolution, a rotating pull of size m_rotor·e_r·ω² — growing with the SQUARE of the speed. Double the rpm and the shaking force quadruples: fast machines are cruel machines, and slow roll-tests are gentle ones. Our register\'s 400 N at 1450 rpm is such a force — modest, real, permanent. Notice the trap hiding in the ω² law: the force is SMALLEST exactly where you start up (low ω), which is kind, but it grows fastest exactly where you cruise, which is why the isolation question is a cruising question, never an idling one. And notice the gift inside the same law: because the force rises with ω², the frequency ratio r rises too — fast machines naturally run FAR above their mount pace, deep in the isolation valley. The physics that makes the disease also supplies the medicine.' },
    { kind: 'heading', text: 'The forced oscillator' },
    { kind: 'para', text: 'Add the pusher. The equation grows a right-hand side: m·ẍ + c·ẋ + k·x = F₀·cos(ωt) — the mount forces on the left, the machine\'s own shaking force on the right. The push is repetitive: every revolution of the compressor\'s crank delivers the same rhythmic shove. Seat 10.2 taught the free system to die away; the pushed system does the opposite — the transient part (the decay you already know) fades, and what SURVIVES is the steady state: the mass oscillates at the DRIVER\'S pace ω, not its own ωₙ. Feynman\'s honesty, carried here: after the transients die, the answer forgets how it started. Only two things matter — the pusher\'s pace and the pusher\'s strength. The steady amplitude is X = (F₀/k)·M, where F₀/k is the honest static squash (how far the push would bend the mounts if it pushed slowly, once) and M is the dynamic magnifier — the factor by which rhythm beats patience. In five-year-old words: push a swing slowly and it moves just as far as your push bends it; push it in rhythm and it can fly ten times higher.' },
    { kind: 'callout', tone: 'definition', title: 'The dynamic magnifier, formally and in five-year-old words', text: 'The dynamic magnifier is said to be M = 1/√((1−r²)² + (2ζr)²), with the frequency ratio r = ω/ωₙ — the factor by which the steady amplitude X beats the static deflection F₀/k. For the mounts at ζ = 0.1: M ≈ 1/(2ζ) = 5 EXACT at r = 1, the true peak is M_peak = 5.025189 at r_peak = √(1−2ζ²) = 0.989949, and at the run ratio 7.592182 the magnifier is 0.017649. In five-year-old words: how many times the rhythm multiplies your push — 5× at the worst pace, nearly nothing at a fast one.' },
    { kind: 'heading', text: 'Resonance and the magnifier peak' },
    { kind: 'para', text: 'Watch the magnifier as the pusher\'s pace sweeps. Far below the natural pace (r small), M ≈ 1: the push moves the mass as if it pushed slowly — nothing dramatic. Near r = 1, the (1−r²) term dies and M = 1/(2ζr) ≈ 1/(2ζ) — for the mounts, 5 EXACT. The true peak sits a hair BELOW one: M_peak = 5.025189 at r_peak = √(1−2ζ²) = 0.989949 — damping pulls the peak low and left, exactly as seat 10.2 pulled the damped pace down. This is resonance: the pusher delivering every shove at the moment the mass is already moving that way, like parent and swing conspiring. Five times the static bill, every cycle, forever — until something bends, walks, or breaks. Far ABOVE the natural pace, the story flips: (1−r²) grows like r², M falls like 1/r², and at the compressor\'s r = 7.592182 the magnifier is just 0.017649 — the machine barely ANSWERS the push. The mass\'s own laziness (its inertia) refuses to follow the fast rhythm, and that refusal is the free labour the mounts exploit. In five-year-old words: a heavy head cannot dance to a fast tune — and the tune being ignored is the tune that never reaches the floor.' },
    { kind: 'figure', caption: 'fig 10.3.2 — the magnifier curves (ζ = 0.05 and 0.1): the hill to the peak 5.025189 at r = 0.989949, the 5 EXACT resonance shoulder at r = 1, and the 1/r² tail to the run point M = 0.017649 at r = 7.592182.', svg: tomFF2() },
    { kind: 'para', text: 'The magnifier curve has three neighborhoods, and naming them makes the whole seat navigable. Neighborhood one: r well below 1 — the pusher is slow, the system keeps up, and M ≈ 1; the amplitude is just the static squash, nothing dramatic. Neighborhood two: r near 1 — the hill. The (1−r²) term vanishes, the drag\'s (2ζr) is all that remains, and M = 1/(2ζ): for the mounts, 5 EXACT at the shoulder and 5.025189 at the true peak 0.989949. Every push lands in step; the amplitude is five static squashes, cycling forever. Neighborhood three: r well above 1 — the tail. The (1−r²)² term dominates like r⁴, the numerator\'s (2ζr)² grows only like r², and M falls off as 1/r²: at the run ratio 7.592182 the magnifier is 0.017649 — the machine barely bothers to answer. A quarter of the tail\'s magic: at r = 10 the answer is about a hundredth of the push\'s static bend. The tail is where mounted machines LIVE, and every isolation design is a strategy for getting there safely — which the corner law will price next.' },
    { kind: 'heading', text: 'Transmissibility: the force the floor feels' },
    { kind: 'para', text: 'The floor does not feel the shaking force directly — it feels whatever crosses the mounts. Two roads lead down: the spring hands over k·X, the dashpot hands over c·Xω (the drag times the speed). These two arrive out of phase, so they add as a square root: F_floor = X·√(k² + (cω)²). Divide by the shaking force F₀ and you get the transmissibility T = √(1+(2ζr)²)/√((1−r²)²+(2ζr)²) — the same denominator as the magnifier (the machine\'s answer) with a numerator that grows with r (the dashpot\'s tax). Three readings, all on the register. At resonance r = 1: T_res = √(1+0.04)/0.2 = 5.099020 — the mounts AMPLIFY, handing the floor five times the shake; a machine held at r = 1 on soft mounts is worse than one bolted down. At the run ratio: undamped T = 1/(r²−1) = 1/56.641239 = 0.017655; with the mounts\' ζ = 0.1, T = 0.032088 — and the isolation is 1 − 0.032088 = 96.791%. The 400 N shaking force delivers 12.835 N to the floor. In five-year-old words: the mounts are a doorway with a doorman — at the bad pace he waves everyone through five-strong; at the good pace he turns away 97 out of 98.' },
    { kind: 'callout', tone: 'theorem', title: 'The transmissibility law, formally and in five-year-old words', text: 'The transmissibility is said to be T = √(1+(2ζr)²)/√((1−r²)²+(2ζr)²) — the ratio of the force delivered to the foundation to the applied shaking force; T > 1 amplifies, T < 1 isolates, and the undamped form collapses to T = 1/(r²−1) above the corner. For the register: T_res = 5.099020 at r = 1; undamped 0.017655 and damped 0.032088 at r = 7.592182 → 96.791% isolated. In five-year-old words: the share of the shake that survives the trip to the floor — under one, the floor wins; over one, the machine wins.' },
    { kind: 'figure', caption: 'fig 10.3.3 — the transmissibility curve (ζ = 0.1): the amplification hill to 5.099020 at r = 1, the corner crossing at r = √2 where T = 1 EXACT, and the valley to the run point T = 0.032088 at r = 7.592182 (96.791% isolated).', svg: tomFF3() },
    { kind: 'para', text: 'The undamped case deserves its own clean walk, because the stripped-down formula T = 1/(r²−1) is the examiner\'s favourite and the honest skeleton of the whole curve. With ζ = 0 the numerator is exactly 1, and above the corner the denominator simplifies to r²−1: no square roots, no drag terms, just the ratio\'s square minus one. At r = 2: T = 1/3 — two thirds of the shake refused. At r = 3: T = 1/8 — 87.5% isolated. At r = 4: 1/15. At the register\'s 7.592182: 1/56.641239 = 0.017655. Read the pattern: doubling r (from 2 to 4) roughly QUADRUPLES the refusal — the tail falls as 1/r², so every extra tempo ratio is bought silence. Below the corner the undamped formula flips sign — T = 1/(r²−1) goes NEGATIVE — which is the mathematics politely saying the transmitted force now points OPPOSITE the applied one: the mass\'s inertia answer overpowers the direct path and the floor feels the force upside-down. Magnitude matters for damage; the sign matters for understanding — and the corner at r² = 2 is exactly where the sign flips through T = 1.' },
    { kind: 'heading', text: 'The corner law at r = √2' },
    { kind: 'para', text: 'Now the most beautiful single fact in isolation engineering. Where does T cross 1 — the line between helping and hurting? Set r² = 2. Then (1−r²)² = 1, and (2ζr)² = 4ζ²·2 = 8ζ². The numerator is √(1+8ζ²). The denominator is √(1+8ζ²). They are the SAME expression — T = 1 EXACT, for every value of ζ you can name. The engine verified it at ζ ∈ {0, 0.1, 0.25, 0.5}: four curves, one crossing point. Everything left of the corner amplifies; everything right of it isolates; at the corner, indifference. And the corner has a speed: for the mounts, ω = 20√2 = 28.284271 rad·s⁻¹ = 270.094895 rpm. The compressor must run PAST 270 rpm — and then keep going, briskly, because the hill between r = 1 and the corner is still amplifying (T = 5.099020 at the worst). Startup honesty: every machine on soft mounts climbs its own hill on the way to work. You accelerate THROUGH the danger zone — never idle there — exactly the discipline seat 10.4 will need at the shaft\'s critical speed. In five-year-old words: the doorway has a toll booth at exactly √2; left of it you pay extra, right of it you get change, and every queue — fat or thin — crosses at the same booth.' },
    { kind: 'para', text: 'The corner also hides the seat\'s honest irony, and it deserves its own paragraph because examiners love it and engineers live it. Above the corner, MORE damping is WORSE. Compare the register at r = 7.592182: the undamped mounts transmit T = 0.017655 (7.062 N of the 400 N), while the real ζ = 0.1 mounts transmit T = 0.032088 (12.835 N) — nearly double. The drag that tamed the resonance hill now adds a second road to the floor: at high r the drag force c·Xω is large (the mass barely moves but moves FAST... rather, the dashpot crosses velocity directly), and it crosses without the spring\'s inertia cancellation. So why fit dashpots at all? Because the machine must START UP — it must survive the hill at r = 1, and at the hill damping is the difference between a 5× bill and a 50× one. The ζ = 0.1 choice is a compromise: pay 5.8 N extra at the cruising floor, save the machine at startup. In five-year-old words: the oil helps you climb the hill and taxes you on the highway — pay the highway tax gladly.' },
    { kind: 'figure', caption: 'fig 10.3.4 — the family of T curves (ζ = 0, 0.1, 0.25): more damping shrinks the hill but fills the valley — and every curve crosses at the single corner point (√2, 1 EXACT); the honest tax: damped 0.032088 vs undamped 0.017655 at the run ratio.', svg: tomFF4() },
    { kind: 'para', text: 'The corner speed deserves to be felt in machine language, not just formula language. For the register mounts it is 270.094895 rpm — slower than a washing machine\'s spin, faster than a ceiling fan. Below it, every revolution of the compressor shakes the floor MORE than the machine itself shakes (the hill, up to 5.099020×); above it, each extra turn buys silence. So the machine\'s working life is lived four tempos above its own mount pace, and the only dangerous moment is the CLIMB. Startup discipline, in the order a real panel follows: start, sweep through the mount pace (190.985932 rpm — where the hill is steepest) without pausing, cross the corner (270.094895 rpm) still climbing, and settle at cruise (1450 rpm) with the valley\'s 96.791% doing the work. Variable-speed drives earn their money here: a soft-start ramp that dawdles near the mount pace can hold a machine on the hill for seconds it cannot afford. The same discipline returns in seat 10.4 at the shaft\'s critical speed — one physics, two nameplates.' },
    { kind: 'heading', text: 'Designing the mounts' },
    { kind: 'para', text: 'How do you BUY isolation? The design dial is the static sag — seat 10.1\'s Rayleigh ruler, now read backwards. ωₙ = √(g/δ_st): the sag sets the pace. The register mounts sag δ_st = 50 × 9.81/20000 = 0.024525 m and sit at ωₙ = 20 EXACT, giving r = 151.843645/20 = 7.592182 and T_und = 0.017655. Halve the pace — softer mounts, k = 5000 N·m⁻¹ — and the sag grows to δ_st = 0.098100 m (ten centimetres of squash: check the machine still sits level, pipes still reach) while r doubles to 15.184365 and T_und falls to 0.004356. Four times quieter, at the price of four times the squash. The design conversation is always this trade: space for sag versus quietness of floor. Real machines aim r ≥ 3 to 4 at minimum (T_und ≈ 0.11 at r = 3.162, still 89% isolated) and are happiest at r ≥ 6. The register\'s 7.592182 is comfortable. And note what the designer NEVER does: choose mounts by stiffness alone. The mount catalogue is really a sag catalogue — ask how far the machine squashes it, and √(g/δ_st) tells you the whole story. In five-year-old words: to quiet a machine, let it sink. The deeper the cushion squashes, the slower the bounce, the further the run pace climbs above it, the less the floor hears.' },
    { kind: 'figure', caption: 'fig 10.3.5 — the mount-squash design map: ωₙ = √(g/δ_st) with the register mounts (0.024525 m → 20 EXACT) and the soft pair (0.098100 m → 10 EXACT) marked against the run speed 151.843645 rad·s⁻¹.', svg: tomFF5() },
    { kind: 'para', text: 'The mount conversation in a real plant runs like this, and now you can follow every line. The machine\'s engineer states the pace (1450 rpm — fixed by the motor and the process). The civil engineer states the floor\'s budget (say T ≤ 0.05: at most 5% of any shake may land). The isolation engineer opens the sag catalogue: T ≤ 0.05 undamped asks r ≥ √21 = 4.582576, so ωₙ ≤ 33.131140 rad·s⁻¹, so the mounts must sag at least 0.008937 m under the machine. Then the machine\'s OWN engineer objects: the mounts cannot sag more than the pipe connections and drip trays allow — every extra centimetre of squash is a plumbing redesign. The compromise lands where the register landed: sag 0.024525 m, ωₙ = 20 EXACT, r = 7.592182, and a real margin below the budget (0.032088 damped, budget 0.05). Note what nobody did: nobody chose a mount by "stiffness" alone. The catalogue\'s true column heading is STATIC SAG, because sag IS the pace IS the isolation. And the soft-mount variant (0.098100 m, four times the squash) is what you reach for when the floor\'s budget tightens — the trade priced cleanly in the exercises.' },
    { kind: 'example', title: 'The compressor\'s isolation ledger', steps: [
      'Sol. The mounts: m = 50 kg, k = 20000 N·m⁻¹ → ωₙ = 20 EXACT rad·s⁻¹, δ_st = 0.024525 m, ζ = 0.1 → c = 200 EXACT N·s·m⁻¹.',
      'Now, the run pace: 1450 rpm → ω = 151.843645 rad·s⁻¹, so r = 151.843645/20 = 7.592182 and r² = 57.641239.',
      'So, the undamped share: T = 1/(r²−1) = 1/56.641239 = 0.017655 — 98.235% isolated on springs alone.',
      'Hence the damped share: numerator √(1+(2ζr)²) = 1.818144, denominator 56.661581, T = 0.032088 → 96.791% isolated; the floor feels 12.835 N of the 400 N (vs 7.062 N undamped — the honest tax).',
      '∴ The ledger: r = 7.592182, T = 0.032088, 96.791% isolated; corner at 270.094895 rpm passed briskly at startup; the hill (T_res = 5.099020) survived on the ζ = 0.1 oil.',
    ], answer: 'r = 7.592182; undamped T = 0.017655; damped T = 0.032088 (numerator 1.818144, denominator 56.661581); 96.791% isolated; the floor receives 12.835 N of the 400 N shake.', figures: [{ caption: 'the corner-crossing proof: at r = √2 the drag term sits identically in numerator and denominator, so every ζ crosses at T = 1 EXACT — corner speed 270.094895 rpm for the mounts', svg: tomFS1() }] },
    { kind: 'figure', caption: 'fig 10.3.6 — the story map: amplify left of the corner, isolate right of it; the run point (r = 7.592182, T = 0.032088) sits deep in the teal valley — machine, mounts, floor, in that order of who answers.', svg: tomFF6() },
    { kind: 'heading', text: 'Where isolation goes next' },
    { kind: 'para', text: 'The transmissibility curve you just learned is not only about machine mounts — it is the general shape of every "one coordinate answers a rhythm" story, and the very next seat rides it in disguise. A shaft carrying a disc IS the mount problem flipped: the shaft is the spring (stiffness k), the disc is the mass (m), the disc\'s own eccentricity is the pusher (it shoves once per revolution), and the "floor" is the shaft\'s own bend. The critical speed — the revolution rate that matches ω_c = √(k/m) — is r = 1 on the same curve: the whirl peak, the violent bow, the speed the shop floor fears. Above it, the same self-centering magic that isolates the compressor\'s floor takes over the shaft\'s shape, and the whirl settles to a calm ring. The corner, the hill, the valley, the brisk pass through resonance — all of it transfers whole. One new idea enters (the eccentricity sits INSIDE the system), and the mathematics you already own prices it. In five-year-old words: the washing machine became the spinning rope — same tune, new dancer.' },
    { kind: 'para', text: 'And the honest last word on scope, because good bookkeeping is engineering manners. This seat is the single-degree-of-freedom story: one mass, one mount set, one shaking direction. Real machines bring several — a compressor body sways, rocks and bounces on different paces; a floor itself flexes; a two-mass system has TWO natural paces and mode shapes between them. That multi-degree world is the next book\'s register (and the vibration textbook\'s middle chapters), built on exactly the SDOF bones you now own: one coordinate, three engines, three regimes, one corner. What this seat adds to your toolkit is the designer\'s habit: before any machine is bolted down, ask the four questions — what plays the mass, what plays the spring, where does the push live, and how deep in the valley do we run? The compressor answered all four for 12.835 N. The floor approves.' },
    { kind: 'terms', items: [
      { term: 'Forced oscillation', def: 'The steady response at the DRIVER\'s pace ω after the transient dies — the pusher, not the system, sets the clock. In five-year-old words: the swing dances to the parent\'s rhythm.' },
      { term: 'Dynamic magnifier', def: 'M = 1/√((1−r²)²+(2ζr)²) — the factor by which rhythm beats the static squash; 5.025189 at the peak for the mounts. In five-year-old words: the rhythm multiplier.' },
      { term: 'Resonance', def: 'The drive pace matching the natural pace (r ≈ 1) — the magnifier peaks and T = 5.099020 for the mounts. In five-year-old words: pushing the swing exactly in step.' },
      { term: 'Frequency ratio r', def: 'r = ω/ωₙ — the pusher\'s pace measured against the system\'s own; 7.592182 for the compressor. In five-year-old words: how fast the tune is, in tempos of the toy.' },
      { term: 'Transmissibility', def: 'T — the share of the shaking force that reaches the foundation; 0.032088 for the register. In five-year-old words: what fraction of the shake survives the doorway.' },
      { term: 'Vibration isolation', def: 'Running at r > √2 so T < 1 — the register isolates 96.791%. In five-year-old words: soft legs make the machine keep its shake to itself.' },
      { term: 'Isolation mounts', def: 'The spring-dashpot legs, designed by their static sag ωₙ = √(g/δ_st); 0.024525 m buys 20 EXACT. In five-year-old words: the squash that sets the quiet.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 10.3', items: [
      { q: 'The compressor (ωₙ = 20 EXACT) runs at 151.843645 rad·s⁻¹. What is the frequency ratio, and what does the magnifier read there?',
        options: ['r = 7.592182 with M ≈ 5.025189 — near resonance', 'r = 7.592182 with M = 0.017649 — the machine barely answers', 'r = 0.131713 with M = 1.0 — below the hill', 'r = 57.641239 with M = 0 — off the curve', 'r = 1 with M = 5 EXACT — resonance'],
        answer: 1,
        explain: 'r = ω/ωₙ = 151.843645/20 = 7.592182; the magnifier M = 1/√((1−r²)²+(2ζr)²) = 1/56.661581 = 0.017649. Option d confuses r with r²; option a quotes the peak far from where the machine runs.' },
      { q: 'What is the corner law, and why does it matter for every damping choice?',
        options: ['T = 0 at r = √2: total isolation for any ζ', 'T peaks at r = √2 regardless of ζ', 'T = 1 EXACT at r = √2 for EVERY ζ — all curves cross there; below amplifies, above isolates', 'The corner only exists undamped', 'T = 2 at r = √2 for lightly damped mounts'],
        answer: 2,
        explain: 'At r² = 2 the drag term (2ζr)² = 8ζ² sits identically in numerator and denominator, so T = 1 EXACT for ζ ∈ {0, 0.1, 0.25, 0.5, …} — the engine-verified democracy. The mounts cross at 270.094895 rpm.' },
      { q: 'Above the corner (r = 7.592182), how does the ζ = 0.1 damping change the floor\'s bill?',
        options: ['It improves isolation: T falls below the undamped value', 'It moves the corner', 'It has no effect above the corner', 'It doubles the isolation', 'It worsens isolation: T = 0.032088 vs undamped 0.017655 — the honest tax'],
        answer: 4,
        explain: 'The dashpot adds a second road to the floor: numerator √(1+(2ζr)²) = 1.818144 lifts T to 0.032088 against the undamped 0.017655 — 12.835 N vs 7.062 N of the 400 N. The tax pays for surviving the resonance hill at startup.' },
      { q: 'Why do the mounts amplify at r = 1 (T_res = 5.099020), and what is the startup discipline?',
        options: ['They do not — soft mounts always isolate', 'Because F₀ vanishes at resonance', 'Because damping removes the hill; idle anywhere', 'Because the floor absorbs the hill; no discipline needed', 'Because the steady push lands in step with the motion; accelerate BRISKLY through the hill, never idle near r = 1'],
        answer: 4,
        explain: 'At r = 1 the denominator collapses to 2ζr and T = √1.04/0.2 = 5.099020 — the mounts hand the floor five times the shake. The discipline: climb past the corner (270.094895 rpm) quickly, never cruise on the hill.' },
      { q: 'The mounts are softened to k = 5000 N·m⁻¹. What does the design map price for the new sag and share?',
        options: ['δ_st = 0.006131 m and T_und = 0.0705', 'δ_st = 0.049050 m and T_und = 0.008708 — 2× quieter', 'δ_st unchanged at 0.024525 m and T_und halved', 'δ_st = 0.098100 m and T_und = 0.004356 — 4× quieter for 4× the squash', 'The sag is irrelevant to isolation'],
        answer: 3,
        explain: 'k = 5000 → ωₙ = √(5000/50) = 10 EXACT; the sag δ_st = m·g/k = 0.098100 m; r doubles to 15.184365; T_und = 1/(r²−1) = 0.004356. Doubling r quarters the far-field share — squash is the isolation budget.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 10.3', sets: [
      { level: 'L1', questions: [
        { q: 'Price ωₙ, the sag, and the mount damping coefficient for the register (m = 50 kg, k = 20000 N·m⁻¹, ζ = 0.1).',
          solution: [
            'Sol. The pace: ωₙ = √(k/m) = √(20000/50) = 20 EXACT rad·s⁻¹.',
            'Now, the sag: δ_st = m·g/k = 50 × 9.81/20000 = 0.024525 m.',
            'So, the critical drag: c_c = 2m·ωₙ = 2 × 50 × 20 = 2000 N·s·m⁻¹; c = ζ·c_c = 200 EXACT N·s·m⁻¹.',
            'Hence the mounts: 20 EXACT pace, two-and-a-half centimetres of squash, 200 N·s·m⁻¹ of oil.',
            '∴ ωₙ = 20 EXACT; δ_st = 0.024525 m; c = 200 EXACT N·s·m⁻¹.',
          ], answer: 'ωₙ = 20 EXACT rad·s⁻¹; δ_st = 0.024525 m; c = ζ·2m·ωₙ = 200 EXACT N·s·m⁻¹.' },
        { q: 'Convert 1450 rpm to the frequency ratio r on these mounts.',
          solution: [
            'Sol. The run pace: ω = 2π·1450/60 = 151.843645 rad·s⁻¹.',
            'Now, the ratio: r = ω/ωₙ = 151.843645/20 = 7.592182.',
            'So, the square: r² = 57.641239 — the far-field currency.',
            'Hence the machine runs 7.59 tempos above its mounts, deep past the √2 corner (1.414214).',
            '∴ r = 7.592182 (r² = 57.641239).',
          ], answer: 'ω = 151.843645 rad·s⁻¹; r = 7.592182; r² = 57.641239.' },
        { q: 'Price the undamped transmissibility at the run ratio, and the percent isolation it promises.',
          solution: [
            'Sol. The undamped form: T = 1/(r²−1) = 1/(57.641239−1) = 0.017655.',
            'Now, the isolation: 1 − 0.017655 = 0.982345 → 98.235%.',
            'So, springs alone already turn away 98 of every 99 newtons of shake.',
            'Hence the damping question is the only one left — and seat text prices it at 0.032088.',
            '∴ T_und = 0.017655 → 98.235% isolated undamped.',
          ], answer: 'T_und = 1/(r²−1) = 0.017655 → 98.235% isolated on the undamped mounts.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Price the damped transmissibility at the run ratio (ζ = 0.1) and the floor\'s force bill for F₀ = 400 N.',
          solution: [
            'Sol. The drag term: 2ζr = 2 × 0.1 × 7.592182 = 1.518436; its square 2.305648.',
            'Now, the numerator: √(1+2.305648) = √3.305648 = 1.818144.',
            'So, the denominator: √((1−57.641239)² + 2.305648) = √(3208.24+2.31) = 56.661581.',
            'Hence T = 1.818144/56.661581 = 0.032088 → 96.791% isolated; the floor feels 400 × 0.032088 = 12.835 N.',
            '∴ T = 0.032088; the floor receives 12.835 N of the 400 N (vs 7.062 N undamped).',
          ], answer: 'T = 1.818144/56.661581 = 0.032088 → 96.791% isolated; the floor feels 12.835 N (damped) vs 7.062 N (undamped).', figures: [{ caption: 'the corner-crossing proof: the drag term sits identically in numerator and denominator at r = √2, so every ζ crosses at T = 1 EXACT — corner speed 270.094895 rpm', svg: tomFS1() }] },
        { q: 'Price the magnifier and the transmissibility at resonance (r = 1) for the mounts, and the hill bill for F₀ = 400 N.',
          solution: [
            'Sol. The magnifier: M ≈ 1/(2ζ) = 5 EXACT at r = 1; the true peak 5.025189 at r = 0.989949.',
            'Now, the transmissibility: T_res = √(1+(2ζ)²)/(2ζ) = √1.04/0.2 = 5.099020.',
            'So, the hill bill: the floor would feel 400 × 5.099020 = 2039.608 N — five times the shake, sustained.',
            'Hence the startup discipline: climb briskly past the corner, never cruise at r = 1.',
            '∴ M = 5 EXACT (peak 5.025189 at 0.989949); T_res = 5.099020; hill bill 2039.608 N.',
          ], answer: 'M ≈ 5 EXACT (true peak 5.025189 at r = 0.989949); T_res = 5.099020; at resonance the floor would feel 2039.608 N.' },
        { q: 'Where does the mount corner sit in rpm, and why must the compressor pass it briskly?',
          solution: [
            'Sol. The corner ratio: r = √2 = 1.414214, so ω_corner = 20√2 = 28.284271 rad·s⁻¹.',
            'Now, in rpm: N = 28.284271 × 60/2π = 270.094895 rpm.',
            'So, between N_c-family (ωₙ = 20 EXACT = 190.985932 rpm) and the corner, T > 1 — the amplifying zone.',
            'Hence the run-up rule: sweep through 191–270 rpm without lingering; idle anywhere else.',
            '∴ Corner at 270.094895 rpm; pass it briskly — the hill behind it still amplifies at 5.099020.',
          ], answer: 'ω_corner = 20√2 = 28.284271 rad·s⁻¹ = 270.094895 rpm; below it the mounts amplify (T up to 5.099020), so startup sweeps through without idling.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Prove the corner law: T = 1 EXACT at r = √2 for every ζ.',
          solution: [
            'Sol. Set r² = 2: then (1−r²)² = (−1)² = 1 and (2ζr)² = 8ζ².',
            'Now, the numerator: √(1+8ζ²). The denominator: √(1+8ζ²) — the SAME expression.',
            'So, T = √(1+8ζ²)/√(1+8ζ²) = 1 EXACT, independent of ζ — the engine verified ζ ∈ {0, 0.1, 0.25, 0.5}.',
            'Hence all damping curves cross at the single point (√2, 1): democracy at the toll booth.',
            '∴ T = 1 EXACT at r = √2 for every ζ.',
          ], answer: 'At r² = 2 the drag term 8ζ² appears identically in numerator and denominator, so T = 1 EXACT for every damping ratio — the single crossing point of the whole family.' },
        { q: 'A machine must not exceed T = 0.05 undamped. What minimum r serves, and what ωₙ range does that give the 1450 rpm machine?',
          solution: [
            'Sol. The ask: 1/(r²−1) ≤ 0.05 → r²−1 ≥ 20 → r ≥ √21 = 4.582576.',
            'Now, the pace: ωₙ ≤ ω/r = 151.843645/4.582576 = 33.131140 rad·s⁻¹.',
            'So, the sag floor: δ_st ≥ g/ωₙ² = 9.81/1097.674 = 0.008937 m — at least about nine millimetres of squash.',
            'Hence any mount sagging more than 0.008937 m delivers T ≤ 0.05 for this machine; the register\'s 0.024525 m does far better.',
            '∴ r ≥ 4.582576; ωₙ ≤ 33.131140 rad·s⁻¹; sag ≥ 0.008937 m.',
          ], answer: 'T ≤ 0.05 undamped asks r ≥ √21 = 4.582576, i.e. ωₙ ≤ 33.131140 rad·s⁻¹ and a sag of at least 0.008937 m.' },
        { q: 'Two mount pairs offer sag 0.024525 m and 0.098100 m. Price both paces and both undamped shares, and state the trade.',
          solution: [
            'Sol. Pair one: ωₙ = √(9.81/0.024525) = 20 EXACT; r = 7.592182; T_und = 0.017655.',
            'Now, pair two: ωₙ = √(9.81/0.098100) = 10 EXACT; r = 15.184365; T_und = 1/(230.564861−1) = 0.004356.',
            'So, the softer pair is 0.017655/0.004356 = 4.05× quieter in the far field.',
            'Hence the trade: 4× the sag (0.024525 → 0.098100 m) buys ~4× the quiet — squash is the budget.',
            '∴ 20 EXACT/0.017655 vs 10 EXACT/0.004356; the soft pair wins the floor, costs the space.',
          ], answer: 'Pair one: ωₙ = 20 EXACT, T_und = 0.017655. Pair two: ωₙ = 10 EXACT, T_und = 0.004356 — four times the squash buys about four times the quiet.', figures: [{ caption: 'the sag inversion panel: 4× the sag halves ωₙ twice (20 EXACT → 14.142136 → 10 EXACT) and the undamped share falls 0.017655 → 0.008708 → 0.004356', svg: tomFS2() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Derive T = √(1+(2ζr)²)/√((1−r²)²+(2ζr)²) from the force paths, naming each step.',
          solution: [
            'Sol. The steady answer: X = (F₀/k)·M with M = 1/√((1−r²)²+(2ζr)²).',
            'Now, the two roads down: the spring hands k·X; the dashpot hands c·Xω; they stand a quarter-cycle apart, so they add in quadrature: F_floor = X√(k²+(cω)²).',
            'So, normalize: F_floor/F₀ = √(1+(cω/k)²)·M = √(1+(2ζr)²)/√((1−r²)²+(2ζr)²) — since cω/k = 2ζωₙω/k·(ωₙ/ωₙ) = 2ζr.',
            'Hence the law: the machine\'s answer in the denominator, the dashpot\'s tax in the numerator.',
            '∴ T = √(1+(2ζr)²)/√((1−r²)²+(2ζr)²).',
          ], answer: 'F_floor = X√(k²+(cω)²) with X = (F₀/k)·M; dividing by F₀ and using cω/k = 2ζr gives T = √(1+(2ζr)²)/√((1−r²)²+(2ζr)²).' },
        { q: 'The machine also runs at 700 rpm during a slow-roll check. Is that pace safe on the register mounts?',
          solution: [
            'Sol. The slow-roll pace: ω = 2π·700/60 = 73.303829 rad·s⁻¹.',
            'Now, the ratio: r = 73.303829/20 = 3.665191 — above the corner 1.414214, below the run 7.592182.',
            'So, the undamped share: T = 1/(r²−1) = 1/(13.433645−1) = 0.080429 — still 92% isolated.',
            'Hence slow roll is safe but four-and-a-half times rougher than cruise (0.017655); avoid lingering near r = 1 (190.985932 rpm) where T = 5.099020.',
            '∴ r = 3.665191, T_und = 0.080429 — safe, rougher, and never cruise at 190.985932 rpm.',
          ], answer: 'r = 73.303829/20 = 3.665191; T_und = 0.080429 (92% isolated) — safe but rougher than cruise; the true danger pace is ωₙ = 190.985932 rpm (T_res = 5.099020).' },
        { q: 'Argue from the numbers why ζ = 0.1 is a good compromise for the mounts, against ζ = 0 and ζ = 0.25.',
          solution: [
            'Sol. At the hill (r = 1): ζ = 0 gives an unbounded bill (T → ∞ undamped at exactly r = 1); ζ = 0.1 caps it at 5.099020; ζ = 0.25 caps it at √(1+0.25)/0.5 = 2.236068.',
            'Now, at the valley (r = 7.592182): ζ = 0 gives 0.017655; ζ = 0.1 gives 0.032088; ζ = 0.25 gives √(1+14.3648)/√(3208.24+14.3648) = 3.921578/56.764022 = 0.069084.',
            'So, the valley cost of ζ = 0.25 is 3.9× the register\'s 0.032088 — the tax compounds fast.',
            'Hence ζ = 0.1 buys a bounded hill for a modest valley tax — the honest compromise.',
            '∴ Hill: ∞ / 5.099020 / 2.236068; valley: 0.017655 / 0.032088 / 0.069084 — ζ = 0.1 is the balanced pick.',
          ], answer: 'At the hill ζ = 0.1 caps T at 5.099020 (ζ = 0 is unbounded, ζ = 0.25 gives 2.236068); at the valley the tax is 0.032088 (vs 0.017655 and 0.069084) — ζ = 0.1 balances a bounded hill against a modest valley tax.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Build the register\'s complete mount ledger across the paces 190.985932, 270.094895 and 151.843645 rad·s⁻¹ — in rpm terms — and rank them.',
          solution: [
            'Sol. ω = ωₙ = 20 EXACT (190.985932 rpm): r = 1, T = 5.099020 — the hill, the worst seat.',
            'Now, ω = 20√2 = 28.284271 (270.094895 rpm): r = √2, T = 1 EXACT — the corner, no benefit no harm.',
            'So, ω = 151.843645 (1450 rpm): r = 7.592182, T = 0.032088 — the valley, 96.791% isolated.',
            'Hence the ranking (floor\'s bill, per 400 N): 2039.608 N at the hill, 400 N at the corner, 12.835 N at cruise — a 169× spread.',
            '∴ Hill 5.099020 > corner 1 EXACT > valley 0.032088 — cruise at 1450 rpm and never linger below 270.094895.',
          ], answer: '190.985932 rpm (r = 1): T = 5.099020. 270.094895 rpm (r = √2): T = 1 EXACT. 1450 rpm (r = 7.592182): T = 0.032088. The floor\'s bill spans 2039.608 → 400 → 12.835 N.' },
        { q: 'Essay: the washing machine that walked is now quiet on its feet. Tell the whole story with the register\'s numbers, and hand the reader to seat 10.4.',
          solution: [
            'Sol. The rigid floor was r ≈ 0 territory: every newton of shake landed (T → 1 with k huge — actually with ωₙ enormous, T ≈ 1: full transmission).',
            'Now, the soft feet created a system: sag 0.024525 m, ωₙ = 20 EXACT, ζ = 0.1 — a doorway with a doorman.',
            'So, the spin pace (here the compressor\'s 1450 rpm, r = 7.592182) runs deep past the corner: T = 0.032088, 96.791% never lands.',
            'Hence quiet is a frequency-ratio achievement, not a cushion\'s softness alone: the mount must be SOFT (small ωₙ) and the machine FAST (large ω).',
            '∴ Seat 10.4 flips the story: the shaft IS the spring, the disc IS the mass, the eccentricity IS the pusher — and r = 1 becomes the critical speed itself.',
          ], answer: 'Rigid mounting transmits everything; soft mounts (sag 0.024525 m → ωₙ = 20 EXACT, ζ = 0.1) at a fast run pace (r = 7.592182) deliver T = 0.032088 — 96.791% isolation. Seat 10.4 runs the same curve on a shaft: the whirl peak at r = 1 is the critical speed.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the seat as an examiner: state the mount pins, the corner law, the honest tax, and hand the reader to seat 10.4.',
          solution: [
            'Sol. The pins: ωₙ = 20 EXACT, δ_st = 0.024525 m, ζ = 0.1 (c = 200 EXACT), run ω = 151.843645 (1450 rpm), r = 7.592182.',
            'Now, the readings: M_run = 0.017649; T_und = 0.017655; T_damped = 0.032088 → 96.791% isolated; the floor feels 12.835 N of 400 N.',
            'So, the corner: T = 1 EXACT at r = √2 (270.094895 rpm) for every ζ; the hill T_res = 5.099020 demands a brisk pass.',
            'Hence the tax: damping costs 12.835 vs 7.062 N at cruise and saves the machine on the hill.',
            '∴ Seat 10.4: the shaft as spring, the disc as mass, the eccentricity as pusher — the critical speed is r = 1 come to life.',
          ], answer: 'Pins: 20 EXACT, 0.024525 m, ζ = 0.1, r = 7.592182, T = 0.032088 (96.791% isolated, 12.835 N to the floor). Corner T = 1 EXACT at 270.094895 rpm for every ζ; hill 5.099020. On to seat 10.4 — whirling and the critical speed.' },
      ] },
    ] },
  ],
}



// seat 10.4 (tom1004), ENG RUN 53 — theory-of-machines ch.10 'Vibrations',
// lesson 'Critical Speed and Whirling of Shafts'. Born ELI5 (amendment 17,
// 2026-12-28): the voice of docs/project/ELI5_PEDAGOGY.md carries the whole seat.
// Orchestrator direct-write on the banked spec (spec-tom1004.md) — the
// degraded-gateway law, seventh cycle. Every number rides scripts/pin_check_tm10.py
// (172 checks, 0 FAILURES — register R10d the shaft register), at engine truth
// exactly, g = 9.81 m·s⁻².
// REGISTER R10d (light shaft k = 6000 N·m⁻¹, disc m = 6 kg, e = 0.0002 m):
//   ω_c = √(k/m) = √1000 = 31.622777 rad·s⁻¹; f_c = 5.032921 Hz; N_c = 301.975273 rpm.
//   δ_st = m·g/k = 0.009810 m; g/δ_st = 1000 EXACT → √ = ω_c (Rayleigh single-mass).
//   whirl y = e·r²/(1−r²): r = 0.5 → +e/3 = 0.000066667 m (heavy side out);
//   r = 0.8 → +1.777778e = 0.000355556 m; r = 2 → −4/3·e = −0.000266667 m
//   (self-centering); r = 5 → −25/24·e = −0.000208333 m; r = 10 → −100/99·e =
//   −0.000202020 m; |y| → e asymptote.
//   speeds: r = 0.5 → 150.987636 rpm; r = 0.8 → 241.580218 rpm; r = 2 → 603.950545
//   rpm; r = 5 → 1509.876363 rpm.
//   damped whirl ζ = 0.05: y/e at r = 1 = 1/(2ζ) = 10 EXACT; true peak 10.012523 at
//   r_peak = 1/√(1−2ζ²) = 1.002509 (leaning supercritical).
//   75% rule: safe ω = 0.75·ω_c = 23.717082 rad·s⁻¹ = 226.481454 rpm.
//   stiffness law: k doubled → ω_c = 44.721360 (×√2), δ_st 0.004905 m, g/δ_st = 2000
//   EXACT. mass law: m doubled → ω_c = 22.360680 (÷√2).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing
// are OURS; no book figure or example appears here.

// ------------------------------------------------------------------
// helper family tomG — palette c515, font f515 (seat 10.4 only)
// ------------------------------------------------------------------
const c515 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#2f5f5c', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff', cream: '#f8fafc' }
const f515 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomGSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomGTxt = (x: number, y: number, s: string, size = 13, color = c515.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f515}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomGLine = (x1: number, y1: number, x2: number, y2: number, color = c515.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomGCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c515.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomGDot = (x: number, y: number, color = c515.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomGArrow = (x1: number, y1: number, x2: number, y2: number, color = c515.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomGLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomGHalo = (x: number, y: number, s: string, size = 13, color = c515.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f515}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomGPoly = (pts: [number, number][], color = c515.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomGRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c515.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomGPill = (cx: number, cy: number, s: string, size = 11.5, color = c515.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c515.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f515}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}
const tomGBadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#eef4f2" stroke="${c515.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f515}" font-size="11" fill="${c515.ink}" text-anchor="middle" font-weight="700">${s}</text>`

// ------------------------------------------------------------------
// body figure F1 — the Jeffcott register
// ------------------------------------------------------------------
const tomGF1 = (): string => {
  const g: string[] = []
  g.push(tomGTxt(400, 20, 'THE JEFFCOTT REGISTER — LIGHT SHAFT, ECCENTRIC DISC', 11.5, c515.ink))
  // bearings
  g.push(tomGRect(60, 180, 44, 60, c515.panel, c515.ink, 2.2, 4))
  g.push(tomGRect(696, 180, 44, 60, c515.panel, c515.ink, 2.2, 4))
  g.push(tomGHalo(82, 260, 'bearing A', 10.5, c515.ink))
  g.push(tomGHalo(718, 260, 'bearing B', 10.5, c515.ink))
  // the shaft (exaggerated bow)
  g.push(tomGPoly([[104, 208], [260, 208], [400, 236], [540, 208], [696, 208]], c515.teal, 2.6))
  g.push(tomGPoly([[104, 212], [260, 212], [400, 240], [540, 212], [696, 212]], c515.teal, 2.2))
  // the disc
  g.push(tomGRect(368, 116, 64, 84, c515.panel, c515.ink, 2.4, 6))
  g.push(tomGHalo(400, 150, 'disc m = 6 kg', 11, c515.ink))
  g.push(tomGHalo(400, 168, 'k = 6000 N·m⁻¹ (the bend)', 10, c515.tealInk))
  // geometric points S, O, G
  g.push(tomGDot(400, 226, c515.mid, 5))
  g.push(tomGHalo(416, 274, 'S — shaft centre (on the static curve)', 10.5, c515.mid, 'start'))
  g.push(tomGDot(400, 238, c515.orange, 5))
  g.push(tomGHalo(416, 292, 'O — disc centre (bent with the shaft)', 10.5, c515.orange, 'start'))
  g.push(tomGDot(412, 252, c515.red, 5))
  g.push(tomGHalo(416, 310, 'G — centre of mass (e = 0.0002 m off O)', 10.5, c515.red, 'start'))
  g.push(tomGArrow(400, 238, 412, 252, c515.red, 1.8))
  g.push(tomGHalo(300, 320, 'e — the eccentricity: nobody builds a perfect disc', 10.5, c515.ink, 'end'))
  // whirl arrow
  g.push(tomGCirc(400, 238, 44, 'none', c515.sep, 1.4, '4 4'))
  g.push(tomGArrow(444, 238, 444, 216, c515.amber, 2.2))
  g.push(tomGHalo(452, 200, 'the whirl: the bow turns once per revolution', 10.5, c515.amber, 'start'))
  g.push(tomGPill(400, 356, 'one coordinate again — the bend y; the spring is the shaft, the mass is the disc', 11))
  g.push(tomGTxt(400, 424, 'ω_c = √(k/m) = √1000 = 31.622777 rad·s⁻¹ → N_c = 301.975273 rpm — the speed the shaft fears', 10, c515.ink))
  return tomGSvg(800, 456, 'The Jeffcott register: two bearings carry a light shaft of stiffness 6000 newtons per metre bent sideways by a distance y, with a 6-kilogram disc whose centre of mass sits an eccentricity of 0.2 millimetres from the disc centre; the bow whirls once per revolution and the critical speed is 301.975273 rpm.', g)
}

// ------------------------------------------------------------------
// body figure F2 — the y/e curve
// ------------------------------------------------------------------
const tomGF2 = (): string => {
  const g: string[] = []
  g.push(tomGTxt(400, 20, 'THE WHIRL CURVE — y/e = r²/(1−r²) AND ITS POLE AT r = 1', 11.5, c515.ink))
  const x0 = 80, x1 = 740, yMid = 230, scale = 40
  g.push(tomGLine(x0, yMid, x1, yMid, c515.sep, 1.6, '5 4'))
  // below resonance branch
  const ptsL: [number, number][] = []
  for (let i = 0; i <= 120; i++) {
    const r = 0.02 + (i / 120) * (0.968 - 0.02)
    ptsL.push([x0 + (r / 3) * (x1 - x0), yMid - Math.min((r * r) / (1 - r * r), 5.6) * scale])
  }
  g.push(tomGPoly(ptsL, c515.teal, 2.8))
  // above resonance branch
  const ptsR: [number, number][] = []
  for (let i = 0; i <= 150; i++) {
    const r = 1.032 + (i / 150) * (3 - 1.032)
    ptsR.push([x0 + (r / 3) * (x1 - x0), yMid - (r * r) / (1 - r * r) * scale])
  }
  g.push(tomGPoly(ptsR, c515.orange, 2.8))
  // pole
  const poleX = x0 + (1 / 3) * (x1 - x0)
  g.push(tomGLine(poleX, 80, poleX, 380, c515.red, 1.8, '5 4'))
  g.push(tomGHalo(poleX - 8, 96, 'the pole at r = 1: resonance', 10.5, c515.red, 'end'))
  // marked points
  g.push(tomGDot(x0 + (0.5 / 3) * (x1 - x0), yMid - (0.25 / 0.75) * scale, c515.teal, 5))
  g.push(tomGHalo(x0 + (0.5 / 3) * (x1 - x0), yMid - (0.25 / 0.75) * scale - 12, 'r = 0.5: y = +e/3', 10, c515.tealInk))
  g.push(tomGDot(x0 + (0.8 / 3) * (x1 - x0), yMid - (0.64 / 0.36) * scale, c515.teal, 5))
  g.push(tomGHalo(x0 + (0.8 / 3) * (x1 - x0) + 10, yMid - (0.64 / 0.36) * scale - 6, 'r = 0.8: +1.777778 e', 10, c515.tealInk, 'start'))
  g.push(tomGDot(x0 + (2 / 3) * (x1 - x0), yMid - (-4 / 3) * scale, c515.orange, 5))
  g.push(tomGHalo(x0 + (2 / 3) * (x1 - x0) + 10, yMid - (-4 / 3) * scale + 16, 'r = 2: −4/3 e (flipped)', 10, c515.amber, 'start'))
  g.push(tomGHalo(620, 130, 'above the pole: y < 0 — self-centering', 10.5, c515.orange))
  g.push(tomGHalo(170, 130, 'below: y > 0 — heavy side out', 10.5, c515.teal))
  g.push(tomFPill5(400, 424, 'the ledger divides by (1−r²): at r = 1 it asks for infinite bow — resonance', 11))
  return tomGSvg(800, 456, 'The whirl curve: below the critical ratio the deflection grows from a third of the eccentricity at r = 0.5 to 1.777778 times it at r = 0.8, the curve poles upward at r = 1, and above the pole the deflection is negative — minus four-thirds of the eccentricity at r = 2 — as the rotor self-centers.', g)
}
function tomFPill5(cx: number, cy: number, s: string, size: number): string {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c515.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f515}" font-size="${size}" fill="${c515.ink}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}

// ------------------------------------------------------------------
// body figure F3 — the three positions (S-O-G geometry)
// ------------------------------------------------------------------
const tomGF3 = (): string => {
  const g: string[] = []
  g.push(tomGTxt(400, 20, 'THE THREE POSITIONS — WHERE G SITS AS r SWEEPS', 11.5, c515.ink))
  const panel = (ox: number, r: string, title: string, col: string, offset: number) => {
    g.push(tomGRect(ox, 56, 226, 220, c515.cream, c515.sep, 1.5, 8))
    g.push(tomGHalo(ox + 113, 82, title, 11, col))
    // shaft axis line
    g.push(tomGLine(ox + 30, 150, ox + 196, 150, c515.mid, 1.6, '4 3'))
    g.push(tomGHalo(ox + 30, 142, 'S', 11, c515.mid, 'middle', '700'))
    // disc centre O
    g.push(tomGDot(ox + 113 + offset, 150, c515.orange, 6))
    g.push(tomGHalo(ox + 113 + offset, 172, 'O', 11, c515.orange, 'middle', '700'))
    // mass centre G
    g.push(tomGDot(ox + 113 + offset + (offset >= 0 ? 22 : -14), 150, c515.red, 6))
    g.push(tomGHalo(ox + 113 + offset + (offset >= 0 ? 22 : -14), 172, 'G', 11, c515.red, 'middle', '700'))
    // eccentricity arrow
    g.push(tomGArrow(ox + 113 + offset, 150, ox + 113 + offset + (offset >= 0 ? 22 : -14), 150, c515.red, 1.6))
    g.push(tomGHalo(ox + 113, 214, r, 10.5, col, 'middle', '700'))
  }
  panel(24, 'r = 0.5 → y = +e/3', 'BELOW: heavy side out', c515.teal, 26)
  panel(288, 'r = 1 → the pole', 'AT: the bow runs away', c515.amber, 0)
  g.push(tomGHalo(401, 214, 'y → ∞ (damped: 10.012523 e)', 10, c515.amber))
  panel(552, 'r = 2 → y = −4/3 e', 'ABOVE: G between O and S', c515.orange, 40)
  g.push(tomGHalo(401, 250, 'the sign flip: G crosses the shaft axis at resonance', 10.5, c515.ink))
  g.push(tomGPill(400, 300, 'below, the heavy side leads the bow; above, the bow chases the light side — the rotor swings about its own G', 11))
  g.push(tomGTxt(400, 424, 'self-centering: |y| → e as r → ∞ — the disc rides a ring of radius exactly its own eccentricity', 10, c515.ink))
  return tomGSvg(800, 456, 'The three positions of the mass centre: below the critical ratio G swings outside the disc centre O with the bow at a third of the eccentricity; at the pole the bow runs away; above it G sits between O and the shaft centre S as the rotor centers itself on its own eccentricity.', g)
}

// ------------------------------------------------------------------
// body figure F4 — the self-centering asymptote
// ------------------------------------------------------------------
const tomGF4 = (): string => {
  const g: string[] = []
  g.push(tomGTxt(400, 20, 'THE SELF-CENTERING ASYMPTOTE — |y|/e SETTLES TO 1', 11.5, c515.ink))
  const x0 = 90, x1 = 720, yBase = 300, scale = 220
  g.push(tomGLine(x0, yBase, x1, yBase, c515.ink, 2))
  // asymptote |y|/e = 1
  g.push(tomGLine(x0, yBase - scale, x1, yBase - scale, c515.red, 1.8, '5 4'))
  g.push(tomGHalo(716, yBase - scale - 8, 'the e-ring: |y| = e', 10.5, c515.red, 'end'))
  const pts: [number, number][] = []
  for (let i = 0; i <= 220; i++) {
    const r = 1.05 + (i / 220) * 9
    pts.push([x0 + ((r - 1.05) / 9) * (x1 - x0), yBase - Math.min((r * r) / (r * r - 1), 3.2) * scale])
  }
  g.push(tomGPoly(pts, c515.orange, 2.8))
  // register points
  const mark = (r: number, label: string) => {
    const x = x0 + ((r - 1.05) / 9) * (x1 - x0)
    const v = (r * r) / (r * r - 1)
    g.push(tomGDot(x, yBase - v * scale, c515.teal, 5))
    g.push(tomGHalo(x + 6, yBase - v * scale - 12, label, 10, c515.tealInk, 'start'))
  }
  mark(2, 'r = 2: 1.333333 e')
  mark(5, 'r = 5: 1.041667 e')
  mark(10, 'r = 10: 1.010101 e')
  for (const r of [2, 5, 10]) {
    const x = x0 + ((r - 1.05) / 9) * (x1 - x0)
    g.push(tomGLine(x, yBase, x, yBase + 6, c515.mid, 1.4))
    g.push(tomGHalo(x, yBase + 22, `r = ${r}`, 10, c515.mid))
  }
  g.push(tomGHalo(210, 90, 'the pole\'s far side: the bow shrinks fast past r = 2', 10.5, c515.mid))
  g.push(tomGPill(400, 424, 'turbines run supercritical ON PURPOSE: past the pole the rotor centers itself on its own eccentricity', 11))
  return tomGSvg(800, 456, 'The self-centering asymptote: past the pole the whirl magnitude falls from 1.333333 eccentricities at ratio 2 to 1.041667 at ratio 5 and 1.010101 at ratio 10, hugging the eccentricity ring — the rotor spins about its own centre of mass.', g)
}

// ------------------------------------------------------------------
// body figure F5 — the design map
// ------------------------------------------------------------------
const tomGF5 = (): string => {
  const g: string[] = []
  g.push(tomGTxt(400, 20, 'THE DESIGN MAP — THE RAYLEIGH RULER AND THE SAFE ZONE', 11.5, c515.ink))
  const x0 = 90, x1 = 730, yBase = 300, scale = 7.2
  g.push(tomGLine(x0, yBase, x1, yBase, c515.ink, 2))
  g.push(tomGLine(x0, yBase, x0, 80, c515.mid, 1.6))
  const pts: [number, number][] = []
  for (let i = 0; i <= 200; i++) {
    const d = 0.004 + (i / 200) * 0.036
    const wn = Math.sqrt(9.81 / d)
    pts.push([x0 + ((d - 0.004) / 0.036) * (x1 - x0), yBase - ((wn - 15) / 40) * (yBase - 80)])
  }
  g.push(tomGPoly(pts, c515.teal, 2.8))
  // register point
  const regX = x0 + ((0.00981 - 0.004) / 0.036) * (x1 - x0)
  const regY = yBase - ((31.622777 - 15) / 40) * (yBase - 80)
  g.push(tomGDot(regX, regY, c515.red, 6))
  g.push(tomGHalo(regX + 12, regY - 8, 'the shaft: sag 0.009810 m → ω_c = 31.622777 (N_c = 301.975273 rpm)', 10, c515.red, 'start'))
  // safe zone shading below 75%
  const safeX = x0 + ((0.00981 - 0.004) / 0.036) * (x1 - x0)
  g.push(tomGRect(x0, yBase - ((23.717082 - 15) / 40) * (yBase - 80) - 4, safeX - x0, (yBase - 80) * (8.717082 / 40) + 8, '#e7f6f1', c515.teal, 1.2, 4))
  g.push(tomGHalo((x0 + safeX) / 2, yBase - ((23.717082 - 15) / 40) * (yBase - 80) + 22, 'the 75% safe zone', 10.5, c515.tealInk, 'middle', '700'))
  g.push(tomGHalo(safeX - 4, regY + 30, 'safe ceiling 0.75·ω_c = 23.717082 → 226.481454 rpm', 10, c515.teal, 'end'))
  // stiff variant
  const stX = x0 + ((0.004905 - 0.004) / 0.036) * (x1 - x0)
  g.push(tomGDot(stX, yBase - ((44.721360 - 15) / 40) * (yBase - 80), c515.amber, 5))
  g.push(tomGHalo(stX - 10, yBase - ((44.721360 - 15) / 40) * (yBase - 80) - 8, 'k doubled: 44.721360 (δ_st 0.004905)', 10, c515.amber, 'end'))
  // heavy variant
  const hX = regX + (x1 - x0) * 0.22
  g.push(tomGDot(hX, yBase - ((22.360680 - 15) / 40) * (yBase - 80), c515.orange, 5))
  g.push(tomGHalo(hX + 8, yBase - ((22.360680 - 15) / 40) * (yBase - 80) + 16, 'm doubled: 22.360680', 10, c515.orange, 'start'))
  g.push(tomFPill5(400, 424, 'measure the sag once — √(g/δ_st) prices the shaft; stiffen to raise the danger line, fatten the disc to lower it', 11))
  return tomGSvg(800, 456, 'The design map: the critical pace falls as the square root of g over the sag; the register shaft sags 0.009810 metres for 31.622777 radians per second, doubling the stiffness raises the pace to 44.721360, doubling the disc lowers it to 22.360680, and the 75 percent safe zone sits below 23.717082.', g)
}

// ------------------------------------------------------------------
// body figure F6 — the whirler gallery
// ------------------------------------------------------------------
const tomGF6 = (): string => {
  const g: string[] = []
  g.push(tomGTxt(400, 20, 'THE WHIRLER GALLERY — WHO LIVES ON WHICH SIDE OF r = 1', 11.5, c515.ink))
  const panel = (ox: number, title: string, lines: string[], col: string) => {
    g.push(tomGRect(ox, 56, 172, 210, c515.cream, c515.sep, 1.5, 8))
    g.push(tomGHalo(ox + 86, 82, title, 10.5, col))
    lines.forEach((s, i) => g.push(tomGTxt(ox + 86, 112 + i * 24, s, 9.8, c515.ink)))
  }
  panel(28, 'the shop fan', ['subcritical on purpose', 'N < 0.75·N_c', 'bows: e/3 at r = 0.5', 'stiff shaft, small disc'], c515.teal)
  panel(214, 'the lab shaft', ['rides the pole', 'N_c = 301.975273 rpm', 'the thump speed', 'never idle here'], c515.amber)
  panel(400, 'the laundry drum', ['the thump at one pace', 'unbalance × resonance', 'walks at the critical', 'passes it climbing'], c515.orange)
  panel(586, 'the turbomachine', ['supercritical on purpose', 'r = 2: −4/3 e bow', 'self-centered on e', 'brisk pass at startup'], c515.red)
  g.push(tomGBadge(400, 300, '1'))
  g.push(tomGHalo(426, 304, 'whirl = synchronous: the bow turns once per revolution (forward whirl)', 10.5, c515.ink, 'start'))
  g.push(tomGBadge(400, 336, '2'))
  g.push(tomGHalo(426, 340, 'below r = 1 the heavy side leads; above r = 1 the bow chases the light side', 10.5, c515.ink, 'start'))
  g.push(tomGBadge(400, 372, '3'))
  g.push(tomGHalo(426, 376, 'the 75% rule and the brisk pass are the same law for fans and turbines', 10.5, c515.ink, 'start'))
  g.push(tomGPill(400, 424, 'one curve, four machines — the registry decides who fears the pole and who rides past it', 11))
  return tomGSvg(800, 456, 'The whirler gallery: the shop fan and the lab shaft stay subcritical under 75 percent of the critical speed, the laundry drum thumps exactly at its critical pace on the way up, and the turbomachine runs supercritical past the pole where the rotor self-centers on its own eccentricity.', g)
}

// ------------------------------------------------------------------
// solution figure S1 — the sign-flip geometry panel
// ------------------------------------------------------------------
const tomGS1 = (): string => {
  const g: string[] = []
  g.push(tomGTxt(400, 20, 'S1 — THE SIGN FLIP, PROVEN: y = e·r²/(1−r²) ACROSS THE POLE', 11.5, c515.ink))
  g.push(tomGRect(40, 44, 720, 210, c515.cream, c515.sep, 1.5, 8))
  const rows: [string, string, string][] = [
    ['r', 'the arithmetic', 'the read'],
    ['0.5 (150.987636 rpm)', 'y = e·0.25/0.75 = +e/3', '0.000066667 m — heavy side out'],
    ['0.8 (241.580218 rpm)', 'y = e·0.64/0.36 = +1.777778 e', '0.000355556 m — closing on the pole'],
    ['2 (603.950545 rpm)', 'y = e·4/(1−4) = −4/3 e', '−0.000266667 m — G between O and S'],
    ['5 (1509.876363 rpm)', 'y = e·25/(1−25) = −25/24 e', '−0.000208333 m — hugging the e-ring'],
  ]
  rows.forEach((r, i) => {
    const y = 80 + i * 34
    if (i === 0) {
      g.push(tomGTxt(66, y, r[0], 10.5, c515.mid, 'start'))
      g.push(tomGTxt(300, y, r[1], 10.5, c515.mid, 'start'))
      g.push(tomGTxt(560, y, r[2], 10.5, c515.mid, 'start'))
    } else {
      g.push(tomGBadge(54, y - 4, String(i)))
      g.push(tomGTxt(66, y, r[0], 10.5, c515.ink, 'start'))
      g.push(tomGTxt(300, y, r[1], 10.5, c515.ink, 'start'))
      g.push(tomGTxt(560, y, r[2], 10.5, i >= 3 ? c515.amber : c515.tealInk, 'start', '700'))
    }
  })
  g.push(tomGPill(400, 268, 'the denominator changes sign at r = 1: below it positive (bow out), above it negative (bow in) — no new physics, just the flip', 11))
  g.push(tomGTxt(400, 340, 'the centrifugal ledger: pull m·ω²(y+e) balances the shaft\'s k·y — one line of algebra, the whole curve', 10, c515.ink))
  return tomGSvg(800, 376, 'The sign-flip panel: the whirl readings march from plus a third of the eccentricity at ratio 0.5 through 1.777778 at 0.8, flip to minus four-thirds at ratio 2 and hug the ring at ratio 5 — the denominator 1 minus r squared changes sign at the pole.', g)
}

// ------------------------------------------------------------------
// solution figure S2 — the Rayleigh ruler panel
// ------------------------------------------------------------------
const tomGS2 = (): string => {
  const g: string[] = []
  g.push(tomGTxt(400, 20, 'S2 — THE RAYLEIGH RULER: ONE SAG MEASUREMENT PRICES THE SHAFT', 11.5, c515.ink))
  g.push(tomGRect(40, 44, 340, 210, c515.cream, c515.sep, 1.5, 8))
  g.push(tomGHalo(210, 72, 'the shaft ledger', 11, c515.teal))
  const rowsL: [string, string][] = [
    ['δ_st = m·g/k', '0.009810 m'],
    ['g/δ_st', '1000 EXACT'],
    ['ω_c = √(g/δ_st)', '31.622777'],
    ['N_c = ω_c·60/2π', '301.975273 rpm'],
  ]
  rowsL.forEach((r, i) => {
    const y = 106 + i * 34
    g.push(tomGTxt(66, y, r[0], 10.5, c515.ink, 'start'))
    g.push(tomGTxt(354, y, r[1], 10.5, c515.tealInk, 'end', '700'))
  })
  g.push(tomGRect(420, 44, 340, 210, c515.cream, c515.sep, 1.5, 8))
  g.push(tomGHalo(590, 72, 'the design dials', 11, c515.amber))
  const rowsR: [string, string][] = [
    ['k × 2 (stiffer shaft)', 'ω_c = 44.721360'],
    ['m × 2 (fatter disc)', 'ω_c = 22.360680'],
    ['the 75% ceiling', '226.481454 rpm'],
    ['the laws', 'ω_c ~ √k, ~ 1/√m'],
  ]
  rowsR.forEach((r, i) => {
    const y = 106 + i * 34
    g.push(tomGTxt(446, y, r[0], 10.5, c515.ink, 'start'))
    g.push(tomGTxt(734, y, r[1], 10.5, c515.amber, 'end', '700'))
  })
  g.push(tomGPill(400, 296, 'the sag IS the spring test: no vibration rig needed — a ruler and a square root price the whole shaft', 11))
  g.push(tomGTxt(400, 340, 'the Rayleigh n = 1 case of ω₁ ≈ √(g·Σwᵢyᵢ/Σwᵢyᵢ²): one mass collapses the sums to g/δ_st', 10, c515.ink))
  return tomGSvg(800, 376, 'The Rayleigh ruler panel: the shaft sags 0.009810 metres under its disc, g over the sag is exactly 1000, the square root gives the critical pace 31.622777 radians per second or 301.975273 rpm; doubling the stiffness or the mass moves it by root two either way, and the 75 percent ceiling sits at 226.481454 rpm.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonTom1004: Lesson = {
  id: 'tom-critical-speed-whirling',
  number: '10.4',
  title: 'Critical Speed and Whirling of Shafts',
  concepts: [
    'the light shaft and the eccentric disc',
    'whirl deflection y',
    'the eccentricity e',
    'the critical speed ω_c',
    'the sign flip at resonance',
    'self-centering',
    'the Rayleigh static-deflection law',
    'the 75% design rule',
  ],
  objectives: [
    'Set up the whirl ledger (centrifugal pull vs shaft stiffness) and land y = e·r²/(1−r²) so you can predict the bow at any speed.',
    'Price the critical speed both ways — ω_c = √(k/m) and √(g/δ_st) — so you can read a shaft\'s danger line off one sag measurement.',
    'Explain the sign flip and self-centering so you can argue why turbomachines run supercritical on purpose.',
    'Apply the 75% rule and the stiffness/mass laws so you can design a shaft\'s safe band, not just measure it.',
  ],
  prerequisites: ['tom-isolation-transmissibility'],
  sources: ['eng-tm-ch10-whirling-hannah', 'eng-tm-ch10-critical-speed-web', 'eng-tm-ch10-univphys-periodic', 'gate-2026-me-syllabus'],
  blocks: [
    { kind: 'para', text: 'Spin a jump rope slowly and it hangs in a lazy curve. Spin it faster and it bows out into a proud, stable arc — the rope has found a shape it likes. Machines do the same trick with metal. Every shop has one: a fan that hums sweetly at low speed and THUMPS violently at one particular pace — then goes quiet again if you dare run past it. A lab centrifuge, a pump shaft, a laundry drum at spin-up — all of them carry one speed to fear and one behaviour to exploit. This seat prices both. The system is seat 10.3 flipped inside out: the shaft itself is the spring (it bends, so it has a stiffness k), the disc on it is the mass, and the pusher is not external at all — it is the disc\'s own eccentricity, the tiny gap e between the disc\'s centre and its centre of mass that no manufacture can erase. Our register: a light shaft of k = 6000 N·m⁻¹ carrying a disc of m = 6 kg with e = 0.0002 m. Its critical speed is ω_c = √(k/m) = 31.622777 rad·s⁻¹ — 301.975273 rpm. Keep the four numbers warm: k, m, e, and the feared pace.' },
    { kind: 'figure', caption: 'fig 10.4.1 — the Jeffcott register: two bearings, a light shaft (k = 6000 N·m⁻¹) bowed by y, the disc (m = 6 kg), and the geometric trio S (shaft centre), O (disc centre), G (centre of mass, e = 0.0002 m off O); the bow whirls once per revolution.', svg: tomGF1() },
    { kind: 'heading', text: 'The whirl ledger' },
    { kind: 'para', text: 'Set the picture. The shaft runs between two bearings; at mid-span it carries the disc. The shaft\'s axis at the disc defines point S (it sits on the static deflection curve). The disc\'s geometric centre rides at O — displaced y from S by the shaft\'s bend. The disc\'s centre of mass G sits e off O — nobody builds a perfect disc, so G NEVER coincides with O. Now spin the whole thing. The mass G orbits at radius (y + e) about the shaft axis, so the rotation demands a centripetal pull of m·ω²·(y + e). Who supplies it? The bent shaft: its spring pull is k·y. Balance them: k·y = m·ω²·(y + e). Rearrange: y·(k − m·ω²) = m·ω²·e, divide by m and k: y·(1 − r²) = e·r² with r = ω/ω_c. One line of algebra gives the whole subject: y = e·r²/(1−r²). The whirl is SYNCHRONOUS — the bow turns with the shaft, once per revolution (forward whirl): the high spot stays high because the heavy side keeps leading it. In five-year-old words: the heavy side of the disc swings a little circle, the shaft bends to reach it, and the two pulls — bend and spin — argue until this curve decides.' },
    { kind: 'callout', tone: 'definition', title: 'Whirling and the critical speed, formally and in five-year-old words', text: 'Whirling is said to be the synchronous bowing of a rotating shaft — the deflection y rotating once per revolution with the shaft — governed by y = e·r²/(1−r²) with r = ω/ω_c; the critical speed ω_c = √(k/m) is the pace at which the ledger cannot balance and the bow runs away. For the register: ω_c = √(6000/6) = √1000 = 31.622777 rad·s⁻¹, f_c = 5.032921 Hz, N_c = 301.975273 rpm. In five-year-old words: the speed at which one turn of the shaft exactly matches one swing of the bent shaft — push in step forever, and the bow grows without permission.' },
    { kind: 'para', text: 'Why does the eccentricity exist at all — and why can no shop machine it away? Because a disc is not one object but a soup of them: the material\'s own density varies from pour to pour, the bore is machined a hair off the rim\'s centre, the keyway and the hub bolt add their own small asymmetries. Sum all of those and the centre of mass lands a fraction of a millimetre from the geometric centre — G apart from O, forever. This book has met the beast before: chapter 8\'s balancing craft measured unbalances in kg·m and killed them with correction masses, and seat 8\'s honest residue taught that some part of it always survives. The residual e = 0.0002 m here is precisely that survivor — a disc the balancing bench has already done its best for. Two honest numbers make the scale vivid: at r = 0.5 the bow is e/3 — 0.000066667 m, invisible to the eye but readable by any bearing; at the damped pole it is 10.012523·e — two millimetres, loudly audible, bearing-hungry. The whole subject of this seat is what happens to that tiny constant when the pace climbs — and the answer is one curve with one pole and one beautiful flip.' },
    { kind: 'heading', text: 'Below the critical speed: heavy side out' },
    { kind: 'para', text: 'Walk the curve\'s left side with the register\'s numbers. At half the critical pace — r = 0.5, which is 150.987636 rpm — the ledger says y = e·0.25/0.75 = +e/3 = 0.000066667 m: a bow of one third of the eccentricity, with G swinging OUTSIDE O. The heavy side leads the bow — the disc lurches around like a car with a flat tyre, the lump out front. Climb to r = 0.8 (241.580218 rpm): y = e·0.64/0.36 = +1.777778·e = 0.000355556 m — nearly double the eccentricity, and climbing fast as the denominator 1−r² thins. That is the left side\'s whole character: the bow grows like the square of the pace, gently at first, then urgently as r climbs toward 1. At r = 1 the ledger divides by zero — the denominator dies, the formula asks for an infinite bow, and that is the critical speed in the formula\'s own words. Of course no real bow is infinite: seat 10.2\'s drag caps it, and the damped register prices the peak at exactly 10·e with ζ = 0.05. But between the formula and the floor, the thump you have heard in real shops IS this curve\'s pole.' },
    { kind: 'figure', caption: 'fig 10.4.2 — the whirl curve: from +e/3 at r = 0.5 through +1.777778e at r = 0.8 to the pole at r = 1, then the flip to −4/3·e at r = 2 — the denominator 1−r² owns the whole shape.', svg: tomGF2() },
    { kind: 'para', text: 'Synchronous is the word that makes whirling feel different from every other vibration in this chapter, and it deserves a slow walk. When the compressor of seat 10.3 shook, the push came once per revolution but the ANSWER oscillated at the push\'s pace in a fixed direction — a shake, back and forth. Whirling is a rotary answer: the bow itself turns WITH the shaft, once per revolution, so the high spot of the bend travels around the shaft\'s circumference like the low spot of a wobbly bicycle wheel. Stand next to the machine and you feel one thump per revolution; touch the shaft and the rotating hard-spot tells your finger which way the bow runs — forward, with the spin, because the heavy side keeps leading it below the pole. This is why the condition is called the CRITICAL SPEED and not the critical frequency: the excitation is not an external rhythm applied to a standing structure, it is the shaft\'s own rotation matching its own bending pace, one turn for one swing. The rpm ladder on the register tells the whole story in shop units: 150.987636 rpm already bows a third of e; 241.580218 rpm nearly doubles the eccentricity; 301.975273 rpm is the wall.' },
    { kind: 'heading', text: 'The pole and the sign flip' },
    { kind: 'para', text: 'At exactly r = 1 the undamped formula runs away — but with a little drag, the picture closes beautifully and hands you a number worth memorizing. Add bearing damping ζ = 0.05 and the steady whirl becomes y = e·r²/√((1−r²)² + (2ζr)²) — seat 10.3\'s transmissibility curve with an r² on top. At r = 1: y/e = 1/(2ζ) = 10 EXACT. The true peak leans a hair to the OTHER side from seat 10.3\'s magnifier: y/e peaks at 10.012523 at r_peak = 1/√(1−2ζ²) = 1.002509 — slightly ABOVE critical, because the numerator\'s r² pushes the peak right where the magnifier\'s flat numerator pushed it left. Our 0.2-millimetre eccentric disc whirls 2 mm at the pole — a real, audible, bearing-eating thump. Now the deepest part of the story: cross the pole. At r = 2 the denominator goes NEGATIVE: y = e·4/(1−4) = −4/3·e = −0.000266667 m. The sign flip means the geometry flipped — G no longer swings outside O; it now sits BETWEEN O and S. The disc spins about its own centre of mass, and the shaft\'s bend points the OPPOSITE way. In five-year-old words: below the pole the lump leads the bow; above the pole the bow chases the lump — the rotor has climbed over its own wobble.' },
    { kind: 'callout', tone: 'theorem', title: 'The whirl law and its flip, formally and in five-year-old words', text: 'The whirl deflection of an eccentric disc on a light shaft is said to be y = e·r²/(1−r²) undamped (magnitude e·r²/|1−r²|), or e·r²/√((1−r²)²+(2ζr)²) damped; y is positive below the critical speed (G outside O, heavy side out), negative above (G between O and S), and |y| → e as r → ∞. For the register at ζ = 0.05: y/e = 10 EXACT at r = 1, peaking at 10.012523 at r = 1.002509. In five-year-old words: one curve, one pole, one flip — grow, thump, flip, settle.' },
    { kind: 'figure', caption: 'fig 10.4.3 — the three positions: below the pole G swings outside O (+e/3 at r = 0.5), at the pole the bow runs away (damped peak 10.012523 e at r = 1.002509), above it G sits between O and S (−4/3·e at r = 2).', svg: tomGF3() },
    { kind: 'para', text: 'Set the two peaks of this chapter side by side, because their OPPOSITE leans are the subtlest exam question in the book. Seat 10.3\'s magnifier peak sat at r = 0.989949 — a hair BELOW one — with value 5.025189. This seat\'s whirl peak sits at r = 1.002509 — a hair ABOVE one — with value 10.012523·e. Same damping, same denominator, opposite sides. The whole difference lives in the numerator. The magnifier\'s numerator is flat (the force F₀ does not care how fast you spin), so damping\'s drag term drags the peak leftward. The whirl\'s numerator carries r² — the unbalance force GROWS with the square of the pace — and that growth fights the drag\'s leftward pull and wins, shoving the peak rightward. Two curves, one denominator, two temperaments. And the shop translation: the mounted machine\'s worst climb happens JUST BEFORE its mount pace, while the whirling shaft\'s worst bow happens JUST AFTER its critical speed — a fact startup procedures respect: you do not slow down ON a critical speed, you sprint through and brake beyond it.' },
    { kind: 'heading', text: 'Above the critical speed: self-centering' },
    { kind: 'para', text: 'Ride the curve\'s right side, because it holds the quiet punchline. At r = 2 (603.950545 rpm): y = −4/3·e = −0.000266667 m. At r = 5 (1509.876363 rpm): y = −e·25/24 = −0.000208333 m. At r = 10: y = −100/99·e = −0.000202020 m. Watch the trend: the bow is shrinking TOWARD the eccentricity — |y| → e as r → ∞. Above the pole, the rotor spins about its own centre of mass G, and the shaft bows a calm ring of radius almost exactly e around it: the heavy side has stopped leading, the vibration source has stopped sourcing, and the disc rides on its own imperfection like a marble spinning about its own grain. This is self-centering, and it is why big turbomachines — turbines, compressors, the rotors of the power station — are DESIGNED to run supercritical. They cannot avoid their critical speeds (no stiffness budget reaches infinity), so they sprint past them at startup and live their working lives above the pole, where the rotor is calmest. The startup cost is the pole crossing itself — brisk, with drag\'s help, never idling. In five-year-old words: climb over the wobble once, quickly, and the spinning world above it is smoother than the world below.' },
    { kind: 'figure', caption: 'fig 10.4.4 — the self-centering asymptote: |y|/e falls from 1.333333 at r = 2 through 1.041667 at r = 5 to 1.010101 at r = 10, hugging the e-ring — the supercritical calm.', svg: tomGF4() },
    { kind: 'para', text: 'The two-sided life explains every rotating machine you have ever heard change character with speed. The washing machine\'s drum is deliberately SUBcritical: its spin pace stays under its critical speed because a home appliance must never cross the pole on every wash day — the thump you hear at one particular spin-up pace is the drum\'s pole being climbed, and the engineers chose stiffness to keep the working spin above the pole but reached THROUGH it on the way. The shop fan is subcritical by the 75% rule — its whole working life below 226.481454 rpm-family ceilings, boring and safe. The turbomachine is the opposite temperament: supercritical ON PURPOSE, living at r = 3, 5, 7 on the e-ring where the bow has settled to a whisper around its own centre of mass. And the laboratory shaft with its single disc is the teaching bridge — dangerous at exactly one speed, gentle everywhere else, which is why every machines lab keeps one: run it slowly, feel nothing; run it at 301.975273 rpm and hear the wall; run past and feel the calm arrive. One machine, three lives, one curve.' },
    { kind: 'heading', text: 'The Rayleigh ruler and the design laws' },
    { kind: 'para', text: 'How do you price a real shaft\'s danger line without a vibration rig? Seat 10.1\'s third engine returns, and it is the examiner\'s favourite. The disc squashes the shaft\'s stiffness the same way it squashed a spring: the static sag is δ_st = m·g/k = 6 × 9.81/6000 = 0.009810 m — under a centimetre of droop. Feed it to the Rayleigh engine: g/δ_st = 9.81/0.009810 = 1000 EXACT, and √1000 = 31.622777 rad·s⁻¹ = ω_c. The masses cancelled then; they cancel now. One ruler measurement — how far the shaft droops under the disc\'s weight — prices the critical speed. (For the connoisseur: this is the n = 1 case of Rayleigh\'s general ratio ω₁ ≈ √(g·Σwᵢyᵢ/Σwᵢyᵢ²), which prices multi-mass shafts from their static deflection curves — the same engine, more terms.) The design dials are the old family laws wearing shaft clothes: DOUBLE the shaft stiffness (a shorter or fatter shaft, k = 12000) and the danger line rises to ω_c = 44.721360 rad·s⁻¹ — ×√2, with the sag halved to 0.004905 m. DOUBLE the disc mass instead and the line falls to ω_c = 22.360680 — ÷√2. Stiffen to raise, fatten to lower; the square root rules both directions.' },
    { kind: 'para', text: 'And the design RULES that wrap the laws — the two sentences every rotating-machine engineer carries. First: keep the working speed below 0.75·ω_c. For the register shaft that is a ceiling of 0.75 × 31.622777 = 23.717082 rad·s⁻¹ = 226.481454 rpm — a 25% margin that absorbs real-world drift: discs gain deposits, bearings wear, stiffnesses soften with temperature. Below 75%, you never meet the pole in service. Second: if the duty DEMANDS supercritical running, cross the pole briskly and never idle there — the damped peak (10.012523·e for the register) is survivable for a second, not for a shift. Both rules are the same physics wearing two hats: the pole is a place to pass, not a place to live. Fans, pumps and most industrial shafts live by rule one (subcritical, stiff, boring — the good kind of boring). Turbines and high-speed spindles live by rule two. The register\'s own numbers make a tidy exam answer: safe below 226.481454 rpm, run supercritical above roughly 1.5·N_c = 452.962910 rpm, never between.' },
    { kind: 'figure', caption: 'fig 10.4.5 — the design map: the Rayleigh ruler √(g/δ_st) with the register (0.009810 m → 31.622777), the stiff variant (0.004905 m → 44.721360), the heavy variant (m doubled → 22.360680), and the 75% safe zone under 23.717082 rad·s⁻¹.', svg: tomGF5() },
    { kind: 'para', text: 'A glance down the Rayleigh road\'s wider end shows where the subject goes after this book, because the one-mass rule is the n = 1 case of a general instrument. Rayleigh\'s full ratio prices a MULTI-MASS shaft from its static deflection curve: ω₁ ≈ √(g·Σwᵢyᵢ/Σwᵢyᵢ²) — weigh each station, read its static droop, and the weighted sum lands the first critical speed without solving a single differential equation. Two discs on one shaft, three, a whole rotor line — the same ratio climbs the ladder, and each rung adds a MODE: the shaft bends in a new shape, each shape with its own danger pace, so a real turbine carries a family of critical speeds, not one. (The register\'s single disc has exactly one bend shape — the simple bow you drew — which is why its story fits one formula.) The exam uses the n = 1 case constantly, and now you own it twice: from k and m directly, or from one sag measurement when the stiffness is hidden inside real hardware. Both roads landed on √1000 = 31.622777 for the register — and both roads are the same road, photographed from two sides.' },
    { kind: 'example', title: 'The register shaft\'s whirl ledger', steps: [
      'Sol. The danger line: ω_c = √(k/m) = √(6000/6) = √1000 = 31.622777 rad·s⁻¹; N_c = 301.975273 rpm.',
      'Now, the Rayleigh check: δ_st = m·g/k = 0.009810 m, g/δ_st = 1000 EXACT, √ = 31.622777 — one sag, same answer.',
      'So, the bow ledger: r = 0.5 → +e/3 = 0.000066667 m; r = 0.8 → +1.777778e = 0.000355556 m; the pole (damped ζ = 0.05) peaks 10.012523e at r = 1.002509.',
      'Hence the flip and the calm: r = 2 → −4/3·e = −0.000266667 m; r = 5 → −25/24·e = −0.000208333 m; |y| → e — self-centered.',
      '∴ Safe band below 0.75·N_c = 226.481454 rpm; supercritical living above it with a brisk pass; the whirl is synchronous (one bow per revolution) throughout.',
    ], answer: 'ω_c = √1000 = 31.622777 rad·s⁻¹ (N_c = 301.975273 rpm) by both engines; the bow runs +e/3 → +1.777778e → 10.012523e (damped peak) → −4/3·e → −25/24·e → |y| → e; safe below 226.481454 rpm.', figures: [{ caption: 'the sign-flip proof: the denominator 1−r² turns the bow from +e/3 out at r = 0.5 to −4/3 e in at r = 2 — no new physics, one sign', svg: tomGS1() }] },
    { kind: 'figure', caption: 'fig 10.4.6 — the whirler gallery: the shop fan and lab shaft subcritical under 75%, the laundry drum thumping at its own pole on spin-up, the turbomachine living supercritical on the e-ring.', svg: tomGF6() },
    { kind: 'heading', text: 'The chapter\'s last door' },
    { kind: 'para', text: 'Look back across the four seats and notice they were one story told four ways. Seat 10.1 priced the free pace — one coordinate, three engines, ωₙ = √(k/m) = √(g/δ_st), the energy ledger closing at 1 J EXACT. Seat 10.2 grew the drag and found the three regimes — swing, glide, crawl — with c_c = 80 EXACT dividing the worlds and the decay rulers reading ζ from any dying curve. Seat 10.3 added the pusher and found the magnifier\'s hill, the corner law T = 1 EXACT at r = √2 for every ζ, and the 96.791% valley. This seat flipped the system inside out — shaft as spring, disc as mass, eccentricity as pusher — and the SAME curve came back with an r² on top: the pole at r = 1 (now called the critical speed), the flip, the self-centering calm. Five sentences, one skeleton: a system answers pushes at its own pace; drag edits the ending; rhythm near the pace multiplies the bill; pass the pace briskly; live past it calmly. That is the whole SDOF vibrations arc — and the vocabulary every later vibration chapter (mode shapes, multi-degree systems, rotordynamics) will assume you own.' },
    { kind: 'para', text: 'And the book\'s close deserves its own bow, because the vibrations arc was the door the whole Theory of Machines promised. Nine chapters ago, a four-bar chain earned its degrees of freedom. Then velocity and acceleration flowed through links; cams lifted followers on designed curves; gears split the law of gearing into teeth; trains compounded the ratios; flywheels fed the uneven crank and governors tamed the steam; the masses balanced to honest residues; the spinning rotor precessed and billed its couple. Now the shaft that carries all of it whirls — and calms itself past its own danger line. The through-line of the whole book: every machine is the same few laws wearing different clothes — constraints, ratios, pulls, rhythms — and the examiner\'s question is always "which clothes today?" Wear them well. Machine Design, the next book on the shelf, is waiting to dress the parts in materials, stress and safety factors.' },
    { kind: 'terms', items: [
      { term: 'Whirling', def: 'The synchronous bowing of a rotating shaft — the deflection y turning once per revolution with it. In five-year-old words: the bow spins with the shaft.' },
      { term: 'Critical speed', def: 'The pace ω_c = √(k/m) = √(g/δ_st) at which the whirl ledger cannot balance — 301.975273 rpm for the register. In five-year-old words: the speed where one turn matches one swing.' },
      { term: 'Eccentricity e', def: 'The gap between the disc\'s centre and its centre of mass — 0.0002 m for the register; the built-in pusher. In five-year-old words: nobody builds a perfect disc.' },
      { term: 'Whirl deflection y', def: 'The shaft\'s bow at the disc, y = e·r²/(1−r²) — from +e/3 to −4/3·e across the pole. In five-year-old words: how far the shaft bends out.' },
      { term: 'Self-centering', def: 'The supercritical behaviour |y| → e: the rotor spins about its own centre of mass and the bow calms. In five-year-old words: past the pole, the disc rides its own ring.' },
      { term: 'Synchronous (forward) whirl', def: 'The bow rotates with the shaft, once per revolution, the heavy side leading below the pole. In five-year-old words: the lump and the bow waltz together.' },
      { term: 'Rayleigh one-mass rule', def: 'Pricing ω_c from the static sag alone: ω_c = √(g/δ_st) — the n = 1 case of Rayleigh\'s ratio. In five-year-old words: one ruler measurement is the whole test.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 10.4', items: [
      { q: 'The register shaft carries its disc with a static sag of 0.009810 m. What does the Rayleigh ruler price for the critical speed?',
        options: ['√(δ_st/g) = 0.031622 rad·s⁻¹', 'g/δ_st = 1000 rad·s⁻¹ without the root', '√(g/δ_st) = 31.622777 rad·s⁻¹ = N_c/2π family', 'It cannot price it without k', '9.81 × 0.009810 rad·s⁻¹'],
        answer: 2,
        explain: 'ω_c = √(g/δ_st) = √(9.81/0.009810) = √1000 = 31.622777 rad·s⁻¹ (N_c = 301.975273 rpm). Option c carries the exact-1000 family proudly; option b forgets the root that Rayleigh\'s engine demands.' },
      { q: 'At r = 0.5, what is the whirl bow of the register disc (e = 0.0002 m), and which side leads?',
        options: ['y = −e/3 — already self-centered', 'y = +e/3 = 0.000066667 m — the heavy side out', 'y = e — the full eccentricity immediately', 'y = 0.25 e — the r² alone without the ledger', 'y = 4/3·e — the flip has happened'],
        answer: 1,
        explain: 'y = e·r²/(1−r²) = 0.0002 × 0.25/0.75 = +0.000066667 m = +e/3, positive below the pole: G swings outside O with the heavy side leading. The flip to −4/3·e waits for r = 2.' },
      { q: 'With ζ = 0.05 the whirl peak is 10.012523·e at r = 1.002509. Which side does it lean on, and why?',
        options: ['Below 1, like seat 10.3\'s magnifier, because damping always pulls peaks left', 'The peak location depends on e, not ζ', 'Exactly at 1 for every ζ', 'Above 1 — the numerator r² pushes the peak supercritical, opposite the magnifier\'s subcritical lean', 'There is no peak when damping is present'],
        answer: 3,
        explain: 'The whirl response carries r² in the numerator, so its peak lands at r_peak = 1/√(1−2ζ²) = 1.002509 — ABOVE one. Seat 10.3\'s magnifier (flat numerator) leaned low at 0.989949. Same curve, opposite lean.' },
      { q: 'What does the sign flip at r = 2 (y = −4/3·e) physically mean?',
        options: ['The shaft bends the other way from the disc\'s weight', 'The eccentricity has vanished', 'G now sits between O and S: the disc spins about its own centre of mass and the bow points in', 'The whirl has stopped being synchronous', 'The shaft has buckled'],
        answer: 2,
        explain: 'The denominator changed sign: the geometry flipped, G sits between the disc centre O and the shaft centre S, and the shaft bows TOWARD the light side. This is the start of self-centering — |y| → e as r → ∞ (0.000208333 m at r = 5, 1.041667·e).' },
      { q: 'The register shaft must run continuously in a shop. Which band does the 75% rule bless?',
        options: ['Anywhere between N_c and 1.5·N_c — the flip is harmless', 'Anywhere — the sag protects the shaft', 'Exactly at N_c = 301.975273 rpm for maximum efficiency', 'Above 10·N_c only', 'Below 0.75·N_c = 226.481454 rpm, with a brisk pass if supercritical duty ever demands more'],
        answer: 4,
        explain: 'The 75% rule: keep service below 0.75 × 301.975273 = 226.481454 rpm (a 25% margin for drift), and if the duty demands supercritical running, cross the pole briskly — the damped peak 10.012523·e is for a second, not a shift.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 10.4', sets: [
      { level: 'L1', questions: [
        { q: 'Price the register shaft\'s critical speed three ways: √(k/m), in Hz, and in rpm.',
          solution: [
            'Sol. The stiffness engine: ω_c = √(k/m) = √(6000/6) = √1000 = 31.622777 rad·s⁻¹.',
            'Now, the hertz coat: f_c = ω_c/2π = 5.032921 Hz.',
            'So, the shop coat: N_c = 5.032921 × 60 = 301.975273 rpm.',
            'Hence one number in three coats — radians, wiggles per second, turns per minute.',
            '∴ ω_c = 31.622777 rad·s⁻¹; f_c = 5.032921 Hz; N_c = 301.975273 rpm.',
          ], answer: 'ω_c = √1000 = 31.622777 rad·s⁻¹; f_c = 5.032921 Hz; N_c = 301.975273 rpm.' },
        { q: 'The disc\'s weight droops the shaft 0.009810 m. Confirm the critical speed by the sag route.',
          solution: [
            'Sol. The sag: δ_st = m·g/k = 6 × 9.81/6000 = 0.009810 m.',
            'Now, the Rayleigh engine: g/δ_st = 9.81/0.009810 = 1000 EXACT.',
            'So, the root: ω_c = √1000 = 31.622777 rad·s⁻¹ — the same landing, no stiffness constant needed.',
            'Hence a ruler and a square root price the whole shaft.',
            '∴ δ_st = 0.009810 m; ω_c = √(g/δ_st) = 31.622777 rad·s⁻¹.',
          ], answer: 'δ_st = 0.009810 m; g/δ_st = 1000 EXACT; ω_c = √1000 = 31.622777 rad·s⁻¹ — the sag route confirms the stiffness route.' },
        { q: 'State the whirl bow at half the critical speed and identify who leads.',
          solution: [
            'Sol. The ledger: y = e·r²/(1−r²) = 0.0002 × 0.25/0.75 = 0.000066667 m (= e/3).',
            'Now, the geometry: y is POSITIVE below the pole — G swings outside O.',
            'So, the heavy side leads the bow, like the lump on a flat tyre.',
            'Hence the bow grows as r² — four times the pace, sixteen times the bow (from e/3 toward the pole).',
            '∴ y = +e/3 = 0.000066667 m at r = 0.5; heavy side out.',
          ], answer: 'y = e·0.25/0.75 = +0.000066667 m (+e/3); positive below the pole — the heavy side leads.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Build the bow ledger across r = 0.5, 0.8, 2 and 5, with rpm for each.',
          solution: [
            'Sol. r = 0.5 (150.987636 rpm): y = e·0.25/0.75 = +0.000066667 m.',
            'Now, r = 0.8 (241.580218 rpm): y = e·0.64/0.36 = +0.000355556 m (+1.777778 e).',
            'So, r = 2 (603.950545 rpm): y = e·4/(1−4) = −0.000266667 m (−4/3 e) — the flip.',
            'Hence r = 5 (1509.876363 rpm): y = e·25/(1−25) = −0.000208333 m (−25/24 e) — hugging the e-ring.',
            '∴ +e/3 → +1.777778e → −4/3e → −25/24e across the pole, calm growing with speed.',
          ], answer: 'r = 0.5: +e/3 (150.987636 rpm); r = 0.8: +1.777778e (241.580218 rpm); r = 2: −4/3·e (603.950545 rpm); r = 5: −25/24·e (1509.876363 rpm).', figures: [{ caption: 'the sign-flip proof: the denominator 1−r² turns the bow out below the pole and in above it — from +e/3 at r = 0.5 to −25/24·e at r = 5', svg: tomGS1() }] },
        { q: 'Price the damped whirl peak for the register (ζ = 0.05) and compare it with the undamped pole.',
          solution: [
            'Sol. At exactly r = 1: y/e = 1/(2ζ) = 1/0.1 = 10 EXACT.',
            'Now, the true peak: r_peak = 1/√(1−2ζ²) = 1/√0.995 = 1.002509 — a hair ABOVE the pole.',
            'So, the peak value: y/e = 10.012523 — only 0.125% above the r = 1 shoulder.',
            'Hence the lean: the numerator r² pushes the whirl peak supercritical, opposite the magnifier\'s 0.989949.',
            '∴ 10 EXACT at r = 1; peak 10.012523 at r = 1.002509 (supercritical lean).',
          ], answer: 'y/e = 10 EXACT at r = 1; the true peak 10.012523 at r = 1.002509 — the r² numerator leans the whirl peak above the pole.' },
        { q: 'State the 75% safe ceiling for the register shaft in rad·s⁻¹ and rpm.',
          solution: [
            'Sol. The rule: keep service below 0.75·ω_c.',
            'Now, the ceiling: 0.75 × 31.622777 = 23.717082 rad·s⁻¹.',
            'So, in shop units: 0.75 × 301.975273 = 226.481454 rpm.',
            'Hence the 25% margin absorbs drift — deposits on the disc, bearing wear, temperature-softened stiffness.',
            '∴ Safe ceiling 23.717082 rad·s⁻¹ = 226.481454 rpm.',
          ], answer: '0.75·ω_c = 23.717082 rad·s⁻¹ = 226.481454 rpm — the blessed service band for subcritical duty.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Derive y = e·r²/(1−r²) from the pull balance, naming each step.',
          solution: [
            'Sol. The orbit: G rides at radius (y + e) about the shaft axis, so the spin demands m·ω²·(y + e) of centripetal pull.',
            'Now, the supplier: the bent shaft answers k·y — its spring pull.',
            'So, the balance: k·y = m·ω²·(y + e) → y·(k − m·ω²) = m·ω²·e.',
            'Hence divide by k and m: y·(1 − r²) = e·r² → y = e·r²/(1−r²) with r = ω/ω_c.',
            '∴ y = e·r²/(1−r²) — one line of algebra, the whole whirl curve.',
          ], answer: 'k·y = m·ω²·(y+e) rearranges to y(1−r²) = e·r², giving y = e·r²/(1−r²); the pole at r = 1 is where the balance fails.' },
        { q: 'A stiffer shaft (k = 12000 N·m⁻¹) carries the same disc. Price the new danger line and sag.',
          solution: [
            'Sol. The stiffness engine: ω_c = √(12000/6) = √2000 = 44.721360 rad·s⁻¹.',
            'Now, the sag: δ_st = 6 × 9.81/12000 = 0.004905 m; g/δ_st = 2000 EXACT.',
            'So, the family law: doubled k → ×√2 on the danger line (31.622777 × 1.414214 = 44.721360).',
            'Hence the safe ceiling rises too: 0.75 × 44.721360 = 33.541020 rad·s⁻¹ = 320.097821 rpm.',
            '∴ ω_c = 44.721360 rad·s⁻¹; δ_st = 0.004905 m; safe below 320.097821 rpm.',
          ], answer: 'ω_c = √2000 = 44.721360 rad·s⁻¹ (×√2); the sag halves to 0.004905 m; the 75% ceiling rises to 33.541020 rad·s⁻¹ = 320.097821 rpm.' },
        { q: 'The disc is replaced by one of 12 kg on the original shaft. Price the new danger line.',
          solution: [
            'Sol. The stiffness engine: ω_c = √(6000/12) = √500 = 22.360680 rad·s⁻¹.',
            'Now, the family law: doubled m sits under the root — ÷√2 (31.622777 × 0.707107 = 22.360680).',
            'So, the sag doubles: δ_st = 12 × 9.81/6000 = 0.019620 m; g/δ_st = 500 EXACT.',
            'Hence fatter heads LOWER the danger line: the same shaft fears a slower pace.',
            '∴ ω_c = 22.360680 rad·s⁻¹; δ_st = 0.019620 m; safe below 16.770510 rad·s⁻¹ = 160.213686 rpm.',
          ], answer: 'ω_c = √500 = 22.360680 rad·s⁻¹ (÷√2); the sag doubles to 0.019620 m; the safe ceiling drops to 160.213686 rpm.', figures: [{ caption: 'the Rayleigh ruler panel: the sag 0.009810 m prices 31.622777 exactly, the stiff and heavy variants move it by root two either way, the 75% ceiling sits at 226.481454 rpm', svg: tomGS2() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Show that |y| → e as r → ∞, and price the approach at r = 2, 5, 10.',
          solution: [
            'Sol. The magnitude above the pole: |y| = e·r²/(r²−1) = e·(1 + 1/(r²−1)).',
            'Now, the read: as r → ∞, 1/(r²−1) → 0, so |y| → e — the eccentricity ring.',
            'So, the approach: r = 2 → 1 + 1/3 = 1.333333 e; r = 5 → 1 + 1/24 = 1.041667 e; r = 10 → 1 + 1/99 = 1.010101 e.',
            'Hence the calm arrives quickly: by five times the danger line the bow is within 5% of its floor.',
            '∴ |y| = 1.333333e → 1.041667e → 1.010101e → e: self-centering priced.',
          ], answer: '|y| = e·r²/(r²−1) = e(1 + 1/(r²−1)) → e; the register sits at 1.333333·e, 1.041667·e and 1.010101·e at r = 2, 5, 10.' },
        { q: 'A shop fan must run at 1750 rpm. If the disc is 6 kg, what shaft stiffness keeps it below 75% of the danger line?',
          solution: [
            'Sol. The constraint: 1750 rpm ≤ 0.75·N_c → N_c ≥ 1750/0.75 = 2333.333333 rpm.',
            'Now, the pace: ω_c ≥ 2333.333333 × 2π/60 = 244.346095 rad·s⁻¹.',
            'So, the stiffness: k ≥ m·ω_c² = 6 × 59705.004 = 358230.024 N·m⁻¹ (ω_c² = 244.346095² = 59705.0).',
            'Hence a stiff, short shaft — this is why fan shafts are stocky, not slender.',
            '∴ k ≥ 358230.024 N·m⁻¹ (sag ≤ 6 × 9.81/358230 = 0.000164 m) keeps 1750 rpm subcritical with margin.',
          ], answer: 'N_c ≥ 2333.333333 rpm → ω_c ≥ 244.346095 rad·s⁻¹ → k ≥ m·ω_c² = 358230.024 N·m⁻¹ (sag ≤ 0.000164 m).' },
        { q: 'Explain why turbomachines are DESIGNED supercritical, with the register\'s numbers as the witness.',
          solution: [
            'Sol. No stiffness budget reaches infinity: a real turbine shaft has a finite N_c (here 301.975273 rpm) and duty demands far more.',
            'Now, the alternative — running subcritical below 75% — would cap the speed at 226.481454 rpm: useless for a turbine.',
            'So, the design crosses the pole ONCE at startup, briskly (the damped peak 10.012523·e for a second), and lives above it.',
            'Hence the working life rides the calm: at r = 5 the bow is 1.041667·e — 0.000208333 m, self-centered on the e-ring.',
            '∴ Supercritical by design: pay the pole once, live in the calm — the flip and the asymptote are the design\'s foundation.',
          ], answer: 'Duty speeds exceed any affordable subcritical ceiling, so turbomachines cross the damped pole briskly at startup and live above it where |y| → e (1.041667·e at r = 5): the self-centering calm is the design\'s foundation.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Build the register\'s complete speed map — safe, pole, super-calm — in rpm, with the bow at each station.',
          solution: [
            'Sol. The safe band: below 0.75·N_c = 226.481454 rpm — bows +e/3 at 150.987636 rpm, +1.777778e at 241.580218 rpm (already past the ceiling: the margin is the point).',
            'Now, the pole: N_c = 301.975273 rpm — the damped peak 10.012523·e = 0.002002505 m at r = 1.002509 (302.730769 rpm).',
            'So, the calm: r = 2 → 603.950545 rpm, −4/3·e; r = 5 → 1509.876363 rpm, −25/24·e; |y| → e.',
            'Hence the map: creep below 226.481454, sprint through 301.975273, live above ~452.962910 (1.5·N_c) on the e-ring.',
            '∴ Safe / pole / calm = 226.481454 / 301.975273 / 452.962910+ rpm — one shaft, three lives.',
          ], answer: 'Safe below 226.481454 rpm; the pole at 301.975273 rpm (damped bow 0.002002505 m); the calm above ~452.962910 rpm with bows −4/3·e → −25/24·e → e.' },
        { q: 'Essay: the fan that thumped at one speed and quieted past it — tell the whole story with the register, and close the book\'s vibrations arc.',
          solution: [
            'Sol. The fan\'s shaft and disc own a pace: ω_c = √(k/m) = √(g/δ_st) — priced by one sag.',
            'Now, its eccentricity pushes once per turn; below the pole the heavy side leads and the bow grows as r² (e/3 → 1.777778e).',
            'So, at the pole the push lands in step with the swing — the thump (damped, 10.012523·e at ζ = 0.05).',
            'Hence past it, the sign flips and the rotor self-centers: the thump dies not because the force left but because the geometry stopped answering it.',
            '∴ The whole arc: a pace (10.1), an ending (10.2), a corner (10.3), a flip (10.4) — one coordinate, pushed and answered; Machine Design takes the parts from here.',
          ], answer: 'The fan thumps at its critical speed (the pole where push meets swing in step) and quiets past it (the flip, self-centering, |y| → e). The vibrations arc closes: pace, regime, corner, flip — one SDOF skeleton wearing four seats of clothes.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the seat and the book as an examiner: state the shaft pins, the three lives of the speed map, and hand the reader to Machine Design.',
          solution: [
            'Sol. The pins: k = 6000 N·m⁻¹, m = 6 kg, e = 0.0002 m; ω_c = √1000 = 31.622777 rad·s⁻¹ (N_c = 301.975273 rpm); δ_st = 0.009810 m, g/δ_st = 1000 EXACT.',
            'Now, the ledger: +e/3 at r = 0.5 → +1.777778e at 0.8 → 10.012523e damped peak at 1.002509 → −4/3e at 2 → −25/24e at 5 → |y| → e.',
            'So, the three lives: safe below 226.481454 rpm, the pole at 301.975273, the calm above ~452.962910 — pass briskly, live supercritical.',
            'Hence the book\'s arc closes: constraints, ratios, pulls, rhythms — one skeleton in ten chapters of clothes.',
            '∴ On to Machine Design: the parts now meet materials, stress and safety factors — the same machines, dressed for the load.',
          ], answer: 'Pins: √1000 = 31.622777 rad·s⁻¹ = 301.975273 rpm; bow +e/3 → 10.012523e (damped pole) → −4/3·e → e; three lives at 226.481454 / 301.975273 / 452.962910+ rpm. The Theory of Machines closes complete — Machine Design dresses the parts for load.' },
      ] },
    ] },
  ],
}



export const chapter10: Chapter = {
  number: 10,
  slug: 'vibrations',
  title: 'Vibrations',
  summary:
    'Free vibration of the single-degree-of-freedom system (natural frequency by three engines: stiffness, energy, Rayleigh); damped free vibration with the damping factor and the three regimes; forced vibration under harmonic excitation with the dynamic magnifier; resonance and transmissibility — vibration isolation as the honest engineering answer; whirling and critical speed of shafts; and the multi-degree glimpse named for later books.',
  status: 'complete',
  lessons: [lessonTom1001, lessonTom1002, lessonTom1003, lessonTom1004],
  plannedLessons: [],
}
