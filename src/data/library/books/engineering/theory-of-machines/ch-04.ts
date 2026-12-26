import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 4 "Cams and Followers" — COMPLETE (3 of 3).
 *
 * CLOSED IN ENG RUN 44 (2026-12-26, the 07:35 IST fire): the whole-chapter
 * close — seats 4.1 'Displacement Diagrams and Their Prices' (tom401),
 * 4.2 'Constructing the Cam Profile' (tom402) and 4.3 'Pressure Angle
 * and Undercutting' (tom403) authored whole by the orchestrator
 * direct-write on the banked specs after the subagent wave died empty
 * (3 launches — the RUN 41/42/43 degraded-gateway law held a fourth
 * cycle), then assembled 3 of 3, the verifier grown to three seats, the
 * full gate chain run, the chapter closed COMPLETE with ledgers + push
 * per chapter close.
 * The verify-first ground was banked pre-prose (the pin engine
 * scripts/pin_check_tm4.py — 113/113 GREEN, every witness recomputed
 * from the raw VALVE-CAM register at double precision with ANALYTIC
 * piecewise derivatives — the C1-C4 ledger) and the master plan
 * docs/research/tm-ch04-wip/TM_CH04_MASTER_PLAN.md committed + pushed
 * (755eb96f) before any prose (the bank-first law).
 * Reference ground: the real book Khurmi & Gupta, Theory of Machines,
 * ch.20 'Cams' (pp. 775+) read from the downloaded working copy + METU
 * OCW ME301 ch.8 8-4a 'Determination of Cam Size' live-fetched + the
 * open-web formula pages — logged in SOURCE_LOG key eng-tm-ch04-ground
 * and docs/research/tm-ch04-wip/refs/REFERENCE_EXTRACT.md.
 * THE REGISTER: the VALVE-CAM register (ours) — radial plate cam at the
 * carried omega = 20 rad s^-1, central translating roller follower,
 * roller 15 mm, base circle 40 mm, prime circle 55 mm, stroke 30 mm;
 * program SHM rise 120 deg / dwell 30 / uarm return 120 / dwell 90.
 * THE THREE SEATS SHIPPED: 4.1 (tom401 — the four-law price ledger on
 * the same 120-deg leg: uniform 286.4789 never raw, SHM 450/13500
 * EXACT, uarm 572.9578/10942.6878, cycloidal 572.9578/17188.7339
 * zero-jerk; the program assembled, key [4,0,1,4,3], helper tomL
 * c401/f401), 4.2 (tom402 — the inversion, the pitch curve 55->85, the
 * roller envelope with the dwell-arc identity and the tangency witness,
 * the variants, key [4,3,4,0,2], helper tomM c402/f402) and 4.3
 * (tom403 — the pressure-angle census with the two-road witness, the
 * sizing lever 49.6196006, the offset trade 6.3488562/32.7281997, the
 * curvature census rho_min 51.1669797, the stressed undercutter and the
 * 90.5 fix, key [0,4,2,1,4], helper tomN c403/f403).
 * THE ARC THE CHAPTER CARRIES: the program priced (4.1), the shape cut
 * (4.2), the force geometry armed (4.3) — the kinematics of the cam
 * complete, handed to gearing (ch.5) where the trace-point-vs-envelope
 * logic runs one mesh further.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is
 * OUR OWN from OUR registers; no book figure or example appears here.
 */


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



// seat 4.2 (tom402), ENG RUN 44 — theory-of-machines ch.4 'Cams and
// Followers'. Orchestrator direct-write on the banked spec (spec-tom402.md)
// after the wave died empty (3 launches — the RUN 41/42/43 law, 4th cycle).
// Every number rides scripts/pin_check_tm4.py 113/113 ALL GREEN (the C2
// pitch/profile ledger: station radii, the offset reads, the dwell-arc
// identity, the tangency residuals), SOURCE_LOG key eng-tm-ch04-ground.
// Helper family tomM (c402, f402). STUDY-NEVER-REPRODUCE absolute.

