import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 8 "Balancing of Rotating and
 * Reciprocating Masses" — COMPLETE (3 of 3), ENG RUN 51.
 *
 * Seat 8.1 'Two-Plane Correction of Rotating Masses' (tom801): ENG RUN 50,
 * orchestrator direct-write on the banked spec (spec-tom801.md) after the
 * swarm wave died empty SEVEN times (the degraded-gateway law).
 * Seat 8.2 'Reciprocating Engines: Primary and Secondary' (tom802): ENG
 * RUN 51, landed WHOLE by the fast-tier swarm seat on the banked spec
 * (spec-tom802.md) — the RUN 51 wave went 1-for-2, this seat first-try.
 * Seat 8.3 'Partial Balancing and the Honest Residue' (tom803): ENG RUN 51,
 * orchestrator direct-write on the banked spec (spec-tom803.md) after the
 * wave's second seat died empty twice across the fast tier (the
 * degraded-gateway law; the RUN 47/48/49/50 direct-write precedent).
 * ALL THREE BORN ELI5 (amendment 17, 2026-12-28): the
 * docs/project/ELI5_PEDAGOGY.md voice carries every seat (tiny sentences,
 * home-first analogies, name-and-gloss, warm coach), with the formal
 * definition anchors ("X is said to be…" + "In five-year-old words: …"
 * glosses) and the Cengage solution staircase kept, and EVERY pin intact.
 * The verify-first ground was banked pre-prose (the pin engine
 * scripts/pin_check_tm8.py — 156/156 GREEN, every witness recomputed
 * from the raw registers at double precision — R1/R2/C1b/C1c/C1d + the
 * seated keys C6) and the master plan docs/research/tm-ch08-wip/
 * TM_CH08_MASTER_PLAN.md committed + pushed (2c401699) before any prose
 * (the bank-first law).
 * Reference ground (reference-scan-first): SOURCE_LOG keys
 * eng-tm-ch08-rotating-masses-ground (Mustansiriya PDF, 46 pp),
 * eng-tm-ch08-reciprocating-ground (VTU EDUSAT unit4/5, 89 pp) and
 * eng-tm-ch08-wiki-engine-balance (live 2026-12-28).
 * THE REGISTERS (ours): R1 — the rotor at N = 600 rpm (ω = 62.831853,
 * ω² = 3947.841760): m₁ = 7 kg @ 0.20 m (1.4 kg·m) @ 0°, plane 0.30 m;
 * m₂ = 8 kg @ 0.10 m (0.8) @ 90°, plane 0.75 m; m₃ = 4 kg @ 0.20 m (0.8)
 * @ 180°, plane 1.20 m; correction planes L (0) / R (1.50 m): static
 * resultant 1.0 EXACT @ 53.130102°, couple about L 0.807217 @ 131.987212°,
 * R correction 0.538145 @ 311.987212° (components (0.36, −0.4) EXACT),
 * L correction 1.04 EXACT @ 202.619865° (components (−0.96, −0.4) EXACT),
 * both polygons close EXACTLY (1e−12); forces 3947.841760 / 4105.755431 /
 * 2124.511154 N; masses 5.2 kg EXACT / 2.690725 kg at 0.20 m; wide-plane
 * variants 1.8 m → 0.448454 / 1.013794 @ 207.431704°, 2.4 m → 0.336341 /
 * 0.991527. R2 — the lever rule: single unbalance 2.0 kg·m @ 90° at
 * 0.60 m of a 1.20 m span → 1.0 EXACT + 1.0 EXACT @ 270°, forces
 * 7895.683521 vs 3947.841760 N. C1b — the witness: two 1.0 kg·m @ 0°/180°
 * in planes 0.5/1.1 m: ΣF = 0 EXACT, couple −0.6 kg·m² EXACT = 2368.705056
 * N·m, bearing reactions 1184.352528 N on 2.0 m. E8 — m = 5 kg
 * reciprocating, r = 0.10 m, l = 0.40 m (n = 4 EXACT), N = 600 rpm
 * (ω = 62.831853, ω² = 3947.841760): primary ceiling F = 1973.920880 N
 * (= 200π²), secondary F/n = 493.480220 N (= 50π²); a_max 493.480220
 * m·s⁻²; 3000 rpm ×25 EXACT → 49348.022005 / 12337.005501 N; n = 3 →
 * 657.973627 / 2631.894507 N, n = 6 → 328.986813 / 2302.907694 N. I4 —
 * the inline-4 at N = 6000 rpm (ω = 628.318531, ω² = 394784.176036),
 * throws 0°/180°/180°/0° (firing 1-3-4-2): primary forces and couples
 * 0 EXACT, secondary forces Σcos 2θ = 4 EXACT = 41800.677463 N through
 * the center, secondary couples 0 EXACT; per-cylinder peaks 35530.575843 /
 * 10450.169366 N. I3 — the inline-3 glance: forces 0 EXACT, primary
 * couple √3 = 1.732051·m·r·ω²·a = 7384.891510 N·m, secondary couple
 * 1881.030486 N·m. B8 — partial balance: c = ½ → the CONSTANT residue
 * F/2 = 986.960440 N (m_B = 2.5 kg @ 0.10 m, m_B·r_B = 0.25 kg·m EXACT),
 * min-max law F·max(c, 1−c) bottoming at ½ (⅓/⅔ → 1315.947253, ¾ →
 * 1480.440660 N), hammer blow 986.960440 N at c = ½. V90 — the 90°
 * V-twin: resultant F·(cos θ, sin θ) CONSTANT 1973.920880 N (verified at
 * 0/30/45/60/90/137°), one counter-mass m_B·r_B = 0.5 kg·m kills the
 * primary, residue the diagonal secondary peak (F/4)·√2 = 697.886420 N.
 * R5 — the radial-5: resultant (n/2)·F = 2.5·F = 4934.802201 N rotating
 * (EXACT at 0/30/45°; bore pieces 1 + 0.095492 + 0.654508 + 0.654508 +
 * 0.095492 = 2.5 EXACT), one counter-mass m_B·r_B = 1.25 kg·m. Lanchester
 * — two counter-rotating shafts at twice engine speed (12000 rpm =
 * 1256.637061 rad·s⁻¹ at N = 6000), each m_b·r_b = m·r/(2n) = 0.013235
 * kg·m (0.264706 kg @ 0.05 m; 0.220588 kg @ 0.06 m, 0.330882 kg @ 0.04 m),
 * cancellation 2·m_b·r_b·(2ω)² = 41800.677463 N EXACT.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is
 * OUR OWN from OUR registers; no book figure or example appears here.
 */

// seat 8.1 (tom801), ENG RUN 50 — theory-of-machines ch.8 'Balancing of Rotating
// and Reciprocating Masses', lesson 'Two-Plane Correction of Rotating Masses'.
// Born ELI5 (amendment 17, 2026-12-28): the voice of docs/project/ELI5_PEDAGOGY.md
// carries the whole seat — tiny sentences, home-first analogies, name-and-gloss,
// warm coach — while every formal anchor and every Cengage solution staircase stays.
// Authored by the orchestrator direct-write on the banked spec (spec-tom801.md)
// after the swarm wave died empty SEVEN times across two tiers (the
// degraded-gateway law; the RUN 47/48/49 direct-write precedent). Every number
// rides scripts/pin_check_tm8.py (156 checks, 0 FAILURES — registers R1, R2,
// C1b, C1c, C1d + the seated keys C6), at engine truth exactly, g = 9.81 m·s⁻².
// REGISTER R1 (the rotor, N = 600 rpm): ω = 62.831853 rad·s⁻¹, ω² = 3947.841760.
//   m₁ = 7 kg @ r₁ = 0.20 m (m·r = 1.4 kg·m) at 0°, plane 0.30 m from L;
//   m₂ = 8 kg @ r₂ = 0.10 m (0.8 kg·m) at 90°, plane 0.75 m;
//   m₃ = 4 kg @ r₃ = 0.20 m (0.8 kg·m) at 180°, plane 1.20 m;
//   correction planes L at 0 m, R at 1.50 m. Static resultant (0.6, 0.8) →
//   1.0 kg·m EXACT at 53.130102°. Couple sum about L (−0.54, 0.60) → 0.807217
//   kg·m² at 131.987212°. R correction 0.538145 kg·m at 311.987212° (components
//   (0.36, −0.4) EXACT); L correction 1.04 kg·m EXACT at 202.619865° (components
//   (−0.96, −0.4) EXACT); both polygons close EXACTLY (1e−12). Forces at 600 rpm:
//   unbalance 3947.841760 N, F_L = 4105.755431 N, F_R = 2124.511154 N,
//   F₁ = 5526.978464 N, F₂ = F₃ = 3158.273408 N. Correction masses at 0.20 m:
//   m_L = 5.2 kg EXACT, m_R = 2.690725 kg. Variants: R at 1.8 m → 0.448454 /
//   1.013794 @ 207.431704°; R at 2.4 m → 0.336341 / 0.991527 (the wide-plane law).
// REGISTER R2 (the lever rule): single unbalance 2.0 kg·m at 90° in a plane
//   0.60 m from L, planes L(0)/R(1.20): corrections 1.0 kg·m EXACT each at 270°.
//   Unbalance force 7895.683521 N; each correction 3947.841760 N at 600 rpm.
// REGISTER C1b (static-vs-dynamic witness): two 1.0 kg·m masses at 0°/180° in
//   planes 0.5 m and 1.1 m (mid 0.8 m): force sum 0 EXACT; couple −0.6 kg·m² EXACT
//   → 2368.705056 N·m at 600 rpm; bearing reactions 1184.352528 N on a 2.0 m span.
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing
// are OURS; no book figure or example appears here.


