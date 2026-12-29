import type { Block, Lesson } from '../../../types'

// seat 9.1 (tom901), ENG RUN 52 — theory-of-machines ch.9 'The Gyroscopic Couple',
// lesson 'The Couple Derived'. Born ELI5 (amendment 17, 2026-12-28): the voice of
// docs/project/ELI5_PEDAGOGY.md carries the whole seat — tiny sentences, home-first
// analogies, name-and-gloss, warm coach — while every formal anchor and every
// Cengage solution staircase stays. Orchestrator direct-write on the banked spec
// (spec-tom901.md) after the swarm wave died empty three-for-three (the
// degraded-gateway law; the RUN 47-51 direct-write precedent). Every number rides
// scripts/pin_check_tm9.py (134 checks, 0 FAILURES — registers R9a + the direction
// table S1b + the fat-spin law S1d + the seated keys C6), at engine truth exactly,
// g = 9.81 m·s⁻².
// REGISTER R9a (the spun disc, m = 8 kg, r = 0.20 m): I = ½·m·r² = 0.16 kg·m² EXACT.
//   N = 3000 rpm → ω = 314.159265 rad·s⁻¹ (= 100π EXACT). L = I·ω = 50.265482
//   kg·m²·s⁻¹ (= 16π EXACT). Precession ωₚ = 2 EXACT rad·s⁻¹ — a full circle in
//   T = 3.141593 s (= π EXACT). G = I·ω·ωₚ = 100.530965 N·m (= 32π EXACT).
//   Gyroscopic acceleration α꜀ = ω·ωₚ = 628.318531 rad·s⁻². δθ in 0.01 s = 0.02 rad
//   EXACT; |ΔL| = 1.005310 kg·m²·s⁻¹ = G·δt EXACT.
// S1b direction table (engine cross products): spin +Y & precession +Z → active −X;
//   spin +X & +Z → active +Y; spin +Z & +X → active −Y; reactive = −active ALWAYS;
//   the couple axis ⟂ both the spin and the precession axes; parallel → 0 EXACT.
// S1d fat-spin law: the same G from ω = 628.318531 needs ωₚ = 1 EXACT; I = 0.32
//   needs ωₚ = 1 EXACT. Doubled spin HALVES the needed precession at fixed couple.
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing
// are OURS; no book figure or example appears here.

