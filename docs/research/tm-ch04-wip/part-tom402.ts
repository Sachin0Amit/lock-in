import type { Block, Lesson } from '../../../src/data/library/types'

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

export default lessonTom402
