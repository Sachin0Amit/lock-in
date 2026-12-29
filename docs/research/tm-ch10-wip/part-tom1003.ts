import type { Block, Lesson } from '../../../types'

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

export default lessonTom1003
