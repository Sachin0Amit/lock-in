import type { Block, Lesson } from '../../../src/data/library/types'

// seat 4.1 (tom401), ENG RUN 44 — theory-of-machines ch.4 'Cams and
// Followers', the whole-chapter open. Orchestrator direct-write on the
// banked spec (spec-tom401.md) after the wave died empty (3 launches —
// the RUN 41/42/43 degraded-gateway law held a fourth cycle). Every
// number rides scripts/pin_check_tm4.py 113/113 ALL GREEN at engine
// truth exactly (the C1 price ledger + the C2a program radii),
// SOURCE_LOG key eng-tm-ch04-ground. Helper family tomL (c401, f401).
// STUDY-NEVER-REPRODUCE absolute: the VALVE-CAM register is OURS, the
// exposition and every drawing are ours.

// ------------------------------------------------------------------
// helper family tomL — palette c401, font f401 (seat 4.1 only)
// ------------------------------------------------------------------
const c401 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f401 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomLSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomLTxt = (x: number, y: number, s: string, size = 13, color = c401.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f401}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomLLine = (x1: number, y1: number, x2: number, y2: number, color = c401.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomLRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomLCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomLDot = (x: number, y: number, color = c401.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomLPoly = (pts: [number, number][], color = c401.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomLArrow = (x1: number, y1: number, x2: number, y2: number, color = c401.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomLLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomLBadge = (cx: number, cy: number, label: string): string =>
  tomLCirc(cx, cy, 11, c401.panel, c401.ink, 1.5) + tomLTxt(cx, cy + 3.5, label, 10.5, c401.ink, 'middle', '700')
const tomLPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c401.panel}" stroke="${c401.ink}" stroke-width="1.5"/>` + tomLTxt(cx, y + size + 4, s, size, c401.ink, 'middle', '700')
}
const tomLHalo = (x: number, y: number, s: string, size = 13, color = c401.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f401}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// the VALVE-CAM register (ours): omega = 20 rad s^-1, roller 15 mm,
// base circle 40 mm, prime circle 55 mm, stroke S = 30 mm; the rise-leg
// register: S = 30 over beta = 120 deg. All numbers pin_check_tm4 truth.
const OM401 = 20.0
const S401 = 30.0
const BETA401 = (2 * Math.PI) / 3.0

const sShm = (phiDeg: number): number => (S401 / 2) * (1 - Math.cos((Math.PI * phiDeg) / 120))
const sUarm = (phiDeg: number): number => { const x = phiDeg / 120; return x <= 0.5 ? 2 * S401 * x * x : S401 - 2 * S401 * (1 - x) ** 2 }
const sCyc = (phiDeg: number): number => { const x = phiDeg / 120; return S401 * (x - Math.sin(2 * Math.PI * x) / (2 * Math.PI)) }
const sUni = (phiDeg: number): number => S401 * (phiDeg / 120)
const progS = (deg: number): number => (deg <= 120 ? sShm(deg) : deg <= 150 ? S401 : deg <= 270 ? S401 - sUarm(deg - 150) : 0)

// ------------------------------------------------------------------
// body figure 1 — the cam-follower anatomy + the contact families
// ------------------------------------------------------------------
const tomLF1 = (): string => {
  const g: string[] = []
  g.push(tomLTxt(400, 22, 'THE RADIAL PLATE CAM AND ITS ROLLER FOLLOWER', 11.5, c401.ink))
  // the cam disc (base circle + a schematic nose bump drawn from the program)
  const cx = 210, cy = 190, sc = 1.9
  g.push(tomLCirc(cx, cy, 40 * sc, c401.panel, c401.ink, 2.2))
  const pts: [number, number][] = []
  for (let d = 0; d <= 360; d += 6) {
    const r = (55 + progS(d) - 15) * sc
    const a = (Math.PI / 180) * d
    pts.push([cx + r * Math.cos(a), cy - r * Math.sin(a)])
  }
  g.push(tomLPoly(pts, c401.teal, 2.6))
  g.push(tomLDot(cx, cy, c401.ink, 4))
  g.push(tomLTxt(cx - 30, cy + 16, 'O', 11.5, c401.ink))
  // the vertical follower guide + roller at the max-radius pose (60 deg)
  const rr = 15 * sc
  const a60 = (Math.PI / 180) * 60
  const ryx = cx + (55 + progS(60)) * sc * Math.cos(a60)
  const ryy = cy - (55 + progS(60)) * sc * Math.sin(a60)
  g.push(tomLLine(ryx, ryy - 4, ryx, 62, c401.mid, 2))
  g.push(tomLRect(ryx - 12, 48, 24, 12, c401.white, c401.mid, 1.6))
  g.push(tomLTxt(ryx + 16, 58, 'guide', 10, c401.mid, 'start'))
  g.push(tomLCirc(ryx, ryy, rr, c401.white, c401.amber, 2.4))
  g.push(tomLDot(ryx, ryy, c401.amber, 3))
  g.push(tomLHalo(ryx + 26, ryy - 6, 'roller centre = trace point', 10, c401.amber, 'start'))
  // the lift arrow along the axis
  g.push(tomLArrow(ryx, ryy + rr + 6, ryx, ryy - 34, c401.red, 2.6))
  g.push(tomLHalo(ryx + 12, ryy - 14, 'lift S = 30 mm', 10.5, c401.red, 'start'))
  g.push(tomLTxt(cx, 330, 'base circle 40 mm — the smallest circle to the working profile', 10.5, c401.teal))
  g.push(tomLTxt(cx, 348, 'prime circle 55 mm — the smallest circle to the PITCH curve', 10.5, c401.orange))
  // the four contact families legend
  const fam: [string, string][] = [['knife-edge', 'cheapest, wears fastest'], ['roller', 'the standard — rolling contact'], ['flat-faced', 'the valve standard, side thrust low'], ['spherical', 'the flat-face compromise']]
  fam.forEach((fam1, i) => {
    const fx = 470 + (i % 2) * 160
    const fy = 84 + Math.floor(i / 2) * 66
    g.push(tomLRect(fx - 68, fy - 22, 150, 54, c401.white, c401.sep, 1.4, 6))
    g.push(tomLBadge(fx - 50, fy - 4, String(i + 1)))
    g.push(tomLTxt(fx + 6, fy - 2, fam1[0], 11, c401.tealInk, 'middle', '700'))
    g.push(tomLTxt(fx + 6, fy + 16, fam1[1], 8.8, c401.mid))
  })
  g.push(tomLPill(400, 398, 'the cam PROGRAMS motion: the shape of the wheel is the displacement diagram made solid', 11.5))
  return tomLSvg(800, 424, 'The radial plate cam anatomy: a base circle of 40 millimetres carrying a schematic working profile, the vertical roller follower with a roller radius of 15 millimetres whose centre is the trace point, the lift arrow of 30 millimetres, and a legend naming the four follower contact families: knife edge, roller, flat faced and spherical.', g)
}

// ------------------------------------------------------------------
// body figure 2 — the four-law displacement comparison on ONE leg
// ------------------------------------------------------------------
const tomLF2 = (): string => {
  const g: string[] = []
  g.push(tomLTxt(400, 22, 'ONE LEG, FOUR LAWS — THE DISPLACEMENT COMPARISON', 11.5, c401.ink))
  const x0 = 96, x1 = 712, y0 = 268, hgt = 190
  const px = (deg: number): number => x0 + ((x1 - x0) * deg) / 120
  const py = (s: number): number => y0 - (hgt * s) / 30
  // axes
  g.push(tomLArrow(x0 - 14, y0 + 4, x0 - 14, y0 - hgt - 14, c401.mid, 1.8))
  g.push(tomLArrow(x0 - 4, y0, x1 + 22, y0, c401.mid, 1.8))
  g.push(tomLTxt(x0 - 24, y0 - hgt - 4, 's mm', 10.5, c401.mid, 'end'))
  g.push(tomLTxt(x1 + 22, y0 + 16, 'cam angle, deg', 10.5, c401.mid, 'end'))
  for (let d = 15; d <= 120; d += 15) {
    g.push(tomLLine(px(d), y0, px(d), y0 + 4, c401.sep, 1.4))
    g.push(tomLTxt(px(d), y0 + 16, String(d), 9.5, c401.mid))
  }
  g.push(tomLLine(px(60), y0, px(60), py(30), c401.sep, 1.2, '4 4'))
  g.push(tomLHalo(px(60) + 6, py(30) - 6, 'mid-leg: all four seat s = 15', 9.5, c401.mid, 'start'))
  // the four curves sampled from the REAL law formulas
  const curve = (fn: (d: number) => number, color: string, dash = ''): string[] => {
    const out: string[] = []
    const pts: [number, number][] = []
    for (let d = 0; d <= 120; d += 3) pts.push([px(d), py(fn(d))])
    out.push(tomLPoly(pts, color, 2.6, 'none', dash))
    for (let d = 15; d <= 120; d += 15) out.push(tomLDot(px(d), py(fn(d)), color, 2.8))
    return out
  }
  g.push(...curve(sUni, c401.sep, '6 4'))
  g.push(...curve(sShm, c401.teal))
  g.push(...curve(sUarm, c401.amber))
  g.push(...curve(sCyc, c401.orange, '4 3'))
  // legend
  const leg: [string, string, string][] = [['uniform velocity', c401.sep, 'the straight chord'], ['SHM', c401.teal, 'the cosine rise'], ['uarm', c401.amber, 'the parabolic pair'], ['cycloidal', c401.orange, 'the smoothest run']]
  leg.forEach((L, i) => {
    const lx = 150 + i * 148
    g.push(tomLLine(lx - 34, 316, lx - 6, 316, L[1], 3))
    g.push(tomLTxt(lx + 62, 320, L[0], 10.5, c401.ink, 'middle', '700'))
    g.push(tomLTxt(lx + 62, 336, L[2], 8.8, c401.mid))
  })
  g.push(tomLTxt(400, 366, 'every curve starts at s = 0 and lands at s = 30 — the laws differ in HOW, and the price ledger names what each HOW costs', 10, c401.mid))
  g.push(tomLPill(400, 396, 'same leg, same endpoints — the displacement diagram is the contract; the law is the price', 11.5))
  return tomLSvg(800, 418, 'The four motion laws compared on one identical 120 degree rise leg of 30 millimetres: uniform velocity as a straight chord, simple harmonic motion as a cosine curve, uniform acceleration and retardation as a parabolic pair, and cycloidal motion as the smoothest run; all four pass through s equals 15 at the mid-leg station of 60 degrees.', g)
}

// ------------------------------------------------------------------
// body figure 3 — the SHM construction circle
// ------------------------------------------------------------------
const tomLF3 = (): string => {
  const g: string[] = []
  g.push(tomLTxt(400, 22, 'WHERE THE COSINE COMES FROM — THE SHM CONSTRUCTION CIRCLE', 11.5, c401.ink))
  const cx = 170, cy = 170, R = 92
  g.push(tomLCirc(cx, cy, R, 'none', c401.teal, 2.4))
  g.push(tomLLine(cx - R - 18, cy, cx + R + 30, cy, c401.sep, 1.4, '5 4'))
  g.push(tomLLine(cx, cy + R + 20, cx, cy - R - 24, c401.sep, 1.4, '5 4'))
  g.push(tomLDot(cx, cy, c401.ink, 3.5))
  g.push(tomLTxt(cx - 14, cy + 4, 'C', 11, c401.ink, 'end'))
  // the projecting point at 60 deg around the circle
  const a = (Math.PI / 180) * 60
  const pxx = cx + R * Math.cos(a)
  const pyy = cy - R * Math.sin(a)
  g.push(tomLLine(cx, cy, pxx, pyy, c401.amber, 2.4))
  g.push(tomLDot(pxx, pyy, c401.amber, 5))
  g.push(tomLHalo(pxx + 14, pyy - 8, 'P', 11, c401.amber, 'start'))
  g.push(tomLTxt(cx + 34, cy + 16, 'R = S/2 = 15', 10, c401.teal))
  // the projection to the s-axis (the follower read)
  g.push(tomLArrow(pxx + 8, pyy, 392, pyy, c401.orange, 2.2, ))
  g.push(tomLDot(392, pyy, c401.orange, 4))
  g.push(tomLHalo(396, pyy + 4, 'the projection IS s(phi)', 10, c401.orange, 'start'))
  // the projection equals (S/2)(1 - cos(pi*phi/beta)) note
  g.push(tomLRect(430, 66, 330, 176, c401.white, c401.sep, 1.4, 8))
  g.push(tomLTxt(595, 92, 'THE ONE-LINE DERIVATION', 10.5, c401.tealInk, 'middle', '700'))
  const lines: string[] = [
    'the point P runs the circle once while',
    'the leg runs beta of cam angle, so P',
    'sweeps 180 deg of projection as the',
    'follower climbs the full stroke S;',
    'the projection height is (S/2)(1 - cos),',
    'zero at the start, S at the end, and',
    'the velocity fades to zero at BOTH ends.',
  ]
  lines.forEach((L, i) => g.push(tomLTxt(446, 116 + i * 18, L, 10.5, c401.ink, 'start')))
  // the leg under the circle showing s at the station
  const x0 = 60, x1 = 330, y0 = 312
  g.push(tomLArrow(x0 - 6, y0, x1 + 10, y0, c401.mid, 1.6))
  g.push(tomLTxt(x1 + 12, y0 + 4, 'phi', 10, c401.mid, 'start'))
  const pts: [number, number][] = []
  for (let d = 0; d <= 120; d += 3) pts.push([x0 + (270 * d) / 120, y0 - (70 * sShm(d)) / 30])
  g.push(tomLPoly(pts, c401.teal, 2.4))
  const sd = 60
  g.push(tomLDot(x0 + (270 * sd) / 120, y0 - (70 * sShm(sd)) / 30, c401.orange, 3.5))
  g.push(tomLHalo(x0 + (270 * sd) / 120, y0 - (70 * sShm(sd)) / 30 - 8, 's(60) = 15', 9.5, c401.orange))
  g.push(tomLTxt(195, 338, 'the same cosine, unrolled against cam angle', 10, c401.mid))
  g.push(tomLPill(400, 374, 'SHM = a point on a circle of radius S/2 projected on the stroke line', 11.5))
  return tomLSvg(800, 398, 'The simple harmonic motion construction: a circle of radius 15 millimetres, half the 30 millimetre stroke, with the projecting point P sweeping 180 degrees of projection while the rise leg sweeps 120 degrees of cam angle; the projection unrolled against cam angle reproduces the cosine displacement curve with s of 15 millimetres at the 60 degree station.', g)
}

// ------------------------------------------------------------------
// body figure 4 — the velocity-price bars
// ------------------------------------------------------------------
const tomLF4 = (): string => {
  const g: string[] = []
  g.push(tomLTxt(400, 22, 'THE VELOCITY PRICE LEDGER — PEAK FOLLOWER SPEED PER LAW', 11.5, c401.ink))
  const bars: [string, number, string][] = [['uniform', 286.4788976, c401.sep], ['SHM', 450, c401.teal], ['uarm', 572.9577951, c401.amber], ['cycloidal', 572.9577951, c401.orange]]
  const bx = 120, bw = 110, gap = 42, y0 = 296, scale = 0.42
  g.push(tomLArrow(bx - 26, y0 + 2, bx - 26, 66, c401.mid, 1.8))
  g.push(tomLTxt(bx - 34, 76, 'mm s\u207B\u00B9', 10, c401.mid, 'end'))
  bars.forEach((B, i) => {
    const x = bx + i * (bw + gap)
    const bh = B[1] * scale
    g.push(tomLRect(x, y0 - bh, bw, bh, B[2], '', 0, 4))
    g.push(tomLTxt(x + bw / 2, y0 - bh - 8, B[1] === 572.9577951 ? '572.9578' : B[1].toFixed(4).replace(/0+$/, '').replace(/\.$/, ''), 11, c401.ink, 'middle', '700'))
    g.push(tomLTxt(x + bw / 2, y0 + 18, B[0], 11, c401.tealInk, 'middle', '700'))
  })
  g.push(tomLLine(bx - 10, y0, bx + 4 * (bw + gap) - gap + 16, y0, c401.mid, 1.8))
  // the shared-slope note
  g.push(tomLLine(bx + 2 * (bw + gap) + bw / 2, y0 - 572.9577951 * scale - 12, bx + 3 * (bw + gap) + bw / 2, y0 - 572.9577951 * scale - 12, c401.mid, 1.2, '3 3'))
  g.push(tomLHalo(bx + 3 * (bw + gap) + 6, y0 - 572.9577951 * scale - 16, 'same peak slope: both laws price 2\u03C9S/\u03B2', 9.5, c401.mid, 'start'))
  g.push(tomLTxt(400, 348, 'uniform velocity runs the slowest peak — and is still the only law never used raw', 10, c401.mid))
  g.push(tomLPill(400, 378, 'v_max: uniform 286.4789 | SHM 450 EXACT | uarm = cycloidal 572.9578 mm s\u207B\u00B9', 11.5))
  return tomLSvg(800, 402, 'The velocity price ledger as four bars on the same 120 degree rise register: uniform velocity 286.4789, simple harmonic motion 450 exactly, uniform acceleration retardation and cycloidal both 572.9578 millimetres per second, the last two sharing the same peak slope of 2 omega S over beta.', g)
}

// ------------------------------------------------------------------
// body figure 5 — the acceleration-price bars
// ------------------------------------------------------------------
const tomLF5 = (): string => {
  const g: string[] = []
  g.push(tomLTxt(400, 22, 'THE ACCELERATION PRICE LEDGER — PEAK FOLLOWER ACCELERATION PER LAW', 11.5, c401.ink))
  const bars: [string, number, string, string][] = [['uniform', 0, c401.sep, 'INFINITE jumps'], ['SHM', 13500, c401.teal, '13500 EXACT'], ['uarm', 10942.6878334, c401.amber, '10942.6878'], ['cycloidal', 17188.7338539, c401.orange, '17188.7339']]
  const bx = 120, bw = 110, gap = 42, y0 = 296, scale = 0.0148
  g.push(tomLArrow(bx - 26, y0 + 2, bx - 26, 66, c401.mid, 1.8))
  g.push(tomLTxt(bx - 34, 76, 'mm s\u207B\u00B2', 10, c401.mid, 'end'))
  bars.forEach((B, i) => {
    const x = bx + i * (bw + gap)
    if (B[1] === 0) {
      // the infinite jump drawn as a broken bar
      g.push(tomLRect(x + 18, y0 - 176, bw - 36, 20, c401.white, c401.red, 1.8, 3))
      g.push(tomLLine(x + 18, y0 - 166, x + bw - 18, y0 - 166, c401.red, 2.2, '5 4'))
      g.push(tomLTxt(x + bw / 2, y0 - 180, 'a \u2192 \u221E', 11, c401.red, 'middle', '700'))
      g.push(tomLTxt(x + bw / 2, y0 - 198, 'at BOTH leg ends', 9, c401.red))
    } else {
      const bh = B[1] * scale
      g.push(tomLRect(x, y0 - bh, bw, bh, B[2], '', 0, 4))
      g.push(tomLTxt(x + bw / 2, y0 - bh - 8, B[3], 11, c401.ink, 'middle', '700'))
    }
    g.push(tomLTxt(x + bw / 2, y0 + 18, B[0], 11, c401.tealInk, 'middle', '700'))
  })
  g.push(tomLLine(bx - 10, y0, bx + 4 * (bw + gap) - gap + 16, y0, c401.mid, 1.8))
  g.push(tomLHalo(bx + 3 * (bw + gap) + 4, y0 - 17188.7338539 * scale + 22, 'the highest bar buys the zero-jerk seating', 9.5, c401.orange, 'start'))
  g.push(tomLTxt(400, 348, 'the honest upset: uarm\u2019s peak acceleration sits BELOW SHM\u2019s on this register', 10, c401.mid))
  g.push(tomLPill(400, 378, 'a_max: uniform \u221E | SHM 13500 | uarm 10942.6878 | cycloidal 17188.7339 mm s\u207B\u00B2', 11.5))
  return tomLSvg(800, 402, 'The acceleration price ledger: uniform velocity carries infinite acceleration jumps at both leg ends, simple harmonic motion 13500 exactly, uniform acceleration and retardation 10942.6878, and cycloidal 17188.7339 millimetres per second squared, the highest bar buying the zero jerk seating.', g)
}

// ------------------------------------------------------------------
// body figure 6 — the full-program displacement diagram
// ------------------------------------------------------------------
const tomLF6 = (): string => {
  const g: string[] = []
  g.push(tomLTxt(400, 22, 'THE VALVE-CAM PROGRAM — RISE SHM, DWELL, RETURN UARM, DWELL', 11.5, c401.ink))
  const x0 = 96, x1 = 712, y0 = 268, hgt = 180
  const px = (deg: number): number => x0 + ((x1 - x0) * deg) / 360
  const py = (s: number): number => y0 - (hgt * s) / 30
  g.push(tomLArrow(x0 - 14, y0 + 4, x0 - 14, y0 - hgt - 14, c401.mid, 1.8))
  g.push(tomLArrow(x0 - 4, y0, x1 + 22, y0, c401.mid, 1.8))
  g.push(tomLTxt(x0 - 24, y0 - hgt - 4, 's mm', 10.5, c401.mid, 'end'))
  for (let d = 0; d <= 360; d += 30) {
    g.push(tomLLine(px(d), y0, px(d), y0 + 4, c401.sep, 1.4))
    g.push(tomLTxt(px(d), y0 + 16, String(d), 9.5, c401.mid))
  }
  // the program curve from the REAL piecewise law
  const pts: [number, number][] = []
  for (let d = 0; d <= 360; d += 3) pts.push([px(d), py(progS(d))])
  g.push(tomLPoly(pts, c401.teal, 2.8))
  // the dwell shelves named
  g.push(tomLLine(px(120), py(30), px(150), py(30), c401.amber, 3))
  g.push(tomLLine(px(270), py(0), px(360), py(0), c401.amber, 3))
  g.push(tomLHalo((px(120) + px(150)) / 2, py(30) - 8, 'dwell 30\u00B0', 10, c401.amber))
  g.push(tomLHalo((px(270) + px(360)) / 2, py(0) - 8, 'dwell 90\u00B0', 10, c401.amber))
  g.push(tomLHalo(px(60), py(15) - 10, 'rise: SHM 120\u00B0', 10.5, c401.teal))
  g.push(tomLHalo(px(210), py(15) + 16, 'return: uarm 120\u00B0', 10.5, c401.amber))
  // station dots
  for (let d = 15; d <= 345; d += 15) g.push(tomLDot(px(d), py(progS(d)), c401.ink, 2.6))
  g.push(tomLTxt(400, 346, 'one revolution at N = 190.9859317 rpm (omega = 20 rad s\u207B\u00B9) programs the whole duty cycle', 10, c401.mid))
  g.push(tomLPill(400, 376, 'rise 0\u2013120\u00B0 SHM | dwell 30\u00B0 | return 120\u00B0 uarm | dwell 90\u00B0 \u2014 the register ch.4 carries', 11.5))
  return tomLSvg(800, 400, 'The full valve-cam program over one revolution: a 120 degree simple-harmonic rise to 30 millimetres, a 30 degree dwell at the top shelf, a 120 degree uniform acceleration-retardation return to zero, and a 90 degree dwell at the bottom shelf, with the 15 degree stations dotted on the curve.', g)
}

// ------------------------------------------------------------------
// solution figure (a) — the law-choice recipe strip
// ------------------------------------------------------------------
const tomLS1 = (): string => {
  const g: string[] = []
  g.push(tomLTxt(400, 22, 'WHICH LAW SERVES WHICH DUTY? — THE CHOICE RECIPE', 11.5, c401.ink))
  const cell = (x: number, n: string, title: string, duty: string, price: string, col: string): void => {
    g.push(tomLRect(x, 40, 244, 190, c401.white, c401.sep, 1.5, 8))
    g.push(tomLBadge(x + 24, 66, n))
    g.push(tomLTxt(x + 128, 70, title, 10.5, col, 'middle', '700'))
    const dlines = duty.split('|')
    dlines.forEach((L, i) => g.push(tomLTxt(x + 20, 104 + i * 17, L.trim(), 9.6, c401.ink, 'start')))
    g.push(tomLTxt(x + 122, 186, price, 9.6, col, 'middle', '700'))
  }
  cell(14, '1', 'UNIFORM VELOCITY', 'constant sweep needs, | cheap in velocity, | never used raw.', 'a \u2192 \u221E at the ends', c401.sep)
  cell(277, '2', 'SHM', 'smooth seating against | a dwell; zero end | velocity.', '450 | a 13500 EXACT', c401.teal)
  cell(540, '3', 'UARM', 'the fastest safe reset; | constant |a| halves.', 'v 572.9578 | a 10942.6878', c401.amber)
  // the cycloidal card below
  g.push(tomLRect(14, 244, 500, 84, c401.white, c401.sep, 1.5, 8))
  g.push(tomLBadge(38, 268, '4'))
  g.push(tomLTxt(300, 272, 'CYCLOIDAL \u2014 the high-speed pick', 10.5, c401.orange, 'middle', '700'))
  g.push(tomLTxt(60, 294, 'zero acceleration at BOTH ends (zero jerk at the seating) \u2014 the smoothest', 9.8, c401.ink, 'start'))
  g.push(tomLTxt(60, 312, 'ride at the highest a_max 17188.7339; chosen where the follower mass is light', 9.8, c401.ink, 'start'))
  g.push(tomLRect(532, 244, 252, 84, c401.panel, c401.ink, 1.6, 8))
  g.push(tomLTxt(658, 272, 'THE REGISTER\u2019S PICK', 10.5, c401.tealInk, 'middle', '700'))
  g.push(tomLTxt(658, 292, 'rise = SHM (smooth start),', 9.8, c401.ink))
  g.push(tomLTxt(658, 310, 'return = uarm (fast, cheap |a|)', 9.8, c401.ink))
  g.push(tomLPill(400, 366, 'the law is a duty-matched bargain \u2014 never a ranked list', 11.5))
  return tomLSvg(800, 392, 'The law-choice recipe in four cards: uniform velocity is cheap in velocity but carries infinite acceleration jumps and is never used raw; SHM buys smooth seating with zero end velocity at 13500; uarm is the fastest safe reset at 10942.6878; cycloidal buys zero jerk at 17188.7339. The register picks SHM rise and uarm return.', g)
}

// ------------------------------------------------------------------
// solution figure (b) — the station-table deck
// ------------------------------------------------------------------
const tomLS2 = (): string => {
  const g: string[] = []
  g.push(tomLTxt(400, 22, 'THE 15-DEGREE STATION CENSUS — READABLE AT A GLANCE', 11.5, c401.ink))
  const head = ['deg', 'SHM s', 'uarm s', 'cyc s']
  const rows: string[][] = []
  for (let i = 1; i <= 8; i++) {
    const d = i * 15
    const shm = sShm(d).toFixed(7)
    const uarm = sUarm(d).toFixed(4)
    const cyc = sCyc(d).toFixed(7)
    rows.push([String(d), shm, uarm, cyc])
  }
  // draw as a grid (SVG table)
  const tx = 130, ty = 46, cw = 128, rh = 25
  head.forEach((H, i) => {
    g.push(tomLRect(tx + i * cw, ty, cw, rh, c401.panel, c401.ink, 1.4))
    g.push(tomLTxt(tx + i * cw + cw / 2, ty + 17, H, 10.5, c401.ink, 'middle', '700'))
  })
  rows.forEach((R, ri) => {
    R.forEach((C, ci) => {
      g.push(tomLRect(tx + ci * cw, ty + (ri + 1) * rh, cw, rh, ci === 0 ? c401.white : ri % 2 ? c401.white : '#f8fafc', c401.sep, 1.1))
      g.push(tomLTxt(tx + ci * cw + cw / 2, ty + (ri + 1) * rh + 17, C, 9.8, ci === 0 ? c401.tealInk : c401.ink, 'middle', ci === 0 ? '700' : '400'))
    })
  })
  g.push(tomLTxt(400, 292, 'the census the whole chapter quotes \u2014 every entry engine-pinned at double precision', 10, c401.mid))
  g.push(tomLTxt(400, 312, 'the mid-leg column (60\u00B0) is the fingerprint: all three laws seat s = 15 exactly', 10, c401.mid))
  g.push(tomLPill(400, 344, 'stations: SHM cosine, uarm parabola, cycloidal rolling-circle \u2014 one table, three shapes', 11.5))
  return tomLSvg(800, 372, 'The 15 degree station census table with columns for the SHM, uarm and cycloidal displacements at 15 through 120 degrees, every entry engine-pinned; the mid-leg 60 degree column reads 15.0 for all three laws.', g)
}

export const lessonTom401: Lesson = {
  id: 'tom-cam-displacement-diagrams',
  number: '4.1',
  title: 'Displacement Diagrams and Their Prices',
  concepts: [
    'displacement diagram',
    'motion laws',
    'simple harmonic motion',
    'uniform acceleration-retardation',
    'cycloidal motion',
    'uniform velocity',
    'follower program',
    'jerk at the leg ends',
  ],
  objectives: [
    'Read a cam as a machine that PROGRAMS motion, and state what the displacement diagram — follower displacement s against cam angle \u03C6 — contracts the profile to honour.',
    'Name the four follower contact families and the cam nomenclature (base circle, trace point, pitch curve, prime circle, stroke) and say why the roller centre is the trace point.',
    'Price the same 120-degree rise leg under all four standard motion laws — uniform velocity, SHM, uniform acceleration-retardation and cycloidal — and quote each law\u2019s peak velocity and peak acceleration from the register.',
    'Explain the honest comparison verdict: uarm\u2019s peak acceleration sits below SHM\u2019s on this register while its peak velocity sits above, so the law choice is a duty-matched bargain rather than a ranked list.',
    'Assemble a full follower program — SHM rise, dwell, uarm return, dwell — from the priced laws and read its 15-degree station census.',
    'Convert the angular-domain prices into time-domain speeds through \u03C9, and state which law is never used raw and why.',
  ],
  prerequisites: ['tom-inertia-forces-dalembert'],
  sources: ['khurmi-gupta-theory-of-machines-ch20-cams', 'metu-ocw-me301-cam-size'],
  blocks: [
    { kind: 'heading', text: 'The Machine That Programs Motion' },
    { kind: 'para', text: 'Chapter 3 taught this book to measure the acceleration field of mechanisms — polygons, Coriolis bookkeeping, Klein\u2019s folded construction, D\u2019Alembert\u2019s ledger. This chapter changes the machine. A cam is a shaped wheel that PROGRAMS motion: rotate it uniformly and its edge, pushing a follower through a guide, delivers whatever displacement history the shape encodes. The crank-slider made one sinusoid and let geometry price it; the cam makes ANY history and charges the designer for the privilege. The charge arrives on two bills — how hard the follower is pushed (acceleration), and how steeply the force leans (pressure angle) — and the first bill is this lesson\u2019s subject. The instrument that carries the whole chapter is the displacement diagram: follower displacement s plotted against cam angle \u03C6. It is a contract. Once it is drawn and a motion law is chosen, the cam profile (lesson 4.2), the pressure angle (lesson 4.3) and every number the machine will feel are already decided.' },
    { kind: 'para', text: 'The register this chapter carries is announced here and never changes. THE VALVE-CAM REGISTER: a radial plate cam turning at the carried engine speed \u03C9 = 20 rad s⁻¹ (190.9859317 rpm — the same \u03C9 the slider-crank chapters priced), driving a central translating roller follower whose roller radius is 15 mm. The working profile\u2019s smallest circle — the BASE CIRCLE — is 40 mm; the smallest circle to the pitch curve — the PRIME CIRCLE — is 55 mm (base plus roller, because the roller centre rides the pitch curve); the stroke is S = 30 mm, so the pitch radius sweeps 55 to 85 mm. The program it must deliver is fixed in section nine: a 120-degree rise, a 30-degree dwell, a 120-degree return, a 90-degree dwell. Figure 1 draws the machine and names the contact families.' },
    { kind: 'figure', caption: 'Figure 1 — the radial plate cam and its roller follower: the base circle 40 mm carrying the working profile, the roller (radius 15 mm) whose centre is the trace point, the 30 mm lift arrow, and the four follower contact families — knife-edge, roller, flat-faced, spherical.', svg: tomLF1() },
    { kind: 'heading', text: 'The Follower Families and the Nomenclature' },
    { kind: 'para', text: 'Four contact families divide the follower world, and each carries an economic story. The KNIFE-EDGE follower is a point contact — the cheapest to draw and the first to wear, because a sliding point on steel has no oil film worth the name and no contact area worth the word; it survives in drafting-room diagrams and almost nowhere else. The ROLLER follower replaces sliding with rolling: a small cylinder on a pin rides the profile, the contact fatigue replaces adhesive wear, and the side thrust stays moderate; it is the standard of this book\u2019s register. The FLAT-FACED (mushroom) follower presses a flat, circular face against the cam — the geometry forces the contact normal along the follower axis, so the side thrust in the guides nearly vanishes, which is why automobile valve trains wear flat faces; the price is a larger cam and contact stresses that want a spherical face\u2019s forgiveness at high speed. The SPHERICAL-faced follower is the compromise — a flat face with a gentle radius that forgives small misalignments. Translating followers slide in guides; oscillating followers swing on pivots; the axis may pass through the cam centre (radial) or stand off it (offset — the lever lesson 4.3 prices).' },
    { kind: 'para', text: 'The five words of the nomenclature do the chapter\u2019s bookkeeping. The BASE CIRCLE is the smallest circle that can be drawn to the working profile — the cam surface at its lowest. The TRACE POINT is the reference point that generates the pitch curve — for a roller follower it is the roller\u2019s CENTRE, not its rim. The PITCH CURVE is the locus of the trace point as the follower moves relative to the cam — for a knife-edge follower it coincides with the profile; for a roller follower it runs one roller-radius outside it. The PRIME CIRCLE is the smallest circle to the pitch curve (base plus roller radius, 55 mm here). The STROKE is the total follower travel, 30 mm here. Keep the two smallest-circles distinct in your head: the profile\u2019s minimum is 40, the pitch curve\u2019s minimum is 55, and the 15 mm between them is exactly the roller\u2019s radius. Lesson 4.2 will make that 15 mm band the most-checked distance in the chapter.' },
    { kind: 'heading', text: 'One Leg, Four Laws — Why the Comparison Is Fair' },
    { kind: 'para', text: 'A motion law is a price list, and a price list only means something against an identical purchase. So the whole comparison of this lesson rides ONE rise leg: lift S = 30 mm over a cam-angle span \u03B2 = 120° = 2.0943951 rad at \u03C9 = 20 rad s⁻¹. The leg\u2019s duration is t_leg = \u03B2/\u03C9 = 0.1047198 s — a tenth of a second to raise the follower 30 mm and seat it. Whatever law we choose must start at s = 0 with the follower at rest against the low dwell, end at s = 30 with it at rest against the high dwell, and climb 30 mm between. The four standard laws differ in HOW, and every HOW writes its own bill. Figure 2 draws all four on the one leg; the mid-leg station at 60° is the fingerprint — every law seats s = 15 exactly there.' },
    { kind: 'figure', caption: 'Figure 2 — the four motion laws on one 120° rise leg of 30 mm: uniform velocity (the straight chord), SHM (the cosine), uarm (the parabolic pair) and cycloidal (the smoothest run); all four seat s = 15 at the 60° mid-leg station.', svg: tomLF2() },
    { kind: 'heading', text: 'Uniform Velocity — Cheap, and Never Used Raw' },
    { kind: 'para', text: 'The straightest contract: s = S\u00B7(\u03C6/\u03B2) climbs evenly, and the follower velocity is constant through the leg, v = \u03C9S/\u03B2 = 20 \u00D7 30/2.0943951 = 286.4788976 mm s⁻¹ — about 0.286 m s⁻¹, the slowest peak of the four. The acceleration is zero through the middle, and that is the trap: the velocity must ALSO start at zero and end at zero, because the follower sits at rest against the dwells on either side of the leg. A raw straight line asks the velocity to jump from 0 to 286.4788976 in no time at the leg\u2019s first instant and back at its last — an INFINITE acceleration spike at both ends, delivered to whatever steel is in contact. No follower spring, no guide, no material takes that politely. The raw law is therefore never used; the practical form, the modified constant-velocity, ramps the ends over short blend spans and hands the finite spike over to those ramps. The lesson keeps the raw law on the books for one reason: it is the velocity yardstick the other laws are priced against.' },
    { kind: 'heading', text: 'Simple Harmonic Motion — the Projecting Circle' },
    { kind: 'para', text: 'SHM generates its cosine honestly: let a point run a construction circle of radius R = S/2 = 15 mm while the leg consumes \u03B2 of cam angle, and project the point onto the stroke line. The projection is s = (S/2)(1 − cos(\u03C0\u03C6/\u03B2)) — zero at the start, S at the end, exactly half at mid-leg. Figure 3 draws the construction and unrolls it. Differentiating with respect to cam angle: ds/d\u03C6 = (\u03C0S/2\u03B2) sin(\u03C0\u03C6/\u03B2), so the slope peaks at mid-leg with \u03C0S/2\u03B2 = \u03C0 \u00D7 30/(2 \u00D7 2.0943951) = 22.5 mm rad⁻¹, and the follower velocity peaks at v_max = \u03C9 \u00D7 22.5 = 450 EXACT mm s⁻¹. Differentiating again, d\u00B2s/d\u03C6\u00B2 = (\u03C0\u00B2S/2\u03B2\u00B2) cos(\u03C0\u03C6/\u03B2): the acceleration peaks at the LEG ENDS with a_max = \u03C9\u00B2 \u00D7 \u03C0\u00B2S/2\u03B2\u00B2. On this register \u03C9\u00B2 = 400 and \u03B2\u00B2 = 4\u03C0\u00B2/9, so the \u03C0 cancels completely: a_max = 400 \u00D7 30 \u00D7 9/8 = 13500 EXACT mm s⁻². The exactness is not luck — it is the register\u2019s gift (120° at \u03C9 = 20 makes every SHM price a clean number), and the engine verified both EXACTs to machine precision.' },
    { kind: 'figure', caption: 'Figure 3 — the SHM construction circle: a point P on a circle of radius S/2 = 15 mm sweeps 180° of projection while the leg sweeps 120° of cam angle; the unrolled projection reproduces the cosine displacement curve.', svg: tomLF3() },
    { kind: 'para', text: 'The 15-degree station census is worth writing out because the whole chapter quotes it. At 15° the SHM climb is 1.1418070 mm; at 30° it is 4.3933983; at 45° it is 9.2597485; at 60° the fingerprint 15.0; at 75° it is 20.7402515; at 90° it is 25.6066017; at 105° it is 28.8581930; at 120° the full 30.0. The velocity reads at the third, fifth and seventh stations: 318.1980515, 450 and 318.1980515 mm s⁻¹ — the sine\u2019s symmetry, priced. Note what SHM buys at the ends: the velocity lands on zero smoothly, so the follower SEATS against the dwell without a slap. That gentle seating is SHM\u2019s signature and the reason it survives everywhere a follower must land softly.' },
    { kind: 'heading', text: 'Uniform Acceleration and Retardation — the Linear Ramp' },
    { kind: 'para', text: 'The uarm law splits the leg into two parabolic halves: accelerate the follower at constant rate through the first half of the cam span, then retard it at the same constant rate through the second. On the first half s = 2S(\u03C6/\u03B2)\u00B2, on the second s = S − 2S(1 − \u03C6/\u03B2)\u00B2. The velocity climbs LINEARLY from zero at the leg\u2019s start to its peak at mid-leg and falls linearly back — ds/d\u03C6 = 4S\u03C6/\u03B2\u00B2 on the first half, verified by the engine\u2019s derivative check. The peak slope is 2S/\u03B2 = 60/2.0943951 = 28.6478898 mm rad⁻¹, so v_max = \u03C9 \u00D7 28.6478898 = 572.9577951 mm s⁻¹ — the fastest of the four laws on this leg. The acceleration is the ramp\u2019s slope squared through \u03C9: a_max = 4\u03C9\u00B2S/\u03B2\u00B2 = 10942.6878334 mm s⁻², one sign for the accelerating half and the other for the retarding half. The station census: 0.9375, 3.75, 8.4375, 15.0, 21.5625, 26.25, 29.0625, 30.0 at the eight stations — the parabola\u2019s even grid; the velocity reads 286.4788976, 572.9577951, 286.4788976 at the third, fifth and seventh.' },
    { kind: 'para', text: 'Where uarm pays is at MID-LEG, and the bill has two lines. The velocity is continuous there, but its slope is not: the acceleration flips sign instantly from +10942.6878334 to −10942.6878334, a jerk spike concentrated at one station. And the acceleration at the leg ENDS is not zero — it steps from zero (the dwell) to the full 10942.6878334 the instant the leg begins. uarm is therefore a law of clean economics and rough manners: the lowest finite peak acceleration of the four, purchased with two sign-step jolts and one mid-leg flip. It earns its keep where the follower mass is small, the speed is modest, and the reset must be fast.' },
    { kind: 'heading', text: 'Cycloidal Motion — the Highest Price for the Smoothest Ride' },
    { kind: 'para', text: 'The cycloidal law borrows its curve from a point on a circle rolling without slip along a straight line — the same locus chapter 3\u2019s quick-return drew at a different scale. On the leg: s = S(\u03C6/\u03B2 − sin(2\u03C0\u03C6/\u03B2)/2\u03C0). The slope is ds/d\u03C6 = (S/\u03B2)(1 − cos(2\u03C0\u03C6/\u03B2)), which starts at zero, peaks at 2S/\u03B2 = 28.6478898 mm rad⁻¹ at mid-leg, and returns to zero — the SAME peak slope as uarm, hence the same v_max = 572.9577951 mm s⁻¹. But the acceleration is d\u00B2s/d\u03C6\u00B2 = (2\u03C0S/\u03B2\u00B2) sin(2\u03C0\u03C6/\u03B2): a full sine cycle that is ZERO at both leg ends and peaks mid-leg at a_max = 2\u03C0\u03C9\u00B2S/\u03B2\u00B2 = 17188.7338539 mm s⁻² — the highest price of the four. What the price buys is the cleanest boundary in the catalogue: the acceleration ramps from zero to zero through the leg, so no step, no jolt, no jerk at either seating — the follower is handed to the dwell with zero acceleration and zero velocity together. High-speed machinery that must not ring pays it gladly. The station census runs 0.3738138, 2.7253517, 7.8738138, 15.0, 22.1261862, 27.2746483, 29.6261862 — the rolling circle\u2019s characteristic slow start.' },
    { kind: 'heading', text: 'The Comparison Verdict — a Bargain, Not a Ranking' },
    { kind: 'callout', tone: 'insight', title: 'The honest upset on this register', text: 'The textbook reflex says SHM is the gentle law and uarm the rough one. On THIS leg the numbers say something more useful: uarm\u2019s peak acceleration 10942.6878334 sits BELOW SHM\u2019s 13500, while uarm\u2019s peak velocity 572.9577951 sits ABOVE SHM\u2019s 450. SHM is not gentler in acceleration here — it is gentler at the ENDS: its velocity and acceleration both fade toward the dwell, where uarm steps its acceleration. Which law is right is a question about WHERE the machine is sensitive, not a leaderboard. The choice is a duty-matched bargain: smooth seating buys SHM, cheap reset buys uarm, silent high-speed running buys cycloidal at the top price, and uniform velocity is the yardstick nobody raw-ships.' },
    { kind: 'para', text: 'Figures 4 and 5 stack the two ledgers as bars so the bargain is visible at a glance. On the velocity bill, uniform velocity\u2019s 286.4788976 is the floor, SHM\u2019s 450 EXACT sits a third higher, and uarm and cycloidal tie at 572.9577951 — both carrying the same peak slope 2S/\u03B2. On the acceleration bill, uniform velocity\u2019s bar is drawn broken because its value is infinite (the two end jumps), uarm\u2019s 10942.6878334 dips under SHM\u2019s 13500 EXACT, and cycloidal\u2019s 17188.7338539 tops the chart by nearly 27 percent over SHM. Read the two charts together and the design space is naked: velocity peaks trade directly against acceleration peaks, and the end behaviour is the tiebreaker the peaks do not show.' },
    { kind: 'figure', caption: 'Figure 4 — the velocity price ledger: uniform velocity 286.4789, SHM 450 EXACT, uarm and cycloidal tied at 572.9578 mm s⁻¹ (the same peak slope 2\u03C9S/\u03B2).', svg: tomLF4() },
    { kind: 'figure', caption: 'Figure 5 — the acceleration price ledger: uniform velocity\u2019s infinite end jumps (the broken bar), SHM 13500 EXACT, uarm 10942.6878, cycloidal 17188.7339 mm s⁻².', svg: tomLF5() },
    { kind: 'heading', text: 'The Program — Assembling the Register\u2019s Duty Cycle' },
    { kind: 'para', text: 'A working cam almost never runs a single leg; it runs a PROGRAM — rise, dwell, return, dwell — stitched from the priced laws. The register\u2019s program is now fixed for the whole chapter: rise from 0° to 120° with SHM (the smooth start against the low dwell, the smooth seating against the high one), dwell from 120° to 150° (the follower holds the top shelf for a sixth of a revolution), return from 150° to 270° with uarm (the fastest safe reset — the return carries no seating ceremony, it needs speed and a bounded acceleration), and dwell from 270° to 360° (a quarter revolution at rest, the exhaust valve\u2019s closed spell). Figure 6 draws the whole cycle with the 15-degree stations dotted. The mid-leg fingerprint repeats: the return\u2019s 210° station seats s = 15, the mirror of the rise\u2019s 60°.' },
    { kind: 'para', text: 'The dwell shelves are the program\u2019s most underrated feature. On a shelf s is constant, ds/d\u03C6 = 0, so the follower is still — and the profile region that produces the shelf is the arc that lesson 4.2 will prove IS the base circle (the high shelf) or the base circle again (the low shelf). The shelf lengths are pure design freedom: this register\u2019s 30° top dwell and 90° bottom dwell would be re-cut for a different engine\u2019s valve-timing diagram, and nothing in the price ledger moves. The laws, the leg spans and the shelf lengths are the three knobs of cam design, and this chapter will keep them in exactly that order: law first (this lesson), span and shelf geometry into shape next (4.2), force geometry last (4.3).' },
    { kind: 'figure', caption: 'Figure 6 — the VALVE-CAM program over one revolution: SHM rise 120°, dwell 30°, uarm return 120°, dwell 90°, with the 15° stations dotted and both dwell shelves named.', svg: tomLF6() },
    { kind: 'heading', text: 'The Time-Domain Bridge — Reading Prices in Speeds' },
    { kind: 'para', text: 'Every price so far lives in the angular domain: ds/d\u03C6 in mm per radian. The machine feels the time domain, and the bridge is the uniform rotation itself. The follower velocity is v = \u03C9 \u00D7 ds/d\u03C6 — multiply the slope by 20 rad s⁻¹. The SHM peak slope 22.5 mm rad⁻¹ becomes 450 mm s⁻¹; the uarm and cycloidal peak 28.6478898 becomes 572.9577951 mm s⁻¹. The same multiplication runs one derivative higher: the follower acceleration is \u03C9\u00B2 \u00D7 d\u00B2s/d\u03C6\u00B2, so the SHM end value \u03C0\u00B2S/2\u03B2\u00B2 = 33.75 mm rad⁻² (the \u03C0-cancelling gift again) becomes 400 \u00D7 33.75 = 13500 mm s⁻² = 13.5 m s⁻² — about 1.4 g delivered to the follower mass at the seating instant. That single conversion is the whole reason cam design is quantitative: the diagram is geometry, the multiplication by \u03C9 or \u03C9\u00B2 is physics, and the register\u2019s carried \u03C9 = 20 keeps the arithmetic inside numbers a reader can hold.' },
    { kind: 'para', text: 'A worked conversion makes the discipline concrete. Take the uarm return\u2019s mid-leg station at 210° of cam angle. The slope there is the uarm peak, 28.6478898 mm rad⁻¹ (the ramp tops out mid-leg), so the follower speed is v = 20 \u00D7 28.6478898 = 572.9577951 mm s⁻¹ = 0.5729578 m s⁻¹. The acceleration there is the ramp\u2019s sign flip — the uarm acceleration magnitude 10942.6878334 mm s⁻² with the sign stepping from negative (accelerating the descent) to positive (retarding it) — so the follower feels 10.9426878 m s⁻² of braking through the second half of the return. Both reads came from one station of one law on one register; the exercise deck drills exactly this two-multiplication discipline until the angular-to-time bridge is reflexive.' },
    { kind: 'table', caption: 'The rise-leg price ledger — the same 30 mm, 120° leg at \u03C9 = 20 rad s⁻¹ priced four ways.', head: ['Law', 's(\u03C6) shape', 'v_max (mm s⁻¹)', 'a_max (mm s⁻²)', 'End behaviour', 'Verdict'], rows: [
      ['Uniform velocity', 'straight line', '286.4788976', '\u221E (end jumps)', 'velocity jumps at both ends', 'never used raw'],
      ['SHM', 'cosine', '450 EXACT', '13500 EXACT', 'v \u2192 0 and a \u2192 peak at ends', 'smooth seating'],
      ['uarm', 'parabolic pair', '572.9577951', '10942.6878334', 'a steps at ends, flips mid-leg', 'fastest finite reset'],
      ['Cycloidal', 'rolling circle', '572.9577951', '17188.7338539', 'a = 0 at BOTH ends', 'zero-jerk high-speed pick'],
    ] },
    { kind: 'table', caption: 'The program\u2019s pitch-radius census at every 15\u00B0 station \u2014 r(\u03C6) = 55 + s(\u03C6), engine truth (the profile\u2019s raw material for lesson 4.2).', head: ['Cam angle', 'Segment', 's(\u03C6) (mm)', 'Pitch radius (mm)'], rows: [
      ['0\u00B0', 'rise start', '0.0', '55.0'],
      ['15\u00B0', 'SHM rise', '1.1418070', '56.1418070'],
      ['30\u00B0', 'SHM rise', '4.3933983', '59.3933983'],
      ['45\u00B0', 'SHM rise', '9.2597485', '64.2597485'],
      ['60\u00B0', 'SHM mid-leg', '15.0', '70.0'],
      ['75\u00B0', 'SHM rise', '20.7402515', '75.7402515'],
      ['90\u00B0', 'SHM rise', '25.6066017', '80.6066017'],
      ['105\u00B0', 'SHM rise', '28.8581930', '83.8581930'],
      ['120\u00B0\u2013150\u00B0', 'top dwell', '30.0', '85.0'],
      ['165\u00B0', 'uarm return', '0.9375 unwound', '84.0625'],
      ['180\u00B0', 'uarm return', '3.75 unwound', '81.25'],
      ['195\u00B0', 'uarm return', '8.4375 unwound', '76.5625'],
      ['210\u00B0', 'uarm mid-leg', '15.0 unwound', '70.0'],
      ['225\u00B0', 'uarm return', '21.5625 unwound', '63.4375'],
      ['240\u00B0', 'uarm return', '26.25 unwound', '58.75'],
      ['255\u00B0', 'uarm return', '29.0625 unwound', '55.9375'],
      ['270\u00B0\u2013360\u00B0', 'bottom dwell', '0.0', '55.0'],
    ] },
    { kind: 'heading', text: 'What the Diagram Owes the Profile' },
    { kind: 'para', text: 'The displacement diagram is drawn, the laws are priced, the program is fixed — and none of it touches steel yet. The contract still needs its executor: a cam PROFILE whose rotation delivers exactly this s(\u03C6). Lesson 4.2 builds it by inversion — fix the cam, swing the follower axis backwards through the program\u2019s angles, mark the roller centre at radius prime + s(\u03C6) on each rotated axis, and wrap the working profile around the roller envelope. The station census of this lesson becomes the station transfer of the next; the dwell shelves become the base-circle arcs; the mid-leg fingerprint becomes the profile\u2019s nose at exactly 70 mm (prime minus roller plus stroke). And when the profile is drawn, lesson 4.3 returns to this lesson\u2019s slopes with a force question: how steeply does the contact force lean against the follower axis? The ds/d\u03C6 values priced here ARE the pressure angle\u2019s numerator — the whole force-geometry lesson is already latent in the price ledger.' },
    { kind: 'terms', items: [
      { term: 'Displacement diagram', def: 'The follower displacement s plotted against cam angle \u03C6 — the program contract the cam profile must honour.' },
      { term: 'Base circle', def: 'The smallest circle that can be drawn to the cam\u2019s working profile; 40 mm on the VALVE-CAM register.' },
      { term: 'Trace point', def: 'The reference point that generates the pitch curve; for a roller follower, the roller\u2019s centre.' },
      { term: 'Pitch curve', def: 'The locus of the trace point as the follower moves relative to the cam; the roller centre\u2019s path, one roller radius outside the profile.' },
      { term: 'Prime circle', def: 'The smallest circle drawn to the pitch curve; base circle plus roller radius, 55 mm on the register.' },
      { term: 'Motion law', def: 'The rule s(\u03C6) governing one leg of the program: uniform velocity, SHM, uniform acceleration-retardation, or cycloidal — each with its own velocity and acceleration prices.' },
      { term: 'Jerk', def: 'The rate of change of acceleration; the property cycloidal buys (zero at both leg ends) and uarm spends (a mid-leg sign flip).' },
      { term: 'Modified constant-velocity', def: 'The practical form of uniform velocity: the straight middle kept, the ends ramped over blend spans so no infinite acceleration jump reaches the steel.' },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'On the register\u2019s 120° rise leg, which statement about the four laws\u2019 peak prices is TRUE?',
        options: [
          'SHM has the lowest peak acceleration of the four laws',
          'Uniform velocity is usable raw because its acceleration is zero through the leg',
          'Cycloidal and uarm peak at different velocities because their shapes differ',
          'uarm\u2019s peak velocity is 450 mm s\u207B\u00B9, matching SHM exactly',
          'uarm\u2019s peak acceleration 10942.6878 sits BELOW SHM\u2019s 13500 while its peak velocity 572.9578 sits ABOVE SHM\u2019s 450',
        ], answer: 4,
        explain: 'The engine-pinned ledger is explicit: uarm trades a higher peak velocity (572.9578 vs 450) for a lower peak acceleration (10942.6878 vs 13500) on this leg. Option 1 reverses the upset; option 2 ignores the infinite end jumps; option 3 forgets both share the peak slope 2S/\u03B2; option 4 swaps uarm\u2019s velocity with SHM\u2019s.' },
      { q: 'Why is the raw uniform-velocity law never used for a real cam leg?',
        options: [
          'Because the velocity must jump from rest to its constant value at the leg start and back at the leg end \u2014 infinite acceleration spikes at both ends',
          'Because its constant velocity 286.4788976 mm s\u207B\u00B9 is too slow for any practical machine',
          'Because its slope ds/d\u03C6 = S/\u03B2 = 14.3239449 mm rad\u207B\u00B9 is the largest of the four laws',
          'Because it cannot be stitched to a dwell shelf without a dwell of zero length',
          'Because its displacement diagram is a straight line, which is hard to draw accurately at scale',
        ], answer: 0,
        explain: 'The follower sits at rest against the dwells, so a raw straight-line leg demands an instantaneous velocity step at each end \u2014 an infinite acceleration spike delivered to the contact. Option 1 is a drafting complaint, not a physics one; option 2 confuses slow with unusable; option 3 has the slope ranking backwards; option 4 invents a stitching rule that does not exist.' },
      { q: 'The SHM prices on this register land on suspiciously clean numbers. Why does the \u03C0 cancel in a_max?',
        options: [
          'Because the stroke S = 30 mm is a multiple of \u03C0\u2019s first decimal approximation',
          'Because \u03B2 = 120° makes \u03B2\u00B2 = 4\u03C0\u00B2/9, and \u03C0\u00B2S/(2\u03B2\u00B2) = 9S/8 exactly \u2014 the \u03C0\u00B2 in numerator and denominator cancel',
          'Because SHM\u2019s acceleration formula contains no \u03C0 at all',
          'Because the cam speed \u03C9 = 20 rad s\u207B\u00B9 was chosen to absorb the \u03C0\u00B2 factor numerically',
          'Because the 15-degree station census forces every price to round to integers',
        ], answer: 1,
        explain: 'a_max = \u03C9\u00B2 \u00D7 \u03C0\u00B2S/(2\u03B2\u00B2); with \u03B2 = 2\u03C0/3 the denominator carries \u03B2\u00B2 = 4\u03C0\u00B2/9, so \u03C0\u00B2S/(2\u03B2\u00B2) = \u03C0\u00B2S \u00D7 9/(8\u03C0\u00B2) = 9S/8 \u2014 the \u03C0 cancels structurally. Option 1 attributes to the stroke what belongs to the leg span; option 2 misreads a consequence as a choice; option 3 is false \u2014 the formula carries \u03C0\u00B2; option 5 invents a rounding rule the engine never uses.' },
      { q: 'A colleague proposes the uarm return because "SHM is the gentle law". What does the register\u2019s ledger actually say about the two laws\u2019 acceleration at the leg ends?',
        options: [
          'The two laws have identical acceleration histories because their peak velocities match',
          'Both laws carry zero acceleration at the leg ends',
          'uarm\u2019s acceleration is zero at the ends because the velocity ramps from rest',
          'SHM\u2019s acceleration is higher at the ends but uarm\u2019s velocity is also higher there',
          'SHM\u2019s acceleration is zero at the ends; uarm\u2019s steps to its full value \u2014 SHM is gentler at the seating, uarm gentler at mid-leg',
        ], answer: 4,
        explain: 'SHM\u2019s velocity fades to zero at the ends while its acceleration PEAKS there (13500 EXACT); uarm\u2019s acceleration steps from zero to 10942.6878 the instant the leg begins and flips sign at mid-leg. Option 1 states the honest split; option 2 erases SHM\u2019s end peak; option 3 confuses the velocity ramp with the acceleration step; option 4 tangles the two ledgers; option 5 forgets the peaks matching does not make the histories match.' },
      { q: 'The cycloidal law carries the HIGHEST peak acceleration of the four. What exactly does that price buy?',
        options: [
          'The lowest peak velocity, because the rolling circle spreads the climb evenly',
          'A shorter leg: the cycloidal rise completes in fewer degrees of cam angle',
          'A displacement diagram without the mid-leg fingerprint at s = 15',
          'Zero acceleration at BOTH leg ends \u2014 zero jerk at the seating \u2014 the cleanest boundary in the catalogue, handed to the dwell with a and v both zero',
          'Zero acceleration through the whole leg, not just at the ends',
        ], answer: 3,
        explain: 'The cycloidal acceleration is a full sine cycle: zero at both leg ends, peaking mid-leg at 17188.7339. The zeros at the boundaries mean no step and no jerk where the leg meets the dwell \u2014 the smoothest possible hand-off. Option 1 is false (its peak velocity matches uarm\u2019s); option 2 invents a span change; option 3 forgets every law seats s = 15 at mid-leg; option 4 overstates \u2014 the mid-leg peak is very much nonzero.' },
    ] },
    { kind: 'exercises', title: 'Practice — pricing the program', sets: [
      { level: 'L1', questions: [
        { q: 'Name the four follower contact families and state, in one line each, the contact economics that decide between them.',
          solution: [
            'Split the families by the CONTACT GEOMETRY each puts against the cam profile.',
            'Take the knife-edge: a point contact \u2014 cheapest to draw, first to wear, because a sliding point holds no oil film; a drafting instrument more than a machine member.',
            'Now the roller: a small cylinder on a pin turns sliding into rolling contact \u2014 the standard, and the register\u2019s pick.',
            'Take the flat-faced (mushroom): the flat face forces the contact normal along the follower axis, nearly killing side thrust \u2014 the automobile-valve standard.',
            'Now the spherical-faced: a flat face with a gentle radius that forgives misalignment \u2014 the flat-face compromise at high speed.',
            'Hence the one-line rule: contact area buys life, geometry buys low side thrust, and the duty picks the family.',
          ], answer: 'knife-edge (point, wears first); roller (rolling, the standard); flat-faced (normal along the axis, low side thrust); spherical (forgiving flat-face compromise).' },
        { q: 'Define base circle, trace point, pitch curve and prime circle, and give each one\u2019s value on the VALVE-CAM register.',
          solution: [
            'Split the four definitions by what each circle or point GENERATES.',
            'Take the base circle: the smallest circle to the working PROFILE \u2014 40 mm on the register.',
            'Now the trace point: the point that generates the pitch curve; for a roller follower it is the roller\u2019s CENTRE.',
            'Take the pitch curve: the trace point\u2019s locus as the follower moves relative to the cam \u2014 one roller radius outside the profile.',
            'Now the prime circle: the smallest circle to the PITCH curve \u2014 40 + 15 = 55 mm, exactly base plus roller.',
            'Hence the 15 mm between the two circles is the roller radius, the most-checked band of the chapter.',
          ], answer: 'base 40 mm (to the profile); trace point = roller centre; pitch curve = the trace-point locus; prime circle 55 mm (to the pitch curve).' },
        { q: 'Write the uniform-velocity displacement law on the 120° leg and compute its constant velocity in mm s\u207B\u00B9.',
          solution: [
            'Split the read into the shape and the multiplication.',
            'Take the shape: s = S\u00B7(\u03C6/\u03B2) \u2014 the straight chord from 0 to 30 mm across 120\u00B0.',
            'Now the slope: ds/d\u03C6 = S/\u03B2 = 30/2.0943951 = 14.3239449 mm rad\u207B\u00B9.',
            'Take the multiplication: v = \u03C9 \u00D7 ds/d\u03C6 = 20 \u00D7 14.3239449 = 286.4788976 mm s\u207B\u00B9.',
            'Check the honesty: the acceleration is zero through the leg but the ends demand infinite jumps \u2014 the raw law is never shipped.',
            'Hence the price: the slowest peak velocity of the four, bought with the worst end behaviour in the catalogue.',
          ], answer: 's = 30\u00B7(\u03C6/120\u00B0); v = 286.4788976 mm s\u207B\u00B9 constant, with infinite acceleration jumps at both leg ends.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Derive the SHM displacement law from the projecting-circle construction and evaluate s at the 30\u00B0 and 90\u00B0 stations on the register.',
          solution: [
            'Split the derivation into the construction and the projection.',
            'Take the construction: a point P runs a circle of radius R = S/2 = 15 mm while the leg consumes \u03B2; the projection of P on the stroke line is s.',
            'Now the projection: as P sweeps 180\u00B0 of projection across the leg, s = R(1 \u2212 cos \u03B8) with \u03B8 the projection angle = \u03C0\u03C6/\u03B2 \u2014 so s = (S/2)(1 \u2212 cos(\u03C0\u03C6/\u03B2)).',
            'Take the 30\u00B0 station: s = 15(1 \u2212 cos 45\u00B0) = 15 \u00D7 0.2928932 = 4.3933983 mm.',
            'Now the 90\u00B0 station: s = 15(1 \u2212 cos 135\u00B0) = 15 \u00D7 1.7071068 = 25.6066017 mm.',
            'Hence the census entries stand: the cosine\u2019s symmetry seats 4.3933983 and 25.6066017 as exact mirrors about the 15 mm mid-leg.',
          ], answer: 's = (S/2)(1 \u2212 cos(\u03C0\u03C6/\u03B2)); s(30\u00B0) = 4.3933983 mm, s(90\u00B0) = 25.6066017 mm.' },
        { q: 'Compute the uarm peak velocity and peak acceleration on the register, and show why both laws with peak slope 2S/\u03B2 share the same v_max.', figures: [{ caption: 'The law-choice recipe strip: uniform velocity never raw, SHM for smooth seating, uarm for the fast reset, cycloidal for the zero-jerk high-speed duty.', svg: tomLS1() }], solution: [
          'Split the work into the slope ledger and the two multiplications.',
          'Take the peak slope: the uarm ramp tops out mid-leg at ds/d\u03C6 = 2S/\u03B2 = 60/2.0943951 = 28.6478898 mm rad\u207B\u00B9.',
          'Now the velocity: v_max = \u03C9 \u00D7 28.6478898 = 572.9577951 mm s\u207B\u00B9.',
          'Take the acceleration: a_max = \u03C9\u00B2 \u00D7 4S/\u03B2\u00B2 = 400 \u00D7 120/4.3864908 = 10942.6878334 mm s\u207B\u00B2 \u2014 half the leg accelerating, half retarding.',
          'Now the sharing argument: the cycloidal slope ds/d\u03C6 = (S/\u03B2)(1 \u2212 cos 2\u03C0\u03C6/\u03B2) peaks at exactly 2S/\u03B2 too, so its v_max is the same 572.9577951 \u2014 the shapes differ, the peak slope does not.',
          'Hence the ledger: uarm and cycloidal tie at 572.9578 mm s\u207B\u00B9 and part ways on acceleration \u2014 10942.6878 against 17188.7339.',
          ], answer: 'v_max = 572.9577951 mm s\u207B\u00B9; a_max = 10942.6878334 mm s\u207B\u00B2; cycloidal shares the v_max because both laws peak at slope 2S/\u03B2.' },
        { q: 'Convert the register\u2019s SHM end acceleration into m s\u207B\u00B2 and express it in g. What does the follower mass feel at the seating instant?',
          solution: [
            'Split the conversion into the angular-domain value and the two multiplications.',
            'Take the angular value: SHM\u2019s end acceleration is \u03C0\u00B2S/(2\u03B2\u00B2) = 9S/8 = 9 \u00D7 30/8 = 33.75 mm rad\u207B\u00B2 exactly (\u03C0 cancelled by \u03B2 = 120\u00B0).',
            'Now the time-domain multiplication: a = \u03C9\u00B2 \u00D7 33.75 = 400 \u00D7 33.75 = 13500 mm s\u207B\u00B2.',
            'Take the unit pass: 13500 mm s\u207B\u00B2 = 13.5 m s\u207B\u00B2.',
            'Now the g-express: 13.5/9.80665 = 1.3766 g \u2014 about 1.4 g delivered to the follower mass at the seating instant.',
            'Hence the design weight: every seating decision in this chapter is worth roughly one and a half gravities of contact demand.',
          ], answer: 'a = 13500 mm s\u207B\u00B2 = 13.5 m s\u207B\u00B2 \u2248 1.38 g at the seating instant.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Assemble the register\u2019s full program (SHM rise 120\u00B0, dwell 30\u00B0, uarm return 120\u00B0, dwell 90\u00B0) and read s at the 75\u00B0, 135\u00B0 and 225\u00B0 stations.', figures: [{ caption: 'The station-table deck: the 15\u00B0 census of the three leg laws, every entry engine-pinned, the mid-leg column the fingerprint.', svg: tomLS2() }], solution: [
          'Split the read by which segment each station falls in.',
          'Take 75\u00B0: inside the SHM rise \u2014 s = 15(1 \u2212 cos(\u03C0 \u00D7 75/120)) = 15(1 \u2212 cos 112.5\u00B0) = 15 \u00D7 1.3826834 = 20.7402515 mm.',
          'Now 135\u00B0: inside the top dwell \u2014 s holds the shelf at exactly 30.0 mm.',
          'Take 225\u00B0: 75\u00B0 into the uarm return, which unwinds the uarm parabola \u2014 s = 30 \u2212 s_uarm(75\u00B0) = 30 \u2212 21.5625 = 8.4375 mm.',
          'Check the symmetry: the return is the rise\u2019s parabolic mirror, so the 225\u00B0 read equals the 45\u00B0 uarm climb exactly.',
          'Hence the program reads 20.7402515 / 30.0 / 8.4375 across the three stations \u2014 rise, shelf, unwind.',
          ], answer: 's(75\u00B0) = 20.7402515 mm; s(135\u00B0) = 30.0 mm (the shelf); s(225\u00B0) = 8.4375 mm.' },
        { q: 'Two cam designers must lift a light follower 30 mm in 120\u00B0 at high speed. One picks SHM for "gentleness", the other cycloidal "because it is smoothest". Price both choices\u2019 peak accelerations and say who pays more, and what the extra purchase is.',
          solution: [
            'Split the verdict into the two peak-acceleration reads and the boundary behaviour.',
            'Take the SHM price: a_max = 13500 EXACT mm s\u207B\u00B2, concentrated at the leg ends where the velocity seats.',
            'Now the cycloidal price: a_max = 17188.7338539 mm s\u207B\u00B2, peaking mid-leg \u2014 3688.7339 mm s\u207B\u00B2 ABOVE the SHM price, a 27.3 percent premium.',
            'Take the purchase: cycloidal\u2019s acceleration is ZERO at both leg ends \u2014 no step, no jerk at the seating \u2014 while SHM\u2019s acceleration PEAKS exactly there.',
            'Check the honest framing: at high speed with a light follower, the ringing excitation lives at the boundary steps, so the premium buys silence where silence matters.',
            'Hence the verdict: the cycloidal designer pays 17188.7339 for zero-jerk seating; the SHM designer pays 13500 for zero-velocity seating \u2014 different guarantees, not a ranked list.',
          ], answer: 'SHM 13500 EXACT vs cycloidal 17188.7339 mm s\u207B\u00B2 \u2014 the cycloidal designer pays a 27.3 percent premium for zero acceleration (zero jerk) at both leg ends.' },
      ] },
      { level: 'L4', questions: [
        { q: 'A rescaled leg lifts the same 30 mm in 90\u00B0 instead of 120\u00B0 at the same \u03C9. Price the new SHM v_max and a_max against the register\u2019s, and state the scaling law each price obeys.',
          solution: [
            'Split the rescale into the \u03B2-dependence of each price.',
            'Take the velocity law: v_max = \u03C0\u03C9S/(2\u03B2) \u2014 inversely proportional to \u03B2.',
            'Now the new \u03B2: 90\u00B0 = \u03C0/2 = 1.5707963 rad, versus the register\u2019s 2.0943951 \u2014 a factor of 2/3 shorter.',
            'Take the velocity scale: v_max(new) = 450 \u00D7 (2.0943951/1.5707963) = 450 \u00D7 3/2 = 675 mm s\u207B\u00B9 exactly.',
            'Now the acceleration law: a_max = \u03C0\u00B2\u03C9\u00B2S/(2\u03B2\u00B2) \u2014 inversely proportional to \u03B2 SQUARED.',
            'Take the acceleration scale: a_max(new) = 13500 \u00D7 (3/2)\u00B2 = 13500 \u00D7 2.25 = 30375 mm s\u207B\u00B2 \u2014 the 30-degree saving more than doubles the seating demand.',
            'Hence the scaling laws: v_max \u221D 1/\u03B2 (linear), a_max \u221D 1/\u03B2\u00B2 (quadratic) \u2014 shortening a leg is the most expensive design move in the catalogue.',
          ], answer: 'v_max = 675 mm s\u207B\u00B9 (\u00D71.5); a_max = 30375 mm s\u207B\u00B2 (\u00D72.25) \u2014 v \u221D 1/\u03B2, a \u221D 1/\u03B2\u00B2.' },
        { q: 'The register\u2019s program needs its return retimed from 120\u00B0 to 100\u00B0 of cam angle at the same \u03C9, still uarm. Recompute the return\u2019s v_max and a_max and judge whether the retiming is free.',
          solution: [
            'Split the retiming into the two prices and the honest cost statement.',
            'Take the \u03B2 ratio: 120\u00B0/100\u00B0 = 1.2 \u2014 the return leg is 20 percent steeper.',
            'Now the velocity: v_max scales linearly, 572.9577951 \u00D7 1.2 = 687.5493541 mm s\u207B\u00B9.',
            'Take the acceleration: a_max scales quadratically, 10942.6878334 \u00D7 1.44 = 15757.4704801 mm s\u207B\u00B2 \u2014 a 44 percent jump.',
            'Check the duty: the return carries no seating ceremony, so the step jolts at its ends land where the machine is least sensitive \u2014 but the follower mass still feels 15.76 m s\u207B\u00B2 at the flip.',
            'Hence the judgement: the retiming is NOT free \u2014 it costs 44 percent more acceleration for 20 percent less time; the exercise deck\u2019s ratio discipline is exactly this trade priced.',
          ], answer: 'v_max = 687.5493541 mm s\u207B\u00B9; a_max = 15757.4704801 mm s\u207B\u00B2 (+44 percent) \u2014 the 20-percent retiming is bought with a 44-percent acceleration bill.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Argue for or against: "the displacement diagram is the cam design; the profile is just its execution." Use the price ledger and the program structure to ground the verdict.',
          solution: [
            'Split the claim into what the diagram decides and what it leaves open.',
            'Take what it decides: once s(\u03C6) is fixed law-by-law, the peak velocities, peak accelerations, jerk behaviour and seating character are ALL priced \u2014 the profile can only execute, never improve them.',
            'Now what it leaves open: the same s(\u03C6) can be cut onto any base-circle size, roller radius or offset \u2014 choices that do not move the displacement bill at all.',
            'Take the force side: the pressure angle (4.3) depends on the SLOPE ds/d\u03C6 against the RADIUS \u2014 the diagram fixes the numerator, but the base circle owns the denominator, a lever the diagram never touches.',
            'Check the honest middle: the diagram decides the kinematic bill; the profile geometry decides the force bill; a complete cam design prices both.',
            'Hence the verdict: the claim is half right \u2014 the diagram is the kinematic design, and the profile is execution of it PLUS the force-geometry decisions the diagram cannot make.',
          ], answer: 'The diagram fixes the kinematic bill (v, a, jerk, seating); the profile execution adds the force-geometry levers (base size, roller, offset) the diagram never prices \u2014 half right.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Design read: an engine maker needs the register\u2019s program but with the rise moved to cycloidal (the valve seats ring at high rpm). Price the rise\u2019s new peak acceleration, compare with the SHM rise\u2019s, and recommend the roller-radius or leg-span lever that would claw the price back \u2014 with numbers.',
          solution: [
            'Split the redesign into the price change and the two recovery levers.',
            'Take the price change: the cycloidal rise peaks at 17188.7338539 mm s\u207B\u00B2 against SHM\u2019s 13500 EXACT \u2014 a premium of 3688.7338539 mm s\u207B\u00B2 (27.3 percent).',
            'Now lever one, the span: lengthening the rise from 120\u00B0 to 150\u00B0 scales a_max by (120/150)\u00B2 = 0.64 \u2014 the cycloidal peak would fall to 17188.7338539 \u00D7 0.64 = 11000.7897 mm s\u207B\u00B2, BELOW the old SHM price.',
            'Take the cost of lever one: the top dwell shrinks from 30\u00B0 to 0\u00B0 unless the return is shortened \u2014 the timing diagram must pay, not just the cam.',
            'Now lever two, the speed: dropping \u03C9 from 20 to 16 rad s\u207B\u00B9 scales a_max by (16/20)\u00B2 = 0.64 too \u2014 but it also cuts the engine\u2019s output per revolution; the lever spends elsewhere.',
            'Hence the recommendation: the SPAN lever claws the 27.3 percent premium back (to 11000.7897) at a known timing cost; the speed lever spends its savings somewhere else; and the zero-jerk boundary the maker bought is worth every millimetre of the re-cut dwell.',
          ], answer: 'Cycloidal rise 17188.7339 (+27.3 percent over 13500); the 150\u00B0 span lever drops it to 11000.7897 mm s\u207B\u00B2 (the (120/150)\u00B2 = 0.64 scale) at the cost of the dwell span; the \u03C9 lever scales identically but spends elsewhere.' },
      ] },
    ] },
  ],
}

export default lessonTom401
