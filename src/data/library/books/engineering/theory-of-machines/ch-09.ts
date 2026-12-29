import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 9 "The Gyroscopic Couple" — COMPLETE
 * (3 of 3), ENG RUN 52 (2026-12-29).
 *
 * ALL THREE SEATS orchestrator direct-write on the banked specs
 * (spec-tom901/902/903.md) after the swarm wave died empty three-for-three
 * across the fast tier (the degraded-gateway law; the RUN 47-51 precedent).
 * ALL THREE BORN ELI5 (amendment 17, 2026-12-28): the
 * docs/project/ELI5_PEDAGOGY.md voice carries every seat (tiny sentences,
 * home-first analogies, name-and-gloss, warm coach), with the formal
 * definition anchors ("X is said to be…" + "In five-year-old words: …"
 * glosses) and the Cengage solution staircase kept, and EVERY pin intact.
 * The verify-first ground was banked pre-prose (the pin engine
 * scripts/pin_check_tm9.py — 134/134 GREEN, every witness recomputed
 * from the raw registers at double precision — R9a/R9b/R9c/R9d/R9e/R9f +
 * the S1b/S2e direction and axis laws as engine cross products + the
 * seated keys C6) and the master plan docs/research/tm-ch09-wip/
 * TM_CH09_MASTER_PLAN.md committed + pushed (ce72dc20) before any prose
 * (the bank-first law).
 * Reference ground (reference-scan-first): SOURCE_LOG keys
 * eng-tm-ch09-gyro-ground (Mustansiriya PDF, 10 pp),
 * feynman-vol1-ch20-gyro (Feynman Lectures Vol. I section 20-3 — REAL
 * BOOK, Drive library) and eng-tm-ch09-vehicle-register (Coventry
 * Arncademy, live 2026-12-29).
 * THE REGISTERS (ours): R9a — the spun disc m = 8 kg @ r = 0.20 m
 * (I = 0.16 kg·m² EXACT) at N = 3000 rpm (ω = 314.159265 = 100π EXACT,
 * L = 50.265482 = 16π EXACT) precessing at ωₚ = 2 EXACT rad·s⁻¹ (full
 * circle in π EXACT s): G = I·ω·ωₚ = 100.530965 N·m (= 32π EXACT),
 * α꜀ = 628.318531 rad·s⁻², δθ 0.02 EXACT in 0.01 s, |ΔL| = 1.005310 =
 * G·δt EXACT; S1b direction table — spin +Y & prec +Z → active −X,
 * spin +X & +Z → active +Y, spin +Z & +X → active −Y, reactive =
 * −active ALWAYS, parallel → 0 EXACT; S1d fat-spin law — ω = 628.318531
 * or I = 0.32 → ωₚ = 1 EXACT. R9d — the aircraft I = 12 kg·m² at
 * ω = 314.159265: G = 2261.946710 N·m at ωₚ = 0.6; 4523.893419 at 1.2
 * (EXACTLY double). R9c — the ship stabilizer m = 480 kg @ r = 1.10 m
 * (I = 290.4 EXACT) at N = 1200 rpm (ω = 125.663706 = 40π EXACT,
 * L = 36492.740264): G = 5473.911040 N·m (= 1742.4π EXACT) at ωₚ = 0.15;
 * the 6000 N·m wave ask → ωₚ = 0.164416. S2e axis law — roll ∥ spin →
 * 0 EXACT, pitch → yaw couple, steer → pitch couple. R9e — the four-wheel
 * vehicle m = 1200 kg, I_w = 0.9 ×4 @ r_w = 0.30 m, b = 1.5 m, h = 0.6 m,
 * I_E = 2.0 @ 2:1 OPPOSITE, v = 15 m·s⁻¹, R = 40 m: ωₚ = 0.375 EXACT,
 * ω_w = 50 EXACT, C_w = 67.5 EXACT, C_E = 75 EXACT, net −7.5 EXACT
 * (engine sense wins → inner pressed); F_c = 6750 EXACT, F_c·h = 4050
 * EXACT, W = 11772 EXACT, static 2943 EXACT, transfers 2.5/1350 EXACT,
 * outer 4290.5 / inner 1595.5 N, gyro share 0.001852, v_tip² = 490.5
 * EXACT → 22.147690 m·s⁻¹ = 79.731684 km·h⁻¹; the direction identity —
 * forward-rolling LEFT turn presses the OUTER wheels (cross(X,Y) = Z).
 * R9b — the disc on an arm m = 6 kg @ r = 0.15 m (I = 0.0675 EXACT),
 * l = 0.35 m: C = 20.601 EXACT, at N = 900 rpm (ω = 94.247780 = 30π
 * EXACT, L = 6.361725 = 2.025π EXACT): ωₚ = 3.238273 rad·s⁻¹, ratio
 * 0.034359 < 0.05, T = 1.940289 s; doubling law 1800 rpm → 1.619136
 * (EXACTLY half); forged-rotor law r = 0.20 → I = 0.12 EXACT (16/9 =
 * 1.777778×) → ωₚ = 1.821528 (× 9/16 EXACT). R9f — the two-wheeler
 * m = 200 kg, h = 0.7 m, I_w = 0.8 ×2, I_E = 0.4 @ 2:1 SAME sense,
 * v = 10 m·s⁻¹, R = 40 m: ωₚ = 0.25 EXACT, ω_w = 33.333333 (100/3
 * EXACT), C_wheels 13.333333 + C_engine 6.666667 = C_g 20 EXACT;
 * F_c = 500 EXACT, F_c·h = 350 EXACT, W·h = 1373.4 EXACT; textbook
 * tan θ = 0.269404 → 15.077764°, exact solve → 15.105601° (gap
 * 0.027837°); gyro share 20/370 = 2/37 EXACT = 0.054054. S3c — the
 * 6000 N·m ask: ship 0.164416 vs aircraft 1.591550 rad·s⁻¹ (ratio =
 * the wallet ratio EXACT). Nutation honesty (Feynman): the formula
 * prices the mean walk; the wobble rides on top.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is
 * OUR OWN from OUR registers; no book figure or example appears here.
 */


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



// seat 9.2 (tom902), ENG RUN 52 — theory-of-machines ch.9 'The Gyroscopic Couple',
// lesson 'Ships, Aircraft and Turning Vehicles'. Born ELI5 (amendment 17): the
// docs/project/ELI5_PEDAGOGY.md voice carries the whole seat. Orchestrator
// direct-write on the banked spec (spec-tom902.md) after the swarm wave died empty
// three-for-three (the degraded-gateway law; the RUN 47-51 direct-write precedent).
// Every number rides scripts/pin_check_tm9.py (134 checks, 0 FAILURES — registers
// R9c + R9d + R9e + the S2e axis law + the S2c direction identity + the seated keys
// C6), at engine truth exactly, g = 9.81 m·s⁻².
// S2e THE AXIS LAW (engine cross products): a rotor spinning fore-aft (X): ROLLING
//   (precession ∥ X) → G = 0 EXACT; PITCHING (precession about transverse Y) → a
//   couple about the vertical Z of magnitude I·ω·ωₚ; STEERING (precession about
//   vertical Z) → a couple about the transverse Y of magnitude I·ω·ωₚ. Aircraft
//   propeller: pitch-up → a yaw couple; yaw → a pitch couple; same law.
// REGISTER R9c (the ship stabilizer): m = 480 kg, r = 1.10 m → I = 290.4 EXACT
//   kg·m². N = 1200 rpm → ω = 125.663706 rad·s⁻¹ (= 40π EXACT). L = 36492.740264
//   kg·m²·s⁻¹. ωₚ = 0.15 rad·s⁻¹ → G = 5473.911040 N·m (= 1742.4π EXACT). A 6000
//   N·m wave couple asks ωₚ = 0.164416 rad·s⁻¹ (easy range, < 0.2).
// REGISTER R9d (the aircraft): rotor I = 12 kg·m², ω = 314.159265 rad·s⁻¹ (3000
//   rpm), pitch rate ωₚ = 0.6 rad·s⁻¹ → G = 2261.946710 N·m; at ωₚ = 1.2 →
//   4523.893419 N·m (EXACTLY double).
// REGISTER R9e (the four-wheel vehicle): m = 1200 kg, I_w = 0.9 kg·m² per wheel
//   (×4), r_w = 0.30 m, track b = 1.5 m, CG height h = 0.6 m, engine rotor I_E =
//   2.0 kg·m² on a 2:1 driveline OPPOSITE the wheels, v = 15 m·s⁻¹ (54 km/h), R =
//   40 m. ωₚ = v/R = 0.375 EXACT. ω_w = 50 EXACT. C_w = 4·I_w·ω_w·ωₚ = 67.5 EXACT
//   N·m. ω_E = 100 EXACT. C_E = 75 EXACT N·m. Net in the wheels' press-outer
//   direction: C_w − C_E = −7.5 EXACT N·m (engine sense WINS → presses INNER).
//   F_c = 6750 EXACT N; F_c·h = 4050 EXACT N·m. W = 11772 EXACT N; static per wheel
//   2943 EXACT N; transfers gyro 2.5 EXACT / centrifugal 1350 EXACT N per wheel.
//   Outer 4290.5 N, inner 1595.5 N (sum = W/2 EXACT; inner grounded). Gyro share
//   2.5/1350 = 0.001852. Tip-limit: v²_tip = g·b·R/(2h) = 490.5 EXACT → v_tip =
//   22.147690 m·s⁻¹ = 79.731684 km·h⁻¹.
// S2c direction identity (engine): forward-rolling LEFT turn: L along +Y, ωₚ along
//   +Z → active on wheel −X, reactive on frame +X → the left/inner side rises, the
//   right/outer side presses (cross(X,Y) = Z).
// STUDY-NEVER-REPRODUCE absolute: our registers only; no book figure or example.

// ------------------------------------------------------------------
// helper family tomB — palette c510, font f510 (seat 9.2 only)
// ------------------------------------------------------------------
const c510 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#2f5f5c', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff', sky: '#e0f2fe' }
const f510 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomBSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomBTxt = (x: number, y: number, s: string, size = 13, color = c510.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f510}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomBLine = (x1: number, y1: number, x2: number, y2: number, color = c510.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomBCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c510.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomBDot = (x: number, y: number, color = c510.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomBArrow = (x1: number, y1: number, x2: number, y2: number, color = c510.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomBLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomBHalo = (x: number, y: number, s: string, size = 13, color = c510.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f510}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomBPoly = (pts: [number, number][], color = c510.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomBRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c510.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomBPill = (cx: number, cy: number, s: string, size = 11.5, color = c510.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c510.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f510}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}
const tomBBadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#eef4f2" stroke="${c510.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f510}" font-size="11" fill="${c510.ink}" text-anchor="middle" font-weight="700">${s}</text>`

// ------------------------------------------------------------------
// body figure F1 — the ship and its three motions
// ------------------------------------------------------------------
const tomBF1 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(400, 20, 'THE SHIP REGISTER — THREE MOTIONS, ONE ROTOR, THREE ANSWERS', 11.5, c510.ink))
  // hull side view
  g.push(tomBPoly([[120, 240], [680, 240], [640, 300], [160, 300]], c510.panel, 2.4, c510.sky))
  g.push(tomBLine(150, 240, 650, 240, c510.teal, 2.4))
  g.push(tomBHalo(400, 230, 'the hull — the rotor spins FORE-AFT inside it (axis X along the ship)', 10.5, c510.tealInk))
  // rotor symbol
  g.push(tomBCirc(400, 268, 16, c510.white, c510.teal, 2.2))
  g.push(tomBArrow(400, 268, 424, 268, c510.teal, 2.2))
  g.push(tomBHalo(400, 292, 'rotor ω = 125.663706 rad·s⁻¹', 9.5, c510.tealInk))
  // roll: about the fore-aft axis itself
  g.push(tomBArrow(170, 150, 170, 200, c510.mid, 2))
  g.push(tomBArrow(630, 150, 630, 200, c510.mid, 2))
  g.push(tomBHalo(400, 92, 'ROLL — precession ∥ spin axis', 10.5, c510.ink))
  g.push(tomBHalo(400, 110, 'G = 0 EXACT — the axis turns about ITSELF', 10.5, c510.mid))
  // pitch: bow up/down, precession about the transverse axis → yaw couple
  g.push(tomBArrow(210, 180, 240, 150, c510.orange, 2.4))
  g.push(tomBArrow(590, 180, 560, 150, c510.orange, 2.4))
  g.push(tomBHalo(228, 140, 'PITCH', 10.5, c510.amber))
  g.push(tomBHalo(340, 130, 'bow rises / falls: couple about the VERTICAL → the ship yaws', 10, c510.amber, 'start'))
  // steer: yaw about the vertical → pitch couple
  g.push(tomBArrow(400, 330, 400, 366, c510.green, 2.4))
  g.push(tomBHalo(400, 384, 'STEER — turn about the vertical', 10.5, c510.green))
  g.push(tomBHalo(400, 402, 'couple about the TRANSVERSE axis → the bow pitches', 10, c510.green))
  g.push(tomBPill(400, 434, 'parallel → 0 EXACT; each perpendicular motion wakes a couple about the third axis', 11))
  return tomBSvg(800, 458, 'The ship register: the rotor spins fore-aft at 125.663706 radians per second, rolling turns the ship about that same axis so the gyroscopic couple is exactly zero, pitching the bow wakes a couple about the vertical axis that yaws the ship, and steering wakes a couple about the transverse axis that pitches the bow.', g)
}

// ------------------------------------------------------------------
// body figure F2 — the stabilizer rotor in its gimbal
// ------------------------------------------------------------------
const tomBF2 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(400, 20, 'THE STABILIZER REGISTER — A FAT ROTOR IN A GENTLE GIMBAL', 11.5, c510.ink))
  const cx = 240, cy = 220
  // gimbal frame
  g.push(tomBRect(cx - 150, cy - 110, 300, 220, 'none', c510.sep, 2))
  g.push(tomBHalo(cx, cy - 126, 'the gimbal frame (inside the hull)', 10, c510.mid))
  // the rotor disc
  g.push(tomBCirc(cx, cy, 84, c510.panel, c510.teal, 3))
  g.push(tomBCirc(cx, cy, 6, c510.teal))
  g.push(tomBHalo(cx, cy + 104, 'rotor: m = 480 kg, r = 1.10 m', 10.5, c510.tealInk))
  g.push(tomBHalo(cx, cy + 122, 'I = 290.4 EXACT kg·m²', 10.5, c510.tealInk))
  g.push(tomBHalo(cx, cy + 140, 'ω = 125.663706 rad·s⁻¹ (= 40π EXACT)', 10.5, c510.tealInk))
  // spin vector
  g.push(tomBArrow(cx, cy, cx + 96, cy, c510.teal, 3))
  g.push(tomBHalo(cx + 104, cy + 4, 'L = 36492.740264', 10, c510.teal, 'start'))
  // gimbal precession arrow
  g.push(tomBArrow(cx, cy, cx, cy - 84, c510.orange, 3))
  g.push(tomBHalo(cx - 10, cy - 92, 'ωₚ = 0.15 rad·s⁻¹', 10, c510.amber, 'end'))
  // result couple
  g.push(tomBCirc(cx + 130, cy - 70, 16, c510.white, c510.red, 2.2))
  g.push(tomBDot(cx + 130, cy - 70, c510.red, 5))
  g.push(tomBHalo(cx + 130, cy - 94, 'G = 5473.911040 N·m', 10.5, c510.red))
  g.push(tomBHalo(cx + 130, cy - 78, '(= 1742.4π EXACT)', 9.5, c510.red))
  // arithmetic panel
  g.push(tomBRect(440, 80, 330, 210, '#f8fafc', c510.sep, 1.4, 8))
  const rows: [string, string][] = [
    ['I = ½·m·r²', '290.4 EXACT kg·m²'],
    ['ω at 1200 rpm', '125.663706 rad·s⁻¹'],
    ['wallet I·ω', '36492.740264 kg·m²·s⁻¹'],
    ['G = I·ω·ωₚ', '5473.911040 N·m'],
    ['wave ask 6000 N·m', 'ωₚ = 0.164416 rad·s⁻¹'],
    ['honesty check', '0.164416 < 0.2 easy'],
  ]
  rows.forEach((r, i) => {
    g.push(tomBTxt(458, 112 + i * 30, r[0], 10.5, c510.ink, 'start'))
    g.push(tomBTxt(758, 112 + i * 30, r[1], 10.5, i >= 3 ? c510.red : c510.tealInk, 'end', '700'))
  })
  g.push(tomBPill(400, 404, 'the ship rolls; the rotor precesses; the reactive couple fights the roll — stability for the price of a spin', 11))
  return tomBSvg(800, 428, 'The stabilizer register: a rotor of 480 kilograms at 1.10 metre radius with inertia 290.4 exact kilogram metres squared spins at 125.663706 radians per second inside a gimbal; a gentle precession of 0.15 radians per second commands the stabilizing couple of 5473.911040 newton-metres, and a 6000 newton-metre wave couple would need only 0.164416 radians per second of gimbal walk.', g)
}

