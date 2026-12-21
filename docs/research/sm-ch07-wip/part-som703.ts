import type { Block, Lesson } from '../../../src/data/library/types'

// seat 7.3 (som703), ENG RUN 29 RELAUNCH (task 6-cR), every number rides
// SM_CH07_MASTER_PLAN WS5/WS6/WS7/WS8/WS9 engine pins (pin_check_sm7.py
// 138/138 GREEN); new exercise gauge angles python-verified at 7 decimals
// (/tmp/verify703.py — both roads agree to 1e-15), helper family somX
// (c703, f703), STUDY-NEVER-REPRODUCE absolute (Beer 7e sec 7.13 concepts
// only, no book numbers or text).

// ------------------------------------------------------------------
// helper family somX — palette c703, font f703 (seat 7.3 only)
// ------------------------------------------------------------------
const c703 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f703 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somXSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somXTxt = (x: number, y: number, s: string, size = 13, color = c703.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f703}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somXLine = (x1: number, y1: number, x2: number, y2: number, color = c703.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somXRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somXCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somXDot = (x: number, y: number, color = c703.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somXPoly = (pts: [number, number][], color = c703.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somXArrow = (x1: number, y1: number, x2: number, y2: number, color = c703.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somXLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
// amendment-16 companions: badges light disc with dark digit r >= 11, pills width-computed generous
const somXBadge = (cx: number, cy: number, label: string): string =>
  somXCirc(cx, cy, 11, c703.panel, c703.ink, 1.5) + somXTxt(cx, cy + 3.5, label, 10.5, c703.ink, 'middle', '700')
const somXPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c703.panel}" stroke="${c703.ink}" stroke-width="1.5"/>` + somXTxt(cx, y + size + 4, s, size, c703.ink, 'middle', '700')
}
// seat-local: a serpentine gauge filament drawn along a direction from O
const somXGauge = (ox: number, oy: number, angDeg: number, len: number, color = c703.amber): string => {
  const a = (angDeg * Math.PI) / 180
  const ux = Math.cos(a), uy = -Math.sin(a)
  const px = -uy, py = ux
  const pts: [number, number][] = []
  const n = 7
  pts.push([ox, oy])
  for (let i = 0; i < n; i++) {
    const s = (len / n) * i
    const e = (len / n) * (i + 1)
    const off = i % 2 === 0 ? 2.6 : -2.6
    pts.push([ox + ux * s + px * off, oy + uy * s + py * off])
    pts.push([ox + ux * e + px * off, oy + uy * e + py * off])
  }
  return somXPoly(pts, color, 2.2)
}

// ------------------------------------------------------------------
// six body figures somXF1..somXF6
// ------------------------------------------------------------------
const somXF1 = (): string => {
  const g: string[] = []
  g.push(somXTxt(340, 20, 'THE BONDED GAUGE — GRID, BACKING, LEADS', 12, c703.ink))
  // specimen surface
  g.push(somXRect(60, 208, 400, 30, c703.panel, c703.ink))
  for (const x of [76, 106, 136, 166, 196, 226, 256, 286, 316, 346, 376]) g.push(somXLine(x, 238, x - 10, 208 + 30, c703.sep, 1))
  g.push(somXTxt(260, 256, 'specimen surface (the free surface — plane stress)', 10.5, c703.mid))
  // backing
  g.push(somXRect(130, 150, 260, 44, c703.white, c703.ink, 1.8, 3))
  g.push(somXTxt(340, 172, 'paper backing — cements the grid to the surface', 10.5, c703.mid, 'start'))
  // serpentine grid (horizontal lines, U-turns at the ends)
  const rows = [160, 169, 178]
  const ser: [number, number][] = [[160, rows[0]]]
  for (let i = 0; i < rows.length; i++) {
    ser.push([358, rows[i]])
    if (i < rows.length - 1) ser.push([358, rows[i + 1]])
    else ser.push([160, rows[i]])
  }
  g.push(somXPoly(ser, c703.amber, 2.4))
  // leads
  g.push(somXLine(160, rows[0], 96, rows[0], c703.amber, 2), somXDot(96, rows[0], c703.amber, 3.5))
  g.push(somXLine(358, rows[2], 424, rows[2], c703.amber, 2), somXDot(424, rows[2], c703.amber, 3.5))
  g.push(somXTxt(78, 142, 'leadwire', 9.5, c703.amber, 'start', '700'))
  g.push(somXTxt(452, 192, 'leadwire', 9.5, c703.amber, 'start', '700'))
  g.push(somXTxt(244, 138, 'metallic grid — the sensitive length', 11, c703.amber, 'middle', '700'))
  // measurement axis arrow
  g.push(somXArrow(150, 286, 380, 286, c703.teal, 2.2))
  g.push(somXTxt(265, 302, 'grid axis = the ONE direction this gauge reads', 10.5, c703.teal, 'middle', '700'))
  // right column: the electrical story
  g.push(somXLine(470, 60, 470, 280, c703.sep, 1.5, '6 5'))
  g.push(somXTxt(575, 60, 'THE ELECTRICAL STORY', 12, c703.ink))
  g.push(somXTxt(575, 84, 'stretch it: longer, thinner wire', 10.5, c703.mid))
  g.push(somXTxt(575, 102, 'resistance R rises with stretch', 10.5, c703.mid))
  g.push(somXTxt(575, 126, 'dR/R = GF · eps, GF about 2.0', 11.5, c703.amber, 'middle', '700'))
  g.push(somXTxt(575, 150, 'the Wheatstone bridge turns dR/R', 10.5, c703.mid))
  g.push(somXTxt(575, 168, 'into a voltage — the raw read', 10.5, c703.mid))
  g.push(somXPill(575, 206, 'voltage in, strain out', 12))
  g.push(somXTxt(575, 252, 'GF calibrates the gauge: about 2', 10.5, c703.mid))
  g.push(somXTxt(575, 270, 'for metal foil — the datasheet', 10.5, c703.mid))
  return somXF1Wrap(g)
}
const somXF1Wrap = (g: string[]): string =>
  somXSvg(680, 320, 'Anatomy of a bonded strain gauge: a serpentine metallic grid cemented on a paper backing lying on the specimen surface, with leadwires to the Wheatstone bridge; the grid axis is the one direction the gauge reads, and the resistance change dR over R equals the gauge factor about 2 times the strain.', g)

const somXF2 = (): string => {
  const g: string[] = []
  g.push(somXTxt(180, 20, 'ONE GAUGE, ONE ANGLE — THE WS9 ATOM', 12, c703.ink))
  // element with x axis and a gauge at 30 deg
  g.push(somXRect(70, 90, 220, 170, c703.white, c703.ink, 1.8, 4))
  const ox = 110, oy = 235
  g.push(somXLine(ox, oy, ox + 165, oy, c703.tealInk, 1.6, '5 4'))
  g.push(somXTxt(ox + 172, oy + 4, 'x', 11, c703.tealInk, 'start', '700'))
  g.push(somXGauge(ox, oy, 30, 150, c703.amber))
  g.push(somXDot(ox, oy, c703.ink, 3.5))
  g.push(`<path d="M ${ox + 44} ${oy} A 44 44 0 0 0 ${ox + 38.1} ${oy - 22}" fill="none" stroke="${c703.orange}" stroke-width="1.6"/>`)
  g.push(somXTxt(ox + 58, oy - 10, '30 deg', 10, c703.orange, 'start', '700'))
  g.push(somXTxt(180, 286, 'gauge axis at theta = 30 deg from the x axis', 10.5, c703.amber, 'middle', '700'))
  // right column: the one-line atom
  g.push(somXLine(340, 40, 340, 300, c703.sep, 1.5, '6 5'))
  g.push(somXTxt(510, 48, 'WHAT THE GAUGE REPORTS', 12, c703.ink))
  g.push(somXTxt(510, 74, 'eps(θ) = eps_avg + R_eps cos(2θp − 2θ)', 11.5, c703.ink, 'middle', '700'))
  g.push(somXTxt(510, 100, 'carried WS5 state: eps_x 15.0, eps_y −4.5,', 10.5, c703.mid))
  g.push(somXTxt(510, 118, 'gamma_xy 4.095 microstrain system', 10.5, c703.mid))
  g.push(somXTxt(510, 142, 'eps_avg 5.25 · R_eps 9.9626681 · θp 5.9298896', 10.5, c703.tealInk, 'middle', '700'))
  g.push(somXTxt(510, 166, 'at theta = 30 deg: cos(2 theta_p − 60 deg) road and', 10.5, c703.mid))
  g.push(somXTxt(510, 184, 'the component road agree to 1e-15 — one number:', 10.5, c703.mid))
  g.push(somXPill(510, 220, 'eps(30 deg) = 11.898187 microstrain', 12.5))
  g.push(somXTxt(510, 264, 'one gauge gives ONE equation of the three', 10.5, c703.amber, 'middle', '700'))
  g.push(somXTxt(510, 282, 'the full state needs — hence the rosette', 10.5, c703.amber, 'middle', '700'))
  return somXSvg(680, 310, 'The WS9 atom: a single strain gauge bonded at 30 degrees on the carried beam-point strain state, beside the gauge equation eps of theta equals eps avg plus R eps times cosine of 2 theta p minus 2 theta, which evaluates to 11.898187 microstrain with both roads agreeing.', g)
}

const somXF3 = (): string => {
  const g: string[] = []
  g.push(somXTxt(200, 20, 'THE 45 DEG RECTANGULAR ROSETTE — WIRED', 12, c703.ink))
  const ox = 150, oy = 225
  // dashed reference axes
  g.push(somXLine(ox, oy, ox + 160, oy, c703.tealInk, 1.4, '5 4'))
  g.push(somXLine(ox, oy, ox, oy - 160, c703.tealInk, 1.4, '5 4'))
  g.push(somXTxt(ox + 168, oy + 4, 'x', 11, c703.tealInk, 'start', '700'))
  g.push(somXTxt(ox, oy - 168, 'y', 11, c703.tealInk, 'middle', '700'))
  // three gauges 0 / 45 / 90
  g.push(somXGauge(ox, oy, 0, 110, c703.amber))
  g.push(somXGauge(ox, oy, 45, 110, c703.teal))
  g.push(somXGauge(ox, oy, 90, 110, c703.orange))
  g.push(somXDot(ox, oy, c703.ink, 3.5))
  g.push(somXBadge(ox + 126, oy, 'a'))
  g.push(somXBadge(ox + 92, oy - 92, 'b'))
  g.push(somXBadge(ox, oy - 126, 'c'))
  g.push(somXTxt(ox + 126, oy + 22, '220', 11, c703.amber, 'middle', '700'))
  g.push(somXTxt(ox + 92, oy - 106, '60', 11, c703.teal, 'middle', '700'))
  g.push(somXTxt(ox, oy - 140, '−40', 11, c703.orange, 'middle', '700'))
  // angle arcs
  g.push(`<path d="M ${ox + 40} ${oy} A 40 40 0 0 0 ${ox + 28.3} ${oy - 28.3}" fill="none" stroke="${c703.mid}" stroke-width="1.3"/>`)
  g.push(`<path d="M ${ox + 28.3} ${oy - 28.3} A 40 40 0 0 0 ${ox} ${oy - 40}" fill="none" stroke="${c703.mid}" stroke-width="1.3"/>`)
  g.push(somXTxt(ox + 52, oy - 12, '45', 10, c703.mid, 'start'))
  g.push(somXTxt(ox + 16, oy - 48, '45', 10, c703.mid, 'start'))
  g.push(somXTxt(200, 302, 'three gauges share one point O: 0, 45, 90 deg from the x axis', 10.5, c703.mid))
  // right: the wiring ledger
  g.push(somXLine(400, 40, 400, 300, c703.sep, 1.5, '6 5'))
  g.push(somXTxt(545, 52, 'THE THREE READINGS (WS7)', 12, c703.ink))
  const led: [string, string, string][] = [
    ['eps_a = 220 microstrain', 'gauge a at 0 deg', c703.amber],
    ['eps_b = 60 microstrain', 'gauge b at 45 deg', c703.teal],
    ['eps_c = −40 microstrain', 'gauge c at 90 deg', c703.orange],
  ]
  let yy = 80
  for (const [s1, s2, col] of led) {
    g.push(somXTxt(424, yy, s1, 11, col, 'start', '700'))
    g.push(somXTxt(424, yy + 16, s2, 9.5, c703.mid, 'start'))
    yy += 42
  }
  g.push(somXRect(420, 210, 250, 64, c703.white, c703.ink, 1.5, 6))
  g.push(somXTxt(545, 232, 'eps_x = eps_a = 220 · eps_y = eps_c = −40', 10.5, c703.ink, 'middle', '700'))
  g.push(somXTxt(545, 252, 'gamma_xy = 2 eps_b − eps_a − eps_c', 10.5, c703.ink, 'middle', '700'))
  g.push(somXTxt(545, 268, '= 120 − 180 = −60 micro-rad', 10.5, c703.red, 'middle', '700'))
  g.push(somXPill(545, 296, 'negative gamma — clockwise swing', 11))
  return somXSvg(680, 330, 'The 45 degree rectangular rosette wired at one point: three gauges at 0, 45 and 90 degrees reading 220, 60 and minus 40 microstrain, with the ledger eps x 220, eps y minus 40, gamma xy = 2 eps b minus eps a minus eps c = minus 60 micro-rad.', g)
}

const somXF4 = (): string => {
  const g: string[] = []
  // left: the resolution ledger
  g.push(somXTxt(160, 22, 'LEDGER — READINGS TO STATE', 12, c703.ink))
  const led: [string, string][] = [
    ['eps_a 220 at 0 deg', 'eps_x = 220 microstrain'],
    ['eps_c −40 at 90 deg', 'eps_y = −40 microstrain'],
    ['2 eps_b − eps_a − eps_c', 'gamma_xy = −60 micro-rad'],
    ['(eps_x + eps_y)/2', 'centre = 90 microstrain'],
    ['sqrt(130² + 30²)', 'R = 133.4166406 micro'],
    ['centre ± R', 'eps_1 223.4166406, eps_2 −43.4166406'],
    ['tan 2 theta_p = −60/260', 'theta_p = −6.4973084 deg'],
    ['2 R', 'gamma_max = 266.8332813 micro-rad'],
  ]
  let yy = 50
  for (const [l, r] of led) {
    g.push(somXTxt(24, yy, l, 10, c703.mid, 'start'))
    g.push(somXTxt(300, yy, r, 10.5, c703.ink, 'end', '700'))
    g.push(somXLine(24, yy + 8, 300, yy + 8, c703.panel, 1))
    yy += 34
  }
  // right: the strain circle to scale (0.7 px per microstrain)
  g.push(somXTxt(510, 22, 'THE CIRCLE, TO SCALE', 12, c703.ink))
  const cx = 505, cy = 205, k = 0.7
  const X = (e: number): number => cx + e * k
  const Y = (h: number): number => cy - h * k
  g.push(somXLine(X(-70), cy, X(250), cy, c703.sep, 1.3))
  g.push(somXTxt(X(-70), cy - 8, 'eps', 10, c703.mid, 'start'))
  g.push(somXCirc(cx, cy, 133.4166406 * k, 'none', c703.teal, 2.6))
  // diameter
  g.push(somXLine(X(-43.4166406), cy, X(223.4166406), cy, c703.tealInk, 1.4, '5 4'))
  g.push(somXDot(cx, cy, c703.ink, 4))
  g.push(somXTxt(cx - 15, cy + 17, 'centre 90', 10.5, c703.ink, 'start', '700'))
  // principal points
  g.push(somXDot(X(223.4166406), cy, c703.teal, 5))
  g.push(somXTxt(X(223.4166406) - 62, cy - 21, 'eps_1', 10.5, c703.teal, 'start', '700'))
  g.push(somXTxt(X(223.4166406) - 62, cy - 9, '223.4166406', 10.5, c703.teal, 'start', '700'))
  g.push(somXDot(X(-43.4166406), cy, c703.orange, 5))
  g.push(somXTxt(490, cy + 35, 'eps_2 −43.4166406', 10.5, c703.orange, 'middle', '700'))
  // gauge points: a (220, −30), b (60, −130), c (−40, +30) in (eps, gamma/2)
  const pa: [number, number][] = [[X(220), Y(-30)], [X(60), Y(-130)], [X(-40), Y(30)]]
  const pl = ['a 220', 'b 60', 'c −40']
  const pcol = [c703.amber, c703.teal, c703.orange]
  pa.forEach((p, i) => {
    g.push(somXDot(p[0], p[1], pcol[i], 5))
    const dy = i === 1 ? 12 : -10
    g.push(i === 0
      ? somXTxt(p[0] - 10, p[1] + dy, pl[i], 10, pcol[i], 'end', '700')
      : somXTxt(p[0] + (i === 2 ? 14 : 10), p[1] + dy, pl[i], 10, pcol[i], 'start', '700'))
  })
  // radius to gauge a and the 2 theta_p arc
  g.push(somXLine(cx, cy, pa[0][0], pa[0][1], c703.amber, 1.8, '6 4'))
  g.push(`<path d="M ${X(60)} ${cy} A ${60 * k} ${60 * k} 0 0 1 ${cx + 60 * k * Math.cos(-12.9946168 * Math.PI / 180)} ${cy - 60 * k * Math.sin(-12.9946168 * Math.PI / 180)}" fill="none" stroke="${c703.red}" stroke-width="1.4"/>`)
  g.push(somXTxt(596, 241, '2 theta_p', 10.5, c703.red, 'start', '700'))
  g.push(somXTxt(596, 253, '−12.9946168', 10.5, c703.red, 'start', '700'))
  g.push(somXTxt(cx - 8, Y(-130) + 22, 'gamma_xy/2 plotted signed', 9.5, c703.mid, 'start'))
  g.push(somXPill(500, 356, 'theta_p −6.4973084 deg — axis swings CLOCKWISE', 11.5))
  return somXSvg(680, 386, 'The 45 rosette resolution map: the ledger from readings 220, 60, minus 40 to the state eps x 220, eps y minus 40, gamma xy minus 60, centre 90, R 133.4166406, principal strains 223.4166406 and minus 43.4166406, theta p minus 6.4973084 degrees, gamma max 266.8332813, beside the strain circle drawn to scale with the three gauge points and the clockwise principal swing.', g)
}

const somXF5 = (): string => {
  const g: string[] = []
  g.push(somXTxt(190, 20, 'THE 60 DEG DELTA ROSETTE — WIRED', 12, c703.ink))
  const ox = 160, oy = 215
  g.push(somXLine(ox, oy, ox + 150, oy, c703.tealInk, 1.4, '5 4'))
  g.push(somXTxt(ox + 158, oy + 4, 'x', 11, c703.tealInk, 'start', '700'))
  g.push(somXGauge(ox, oy, 0, 100, c703.amber))
  g.push(somXGauge(ox, oy, 60, 100, c703.teal))
  g.push(somXGauge(ox, oy, 120, 100, c703.orange))
  g.push(somXDot(ox, oy, c703.ink, 3.5))
  g.push(somXBadge(ox + 116, oy, 'a'))
  g.push(somXBadge(ox + 62, oy - 104, 'b'))
  g.push(somXBadge(ox - 62, oy - 104, 'c'))
  g.push(somXTxt(ox + 118, oy + 22, '150', 11, c703.amber, 'middle', '700'))
  g.push(somXTxt(ox + 62, oy - 118, '−30', 11, c703.teal, 'middle', '700'))
  g.push(somXTxt(ox - 62, oy - 118, '−60', 11, c703.orange, 'middle', '700'))
  g.push(`<path d="M ${ox + 36} ${oy} A 36 36 0 0 0 ${ox + 18} ${oy - 31.2}" fill="none" stroke="${c703.mid}" stroke-width="1.3"/>`)
  g.push(`<path d="M ${ox + 18} ${oy - 31.2} A 36 36 0 0 0 ${ox - 18} ${oy - 31.2}" fill="none" stroke="${c703.mid}" stroke-width="1.3"/>`)
  g.push(somXTxt(ox + 46, oy - 12, '60', 10, c703.mid, 'start'))
  g.push(somXTxt(ox, oy - 44, '60', 10, c703.mid))
  g.push(somXTxt(190, 288, 'gauges at 0, 60, 120 deg — equal angles, no favoured axis', 10.5, c703.mid))
  // right: the delta ledger + invariant
  g.push(somXLine(380, 40, 380, 310, c703.sep, 1.5, '6 5'))
  g.push(somXTxt(535, 52, 'RESOLUTION (WS8)', 12, c703.ink))
  g.push(somXRect(404, 64, 262, 46, c703.white, c703.amber, 1.6, 6))
  g.push(somXTxt(535, 82, 'INVARIANT: eps_a + eps_b + eps_c = 60', 11, c703.amber, 'middle', '700'))
  g.push(somXTxt(535, 100, '= 3 × eps_avg — holds for ANY state', 10.5, c703.mid, 'middle'))
  const led: [string, string][] = [
    ['eps_x = eps_a = 150', 'eps_y = (2(eps_b + eps_c) − eps_a)/3 = −110'],
    ['gamma_xy = 2(eps_b − eps_c)/√3 = 34.6410162', 'centre 20 · R 131.1487705'],
    ['eps_1 151.1487705 · eps_2 −111.1487705', 'gamma_max 262.2975410 micro-rad'],
  ]
  let yy = 132
  for (const [l, r] of led) {
    g.push(somXTxt(535, yy, l, 10.5, c703.ink, 'middle', '700'))
    g.push(somXTxt(535, yy + 16, r, 9.5, c703.mid, 'middle'))
    yy += 42
  }
  g.push(somXPill(535, 258, 'equal-angle symmetry — the delta wins', 10.5))
  g.push(somXTxt(535, 300, 'same point, same physics, different wiring', 10.5, c703.tealInk, 'middle', '700'))
  return somXSvg(680, 330, 'The 60 degree delta rosette: three gauges at 0, 60 and 120 degrees reading 150, minus 30 and minus 60 microstrain, with the invariant sum 60 equal to three times the average strain and the resolved state eps x 150, eps y minus 110, gamma xy 34.6410162 micro-rad, centre 20, R 131.1487705.', g)
}

const somXF6 = (): string => {
  const g: string[] = []
  g.push(somXTxt(340, 20, 'THE FULL PIPELINE — WS7 NUMBERS RIDING', 12, c703.ink))
  // station 1: voltages
  g.push(somXRect(24, 52, 140, 190, c703.white, c703.ink, 1.8, 8))
  g.push(somXTxt(94, 76, '1 — BRIDGE', 11.5, c703.ink, 'middle', '700'))
  g.push(somXTxt(94, 92, 'three voltages', 10, c703.mid, 'middle'))
  const vs = ['V_a', 'V_b', 'V_c']
  vs.forEach((s, i) => {
    g.push(somXRect(44, 110 + i * 34, 100, 26, c703.panel, c703.mid, 1.2, 5))
    g.push(somXTxt(94, 127 + i * 34, s, 10.5, c703.ink, 'middle', '700'))
  })
  g.push(somXTxt(94, 226, 'GF · bridge = eps', 9.5, c703.mid, 'middle'))
  // arrow
  g.push(somXArrow(168, 147, 196, 147, c703.teal, 2.4))
  // station 2: strain state
  g.push(somXRect(200, 52, 140, 190, c703.white, c703.ink, 1.8, 8))
  g.push(somXTxt(270, 76, '2 — STRAIN STATE', 11.5, c703.ink, 'middle', '700'))
  const st: [string, string][] = [['eps_x 220', 'eps_y −40'], ['gamma_xy −60', 'centre 90'], ['R 133.4166406', 'micro system']]
  let yy = 106
  for (const [l, r] of st) {
    g.push(somXTxt(270, yy, l, 10.5, c703.tealInk, 'middle', '700'))
    g.push(somXTxt(270, yy + 16, r, 10.5, c703.tealInk, 'middle', '700'))
    yy += 44
  }
  g.push(somXTxt(270, 226, 'the rosette ledger', 9.5, c703.mid, 'middle'))
  // arrow
  g.push(somXArrow(344, 147, 372, 147, c703.teal, 2.4))
  // station 3: circle
  g.push(somXRect(376, 52, 140, 190, c703.white, c703.ink, 1.8, 8))
  g.push(somXTxt(446, 76, '3 — THE CIRCLE', 11.5, c703.ink, 'middle', '700'))
  g.push(somXCirc(446, 156, 44, 'none', c703.teal, 2.2))
  g.push(somXLine(402, 156, 490, 156, c703.tealInk, 1.2, '4 3'))
  g.push(somXDot(446, 156, c703.ink, 3))
  g.push(somXTxt(446, 124, 'eps_1 223.4166406', 9.5, c703.teal, 'middle', '700'))
  g.push(somXTxt(446, 192, 'eps_2 −43.4166406', 9.5, c703.orange, 'middle', '700'))
  g.push(somXTxt(446, 226, 'centre 90 · R 133.4166406', 9.5, c703.mid, 'middle'))
  // arrow
  g.push(somXArrow(520, 147, 548, 147, c703.teal, 2.4))
  // station 4: Hooke
  g.push(somXRect(552, 52, 104, 190, c703.white, c703.ink, 1.8, 8))
  g.push(somXTxt(604, 76, '4 — HOOKE', 11.5, c703.ink, 'middle', '700'))
  const hs: [string, string][] = [['sigma_1', '46.2399227'], ['sigma_2', '5.1886487'], ['tau_max', '20.5256370']]
  yy = 106
  for (const [l, r] of hs) {
    g.push(somXTxt(604, yy, l + ' MPa', 10, c703.mid, 'middle'))
    g.push(somXTxt(604, yy + 16, r, 10.5, c703.red, 'middle', '700'))
    yy += 44
  }
  g.push(somXTxt(604, 226, 'E 200 GPa · nu 0.30', 9.5, c703.mid, 'middle'))
  g.push(somXPill(340, 280, 'three voltages in — three stresses out, one point on the surface', 12))
  g.push(somXTxt(340, 320, 'every arrow is one worked move: ledger, circle, Hooke — the exam walks it end to end', 10.5, c703.mid))
  return somXSvg(680, 340, 'The full pipeline on the WS7 numbers: station one three bridge voltages from the gauges, station two the strain state eps x 220, eps y minus 40, gamma xy minus 60 with centre 90 and R 133.4166406, station three the strain circle reading principal strains 223.4166406 and minus 43.4166406, station four Hooke delivering sigma 1 46.2399227, sigma 2 5.1886487 and tau max 20.5256370 MPa.', g)
}

// ------------------------------------------------------------------
// two solution figures somXSol1, somXSol2
// ------------------------------------------------------------------
const somXSol1 = (): string => {
  const g: string[] = []
  g.push(somXTxt(150, 20, 'THE BEAM ROSETTE — WIRED', 11, c703.ink, 'middle', '700'))
  const ox = 110, oy = 160
  g.push(somXLine(ox, oy, ox + 120, oy, c703.tealInk, 1.3, '5 4'))
  g.push(somXGauge(ox, oy, 0, 84, c703.amber))
  g.push(somXGauge(ox, oy, 45, 84, c703.teal))
  g.push(somXGauge(ox, oy, 90, 84, c703.orange))
  g.push(somXDot(ox, oy, c703.ink, 3))
  g.push(somXBadge(ox + 100, oy, 'a'))
  g.push(somXBadge(ox + 74, oy - 74, 'b'))
  g.push(somXBadge(ox, oy - 100, 'c'))
  g.push(somXTxt(ox + 100, oy + 20, '15.0', 10, c703.amber, 'middle', '700'))
  g.push(somXTxt(ox + 74, oy - 88, '7.2975', 10, c703.teal, 'middle', '700'))
  g.push(somXTxt(ox, oy - 114, '−4.5', 10, c703.orange, 'middle', '700'))
  g.push(somXTxt(150, 214, 'tension side of the carried beam, x = 1 m', 9.5, c703.mid))
  // right: the one-line resolution
  g.push(somXLine(280, 34, 280, 210, c703.sep, 1.3, '6 5'))
  g.push(somXTxt(420, 44, 'eps_45 = eps_avg + gamma_xy/2', 10.5, c703.ink, 'middle', '700'))
  g.push(somXTxt(420, 64, '= 5.25 + 2.0475 = 7.2975', 10.5, c703.teal, 'middle', '700'))
  g.push(somXRect(300, 84, 240, 66, c703.white, c703.ink, 1.4, 6))
  g.push(somXTxt(420, 104, 'eps_x 15.0 · eps_y −4.5 · gamma_xy 4.095', 10, c703.ink, 'middle', '700'))
  g.push(somXTxt(420, 124, 'centre 5.25 · R_eps 9.9626681', 10, c703.tealInk, 'middle', '700'))
  g.push(somXTxt(420, 140, 'the WS5 register, measured', 9.5, c703.mid, 'middle'))
  g.push(somXPill(420, 182, 'gauges RECOVER the carried state', 10.5))
  return somXSvg(560, 230, 'Solution diagram: the 45 degree rosette bonded on the tension side of the carried beam at x = 1 m wired with its readings 15.0, 7.2975 and minus 4.5 microstrain, and the one-line resolution showing eps 45 = eps avg + gamma xy over 2 = 7.2975, recovering exactly the carried WS5 state.', g)
}

const somXSol2 = (): string => {
  const g: string[] = []
  g.push(somXTxt(200, 20, 'THE RESOLVED CIRCLE — PRINCIPAL DIRECTIONS', 11, c703.ink, 'middle', '700'))
  const cx = 200, cy = 130, k = 0.55
  g.push(somXLine(cx - 105, cy, cx + 105, cy, c703.sep, 1.2))
  g.push(somXCirc(cx, cy, 133.4166406 * k, 'none', c703.teal, 2.2))
  g.push(somXLine(cx - 133.4166406 * k, cy, cx + 133.4166406 * k, cy, c703.tealInk, 1.2, '4 3'))
  g.push(somXDot(cx, cy, c703.ink, 3.5))
  g.push(somXTxt(cx, cy + 14, 'centre 90', 9.5, c703.ink, 'middle', '700'))
  g.push(somXDot(cx + 133.4166406 * k, cy, c703.teal, 4.5))
  g.push(somXTxt(cx + 133.4166406 * k, cy - 10, 'eps_1 223.4166406', 9.5, c703.teal, 'middle', '700'))
  g.push(somXDot(cx - 133.4166406 * k, cy, c703.orange, 4.5))
  g.push(somXTxt(cx - 133.4166406 * k, cy - 10, 'eps_2 −43.4166406', 9.5, c703.orange, 'middle', '700'))
  g.push(somXDot(cx + 220 * k, cy + 30 * k, c703.amber, 4))
  g.push(somXTxt(cx + 220 * k + 6, cy + 30 * k + 4, 'a', 9.5, c703.amber, 'start', '700'))
  g.push(somXDot(cx + 60 * k, cy + 130 * k, c703.teal, 4))
  g.push(somXTxt(cx + 60 * k - 8, cy + 130 * k + 10, 'b', 9.5, c703.teal, 'end', '700'))
  g.push(somXDot(cx - 40 * k, cy - 30 * k, c703.orange, 4))
  g.push(somXTxt(cx - 40 * k - 8, cy - 30 * k - 6, 'c', 9.5, c703.orange, 'end', '700'))
  g.push(somXTxt(200, 216, '2 theta_p −12.9946168 on the circle; theta_p −6.4973084', 9.5, c703.mid))
  // right: the physical element with the principal direction
  g.push(somXLine(400, 40, 400, 210, c703.sep, 1.3, '6 5'))
  const ex = 480, ey = 130
  g.push(somXRect(ex - 45, ey - 45, 90, 90, c703.white, c703.ink, 1.6, 3))
  g.push(somXLine(ex - 60, ey, ex + 60, ey, c703.tealInk, 1.3, '5 4'))
  g.push(somXTxt(ex + 66, ey + 4, 'x', 10, c703.tealInk, 'start', '700'))
  const ang = 6.4973084 * Math.PI / 180
  g.push(somXLine(ex - 62 * Math.cos(ang), ey + 62 * Math.sin(ang), ex + 62 * Math.cos(ang), ey - 62 * Math.sin(ang), c703.red, 2.2))
  g.push(somXTxt(ex + 48, ey - 40, 'eps_1', 9.5, c703.red, 'start', '700'))
  g.push(somXTxt(ex - 20, ey + 66, '6.4973084 deg CLOCKWISE from x', 9.5, c703.red, 'middle', '700'))
  g.push(somXPill(480, 220, 'eps_1 223.4166406', 10))
  return somXSvg(560, 242, 'Solution diagram: the WS7 strain circle resolved to scale with centre 90, principal strains 223.4166406 and minus 43.4166406 microstrain, the three gauge points marked, and beside it the physical element whose principal tensile axis lies 6.4973084 degrees clockwise from the x axis.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonSom703: Lesson = {
  id: 'som-strain-gauges-rosettes',
  number: '7.3',
  title: 'Strain Gauges and Rosettes',
  concepts: ['strain gauge', 'gauge factor', 'rosette', 'rectangular rosette', 'delta rosette', 'strain resolution', 'principal strains from rosettes', 'the stress pipeline'],
  objectives: [
    'Read a bonded gauge: resistance tracks its own axial strain through the gauge factor, and a bridge turns that into a voltage',
    'Resolve a full plane-strain state from a 45 deg rectangular rosette and read its circle, signs included',
    'Resolve the same state from a 60 deg delta rosette and know when the equal-angle wiring wins',
    'Walk the full pipeline: three voltages to strains to circle to principal stresses through Hooke',
  ],
  prerequisites: ['som-mohrs-circle-plane-strain'],
  sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'gere-goodno-mechanics-of-materials'],
  blocks: [
    { kind: 'heading', text: 'The Gauge: Reading Strain Through Resistance' },
    { kind: 'para', text: 'Chapter 7 so far has been a theory of states — stress states in 7.1, strain states in 7.2 — and every one of them was given, never measured. This lesson measures. The instrument is the bonded strain gauge: a metal-grid resistor cemented to the surface whose resistance tracks its own axial strain through a gauge factor of about 2, with a Wheatstone bridge converting that resistance change into a voltage the data system reads. Everything else in the lesson — rosettes, circles, Hooke — is bookkeeping stacked on top of that one electrical fact.' },
    { kind: 'para', text: 'Figure F1 shows the anatomy. The sensitive element is a serpentine grid of thin metallic foil — the zigzag packs a long conductor into a small patch — mounted on a paper backing that cements to the specimen and electrically isolates it, with two leadwires carrying the grid\u2019s resistance out to the bridge. The bridge reports the dimensionless change dR/R = GF · eps, with GF the gauge factor calibrated at about 2.0 for metal foil, so the whole chain from stretch to resistance to voltage is a straight line with no guesswork in it. The one property to burn in early: the grid is a ONE-DIRECTION instrument. However the surface deforms, the gauge reports the normal strain along its own grid axis and nothing else — and that single-mindedness is exactly what the rosette will exploit.' },
    { kind: 'figure', caption: 'Figure F1 — Gauge anatomy: the serpentine metallic grid on its backing, leadwires to the Wheatstone bridge, one measurement axis', svg: somXF1() },
    { kind: 'para', text: 'Read Figure F1 with the electrical story in the margin: elongating the grid makes the conductor longer and thinner, resistance rises, the bridge unbalances, and the voltage shift is proportional to the strain through the gauge factor. The grid\u2019s averaging character is worth noticing now, because it returns later as an honest limit: the reading is the average strain over the grid\u2019s active length, a blessing on uniform surfaces and a quiet distortion where strain changes steeply along the grid. And notice the direction discipline in the figure — the grid axis is drawn as one arrow, because that arrow is the only direction this instrument can see.' },
    { kind: 'terms', items: [
      { term: 'Strain gauge', def: 'A bonded metal-grid resistor cemented to a surface; stretching the grid along its axis changes its electrical resistance, and that resistance change reports the normal strain in the grid\u2019s own direction and no other.' },
      { term: 'Gauge factor', def: 'The calibration constant GF in dR/R = GF · eps — about 2.0 for metal foil, quoted on every gauge datasheet; it converts the measured resistance change into strain in one division.' },
      { term: 'Wheatstone bridge', def: 'The four-arm resistor circuit that turns a tiny dR/R into a readable bridge voltage; it is the electrical front end of every strain gauge channel and the first box of the pipeline.' },
      { term: 'Rosette', def: 'Three gauges bonded at ONE point at three known angles; three readings give three transformation equations, and solving them recovers the full plane-strain state eps_x, eps_y, gamma_xy at that point.' },
      { term: 'Rectangular rosette', def: 'The 45 deg wiring — gauges at 0, 45 and 90 deg; the 0 and 90 deg gauges read eps_x and eps_y directly and the 45 deg gauge isolates the shear: gamma_xy = 2 eps_45 − (eps_0 + eps_90).' },
      { term: 'Delta rosette', def: 'The 60 deg wiring — gauges at 0, 60 and 120 deg with equal-angle symmetry and the invariant eps_a + eps_b + eps_c = 3 eps_avg; the natural choice when no axis is favoured.' },
      { term: 'Transverse sensitivity', def: 'A real grid responds slightly to strain perpendicular to its axis (typically about one percent); datasheets quote a correction factor, and precision work applies it — the honest small print of the one-direction story.' },
      { term: 'Resolution pipeline', def: 'The full measurement walk: three bridge voltages to three strains, ledger to eps_x/eps_y/gamma_xy, circle to principal strains and theta_p, Hooke to principal stresses — this lesson\u2019s spine, drawn in Figure F6.' },
    ] },
    { kind: 'heading', text: 'One Gauge, One Direction: The Rosette\u2019s Atom' },
    { kind: 'para', text: 'Seat 7.2\u2019s transformation equation is the gauge\u2019s instruction sheet. A gauge bonded at angle theta does not measure eps_x or eps_y or any named component — it measures the normal strain in ITS direction: eps(theta) = eps_avg + R_eps · cos(2 theta_p − 2 theta), the same law that built the strain circle, read at one angle. Every rosette result in this lesson is that equation applied three times at three angles; nothing more, nothing less. The WS9 witness runs it once: one gauge, bonded at 30 deg, on the carried beam-point strain state (eps_x 15.0, eps_y −4.5, gamma_xy 4.095 microstrain, whose circle has eps_avg 5.25, R_eps 9.9626681 and theta_p 5.9298896 deg from seat 7.2).' },
    { kind: 'example', title: 'Worked example — WS9: one gauge at 30 deg reads one number', steps: [
      'The carried WS5 state: eps_x 15.0, eps_y −4.5, gamma_xy 4.095 microstrain; its circle: eps_avg 5.25, R_eps 9.9626681, theta_p 5.9298896 deg.',
      'Gauge equation at theta = 30 deg: eps(30) = eps_avg + R_eps · cos(2 theta_p − 60 deg) = 5.25 + 9.9626681 · cos(11.8597791 deg − 60 deg).',
      'Cosine road: cos(−48.1402209 deg) times 9.9626681 gives 6.6481870, so eps(30) = 5.25 + 6.6481870 = 11.898187 microstrain.',
      'Component road (the same equation unfolded): eps = 5.25 + 9.75 · cos 60 deg + 2.0475 · sin 60 deg = 5.25 + 4.875 + 1.7731870 = 11.8981870 microstrain.',
      'Both roads agree to 1e-15 — one equation, one number — and the number is ONE equation in the state\u2019s THREE unknowns, which is why a rosette buys three gauges.',
    ], answer: 'eps(30 deg) = 11.898187 microstrain on the WS5 beam-point state — the rosette\u2019s atom, cosine road and component road agreeing to 1e-15.' },
    { kind: 'figure', caption: 'Figure F2 — The WS9 atom: one gauge bonded at 30 deg reports 11.898187 microstrain on the carried beam-point state', svg: somXF2() },
    { kind: 'para', text: 'Figure F2 stages the atom. On the element the gauge sits at 30 deg from the x axis, obediently reporting the normal strain along its own tilted axis; on the right the equation does the work, and the two roads — the cosine form straight from the circle and the component form with eps_avg, the half-difference and gamma_xy/2 — land on the same 11.898187. Notice what the reading is NOT: not eps_avg (5.25), not eps_1 (15.2126681), not any single component — it is a genuine mixture of all three unknowns, which is precisely why one reading cannot be inverted. One equation, three unknowns: the rosette exists to buy the other two equations, and the next section cashes them.' },
    { kind: 'heading', text: 'The 45 Degree Rosette: Three Readings, One State' },
    { kind: 'para', text: 'Bond three gauges at one point at 0, 45 and 90 deg and you hold three equations — eps(0), eps(45), eps(90) in the transformation law — with the state\u2019s three unknowns eps_x, eps_y, gamma_xy inside them. This is the rectangular rosette, and its angles are chosen so the algebra collapses to three lines. Gauges a (0 deg) and c (90 deg) read the normal components directly, eps_x = eps_a and eps_y = eps_c, because the shear term vanishes on the axes. The 45 deg gauge is the shear detector: its reading mixes eps_avg with gamma_xy/2 and nothing else, so rearranging isolates gamma_xy = 2 eps_b − eps_a − eps_c — one subtraction away from a complete state.' },
    { kind: 'figure', caption: 'Figure F3 — The 45 deg rosette wired: gauges a/b/c at 0/45/90 deg reading 220/60/−40 microstrain (the WS7 witness)', svg: somXF3() },
    { kind: 'para', text: 'Figure F3 wires the WS7 witness: three gauges sharing point O, axes fanned 0/45/90, reading 220, 60 and −40 microstrain. The ledger box on the right is the entire resolution: the 0 and 90 deg readings hand over eps_x = 220 and eps_y = −40 untouched, and the 45 deg reading delivers gamma_xy = 2 × 60 − 220 − (−40) = 120 − 180 = −60 micro-rad. Three voltages, three lines of arithmetic, one complete plane-strain state — that is the rectangular rosette\u2019s whole magic, and the derivation block below shows the third line is earned from the transformation equation, not memorised off a card.' },
    { kind: 'example', title: 'Worked example — WS7: the 45 deg rosette resolved', steps: [
      'Readings: eps_a 220 at 0 deg, eps_b 60 at 45 deg, eps_c −40 at 90 deg — three equations, three unknowns, one point.',
      'Normals: eps_x = eps_a = 220 microstrain; eps_y = eps_c = −40 microstrain.',
      'Shear: gamma_xy = 2 eps_b − eps_a − eps_c = 120 − 180 = −60 micro-rad — NEGATIVE, and the sign is about to steer the principal axis.',
      'Circle: centre (220 − 40)/2 = 90; R = sqrt(130² + 30²) = 133.4166406; so eps_1 = 223.4166406 and eps_2 = −43.4166406 microstrain.',
      'Direction: tan 2 theta_p = gamma_xy/(eps_x − eps_y) = −60/260 = −0.2307692, so 2 theta_p = −12.9946168 deg and theta_p = −6.4973084 deg — CLOCKWISE; gamma_max = 2R = 266.8332813 micro-rad.',
    ], answer: 'eps_x 220, eps_y −40, gamma_xy −60 micro-rad; centre 90, R 133.4166406, eps_1 223.4166406, eps_2 −43.4166406 microstrain, theta_p −6.4973084 deg, gamma_max 266.8332813 micro-rad.' },
    { kind: 'table', caption: 'The 45 deg resolution ledger — each reading, each claim, each sign carried', head: ['Reading', 'Angle', 'Feeds', 'Value (WS7)'], rows: [
      ['eps_a', '0 deg', 'eps_x directly', '220 microstrain'],
      ['eps_b', '45 deg', 'gamma_xy = 2 eps_b − eps_a − eps_c', '−60 micro-rad'],
      ['eps_c', '90 deg', 'eps_y directly', '−40 microstrain'],
      ['centre', '—', '(eps_x + eps_y)/2', '90 microstrain'],
      ['R_eps', '—', 'sqrt of half-difference² + (gamma_xy/2)²', '133.4166406 micro'],
      ['theta_p', '—', 'half of atan(gamma_xy/(eps_x − eps_y))', '−6.4973084 deg'],
    ] },
    { kind: 'derivation', title: 'gamma_xy = 2 eps_45 − (eps_0 + eps_90), Earned', statement: 'For any plane-strain state, a gauge at 45 deg satisfies 2 eps_45 = eps_x + eps_y + gamma_xy; hence gamma_xy = 2 eps_45 − (eps_0 + eps_90).', steps: [
      { label: 'The transformation equation at angle theta', formula: '\\varepsilon(\\theta) = \\tfrac{\\varepsilon_x+\\varepsilon_y}{2} + \\tfrac{\\varepsilon_x-\\varepsilon_y}{2}\\cos 2\\theta + \\tfrac{\\gamma_{xy}}{2}\\sin 2\\theta', explanation: 'Seat 7.2\u2019s equation: the normal strain in direction theta is the average strain, plus the half-difference weighted by cos 2 theta, plus gamma_xy/2 weighted by sin 2 theta. A gauge bonded at theta reads exactly this quantity — the equation is the gauge\u2019s calibration against the state.' },
      { label: 'Gauge at 0 deg', formula: '\\varepsilon_0 = \\varepsilon_x', explanation: 'With theta = 0 the cosine term adds the full half-difference and the sine term vanishes, so the average and the half-difference reassemble into eps_x: the 0 deg gauge reads the x normal directly, with no shear riding along.' },
      { label: 'Gauge at 90 deg', formula: '\\varepsilon_{90} = \\varepsilon_y', explanation: 'Theta = 90 deg flips the geometry: cos 180 deg = −1 subtracts the half-difference and sin 180 deg = 0, so the pair reassembles into eps_y — the 90 deg gauge reads the y normal, again shear-free.' },
      { label: 'Gauge at 45 deg', formula: '\\varepsilon_{45} = \\tfrac{\\varepsilon_x+\\varepsilon_y}{2} + \\tfrac{\\gamma_{xy}}{2}', explanation: 'Cos 90 deg = 0 silences the difference term and sin 90 deg = 1 leaves gamma_xy/2 standing alone with the average: the 45 deg reading is pure mean plus pure shear-half, which is exactly why it exists — it is the only one of the three gauges that has seen gamma_xy.' },
      { label: 'Solve for gamma_xy', formula: '\\gamma_{xy} = 2\\varepsilon_{45} - (\\varepsilon_0 + \\varepsilon_{90})', explanation: 'Double the 45 deg reading and subtract the two normal readings; every eps_x and eps_y cancels and gamma_xy stands alone. For WS7: 2 × 60 − (220 + (−40)) = 120 − 180 = −60 micro-rad — the ledger line, now earned rather than quoted.' },
    ], result: 'gamma_xy = 2 eps_45 − (eps_0 + eps_90): the 45 deg gauge is the shear detector, and the rectangular rosette resolves a full state in three lines.' },
    { kind: 'callout', tone: 'exam', title: 'The sign story: negative gamma swings CLOCKWISE', text: 'The WS7 gamma_xy came out −60 micro-rad, and that minus sign is not bookkeeping — it is geometry. Tan 2 theta_p = −60/260 puts 2 theta_p at −12.9946168 deg, so theta_p = −6.4973084 deg: the principal tensile axis leaves the x axis rotating CLOCKWISE, toward gauge c\u2019s compressive side and away from gauge a\u2019s tensile one. Students who drop the sign quote +6.4973084 and draw the axis on the wrong side of the x axis — a wrong answer wearing right-looking digits. The discipline, in three habits: carry the sign of gamma_xy through the arctangent; plot gamma_xy/2 WITH its sign on the circle (gauge a\u2019s point sits at (220, −30), below the eps axis, and that below-ness IS the clockwise swing drawn); and let the circle\u2019s geometry echo the metal\u2019s. A rosette is a sign machine — it resolves magnitudes AND directions, and the direction is half the answer.' },
    { kind: 'figure', caption: 'Figure F4 — The 45 resolution map: the ledger from three readings to the state, and the strain circle to scale with theta_p −6.4973084 deg marked', svg: somXF4() },
    { kind: 'para', text: 'Figure F4 assembles the resolution. The left ledger walks each reading to its claim and every line lands on the pinned value; the right panel draws the circle to scale — centre 90, radius 133.4166406 — with the three gauge points plotted at (eps, gamma_xy/2) with the sign carried, so gauge a at (220, −30) sits BELOW the eps axis and gauge c at (−40, +30) above it. The principal diameter reads eps_1 223.4166406 on the right and eps_2 −43.4166406 on the left, the dashed radius to gauge a makes the −12.9946168 deg (2 theta) angle with the eps axis, and gamma_max = 2R = 266.8332813 micro-rad waits at the circle\u2019s top and bottom. A figure like this is the exam answer before any words: state, circle, direction, all from three voltages.' },
    { kind: 'heading', text: 'The 60 Degree Delta Rosette: The Equal-Angle Alternative' },
    { kind: 'para', text: 'The rectangular rosette leans on the x and y axes: two of its three gauges sit ON them. The delta rosette removes that favouritism — three gauges at one point at 0, 60 and 120 deg, evenly fanned like the arms of a peace sign, so no direction is privileged and the pattern has threefold symmetry. The price is slightly heavier algebra: no gauge sits on the y axis any more, so eps_y and gamma_xy must be extracted from combinations of all three readings. The reward is a beautiful invariant: because 60 + 60 + 120 spreads the three directions symmetrically, the readings always sum to three times the average strain — eps_a + eps_b + eps_c = 3 eps_avg — a free checksum the rectangular wiring cannot offer.' },
    { kind: 'para', text: 'The resolution formulas are worth writing once, slowly. With eps_a at 0 deg, eps_b at 60 deg and eps_c at 120 deg: eps_x = eps_a (the axis gauge still reads a normal directly); eps_y = (2(eps_b + eps_c) − eps_a)/3, built from the two off-axis readings; and gamma_xy = 2(eps_b − eps_c)/sqrt(3), the difference of the off-axis pair amplified by the 60 deg geometry. The symmetric sum drops out of the first two lines automatically — add them and the eps_y formula plus eps_a rebuilds 3 eps_avg — which is why the invariant works for EVERY strain state, not just special ones.' },
    { kind: 'figure', caption: 'Figure F5 — The 60 deg delta rosette wired: readings 150/−30/−60 at 0/60/120 deg, with the invariant sum 60 = 3 eps_avg (the WS8 witness)', svg: somXF5() },
    { kind: 'para', text: 'Figure F5 wires the WS8 witness: gauges a, b, c at 0, 60, 120 deg reading 150, −30 and −60 microstrain, and the invariant box checking the sum — 150 − 30 − 60 = 60 = 3 × 20, since this state\u2019s average strain is (150 − 110)/2 = 20 microstrain. The resolved state reads eps_x 150, eps_y −110, gamma_xy 34.6410162 micro-rad, and the circle follows immediately: centre 20, R 131.1487705, eps_1 151.1487705, eps_2 −111.1487705, gamma_max 262.2975410 micro-rad. Three readings, a slightly heavier ledger, the same complete state — the delta is the rectangular rosette\u2019s equal, not its understudy.' },
    { kind: 'example', title: 'Worked example — WS8: the delta rosette resolved to stresses', steps: [
      'Readings: eps_a 150 at 0 deg, eps_b −30 at 60 deg, eps_c −60 at 120 deg microstrain; invariant check: 150 − 30 − 60 = 60 = 3 eps_avg, so eps_avg 20.',
      'Normals: eps_x = eps_a = 150; eps_y = (2(eps_b + eps_c) − eps_a)/3 = (2(−90) − 150)/3 = −330/3 = −110 microstrain.',
      'Shear: gamma_xy = 2(eps_b − eps_c)/sqrt(3) = 2(30)/1.7320508 = 34.6410162 micro-rad — positive this time, so the principal axis swings counterclockwise (2 theta_p = 7.5890895 deg, theta_p 3.7945447 deg, python-verified).',
      'Circle: centre (150 − 110)/2 = 20; R = sqrt(130² + 17.3205081²) = 131.1487705; eps_1 151.1487705, eps_2 −111.1487705 microstrain; gamma_max 2R = 262.2975410 micro-rad.',
      'Hooke (E 200 GPa, nu 0.30): sigma_1 = E(eps_1 + nu eps_2)/(1 − nu²) = 25.8910196 MPa; sigma_2 = −14.4624482 MPa — a tension-compression principal pair from three voltages.',
    ], answer: 'eps_x 150, eps_y −110, gamma_xy 34.6410162 micro-rad; centre 20, R 131.1487705, eps_1 151.1487705, eps_2 −111.1487705 microstrain, gamma_max 262.2975410 micro-rad; Hooke: sigma_1 25.8910196 MPa, sigma_2 −14.4624482 MPa.' },
    { kind: 'table', caption: 'The two wirings compared — same physics, different algebra, different natural habitat', head: ['Property', '45 deg rectangular', '60 deg delta'], rows: [
      ['Gauge angles', '0 / 45 / 90', '0 / 60 / 120'],
      ['Normals', 'eps_x = eps_a, eps_y = eps_c — direct', 'eps_x = eps_a; eps_y = (2(eps_b + eps_c) − eps_a)/3'],
      ['Shear', 'gamma_xy = 2 eps_b − eps_a − eps_c', 'gamma_xy = 2(eps_b − eps_c)/sqrt(3)'],
      ['Invariant', 'none as clean', 'eps_a + eps_b + eps_c = 3 eps_avg (WS8: 60)'],
      ['Natural habitat', 'axes known and aligned with the structure', 'near-hydrostatic states, no favoured axis'],
      ['WS witness', 'WS7: 220/60/−40, centre 90, R 133.4166406', 'WS8: 150/−30/−60, centre 20, R 131.1487705'],
    ] },
    { kind: 'para', text: 'When does the delta win? Two habitats, both honest. Near-hydrostatic states — where eps_x and eps_y are close and the strain circle is small — punish any wiring that leans its accuracy on one axis, while the delta\u2019s equal angles spread the sensitivity evenly and its invariant catches a bad channel instantly: if the three readings do not sum to 3 eps_avg, something is wrong with the instrumentation, not the state. And whenever the structure\u2019s directions are unknown or untrustworthy — a cast casing, a forged fitting, a patch of unknown residual stress — the symmetric fan measures the point without pretending anyone knew where the axes were. The rectangular rosette keeps the crown where axes ARE known: on beams and bars whose x axis is drawn for you, its direct-reading normals are faster and its 45 deg gauge is the shear detector.' },
    { kind: 'heading', text: 'Hooke Closes the Pipeline: From Strains to Stresses' },
    { kind: 'para', text: 'The rosette ends its own story at a strain state — but structures are designed in stress language, and seat 7.2 built the bridge. The free surface a rosette is bonded to carries plane stress (sigma_z = 0 there), and Hooke\u2019s plane-stress pair converts the principal strains directly: sigma_1 = E(eps_1 + nu eps_2)/(1 − nu²) and sigma_2 = E(eps_2 + nu eps_1)/(1 − nu²), with the Poisson term mixing each principal strain with its partner. Because Hooke is isotropic, the principal DIRECTIONS coincide — the strain circle\u2019s theta_p is the stress circle\u2019s theta_p, which is why seat 7.2 could carry one angle across two alphabets. The worked WS7 numbers show the walk landing exactly on the carried stress register.' },
    { kind: 'example', title: 'Worked example — WS7 to stress: Hooke with a two-road tau_max', steps: [
      'Inputs from the WS7 circle: eps_1 223.4166406, eps_2 −43.4166406 microstrain; E 200 GPa, nu 0.30.',
      'sigma_1 = 200000 × (223.4166406 + 0.3 × (−43.4166406))e-6 / 0.91 = 200000 × 210.3916484e-6 / 0.91 = 46.2399227 MPa.',
      'sigma_2 = 200000 × (−43.4166406 + 0.3 × 223.4166406)e-6 / 0.91 = 200000 × 23.6083516e-6 / 0.91 = 5.1886487 MPa.',
      'tau_max road one: (sigma_1 − sigma_2)/2 = (46.2399227 − 5.1886487)/2 = 20.5256370 MPa.',
      'tau_max road two (the rosette shortcut): E · R_eps/(1 + nu) = 200000 × 133.4166406e-6 / 1.3 = 26.6833281 / 1.3 = 20.5256370 MPa — the same, because Hooke maps the strain circle\u2019s radius onto the stress circle\u2019s radius through one scale factor.',
    ], answer: 'sigma_1 46.2399227 MPa, sigma_2 5.1886487 MPa, tau_max 20.5256370 MPa — road one (stress pair) and road two (E·R_eps/(1 + nu)) agree exactly.' },
    { kind: 'figure', caption: 'Figure F6 — The full pipeline on the WS7 numbers: three voltages to strain state to circle to Hooke to stresses', svg: somXF6() },
    { kind: 'para', text: 'Figure F6 is the lesson\u2019s spine drawn as four stations. Station one is electrical: three gauges, three bridge voltages, each converted to a strain through its gauge factor. Station two is the ledger: the rosette algebra of this lesson compresses three readings into eps_x 220, eps_y −40, gamma_xy −60 and immediately into centre 90 and R 133.4166406. Station three is the circle, reading eps_1 223.4166406 and eps_2 −43.4166406 with the clockwise theta_p marked. Station four is Hooke, delivering sigma_1 46.2399227, sigma_2 5.1886487 and tau_max 20.5256370 MPa. The exam\u2019s favourite question is simply this figure walked in prose — practice it until each arrow is one sentence.' },
    { kind: 'heading', text: 'The Honest Limits of a Bonded Grid' },
    { kind: 'para', text: 'State the limits as honestly as the resolution. The grid AVERAGES: a gauge reports the mean strain over its active length, so on a steep gradient — beside a hole, at a weld toe, across a beam\u2019s depth in one short gauge — the reading under-reports the peak it straddles; short gauges localize, and placement is a measurement decision, not an afterthought. Temperature changes resistance too, and a bridge cannot tell thermal dR from mechanical dR: precision work bonds a dummy gauge on an unstressed piece of the same material in the same thermal environment and lets the bridge cancel the drift. And the one-direction story has small print — transverse sensitivity means a real grid also answers, by about one percent, to strain across its axis, with the datasheet factor as the correction.' },
    { kind: 'para', text: 'One point per rosette is the deepest limit: everything in this lesson resolves ONE point\u2019s state — three gauges share O, and a rosette elsewhere on the structure tells you nothing about this one. Full-field questions want many rosettes or optical methods; the rosette is a point instrument, priced and deployed accordingly. What it loses in coverage it pays back in honesty: carried to the live structure, the machine works. A 45 deg rosette bonded on the tension side of the carried four-point beam at x = 1 m reads eps_0 15.0, eps_45 7.2975 and eps_90 −4.5 microstrain — and the resolution below recovers the seat 7.2 register EXACTLY, python-verified: eps_45 = eps_avg + gamma_xy/2 = 5.25 + 2.0475 = 7.2975, the measured middle gauge agreeing with the theory it never knew about.' },
    { kind: 'example', title: 'Worked example — the beam rosette: measurement meets the carried register', steps: [
      'The setup: a 45 deg rosette on the tension side of the carried four-point beam at x = 1 m reads eps_0 15.0, eps_45 7.2975, eps_90 −4.5 microstrain.',
      'Normals: eps_x = 15.0, eps_y = −4.5; shear: gamma_xy = 2 × 7.2975 − 15.0 − (−4.5) = 14.595 − 10.5 = 4.095 micro-rad.',
      'Circle: centre 5.25, R_eps 9.9626681, eps_1 15.2126681, eps_2 −4.7126681 microstrain, theta_p 5.9298896 deg — the WS5 register, reproduced from measurements alone.',
      'Hooke: sigma_1 = 200000 × (15.2126681 + 0.3 × (−4.7126681))e-6 / 0.91 = 3.0327182 MPa; sigma_2 = −0.0327182 MPa — the WS6 stress pair, to the seventh decimal.',
      'The moral: the WS9 atom at 30 deg on this same state read 11.898187; three gauges at 0/45/90 recovered EVERYTHING — the pipeline is not theory about measurement, it is measurement.',
    ], answer: 'The beam rosette resolves eps_x 15.0, eps_y −4.5, gamma_xy 4.095 micro-rad, circle centre 5.25 and R_eps 9.9626681, eps_1 15.2126681, eps_2 −4.7126681 microstrain, and Hooke lands on sigma_1 3.0327182, sigma_2 −0.0327182 MPa — the carried WS5/WS6 pins exactly.' },
    { kind: 'exercises', title: 'Seat 7.3 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'The WS9 atom re-aimed: on the carried beam-point state (eps_x 15.0, eps_y −4.5, gamma_xy 4.095 microstrain; eps_avg 5.25, R_eps 9.9626681, theta_p 5.9298896 deg), a gauge is bonded at 60 deg. Compute eps(60 deg).', solution: [
          'Gauge equation: eps(60 deg) = eps_avg + R_eps · cos(2 theta_p − 120 deg) = 5.25 + 9.9626681 · cos(11.8597791 − 120 deg).',
          'Component road: eps = 5.25 + 9.75 · cos 120 deg + 2.0475 · sin 120 deg = 5.25 − 4.875 + 1.7731870.',
          'Both roads give 2.1481870 microstrain (python-verified; agreement to 1e-15).',
          'The reading collapsed from the 30 deg atom\u2019s 11.898187: rotating the gauge 30 deg further carried it from the stretched quadrant toward the compressed one.',
          'Still one equation of three — a gauge at ANY angle, 60 deg included, cannot resolve the state alone.',
        ], answer: 'eps(60 deg) = 2.1481870 microstrain — both roads agree; still a single equation, not a state.' },
        { q: 'Substitute the WS7 readings (eps_a 220 at 0 deg, eps_b 60 at 45 deg, eps_c −40 at 90 deg) into the resolution ledger: extract eps_x, eps_y, gamma_xy and the circle centre, stating which gauge feeds which unknown.', solution: [
          'eps_x = eps_a = 220 microstrain: the 0 deg gauge reads the x normal directly, shear-free.',
          'eps_y = eps_c = −40 microstrain: the 90 deg gauge reads the y normal directly.',
          'gamma_xy = 2 eps_b − eps_a − eps_c = 120 − 180 = −60 micro-rad: only the 45 deg gauge has seen the shear.',
          'Centre: (eps_x + eps_y)/2 = (220 − 40)/2 = 90 microstrain.',
          'Three readings, three lines, one state — the substitution IS the rosette.',
        ], answer: 'eps_x 220, eps_y −40, gamma_xy −60 micro-rad, centre 90 microstrain.' },
        { q: 'A gauge with gauge factor 2.00 rides a bridge that reads a resistance change of 240 micro-ohm per ohm. Compute the strain it reports, and state what the same resistance change would read if the gauge factor were 2.10.', solution: [
          'Gauge law: dR/R = GF · eps, so eps = (dR/R)/GF = 240e-6 / 2.00.',
          'eps = 120.0000000 microstrain — one division, the datasheet constant doing all the work.',
          'At GF 2.10 the same 240 micro-ohm per ohm reads eps = 240e-6/2.10 = 114.2857143 microstrain (division verified).',
          'The strain is INVERTED in the gauge factor: underestimating GF overestimates strain, and vice versa, proportionally.',
          'That is why the GF line on the datasheet is calibration, not decoration — every downstream number scales by it.',
        ], answer: 'eps = 120.0000000 microstrain at GF 2.00; the same resistance change at GF 2.10 reads 114.2857143 microstrain.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Invert the ledger: the carried beam point at x = 1 m reads eps_0 15.0, eps_45 7.2975, eps_90 −4.5 microstrain. Recover gamma_xy in one line and check it against the carried register.', solution: [
          'One line: gamma_xy = 2 eps_45 − (eps_0 + eps_90) = 14.595 − (15.0 + (−4.5)).',
          '= 14.595 − 10.5 = 4.095 micro-rad.',
          'The carried register says gamma_xy = tau_xy/G = 4.095 micro-rad exactly — the inversion lands on the engine pin.',
          'The check certifies both ends at once: the rosette algebra AND the seat 7.2 state it measures.',
          'Note the middle gauge earned its keep — without eps_45 there is no shear information anywhere in the pair.',
        ], answer: 'gamma_xy = 2 × 7.2975 − 10.5 = 4.095 micro-rad, matching the carried register exactly.' },
        { q: 'Gauge-at-angle inversion: on the WS7 resolved state (eps_x 220, eps_y −40, gamma_xy −60 microstrain system), predict what a gauge bonded at 30 deg reads — at 7 decimals.', solution: [
          'State to circle: eps_avg 90, half-difference 130, gamma_xy/2 = −30, R_eps 133.4166406, theta_p −6.4973084 deg.',
          'Gauge equation: eps(30 deg) = 90 + 130 · cos 60 deg + (−30) · sin 60 deg = 90 + 65 − 25.9807621.',
          'eps(30 deg) = 129.0192379 microstrain (python-verified; the cosine road agrees).',
          'Sanity: the reading sits between the centre 90 and eps_1 223.4166406 — a 30 deg gauge leans toward the tensile principal direction.',
          'The inversion direction matters: state to reading is deterministic; reading to state needs three gauges.',
        ], answer: 'eps(30 deg) = 129.0192379 microstrain on the WS7 state.' },
        { q: 'Hooke inversion: from the WS7 circle (eps_1 223.4166406, eps_2 −43.4166406 microstrain), compute sigma_1 in one substitution (E 200 GPa, nu 0.30), and say why sigma_1 does NOT ride on eps_1 alone.', solution: [
          'Hooke plane stress: sigma_1 = E(eps_1 + nu · eps_2)/(1 − nu²).',
          'Numerator: 223.4166406 + 0.3 × (−43.4166406) = 223.4166406 − 13.0249922 = 210.3916484 microstrain.',
          'sigma_1 = 200000 × 210.3916484e-6 / 0.91 = 46.2399227 MPa — the engine pin.',
          'The nu · eps_2 term is why: the transverse compression POISONS the tensile direction, so sigma_1 comes out below E · eps_1 alone.',
          'Drop the Poisson term and you inflate the stress — the uniaxial habit misapplied to a plane-stress state.',
        ], answer: 'sigma_1 = 200000 × 210.3916484e-6/0.91 = 46.2399227 MPa — the Poisson mixing of eps_2 is structural, not optional.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The delta chain: resolve the WS8 readings (150, −30, −60 microstrain at 0/60/120 deg) all the way to the circle — eps_x, eps_y, gamma_xy, centre, R, eps_1, eps_2, gamma_max — checking the invariant on the way.', solution: [
          'Invariant: 150 + (−30) + (−60) = 60 = 3 eps_avg, so eps_avg = 20 — the checksum passes before any algebra.',
          'eps_x = eps_a = 150; eps_y = (2(eps_b + eps_c) − eps_a)/3 = (−180 − 150)/3 = −110 microstrain.',
          'gamma_xy = 2(eps_b − eps_c)/sqrt(3) = 2(30)/1.7320508 = 34.6410162 micro-rad.',
          'Circle: centre (150 − 110)/2 = 20; R = sqrt(130² + 17.3205081²) = 131.1487705 microstrain.',
          'Principal reads: eps_1 = 20 + 131.1487705 = 151.1487705; eps_2 = −111.1487705 microstrain; gamma_max = 2R = 262.2975410 micro-rad.',
        ], answer: 'eps_x 150, eps_y −110, gamma_xy 34.6410162 micro-rad; centre 20, R 131.1487705, eps_1 151.1487705, eps_2 −111.1487705 microstrain, gamma_max 262.2975410 micro-rad.' },
        { q: 'Resolve WS7 to its principal DIRECTION and predict two readings: what does a gauge bonded AT theta_p read, and what does one at 30 deg read? Carry the negative-gamma sign discipline end to end. (Solution figure attached.)', figures: [{ caption: 'The WS7 circle resolved: centre 90, R 133.4166406, principal strains 223.4166406 and −43.4166406, with the physical element showing the eps_1 axis 6.4973084 deg clockwise from x.', svg: somXSol2() }], solution: [
          'State: eps_x 220, eps_y −40, gamma_xy −60; tan 2 theta_p = −60/260 = −0.2307692, so 2 theta_p = −12.9946168 deg and theta_p = −6.4973084 deg — the MINUS is kept.',
          'A gauge bonded exactly at theta_p measures the normal strain in the principal direction: eps(theta_p) = eps_avg + R_eps · cos(0) = 90 + 133.4166406 = 223.4166406 = eps_1 — it would read the maximum directly.',
          'Gauge at 30 deg: eps = 90 + 130 · cos 60 deg + (−30) · sin 60 deg = 129.0192379 microstrain (python-verified).',
          'The physical picture: the tensile axis leans 6.4973084 deg CLOCKWISE from x, toward the compressed gauge c — the negative gamma drew it there.',
          'Flip the sign of theta_p and every prediction lands on the wrong side of the x axis: sign discipline is not cosmetic.',
        ], answer: 'theta_p = −6.4973084 deg (clockwise); a gauge at theta_p reads eps_1 = 223.4166406; a gauge at 30 deg reads 129.0192379 microstrain.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The tau_max double road: for the WS7 state, compute tau_max by BOTH roads — (sigma_1 − sigma_2)/2 and E · R_eps/(1 + nu) — and judge why they must agree and what the shortcut skips.', solution: [
          'Road one: sigma_1 46.2399227, sigma_2 5.1886487 MPa, so (sigma_1 − sigma_2)/2 = 41.0512740/2 = 20.5256370 MPa.',
          'Road two: E · R_eps/(1 + nu) = 200000 × 133.4166406e-6 / 1.3 = 26.6833281 / 1.3 = 20.5256370 MPa.',
          'They must agree: Hooke in plane stress scales the strain circle\u2019s diameter onto the stress circle\u2019s by the single factor E/(1 + nu) — radius maps to radius.',
          'What the shortcut skips: it never forms sigma_1 or sigma_2 — two Hooke substitutions avoided, and the answer rides the rosette\u2019s R_eps directly.',
          'Judgment: use the shortcut as a CHECK, not a replacement — forming the stresses is the point of the pipeline; the radius road certifies it.',
        ], answer: 'Both roads give tau_max = 20.5256370 MPa; the shortcut is Hooke\u2019s radius-scaling E·R_eps/(1 + nu), valid because the principal directions coincide in isotropic plane stress.' },
        { q: 'Rosette selection under constraints: (a) a near-hydrostatic patch on a cast fitting with no known axes; (b) the tension face of a beam whose x axis is obvious. Which wiring wins each, and what does grid averaging do on a steep gradient? Defend both choices.', solution: [
          '(a) Delta: equal-angle symmetry measures the point without favouring any axis, and the invariant eps_a + eps_b + eps_c = 3 eps_avg instantly flags a failing channel on an unremarkable state.',
          '(b) Rectangular 45: with the beam axis known, eps_x and eps_y read directly and the 45 deg gauge is the shear detector — the fastest honest ledger on a drawn axis.',
          'Near-hydrostatic states shrink the strain circle; a wiring that leans its accuracy on one axis spends it where the circle is smallest, while the delta spreads the sensitivity evenly.',
          'Grid averaging: on a steep gradient the gauge reports the mean over its active length — it under-reads the peak it straddles, so shorten the gauge or move it off the cliff edge.',
          'Selection is a measurement decision: the wiring matches what you KNOW about the state; the gauge length matches what you FEAR about the gradient.',
        ], answer: '(a) delta — symmetry plus the invariant checksum; (b) rectangular 45 — direct normals and the shear detector; steep gradients under-read through grid averaging, so localize the gauge.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The beam rosette full pipeline: the 45 rosette on the tension side of the carried four-point beam at x = 1 m reads eps_0 15.0, eps_45 7.2975, eps_90 −4.5 microstrain. Resolve the state, read the circle, walk Hooke to stresses, and verify every number against the carried pins. (Solution figure attached.)', figures: [{ caption: 'The beam rosette wired with its readings 15.0 / 7.2975 / −4.5 microstrain, and the one-line eps_45 identity eps_avg + gamma_xy/2 = 5.25 + 2.0475.', svg: somXSol1() }], solution: [
          'Ledger: eps_x = 15.0, eps_y = −4.5, gamma_xy = 2 × 7.2975 − 15.0 + 4.5 = 4.095 micro-rad — the WS5 state to the last digit.',
          'Circle: centre 5.25; R_eps = sqrt(9.75² + 2.0475²) = 9.9626681; eps_1 15.2126681, eps_2 −4.7126681 microstrain; theta_p 5.9298896 deg.',
          'Hooke: sigma_1 = 200000 × (15.2126681 + 0.3 × (−4.7126681))e-6 / 0.91 = 3.0327182 MPa; sigma_2 = −0.0327182 MPa — the WS6 pair exactly.',
          'tau_max check: (sigma_1 − sigma_2)/2 = 1.5327182 MPa and E · R_eps/(1 + nu) = 200000 × 9.9626681e-6 / 1.3 = 1.5327182 MPa — both roads again.',
          'The solution figure shows the wiring and the eps_45 identity: 5.25 + 2.0475 = 7.2975 — the middle gauge\u2019s reading was the theory\u2019s prediction all along.',
        ], answer: 'eps_x 15.0, eps_y −4.5, gamma_xy 4.095 micro-rad; centre 5.25, R_eps 9.9626681, eps_1 15.2126681, eps_2 −4.7126681 microstrain, theta_p 5.9298896 deg; sigma_1 3.0327182, sigma_2 −0.0327182 MPa — every carried pin reproduced.' },
        { q: 'One gauge is not a rosette: the WS9 atom (a gauge at 30 deg on the WS5 state) read 11.898187 microstrain. Verify the reading by both roads, then argue precisely how many MORE gauges you need, at which angles, to recover the full state — and why 0/45/90 is a sufficient answer.', solution: [
          'Road one: 5.25 + 9.9626681 · cos(11.8597791 − 60 deg) = 5.25 + 6.6481870 = 11.898187 microstrain.',
          'Road two: 5.25 + 9.75 · cos 60 deg + 2.0475 · sin 60 deg = 11.8981870 — agreement to 1e-15 (python-verified).',
          'The state has three unknowns; the gauge equation is one linear equation in them — two more INDEPENDENT gauges are required.',
          'Any two further distinct angles would do algebraically; 0/45/90 is chosen because two readings become normals DIRECTLY and the third isolates gamma_xy with one subtraction — the ledger collapses to three lines.',
          'The general truth: N unknowns need N independent readings; the rosette is the minimal instrument, wired for legibility rather than bare sufficiency.',
        ], answer: 'The atom reads 11.898187 by both roads; the state needs two more independent gauges — 0/45/90 suffices because it makes eps_x, eps_y direct and gamma_xy a one-line subtraction.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The derivation essay: from the strain transformation equation, derive gamma_xy = 2 eps_45 − (eps_0 + eps_90); then generalize — write the three-equation system ANY rosette solves for arbitrary angles theta_1, theta_2, theta_3; and close with the delta\u2019s equal-angle resolution and its invariant, showing where 3 eps_avg comes from. Every WS number you quote must be the engine-pinned value.', solution: [
          'Start: eps(theta) = (eps_x + eps_y)/2 + ((eps_x − eps_y)/2) · cos 2 theta + (gamma_xy/2) · sin 2 theta — the equation a bonded gauge implements mechanically at its own angle.',
          'Angles 0/45/90: eps_0 = eps_x (the cosine reconstructs the half-difference, the sine vanishes); eps_90 = eps_y (the cosine flips sign); eps_45 = (eps_x + eps_y)/2 + gamma_xy/2 (the cosine vanishes, the sine = 1) — the only gauge that has seen gamma_xy.',
          'Solve: 2 eps_45 − (eps_0 + eps_90) = (eps_x + eps_y + gamma_xy) − (eps_x + eps_y) = gamma_xy; WS7 rides it: 2 × 60 − (220 + (−40)) = −60 micro-rad.',
          'Generalize: for arbitrary theta_1, theta_2, theta_3 the readings give three linear equations eps_i = eps_avg + ((eps_x − eps_y)/2) cos 2 theta_i + (gamma_xy/2) sin 2 theta_i in the unknowns eps_avg, the half-difference and gamma_xy/2 — solvable whenever the three 2 theta_i are distinct mod 180 deg.',
          'Delta close: at 0/60/120 the same system yields eps_x = eps_a, eps_y = (2(eps_b + eps_c) − eps_a)/3, gamma_xy = 2(eps_b − eps_c)/sqrt(3); summing the three readings cancels the direction-dependent cosine and sine parts of the symmetric fan, leaving eps_a + eps_b + eps_c = 3 eps_avg — WS8\u2019s 60 = 3 × 20, the invariant as a theorem.',
        ], answer: 'The 45 deg ledger line is earned from the transformation equation; any three distinct angles solve the three-equation linear system; the delta\u2019s symmetric fan cancels the oscillating terms so eps_a + eps_b + eps_c = 3 eps_avg always — 60 = 3 × 20 on WS8.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Seat 7.3 check', items: [
      { q: 'A single strain gauge bonded at 30 deg on a surface reads 11.898187 microstrain — the WS9 atom. What exactly does that one number tell you?', options: [
        'the complete plane-strain state — eps_x, eps_y and gamma_xy, since the gauge samples every direction through its grid',
        'eps_x, because the gauge axis is measured from the x axis and therefore reports the x component',
        'only eps_avg, since every gauge reading is an average over the grid length',
        'the normal strain in the gauge\u2019s own direction: eps(30 deg) = eps_avg + R_eps · cos(2 theta_p − 60 deg) — one equation of the three the state needs',
        'the maximum shear strain gamma_max, because the bridge reads the extreme of the strain circle',
      ], answer: 3, explain: 'The gauge implements the transformation equation at its own angle: eps(30 deg) = 5.25 + 9.9626681 · cos(11.8597791 − 60 deg) = 11.898187 microstrain — a mixture of all three unknowns, hence ONE equation, not a state. Option 0 inflates one reading into three unknowns\u2019 worth of information; resolving the state is the rosette\u2019s job, not one gauge\u2019s. Option 1 confuses the reference frame (30 deg is measured FROM x) with the component read — only a gauge at 0 deg reports eps_x. Option 2 half-truths the averaging: the grid averages over its LENGTH, but the reading is centre plus radius times cosine, not the centre alone — 11.898187 differs from eps_avg 5.25. Option 4 grabs for the circle\u2019s extreme: gamma_max = 2R needs R, and R needs multiple readings — one gauge never sees it.' },
      { q: 'The WS7 rectangular rosette reads eps_a 220, eps_b 60, eps_c −40 microstrain at 0/45/90 deg. The shear strain gamma_xy is…', options: [
        '+60 micro-rad — eps_b taken as the shear, since the 45 deg gauge is the shear detector',
        '−30 micro-rad — half of −60, because the gauge equation carries gamma_xy/2',
        '+260 micro-rad — eps_a − eps_c, the circle\u2019s horizontal span',
        '+240 micro-rad — eps_a + eps_b + eps_c, the rosette invariant',
        '−60 micro-rad — 2 eps_b − eps_a − eps_c = 120 − 180, and the minus is what swings theta_p clockwise',
      ], answer: 4, explain: 'The ledger line is gamma_xy = 2 eps_b − eps_a − eps_c = 2 × 60 − 220 − (−40) = 120 − 180 = −60 micro-rad, and the negative sign is geometry: tan 2 theta_p = −60/260 puts theta_p at −6.4973084 deg, the clockwise swing. Option 0 quotes the middle gauge raw — the 45 deg gauge carries eps_avg + gamma_xy/2, not gamma_xy alone. Option 1 keeps only the half from the equation\u2019s form; the ledger doubles the reading before subtracting. Option 2 subtracts the normals — that is twice the half-difference (260 = 2 × 130), a diameter of the circle, not a shear. Option 3 borrows the DELTA\u2019s invariant, which sums to 3 eps_avg; a rectangle\u2019s readings carry no such clean sum.' },
      { q: 'For the WS8 delta rosette (readings 150, −30, −60 microstrain at 0/60/120 deg), the sum eps_a + eps_b + eps_c = 60 is best understood as…', options: [
        '3 × eps_avg — the delta invariant: the symmetric 60/120 fan cancels the direction-dependent parts of every gauge equation, leaving three times the average strain',
        'gamma_max — the readings combine into the total shear the state carries',
        'eps_x + eps_y — the sum of the normal components themselves',
        'R_eps, the strain circle\u2019s radius, summed across the three gauges',
        'twice the circle centre — 60 = 2 × 30, since the centre is half the readings\u2019 sum',
      ], answer: 0, explain: 'The invariant is a theorem: at 0/60/120 deg the cosine and sine parts of the three gauge equations cancel in the sum, leaving exactly 3 eps_avg — and indeed eps_avg = (150 − 110)/2 = 20, so 3 × 20 = 60, the engine-pinned checksum. Option 1 wanders into shear: gamma_max = 2R = 262.2975410 micro-rad here, a different quantity entirely. Option 2 misses the factor: eps_x + eps_y = 150 + (−110) = 40 = 2 eps_avg, not 3. Option 3 confuses the checksum with the radius R 131.1487705 — the sum involves no square roots and no shear. Option 4 back-fits arithmetic: the centre is 20, not 30, and the invariant\u2019s factor is 3, not 2 — the sum is three averages, full stop.' },
      { q: 'The WS7 state resolves to eps_1 223.4166406, eps_2 −43.4166406 microstrain (E 200 GPa, nu 0.30). The maximum in-plane shear stress tau_max is…', options: [
        '(eps_1 − eps_2)/2 = 133.4166406 MPa — half the strain difference, read directly in stress units',
        '20.5256370 MPa — and both roads give it: (sigma_1 − sigma_2)/2 and E · R_eps/(1 + nu)',
        '46.2399227 MPa — the larger principal stress, since shear peaks where tension peaks',
        '29.3223386 MPa — E · R_eps/(1 − nu²), Hooke\u2019s denominator applied to the radius',
        '266.8332813 MPa — gamma_max converted at face value through E',
      ], answer: 1, explain: 'tau_max = (sigma_1 − sigma_2)/2 = (46.2399227 − 5.1886487)/2 = 20.5256370 MPa, and the rosette shortcut agrees: E · R_eps/(1 + nu) = 200000 × 133.4166406e-6/1.3 = 20.5256370 MPa — Hooke maps the strain radius by E/(1 + nu). Option 0 wears strains as stresses: 133.4166406 is R_eps in MICROSTRAIN, a number with no stress unit until Hooke scales it. Option 2 quotes sigma_1 — shear peaks at 45 deg to the principal axes, not on them. Option 3 divides by the wrong Hooke denominator: (1 − nu²) belongs to the sigma pair, while the radius carries E/(1 + nu). Option 4 converts gamma_max = 266.8332813 micro-rad at face value through E — even a correct conversion would need the shear modulus, and the units would still be wrong.' },
      { q: 'The WS7 rosette resolves gamma_xy = −60 micro-rad and reports theta_p = −6.4973084 deg. The honest reading of that angle is…', options: [
        'an arithmetic fault — principal directions are geometric facts and cannot be negative',
        'the principal tensile axis lies 6.4973084 deg CLOCKWISE from the x axis — the negative gamma_xy swings it that way, toward gauge c\u2019s compressive side',
        'the direction of the MINIMUM principal strain eps_2, since negative angles track the negative strain',
        'an angle measured from the y axis, because the rosette\u2019s third gauge is vertical',
        'a half-computed value — the true principal angle is 2 theta_p = −12.9946168 deg',
      ], answer: 1, explain: 'Theta_p is measured from the x axis and its sign is information: tan 2 theta_p = −60/260 = −0.2307692 gives 2 theta_p = −12.9946168 deg, theta_p = −6.4973084 deg — a clockwise lean of the eps_1 axis, drawn honestly in Figure F4. Option 0 refuses sign discipline: negative angles are ordinary clockwise rotations, not faults. Option 2 invents a rule; under the pinned convention theta_p points at the MAXIMUM (eps(theta_p) = eps_1 = 223.4166406), and the eps_2 direction sits 90 deg away. Option 3 moves the datum: the transformation equation\u2019s theta is measured from x, and gauge c\u2019s mount does not move it. Option 4 forgets that the arctangent doubles the angle — 2 theta_p is the circle\u2019s angle, theta_p the metal\u2019s, and the halving is the whole point of the 2 theta rule.' },
    ] },
  ],
}

// --- S5 saved: quiz + final ---



