import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 8 "Balancing of Rotating and
 * Reciprocating Masses" — STAGED OPEN (1 of 3), ENG RUN 50.
 *
 * AUTHORED IN ENG RUN 50 (2026-12-28, the 07:35 IST fire): seat 8.1
 * 'Two-Plane Correction of Rotating Masses' (tom801) authored whole by
 * the orchestrator direct-write on the banked spec (spec-tom801.md)
 * after the swarm wave died empty SEVEN times across two tiers (the
 * degraded-gateway law; the RUN 47/48/49 direct-write precedent) — and
 * BORN ELI5 (amendment 17, 2026-12-28): the docs/project/ELI5_PEDAGOGY.md
 * voice carries the whole seat (tiny sentences, home-first analogies,
 * name-and-gloss, warm coach), with the formal definition anchors
 * ("X is said to be…" + "In five-year-old words: …" glosses) and the
 * Cengage solution staircase kept, and EVERY pin intact.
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
 * N·m, bearing reactions 1184.352528 N on 2.0 m. Seats 8.2 (E8/I4/I3:
 * the 1973.920880/493.480220 N ceilings, the inline-4's lone secondary
 * 41800.677463 N, the Lanchester 0.013235 kg·m pair) and 8.3 (B8/V90/R5:
 * the c = ½ constant residue 986.960440 N, the min-max law, the V-90 and
 * radial-5 glances) are BANKED for RUN 51 on their specs (spec-tom802.md,
 * spec-tom803.md).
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
  g.push(tomXHalo(cx + 8, cy - 10, 'shaft axis', 9.5, c409.mid, 'start'))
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
    g.push(tomXHalo(lx + (Math.cos((deg * Math.PI) / 180) >= 0 ? 4 : -4), ly - 8, name, 10.5, color, Math.cos((deg * Math.PI) / 180) >= 0 ? 'start' : 'end'))
    g.push(tomXHalo(lx + (Math.cos((deg * Math.PI) / 180) >= 0 ? 4 : -4), ly + 8, mrLabel, 9.5, color, Math.cos((deg * Math.PI) / 180) >= 0 ? 'start' : 'end'))
    g.push(tomXHalo(lx + (Math.cos((deg * Math.PI) / 180) >= 0 ? 4 : -4), ly + 22, plane, 9.5, c409.mid, Math.cos((deg * Math.PI) / 180) >= 0 ? 'start' : 'end'))
  }
  draw(1.4, 0, c409.teal, 'm₁ = 7 kg', 'm·r = 1.4 kg·m @ 0°', 'plane 0.30 m from L')
  draw(0.8, 90, c409.amber, 'm₂ = 8 kg', 'm·r = 0.8 kg·m @ 90°', 'plane 0.75 m from L')
  draw(0.8, 180, c409.orange, 'm₃ = 4 kg', 'm·r = 0.8 kg·m @ 180°', 'plane 1.20 m from L')
  // the static resultant
  const [rx, ry] = vec(1.0, 53.130102)
  g.push(tomXArrow(cx, cy, cx + rx, cy - ry, c409.red, 2.4, ))
  g.push(tomXHalo(cx + rx + 6, cy - ry - 6, 'static resultant', 9.5, c409.red, 'start'))
  g.push(tomXHalo(cx + rx + 6, cy - ry + 8, '1.0 EXACT @ 53.130102°', 9.5, c409.red, 'start'))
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
  const px = (L: number): number => 130 + L * 480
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
  g.push(tomXHalo(px(1.1), yS + 90, 'm·r = 1.0 @ 180° (down)', 9.8, c409.amber))
  g.push(tomXHalo(px(1.1), yS + 76, 'plane 1.1 m', 9.5, c409.amber))
  // bearings
  g.push(tomXRect(px(-0.1) - 14, yS - 26, 20, 52, c409.white, c409.green, 2.2, 4))
  g.push(tomXRect(px(1.9) - 6, yS - 26, 20, 52, c409.white, c409.green, 2.2, 4))
  g.push(tomXArrow(px(-0.1) - 24, yS, px(-0.1) - 6, yS, c409.green, 2.4))
  g.push(tomXArrow(px(1.9) + 24, yS, px(1.9) + 6, yS, c409.green, 2.4))
  g.push(tomXHalo(px(-0.1) - 26, yS - 34, 'reaction 1184.352528 N', 9.5, c409.green, 'end'))
  g.push(tomXHalo(px(1.9) + 26, yS - 34, 'reaction 1184.352528 N', 9.5, c409.green, 'start'))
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
  lbl([(C[0] + D[0]) / 2, (C[1] + D[1]) / 2], 0, -12, '0.8 @ 180° (m₃)', '', c409.orange)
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
  g.push(tomXHalo(D[0] + 10, D[1] - 8, 'the unbalance couple:', 9.8, c409.ink, 'start'))
  g.push(tomXHalo(D[0] + 10, D[1] + 6, '0.807217 kg·m² @ 131.987212°', 9.8, c409.ink, 'start'))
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
  g.push(tomXHalo(560, 130, 'm_L·r_L (the L correction)', 9.8, c409.amber, 'start'))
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
    { kind: 'para', text: 'Here is a bicycle wheel with a coin taped to the rim. Spin it slowly. It wobbles a little. Spin it fast. The whole fork shakes in your hands. Nothing is broken. The wheel is simply carrying a weight that does not share the center. Every spinning machine lives with this: fans, wheels, rotors, grinding discs. The shake is the machine telling you its center of mass is off the axis. This seat teaches the craft of MAKING THE SHAKE LEAVE. We add correction masses in chosen planes so the spin\u2019s own forces cancel themselves. Seat 7.3 taught you to read a governor\u2019s quality from one diagram. This seat has the same shape: one idea, a few drawings, everything priced. The idea is a polygon. Draw every unbalance as a vector. Close the polygon with corrections. When the polygon shuts, the shaft runs quiet. And there is a second polygon hiding behind the first — the couple polygon — and needing BOTH is exactly why one correction plane is never enough. Every number below is pinned in our register scripts/pin_check_tm8.py. Our rotor spins at N = 600 rpm. That gives ω = 62.831853 rad·s⁻¹ and ω² = 3947.841760. Keep those two numbers handy. They turn every kg·m into newtons at the end.' },
    { kind: 'figure', caption: 'fig 8.1.1 — the rotor R1 in polar view: three unbalanced masses (1.4 kg·m at 0°, 0.8 kg·m at 90°, 0.8 kg·m at 180°) in three planes (0.30 m, 0.75 m, 1.20 m from L); their vectors sum to a static unbalance of 1.0 EXACT kg·m at 53.130102°.', svg: tomXF1() },
    { kind: 'heading', text: 'Static and dynamic unbalance' },
    { kind: 'para', text: 'Start with the simplest possible complaint. A single mass m at radius r spins. It wants to fly outward with force m·ω²·r. At our 600 rpm that is m·r × 3947.841760 newtons. One number captures the whole mischief: the product m·r, mass times radius, in kg·m. Our rotor carries three such passengers. Passenger one: m₁ = 7 kg at r₁ = 0.20 m, so m₁·r₁ = 1.4 kg·m, pointing at 0°, sitting in a plane 0.30 m from the left end L. Passenger two: m₂ = 8 kg at r₂ = 0.10 m, so 0.8 kg·m at 90°, plane 0.75 m. Passenger three: m₃ = 4 kg at r₃ = 0.20 m, so 0.8 kg·m at 180°, plane 1.20 m. Fig 8.1.1 draws them on one circle. A rotor is said to be statically balanced if the sum of these m·r vectors is zero — the center of mass sits exactly on the spin axis. In five-year-old words: a see-saw with equal kids on both ends. Balanced means it does not lean. Let us check ours.' },
    { kind: 'para', text: 'Add the vectors. Passenger one walks 1.4 to the right. Passenger two walks 0.8 up. Passenger three walks 0.8 left. The total: 1.4 − 0.8 = 0.6 to the right, and 0.8 up. So the sum is the vector (0.6, 0.8). Its size is √(0.6² + 0.8²) = √(0.36 + 0.64) = 1.0 EXACT. Can you guess its direction? The 3-4-5 triangle hides in (0.6, 0.8), so the angle is 53.130102°. Our rotor is NOT statically balanced. It carries a leftover of exactly 1.0 kg·m. At 600 rpm that leftover pushes outward with 3947.841760 N — a four-kilonewton hand shaking the bearings once per revolution. One correction mass of m·r = 1.0 kg·m placed at 233.130102° (the opposite direction) would close this polygon and kill the push. That is the static craft, and it is genuinely that small.' },
    { kind: 'para', text: 'But hold on — static balance is the EASY exam question. Here is the trap. Take two EQUAL unbalances, 1.0 kg·m each, pointing exactly opposite: one at 0°, one at 180°. The vector sum is 1.0 − 1.0 = 0 EXACT. Statically perfect. The see-saw does not lean. Now put them in DIFFERENT planes: our witness sits one at plane 0.5 m and one at plane 1.1 m along the shaft. Spin it. The two forces are equal and opposite but they act at DIFFERENT places — so together they form a COUPLE, a pure twisting pair. The witness\u2019s couple about its mid-plane (0.8 m) is 1.0 × (0.5 − 0.8) − 1.0 × (1.1 − 0.8)·(−1)… let us do it cleanly: each force arm is 0.3 m, so the couple is 1.0 × 0.3 + 1.0 × 0.3 = 0.6 kg·m² EXACT of twist. A rotor is said to be dynamically balanced if BOTH the sum of forces AND the sum of moments is zero. Our witness fails the second test with a couple of −0.6 kg·m² EXACT. In five-year-old words: static balance means the wobble is gone; dynamic balance means the wobble AND the twist are gone.' },
    { kind: 'figure', caption: 'fig 8.1.2 — the witness: two 1.0 kg·m unbalances opposite (0°/180°) in planes 0.5 m and 1.1 m — statically perfect (ΣF = 0 EXACT), dynamically a spinning seesaw (couple −0.6 kg·m² EXACT = 2368.705056 N·m at 600 rpm), rocking its bearings with reactions of 1184.352528 N on the 2.0 m span.', svg: tomXF2() },
    { kind: 'para', text: 'Price the witness\u2019s mischief in real units. The couple 0.6 kg·m² times ω² = 3947.841760 becomes 2368.705056 N·m of twisting moment at 600 rpm. That twist must be absorbed by the bearings — and a couple between bearings 2.0 m apart splits into a push-pull pair: 2368.705056 / 2.0 = 1184.352528 N, one bearing pushed one way, the other the opposite way, trading places every half turn. Nothing breaks today. But the bearings live their whole life being shaken by a force the static ledger swore did not exist. This is why the exam — and the machine shop — always asks for the SECOND condition. A rotor is said to be dynamically balanced if the net dynamic force is zero AND the net couple due to the dynamic forces is zero. Both polygons must close. And now you can guess why this seat is called TWO-plane: one correction mass lives in one plane, so it can contribute ONE force and ONE moment arm. Two planes give the craft two hands — one to kill the force, one to kill the twist.' },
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
    { kind: 'para', text: 'Here is the recipe, and the order matters. Step one — the COUPLE polygon first, closed at the FAR correction plane. Why far first? Because the near plane (L, our reference) contributes zero couple about itself — an arm of zero pays nothing. So the ENTIRE couple correction must come from the far plane R. The closing vector needs 0.807217 kg·m² at 311.987212°; at arm 1.50 m that prices m_R·r_R = 0.807217/1.50 = 0.538145 kg·m at the same angle 311.987212°. In components it is exactly (0.36, −0.4) — both EXACT, because the couple ledger\u2019s (−0.54, 0.60) divided by 1.5 gives (0.36, −0.4). Step two — the FORCE polygon now closes with everything on the table. The unbalances sum to (0.6, 0.8); the R correction adds (0.36, −0.4); the leftover is (0.96, 0.4), so plane L must carry −(0.96, 0.4) = (−0.96, −0.4). Its size: √(0.9216 + 0.16) = 1.04 EXACT. Its angle: 202.619865°. And notice — the L plane CAN deliver this, because the force polygon does not care which plane a force lives in, only its size and angle.' },
    { kind: 'para', text: 'Check the closure honestly — the engine does it at machine precision. Force polygon: (0.6, 0.8) + (0.36, −0.4) + (−0.96, −0.4) = (0, 0) EXACT to 1e−12. Couple polygon: 0.538145 × 1.50 = 0.807217 against the unbalance couple 0.807217 — closes EXACTLY. Both shut. Convert to real iron: put both corrections at radius 0.20 m and the masses are m_L = 1.04/0.20 = 5.2 kg EXACT and m_R = 0.538145/0.20 = 2.690725 kg. At 600 rpm the L correction carries 1.04 × 3947.841760 = 4105.755431 N and the R correction 0.538145 × 3947.841760 = 2124.511154 N — and together with the unbalance\u2019s own 3947.841760 N resultant they cancel to nothing. Fig 8.1.5 shows the fitted rotor. Three passengers, two corrections, one quiet shaft.' },
    { kind: 'figure', caption: 'fig 8.1.5 — the two-plane fit: plane L carries m_L·r_L = 1.04 EXACT kg·m at 202.619865° (5.2 kg at 0.20 m), plane R carries 0.538145 kg·m at 311.987212° (2.690725 kg at 0.20 m); both polygons close EXACTLY and the shaft runs quiet at every speed.', svg: tomXF5() },
    { kind: 'callout', tone: 'theorem', title: 'The reference-plane recipe', text: 'Choose two correction planes (outside the disturbance planes when you can). Take moments about the NEAR plane. Close the COUPLE polygon first — its closing vector, divided by the far plane\u2019s arm, is the far correction. Then close the FORCE polygon with every vector aboard — its closing vector is the near correction. In five-year-old words: pay the twist first, with the far hand, because the near hand cannot reach the twist at all; then pay the push with both hands together. Couple polygon first, force polygon second — the order is the recipe.' },
    { kind: 'heading', text: 'The lever rule' },
    { kind: 'para', text: 'One special case deserves its own heading, because it is the exam\u2019s favorite and the mind\u2019s easiest. Suppose there is exactly ONE unbalance, and it sits BETWEEN your two correction planes. Then the whole problem turns into a see-saw. Our lever-rule register: a single unbalance of m·r = 2.0 kg·m at 90° sits in a plane 0.60 m from L, with correction planes L (0 m) and R (1.20 m). The two corrections must (a) sum with the unbalance to zero force and (b) sum with it to zero couple about either plane. Because the unbalance pushes one way, both corrections push the OPPOSITE way — 270° — and their sizes split by the arm ratio, exactly like two supports under one heavy kid: m_R·r_R = 2.0 × 0.60/1.20 = 1.0 EXACT and m_L·r_L = 2.0 × (1.20 − 0.60)/1.20 = 1.0 EXACT. Equal shares — because the unbalance sits exactly halfway. Both at 270°, both 1.0 kg·m EXACT, fig 8.1.6 draws it.' },
    { kind: 'figure', caption: 'fig 8.1.6 — the lever rule: a single 2.0 kg·m unbalance at 90° in a plane 0.60 m from L, between planes 1.20 m apart, splits into two corrections of 1.0 EXACT kg·m each at 270° — the see-saw share by arm ratio; forces 7895.683521 N against 3947.841760 N + 3947.841760 N at 600 rpm.', svg: tomXF6() },
    { kind: 'para', text: 'Verify it both ways, because the lever rule is just the two polygons wearing one coat. Forces: 2.0 up minus 1.0 down minus 1.0 down = 0 EXACT. Couples about L: 2.0 × 0.60 = 1.2 up-arm, corrected by 1.0 × 1.20 = 1.2 down-arm — closes EXACTLY (the L correction sits at arm zero). At 600 rpm the unbalance carries 2.0 × 3947.841760 = 7895.683521 N and each correction 3947.841760 N. Move the unbalance off-center — say 0.9 m along a 1.2 m span — and the shares follow the arms: nearer support carries more, exactly as a see-saw promises. The general law: m_R·r_R = (m·r)·L_u/L_R and m_L·r_L = (m·r)·(L_R − L_u)/L_R, both at 180° from the unbalance. One line each. Two EXACT answers. That is why examiners love it.' },
    { kind: 'heading', text: 'The wide-plane law' },
    { kind: 'para', text: 'One design question remains, and it is the kind examiners hide in L4: WHERE do you put the two correction planes? Watch the couple ledger answer. The far plane must close 0.807217 kg·m² of couple — and its needed m·r is that couple DIVIDED by its arm. Arm 1.50 m: 0.538145 kg·m. Arm 1.80 m: 0.807217/1.80 = 0.448454 kg·m (components (0.3, −0.333333)), and the L correction recomputes to 1.013794 kg·m at 207.431704°. Arm 2.40 m: 0.336341 and 0.991527. Both corrections SHRINK as the planes spread. The polygons close EXACTLY at every width — the engine checks all three. So the design law is: wider correction planes buy smaller correction masses. A longer arm is a lighter hammer.' },
    { kind: 'para', text: 'So why not always spread the planes to the shaft\u2019s ends and call it done? Because engineering never gives a free lunch. Wide planes mean a LONGER rotor or corrections hung at overhangs — more shaft, more weight, more whirling to worry about in chapter 10, and correction masses far out where access and balance-drift both live. Narrow planes mean heavier correction masses closer to the bearings. The honest design sits between: planes placed where iron can actually be added, wide enough that the corrections stay manageable. Our register\u2019s 1.50 m arm holding 0.538145 and 1.04 EXACT is exactly such a middle choice. Fig S2 in the exercises draws the whole trade — three widths, six numbers, one law. When you meet a design question, answer with this sentence: wider planes shrink BOTH corrections, and the polygons close EXACTLY at any width — then price the specific widths the question names.' },
    { kind: 'terms', items: [
      { term: 'static balance', def: 'the vector sum of all m·r products is zero — the center of mass on the spin axis. Our witness passes it (ΣF = 0 EXACT) while still shaking its bearings; passing static alone proves almost nothing at speed.' },
      { term: 'dynamic balance', def: 'static balance PLUS the vector sum of all couples m·r·L about any reference plane is zero. Our witness fails it with −0.6 kg·m² EXACT (2368.705056 N·m at 600 rpm, bearing reactions 1184.352528 N on a 2.0 m span); the corrected R1 rotor passes both, polygons closed to 1e−12.' },
      { term: 'the force polygon', def: 'the unbalance vectors m·r drawn head-to-tail at their own angles; the gap that remains is the static unbalance. R1\u2019s three vectors leave 1.0 EXACT kg·m at 53.130102° (components (0.6, 0.8) — the 3-4-5 triangle), closed by a correction of 1.0 EXACT at 233.130102° carrying 3947.841760 N at 600 rpm.' },
      { term: 'the couple polygon', def: 'the same trick in couple currency: each mass contributes m·r·L at its own angle, L measured from a reference plane. About L: (−0.54, 0.60) → 0.807217 kg·m² at 131.987212°, closed at the R plane by 0.538145 kg·m (components (0.36, −0.4) EXACT).' },
      { term: 'the reference plane', def: 'the plane about which moments are taken — choose the NEAR correction plane so its own arm is zero and the whole couple correction lands on the far plane. That choice is what makes the recipe one-pass: couple polygon first, force polygon second.' },
      { term: 'two-plane correction', def: 'the craft that kills both ledgers at once: the far plane closes the couple (m_R·r_R = 0.538145 kg·m at 311.987212° for R1), the near plane closes the force (m_L·r_L = 1.04 EXACT kg·m at 202.619865°, components (−0.96, −0.4) EXACT). One plane cannot do both — its two job descriptions disagree in size AND angle (0.538145 ≠ 1.0, 311.987212° ≠ 233.130102°).' },
      { term: 'the lever rule', def: 'for a single unbalance BETWEEN the two planes: m_R·r_R = (m·r)·L_u/L_R and m_L·r_L = (m·r)·(L_R − L_u)/L_R, both opposite the unbalance. Our register: 2.0 kg·m at 0.60 m of a 1.20 m span splits 1.0/1.0 EXACT at 270° — 7895.683521 N met by 3947.841760 N twice at 600 rpm.' },
      { term: 'the wide-plane law', def: 'wider correction planes shrink BOTH corrections: R at 1.5 m needs 0.538145/1.04 EXACT; at 1.8 m, 0.448454/1.013794 (L at 207.431704°); at 2.4 m, 0.336341/0.991527 — polygons closing EXACTLY at every width. A longer arm buys a lighter hammer; the cost is a longer, heavier rotor.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 8.1', items: [
      { q: 'The rotor R1\u2019s three unbalance vectors sum to (0.6, 0.8) in kg·m. Its static unbalance is:', options: ['0.8 kg·m — the bigger component', '1.4 kg·m — m₁ alone, the biggest passenger', '2.2 kg·m — all three m·r products added as plain numbers', '0.2 kg·m — the difference 1.4 − 0.8 − 0.8', '1.0 EXACT kg·m at 53.130102° — the size and angle of (0.6, 0.8)'], answer: 4, explain: 'The resultant of (0.6, 0.8) is √(0.36 + 0.64) = 1.0 EXACT, and its angle is atan2(0.8, 0.6) = 53.130102° — the 3-4-5 triangle in vector form. Option A quotes the bigger component, not the resultant; option B forgets m₂ and m₃ entirely; option C adds magnitudes without directions — vectors do not obey plain addition; option D subtracts magnitudes, which is the same mistake with a minus sign.' },
      { q: 'The witness carries two EQUAL 1.0 kg·m unbalances opposite (0°/180°) in planes 0.5 m and 1.1 m. Its balance state is:', options: ['fully balanced — equal and opposite means done', 'statically AND dynamically balanced — the angles cancel everything', 'dynamically balanced only — couples can cancel without forces', 'statically balanced only — ΣF = 0 EXACT but the couple −0.6 kg·m² EXACT remains', 'unbalanced in every sense — ΣF = 1.0 kg·m'], answer: 3, explain: 'The force polygon closes exactly (1.0 − 1.0 = 0 EXACT), so the witness is statically balanced — but the two forces act 0.6 m apart in different planes, forming a couple of 0.6 kg·m² EXACT (−0.6 about the mid-plane), which at 600 rpm is 2368.705056 N·m rocking the bearings with 1184.352528 N reactions. Option A is the trap the seat exists to catch; option C is backwards — couples cannot cancel a net force; option E mis-adds the vectors, ignoring the 180° opposition.' },
      { q: 'In the two-plane craft, WHICH polygon closes first, and at which plane?', options: ['the couple polygon first, closed entirely by the FAR plane, because the near plane has zero arm about itself', 'the force polygon first, at the near plane', 'the couple polygon first, at the near plane — it is the reference', 'either order — the two polygons are independent', 'both simultaneously — one mass closes both ledgers'], answer: 0, explain: 'Moments are taken about the NEAR correction plane, so that plane contributes zero couple about itself — the entire couple closure must come from the far plane, which prices m·r = couple/arm (0.807217/1.50 = 0.538145 for R1). Only then does the force polygon close with both corrections available, giving the near plane its share (1.04 EXACT). Option C confuses the reference for the closer; option B inverts the recipe; option D forgets that the L plane\u2019s correction depends on the R correction already chosen; option E is the single-plane fallacy the seat disproved with 0.538145 ≠ 1.0.' },
      { q: 'The L correction for rotor R1 comes out as:', options: ['1.04 EXACT kg·m at 202.619865° — components (−0.96, −0.4), closing the force polygon after R is seated', '0.538145 kg·m at 311.987212° — that is the R correction', '1.0 EXACT kg·m at 233.130102° — the single-plane static answer', '0.807217 kg·m² at 131.987212° — that is the unbalance couple', '2.690725 kg — the R correction\u2019s mass, not the L product'], answer: 0, explain: 'After the R correction (0.36, −0.4) joins the unbalance (0.6, 0.8), the leftover is (0.96, 0.4), so plane L must carry −(0.96, 0.4) = (−0.96, −0.4): size √(0.9216 + 0.16) = 1.04 EXACT at 202.619865°. Option B quotes the far-plane correction; option C quotes the one-plane answer that ignores the couple; option D is a couple magnitude in kg·m², not a mass product; option E confuses the m·r product with the physical mass (2.690725 kg at r = 0.20 m).' },
      { q: 'A single unbalance of 2.0 kg·m sits 0.60 m from L between correction planes 1.20 m apart. The lever rule gives:', options: ['2.0 and 0.0 — the near plane takes everything', '0.5 and 1.5 — the FAR plane takes the bigger share for a mid-span load', '1.0 EXACT and 1.0 EXACT, both at 270° — the see-saw split for a mid-span load', '1.0 each at 90° — same direction as the unbalance', '0.6 and 1.4 — the arms themselves as shares'], answer: 2, explain: 'The shares follow the arm ratio: m_R·r_R = 2.0 × 0.60/1.20 = 1.0 EXACT and m_L·r_L = 2.0 × 0.60/1.20 = 1.0 EXACT — equal, because the unbalance sits exactly halfway; both point OPPOSITE the unbalance (270° against 90°) so the polygons close. Option A forgets the far plane\u2019s role in the force polygon; option B is the see-saw read backwards — the nearer support carries MORE, and a mid-span load splits evenly; option D points the corrections WITH the unbalance, tripling the force; option E confuses the lever\u2019s arm distances with the mass shares.' },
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
        { q: 'The witness (two 1.0 kg·m unbalances opposite in planes 0.5 m and 1.1 m) passes the static test and fails the dynamic one. Show both: the force sum, the couple about the mid-plane, the couple\u2019s moment at 600 rpm, and the bearing reactions on a 2.0 m span.',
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
          ], answer: 'F_L 4105.755431 N + F_R 2124.511154 N cancel the unbalance\u2019s 3947.841760 N exactly in components — the closure holds in force language at every speed.' },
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
            '∴ Planes at the real iron\u2019s ends; corrections priced by the couple-first recipe; the polygons close EXACTLY at any honest width.',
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
        { q: 'Close the seat as an examiner: state the two-plane recipe with every pinned number of rotor R1, the lever rule\u2019s EXACT split, the wide-plane law\u2019s three widths — and hand the chapter to seat 8.2.',
          solution: [
            'Sol. The recipe: moments about the NEAR plane; couple polygon first at the FAR plane; force polygon second with everything aboard.',
            'Now, R1\u2019s numbers: static resultant 1.0 EXACT kg·m at 53.130102° (components (0.6, 0.8)); couple ledger 0.807217 kg·m² at 131.987212° (components (−0.54, 0.60)).',
            'The corrections: R 0.538145 kg·m at 311.987212° (components (0.36, −0.4) EXACT, = 2.690725 kg at 0.20 m); L 1.04 EXACT kg·m at 202.619865° (components (−0.96, −0.4) EXACT, = 5.2 kg at 0.20 m); forces 4105.755431 N + 2124.511154 N against 3947.841760 N at 600 rpm — all cancel.',
            'The lever rule: 2.0 kg·m mid-span of 1.20 m splits 1.0/1.0 EXACT at 270°; the wide-plane law: 0.538145/1.04 EXACT → 0.448454/1.013794 → 0.336341/0.991527 as R walks 1.5 → 1.8 → 2.4 m.',
            'Hence the seat\u2019s one sentence: two planes, two polygons, both closed EXACTLY — the spin\u2019s own forces cancel before any bearing ever feels them.',
            'The hand-off: but the PISTON will not hold still for polygons — it stops and reverses twice a turn, and its forces come at crank speed AND double speed. Seat 8.2 prices that push.',
            '∴ Two planes closed the rotating ledger; 8.2 opens the reciprocating ledger — primary and secondary, one line of stroke, two frequencies.',
          ], answer: 'The recipe delivered R1\u2019s EXACT closures (1.04 @ 202.619865° + 0.538145 @ 311.987212° vs 1.0 @ 53.130102° + 0.807217 @ 131.987212°), the lever rule\u2019s 1.0/1.0 EXACT, the wide-plane law\u2019s three widths — and the piston\u2019s two-frequency push rides 8.2 next.' },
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
  status: 'planned',
  lessons: [lessonTom801],
  plannedLessons: [
    'Reciprocating Engines: Primary and Secondary',
    'Partial Balancing and the Honest Residue',
  ],
}
