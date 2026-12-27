// seat 7.2 (tom702), ENG RUN 48 — theory-of-machines ch.7 'Flywheels, Turning
// Moments and Governors', lesson 'The Governor Family'. Authored on the banked
// spec (spec-tom702.md) per the staged-writing law: helper family tomV (c407,
// f407), fully self-contained — no imports from any other part. Every number
// rides scripts/pin_check_tm7.py (68 checks, 0 FAILURES) sections C3-C4 at
// engine truth exactly, g = 9.81 m s⁻².
// REGISTER W (Watt): h = g/ω²; N=60 → h=0.248490 m; N=120 → h=0.062123 m;
//   h·N² = 894.565 (the textbook's 895 convention, named honestly as rounded).
// Porter ledger: m=4, M=20, equal arms (K=1), h=0.2 → ω²=294.3 rad² s⁻²,
//   N=163.819846 rpm; at h=0.19: sensitiveness 0.025978.
// REGISTER H (Hartnell): m=2 kg balls, a=0.15 m ball arm, b=0.10 m roller arm
//   (a/b=1.5), r₁=0.10 m at N₁=300 rpm (ω₁=31.415927): Fc₁=197.392088 N;
//   S₁=2(a/b)·Fc₁=592.176264 N; spring s=16000 N·m⁻¹ → preload y₀=0.037011 m;
//   at N₂=330 rpm (+10%, ω₂=34.557519): r₂=0.135517 m, Δy=0.023678 m,
//   S₂=971.024692 N; effort (S₂−S₁)/2=189.424214 N; power 4.485192 J;
//   stability check: reflected stiffness s·b²/(2a²)=3555.556 > m·ω₂²=2388.444.
// Exercise sub-registers (pinned in the spec): S1 the Watt re-read at N=90 →
//   h=0.11044009 m, h·N²=894.565; S2 the Hartnell re-solve at N₂=315 (+5%):
//   ω₂=32.986723, r₂=0.11466873, Δy=0.00977915, S₂=748.642683, effort
//   78.233209 N, power 0.765054 J.
// Derived-in-prose numbers (each trivially recomputed from the registers at
// double precision): ω(60)=6.283185, ω(120)=12.566371, ω(90)=9.424778;
//   ω²(60)=39.478418, ω²(120)=157.913670, ω²(90)=88.826440; Porter
//   ω=17.155174, h=0.19 → ω²=309.789474, N₂=168.075616; Hartnell
//   ω₂²=1194.222133, Fc₂=323.674897, y₂=S₂/s=0.060689; 315-case
//   Fc₂=249.547561, ω₂²=1088.123885; m·g=39.24, M·g=196.2 N.
// STUDY-NEVER-REPRODUCE absolute: the Watt/Porter/Hartnell registers are OURS,
// the exposition and every drawing are ours.

import type { Block, Lesson } from '../../../types'

// ------------------------------------------------------------------
// helper family tomV — palette c407, font f407 (seat 7.2 only)
// ------------------------------------------------------------------
const c407 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#315f5c', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff' }
const f407 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomVSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomVTxt = (x: number, y: number, s: string, size = 13, color = c407.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f407}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomVLine = (x1: number, y1: number, x2: number, y2: number, color = c407.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomVCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c407.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomVDot = (x: number, y: number, color = c407.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomVArrow = (x1: number, y1: number, x2: number, y2: number, color = c407.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomVLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomVHalo = (x: number, y: number, s: string, size = 13, color = c407.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f407}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomVPoly = (pts: [number, number][], color = c407.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomVRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c407.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomVPill = (cx: number, cy: number, s: string, size = 11.5, color = c407.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c407.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f407}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}
const tomVBadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#eef4f2" stroke="${c407.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f407}" font-size="11" fill="${c407.ink}" text-anchor="middle" font-weight="700">${s}</text>`

// ------------------------------------------------------------------
// body figure F1 — the two-loop division of labor with the fuel linkage
// ------------------------------------------------------------------
const tomVF1 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'TWO OFFICES ON ONE SHAFT — THE ENGINE FEEDS BOTH', 11.5, c407.ink))
  // the engine at the left
  g.push(tomVCirc(150, 200, 56, '#f1f5f9', c407.ink, 2.2))
  g.push(tomVTxt(150, 196, 'the ENGINE', 11, c407.ink, 'middle', '700'))
  g.push(tomVTxt(150, 214, 'shaft N₁ = 300 rpm', 10.5, c407.mid))
  g.push(tomVDot(150, 156, c407.amber, 4))
  // office 1: the flywheel (cycle loop)
  g.push(tomVRect(330, 52, 430, 126, c407.white, c407.sep, 1.5, 8))
  g.push(tomVBadge(356, 80, '1'))
  g.push(tomVTxt(560, 84, 'THE CYCLE OFFICE — the flywheel', 10.5, c407.tealInk, 'middle', '700'))
  const rows1 = [
    'sees the torque diary rise and fall EVERY revolution',
    'banks the pulse, pays the drags, rides the ripple',
    'the mean speed is NOT its business — the mean',
    're-seats itself every closed cycle, unaided',
  ]
  rows1.forEach((L, i) => g.push(tomVTxt(352, 108 + i * 17, L, 9.6, c407.ink, 'start')))
  // office 2: the governor (load loop)
  g.push(tomVRect(330, 218, 430, 126, c407.white, c407.sep, 1.5, 8))
  g.push(tomVBadge(356, 246, '2'))
  g.push(tomVTxt(560, 250, 'THE LOAD OFFICE — the governor', 10.5, c407.amber, 'middle', '700'))
  const rows2 = [
    'watches the MEAN speed drift over many cycles',
    'a changed load sinks the mean; no rim can bank a trend',
    'the governor moves the FUEL SUPPLY until the',
    'mean re-seats — the loop closes through the linkage',
  ]
  rows2.forEach((L, i) => g.push(tomVTxt(352, 274 + i * 17, L, 9.6, c407.ink, 'start')))
  // arrows engine -> offices
  g.push(tomVArrow(196, 172, 324, 122, c407.teal, 2))
  g.push(tomVHalo(238, 134, 'the cycle', 9.5, c407.teal, 'middle'))
  g.push(tomVArrow(196, 228, 324, 274, c407.amber, 2))
  g.push(tomVHalo(240, 266, 'the trend', 9.5, c407.amber, 'middle'))
  // the fuel linkage: governor -> engine (closes the control loop)
  g.push(tomVPoly([[545, 344], [545, 372], [150, 372], [150, 262]], c407.orange, 2.2, 'none'))
  g.push(`<polygon points="150,262 144,274 156,274" fill="${c407.orange}"/>`)
  g.push(tomVHalo(348, 364, 'the fuel linkage: flyball → sleeve → throttle — the governor acts where the fuel enters', 9.5, c407.orange, 'middle'))
  g.push(tomVTxt(400, 404, 'a flywheel cannot average a trend, and a governor cannot flatten a pulse — one shaft, two instruments, two timescales', 10, c407.mid))
  g.push(tomVPill(400, 438, 'the flywheel answers the cycle; the governor answers the season — and acts only through the fuel supply', 11.5))
  return tomVF1Inner(g)
}
const tomVF1Inner = (g: string[]): string =>
  tomVSvg(800, 462, 'The division of labor on one shaft: the engine at 300 rpm feeds two offices — the flywheel in the cycle office banks the per-revolution pulse and drag ripple, while the governor in the load office watches the mean speed drift when the load changes and closes its control loop through the fuel linkage back to the throttle.', g)

// ------------------------------------------------------------------
// body figure F2 — the Watt height law h against N, both register points
// ------------------------------------------------------------------
const tomVF2 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'THE WATT HEIGHT LAW — h = g/ω², THE HEIGHT THE BALLS CAN AFFORD', 11.5, c407.ink))
  const x0 = 100, x1 = 740, yBase = 320, yTop = 62
  const px = (N: number): number => x0 + ((N - 30) * (x1 - x0)) / 210
  const py = (h: number): number => yBase - (h / 0.27) * (yBase - yTop)
  const LAW = 894.5647303782002
  // gridlines + labels
  for (const h of [0, 0.1, 0.2]) {
    g.push(tomVLine(x0 - 6, py(h), x1, py(h), c407.sep, 1, '3 4'))
    g.push(tomVHalo(x0 - 24, py(h) - 6, h === 0 ? '0' : String(h), 9.5, c407.mid, 'end'))
  }
  for (const N of [30, 60, 90, 120, 150, 180, 210, 240]) {
    g.push(tomVLine(px(N), yBase, px(N), yBase + 4, c407.sep, 1.3))
    g.push(tomVTxt(px(N), yBase + 16, String(N), 9.5, c407.mid))
  }
  g.push(tomVArrow(x0 - 16, yBase + 4, x0 - 16, yTop - 6, c407.mid, 1.8))
  g.push(tomVArrow(x0 - 6, yBase, x1 + 22, yBase, c407.mid, 1.8))
  g.push(tomVTxt(x0 - 26, yTop + 6, 'h, m', 10, c407.mid, 'end'))
  g.push(tomVTxt(x1 + 24, yBase + 18, 'N, rpm', 10, c407.mid, 'start'))
  // guide drops for the two register points
  const h60 = 0.2484902028828334, h120 = 0.06212255072070835
  g.push(tomVLine(px(60), py(h60), px(60), yBase, c407.sep, 1.1, '4 4'))
  g.push(tomVLine(x0, py(h60), px(60), py(h60), c407.sep, 1.1, '4 4'))
  g.push(tomVLine(px(120), py(h120), px(120), yBase, c407.sep, 1.1, '4 4'))
  g.push(tomVLine(x0, py(h120), px(120), py(h120), c407.sep, 1.1, '4 4'))
  // the hyperbola h = LAW / N² (the loop starts where h fits the 0.27 m
  // y-scale — below that the curve is honestly off-scale above the canvas)
  const pts: [number, number][] = []
  for (let N = 58; N <= 240.01; N += 2) pts.push([px(N), py(LAW / (N * N))])
  g.push(tomVPoly(pts, c407.ink, 2.6))
  // register points
  g.push(tomVDot(px(60), py(h60), c407.teal, 6))
  g.push(tomVHalo(px(60) + 12, py(h60) - 4, 'N = 60 → h = 0.248490 m', 10.5, c407.teal, 'start', '700'))
  g.push(tomVDot(px(120), py(h120), c407.amber, 6))
  g.push(tomVHalo(px(120) + 12, py(h120) - 10, 'N = 120 → h = 0.062123 m', 10.5, c407.amber, 'start', '700'))
  g.push(tomVHalo(508, 128, 'h·N² = 894.565 everywhere on the curve', 10, c407.tealInk, 'middle', '700'))
  g.push(tomVHalo(508, 146, 'the textbook\u2019s “895” is this constant, rounded', 9.5, c407.mid))
  g.push(tomVHalo(262, 108, 'doubling N QUARTERS h:', 10, c407.ink, 'middle', '700'))
  g.push(tomVHalo(262, 124, 'the same balls, four times less travel', 9.5, c407.mid))
  g.push(tomVTxt(400, 346, 'the collapse of sensitiveness: a 1% speed change swings the balls 4.97 mm at 60 rpm but only 1.24 mm at 120 rpm', 10, c407.mid))
  g.push(tomVPill(400, 382, 'Watt\u2019s governor is gravity\u2019s: the faster the shaft, the smaller the swing the same balls can afford — until it has none left', 11.5))
  return tomVSvg(800, 408, 'The Watt height law: the equilibrium height h equals 9.81 over omega squared, a hyperbola in the shaft speed with the constant h times N squared equal to 894.565; the register points at 60 rpm with height 0.248490 metres and 120 rpm with height 0.062123 metres show the quartering of travel when speed doubles.', g)
}