// ------------------------------------------------------------------
// body figure F3 — the aircraft register
// ------------------------------------------------------------------
const tomBF3 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(400, 20, 'THE AIRCRAFT REGISTER — PITCH IN, YAW OUT', 11.5, c510.ink))
  // aircraft side profile
  g.push(tomBPoly([[140, 250], [560, 250], [600, 236], [660, 250], [560, 268], [140, 268]], c510.sky, 2.2, c510.sky))
  g.push(tomBPoly([[330, 250], [420, 250], [400, 170]], c510.panel, 2, c510.white))
  g.push(tomBCirc(120, 252, 22, c510.white, c510.teal, 2.6))
  g.push(tomBLine(120, 230, 120, 274, c510.teal, 2.2))
  g.push(tomBLine(98, 252, 142, 252, c510.teal, 2.2))
  g.push(tomBHalo(120, 296, 'propeller: I = 12 kg·m²', 10, c510.tealInk))
  g.push(tomBHalo(120, 312, 'ω = 314.159265 rad·s⁻¹', 10, c510.tealInk))
  // pitch input arrow
  g.push(tomBArrow(400, 150, 400, 108, c510.orange, 3))
  g.push(tomBHalo(400, 96, 'pilot pitches the nose UP at ωₚ = 0.6 rad·s⁻¹', 10.5, c510.amber))
  // yaw couple answer
  g.push(tomBArrow(520, 190, 580, 190, c510.red, 3))
  g.push(tomBArrow(160, 190, 100, 190, c510.red, 3))
  g.push(tomBHalo(400, 196, 'the reactive couple YAWS the nose', 10.5, c510.red))
  g.push(tomBHalo(400, 212, 'G = 2261.946710 N·m', 10.5, c510.red))
  g.push(tomBHalo(400, 228, 'at ωₚ = 1.2 it doubles: 4523.893419 N·m', 10, c510.red))
  g.push(tomBPill(400, 352, 'the propeller spins fore-aft; pitching steers it; the bill arrives as a yaw — every time', 11))
  g.push(tomBTxt(400, 392, 'yaw the aircraft instead and the bill arrives as a pitch — same law, swapped axes', 10, c510.ink))
  g.push(tomBTxt(400, 412, 'this is why control feel in big piston aircraft was famously stubborn', 10, c510.mid))
  return tomBSvg(800, 436, 'The aircraft register: a propeller of inertia 12 kilogram metres squared spinning at 314.159265 radians per second, pitched up at 0.6 radians per second, answers with a reactive yaw couple of 2261.946710 newton-metres that doubles to 4523.893419 at double the pitch rate.', g)
}

// ------------------------------------------------------------------
// body figure F4 — the four-wheel plan view
// ------------------------------------------------------------------
const tomBF4 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(400, 20, 'THE FOUR-WHEEL REGISTER — LEFT TURN AT R = 40 m, v = 15 m·s⁻¹', 11.5, c510.ink))
  const cx = 330, cy = 250
  // the turn arc (fitted inside the viewBox)
  g.push(tomBCirc(190, 220, 150, 'none', c510.sep, 1.6, '6 5'))
  g.push(tomBDot(190, 220, c510.mid, 4))
  g.push(tomBHalo(194, 408, 'center of the turn', 10.5, c510.mid, 'start'))
  g.push(tomBHalo(190, 92, 'R = 40 m', 10.5, c510.mid))
  // the car plan view
  g.push(tomBRect(cx - 90, cy - 45, 180, 90, c510.panel, c510.ink, 2.2, 10))
  // wheels
  const wheel = (wx: number, wy: number, name: string) => {
    g.push(tomBRect(wx - 9, wy - 20, 18, 40, c510.white, c510.teal, 2.4, 4))
    g.push(tomBHalo(wx, wy + 34, name, 10.5, c510.tealInk))
  }
  wheel(cx - 90, cy - 30, 'left/inner')
  wheel(cx - 90, cy + 30, 'right/outer')
  wheel(cx + 90, cy - 30, 'left/inner')
  wheel(cx + 90, cy + 30, 'right/outer')
  g.push(tomBHalo(cx, cy - 6, 'm = 1200 kg, b = 1.5 m', 9.8, c510.ink))
  g.push(tomBHalo(cx, cy + 12, 'h = 0.6 m, v = 15 m·s⁻¹', 9.8, c510.ink))
  // spin axes: wheels spin about the transverse axis (pointing left)
  g.push(tomBArrow(cx - 100, cy - 30, cx - 130, cy - 30, c510.teal, 2.2))
  g.push(tomBArrow(cx - 100, cy + 30, cx - 130, cy + 30, c510.teal, 2.2))
  g.push(tomBHalo(cx - 122, cy - 44, 'wheel spin axes →', 10.5, c510.tealInk, 'end'))
  // the two couple bars
  g.push(tomBArrow(cx + 160, cy - 20, cx + 160, cy - 60, c510.amber, 2.6))
  g.push(tomBHalo(cx + 172, cy - 58, 'C_w = 67.5 EXACT N·m (wheels)', 10.5, c510.amber, 'start'))
  g.push(tomBArrow(cx + 160, cy + 20, cx + 160, cy + 60, c510.orange, 2.6))
  g.push(tomBHalo(cx + 172, cy + 58, 'C_E = 75 EXACT N·m (engine, opposite)', 10.5, c510.amber, 'start'))
  g.push(tomBPill(400, 372, 'opposite senses: 67.5 − 75 = −7.5 EXACT — the ENGINE sense wins, pressing the INNER wheels', 11))
  g.push(tomBTxt(480, 430, 'the couples act about the longitudinal axis: they trade load between inner and outer wheels', 10, c510.ink))
  return tomBSvg(800, 454, 'The four-wheel register in plan view: the car of 1200 kilograms takes a left turn of 40 metre radius at 15 metres per second, its four wheels carry a gyroscopic couple of 67.5 exact newton-metres and its engine rotor on the 2 to 1 driveline carries 75 exact newton-metres the opposite way, leaving a net couple of minus 7.5 exact newton-metres that presses the inner wheels.', g)
}

// ------------------------------------------------------------------
// body figure F5 — the wheel-load ledger
// ------------------------------------------------------------------
const tomBF5 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(400, 20, 'THE LOAD LEDGER — WHAT EACH WHEEL CARRIES IN THE TURN', 11.5, c510.ink))
  const y0 = 330, sy = 240 / 5000
  const LIGHT = (c: string): boolean => c === '#fca5a5' || c === '#fecaca' || c === '#f8fafc'
  const bar = (x: number, w: number, segs: [number, string, string][], top: string) => {
    let y = y0
    for (const [v, color, tag] of segs) {
      const h = v * sy
      y -= h
      g.push(tomBRect(x, y, w, h, color, 'none'))
      if (v > 400) g.push(tomBTxt(x + w / 2, y + h / 2 + 4, tag, 10.5, LIGHT(color) ? c510.ink : c510.white))
      else if (v > 0) g.push(tomBTxt(x + w + 6, y + h / 2 + 4, tag, 10.5, c510.ink, 'start'))
    }
    g.push(tomBHalo(x + w / 2, y - 10, top, 10.5, c510.red))
  }
  g.push(tomBLine(90, y0, 710, y0, c510.mid, 1.8))
  for (const v of [1000, 2000, 3000, 4000, 5000]) {
    g.push(tomBLine(85, y0 - v * sy, 90, y0 - v * sy, c510.sep, 1.2))
    g.push(tomBTxt(80, y0 - v * sy + 3, String(v), 9, c510.mid, 'end'))
  }
  g.push(tomBTxt(80, y0 - 5000 * sy - 8, 'N', 10, c510.mid, 'end'))
  // static / outer / inner bars
  bar(150, 90, [[2943, c510.teal, 'static 2943']], '2943.0 N')
  g.push(tomBTxt(195, y0 + 22, 'static', 10, c510.ink))
  bar(340, 90, [[2943, c510.teal, ''], [1350, c510.amber, 'centrifugal +1350'], [-2.5 + 2.5, c510.orange, ''], [2.5, c510.red, 'gyro −2.5']], '4290.5 N outer')
  g.push(tomBTxt(385, y0 + 22, 'outer wheel', 10, c510.ink))
  bar(530, 90, [[1595.5, c510.teal, 'static − transfers'], [1350, '#fca5a5', '−1350'], [2.5, '#fecaca', '+2.5']], '1595.5 N inner')
  g.push(tomBTxt(575, y0 + 22, 'inner wheel', 10, c510.ink))
  g.push(tomBPill(400, 60, 'outer 2943 + 1350 − 2.5 = 4290.5 N · inner 2943 − 1350 + 2.5 = 1595.5 N · sum = W/2 EXACT', 11))
  g.push(tomBTxt(400, 402, 'the gyro share of the transfer is 2.5/1350 = 0.001852 — a whisper beside the centrifugal shout', 10, c510.ink))
  g.push(tomBTxt(400, 424, 'but the whisper has a SIGN, and on ships and aircraft the whisper is the whole song', 10, c510.mid))
  return tomBSvg(800, 448, 'The load ledger: the static load per wheel is 2943 newtons; in the turn the outer wheel carries 4290.5 newtons after gaining 1350 from the centrifugal couple and losing 2.5 to the net gyroscopic couple, while the inner wheel is left at 1595.5 newtons — the gyro share of the transfer is only 0.185 percent.', g)
}

// ------------------------------------------------------------------
// body figure F6 — the tip-limit map
// ------------------------------------------------------------------
const tomBF6 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(400, 20, 'THE TIP-LIMIT MAP — WHERE THIS CAR STOPS BEING SAFE', 11.5, c510.ink))
  const x0 = 120, y0 = 330, sx = 340 / 30, sy = 240 / 40
  const pt = (v: number, R: number): [number, number] => [x0 + v * sx, y0 - R * sy]
  g.push(tomBArrow(x0, y0, x0 + 370, y0, c510.mid, 1.8))
  g.push(tomBArrow(x0, y0, x0, y0 - 258, c510.mid, 1.8))
  g.push(tomBTxt(x0 + 384, y0 + 4, 'v (m·s⁻¹)', 10, c510.mid, 'start'))
  g.push(tomBTxt(x0 - 12, y0 - 264, 'R (m)', 10, c510.mid, 'end'))
  for (const v of [5, 10, 15, 20, 25]) {
    g.push(tomBLine(pt(v, 0)[0], y0, pt(v, 0)[0], y0 + 5, c510.sep, 1.2))
    g.push(tomBTxt(pt(v, 0)[0], y0 + 18, String(v), 9, c510.mid))
  }
  for (const R of [10, 20, 30, 40]) {
    g.push(tomBLine(x0 - 5, y0 - R * sy, x0, y0 - R * sy, c510.sep, 1.2))
    g.push(tomBTxt(x0 - 10, y0 - R * sy + 3, String(R), 9, c510.mid, 'end'))
  }
  // tip curve: v_tip = sqrt(g*b*R/(2h)), R in metres
  const pts: [number, number][] = []
  for (let k = 0; k <= 40; k++) {
    const R = 2 + (k * 38) / 40
    const v = Math.sqrt((9.81 * 1.5 * R) / (2 * 0.6))
    pts.push(pt(v, R))
  }
  g.push(tomBPoly(pts, c510.red, 2.6))
  g.push(tomBHalo(430, 96, 'the tip line: inner load = 0', 10.5, c510.red, 'start'))
  g.push(tomBHalo(430, 112, 'v_tip = √(g·b·R/(2h))', 10, c510.red, 'start'))
  g.push(tomBHalo(430, 128, 'at R = 40 m: 22.147690 m·s⁻¹ = 79.731684 km·h⁻¹', 10, c510.red, 'start'))
  // our operating point
  const p = pt(15, 40)
  g.push(tomBDot(p[0], p[1], c510.teal, 5.5))
  g.push(tomBHalo(p[0] + 10, p[1] + 14, 'our turn: 15 m·s⁻¹ at R = 40', 10, c510.tealInk, 'start'))
  g.push(tomBHalo(p[0] + 10, p[1] + 30, 'inner wheel still at 1595.5 N', 10, c510.tealInk, 'start'))
  g.push(tomBPill(400, 398, 'inside the line the car holds; ON the line the inner wheel lands at 0; past it, physics wins', 11))
  return tomBSvg(800, 422, 'The tip-limit map: for the register car the tip line runs as the square root of g times track times radius over twice the CG height, reaching 22.147690 metres per second at a 40 metre radius, while our 15 metre per second turn sits safely inside with the inner wheel still carrying 1595.5 newtons.', g)
}

// ------------------------------------------------------------------
// solution figure S1 — the direction identity panel
// ------------------------------------------------------------------
const tomBS1 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(400, 20, 'S1 — THE DIRECTION IDENTITY: WHY A LEFT TURN PRESSES THE OUTER WHEELS', 11.5, c510.ink))
  g.push(tomBRect(40, 44, 720, 220, '#f8fafc', c510.sep, 1.4, 8))
  const steps: [string, string][] = [
    ['1. the wheel rolls forward', 'L points LEFT (+Y): L = I_w·ω_w'],
    ['2. the turn is a left one', 'ωₚ points UP (+Z): ωₚ = v/R'],
    ['3. active couple on the wheel', 'ωₚ × L = Z × Y = −X (rearward)'],
    ['4. reactive couple on the frame', '+X (forward), same I·ω·ωₚ'],
    ['5. rotate about +X', 'left side (+Y) rises toward up (+Z)'],
    ['6. the verdict', 'left/INNER rises · right/OUTER presses'],
  ]
  steps.forEach((s, i) => {
    const x = 62 + (i % 2) * 360, y = 84 + Math.floor(i / 2) * 62
    g.push(tomBRect(x - 14, y - 26, 340, 48, c510.white, i >= 4 ? c510.red : c510.teal, 1.6, 6))
    g.push(tomBTxt(x, y - 6, s[0], 10.5, c510.ink, 'start'))
    g.push(tomBTxt(x, y + 12, s[1], 10.5, i >= 4 ? c510.red : c510.tealInk, 'start', '700'))
  })
  g.push(tomBPill(400, 300, 'the cross product does the arguing; the identity cross(X, Y) = Z closes the case', 11))
  g.push(tomBTxt(400, 340, 'spin the wheels the OTHER way (a reverse gear mid-turn) and every sense flips — the table is honest', 10, c510.mid))
  return tomBSvg(800, 364, 'The direction identity panel: the forward-rolling left turn points the wheel momentum left and the precession up, the cross product gives the active couple rearward on the wheel, the reactive couple forward on the frame, and rotating about the forward axis lifts the left inner side so the right outer wheels are pressed.', g)
}