// ------------------------------------------------------------------
// helper family tomX — palette c409, font f409 (seat 8.1 only)
// ------------------------------------------------------------------
const c409 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#315f5c', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff' }
const f409 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomXSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomXTxt = (x: number, y: number, s: string, size = 13, color = c409.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f409}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomXLine = (x1: number, y1: number, x2: number, y2: number, color = c409.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomXCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c409.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomXDot = (x: number, y: number, color = c409.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomXArrow = (x1: number, y1: number, x2: number, y2: number, color = c409.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomXLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomXHalo = (x: number, y: number, s: string, size = 13, color = c409.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f409}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomXPoly = (pts: [number, number][], color = c409.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomXRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c409.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomXPill = (cx: number, cy: number, s: string, size = 11.5, color = c409.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c409.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f409}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}
const tomXBadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#eef4f2" stroke="${c409.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f409}" font-size="11" fill="${c409.ink}" text-anchor="middle" font-weight="700">${s}</text>`

// ------------------------------------------------------------------
// body figure F1 — the rotor in polar view: three unbalanced masses
// ------------------------------------------------------------------
const tomXF1 = (): string => {
  const g: string[] = []
  g.push(tomXTxt(400, 20, 'THE ROTOR R1 — THREE MASSES, THREE PLANES, ONE SHAFT', 11.5, c409.ink))
  const cx = 330, cy = 250, R = 130
  g.push(tomXCirc(cx, cy, R, 'none', c409.sep, 1.6, '5 5'))
  g.push(tomXCirc(cx, cy, 5, c409.ink))
  g.push(tomXHalo(cx, cy + 38, 'shaft axis', 10.5, c409.mid))
  // the three mass vectors (mr products on one scale: 60 px per kg·m)
  const vec = (mr: number, deg: number): [number, number] => {
    const t = (deg * Math.PI) / 180
    return [mr * 60 * Math.cos(t), mr * 60 * Math.sin(t)]
  }
  const draw = (mr: number, deg: number, color: string, name: string, mrLabel: string, plane: string) => {
    const [dx, dy] = vec(mr, deg)
    const ex = cx + dx, ey = cy - dy
    g.push(tomXArrow(cx, cy, ex, ey, color, 3))
    g.push(tomXDot(ex, ey, color, 5.5))
    const lx = ex + 14 * Math.cos((deg * Math.PI) / 180)
    const ly = ey - 14 * Math.sin((deg * Math.PI) / 180)
    const side = Math.cos((deg * Math.PI) / 180) > 0.01 ? 4 : -4
    const anch = Math.cos((deg * Math.PI) / 180) > 0.01 ? 'start' : 'end'
    g.push(tomXHalo(lx + side, ly - 8, name, 10.5, color, anch))
    g.push(tomXHalo(lx + side, ly + 8, mrLabel, 10.5, color, anch))
    g.push(tomXHalo(lx + side, ly + 22, plane, 10.5, c409.mid, anch))
  }
  draw(1.4, 0, c409.teal, 'm₁ = 7 kg', 'm·r = 1.4 kg·m @ 0°', 'plane 0.30 m from L')
  draw(0.8, 90, c409.amber, 'm₂ = 8 kg', 'm·r = 0.8 kg·m @ 90°', 'plane 0.75 m from L')
  draw(0.8, 180, c409.orange, 'm₃ = 4 kg', 'm·r = 0.8 kg·m @ 180°', 'plane 1.20 m from L')
  // the static resultant
  const [rx, ry] = vec(1.0, 53.130102)
  g.push(tomXArrow(cx, cy, cx + rx, cy - ry, c409.red, 2.4, ))
  g.push(tomXHalo(cx + rx + 6, cy - ry - 6, 'static resultant', 10.5, c409.red, 'start'))
  g.push(tomXHalo(cx + rx + 6, cy - ry + 8, '1.0 EXACT @ 53.130102°', 10.5, c409.red, 'start'))
  g.push(tomXTxt(655, 120, 'the scale: 60 px', 9.5, c409.mid))
  g.push(tomXTxt(655, 134, 'per kg·m', 9.5, c409.mid))
  g.push(tomXTxt(400, 432, 'the polar read: each mass contributes its m·r product as a vector at its own angle', 10, c409.ink))
  g.push(tomXPill(400, 458, 'vectors 1.4 + 0.8i − 0.8 sum to (0.6, 0.8) — the shaft carries an unbalance of 1.0 EXACT', 11))
  return tomXSvg(800, 478, 'The rotor R1 in polar view: three unbalanced masses on one shaft — 1.4 kg·m at 0 degrees in a plane 0.30 m from L, 0.8 kg·m at 90 degrees at 0.75 m, 0.8 kg·m at 180 degrees at 1.20 m — their vectors summing to a static unbalance of 1.0 EXACT kg·m at 53.130102 degrees.', g)
}

// ------------------------------------------------------------------
// body figure F2 — the static-vs-dynamic witness (C1b)
// ------------------------------------------------------------------
const tomXF2 = (): string => {
  const g: string[] = []
  g.push(tomXTxt(400, 20, 'THE WITNESS — STATICALLY BALANCED, DYNAMICALLY NOT', 11.5, c409.ink))
  // shaft side view: planes at 0.5 m (mass A up), 1.1 m (mass B down); mid 0.8; bearings 2.0 m span
  const px = (L: number): number => 130 + L * 330
  const yS = 210
  g.push(tomXRect(px(-0.15), yS - 6, px(1.85) - px(-0.15), 12, c409.panel, c409.mid, 1.4, 5))
  g.push(tomXHalo(px(0.85), yS + 26, 'the shaft (side view)', 9.5, c409.mid))
  // mass A up
  g.push(tomXArrow(px(0.5), yS, px(0.5), yS - 70, c409.teal, 3))
  g.push(tomXDot(px(0.5), yS, c409.teal, 5.5))
  g.push(tomXHalo(px(0.5), yS - 84, 'm·r = 1.0 @ 0° (up)', 9.8, c409.tealInk))
  g.push(tomXHalo(px(0.5), yS - 70, 'plane 0.5 m', 9.5, c409.tealInk))
  // mass B down
  g.push(tomXArrow(px(1.1), yS, px(1.1), yS + 70, c409.amber, 3))
  g.push(tomXDot(px(1.1), yS, c409.amber, 5.5))
  g.push(tomXHalo(px(1.1), yS + 106, 'm·r = 1.0 @ 180° (down)', 9.8, c409.amber))
  g.push(tomXHalo(px(1.1), yS + 76, 'plane 1.1 m', 9.5, c409.amber))
  // bearings
  g.push(tomXRect(px(-0.1) - 14, yS - 26, 20, 52, c409.white, c409.green, 2.2, 4))
  g.push(tomXRect(px(1.9) - 6, yS - 26, 20, 52, c409.white, c409.green, 2.2, 4))
  g.push(tomXArrow(px(-0.1) - 24, yS, px(-0.1) - 6, yS, c409.green, 2.4))
  g.push(tomXArrow(px(1.9) + 24, yS, px(1.9) + 6, yS, c409.green, 2.4))
  g.push(tomXHalo(14, yS - 34, 'reaction 1184.352528 N', 9.5, c409.green, 'start'))
  g.push(tomXHalo(px(1.9) + 29, yS - 34, 'reaction 1184.352528 N', 9.5, c409.green, 'end'))
  g.push(tomXHalo(px(0.9), yS + 132, 'bearings 2.0 m apart — the couple rocks them, the FORCE does not', 10, c409.ink))
  // the couple arrows
  g.push(tomXArrow(px(0.5), yS - 96, px(1.1), yS + 96, c409.red, 2))
  g.push(tomXHalo(px(0.9), 52, 'the couple: −0.6 kg·m² EXACT about the mid-plane', 10, c409.red))
  g.push(tomXHalo(px(0.9), 70, 'at 600 rpm it wrenches the bearings: 2368.705056 N·m', 10, c409.red))
  g.push(tomXPill(400, 404, 'ΣF = 0 EXACT (static PASS) yet ΣM = −0.6 kg·m² (dynamic FAIL) — the spinning seesaw', 11))
  return tomXSvg(800, 428, 'The static-versus-dynamic witness: two equal unbalances of 1.0 kg·m point opposite ways in planes 0.5 m and 1.1 m — the forces cancel exactly so the rotor is statically balanced, but the couple of minus 0.6 kg·m squared exact about the mid-plane wrenches the two bearings with reactions of 1184.352528 newtons on a 2.0 m span, worth 2368.705056 newton-metres at 600 rpm.', g)
}

// ------------------------------------------------------------------
// body figure F3 — the force polygon (single-plane static craft)
// ------------------------------------------------------------------
const tomXF3 = (): string => {
  const g: string[] = []
  g.push(tomXTxt(400, 20, 'THE FORCE POLYGON — THE STATIC CORRECTION', 11.5, c409.ink))
  const x0 = 150, y0 = 330, k = 150
  const pt = (x: number, y: number): [number, number] => [x0 + x * k, y0 - y * k]
  // vectors head-to-tail: 1.4 @ 0°, 0.8 @ 90°, 0.8 @ 180°
  const A = pt(0, 0), B = pt(1.4, 0), C = pt(1.4, 0.8), D = pt(0.6, 0.8)
  g.push(tomXArrow(A[0], A[1], B[0], B[1], c409.teal, 3))
  g.push(tomXArrow(B[0], B[1], C[0], C[1], c409.amber, 3))
  g.push(tomXArrow(C[0], C[1], D[0], D[1], c409.orange, 3))
  g.push(tomXArrow(D[0], D[1], A[0], A[1], c409.red, 2.6))
  const lbl = (p: [number, number], dx: number, dy: number, s1: string, s2: string, color: string, anchor = 'middle') => {
    g.push(tomXHalo(p[0] + dx, p[1] + dy, s1, 9.8, color, anchor))
    if (s2) g.push(tomXHalo(p[0] + dx, p[1] + dy + 13, s2, 9.5, color, anchor))
  }
  lbl(A, -8, 20, 'start', '', c409.mid)
  lbl([(A[0] + B[0]) / 2, A[1]], 0, 22, '1.4 kg·m @ 0° (m₁)', '', c409.teal)
  lbl([(B[0] + C[0]) / 2 + 6, (B[1] + C[1]) / 2], 10, 0, '0.8 @ 90° (m₂)', '', c409.amber, 'start')
  lbl(C, 16, -12, '0.8 @ 180° (m₃)', '', c409.orange, 'start')
  lbl([(D[0] + A[0]) / 2, (D[1] + A[1]) / 2], -10, 4, 'the correction: 1.0 EXACT', '', c409.red, 'end')
  lbl([(D[0] + A[0]) / 2, (D[1] + A[1]) / 2], -10, 18, '@ 233.130102°', '', c409.red, 'end')
  g.push(tomXDot(D[0], D[1], c409.ink, 4))
  lbl(D, 12, -6, 'resultant (0.6, 0.8)', '1.0 EXACT @ 53.130102°', c409.ink, 'start')
  g.push(tomXPill(430, 96, 'three vectors head-to-tail leave a gap of 1.0 EXACT — the correction fills it, pointing the OTHER way', 11))
  g.push(tomXHalo(430, 420, 'at 600 rpm the correction carries 3947.841760 N — the polygon closes, the bearing force dies', 10, c409.ink))
  return tomXSvg(800, 444, 'The force polygon for the rotor: the three unbalance vectors 1.4 at 0 degrees, 0.8 at 90 degrees and 0.8 at 180 degrees drawn head-to-tail leave a resultant of 1.0 EXACT kg·m at 53.130102 degrees; the closing correction vector of the same size pointing the opposite way at 233.130102 degrees seals the polygon and carries 3947.841760 newtons at 600 rpm.', g)
}

// ------------------------------------------------------------------
// body figure F4 — the couple polygon about plane L
// ------------------------------------------------------------------
const tomXF4 = (): string => {
  const g: string[] = []
  g.push(tomXTxt(400, 20, 'THE COUPLE POLYGON ABOUT PLANE L', 11.5, c409.ink))
  const x0 = 150, y0 = 330, k = 110
  const pt = (x: number, y: number): [number, number] => [x0 + x * k, y0 - y * k]
  // couple vectors: 0.42 @ 0°, 0.60 @ 90°, 0.96 @ 180° (kg·m²), drawn head-to-tail
  const A = pt(0, 0), B = pt(0.42, 0), C = pt(0.42, 0.60), D = pt(-0.54, 0.60)
  g.push(tomXArrow(A[0], A[1], B[0], B[1], c409.teal, 3))
  g.push(tomXArrow(B[0], B[1], C[0], C[1], c409.amber, 3))
  g.push(tomXArrow(C[0], C[1], D[0], D[1], c409.orange, 3))
  g.push(tomXArrow(D[0], D[1], A[0], A[1], c409.red, 2.6))
  g.push(tomXHalo((A[0] + B[0]) / 2, A[1] + 20, '0.42 @ 0° (m₁ × 0.30 m)', 9.5, c409.teal))
  g.push(tomXHalo((B[0] + C[0]) / 2 + 8, (B[1] + C[1]) / 2, '0.60 @ 90° (m₂ × 0.75 m)', 9.5, c409.amber, 'start'))
  g.push(tomXHalo((C[0] + D[0]) / 2, (C[1] + D[1]) / 2 - 12, '0.96 @ 180° (m₃ × 1.20 m)', 9.5, c409.orange))
  g.push(tomXHalo((D[0] + A[0]) / 2 - 10, (D[1] + A[1]) / 2 + 2, 'closing couple', 9.5, c409.red, 'end'))
  g.push(tomXHalo((D[0] + A[0]) / 2 - 10, (D[1] + A[1]) / 2 + 16, '0.807217 @ 311.987212°', 9.5, c409.red, 'end'))
  g.push(tomXDot(D[0], D[1], c409.ink, 4))
  g.push(tomXHalo(560, 270, 'the unbalance couple:', 9.8, c409.ink, 'start'))
  g.push(tomXHalo(560, 284, '0.807217 kg·m² @ 131.987212°', 9.8, c409.ink, 'start'))
  g.push(tomXHalo(430, 420, 'each mass buys its couple as force × arm: m·r·L — the FAR plane pays the BIGGEST arm', 10, c409.ink))
  g.push(tomXPill(430, 96, 'the couple ledger (−0.54, 0.60) needs a closing vector of 0.807217 kg·m² — at the R plane that prices 0.538145 kg·m', 11))
  return tomXSvg(800, 444, 'The couple polygon about the reference plane L: the three couple vectors 0.42 at 0 degrees, 0.60 at 90 degrees and 0.96 at 180 degrees — each an m·r product times its arm — leave an unbalance couple of 0.807217 kilogram-metre-squared at 131.987212 degrees; the closing vector drawn at the R correction plane prices 0.538145 kg·m.', g)
}

// ------------------------------------------------------------------
// body figure F5 — the assembled rotor: both corrections seated
// ------------------------------------------------------------------
const tomXF5 = (): string => {
  const g: string[] = []
  g.push(tomXTxt(400, 20, 'THE TWO-PLANE FIT — CORRECTIONS SEATED, SHAFT QUIET', 11.5, c409.ink))
  const px = (L: number): number => 110 + L * 400
  const yS = 240
  g.push(tomXRect(px(-0.1), yS - 6, px(1.6) - px(-0.1), 12, c409.panel, c409.mid, 1.4, 5))
  // disturbance planes
  const mark = (L: number, color: string, top: string, mid2: string, up: boolean) => {
    g.push(tomXLine(px(L), yS - 34, px(L), yS + 34, color, 1.6, '4 3'))
    if (up) {
      g.push(tomXArrow(px(L), yS, px(L), yS - 58, color, 2.6))
      g.push(tomXHalo(px(L), yS - 72, top, 9.5, color))
      g.push(tomXHalo(px(L), yS - 58 + 14, mid2, 9.5, color))
    } else {
      g.push(tomXArrow(px(L), yS, px(L), yS + 58, color, 2.6))
      g.push(tomXHalo(px(L), yS + 78, top, 9.5, color))
      g.push(tomXHalo(px(L), yS + 92, mid2, 9.5, color))
    }
  }
  mark(0.30, c409.teal, 'm₁ 1.4 @ 0°', 'plane 0.30', true)
  mark(0.75, c409.amber, 'm₂ 0.8 @ 90°', 'plane 0.75', true)
  mark(1.20, c409.orange, 'm₃ 0.8 @ 180°', 'plane 1.20', false)
  // correction planes
  g.push(tomXRect(px(0) - 16, yS - 30, 32, 60, c409.white, c409.red, 2.4, 4))
  g.push(tomXHalo(px(0), yS - 44, 'PLANE L', 10, c409.red, 'middle'))
  g.push(tomXHalo(px(0), yS + 48, 'm_L·r_L = 1.04 EXACT', 9.5, c409.red))
  g.push(tomXHalo(px(0), yS + 62, '@ 202.619865° (5.2 kg @ 0.20 m)', 9.5, c409.red))
  g.push(tomXRect(px(1.5) - 16, yS - 30, 32, 60, c409.white, c409.green, 2.4, 4))
  g.push(tomXHalo(px(1.5), yS - 44, 'PLANE R', 10, c409.green, 'middle'))
  g.push(tomXHalo(px(1.5), yS + 48, 'm_R·r_R = 0.538145', 9.5, c409.green))
  g.push(tomXHalo(px(1.5), yS + 62, '@ 311.987212° (2.690725 kg @ 0.20 m)', 9.5, c409.green))
  g.push(tomXHalo(px(0.75), yS + 130, 'L closes the FORCE polygon (1.04 EXACT) · R closes the COUPLE polygon (0.538145)', 10, c409.ink))
  g.push(tomXHalo(px(0.75), yS + 148, 'forces at 600 rpm: 4105.755431 N + 2124.511154 N against 3947.841760 N — all three vanish', 10, c409.mid))
  g.push(tomXPill(400, 404, 'two planes, two polygons, both closed EXACTLY — the shaft runs quiet at every speed', 11))
  return tomXSvg(800, 428, 'The assembled rotor with both corrections seated: the disturbance planes carry 1.4 at 0 degrees, 0.8 at 90 degrees and 0.8 at 180 degrees; plane L at the left end holds the correction 1.04 EXACT kg·m at 202.619865 degrees (5.2 kg at 0.20 m) and plane R at 1.50 m holds 0.538145 kg·m at 311.987212 degrees (2.690725 kg at 0.20 m); both polygons close exactly and the shaft runs quiet.', g)
}

// ------------------------------------------------------------------
// body figure F6 — the lever rule (single unbalance between planes)
// ------------------------------------------------------------------
const tomXF6 = (): string => {
  const g: string[] = []
  g.push(tomXTxt(400, 20, 'THE LEVER RULE — ONE UNBALANCE, TWO SHARES', 11.5, c409.ink))
  const px = (L: number): number => 130 + L * 400
  const yS = 230
  g.push(tomXRect(px(-0.08), yS - 6, px(1.28) - px(-0.08), 12, c409.panel, c409.mid, 1.4, 5))
  // the unbalance up at 0.60 m
  g.push(tomXArrow(px(0.6), yS, px(0.6), yS - 74, c409.teal, 3.2))
  g.push(tomXDot(px(0.6), yS, c409.teal, 5.5))
  g.push(tomXHalo(px(0.6), yS - 90, 'the unbalance: 2.0 kg·m @ 90°', 10, c409.teal))
  g.push(tomXHalo(px(0.6), yS - 76, 'in a plane 0.60 m from L', 9.5, c409.teal))
  // corrections down
  g.push(tomXArrow(px(0), yS, px(0), yS + 62, c409.red, 3))
  g.push(tomXHalo(px(0) + 8, yS + 84, 'L: 1.0 EXACT @ 270°', 9.8, c409.red, 'start'))
  g.push(tomXArrow(px(1.2), yS, px(1.2), yS + 62, c409.red, 3))
  g.push(tomXHalo(px(1.2) - 8, yS + 84, 'R: 1.0 EXACT @ 270°', 9.8, c409.red, 'end'))
  // the see-saw split marks
  g.push(tomXHalo(px(0.3), yS + 30, 'share = arm ratio:', 9.5, c409.mid))
  g.push(tomXHalo(px(0.3), yS + 44, '0.60/1.20 = ½ each', 9.5, c409.mid))
  g.push(tomXHalo(px(0.6), yS + 128, 'both corrections point the SAME way — opposite the unbalance — and split it by the lever rule', 10, c409.ink))
  g.push(tomXHalo(px(0.6), yS + 146, 'forces at 600 rpm: 7895.683521 N unbalance against 3947.841760 N + 3947.841760 N', 10, c409.mid))
  g.push(tomXPill(400, 404, 'a see-saw with one heavy kid: the two supports share the load exactly as their distances demand — 1.0 / 1.0 EXACT', 11))
  return tomXSvg(800, 428, 'The lever rule: a single unbalance of 2.0 kg·m at 90 degrees sits in a plane 0.60 m from L between correction planes 1.20 m apart; the two corrections share it by the arm ratio, each 1.0 EXACT kg·m pointing at 270 degrees, so 7895.683521 newtons of unbalance meet 3947.841760 plus 3947.841760 newtons of correction at 600 rpm.', g)
}

// ------------------------------------------------------------------
// solution figure S1 — the closing force polygon WITH both corrections
// ------------------------------------------------------------------
const tomXS1 = (): string => {
  const g: string[] = []
  g.push(tomXTxt(400, 20, 'S1 — THE FULL POLYGON: FIVE VECTORS, ZERO GAP', 11.5, c409.ink))
  const x0 = 130, y0 = 320, k = 120
  const pt = (x: number, y: number): [number, number] => [x0 + x * k, y0 - y * k]
  // walk: 1.4 @0 -> 0.8 @90 -> 0.8 @180 -> R 0.538145 @311.987212 -> L 1.04 @202.619865 -> close
  const w = (mr: number, deg: number): [number, number] => [mr * Math.cos((deg * Math.PI) / 180), mr * Math.sin((deg * Math.PI) / 180)]
  const P0 = pt(0, 0)
  const P1 = pt(1.4, 0)
  const P2 = pt(1.4, 0.8)
  const P3 = pt(0.6, 0.8)
  const s4 = w(0.538145, 311.987212)
  const P4 = pt(0.6 + s4[0], 0.8 + s4[1])
  const s5 = w(1.04, 202.619865)
  const P5 = pt(0.6 + s4[0] + s5[0], 0.8 + s4[1] + s5[1])
  g.push(tomXArrow(P0[0], P0[1], P1[0], P1[1], c409.teal, 3))
  g.push(tomXArrow(P1[0], P1[1], P2[0], P2[1], c409.amber, 3))
  g.push(tomXArrow(P2[0], P2[1], P3[0], P3[1], c409.orange, 3))
  g.push(tomXArrow(P3[0], P3[1], P4[0], P4[1], c409.green, 2.8))
  g.push(tomXArrow(P4[0], P4[1], P5[0], P5[1], c409.red, 2.8))
  const dot = (p: [number, number]) => g.push(tomXDot(p[0], p[1], c409.ink, 3.5))
  ;[P0, P1, P2, P3, P4, P5].forEach(dot)
  g.push(tomXHalo((P0[0] + P1[0]) / 2, P0[1] + 18, '1.4 @ 0°', 9.5, c409.teal))
  g.push(tomXHalo((P1[0] + P2[0]) / 2 + 8, (P1[1] + P2[1]) / 2, '0.8 @ 90°', 9.5, c409.amber, 'start'))
  g.push(tomXHalo((P2[0] + P3[0]) / 2, (P2[1] + P3[1]) / 2 - 10, '0.8 @ 180°', 9.5, c409.orange))
  g.push(tomXHalo((P3[0] + P4[0]) / 2 + 10, (P3[1] + P4[1]) / 2, 'R: 0.538145', 9.5, c409.green, 'start'))
  g.push(tomXHalo((P3[0] + P4[0]) / 2 + 10, (P3[1] + P4[1]) / 2 + 13, '@ 311.987212°', 9.5, c409.green, 'start'))
  g.push(tomXHalo((P4[0] + P5[0]) / 2 - 6, (P4[1] + P5[1]) / 2 - 8, 'L: 1.04 EXACT', 9.5, c409.red, 'end'))
  g.push(tomXHalo((P4[0] + P5[0]) / 2 - 6, (P4[1] + P5[1]) / 2 + 6, '@ 202.619865°', 9.5, c409.red, 'end'))
  g.push(tomXHalo(430, 414, 'the walk ends where it began — ΣF = 0 to 1e−12: the force polygon closes EXACTLY', 10, c409.ink))
  g.push(tomXPill(430, 90, 'three unbalances + two corrections = five vectors, one sealed pentagon-walk, zero residual', 11))
  return tomXSvg(800, 438, 'Solution figure: the complete force walk for the corrected rotor — 1.4 at 0 degrees, 0.8 at 90 degrees, 0.8 at 180 degrees, the R correction 0.538145 at 311.987212 degrees and the L correction 1.04 EXACT at 202.619865 degrees — ends exactly where it began, the force polygon closing to 1e-12 with zero residual unbalance.', g)
}

// ------------------------------------------------------------------
// solution figure S2 — the wide-plane law: corrections shrink as planes widen
// ------------------------------------------------------------------
const tomXS2 = (): string => {
  const g: string[] = []
  g.push(tomXTxt(400, 20, 'S2 — THE WIDE-PLANE LAW: LONGER ARM, LIGHTER HAMMER', 11.5, c409.ink))
  const x0 = 130, x1 = 700, y0 = 340, yT = 80
  const px = (L: number): number => x0 + ((L - 1.4) * (x1 - x0)) / 1.1
  const py = (v: number): number => y0 - (v / 1.15) * (y0 - yT)
  for (const v of [0.4, 0.6, 0.8, 1.0]) {
    g.push(tomXLine(x0 - 6, py(v), x1, py(v), c409.sep, 1, '3 4'))
    g.push(tomXHalo(x0 - 10, py(v) - 5, v.toFixed(1), 9.5, c409.mid, 'end'))
  }
  for (const L of [1.5, 1.8, 2.4]) {
    g.push(tomXLine(px(L), y0, px(L), y0 + 4, c409.sep, 1.3))
    g.push(tomXHalo(px(L), y0 + 16, `${L} m`, 9.5, c409.mid))
  }
  g.push(tomXHalo(420, y0 + 34, 'distance from L to the R correction plane', 10, c409.mid))
  // m_R·r_R curve: 0.538145, 0.448454, 0.336341
  g.push(tomXPoly([[px(1.5), py(0.538145)], [px(1.8), py(0.448454)], [px(2.4), py(0.336341)]], c409.green, 2.8))
  for (const [L, v] of [[1.5, 0.538145], [1.8, 0.448454], [2.4, 0.336341]] as [number, number][]) {
    g.push(tomXDot(px(L), py(v), c409.green, 4.5))
    g.push(tomXHalo(px(L), py(v) - 12, v.toFixed(6), 9.5, c409.green))
  }
  g.push(tomXHalo(560, 96, 'm_R·r_R (the R correction)', 9.8, c409.green, 'start'))
  // m_L·r_L curve: 1.04, 1.013794, 0.991527
  g.push(tomXPoly([[px(1.5), py(1.04)], [px(1.8), py(1.013794)], [px(2.4), py(0.991527)]], c409.amber, 2.8))
  for (const [L, v] of [[1.5, 1.04], [1.8, 1.013794], [2.4, 0.991527]] as [number, number][]) {
    g.push(tomXDot(px(L), py(v), c409.amber, 4.5))
    g.push(tomXHalo(px(L), py(v) + 18, v.toFixed(6), 9.5, c409.amber))
  }
  g.push(tomXHalo(445, 150, 'm_L·r_L (the L correction)', 9.8, c409.amber, 'start'))
  g.push(tomXArrow(px(2.05), py(0.62), px(2.3), py(0.45), c409.orange, 2))
  g.push(tomXHalo(430, 408, 'widen the planes and BOTH corrections shrink — the polygons still close EXACTLY at every width', 10, c409.ink))
  g.push(tomXPill(420, 62, '1.5 m → 0.538145 / 1.04 EXACT · 1.8 m → 0.448454 / 1.013794 · 2.4 m → 0.336341 / 0.991527', 11))
  return tomXSvg(800, 432, 'Solution figure: the wide-plane law — as the R correction plane moves from 1.5 to 1.8 to 2.4 metres the needed corrections shrink from 0.538145 and 1.04 EXACT to 0.448454 and 1.013794 to 0.336341 and 0.991527 kg·m, both polygons closing exactly at every width: a longer arm buys a lighter hammer.', g)
}

export const lessonTom801: Lesson = {
  id: 'tom-two-plane-correction',
  number: '8.1',
  title: 'Two-Plane Correction of Rotating Masses',
  concepts: [
    'static balance',
    'dynamic balance',
    'the force polygon',
    'the couple polygon',
    'the reference plane',
    'two-plane correction',
    'the lever rule',
    'the wide-plane law',
  ],
  objectives: [
    'tell static from dynamic unbalance and price each with our witness numbers',
    'close the force polygon and seat the static correction of 1.0 EXACT',
    'run the two-plane craft: couple polygon first at the far plane, force polygon second',
    'split a single unbalance by the lever rule and choose correction planes by the wide-plane law',
  ],
  prerequisites: ['tom-sensitiveness-stability-hunting'],
  sources: [
    'eng-tm-ch08-rotating-masses-ground',
    'eng-tm-ch08-reciprocating-ground',
    'gate-2026-me-syllabus',
  ],
  blocks: [
    { kind: 'para', text: 'Here is a bicycle wheel with a coin taped to the rim. Spin it slowly. It wobbles a little. Spin it fast. The whole fork shakes in your hands. Nothing is broken. The wheel is simply carrying a weight that does not share the center. Every spinning machine lives with this: fans, wheels, rotors, grinding discs. The shake is the machine telling you its center of mass is off the axis. This seat teaches the craft of MAKING THE SHAKE LEAVE. We add correction masses in chosen planes so the spin’s own forces cancel themselves. Seat 7.3 taught you to read a governor’s quality from one diagram. This seat has the same shape: one idea, a few drawings, everything priced. The idea is a polygon. Draw every unbalance as a vector. Close the polygon with corrections. When the polygon shuts, the shaft runs quiet. And there is a second polygon hiding behind the first — the couple polygon — and needing BOTH is exactly why one correction plane is never enough. Every number below is pinned in our register scripts/pin_check_tm8.py. Our rotor spins at N = 600 rpm. That gives ω = 62.831853 rad·s⁻¹ and ω² = 3947.841760. Keep those two numbers handy. They turn every kg·m into newtons at the end.' },
    { kind: 'figure', caption: 'fig 8.1.1 — the rotor R1 in polar view: three unbalanced masses (1.4 kg·m at 0°, 0.8 kg·m at 90°, 0.8 kg·m at 180°) in three planes (0.30 m, 0.75 m, 1.20 m from L); their vectors sum to a static unbalance of 1.0 EXACT kg·m at 53.130102°.', svg: tomXF1() },
    { kind: 'heading', text: 'Static and dynamic unbalance' },
    { kind: 'para', text: 'Start with the simplest possible complaint. A single mass m at radius r spins. It wants to fly outward with force m·ω²·r. At our 600 rpm that is m·r × 3947.841760 newtons. One number captures the whole mischief: the product m·r, mass times radius, in kg·m. Our rotor carries three such passengers. Passenger one: m₁ = 7 kg at r₁ = 0.20 m, so m₁·r₁ = 1.4 kg·m, pointing at 0°, sitting in a plane 0.30 m from the left end L. Passenger two: m₂ = 8 kg at r₂ = 0.10 m, so 0.8 kg·m at 90°, plane 0.75 m. Passenger three: m₃ = 4 kg at r₃ = 0.20 m, so 0.8 kg·m at 180°, plane 1.20 m. Fig 8.1.1 draws them on one circle. A rotor is said to be statically balanced if the sum of these m·r vectors is zero — the center of mass sits exactly on the spin axis. In five-year-old words: a see-saw with equal kids on both ends. Balanced means it does not lean. Let us check ours.' },
    { kind: 'para', text: 'Add the vectors. Passenger one walks 1.4 to the right. Passenger two walks 0.8 up. Passenger three walks 0.8 left. The total: 1.4 − 0.8 = 0.6 to the right, and 0.8 up. So the sum is the vector (0.6, 0.8). Its size is √(0.6² + 0.8²) = √(0.36 + 0.64) = 1.0 EXACT. Can you guess its direction? The 3-4-5 triangle hides in (0.6, 0.8), so the angle is 53.130102°. Our rotor is NOT statically balanced. It carries a leftover of exactly 1.0 kg·m. At 600 rpm that leftover pushes outward with 3947.841760 N — a four-kilonewton hand shaking the bearings once per revolution. One correction mass of m·r = 1.0 kg·m placed at 233.130102° (the opposite direction) would close this polygon and kill the push. That is the static craft, and it is genuinely that small.' },
    { kind: 'para', text: 'But hold on — static balance is the EASY exam question. Here is the trap. Take two EQUAL unbalances, 1.0 kg·m each, pointing exactly opposite: one at 0°, one at 180°. The vector sum is 1.0 − 1.0 = 0 EXACT. Statically perfect. The see-saw does not lean. Now put them in DIFFERENT planes: our witness sits one at plane 0.5 m and one at plane 1.1 m along the shaft. Spin it. The two forces are equal and opposite but they act at DIFFERENT places — so together they form a COUPLE, a pure twisting pair. The witness’s couple about its mid-plane (0.8 m) is 1.0 × (0.5 − 0.8) − 1.0 × (1.1 − 0.8)·(−1)… let us do it cleanly: each force arm is 0.3 m, so the couple is 1.0 × 0.3 + 1.0 × 0.3 = 0.6 kg·m² EXACT of twist. A rotor is said to be dynamically balanced if BOTH the sum of forces AND the sum of moments is zero. Our witness fails the second test with a couple of −0.6 kg·m² EXACT. In five-year-old words: static balance means the wobble is gone; dynamic balance means the wobble AND the twist are gone.' },
    { kind: 'figure', caption: 'fig 8.1.2 — the witness: two 1.0 kg·m unbalances opposite (0°/180°) in planes 0.5 m and 1.1 m — statically perfect (ΣF = 0 EXACT), dynamically a spinning seesaw (couple −0.6 kg·m² EXACT = 2368.705056 N·m at 600 rpm), rocking its bearings with reactions of 1184.352528 N on the 2.0 m span.', svg: tomXF2() },
    { kind: 'para', text: 'Price the witness’s mischief in real units. The couple 0.6 kg·m² times ω² = 3947.841760 becomes 2368.705056 N·m of twisting moment at 600 rpm. That twist must be absorbed by the bearings — and a couple between bearings 2.0 m apart splits into a push-pull pair: 2368.705056 / 2.0 = 1184.352528 N, one bearing pushed one way, the other the opposite way, trading places every half turn. Nothing breaks today. But the bearings live their whole life being shaken by a force the static ledger swore did not exist. This is why the exam — and the machine shop — always asks for the SECOND condition. A rotor is said to be dynamically balanced if the net dynamic force is zero AND the net couple due to the dynamic forces is zero. Both polygons must close. And now you can guess why this seat is called TWO-plane: one correction mass lives in one plane, so it can contribute ONE force and ONE moment arm. Two planes give the craft two hands — one to kill the force, one to kill the twist.' },
    { kind: 'callout', tone: 'definition', title: 'Static vs dynamic balance, formally and in five-year-old words', text: 'A rotor is said to be statically balanced if the vector sum of the m·r products of its masses is zero — the center of mass lies on the axis of rotation. A rotor is said to be dynamically balanced if, in addition, the vector sum of the couples m·r·L about any reference plane is zero — together the two conditions are dynamic balance. In five-year-old words: static balance means the see-saw does not lean. Dynamic balance means it does not lean AND it does not spin-twist. A balanced see-saw whose kids sit at different distances still twists the pole as it turns — that twist is the dynamic unbalance.' },
    { kind: 'heading', text: 'The force polygon' },
    { kind: 'para', text: 'Now run the static craft on our real rotor, properly. The tool is the force polygon: draw each m·r vector head-to-tail at its own angle, and the gap left at the end is the unbalance. Walk it on fig 8.1.3. Start at the origin. m₁ walks 1.4 right (0°). m₂ walks 0.8 up (90°). m₃ walks 0.8 left (180°). You land at (0.6, 0.8) — the resultant we already priced: 1.0 EXACT kg·m at 53.130102°. The correction is the vector that closes the walk: same size, opposite direction, so 1.0 kg·m EXACT at 53.130102° + 180° = 233.130102°. Draw it dashed from the landing point back to the start. The polygon shuts. The static ledger is clean.' },
    { kind: 'figure', caption: 'fig 8.1.3 — the force polygon: the three unbalance vectors head-to-tail leave a resultant of 1.0 EXACT kg·m at 53.130102°; the closing correction of 1.0 EXACT at 233.130102° seals the walk — at 600 rpm it carries 3947.841760 N.', svg: tomXF3() },
    { kind: 'para', text: 'Feel the size of what one mass just absorbed. At 600 rpm, ω² = 3947.841760, so the correction carries F = 1.0 × 3947.841760 = 3947.841760 N of rotating pull — roughly the weight of a small motorcycle, whirling once per revolution, forever. Its own individual passengers carry: m₁ alone 1.4 × 3947.841760 = 5526.978464 N, and each of the 0.8 kg·m pair 3158.273408 N. The polygon arithmetic is small; the forces behind it are not. That is the whole charm of the m·r ledger — you do vector addition in kilogram-metres on paper, and the same closure would take kilonewtons of fought-out force on the machine.' },
    { kind: 'heading', text: 'Why one plane cannot do both jobs' },
    { kind: 'para', text: 'Now the honest complication. Our rotor ALSO carries a couple ledger. Each mass buys a couple as force-times-arm: m·r·L, where L is the distance from some reference plane. Choose plane L (the left end) as the reference. m₁: 1.4 × 0.30 = 0.42 kg·m² at 0°. m₂: 0.8 × 0.75 = 0.60 kg·m² at 90°. m₃: 0.8 × 1.20 = 0.96 kg·m² at 180°. Add them: (0.42 − 0.96, 0.60) = (−0.54, 0.60). Size √(0.2916 + 0.36) = √0.6516 = 0.807217 kg·m². Direction 131.987212°. Fig 8.1.4 draws this second polygon — same trick, new currency: the couple polygon, drawn in kg·m².' },
    { kind: 'figure', caption: 'fig 8.1.4 — the couple polygon about plane L: the vectors 0.42 @ 0°, 0.60 @ 90° and 0.96 @ 180° (each m·r × its arm) leave an unbalance couple of 0.807217 kg·m² at 131.987212°; the closing vector at the R plane prices 0.538145 kg·m.', svg: tomXF4() },
    { kind: 'para', text: 'Now try to kill BOTH ledgers with ONE correction mass in ONE plane. Place it at the R plane, 1.50 m from L. To close the couple polygon it must carry m·r = 0.807217/1.50 = 0.538145 kg·m at 311.987212°. To close the force polygon it must carry 1.0 EXACT kg·m at 233.130102°. Look at those two job descriptions. Different size: 0.538145 against 1.0. Different angle: 311.987212° against 233.130102°. One mass cannot be two sizes at once, and it cannot point two ways at once. The single-plane craft fails — not because your arithmetic is weak, but because one plane has one force AND one moment arm, and we owe the world one closure of each with DIFFERENT numbers. The fix is not harder math. It is simply a second hand: put TWO correction masses in TWO planes, and let one close the couple while both together close the force.' },
    { kind: 'heading', text: 'The two-plane craft' },
    { kind: 'para', text: 'Here is the recipe, and the order matters. Step one — the COUPLE polygon first, closed at the FAR correction plane. Why far first? Because the near plane (L, our reference) contributes zero couple about itself — an arm of zero pays nothing. So the ENTIRE couple correction must come from the far plane R. The closing vector needs 0.807217 kg·m² at 311.987212°; at arm 1.50 m that prices m_R·r_R = 0.807217/1.50 = 0.538145 kg·m at the same angle 311.987212°. In components it is exactly (0.36, −0.4) — both EXACT, because the couple ledger’s (−0.54, 0.60) divided by 1.5 gives (0.36, −0.4). Step two — the FORCE polygon now closes with everything on the table. The unbalances sum to (0.6, 0.8); the R correction adds (0.36, −0.4); the leftover is (0.96, 0.4), so plane L must carry −(0.96, 0.4) = (−0.96, −0.4). Its size: √(0.9216 + 0.16) = 1.04 EXACT. Its angle: 202.619865°. And notice — the L plane CAN deliver this, because the force polygon does not care which plane a force lives in, only its size and angle.' },
    { kind: 'para', text: 'Check the closure honestly — the engine does it at machine precision. Force polygon: (0.6, 0.8) + (0.36, −0.4) + (−0.96, −0.4) = (0, 0) EXACT to 1e−12. Couple polygon: 0.538145 × 1.50 = 0.807217 against the unbalance couple 0.807217 — closes EXACTLY. Both shut. Convert to real iron: put both corrections at radius 0.20 m and the masses are m_L = 1.04/0.20 = 5.2 kg EXACT and m_R = 0.538145/0.20 = 2.690725 kg. At 600 rpm the L correction carries 1.04 × 3947.841760 = 4105.755431 N and the R correction 0.538145 × 3947.841760 = 2124.511154 N — and together with the unbalance’s own 3947.841760 N resultant they cancel to nothing. Fig 8.1.5 shows the fitted rotor. Three passengers, two corrections, one quiet shaft.' },
    { kind: 'figure', caption: 'fig 8.1.5 — the two-plane fit: plane L carries m_L·r_L = 1.04 EXACT kg·m at 202.619865° (5.2 kg at 0.20 m), plane R carries 0.538145 kg·m at 311.987212° (2.690725 kg at 0.20 m); both polygons close EXACTLY and the shaft runs quiet at every speed.', svg: tomXF5() },
    { kind: 'callout', tone: 'theorem', title: 'The reference-plane recipe', text: 'Choose two correction planes (outside the disturbance planes when you can). Take moments about the NEAR plane. Close the COUPLE polygon first — its closing vector, divided by the far plane’s arm, is the far correction. Then close the FORCE polygon with every vector aboard — its closing vector is the near correction. In five-year-old words: pay the twist first, with the far hand, because the near hand cannot reach the twist at all; then pay the push with both hands together. Couple polygon first, force polygon second — the order is the recipe.' },
    { kind: 'heading', text: 'The lever rule' },
    { kind: 'para', text: 'One special case deserves its own heading, because it is the exam’s favorite and the mind’s easiest. Suppose there is exactly ONE unbalance, and it sits BETWEEN your two correction planes. Then the whole problem turns into a see-saw. Our lever-rule register: a single unbalance of m·r = 2.0 kg·m at 90° sits in a plane 0.60 m from L, with correction planes L (0 m) and R (1.20 m). The two corrections must (a) sum with the unbalance to zero force and (b) sum with it to zero couple about either plane. Because the unbalance pushes one way, both corrections push the OPPOSITE way — 270° — and their sizes split by the arm ratio, exactly like two supports under one heavy kid: m_R·r_R = 2.0 × 0.60/1.20 = 1.0 EXACT and m_L·r_L = 2.0 × (1.20 − 0.60)/1.20 = 1.0 EXACT. Equal shares — because the unbalance sits exactly halfway. Both at 270°, both 1.0 kg·m EXACT, fig 8.1.6 draws it.' },
    { kind: 'figure', caption: 'fig 8.1.6 — the lever rule: a single 2.0 kg·m unbalance at 90° in a plane 0.60 m from L, between planes 1.20 m apart, splits into two corrections of 1.0 EXACT kg·m each at 270° — the see-saw share by arm ratio; forces 7895.683521 N against 3947.841760 N + 3947.841760 N at 600 rpm.', svg: tomXF6() },
    { kind: 'para', text: 'Verify it both ways, because the lever rule is just the two polygons wearing one coat. Forces: 2.0 up minus 1.0 down minus 1.0 down = 0 EXACT. Couples about L: 2.0 × 0.60 = 1.2 up-arm, corrected by 1.0 × 1.20 = 1.2 down-arm — closes EXACTLY (the L correction sits at arm zero). At 600 rpm the unbalance carries 2.0 × 3947.841760 = 7895.683521 N and each correction 3947.841760 N. Move the unbalance off-center — say 0.9 m along a 1.2 m span — and the shares follow the arms: nearer support carries more, exactly as a see-saw promises. The general law: m_R·r_R = (m·r)·L_u/L_R and m_L·r_L = (m·r)·(L_R − L_u)/L_R, both at 180° from the unbalance. One line each. Two EXACT answers. That is why examiners love it.' },
    { kind: 'heading', text: 'The wide-plane law' },
    { kind: 'para', text: 'One design question remains, and it is the kind examiners hide in L4: WHERE do you put the two correction planes? Watch the couple ledger answer. The far plane must close 0.807217 kg·m² of couple — and its needed m·r is that couple DIVIDED by its arm. Arm 1.50 m: 0.538145 kg·m. Arm 1.80 m: 0.807217/1.80 = 0.448454 kg·m (components (0.3, −0.333333)), and the L correction recomputes to 1.013794 kg·m at 207.431704°. Arm 2.40 m: 0.336341 and 0.991527. Both corrections SHRINK as the planes spread. The polygons close EXACTLY at every width — the engine checks all three. So the design law is: wider correction planes buy smaller correction masses. A longer arm is a lighter hammer.' },
    { kind: 'para', text: 'So why not always spread the planes to the shaft’s ends and call it done? Because engineering never gives a free lunch. Wide planes mean a LONGER rotor or corrections hung at overhangs — more shaft, more weight, more whirling to worry about in chapter 10, and correction masses far out where access and balance-drift both live. Narrow planes mean heavier correction masses closer to the bearings. The honest design sits between: planes placed where iron can actually be added, wide enough that the corrections stay manageable. Our register’s 1.50 m arm holding 0.538145 and 1.04 EXACT is exactly such a middle choice. Fig S2 in the exercises draws the whole trade — three widths, six numbers, one law. When you meet a design question, answer with this sentence: wider planes shrink BOTH corrections, and the polygons close EXACTLY at any width — then price the specific widths the question names.' },
    { kind: 'terms', items: [
      { term: 'static balance', def: 'the vector sum of all m·r products is zero — the center of mass on the spin axis. Our witness passes it (ΣF = 0 EXACT) while still shaking its bearings; passing static alone proves almost nothing at speed.' },
      { term: 'dynamic balance', def: 'static balance PLUS the vector sum of all couples m·r·L about any reference plane is zero. Our witness fails it with −0.6 kg·m² EXACT (2368.705056 N·m at 600 rpm, bearing reactions 1184.352528 N on a 2.0 m span); the corrected R1 rotor passes both, polygons closed to 1e−12.' },
      { term: 'the force polygon', def: 'the unbalance vectors m·r drawn head-to-tail at their own angles; the gap that remains is the static unbalance. R1’s three vectors leave 1.0 EXACT kg·m at 53.130102° (components (0.6, 0.8) — the 3-4-5 triangle), closed by a correction of 1.0 EXACT at 233.130102° carrying 3947.841760 N at 600 rpm.' },
      { term: 'the couple polygon', def: 'the same trick in couple currency: each mass contributes m·r·L at its own angle, L measured from a reference plane. About L: (−0.54, 0.60) → 0.807217 kg·m² at 131.987212°, closed at the R plane by 0.538145 kg·m (components (0.36, −0.4) EXACT).' },
      { term: 'the reference plane', def: 'the plane about which moments are taken — choose the NEAR correction plane so its own arm is zero and the whole couple correction lands on the far plane. That choice is what makes the recipe one-pass: couple polygon first, force polygon second.' },
      { term: 'two-plane correction', def: 'the craft that kills both ledgers at once: the far plane closes the couple (m_R·r_R = 0.538145 kg·m at 311.987212° for R1), the near plane closes the force (m_L·r_L = 1.04 EXACT kg·m at 202.619865°, components (−0.96, −0.4) EXACT). One plane cannot do both — its two job descriptions disagree in size AND angle (0.538145 ≠ 1.0, 311.987212° ≠ 233.130102°).' },
      { term: 'the lever rule', def: 'for a single unbalance BETWEEN the two planes: m_R·r_R = (m·r)·L_u/L_R and m_L·r_L = (m·r)·(L_R − L_u)/L_R, both opposite the unbalance. Our register: 2.0 kg·m at 0.60 m of a 1.20 m span splits 1.0/1.0 EXACT at 270° — 7895.683521 N met by 3947.841760 N twice at 600 rpm.' },
      { term: 'the wide-plane law', def: 'wider correction planes shrink BOTH corrections: R at 1.5 m needs 0.538145/1.04 EXACT; at 1.8 m, 0.448454/1.013794 (L at 207.431704°); at 2.4 m, 0.336341/0.991527 — polygons closing EXACTLY at every width. A longer arm buys a lighter hammer; the cost is a longer, heavier rotor.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 8.1', items: [
      { q: 'The rotor R1’s three unbalance vectors sum to (0.6, 0.8) in kg·m. Its static unbalance is:', options: ['0.8 kg·m — the bigger component', '1.4 kg·m — m₁ alone, the biggest passenger', '2.2 kg·m — all three m·r products added as plain numbers', '0.2 kg·m — the difference 1.4 − 0.8 − 0.8', '1.0 EXACT kg·m at 53.130102° — the size and angle of (0.6, 0.8)'], answer: 4, explain: 'The resultant of (0.6, 0.8) is √(0.36 + 0.64) = 1.0 EXACT, and its angle is atan2(0.8, 0.6) = 53.130102° — the 3-4-5 triangle in vector form. Option A quotes the bigger component, not the resultant; option B forgets m₂ and m₃ entirely; option C adds magnitudes without directions — vectors do not obey plain addition; option D subtracts magnitudes, which is the same mistake with a minus sign.' },
      { q: 'The witness carries two EQUAL 1.0 kg·m unbalances opposite (0°/180°) in planes 0.5 m and 1.1 m. Its balance state is:', options: ['fully balanced — equal and opposite means done', 'statically AND dynamically balanced — the angles cancel everything', 'dynamically balanced only — couples can cancel without forces', 'statically balanced only — ΣF = 0 EXACT but the couple −0.6 kg·m² EXACT remains', 'unbalanced in every sense — ΣF = 1.0 kg·m'], answer: 3, explain: 'The force polygon closes exactly (1.0 − 1.0 = 0 EXACT), so the witness is statically balanced — but the two forces act 0.6 m apart in different planes, forming a couple of 0.6 kg·m² EXACT (−0.6 about the mid-plane), which at 600 rpm is 2368.705056 N·m rocking the bearings with 1184.352528 N reactions. Option A is the trap the seat exists to catch; option C is backwards — couples cannot cancel a net force; option E mis-adds the vectors, ignoring the 180° opposition.' },
      { q: 'In the two-plane craft, WHICH polygon closes first, and at which plane?', options: ['the couple polygon first, closed entirely by the FAR plane, because the near plane has zero arm about itself', 'the force polygon first, at the near plane', 'the couple polygon first, at the near plane — it is the reference', 'either order — the two polygons are independent', 'both simultaneously — one mass closes both ledgers'], answer: 0, explain: 'Moments are taken about the NEAR correction plane, so that plane contributes zero couple about itself — the entire couple closure must come from the far plane, which prices m·r = couple/arm (0.807217/1.50 = 0.538145 for R1). Only then does the force polygon close with both corrections available, giving the near plane its share (1.04 EXACT). Option C confuses the reference for the closer; option B inverts the recipe; option D forgets that the L plane’s correction depends on the R correction already chosen; option E is the single-plane fallacy the seat disproved with 0.538145 ≠ 1.0.' },
      { q: 'The L correction for rotor R1 comes out as:', options: ['1.04 EXACT kg·m at 202.619865° — components (−0.96, −0.4), closing the force polygon after R is seated', '0.538145 kg·m at 311.987212° — that is the R correction', '1.0 EXACT kg·m at 233.130102° — the single-plane static answer', '0.807217 kg·m² at 131.987212° — that is the unbalance couple', '2.690725 kg — the R correction’s mass, not the L product'], answer: 0, explain: 'After the R correction (0.36, −0.4) joins the unbalance (0.6, 0.8), the leftover is (0.96, 0.4), so plane L must carry −(0.96, 0.4) = (−0.96, −0.4): size √(0.9216 + 0.16) = 1.04 EXACT at 202.619865°. Option B quotes the far-plane correction; option C quotes the one-plane answer that ignores the couple; option D is a couple magnitude in kg·m², not a mass product; option E confuses the m·r product with the physical mass (2.690725 kg at r = 0.20 m).' },
      { q: 'A single unbalance of 2.0 kg·m sits 0.60 m from L between correction planes 1.20 m apart. The lever rule gives:', options: ['2.0 and 0.0 — the near plane takes everything', '0.5 and 1.5 — the FAR plane takes the bigger share for a mid-span load', '1.0 EXACT and 1.0 EXACT, both at 270° — the see-saw split for a mid-span load', '1.0 each at 90° — same direction as the unbalance', '0.6 and 1.4 — the arms themselves as shares'], answer: 2, explain: 'The shares follow the arm ratio: m_R·r_R = 2.0 × 0.60/1.20 = 1.0 EXACT and m_L·r_L = 2.0 × 0.60/1.20 = 1.0 EXACT — equal, because the unbalance sits exactly halfway; both point OPPOSITE the unbalance (270° against 90°) so the polygons close. Option A forgets the far plane’s role in the force polygon; option B is the see-saw read backwards — the nearer support carries MORE, and a mid-span load splits evenly; option D points the corrections WITH the unbalance, tripling the force; option E confuses the lever’s arm distances with the mass shares.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 8.1', sets: [
      { level: 'L1', questions: [
        { q: 'Price the static unbalance of rotor R1 from its components (0.6, 0.8) kg·m: give the magnitude, the angle, and the force it represents at N = 600 rpm.',
          solution: [
            'Sol. The magnitude of a vector (x, y) is √(x² + y²); the angle is atan2(y, x).',
            'Now, the size is √(0.6² + 0.8²) = √(0.36 + 0.64) = √1.0 = 1.0 EXACT kg·m.',
            'So, the angle is atan2(0.8, 0.6) = 53.130102° — the 3-4-5 triangle, vector edition.',
            'At 600 rpm, ω² = 3947.841760, so the force is 1.0 × 3947.841760 = 3947.841760 N.',
            'Hence the correction that kills it is 1.0 EXACT kg·m at 233.130102°.',
            '∴ Static unbalance: 1.0 EXACT kg·m at 53.130102°, a 3947.841760 N rotating push at 600 rpm.',
          ], answer: '1.0 EXACT kg·m at 53.130102° — 3947.841760 N at 600 rpm; the correction points the opposite way at 233.130102°.' },
        { q: 'Two new passengers join a rotor: 9 kg at radius 0.15 m and 5 kg at radius 0.12 m. Convert each to an m·r product and state which carries the bigger rotating push at the same speed.',
          solution: [
            'Sol. The m·r product prices every rotating unbalance: multiply mass by radius.',
            'Now, the first: 9 × 0.15 = 1.35 kg·m.',
            'The second: 5 × 0.12 = 0.6 kg·m.',
            'So, the 9 kg passenger carries the bigger push — 1.35 against 0.6 — even though its radius is smaller.',
            'Hence the lesson: the product, never the mass alone, decides; a small mass on a long arm can out-pull a big mass on a short one.',
            '∴ 1.35 kg·m against 0.6 kg·m — the 9 kg passenger wins by 2.25×.',
          ], answer: '1.35 kg·m and 0.6 kg·m — the 9 kg at 0.15 m passenger carries the bigger push (2.25× the other).' },
        { q: 'The witness (two 1.0 kg·m unbalances opposite in planes 0.5 m and 1.1 m) passes the static test and fails the dynamic one. Show both: the force sum, the couple about the mid-plane, the couple’s moment at 600 rpm, and the bearing reactions on a 2.0 m span.',
          solution: [
            'Sol. Static ledger: the vectors are 1.0 at 0° and 1.0 at 180° — sum (1.0 − 1.0, 0) = (0, 0) EXACT.',
            'Now, dynamic ledger: about the mid-plane (0.5 + 1.1)/2 = 0.8 m, the arms are 0.5 − 0.8 = −0.3 m and 1.1 − 0.8 = +0.3 m.',
            'So, the couple is 1.0 × (−0.3) + (−1.0) × (0.3)·(sign carried by the 180° direction) = −0.6 kg·m² EXACT — the two forces act 0.6 m apart as a pure twist.',
            'At 600 rpm the moment is 0.6 × 3947.841760 = 2368.705056 N·m.',
            'Hence the bearings 2.0 m apart absorb it as a push-pull pair: 2368.705056/2.0 = 1184.352528 N each, trading direction every half turn.',
            '∴ ΣF = 0 EXACT (static PASS), couple −0.6 kg·m² EXACT (dynamic FAIL) = 2368.705056 N·m, reactions 1184.352528 N.',
          ], answer: 'ΣF = 0 EXACT but the couple is −0.6 kg·m² EXACT = 2368.705056 N·m at 600 rpm, rocking the 2.0 m bearings at 1184.352528 N each — statically fine, dynamically not.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Run the first step of the two-plane craft on rotor R1: from the couple ledger 0.807217 kg·m² at 131.987212° about L, price the R-plane correction (R at 1.50 m) — magnitude, angle, and components.',
          solution: [
            'Sol. The far plane closes the couple polygon entirely: its needed couple is the closing vector, divided by its arm gives its m·r.',
            'Now, the closing couple vector is −(−0.54, 0.60) = (0.54, −0.60) kg·m², magnitude 0.807217 at 131.987212° + 180° = 311.987212°.',
            'So, m_R·r_R = 0.807217/1.50 = 0.538145 kg·m at 311.987212°.',
            'In components: (0.54, −0.60)/1.5 = (0.36, −0.4) — both EXACT, the cleanest fingerprint of the whole register.',
            'Hence the R correction is seated: 0.538145 kg·m at 311.987212°, ready for the force polygon.',
            '∴ m_R·r_R = 0.538145 kg·m at 311.987212° — components (0.36, −0.4) EXACT.',
          ], answer: '0.538145 kg·m at 311.987212° (components (0.36, −0.4) EXACT) — the far plane closes the couple polygon first.' },
        { q: 'Complete the craft: with the R correction (0.36, −0.4) aboard, close the FORCE polygon at plane L. Give the components, the magnitude, the angle — and the physical mass at radius 0.20 m.',
          solution: [
            'Sol. The force ledger after R joins: unbalance (0.6, 0.8) + correction (0.36, −0.4) = (0.96, 0.4).',
            'Now, plane L must carry the negative: (−0.96, −0.4) kg·m.',
            'So, its magnitude is √(0.9216 + 0.16) = √1.0816 = 1.04 EXACT — yes, 1.04² = 1.0816 exactly.',
            'The angle: atan2(−0.4, −0.96) = 180° + 22.619865° = 202.619865°.',
            'At radius 0.20 m the physical mass is 1.04/0.20 = 5.2 kg EXACT; at 600 rpm it carries 1.04 × 3947.841760 = 4105.755431 N.',
            '∴ m_L·r_L = 1.04 EXACT kg·m at 202.619865° — 5.2 kg at 0.20 m, 4105.755431 N at 600 rpm.',
          ], answer: 'm_L·r_L = 1.04 EXACT kg·m at 202.619865° (components (−0.96, −0.4) EXACT) — 5.2 kg at 0.20 m radius, carrying 4105.755431 N.',
          figures: [{ caption: 'the L2 closing: the full five-vector walk with both corrections — 1.4 @ 0°, 0.8 @ 90°, 0.8 @ 180°, R 0.538145 @ 311.987212°, L 1.04 EXACT @ 202.619865° — ending where it began, ΣF = 0 to 1e−12', svg: tomXS1() }] },
        { q: 'Convert the two corrections to forces at 600 rpm and check the closure in force language: F_L = 4105.755431 N at 202.619865°, F_R = 2124.511154 N at 311.987212°, against the unbalance resultant 3947.841760 N at 53.130102°.',
          solution: [
            'Sol. Every m·r product turns into a force by ω²: F = (m·r)·ω².',
            'Now, the unbalance: 1.0 EXACT × 3947.841760 = 3947.841760 N at 53.130102°.',
            'The L correction: 1.04 EXACT × 3947.841760 = 4105.755431 N at 202.619865°.',
            'The R correction: 0.538145 × 3947.841760 = 2124.511154 N at 311.987212°.',
            'So, convert all three to components: unbalance (2368.705056, 3158.273408); L (−3806.830782, −1559.146617); R (1412.125726, −1581.126791).',
            'Hence the sums: 2368.705056 − 3806.830782 + 1412.125726 ≈ −0.0 and 3158.273408 − 1559.146617 − 1581.126791 ≈ 0.0 — the same EXACT closure, now in newtons.',
            '∴ The three rotating forces cancel: the shaft feels nothing at any speed (the m·r ledger guarantees it — ω² rides inside every term).',
          ], answer: 'F_L 4105.755431 N + F_R 2124.511154 N cancel the unbalance’s 3947.841760 N exactly in components — the closure holds in force language at every speed.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Prove the single-plane fallacy with numbers: why can ONE correction mass at the R plane (1.50 m) not serve both ledgers of rotor R1?',
          solution: [
            'Sol. Write the two job descriptions a single R-plane mass would have to fill.',
            'Now, the couple job: close 0.807217 kg·m² at 131.987212° → m·r = 0.807217/1.50 = 0.538145 at 311.987212°.',
            'The force job: close 1.0 EXACT kg·m at 53.130102° → m·r = 1.0 EXACT at 233.130102°.',
            'So, the jobs disagree in SIZE (0.538145 against 1.0) and in ANGLE (311.987212° against 233.130102°).',
            'Hence one mass cannot fill both — it is one vector, and the two ledgers need two different vectors.',
            '∴ The single-plane craft fails by arithmetic, not by effort: 0.538145 ≠ 1.0 EXACT and 311.987212° ≠ 233.130102° — hence TWO planes.',
          ], answer: 'The couple job wants 0.538145 kg·m at 311.987212°; the force job wants 1.0 EXACT kg·m at 233.130102° — different size and angle, so one plane cannot serve both.' },
        { q: 'Apply the lever rule: a single unbalance of 2.0 kg·m at 90° sits in a plane 0.60 m from L, with correction planes L (0 m) and R (1.20 m). Give both corrections and verify both polygons close.',
          solution: [
            'Sol. The lever rule prices the see-saw: m_R·r_R = (m·r)·L_u/L_R, m_L·r_L = (m·r)·(L_R − L_u)/L_R, both opposite the unbalance.',
            'Now, m_R·r_R = 2.0 × 0.60/1.20 = 1.0 EXACT at 270°.',
            'And m_L·r_L = 2.0 × 0.60/1.20 = 1.0 EXACT at 270° — equal shares, because 0.60 m is exactly half the span.',
            'Force check: 2.0 − 1.0 − 1.0 = 0 EXACT.',
            'Couple check about L: 2.0 × 0.60 − 1.0 × 1.20 − 1.0 × 0 = 1.2 − 1.2 = 0 EXACT.',
            '∴ Both corrections 1.0 EXACT kg·m at 270°; both polygons close EXACTLY — the see-saw, balanced.',
          ], answer: '1.0 EXACT and 1.0 EXACT kg·m, both at 270° — force and couple polygons both close EXACTLY (2.0 = 1.0 + 1.0; 1.2 = 1.2).' },
        { q: 'The witness runs at 1200 rpm instead of 600 rpm. Re-price its couple moment and its bearing reactions on the 2.0 m span, and say what changed and what did not.',
          solution: [
            'Sol. Every force quantity scales with ω²; every m·r and m·r·L ledger does not.',
            'Now, at 1200 rpm ω doubles, so ω² quadruples: the couple becomes 0.6 × 4 × 3947.841760·(600-rpm basis)… cleanly: 2368.705056 × 4 = 9474.820225 N·m.',
            'The bearing reactions: 9474.820225/2.0 = 4737.410113 N each.',
            'So, the geometrical ledgers are untouched: still 1.0 − 1.0 = 0 EXACT of force, still −0.6 kg·m² EXACT of couple in kg·m².',
            'Hence the danger quadrupled with the square of speed — the same reason secondaries rule at high rpm in seat 8.2.',
            '∴ Couple 9474.820225 N·m, reactions 4737.410113 N at 1200 rpm — the m·r² law: ×2 speed, ×4 pain.',
          ], answer: 'Couple 9474.820225 N·m and reactions 4737.410113 N at 1200 rpm (×4 on ω²); the kg·m² ledgers unchanged — speed squares the pain, geometry stays honest.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Design variant: move the R correction plane out to 1.80 m. Re-price BOTH corrections for rotor R1 and check the polygons still close.',
          solution: [
            'Sol. The couple ledger does not move; only its arm does: m_R·r_R = 0.807217/1.80.',
            'Now, m_R·r_R = 0.448454 kg·m at 311.987212° — components (0.3, −0.333333).',
            'The force ledger: unbalance (0.6, 0.8) + R (0.3, −0.333333) = (0.9, 0.466667), so L carries (−0.9, −0.466667).',
            'So, m_L·r_L = √(0.81 + 0.217778) = √1.027778 = 1.013794 kg·m at 180° + 27.431704° = 207.431704°.',
            'Closure: (0.6, 0.8) + (0.3, −0.333333) + (−0.9, −0.466667) = (0, 0) EXACT; couple: 0.448454 × 1.80 = 0.807217 against 0.807217 — EXACT.',
            '∴ R: 0.448454 @ 311.987212°; L: 1.013794 @ 207.431704° — polygons close EXACTLY at the new width.',
          ], answer: 'm_R·r_R = 0.448454 at 311.987212°, m_L·r_L = 1.013794 at 207.431704° — both polygons close EXACTLY at the 1.80 m width.',
          figures: [{ caption: 'the L4 variants: corrections vs R-plane width — 1.5 m → 0.538145/1.04 EXACT, 1.8 m → 0.448454/1.013794, 2.4 m → 0.336341/0.991527 — the wide-plane law drawn', svg: tomXS2() }] },
        { q: 'Push the same design to R at 2.40 m and read the wide-plane law off the three widths you now own.',
          solution: [
            'Sol. Same recipe, new arm: m_R·r_R = 0.807217/2.40 = 0.336341 kg·m at 311.987212° — components (0.225, −0.25).',
            'Now, the force ledger: (0.6, 0.8) + (0.225, −0.25) = (0.825, 0.55), so L carries (−0.825, −0.55): magnitude √(0.680625 + 0.3025) = √0.983125 = 0.991527 kg·m.',
            'So, the three widths read: 1.50 m → 0.538145 and 1.04 EXACT; 1.80 m → 0.448454 and 1.013794; 2.40 m → 0.336341 and 0.991527.',
            'Hence the law: BOTH corrections shrink as the planes widen — the R correction is proportional to 1/arm, and the L correction follows the force closure.',
            'The honest cost: wider planes mean a longer or overhung rotor — more iron, more whirling risk (ch.10), harder access for the balance masses.',
            '∴ 0.336341 / 0.991527 at 2.40 m — wider planes, lighter hammers, polygons EXACT at every width.',
          ], answer: 'At 2.40 m: m_R·r_R = 0.336341, m_L·r_L = 0.991527 — both corrections shrank again; the wide-plane law holds with EXACT closures at all three widths.' },
        { q: 'A single unbalance of 3.0 kg·m at 45° sits in a plane 0.75 m from L, with correction planes L (0 m) and R (1.50 m). Split it by the lever rule.',
          solution: [
            'Sol. Lever rule: m_R·r_R = (m·r)·L_u/L_R and m_L·r_L = (m·r)·(L_R − L_u)/L_R, both at 180° from the unbalance.',
            'Now, m_R·r_R = 3.0 × 0.75/1.50 = 1.5 EXACT at 45° + 180° = 225°.',
            'And m_L·r_L = 3.0 × 0.75/1.50 = 1.5 EXACT at 225° — again equal, the unbalance sits mid-span.',
            'Force check: 3.0 − 1.5 − 1.5 = 0 EXACT. Couple check about L: 3.0 × 0.75 − 1.5 × 1.50 = 2.25 − 2.25 = 0 EXACT.',
            'Hence mid-span loads ALWAYS split evenly — the arms are equal, so the see-saw shares equally.',
            '∴ 1.5 EXACT and 1.5 EXACT kg·m at 225° — both polygons close EXACTLY.',
          ], answer: '1.5 EXACT kg·m each at 225° — the mid-span load splits evenly, both polygons closing EXACTLY (3.0 = 1.5 + 1.5; 2.25 = 2.25).' },
      ] },
      { level: 'L5', questions: [
        { q: 'Design essay: where would you place the two correction planes for a given rotor, and why? Ground every claim in the numbers you now own (0.538145/1.04 EXACT, 0.448454/1.013794, 0.336341/0.991527).',
          figures: [{ caption: 'the design trade drawn: the two correction curves falling as the R plane widens — the longer arm is the lighter hammer, at the price of a longer rotor', svg: tomXS2() }],
          solution: [
            'Sol. The design variables are the plane positions; the design law is the wide-plane trade.',
            'Now, WIDE planes shrink the corrections: 0.538145 → 0.448454 → 0.336341 for the R mass as the arm grows 1.5 → 1.8 → 2.4 m.',
            'Wide planes also pull the corrections away from the bearings — the shake each mass must fight is felt most WHERE it acts, so distant corrections buy calm bearings too.',
            'But wide planes cost a longer or overhung shaft: more iron, more weight, and (chapter 10 preview) a lower first whirling speed.',
            'So, the honest placement: as wide as the MACHINE allows — end-caps, flanges, existing webs — not as wide as the mathematics dreams.',
            'Hence the answer template: name the two planes, price both corrections at that width, verify the closures EXACT, then defend the width in machine terms.',
            '∴ Planes at the real iron’s ends; corrections priced by the couple-first recipe; the polygons close EXACTLY at any honest width.',
          ], answer: 'Place the planes at the widest REAL iron (end-caps/flanges); corrections shrink with width (0.538145 → 0.448454 → 0.336341), the polygons close EXACTLY everywhere, and the width is paid in shaft length and whirling margin — the wide-plane trade, chosen on purpose.' },
        { q: 'The shaft now spins at 1200 rpm. Re-price the unbalance resultant FORCE of rotor R1 (the m·r ledgers unchanged) and explain why the polygon CLOSURES do not move with speed.',
          solution: [
            'Sol. Forces ride ω²; ledgers ride geometry.',
            'Now, at 1200 rpm ω² quadruples: the unbalance resultant is 1.0 EXACT × 4 × 3947.841760 = 15791.367042 N.',
            'The corrections grow identically: F_L = 4105.755431 × 4 = 16423.021725 N, F_R = 2124.511154 × 4 = 8498.044615 N.',
            'So, every force quadrupled TOGETHER — the closure 3947.841760 + (−4105.755431) + (−2124.511154)·(with its partners) = 0 quadruples to the same zero.',
            'Hence the polygons live in kg·m and kg·m² — geometry, speed-free; the forces live in N — speed-squared.',
            '∴ Unbalance force 15791.367042 N at 1200 rpm; closures unmoved (EXACT) — balance done in m·r stays balanced at EVERY speed.',
          ], answer: 'The unbalance resultant grows ×4 to 15791.367042 N at 1200 rpm, the corrections grow ×4 with it, and the EXACT closures never move — m·r balance is speed-free; ω² cancels inside every closed polygon.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the seat as an examiner: state the two-plane recipe with every pinned number of rotor R1, the lever rule’s EXACT split, the wide-plane law’s three widths — and hand the chapter to seat 8.2.',
          solution: [
            'Sol. The recipe: moments about the NEAR plane; couple polygon first at the FAR plane; force polygon second with everything aboard.',
            'Now, R1’s numbers: static resultant 1.0 EXACT kg·m at 53.130102° (components (0.6, 0.8)); couple ledger 0.807217 kg·m² at 131.987212° (components (−0.54, 0.60)).',
            'The corrections: R 0.538145 kg·m at 311.987212° (components (0.36, −0.4) EXACT, = 2.690725 kg at 0.20 m); L 1.04 EXACT kg·m at 202.619865° (components (−0.96, −0.4) EXACT, = 5.2 kg at 0.20 m); forces 4105.755431 N + 2124.511154 N against 3947.841760 N at 600 rpm — all cancel.',
            'The lever rule: 2.0 kg·m mid-span of 1.20 m splits 1.0/1.0 EXACT at 270°; the wide-plane law: 0.538145/1.04 EXACT → 0.448454/1.013794 → 0.336341/0.991527 as R walks 1.5 → 1.8 → 2.4 m.',
            'Hence the seat’s one sentence: two planes, two polygons, both closed EXACTLY — the spin’s own forces cancel before any bearing ever feels them.',
            'The hand-off: but the PISTON will not hold still for polygons — it stops and reverses twice a turn, and its forces come at crank speed AND double speed. Seat 8.2 prices that push.',
            '∴ Two planes closed the rotating ledger; 8.2 opens the reciprocating ledger — primary and secondary, one line of stroke, two frequencies.',
          ], answer: 'The recipe delivered R1’s EXACT closures (1.04 @ 202.619865° + 0.538145 @ 311.987212° vs 1.0 @ 53.130102° + 0.807217 @ 131.987212°), the lever rule’s 1.0/1.0 EXACT, the wide-plane law’s three widths — and the piston’s two-frequency push rides 8.2 next.' },
      ] },
    ] },
  ],
}


// seat 8.2 (tom802), ENG RUN 51 — theory-of-machines ch.8 'Balancing of Rotating
// and Reciprocating Masses', lesson 'Reciprocating Engines: Primary and Secondary'.
// Born ELI5 (amendment 17): tiny sentences, one idea each, home-first analogies
// BEFORE every technical name (a swing pushed twice per turn; a trampoline;
// a jack-in-the-box; the washing-machine drum thump), name-and-gloss bolding at
// first use, warm coach voice — with the Cengage anchors kept: formal callouts
// open with the official sentence and gain an 'In five-year-old words' line
// inside the same box; exercise solutions keep the Sol./Now,/So,/Hence/∴
// staircase, unnumbered. Authored by the seat-8.2 swarm author from the banked
// spec (spec-tom802.md). Every number rides scripts/pin_check_tm8.py at 6 dp
// exactly, at engine truth, g = 9.81 m·s⁻² wherever weight appears.
// REGISTER E8 (the one-cylinder engine, N = 600 rpm): m = 5 kg reciprocating,
//   r = 0.10 m, l = 0.40 m, n = l/r = 4 EXACT, ω = 62.831853 rad·s⁻¹,
//   ω² = 3947.841760, r·ω² = 394.784176 m·s⁻².
//   Primary ceiling F = m·r·ω² = 1973.920880 N (= 200π²); F_P(θ) = F·cos θ.
//   Secondary ceiling F/n = 493.480220 N (= 50π²); F_S(θ) = (F/4)·cos 2θ.
//   Samples: θ = 0° → F_P 1973.920880, F_S +493.480220, total 2467.401100 N;
//   θ = 60° → 986.960440 / −246.740110; θ = 90° → 0 / −493.480220;
//   θ = 45° → 1395.772840 / 0.
//   Piston acceleration a = r·ω²(cos θ + cos 2θ/n); a_max = 493.480220 m·s⁻²
//   at θ = 0, which is (F_P + F_S)/m EXACT.
//   Speed law: 3000 rpm (ω = 314.159265, ω² ×25 EXACT) → F_P max 49348.022005 N,
//   F_S max 12337.005501 N. Obliquity variants: n = 3 → F_S max 657.973627 N,
//   total at 0° 2631.894507 N; n = 6 → F_S max 328.986813 N, total 2302.907694 N.
// REGISTER I4 (the inline-4, N = 6000 rpm): 4 cylinders, spacing a = 0.12 m,
//   m = 2 kg per cylinder, r = 0.045 m (m·r = 0.09 EXACT), n = 3.4,
//   ω = 628.318531 rad·s⁻¹, ω² = 394784.176036. Crank throws 0°/180°/180°/0°
//   (firing order 1-3-4-2), arms 0/1a/2a/3a. Primary forces Σcos θ = 0 EXACT;
//   primary couples 0 EXACT; secondary forces Σcos 2θ = 4 EXACT — per-cylinder
//   primary peak 35530.575843 N, secondary per cylinder 10450.169366 N, total
//   secondary shaking 41800.677463 N through the center; secondary couples
//   about the center 0 EXACT.
// REGISTER I3 (the inline-3, exercise seat): throws 0°/120°/240°, equal masses,
//   arms 0/1a/2a: primary forces 0 EXACT; secondary forces 0 EXACT; primary
//   couple √3 = 1.732051 × m·r·ω²·a (7384.891510 N·m at the I4 numbers);
//   secondary couple about the center −1.5 × m·r·(ω²/n)·a units
//   (1881.030486 N·m physical).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every
// drawing are OURS; no book figure or example appears here.


// ------------------------------------------------------------------
// helper family tomY — palette c410, font f410 (seat 8.2 only)
// ------------------------------------------------------------------
const c410 = { ink: '#1f2937', mid: '#6b7280', teal: '#0e7490', tealInk: '#155e75', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff' }
const f410 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomYSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomYTxt = (x: number, y: number, s: string, size = 13, color = c410.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f410}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomYLine = (x1: number, y1: number, x2: number, y2: number, color = c410.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomYCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c410.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomYDot = (x: number, y: number, color = c410.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomYArrow = (x1: number, y1: number, x2: number, y2: number, color = c410.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomYLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomYHalo = (x: number, y: number, s: string, size = 13, color = c410.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f410}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomYPoly = (pts: [number, number][], color = c410.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomYRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c410.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomYPill = (cx: number, cy: number, s: string, size = 11.5, color = c410.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c410.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f410}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}
const tomYBadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#eef4f2" stroke="${c410.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f410}" font-size="11" fill="${c410.ink}" text-anchor="middle" font-weight="700">${s}</text>`

// ------------------------------------------------------------------
// body figure F1 — the slider-crank of engine E8
// ------------------------------------------------------------------
const tomYF1 = (): string => {
  const g: string[] = []
  g.push(tomYTxt(400, 20, 'THE SLIDER-CRANK OF ENGINE E8 — ONE TURN, ONE STOP-TURN-RETURN', 11.5, c410.ink))
  const cx = 150, cy = 250, RD = 80, LD = 320
  const th = (60 * Math.PI) / 180
  const px = cx + RD * Math.cos(th), py = cy - RD * Math.sin(th)
  const rodDx = Math.sqrt(LD * LD - (cy - py) * (cy - py))
  const pinx = px + rodDx
  // scale note
  g.push(tomYHalo(100, 60, 'scale: 800 px per metre of engine', 9.5, c410.mid, 'start'))
  // bore axis (under everything)
  g.push(tomYLine(100, cy, 700, cy, c410.sep, 1.4, '6 5'))
  g.push(tomYHalo(700, 340, 'bore axis (the line of stroke)', 9.5, c410.mid, 'end'))
  // crank circle + arm + pin
  g.push(tomYCirc(cx, cy, RD, 'none', c410.sep, 1.6, '5 5'))
  g.push(tomYDot(cx, cy, c410.ink, 5))
  g.push(tomYLine(cx, cy, px, py, c410.ink, 3.5))
  g.push(tomYDot(px, py, c410.teal, 5.5))
  g.push(tomYHalo(150, 356, 'crank circle — r = 0.10 m', 10, c410.ink))
  g.push(tomYHalo(206, 170, 'crank pin', 9.5, c410.teal, 'start'))
  // theta arc
  const arc: [number, number][] = []
  for (let a = 0; a <= 60; a += 7.5) {
    const t = (a * Math.PI) / 180
    arc.push([cx + 40 * Math.cos(t), cy - 40 * Math.sin(t)])
  }
  g.push(tomYPoly(arc, c410.mid, 1.4))
  g.push(tomYHalo(204, 234, 'θ', 11, c410.ink, 'start'))
  // rod + piston + cylinder
  g.push(tomYLine(px, py, pinx, cy, c410.tealInk, 4))
  g.push(tomYHalo(346, 198, 'rod — l = 0.40 m', 10, c410.tealInk))
  g.push(tomYRect(pinx - 35, 222, 70, 56, c410.panel, c410.ink, 2, 4))
  g.push(tomYDot(pinx, cy, c410.ink, 4.5))
  g.push(tomYHalo(pinx, 210, 'piston', 10, c410.ink))
  g.push(tomYLine(440, 222, 660, 222, c410.mid, 2.4))
  g.push(tomYLine(440, 278, 660, 278, c410.mid, 2.4))
  g.push(tomYRect(618, 216, 10, 68, c410.ink, '', 0, 2))
  g.push(tomYHalo(623, 206, 'head', 9.5, c410.ink))
  // TDC / BDC travel markers
  const tdc = cx + RD + LD, bdc = cx - RD + LD
  g.push(tomYPoly([[tdc, 292], [tdc - 6, 302], [tdc + 6, 302]], c410.teal, 1.6, c410.teal))
  g.push(tomYPoly([[bdc, 292], [bdc - 6, 302], [bdc + 6, 302]], c410.teal, 1.6, c410.teal))
  g.push(tomYHalo(tdc, 316, 'TDC (θ = 0°)', 9.5, c410.tealInk))
  g.push(tomYHalo(bdc, 316, 'BDC (θ = 180°)', 9.5, c410.tealInk))
  // the obliquity badge
  g.push(tomYBadge(560, 90, '4'))
  g.push(tomYHalo(578, 86, 'n = l/r = 4 EXACT', 9.8, c410.ink, 'start'))
  g.push(tomYHalo(578, 100, 'the obliquity ratio', 9.5, c410.mid, 'start'))
  g.push(tomYPill(400, 404, 'the rod is four times the crank: n = 4 EXACT — this one number sizes the second wobble', 11))
  return tomYSvg(800, 430, 'The slider-crank of engine E8: a crank of radius 0.10 metres drawn at 60 degrees, a rod 0.40 metres long, and a piston riding the bore axis between top dead center at theta 0 degrees and bottom dead center at theta 180 degrees; the obliquity ratio n equals l over r equals 4 EXACT.', g)
}

// ------------------------------------------------------------------
// body figure F2 — the acceleration ledger over one revolution
// ------------------------------------------------------------------
const tomYF2 = (): string => {
  const g: string[] = []
  g.push(tomYTxt(400, 20, 'THE ACCELERATION LEDGER — ONE COSINE PLUS ONE TWICE-AS-FAST RIPPLE', 11.5, c410.ink))
  const X = (deg: number): number => 90 + (deg / 360) * 660
  const Y = (v: number): number => 210 - v * 0.28
  // gridlines + y labels
  for (const v of [-400, -200, 0, 200, 400]) {
    g.push(tomYLine(90, Y(v), 750, Y(v), c410.sep, 1, '3 4'))
    g.push(tomYHalo(84, Y(v) + 4, `${v}`, 9.5, c410.mid, 'end'))
  }
  g.push(tomYHalo(84, 48, 'm·s⁻²', 9.5, c410.mid, 'end'))
  for (let d = 0; d <= 360; d += 60) {
    g.push(tomYLine(X(d), 350, X(d), 354, c410.sep, 1.3))
    g.push(tomYHalo(X(d), 368, `${d}°`, 9.5, c410.mid))
  }
  g.push(tomYHalo(420, 386, 'crank angle θ (one full revolution)', 10, c410.mid))
  // the three curves
  const prim: [number, number][] = []
  const sec: [number, number][] = []
  const sum: [number, number][] = []
  for (let d = 0; d <= 360; d += 3) {
    const t = (d * Math.PI) / 180
    prim.push([X(d), Y(394.784176 * Math.cos(t))])
    sec.push([X(d), Y(98.696044 * Math.cos(2 * t))])
    sum.push([X(d), Y(394.784176 * (Math.cos(t) + Math.cos(2 * t) / 4))])
  }
  g.push(tomYPoly(prim, c410.teal, 2.4))
  g.push(tomYPoly(sec, c410.orange, 2.2))
  g.push(tomYPoly(sum, c410.red, 2.8))
  // TDC + BDC markers
  g.push(tomYDot(X(0), Y(493.480220), c410.red, 4.5))
  g.push(tomYHalo(98, 68, 'TDC — the sum peaks: 493.480220 m·s⁻²', 9.8, c410.red, 'start'))
  g.push(tomYDot(X(180), Y(-296.088132), c410.ink, 4))
  g.push(tomYHalo(X(180), 308, 'BDC', 9.5, c410.ink))
  // legend
  g.push(tomYLine(460, 60, 490, 60, c410.teal, 2.6))
  g.push(tomYHalo(496, 64, 'primary r·ω²·cos θ (394.784176)', 9.8, c410.tealInk, 'start'))
  g.push(tomYLine(460, 78, 490, 78, c410.orange, 2.4))
  g.push(tomYHalo(496, 82, 'secondary (r·ω²/n)·cos 2θ (98.696044)', 9.8, c410.orange, 'start'))
  g.push(tomYLine(460, 96, 490, 96, c410.red, 2.8))
  g.push(tomYHalo(496, 100, 'their sum — peak 493.480220 at TDC', 9.8, c410.red, 'start'))
  g.push(tomYPill(400, 410, 'the rod’s ripple is four times smaller but twice as fast — the sum peaks 493.480220 m·s⁻² at TDC', 11))
  return tomYSvg(800, 434, 'The acceleration ledger of engine E8 over one revolution: the primary cosine of amplitude 394.784176 metres per second squared, the secondary ripple of amplitude 98.696044 running twice as fast, and their sum peaking at 493.480220 metres per second squared at top dead center.', g)
}

// ------------------------------------------------------------------
// body figure F3 — the primary force curve
// ------------------------------------------------------------------
const tomYF3 = (): string => {
  const g: string[] = []
  g.push(tomYTxt(400, 20, 'THE PRIMARY FORCE — ONCE PER TURN, ALL OF IT ALONG THE BORE', 11.5, c410.ink))
  const X = (deg: number): number => 90 + (deg / 360) * 660
  const Y = (v: number): number => 210 - v * 0.066667
  for (const v of [-2000, -1000, 0, 1000, 2000]) {
    g.push(tomYLine(90, Y(v), 750, Y(v), c410.sep, 1, '3 4'))
    g.push(tomYHalo(84, Y(v) + 4, `${v === 0 ? '0' : v < 0 ? '−' + Math.abs(v) : '+' + v}`, 9.5, c410.mid, 'end'))
  }
  g.push(tomYHalo(84, 48, 'N', 9.5, c410.mid, 'end'))
  for (let d = 0; d <= 360; d += 60) {
    g.push(tomYLine(X(d), 350, X(d), 354, c410.sep, 1.3))
    g.push(tomYHalo(X(d), 368, `${d}°`, 9.5, c410.mid))
  }
  // peak guides
  g.push(tomYLine(90, Y(1973.920880), 750, Y(1973.920880), c410.sep, 1, '3 4'))
  g.push(tomYLine(90, Y(-1973.920880), 750, Y(-1973.920880), c410.sep, 1, '3 4'))
  const curve: [number, number][] = []
  for (let d = 0; d <= 360; d += 3) curve.push([X(d), Y(1973.920880 * Math.cos((d * Math.PI) / 180))])
  g.push(tomYPoly(curve, c410.teal, 2.8))
  g.push(tomYDot(X(0), Y(1973.920880), c410.teal, 4.5))
  g.push(tomYHalo(100, 70, '+1973.920880 N at θ = 0°', 9.8, c410.tealInk, 'start'))
  g.push(tomYDot(X(180), Y(-1973.920880), c410.teal, 4.5))
  g.push(tomYHalo(X(180), 334, '−1973.920880 N at θ = 180°', 9.8, c410.tealInk))
  g.push(tomYDot(X(90), 210, c410.ink, 3.5))
  g.push(tomYHalo(X(90), 228, '0 N at 90°', 9.5, c410.mid))
  g.push(tomYDot(X(270), 210, c410.ink, 3.5))
  g.push(tomYHalo(X(270), 228, '0 N at 270°', 9.5, c410.mid))
  // the bore direction arrow
  g.push(tomYArrow(640, 92, 730, 92, c410.ink, 2.2))
  g.push(tomYHalo(685, 108, 'bore direction', 9.5, c410.mid))
  g.push(tomYPill(400, 402, 'one clean cosine: +peak at TDC, zero mid-turn, −peak at BDC — all of it along the bore', 11))
  return tomYSvg(800, 420, 'The primary force curve of engine E8: one clean cosine along the bore, peaking at plus 1973.920880 newtons at theta 0 degrees, minus 1973.920880 newtons at theta 180 degrees, and exactly zero at 90 and 270 degrees.', g)
}

// ------------------------------------------------------------------
// body figure F4 — primary and secondary on one axis
// ------------------------------------------------------------------
const tomYF4 = (): string => {
  const g: string[] = []
  g.push(tomYTxt(400, 20, 'THE TWO THUMPS ON ONE AXIS — WHERE THEY ADD AND WHERE THEY FIGHT', 11.5, c410.ink))
  const X = (deg: number): number => 90 + (deg / 360) * 660
  const Y = (v: number): number => 220 - v * 0.0634615
  for (const v of [-2000, -1000, 0, 1000, 2000]) {
    g.push(tomYLine(90, Y(v), 750, Y(v), c410.sep, 1, '3 4'))
    g.push(tomYHalo(84, Y(v) + 4, `${v === 0 ? '0' : v < 0 ? '−' + Math.abs(v) : '+' + v}`, 9.5, c410.mid, 'end'))
  }
  g.push(tomYHalo(84, 48, 'N', 9.5, c410.mid, 'end'))
  for (let d = 0; d <= 360; d += 60) {
    g.push(tomYLine(X(d), 350, X(d), 354, c410.sep, 1.3))
    g.push(tomYHalo(X(d), 368, `${d}°`, 9.5, c410.mid))
  }
  g.push(tomYHalo(420, 386, 'crank angle θ', 10, c410.mid))
  const fp: [number, number][] = []
  const fs: [number, number][] = []
  const tot: [number, number][] = []
  for (let d = 0; d <= 360; d += 3) {
    const t = (d * Math.PI) / 180
    fp.push([X(d), Y(1973.920880 * Math.cos(t))])
    fs.push([X(d), Y(493.480220 * Math.cos(2 * t))])
    tot.push([X(d), Y(1973.920880 * Math.cos(t) + 493.480220 * Math.cos(2 * t))])
  }
  g.push(tomYPoly(fp, c410.teal, 2.2, 'none', '6 4'))
  g.push(tomYPoly(fs, c410.amber, 2.2))
  g.push(tomYPoly(tot, c410.red, 2.8))
  g.push(tomYDot(X(0), Y(2467.401100), c410.red, 4.5))
  g.push(tomYHalo(98, 58, '2467.401100 N at θ = 0°', 9.8, c410.red, 'start'))
  g.push(tomYDot(X(90), Y(-493.480220), c410.red, 4.5))
  g.push(tomYHalo(X(90), 274, '−493.480220 N at θ = 90°', 9.8, c410.red))
  g.push(tomYHalo(X(45), 206, 'F_S = 0 at 45°', 9.5, c410.amber))
  // legend
  g.push(tomYLine(520, 62, 550, 62, c410.teal, 2.2, '6 4'))
  g.push(tomYHalo(556, 66, 'F_P — ceiling 1973.920880 N', 9.8, c410.tealInk, 'start'))
  g.push(tomYLine(520, 78, 550, 78, c410.amber, 2.2))
  g.push(tomYHalo(556, 82, 'F_S — ceiling 493.480220 N', 9.8, c410.amber, 'start'))
  g.push(tomYLine(520, 94, 550, 94, c410.red, 2.8))
  g.push(tomYHalo(556, 98, 'the total shaking force', 9.8, c410.red, 'start'))
  g.push(tomYPill(400, 428, 'at θ = 0° they gang up: 2467.401100 N; at θ = 60° the secondary alone: −246.740110 N; at θ = 90°: −493.480220 N', 11))
  return tomYSvg(800, 450, 'The primary and secondary forces of engine E8 on one axis with their total: the dashed primary cosine of ceiling 1973.920880 newtons, the amber twice-as-fast secondary of ceiling 493.480220 newtons, and the red sum reaching 2470 — exactly 2467.401100 newtons at theta 0 degrees and sagging to minus 493.480220 newtons at theta 90 degrees where the primary has vanished.', g)
}

// ------------------------------------------------------------------
// body figure F5 — the inline-4 crank line
// ------------------------------------------------------------------
const tomYF5 = (): string => {
  const g: string[] = []
  g.push(tomYTxt(400, 20, 'THE INLINE-4 CRANK LINE — THROWS 0°/180°/180°/0°, ARMS 0/0.12/0.24/0.36 m', 11.5, c410.ink))
  const xs = [130, 280, 430, 580]
  const up = [true, false, false, true]
  // secondary bracket first (behind)
  g.push(tomYLine(110, 44, 714, 44, c410.amber, 1.6))
  g.push(tomYLine(110, 40, 110, 48, c410.amber, 1.6))
  g.push(tomYLine(714, 40, 714, 48, c410.amber, 1.6))
  g.push(tomYHalo(412, 34, '4 × 10450.169366 = 41800.677463 N through the center', 10, c410.amber))
  for (let i = 0; i < 4; i++) {
    const x = xs[i]
    g.push(tomYLine(x, 88, x, 205, c410.sep, 1.2, '4 4'))
    g.push(tomYLine(x - 34, 130, x - 34, 64, c410.amber, 2.6))
    g.push(tomYArrow(x - 34, 130, x - 34, 66, c410.amber, 2.6))
    g.push(tomYLine(x, up[i] ? 150 : 290, x, 130, c410.mid, 2))
    g.push(tomYRect(x - 20, 100, 40, 30, c410.panel, c410.ink, 1.8, 3))
    g.push(tomYBadge(x - 45, 115, `${i + 1}`))
    if (up[i]) {
      g.push(tomYArrow(x, 215, x, 152, c410.ink, 3))
      g.push(tomYArrow(x, 100, x, 74, c410.teal, 2.8))
    } else {
      g.push(tomYArrow(x, 215, x, 288, c410.ink, 3))
      g.push(tomYArrow(x, 130, x, 156, c410.teal, 2.8))
    }
  }
  g.push(tomYRect(100, 215, 600, 10, c410.panel, c410.mid, 1.4, 5))
  g.push(tomYHalo(158, 80, '+35530.575843 N', 9.5, c410.tealInk, 'start'))
  g.push(tomYHalo(308, 172, '−35530.575843 N', 9.5, c410.tealInk, 'start'))
  g.push(tomYHalo(458, 172, '−35530.575843 N', 9.5, c410.tealInk, 'start'))
  g.push(tomYHalo(608, 80, '+35530.575843 N', 9.5, c410.tealInk, 'start'))
  // arm labels
  for (const [x, lbl] of [[130, '0 m'], [280, '0.12 m'], [430, '0.24 m'], [580, '0.36 m']] as [number, string][]) {
    g.push(tomYLine(x, 298, x, 304, c410.sep, 1.3))
    g.push(tomYHalo(x, 318, lbl, 9.5, c410.mid))
  }
  // legends
  g.push(tomYLine(690, 168, 716, 168, c410.teal, 2.8))
  g.push(tomYHalo(722, 172, 'primary', 9.5, c410.tealInk, 'start'))
  g.push(tomYLine(690, 184, 716, 184, c410.amber, 2.8))
  g.push(tomYHalo(722, 188, 'secondary', 9.5, c410.amber, 'start'))
  g.push(tomYHalo(745, 120, 'throws up: cyl 1, 4', 9.5, c410.mid, 'end'))
  g.push(tomYHalo(745, 134, 'throws down: cyl 2, 3', 9.5, c410.mid, 'end'))
  g.push(tomYHalo(400, 338, 'primary: forces 0 EXACT · couples 0 EXACT — the two big pushes cancel cylinder-against-cylinder', 10, c410.tealInk))
  g.push(tomYHalo(400, 356, 'secondary: forces 4 EXACT = 41800.677463 N through the center · couples 0 EXACT — all four peak TOGETHER', 10, c410.amber))
  g.push(tomYPill(400, 410, 'three polygons sealed 0 EXACT, one open bill: 41800.677463 N — the inline-4 hum', 11))
  return tomYSvg(800, 434, 'The inline-4 crank line: four cylinders on arms 0, 0.12, 0.24 and 0.36 metres with crank throws 0, 180, 180 and 0 degrees; the primary forces of 35530.575843 newtons point up on cylinders 1 and 4 and down on cylinders 2 and 3 and cancel exactly, while the four secondary forces of 10450.169366 newtons each all point the same way and add to 41800.677463 newtons through the center.', g)
}

// ------------------------------------------------------------------
// body figure F6 — the secondary build-up chart
// ------------------------------------------------------------------
const tomYF6 = (): string => {
  const g: string[] = []
  g.push(tomYTxt(400, 20, 'THE SECONDARY BUILD-UP — FOUR SMALL SHAKES ADD TO ONE BIG ONE', 11.5, c410.ink))
  const K = 0.007 // px per newton, ONE scale for both strips
  const segW = 10450.169366 * K
  const x0 = 120
  // secondary strip title + bracket
  g.push(tomYHalo(120, 52, 'the secondary ledger — all four arrows point the same way (toward the head):', 10, c410.ink, 'start'))
  const xT = x0 + 4 * segW
  g.push(tomYLine(x0, 66, xT, 66, c410.amber, 1.6))
  g.push(tomYLine(x0, 62, x0, 70, c410.amber, 1.6))
  g.push(tomYLine(xT, 62, xT, 70, c410.amber, 1.6))
  g.push(tomYHalo(xT + 8, 70, '41800.677463 N EXACT through the center', 10, c410.amber, 'start'))
  for (let i = 0; i < 4; i++) {
    g.push(tomYRect(x0 + i * segW, 90, segW, 50, i % 2 === 0 ? c410.amber : '#d97706', c410.white, 1.2))
    g.push(tomYHalo(x0 + i * segW + segW / 2, 158, `cyl ${i + 1}`, 9.5, c410.mid))
  }
  g.push(tomYHalo(x0 + 2 * segW, 178, '10450.169366 N each', 10, c410.amber))
  g.push(tomYLine(100, 196, 720, 196, c410.sep, 1, '4 4'))
  // primary strip
  g.push(tomYHalo(110, 226, 'the primary ledger — equal and opposite pairs:', 10, c410.ink, 'start'))
  const pw = 35530.575843 * K
  const cx2 = 260
  g.push(tomYRect(cx2 - pw, 250, pw, 50, c410.teal, c410.white, 1.2))
  g.push(tomYRect(cx2, 250, pw, 50, c410.teal, c410.white, 1.2))
  g.push(tomYLine(cx2, 244, cx2, 306, c410.ink, 2))
  g.push(tomYHalo(cx2, 320, '0', 9.5, c410.mid))
  g.push(tomYHalo(cx2 - pw / 2, 240, '−35530.575843 N (cyl 2, cyl 3)', 9.5, c410.tealInk))
  g.push(tomYHalo(cx2 + pw / 2, 240, '+35530.575843 N (cyl 1, cyl 4)', 9.5, c410.tealInk))
  g.push(tomYHalo(400, 344, 'the pair cancels: +35530.575843 − 35530.575843 − 35530.575843 + 35530.575843 = 0 EXACT (one scale for both strips)', 10, c410.ink))
  g.push(tomYPill(400, 408, 'four slices of 10450.169366 N stack to 41800.677463 N — while the 35530.575843 N primary peaks cancel in pairs', 11))
  return tomYSvg(800, 430, 'The secondary build-up chart at one scale: four equal slices of 10450.169366 newtons stack to 41800.677463 newtons EXACT through the center, while the primary peaks of 35530.575843 newtons per cylinder appear as two equal and opposite bars that cancel to 0 EXACT.', g)
}

// ------------------------------------------------------------------
// solution figure S1 — the two inline-4 walks
// ------------------------------------------------------------------
const tomYS1 = (): string => {
  const g: string[] = []
  g.push(tomYTxt(400, 20, 'S1 — THE INLINE-4 WALKS: THREE POLYGONS SEAL, ONE BILL STAYS OPEN', 11.5, c410.ink))
  // the shared zero line
  g.push(tomYLine(130, 330, 700, 330, c410.sep, 1.2, '4 4'))
  g.push(tomYHalo(122, 334, '0', 9.5, c410.mid, 'end'))
  // LEFT — the primary walk (±55 px steps)
  g.push(tomYHalo(210, 240, 'the primary walk (Σcos θ = 0 EXACT)', 10.5, c410.tealInk))
  g.push(tomYHalo(262, 258, 'each step ±35530.575843 N', 9.5, c410.mid))
  g.push(tomYArrow(150, 330, 150, 275, c410.teal, 3))
  g.push(tomYHalo(150, 262, '+35530.575843', 9.5, c410.tealInk))
  g.push(tomYLine(150, 275, 190, 275, c410.sep, 1, '2 3'))
  g.push(tomYArrow(190, 275, 190, 330, c410.teal, 3))
  g.push(tomYHalo(190, 348, '−35530.575843', 9.5, c410.tealInk))
  g.push(tomYLine(190, 330, 230, 330, c410.sep, 1, '2 3'))
  g.push(tomYArrow(230, 330, 230, 385, c410.teal, 3))
  g.push(tomYHalo(222, 362, '−35530.575843', 9.5, c410.tealInk, 'end'))
  g.push(tomYLine(230, 385, 270, 385, c410.sep, 1, '2 3'))
  g.push(tomYArrow(270, 385, 270, 330, c410.teal, 3))
  g.push(tomYHalo(270, 348, '+35530.575843', 9.5, c410.tealInk))
  g.push(tomYDot(270, 330, c410.ink, 4.5))
  g.push(tomYHalo(270, 314, 'closes: 0 EXACT', 10, c410.tealInk))
  // RIGHT — the secondary walk (+38 px steps, all up)
  g.push(tomYHalo(590, 132, 'the secondary walk (Σcos 2θ = 4 EXACT)', 10.5, c410.amber))
  g.push(tomYArrow(500, 330, 500, 292, c410.amber, 3))
  g.push(tomYHalo(506, 316, '+10450.169366', 9.5, c410.amber, 'start'))
  g.push(tomYLine(500, 292, 560, 292, c410.sep, 1, '2 3'))
  g.push(tomYArrow(560, 292, 560, 254, c410.amber, 3))
  g.push(tomYHalo(566, 278, '+10450.169366', 9.5, c410.amber, 'start'))
  g.push(tomYLine(560, 254, 620, 254, c410.sep, 1, '2 3'))
  g.push(tomYArrow(620, 254, 620, 216, c410.amber, 3))
  g.push(tomYHalo(626, 240, '+10450.169366', 9.5, c410.amber, 'start'))
  g.push(tomYLine(620, 216, 680, 216, c410.sep, 1, '2 3'))
  g.push(tomYArrow(680, 216, 680, 178, c410.amber, 3))
  g.push(tomYHalo(686, 202, '+10450.169366', 9.5, c410.amber, 'start'))
  g.push(tomYDot(680, 178, c410.amber, 4.5))
  g.push(tomYHalo(680, 162, 'the walk stops at 41800.677463 N', 10, c410.amber))
  g.push(tomYHalo(320, 378, 'same four cylinders · same throw angles · different frequency → different fate', 9.8, c410.mid, 'start'))
  g.push(tomYPill(400, 410, 'walked in cos θ the four forces return to 0 EXACT; walked in cos 2θ they end at 41800.677463 N', 11))
  return tomYSvg(800, 434, 'Solution figure: the two inline-4 walks. The primary walk, one step of plus or minus 35530.575843 newtons per cylinder, up, down, down, up, returns exactly to zero. The secondary walk, four steps of plus 10450.169366 newtons each, all upward, stops at 41800.677463 newtons — three polygons sealed, one open bill.', g)
}

// ------------------------------------------------------------------
// solution figure S2 — the speed-squared ladder
// ------------------------------------------------------------------
const tomYS2 = (): string => {
  const g: string[] = []
  g.push(tomYTxt(400, 20, 'S2 — THE SPEED-SQUARED LADDER: ×5 SPEED, ×25 EXACT FORCE', 11.5, c410.ink))
  const Y = (v: number): number => 360 - v * 0.0054
  for (const v of [0, 12500, 25000, 37500, 50000]) {
    g.push(tomYLine(140, Y(v), 700, Y(v), c410.sep, 1, '3 4'))
    g.push(tomYHalo(134, Y(v) + 4, `${v === 0 ? '0' : v}`, 9.5, c410.mid, 'end'))
  }
  g.push(tomYHalo(134, 74, 'N', 9.5, c410.mid, 'end'))
  // 600 rpm bars
  g.push(tomYRect(140, Y(1973.920880), 56, 360 - Y(1973.920880), c410.teal, c410.ink, 1))
  g.push(tomYHalo(168, 338, '1973.920880 N', 9.5, c410.tealInk))
  g.push(tomYRect(232, 357, 56, 3, c410.amber, c410.ink, 1))
  g.push(tomYHalo(260, 344, '493.480220 N', 9.5, c410.amber))
  // 3000 rpm bars
  g.push(tomYRect(452, Y(49348.022005), 56, 360 - Y(49348.022005), c410.teal, c410.ink, 1))
  g.push(tomYHalo(480, 84, '49348.022005 N', 9.5, c410.tealInk))
  g.push(tomYRect(552, Y(12337.005501), 56, 360 - Y(12337.005501), c410.amber, c410.ink, 1))
  g.push(tomYHalo(580, 282, '12337.005501 N', 9.5, c410.amber))
  g.push(tomYHalo(210, 380, '600 rpm', 10, c410.ink))
  g.push(tomYHalo(530, 380, '3000 rpm', 10, c410.ink))
  // the ×25 arrow
  g.push(tomYArrow(350, 240, 445, 150, c410.red, 2.4))
  g.push(tomYHalo(340, 132, '×25 EXACT', 10.5, c410.red))
  g.push(tomYHalo(340, 148, '×5 speed → ×25 force (the square law)', 9.5, c410.red))
  g.push(tomYHalo(230, 398, 'the 600 rpm bars are nearly invisible at this scale — that IS the story', 9.5, c410.mid))
  g.push(tomYPill(400, 418, '×2 speed is ×4 force; ×5 speed is ×25 EXACT force — every term carries ω²', 10.5))
  return tomYSvg(800, 440, 'Solution figure: the speed-squared ladder. At 600 rpm the force ceilings are 1973.920880 and 493.480220 newtons, barely visible at this scale; at 3000 rpm they are 49348.022005 and 12337.005501 newtons — five times the speed multiplies the force twenty-five times EXACT, because every term carries omega squared.', g)
}

export const lessonTom802: Lesson = {
  id: 'tom-reciprocating-primary-secondary',
  number: '8.2',
  title: 'Reciprocating Engines: Primary and Secondary',
  concepts: [
    'the reciprocating mass',
    'the obliquity ratio',
    'the primary force',
    'the secondary force',
    'the shaking force',
    'the inline-4 ledger',
    'the force and couple polygons',
    'the speed-squared law',
  ],
  objectives: [
    'read the slider-crank’s honest acceleration a = r·ω²(cos θ + cos 2θ/n) and split it into its primary and secondary pieces',
    'price the primary and secondary force ceilings of engine E8 (1973.920880 N and 493.480220 N) and sample both curves at any crank angle',
    'run the four-polygon ledger on the inline-4 (forces and couples at both frequencies) and state its 41800.677463 N secondary verdict',
    'apply the speed-squared law to re-price any engine at any speed and argue why the secondary rules at high rpm',
  ],
  prerequisites: ['tom-two-plane-correction'],
  sources: [
    'eng-tm-ch08-reciprocating-ground',
    'eng-tm-ch08-wiki-engine-balance',
    'gate-2026-me-syllabus',
  ],
  blocks: [
    { kind: 'para', text: 'Seat 8.1 balanced spinning iron. We drew two polygons. We closed them with correction masses. The shaft forgave us and ran quiet. Today the piston walks in and refuses the same favor. Here is the honest picture. A piston does not glide in a circle. It runs up a bore. It stops dead at the top. It turns around. It runs down. It stops dead again at the bottom. It turns around AGAIN. Two stop-and-turns every revolution. A swing wants one push per pass. This thing wants a push at the top and another at the bottom — two pushes per turn, at two different rhythms. A jack-in-the-box springs with the same stubborn energy. Every stop and every turn is an acceleration. Every acceleration is a force. So the piston pushes on the engine twice per turn — once at crank speed, and once at DOUBLE speed. Those two pushes have names. This seat names them, sizes them, and follows them into a four-cylinder engine.' },
    { kind: 'para', text: 'Our engine for the whole seat is one honest cylinder. Call it E8. It carries a **reciprocating mass** — the piston plus every part that stops and turns with it. In our register that is m = 5 kg. The crank radius is r = 0.10 m. The rod length is l = 0.40 m. The crank turns at N = 600 rpm, so ω = 62.831853 rad·s⁻¹ and ω² = 3947.841760. Every number in this seat rides scripts/pin_check_tm8.py, checked at engine truth, with g = 9.81 for anything that weighs. Keep two numbers warm. First, r·ω² = 394.784176 m·s⁻² — the acceleration the crank alone would hand the piston. Second, m·r·ω² = 1973.920880 N — the push the piston carries at full crank speed. Both will return with jobs to do. Seat 8.1 taught the craft of polygons. This seat asks where the polygons run out — and prices, honestly, what remains.' },
    { kind: 'figure', caption: 'fig 8.2.1 — the slider-crank of engine E8: crank circle r = 0.10 m, rod l = 0.40 m, piston riding the bore axis between TDC (θ = 0°) and BDC (θ = 180°); the obliquity ratio n = l/r = 4 EXACT.', svg: tomYF1() },
    { kind: 'heading', text: 'The piston’s motion' },
    { kind: 'para', text: 'Guess first, the way the old books did. If the rod were infinitely long, the piston would slide exactly with the crank’s shadow: one clean cosine, out and back, once per turn. Our rod is not infinitely long. It is l = 0.40 m long, and it leans. When the crank stands at 90°, the rod still points down the bore at a slant. The piston sits slightly BELOW the crank’s shadow — closer to the crank than the cosine promised. Fig 8.2.1 shows the linkage at just such a moment. That shortfall is tiny. But the crank visits it TWICE every turn — once at 90°, once at 270°. A motion that dips twice per turn is not a pure cosine. It is a cosine PLUS a faster, smaller ripple riding on it. Draw the honest motion and you can see the ripple with your own eyes.' },
    { kind: 'para', text: 'One number measures the lean: the **obliquity ratio** — how LONG the rod is compared with how BIG the crank is. It is n = l/r. Our rod is 0.40 m on a 0.10 m crank, so n = 4 EXACT. The honest acceleration along the bore is a = r·ω²(cos θ + cos 2θ/n). Read it as two terms. The first, r·ω²·cos θ, is the cosine the infinite rod would give: at our speed the base is r·ω² = 394.784176 m·s⁻². The second, (r·ω²/n)·cos 2θ, is the rod’s correction — four times smaller here, but running at DOUBLE frequency. At top dead center (θ = 0) both terms peak together. The piston’s acceleration there is a_max = 493.480220 m·s⁻² — exactly (F_P + F_S)/m, as we will check below. Think of the moment the piston lands on a **trampoline** at the top of its stroke: a surface that stops you and throws you back. Both pushes arrive at once at that instant.' },
    { kind: 'para', text: 'Those two terms deserve their names now, because everything after this rides them. The **primary force** piece is r·ω²·cos θ. It runs at crank speed — once per revolution. The **secondary force** piece is (r·ω²/n)·cos 2θ. It runs at double speed — twice per revolution — and it is 1/n times the size of the primary. With n = 4, the secondary is one QUARTER of the primary. Multiply either piece by the mass m = 5 kg and it becomes a force. The primary force will peak at 1973.920880 N. The secondary force will peak at 493.480220 N. Small numbers? At 600 rpm, already not small. At road speeds they become brutal — we will price that soon. First, watch the two pieces breathe on one chart, fig 8.2.2.' },
    { kind: 'figure', caption: 'fig 8.2.2 — the acceleration ledger of E8 over one turn: the primary cosine r·ω²·cos θ (amplitude 394.784176 m·s⁻²), the secondary ripple (r·ω²/n)·cos 2θ (amplitude 98.696044 m·s⁻²), and their sum peaking at 493.480220 m·s⁻² at TDC (θ = 0°), with BDC (θ = 180°) marked.', svg: tomYF2() },
    { kind: 'callout', tone: 'definition', title: 'The obliquity ratio, formally and in five-year-old words', text: 'The obliquity ratio n is the ratio of the connecting-rod length to the crank radius, n = l/r. Because the rod is finite, the piston displacement is not a pure cosine: it carries a second harmonic of relative amplitude 1/n, which is why the reciprocating acceleration is a = r·ω²(cos θ + cos 2θ/n). In five-year-old words: the rod is lazy. It pushes sideways a little instead of straight down the bore. That crooked push is where the second wobble comes from. A long lazy rod (big n) makes the wobble small. A short stubby rod (small n) makes it loud.' },
    { kind: 'heading', text: 'The primary force' },
    { kind: 'para', text: 'Now multiply by the mass — that is all a force ever asks. The primary acceleration r·ω²·cos θ belongs to m = 5 kg of reciprocating iron, so the primary force is F_P(θ) = m·r·ω²·cos θ. Its ceiling is the register’s proudest number so far: F = m·r·ω² = 1973.920880 N at θ = 0°, and the same size again (pointing the other way) at θ = 180°. At θ = 90° and 270° it is exactly zero. Check the samples. At θ = 60° the primary carries 986.960440 N — half the ceiling, because cos 60° = 0.5. At θ = 45° it carries 1395.772840 N. The whole curve is one clean cosine, and fig 8.2.3 draws it. It breathes once per revolution: +ceiling, zero, −ceiling, zero, back to +ceiling.' },
    { kind: 'para', text: 'Notice WHERE this force lives. It acts only along the line of stroke — the bore. The piston cannot push sideways; the bore guides it. So the shake is a push-pull along one line: forward toward the cylinder head, then backward toward the crank, trading direction every half turn. And the piston does not push the air. It pushes through the pin, along the crooked rod, into the bearings and the crankcase — the engine block FEELS it. Set the engine on a soft bed and the bed thumps once per revolution, like a washing-machine drum with one heavy towel inside. That thump is the **shaking force** arriving at the frame — the force the whole engine hands to whatever holds it. The primary part is the biggest single shake the one-cylinder engine owns.' },
    { kind: 'figure', caption: 'fig 8.2.3 — the primary force curve of E8: F_P(θ) = 1973.920880·cos θ N along the bore; peaks +1973.920880 N at θ = 0° and −1973.920880 N at θ = 180°; exact zeros at θ = 90° and 270°; the bore direction arrow shows the one line the push lives on.', svg: tomYF3() },
    { kind: 'heading', text: 'The secondary force' },
    { kind: 'para', text: 'The secondary force is the small fast twin. Multiply the secondary acceleration by the same mass: F_S(θ) = (F/n)·cos 2θ. With n = 4, its ceiling is one QUARTER of the primary’s: F/n = 493.480220 N. Its rhythm is the giveaway: cos 2θ completes TWO full cycles per revolution. The primary peaks at θ = 0° and 180° only. The secondary peaks at θ = 0°, 90°, 180° AND 270° — four peaks per turn, alternating sign. At θ = 90°, where the primary is zero, the secondary alone carries −493.480220 N. At θ = 45° and 135° it crosses zero. At θ = 60° it carries −246.740110 N. Twice the frequency, a quarter the size. Hold onto that pair of facts; the quiz will ask for both.' },
    { kind: 'para', text: 'The full sample ledger of engine E8, one line per angle. θ = 0°: F_P 1973.920880 N, F_S +493.480220 N, total 2467.401100 N. θ = 60°: F_P 986.960440 N, F_S −246.740110 N. θ = 90°: F_P 0 N, F_S −493.480220 N. θ = 45°: F_P 1395.772840 N, F_S 0 N. Read the signs honestly. At θ = 60° and 90° the secondary points BACKWARD — it fights the direction the piston was heading, mid-turn. And both forces ride the SAME line: the bore. No sideways component. No couple about the crank. Nothing sneaky. One axis, two frequencies — that is the complete one-cylinder story. Fig 8.2.4 stacks the two curves so you can watch them add.' },
    { kind: 'figure', caption: 'fig 8.2.4 — the two forces on one axis: F_P dashed (1973.920880 N ceiling) and F_S (493.480220 N ceiling, twice the frequency) adding to the total. The total peaks at 2467.401100 N (θ = 0°) and sags to −493.480220 N at θ = 90°, where the primary has vanished; the secondary’s zero crossing at θ = 45° is marked.', svg: tomYF4() },
    { kind: 'callout', tone: 'theorem', title: 'The shaking force ledger', text: 'The shaking force of a single reciprocating mass is F_shake(θ) = m·r·ω²(cos θ + cos 2θ/n), directed along the line of stroke. It carries two frequencies. The primary runs at crank frequency with amplitude m·r·ω². The secondary runs at twice crank frequency with amplitude m·r·ω²/n — sized 1 and 1/n. In five-year-old words: the engine thumps its bed once per turn, and then thumps again twice per turn. The second thump is small but fast — and small-but-fast is exactly the kind of shake a mount hates most.' },
    { kind: 'heading', text: 'The speed-squared law' },
    { kind: 'para', text: 'Every term in the ledger carries ω². Not ω. Not ω³. The square. So the law of speeds is brutal and simple: double the speed and the forces QUADRUPLE. Our register prices it. Spin E8 from 600 rpm to 3000 rpm — five times the speed. ω grows from 62.831853 rad·s⁻¹ to 314.159265 rad·s⁻¹. ω² grows ×25 EXACT. The primary ceiling becomes 49348.022005 N. The secondary ceiling becomes 12337.005501 N. Nearly fifty kilonewtons of primary thump, arriving once per turn, and over twelve kilonewtons of secondary thump arriving four times per turn. Both grew by the same ×25 EXACT factor, because both carry ω².' },
    { kind: 'para', text: 'So why do engineers say the SECONDARIES rule at speed? Because of what can be done about each. The primary is a once-per-turn force. A counterweight riding the crank can fight it: a spinning weight aims its own once-per-turn pull straight against it. The secondary is twice-per-turn, and no counterweight on the crank can chase a rhythm twice its own. Its relative size stays 1/n — one quarter here — but its ABSOLUTE numbers exploded ×25: from 493.480220 N to 12337.005501 N. The fraction stayed. The base grew. That is the whole tragedy of the secondary in one sentence. Balancing gear that lives on the crank is deaf to double speed — and double speed is where the pain lives.' },
    { kind: 'para', text: 'Feel it in the vehicle you already know. At idle, a single-cylinder engine rocks gently: the primary thump is soft, and the secondary is a shiver at the 493.480220 N scale. On the highway, the same engine at five times the speed hits its mounts with ×25 the force. The gentle rock becomes a drum roll. This is why small engines shake politely at idle and buzz your teeth loose at speed. It is also why engine mounts are tuned for the SECONDARY’s frequency, not the primary’s. The speed-squared law is not a curiosity. It is the reason engine bays look the way they do.' },
    { kind: 'heading', text: 'Four cylinders at once: the inline-4 ledger' },
    { kind: 'para', text: 'One cylinder thumps. Four cylinders can conspire to hush each other — or to gang up. Our four-cylinder register is called I4. Four identical cylinders stand in a row, spacing a = 0.12 m. Each carries m = 2 kg reciprocating at r = 0.045 m, so m·r = 0.09 EXACT per cylinder. The rod ratio is n = 3.4, and the crank spins at N = 6000 rpm: ω = 628.318531 rad·s⁻¹, ω² = 394784.176036. The crank throws stand at 0°, 180°, 180°, 0° — cylinders 1 and 4 throw up together, cylinders 2 and 3 throw down together. Firing order 1-3-4-2, one power stroke every 180° of the 720° cycle. The arms from cylinder 1 are 0, 1a, 2a, 3a: 0, 0.12, 0.24, 0.36 m. Now run all four ledgers at once — forces AND couples, primary AND secondary. Four polygons, exactly as promised.' },
    { kind: 'para', text: 'The primary ledgers first. The four primary forces are m·r·ω²·cos θ_i, with θ_i = 0°, 180°, 180°, 0°. The cosines are +1, −1, −1, +1. Sum: +1 − 1 − 1 + 1 = 0 EXACT. The primary force polygon closes. Now the primary couples, with arms 0, 0.12, 0.24, 0.36 m. Each cylinder contributes its arm times its cos θ. In units of m·r·ω²·a the sum reads 0·(+1) − 0.12 − 0.24 + 0.36·(+1) = 0 EXACT. The primary couple polygon closes too. Seat 8.1’s craft works perfectly here: the big primary pushes, each 35530.575843 N per cylinder, cancel cylinder-against-cylinder. The rocking moments cancel arm-against-arm. Both primary polygons shut. The engine’s once-per-turn personality is perfectly, exactly, beautifully quiet.' },
    { kind: 'para', text: 'The secondary ledgers tell the other half of the story. The secondary force of cylinder i is m·r·(ω²/n)·cos 2θ_i. The angles double: 2θ_i = 0°, 360°, 360°, 0°. Every cosine is +1. So Σcos 2θ = 1 + 1 + 1 + 1 = 4 EXACT. All four pistons peak their secondary force TOGETHER — up the bore, at the same instant, four times per revolution. Per cylinder the secondary peak is 10450.169366 N, and the four add straight through the engine’s center: 4 × 10450.169366 = 41800.677463 N of pure secondary shaking force. Fig 8.2.5 draws the crank line and its four stubborn arrows; fig 8.2.6 stacks the build-up on one scale. The secondary couples about the center: the arms −1.5a, −0.5a, +0.5a, +1.5a meet four EQUAL forces. Their sum (−1.5 − 0.5 + 0.5 + 1.5) = 0 EXACT. So here is the honest sentence of the inline-4. It buys perfect primary balance — forces AND couples, 0 EXACT — and pays with 41800.677463 N of secondary shake through the center. The world knows this bill by its sound: the famous inline-4 hum.' },
    { kind: 'figure', caption: 'fig 8.2.5 — the inline-4 crank line: throws 0°/180°/180°/0° on arms 0/0.12/0.24/0.36 m. Primary forces (+35530.575843 N on cylinders 1 and 4, −35530.575843 N on 2 and 3) cancel exactly. The four secondary arrows (10450.169366 N each) all point the same way, adding to 41800.677463 N through the center.', svg: tomYF5() },
    { kind: 'figure', caption: 'fig 8.2.6 — the secondary build-up, both strips at one scale: four slices of 10450.169366 N stack to the 41800.677463 N total, while the per-cylinder primary peak 35530.575843 N appears as equal-and-opposite bars summing to 0 EXACT.', svg: tomYF6() },
    { kind: 'callout', tone: 'insight', title: 'Why the polygons of seat 8.1 cannot save the piston', text: 'Seat 8.1’s polygons worked because a rotating mass pushes outward once per turn, in a direction the crank angle controls completely. The reciprocating mass is not a rotating mass. Its force changes with θ as cos θ AND cos 2θ — two rhythms at once. It always acts along the fixed bore, never tangentially. Arrange the crank throws however you like on a single crank circle. You are choosing signs and angles for cos θ_i. But the secondary ledger reads cos 2θ_i — and doubling the angles scrambles every arrangement that balanced the primary. No arrangement of throws on a single crank cancels a nonzero Σcos 2θ while keeping the firing even. The 41800.677463 N residue is honest and structural. It is not an arithmetic slip; it is the shape of the machine.' },
    { kind: 'heading', text: 'The inline-3 glance' },
    { kind: 'para', text: 'One glance sideways, because examiners love the three-cylinder cousin. The inline-3 register: three equal throws at 0°, 120°, 240°, arms 0, 1a, 2a, equal masses. The primary cosines are +1, −0.5, −0.5 — sum 0 EXACT. The doubled angles are 0°, 240°, 480°, and their cosines are +1, −0.5, −0.5 again — sum 0 EXACT. BOTH force polygons close, at both frequencies. But the primary COUPLE lives. Each force acts at its own arm. The arms 0, 1a, 2a against those cosines leave a couple of magnitude √3 = 1.732051 times m·r·ω²·a. Price it at the I4 numbers (m·r = 0.09, a = 0.12 m, ω² = 394784.176036): 7384.891510 N·m. That is a real rocking moment, end-to-end, once per turn. The secondary couple about the center carries −1.5 units of m·r·(ω²/n)·a: 1881.030486 N·m physical, smaller and faster.' },
    { kind: 'para', text: 'So the inline-3 trades differently from the inline-4. The inline-4 killed both primary polygons and both secondary couples, and paid with a pure secondary FORCE. The inline-3 kills both FORCE polygons — primary AND secondary, 0 EXACT. It pays with couples. The primary couple rocks the engine end-to-end: 7384.891510 N·m. The secondary couple wobbles at double speed: 1881.030486 N·m. Three cylinders cannot sit symmetrically about their own middle, so moments survive even when forces die. Every arrangement trades force balance against couple balance. The ledger never closes for free. That is the deep grammar of this chapter. Balance is bookkeeping, and every page has a residual somewhere. Your job as an engineer is to choose WHERE the residual lives: a straight push the mounts swallow, or a rock they must span.' },
    { kind: 'heading', text: 'The ledger handed on' },
    { kind: 'para', text: 'Pin the seat’s ledger before we hand it on. Engine E8: the primary ceiling 1973.920880 N. The secondary ceiling 493.480220 N — one quarter of it, at twice the frequency, peaking at θ = 0°, 90°, 180°, 270°. The acceleration ceiling 493.480220 m·s⁻² at TDC, both pieces peaking together. The speed-squared law: ×5 in speed is ×25 EXACT in force — 49348.022005 N and 12337.005501 N at 3000 rpm. The inline-4 recipe: run four ledgers (primary forces, primary couples, secondary forces, secondary couples); three close 0 EXACT and one closes on 41800.677463 N. The inline-3 glance: all forces die, and the primary couple survives at 7384.891510 N·m. And the discipline itself — two frequencies, times force AND couple — is the recipe you will carry into every multi-cylinder question you ever meet.' },
    { kind: 'para', text: 'One honest question remains, and it is the doorway to seat 8.3. The inline-4’s secondary force of 41800.677463 N will not cancel by clever throws — the polygons said so. But engineers are not helpless. They built a partial answer: counter-rotating balance shafts spinning at TWICE crank speed. Their masses are timed to meet the secondary force and eat part of it. How much should you cancel? All of it costs friction, weight and money — and the mounts only need the shake reduced, not murdered. So the real question is a fraction. If you cannot cheaply cancel ALL of the piston’s force, how much SHOULD you cancel — and where does the rest go? Seat 8.3 answers with the fraction c. Bring the two ceilings with you. You will need both.' },
    { kind: 'terms', items: [
      { term: 'the reciprocating mass', def: 'the piston plus every part that stops and turns with it (m = 5 kg in E8, 2 kg per cylinder in I4). Unlike a rotating mass it never travels a circle, so its force is not a rotating vector. It acts along the bore only, switching sign every half turn. That is why it needs two frequencies (cos θ and cos 2θ) to describe it.' },
      { term: 'the obliquity ratio', def: 'n = l/r, rod length over crank radius (E8: n = 4 EXACT; I4: n = 3.4). It sizes the second harmonic: the secondary carries relative amplitude 1/n — one quarter of the primary at n = 4. Longer rods shrink it: n = 3 gives a 657.973627 N ceiling, n = 6 gives 328.986813 N.' },
      { term: 'the primary force', def: 'F_P(θ) = m·r·ω²·cos θ along the bore, at crank frequency. E8 ceiling: 1973.920880 N (= 200π²) at θ = 0° and 180°, exact zeros at 90° and 270°. In the inline-4 each cylinder peaks at 35530.575843 N and the four cancel: Σcos θ = 0 EXACT, primary couples 0 EXACT.' },
      { term: 'the secondary force', def: 'F_S(θ) = (F/n)·cos 2θ along the bore, at TWICE crank frequency, 1/n of the primary’s size. E8 ceiling 493.480220 N (= 50π²), peaking at θ = 0°, 90°, 180°, 270°; −493.480220 N mid-turn at θ = 90°; zero crossings at 45°/135°. In the inline-4 all four cylinders peak together: 4 × 10450.169366 = 41800.677463 N.' },
      { term: 'the shaking force', def: 'the total force the reciprocating mass hands to the frame: F_shake(θ) = m·r·ω²(cos θ + cos 2θ/n) along the line of stroke. E8’s total at θ = 0° is 2467.401100 N; at 3000 rpm the ceilings explode ×25 EXACT to 49348.022005 N and 12337.005501 N.' },
      { term: 'the force polygon', def: 'the head-to-tail walk of forces at one frequency. The reciprocating engine needs TWO of them: a primary polygon in cos θ and a secondary polygon in cos 2θ. The inline-4’s primary polygon closes 0 EXACT; its secondary polygon closes on the nonzero resultant 41800.677463 N.' },
      { term: 'the couple polygon', def: 'the same walk in force × arm, checked at a reference plane. The inline-4’s primary couples (arms 0/0.12/0.24/0.36 m) close 0 EXACT, and its secondary couples about the center close 0 EXACT. The inline-3 instead keeps a primary couple of √3 = 1.732051 × m·r·ω²·a = 7384.891510 N·m, plus a secondary couple of 1881.030486 N·m.' },
      { term: 'the inline-4 result', def: 'throws 0°/180°/180°/0°, firing order 1-3-4-2. Primary forces 0 EXACT. Primary couples 0 EXACT. Secondary couples 0 EXACT about the center. And secondary forces Σcos 2θ = 4 EXACT: 41800.677463 N through the center. Perfect primary balance, paid in secondary shake — the famous inline-4 hum.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 8.2', items: [
      { q: 'The secondary force of engine E8 differs from its primary force in two ways. Which pair is right?', options: ['it acts sideways across the bore, at the same frequency as the crank', 'it is bigger than the primary, at half the crank frequency', 'it acts along the bore, at the same frequency, with half the size', 'it acts along the bore, at TWICE the crank frequency, with 1/n of the size — one quarter here', 'it acts along the bore at twice the frequency with DOUBLE the primary’s size'], answer: 3, explain: 'The secondary is (F/n)·cos 2θ: same line (the bore), double frequency, 1/n the size — with n = 4 that is 493.480220 N against 1973.920880 N, exactly one quarter. Option A invents a sideways component the bore forbids; option B inverts both size and frequency; option C halves the size and forgets the frequency doubling; option E doubles the size — backwards, since 1/n divides.' },
      { q: 'Where does the PRIMARY force of a single cylinder peak, and where is it zero?', options: ['it peaks at θ = 0° and 180° (top and bottom dead center) and is zero at 90° and 270°', 'it peaks at θ = 90° and 270°, zero at 0° and 180°', 'it peaks four times per turn, at θ = 0°, 90°, 180° and 270°', 'it peaks at θ = 45° and 135° only, and never passes through zero', 'it never peaks — it is constant along the bore'], answer: 0, explain: 'F_P = m·r·ω²·cos θ peaks wherever |cos θ| = 1: at θ = 0° (+1973.920880 N) and θ = 180° (−1973.920880 N), and dies wherever cos θ = 0: 90° and 270°. Option B confuses the primary with the secondary’s mid-turn behavior; option C describes the SECONDARY’s four peaks per turn; option D is wrong because at θ = 45° the primary carries 1395.772840 N and it crosses zero at 90°/270°; option E forgets the cosine entirely.' },
      { q: 'The inline-4 with throws 0°/180°/180°/0° has exactly ONE unbalance left. Which ledger is it?', options: ['the primary forces — Σcos θ does not close', 'the secondary couples about the center', 'the secondary FORCE — 4 × 10450.169366 = 41800.677463 N through the center, with forces and couples otherwise 0 EXACT', 'the primary couple — the arms 0/0.12/0.24/0.36 m leave a rocking moment', 'nothing at all — the inline-4 is perfectly balanced at every frequency'], answer: 2, explain: 'The doubled throw angles are 0°, 360°, 360°, 0°, every cosine is +1, so Σcos 2θ = 4 EXACT and the four secondary peaks add through the center to 41800.677463 N. Every other ledger closes: primary forces Σcos θ = 0 EXACT, primary couples 0 EXACT, secondary couples 0 EXACT about the center. Option A names the inline-4’s greatest success, not its failure; option B misses that the symmetric arms cancel the secondary moments; option D is the inline-3’s disease, not the inline-4’s; option E is the myth the 41800.677463 N bill debunks — the famous inline-4 hum is real.' },
      { q: 'E8 spins from 600 rpm to 3000 rpm. What happens to its two force ceilings?', options: ['they grow ×5, matching the speed', 'they stay fixed — forces do not care about speed', 'they grow ×25 EXACT — speed ×5 squares into force: 49348.022005 N primary, 12337.005501 N secondary', 'the primary grows ×25 but the secondary stays at 493.480220 N', 'they shrink — a faster engine balances itself'], answer: 2, explain: 'Every term carries ω². Five times the speed multiplies ω by 5 and ω² by 25 EXACT, so BOTH ceilings grow ×25 together: 1973.920880 → 49348.022005 N and 493.480220 → 12337.005501 N. Option A forgets the square; option B forgets physics; option C tells only half the story — the secondary grows ×25 too, keeping its 1/n share; option E has it exactly backwards, which is precisely why secondaries rule high-rpm design.' },
      { q: 'The inline-3 (throws 0°/120°/240°, equal masses, arms 0/1a/2a) leaves what unbalanced?', options: ['both force polygons — the primary and secondary forces survive', 'the COUPLES — the forces die 0 EXACT at both frequencies, but a primary couple of 1.732051·m·r·ω²·a (7384.891510 N·m at the I4 numbers) and a secondary couple of 1881.030486 N·m survive', 'only the secondary force — 41800.677463 N through the center', 'nothing — three throws at 120° balance everything, couples included', 'the primary force only — the secondary dies'], answer: 1, explain: 'The cosines at 0°/120°/240° are +1, −0.5, −0.5 (sum 0), and the doubled angles 0°/240°/480° give +1, −0.5, −0.5 again (sum 0 EXACT) — both FORCE polygons close. But arms 0/1a/2a cannot sit symmetrically about the middle, so the couples survive: primary √3 = 1.732051 × m·r·ω²·a = 7384.891510 N·m, secondary −1.5 units = 1881.030486 N·m. Option A contradicts the zero sums; option C is the inline-4’s bill, not the inline-3’s; option D is the force-polygon optimism the couple ledger corrects; option E gets the survivors exactly backwards.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 8.2', sets: [
      { level: 'L1', questions: [
        { q: 'Engine E8 runs at N = 600 rpm. Compute the primary force F_P and the secondary force F_S at θ = 0° (top dead center), and the total shaking force there.',
          solution: [
            'Sol. Both formulas need the speed constants: ω = 62.831853 rad·s⁻¹, so ω² = 3947.841760, and the base is m·r·ω² = 5 × 0.10 × 3947.841760 = 1973.920880 N.',
            'Now, at θ = 0° the primary is F_P = 1973.920880 × cos 0° = 1973.920880 N, pointing up the bore toward the head.',
            'So, the secondary is F_S = (1973.920880/4) × cos 0° = 493.480220 N, pointing the SAME way — at TDC the two thumps gang up.',
            'Hence the total shaking force at θ = 0° is 1973.920880 + 493.480220 = 2467.401100 N, all of it along the line of stroke.',
            '∴ F_P = 1973.920880 N, F_S = +493.480220 N, total 2467.401100 N at θ = 0°.',
          ], answer: 'F_P 1973.920880 N + F_S 493.480220 N = 2467.401100 N along the bore at TDC — the engine’s biggest single thump.' },
        { q: 'Price the two forces at the crossover angles: F_P at θ = 60° and F_S at θ = 45° — and say what the secondary’s zero crossings at 45°/135° tell you about its frequency.',
          solution: [
            'Sol. Each force is its ceiling times its cosine: F_P = 1973.920880·cos θ and F_S = 493.480220·cos 2θ.',
            'Now, at θ = 60°: cos 60° = 0.5, so F_P = 1973.920880 × 0.5 = 986.960440 N — half the primary ceiling.',
            'So, at θ = 45°: cos 2θ = cos 90° = 0, so F_S = 0 N exactly — a dead crossing while the primary still pushes 1395.772840 N.',
            'The secondary also crosses zero at θ = 135°, 225° and 315° — four zero crossings per turn, where the primary has only two.',
            'Hence the crossing census is the frequency fingerprint: twice as many crossings means twice the frequency.',
            '∴ F_P(60°) = 986.960440 N; F_S(45°) = 0 N — four zero crossings per turn betray the secondary’s double frequency.',
          ], answer: 'F_P = 986.960440 N at 60°; F_S = 0 N at 45° — the secondary crosses zero four times per turn, which is the fingerprint of its double frequency.' },
        { q: 'Show that the piston’s acceleration peaks at top dead center, and price it from a = r·ω²(cos θ + cos 2θ/n). Why do both pieces peak together there?',
          solution: [
            'Sol. The two pieces are r·ω²·cos θ (amplitude 394.784176 m·s⁻²) and (r·ω²/n)·cos 2θ (amplitude 98.696044 m·s⁻²).',
            'Now, at θ = 0°: cos 0° = 1 for BOTH pieces — they peak simultaneously, so a_max = 394.784176 × (1 + 1/4) = 493.480220 m·s⁻².',
            'So, the peak equals (F_P + F_S)/m EXACT: 2467.401100/5 = 493.480220 m·s⁻² — the force ledger and the acceleration ledger agree.',
            'At BDC (θ = 180°) the cosines disagree: cos 180° = −1 but cos 360° = +1, so the pieces partially cancel and the acceleration is smaller.',
            'Hence TDC is the trampoline moment: the piston lands, stops, and turns with both pushes arriving at once.',
            '∴ a_max = 493.480220 m·s⁻² at θ = 0° — both pieces peak together at TDC, and the value is (F_P + F_S)/m EXACT.',
          ], answer: 'a_max = 493.480220 m·s⁻² at TDC — both cosines peak together there (the value is (F_P + F_S)/m EXACT); at BDC the pieces partially cancel.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Shorten the rod: rebuild E8 with l = 0.30 m so n = 3. Compute the new secondary ceiling and the new total shaking force at θ = 0°.',
          solution: [
            'Sol. The primary never notices the rod: F = m·r·ω² = 1973.920880 N stands.',
            'Now, the secondary ceiling is F/n: with n = 3 it is 1973.920880/3 = 657.973627 N — bigger than the n = 4 value of 493.480220 N.',
            'So, at θ = 0° both forces peak together: the total is 1973.920880 + 657.973627 = 2631.894507 N.',
            'The stubbier rod crooks harder, so the second harmonic grew: the TDC thump is heavier at the same speed.',
            'Hence 1/n bites hardest when n is small — the short rod is the loud rod.',
            '∴ n = 3: F_S max 657.973627 N; total at 0° 2631.894507 N.',
          ], answer: 'F_S max = 657.973627 N (was 493.480220 N); total at θ = 0° = 2631.894507 N — the shorter rod grew the secondary.' },
        { q: 'Lengthen the rod: rebuild E8 with l = 0.60 m so n = 6. Compute the secondary ceiling and the total at θ = 0°, and confirm the primary is untouched.',
          solution: [
            'Sol. Same primary ledger as always: m·r·ω² = 1973.920880 N, independent of n.',
            'Now, the secondary ceiling is F/n = 1973.920880/6 = 328.986813 N — one sixth of the primary.',
            'So, the total at θ = 0° is 1973.920880 + 328.986813 = 2302.907694 N.',
            'The secondary’s relative share fell from 1/4 to 1/6: a longer, lazier rod crooks less, so the second harmonic shrinks.',
            'Hence the design dial works both ways: n = 3 gave 657.973627 N, n = 4 gives 493.480220 N, n = 6 gives 328.986813 N.',
            '∴ n = 6: F_S max 328.986813 N; total at 0° 2302.907694 N; the primary stays 1973.920880 N.',
          ], answer: 'F_S max = 328.986813 N, total at θ = 0° = 2302.907694 N, primary unchanged at 1973.920880 N — longer rod, quieter secondary.' },
        { q: 'State the design read: what does the obliquity ratio buy the designer, and what does it cost? Ground both sides in your n = 3, 4, 6 numbers.',
          solution: [
            'Sol. The dial is n = l/r, and the secondary ceiling moves as 1/n.',
            'Now, the gains: n = 3 → 657.973627 N; n = 4 → 493.480220 N; n = 6 → 328.986813 N. Longer rods shrink the secondary thump monotonically.',
            'The primary ledger never moves — 1973.920880 N at every n — so the rod length trades ONLY against the fast wobble.',
            'So, the cost: a long rod makes the engine TALLER — l = 0.60 m against 0.30 m doubles the rod’s reach below the crank. That grows block height, weight, and the side-loads at the cylinder wall.',
            'Hence packaging votes too: the designer picks the smallest n the secondary budget allows, not the largest n the imagination allows.',
            '∴ Longer rods shrink the secondary (1/n: 657.973627 → 493.480220 → 328.986813 N) at the price of a taller, heavier block — a trade, never a free lunch.',
          ], answer: 'The obliquity ratio trades secondary force against engine height: n = 3/4/6 give secondary ceilings 657.973627/493.480220/328.986813 N while the primary stays 1973.920880 N — longer is quieter but taller.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The speed law: E8 spins from 600 rpm to 3000 rpm. Price both force ceilings at 3000 rpm, show the growth factor, and state the law.',
          solution: [
            'Sol. Speed ×5 multiplies ω by 5: ω grows 62.831853 → 314.159265 rad·s⁻¹.',
            'Now, every force carries ω², and 5² = 25 — the growth is ×25 EXACT.',
            'So, the primary ceiling: 1973.920880 × 25 = 49348.022005 N; the secondary ceiling: 493.480220 × 25 = 12337.005501 N.',
            'Both grew by the same factor — the 1/n ratio between them survives the speed change untouched.',
            'Hence the law: force grows with the SQUARE of speed — ×2 speed is ×4 force, ×5 speed is ×25 force.',
            '∴ At 3000 rpm: F_P max 49348.022005 N, F_S max 12337.005501 N — ×25 EXACT on both.',
          ], answer: 'F_P max 49348.022005 N and F_S max 12337.005501 N at 3000 rpm — ×25 EXACT on both, because force rides ω².',
          figures: [{ caption: 'the speed-squared ladder: at 600 rpm the ceilings are 1973.920880 N and 493.480220 N, nearly invisible at this scale; at 3000 rpm they are 49348.022005 N and 12337.005501 N — ×5 speed, ×25 EXACT force', svg: tomYS2() }] },
        { q: 'Both ceilings grew ×25 EXACT. So why do engineers say the SECONDARY matters more at speed? Answer with the numbers, not slogans.',
          solution: [
            'Sol. Compare what changed with what did not: the ratio and the absolutes.',
            'Now, the relative share never moved: F_S/F_P = 1/n = 1/4 at 600 rpm AND at 3000 rpm — 12337.005501 is still one quarter of 49348.022005.',
            'So, the ABSOLUTE numbers exploded: the secondary grew from 493.480220 N to 12337.005501 N — over twelve kilonewtons arriving FOUR times per revolution.',
            'And nothing riding the crank can fight it: a counterweight spins once per turn, while the secondary thumps twice per turn — the cure is deaf to the disease.',
            'Hence the fraction stayed but the base grew ×25, and the un-fightable part grew with it: that is what the secondaries-rule-at-speed slogan means.',
            '∴ Same 1/n share, ×25 EXACT bigger base, no crank-borne cure — the secondary’s absolute growth is why it rules at speed.',
          ], answer: 'The secondary’s relative share stays 1/n (one quarter), but its absolute force explodes ×25 EXACT to 12337.005501 N — and no crank-speed counterweight can chase its twice-per-turn rhythm.' },
        { q: 'Price the shaking force of E8 at θ = 90° and 600 rpm, and interpret the sign honestly.',
          solution: [
            'Sol. At θ = 90° the primary is F_P = 1973.920880 × cos 90° = 0 N — the crank’s shadow vanishes.',
            'Now, the secondary at θ = 90°: cos 2θ = cos 180° = −1, so F_S = 493.480220 × (−1) = −493.480220 N.',
            'So, the total shaking force at mid-turn is −493.480220 N: the engine pushes BACKWARD, toward the crank, with no primary help at all.',
            'The minus sign is not bookkeeping noise — it is the secondary working alone, and it visits that size twice per revolution.',
            'Hence a single-cylinder engine rocks fore-and-aft even at the angles where the primary sleeps.',
            '∴ At θ = 90°: F_P = 0, F_S = −493.480220 N — the engine pushes backward mid-turn on the secondary’s own ticket.',
          ], answer: 'F_P = 0, F_S = −493.480220 N: at θ = 90° the engine pushes BACKWARD — the secondary alone, mid-turn, twice per revolution.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Run the inline-4’s four ledgers with numbers: throws 0°/180°/180°/0°, m = 2 kg, r = 0.045 m (m·r = 0.09), n = 3.4, N = 6000 rpm (ω² = 394784.176036), arms 0/0.12/0.24/0.36 m. Report all four polygons.',
          solution: [
            'Sol. Per cylinder: the primary peak is m·r·ω² = 0.09 × 394784.176036 = 35530.575843 N; the secondary peak is 0.09 × 394784.176036/3.4 = 10450.169366 N.',
            'Now, primary forces: cosines +1, −1, −1, +1 → Σcos θ = 0 EXACT.',
            'Primary couples about cylinder 1: arms 0/0.12/0.24/0.36 m against (+1, −1, −1, +1) → in units of m·r·ω²·a the sum is 0 − 0.12 − 0.24 + 0.36 = 0 EXACT.',
            'So, secondary forces: the doubled angles are 0°/360°/360°/0°, cosines +1, +1, +1, +1 → Σcos 2θ = 4 EXACT: 4 × 10450.169366 = 41800.677463 N through the center.',
            'Secondary couples about the center: arms −1.5a/−0.5a/+0.5a/+1.5a against four EQUAL forces → (−1.5 − 0.5 + 0.5 + 1.5) = 0 EXACT.',
            'Hence three polygons close 0 EXACT and one closes on the honest nonzero resultant: the secondary force.',
            '∴ Primary forces 0 EXACT; primary couples 0 EXACT; secondary forces 4 EXACT = 41800.677463 N; secondary couples 0 EXACT about the center.',
          ], answer: 'Primary forces 0 EXACT, primary couples 0 EXACT, secondary couples 0 EXACT — and the secondary force alone survives: 4 × 10450.169366 = 41800.677463 N through the center.',
          figures: [{ caption: 'the two inline-4 walks: the primary walk (+35530.575843, −35530.575843, −35530.575843, +35530.575843 N) returns to 0 EXACT, while the secondary walk (four steps of +10450.169366 N) ends at 41800.677463 N', svg: tomYS1() }] },
        { q: 'Verify the per-cylinder peaks and the exact addition: show m·r·ω² = 35530.575843 N, m·r·(ω²/n) = 10450.169366 N, and 4 × 10450.169366 = 41800.677463 N EXACT.',
          solution: [
            'Sol. First the base: m·r = 2 × 0.045 = 0.09 EXACT per cylinder, and ω² = 394784.176036 at 6000 rpm.',
            'Now, the primary peak: 0.09 × 394784.176036 = 35530.575843 N.',
            'The secondary peak: 0.09 × 394784.176036/3.4 = 10450.169366 N — one 3.4th of the primary.',
            'So, the four secondary peaks add through the center, all pointing up-bore together: 4 × 10450.169366 = 41800.677463 N EXACT.',
            'Hence the primary peaks would have added the same way if the throws had let them — but +35530.575843 − 35530.575843 − 35530.575843 + 35530.575843 = 0 EXACT.',
            '∴ 35530.575843 N primary per cylinder cancels in ± pairs; 10450.169366 N secondary per cylinder adds fourfold to 41800.677463 N EXACT.',
          ], answer: 'm·r·ω² = 35530.575843 N, m·r·(ω²/n) = 10450.169366 N, and the four secondaries sum to 41800.677463 N EXACT — the arithmetic the whole inline-4 verdict rides.' },
        { q: 'The firing-order sentence: with throws 0°/180°/180°/0°, explain why firing order 1-3-4-2 spaces the power strokes evenly every 180° of the 720° four-stroke cycle.',
          solution: [
            'Sol. Each cylinder fires once per 720° cycle, so four cylinders need one firing every 720°/4 = 180°.',
            'Now, the crank geometry decides who CAN fire when: cylinders 1 and 4 reach TDC together (throws both 0°), and cylinders 2 and 3 reach TDC together (throws both 180°). Those paired events come twice per revolution, at crank angles 0° and 180°.',
            'Over the 720° cycle those paired TDC events land at 0°, 180°, 360° and 540° — four evenly spaced slots.',
            'So, assign the cylinders to the slots in the order 1-3-4-2: cylinder 1 at 0°, cylinder 3 at 180°, cylinder 4 at 360°, cylinder 2 at 540°.',
            'Hence every slot gets exactly one power stroke, and no cylinder fires twice before all four have fired once.',
            '∴ Throws 0°/180°/180°/0° offer TDC events every 180°; firing order 1-3-4-2 fills them evenly — one power stroke every 180° of the 720° cycle.',
          ], answer: 'TDC events come every 180° (1&4 together, then 2&3 together, twice per revolution); order 1-3-4-2 assigns one firing to each of the four slots 0°/180°/360°/540° — even firing.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Run the inline-3 ledger: throws 0°/120°/240°, equal masses, arms 0/1a/2a. Show both force polygons close 0 EXACT, then price the primary couple and the secondary couple about the center at the I4 register numbers (m·r = 0.09, a = 0.12 m, ω² = 394784.176036, n = 3.4).',
          solution: [
            'Sol. Primary cosines at 0°/120°/240°: +1, −0.5, −0.5 — the primary force polygon closes 0 EXACT.',
            'Now, secondary cosines at the doubled angles 0°/240°/480°: +1, −0.5, −0.5 — the secondary force polygon ALSO closes 0 EXACT.',
            'But couples read force × arm: about the center the arms are −1a/0/+1a, and the balance that killed the forces leaves moments behind.',
            'So, the primary couple: magnitude √3 = 1.732051 × m·r·ω²·a = 1.732051 × 0.09 × 394784.176036 × 0.12 = 7384.891510 N·m — rocking end-to-end once per turn.',
            'The secondary couple about the center: −1.5 × m·r·(ω²/n)·a = 1.5 × 0.09 × (394784.176036/3.4) × 0.12 = 1881.030486 N·m — smaller, at double frequency.',
            'Hence the inline-3 trades forces for couples: everything straight dies, everything rocking lives.',
            '∴ Forces 0 EXACT (primary AND secondary); primary couple 7384.891510 N·m; secondary couple 1881.030486 N·m.',
          ], answer: 'Both force polygons close 0 EXACT, but the couples survive: primary 1.732051·m·r·ω²·a = 7384.891510 N·m and secondary 1881.030486 N·m — the inline-3 rocks instead of pushing.' },
        { q: 'The essay: seat 8.1’s polygons worked for rotating masses. State plainly why the reciprocating ledger needs FOUR polygons (two frequencies × force AND couple), and walk each polygon’s closing vector in the inline-4 case — which three closed, and on what did the fourth close?',
          solution: [
            'Sol. A rotating mass has ONE rhythm — its force turns with the crank — and one ledger pair (force, couple): two polygons sufficed in seat 8.1.',
            'Now, a reciprocating mass has TWO rhythms, cos θ at crank speed and cos 2θ at double speed. Each rhythm owns a force polygon AND a couple polygon: 2 × 2 = 4.',
            'The frequencies differ, so no single polygon can close them together: a walk in cos θ_i and a walk in cos 2θ_i land on different sums for the same throws.',
            'So, the inline-4’s four closings: the primary force polygon closed 0 EXACT (Σcos θ = +1 − 1 − 1 + 1 = 0).',
            'The primary couple polygon closed 0 EXACT (0 − 0.12 − 0.24 + 0.36 = 0), and the secondary couple polygon closed 0 EXACT about the center (−1.5 − 0.5 + 0.5 + 1.5 = 0).',
            'The fourth — the secondary FORCE polygon — closed on a nonzero resultant: Σcos 2θ = 4 EXACT, 4 × 10450.169366 = 41800.677463 N through the center.',
            'Hence the honest bookkeeping: three sealed polygons, one open bill. The bill is structural, not clerical, because doubling the angles scrambles every arrangement that sealed the primary.',
            '∴ Four polygons because two frequencies × force and couple; three closed 0 EXACT, the fourth closed on 41800.677463 N — the inline-4’s honest, structural residue.',
          ], answer: 'Two frequencies × (force, couple) = four polygons; the inline-4 closes three at 0 EXACT and the secondary force polygon on 41800.677463 N — a structural residue no throw arrangement can seal while the firing stays even.',
          figures: [{ caption: 'the essay’s walks, drawn: the primary walk closes at 0 EXACT while the secondary walk stops at 41800.677463 N — three polygons sealed, one open bill', svg: tomYS1() }] },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the seat as an examiner: state the two ceilings of E8, the four-polygon recipe, the inline-4 verdict with its numbers, and hand the chapter to seat 8.3 with the fraction question.',
          solution: [
            'Sol. The two ceilings of engine E8 at 600 rpm: primary 1973.920880 N (= 200π²) and secondary 493.480220 N (= 50π²), both along the bore, at crank and double frequency.',
            'Now, the four-polygon recipe: at each frequency (cos θ and cos 2θ) check the FORCE polygon and the COUPLE polygon — two frequencies × two ledgers = four walks.',
            'The inline-4 verdict: throws 0°/180°/180°/0° close primary forces 0 EXACT, primary couples 0 EXACT and secondary couples 0 EXACT — and pay 4 × 10450.169366 = 41800.677463 N of secondary force through the center: perfect primary balance, the famous inline-4 hum.',
            'The inline-3 glance: forces all 0 EXACT, couples alive — 7384.891510 N·m primary and 1881.030486 N·m secondary. Every arrangement trades somewhere.',
            'So, the residue cannot be thrown away by geometry — it must be countered or endured, and countering it fully costs friction, weight and money.',
            'Hence the hand-off: seat 8.3 answers the fraction question — how much of the piston’s force SHOULD you cancel (the fraction c), and where does the rest go?',
            '∴ Ceilings 1973.920880 N and 493.480220 N; four polygons; the inline-4 pays 41800.677463 N; seat 8.3 opens the fraction-c question.',
          ], answer: 'The seat pinned ceilings 1973.920880 N and 493.480220 N, the four-polygon recipe (two frequencies × force and couple), the inline-4 verdict 0/0/0/41800.677463 N — and hands seat 8.3 the fraction-c question: how much shake should you cancel, and where does the rest go?' },
      ] },
    ] },
  ],
}


// seat 8.3 (tom803), ENG RUN 51 — theory-of-machines ch.8 'Balancing of Rotating
// and Reciprocating Masses', lesson 'Partial Balancing and the Honest Residue'.
// Born ELI5 (amendment 17): tiny sentences, one idea each, home-first analogies
// BEFORE every technical name (a see-saw you cannot level, only choose which way
// it tips; one heavy bag vs two half-bags; a merry-go-round; jump-rope),
// name-and-gloss bolding at first use, warm coach voice — with the Cengage
// anchors kept: formal callouts open with the official sentence and gain an
// 'In five-year-old words' line inside the same box; exercise solutions keep
// the Sol./Now,/So,/Hence/∴ staircase, unnumbered. Authored by the orchestrator
// direct-write (the RUN 47/48/49/50 precedent) on the banked spec
// (spec-tom803.md) after the swarm wave died empty twice across the fast tier.
// Every number rides scripts/pin_check_tm8.py at 6 dp exactly, at engine truth,
// g = 9.81 m·s⁻² wherever weight appears.
// REGISTER E8 (carried from seat 8.2, N = 600 rpm): m = 5 kg reciprocating,
//   r = 0.10 m, ω = 62.831853 rad·s⁻¹, ω² = 3947.841760.
//   Primary ceiling F = m·r·ω² = 1973.920880 N (= 200π²); secondary ceiling
//   F/n = 493.480220 N (= 50π²) at n = 4.
// REGISTER B8 (partial balance): a rotating balance mass of fraction c opposite
//   the crank (m_B·r_B = c·m·r). Residual along the bore (1−c)·F·cos θ;
//   perpendicular into the frame c·F·sin θ. Resultant magnitude
//   F·√((1−c)²cos²θ + c²sin²θ); max over θ = F·max(c, 1−c).
//   c = ½ → bore 986.960440·cos θ, cross 986.960440·sin θ, resultant CONSTANT
//   F/2 = 986.960440 N at EVERY angle (the min-max optimum: ½ < ⅔ = ⅓ maxes
//   1315.947253 < ¾ max 1480.440660); m_B = 2.5 kg @ 0.10 m (m_B·r_B = 0.25
//   kg·m EXACT). c = ⅔ → bore peak 657.973627 N, cross peak 1315.947253 N.
//   Hammer-blow glance: the cross component c·F·sin θ peaks 986.960440 N at
//   c = ½ — the locomotive's rail-load variation.
// REGISTER V90 (the 90° V-twin glance): bores along x̂ and ŷ, ONE shared crank:
//   F_net = F·(cos θ, sin θ) — magnitude F = 1973.920880 N CONSTANT at every θ
//   (verified at 0/30/45/60/90/137°); ONE counter-mass m_B·r_B = m·r = 0.5
//   kg·m opposite the crank kills the primary ENTIRELY; residue = secondary
//   (F/4)·cos 2θ along the diagonal (x̂ − ŷ), peak (F/4)·√2 = 697.886420 N.
// REGISTER R5 (the radial-5 glance): 5 cylinders at 72° spacing, equal m, one
//   crank plane: resultant = (n/2)·F rotating (the complex-exponential term)
//   = 2.5·F rotating = 4934.802201 N
//   (verified EXACT at θ = 0/30/45°); balanceable by m_B·r_B = (n/2)·m·r =
//   1.25 kg·m opposite the crank. Bore pieces at θ = 0 along x̂: 1, 0.095492,
//   0.654508, 0.654508, 0.095492 — the sum 2.5 EXACT.
// REGISTER LANCHESTER (on the inline-4 I4 of seat 8.2): two counter-rotating
//   shafts at twice engine speed (12000 rpm = 1256.637061 rad·s⁻¹ at N = 6000),
//   each carrying m_b·r_b = m·r/(2n) = 0.09/6.8 = 0.013235 kg·m (0.264706 kg
//   @ 0.05 m); cancellation 2·m_b·r_b·(2ω)² = 41800.677463 N EXACT — the
//   inline-4's secondary shaking force killed by machinery, not geometry.
// CHAPTER WITNESSES (the ledger close): 8.1's polygons closed EXACTLY —
//   1.04 EXACT @ 202.619865° and 0.538145 @ 311.987212° against 1.0 EXACT @
//   53.130102° and 0.807217 @ 131.987212°; 8.2 priced the piston (1973.920880 /
//   493.480220 N ceilings; the inline-4's lone 41800.677463 N).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every
// drawing are OURS; no book figure or example appears here.


// ------------------------------------------------------------------
// helper family tomZ — palette c411, font f411 (seat 8.3 only)
// ------------------------------------------------------------------
const c411 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#315f5c', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff' }
const f411 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomZSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomZTxt = (x: number, y: number, s: string, size = 13, color = c411.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f411}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomZLine = (x1: number, y1: number, x2: number, y2: number, color = c411.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomZCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c411.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomZDot = (x: number, y: number, color = c411.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomZArrow = (x1: number, y1: number, x2: number, y2: number, color = c411.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomZLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomZHalo = (x: number, y: number, s: string, size = 13, color = c411.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f411}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomZPoly = (pts: [number, number][], color = c411.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomZRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c411.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomZPill = (cx: number, cy: number, s: string, size = 11.5, color = c411.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#f0f4ee" stroke="${c411.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f411}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}
const tomZBadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#f0f4ee" stroke="${c411.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f411}" font-size="11" fill="${c411.ink}" text-anchor="middle" font-weight="700">${s}</text>`

// ------------------------------------------------------------------
// body figure F1 — the fraction-c mechanism: the balance mass and the
// two residue arrows on one frame
// ------------------------------------------------------------------
const tomZF1 = (): string => {
  const g: string[] = []
  g.push(tomZTxt(400, 20, 'PARTIAL BALANCE — A DIAL CALLED c BETWEEN BORE THUMP AND CROSS PUSH', 11.5, c411.ink))
  const cx = 170, cy = 250, RD = 70, LD = 300
  const th = (40 * Math.PI) / 180
  const px = cx + RD * Math.cos(th), py = cy - RD * Math.sin(th)
  const rodDx = Math.sqrt(LD * LD - (cy - py) * (cy - py))
  const pinx = px + rodDx
  g.push(tomZHalo(80, 56, 'scale: 700 px per metre of engine', 9.5, c411.mid, 'start'))
  // bore axis
  g.push(tomZLine(80, cy, 720, cy, c411.sep, 1.4, '6 5'))
  g.push(tomZHalo(718, 262, 'bore axis (the line of stroke)', 9.5, c411.mid, 'end'))
  // crank circle + arm + crank pin
  g.push(tomZCirc(cx, cy, RD, 'none', c411.sep, 1.6, '5 5'))
  g.push(tomZDot(cx, cy, c411.ink, 5))
  g.push(tomZLine(cx, cy, px, py, c411.ink, 3.5))
  g.push(tomZDot(px, py, c411.teal, 5.5))
  g.push(tomZHalo(px + 14, py - 12, 'the crank at θ', 9.8, c411.ink, 'start'))
  // the balance mass OPPOSITE the crank (θ + 180°)
  const bx = cx - RD * Math.cos(th), by = cy + RD * Math.sin(th)
  g.push(tomZCirc(bx, by, 15, c411.amber, c411.ink, 2))
  g.push(tomZHalo(bx, by + 44, 'the balance mass c·m', 9.8, c411.amber))
  g.push(tomZHalo(bx, by + 58, 'opposite the crank', 9.5, c411.mid))
  // rod + piston
  g.push(tomZLine(px, py, pinx, cy, c411.tealInk, 4))
  g.push(tomZRect(pinx - 30, 224, 60, 52, c411.panel, c411.ink, 2, 4))
  g.push(tomZDot(pinx, cy, c411.ink, 4.5))
  g.push(tomZHalo(pinx, 212, 'piston — m along the bore', 9.8, c411.ink))
  // residue arrow 1: ALONG the bore (what survives of the primary)
  g.push(tomZArrow(pinx + 34, 160, pinx + 150, 160, c411.teal, 3.5))
  g.push(tomZHalo(pinx + 92, 148, '(1−c)·F·cos θ along the bore', 9.8, c411.tealInk))
  // residue arrow 2: ACROSS the bore (the new push the balance mass buys)
  g.push(tomZArrow(pinx + 34, 330, pinx + 34, 240, c411.amber, 3.5))
  g.push(tomZHalo(pinx + 46, 356, 'c·F·sin θ across the bore', 9.8, c411.amber, 'start'))
  g.push(tomZHalo(pinx + 46, 370, '(the hammer-blow direction)', 9.5, c411.mid, 'start'))
  // the dial badge
  g.push(tomZBadge(560, 96, 'c'))
  g.push(tomZHalo(578, 92, 'm_B·r_B = c·m·r', 9.8, c411.ink, 'start'))
  g.push(tomZHalo(578, 106, 'c = 0 → nothing balanced', 9.5, c411.mid, 'start'))
  g.push(tomZHalo(578, 120, 'c = 1 → the cross inherits all', 9.5, c411.mid, 'start'))
  g.push(tomZPill(400, 414, 'balance the bore, buy the cross: c·m opposite the crank cancels c of the primary and adds c·F·sin θ across', 11))
  return tomZSvg(800, 440, 'Partial balancing mechanism: a crank at theta with a reciprocating piston on the bore axis and a rotating balance mass of fraction c times m opposite the crank; the surviving bore push (1 minus c) times F times cos theta points along the bore and the new cross push c times F times sin theta points across it.', g)
}

// ------------------------------------------------------------------
// body figure F2 — the resultant-vs-θ chart: c = ½ constant against c = ⅔
// ------------------------------------------------------------------
const tomZF2 = (): string => {
  const g: string[] = []
  g.push(tomZTxt(400, 20, 'TWO PRICES OF THE SAME DIAL — c = ½ FLAT, c = ⅔ BREATHING', 11.5, c411.ink))
  const X = (deg: number): number => 90 + (deg / 360) * 640
  const Y = (v: number): number => 320 - (v / 1400) * 250
  // gridlines
  for (const v of [0, 350, 700, 1050, 1400]) {
    g.push(tomZLine(90, Y(v), 740, Y(v), c411.sep, 1, '3 4'))
    g.push(tomZHalo(84, Y(v) + 4, `${v}`, 9.5, c411.mid, 'end'))
  }
  g.push(tomZHalo(84, 62, 'N', 9.5, c411.mid, 'end'))
  for (let d = 0; d <= 360; d += 60) {
    g.push(tomZLine(X(d), 332, X(d), 336, c411.sep, 1.3))
    g.push(tomZHalo(X(d), 350, `${d}°`, 9.5, c411.mid))
  }
  // the c = ½ constant resultant 986.960440 N
  g.push(tomZLine(X(0), Y(986.96044), X(360), Y(986.96044), c411.teal, 3.2))
  g.push(tomZHalo(430, 74, 'c = ½: CONSTANT 986.960440 N at every angle', 10, c411.tealInk))
  // the c = ⅔ breathing curve
  const F = 1973.92088
  const c23: [number, number][] = []
  for (let d = 0; d <= 360; d += 4) {
    const t = (d * Math.PI) / 180
    const r = F * Math.sqrt(((1 / 3) * Math.cos(t)) ** 2 + ((2 / 3) * Math.sin(t)) ** 2)
    c23.push([X(d), Y(r)])
  }
  g.push(tomZPoly(c23, c411.amber, 3))
  g.push(tomZHalo(600, 56, 'c = ⅔: 657.973627 → 1315.947253 N', 10, c411.amber))
  // markers
  g.push(tomZDot(X(0), Y(657.973627), c411.amber, 4.5))
  g.push(tomZDot(X(90), Y(1315.947253), c411.amber, 4.5))
  g.push(tomZHalo(X(90) + 8, Y(1315.947253) + 16, 'cross peak 1315.947253 N', 9.5, c411.amber, 'start'))
  g.push(tomZHalo(X(0) + 8, Y(657.973627) + 16, 'bore peak 657.973627 N', 9.5, c411.amber, 'start'))
  g.push(tomZPill(400, 396, 'at c = ½ the residue stops breathing — a smooth rotating push; at c = ⅔ it inhales and exhales twice a turn', 11))
  return tomZSvg(800, 430, 'Resultant residual force over one revolution for two balance fractions: at c equals one half the resultant is a constant 986.960440 newtons at every angle; at c equals two thirds it breathes between a bore peak of 657.973627 newtons at theta zero and a cross peak of 1315.947253 newtons at theta ninety degrees.', g)
}

// ------------------------------------------------------------------
// body figure F3 — the min-max V: worst-case resultant vs c
// ------------------------------------------------------------------
const tomZF3 = (): string => {
  const g: string[] = []
  g.push(tomZTxt(400, 20, 'THE MIN-MAX LAW — WORST-CASE RESULTANT F·max(c, 1−c) BOTTOMS AT c = ½', 11.5, c411.ink))
  const X = (c: number): number => 110 + c * 580
  const Y = (v: number): number => 320 - (v / 2100) * 240
  // gridlines
  for (const v of [0, 700, 1400, 1973.92088]) {
    g.push(tomZLine(100, Y(v), 720, Y(v), c411.sep, 1, '3 4'))
    g.push(tomZHalo(94, Y(v) + 4, v === 1973.92088 ? '1973.92' : `${v}`, 9.5, c411.mid, 'end'))
  }
  g.push(tomZHalo(94, 62, 'N', 9.5, c411.mid, 'end'))
  for (const c of [0, 0.25, 0.5, 0.75, 1]) {
    g.push(tomZLine(X(c), 332, X(c), 336, c411.sep, 1.3))
    g.push(tomZHalo(X(c), 350, c === 0.5 ? '0.5' : `${c}`, 9.5, c411.mid))
  }
  g.push(tomZHalo(410, 372, 'the balance fraction c', 10, c411.mid))
  // the V: from F at c=0 down to F/2 at c=0.5, back up to F at c=1
  g.push(tomZPoly([[X(0), Y(1973.92088)], [X(0.5), Y(986.96044)], [X(1), Y(1973.92088)]], c411.teal, 3.2))
  // candidate points
  const cand: [number, number, string][] = [
    [1 / 3, 1315.947253, 'c = ⅓ → 1315.947253'],
    [0.5, 986.96044, 'c = ½ → 986.960440 (the floor)'],
    [2 / 3, 1315.947253, 'c = ⅔ → 1315.947253'],
    [0.75, 1480.44066, 'c = ¾ → 1480.440660'],
  ]
  for (const [c, v, s] of cand) {
    g.push(tomZDot(X(c), Y(v), c411.amber, 5))
    g.push(tomZHalo(X(c) + (c < 0.5 ? 10 : -10), Y(v) + (c < 0.5 ? -26 : -12), s, 9.5, c411.amber, c < 0.5 ? 'start' : 'end'))
  }
  g.push(tomZDot(X(0), Y(1973.92088), c411.red, 4.5))
  g.push(tomZDot(X(1), Y(1973.92088), c411.red, 4.5))
  g.push(tomZHalo(X(0) + 10, Y(1973.92088) - 12, 'c = 0: the full 1973.920880 N thump', 9.5, c411.red, 'start'))
  g.push(tomZPill(410, 404, 'fear the worst-case total push? balance HALF — the V bottoms at 986.960440 N, exactly F/2', 11))
  return tomZSvg(800, 440, 'The min-max law: the worst-case resultant over a revolution plotted against the balance fraction c from 0 to 1, a V shape from 1973.920880 newtons at c equals zero down to the minimum 986.960440 newtons at c equals one half and back up, with candidate points at one third, two thirds and three quarters.', g)
}

// ------------------------------------------------------------------
// body figure F4 — the V-90 twin: two bores at 90°, one crank, the
// constant-magnitude rotating resultant
// ------------------------------------------------------------------
const tomZF4 = (): string => {
  const g: string[] = []
  g.push(tomZTxt(400, 20, 'THE 90° V-TWIN — TWO PISTONS, ONE CRANK, ONE SMOOTH ROTATING PUSH', 11.5, c411.ink))
  const cx = 210, cy = 250, RD = 60, L = 150
  // bore axes x̂ (right) and ŷ (up)
  g.push(tomZLine(cx - 60, cy, cx + 380, cy, c411.sep, 1.6, '6 5'))
  g.push(tomZLine(cx, cy + 90, cx, cy - 160, c411.sep, 1.6, '6 5'))
  g.push(tomZHalo(cx + 386, cy + 4, 'cylinder 1 bore (x̂)', 9.8, c411.mid, 'end'))
  g.push(tomZHalo(cx + 6, cy - 166, 'cylinder 2 bore (ŷ)', 9.8, c411.mid, 'start'))
  // crank at 30° + the shared crank pin
  const th = (30 * Math.PI) / 180
  const px = cx + RD * Math.cos(th), py = cy - RD * Math.sin(th)
  g.push(tomZCirc(cx, cy, RD, 'none', c411.sep, 1.5, '5 5'))
  g.push(tomZLine(cx, cy, px, py, c411.ink, 3.5))
  g.push(tomZDot(px, py, c411.teal, 5.5))
  g.push(tomZHalo(px + 12, py + 62, 'one shared crank', 9.8, c411.ink, 'start'))
  // piston 1 along x̂, piston 2 along ŷ
  g.push(tomZRect(px + 90, 232, 46, 36, c411.panel, c411.ink, 1.8, 3))
  g.push(tomZLine(px, py, px + 90, cy, c411.tealInk, 3))
  g.push(tomZRect(192, py - 130, 36, 46, c411.panel, c411.ink, 1.8, 3))
  g.push(tomZLine(px, py, cx, py - 84, c411.tealInk, 3))
  g.push(tomZHalo(px + 114, 226, 'piston 1', 9.5, c411.ink))
  g.push(tomZHalo(184, py - 118, 'piston 2', 9.5, c411.ink, 'end'))
  // the resultant F·(cos θ, sin θ): same length at four θ snapshots
  const snap = [30, 60, 90, 120]
  snap.forEach((deg, k) => {
    const t = (deg * Math.PI) / 180
    g.push(tomZArrow(cx, cy, cx + L * Math.cos(t), cy - L * Math.sin(t), c411.orange, k === 0 ? 3.6 : 2.4))
  })
  g.push(tomZHalo(cx + L * Math.cos((30 * Math.PI) / 180) + 8, cy - L * Math.sin((30 * Math.PI) / 180) - 6, 'F_net: 1973.920880 N, SAME length at 30°/60°/90°/120°', 9.8, '#6d28d9', 'start'))
  g.push(tomZHalo(cx + 130, cy + 60, 'a constant push that merely TURNS — verified at 0/30/45/60/90/137°', 9.5, c411.mid, 'start'))
  // the counter-mass opposite the crank
  const bx = cx - RD * Math.cos(th), by = cy + RD * Math.sin(th)
  g.push(tomZCirc(bx, by, 14, c411.amber, c411.ink, 2))
  g.push(tomZHalo(bx - 4, by + 34, 'ONE counter-mass, m_B·r_B = 0.5 kg·m', 9.8, c411.amber, 'start'))
  g.push(tomZPill(400, 414, 'a rotating push is the easiest to kill: one counter-mass ends the whole primary — the residue is the little diagonal secondary', 11))
  return tomZSvg(800, 440, 'The 90 degree V-twin: two cylinder bores at right angles sharing one crank; piston one pushes along the horizontal bore and piston two along the vertical bore; their vector sum is a constant-magnitude rotating push of 1973.920880 newtons drawn at four crank angles, killable by a single counter-mass opposite the crank.', g)
}

// ------------------------------------------------------------------
// body figure F5 — the radial-5 star collapsing to one rotating push
// ------------------------------------------------------------------
const tomZF5 = (): string => {
  const g: string[] = []
  g.push(tomZTxt(400, 20, 'THE RADIAL-5 — FIVE BORES AT 72° COLLAPSE INTO ONE ROTATING PUSH', 11.5, c411.ink))
  const cx = 210, cy = 250, L = 110
  // the five bore directions (72° apart), force vectors at θ = 0:
  // each bore at φ_k carries F·cos(θ−φ_k) along its own direction; at θ=0
  // the pieces along x̂ are 1, 0.095492, 0.654508, 0.654508, 0.095492 (×F)
  const dirs = [0, 72, 144, 216, 288]
  const pieces = [1, 0.095492, 0.654508, 0.654508, 0.095492]
  dirs.forEach((deg, k) => {
    const t = (deg * Math.PI) / 180
    const ex = cx + L * Math.cos(t), ey = cy - L * Math.sin(t)
    g.push(tomZLine(cx, cy, ex, ey, c411.sep, 1.5, '5 4'))
    g.push(tomZDot(ex, ey, c411.teal, 4.5))
    const mag = pieces[k] * 130
    const fx = cx + mag * Math.cos(t), fy = cy - mag * Math.sin(t)
    g.push(tomZArrow(cx, cy, fx, fy, k === 0 ? c411.orange : c411.amber, 3))
    g.push(tomZHalo(fx + 14 * Math.cos(t), fy - 10, `${pieces[k]}`, 9.5, c411.ink, k === 0 ? 'middle' : 'start'))
  })
  g.push(tomZHalo(cx, cy + 22, 'the crank plane — one disc, five bores', 9.8, c411.ink))
  // the head-to-tail horizontal walk: 1 + 0.095492 + 0.654508 + 0.654508 + 0.095492 = 2.5 EXACT
  const x0 = 430, y0 = 210, S = 110
  let acc = 0
  const walk: [number, number][] = []
  for (const p of pieces) { acc += p; walk.push([x0 + acc * S, y0]) }
  g.push(tomZLine(x0, y0 + 46, x0 + 2.5 * S, y0 + 46, c411.sep, 1.2, '4 4'))
  for (let k = 0; k < pieces.length; k++) {
    const xa = x0 + pieces.slice(0, k).reduce((a, b) => a + b, 0) * S
    const xb = x0 + pieces.slice(0, k + 1).reduce((a, b) => a + b, 0) * S
    g.push(tomZArrow(xa, y0, xb, y0, k === 0 ? c411.orange : c411.amber, 3))
    g.push(tomZHalo((xa + xb) / 2, pieces[k] < 0.5 ? y0 + 16 : y0 - 10, `${pieces[k]}`, 9.5, c411.ink))
  }
  g.push(tomZDot(x0 + 2.5 * S, y0, c411.red, 5))
  g.push(tomZHalo(x0 + 2.5 * S, y0 + 62, 'the walk lands on 2.5 EXACT — 2.5·F = 4934.802201 N rotating', 9.8, c411.red, 'end'))
  g.push(tomZHalo(x0 + 4, y0 + 86, 'head-to-tail at θ = 0°', 9.5, c411.mid, 'start'))
  g.push(tomZPill(400, 404, 'many pistons, one rotating residue: ONE counter-mass m_B·r_B = 1.25 kg·m opposite the crank — the radial aero-engine’s secret', 11))
  return tomZSvg(800, 440, 'The radial five-cylinder engine: five bores spaced 72 degrees in one crank plane; at theta zero the five primary pieces along the horizontal are 1, 0.095492, 0.654508, 0.654508 and 0.095492 times F, drawn head-to-tail summing to 2.5 exactly, a rotating push of 4934.802201 newtons.', g)
}

// ------------------------------------------------------------------
// body figure F6 — the Lanchester pair: two counter-rotating shafts at 2ω
// ------------------------------------------------------------------
const tomZF6 = (): string => {
  const g: string[] = []
  g.push(tomZTxt(400, 20, 'THE LANCHESTER PAIR — TWO SHAFTS AT TWICE CRANK SPEED EAT THE SECONDARY', 11.5, c411.ink))
  const cx = 400, cy = 240, L = 120
  const t2 = (30 * Math.PI) / 180 // 2θ = 60°
  // shaft A at +2θ, shaft B at −2θ
  const ax = cx + L * Math.cos(t2), ay = cy - L * Math.sin(t2)
  const bx = cx + L * Math.cos(t2), by = cy + L * Math.sin(t2)
  g.push(tomZDot(cx, cy, c411.ink, 5))
  g.push(tomZArrow(cx, cy, ax, ay, c411.teal, 3.4))
  g.push(tomZArrow(cx, cy, bx, by, c411.orange, 3.4))
  g.push(tomZHalo(ax + 8, ay - 8, 'shaft A at +2θ', 9.8, c411.tealInk, 'start'))
  g.push(tomZHalo(bx + 8, by + 16, 'shaft B at −2θ', 9.8, '#b45309', 'start'))
  g.push(tomZHalo(cx, cy + 40, 'two shafts, counter-rotating at TWICE engine speed (12000 rpm at N = 6000)', 9.8, c411.ink))
  // decomposition of shaft A: bold x-piece, dashed y-piece
  const yx = cx + L * Math.cos(t2)
  g.push(tomZArrow(cx, cy, yx, cy, c411.teal, 4.2))
  g.push(tomZLine(ax, ay, yx, cy, c411.teal, 1.6, '4 4'))
  // decomposition of shaft B: bold x-piece (adds!), dashed y-piece (cancels)
  g.push(tomZArrow(cx, cy, yx, cy, c411.orange, 4.2))
  g.push(tomZLine(bx, by, yx, cy, c411.orange, 1.6, '4 4'))
  g.push(tomZHalo(yx + 12, cy + 22, 'the two cross-pieces (dashed) cancel each other', 9.5, c411.mid, 'start'))
  g.push(tomZHalo(yx - 14, cy - 58, 'the two bore-pieces ADD: 2·m_b·r_b·(2ω)² = 41800.677463 N EXACT', 9.8, c411.ink, 'end'))
  // the engine's own secondary shake, opposed
  g.push(tomZArrow(cx - 170, cy, cx - 30, cy, c411.red, 4))
  g.push(tomZHalo(cx - 176, cy - 14, 'the inline-4’s secondary shake', 9.8, c411.red, 'start'))
  g.push(tomZHalo(cx - 176, cy + 20, '41800.677463 N at 2θ', 9.8, c411.red, 'start'))
  g.push(tomZBadge(150, 120, '2ω'))
  g.push(tomZHalo(168, 116, 'each shaft carries m_b·r_b = 0.013235 kg·m', 9.5, c411.ink, 'start'))
  g.push(tomZHalo(168, 130, '(0.264706 kg @ 0.05 m)', 9.5, c411.mid, 'start'))
  g.push(tomZPill(400, 414, 'the same size as the enemy, always opposite, always at 2θ: the secondary is killed by MACHINERY, not geometry', 11))
  return tomZSvg(800, 440, 'The Lanchester balance pair: two shafts counter-rotating at twice engine speed carrying 0.013235 kilogram metres each; their cross components cancel and their bore components add to 41800.677463 newtons exactly, always opposite the inline-four engine’s secondary shaking force.', g)
}

// ------------------------------------------------------------------
// solution figure S1 — the c = ⅔ re-price against the c = ½ constant
// ------------------------------------------------------------------
const tomZS1 = (): string => {
  const g: string[] = []
  g.push(tomZTxt(400, 20, 'RE-PRICING THE DIAL — c = ⅓ vs c = ½ vs c = ⅔, PIECES AND RESULTANTS', 11.5, c411.ink))
  const X = (deg: number): number => 90 + (deg / 360) * 620
  const Y = (v: number): number => 215 - (v / 1500) * 155
  for (const v of [0, 500, 1000, 1500]) {
    g.push(tomZLine(90, Y(v), 720, Y(v), c411.sep, 1, '3 4'))
    g.push(tomZHalo(84, Y(v) + 4, `${v}`, 9.5, c411.mid, 'end'))
  }
  for (let d = 0; d <= 360; d += 60) {
    g.push(tomZLine(X(d), 365, X(d), 369, c411.sep, 1.3))
    g.push(tomZHalo(X(d), 382, `${d}°`, 9.5, c411.mid))
  }
  const F = 1973.92088
  // c = ⅔ bore piece (1−c)·F·cos θ = 657.973627·cos θ
  const bore: [number, number][] = []
  for (let d = 0; d <= 360; d += 4) bore.push([X(d), Y(657.973627 * Math.cos((d * Math.PI) / 180))])
  g.push(tomZPoly(bore, c411.teal, 2.4))
  g.push(tomZHalo(560, Y(657.973627) - 8, 'c = ⅔ bore: 657.973627·cos θ', 9.8, c411.tealInk))
  // c = ⅔ cross piece c·F·sin θ = 1315.947253·sin θ
  const cross: [number, number][] = []
  for (let d = 0; d <= 360; d += 4) cross.push([X(d), Y(1315.947253 * Math.sin((d * Math.PI) / 180))])
  g.push(tomZPoly(cross, c411.amber, 2.4, 'none', '6 4'))
  g.push(tomZHalo(560, Y(1315.947253) - 8, 'c = ⅔ cross: 1315.947253·sin θ (the max marker)', 9.8, c411.amber))
  // c = ½ constant circle 986.960440
  g.push(tomZLine(X(0), Y(986.96044), X(360), Y(986.96044), c411.orange, 3))
  g.push(tomZHalo(560, 129, 'c = ½: the constant 986.960440 N — the min-max floor', 9.8, '#6d28d9'))
  g.push(tomZDot(X(90), Y(1315.947253), c411.amber, 4.5))
  g.push(tomZHalo(X(90) + 8, Y(1315.947253) - 8, '1315.947253 N', 9.5, c411.amber, 'start'))
  g.push(tomZPill(400, 404, 'the ⅔ bargain: the bore thump falls to 657.973627 N but the cross push climbs to 1315.947253 N — worse in the worst case', 11))
  return tomZSvg(800, 420, 'Solution chart: for the balance fraction two thirds the bore residue 657.973627 times cos theta and the cross residue 1315.947253 times sin theta are drawn against the constant 986.960440 newton resultant of one half; the worst case 1315.947253 newtons is marked at ninety degrees.', g)
}

// ------------------------------------------------------------------
// solution figure S2 — the Lanchester cancellation ledger
// ------------------------------------------------------------------
const tomZS2 = (): string => {
  const g: string[] = []
  g.push(tomZTxt(400, 20, 'THE CANCELLATION LEDGER — ENGINE SHAKE vs THE PAIR’S SUM, NET 0 EXACT', 11.5, c411.ink))
  const y = 210
  // the engine's secondary shake (left arrow)
  g.push(tomZArrow(240, y, 480, y, c411.red, 5))
  g.push(tomZHalo(360, y - 16, 'the engine’s secondary: 41800.677463 N at 2θ', 10.5, c411.red))
  // the pair's sum (right arrow, equal and opposite)
  g.push(tomZArrow(560, y, 320, y, c411.teal, 5))
  g.push(tomZHalo(440, y + 26, 'the pair’s bore-sum: −41800.677463 N, always opposite', 10.5, c411.tealInk))
  // the two shaft arrows decomposed (small schematic)
  const cx = 400, cy = 110, L = 62
  const t2 = (30 * Math.PI) / 180
  g.push(tomZDot(cx, cy, c411.ink, 4))
  g.push(tomZArrow(cx, cy, cx + L * Math.cos(t2), cy - L * Math.sin(t2), c411.teal, 2.6))
  g.push(tomZArrow(cx, cy, cx + L * Math.cos(t2), cy + L * Math.sin(t2), c411.orange, 2.6))
  g.push(tomZLine(cx + L * Math.cos(t2), cy - L * Math.sin(t2), cx + L * Math.cos(t2), cy, c411.teal, 1.4, '3 3'))
  g.push(tomZLine(cx + L * Math.cos(t2), cy + L * Math.sin(t2), cx + L * Math.cos(t2), cy, c411.orange, 1.4, '3 3'))
  g.push(tomZHalo(cx + L * Math.cos(t2) + 12, cy + 4, 'cross-pieces: cancel — bore-pieces: add', 9.5, c411.ink, 'start'))
  g.push(tomZHalo(cx - 40, cy + 40, 'each shaft m_b·r_b = 0.013235 kg·m at 12000 rpm', 9.5, c411.mid, 'start'))
  g.push(tomZPill(400, 300, 'net force on the frame: 41800.677463 − 41800.677463 = 0 EXACT — the hum-free four', 11))
  return tomZSvg(800, 340, 'The Lanchester cancellation ledger: the inline-four engine’s secondary shaking force of 41800.677463 newtons and the balance pair’s equal opposite sum drawn as opposing arrows; the two counter-rotating shafts above show cross components canceling and bore components adding; the net force is zero exactly.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonTom803: Lesson = {
  id: 'tom-partial-balancing-honest-residue',
  number: '8.3',
  title: 'Partial Balancing and the Honest Residue',
  concepts: ['the balance fraction c', 'the constant residue', 'the min-max choice', 'the hammer blow', 'the V-90 primary balance', 'the radial (n/2) law', 'the Lanchester shafts', 'the honest residue'],
  objectives: [
    'Set up the partial-balance model: a rotating balance mass of fraction c opposite the crank, with the bore residue (1−c)·F·cos θ and the cross push c·F·sin θ.',
    'Prove the c = ½ constant-residue result: the resultant is F/2 = 986.960440 N at every angle, and state the min-max law F·max(c, 1−c).',
    'Run the balance ledgers of the 90° V-twin and the radial-5: one rotating resultant each, killed by one counter-mass (0.5 kg·m and 1.25 kg·m).',
    'Size the Lanchester pair on the inline-4: two counter-rotating shafts at twice engine speed carrying 0.013235 kg·m each, cancelling 41800.677463 N EXACT.',
  ],
  prerequisites: ['tom-reciprocating-primary-secondary'],
  sources: ['eng-tm-ch08-reciprocating-ground', 'eng-tm-ch08-wiki-engine-balance', 'gate-2026-me-syllabus'],
  blocks: [
    { kind: 'para', text: 'Seat 8.2 left a bill on the table. The single cylinder still thumps its bed with 1973.920880 N of primary shake, and the inline-4 still hums its famous 41800.677463 N hum. Seat 8.1 taught us the craft for rotating iron: arrange masses, close the polygons, done. But a reciprocating mass is not rotating iron. You cannot cancel its push by clever geometry alone — the four polygons said so. Here is the grown-up news, and it is oddly hopeful: you cannot make the residue vanish, but you can CHOOSE where it lives. Engineers put a dial on the problem. The dial is called the **balance fraction** — written c, a number from 0 to 1. Think of a see-saw you cannot level. You cannot make the tilt go away. But you can choose WHICH way it leans, and how hard. That choice is this whole lesson.' },
    { kind: 'figure', caption: 'fig 8.3.1 — the partial-balance mechanism: a rotating balance mass of c·m opposite the crank cancels c of the primary along the bore, leaving (1−c)·F·cos θ along it and a NEW push c·F·sin θ across it.', svg: tomZF1() },
    { kind: 'heading', text: 'The fraction c' },
    { kind: 'para', text: 'Start with the trick itself. Bolt a rotating mass onto the crank, directly OPPOSITE the crank pin. Give it just enough heft: its mass-times-radius product is c·m·r, where m is the reciprocating mass, r is the crank radius, and c is the fraction we are choosing. At c = 1 the balance mass is a full m·r — the size of the whole reciprocating unbalance. At c = 0 there is no balance mass at all. Every choice in between is a partial answer. Now watch that rotating mass push. A rotating mass pushes outward once per turn, along the line from the shaft center through itself. Its push has a component ALONG the bore and a component ACROSS the bore. That split is the whole story.' },
    { kind: 'para', text: 'Count the two pieces at crank angle θ. The balance mass sits opposite the crank, so its along-the-bore piece points AGAINST the primary force, and its size is c·F·cos θ, where F = m·r·ω² = 1973.920880 N is the primary ceiling from seat 8.2. Along the bore, the ledger reads: primary F·cos θ minus balance c·F·cos θ — what survives is (1−c)·F·cos θ. The bigger you set c, the smaller the bore thump. But the same rotating push also has a piece ACROSS the bore: c·F·sin θ. The primary never had any cross-bore push at all — the bore guides the piston, so its force lived on one line. The balance mass just gave the engine a NEW push, sideways, where none existed before. One sentence keeps the trade: balance the bore, buy the cross.' },
    { kind: 'figure', caption: 'fig 8.3.2 — the resultant residue over one revolution at two dial settings: c = ½ gives a CONSTANT 986.960440 N at every angle; c = ⅔ breathes between the bore peak 657.973627 N at θ = 0° and the cross peak 1315.947253 N at θ = 90°.', svg: tomZF2() },
    { kind: 'para', text: 'Now the miracle setting, walked slowly. Put c = ½. The along-the-bore residue is (½)·F·cos θ = 986.960440·cos θ, because 1−c = c = ½. The across-the-bore push is c·F·sin θ = 986.960440·sin θ. Add them as vectors. The resultant is √((½·cos θ)² + (½·sin θ)²)·F = (½)·F — because cos²θ + sin²θ = 1 at EVERY angle. The thump stops being a thump. It becomes a smooth, constant push of F/2 = 986.960440 N that merely TURNS with the crank, once per revolution. Feel the difference in your hands. A push that grows and shrinks shakes a mounting bolt loose. A push that stays the same size and spins around is just — a merry-go-round. Steady, predictable, survivable.' },
    { kind: 'para', text: 'And here is the part worth saying twice, because it deserves it. A rotating push can be cancelled by ANOTHER rotating mass — that is the seat-8.1 craft, polygons and all. Look at where our constant push came from: it came FROM the balance mass itself. The residue IS the rotating push of the balance mass. We bolted on c·m of rotating iron to fight a reciprocating force, and the leftover is exactly the rotating iron’s own push, spinning neatly at F/2. The books call this the **rotating-residue equivalence** — at c = ½ the residual system of a partially balanced engine is a pure rotating unbalance. Nothing is hidden. Nothing is lost. The shake changed clothes, and the new clothes are the kind we know how to handle.' },
    { kind: 'callout', tone: 'definition', title: 'Partial balancing, formally and in five-year-old words', text: 'A fraction c of the reciprocating mass of a single-cylinder engine is balanced by a rotating mass c·m placed opposite the crank (m_B·r_B = c·m·r). The residual system is a rotating unbalance of magnitude F·√((1−c)²cos²θ + c²sin²θ), which peaks at F·max(c, 1−c) over the revolution. In five-year-old words: you cannot level the see-saw, but you can pick WHICH way it leans. Balance all the bore (c = 1) and the lean moves entirely across. Balance none (c = 0) and the lean stays entirely along. Pick c = ½ and the lean becomes a steady spin that never changes size — half is the lean that never changes.' },
    { kind: 'heading', text: 'The min-max choice' },
    { kind: 'para', text: 'If the constant push is not available to you — or you simply want the guarantee — ask the worst-case question: over a whole revolution, how BIG can the resultant get? The resultant is F·√((1−c)²cos²θ + c²sin²θ). Scan θ from 0 to 360° and the largest value is F·max(c, 1−c): at θ = 0° only the bore piece survives, giving (1−c)·F; at θ = 90° only the cross piece survives, giving c·F. The worst case is the bigger of the two. That is the **min-max choice** — minimize the maximum. Put the candidates on the dial. At c = ⅓ the worst case is (⅔)·F = 1315.947253 N. At c = ½ it is (½)·F = 986.960440 N. At c = ⅔ it is (⅔)·F = 1315.947253 N again. At c = ¾ it is (¾)·F = 1480.440660 N. And at c = 0 or c = 1 the worst case is the whole ceiling, 1973.920880 N.' },
    { kind: 'para', text: 'Plot those numbers and a V appears, bottoming exactly at c = ½. The design law falls out in one line: if the worst-case TOTAL push is what you fear, balance HALF. Not two-thirds — that trades a 657.973627 N bore for a 1315.947253 N cross and the worst case climbs by a third. Not three-quarters — the bore falls to 493.480220 N, a tempting number, but the cross climbs to 1480.440660 N and something in the frame now carries three-quarters of the original shake. The V does not care which side you feed it: max(c, 1−c) punishes every move away from ½, in either direction, at the same slope. Fig 8.3.3 draws the whole law, with the four candidate settings plotted on it. One picture, one rule: fear the worst case, pick the bottom of the V.' },
    { kind: 'figure', caption: 'fig 8.3.3 — the min-max law: worst-case resultant F·max(c, 1−c) against the dial c, a V from 1973.920880 N at c = 0 down to the floor 986.960440 N at c = ½ and back up, with the candidates 1315.947253 / 1315.947253 / 1480.440660 N plotted.', svg: tomZF3() },
    { kind: 'heading', text: 'The hammer blow' },
    { kind: 'para', text: 'Now the locomotive’s twist on the same dial. On a locomotive the bore lies horizontal, along the rails. The along-the-bore residue shakes the engine fore-and-aft — uncomfortable, but the rails barely feel it. The CROSS push c·F·sin θ, though, acts VERTICALLY. It slams the wheel set down into the rail and then lifts it, twice per revolution. The books give this vertical pound its own name: the **hammer blow**. At c = ½ the hammer blow peaks at 986.960440 N per wheel set. Rail engineers cared about this number more than about anything else in the balancing ledger, because a rail that gets hammered fatigues, and a bridge that gets hammered bounces. The famous locomotive balancing debates of the early twentieth century were, at heart, arguments about where to set one dial.' },
    { kind: 'para', text: 'So the engineer’s dial has a second reading. More c: the bore goes quieter AND the rails get hammered harder. Less c: the rails rest easy AND the fore-and-aft thump grows. There is no setting with no residue anywhere — the honest sentence of this whole seat: the residue never vanishes, it moves. A goods locomotive that pounds bridges all day might be dialed differently from a fast passenger engine that mostly shakes itself. The dial is a choice, the min-max law prices every choice, and the hammer-blow ledger tells you WHO pays. That is what honest design looks like: not a magic number, but a named trade.' },
    { kind: 'heading', text: 'The V-twin glance' },
    { kind: 'para', text: 'The single cylinder taught us the dial. Now two glances at cleverer layouts — engines that use GEOMETRY to shrink the residue before any balance mass is bolted on. First, the 90° **V-twin**: two cylinders whose bores sit at right angles, sharing ONE crank pin. Cylinder 1 pushes F·cos θ along the horizontal bore. Cylinder 2 pushes F·cos(θ−90°) = F·sin θ along the vertical bore. Add the two vectors: the sum is F·(cos θ, sin θ). Its size is F·√(cos²θ + sin²θ) = F — CONSTANT, at every single angle. Check it against the register: the engine verifies F = 1973.920880 N at θ = 0°, 30°, 45°, 60°, 90° and 137° alike. The two pistons’ pushes trade size back and forth, but their SUM never breathes. It just turns, once per revolution, like a clock hand that never changes length.' },
    { kind: 'para', text: 'And a constant push that turns is the EASIEST thing in this chapter to kill. That is the seat-8.1 craft again: a rotating unbalance yields to ONE counter-mass opposite it. Here the counter-mass needs m_B·r_B = m·r = 0.5 kg·m, placed opposite the crank — one mass, one kill, the primary gone ENTIRELY. No dial, no trade, no fraction. The geometry did the work that c was doing in the single. What survives? Only the secondary, small and fast: (F/n)·cos 2θ, size F/n = 493.480220 N, acting along the diagonal direction between the two bores (the x̂ − ŷ line). Its peak reaches (F/4)·√2 = 697.886420 N. That little diagonal ripple is the V-90’s famous smoothness, priced: the engine that purrs still hums a small fast song at twice crank speed. Fig 8.3.4 draws the rotating push and the one-mass kill.' },
    { kind: 'figure', caption: 'fig 8.3.4 — the 90° V-twin: bores along x̂ and ŷ sharing one crank; the resultant F·(cos θ, sin θ) drawn at 30°/60°/90°/120° with the SAME length 1973.920880 N; ONE counter-mass m_B·r_B = 0.5 kg·m opposite the crank kills the primary entirely; the residue is the diagonal secondary, peak 697.886420 N.', svg: tomZF4() },
    { kind: 'heading', text: 'The radial glance' },
    { kind: 'para', text: 'Push the same idea further and something beautiful collapses out. Take n cylinders all in ONE crank plane, their bores fanned evenly around the shaft — the radial engine. For the five-cylinder case the bores sit 72° apart. Give every cylinder the same reciprocating mass m and the same crank radius r, one shared crank. Each cylinder pushes along ITS OWN bore direction φ_k with strength F·cos(θ−φ_k). Five different lines, five different strengths. It looks like a mess. It is not. The vector sum of five evenly fanned unit vectors is ZERO, and what remains is a single rotating term: the resultant is a single rotating term of (n/2)·F — one fixed-length push turning with the crank — for n = 5, a pure rotating push of 2.5·F = 4934.802201 N. The engine verifies it: at θ = 0° the five bore pieces along x̂ are 1, 0.095492, 0.654508, 0.654508 and 0.095492 times F, and they add to 2.5 EXACT. The same EXACT closing holds at θ = 30° and 45°.' },
    { kind: 'para', text: 'Walk the head-to-tail sum yourself in fig 8.3.5: five segments of sizes 1, 0.095492, 0.654508, 0.654508, 0.095492 laid end to end along x̂ land exactly on 2.5. All that wobbling mess collapses into ONE rotating push — and one rotating push yields to one counter-mass: m_B·r_B = (n/2)·m·r = 1.25 kg·m opposite the crank. That is the **radial (n/2) law**, and it is the radial aero-engine’s secret: many pistons, one rotating residue, one counterweight. The primary force ledger closes with a single bolted mass. The price moves elsewhere — couples and the mechanics of hanging nine cylinders off one crank throw — but the FORCE ledger is this clean, and the radial engines that flew the early airmail routes purred for exactly this reason.' },
    { kind: 'figure', caption: 'fig 8.3.5 — the radial-5 star: five bores at 72° in one crank plane; at θ = 0° the five primary pieces 1, 0.095492, 0.654508, 0.654508, 0.095492 (×F) walk head-to-tail along x̂ to the single resultant 2.5·F = 4934.802201 N, rotating — killable by m_B·r_B = 1.25 kg·m.', svg: tomZF5() },
    { kind: 'heading', text: 'The Lanchester shafts' },
    { kind: 'para', text: 'Back to the inline-4’s stubborn bill. Seat 8.2 proved its 41800.677463 N secondary force cannot be cancelled by any clever arrangement of crank throws — the four-polygon recipe closed three ledgers EXACT and left the fourth open, structurally. Geometry has given what it had. So give the problem MACHINERY instead. Bolt two small shafts into the crankcase, spun by the crank itself, counter-rotating at TWICE engine speed. At N = 6000 rpm the crank turns ω = 628.318531 rad·s⁻¹, so each shaft turns 12000 rpm — 2ω = 1256.637061 rad·s⁻¹. Give each shaft an unbalance m_b·r_b = m·r/(2n) = 0.09/6.8 = 0.013235 kg·m — at r_b = 0.05 m that is 0.264706 kg per shaft, a pair of modest spinning rings. Why twice the speed? Because the secondary force runs on cos 2θ: to shadow it, your killer must turn twice as fast.' },
    { kind: 'para', text: 'Now watch the pair work. Each shaft’s push is m_b·r_b·(2ω)², rotating at 2θ and −2θ respectively. Decompose each push into a bore piece (along the cylinders) and a cross piece (sideways). The two cross pieces are equal, opposite, and dash each other out — nothing sideways survives. The two bore pieces point the SAME way, so they ADD: 2·m_b·r_b·(2ω)² = 41800.677463 N EXACT. Read that number. It is EXACTLY the inline-4’s secondary shaking force — the same size, always opposite, always at 2θ, because it was DESIGNED from the same formula. The engine shakes; the pair answers; the frame feels 41800.677463 − 41800.677463 = 0 EXACT. The **Lanchester shafts**, named for Frederick Lanchester, kill the secondary by machinery, not geometry. Every hum-free inline-4 you have ever ridden carried this quiet pair (or its cousin) humming at 12000 rpm inside the crankcase. Fig 8.3.6 draws the kill, and fig 8.3.2’s constant circle is the single-cylinder cousin of the same trade.' },
    { kind: 'figure', caption: 'fig 8.3.6 — the Lanchester pair: two counter-rotating shafts at twice engine speed (12000 rpm), each carrying m_b·r_b = 0.013235 kg·m (0.264706 kg @ 0.05 m); cross-pieces cancel, bore-pieces add to 2·m_b·r_b·(2ω)² = 41800.677463 N EXACT, always opposite the engine’s secondary shake.', svg: tomZF6() },
    { kind: 'callout', tone: 'insight', title: 'The honest residue', text: 'Every scheme in this chapter leaves something, and the craft is choosing WHICH something. The single at c = ½ trades the bore thump for a constant rotating push of 986.960440 N — smooth, killable, still there. The c = ⅔ bargain cuts the bore to 657.973627 N and buys a 1315.947253 N cross. The 90° V-twin leaves a diagonal secondary peaking at 697.886420 N. The radial-5 leaves nothing in the primary force ledger at all — 2.5·F = 4934.802201 N rotating, one counter-mass, done — but pays in couples and in the mechanics of one shared crank plane. The Lanchester pair kills the inline-4’s 41800.677463 N secondary exactly, at the price of two fast shafts, their friction, their weight and their maintenance. A design is honest when it NAMES its residue. A design that claims none is lying about something.' },
    { kind: 'heading', text: 'The chapter’s ledger closed' },
    { kind: 'para', text: 'Stand back and read the whole chapter as one walk. Seat 8.1 arranged rotating iron in two planes: the reference-plane craft turned four masses into two corrections, and the polygons closed EXACTLY — 1.04 EXACT @ 202.619865° and 0.538145 @ 311.987212° against the unbalances 1.0 EXACT @ 53.130102° and 0.807217 @ 131.987212°, both walks landing inside 1e−12. Seat 8.2 priced the piston: two ceilings along one line — 1973.920880 N at crank frequency, 493.480220 N at double frequency — and the inline-4 bought perfect primary balance (three polygons at 0 EXACT) for the price of one structural 41800.677463 N secondary through the center. Seat 8.3 chose the residue: the dial c, the constant 986.960440 N at c = ½, the min-max law F·max(c, 1−c), the hammer blow on the rails, and the two glances where geometry itself turns a mess into one rotating push — the V-90’s 1973.920880 N killed by 0.5 kg·m, the radial-5’s 4934.802201 N killed by 1.25 kg·m — and, when geometry ran out, the Lanchester pair’s exact 41800.677463 N kill by machinery.' },
    { kind: 'para', text: 'The balancing arc ends here, on a simple hierarchy. Forces before speeds: know what pushes, then what wobbles, then — only then — what spins. Chapter 9 takes the next step and spins a new top: the **gyroscopic couple**, the push a spinning wheel gives you when you TURN it. A flywheel resists tilting. A spinning aeroplane propeller swings the nose when the pilot banks. A motorcycle leans into a corner partly because its wheels are gyros. The spinning iron we spent eight chapters balancing now whispers back the moment we rotate its axis. Bring the rotating-mass craft of seat 8.1 — you will need every polygon.' },
    { kind: 'terms', items: [
      { term: 'the balance fraction c', def: 'the dial from 0 to 1: a rotating mass c·m opposite the crank (m_B·r_B = c·m·r) cancels c of the primary along the bore and adds c·F·sin θ across it. E8 at c = ½ needs m_B = 2.5 kg @ 0.10 m — m_B·r_B = 0.25 kg·m EXACT.' },
      { term: 'the constant residue', def: 'the c = ½ miracle: bore residue 986.960440·cos θ and cross push 986.960440·sin θ compose to a CONSTANT F/2 = 986.960440 N rotating at every angle — a thump turned into a merry-go-round, and the residue IS the balance mass’s own rotating push.' },
      { term: 'the min-max choice', def: 'the worst-case resultant over a revolution is F·max(c, 1−c): 1315.947253 N at c = ⅓ and ⅔, 986.960440 N at c = ½, 1480.440660 N at c = ¾. The V bottoms at ½ — fear the worst case, balance HALF.' },
      { term: 'the hammer blow', def: 'the cross push c·F·sin θ acting vertically on a locomotive, slamming the rails twice per revolution: peak 986.960440 N at c = ½, 657.973627 N at c = ⅓. Quieter rails mean a stronger bore thump, and the reverse — the residue never vanishes, it moves.' },
      { term: 'the rotating-residue equivalence', def: 'at c = ½ the residual system of the partially balanced single is a PURE rotating unbalance of F/2 = 986.960440 N — the seat-8.1 craft applies to it directly, because a rotating push yields to one opposite rotating mass.' },
      { term: 'the V-90 primary balance', def: 'two bores at 90° on ONE crank sum to F·(cos θ, sin θ): 1973.920880 N CONSTANT at 0/30/45/60/90/137°, killed by ONE counter-mass m_B·r_B = m·r = 0.5 kg·m. The residue is the diagonal secondary (F/4)·cos 2θ, peak (F/4)·√2 = 697.886420 N.' },
      { term: 'the radial (n/2) law', def: 'n equal cylinders at 72° (n = 5) in one crank plane sum to (n/2)·F = 2.5·F = 4934.802201 N rotating — the bore pieces 1 + 0.095492 + 0.654508 + 0.654508 + 0.095492 = 2.5 EXACT at θ = 0° — killed by m_B·r_B = (n/2)·m·r = 1.25 kg·m.' },
      { term: 'the Lanchester shafts', def: 'two counter-rotating shafts at TWICE engine speed (12000 rpm = 1256.637061 rad·s⁻¹ at N = 6000), each m_b·r_b = 0.013235 kg·m (0.264706 kg @ 0.05 m): cross-pieces cancel, bore-pieces add to 2·m_b·r_b·(2ω)² = 41800.677463 N EXACT — the inline-4’s secondary killed by machinery, not geometry.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 8.3', items: [
      { q: 'A single-cylinder engine with F = m·r·ω² = 1973.920880 N is dialed to c = ½. What does the frame feel?', options: ['a constant rotating push of F/2 = 986.960440 N at every crank angle', 'a bore thump of 986.960440 N that alternates fore-and-aft with nothing across the bore', 'a cross push of 1973.920880 N and no bore push at all', 'perfect balance — zero residue at every angle', 'a push that swings between 493.480220 N and 1480.440660 N twice per turn'], answer: 0, explain: 'At c = ½ the bore residue 986.960440·cos θ and the cross push 986.960440·sin θ compose to √(cos²θ + sin²θ)·(986.960440) = F/2, CONSTANT, rotating once per turn. Option B forgets that the cross piece exists at ½; option C is the c = 1 case; option D denies the residue the whole seat is about; option E invents a breathing pattern that belongs to no setting — the whole point of ½ is that the resultant never breathes.' },
      { q: 'You fear the WORST-CASE total push on the frame over a revolution. Which dial setting minimizes it, and what is the law?', options: ['c = ⅔, because balancing two thirds kills the bore almost completely', 'c = 1, because a fully balanced bore cannot shake anything', 'the min-max law F·max(c, 1−c) bottoms at c = ½, giving 986.960440 N', 'c = 0, because the honest baseline is the smallest residue', 'any c — the worst case is always 1973.920880 N regardless of the dial'], answer: 2, explain: 'The worst case over a revolution is F·max(c, 1−c): the larger of the bore peak (1−c)·F at θ = 0° and the cross peak c·F at θ = 90°. That V bottoms where c = 1−c, at c = ½, giving (½)·F = 986.960440 N; the ⅓/⅔ candidates sit at 1315.947253 N and ¾ sits at 1480.440660 N. Option A and C’s 1315.947253 N is a third WORSE; option B is c = 1, the whole 1973.920880 N across the bore; option D keeps the full thump along the bore; option E ignores the dial the chapter exists to teach.' },
      { q: 'Bolt a balance mass of fraction c opposite the crank. Where does its push appear on the ledger?', options: ['a piece c·F·cos θ against the primary along the bore AND a new piece c·F·sin θ across the bore', 'entirely along the bore, cancelling exactly c of the primary with nothing left over', 'entirely across the bore, since it opposes the crank', 'it doubles the primary force at θ = 0° and cancels it at 90°', 'it cancels the secondary force directly, at twice crank frequency'], answer: 0, explain: 'A rotating mass pushes outward once per turn; opposite the crank its bore piece c·F·cos θ points against the primary, leaving (1−c)·F·cos θ along the bore, while its cross piece c·F·sin θ is a NEW sideways push the piston never had. Option B forgets the cross piece entirely; option C has the geometry backwards — opposite the crank means the bore piece fights the primary; option D inverts the cosine; option E confuses the primary craft with the secondary’s Lanchester kill, which needs shafts at twice crank speed.' },
      { q: 'The 90° V-twin shares ONE crank between two bores at right angles. What is its primary-force ledger?', options: ['the two primary pushes cancel to zero at every angle — nothing left to balance', 'the primary breathes between 0 and 1973.920880 N twice per turn, exactly like the single cylinder', 'the bores at 90° make the primary act at twice crank frequency', 'the V needs the full Lanchester pair to hold any primary balance at all', 'the sum F·(cos θ, sin θ) is a CONSTANT-magnitude ROTATING push of 1973.920880 N, killable by ONE counter-mass of m_B·r_B = 0.5 kg·m, leaving a diagonal secondary peak of 697.886420 N'], answer: 4, explain: 'Cylinder 1 pushes F·cos θ along x̂ and cylinder 2 pushes F·sin θ along ŷ; the sum has magnitude F√(cos²θ + sin²θ) = F = 1973.920880 N at EVERY angle (verified at 0/30/45/60/90/137°) and rotates like a clock hand — so one counter-mass m_B·r_B = m·r = 0.5 kg·m opposite the crank kills it entirely. Option A is the wish, not the ledger; option B is the single cylinder’s disease; option C confuses primary with secondary; option D imports machinery where geometry already won — the Lanchester pair is the inline-4’s cure, and the V’s true residue is the 697.886420 N diagonal secondary.' },
      { q: 'The Lanchester pair that cures the inline-4’s 41800.677463 N secondary shake is sized and timed how?', options: ['two counter-rotating shafts at crank speed, each carrying m_b·r_b = 0.013235 kg·m', 'two counter-rotating shafts at TWICE engine speed (12000 rpm at N = 6000), each carrying m_b·r_b = 0.013235 kg·m, whose bore-pieces add to 2·m_b·r_b·(2ω)² = 41800.677463 N EXACT against the shake', 'one single counter-rotating shaft at twice engine speed carrying 0.026470 kg·m', 'two co-rotating shafts at twice engine speed, each 0.264706 kg @ 0.05 m, cancelling by pure symmetry', 'two counter-rotating shafts at half engine speed, each 0.013235 kg·m, tuned by resonance'], answer: 1, explain: 'The secondary runs on cos 2θ, so the killer must turn at 2Θ: two shafts COUNTER-rotating at 2ω = 1256.637061 rad·s⁻¹ (12000 rpm), each m_b·r_b = m·r/(2n) = 0.09/6.8 = 0.013235 kg·m. Their cross-pieces cancel; their bore-pieces add to 2·m_b·r_b·(2ω)² = 41800.677463 N EXACT, always opposite the engine. Option A is too slow by half; option C loses the cross-piece cancellation; option D’s co-rotating pair leaves a rotating residue instead of a clean kill; option E invents a resonance the design never needs — the timing is exact, not tuned.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 8.3', sets: [
      { level: 'L1', questions: [
        { q: 'Engine E8 (F = 1973.920880 N) is dialed to c = ½. Write the two residue pieces as functions of θ and show the resultant is constant.',
          solution: [
            'Sol. The dial: m_B·r_B = c·m·r with c = ½. The bore residue is (1−c)·F·cos θ and the cross push is c·F·sin θ.',
            'Now, with 1−c = c = ½: bore 986.960440·cos θ and cross 986.960440·sin θ, both in newtons.',
            'So, the resultant is √((986.960440·cos θ)² + (986.960440·sin θ)²) = 986.960440·√(cos²θ + sin²θ).',
            'Hence, since cos²θ + sin²θ = 1 at every angle, the resultant is 986.960440 N — F/2 — CONSTANT, rotating once per revolution.',
            '∴ The c = ½ residue is a constant rotating push of 986.960440 N: the thump became a merry-go-round.',
          ], answer: 'bore 986.960440·cos θ N, cross 986.960440·sin θ N; resultant √((986.960440·cos θ)² + (986.960440·sin θ)²) = 986.960440 N = F/2, CONSTANT at every θ — a rotating push, not a thump.' },
        { q: 'Size the balance mass for E8 at c = ½, and state the mass-times-radius product exactly.',
          solution: [
            'Sol. The dial law: m_B·r_B = c·m·r, with E8’s m = 5 kg and r = 0.10 m.',
            'Now, m_B·r_B = 0.5 × 5 × 0.10 = 0.25 kg·m EXACT.',
            'So, one honest packaging: put it all at the crank radius, r_B = 0.10 m → m_B = 0.25/0.10 = 2.5 kg.',
            'Hence, the balance mass is 2.5 kg @ 0.10 m opposite the crank (any m_B·r_B = 0.25 kg·m pairing works — e.g. 5 kg @ 0.05 m).',
            '∴ m_B·r_B = 0.25 kg·m EXACT; 2.5 kg @ 0.10 m is the natural packaging.',
          ], answer: 'm_B·r_B = c·m·r = 0.5 × 5 × 0.10 = 0.25 kg·m EXACT; at r_B = 0.10 m that is m_B = 2.5 kg, placed opposite the crank.' },
        { q: 'Read the c = 0 setting honestly: what does the frame feel along and across the bore?',
          solution: [
            'Sol. c = 0 means no balance mass at all: m_B·r_B = 0.',
            'Now, along the bore the residue is (1−0)·F·cos θ = 1973.920880·cos θ N — the full primary, swinging +1973.920880 N at θ = 0° to −1973.920880 N at 180°.',
            'So, across the bore the residue is 0·F·sin θ = 0 N — nothing sideways, ever.',
            'Hence the honest baseline: the whole shake lives on one line, breathing once per turn between ±1973.920880 N.',
            '∴ At c = 0 the engine keeps the full 1973.920880 N bore thump and zero cross push — the starting point every c trades away from.',
          ], answer: 'along the bore (1−c)·F·cos θ = 1973.920880·cos θ N — the full primary; across the bore c·F·sin θ = 0. The c = 0 baseline: all thump, one line.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Re-price E8 at c = ⅔: find the bore residue peak, the cross push peak, and the resultant’s maximum over the revolution.',
          solution: [
            'Sol. At c = ⅔: bore residue (1−⅔)·F·cos θ = (⅓)×1973.920880·cos θ = 657.973627·cos θ N.',
            'Now, cross push c·F·sin θ = (⅔)×1973.920880·sin θ = 1315.947253·sin θ N.',
            'So, the resultant is F·√((⅓cos θ)² + (⅔sin θ)²), ranging from 657.973627 N at θ = 0°/180° to 1315.947253 N at θ = 90°/270°.',
            'Hence the worst case is the cross peak: F·max(⅔, ⅓) = 1315.947253 N — a third WORSE than the c = ½ floor of 986.960440 N.',
            '∴ c = ⅔ prices at 657.973627 N along and 1315.947253 N across; worst case 1315.947253 N.',
            ],
          answer: 'bore peak 657.973627 N (at θ = 0°), cross peak 1315.947253 N (at θ = 90°); resultant max F·max(⅔, ⅓) = 1315.947253 N — worse than the ½ floor.',
          figures: [{ caption: 'the ⅔ re-price drawn: the bore piece 657.973627·cos θ and the cross piece 1315.947253·sin θ against the c = ½ constant 986.960440 N — the max marker 1315.947253 N sits a full third above the floor', svg: tomZS1() }] },
        { q: 'Evaluate the min-max law F·max(c, 1−c) at c = ⅓, ½ and ¾, and explain why ½ wins.',
          solution: [
            'Sol. The law: worst case = F·max(c, 1−c) with F = 1973.920880 N.',
            'Now, c = ⅓: max(⅓, ⅔) = ⅔ → 1315.947253 N.',
            'So, c = ½: max(½, ½) = ½ → 986.960440 N. And c = ¾: max(¾, ¼) = ¾ → 1480.440660 N.',
            'Hence the V-shape bottoms exactly where c = 1−c, i.e. c = ½: every step away from ½ raises the LARGER of the two peaks, whichever side you leave from.',
            '∴ 1315.947253 / 986.960440 / 1480.440660 N at ⅓/½/¾ — ½ wins because it is the only setting where neither piece exceeds F/2.',
          ], answer: 'c = ⅓ → 1315.947253 N; c = ½ → 986.960440 N; c = ¾ → 1480.440660 N. The V bottoms at ½: only there are BOTH pieces capped at F/2.' },
        { q: 'A designer proposes c = ¾ for E8 to quieten the bore. Price the trade exactly.',
          solution: [
            'Sol. At c = ¾: bore residue (1−¾)·F·cos θ = (¼)×1973.920880·cos θ = 493.480220·cos θ N.',
            'Now, that bore number is tempting — 493.480220 N is exactly the secondary ceiling F/n, half the c = ½ bore residue.',
            'So, the cross push is (¾)×1973.920880·sin θ = 1480.440660·sin θ N — three-quarters of the original ceiling, slamming the frame twice per turn.',
            'Hence the worst case climbs to F·max(¾, ¼) = 1480.440660 N, half again above the 986.960440 N floor.',
            '∴ c = ¾ is a trade, not a win: bore 493.480220·cos θ, cross 1480.440660·sin θ, worst case 1480.440660 N.',
          ], answer: 'bore 493.480220·cos θ N (quiet!), cross 1480.440660·sin θ N (loud), worst case 1480.440660 N — a third again worse than the ½ floor. Read it as a trade, not a win.' },
      ] },
      { level: 'L3', questions: [
        { q: 'A locomotive wheel set carries the E8 reciprocating system dialed at c = ½, bore horizontal along the rails. Compute the hammer-blow peak, and compare it with the c = ⅓ setting.',
          solution: [
            'Sol. The hammer blow is the vertical cross push c·F·sin θ; its peak is c·F.',
            'Now, at c = ½: peak = 0.5 × 1973.920880 = 986.960440 N, slamming down and lifting twice per revolution.',
            'So, at c = ⅓: peak = 0.333333·F = 657.973627 N — the rails are hit a third more gently.',
            'Hence the bore pays the difference: at c = ⅓ the fore-and-aft residue climbs to (⅔)·F = 1315.947253·cos θ N against (½)·F = 986.960440·cos θ N at ½.',
            '∴ Hammer-blow peaks 986.960440 N at c = ½ vs 657.973627 N at c = ⅓ — quieter rails, stronger bore thump; the residue moved.',
          ], answer: 'c = ½ hammers at 986.960440 N vertical peak; c = ⅓ hammers at 657.973627 N but raises the bore residue to 1315.947253·cos θ N. The residue never vanishes, it moves.' },
        { q: 'Show that the 90° V-twin’s primary resultant is constant, using the register’s six sample angles, and size the one counter-mass that kills it.',
          solution: [
            'Sol. Cylinder 1 pushes F·cos θ along x̂; cylinder 2 pushes F·cos(θ−90°) = F·sin θ along ŷ. Sum: F·(cos θ, sin θ).',
            'Now, magnitude = F·√(cos²θ + sin²θ) = F at EVERY θ — the identity does the work. Spot the register’s values: θ = 0° → (1973.920880, 0); 90° → (0, 1973.920880); 45° → (1395.772840, 1395.772840), each pair summing in square to F². The same identity holds at 30°, 60° and 137° — the engine verifies F at all six sample angles.',
            'So, a constant rotating push is the seat-8.1 craft’s easiest customer: ONE counter-mass opposite the crank.',
            'Hence m_B·r_B = m·r = 5 × 0.10 = 0.5 kg·m EXACT — the primary dies entirely.',
            '∴ The V-90’s primary is a 1973.920880 N rotating push at all six sample angles; m_B·r_B = 0.5 kg·m kills it.',
          ], answer: 'The sum F·(cos θ, sin θ) has constant magnitude 1973.920880 N at 0°/30°/45°/60°/90°/137°; one counter-mass m_B·r_B = 0.5 kg·m opposite the crank removes the primary entirely.' },
        { q: 'What survives in the V-90 after the one-mass kill, how big is it, and why does the engine still hum a little?',
          solution: [
            'Sol. The kill removed the primary only. The secondary of each cylinder runs on cos 2θ, ceiling F/n = 493.480220 N at n = 4.',
            'Now, the two bores are 90° apart, so the secondaries act along perpendicular lines: (F/4)·cos 2θ on x̂ and (F/4)·cos(2θ−180°) = −(F/4)·cos 2θ on ŷ — the difference acts along the DIAGONAL (x̂ − ŷ).',
            'So, the diagonal secondary is √2·(F/4)·cos 2θ: peak √2 × 493.480220 = 697.886420 N.',
            'Hence the hum: small (a third of the primary) but fast (twice crank frequency) — exactly the shake a mount hates most.',
            '∴ Residue: (F/4)·cos 2θ along the diagonal, peak 697.886420 N — the V-90’s famous smoothness, priced.',
          ], answer: 'The secondary survives along the bore-diagonal: √2·(F/4)·cos 2θ with peak (F/4)·√2 = 697.886420 N — small but twice as fast, the little song the V still sings.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Verify the radial-5 collapse at θ = 0°: list the five bore pieces along x̂ and show they sum to 2.5 EXACT.',
          solution: [
            'Sol. Five bores at φ_k = 0°, 72°, 144°, 216°, 288°, each pushing F·cos(θ−φ_k) along its own direction. At θ = 0° cylinder k’s force is F·cos(φ_k)·(cos φ_k, sin φ_k), so its x̂-piece is F·cos² φ_k.',
            'Now, cos² 0° = 1 EXACT; cos² 72° = 0.095492 (for both 72° and 288°); cos² 144° = 0.654508 (for both 144° and 216°).',
            'So, the five pieces along x̂: 1, 0.095492, 0.654508, 0.654508, 0.095492.',
            'Hence the sum: 1 + 0.095492 + 0.654508 + 0.654508 + 0.095492 = 2.5 EXACT — the ŷ-pieces cancel pairwise by the 72° symmetry.',
            '∴ The radial-5’s primary collapses to (n/2)·F = 2.5·F = 4934.802201 N along x̂ at θ = 0° — one rotating push.',
          ], answer: 'pieces 1 + 0.095492 + 0.654508 + 0.654508 + 0.095492 = 2.5 EXACT (×F); the resultant 4934.802201 N rotates with the crank — the (n/2) law live.' },
        { q: 'Size the radial-5’s single counter-mass, and state what push it must oppose.',
          solution: [
            'Sol. The (n/2) law: the residual is (n/2)·F = 2.5·F rotating, 4934.802201 N.',
            'Now, a rotating push yields to one opposite rotating mass: m_B·r_B = (n/2)·m·r = 2.5 × 0.5 = 1.25 kg·m EXACT (taking E8’s m·r = 0.5 kg·m per cylinder).',
            'So, one honest packaging: 12.5 kg @ 0.10 m opposite the crank — or any 1.25 kg·m pairing.',
            'Hence the force ledger closes exactly, at every θ, with a single bolted mass: the radial aero-engine’s secret.',
            '∴ m_B·r_B = 1.25 kg·m EXACT (e.g. 12.5 kg @ 0.10 m), opposing the 4934.802201 N rotating resultant.',
          ], answer: 'One counter-mass m_B·r_B = (n/2)·m·r = 1.25 kg·m EXACT opposite the crank kills the 2.5·F = 4934.802201 N rotating resultant — many pistons, one counterweight.' },
        { q: 'Size the Lanchester pair on the inline-4’s numbers and verify the cancellation to the last digit.',
          solution: [
            'Sol. The enemy: the inline-4’s secondary shaking force 41800.677463 N through the center, running on cos 2θ.',
            'Now, timing: the killer must run at 2Θ → two shafts at twice engine speed. At N = 6000 rpm, 2ω = 1256.637061 rad·s⁻¹ (12000 rpm).',
            'So, sizing: each shaft m_b·r_b = m·r/(2n) = 0.09/6.8 = 0.013235 kg·m (0.264706 kg @ 0.05 m).',
            'Hence the cancellation: cross-pieces cancel pairwise; bore-pieces add to 2·m_b·r_b·(2ω)² = 2 × 0.013235 × 1256.637061² = 41800.677463 N EXACT — the same size as the enemy, always opposite, always at 2θ.',
            '∴ Net secondary on the frame: 41800.677463 − 41800.677463 = 0 EXACT — the hum-free four.',
            ],
          answer: 'two counter-rotating shafts at 12000 rpm (2ω = 1256.637061 rad·s⁻¹), each m_b·r_b = 0.013235 kg·m; bore-pieces add to 2·m_b·r_b·(2ω)² = 41800.677463 N EXACT opposite the shake — net 0 EXACT.',
          figures: [{ caption: 'the cancellation ledger drawn: the engine’s 41800.677463 N at 2θ and the pair’s −41800.677463 N as equal, opposite arrows — cross-pieces dashed away, bore-pieces bolded, net 0 EXACT', svg: tomZS2() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'The Lanchester shafts of L4 must be packaged at r_b = 0.06 m and r_b = 0.04 m in two different crankcases. Find each shaft’s mass and state the design law.',
          solution: [
            'Sol. The design is the PRODUCT: m_b·r_b = 0.013235 kg·m per shaft, fixed by the cancellation requirement.',
            'Now, at r_b = 0.06 m: m_b = 0.013235/0.06 = 0.220588 kg per shaft.',
            'So, at r_b = 0.04 m: m_b = 0.013235/0.04 = 0.330882 kg per shaft.',
            'Hence the law: the mr-product is the physics; the radius is the packaging. Bigger radius → lighter rings, but more room demanded; smaller radius → denser rings, easier to fit near the bearings.',
            '∴ 0.220588 kg @ 0.06 m and 0.330882 kg @ 0.04 m — same 0.013235 kg·m, same kill.',
          ], answer: 'r_b = 0.06 m → m_b = 0.220588 kg; r_b = 0.04 m → m_b = 0.330882 kg. The mr-product (0.013235 kg·m) is the design; the radius is only packaging.' },
        { q: 'Essay: choose the dial c for a hand-held grinder and for a marine single-cylinder pumping engine. Reason from the min-max law and the hammer-blow ledger — no new numbers.',
          solution: [
            'Sol. The dial trades bore thump (1−c)·F·cos θ against cross push c·F·sin θ, with the worst case F·max(c, 1−c) bottoming at c = ½.',
            'Now, the grinder: the operator’s WRIST grips the casing across the bore — the cross direction. A cross push in a hand-held tool is the one the arm feels directly, and the arm is a poor mount.',
            'So, the grinder fears the cross: dial c LOW (toward c = 0–⅓). The bore thump trades into the casing’s own fore-and-aft line, which the two-handed grip spans naturally.',
            'Hence the marine single: the hull carries the engine on bed plates; a fore-and-aft thump marches straight into the hull structure and the propeller shaft alignment. The cross direction, across a broad bed plate, is cheap to carry.',
            'So, the marine engine dials c HIGH (toward ½ and beyond if the bed can take it), buying bore quiet at the price of a cross push the mounts were built to hold.',
            'Hence the honest summary: same law, two answers — the dial is set by WHO holds which direction, not by the mathematics alone.',
            '∴ Grinder: low c (spare the wrist). Marine single: high c (spare the hull). The min-max floor prices the compromise; the mounting geometry picks the side.',
          ], answer: 'the grinder dials c low (the wrist holds the cross direction), the marine single dials c high (the bed plate carries the cross cheaply, the hull fears the bore march); F·max(c, 1−c) prices both, the geometry chooses.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the chapter as an examiner: state the three seats’ witnesses and hand the book to chapter 9.',
          solution: [
            'Sol. Seat 8.1’s witness: the two-plane craft — corrections 1.04 EXACT @ 202.619865° and 0.538145 @ 311.987212° against unbalances 1.0 EXACT @ 53.130102° and 0.807217 @ 131.987212°, both polygons closing EXACTLY (1e−12).',
            'Now, seat 8.2’s witness: the piston’s price — ceilings 1973.920880 N (primary) and 493.480220 N (secondary) along the bore, and the inline-4’s lone structural 41800.677463 N secondary with every other ledger 0 EXACT.',
            'So, seat 8.3’s witness: the chosen residue — the constant 986.960440 N at c = ½, the min-max law F·max(c, 1−c), the hammer blow, the V-90 killed by 0.5 kg·m, the radial-5 by 1.25 kg·m, the Lanchester pair’s exact 41800.677463 N kill.',
            'Hence the arc: forces before speeds. The balancing chapter ends with every residue named, priced, and placed on purpose.',
            '∴ The book hands to chapter 9 — the gyroscopic couple: the push a spinning wheel gives when you TURN it. Bring the rotating-mass craft of seat 8.1; the polygons return.',
          ], answer: '8.1: EXACT two-plane closures (1.04 @ 202.619865°, 0.538145 @ 311.987212°). 8.2: ceilings 1973.920880 / 493.480220 N, the inline-4’s 41800.677463 N. 8.3: the named residue (986.960440 N constant at ½; V-90 and radial kills; the Lanchester exact kill) — on to chapter 9, the gyroscopic couple.' },
      ] },
    ] },
  ],
}



export const chapter8: Chapter = {
  number: 8,
  slug: 'balancing',
  title: 'Balancing of Rotating and Reciprocating Masses',
  summary:
    'Static and dynamic unbalance; balancing of several masses in different planes by the two-plane correction craft; balancing of a single cylinder and multi-cylinder inline engines — primary and secondary forces and couples; V-engines and radial configurations glanced; partial balancing with its honest residue.',
  status: 'complete',
  lessons: [lessonTom801, lessonTom802, lessonTom803],
  plannedLessons: [],
}