// ------------------------------------------------------------------
// body figure F3 — the Porter free-body with the pinned weights
// ------------------------------------------------------------------
const tomVF3 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'THE PORTER FREE BODY — GRAVITY PLUS THE SLEEVE\u2019S DEAD WEIGHT', 11.5, c407.ink))
  // spindle axis (broken above the sleeve so no text sits on it)
  g.push(tomVLine(400, 54, 400, 262, c407.sep, 1.6, '5 4'))
  // pivot and arms
  g.push(tomVCirc(400, 70, 6, c407.white, c407.ink, 2))
  g.push(tomVTxt(322, 92, 'equal arms, K = 1', 9.5, c407.mid, 'end'))
  // left ball (arms stop at the rim so the label sits clear)
  g.push(tomVLine(400, 70, 322, 174, c407.ink, 2.4))
  g.push(tomVCirc(310, 190, 20, '#d9f2ee', c407.teal, 2.2))
  g.push(tomVTxt(310, 194, 'm', 11, c407.tealInk, 'middle', '700'))
  // right ball
  g.push(tomVLine(400, 70, 478, 174, c407.ink, 2.4))
  g.push(tomVCirc(490, 190, 20, '#d9f2ee', c407.teal, 2.2))
  g.push(tomVTxt(490, 194, 'm', 11, c407.tealInk, 'middle', '700'))
  // lower links to the sleeve (from the rims down)
  g.push(tomVLine(311, 207, 370, 280, c407.ink, 2))
  g.push(tomVLine(489, 207, 430, 280, c407.ink, 2))
  // the sleeve
  g.push(tomVRect(365, 265, 70, 44, c407.panel, c407.ink, 1.8, 3))
  g.push(tomVTxt(400, 292, 'M = 20 kg', 10, c407.ink, 'middle', '700'))
  // weight arrows
  g.push(tomVArrow(310, 214, 310, 252, c407.amber, 2.2))
  g.push(tomVTxt(300, 238, 'm·g = 39.24 N', 9.5, c407.amber, 'end', '700'))
  g.push(tomVArrow(490, 214, 490, 252, c407.amber, 2.2))
  g.push(tomVTxt(500, 238, 'm·g = 39.24 N', 9.5, c407.amber, 'start', '700'))
  g.push(tomVArrow(400, 311, 400, 342, c407.amber, 2.2))
  g.push(tomVTxt(410, 332, 'M·g = 196.2 N', 9.5, c407.amber, 'start', '700'))
  // centrifugal arrows
  g.push(tomVArrow(288, 190, 240, 190, c407.red, 2.2))
  g.push(tomVTxt(250, 164, 'Fc = m·ω²·r', 9.5, c407.red, 'middle', '700'))
  g.push(tomVArrow(512, 190, 560, 190, c407.red, 2.2))
  g.push(tomVTxt(540, 162, 'Fc = m·ω²·r', 9.5, c407.red, 'middle', '700'))
  // h dimension bracket (right)
  g.push(tomVLine(660, 70, 660, 190, c407.mid, 1.4))
  g.push(tomVLine(650, 70, 666, 70, c407.mid, 1.4))
  g.push(tomVLine(650, 190, 666, 190, c407.mid, 1.4))
  g.push(tomVTxt(668, 126, 'h = 0.2 m', 10, c407.ink, 'start', '700'))
  g.push(tomVTxt(668, 142, 'pivot to ball plane', 8.5, c407.mid, 'start'))
  // ledger box
  g.push(tomVRect(60, 360, 680, 62, c407.white, c407.sep, 1.5, 8))
  g.push(tomVTxt(400, 382, 'THE PORTER LEDGER, PINNED', 10.5, c407.tealInk, 'middle', '700'))
  g.push(tomVTxt(400, 404, 'ω² = g(m+M)/(m·h) = 9.81 × 24/(4 × 0.2) = 235.44/0.8 = 294.3 rad² s⁻² → N = 163.819846 rpm', 10.5, c407.ink, 'middle', '700'))
  g.push(tomVPill(400, 444, 'the sleeve\u2019s dead weight is the Porter\u2019s whole idea: gravity\u2019s extra pull buys fuel-moving authority at a sane height', 11.5))
  return tomVSvg(800, 470, 'The Porter governor free body: two 4 kilogram balls on equal arms under a pivot, each carrying its 39.24 newton weight and an outward centrifugal force, linked down to a 20 kilogram sleeve whose 196.2 newton dead weight enters the balance; the pinned ledger reads omega squared equals 294.3 and the speed 163.819846 rpm at a height of 0.2 metres.', g)
}

// ------------------------------------------------------------------
// body figure F4 — the Hartnell mechanism to scale, both radii + pinned values
// ------------------------------------------------------------------
const tomVF4 = (): string => {
  const g: string[] = []
  const SC = 700 // 1 m = 700 px
  const OX = 120, OY = 130
  const aPx = 0.15 * SC // ball arm 105 px
  const bPx = 0.10 * SC // roller arm 70 px
  const r1x = OX + 0.10 * SC // 190
  const r2x = OX + 0.1355170400820159 * SC // 214.86
  const drop1 = Math.sqrt(aPx * aPx - (r1x - OX) * (r1x - OX)) // 78.26
  const drop2 = Math.sqrt(aPx * aPx - (r2x - OX) * (r2x - OX)) // 45.01
  const b1y = OY + drop1, b2y = OY + drop2
  g.push(tomVTxt(400, 20, 'THE HARTNELL MECHANISM, DRAWN TO SCALE (1 m = 700 px)', 11.5, c407.ink))
  // spindle axis (extended up so the radius arrows start on it)
  g.push(tomVLine(OX, 84, OX, 402, c407.sep, 1.6, '5 4'))
  // radius arrows
  g.push(tomVArrow(OX, 90, r1x, 90, c407.teal, 2))
  g.push(tomVTxt(r1x + 8, 94, 'r₁ = 0.10 m', 10, c407.teal, 'start', '700'))
  g.push(tomVArrow(OX, 106, r2x, 106, c407.amber, 2))
  g.push(tomVTxt(r2x + 8, 110, 'r₂ = 0.135517 m', 10, c407.amber, 'start', '700'))
  // bell crank pivot
  g.push(tomVCirc(OX, OY, 7, c407.white, c407.ink, 2.2))
  g.push(tomVTxt(OX - 14, OY - 10, 'O', 10.5, c407.ink, 'end', '700'))
  // ball arms: solid to r1 ball (stops at the rim), dashed to r2 position
  const armEndX = OX + (aPx - 13) * (r1x - OX) / aPx
  const armEndY = OY + (aPx - 13) * drop1 / aPx
  g.push(tomVLine(OX, OY, armEndX, armEndY, c407.teal, 2.6))
  g.push(tomVLine(OX, OY, r2x, b2y, c407.amber, 2, '5 4'))
  g.push(tomVCirc(r1x, b1y, 13, '#d9f2ee', c407.teal, 2.4))
  g.push(tomVTxt(r1x, b1y + 4, 'm', 10.5, c407.tealInk, 'middle', '700'))
  g.push(tomVCirc(r2x, b2y, 13, c407.white, c407.amber, 2.4, '4 3'))
  g.push(tomVTxt(r1x + 16, 232, 'r₁ = 0.10 m at N₁ = 300 rpm', 10, c407.teal, 'start', '700'))
  g.push(tomVTxt(r2x + 16, 158, 'r₂ = 0.135517 m at N₂ = 330 rpm (+10%)', 10, c407.amber, 'start', '700'))
  g.push(tomVTxt(OX - 12, 190, 'a = 0.15 m', 10, c407.ink, 'end', '700'))
  // spring arm + roller + sleeve
  g.push(tomVLine(OX, OY, OX, OY + bPx, c407.ink, 2.6))
  g.push(tomVTxt(206, 200, 'b = 0.10 m', 10, c407.ink, 'start', '700'))
  g.push(tomVCirc(OX, OY + bPx + 8, 7, c407.white, c407.ink, 2))
  g.push(tomVRect(OX - 20, OY + bPx + 15, 40, 10, c407.teal, c407.tealInk, 1.4)) // sleeve plate at N1
  g.push(tomVRect(OX - 20, OY + bPx + 25, 40, 30, c407.panel, c407.ink, 1.6, 2)) // sleeve body
  g.push(tomVTxt(150, 240, 'sleeve', 9, c407.ink, 'start'))
  // N2 position: dashed, lifted by dy = 0.023678 m = 16.57 px
  const dyPx = 0.02367802672134393 * SC
  g.push(tomVCirc(OX, OY + bPx + 8 - dyPx, 7, 'none', c407.amber, 1.8, '3 3'))
  g.push(tomVRect(OX - 20, OY + bPx + 15 - dyPx, 40, 40, 'none', c407.amber, 1.4, 2))
  // lift dimension bracket (left)
  const yTopPlate = OY + bPx + 15 - dyPx
  const yBotPlate = OY + bPx + 15
  g.push(tomVLine(78, yTopPlate, 78, yBotPlate, c407.orange, 1.6))
  g.push(tomVLine(70, yTopPlate, 86, yTopPlate, c407.orange, 1.4))
  g.push(tomVLine(70, yBotPlate, 86, yBotPlate, c407.orange, 1.4))
  g.push(tomVTxt(66, 178, 'Δy = 0.023678 m', 10, c407.orange, 'middle', '700'))
  // spring zigzag to fixed collar
  let sy = OY + bPx + 55
  const zig: [number, number][] = [[OX, sy]]
  for (let i = 0; i < 6; i++) zig.push([OX + (i % 2 === 0 ? 14 : -14), sy + 8])
  zig.push([OX, sy + 52])
  g.push(tomVPoly(zig, c407.teal, 2.2))
  g.push(tomVRect(OX - 24, sy + 52, 48, 12, c407.panel, c407.ink, 1.8))
  g.push(tomVTxt(152, 333, 'fixed collar', 9, c407.mid, 'start'))
  // ledger box
  g.push(tomVRect(480, 66, 290, 220, c407.white, c407.sep, 1.5, 8))
  g.push(tomVTxt(625, 88, 'THE HARTNELL LEDGER, PINNED', 10.5, c407.tealInk, 'middle', '700'))
  const rows = [
    'm = 2 kg, a = 0.15 m, b = 0.10 m',
    'a/b = 1.5 — the bell-crank ratio',
    'r₁ = 0.10 m at N₁ = 300 rpm',
    'ω₁ = 31.415927 rad s⁻¹',
    'Fc₁ = m·ω₁²·r₁ = 197.392088 N',
    'S₁ = 2(a/b)·Fc₁ = 592.176264 N',
    's = 16000 N·m⁻¹ → y₀ = 0.037011 m',
    'N₂ = 330 (+10%): ω₂ = 34.557519',
    'r₂ = 0.135517 m, Δy = 0.023678 m',
    'S₂ = 971.024692 N',
  ]
  rows.forEach((L, i) => g.push(tomVTxt(498, 110 + i * 17.5, L, 10, i === 5 || i === 9 ? c407.teal : c407.ink, 'start', i === 5 || i === 9 ? '700' : '400')))
  g.push(tomVTxt(400, 424, 'the ball swings out Δr = 0.035517 m while the sleeve lifts only (b/a) of it — the crank trades force for motion', 10, c407.mid))
  g.push(tomVPill(400, 454, 'one mechanism, two levers: force arrives multiplied by a/b, motion returns divided by it — the bell crank prices both', 11.5))
  return tomVSvg(800, 480, 'The Hartnell governor drawn to scale: a bell crank pivoted at O on the spindle with a 0.15 metre ball arm and a 0.10 metre roller arm, the ball swinging from radius 0.10 metres at 300 rpm out to 0.135517 metres at 330 rpm while the roller lifts the sleeve 0.023678 metres against a spring of stiffness 16000 newtons per metre, with the pinned ledger of forces from 592.176264 to 971.024692 newtons.', g)
}

