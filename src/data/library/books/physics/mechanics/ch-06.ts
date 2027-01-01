import type { Chapter, Lesson } from '../../../types'

/**
 * Mechanics — chapter 6 "Momentum and Collisions" (CLOSED COMPLETE by PHYSICS
 * RUN 25, 2027-01-01 — the physics lane's close chain under the owner's
 * whole-book cadence directive 2027-01-01; the planned ten-title pool honestly
 * folded to the six-seat spine: the four near-duplicate pool titles rest
 * inside their spine seats as registers, every fold title's string retired
 * from book.ts at the close).
 *
 * The six seats: 6.1 'Impulse and Restatement' (mech6A — the carrom striker's
 * J = 25 × 0.008 = 0.2 N·s pricing Δv = 10 m/s on 20 g; the airbag mirror
 * 3,000 N against the hard wheel's 30,000 N, the tenfold ratio; the triangular
 * F-t push's area 2.0 N·s; F = Δp/Δt ↔ J = Δp — one theorem in two coats);
 * 6.2 'Centre of Mass and Linear Momentum' (mech6B — the census x_cm = 3.0 m,
 * the binary 1.5 m; the semicircular lamina's 4R/3π = 0.424413·R walked by
 * strip integration to 0.2546 m at R = 0.60 m; the velocity census v_cm =
 * 0.25 m/s, p_total = M·v_cm = 2.0 kg·m/s; the third-law conservation
 * argument); 6.3 'Collision Taxonomy' (mech6C — the sticky pair's 10 J → 2 J
 * with 8 J lost, the maximum-loss register; the bounce gauge e = √(h′/h) =
 * 0.8 from 2.0 m → 1.28 m; the super-elastic +1 J spring; the e bands with
 * momentum ALWAYS conserved); 6.4 'General Equation for Direct Impact'
 * (mech6D — the two-equation machine: momentum plus restitution; the elastic
 * solve 2/3 and 14/3 m/s with p 20 = 20 and KE 44 = 44; the equal-mass
 * exchange; the rest-target e = 0.5 walk 0.8 / 4.8 m/s with 57.6 J lost and
 * the separation law 4.0 = 0.5 × 8); 6.5 'Two-Dimensional Collisions'
 * (mech6E — the billiard split v_A′ = 2.598, v_B′ = 1.5 with y-components
 * ±0.2599 cancelling, x-momentum 0.6 and KE 0.9 both holding, the 90° law;
 * the wall bounce θ′ = 24.79° with the √0.91 = 0.9539 out-speed factor;
 * restitution along the normal only); 6.6 'Collision of a Neutron with an
 * Atom' (mech6F — the energy-transfer fraction f = 4mM/(m+M)² across the
 * roster hydrogen 1.000 / deuterium 8/9 / carbon 48/169 / lead 0.01923; the
 * rebound law −11u/13 and −205u/207; the moderation census 2 MeV → 0.025 eV
 * in ~55 carbon hits against ~1 hydrogen hit; water and graphite moderate,
 * lead loses — the head-on idealisation named aloud).
 *
 * THE HONEST-MODEL LAW (shipped): this is the momentum chapter — g never
 * enters a walk. Impulse, conservation and the two-equation machine are
 * g-free; the one gravity walk (the bounce gauge) divides rebound by drop
 * height and g cancels before any number is trusted. No classroom g-value is
 * needed anywhere in the chapter — asserted in the verifier (M27), not
 * assumed from prose.
 *
 * RASTERS (instrument b, z-ai generated at RUN 25, no text inside either
 * image, the NO-WATERMARK GATE passed over the z-ai vision strict sweep):
 * mech6-1-striker.webp in 6.1, mech6-6-moderator.webp in 6.6, spliced into
 * the parts at the photograph anchors before assembly — pass-through stays
 * byte-honest. Seats 6.2-6.5 stay all-SVG by the three-instrument law (COM
 * maps, KE ledgers, after-speed geometry and wall-bounce reflections are
 * precisely the SVG instrument).
 *
 * THE PIN REGISTER: docs/research/pmech-ch06-wip (pin_check_mech6.py banked
 * 57/57 ALL GREEN at RUN 24; six seat harnesses v-mech601..606 all 10 ENGINE
 * + 28 PINS green at RUN 25; quiz keys banked-disjoint, probed FREE vs the
 * live 1,216-lesson bank at the RUN 24 open: [0,0,1,1,2] / [0,0,3,2,3] /
 * [0,2,0,1,1] / [0,2,2,3,3] / [0,3,0,2,3] / [0,3,2,2,0] — pairwise distinct).
 * REFERENCES: NCERT keph105 §5.11 Collisions + keph106 System of Particles
 * (real books, on disk), OpenStax UP1 ch.9 (internet, CC BY, fetched live at
 * RUN 24), the JEE 2026 mechanics momentum unit, the sibling registers
 * ch.1-5. Helper families mech6A/B/C/D/E/F are pairwise disjoint per the
 * chapter contract; the shipped lesson objects are byte-pass-through from the
 * parts.
 */


/* mech6A helpers — seat 6.1 family (disjoint per the chapter contract) */
const mech6AC = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const mech6AF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mech6ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech6ATxt = (x: number, y: number, s: string, size = 13, color = mech6AC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${mech6AF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech6ALine = (x1: number, y1: number, x2: number, y2: number, color = mech6AC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech6ABox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const mech6ACircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech6AArrow = (x1: number, y1: number, x2: number, y2: number, color = mech6AC.ink, w = 2.5): string =>
  mech6ALine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const mech6AG = (body: string | string[]): string => `<g>${Array.isArray(body) ? body.join('') : body}</g>`
const mech6APoly = (pts: string, fill: string, stroke: string, w: number = 2.5): string =>
  `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`
const mech6ABadge = (x: number, y: number, n: string, ring: string = mech6AC.teal): string =>
  mech6ACircle(x, y, 11, mech6AC.white, ring, 3) + mech6ATxt(x, y + 4.5, n, 12, mech6AC.ink, 'middle', '700')
const mech6AChip = (x: number, y: number, label: string, color: string = mech6AC.tealInk, size: number = 10.5): string => {
  const w: number = Math.round(label.length * 5.7) + 16
  return mech6ABox(x - w / 2, y - 12, w, 24, mech6AC.panel, mech6AC.sep, 12) + mech6ATxt(x, y + 4, label, size, color, 'middle', '700')
}


/* mech6B helpers — seat 6.2 family (disjoint per the chapter contract) */
const mech6BC = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const mech6BF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mech6BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech6BTxt = (x: number, y: number, s: string, size = 13, color = mech6BC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${mech6BF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">` + s + '</text>'
const mech6BLine = (x1: number, y1: number, x2: number, y2: number, color = mech6BC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech6BBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const mech6BCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech6BArrow = (x1: number, y1: number, x2: number, y2: number, color = mech6BC.ink, w = 2.5): string =>
  mech6BLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
/* dashed orbit rings for the binary waltz */
const mech6BDashCircle = (cx: number, cy: number, r: number, color: string, sw = 1.6, dash = '5 5'): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-dasharray="${dash}"/>`
/* amendment-16 step badge: light disc, dark ink, the semantic colour on the ring */
const mech6BBadge = (x: number, y: number, n: string, ring: string): string =>
  mech6BCircle(x, y, 11, mech6BC.panel, ring, 2.5) + mech6BTxt(x, y + 4, n, 11.5, mech6BC.ink, 'middle', '700')
/* amendment-16 chip: label >= 9.5 units, pill width computed from the label */
const mech6BChip = (x: number, y: number, label: string, fill: string, ink: string, size = 10): string => {
  const w = Math.round(label.length * size * 0.62) + 22
  return mech6BBox(x - w / 2, y - 13, w, 26, fill, ink, 13) + mech6BTxt(x, y + 3.5, label, size, ink, 'middle', '700')
}

/* mech6B figure functions — every coordinate computed, never eyeballed */

/* F1 — World 6B-1: the two-particle census on a number line */
const mech6BF1 = (): string => {
  const b: string[] = []
  const px = (xm: number): number => 110 + xm * 88
  b.push(mech6BTxt(380, 26, 'World 6B-1: the two-particle census', 14, mech6BC.tealInk))
  b.push(mech6BTxt(380, 46, 'a 2 kg bead at x = 1 m and a 4 kg bead at x = 4 m — where does the pair balance?', 10, mech6BC.mid, 'middle', '400'))
  b.push(mech6BLine(90, 200, 570, 200, mech6BC.ink, 2.5))
  for (let i = 0; i <= 5; i++) {
    b.push(mech6BLine(px(i), 194, px(i), 206, mech6BC.ink, 1.6))
    b.push(mech6BTxt(px(i), 226, String(i), 11, mech6BC.ink, 'middle', '500'))
  }
  b.push(mech6BTxt(612, 226, 'x (m)', 11, mech6BC.mid, 'start', '500'))
  /* the beads, areas honest to mass (r = 9√m) */
  b.push(mech6BLine(198, 177, 198, 200, mech6BC.ink, 1.8))
  b.push(mech6BCircle(198, 164, 9 * Math.sqrt(2), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(198, 140, '2 kg', 11, mech6BC.tealInk))
  b.push(mech6BLine(462, 177, 462, 200, mech6BC.ink, 1.8))
  b.push(mech6BCircle(462, 159, 18, mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(462, 130, '4 kg', 11, mech6BC.tealInk))
  /* the balance point at x_cm = 3.0 m */
  b.push(mech6BLine(374, 106, 374, 190, mech6BC.amber, 1.6, '5 4'))
  b.push(mech6BCircle(374, 200, 7.5, mech6BC.amber))
  b.push(mech6BChip(374, 94, 'x_cm = 3.0 m', mech6BC.white, mech6BC.amber, 10.5))
  /* the lever brackets below the line */
  b.push(mech6BLine(198, 252, 374, 252, mech6BC.mid, 1.8))
  b.push(mech6BLine(198, 246, 198, 258, mech6BC.mid, 1.8))
  b.push(mech6BLine(374, 246, 374, 258, mech6BC.mid, 1.8))
  b.push(mech6BTxt(286, 274, 'd1 = 2 m — the light lever', 10, mech6BC.tealInk))
  b.push(mech6BLine(374, 252, 462, 252, mech6BC.mid, 1.8))
  b.push(mech6BLine(462, 246, 462, 258, mech6BC.mid, 1.8))
  b.push(mech6BTxt(418, 296, 'd2 = 1 m — the heavy lever', 10, mech6BC.tealInk))
  b.push(mech6BChip(380, 322, 'the see-saw check: 2 kg × 2 m = 4 kg × 1 m = 4 kg·m', mech6BC.panel, mech6BC.tealInk, 10))
  /* the census ledger */
  b.push(mech6BBox(586, 76, 168, 112, mech6BC.white, mech6BC.sep, 10))
  b.push(mech6BTxt(670, 100, 'the census ledger', 10.5, mech6BC.tealInk))
  b.push(mech6BTxt(670, 126, '(2×1 + 4×4)/6', 11, mech6BC.ink, 'middle', '500'))
  b.push(mech6BTxt(670, 152, '= 18/6 = 3.0 m', 12, mech6BC.teal, 'middle', '700'))
  return mech6BSvg(760, 340, 'The two-particle census: a 2 kilogram bead at x equals 1 metre and a 4 kilogram bead at x equals 4 metres balance at x cm equals 3.0 metres, one metre from the heavy bead and two metres from the light one', b)
}

/* F2 — World 6B-2: the binary roster, on a line and as a waltzing pair */
const mech6BF2 = (): string => {
  const b: string[] = []
  const px = (xm: number): number => 150 + xm * 210
  b.push(mech6BTxt(380, 26, 'World 6B-2: the binary roster', 14, mech6BC.tealInk))
  b.push(mech6BTxt(380, 46, 'a 1 kg bead at x = 0 and a 3 kg bead at x = 2 m — the balance point sits between, in empty space', 10, mech6BC.mid, 'middle', '400'))
  b.push(mech6BLine(110, 130, 610, 130, mech6BC.ink, 2.5))
  for (const xm of [0, 0.5, 1, 1.5, 2]) {
    b.push(mech6BLine(px(xm), 124, px(xm), 136, mech6BC.ink, 1.6))
    b.push(mech6BTxt(px(xm), 156, xm.toFixed(1), 10, mech6BC.ink, 'middle', '500'))
  }
  b.push(mech6BTxt(652, 156, 'x (m)', 10.5, mech6BC.mid, 'start', '500'))
  /* the beads */
  b.push(mech6BLine(150, 121, 150, 130, mech6BC.ink, 1.8))
  b.push(mech6BCircle(150, 112, 9, mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(150, 92, '1 kg', 11, mech6BC.tealInk))
  b.push(mech6BLine(570, 121, 570, 130, mech6BC.ink, 1.8))
  b.push(mech6BCircle(570, 114, 9 * Math.sqrt(3), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(570, 82, '3 kg', 11, mech6BC.tealInk))
  /* the balance point at x_cm = 1.5 m */
  b.push(mech6BLine(465, 76, 465, 122, mech6BC.amber, 1.6, '5 4'))
  b.push(mech6BCircle(465, 130, 7, mech6BC.amber))
  b.push(mech6BChip(465, 64, 'x_cm = 1.5 m', mech6BC.white, mech6BC.amber, 10.5))
  /* lever brackets */
  b.push(mech6BLine(150, 172, 465, 172, mech6BC.mid, 1.8))
  b.push(mech6BLine(150, 166, 150, 178, mech6BC.mid, 1.8))
  b.push(mech6BLine(465, 166, 465, 178, mech6BC.mid, 1.8))
  b.push(mech6BTxt(307, 194, 'd1 = 1.5 m — the light lever', 10, mech6BC.tealInk))
  b.push(mech6BLine(465, 172, 570, 172, mech6BC.mid, 1.8))
  b.push(mech6BLine(570, 166, 570, 178, mech6BC.mid, 1.8))
  b.push(mech6BTxt(517, 194, 'd2 = 0.5 m', 10, mech6BC.tealInk))
  b.push(mech6BChip(380, 224, 'the see-saw check: 1 × 1.5 = 3 × 0.5 = 1.5 kg·m', mech6BC.panel, mech6BC.tealInk, 10))
  /* the waltz panel: orbits in the honest 3:1 ratio */
  b.push(mech6BTxt(380, 258, 'the same roster as a waltzing pair — both stars circle the empty balance point', 10.5, mech6BC.tealInk))
  b.push(mech6BDashCircle(380, 330, 66, mech6BC.sep))
  b.push(mech6BDashCircle(380, 330, 22, mech6BC.sep))
  b.push(mech6BLine(372, 330, 388, 330, mech6BC.amber, 1.6))
  b.push(mech6BLine(380, 322, 380, 338, mech6BC.amber, 1.6))
  b.push(mech6BCircle(380, 330, 5.5, mech6BC.amber))
  b.push(mech6BCircle(314, 330, 9, mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(314, 356, '1 kg · 1.5 m', 10, mech6BC.tealInk))
  b.push(mech6BCircle(402, 330, 9 * Math.sqrt(3), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(402, 358, '3 kg · 0.5 m', 11, mech6BC.tealInk))
  b.push(mech6BTxt(562, 300, 'the heavy star hugs the', 10, mech6BC.mid, 'start', '500'))
  b.push(mech6BTxt(562, 318, 'empty balance point;', 10, mech6BC.mid, 'start', '500'))
  b.push(mech6BTxt(562, 336, 'the light star swings', 10, mech6BC.mid, 'start', '500'))
  b.push(mech6BTxt(562, 354, 'wide — the orbit radii', 10, mech6BC.mid, 'start', '500'))
  b.push(mech6BTxt(562, 372, 'trade as 3 : 1', 10, mech6BC.mid, 'start', '500'))
  return mech6BSvg(760, 400, 'The binary roster: a 1 kilogram bead at zero and a 3 kilogram bead at 2 metres balance at 1.5 metres in empty space; below, the same pair waltzes, the heavy star on a 0.5 metre orbit and the light star on a 1.5 metre orbit', b)
}

/* F3 — World 6B-3: the semicircular lamina, sliced into strips */
const mech6BF3 = (): string => {
  const b: string[] = []
  const cx = 270
  const base = 330
  const R = 170
  const ycm = 0.424413 * R
  b.push(mech6BTxt(380, 26, 'World 6B-3: the semicircular lamina — sliced into strips', 14, mech6BC.tealInk))
  b.push(mech6BTxt(380, 48, 'a uniform half-disc, flat edge down, radius R — where does it balance?', 10.5, mech6BC.mid, 'middle', '400'))
  b.push(`<path d="M ${cx - R} ${base} A ${R} ${R} 0 0 1 ${cx + R} ${base} Z" fill="${mech6BC.panel}" stroke="${mech6BC.ink}" stroke-width="2.5"/>`)
  /* the strips: centres at height h above the flat edge, lengths 2√(R² − h²) */
  for (const h of [24, 60, 95, 128, 156]) {
    const half = Math.sqrt(R * R - h * h)
    b.push(`<rect x="${(cx - half).toFixed(1)}" y="${(base - h - 6).toFixed(1)}" width="${(2 * half).toFixed(1)}" height="12" fill="${mech6BC.teal}" stroke="${mech6BC.tealInk}" stroke-width="1"/>`)
  }
  /* the balance point at 0.424413 R above the flat edge */
  b.push(mech6BLine(cx, base, cx, base - ycm, mech6BC.amber, 1.8, '5 4'))
  b.push(mech6BCircle(cx, base - ycm, 6, mech6BC.red))
  b.push(mech6BTxt(256, 254, 'y_cm = 4R/3π', 10.5, mech6BC.tealInk, 'end', '700'))
  b.push(mech6BTxt(300, 254, 'a strip at height y', 10, mech6BC.mid, 'start', '500'))
  b.push(mech6BLine(338, 259, 352, 268, mech6BC.mid, 1.5))
  /* the y axis hint and the flat-edge dimension */
  b.push(mech6BArrow(84, 320, 84, 284, mech6BC.mid, 1.8))
  b.push(mech6BTxt(84, 272, 'y', 10.5, mech6BC.mid))
  b.push(mech6BLine(cx - R, 352, cx + R, 352, mech6BC.mid, 1.8))
  b.push(mech6BLine(cx - R, 346, cx - R, 358, mech6BC.mid, 1.8))
  b.push(mech6BLine(cx + R, 346, cx + R, 358, mech6BC.mid, 1.8))
  b.push(mech6BTxt(cx, 374, 'the flat edge — the diameter 2R = 1.20 m', 10.5, mech6BC.tealInk))
  /* the ledger panel walking the strip census */
  b.push(mech6BBox(458, 76, 288, 336, mech6BC.white, mech6BC.sep, 10))
  b.push(mech6BTxt(602, 102, 'the strip-integration walk', 12, mech6BC.tealInk))
  const rows: Array<[string, string, string]> = [
    ['1', mech6BC.tealInk, 'symmetry pins x_cm = 0'],
    ['2', mech6BC.amber, 'slice into strips at height y'],
    ['3', mech6BC.orange, 'strip area 2√(R² − y²) dy'],
    ['4', mech6BC.red, 'numerator (2/3)R³ · area ½πR²'],
    ['5', mech6BC.green, 'y_cm = 4R/3π = 0.424413 R'],
  ]
  rows.forEach((row, i) => {
    const y = 138 + i * 34
    b.push(mech6BBadge(486, y, row[0], row[1]))
    b.push(mech6BTxt(504, y + 4, row[2], 10, mech6BC.ink, 'start', '500'))
  })
  b.push(mech6BChip(602, 316, 'R = 0.60 m → y_cm = 0.2546 m', mech6BC.panel, mech6BC.tealInk, 10))
  b.push(mech6BTxt(602, 352, 'measured straight up from the flat edge', 9.5, mech6BC.mid, 'middle', '400'))
  b.push(mech6BTxt(602, 380, 'the wide strips live low — so the answer', 9.5, mech6BC.mid, 'middle', '400'))
  b.push(mech6BTxt(602, 396, 'sits below half the radius', 9.5, mech6BC.mid, 'middle', '400'))
  return mech6BSvg(760, 430, 'A semicircular lamina sliced into horizontal strips that shorten as they climb; the balance point sits at 0.424413 times the radius above the flat edge, and the ledger panel walks the five strip-census moves ending at 0.2546 metres for a 0.60 metre radius', b)
}

/* F4 — World 6B-4: the velocity census, arrows to one scale */
const mech6BF4 = (): string => {
  const b: string[] = []
  b.push(mech6BTxt(380, 26, 'World 6B-4: the velocity census', 14, mech6BC.tealInk))
  b.push(mech6BTxt(380, 46, 'a 3 kg bead at +4 m/s and a 5 kg bead at −2 m/s — one number for the whole crowd', 10, mech6BC.mid, 'middle', '400'))
  /* the beads on a light baseline */
  b.push(mech6BLine(60, 150, 700, 150, mech6BC.sep, 2))
  b.push(mech6BCircle(190, 150, 9 * Math.sqrt(3), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(190, 182, '3 kg', 11, mech6BC.tealInk))
  b.push(mech6BCircle(520, 150, 9 * Math.sqrt(5), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(520, 186, '5 kg', 11, mech6BC.tealInk))
  /* velocity arrows, one shared scale: 40 px per m/s */
  b.push(mech6BArrow(190, 106, 350, 106, mech6BC.teal, 3.5))
  b.push(mech6BTxt(270, 94, '+4 m/s', 11, mech6BC.teal))
  b.push(mech6BArrow(520, 106, 440, 106, mech6BC.red, 3.5))
  b.push(mech6BTxt(480, 94, '−2 m/s', 11, mech6BC.red))
  /* the crawl lane: same scale, so the arrow is honestly tiny */
  b.push(mech6BLine(150, 232, 610, 232, mech6BC.sep, 1.5, '4 4'))
  b.push(mech6BLine(368, 226, 368, 238, mech6BC.ink, 1.6))
  b.push(mech6BArrow(368, 232, 378, 232, mech6BC.green, 3.5))
  b.push(mech6BTxt(430, 226, '+0.25 m/s — the crowd\u2019s crawl', 10.5, mech6BC.green, 'start', '700'))
  b.push(mech6BTxt(430, 250, 'same scale as the bead arrows above', 9.5, mech6BC.mid, 'start', '400'))
  /* the two-route block */
  b.push(mech6BTxt(70, 272, 'route 1 — weight the velocities:', 10.5, mech6BC.tealInk, 'start', '700'))
  b.push(mech6BTxt(70, 294, 'v_cm = (3×4 + 5×(−2))/8 = 2/8 = +0.25 m/s', 11, mech6BC.ink, 'start', '500'))
  b.push(mech6BTxt(70, 320, 'route 2 — pack the momentum:', 10.5, mech6BC.tealInk, 'start', '700'))
  b.push(mech6BTxt(70, 342, 'v_cm = P/M = 2.0/8 = +0.25 m/s', 11, mech6BC.ink, 'start', '500'))
  /* the momentum bars, 8 px per kg·m/s */
  b.push(mech6BBox(460, 260, 280, 94, mech6BC.white, mech6BC.sep, 10))
  b.push(mech6BTxt(600, 282, 'the momentum bars (kg·m/s)', 10.5, mech6BC.tealInk))
  b.push(mech6BLine(560, 296, 560, 344, mech6BC.ink, 1.5))
  b.push(mech6BTxt(472, 304, 'p1 = +12', 11, mech6BC.ink, 'start', '500'))
  b.push(`<rect x="560" y="293" width="96" height="12" fill="${mech6BC.teal}"/>`)
  b.push(mech6BTxt(425, 326, 'p2 = −10', 11, mech6BC.ink, 'start', '500'))
  b.push(`<rect x="480" y="315" width="80" height="12" fill="${mech6BC.red}"/>`)
  b.push(mech6BTxt(472, 348, 'P = +2.0', 11, mech6BC.ink, 'start', '700'))
  b.push(`<rect x="560" y="337" width="16" height="12" fill="${mech6BC.green}"/>`)
  return mech6BSvg(760, 360, 'The velocity census to one shared scale: a 3 kilogram bead runs at plus 4 metres per second, a 5 kilogram bead at minus 2, and the centre of mass crawls at plus 0.25 metres per second; momentum bars price the runs at plus 12, minus 10 and a packed total of plus 2.0 kilogram metres per second', b)
}

/* F5 — the burst walk: the diplomat unmoved */
const mech6BF5 = (): string => {
  const b: string[] = []
  const px = (xm: number): number => 360 + xm * 30
  b.push(mech6BTxt(380, 26, 'the burst that cannot move the balance point', 14, mech6BC.tealInk))
  b.push(mech6BTxt(380, 46, 'an 8 kg lump drifting at +0.25 m/s bursts into 3 kg at +4 m/s and 5 kg at −2 m/s', 10, mech6BC.mid, 'middle', '400'))
  b.push(mech6BTxt(380, 70, 'the amber dots step right by 0.25 m every second — the diplomat is unmoved', 10.5, mech6BC.amber))
  b.push(mech6BLine(360, 84, 360, 320, mech6BC.sep, 1.4, '5 4'))
  /* piece paths and the COM track, honest uniform motion */
  b.push(mech6BLine(360, 120, 480, 205, mech6BC.sep, 1.5, '4 4'))
  b.push(mech6BLine(480, 205, 600, 290, mech6BC.sep, 1.5, '4 4'))
  b.push(mech6BLine(360, 120, 300, 205, mech6BC.sep, 1.5, '4 4'))
  b.push(mech6BLine(300, 205, 240, 290, mech6BC.sep, 1.5, '4 4'))
  b.push(mech6BLine(354, 110, 380, 300, mech6BC.amber, 2, '5 4'))
  const rows: Array<number> = [120, 205, 290]
  rows.forEach((y, i) => {
    b.push(mech6BLine(80, y, 700, y, mech6BC.sep, 1.5))
    b.push(mech6BTxt(86, y - 24, ['t = 0', 't = 1 s', 't = 2 s'][i], 10.5, mech6BC.mid, 'start', '500'))
  })
  /* t = 0: the whole family in one bead */
  b.push(mech6BCircle(360, 120, 9 * Math.sqrt(8), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BCircle(360, 120, 6, mech6BC.amber))
  b.push(mech6BTxt(410, 116, '8 kg — the whole family, +0.25 m/s', 10.5, mech6BC.tealInk, 'start', '500'))
  /* t = 1 s */
  b.push(mech6BCircle(480, 205, 9 * Math.sqrt(3), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(480, 232, '3 kg', 10.5, mech6BC.tealInk))
  b.push(mech6BCircle(300, 205, 9 * Math.sqrt(5), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(300, 234, '5 kg', 10.5, mech6BC.tealInk))
  b.push(mech6BCircle(px(0.25), 205, 5.5, mech6BC.amber))
  /* t = 2 s */
  b.push(mech6BCircle(600, 290, 9 * Math.sqrt(3), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(600, 318, '3 kg', 10.5, mech6BC.tealInk))
  b.push(mech6BCircle(240, 290, 9 * Math.sqrt(5), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(240, 318, '5 kg', 10.5, mech6BC.tealInk))
  b.push(mech6BCircle(px(0.5), 290, 5.5, mech6BC.amber))
  /* the ledger chips */
  b.push(mech6BChip(220, 344, 'before: P = 8 × 0.25 = 2.0 kg·m/s', mech6BC.panel, mech6BC.tealInk, 10))
  b.push(mech6BChip(560, 344, 'after: P = 12 − 10 = 2.0 kg·m/s', mech6BC.panel, mech6BC.tealInk, 10))
  return mech6BSvg(760, 360, 'A burst walk in three snapshots one second apart: an 8 kilogram lump drifting at plus 0.25 metres per second splits into a 3 kilogram piece at plus 4 and a 5 kilogram piece at minus 2 metres per second, while the amber balance point keeps stepping 0.25 metres per second', b)
}

/* SFA — solution figure: the strip census ledger for the lamina exercise */
const mech6BSFA = (): string => {
  const b: string[] = []
  const cx = 150
  const base = 200
  const R = 120
  b.push(mech6BBox(8, 8, 544, 234, mech6BC.white, mech6BC.sep, 10))
  b.push(mech6BTxt(280, 34, 'the strip census at a glance', 13, mech6BC.tealInk))
  b.push(`<path d="M ${cx - R} ${base} A ${R} ${R} 0 0 1 ${cx + R} ${base} Z" fill="${mech6BC.panel}" stroke="${mech6BC.ink}" stroke-width="2"/>`)
  for (const h of [17, 43, 71, 97, 114]) {
    const half = Math.sqrt(R * R - h * h)
    b.push(`<rect x="${(cx - half).toFixed(1)}" y="${(base - h - 4.5).toFixed(1)}" width="${(2 * half).toFixed(1)}" height="9" fill="${mech6BC.teal}" stroke="${mech6BC.tealInk}" stroke-width="0.8"/>`)
  }
  b.push(mech6BLine(cx, base, cx, base - 0.424413 * R, mech6BC.amber, 1.6, '4 4'))
  b.push(mech6BCircle(cx, base - 0.424413 * R, 5, mech6BC.red))
  b.push(mech6BTxt(136, 152, 'y_cm = 4R/3π', 10, mech6BC.tealInk, 'end', '700'))
  b.push(mech6BTxt(cx, 220, 'the flat edge', 9.5, mech6BC.mid, 'middle', '400'))
  b.push(mech6BTxt(306, 64, 'slice the half-disc into strips', 10.5, mech6BC.tealInk, 'start', '700'))
  b.push(mech6BTxt(306, 88, 'strip at height y: 2√(R² − y²) dy', 10, mech6BC.ink, 'start', '500'))
  b.push(mech6BTxt(306, 112, 'numerator: ∫ y dA = (2/3)R³', 10, mech6BC.ink, 'start', '500'))
  b.push(mech6BTxt(306, 136, 'denominator: the area ½πR²', 10, mech6BC.ink, 'start', '500'))
  b.push(mech6BTxt(306, 160, 'y_cm = (2/3)R³ ÷ ½πR² = 4R/3π', 10, mech6BC.ink, 'start', '500'))
  b.push(mech6BTxt(306, 184, '= 0.424413 × R', 10, mech6BC.ink, 'start', '500'))
  b.push(mech6BTxt(306, 212, 'R = 0.60 m → y_cm = 0.2546 m', 11, mech6BC.teal, 'start', '700'))
  return mech6BSvg(560, 250, 'A half-disc sliced into strips with its balance point marked at 0.424413 times the radius, and the ledger reading strip area, numerator, denominator and the final height 0.2546 metres for radius 0.60 metres', b)
}

/* SFB — solution figure: the merged four-bead census */
const mech6BSFB = (): string => {
  const b: string[] = []
  const px = (xm: number): number => 60 + xm * 100
  b.push(mech6BBox(8, 8, 544, 234, mech6BC.white, mech6BC.sep, 10))
  b.push(mech6BTxt(280, 34, 'the merged census — four beads, one balance point', 13, mech6BC.tealInk))
  b.push(mech6BLine(40, 160, 520, 160, mech6BC.ink, 2.5))
  for (let i = 0; i <= 4; i++) {
    b.push(mech6BLine(px(i), 154, px(i), 166, mech6BC.ink, 1.6))
    b.push(mech6BTxt(px(i), 184, String(i), 10, mech6BC.ink, 'middle', '500'))
  }
  b.push(mech6BTxt(552, 184, 'x (m)', 10, mech6BC.mid, 'end', '500'))
  const beads: Array<[number, number, number, string]> = [
    [0, 1, 9, '1 kg'],
    [1, 2, 9 * Math.sqrt(2), '2 kg'],
    [2, 3, 9 * Math.sqrt(3), '3 kg'],
    [4, 4, 18, '4 kg'],
  ]
  beads.forEach((bd) => {
    const x = px(bd[0])
    b.push(mech6BLine(x, 160 - bd[2], x, 160, mech6BC.ink, 1.6))
    b.push(mech6BCircle(x, 160 - bd[2] - bd[2], bd[2], mech6BC.panel, mech6BC.ink, 2.5))
    b.push(mech6BTxt(x, 160 - 2 * bd[2] - 10, bd[3], 10, mech6BC.tealInk))
  })
  b.push(mech6BLine(300, 82, 300, 152, mech6BC.amber, 1.6, '5 4'))
  b.push(mech6BCircle(300, 160, 7, mech6BC.amber))
  b.push(mech6BChip(300, 70, 'x_cm = 2.4 m', mech6BC.white, mech6BC.amber, 10.5))
  b.push(mech6BTxt(280, 214, 'weights: 1×0 + 2×1 + 3×2 + 4×4 = 24 kg·m over 10 kg', 10.5, mech6BC.ink, 'middle', '500'))
  return mech6BSvg(560, 250, 'A number line with beads of 1, 2, 3 and 4 kilograms at 0, 1, 2 and 4 metres, and the merged family balancing at 2.4 metres', b)
}

/* SFC — solution figure: the burst\u2019s impulse pair */
const mech6BSFC = (): string => {
  const b: string[] = []
  b.push(mech6BBox(8, 8, 544, 234, mech6BC.white, mech6BC.sep, 10))
  b.push(mech6BTxt(280, 34, 'the burst\u2019s impulse pair — equal and opposite', 13, mech6BC.tealInk))
  b.push(mech6BTxt(30, 78, 'the 3 kg piece climbs:', 10.5, mech6BC.tealInk, 'start', '700'))
  b.push(mech6BCircle(170, 102, 9 * Math.sqrt(3), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BArrow(190, 102, 280, 102, mech6BC.teal, 3))
  b.push(mech6BTxt(235, 90, '+11.25 kg·m/s', 10.5, mech6BC.teal))
  b.push(mech6BTxt(310, 96, '+0.25 → +4 m/s, Δv = +3.75 m/s', 9.5, mech6BC.ink, 'start', '500'))
  b.push(mech6BTxt(310, 114, 'impulse = 3 × 3.75 = +11.25', 9.5, mech6BC.ink, 'start', '500'))
  b.push(mech6BTxt(30, 158, 'the 5 kg piece falls:', 10.5, mech6BC.tealInk, 'start', '700'))
  b.push(mech6BCircle(170, 182, 9 * Math.sqrt(5), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BArrow(150, 182, 60, 182, mech6BC.red, 3))
  b.push(mech6BTxt(105, 170, '−11.25 kg·m/s', 10.5, mech6BC.red))
  b.push(mech6BTxt(310, 176, '+0.25 → −2 m/s, Δv = −2.25 m/s', 9.5, mech6BC.ink, 'start', '500'))
  b.push(mech6BTxt(310, 194, 'impulse = 5 × (−2.25) = −11.25', 9.5, mech6BC.ink, 'start', '500'))
  b.push(mech6BChip(280, 226, 'the pair cancels: +11.25 − 11.25 = 0', mech6BC.panel, mech6BC.tealInk, 10))
  return mech6BSvg(560, 250, 'The burst impulse pair drawn equal and opposite: the 3 kilogram piece takes plus 11.25 kilogram metres per second and the 5 kilogram piece takes minus 11.25, and the pair cancels', b)
}


/* mech6C helpers — seat 6.3 family (disjoint per the chapter contract) */
const mech6CC = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const mech6CF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mech6CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech6CTxt = (x: number, y: number, s: string, size = 13, color = mech6CC.ink, anchor = 'middle', weight = '600'): string =>
  '<text' + (color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"') + ' x="' + x + '" y="' + y + '" font-family="' + mech6CF + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mech6CLine = (x1: number, y1: number, x2: number, y2: number, color = mech6CC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech6CBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const mech6CCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech6CArrow = (x1: number, y1: number, x2: number, y2: number, color = mech6CC.ink, w = 2.5): string =>
  mech6CLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
/* amendment-16 instruments: circled step badge (light disc, dark ink, semantic ring) and computed pill chip */
const mech6CBadge = (cx: number, cy: number, n: number, ring: string): string =>
  mech6CCircle(cx, cy, 6.5, mech6CC.panel, ring, 3) + mech6CTxt(cx, cy + 4.2, String(n), 11, mech6CC.ink, 'middle', '700')
const mech6CChip = (cx: number, cy: number, label: string, fill: string, ink: string): string =>
  mech6CBox(cx - (label.length * 6.4 + 18) / 2, cy, label.length * 6.4 + 18, 24, fill, ink, 12) +
  mech6CTxt(cx, cy + 16.5, label, 10, ink, 'middle', '700')


/* mech6D helpers — seat 6.4 family (disjoint per the chapter contract) */
const mech6DC = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const mech6DF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mech6DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech6DTxt = (x: number, y: number, s: string, size = 13, color = mech6DC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${mech6DF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech6DLine = (x1: number, y1: number, x2: number, y2: number, color = mech6DC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech6DBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const mech6DCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech6DArrow = (x1: number, y1: number, x2: number, y2: number, color = mech6DC.ink, w = 2.5): string =>
  mech6DLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const mech6DChip = (x: number, y: number, label: string, ring: string): string => {
  const w = 16 + label.length * 5.9
  return mech6DBox(x, y, w, 22, mech6DC.panel, ring, 11) + mech6DTxt(x + w / 2, y + 15, label, 10, mech6DC.tealInk, 'middle', '700')
}
const mech6DBadge = (cx: number, cy: number, n: number, ring: string): string =>
  mech6DCircle(cx, cy, 11, mech6DC.white, ring, 3) + mech6DTxt(cx, cy + 4, String(n), 12, mech6DC.ink, 'middle', '700')


/* mech6E helpers — seat 6.5 family (disjoint per the chapter contract) */
const mech6EC = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const mech6EF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mech6ESvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech6ETxt = (x: number, y: number, s: string, size = 13, color = mech6EC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${mech6EF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech6ELine = (x1: number, y1: number, x2: number, y2: number, color = mech6EC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech6EBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const mech6ECircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech6EArrow = (x1: number, y1: number, x2: number, y2: number, color = mech6EC.ink, w = 2.5): string =>
  mech6ELine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const mech6EArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = mech6EC.mid, w = 2): string => {
  const px = (a: number): number => cx + r * Math.cos(a * Math.PI / 180)
  const py = (a: number): number => cy + r * Math.sin(a * Math.PI / 180)
  const sweep = a2 > a1 ? 1 : 0
  return `<path d="M ${px(a1).toFixed(1)} ${py(a1).toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${px(a2).toFixed(1)} ${py(a2).toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`
}
const mech6EPoly = (pts: [number, number][], color = mech6EC.mid, w = 2): string => {
  const parts: string[] = []
  for (const p of pts) { parts.push(p[0].toFixed(1) + ',' + p[1].toFixed(1)) }
  return `<polyline points="${parts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
}
const mech6EBadge = (x: number, y: number, n: string, ring: string): string =>
  mech6ECircle(x, y, 8, mech6EC.panel2, ring, 2.5) + mech6ETxt(x, y + 4, n, 12, mech6EC.ink, 'middle', '700')


/* mech6F helpers — seat 6.6 family (disjoint per the chapter contract) */
const mech6FC = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const mech6FF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mech6FSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech6FTxt = (x: number, y: number, s: string, size = 13, color = mech6FC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${mech6FF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech6FLine = (x1: number, y1: number, x2: number, y2: number, color = mech6FC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech6FBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const mech6FCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech6FArrow = (x1: number, y1: number, x2: number, y2: number, color = mech6FC.ink, w = 2.5): string =>
  mech6FLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const mech6FChip = (cx: number, cy: number, label: string, fill: string, ring: string, ink: string): string => {
  const w = label.length * 5.9 + 16
  return mech6FBox(cx - w / 2, cy - 10, w, 20, fill, ring, 10) + mech6FTxt(cx, cy + 3.5, label, 10.5, ink, 'middle', '700')
}
const mech6FBadge = (cx: number, cy: number, n: string, ring: string): string =>
  mech6FCircle(cx, cy, 6.5, mech6FC.white, ring, 3) + mech6FTxt(cx, cy + 4, n, 10.5, mech6FC.ink, 'middle', '700')
const mech6FStair = (x0: number, y0: number, n: number, dx: number, dy: number, color: string, w = 2): string[] =>
  Array.from({ length: n }, (_, i) => {
    const x = x0 + i * dx
    const y = y0 + i * dy
    return [mech6FLine(x, y, x + dx, y, color, w), mech6FLine(x + dx, y, x + dx, y + dy, color, w)]
  }).reduce<string[]>((a, b) => a.concat(b), [])
const mech6FCurve = (x0: number, x1: number, yTop: number, yBot: number, color: string): string[] => {
  const tMax = Math.log10(206)
  const pts: Array<[number, number]> = Array.from({ length: 47 }, (_, i) => {
    const t = (i / 46) * tMax
    const M = Math.pow(10, t)
    const f = (4 * M) / ((1 + M) * (1 + M))
    return [x0 + (t / tMax) * (x1 - x0), yBot - f * (yBot - yTop)]
  })
  return pts.slice(1).map((p, i) => mech6FLine(pts[i][0], pts[i][1], p[0], p[1], color, 3))
}

export const lessonMech601: Lesson = {
  id: 'pmech-impulse-restatement',
  number: '6.1',
  title: 'Impulse and Restatement',
  concepts: [
    'momentum p = mv — the hard-to-stop number',
    'the restatement: F = Δp/Δt, the second law in momentum form',
    'impulse J = F_avg Δt — a push priced by how hard and how long',
    'the impulse-momentum theorem: J = Δp',
    'impulse is the AREA under the F-t curve',
    'the airbag mirror: stretch Δt tenfold, shrink F tenfold — 3,000 N against 30,000 N',
    'N·s and kg·m/s — one unit in two coats',
  ],
  objectives: [
    'Define momentum as the hard-to-stop number, p = m v in kg·m/s — the striker\u2019s 0.020 kg at 10 m/s carrying 0.2 kg·m/s, the 0.8 kg ball at 2.5 m/s carrying 2.0 kg·m/s, and the 60 kg driver at 15 m/s carrying 900 kg·m/s — and show that N·s and kg·m/s are one unit in two coats',
    'Restate Newton\u2019s second law in momentum form, F = Δp/Δt, deriving it from F = m a in four moves and closing it on the striker: a = 10/0.008 = 1250 m/s² and F = 0.020 × 1250 = 25 N, the register\u2019s own flick',
    'Define impulse as a force priced by its stay, J = F_avg Δt in N·s, and compute the striker\u2019s 25 N × 8 ms = 0.2 N·s — the receipt that buys the 10 m/s',
    'Run the impulse-momentum theorem J = Δp on the airbag mirror: the driver\u2019s fixed 900 N·s stop priced at 3,000 N over the airbag\u2019s 0.30 s and 30,000 N over the wheel\u2019s 0.03 s — the tenfold ratio and the safety craft behind it',
    'Read impulse as the AREA under the F-t curve: the triangular push\u2019s ½ × 80 N × 0.05 s = 2.0 N·s handing the 0.8 kg ball 2.5 m/s, with the 40 N average-force rectangle as its twin receipt',
    'Carry the folded register whole — the pool\u2019s A New Look at Momentum and this seat\u2019s impulse are one theorem, F = Δp/Δt with J = Δp, the engine every later seat of chapter 6 runs on',
  ],
  prerequisites: ['pmech-energy-shortcut', 'pmech-power-rate-of-work'],
  sources: ['ncert-class-11-keph105-106', 'openstax-up1-ch9'],
  blocks: [
    { kind: 'heading', text: 'A New Question: Not How Far — How Hard to Stop' },
    { kind: 'para', text: 'Chapter 5 closed its ledger with a beautiful question: how much? How much work a force bills. How much energy an account holds. How fast the work pours in. Every answer wore joules. This chapter opens a different door. It asks: how hard is this thing to stop? A bicycle rolls toward you, slow. One hand stops it. A bus rolls toward you at the same speed. You step aside. A paper ball arrives, and you catch it for fun. The same ball, soaked and thrown hard — no thank you. Something in you weighs every moving thing this way, instantly. Physics gives that feeling a number. This chapter builds the number, hands it a law, and watches what it does when moving things meet. That meeting is called a collision — the bump, the crash, the strike — and five of this chapter\u2019s six seats live inside it. The prerequisite seats, pmech-energy-shortcut and pmech-power-rate-of-work, closed chapter 5\u2019s account. This seat opens chapter 6\u2019s engine.' },
    { kind: 'para', text: 'A word on honesty before the first number: every world here is pinned to engine truth — computed, never remembered — and the register is small enough to say aloud. World 6A-1: a carrom striker of mass 20 g, flicked by a finger in contact for 8 ms, pushing with an average force of 25 N. World 6A-2: a 60 kg driver riding at 15 m/s, brought to rest two ways — an airbag\u2019s gentle 0.30 s and a hard wheel\u2019s cruel 0.03 s. World 6A-3: a force that grows like a triangle on a graph, base 0.05 s, peak 80 N, pushing a 0.8 kg ball. Every number you will meet here is one of these, or arithmetic on these. One confession belongs at the door: the chapter\u2019s plan once carried a second opening title, A New Look at Momentum — because that title and this one are one theorem in two coats. Both restate Newton\u2019s second law in momentum form, F = Δp/Δt, and both end at the same receipt, J = Δp. The pool folded them together. This seat carries the whole folded register: the new look IS this lesson\u2019s middle act.' },
    { kind: 'para', text: 'The chapter climbs a six-seat ladder, and this seat is its foundation — every later seat runs on the engine built here:' },
    { kind: 'list', ordered: true, items: [
      'Impulse and Restatement — momentum p = m v, the restatement F = Δp/Δt, impulse J = F_avg Δt, and the theorem J = Δp that binds them (this seat, id pmech-impulse-restatement)',
      'Centre of Mass and Linear Momentum — the diplomat\u2019s point, the system\u2019s total momentum, and the third-law argument that conserves it (id pmech-centre-of-mass-momentum)',
      'Collision Taxonomy — elastic, inelastic, perfectly inelastic: what momentum always keeps and what energy only sometimes keeps (id pmech-collision-taxonomy)',
      'General Equation for Direct Impact — the one-dimensional machine: momentum plus restitution, solving for both after-speeds (id pmech-direct-impact-equations)',
      'Two-Dimensional Collisions — the same bookkeeping per component, the line of impact, and the wall\u2019s oblique bounce (id pmech-two-dimensional-collisions)',
      'Collision of a Neutron with an Atom — the head-on elastic machine at nuclear scale, and how moderators tame a fast neutron (id pmech-neutron-atom-collision)',
    ] },
    { kind: 'heading', text: 'Momentum: the Hard-to-Stop Number' },
    { kind: 'para', text: 'Play the feeling out first, the way this book always does. A toy car rolls toward you, slow. One finger stops it. The same car, fast. Two fingers. A real car, slow. A whole wall, please. What grew between those stops? Three things. The mass grew, from toy to real. The speed grew, from slow to fast. And the oomph of the stop grew with BOTH at once. Physicists call that oomph MOMENTUM. The word is old, but the idea is one multiplication. Take the mass. Take the velocity. Multiply. That product is the momentum, written p = m v. A heavy thing has more of it. A fast thing has more of it. A heavy, fast thing has the most of all — why the bus outranks the bicycle. Two cautions make the definition honest. First, momentum is a VECTOR — it points the way the body moves, so a striker flying east carries a different momentum from the same striker flying west, at the same size. Second, the unit is kg·m/s, and you will meet its twin coat, the newton-second, before this seat ends.' },
    { kind: 'callout', tone: 'definition', title: 'Momentum, defined', text: 'The MOMENTUM of a body is said to be the product of its mass and its velocity: p = m v, a vector pointing along the velocity, measured in kg·m/s. In five-year-old words: momentum is how hard it is to stop you. Multiply how much of you there is by how fast you are going, and that product is the number the stop must fight — the bus has more of it than the bicycle, always, and the wall knows the difference.' },
    { kind: 'para', text: 'Now price the register\u2019s three movers, and feel the range. The striker: 0.020 kg at 10 m/s carries p = 0.020 × 10 = 0.2 kg·m/s — small, but real. The ball of World 6A-3: 0.8 kg at 2.5 m/s carries p = 0.8 × 2.5 = 2.0 kg·m/s — ten times the striker\u2019s. The driver: 60 kg at 15 m/s carries p = 60 × 15 = 900 kg·m/s — four hundred and fifty times the ball\u2019s; a person in a car is neither pocket-sized nor slow. Same formula, three very different bills. The census panel below draws all three side by side, and the rest of the seat keeps these three numbers in play. Notice what it teaches: mass and speed TRADE. The striker is light but quick. The driver is heavy and quicker still. The ball sits between. Momentum prices the trade fairly — the number every later seat will be found spending.' },
    { kind: 'figure', caption: 'the momentum census across the chapter\u2019s three pinned worlds: the 20 g striker at 10 m/s carrying 0.2 kg·m/s, the 0.8 kg ball at 2.5 m/s carrying 2.0 kg·m/s, and the 60 kg driver at 15 m/s carrying 900 kg·m/s — one formula, p = m v, pricing three very different movers, and heavy-and-fast beating heavy or fast every time.', svg: mech6ASvg(760, 310, 'The momentum census: the 20 gram striker at 10 metres per second carries 0.2 kilogram metres per second, the 0.8 kilogram ball at 2.5 metres per second carries 2.0, and the 60 kilogram driver at 15 metres per second carries 900 — one formula, p equals m v, pricing three movers', [
      mech6ATxt(380, 28, 'the momentum census: p = m v', 14, mech6AC.tealInk),
      mech6ATxt(380, 48, 'one formula, three very different bills', 10, mech6AC.mid, 'middle', '400'),
      mech6ABox(30, 70, 225, 190, mech6AC.white, mech6AC.sep, 10),
      mech6ATxt(142, 96, 'the striker', 12, mech6AC.teal, 'middle', '700'),
      mech6ACircle(105, 175, 24, mech6AC.teal),
      mech6ATxt(105, 179, '20 g', 11, mech6AC.white),
      mech6ATxt(105, 215, '0.020 kg', 10, mech6AC.mid, 'middle', '400'),
      mech6AArrow(140, 175, 225, 175, mech6AC.orange, 3),
      mech6ATxt(182, 160, '10 m/s', 10.5, mech6AC.orange),
      mech6AChip(142, 245, 'p = 0.2 kg·m/s'),
      mech6ABox(268, 70, 225, 190, mech6AC.white, mech6AC.sep, 10),
      mech6ATxt(380, 96, 'the ball', 12, mech6AC.teal, 'middle', '700'),
      mech6ACircle(345, 172, 21, mech6AC.amber),
      mech6ATxt(345, 176, '0.8 kg', 11, mech6AC.white),
      mech6AArrow(378, 172, 463, 172, mech6AC.orange, 3),
      mech6ATxt(420, 158, '2.5 m/s', 10.5, mech6AC.orange),
      mech6AChip(380, 245, 'p = 2.0 kg·m/s'),
      mech6ABox(505, 70, 225, 190, mech6AC.white, mech6AC.sep, 10),
      mech6ATxt(617, 96, 'the driver', 12, mech6AC.teal, 'middle', '700'),
      mech6ACircle(570, 130, 9, mech6AC.red),
      mech6ABox(556, 143, 28, 44, mech6AC.panel, mech6AC.ink, 5),
      mech6ATxt(570, 170, '60 kg', 10.5, mech6AC.tealInk),
      mech6AArrow(600, 165, 690, 165, mech6AC.orange, 3),
      mech6ATxt(645, 150, '15 m/s', 10.5, mech6AC.orange),
      mech6AChip(617, 245, 'p = 900 kg·m/s'),
      mech6ATxt(380, 292, 'heavy-and-fast beats heavy or fast — the stop must fight the product', 10, mech6AC.mid, 'middle', '400'),
    ]) },
    { kind: 'terms', items: [
      { term: 'momentum', def: 'the product of mass and velocity, p = m v; a vector in kg·m/s that prices how hard a body is to stop — from the striker\u2019s 0.2 kg·m/s to the driver\u2019s 900 kg·m/s.' },
      { term: 'impulse', def: 'a push\u2019s total effect through time: J = F_avg Δt, in N·s — how hard the force was, times how long it stayed.' },
      { term: 'average force', def: 'the single steady force that delivers the same impulse as the real, varying force over the same interval — the triangle\u2019s 40 N to its 80 N peak, the finger\u2019s 25 N over its wobble.' },
      { term: 'contact time', def: 'the interval Δt a push actually lasts — the finger\u2019s 8 ms, the airbag\u2019s 0.30 s, the wheel\u2019s 0.03 s; the lever every safety machine pulls.' },
      { term: 'impulse-momentum theorem', def: 'J = Δp: the impulse delivered equals the momentum change caused — the second law integrated through time.' },
      { term: 'the restatement', def: 'Newton\u2019s second law in momentum form, F = Δp/Δt: force is the rate momentum changes — the form Newton himself used, and the hinge of the whole collision chapter.' },
    ] },
    { kind: 'heading', text: 'A New Look at the Second Law: F = Δp/Δt' },
    { kind: 'para', text: 'Here is the folded register\u2019s heart, and it deserves its old name back. Ask what Newton\u2019s second law says, and you hear: force equals mass times acceleration, F = m a. True — for a mass that holds still while you push it. But Newton himself did not write it that way. He defined motion by its QUANTITY — what this chapter has just named momentum — and said the force changes the quantity. His second law, in his own words: the force equals how fast the momentum changes. In symbols, F = Δp/Δt. The same law. Not a rival, a RESTATEMENT — the derivation below proves it in four moves. Why restate a law that already works? Two reasons. The small one: the restated form is bigger. F = m a needs the mass to hold still during the push; F = Δp/Δt does not. A rocket burns fuel as it flies; its mass falls by the second; the old form stumbles there and the momentum form does not blink. The enormous one: the momentum form hands the collision chapter its engine. What a collision changes, first and fastest, is momentum — and this is the law that speaks it natively.' },
    { kind: 'derivation', title: 'the restatement, derived in four moves', statement: 'For a body of constant mass, the second law F = m a and the momentum form F = Δp/Δt say the same thing — and the walk from one to the other is four honest moves, checked afterwards on the striker\u2019s own numbers.', steps: [
      { label: 'start where chapter 3 left it', formula: 'F = m a', explanation: 'The force engine\u2019s law: net force equals mass times acceleration.' },
      { label: 'constant mass, so the acceleration is a velocity change over time', formula: 'a = \\dfrac{v - u}{\\Delta t}', explanation: 'Acceleration is only the velocity\u2019s change divided by the contact time — chapter 1\u2019s definition wearing new clothes.' },
      { label: 'substitute, and let the mass climb onto the change', formula: 'F = m \\cdot \\dfrac{v - u}{\\Delta t} = \\dfrac{m v - m u}{\\Delta t} = \\dfrac{\\Delta p}{\\Delta t}', explanation: 'The mass multiplies the whole velocity change, and m v is the after-momentum while m u is the before-momentum: the top has quietly become a momentum change.' },
      { label: 'cross-multiply the interval', formula: 'F \\, \\Delta t = \\Delta p', explanation: 'Force times its stay equals momentum change. The left side is about to be named the impulse J; the right side is the change it bought.' },
    ], result: 'Newton\u2019s second law restated: F = Δp/Δt, the net force equals the rate momentum changes — and, multiplied through by Δt, its integrated twin J = Δp. One theorem, two sentences, the whole chapter\u2019s engine — and the register the pool\u2019s other title, A New Look at Momentum, was named for.' },
    { kind: 'callout', tone: 'theorem', title: 'The restatement of the second law', text: 'THE RESTATEMENT (Newton\u2019s second law in momentum form): F = Δp/Δt — the net force on a body equals the rate at which its momentum changes. In five-year-old words: a force is a momentum pump. It does not just make things speed up. It pours momentum in, and the faster it pours, the bigger the force. Stop the pump and the momentum stops moving — but whatever momentum is already there keeps gliding until something takes it away.' },
    { kind: 'para', text: 'Test the restatement on the striker before trusting it — a law you have not closed on a number is only a rumour. The striker gains 10 m/s during an 8 ms contact, so its acceleration reads a = Δv/Δt = 10/0.008 = 1250 m/s², and its mass is 0.020 kg, so the force must be F = m a = 0.020 × 1250 = 25 N — the register\u2019s average force, from the speed side instead of the force side. Now read the same world through the restatement instead: Δp = 0.020 × 10 = 0.2 kg·m/s, spread over Δt = 0.008 s, so F = Δp/Δt = 0.2/0.008 = 25 N. The same 25, both doors. The ladder figure below draws the whole walk — F = m a at the top rung, J = Δp at the bottom — with the striker\u2019s numbers riding along at every step. Later seats will spend this trust — the law you just closed twice — every time they assume momentum conservation inside a collision.' },
    { kind: 'figure', caption: 'the restatement ladder, rung by rung: F = m a becomes F = m Δv/Δt, which becomes F = Δp/Δt, and one cross-multiplication by Δt turns it into J = F Δt = Δp — with the striker\u2019s own numbers riding along (a = 1250 m/s², 25 N, 0.008 s, 0.2 N·s), four moves from chapter 3\u2019s engine to this chapter\u2019s.', svg: mech6ASvg(760, 340, 'The restatement ladder in four moves: F equals m a becomes F equals m delta v over delta t, then F equals delta p over delta t, and multiplying by delta t gives J equals F delta t equals delta p — the striker closing at 25 newtons and 0.2 newton seconds', [
      mech6ATxt(380, 26, 'the restatement ladder: F = m a becomes J = Δp', 14, mech6AC.tealInk),
      mech6ATxt(380, 46, 'four moves from chapter 3\u2019s engine to this chapter\u2019s — the striker\u2019s numbers riding along', 10, mech6AC.mid, 'middle', '400'),
      mech6ABox(170, 62, 440, 48, mech6AC.white, mech6AC.sep, 8),
      mech6ATxt(190, 92, 'the second law, as chapter 3 built it', 11, mech6AC.mid, 'start', '600'),
      mech6ATxt(592, 92, 'F = m a', 13, mech6AC.tealInk, 'end', '700'),
      mech6AArrow(385, 113, 385, 125, mech6AC.mid, 2),
      mech6ABox(170, 128, 440, 48, mech6AC.white, mech6AC.sep, 8),
      mech6ATxt(190, 158, 'constant mass: a = Δv/Δt', 11, mech6AC.mid, 'start', '600'),
      mech6ATxt(592, 158, 'F = m Δv / Δt', 13, mech6AC.tealInk, 'end', '700'),
      mech6AArrow(385, 179, 385, 191, mech6AC.mid, 2),
      mech6ABox(170, 194, 440, 48, mech6AC.white, mech6AC.sep, 8),
      mech6ATxt(190, 224, 'm Δv = Δp — the momentum change', 11, mech6AC.mid, 'start', '600'),
      mech6ATxt(592, 224, 'F = Δp / Δt', 13, mech6AC.teal, 'end', '700'),
      mech6AArrow(385, 245, 385, 257, mech6AC.mid, 2),
      mech6ABox(170, 260, 440, 48, mech6AC.white, mech6AC.sep, 8),
      mech6ATxt(190, 290, 'multiply through by Δt — the impulse', 11, mech6AC.mid, 'start', '600'),
      mech6ATxt(592, 290, 'J = F Δt = Δp', 13, mech6AC.green, 'end', '700'),
      mech6ABadge(135, 86, '1'),
      mech6ABadge(135, 152, '2'),
      mech6ABadge(135, 218, '3', mech6AC.amber),
      mech6ABadge(135, 284, '4', mech6AC.green),
      mech6AChip(150, 322, 'a = 1250 m/s²'),
      mech6AChip(380, 322, 'F = 25 N, both doors'),
      mech6AChip(610, 322, 'J = 0.2 N·s'),
    ]) },
    { kind: 'para', text: 'So why did the chapter fold two titles into one theorem? Because the restatement is the hinge everything else swings on. Look at what it says when NOBODY pushes: F = 0, so Δp = 0 — the momentum does not change. A body keeps its momentum until a force takes it away. Now push two bodies against each other — a collision — and let Newton\u2019s third law join the room: the two forces are equal and opposite, so the two momentum changes are equal and opposite too, and their SUM never moves. That is momentum conservation — it falls out of the restatement for free. Seat 6.2 will cash that cheque for whole systems. Seats 6.3 through 6.6 will spend it on crashes, equations, angles and nuclei. And the register the folded title carried — the new look at momentum — is exactly this hinge: one law, F = Δp/Δt, wearing its two coats. You now own both coats. The rest of this seat teaches what the law buys when a push lasts a countable time — which is every push there has ever been.' },
    { kind: 'heading', text: 'Impulse: a Push Priced by Its Stay' },
    { kind: 'para', text: 'Back to the finger and the striker. The push lasts 8 ms — eight thousandths of a second — and averages 25 N. Which number tells you how fast the striker leaves: the 25, or the 8? Neither, alone. A 25 N push held a second is a different event from a 25 N push held a blink. What matters is the PAIR: how hard, and for how long. Everyday English already knows this. You do not catch an egg by being gentle only — you catch it gentle AND long, pulling your hands back so the stop takes time. You do not drive a nail by being strong only — you strike, brief and fierce. Physics gives the pair one name and one product. The IMPULSE is a push\u2019s total effect through time: the force\u2019s average size times its stay, J = F_avg Δt. The AVERAGE FORCE is the one steady force that would do the same job as the real, wobbling force over the same interval. The unit is the newton-second, N·s: a newton, held for a second. Small name, big idea — the push\u2019s whole receipt.' },
    { kind: 'callout', tone: 'definition', title: 'Impulse, defined', text: 'The IMPULSE delivered by a force is said to be the product of the force\u2019s average value and the time it acts: J = F_avg Δt, measured in N·s. In five-year-old words: impulse is a push counted two ways at once — how hard, and for how long. A soft push held long can deliver exactly the same impulse as a fierce push held brief, just as a slow drip and a quick splash can fill the same bucket.' },
    { kind: 'equation', latex: 'J = F_{\\text{avg}} \\, \\Delta t', note: 'the receipt in its first coat: the striker\u2019s 25 N held for 8 ms draws a rectangle of area 0.2 N·s — and area, the next act will show, is the receipt\u2019s true face.' },
    { kind: 'para', text: 'Now bolt the two acts together — the restatement has been waiting for this sentence. F = Δp/Δt says the force equals the momentum change per unit of time. Multiply both sides by Δt and the time clears out: $F \\Delta t = \\Delta p$. The left side is the impulse — a force held for a time. The right side is the momentum change — the before-and-after difference of the account. So the impulse a push delivers IS the momentum change it causes: $J = \\Delta p$. Write it in full and it reads J = m v − m u, the after-momentum minus the before-momentum. This is the IMPULSE-MOMENTUM THEOREM — the second law integrated through time, Newton\u2019s instant statement cashed over an interval. Chapter 5 did exactly this with distance: W = F d became W = ΔK, work collected over a displacement. This chapter does it with time: J = F Δt becomes J = Δp, force collected over a stay. Two intervals, two ledgers, one habit of thought — integrate the law, and the interval pays you back.' },
    { kind: 'callout', tone: 'theorem', title: 'The impulse-momentum theorem', text: 'THE IMPULSE-MOMENTUM THEOREM: J = Δp — the impulse a force delivers equals the momentum change it causes, whatever the force\u2019s shape in time. In five-year-old words: every push leaves a receipt, and the receipt says exactly how much your momentum moved. No more, no less — and the next section shows the receipt is drawn as an area.' },
    { kind: 'equation', latex: 'J = \\Delta p = m v - m u', note: 'the theorem in full: from the before-speed u to the after-speed v, the momentum change is fixed — and the impulse must match it to the newton-second.' },
    { kind: 'example', title: 'World 6A-1 — the carrom striker, priced to the newton-second', steps: [
      'Take the world in honest units first: the striker\u2019s 20 g is 0.020 kg, and the finger\u2019s 8 ms is 8 × 10⁻³ s = 0.008 s — conversions before arithmetic, always.',
      'Now the impulse: J = F_avg Δt = 25 × 0.008 = 0.2 N·s. A small push, but the whole push there is.',
      'So the theorem hands it over: Δp = J = 0.2 kg·m/s, and the striker starts from rest, so Δv = Δp/m = 0.2/0.020 = 10 m/s.',
      'Hence the cross-check: a = Δv/Δt = 10/0.008 = 1250 m/s², and F = m a = 0.020 × 1250 = 25 N — the very number the world began with. The loop closes.',
    ], answer: 'J = 0.2 N·s; the striker leaves at Δv = 10 m/s; the loop closes at F = 25 N' },
    { kind: 'para', text: 'Look at the units for a moment, because they are quietly announcing a marriage. Impulse is measured in N·s. Momentum is measured in kg·m/s. The theorem J = Δp says they are the same quantity — so the units must agree, and they do, in one line: 1 N = 1 kg·m/s², so 1 N·s = 1 kg·m/s² × s = 1 kg·m/s. The newton-second and the kilogram-metre-per-second are one unit in two coats, and the theorem is not a coincidence between strangers — the two sides are the same physics, and even their units intermarry. And the photograph beside this section catches the register at full scale — the striker, the finger, the flick — the short hard honest push this whole seat has been pricing with one multiplication. Hold it in mind through the next act, which asks the question this theorem was born to answer: given a stop you cannot avoid, how do you choose HOW it stops?' },
    { kind: 'image', src: '/figures/mechanics/mech6-1-striker.webp', alt: 'A white carrom striker disc just flicked, sliding across a powder-dusted polished wooden carrom board toward a cluster of wooden coins under warm lamplight, slight motion blur on the striker alone.', caption: 'The striker at the moment of the flick. The white disc has just left the finger: a short, hard push — a few newtons held for a few thousandths of a second — and the whole bill is one multiplication, J = F·Δt. The coins wait in the cluster ahead; the striker arrives carrying the momentum that flick bought, and every collision the rest of this chapter prices begins exactly here.' },
    { kind: 'callout', tone: 'warn', title: 'The airbag does not soften the bill', text: 'A careless reading says the airbag reduces the impulse. It does not. The crash fixes Δp: the driver\u2019s 900 kg·m/s must go to zero, so J = 900 N·s whether the stop is soft or cruel. What the bag changes is the TIME — 0.30 s instead of 0.03 s, ten times longer — and the force F = J/Δt falls tenfold, from 30,000 N to 3,000 N. Stretch the time, shrink the force, keep the bill. That is the whole trick, and the next section draws it.' },
    { kind: 'heading', text: 'World 6A-2: the Airbag Mirror — Same Bill, Tenfold Force' },
    { kind: 'para', text: 'Now the safety world — the seat\u2019s deepest lesson in its most practical coat. A 60 kg driver rides forward at 15 m/s, so the momentum account holds p = 60 × 15 = 900 kg·m/s. The crash is coming; the driver will be brought to rest. That sentence fixes everything. The momentum must change by Δp = 900 kg·m/s — minus nine hundred, the whole account — so the impulse is already decided, J = 900 N·s, before any engineer has drawn a cushion. The only freedom left on the drawing board is TIME. Stop the driver against the airbag: it flattens and yields, and the stop takes 0.30 s. The average force reads F = Δp/Δt = 900/0.30 = 3,000 N. Stop the same driver against the bare wheel, rigid and proud: the stop takes 0.03 s — ten times faster — and the force reads F = 900/0.03 = 30,000 N. Ten times less time, ten times more force. The mirror figure below draws both receipts to honest proportion: a low wide rectangle and a tall narrow one, equal areas, tenfold heights. The bill is identical. The payment plan is everything.' },
    { kind: 'figure', caption: 'the airbag mirror drawn to honest proportion: the driver\u2019s fixed 900 N·s paid two ways — a low wide rectangle (3,000 N held for 0.30 s) and a tall narrow one (30,000 N held for 0.03 s); the two rectangles carry equal area and a ten-to-one height ratio, the tenfold force mirror made visible.', svg: mech6ASvg(760, 390, 'World 6A-2 drawn to proportion: the airbag stop is a low wide rectangle of 3000 newtons held for 0.30 seconds, and the hard wheel stop is a tall narrow rectangle of 30,000 newtons held for 0.03 seconds — equal areas of 900 newton seconds, a tenfold force ratio', [
      mech6ATxt(380, 26, 'World 6A-2: one bill, two payment plans', 14, mech6AC.tealInk),
      mech6ATxt(380, 46, 'the driver\u2019s 900 N·s paid over 0.30 s and over 0.03 s — drawn to honest proportion', 10, mech6AC.mid, 'middle', '400'),
      mech6ALine(60, 320, 370, 320, mech6AC.ink, 3),
      mech6ALine(60, 320, 60, 280, mech6AC.ink, 2.5),
      mech6ABox(90, 295, 250, 25, mech6AC.teal, mech6AC.tealInk, 0),
      mech6ATxt(215, 313, 'area = 900 N·s', 10.5, mech6AC.white, 'middle', '700'),
      mech6ATxt(215, 285, '3,000 N', 11.5, mech6AC.teal, 'middle', '700'),
      mech6ALine(90, 316, 90, 324, mech6AC.ink, 1.5),
      mech6ALine(340, 316, 340, 324, mech6AC.ink, 1.5),
      mech6ATxt(215, 340, 'Δt = 0.30 s', 10.5, mech6AC.tealInk),
      mech6ATxt(215, 362, 'the airbag: soft and long', 10.5, mech6AC.teal, 'middle', '700'),
      mech6ATxt(50, 292, 'F_avg', 10, mech6AC.mid),
      mech6ALine(420, 320, 730, 320, mech6AC.ink, 3),
      mech6ALine(420, 320, 420, 50, mech6AC.ink, 2.5),
      mech6ABox(470, 70, 25, 250, mech6AC.red, mech6AC.tealInk, 0),
      mech6ATxt(520, 92, '30,000 N', 11.5, mech6AC.red, 'start', '700'),
      mech6ATxt(505, 125, 'area = 900 N·s', 10, mech6AC.tealInk, 'start', '700'),
      mech6ALine(470, 316, 470, 324, mech6AC.ink, 1.5),
      mech6ALine(495, 316, 495, 324, mech6AC.ink, 1.5),
      mech6ATxt(482, 340, 'Δt = 0.03 s', 10.5, mech6AC.tealInk),
      mech6ATxt(482, 362, 'the hard wheel: cruel and quick', 10.5, mech6AC.red, 'middle', '700'),
      mech6ATxt(630, 62, 'both areas = 900 N·s', 11, mech6AC.tealInk, 'middle', '700'),
      mech6ATxt(630, 82, 'the tenfold ratio: 10×', 10, mech6AC.mid),
    ]) },
    { kind: 'para', text: 'Once you see the trick, you see it everywhere a body has to stop. The cricket fielder draws the hands back with the ball, stretching Δt and thinning F. The boxer rides the punch, letting the head travel with it. The helmet\u2019s foam, the gym mat, the parachute, the car\u2019s crumple zones — machines built to buy hundredths of a second. In every case the crash fixes the bill and the cushion chooses the payment plan, because F_avg = Δp/Δt: the softer the stop, the longer the stop, and the longer the stop, the gentler the force. One honesty note, because this seat never lets an assumption stay silent: a real airbag also spreads its push over more AREA of the body, and that spreading matters too. The register here prices only TIME — the time lever this chapter keeps pulling. The tenfold ratio is the safety industry in one number: it costs 0.27 s of stopping time and saves nine tenths of the force.' },
    { kind: 'heading', text: 'The Area Under the F-t Curve' },
    { kind: 'para', text: 'One act remains before the checkpoint: drawing the receipt. Plot any push on a graph — force up the side, time along the bottom. A steady force draws a rectangle: height F_avg, width Δt, area F_avg × Δt — the impulse J itself. So the AREA under the F-t curve IS the impulse. Chapter 5\u2019s final seat taught the same move on the F-x curve, where area meant work; here the axes swap distance for time and the area means impulse — the same honesty rule too: graphs drawn to scale, areas that mean their numbers. The rectangle is the easy case. World 6A-3 prices the interesting one, drawn to scale below: a force growing smoothly from zero to a peak of 80 N across a base of 0.05 s — a triangle on the F-t plane. Its area is half the base times the height, so J = ½ × 0.05 × 80 = 2.0 N·s. And the 0.8 kg ball that receives it leaves at Δv = 2.0/0.8 = 2.5 m/s — an entire world, priced by the geometry of a shaded region.' },
    { kind: 'figure', caption: 'the triangular push of World 6A-3 drawn to scale: the force ramps from zero to its 80 N peak over a 0.05 s base, so the shaded area — the impulse — is ½ × 80 × 0.05 = 2.0 N·s; the dashed line marks the 40 N average force whose rectangle over the same base carries the very same area, and the 0.8 kg ball leaves at 2.5 m/s.', svg: mech6ASvg(760, 330, 'World 6A-3 drawn to scale: force ramps from zero to an 80 newton peak across a 0.05 second base, so the shaded triangle area is half of 80 times 0.05, which is 2.0 newton seconds; the dashed line marks the 40 newton average force, and the 0.8 kilogram ball leaves at 2.5 metres per second', [
      mech6ATxt(380, 26, 'World 6A-3: the triangular push, drawn to scale', 14, mech6AC.tealInk),
      mech6AArrow(110, 290, 700, 290, mech6AC.ink, 3),
      mech6AArrow(110, 290, 110, 60, mech6AC.ink, 2.5),
      mech6APoly('110,290 360,290 235,50', mech6AC.panel, mech6AC.teal, 2.5),
      mech6ATxt(235, 44, 'peak 80 N', 10.5, mech6AC.teal, 'start', '700'),
      mech6ALine(106, 50, 114, 50, mech6AC.ink, 1.5),
      mech6ATxt(96, 54, '80 N', 10.5, mech6AC.ink, 'end'),
      mech6ALine(235, 286, 235, 294, mech6AC.ink, 1.5),
      mech6ALine(360, 286, 360, 294, mech6AC.ink, 1.5),
      mech6ATxt(110, 308, '0', 10, mech6AC.ink),
      mech6ATxt(235, 308, '0.025', 10, mech6AC.ink),
      mech6ATxt(360, 308, '0.05 s', 10, mech6AC.ink),
      mech6ALine(110, 170, 360, 170, mech6AC.red, 2, '7 5'),
      mech6ATxt(372, 174, 'average 40 N', 10.5, mech6AC.red, 'start', '700'),
      mech6ATxt(235, 200, 'area = 2.0 N·s', 12, mech6AC.tealInk, 'middle', '700'),
      mech6ATxt(88, 74, 'F (N)', 10, mech6AC.ink),
      mech6ATxt(688, 308, 't (s)', 10, mech6AC.ink),
      mech6AChip(560, 110, 'J = ½ × 80 × 0.05'),
      mech6AChip(560, 148, 'J = 2.0 N·s'),
      mech6AChip(560, 186, 'Δv = 2.0/0.8 = 2.5 m/s'),
    ]) },
    { kind: 'example', title: 'World 6A-3 — the triangular push, priced two ways', steps: [
      'Take the shape first: the force ramps smoothly from zero to its 80 N peak over the 0.05 s base — the triangle drawn to scale in the figure above.',
      'Now the area: J = ½ × base × peak = ½ × 0.05 × 80 = 2.0 N·s. The area under the F-t curve IS the impulse — geometry doing the physics\u2019 bookkeeping.',
      'So the ball: J = Δp gives Δv = 2.0/0.8 = 2.5 m/s on the 0.8 kg ball, started from rest.',
      'Hence the twin reading: a steady 40 N over the same 0.05 s — the average, half the peak, since a triangle is half its bounding rectangle — delivers 40 × 0.05 = 2.0 N·s again. Two receipts, one number.',
    ], answer: 'J = 2.0 N·s; Δv = 2.5 m/s; the average force is 40 N' },
    { kind: 'para', text: 'That twin reading generalises into a tool you will keep for the whole chapter. ANY push — smooth, jagged, explosive — can be replaced, for bookkeeping, by its average force: the single steady force whose rectangle matches the real curve\u2019s area over the same interval. The triangle\u2019s average is 40 N, half its peak. The carrom finger\u2019s real force wobbles and spikes, but its 25 N rectangle of 8 ms pays the same 0.2 N·s the real flick paid. The theorem never asks the force\u2019s biography; it asks only for the total receipt. This is why the graphs in this chapter are drawn to scale: an honest area is a computed impulse, readable by eye and checkable by geometry. The receipt census table below lays the register\u2019s three worlds side by side — each with its push, its receipt, and the speed the receipt bought — and it is worth a slow read, because every row is one theorem closing.' },
    { kind: 'table', caption: 'Table 1 — the receipt census: the register\u2019s three worlds, each with its push, its impulse, its momentum change, and the speed the receipt bought.', head: ['world', 'the push', 'J = F_avg Δt', 'Δp = m Δv', 'the speed bought'], rows: [
      ['6A-1 the striker', '25 N for 8 ms', '0.2 N·s', '0.020 kg × 10 m/s', 'Δv = 10 m/s'],
      ['6A-2 the airbag', '3,000 N for 0.30 s', '900 N·s', '60 kg × 15 m/s', 'the driver stops'],
      ['6A-2 the hard wheel', '30,000 N for 0.03 s', '900 N·s', '60 kg × 15 m/s', 'the driver stops, harder'],
      ['6A-3 the triangle', 'peak 80 N, base 0.05 s', '2.0 N·s', '0.8 kg × 2.5 m/s', 'Δv = 2.5 m/s'],
    ] },
    { kind: 'callout', tone: 'insight', title: 'Three doors, one room', text: 'The impulse now owns three faces, and they are one number wearing three coats: J = F_avg Δt (the push, priced), J = Δp (the momentum change, caused), and the area under the F-t curve (the receipt, drawn). Whichever face a problem hands you, the other two are one honest step away — and the room behind all three doors is Newton\u2019s second law, restated.' },
    { kind: 'formula', name: 'the impulse-momentum theorem', latex: 'J = \\Delta p', note: 'the push\u2019s receipt equals the momentum change: J = F_avg Δt = the area under the F-t curve — three doors, one room.' },
    { kind: 'formula', name: 'the restatement of the second law', latex: 'F = \\dfrac{\\Delta p}{\\Delta t}', note: 'force is the rate momentum changes; with mass constant it is F = m a in a new coat, and with Δt crossed over it becomes J = Δp.' },
    { kind: 'para', text: 'Close the seat the way chapter 5\u2019s seats closed: with a craft, stated as a ritual and drilled by the battery below. When a world hands you a push and asks a question, read it in this order:' },
    { kind: 'list', ordered: true, items: [
      'Census the motion first: before-momentum m u, after-momentum m v, and the change Δp = m v − m u — the bill the world has already fixed.',
      'Name the receipt: J = Δp, whatever the push\u2019s shape — this line is the theorem, and it never fails.',
      'If time is given, price the force: F_avg = J/Δt — the airbag\u2019s 3,000 N and the wheel\u2019s 30,000 N both live on this line.',
      'If the F-t curve is given, price the area: rectangles, triangles, or the average-force rectangle that equals them — geometry is bookkeeping.',
      'If the mass is given, cash the speed: Δv = J/m — the striker\u2019s 10 m/s and the ball\u2019s 2.5 m/s both change on this line.',
    ] },
    { kind: 'para', text: 'And where does the folded title\u2019s register finally rest? Fully inside this lesson, exactly as the fold promised. A New Look at Momentum was the pool\u2019s name for the restatement — F = Δp/Δt, the second law read through momentum\u2019s eyes — and for the receipt that falls out of it, J = Δp. This seat built both, closed both on the striker\u2019s 25 N and the driver\u2019s 900 N·s, drew the receipt as an area, and priced the safety trade as a tenfold mirror. The chapter\u2019s ladder now rises from this floor. Seat 6.2 widens the lens from one body to many: the centre of mass and the system\u2019s momentum, where the third law turns the restatement into conservation. Seats 6.3 through 6.6 classify the collisions, solve them, take them to two dimensions, and fire the machine at nuclei. Every one of them will assume you can do what this seat has drilled: read a push as a receipt, and a receipt as a change of momentum. The checkpoint samples all five reads — the census, the flick, the mirror, the triangle, and the restatement itself.' },
    { kind: 'quiz', title: 'Checkpoint — the impulse register\u2019s five reads', items: [
      { q: 'A 60 kg driver rides forward at 15 m/s. The momentum carried is', options: ['900 kg·m/s — mass times speed, all of it forward', '4 kg·m/s — 60 divided by 15', '75 kg·m/s — mass plus speed, loosely summed', '900 N — the number is right but the unit is a force'], answer: 0, explain: 'p = m v = 60 × 15 = 900 kg·m/s. Option B divides where the formula multiplies, C adds where it multiplies, and D wears the wrong coat — momentum lives in kg·m/s or its twin N·s, never in plain newtons, which price forces.' },
      { q: 'The finger of World 6A-1 pushes the 20 g striker with an average force of 25 N for 8 ms. The impulse delivered is', options: ['0.2 N·s — 25 N times 0.008 s', '200 N·s — 25 N times 8', '25 N·s — the force alone, time ignored', '0.008 N·s — the time alone, force ignored'], answer: 0, explain: 'J = F_avg Δt = 25 × 0.008 = 0.2 N·s. Option B forgot the milli- — 8 ms is 8 × 10⁻³ s, not 8 s — the register\u2019s most common trap. C prices the force alone, a receipt that needs its stay, and D keeps the stay while throwing the force away.' },
      { q: 'The airbag stops the 900 kg·m/s driver in 0.30 s; the bare wheel stops the same driver in 0.03 s. What actually changed between the two stops?', options: ['The impulse — the airbag cut it tenfold', 'The force — 3,000 N against 30,000 N, while the impulse stayed 900 N·s', 'The momentum — the airbag removed less of it', 'Nothing — the two stops are physically identical'], answer: 1, explain: 'The arrival fixes the bill: Δp = 900 kg·m/s must go, so J = 900 N·s in both stops. The airbag stretched Δt tenfold, and F = 900/0.30 = 3,000 N against the wheel\u2019s 900/0.03 = 30,000 N. Options A and C touch quantities the crash already fixed — only the payment plan was negotiable.' },
      { q: 'World 6A-3\u2019s force ramps smoothly from zero to an 80 N peak across a 0.05 s base, on a 0.8 kg ball. The ball\u2019s speed gain is', options: ['5.0 m/s — the full rectangle\u2019s 4.0 N·s applied to the ball', '2.5 m/s — the triangle\u2019s 2.0 N·s divided by 0.8 kg', '100 m/s — the peak force divided by the mass', '0.05 m/s — the base time divided by the mass'], answer: 1, explain: 'The triangle\u2019s area is J = ½ × 80 × 0.05 = 2.0 N·s, so Δv = 2.0/0.8 = 2.5 m/s. Option A priced the bounding rectangle — double the area, a triangle being half its rectangle. C divides a force by a mass and calls it a speed; D divides by the time, which the theorem never pairs that way.' },
      { q: 'The restatement — Newton\u2019s second law in momentum form — reads', options: ['F = m v — force equals the momentum itself', 'F = Δp — force equals the change of momentum', 'F = Δp/Δt — force is the rate at which momentum changes', 'F = Δv/Δt — force is the acceleration, unnamed'], answer: 2, explain: 'The restatement is F = Δp/Δt: the net force equals how FAST the momentum changes. Option A is not even dimensionally a force, B forgets to divide by the time — a big change over a century is no force — and D names the acceleration, a force only after the mass multiplies it.' },
    ] },
    { kind: 'exercises', title: 'Exercises — the receipt drilled in six grades', sets: [
      { level: 'L1', questions: [
        { q: 'The carrom striker of World 6A-1 has a mass of 20 g and leaves the flick at 10 m/s. Convert the mass to kilograms, compute the striker\u2019s momentum, and show that the same number may equally be written in newton-seconds.', solution: [
          'Start with honest units: 20 g = 0.020 kg, because a kilogram is a thousand grams — the conversion before the arithmetic, always.',
          'Now multiply for the momentum: p = m v = 0.020 × 10 = 0.2 kg·m/s, pointing the way the striker flies.',
          'So the unit twin: 1 N = 1 kg·m/s², so 1 N·s = 1 kg·m/s² × s = 1 kg·m/s — the two coats of one number.',
          'Hence p = 0.2 kg·m/s = 0.2 N·s — the very figure the finger\u2019s impulse is about to be shown to deliver.',
        ], answer: 'p = 0.2 kg·m/s, which is the same number in newton-seconds (1 N·s = 1 kg·m/s)' },
        { q: 'A 60 kg driver rides at 15 m/s. Compute the momentum carried, and the average force the airbag must exert to bring the driver to rest in 0.30 s.', solution: [
          'Take the momentum first: p = m v = 60 × 15 = 900 kg·m/s, all of it forward.',
          'Now the stop must remove the whole account: Δp = 900 kg·m/s, so the receipt reads J = 900 N·s.',
          'So the force: F_avg = Δp/Δt = 900/0.30 = 3,000 N — the airbag\u2019s honest bill, spread over a third of a second.',
          'Hence the register\u2019s soft-stop line closes: a fixed 900 N·s, paid gently, because the cushion bought time.',
        ], answer: 'p = 900 kg·m/s; F_avg = 3,000 N over the airbag\u2019s 0.30 s stop' },
      ] },
      { level: 'L2', questions: [
        { q: 'The striker of World 6A-1 goes from rest to 10 m/s while the finger stays in contact for 8 ms. Find the acceleration during contact, verify that the second law prices the force at 25 N, and read the impulse as the area of the receipt rectangle in the figure.', solution: [
          'Convert the contact time: 8 ms = 8 × 10⁻³ s = 0.008 s — milliseconds must become seconds before any division.',
          'Now the acceleration: a = Δv/Δt = 10/0.008 = 1250 m/s² — a thousand-plus classroom gravities in a finger-flick.',
          'So the second law: F = m a = 0.020 × 1250 = 25 N — the register\u2019s average force, arrived at from the speed side.',
          'Now the receipt as an area, as the figure draws it: a rectangle 25 N tall and 0.008 s wide, so J = 25 × 0.008 = 0.2 N·s — and Δp = 0.020 × 10 = 0.2 kg·m/s matches it to the last digit.',
        ], answer: 'a = 1250 m/s²; F = m a = 25 N; J = 0.2 N·s = Δp', figures: [{ caption: 'the striker\u2019s receipt drawn as an F-t rectangle: 25 N held over the 8 ms contact — the shaded area is the impulse, 0.2 N·s, the same number the momentum change delivers.', svg: mech6ASvg(560, 250, 'The striker receipt: a rectangle 25 newtons tall and 8 milliseconds wide, area 0.2 newton seconds — the impulse the finger delivers', [
          mech6ATxt(280, 30, 'the striker\u2019s receipt: 25 N held for 8 ms', 12.5, mech6AC.tealInk),
          mech6AArrow(70, 200, 520, 200, mech6AC.ink, 2.5),
          mech6AArrow(70, 200, 70, 50, mech6AC.ink, 2.5),
          mech6ABox(100, 75, 200, 125, mech6AC.teal, mech6AC.tealInk, 0),
          mech6ATxt(200, 145, 'area = 0.2 N·s', 11.5, mech6AC.white, 'middle', '700'),
          mech6ALine(66, 75, 74, 75, mech6AC.ink, 1.5),
          mech6ATxt(62, 79, '25 N', 10.5, mech6AC.ink, 'end'),
          mech6ALine(300, 196, 300, 204, mech6AC.ink, 1.5),
          mech6ATxt(300, 220, '8 ms = 8 × 10⁻³ s', 10.5, mech6AC.ink),
          mech6ATxt(64, 214, '0', 10, mech6AC.ink, 'end'),
          mech6AChip(410, 130, 'J = F Δt = 0.2 N·s'),
        ]) }] },
        { q: 'The same driver meets the bare hard wheel instead: the stop takes 0.03 s. Price the average force and the ratio it bears to the airbag\u2019s 3,000 N.', solution: [
          'Take the unchangeable first: the crash fixes Δp = 900 kg·m/s — no cushion can rewrite the bill.',
          'Now the wheel\u2019s time: Δt = 0.03 s, one tenth of the airbag\u2019s 0.30 s.',
          'So F_avg = 900/0.03 = 30,000 N, and the ratio 30,000/3,000 = 10 — the tenfold mirror of the register.',
          'Hence the law beneath it: with Δp fixed, F_avg = Δp/Δt grows as 1/Δt — shrink the time tenfold and the force must grow tenfold.',
        ], answer: 'F_avg = 30,000 N — ten times the airbag\u2019s 3,000 N, the tenfold ratio' },
      ] },
      { level: 'L3', questions: [
        { q: 'World 6A-3\u2019s push ramps linearly from zero to a peak of 80 N across a base of 0.05 s. Price the impulse by area, the speed gained by a 0.8 kg ball, and the momentum the ball carries away.', solution: [
          'Take the shape first: the F-t curve is a triangle — base 0.05 s, peak 80 N — and the area under it IS the impulse.',
          'Now the area: J = ½ × base × peak = ½ × 0.05 × 80 = 2.0 N·s.',
          'So the ball: J = Δp gives Δv = 2.0/0.8 = 2.5 m/s, and the momentum carried away is Δp = 0.8 × 2.5 = 2.0 kg·m/s.',
          'Hence the two faces of one number: the shaded area and the momentum change — equal, as the unit twin promised.',
        ], answer: 'J = 2.0 N·s; Δv = 2.5 m/s; the ball carries Δp = 2.0 kg·m/s' },
        { q: 'Price the hard-wheel stop of World 6A-2 two independent ways — by Δp/Δt and by m a — and check that both routes land on 30,000 N.', solution: [
          'Route one, momentum: Δp = 60 × 15 = 900 kg·m/s removed over Δt = 0.03 s, so F = 900/0.03 = 30,000 N.',
          'Route two, acceleration: Δv = 15 m/s over 0.03 s gives a = 15/0.03 = 500 m/s² — a fifty-classroom-gravity stop.',
          'Now the second law: F = m a = 60 × 500 = 30,000 N.',
          'Hence the two routes close on one number, because F = Δp/Δt and F = m a are one law in two coats — the restatement demonstrated at full size.',
        ], answer: '30,000 N by both routes (a = 500 m/s²) — the restatement demonstrated' },
      ] },
      { level: 'L4', questions: [
        { q: 'Suppose the striker of World 6A-1 must again reach 10 m/s, but the finger\u2019s contact lasts only 4 ms — half the register\u2019s 8 ms. What average force must the flick now carry, and by what factor has it grown?', solution: [
          'Start with what cannot move: the 10 m/s gain on 0.020 kg fixes Δp = 0.2 kg·m/s, so J = 0.2 N·s however it is delivered.',
          'Now the shorter stay: Δt = 4 ms = 0.004 s, half the register\u2019s 8 ms.',
          'So F_avg = J/Δt = 0.2/0.004 = 50 N — double the register\u2019s 25 N.',
          'Hence the inverse law made visible: with the receipt fixed, halve the time and the force must double — the airbag lesson run in reverse.',
        ], answer: 'F_avg = 50 N — double the full-time flick\u2019s 25 N' },
        { q: 'Price World 6A-3\u2019s push by its average force instead of its area, and confirm that both readings deliver 2.0 N·s to the 0.8 kg ball — the dashed rectangle of the figure is the twin.', solution: [
          'Take the average of a linear ramp: a force growing steadily from 0 to 80 N averages (0 + 80)/2 = 40 N over the whole base.',
          'Now the rectangle reading: J = F_avg Δt = 40 × 0.05 = 2.0 N·s — the dashed rectangle of the figure carries the same area as the triangle, half its bounding box.',
          'So the ball: Δv = J/m = 2.0/0.8 = 2.5 m/s — the same speed the area reading priced.',
          'Hence one receipt, two readings: area and average agree because a triangle is exactly half its rectangle — geometry keeping the theorem\u2019s books.',
        ], answer: 'F_avg = 40 N; J = 2.0 N·s both ways; Δv = 2.5 m/s', figures: [{ caption: 'the triangular push and its average-force twin: the 80 N peak over the 0.05 s base has the same 2.0 N·s area as the dashed 40 N rectangle over the same base — one receipt, two readings.', svg: mech6ASvg(560, 260, 'The triangular push and its average-force twin: a triangle of peak 80 newtons on a 0.05 second base has the same 2.0 newton second area as a steady 40 newton rectangle over the same base', [
          mech6ATxt(280, 30, 'one area, two receipts: the triangle and its average', 12, mech6AC.tealInk),
          mech6AArrow(80, 220, 520, 220, mech6AC.ink, 2.5),
          mech6AArrow(80, 220, 80, 55, mech6AC.ink, 2.5),
          mech6APoly('80,220 320,220 200,60', mech6AC.panel, mech6AC.teal, 2.5),
          mech6ATxt(200, 52, 'peak 80 N', 10.5, mech6AC.teal, 'middle', '700'),
          mech6ALine(80, 140, 320, 140, mech6AC.red, 2, '7 5'),
          mech6ATxt(330, 144, 'average 40 N', 10.5, mech6AC.red, 'start', '700'),
          mech6ATxt(200, 240, 'base 0.05 s', 10.5, mech6AC.ink),
          mech6ATxt(330, 180, 'both areas = 2.0 N·s', 10.5, mech6AC.tealInk, 'start', '700'),
          mech6AChip(430, 100, 'ball: Δv = 2.5 m/s'),
        ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'Compute the impulse delivered by BOTH of World 6A-2\u2019s stops — the airbag\u2019s 3,000 N over 0.30 s and the wheel\u2019s 30,000 N over 0.03 s — and explain why the forces differ tenfold while the impulses do not differ at all.', solution: [
          'Take the airbag\u2019s receipt: J = F Δt = 3,000 × 0.30 = 900 N·s.',
          'Now the wheel\u2019s: J = 30,000 × 0.03 = 900 N·s — identical, to the newton-second.',
          'So the invariant is Δp: the driver arrives carrying 900 kg·m/s and must leave carrying none, so J = Δp = 900 N·s was fixed before any engineer drew a cushion.',
          'Hence the safety craft in one line: the crash fixes the bill, the cushion chooses the payment plan — stretch Δt, and F = J/Δt spends it.',
        ], answer: 'both stops deliver J = 900 N·s; the forces differ tenfold because the times do, while Δp cannot' },
        { q: 'Run the impulse-momentum check across all three pinned worlds — the striker (J = 0.2 N·s on 0.020 kg), the ball (J = 2.0 N·s on 0.8 kg) and the driver (J = 900 N·s on 60 kg) — and state the speed each receipt buys.', solution: [
          'Take the striker: J = Δp = 0.020 × Δv gives Δv = 0.2/0.020 = 10 m/s — the register\u2019s exit speed.',
          'Now the ball: Δv = 2.0/0.8 = 2.5 m/s — the triangle\u2019s whole purchase.',
          'Now the driver: Δv = 900/60 = 15 m/s — the entire ride\u2019s speed, paid back to zero.',
          'Hence one theorem runs all three worlds, J = Δp = m Δv, and every pair of numbers closes — kg·m/s and N·s are one unit in two coats.',
        ], answer: 'striker Δv = 10 m/s; ball Δv = 2.5 m/s; driver Δv = 15 m/s — J = Δp everywhere' },
      ] },
      { level: 'L6', questions: [
        { q: 'Model World 6A-3\u2019s push as F = k t, rising linearly from zero to the 80 N peak across the 0.05 s base. Find k, integrate to price J, and prove the general result that a linear ramp\u2019s impulse is half its peak-times-base rectangle.', solution: [
          'Take the slope: k = peak/Δt = 80/0.05 = 1600 N/s — the ramp\u2019s steepness, newtons gained per second.',
          'Now integrate over the stay: J is the integral of k t dt from 0 to 0.05, which is ½ k Δt² — and ½ × 1600 × 0.0025 = 2.0 N·s.',
          'So the general form: for ANY linear ramp, J = ½ × peak × base — exactly half the bounding rectangle, the triangle\u2019s signature, now proved rather than admired.',
          'Hence the ball again: Δv = 2.0/0.8 = 2.5 m/s — the same speed from the ramp\u2019s law instead of its picture, the same 40 N average.',
        ], answer: 'k = 1600 N/s; J = ½ k Δt² = 2.0 N·s; a linear ramp always delivers half its rectangle (Δv = 2.5 m/s here)' },
        { q: 'With the driver\u2019s Δp = 900 kg·m/s fixed, tabulate the average force for stops of 0.30 s, 0.15 s and 0.03 s, and state the scaling law the table — and the figure\u2019s three bars — demonstrate.', solution: [
          'Take the airbag\u2019s row: F = 900/0.30 = 3,000 N — the register\u2019s soft stop.',
          'Now the middle row, half the airbag\u2019s time: F = 900/0.15 = 6,000 N — doubled, because the same bill is paid in half the time.',
          'Now the wheel\u2019s row: F = 900/0.03 = 30,000 N — the tenfold mirror of the register, the tallest bar in the figure.',
          'Hence the census: 3,000, 6,000, 30,000 N — F_avg = Δp/Δt is a hyperbola in Δt, and the figure\u2019s bars rise as 1/Δt, the inverse law the safety industry lives on.',
        ], answer: '3,000 N, 6,000 N, 30,000 N — with Δp fixed, F_avg = Δp/Δt scales as 1/Δt', figures: [{ caption: 'the same 900 N·s paid three ways: 3,000 N over 0.30 s, 6,000 N over 0.15 s and 30,000 N over 0.03 s — the bars rise as 1/Δt because the bill is fixed.', svg: mech6ASvg(560, 300, 'Three payment plans for the same 900 newton second impulse: 3000 newtons over 0.30 seconds, 6000 newtons over 0.15 seconds, and 30,000 newtons over 0.03 seconds — the bars rise as one over the time', [
          mech6ATxt(280, 30, 'same 900 N·s, three payment plans', 12.5, mech6AC.tealInk),
          mech6ALine(50, 260, 530, 260, mech6AC.ink, 3),
          mech6ABox(100, 239, 70, 21, mech6AC.teal, mech6AC.tealInk, 3),
          mech6ATxt(135, 231, '3,000 N', 10.5, mech6AC.teal, 'middle', '700'),
          mech6ATxt(135, 280, '0.30 s', 10.5, mech6AC.tealInk),
          mech6ABox(250, 218, 70, 42, mech6AC.amber, mech6AC.tealInk, 3),
          mech6ATxt(285, 210, '6,000 N', 10.5, mech6AC.amber, 'middle', '700'),
          mech6ATxt(285, 280, '0.15 s', 10.5, mech6AC.tealInk),
          mech6ABox(400, 50, 70, 210, mech6AC.red, mech6AC.tealInk, 3),
          mech6ATxt(435, 42, '30,000 N', 10.5, mech6AC.red, 'middle', '700'),
          mech6ATxt(435, 280, '0.03 s', 10.5, mech6AC.tealInk),
          mech6ATxt(280, 296, 'F = 900/Δt — the bars rise as 1/Δt', 10, mech6AC.mid, 'middle', '400'),
        ]) }] },
      ] },
    ] },
  ],
}

export const lessonMech602: Lesson = {
  id: 'pmech-centre-of-mass-momentum',
  number: '6.2',
  title: 'Centre of Mass and Linear Momentum',
  concepts: [
    'centre of mass: the mass-weighted mean position, x_cm = (m1x1 + m2x2)/M',
    'the see-saw trade: m1 d1 = m2 d2 — levers balance in the inverse ratio of masses',
    'the register census: 2 kg at 1 m and 4 kg at 4 m balance at x_cm = 3.0 m',
    'symmetry pins balance points: rods at midpoints, rings and discs at centres',
    'the semicircular lamina: strip integration prices y_cm = 4R/3π = 0.424413 R',
    'v_cm = (m1v1 + m2v2)/M — one velocity for the whole crowd',
    'P = M v_cm — the packing theorem: 8 kg × 0.25 m/s = 2.0 kg·m/s',
    'the diplomat law: M a_cm = F_ext — inside pushes cancel in equal-and-opposite pairs',
  ],
  objectives: [
    'Define the centre of mass as the mass-weighted mean position of a system, close the two-particle census (2 kg at x = 1 m, 4 kg at x = 4 m) at x_cm = 3.0 m, and confirm it with the see-saw check 2 kg × 2 m = 4 kg × 1 m = 4 kg·m',
    'Close the binary roster (1 kg at 0, 3 kg at 2 m) at x_cm = 1.5 m, read the waltz orbit radii 1.5 m and 0.5 m in the inverse ratio of the masses, and explain why the balance point may sit in empty space where no mass lives',
    'Walk the strip integration for a uniform semicircular lamina honestly — strips of area 2√(R² − y²) dy trading from height y, numerator (2/3)R³, denominator ½πR² — and price the balance point at y_cm = 4R/3π = 0.424413 R, which for R = 0.60 m reads 0.2546 m above the flat edge',
    'Compute the centre-of-mass velocity of the velocity census (3 kg at +4 m/s, 5 kg at −2 m/s) as v_cm = (12 − 10)/8 = +0.25 m/s, pack the family\u2019s momentum as P = M v_cm = 8 × 0.25 = 2.0 kg·m/s, and verify both routes agree',
    'Prove the family law M a_cm = F_ext by differentiating the packed position and cancelling the internal pairs through Newton\u2019s third law, then apply it to the drifting burst (8 kg at +0.25 m/s splitting into 3 kg at +4 m/s and 5 kg at −2 m/s) to show the diplomat holds its +0.25 m/s while P = 2.0 kg·m/s survives',
    'Distinguish internal from external forces, state when linear momentum is conserved (F_ext = 0), and name the centre of mass as the system\u2019s diplomat — the one dot that carries the family\u2019s whole story into the collision seats ahead',
  ],
  prerequisites: ['pmech-impulse-restatement'],
  sources: ['ncert-class-11-keph105-106', 'openstax-up1-ch9'],
  blocks: [
    { kind: 'heading', text: 'The Balance Point of a Family' },
    { kind: 'para', text: 'Try a tiny game from the playground. A big child and a small child sit on a see-saw. The plank tips toward the big child. Slide the plank over, and suddenly it balances. Where is that magic spot? Closer to the big child. Always. The heavy side always gets the shorter end. That spot has a grand name. It is called the **centre of mass**: the balance point of a family of bodies — the one place the whole family would sit level on one finger. Can you guess what decides it? Not the middle. The masses. Watch.' },
    { kind: 'para', text: 'The last seat gave Newton\u2019s law a new suit. Force is the rate momentum changes: F = Δp/Δt. That restatement was built for ONE body. One bead. One car. One striker. But the world is crowded. A juggling set of five balls. A burst of fireworks. A galaxy of stars. Each crowd is a trackable family. Name that idea now: a **system** is any collection of bodies we agree to treat as one family. Everything outside the family is the outside world — and it has hands. This seat asks two kind questions. Where does it balance? And how does that balance point move? The answers carry us straight into collisions.' },
    { kind: 'callout', tone: 'definition', title: 'Centre of mass — the formal opening', text: 'The **centre of mass** of a system of particles is the point whose position is the mass-weighted mean of all the positions: $R_{cm} = (m_1 r_1 + m_2 r_2 + ⋯ + m_n r_n)/M$, where M is the total mass of the system. In five-year-old words: put a sticker where the family balances. Heavy members pull the sticker their way. Light members pull it only a little. The sticker lands at the family\u2019s balance point, and one finger under that sticker holds the whole family level.' },
    { kind: 'para', text: 'Now run the smallest census there is. Two beads ride a smooth wire. The first bead has mass 2 kg and sits at x = 1 m. The second has mass 4 kg and sits at x = 4 m. Where does the pair balance? Do what the sticker does. Weight each seat by the mass sitting there. The 2 kg bead contributes 2 × 1 = 2 kg·m. The 4 kg bead contributes 4 × 4 = 16 kg·m. Add them: 18 kg·m. Divide by the whole family\u2019s mass, 6 kg. The answer: x_cm = 18/6 = 3.0 m. That is the whole computation. The map below draws the census to scale, beads sized to their masses.' },
    { kind: 'figure', caption: 'the World 6B-1 census map, drawn to scale: a 2 kg bead at x = 1 m and a 4 kg bead at x = 4 m hang their family\u2019s balance point at x_cm = 3.0 m — one metre from the heavy bead, two from the light one, and the see-saw check 2 kg × 2 m = 4 kg × 1 m = 4 kg·m closes the trade.', svg: mech6BF1() },
    { kind: 'para', text: 'Read the map slowly. It teaches three things. First, the balance point is not the midpoint. The plain middle of 1 m and 4 m is 2.5 m; the true answer is 3.0 m. Mass beat geometry. Second, the balance point hugs the heavy bead. It stands 2 m from the 2 kg bead but only 1 m from the 4 kg bead. Third — and this is the see-saw\u2019s whole secret — the two trades match. Light side: 2 kg on a 2 m lever gives 4 kg·m. Heavy side: 4 kg on a 1 m lever gives 4 kg·m. Equal. That is not luck. It is the law of the lever, and the next section proves it.' },
    { kind: 'heading', text: 'The See-Saw Trade' },
    { kind: 'para', text: 'Every playground see-saw runs on one trade. Push down far from the pivot, and a small force wins. Push near the pivot, and you need a big one. The winning ticket is mass times distance. Physicists call that distance the **lever arm** — the straight distance from the balance point to the mass. The trade rule: for balance, each mass times its own lever arm must match the other side\u2019s. Write it m1 d1 = m2 d2. Check it on the census above. Light side: 2 kg × 2 m = 4 kg·m. Heavy side: 4 kg × 1 m = 4 kg·m. The trades match, and the plank sits level.' },
    { kind: 'para', text: 'The formula makes the trade look inevitable. For two beads on a line, the balance point sits at x_cm = (m1x1 + m2x2)/(m1 + m2). Weight each seat by its mass. Add. Divide by the family\u2019s whole mass. The equation card states it once, formally; every census in this chapter is the same sentence in bigger clothes.' },
    { kind: 'equation', latex: 'x_{\\mathrm{cm}} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}', note: 'the mass-weighted mean position: multiply each seat by the mass sitting there, add, divide by the total mass' },
    { kind: 'para', text: 'Now a second census, this one borrowed from the sky. One bead of 1 kg sits at x = 0. Another of 3 kg sits at x = 2 m. Weight and add: 1 × 0 + 3 × 2 = 6 kg·m. Divide by the family\u2019s 4 kg. The balance point lands at x_cm = 1.5 m. The trade check reads 1 × 1.5 = 3 × 0.5 = 1.5 kg·m — level again. The roster below draws the pair as a census, then as a waltzing binary.' },
    { kind: 'figure', caption: 'the binary roster two ways: on the line, 1 kg at x = 0 and 3 kg at x = 2 m balance at x_cm = 1.5 m — in empty space, on no bead at all; below, the same pair waltzes, the heavy star hugging the balance point on a 0.5 m orbit while the light star swings a 1.5 m orbit — the orbit radii trade in the inverse ratio of the masses.', svg: mech6BF2() },
    { kind: 'para', text: 'Look closely at 1.5 m. It sits BETWEEN the beads. Nothing is there — no mass lives at the balance point at all. It is a bookkeeping point, a mark on the map. Double stars do exactly this: both stars circle the pair\u2019s balance point, sitting in empty space between them. The heavy star hugs it, on a small orbit of 0.5 m in our roster. The light star swings wide, on a 1.5 m orbit. The orbit radii 1.5 m and 0.5 m stand in the ratio 3 to 1 — the mass ratio, flipped. Nearer the heavy mass, always.' },
    { kind: 'callout', tone: 'warn', title: 'Two slips to catch early', text: 'Slip one: the midpoint rule. The balance point is the midpoint ONLY when the masses are equal. Weight beats geometry every single time. Slip two: hunting for a mass at the balance point. There need be none. A ring\u2019s balance point sits at its centre — in the hole, where nothing is. Our binary roster balances in empty space between the beads. The centre of mass is a point on the map, not a bead on the wire.' },
    { kind: 'para', text: 'Symmetry is the shortcut that saves whole afternoons. Equal masses on a rod? The midpoint — the equal pulls cancel nowhere else. A uniform ring, disc, or sphere? The geometric centre. The mirror argument proves it in one breath. Stand at the centre. Any tiny piece has a twin piece, the same size, exactly opposite. The pair pulls equally in opposite directions and cancels. Every pair cancels; the centre survives. That is why nobody integrates a rod — symmetry already answered.' },
    { kind: 'heading', text: 'The Half-Disc Shows Its Hand' },
    { kind: 'para', text: 'Now comes the shape symmetry alone cannot crack. Take a flat, thin, uniform half-disc. Picture a half-moon biscuit lying flat edge down. Where does it balance? Symmetry does half the work, honestly. The half-disc has one mirror line, straight up through the dome\u2019s top. So the balance point must sit ON that line: its sideways position is zero. But how HIGH above the flat edge? Here symmetry goes silent. The biscuit is fat near the flat edge, thin near the top, and no twin argument prices that. We must add the shape up, strip by strip. This craft is called finding the centre of mass by integration, and the semicircular disc is its showcase.' },
    { kind: 'callout', tone: 'definition', title: 'Lamina — the formal opening', text: 'A **lamina** is a thin, flat plate whose mass spreads uniformly over its area — thick enough to carry mass, thin enough that all of it lives in one plane. In five-year-old words: a pancake of stuff, even all the way through, thin as paper. Because the stuff is even, mass is in proportion to area, and area may stand in for mass in every sum. Our half-disc is a lamina with radius R = 0.60 m, and the whole question is the height of its balance point above the flat edge.' },
    { kind: 'para', text: 'Here is the whole idea before any calculus. Slice the half-disc into thin horizontal strips. Each strip is a tiny rectangle. A rectangle\u2019s own balance point is its midline. So each strip acts like one small mass sitting at its own mid-height. Add every strip\u2019s little trade. Divide by every strip\u2019s little mass. That is all an integral is here: honest addition, slice by slice. A five-year-old could run it with scissors and patience. The walk below does it for real, with symbols.' },
    { kind: 'derivation', title: 'The strip census — pricing the half-disc', statement: 'Slice a uniform semicircular lamina of radius R into thin horizontal strips, price each strip at its own mid-height, add, and divide by the whole area; the balance point\u2019s height y_cm above the flat edge falls out as 4R/3π.', steps: [
      { label: 'Symmetry first', formula: 'x_{cm} = 0', explanation: 'The vertical mirror line pairs every piece on the left with a twin on the right. The sideways trades cancel exactly, so the balance point sits somewhere on the mirror line. Only its height y_cm is left to find.' },
      { label: 'Slice into strips', formula: 'dA = 2√(R² − y²) dy', explanation: 'Cut the half-disc into horizontal strips of height dy. The strip at height y reaches from the left rim to the right rim. The rim obeys the circle law x² + y² = R², so the strip\u2019s half-width is √(R² − y²) and its full length is 2√(R² − y²). Area is length times height.' },
      { label: 'Each strip trades from its own middle', formula: 'd(\\text{trade}) = y \\cdot dA', explanation: 'A thin strip is a tiny rectangle, and a rectangle balances on its own midline — height y. So the strip acts like a point mass of area dA parked at height y, and its contribution to the height trade is y times dA. Nothing fancier.' },
      { label: 'Add the strips — the numerator', formula: '∫ 2y√(R² − y²) dy from y = 0 to R = (2/3)R³', explanation: 'Substitute u = R² − y², so du = −2y dy. As y climbs from 0 to R, u falls from R² to 0, and the walk becomes ∫ √u du, which prices at (2/3)R³. That is the whole height trade of the half-disc, added up strip by strip.' },
      { label: 'The area — the denominator', formula: 'A = ½πR²', explanation: 'The denominator is just the half-disc\u2019s area. A full disc of radius R wears area πR²; the half-disc wears half of that. No integration needed — the strip census borrows the famous answer.' },
      { label: 'Divide trade by mass', formula: 'y_{cm} = (2/3)R³ ÷ ½πR² = 4R/(3π)', explanation: 'Divide the height trade by the area. The R factors cancel in pairs until exactly one R survives, and the answer reads 4R/3π ≈ 0.424413 × R — a pure ratio times the radius, valid for every half-disc in the universe.' },
    ], result: 'y_cm = 4R/3π = 0.424413 R — a uniform semicircular lamina balances at 42.4413 percent of its radius above the flat edge, every radius, every time.' },
    { kind: 'figure', caption: 'the strip census on the semicircular lamina: the half-disc is sliced into horizontal strips that shorten as they climb, each strip trading from its own mid-height y; the ledger walks symmetry → slice → price → add → divide, and the balance point lands at y_cm = 4R/3π = 0.424413 R, which is 0.2546 m above the flat edge when R = 0.60 m.', svg: mech6BF3() },
    { kind: 'para', text: 'The figure holds the physics in one picture. The strips start long and end short. The lowest strip would run the full diameter, 2R = 1.20 m. The strip at the very top shrinks to nothing. So most of the biscuit\u2019s area lives LOW. That is exactly why the answer came in under half the radius: y_cm = 0.424413 R, not 0.5 R. The wide low strips drag the trade down. A half-ring of wire would balance much higher — its low strips are no wider than its high ones. Shape matters, and the strip census is how you price any shape honestly.' },
    { kind: 'example', title: 'Worked craft — the register\u2019s half-disc at R = 0.60 m', steps: [
      'Take the strip census\u2019s answer: y_cm = 4R/3π = 0.424413 × R — a pure ratio riding on the radius, true for every half-disc.',
      'Now, feed the register\u2019s radius: R = 0.60 m, so y_cm = 0.424413 × 0.60 m = 0.2546 m above the flat edge.',
      'So, sanity-check the size: half the radius would be 0.30 m, and the true answer, 0.2546 m, sits below it — the wide low strips won, exactly as the picture promised.',
      'Hence the half-disc balances 0.2546 m above its flat edge; rest it on a pin at that height on its mirror line and it stays level.',
    ], answer: 'y_cm = 0.2546 m above the flat edge (0.424413 × 0.60 m)' },
    { kind: 'callout', tone: 'insight', title: 'Why this craft matters beyond half-discs', text: 'Symmetry answers the shapes with mirrors. The strip census answers everything else. Slice any flat shape into strips. Price each strip at its own balance point. Add. Divide. The recipe prices triangles, quarter-discs, L-shapes — any lamina an examiner can draw. The half-disc is the showcase because its answer, 4R/3π, is famous and checkable: 0.424413 R, every radius, every time.' },
    { kind: 'formula', name: 'Semicircular lamina — balance height', latex: 'y_{\\mathrm{cm}} = \\frac{4R}{3π} = 0.424413\\,R', note: 'the strip census answer for a uniform half-disc: with R = 0.60 m the balance point sits 0.2546 m above the flat edge' },
    { kind: 'heading', text: 'One Number for the Whole Crowd' },
    { kind: 'para', text: 'A school bus carries thirty children on a picnic. Inside, chaos. Children wriggle. Seats squeak. Snacks fly. Yet the bus still has ONE speed. Ask how fast the picnic is moving, and nobody lists thirty velocities. There is one number for the whole crowd. A family of bodies has the same gift, and it deserves a name: the **velocity of the centre of mass**, written v_cm. It is the mass-weighted mean of the members\u2019 velocities — the one velocity that stands for everybody. A heavy member counts more; a light one less — the same fairness the balance point used.' },
    { kind: 'callout', tone: 'definition', title: 'Velocity of the centre of mass — the formal opening', text: 'The **velocity of the centre of mass** of a system is the mass-weighted mean of its members\u2019 velocities: $v_{cm} = (m_1 v_1 + m_2 v_2 + ⋯ + m_n v_n)/M$, with M the total mass. In five-year-old words: weight each runner by how heavy it is, add the runs, share them out over the whole crowd. That one shared speed is the crowd\u2019s own.' },
    { kind: 'para', text: 'The register\u2019s census makes it concrete. A 3 kg bead runs right at +4 m/s. A 5 kg bead runs left at −2 m/s. Weight the runs: 3 × 4 = 12. And 5 × (−2) = −10. Add: 12 − 10 = +2. Divide by the family\u2019s 8 kg. The crowd\u2019s velocity is v_cm = 2/8 = +0.25 m/s. Read that honestly: twelve one way, ten the other, and the whole family drifts forward at a crawl — one quarter of a metre every second. The figure below draws every arrow to one shared scale, so you can SEE the crawl.' },
    { kind: 'figure', caption: 'the velocity census to one honest scale, shared by every arrow: the 3 kg bead runs +4 m/s, the 5 kg bead −2 m/s, and the family\u2019s balance point crawls at +0.25 m/s; the momentum bars price the two runs at +12 and −10 kg·m/s, and the packed total P = M v_cm = 8 × 0.25 = 2.0 kg·m/s survives both routes.', svg: mech6BF4() },
    { kind: 'para', text: 'Now meet the second face of the same number. Momentum — last seat\u2019s whole subject — is mass times velocity. The 3 kg bead carries p1 = 3 × 4 = +12 kg·m/s. The 5 kg bead carries p2 = 5 × (−2) = −10 kg·m/s. Add them: the family\u2019s total momentum is P = +2.0 kg·m/s. Divide by the total mass: P/M = 2.0/8 = +0.25 m/s. The same answer as before — and that is no accident. Adding m v and dividing by M IS the definition of v_cm. The two routes are one route in two coats.' },
    { kind: 'callout', tone: 'theorem', title: 'The packing theorem', text: 'The total linear momentum of a system equals its total mass times the velocity of its centre of mass: $P = M v_{cm}$. In five-year-old words: the whole crowd\u2019s push, packed into one line. Every member disappears, and one fat dot of mass M carries the lot. For the census above: P = 8 kg × 0.25 m/s = 2.0 kg·m/s — exactly the 12 − 10 the beads delivered.' },
    { kind: 'equation', latex: 'v_{\\mathrm{cm}} = \\frac{m_1 v_1 + m_2 v_2}{m_1 + m_2} = \\frac{P}{M}', note: 'the mass-weighted mean of velocities — and the packed momentum, divided by the whole family\u2019s mass' },
    { kind: 'para', text: 'A small honesty note about words. **Linear momentum** is the bookkeeping name for mass times velocity — \u201clinear\u201d because it tracks straight-line motion, not spin. One bead\u2019s momentum is p = mv. The family\u2019s momentum is the vector sum of all the members\u2019, written P. Its unit is the kg·m/s, kilogram-metres per second — the same unit impulse wore last seat. The packing theorem bridges the two books: P and v_cm say the same thing, and either rebuilds the other once M is known.' },
    { kind: 'heading', text: 'The Diplomat: Inside Pushes Cancel' },
    { kind: 'para', text: 'Two skaters stand still on smooth ice. They clap palms and push apart. Both glide away — the light one fast, the heavy one slow. But watch the PAIR, not the people. The pair\u2019s balance point does not budge. Before the push, both stood on it. After, they glide to opposite sides — the light one far, the heavy one near — and the balance point never moves. Why? Because the two pushes were twins. Equal strength. Opposite directions. That is Newton\u2019s third law, and it is about to run the whole chapter.' },
    { kind: 'para', text: 'Call the balance point the family\u2019s **diplomat**. The diplomat speaks for the whole family to the outside world. Inside quarrels never move the diplomat. Only outsiders — hands from beyond the family — can. That sentence is the deepest law in this seat, and the walk below proves it in five moves.' },
    { kind: 'derivation', title: 'The family law — why inside pushes cancel', statement: 'Differentiate the packed position of a system twice; Newton\u2019s third law then cancels every internal push in pairs, and only the external forces survive: M a_cm = F_ext.', steps: [
      { label: 'Pack the positions', formula: 'M R_{cm} = m_1 r_1 + m_2 r_2 + ⋯ + m_n r_n', explanation: 'Multiply the balance point\u2019s position by the total mass. That equals the sum of every member\u2019s mass times its own position — the packed position of the whole family, bead by bead.' },
      { label: 'Differentiate once — velocities', formula: 'M v_{cm} = m_1 v_1 + ⋯ + m_n v_n = P', explanation: 'Rates of change turn positions into velocities. The packed position becomes the packing theorem: total mass times the diplomat\u2019s velocity equals the family\u2019s total momentum.' },
      { label: 'Differentiate again — accelerations', formula: 'M a_{cm} = m_1 a_1 + ⋯ + m_n a_n', explanation: 'One more rate of change turns velocities into accelerations. Multiply each member\u2019s acceleration by its mass, and Newton\u2019s second law hands you the total force on that member.' },
      { label: 'Sort every force into two piles', formula: 'm_1 a_1 + ⋯ + m_n a_n = F_1 + ⋯ + F_n', explanation: 'The right side adds ALL forces on ALL members. Sort them. Pile one: external forces, from hands outside the family. Pile two: internal forces, member pushing member — quarrels inside the house.' },
      { label: 'Cancel the internal pairs', formula: 'F_1 + ⋯ + F_n = F_{ext}', explanation: 'Every internal push arrives as a pair — A on B and B on A — equal in strength, opposite in direction, by the third law. Each pair sums to zero. The quarrel pile vanishes, and only the outside pile survives the addition.' },
    ], result: 'M a_cm = F_ext — the balance point moves as if the family\u2019s entire mass sat at one point, pushed only by outside hands. Inside pushes, however violent, cancel exactly.' },
    { kind: 'para', text: 'Read the law twice; it has two faces. Face one: the diplomat obeys a one-body law. Treat the whole family as ONE particle of mass M parked at the balance point. Apply only the external forces. Predict its motion exactly. That is why we could pull crates around in earlier chapters without asking which atoms moved first. Face two: if the external pile is empty — F_ext = 0 — then a_cm = 0, and the diplomat coasts. Constant velocity, straight line, forever. Differentiate the packing theorem and the same face reads dP/dt = F_ext: no outside hands, no change in the family\u2019s momentum. That is the law of **conservation of linear momentum**, and it is the load-bearing wall of every collision problem.' },
    { kind: 'callout', tone: 'theorem', title: 'Conservation of linear momentum', text: 'When the total external force on a system is zero, the system\u2019s total linear momentum stays constant: $P = M v_{cm}$ never changes. In five-year-old words: leave the family alone, and its push keeps its size and its direction. Members may shove each other as wildly as they like; the family\u2019s total push does not care. Every collision seat ahead stands on this law.' },
    { kind: 'para', text: 'Now price the law with the register\u2019s own numbers. Take an 8 kg lump of putty drifting through space at +0.25 m/s. It bursts. The burst throws a 3 kg piece forward at +4 m/s and a 5 kg piece backward at −2 m/s. Loud. Dramatic. Check the diplomat. Before the burst: P = 8 × 0.25 = 2.0 kg·m/s. After: 3 × 4 + 5 × (−2) = 12 − 10 = 2.0 kg·m/s. Identical, to the last decimal. The burst is pure quarrel — internal pushes between family members — and quarrels cannot move the diplomat. The walk below draws three moments of the flight, honestly spaced, one second apart.' },
    { kind: 'figure', caption: 'the burst walk, honestly spaced one second apart: at t = 0 the 8 kg family drifts at +0.25 m/s; at t = 1 s and t = 2 s the 3 kg piece races right and the 5 kg piece lumbers left while the amber balance point steps just 0.25 m per second — P = 2.0 kg·m/s before and after, the diplomat unmoved.', svg: mech6BF5() },
    { kind: 'para', text: 'Read the walk. The light piece covers 4 m each second; the heavy piece manages 2 m the other way. The amber dots step right by just 0.25 m each second — the same tiny crawl as before the burst. The pieces scatter around a balance point that refuses to be shaken. Fireworks paint the same law on the sky: a shell bursts mid-flight, and the spark-cloud\u2019s balance point keeps riding the shell\u2019s old parabola. Gravity was pushing the family all along, and bursting changes nothing. Only outside hands count. Ever.' },
    { kind: 'callout', tone: 'warn', title: 'You cannot steer the diplomat from inside', text: 'A passenger shoving the dashboard moves nothing — the shove is internal, and its twin cancels it. A burst, a sneeze, an explosion inside the family: same story. Only external hands count. The engine turns wheels against the ROAD — that push is external, and the car moves. When a problem asks whether some internal trick can change the family\u2019s v_cm, the answer is a one-word verdict: no.' },
    { kind: 'formula', name: 'The packing theorem', latex: 'P = M v_{\\mathrm{cm}}', note: 'the family\u2019s whole momentum in one line — 8 kg at v_cm = +0.25 m/s packs P = 2.0 kg·m/s' },
    { kind: 'formula', name: 'The family law', latex: 'M a_{\\mathrm{cm}} = F_{\\mathrm{ext}}', note: 'the balance point moves as one particle of mass M under outside hands only — internal pairs cancel by the third law' },
    { kind: 'heading', text: 'The Craft: Reading Any Census' },
    { kind: 'para', text: 'Collect the seat\u2019s tools into one ritual. A census problem hands you masses and seats, or masses and runs. Five moves read it, and the battery below drills them.' },
    { kind: 'list', ordered: true, items: [
      'Census the family: list every mass, and where it sits — or how fast it runs.',
      'Weight every entry by its mass: each position × its mass, or each velocity × its mass.',
      'Add, then divide by the total mass M: the balance point — or its velocity — falls out.',
      'Pack the motion when asked: P = M v_cm turns the whole crowd\u2019s story into one line.',
      'Sort the hands: only external forces steer the diplomat; internal pushes cancel in equal-and-opposite pairs, always.',
    ] },
    { kind: 'para', text: 'The register table gathers the seat\u2019s four worlds in one place. Every number in it is engine truth — pinned before a word of prose was written, and every figure above drew from it and nowhere else. If a number in this seat ever looks lonely, it has a home in this table.' },
    { kind: 'table', caption: 'the seat\u2019s pinned register — four worlds, every number engine truth', head: ['world', 'the census', 'the answer'], rows: [
      ['6B-1 the two-particle census', '2 kg at x = 1 m, 4 kg at x = 4 m', 'x_cm = 3.0 m'],
      ['6B-2 the binary roster', '1 kg at x = 0, 3 kg at x = 2 m', 'x_cm = 1.5 m'],
      ['6B-3 the semicircular lamina', 'uniform half-disc, R = 0.60 m', 'y_cm = 4R/3π = 0.2546 m'],
      ['6B-4 the velocity census', '3 kg at +4 m/s, 5 kg at −2 m/s', 'v_cm = +0.25 m/s, P = 2.0 kg·m/s'],
    ] },
    { kind: 'para', text: 'Where does all this lead? Straight into collisions. When two bodies crash, the crashing pair IS a family. Its diplomat sails through the crash — same P before and after, the same 2.0 kg·m/s ledger the burst just showed. The next seat names the kinds of crashes. The seat after that solves them head-on. All of them lean on today\u2019s two lines: x_cm = Σmx/M for where the family balances, and P = M v_cm for how the whole crowd runs. A reader who owns those two lines — and the diplomat they describe — owns the chapter. That is the whole trick. Really.' },
    { kind: 'terms', items: [
      { term: 'system', def: 'any collection of bodies we agree to track as one family. Everything outside it supplies the external hands.' },
      { term: 'centre of mass', def: 'the mass-weighted mean position of a system — the family\u2019s balance point. Two beads: x_cm = (m1x1 + m2x2)/(m1 + m2). For 2 kg at 1 m and 4 kg at 4 m, x_cm = 3.0 m.' },
      { term: 'lever arm', def: 'the straight distance from the balance point to a mass. Balance demands m1 d1 = m2 d2 — light mass on a long arm trades even with a heavy mass on a short arm.' },
      { term: 'lamina', def: 'a thin flat plate of uniform stuff, thin enough to live in one plane. A semicircular lamina balances at y_cm = 4R/3π = 0.424413 R above its flat edge.' },
      { term: 'velocity of the centre of mass', def: 'the mass-weighted mean velocity of the system: v_cm = (m1v1 + m2v2)/M = P/M. The census pair (3 kg at +4 m/s, 5 kg at −2 m/s) crowds at +0.25 m/s.' },
      { term: 'linear momentum of a system', def: 'the vector sum of the members\u2019 momenta, P = M v_cm — the one push that carries the whole family. Unit: kg·m/s.' },
      { term: 'internal force', def: 'a push between two members of the same family. Internal forces arrive in equal-and-opposite pairs (Newton\u2019s third law) and cancel from the family ledger.' },
      { term: 'external force', def: 'a push on the family from outside it — the only kind of hand that can accelerate the centre of mass: M a_cm = F_ext.' },
    ] },
    { kind: 'quiz', title: 'Checkpoint — the balance point\u2019s five reads', items: [
      { q: 'Two beads ride a smooth wire: 2 kg at x = 1 m and 4 kg at x = 4 m. Where is the pair\u2019s centre of mass?', options: ['3.0 m — (2×1 + 4×4)/6, the mass-weighted mean', '2.5 m — the plain midpoint of 1 m and 4 m', '4.0 m — at the heavier bead, where most mass sits', '1.0 m — at the lighter bead, nearest the origin'], answer: 0, explain: 'Weight each seat by its mass and add: 2×1 + 4×4 = 2 + 16 = 18 kg·m. Divide by the total 6 kg: x_cm = 18/6 = 3.0 m. The plain midpoint (2.5 m) is right only for equal masses — here mass beats geometry, and the balance point sits nearer the 4 kg bead (1 m away) than the 2 kg bead (2 m away). Options C and D confuse the bookkeeping point with a bead: no mass need sit at x_cm at all.' },
      { q: 'The binary roster: 1 kg at x = 0 and 3 kg at x = 2 m. The centre of mass sits at', options: ['1.5 m — three quarters of the way from the 1 kg bead', '1.0 m — the midpoint of the roster', '0.5 m — the point nearest the 1 kg bead', '2.0 m — at the heavy bead itself'], answer: 0, explain: 'x_cm = (1×0 + 3×2)/4 = 6/4 = 1.5 m — one quarter of the way from the 3 kg bead, three quarters from the 1 kg bead, because the balance point hugs the heavier mass. The see-saw check reads 1×1.5 = 3×0.5 = 1.5 kg·m on each side. Option B is the equal-mass midpoint; C reverses the pull of the masses; D mistakes the bookkeeping point for a mass — nothing sits at 1.5 m.' },
      { q: 'A uniform half-disc of radius R = 0.60 m lies flat edge down. Its centre of mass sits above the flat edge at', options: ['0.4244 m — the ratio 4/3π read straight as a length', '0.6000 m — the rim itself', '0.3000 m — half the radius', '0.2546 m — 0.424413 × 0.60 m'], answer: 3, explain: 'The strip census prices the half-disc at y_cm = 4R/3π = 0.424413 × R, and 0.424413 is a pure RATIO. To get a length you must multiply by the radius: 0.424413 × 0.60 m = 0.2546 m. Option A forgets the multiplication. Option C ignores the strip shape entirely — the wide strips live low, so the balance point sits BELOW half the radius. Option B parks it on the rim, where almost no area lives.' },
      { q: 'The velocity census: a 3 kg bead runs at +4 m/s and a 5 kg bead at −2 m/s. The centre-of-mass velocity is', options: ['+2 m/s — the plain average of the speeds', '+1 m/s — half the difference of the speeds', '+0.25 m/s — (3×4 + 5×(−2))/8', '0 m/s — the two momenta cancel exactly'], answer: 2, explain: 'Mass-weight the velocities: 3×4 = 12 and 5×(−2) = −10 kg·m/s. The sum is +2.0 kg·m/s riding on 8 kg, so v_cm = 2/8 = +0.25 m/s — the crowd drifts forward at a crawl. Option A neither weights nor respects signs; option B weights nothing; option D stops one step early — the momenta nearly cancel, but 12 − 10 = 2, not 0.' },
      { q: 'An 8 kg lump drifting at +0.25 m/s bursts into a 3 kg piece at +4 m/s and a 5 kg piece at −2 m/s. The burst changes the centre-of-mass velocity', options: ['to 0 m/s — the burst spends the family\u2019s drift', 'to +0.5 m/s — the pieces push the balance point along', 'it depends on how hard the burst pushed', 'not at all — the push is internal, and P = 2.0 kg·m/s before and after'], answer: 3, explain: 'Before: P = 8 × 0.25 = 2.0 kg·m/s. After: 3×4 + 5×(−2) = 12 − 10 = 2.0 kg·m/s. The push between the pieces is internal, and internal pushes arrive in equal-and-opposite pairs — the third law — so they cancel from the family ledger completely. The diplomat keeps its +0.25 m/s crawl while the pieces fly. Options A and B price forces that never reach the outside world; C ignores the cancellation, which is total whatever the strength.' },
    ] },
    { kind: 'exercises', title: 'Exercises — the census in six grades', sets: [
      { level: 'L1', questions: [
        { q: 'Two beads ride a smooth wire: 2 kg at x = 1 m and 4 kg at x = 4 m. Find the centre of mass, then confirm it with the see-saw trade.', solution: [
          'Census the pair: masses 2 kg and 4 kg at 1 m and 4 m — total mass M = 6 kg.',
          'Now, weight each seat by its mass and add: 2×1 + 4×4 = 2 + 16 = 18 kg·m.',
          'So, divide by the total mass: x_cm = 18/6 = 3.0 m.',
          'Hence the trade check: the 2 kg bead sits 2 m from the balance point and the 4 kg bead 1 m from it, and 2×2 = 4×1 = 4 kg·m — the levers balance.',
        ], answer: 'x_cm = 3.0 m, confirmed by the balance check 2 kg × 2 m = 4 kg × 1 m' },
        { q: 'Two equal 3 kg beads sit at x = 0 and x = 2 m. Where is the centre of mass, and why does the plain midpoint work here?', solution: [
          'Census the pair: equal masses 3 kg and 3 kg at 0 and 2 m, total M = 6 kg.',
          'Now, weight and add: 3×0 + 3×2 = 6 kg·m, so x_cm = 6/6 = 1.0 m — exactly the midpoint.',
          'So, equal masses pull with equal strength, and the mass-weighted mean collapses into the plain mean.',
          'Hence the midpoint rule is the equal-mass special case of the general formula, never a rival law — weight still beats geometry whenever the masses differ.',
        ], answer: 'x_cm = 1.0 m — the midpoint, because equal masses share the pull equally' },
      ] },
      { level: 'L2', questions: [
        { q: 'The binary roster: 1 kg at x = 0 and 3 kg at x = 2 m. Find x_cm, verify the see-saw trade, and state the orbit radii if the pair waltzes as a binary.', solution: [
          'Census: 1 kg at 0 and 3 kg at 2 m, total M = 4 kg.',
          'Now, weight and add: 1×0 + 3×2 = 6 kg·m, so x_cm = 6/4 = 1.5 m.',
          'So, the trade: the 1 kg bead rides a 1.5 m lever and the 3 kg bead a 0.5 m lever, and 1×1.5 = 3×0.5 = 1.5 kg·m — balanced.',
          'Hence the waltz: the heavy star hugs the balance point on a 0.5 m orbit while the light star swings on 1.5 m — orbit radii in the inverse ratio of the masses, 3 : 1.',
        ], answer: 'x_cm = 1.5 m; levers 1.5 m and 0.5 m balance; orbit radii 1.5 m (light star) and 0.5 m (heavy star)' },
        { q: 'The velocity census: a 3 kg bead runs at +4 m/s while a 5 kg bead runs at −2 m/s. Find v_cm two ways — the mass-weighted mean of velocities, and the packed-momentum route.', solution: [
          'Route one — weight the velocities: 3×4 = 12 and 5×(−2) = −10 kg·m/s.',
          'Now, add and divide: (12 − 10)/8 = 2/8 = +0.25 m/s.',
          'So, route two — pack the momentum: P = 3×4 + 5×(−2) = +2.0 kg·m/s, and v_cm = P/M = 2.0/8 = +0.25 m/s.',
          'Hence both routes land on +0.25 m/s, as they must: P = M v_cm is the same sum read two ways, and the crowd crawls forward while its members sprint.',
        ], answer: 'v_cm = +0.25 m/s by both routes; P = +2.0 kg·m/s' },
      ] },
      { level: 'L3', questions: [
        { q: 'Walk the strip census for a uniform half-disc of radius R = 0.60 m and price its centre of mass above the flat edge.', solution: [
          'Symmetry first: the vertical mirror line pins x_cm = 0, so only the height y_cm needs work.',
          'Now, slice into horizontal strips: the strip at height y has length 2√(R² − y²) and area dA = 2√(R² − y²) dy, trading from its own mid-height y.',
          'So, add the strips: the numerator ∫ y dA prices at (2/3)R³, and the denominator — the half-disc\u2019s area — prices at ½πR².',
          'Hence y_cm = (2/3)R³ ÷ ½πR² = 4R/3π = 0.424413 × R, and with R = 0.60 m the balance point sits 0.2546 m above the flat edge.',
        ], answer: 'y_cm = 4R/3π = 0.424413 R = 0.2546 m above the flat edge (R = 0.60 m)', figures: [{ caption: 'the strip census at a glance: the half-disc\u2019s strips shorten as they climb, the numerator prices at (2/3)R³ against the area ½πR², and the balance point lands at 4R/3π = 0.2546 m above the flat edge for R = 0.60 m.', svg: mech6BSFA() }] },
        { q: 'Swap the census: a 4 kg bead at x = 1 m and a 2 kg bead at x = 4 m. Find the new balance point and check the trade.', solution: [
          'Census: 4 kg at 1 m and 2 kg at 4 m, total M = 6 kg — the World 6B-1 roster with the masses exchanged.',
          'Now, weight and add: 4×1 + 2×4 = 4 + 8 = 12 kg·m, so x_cm = 12/6 = 2.0 m.',
          'So, the trade: the 4 kg bead rides a 1 m lever and the 2 kg bead a 2 m lever, and 4×1 = 2×2 = 4 kg·m — balanced again.',
          'Hence swapping the masses slid the balance point from 3.0 m to 2.0 m: the point always chases the heavier mass.',
        ], answer: 'x_cm = 2.0 m, with levers 1 m and 2 m balancing (4×1 = 2×2 = 4 kg·m)' },
      ] },
      { level: 'L4', questions: [
        { q: 'An 8 kg lump drifts at +0.25 m/s when it bursts into a 3 kg piece at +4 m/s and a 5 kg piece at −2 m/s. Show that the diplomat is unmoved.', solution: [
          'Before the burst the family is one lump: P = 8 × 0.25 = +2.0 kg·m/s, all of it riding the balance point.',
          'Now, price the pieces after: 3×4 = 12 and 5×(−2) = −10 kg·m/s, so P after = 12 − 10 = +2.0 kg·m/s.',
          'So, the ledger never moved: the burst\u2019s pushes are internal, and internal pushes cancel in equal-and-opposite pairs.',
          'Hence v_cm = P/M = 2.0/8 = +0.25 m/s after the burst, exactly as before — the pieces fly, the diplomat crawls.',
        ], answer: 'P = +2.0 kg·m/s before and after; v_cm stays +0.25 m/s' },
        { q: 'Merge the registers: beads of 1 kg at x = 0, 2 kg at x = 1 m, 3 kg at x = 2 m and 4 kg at x = 4 m share one wire. Find the family\u2019s centre of mass.', solution: [
          'Census the family: total mass M = 1 + 2 + 3 + 4 = 10 kg.',
          'Now, weight and add every seat: 1×0 + 2×1 + 3×2 + 4×4 = 0 + 2 + 6 + 16 = 24 kg·m.',
          'So, divide: x_cm = 24/10 = 2.4 m — the balance point of all four beads at once.',
          'Hence one dot replaces the crowd: whatever the four beads do separately, the family\u2019s story reads at 2.4 m, nearer the heavy pair on the right.',
        ], answer: 'x_cm = 2.4 m for the merged four-bead family', figures: [{ caption: 'the merged census on one line: beads of 1, 2, 3 and 4 kg at 0, 1 m, 2 m and 4 m weigh in at 24 kg·m over 10 kg, and the family\u2019s balance point lands at 2.4 m — pulled right by the 4 kg bead.', svg: mech6BSFB() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'Two identical half-discs of radius R = 0.60 m are glued flat edge to flat edge into a full disc. Use the strip answer to show the full disc balances at its centre.', solution: [
          'Take one half-disc, flat edge down: its balance point sits 4R/3π = 0.2546 m above the flat edge, by the strip census.',
          'Now, glue the second half-disc below, mirrored: its balance point sits 0.2546 m below the shared flat edge, and the halves carry equal mass — one lamina, cut in two.',
          'So, the pair\u2019s balance point is the mass-weighted mean of +0.2546 m and −0.2546 m, which is exactly 0 — the shared centre.',
          'Hence the full disc balances at its geometric centre, and the strip answer agrees with the mirror symmetry: the two routes must land together, and they do.',
        ], answer: 'the full disc balances at its centre — the mean of +0.2546 m and −0.2546 m is 0' },
        { q: 'Prove the family law M a_cm = F_ext, starting from the packed position M R_cm = m1r1 + ⋯ + mnrn and using the third law.', solution: [
          'Take the packed position and differentiate once: M v_cm = m1v1 + ⋯ + mnvn = P — the packing theorem.',
          'Now, differentiate again: M a_cm = m1a1 + ⋯ + mnan = F1 + ⋯ + Fn, the sum of every force on every member.',
          'So, sort the forces: each is external (from outside the family) or internal (member on member). Internal forces arrive in equal-and-opposite pairs — the third law — and each pair sums to zero.',
          'Hence every internal pair vanishes from the ledger and M a_cm = F_ext: the balance point moves as a single particle of mass M, pushed only by outside hands.',
        ], answer: 'M a_cm = F_ext — internal pairs cancel exactly, so only external forces steer the balance point' },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove the lever law: the centre of mass divides the join of a two-particle system in the inverse ratio of the masses — then verify it on both register worlds.', solution: [
          'Take the formula x_cm = (m1x1 + m2x2)/M and subtract x1 from both sides: x_cm − x1 = m2(x2 − x1)/M — the light-side lever.',
          'Now, subtract the other way: x2 − x_cm = m1(x2 − x1)/M — the heavy-side lever.',
          'So, divide the two lever lengths: (x_cm − x1)/(x2 − x_cm) = m2/m1 — the inverse ratio of the masses, always.',
          'Hence verify: World 6B-1 reads levers 2 m and 1 m with masses 2 kg and 4 kg (ratio 2 = 4/2 ✓), and World 6B-2 reads levers 1.5 m and 0.5 m with masses 1 kg and 3 kg (ratio 3 = 3/1 ✓).',
        ], answer: 'lever ratio = inverse mass ratio: 2 : 1 for the 2 kg/4 kg census, 3 : 1 for the 1 kg/3 kg roster' },
        { q: 'The drifting burst, priced as impulses: an 8 kg lump at +0.25 m/s bursts into 3 kg at +4 m/s and 5 kg at −2 m/s. Price the impulse each piece receives, and show the pair cancels.', solution: [
          'Take the light piece: its velocity climbs from +0.25 to +4 m/s, so Δv = +3.75 m/s and its impulse is 3 × 3.75 = +11.25 kg·m/s.',
          'Now, the heavy piece: its velocity falls from +0.25 to −2 m/s, so Δv = −2.25 m/s and its impulse is 5 × (−2.25) = −11.25 kg·m/s.',
          'So, add the pair: +11.25 − 11.25 = 0 — the two impulses are equal and opposite, the third law printed in numbers.',
          'Hence the family ledger never notices the burst: each inside push has a twin, the twins cancel, and the diplomat holds its +0.25 m/s crawl.',
        ], answer: 'impulses +11.25 kg·m/s and −11.25 kg·m/s — the pair sums to zero', figures: [{ caption: 'the burst\u2019s impulse pair drawn equal and opposite: the 3 kg piece takes +11.25 kg·m/s (Δv = +3.75 m/s) and the 5 kg piece takes −11.25 kg·m/s (Δv = −2.25 m/s), and the pair cancels — the third law in numbers.', svg: mech6BSFC() }] },
      ] },
    ] },
  ],
}

export const lessonMech603: Lesson = {
  id: 'pmech-collision-taxonomy',
  number: '6.3',
  title: 'Collision Taxonomy',
  concepts: [
    'collision (impact): a brief, huge push that remakes two velocities',
    'impulsive force: the crash\u2019s own short, strong shove',
    'the coefficient of restitution e — the bounciness gauge',
    'e = 0: perfectly inelastic — the sticky pair, 10 J \u2192 2 J',
    'inelastic band (e between 0 and 1): the ball keeping e\u00b2 = 0.64 of its height',
    'e = 1: elastic — the equal-mass exchange, 10 J = 10 J',
    'super-elastic band (e above 1): the loaded spring, 11 J \u2192 12 J',
    'momentum ALWAYS conserved; kinetic energy only by exception',
  ],
  objectives: [
    'Define a collision (an impact) through the crash register — two bodies, a brief impulsive force, altered velocities — and name the deformation that banks the paid-out joules',
    'Close World 6C-1 exactly: a 2 kg cart at 3 m/s meets a 2 kg cart at \u22121 m/s, they weld at 1 m/s, momentum balances 4 = 4 kg\u00b7m s\u207b\u00b9, and the energy ledger reads 10 J \u2192 2 J with 8 J lost — the maximum-loss register',
    'Define the coefficient of restitution e as the separation-to-approach speed ratio and read it as the taxonomy\u2019s gauge: e = 0 sticky, e between 0 and 1 inelastic, e = 1 elastic, e above 1 super-elastic',
    'Derive the bounce-gauge law e = \u221a(h\u2032/h) and apply it: a drop from 2.0 m rebounding to 1.28 m prices e = 0.8, with speeds keeping 0.8 and heights keeping e\u00b2 = 0.64',
    'Split the pair\u2019s 10 J into the locked ride-along account (\u00bd \u00d7 4 kg \u00d7 1\u00b2 = 2 J) and the internal account (8 J), and prove that the perfectly inelastic weld attains the loss ceiling',
    'Audit the two books across the four bands — momentum balanced in every one, kinetic energy held only by exception — including the super-elastic spring that tops 11 J up to 12 J',
  ],
  prerequisites: ['pmech-centre-of-mass-momentum'],
  sources: ['ncert-class-11-keph105-106', 'openstax-up1-ch9'],
  blocks: [
    { kind: 'heading', text: 'The Door: a Crash Is a Very Short Meeting' },
    { kind: 'para', text: 'Watch a crash. Two trolleys roll toward each other down a smooth aisle. They touch. Bang. Everything changes in a blink. The push is huge. The time is tiny. Both trolleys leave with new speeds. That meeting is a collision. Physics also calls it an impact. Same event, scarier word. During the blink, each trolley pushes the other. The pushes are a Newton\u2019s-third-law pair \u2014 equal, opposite, perfectly timed. Seat 6.1 named the brief huge shove the impulsive force. Seat 6.2 proved the third-law promise: a closed pair\u2019s total momentum never changes, however violent the meeting. This seat asks the next question. What KIND of meeting was it? The answer sorts every crash into a few honest families. That sorting is a taxonomy, and you are about to own it.' },
    { kind: 'para', text: 'Start at the door the syllabus itself uses. The old pool of chapter titles called this family \u2018Collision or Impact\u2019, and the name carries the right instinct: a collision is not gentle \u2014 it is a strike. A car hits a wall; the driver keeps moving until something stops him. Stop him fast and the force is brutal. Seat 6.1 showed why: the same momentum change, squeezed into less time, prices a bigger force. That is the airbag\u2019s trick \u2014 it stretches the stop into more time, so the force drops to something a body can survive. A crumple zone is braver. The car\u2019s front is built to fold, and to stay folded. It stretches the stop, and it swallows motion-energy into its own dent. Not every crash swallows the same share. The share is what sorts it. Watch the share, and the taxonomy walks in.' },
    { kind: 'para', text: 'Here is the plan, in one breath. First, the anatomy of a meeting: what happens inside the blink. Second, the sticky pair \u2014 two carts that weld into one rider, and an energy account that falls from 10 J to 2 J. Third, the bounciness gauge: one number, e, that prices every meeting from zero to one. Fourth, the e-band map that names the families. Fifth, the two books, kept honestly \u2014 momentum always balances, energy usually does not. Every number is pinned to engine truth, computed before the prose: 10 J \u2192 2 J for the sticky pair, 2.0 m \u2192 1.28 m for the bounce gauge, 11 J \u2192 12 J for the loaded spring. Nothing is rounded by hand; nothing is borrowed from a textbook\u2019s own examples. The ground agrees: NCERT\u2019s register opens through the impulsive-force door and classifies straight after; OpenStax carries the same arc as one family.' },
    { kind: 'callout', tone: 'definition', title: 'Collision (impact)', text: 'A collision is said to occur when two bodies approach each other with a relative velocity, exert large mutual forces over a very short interval of time, and leave with altered velocities; the event is also called an impact, and the brief large mutual force is an impulsive force. In five-year-old words: a collision is a very short, very hard handshake between two moving things — over before the world can blink, and strong enough that both leave different from how they came.' },
    { kind: 'para', text: 'Look inside the blink. Three phases, always the same three. Before: the bodies approach, each with its own velocity. During: they touch, and each squishes the other a little. Deformation — name it now — is the lasting squish, the dent that stays. After: they separate, or they ride together. The NCERT register pictures the during-phase with a lovely toy: while they touch, each body behaves like a compressed spring. Spring fully back — they rebound with nothing lost. Spring stays squashed — they leave as one lump. Partly back — partly lost. One toy, three fates, and the whole taxonomy grows out of it.' },
    { kind: 'callout', tone: 'theorem', title: 'Momentum survives every collision', text: 'In any collision of a closed system, the total linear momentum before the meeting equals the total after it: p before = p after, in every band, without exception. The proof is the third law: the two impulsive forces are equal and opposite at every instant, so their impulses cancel in pairs, and the pair\u2019s total momentum cannot move. However violent the crash, however dented the metal, the momentum books balance — the one promise physics makes about every collision. The energy book makes no such promise.' },
    { kind: 'para', text: 'So every collision keeps two ledgers. The momentum ledger: balanced always, by theorem. The kinetic-energy ledger: balanced only by exception. Sometimes exactly. Usually short — motion-energy leaves as dent, heat and sound. Once in a while it even grows, when a hidden spring pays in. The whole taxonomy is the sorting of that second ledger\u2019s fate, and one number does the sorting: the bounciness gauge e. First, meet the world at the bottom of its scale — the stickiest crash in the register.' },
    { kind: 'heading', text: 'World 6C-1: The Sticky Pair' },
    { kind: 'para', text: 'Here is the pinned world, exactly as the engine computed it. Two carts ride a smooth, level track. Each cart has mass 2 kg. The left cart rolls right at 3 m/s. The right cart rolls left — a minus sign — at 1 m/s. Between their faces: velcro. They meet. They stick. Think two balls of play-doh slammed together. After the bang there is one 4 kg rider, one welded lump. How fast? You own the tool: momentum. Book it with signs, before and after, and let the crash obey.' },
    { kind: 'para', text: 'The momentum book, before: left cart 2 kg \u00d7 3 m/s = 6 kg\u00b7m s\u207b\u00b9. Right cart 2 kg \u00d7 (\u22121 m/s) = \u22122 kg\u00b7m s\u207b\u00b9. Total: 6 \u2212 2 = 4 kg\u00b7m s\u207b\u00b9. After: one rider of mass 4 kg at some speed v, carrying 4 \u00d7 v. The theorem pins the books together: 4 \u00d7 v = 4, so v = 1 m/s. Read that slowly. The left cart came in at 3. The right came at \u22121. The welded pair leaves at 1 — exactly the centre-of-mass velocity, seat 6.2\u2019s 4 \u00f7 4. Of course it is. After a weld there is one velocity left, and the diplomat\u2019s is the one momentum can never change.' },
    { kind: 'para', text: 'Now the energy book — and the story turns. Before: the left cart carries \u00bd \u00d7 2 \u00d7 3\u00b2 = 9 J, the right cart \u00bd \u00d7 2 \u00d7 1\u00b2 = 1 J. Total 10 J. After: one 4 kg rider at 1 m/s carries \u00bd \u00d7 4 \u00d7 1\u00b2 = 2 J. Ten went in. Two came out. Eight joules left the motion and did not come back. That is not a rounding slip. It is the biggest fact in this seat. The sticky pair keeps 2 J in every 10 — one joule in five — and pays the other 8 J somewhere else. Where, we book in a moment. First pin the fraction: the loss is 8/10 = 0.8, an 80% loss; the survival is 0.2, twenty percent.' },
    { kind: 'example', title: 'the sticky pair, booked in four moves', steps: [
      'Sol. Book momentum with signs: 2 \u00d7 3 + 2 \u00d7 (\u22121) = 6 \u2212 2 = 4 kg\u00b7m s\u207b\u00b9 before the weld.',
      'Now, the weld leaves one 4 kg rider, so 4 \u00d7 v = 4 and v = 1 m/s after — balanced at 4 and 4.',
      'So, book energy: before = \u00bd \u00d7 2 \u00d7 3\u00b2 + \u00bd \u00d7 2 \u00d7 1\u00b2 = 9 + 1 = 10 J; after = \u00bd \u00d7 4 \u00d7 1\u00b2 = 2 J.',
      'Hence, the loss is 10 \u2212 2 = 8 J \u2014 80% of the motion account, paid out of the motion.',
    ], answer: 'v = 1 m/s; momentum 4 = 4 kg\u00b7m s\u207b\u00b9; KE 10 J \u2192 2 J with 8 J lost' },
    { kind: 'para', text: 'Where did the 8 J go? Nowhere — energy does not vanish; it changes clothes. Some became the dent: the flattened velcro, the squeezed play-doh. That is deformation banking its share. Some became heat: the warm spot where the faces rubbed. A little became sound: the bang you heard. The motion account paid for all three. The figure below draws the story in two panels — before, two carts with their own arrows; after, one welded rider — with both ledgers stamped underneath. Look how much shorter the after-arrow is. That honest shrink, from a 3 m/s arrow to a 1 m/s arrow, is the picture of a perfectly inelastic crash.' },
    { kind: 'figure', caption: 'the sticky pair before and after: a 2 kg cart at 3 m/s meets a 2 kg cart at \u22121 m/s and they weld into one 4 kg rider at 1 m/s; the momentum ledger balances at 4 kg\u00b7m s\u207b\u00b9 on both sides, the approach speed 3 \u2212 (\u22121) = 4 m/s collapses to a separation speed of zero, and the energy ledger falls from 10 J to 2 J with 8 J paid to the dent, the heat and the bang.', svg: mech6CSvg(760, 330, 'World 6C-1: before the meeting a 2 kilogram cart at 3 metres per second approaches a 2 kilogram cart at minus 1 metre per second; after the weld they ride as one 4 kilogram pair at 1 metre per second, momentum balanced at 4 kilogram metres per second on both sides, approach speed 4 metres per second collapsing to zero separation, and the energy ledger falling from 10 joules to 2 joules', [
      mech6CTxt(380, 26, 'World 6C-1: the sticky pair \u2014 before and after (e = 0)', 14, mech6CC.tealInk),
      mech6CTxt(380, 44, 'before: 2 kg at 3 m/s meets 2 kg at \u22121 m/s \u00b7 after: one 4 kg rider at 1 m/s', 10, mech6CC.mid, 'middle', '400'),
      mech6CBox(40, 62, 330, 196, mech6CC.white, mech6CC.sep, 10),
      mech6CBadge(58, 86, 1, mech6CC.teal),
      mech6CTxt(212, 86, 'before \u2014 they approach', 11.5, mech6CC.teal, 'middle', '700'),
      mech6CLine(60, 216, 350, 216, mech6CC.ink, 3),
      mech6CBox(84, 168, 70, 48, mech6CC.panel, mech6CC.ink, 6),
      mech6CCircle(102, 216, 9, mech6CC.ink),
      mech6CCircle(136, 216, 9, mech6CC.ink),
      mech6CTxt(119, 198, '2 kg', 11, mech6CC.tealInk),
      mech6CArrow(86, 150, 170, 150, mech6CC.teal, 3),
      mech6CTxt(128, 140, '3 m/s', 11, mech6CC.teal),
      mech6CBox(244, 168, 70, 48, mech6CC.panel, mech6CC.ink, 6),
      mech6CCircle(262, 216, 9, mech6CC.ink),
      mech6CCircle(296, 216, 9, mech6CC.ink),
      mech6CTxt(279, 198, '2 kg', 11, mech6CC.tealInk),
      mech6CArrow(240, 150, 212, 150, mech6CC.amber, 3),
      mech6CTxt(226, 140, '\u22121 m/s', 11, mech6CC.amber),
      mech6CTxt(205, 246, 'approach speed = 3 \u2212 (\u22121) = 4 m/s', 10.5, mech6CC.tealInk),
      mech6CBox(390, 62, 330, 196, mech6CC.white, mech6CC.sep, 10),
      mech6CBadge(408, 86, 2, mech6CC.teal),
      mech6CTxt(572, 86, 'after \u2014 one welded rider', 11.5, mech6CC.teal, 'middle', '700'),
      mech6CLine(410, 216, 700, 216, mech6CC.ink, 3),
      mech6CBox(500, 168, 70, 48, mech6CC.panel, mech6CC.ink, 6),
      mech6CBox(570, 168, 70, 48, mech6CC.panel, mech6CC.ink, 6),
      mech6CCircle(518, 216, 9, mech6CC.ink),
      mech6CCircle(554, 216, 9, mech6CC.ink),
      mech6CCircle(588, 216, 9, mech6CC.ink),
      mech6CCircle(624, 216, 9, mech6CC.ink),
      mech6CLine(570, 168, 570, 216, mech6CC.red, 3.5),
      mech6CTxt(570, 160, 'welded', 9.5, mech6CC.red),
      mech6CTxt(535, 198, '2 kg', 11, mech6CC.tealInk),
      mech6CTxt(605, 198, '2 kg', 11, mech6CC.tealInk),
      mech6CArrow(646, 150, 674, 150, mech6CC.teal, 3),
      mech6CTxt(662, 140, '1 m/s', 11, mech6CC.teal),
      mech6CTxt(565, 232, 'total 4 kg, one velocity', 9.5, mech6CC.mid, 'middle', '400'),
      mech6CTxt(565, 246, 'separation speed = 0 \u2192 e = 0 \u00f7 4 = 0', 10.5, mech6CC.tealInk),
      mech6CBox(40, 272, 680, 44, mech6CC.panel, mech6CC.sep, 8),
      mech6CTxt(150, 291, 'momentum: 6 \u2212 2 = 4', 10.5, mech6CC.ink),
      mech6CTxt(150, 307, 'kg\u00b7m s\u207b\u00b9 before and after', 9.5, mech6CC.mid, 'middle', '400'),
      mech6CTxt(300, 298, '\u2192', 13, mech6CC.mid),
      mech6CTxt(430, 291, 'KE: 10 J \u2192 2 J', 10.5, mech6CC.ink),
      mech6CTxt(430, 307, '8 J paid to the dent', 9.5, mech6CC.mid, 'middle', '400'),
      mech6CTxt(610, 298, 'balanced \u2713', 10.5, mech6CC.teal, 'middle', '700'),
    ]) },
    { kind: 'callout', tone: 'definition', title: 'Perfectly inelastic collision', text: 'A collision is said to be perfectly inelastic (also called completely inelastic) when the two bodies move together with a single common velocity after the meeting — the separation speed is zero, the gauge reads e = 0, and the kinetic-energy loss is the maximum the world allows. In five-year-old words: the play-doh crash. Two lumps go in, one lump comes out. Nothing bounces; everything that can be paid, is paid.' },
    { kind: 'para', text: 'Why call it the MAXIMUM loss? Because there is a ceiling, and this crash sits on it. The pair\u2019s 10 J is really two accounts, stacked. Account one: the ride-along — the energy of the centre-of-mass motion, \u00bd \u00d7 4 kg \u00d7 1\u00b2 = 2 J. Momentum locks this account shut; to change it, the crash would have to change the total momentum, and the theorem forbids that. Account two: the internal account — the energy of the carts\u2019 motion about each other. That is the other 8 J. A collision may take from this account only, and the most it can take is all of it. The weld takes all of it. The derivation books the split, and the figure beside it stacks the two accounts to scale.' },
    { kind: 'derivation', title: 'the two accounts of the sticky pair', statement: 'Split the sticky pair\u2019s 10 J of kinetic energy into the part momentum locks and the part a collision may take, and show that the weld takes the maximum.', steps: [
      { label: 'the diplomat\u2019s velocity', explanation: 'The centre of mass moves at v_cm = total momentum \u00f7 total mass = 4 \u00f7 4 = 1 m/s, before the crash and after it — seat 6.2\u2019s census, unchanged by any internal push.' },
      { label: 'the ride-along account', explanation: 'The motion of the whole 4 kg lump at that velocity carries \u00bd \u00d7 4 kg \u00d7 1\u00b2 = 2 J — the energy of the centre-of-mass motion, pinned by momentum conservation; no collision inside the pair can touch it.' },
      { label: 'the internal account', explanation: 'The remaining 10 J \u2212 2 J = 8 J is the energy of the carts\u2019 motion relative to each other. Check: the reduced mass \u03bc = m\u2081m\u2082/(m\u2081+m\u2082) = 1 kg prices the relative motion at \u00bd \u00d7 1 \u00d7 4\u00b2 = 8 J — the same 8 J.' },
      { label: 'the ceiling', explanation: 'So any collision of this pair must leave at least the 2 J ride-along in the motion: the maximum possible loss is 8 J, and the weld takes the whole internal account, attaining the ceiling.' },
    ], result: 'KE = 2 J (locked ride-along) + 8 J (internal); the perfectly inelastic weld loses exactly the maximum 8 J' },
    { kind: 'figure', caption: 'the two accounts of the sticky pair, stacked to scale: of the 10 J total, the locked ride-along slice \u00bd \u00d7 4 kg \u00d7 1\u00b2 = 2 J rides the centre-of-mass motion at 1 m/s and cannot be taken by any meeting, while the internal slice of 8 J is the ceiling any meeting may lose; the weld takes all 8 J and leaves exactly the 2 J floor.', svg: mech6CSvg(760, 320, 'The two accounts of the sticky pair: of the 10 joules total, a locked ride-along slice of 2 joules rides the centre-of-mass motion and cannot be taken, while the internal slice of 8 joules is the ceiling any meeting may lose, and the weld takes all of it', [
      mech6CTxt(380, 24, 'the two accounts: why 8 J is the ceiling', 14, mech6CC.tealInk),
      mech6CTxt(380, 42, 'the pair\u2019s 10 J splits into a locked ride-along slice and a losable internal slice', 10, mech6CC.mid, 'middle', '400'),
      mech6CTxt(190, 66, 'the full 10 J', 10.5, mech6CC.ink),
      mech6CBox(125, 50, 130, 176, mech6CC.amber, mech6CC.amber, 4),
      mech6CTxt(190, 116, 'internal account', 10.5, mech6CC.ink),
      mech6CTxt(190, 132, '8 J \u2014 losable', 10, mech6CC.mid),
      mech6CBox(125, 226, 130, 44, mech6CC.teal, mech6CC.tealInk, 4),
      mech6CTxt(190, 252, 'ride-along 2 J', 10.5, mech6CC.white),
      mech6CTxt(190, 292, '\u00bd \u00d7 4 kg \u00d7 1\u00b2 = 2 J', 10, mech6CC.tealInk),
      mech6CArrow(268, 138, 400, 138, mech6CC.ink, 3),
      mech6CTxt(334, 128, 'the weld', 10.5, mech6CC.ink),
      mech6CBox(430, 50, 130, 176, mech6CC.white, mech6CC.mid, 4),
      mech6CTxt(495, 114, 'the whole 8 J', 10, mech6CC.mid),
      mech6CTxt(495, 130, 'was taken', 10, mech6CC.mid),
      mech6CBox(430, 226, 130, 44, mech6CC.teal, mech6CC.tealInk, 4),
      mech6CTxt(495, 252, '2 J survives', 10.5, mech6CC.white),
      mech6CTxt(495, 292, 'after: 2 J + 8 J gone', 10, mech6CC.tealInk),
      mech6CBox(590, 56, 162, 214, mech6CC.panel, mech6CC.sep, 10),
      mech6CTxt(671, 82, 'the ceiling', 11.5, mech6CC.tealInk, 'middle', '700'),
      mech6CTxt(671, 108, 'loss \u2264 8 J', 13, mech6CC.teal, 'middle', '700'),
      mech6CTxt(671, 132, 'no meeting may touch', 9.5, mech6CC.mid),
      mech6CTxt(671, 148, 'the locked 2 J', 9.5, mech6CC.mid),
      mech6CLine(606, 162, 736, 162, mech6CC.sep, 1.5),
      mech6CTxt(671, 184, 'the weld takes the', 9.5, mech6CC.mid),
      mech6CTxt(671, 200, 'whole internal 8 J', 9.5, mech6CC.mid),
      mech6CTxt(671, 224, 'maximum loss', 11, mech6CC.red, 'middle', '700'),
      mech6CTxt(671, 248, 'and the floor is', 9.5, mech6CC.mid),
      mech6CTxt(671, 264, 'KE = 2 J, always', 9.5, mech6CC.mid),
      mech6CTxt(380, 310, 'v_cm = 4 \u00f7 4 = 1 m/s before and after \u2014 the ride-along account rides the diplomat', 9.5, mech6CC.mid, 'middle', '400'),
    ]) },
    { kind: 'callout', tone: 'theorem', title: 'The maximum-loss law', text: 'For any collision of a pair, the loss of kinetic energy can never exceed the internal account — the energy of relative motion, which is the total minus the locked ride-along \u00bdMv\u00b2_cm. No collision can touch the centre-of-mass motion, so no collision can take more than what was relative. The perfectly inelastic band attains this ceiling exactly: the sticky pair\u2019s 10 J splits into a locked 2 J and a losable 8 J, and the weld takes all 8 J.' },
    { kind: 'para', text: 'This is why the perfectly inelastic band is the maximum-loss register. It is also why the crash engineer reads this seat with respect: a car that folds and stays folded is engineered toward e = 0 on purpose, and the dent in the metal is the 8 J that never reached the passengers. Hold that thought for the close — the gauge must come first.' },
    { kind: 'heading', text: 'The Bounciness Gauge' },
    { kind: 'para', text: 'Drop a ball of play-doh on the kitchen floor. Splat. It stays. Drop a superball. Boing — it comes back nearly to your hand. Same floor, wildly different endings. Meetings have a bounciness, and it can be MEASURED with one clean number. Its official name is the coefficient of restitution. Say it slowly. It restitutes — it gives back. The letter is e. The idea is one question: how fast do they pull apart, compared to how fast they came together? A superball scores almost 1. Play-doh scores 0. Most real things live between.' },
    { kind: 'callout', tone: 'definition', title: 'Coefficient of restitution', text: 'The coefficient of restitution e of a collision is defined as the ratio of the relative speed of separation after the meeting to the relative speed of approach before it: e = v_sep \u00f7 v_app. In five-year-old words: e is the meeting\u2019s bounciness score. How fast do they bounce apart, next to how fast they crashed together? A score of 1 is a perfect bounce, 0 is a dead splat, and the scores between name the in-between meetings.' },
    { kind: 'para', text: 'Read the gauge on the sticky pair. Before: the carts approach at 3 \u2212 (\u22121) = 4 m/s. After: the welded pair is one body \u2014 separation speed 0, for a body cannot separate from itself. So e = 0 \u00f7 4 = 0. Zero bounciness: total squish, the bottom of the gauge. Now stretch the same world to the other end. Same carts, same 3 and \u22121 m/s \u2014 but let the compressed springs spring fully back. Equal masses make a beautiful special case: they trade velocities. The left cart leaves at \u22121 m/s, the right at 3 m/s. Book it. Momentum: (2 \u00d7 \u22121) + (2 \u00d7 3) = 4 kg\u00b7m s\u207b\u00b9, balanced. Energy: 1 J + 9 J = 10 J, held exactly. Separation speed 3 \u2212 (\u22121) = 4 m/s \u2014 the approach handed back whole \u2014 so e = 4 \u00f7 4 = 1. Top of the gauge, nothing lost. Seat 6.4 builds the machine that SOLVES for after-velocities; here we only need the reading.' },
    { kind: 'example', title: 'the gauge reads the weld and the trade', steps: [
      'Sol. The weld: approach speed = 3 \u2212 (\u22121) = 4 m/s, separation speed = 0, so e = 0 \u00f7 4 = 0 \u2014 the perfectly inelastic band.',
      'Now, the trade: the exchanged carts separate at 3 \u2212 (\u22121) = 4 m/s, so e = 4 \u00f7 4 = 1 \u2014 the elastic band.',
      'So, the same carts at the same speeds give two different fates: the gauge reads the difference at a glance.',
      'Hence, e is not a property of the bodies alone \u2014 it prices the meeting, the squish-and-spring of that particular crash.',
    ], answer: 'weld: e = 0; trade: e = 1 \u2014 one gauge, both ends of the scale' },
    { kind: 'heading', text: 'World 6C-2: The Bounce Gauge' },
    { kind: 'para', text: 'The gauge needs a reading you can take with a ruler, and the prettiest one in mechanics is a dropped ball. Drop a ball from a height. It lands, squishes, springs back \u2014 and rises to a smaller height. Those two heights price e all by themselves. The bridge is the free-fall law from chapter 1: falling from rest through h, a ball lands at \u221a(2gh); rising to a peak h\u2032, it left the floor at \u221a(2gh\u2032). The gauge is the ratio of those two speeds. The derivation cancels everything that does not matter \u2014 including g itself. A ruler and one square root: that is the whole instrument.' },
    { kind: 'derivation', title: 'why the ruler prices e', statement: 'A ball dropped from height h\u2081 onto a fixed floor rebounds to height h\u2082. Show that the coefficient of restitution of the meeting is e = \u221a(h\u2082/h\u2081), independent of g.', steps: [
      { label: 'the landing speed', explanation: 'Free fall from rest through h\u2081 lands the ball at $v_1=\\sqrt{2gh_1}$ \u2014 chapter 1\u2019s kinematics, or the energy route mgh\u2081 = \u00bdmv\u00b2 read for the speed.' },
      { label: 'the leaving speed', explanation: 'To peak at h\u2082 on the rebound, the ball must have left the floor at $v_2=\\sqrt{2gh_2}$ \u2014 the same law read backwards.' },
      { label: 'the gauge is a speed ratio', explanation: 'The floor is the second body of this meeting, so e = v\u2082 \u00f7 v\u2081 \u2014 the leaving speed over the landing speed.' },
      { label: 'the cancellation', explanation: 'The factors 2g cancel, leaving e = \u221a(h\u2082/h\u2081). The classroom register (g = 10 m/s\u00b2) and the real one (9.8 m/s\u00b2) return the SAME e \u2014 the gauge is g-free, which is why a ruler is enough.' },
    ], result: 'e = \u221a(h\u2082/h\u2081) \u2014 the rebound height over the drop height, under one square root; g cancels' },
    { kind: 'para', text: 'Now the pinned world. The register ball is dropped from h = 2.0 m and rebounds to h\u2032 = 1.28 m. The height ratio is 1.28 \u00f7 2.0 = 0.64. The gauge reads e = \u221a0.64 = 0.8. A clean 0.8 \u2014 and two clean readings ride with it. Speeds keep e: the ball leaves at 80% of its landing speed \u2014 \u221a40 = 6.324555 m/s down, \u221a25.6 = 5.059644 m/s up at the classroom g = 10 m/s\u00b2, ratio exactly 0.8. Heights and energy keep e\u00b2 = 0.64: the ball returns to 64% of its height, holding 64% of its energy, having paid 36% to the floor as heat and thud. One meeting, two clean fractions \u2014 0.8 for speeds, 0.64 for energies \u2014 and the figure below draws both heights to scale so your eye can take the reading too.' },
    { kind: 'figure', caption: 'the bounce gauge to honest scale: dropped from 2.0 m, the ball rebounds to 1.28 m — 64% of the drop height — so e = \u221a(1.28/2.0) = 0.8; speeds keep e (\u221a40 = 6.324555 m/s down, \u221a25.6 = 5.059644 m/s up at g = 10 m/s\u00b2), heights and energy keep e\u00b2 = 0.64, next rebound 0.8192 m.', svg: mech6CSvg(760, 360, 'The bounce gauge: a ball dropped from 2.0 metres rebounds to 1.28 metres, both heights drawn to scale; the coefficient of restitution is the square root of 1.28 over 2.0, which is 0.8; heights and energy keep e squared, 0.64, speeds keep 0.8', [
      mech6CTxt(380, 26, 'World 6C-2: the bounce gauge \u2014 honest heights', 14, mech6CC.tealInk),
      mech6CTxt(380, 44, 'dropped 2.0 m, rebounds 1.28 m \u2014 heights to scale (1 m = 130 px)', 10, mech6CC.mid, 'middle', '400'),
      mech6CLine(70, 70, 440, 70, mech6CC.sep, 1.5, '5 5'),
      mech6CTxt(76, 62, '2.0 m', 10.5, mech6CC.ink, 'start'),
      mech6CCircle(140, 70, 11, mech6CC.teal, mech6CC.ink, 2),
      mech6CArrow(140, 88, 140, 300, mech6CC.orange, 3),
      mech6CCircle(140, 318, 11, mech6CC.teal, mech6CC.ink, 2),
      mech6CTxt(158, 196, 'the drop: 2.0 m', 11, mech6CC.ink, 'start'),
      mech6CTxt(158, 214, 'lands at \u221a40 = 6.324555 m/s', 10, mech6CC.mid, 'start', '400'),
      mech6CLine(210, 163.6, 440, 163.6, mech6CC.sep, 1.5, '5 5'),
      mech6CCircle(300, 163.6, 11, mech6CC.teal, mech6CC.ink, 2),
      mech6CTxt(376, 158, '1.28 m', 10.5, mech6CC.ink, 'start'),
      mech6CArrow(300, 300, 300, 182, mech6CC.teal, 3),
      mech6CCircle(300, 318, 11, mech6CC.teal, mech6CC.ink, 2),
      mech6CTxt(318, 240, 'the rebound: 1.28 m', 11, mech6CC.ink, 'start'),
      mech6CTxt(318, 258, 'leaves at \u221a25.6 = 5.059644 m/s', 10, mech6CC.mid, 'start', '400'),
      mech6CLine(60, 330, 430, 330, mech6CC.ink, 3),
      mech6CTxt(245, 348, 'speeds at the classroom g = 10 m/s\u00b2 \u2014 the ratio is g-free', 9.5, mech6CC.mid, 'middle', '400'),
      mech6CBox(500, 60, 235, 264, mech6CC.white, mech6CC.sep, 10),
      mech6CTxt(617, 88, 'the gauge read', 11.5, mech6CC.tealInk, 'middle', '700'),
      mech6CTxt(617, 116, 'e = \u221a(h\u2032/h)', 12, mech6CC.ink),
      mech6CTxt(617, 136, 'e = \u221a(1.28 \u00f7 2.0)', 10.5, mech6CC.mid),
      mech6CTxt(617, 158, 'e = \u221a0.64 = 0.8', 13.5, mech6CC.teal, 'middle', '700'),
      mech6CLine(516, 176, 718, 176, mech6CC.sep, 1.5),
      mech6CTxt(617, 200, 'speeds keep e = 0.8', 10.5, mech6CC.ink),
      mech6CTxt(617, 220, 'heights keep e\u00b2 = 0.64', 10.5, mech6CC.ink),
      mech6CTxt(617, 240, 'energy keeps e\u00b2 = 0.64', 10.5, mech6CC.ink),
      mech6CTxt(617, 262, 'paid per bounce: 0.36', 10.5, mech6CC.amber),
      mech6CTxt(617, 286, 'next rebound: 0.8192 m', 10, mech6CC.mid),
    ]) },
    { kind: 'callout', tone: 'definition', title: 'Inelastic collision', text: 'A collision is said to be inelastic when the bodies separate with a relative speed smaller than the speed of approach — the gauge reads between 0 and 1 — and part of the initial kinetic energy is transformed into other forms. In five-year-old words: a partly squishy meeting. They bounce apart, but not as fast as they came, and the missing motion is paid as heat, sound and dent. Most real meetings live in this band.' },
    { kind: 'para', text: 'The 0.8 ball sits comfortably inside the common band. So does almost everything you have ever dropped: basketballs, tennis balls, marshmallows. Each bounce pays the same fraction, and that makes the gauge predictive. The register ball keeps 0.64 of its height per bounce: its next rebound should reach 1.28 \u00d7 0.64 = 0.8192 m, and the one after 0.8192 \u00d7 0.64 = 0.524288 m \u2014 a dying staircase the exercise battery will make you walk. The gauge also runs backwards, forensically: measure two heights, read e, and you know the band without ever seeing the crash. That is how testing labs grade surfaces. Drop, measure, take one square root.' },
    { kind: 'heading', text: 'The e-Band Map' },
    { kind: 'para', text: 'Assemble the whole instrument. The gauge runs from 0 to 1, and the map divides that run into bands — with one strange territory past the edge. The figure below is the map. Read it left to right. At e = 0, the sticky pair: they weld, and the ledger falls 10 J \u2192 2 J. Between 0 and 1, the wide common band: the register ball at 0.8, keeping 64% of its height. At e = 1, the elastic band: the equal-mass exchange, holding all 10 J. Past 1 — dashed territory — the super-elastic meetings, which end with MORE energy than they began. Under every band runs one banner: momentum ALWAYS balances; kinetic energy only by exception. A table follows, and then the strange territory gets its own world.' },
    { kind: 'figure', caption: 'the e-band map: the gauge from 0 to 1 with the pinned worlds parked on their bands — e = 0 the sticky pair (10 J \u2192 2 J), between 0 and 1 the bounce gauge (e = 0.8, 64% of height kept), e = 1 the exchange (10 J = 10 J) — and past the edge the dashed super-elastic territory (11 J \u2192 12 J); under every band, the same banner: momentum always balances, kinetic energy only by exception.', svg: mech6CSvg(760, 332, 'The e-band map: the bounciness gauge from zero to one, with the sticky pair at e equals zero losing 10 joules to 2, the bounce gauge at 0.8 in the inelastic band, the elastic exchange holding 10 joules, and the dashed super-elastic territory beyond e equals one where 11 joules grows to 12; momentum balances under every band', [
      mech6CTxt(380, 24, 'the e-band map \u2014 one gauge, four kinds of meeting', 14, mech6CC.tealInk),
      mech6CTxt(380, 42, 'e = separation speed \u00f7 approach speed \u2014 the bounciness score of the meeting', 10, mech6CC.mid, 'middle', '400'),
      mech6CChip(140, 108, 'sticky pair (e = 0): 10 J \u2192 2 J', mech6CC.white, mech6CC.tealInk),
      mech6CChip(390, 80, 'bounce gauge (e = 0.8): keeps 64%', mech6CC.white, mech6CC.tealInk),
      mech6CChip(555, 132, 'exchange (e = 1): 10 J = 10 J', mech6CC.white, mech6CC.tealInk),
      mech6CChip(650, 52, 'e above 1: 11 J \u2192 12 J', mech6CC.white, mech6CC.amber),
      mech6CBox(70, 164, 520, 100, mech6CC.panel, mech6CC.sep, 6),
      mech6CTxt(330, 186, 'the common band: e between 0 and 1 \u2014 most meetings live here', 10.5, mech6CC.tealInk),
      mech6CArrow(70, 222, 700, 222, mech6CC.ink, 3),
      mech6CLine(70, 215, 70, 229, mech6CC.ink, 2.5),
      mech6CLine(486, 215, 486, 229, mech6CC.ink, 2.5),
      mech6CLine(590, 215, 590, 229, mech6CC.ink, 2.5),
      mech6CLine(486, 190, 486, 215, mech6CC.mid, 1.5, '5 4'),
      mech6CLine(590, 156, 590, 264, mech6CC.mid, 2, '6 4'),
      mech6CTxt(70, 246, 'e = 0', 11, mech6CC.ink),
      mech6CTxt(486, 246, 'e = 0.8', 11, mech6CC.ink),
      mech6CTxt(590, 246, 'e = 1', 11, mech6CC.ink),
      mech6CTxt(650, 186, 'dashed territory: e above 1', 9.5, mech6CC.mid),
      mech6CLine(70, 214, 118, 134, mech6CC.sep, 1.5, '4 4'),
      mech6CLine(486, 214, 434, 106, mech6CC.sep, 1.5, '4 4'),
      mech6CLine(590, 214, 560, 158, mech6CC.sep, 1.5, '4 4'),
      mech6CLine(650, 214, 650, 78, mech6CC.sep, 1.5, '4 4'),
      mech6CTxt(135, 284, 'perfectly inelastic \u2014 they stick', 10.5, mech6CC.tealInk),
      mech6CTxt(135, 298, 'the maximum-loss band', 9.5, mech6CC.mid),
      mech6CTxt(345, 284, 'inelastic \u2014 apart, but slower', 10.5, mech6CC.tealInk),
      mech6CTxt(345, 298, 'the common band', 9.5, mech6CC.mid),
      mech6CTxt(575, 284, 'elastic \u2014 full bounce', 10.5, mech6CC.tealInk),
      mech6CTxt(575, 298, 'KE held exactly', 9.5, mech6CC.mid),
      mech6CTxt(688, 284, 'super-elastic', 10.5, mech6CC.amber),
      mech6CTxt(688, 298, 'a store pays in', 9.5, mech6CC.mid),
      mech6CBox(70, 306, 630, 18, mech6CC.white, mech6CC.sep, 9),
      mech6CTxt(385, 319, 'under every band: momentum ALWAYS balances \u00b7 KE only by exception', 10, mech6CC.tealInk, 'middle', '700'),
    ]) },
    { kind: 'callout', tone: 'definition', title: 'Elastic collision', text: 'A collision is said to be elastic when the bodies separate with the same relative speed as they approached — the gauge reads e = 1 — and the total kinetic energy of the system is conserved exactly. In five-year-old words: a perfect rubber meeting. The squish of the during-phase springs all the way back, so nothing is left as dent or heat; the full motion account is returned. The equal-mass exchange is this seat\u2019s pinned example: 10 J in, 10 J out.' },
    { kind: 'table', caption: 'the taxonomy census \u2014 the four bands of the collision map, each read by the gauge e, each carrying its pinned world.', head: ['band', 'the gauge e', 'after the meeting', 'the energy book', 'the register\u2019s world'], rows: [
      ['perfectly inelastic', 'e = 0', 'they ride together at 1 m/s', '10 J \u2192 2 J: maximum loss, 8 J paid', 'the sticky pair (6C-1)'],
      ['inelastic', 'between 0 and 1', 'apart, but with less relative speed', 'partly paid: the ball keeps e\u00b2 = 0.64', 'the bounce gauge (6C-2), e = 0.8'],
      ['elastic', 'e = 1', 'apart at the full approach speed', 'held exactly: 10 J = 10 J', 'the equal-mass exchange'],
      ['super-elastic', 'above 1', 'apart faster than they met', 'topped up: 11 J \u2192 12 J', 'the loaded spring (6C-4)'],
    ] },
    { kind: 'para', text: 'Now the strange territory past the edge. Nothing in the definition of e forbids readings above 1. A meeting with e above 1 separates FASTER than it approached, and its energy book ends higher than it began. Where did the extra motion come from? A store inside the system must pay it — physics has no free lunches. Meet World 6C-4, the register\u2019s super-elastic pair.' },
    { kind: 'para', text: 'Two carts creep toward each other, and between them rides a loaded spring, held shut by a clip. The pair carries 11 J of motion-energy. They touch. The clip snaps. The spring shoves them apart. After the shove, the pair carries 12 J. Eleven went in; twelve came out. The spring paid the extra 1 J out of its own stored account — energy released by a compressed spring into the motion of the very bodies that held it. The gain is 1 J on 11 J carried: a fraction of 1/11 \u2248 0.0909, about nine percent. A modest raise, but a real one. And the momentum book? Still balanced. The spring pushes both carts, equally and oppositely, from inside the system — a third-law pair like any other. The theorem never asked how the forces were made. Momentum survives even the strange band. Only the energy book breaks its usual direction, and it breaks it honestly: topped up, never conjured.' },
    { kind: 'callout', tone: 'definition', title: 'Super-elastic collision', text: 'A collision is said to be super-elastic when the bodies separate with a relative speed greater than the speed of approach — the gauge reads e above 1 — and the total kinetic energy after the meeting exceeds the total before it, the excess supplied by energy released from a store within the system. In five-year-old words: a jack-in-the-box meeting. The pair leaves faster than it arrived, because a hidden spring — or firework — inside paid for the extra bounce.' },
    { kind: 'example', title: 'the 11 J \u2192 12 J audit', steps: [
      'Sol. The gain: 12 J \u2212 11 J = 1 J of motion-energy added during the meeting.',
      'Now, the fraction: 1 J on 11 J carried is 1/11 \u2248 0.0909 \u2014 about a nine-percent raise.',
      'So, the band: the separation speed exceeds the approach, the gauge reads above 1 \u2014 super-elastic, with the loaded spring paying the difference.',
      'Hence, the books: the energy book is topped up honestly (the spring\u2019s store paid the 1 J), and the momentum book still balances, because the spring\u2019s push is an internal third-law pair.',
    ], answer: 'gain = 1 J (1/11 \u2248 9.09%); band: super-elastic (e above 1); momentum still balanced' },
    { kind: 'callout', tone: 'warn', title: 'Three dents in the intuition', text: 'Three intuitions dent easily here, so armour them now. First: \u2018momentum is only conserved in elastic crashes.\u2019 False — the third law balances the momentum book in EVERY band; the energy book is the one that picks and chooses. Second: \u2018the sticky pair destroyed 8 J.\u2019 False — energy is never destroyed; the 8 J became dent, heat and sound, and chapter 5\u2019s universal ledger knows where every joule went. Third: \u2018a violent crash breaks the laws.\u2019 False — bigger forces, yes, but always an equal-and-opposite pair. Violence never suspends the third law.' },
    { kind: 'heading', text: 'The Two Books, Kept Honestly' },
    { kind: 'para', text: 'Draw the lesson as bookkeeping, because that is what it is. Every collision keeps two accounts. The momentum account: balanced always, by theorem, whatever the band — 4 kg\u00b7m s\u207b\u00b9 before the weld, 4 after; 4 before the exchange, 4 after; balanced in the spring pair too. The energy account: balanced only by exception, and the exception has a name — the elastic band. The figure below draws the energy ledger with bars in exact proportion to the pinned joules. Look first at the sticky pair\u2019s two bars: 10 J and 2 J, a fall of exactly 5 to 1 — the fattest loss in the chapter. Then the elastic pair\u2019s two equal bars. Then the spring pair\u2019s, at 11 J and 12 J — the after-bar slightly TALLER, the only one in the register that beats its own before-bar.' },
    { kind: 'figure', caption: 'the energy ledger in honest proportion, 1 J = 20 px throughout: the sticky pair\u2019s bars fall 10 J \u2192 2 J (an exact 5:1), the elastic exchange holds 10 J = 10 J, and the super-elastic spring pair is the one whose after-bar (12 J) tops its before-bar (11 J) — momentum balancing under all three, kinetic energy holding only by exception.', svg: mech6CSvg(760, 340, 'The energy ledger with bars proportional to the pinned joules: the sticky pair falls from 10 joules to 2 joules, a five-to-one drop; the elastic exchange holds 10 joules equal to 10 joules; and the super-elastic spring pair rises from 11 joules to 12 joules, the only after-bar taller than its before-bar', [
      mech6CTxt(380, 22, 'the energy ledger \u2014 bars in honest proportion to the pinned joules', 13.5, mech6CC.tealInk),
      mech6CTxt(380, 38, '1 J = 20 px throughout \u00b7 the sticky pair\u2019s before and after stand at exactly 5:1', 10, mech6CC.mid, 'middle', '400'),
      mech6CLine(84, 96, 84, 300, mech6CC.sep, 1.5),
      mech6CLine(84, 300, 90, 300, mech6CC.sep, 1.5),
      mech6CLine(84, 260, 90, 260, mech6CC.sep, 1.5),
      mech6CLine(84, 220, 90, 220, mech6CC.sep, 1.5),
      mech6CLine(84, 180, 90, 180, mech6CC.sep, 1.5),
      mech6CLine(84, 140, 90, 140, mech6CC.sep, 1.5),
      mech6CLine(84, 100, 90, 100, mech6CC.sep, 1.5),
      mech6CTxt(78, 303, '0', 9, mech6CC.mid, 'end', '400'),
      mech6CTxt(78, 263, '2', 9, mech6CC.mid, 'end', '400'),
      mech6CTxt(78, 223, '4', 9, mech6CC.mid, 'end', '400'),
      mech6CTxt(78, 183, '6', 9, mech6CC.mid, 'end', '400'),
      mech6CTxt(78, 143, '8', 9, mech6CC.mid, 'end', '400'),
      mech6CTxt(78, 103, '10 J', 9, mech6CC.mid, 'end', '400'),
      mech6CLine(96, 300, 710, 300, mech6CC.ink, 2.5),
      mech6CTxt(175, 54, 'sticky pair (e = 0)', 11, mech6CC.tealInk),
      mech6CBox(119, 100, 56, 200, mech6CC.teal, mech6CC.tealInk, 4),
      mech6CTxt(147, 118, '10 J', 10.5, mech6CC.white),
      mech6CBox(203, 260, 56, 40, mech6CC.amber, mech6CC.amber, 4),
      mech6CTxt(231, 278, '2 J', 10.5, mech6CC.white),
      mech6CLine(272, 258, 272, 104, mech6CC.red, 2, '5 4'),
      mech6CTxt(282, 184, '8 J paid', 10, mech6CC.red, 'start'),
      mech6CTxt(175, 322, '10 J \u2192 2 J \u2014 the 5:1 ledger', 10, mech6CC.tealInk),
      mech6CTxt(428, 54, 'elastic exchange (e = 1)', 11, mech6CC.tealInk),
      mech6CBox(372, 100, 56, 200, mech6CC.teal, mech6CC.tealInk, 4),
      mech6CTxt(400, 118, '10 J', 10.5, mech6CC.white),
      mech6CBox(456, 100, 56, 200, mech6CC.teal, mech6CC.tealInk, 4),
      mech6CTxt(484, 118, '10 J', 10.5, mech6CC.white),
      mech6CTxt(428, 322, '10 J = 10 J \u2014 held', 10, mech6CC.teal),
      mech6CTxt(636, 54, 'super-elastic (e > 1)', 11, mech6CC.tealInk),
      mech6CBox(576, 80, 56, 220, mech6CC.teal, mech6CC.tealInk, 4),
      mech6CTxt(604, 98, '11 J', 10.5, mech6CC.white),
      mech6CBox(660, 60, 56, 240, mech6CC.teal, mech6CC.tealInk, 4),
      mech6CTxt(688, 78, '12 J', 10.5, mech6CC.white),
      mech6CTxt(636, 322, '11 J \u2192 12 J \u2014 topped up', 10, mech6CC.amber),
    ]) },
    { kind: 'table', caption: 'the two books audited across the register\u2019s worlds \u2014 momentum balanced everywhere, energy by exception only.', head: ['world', 'the momentum book', 'the energy book'], rows: [
      ['the sticky pair (e = 0)', '4 = 4 kg\u00b7m s\u207b\u00b9, balanced', '10 J \u2192 2 J, short by the full internal 8 J'],
      ['the exchange (e = 1)', '4 = 4 kg\u00b7m s\u207b\u00b9, balanced', '10 J = 10 J, balanced by exception'],
      ['the bounce gauge (e = 0.8)', 'ball + floor: balanced; the floor\u2019s share is too tiny to see', 'the ball returns with e\u00b2 = 0.64 of its height-energy'],
      ['the loaded spring (e above 1)', 'balanced: the spring pushes both carts from inside', '11 J \u2192 12 J, topped up by the 1 J store'],
    ] },
    { kind: 'terms', items: [
      { term: 'collision (impact)', def: 'a meeting of two bodies in which large mutual forces act over a very short time and both bodies leave with altered velocities \u2014 the crash register of this seat' },
      { term: 'impulsive force', def: 'the brief, large force a pair exerts on each other during a collision; its time-integral is the impulse of seat 6.1' },
      { term: 'deformation', def: 'the lasting squish a collision leaves in a body \u2014 the dent that banks some of the paid-out energy' },
      { term: 'coefficient of restitution', def: 'the bounciness gauge e of a meeting: separation speed \u00f7 approach speed; read from drop heights as e = \u221a(h\u2032/h)' },
      { term: 'perfectly inelastic collision', def: 'a collision after which the bodies ride together (e = 0) \u2014 the maximum-loss band, 10 J \u2192 2 J' },
      { term: 'inelastic collision', def: 'a collision with e between 0 and 1: the bodies separate with reduced relative speed and part of the KE is transformed to dent, heat and sound' },
      { term: 'elastic collision', def: 'a collision with e = 1: separation at the full approach speed, total KE held exactly (10 J = 10 J)' },
      { term: 'super-elastic collision', def: 'a collision with e above 1: the pair leaves with more KE than it brought, the excess paid by an internal store (11 J \u2192 12 J)' },
    ] },
    { kind: 'heading', text: 'The Taxonomy as a Working Tool' },
    { kind: 'para', text: 'The seat leaves you a reading order. Five moves, drilled by the exercise battery below. Say them as a ritual before you meet any crash — in an examination, a lab, or a car park.' },
    { kind: 'list', ordered: true, items: [
      'Book momentum first, with signs. It must balance; if the arithmetic says otherwise, the arithmetic is wrong — not the law.',
      'Ask what leaves: one common velocity means the perfectly inelastic band (e = 0); two velocities mean a higher band.',
      'Price the gauge: e = separation speed \u00f7 approach speed, or e = \u221a(h\u2032/h) for a dropped ball. The reading names the band at a glance.',
      'Write the energy ledger honestly: KE before, KE after, the difference paid to dent, heat and sound \u2014 or, past e = 1, topped up by a named store.',
      'Check the ceiling: the loss can never exceed the internal account (the 8 J of the sticky pair\u2019s world), because the ride-along is momentum-locked.',
    ] },
    { kind: 'para', text: 'Now the engineer\u2019s return, promised at the door. The airbag of seat 6.1 stretched the stop and lowered the force. The crumple zone does that, and then plays this seat\u2019s taxonomy in steel. The folded front is a deliberate move toward e = 0 — a maximum-loss meeting between car and wall, with the loss paid into metal that is cheap to replace. The passengers ride the diplomat: the centre-of-mass motion, the one account momentum protects. That is the deep design of crash safety. It is not about being strong enough to keep the force. It is about choosing WHICH band the crash lives in, and paying the joules into parts built to be spent. Every folded wing you see after a bump is the sticky pair\u2019s 8 J, banked on purpose.' },
    { kind: 'para', text: 'And the promise onward. This seat taught you to READ crashes. The chapter\u2019s remaining seats teach you to SOLVE them. Seat 6.4 builds the general equation for direct impact: momentum conservation plus the gauge, two equations that pin both after-velocities of any head-on meeting. Seat 6.5 takes the census to two dimensions, where momentum books per component and the gauge acts only along the line of impact. Seat 6.6 aims the whole instrument at the smallest scale there is — a neutron striking an atom — and shows why reactor engineers choose their moderator nuclei by this very taxonomy. You can now read any crash that happens to you. That is the whole trick. Really.' },
    { kind: 'quiz', title: 'Checkpoint \u2014 the taxonomy\u2019s five reads', items: [
      { q: 'In EVERY collision \u2014 sticky, bouncy or spring-loaded \u2014 the quantity that always balances for the closed system is:', options: ['the total linear momentum', 'the total kinetic energy', 'both momentum and kinetic energy', 'the faster body\u2019s momentum'], answer: 0, explain: 'The third law makes the two mutual impulses equal and opposite, so the momentum book balances in every band. Kinetic energy is the exception\u2019s book: the sticky pair alone drops 10 J to 2 J. Option D fails because each body\u2019s own momentum may change; only the TOTAL is pinned.' },
      { q: 'A ball is dropped from 2.0 m and rebounds to 1.28 m. The coefficient of restitution of the meeting is:', options: ['0.64 \u2014 the ratio of the two heights', '1.5625 \u2014 the reciprocal 2.0 \u00f7 1.28 of the heights', '0.8 \u2014 the square root \u221a(1.28 \u00f7 2.0) of the height ratio', '0.36 \u2014 the fraction of the height lost'], answer: 2, explain: 'Speeds, not heights, set the gauge: the landing and leaving speeds carry square roots, so e = \u221a(h\u2032/h) = \u221a0.64 = 0.8. Option A quotes e\u00b2 — the height and energy fraction kept — while option D is 1 \u2212 e\u00b2, the fraction lost; option B inverts the ratio and prices a bounce stronger than a perfect spring.' },
      { q: 'World 6C-1: a 2 kg cart at 3 m/s meets a 2 kg cart at \u22121 m/s and they weld. The welded pair moves at:', options: ['1 m/s \u2014 momentum 4 kg\u00b7m s\u207b\u00b9 riding on 4 kg', '2 m/s \u2014 the average of the speeds 3 and 1', '0 m/s \u2014 the two momenta cancel', '4 m/s \u2014 the approach speed carries over'], answer: 0, explain: 'Book with signs: p = (2 \u00d7 3) + (2 \u00d7 \u22121) = 6 \u2212 2 = 4 kg\u00b7m s\u207b\u00b9, and the 4 kg rider carries it at 4 \u00f7 4 = 1 m/s. Option B averages sizes and ignores that the second cart heads the other way; option C would need 6 and \u22126, not 6 and \u22122; option D confuses the pair\u2019s relative approach with its common velocity.' },
      { q: 'The sticky pair\u2019s kinetic-energy ledger reads:', options: ['10 J \u2192 10 J, nothing lost', '10 J \u2192 2 J, with 8 J paid to the dent, the heat and the bang', '10 J \u2192 0 J, every joule gone', '2 J \u2192 10 J, energy appears'], answer: 1, explain: 'After the weld, KE = \u00bd \u00d7 4 kg \u00d7 1\u00b2 = 2 J, so 8 of the 10 J leave the motion — the maximum loss allowed. Option A is the elastic ledger; option C is impossible, for the 2 J ride-along is momentum-locked; option D is the super-elastic 11 J \u2192 12 J, paid by a store.' },
      { q: 'A pair walks into a collision carrying 11 J and leaves carrying 12 J. The honest reading is:', options: ['momentum was violated \u2014 energy came from nowhere', 'the super-elastic exception: a loaded spring inside released 1 J', 'this is the ordinary case \u2014 most collisions gain energy', 'the gauge read e = 0 and the pair stuck'], answer: 1, explain: 'Past e = 1 the motion account is topped up, the 1 J paid by an internal store — the loaded spring — so momentum still balances. Option C reverses the census; most collisions SHAVE energy. Option D names the maximum-loss band; option A blames the one book that never breaks.' },
    ] },
    { kind: 'exercises', title: 'Exercises \u2014 the taxonomy in six grades', sets: [
      { level: 'L1', questions: [
        { q: 'A 2 kg cart rolls right at 3 m/s toward a 2 kg cart rolling left at 1 m/s, and they weld on contact. Find the total momentum before the meeting, the common velocity of the welded pair, and check the momentum book after.', solution: [
          'Sol. Book momentum with signs: p = (2 kg \u00d7 3 m/s) + (2 kg \u00d7 \u22121 m/s) = 6 \u2212 2 = 4 kg\u00b7m s\u207b\u00b9.',
          'Now, the weld leaves one 4 kg rider, so its velocity obeys 4 kg \u00d7 v = 4 kg\u00b7m s\u207b\u00b9.',
          'So, v = 4 \u00f7 4 = 1 m/s \u2014 the pair\u2019s centre-of-mass velocity, exactly as seat 6.2\u2019s census promised.',
          'Hence, the after-book reads 4 kg \u00d7 1 m/s = 4 kg\u00b7m s\u207b\u00b9 \u2014 balanced with the before-book, as the theorem demands.',
        ], answer: 'p before = 4 kg\u00b7m s\u207b\u00b9; welded pair at v = 1 m/s; p after = 4 kg\u00b7m s\u207b\u00b9 (balanced)' },
        { q: 'The sticky pair approaches at 3 \u2212 (\u22121) = 4 m/s and separates at 0 m/s; the same carts with a perfect spring instead separate at 4 m/s. Read the gauge e for each meeting and name each band.', solution: [
          'Sol. The gauge is the separation speed divided by the approach speed, and the approach is 4 m/s in both meetings.',
          'Now, the weld: e = 0 \u00f7 4 = 0 \u2014 zero bounciness, the bottom of the gauge.',
          'So, the perfect spring: e = 4 \u00f7 4 = 1 \u2014 the full approach speed handed straight back.',
          'Hence, the bands: e = 0 is perfectly inelastic (they stick); e = 1 is elastic (nothing lost) \u2014 the two ends of the map.',
        ], answer: 'weld: e = 0 (perfectly inelastic); spring meeting: e = 1 (elastic)' },
      ] },
      { level: 'L2', questions: [
        { q: 'For the welded pair of World 6C-1 (2 kg at 3 m/s meets 2 kg at \u22121 m/s, sticking at 1 m/s), book the kinetic energy before and after, the loss, and the loss as a fraction of what was carried.', solution: [
          'Sol. Before: \u00bd \u00d7 2 \u00d7 3\u00b2 + \u00bd \u00d7 2 \u00d7 1\u00b2 = 9 J + 1 J = 10 J of motion-energy.',
          'Now, after: the single 4 kg rider at 1 m/s carries \u00bd \u00d7 4 \u00d7 1\u00b2 = 2 J.',
          'So, the loss: 10 J \u2212 2 J = 8 J \u2014 the biggest fact of the seat.',
          'Hence, the fractions: the loss is 8/10 = 0.8, an 80% loss; the motion keeps 2/10 = 0.2 \u2014 one joule in five survives.',
        ], answer: 'KE: 10 J \u2192 2 J; loss 8 J = 80% of the account; 20% survives' },
        { q: 'Where is the pair\u2019s centre of mass before the meeting, and what is its velocity? Show that the weld leaves the diplomat\u2019s motion untouched.', solution: [
          'Sol. The diplomat\u2019s velocity is the total momentum over the total mass: v_cm = (2 \u00d7 3 + 2 \u00d7 (\u22121)) \u00f7 4 = 4 \u00f7 4 = 1 m/s, before the crash.',
          'Now, after the weld both carts ride at the single common velocity \u2014 and momentum pins it at 1 m/s again.',
          'So, the centre of mass moves at 1 m/s before, during and after the meeting: internal pushes cannot move it.',
          'Hence, the diplomat never feels the crash, and the ride-along account \u00bd \u00d7 4 kg \u00d7 1\u00b2 = 2 J rides exactly this unchanging motion.',
        ], answer: 'v_cm = 1 m/s throughout; the ride-along account of 2 J rides the diplomat\u2019s unchanging motion' },
      ] },
      { level: 'L3', questions: [
        { q: 'Stretch the sticky pair\u2019s world to the elastic endpoint: the same carts (2 kg and 2 kg at 3 m/s and \u22121 m/s) meet with e = 1, and equal masses trade velocities. Verify both books after the trade.', solution: [
          'Sol. The trade: the left cart leaves at \u22121 m/s, the right at 3 m/s \u2014 velocities exchanged, as equal masses do in the elastic band.',
          'Now, the momentum book: (2 \u00d7 \u22121) + (2 \u00d7 3) = \u22122 + 6 = 4 kg\u00b7m s\u207b\u00b9 \u2014 the same 4 as before, balanced.',
          'So, the energy book: \u00bd \u00d7 2 \u00d7 1\u00b2 + \u00bd \u00d7 2 \u00d7 3\u00b2 = 1 J + 9 J = 10 J \u2014 the full ten, held exactly.',
          'Hence, e = 1 is the exception band: the separation speed 3 \u2212 (\u22121) = 4 m/s equals the approach speed, and not a joule is lost.',
        ], answer: 'after the trade: \u22121 m/s and 3 m/s; p = 4 kg\u00b7m s\u207b\u00b9 balanced; KE = 10 J = 10 J', figures: [{ caption: 'the elastic endpoint: the same two 2 kg carts that met at 3 m/s and \u22121 m/s trade velocities and leave at \u22121 m/s and 3 m/s, with both books verified \u2014 momentum 4 = 4 kg\u00b7m s\u207b\u00b9 and kinetic energy 10 J = 10 J, the gauge reading e = 4 \u00f7 4 = 1.', svg: mech6CSvg(560, 256, 'The elastic endpoint: two 2 kilogram carts meeting at 3 and minus 1 metres per second trade velocities and leave at minus 1 and 3 metres per second; momentum 4 kilogram metres per second and kinetic energy 10 joules are both held', [
          mech6CTxt(280, 28, 'the elastic endpoint: equal masses exchange velocities', 12.5, mech6CC.tealInk),
          mech6CBox(18, 46, 244, 148, mech6CC.white, mech6CC.sep, 10),
          mech6CTxt(140, 68, 'before \u2014 they approach', 10.5, mech6CC.teal, 'middle', '700'),
          mech6CLine(32, 158, 248, 158, mech6CC.ink, 2.5),
          mech6CBox(44, 122, 52, 36, mech6CC.panel, mech6CC.ink, 5),
          mech6CCircle(58, 158, 7.5, mech6CC.ink),
          mech6CCircle(82, 158, 7.5, mech6CC.ink),
          mech6CTxt(70, 144, '2 kg', 10, mech6CC.tealInk),
          mech6CArrow(100, 112, 160, 112, mech6CC.teal, 2.5),
          mech6CTxt(130, 102, '3 m/s', 9.5, mech6CC.teal),
          mech6CBox(176, 122, 52, 36, mech6CC.panel, mech6CC.ink, 5),
          mech6CCircle(190, 158, 7.5, mech6CC.ink),
          mech6CCircle(214, 158, 7.5, mech6CC.ink),
          mech6CTxt(202, 144, '2 kg', 10, mech6CC.tealInk),
          mech6CArrow(172, 100, 152, 100, mech6CC.amber, 2.5),
          mech6CTxt(162, 90, '\u22121 m/s', 9.5, mech6CC.amber),
          mech6CBox(298, 46, 244, 148, mech6CC.white, mech6CC.sep, 10),
          mech6CTxt(420, 68, 'after \u2014 they have traded', 10.5, mech6CC.teal, 'middle', '700'),
          mech6CLine(312, 158, 528, 158, mech6CC.ink, 2.5),
          mech6CBox(324, 122, 52, 36, mech6CC.panel, mech6CC.ink, 5),
          mech6CCircle(338, 158, 7.5, mech6CC.ink),
          mech6CCircle(362, 158, 7.5, mech6CC.ink),
          mech6CTxt(350, 144, '2 kg', 10, mech6CC.tealInk),
          mech6CArrow(332, 104, 312, 104, mech6CC.amber, 2.5),
          mech6CTxt(346, 94, '\u22121 m/s', 9.5, mech6CC.amber),
          mech6CBox(456, 122, 52, 36, mech6CC.panel, mech6CC.ink, 5),
          mech6CCircle(470, 158, 7.5, mech6CC.ink),
          mech6CCircle(494, 158, 7.5, mech6CC.ink),
          mech6CTxt(482, 144, '2 kg', 10, mech6CC.tealInk),
          mech6CArrow(464, 112, 524, 112, mech6CC.teal, 2.5),
          mech6CTxt(494, 102, '3 m/s', 9.5, mech6CC.teal),
          mech6CTxt(140, 216, 'p: 4 = 4 kg\u00b7m s\u207b\u00b9 \u2713', 10.5, mech6CC.teal, 'middle', '700'),
          mech6CTxt(420, 216, 'KE: 10 J = 10 J \u2713', 10.5, mech6CC.teal, 'middle', '700'),
          mech6CTxt(280, 240, 'the exchange: e = 4 \u00f7 4 = 1 \u2014 the elastic band, nothing lost', 9.5, mech6CC.mid, 'middle', '400'),
        ]) }] },
        { q: 'Split the pair\u2019s 10 J into the locked ride-along account and the losable internal account, using v_cm = 1 m/s; check the internal share with the reduced mass \u03bc = m\u2081m\u2082/(m\u2081+m\u2082), which is 1 kg here.', solution: [
          'Sol. The ride-along account is the centre-of-mass motion: \u00bd \u00d7 4 kg \u00d7 1\u00b2 = 2 J.',
          'Now, the internal account is the remainder: 10 J \u2212 2 J = 8 J.',
          'So, the check: \u00bd \u00d7 \u03bc \u00d7 (u\u2081 \u2212 u\u2082)\u00b2 = \u00bd \u00d7 1 kg \u00d7 4\u00b2 = 8 J \u2014 the same 8 J, priced straight from the relative motion.',
          'Hence, the ceiling: no collision may take the locked 2 J, so 8 J is the maximum loss \u2014 and the weld takes all of it.',
        ], answer: 'ride-along 2 J (locked) + internal 8 J (losable); the weld attains the maximum loss of 8 J' },
      ] },
      { level: 'L4', questions: [
        { q: 'The register ball keeps the factor e\u00b2 = 0.64 of its height on each bounce. Starting from the 2.0 m drop and the 1.28 m first rebound, predict the next two rebound heights.', solution: [
          'Sol. Each apex keeps 0.64 of the one before: the first rebound already reads 2.0 \u00d7 0.64 = 1.28 m, which is the pinned world.',
          'Now, the second rebound: 1.28 \u00d7 0.64 = 0.8192 m.',
          'So, the third rebound: 0.8192 \u00d7 0.64 = 0.524288 m \u2014 a dying staircase, each step 64% of the last.',
          'Hence, the gauge is predictive: one reading, e = 0.8, prices the whole future of the bouncing ball.',
        ], answer: 'second rebound 0.8192 m; third rebound 0.524288 m (each step \u00d7 0.64)', figures: [{ caption: 'the bounce staircase drawn to scale: apex heights 2.0 m, 1.28 m, 0.8192 m and 0.524288 m shrink by the factor e\u00b2 = 0.64 at every bounce, because the gauge reads e = 0.8 and heights keep the square of what speeds keep.', svg: mech6CSvg(560, 256, 'The bounce staircase: rebound heights shrink from 2.0 metres to 1.28 to 0.8192 to 0.524288 metres, each bounce keeping 0.64 of the previous height, because the gauge reads 0.8 and heights keep e squared', [
          mech6CTxt(280, 26, 'the bounce staircase \u2014 each apex keeps e\u00b2 = 0.64 of the last', 12, mech6CC.tealInk),
          mech6CLine(40, 45, 470, 45, mech6CC.sep, 1.5, '5 5'),
          mech6CLine(40, 109.8, 470, 109.8, mech6CC.sep, 1.5, '5 5'),
          mech6CLine(40, 151.3, 470, 151.3, mech6CC.sep, 1.5, '5 5'),
          mech6CLine(40, 177.8, 470, 177.8, mech6CC.sep, 1.5, '5 5'),
          mech6CTxt(474, 49, '2.0 m', 9.5, mech6CC.ink, 'start'),
          mech6CTxt(474, 113, '1.28 m', 9.5, mech6CC.ink, 'start'),
          mech6CTxt(474, 155, '0.8192 m', 9.5, mech6CC.ink, 'start'),
          mech6CTxt(474, 181, '0.524288 m', 9.5, mech6CC.ink, 'start'),
          mech6CCircle(80, 41, 9, mech6CC.teal, mech6CC.ink, 2),
          mech6CCircle(200, 105.8, 9, mech6CC.teal, mech6CC.ink, 2),
          mech6CCircle(320, 147.3, 9, mech6CC.teal, mech6CC.ink, 2),
          mech6CCircle(440, 173.8, 9, mech6CC.teal, mech6CC.ink, 2),
          mech6CCircle(140, 218, 8, mech6CC.amber),
          mech6CCircle(260, 218, 8, mech6CC.amber),
          mech6CCircle(380, 218, 8, mech6CC.amber),
          mech6CCircle(500, 218, 8, mech6CC.amber),
          mech6CLine(80, 214, 80, 56, mech6CC.sep, 1.2, '4 4'),
          mech6CLine(200, 214, 200, 120, mech6CC.sep, 1.2, '4 4'),
          mech6CLine(320, 214, 320, 162, mech6CC.sep, 1.2, '4 4'),
          mech6CLine(440, 214, 440, 188, mech6CC.sep, 1.2, '4 4'),
          mech6CTxt(446, 82, '\u00d7 0.64', 9.5, mech6CC.amber, 'start'),
          mech6CTxt(446, 134, '\u00d7 0.64', 9.5, mech6CC.amber, 'start'),
          mech6CTxt(446, 168, '\u00d7 0.64', 9.5, mech6CC.amber, 'start'),
          mech6CLine(30, 225, 530, 225, mech6CC.ink, 2.5),
          mech6CTxt(280, 246, 'heights: 2.0 m \u2192 1.28 m \u2192 0.8192 m \u2192 0.524288 m, each bounce \u00d7 0.64', 9.5, mech6CC.mid, 'middle', '400'),
        ]) }] },
        { q: 'Price the bounce gauge by speeds. With the classroom register g = 10 m/s\u00b2, compute the landing speed from the 2.0 m drop and the leaving speed for the 1.28 m rebound, and show that their ratio is the same 0.8 the heights gave.', solution: [
          'Sol. Landing: free fall from rest through 2.0 m gives \u221a(2 \u00d7 10 \u00d7 2.0) = \u221a40 = 6.324555 m/s.',
          'Now, leaving: to peak at 1.28 m the ball must leave at \u221a(2 \u00d7 10 \u00d7 1.28) = \u221a25.6 = 5.059644 m/s.',
          'So, the ratio: 5.059644 \u00f7 6.324555 = \u221a(25.6 \u00f7 40) = \u221a0.64 = 0.8 \u2014 the height route and the speed route agree.',
          'Hence, e = \u221a(h\u2032/h) is g-free: the classroom 10 and the real 9.8 give the same reading, which is why a ruler is the whole instrument.',
        ], answer: 'lands at 6.324555 m/s, leaves at 5.059644 m/s; e = 0.8 by both routes' },
      ] },
      { level: 'L5', questions: [
        { q: 'Prove that no collision of the 2 kg + 2 kg world (3 m/s and \u22121 m/s) can lose more than 8 J of kinetic energy.', solution: [
          'Sol. Momentum is conserved in every band, so the total momentum stays 4 kg\u00b7m s\u207b\u00b9 whatever the meeting does.',
          'Now, that pins the centre-of-mass velocity at v_cm = 4 \u00f7 4 = 1 m/s, before and after any collision.',
          'So, the ride-along account \u00bd \u00d7 4 \u00d7 1\u00b2 = 2 J is locked: any after-state must carry at least these 2 J of motion.',
          'Hence, the maximum possible loss is 10 J \u2212 2 J = 8 J \u2014 the internal account \u2014 and the weld attains it exactly, leaving the 2 J floor.',
        ], answer: 'loss \u2264 8 J: the locked 2 J ride-along sets the floor, and the perfectly inelastic weld sits on the ceiling' },
        { q: 'The loaded-spring pair enters its meeting with 11 J and leaves with 12 J. Find the gain, the gain as a fraction of what was carried, the band, and say which book still balances \u2014 and why.', solution: [
          'Sol. The gain: 12 J \u2212 11 J = 1 J of motion-energy added during the meeting.',
          'Now, the fraction: 1 J on 11 J is 1/11 \u2248 0.0909 \u2014 about a nine-percent raise.',
          'So, the band: the after-separation exceeds the approach, the gauge reads above 1 \u2014 super-elastic, the map\u2019s dashed territory.',
          'Hence, the books: the energy book is topped up honestly (the spring\u2019s store paid the 1 J), and the momentum book still balances, because the spring pushes both carts from inside as a third-law pair.',
        ], answer: 'gain 1 J (1/11 \u2248 9.09%); super-elastic band (e above 1); momentum still balanced' },
      ] },
      { level: 'L6', questions: [
        { q: 'One world, three futures. The 2 kg + 2 kg carts meet at 3 m/s and \u22121 m/s. Future A: they weld. Future B: they end at 0 m/s and 2 m/s. Future C: they trade velocities. For each future, book the momentum, the after-KE and the gauge reading; then order the futures by after-KE.', solution: [
          'Sol. Future A: one 4 kg rider at 1 m/s; p = 4 kg\u00b7m s\u207b\u00b9; after-KE = \u00bd \u00d7 4 \u00d7 1\u00b2 = 2 J; separation 0, so e = 0 \u00f7 4 = 0.',
          'Now, Future B: p = (2 \u00d7 0) + (2 \u00d7 2) = 4 kg\u00b7m s\u207b\u00b9, balanced; after-KE = 0 + \u00bd \u00d7 2 \u00d7 2\u00b2 = 4 J; separation 2 \u2212 0 = 2 m/s, so e = 2 \u00f7 4 = 0.5.',
          'So, Future C: p = (2 \u00d7 \u22121) + (2 \u00d7 3) = 4 kg\u00b7m s\u207b\u00b9; after-KE = 1 J + 9 J = 10 J; separation 3 \u2212 (\u22121) = 4 m/s, so e = 4 \u00f7 4 = 1.',
          'Hence, the order runs 2 J, then 4 J, then 10 J, tracking the gauge 0, 0.5, 1: the bouncier the meeting, the more motion survives \u2014 with momentum standing at 4 kg\u00b7m s\u207b\u00b9 in all three futures.',
        ], answer: 'A: 2 J, e = 0; B: 4 J, e = 0.5; C: 10 J, e = 1 \u2014 all with p = 4 kg\u00b7m s\u207b\u00b9, after-KE ordered by e', figures: [{ caption: 'one world, three futures, with after-energy bars in honest proportion: the weld leaves 2 J at e = 0, the middle future (0 m/s and 2 m/s) leaves 4 J at e = 0.5, and the exchange leaves the full 10 J at e = 1 \u2014 momentum holding 4 kg\u00b7m s\u207b\u00b9 in every future while only the energy book moves.', svg: mech6CSvg(560, 264, 'One world, three futures: the same two carts can end welded at 1 metre per second with 2 joules left, end at 0 and 2 metres per second with 4 joules, or trade velocities at minus 1 and 3 metres per second with the full 10 joules; momentum is 4 kilogram metres per second in every future', [
          mech6CTxt(280, 26, 'one world, three futures \u2014 after-KE bars in honest proportion', 12, mech6CC.tealInk),
          mech6CBox(18, 42, 164, 128, mech6CC.white, mech6CC.sep, 10),
          mech6CTxt(100, 62, 'they stick (e = 0)', 10.5, mech6CC.teal, 'middle', '700'),
          mech6CLine(28, 128, 172, 128, mech6CC.ink, 2.5),
          mech6CBox(46, 92, 108, 36, mech6CC.panel, mech6CC.ink, 5),
          mech6CCircle(70, 128, 7, mech6CC.ink),
          mech6CCircle(100, 128, 7, mech6CC.ink),
          mech6CCircle(130, 128, 7, mech6CC.ink),
          mech6CTxt(100, 114, '4 kg, 1 m/s', 9.5, mech6CC.tealInk),
          mech6CBox(198, 42, 164, 128, mech6CC.white, mech6CC.sep, 10),
          mech6CTxt(280, 62, 'a middle future (e = 0.5)', 10.5, mech6CC.teal, 'middle', '700'),
          mech6CLine(208, 128, 352, 128, mech6CC.ink, 2.5),
          mech6CBox(222, 92, 48, 36, mech6CC.panel, mech6CC.ink, 5),
          mech6CCircle(236, 128, 7, mech6CC.ink),
          mech6CCircle(256, 128, 7, mech6CC.ink),
          mech6CTxt(246, 114, '0 m/s', 9.5, mech6CC.tealInk),
          mech6CBox(286, 92, 48, 36, mech6CC.panel, mech6CC.ink, 5),
          mech6CCircle(300, 128, 7, mech6CC.ink),
          mech6CCircle(320, 128, 7, mech6CC.ink),
          mech6CTxt(310, 114, '2 m/s', 9.5, mech6CC.tealInk),
          mech6CArrow(336, 80, 358, 80, mech6CC.teal, 2.5),
          mech6CBox(378, 42, 164, 128, mech6CC.white, mech6CC.sep, 10),
          mech6CTxt(460, 62, 'they trade (e = 1)', 10.5, mech6CC.teal, 'middle', '700'),
          mech6CLine(388, 128, 532, 128, mech6CC.ink, 2.5),
          mech6CBox(392, 92, 48, 36, mech6CC.panel, mech6CC.ink, 5),
          mech6CCircle(406, 128, 7, mech6CC.ink),
          mech6CCircle(426, 128, 7, mech6CC.ink),
          mech6CTxt(416, 114, '\u22121 m/s', 9.5, mech6CC.tealInk),
          mech6CBox(456, 92, 48, 36, mech6CC.panel, mech6CC.ink, 5),
          mech6CCircle(470, 128, 7, mech6CC.ink),
          mech6CCircle(490, 128, 7, mech6CC.ink),
          mech6CTxt(480, 114, '3 m/s', 9.5, mech6CC.tealInk),
          mech6CArrow(508, 84, 540, 84, mech6CC.teal, 2.5),
          mech6CArrow(394, 104, 378, 104, mech6CC.amber, 2.5),
          mech6CLine(60, 236, 500, 236, mech6CC.ink, 2),
          mech6CBox(78, 226, 44, 10, mech6CC.teal, mech6CC.tealInk, 4),
          mech6CTxt(100, 219, '2 J', 10, mech6CC.tealInk),
          mech6CBox(258, 216, 44, 20, mech6CC.teal, mech6CC.tealInk, 4),
          mech6CTxt(280, 209, '4 J', 10, mech6CC.tealInk),
          mech6CBox(438, 186, 44, 50, mech6CC.teal, mech6CC.tealInk, 4),
          mech6CTxt(458, 206, '10 J', 10, mech6CC.white, 'start', '600'),
          mech6CTxt(280, 252, 'momentum holds at 4 kg\u00b7m s\u207b\u00b9 in all three futures \u2014 only the energy book moves', 9.5, mech6CC.tealInk, 'middle', '400'),
        ]) }] },
        { q: 'Rank the register\u2019s four meetings by the fraction of motion-energy that survives: the sticky pair, the bounce gauge (by heights), the elastic exchange, and the loaded-spring pair. What pattern does the ranking expose?', solution: [
          'Sol. The sticky pair survives 2 J of its 10 J: the fraction 2 \u00f7 10 = 0.2, twenty percent.',
          'Now, the bounce gauge: heights keep e\u00b2, so the ball returns with 1.28 \u00f7 2.0 = 0.64 of its height-energy \u2014 sixty-four percent.',
          'So, the exchange: 10 J = 10 J, a fraction of 10 \u00f7 10 = 1 \u2014 one hundred percent, the elastic exception.',
          'And the spring pair: 12 \u00f7 11 \u2248 1.0909 \u2014 about 109%, the only survivor above one hundred.',
          'Hence, the ranking runs 0.2, then 0.64, then 1.0, then 1.0909 \u2014 tracking the gauge e = 0, 0.8, 1, above 1: the bouncier the meeting, the more motion-energy it hands back, and past e = 1 the band starts paying interest.',
        ], answer: 'survival fractions: 20%, then 64%, then 100%, then 109.09% (sticky, ball, exchange, spring) \u2014 survival tracks the gauge e' },
      ] },
    ] },
  ],
}

export const lessonMech604: Lesson = {
  id: 'pmech-direct-impact-equations',
  number: '6.4',
  title: 'General Equation for Direct Impact',
  concepts: [
    'direct impact: one rail, two pucks, velocities as signed numbers',
    'the machine: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂ plus v₂ − v₁ = e(u₁ − u₂)',
    'the census law: separation speed = e × approach speed',
    'World 6D-1: e = 1 gives 0.6667 and 4.6667 m/s, p 20 = 20, KE 44 J = 44 J',
    'the equal-mass exchange: identical pucks trade whole speeds',
    'the resting-target share: v₂′ = 2m₁u₁/(m₁ + m₂)',
    'World 6D-3: e = 0.5 walks 128 J down to 70.4 J — 57.6 J eaten',
  ],
  objectives: [
    'Set up the general machine for any direct impact — momentum bookkeeping m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂ plus the restitution census v₂ − v₁ = e(u₁ − u₂) — and say why two unknown after-speeds demand two independent equations, with the sticky case e = 0 as the one-unknown exception',
    'Solve the pair once into the boxed forms and run World 6D-1 with the dial at e = 1: the 2 kg puck at 6 m/s catching the 4 kg puck at 2 m/s lands at v₁′ = 0.6667 m/s and v₂′ = 4.6667 m/s, both audits shut (p 20 = 20 kg·m/s, KE 44 J = 44 J)',
    'Show the two elastic specials — the equal-mass exchange (World 6D-2\u2019s identical 3 kg pucks trading 5 and 1 m/s) and the resting-target share v₂′ = 2m₁u₁/(m₁ + m₂), which reads 6.4 m/s with a −1.6 m/s rebound on the 4 kg and 6 kg roster',
    'Walk World 6D-3 with the dial at e = 0.5: the 4 kg striker at 8 m/s meeting the resting 6 kg target lands at 0.8 m/s and 4.8 m/s, holds p 32 = 32 kg·m/s, and spends the energy ledger from 128 J down to 70.4 J — 57.6 J eaten',
    'Read the e-census both ways — forward to predict the separation gap as e × approach (gaps of 4, 4 and 8 m/s across the three registered rosters) and backward to recover a dial from measured gaps — and audit every solved world with it',
    'Name the traps before they cost marks: e multiplies the relative speed and never a single puck\u2019s own reading, rebounds carry minus signs, and the energy ledger closes only at e = 1',
  ],
  prerequisites: ['pmech-collision-taxonomy'],
  sources: ['ncert-class-11-keph105-106', 'openstax-up1-ch9'],
  blocks: [
    /* ---------------- 1. the door ---------------- */
    { kind: 'heading', text: 'One Rail, Two Pucks, Two Unknowns' },
    { kind: 'para', text: 'Here is a game you already know. Two marbles roll along one straight rail. The one behind is faster. It catches up. Tap — a tiny push, over in a blink. Then both roll on with NEW speeds. Could you have guessed the two new speeds before the tap? Nobody can, by staring. You need a machine. This seat builds it. The machine has two equations, and it cracks every head-on bump on a line, from a billiard break to a neutron hitting carbon. By the end, the guess will feel like plain arithmetic.' },
    { kind: 'para', text: 'The last seat sorted the bumps. Seat 6.3 gave you the taxonomy: elastic, inelastic, and the sticky end. It named a dial — e, the bounciness. It proved that momentum survives every crash. And it left a promise open: naming a bump is not solving a bump. This seat cashes the promise. One rail, two pucks, any dial from 0 to 1 — both after-speeds fall out of two lines of algebra. The ladder climbs on: seat 6.5 tips the rail into a plane, and seat 6.6 fires a neutron at an atom.' },
    { kind: 'para', text: 'A note on letters, because good notation is half the craft. Before-speeds wear u: u₁ for the striker, u₂ for the target. After-speeds wear v with a small tick: v₁′ and v₂′ — the tick only means after. Masses stay m₁ and m₂, striker first. The rail runs left to right: rightward is positive, leftward is negative. Six letters and one sign rule. That is the whole alphabet this seat needs.' },

    /* ---------------- 2. the stage ---------------- */
    { kind: 'heading', text: 'The Stage: One Rail and a Closing Gap' },
    { kind: 'para', text: 'Picture the stage before any algebra touches it. A flat rail. Two round pucks, centres exactly on the rail. Every push at the tap acts along the rail — nothing tilts, nothing spins the pair sideways. That is the one-rail gift: direction stops being an arrow and becomes a sign. Forward is plus. Backward is minus. A speed of −1.6 m/s is a real, honest answer — and this seat will print one before the end.' },
    { kind: 'callout', tone: 'definition', title: 'Direct impact (a head-on collision)', text: 'A direct impact is a collision in which the two bodies move along the same straight line both before and after the contact — their centres stay on one line of motion, so every velocity is a signed number rather than an arrow. In five-year-old words: two marbles rolling on one straight rail, one catching the other — no sideways hop, no spin, just the line. The crossed-paths case is the oblique impact that seat 6.5 opens.' },
    { kind: 'para', text: 'The picture below draws the stage twice. Read the top row first: the striker rides behind, faster, so the gap is closing. That closing rate is the approach speed, u₁ − u₂. Now the bottom row: after the tap the gap is opening. That opening rate is the separation speed, v₂′ − v₁′. Watch the gaps, not the pucks — the two gaps are about to run the whole machine.' },
    { kind: 'figure', caption: 'the direct-impact stage drawn twice: before the tap the gap between the pucks closes at the approach speed u₁ − u₂, after the tap it opens at the separation speed v₂′ − v₁′ — and the ratio of those two gaps IS the bounciness dial e.', svg: mech6DSvg(760, 300, 'The direct impact stage: before the tap two pucks on one rail close their gap at the approach speed u1 minus u2, and after the tap the gap opens at the separation speed v2 prime minus v1 prime', [
      mech6DTxt(380, 24, 'the direct-impact stage — one rail, two pucks', 13, mech6DC.tealInk),
      mech6DTxt(380, 42, 'centres on the line of motion: every velocity lives on one axis', 10, mech6DC.mid, 'middle', '400'),
      mech6DChip(56, 62, 'before', mech6DC.amber),
      mech6DLine(120, 138, 660, 138, mech6DC.sep, 2),
      mech6DCircle(200, 122, 16, mech6DC.panel, mech6DC.ink, 2),
      mech6DTxt(200, 126, 'm₁', 11, mech6DC.tealInk),
      mech6DArrow(224, 122, 296, 122, mech6DC.teal, 3),
      mech6DTxt(262, 106, 'u₁', 11, mech6DC.teal),
      mech6DCircle(440, 122, 20, mech6DC.panel, mech6DC.ink, 2),
      mech6DTxt(440, 126, 'm₂', 11, mech6DC.tealInk),
      mech6DArrow(464, 122, 502, 122, mech6DC.orange, 3),
      mech6DTxt(484, 106, 'u₂', 11, mech6DC.orange),
      mech6DLine(224, 88, 440, 88, mech6DC.red, 1.5, '5 4'),
      mech6DLine(224, 82, 224, 94, mech6DC.red, 1.5),
      mech6DLine(440, 82, 440, 94, mech6DC.red, 1.5),
      mech6DTxt(332, 74, 'the gap closes at u₁ − u₂', 10, mech6DC.red),
      mech6DChip(56, 182, 'after', mech6DC.teal),
      mech6DLine(120, 258, 660, 258, mech6DC.sep, 2),
      mech6DCircle(200, 242, 16, mech6DC.panel, mech6DC.ink, 2),
      mech6DTxt(200, 246, 'm₁', 11, mech6DC.tealInk),
      mech6DArrow(224, 242, 250, 242, mech6DC.teal, 3),
      mech6DTxt(240, 226, 'v₁′', 11, mech6DC.teal),
      mech6DCircle(440, 242, 20, mech6DC.panel, mech6DC.ink, 2),
      mech6DTxt(440, 246, 'm₂', 11, mech6DC.tealInk),
      mech6DArrow(464, 242, 536, 242, mech6DC.orange, 3),
      mech6DTxt(502, 226, 'v₂′', 11, mech6DC.orange),
      mech6DLine(224, 208, 440, 208, mech6DC.teal, 1.5, '5 4'),
      mech6DLine(224, 202, 224, 214, mech6DC.teal, 1.5),
      mech6DLine(440, 202, 440, 214, mech6DC.teal, 1.5),
      mech6DTxt(332, 194, 'the gap opens at v₂′ − v₁′', 10, mech6DC.teal),
      mech6DTxt(380, 288, 'e = the opening rate ÷ the closing rate — the dial, hiding in the gaps', 11, mech6DC.tealInk),
    ]) },
    { kind: 'para', text: 'One more look at that picture, because it hides the dial in plain sight. How wide the gap reopens depends on how bouncy the tap was. A springy tap reopens it at full rate. A dead tap barely opens it at all. The ratio of reopening to closing — separation divided by approach — is exactly the dial e from seat 6.3. The taxonomy named that dial with a dropped ball. This seat writes it as a law between two pucks.' },

    /* ---------------- 3. why one equation is not enough ---------------- */
    { kind: 'heading', text: 'Why One Equation Is Never Enough' },
    { kind: 'para', text: 'Now the counting that motivates everything. After a bump we want two numbers: v₁′ and v₂′. Two unknowns — and algebra\u2019s oldest rule says two unknowns need two independent equations. Seat 6.2\u2019s third-law argument hands you the first: momentum bookkeeping, m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂, guaranteed at every instant of the crash. But one equation holding two unknowns is a corridor with two doors — it cannot pin either speed. The sticky case cheats: at e = 0 both pucks share ONE after-speed, one unknown, one equation, done. Every other dial needs the second key.' },
    { kind: 'para', text: 'Where does the second key come from? Not from energy — and this deserves a slow sentence. The energy ledger is fussy: it closes only when the dial reads exactly 1. Reach for it and you have solved one special case, not the general bump — World 6D-3 below will lose 57.6 J through a perfectly legal tap. The honest second key is the dial itself, written as a law between the gaps. Newton wrote it as his restitution rule for direct impact, and papers still price it under that old name.' },

    /* ---------------- 4. the dial as a law ---------------- */
    { kind: 'heading', text: 'The Dial, Written as a Law' },
    { kind: 'para', text: 'Here is the law, in words first. Before the tap, the gap closes at u₁ − u₂. After the tap, it opens at v₂′ − v₁′. The dial says: the opening rate is e times the closing rate. A trampoline of a tap — e = 1 — hands back the whole gap-closing speed. A mud of a tap — e = 0 — leaves no opening at all: the pucks ride on together, the sticky case you already own. Every real material sits between trampoline and mud, and the law does not care which.' },
    { kind: 'callout', tone: 'definition', title: 'Coefficient of restitution, e', text: 'For a direct impact between two bodies, the coefficient of restitution e is the ratio of their speed of separation to their speed of approach: e = (v₂′ − v₁′)/(u₁ − u₂), a pure number between 0 and 1 for ordinary passive contacts. In five-year-old words: e is the bounciness of the tap. A trampoline tap scores e = 1 — the whole gap-closing speed comes back. A mud tap scores e = 0 — the pucks just stay together afterwards.' },
    { kind: 'callout', tone: 'theorem', title: 'The e-census law', text: 'For every direct impact, the speed at which the bodies separate after contact equals e times the speed at which they approached before contact: v₂′ − v₁′ = e(u₁ − u₂). Momentum bookkeeping holds ALWAYS. The census law holds ALWAYS. Kinetic-energy bookkeeping holds only in the special case e = 1. Read backwards, the census recovers the dial: e = separation ÷ approach.' },
    { kind: 'para', text: 'Read the census backwards and it becomes a measuring tape. Film a bump. Read off the two before-speeds and the two after-speeds. Subtract once for the approach gap. Subtract once for the separation gap. Divide. Out comes the dial — three arithmetic moves on four numbers. Every registered world below gets audited this way, and the audit catches nearly every algebra slip there is: solved speeds that fail the census mean the machine was fed wrong.' },

    /* ---------------- 5. the machine ---------------- */
    { kind: 'heading', text: 'The Machine: Two Equations, Two Unknowns' },
    { kind: 'para', text: 'Set the two keys side by side and the machine stands complete. Equation one is the ledger that never moves: momentum before equals momentum after, whatever happens at the contact. Equation two is the dial written as a census: the gap after equals e times the gap before. Neither equation knows the other exists. Neither cares what the pucks are made of or how long the tap lasted. Together they hold exactly two unknowns still — and that is the entire trick.' },
    { kind: 'para', text: 'The picture below draws the machine as two boxes feeding one solver. Box one carries the ledger. Box two carries the census. The solver underneath is the pair solved once — the same two formulas for every world in this seat, and for every head-on problem any paper can set.' },
    { kind: 'figure', caption: 'the two-equation machine: equation 1 keeps the momentum ledger (m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂) and equation 2 reads the bounciness dial (v₂ − v₁ = e(u₁ − u₂)); two equations, two unknown after-speeds, solved once below and reused on every world.', svg: mech6DSvg(760, 364, 'The two equation machine for direct impact: momentum conservation in one box, the restitution census in a second box, and the solved pair of after-speed formulas in the solver panel below', [
      mech6DTxt(380, 26, 'the two-equation machine', 14, mech6DC.tealInk),
      mech6DTxt(380, 44, 'two unknown after-speeds, two honest equations', 10, mech6DC.mid, 'middle', '400'),
      mech6DBox(50, 64, 320, 112, mech6DC.white, mech6DC.sep, 10),
      mech6DBadge(84, 94, 1, mech6DC.teal),
      mech6DTxt(226, 90, 'equation 1 — momentum', 12, mech6DC.teal, 'middle', '700'),
      mech6DTxt(210, 120, 'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂', 13, mech6DC.ink),
      mech6DTxt(210, 146, 'the ledger the tap can never change', 10, mech6DC.mid, 'middle', '400'),
      mech6DBox(390, 64, 320, 112, mech6DC.white, mech6DC.sep, 10),
      mech6DBadge(424, 94, 2, mech6DC.amber),
      mech6DTxt(566, 90, 'equation 2 — restitution', 12, mech6DC.amber, 'middle', '700'),
      mech6DTxt(550, 120, 'v₂ − v₁ = e(u₁ − u₂)', 13, mech6DC.ink),
      mech6DTxt(550, 146, 'the bounciness dial, read off the gaps', 10, mech6DC.mid, 'middle', '400'),
      mech6DArrow(210, 180, 210, 208, mech6DC.ink, 2.5),
      mech6DArrow(550, 180, 550, 208, mech6DC.ink, 2.5),
      mech6DBox(90, 214, 580, 108, mech6DC.panel, mech6DC.ink, 10),
      mech6DTxt(380, 240, 'solved once, used on every world', 12, mech6DC.tealInk, 'middle', '700'),
      mech6DTxt(380, 268, 'v₁′ = ((m₁ − e·m₂)·u₁ + (1 + e)·m₂·u₂) ÷ (m₁ + m₂)', 12, mech6DC.ink),
      mech6DTxt(380, 292, 'v₂′ = ((1 + e)·m₁·u₁ + (m₂ − e·m₁)·u₂) ÷ (m₁ + m₂)', 12, mech6DC.ink),
      mech6DTxt(380, 348, 'five slots in — m₁, m₂, u₁, u₂, e — and both after-speeds out', 10, mech6DC.mid, 'middle', '400'),
    ]) },
    { kind: 'equation', latex: 'm_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2 \\qquad \\text{and} \\qquad v_2 - v_1 = e\\,(u_1 - u_2)', note: 'the machine, whole: the ledger that never moves, and the dial written as a census — the pair every direct impact obeys.' },
    { kind: 'para', text: 'Treat the solver as a black box if you like: five slots in (m₁, m₂, u₁, u₂, e), two speeds out. But build it once, in full, so a blank memory in an exam hall costs only two minutes. The derivation is one substitution and one collection — short enough to rebuild under pressure.' },
    { kind: 'derivation', title: 'The machine, solved once for every world', statement: 'Two pucks of masses m₁ and m₂ ride one rail at before-speeds u₁ and u₂. After a direct impact with restitution e, their after-speeds v₁ and v₂ must satisfy both the momentum ledger and the restitution census. Derive both after-speeds from the pair, once, so that every world below is a substitution rather than an algebra test.', steps: [
      { label: 'Write the census as a substitution', formula: 'v_2 = v_1 + e\\,(u_1 - u_2)', explanation: 'The census law links the two unknowns: v₂ is just v₁ plus the dial\u2019s share of the approach gap. One unknown is left standing.' },
      { label: 'Substitute into momentum', formula: 'm_1 u_1 + m_2 u_2 = m_1 v_1 + m_2\\,(v_1 + e\\,(u_1 - u_2))', explanation: 'Feed the substitution to the momentum ledger; every term is now a known roster number except the single v₁.' },
      { label: 'Collect the v₁ terms', formula: 'm_1 u_1 + m_2 u_2 = (m_1 + m_2)\\,v_1 + m_2 e\\,(u_1 - u_2)', explanation: 'Gather the two v₁ pieces on one side and keep the knowns on the other — a one-line undo.' },
      { label: 'Undo for v₁', formula: 'v_1 = \\frac{(m_1 - e\\,m_2)\\,u_1 + (1 + e)\\,m_2\\,u_2}{m_1 + m_2}', explanation: 'Rearrange and read off the striker\u2019s after-speed — valid for every dial from 0 to 1 and every roster on the rail.' },
      { label: 'Swap for v₂', formula: 'v_2 = \\frac{(1 + e)\\,m_1\\,u_1 + (m_2 - e\\,m_1)\\,u_2}{m_1 + m_2}', explanation: 'The twin formula — swap every 1 with every 2 — or back-substitute through the first step; both routes hand back the target\u2019s after-speed.' },
    ], result: 'Two equations, one substitution, one collection: any direct impact is now a two-number substitution, and the audits (momentum preserved, separation = e × approach) close it.' },
    { kind: 'list', items: [
      'At e = 1 the machine returns the elastic solve — World 6D-1\u2019s 0.6667 and 4.6667 m/s, both ledgers shut (44 J = 44 J).',
      'At e = 0 it collapses to the sticky pair: one shared after-speed v = (m₁u₁ + m₂u₂)/(m₁ + m₂) — seat 6.3\u2019s maximum-loss register.',
      'At equal masses and e = 1 it trades whole speeds — the exchange World 6D-2 runs below.',
      'On a resting target at e = 1 it prints the share pair: v₂′ = 2m₁u₁/(m₁ + m₂), with the striker rebounding whenever it is lighter.',
      'The audits never change: momentum preserved on every rung, the census gap exactly e times the approach gap, energy untouched only at e = 1.',
    ] },
    { kind: 'callout', tone: 'theorem', title: 'The machine\u2019s two audits', text: 'After every solve, run both checks. Audit one, momentum: m₁v₁′ + m₂v₂′ must equal m₁u₁ + m₂u₂ — this one never fails a legal solve. Audit two, the census: v₂′ − v₁′ must equal e(u₁ − u₂) — this one catches a flipped difference or a dropped sign instantly. Two one-line audits, and the answer is safe to write down.' },
    { kind: 'para', text: 'Before the worlds, fix the ritual as a habit. Every problem in this seat — and every head-on problem on any paper — yields to the same five moves:' },
    { kind: 'list', ordered: true, items: [
      'Census the roster: the two masses, the two before-speeds with their signs, and the dial e.',
      'Write equation one, the momentum ledger, with the roster\u2019s numbers on the left.',
      'Write equation two, the census: separation gap = e × approach gap.',
      'Solve the pair — by the boxed solver or by fresh substitution — and keep every sign honest.',
      'Audit twice: momentum in against momentum out, then the separation gap against e times the approach gap.',
    ] },
    { kind: 'para', text: 'Now the worlds — three registered rosters, every number pinned by the chapter\u2019s engine. World 6D-1 dials e = 1 on unequal pucks moving the same way. World 6D-2 dials e = 1 on identical pucks. World 6D-3 turns the dial to 0.5 on a resting target and watches the joules walk away. Each world runs the same ritual, and the arithmetic closes on every one.' },

    /* ---------------- 6. World 6D-1 ---------------- */
    { kind: 'heading', text: 'World 6D-1: The Elastic Solve' },
    { kind: 'para', text: 'A 2 kg puck rides at 6 m/s. Ahead of it, the same way, a heavier 4 kg puck cruises at 2 m/s. The striker catches up. The dial reads 1 — a perfect bounce, the elastic case. Your gut may say the heavy puck can barely notice the tap. Your gut is in for a surprise: the heavy puck more than doubles its speed, and the striker is left nearly stopped. Let the machine speak.' },
    { kind: 'example', title: 'World 6D-1 — 2 kg at 6 m/s catches 4 kg at 2 m/s, with the dial at e = 1', steps: [
      'Census the roster: m₁ = 2 kg at u₁ = 6 m/s, m₂ = 4 kg at u₂ = 2 m/s, both forward, dial at e = 1.',
      'Momentum: m₁u₁ + m₂u₂ = 12 + 8 = 20 kg·m/s — the number the tap must preserve.',
      'Restitution: separation = e × approach = 1 × (6 − 2) = 4 m/s.',
      'Now, the solver: v₁′ = ((2 − 1·4)·6 + 2·4·2)/6 = (−12 + 16)/6 = 0.6667 m/s, and v₂′ = (2·2·6 + (4 − 1·2)·2)/6 = 28/6 = 4.6667 m/s.',
      'So, audit one: p after = 1.3333 + 18.6667 = 20 kg·m/s ✓; audit two: separation 4.6667 − 0.6667 = 4 m/s ✓.',
      'Hence, the elastic ledger also shuts: KE after = 0.4444 + 43.5556 = 44 J — the light puck is overtaken and passed by its own target.',
    ], answer: 'v₁′ = 0.6667 m/s, v₂′ = 4.6667 m/s (p 20 = 20 kg·m/s; KE 44 J = 44 J)' },
    { kind: 'figure', caption: 'World 6D-1 drawn to scale at 14 px per m/s: before, the 2 kg puck carries 6 m/s and the 4 kg puck 2 m/s; after the elastic tap, 0.6667 m/s and 4.6667 m/s — the striker is left crawling while the target speeds past, momentum holding 20 = 20 kg·m/s and energy holding 44 J = 44 J.', svg: mech6DSvg(760, 380, 'World 6D-1: a 2 kilogram puck at 6 metres per second catches a 4 kilogram puck at 2 metres per second; after the elastic tap the speeds are 0.6667 and 4.6667 metres per second, with the momentum ledger reading 20 equals 20 and the energy ledger 44 equals 44 joules', [
      mech6DTxt(380, 24, 'World 6D-1: the elastic solve (e = 1)', 13, mech6DC.tealInk),
      mech6DTxt(380, 42, 'the 2 kg striker at 6 m/s catches the 4 kg puck at 2 m/s — arrows to scale, 14 px per m/s', 10, mech6DC.mid, 'middle', '400'),
      mech6DChip(48, 58, 'before', mech6DC.amber),
      mech6DArrow(148, 100, 232, 100, mech6DC.teal, 3),
      mech6DTxt(190, 88, 'u₁ = 6 m/s', 11, mech6DC.teal),
      mech6DCircle(130, 126, 15, mech6DC.panel, mech6DC.ink, 2),
      mech6DTxt(130, 130, '2 kg', 11, mech6DC.tealInk),
      mech6DArrow(321, 100, 349, 100, mech6DC.orange, 3),
      mech6DTxt(345, 88, 'u₂ = 2 m/s', 11, mech6DC.orange),
      mech6DCircle(300, 126, 19, mech6DC.panel, mech6DC.ink, 2),
      mech6DTxt(300, 130, '4 kg', 11, mech6DC.tealInk),
      mech6DLine(60, 143, 430, 143, mech6DC.sep, 2),
      mech6DChip(48, 198, 'after', mech6DC.teal),
      mech6DArrow(148, 240, 157, 240, mech6DC.teal, 3),
      mech6DTxt(196, 228, 'v₁′ = 0.6667 m/s', 11, mech6DC.teal),
      mech6DCircle(130, 266, 15, mech6DC.panel, mech6DC.ink, 2),
      mech6DTxt(130, 270, '2 kg', 11, mech6DC.tealInk),
      mech6DArrow(321, 240, 386, 240, mech6DC.orange, 3),
      mech6DTxt(372, 228, 'v₂′ = 4.6667 m/s', 11, mech6DC.orange),
      mech6DCircle(300, 266, 19, mech6DC.panel, mech6DC.ink, 2),
      mech6DTxt(300, 270, '4 kg', 11, mech6DC.tealInk),
      mech6DLine(60, 283, 430, 283, mech6DC.sep, 2),
      mech6DTxt(245, 322, 'census: approach 4 m/s → separation 4 m/s (e = 1)', 11, mech6DC.red),
      mech6DTxt(245, 356, 'the light puck is overtaken and passed by its own target', 10, mech6DC.mid, 'middle', '400'),
      mech6DBox(450, 58, 280, 296, mech6DC.white, mech6DC.sep, 10),
      mech6DTxt(590, 84, 'the two ledgers', 12, mech6DC.tealInk),
      mech6DTxt(470, 112, 'momentum before', 10, mech6DC.mid, 'start', '400'),
      mech6DTxt(710, 112, '20 kg·m/s', 11, mech6DC.ink, 'end'),
      mech6DTxt(470, 134, 'momentum after', 10, mech6DC.mid, 'start', '400'),
      mech6DTxt(710, 134, '20 kg·m/s', 11, mech6DC.ink, 'end'),
      mech6DTxt(590, 156, 'held — the tap\u2019s law', 10, mech6DC.teal, 'middle', '400'),
      mech6DLine(470, 172, 710, 172, mech6DC.sep, 1.5),
      mech6DTxt(470, 196, 'KE before', 10, mech6DC.mid, 'start', '400'),
      mech6DTxt(710, 196, '44 J', 11, mech6DC.ink, 'end'),
      mech6DTxt(470, 218, 'KE after', 10, mech6DC.mid, 'start', '400'),
      mech6DTxt(710, 218, '44 J', 11, mech6DC.ink, 'end'),
      mech6DTxt(590, 240, 'held — the e = 1 exception', 10, mech6DC.teal, 'middle', '400'),
      mech6DLine(470, 256, 710, 256, mech6DC.sep, 1.5),
      mech6DTxt(590, 280, 'v₁′ = 0.6667 m/s, v₂′ = 4.6667 m/s', 11, mech6DC.tealInk),
      mech6DTxt(590, 302, 'KE split after: 0.4444 J + 43.5556 J', 10, mech6DC.mid, 'middle', '400'),
      mech6DTxt(590, 326, 'momentum split: 1.3333 + 18.6667', 10, mech6DC.mid, 'middle', '400'),
    ]) },
    { kind: 'para', text: 'The picture draws every arrow to scale, fourteen pixels to the m/s, with the ledgers beside it. The striker\u2019s 84-pixel arrow for 6 m/s shrinks to a 9-pixel stub for 0.6667 m/s. The target\u2019s 28-pixel arrow grows to 65 pixels for 4.6667 m/s — more than double the cruise, carrying 43.5556 J of the pair\u2019s 44 J. Both ledgers shut: 20 = 20 on momentum, 44 = 44 on energy. That second equality is the elastic signature. No other dial closes it.' },
    { kind: 'para', text: 'One elastic treat before the next world, borrowed from seat 6.2\u2019s diplomat. The pair\u2019s centre of mass rides at v_cm = 20/6 = 3.3333 m/s — one speed no internal tap can change. Elastic taps have a mirror habit around that diplomat: each after-speed is 2 × 3.3333 minus that puck\u2019s own before-speed. Check both: 6.6667 − 6 = 0.6667 ✓, 6.6667 − 2 = 4.6667 ✓. The L5 exercises build the whole mirror.' },

    /* ---------------- 7. World 6D-2 ---------------- */
    { kind: 'heading', text: 'World 6D-2: The Equal-Mass Exchange' },
    { kind: 'para', text: 'Now make the pucks identical — both 3 kg — and keep the dial at 1. The striker flies at 5 m/s; the target potters at 1 m/s. The machine collapses into the prettiest line in mechanics: identical pucks simply trade velocities. The striker ambles on at 1 m/s; the target flies off at 5 m/s. You have seen the trick on real tables — the clean billiard hit, where the cue ball stops dead and the object ball takes the whole speed. Newton\u2019s cradle is the same trade on a string of identical spheres.' },
    { kind: 'example', title: 'World 6D-2 — both 3 kg, at 5 m/s and 1 m/s, with the dial at e = 1', steps: [
      'Census the roster: m₁ = m₂ = 3 kg, u₁ = 5 m/s, u₂ = 1 m/s, dial at e = 1.',
      'Momentum: 15 + 3 = 18 kg·m/s; restitution: separation = 1 × (5 − 1) = 4 m/s.',
      'Now, the solver on identical masses: v₁′ = ((3 − 3)·5 + 2·3·1)/6 = 6/6 = 1 m/s, and v₂′ = (2·3·5 + (3 − 3)·1)/6 = 30/6 = 5 m/s.',
      'So, the trade: v₁′ = u₂ and v₂′ = u₁ — the pucks exchange velocities whole.',
      'Hence, audits: p = 3 × 1 + 3 × 5 = 18 kg·m/s ✓; census 5 − 1 = 4 m/s ✓; KE = 1.5 + 37.5 = 39 J, the same 39 J it began with ✓.',
    ], answer: 'v₁′ = 1 m/s, v₂′ = 5 m/s — a whole exchange (p 18 = 18 kg·m/s; KE 39 J = 39 J)' },
    { kind: 'figure', caption: 'the equal-mass exchange of World 6D-2, drawn to scale at 14 px per m/s: two identical 3 kg pucks at 5 m/s and 1 m/s simply trade speeds — after the elastic tap the striker ambles on at 1 m/s while the target carries 5 m/s away, Newton\u2019s cradle on one rail.', svg: mech6DSvg(760, 330, 'World 6D-2: two identical 3 kilogram pucks at 5 and 1 metres per second trade whole speeds in an elastic tap — after the collision the striker moves at 1 metre per second and the target at 5 metres per second', [
      mech6DTxt(380, 24, 'World 6D-2: the equal-mass exchange (e = 1)', 13, mech6DC.tealInk),
      mech6DTxt(380, 42, 'both 3 kg — the 5 m/s striker trades whole speeds with the 1 m/s target, 14 px per m/s', 10, mech6DC.mid, 'middle', '400'),
      mech6DChip(48, 56, 'before', mech6DC.amber),
      mech6DCircle(140, 122, 17, mech6DC.panel, mech6DC.ink, 2),
      mech6DTxt(140, 126, '3 kg', 11, mech6DC.tealInk),
      mech6DArrow(160, 96, 230, 96, mech6DC.teal, 3),
      mech6DTxt(195, 84, '5 m/s', 11, mech6DC.teal),
      mech6DCircle(330, 122, 17, mech6DC.panel, mech6DC.ink, 2),
      mech6DTxt(330, 126, '3 kg', 11, mech6DC.tealInk),
      mech6DArrow(350, 96, 364, 96, mech6DC.orange, 3),
      mech6DTxt(396, 84, '1 m/s', 11, mech6DC.orange),
      mech6DLine(60, 141, 430, 141, mech6DC.sep, 2),
      mech6DChip(48, 196, 'after', mech6DC.teal),
      mech6DCircle(140, 262, 17, mech6DC.panel, mech6DC.ink, 2),
      mech6DTxt(140, 266, '3 kg', 11, mech6DC.tealInk),
      mech6DArrow(160, 236, 174, 236, mech6DC.teal, 3),
      mech6DTxt(206, 224, '1 m/s', 11, mech6DC.teal),
      mech6DCircle(330, 262, 17, mech6DC.panel, mech6DC.ink, 2),
      mech6DTxt(330, 266, '3 kg', 11, mech6DC.tealInk),
      mech6DArrow(350, 236, 420, 236, mech6DC.orange, 3),
      mech6DTxt(385, 224, '5 m/s', 11, mech6DC.orange),
      mech6DLine(60, 281, 430, 281, mech6DC.sep, 2),
      mech6DTxt(245, 314, 'census: approach 4 m/s → separation 4 m/s (e = 1)', 11, mech6DC.red),
      mech6DBox(470, 56, 260, 202, mech6DC.white, mech6DC.sep, 10),
      mech6DTxt(600, 82, 'why identical pucks trade', 12, mech6DC.tealInk),
      mech6DTxt(600, 106, 'm₁ = m₂ collapses the machine:', 10, mech6DC.mid, 'middle', '400'),
      mech6DTxt(600, 130, 'v₁′ = u₂ = 1 m/s', 12, mech6DC.ink),
      mech6DTxt(600, 154, 'v₂′ = u₁ = 5 m/s', 12, mech6DC.ink),
      mech6DTxt(600, 180, 'p: 18 = 18 kg·m/s', 11, mech6DC.teal),
      mech6DTxt(600, 202, 'KE: 39 J = 39 J', 11, mech6DC.teal),
      mech6DTxt(600, 228, 'Newton\u2019s cradle, one rail', 10, mech6DC.amber, 'middle', '400'),
    ]) },
    { kind: 'para', text: 'Why does the machine collapse so cleanly? Write m₁ = m₂ = m into the solver and the masses cancel everywhere. What survives is v₁′ = ((1 − e)u₁ + (1 + e)u₂)/2 and its twin. At e = 1 that is v₁′ = u₂ and v₂′ = u₁ — the whole exchange. At e = 0 it is the mean speed (u₁ + u₂)/2 = 3 m/s, the sticky end. The dial slides an identical pair between trade and mean, and the L6 exercise proves the whole slide in one substitution.' },

    /* ---------------- 8. the elastic specials ---------------- */
    { kind: 'heading', text: 'The Elastic Special Cases' },
    { kind: 'para', text: 'Two elastic special cases earn their own boxes, because papers love them. First, the exchange: identical pucks at e = 1 trade whole speeds — World 6D-2 just showed it. Second, the resting target: a striker of mass m₁ at u₁ into a still target of mass m₂. Pin u₂ = 0 and e = 1 in the solver and it prints the share pair — the target leaves at v₂′ = 2m₁u₁/(m₁ + m₂), the striker at v₁′ = (m₁ − m₂)u₁/(m₁ + m₂). Stare at that second formula: whenever the striker is the LIGHTER body, its after-speed comes out negative. It bounces back.' },
    { kind: 'callout', tone: 'theorem', title: 'The two elastic specials', text: 'For e = 1: identical masses exchange velocities (v₁′ = u₂, v₂′ = u₁); and a resting target takes the share v₂′ = 2m₁u₁/(m₁ + m₂) while the striker takes v₁′ = (m₁ − m₂)u₁/(m₁ + m₂) — zero when the masses match, negative (a rebound) when the striker is lighter. Both are the machine with slots pinned, not new physics.' },
    { kind: 'example', title: 'The elastic share — World 6D-3\u2019s roster with the dial pushed to e = 1', steps: [
      'Keep the roster — a 4 kg striker at 8 m/s into a resting 6 kg target — but dial e all the way up to 1.',
      'The share pair: v₂′ = 2m₁u₁/(m₁ + m₂) = 2 × 4 × 8/10 = 6.4 m/s for the target, and v₁′ = (m₁ − m₂)u₁/(m₁ + m₂) = (4 − 6) × 8/10 = −1.6 m/s for the striker.',
      'So, the minus sign is the rebound: the lighter striker comes BACK at 1.6 m/s while the target takes 6.4 m/s forward.',
      'Hence, audits: p = 4 × (−1.6) + 6 × 6.4 = 32 kg·m/s ✓; separation 6.4 − (−1.6) = 8 m/s = 1 × 8 ✓; KE = 5.12 + 122.88 = 128 J, untouched ✓.',
    ], answer: 'v₁′ = −1.6 m/s (rebounds), v₂′ = 6.4 m/s — the elastic share 2m₁u₁/(m₁ + m₂)' },
    { kind: 'para', text: 'That rebound deserves a slow look, because minus signs are where marks go to die. Same roster as World 6D-3 — a 4 kg striker at 8 m/s, a 6 kg target at rest — with the dial pushed to 1. The share hands the target 6.4 m/s, and the striker comes BACK at 1.6 m/s. The battery re-runs this world at L3 with its own picture, and seat 6.6 leans on the same share when a neutron meets an atom.' },

    /* ---------------- 9. World 6D-3 ---------------- */
    { kind: 'heading', text: 'World 6D-3: The Rest-Target e-Walk' },
    { kind: 'para', text: 'The last registered world is the richest. A 4 kg puck at 8 m/s meets a 6 kg puck sitting perfectly still. The dial reads 0.5 — a half-bounce, the honest middle of the taxonomy. This is the general case the machine was born for: not springy, not sticky, just a real material\u2019s tap. Momentum will hold. Energy will not — and watching BOTH ledgers in one run is the whole point.' },
    { kind: 'example', title: 'World 6D-3 — 4 kg at 8 m/s meets 6 kg at rest, with the dial at e = 0.5', steps: [
      'Census the roster: m₁ = 4 kg at u₁ = 8 m/s, m₂ = 6 kg at u₂ = 0, dial at e = 0.5.',
      'Momentum: 32 kg·m/s, all of it the striker\u2019s; restitution: separation = 0.5 × (8 − 0) = 4 m/s.',
      'Now, the solver: v₁′ = ((4 − 0.5·6)·8 + 1.5·6·0)/10 = 8/10 = 0.8 m/s, and v₂′ = (1.5·4·8 + (6 − 0.5·4)·0)/10 = 48/10 = 4.8 m/s.',
      'So, audit one: p = 4 × 0.8 + 6 × 4.8 = 3.2 + 28.8 = 32 kg·m/s ✓; audit two: separation 4.8 − 0.8 = 4 m/s = 0.5 × 8 ✓.',
      'Now, the energy ledger: KE before = ½ × 4 × 64 = 128 J; KE after = ½ × 4 × 0.64 + ½ × 6 × 23.04 = 1.28 + 69.12 = 70.4 J.',
      'Hence, the half-bounce eats 128 − 70.4 = 57.6 J — 45 percent of the striker\u2019s account — and the striker crawls on at 0.8 m/s while the target walks away at 4.8 m/s.',
    ], answer: 'v₁′ = 0.8 m/s, v₂′ = 4.8 m/s (p 32 = 32 kg·m/s; KE 128 J → 70.4 J, 57.6 J lost)' },
    { kind: 'figure', caption: 'World 6D-3\u2019s two ledgers drawn to scale — speeds at 10 px per m/s, joules at 1.25 px per J: the 8 m/s approach splits into 0.8 m/s and 4.8 m/s, the energy bar falls from 128 J to 70.4 J with the 57.6 J wedge bitten off, while the momentum strip reads 32 = 32 kg·m/s and never blinks.', svg: mech6DSvg(760, 390, 'World 6D-3: a 4 kilogram puck at 8 metres per second meets a 6 kilogram puck at rest with e equal to 0.5; the after speeds are 0.8 and 4.8 metres per second, the energy bars fall from 128 joules to 70.4 joules with a 57.6 joule wedge lost, and momentum holds at 32 equals 32 kilogram metres per second', [
      mech6DTxt(380, 24, 'World 6D-3: the rest-target e-walk (e = 0.5)', 13, mech6DC.tealInk),
      mech6DTxt(380, 42, 'the 4 kg striker at 8 m/s meets the 6 kg puck at rest — speeds at 10 px per m/s, joules at 1.25 px per J', 10, mech6DC.mid, 'middle', '400'),
      mech6DChip(44, 58, 'before', mech6DC.amber),
      mech6DCircle(120, 112, 18, mech6DC.panel, mech6DC.ink, 2),
      mech6DTxt(120, 116, '4 kg', 11, mech6DC.tealInk),
      mech6DArrow(140, 86, 220, 86, mech6DC.teal, 3),
      mech6DTxt(180, 74, '8 m/s', 11, mech6DC.teal),
      mech6DCircle(300, 112, 21, mech6DC.panel, mech6DC.ink, 2),
      mech6DTxt(300, 116, '6 kg', 11, mech6DC.tealInk),
      mech6DTxt(300, 86, 'at rest', 10, mech6DC.mid),
      mech6DLine(60, 133, 400, 133, mech6DC.sep, 2),
      mech6DChip(44, 188, 'after', mech6DC.teal),
      mech6DCircle(120, 242, 18, mech6DC.panel, mech6DC.ink, 2),
      mech6DTxt(120, 246, '4 kg', 11, mech6DC.tealInk),
      mech6DArrow(140, 216, 148, 216, mech6DC.teal, 3),
      mech6DTxt(188, 204, 'v₁′ = 0.8 m/s', 11, mech6DC.teal),
      mech6DCircle(300, 242, 21, mech6DC.panel, mech6DC.ink, 2),
      mech6DTxt(300, 246, '6 kg', 11, mech6DC.tealInk),
      mech6DArrow(323, 216, 371, 216, mech6DC.orange, 3),
      mech6DTxt(347, 204, 'v₂′ = 4.8 m/s', 11, mech6DC.orange),
      mech6DLine(60, 263, 400, 263, mech6DC.sep, 2),
      mech6DTxt(220, 296, 'census: approach 8 m/s → separation 4 m/s (e = 0.5)', 11, mech6DC.red),
      mech6DTxt(220, 330, 'p: 32 kg·m/s before = 32 kg·m/s after', 11, mech6DC.tealInk),
      mech6DBox(420, 58, 310, 300, mech6DC.white, mech6DC.sep, 10),
      mech6DTxt(575, 84, 'the energy ledger', 12, mech6DC.tealInk),
      mech6DBox(460, 170, 60, 160, mech6DC.teal, mech6DC.tealInk, 4),
      mech6DTxt(490, 160, '128 J', 12, mech6DC.tealInk),
      mech6DTxt(490, 348, 'before', 10, mech6DC.mid, 'middle', '400'),
      mech6DBox(560, 242, 60, 88, mech6DC.amber, mech6DC.tealInk, 4),
      mech6DTxt(590, 232, '70.4 J', 12, mech6DC.tealInk),
      mech6DTxt(590, 348, 'after', 10, mech6DC.mid, 'middle', '400'),
      mech6DBox(664, 258, 40, 72, mech6DC.red, mech6DC.red, 4),
      mech6DTxt(684, 248, '57.6 J', 11, mech6DC.red),
      mech6DTxt(684, 348, 'lost', 10, mech6DC.red, 'middle', '400'),
      mech6DLine(560, 170, 712, 170, mech6DC.red, 1.5, '5 4'),
      mech6DTxt(636, 160, '70.4 + 57.6 = 128', 10, mech6DC.red),
      mech6DTxt(575, 376, 'joules to scale: 1.25 px per J', 10, mech6DC.mid, 'middle', '400'),
    ]) },
    { kind: 'para', text: 'The picture\u2019s bars are drawn to the joule: 1.25 pixels per J, no rounding. The striker\u2019s 128 J account falls to a 70.4 J bar, the red wedge of 57.6 J is exactly the piece bitten off, and the dashed line shows 70.4 + 57.6 stacking back to 128. Underneath, the momentum strip reads 32 = 32 and does not blink. Hold that contrast: the tap may spend energy freely, and it may never spend momentum at all.' },
    { kind: 'callout', tone: 'insight', title: 'Where the 57.6 J went', text: 'The eaten joules are not destroyed — seat 5.6\u2019s universal ledger forbids that. They leave as heat at the contact, a small clatter of sound, and the work of denting the pair. The dial prices the meal in advance: with the pair\u2019s reduced mass μ = m₁m₂/(m₁ + m₂) = 2.4 kg, the tap\u2019s bargaining budget is ½ × 2.4 × 8² = 76.8 J, and the tap eats (1 − e²) of it — at e = 0.5, 0.75 × 76.8 = 57.6 J, the registered loss to the decimal.' },
    { kind: 'para', text: 'Slide the dial and the bill slides with it: 0 J eaten at e = 1, 57.6 J at e = 0.5, the full 76.8 J at the sticky end. The L4 and L5 exercises walk that ladder rung by rung. Notice what the ladder says: the dial does not choose WHETHER energy leaves the motion, only HOW MUCH. The trampoline wastes nothing, the mud wastes the maximum, and every real material signs up somewhere between.' },

    /* ---------------- 10. the census sweep ---------------- */
    { kind: 'heading', text: 'The Census Closes Every World' },
    { kind: 'para', text: 'Before the checkpoint, one last audit sweep. The census promised separation = e × approach; run it on all three worlds. World 6D-1: approach 6 − 2 = 4 m/s, separation 4.6667 − 0.6667 = 4 m/s, dial 1. World 6D-2: approach 5 − 1 = 4 m/s, separation 5 − 1 = 4 m/s, dial 1. World 6D-3: approach 8 − 0 = 8 m/s, separation 4.8 − 0.8 = 4 m/s, dial 0.5. Three worlds, two dials, one law, zero exceptions — the picture gathers the sweep into one table of arrows.' },
    { kind: 'figure', caption: 'the e-census across all three registered worlds, arrows drawn to scale at 10 px per m/s: World 6D-1 closes 4 m/s of approach into 4 m/s of separation (e = 1), World 6D-2 does the same 4 into 4 (e = 1), and World 6D-3 halves 8 m/s of approach into 4 m/s of separation (e = 0.5) — separation = e × approach, every time.', svg: mech6DSvg(760, 286, 'The e census across three worlds: World 6D-1 turns 4 metres per second of approach into 4 of separation, World 6D-2 does the same, and World 6D-3 turns 8 metres per second of approach into 4 of separation at e equal to 0.5', [
      mech6DTxt(380, 24, 'the e-census on all three worlds', 14, mech6DC.tealInk),
      mech6DTxt(380, 42, 'separation speed = e × approach speed — the dial\u2019s law, read on the registered roster', 10, mech6DC.mid, 'middle', '400'),
      mech6DTxt(170, 68, 'approach', 10, mech6DC.red, 'middle', '700'),
      mech6DTxt(255, 68, 'the dial', 10, mech6DC.mid, 'middle', '700'),
      mech6DTxt(330, 68, 'separation', 10, mech6DC.teal, 'middle', '700'),
      mech6DTxt(520, 68, 'the verdict', 10, mech6DC.mid, 'middle', '700'),
      mech6DChip(46, 91, '6D-1', mech6DC.ink),
      mech6DArrow(130, 102, 170, 102, mech6DC.red, 3.5),
      mech6DTxt(150, 88, '4 m/s', 10, mech6DC.red),
      mech6DTxt(255, 102, '× e = 1', 11, mech6DC.ink),
      mech6DArrow(300, 102, 340, 102, mech6DC.teal, 3.5),
      mech6DTxt(320, 88, '4 m/s', 10, mech6DC.teal),
      mech6DTxt(380, 102, 'elastic — the gap reopens whole', 10, mech6DC.mid, 'start', '400'),
      mech6DLine(46, 132, 714, 132, mech6DC.sep, 1),
      mech6DChip(46, 151, '6D-2', mech6DC.ink),
      mech6DArrow(130, 162, 170, 162, mech6DC.red, 3.5),
      mech6DTxt(150, 148, '4 m/s', 10, mech6DC.red),
      mech6DTxt(255, 162, '× e = 1', 11, mech6DC.ink),
      mech6DArrow(300, 162, 340, 162, mech6DC.teal, 3.5),
      mech6DTxt(320, 148, '4 m/s', 10, mech6DC.teal),
      mech6DTxt(380, 162, 'identical pucks trade whole speeds', 10, mech6DC.mid, 'start', '400'),
      mech6DLine(46, 192, 714, 192, mech6DC.sep, 1),
      mech6DChip(46, 211, '6D-3', mech6DC.amber),
      mech6DArrow(130, 222, 210, 222, mech6DC.red, 3.5),
      mech6DTxt(170, 208, '8 m/s', 10, mech6DC.red),
      mech6DTxt(255, 222, '× e = 0.5', 11, mech6DC.ink),
      mech6DArrow(300, 222, 340, 222, mech6DC.teal, 3.5),
      mech6DTxt(320, 208, '4 m/s', 10, mech6DC.teal),
      mech6DTxt(380, 222, 'the half-bounce halves the gap', 10, mech6DC.mid, 'start', '400'),
      mech6DTxt(380, 264, 'measure the two gaps, divide — the dial reads itself off any filmed bump', 11, mech6DC.tealInk),
    ]) },
    { kind: 'para', text: 'Learn to read that picture the way an examiner does. The approach column is fixed by the roster. The separation column is what the machine produced. The dial column is the only free parameter. Any two columns determine the third — which is why a filmed collision recovers a dial, and a stated dial predicts a separation. The law runs both ways, and so does every question built on it.' },
    { kind: 'table', caption: 'the three registered worlds, one machine: every number pinned by the chapter\u2019s engine, every audit closing', head: ['world', 'roster (before the tap)', 'dial e', 'after the tap', 'momentum audit', 'energy audit'], rows: [
      ['6D-1', '2 kg at 6 m/s meets 4 kg at 2 m/s', '1', '0.6667 m/s and 4.6667 m/s', '20 = 20 kg·m/s', '44 J = 44 J'],
      ['6D-2', 'both 3 kg, at 5 m/s and 1 m/s', '1', '1 m/s and 5 m/s (a whole exchange)', '18 = 18 kg·m/s', '39 J = 39 J'],
      ['6D-3', '4 kg at 8 m/s meets 6 kg at rest', '0.5', '0.8 m/s and 4.8 m/s', '32 = 32 kg·m/s', '128 J → 70.4 J (57.6 J lost)'],
    ] },

    /* ---------------- 11. traps and papers ---------------- */
    { kind: 'heading', text: 'The Traps That Cost Marks' },
    { kind: 'para', text: 'The machine is small, so the danger is never difficulty — it is discipline. Each trap below has eaten real marks in real papers. Read them twice, then check your habits against the list before the quiz. The good news: every trap dies by the same two audits this seat has run after every world.' },
    { kind: 'callout', tone: 'warn', title: 'The five traps', text: 'Trap one: multiplying e by a SPEED. The census multiplies the relative speed — the gap — never either puck\u2019s own reading. Trap two: flipping a difference. The approach gap is u₁ − u₂, the separation gap is v₂′ − v₁′; either upside down flips the census. Trap three: dropping a rebound\u2019s minus sign. A back-moving puck carries a negative velocity — −1.6 m/s is a different world from 1.6 m/s. Trap four: assuming the energy ledger holds. It closes only at e = 1; World 6D-3 legally lost 57.6 J. Trap five: running the full machine on a sticky pair — at e = 0 momentum alone finishes the job.' },
    { kind: 'heading', text: 'How the Papers Ask It' },
    { kind: 'para', text: 'The machine carries a long examination pedigree. The NCERT register builds its elastic solve inside the collisions section of the work-energy chapter, for a striker on a resting target. OpenStax walks the same one-dimensional arc — momentum first, energy as the elastic exception. The classical name, Newton\u2019s restitution rule for direct impact, is the register the competitive papers price. All three families ask the same four shapes, and the machine answers all four.' },
    { kind: 'callout', tone: 'exam', title: 'The four shapes, one machine', text: 'Shape one, forward: given masses, before-speeds and e, find both after-speeds — the ritual, the solver, the two audits. Shape two, backward: given the after-speeds, recover e from the census. Shape three, the rebound: a negative v₁′ is an answer, not an error — state it as a speed AND a direction. Shape four, the special pins: equal masses trade at e = 1, a resting target takes 2m₁u₁/(m₁ + m₂), a sticky pair shares one speed. State both audits in the same breath — two one-line checks that catch almost every slip a marker is paid to find.' },

    /* ---------------- 12. terms, formulas, close ---------------- */
    { kind: 'terms', items: [
      { term: 'direct impact', def: 'a collision in which both bodies move along one straight line before and after — centres on the line of motion, velocities as signed numbers, the head-on case' },
      { term: 'approach speed', def: 'the rate the gap closes before contact: u₁ − u₂, the striker\u2019s speed minus the target\u2019s, both read along the rail' },
      { term: 'separation speed', def: 'the rate the gap opens after contact: v₂′ − v₁′, always read in the same order — the second puck minus the first' },
      { term: 'coefficient of restitution', def: 'the bounciness dial e: separation speed divided by approach speed, from 0 (the dead thud) to 1 (the perfect bounce)' },
      { term: 'the machine', def: 'the momentum ledger plus the restitution census — two equations, two unknown after-speeds, solved once into the boxed pair' },
      { term: 'the equal-mass exchange', def: 'identical pucks at e = 1 trade whole speeds — v₁′ = u₂ and v₂′ = u₁, the billiard trick and Newton\u2019s cradle in one line' },
      { term: 'the elastic share', def: 'a resting target\u2019s take at e = 1: v₂′ = 2m₁u₁/(m₁ + m₂), with the striker rebounding whenever it is the lighter body' },
      { term: 'the loss dial', def: 'the joules any tap eats, priced in advance: ½μ(u₁ − u₂)²(1 − e²), where μ = m₁m₂/(m₁ + m₂) is the pair\u2019s reduced mass' },
    ] },
    { kind: 'formula', name: 'momentum bookkeeping (direct impact)', latex: 'm_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2', note: 'the ledger every tap keeps, whatever the dial reads — Newton\u2019s third law wrote it.' },
    { kind: 'formula', name: 'the restitution census', latex: 'v_2 - v_1 = e\\,(u_1 - u_2)', note: 'the dial\u2019s law: separation speed = e × approach speed; e = 1 elastic, e = 0 sticky.' },
    { kind: 'formula', name: 'the machine, solved (striker)', latex: 'v_1 = \\frac{(m_1 - e\\,m_2)\\,u_1 + (1 + e)\\,m_2\\,u_2}{m_1 + m_2}', note: 'feed it the roster and the dial, and the striker\u2019s after-speed comes back.' },
    { kind: 'formula', name: 'the machine, solved (target)', latex: 'v_2 = \\frac{(1 + e)\\,m_1\\,u_1 + (m_2 - e\\,m_1)\\,u_2}{m_1 + m_2}', note: 'the twin read for the second puck — swap every 1 with every 2.' },
    { kind: 'formula', name: 'the elastic share (target at rest)', latex: 'v_2 = \\frac{2 m_1 u_1}{m_1 + m_2}', note: 'the resting target\u2019s elastic take; the striker rebounds at (m₁ − m₂)u₁/(m₁ + m₂) when it is the lighter one.' },
    { kind: 'para', text: 'Five checkpoint reads below, then six grades of practice. The exercises run the registered rosters forwards, backwards and sideways — the machine\u2019s own numbers, never new ones. If a step feels like memory, rebuild it: the census is two subtractions, the ledger is one sum, and the derivation is one substitution long. Seat 6.5 will need every piece of this on a tilted plane.' },

    /* ---------------- 13. quiz ---------------- */
    { kind: 'quiz', title: 'Checkpoint — the machine\u2019s five reads', items: [
      { q: 'What pair of equations makes the general machine for a direct impact?', options: ['Momentum bookkeeping m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂ plus the restitution census v₂ − v₁ = e(u₁ − u₂)', 'Momentum bookkeeping plus kinetic-energy conservation — both ledgers always hold', 'Newton\u2019s second law plus the friction law, run through the contact time', 'The restitution census plus the work-energy theorem, with impulse as the tie-breaker'], answer: 0, explain: 'Two equations, because a direct impact hides two unknown after-speeds. Momentum is always one — the third law guarantees it even mid-crash. The restitution census is the second, carrying the dial from 1 (perfect bounce) down to 0 (dead thud). Kinetic energy is NOT a member of the machine: its ledger holds only at e = 1, which is why options B and D fail.' },
      { q: 'World 6D-1: the 2 kg puck at 6 m/s catches the 4 kg puck at 2 m/s, elastic (e = 1). The after-speeds are', options: ['both 3.3333 m/s — the mean speed this roster always takes', '0.6667 m/s and 2.6667 m/s — the light puck keeps a third of the momentum', '0.6667 m/s and 4.6667 m/s — the machine\u2019s elastic solve', '2 m/s and 4 m/s — the e = 0.5 walk on the same roster'], answer: 2, explain: 'The machine returns v₁′ = 0.6667 m/s and v₂′ = 4.6667 m/s, and both audits shut: p 20 = 20 kg·m/s and KE 44 J = 44 J. Option A is the e = 0 sticky mean, not the elastic solve. Option B breaks momentum (2 × 0.6667 + 4 × 2.6667 = 12, not 20). Option D is the same roster at e = 0.5 — a real answer to a different dial.' },
      { q: 'World 6D-3: the 4 kg puck at 8 m/s strikes the 6 kg puck at rest with e = 0.5. The kinetic-energy ledger reads', options: ['128 J before, 128 J after — momentum\u2019s twin guarantee', '128 J before, 51.2 J after — the dead-thud ceiling', '128 J before, 70.4 J after — 57.6 J eaten by the tap', '70.4 J before, 128 J after — the tap creates energy'], answer: 2, explain: 'The machine reads v₁′ = 0.8 m/s and v₂′ = 4.8 m/s, so KE after = ½ × 4 × 0.8² + ½ × 6 × 4.8² = 1.28 + 69.12 = 70.4 J, a loss of 57.6 J. Option A promotes the momentum guarantee to energy — only e = 1 keeps the joules. Option B is the e = 0 sticky ceiling (51.2 J). Option D points the arrow backwards: a passive tap never creates energy.' },
      { q: 'Two identical 3 kg pucks meet head-on elastically at 5 m/s and 1 m/s (World 6D-2). Afterwards', options: ['both move at 3 m/s, the mean of the two before-speeds', 'the fast puck stops dead and the slow one stays put', 'they rebound at 5 m/s and 1 m/s, each reversing its own speed', 'they exchange: the striker leaves at 1 m/s, the target at 5 m/s'], answer: 3, explain: 'Equal masses with e = 1 swap velocities — the solved pair collapses to v₁′ = u₂ = 1 m/s and v₂′ = u₁ = 5 m/s, the billiard trick. Option A is the e = 0 sticky mean on the same roster. Option B closes neither ledger. Option C keeps the separation gap but flips the momentum from 18 to −18 kg·m/s — the one ledger no tap can touch.' },
      { q: 'The elastic resting-target share: a striker of mass m₁ at u₁ hits a still target of mass m₂, with e = 1. The target leaves at', options: ['u₁ — the target takes the striker\u2019s whole speed', 'm₁u₁/(m₁ + m₂) — the sticky share', 'u₁/2 — half the approach speed, whatever the masses', '2m₁u₁/(m₁ + m₂) — the elastic share'], answer: 3, explain: 'With u₂ = 0 and e = 1 the solved pair hands the target v₂′ = 2m₁u₁/(m₁ + m₂) — on World 6D-3\u2019s roster that is 2 × 4 × 8/10 = 6.4 m/s. Option A needs the striker to stop dead AND hand over everything — only equal masses manage that. Option B is the sticky share (32/10 = 3.2 m/s on the same roster). Option C has no ledger behind it — the share depends on both masses, not on a halving.' },
    ] },

    /* ---------------- 14. exercises ---------------- */
    { kind: 'exercises', title: 'Exercises — the machine in six grades', sets: [
      { level: 'L1', questions: [
        { q: 'Run the machine on World 6D-1 from cold: m₁ = 2 kg at u₁ = 6 m/s catches m₂ = 4 kg at u₂ = 2 m/s, both forward, dial at e = 1. Find both after-speeds and shut both audits.', solution: ['Census the roster: 2 kg at 6 m/s, 4 kg at 2 m/s, same direction, e = 1 — two unknowns, v₁′ and v₂′.', 'Approach gap: u₁ − u₂ = 6 − 2 = 4 m/s, so the elastic promise is a separation of e × 4 = 4 m/s after the tap.', 'Momentum: 12 + 8 = 20 kg·m/s; the solver returns v₁′ = ((2 − 4)·6 + 2·4·2)/6 = 4/6 = 0.6667 m/s and v₂′ = (2·2·6 + 2·2)/6 = 28/6 = 4.6667 m/s.', 'Hence, both audits: p after = 1.3333 + 18.6667 = 20 kg·m/s ✓, and KE after = 0.4444 + 43.5556 = 44 J ✓ — the elastic pair intact.'], answer: 'v₁′ = 0.6667 m/s, v₂′ = 4.6667 m/s (p 20 = 20 kg·m/s, KE 44 J = 44 J)' },
        { q: 'World 6D-3 runs a 4 kg puck at 8 m/s into a 6 kg puck at rest, and the after-speeds read 0.8 m/s and 4.8 m/s. Recover the dial e from the census alone, then confirm it against the momentum ledger.', solution: ['Approach gap before: u₁ − u₂ = 8 − 0 = 8 m/s. Separation gap after: v₂′ − v₁′ = 4.8 − 0.8 = 4 m/s.', 'The census backwards: e = separation ÷ approach = 4 ÷ 8 = 0.5 — the world\u2019s dial sits halfway between thud and perfect bounce.', 'Momentum check: before p = 4 × 8 = 32 kg·m/s; after p = 4 × 0.8 + 6 × 4.8 = 3.2 + 28.8 = 32 kg·m/s — the ledger never moved.', 'Hence, e = 0.5, and the same world\u2019s energy ledger (128 J → 70.4 J) is exactly the walk this dial prices.'], answer: 'e = 0.5 (approach 8 m/s, separation 4 m/s; p 32 = 32 kg·m/s)' },
      ] },
      { level: 'L2', questions: [
        { q: 'Freeze the dial at e = 0 on World 6D-1\u2019s roster: the 2 kg puck at 6 m/s taps the 4 kg puck at 2 m/s and they STICK. Find the shared after-speed and the joules the thud eats.', solution: ['At e = 0 the census collapses to v₂′ = v₁′ = v — the sticky end of the taxonomy, one unknown instead of two.', 'Momentum alone finishes it: 2 × 6 + 4 × 2 = 20 = (2 + 4) × v, so v = 20/6 = 3.3333 m/s.', 'The energy ledger: KE before = 44 J; KE after = ½ × 6 × 3.3333² = 33.3333 J.', 'Hence, the thud eats 44 − 33.3333 = 10.6667 J — heat and clatter, and no audit can object: momentum holds at 20 kg·m/s throughout.'], answer: 'v = 3.3333 m/s shared; KE 44 J → 33.3333 J, so 10.6667 J lost' },
        { q: 'World 6D-2\u2019s identical 3 kg pucks (5 m/s and 1 m/s) meet with the dial at e = 0 instead of 1. Where do they end up, and how many joules does the sticky stop eat?', solution: ['Sticky means one after-speed: v = (3 × 5 + 3 × 1)/(3 + 3) = 18/6 = 3 m/s.', 'KE before: ½ × 3 × 25 + ½ × 3 × 1 = 37.5 + 1.5 = 39 J.', 'KE after: ½ × 6 × 3² = 27 J, so the thud eats 39 − 27 = 12 J.', 'Hence, the equal-mass roster at e = 0 lands exactly on the mean speed (5 + 1)/2 = 3 m/s — the dial\u2019s two extreme readings on identical pucks (trade at e = 1, mean at e = 0) bracket every bounce between.'], answer: 'v = 3 m/s both; KE 39 J → 27 J, 12 J lost' },
      ] },
      { level: 'L3', questions: [
        { q: 'Turn World 6D-1\u2019s dial to e = 0.5: the 2 kg puck at 6 m/s still catches the 4 kg puck at 2 m/s. Find both after-speeds, run the census audit, and price the energy eaten.', solution: ['Census the roster: 2 kg at 6 m/s, 4 kg at 2 m/s, e = 0.5; approach gap 6 − 2 = 4 m/s, so the half-bounce promises a separation of 0.5 × 4 = 2 m/s.', 'The solver: v₁′ = ((2 − 0.5·4)·6 + 1.5·4·2)/6 = (0 + 12)/6 = 2 m/s, and v₂′ = (1.5·2·6 + (4 − 0.5·2)·2)/6 = (18 + 6)/6 = 4 m/s.', 'Audits: separation 4 − 2 = 2 m/s = 0.5 × 4 ✓; momentum 2 × 2 + 4 × 4 = 20 kg·m/s ✓.', 'Energy: KE after = ½ × 2 × 4 + ½ × 4 × 16 = 4 + 32 = 36 J, so the tap eats 44 − 36 = 8 J.', 'Hence, the figure\u2019s two panels: before arrows 6 and 2 m/s with a 4 m/s gap, after arrows 2 and 4 m/s with the gap halved to 2 m/s — the census promise drawn.'], answer: 'v₁′ = 2 m/s, v₂′ = 4 m/s; separation 2 m/s (e = 0.5); 8 J eaten', figures: [{ caption: 'World 6D-1 at e = 0.5, drawn to scale at 9 px per m/s: the 6 m/s and 2 m/s approach (gap 4 m/s) becomes a 2 m/s and 4 m/s separation (gap 2 m/s) — the census gap halved exactly as the half-bounce dial promises, with momentum\u2019s 20 kg·m/s unchanged.', svg: mech6DSvg(560, 274, 'World 6D-1 at e equal to 0.5: before the tap the pucks move at 6 and 2 metres per second, after the tap at 2 and 4 metres per second, the separation gap halved from 4 to 2 metres per second', [
          mech6DTxt(280, 24, 'World 6D-1 at e = 0.5 — the half-bounce', 12, mech6DC.tealInk),
          mech6DChip(36, 44, 'before', mech6DC.amber),
          mech6DCircle(100, 104, 13, mech6DC.panel, mech6DC.ink, 2),
          mech6DTxt(100, 108, '2 kg', 11, mech6DC.tealInk),
          mech6DArrow(116, 82, 170, 82, mech6DC.teal, 3),
          mech6DTxt(143, 70, '6 m/s', 10, mech6DC.teal),
          mech6DCircle(250, 104, 16, mech6DC.panel, mech6DC.ink, 2),
          mech6DTxt(250, 108, '4 kg', 11, mech6DC.tealInk),
          mech6DArrow(268, 82, 286, 82, mech6DC.orange, 3),
          mech6DTxt(310, 70, '2 m/s', 10, mech6DC.orange),
          mech6DLine(50, 121, 380, 121, mech6DC.sep, 2),
          mech6DChip(36, 154, 'after', mech6DC.teal),
          mech6DCircle(100, 214, 13, mech6DC.panel, mech6DC.ink, 2),
          mech6DTxt(100, 218, '2 kg', 11, mech6DC.tealInk),
          mech6DArrow(116, 192, 134, 192, mech6DC.teal, 3),
          mech6DTxt(158, 180, 'v₁′ = 2 m/s', 10, mech6DC.teal),
          mech6DCircle(250, 214, 16, mech6DC.panel, mech6DC.ink, 2),
          mech6DTxt(250, 218, '4 kg', 11, mech6DC.tealInk),
          mech6DArrow(268, 192, 304, 192, mech6DC.orange, 3),
          mech6DTxt(296, 180, 'v₂′ = 4 m/s', 10, mech6DC.orange),
          mech6DLine(50, 231, 380, 231, mech6DC.sep, 2),
          mech6DTxt(280, 260, 'approach 4 m/s → separation 2 m/s: the gap halves, e = 0.5', 10, mech6DC.red),
        ]) }] },
        { q: 'Keep World 6D-3\u2019s roster (4 kg at 8 m/s, 6 kg at rest) but dial the bounce all the way up to e = 1. Find both after-speeds and meet the rebound.', solution: ['Target at rest with e = 1: the share pair — v₂′ = 2m₁u₁/(m₁ + m₂) = 2 × 4 × 8/10 = 6.4 m/s, and v₁′ = (m₁ − m₂)u₁/(m₁ + m₂) = (4 − 6) × 8/10 = −1.6 m/s.', 'The minus sign is the rebound: the lighter striker bounces BACK at 1.6 m/s while the heavy target carries 6.4 m/s forward.', 'Audits: momentum 4 × (−1.6) + 6 × 6.4 = −6.4 + 38.4 = 32 kg·m/s ✓; separation 6.4 − (−1.6) = 8 m/s = 1 × 8 ✓.', 'Energy: KE after = ½ × 4 × 2.56 + ½ × 6 × 40.96 = 5.12 + 122.88 = 128 J — the elastic ledger holds to the joule.', 'Hence, the figure\u2019s arrows: the 8 m/s approach splits into a 6.4 m/s carry and a 1.6 m/s bounce-back, the share formula drawn to scale.'], answer: 'v₁′ = −1.6 m/s (rebounds), v₂′ = 6.4 m/s; KE 128 J = 128 J', figures: [{ caption: 'the elastic share on World 6D-3\u2019s roster, drawn to scale at 8 px per m/s: the striker\u2019s 8 m/s becomes a 6.4 m/s carry by the target plus a 1.6 m/s bounce-back by the striker — v₂′ = 2m₁u₁/(m₁ + m₂) drawn with the rebound arrow pointing left.', svg: mech6DSvg(560, 274, 'The elastic share on a 4 kilogram striker and 6 kilogram resting target: the striker rebounds at 1.6 metres per second while the target takes 6.4 metres per second, the share formula 2 m1 u1 over m1 plus m2 drawn to scale', [
          mech6DTxt(280, 24, 'the elastic share on the same roster (e = 1)', 12, mech6DC.tealInk),
          mech6DChip(36, 44, 'before', mech6DC.amber),
          mech6DCircle(110, 104, 14, mech6DC.panel, mech6DC.ink, 2),
          mech6DTxt(110, 108, '4 kg', 11, mech6DC.tealInk),
          mech6DArrow(126, 82, 190, 82, mech6DC.teal, 3),
          mech6DTxt(158, 70, '8 m/s', 10, mech6DC.teal),
          mech6DCircle(280, 104, 17, mech6DC.panel, mech6DC.ink, 2),
          mech6DTxt(280, 108, '6 kg', 11, mech6DC.tealInk),
          mech6DTxt(280, 82, 'at rest', 10, mech6DC.mid),
          mech6DLine(50, 121, 380, 121, mech6DC.sep, 2),
          mech6DChip(36, 154, 'after', mech6DC.teal),
          mech6DCircle(110, 214, 14, mech6DC.panel, mech6DC.ink, 2),
          mech6DTxt(110, 218, '4 kg', 11, mech6DC.tealInk),
          mech6DArrow(94, 192, 81, 192, mech6DC.red, 3),
          mech6DTxt(150, 180, 'v₁′ = −1.6 m/s (back)', 10, mech6DC.red),
          mech6DCircle(280, 214, 17, mech6DC.panel, mech6DC.ink, 2),
          mech6DTxt(280, 218, '6 kg', 11, mech6DC.tealInk),
          mech6DArrow(298, 192, 349, 192, mech6DC.orange, 3),
          mech6DTxt(330, 180, 'v₂′ = 6.4 m/s', 10, mech6DC.orange),
          mech6DLine(50, 231, 380, 231, mech6DC.sep, 2),
          mech6DBox(428, 60, 118, 66, mech6DC.white, mech6DC.sep, 8),
          mech6DTxt(487, 82, 'the share', 11, mech6DC.tealInk),
          mech6DTxt(487, 100, 'v₂′ = 2m₁u₁/(m₁+m₂)', 10, mech6DC.ink),
          mech6DTxt(487, 116, '= 2·4·8/10 = 6.4', 10, mech6DC.ink),
          mech6DTxt(280, 260, 'separation 6.4 − (−1.6) = 8 m/s = e × approach ✓', 10, mech6DC.red),
        ]) }] },
      ] },
      { level: 'L4', questions: [
        { q: 'A tuner hides the dial: on World 6D-3\u2019s roster (4 kg at 8 m/s, 6 kg at rest) the after-speeds read v₁′ = 0.8 m/s and v₂′ = 4.8 m/s. Recover e two ways — the census and the loss dial — and show both land on 0.5.', solution: ['Census route: approach = 8 m/s, separation = 4.8 − 0.8 = 4 m/s, so e = 4/8 = 0.5.', 'Loss-dial route: the reduced mass μ = m₁m₂/(m₁ + m₂) = 24/10 = 2.4 kg, and the tap\u2019s whole bargaining budget is ½ × 2.4 × 8² = 76.8 J.', 'The dial\u2019s bite is (1 − e²) of that budget: the measured loss is 128 − 70.4 = 57.6 J, and 57.6/76.8 = 0.75 = 1 − 0.25 = 1 − e².', 'Hence, e² = 0.25, so e = 0.5 — both routes read the same dial, and the census route is the faster one under an exam clock.'], answer: 'e = 0.5 both ways (census: 4/8; loss dial: 1 − 57.6/76.8 = 0.75 = 1 − e²)' },
        { q: 'Price the whole loss ladder on World 6D-3\u2019s roster: the maximum joules ANY tap between the 4 kg and 6 kg pucks (approach 8 m/s) can eat, and where the e = 0.5 walk sits on that ladder.', solution: ['The ceiling belongs to the dead thud: at e = 0 both pucks share v = 32/10 = 3.2 m/s, and KE after = ½ × 10 × 3.2² = 51.2 J.', 'So the maximum loss is 128 − 51.2 = 76.8 J — the same number the reduced-mass dial reads in advance: ½ × 2.4 × 8² = 76.8 J.', 'The e = 0.5 walk: after-KE = 70.4 J, a loss of 57.6 J, which is (1 − 0.5²) = 0.75 of the ceiling — 0.75 × 76.8 = 57.6 J ✓.', 'Hence, the ladder: 0 J eaten at e = 1, 57.6 J at e = 0.5, 76.8 J at e = 0 — the dial prices every rung by (1 − e²).'], answer: 'ceiling 76.8 J at e = 0; the e = 0.5 walk eats 57.6 J = 0.75 of the ceiling' },
      ] },
      { level: 'L5', questions: [
        { q: 'The centre-of-mass frame hides a mirror. Show that an elastic direct impact simply FLIPS each puck\u2019s velocity as the COM frame sees it, then use the mirror to land World 6D-1\u2019s after-speeds without the solver\u2019s algebra.', solution: ['The pair\u2019s COM speed: v_cm = (2 × 6 + 4 × 2)/6 = 20/6 = 3.3333 m/s — the one speed no internal tap can change.', 'In the COM frame the pucks approach at 6 − 3.3333 = 2.6667 m/s and 2 − 3.3333 = −1.3333 m/s, opposite ways, as that frame demands.', 'Elastic means e = 1, and the census in this frame reads as a full flip: each after-velocity is the negative of its before-velocity.', 'Return to the ground frame: v₁′ = 2 × 3.3333 − 6 = 0.6667 m/s and v₂′ = 2 × 3.3333 − 2 = 4.6667 m/s.', 'Hence, the mirror rule v′ = 2v_cm − u reproduces the machine\u2019s elastic solve — the shortcut the equal-mass exchange makes visible, since the trade IS the flip.'], answer: 'v₁′ = 0.6667 m/s and v₂′ = 4.6667 m/s via v′ = 2v_cm − u, with v_cm = 3.3333 m/s' },
        { q: 'Walk World 6D-3\u2019s dial from dead thud to perfect bounce and plot the after-energy: compute the after-KE at e = 0, 0.5 and 1, then name the curve the three points ride.', solution: ['At e = 0 the pair sticks at 3.2 m/s: KE after = 51.2 J — the minimum.', 'At e = 0.5 the machine reads 0.8 and 4.8 m/s: KE after = 70.4 J — the registered walk.', 'At e = 1 the share pair reads −1.6 and 6.4 m/s: KE after = 128 J — nothing eaten.', 'The curve: KE after = 51.2 + 76.8e² — a parabola in the dial, climbing from 51.2 J through 70.4 J to 128 J.', 'Hence, the figure\u2019s three pinned points sit exactly on that parabola, and every real material\u2019s dial lands somewhere on the arc between thud and bounce.'], answer: '51.2 J at e = 0, 70.4 J at e = 0.5, 128 J at e = 1 — the parabola 51.2 + 76.8e²', figures: [{ caption: 'the e-walk on World 6D-3\u2019s roster drawn to scale: the after-energy curve 51.2 + 76.8e² J climbs from the dead thud at e = 0 through the registered 70.4 J walk at e = 0.5 to the untouched 128 J at e = 1 — three pinned points on one parabola.', svg: mech6DSvg(560, 274, 'The e walk graph on World 6D-3: after-energy in joules against the dial e, a parabola climbing from 51.2 joules at e equal to 0 through the registered 70.4 joules at e equal to 0.5 to 128 joules at e equal to 1', [
          mech6DTxt(280, 22, 'the e-walk: after-energy against the dial', 12, mech6DC.tealInk),
          mech6DLine(90, 236, 500, 236, mech6DC.ink, 2.5),
          mech6DLine(90, 236, 90, 56, mech6DC.ink, 2.5),
          mech6DTxt(34, 44, 'KE after (J)', 10, mech6DC.tealInk, 'start'),
          mech6DTxt(90, 252, 'e = 0', 10, mech6DC.mid),
          mech6DTxt(190, 252, '0.25', 10, mech6DC.mid),
          mech6DTxt(290, 252, '0.5', 10, mech6DC.mid),
          mech6DTxt(390, 252, '0.75', 10, mech6DC.mid),
          mech6DTxt(490, 252, '1', 10, mech6DC.mid),
          mech6DTxt(290, 270, 'e — the bounciness dial', 11, mech6DC.tealInk),
          mech6DTxt(84, 176, '51.2', 10, mech6DC.mid, 'end'),
          mech6DTxt(84, 152, '70.4', 10, mech6DC.mid, 'end'),
          mech6DTxt(84, 80, '128', 10, mech6DC.mid, 'end'),
          mech6DLine(90, 172, 490, 172, mech6DC.sep, 1, '4 4'),
          mech6DLine(90, 148, 490, 148, mech6DC.sep, 1, '4 4'),
          mech6DLine(90, 76, 490, 76, mech6DC.sep, 1, '4 4'),
          mech6DLine(90, 172, 130, 171.04, mech6DC.teal, 2.5),
          mech6DLine(130, 171.04, 170, 168.16, mech6DC.teal, 2.5),
          mech6DLine(170, 168.16, 210, 163.36, mech6DC.teal, 2.5),
          mech6DLine(210, 163.36, 250, 156.64, mech6DC.teal, 2.5),
          mech6DLine(250, 156.64, 290, 148, mech6DC.teal, 2.5),
          mech6DLine(290, 148, 330, 137.44, mech6DC.teal, 2.5),
          mech6DLine(330, 137.44, 370, 124.96, mech6DC.teal, 2.5),
          mech6DLine(370, 124.96, 410, 110.56, mech6DC.teal, 2.5),
          mech6DLine(410, 110.56, 450, 94.24, mech6DC.teal, 2.5),
          mech6DLine(450, 94.24, 490, 76, mech6DC.teal, 2.5),
          mech6DCircle(90, 172, 4.5, mech6DC.amber, mech6DC.ink, 2),
          mech6DCircle(290, 148, 4.5, mech6DC.amber, mech6DC.ink, 2),
          mech6DCircle(490, 76, 4.5, mech6DC.amber, mech6DC.ink, 2),
          mech6DTxt(104, 166, '51.2 J — the thud', 10, mech6DC.amber, 'start'),
          mech6DTxt(282, 143, '70.4 J — the registered walk', 10, mech6DC.amber, 'end'),
          mech6DTxt(484, 64, '128 J — elastic', 10, mech6DC.amber, 'end'),
        ]) }] },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove the equal-mass collapse once and for all: for two identical masses m at u₁ and u₂, show the solver\u2019s pair becomes v₁′ = ((1 − e)u₁ + (1 + e)u₂)/2 and v₂′ = ((1 + e)u₁ + (1 − e)u₂)/2, then read the e = 1 and e = 0 endpoints on World 6D-2\u2019s numbers and the e = 0.5 midpoint.', solution: ['Set m₁ = m₂ = m in the solved pair: the denominators read 2m and the numerators collect to m[(1 − e)u₁ + (1 + e)u₂] and m[(1 + e)u₁ + (1 − e)u₂] — the m cancels, the dial stays.', 'At e = 1: v₁′ = u₂ = 1 m/s and v₂′ = u₁ = 5 m/s — the exchange, World 6D-2\u2019s registered trade.', 'At e = 0: both take (u₁ + u₂)/2 = 3 m/s — the mean, the sticky end on the same roster.', 'At e = 0.5: v₁′ = (0.5 × 5 + 1.5 × 1)/2 = 2 m/s and v₂′ = (1.5 × 5 + 0.5 × 1)/2 = 4 m/s; census 4 − 2 = 2 = 0.5 × 4 ✓, momentum 6 + 12 = 18 kg·m/s ✓, and 39 J falls to 30 J.', 'Hence, identical pucks never need the full machine: the dial slides each speed from trade toward mean, one line of algebra the whole way.'], answer: 'v₁′ = ((1 − e)u₁ + (1 + e)u₂)/2 and v₂′ = ((1 + e)u₁ + (1 − e)u₂)/2; at e = 1 → 1 and 5 m/s, at e = 0 → 3 m/s both, at e = 0.5 → 2 and 4 m/s' },
        { q: 'A collision camera catches only the AFTER story on World 6D-1\u2019s roster: masses 2 kg and 4 kg, u₂ = 2 m/s, after-speeds 0.6667 m/s and 4.6667 m/s, both forward, and the tape claims the tap was elastic. Recover u₁, then prove the elastic claim from both audits.', solution: ['Momentum runs backwards as well as forwards: 2u₁ + 4 × 2 = 2 × 0.6667 + 4 × 4.6667 = 20 kg·m/s.', 'So 2u₁ = 20 − 8 = 12 and u₁ = 6 m/s — the hidden before-speed, recovered from the ledger alone.', 'Census proof of elasticity: approach = 6 − 2 = 4 m/s, separation = 4.6667 − 0.6667 = 4 m/s, so e = 4/4 = 1 — the tape told the truth.', 'Energy proof: KE before = ½ × 2 × 36 + ½ × 4 × 4 = 44 J and KE after = 0.4444 + 43.5556 = 44 J — the elastic ledger closes to the joule.', 'Hence, the machine is a two-way door: run it forwards to predict, backwards to detective — the same two equations, read from whichever end the evidence survives.'], answer: 'u₁ = 6 m/s; e = 1 confirmed (approach 4 m/s = separation 4 m/s; KE 44 J = 44 J)' },
      ] },
    ] },
  ],
}

export const lessonMech605: Lesson = {
  id: 'pmech-two-dimensional-collisions',
  number: '6.5',
  title: 'Two-Dimensional Collisions',
  concepts: [
    'momentum is a vector: the plane keeps two books, x and y',
    'four unknowns after a 2D click — one angle must be measured',
    'the billiard split: 2.598 m/s at 30° and 1.5 m/s at 60°',
    'the 90° law: identical elastic pair, one at rest — 30° + 60° = 90°',
    'the line of impact: the normal drawn through both centres',
    'smooth contact bills nothing along the tangent',
    'restitution acts only along the normal — the folded oblique craft',
    'the wall bounce: tan θ′ = e·tan θ, out-speed √0.91·u',
  ],
  objectives: [
    'Write the two momentum books for a collision in a plane and say why each closes on its own: along x the sum of the parts before equals the sum after, along y the same — the register\u2019s opening census x = 0.6 kg·m s⁻¹ held and y = 0 held with 0.2599 kg·m s⁻¹ each way — and count the unknowns honestly: four after a click, two books, one more if elastic, so one angle must be measured',
    'Close World 6E-2 both ways: the billiard split of identical 0.2 kg discs, A in at 3 m/s, B at rest, leaving at 30° and 60° — the y-book forces v_A′ = 1.732·v_B′, the elastic book forces v_A′² + v_B′² = 9, and together they price v_A′ = 2.598 m/s and v_B′ = 1.5 m/s with x-momentum 0.45 + 0.15 = 0.6 kg·m s⁻¹ and kinetic energy 0.675 J + 0.225 J = 0.9 J both held',
    'State the 90° law with its three conditions — identical masses, elastic, one body at rest — and watch it fall out as a construction in the second act: A keeps only the 2.598 m/s tangential part, B takes only the 1.5 m/s normal part, and tangent meets normal at exactly 90°',
    'Run the folded oblique-disc craft on any smooth pair: draw the line of impact through both centres, resolve every velocity into a normal part and a tangential part, copy the tangential parts through untouched, run seat 6.4\u2019s direct-impact machine on the normal parts alone with restitution e, and glue the pieces back — the craft the old examination register priced under the oblique collision of two discs',
    'Price the smooth-wall bounce of World 6E-3: θ = 30° in with e = 0.8 keeps the 0.866·u tangential part, shrinks the 0.5·u normal part to 0.4·u, and leaves at θ′ = 24.79° with out-speed √0.91·u = 0.9539·u — the ray closer to the normal, the account keeping 91 percent',
    'Choose the act that fits the donation: count along the fixed track when angles are measured from it, count along the centres when the contact picture is drawn — and never let restitution touch a tangential part',
  ],
  prerequisites: ['pmech-direct-impact-equations'],
  sources: ['ncert-class-11-keph105-106', 'openstax-up1-ch9'],
  blocks: [
    { kind: 'heading', text: 'When the Hit Refuses to Line Up' },
    { kind: 'para', text: 'Seat 6.4 built a machine. One line, two bodies, two books. Momentum along the line. Restitution along the same line. Turn the crank and the two after-velocities fall out. That machine is honest and strong. But it makes one quiet demand. Both velocities must live on ONE line, before and after. Real collisions rarely obey.' },
    { kind: 'para', text: 'Watch two marbles on the floor. Roll one straight at its friend, dead centre. They clack. Both stay on the line. Now roll it a little off centre. The friend shoots away sideways. The roller skims off at its own angle. Nothing sits on one line anymore. Pool players do this on purpose. They call it a cut shot: the player wants the object ball at an angle, so the player clips it. The hit is a clip, and the clip is this whole seat.' },
    { kind: 'para', text: 'Physics has a name for the clip. It arrives after the picture, as always. A TWO-DIMENSIONAL COLLISION — or an oblique collision, the older word — is a collision in which the velocities do not share one line. No new law shows up. Not one. Momentum still cannot be created or destroyed. Restitution still prices the bounce. Energy still keeps its book, elastic or not. The only change is bookkeeping. One line of accounting becomes two. That sounds small. It changes everything about how a problem is attacked.' },
    { kind: 'callout', tone: 'definition', title: 'Definition (two-dimensional or oblique collision)', text: 'A collision between two bodies is said to be two-dimensional — or oblique — when the velocities before and after contact do not all lie along one common line, so the momentum books must be kept along two independent directions at once. In five-year-old words: the marbles did not bump head-on. They clipped. A clip is messier than a bump, so we open two notebooks instead of one.' },
    { kind: 'para', text: 'This seat walks two acts. Act one counts momentum along fixed directions: x along the original track, y sideways — the component method. Act two chooses cleverer directions: the line through both centres at the instant of contact. That line is the line of impact, and the second act keeps its books along it. The old examination register owned a whole pool title for act two — the oblique collision of two smooth discs — and this seat folds that craft in, right here, as the method\u2019s second act. One register, two ways of pointing the same notebooks.' },
    { kind: 'para', text: 'The prerequisite seat, pmech-direct-impact-equations, built the one-dimensional machine: momentum plus restitution, two equations, two unknowns. This seat needs that machine twice. Once per notebook, in act one. Once along the centre line, in act two. Here is the climb ahead:' },
    { kind: 'list', ordered: true, items: [
      'the two books: momentum conservation written per component, x and y',
      'World 6E-2, the billiard split: a 0.2 kg disc at 3 m/s meets its identical twin at rest and they leave at 30° and 60°',
      'the 90° law: identical elastic pair, one at rest — the outgoing paths are perpendicular',
      'the folded craft: the line of impact, the common tangent, restitution along the normal only',
      'World 6E-3, the wall bounce: 30° in with e = 0.8, and 24.79° out at 0.9539·u',
      'the two acts compared: when to count along the track, and when to count along the centres',
    ] },

    { kind: 'heading', text: 'Two Notebooks, Not One' },
    { kind: 'para', text: 'Momentum is an arrow. Seat 6.1 said it first: p = mv, direction attached, always. An arrow floating on a table top needs TWO numbers. How much along? How much sideways? A single book cannot hold a click that bends. So draw the original track and name it the x-direction. Sideways is y. Now one conservation law becomes two sentences, and the two sentences are the whole of act one.' },
    { kind: 'para', text: 'Write them plainly. The x-book: the sum of the x-parts of momentum before the click equals the sum after. The y-book: the same promise sideways. In the register\u2019s shorthand, for bodies A and B of any masses:' },
    { kind: 'para', text: 'x-book: m·u_Ax + m·u_Bx = m·v_Ax′ + m·v_Bx′        y-book: m·u_Ay + m·u_By = m·v_Ay′ + m·v_By′' },
    { kind: 'callout', tone: 'theorem', title: 'Theorem (the two books)', text: 'For a collision of two bodies in a plane, free of outside forces, the momentum vector is conserved — and therefore EACH component is conserved on its own: the sum of the x-parts before equals the sum after, and the sum of the y-parts before equals the sum after. In five-year-old words: the arrow kept its shape, so every shadow of the arrow is kept too. The along-shadows balance. The sideways-shadows balance. One promise, two checks.' },
    { kind: 'para', text: 'Now count what a click leaves unknown. After a two-dimensional click you want four numbers. Two final speeds. Two final angles. The two books give two equations. Not enough. Elasticity donates one more — the energy book. Still one short. So somebody must measure one angle. A camera. A protractor. A player\u2019s eye. One measured angle, plus the books, closes the problem. Say the census out loud once: four unknowns, three equations, one donation.' },
    { kind: 'para', text: 'One more gift hides in the counting. Pick the plane that contains the two outgoing velocities and call it the x-y plane. The z-book, straight out of that plane, starts at zero. Nothing in the pair can write in it: the contact forces are inside the pair, and by the third law they cancel in the total. So z stays zero, always. The whole collision lives in one plane. Photograph the click from straight above and you miss nothing.' },

    { kind: 'heading', text: 'World 6E-2: The Billiard Split' },
    { kind: 'para', text: 'The opening world is a pool player\u2019s everyday shot. Two identical discs, A and B. Each has mass 0.2 kg. B waits at rest. A slides in at 3 m/s along the track. The click. Then the player reads the table: A runs 30° above the track. B runs 60° below it. Those two angles are the donated measurements. The question is the two speeds. How fast does each disc leave?' },
    { kind: 'para', text: 'Open the notebooks first. Before the click, A carries momentum 0.2 × 3 = 0.6 kg·m s⁻¹, every bit of it along x. B carries nothing. So the x-book opens at 0.6 and the y-book opens at 0. Both must read exactly the same after the click. That is the whole demand.' },
    { kind: 'para', text: 'The y-book closes first, and it closes beautifully. A\u2019s sideways share after the click is 0.2 × v_A′ × sin 30°, pointing up. B\u2019s is 0.2 × v_B′ × sin 60°, pointing down. The book demands they match:' },
    { kind: 'para', text: '0.2 · v_A′ · sin 30° = 0.2 · v_B′ · sin 60°, so v_A′ = (sin 60° / sin 30°) · v_B′ = 1.732 · v_B′' },
    { kind: 'para', text: 'Now the energy book. Kinetic energy before the click: ½ × 0.2 × 3² = 0.9 J, all of it A\u2019s. The world is elastic, so the same 0.9 J must stand after: ½ × 0.2 × (v_A′² + v_B′²) = 0.9, hence v_A′² + v_B′² = 9. Feed the ratio in: v_A′ = 1.732 · v_B′ makes the left side 3 · v_B′² + v_B′² = 4 · v_B′². So 4 · v_B′² = 9, v_B′ = 1.5 m/s, and v_A′ = 1.732 × 1.5 = 2.598 m/s. The split is priced, and no angle was invented.' },
    { kind: 'para', text: 'Check both notebooks, because checking is the craft. The x-book: A carries 0.2 × 2.598 × cos 30° = 0.45 kg·m s⁻¹. B carries 0.2 × 1.5 × cos 60° = 0.15 kg·m s⁻¹. Sum: 0.6 kg·m s⁻¹. Held. The y-book: A carries 0.2 × 2.598 × sin 30° = 0.2599 kg·m s⁻¹ up. B carries 0.2 × 1.5 × sin 60° = 0.2599 kg·m s⁻¹ down. Cancelled to zero. The three books close on their before-values. The split figure below draws the geometry with every angle honest, and the ledger figure after it draws the same momentum arrows to scale.' },
    { kind: 'figure', caption: 'the billiard split drawn honest: A (0.2 kg) arrives at 3 m/s along the track, and after the elastic click on identical B at rest the discs leave at 30° above (2.598 m/s) and 60° below (1.5 m/s) — the arrows to scale, and the right-angle marker showing the 90° between the outgoing paths, 30° + 60° = 90°.', svg: mech6ESvg(760, 420, 'World 6E-2: a 0.2 kilogram disc arrives at 3 metres per second along the track, strikes an identical disc at rest, and the two leave at 30 degrees above and 60 degrees below the track at 2.598 and 1.5 metres per second, with a right angle between the outgoing paths', [
      mech6ETxt(380, 26, 'World 6E-2: the billiard split (elastic, identical 0.2 kg discs)', 14, mech6EC.tealInk),
      mech6ETxt(380, 44, 'in: A at 3 m/s along the track, B at rest · out: A at 30° above, B at 60° below', 10, mech6EC.mid, 'middle', '400'),
      mech6ELine(90, 210, 560, 210, mech6EC.sep, 1.5, '7 5'),
      mech6ETxt(548, 200, 'the original line (x)', 9.5, mech6EC.mid, 'start', '400'),
      mech6ECircle(128, 210, 16, mech6EC.panel2, mech6EC.teal, 2),
      mech6ETxt(128, 215, 'A', 12, mech6EC.tealInk, 'middle', '700'),
      mech6EArrow(120, 210, 300, 210, mech6EC.tealInk, 3),
      mech6ETxt(196, 196, 'A before: 3 m/s', 10.5, mech6EC.tealInk),
      mech6ECircle(300, 210, 20, mech6EC.panel2, mech6EC.sep, 2),
      mech6EArrow(300, 210, 435, 132, mech6EC.teal, 3),
      mech6EArrow(300, 210, 345, 288, mech6EC.amber, 3),
      mech6EArc(300, 210, 56, 0, -30, mech6EC.mid, 2),
      mech6EArc(300, 210, 70, 0, 60, mech6EC.mid, 2),
      mech6EPoly([[382.3, 162.5], [429.8, 244.8], [347.5, 292.3]], mech6EC.red, 2),
      mech6ETxt(292, 206, 'B', 12, mech6EC.mid, 'middle', '700'),
      mech6ETxt(300, 246, 'B at rest', 9.5, mech6EC.mid, 'middle', '400'),
      mech6ECircle(435, 132, 18, mech6EC.panel2, mech6EC.teal, 2.5),
      mech6ETxt(435, 137, 'A′', 12, mech6EC.tealInk, 'middle', '700'),
      mech6ETxt(462, 118, 'v_A′ = 2.598 m/s', 10.5, mech6EC.teal, 'start', '700'),
      mech6ECircle(345, 288, 18, mech6EC.panel2, mech6EC.amber, 2.5),
      mech6ETxt(345, 293, 'B′', 12, mech6EC.tealInk, 'middle', '700'),
      mech6ETxt(366, 300, 'v_B′ = 1.5 m/s', 10.5, mech6EC.amber, 'start', '700'),
      mech6ETxt(372, 190, '30°', 10, mech6EC.mid),
      mech6ETxt(374, 253, '60°', 10, mech6EC.mid),
      mech6ETxt(438, 252, '90°', 11, mech6EC.red, 'start', '700'),
      mech6ETxt(380, 396, '30° + 60° = 90° — the right-angle law for identical elastic pairs', 11, mech6EC.tealInk),
    ]) },
    { kind: 'para', text: 'Read the picture slowly, because it hides a law. A leaves at 30° above the track. B leaves at 60° below. The angle between the outgoing paths is 30° + 60° = 90°. A right angle — see the little red marker. That right angle is not luck. It is a law with three conditions, and it gets its own box two paragraphs down.' },
    { kind: 'figure', caption: 'the component ledger drawn to scale (400 px per kg·m s⁻¹): before, one arrow of 0.6 kg·m s⁻¹ along x; after, A carries 0.5196 kg·m s⁻¹ at 30° (parts 0.45 and 0.2599) and B carries 0.3 at 60° below (parts 0.15 and 0.2599) — the dashed components cancel in y and sum to 0.6 in x, and the tip-to-tail chain closes exactly on the incoming tip.', svg: mech6ESvg(760, 360, 'The momentum ledger of the billiard split drawn to scale: before the click one arrow of 0.6 kilogram metres per second along x, after the click two arrows whose dashed components show the y parts cancelling at 0.2599 each way and the x parts summing to 0.6, with the tip-to-tail chain closing on the incoming tip', [
      mech6ETxt(380, 26, 'the momentum ledger of World 6E-2, arrows to scale', 14, mech6EC.tealInk),
      mech6ETxt(380, 44, 'scale 400 px per kg·m s⁻¹ — the chain of the two after-arrows closes on the incoming tip', 9.5, mech6EC.mid, 'middle', '400'),
      mech6EBox(40, 66, 300, 110, mech6EC.white, mech6EC.sep, 10),
      mech6ETxt(190, 90, 'the x-book before', 11.5, mech6EC.tealInk),
      mech6EArrow(70, 130, 310, 130, mech6EC.tealInk, 3),
      mech6ETxt(190, 160, 'p = 0.6 kg·m s⁻¹ — all along x', 10.5, mech6EC.teal),
      mech6EBox(370, 60, 370, 250, mech6EC.white, mech6EC.sep, 10),
      mech6ETxt(555, 84, 'the two books after', 11.5, mech6EC.tealInk),
      mech6ELine(410, 190, 720, 190, mech6EC.sep, 1.5),
      mech6ELine(450, 105, 450, 300, mech6EC.sep, 1.5),
      mech6ELine(450, 190, 690, 190, mech6EC.faint, 2, '6 4'),
      mech6ELine(450, 190, 630, 190, mech6EC.orange, 2, '5 4'),
      mech6ELine(630, 190, 630, 76.1, mech6EC.orange, 2, '5 4'),
      mech6ELine(450, 190, 510, 190, mech6EC.orange, 2, '5 4'),
      mech6ELine(510, 190, 510, 283.9, mech6EC.orange, 2, '5 4'),
      mech6EArrow(450, 190, 630, 76.1, mech6EC.teal, 3),
      mech6ETxt(640, 68, 'A′: 0.5196 kg·m s⁻¹', 10.5, mech6EC.teal, 'start', '700'),
      mech6EArrow(450, 190, 510, 283.9, mech6EC.amber, 3),
      mech6ETxt(522, 290, 'B′: 0.3 kg·m s⁻¹', 10.5, mech6EC.amber, 'start', '700'),
      mech6ETxt(540, 206, '0.45', 10, mech6EC.orange),
      mech6ETxt(642, 140, '0.2599', 10, mech6EC.orange, 'start'),
      mech6ETxt(468, 208, '0.15', 9.5, mech6EC.orange),
      mech6ETxt(522, 244, '0.2599', 10, mech6EC.orange, 'start'),
      mech6ELine(630, 76.1, 690, 180, mech6EC.amber, 2, '6 4'),
      mech6ECircle(690, 180, 3.5, mech6EC.amber),
      mech6ETxt(686, 164, 'chain tip = 0.6', 9.5, mech6EC.mid, 'end', '400'),
      mech6ETxt(555, 304, 'x-book: 0.45 + 0.15 = 0.6 ✓    y-book: 0.2599 − 0.2599 = 0 ✓', 10.5, mech6EC.tealInk),
    ]) },
    { kind: 'para', text: 'The ledger figure adds one more honesty. Chain the two after-arrows tip to tail — A first, then B from A\u2019s tip. The chain lands exactly on the incoming arrow\u2019s tip. Along x it reads 0.45 + 0.15 = 0.6. Sideways it erases, 0.2599 up against 0.2599 down. Momentum\u2019s arrow promise, drawn as a closed triangle. And the triangle is right-angled: 0.5196² + 0.3² = 0.36 = 0.6². The same 90° law, wearing momentum\u2019s clothes.' },
    { kind: 'table', caption: 'Table 1 — World 6E-2\u2019s three books: both momentum books and the energy book close on their before-values, the census that makes the split honest.', head: ['book', 'before the click', 'after the click', 'the verdict'], rows: [
      ['x-momentum', '0.6 kg·m s⁻¹ (A alone, along the track)', '0.45 + 0.15 = 0.6 kg·m s⁻¹', 'held'],
      ['y-momentum', '0 (nothing moves sideways)', '0.2599 up − 0.2599 down = 0', 'held'],
      ['kinetic energy', '0.9 J (all A\u2019s)', '0.675 J (A) + 0.225 J (B) = 0.9 J', 'held — elastic'],
    ] },
    { kind: 'para', text: 'Where does the energy go? A keeps 0.675 J. That is 75 percent of 0.9 J. B carries 0.225 J — 25 percent. Notice the echo: A\u2019s share of the x-book is 0.45 out of 0.6, also 75 percent. Both follow the same cos 30° = 0.866 shadow. Cut harder and B\u2019s share thins with it. Why, with no trigonometry tables at all, is exactly what the second act will show.' },
    { kind: 'callout', tone: 'theorem', title: 'Theorem (the 90° law)', text: 'When two identical bodies collide elastically and one of them is at rest, their outgoing velocities are perpendicular to each other. In five-year-old words: two same-weight friends bump perfectly springily, one standing still — and they always leave along the two walls of a corner. The cue ball and the object ball make an L. Every good pool shot obeys it, and every good pool player uses it to aim.' },
    { kind: 'para', text: 'Three conditions, and all three are load-bearing. Identical masses: drop that and the right angle dies. Elastic: drop that, let e fall below 1, and the pair leaves closer together than a corner. One at rest: drop that and the law was never claimed. The exercise battery breaks the law twice, on purpose, so you can watch it die both ways — unequal masses bend it one way, inelasticity the other. A law you have watched fail is a law you will never misuse.' },

    { kind: 'heading', text: 'The Second Act: The Line of Impact' },
    { kind: 'para', text: 'Try this at the kitchen table. Press one coin against another coin\u2019s edge. Push. Which way does the second coin roll? Along your finger\u2019s line — always. Push through both centres and it rolls straight away. Push at the rim, at a glancing angle, and it still rolls along the line through both centres. Your finger cannot push a coin any other way. The push lives on the centre line. Hold that thought. It is the whole second act.' },
    { kind: 'callout', tone: 'definition', title: 'Definition (line of impact and common tangent)', text: 'The line of impact is the line joining the centres of the two bodies at the instant they touch; for smooth bodies the entire collision force acts along it, and it is also called the normal direction. The common tangent is the line through the contact point perpendicular to the line of impact; a smooth contact exerts no force along it. In five-year-old words: the centres draw a ruler line, and the push lives there, only there. The flat blade kissing both coins at the touch point never shoves along its own length.' },
    { kind: 'figure', caption: 'the line of impact against the common tangent: left, two smooth 0.2 kg discs touching, the dashed amber centre-line and the dashed teal tangent drawn through the contact; right, A\u2019s incoming 3 m/s resolved into a normal part 1.5 m/s along the centres and a tangential part 2.598 m/s along the blade — the same resolution World 6E-2 hides.', svg: mech6ESvg(760, 380, 'The line of impact and the common tangent: on the left two touching discs with the dashed centre line and the dashed tangent line through the contact point, on the right the incoming 3 metres per second resolved into a 1.5 normal part along the centre line and a 2.598 tangential part along the tangent', [
      mech6ETxt(380, 26, 'the line of impact and the common tangent', 14, mech6EC.tealInk),
      mech6ETxt(380, 44, 'left: the contact · right: the incoming 3 m/s resolved along the centre line and the blade', 9.5, mech6EC.mid, 'middle', '400'),
      mech6EBox(30, 58, 350, 304, mech6EC.white, mech6EC.sep, 10),
      mech6ETxt(205, 82, 'the contact', 11.5, mech6EC.tealInk),
      mech6ELine(125, 70.1, 275, 329.9, mech6EC.amber, 2.5, '8 5'),
      mech6ETxt(118, 60, 'line of impact — through both centres', 10, mech6EC.amber, 'start', '700'),
      mech6ELine(104.7, 255, 295.3, 145, mech6EC.teal, 2.5, '8 5'),
      mech6ETxt(35, 274, 'the common tangent (smooth)', 10, mech6EC.teal, 'start', '700'),
      mech6ECircle(178, 161.9, 44, mech6EC.panel2, mech6EC.ink, 2),
      mech6ETxt(178, 150, 'A', 13, mech6EC.ink, 'middle', '700'),
      mech6ECircle(222, 238.1, 44, mech6EC.panel2, mech6EC.ink, 2),
      mech6ETxt(222, 243, 'B', 13, mech6EC.ink, 'middle', '700'),
      mech6ECircle(200, 200, 4, mech6EC.red),
      mech6EArrow(28, 161.9, 178, 161.9, mech6EC.tealInk, 3),
      mech6ETxt(96, 150, 'u = 3 m/s', 10.5, mech6EC.tealInk),
      mech6EArc(178, 161.9, 36, 0, 60, mech6EC.mid, 2),
      mech6ETxt(222, 186, '60°', 10, mech6EC.mid, 'start'),
      mech6EBox(400, 58, 330, 304, mech6EC.white, mech6EC.sep, 10),
      mech6ETxt(565, 82, 'resolve u along n and t', 11.5, mech6EC.tealInk),
      mech6EArrow(470, 210, 620, 210, mech6EC.tealInk, 3),
      mech6ETxt(560, 224, 'u = 3 m/s', 10.5, mech6EC.tealInk),
      mech6ELine(470, 210, 507.5, 274.9, mech6EC.amber, 2.5, '6 4'),
      mech6ETxt(470, 296, 'uₙ = 1.5 m/s — the normal part', 10, mech6EC.amber, 'start', '700'),
      mech6ELine(470, 210, 582.6, 145, mech6EC.teal, 2.5, '6 4'),
      mech6ETxt(588, 138, 'uₜ = 2.598 m/s (tangent)', 10, mech6EC.teal, 'start', '700'),
      mech6ELine(507.5, 274.9, 620, 210, mech6EC.sep, 1.5, '2 3'),
      mech6ELine(582.6, 145, 620, 210, mech6EC.sep, 1.5, '2 3'),
      mech6EArc(470, 210, 34, 0, 60, mech6EC.mid, 2),
      mech6ETxt(516, 232, '60°', 10, mech6EC.mid, 'start'),
      mech6EArc(470, 210, 48, 0, -30, mech6EC.mid, 2),
      mech6ETxt(528, 196, '30°', 10, mech6EC.mid, 'start'),
      mech6ETxt(565, 340, 'uₙ = 3 × cos 60° = 1.5 · uₜ = 3 × sin 60° = 2.598', 10, mech6EC.tealInk),
    ]) },
    { kind: 'para', text: 'Now the law that makes the craft run. Smooth means no friction between the rims. No friction along the tangent means no tangential force. No tangential force means each disc\u2019s velocity ALONG the tangent is untouched by the click. Whatever slide a disc brings along the blade, it keeps. The whole fight happens along the normal. And the normal fight is nothing new. It is seat 6.4\u2019s one-dimensional machine, wearing a rotated hat.' },
    { kind: 'callout', tone: 'theorem', title: 'Theorem (restitution along the normal only)', text: 'For a smooth oblique impact, each incoming velocity resolves into a normal part along the line of impact and a tangential part along the common tangent. The tangential parts pass through the click unchanged. The normal parts obey the direct-impact law of seat 6.4: their separation speed along the normal equals e times their approach speed along the normal. In five-year-old words: the blade is slippery, so every disc keeps its slide. The trampoline is the centre line — it only pushes straight back off itself, softened by e.' },
    { kind: 'para', text: 'The second act is a five-move ritual. Practise it until it runs itself:' },
    { kind: 'list', ordered: true, items: [
      'draw the line through both centres at the click — that is n, the normal; the perpendicular through the contact point is t, the tangent',
      'resolve every incoming velocity into its n-part and its t-part',
      'copy the t-parts straight into the after-picture — untouched, always',
      'run seat 6.4\u2019s machine on the n-parts alone: momentum along n, restitution along n',
      'glue the parts back together and read off the final speeds and angles',
    ] },
    { kind: 'para', text: 'Why would anyone bother with a second act? Because the contact picture donates the angles. When a drawing shows the two centres, the line of impact is already measured — no camera needed. The fixed books of act one must be HANDED an angle from outside; the centre-line books compute it from the geometry. That trade — a donated angle versus a constructed angle — is the entire difference between the acts.' },
    { kind: 'callout', tone: 'warn', title: 'The misread that marks every paper', text: 'The commonest error in this register: applying restitution to the whole velocity. It reads v′ = e × v, as if e shrank the entire arrow. But e is a promise about the normal pair only. Shrink the tangent too and the sideways book breaks — momentum would vanish from nowhere. In five-year-old words: the trampoline only bounces you straight off it. It never drags you along its face. If your answer shrank the slide, the slide is wrong.' },

    { kind: 'heading', text: 'The Re-run: The Same Split, Built Along the Centres' },
    { kind: 'para', text: 'Watch the second act price World 6E-2 without a single quadratic. This is the folded craft in the examination register\u2019s own voice — the oblique collision of two smooth discs, exam-style, never a real past paper. Follow each move against the ritual. The contact figure above already carries the resolution: 1.5 along the centres, 2.598 along the blade.' },
    { kind: 'example', title: 'Worked example (exam-style, JEE register) — the oblique-disc craft on World 6E-2', steps: [
      'The picture first. B sits at rest when A arrives. The push between two smooth discs acts along the line joining their centres. So B, whatever else happens, must leave ALONG that line. B is measured leaving at 60° below the track — therefore the line of impact makes 60° with A\u2019s incoming 3 m/s.',
      'Resolve A\u2019s velocity at the click. The normal part, along the line of impact, is uₙ = 3 × cos 60° = 1.5 m/s. The tangential part, along the smooth blade, is uₜ = 3 × sin 60° = 2.598 m/s.',
      'Now, the tangent book: the contact is smooth, so no force acts along the tangent. A\u2019s 2.598 m/s slide passes through the click untouched. B had no tangential part and acquires none.',
      'So, the normal book is a one-dimensional collision in disguise: equal masses 0.2 kg and 0.2 kg, approach speed 1.5 m/s along n, elastic. Seat 6.4\u2019s equal-mass exchange hands the whole normal part over: A\u2019s normal part becomes 0, B\u2019s becomes 1.5 m/s.',
      'Hence rebuild the velocities. A keeps only the tangent: 2.598 m/s along the blade, which sits at 30° above the track. B carries 1.5 m/s along the line of impact, 60° below it.',
      'The closing census: x-book 0.2 × 2.598 × cos 30° + 0.2 × 1.5 × cos 60° = 0.45 + 0.15 = 0.6 kg·m s⁻¹, held; y-book 0.2599 up against 0.2599 down, cancelled; energy 0.675 J + 0.225 J = 0.9 J, held.',
    ], answer: 'v_A′ = 2.598 m/s at 30° above the original line; v_B′ = 1.5 m/s at 60° below — and the outgoing paths meet at 90° by construction' },
    { kind: 'figure', caption: 'the second act\u2019s exchange: A\u2019s incoming 3 m/s resolves into 1.5 along the centres and 2.598 along the blade; the elastic equal-mass exchange hands the 1.5 to B and leaves A the 2.598 — so A rides the tangent and B rides the normal, perpendicular by construction, with the energy bars showing 0.675 J and 0.225 J stacking to the full 0.9 J.', svg: mech6ESvg(760, 380, 'The exchange of the second act: the incoming 3 metres per second resolves into a 1.5 normal part and a 2.598 tangential part, the normal part changes hands to B while A keeps the tangential part, the two outgoing paths are perpendicular by construction, and energy bars show 0.675 joules and 0.225 joules stacking to 0.9 joules', [
      mech6ETxt(380, 26, 'the second act re-run: the split as an exchange along the centres', 14, mech6EC.tealInk),
      mech6ETxt(380, 44, 'identical discs, elastic, B at rest — the 90° law becomes a construction', 9.5, mech6EC.mid, 'middle', '400'),
      mech6EBox(30, 58, 440, 304, mech6EC.white, mech6EC.sep, 10),
      mech6ETxt(250, 82, 'the exchange', 11.5, mech6EC.tealInk),
      mech6ELine(240, 200, 390, 200, mech6EC.faint, 2, '6 4'),
      mech6ETxt(247, 171, 'A before: 3 m/s', 10.5, mech6EC.mid, 'middle', '400'),
      mech6EArrow(240, 200, 352.5, 135.1, mech6EC.teal, 3),
      mech6ETxt(358, 128, 'A after: 2.598 m/s', 10.5, mech6EC.teal, 'start', '700'),
      mech6ETxt(358, 141, '(along t)', 9.5, mech6EC.teal, 'start', '400'),
      mech6EArrow(240, 200, 277.5, 265, mech6EC.amber, 3),
      mech6ETxt(283, 276, 'B after: 1.5 m/s', 10.5, mech6EC.amber, 'start', '700'),
      mech6ETxt(283, 289, '(along n)', 9.5, mech6EC.amber, 'start', '400'),
      mech6EPoly([[287.6, 172.5], [315.1, 220.1], [267.5, 247.6]], mech6EC.red, 2),
      mech6ETxt(322, 228, '90°', 11, mech6EC.red, 'start', '700'),
      mech6EBadge(330, 190, '1', mech6EC.green),
      mech6EBadge(272, 244, '2', mech6EC.amber),
      mech6EBadge(336, 160, '3', mech6EC.teal),
      mech6ETxt(250, 348, '① resolve · ② the normal part changes hands · ③ the tangent part stays', 10, mech6EC.tealInk),
      mech6EBox(490, 58, 250, 304, mech6EC.white, mech6EC.sep, 10),
      mech6ETxt(655, 72, 'the energy book', 11.5, mech6EC.tealInk),
      mech6ELine(505, 330, 725, 330, mech6EC.ink, 3),
      mech6EBox(530, 78, 60, 252, mech6EC.teal, mech6EC.tealInk, 4),
      mech6ETxt(560, 68, 'before: 0.9 J', 10.5, mech6EC.tealInk),
      mech6EBox(625, 141, 60, 189, mech6EC.teal, mech6EC.tealInk, 4),
      mech6EBox(625, 78, 60, 63, mech6EC.amber, mech6EC.amber, 4),
      mech6ETxt(655, 245, 'A: 0.675 J', 10, mech6EC.white),
      mech6ETxt(655, 114, 'B: 0.225 J', 9.5, mech6EC.white),
      mech6ETxt(560, 343, 'before', 10, mech6EC.mid, 'middle', '400'),
      mech6ETxt(655, 343, 'after', 10, mech6EC.mid, 'middle', '400'),
      mech6ETxt(615, 357, '0.675 + 0.225 = 0.9 J — the elastic book holds', 9.5, mech6EC.tealInk),
    ]) },
    { kind: 'para', text: 'The exchange figure shows the law\u2019s bones. A\u2019s incoming 3 m/s splits into 1.5 along the centres and 2.598 along the blade. The 1.5 changes hands — elastic, identical masses, the full exchange of seat 6.4. The 2.598 stays home. So A leaves along the tangent at 2.598 m/s, and B leaves along the centres at 1.5 m/s. Tangent meets centre line at 90°. The right angle stops being an accident to admire; it is a construction, two perpendicular axes with one body riding each. The 30° + 60° = 90° of act one falls out of the drawing itself.' },
    { kind: 'para', text: 'The energy shares fall out too, with no tables. A keeps the tangential account: ½ × 0.2 × 2.598² = 0.675 J. B carries the normal account: ½ × 0.2 × 1.5² = 0.225 J. The 75 and 25 percent of act one are just the two legs of a right-angled split. Cut harder — the centre line further from the track — and the normal share thins. The head-on limit, centre line along the track, hands EVERYTHING over: A stops dead, B leaves at 3 m/s. Seat 6.4\u2019s equal-mass exchange stands at the end of this seat\u2019s ladder, revealed as a special case.' },
    { kind: 'para', text: 'And when e drops below 1? The craft does not change; only the normal machine does. The exchange becomes partial, and A keeps a slice of the normal part alongside the whole tangent. The battery runs exactly that world below: e = 0.8 on this same geometry. A keeps a 0.15 m/s slice of the normal there, and the 90° law dies by precisely that slice — the outgoing paths meet at 86.7°, not 90°. The right angle is elastic\u2019s signature; inelastic collisions bend the pair toward each other.' },

    { kind: 'heading', text: 'World 6E-3: The Wall Bounce' },
    { kind: 'para', text: 'Now shrink one partner to a wall. A wall is the heaviest disc of all: its mass is so large that it never moves — the register says infinite mass. Throw a ball at a smooth wall. Smooth matters: no friction along the face, so the wall can only push straight out of itself. The line of impact is the wall\u2019s normal at the touch point. The common tangent is the face. Everything this seat has taught now prices a bounce — a one-disc oblique collision against a partner that cannot budge.' },
    { kind: 'para', text: 'The world\u2019s numbers. A ball meets the smooth wall at θ = 30°, measured from the wall\u2019s face, with restitution e = 0.8. Incoming speed: u. Resolve first, always. The tangential part, along the face, is u × cos 30° = 0.866·u. The normal part, into the wall, is u × sin 30° = 0.5·u. Smooth contact: the 0.866·u slides through untouched. Restitution: the normal part bounces back softened — 0.8 × 0.5·u = 0.4·u coming out.' },
    { kind: 'para', text: 'Now the out-angle. The tangent part stayed 0.866·u. The normal part shrank to 0.4·u. So the outgoing ray leans closer to the normal:' },
    { kind: 'para', text: 'tan θ′ = 0.4 / 0.866 = 0.8 × tan 30° = 0.4619, hence θ′ = 24.79°' },
    { kind: 'para', text: 'The ball leaves the wall closer to the perpendicular than it arrived. The wall-bounce figure draws both rays, both angles and both component pairs, to scale.' },
    { kind: 'figure', caption: 'the wall bounce of World 6E-3 drawn to scale: the ray comes in at 30° to the smooth wall (e = 0.8) with parts 0.866·u along the face and 0.5·u into it; the face part passes untouched, the normal part comes back softened to 0.4·u, and the ball leaves at 24.79° to the wall — pulled toward the normal — at speed √0.91·u = 0.9539·u.', svg: mech6ESvg(760, 360, 'The wall bounce: a ray comes in at 30 degrees to a smooth wall with restitution 0.8, the tangential part 0.866 u passes untouched while the normal part 0.5 u bounces back softened to 0.4 u, and the ray leaves at 24.79 degrees to the wall at speed 0.9539 u', [
      mech6ETxt(380, 26, 'World 6E-3: the wall bounce — smooth wall, e = 0.8, in at 30°', 14, mech6EC.tealInk),
      mech6ETxt(380, 44, 'the tangent part 0.866·u slides through · the normal part 0.5·u bounces back as 0.4·u', 9.5, mech6EC.mid, 'middle', '400'),
      mech6ELine(600, 36, 600, 344, mech6EC.ink, 6),
      mech6ELine(604, 66, 622, 52, mech6EC.sep, 2),
      mech6ELine(604, 104, 622, 90, mech6EC.sep, 2),
      mech6ELine(604, 142, 622, 128, mech6EC.sep, 2),
      mech6ELine(604, 180, 622, 166, mech6EC.sep, 2),
      mech6ELine(604, 218, 622, 204, mech6EC.sep, 2),
      mech6ELine(604, 256, 622, 242, mech6EC.sep, 2),
      mech6ELine(604, 294, 622, 280, mech6EC.sep, 2),
      mech6ELine(604, 332, 622, 318, mech6EC.sep, 2),
      mech6ELine(450, 190, 610, 190, mech6EC.sep, 2, '6 4'),
      mech6ETxt(500, 178, 'the normal — the line of impact', 10, mech6EC.mid, 'middle', '400'),
      mech6ELine(520, 51.4, 520, 190, mech6EC.orange, 2, '5 4'),
      mech6ELine(520, 51.4, 600, 51.4, mech6EC.orange, 2, '5 4'),
      mech6EArrow(520, 51.4, 600, 190, mech6EC.teal, 3),
      mech6ETxt(500, 54, 'in: speed u, 30° to the wall', 10.5, mech6EC.teal, 'end', '700'),
      mech6ETxt(508, 120, '0.866·u', 9.5, mech6EC.orange, 'end'),
      mech6ETxt(585, 44, '0.5·u', 9.5, mech6EC.orange),
      mech6ELine(600, 190, 600, 328.6, mech6EC.orange, 2, '5 4'),
      mech6ELine(600, 190, 536, 190, mech6EC.orange, 2, '5 4'),
      mech6EArrow(600, 190, 536, 328.6, mech6EC.green, 3),
      mech6ETxt(520, 342, 'out: 0.9539·u', 10.5, mech6EC.green, 'middle', '700'),
      mech6ETxt(592, 280, '0.866·u (unchanged)', 9.5, mech6EC.orange, 'end'),
      mech6ETxt(568, 205, '0.4·u', 9.5, mech6EC.orange),
      mech6EArc(600, 190, 54, -90, -120, mech6EC.mid, 2),
      mech6ETxt(570, 132, '30°', 10, mech6EC.mid, 'end'),
      mech6EArc(600, 190, 76, 90, 114.79, mech6EC.mid, 2),
      mech6ETxt(574, 296, '24.79°', 9.5, mech6EC.mid, 'end'),
      mech6EBox(40, 60, 340, 200, mech6EC.white, mech6EC.sep, 10),
      mech6ETxt(210, 84, 'the wall book', 11.5, mech6EC.tealInk),
      mech6ETxt(60, 112, 'normal part: 0.5·u in → e × 0.5·u = 0.4·u out', 10.5, mech6EC.ink, 'start'),
      mech6ETxt(60, 136, 'tangent part: 0.866·u — smooth, untouched', 10.5, mech6EC.ink, 'start'),
      mech6ETxt(60, 160, 'tan θ′ = 0.8 × tan 30° = 0.4619', 10.5, mech6EC.ink, 'start'),
      mech6ETxt(60, 184, 'θ′ = 24.79° — closer to the normal', 10.5, mech6EC.teal, 'start', '700'),
      mech6ETxt(60, 208, 'out-speed = √0.91 · u = 0.9539·u', 10.5, mech6EC.teal, 'start', '700'),
      mech6ETxt(60, 232, 'energy kept: 0.91 — nine percent paid to the wall', 10, mech6EC.amber, 'start'),
      mech6ETxt(240, 342, 'the ray turns TOWARD the normal — the normal part shrank, the tangent did not', 10, mech6EC.tealInk),
    ]) },
    { kind: 'para', text: 'The out-speed is one line now. Out-components: 0.866·u along the face, 0.4·u out of it. Out-speed: u × √(0.866² + 0.4²) = u × √(0.75 + 0.16) = √0.91 · u = 0.9539·u. Name the factor the way the register does: √(cos²30° + e²·sin²30°) = √0.91. The energy book reads it straight away: the out-speed squared carries the factor 0.91, so the ball keeps 91 percent of its account, and nine percent stays in the wall as heat and sound. Notice WHERE the loss lives: e² = 0.64 sat on the normal share alone. The tangential share — 0.75 of the whole account — never paid a thing.' },
    { kind: 'para', text: 'Two honest notes close the world. First, e = 1: then tan θ′ = tan 30°, so θ′ = 30°, and the out-speed is exactly u — the mirror bounce, the law of reflection, is this craft with a perfect spring. Second, the smooth-wall promise is a model: real walls grab a little along the face, and real balls spin. The model is honest exactly where the wall is polished and the contact is short, and every number in this world lives inside that promise.' },
    { kind: 'callout', tone: 'warn', title: 'The angle trap', text: 'tan θ′ = e · tan θ is true only when θ is measured from the WALL — from the tangent plane. Measure from the normal instead and the law inverts to tan α′ = tan α / e. Mixed conventions mark papers wrong every year. In five-year-old words: measure from the floor, not from the door. Say which one you used, every single time, and the trap shuts.' },

    { kind: 'heading', text: 'Two Acts, One Method' },
    { kind: 'para', text: 'So the seat leaves you two ways to point the same notebooks. Act one counts along the track: x and y fixed to the table. Act two counts along the contact: n and t fixed to the centres. Both acts keep both momentum books — only the axes rotate. Both acts end at the same truth. The craft is picking the act that matches the information the world donated.' },
    { kind: 'table', caption: 'Table 2 — the two acts of the two-dimensional method: same books, different axes, and the donation that decides which act wins.', head: ['census', 'act one — the fixed books', 'act two — the line of impact'], rows: [
      ['what you are handed', 'angles measured from the track (30° and 60°)', 'the contact picture: centres joined, line of impact drawn'],
      ['first move', 'write the x-book and the y-book', 'resolve every velocity along n and t'],
      ['the engine', 'two momentum books plus the energy book', 'tangent parts pass untouched; the normal pair runs seat 6.4\u2019s machine with e'],
      ['the closing check', 'x: 0.45 + 0.15 = 0.6 · y: 0.2599 − 0.2599 = 0', 'A keeps 2.598 along t; B takes 1.5 along n — 90° by construction'],
      ['where the register prices it', 'splits measured from a fixed line of motion', 'oblique-disc drawings with the centre-line marked'],
    ] },
    { kind: 'para', text: 'When does each act win? Act one wins when the angles are read from a fixed line — a camera above the table, a player calling the cut. Act two wins when the drawing shows the contact, the two centres joined. The examination register loves act two: oblique-disc questions arrive with the centre-line marked and e printed beside it, asking for the two final velocities. The ritual runs: resolve, copy the tangent, machine the normal, glue. Four moves, no quadratic, done. This seat\u2019s battery items are exam-style in that register — never real past papers.' },
    { kind: 'para', text: 'Step back and see what two dimensions actually added. Nothing new in kind. Momentum is still conserved. Restitution still prices the bounce. Energy still keeps its book, elastic or not. The addition is one honest sentence: an arrow promise is two number promises, so choose the two directions that make the arithmetic kind. A two-dimensional collision is a one-dimensional collision wearing two notebooks — or one notebook pointed along the centres.' },
    { kind: 'para', text: 'The next seat, pmech-neutron-atom-collision, takes the head-on elastic machine of 6.4 into the nuclear register: a neutron against an atom, the energy-transfer fraction 4mM/(m+M)², and the moderation census that cools a reactor. This seat\u2019s craft — the two books, the line of impact, restitution along the normal only — is the toolkit it stands on. The closing terms gather the vocabulary. The checkpoint and the six-graded battery after it test every move, including the two ways the 90° law dies.' },
    { kind: 'terms', items: [
      { term: 'an oblique collision', def: 'a collision in which the velocities do not share one line; the two-dimensional register, priced by two momentum books at once' },
      { term: 'the component books', def: 'the x-ledger and the y-ledger: momentum conservation written once per fixed direction — act one\u2019s whole apparatus' },
      { term: 'the line of impact', def: 'the line through both centres at the instant of contact; the normal direction, along which the whole push acts for smooth bodies' },
      { term: 'the common tangent', def: 'the line through the contact point perpendicular to the line of impact; smooth contact exerts no force along it, so tangential velocity parts pass through unchanged' },
      { term: 'the 90° law', def: 'for an identical elastic pair with one body at rest, the outgoing velocities are perpendicular — 30° + 60° = 90° in World 6E-2, a construction in act two' },
      { term: 'the wall-bounce pair', def: 'tan θ′ = e·tan θ with the out-speed factor √(cos²θ + e²·sin²θ) — restitution along the normal only' },
      { term: 'a cut or glancing hit', def: 'a collision struck off-centre so the line of impact misses the incoming line of motion; the harder the glance, the more the tangent keeps' },
    ] },
    { kind: 'quiz', title: 'Checkpoint — the two books and the folded craft', items: [
      { q: 'Two identical discs collide on a smooth table. Nothing outside the pair pushes sideways. After the click, the sideways (y) momentum book must read…', options: [
        'zero — it opened at zero and no outside sideways push ever wrote in it',
        'zero — because gravity pulls both discs down equally',
        '0.6 kg·m s⁻¹ — the whole x-book spills over into y',
        'whatever value the energy book happens to allow',
      ], answer: 0, explain: 'The y-book opened at zero and momentum is conserved per component, so it must close at zero: A\u2019s 0.2599 kg·m s⁻¹ up cancels B\u2019s 0.2599 down. Option B fails because gravity pulls straight down through the table, out of the plane — it never writes in the in-plane y-book. Option C confuses the two books, and option D fails because energy is a scalar: it has no direction and cannot balance a book.' },
      { q: 'The 90° law — after an elastic click, the outgoing paths meet at right angles. Which world keeps the law?', options: [
        'any elastic pair, whatever the masses',
        'any identical pair, elastic or not',
        'any pair whose target starts at rest',
        'identical masses AND elastic AND one at rest — all three',
      ], answer: 3, explain: 'All three conditions are load-bearing. Unequal masses leave both discs with normal slices, and the angle bends below 90° (79.1° in the battery\u2019s unequal world). Restitution below 1 leaves the striker a slice of the normal too — 86.7° at e = 0.8. A moving target changes the geometry entirely. Options A, B and C each drop one condition, and each dropped condition kills the law.' },
      { q: 'On a smooth oblique impact, where does restitution — the e-book — act?', options: [
        'only along the line of impact, the normal direction',
        'only along the common tangent',
        'on the full velocity of each disc at once',
        'nowhere — smooth contacts ignore e',
      ], answer: 0, explain: 'Smooth means no force along the tangent, so the tangential parts pass untouched and e prices only the normal pair: separation speed along n equals e times approach speed along n. Option B swaps the axes. Option C is the classic exam error — shrinking the whole arrow would break the y-book. Option D fails on the wall world itself: e = 0.8 softened the normal part from 0.5·u to 0.4·u.' },
      { q: 'World 6E-3: the ball meets the smooth wall at 30° with e = 0.8. The outgoing speed is…', options: [
        '0.8·u — restitution scales the whole speed',
        'u — a smooth wall loses no energy',
        '0.9539·u — the factor √0.91',
        '0.91·u — the energy ratio, read as a speed',
      ], answer: 2, explain: 'Out-components: 0.866·u along the face (untouched) and 0.4·u out of it, so the speed is u·√(0.75 + 0.16) = √0.91·u = 0.9539·u. Option A wrongly scales everything — only the normal part feels e. Option B is the e = 1 mirror only. Option D quotes the kinetic-energy fraction 0.91 as if it were a speed — the square-law mix-up.' },
      { q: 'The out-angle in World 6E-3 obeys tan θ′ = 0.8 × tan 30°. The angle and the turn read…', options: [
        '24.79° — the ray turns toward the wall',
        '35.21° — the ray turns away from the normal',
        '30° — a smooth wall reflects like a mirror',
        '24.79° — the ray turns toward the normal',
      ], answer: 3, explain: 'tan θ′ = 0.8 × 0.5774 = 0.4619, so θ′ = 24.79° from the wall — smaller than 30°, meaning the ray hugs the normal, because the normal part shrank while the tangent part stood still. Option A has the direction backwards. Option B invents a turn the wrong way. Option C holds only in the e = 1 mirror case, where θ′ = θ exactly.' },
    ] },
    { kind: 'exercises', title: 'Exercises — two dimensions in six grades', sets: [
      { level: 'L1', questions: [
        { q: 'A 0.3 kg ball moves at 4 m/s at 40° above the x-axis. Find its momentum\u2019s two components, and check that they rebuild the full momentum.', solution: [
          'The momentum arrow first: p = 0.3 × 4 = 1.2 kg·m s⁻¹, pointing at 40° above x.',
          'Now, the two books: p_x = 1.2 × cos 40° = 0.9193 kg·m s⁻¹ along x, and p_y = 1.2 × sin 40° = 0.7713 kg·m s⁻¹ up.',
          'Hence the check: 0.9193² + 0.7713² = 1.44 = 1.2² — the parts rebuild the whole arrow, and the craft of the two books starts here.',
        ], answer: 'p_x = 0.9193 kg·m s⁻¹, p_y = 0.7713 kg·m s⁻¹, rebuilding p = 1.2 kg·m s⁻¹' },
        { q: 'Two identical coins collide elastically on a smooth table, one at rest. After the click they leave at right angles, and the struck coin runs 35° below the original line of motion. Where does the striking coin go, and why may you say so at once?', solution: [
          'Name the law\u2019s three conditions: identical masses, elastic, one at rest. This world carries all three, so the 90° law holds.',
          'So, the outgoing paths are perpendicular: the struck coin at 35° below means the striker leaves at 90° − 35° = 55° above the original line.',
          'The honesty note: without the three conditions you would need the full y-book, v_A′ sin 55° = v_B′ sin 35°, before saying anything. The law is a shortcut, and its price is its conditions.',
        ], answer: 'the striking coin leaves at 55° above the original line — the 90° law with all three conditions met' },
      ] },
      { level: 'L2', questions: [
        { q: 'A 0.4 kg puck slides at 5 m/s and strikes an identical puck at rest. The click is elastic, and the target leaves at 60° below the original line. Find both final speeds and the striker\u2019s angle.', solution: [
          'The conditions hold — identical, elastic, target at rest — so the striker must leave at 90° − 60° = 30° above the line.',
          'Now, the y-book: 0.4 × v_A′ × sin 30° = 0.4 × v_B′ × sin 60°, so v_A′ = 1.732 × v_B′.',
          'So, the energy book: ½ × 0.4 × 5² = 5 J must hold, giving 0.2 × (v_A′² + v_B′²) = 5, hence v_A′² + v_B′² = 25.',
          'Hence 4 × v_B′² = 25, so v_B′ = 2.5 m/s at 60° below, and v_A′ = 4.330 m/s at 30° above. The x-check: 0.4 × (4.330 × 0.866 + 2.5 × 0.5) = 0.4 × 5 = 2.0 kg·m s⁻¹, the incoming book held.',
        ], answer: 'v_A′ = 4.330 m/s at 30° above; v_B′ = 2.5 m/s at 60° below' },
        { q: 'A 0.5 kg ball hits a smooth wall at 45° to the face, moving at 8 m/s, with e = 0.5. Find the outgoing angle, the outgoing speed, and the fraction of the kinetic account kept.', solution: [
          'Resolve first: the tangential part is 8 × cos 45° = 5.657 m/s along the face; the normal part is 8 × sin 45° = 5.657 m/s into the wall.',
          'Now, the wall book: the tangential part passes untouched; the normal part comes back softened to 0.5 × 5.657 = 2.828 m/s.',
          'So, tan θ′ = 2.828 / 5.657 = 0.5, giving θ′ = 26.57° from the wall — pulled toward the normal, as every e below 1 does.',
          'Hence the out-speed is √(5.657² + 2.828²) = √(32 + 8) = √40 = 6.325 m/s, and the energy fraction kept is 40/64 = 0.625 — 37.5 percent paid to the wall.',
        ], answer: 'θ′ = 26.57°, out-speed 6.325 m/s, energy kept 0.625 (37.5% lost)' },
      ] },
      { level: 'L3', questions: [
        { q: 'Re-run the billiard geometry with e = 0.8 instead of 1: A (0.2 kg) slides at 3 m/s, identical B waits at rest, and the line of impact makes 60° with the incoming track. Find both final velocities and the kinetic energy lost — and say what happened to the 90° law.', solution: [
          'Resolve A\u2019s 3 m/s along the contact: uₙ = 3 × cos 60° = 1.5 m/s along the line of impact, uₜ = 3 × sin 60° = 2.598 m/s along the tangent. The figure below the steps draws this resolution and the outcome.',
          'Now, the tangent book: smooth contact, so A keeps the full 2.598 m/s slide — untouched.',
          'So, the normal book runs seat 6.4\u2019s machine on equal masses with e = 0.8: A\u2019s normal part becomes (1 − e)/2 × 1.5 = 0.15 m/s, and B\u2019s becomes (1 + e)/2 × 1.5 = 1.35 m/s.',
          'Hence A leaves at √(2.598² + 0.15²) = 2.602 m/s, tilted atan(0.15/2.598) = 3.30° below the tangent — 26.7° above the track — and B leaves at 1.35 m/s along the line, 60° below. The paths meet at 86.7°, not 90°: A\u2019s 0.15 m/s slice of the normal is exactly the death of the right angle.',
          'The energy census: after, 0.1 × (2.602² + 1.35²) = 0.8595 J against 0.9 J before — 0.0405 J paid, all of it on the normal book.',
        ], answer: 'A: 2.602 m/s at 26.7° above the track; B: 1.35 m/s at 60° below; 0.0405 J lost; the paths meet at 86.7° — the 90° law dead by A\u2019s 0.15 m/s normal slice', figures: [{ caption: 'the e = 0.8 re-run of the billiard geometry: A\u2019s 3 m/s resolves into 1.5 along the line of impact and 2.598 along the tangent; the partial exchange leaves A a 0.15 m/s slice of the normal, tilting its path to 26.7° above the track while B rides the line at 60° below.', svg: mech6ESvg(560, 300, 'The e equals 0.8 re-run: the incoming 3 metres per second resolves into a 1.5 normal part and a 2.598 tangential part, A keeps the tangent plus a small normal slice and leaves at 26.7 degrees above the track, while B takes 1.35 metres per second along the line of impact at 60 degrees below', [
          mech6ETxt(280, 26, 'the e = 0.8 re-run: A keeps a 0.15 m/s slice of the normal', 12, mech6EC.tealInk),
          mech6ELine(207.5, 111.1, 275, 227.9, mech6EC.amber, 2, '7 5'),
          mech6ETxt(278, 240, 'line of impact', 9.5, mech6EC.amber, 'start', '700'),
          mech6EArrow(95, 150, 230, 150, mech6EC.tealInk, 2.5),
          mech6ETxt(160, 138, 'u = 3 m/s', 10.5, mech6EC.tealInk),
          mech6ELine(230, 150, 263.8, 208.5, mech6EC.amber, 2, '5 4'),
          mech6ETxt(258, 226, 'uₙ = 1.5', 9.5, mech6EC.amber, 'end', '700'),
          mech6ELine(230, 150, 341.3, 91.5, mech6EC.teal, 2, '5 4'),
          mech6ETxt(345, 88, 'uₜ = 2.598', 9.5, mech6EC.teal, 'start', '700'),
          mech6EArrow(230, 150, 334.6, 97.4, mech6EC.green, 2.5),
          mech6ETxt(338, 118, 'A: 2.602 m/s', 10, mech6EC.green, 'start', '700'),
          mech6ETxt(338, 131, '26.7° above the track', 9.5, mech6EC.green, 'start', '400'),
          mech6EArrow(230, 150, 260.4, 202.6, mech6EC.red, 2.5),
          mech6ETxt(266, 216, 'B: 1.35 m/s', 10, mech6EC.red, 'start', '700'),
          mech6ETxt(266, 229, '60° below', 9.5, mech6EC.red, 'start', '400'),
          mech6ETxt(280, 285, 'A = 2.598 along t + 0.15 along n — the 90° law dies by that slice', 10, mech6EC.tealInk),
        ]) }] },
        { q: 'Two smooth discs collide as in the folded craft: A (0.2 kg) at 3 m/s, identical B at rest, the line of impact at 60° to the track — but the click is perfectly elastic, our World 6E-2. Using the second act only, state A\u2019s and B\u2019s final velocities, then verify the y-book closes.', solution: [
          'Resolve along the contact: uₙ = 3 × cos 60° = 1.5 m/s, uₜ = 3 × sin 60° = 2.598 m/s.',
          'Now, the tangent book: smooth contact passes A\u2019s 2.598 m/s through untouched.',
          'So, the normal book: elastic, equal masses, one normal part at rest — the full exchange of seat 6.4. A\u2019s normal part drops to 0; B takes the whole 1.5 m/s along the line of impact.',
          'Hence A rides the tangent at 2.598 m/s (30° above the track) and B rides the line at 1.5 m/s (60° below). The y-check: 0.2 × 2.598 × sin 30° = 0.2599 up, and 0.2 × 1.5 × sin 60° = 0.2599 down — cancelled, with no quadratic ever solved.',
        ], answer: 'A: 2.598 m/s along the tangent (30° above); B: 1.5 m/s along the line of impact (60° below); the y-book cancels at 0.2599 kg·m s⁻¹ each way' },
      ] },
      { level: 'L4', questions: [
        { q: 'Exam-style (never a real past paper): a 0.2 kg disc moving at 3 m/s strikes a stationary 0.4 kg disc. The line of impact makes 30° with the incoming motion, and e = 0.8. Find both final velocities, and check both momentum books.', solution: [
          'Resolve the incoming 3 m/s: uₙ = 3 × cos 30° = 2.598 m/s along the line of impact, uₜ = 3 × sin 30° = 1.5 m/s along the tangent. The figure below the steps draws the resolution and the rebound.',
          'Now, the tangent book: smooth contact, so A keeps 1.5 m/s along t, and B acquires no tangential part.',
          'So, the normal book with m₁ = 0.2 kg, m₂ = 0.4 kg, e = 0.8: A\u2019s normal part becomes (m₁ − e·m₂) × 2.598 / 0.6 = −0.5196 m/s — negative, a rebound along the normal — and B\u2019s becomes (1 + e) × m₁ × 2.598 / 0.6 = 1.5588 m/s.',
          'Hence glue the parts: A = 1.5 along t and 0.5196 back along n, giving components (0.30, 1.5588) — speed 1.587 m/s at 79.1° above the track; B = 1.5588 m/s along the line, at 30° below.',
          'The checks: x-book 0.2 × 0.30 + 0.4 × 1.35 = 0.06 + 0.54 = 0.6 kg·m s⁻¹ held; y-book 0.2 × 1.5588 − 0.4 × 0.7794 = 0.3118 − 0.3118 = 0 held. The striker climbs off the track — the heavier target shoved its normal part straight back.',
        ], answer: 'A: 1.587 m/s at 79.1° above the track; B: 1.559 m/s at 30° below; both momentum books close (x = 0.6, y = 0)', figures: [{ caption: 'the unequal pair, line of impact 30° to the track, e = 0.8: the 3 m/s resolve into 2.598 normal and 1.5 tangential; the normal machine leaves A a NEGATIVE normal part (−0.5196 m/s), so the light striker rebounds off the centre line and climbs to 79.1° above the track while B rides the line at 30° below.', svg: mech6ESvg(560, 300, 'The unequal pair: the incoming 3 metres per second resolves into a 2.598 normal part and a 1.5 tangential part along a line of impact 30 degrees to the track; with e = 0.8 the light striker rebounds along the normal and leaves at 79.1 degrees above the track while the heavy target rides the line at 30 degrees below', [
          mech6ETxt(280, 26, 'the unequal pair: line of impact 30° to the track, e = 0.8', 12, mech6EC.tealInk),
          mech6ELine(182.4, 102.5, 312.3, 177.5, mech6EC.amber, 2, '7 5'),
          mech6ETxt(120, 96, 'line of impact', 9.5, mech6EC.amber, 'start', '700'),
          mech6EArrow(125, 130, 230, 130, mech6EC.tealInk, 2.5),
          mech6ETxt(175, 118, 'u = 3 m/s', 10.5, mech6EC.tealInk),
          mech6ELine(230, 130, 308.7, 175.5, mech6EC.amber, 2, '5 4'),
          mech6ETxt(312, 196, 'uₙ = 2.598', 9.5, mech6EC.amber, 'start', '700'),
          mech6ELine(230, 130, 256.2, 84.5, mech6EC.teal, 2, '5 4'),
          mech6ETxt(226, 78, 'uₜ = 1.5', 9.5, mech6EC.teal, 'end', '700'),
          mech6EArrow(230, 130, 240.5, 75.4, mech6EC.green, 2.5),
          mech6ETxt(246, 68, 'A: 1.587 m/s', 10, mech6EC.green, 'start', '700'),
          mech6ETxt(246, 81, '79.1° above the track', 9.5, mech6EC.green, 'start', '400'),
          mech6EArrow(230, 130, 277.3, 157.3, mech6EC.red, 2.5),
          mech6ETxt(283, 168, 'B: 1.559 m/s', 10, mech6EC.red, 'start', '700'),
          mech6ETxt(283, 181, '30° below', 9.5, mech6EC.red, 'start', '400'),
          mech6ETxt(280, 230, 'x-book: 0.06 + 0.54 = 0.6 · y-book: 0.3118 − 0.3118 = 0', 10, mech6EC.tealInk),
          mech6ETxt(280, 262, 'A rebounds ALONG the normal — the light striker climbs off the track', 10.5, mech6EC.tealInk),
        ]) }] },
        { q: 'Exam-style (never a real past paper): a 10 m/s ball strikes a smooth wall at 45° to the face with e = 0.6. Find the outgoing angle, the outgoing speed, and the fraction of kinetic energy kept — then verify the wall\u2019s impulse direction.', solution: [
          'Resolve: the tangential part is 10 × cos 45° = 7.071 m/s along the face; the normal part is 10 × sin 45° = 7.071 m/s into the wall. The figure below the steps draws both rays and both component pairs.',
          'Now, the wall book: the tangential part passes untouched at 7.071 m/s; the normal part comes back at 0.6 × 7.071 = 4.243 m/s.',
          'So, tan θ′ = 4.243 / 7.071 = 0.6, hence θ′ = 30.96° from the wall — closer to the normal than the 45° arrival, as every e below 1 demands.',
          'Hence the out-speed is √(7.071² + 4.243²) = √(50 + 18) = √68 = 8.246 m/s, and the energy fraction kept is 68/100 = 0.68. The impulse check: the ball\u2019s momentum swung only along the normal — 7.071 in, 4.243 out, a swing of 11.314 m/s — while its tangential momentum never moved. A smooth wall shoves straight out of itself, exactly as the folded craft promises.',
        ], answer: 'θ′ = 30.96°, out-speed 8.246 m/s, energy kept 0.68 (32% paid); the impulse acts along the normal only', figures: [{ caption: 'the wall at 45° with e = 0.6: the tangential part 7.071 m/s passes untouched while the normal part 7.071 m/s comes back softened to 4.243 m/s — the ray leaves at 30.96° to the wall, pulled toward the normal, at 8.246 m/s.', svg: mech6ESvg(560, 300, 'A ball strikes a smooth wall at 45 degrees at 10 metres per second with restitution 0.6: the tangential part 7.071 passes untouched, the normal part comes back softened to 4.243, and the ray leaves at 30.96 degrees to the wall at 8.246 metres per second', [
          mech6ETxt(280, 26, 'the wall at 45°, e = 0.6 — out at 30.96°, speed 8.246 m/s', 12, mech6EC.tealInk),
          mech6ELine(440, 30, 440, 280, mech6EC.ink, 5),
          mech6ELine(444, 50, 458, 38, mech6EC.sep, 2),
          mech6ELine(444, 90, 458, 78, mech6EC.sep, 2),
          mech6ELine(444, 130, 458, 118, mech6EC.sep, 2),
          mech6ELine(444, 170, 458, 158, mech6EC.sep, 2),
          mech6ELine(444, 210, 458, 198, mech6EC.sep, 2),
          mech6ELine(444, 250, 458, 238, mech6EC.sep, 2),
          mech6ELine(330, 150, 446, 150, mech6EC.sep, 2, '6 4'),
          mech6ETxt(352, 140, 'the normal', 9.5, mech6EC.mid, 'middle', '400'),
          mech6ELine(348.1, 58.1, 348.1, 150, mech6EC.orange, 2, '5 4'),
          mech6ELine(348.1, 58.1, 440, 58.1, mech6EC.orange, 2, '5 4'),
          mech6EArrow(348.1, 58.1, 440, 150, mech6EC.teal, 2.5),
          mech6ETxt(338, 52, 'in: 10 m/s, 45°', 10.5, mech6EC.teal, 'end', '700'),
          mech6ETxt(340, 108, '7.071', 9.5, mech6EC.orange, 'end'),
          mech6ETxt(394, 50, '7.071', 9.5, mech6EC.orange),
          mech6ELine(440, 150, 440, 241.9, mech6EC.orange, 2, '5 4'),
          mech6ELine(440, 150, 384.8, 150, mech6EC.orange, 2, '5 4'),
          mech6EArrow(440, 150, 384.8, 241.9, mech6EC.green, 2.5),
          mech6ETxt(396, 256, 'out: 8.246 m/s', 10.5, mech6EC.green, 'start', '700'),
          mech6ETxt(428, 224, '7.071', 9.5, mech6EC.orange, 'end'),
          mech6ETxt(410, 142, '4.243', 9.5, mech6EC.orange),
          mech6EArc(440, 150, 40, -90, -135, mech6EC.mid, 2),
          mech6ETxt(420, 96, '45°', 10, mech6EC.mid, 'end'),
          mech6EArc(440, 150, 56, 90, 121, mech6EC.mid, 2),
          mech6ETxt(404, 224, '30.96°', 9.5, mech6EC.mid, 'end'),
          mech6ETxt(230, 265, 'tan θ′ = 0.6 × tan 45° = 0.6 · energy kept: 0.68', 10, mech6EC.tealInk),
        ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'Break the 90° law with mass: a 0.4 kg disc slides at 3 m/s and strikes a 0.2 kg disc at rest, elastically, along a line of impact 60° to the track (the register\u2019s geometry with unequal masses). Find both final velocities, and show the outgoing angle is no longer a right angle.', solution: [
          'Resolve along the contact: uₙ = 3 × cos 60° = 1.5 m/s, uₜ = 3 × sin 60° = 2.598 m/s along the tangent.',
          'Now, the tangent book: smooth contact — A keeps the full 2.598 m/s slide, untouched.',
          'So, the normal book, elastic with m₁ = 0.4 kg and m₂ = 0.2 kg: A\u2019s normal part becomes (m₁ − m₂)/(m₁ + m₂) × 1.5 = 0.5 m/s, and B\u2019s becomes 2m₁/(m₁ + m₂) × 1.5 = 2 m/s along the line.',
          'Hence glue: A = 2.598 along t plus 0.5 along n, components (2.5, 0.866) — speed √7 = 2.646 m/s at 19.1° above the track; B = 2 m/s at 60° below. The paths meet at 19.1° + 60° = 79.1°, well short of 90°: unequal masses leave the striker a slice of the normal, and the corner closes.',
          'The census: x-book 0.4 × 2.5 + 0.2 × 1.0 = 1.2 kg·m s⁻¹ held; energy 0.2 × 7 + 0.1 × 4 = 1.4 + 0.4 = 1.8 J, exactly the ½ × 0.4 × 9 J it started with — elastic, honestly.',
        ], answer: 'A: √7 = 2.646 m/s at 19.1° above; B: 2 m/s at 60° below; the outgoing angle is 79.1° — the 90° law broken by unequal masses' },
        { q: 'The closing triangle: in an elastic collision of identical discs, A arrives at 3 m/s and B waits at rest. Afterward the target is measured leaving at 1.5 m/s. Recover both outgoing angles from the momentum books alone.', solution: [
          'The energy book first: v_A′² + v_B′² = 3², so v_A′² = 9 − 2.25 = 6.75 and v_A′ = 2.598 m/s.',
          'Now, write the two books with both magnitudes known: 2.598 cos θ_A + 1.5 cos θ_B = 3 along x, and 2.598 sin θ_A = 1.5 sin θ_B along y — two equations, two unknown angles.',
          'So, square and add: the left sides combine to 6.75 + 2.25 + 2 × 2.598 × 1.5 × cos(θ_A + θ_B) and the right side to 9, which forces cos(θ_A + θ_B) = 0 — the 90° law, derived on the spot.',
          'Hence the triangle is right-angled with hypotenuse 3: by the cosine rule, the angle at the origin between the 3-side and the 2.598-side is arccos((9 + 6.75 − 2.25)/(2 × 3 × 2.598)) = arccos(0.866) = 30°. So A leaves at 30° above the track and B at 60° below — World 6E-2 recovered from one measured speed.',
        ], answer: 'θ_A = 30° above the track, θ_B = 60° below — the right-angled momentum triangle closes the problem' },
      ] },
      { level: 'L6', questions: [
        { q: 'The general oblique law: identical discs, elastic, target at rest, with the line of impact making an angle φ with the incoming velocity u. Prove that the striker leaves along the tangent at speed u·sin φ, the target leaves along the line of impact at u·cos φ, and the pair\u2019s energy shares are sin²φ and cos²φ — then check all three against World 6E-2 (φ = 60°).', solution: [
          'Resolve: uₙ = u cos φ along the line of impact, uₜ = u sin φ along the tangent.',
          'Now, the tangent book passes uₜ through untouched (smooth contact), and the elastic equal-mass exchange hands the whole normal part to the target — so A leaves with exactly uₜ = u sin φ along t, and B with uₙ = u cos φ along n.',
          'So, the angle between the outgoing paths is the angle between t and n, which is 90° by construction — the general 90° law, now a proof rather than a surprise.',
          'Hence the energy shares: A keeps ½m u² sin²φ and B carries ½m u² cos²φ, summing to ½m u² exactly, the elastic book.',
          'The check against the register, φ = 60°: A at 3 × sin 60° = 2.598 m/s along the tangent (30° above the track), B at 3 × cos 60° = 1.5 m/s along the line (60° below), shares sin²60° = 0.75 and cos²60° = 0.25 — 0.675 J and 0.225 J of the 0.9 J, every number the seat already banked. The bookends: φ = 0 is the head-on exchange (A stops, B takes all), and φ = 90° is no collision at all (the normal part is zero — a perfect miss).',
        ], answer: 'A: u·sin φ along the tangent; B: u·cos φ along the line; shares sin²φ and cos²φ; at φ = 60° this is World 6E-2 exactly (2.598 m/s and 1.5 m/s, 75% and 25%)' },
        { q: 'Derive the wall-bounce pair in full: for a ball meeting a smooth wall at angle θ to the face with restitution e, show tan θ′ = e·tan θ, show the out-speed factor is √(cos²θ + e²·sin²θ), and rewrite both for angles measured from the normal — then evaluate at the register\u2019s θ = 30°, e = 0.8 and at θ = 45°, e = 0.6.', solution: [
          'Resolve: the tangential part u cos θ passes untouched; the normal part u sin θ comes back as e·u sin θ.',
          'Now, the out-angle from the face: tan θ′ = (e·u sin θ)/(u cos θ) = e·tan θ. The out-speed: u·√(cos²θ + e²·sin²θ).',
          'So, rewrite from the normal: if α = 90° − θ is the arrival angle from the normal, then the normal part is u cos α and the tangential part is u sin α, giving tan α′ = tan α / e — the inverted form the angle trap warns about.',
          'Hence the e = 1 case: θ′ = θ and the factor is 1 — the law of reflection, the perfect mirror this craft contains.',
          'Evaluate: at θ = 30°, e = 0.8 — tan θ′ = 0.8 × 0.5774 = 0.4619, θ′ = 24.79°, factor √(0.75 + 0.64 × 0.25) = √0.91 = 0.9539, energy kept 0.91: the register\u2019s world in one line. At θ = 45°, e = 0.6 — tan θ′ = 0.6, θ′ = 30.96°, factor √(0.5 + 0.36 × 0.5) = √0.68 = 0.8246, energy kept 0.68: the battery\u2019s wall world, and the same pair of formulas prices both.',
        ], answer: 'tan θ′ = e·tan θ and v′ = u√(cos²θ + e²·sin²θ) from the face; tan α′ = tan α / e from the normal; register case 24.79° and 0.9539·u; second case 30.96° and 8.246 m/s from 10 m/s' },
      ] },
    ] },
  ],
}

export const lessonMech606: Lesson = {
  id: 'pmech-neutron-atom-collision',
  number: '6.6',
  title: 'Collision of a Neutron with an Atom',
  concepts: [
    'the head-on elastic machine at e = 1, target at rest',
    'the rebound law v1′ = ((m−M)/(m+M))·u',
    'the transfer fraction f = 4mM/(m+M)²',
    'the roster: hydrogen 1.000, deuterium 8/9, carbon 48/169, lead 0.01923',
    'moderation: 2 MeV → 0.025 eV, a factor 8×10⁷',
    'the census: carbon keeps 0.71598 per hit → about 55 hits',
    'head-on is the idealisation — real hits glance',
    'water and graphite moderate; lead loses',
  ],
  objectives: [
    'Set seat 6.4\u2019s one-dimensional machine to e = 1 with the target at rest and derive both closing laws — the rebound law v1′ = ((m−M)/(m+M))·u and the target law v2′ = 2m·u/(m+M) — checking that momentum and the elastic separation law both close on every row of the roster',
    'Derive the energy-transfer fraction f = 4mM/(m+M)² from the target law and prove the mass-matching law: f never exceeds 1, with equality only at M = m — the neutron stops dead only against its own twin',
    'Run the four-nucleus roster to scale: hydrogen f = 1.000 (v1′ = 0, the neutron stops), deuterium f = 8/9 = 0.8889 (v1′ = −u/3), carbon-12 f = 48/169 = 0.2840 (v1′ = −11u/13, rebounding at 0.8462u), lead-206 f = 0.01923 (v1′ = −205u/207)',
    'Price the moderation census honestly: from a fresh 2 MeV neutron to the thermal 0.025 eV is a factor of 8×10⁷; at 0.71598 kept per head-on carbon hit the walk takes n = ln(8×10⁷)/ln(1/0.71598) = 54.6 → about 55 hits, while hydrogen needs about 1 head-on hit and lead about 937',
    'Name the idealisation aloud — head-on is the best case, real moderation glances — and read the materials verdict in the register\u2019s own words: water and graphite moderate, lead loses',
    'Gather the chapter\u2019s six-seat ladder from impulse to the neutron register, and stand on the doorstep to chapter 7: the off-centre hit that makes things spin',
  ],
  prerequisites: ['pmech-two-dimensional-collisions'],
  sources: ['ncert-class-11-keph105-106', 'openstax-up1-ch9'],
  blocks: [
    { kind: 'heading', text: 'A Marble, a Wall, and a Reactor' },
    { kind: 'para', text: 'Picture a marble flying down a long corridor. At the far end waits a wall of bowling balls. CLACK — the marble bounces back at almost the same speed, and the wall does not care. Now picture the same marble arriving at another marble, sitting still. CLACK — this time the flying marble stops dead, and the resting one rolls away with everything. Same throw, same speed. Two different endings. The only thing that changed was the target. This seat is that one rule: how much energy a collision moves depends on how well the target matches your mass. And the stage is the biggest marble game we know — a nuclear reactor, which plays it for a living. The photograph beside this section looks into that world of engineered slowing; our marbles there are neutrons.' },
    { kind: 'image', src: '/figures/mechanics/mech6-6-moderator.webp', alt: 'A nuclear research reactor pool seen from the gallery above: deep blue water with a soft blue glow rising from a grid of fuel assemblies far below the surface, concrete walls and railings around.', caption: 'The engineered slowing, at scale. A research reactor pool: the fuel assemblies sit far below the surface, and their blue glow is the signature of a core at work. Every neutron born in that core arrives far too hot to be caught — about 2 MeV — and the water around the fuel is the moderator, a room of light marbles that tames each one to the thermal 0.025 eV register, hit after elastic hit.' },
    { kind: 'para', text: 'Here is the problem in one breath. A neutron is born inside the core with kinetic energy of about 2 MeV. The reactor cannot use it that hot. It needs the neutron slowed to about 0.025 eV — the thermal register, the gentle jostle of atoms at room temperature. Count the fall: 2 MeV is 2×10⁶ eV, and 2×10⁶ divided by 0.025 is 8×10⁷. Eighty million to one. A neutron cannot brake against empty space. It can only lose energy the marble way — hit after elastic hit, each one shaving a fraction off the account. So the real question of this seat is a counting question. How many hits, and against what?' },
    { kind: 'para', text: 'Two namings, then straight to the machine. The electron-volt (eV) is the nuclear world\u2019s energy coin — the energy one electron gains crossing a one-volt battery — and a MeV is a million of them. A neutron is the neutral particle from the nucleus, our marble; the nucleus it strikes is the target. Everything else is already yours from the ladder below. Seat 6.4 built the one-dimensional machine: momentum conservation plus the restitution law, two equations that close any direct impact. Seat 6.5 added the honesty: restitution acts only along the line of impact, and most real hits glance. This seat dials the machine to its purest setting — e = 1, perfectly elastic, target at rest — and asks the reactor\u2019s question: how much of the energy moves across, and how fast?' },
    { kind: 'callout', tone: 'definition', title: 'Moderator', text: 'A moderator is said to be a material of light nuclei packed around a reactor\u2019s fuel whose job is to slow fast neutrons to thermal energies by elastic collisions, while capturing as few of them as possible. In five-year-old words: a moderator is a soft landing built from balls the same size as the marble. A room of marbles stops a marble; a room of bowling balls just throws it back.' },
    { kind: 'para', text: 'One more door before the numbers. Why should a reactor want slow neutrons at all? Because the uranium nucleus catches a slow neutron far more readily than a fast one — a slow marble is an easy catch, a fast one blurs past. So the core is stuffed with moderator — water in most reactors, graphite in others — whose only job is to slow the newborn marbles down without eating them. Every number in this seat prices that choice of stuffing.' },
    { kind: 'terms', items: [
      { term: 'moderator', def: 'a material of light nuclei packed around reactor fuel whose job is to slow fast neutrons to thermal energies by elastic collisions while capturing as few as possible — water, heavy water and graphite are the standing choices' },
      { term: 'fast neutron', def: 'a freshly born neutron carrying about 2 MeV of kinetic energy — too hot for the catch the reactor wants done' },
      { term: 'thermal neutron', def: 'a neutron slowed until its energy matches the room-temperature jostle of the medium around it — about 0.025 eV, the register every reactor catch wants' },
      { term: 'electron-volt (eV)', def: 'the nuclear world\u2019s energy coin: the energy one electron gains crossing a one-volt battery; a MeV is a million eV, and 2 MeV is a fast neutron\u2019s birthright' },
      { term: 'head-on collision', def: 'the one-dimensional idealisation: both centres ride the line of impact, so the whole encounter happens along one axis — the best case an elastic hit can offer' },
      { term: 'energy-transfer fraction', def: 'the share f = 4mM/(m+M)² of a neutron\u2019s kinetic energy handed to the target nucleus in one head-on elastic hit with the target at rest' },
      { term: 'rebound law', def: 'the after-speed of a neutron that hits a resting nucleus of mass M head-on and elastically: v1′ = ((m−M)/(m+M))·u, where the sign of m − M decides bounce or plough' },
      { term: 'moderation', def: 'the slowing craft: the staircase of elastic hits that walks a neutron down from 2 MeV to the thermal 0.025 eV — a factor of 8×10⁷' },
    ] },
    { kind: 'heading', text: 'The Machine from Seat 6.4, Set to Full Bounce' },
    { kind: 'para', text: 'Recall the machine in three lines. Along the line of impact, momentum is conserved: the total p before equals the total p after, always, collision after collision. The restitution law prices the bounce: the separation speed after the hit equals e times the approach speed before it. Seat 6.3 taught the e-bands — e = 1 elastic, e = 0 sticky, most real hits in between. Now pin this seat\u2019s setting: $e = 1$, so the kinetic-energy books must balance to the last joule. Park the target at rest. Send the neutron in at speed u, its mass m against the nucleus\u2019s mass M. One dial remains — the mass ratio $M/m$ — and the whole story of moderation hides inside it.' },
    { kind: 'para', text: 'The solve is short enough to watch happen, and the derivation below runs it in three moves. The result is a pair of laws the rest of the seat leans on constantly: the rebound law for the neutron, and the target law for the nucleus. Read them slowly — the algebra is doing your intuition\u2019s work for you.' },
    { kind: 'derivation', title: 'Both laws in three moves', statement: 'A neutron of mass m arrives head-on at speed u at a nucleus of mass M sitting at rest. The hit is elastic, e = 1. Find both final speeds.', steps: [
      { label: 'momentum ledger', formula: 'm u = m v_1′ + M v_2′', explanation: 'Along the line of impact, the incoming momentum m·u is shared between the two outgoing momenta. The nucleus brought nothing to the meeting, so its incoming line is zero.' },
      { label: 'elastic separation', formula: 'v_2′ - v_1′ = e\\,(u - 0) = u', explanation: 'Seat 6.4\u2019s restitution law: after the hit, the separation speed equals e times the approach speed. With e = 1 and the target at rest, the whole approach was the neutron\u2019s u.' },
      { label: 'one unknown', formula: 'm u = m v_1′ + M\\,(u + v_1′)', explanation: 'Substitute v2′ = u + v1′ from the separation law into the momentum ledger, so a single unknown remains.' },
      { label: 'collect and solve', formula: 'v_1′ = \\frac{m - M}{m + M}\\,u, \\qquad v_2′ = \\frac{2m}{m + M}\\,u', explanation: 'Move the M·u across to find (m − M)u = (m + M)v1′; then v2′ = u + v1′ collapses to the target law. The whole elastic machine at a resting target is now two lines.' },
    ], result: 'v1′ = ((m−M)/(m+M))·u and v2′ = (2m/(m+M))·u — a negative v1′ means the neutron comes back the way it came.' },
    { kind: 'equation', latex: 'v_1′ = \\frac{m - M}{m + M}\\,u', note: 'the rebound law: the neutron\u2019s speed after a head-on elastic hit on a resting target — the sign of m − M decides whether it ploughs on or bounces back.' },
    { kind: 'equation', latex: 'v_2′ = \\frac{2m}{m + M}\\,u', note: 'the target law: the nucleus always ambles off forward, never faster than 2m/(m+M) of u — the heavier the target, the slower its walk.' },
    { kind: 'para', text: 'Read the rebound law like a story with three endings. If $M = m$ — matched masses — then $v_1′ = 0$: the neutron stops dead, the equal-mass exchange seat 6.4 first showed, now wearing nuclear clothes. If M is a little bigger than m, the fraction $(m - M)/(m + M)$ turns negative: the neutron comes back, slower. If M dwarfs m — the bowling-ball wall — the fraction runs toward −1: the neutron rebounds at almost its full arrival speed, and the giant target barely stirs. Speed survives. Energy, we are about to see, is another matter entirely.' },
    { kind: 'para', text: 'Now the reactor\u2019s real question. Speeds are bookkeeping; the job is energy. How much of the neutron\u2019s kinetic energy lands on the nucleus in one hit? The answer is one small fraction, sharp enough to run an industry on. The derivation closes in two steps straight from the target law.' },
    { kind: 'derivation', title: 'The transfer fraction', statement: 'How much of the neutron\u2019s kinetic energy does the nucleus take in one head-on elastic hit?', steps: [
      { label: 'the nucleus takes the target law', formula: 'K_2′ = \\tfrac{1}{2}\\,M\\left(\\tfrac{2m}{m+M}\\right)²u²', explanation: 'The nucleus leaves at v2′ = 2m·u/(m+M), so its account after the hit is half its mass times that speed squared.' },
      { label: 'divide by what the neutron brought', formula: 'f = \\frac{K_2′}{\\tfrac{1}{2} m u²} = \\frac{4mM}{(m+M)²}', explanation: 'The neutron arrived carrying ½mu². Divide the take by the stake and the halves cancel, the u² cancels, and the squared 2 leaves a 4 on top.' },
      { label: 'the kept share squares the rebound', formula: '1 - f = \\left(\\frac{m - M}{m + M}\\right)²', explanation: 'The neutron leaves at v1′, so its kept fraction is (v1′/u)². Because the hit is elastic, kept plus transferred must sum to one — and this identity closes exactly.' },
    ], result: 'f = 4mM/(m+M)², with 1 − f = ((m−M)/(m+M))² — transferred plus kept sums to one, the elastic promise kept to the last joule.' },
    { kind: 'equation', latex: 'f = \\frac{4mM}{(m+M)²}', note: 'the energy-transfer fraction: the share of the neutron\u2019s account that lands on the nucleus in one head-on elastic hit, target at rest.' },
    { kind: 'para', text: 'Look at what the fraction says. It depends on exactly one thing: the mass ratio. Not the speed, not the energy — only the masses. It is symmetric, too: a neutron of mass m hitting mass M pays the same fraction as a mass-M particle hitting a neutron at rest. Symmetric, peaked, and bounded. The peak is the whole secret, and it deserves its own box.' },
    { kind: 'callout', tone: 'theorem', title: 'The mass-matching law', text: 'Because $(m + M)^2 - 4mM = (m - M)^2$, which is never negative, the denominator of $f = 4mM/(m+M)^2$ never drops below its numerator: $f \\le 1$, always, with equality exactly at $M = m$. Matched masses trade the entire account; every mismatch leaves energy behind. That single inequality chooses every moderator ever built.' },
    { kind: 'formula', name: 'the rebound law', latex: 'v_1′ = \\frac{m - M}{m + M}\\,u', note: 'head-on, elastic, target at rest; negative means the neutron bounces back — hydrogen gives 0, carbon −11u/13, lead −205u/207.' },
    { kind: 'formula', name: 'the transfer fraction', latex: 'f = \\frac{4mM}{(m+M)²}', note: 'the share of the neutron\u2019s energy moved per hit: hydrogen 1.000, deuterium 8/9, carbon-12 48/169, lead-206 0.01923.' },
    { kind: 'formula', name: 'the moderation census', latex: 'n = \\frac{\\ln(8 \\times 10⁷)}{\\ln(1/(1-f))}', note: 'head-on hits from 2 MeV to the thermal 0.025 eV: hydrogen about 1, deuterium 9, carbon-12 about 55, lead-206 about 937.' },
    { kind: 'heading', text: 'The Roster: Four Targets, Four Fates' },
    { kind: 'para', text: 'Run the machine on four nuclei and the craft becomes a census. Hydrogen first — a lone proton, $M = m$ exactly. Deuterium next — heavy hydrogen, one proton and one neutron bound together, $M = 2m$. Carbon-12 third — graphite\u2019s atom, $M = 12m$. Lead-206 last — the heavy metal\u2019s heart, $M = 206m$. Four targets, four fates, all drawn to scale in the diagram below: the incoming arrow is the same u in every row, and every after-arrow is an honest fraction of it.' },
    { kind: 'figure', caption: 'the four head-on fates drawn to scale: the incoming arrow is the same u in every row, and each after-arrow is an honest fraction of it — hydrogen stops the neutron dead (v1′ = 0) while the proton leaves with the full u; deuterium returns it at u/3 and the deuteron takes 2u/3; carbon-12 rebounds it at 11u/13 = 0.8462u while the nucleus ambles at 2u/13; lead-206 sends it back at 205u/207 with the nucleus barely stirring at 2u/207; atom discs are sized by the cube root of mass.', svg: mech6FSvg(760, 484, 'Four head-on elastic collisions drawn to scale: a neutron of speed u strikes hydrogen, deuterium, carbon-12 and lead-206 nuclei at rest; after-speeds are shown as honest fractions of u — hydrogen stops the neutron, deuterium rebounds it at u third, carbon at 11 u over 13, lead at 205 u over 207', [
      mech6FTxt(380, 24, 'the four head-on fates, drawn to scale', 14, mech6FC.tealInk),
      mech6FTxt(380, 44, 'atom discs sized by the cube root of mass; every incoming arrow is the same u; after-arrows are honest fractions of u', 10, mech6FC.mid, 'middle', '400'),
      mech6FTxt(195, 66, 'BEFORE — target at rest', 10.5, mech6FC.mid, 'middle', '700'),
      mech6FTxt(560, 66, 'AFTER — speeds to scale', 10.5, mech6FC.mid, 'middle', '700'),
      mech6FBox(30, 78, 330, 92, mech6FC.white, mech6FC.sep, 10),
      mech6FTxt(44, 98, 'hydrogen (a proton)', 11.5, mech6FC.tealInk, 'start', '700'),
      mech6FTxt(44, 111, 'M = m — the twin', 10, mech6FC.mid, 'start', '400'),
      mech6FCircle(95, 124, 8.5, mech6FC.teal),
      mech6FTxt(95, 128, 'n', 11, mech6FC.white),
      mech6FCircle(255, 124, 7.5, mech6FC.panel, mech6FC.ink, 2),
      mech6FTxt(255, 128, 'M', 11, mech6FC.ink),
      mech6FArrow(106, 124, 176, 124, mech6FC.teal, 3),
      mech6FTxt(141, 138, 'u', 11, mech6FC.teal, 'middle', '700'),
      mech6FBox(390, 78, 340, 92, mech6FC.white, mech6FC.sep, 10),
      mech6FChip(432, 94, 'f = 1.000', mech6FC.teal, mech6FC.teal, mech6FC.white),
      mech6FCircle(480, 124, 8.5, mech6FC.teal),
      mech6FTxt(480, 128, 'n', 11, mech6FC.white),
      mech6FTxt(480, 111, 'v1′ = 0 — stops', 10, mech6FC.red, 'middle', '700'),
      mech6FCircle(640, 124, 7.5, mech6FC.panel, mech6FC.ink, 2),
      mech6FTxt(640, 128, 'M', 11, mech6FC.ink),
      mech6FArrow(653.5, 124, 723.5, 124, mech6FC.green, 3),
      mech6FTxt(688.5, 111, 'v2′ = u', 10, mech6FC.green, 'middle', '700'),
      mech6FTxt(480, 148, 'the proton takes all', 10, mech6FC.mid, 'middle', '400'),
      mech6FBox(30, 178, 330, 92, mech6FC.white, mech6FC.sep, 10),
      mech6FTxt(44, 198, 'deuterium', 11.5, mech6FC.tealInk, 'start', '700'),
      mech6FTxt(44, 211, 'M = 2m — heavy hydrogen', 10, mech6FC.mid, 'start', '400'),
      mech6FCircle(95, 224, 8.5, mech6FC.teal),
      mech6FTxt(95, 228, 'n', 11, mech6FC.white),
      mech6FCircle(255, 224, 9.45, mech6FC.panel, mech6FC.ink, 2),
      mech6FTxt(255, 228, 'M', 11, mech6FC.ink),
      mech6FArrow(106, 224, 176, 224, mech6FC.teal, 3),
      mech6FTxt(141, 238, 'u', 11, mech6FC.teal, 'middle', '700'),
      mech6FBox(390, 178, 340, 92, mech6FC.white, mech6FC.sep, 10),
      mech6FChip(432, 194, 'f = 0.8889', mech6FC.teal, mech6FC.teal, mech6FC.white),
      mech6FCircle(480, 224, 8.5, mech6FC.teal),
      mech6FTxt(480, 228, 'n', 11, mech6FC.white),
      mech6FArrow(465, 224, 441.7, 224, mech6FC.red, 3),
      mech6FTxt(453, 211, 'v1′ = −u/3', 10, mech6FC.red, 'middle', '700'),
      mech6FCircle(640, 224, 9.45, mech6FC.panel, mech6FC.ink, 2),
      mech6FTxt(640, 228, 'M', 11, mech6FC.ink),
      mech6FArrow(655.5, 224, 702.2, 224, mech6FC.green, 3),
      mech6FTxt(678.9, 211, 'v2′ = 2u/3', 10, mech6FC.green, 'middle', '700'),
      mech6FBox(30, 278, 330, 92, mech6FC.white, mech6FC.sep, 10),
      mech6FTxt(44, 298, 'carbon-12 (graphite)', 11.5, mech6FC.tealInk, 'start', '700'),
      mech6FTxt(44, 311, 'M = 12m — the workhorse', 10, mech6FC.mid, 'start', '400'),
      mech6FCircle(95, 324, 8.5, mech6FC.teal),
      mech6FTxt(95, 328, 'n', 11, mech6FC.white),
      mech6FCircle(255, 324, 17.17, mech6FC.panel, mech6FC.ink, 2),
      mech6FTxt(255, 328, 'M', 11, mech6FC.ink),
      mech6FArrow(106, 324, 176, 324, mech6FC.teal, 3),
      mech6FTxt(141, 338, 'u', 11, mech6FC.teal, 'middle', '700'),
      mech6FBox(390, 278, 340, 92, mech6FC.white, mech6FC.sep, 10),
      mech6FChip(432, 294, 'f = 0.2840', mech6FC.amber, mech6FC.amber, mech6FC.white),
      mech6FCircle(480, 324, 8.5, mech6FC.teal),
      mech6FTxt(480, 328, 'n', 11, mech6FC.white),
      mech6FArrow(465, 324, 405.8, 324, mech6FC.red, 3),
      mech6FTxt(435, 311, 'v1′ = −11u/13', 10, mech6FC.red, 'middle', '700'),
      mech6FCircle(640, 324, 17.17, mech6FC.panel, mech6FC.ink, 2),
      mech6FTxt(640, 328, 'M', 11, mech6FC.ink),
      mech6FArrow(663.2, 324, 674, 324, mech6FC.green, 3),
      mech6FTxt(668.6, 311, 'v2′ = 2u/13', 10, mech6FC.green, 'middle', '700'),
      mech6FBox(30, 378, 330, 92, mech6FC.white, mech6FC.sep, 10),
      mech6FTxt(44, 398, 'lead-206', 11.5, mech6FC.tealInk, 'start', '700'),
      mech6FTxt(44, 411, 'M = 206m — the wall', 10, mech6FC.mid, 'start', '400'),
      mech6FCircle(95, 424, 8.5, mech6FC.teal),
      mech6FTxt(95, 428, 'n', 11, mech6FC.white),
      mech6FCircle(255, 424, 44.29, mech6FC.panel, mech6FC.ink, 2),
      mech6FTxt(255, 428, 'M', 11, mech6FC.ink),
      mech6FArrow(106, 424, 176, 424, mech6FC.teal, 3),
      mech6FTxt(141, 438, 'u', 11, mech6FC.teal, 'middle', '700'),
      mech6FBox(390, 378, 340, 92, mech6FC.white, mech6FC.sep, 10),
      mech6FChip(432, 394, 'f = 0.01923', mech6FC.red, mech6FC.red, mech6FC.white),
      mech6FCircle(480, 424, 8.5, mech6FC.teal),
      mech6FTxt(480, 428, 'n', 11, mech6FC.white),
      mech6FArrow(465, 424, 395.7, 424, mech6FC.red, 3),
      mech6FTxt(430, 411, 'v1′ = −205u/207', 10, mech6FC.red, 'middle', '700'),
      mech6FCircle(640, 424, 44.29, mech6FC.panel, mech6FC.ink, 2),
      mech6FTxt(640, 428, 'M', 11, mech6FC.ink),
      mech6FArrow(690.3, 424, 691, 424, mech6FC.green, 3),
      mech6FTxt(704, 446, 'v2′ = 2u/207', 10, mech6FC.green, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Hydrogen is the perfect brake. With $M = m$ the transfer fraction is $f = 4m \\cdot m/(m + m)^2 = 1.000$ — every joule moves. The rebound law says $v_1′ = 0$: the neutron stops dead. The target law says the proton walks off with the full speed u. Check every book: momentum went from mu to 0 + mu, conserved; the separation is u − 0 = u, exactly the elastic promise; the energy ledger reads 2 MeV on the neutron before, 2 MeV on the proton after. One head-on hit ends the walk. That is the census line hydrogen: about 1 hit — a single perfect collision finishes the job.' },
    { kind: 'para', text: 'Deuterium is nearly as good — and much easier to keep whole. With $M = 2m$ the fraction is $f = 8/9 = 0.8889$: eight-ninths of the energy moves in one hit. The neutron rebounds at v1′ = −u/3, keeping exactly one-ninth — check it: the kept share is (v1′/u)² = (1/3)² = 1/9, and 1/9 + 8/9 = 1, the elastic promise holding to the digit. The deuterium nucleus — the deuteron, one proton and one neutron bound — ambles off at 2u/3. Heavy water, the moderator built from deuterium, is dearer to make than plain water; the census below prices whether that is worth paying.' },
    { kind: 'para', text: 'Carbon-12 is the honest workhorse. With $M = 12m$ the fraction is $f = 48/169 = 0.2840$ — under a third per hit. The neutron rebounds at v1′ = −11u/13, keeping (11/13)² = 121/169 = 0.71598 of its energy. The carbon nucleus, twelve times heavier, takes off at just 2u/13. The books close: −11/13 + 12 × 2/13 = u, momentum intact. Graphite — which is pure carbon — is cheap, sturdy under radiation, and easy to machine; reactor histories are full of it for exactly those reasons.' },
    { kind: 'para', text: 'Lead-206 is the cautionary tale. With $M = 206m$ the fraction collapses to $f = 0.01923$ — not two percent. The neutron rebounds at v1′ = −205u/207, keeping 205 of every 207 parts of its speed — almost the whole arrival speed, turned around. The lead nucleus barely stirs: 2u/207, a crawl. Momentum still closes exactly — −205/207 + 206 × 2/207 = u — but the energy ledger barely moves: the neutron keeps 0.98077 of everything it brought. A bowling-ball wall returns your speed and keeps your energy. The box below untangles that mix-up, because it trips almost everyone.' },
    { kind: 'table', caption: 'the roster in one place — every row a full run of the machine, every book checked', head: ['nucleus', 'mass M', 'transfer f', 'rebound v1′', 'target v2′', 'the fate in words'], rows: [
      ['hydrogen (a proton)', 'm', '1.000', '0 — it stops', 'u', 'the whole 2 MeV account moves across'],
      ['deuterium', '2m', '8/9 = 0.8889', '−u/3', '2u/3', 'eight-ninths moves; the neutron keeps 1/9'],
      ['carbon-12', '12m', '48/169 = 0.2840', '−11u/13 (0.8462u)', '2u/13', 'under a third moves; the neutron keeps 121/169 = 0.71598'],
      ['lead-206', '206m', '0.01923', '−205u/207 (0.9903u)', '2u/207', 'barely two percent moves; the neutron rebounds almost untouched'],
    ] },
    { kind: 'para', text: 'The four rows read even better as one curve. Plot the transfer fraction against the mass ratio and the shape tells the whole law: a single peak at the match, falling away on both sides — steeply toward the light mismatches, ruthlessly toward the heavy ones. The curve below is drawn to scale on a logarithmic mass axis, so hydrogen and deuterium get room to breathe while lead still gets its honest dot at 0.01923.' },
    { kind: 'figure', caption: 'the transfer fraction f = 4mM/(m+M)² across the roster, drawn to scale on a logarithmic mass axis: the curve peaks at exactly M = m (hydrogen, f = 1.000) and falls away on both sides — deuterium 8/9 = 0.8889, carbon-12 48/169 = 0.2840, lead-206 0.01923; matched masses trade everything, mismatched masses trade crumbs.', svg: mech6FSvg(760, 400, 'The transfer fraction f equals 4mM over m plus M squared, plotted against the mass ratio on a logarithmic axis: the curve peaks at one at M equals m for hydrogen, then falls through deuterium at 0.8889, carbon-12 at 0.2840 and lead-206 at 0.01923', [
      mech6FTxt(380, 24, 'the transfer fraction f = 4mM/(m+M)², drawn to scale', 14, mech6FC.tealInk),
      mech6FTxt(380, 42, 'mass axis logarithmic — the four roster points marked, the peak exactly at the match', 10, mech6FC.mid, 'middle', '400'),
      mech6FLine(90, 340, 730, 340, mech6FC.ink, 2.5),
      mech6FLine(90, 66, 90, 340, mech6FC.ink, 2.5),
      mech6FLine(90, 70, 730, 70, mech6FC.sep, 1.5, '6 4'),
      mech6FLine(90, 137.5, 730, 137.5, mech6FC.sep, 1.5, '6 4'),
      mech6FLine(90, 205, 730, 205, mech6FC.sep, 1.5, '6 4'),
      mech6FLine(90, 272.5, 730, 272.5, mech6FC.sep, 1.5, '6 4'),
      mech6FTxt(82, 73.5, '1.00', 10, mech6FC.ink, 'end', '700'),
      mech6FTxt(82, 141, '0.75', 10, mech6FC.mid, 'end', '400'),
      mech6FTxt(82, 208.5, '0.50', 10, mech6FC.mid, 'end', '400'),
      mech6FTxt(82, 276, '0.25', 10, mech6FC.mid, 'end', '400'),
      mech6FTxt(82, 337, '0', 10, mech6FC.mid, 'end', '400'),
      mech6FTxt(74, 52, 'f', 12, mech6FC.ink, 'end', '700'),
      ...mech6FCurve(90, 708, 70, 340, mech6FC.teal),
      mech6FLine(90, 340, 90, 70, mech6FC.tealInk, 1.5, '5 4'),
      mech6FLine(170.4, 340, 170.4, 100, mech6FC.tealInk, 1.5, '5 4'),
      mech6FLine(378.2, 340, 378.2, 263.3, mech6FC.tealInk, 1.5, '5 4'),
      mech6FLine(708, 340, 708, 334.8, mech6FC.tealInk, 1.5, '5 4'),
      mech6FCircle(90, 70, 5.5, mech6FC.white, mech6FC.teal, 3),
      mech6FCircle(170.4, 100, 5.5, mech6FC.white, mech6FC.teal, 3),
      mech6FCircle(378.2, 263.3, 5.5, mech6FC.white, mech6FC.amber, 3),
      mech6FCircle(708, 334.8, 5.5, mech6FC.white, mech6FC.red, 3),
      mech6FTxt(108, 62, 'hydrogen — f = 1.000', 11, mech6FC.teal, 'start', '700'),
      mech6FLine(174, 104, 198, 114, mech6FC.sep, 1.5),
      mech6FTxt(200, 118, 'deuterium — f = 8/9 = 0.8889', 11, mech6FC.tealInk, 'start', '700'),
      mech6FTxt(396, 258, 'carbon-12 — f = 48/169 = 0.2840', 11, mech6FC.amber, 'start', '700'),
      mech6FTxt(700, 320, 'lead-206 — f = 0.01923', 11, mech6FC.red, 'end', '700'),
      mech6FTxt(520, 96, 'matched masses trade everything;', 11, mech6FC.amber, 'middle', '600'),
      mech6FTxt(520, 114, 'mismatched masses trade crumbs', 11, mech6FC.amber, 'middle', '600'),
      mech6FLine(90, 340, 90, 346, mech6FC.ink, 2),
      mech6FLine(170.4, 340, 170.4, 346, mech6FC.ink, 2),
      mech6FLine(357.1, 340, 357.1, 346, mech6FC.ink, 2),
      mech6FLine(624.2, 340, 624.2, 346, mech6FC.ink, 2),
      mech6FLine(708, 340, 708, 346, mech6FC.ink, 2),
      mech6FTxt(90, 360, '1', 10, mech6FC.ink),
      mech6FTxt(170.4, 360, '2', 10, mech6FC.ink),
      mech6FTxt(357.1, 360, '10', 10, mech6FC.ink),
      mech6FTxt(624.2, 360, '100', 10, mech6FC.ink),
      mech6FTxt(708, 360, '206', 10, mech6FC.ink),
      mech6FTxt(410, 384, 'M/m — the target\u2019s mass counted in neutron masses (logarithmic scale)', 10, mech6FC.mid, 'middle', '400'),
    ]) },
    { kind: 'para', text: 'Two readings of the curve are worth carrying in your pocket. First: the peak is exactly one. At $M = m$ the fraction touches 1.000 and nowhere else — the mass-matching law made visible. Second: the fall toward heavy targets is brutal. Twelve times the neutron\u2019s mass buys 0.2840; two hundred and six times buys 0.01923 — almost a fifteen-fold drop for seventeen times the mass. Between carbon and lead there is no cliff, only a long merciless slide, and that slide is why the moderator shelf holds light things only.' },
    { kind: 'callout', tone: 'warn', title: 'The heavy-mirror mix-up', text: 'A wall returns your speed; it does not take your energy. The neutron bouncing off lead-206 comes back at 205/207 of its speed — yet it has paid only f = 0.01923 of its energy, because energy grows as the SQUARE of speed. Momentum flips sign cheaply; kinetic energy barely notices. The mix-up trips exam rooms every year: it bounced back fast, so it must have lost a lot — no. Fast rebound and big loss are opposites here: hydrogen stops the neutron dead, no rebound at all, and takes everything.' },
    { kind: 'heading', text: 'The Census: Counting the Hits' },
    { kind: 'para', text: 'Now count. The neutron starts at 2 MeV and must reach 0.025 eV — a factor of 8×10⁷ in energy. Each head-on hit multiplies what remains by the keep factor 1 − f. Carbon keeps 1 − 48/169 = 121/169 = 0.71598 per hit, so after n hits the account holds 2×10⁶ × 0.71598ⁿ eV. The census question is simple: how many hits until that falls below the thermal line? Logs answer it in one line, and the worked walk below runs the line.' },
    { kind: 'example', title: 'the carbon census — how many head-on hits from 2 MeV to thermal?', steps: [
      'Sol. A fresh neutron carries 2 MeV = 2×10⁶ eV; thermal means 0.025 eV, so the account must fall by the factor 2×10⁶/0.025 = 8×10⁷.',
      'Each head-on carbon hit transfers f = 48/169, so the neutron keeps 1 − f = 121/169 = 0.71598 of its energy per hit — the per-hit keep factor.',
      'After n hits the account reads E = 2×10⁶ × 0.71598ⁿ eV; thermal demands 0.71598ⁿ ≤ 1/(8×10⁷).',
      'Now, take natural logs: n = ln(8×10⁷)/ln(1/0.71598) = 54.6 — the register\u2019s census value.',
      'Hence about 55 head-on hits: fifty-five perfect bullseyes in a row, which is exactly why the honest note below matters.',
    ], answer: 'n = ln(8×10⁷)/ln(1/0.71598) = 54.6 → about 55 head-on hits' },
    { kind: 'para', text: 'The staircase below draws the walk honestly on a logarithmic ladder: every gridline is a factor of ten, and the carbon path is a true staircase of fifty-five small steps, each worth a factor of 0.71598. Hydrogen\u2019s one perfect hit falls straight to the thermal line. Deuterium\u2019s nine bigger steps cross it just before the ninth. Lead\u2019s slope is a ski run of about 937 tiny hits. Watch how the light materials take the express lane and the heavy one takes the scenic route to nowhere.' },
    { kind: 'figure', caption: 'the moderation staircase on an honest logarithmic ladder: a 2 MeV neutron falls to the thermal 0.025 eV (a factor 8×10⁷); carbon keeps 0.71598 per head-on hit, crossing thermal just before hit 55; deuterium keeps 1/9 per hit and crosses just before hit 9; hydrogen\u2019s single perfect hit (f = 1.000) drops it straight to thermal; lead keeps 0.98077 per hit — about 937 head-on hits, a ski slope, not a staircase.', svg: mech6FSvg(760, 480, 'The moderation staircase on a logarithmic energy ladder from 2 MeV down to the thermal 0.025 eV: carbon takes a staircase of 55 steps each keeping factor 0.71598, deuterium takes 9 steps each keeping one ninth, hydrogen drops straight down in one hit, and lead would need about 937 hits', [
      mech6FTxt(380, 24, 'the moderation staircase — an honest logarithmic ladder', 14, mech6FC.tealInk),
      mech6FTxt(380, 42, 'from 2 MeV to the thermal 0.025 eV, a factor 8×10⁷ down; every gridline is ten times the one below', 10, mech6FC.mid, 'middle', '400'),
      mech6FLine(90, 70, 90, 420, mech6FC.ink, 2.5),
      mech6FLine(90, 101.4, 730, 101.4, mech6FC.sep, 1.5, '6 4'),
      mech6FLine(90, 139.4, 730, 139.4, mech6FC.sep, 1.5, '6 4'),
      mech6FLine(90, 177.4, 730, 177.4, mech6FC.sep, 1.5, '6 4'),
      mech6FLine(90, 215.4, 730, 215.4, mech6FC.sep, 1.5, '6 4'),
      mech6FLine(90, 253.4, 730, 253.4, mech6FC.sep, 1.5, '6 4'),
      mech6FLine(90, 291.4, 730, 291.4, mech6FC.sep, 1.5, '6 4'),
      mech6FLine(90, 329.4, 730, 329.4, mech6FC.sep, 1.5, '6 4'),
      mech6FLine(90, 367.4, 730, 367.4, mech6FC.sep, 1.5, '6 4'),
      mech6FLine(90, 405.4, 730, 405.4, mech6FC.sep, 1.5, '6 4'),
      mech6FTxt(82, 104.9, '10⁶', 10, mech6FC.mid, 'end', '400'),
      mech6FTxt(82, 142.9, '10⁵', 10, mech6FC.mid, 'end', '400'),
      mech6FTxt(82, 180.9, '10⁴', 10, mech6FC.mid, 'end', '400'),
      mech6FTxt(82, 218.9, '10³', 10, mech6FC.mid, 'end', '400'),
      mech6FTxt(82, 256.9, '10²', 10, mech6FC.mid, 'end', '400'),
      mech6FTxt(82, 294.9, '10', 10, mech6FC.mid, 'end', '400'),
      mech6FTxt(82, 332.9, '1', 10, mech6FC.mid, 'end', '400'),
      mech6FTxt(82, 370.9, '10⁻¹', 10, mech6FC.mid, 'end', '400'),
      mech6FTxt(82, 408.9, '10⁻²', 10, mech6FC.mid, 'end', '400'),
      mech6FTxt(82, 58, 'eV', 10, mech6FC.ink, 'end', '700'),
      mech6FLine(90, 90, 730, 90, mech6FC.teal, 2),
      mech6FChip(140, 90, '2 MeV — fast', mech6FC.teal, mech6FC.teal, mech6FC.white),
      mech6FLine(90, 390.3, 730, 390.3, mech6FC.red, 2.5, '7 5'),
      mech6FChip(200, 390.3, '0.025 eV — thermal', mech6FC.red, mech6FC.red, mech6FC.white),
      ...mech6FStair(200, 90, 55, 4.6, 5.516, mech6FC.teal, 2.5),
      mech6FBadge(204.6, 95.5, '1', mech6FC.teal),
      mech6FBadge(246, 145.2, '10', mech6FC.teal),
      mech6FBadge(315, 227.9, '25', mech6FC.teal),
      mech6FBadge(384, 310.6, '40', mech6FC.teal),
      mech6FBadge(453, 393.3, '55', mech6FC.teal),
      mech6FChip(360, 112, 'carbon-12: keeps 0.71598 per hit', mech6FC.amber, mech6FC.amber, mech6FC.white),
      mech6FLine(470, 90, 470, 390.3, mech6FC.teal, 2.5, '7 5'),
      mech6FBadge(470, 390.3, '1', mech6FC.teal),
      mech6FTxt(470, 414, 'hydrogen: 1 head-on hit stops it', 10, mech6FC.teal, 'middle', '700'),
      ...mech6FStair(540, 90, 9, 13, 36.25, mech6FC.amber, 2.5),
      mech6FBadge(657, 416.3, '9', mech6FC.amber),
      mech6FTxt(657, 442, 'deuterium: keeps 1/9 per hit', 10, mech6FC.amber, 'middle', '700'),
      mech6FTxt(645, 62, 'lead-206: keeps 0.98077 per hit —', 10, mech6FC.red, 'middle', '600'),
      mech6FTxt(645, 76, 'a ski slope of about 937 hits: it loses', 10, mech6FC.red, 'middle', '600'),
      mech6FTxt(380, 464, 'each path crosses the thermal line between its last full hit and the next — the raw counts are 54.6 and 8.28', 10, mech6FC.mid, 'middle', '400'),
    ]) },
    { kind: 'callout', tone: 'definition', title: 'Thermal neutron', text: 'A thermal neutron is said to be a neutron slowed until its kinetic energy matches the thermal jostle of the medium around it — about 0.025 eV at room temperature, the register every reactor\u2019s catch wants. In five-year-old words: the marble has stopped being a throw and become a gentle bob — no faster than the air around it, easy for the big uranium catch-mitt to close on.' },
    { kind: 'para', text: 'Read the three moderators straight off the ladder. Hydrogen: about 1 head-on hit — one perfect bullseye stops the neutron cold, and stopped is thermal, in this idealisation. Deuterium: the raw count is ln(8×10⁷)/ln 9 = 8.28, so nine hits — the eighth still leaves 0.0465 eV, just above the line, and the ninth lands at 0.00516 eV, below it. Carbon: the register\u2019s 54.6 → about 55. Lead: about 937 — a number so bad it damns the material all by itself. And every one of these counts is a floor, as the box below insists.' },
    { kind: 'callout', tone: 'warn', title: 'Head-on is the idealisation', text: 'Every count above assumes the perfect bullseye: centres aligned, the full fraction f collected. Real neutrons mostly glance — seat 6.5\u2019s oblique geometry, where only the line-of-impact component pays. A glancing hit transfers less than f, so real moderation needs more hits than the census says. The counts are the floor, not the forecast — and they still rank the materials correctly: light wins, heavy loses. That is the honest note this seat keeps repeating: water and graphite moderate; lead loses.' },
    { kind: 'heading', text: 'The Materials Table' },
    { kind: 'para', text: 'Gather the census into one table-figure and the reactor engineer\u2019s choice writes itself. The bars below are the transfer fractions drawn to scale — full width is the whole account, f = 1.000. The verdict chips carry the industry\u2019s judgement. And notice what the table does NOT say: it does not crown heavy water for transferring less per hit — deuterium\u2019s edge lives on a different line of the engineering ledger, the capture one, which honest naming deserves aloud.' },
    { kind: 'figure', caption: 'the moderator-materials census as a table-figure: bars show the energy share taken per head-on hit, drawn to scale (full width = f = 1.000) — hydrogen 1.000, deuterium 8/9 = 0.8889, carbon-12 48/169 = 0.2840, lead-206 0.01923 — with the rebound law and the verdict chips: water and graphite moderate; lead loses.', svg: mech6FSvg(760, 348, 'The moderator materials census: bars show the per-hit energy share taken to scale — hydrogen 1.000, deuterium 0.8889, carbon 0.2840, lead 0.01923 — with rebound speeds and the verdicts: water and graphite moderate, lead loses', [
      mech6FTxt(380, 24, 'the moderator census — bars to scale, verdicts honest', 14, mech6FC.tealInk),
      mech6FTxt(44, 62, 'material', 10.5, mech6FC.mid, 'start', '700'),
      mech6FTxt(250, 62, 'f taken per head-on hit (full width = 1.000)', 10.5, mech6FC.mid, 'start', '700'),
      mech6FTxt(612, 62, 'rebound', 10.5, mech6FC.mid, 'start', '700'),
      mech6FTxt(695, 62, 'verdict', 10.5, mech6FC.mid, 'middle', '700'),
      mech6FBox(30, 76, 700, 58, mech6FC.white, mech6FC.sep, 8),
      mech6FTxt(44, 100, 'light water (hydrogen)', 11.5, mech6FC.tealInk, 'start', '700'),
      mech6FTxt(44, 120, 'nucleus: a proton, M = m', 10, mech6FC.mid, 'start', '400'),
      mech6FBox(250, 92, 300, 26, mech6FC.teal, mech6FC.ink, 4),
      mech6FTxt(558, 110, 'f = 1.000', 11, mech6FC.ink, 'start', '700'),
      mech6FTxt(612, 100, 'v1′ = 0', 10.5, mech6FC.ink, 'start', '600'),
      mech6FTxt(612, 120, 'keeps 0 — stops', 10, mech6FC.mid, 'start', '400'),
      mech6FChip(695, 88, 'moderates', mech6FC.teal, mech6FC.teal, mech6FC.white),
      mech6FBox(30, 141, 700, 58, mech6FC.white, mech6FC.sep, 8),
      mech6FTxt(44, 165, 'heavy water (deuterium)', 11.5, mech6FC.tealInk, 'start', '700'),
      mech6FTxt(44, 185, 'nucleus: M = 2m', 10, mech6FC.mid, 'start', '400'),
      mech6FBox(250, 157, 266.7, 26, mech6FC.teal, mech6FC.ink, 4),
      mech6FTxt(524.7, 175, 'f = 8/9 = 0.8889', 11, mech6FC.ink, 'start', '700'),
      mech6FTxt(612, 165, '−u/3', 10.5, mech6FC.ink, 'start', '600'),
      mech6FTxt(612, 185, 'keeps 1/9', 10, mech6FC.mid, 'start', '400'),
      mech6FChip(695, 153, 'moderates', mech6FC.teal, mech6FC.teal, mech6FC.white),
      mech6FBox(30, 206, 700, 58, mech6FC.white, mech6FC.sep, 8),
      mech6FTxt(44, 230, 'graphite (carbon-12)', 11.5, mech6FC.tealInk, 'start', '700'),
      mech6FTxt(44, 250, 'nucleus: M = 12m', 10, mech6FC.mid, 'start', '400'),
      mech6FBox(250, 222, 85.2, 26, mech6FC.amber, mech6FC.ink, 4),
      mech6FTxt(343.2, 240, 'f = 48/169 = 0.2840', 11, mech6FC.ink, 'start', '700'),
      mech6FTxt(612, 230, '−11u/13', 10.5, mech6FC.ink, 'start', '600'),
      mech6FTxt(612, 250, 'keeps 0.71598', 10, mech6FC.mid, 'start', '400'),
      mech6FChip(695, 218, 'moderates', mech6FC.teal, mech6FC.teal, mech6FC.white),
      mech6FBox(30, 271, 700, 58, mech6FC.white, mech6FC.sep, 8),
      mech6FTxt(44, 295, 'lead (lead-206)', 11.5, mech6FC.tealInk, 'start', '700'),
      mech6FTxt(44, 315, 'nucleus: M = 206m', 10, mech6FC.mid, 'start', '400'),
      mech6FBox(250, 287, 5.8, 26, mech6FC.red, mech6FC.ink, 2),
      mech6FTxt(263.8, 305, 'f = 0.01923', 11, mech6FC.ink, 'start', '700'),
      mech6FTxt(612, 295, '−205u/207', 10.5, mech6FC.ink, 'start', '600'),
      mech6FTxt(612, 315, 'keeps 0.98077', 10, mech6FC.mid, 'start', '400'),
      mech6FChip(695, 283, 'loses', mech6FC.red, mech6FC.red, mech6FC.white),
      mech6FTxt(380, 342, 'the honest note: real collisions glance, so real counts run higher — water and graphite moderate; lead loses', 10, mech6FC.mid, 'middle', '400'),
    ]) },
    { kind: 'para', text: 'The capture column deserves its honest sentence. A moderator that slows neutrons beautifully but eats them is a bad moderator. Hydrogen is the fastest brake on the roster and also the hungriest — light-water cores pay for that speed with fuel enriched a little more. Deuterium grabs far less, which is why heavy-water reactors can run on ordinary uranium. Graphite grabs little and stands up to heat and radiation — the choice of the earliest cores and some working today. Lead bounces, grabs and loses on every line of the table: no reactor moderates with it.' },
    { kind: 'table', caption: 'the moderator census — head-on hits needed from 2 MeV to the thermal 0.025 eV', head: ['material', 'nucleus', 'f per hit', 'keeps per hit', 'head-on hits to thermal', 'verdict'], rows: [
      ['light water', 'hydrogen (M = m)', '1.000', '0.000', 'about 1', 'moderates'],
      ['heavy water', 'deuterium (M = 2m)', '8/9 = 0.8889', '1/9 = 0.1111', '9 (8.28 raw)', 'moderates'],
      ['graphite', 'carbon-12 (M = 12m)', '48/169 = 0.2840', '121/169 = 0.71598', '54.6 → about 55', 'moderates'],
      ['lead', 'lead-206 (M = 206m)', '0.01923', '0.98077', 'about 937', 'loses'],
    ] },
    { kind: 'heading', text: 'The Chapter Ladder, Gathered' },
    { kind: 'para', text: 'This seat is the chapter\u2019s close, and closing means gathering. Six seats built one craft, each rung carrying the one before it. Here is the whole ladder in six lines — the same walk you climbed, seen from the top:' },
    { kind: 'list', ordered: true, items: [
      'Impulse and Restatement — force over time is momentum\u2019s bill: J = Δp, the second law restated for a whole push',
      'Centre of Mass and Linear Momentum — the system\u2019s diplomat: x_cm the weighted middle, p_total = M·v_cm, conserved because internal forces cancel in third-law pairs',
      'Collision Taxonomy — the e-bands: elastic e = 1, inelastic 0 < e < 1, sticky e = 0; momentum always conserved, kinetic energy only by exception',
      'General Equation for Direct Impact — the machine: momentum plus restitution closing any 1D impact; the equal-mass exchange, the rest-target share',
      'Two-Dimensional Collisions — the plane: momentum per component, restitution only along the line of impact, the identical-pair right-angle law',
      'Collision of a Neutron with an Atom — the register: the machine at e = 1, f = 4mM/(m+M)², the moderator census, and the honest note that real hits glance',
    ] },
    { kind: 'para', text: 'Look how the neutron seat spends the whole inheritance. The 2 MeV neutron is a momentum problem first — 6.1\u2019s impulse pays for every bounce it will ever take. The core\u2019s total momentum sits calmly in its centre of mass (6.2) while the collisions rage inside it. Each hit is classified by the taxonomy (6.3): moderation lives in the elastic band, e = 1, chosen exactly because elastic hits waste nothing. The solve itself is 6.4\u2019s machine, dialled to full bounce. The honesty about glancing hits is 6.5\u2019s geometry. And the census that chooses the materials is arithmetic on all of it. One craft, six rungs, one neutron — the chapter\u2019s promise, kept.' },
    { kind: 'para', text: 'The ladder figure below gathers the six rungs with their gifts. Read it bottom-left to top-right: each arrow is the chapter\u2019s own order of learning, and the amber badge at the top is where you are standing right now.' },
    { kind: 'figure', caption: 'the six-seat ladder gathered: impulse restated the law, the centre of mass found the diplomat, the taxonomy priced the bounce, the 1D machine solved the line, the 2D method kept the books per component — and this seat spent the whole inheritance on one neutron; the next door is ch.7\u2019s rotational dynamics, the hit that makes things spin.', svg: mech6FSvg(760, 250, 'The six-seat ladder of chapter six gathered: impulse, centre of mass, the collision taxonomy, the one-dimensional machine, two-dimensional bookkeeping and the neutron register, climbing from bottom left to top right, with the doorstep to chapter seven rotational dynamics at the top left', [
      mech6FTxt(380, 24, 'the six-seat ladder, gathered — and the doorstep beyond', 14, mech6FC.tealInk),
      mech6FChip(230, 52, 'next door: ch.7 — rotational dynamics', mech6FC.amber, mech6FC.amber, mech6FC.white),
      mech6FTxt(230, 80, 'the off-centre hit: momentum\u2019s turning twin, angular momentum', 10, mech6FC.mid, 'middle', '400'),
      mech6FTxt(90, 181, '6.1', 9.5, mech6FC.mid),
      mech6FBadge(90, 195, '1', mech6FC.teal),
      mech6FChip(90, 223, 'impulse J = Δp', mech6FC.panel, mech6FC.sep, mech6FC.ink),
      mech6FTxt(210, 155, '6.2', 9.5, mech6FC.mid),
      mech6FBadge(210, 169, '2', mech6FC.teal),
      mech6FChip(210, 197, 'the centre of mass', mech6FC.panel, mech6FC.sep, mech6FC.ink),
      mech6FTxt(330, 129, '6.3', 9.5, mech6FC.mid),
      mech6FBadge(330, 143, '3', mech6FC.teal),
      mech6FChip(330, 171, 'the e-taxonomy', mech6FC.panel, mech6FC.sep, mech6FC.ink),
      mech6FTxt(450, 103, '6.4', 9.5, mech6FC.mid),
      mech6FBadge(450, 117, '4', mech6FC.teal),
      mech6FChip(450, 145, 'the 1D machine', mech6FC.panel, mech6FC.sep, mech6FC.ink),
      mech6FTxt(570, 77, '6.5', 9.5, mech6FC.mid),
      mech6FBadge(570, 91, '5', mech6FC.teal),
      mech6FChip(570, 119, '2D bookkeeping', mech6FC.panel, mech6FC.sep, mech6FC.ink),
      mech6FTxt(690, 51, '6.6', 9.5, mech6FC.mid),
      mech6FBadge(690, 65, '6', mech6FC.amber),
      mech6FChip(690, 93, 'the neutron register', mech6FC.panel, mech6FC.sep, mech6FC.ink),
      mech6FArrow(99, 191, 200, 173, mech6FC.mid, 2),
      mech6FArrow(219, 165, 321, 147, mech6FC.mid, 2),
      mech6FArrow(339, 139, 441, 121, mech6FC.mid, 2),
      mech6FArrow(459, 113, 561, 95, mech6FC.mid, 2),
      mech6FArrow(579, 87, 681, 69, mech6FC.mid, 2),
      mech6FTxt(460, 242, 'momentum\u2019s book closes; the spinning book opens', 10, mech6FC.mid, 'middle', '400'),
    ]) },
    { kind: 'para', text: 'And the doorstep is already under your feet. Every collision so far hit the centre — or treated the body as a point mass. Strike a resting rod dead-centre and it slides away, translation only, and this chapter\u2019s craft suffices. Strike the same rod off-centre and it slides AND spins. The spin needs new books: angular momentum, momentum\u2019s turning twin; torque, force\u2019s turning twin; moment of inertia, mass\u2019s turning twin. That is chapter 7 — rotational dynamics — opening with the same method you now own: write the books, conserve what the symmetry protects, and let the ledger do the arguing. The ice-skater\u2019s spin, the rolling wheel, the toppling tower: all of them wait one door down, and every one of them starts with a collision like the ones you can now price.' },
    { kind: 'para', text: 'A last word on the honest habit, because this chapter ends where physics honesty begins. The census said about 55, about 9, about 937 — and every one of those numbers is a floor, the perfect-aim count. The real reactor glances, scatters, and still works, because the engineer\u2019s margin lives in the gap between the idealisation and the world. You now own both ends of that gap: the clean machine that computes the floor, and the honest note that names the distance to the world. Momentum\u2019s book is closed. The spinning book opens next door.' },
    { kind: 'quiz', title: 'Checkpoint — the moderator\u2019s five reads', items: [
      { q: 'A 2 MeV neutron hits each of these nuclei head-on, elastically, nucleus at rest. Which single hit takes the BIGGEST share of its energy?', options: [
        'hydrogen (M = m) — f = 1.000, the neutron stops dead',
        'carbon-12 (M = 12m) — the bigger atom should take more',
        'lead-206 (M = 206m) — the heaviest wall must soak up the most',
        'deuterium (M = 2m) — the middle mass wins by compromise',
      ], answer: 0, explain: 'The transfer fraction f = 4mM/(m+M)² peaks exactly where the masses match: hydrogen gives f = 1.000 — the equal-mass exchange of seat 6.4, with the neutron stopped dead. Deuterium takes 8/9 = 0.8889, carbon only 48/169 = 0.2840, lead a dismal 0.01923: a heavy target returns momentum, not energy.' },
      { q: 'The rebound law reads v1′ = ((m−M)/(m+M))·u. A neutron bounces head-on and elastically off carbon-12 (M = 12m). After the hit the neutron moves', options: [
        'forward at 11u/13 — the heavy atom sweeps it along',
        'not at all — every elastic target stops a neutron',
        'backward at u/13 — a heavy atom barely pushes back',
        'backward at 11u/13 = 0.8462u — nearly its arrival speed',
      ], answer: 3, explain: 'v1′ = ((m − 12m)/(m + 12m))·u = −11u/13: the minus sign is the bounce, and 11/13 = 0.8462 keeps almost all the SPEED — while losing over 70 percent of the ENERGY, because energy grows as speed squared and the kept share is (11/13)² = 0.71598. Option B is hydrogen\u2019s fate; options A and C misread the fraction and its sign.' },
      { q: 'In one head-on elastic hit with the target at rest, the fraction of the neutron\u2019s kinetic energy handed to the nucleus is', options: [
        'f = mM/(m+M)²',
        'f = 2mM/(m+M)',
        'f = 4mM/(m+M)²',
        'f = 4mM/(m+M)',
      ], answer: 2, explain: 'The nucleus leaves at v2′ = 2m·u/(m+M), so its take is ½M(2m/(m+M))²u² against the stake ½mu² — the squared 2 supplies the 4, and the denominator squares with it. Option A forgets the 4; options B and D leave the denominator un-squared, which no energy ratio can survive.' },
      { q: 'The moderation census: a fresh 2 MeV neutron must reach the thermal 0.025 eV. The energy factor it must shed is', options: [
        '8×10⁵',
        '8×10⁶',
        '8×10⁷',
        '8×10⁸',
      ], answer: 2, explain: '2 MeV is 2×10⁶ eV, and 2×10⁶ divided by 0.025 eV is 8×10⁷ — eighty million to one. That is why the census matters: at 0.71598 kept per head-on carbon hit, the walk takes ln(8×10⁷)/ln(1/0.71598) = 54.6 → about 55 hits. Options A, B and D are decade slips of the same division.' },
      { q: 'Why do real moderators choose light nuclei — the water of a light-water core, the graphite of others — and never lead?', options: [
        'light nuclei sit near the neutron\u2019s own mass, so each hit takes a big share; lead takes only 0.01923 and tends to swallow neutrons instead',
        'lead is too hard a wall, so neutrons fly straight through without touching it',
        'lead atoms are unstable and would melt the core',
        'lead nuclei move so fast they would speed the neutron up',
      ], answer: 0, explain: 'The mass-matching law: f = 4mM/(m+M)² is generous only when M ≈ m. Hydrogen takes 1.000, deuterium 8/9, carbon 0.2840, lead only 0.01923 per perfect hit — and real lead also captures neutrons, so it loses twice. Neutrons DO bounce off lead (option B invents a miss); options C and D are made-up physics.' },
    ] },
    { kind: 'exercises', title: 'Exercises — the register in six grades', sets: [
      { level: 'L1', questions: [
        { q: 'Put M = m into the transfer fraction f = 4mM/(m+M)² and the rebound law v1′ = ((m−M)/(m+M))·u. What does one head-on elastic hit on a hydrogen nucleus do to a 2 MeV neutron?', solution: [
          'Sol. The fraction first: f = 4m·m/(m + m)² = 4m²/4m² = 1.000 — the whole account moves.',
          'Now, the rebound law: v1′ = ((m − m)/(m + m))·u = 0 — the neutron stops dead on the spot.',
          'So, the target law gives v2′ = 2m·u/(m + m) = u: the proton leaves carrying the full 2 MeV — the equal-mass exchange of seat 6.4, priced in MeV.',
        ], answer: 'f = 1.000 and v1′ = 0 — the neutron stops; the proton takes the whole 2 MeV' },
        { q: 'A neutron hits deuterium (M = 2m) head-on, elastically. Compute the transfer fraction, then say what share the neutron keeps, and check that share against the rebound law.', solution: [
          'Sol. The fraction: f = 4m·2m/(m + 2m)² = 8m²/9m² = 8/9 = 0.8889 — deuterium takes eight-ninths.',
          'So, the neutron keeps 1 − 8/9 = 1/9 of its energy per hit.',
          'Now, check: the rebound law gives v1′ = ((m − 2m)/(m + 2m))·u = −u/3, and the kept share (v1′/u)² = (1/3)² = 1/9 — the two books agree exactly.',
        ], answer: 'f = 8/9 = 0.8889 transferred; the neutron keeps 1/9 (v1′ = −u/3)' },
      ] },
      { level: 'L2', questions: [
        { q: 'Run the carbon-12 row in full. With M = 12m, find v1′ and v2′, then close BOTH books: momentum conservation and the e = 1 separation law.', solution: [
          'Sol. The rebound law: v1′ = ((m − 12m)/(m + 12m))·u = −11u/13 — backward at 0.8462u.',
          'So, the target law: v2′ = 2m·u/(m + 12m) = 2u/13, forward — the nucleus ambles.',
          'Momentum: −11u/13 + 12 × (2u/13) = (−11 + 24)u/13 = u — the ledger closes on the nose.',
          'Hence the separation check: v2′ − v1′ = 2u/13 + 11u/13 = u = 1 × (u − 0) — a true elastic solve, both books shut.',
        ], answer: 'v1′ = −11u/13 (rebounds at 0.8462u) and v2′ = 2u/13; momentum and separation both close' },
        { q: 'The lead-206 row: with M = 206m, find v1′ and v2′ as exact fractions of u, close the momentum book, and state the neutron\u2019s kept energy share.', solution: [
          'Sol. The rebound law: v1′ = ((m − 206m)/(m + 206m))·u = −205u/207 — backward, keeping 205 of every 207 parts of its speed.',
          'So, the target law: v2′ = 2m·u/(m + 206m) = 2u/207 — the lead nucleus barely stirs.',
          'Momentum: −205u/207 + 206 × (2u/207) = (−205 + 412)u/207 = u — closes exactly, as every row must.',
          'Hence the kept share: (v1′/u)² = (205/207)² = 0.98077 — only f = 0.01923 moved: the heavy mirror returns speed and keeps energy.',
        ], answer: 'v1′ = −205u/207 and v2′ = 2u/207; momentum closes; the neutron keeps 0.98077 of its energy' },
      ] },
      { level: 'L3', questions: [
        { q: 'A fresh 2 MeV neutron meets a carbon-12 nucleus head-on, elastically. Split the account: how much energy lands on the nucleus, and how much stays on the neutron?', solution: [
          'Sol. The register\u2019s carbon fraction: f = 48/169 = 0.2840 per head-on hit.',
          'So, the transfer: 0.2840 × 2 MeV = 96/169 × 2 = 0.5680 MeV moves to the nucleus.',
          'Now, the keep: 1 − 0.2840 = 0.71598 per hit → 0.71598 × 2 MeV = 1.4320 MeV stays on the neutron.',
          'Hence the bar below draws the split to scale — the census multiplies that keep factor, hit after hit.',
        ], answer: 'handed over 0.5680 MeV; kept 1.4320 MeV (keep factor 0.71598)', figures: [{ caption: 'one head-on carbon hit on a 2 MeV neutron: the account splits 1.4320 MeV kept (factor 0.71598) against 0.5680 MeV handed over (f = 0.2840).', svg: mech6FSvg(560, 230, 'One head-on carbon hit on a 2 MeV neutron: the bar splits into 1.4320 MeV kept by the neutron and 0.5680 MeV handed to the carbon nucleus', [
          mech6FBox(8, 8, 544, 214, mech6FC.white, mech6FC.sep, 10),
          mech6FTxt(280, 34, 'one head-on carbon hit on a 2 MeV neutron', 12.5, mech6FC.tealInk),
          mech6FBox(40, 80, 343.7, 36, mech6FC.amber, mech6FC.ink, 4),
          mech6FBox(383.7, 80, 136.3, 36, mech6FC.teal, mech6FC.ink, 4),
          mech6FTxt(211.8, 70, 'keeps 1.4320 MeV (factor 0.71598)', 11, mech6FC.amber, 'middle', '700'),
          mech6FTxt(452, 70, 'hands over 0.5680 MeV', 11, mech6FC.teal, 'middle', '700'),
          mech6FTxt(280, 142, 'the whole bar is the neutron\u2019s 2 MeV before the hit', 10.5, mech6FC.mid, 'middle', '400'),
          mech6FTxt(280, 170, 'keep 121/169 = 0.71598 · transfer 48/169 = 0.2840', 11, mech6FC.ink, 'middle', '600'),
          mech6FTxt(280, 196, 'the census multiplies by the keep factor, hit after hit', 10, mech6FC.tealInk, 'middle', '400'),
        ]) }] },
        { q: 'The same one-hit audit for deuterium (M = 2m): how much of the 2 MeV moves, and what remains on the neutron?', solution: [
          'Sol. Deuterium takes f = 8/9 = 0.8889 per head-on hit.',
          'So, the transfer: 8/9 × 2 MeV = 16/9 = 1.7778 MeV moves across.',
          'Now, the keep: 1/9 × 2 MeV = 0.2222 MeV stays — and the rebound at −u/3 squares to exactly 1/9, the books agreeing again.',
          'Hence deuterium is nearly hydrogen\u2019s equal in a single hit; the census exercise below prices the difference over many.',
        ], answer: 'moved 1.7778 MeV; kept 0.2222 MeV' },
      ] },
      { level: 'L4', questions: [
        { q: 'The carbon census: a 2 MeV neutron must reach the thermal 0.025 eV. Each head-on carbon hit keeps 121/169 = 0.71598. Walk the logs and count the hits.', solution: [
          'Sol. After n head-on hits the account reads E = 2×10⁶ × 0.71598ⁿ eV — each hit multiplies by the keep factor.',
          'Now, thermal means 0.025 eV, so the neutron must shed 2×10⁶/0.025 = 8×10⁷ in energy — the census factor.',
          'So, solve the power: 0.71598ⁿ ≤ 1/(8×10⁷) gives n = ln(8×10⁷)/ln(1/0.71598) = 54.6 — the register\u2019s value.',
          'Hence about 55 head-on hits: fifty-five perfect bullseyes in a row, which is why the honest note matters.',
        ], answer: 'n = ln(8×10⁷)/ln(1/0.71598) = 54.6 → about 55 head-on hits' },
        { q: 'The deuterium census: each head-on hit keeps 1/9. How many hits take 2 MeV down to the thermal 0.025 eV? Check the eighth and ninth hits against the line.', solution: [
          'Sol. After n hits: E = 2×10⁶ × (1/9)ⁿ eV; thermal demands E ≤ 0.025 eV, a factor 8×10⁷ down.',
          'Now, the logs: 9ⁿ ≥ 8×10⁷ gives n ≥ ln(8×10⁷)/ln 9 = 18.1975/2.1972 = 8.28.',
          'So, check the integers: hit 8 leaves 2×10⁶/9⁸ = 0.0465 eV — still above the line; hit 9 leaves 2×10⁶/9⁹ = 0.00516 eV — below it.',
          'Hence nine head-on hits — the ladder below draws all nine steps, crossing thermal just before the last.',
        ], answer: 'nine head-on hits (the raw count is 8.28; the ninth crosses thermal)', figures: [{ caption: 'the deuterium ladder: each head-on hit keeps 1/9, so the account falls ninefold per hit — hit 8 leaves 0.0465 eV (still above thermal); hit 9 lands at 0.00516 eV, below the line.', svg: mech6FSvg(560, 300, 'The deuterium ladder: nine head-on hits each keeping one ninth of the energy, walking a 2 MeV neutron down a logarithmic ladder; hit 8 leaves 0.0465 eV above the thermal line and hit 9 lands below it', [
          mech6FBox(8, 8, 544, 284, mech6FC.white, mech6FC.sep, 10),
          mech6FTxt(280, 34, 'the deuterium ladder: nine head-on hits to thermal', 12, mech6FC.tealInk),
          mech6FArrow(70, 60, 118, 82.2, mech6FC.amber, 2.5),
          mech6FArrow(118, 82.2, 166, 104.4, mech6FC.amber, 2.5),
          mech6FArrow(166, 104.4, 214, 126.7, mech6FC.amber, 2.5),
          mech6FArrow(214, 126.7, 262, 148.9, mech6FC.amber, 2.5),
          mech6FArrow(262, 148.9, 310, 171.1, mech6FC.amber, 2.5),
          mech6FArrow(310, 171.1, 358, 193.3, mech6FC.amber, 2.5),
          mech6FArrow(358, 193.3, 406, 215.6, mech6FC.amber, 2.5),
          mech6FArrow(406, 215.6, 454, 237.8, mech6FC.amber, 2.5),
          mech6FArrow(454, 237.8, 502, 260, mech6FC.amber, 2.5),
          mech6FCircle(70, 60, 5, mech6FC.white, mech6FC.teal, 3),
          mech6FCircle(118, 82.2, 5, mech6FC.white, mech6FC.amber, 3),
          mech6FCircle(166, 104.4, 5, mech6FC.white, mech6FC.amber, 3),
          mech6FCircle(214, 126.7, 5, mech6FC.white, mech6FC.amber, 3),
          mech6FCircle(262, 148.9, 5, mech6FC.white, mech6FC.amber, 3),
          mech6FCircle(310, 171.1, 5, mech6FC.white, mech6FC.amber, 3),
          mech6FCircle(358, 193.3, 5, mech6FC.white, mech6FC.amber, 3),
          mech6FCircle(406, 215.6, 5, mech6FC.white, mech6FC.amber, 3),
          mech6FCircle(454, 237.8, 5, mech6FC.white, mech6FC.amber, 3),
          mech6FCircle(502, 260, 5, mech6FC.white, mech6FC.amber, 3),
          mech6FTxt(118, 71, '1', 9.5, mech6FC.ink),
          mech6FTxt(166, 93, '2', 9.5, mech6FC.ink),
          mech6FTxt(214, 115, '3', 9.5, mech6FC.ink),
          mech6FTxt(262, 137, '4', 9.5, mech6FC.ink),
          mech6FTxt(310, 160, '5', 9.5, mech6FC.ink),
          mech6FTxt(358, 182, '6', 9.5, mech6FC.ink),
          mech6FTxt(406, 204, '7', 9.5, mech6FC.ink),
          mech6FTxt(454, 226, '8', 9.5, mech6FC.ink),
          mech6FTxt(502, 248, '9', 9.5, mech6FC.ink),
          mech6FTxt(70, 46, '2 MeV', 10.5, mech6FC.teal, 'middle', '700'),
          mech6FTxt(502, 278, '0.00516 eV', 10, mech6FC.ink),
          mech6FLine(40, 244.1, 520, 244.1, mech6FC.red, 2.5, '7 5'),
          mech6FTxt(150, 238, 'thermal — 0.025 eV', 10.5, mech6FC.red, 'middle', '700'),
          mech6FTxt(280, 288, 'hit 8 leaves 0.0465 eV (above the line); hit 9 lands at 0.00516 eV (below)', 10, mech6FC.mid, 'middle', '400'),
        ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'The lead census: lead-206 keeps 1 − 0.01923 = 0.98077 per head-on hit. Estimate the hit count from 2 MeV to the thermal 0.025 eV, and say why the number damns lead.', solution: [
          'Sol. The keep factor: 1 − f = 1 − 0.01923 = 0.98077 — a ski slope, not a staircase.',
          'Now, the logs: n = ln(8×10⁷)/ln(1/0.98077) = 18.1975/0.019417 = 937.2.',
          'So, about 937 head-on hits — seventeen times carbon\u2019s 55 — and every one must be a perfect bullseye, which real glancing hits never are.',
          'Hence lead loses: it sheds energy too slowly by bouncing, and real lead tends to swallow the neutron instead. Water and graphite moderate; lead loses.',
        ], answer: 'about 937 head-on hits — lead loses as a moderator' },
        { q: 'Seat 6.4 promised an equal-mass exchange: identical elastic bodies, one at rest, swap velocities. Show that the hydrogen row IS that exchange, and price it at 2 MeV.', solution: [
          'Sol. With M = m the rebound law gives v1′ = 0 — the neutron stops; the target law gives v2′ = 2m·u/(m + m) = u — the proton leaves at the full speed.',
          'Now, close the books: momentum went from mu to 0 + mu; separation reads v2′ − v1′ = u = 1 × (u − 0) — a true elastic solve.',
          'So, the energy: f = 4m·m/(m + m)² = 1.000 — the whole 2 MeV rides away on the proton, nothing lost anywhere.',
          'Hence one head-on hydrogen hit is the equal-mass exchange wearing nuclear clothes — the reason a light-water moderator can stop a fast neutron in a single perfect hit.',
        ], answer: 'v1′ = 0, v2′ = u, f = 1.000 — the equal-mass exchange carrying the full 2 MeV' },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove the mass-matching law: f = 4mM/(m+M)² never exceeds 1, with equality only at M = m. Then confirm the law on the roster\u2019s four corners.', solution: [
          'Sol. Compare denominator against numerator: (m + M)² − 4mM = m² − 2mM + M² = (m − M)² — a perfect square, never negative.',
          'So, (m + M)² ≥ 4mM always, which forces f = 4mM/(m + M)² ≤ 1 — the fraction can never overshoot.',
          'Now, equality demands (m − M)² = 0, that is M = m — only a matched target trades the whole account.',
          'Hence the four corners: hydrogen f = 1.000 exactly; deuterium 8/9 = 0.8889; carbon-12 48/169 = 0.2840; lead-206 0.01923 — the curve falls away from the match on both sides.',
        ], answer: 'f ≤ 1 because (m + M)² − 4mM = (m − M)² ≥ 0; equality only at M = m' },
        { q: 'The four-way census: using the roster\u2019s fractions, count the head-on hits from 2 MeV to the thermal 0.025 eV for hydrogen, deuterium, carbon-12 and lead-206 — then name the reactor\u2019s shortlist.', solution: [
          'Sol. The drop is the factor 8×10⁷ in every case; only the per-hit keep factor 1 − f changes with the material.',
          'Now, hydrogen: f = 1.000 → one perfect hit stops the neutron — about 1 hit. Deuterium: keeps 1/9 → n = ln(8×10⁷)/ln 9 = 8.28 → 9 hits.',
          'So, carbon: keeps 121/169 = 0.71598 → n = 54.6 → about 55 hits; lead: keeps 0.98077 → about 937 hits. The log-axis bars below put all four on one picture.',
          'Hence the shortlist is light: water and graphite moderate, lead loses — and real moderation glances, so every honest count runs higher still.',
        ], answer: 'about 1, 9, 55 and 937 head-on hits — water and graphite moderate; lead loses', figures: [{ caption: 'the four-way census on one honest axis (logarithmic in hit count): about 1, 9, 55 and 937 head-on hits for hydrogen, deuterium, carbon-12 and lead-206 — the reactor\u2019s shortlist drawn by arithmetic.', svg: mech6FSvg(560, 260, 'The four-way moderation census on a logarithmic hit-count axis: hydrogen about 1 hit, deuterium 9, carbon-12 55 and lead-206 937 head-on hits from 2 MeV to thermal', [
          mech6FBox(8, 8, 544, 244, mech6FC.white, mech6FC.sep, 10),
          mech6FTxt(280, 34, 'the four-way census on one axis', 12, mech6FC.tealInk),
          mech6FTxt(280, 58, 'hydrogen\u2019s bar is a dot: one perfect hit ends the walk', 10, mech6FC.teal, 'middle', '600'),
          mech6FLine(60, 220, 520, 220, mech6FC.ink, 2.5),
          mech6FLine(60, 220, 60, 214, mech6FC.ink, 2),
          mech6FLine(208.4, 220, 208.4, 214, mech6FC.ink, 2),
          mech6FLine(356.8, 220, 356.8, 214, mech6FC.ink, 2),
          mech6FLine(505.2, 220, 505.2, 214, mech6FC.ink, 2),
          mech6FTxt(60, 234, '1', 10, mech6FC.ink),
          mech6FTxt(208.4, 234, '10', 10, mech6FC.ink),
          mech6FTxt(356.8, 234, '100', 10, mech6FC.ink),
          mech6FTxt(505.2, 234, '1000', 10, mech6FC.ink),
          mech6FTxt(290, 250, 'head-on hits needed (logarithmic axis)', 10, mech6FC.mid, 'middle', '400'),
          mech6FTxt(52, 74, 'hydrogen', 10, mech6FC.ink, 'end', '600'),
          mech6FBox(60, 59, 2, 22, mech6FC.teal, mech6FC.ink, 1),
          mech6FCircle(60, 70, 5, mech6FC.teal, mech6FC.ink, 2),
          mech6FTxt(68, 74, 'about 1 hit', 10.5, mech6FC.ink, 'start', '700'),
          mech6FTxt(54, 114, 'deuterium', 10.5, mech6FC.ink, 'end', '600'),
          mech6FBox(60, 99, 141.6, 22, mech6FC.teal, mech6FC.ink, 3),
          mech6FTxt(209.6, 114, '9 hits', 10.5, mech6FC.ink, 'start', '700'),
          mech6FTxt(54, 154, 'carbon-12', 10.5, mech6FC.ink, 'end', '600'),
          mech6FBox(60, 139, 258.2, 22, mech6FC.amber, mech6FC.ink, 3),
          mech6FTxt(326.2, 154, '55 hits', 10.5, mech6FC.ink, 'start', '700'),
          mech6FTxt(54, 194, 'lead-206', 10.5, mech6FC.ink, 'end', '600'),
          mech6FBox(60, 179, 441, 22, mech6FC.red, mech6FC.ink, 3),
          mech6FTxt(509, 194, '≈ 937 hits', 10.5, mech6FC.ink, 'start', '700'),
        ]) }] },
      ] },
    ] },
  ],
}


export const chapter6: Chapter = {
  number: 6,
  slug: 'momentum-and-collisions',
  title: 'Momentum and Collisions',
  summary:
    'Momentum and collisions in full: impulse as the area under the force-time curve and the second law restated in momentum form; the centre of mass by summation and by strip integration with its diplomat’s motion; the collision taxonomy priced by the coefficient of restitution from sticky pairs to super-elastic springs; the two-equation one-dimensional machine walked through elastic, equal-mass-exchange and rest-target worlds; two-dimensional bookkeeping per component with the oblique-disc craft and the 90-degree law; and the neutron moderation register that prices why water and graphite tame a core while lead loses.',
  status: 'complete',
  lessons: [lessonMech601, lessonMech602, lessonMech603, lessonMech604, lessonMech605, lessonMech606],
}