// ------------------------------------------------------------------
// helper family tomM — palette c402, font f402 (seat 4.2 only)
// ------------------------------------------------------------------
const c402 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f402 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomMSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomMTxt = (x: number, y: number, s: string, size = 13, color = c402.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f402}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomMLine = (x1: number, y1: number, x2: number, y2: number, color = c402.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomMRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomMCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomMDot = (x: number, y: number, color = c402.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomMPoly = (pts: [number, number][], color = c402.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomMArrow = (x1: number, y1: number, x2: number, y2: number, color = c402.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomMLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomMBadge = (cx: number, cy: number, label: string): string =>
  tomMCirc(cx, cy, 11, c402.panel, c402.ink, 1.5) + tomMTxt(cx, cy + 3.5, label, 10.5, c402.ink, 'middle', '700')
const tomMPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c402.panel}" stroke="${c402.ink}" stroke-width="1.5"/>` + tomMTxt(cx, y + size + 4, s, size, c402.ink, 'middle', '700')
}
const tomMHalo = (x: number, y: number, s: string, size = 13, color = c402.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f402}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// the VALVE-CAM register (ours): omega 20, roller 15, base 40, prime 55,
// stroke 30; program SHM rise 120 / dwell 30 / uarm return 120 / dwell 90.
// All geometry pin_check_tm4 C2 truth.
const S402 = 30.0
const RR402 = 15.0
const RB402 = 40.0
const RP402 = 55.0
const sShm2 = (phiDeg: number): number => (S402 / 2) * (1 - Math.cos((Math.PI * phiDeg) / 120))
const sUarm2 = (phiDeg: number): number => { const x = phiDeg / 120; return x <= 0.5 ? 2 * S402 * x * x : S402 - 2 * S402 * (1 - x) ** 2 }
const progS2 = (deg: number): number => (deg <= 120 ? sShm2(deg) : deg <= 150 ? S402 : deg <= 270 ? S402 - sUarm2(deg - 150) : 0)
const dsShm2 = (phiDeg: number): number => (Math.PI * S402 / (2 * ((2 * Math.PI) / 3))) * Math.sin((Math.PI * phiDeg) / 120)
const dsUarm2 = (phiDeg: number): number => { const B = (2 * Math.PI) / 3; const x = phiDeg / 120; return 4 * S402 * x / B * (x <= 0.5 ? 1 : 0) + 4 * S402 * (1 - x) / B * (x > 0.5 ? 1 : 0) }
const progDs2 = (deg: number): number => (deg <= 120 ? dsShm2(deg) : deg <= 150 ? 0 : deg <= 270 ? -dsUarm2(deg - 150) : 0)
// pitch point and profile point (the engine's analytic-normal recipe)
const pitchXY2 = (deg: number): [number, number] => {
  const r = RP402 + progS2(deg)
  const a = (Math.PI / 180) * deg
  return [r * Math.cos(a), r * Math.sin(a)]
}
const profilePt2 = (deg: number): [number, number] => {
  const r = RP402 + progS2(deg)
  const r1 = progDs2(deg)
  const a = (Math.PI / 180) * deg
  const tx = r1 * Math.cos(a) - r * Math.sin(a)
  const ty = r1 * Math.sin(a) + r * Math.cos(a)
  const tl = Math.hypot(tx, ty)
  let nx = ty / tl
  let ny = -tx / tl
  if (nx * Math.cos(a) + ny * Math.sin(a) > 0) { nx = -nx; ny = -ny }
  const p = pitchXY2(deg)
  return [p[0] + RR402 * nx, p[1] + RR402 * ny]
}

// ------------------------------------------------------------------
// body figure 1 — the inversion idea
// ------------------------------------------------------------------
const tomMF1 = (): string => {
  const g: string[] = []
  g.push(tomMTxt(400, 22, 'THE INVERSION — FIX THE CAM, SWING THE FOLLOWER', 11.5, c402.ink))
  const cx = 400, cy = 208, sc = 1.32
  g.push(tomMCirc(cx, cy, RP402 * sc, 'none', c402.orange, 1.6, '6 4'))
  g.push(tomMCirc(cx, cy, RB402 * sc, c402.panel, c402.ink, 2))
  // three follower axes at 0, 120, 240 deg with rollers at r(phi)
  const poses: [number, string][] = [[0, c402.teal], [120, c402.amber], [240, c402.red]]
  poses.forEach((P) => {
    const a = (Math.PI / 180) * P[0]
    const r = RP402 + progS2(P[0])
    const px = cx + r * sc * Math.cos(a)
    const py = cy - r * sc * Math.sin(a)
    g.push(tomMLine(cx, cy, cx + (RB402 - 4) * sc * Math.cos(a), cy - (RB402 - 4) * sc * Math.sin(a), c402.sep, 1.3))
    g.push(tomMLine(cx + RB402 * sc * Math.cos(a), cy - RB402 * sc * Math.sin(a), px, py, P[1], 2.2))
    g.push(tomMCirc(px, py, RR402 * sc, 'none', P[1], 2))
    g.push(tomMDot(px, py, P[1], 3.5))
    const lx = cx + (r + 34) * sc * Math.cos(a)
    const ly = cy - (r + 34) * sc * Math.sin(a)
    g.push(tomMHalo(lx, ly, `phi = ${P[0]}\u00B0, r = ${r.toFixed(4)}`, 9.5, P[1]))
  })
  g.push(tomMDot(cx, cy, c402.ink, 4))
  g.push(tomMTxt(cx - 16, cy + 16, 'O (cam centre, fixed)', 10.5, c402.ink, 'start'))
  g.push(tomMTxt(620, 96, 'the cam never moves in the', 10, c402.mid, 'start'))
  g.push(tomMTxt(620, 112, 'drawing; the follower axis', 10, c402.mid, 'start'))
  g.push(tomMTxt(620, 128, 'swings BACK through phi', 10, c402.mid, 'start'))
  g.push(tomMTxt(620, 150, 'and the roller centre lands', 10, c402.mid, 'start'))
  g.push(tomMTxt(620, 166, 'at polar (55 + s(phi), phi)', 10, c402.mid, 'start'))
  g.push(tomMPill(400, 372, 'one static drawing replaces a moving pair \u2014 the pitch curve is a polar plot of the displacement diagram', 11.5))
  return tomMSvg(800, 398, 'The inversion idea: the cam fixed at centre O with the prime circle of 55 millimetres dashed and the base circle of 40 shown, three follower axes drawn at zero, 120 and 240 degrees with roller circles of radius 15 seated at radii 55 plus the program displacement, landing at 55, 85 and 55 millimetres respectively.', g)
}

// ------------------------------------------------------------------
// body figure 2 — the pitch curve to scale
// ------------------------------------------------------------------
const tomMF2 = (): string => {
  const g: string[] = []
  g.push(tomMTxt(400, 22, 'THE PITCH CURVE — THE TRACE POINT\u2019S LOCUS, TO SCALE', 11.5, c402.ink))
  const cx = 250, cy = 218, sc = 1.62
  g.push(tomMCirc(cx, cy, RB402 * sc, c402.panel, c402.mid, 1.6))
  g.push(tomMCirc(cx, cy, RP402 * sc, 'none', c402.orange, 1.8, '6 4'))
  g.push(tomMCirc(cx, cy, 85 * sc, 'none', c402.sep, 1.4, '3 4'))
  const pts: [number, number][] = []
  for (let d = 0; d <= 360; d += 3) {
    const r = RP402 + progS2(d)
    const a = (Math.PI / 180) * d
    pts.push([cx + r * sc * Math.cos(a), cy - r * sc * Math.sin(a)])
  }
  g.push(tomMPoly(pts, c402.teal, 2.6))
  for (let d = 0; d < 360; d += 15) {
    const r = RP402 + progS2(d)
    const a = (Math.PI / 180) * d
    g.push(tomMDot(cx + r * sc * Math.cos(a), cy - r * sc * Math.sin(a), d % 90 === 0 ? c402.red : c402.ink, d % 90 === 0 ? 3.5 : 2.4))
  }
  g.push(tomMDot(cx, cy, c402.ink, 4))
  g.push(tomMHalo(cx - 6, cy + 172, 'prime circle 55 (dashed orange)', 10, c402.orange, 'start'))
  g.push(tomMHalo(cx - 6, cy + 190, 'max ring 85 (dotted grey) — the dwell shelf\u2019s radius', 10, c402.mid, 'start'))
  g.push(tomMHalo(cx - 6, cy + 154, 'base circle 40 (the panel disc)', 10, c402.mid, 'start'))
  // the radius table strip
  g.push(tomMRect(498, 62, 286, 262, c402.white, c402.sep, 1.5, 8))
  g.push(tomMTxt(641, 84, 'r(\u03C6) = 55 + s(\u03C6) AT 15\u00B0 STATIONS', 10.5, c402.tealInk, 'middle', '700'))
  const R: [string, string][] = [['0\u00B0', '55.0'], ['15\u00B0', '56.1418070'], ['30\u00B0', '59.3933983'], ['45\u00B0', '64.2597485'], ['60\u00B0', '70.0'], ['75\u00B0', '75.7402515'], ['90\u00B0', '80.6066017'], ['105\u00B0', '83.8581930'], ['120\u00B0\u2013150\u00B0', '85.0 (shelf)'], ['180\u00B0', '81.25'], ['210\u00B0', '70.0'], ['240\u00B0', '58.75'], ['270\u00B0\u2013360\u00B0', '55.0 (shelf)']]
  R.forEach((row, i) => {
    const y = 104 + i * 16.5
    g.push(tomMTxt(560, y, row[0], 9.6, c402.tealInk, 'end', '700'))
    g.push(tomMTxt(576, y, '\u2192', 9.6, c402.sep))
    g.push(tomMTxt(590, y, row[1], 9.6, c402.ink, 'start'))
  })
  g.push(tomMPill(400, 388, 'max pitch radius 85 EXACT, min 55 EXACT \u2014 the dwell shelves are the prime-circle arcs', 11.5))
  return tomMSvg(800, 412, 'The pitch curve drawn to scale from the program: the trace point sweeping from the prime circle of 55 millimetres up to the 85 millimetre shelf across the 120 degree simple-harmonic rise, holding the shelf, unwinding the 120 degree uarm return and riding the bottom shelf, with the full 15 degree radius table listed.', g)
}

// ------------------------------------------------------------------
// body figure 3 — the roller envelope construction
// ------------------------------------------------------------------
const tomMF3 = (): string => {
  const g: string[] = []
  g.push(tomMTxt(400, 22, 'THE ROLLER ENVELOPE — STEP INWARD ALONG THE NORMAL', 11.5, c402.ink))
  const cx = 400, cy = 214, sc = 1.5
  // a local arc of the pitch curve near the nose with three rollers
  const pts: [number, number][] = []
  for (let d = 60; d <= 210; d += 2) {
    const r = RP402 + progS2(d)
    const a = (Math.PI / 180) * d
    pts.push([cx + r * sc * Math.cos(a), cy - r * sc * Math.sin(a)])
  }
  g.push(tomMPoly(pts, c402.teal, 2.4))
  const stations = [90, 135, 180]
  stations.forEach((d) => {
    const a = (Math.PI / 180) * d
    const p = pitchXY2(d)
    const q = profilePt2(d)
    const px = cx + p[0] * sc
    const py = cy - p[1] * sc
    const qx = cx + q[0] * sc
    const qy = cy - q[1] * sc
    g.push(tomMCirc(px, py, RR402 * sc, 'none', c402.amber, 1.8, '5 3'))
    g.push(tomMArrow(px, py, qx, qy, c402.red, 2.4))
    g.push(tomMDot(px, py, c402.amber, 3.2))
    g.push(tomMDot(qx, qy, c402.red, 3.2))
    g.push(tomMHalo(px + 14, py - 6, `pitch (${p[0].toFixed(1)}, ${p[1].toFixed(1)})`, 9, c402.amber, 'start'))
    g.push(tomMHalo(qx + 12, qy + 14, `profile (${q[0].toFixed(1)}, ${q[1].toFixed(1)})`, 9, c402.red, 'start'))
  })
  g.push(tomMTxt(636, 96, 'the normal leans off the radial', 10, c402.mid, 'start'))
  g.push(tomMTxt(636, 112, 'line by psi: tan psi = r / r\u2032', 10, c402.mid, 'start'))
  g.push(tomMTxt(636, 134, 'the tangent direction:', 10, c402.mid, 'start'))
  g.push(tomMTxt(636, 150, '(r\u2032cos\u03C6 \u2212 r sin\u03C6, r\u2032sin\u03C6 + r cos\u03C6)', 9.6, c402.ink, 'start'))
  g.push(tomMTxt(636, 172, 'normal = tangent rotated 90\u00B0,', 10, c402.mid, 'start'))
  g.push(tomMTxt(636, 188, 'pointing INWARD (toward O)', 10, c402.mid, 'start'))
  g.push(tomMTxt(636, 216, 'step = the roller radius 15 mm', 10, c402.teal, 'start'))
  g.push(tomMTxt(636, 240, 'on the dwells the normal', 10, c402.mid, 'start'))
  g.push(tomMTxt(636, 256, 'passes through O: the step', 10, c402.mid, 'start'))
  g.push(tomMTxt(636, 272, 'lands on the base circle', 10, c402.teal, 'start'))
  g.push(tomMPill(400, 380, 'every roller circle sits INSIDE the profile touching it \u2014 the profile is the envelope, not an approximation', 11.5))
  return tomMSvg(800, 404, 'The roller envelope construction at three stations near the nose: the pitch points in amber with dashed roller circles of radius 15, the inward normal arrows in red stepping to the profile points, and the polar tangent recipe annotated; on the dwell stations the normal passes through the cam centre and the step lands on the base circle.', g)
}

// ------------------------------------------------------------------
// body figure 4 — the full working profile to scale
// ------------------------------------------------------------------
// ------------------------------------------------------------------
// body figure 4 — the full working profile to scale (final)
// ------------------------------------------------------------------
const tomMF4b = (): string => {
  const g: string[] = []
  g.push(tomMTxt(400, 22, 'THE WORKING PROFILE — THE MACHINE THE PROGRAM BECOMES', 11.5, c402.ink))
  const cx = 258, cy = 226, sc = 1.78
  g.push(tomMCirc(cx, cy, RB402 * sc, c402.panel, c402.ink, 1.8))
  g.push(tomMCirc(cx, cy, RP402 * sc, 'none', c402.orange, 1.4, '6 4'))
  const prof: [number, number][] = []
  for (let d = 0; d < 360; d += 2) {
    const q = profilePt2(d)
    prof.push([cx + q[0] * sc, cy - q[1] * sc])
  }
  g.push(tomMPoly(prof, c402.teal, 2.8))
  const pitch: [number, number][] = []
  for (let d = 0; d < 360; d += 2) {
    const p = pitchXY2(d)
    pitch.push([cx + p[0] * sc, cy - p[1] * sc])
  }
  g.push(tomMPoly(pitch, c402.amber, 1.4, 'none', '5 4'))
  g.push(tomMDot(cx, cy, c402.ink, 4))
  const nose = RB402 + S402
  g.push(tomMArrow(cx, cy, cx + nose * sc, cy, c402.red, 2))
  g.push(tomMHalo(cx + nose * sc + 6, cy - 6, 'nose 70 = base + stroke', 10, c402.red, 'start'))
  g.push(tomMHalo(cx - RB402 * sc - 8, cy + 4, '40', 10, c402.mid, 'end'))
  g.push(tomMHalo(cx + RP402 * sc * Math.cos(Math.PI / 4), cy - RP402 * sc * Math.sin(Math.PI / 4) - 8, 'prime 55', 9.5, c402.orange))
  // the read panel
  g.push(tomMRect(520, 70, 264, 240, c402.white, c402.sep, 1.5, 8))
  g.push(tomMTxt(652, 92, 'THE PROFILE\u2019S OWN LEDGER', 10.5, c402.tealInk, 'middle', '700'))
  const L: [string, string][] = [['min profile radius', '40.0 EXACT'], ['(both dwell arcs seat there)', ''], ['max profile radius', '70.0 EXACT'], ['(= base + stroke, the nose)', ''], ['profile at 15\u00B0', '41.3776986'], ['profile at 30\u00B0', '45.0716604'], ['tangency residual', '0 EXACT'], ['(roller centre \u2194 profile point', ''], [' distance = 15 everywhere)', '']]
  L.forEach((row, i) => {
    const y = 114 + i * 20
    g.push(tomMTxt(536, y, row[0], 9.6, c402.mid, 'start'))
    g.push(tomMTxt(770, y, row[1], 9.6, c402.ink, 'end', '700'))
  })
  g.push(tomMPill(400, 386, 'the 15 mm amber band IS the roller \u2014 the pitch curve rides outside, the profile inside, always 15 apart', 11.5))
  return tomMSvg(800, 410, 'The full working profile to scale: the teal profile over the panel base circle of 40 millimetres with the dashed prime circle of 55 and the amber dashed pitch curve running one roller radius outside it, the nose arrow reading 70 equals base plus stroke, and the profile ledger listing the minimum 40, the maximum 70, the 15 and 30 degree reads and the exact tangency residuals.', g)
}

// ------------------------------------------------------------------
// body figure 5 — the profile-vs-pitch band at the nose
// ------------------------------------------------------------------
const tomMF5 = (): string => {
  const g: string[] = []
  g.push(tomMTxt(400, 22, 'THE 15-MILLIMETRE BAND — PITCH CURVE, ROLLER, PROFILE', 11.5, c402.ink))
  // a magnified nose section
  const cx = 220, cy = 190, sc = 4.2
  const prof: [number, number][] = []
  for (let d = 40; d <= 90; d += 1) {
    const q = profilePt2(d)
    prof.push([cx + q[0] * sc, cy - q[1] * sc])
  }
  g.push(tomMPoly(prof, c402.teal, 3))
  const pit: [number, number][] = []
  for (let d = 40; d <= 90; d += 1) {
    const p = pitchXY2(d)
    pit.push([cx + p[0] * sc, cy - p[1] * sc])
  }
  g.push(tomMPoly(pit, c402.amber, 2.2, 'none', '6 4'))
  // one roller drawn seated between them at 60 deg
  const p60 = pitchXY2(60)
  const q60 = profilePt2(60)
  const px = cx + p60[0] * sc
  const py = cy - p60[1] * sc
  const qx = cx + q60[0] * sc
  const qy = cy - q60[1] * sc
  g.push(tomMCirc(px, py, RR402 * sc, c402.white, c402.amber, 2.4))
  g.push(tomMDot(px, py, c402.amber, 4))
  g.push(tomMDot(qx, qy, c402.red, 4))
  g.push(tomMArrow(qx, qy, px, py, c402.red, 2.2))
  g.push(tomMHalo((qx + px) / 2 + 10, (qy + py) / 2, 'exactly 15.0000000', 10, c402.red, 'start'))
  g.push(tomMHalo(px + 20, py - 14, 'roller centre = trace point', 9.5, c402.amber, 'start'))
  g.push(tomMHalo(qx - 10, qy + 18, 'working profile', 9.5, c402.teal, 'end'))
  g.push(tomMHalo(px + 26, py + 18, 'pitch curve (dashed)', 9.5, c402.amber, 'start'))
  // the recipe deck on the right
  const moves: [string, string][] = [
    ['1', 'draw the base circle 40 and the prime circle 55'],
    ['2', 'divide the cam angle at 15\u00B0 stations around O'],
    ['3', 'on each rotated axis, lay off r = 55 + s(\u03C6)'],
    ['4', 'draw the roller circle of radius 15 at each mark'],
    ['5', 'the profile = the inner envelope of all rollers'],
  ]
  g.push(tomMRect(496, 60, 288, 240, c402.white, c402.sep, 1.5, 8))
  g.push(tomMTxt(640, 82, 'THE FIVE-MOVE RECIPE', 10.5, c402.tealInk, 'middle', '700'))
  moves.forEach((M, i) => {
    const y = 112 + i * 38
    g.push(tomMBadge(518, y, M[0]))
    const words = M[1].split(' ')
    let line = ''
    let ly = y - 4
    for (const wd of words) {
      if ((line + ' ' + wd).length > 34) { g.push(tomMTxt(536, ly, line, 9.6, c402.ink, 'start')); line = wd; ly += 14 } else { line = line ? line + ' ' + wd : wd }
    }
    g.push(tomMTxt(536, ly, line, 9.6, c402.ink, 'start'))
  })
  g.push(tomMPill(400, 356, 'the band never narrows and never widens \u2014 that is what "envelope" means in steel', 11.5))
  return tomMSvg(800, 384, 'A magnified view of the nose: the amber dashed pitch curve, the seated roller circle of radius 15 with its centre on the pitch curve, the teal working profile touching the roller, the exact 15 millimetre step arrow, and the five-move construction recipe listed.', g)
}

// ------------------------------------------------------------------
// body figure 6 — the variant strip
// ------------------------------------------------------------------
const tomMF6 = (): string => {
  const g: string[] = []
  g.push(tomMTxt(400, 22, 'THE VARIANTS — WHAT CHANGES WITH THE CONTACT FAMILY', 11.5, c402.ink))
  const cell = (x: number, n: string, title: string, lines: string[], verdict: string, col: string): void => {
    g.push(tomMRect(x, 40, 244, 218, c402.white, c402.sep, 1.5, 8))
    g.push(tomMBadge(x + 24, 66, n))
    g.push(tomMTxt(x + 128, 70, title, 10.5, col, 'middle', '700'))
    // a mini nose drawing
    const cx = x + 122, cy = 130, sc = 0.9
    const pr: [number, number][] = []
    for (let d = 55; d <= 125; d += 2) {
      const q = profilePt2(d)
      pr.push([cx + (q[0] - pitchXY2(90)[0] + 40) * sc, cy - (q[1] - pitchXY2(90)[1]) * sc])
    }
    g.push(tomMPoly(pr, col, 2))
    const pk: [number, number][] = []
    for (let d = 55; d <= 125; d += 2) {
      const p = pitchXY2(d)
      pk.push([cx + (p[0] - pitchXY2(90)[0] + 40) * sc, cy - (p[1] - pitchXY2(90)[1]) * sc])
    }
    g.push(tomMPoly(pk, c402.sep, 1.2, 'none', '4 3'))
    lines.forEach((L, i) => g.push(tomMTxt(x + 20, 176 + i * 15, L, 9.4, c402.ink, 'start')))
    g.push(tomMTxt(x + 122, 240, verdict, 9.4, col, 'middle', '700'))
  }
  cell(14, '1', 'KNIFE-EDGE', ['the trace point IS the contact:', 'profile = pitch curve, min radius', '55. No roller band.'], 'rejected: point wear', c402.red)
  cell(277, '2', 'ROLLER (the register)', ['profile = pitch curve offset', 'INWARD by the roller radius 15;', 'min radius 40.'], 'shipped: rolling contact', c402.teal)
  cell(540, '3', 'FLAT-FACE', ['the face rides tangent to the', 'profile; the profile\u2019s slope at', 'contact is constrained.'], 'the valve-train pick', c402.amber)
  g.push(tomMTxt(400, 286, 'the offset variant moves the axis a distance e off the centre \u2014 the construction gains an offset circle,', 10, c402.mid))
  g.push(tomMTxt(400, 304, 'and the pressure angle gains its price \u2014 lesson 4.3 pays that bill with numbers', 10, c402.mid))
  g.push(tomMPill(400, 336, 'same program, three machines \u2014 the contact family decides where the 15 mm band lives', 11.5))
  return tomMSvg(800, 362, 'The variant strip: the knife-edge follower whose profile equals the pitch curve with no roller band and is rejected for wear, the roller variant with the inward 15 millimetre offset that the register ships, and the flat-face variant whose face rides tangent to the profile, each with a miniature nose drawing.', g)
}

// ------------------------------------------------------------------
// solution figure (a) — the variant comparison deck (for exercises)
// ------------------------------------------------------------------
const tomMS1 = (): string => {
  const g: string[] = []
  g.push(tomMTxt(400, 22, 'WHY THE ROLLER WON — THE CONTACT LEDGER ON ONE NOSE', 11.5, c402.ink))
  const rows: [string, string, string, string][] = [
    ['contact', 'knife-edge: a sliding point', 'roller: a rolling cylinder', 'flat-face: a sliding tangent'],
    ['wear driver', 'adhesive wear at a point', 'contact fatigue spread on the rim', 'scuffing over the face'],
    ['side thrust', 'worst \u2014 follows the normal', 'moderate', 'nearly none (normal \u2225 axis)'],
    ['profile cost', 'none (profile = pitch curve)', 'the 15 mm inward offset', 'slope-constrained profile'],
    ['the register\u2019s call', 'rejected', 'SHIPPED', 'the valve-train alternative'],
  ]
  const tx = 60, ty = 44, cw = [128, 214, 214, 214]
  let acc = tx
  rows[0].forEach((H, i) => {
    g.push(tomMRect(acc, ty, cw[i], 26, c402.panel, c402.ink, 1.4))
    g.push(tomMTxt(acc + cw[i] / 2, ty + 17, H, 10.5, c402.ink, 'middle', '700'))
    acc += cw[i]
  })
  rows.slice(1).forEach((R, ri) => {
    let ax = tx
    R.forEach((C, ci) => {
      g.push(tomMRect(ax, ty + 26 + ri * 30, cw[ci], 30, ci === 0 ? c402.white : ri % 2 ? '#f8fafc' : c402.white, c402.sep, 1.1))
      g.push(tomMTxt(ax + cw[ci] / 2, ty + 26 + ri * 30 + 19, C, ci === 0 ? 9.8 : 9.6, ci === 0 ? c402.tealInk : ci === 3 && ri === 4 ? c402.teal : c402.ink, 'middle', ci === 0 ? '700' : '400'))
      ax += cw[ci]
    })
  })
  g.push(tomMPill(400, 248, 'the roller\u2019s 15 mm band is the price of rolling contact \u2014 and the cheapest line in the ledger', 11.5))
  return tomMSvg(800, 276, 'The contact ledger comparing knife-edge, roller and flat-face followers on contact type, wear driver, side thrust, profile cost and the register\u2019s call, with the roller row shipped.', g)
}

// ------------------------------------------------------------------
// solution figure (b) — the station-fidelity deck (for exercises)
// ------------------------------------------------------------------
const tomMS2 = (): string => {
  const g: string[] = []
  g.push(tomMTxt(400, 22, 'STATION FIDELITY — DRAWN READS vs ENGINE TRUTH', 11.5, c402.ink))
  const cells: [string, string, string][] = [
    ['0\u00B0 (rise start)', 'pitch 55.0', 'profile 40.0'],
    ['60\u00B0 (nose leg)', 'pitch 70.0', 'profile ~55.0 via the 15 mm step'],
    ['120\u00B0 (rise end)', 'pitch 85.0', 'profile 70.0'],
    ['210\u00B0 (return mid)', 'pitch 70.0', 'profile ~55.0 via the 15 mm step'],
  ]
  cells.forEach((C, i) => {
    const x = 26 + (i % 2) * 388
    const y = 44 + Math.floor(i / 2) * 122
    g.push(tomMRect(x, y, 366, 106, c402.white, c402.sep, 1.5, 8))
    g.push(tomMBadge(x + 24, y + 26, String(i + 1)))
    g.push(tomMTxt(x + 200, y + 30, C[0], 10.5, c402.tealInk, 'middle', '700'))
    g.push(tomMTxt(x + 34, y + 58, C[1], 9.8, c402.amber, 'start'))
    g.push(tomMTxt(x + 34, y + 80, C[2], 9.8, c402.teal, 'start'))
    // the mini pitch->profile check
    g.push(tomMTxt(x + 330, y + 58, '\u2713', 13, c402.teal, 'end', '700'))
    g.push(tomMTxt(x + 330, y + 80, 'tangency 0', 9, c402.mid, 'end'))
  })
  g.push(tomMTxt(400, 296, 'every drawn coordinate is engine truth \u2014 the drawing IS the verification', 10, c402.mid))
  g.push(tomMPill(400, 326, 'four stations, four exact lands: the profile honours the program because the engine computed it', 11.5))
  return tomMSvg(800, 352, 'The station fidelity deck: four cards at 0, 60, 120 and 210 degrees each listing the pitch radius, the profile read and the exact tangency check, demonstrating that every drawn coordinate is engine truth.', g)
}

export const lessonTom402: Lesson = {
  id: 'tom-cam-profile-construction',
  number: '4.2',
  title: 'Constructing the Cam Profile',
  concepts: [
    'inversion of the cam train',
    'pitch curve',
    'working profile',
    'roller envelope',
    'prime circle',
    'base circle',
    'trace point',
    'knife-edge and flat-face variants',
  ],
  objectives: [
    'State the inversion idea — fix the cam, swing the follower axis backwards through the cam angle — and explain why the pitch curve becomes a polar plot of the displacement diagram.',
    'Compute the trace point\u2019s radius r(\u03C6) = prime + s(\u03C6) at the register\u2019s 15-degree stations and quote the max 85 and min 55 as exact reads.',
    'Construct the working profile as the roller envelope: the polar tangent recipe, the inward normal, and the offset step equal to the roller radius.',
    'Prove the dwell-arc identity — on both dwell shelves the profile radius is 40 exactly, so the dwell arcs ARE the base circle — and verify the tangency witness at every station.',
    'Contrast the knife-edge, roller and flat-face variants and say precisely where the roller band lives in each.',
    'Run the five-move construction recipe as the exam craft, judging a drawn profile on station fidelity rather than beauty.',
  ],
  prerequisites: ['tom-cam-displacement-diagrams'],
  sources: ['khurmi-gupta-theory-of-machines-ch20-cams', 'metu-ocw-me301-cam-size'],
  blocks: [
    { kind: 'heading', text: 'From Contract to Steel — the Inversion' },
    { kind: 'para', text: 'Lesson 4.1 wrote the program: displacement s against cam angle \u03C6, priced under the chosen laws, stitched into the register\u2019s duty cycle. Nothing has touched steel yet. This lesson draws the machine that HONOURS the program, and its central idea is one kinematics already owns: inversion. Chapter 1 inverted the slider-crank to read its quick-return cousin; chapter 3 inverted the slotted lever to bring the Coriolis term forward. Here the trick is the same and the payoff is a drawing: FIX the cam (imagine it bolted to the paper), and swing the follower axis BACKWARDS through the cam angle. What was a moving pair becomes a static construction — at cam angle \u03C6 the axis has rotated by −\u03C6, and the roller centre sits along it at a distance we know exactly. Figure 1 draws the three landmark poses.' },
    { kind: 'para', text: 'The inversion arithmetic deserves its own slow sentence. At cam angle \u03C6 the follower axis has rotated −\u03C6 about the cam centre; the roller centre — the TRACE POINT of lesson 4.1\u2019s nomenclature — rides that axis at r(\u03C6) = prime + s(\u03C6), the prime circle plus the program\u2019s displacement. For OUR central follower the axis passes through the cam centre, so the trace point is simply the polar point (r(\u03C6), \u03C6): the pitch curve is a POLAR PLOT of the displacement diagram. Nothing more. The offset variant — the axis standing a distance e off the centre — gains an offset circle in the construction and a pressure-angle price in lesson 4.3; here we name it honestly and defer it, because its geometry earns its own lesson.' },
    { kind: 'figure', caption: 'Figure 1 — the inversion: the cam fixed at O, the follower axis swung backwards through \u03C6, roller circles of radius 15 seated at r(\u03C6) = 55 + s(\u03C6) on the 0°, 120° and 240° axes (radii 55, 85, 55).', svg: tomMF1() },
    { kind: 'para', text: 'The word PRIME deserves its own sentence because generations of students have misplaced it. The prime circle is not the base circle\u2019s synonym and not the pitch circle\u2019s cousin-by-accident: it is the pitch curve\u2019s OWN minimum circle, the trace point\u2019s closest approach to the cam centre. For the roller follower the prime circle is exactly one roller radius outside the base circle \u2014 55 against 40 here \u2014 because the roller centre rides one roller radius outside the contact surface. For the knife-edge follower the two circles coincide (the trace point IS the contact), and for the flat-face follower the prime circle loses its meaning entirely, since the flat face\u2019s contact point slides across the face rather than riding a fixed trace point. Holding the two circles apart is the construction\u2019s first discipline: every station transfer runs from the PRIME circle outward, every steel read lands on the BASE circle inward, and the roller radius is the constant that maps between the two worlds.' },
    { kind: 'heading', text: 'The Pitch Curve — the Program Made Round' },
    { kind: 'para', text: 'The register\u2019s program runs: SHM rise 120°, dwell 30°, uarm return 120°, dwell 90°. The trace point\u2019s radius at every 15-degree station is r(\u03C6) = 55 + s(\u03C6), and the engine has computed all twenty-four. On the rise: 55.0 at 0°, 56.1418070 at 15°, 59.3933983 at 30°, 64.2597485 at 45°, 70.0 at the 60° fingerprint, 75.7402515 at 75°, 80.6066017 at 90°, 83.8581930 at 105°, and the full 85.0 at 120°. The dwell shelf holds 85.0 through 135° and 150°. The return unwinds the uarm parabola: 84.0625 at 165°, 81.25 at 180°, 76.5625 at 195°, 70.0 at the 210° mirror, 63.4375 at 225°, 58.75 at 240°, 55.9375 at 255°, and 55.0 at 270°. The final dwell holds 55.0 to 360°. The max is 85 EXACT and the min is 55 EXACT — the shelves are the prime-circle arcs. Figure 2 draws the whole curve to scale with the radius table alongside.' },
    { kind: 'figure', caption: 'Figure 2 — the pitch curve to scale: the trace point sweeping 55 → 85 on the SHM rise, holding the 85 shelf, unwinding the uarm return to 55, with the full 15°-station radius table.', svg: tomMF2() },
    { kind: 'para', text: 'Read the curve as the displacement diagram wearing a different dress. The rise\u2019s cosine gentleness, the return\u2019s parabolic economy, the shelves\u2019 perfect stillness — every property lesson 4.1 priced is geometrically present: the nose flanks are steepest where the slope peaked (mid-leg), and the nose itself is the smooth arc the dwell shelf hands over. The trace point has done the first half of the construction\u2019s work: it has converted a time-program into a set of POINTS. What remains is to draw the curve the roller\u2019s rim will touch.' },
    { kind: 'para', text: 'The station transfer deserves one worked pass before the envelope machinery, because it is the move examiners watch closest. Take the register\u2019s 75\u00B0 station: the program\u2019s SHM census seats s = 20.7402515 mm there, so the trace point rides the swung axis at r = 55 + 20.7402515 = 75.7402515 mm \u2014 a quarter-turn of the cam, the follower three-quarters lifted. The 45\u00B0 station seats s = 9.2597485 and lands the trace point at 64.2597485 mm; the 105\u00B0 station seats s = 28.8581930 and lands at 83.8581930. Each swung axis carries exactly one number \u2014 the displacement diagram\u2019s value at that cam angle \u2014 and the twenty-four numbers assemble into the pitch curve\u2019s full 15\u00B0 skeleton. The rotation speed underneath is the carried \u03C9 = 20 rad s\u207B\u00B9, or 190.9859317 rpm: one revolution of the drawing is one revolution of the machine, and every station the drawing marks is a pose the steel will actually visit.' },
    { kind: 'heading', text: 'The Roller Envelope — Stepping Inward Along the Normal' },
    { kind: 'para', text: 'The working profile is the curve the roller\u2019s rim contacts — which means every roller circle, drawn at every station, must sit INSIDE the profile touching it. The construction is one repeated move: from each pitch point, step INWARD along the pitch curve\u2019s NORMAL by exactly the roller radius, 15 mm. The normal\u2019s direction comes from the polar tangent. For a polar curve r(\u03C6), the tangent direction at a station is (r\u2032cos \u03C6 − r sin \u03C6, r\u2032sin \u03C6 + r cos \u03C6), with r\u2032 = ds/d\u03C6 the slope lesson 4.1 priced; the normal is the tangent rotated 90°, taken INWARD — the side pointing back toward the cam centre. On the dwells r\u2032 = 0, the tangent is purely circumferential, and the inward normal passes straight through O — a geometric accident that becomes the lesson\u2019s cleanest witness in a moment. Figure 3 draws three stations\u2019 steps near the nose, normals in red, roller circles dashed.' },
    { kind: 'para', text: 'Why the normal rather than the radial line? Because the roller touches the profile PERPENDICULAR to the common surface — the contact normal is the pitch curve\u2019s normal, and the roller centre sits exactly one roller radius up that normal from the contact point. Stepping radially would place the contact point somewhere the surface does not bend toward the roller, and the drawn profile would bite the roller at some stations and gap at others. The whole difference between a working cam drawing and a pretty one is this: normals, not radial rays. The engine computed every station\u2019s profile point with the analytic normal recipe and verified the tangency — the distance from pitch point to profile point is 15 EXACT everywhere it checked (30°, 90°, 180°, 240°) and by construction everywhere else.' },
    { kind: 'figure', caption: 'Figure 3 — the roller envelope construction at three stations near the nose: the dashed roller circles, the inward normal arrows, and the polar tangent recipe; on the dwells the normal passes through O.', svg: tomMF3() },
    { kind: 'heading', text: 'The Worked Profile Reads — and the Dwell-Arc Identity' },
    { kind: 'para', text: 'Two station reads show the offset machinery earning its keep. At 15° the pitch point sits at r = 56.1418070 mm and the profile point lands at radius 41.3776986 — pulled in past the base circle\u2019s 40 by the rise\u2019s early lean, because the normal at that station is not radial yet. At 30° the pitch radius 59.3933983 maps to a profile radius of 45.0716604. Both numbers are engine truth to seven decimals. And then the identity: at 0°, at 285°, at 330° — every dwell station — the profile radius reads 40.0 EXACT, because the dwell\u2019s pitch arc is the prime circle, whose inward normal passes through O, so the step lands at 55 − 15 = 40 exactly. The DWELL ARCS ARE THE BASE CIRCLE. That sentence is the construction\u2019s certificate: the profile\u2019s minimum radius over the whole program is 40.0 EXACT, and the follower\u2019s rest position is the base circle the drawing started from.' },
    { kind: 'figure', caption: 'Figure 4 — the full working profile to scale: the teal profile over the base circle 40, the dashed prime circle 55 with the amber pitch curve outside the profile, the nose arrow reading 70 = base + stroke, and the profile\u2019s own ledger (min 40, max 70, the 15°/30° reads, tangency 0).', svg: tomMF4b() },
    { kind: 'para', text: 'The profile\u2019s maximum is the second exact read: 70.0 = base + stroke, the nose the rise climbs to and the return unwinds from. Note the elegant bookkeeping — the profile lives in the band [40, 70] while the pitch curve lives in [55, 85]: the whole 15 mm roller band rides between them at every station. The tangency witness makes the claim mechanical: pick any station, the distance from the roller centre (on the pitch curve) to the profile point is 15.0000000 — the engine checked four stations to machine precision and the construction guarantees the rest. Figure 5 magnifies the nose so the band is visible: the amber dashed pitch curve, the seated roller, the teal profile, the 15 mm arrow.' },
    { kind: 'figure', caption: 'Figure 5 — the 15 mm band at the nose, magnified: the pitch curve (dashed amber), the roller circle seated between the curves, the working profile (teal), and the five-move recipe panel.', svg: tomMF5() },
    { kind: 'heading', text: 'The Variants — Where the Band Lives' },
    { kind: 'para', text: 'The construction changes shape with the contact family, and the changes are worth naming precisely. The KNIFE-EDGE follower has no roller: its trace point IS the contact, so the profile IS the pitch curve — minimum radius 55, no band at all. The drawing is the simplest in the catalogue and the machine is the worst: a sliding point wears the profile exactly where the pressure angle is steep. The ROLLER follower (the register\u2019s pick) carries the 15 mm inward band — the price of rolling contact, and the cheapest line in its ledger. The FLAT-FACE follower inverts the band\u2019s direction: the face rides tangent to the profile from OUTSIDE, the contact point slides across the face as the cam turns, and the profile must be drawn so the tangent contact never runs off the face\u2019s edge — the profile\u2019s slope at contact is constrained, which is why flat-face cams run larger base circles. The OFFSET variant keeps the roller but moves the axis a distance e off centre: the construction gains an offset circle (the circle of radius e about O that the axis always touches), the station transfer runs along the tilted axis, and — lesson 4.3\u2019s bill — the pressure angle trades rise relief for return pain. Figure 6 strips the three variants side by side.' },
    { kind: 'figure', caption: 'Figure 6 — the variant strip: knife-edge (profile = pitch curve, min 55, rejected for wear), roller (the 15 mm inward band, the register\u2019s pick), flat-face (the tangent-riding face, the valve-train alternative).', svg: tomMF6() },
    { kind: 'para', text: 'One more class of read belongs in the drawer before the recipe: the profile\u2019s behaviour where the legs hand over to the dwells. At 120\u00B0 the SHM rise lands on the shelf with zero slope \u2014 the trace point arrives TANGENTIALLY at the 85 mm ring, and the profile\u2019s flank joins the nose without a kink. At 150\u00B0 the uarm return peels off the same shelf, also with zero slope, so the two flank families meet the shelf tangent from both sides. The consequence is a cam whose nose region is curvature-smooth at every junction \u2014 the four boundary stations (120\u00B0, 150\u00B0, 270\u00B0 and the rise\u2019s own start at 0\u00B0) are the profile\u2019s quietest corners, and their smoothness is not an accident but the zero-end-slope property of the chosen laws doing geometric work. A designer who stitched a uniform-velocity leg to a dwell would instead seat a corner there \u2014 the sharpest possible junction, a curvature spike the roller would feel as a tap every revolution.' },
    { kind: 'heading', text: 'The Five Moves — the Construction as Exam Craft' },
    { kind: 'para', text: 'The whole lesson compresses into five moves, and the exercise deck drills them in order. Move one: draw the base circle (40) and the prime circle (55) about the cam centre O. Move two: divide the cam angle at the working stations — 15° here — and swing each station\u2019s axis BACKWARDS from the program\u2019s angle convention. Move three: on each rotated axis, lay off the trace point at r(\u03C6) = 55 + s(\u03C6), the displacement diagram\u2019s value carried along the swung axis. Move four: draw the roller circle of radius 15 centred on each trace point. Move five: the working profile is the INNER ENVELOPE of all the roller circles — the smooth curve every roller touches from inside. On the dwells the envelope flattens onto the base circle\u2019s arcs; across the rise and return it climbs and descends with the normals\u2019 lean. A drawn profile is judged on station fidelity — the roller circles must sit EXACTLY tangent — and on smoothness of curvature, never on beauty.' },
    { kind: 'para', text: 'The scale-and-check discipline is the quiet difference between a drafted cam and a correct one. Every coordinate in this lesson\u2019s figures came from the engine\u2019s double-precision computation — the same pin_check register the whole chapter rides — so the drawing IS the verification: the tangency residuals read zero at the checked stations because the numbers were computed from the tangency condition, not fitted to it. In an exam room the same discipline runs by hand: divide finely enough (every 15° at minimum, every 5° across the nose flanks), transfer the stations honestly along the swung axes, and let the roller circles\u2019 tangency tell you whether the profile is true. The drawing\u2019s smoothness is the arithmetic\u2019s honesty made visible.' },
    { kind: 'para', text: 'The tangency witness also explains WHY the construction is called an envelope rather than a fit. An envelope is a curve that touches every member of a family at exactly one point while crossing none of them \u2014 and the roller family here has twenty-four members, one per station. If the drawn profile crossed any roller circle, that circle would poke through the steel: a real roller would collide with the cam instead of riding it. If it merely fit near the circles \u2014 a spline through approximate contact points \u2014 the tangency witness would fail by whatever error the fitting introduced, and the follower\u2019s displacement history would deviate from the program by the same error at that station. The envelope definition is what makes the construction exact rather than approximate: touch every circle once, cross none, and the kinematics is transported without loss. It is worth holding the two failure images together, because they name the two ways a hand-drawn profile goes wrong \u2014 collision (the curve crossing a roller) and infidelity (the curve missing the touch) \u2014 and both are visible on the drawing before any arithmetic is checked.' },
    { kind: 'para', text: 'A last drafting note belongs here because examiners ask it every year: why the displacement stations are laid out on the CAM (its angular divisions) rather than on a timeline. The cam is a spatial machine \u2014 its shaft turns uniformly, so angular position and time are proportional (t = \u03C6/\u03C9, the bridge lesson 4.1 built) \u2014 and the drawing freezes the machine at every angular pose, not at every clock tick. Marking the 15\u00B0 stations on the cam therefore marks EQUAL TIMES as well, since \u03C9 is constant; the follower\u2019s positions at those marks are the displacement diagram\u2019s ordinates, carried around the wheel. This is also why the same construction serves any speed: the profile is speed-blind. The \u03C9 in the price ledger scales the velocities and squares the accelerations, but the SHAPE \u2014 the steel \u2014 never changes with speed. A cam cut for one engine speed works at every speed; only the force bills and the pressure-angle margins move, which is exactly why this chapter ends with lesson 4.3\u2019s dials rather than the profile alone.' },
    { kind: 'heading', text: 'What the Profile Owes the Force Lesson' },
    { kind: 'para', text: 'The profile is drawn and verified — but a cam that honours its program can still JAM its follower. The contact force arrives along the profile\u2019s normal, and that normal leans off the follower axis by an angle that grows with the same ds/d\u03C6 slopes lesson 4.1 priced: lean too far and the axial component that lifts the follower shrinks while the side thrust that bends it in its guides grows. That lean is the PRESSURE ANGLE, lesson 4.3\u2019s subject — and the machinery this lesson built hands it over ready-made: the normals drawn at every station ARE the pressure-angle diagram, one angle-measure per station. The same construction also hands over the curvature the undercutting bar needs: the pitch curve\u2019s bending decides whether a big roller can ride the nose at all. The kinematics of the cam is nearly complete — one force lesson remains.' },
    { kind: 'table', caption: 'The construction\u2019s exact reads — every value engine-pinned (pin_check_tm4.py 113/113).', head: ['Station', 'Pitch radius r(\u03C6) (mm)', 'Profile radius (mm)', 'Witness'], rows: [
      ['0\u00B0 (rise start)', '55.0', '40.0', 'the dwell-arc identity'],
      ['15\u00B0', '56.1418070', '41.3776986', 'the normal\u2019s early lean'],
      ['30\u00B0', '59.3933983', '45.0716604', 'tangency 0 EXACT'],
      ['60\u00B0 (mid-leg)', '70.0', '\u2014', 'the slope peak on the nose flank'],
      ['120\u00B0 (rise end)', '85.0', '70.0', 'nose = base + stroke'],
      ['150\u00B0 (dwell end)', '85.0', '70.0', 'the shelf\u2019s far corner'],
      ['210\u00B0 (return mid)', '70.0', '\u2014', 'the uarm mirror of 60\u00B0'],
      ['270\u00B0 (return end)', '55.0', '40.0', 'the dwell-arc identity again'],
    ] },
    { kind: 'terms', items: [
      { term: 'Inversion', def: 'Fixing the cam and rotating the follower axis backwards through the cam angle, turning a moving pair into a static construction.' },
      { term: 'Pitch curve', def: 'The trace point\u2019s locus in the cam-fixed frame — a polar plot r(\u03C6) = prime + s(\u03C6) for a central roller follower.' },
      { term: 'Working profile', def: 'The cam surface the roller\u2019s rim contacts — the inner envelope of the roller circles, one roller radius inside the pitch curve along the normals.' },
      { term: 'Dwell-arc identity', def: 'On both dwell shelves the pitch arc is the prime circle, whose inward normal passes through the centre, so the profile radius is exactly prime minus roller = base circle.' },
      { term: 'Tangency witness', def: 'The machine-checked fact that the distance from roller centre to profile point equals the roller radius at every station — the profile is the envelope, not an approximation.' },
      { term: 'Offset circle', def: 'The circle of radius e about the cam centre that the offset follower\u2019s axis always touches; the offset construction\u2019s added landmark.' },
      { term: 'Five-move recipe', def: 'Base and prime circles; station division; trace-point transfer along the rotated axes; roller circles; the inner envelope.' },
      { term: 'Station fidelity', def: 'The judgement standard for a drawn profile: roller circles exactly tangent at every station, curvature smooth — never beauty.' },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The inversion draws the pitch curve as a polar plot. For the register\u2019s central follower, what exactly is plotted at cam angle \u03C6?',
        options: [
          'The radius prime − s(\u03C6), because the roller rides inside the profile',
          'The angle s(\u03C6)/prime in radians, converting displacement into angular measure',
          'The radius r(\u03C6) = prime + s(\u03C6) = 55 + s(\u03C6) — the prime circle plus the program\u2019s displacement',
          'The radius s(\u03C6) alone, with the centre shifted up by the prime circle',
          'The radius base + s(\u03C6) = 40 + s(\u03C6), because the profile is the trace point\u2019s locus',
        ], answer: 4,
        explain: 'The trace point (roller centre) rides the swung axis at prime + s(\u03C6): 55 plus the program displacement, sweeping 55 to 85. Option 1 flips the sign the roller band justifies; option 2 invents an angular conversion; option 4 confuses the PROFILE\u2019s base with the PITCH curve\u2019s prime; option 5 shifts the origin the construction never moves.' },
      { q: 'Why must the roller-radius step run along the pitch curve\u2019s NORMAL rather than along the radial line?',
        options: [
          'Because the normal is shorter, keeping the profile inside the base circle',
          'Because the normal passes through the cam centre at every station, keeping the band constant',
          'Because radial steps are hard to draw at 15\u00B0 station spacing',
          'Because the roller contacts the profile perpendicular to the common surface \u2014 the contact normal IS the pitch curve\u2019s normal, so the centre sits one roller radius up it',
          'Because the pressure angle is defined along the radial line, so the step must match it',
        ], answer: 3,
        explain: 'The contact geometry is perpendicular: rim touches surface along the common normal, and the roller centre is one roller radius up that normal from the contact point. Option 1 gets both facts wrong; option 3 is a drafting complaint; option 4 is FALSE generally \u2014 the normal passes through O only on the dwells (which is exactly the dwell-arc identity); option 5 confuses the pressure angle\u2019s definition with the envelope\u2019s construction.' },
      { q: 'The dwell-arc identity says the profile radius on both shelves is 40 EXACT. Which chain of reasoning proves it?',
        options: [
          'The dwell\u2019s tangent is radial, so the step doubles: 55 − 2\u00D715 = 25',
          's = 0 on the shelf, so the profile equals the prime circle minus the stroke: 55 − 15 = 40',
          'The base circle is defined as the profile\u2019s minimum, so the identity is true by definition at every station',
          'The roller cannot contact the prime circle, so the profile must drop by the stroke 30 \u2192 55 − 30 = 25 (the identity\u2019s true value)',
          's = 0 on the shelf, so the pitch radius is 55; the shelf arc\u2019s inward normal passes through O; stepping 15 lands at 55 − 15 = 40 = the base circle',
        ], answer: 4,
        explain: 'The chain is exactly three links: the shelf\u2019s pitch radius is the prime circle 55 (s = 0), the prime-circle arc\u2019s inward normal is radial (through O), and the step lands at 55 − 15 = 40, the base circle itself. Option 2 drops the normal-through-O link; option 3 swaps cause and definition; option 4 and 5 invent wrong step sizes.' },
      { q: 'On the register, the pitch curve\u2019s radius band is [55, 85]. What is the working profile\u2019s band, and why?',
        options: [
          '[40, 70] \u2014 the whole band steps inward by the roller radius 15 along the normals',
          '[55, 85] \u2014 the roller band does not change the extremes, only the shape between them',
          '[40, 85] \u2014 the minimum drops by the roller but the maximum keeps the stroke\u2019s full reach',
          '[25, 55] \u2014 the roller radius and the stroke both subtract',
          '[70, 100] \u2014 the roller band adds outward at every station',
        ], answer: 0,
        explain: 'Every profile point is its pitch point pulled inward 15 along the normal, so both extremes drop by 15: the min 40 (the dwell-arc identity) and the max 70 = base + stroke. Option 2 forgets the step applies everywhere; option 3 keeps the max un-stepped; option 4 double-subtracts the stroke; option 5 reverses the band\u2019s direction.' },
      { q: 'A classmate draws the register\u2019s profile through the roller-circle CENTRES instead of the rim tangencies. What machine do they have drawn?',
        options: [
          'The correct working profile \u2014 the centres lie on it by the tangency witness',
          'The base circle \u2014 the centres all project onto it on the dwells',
          'The pitch curve \u2014 the locus of the trace points, one roller radius OUTSIDE the true profile',
          'The flat-face variant\u2019s profile \u2014 the same curve serves both contact families',
          'Nothing well-defined \u2014 the centres do not lie on any smooth curve',
        ], answer: 2,
        explain: 'The roller CENTRES are the trace points, and their locus IS the pitch curve (55 to 85) \u2014 exactly one roller radius outside the working profile the rims touch. Option 1 confuses the tangency direction; option 3 overreads a dwell-station fact into a global one; option 4 invents an equivalence the variants section denies; option 5 forgets the pitch curve is the smoothest locus in the construction.' },
    ] },
    { kind: 'exercises', title: 'Practice — drawing the machine', sets: [
      { level: 'L1', questions: [
        { q: 'State the inversion idea in one sentence and explain why it turns the cam-follower pair into a static drawing.',
          solution: [
            'Split the statement into the fixing and the swinging.',
            'Take the fixing: hold the cam still in the drawing \u2014 bolted to the paper, its centre O fixed.',
            'Now the swinging: rotate the follower axis BACKWARDS through the cam angle \u03C6, undoing the rotation the cam would have made.',
            'Take the payoff: the roller centre lands at a known polar point (prime + s(\u03C6), \u03C6) \u2014 every pose of the moving pair becomes one point on one static sheet.',
            'Hence the one-sentence form: fix the cam, swing the axis backwards, and the motion history becomes a polar plot.',
          ], answer: 'Fix the cam, rotate the follower axis backwards through \u03C6, and each pose\u2019s roller centre lands at (55 + s(\u03C6), \u03C6) \u2014 a static polar construction.' },
        { q: 'Compute the trace point\u2019s radius at the 30\u00B0, 60\u00B0 and 210\u00B0 stations of the register\u2019s program.',
          solution: [
            'Split the read by the segment each station falls in.',
            'Take 30\u00B0: inside the SHM rise \u2014 s = 4.3933983, so r = 55 + 4.3933983 = 59.3933983 mm.',
            'Now 60\u00B0: the mid-leg fingerprint \u2014 s = 15.0, so r = 55 + 15 = 70.0 mm.',
            'Take 210\u00B0: the uarm return\u2019s mid \u2014 s = 30 \u2212 15 = 15.0, so r = 70.0 mm again.',
            'Hence the reads: 59.3933983, and the twice-seated 70.0 \u2014 the rise and return share the fingerprint radius.',
          ], answer: 'r(30\u00B0) = 59.3933983 mm; r(60\u00B0) = 70.0 mm; r(210\u00B0) = 70.0 mm.' },
        { q: 'Name the two circles the construction starts from and give their radii and roles on the register.',
          solution: [
            'Split the pair by what each circle bounds.',
            'Take the base circle: radius 40 mm, the smallest circle to the WORKING PROFILE \u2014 where the steel surface bottoms out.',
            'Now the prime circle: radius 55 mm, the smallest circle to the PITCH CURVE \u2014 where the roller CENTRE bottoms out.',
            'Take the bridge: 55 − 40 = 15 = the roller radius, the band that separates the two curves everywhere.',
            'Hence the roles: the base circle is the machine\u2019s steel floor; the prime circle is the trace point\u2019s floor.',
          ], answer: 'base circle 40 mm (to the profile, the steel floor); prime circle 55 mm (to the pitch curve, the trace point\u2019s floor); the 15 mm between them is the roller.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Run the five-move construction\u2019s station transfer for the 45\u00B0 station: state the swung-axis angle, the trace point\u2019s radius, and the roller circle\u2019s centre and radius.', figures: [{ caption: 'The contact ledger: knife-edge, roller and flat-face compared on contact, wear, side thrust, profile cost and the register\u2019s call.', svg: tomMS1() }], solution: [
            'Split the transfer into the swing, the radius and the roller.',
            'Take the swing: at cam angle 45\u00B0 the axis is drawn rotated backwards 45\u00B0 from the reference radial.',
            'Now the radius: s(45\u00B0) = 9.2597485 (the SHM census), so the trace point sits at r = 55 + 9.2597485 = 64.2597485 mm along the swung axis.',
            'Take the roller: a circle of radius 15 mm centred on that trace point \u2014 its centre IS the pitch curve\u2019s 45\u00B0 point.',
            'Now the profile: the rim of that circle, touched by the inner envelope \u2014 the profile point one roller radius inward along the pitch normal.',
            'Hence the 45\u00B0 transfer: axis swung \u221245\u00B0, centre at 64.2597485 mm, roller radius 15, profile touching the rim.',
          ], answer: 'axis swung \u221245\u00B0; trace point at 64.2597485 mm; roller circle radius 15 centred there; the profile touches its rim.' },
        { q: 'Verify the dwell-arc identity at the 300\u00B0 station by the three-link chain, and state what the follower is doing at that instant.',
          solution: [
            'Split the verification into the three links and the machine state.',
            'Take link one: 300\u00B0 is inside the bottom dwell, so s = 0 and the pitch radius is the prime circle, 55 mm.',
            'Now link two: on the shelf ds/d\u03C6 = 0, so the tangent is purely circumferential and the inward normal passes through the centre O.',
            'Take link three: stepping 15 mm inward along that radial normal lands at 55 − 15 = 40 mm exactly \u2014 the base circle.',
            'Now the machine state: the follower is at rest at its lowest position, held by whatever the duty requires \u2014 the profile\u2019s arc under it IS the base circle\u2019s arc.',
            'Hence the identity stands at 300\u00B0 exactly as at 0\u00B0, 285\u00B0 and 330\u00B0: the shelves are the base circle.',
          ], answer: 's(300\u00B0) = 0 \u2192 pitch 55; the normal passes through O; the step lands at 40 EXACT \u2014 the follower rests on the base-circle arc.' },
        { q: 'The profile\u2019s maximum radius is 70.0 and the pitch curve\u2019s is 85.0. Show both from the register\u2019s numbers and name the machine meaning of each.',
          solution: [
            'Split the pair into the pitch read and the profile read.',
            'Take the pitch maximum: on the top shelf s = 30, so r = 55 + 30 = 85.0 mm \u2014 the roller CENTRE\u2019s farthest reach.',
            'Now the profile maximum: the nose point one roller radius inward along the normal \u2014 85 − 15 = 70.0 mm = base + stroke.',
            'Take the meaning: 85 is where the trace point rides; 70 is where the STEEL reaches; the 15 between them is the roller\u2019s own body.',
            'Hence the two maxima name the two curves\u2019 jobs: the pitch curve carries the kinematics, the profile carries the contact.',
          ], answer: 'pitch max 85.0 (trace point on the shelf); profile max 70.0 (the steel nose = base + stroke); the 15 gap is the roller.' },
      ] },
      { level: 'L3', questions: [
        { q: 'At the 15\u00B0 station the pitch radius is 56.1418070 and the profile radius is 41.3776986. Explain why the profile read is NOT simply 56.1418070 − 15 = 41.1418070, and what the extra 0.2358916 measures.', figures: [{ caption: 'The station fidelity deck: four stations\u2019 pitch reads, profile reads and tangency checks, every coordinate engine truth.', svg: tomMS2() }], solution: [
          'Split the puzzle into the radial step and the true step.',
          'Take the naive subtraction: 56.1418070 − 15 = 41.1418070 would hold ONLY if the normal were radial.',
          'Now the truth: at 15\u00B0 the SHM slope ds/d\u03C6 = 22.5 sin(\u03C0\u00D715/120) = 8.6103764 mm rad\u207B\u00B9 is nonzero, so the normal leans off the radial line by \u03C8 with tan \u03C8 = r/r\u2032.',
          'Take the geometry: stepping 15 along the LEANING normal moves the point both inward and sideways; the radial distance covered is 15 cos(\u03B4) for the lean angle \u03B4 between normal and radius \u2014 less than 15 radially but accompanied by an angular shift.',
          'Now the read: the engine\u2019s profile radius 41.3776986 differs from the naive 41.1418070 by 0.2358916 mm \u2014 the lean\u2019s radial shadow, the price of the rise\u2019s early slope.',
          'Hence the lesson: radial subtraction is the construction\u2019s classic error; the normal, not the ray, owns the step.',
        ], answer: 'The step runs along the LEANING normal, not the radial line; the 0.2358916 mm gap is the lean\u2019s radial shadow at the 15° slope 8.6103764 mm rad\u207B\u00B9.' },
        { q: 'Sketch-read the four stations of the fidelity deck (0\u00B0, 60\u00B0, 120\u00B0, 210\u00B0): give each station\u2019s pitch radius and its profile radius where the deck pins one, and name the witness each card carries.',
          solution: [
            'Split the deck by its four cards.',
            'Take 0\u00B0: pitch 55.0, profile 40.0 \u2014 the dwell-arc identity is the card\u2019s witness.',
            'Now 60\u00B0: pitch 70.0; the card\u2019s profile read comes via the 15 mm step along the leaning normal, and the tangency-0 witness carries it.',
            'Take 120\u00B0: pitch 85.0, profile 70.0 \u2014 nose = base + stroke, the maximum\u2019s witness.',
            'Now 210\u00B0: pitch 70.0, the uarm mirror of 60\u00B0 \u2014 tangency 0 again.',
            'Hence the deck\u2019s summary: two exact profile lands (40, 70) flanking two leaning-normal reads, all four cards sealed by the tangency witness.',
          ], answer: '0\u00B0: 55.0/40.0 (dwell-arc identity); 60\u00B0: 70.0/step read (tangency 0); 120\u00B0: 85.0/70.0 (nose = base + stroke); 210\u00B0: 70.0/step read (tangency 0).' },
      ] },
      { level: 'L4', questions: [
        { q: 'A colleague doubles the roller radius to 30 mm on the same program. State the new profile band, the new dwell-arc read, and the design question this change forces.',
          solution: [
            'Split the change into the band shift and the forced question.',
            'Take the new band: every step doubles to 30 along the same normals, so the profile band drops to [55 − 30, 85 − 30] = [25, 55].',
            'Now the dwell-arc read: 55 − 30 = 25 mm \u2014 the shelves now seat on a 25 mm circle, no longer the drawn base circle.',
            'Take the forced question: the base circle must be REDEFINED to 25, or the prime circle redefined to 70 \u2014 and the pressure angle\u2019s denominator (lesson 4.3\u2019s r = prime + s) grows by 15, which RELIEVES the pressure angle.',
            'Check the honest cost: a bigger roller also raises the undercutting risk at the nose (the curvature lesson 4.3 prices) and adds reciprocating mass.',
            'Hence the verdict: the roller\u2019s radius is a lever with three hands \u2014 profile band, base-circle definition, and the force/curvature pair lesson 4.3 prices.',
          ], answer: 'New band [25, 55]; the dwell arcs seat on a 25 mm circle (the base circle redefines); the lever also relieves the pressure angle but raises the undercut risk \u2014 lesson 4.3\u2019s pair.' },
        { q: 'The knife-edge variant\u2019s profile IS the pitch curve. On the register, state its radius band and its dwell-arc read, and explain the one geometric simplification and the one mechanical disqualification.',
          solution: [
            'Split the variant into its geometry and its mechanics.',
            'Take the geometry: with no roller, the trace point IS the contact, so the profile equals the pitch curve \u2014 band [55, 85], and the dwell arcs seat at 55.',
            'Now the simplification: the construction loses its hardest move (the normal-offset envelope) \u2014 the drawing is one curve, not two.',
            'Take the disqualification: a sliding POINT contact concentrates the whole contact force on zero area \u2014 adhesive wear with no oil film, wearing the profile fastest exactly where the pressure angle is steepest.',
            'Check the honest niche: knife-edge cams survive as measuring instruments and teaching drawings, not as machine members.',
            'Hence the verdict: the band [55, 85] and the 55 shelf are the simplification\u2019s receipt; point wear is the disqualification.',
          ], answer: 'Band [55, 85], shelves at 55; the simplification is the vanishing envelope move; the disqualification is sliding point-contact wear.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Argue for or against: "a drawn cam profile is judged on beauty." Ground the verdict in the tangency witness and the station-fidelity standard.',
          solution: [
            'Split the claim into what beauty can and cannot certify.',
            'Take what a smooth, beautiful curve CAN mislead about: a hand-faired profile can look right while its roller circles sit half a millimetre off tangency at the nose flanks \u2014 a kinematic error invisible to the eye.',
            'Now what the standards certify: station fidelity (each roller circle exactly tangent, stations transferred honestly along the swung axes) and curvature smoothness (no kinks where the envelope changes direction) \u2014 both are ARITHMETIC claims, checked by compass and calculation.',
            'Take the register\u2019s own practice: every coordinate was engine-computed and the tangency residuals read zero at the checked stations \u2014 the drawing is the verification, not an aesthetic.',
            'Hence the verdict: against, emphatically \u2014 a profile is judged on station fidelity and curvature truth; beauty is what correct arithmetic happens to look like.',
          ], answer: 'Against: the tangency witness and station fidelity are arithmetic claims a beautiful curve can silently violate; beauty is the by-product, not the test.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Design read: the register\u2019s cam must be re-cut with the SAME program but a prime circle of 70 (base 55 with the roller still 15). Without recomputing stations, state the new pitch band, the new profile band, and the one number every station read shifts by \u2014 then name the lesson-4.3 consequence this purchase is really about.',
          solution: [
            'Split the redesign into the band shifts and the true motive.',
            'Take the pitch band: every station radius lifts by 70 − 55 = 15, so [55, 85] becomes [70, 100].',
            'Now the profile band: the 15 mm roller step is unchanged, so [40, 70] lifts to [55, 85] \u2014 every station read shifts by exactly +15 mm.',
            'Take the dwell-arc read: 70 − 15 = 55 \u2014 the shelves now seat on a 55 mm circle (the new base).',
            'Now the motive: the pressure angle\u2019s denominator r = prime + s grows by 15 at every station \u2014 tan \u03B1 = |ds/d\u03C6|/r FALLS across the program \u2014 the redesign is really a pressure-angle purchase.',
            'Hence the verdict: one number (+15) moves every read; the buyer will price the bill in lesson 4.3\u2019s force geometry, where the same +15 appears in every denominator.',
          ], answer: 'Pitch band [70, 100], profile band [55, 85], every read +15 mm, dwell shelves seat at 55; the purchase is the pressure-angle relief (every denominator +15) that lesson 4.3 prices.' },
      ] },
    ] },
  ],
}



// seat 4.3 (tom403), ENG RUN 44 — theory-of-machines ch.4 'Cams and
// Followers', the whole-chapter close. Orchestrator direct-write on the
// banked spec (spec-tom403.md) after the wave died empty (3 launches —
// the RUN 41/42/43 degraded-gateway law, 4th cycle). Every number rides
// scripts/pin_check_tm4.py 113/113 ALL GREEN (the C3 census: the two-road
// pressure angles, the sizing and offset levers, the curvature ledger,
// the stressed undercutter), SOURCE_LOG key eng-tm-ch04-ground. Helper
// family tomN (c403, f403). STUDY-NEVER-REPRODUCE absolute.

// ------------------------------------------------------------------
// helper family tomN — palette c403, font f403 (seat 4.3 only)
// ------------------------------------------------------------------
const c403 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f403 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomNSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomNTxt = (x: number, y: number, s: string, size = 13, color = c403.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f403}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomNLine = (x1: number, y1: number, x2: number, y2: number, color = c403.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomNRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomNCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomNDot = (x: number, y: number, color = c403.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomNPoly = (pts: [number, number][], color = c403.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomNArrow = (x1: number, y1: number, x2: number, y2: number, color = c403.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomNLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomNBadge = (cx: number, cy: number, label: string): string =>
  tomNCirc(cx, cy, 11, c403.panel, c403.ink, 1.5) + tomNTxt(cx, cy + 3.5, label, 10.5, c403.ink, 'middle', '700')
const tomNPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c403.panel}" stroke="${c403.ink}" stroke-width="1.5"/>` + tomNTxt(cx, y + size + 4, s, size, c403.ink, 'middle', '700')
}
const tomNHalo = (x: number, y: number, s: string, size = 13, color = c403.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f403}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// the VALVE-CAM register + the analytic machinery (pin_check_tm4 truth)
const S403 = 30.0
const RR403 = 15.0
const RB403 = 40.0
const RP403 = 55.0
const BETA403 = (2 * Math.PI) / 3
const sShm3 = (phiDeg: number): number => (S403 / 2) * (1 - Math.cos((Math.PI * phiDeg) / 120))
const sUarm3 = (phiDeg: number): number => { const x = phiDeg / 120; return x <= 0.5 ? 2 * S403 * x * x : S403 - 2 * S403 * (1 - x) ** 2 }
const progS3 = (deg: number): number => (deg <= 120 ? sShm3(deg) : deg <= 150 ? S403 : deg <= 270 ? S403 - sUarm3(deg - 150) : 0)
const dsShm3 = (phiDeg: number): number => (Math.PI * S403 / (2 * BETA403)) * Math.sin((Math.PI * phiDeg) / 120)
const dsUarm3 = (phiDeg: number): number => { const x = phiDeg / 120; return x <= 0.5 ? 4 * S403 * x / BETA403 : 4 * S403 * (1 - x) / BETA403 }
const d2sShm3 = (phiDeg: number): number => ((Math.PI ** 2 * S403) / (2 * BETA403 ** 2)) * Math.cos((Math.PI * phiDeg) / 120)
const d2sUarm3 = (phiDeg: number): number => (phiDeg / 120 <= 0.5 ? 1 : -1) * 4 * S403 / BETA403 ** 2
const progDs3 = (deg: number): number => (deg <= 120 ? dsShm3(deg) : deg <= 150 ? 0 : deg <= 270 ? -dsUarm3(deg - 150) : 0)
const progD2s3 = (deg: number): number => (deg <= 120 ? d2sShm3(deg) : deg <= 150 ? 0 : deg <= 270 ? -d2sUarm3(deg - 150) : 0)

// ------------------------------------------------------------------
// body figure 1 — the pressure-angle anatomy
// ------------------------------------------------------------------
const tomNF1 = (): string => {
  const g: string[] = []
  g.push(tomNTxt(400, 22, 'THE PRESSURE ANGLE — WHERE THE CONTACT FORCE LEANS', 11.5, c403.ink))
  // the cam centre O, the follower axis at 60 deg (the SHM peak), the
  // pitch point and the normal
  const cx = 190, cy = 250, sc = 1.9
  const a = (Math.PI / 180) * 60
  const r = RP403 + sShm3(60)
  const px = cx + r * sc * Math.cos(a)
  const py = cy - r * sc * Math.sin(a)
  g.push(tomNCirc(cx, cy, RB403 * sc, c403.panel, c403.mid, 1.6))
  g.push(tomNDot(cx, cy, c403.ink, 4))
  g.push(tomNTxt(cx - 14, cy + 16, 'O', 11, c403.ink))
  g.push(tomNLine(cx, cy, px, py, c403.orange, 2.4))
  g.push(tomNDot(px, py, c403.amber, 4))
  tomMHaloN(g, px + 12, py - 6, 'pitch point, r = 70', 9.8, c403.amber)
  // the follower axis (the radial direction, extended)
  g.push(tomNArrow(px, py, cx + (r + 44) * sc * Math.cos(a), cy - (r + 44) * sc * Math.sin(a), c403.orange, 2.2))
  g.push(tomNHalo(cx + (r + 30) * sc * Math.cos(a) + 8, cy - (r + 30) * sc * Math.sin(a) + 14, 'follower axis', 9.8, c403.orange, 'start'))
  // the contact normal, leaning off the axis by alpha
  const lean = (17.8188889 * Math.PI) / 180
  const nx = px + 120 * Math.cos(a - lean + Math.PI)
  const ny = py - 120 * Math.sin(a - lean + Math.PI)
  g.push(tomNArrow(px, py, nx, ny, c403.red, 2.6))
  g.push(tomNHalo(nx - 10, ny + 16, 'the contact normal', 9.8, c403.red, 'end'))
  // the angle arc between the axis and the normal
  const arc: [number, number][] = []
  for (let t = 0; t <= lean + 0.02; t += 0.03) {
    arc.push([px + 52 * Math.cos(a + Math.PI - t), py - 52 * Math.sin(a + Math.PI - t)])
  }
  g.push(tomNPoly(arc, c403.red, 1.8))
  g.push(tomNHalo(px - 62, py + 34, '\u03B1 = 17.8188889\u00B0', 10.5, c403.red))
  // the force split panel
  g.push(tomNRect(430, 60, 350, 210, c403.white, c403.sep, 1.5, 8))
  g.push(tomNTxt(605, 84, 'WHAT THE LEAN COSTS', 10.5, c403.tealInk, 'middle', '700'))
  g.push(tomNRect(446, 100, 318, 30, c403.panel, c403.ink, 1.4, 5))
  g.push(tomNTxt(605, 120, 'axial lift component \u221D cos \u03B1', 10.5, c403.teal, 'middle', '700'))
  g.push(tomNRect(446, 138, 318, 30, c403.panel, c403.red, 1.4, 5))
  g.push(tomNTxt(605, 158, 'side thrust \u221D sin \u03B1 (bends the follower in its guides)', 9.6, c403.red, 'middle', '700'))
  const rows: string[] = [
    'tan \u03B1 = |ds/d\u03C6| / r   (the inline law)',
    'the numerator: the slope 4.1 priced',
    'the denominator: the radius 4.2 drew',
    'at the pose drawn: 22.5 / 70',
  ]
  rows.forEach((L, i) => g.push(tomNTxt(446, 196 + i * 17, L, 9.8, c403.ink, 'start')))
  g.push(tomNPill(400, 300, 'too large \u03B1 and a reciprocating follower JAMS in its bearings \u2014 the force dial of the whole chapter', 11.5))
  return tomNSvg(800, 326, 'The pressure angle anatomy at the 60 degree pose: the radial follower axis, the contact normal leaning off it by alpha, the alpha arc reading 17.8188889 degrees, and the cost panel splitting the contact force into the axial lift component proportional to cos alpha and the side thrust proportional to sin alpha, with the inline law tan alpha equals the slope over the radius.', g)
}

// halo helper used inside figure 1 (keeps the label on the canvas)
function tomMHaloN(g: string[], x: number, y: number, s: string, size: number, color: string): void {
  g.push(`<text x="${x}" y="${y}" font-family="'Segoe UI', 'Helvetica Neue', Arial, sans-serif" font-size="${size}" fill="${color}" text-anchor="start" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`)
}

// ------------------------------------------------------------------
// body figure 2 — the alpha census over the program
// ------------------------------------------------------------------
const tomNF2 = (): string => {
  const g: string[] = []
  g.push(tomNTxt(400, 22, 'THE \u03B1 CENSUS — PRESSURE ANGLE ACROSS THE PROGRAM', 11.5, c403.ink))
  const x0 = 96, x1 = 712, y0 = 262
  const px = (deg: number): number => x0 + ((x1 - x0) * deg) / 360
  const py = (al: number): number => y0 - ((al / 30) * 180)
  g.push(tomNArrow(x0 - 14, y0 + 4, x0 - 14, 62, c403.mid, 1.8))
  g.push(tomNArrow(x0 - 4, y0, x1 + 22, y0, c403.mid, 1.8))
  g.push(tomNTxt(x0 - 24, 74, 'deg', 10, c403.mid, 'end'))
  g.push(tomNTxt(x1 + 24, y0 + 4, 'cam angle', 10, c403.mid, 'end'))
  for (let d = 0; d <= 360; d += 60) {
    g.push(tomNLine(px(d), y0, px(d), y0 + 4, c403.sep, 1.4))
    g.push(tomNTxt(px(d), y0 + 16, String(d), 9.5, c403.mid))
  }
  for (const al of [10, 20, 30]) {
    g.push(tomNLine(x0 - 4, py(al), x1, py(al), c403.sep, 1, '3 4'))
    g.push(tomNHalo(x0 + 6, py(al) - 4, al + '\u00B0', 9.5, c403.mid, 'start'))
  }
  // the 30-degree practice bar
  g.push(tomNLine(x0 - 4, py(30), x1, py(30), c403.red, 2, '8 5'))
  g.push(tomNHalo(x1 - 8, py(30) - 7, 'the 30\u00B0 practice bar', 9.8, c403.red, 'end'))
  // the SHM rise alpha curve
  const rise: [number, number][] = []
  for (let d = 0; d <= 120; d += 3) rise.push([px(d), py((Math.atan2(Math.abs(dsShm3(d)), RP403 + sShm3(d)) * 180) / Math.PI)])
  g.push(tomNPoly(rise, c403.teal, 2.8))
  // the uarm return alpha curve
  const ret: [number, number][] = []
  for (let d = 150; d <= 270; d += 3) ret.push([px(d), py((Math.atan2(Math.abs(progDs3(d)), RP403 + progS3(d)) * 180) / Math.PI)])
  g.push(tomNPoly(ret, c403.amber, 2.8))
  tomLDotN(g, px(60), py(17.8188889), c403.teal)
  g.push(tomNHalo(px(60), py(17.8188889) - 10, 'SHM peak 17.8188889\u00B0', 9.8, c403.teal))
  tomLDotN(g, px(210), py(22.2571049), c403.amber)
  g.push(tomNHalo(px(210) + 6, py(22.2571049) - 10, 'uarm peak 22.2571049\u00B0', 9.8, c403.amber, 'start'))
  g.push(tomNHalo(px(150) - 4, py(0.32) - 10, 'return starts flat (slope ramps from zero)', 9.5, c403.mid, 'end'))
  g.push(tomNPill(400, 312, 'both peaks seat mid-leg \u2014 the slope peaks over the same 70 mm radius; the whole-program max is 22.2571049\u00B0', 11.5))
  return tomNSvg(800, 338, 'The pressure angle census across the program: the SHM rise curve peaking at 17.8188889 degrees at 60 degrees of cam angle, the uarm return curve peaking at 22.2571049 degrees at 210 degrees, the 30 degree practice bar above both, and the return starting flat because the uarm slope ramps from zero.', g)
}

function tomLDotN(g: string[], x: number, y: number, color: string): void {
  g.push(`<circle cx="${x}" cy="${y}" r="4.5" fill="${color}"/>`)
}

// ------------------------------------------------------------------
// body figure 3 — the base-circle sizing lever
// ------------------------------------------------------------------
const tomNF3 = (): string => {
  const g: string[] = []
  g.push(tomNTxt(400, 22, 'THE SIZING LEVER — \u03B1_max FALLS AS THE PRIME CIRCLE GROWS', 11.5, c403.ink))
  const x0 = 110, x1 = 700, y0 = 268
  const px = (rp: number): number => x0 + ((x1 - x0) * (rp - 40)) / 70
  const py = (al: number): number => y0 - ((al / 40) * 190)
  g.push(tomNArrow(x0 - 14, y0 + 4, x0 - 14, 66, c403.mid, 1.8))
  g.push(tomNArrow(x0 - 4, y0, x1 + 22, y0, c403.mid, 1.8))
  g.push(tomNTxt(x0 - 24, 78, 'deg', 10, c403.mid, 'end'))
  g.push(tomNTxt(x1 + 26, y0 + 4, 'prime radius, mm', 10, c403.mid, 'end'))
  for (const rp of [40, 50, 60, 70, 80, 90, 100]) {
    g.push(tomNLine(px(rp), y0, px(rp), y0 + 4, c403.sep, 1.3))
    g.push(tomNTxt(px(rp), y0 + 16, String(rp), 9.5, c403.mid))
  }
  // alpha_max = atan(28.6478898 / rp) for the uarm leg
  const curve: [number, number][] = []
  for (let rp = 40; rp <= 105; rp += 1) {
    const al = (Math.atan2(28.6478898, rp) * 180) / Math.PI
    curve.push([px(rp), py(al)])
  }
  g.push(tomNPoly(curve, c403.amber, 2.8))
  // the 30-degree bar
  g.push(tomNLine(x0 - 4, py(30), x1, py(30), c403.red, 2, '8 5'))
  g.push(tomNHalo(x1 - 6, py(30) - 7, 'the 30\u00B0 bar', 9.8, c403.red, 'end'))
  // our register point
  tomLDotN(g, px(55), py(22.2571049), c403.teal)
  g.push(tomNHalo(px(55), py(22.2571049) + 18, 'our prime 55: 22.2571049\u00B0 \u2014 passes', 9.8, c403.teal))
  // the required point
  tomLDotN(g, px(49.6196006), py(30), c403.red)
  g.push(tomNHalo(px(49.6196006) + 6, py(30) + 16, 'the requirement: prime 49.6196006 mm', 9.8, c403.red, 'start'))
  // the stressed point
  tomLDotN(g, px(45), py(32.4816366), c403.red)
  g.push(tomNHalo(px(45) - 4, py(32.4816366) - 8, 'prime 45: 32.4816366\u00B0 \u2014 VIOLATES', 9.8, c403.red, 'end'))
  g.push(tomNPill(400, 314, 'base \u2265 49.6196006 \u2212 15 = 34.6196006 mm seats the uarm leg under the bar \u2014 our 40 mm passes with margin', 11.5))
  return tomNSvg(800, 340, 'The sizing lever: the uarm leg peak pressure angle falling as the prime radius grows, the 30 degree practice bar, our register point at prime 55 seating 22.2571049 degrees, the exact requirement prime 49.6196006 millimetres, and the stressed prime 45 violating at 32.4816366 degrees.', g)
}

// ------------------------------------------------------------------
// body figure 4 — the offset trade strip
// ------------------------------------------------------------------
const tomNF4 = (): string => {
  const g: string[] = []
  g.push(tomNTxt(400, 22, 'THE OFFSET LEVER — RISE RELIEF BOUGHT WITH RETURN PAIN', 11.5, c403.ink))
  const bars: [string, number, number, string][] = [
    ['SHM rise', 17.8188889, 6.3488562, c403.teal],
    ['uarm return', 22.2571049, 32.7281997, c403.amber],
  ]
  const bx = 150, bw = 150, gap = 90, y0 = 250, scale = 5.2
  g.push(tomNArrow(bx - 30, y0 + 2, bx - 30, 60, c403.mid, 1.8))
  g.push(tomNTxt(bx - 38, 72, 'deg', 10, c403.mid, 'end'))
  bars.forEach((B, i) => {
    const x = bx + i * (bw + gap)
    const h1 = B[1] * scale
    const h2 = B[2] * scale
    g.push(tomNRect(x, y0 - h1, bw / 2 - 6, h1, B[3], '', 0, 4))
    g.push(tomNTxt(x + bw / 4, y0 - h1 - 8, B[1].toFixed(4), 10, c403.ink, 'middle', '700'))
    g.push(tomNRect(x + bw / 2 + 6, y0 - h2, bw / 2 - 6, h2, c403.orange, '', 0, 4))
    g.push(tomNTxt(x + (3 * bw) / 4, y0 - h2 - 8, B[2].toFixed(4), 10, c403.ink, 'middle', '700'))
    g.push(tomNTxt(x + bw / 2, y0 + 18, B[0], 11, c403.tealInk, 'middle', '700'))
    g.push(tomNTxt(x + bw / 4, y0 + 34, 'inline', 9, c403.mid))
    g.push(tomNTxt(x + (3 * bw) / 4, y0 + 34, 'offset e = 15', 9, c403.orange))
  })
  g.push(tomNLine(bx - 12, y0, bx + 2 * (bw + gap) - gap + bw + 20, y0, c403.mid, 1.8))
  g.push(tomNHalo(bx + bw + gap / 2 + 8, 108, 'the trade: \u221211.47\u00B0 on the rise,', 9.8, c403.orange, 'start'))
  g.push(tomNHalo(bx + bw + gap / 2 + 8, 126, '+10.47\u00B1 on the return \u2014 never free', 9.8, c403.orange, 'start'))
  g.push(tomNTxt(400, 316, 'd\u2080 = \u221A(55\u00B2 \u2212 15\u00B2) = 52.9150262 mm; the numerator gains or loses the e term by leg direction', 10, c403.mid))
  g.push(tomNPill(400, 344, 'rise \u03B1_max 17.8188889 \u2192 6.3488562\u00B0 | return \u03B1_max 22.2571049 \u2192 32.7281997\u00B0 \u2014 the honest bill', 11.5))
  return tomNSvg(800, 370, 'The offset trade strip: two bar pairs comparing inline and offset pressure-angle maxima, the SHM rise falling from 17.8188889 to 6.3488562 degrees while the uarm return rises from 22.2571049 to 32.7281997 degrees, with the axis-distance note d0 equals the square root of 55 squared minus 15 squared.', g)
}

// ------------------------------------------------------------------
// body figure 5 — the curvature census
// ------------------------------------------------------------------
const tomNF5 = (): string => {
  const g: string[] = []
  g.push(tomNTxt(400, 22, 'THE CURVATURE CENSUS — \u03C1_pitch ACROSS THE PROGRAM', 11.5, c403.ink))
  const x0 = 96, x1 = 712, y0 = 262
  const px = (deg: number): number => x0 + ((x1 - x0) * deg) / 360
  const py = (rho: number): number => y0 - ((rho / 160) * 180)
  g.push(tomNArrow(x0 - 14, y0 + 4, x0 - 14, 62, c403.mid, 1.8))
  g.push(tomNArrow(x0 - 4, y0, x1 + 22, y0, c403.mid, 1.8))
  for (const rl of [50, 100, 150]) {
    g.push(tomNLine(x0 - 4, py(rl), x1, py(rl), c403.sep, 1, '3 4'))
    g.push(tomNHalo(x0 + 6, py(rl) - 4, String(rl), 9.5, c403.mid, 'start'))
  }
  // the roller bar at 15
  g.push(tomNLine(x0 - 4, py(15), x1, py(15), c403.red, 2.2))
  g.push(tomNHalo(x1 - 6, py(15) - 7, 'the roller radius 15 — the undercutting bar', 9.8, c403.red, 'end'))
  const curve: [number, number][] = []
  for (let d = 0; d <= 360; d += 2) {
    const r = RP403 + progS3(d)
    const r1 = progDs3(d)
    const r2 = progD2s3(d)
    const rho = (r * r + r1 * r1) ** 1.5 / (r * r + 2 * r1 * r1 - r * r2)
    curve.push([px(d), py(rho)])
  }
  g.push(tomNPoly(curve, c403.teal, 2.6))
  tomLDotN(g, px(0), py(142.3529412), c403.orange)
  g.push(tomNHalo(px(0) + 10, py(142.3529412) - 4, '\u03C1(0\u00B0) = 142.3529412', 9.5, c403.orange, 'start'))
  tomLDotN(g, px(210), py(51.1669797), c403.red)
  g.push(tomNHalo(px(210) + 6, py(51.1669797) - 10, '\u03C1_min 51.1669797 at 210\u00B0', 9.5, c403.red, 'start'))
  g.push(tomNHalo(px(300), py(55) - 10, 'dwell arcs: \u03C1 = the radius itself (55)', 9.5, c403.mid))
  g.push(tomNPill(400, 312, 'the margin: 51.1669797 \u2212 15 = 36.1669797 mm of safety \u2014 the register rides the nose without gouging', 11.5))
  return tomNSvg(800, 338, 'The pitch curvature census across the program: rho starting at 142.3529412 at the rise start, dipping to the program minimum 51.1669797 at the 210 degree return mid-leg, holding 55 on the dwell arcs, all far above the roller radius bar of 15 that marks the undercutting condition.', g)
}

// ------------------------------------------------------------------
// body figure 6 — the stressed failure figure
// ------------------------------------------------------------------
const tomNF6 = (): string => {
  const g: string[] = []
  g.push(tomNTxt(400, 22, 'THE STRESSED VARIANT — WHEN THE CURVATURE BET RAYS YOU', 11.5, c403.ink))
  // the stressed rho curve: prime 35, S 45, SHM 90 deg leg
  const BETA = Math.PI / 2
  const S2 = 45.0
  const rp0 = 35.0
  const rhoAt = (x: number): number => {
    const r = rp0 + (S2 / 2) * (1 - Math.cos(Math.PI * x))
    const r1 = ((Math.PI * S2) / (2 * BETA)) * Math.sin(Math.PI * x)
    const r2 = ((Math.PI ** 2 * S2) / (2 * BETA ** 2)) * Math.cos(Math.PI * x)
    const den = r * r + 2 * r1 * r1 - r * r2
    if (den <= 0) return NaN
    return (r * r + r1 * r1) ** 1.5 / den
  }
  const x0 = 96, x1 = 560, y0 = 240
  const px = (x: number): number => x0 + ((x1 - x0) * x)
  const py = (rho: number): number => y0 - ((rho / 260) * 150)
  g.push(tomNArrow(x0 - 14, y0 + 4, x0 - 14, 66, c403.mid, 1.8))
  g.push(tomNArrow(x0 - 4, y0, x1 + 20, y0, c403.mid, 1.8))
  g.push(tomNTxt(x1 + 24, y0 + 4, 'x = \u03C6/\u03B2', 10, c403.mid, 'end'))
  for (const rl of [-50, 0, 100, 200]) {
    g.push(tomNLine(x0 - 4, py(rl), x1, py(rl), c403.sep, 1, '3 4'))
    g.push(tomNHalo(x0 + 4, py(rl) - 3, String(rl), 9.5, c403.mid, 'start'))
  }
  // the curve with the sign-flip break
  let seg: [number, number][] = []
  let broken = false
  for (let i = 0; i <= 400; i++) {
    const x = i / 400
    const rho = rhoAt(x)
    if (Number.isNaN(rho)) {
      if (seg.length > 1) g.push(tomNPoly(seg, c403.amber, 2.6))
      seg = []
      broken = true
    } else {
      seg.push([px(x), py(rho)])
    }
  }
  if (seg.length > 1) g.push(tomNPoly(seg, c403.amber, 2.6))
  if (broken) {
    g.push(tomNLine(px(0.185), py(-60), px(0.205), py(220), c403.red, 2, '4 3'))
    g.push(tomNHalo(px(0.1956) + 8, py(210), '\u03C1 runs through \u00B1\u221E at x = 0.1956065', 9.5, c403.red, 'start'))
    g.push(tomNHalo(px(0.05), py(-40), 'NEGATIVE \u03C1 = a cusp \u2014 \u03C1(0) = \u221222.2727273', 9.5, c403.red, 'start'))
  }
  // the roller bar at 15
  g.push(tomNLine(x0 - 4, py(15), x1, py(15), c403.teal, 2))
  g.push(tomNHalo(x1 - 4, py(15) - 7, 'the roller 15 — the bar', 9.5, c403.teal, 'end'))
  // the verdict panel
  g.push(tomNRect(586, 62, 198, 220, c403.white, c403.sep, 1.5, 8))
  g.push(tomNTxt(685, 86, 'THE STRESSED LEDGER', 10.5, c403.tealInk, 'middle', '700'))
  const rows: string[] = ['prime 35 (base 20)', 'lift 45, leg 90\u00B0', 'r\u2033(0) = 90 EXACT', '\u03C1(0) = \u221222.2727273', 'zero crossing x = 0.1956065', 'undercut: 19.70075 % of the leg', 'fix: prime \u2265 90.5 mm']
  rows.forEach((L, i) => g.push(tomNTxt(600, 110 + i * 22, L, 9.4, i >= 4 ? c403.red : c403.ink, 'start')))
  g.push(tomNPill(400, 288, 'the undercutting condition: \u03C1_pitch < r_roller \u2014 the roller cannot ride the curve without gouging the profile', 11.5))
  return tomNSvg(800, 314, 'The stressed variant failure: the pitch curvature of a prime 35 lift 45 90 degree SHM leg starting negative at minus 22.2727273, running through infinity at the x equals 0.1956065 sign flip, undercutting 19.7 percent of the leg against the roller bar of 15, with the fix prime 90.5 millimetres in the ledger panel.', g)
}

// ------------------------------------------------------------------
// solution figure (a) — the alpha-check recipe
// ------------------------------------------------------------------
const tomNS1 = (): string => {
  const g: string[] = []
  g.push(tomNTxt(400, 22, 'THE TWO-ROAD \u03B1 CHECK — ONE POSE, TWO INDEPENDENT ROADS', 11.5, c403.ink))
  const cell = (x: number, n: string, title: string, lines: string[], col: string): void => {
    g.push(tomNRect(x, 40, 244, 200, c403.white, c403.sep, 1.5, 8))
    g.push(tomNBadge(x + 24, 66, n))
    g.push(tomNTxt(x + 128, 70, title, 10.5, col, 'middle', '700'))
    lines.forEach((L, i) => g.push(tomNTxt(x + 20, 100 + i * 17, L, 9.6, c403.ink, 'start')))
  }
  cell(14, '1', 'THE ANALYTIC ROAD', [
    'read ds/d\u03C6 and r = 55 + s',
    'at the pose (4.1\u2019s ledger,',
    '4.2\u2019s radius); then',
    'tan \u03B1 = |ds/d\u03C6| / r',
    'at 60\u00B0: 22.5 / 70 \u2192 17.8188889\u00B0',
  ], c403.teal)
  cell(277, '2', 'THE GEOMETRIC ROAD', [
    'take 4.2\u2019s CONSTRUCTED normal',
    'at the same station; measure',
    'the angle to the follower axis',
    'machine-close: 17.8188889\u00B0',
    '(two roads, one answer)',
  ], c403.amber)
  g.push(tomNRect(540, 40, 246, 200, c403.panel, c403.ink, 1.6, 8))
  g.push(tomNTxt(663, 70, 'WHY BOTHER', 10.5, c403.tealInk, 'middle', '700'))
  const why: string[] = [
    'the analytic road is fast',
    'but assumes the law;',
    'the geometric road reads',
    'the DRAWING \u2014 agreement',
    'certifies both the math',
    'and the construction.',
  ]
  why.forEach((L, i) => g.push(tomNTxt(556, 98 + i * 18, L, 9.6, c403.ink, 'start')))
  g.push(tomNPill(400, 278, 'checked at 30/60/90\u00B0 on the rise and 151/180/210/240\u00B0 on the return \u2014 every pose machine-close', 11.5))
  return tomNSvg(800, 304, 'The two-road alpha check: the analytic road reading the slope over the radius at the 60 degree pose and the geometric road measuring the constructed normal against the axis, both landing on 17.8188889 degrees, with the why-bother panel explaining that agreement certifies both the mathematics and the construction.', g)
}

// ------------------------------------------------------------------
// solution figure (b) — the undercut-margin deck
// ------------------------------------------------------------------
const tomNS2 = (): string => {
  const g: string[] = []
  g.push(tomNTxt(400, 22, 'THE UNDERCUT-MARGIN DECK — SAFE, STRESSED, FIXED', 11.5, c403.ink))
  const cell = (x: number, n: string, title: string, lines: string[], verdict: string, col: string): void => {
    g.push(tomNRect(x, 40, 246, 208, c403.white, c403.sep, 1.5, 8))
    g.push(tomNBadge(x + 24, 66, n))
    g.push(tomNTxt(x + 128, 70, title, 10.5, col, 'middle', '700'))
    lines.forEach((L, i) => g.push(tomNTxt(x + 20, 100 + i * 17, L, 9.5, c403.ink, 'start')))
    g.push(tomNTxt(x + 123, 232, verdict, 9.6, col, 'middle', '700'))
  }
  cell(14, '1', 'THE REGISTER (SAFE)', [
    'prime 55, roller 15, the full',
    'program: \u03C1_min 51.1669797 mm',
    'at 210\u00B0 (the uarm mid-leg).',
    'margin = 36.1669797 mm.',
  ], 'rides the nose clean', c403.teal)
  cell(277, '2', 'THE STRESSED (FAILS)', [
    'prime 35, lift 45, leg 90\u00B0:',
    '\u03C1(0) = \u221222.2727273 (a cusp);',
    'the \u03C1 denominator crosses zero',
    'at x = 0.1956065; 19.70075 %',
    'of the leg undercuts.',
  ], 'the roller gouges the nose', c403.red)
  cell(540, '3', 'THE FIX (SCANNED)', [
    'grow the prime until \u03C1_min \u2265 15:',
    'the scan seats the minimum',
    'safe prime at 90.5 mm.',
    '(or: shorten the lift, lengthen',
    'the leg, shrink the roller.)',
  ], 'the lever, quantified', c403.amber)
  g.push(tomNPill(400, 284, '\u03C1_pitch < r_roller is the failure; the margin is the design\u2019s rideability receipt', 11.5))
  return tomNSvg(800, 310, 'The undercut margin deck in three cards: the register safe with rho minimum 51.1669797 and a 36.1669797 margin, the stressed variant failing with a cusp and 19.7 percent undercut, and the scanned fix seating the minimum safe prime at 90.5 millimetres.', g)
}

export const lessonTom403: Lesson = {
  id: 'tom-pressure-angle-undercutting',
  number: '4.3',
  title: 'Pressure Angle and Undercutting',
  concepts: [
    'pressure angle',
    'side thrust',
    'force transmission',
    'base-circle sizing',
    'follower offset',
    'radius of curvature',
    'undercutting',
    'cam profile quality',
  ],
  objectives: [
    'Define the pressure angle as the lean between the contact normal and the follower axis, and derive the inline law tan \u03B1 = |ds/d\u03C6|/r from the polar tangent geometry.',
    'Verify the law two roads — analytically and geometrically from the constructed normals — and quote the register\u2019s \u03B1 census: SHM peak 17.8188889\u00B0, uarm peak 22.2571049\u00B0, uniform velocity worst at the leg start 14.5975786\u00B0.',
    'Size the base circle against the 30\u00B0 practice bar: required prime 49.6196006 mm for the uarm leg, and show the stressed prime-45 variant violating at 32.4816366\u00B0.',
    'Price the offset lever honestly: e = 15 mm drops the rise \u03B1_max to 6.3488562\u00B0 but lifts the return to 32.7281997\u00B0 — a trade, not a free lunch.',
    'Compute the pitch curvature \u03C1 = (r\u00B2 + r\u2032\u00B2) to the 3/2 power, divided by (r\u00B2 + 2r\u2032\u00B2 \u2212 r\u00B7r\u2033) and state the undercutting condition \u03C1_pitch < r_roller, with the register\u2019s margin 36.1669797 mm.',
    'Diagnose a stressed undercutter — \u03C1(0) = \u221222.2727273, the zero crossing at x = 0.1956065, 19.70075 percent of the leg — and quantify the fix (prime \u2265 90.5 mm).',
  ],
  prerequisites: ['tom-cam-profile-construction'],
  sources: ['khurmi-gupta-theory-of-machines-ch20-cams', 'metu-ocw-me301-cam-size'],
  blocks: [
    { kind: 'heading', text: 'The Force Dial the Profile Carries' },
    { kind: 'para', text: 'Lesson 4.2 drew a profile that honours the program — every station verified, every dwell arc seated on the base circle. But a cam that delivers the right displacements can still JAM its follower, and the difference lives in one angle. The contact force between cam profile and roller arrives along the common normal — the same normals lesson 4.2 drew at every station. That normal rarely points straight up the follower axis; it LEANS off it by an angle the classical literature calls the PRESSURE ANGLE \u03B1: the angle between the direction of the follower\u2019s motion and the normal to the pitch curve. The lean splits the contact force into the axial component that lifts the follower (riding cos \u03B1) and the side thrust that bends the follower sideways in its guides (riding sin \u03B1). Lean a little and the loss is trivial; lean past roughly thirty degrees on a translating roller follower and the side thrust grows faster than the guides forgive \u2014 the follower tilts in its bore, friction climbs, and the mechanism jams in its bearings. Figure 1 draws the anatomy at the register\u2019s worst interesting pose.' },
    { kind: 'figure', caption: 'Figure 1 — the pressure-angle anatomy at the 60° pose: the follower axis, the contact normal leaning off it by \u03B1 = 17.8188889°, and the cost panel (axial lift \u221D cos \u03B1, side thrust \u221D sin \u03B1) with the inline law.', svg: tomNF1() },
    { kind: 'heading', text: 'The Inline Law, Derived from the Curve Itself' },
    { kind: 'para', text: 'The derivation is one geometric sentence. The pitch curve is polar: r(\u03C6) = 55 + s(\u03C6). At any station, the tangent direction makes an angle with the radial line whose tangent is r/r\u2032 (the circumferential reach r against the radial growth r\u2032 = ds/d\u03C6). The normal stands 90° off the tangent, so the angle between the normal and the RADIAL line — which, for the central follower, IS the follower axis — has tan \u03B1 = r\u2032/r. There is the whole law: the pressure angle is the slope lesson 4.1 priced divided by the radius lesson 4.2 drew, tan \u03B1 = |ds/d\u03C6|/r. The numerator grows with every steepening of the displacement diagram; the denominator grows with every millimetre of base circle. Every design lever of this lesson moves one of those two sides.' },
    { kind: 'para', text: 'The engine verified the law two roads, and the two-road discipline is worth making explicit because it is the chapter\u2019s honesty certificate. The ANALYTIC road computes \u03B1 from the formula: at the SHM rise\u2019s 30°, 60° and 90° stations the reads are 14.9959402°, 17.8188889° and 11.1653624°; on the uarm return at 151°, 180°, 210° and 240° the reads are 0.3218562°, 9.9982065°, 22.2571049° and 13.7020608°. The GEOMETRIC road never touches the formula: it takes the constructed normal from lesson 4.2\u2019s profile machinery at the same stations and measures its angle to the axis — and lands machine-close at every pose. When a formula and a drawing agree to seven decimals, both are certified: the math is right AND the construction is right. The exercise deck runs exactly this double-read on fresh poses.' },
    { kind: 'heading', text: 'The \u03B1 Census — Where the Register Leans' },
    { kind: 'para', text: 'Figure 2 walks \u03B1 across the whole program, and the shape of the two curves tells the design story before any single number does. On the SHM rise, \u03B1 starts near zero (the slope fades at the leg\u2019s start), peaks at MID-LEG — 17.8188889° at 60°, where the slope 22.5 mm rad⁻¹ tops out on the radius 70 — and falls back toward the leg\u2019s end. On the uarm return, \u03B1 starts essentially FLAT — 0.3218562° near 151°, because the uarm slope RAMPS from zero (lesson 4.1\u2019s linear velocity ramp) — climbs to its own mid-leg peak of 22.2571049° at 210° (the slope peak 28.6478898 mm rad⁻¹ on the same 70 mm radius), and falls as the radius shrinks toward the return\u2019s end. The uniform-velocity law, had we used it, would be worst AT THE LEG START — 14.5975786°, its constant slope meeting the smallest radius 55 — one more reason the raw law never ships. The whole-program maximum is 22.2571049°, and it belongs to the uarm mid-leg.' },
    { kind: 'figure', caption: 'Figure 2 — the \u03B1 census: the SHM rise peaking 17.8188889° at 60°, the uarm return peaking 22.2571049° at 210°, the return starting flat (the ramping slope), and the 30° practice bar above both.', svg: tomNF2() },
    { kind: 'para', text: 'Why both peaks seat mid-leg is worth one paragraph of arithmetic, because it is the census\u2019s hidden structure. For SHM the slope peaks at mid-leg while the radius also PEAKS there (70 mm); the ratio\u2019s maximum lands at the same station because the slope\u2019s sine and the radius\u2019s cos-block peak together on this register. For uarm the slope ramps linearly to its 2S/\u03B2 peak at mid-leg while the radius descends through 70; again the ratio peaks mid-leg. The cycloidal law\u2019s \u03B1_max lands at the same 22.2571049° — its peak slope is IDENTICAL to uarm\u2019s (both 2S/\u03B2, lesson 4.1\u2019s tie) and it too peaks on the 70 mm radius — but its smooth cosine-squared approach to the peak makes the approach gentler than uarm\u2019s linear ramp. Same maximum, different road to it: the distinction the price ledger taught in 4.1 returns at the force dial.' },
    { kind: 'heading', text: 'The 30° Bar and the Sizing Lever' },
    { kind: 'para', text: 'Practice draws the line at thirty degrees for translating roller followers — thirty-five and beyond where the guides are generous and the follower short. The bar is not a law of nature; it is the accumulated verdict of a century of jammed followers. The register passes it: 22.2571049° against the bar leaves 7.7428951° of headroom. But the bar\u2019s real teaching power is the LEVER it exposes. From tan \u03B1 = |ds/d\u03C6|/r, the worst-case requirement reads backwards: to hold the uarm leg\u2019s slope peak 28.6478898 mm rad⁻¹ under tan 30° = 0.5773503, the radius at that station must be at least 28.6478898/0.5773503 = 49.6196006 mm — the REQUIRED PRIME RADIUS. Subtract the roller and the base circle must be at least 34.6196006 mm; our 40 mm passes with 5.3803994 mm of margin. Figure 3 draws the whole lever as one falling curve: \u03B1_max against prime radius, our point seated safely below the bar, the requirement marked exactly where the curve crosses it.' },
    { kind: 'figure', caption: 'Figure 3 — the sizing lever: \u03B1_max falling as the prime radius grows; the requirement prime ≥ 49.6196006 mm (base ≥ 34.6196006 mm) for the uarm leg; our prime 55 at 22.2571049°; the stressed prime 45 violating at 32.4816366°.', svg: tomNF3() },
    { kind: 'para', text: 'The curve\u2019s other side carries the warning. Shrink the prime to 45 mm and the same uarm slope seats \u03B1 = atan(28.6478898/45) = 32.4816366° — past the bar, into the jam zone. Nothing about the displacement diagram changed: the same program, the same laws, the same slopes. Only the denominator moved. That is the sizing lesson entire: the base circle is the pressure angle\u2019s master lever, bought in millimetres of cam diameter and paid in the machine\u2019s size and the follower\u2019s mass. Every cam sizing problem in the wild is this figure read backwards from a bar to a radius.' },
    { kind: 'heading', text: 'The Offset Lever — Priced Honestly' },
    { kind: 'para', text: 'There is a second lever, and it is subtler: place the follower axis at an OFFSET e from the cam centre, in the direction that helps the rise. The geometry gains one construct — the offset circle of radius e about O, which the axis always touches — and the law gains one term. With d\u2080 = \u221A(55\u00B2 \u2212 15\u00B2) = 52.9150262 mm the axis\u2019s distance from the centre at zero lift, the rise\u2019s law becomes tan \u03B1_rise = (ds/d\u03C6 \u2212 e)/(d\u2080 + s): the offset SUBTRACTS from the numerator, leaning the normal back toward the axis. The engine priced it: the rise\u2019s \u03B1_max falls from 17.8188889° to 6.3488562° — a dramatic relief, with the geometric road machine-close (6.3007481° at 60°). If the story ended there, every cam would be offset.' },
    { kind: 'para', text: 'It does not end there, and the honest cost is the lesson\u2019s pivot. On the RETURN the follower moves the other way: the same offset now ADDS to the numerator, tan \u03B1_return = (|ds/d\u03C6| + e)/(d\u2080 + s), and the return\u2019s \u03B1_max climbs from 22.2571049° to 32.7281997° — PAST the thirty-degree bar. The offset bought 11.47° of rise relief and paid 10.47° of return pain, plus the bar violation on the return side. Figure 4 draws both bar-pairs. The design moral: the offset is a TRADE between the legs, chosen only when one leg is force-critical and the other has headroom — never a free lunch. The register keeps its central axis: both its legs pass the bar without the trade.' },
    { kind: 'figure', caption: 'Figure 4 — the offset trade: the SHM rise \u03B1_max falling 17.8188889° → 6.3488562°, the uarm return \u03B1_max rising 22.2571049° → 32.7281997°; d\u2080 = 52.9150262 mm; the honest bill drawn.', svg: tomNF4() },
    { kind: 'para', text: 'Before the curvature dial, one more read of the census completes the force picture: the side thrust\u2019s actual share. The contact force\u2019s magnitude depends on the duty \u2014 spring preload, gas loading, the follower\u2019s mass \u2014 but its SPLIT depends only on \u03B1. At the register\u2019s worst pose the uarm mid-leg\u2019s 22.2571049\u00B0 splits a unit contact force into 92.55 percent along the axis (cos 22.2571049 = 0.9255) and 37.87 percent across it (sin 22.2571049 = 0.3787) \u2014 and the sideways share grows steeply as \u03B1 climbs: at the 30\u00B0 bar the split is 86.6 along and 50.0 across, meaning half again as much side thrust for the same lift. The guides must resist that sideways share through the whole contact cycle, which is why long followers with widely spaced guides forgive what short stubby ones cannot. The return\u2019s 195\u00B0 station \u2014 \u03B1 = 26.0998472\u00B0 on the climb toward the offset violation \u2014 already reads 89.0 along and 43.8 across, and past the bar every additional degree of lean lands almost entirely in the guides.' },
    { kind: 'heading', text: 'The Curvature Dial — Rideability' },
    { kind: 'para', text: 'The pressure angle decides whether the follower can PUSH; a second failure mode decides whether the ROLLER can RIDE. The working profile is the pitch curve\u2019s inward offset by the roller radius (lesson 4.2\u2019s envelope), and offsetting a curve inward is only legal while the curve\u2019s radius of curvature exceeds the offset amount. Where the pitch curve bends too tightly — its radius of curvature \u03C1_pitch dropping BELOW the roller radius r_r — the inward offset folds the profile onto itself: the drawn surface would need a concave groove tighter than the roller that must sit in it, and the manufactured cam simply undercuts, gouging the profile where the roller should ride. The condition is one comparison: \u03C1_pitch < r_r means undercutting. The pitch curvature itself comes from the polar formula \u03C1 = (r\u00B2 + r\u2032\u00B2) to the 3/2 power, divided by (r\u00B2 + 2r\u2032\u00B2 \u2212 r\u00B7r\u2033) — the engine computed it with the ANALYTIC piecewise derivatives (no numeric-difference garbage at the law boundaries), and Figure 5 walks \u03C1 across the whole program.' },
    { kind: 'figure', caption: 'Figure 5 — the curvature census: \u03C1(0°) = 142.3529412 mm (r\u2032 = 0, r\u2033 = 33.75 EXACT), the program minimum \u03C1_min = 51.1669797 mm at 210°, the dwell arcs at \u03C1 = 55, all above the roller-15 undercutting bar.', svg: tomNF5() },
    { kind: 'para', text: 'The register\u2019s census is comfortable and instructive at once. At the rise\u2019s start \u03C1 reads 142.3529412 mm — the r\u2032 = 0 simplification \u03C1 = r\u00B2/(r \u2212 r\u2033) with r\u2033 = 33.75 EXACT (the \u03C0-cancelling gift again) — far above the bar. At mid-leg, where r\u2033 crosses zero, \u03C1 reads 67.2315360; at the rise\u2019s end 60.8421053. The program\u2019s MINIMUM is 51.1669797 mm and it lands at 210° — the uarm mid-leg, where the slope peaks on the descending radius \u2014 leaving a margin of 36.1669797 mm above the roller\u2019s 15. The dwell arcs read \u03C1 = 55, the radius itself: a circle\u2019s curvature is its radius, the cleanest line in the census. The mitigations, should the margin ever narrow, are the trade catalogue\u2019s classics: a smaller roller (contact-stress limited), a larger cam (the sizing lever again), or an internal cam (the geometry inverts). None are needed here; all are named honestly.' },
    { kind: 'heading', text: 'The Stressed Variant — Watching the Bar Actually Fail' },
    { kind: 'para', text: 'Every safety margin deserves one worked FAILURE, because the condition\u2019s teeth only show when they bite. The stressed variant: prime circle 35 mm (base 20), lift 45 mm, a 90° SHM leg — a small fast cam, exactly what an eager designer squeezes into a tight bay. Its second derivative at the leg start is r\u2033(0) = \u03C0\u00B2S/(2\u03B2\u00B2) = 90 EXACT mm rad⁻² — and the r\u2032 = 0 curvature form immediately shows the trouble: \u03C1(0) = r\u00B2/(r \u2212 r\u2033) = 1225/(35 \u2212 90) = \u221222.2727273 mm. NEGATIVE curvature: the pitch curve at the leg\u2019s start bends harder than a circle of zero radius — a cusp. The engine\u2019s finer census finds the curvature DENOMINATOR crossing zero at x = 0.1956065 of the leg (the pitch curve\u2019s inflection, where \u03C1 runs through infinity and changes sign), and 19.70075 percent of the leg sitting in the undercut region — \u03C1 below the roller\u2019s 15 or the denominator collapsed entirely. Figure 6 draws the whole failure: the curve diving negative, the infinite break, the shaded verdict.' },
    { kind: 'figure', caption: 'Figure 6 — the stressed failure: prime 35, lift 45, 90° leg; \u03C1(0) = \u221222.2727273 (the cusp), the denominator\u2019s zero crossing at x = 0.1956065, 19.70075 percent of the leg undercutting; the fix scan seats the minimum safe prime at 90.5 mm.', svg: tomNF6() },
    { kind: 'para', text: 'The fix is the same lever that saved the pressure angle, now serving the curvature bar. The engine scanned the prime radius upward until the whole leg\u2019s \u03C1_min cleared the roller: the minimum safe prime seats at 90.5 mm — more than doubling the stressed variant\u2019s 35. The alternative levers trade differently: shorten the lift (every r\u2033 scales with S), lengthen the leg (every r\u2033 scales with 1/\u03B2\u00B2 — the quadratic from lesson 4.1\u2019s rescale exercise), or shrink the roller (the contact-stress ceiling lands fast). The design loop is now complete: choose the law (4.1), cut the profile (4.2), size the base circle against the \u03B1 bar AND the \u03C1 bar (this lesson), and iterate \u2014 three dials, one machine, every read engine-pinned.' },
    { kind: 'para', text: 'The design loop deserves its final assembly as a sentence each. Choose the law from the duty\u2014s seating and speed needs (4.1\u2019s bargain table). Cut the profile from the program by inversion (4.2\u2019s five moves). Read the pressure angle off the finished slope ledger and size the base circle against the thirty-degree bar (this lesson\u2019s lever). Check the curvature against the roller and enlarge or re-leg until the margin is honest (this lesson\u2019s scan). Then step back and read the whole machine at once: the register\u2019s own audit lands at 572.9577951 millimetres per second of reset speed, 13500 exactly of seating acceleration, 22.2571049 degrees of worst lean under a 30-degree bar, and 51.1669797 millimetres of tightest bend around a 15-millimetre roller \u2014 four numbers, four margins, one machine.' },
    { kind: 'heading', text: 'The Chapter\u2019s Hand-Off' },
    { kind: 'para', text: 'The kinematics of the cam is complete. Lesson 4.1 priced the program — four laws, one register, the honest comparison. Lesson 4.2 cut the profile — the inversion, the pitch curve, the roller envelope, the dwell-arc identity, the tangency witness. This lesson armed the machine — the pressure angle\u2019s lean, the sizing and offset levers, the curvature bar and its failure. What remains for the shelf\u2019s later books is already visible from here: the follower\u2019s spring and the camshaft\u2019s bending belong to machine-design (the element as a loaded member); the tooth profiles of gearing (ch.5 onward) reuse this lesson\u2019s trace-point-versus-envelope logic one mesh further — the involute is another pitch curve generating another working profile, with its own interference bar playing undercutting\u2019s role. The cam taught the pattern; the gears will wear it.' },
    { kind: 'table', caption: 'The chapter\u2019s closed ledger — the three lessons\u2019 headline reads, every number engine-pinned (pin_check_tm4.py 113/113).', head: ['Dial', 'Register read', 'The bar / limit', 'Margin'], rows: [
      ['Peak velocity (uarm return)', '572.9577951 mm s\u207B\u00B9', 'the leg\u2019s duration 0.05236 s to mid-leg', 'duty-set'],
      ['Peak acceleration (SHM rise)', '13500 EXACT mm s\u207B\u00B2', 'the seating demand \u2248 1.38 g', 'duty-set'],
      ['Pressure angle max (uarm mid-leg)', '22.2571049\u00B0', 'the 30\u00B0 practice bar', '7.7428951\u00B0'],
      ['Required prime for the bar', '49.6196006 mm', 'our prime 55 mm', '5.3803994 mm of base'],
      ['Offset trade (rise / return)', '6.3488562\u00B0 / 32.7281997\u00B0', 'the 30\u00B0 bar on BOTH legs', 'the return violates \u2014 refused'],
      ['Curvature minimum (at 210\u00B0)', '51.1669797 mm', 'the roller radius 15 mm', '36.1669797 mm'],
    ] },
    { kind: 'terms', items: [
      { term: 'Pressure angle', def: 'The angle between the follower\u2019s motion direction and the normal to the pitch curve; the force-transmission dial whose cosine lifts and whose sine thrusts sideways.' },
      { term: 'Inline law', def: 'For a central translating roller follower, tan \u03B1 = |ds/d\u03C6|/r with r = prime + s \u2014 the slope over the radius.' },
      { term: 'Two-road check', def: 'Verifying \u03B1 both analytically (the law) and geometrically (the constructed normal vs the axis); machine-close agreement certifies math and construction together.' },
      { term: 'The 30\u00B0 bar', def: 'The practice limit on \u03B1_max for translating roller followers (35\u00B0+ where guides are generous) \u2014 past it, side thrust jams the follower.' },
      { term: 'Offset circle', def: 'The circle of radius e about the cam centre that the offset axis always touches; the offset lever\u2019s construct.' },
      { term: 'Pitch curvature', def: '\u03C1 = (r\u00B2 + r\u2032\u00B2) to the 3/2 power, divided by (r\u00B2 + 2r\u2032\u00B2 \u2212 r\u00B7r\u2033) \u2014 the pitch curve\u2019s radius of curvature, computed with analytic piecewise derivatives.' },
      { term: 'Undercutting', def: 'The failure \u03C1_pitch < r_roller: the inward offset folds the profile onto itself and the manufactured cam gouges where the roller should ride.' },
      { term: 'Pitch point', def: 'The pitch-curve point of maximum pressure angle; mid-leg of the uarm return on the register (210°, 22.2571049°).' },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The pressure angle\u2019s axial and side-thrust components ride which pair of factors?',
        options: [
          'The axial lift rides sin \u03B1 and the side thrust rides cos \u03B1',
          'Both ride tan \u03B1, the law\u2019s own ratio',
          'The axial lift rides cos \u03B1 and the side thrust rides sin \u03B1',
          'Both ride cos \u03B1, with the lean only shifting the normal\u2019s origin',
          'The split depends on the follower\u2019s mass, not on \u03B1',
        ], answer: 0,
        explain: 'The contact force resolves along the follower axis: the component ALONG the axis (the useful lift) carries cos of the lean, the component ACROSS it (the side thrust that bends the follower in its guides) carries sin. The seated option states the split; the flipped option swaps the roles; the tan option confuses the lean\u2019s law with the force\u2019s resolution; the mass option mistakes the force\u2019s magnitude for its direction split.' },
      { q: 'On the register, why does the uarm return\u2019s pressure angle start essentially FLAT (0.3218562° near 151\u00B0)?',
        options: [
          'Because the return\u2019s radius is at its largest, 85 mm, and large radii force small angles',
          'Because the 30\u00B0 bar clamps the angle at the boundaries',
          'Because the dwell before the return drains the side thrust',
          'Because the follower moves faster at the leg start, smoothing the normal',
          'Because the uarm law\u2019s velocity ramps LINEARLY from zero, so the slope ds/d\u03C6 is nearly zero at the leg\u2019s start',
        ], answer: 4,
        explain: 'The uarm velocity climbs linearly from rest, so ds/d\u03C6 starts near zero and tan \u03B1 = |ds/d\u03C6|/r starts with it \u2014 the ramp is the cause. The big-radius option has the facts right (85 mm) but the wrong leg (the angle is small because the SLOPE is small); the dwell option invents a drain; the faster option reverses the ramp; the bar option mistakes a practice limit for a mechanism.' },
      { q: 'The uarm leg needs \u03B1_max held under the 30\u00B0 bar. What prime radius does the law demand, and what base circle does that mean for the register\u2019s roller?',
        options: [
          'prime \u2265 28.6478898 \u00D7 tan 30\u00B0 = 16.5398 mm \u2014 base \u2265 1.5398 mm',
          'prime \u2265 70 mm \u2014 the mid-leg radius where the peak seats',
          'prime \u2265 28.6478898 / tan 30\u00B0 = 49.6196006 mm \u2014 base \u2265 49.6196006 \u2212 15 = 34.6196006 mm',
          'prime \u2265 28.6478898 / sin 30\u00B0 = 57.2957795 mm \u2014 base \u2265 42.2957795 mm',
          'No prime requirement exists; the bar is satisfied by shortening the leg instead',
        ], answer: 2,
        explain: 'Reading tan \u03B1 = slope/radius backwards at the bar: radius \u2265 slope / tan 30\u00B0 = 28.6478898/0.5773503 = 49.6196006 mm, and the base circle is that minus the roller 15, landing at 34.6196006 mm \u2014 our 40 passes with 5.38 mm of margin. The multiply option inverts the algebra; the 70 option quotes the station radius, not the requirement; the sin option uses the wrong trigonometric side; the no-requirement option forgets the leg is fixed by the duty.' },
      { q: 'The offset e = 15 mm dropped the rise\u2019s \u03B1_max from 17.8188889\u00B0 to 6.3488562\u00B0. What did it do to the return, and what is the design moral?',
        options: [
          'The return improved equally (22.2571049\u00B0 \u2192 6.35\u00B0) because the offset helps both legs symmetrically',
          'The return worsened to 32.7281997\u00B0, past the 30\u00B0 bar \u2014 the offset is a trade between legs, chosen only when one leg is force-critical and the other has headroom',
          'The return was unchanged \u2014 the offset only acts on the rise\u2019s numerator',
          'The return worsened but stays legal (29.9\u00B0), so the offset is free on this register',
          'The return\u2019s change depends on the roller radius, not on the offset direction',
        ], answer: 1,
        explain: 'On the return the same offset ADDS to the numerator (|ds/d\u03C6| + e), lifting \u03B1_max to 32.7281997\u00B0 \u2014 past the bar. The moral is the lesson\u2019s pivot: rise relief is bought with return pain. The symmetric option denies the sign flip; the unchanged option forgets the return\u2019s motion reverses the offset\u2019s role; the stays-legal option misquotes the number; the roller option confuses levers.' },
      { q: 'Undercutting arrives when \u03C1_pitch < r_roller. Why does the condition have TEETH \u2014 what actually happens to the manufactured cam?',
        options: [
          'The roller lifts off the profile at the nose, losing contact on every rise',
          'The follower\u2019s velocity doubles at the cusp stations',
          'The pitch curve\u2019s radius grows without bound and the cam becomes a circle',
          'The pressure angle jumps past 30\u00B0 wherever the curvature fails',
          'The inward offset folds the profile onto itself \u2014 the drawn surface needs a concave groove tighter than the roller must sit in, so the manufactured cam gouges the profile where the roller should ride',
        ], answer: 4,
        explain: 'The working profile is the pitch curve offset INWARD by the roller radius; where the pitch curve bends tighter than that radius, the offset self-intersects \u2014 the envelope folds, and the real cutter following the drawn path removes material the roller needed. The lift-off option describes jump, a dynamics failure; the circle option reverses the limit; the pressure-angle option confuses the two dials; the velocity option invents a kinematic jolt the geometry does not impose.' },
    ] },
    { kind: 'exercises', title: 'Practice — reading the force dial', sets: [
      { level: 'L1', questions: [
        { q: 'Define the pressure angle and state the inline law with the meaning of each side.',
          solution: [
            'Split the definition into the two directions it leans between.',
            'Take the definition: \u03B1 is the angle between the follower\u2019s motion direction (its axis) and the normal to the pitch curve at the contact.',
            'Now the law: for a central translating roller follower, tan \u03B1 = |ds/d\u03C6| / r with r = prime + s.',
            'Take the numerator: |ds/d\u03C6| is the displacement diagram\u2019s slope \u2014 lesson 4.1\u2019s price ledger.',
            'Now the denominator: r is the roller centre\u2019s radius \u2014 lesson 4.2\u2019s pitch curve.',
            'Hence the reading discipline: steepen the diagram and \u03B1 grows; grow the cam and \u03B1 falls.',
          ], answer: '\u03B1 = the lean of the contact normal off the follower axis; tan \u03B1 = |ds/d\u03C6|/r \u2014 the slope (4.1) over the radius (4.2).' },
        { q: 'Compute the inline pressure angle at the register\u2019s 30\u00B0 station and verify it against the engine\u2019s two-road census.',
          solution: [
            'Split the read into the numerator and the denominator.',
            'Take the numerator: ds/d\u03C6 at 30\u00B0 = 22.5 sin(\u03C0 \u00D7 30/120) = 22.5 sin 45\u00B0 = 15.9099026 mm rad\u207B\u00B9.',
            'Now the denominator: r = 55 + 4.3933983 = 59.3933983 mm.',
            'Take the division: tan \u03B1 = 15.9099026/59.3933983 = 0.2678605, so \u03B1 = 14.9959402\u00B0.',
            'Now the verification: the engine\u2019s geometric road \u2014 the constructed normal measured against the axis \u2014 lands machine-close at the same pose.',
            'Hence the census entry stands: 14.9959402\u00B0, two roads one answer.',
          ], answer: '\u03B1(30\u00B0) = 14.9959402\u00B0 (analytic), machine-close to the geometric road.' },
        { q: 'State the undercutting condition and name the three classical mitigations.',
          solution: [
            'Split the statement into the condition and the remedies.',
            'Take the condition: undercutting arrives when the pitch curve\u2019s radius of curvature \u03C1_pitch drops below the roller radius r_roller \u2014 the inward offset folds the profile onto itself.',
            'Now mitigation one: a smaller roller \u2014 limited by contact stress, which rises as the roller shrinks.',
            'Take mitigation two: a larger cam \u2014 the sizing lever that also relieves the pressure angle.',
            'Now mitigation three: an internal cam \u2014 the geometry inverts and the roller rides a concave surface.',
            'Hence the catalogue: shrink the roller, grow the cam, or invert the surface \u2014 each with its own bill.',
          ], answer: '\u03C1_pitch < r_roller is the condition; the mitigations: smaller roller (stress-limited), larger cam, internal cam.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Verify the SHM rise\u2019s \u03B1_max by the analytic road: show the slope peak, the radius at that station, and the resulting angle.', figures: [{ caption: 'The two-road \u03B1 check: the analytic road from the law, the geometric road from the constructed normal, both landing on 17.8188889\u00B0 at the 60\u00B0 pose.', svg: tomNS1() }], solution: [
            'Split the verification into the slope peak and the radius.',
            'Take the slope peak: the SHM slope ds/d\u03C6 = (\u03C0S/2\u03B2) sin(\u03C0\u03C6/\u03B2) tops out mid-leg at \u03C0S/2\u03B2 = 22.5 mm rad\u207B\u00B9.',
            'Now the radius there: at 60\u00B0 the displacement is the fingerprint 15, so r = 55 + 15 = 70 mm.',
            'Take the division: tan \u03B1 = 22.5/70 = 0.3214286, so \u03B1_max = 17.8188889\u00B0.',
            'Now the second road: the geometric read of lesson 4.2\u2019s constructed normal at the same station lands machine-close on the same angle \u2014 the law and the drawing agree.',
            'Hence the SHM rise passes the bar with 12.1811111\u00B0 of headroom.',
          ], answer: '\u03B1_max = atan(22.5/70) = 17.8188889\u00B0 at mid-leg \u2014 analytic and geometric roads machine-close; 12.18\u00B0 under the bar.' },
        { q: 'Compute d\u2080 for the e = 15 mm offset and the offset rise\u2019s \u03B1 at the 60\u00B0 station; compare with the inline read.',
          solution: [
            'Split the read into the axis distance and the offset numerator.',
            'Take d\u2080: \u221A(55\u00B2 \u2212 15\u00B2) = \u221A(3025 \u2212 225) = \u221A2800 = 52.9150262 mm.',
            'Now the offset law on the rise: tan \u03B1 = (ds/d\u03C6 \u2212 e)/(d\u2080 + s); at 60\u00B0 the slope is 22.5 and s = 15.',
            'Take the numerator: 22.5 \u2212 15 = 7.5 mm rad\u207B\u00B9 \u2014 the offset eats a third of the slope.',
            'Now the denominator: d\u2080 + s = 52.9150262 + 15 = 67.9150262 mm.',
            'Take the division: tan \u03B1 = 7.5/67.9150262 = 0.1104321, so \u03B1 = 6.3017597\u00B0 (engine), against the inline 17.8188889\u00B0 \u2014 the offset\u2019s relief is real and large.',
          ], answer: 'd\u2080 = 52.9150262 mm; offset \u03B1(60\u00B0) = 6.3017597\u00B0 vs inline 17.8188889\u00B0 \u2014 the rise relief is real.' },
        { q: 'Compute the pitch curvature at the rise\u2019s start on the register and show the \u03C0-cancel that makes r\u2033 = 33.75 EXACT.',
          solution: [
            'Split the computation into the derivative and the curvature form.',
            'Take r\u2033(0): for SHM, r\u2033 = (\u03C0\u00B2S/2\u03B2\u00B2) cos(\u03C0\u03C6/\u03B2); at \u03C6 = 0 the cosine is 1, so r\u2033 = \u03C0\u00B2S/2\u03B2\u00B2.',
            'Now the cancel: \u03B2 = 2\u03C0/3 gives \u03B2\u00B2 = 4\u03C0\u00B2/9, so r\u2033 = \u03C0\u00B2S \u00D7 9/8\u03C0\u00B2 = 9S/8 = 33.75 mm rad\u207B\u00B2 EXACT.',
            'Take the curvature form at r\u2032 = 0: \u03C1 = r\u00B2/(r \u2212 r\u2033) = 55\u00B2/(55 \u2212 33.75) = 3025/21.25 = 142.3529412 mm.',
            'Now the read: 142.3529412 mm stands 127.3529412 mm above the roller bar \u2014 the rise starts curvature-rich.',
            'Hence the census\u2019s first entry is engine-exact twice over: the derivative and the curvature both land on clean ground.',
          ], answer: 'r\u2033(0) = 33.75 EXACT (\u03C0 cancelled by \u03B2 = 120\u00B0); \u03C1(0\u00B0) = 55\u00B2/21.25 = 142.3529412 mm.' },
      ] },
      { level: 'L3', questions: [
        { q: 'A sizing question: the register\u2019s cam must fit a bay that caps the base circle at 30 mm. Does the uarm return still clear the 30\u00B0 bar, and what does the census recommend?',
          solution: [
            'Split the question into the geometry and the bar.',
            'Take the geometry: base 30 with the roller 15 seats the prime at 45 mm \u2014 the stressed pressure-angle variant exactly.',
            'Now the read: the uarm leg\u2019s slope peak 28.6478898 on the prime-45 radius seats \u03B1 = atan(28.6478898/45) = 32.4816366\u00B0 \u2014 PAST the bar.',
            'Take the consequence: a translating roller follower at 32.48\u00B0 risks the guide jam the bar exists to prevent.',
            'Now the census\u2019s recommendation: either lengthen the return leg (the slope scales as 1/\u03B2 \u2014 at 135\u00B0 the peak slope falls to 25.466, seating 29.5\u00B0, just under the bar) or shrink the roller (a 10 mm roller at base 35 seats prime 45 with the same 32.48\u00B0 \u2014 no help; the roller does not move the pressure angle\u2019s denominator\u2019s station value).',
            'Hence the honest answer: NO \u2014 the bay forces a leg-length concession; the span lever is the only one that moves the slope.',
          ], answer: 'Base 30 \u2192 prime 45 \u2192 \u03B1_max = 32.4816366\u00B0, past the bar; the fix is lengthening the return leg (the span lever) \u2014 the roller radius cannot help.' },

        { q: 'Run the whole \u03B1 census\u2019s uarm-return column: \u03B1 at 151\u00B0, 180\u00B0, 210\u00B0 and 240\u00B0, with the slope and radius each read uses, and name where the peak seats.', figures: [{ caption: 'The undercut-margin deck: the register safe, the stressed variant failing, and the scanned fix \u2014 the rideability receipt in three cards.', svg: tomNS2() }], solution: [
            'Split the column by the four stations.',
            'Take 151\u00B0: the slope is 1\u00B0 into the ramp, |ds/d\u03C6| = 0.4775, the radius 84.9958 \u2192 \u03B1 = 0.3218562\u00B0 \u2014 nearly flat.',
            'Now 180\u00B0: the slope is a quarter-ramp, 14.3239449, the radius 81.25 \u2192 \u03B1 = 9.9982065\u00B0.',
            'Take 210\u00B0: the ramp\u2019s peak, 28.6478898, on the descending radius 70 \u2192 \u03B1 = 22.2571049\u00B0 \u2014 the program\u2019s maximum.',
            'Now 240\u00B0: the slope back down to 14.3239449, the radius 58.75 \u2192 \u03B1 = 13.7020608\u00B0.',
            'Hence the column: 0.3218562 \u2192 9.9982065 \u2192 22.2571049 (the peak, mid-leg) \u2192 13.7020608 \u2014 the ramp\u2019s rise and fall against the shrinking radius.',
          ], answer: '\u03B1(151\u00B0) = 0.3218562\u00B0; \u03B1(180\u00B0) = 9.9982065\u00B0; \u03B1(210\u00B0) = 22.2571049\u00B0 (the program peak); \u03B1(240\u00B0) = 13.7020608\u00B0.' },
        { q: 'The register\u2019s \u03C1_min sits at 210\u00B0 with 51.1669797 mm. Show why the uarm mid-leg is the curvature\u2019s danger zone and compute the margin.',
          solution: [
            'Split the argument into the numerator\u2019s and denominator\u2019s behaviour.',
            'Take \u03C1 = (r\u00B2 + r\u2032\u00B2) to the 3/2 power, divided by (r\u00B2 + 2r\u2032\u00B2 \u2212 r\u00B7r\u2033): the danger lives in the DENOMINATOR, which shrinks as r\u2033 grows positive or r and r\u2032 combine badly.',
            'Now the uarm mid-leg: |r\u2032| peaks at 28.6478898 while r descends through 70 and r\u2033 flips sign \u2014 the combination that pushes the denominator toward its program minimum.',
            'Take the read: the engine\u2019s scan seats \u03C1_min = 51.1669797 mm exactly at 210\u00B0.',
            'Now the margin: 51.1669797 \u2212 15 = 36.1669797 mm \u2014 the roller rides the nose with more than twice its own radius to spare.',
            'Hence the verdict: the same station that owns the pressure-angle peak owns the curvature minimum \u2014 the uarm mid-leg is the machine\u2019s true stress point.',
          ], answer: 'The uarm mid-leg combines the slope peak with the descending radius and the r\u2033 flip; \u03C1_min = 51.1669797 at 210\u00B0, margin 36.1669797 mm.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The stressed variant (prime 35, lift 45, 90\u00B0 SHM leg) shows \u03C1(0) = \u221222.2727273. Derive that number, explain what a negative curvature MEANS geometrically, and locate the denominator\u2019s zero crossing.',
          solution: [
            'Split the derivation into the derivative, the form and the meaning.',
            'Take r\u2033(0): \u03C0\u00B2S/(2\u03B2\u00B2) with S = 45 and \u03B2 = \u03C0/2 \u2192 \u03B2\u00B2 = \u03C0\u00B2/4, so r\u2033 = \u03C0\u00B2 \u00D7 45 \u00D7 4/(2\u03C0\u00B2) = 90 EXACT mm rad\u207B\u00B2.',
            'Now the form at r\u2032 = 0: \u03C1 = r\u00B2/(r \u2212 r\u2033) = 35\u00B2/(35 \u2212 90) = 1225/\u221255 = \u221222.2727273 mm.',
            'Take the meaning: a negative curvature radius means the curve bends HARDER than a point \u2014 locally a cusp, the limit where a smooth curve\u2019s turning out-runs its forward motion.',
            'Now the zero crossing: the engine\u2019s bisection seats the \u03C1 denominator\u2019s sign flip at x = 0.1956065 of the leg \u2014 the pitch curve\u2019s inflection, where \u03C1 runs through \u00B1\u221E.',
            'Hence the failure\u2019s anatomy: a cusp at the start, an inflection a fifth of the way in, and 19.70075 percent of the leg unserviceable by the roller.',
          ], answer: 'r\u2033(0) = 90 EXACT; \u03C1(0) = 1225/\u221255 = \u221222.2727273 (a cusp); the denominator\u2019s zero at x = 0.1956065; 19.70075 percent of the leg undercuts.' },
        { q: 'The fix scan seats the minimum safe prime at 90.5 mm for the stressed leg. Explain why the required prime EXCEEDS r\u2033(0) = 90, and what the scan\u2019s step size says about the margin\u2019s shape near the threshold.',
          solution: [
            'Split the argument into the r\u2032 \u2260 0 stations and the scan\u2019s resolution.',
            'Take the naive threshold: at r\u2032 = 0 the curvature form \u03C1 = r\u00B2/(r \u2212 r\u2033) needs r > r\u2033 = 90 \u2014 so prime 90.0 might look sufficient.',
            'Now the truth: the leg\u2019s DANGER lives at r\u2032 \u2260 0 stations, where the full \u03C1 formula\u2019s denominator r\u00B2 + 2r\u2032\u00B2 \u2212 r\u00B7r\u2033 combines the slope\u2019s square with the second derivative \u2014 the minimum sits inside the leg, not at its start.',
            'Take the scan: stepping the prime in 0.5 mm increments until \u03C1_min \u2265 15 lands at 90.5 \u2014 the extra 0.5 mm is the interior stations\u2019 demand above the naive r > r\u2033 rule.',
            'Now the resolution note: the 0.5 mm step means the true threshold lies in (90.0, 90.5] \u2014 the margin\u2019s shape near the threshold is steep, which is exactly why a stressed design has little forgiveness.',
            'Hence the lesson: curvature thresholds are set by the whole leg, and near the bar the margins compress fast.',
          ], answer: 'The binding stations are interior (r\u2032 \u2260 0), not the r\u2032 = 0 start; the scan\u2019s 90.5 mm seat (in 0.5 mm steps) shows the threshold sits in (90.0, 90.5] with a steep margin.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Argue for or against: "an offset follower is the cheap way to fix a pressure-angle problem." Ground the verdict in the register\u2019s numbers and the 30\u00B0 bar.',
          solution: [
            'Split the claim into the price and the alternative.',
            'Take the price: the register\u2019s e = 15 offset buys the rise from 17.8188889\u00B0 to 6.3488562\u00B0 (a 11.4700327\u00B0 relief) and charges the return from 22.2571049\u00B0 to 32.7281997\u00B0 \u2014 PAST the bar, a jam risk on the return leg.',
            'Now the alternative: the base-circle lever relieves BOTH legs at once \u2014 prime 55 already passes, and prime 70 (the L6 redesign of 4.2) would drop the return\u2019s \u03B1_max to atan(28.6478898/85) = 18.6493084\u00B0, under the bar with room.',
            'Take the honest niche: the offset is the RIGHT lever when one leg is force-critical and the other has verified headroom \u2014 a duty-specific tool, not a general fix.',
            'Check the claim\u2019s word: "cheap" \u2014 the offset costs no diameter, but it spends the return\u2019s safety; the base circle spends diameter and buys both legs.',
            'Hence the verdict: against as stated \u2014 the offset is a TRADE, legal only when the other leg can pay; the base circle is the general lever.',
          ], answer: 'Against as stated: the offset trades rise relief (11.47\u00B0) for return violation (32.73\u00B0, past the bar); the base-circle lever relieves both legs \u2014 the offset serves only duty-specific cases with verified headroom.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Design read: a competitor\u2019s valve cam runs the register\u2019s program with prime 40 and a 20 mm roller (base 20). Price its pressure angle and curvature against the 30\u00B0 bar and the 15 mm-roller-class undercutting behaviour, then recommend the redesign that clears BOTH bars with the smallest diameter increase.',
          solution: [
            'Split the audit into the two dials and the redesign.',
            'Take the pressure angle: prime 40 seats the uarm slope peak 28.6478898 over r = 55 \u2192 \u03B1_max = atan(28.6478898/55) = 27.5273175\u00B0 \u2014 under the bar by only 2.4726825\u00B0.',
            'Now the curvature: the 20 mm roller RAISES the undercutting bar from 15 to 20 while the bigger lift geometry stays \u2014 the register-class \u03C1_min at the equivalent stations still clears 20 comfortably (the margin was 36.17 over 15), but the real risk sits in the SHM start: r\u2033 = 33.75 against prime 55 keeps \u03C1(0) = 142.35 \u2014 safe.',
            'Take the honest surprise: with prime 40 and the same program the SHM start reads \u03C1(0) = 40\u00B2/(40 \u2212 33.75) = 1600/6.25 = 256 mm \u2014 curvature-rich; the competitor\u2019s cam clears both bars, narrowly on \u03B1.',
            'Now the redesign for robustness: prime 45 (base 20 with the 20 roller, or base 25 with the 15 roller) seats \u03B1_max = atan(28.6478898/60) = 25.4580662\u00B0 and lifts every margin \u2014 a 5 mm diameter increase buys 2.07\u00B0 more headroom and a fatter curvature margin.',
            'Hence the recommendation: +5 mm of prime (the smallest diameter increase) clears both bars with honest margins; anything smaller leaves the \u03B1 margin under 2.5\u00B0 \u2014 the jam zone\u2019s doorstep.',
          ], answer: 'Prime 40: \u03B1_max 27.5273175\u00B0 (2.47\u00B0 under the bar), curvature safe; the redesign prime 45 (\u03B1_max 25.4580662\u00B0) is the smallest diameter increase that clears both bars with honest margins.' },
      ] },
    ] },
  ],
}



export const chapter4: Chapter = {
  number: 4,
  slug: 'cams-and-followers',
  title: 'Cams and Followers',
  summary:
    'Cam nomenclature and follower types; displacement diagrams (uniform, SHM, uniform acceleration-retardation, cycloidal) with their velocity/acceleration prices; cam profiles constructed graphically for translating and oscillating followers; pressure angle and undercutting named honestly.',
  status: 'complete',
  lessons: [lessonTom401, lessonTom402, lessonTom403],
  plannedLessons: [
    'Displacement Diagrams and Their Prices',
    'Constructing the Cam Profile',
    'Pressure Angle and Undercutting',
  ],
}