// ------------------------------------------------------------------
// body figure F5 — the sleeve ledger strip S1 -> S2, lift and prices
// ------------------------------------------------------------------
const tomVF5 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'THE SLEEVE LEDGER — S₁ TO S₂ OVER THE LIFT, THE POWER AS A TRIANGLE', 11.5, c407.ink))
  const x0 = 110, x1 = 700, yBase = 300
  const px = (y: number): number => x0 + ((y - 0.03) * (x1 - x0)) / 0.04
  const py = (S: number): number => yBase - S * 0.24
  const S1 = 592.1762640882199, S2 = 971.0246916068643, s = 16000.0
  const y0 = S1 / s, y2 = S2 / s
  const Ax = px(y0), Bx = px(y2)
  // gridlines
  for (const S of [0, 250, 500, 750, 1000]) {
    g.push(tomVLine(x0 - 6, py(S), x1, py(S), c407.sep, 1, '3 4'))
    g.push(tomVHalo(x0 - 24, py(S) - 6, String(S), 9.5, c407.mid, 'end'))
  }
  g.push(tomVArrow(x0 - 16, yBase + 4, x0 - 16, 56, c407.mid, 1.8))
  g.push(tomVArrow(x0 - 6, yBase, x1 + 22, yBase, c407.mid, 1.8))
  g.push(tomVTxt(x0 - 26, 68, 'S, N', 10, c407.mid, 'end'))
  g.push(tomVTxt(112, 48, 'the spring force at the sleeve', 9.5, c407.mid, 'start'))
  g.push(tomVTxt(x1 + 24, yBase + 18, 'y, m', 10, c407.mid, 'start'))
  // the shaded power triangle
  g.push(`<polygon points="${Ax},${py(S1)} ${Bx},${py(S1)} ${Bx},${py(S2)}" fill="#d9f2ee" opacity="0.9"/>`)
  // guide at S1 and the force line
  g.push(tomVLine(Ax, py(S1), Bx, py(S1), c407.teal, 1.6, '5 4'))
  g.push(tomVLine(Ax, py(S1), Bx, py(S2), c407.ink, 2.6))
  // the mean-of-the-change line (effort)
  g.push(tomVLine(Ax, py((S1 + S2) / 2), Bx, py((S1 + S2) / 2), c407.amber, 1.8, '7 4'))
  g.push(tomVHalo(575, py((S1 + S2) / 2) - 3, 'P = (S₂−S₁)/2 = 189.424214 N', 10, c407.amber, 'start', '700'))
  // endpoints
  g.push(tomVDot(Ax, py(S1), c407.teal, 6))
  g.push(tomVDot(Bx, py(S2), c407.amber, 6))
  g.push(tomVHalo(222, py(S1) + 16, 'S₁ = 592.176264 N', 10.5, c407.teal, 'start', '700'))
  g.push(tomVHalo(575, py(S2) + 4, 'S₂ = 971.024692 N', 10.5, c407.amber, 'start', '700'))
  // triangle labels (inside, clear of the rising line and the S₁ dash)
  g.push(tomVHalo(460, 141, 'the shaded triangle IS the governor power', 9.5, c407.tealInk, 'middle', '700'))
  g.push(tomVHalo(460, 153, '½ × 378.848428 × 0.023678 = 4.485192 J', 9.5, c407.ink, 'middle', '700'))
  // x ticks for the lift
  g.push(tomVLine(Ax, py(S1), Ax, yBase, c407.sep, 1.1, '4 4'))
  g.push(tomVLine(Bx, py(S2), Bx, yBase, c407.sep, 1.1, '4 4'))
  g.push(tomVTxt(Ax, yBase + 18, 'y₀ = 0.037011', 9.5, c407.mid))
  g.push(tomVTxt(Bx, yBase + 18, 'y₂ = 0.060689', 9.5, c407.mid))
  g.push(tomVTxt(400, 336, 'the sleeve already carries S₁ without help at N₁ — the effort is the MEAN OF THE CHANGE', 10, c407.mid))
  g.push(tomVTxt(400, 352, 'it must newly overcome, and its work over the lift Δy = 0.023678 m is the triangle\u2019s area', 10, c407.mid))
  g.push(tomVPill(400, 374, 'governor power = mean-of-the-change effort × sleeve lift — one strip of spring ledger, priced to the digit', 11.5))
  return tomVSvg(800, 398, 'The sleeve ledger strip: the spring force at the sleeve rises linearly from 592.176264 newtons at compression 0.037011 metres to 971.024692 newtons at 0.060689 metres, so the mean-of-the-change effort of 189.424214 newtons times the 0.023678 metre lift is exactly the shaded triangle area of 4.485192 joules, the governor power.', g)
}

// ------------------------------------------------------------------
// body figure F6 — the four-panel family portrait
// ------------------------------------------------------------------
const tomVF6 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'THE FAMILY PORTRAIT — FOUR ANSWERS TO ONE QUESTION', 11.5, c407.ink))
  // panel 1: Watt
  g.push(tomVRect(30, 50, 360, 160, c407.white, c407.sep, 1.5, 8))
  g.push(tomVBadge(52, 74, '1'))
  g.push(tomVTxt(232, 78, 'WATT — gravity alone', 10.5, c407.tealInk, 'middle', '700'))
  g.push(tomVDot(78, 92, c407.ink, 4))
  g.push(tomVLine(78, 92, 60, 122, c407.ink, 2))
  g.push(tomVLine(78, 92, 96, 122, c407.ink, 2))
  g.push(tomVCirc(60, 126, 7, '#d9f2ee', c407.teal, 1.8))
  g.push(tomVCirc(96, 126, 7, '#d9f2ee', c407.teal, 1.8))
  const rowsW = [
    'h = g/ω² — the height does the governing',
    'h·N² = 894.565; 0.248490 m at 60 rpm,',
    '0.062123 m at 120 rpm',
    'simple, elegant — dies at high speed',
  ]
  rowsW.forEach((L, i) => g.push(tomVTxt(126, 104 + i * 17, L, 9.6, i === 3 ? c407.amber : c407.ink, 'start', i === 3 ? '700' : '400')))
  // panel 2: Porter
  g.push(tomVRect(410, 50, 360, 160, c407.white, c407.sep, 1.5, 8))
  g.push(tomVBadge(432, 74, '2'))
  g.push(tomVTxt(612, 78, 'PORTER — gravity + dead weight', 10.5, c407.tealInk, 'middle', '700'))
  g.push(tomVDot(458, 92, c407.ink, 4))
  g.push(tomVLine(458, 92, 440, 122, c407.ink, 2))
  g.push(tomVLine(458, 92, 476, 122, c407.ink, 2))
  g.push(tomVCirc(440, 126, 7, '#d9f2ee', c407.teal, 1.8))
  g.push(tomVCirc(476, 126, 7, '#d9f2ee', c407.teal, 1.8))
  g.push(tomVRect(446, 142, 24, 14, c407.panel, c407.ink, 1.6))
  const rowsP = [
    'ω²h = g(m+M)/m — the sleeve joins the balance',
    'm = 4, M = 20, h = 0.2 → ω² = 294.3,',
    'N = 163.819846 rpm; sens. 0.025978 at h = 0.19',
    'the classic: authority you can feel',
  ]
  rowsP.forEach((L, i) => g.push(tomVTxt(506, 104 + i * 17, L, 9.6, i === 3 ? c407.amber : c407.ink, 'start', i === 3 ? '700' : '400')))
  // panel 3: Proell
  g.push(tomVRect(30, 225, 360, 160, c407.white, c407.sep, 1.5, 8))
  g.push(tomVBadge(52, 249, '3'))
  g.push(tomVTxt(232, 253, 'PROELL — the extended arm', 10.5, c407.tealInk, 'middle', '700'))
  g.push(tomVDot(78, 267, c407.ink, 4))
  g.push(tomVLine(78, 267, 62, 294, c407.ink, 2))
  g.push(tomVLine(62, 294, 52, 312, c407.ink, 2, '4 3'))
  g.push(tomVCirc(52, 318, 7, '#d9f2ee', c407.teal, 1.8))
  const rowsPr = [
    'balls on arm extensions — the a/e lever',
    'N² = (895/h)·(a/e)·(m+M)/m, the textbook glance',
    'more sensitivity from the same balls',
    'no register here — the spring carries the story',
  ]
  rowsPr.forEach((L, i) => g.push(tomVTxt(126, 279 + i * 17, L, 9.6, i === 3 ? c407.mid : c407.ink, 'start', i === 3 ? '700' : '400')))
  // panel 4: Hartnell
  g.push(tomVRect(410, 225, 360, 160, c407.white, c407.sep, 1.5, 8))
  g.push(tomVBadge(432, 249, '4'))
  g.push(tomVTxt(612, 253, 'HARTNELL — the spring set', 10.5, c407.tealInk, 'middle', '700'))
  g.push(tomVDot(458, 267, c407.ink, 4))
  g.push(tomVLine(458, 267, 486, 288, c407.ink, 2))
  g.push(tomVCirc(486, 292, 7, '#d9f2ee', c407.teal, 1.8))
  g.push(tomVLine(458, 267, 458, 292, c407.ink, 2))
  const zigH: [number, number][] = [[458, 292]]
  for (let i = 0; i < 4; i++) zigH.push([458 + (i % 2 === 0 ? 7 : -7), 299 + i * 6])
  zigH.push([458, 320])
  g.push(tomVPoly(zigH, c407.teal, 1.8))
  const rowsH = [
    'S = 2(a/b)·Fc — a/b = 1.5 transforms the pull',
    'r₁ = 0.10 → r₂ = 0.135517 m at +10% (330 rpm)',
    'Δy = 0.023678 m; effort 189.424214 N',
    'power 4.485192 J — compact, high-speed',
  ]
  rowsH.forEach((L, i) => g.push(tomVTxt(506, 279 + i * 17, L, 9.6, i === 3 ? c407.amber : c407.ink, 'start', i === 3 ? '700' : '400')))
  g.push(tomVTxt(400, 410, 'each panel\u2019s witness is our own register\u2019s number: the family is not four machines but one trade — what supplies the controlling force', 10, c407.mid))
  g.push(tomVPill(400, 438, 'gravity governs slowly and dies at speed; springs govern fast — 7.3 asks how WELL any member governs', 11.5))
  return tomVSvg(800, 462, 'The governor family portrait in four panels, each with its register witness: Watt governed by height alone with h times N squared at 894.565, Porter adding the sleeve dead weight for 163.819846 rpm, Proell extending the ball arms for sensitivity per the textbook glance, and Hartnell carrying a spring through a 1.5 bell-crank ratio for a 4.485192 joule sleeve power.', g)
}