// ------------------------------------------------------------------
// solution figure S2 — the engine-sense cancellation panel
// ------------------------------------------------------------------
const tomBS2 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(400, 20, 'S2 — THE ENGINE-SENSE CANCELLATION: 67.5 − 75 = −7.5 EXACT', 11.5, c510.ink))
  const y0 = 300, sy = 160 / 80
  g.push(tomBLine(100, y0, 640, y0, c510.mid, 1.6))
  // wheels bar (presses outer)
  g.push(tomBRect(140, y0 - 67.5 * sy, 110, 67.5 * sy, c510.amber, 'none'))
  g.push(tomBHalo(195, y0 - 67.5 * sy - 10, 'C_w = 67.5 EXACT', 10.5, c510.amber))
  g.push(tomBHalo(195, y0 + 22, 'wheels → press OUTER', 10, c510.ink))
  // engine bar (opposite)
  g.push(tomBRect(330, y0 - 75 * sy, 110, 75 * sy, c510.orange, 'none'))
  g.push(tomBHalo(385, y0 - 75 * sy - 10, 'C_E = 75 EXACT', 10.5, c510.orange))
  g.push(tomBHalo(385, y0 + 22, 'engine → press INNER', 10, c510.ink))
  // net bar
  g.push(tomBRect(520, y0, 110, 7.5 * sy, c510.red, 'none'))
  g.push(tomBHalo(575, y0 + 22, 'net 7.5 N·m', 10.5, c510.red))
  g.push(tomBHalo(575, y0 - 16, 'engine wins by 7.5', 10.5, c510.red))
  g.push(tomBPill(400, 84, 'same axis, opposite senses: the net is the DIFFERENCE — and 7.5 N·m over 2b = 3.0 m is 2.5 N per wheel', 11))
  g.push(tomBTxt(400, 358, 'per-wheel transfers: gyro |7.5|/3.0 = 2.5 N · centrifugal 4050/3.0 = 1350 N — the ledger closes to 4290.5 / 1595.5', 10, c510.ink))
  return tomBSvg(800, 382, 'The engine-sense cancellation panel: the wheels press the outer side with 67.5 exact newton-metres and the engine presses the inner side with 75 exact newton-metres, so the net 7.5 newton-metres follows the engine sense, amounting to 2.5 newtons per wheel against the centrifugal 1350.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonTom902: Lesson = {
  id: 'tom-ships-aircraft-turning-vehicles',
  number: '9.2',
  title: 'Ships, Aircraft and Turning Vehicles',
  concepts: [
    'the ship register',
    'the roll-zero law',
    'the pitching couple',
    'the aircraft register',
    'the gyroscopic couple of the wheels',
    'the engine-sense cancellation',
    'the inner and outer wheel loads',
    'the tip-limit speed',
  ],
  objectives: [
    'Read the ship and aircraft registers off the axis law so you can name the direction of every reactive couple.',
    'Price a ship stabilizer and an aircraft rotor with C = I·ω·ωₚ so you can solve any register numerical.',
    'Build the four-wheel load ledger — wheels, engine sense, centrifugal couple — so you can compute inner and outer wheel loads.',
    'Locate the tip-limit speed v_tip = √(g·b·R/(2h)) so you can say exactly where a vehicle stops being safe.',
  ],
  prerequisites: ['tom-gyroscopic-couple-derived'],
  sources: ['eng-tm-ch09-gyro-ground', 'eng-tm-ch09-vehicle-register', 'gate-2026-me-syllabus'],
  blocks: [
    { kind: 'para', text: 'Seat 9.1 gave you the law: steer a spin vector and a couple arrives — C = I·ω·ωₚ, active on the rotor, reactive on the frame. This seat is where the reactive couple goes to work, because the frame is never innocent. It is a ship hull, an aircraft fuselage, a car body. Each one carries spinning iron, and each one is constantly being steered by waves, controls or curves. So each one keeps receiving couples it did not ask for. The ships got there first: by the 1910s, ocean liners carried multi-ton spinning rotors whose whole JOB was to be steered — the roll of the wave precesses the rotor, and the reactive couple pushes back against the roll. The aircraft met the same law with its propeller. The car meets it every corner. One formula, three machines. Our registers: a stabilizer rotor of I = 290.4 EXACT kg·m² spinning at ω = 125.663706 rad·s⁻¹, an aircraft propeller of I = 12 kg·m² at ω = 314.159265 rad·s⁻¹, and a 1200 kg car on a 40 m curve. Keep the formula warm. Everything here is bookkeeping with it.' },
    { kind: 'figure', caption: 'fig 9.2.1 — the ship register: the rotor spins fore-aft, so ROLL gives G = 0 EXACT (the axis precesses about itself), PITCH wakes a couple about the vertical that yaws the ship, and STEERING wakes a couple about the transverse axis that pitches the bow.', svg: tomBF1() },
    { kind: 'heading', text: 'The ship register' },
    { kind: 'para', text: 'Put a heavy rotor inside a ship with its spin axis running FORE-AFT, from bow to stern — that was the classic stabilizer mounting, and it fixes the whole register. Now let the sea move the ship and count the motions. ROLLING is the ship rocking side to side: the hull rotates about the fore-aft axis. But that axis IS the spin axis. The precession is parallel to the spin, the cross product is the cross product of a vector with itself, and G = 0 EXACT. The roll steers nothing. In five-year-old words: you cannot bend an arrow by spinning it about its own tail. PITCHING is the bow rising and falling: the hull rotates about the TRANSVERSE axis, perpendicular to the spin. Now the spin vector is being genuinely steered, and the reactive couple arrives about the third perpendicular — the VERTICAL axis. A couple about the vertical axis is a YAW: the bow swings sideways. That is the register: pitch in, yaw out. And STEERING — the ship turning a bend — precesses the rotor about the VERTICAL axis, so the reactive couple arrives about the transverse axis and PITCHES the bow. Three motions, three answers, one table.' },
    { kind: 'callout', tone: 'theorem', title: 'The axis law, formally and in five-year-old words', text: 'For a rotor with spin axis ŝ and momentum L = I·ω along ŝ: a precession of the axis about any axis PARALLEL to ŝ gives a gyroscopic couple of 0 EXACT; a precession about an axis PERPENDICULAR to ŝ gives a reactive couple of magnitude I·ω·ωₚ about the third perpendicular axis, with sense fixed by the cross product of the precession vector into the momentum vector. In five-year-old words: spinning about your own tail costs nothing; being steered across your tail bills you about whichever axis is left over.' },
    { kind: 'para', text: 'Before the numbers, one more sentence about WHY the ship register mattered enough to fill engineering halls. A rolling ship is a hospital of problems: cargo shifts, passengers sicken, masts stress, and in the worst sea the roll builds until capsizing becomes a real conversation. Early designers tried weighting the hull low, then adding bilge keels, and both helped — but neither could FIGHT the roll actively. The stabilizer could. Its rotor sat in a gimbal frame whose axis crossed the ship; every degree of roll tilted the spinning rotor about that cross-axis, the precession woke the reactive couple of exactly I·ω·ωₚ, and the couple pushed back on the hull AGAINST the roll that caused it. The disturbance fed its own opponent. The crew only had to keep the rotor spinning and the gimbal oiled — and by the nineteen-twenties, ships carried rotors heavier than a family car for exactly this job. Our register carries that idea at honest scale: I = 290.4 EXACT kg·m² of fight, bought at 1200 rpm.' },
    { kind: 'heading', text: 'The stabilizer priced' },
    { kind: 'para', text: 'Now the numbers, and they are the register’s pride. The stabilizer rotor: m = 480 kg, r = 1.10 m, so I = ½·m·r² = ½·480·1.21 = 290.4 EXACT kg·m². It spins at N = 1200 rpm: ω = 2π·1200/60 = 125.663706 rad·s⁻¹, which is 40π EXACT — register numbers close cleanly on purpose. The wallet I·ω = 36492.740264 kg·m²·s⁻¹ is enormous, and that is the design point: seat 9.1’s fat-spin law said big wallets walk lazily. The gimbal lets the rotor’s axis tilt at ωₚ = 0.15 rad·s⁻¹, and the couple that buys is G = I·ω·ωₚ = 290.4 × 125.663706 × 0.15 = 5473.911040 N·m — which is 1742.4π EXACT. Over five kilonewton-metres of fight, from one spinning disc, just by tipping its axis gently. Price the sea the same way: a wave couple of 6000 N·m asks ωₚ = 6000/36492.740264 = 0.164416 rad·s⁻¹ of gimbal walk — well under 0.2, an easy mechanical ask. The stabilizer works because the ship’s roll DOES precess the rotor about a perpendicular axis (the gimbal axis), and the reactive couple shoves back on the hull against the roll. The roll wakes the fight; the rotor wins it by being fat and fast.' },
    { kind: 'figure', caption: 'fig 9.2.2 — the stabilizer register: I = 290.4 EXACT kg·m² at ω = 125.663706 rad·s⁻¹ (= 40π EXACT) walking its gimbal at ωₚ = 0.15 rad·s⁻¹ commands G = 5473.911040 N·m (= 1742.4π EXACT); a 6000 N·m wave ask costs only ωₚ = 0.164416 rad·s⁻¹.', svg: tomBF2() },
    { kind: 'para', text: 'Now price the sea’s side of the bargain too, because the exam always asks both directions. A wave couple of 6000 N·m rolls the hull and asks the rotor to absorb it; the gimbal must walk at ωₚ = 6000/36492.740264 = 0.164416 rad·s⁻¹ — a slow, easy tilt, under a sixth of a radian every second, well within what a bearing can deliver all day. Reverse the question and the answer is the same formula read backward: given the gimbal walk the frame allows, the stabilizer can COMMAND G = I·ω·ωₚ — at 0.15 rad·s⁻¹ that is 5473.911040 N·m of ready fight. Notice the honest proportion: a 6000 N·m wave and a 5473.9 N·m stabilizer are the same order of fight. That is not a coincidence; it is sizing. The designer picked rotor mass, radius and speed until I·ω·ωₚ at a sensible gimbal walk matched the wave couples the route’s weather promised. In five-year-old words: you cannot stop the ocean from pushing, so you build a wheel strong enough to push back — and the formula tells you exactly how strong.' },
    { kind: 'heading', text: 'The aircraft register' },
    { kind: 'para', text: 'The aircraft carries the same law on its nose. The propeller (or the turbine’s spinning stages) has its axis fore-aft — the spin axis. When the pilot PITCHES the aircraft, the nose rotates about the transverse axis, steering the propeller’s momentum vector, and the reactive couple arrives about the vertical axis: the nose YAWS. When the pilot YAWS, the bill arrives as a PITCH. Our register: a propeller of I = 12 kg·m² spinning at ω = 314.159265 rad·s⁻¹ (3000 rpm), pitched at ωₚ = 0.6 rad·s⁻¹. The couple is G = I·ω·ωₚ = 12 × 314.159265 × 0.6 = 2261.946710 N·m. That is a real, muscular twist on the airframe — and it scales brutally: double the pitch rate to ωₚ = 1.2 rad·s⁻¹ and the couple doubles exactly to 4523.893419 N·m. Historic piston aircraft with heavy propellers made pilots feel this directly: an abrupt pitch input came back as a sideways shove, and the compensation had to be flown in. The modern lesson is design, not drama: light, well-balanced rotors and gentle control rates keep the whisper a whisper. The law itself never relaxes.' },
    { kind: 'figure', caption: 'fig 9.2.3 — the aircraft register: I = 12 kg·m² at ω = 314.159265 rad·s⁻¹ pitched at ωₚ = 0.6 rad·s⁻¹ answers with a yaw couple of G = 2261.946710 N·m; at ωₚ = 1.2 it is exactly 4523.893419 N·m.', svg: tomBF3() },
    { kind: 'para', text: 'The same cross-product table answers the sense questions that pilots and drivers actually ask. Reverse the propeller’s spin — a pusher configuration, or a counter-rotating pair — and every couple flips sense with it: pitch-up now yaws the nose the OTHER way. Mount TWO propellers spinning opposite ways, as the big interwar bombers did, and the reactive couples CANCEL each other in the frame: the aircraft feels no net gyroscopic yaw from its propellers at all, each engine billing the other’s bill. That is the same bookkeeping our car will use when its engine spins against its wheels. And the magnitudes stack linearly: two identical propellers pitching together bill twice the single-propeller couple, canceling sense or not depending on their spins. Every one of these statements is the one formula plus the cross product — no new physics, just honest arithmetic about which vectors point which way. When you meet a “which direction” exam question, draw the three axes, mark the spin and the precession, and let the third axis tell you the couple. The table does the remembering; you do the drawing.' },
    { kind: 'heading', text: 'The four-wheel vehicle' },
    { kind: 'para', text: 'The car is the trickiest register because the spin axes have moved. The wheels spin about TRANSVERSE axles (pointing across the car), and the turn precesses them about the VERTICAL axis. Perpendicular axes — so a couple wakes, about the third perpendicular: the LONGITUDINAL axis, fore-aft. A couple about the fore-aft axis trades load between the LEFT and RIGHT wheels — inner and outer in the turn — not between front and rear. That is the first bookkeeping fact. Now price it. Our register car: m = 1200 kg, four wheels of I_w = 0.9 kg·m² each, wheel radius r_w = 0.30 m, track b = 1.5 m, CG height h = 0.6 m, turning at v = 15 m·s⁻¹ (54 km/h) on R = 40 m. The precession is ωₚ = v/R = 0.375 EXACT rad·s⁻¹. The wheels spin at ω_w = v/r_w = 50 EXACT rad·s⁻¹. All four together: C_w = 4·I_w·ω_w·ωₚ = 4 × 0.9 × 50 × 0.375 = 67.5 EXACT N·m. Small. Now the engine: our driveline mounts TRANSVERSE (as front-wheel-drive cars do) with I_E = 2.0 kg·m² on a 2:1 ratio, so ω_E = 100 EXACT rad·s⁻¹ and C_E = I_E·ω_E·ωₚ = 2.0 × 100 × 0.375 = 75 EXACT N·m — and it spins OPPOSITE the wheels, so its couple presses the opposite side. The net couple in the wheels’ press-outer direction is C_w − C_E = −7.5 EXACT N·m: the ENGINE sense wins, and the net gyroscopic couple presses the INNER wheels.' },
    { kind: 'para', text: 'Which side is which? Follow the engine’s cross products, because signs are bookkeeping and bookkeeping is marks. Forward-rolling wheels on a LEFT turn: the wheel momentum points LEFT (+Y), the precession points UP (+Z), the active couple on the wheels is ωₚ × L = Z × Y = −X (rearward), and the reactive couple on the frame is +X (forward). Rotating about +X carries the left side (+Y) toward up (+Z): the LEFT side rises. In a left turn the left wheels are the INNER wheels. So the net reactive couple lifts the inner side — with our numbers, by 7.5 N·m of engine-sense fight against the wheels’ 67.5. The identity cross(X, Y) = Z closes the argument; fig S1 in the exercises walks it step by step. Reverse the gear mid-turn and every sense flips — the table is honest, the physics never picks favorites.' },
    { kind: 'figure', caption: 'fig 9.2.4 — the four-wheel register in plan view: C_w = 67.5 EXACT N·m from the wheels against C_E = 75 EXACT N·m from the opposite-sense engine; net −7.5 EXACT N·m, engine sense, pressing the inner wheels.', svg: tomBF4() },
    { kind: 'heading', text: 'The load ledger' },
    { kind: 'para', text: 'Now the full ledger, because the gyroscopic couple is only one of the two movers in a turn. The second is the centrifugal couple. The car at v = 15 m·s⁻¹ on R = 40 m carries F_c = m·v²/R = 1200 × 225/40 = 6750 EXACT N of outward pseudo-force at the CG, balanced by road friction at ground level — a couple of F_c·h = 6750 × 0.6 = 4050 EXACT N·m pressing the OUTER wheels. Split each couple across the track: a couple C over wheel lines b apart gives C/b per line, C/(2b) per wheel. Centrifugal: 4050/(2 × 1.5) = 1350 EXACT N per wheel, onto the outer pair, off the inner pair. Gyroscopic: |−7.5|/(2 × 1.5) = 2.5 EXACT N per wheel — engine sense, onto the inner, off the outer. Static load per wheel: W/4 = 1200 × 9.81/4 = 2943 EXACT N. The ledger: OUTER wheel = 2943 + 1350 − 2.5 = 4290.5 N. INNER wheel = 2943 − 1350 + 2.5 = 1595.5 N. Sum = 5886 N = W/2 EXACT — the ledger closes. And look at the proportions honestly: the gyro share of the transfer is 2.5/1350 = 0.001852 — under two parts in a thousand. On cars, gyroscopics is a whisper beside the centrifugal shout. Its SIGN still matters in fine vehicle dynamics, and on ships and aircraft the same formula shouts instead. The formula does not care which machine carries it.' },
    { kind: 'figure', caption: 'fig 9.2.5 — the load ledger: static 2943 EXACT N per wheel; outer 2943 + 1350 − 2.5 = 4290.5 N, inner 2943 − 1350 + 2.5 = 1595.5 N, sum = W/2 EXACT; the gyro share of the transfer is 0.001852.', svg: tomBF5() },
    { kind: 'para', text: 'One honest paragraph on the two load-transfer books, because exam papers love to ask which wheel gets pressed by WHICH effect. Book one is the CENTRIFUGAL book: the pseudo-force at the CG and the road’s friction at the tires form the couple F_c·h — in our register 6750 EXACT N at h = 0.6 m, worth 4050 EXACT N·m pressing the OUTER wheels. Book two is the GYROSCOPIC book: the spinning wheels and driveline steered by the turn, worth C_w − C_E = −7.5 EXACT N·m after the engine’s cancellation — a couple about the same longitudinal axis, with its own small signed share. Both books close on the same pair of wheel lines, and the LEDGER adds them per wheel: static 2943 EXACT, then the transfers. The weight W = 1200 × 9.81 = 11772 EXACT N divides four ways; the outer wheel ends at 2943 + 1350 − 2.5 = 4290.5 N and the inner at 2943 − 1350 + 2.5 = 1595.5 N. If you can rebuild those two lines from the two books — force-times-height and I·ω·ωₚ — you can rebuild any four-wheel answer in the exam hall.' },
    { kind: 'heading', text: 'The tip-limit speed' },
    { kind: 'para', text: 'The ledger’s inner number invites the last question: how fast before the inner wheel lands at ZERO and the car rolls? Set the inner load to nothing: the centrifugal couple must eat the whole restoring couple W·b/2. Balance: F_c·h = W·b/2 → m·v²·h/R = m·g·b/2 → v² = g·b·R/(2h). Our car: v² = 9.81 × 1.5 × 40/(2 × 0.6) = 9.81 × 1.5 × 40/1.2 = 490.5 EXACT m²·s⁻², so v_tip = √490.5 = 22.147690 m·s⁻¹ = 79.731684 km·h⁻¹. At that speed on that curve, the inner wheels carry nothing and the outer pair holds everything; a hair faster and physics does not negotiate. Our register turn at 15 m·s⁻¹ sits comfortably inside — inner wheel still at 1595.5 N, more than half its static share. The exam version of this question is always the same shape: compute v_tip, compare with the given speed, and state whether the vehicle holds. You now own every piece: the couples, the transfers, the balance, and the honest knowledge that the gyroscopic whisper rides inside the answer with its own small, correct sign.' },
    { kind: 'para', text: 'The tip-limit formula deserves a design reading, not just an exam reading, because every factor in it is a decision somebody made. v²_tip = g·b·R/(2h): wider track b raises the limit, lower CG h raises the limit, gentler curve R raises the limit — and gravity sets the scale no engineer can touch. Our car: b = 1.5 m and h = 0.6 m give the 490.5 EXACT m²·s⁻² at R = 40 m, hence v_tip = 22.147690 m·s⁻¹ = 79.731684 km·h⁻¹. Sports cars widen the track and drop the engine; loaded trucks do the opposite, and their tip lines fall accordingly — the formula prices every loading decision honestly. And notice what the formula does NOT contain: no spin speeds, no inertias, no gyroscopic terms. The tip line is a pure force-couple balance; the gyroscopic whisper rides INSIDE the margins, shifting the ledger by its signed 2.5 N per wheel and never by the line itself. In five-year-old words: the track and the CG decide where the cliff is; the spinning parts only lean you a little toward or away from it on the way.' },
    { kind: 'figure', caption: 'fig 9.2.6 — the tip-limit map: v_tip = √(g·b·R/(2h)) draws the line where the inner load dies; our 15 m·s⁻¹ at R = 40 m sits inside it, and at R = 40 m the line itself is 22.147690 m·s⁻¹ = 79.731684 km·h⁻¹.', svg: tomBF6() },
    { kind: 'para', text: 'A final word on the register’s own bookkeeping honesty, because this chapter keeps its ledgers in public. Every number you have read — the 67.5 EXACT wheel couple, the 75 EXACT engine couple, the −7.5 EXACT net, the 2943 EXACT static share, the 4290.5 and 1595.5 N wheel loads, the 490.5 EXACT m²·s⁻² of tip-limit square, the 22.147690 m·s⁻¹ — was computed by the pin engine at double precision BEFORE any of this prose was written, and the chapter verifier re-runs the engine against the shipped text every time the library packs. That is why the prose can say EXACT with a straight face: 4 × 0.9 × 50 × 0.375 closes to the last digit, 4050/(2 × 1.5) closes to 1350, and 2943 + 1350 − 2.5 sums back to W/2 with nothing left over. When you sit the exam, give your own answers the same treatment: substitute your result back into the ledger and check that the wheel loads sum to the axle weight and that both couples land on the same axis before they add. A ledger that closes is the difference between an answer and an opinion — and that closing habit, more than any single formula, is what this chapter hopes you keep.' },
    { kind: 'para', text: 'Where does the designer actually PUT all this? The stabilizer rotor rode low and central in the hull, its gimbal bearings passing the couple into the frame structure, with a brake to lock it in calm water and a motor to bring it up to speed before weather arrived. Everything in this seat is that one machine priced honestly: I from the rim geometry, ω from the drive, ωₚ from the sea’s impatience, G from their product. Keep the machine in your head as the register’s picture and the formula will never feel abstract again.' },
    { kind: 'example', title: 'Pricing the four-wheel ledger', steps: [
      'Sol. The kinematics first: ωₚ = v/R = 15/40 = 0.375 EXACT rad·s⁻¹ and ω_w = v/r_w = 15/0.30 = 50 EXACT rad·s⁻¹.',
      'Now, the wheels: C_w = 4·I_w·ω_w·ωₚ = 4 × 0.9 × 50 × 0.375 = 67.5 EXACT N·m, pressing the outer wheels.',
      'So, the engine: ω_E = 2·ω_w = 100 EXACT rad·s⁻¹ and C_E = 2.0 × 100 × 0.375 = 75 EXACT N·m, opposite sense, pressing the inner wheels.',
      'Hence the net: C_w − C_E = −7.5 EXACT N·m — engine sense — worth |7.5|/(2 × 1.5) = 2.5 N per wheel onto the inner pair.',
      'Now, the centrifugal couple: F_c = 1200 × 15²/40 = 6750 EXACT N, F_c·h = 4050 EXACT N·m, worth 4050/3.0 = 1350 N per wheel onto the outer pair.',
      'So, the ledger: outer = 2943 + 1350 − 2.5 = 4290.5 N; inner = 2943 − 1350 + 2.5 = 1595.5 N; sum = W/2 EXACT.',
      '∴ Outer 4290.5 N, inner 1595.5 N — grounded both, gyro share 0.001852, tip-limit speed 22.147690 m·s⁻¹.',
    ], answer: 'C_w = 67.5 EXACT, C_E = 75 EXACT, net −7.5 EXACT N·m; transfers 2.5 N (gyro) and 1350 N (centrifugal) per wheel; outer 4290.5 N, inner 1595.5 N; v_tip = 22.147690 m·s⁻¹ = 79.731684 km·h⁻¹.' },
    { kind: 'terms', items: [
      { term: 'The ship register', def: 'The table of a fore-aft-spinning rotor’s answers: roll → 0, pitch → yaw couple, steer → pitch couple. In five-year-old words: the ship’s three wiggles, each with its own bill.' },
      { term: 'The roll-zero law', def: 'Precession about an axis parallel to the spin axis gives G = 0 EXACT. In five-year-old words: you cannot bend an arrow by twirling it about its own tail.' },
      { term: 'The stabilizer couple', def: 'The reactive couple G = I·ω·ωₚ a ship rotor delivers against the roll that precesses it. In five-year-old words: the fat spinning disc fighting the wave back.' },
      { term: 'The yaw-on-pitch law', def: 'Pitching an aircraft steers its fore-aft rotor and the reactive couple yaws the nose; yawing pitches it. In five-year-old words: push the nose, get shoved sideways.' },
      { term: 'The gyroscopic couple of the wheels', def: 'C_w = 4·I_w·ω_w·ωₚ for four identical wheels — a couple about the car’s longitudinal axis. In five-year-old words: the corner steers the wheels, the wheels lean the car.' },
      { term: 'The engine-sense cancellation', def: 'An engine rotor spinning opposite the wheels subtracts its couple from theirs; the net follows the bigger sense. In five-year-old words: two fighters on one rope — the stronger one’s side moves.' },
      { term: 'The tip-limit speed', def: 'The speed v_tip = √(g·b·R/(2h)) at which the centrifugal couple consumes the whole restoring couple and the inner wheels carry zero. In five-year-old words: the last speed the curve forgives.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 9.2', items: [
      { q: 'A ship’s stabilizer rotor spins fore-aft. The ship ROLLS about that same fore-aft axis. What gyroscopic couple wakes?',
        options: ['A couple about the vertical axis', 'A couple about the transverse axis', 'A couple equal to I·ω·ωₚ about the roll axis', 'G = 0 EXACT — parallel precession couples nothing', 'It depends on the roll rate’s sign'],
        answer: 3,
        explain: 'The axis law is a cross product: precession parallel to the spin axis gives exactly zero. Rolling twirls the rotor about its own spin axis, so no direction change of the momentum vector is ever billed — G = 0 EXACT, the roll-zero law.' },
      { q: 'The stabilizer register: I = 290.4 EXACT kg·m², ω = 125.663706 rad·s⁻¹, gimbal walk ωₚ = 0.15 rad·s⁻¹. What couple commands?',
        options: ['36492.740264 N·m', '5473.911040 N·m (= 1742.4π EXACT)', '290.4 N·m', '1256.637061 N·m', '8220.866560 N·m'],
        answer: 1,
        explain: 'G = I·ω·ωₚ = 290.4 × 125.663706 × 0.15 = 5473.911040 N·m, exactly 1742.4π. Option a is the wallet I·ω alone, and the others misprice the product by factors of 1.5 or drop ωₚ entirely.' },
      { q: 'The aircraft propeller (I = 12 kg·m², ω = 314.159265 rad·s⁻¹) is pitched at ωₚ = 0.6 rad·s⁻¹. If the pitch rate doubles to 1.2 rad·s⁻¹, the reactive yaw couple becomes…',
        options: ['1130.973355 N·m — half', '2261.946710 N·m — unchanged', '3392.920065 N·m — one and a half times', '4523.893419 N·m — exactly double', '9047.786838 N·m — quadruple'],
        answer: 3,
        explain: 'The couple is LINEAR in ωₚ: G = I·ω·ωₚ = 12 × 314.159265 × 1.2 = 4523.893419 N·m, exactly double the register 2261.946710. No square, no surprise — the engine pins the ratio at exactly 2.' },
      { q: 'In the four-wheel register, the wheels carry C_w = 67.5 EXACT N·m pressing the outer wheels and the opposite-sense engine carries C_E = 75 EXACT N·m. What does the NET couple do?',
        options: ['Presses the outer wheels with 142.5 N·m', 'Nothing — the couples cancel completely', 'Lifts the front of the car', 'Presses the outer wheels with 7.5 EXACT N·m', 'Presses the INNER wheels with 7.5 EXACT N·m — the engine sense wins'],
        answer: 4,
        explain: 'Same axis, opposite senses: the net is the difference C_w − C_E = −7.5 EXACT N·m, so the ENGINE sense wins and the net couple presses the INNER wheels — worth 7.5/(2 × 1.5) = 2.5 N per wheel onto the inner pair.' },
      { q: 'The register car (b = 1.5 m, h = 0.6 m) on R = 40 m: what is the tip-limit speed v_tip?',
        options: ['15.0 m·s⁻¹ — the turn speed itself', '19.8 m·s⁻¹', '22.147690 m·s⁻¹ (= 79.731684 km·h⁻¹)', '31.3 m·s⁻¹', '44.3 m·s⁻¹'],
        answer: 2,
        explain: 'v² = g·b·R/(2h) = 9.81 × 1.5 × 40/1.2 = 490.5 EXACT, so v_tip = 22.147690 m·s⁻¹ = 79.731684 km·h⁻¹. At that speed the inner wheel load reaches zero; our 15 m·s⁻¹ sits safely inside with 1595.5 N still on the inner pair.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 9.2', sets: [
      { level: 'L1', questions: [
        { q: 'State the ship register’s three answers for a fore-aft rotor: roll, pitch, steer.',
          solution: [
            'Sol. ROLL: precession about the fore-aft axis — PARALLEL to the spin — gives G = 0 EXACT.',
            'Now, PITCH: precession about the transverse axis is perpendicular, so a couple of magnitude I·ω·ωₚ wakes about the VERTICAL axis — the ship yaws.',
            'So, STEER: precession about the vertical wakes a couple of I·ω·ωₚ about the TRANSVERSE axis — the bow pitches.',
            'Hence the table is one cross product read three ways: parallel → zero, each perpendicular motion → the third axis.',
            '∴ Roll 0 EXACT; pitch → yaw; steer → pitch.',
          ], answer: 'ROLL → G = 0 EXACT; PITCH → reactive couple about the vertical (yaw); STEER → reactive couple about the transverse axis (pitch).' },
        { q: 'Compute the stabilizer wallet I·ω and the couple at ωₚ = 0.15 rad·s⁻¹ (register R9c).',
          solution: [
            'Sol. Inertia: I = ½·480·1.10² = 290.4 EXACT kg·m².',
            'Now, the spin: ω = 2π·1200/60 = 125.663706 rad·s⁻¹ (= 40π EXACT).',
            'So, the wallet: I·ω = 290.4 × 125.663706 = 36492.740264 kg·m²·s⁻¹.',
            'Hence the couple: G = 36492.740264 × 0.15 = 5473.911040 N·m (= 1742.4π EXACT).',
            '∴ Wallet 36492.740264; G = 5473.911040 N·m.',
          ], answer: 'I·ω = 36492.740264 kg·m²·s⁻¹; G = I·ω·ωₚ = 5473.911040 N·m (= 1742.4π EXACT).' },
        { q: 'A 6000 N·m wave couple acts on the register stabilizer. What gimbal walk does it demand?',
          solution: [
            'Sol. Invert the law: ωₚ = C/(I·ω) = 6000/36492.740264.',
            'Now, 6000/36492.740264 = 0.164416 rad·s⁻¹.',
            'So, the ask is a slow, gentle gimbal tilt — under 0.2 rad·s⁻¹, mechanically easy.',
            'Hence the stabilizer’s promise: big wallets turn frightening wave couples into lazy walks.',
            '∴ ωₚ = 0.164416 rad·s⁻¹ for the 6000 N·m ask.',
          ], answer: 'ωₚ = 6000/36492.740264 = 0.164416 rad·s⁻¹ — an easy gimbal ask for the register rotor.' },
      ] },
      { level: 'L2', questions: [
        { q: 'An aircraft propeller of I = 12 kg·m² spins at ω = 314.159265 rad·s⁻¹ and the aircraft yaws at ωₚ = 0.4 rad·s⁻¹. Which couple wakes and how big is it?',
          solution: [
            'Sol. Yaw is precession about the VERTICAL axis; the spin axis is fore-aft — perpendicular axes, so a couple wakes.',
            'Now, the third perpendicular is the transverse axis: the couple PITCHES the nose.',
            'So, the size: G = I·ω·ωₚ = 12 × 314.159265 × 0.4 = 1507.964472 N·m.',
            'Hence yaw in, pitch out — the register’s swapped case, priced.',
            '∴ A pitching couple of 1507.964472 N·m about the transverse axis.',
          ], answer: 'A pitching couple about the transverse axis: G = 12 × 314.159265 × 0.4 = 1507.964472 N·m.' },
        { q: 'The register car: verify ωₚ and ω_w at v = 15 m·s⁻¹, R = 40 m, r_w = 0.30 m, and price C_w.',
          solution: [
            'Sol. The precession: ωₚ = v/R = 15/40 = 0.375 EXACT rad·s⁻¹.',
            'Now, the wheel spin: ω_w = v/r_w = 15/0.30 = 50 EXACT rad·s⁻¹.',
            'So, the four-wheel couple: C_w = 4·I_w·ω_w·ωₚ = 4 × 0.9 × 50 × 0.375.',
            'Hence C_w = 180 × 0.375 = 67.5 EXACT N·m — the wheels press the outer side with it.',
            '∴ ωₚ = 0.375 EXACT, ω_w = 50 EXACT, C_w = 67.5 EXACT N·m.',
          ], answer: 'ωₚ = 0.375 EXACT rad·s⁻¹; ω_w = 50 EXACT rad·s⁻¹; C_w = 4·I_w·ω_w·ωₚ = 67.5 EXACT N·m.' },
        { q: 'The register engine: I_E = 2.0 kg·m² at 2:1 (ω_E = 100 EXACT rad·s⁻¹) spinning OPPOSITE the wheels. Price C_E and the net couple.',
          solution: [
            'Sol. The engine couple: C_E = I_E·ω_E·ωₚ = 2.0 × 100 × 0.375 = 75 EXACT N·m.',
            'Now, opposite sense: its couple presses the INNER wheels while the wheels’ 67.5 presses the OUTER.',
            'So, the net in the wheels’ press-outer direction: C_w − C_E = 67.5 − 75 = −7.5 EXACT N·m.',
            'Hence the engine sense WINS by 7.5 N·m: the net gyroscopic couple presses the inner wheels.',
            '∴ C_E = 75 EXACT N·m; net −7.5 EXACT N·m, engine sense.',
          ], answer: 'C_E = 75 EXACT N·m; net = C_w − C_E = −7.5 EXACT N·m — the engine sense wins and presses the inner wheels.', figures: [{ caption: 'the engine-sense cancellation drawn: 67.5 presses outer, 75 presses inner, the net 7.5 follows the engine sense at 2.5 N per wheel', svg: tomBS2() }] },
      ] },
      { level: 'L3', questions: [
        { q: 'Build the load ledger: static per wheel, centrifugal transfer per wheel, gyro transfer per wheel, and the final outer/inner loads.',
          solution: [
            'Sol. Static: W/4 = 1200 × 9.81/4 = 2943 EXACT N per wheel.',
            'Now, the centrifugal couple: F_c = 6750 EXACT N at h = 0.6 m gives F_c·h = 4050 EXACT N·m, worth 4050/(2 × 1.5) = 1350 EXACT N per wheel onto the OUTER pair.',
            'So, the gyro couple: net |7.5|/(2 × 1.5) = 2.5 EXACT N per wheel onto the INNER pair (engine sense).',
            'Hence the ledger: outer = 2943 + 1350 − 2.5 = 4290.5 N; inner = 2943 − 1350 + 2.5 = 1595.5 N.',
            '∴ Outer 4290.5 N, inner 1595.5 N; the sum is W/2 EXACT and the ledger closes.',
          ], answer: 'Static 2943 EXACT N; transfers 1350 EXACT N (centrifugal, outer) and 2.5 EXACT N (gyro, inner); outer 4290.5 N, inner 1595.5 N, sum = W/2 EXACT.' },
        { q: 'Show the direction identity: forward-rolling wheels, LEFT turn — which side rises and why?',
          solution: [
            'Sol. The wheel momentum points LEFT (+Y); the left-turn precession points UP (+Z).',
            'Now, the active couple on the wheels: ωₚ × L = Z × Y = −X, rearward — the wheels take −X·G.',
            'So, the frame takes the reaction: +X·G, forward-pointing.',
            'Hence rotation about +X carries the left side (+Y) toward up (+Z): the LEFT/INNER side rises, the RIGHT/OUTER side presses.',
            '∴ Left turn, forward rolling: inner rises by the net couple, outer presses — cross(X, Y) = Z closes it.',
          ], answer: 'L = +Y, ωₚ = +Z → active −X on the wheels, reactive +X on the frame → the left/inner side rises and the right/outer side presses; the identity cross(X, Y) = Z.', figures: [{ caption: 'the direction identity panel: the six-step cross-product walk from rolling wheel to pressed outer wheels', svg: tomBS1() }] },
        { q: 'The gyro share of the register transfer is 2.5/1350. State it as a decimal and explain why ships still bother with gyroscopics.',
          solution: [
            'Sol. The share: 2.5/1350 = 0.001852 — about 0.185 percent of the centrifugal transfer.',
            'Now, on the CAR the centrifugal couple exists: the ground pushes at the tires and the CG rides high.',
            'So, on a SHIP in roll, the wave couple acts directly on the rotor’s gimbal — there is no bigger centrifugal shout to hide the whisper.',
            'Hence the same formula is a whisper on tarmac and a shout at sea: the machine decides the proportions.',
            '∴ Share 0.001852 on the car; the register machine, not the law, sets the scale.',
          ], answer: '2.5/1350 = 0.001852 (0.185 percent); cars drown gyroscopics under the centrifugal couple, while ships and aircraft meet the couple head-on, where it is the whole show.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Derive the tip-limit speed from the inner-load-zero balance and price it for the register car.',
          solution: [
            'Sol. The inner wheel lands at zero when the centrifugal couple eats the whole restoring couple: F_c·h = W·b/2.',
            'Now, substitute F_c = m·v²/R and W = m·g: m·v²·h/R = m·g·b/2 → v² = g·b·R/(2h).',
            'So, the register numbers: v² = 9.81 × 1.5 × 40/(2 × 0.6) = 490.5 EXACT m²·s⁻².',
            'Hence v_tip = √490.5 = 22.147690 m·s⁻¹ = 79.731684 km·h⁻¹.',
            '∴ v_tip = 22.147690 m·s⁻¹ — beyond it, the outer pair holds everything and physics does not negotiate.',
          ], answer: 'v_tip = √(g·b·R/(2h)) = √490.5 = 22.147690 m·s⁻¹ = 79.731684 km·h⁻¹ for the register car at R = 40 m.' },
        { q: 'A designer flips the driveline sense so the engine spins the SAME way as the wheels. Rebuild the net couple and the inner/outer ledger.',
          solution: [
            'Sol. Same sense: the engine’s 75 EXACT N·m now presses the OUTER wheels alongside the wheels’ 67.5 EXACT.',
            'Now, the net gyroscopic couple: 67.5 + 75 = 142.5 EXACT N·m pressing outer.',
            'So, the per-wheel gyro transfer: 142.5/3.0 = 47.5 N per wheel onto the OUTER pair.',
            'Hence the ledger: outer = 2943 + 1350 + 47.5 = 4340.5 N; inner = 2943 − 1350 − 47.5 = 1545.5 N.',
            '∴ Same-sense engine: net 142.5 EXACT N·m; outer 4340.5 N, inner 1545.5 N — the whisper grew nineteen-fold by one gear choice.',
          ], answer: 'Net 67.5 + 75 = 142.5 EXACT N·m pressing outer; transfers 1350 + 47.5 N onto the outer pair; outer 4340.5 N, inner 1545.5 N.' },
        { q: 'The register aircraft pulls a harder maneuver: ωₚ = 1.2 rad·s⁻¹ of pitch. Price the couple and compare with the ωₚ = 0.6 register case.',
          solution: [
            'Sol. Linear law: G = I·ω·ωₚ = 12 × 314.159265 × 1.2.',
            'Now, 12 × 314.159265 = 3769.911180; × 1.2 = 4523.893419 N·m.',
            'So, the comparison: the register case at ωₚ = 0.6 gave 2261.946710 N·m.',
            'Hence doubled pitch rate, doubled bill — 4523.893419/2261.946710 = 2 EXACT.',
            '∴ G = 4523.893419 N·m at ωₚ = 1.2 — exactly twice the gentle register.',
          ], answer: 'G = 4523.893419 N·m at ωₚ = 1.2 rad·s⁻¹ — exactly double the 2261.946710 N·m register case.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A ship stabilizer of the same rotor (I = 290.4 EXACT kg·m², ω = 125.663706 rad·s⁻¹) must fight a 8000 N·m wave couple. Price the gimbal walk and compare with the 6000 N·m ask.',
          solution: [
            'Sol. Invert: ωₚ = 8000/36492.740264 = 0.219221 rad·s⁻¹.',
            'Now, the 6000 N·m ask needed 0.164416 rad·s⁻¹.',
            'So, the ratio: 8000/6000 = 4/3 — the walk scales linearly with the ask, 0.164416 × 4/3 = 0.219221.',
            'Hence bigger waves buy bigger gimbal tilts, never bigger surprises: the law stays linear.',
            '∴ ωₚ = 0.219221 rad·s⁻¹ for the 8000 N·m ask — exactly 4/3 of the register ask.',
          ], answer: 'ωₚ = 8000/36492.740264 = 0.219221 rad·s⁻¹ — linear in the ask, exactly 4/3 of the 6000 N·m case.' },
        { q: 'Essay: the register car takes the same curve at v = 20 m·s⁻¹. Rebuild ωₚ, both couples, both transfers and the ledger; then state the margin to the tip line.',
          solution: [
            'Sol. Kinematics: ωₚ = 20/40 = 0.5 EXACT; ω_w = 20/0.30 = 66.666667 rad·s⁻¹.',
            'Now, the couples: C_w = 4 × 0.9 × 66.666667 × 0.5 = 120 N·m; C_E = 2.0 × 133.333333 × 0.5 = 133.333333 N·m; net −13.333333 N·m (engine sense), 4.444444 N per wheel onto the inner pair.',
            'So, the centrifugal: F_c = 1200 × 400/40 = 12000 N; couple 7200 N·m; transfer 7200/3.0 = 2400 N per wheel onto the outer pair.',
            'Hence the ledger: outer = 2943 + 2400 − 4.444444 = 5338.555556 N; inner = 2943 − 2400 + 4.444444 = 547.444444 N — grounded, but barely.',
            '∴ Outer 5338.555556 N, inner 547.444444 N; the tip line at R = 40 is 22.147690 m·s⁻¹, so 20 m·s⁻¹ leaves only 2.147690 m·s⁻¹ of margin — the drama is real now.',
          ], answer: 'ωₚ = 0.5 EXACT; C_w = 120, C_E = 133.333333, net −13.333333 N·m; centrifugal transfer 2400 N per wheel; outer 5338.555556 N, inner 547.444444 N — 2.147690 m·s⁻¹ below the 22.147690 tip line.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the seat as an examiner: state the axis law, the three registers’ prices, and hand the reader to seat 9.3.',
          solution: [
            'Sol. The axis law: parallel precession couples 0 EXACT; perpendicular precession bills I·ω·ωₚ about the third axis.',
            'Now, the register prices: stabilizer 5473.911040 N·m (= 1742.4π EXACT) at ωₚ = 0.15; aircraft 2261.946710 N·m at ωₚ = 0.6; four-wheel net −7.5 EXACT N·m with the ledger 4290.5/1595.5 N and v_tip 22.147690 m·s⁻¹.',
            'So, the method: kinematics first (ω, ωₚ), then the cross product for the axis, then the ledger for the loads.',
            'Hence the honest proportion: gyroscopics shouts on ships and aircraft, whispers on cars — but the whisper always has a correct sign.',
            '∴ Seat 9.3 prices the toy on the desk and the lean of the two-wheeler — where the walk rate itself becomes the star.',
          ], answer: 'Axis law: parallel → 0 EXACT, perpendicular → I·ω·ωₚ on the third axis. Prices: 5473.911040 N·m (ship, 1742.4π EXACT), 2261.946710 N·m (aircraft), net −7.5 EXACT N·m with the 4290.5/1595.5 ledger and v_tip 22.147690 m·s⁻¹ (car). On to seat 9.3 — stability priced.' },
      ] },
    ] },
  ],
}



// seat 9.3 (tom903), ENG RUN 52 — theory-of-machines ch.9 'The Gyroscopic Couple',
// lesson 'Gyroscopic Stability Priced'. Born ELI5 (amendment 17): the
// docs/project/ELI5_PEDAGOGY.md voice carries the whole seat. Orchestrator
// direct-write on the banked spec (spec-tom903.md) after the swarm wave died empty
// three-for-three (the degraded-gateway law; the RUN 47-51 direct-write precedent).
// Every number rides scripts/pin_check_tm9.py (134 checks, 0 FAILURES — registers
// R9b + R9f + S3c/S3d + the seated keys C6), at engine truth exactly, g = 9.81 m·s⁻².
// REGISTER R9b (the disc on an arm): m = 6 kg, r = 0.15 m → I = 0.0675 EXACT
//   kg·m². Arm l = 0.35 m → gravity couple C = m·g·l = 20.601 EXACT N·m. N = 900
//   rpm → ω = 94.247780 rad·s⁻¹ (= 30π EXACT). L = 6.361725 kg·m²·s⁻¹ (= 2.025π
//   EXACT). ωₚ = C/(I·ω) = 3.238273 rad·s⁻¹. Small-precession law: ωₚ/ω = 0.034359
//   < 0.05. Period T = 2π/ωₚ = 1.940289 s. Spin-doubling law: N = 1800 rpm
//   (ω = 188.495559) → ωₚ = 1.619136 rad·s⁻¹ — EXACTLY half. Forged-rotor law:
//   same mass at r = 0.20 m → I = 0.12 EXACT kg·m² (16/9 = 1.777778×) → ωₚ =
//   1.821528 rad·s⁻¹ = ωₚ × (9/16) EXACT.
// REGISTER R9f (the two-wheeler): m = 200 kg, h = 0.7 m, I_w = 0.8 kg·m² per wheel
//   (×2), r_w = 0.30 m, I_E = 0.4 kg·m² at 2:1 SAME sense, v = 10 m·s⁻¹ (36 km/h),
//   R = 40 m. ωₚ = 0.25 EXACT. ω_w = 33.333333 rad·s⁻¹ (= 100/3 EXACT). C_wheels =
//   13.333333 N·m; ω_E = 66.666667 rad·s⁻¹ (= 200/3 EXACT); C_engine = 6.666667
//   N·m; C_g = 20 EXACT N·m. F_c = 500 EXACT N; F_c·h = 350 EXACT N·m. W·h = 1373.4
//   EXACT N·m. Textbook: tan θ = v²/(gR) + C_g/(W·h) = 0.269404 → θ_textbook =
//   15.077764°. Exact solve W·h·sin θ = F_c·h·cos θ + C_g → θ_exact = 15.105601°
//   (the cos-correction costs 0.027837°). Gyro share = C_g/(F_c·h + C_g) = 20/370
//   = 2/37 EXACT = 0.054054.
// S3c stabilizer price: the 6000 N·m ask — ship rotor (I·ω = 36492.740264) walks
//   ωₚ = 0.164416 rad·s⁻¹; aircraft rotor (I·ω = 3769.911180) walks ωₚ = 1.591550
//   rad·s⁻¹; ratio EXACTLY (I_ship·ω_ship)/(I_aircraft·ω_aircraft).
// Nutation honesty (Feynman, no number pinned): uniform precession is A solution;
// real rotors wobble about the mean precession — nutation.
// STUDY-NEVER-REPRODUCE absolute: our registers only; no book figure or example.

// ------------------------------------------------------------------
// helper family tomC — palette c511, font f511 (seat 9.3 only)
// ------------------------------------------------------------------
const c511 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#2f5f5c', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff' }
const f511 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomCSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomCTxt = (x: number, y: number, s: string, size = 13, color = c511.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f511}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomCLine = (x1: number, y1: number, x2: number, y2: number, color = c511.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomCCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c511.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomCDot = (x: number, y: number, color = c511.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomCArrow = (x1: number, y1: number, x2: number, y2: number, color = c511.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomCLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomCHalo = (x: number, y: number, s: string, size = 13, color = c511.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f511}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomCPoly = (pts: [number, number][], color = c511.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomCRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c511.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomCPill = (cx: number, cy: number, s: string, size = 11.5, color = c511.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c511.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f511}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}
const tomCBadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#eef4f2" stroke="${c511.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f511}" font-size="11" fill="${c511.ink}" text-anchor="middle" font-weight="700">${s}</text>`
const tomCEllipse = (cx: number, cy: number, rx: number, ry: number, fill = 'none', stroke = c511.ink, sw = 2, dash = ''): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

// ------------------------------------------------------------------
// body figure F1 — the disc on an arm
// ------------------------------------------------------------------
const tomCF1 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(400, 20, 'THE TOY GYROSCOPE — THE DISC ON AN ARM', 11.5, c511.ink))
  const px = 180, py = 120
  // the pivot
  g.push(tomCTxt(px, py - 12, 'the pivot', 10, c511.mid))
  g.push(tomCDot(px, py, c511.ink, 6))
  // the arm
  g.push(tomCLine(px, py, px + 175, py + 60, c511.ink, 3.5))
  g.push(tomCHalo(px + 90, py + 14, 'arm l = 0.35 m', 10.5, c511.ink))
  // the disc (tilted at the arm end)
  const cx = px + 175, cy = py + 60
  g.push(tomCEllipse(cx, cy, 26, 62, c511.panel, c511.teal, 3))
  g.push(tomCHalo(cx + 40, cy - 60, 'disc: m = 6 kg', 10.5, c511.tealInk, 'start'))
  g.push(tomCHalo(cx + 40, cy - 44, 'r = 0.15 m', 10.5, c511.tealInk, 'start'))
  g.push(tomCHalo(cx + 40, cy - 28, 'I = 0.0675 EXACT kg·m²', 10.5, c511.tealInk, 'start'))
  g.push(tomCHalo(cx + 40, cy - 12, 'ω = 94.247780 rad·s⁻¹ (900 rpm)', 10, c511.tealInk, 'start'))
  // gravity couple: weight at the disc, pivot reaction
  g.push(tomCArrow(cx, cy + 78, cx, cy + 130, c511.red, 2.6))
  g.push(tomCHalo(cx + 10, cy + 108, 'weight pulls the disc DOWN', 10, c511.red, 'start'))
  g.push(tomCArrow(px, py, px, py + 34, c511.green, 2.4))
  g.push(tomCHalo(px - 10, py + 44, 'pivot pushes UP', 10, c511.green, 'end'))
  g.push(tomCHalo(cx - 58, cy + 120, 'the pair = the gravity couple', 10, c511.red))
  g.push(tomCHalo(cx - 58, cy + 136, 'C = m·g·l = 20.601 EXACT N·m', 10.5, c511.red))
  // the precession walk
  g.push(tomCEllipse(400, 356, 190, 26, 'none', c511.orange, 2, '6 5'))
  g.push(tomCArrow(590, 356, 560, 344, c511.orange, 2.4))
  g.push(tomCHalo(400, 396, 'the axis WALKS about the vertical at ωₚ = 3.238273 rad·s⁻¹', 10.5, c511.amber))
  g.push(tomCHalo(400, 414, 'instead of falling — T = 1.940289 s per lap', 10, c511.amber))
  g.push(tomCPill(400, 440, 'the top-heavy ask meets the spinning refusal: the compromise is the walk', 11))
  return tomCSvg(800, 464, 'The toy gyroscope register: a disc of 6 kilograms and 0.15 metre radius with inertia 0.0675 exact kilogram metres squared spins at 94.247780 radians per second on a 0.35 metre arm; the gravity couple of 20.601 exact newton-metres tries to tip it, and the axis instead walks about the vertical at 3.238273 radians per second, one lap every 1.940289 seconds.', g)
}

// ------------------------------------------------------------------
// body figure F2 — the walk-rate hyperbola
// ------------------------------------------------------------------
const tomCF2 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(400, 20, 'THE WALK RATE — ωₚ = C/(I·ω) AGAINST THE SPIN', 11.5, c511.ink))
  const x0 = 120, y0 = 330, sx = 360 / 1200, sy = 240 / 14
  const pt = (n: number, wp: number): [number, number] => [x0 + n * sx, y0 - wp * sy]
  g.push(tomCArrow(x0, y0, x0 + 390, y0, c511.mid, 1.8))
  g.push(tomCArrow(x0, y0, x0, y0 - 258, c511.mid, 1.8))
  g.push(tomCTxt(x0 + 404, y0 + 4, 'N (rpm)', 10, c511.mid, 'start'))
  g.push(tomCTxt(x0 - 12, y0 - 264, 'ωₚ (rad·s⁻¹)', 10, c511.mid, 'end'))
  for (const n of [300, 600, 900, 1200]) {
    g.push(tomCLine(pt(n, 0)[0], y0, pt(n, 0)[0], y0 + 5, c511.sep, 1.2))
    g.push(tomCTxt(pt(n, 0)[0], y0 + 18, String(n), 9, c511.mid))
  }
  for (const wp of [4, 8, 12]) {
    g.push(tomCLine(x0 - 5, y0 - wp * sy, x0, y0 - wp * sy, c511.sep, 1.2))
    g.push(tomCTxt(x0 - 10, y0 - wp * sy + 3, String(wp), 9, c511.mid, 'end'))
  }
  const pts: [number, number][] = []
  for (let k = 0; k <= 60; k++) {
    const n = 150 + (k * 1050) / 60
    const om = 2 * Math.PI * n / 60
    pts.push(pt(n, Math.min(13.5, 20.601 / (0.0675 * om))))
  }
  g.push(tomCPoly(pts, c511.teal, 2.6))
  const p1 = pt(900, 3.238273), p2 = pt(1800, 1.619136)
  g.push(tomCDot(p1[0], p1[1], c511.red, 5))
  g.push(tomCHalo(p1[0] - 12, p1[1] + 18, '900 rpm → 3.238273', 9.8, c511.red, 'end'))
  g.push(tomCDot(p2[0], p2[1], c511.amber, 5))
  g.push(tomCHalo(p2[0] + 12, p2[1] + 18, '1800 rpm → 1.619136', 9.8, c511.amber, 'start'))
  g.push(tomCHalo(p2[0] + 12, p2[1] + 34, 'EXACTLY half', 9.8, c511.amber, 'start'))
  g.push(tomCPill(560, 84, 'doubled spin, half the walk — the toy glides slower as it hums faster', 11))
  g.push(tomCTxt(400, 424, 'the same gravity couple 20.601 EXACT N·m, priced at every spin the bearings forgive', 10, c511.ink))
  return tomCSvg(800, 448, 'The walk-rate hyperbola: with the gravity couple fixed at 20.601 exact newton-metres, the precession rate falls from 3.238273 radians per second at 900 rpm to exactly half, 1.619136, at 1800 rpm — doubled spin buys half the walk.', g)
}

// ------------------------------------------------------------------
// body figure F3 — the two rotors (forged-rotor law)
// ------------------------------------------------------------------
const tomCF3 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(400, 20, 'THE FORGED-ROTOR LAW — SAME MASS, FATTER RIM, LAZIER WALK', 11.5, c511.ink))
  // rotor A: thin disc r = 0.15
  g.push(tomCCirc(200, 190, 66, c511.panel, c511.teal, 3))
  g.push(tomCDot(200, 190, c511.teal, 5))
  g.push(tomCHalo(200, 90, 'rotor A: r = 0.15 m', 10.5, c511.tealInk))
  g.push(tomCHalo(200, 108, 'I = 0.0675 EXACT kg·m²', 10.5, c511.tealInk))
  g.push(tomCHalo(200, 288, 'ωₚ = 3.238273 rad·s⁻¹', 10.5, c511.amber))
  // rotor B: fat disc r = 0.20
  g.push(tomCCirc(560, 190, 88, c511.panel, c511.orange, 3))
  g.push(tomCDot(560, 190, c511.orange, 5))
  g.push(tomCHalo(560, 72, 'rotor B: r = 0.20 m, same 6 kg', 10.5, c511.orange))
  g.push(tomCHalo(560, 90, 'I = 0.12 EXACT kg·m²', 10.5, c511.orange))
  g.push(tomCHalo(560, 288, 'ωₚ = 1.821528 rad·s⁻¹', 10.5, c511.amber))
  // the ratio bridge
  g.push(tomCArrow(290, 190, 450, 190, c511.mid, 2))
  g.push(tomCHalo(370, 174, 'I grows × 16/9 = 1.777778', 10, c511.ink))
  g.push(tomCHalo(370, 210, 'ωₚ shrinks × 9/16 EXACT', 10, c511.ink))
  g.push(tomCPill(400, 340, 'inertia is bought at the rim: every factor of I is the same factor inverted in the walk', 11))
  g.push(tomCTxt(400, 384, 'same mass, same arm, same gravity couple — only the rim changed, and the temper changed with it', 10, c511.ink))
  return tomCSvg(800, 408, 'The forged-rotor law: two rotors of the same 6 kilograms, the thin one at radius 0.15 metre with inertia 0.0675 exact walking at 3.238273 radians per second, the fatter one at 0.20 metre with inertia 0.12 exact — 16 over 9 times bigger — walking at 1.821528, exactly 9 over 16 as fast.', g)
}

// ------------------------------------------------------------------
// body figure F4 — the leaning bike
// ------------------------------------------------------------------
const tomCF4 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(400, 20, 'THE LEAN BALANCE — THREE COUPLES ABOUT THE CONTACT LINE', 11.5, c511.ink))
  const gx = 400, gy = 340
  // the ground line
  g.push(tomCLine(140, gy, 660, gy, c511.mid, 2.4))
  g.push(tomCHalo(170, gy + 20, 'the contact line', 9.5, c511.mid))
  // the bike leaning left by theta = 15.105601 degrees
  const th = (15.105601 * Math.PI) / 180
  const lean = (dx: number): [number, number] => [gx + dx * Math.sin(th), gy - dx * Math.cos(th)]
  const [bx, by] = lean(210)
  g.push(tomCLine(gx, gy, bx, by, c511.ink, 3.2))
  // wheels along the lean line
  const [w1x, w1y] = lean(46)
  const [w2x, w2y] = lean(196)
  g.push(tomCCirc(w1x, w1y, 20, c511.panel, c511.teal, 2.4))
  g.push(tomCCirc(w2x, w2y, 20, c511.panel, c511.teal, 2.4))
  g.push(tomCHalo(bx + 14, by - 6, 'CG: m = 200 kg, h = 0.7 m', 10, c511.ink, 'start'))
  // the couples
  g.push(tomCArrow(600, gy - 120, 600, gy - 60, c511.red, 2.6))
  g.push(tomCHalo(610, gy - 132, 'centrifugal couple F_c·h = 350 EXACT N·m — tips OUT', 10, c511.red, 'end'))
  g.push(tomCArrow(560, gy + 30, 560, gy - 30, c511.amber, 2.2))
  g.push(tomCHalo(570, gy + 44, 'gyro couple C_g = 20 EXACT N·m — same sense, adds', 10, c511.amber, 'end'))
  g.push(tomCArrow(210, gy - 60, 210, gy - 120, c511.green, 2.6))
  g.push(tomCHalo(200, gy - 132, 'righting couple W·h·sin θ — leans IN', 10, c511.green, 'end'))
  // theta marker
  g.push(tomCPoly([[gx, gy], [gx - 90, gy], [gx - 90 * Math.cos(th), gy - 90 * Math.sin(th)]], c511.orange, 1.8, 'none', '4 3'))
  g.push(tomCHalo(gx - 58, gy - 22, 'θ_exact = 15.105601°', 10, c511.orange, 'end'))
  g.push(tomCPill(400, 60, 'steady lean: 1373.4·sin θ = 350·cos θ + 20 — solved exactly, no small-angle apology', 11))
  g.push(tomCTxt(400, 408, 'the contact line is the hinge; whoever wins the couple fight sets the lean', 10, c511.ink))
  return tomCSvg(800, 432, 'The lean balance: the bike of 200 kilograms leans 15.105601 degrees, the centrifugal couple of 350 exact newton-metres and the gyroscopic couple of 20 exact newton-metres tip it outward, and the righting couple of the weight at 1373.4 exact newton-metre arm holds it — the exact solve balances all three about the contact line.', g)
}