// ------------------------------------------------------------------
// helper family tomA — palette c509, font f509 (seat 9.1 only)
// ------------------------------------------------------------------
const c509 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#2f5f5c', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff' }
const f509 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomATxt = (x: number, y: number, s: string, size = 13, color = c509.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f509}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomALine = (x1: number, y1: number, x2: number, y2: number, color = c509.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomACirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c509.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomADot = (x: number, y: number, color = c509.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomAArrow = (x1: number, y1: number, x2: number, y2: number, color = c509.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomALine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomAHalo = (x: number, y: number, s: string, size = 13, color = c509.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f509}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomAPoly = (pts: [number, number][], color = c509.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomARect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c509.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomAPill = (cx: number, cy: number, s: string, size = 11.5, color = c509.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c509.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f509}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}
const tomABadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#eef4f2" stroke="${c509.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f509}" font-size="11" fill="${c509.ink}" text-anchor="middle" font-weight="700">${s}</text>`
const tomAEllipse = (cx: number, cy: number, rx: number, ry: number, fill = 'none', stroke = c509.ink, sw = 2, dash = ''): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

// ------------------------------------------------------------------
// body figure F1 — the disc and its three axes
// ------------------------------------------------------------------
const tomAF1 = (): string => {
  const g: string[] = []
  g.push(tomATxt(400, 20, 'THE SPINNING DISC AND ITS THREE AXES', 11.5, c509.ink))
  const cx = 300, cy = 230
  // the disc drawn edge-on: spin about the horizontal axis OX
  g.push(tomAEllipse(cx, cy, 120, 34, c509.panel, c509.teal, 2.6))
  g.push(tomALine(cx - 150, cy, cx + 170, cy, c509.ink, 2.2))
  g.push(tomAArrow(cx + 150, cy, cx + 205, cy, c509.teal, 3))
  g.push(tomAHalo(cx + 118, cy - 16, 'axis of spin OX', 10.5, c509.tealInk))
  g.push(tomAHalo(cx + 118, cy + 28, 'ω = 314.159265 rad·s⁻¹', 10.5, c509.tealInk))
  g.push(tomAHalo(cx - 60, cy - 48, 'the disc: m = 8 kg, r = 0.20 m', 10.5, c509.ink))
  g.push(tomAHalo(cx - 60, cy - 34, 'I = 0.16 kg·m² EXACT', 10.5, c509.ink))
  // spin direction curls on the disc face
  g.push(tomAArrow(cx - 60, cy - 8, cx - 20, cy - 6, c509.amber, 2))
  g.push(tomAArrow(cx + 30, cy + 6, cx + 70, cy + 4, c509.amber, 2))
  g.push(tomAHalo(cx - 18, cy + 32, 'spin sense', 10.5, c509.amber))
  // the precession axis (vertical OY)
  g.push(tomAArrow(cx, cy + 44, cx, 76, c509.orange, 3))
  g.push(tomAArrow(cx, cy + 44, cx, 396, c509.orange, 3))
  g.push(tomAHalo(cx - 12, 92, 'axis of precession OY', 10.5, c509.orange, 'end'))
  g.push(tomAHalo(cx - 12, 110, 'ωₚ = 2 EXACT rad·s⁻¹', 10.5, c509.orange, 'end'))
  // the couple axis (toward the viewer, OZ) drawn as a dot-circled point
  g.push(tomACirc(cx + 170, cy - 60, 16, c509.white, c509.red, 2.2))
  g.push(tomADot(cx + 170, cy - 60, c509.red, 5))
  g.push(tomAHalo(cx + 170, cy - 86, 'axis of the couple OZ', 10.5, c509.red))
  g.push(tomAHalo(cx + 170, cy - 72, 'the couple vector comes OUT at you', 10.5, c509.red))
  g.push(tomAPill(400, 300, 'three axes, one disc: spin OX, precession OY, couple OZ — each ⟂ the other two', 11))
  g.push(tomATxt(400, 432, 'the spin axis carries the angular momentum; the precession axis turns it; the couple axis pays for it', 10, c509.ink))
  return tomASvg(800, 456, 'The spinning disc and its three perpendicular axes: the disc of 8 kilograms and 0.20 metre radius spins about the horizontal axis OX at 314.159265 radians per second, the vertical axis OY carries the precession at 2 exact radians per second, and the axis OZ pointing out of the drawing carries the gyroscopic couple of 100.530965 newton-metres.', g)
}

// ------------------------------------------------------------------
// body figure F2 — the angular-momentum walk (ΔL chord)
// ------------------------------------------------------------------
const tomAF2 = (): string => {
  const g: string[] = []
  g.push(tomATxt(400, 20, 'THE ANGULAR-MOMENTUM WALK — WHERE ΔL COMES FROM', 11.5, c509.ink))
  const cx = 210, cy = 250, R = 130
  g.push(tomACirc(cx, cy, R, 'none', c509.sep, 1.6, '6 5'))
  g.push(tomAArrow(cx, cy, cx + R, cy, c509.teal, 3.4))
  g.push(tomAHalo(cx + R + 10, cy + 4, 'L now', 11, c509.teal, 'start'))
  g.push(tomAHalo(cx + R + 10, cy + 20, '50.265482', 10, c509.teal, 'start'))
  // the axis turned by δθ = 0.02 rad (exaggerated for the drawing)
  const th = 0.34
  const ex = cx + R * Math.cos(th), ey = cy - R * Math.sin(th)
  g.push(tomAArrow(cx, cy, ex, ey, c509.orange, 3.4))
  g.push(tomAHalo(ex + 8, ey - 8, 'L after δt', 11, c509.orange, 'start'))
  g.push(tomAHalo(ex + 8, ey + 10, 'same size', 10.5, c509.orange, 'start'))
  // the arc and the chord
  g.push(tomAPoly([[cx + R, cy], [cx + R * Math.cos(th / 2) + 6, cy - R * Math.sin(th / 2) + 10], [ex, ey]], c509.mid, 1.6, 'none', '3 3'))
  g.push(tomAHalo(cx + R + 4, cy - 88, 'arc δθ = 0.02 rad', 10.5, c509.mid, 'end'))
  g.push(tomAArrow(cx + R * Math.cos(th), cy, ex, ey, c509.red, 2.6))
  g.push(tomAHalo(cx + R * Math.cos(th) - 10, cy - 24, 'ΔL', 11, c509.red, 'end'))
  g.push(tomAHalo(cx + R * Math.cos(th) - 10, cy - 10, '1.005310', 10.5, c509.red, 'end'))
  g.push(tomADot(cx, cy, c509.ink, 4.5))
  g.push(tomAHalo(cx - 30, cy + 40, 'the tip of L walks this dotted circle', 10.5, c509.mid, 'end'))
  // the arithmetic panel
  g.push(tomARect(430, 90, 330, 240, '#f8fafc', c509.sep, 1.4, 8))
  const rows: [string, string][] = [
    ['δθ in δt = 0.01 s', 'ωₚ·δt = 0.02 rad EXACT'],
    ['|ΔL| = L·δθ', '50.265482 × 0.02'],
    ['|ΔL|', '1.005310 kg·m²·s⁻¹'],
    ['C = |ΔL| / δt', '1.005310 / 0.01'],
    ['C', '100.530965 N·m'],
    ['check: C = I·ω·ωₚ', '0.16 × 314.159265 × 2'],
    ['= 32π EXACT', '100.530965 EXACT'],
  ]
  rows.forEach((r, i) => {
    g.push(tomATxt(448, 122 + i * 30, r[0], 10.5, c509.ink, 'start'))
    g.push(tomATxt(748, 122 + i * 30, r[1], 10.5, i === 6 ? c509.red : c509.tealInk, 'end', '700'))
  })
  g.push(tomAPill(400, 396, 'the tip of L walks a circle of radius L — the chord it gains in δt IS the work of the couple', 11))
  g.push(tomATxt(400, 432, 'divide the gained chord by the time it took and the couple falls out: C = L·ωₚ = I·ω·ωₚ', 10, c509.ink))
  return tomASvg(800, 456, 'The angular-momentum walk: the spin vector of magnitude 50.265482 kilogram metres squared per second turns through 0.02 radians in 0.01 seconds, gaining a chord of 1.005310 kilogram metres squared per second; dividing that chord by the time gives the gyroscopic couple of 100.530965 newton-metres, exactly 32 pi, identical to I times omega times omega-p.', g)
}

// ------------------------------------------------------------------
// body figure F3 — the direction table (three cases)
// ------------------------------------------------------------------
const tomAF3 = (): string => {
  const g: string[] = []
  g.push(tomATxt(400, 20, 'THE DIRECTION TABLE — THREE SENSES, ONE LAW', 11.5, c509.ink))
  const panel = (ox: number, title: string, spin: [number, number, string], prec: [number, number, string], act: string, actColor: string) => {
    const cx = ox + 120, cy = 190
    g.push(tomARect(ox + 10, 44, 240, 250, '#f8fafc', c509.sep, 1.4, 8))
    g.push(tomATxt(cx, 66, title, 10.5, c509.ink))
    // mini axes: x to the right, y up, z out (circle-dot)
    g.push(tomAArrow(cx - 80, cy, cx + 70, cy, c509.mid, 1.8))
    g.push(tomATxt(cx + 80, cy + 16, 'x', 10, c509.mid))
    g.push(tomAArrow(cx, cy + 60, cx, cy - 70, c509.mid, 1.8))
    g.push(tomATxt(cx - 6, cy - 80, 'y', 10, c509.mid))
    g.push(tomACirc(cx + 62, cy - 62, 9, c509.white, c509.mid, 1.6))
    g.push(tomADot(cx + 62, cy - 62, c509.mid, 3))
    g.push(tomATxt(cx + 62, cy - 76, 'z', 10, c509.mid))
    // spin vector
    g.push(tomAArrow(cx, cy, cx + spin[0] * 55, cy - spin[1] * 55, c509.teal, 3))
    g.push(tomAHalo(cx + spin[0] * 55 + 8, cy - spin[1] * 55 - 8, spin[2], 10, c509.tealInk, spin[0] >= 0 ? 'start' : 'end'))
    // precession vector
    g.push(tomAArrow(cx, cy, cx + prec[0] * 40, cy - prec[1] * 40, c509.orange, 3))
    g.push(tomAHalo(cx + prec[0] * 40 + 6, cy - prec[1] * 40 - 8, prec[2], 10, c509.amber, prec[0] >= 0 ? 'start' : 'end'))
    // active couple axis
    g.push(tomABadge(cx + 8, cy + 96, act))
    g.push(tomAHalo(cx + 8, cy + 122, actColor, 10, c509.red, 'start'))
  }
  panel(10, 'case A — spin +y, turn +z', [1, 0, 'spin'], [0, 1, 'turn'], '−x', 'active −X (rearward)')
  panel(280, 'case B — spin +x, turn +z', [1, 0, 'spin'], [0, 1, 'turn'], '+y', 'active +Y (leftward)')
  panel(550, 'case C — spin +z, turn +x', [0, 1, 'spin'], [1, 0, 'turn'], '−y', 'active −Y (downward)')
  g.push(tomATxt(400, 322, 'case B draws spin +x and turn +z: the active couple lands on +y — the cross product never lies', 10, c509.ink))
  g.push(tomAPill(400, 352, 'reactive = −active ALWAYS: the disc takes one sense, the frame takes the other', 11))
  g.push(tomATxt(400, 396, 'the couple axis is perpendicular to BOTH the spin axis and the precession axis — every time', 10, c509.ink))
  g.push(tomATxt(400, 420, 'parallel spin and precession couple to 0 EXACT — the law 9.2 will spend on ships', 10, c509.mid))
  return tomASvg(800, 444, 'The direction table of three cases computed by the engine cross products: spin along plus y with precession along plus z gives an active couple along minus x, spin along plus x with precession along plus z gives an active couple along plus y, and spin along plus z with precession along plus x gives an active couple along minus y; the reactive couple is always the exact opposite and the couple axis is perpendicular to both the spin and the precession axes.', g)
}

// ------------------------------------------------------------------
// body figure F4 — the needed-precession hyperbola
// ------------------------------------------------------------------
const tomAF4 = (): string => {
  const g: string[] = []
  g.push(tomATxt(400, 20, 'THE FAT-SPIN LAW — SAME COUPLE, FASTER SPIN, LAZIER WALK', 11.5, c509.ink))
  const x0 = 130, y0 = 330, sx = 320 / 700, sy = 240 / 8
  const pt = (om: number, wp: number): [number, number] => [x0 + om * sx, y0 - wp * sy]
  // axes
  g.push(tomAArrow(x0, y0, x0 + 380, y0, c509.mid, 1.8))
  g.push(tomAArrow(x0, y0, x0, y0 - 260, c509.mid, 1.8))
  g.push(tomATxt(x0 + 396, y0 + 4, 'ω (rad·s⁻¹)', 10, c509.mid, 'start'))
  g.push(tomATxt(x0 - 10, y0 - 268, 'ωₚ needed', 10, c509.mid, 'end'))
  // ticks
  for (const om of [100, 200, 300, 400, 500, 600]) {
    g.push(tomALine(pt(om, 0)[0], y0, pt(om, 0)[0], y0 + 5, c509.sep, 1.2))
    g.push(tomATxt(pt(om, 0)[0], y0 + 18, String(om), 9, c509.mid))
  }
  for (const wp of [1, 2, 3, 4, 5, 6, 7]) {
    g.push(tomALine(x0 - 5, y0 - wp * sy, x0, y0 - wp * sy, c509.sep, 1.2))
    g.push(tomATxt(x0 - 10, y0 - wp * sy + 3, String(wp), 9, c509.mid, 'end'))
  }
  // the hyperbola wp = G/(I*om), G = 100.530965, I = 0.16 -> wp = 628.318531/om
  const pts: [number, number][] = []
  for (let k = 0; k <= 60; k++) {
    const om = 100 + (k * 600) / 60
    pts.push(pt(om, Math.min(7.9, 628.318531 / om)))
  }
  g.push(tomAPoly(pts, c509.teal, 2.6))
  // the two register points
  const p1 = pt(314.159265, 2), p2 = pt(628.318531, 1)
  g.push(tomADot(p1[0], p1[1], c509.red, 5))
  g.push(tomAHalo(p1[0] + 10, p1[1] - 8, 'ω = 314.159265', 9.8, c509.red, 'start'))
  g.push(tomAHalo(p1[0] + 10, p1[1] + 6, 'ωₚ = 2 EXACT', 9.8, c509.red, 'start'))
  g.push(tomADot(p2[0], p2[1], c509.amber, 5))
  g.push(tomAHalo(p2[0] + 10, p2[1] + 14, 'ω = 628.318531', 9.8, c509.amber, 'start'))
  g.push(tomAHalo(p2[0] + 10, p2[1] + 28, 'ωₚ = 1 EXACT', 9.8, c509.amber, 'start'))
  g.push(tomAPill(560, 84, 'double the spin and the walk rate HALVES — the same couple pays half the turn', 11))
  g.push(tomATxt(400, 432, 'the curve is ωₚ = G/(I·ω): the same 100.530965 N·m ask, priced at every spin speed', 10, c509.ink))
  return tomASvg(800, 456, 'The fat-spin law hyperbola: the precession rate needed to hold a fixed couple of 100.530965 newton-metres falls as one over the spin speed, from 2 exact radians per second at 314.159265 radians per second of spin to 1 exact radian per second at 628.318531 — doubling the spin halves the walk.', g)
}

// ------------------------------------------------------------------
// body figure F5 — the linear price map
// ------------------------------------------------------------------
const tomAF5 = (): string => {
  const g: string[] = []
  g.push(tomATxt(400, 20, 'THE PRICE MAP — G IS A STRAIGHT LINE IN ωₚ', 11.5, c509.ink))
  const x0 = 130, y0 = 340, sx = 300 / 4, sy = 240 / 200
  const pt = (wp: number, G: number): [number, number] => [x0 + wp * sx, y0 - G * sy]
  g.push(tomAArrow(x0, y0, x0 + 360, y0, c509.mid, 1.8))
  g.push(tomAArrow(x0, y0, x0, y0 - 260, c509.mid, 1.8))
  g.push(tomATxt(x0 + 374, y0 + 4, 'ωₚ (rad·s⁻¹)', 10, c509.mid, 'start'))
  g.push(tomATxt(x0 - 10, y0 - 268, 'G (N·m)', 10, c509.mid, 'end'))
  for (const wp of [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4]) {
    g.push(tomALine(pt(wp, 0)[0], y0, pt(wp, 0)[0], y0 + 5, c509.sep, 1.2))
    g.push(tomATxt(pt(wp, 0)[0], y0 + 18, String(wp), 9, c509.mid))
  }
  for (const G of [50, 100, 150, 200]) {
    g.push(tomALine(x0 - 5, y0 - G * sy, x0, y0 - G * sy, c509.sep, 1.2))
    g.push(tomATxt(x0 - 10, y0 - G * sy + 3, String(G), 9, c509.mid, 'end'))
  }
  g.push(tomALine(pt(0, 0)[0], y0, pt(4, 0.16 * 314.159265 * 4)[0], y0 - 0.16 * 314.159265 * 4 * sy, c509.teal, 2.8))
  const p = pt(2, 100.530965)
  g.push(tomADot(p[0], p[1], c509.red, 5.5))
  g.push(tomAHalo(p[0] + 14, p[1] - 6, 'our point: ωₚ = 2 EXACT', 9.8, c509.red, 'start'))
  g.push(tomAHalo(p[0] + 14, p[1] + 10, 'G = 100.530965 N·m', 9.8, c509.red, 'start'))
  g.push(tomAHalo(pt(0.62, 52)[0], pt(0.62, 52)[1], 'slope = I·ω = 50.265482', 10, c509.tealInk, 'start'))
  g.push(tomAHalo(pt(0.62, 40)[0], pt(0.62, 40)[1], '(= 16π EXACT)', 9.5, c509.tealInk, 'start'))
  g.push(tomAPill(560, 84, 'every rad·s⁻¹ of precession costs exactly 50.265482 N·m for this rotor', 11))
  g.push(tomATxt(400, 432, 'G = (I·ω)·ωₚ — the rotor sells precession at one fixed price per radian per second', 10, c509.ink))
  return tomASvg(800, 456, 'The linear price map: the gyroscopic couple of the register rotor grows as a straight line of slope 50.265482 newton-metres per radian per second of precession, passing through the register point of 2 exact radians per second and 100.530965 newton-metres, which is exactly 32 pi.', g)
}

// ------------------------------------------------------------------
// body figure F6 — the frame view (active on disc, reactive on frame)
// ------------------------------------------------------------------
const tomAF6 = (): string => {
  const g: string[] = []
  g.push(tomATxt(400, 20, 'WHO FEELS WHAT — THE ACTIVE COUPLE AND ITS REACTION', 11.5, c509.ink))
  const cx = 260, cy = 220
  // the frame (a bracket)
  g.push(tomARect(60, 120, 40, 200, c509.panel, c509.mid, 1.6, 6))
  g.push(tomAHalo(80, 108, 'the frame', 10, c509.mid))
  // the axle
  g.push(tomALine(100, cy, cx + 110, cy, c509.ink, 3))
  // the bearings
  g.push(tomARect(130, cy - 16, 18, 32, c509.white, c509.green, 2.2, 3))
  g.push(tomARect(cx + 30, cy - 16, 18, 32, c509.white, c509.green, 2.2, 3))
  g.push(tomAHalo(139, cy + 46, 'bearing', 10, c509.green))
  g.push(tomAHalo(cx + 39, cy + 46, 'bearing', 10, c509.green))
  // the disc
  g.push(tomAEllipse(cx + 110, cy, 26, 52, c509.panel, c509.teal, 2.6))
  g.push(tomAHalo(cx + 110, cy + 78, 'the disc: spin ω = 314.159265', 10.5, c509.tealInk))
  // the active couple on the disc (about the spin axis plane — drawn as a torque arrow pair)
  g.push(tomAArrow(cx + 110, cy - 96, cx + 62, cy - 96, c509.orange, 2.6))
  g.push(tomAArrow(cx + 158, cy - 96, cx + 206, cy - 96, c509.orange, 2.6))
  g.push(tomAHalo(cx + 134, cy - 108, 'active couple on the disc', 10, c509.amber))
  g.push(tomAHalo(cx + 134, cy - 94, 'makes it precess: 100.530965 N·m', 9.5, c509.amber))
  // the reactive couple on the frame
  g.push(tomAArrow(58, 300, 130, 300, c509.red, 2.6))
  g.push(tomAHalo(94, 318, 'reactive couple on the frame', 10, c509.red))
  g.push(tomAHalo(94, 334, 'same 100.530965 N·m, opposite sense', 10.5, c509.red))
  g.push(tomALine(100, cy, 100, 300, c509.sep, 1.4, '4 4'))
  g.push(tomAPill(400, 220, 'the bearings are the postman: whatever couple the disc refuses, the frame receives', 11))
  g.push(tomATxt(400, 400, 'you tip a spinning wheel; it turns your hands — seat 9.2 prices that shove on ships, aircraft and cars', 10, c509.ink))
  return tomASvg(800, 424, 'The frame view: the spinning disc on its axle between two bearings feels the active gyroscopic couple of 100.530965 newton-metres that makes it precess, and delivers the equal and opposite reactive couple to the frame through those bearings — the shove you feel when you tip a spinning bicycle wheel.', g)
}

// ------------------------------------------------------------------
// solution figure S1 — the ΔL = G·δt witness panel
// ------------------------------------------------------------------
const tomAS1 = (): string => {
  const g: string[] = []
  g.push(tomATxt(400, 20, 'S1 — THE SHARE-OUT WITNESS: ONE HUNDREDTH OF A SECOND AT A TIME', 11.5, c509.ink))
  g.push(tomARect(40, 44, 340, 300, '#f8fafc', c509.sep, 1.4, 8))
  const rows: [string, string, boolean][] = [
    ['δt chosen', '0.01 s', false],
    ['δθ = ωₚ·δt', '2 × 0.01 = 0.02 rad EXACT', true],
    ['arc |ΔL| = L·δθ', '50.265482 × 0.02', false],
    ['|ΔL|', '1.005310 kg·m²·s⁻¹', false],
    ['couple C = |ΔL|/δt', '1.005310 / 0.01', false],
    ['C', '100.530965 N·m', false],
    ['identity C·δt = |ΔL|', 'EXACT at every δt', true],
  ]
  rows.forEach((r, i) => {
    g.push(tomATxt(58, 78 + i * 38, r[0], 11, c509.ink, 'start'))
    g.push(tomATxt(368, 78 + i * 38, r[1], 11, r[2] ? c509.red : c509.tealInk, 'end', '700'))
  })
  // the split picture: three chords at three δt
  const cx = 590, cy = 210, R = 118
  g.push(tomACirc(cx, cy, R, 'none', c509.sep, 1.4, '5 4'))
  const chord = (dt: number, color: string, tag: string, lx: number, ly: number, anch: string) => {
    const dth = dt * 20
    const a1 = -Math.PI / 2
    const a2 = a1 + dth
    const x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1)
    const x2 = cx + R * Math.cos(a2), y2 = cy + R * Math.sin(a2)
    g.push(tomALine(x1, y1, x2, y2, color, 2.2))
    g.push(tomAHalo(lx, ly, tag, 10.5, color, anch))
  }
  chord(0.01, c509.teal, 'δt 0.01 → 1.005310', 606, 82, 'start')
  chord(0.02, c509.amber, 'δt 0.02 → 2.010619', 640, 104, 'start')
  chord(0.04, c509.orange, 'δt 0.04 → 4.021239', 596, 302, 'start')
  g.push(tomADot(cx, cy, c509.ink, 4))
  g.push(tomAHalo(cx, 34, 'longer δt, longer chord — but chord/δt stays 100.530965', 10.5, c509.ink))
  g.push(tomAPill(400, 388, 'the couple is the price of turning the spin axis: pay G per second, walk the axis ωₚ radians per second', 11))
  return tomASvg(800, 412, 'The share-out witness: at delta-t of 0.01, 0.02 and 0.04 seconds the angular-momentum chord grows to 1.005310, 2.010619 and 4.021239 kilogram metres squared per second, but the chord divided by the time stays the gyroscopic couple of 100.530965 newton-metres at every choice.', g)
}

// ------------------------------------------------------------------
// solution figure S2 — the fat-spin inversion panel
// ------------------------------------------------------------------
const tomAS2 = (): string => {
  const g: string[] = []
  g.push(tomATxt(400, 20, 'S2 — THE FAT-SPIN INVERSIONS: WHO CAN HOLD THE SAME COUPLE', 11.5, c509.ink))
  g.push(tomARect(40, 44, 720, 210, '#f8fafc', c509.sep, 1.4, 8))
  const cols: [string, string][] = [
    ['base register', 'I 0.16 · ω 314.159265 → ωₚ 2 EXACT'],
    ['double the spin', 'I 0.16 · ω 628.318531 → ωₚ 1 EXACT'],
    ['double the inertia', 'I 0.32 · ω 314.159265 → ωₚ 1 EXACT'],
    ['double BOTH', 'I 0.32 · ω 628.318531 → ωₚ 0.5 EXACT'],
  ]
  cols.forEach((c, i) => {
    const x = 70 + (i % 2) * 350, y = 96 + Math.floor(i / 2) * 76
    g.push(tomARect(x - 18, y - 30, 320, 56, c509.white, c509.teal, 1.6, 6))
    g.push(tomATxt(x, y - 8, c[0], 10.5, c509.ink, 'start'))
    g.push(tomATxt(x, y + 12, c[1], 10.5, i === 0 ? c509.red : c509.tealInk, 'start', '700'))
  })
  g.push(tomAHalo(400, 278, 'the product I·ω is the wallet: couple = wallet × walk — the same G buys less walk from a fatter wallet', 10.5, c509.ink))
  g.push(tomAPill(400, 312, 'ωₚ = G/(I·ω): every doubling of the wallet halves the walk — the fat-spin law at engine precision', 11))
  g.push(tomATxt(400, 352, 'why gyroscopes spin fast: their walk rate shrinks while the couple they command stays big', 10, c509.ink))
  return tomASvg(800, 376, 'The fat-spin inversion panel: holding the couple of 100.530965 newton-metres fixed, doubling the spin from 314.159265 to 628.318531 halves the needed precession from 2 exact to 1 exact radian per second, doubling the inertia from 0.16 to 0.32 does the same, and doubling both quarters it to 0.5 exact.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonTom901: Lesson = {
  id: 'tom-gyroscopic-couple-derived',
  number: '9.1',
  title: 'The Couple Derived',
  concepts: [
    'the axis of spin',
    'the axis of precession',
    'the gyroscopic acceleration',
    'the gyroscopic couple',
    'the active couple',
    'the reactive couple',
    'the direction rules',
    'the fat-spin law',
  ],
  objectives: [
    'Name the three axes of a precessing rotor and read each angular velocity off a figure so you can set up any gyroscopic problem.',
    'Derive the gyroscopic couple C = I·ω·ωₚ from the angular-momentum walk so you can show the examiner where the formula lives.',
    'Apply the direction table (spin + precession → couple) so you can predict which way a spinning body shoves its frame.',
    'Price the fat-spin law so you can say, with numbers, why fast heavy rotors are lazy walkers.',
  ],
  prerequisites: ['tom-partial-balancing-honest-residue'],
  sources: ['eng-tm-ch09-gyro-ground', 'feynman-vol1-ch20-gyro', 'gate-2026-me-syllabus'],
  blocks: [
    { kind: 'para', text: 'Take a spinning bicycle wheel and hold it by the axle, one hand on each end. The wheel is humming along, straight and honest. Now try to tip the axle to the left. Something strange happens. The wheel does not go where you push. It turns your HANDS instead — one hand gets shoved up, the other down, and the axle swings sideways as if the wheel had its own opinions. Every spinning body carries this stubborn trick. A toy top uses it to stay up. A helicopter pays for it every time the pilot nudges the controls. This seat names the trick, derives its one formula from nothing but a moving vector, and prices it. The formula is small: C = I·ω·ωₚ. Three letters multiply into a couple. Our register rotor for the whole seat is a disc of m = 8 kg at r = 0.20 m, so its inertia is I = 0.16 kg·m² EXACT. It spins at N = 3000 rpm, which gives ω = 314.159265 rad·s⁻¹, and its angular momentum is L = 50.265482 kg·m²·s⁻¹. Keep those two numbers warm. Everything else in this seat is the story of what happens when something tries to TURN that vector.' },
    { kind: 'figure', caption: 'fig 9.1.1 — the disc and its three axes: the spin OX carries ω = 314.159265 rad·s⁻¹, the precession OY carries ωₚ = 2 EXACT rad·s⁻¹, and the couple OZ carries G = 100.530965 N·m — three axes, each perpendicular to the other two.', svg: tomAF1() },
    { kind: 'heading', text: 'The two angular velocities' },
    { kind: 'para', text: 'Every gyroscopic problem lives on three perpendicular lines, and the first job is to tell them apart. The **axis of spin** — the line the disc actually spins about — is our horizontal OX. The disc turns about it at ω = 314.159265 rad·s⁻¹, three thousand revolutions every minute, and that spin makes the angular momentum L = I·ω = 0.16 × 314.159265 = 50.265482 kg·m²·s⁻¹ point along OX. The **axis of precession** is the line the spin axis itself is being TURNED about — our vertical OY. Our disc walks its spin axis around at ωₚ = 2 EXACT rad·s⁻¹, which means one full circle in T = 2π/2 = 3.141593 s — just over three seconds per lap. Can you guess the third line already? The couple that pays for this turning has to live on an axis of its own, and there is exactly one direction left: perpendicular to both. That is the **axis of the couple**, our OZ. In five-year-old words: the first line is where the wheel hums, the second is where it wanders, and the third is where it pushes back.' },
    { kind: 'para', text: 'Keep the picture honest with sizes. The spin is fast and the precession is slow — 314.159265 against 2, a ratio of one to one hundred fifty-seven. That is not an accident; it is the shape of every real gyroscopic problem, and seat 9.3 will pin the honest limit that the formula we are about to build assumes the precession to be the SLOW one. For now just hold the picture: a big vector L along OX, turning slowly about OY, paying for the turn with a couple about OZ. One more name before the algebra: the plane the spin axis sweeps in (here the horizontal plane about OY) is called the **plane of precession**, and the plane the disc occupies is the **plane of spinning**. Fig 9.1.1 carries all of them at once — three axes, one disc, no ambiguity.' },
    { kind: 'heading', text: 'The gyroscopic acceleration' },
    { kind: 'para', text: 'Here is the idea that makes the whole seat work, and it is worth walking slowly. Acceleration is any change of velocity — and velocity can change two ways. Its SIZE can change: press the accelerator in a car. Its DIRECTION can change: steer the car around a corner at steady speed. The second kind is still acceleration, fully priced, even though the speedometer never moves. Now look at our angular velocity vector. Its size never changes: the disc keeps ω = 314.159265 rad·s⁻¹ all day. But its direction is being carried around the precession axis at ωₚ = 2 EXACT rad·s⁻¹. So the vector IS accelerating — purely by steering. Watch it over a tiny slice of time. In δt = 0.01 s the axis turns through δθ = ωₚ·δt = 2 × 0.01 = 0.02 rad EXACT. The vector tip slides along a little arc. Part of that slide runs along the old direction (that would change the size — here it is zero, because the size is pinned). The rest runs sideways across the tip — and that sideways piece is the whole story. In five-year-old words: the wheel is not spinning faster or slower; it is being STEERED, and steering is acceleration too.' },
    { kind: 'callout', tone: 'definition', title: 'Gyroscopic acceleration, formally and in five-year-old words', text: 'When a body spins with constant angular velocity ω about an axis that itself rotates with angular velocity ωₚ about a perpendicular axis, the direction change of the spin vector is an angular acceleration of magnitude α꜀ = ω·ωₚ, directed perpendicular to the spin axis; it is called the gyroscopic acceleration. For our register disc, α꜀ = 314.159265 × 2 = 628.318531 rad·s⁻². In five-year-old words: the wheel never speeds up or slows down, but somebody is forever bending where it POINTS — and bending a velocity, even at the same speed, costs acceleration.' },
    { kind: 'para', text: 'Notice what the decomposition gave us for free. The along-the-axis piece is α_t = dω/dt, the familiar spin-up-or-spin-down acceleration, and it is exactly zero here because ω is constant at 314.159265. The across-the-axis piece is α꜀ = ω·(dθ/dt) = ω·ωₚ = 628.318531 rad·s⁻², and it exists ONLY because the direction is being turned. If the precession stopped (ωₚ = 0), the across piece would die with it. If the spin stopped (ω = 0), there would be no vector left to steer and the across piece would die too. The gyroscopic acceleration is the multiplication of the two: no spin, no trick; no steering, no trick either. Both ingredients, or nothing. That little AND is going to matter when we price real machines — a stationary flywheel feels nothing, and a gyro coasting in a straight line feels nothing either.' },
    { kind: 'heading', text: 'The couple derived' },
    { kind: 'para', text: 'Now we collect the bill. The angular momentum L = 50.265482 kg·m²·s⁻¹ is a vector along the spin axis, and the precession is dragging that vector around a circle of radius L at the rate ωₚ = 2 EXACT rad·s⁻¹. In the slice δt = 0.01 s, the axis turns δθ = 0.02 rad EXACT, and the tip of the vector gains a little chord. How big is the chord? For a tiny angle the chord and the arc agree: |ΔL| = L·δθ = 50.265482 × 0.02 = 1.005310 kg·m²·s⁻¹. That number is the amount of angular momentum that appeared, out of nowhere, in one hundredth of a second — pointing SIDEWAYS, perpendicular to L, because the chord of a circle at its midpoint is perpendicular to the radius. And angular momentum does not appear out of nowhere. Seat 7 taught you that a change of angular momentum needs a torque, a couple. So some couple is being applied — and its size is the gained momentum divided by the time it took: C = |ΔL|/δt = 1.005310/0.01 = 100.530965 N·m. Check it the direct way: C = L·ωₚ = (I·ω)·ωₚ = 0.16 × 314.159265 × 2 = 100.530965 N·m — and that product is 32π EXACT, one of the small joys of choosing register numbers that close cleanly. In five-year-old words: the wheel’s momentum-arrow walks a circle, walking takes pushing, and the pushing needed per second is the couple.' },
    { kind: 'callout', tone: 'theorem', title: 'The gyroscopic couple, formally and in five-year-old words', text: 'A body of mass moment of inertia I spinning with angular velocity ω about its axis, when that axis is made to precess with angular velocity ωₚ about a perpendicular axis, demands a couple C = I·ω·ωₚ — the active gyroscopic couple — whose vector lies along the axis perpendicular to both the spin and the precession axes, its sense fixed by the right-hand screw rule from the direction the spin vector moves. In five-year-old words: the spinning wheel is a heavy arrow that hates being steered. To steer it, you must push sideways all the time. The faster it hums, the heavier it is, or the quicker you steer, the harder you must push. That push, per second, is the couple.' },
    { kind: 'para', text: 'Let us walk one full slice with our hands on the numbers, because the arithmetic is the kind you can redo in an exam margin. The precession carries the axis through ωₚ·δt = 2 × 0.01 = 0.02 rad EXACT in our chosen tenth-of-a-slash-second. The tip of L rides a circle of radius L = 50.265482, so the arc it covers is 50.265482 × 0.02 = 1.005310 kg·m²·s⁻¹ long. For a 0.02 radian slice the arc and the chord differ by less than one part in ten thousand — the small-angle agreement the whole derivation leans on, and the engine pins the chord at the same 1.005310 to six decimals. Now divide by the time: 1.005310 over 0.01 s is 100.530965 N·m — and there is the couple, caught in the act of appearing. Try a different slice and nothing moves: δt = 0.02 s gives δθ = 0.04 and |ΔL| = 2.010619, which over 0.02 s is again 100.530965. The couple is the SLOPE of the gained-momentum line, not any one slice of it. That is why the derivation takes the limit at all: the price per second must not depend on how finely you slice the second. In five-year-old words: whether you pay by the minute or by the second, the hourly rate is the same — and the hourly rate is the couple.' },
    { kind: 'figure', caption: 'fig 9.1.2 — the angular-momentum walk: L = 50.265482 turns through δθ = 0.02 rad in 0.01 s and gains the chord ΔL = 1.005310; the chord over the time gives C = 100.530965 N·m — identical to I·ω·ωₚ = 32π EXACT.', svg: tomAF2() },
    { kind: 'para', text: 'The derivation deserves one more honest look, because examiners love asking WHERE the perpendicularity comes from. The chord ΔL is perpendicular to L itself — that is just circle geometry, the same fact that makes the string tension perpendicular to a whirling stone. So the couple that produces ΔL acts about an axis perpendicular to the spin axis. And the chord also lies in the plane swept by the precession, which pins it against the second axis too: the couple axis is perpendicular to BOTH. Three perpendicular lines, each with a job. The spin axis carries L, the precession axis steers it, and the couple axis pays. When you draw a gyroscopic figure in an exam, draw all three and label which is which — half the marks in these questions are bookkeeping, and the bookkeeping is exactly this triangle.' },
    { kind: 'heading', text: 'Active and reactive' },
    { kind: 'para', text: 'Who applies the couple C = 100.530965 N·m, and who FEELS it? Follow the hands. If you hold the axle and steer it, your muscles supply the couple that turns the spin vector — that is the **active gyroscopic couple**, the one the book defines: the couple that must be APPLIED to the spinning body to make its axis precess at ωₚ. But pushes come in pairs; seat 1 of this book was built on that. The disc cannot be pushed without pushing back, and it pushes back through the only connection it has — the bearings. So the frame feels a couple of exactly the same size, 100.530965 N·m, and exactly the opposite sense. That is the **reactive gyroscopic couple**: the couple the spinning body delivers to whatever holds it, while its axis is being precessed. You already know it in your wrists — it is the shove the bicycle wheel gives your hands when you tip it. The magnitude is the same I·ω·ωₚ on both sides; only the sense flips. In five-year-old words: you steer the wheel, the wheel steers you back, and the bearings are the postman carrying the shove from the disc to the frame.' },
    { kind: 'para', text: 'The sense flips are worth memorizing as a TABLE rather than as feelings, because every exam direction question is one of a small family. The engine computes the cross products; here is what it says. Case A: spin along +y (to the left), precession about +z (upward) — the active couple lands along −x (pointing rearward). Case B: spin along +x (forward), precession about +z (upward) — the active couple lands along +y (to the left). Case C: spin along +z (upward), precession about +x (forward) — the active couple lands along −y (downward). Three cases, one machine behind them: the active couple vector is always the precession-rate vector crossed into the momentum vector, and the reactive couple on the frame is its exact negative in every case, no exceptions. One warning sign to carry forever: if the spin axis and the precession axis are PARALLEL, the cross product is zero and G = 0 EXACT — a spinning body whose axis is merely turning about ITSELF feels no gyroscopic couple at all. Seat 9.2 will spend that little zero on entire ship chapters.' },
    { kind: 'figure', caption: 'fig 9.1.3 — the direction table: spin +y with precession +z gives an active couple −x; spin +x with +z gives +y; spin +z with +x gives −y; reactive = −active always, and parallel spin/precession couples to 0 EXACT.', svg: tomAF3() },
    { kind: 'para', text: 'Run one case end-to-end so the table becomes a habit rather than a lookup. Take case B: a rotor spins about +x (forward) and its axis is precessed about +z (upward) — the geometric heart of every forward-rolling wheel on a turning vehicle, which is why seat 9.2 will quote this case back. The momentum vector L points forward. The precession steers it upward-and-around. The cross product of the precession vector into the momentum vector lands on +y — to the LEFT — so the active couple on the rotor points left: to keep the precession going, the frame must push the rotor’s spin vector leftward-continuously, with magnitude G = I·ω·ωₚ. The rotor’s answer is the reactive couple, −y·G, pointing right, delivered to the frame through the bearings. Notice what the answer is NOT: it is not along the spin axis (nothing speeds the rotor up), and it is not along the precession axis (nothing speeds the turning up). It is the third direction, always. Whatever two axes you are handed, the couple lives on the one left over — and the right-hand screw from the spin vector’s MOTION sets the sign. Say that sentence twice and every direction question in every exam you will ever sit becomes bookkeeping.' },
    { kind: 'heading', text: 'The fat-spin law' },
    { kind: 'para', text: 'The formula C = I·ω·ωₚ can be read as a price list, and the price list has a punchline. Fix the couple you want and ask what precession rate it buys: ωₚ = C/(I·ω). Our register rotor sells its 100.530965 N·m at 2 EXACT rad·s⁻¹ of walk. Now double the spin — ω = 628.318531 rad·s⁻¹ at 6000 rpm — and ask again. The same couple now buys ωₚ = 100.530965/(0.16 × 628.318531) = 1 EXACT rad·s⁻¹. Doubled spin, HALF the walk. Do the other experiment instead: keep the speed and double the inertia to I = 0.32 kg·m². The same couple again buys ωₚ = 1 EXACT. Doubled inertia, half the walk. The product I·ω is the wallet, the couple is the price per second of turning, and the walk rate is what the wallet affords. A fatter wallet walks slower for the same spend. In five-year-old words: a fast, heavy top is a rich customer — it can hold itself up all day while barely leaning anywhere.' },
    { kind: 'para', text: 'This is why real gyroscopic rotors are built fat and spun fast, and it closes the loop on the toy that opened the seat. The toy top stays up not because it resists falling directly but because gravity keeps asking it for a couple, and the couple converts into a slow, graceful walk about the vertical instead of a crash — the faster and fatter the top, the lazier the walk, the longer the show. The same law in reverse explains why a cheap fidget gyro wobbles and rings: a thin slow rotor has a thin wallet, and its walk rate is big and twitchy. Seat 9.3 will price the toy properly — the disc on an arm, the gravity couple, the honest walk rate — and will also show the small-print that this whole law assumes the walk to be the slow motion. For now, carry the punchline: ωₚ = C/(I·ω), and every doubling of the wallet halves the walk.' },
    { kind: 'figure', caption: 'fig 9.1.4 — the fat-spin law: the needed precession ωₚ = C/(I·ω) as a hyperbola in the spin speed, from ωₚ = 2 EXACT at ω = 314.159265 to ωₚ = 1 EXACT at ω = 628.318531 — doubled spin, halved walk.', svg: tomAF4() },
    { kind: 'figure', caption: 'fig 9.1.5 — the price map: G = (I·ω)·ωₚ is a straight line in ωₚ of slope I·ω = 50.265482 (= 16π EXACT); the register point (2, 100.530965) sits on it.', svg: tomAF5() },
    { kind: 'para', text: 'The price map also explains a design habit you have met without noticing: the startup wobble. Spin a wobbling disc slowly and the walk rate C/(I·ω) is large — the disc lunges and darts, every bearing imperfection visibly steered. Spin the same disc fast and the lunges shrink toward stillness even though NOTHING was balanced — the disturbance couples did not change, the walk price did. This is why a spinning top’s wobble looks gentler and gentler as it spins up, and why a coin spun on a table seems to lie flatter the faster it hums. The physics did not remove the disturbance; it raised the price of obeying it. And there is a design warning folded inside: a rotor that is ALREADY perfectly balanced at speed feels none of this, which is exactly why seat 8’s two-plane craft matters — balance removes the ask, and gyroscopic weight makes the ask expensive. Balanced and fat is the quiet combination; unbalanced and fat is a machine that amplifies every flaw into a visible dance.' },
    { kind: 'example', title: 'The disc asks for its couple', steps: [
      'Sol. The register disc: m = 8 kg, r = 0.20 m, so I = ½·m·r² = ½·8·0.04 = 0.16 kg·m² EXACT.',
      'Now, the spin: N = 3000 rpm gives ω = 2π·3000/60 = 314.159265 rad·s⁻¹ (= 100π EXACT), and the angular momentum is L = I·ω = 50.265482 kg·m²·s⁻¹ (= 16π EXACT).',
      'So, the steer: the axis precesses at ωₚ = 2 EXACT rad·s⁻¹ — a full lap in T = 2π/2 = 3.141593 s.',
      'Hence the couple: C = I·ω·ωₚ = 0.16 × 314.159265 × 2 = 100.530965 N·m (= 32π EXACT), with the gyroscopic acceleration α꜀ = ω·ωₚ = 628.318531 rad·s⁻² riding behind it.',
      '∴ The disc demands 100.530965 N·m of active couple to keep its walk — and delivers the same 100.530965 N·m back to the frame, opposite sense, through its bearings.',
    ], answer: 'I = 0.16 kg·m² EXACT; ω = 314.159265 rad·s⁻¹; C = I·ω·ωₚ = 100.530965 N·m (32π EXACT); α꜀ = 628.318531 rad·s⁻²; the reactive couple on the frame is the same size, opposite sense.' },
    { kind: 'figure', caption: 'fig 9.1.6 — who feels what: the active couple 100.530965 N·m applied to the disc makes it precess; the reactive couple, same size and opposite sense, arrives at the frame through the bearings.', svg: tomAF6() },
    { kind: 'heading', text: 'Where the couple lives' },
    { kind: 'para', text: 'One last honest sentence before the exercises, and it is the bridge to everything this chapter does next. The reactive couple does not float in space. It travels through the bearings into the shaft, from the shaft into whatever carries the shaft — a ship hull, an aircraft wing, a motorcycle frame. THAT is where gyroscopics becomes engineering. A ship that pitches in a wave is steering its own heavy rotors, and the reactive couple yaws it. An aircraft that yaws is steering its propeller, and the reactive couple pitches the nose. A car that turns is steering four spinning wheels and a spinning engine, and the reactive couple leans the body — usually a whisper, sometimes a shout. Seat 9.2 walks those three registers with our own numbers, and seat 9.3 prices the toy and the two-wheeler. Everything there is this seat with different clothes: a vector being steered, a chord appearing, a couple paying for it, and the frame feeling the bill. The formula never changes. Only the vehicle wearing it does.' },
    { kind: 'para', text: 'And the bearings themselves deserve a sentence of respect, because they are the unsung heroes of every gyroscopic machine. The reactive couple passes THROUGH them — which means the bearings must be sized not just for the weight of the rotor but for the COUPLE the rotor bills while it is being steered. A ship stabilizer’s bearings carry thousands of newton-metres of alternating twist every wave; an aircraft propeller’s bearings live their whole life between the pull of the throttle and the push of the pitch. Engineers who size bearings by weight alone learn this lesson the expensive way. The honest sizing rule carries both books at once: the static book (the weight, a force) and the gyroscopic book (I·ω·ωₚ, a couple) — and the second book is the one this chapter teaches you to open. When seat 9.2 puts couples of thousands of newton-metres on ship gimbals, remember who physically carries them: not the hull directly, but the humble bearings between the rotor and the frame.' },
    { kind: 'terms', items: [
      { term: 'Axis of spin', def: 'The line about which the body actually spins, carrying the angular velocity ω and the angular momentum I·ω. In five-year-old words: where the wheel hums.' },
      { term: 'Axis of precession', def: 'The line about which the spin axis itself turns, carrying the precessional angular velocity ωₚ. In five-year-old words: where the hum wanders.' },
      { term: 'Gyroscopic acceleration', def: 'The angular acceleration α꜀ = ω·ωₚ caused purely by the change of DIRECTION of a constant-magnitude spin vector. In five-year-old words: steering is acceleration too.' },
      { term: 'Gyroscopic couple', def: 'The couple C = I·ω·ωₚ that accompanies precession, its vector perpendicular to both the spin and the precession axes. In five-year-old words: the price, per second, of steering a spinning arrow.' },
      { term: 'Active gyroscopic couple', def: 'The couple that must be applied TO the spinning body to make its axis precess at ωₚ. In five-year-old words: the shove your muscles give the wheel.' },
      { term: 'Reactive gyroscopic couple', def: 'The equal and opposite couple the spinning body delivers to its frame through the bearings while precessing. In five-year-old words: the shove the wheel gives you back.' },
      { term: 'Plane of precession', def: 'The plane in which the spin axis sweeps as it precesses; the couple axis stands perpendicular to it. In five-year-old words: the floor the wheel’s nose sweeps around on.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 9.1', items: [
      { q: 'Our register disc has I = 0.16 kg·m² EXACT and spins at ω = 314.159265 rad·s⁻¹. Its axis precesses at ωₚ = 2 EXACT rad·s⁻¹. What couple does the precession demand?',
        options: ['50.265482 N·m', '1256.637061 N·m', '628.318531 N·m', '314.159265 N·m', '100.530965 N·m (= 32π EXACT)'],
        answer: 4,
        explain: 'C = I·ω·ωₚ = 0.16 × 314.159265 × 2 = 100.530965 N·m, which is exactly 32π. Option a is I·ω alone (the momentum), option c is the gyroscopic acceleration value wearing couple clothes, and the others double or quadruple the register price.' },
      { q: 'The spin SPEED stays perfectly constant while the precession turns the axis. Why is there still an angular acceleration?',
        options: ['Because the DIRECTION of the spin vector changes, and steering a vector is acceleration: α꜀ = ω·ωₚ', 'Because the disc heats up as it precesses', 'There is none — constant speed means zero acceleration', 'Because the bearings add friction torque each lap', 'Because ωₚ adds directly onto ω to make a bigger spin'],
        answer: 0,
        explain: 'Acceleration is any change of the velocity VECTOR. Its size is pinned at 314.159265 rad·s⁻¹, but the precession steers its direction at 2 EXACT rad·s⁻¹, giving the across-the-axis piece α꜀ = ω·ωₚ = 628.318531 rad·s⁻². The along-the-axis piece dω/dt is exactly zero.' },
      { q: 'A rotor spins about +y and its axis is precessed about +z. Where does the ACTIVE couple point?',
        options: ['Along +x', 'Along −y', 'Along +z', 'Along −x (rearward)', 'Nowhere — parallel axes give zero couple'],
        answer: 3,
        explain: 'The engine cross product is exact: precession vector crossed into momentum, z into y, lands on −x. The active couple on the disc is −X·G; the frame then feels +X·G through the bearings. The parallel-axis zero applies to case pairs like y-spin with y-precession, not this one.' },
      { q: 'Which statement about the reactive gyroscopic couple is exactly right?',
        options: ['It is smaller than the active couple, because the bearings absorb some', 'It equals the active couple in size and acts on the FRAME with the opposite sense', 'It acts on the disc, doubling the precession', 'It exists only when the rotor slows down', 'It is a force, not a couple'],
        answer: 1,
        explain: 'Pushes come in pairs: the disc receives the active couple I·ω·ωₚ to precess, and delivers the reactive couple of the SAME magnitude I·ω·ωₚ to the frame through the bearings, opposite sense. Nothing is absorbed — the bearings just carry it across, which is exactly what seat 9.2 will price on ships and aircraft.' },
      { q: 'The same register rotor must still command G = 100.530965 N·m, but its spin is doubled to ω = 628.318531 rad·s⁻¹. What precession rate does the same couple now buy?',
        options: ['4 EXACT rad·s⁻¹ — twice the walk', '1 EXACT rad·s⁻¹ — half the walk', '2 EXACT rad·s⁻¹ — unchanged', '0.5 EXACT rad·s⁻¹ — a quarter', 'It cannot command the same couple at any rate'],
        answer: 1,
        explain: 'ωₚ = C/(I·ω) = 100.530965/(0.16 × 628.318531) = 1 EXACT rad·s⁻¹. Doubling the wallet halves the walk. Doubling the inertia would do the same, and doubling both would quarter it to 0.5 EXACT — the fat-spin law at engine precision.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 9.1', sets: [
      { level: 'L1', questions: [
        { q: 'Compute the inertia and the angular momentum of the register disc (m = 8 kg, r = 0.20 m, N = 3000 rpm).',
          solution: [
            'Sol. Inertia: I = ½·m·r² = ½·8·0.04 = 0.16 kg·m² EXACT.',
            'Now, the spin: ω = 2π·3000/60 = 314.159265 rad·s⁻¹ (= 100π EXACT).',
            'So, the momentum: L = I·ω = 0.16 × 314.159265 = 50.265482 kg·m²·s⁻¹ (= 16π EXACT).',
            'Hence both pins are one multiplication apart — inertia times spin rate is the whole wallet.',
            '∴ I = 0.16 kg·m² EXACT and L = 50.265482 kg·m²·s⁻¹ (= 16π EXACT).',
          ], answer: 'I = 0.16 kg·m² EXACT; ω = 314.159265 rad·s⁻¹; L = I·ω = 50.265482 kg·m²·s⁻¹ (= 16π EXACT).' },
        { q: 'The register disc walks a full precession circle in T = 3.141593 s. State ωₚ and the angle it covers in 0.01 s.',
          solution: [
            'Sol. One lap per T seconds means ωₚ = 2π/T = 2π/3.141593 = 2 EXACT rad·s⁻¹.',
            'Now, in δt = 0.01 s the axis covers δθ = ωₚ·δt = 2 × 0.01 = 0.02 rad EXACT.',
            'So, that is 0.02 × 180/π ≈ 1.146 degrees of steering per hundredth of a second.',
            'Hence the walk is gentle but never stops — and the couple bill never stops either.',
            '∴ ωₚ = 2 EXACT rad·s⁻¹; δθ = 0.02 rad EXACT in 0.01 s.',
          ], answer: 'ωₚ = 2π/T = 2 EXACT rad·s⁻¹; δθ = ωₚ·δt = 0.02 rad EXACT (≈ 1.146°) in 0.01 s.' },
        { q: 'Price the gyroscopic acceleration α꜀ of the register disc, and name the piece that is zero.',
          solution: [
            'Sol. The direction-change piece: α꜀ = ω·ωₚ = 314.159265 × 2 = 628.318531 rad·s⁻².',
            'Now, the size-change piece: α_t = dω/dt = 0 EXACT, because the spin speed never leaves 314.159265 rad·s⁻¹.',
            'So, the total angular acceleration is the vector sum: 628.318531 rad·s⁻², all of it across the axis.',
            'Hence steering the vector IS the acceleration; speeding it up would add the other piece.',
            '∴ α꜀ = 628.318531 rad·s⁻²; α_t = 0 EXACT.',
          ], answer: 'α꜀ = ω·ωₚ = 628.318531 rad·s⁻²; the size-change piece dω/dt = 0 EXACT because ω is constant.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Show that |ΔL| over δt = 0.01 s is 1.005310 kg·m²·s⁻¹, and that C = |ΔL|/δt equals I·ω·ωₚ.',
          solution: [
            'Sol. The axis turns δθ = ωₚ·δt = 0.02 rad EXACT in δt = 0.01 s.',
            'Now, the chord: |ΔL| = L·δθ = 50.265482 × 0.02 = 1.005310 kg·m²·s⁻¹.',
            'So, the couple: C = |ΔL|/δt = 1.005310/0.01 = 100.530965 N·m.',
            'Hence the direct form: C = L·δθ/δt = L·ωₚ = (I·ω)·ωₚ = 100.530965 N·m — the same number two ways.',
            '∴ |ΔL| = 1.005310 kg·m²·s⁻¹ and C = 100.530965 N·m = I·ω·ωₚ (= 32π EXACT).',
          ], answer: '|ΔL| = L·δθ = 1.005310 kg·m²·s⁻¹; C = |ΔL|/δt = 100.530965 N·m, identical to I·ω·ωₚ.', figures: [{ caption: 'the share-out witness: chords 1.005310 / 2.010619 / 4.021239 at δt 0.01 / 0.02 / 0.04 — chord over time pinned at 100.530965 N·m every time', svg: tomAS1() }] },
        { q: 'A rotor has I = 0.32 kg·m² EXACT and spins at ω = 314.159265 rad·s⁻¹. What precession rate does a 100.530965 N·m couple buy?',
          solution: [
            'Sol. The price map: ωₚ = C/(I·ω) with C = 100.530965 N·m.',
            'Now, the wallet: I·ω = 0.32 × 314.159265 = 100.530965 kg·m²·s⁻¹ — exactly double the register wallet.',
            'So, the walk: ωₚ = 100.530965/100.530965 = 1 EXACT rad·s⁻¹.',
            'Hence doubled inertia halves the walk at fixed couple — the fat-spin law, no rounding anywhere.',
            '∴ ωₚ = 1 EXACT rad·s⁻¹ for the doubled-inertia rotor.',
          ], answer: 'ωₚ = C/(I·ω) = 100.530965/100.530965 = 1 EXACT rad·s⁻¹ — the doubled inertia halves the walk.' },
        { q: 'State the direction-table entry for a rotor spinning about +z whose axis is precessed about +x, and give the frame’s couple.',
          solution: [
            'Sol. Case C of the engine table: spin +z, precession +x.',
            'Now, the cross product: the active couple lands along −y — magnitude G = I·ω·ωₚ, pointing downward.',
            'So, the reactive: the frame feels +y·G, the exact opposite, through the bearings.',
            'Hence the couple axis is perpendicular to BOTH input axes, as the table promises every time.',
            '∴ Active couple −y·G on the rotor; reactive +y·G on the frame.',
          ], answer: 'spin +z with precession +x → active couple along −y of magnitude I·ω·ωₚ; the frame receives +y·G.' },
      ] },
      { level: 'L3', questions: [
        { q: 'A disc of m = 6 kg at r = 0.20 m spins at N = 3000 rpm and precesses at ωₚ = 2 EXACT rad·s⁻¹. Price its couple.',
          solution: [
            'Sol. Inertia: I = ½·6·0.04 = 0.12 kg·m² EXACT.',
            'Now, the spin: ω = 314.159265 rad·s⁻¹ (3000 rpm), wallet I·ω = 37.699112 kg·m²·s⁻¹.',
            'So, the couple: C = I·ω·ωₚ = 37.699112 × 2 = 75.398224 N·m.',
            'Hence a lighter disc at the same spin and walk pays three-quarters of the register bill (0.12/0.16).',
            '∴ C = 75.398224 N·m for the 6 kg disc.',
          ], answer: 'I = 0.12 kg·m² EXACT; C = I·ω·ωₚ = 75.398224 N·m at ωₚ = 2 EXACT rad·s⁻¹.' },
        { q: 'The register disc is re-spun to N = 6000 rpm (ω = 628.318531 rad·s⁻¹) and precessed at the same ωₚ = 2 EXACT. Price the new couple and compare.',
          solution: [
            'Sol. The wallet doubles: I·ω = 0.16 × 628.318531 = 100.530965 kg·m²·s⁻¹.',
            'Now, the couple: C = I·ω·ωₚ = 100.530965 × 2 = 201.061930 N·m (= 64π EXACT).',
            'So, the comparison: doubled spin at fixed walk doubles the bill — 100.530965 → 201.061930 N·m.',
            'Hence speed is bought with couple: the frame feels twice the shove for the same steering.',
            '∴ C = 201.061930 N·m (= 64π EXACT), exactly twice the register price.',
          ], answer: 'C = 201.061930 N·m (= 64π EXACT) — doubled spin at the same ωₚ doubles the couple.' },
        { q: 'Explain, with the engine’s zero, why a rotor whose spin axis merely turns about ITSELF feels no gyroscopic couple.',
          solution: [
            'Sol. The couple formula is a cross product at heart: the precession vector acts on the momentum vector.',
            'Now, if the two axes are PARALLEL, the precession vector and the momentum vector point along the SAME line.',
            'So, the cross product of parallel vectors is 0 EXACT — G = 0, no couple, no shove.',
            'Hence the spin axis turning about itself changes no direction worth pricing; the vector simply sits.',
            '∴ Parallel spin and precession give G = 0 EXACT — the law seat 9.2 will spend on the ship’s roll.',
          ], answer: 'Parallel spin and precession axes → the cross product is 0 EXACT, so G = 0: a rotor precessed about its own spin axis demands no gyroscopic couple.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Derive the gyroscopic couple from the chord walk in five lines, naming where each perpendicularity comes from.',
          solution: [
            'Sol. L = I·ω is a vector along the spin axis; precession turns that axis at ωₚ.',
            'Now, in δt the axis turns δθ = ωₚ·δt and the tip of L gains a chord |ΔL| = L·δθ.',
            'So, the chord is perpendicular to L (circle geometry), and it appears because a couple acted: C = |ΔL|/δt = L·ωₚ = I·ω·ωₚ.',
            'Hence the couple axis is perpendicular to the spin axis (the chord says so) and to the precession axis (the sweep plane says so) — three perpendicular lines, three jobs.',
            '∴ C = I·ω·ωₚ, vector along the third perpendicular, sense by the right-hand screw from the direction L moves.',
          ], answer: 'C = |ΔL|/δt = L·ωₚ = I·ω·ωₚ; the couple axis is perpendicular to both the spin and the precession axes because the chord ΔL is perpendicular to L and lies in the precession sweep plane.' },
        { q: 'A designer wants the register couple G = 100.530965 N·m bought at a walk of ωₚ = 0.5 EXACT rad·s⁻¹. What wallet I·ω does the job, and give one honest packaging at ω = 314.159265 rad·s⁻¹.',
          solution: [
            'Sol. Invert the price map: I·ω = C/ωₚ = 100.530965/0.5 = 201.061930 kg·m²·s⁻¹.',
            'Now, at ω = 314.159265 that asks I = 201.061930/314.159265 = 0.64 kg·m² EXACT.',
            'So, one packaging: keep m = 8 kg and grow r: r = √(2I/m) = √(1.28/8) = √0.16 = 0.40 m EXACT.',
            'Hence a disc of 8 kg at 0.40 m — twice the rim — walks at half the rate for the same couple.',
            '∴ Wallet 201.061930 kg·m²·s⁻¹; packaging 8 kg at r = 0.40 m EXACT.',
          ], answer: 'I·ω = 201.061930 kg·m²·s⁻¹; at ω = 314.159265 that is I = 0.64 kg·m² EXACT, e.g. 8 kg at r = 0.40 m EXACT.' },
        { q: 'Price the couple the register disc demands if the precession is ωₚ = 3.5 rad·s⁻¹, and state the reactive couple the frame feels.',
          solution: [
            'Sol. The price map: C = (I·ω)·ωₚ = 50.265482 × 3.5.',
            'Now, 50.265482 × 3.5 = 175.929188 N·m.',
            'So, the active couple on the disc is 175.929188 N·m in the table’s direction for its sense pair.',
            'Hence the frame receives the reactive couple: 175.929188 N·m, opposite sense, through the bearings.',
            '∴ Active 175.929188 N·m on the disc; reactive 175.929188 N·m on the frame.',
          ], answer: 'C = 50.265482 × 3.5 = 175.929188 N·m active on the disc; the frame feels the same 175.929188 N·m opposite in sense.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Two rotors share one frame. Rotor P: I = 0.16 kg·m², ω = 314.159265, ωₚ = 2 EXACT. Rotor Q: I = 0.32 kg·m², ω = 628.318531, ωₚ = 0.5 EXACT. Price each couple and the total the frame carries if the senses are the same.',
          solution: [
            'Sol. Rotor P: C_P = 0.16 × 314.159265 × 2 = 100.530965 N·m (= 32π EXACT).',
            'Now, rotor Q: C_Q = 0.32 × 628.318531 × 0.5 = 100.530965 N·m — the SAME price, from a fat wallet walked slowly.',
            'So, the frame carries C_P + C_Q = 201.061930 N·m when the senses agree.',
            'Hence the design moral: the couple cares about the PRODUCT I·ω·ωₚ, not how the three factors split — and the fat-spin inversion panel shows the four wallet families side by side.',
            '∴ C_P = C_Q = 100.530965 N·m; total 201.061930 N·m with matching senses.',
          ], answer: 'C_P = 100.530965 N·m and C_Q = 100.530965 N·m; with the same sense the frame carries 201.061930 N·m — equal products, equal bills.', figures: [{ caption: 'the fat-spin inversion panel: doubled spin halves the needed walk, doubled inertia halves it too, doubled both quarters it — the same couple held at 100.530965 N·m in every family', svg: tomAS2() }] },
        { q: 'Essay: why does a cheap fidget gyro wobble and twitch while a ship’s stabilizer walks like a sleepy giant? Answer from the price map only — no new numbers.',
          solution: [
            'Sol. The walk rate is ωₚ = C/(I·ω): the couple ask divided by the wallet.',
            'Now, the fidget gyro has a thin wallet — small I, modest ω — so even a tiny disturbance couple buys a big, twitchy walk.',
            'So, the ship rotor has a huge wallet — heavy rim, fast spin — so the SAME disturbance couple buys a slow, dignified walk.',
            'Hence stability is not the absence of couple but the price of walk: rich wallets walk lazily, thin wallets twitch.',
            '∴ Same law, two animals: the wallet I·ω sets the temper — fat is calm, thin is nervous.',
          ], answer: 'ωₚ = C/(I·ω): the fidget’s thin I·ω wallet turns small disturbance couples into big twitchy walks; the ship rotor’s fat wallet turns them into lazy, stable ones — same formula, opposite tempers.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the seat as an examiner: state the register’s five pinned numbers, the direction law, and hand the reader to seat 9.2.',
          solution: [
            'Sol. The register pins: I = 0.16 kg·m² EXACT, ω = 314.159265 rad·s⁻¹, L = 50.265482 kg·m²·s⁻¹, ωₚ = 2 EXACT rad·s⁻¹, G = 100.530965 N·m (= 32π EXACT).',
            'Now, the direction law: the active couple is the precession vector crossed into the momentum vector — spin +y & turn +z → −x; spin +x & turn +z → +y; spin +z & turn +x → −y — and the reactive couple is its exact negative on the frame.',
            'So, the zero: parallel spin and precession couple to 0 EXACT.',
            'Hence the arc: a vector steered is a vector billed; the bill rides the bearings into the machine.',
            '∴ Seat 9.2 takes the bill to sea and to the sky: ships that pitch, aircraft that yaw, and cars that lean — all paying exactly this price.',
          ], answer: 'Pins: 0.16 EXACT / 314.159265 / 50.265482 / 2 EXACT / 100.530965 N·m (32π EXACT). Law: cross product gives the active couple, the frame feels its negative, parallel gives 0 EXACT. On to seat 9.2 — ships, aircraft and turning vehicles.' },
      ] },
    ] },
  ],
}

export default lessonTom901
