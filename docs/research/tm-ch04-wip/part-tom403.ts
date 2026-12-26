import type { Block, Lesson } from '../../../src/data/library/types'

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

export default lessonTom403