// ------------------------------------------------------------------
// body figure F5 — the gyro share split
// ------------------------------------------------------------------
const tomCF5 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(400, 20, 'WHO DEMANDS THE LEAN — THE 2/37 SPLIT', 11.5, c511.ink))
  const y0 = 290, sy = 170 / 400
  g.push(tomCLine(100, y0, 640, y0, c511.mid, 1.6))
  g.push(tomCRect(150, y0 - 350 * sy, 130, 350 * sy, c511.red, 'none'))
  g.push(tomCHalo(215, y0 - 350 * sy - 10, 'F_c·h = 350 EXACT (94.6%)', 10.5, c511.red))
  g.push(tomCHalo(215, y0 + 22, 'centrifugal', 10, c511.ink))
  g.push(tomCRect(340, y0 - 20 * sy, 130, 20 * sy, c511.amber, 'none'))
  g.push(tomCHalo(405, y0 - 20 * sy - 12, 'C_g = 20 EXACT (5.4%)', 10.5, c511.amber))
  g.push(tomCHalo(405, y0 + 22, 'gyroscopic', 10, c511.ink))
  g.push(tomCRect(470, y0 - 74, 190, 52, '#eef4f2', c511.teal, 1.6, 6))
  g.push(tomCTxt(565, y0 - 54, 'the gyro share', 10.5, c511.ink))
  g.push(tomCTxt(565, y0 - 34, '20/370 = 2/37 EXACT = 0.054054', 10.5, c511.red, 'middle', '700'))
  g.push(tomCPill(400, 78, 'the lean is mostly centrifugal; the gyro couple is the quiet 5.4 percent rider', 11))
  // textbook vs exact pair
  g.push(tomCRect(180, 330, 200, 66, '#f8fafc', c511.sep, 1.4, 8))
  g.push(tomCTxt(280, 352, 'textbook small-angle', 10, c511.mid))
  g.push(tomCTxt(280, 374, 'θ = 15.077764°', 11.5, c511.tealInk, 'middle', '700'))
  g.push(tomCRect(420, 330, 200, 66, '#f8fafc', c511.sep, 1.4, 8))
  g.push(tomCTxt(520, 352, 'exact solve', 10, c511.mid))
  g.push(tomCTxt(520, 374, 'θ = 15.105601°', 11.5, c511.red, 'middle', '700'))
  g.push(tomCHalo(400, 418, 'the cos-correction between them costs 0.027837° — honest, tiny, pinned', 10, c511.ink))
  return tomCSvg(800, 442, 'The lean-demand split: the centrifugal couple of 350 exact newton-metres demands 94.6 percent of the lean and the gyroscopic couple of 20 exact newton-metres the remaining 5.4 percent, the fraction 2 over 37 exact; the textbook small-angle lean of 15.077764 degrees differs from the exact solve of 15.105601 degrees by 0.027837 degrees.', g)
}