// ------------------------------------------------------------------
// solution figure S1 — the L2 Watt-height re-read (own sub-register, pinned)
// ------------------------------------------------------------------
// S1 sub-register (pinned in the spec): N = 90 rpm → ω = 3π = 9.424778,
// ω² = 88.826440; h = 9.81/88.826440 = 0.11044009 m; h·N² = 894.565 — the
// same law and constant as the body register.
const tomVS1 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'THE L2 RE-READ — THE SAME HYPERBOLA, ONE MORE STATION', 11.5, c407.ink))
  const x0 = 70, x1 = 420, yBase = 250, yTop = 60
  const px = (N: number): number => x0 + ((N - 40) * (x1 - x0)) / 110
  const py = (h: number): number => yBase - (h / 0.27) * (yBase - yTop)
  const LAW = 894.5647303782002
  for (const h of [0, 0.1, 0.2]) {
    g.push(tomVLine(x0 - 6, py(h), x1, py(h), c407.sep, 1, '3 4'))
    g.push(tomVHalo(x0 - 22, py(h) - 6, String(h), 9.5, c407.mid, 'end'))
  }
  for (const N of [40, 60, 90, 120, 150]) {
    g.push(tomVLine(px(N), yBase, px(N), yBase + 4, c407.sep, 1.3))
    g.push(tomVTxt(px(N), yBase + 16, String(N), 9.5, c407.mid))
  }
  g.push(tomVArrow(x0 - 16, yBase + 4, x0 - 16, yTop - 4, c407.mid, 1.8))
  g.push(tomVArrow(x0 - 6, yBase, x1 + 20, yBase, c407.mid, 1.8))
  g.push(tomVTxt(x0 - 26, yTop + 6, 'h, m', 10, c407.mid, 'end'))
  g.push(tomVTxt(x1 + 22, yBase + 18, 'N, rpm', 10, c407.mid, 'start'))
  const pts: [number, number][] = []
  for (let N = 58; N <= 150.01; N += 2) pts.push([px(N), py(LAW / (N * N))])
  g.push(tomVPoly(pts, c407.ink, 2.4))
  const stations: [number, number, string, string][] = [
    [60, 0.2484902028828334, c407.teal, 'N = 60 → 0.248490'],
    [90, 0.11044009017014818, c407.amber, 'N = 90 → 0.11044009'],
    [120, 0.06212255072070835, c407.orange, 'N = 120 → 0.062123'],
  ]
  stations.forEach(([N, h, col, lab], i) => {
    g.push(tomVDot(px(N), py(h), col as string, 6))
    const ly = i === 0 ? py(h) - 6 : i === 1 ? py(h) - 12 : py(h) + 22
    g.push(tomVHalo(px(N) + (i === 2 ? -10 : 10), ly, lab as string, 9.5, col as string, i === 2 ? 'end' : 'start', '700'))
  })
  // the ledger box
  g.push(tomVRect(460, 58, 310, 196, c407.white, c407.sep, 1.5, 8))
  g.push(tomVTxt(615, 80, 'THE HEIGHT LEDGER AT N = 90', 10.5, c407.tealInk, 'middle', '700'))
  const rows = [
    'ω = 2π × 90/60 = 9.424778 rad s⁻¹',
    'ω² = 88.826440 rad² s⁻²',
    'h = g/ω² = 9.81/88.826440',
    'h = 0.11044009 m',
    'check: 0.11044009 × 8100',
    '       = 894.565 ✓ (the same constant)',
    'the same law, the same hyperbola —',
    'one more station pinned on it',
  ]
  rows.forEach((L, i) => g.push(tomVTxt(478, 104 + i * 18, L, 10, i === 3 || i === 5 ? c407.teal : c407.ink, 'start', i === 3 || i === 5 ? '700' : '400')))
  g.push(tomVTxt(400, 296, 'the L2 question asks the height at N = 90 rpm: read it off the law, then verify it against h·N² = 894.565', 10, c407.mid))
  g.push(tomVPill(400, 328, 'a law you can re-run at ANY speed is a law you own — 90 rpm is just the hyperbola\u2019s third station', 11.5))
  return tomVSvg(800, 352, 'The L2 Watt-height re-read: the same height hyperbola carrying three stations, 60 rpm at 0.248490 metres, the asked 90 rpm at 0.11044009 metres, and 120 rpm at 0.062123 metres, with the ledger solving omega 9.424778 squared to 88.826440 and verifying 0.11044009 times 8100 against the constant 894.565.', g)
}

// ------------------------------------------------------------------
// solution figure S2 — the L4 Hartnell sleeve-ledger re-solve at N2 = 315
// (own sub-register, pinned in the spec)
// ------------------------------------------------------------------
const tomVS2 = (): string => {
  const g: string[] = []
  g.push(tomVTxt(400, 20, 'THE L4 RE-SOLVE — THE SAME REGISTER AT N₂ = 315 rpm (+5%)', 11.5, c407.ink))
  // left: the ledger rows
  g.push(tomVRect(40, 46, 460, 214, c407.white, c407.sep, 1.5, 8))
  const rows: [string, string][] = [
    ['speed step', 'N₂ = 315 rpm (+5%): ω₂ = 32.986723 rad s⁻¹'],
    ['equilibrium', '2(a/b)·m·ω₂²·r = s(y₀ + (b/a)(r − r₁))'],
    ['the solve', 'r₂ = 0.11466873 m; Δy = (b/a)(r₂ − r₁)'],
    ['the lift', 'Δy = 0.00977915 m;  S₂ = 748.642683 N'],
    ['the effort', 'P = (S₂ − S₁)/2 = 78.233209 N'],
    ['the price', 'power = P × Δy = 78.233209 × 0.00977915'],
    ['result', 'power = 0.765054 J'],
  ]
  rows.forEach((R, ri) => {
    g.push(tomVRect(52, 58 + ri * 27, 436, 23, ri === 6 ? '#eef4f2' : '#ffffff', c407.sep, 1.1))
    g.push(tomVTxt(66, 74 + ri * 27, R[0], 9.5, c407.tealInk, 'start', '700'))
    g.push(tomVTxt(150, 74 + ri * 27, R[1], 9.5, ri === 6 ? c407.teal : c407.ink, 'start', ri === 6 ? '700' : '400'))
  })
  // right: the smaller strip
  g.push(tomVTxt(645, 72, 'THE +5% STRIP', 9.5, c407.tealInk, 'middle', '700'))
  const Ax = 570, Bx = 720, Ay = 170, By = 110
  g.push(`<polygon points="${Ax},${Ay} ${Bx},${Ay} ${Bx},${By}" fill="#d9f2ee" opacity="0.9"/>`)
  g.push(tomVLine(Ax, Ay, Bx, Ay, c407.teal, 1.4, '5 4'))
  g.push(tomVLine(Ax, Ay, Bx, By, c407.ink, 2.2))
  g.push(tomVDot(Ax, Ay, c407.teal, 5))
  g.push(tomVDot(Bx, By, c407.amber, 5))
  g.push(tomVHalo(Ax + 8, Ay + 16, 'S₁ = 592.176264', 9.5, c407.teal, 'start', '700'))
  g.push(tomVHalo(626, By - 10, 'S₂ = 748.642683', 9.5, c407.amber, 'start', '700'))
  g.push(tomVHalo(645, 204, 'the triangle = 0.765054 J', 9.5, c407.ink, 'middle', '700'))
  g.push(tomVLine(Ax, Ay, Ax, 258, c407.sep, 1.1, '4 4'))
  g.push(tomVLine(Bx, By, Bx, 258, c407.sep, 1.1, '4 4'))
  g.push(tomVLine(Ax + 4, 250, 704, 250, c407.orange, 1.6))
  g.push(tomVLine(Ax, 242, Ax, 258, c407.orange, 1.4))
  g.push(tomVLine(Bx, 242, Bx, 258, c407.orange, 1.4))
  g.push(`<polygon points="716,250 704,244 704,256" fill="${c407.orange}"/>`)
  g.push(tomVTxt(645, 266, 'Δy = 0.00977915 m', 9.5, c407.orange, 'middle', '700'))
  g.push(tomVTxt(400, 292, 'the same bell crank, a gentler step: +5% prices the sleeve at 0.765054 J where the register\u2019s +10% priced 4.485192 J', 10, c407.mid))
  g.push(tomVPill(400, 326, 'one register, two speeds, one method — the sleeve ledger re-solves exactly the same way', 11.5))
  return tomVSvg(800, 350, 'The L4 Hartnell re-solve at 315 rpm: the sleeve-ledger equation solved for radius 0.11466873 metres, lift 0.00977915 metres, spring force 748.642683 newtons, effort 78.233209 newtons and power 0.765054 joules, with the smaller ledger strip showing the triangle that price as the mean-of-the-change times the lift.', g)
}