// ------------------------------------------------------------------
// body figure F6 — the two-rotor stabilizer price
// ------------------------------------------------------------------
const tomCF6 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(400, 20, 'THE STABILIZER PRICE — ONE ASK, TWO WALLETS', 11.5, c511.ink))
  const y0 = 300, sy = 140 / 1.8
  g.push(tomCLine(100, y0, 640, y0, c511.mid, 1.6))
  // ship rotor bar
  g.push(tomCRect(160, y0 - 0.164416 * sy, 150, 0.164416 * sy, c511.teal, 'none'))
  g.push(tomCHalo(235, y0 + 22, 'ship rotor', 10, c511.ink))
  g.push(tomCHalo(235, y0 - 0.164416 * sy - 12, 'ωₚ = 0.164416 rad·s⁻¹', 10.5, c511.tealInk))
  g.push(tomCHalo(235, y0 - 0.164416 * sy - 28, 'wallet 36492.740264', 9.5, c511.mid))
  // aircraft rotor bar
  g.push(tomCRect(380, y0 - 1.591550 * sy, 150, 1.591550 * sy, c511.amber, 'none'))
  g.push(tomCHalo(455, y0 + 22, 'aircraft rotor', 10, c511.ink))
  g.push(tomCHalo(455, y0 - 1.591550 * sy - 12, 'ωₚ = 1.591550 rad·s⁻¹', 10.5, c511.amber))
  g.push(tomCHalo(455, y0 - 1.591550 * sy - 28, 'wallet 3769.911180', 9.5, c511.mid))
  g.push(tomCArrow(560, y0 - 1.591550 * sy / 2, 560, y0 - 0.164416 * sy / 2, c511.red, 2.2))
  g.push(tomCHalo(570, y0 - 0.9 * sy, 'ratio = wallet ÷ wallet', 9.8, c511.red, 'start'))
  g.push(tomCHalo(570, y0 - 0.9 * sy + 16, 'EXACT: 36492.740264/3769.911180', 9.5, c511.red, 'start'))
  g.push(tomCPill(400, 80, 'the same 6000 N·m ask: the fat wallet walks gently, the thin wallet scrambles', 11))
  g.push(tomCTxt(400, 402, 'big I·ω is calm; small I·ω is twitchy — the price map decides the temper', 10, c511.ink))
  return tomCSvg(800, 426, 'The stabilizer price: the same 6000 newton-metre ask walks the ship rotor at 0.164416 radians per second thanks to its wallet of 36492.740264, while the aircraft rotor with a wallet of only 3769.911180 must scramble at 1.591550 radians per second — the ratio is exactly the wallet ratio.', g)
}

// ------------------------------------------------------------------
// solution figure S1 — the exact-vs-textbook lean solve
// ------------------------------------------------------------------
const tomCS1 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(400, 20, 'S1 — THE EXACT LEAN SOLVE, DRAWN', 11.5, c511.ink))
  const x0 = 110, y0 = 320, sx = 380 / 0.30, sy = 200 / 700
  const pt = (t: number, v: number): [number, number] => [x0 + t * sx, y0 - v * sy]
  g.push(tomCArrow(x0, y0, x0 + 410, y0, c511.mid, 1.8))
  g.push(tomCArrow(x0, y0, x0, y0 - 216, c511.mid, 1.8))
  g.push(tomCTxt(x0 + 424, y0 + 4, 'θ (rad)', 10, c511.mid, 'start'))
  for (const t of [0.1, 0.2, 0.3]) {
    g.push(tomCLine(pt(t, 0)[0], y0, pt(t, 0)[0], y0 + 5, c511.sep, 1.2))
    g.push(tomCTxt(pt(t, 0)[0], y0 + 18, String(t), 9, c511.mid))
  }
  // LHS: Wh*sin(t)
  const lhs: [number, number][] = []
  for (let k = 0; k <= 50; k++) { const t = k * 0.30 / 50; lhs.push(pt(t, 1373.4 * Math.sin(t))) }
  g.push(tomCPoly(lhs, c511.green, 2.6))
  g.push(tomCHalo(330, 108, 'righting: 1373.4·sin θ', 10.5, c511.green, 'start'))
  // RHS: 350*cos(t) + 20
  const rhs: [number, number][] = []
  for (let k = 0; k <= 50; k++) { const t = k * 0.30 / 50; rhs.push(pt(t, 350 * Math.cos(t) + 20)) }
  g.push(tomCPoly(rhs, c511.red, 2.6))
  g.push(tomCHalo(150, 96, 'tipping: 350·cos θ + 20', 10.5, c511.red, 'start'))
  // crossing
  const tex = 15.105601 * Math.PI / 180
  const p = pt(tex, 1373.4 * Math.sin(tex))
  g.push(tomCDot(p[0], p[1], c511.ink, 5.5))
  g.push(tomCHalo(p[0] + 12, p[1] - 10, 'crossing: θ_exact = 15.105601°', 10, c511.ink, 'start'))
  g.push(tomCHalo(p[0] + 12, p[1] + 6, '(textbook: 15.077764°)', 9.5, c511.mid, 'start'))
  g.push(tomCPill(400, 384, 'the lean is where the righting curve crosses the tipping curve — no small-angle apology needed', 11))
  return tomCSvg(800, 408, 'The exact lean solve: the righting curve of 1373.4 times sin theta crosses the tipping curve of 350 times cos theta plus 20 at theta equal to 15.105601 degrees, with the textbook small-angle answer of 15.077764 degrees marked beside it.', g)
}