export const lessonTom702: Lesson = {
  id: 'tom-governor-family',
  number: '7.2',
  title: 'The Governor Family',
  concepts: [
    'the division of labor',
    'the watt height law',
    'the porter ledger',
    'the proell extension',
    'the hartnell spring',
    'the bell-crank ratio',
    'the sleeve effort',
    'the governor power',
  ],
  objectives: [
    'state the flywheel-versus-governor division of labor precisely',
    'run the Watt height law and the Porter equilibrium ledger on our registers',
    'set a Hartnell spring from the bell-crank ratio and solve its radius swing',
    'price the governor effort and power from the sleeve ledger',
  ],
  prerequisites: ['tom-turning-moment-flywheel'],
  sources: [
    'eng-tm-ch07-governor-chapter',
    'testbook-flywheel-governors-formulas',
    'gate-2026-me-syllabus',
  ],
  blocks: [
    { kind: 'para', text: 'Seat 7.1 closed on an honest limit, and this seat opens by taking that limit seriously. The flywheel rode the cycle beautifully — banked the pulse, paid the drags, held the shaft inside its designed band every single revolution — and then, asked to answer a changed load, it had nothing to say. A heavier batch of steel sinks the MEAN speed cycle after cycle, and no rim can bank a trend, because a trend never repays what it takes. Regulating that mean speed is a different office with a different instrument: the governor, the mean-speed office of the engine. The family of instruments that fill that office splits on one design question — what supplies the controlling force? The old answers lean on gravity: the Watt governor lets the flyballs\u2019 own weight do the steering through the geometry of their swing, the Porter adds a dead weight on the sleeve to buy authority, the Proell extends the ball arms for sensitivity. The modern answer carries a spring: the Hartnell governor packs the same control into a compact, high-speed mechanism by letting a spring\u2019s compression, not a pendulum\u2019s height, carry the equilibrium. This seat walks the whole family on our own registers — Watt heights of 0.248490 and 0.062123 m at 60 and 120 rpm, a Porter ledger reading N = 163.819846 rpm, and a Hartnell spring set at N₁ = 300 rpm whose sleeve ledger prices effort and power to the last digit — and hands the deeper question, how WELL any member governs, to seat 7.3.' },
    { kind: 'figure', caption: 'fig 7.2.1 — the two offices on one shaft: the flywheel\u2019s cycle office and the governor\u2019s load office, with the fuel linkage closing the governor\u2019s control loop back to the throttle.', svg: tomVF1() },
    { kind: 'para', text: 'Read fig 7.2.1 as an organizational chart, because that is exactly what it is. The engine\u2019s shaft feeds two instruments simultaneously, and the two operate on two different timescales. The flywheel lives in the CYCLE office: its whole business is inside one revolution, the diary\u2019s pulse and drags, and when a cycle closes its books balance and its job is done — nothing about it survives the revolution except the iron itself. The governor lives in the LOAD office: it ignores the per-revolution ripple entirely (a flyball literally cannot respond to a disturbance that returns before it finishes moving) and watches instead the slow drift of the mean speed over many cycles as the load changes. Note the arrow that makes the governor different from every passive element on the shaft: the fuel linkage. The governor is the only instrument here that ACTS — it moves the throttle, the actual valve through which the engine\u2019s energy enters — and so it closes a genuine control loop: shaft speed moves the flyballs, the flyballs move the sleeve, the sleeve moves the fuel, and the fuel moves the speed back. That loop, not any single part of it, is what the word governor means.' },
    { kind: 'heading', text: 'The division of labor' },
    { kind: 'para', text: 'State the division precisely, because exam questions and real designs both live in its edges. The FLYWHEEL regulates the within-cycle energy ripple: it is sized from the diary\u2019s maximum fluctuation and the speed tolerance, and its authority is exactly the inertia you give it — it stores and returns energy but never creates or destroys any, so when the disturbance itself is periodic it rides it passively, forever, with no moving parts beyond the shaft. The GOVERNOR regulates the mean-speed drift under load: it must SENSE the speed (the flyballs do), DECIDE (the geometry compares centrifugal effect against the controlling force), and ACT (the sleeve moves the fuel supply). Three verbs, three mechanisms, one loop. The flywheel\u2019s office is energy storage; the governor\u2019s office is feedback control. Neither can borrow the other\u2019s power: storage cannot create the energy a bigger load demands, and feedback cannot smooth a pulse that repeats faster than the loop can follow.' },
    { kind: 'para', text: 'The family itself divides by class before it divides by member. Centrifugal governors — every member this seat studies — sense speed through the centrifugal effect on rotating flyballs: the faster the shaft, the harder the balls are flung outward, and the equilibrium of that outward pull against a restoring force positions the sleeve. Inertia governors form the other class: they sense speed changes through the moment of inertia of a spinning mass — a weighted pendulum whose lag against shaft acceleration works the fuel — and they respond to ACCELERATION rather than to speed itself, which makes them quick but fiddly to link and rare on real engines. The examination register, and this seat, belong to the centrifugal class; we name the inertia class honestly and move on. Within the centrifugal class the controlling force is the family tree: gravity alone (Watt), gravity plus a sleeve dead weight (Porter, and Proell with extended arms), or a spring (Hartnell). One question — what holds the balls in? — organizes everything that follows.' },
    { kind: 'heading', text: 'The Watt height law' },
    { kind: 'para', text: 'Begin with the founding member, because its law is the family\u2019s first principles. A Watt governor is two heavy balls on arms pivoted at the top of the spindle; spin the spindle and each ball, of mass m, swings out until the geometry balances. Two forces act on it: its weight m·g pulling straight down, and the centrifugal effect m·ω²·r pushing outward horizontally, where r is the radius of the ball\u2019s circle. Resolve along the taut arm and the balance is pure geometry: the arm\u2019s tilt must carry a horizontal pull m·ω²·r against a vertical pull m·g, and the mass cancels — the tilt depends on the ratio ω²·r/g alone. Write r in terms of the arm\u2019s vertical drop h below the pivot and the equilibrium closes into one line: h = g/ω². The height of the governor\u2019s cone — how far the balls sit below the pivot — is set by the speed and nothing else. Spin faster and the balls flatten toward horizontal; spin slower and they hang down; the sleeve linked to them rises and falls with the speed\u2019s verdict, and that motion is the fuel linkage\u2019s raw signal.' },
    { kind: 'figure', caption: 'fig 7.2.2 — the Watt height law as a curve: h = g/ω² against N, with the register points h = 0.248490 m at 60 rpm and h = 0.062123 m at 120 rpm; the constant h·N² = 894.565 everywhere on the hyperbola.', svg: tomVF2() },
    { kind: 'para', text: 'Run the law on the register. At N = 60 rpm the shaft turns at ω = 2π × 60/60 = 6.283185 rad s⁻¹, so ω² = 39.478418 and the height is h = 9.81/39.478418 = 0.248490 m — a governor nearly a quarter of a metre tall, a dignified cone of swinging iron. At N = 120 the speed doubles to ω = 12.566371, ω² = 157.913670, and the height quarters to h = 0.062123 m. Multiply each height by the SQUARE of its rpm and the same number returns both times: 0.248490 × 3600 = 0.062123 × 14400 = 894.565 — the constant h·N² of the height law, the hyperbola\u2019s fingerprint in fig 7.2.2. Here the register names a convention honestly: the textbooks write the same law as N² = 895/h, and that 895 is our 894.565 ROUNDED — g × 3600/(4π²) with g = 9.81, truncated for the examining hall. When a solution quotes 895 it is using the convention; when our register quotes 894.565 it is using the engine\u2019s truth; they are one law at two rounding depths, and knowing which you hold is part of the craft.' },
    { kind: 'para', text: 'The curve\u2019s shape, not its height, is what kills the Watt governor at speed, and fig 7.2.2 shows the death precisely. Sensitiveness — the sleeve travel a given speed change buys — is the CURVE\u2019S slope, and the hyperbola flattens as N grows. Use the law\u2019s differential: dh/h = −2 dN/N, so a 1% speed rise cuts the height 2%. At 60 rpm that is 2% of 0.248490 m = 4.97 mm of ball travel — a visible, useful motion. At 120 rpm it is 2% of 0.062123 m = 1.24 mm — quarter the travel for the same fractional speed change, and every further doubling quarters it again. Push a Watt governor onto a modern shaft and the whole cone shrinks toward a disc whose 1% wobbles are fractions of a millimetre — the sleeve stops speaking, and the fuel linkage stops listening. The height law also fixes the speed ceiling from below: since h cannot exceed the machine\u2019s physical height, a Watt governor simply cannot run above the speed whose g/ω² fits the frame. Watt\u2019s instrument governed his era\u2019s slow beams beautifully and was structurally blind to the fast shafts the next century built — which is exactly why the family grew.' },
    { kind: 'callout', tone: 'insight', title: 'Travel is the governor\u2019s voice', text: 'A governor acts only through how far its sleeve moves, and the Watt height law shows that travel shrinking as 1/N². The lesson generalizes to every member: sensitivity is bought by GEOMETRY (bigger heights, longer arms, extended levers) or by MECHANISM (springs and ratios that multiply small motions) — never by wishing. Seat 7.3 will price this idea formally as sensitiveness.' },
    { kind: 'heading', text: 'The Porter ledger' },
    { kind: 'para', text: 'The Porter governor is Watt\u2019s geometry carrying a passenger: a central sleeve of mass M rides the spindle, linked to the balls, and its dead weight joins the balance. The free body in fig 7.2.3 shows the cast — each ball of mass m holds its own weight m·g against the centrifugal pull m·ω²·r, the lower links hand the balls\u2019 pull down to the sleeve, and the sleeve\u2019s weight M·g leans back up through those same links into the arms. Work the moment balance about the pivot for equal arms — the ball arm and the link arm the same length, the ratio K = 1 — and the sleeve\u2019s weight enters as a simple multiplier: ω²h = g(m + M)/m. The height law\u2019s right side has grown a factor (m + M)/m, the dead-weight loading, and every number the Watt governor taught is still there underneath it. The generalization to unequal arms — the ratio K that weights the two lever lengths differently — exists and the textbooks carry it as ω²h = g·(m + (M/2)(1 + K))/m in its common form; our register runs equal arms, so we name K honestly and leave its algebra to the reference shelf. The physics needs no K to be seen: a heavier sleeve demands more centrifugal authority to lift, so the same balls at the same height must spin faster.' },
    { kind: 'figure', caption: 'fig 7.2.3 — the Porter free body with the pinned weights: m = 4 kg balls against m·g = 39.24 N each, the M = 20 kg sleeve pressing M·g = 196.2 N, equal arms, and the ledger ω² = 294.3 rad² s⁻² → N = 163.819846 rpm at h = 0.2 m.', svg: tomVF3() },
    { kind: 'para', text: 'Run the register. m = 4 kg, M = 20 kg, equal arms, h = 0.2 m: the ledger gives ω² = g(m + M)/(m·h) = 9.81 × 24/(4 × 0.2) = 235.44/0.8 = 294.3 rad² s⁻², and the speed is N = √294.3 × 60/(2π) = 163.819846 rpm. Compare with the Watt governor at the same height: h·N² = 894.565 would put a Watt cone at √(894.565/0.04) = 149.546375 rpm — the Porter\u2019s dead weight has bought the same height at a higher speed, about 9.5 percent up, which is the ledger\u2019s whole point: the sleeve mass is not a passenger but a price, paid in speed, for a mechanism that can actually move a throttle against its own friction and the fuel\u2019s resistance. Now the companion read at h = 0.19 m: the same ledger gives ω² = 9.81 × 24/(4 × 0.19) = 309.789474 and N₂ = 168.075616 rpm. A centimetre of height bought 4.255770 rpm of speed, and the ratio (N₂ − N₁)/N₁ = 0.025978 is the governor\u2019s sensitiveness for that one-centimetre sleeve wander — the number seat 7.3 will chase formally. Both reads are one ledger run twice: pin h, read N; pin two heights, read the sensitiveness between them.' },
    { kind: 'heading', text: 'The Proell extension' },
    { kind: 'para', text: 'The Proell governor answers the sensitivity problem with the oldest tool in the mechanic\u2019s kit: a longer lever. Its balls do not sit ON the ball arms — they hang on EXTENSIONS of them, below and beyond the pivot, so the ball\u2019s weight and centrifugal pull act with an extra moment arm on the same pivot. That extended-arm ratio, the lever a/e of the textbooks, multiplies every effect the ball produces: the same ball, swinging through the same fractional speed change, now delivers a bigger change of pull at the sleeve. The textbook convention compresses the whole mechanism into the Porter\u2019s familiar costume: N² = (895/h)·(a/e)·(m + M)/m — the height law\u2019s 895 convention, the dead-weight loading, and the new lever ratio stacked in one line, with a/e ≠ 1 meaning the extension is doing the work. We give the formula the glance it deserves and no register of our own, and the reason is craft, not laziness: our Hartnell register already carries the sensitivity story through a spring and a ratio, with numbers the sleeve ledger can price to the digit, and a second gravity-family register would spend a section rehearsing the same equilibrium algebra to say what a/e already says — geometry buys sensitivity. The honest summary stands: Proell is the gravity family\u2019s answer to a sleeve that stopped speaking, bought with bent levers instead of taller frames.' },
    { kind: 'para', text: 'One historical note earns its place, because the family\u2019s shapes are its biographies. Watt\u2019s balls flew on mill engines of a few dozen rpm, where a quarter-metre cone speaks plainly; the century that followed pushed shafts faster and loads heavier, and every gravity-family member is a renegotiation of one trade — the sleeve must carry more authority (heavier M, stiffer linkages, more fuel work) while the height law shrinks the geometry that supplies it. Porter paid with dead weight, Proell with lever extensions; both kept gravity as the restoring force and so inherited its ceiling. The spring, the next heading\u2019s subject, breaks the ceiling by removing the pendulum entirely: no height to shrink, no gravity to lean on — just a stiffness chosen by design and a ratio chosen by geometry. The family\u2019s history is the controlling force migrating from something the Earth provides to something the designer specifies.' },
    { kind: 'heading', text: 'The Hartnell spring' },
    { kind: 'para', text: 'The Hartnell governor replaces the pendulum with a bell crank and the height with a spring, and the register we carry is worth stating whole before it is read. Two balls of m = 2 kg fly on bell cranks pivoted at O on the spindle; each crank\u2019s ball arm is a = 0.15 m long and carries the ball at radius r, while its roller arm is b = 0.10 m long and presses a roller against the sleeve plate. A spring of stiffness s = 16000 N·m⁻¹ sits under the sleeve, compressed by the sleeve\u2019s position and pushing back up through the rollers. The bell crank\u2019s job is transformation: the ball\u2019s centrifugal force Fc = m·ω²·r acts with moment Fc·a about the pivot, the roller\u2019s force acts with moment (S/2)·b, where S is the TOTAL spring force the two cranks jointly balance — so equilibrium per crank prices the transformation as (S/2)·b = Fc·a, or S = 2(a/b)·Fc. Our ratio a/b = 1.5 makes the crank a 1.5-times force multiplier: the ball\u2019s pull arrives at the sleeve half again as strong, and conversely the sleeve\u2019s lift returns to the ball two-thirds scaled.' },
    { kind: 'figure', caption: 'fig 7.2.4 — the Hartnell mechanism to scale (1 m = 700 px): the bell crank at O with ball arm a = 0.15 m and roller arm b = 0.10 m, the ball\u2019s two radii r₁ = 0.10 m and r₂ = 0.135517 m, the sleeve lift Δy = 0.023678 m, and the pinned ledger from Fc₁ = 197.392088 N to S₂ = 971.024692 N.', svg: tomVF4() },
    { kind: 'para', text: 'Now run the whole register that fig 7.2.4 draws, one entry at a time. At N₁ = 300 rpm the shaft turns at ω₁ = 2π × 300/60 = 31.415927 rad s⁻¹ and the balls sit at r₁ = 0.10 m: the centrifugal pull is Fc₁ = m·ω₁²·r₁ = 2 × 986.960440 × 0.10 = 197.392088 N, and the crank delivers it to the sleeve as S₁ = 2(a/b)·Fc₁ = 3 × 197.392088 = 592.176264 N. That sleeve load is the SPRING\u2019S compression duty: a 16000 N·m⁻¹ spring carrying 592.176264 N sits at y₀ = S₁/s = 0.037011 m of preload — the designer\u2019s first free choice, the compression the spring must already hold when the governor rides its design speed. Now the step the mechanism exists for: raise the speed ten percent to N₂ = 330 rpm. The balls are flung harder, ω₂ = 2π × 330/60 = 34.557519 rad s⁻¹, the cranks swing outward, the rollers lift the sleeve and compress the spring further, and a NEW equilibrium must be found — because the spring\u2019s resistance grows as the sleeve moves, the ball cannot simply fly out to any radius it likes; it must find the one radius where centrifugal growth and spring growth agree. Solve the sleeve-ledger equation 2(a/b)·m·ω₂²·r = s(y₀ + (b/a)(r − r₁)) — left side, the cranks\u2019 delivered pull at radius r; right side, the spring force at the sleeve it implies — and the register answers: r₂ = 0.135517 m. The balls swung out Δr = 0.035517 m, the sleeve lifted Δy = (b/a)(r₂ − r₁) = (2/3) × 0.035517 = 0.023678 m, and the spring now carries S₂ = 971.024692 N.' },
    { kind: 'callout', tone: 'theorem', title: 'The bell crank is a force transformer', text: 'The ball\u2019s centrifugal growth arrives at the sleeve multiplied by a/b, and the sleeve\u2019s motion returns to the ball divided by it. Force up by 1.5, motion down by 2/3: the product is conserved (work in = work out, the crank is a lever), but the governor\u2019s designer now holds two independent dials — the spring\u2019s stiffness s and the ratio a/b — where Watt held only a height. That is the whole reason the spring family rules high-speed governing.' },
    { kind: 'heading', text: 'Effort and power' },
    { kind: 'para', text: 'The sleeve ledger\u2019s last two entries are the pair an examiner reaches for and a designer prices jobs by, so define them FIRST and compute second. The governor\u2019s EFFORT is the mean force the sleeve must newly overcome for a given percentage rise of speed — not the total force on the sleeve, but the mean of the CHANGE the speed step adds. The governor\u2019s POWER is the effort multiplied by the sleeve\u2019s lift: the work the governor does on its sleeve (or the sleeve on its linkage) in making the change, joules per governing event. The definitions are deliberately about the change, because the sleeve was already in equilibrium at N₁: whatever force it carried there, it was carrying without help, and crediting the governor for forces nothing needs to overcome would be billing for work nobody asked for. The honest reading of \u201cmean force over the lift\u201d is the mean of what is NEW.' },
    { kind: 'figure', caption: 'fig 7.2.5 — the sleeve ledger strip for the register\u2019s +10% step: the spring force rising S₁ = 592.176264 N → S₂ = 971.024692 N over the lift Δy = 0.023678 m; the effort P = 189.424214 N is the mean-of-the-change line and the shaded triangle\u2019s area is the power 4.485192 J.', svg: tomVF5() },
    { kind: 'para', text: 'Price the register\u2019s step. The spring force grows linearly with the lift — s is a straight-line law — from S₁ = 592.176264 N to S₂ = 971.024692 N over the lift Δy = 0.023678 m. The change ΔS = 378.848428 N ramps from zero at the old equilibrium to its full value at the new one, and the mean of a linear ramp is half of it: the effort is P = (S₂ − S₁)/2 = 189.424214 N. The power is that mean effort doing its work across the whole lift: P × Δy = 189.424214 × 0.023678 = 4.485192 J. Fig 7.2.5 draws the arithmetic as geometry — the rising spring line from S₁ to S₂, the dashed effort line at the ramp\u2019s mean height, and the shaded triangle whose area is exactly half the change times the lift — because the triangle IS the power: ½ × 378.848428 × 0.023678 = 4.485192 J, the same number by the same geometry. This is why the /2 is not an examiner\u2019s quirk but the honest integral of a linear growth: mean-of-the-change × lift = area of the change\u2019s triangle, every time, whatever the register.' },
    { kind: 'para', text: 'One boundary check belongs here, because the register carries it and the next seat formalizes it. A spring governor is stable in its radius only if the spring\u2019s resistance grows faster with the ball\u2019s radius than the centrifugal pull does. Reflected through the bell crank to the ball, our spring\u2019s stiffness is s·b²/(2a²) = 16000 × 0.01/0.045 = 3555.556 N·m⁻¹, while the centrifugal pull\u2019s growth rate per metre of radius at the top speed is m·ω₂² = 2 × 1194.222133 = 2388.444 N·m⁻¹. The spring out-slopes the centrifugal effect — 3555.556 against 2388.444 — so the register\u2019s governor is stable across its band: pushed out of equilibrium, the restoring side wins and the ball comes home. What happens at the exact equality, and what the margin buys in hunting and isochronism, is precisely seat 7.3\u2019s law; here we bank the check and the numbers, and move on honestly.' },
    { kind: 'heading', text: 'The family\u2019s ledger' },
    { kind: 'para', text: 'Read the family as one trade written four ways, because that is what fig 7.2.6\u2019s four panels show. The WATT governor buys simplicity at the price of speed: nothing to adjust, nothing to fatigue, the mass even cancelling from its own law — but its controlling force is only the balls\u2019 weight, so its height shrinks as 1/N² and its sleeve falls silent on fast shafts; our register\u2019s quarter-metre cone at 60 rpm is already down to 6.2 centimetres at 120. The PORTER buys authority by adding the sleeve\u2019s dead weight M = 20 kg into the balance: the same balls at the same height now run at 163.819846 rpm and the heavier sleeve can actually shove a throttle through its friction — the classic engine-house governor — but gravity still supplies the restoring pull, so the ceiling stands and the dead weight must be hauled around by the balls\u2019 own centrifugal budget. The PROELL buys sensitivity with geometry alone, the extended arm a/e multiplying the same balls\u2019 moment — the gravity family\u2019s last word before the ceiling. The HARTNELL breaks the ceiling by replacing gravity with a spring: no height to shrink, a stiffness and a bell-crank ratio that are design choices, a compact mechanism happy at 300 rpm and beyond — priced by the sleeve ledger, effort 189.424214 N and power 4.485192 J for its +10% step, and stable here because the spring out-slopes the centrifugal growth.' },
    { kind: 'figure', caption: 'fig 7.2.6 — the four-panel family portrait, each panel carrying its register witness: Watt\u2019s height law, Porter\u2019s dead-weight ledger, Proell\u2019s a/e glance, Hartnell\u2019s spring and bell crank with the pinned sleeve numbers.', svg: tomVF6() },
    { kind: 'para', text: 'The ledger\u2019s closing line is a hand-off, and it is honest about what this seat did and did not answer. We know what each member IS — where its controlling force comes from, what its equilibrium law says, what its sleeve ledger prices. We do not yet know how well any of them GOVERNS: how sensitive each is to a given percentage load change, how fast it returns to equilibrium, whether it overshoots and oscillates about the mean (hunting) or settles cleanly, and what the controlling-force curve\u2019s shape has to say about all of it. Those are the traits of a governor, not its identity, and they get their own seat: 7.3 takes the sensitiveness number we previewed in the Porter ledger (0.025978 for a one-centimetre height wander), the stability check we banked in the Hartnell register (3555.556 against 2388.444), and the isochronous horizon, and builds the character theory of the family. One continuity note before the terms: the Hartnell register\u2019s N₁ = 300 rpm is the same class of shaft this chapter\u2019s first seat sized a flywheel for — one engine, one mean speed, one flywheel to hold the cycle and one governor to hold the mean. The machine\u2019s story is still one story, told in ledgers.' },
    { kind: 'terms', items: [
      { term: 'the division of labor', def: 'the flywheel regulates the within-cycle energy ripple by storage; the governor regulates the mean-speed drift under load by feedback — sensing speed, deciding, and acting on the fuel supply. Neither can do the other\u2019s office.' },
      { term: 'the watt height law', def: 'h = g/ω² for the gravity governor\u2019s equilibrium height; equivalently h·N² = 894.565 (the textbooks\u2019 rounded 895 convention). The mass cancels; the height shrinks as 1/N², killing sensitiveness at speed.' },
      { term: 'the porter ledger', def: 'the sleeve\u2019s dead weight M joining the moment balance: ω²h = g(m + M)/m for equal arms (K = 1). Our register: m = 4, M = 20, h = 0.2 → ω² = 294.3, N = 163.819846 rpm.' },
      { term: 'the proell extension', def: 'balls hung on extensions of the ball arms — the a/e lever — multiplying the same balls\u2019 moment for more sensitivity: N² = (895/h)·(a/e)·(m + M)/m in the textbook convention form. Glanced, not registered, here.' },
      { term: 'the hartnell spring', def: 'the spring-set governor: bell cranks with ball arm a and roller arm b, spring stiffness s at the sleeve. Equilibrium: 2(a/b)·m·ω²·r = s(y₀ + (b/a)(r − r₁)); our register solved it for r₂ = 0.135517 m at 330 rpm.' },
      { term: 'the bell-crank ratio', def: 'a/b = 1.5 in our register — the force transformer\u2019s dial: the ball\u2019s centrifugal growth reaches the sleeve multiplied by a/b (S = 2(a/b)·Fc); the sleeve\u2019s motion returns to the ball divided by it.' },
      { term: 'the sleeve effort', def: 'the mean force the sleeve must NEWLY overcome for a percentage speed rise: P = (S₂ − S₁)/2 = 189.424214 N for the register\u2019s +10% step — the mean of the linear ramp of change, not the total sleeve force.' },
      { term: 'the governor power', def: 'effort × sleeve lift = the work of one governing event: 189.424214 × 0.023678 = 4.485192 J — exactly the area of the change triangle ½·ΔS·Δy on the sleeve ledger strip.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 7.2', items: [
      { q: 'A heavy batch of steel is loaded onto the engine\u2019s flywheel-side machinery and the MEAN speed begins to sink, cycle after cycle. Which instrument answers, and through what?',
        options: [
          'the governor, by moving the fuel supply through its linkage until the mean re-seats',
          'a bigger flywheel, by banking more energy per revolution',
          'the flywheel, by shifting stored energy from one cycle to the next',
          'the governor, by storing energy in its spring and returning it each cycle',
          'nothing on the shaft — a sunk mean speed is permanent',
        ], answer: 0, explain: 'A load change is a TREND, not a cycle ripple: the mean drifts and only feedback can re-seat it, which is the governor\u2019s office — flyballs sense the mean\u2019s fall, the sleeve moves, and the fuel linkage opens the throttle until the mean recovers. Option B and C are the flywheel\u2019s office: storage banks the within-cycle pulse and pays the drags, but a trend never repays, so no rim can bank it. Option D mistakes the governor for a storage device — its spring sets an equilibrium, it does not shuttle cycle energy. Option E surrenders to the drift the whole fuel linkage exists to cure.' },
      { q: 'A Watt governor runs at N = 120 rpm. Its equilibrium height h is closest to:',
        options: [
          '0.062123 m, from h = g/ω² with ω = 12.566371 rad s⁻¹',
          '0.248490 m — the height does not change with speed',
          '0.124245 m — half the 60 rpm height, speed scales h directly',
          '0.015531 m — the height falls as N, not N²',
          '0.496980 m — the height doubles with speed',
        ], answer: 0, explain: 'ω = 2π × 120/60 = 12.566371 rad s⁻¹, ω² = 157.913670, and h = 9.81/157.913670 = 0.062123 m — equivalently h = 894.565/120² from the constant h·N². Option B quotes the 60 rpm register height and denies the law; option C scales h linearly when the law quarters it (double the speed, one-QUARTER the height); option D divides by N where the law divides by N² — its 0.015531 is the law read at 240 rpm, not 120; option E inverts the law\u2019s direction entirely.' },
      { q: 'In the Porter register (m = 4 kg, M = 20 kg, equal arms, h = 0.2 m), the equilibrium ω² = g(m + M)/(m·h) works out to:',
        options: [
          '147.15 rad² s⁻²',
          '294.3 rad² s⁻², giving N = 163.819846 rpm',
          '392.4 rad² s⁻²',
          '9.81 × 20/4 = 49.05 rad² s⁻²',
          '58.86 rad² s⁻²',
        ], answer: 1, explain: 'ω² = 9.81 × (4 + 20)/(4 × 0.2) = 9.81 × 24/0.8 = 235.44/0.8 = 294.3 rad² s⁻², and N = √294.3 × 60/(2π) = 163.819846 rpm — the pinned register. Option A drops the ball\u2019s mass from the numerator (g·M/(m·h)); option C invents a factor 4/3; option D forgets the ball mass m = 4 entirely and never divides by h; option E is g/(m·h) alone — the ball mass left out of the numerator but h kept, a pure sign-structure slip. Every distractor here is a misplaced mass or a missing division, which is exactly where Porter ledger marks are won and lost.' },
      { q: 'In the Hartnell register, the spring load at N₁ = 300 rpm with Fc₁ = 197.392088 N and a/b = 1.5 is:',
        options: [
          'S₁ = 2(a/b)·Fc₁ = 592.176264 N, fixing the preload y₀ = 0.037011 m on the s = 16000 N·m⁻¹ spring',
          'S₁ = Fc₁ = 197.392088 N — the crank passes the force through unchanged',
          'S₁ = (a/b)·Fc₁ = 296.088132 N — the factor 2 is double-counting',
          'S₁ = 197.392088/1.5 = 131.594725 N — the crank divides force',
          'S₁ = 16000 × 0.037011 = 592.176264 N but with no relation to Fc₁',
        ], answer: 0, explain: 'Two cranks each deliver Fc·a of moment, balanced by (S/2)·b each, so S = 2(a/b)·Fc₁ = 3 × 197.392088 = 592.176264 N — and the spring carrying it compresses to y₀ = S₁/s = 592.176264/16000 = 0.037011 m. Option B forgets both the ratio and the factor of two balls; option C remembers the ratio but not the two cranks (296.088132 is ONE crank\u2019s share, S₁/2); option D inverts the multiplier; option E states the preload arithmetic correctly but severs the causal chain from the flyballs — and the question\u2019s point is exactly that chain.' },
      { q: 'For the register\u2019s +10% step (S₁ = 592.176264 N, S₂ = 971.024692 N, lift Δy = 0.023678 m), the governor\u2019s power is:',
        options: [
          '971.024692 × 0.023678 = 22.991949 J',
          '378.848428 × 0.023678 = 8.970383 J',
          '592.176264 × 0.023678 = 14.021565 J',
          '(S₂ − S₁)/2 × Δy = 189.424214 × 0.023678 = 4.485192 J',
          '189.424214 J — force alone, no lift needed',
        ], answer: 3, explain: 'The effort is the mean of the CHANGE, (S₂ − S₁)/2 = 189.424214 N, and the power is effort × lift = 189.424214 × 0.023678 = 4.485192 J — exactly the shaded triangle\u2019s area ½ × 378.848428 × 0.023678 on the sleeve ledger strip. Option A uses the full S₂ (billing forces already carried at N₁); option B skips the mean (the full change, double the truth); option C uses S₁, which the sleeve overcame without help; option E stops at force and never multiplies by the lift — a power with no distance is not a work at all.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 7.2', sets: [
      { level: 'L1', questions: [
        { q: 'State the flywheel-versus-governor division of labor precisely: what each regulates, through what mechanism, and why neither can do the other\u2019s job.',
          solution: [
            'The flywheel regulates the within-cycle energy ripple: it stores and returns energy so the diary\u2019s pulse and drags ride inside a designed speed band, every revolution.',
            'The governor regulates the mean-speed drift under load: it senses the mean (flyballs), decides (equilibrium geometry), and acts (the fuel linkage moves the throttle).',
            'Storage cannot answer a trend: a changed load never repays what it takes, so no inertia can re-seat a mean.',
            'Feedback cannot answer a pulse: the loop cannot follow a disturbance that returns every revolution — and the governor only ever acts through the fuel supply.',
          ], answer: 'The flywheel smooths the per-cycle ripple by storage; the governor re-seats the mean under load by feedback acting on the fuel — storage cannot bank a trend, feedback cannot flatten a pulse.' },
        { q: 'Write the Watt height law, evaluate the constant h·N², and explain honestly how the textbook\u2019s 895 relates to it.',
          solution: [
            'The law: h = g/ω² — the equilibrium height depends on speed alone; the ball\u2019s mass cancelled in the moment balance.',
            'The constant: h·N² is the same at every speed on the hyperbola — at N = 60, h = 0.248490 → h·N² = 894.565; at N = 120, h = 0.062123 → 894.565 again.',
            'Equivalently h·N² = g × (60/(2π))² = 9.81 × 91.189065 = 894.565 — one number for every N on the hyperbola.',
            'The textbooks write N² = 895/h: the 895 is 894.565 ROUNDED — the convention\u2019s rounding is the whole difference, and the engine\u2019s truth is the fuller digit.',
          ], answer: 'h = g/ω² with h·N² = 894.565; the textbook 895 is that same constant rounded for the convention.' },
        { q: 'Census the centrifugal family by controlling force: which members lean on gravity, which add dead weight, which extend the lever, and which carries a spring — one line each on what that choice buys.',
          solution: [
            'Watt — gravity alone through the ball\u2019s weight: the simplest equilibrium, h = g/ω², no parts to set; priced by height shrinking as 1/N².',
            'Porter — gravity plus the sleeve\u2019s dead weight M in the balance: authority the sleeve can feel (our M = 20 kg), paid in a higher running speed at the same height.',
            'Proell — gravity, with the balls on arm extensions (the a/e lever): the same balls deliver more moment, i.e. sensitivity bought with geometry.',
            'Hartnell — a spring of stiffness s through a bell crank (a/b): the restoring force is a design choice, compact and happy at high speed; the sleeve ledger prices it (S₁ = 592.176264 N, effort 189.424214 N, power 4.485192 J here).',
          ], answer: 'Watt: gravity alone. Porter: gravity + dead weight M. Proell: gravity + extended lever a/e. Hartnell: spring s through ratio a/b — the family tree is the controlling force migrating from Earth to designer.' },
      ] },
      { level: 'L2', questions: [
        { q: 'A Watt governor is to be read at N = 90 rpm. Find its equilibrium height h and verify the result against the law\u2019s constant h·N².',
          figures: [{ caption: 'the L2 re-read: ω = 9.424778 rad s⁻¹ at 90 rpm, ω² = 88.826440, h = 0.11044009 m, and the check 0.11044009 × 8100 = 894.565 — the same constant as 60 and 120 rpm', svg: tomVS1() }],
          solution: [
            'Speed to angular rate: ω = 2π × 90/60 = 9.424778 rad s⁻¹.',
            'Square it: ω² = 88.826440 rad² s⁻².',
            'The height law: h = g/ω² = 9.81/88.826440 = 0.11044009 m.',
            'Verify with the constant: h·N² = 0.11044009 × 8100 = 894.565 ✓ — the same constant the 60 rpm and 120 rpm stations returned, as the law demands.',
          ], answer: 'h = 0.11044009 m, and h·N² = 894.565 ✓ — the third station on the same hyperbola.' },
        { q: 'A Watt governor is built with an equilibrium height of h = 0.15 m. At what shaft speed N does it ride equilibrium?',
          solution: [
            'Invert the constant: h·N² = 894.565 → N² = 894.565/0.15.',
            'N² = 5963.764869 → N = 77.225416 rpm.',
            'Sanity read: a taller cone (0.15 m against the register\u2019s 0.248490 m at 60) must mean a HIGHER speed than 60 — 77.2 sits between 60 and the 0.062123 m station at 120 ✓.',
            'The lever you hold: height and speed trade on a fixed constant — set one, the other is spoken for.',
          ], answer: 'N = √(894.565/0.15) = 77.225416 rpm.' },
        { q: 'The Porter ledger\u2019s companion read: with m = 4, M = 20, equal arms, the height wanders one centimetre from 0.20 to 0.19 m. Find the new speed and the sensitiveness of this governor.',
          solution: [
            'The ledger at h = 0.19: ω² = 9.81 × 24/(4 × 0.19) = 235.44/0.76 = 309.789474 rad² s⁻².',
            'N₂ = √309.789474 × 60/(2π) = 168.075616 rpm (against the register\u2019s N₁ = 163.819846 at h = 0.20).',
            'Sensitiveness = (N₂ − N₁)/N₁ = 4.255770/163.819846 = 0.025978 for that one-centimetre wander.',
            'Read: a 5% height change bought a 2.6% speed change — the ratio is the governor\u2019s voice, and 7.3 makes the number formal.',
          ], answer: 'N₂ = 168.075616 rpm; sensitiveness (N₂ − N₁)/N₁ = 0.025978.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The Porter ledger run again with the height halved: m = 4, M = 20, equal arms, h = 0.1 m. Find ω² and N, and show the check against the register\u2019s h = 0.2 answer.',
          solution: [
            'ω² = g(m + M)/(m·h) = 9.81 × 24/(4 × 0.1) = 235.44/0.4 = 588.6 rad² s⁻².',
            'N = √588.6 × 60/(2π) = 231.676248 rpm.',
            'The check: halving h doubles ω², and N scales as √ω² — so N should be the register\u2019s 163.819846 × √2.',
            '163.819846 × 1.414214 = 231.676248 ✓ — exact, and the lesson is the square root: heights buy speed, but at a halving-rate discount.',
          ], answer: 'ω² = 588.6 rad² s⁻², N = 231.676248 rpm = 163.819846 × √2 ✓.' },
        { q: 'The register\u2019s spring carries S₁ = 592.176264 N at preload. Find y₀ for s = 16000 N·m⁻¹, then the spring force if the sleeve stood at compression y = 0.05 m.',
          solution: [
            'Preload: y₀ = S₁/s = 592.176264/16000 = 0.037011 m — the compression the spring already holds at N₁ = 300 rpm.',
            'At y = 0.05 m the spring\u2019s straight-line law gives S = s·y = 16000 × 0.05 = 800 N EXACT.',
            'The step from preload: Δy = 0.05 − 0.037011 = 0.012989 m of lift, costing ΔS = 800 − 592.176264 = 207.823736 N of force.',
            'Read: the spring is the governor\u2019s price list — every millimetre of sleeve travel is billed at s = 16000 N·m⁻¹.',
          ], answer: 'y₀ = 0.037011 m; at y = 0.05 m the spring carries 800 N exactly.' },
        { q: 'The bell-crank ratio as a force transformer: with Fc = 197.392088 N at the ball and a/b = 1.5, find the sleeve load S. Then state S if the crank were built with a/b = 1, and what the comparison teaches.',
          solution: [
            'Transformation: S = 2(a/b)·Fc = 2 × 1.5 × 197.392088 = 592.176264 N — the register\u2019s value.',
            'At a/b = 1: S = 2 × 1 × 197.392088 = 394.784176 N — the two balls pass their pull through undignified, merely doubled.',
            'The factor 2 is the PAIR of cranks; the ratio is the crank\u2019s own leverage — separating them separates design choices from ball-count.',
            'Read: the ratio dial moves sleeve force without touching the balls — Watt had no such dial.',
          ], answer: 'S = 592.176264 N at a/b = 1.5; 394.784176 N at a/b = 1 — the ratio is pure leverage on the same balls.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The register re-solved at a gentler step: N₂ = 315 rpm (+5%). Run the whole sleeve ledger — ω₂, r₂, Δy, S₂, effort, power.',
          figures: [{ caption: 'the L4 re-solve at 315 rpm: ω₂ = 32.986723 rad s⁻¹, r₂ = 0.11466873 m, Δy = 0.00977915 m, S₂ = 748.642683 N, effort P = 78.233209 N, power 0.765054 J — the same ledger, a smaller triangle', svg: tomVS2() }],
          solution: [
            'Speed step: ω₂ = 2π × 315/60 = 32.986723 rad s⁻¹ (against ω₁ = 31.415927 at 300).',
            'Equilibrium, same as the register: 2(a/b)·m·ω₂²·r = s(y₀ + (b/a)(r − r₁)) with S₁ = 592.176264, y₀ = 0.037011 unchanged.',
            'Solve for the radius: r₂ = 0.11466873 m — the balls swung out Δr = 0.01466873 m.',
            'Lift: Δy = (b/a)(r₂ − r₁) = (2/3) × 0.01466873 = 0.00977915 m.',
            'Sleeve load: S₂ = s(y₀ + Δy) = 16000 × 0.046790167 = 748.642683 N.',
            'Effort: P = (S₂ − S₁)/2 = (748.642683 − 592.176264)/2 = 78.233209 N.',
            'Power: P × Δy = 78.233209 × 0.00977915 = 0.765054 J — the smaller triangle.',
          ], answer: 'ω₂ = 32.986723; r₂ = 0.11466873 m; Δy = 0.00977915 m; S₂ = 748.642683 N; effort 78.233209 N; power 0.765054 J.' },
        { q: 'Definitions under pressure: a colleague prices the register\u2019s +10% step as S₂ × Δy and calls it the governor power. Give the correct effort and power, and explain precisely why the mean-of-the-change is the honest reading.',
          solution: [
            'The register\u2019s step: S₁ = 592.176264 → S₂ = 971.024692 over Δy = 0.023678 m.',
            'Effort: P = (S₂ − S₁)/2 = 189.424214 N — the mean of the CHANGE, not of the total force.',
            'Power: P × Δy = 189.424214 × 0.023678 = 4.485192 J (the colleague\u2019s S₂ × Δy = 22.991949 J bills forces the sleeve already overcame unaided at N₁).',
            'Why the mean-of-the-change: the sleeve carries S₁ at N₁ without help; what is NEW is the ramp ΔS, growing linearly 0 → 378.848428 across the lift.',
            'The mean of a linear ramp is its half — and the geometry agrees: the change triangle\u2019s area is ½ × ΔS × Δy = 4.485192 J, the same number.',
          ], answer: 'Effort P = (S₂ − S₁)/2 = 189.424214 N; power = 4.485192 J — the mean-of-the-change is honest because S₁ was never a burden to overcome.' },
        { q: 'The stability check as numbers: the register\u2019s reflected spring stiffness is s·b²/(2a²) and the centrifugal growth rate at N₂ is m·ω₂². Compute both, state which wins, and find the spring stiffness s at which the race would end in a tie at 330 rpm.',
          solution: [
            'Reflected stiffness: k_refl = s·b²/(2a²) = 16000 × 0.01/(2 × 0.0225) = 160/0.045 = 3555.556 N·m⁻¹.',
            'Centrifugal gradient: m·ω₂² = 2 × 34.557519² = 2388.444 N·m⁻¹.',
            'The verdict: 3555.556 > 2388.444 — the spring out-slopes the centrifugal growth, so the register is stable across its band.',
            'The tie: stability\u2019s boundary is k_refl = m·ω₂² → s_tie = m·ω₂²·2a²/b² = 2388.444 × 0.045 = 107.480 N·m⁻¹ — far softer than our 16000, which is why the register sits deep in stable territory.',
            'The hand-off: what the margin buys (clean settle versus hunting) is 7.3\u2019s law.',
          ], answer: 'k_refl = 3555.556 vs m·ω₂² = 2388.444 N·m⁻¹ — stable; the tie would come at s = 107.480 N·m⁻¹.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The sensitiveness collapse, quantified: using dh/h = −2 dN/N, find how far a 1% speed rise moves a Watt governor\u2019s balls at 60 rpm and at 120 rpm, and state the design verdict for a fast shaft.',
          solution: [
            'The differential: dh = −2h(dN/N) — a 1% speed rise cuts the height 2%.',
            'At 60 rpm: h = 0.248490 → dh = 2 × 0.248490 × 0.01 = 0.004969804 m ≈ 4.97 mm of ball travel.',
            'At 120 rpm: h = 0.062123 → dh = 2 × 0.062123 × 0.01 = 0.001242451 m ≈ 1.24 mm.',
            'The ratio is exact: the same 1% buys quarter the travel at double the speed — and it keeps quartering.',
            'Verdict: a Watt governor on a fast shaft goes mute — its sleeve\u2019s signal drowns in friction and backlash; sensitivity must be bought by mechanism (Porter, Proell) or by spring (Hartnell).',
          ], answer: '4.97 mm at 60 rpm against 1.24 mm at 120 rpm — travel collapses as 1/N², so gravity-only governors are slow-shaft instruments.' },
        { q: 'A design seminar asks: could a Porter governor hold our register\u2019s height h = 0.2 m on a 600 rpm shaft with the same m = 4 kg balls? Find the dead weight M the sleeve would need, and give the verdict with the Hartnell as the alternative.',
          solution: [
            'The shaft: ω = 2π × 600/60 = 62.831853 rad s⁻¹, ω² = 3947.841760 rad² s⁻².',
            'The ledger inverted for M: h = g(m + M)/(m·ω²) → m + M = m·ω²·h/g = 4 × 3947.841760 × 0.2/9.81.',
            'm + M = 3158.273408/9.81 = 322.067382 → M = 318.067382 kg.',
            'The verdict: a 318 kg sleeve — a dead weight bigger than the engine\u2019s own flywheel rim — hauled around by 4 kg balls; absurd, and it is the honest price of gravity at speed.',
            'The Hartnell answer: the spring supplies the sleeve force without any pendulum geometry (our register carries it at 300 rpm with s = 16000 N·m⁻¹ and a/b = 1.5), which is why the spring family rules fast shafts.',
          ], answer: 'M = 318.067382 kg — gravity-family governing at 600 rpm is a dead-weight farce; the Hartnell spring is the family\u2019s answer at speed.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the seat as an examiner: state the family\u2019s one-line organizing law, place all four members on it with their register witnesses, and name the question this seat deliberately left for 7.3.',
          solution: [
            'The organizing law: WHAT SUPPLIES THE CONTROLLING FORCE decides the governor\u2019s character — gravity (slow, simple, dies at speed) versus spring (design-chosen, compact, fast).',
            'Watt — gravity alone: h = g/ω², h·N² = 894.565; 0.248490 m at 60 rpm, 0.062123 m at 120 rpm.',
            'Porter — gravity + dead weight: m = 4, M = 20, h = 0.2 → ω² = 294.3, N = 163.819846 rpm; sensitiveness 0.025978 at h = 0.19. Proell — the a/e extension: N² = (895/h)·(a/e)·(m+M)/m, the sensitivity multiplier, glanced not registered.',
            'Hartnell — the spring: a/b = 1.5, S₁ = 592.176264, y₀ = 0.037011; r₂ = 0.135517, Δy = 0.023678, effort 189.424214 N, power 4.485192 J; stable (3555.556 > 2388.444).',
            'Left for 7.3: how WELL any member governs — sensitiveness formalized, the stability/hunting law of the controlling-force curve, and the isochronous horizon the reflected stiffness hints at.',
          ], answer: 'The controlling force organizes the family (Watt, Porter, Proell on gravity\u2019s variants; Hartnell on a spring), each with its register witness above; the how-well-does-it-govern question — sensitiveness, stability, hunting — is 7.3\u2019s inheritance.' },
      ] },
    ] },
  ],
}

export default lessonTom702