// ------------------------------------------------------------------
// solution figure S2 — the price comparison ledger
// ------------------------------------------------------------------
const tomCS2 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(400, 20, 'S2 — THE STABILIZER PRICE LEDGER', 11.5, c511.ink))
  g.push(tomCRect(40, 44, 720, 190, '#f8fafc', c511.sep, 1.4, 8))
  const rows: [string, string, string][] = [
    ['the ask', 'couple wanted', '6000 N·m'],
    ['ship rotor', 'I·ω = 290.4 × 125.663706', '36492.740264 → ωₚ = 0.164416'],
    ['aircraft rotor', 'I·ω = 12 × 314.159265', '3769.911180 → ωₚ = 1.591550'],
    ['the ratio', 'wallet ÷ wallet', 'EXACT — 9.680559...'],
  ]
  rows.forEach((r, i) => {
    g.push(tomCTxt(60, 80 + i * 40, r[0], 11, c511.ink, 'start'))
    g.push(tomCTxt(300, 80 + i * 40, r[1], 11, c511.mid, 'start'))
    g.push(tomCTxt(746, 80 + i * 40, r[2], 11, i === 3 ? c511.red : c511.tealInk, 'end', '700'))
  })
  g.push(tomCPill(400, 274, 'ωₚ = C/(I·ω): the walk is the ask divided by the wallet — big wallet, gentle walk', 11))
  g.push(tomCTxt(400, 314, 'this is the whole stabilizer craft: buy wallet, spend calm', 10, c511.ink))
  return tomCSvg(800, 338, 'The stabilizer price ledger: the 6000 newton-metre ask priced on the ship wallet of 36492.740264 gives a walk of 0.164416 radians per second, the aircraft wallet of 3769.911180 gives 1.591550, and their ratio is exactly the wallet ratio.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonTom903: Lesson = {
  id: 'tom-gyroscopic-stability-priced',
  number: '9.3',
  title: 'Gyroscopic Stability Priced',
  concepts: [
    'the disc on an arm',
    'the gravity couple',
    'the precession rate',
    'the spin-doubling law',
    'the forged-rotor law',
    'the two-wheeler lean',
    'the gyro share',
    'the nutation honesty',
  ],
  objectives: [
    'Solve the disc-on-arm toy for its walk rate ωₚ = C/(I·ω) so you can price any top-heavy gyroscope.',
    'Apply the spin-doubling and forged-rotor laws so you can predict walk rates without recomputing from scratch.',
    'Build the two-wheeler lean balance — exact and textbook — so you can compute the lean angle of any corner.',
    'Price a stabilizer ask across rotors so you can say which wallet walks which walk, and name the nutation honesty.',
  ],
  prerequisites: ['tom-ships-aircraft-turning-vehicles'],
  sources: ['eng-tm-ch09-gyro-ground', 'feynman-vol1-ch20-gyro', 'eng-tm-ch09-vehicle-register'],
  blocks: [
    { kind: 'para', text: 'Put a spinning top on the table. It should fall — gravity pulls its top sideways off its foot, the same way it pulls over a pencil standing on its point. But the top does not fall. It does something better: it WALKS. The tip sweeps a slow circle about the vertical, dignified and unhurried, and the faster you spun it, the lazier the walk. That walk is seat 9.1’s law wearing its favorite costume: the gravity couple steers the spin vector, and steering bills a couple — so instead of falling, the axis precesses. This seat prices the toy properly and then takes the pricing to the road. The toy: a disc of m = 6 kg at r = 0.15 m on an arm l = 0.35 m, spinning at 900 rpm. The road: a motorcycle and rider of m = 200 kg leaning through a 40 m curve at 36 km/h. Both obey the same sentence — the walk rate is the ask divided by the wallet, ωₚ = C/(I·ω) — and both carry one honest small-print we will read together at the end. Keep the sentence warm; it does all the work.' },
    { kind: 'figure', caption: 'fig 9.3.1 — the toy gyroscope: the disc (m = 6 kg, r = 0.15 m, I = 0.0675 EXACT kg·m², ω = 94.247780 rad·s⁻¹) on its 0.35 m arm; the gravity couple C = 20.601 EXACT N·m asks it to tip, and it walks instead at ωₚ = 3.238273 rad·s⁻¹ — T = 1.940289 s per lap.', svg: tomCF1() },
    { kind: 'heading', text: 'The toy gyroscope' },
    { kind: 'para', text: 'Build the register slowly, because every number earns its place. The disc: m = 6 kg, r = 0.15 m, so its inertia about the spin axis is I = ½·m·r² = ½·6·0.0225 = 0.0675 EXACT kg·m². The arm runs 0.35 m from the pivot to the disc. Gravity pulls the disc’s weight down at the arm’s end while the pivot pushes up at the other end — a force pair, offset, which is exactly what a couple is. Its size: C = m·g·l = 6 × 9.81 × 0.35 = 20.601 EXACT N·m. That is the ASK: the per-second bill for steering the spin axis downward. The refusal is the spin: at N = 900 rpm the disc hums at ω = 2π·900/60 = 94.247780 rad·s⁻¹, which is 30π EXACT, and the wallet is I·ω = 6.361725 kg·m²·s⁻¹ — 2.025π EXACT. Now seat 9.1’s sentence finishes the job: the walk rate is the ask over the wallet, ωₚ = C/(I·ω) = 20.601/6.361725 = 3.238273 rad·s⁻¹. The axis sweeps a full circle in T = 2π/3.238273 = 1.940289 s — about two seconds per lap, a gentle, very watchable waltz. In five-year-old words: the top is asked to fall every second, and it answers by strolling sideways every two seconds.' },
    { kind: 'callout', tone: 'definition', title: 'The precessional angular velocity, formally and in five-year-old words', text: 'A steady couple C applied to a rotor of inertia I spinning at ω about its axis produces a precession of that axis about the axis perpendicular to both, at the rate ωₚ = C/(I·ω) — the precessional angular velocity. In five-year-old words: the walk rate is the push divided by the hum. Push harder and it walks faster; hum faster or fatten the disc and it walks slower.' },
    { kind: 'para', text: 'Read the toy’s anatomy once more, because every part has a job and an exam question behind it. The PIVOT is the hinge the whole walk happens about — friction there is the enemy, which is why good gyroscopes ride on jewel bearings or air cushions. The ARM is the couple’s lever: the gravity couple is m·g·l, so the arm’s length l is literally the dial that sets how hard gravity asks — halve the arm and you halve the ask, and the walk slows with it. The DISC is the refusal: its inertia I = ½·m·r² grows with the square of the rim radius, which is why toy makers spend their metal at the rim, not the hub. And the SPIN is the tempo: at 900 rpm our disc hums ω = 94.247780 rad·s⁻¹ and refuses politely with a walk of 3.238273 rad·s⁻¹; at double the spin it would refuse twice as politely. Four parts, four dials: pivot friction, arm length, rim radius, spin speed. Every gyroscope you will ever meet — toy, instrument, or ship stabilizer — is these four dials wearing different clothes, and every gyroscopic exam question is one dial turned while you price the other three.' },
    { kind: 'heading', text: 'What the walk rate obeys' },
    { kind: 'para', text: 'The formula has three handles, and the register lets us pull each one honestly. First the small-print: the derivation assumes the walk to be the SLOW motion compared with the spin. Check it: ωₚ/ω = 3.238273/94.247780 = 0.034359 — about three and a half percent, comfortably under the five percent rule of thumb we banked in seat 9.1. The toy is honest territory for the formula. Second, the spin handle: double the speed to N = 1800 rpm — ω = 188.495559 rad·s⁻¹ — with the same gravity couple asking. The walk becomes ωₚ = 20.601/(0.0675 × 188.495559) = 1.619136 rad·s⁻¹, and that is EXACTLY half of 3.238273, because the only thing that changed is a factor of 2 in the denominator. Doubled spin, half the walk — the spin-doubling law, no rounding, no apology. Third, the inertia handle, which deserves its own heading because it is a design lesson in disguise.' },
    { kind: 'figure', caption: 'fig 9.3.2 — the walk-rate hyperbola: the same gravity couple of 20.601 EXACT N·m buys ωₚ = 3.238273 rad·s⁻¹ at 900 rpm and exactly half, 1.619136 rad·s⁻¹, at 1800 rpm — the spin-doubling law at engine precision.', svg: tomCF2() },
    { kind: 'para', text: 'The period deserves its own arithmetic, because exam papers love asking for it and it closes the loop on the toy’s show. One lap of the walk takes T = 2π/ωₚ = 2π/3.238273 = 1.940289 s — just under two seconds, which is exactly the stately pace a tabletop top seems to have. Push the spin to 1800 rpm and the lap doubles to 3.880578 s; the show slows down as the hum speeds up. There is a quiet comparison hiding here too: the walk is 3.238273 rad·s⁻¹ while the spin is 94.247780 rad·s⁻¹, so for every full lap of the walk (2π radians), the disc has spun 94.247780 × 1.940289 / (2π) = 29.06… times — call it twenty-nine revolutions per stroll. That ratio is the whole personality of a gyroscope in one number: the disc revs twenty-nine times while its axis merely circles once. In five-year-old words: the wheel does twenty-nine laps of humming for every one lap of wandering — and that lopsided ratio is why the wandering looks so calm.' },
    { kind: 'heading', text: 'The spin-doubling law' },
    { kind: 'para', text: 'It is worth one more paragraph of respect, because it is the quiet reason gyroscopic instruments work at all. The walk rate ωₚ = C/(I·ω) punishes every disturbance couple C with a walk INVERSELY proportional to the wallet I·ω. Cheap fidget gyros have thin wallets, so every stray touch sends them scurrying — that is the twitch you feel. Precision rotors and ship stabilizers buy fat wallets instead: heavy rims, high speeds. The SAME disturbance now buys a walk so slow the instrument reads steady. Nothing about the disturbance changed; only the price of walking it. And the doubling law makes the purchase predictable: double the spin and every disturbance walk halves, exactly, forever. When you meet an exam question that hands you a walk rate at one speed and asks for another, you do not need to recompute anything — the ratio of walks is the inverse ratio of spins, EXACT. Two seconds per lap at 900 rpm becomes one second per lap at 1800. The mathematics is a seesaw and it never lies.' },
    { kind: 'heading', text: 'The forged-rotor law' },
    { kind: 'para', text: 'Now the inertia handle, played as a design story. Take the SAME 6 kg of disc and forge it fatter: r = 0.20 m instead of 0.15 m. The inertia becomes I = ½·6·0.04 = 0.12 EXACT kg·m². Compare with the thin disc: 0.12/0.0675 = 16/9 = 1.777778 EXACT — moving the same mass outward multiplied the inertia by sixteen ninths, because inertia grows with the SQUARE of the radius. The gravity couple is unchanged (same mass, same arm, same gravity): still 20.601 EXACT N·m. So the new walk is ωₚ = 20.601/(0.12 × 94.247780) = 1.821528 rad·s⁻¹, and the ratio to the old walk is 1.821528/3.238273 = 9/16 EXACT — the inversion of the inertia ratio, as the formula promises. That is the forged-rotor law: inertia is bought at the rim, and every factor you add to I is the same factor removed from the walk. Flywheel designers, gyroscope designers and pottery-wheel makers all live inside this sentence. A fatter rim does not just store more energy; it changes the TEMPER of the whole machine — calmer under disturbance, slower to wander, harder to scare.' },
    { kind: 'figure', caption: 'fig 9.3.3 — the forged-rotor law: the same 6 kg at r = 0.20 m instead of 0.15 m carries I = 0.12 EXACT kg·m² (× 16/9 = 1.777778) and walks at ωₚ = 1.821528 rad·s⁻¹ — exactly × 9/16 of the thin disc’s walk.', svg: tomCF3() },
    { kind: 'heading', text: 'The two-wheeler lean' },
    { kind: 'para', text: 'Now the road. A motorcycle cornering is a gyroscope being steered — and a rider balancing three couples on one hinge. The register: machine plus rider m = 200 kg with the CG h = 0.7 m up; two wheels of I_w = 0.8 kg·m² each, radius r_w = 0.30 m; an engine rotor of I_E = 0.4 kg·m² on a 2:1 driveline spinning the SAME sense as the wheels; the corner at v = 10 m·s⁻¹ (36 km/h) on R = 40 m. The kinematics first: ωₚ = v/R = 10/40 = 0.25 EXACT rad·s⁻¹ and ω_w = v/r_w = 33.333333 rad·s⁻¹ — 100/3 EXACT. The gyro couples: wheels give 2 × 0.8 × 33.333333 × 0.25 = 13.333333 N·m; the engine at ω_E = 66.666667 rad·s⁻¹ (200/3 EXACT) gives 0.4 × 66.666667 × 0.25 = 6.666667 N·m; same sense, so they ADD to C_g = 20 EXACT N·m. The centrifugal side: F_c = m·v²/R = 500 EXACT N at CG height h = 0.7 m is a couple of F_c·h = 350 EXACT N·m tipping the machine OUT of the curve. And the righting side: the weight W = m·g with the CG leaned inward by h·sin θ gives a couple W·h·sin θ about the contact line — W·h = 200 × 9.81 × 0.7 = 1373.4 EXACT N·m at the vertical.' },
    { kind: 'para', text: 'Balance the three about the contact line and you have the lean equation: W·h·sin θ = F_c·h·cos θ + C_g — the righting grows with the sine of the lean, the tipping shrinks with its cosine (the CG leans toward the inside, shortening the centrifugal arm), and the gyro couple is a constant free-rider. Solve it EXACTLY — the engine walks the curve and finds the crossing at θ_exact = 15.105601°. The textbook shortcut drops the cos θ (small-angle style) and reads tan θ = v²/(gR) + C_g/(W·h) = 100/(9.81 × 40) + 20/1373.4 = 0.269404, giving θ_textbook = 15.077764°. The honest gap is 0.027837° — tiny here, because 15° is still smallish, but the exact solve is the one the examiner respects and the one our engine pins. Both numbers now live in the ledger; use the exact one, cite the textbook one, and never confuse them.' },
    { kind: 'figure', caption: 'fig 9.3.4 — the lean balance: the centrifugal couple 350 EXACT N·m and the gyro couple 20 EXACT N·m tip the machine out; the righting couple W·h·sin θ holds it in; the exact solve sets θ_exact = 15.105601° (textbook small-angle: 15.077764°).', svg: tomCF4() },
    { kind: 'para', text: 'One derivation detail in the lean balance deserves its own slow walk, because it is the step exam solutions most often fumble. WHY does the righting couple grow with sin θ while the tipping couple shrinks with cos θ? Picture the contact line — the line joining the two tire patches — as the hinge. The weight W acts straight down at the CG. When the machine leans by θ, the CG swings toward the inside of the curve, and its horizontal offset from the contact line is h·sin θ: that offset is the weight’s lever arm, so the righting moment is W·h·sin θ — zero when upright (no offset, no righting) and maximal when horizontal. The centrifugal side: the pseudo-force F_c pushes outward at the CG, height h above the ground; the moment arm about the contact line is h·cos θ — the HEIGHT measured perpendicular to the lean — so the tipping is F_c·h·cos θ, maximal upright and shrinking as the machine leans in. The two curves cross exactly once in the honest range, and the crossing IS the lean. Neither term is a shortcut; they are the same lever-arm geometry the statics chapters taught, wearing motion clothes.' },
    { kind: 'heading', text: 'The gyro share' },
    { kind: 'para', text: 'Look honestly at who is driving the lean. The demand is F_c·h + C_g = 350 + 20 = 370 N·m of tipping to be answered. The centrifugal couple supplies 350 of it — 94.6 percent. The gyroscopic couple supplies 20 — the fraction 20/370 = 2/37 EXACT = 0.054054, about five and a half percent. The lean of a cornering motorcycle is mostly the old friend from the dynamics chapters; the gyroscope is the quiet passenger adding its correct, signed share. So why do riders feel gyroscopics at all? Because steering inputs are FAST. Lean the machine slowly and the 2/37 share is all you see. Flick the bars and the front wheel’s spin vector is steered briskly — ωₚ spikes for a fraction of a second and the gyro couple briefly shouts; riders know this move as countersteering’s physical cousin. The steady-corner share and the flick-time shout are the same law at two different speeds of asking. Seat 9.2 told you cars whisper and ships shout; motorcycles live between — whispering in steady corners, shouting under the hands.' },
    { kind: 'figure', caption: 'fig 9.3.5 — who demands the lean: F_c·h = 350 EXACT (94.6%) against C_g = 20 EXACT (5.4%) — the fraction 2/37 EXACT = 0.054054; beside them, the textbook 15.077764° and the exact 15.105601° with the honest 0.027837° gap.', svg: tomCF5() },
    { kind: 'para', text: 'And what does the rider DO with the gyro whisper? The honest answer is: steer it. Push the right bar forward and the front wheel’s spin vector — pointing left along the axle — is steered about the steering head, a fast precession about a near-vertical axis. The reactive couple answers about the third axis and ROLLS the machine into the turn, the very lean the corner then asks it to hold. That is countersteering’s physics spine: the rider does not lean the bike first; the rider steers the spinning wheel briefly WRONG, and the gyroscopic reply leans the bike right. The same law then prices the steady state — once leaned, the 2/37 share holds the corner. Two gyroscopic jobs on one machine: the flick that leans, and the stroll that holds. Neither cancels the other; they are the same formula at two steering rates, and our register’s numbers price the steady one honestly while the flick stays a matter of feel and fast reflexes — a division of labor between the formula and the wrist that every rider lives without naming.' },
    { kind: 'heading', text: 'The stabilizer price' },
    { kind: 'para', text: 'One last pricing exercise ties the whole chapter together: put the SAME ask in front of two different wallets. The ask: a 6000 N·m couple wanting to steer a rotor. Wallet one, the ship stabilizer from seat 9.2: I·ω = 36492.740264 kg·m²·s⁻¹. It answers with a walk of ωₚ = 6000/36492.740264 = 0.164416 rad·s⁻¹ — a lazy, dignified tilt. Wallet two, the aircraft rotor from the same seat: I·ω = 12 × 314.159265 = 3769.911180 kg·m²·s⁻¹. The same ask walks it at ωₚ = 6000/3769.911180 = 1.591550 rad·s⁻¹ — nearly ten times faster, a scramble beside the stroll. And the ratio between the walks is EXACTLY the ratio between the wallets, inverted: 36492.740264/3769.911180, no rounding anywhere, because the formula is a pure division. This is the whole stabilizer craft in one sentence: you cannot stop the ask, so you buy the wallet. Big wallet, gentle walk; small wallet, twitchy scramble. Ships buy multiton rotors for the same reason precision instruments buy dense little discs — both are purchasing calm at the price of spin.' },
    { kind: 'para', text: 'One more worked read of the stabilizer price, because the ratio deserves to be handled rather than admired. The ship wallet over the aircraft wallet: 36492.740264/3769.911180. Both are the products of clean registers — 290.4 × 40π against 12 × 100π — so the ratio is (290.4 × 40)/(12 × 100) = 11616/1200 = 9.68 exactly as a fraction: 242/25, to be precise about it. So the aircraft rotor walks 242/25 times as fast as the ship rotor under the same ask — nine and two-thirds times the scramble for the same push. That single fraction is the entire procurement argument for ship stabilizers: to get aircraft-rotor calm at sea you would need an aircraft-rotor walk of 0.164416 rad·s⁻¹ from a 12 kg·m² rotor, which means either nine and two-thirds of them mounted ganged, or one rotor nine and two-thirds times the wallet. The exam-sized lesson: when a question asks “how many times faster does the smaller rotor walk”, the answer is the wallet ratio, EXACT — and when a question asks “how would you make the small rotor calm”, the answer is buy wallet: more rim, more speed, or more rotors. The formula prices all three purchases identically, which is why one line of algebra can replace a whole procurement argument.' },
    { kind: 'figure', caption: 'fig 9.3.6 — the stabilizer price: the same 6000 N·m ask walks the ship rotor (wallet 36492.740264) at ωₚ = 0.164416 rad·s⁻¹ and the aircraft rotor (wallet 3769.911180) at ωₚ = 1.591550 rad·s⁻¹ — the ratio is exactly the wallet ratio.', svg: tomCF6() },
    { kind: 'heading', text: 'The nutation honesty' },
    { kind: 'para', text: 'And now the small-print we promised, because this book does not hide its seams. Everything this chapter computed — the walk rates, the leans, the prices — describes the MEAN motion: the smooth, steady precession the formula delivers when the geometry has settled. The real motion carries a ripple on top. A real top, released or nudged, WOBBLES about its mean walk — the axis nods slightly above and below the steady circle while it strolls. That wobble has a name: nutation. The Feynman Lectures, whose gyroscope chapter is banked in this chapter’s research ground, make the point with care: uniform precession is A solution of the motion equations — the solution the formula prices — but it is not the WHOLE motion; the general motion adds the wobble, and a suddenly released gyroscope famously moves SIDEWISE into its walk rather than falling into it, which no formula-only intuition predicts. For our register numbers the formula stands: ωₚ = 3.238273 rad·s⁻¹ is the honest MEAN walk. The engineer’s takeaway is two lines: design for the mean with the formula, and damp the wobble with the bearings — real stabilizer gimbals carry damping for exactly this reason. Formula for the mean, physics for the wobble, honesty for both — and the honest reader carries all three out of this chapter with the formula written large and the wobble written small beside it.' },
    { kind: 'para', text: 'The chapter closes with the design sentence this seat has been building toward, and it is worth writing in your own hand once. Stability is not a substance you add; it is a PRICE you pay in spin and inertia, and the formula sets the exchange rate: ωₚ = C/(I·ω). Every disturbance couple C is the market asking; every wallet I·ω is the machine answering; every walk rate ωₚ is the visible calm or twitch that results. Ship designers pay with multiton rotors, instrument makers with dense little discs spun fast, cyclist and motorcyclist cultures with technique that steers the wallet they were born with. And the honest fine print rides along twice: the formula assumes the walk is slow beside the spin (our toy: 0.034359 < 0.05), and the real motion carries nutation — the wobble about the mean that damping, not denial, handles. A steered vector always bills its couple. This chapter has priced that bill on ships, aircraft, cars, toys and riders; chapter 10 asks what happens when the bill is paid not steadily but RHYTHMICALLY — when machines are pushed and pulled at their own favorite tempos. That is the vibration story, and it is the last act of this book.' },
    { kind: 'para', text: 'A closing practical note ties the toy to the toolkit. Measure a real gyroscope’s walk and you can INVERT the formula to read its wallet: ωₚ = C/(I·ω) means I = C/(ω·ωₚ) — time the stroll, know the spin, know the weight and arm, and the inertia falls out without ever opening the rotor. That trick is how labs identify flywheels and how examiners build “find the inertia” questions; it works because every letter in this chapter’s formula is measurable from outside the spinning thing. The toy on the desk is not just a show — it is an instrument that measures itself, and a laboratory that fits in a backpack, and the cheapest inertia-measuring machine the physics department never had to buy.' },
    { kind: 'terms', items: [
      { term: 'The gravity couple', def: 'The couple C = m·g·l from the weight acting at the arm’s end against the pivot’s upward push — the top-heavy ask. In five-year-old words: the push that wants the top to fall.' },
      { term: 'The precessional angular velocity', def: 'The walk rate ωₚ = C/(I·ω) at which a steady couple turns the spin axis about the perpendicular axis. In five-year-old words: the stroll the top takes instead of falling.' },
      { term: 'The small-precession law', def: 'The formula’s honesty demand that the walk be slow beside the spin — here ωₚ/ω = 0.034359 < 0.05. In five-year-old words: the stroll must be much slower than the hum, or the math starts guessing.' },
      { term: 'The spin-doubling law', def: 'Fixed couple, doubled spin → the walk EXACTLY halves. In five-year-old words: hum twice as fast, stroll half as far.' },
      { term: 'The forged-rotor law', def: 'Same mass at bigger radius multiplies I by (r₂/r₁)² and divides the walk by the same factor — here 16/9 in, 9/16 out. In five-year-old words: inertia is bought at the rim, and the walk pays the bill inverted.' },
      { term: 'The lean balance', def: 'W·h·sin θ = F_c·h·cos θ + C_g — the three-couple balance that sets a cornering two-wheeler’s lean. In five-year-old words: the tug-of-war about the contact line.' },
      { term: 'Nutation', def: 'The wobble a real rotor carries about its mean precession — uniform precession is a solution, not the whole motion. In five-year-old words: the little nod riding on top of the stroll.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 9.3', items: [
      { q: 'The toy register: I = 0.0675 EXACT kg·m², ω = 94.247780 rad·s⁻¹, gravity couple C = 20.601 EXACT N·m. What is the walk rate?',
        options: ['0.069300 rad·s⁻¹', '3.238273 rad·s⁻¹', '6.361725 rad·s⁻¹', '20.601 rad·s⁻¹', '94.247780 rad·s⁻¹'],
        answer: 1,
        explain: 'ωₚ = C/(I·ω) = 20.601/6.361725 = 3.238273 rad·s⁻¹. Option c quotes the wallet I·ω as if it were a walk, option a divides by the spin alone, and the last two are the raw couple and the raw spin — none of them the division the formula asks for.' },
      { q: 'The same toy is re-spun from 900 rpm to 1800 rpm. The new walk rate is…',
        options: ['6.476546 rad·s⁻¹ — doubled', '3.238273 rad·s⁻¹ — unchanged', 'Impossible to say without re-deriving', '0.809568 rad·s⁻¹ — a quarter', '1.619136 rad·s⁻¹ — EXACTLY half'],
        answer: 4,
        explain: 'The spin-doubling law is exact: ωₚ = C/(I·ω) with only ω doubled gives exactly half the walk — 20.601/(0.0675 × 188.495559) = 1.619136 rad·s⁻¹. The engine pins the ratio at exactly 0.5, no rounding anywhere.' },
      { q: 'The same 6 kg is re-forged from r = 0.15 m to r = 0.20 m. What happens to inertia and walk?',
        options: ['I × 16/9 = 1.777778, walk × 9/16 — to 1.821528 rad·s⁻¹', 'I × 4/3, walk × 3/4', 'I doubles, walk halves', 'I and walk both double', 'Nothing — inertia does not care about radius'],
        answer: 0,
        explain: 'Inertia grows with the SQUARE of the radius: (0.20/0.15)² = 16/9 = 1.777778, so I = 0.12 EXACT kg·m², and the walk inverts by the same factor to ωₚ = 1.821528 rad·s⁻¹ — the forged-rotor law, engine-pinned both ways.' },
      { q: 'In the two-wheeler register, the gyro couple C_g = 20 EXACT N·m and the centrifugal couple F_c·h = 350 EXACT N·m. What share of the lean demand is the gyro couple?',
        options: ['350/370 = 0.945946 (94.6%)', '20/350 = 0.057143 (5.7%)', 'Half — the two couples are equal partners', '20/370 = 2/37 EXACT = 0.054054 (5.4%)', 'None — the gyro couple does not lean the machine'],
        answer: 3,
        explain: 'The total tipping demand is 350 + 20 = 370 N·m, and the gyro share is 20/370 = 2/37 EXACT = 0.054054. The 350/370 fraction is the CENTRIFUGAL share, and 20/350 compares against the wrong denominator — the demand includes both couples.' },
      { q: 'The exact lean solve for the register corner lands at θ_exact = 15.105601°. What does the textbook small-angle formula give, and how honest is the gap?',
        options: ['15.105601° — identical, always', '14.0° — the gap is over a degree', '16.5° — the shortcut overshoots', '15.077764° — the gap is 0.027837°, the honest price of dropping cos θ', 'The textbook formula cannot include the gyro couple at all'],
        answer: 3,
        explain: 'tan θ = v²/(gR) + C_g/(W·h) = 0.269404 gives θ_textbook = 15.077764°, and the exact solve W·h·sin θ = F_c·h·cos θ + C_g gives 15.105601° — the 0.027837° gap is the cos-correction the shortcut drops, engine-pinned at both ends.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 9.3', sets: [
      { level: 'L1', questions: [
        { q: 'Price the gravity couple of the toy register (m = 6 kg, l = 0.35 m, g = 9.81 m·s⁻²).',
          solution: [
            'Sol. The ask: C = m·g·l = 6 × 9.81 × 0.35.',
            'Now, 6 × 9.81 = 58.86; × 0.35 = 20.601 N·m.',
            'So, the gravity couple is 20.601 EXACT N·m — the per-second bill for steering the spin axis down.',
            'Hence every register number in this seat divides or multiplies from here.',
            '∴ C = 20.601 EXACT N·m.',
          ], answer: 'C = m·g·l = 20.601 EXACT N·m.' },
        { q: 'Compute the toy’s spin ω and wallet I·ω at N = 900 rpm (I = 0.0675 EXACT kg·m²).',
          solution: [
            'Sol. The spin: ω = 2π·900/60 = 94.247780 rad·s⁻¹ (= 30π EXACT).',
            'Now, the wallet: I·ω = 0.0675 × 94.247780 = 6.361725 kg·m²·s⁻¹ (= 2.025π EXACT).',
            'So, the wallet is the whole refusal — inertia times spin, one product.',
            'Hence the walk rate will be the ask over exactly this number.',
            '∴ ω = 94.247780 rad·s⁻¹; I·ω = 6.361725 kg·m²·s⁻¹.',
          ], answer: 'ω = 94.247780 rad·s⁻¹ (= 30π EXACT); I·ω = 6.361725 kg·m²·s⁻¹ (= 2.025π EXACT).' },
        { q: 'State the toy’s walk rate and its lap period.',
          solution: [
            'Sol. The walk: ωₚ = C/(I·ω) = 20.601/6.361725 = 3.238273 rad·s⁻¹.',
            'Now, the lap: T = 2π/ωₚ = 2π/3.238273 = 1.940289 s.',
            'So, the axis strolls a full circle in just under two seconds.',
            'Hence the show the top puts on is priced to the hundredth of a second.',
            '∴ ωₚ = 3.238273 rad·s⁻¹; T = 1.940289 s.',
          ], answer: 'ωₚ = 3.238273 rad·s⁻¹; T = 2π/ωₚ = 1.940289 s per lap.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Verify the small-precession law for the toy register.',
          solution: [
            'Sol. The ratio: ωₚ/ω = 3.238273/94.247780 = 0.034359.',
            'Now, the honesty bar from seat 9.1: the walk should sit under five percent of the spin.',
            'So, 0.034359 < 0.05 — the toy is honest territory for the formula.',
            'Hence every walk rate this chapter prices carries the small-print satisfied.',
            '∴ ωₚ/ω = 0.034359 < 0.05 — the small-precession law holds.',
          ], answer: 'ωₚ/ω = 3.238273/94.247780 = 0.034359 < 0.05 — the formula’s honesty demand is met.' },
        { q: 'A longer arm: the same disc on l = 0.50 m. Price the new gravity couple and walk rate.',
          solution: [
            'Sol. The new ask: C = 6 × 9.81 × 0.50 = 29.43 N·m.',
            'Now, the wallet is unchanged: I·ω = 6.361725 kg·m²·s⁻¹.',
            'So, the walk: ωₚ = 29.43/6.361725 = 4.626249 rad·s⁻¹.',
            'Hence a longer arm is a bigger ask — the stroll quickens in exact proportion (0.50/0.35 = 10/7).',
            '∴ C = 29.43 N·m; ωₚ = 4.626249 rad·s⁻¹.',
          ], answer: 'C = 29.43 N·m; ωₚ = 29.43/6.361725 = 4.626249 rad·s⁻¹ — the walk scales with the arm, exactly 10/7 of the register walk.', figures: [{ caption: 'the exact-vs-textbook lean solve drawn: the righting curve 1373.4·sin θ crossing the tipping curve 350·cos θ + 20 at 15.105601°', svg: tomCS1() }] },
        { q: 'Price the walk rate if the SAME gravity couple acts on the forged rotor (I = 0.12 EXACT kg·m², ω = 94.247780 rad·s⁻¹).',
          solution: [
            'Sol. The new wallet: I·ω = 0.12 × 94.247780 = 11.309734 kg·m²·s⁻¹.',
            'Now, the walk: ωₚ = 20.601/11.309734 = 1.821528 rad·s⁻¹.',
            'So, the ratio to the thin disc: 1.821528/3.238273 = 9/16 EXACT — the inversion of 16/9.',
            'Hence the forged-rotor law in one line: inertia ×16/9, walk ×9/16.',
            '∴ ωₚ = 1.821528 rad·s⁻¹ for the forged rotor.',
          ], answer: 'ωₚ = 20.601/11.309734 = 1.821528 rad·s⁻¹ — exactly 9/16 of the thin disc’s 3.238273.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Build the two-wheeler’s gyro couple: wheels (I_w = 0.8 ×2, ω_w = 33.333333) and engine (I_E = 0.4, ω_E = 66.666667), both at ωₚ = 0.25 EXACT, same sense.',
          solution: [
            'Sol. The wheels: C_wheels = 2 × 0.8 × 33.333333 × 0.25 = 13.333333 N·m.',
            'Now, the engine: C_engine = 0.4 × 66.666667 × 0.25 = 6.666667 N·m.',
            'So, same sense means ADD: C_g = 13.333333 + 6.666667 = 20 EXACT N·m.',
            'Hence the whole spinning driveline leans the machine with one clean twenty.',
            '∴ C_g = 20 EXACT N·m.',
          ], answer: 'C_wheels = 13.333333 N·m + C_engine = 6.666667 N·m, same sense, sum C_g = 20 EXACT N·m.' },
        { q: 'Price the two-wheeler’s centrifugal couple and the textbook lean (v = 10 m·s⁻¹, R = 40 m, m = 200 kg, h = 0.7 m).',
          solution: [
            'Sol. The force: F_c = m·v²/R = 200 × 100/40 = 500 EXACT N.',
            'Now, the couple: F_c·h = 500 × 0.7 = 350 EXACT N·m.',
            'So, the righting arm: W·h = 200 × 9.81 × 0.7 = 1373.4 EXACT N·m.',
            'Hence the textbook lean: tan θ = v²/(gR) + C_g/(W·h) = 0.254842 + 0.014562 = 0.269404 → θ_textbook = 15.077764°.',
            '∴ F_c·h = 350 EXACT N·m; θ_textbook = 15.077764°.',
          ], answer: 'F_c = 500 EXACT N; F_c·h = 350 EXACT N·m; tan θ = 0.269404 → θ_textbook = 15.077764°.' },
        { q: 'Solve the lean EXACTLY: W·h·sin θ = F_c·h·cos θ + C_g, and state the gap to the textbook answer.',
          solution: [
            'Sol. The equation: 1373.4·sin θ = 350·cos θ + 20.',
            'Now, the engine walks the curve and finds the single crossing: θ_exact = 15.105601°.',
            'So, the textbook small-angle gave 15.077764°.',
            'Hence the gap: 15.105601 − 15.077764 = 0.027837° — the honest price of dropping cos θ.',
            '∴ θ_exact = 15.105601°; gap 0.027837°.',
          ], answer: 'θ_exact = 15.105601°; the textbook 15.077764° under-prices the lean by 0.027837°.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The same corner at v = 20 m·s⁻¹ (R = 40 m): price the new gyro couple and the new textbook lean.',
          solution: [
            'Sol. Kinematics: ωₚ = 20/40 = 0.5 EXACT; ω_w = 20/0.30 = 66.666667 rad·s⁻¹.',
            'Now, the couples: C_wheels = 2 × 0.8 × 66.666667 × 0.5 = 53.333333 N·m; C_engine = 0.4 × 133.333333 × 0.5 = 26.666667 N·m; C_g = 80 EXACT N·m.',
            'So, the centrifugal: F_c = 200 × 400/40 = 2000 N; F_c·h = 1400 N·m; the demand 1400 + 80 = 1480 N·m.',
            'Hence the textbook lean: tan θ = 400/392.4 + 80/1373.4 = 1.019368 + 0.058251 = 1.077619 → θ_textbook = 47.125°.',
            '∴ C_g = 80 EXACT N·m; θ_textbook = 47.125° — double the speed, and the corner stops being gentle.',
          ], answer: 'C_g = 80 EXACT N·m at ωₚ = 0.5 EXACT; F_c·h = 1400 N·m; tan θ = 1.077619 → θ_textbook = 47.125°.' },
        { q: 'Price the 6000 N·m stabilizer ask on BOTH seat-9.2 rotors and verify the wallet ratio.',
          solution: [
            'Sol. The ship rotor: ωₚ = 6000/36492.740264 = 0.164416 rad·s⁻¹.',
            'Now, the aircraft rotor: ωₚ = 6000/3769.911180 = 1.591550 rad·s⁻¹.',
            'So, the ratio: 1.591550/0.164416 = 36492.740264/3769.911180 EXACT — walk ratio = inverted wallet ratio.',
            'Hence the craft: the same ask, two tempers, one division.',
            '∴ 0.164416 vs 1.591550 rad·s⁻¹, ratio EXACTLY the wallet ratio.',
          ], answer: 'Ship: ωₚ = 0.164416 rad·s⁻¹; aircraft: ωₚ = 1.591550 rad·s⁻¹; the ratio is exactly I·ω(ship)/I·ω(aircraft) = 36492.740264/3769.911180.', figures: [{ caption: 'the stabilizer price ledger: the 6000 N·m ask priced on both seat-9.2 wallets, the ratio exact', svg: tomCS2() }] },
        { q: 'A toy uses a disc of m = 4 kg at r = 0.10 m on l = 0.30 m, spun at 1200 rpm. Price I, C and ωₚ.',
          solution: [
            'Sol. Inertia: I = ½·4·0.01 = 0.02 EXACT kg·m².',
            'Now, the ask: C = 4 × 9.81 × 0.30 = 11.772 N·m.',
            'So, the spin: ω = 2π·1200/60 = 125.663706 rad·s⁻¹; wallet I·ω = 2.513274 kg·m²·s⁻¹.',
            'Hence the walk: ωₚ = 11.772/2.513274 = 4.683880 rad·s⁻¹.',
            '∴ I = 0.02 EXACT kg·m²; C = 11.772 N·m; ωₚ = 4.683880 rad·s⁻¹ — a small, twitchy toy.',
          ], answer: 'I = 0.02 EXACT kg·m²; C = 11.772 N·m; ωₚ = 11.772/(0.02 × 125.663706) = 4.683880 rad·s⁻¹.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Two toys share one desk: toy A the register (I = 0.0675, ω = 94.247780, C = 20.601); toy B with I = 0.135 kg·m² (doubled), same spin, same arm. Price both walks and the ratio.',
          solution: [
            'Sol. Toy A: ωₚ = 20.601/6.361725 = 3.238273 rad·s⁻¹.',
            'Now, toy B: wallet 0.135 × 94.247780 = 12.723451 kg·m²·s⁻¹; walk ωₚ = 20.601/12.723451 = 1.619136 rad·s⁻¹.',
            'So, the ratio: 1.619136/3.238273 = 0.5 EXACT — doubled inertia, half the walk.',
            'Hence the desk shows the fat-spin law twice: by speed (the doubling law) and by rim (the forged law) — same inversion either way.',
            '∴ Toy A walks 3.238273; toy B walks 1.619136; ratio 0.5 EXACT.',
          ], answer: 'Toy A: 3.238273 rad·s⁻¹; toy B: 1.619136 rad·s⁻¹; the ratio is exactly 0.5 — the wallet doubled, the walk halved.' },
        { q: 'Essay: a rider flicks the bars briefly at high speed. Explain, with this chapter’s laws and no new numbers, why the SAME gyro couple that whispers in steady corners can shout during the flick.',
          solution: [
            'Sol. The couple is C_g = I·ω·ωₚ: it scales with the rate the spin vector is steered.',
            'Now, in a steady corner the steering is the slow ωₚ = v/R = 0.25 EXACT — a whisper worth 20 EXACT N·m, a 2/37 share.',
            'So, a bar flick steers the front wheel’s spin vector FAST: ωₚ spikes for a fraction of a second.',
            'Hence the same product I·ω·ωₚ spikes with it — the whisper becomes a shout, then fades as the flick ends.',
            '∴ Same law, two timescales: steady corners whisper at v/R, flicks shout at the flick rate — the riders’ countersteering feel is this formula under the hands.',
          ], answer: 'C_g = I·ω·ωₚ scales with the steering rate: steady corners steer at ωₚ = v/R (a 2/37 whisper), a bar flick steers the spin vector fast and the same product briefly shouts — one formula, two timescales.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the chapter as an examiner: state the three seats’ witnesses, the two honesties, and the book’s hand-off.',
          solution: [
            'Sol. Seat 9.1’s witness: the derivation — L steered by δθ bills C = I·ω·ωₚ (register 100.530965 N·m = 32π EXACT), active on the rotor, reactive on the frame, parallel → 0 EXACT.',
            'Now, seat 9.2’s witness: the registers — the ship’s roll-zero law and 5473.911040 N·m stabilizer (1742.4π EXACT), the aircraft’s 2261.946710 N·m, the car’s net −7.5 EXACT N·m with the 4290.5/1595.5 ledger and v_tip 22.147690 m·s⁻¹.',
            'So, seat 9.3’s witness: the prices — the toy’s ωₚ = 3.238273 rad·s⁻¹ with the exact doubling and 9/16 forged laws, the two-wheeler’s 2/37 gyro share and θ_exact = 15.105601°.',
            'Hence the two honesties: the small-precession law (ωₚ/ω = 0.034359 < 0.05) and nutation — the formula prices the mean walk, the wobble rides on top, and honest engineers damp what they cannot compute away.',
            '∴ The chapter closes: a steered vector always bills its couple — C = I·ω·ωₚ — and the bill lands on ships, aircraft, cars, toys and riders alike. The book hands to chapter 10, the vibrations: what happens when the walk is not steady at all.',
          ], answer: '9.1: C = I·ω·ωₚ derived (100.530965 N·m, 32π EXACT). 9.2: the ship/aircraft/car registers (5473.911040, 2261.946710, net −7.5 EXACT; ledger 4290.5/1595.5; v_tip 22.147690). 9.3: the toy at 3.238273 rad·s⁻¹, the 2/37 share, θ_exact = 15.105601°. Honesties: small-precession and nutation. On to chapter 10 — vibrations.' },
      ] },
    ] },
  ],
}



export const chapter9: Chapter = {
  number: 9,
  slug: 'gyroscopic-couple',
  title: 'The Gyroscopic Couple',
  summary:
    'Angular momentum of a spinning body; the gyroscopic couple and precessional motion derived; priced on ships (pitching and rolling), aircraft (turning) and motorcycles and cars in a turn — the effects students meet in GATE numericals; and the stability of four-wheel versus two-wheel vehicles under gyroscopic action.',
  status: 'complete',
  lessons: [lessonTom901, lessonTom902, lessonTom903],
  plannedLessons: [],
}
