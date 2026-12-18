import type { Block, Lesson } from '../../../src/data/library/types'

/* part-som302 — seat 3.2 'Thermal Stresses and Their Bookkeeping' (ENG RUN 23).
 * Every number rides the 178 GREEN pins of scripts/pin_check_sm3.py at the
 * pinned rounding exactly (W0 the alpha census: steel 12.0e-6, aluminum
 * 23.0e-6, copper 17.0e-6, brass 19.0e-6 per degC; W1 the witness rod free
 * expansion: L 2 m, dT 40 -> delta_T 0.96 mm, strain 4.8e-4, ZERO stress;
 * W2 fully constrained: sigma = E·alpha·dT = 96.0 MPa compression, wall
 * force 19200 N both ways, the slope 2.4 MPa/degC; W3 the rail/gap: L 18 m,
 * gap 8 mm, dT +45 -> free 9.72, stroke 1.72, sigma 19.1111 MPa; W4 the
 * composite pair: steel rod A 300 + aluminum tube A 450, both L 350, dT +30
 * — wants 0.126/0.2415 mm, f 5.8333333e-6 + 1.1111111e-5 mm/N, common force
 * 21688.5246 N (ENGINE TRUTH — the pre-prose hand target 21692.3077 was a
 * hand-division drift, corrected per the RUN 21 law), sigma 72.2951 /
 * 48.1967 compression; W6 the cooled pole: steel dT −40 -> 96.0 TENSION,
 * aluminum cooled 50 -> 80.5 MPa; variants E1 copper free 1.53 mm; E2
 * copper constrained 112.2 MPa (slope 1.87); E3 gap 6 < free 5.76? NO —
 * free 5.76 mm < gap 6 mm -> ZERO stress; E4 gap 5, dT 50: stroke 2.2,
 * sigma 36.6667; E5 steel tube A 500 + aluminum core A 200, L 400, dT 35:
 * wants 0.168/0.322, f 4e-6 + 2.8571429e-5, force 15043.8596 (ENGINE
 * TRUTH), sigma 30.0877 / 75.2193; E6 steel 2 m dT −45 -> 108.0 MPa
 * tension, wall 21600 N; E7 the yield race: steel 104.1667 degC vs
 * aluminum 93.1677 degC; E9 bimetal mismatch 0.0288/0.0456, gap 0.0168;
 * E10 one heated segment: free 0.3 mm, F 22500 N, sigma 75.0 both, deltas
 * +0.1125/−0.1125; E13 gap design: free 12.96, allowed stroke 4.5,
 * minimum gap 8.46 mm).
 * Helper family somI (stems somI, c302, f302), palette c302 value-identical
 * to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. Reference ground: Beer ch.2
 * register §2.10 (problems involving temperature changes) + NPTEL IITKGP
 * Analysis of Strain arc + MIT 2.001 (SOURCE_LOG eng-sm-ch03-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c302 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f302 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somISvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somITxt = (x: number, y: number, s: string, size = 13, color = c302.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f302}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somILine = (x1: number, y1: number, x2: number, y2: number, color = c302.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somIRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somICirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somIDot = (x: number, y: number, color = c302.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somIPoly = (pts: [number, number][], color = c302.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somIArrow = (x1: number, y1: number, x2: number, y2: number, color = c302.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somILine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — free vs constrained: the same rod with and without walls; free
 * grows 0.96 mm with zero stress, constrained cannot move and pays 96 MPa. */
const somIF1 = (): string => {
  const parts: string[] = []
  parts.push(somITxt(160, 30, 'free: grows, no stress', 12, c302.tealInk, 'middle', '700'))
  parts.push(somIRect(60, 46, 14, 40, c302.panel, c302.ink, 2, 2))
  parts.push(somIRect(74, 56, 180, 20, c302.teal, '', 0, 2))
  parts.push(somIRect(254, 54, 20, 24, c302.amber, '', 0, 2))
  parts.push(somIArrow(276, 66, 330, 66, c302.amber, 2.5))
  parts.push(somITxt(304, 92, 'δ_T = 0.96 mm', 11, c302.amber, 'middle'))
  parts.push(somITxt(160, 110, 'σ = 0 — the rod simply gets longer', 11, c302.mid, 'middle'))
  parts.push(somITxt(460, 30, 'constrained: walls forbid growth', 12, c302.tealInk, 'middle', '700'))
  parts.push(somIRect(370, 46, 14, 40, c302.panel, c302.ink, 2, 2))
  parts.push(somIRect(384, 56, 180, 20, c302.teal, '', 0, 2))
  parts.push(somIRect(564, 46, 14, 40, c302.panel, c302.ink, 2, 2))
  parts.push(somIArrow(384, 100, 384, 118, c302.red, 2.5))
  parts.push(somIArrow(564, 100, 564, 118, c302.red, 2.5))
  parts.push(somITxt(474, 134, 'the walls push back', 11, c302.red, 'middle'))
  parts.push(somITxt(474, 110, 'σ = 96.0 MPa compression', 11.5, c302.red, 'middle', '700'))
  parts.push(somITxt(300, 168, 'same rod (steel, L 2 m, ΔT 40 °C), one difference: restraint', 11.5, c302.tealInk, 'middle', '700'))
  parts.push(somITxt(300, 188, 'thermal strain α·ΔT = 4.8e-4 wants 0.96 mm; the walls must push it back', 11, c302.mid, 'middle'))
  return somISvg(600, 206, 'Free versus constrained thermal expansion: the same steel rod grows 0.96 millimeters with zero stress when free, and carries 96 megapascals of compression when the walls forbid the growth', parts)
}

/* F2 — the stress-temperature line: σ = E·α·ΔT through the origin,
 * slope 2.4 MPa/°C for the register steel; +40 sits at 96. The chart
 * spans BOTH quadrants (t −50..+50, σ −130..+130) so the cold-side
 * tension witness sits inside the canvas, not clipped off it. */
const somIF2 = (): string => {
  const parts: string[] = []
  const X = (t: number) => 320 + (t / 50) * 250
  const Y = (s: number) => 120 - (s / 130) * 90
  parts.push(somILine(60, 120, 580, 120, c302.ink, 2))
  parts.push(somILine(320, 20, 320, 208, c302.ink, 2))
  parts.push(somITxt(480, 140, 'ΔT (°C)', 11.5, c302.ink))
  parts.push(somITxt(268, 40, 'σ (MPa)', 11.5, c302.ink, 'end'))
  parts.push(somILine(X(-50), Y(-130), X(50), Y(130), c302.red, 2.6))
  parts.push(somIDot(X(40), Y(96), c302.red, 5))
  parts.push(somITxt(X(40) - 8, Y(96) - 10, '96.0 at +40', 10.5, c302.red, 'end', '700'))
  parts.push(somIDot(X(-40), Y(-96), c302.green, 5))
  parts.push(somITxt(X(-40) - 8, Y(-96) + 2, '−96.0 at −40 (tension)', 10.5, c302.green, 'end'))
  parts.push(somITxt(300, 60, 'slope 2.4 MPa/°C', 11, c302.amber, 'start', '700'))
  parts.push(somITxt(300, 226, 'σ = E·α·ΔT — a straight line through the origin, one slope per material', 11.5, c302.tealInk, 'middle', '700'))
  parts.push(somITxt(300, 246, 'hot = compression, cold = tension, both at 2.4 MPa per degree', 11, c302.mid, 'middle'))
  return somISvg(600, 264, 'The stress temperature line for fully constrained steel: a straight line through the origin with slope 2.4 megapascals per degree Celsius, reaching 96 at plus 40 and minus 96 at minus 40', parts)
}

/* F3 — the rail gap map: 18 m rail, gap 8 mm, ΔT +45; free 9.72 mm closes
 * the gap and squeezes the 1.72 mm stroke into 19.1111 MPa. */
const somIF3 = (): string => {
  const parts: string[] = []
  parts.push(somIRect(50, 60, 260, 24, c302.teal, '', 0, 2))
  parts.push(somITxt(180, 76, 'rail L = 18 m (α 12.0e-6)', 11.5, c302.white, 'middle', '700'))
  parts.push(somIRect(310, 60, 46, 24, c302.panel, c302.ink, 2, 2))
  parts.push(somITxt(333, 52, 'gap 8 mm', 11, c302.red, 'middle', '700'))
  parts.push(somIRect(356, 60, 260, 24, c302.teal, '', 0, 2))
  parts.push(somITxt(486, 76, 'next rail', 11.5, c302.white, 'middle', '700'))
  parts.push(somIArrow(240, 110, 240, 132, c302.amber, 2.5))
  parts.push(somITxt(240, 150, 'wants 9.72 mm', 11, c302.amber, 'middle'))
  parts.push(somIArrow(420, 110, 420, 132, c302.red, 2.5))
  parts.push(somITxt(420, 150, 'gets only 8 mm', 11, c302.red, 'middle'))
  parts.push(somIRect(310, 170, 28, 20, c302.red, '', 0, 2))
  parts.push(somITxt(333, 208, 'stroke 1.72 mm forced back in', 11, c302.red, 'middle', '700'))
  parts.push(somITxt(333, 228, 'σ = E × stroke / L = 200000 × 1.72 / 18000 = 19.1111 MPa', 11.5, c302.tealInk, 'middle', '700'))
  parts.push(somITxt(333, 248, 'the zero-stress gap for this ΔT is 9.72 mm — gap it or stress it', 11, c302.mid, 'middle'))
  return somISvg(620, 266, 'The rail gap map: an 18 meter rail wanting 9.72 millimeters of free expansion against an 8 millimeter gap, the forced 1.72 millimeter stroke converting to 19.1111 megapascals of compression', parts)
}

/* F4 — the composite pair between rigid walls: steel rod A 300 + aluminum
 * tube A 450, both L 350; both compressed, common force 21688.5246 N. */
const somIF4 = (): string => {
  const parts: string[] = []
  parts.push(somIRect(70, 44, 14, 60, c302.panel, c302.ink, 2, 2))
  parts.push(somITxt(77, 134, 'wall', 10.5, c302.mid))
  parts.push(somIRect(84, 58, 180, 30, c302.teal, '', 0, 2))
  parts.push(somITxt(174, 78, 'steel rod A 300', 11.5, c302.white, 'middle', '700'))
  parts.push(somIRect(84, 92, 180, 26, c302.orange, '', 0, 2))
  parts.push(somITxt(174, 110, 'aluminum tube A 450', 11, c302.white, 'middle', '700'))
  parts.push(somIRect(264, 44, 14, 60, c302.panel, c302.ink, 2, 2))
  parts.push(somITxt(271, 134, 'wall', 10.5, c302.mid))
  parts.push(somITxt(174, 148, 'both L = 350 mm, ΔT = +30 °C', 11, c302.tealInk, 'middle'))
  parts.push(somIArrow(400, 70, 440, 70, c302.red, 2.5))
  parts.push(somIArrow(400, 100, 440, 100, c302.red, 2.5))
  parts.push(somITxt(452, 74, 'F common', 11, c302.red, 'start', '700'))
  parts.push(somITxt(452, 92, '21688.5246 N', 11, c302.red, 'start'))
  parts.push(somITxt(460, 148, 'wants: 0.126 / 0.2415 mm', 10.5, c302.tealInk, 'middle'))
  parts.push(somITxt(460, 166, 'gets: 0 + 0 (rigid walls)', 10.5, c302.tealInk, 'middle'))
  parts.push(somITxt(460, 184, 'σ: 72.2951 / 48.1967 MPa', 11, c302.red, 'middle', '700'))
  parts.push(somITxt(300, 216, 'one force F satisfies both members\u2019 ledgers at once — the shared unknown', 11.5, c302.tealInk, 'middle', '700'))
  return somISvg(600, 234, 'The composite pair between rigid walls: steel rod and aluminum tube both wanting to expand, both ending compressed by the common force 21688.5246 newtons', parts)
}

/* F5 — the alpha census bars: steel 12, brass 19, copper 17, aluminum 23
 * (×1e-6 per °C) — aluminum the eager one, steel the disciplined one. */
const somIF5 = (): string => {
  const parts: string[] = []
  parts.push(somILine(70, 200, 550, 200, c302.ink, 2))
  const bars: [string, number, string][] = [['steel', 12.0, c302.teal], ['copper', 17.0, c302.green], ['brass', 19.0, c302.amber], ['aluminum', 23.0, c302.orange]]
  let x = 110
  for (const [name, a, col] of bars) {
    const h = a * 4.56
    parts.push(somIRect(x, 200 - h, 92, h, col, '', 0, 3))
    parts.push(somITxt(x + 46, 200 - h + 18, `${a}e-6`, 11.5, c302.white, 'middle', '700'))
    parts.push(somITxt(x + 46, 222, name, 11, c302.tealInk, 'middle'))
    x += 118
  }
  parts.push(somITxt(300, 46, 'the α census (per °C, OUR register)', 12.5, c302.tealInk, 'middle', '700'))
  parts.push(somITxt(300, 68, 'a 2 m aluminum rod grows 0.46 mm per 10 °C;', 11, c302.mid, 'middle'))
  parts.push(somITxt(300, 86, 'the same steel rod grows only 0.24 mm — restraint prices the difference', 11, c302.mid, 'middle'))
  parts.push(somITxt(300, 250, 'double the α, double the constrained stress at the same ΔT', 11.5, c302.ink, 'middle', '700'))
  return somISvg(600, 268, 'The thermal expansion coefficient census: bars for steel 12, copper 17, brass 19 and aluminum 23 in units of ten to the minus six per degree Celsius', parts)
}

/* F6 — the two-term ledger flow: δ_total = δ_T + δ_P = 0 (constrained) or
 * = the gap; heating term + mechanical term, signs disciplined. */
const somIF6 = (): string => {
  const parts: string[] = []
  parts.push(somIRect(60, 40, 210, 58, c302.amber, '', 0, 6))
  parts.push(somITxt(165, 64, 'thermal term δ_T', 12, c302.white, 'middle', '700'))
  parts.push(somITxt(165, 84, 'α·L·ΔT (wants to grow)', 10.5, c302.white))
  parts.push(somIRect(320, 40, 210, 58, c302.teal, '', 0, 6))
  parts.push(somITxt(425, 64, 'mechanical term δ_P', 12, c302.white, 'middle', '700'))
  parts.push(somITxt(425, 84, 'F·L/(EA) (the walls\u2019 answer)', 10.5, c302.white))
  parts.push(somIArrow(270, 69, 320, 69, c302.ink, 2.2))
  parts.push(somIRect(150, 130, 290, 56, c302.panel, c302.ink, 2, 6))
  parts.push(somITxt(295, 154, 'the ledger: δ_T + δ_P = 0 (rigid walls)', 12, c302.tealInk, 'middle', '700'))
  parts.push(somITxt(295, 174, 'or δ_T + δ_P = the gap (gapped joint)', 11, c302.tealInk, 'middle'))
  parts.push(somIArrow(425, 98, 400, 130, c302.ink, 2.2))
  parts.push(somIArrow(165, 98, 230, 130, c302.ink, 2.2))
  parts.push(somITxt(295, 216, 'hot: δ_T positive, δ_P negative (compression) — witness W2: 0.96 − 0.96 = 0', 11, c302.tealInk, 'middle'))
  parts.push(somITxt(295, 236, 'cold: δ_T negative, δ_P positive (tension) — the same ledger, both directions', 11, c302.tealInk, 'middle'))
  parts.push(somITxt(295, 258, 'zero temperature change → the old statics of lesson 3.1 returns', 11, c302.mid, 'middle'))
  return somISvg(600, 276, 'The two term ledger flow: the thermal term alpha L delta T and the mechanical term F L over E A feeding the ledger equation delta T plus delta P equals zero or the gap', parts)
}

/* S1 — E2's copper readout: L 1.5 m, ΔT 60 — free 1.53 mm, constrained
 * 112.2 MPa (slope 1.87 MPa/°C). */
const somIS1 = (): string => {
  const parts: string[] = []
  parts.push(somITxt(300, 34, 'E2: the copper bar constrained (E 110000, α 17.0e-6)', 12, c302.tealInk, 'middle', '700'))
  parts.push(somIRect(80, 60, 200, 22, c302.green, '', 0, 2))
  parts.push(somITxt(180, 75, 'free: δ_T = 1.53 mm', 11.5, c302.white, 'middle', '700'))
  parts.push(somIRect(330, 60, 200, 22, c302.red, '', 0, 2))
  parts.push(somITxt(430, 75, 'held: σ = 112.2 MPa', 11.5, c302.white, 'middle', '700'))
  parts.push(somITxt(300, 118, 'slope = E·α = 110000 × 17.0e-6 = 1.87 MPa/°C', 11.5, c302.ink, 'middle', '700'))
  parts.push(somITxt(300, 140, 'σ = 1.87 × 60 = 112.2 MPa — softer AND less eager, yet still stressed', 11, c302.tealInk, 'middle'))
  parts.push(somITxt(300, 162, 'the walls pay 112.2 × (110000? no —) A × σ: force = σ·A at whatever A is', 10.5, c302.mid, 'middle'))
  return somISvg(600, 180, 'Exercise E2 solution figure: the copper bar free expansion 1.53 millimeters versus the constrained stress 112.2 megapascals at sixty degrees Celsius', parts)
}

/* S2 — E10's two-segment ladder: seg1 heated 50 °C wants 0.3 mm; the cold
 * second segment takes −0.1125, the heated one keeps +0.1125. */
const somIS2 = (): string => {
  const parts: string[] = []
  parts.push(somILine(50, 160, 560, 160, c302.ink, 1.6, '4 3'))
  parts.push(somIRect(70, 120, 250, 26, c302.amber, '', 0, 2))
  parts.push(somITxt(195, 138, 'seg 1 (hot 50 °C): δ = +0.1125 mm', 11, c302.white, 'middle', '700'))
  parts.push(somIRect(330, 120, 200, 26, c302.teal, '', 0, 2))
  parts.push(somITxt(430, 138, 'seg 2 (cold): δ = −0.1125 mm', 11, c302.white, 'middle', '700'))
  parts.push(somITxt(300, 44, 'E10: ONE segment heated between rigid walls (A 300 both)', 12, c302.tealInk, 'middle', '700'))
  parts.push(somITxt(300, 66, 'seg1 free wants 0.3 mm; the walls take F = 22500 N from both', 11.5, c302.ink, 'middle'))
  parts.push(somITxt(300, 186, 'σ = 75.0 MPa in BOTH segments (same force, same area)', 11.5, c302.red, 'middle', '700'))
  parts.push(somITxt(300, 208, '0.1125 + (−0.1125) = 0 — the cold segment is dragged into the fight', 11, c302.tealInk, 'middle'))
  return somISvg(600, 226, 'Exercise E10 solution figure: one heated segment stretching plus 0.1125 millimeters while the cold segment compresses minus 0.1125 millimeters between rigid walls', parts)
}

export const lessonSom302: Lesson = {
  id: 'som-thermal-stresses-bookkeeping',
  number: '3.2',
  title: 'Thermal Stresses and Their Bookkeeping',
  concepts: ['coefficient of thermal expansion', 'free thermal expansion', 'constrained thermal stress', 'E alpha delta T', 'the two-term ledger', 'expansion gap', 'composite members between walls', 'cooled-bar tension', 'yield-temperature race', 'bimetallic bending'],
  objectives: [
    'Compute free thermal expansion δ_T = α·L·ΔT on the alpha census and state why a FREE bar carries zero stress.',
    'Price the fully constrained bar: σ = E·α·ΔT, the 2.4 MPa/°C steel slope, and the 96.0 MPa read at ΔT 40 °C — with the wall force both ways.',
    'Run the two-term ledger (δ_T + δ_P = 0, or = the gap) on gapped rails, composite pairs and single-heated-segment bars.',
    'Explain why COOLING a restrained member produces tension and why that pole cracks weldments and rails in winter.',
    'Design an expansion gap from a stress budget — the 8.46 mm minimum gap at the pinned ΔT 60 census — and check the cold side.',
  ],
  prerequisites: ['som-indeterminate-assemblies-compatibility'],
  sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'para', text: 'Lesson 3.1 built the machine: count the redundancy, write equilibrium, convert forces to deformations, impose the geometry. This lesson feeds it a load nobody applies — temperature. Every material here carries a COEFFICIENT OF THERMAL EXPANSION α (per °C, OUR register: steel 12.0e-6, aluminum 23.0e-6, copper 17.0e-6, brass 19.0e-6), and a uniform temperature change ΔT wants every free member to change length by δ_T = α·L·ΔT. If the member is free, it simply grows or shrinks, and NO stress appears — thermal strain is strain without force. The whole subject exists because members are rarely free: rails are welded or gapped against neighbors, pipes are anchored between pumps, composite members share their boundaries. The instant geometry forbids the growth, a stress appears with no external force anywhere — and the ledger from lesson 3.1 prices it to the decimal.' },
    { kind: 'para', text: 'The chapter\u2019s witness rod carries forward one more time: steel, L = 2 m, A = 200 mm², E = 200000 MPa. Warm it 40 °C and it wants α·L·ΔT = 12.0e-6 × 2000 × 40 = 0.96 mm of free growth (a strain of 4.8e-4). Free, that is the whole story — 0.96 mm, zero stress. Clamp it between the same rigid walls as lesson 3.1 and the walls must push back EXACTLY that 0.96 mm, by a mechanical compression δ_P = F·L/(EA) that cancels the thermal stretch: the two-term ledger δ_T + δ_P = 0. One equation, one unknown force F — and the stress that falls out is E·α·ΔT = 200000 × 12.0e-6 × 40 = 96.0 MPa of compression, carried at 19200 N of wall force. No external load was ever applied; the walls are just answering the temperature.' },
    { kind: 'figure', caption: 'The same rod, one difference: free, the steel rod grows δ_T = 0.96 mm at ΔT 40 °C with zero stress; constrained between rigid walls, the forbidden growth becomes 96.0 MPa of compression and 19200 N of wall force.', svg: somIF1() },
    { kind: 'heading', text: 'The fully constrained bar: E·α·ΔT and its line' },
    { kind: 'derivation', title: 'The constrained-bar stress, from the ledger', statement: 'Zero displacement plus the two-term ledger gives the cleanest formula in the chapter — and a line worth reading.', steps: [
      { label: 'The thermal term', formula: '\\delta_T = \\alpha\\,L\\,\\Delta T = 12.0\\text{e-}6 \\times 2000 \\times 40 = 0.96\\,\\text{mm}', explanation: 'The growth the rod WANTS. This term knows nothing about E — aluminum\u2019s eagerness and steel\u2019s discipline are both α-properties, not stiffness-properties.' },
      { label: 'The mechanical term', formula: '\\delta_P = \\frac{F L}{E A}', explanation: 'The walls\u2019 answer: a compressive force F squeezes the rod back by exactly this. Here the stiffness E enters — the same rod, stiffer material, more force for the same push-back.' },
      { label: 'The ledger closes', formula: '\\delta_T + \\delta_P = 0 \\;\\Rightarrow\\; F = \\frac{E A\\,\\alpha \\Delta T}{L} \\;\\Rightarrow\\; \\sigma = \\frac{F}{A} = E\\,\\alpha\\,\\Delta T', explanation: 'Area and length cancel — the constrained stress is independent of the member\u2019s geometry. It depends only on material (E, α) and the temperature change. 200000 × 12.0e-6 × 40 = 96.0 MPa, compression on heating.' },
      { label: 'The wall force', formula: 'F = \\sigma A = 96.0 \\times 200 = 19200\\,\\text{N}', explanation: 'Checked the other way: F = EA·δ_T/L = 200000 × 200 × 0.96/2000 = 19200 N. Both roads land on the same newtons — the ledger\u2019s internal consistency, live.' },
      { label: 'The line', formula: '\\sigma = (E\\alpha)\\,\\Delta T,\\quad \\text{slope} = 2.4\\,\\text{MPa}/^\\circ\\text{C} \\text{ for the register steel}', explanation: 'Plot stress against ΔT and the constrained bar is a straight line through the origin — 2.4 MPa per degree for steel, 1.61 for the aluminum register. Design questions become multiplications.' },
    ], result: 'σ = E·α·ΔT = 96.0 MPa compression at ΔT 40 °C, wall force 19200 N both ways — geometry-independent, material-driven, and linear in temperature.' },
    { kind: 'figure', caption: 'The stress-temperature line: σ = E·α·ΔT through the origin at slope 2.4 MPa/°C — 96.0 MPa at +40 (compression), −96.0 at −40 (tension). Hot squeezes; cold stretches.', svg: somIF2() },
    { kind: 'callout', tone: 'insight', title: 'Strain without stress, stress without force', text: 'Free thermal expansion is strain with no stress — the α·ΔT happens and nobody pays. Constrained thermal stress is stress with no applied force — the walls never loaded the bar, yet it works at 96.0 MPa. Both halves of that sentence violate the reflexes built by chapters 1-2, and both are simply the two-term ledger speaking. Write the ledger every time: what the temperature wants (δ_T) plus what the geometry allows (δ_P) must equal what the boundary imposes (zero, or a gap).' },
    { kind: 'heading', text: 'The gap: rails, joints, and the honest zero' },
    { kind: 'para', text: 'Real tracks are not infinitely rigid — they are laid with EXPANSION GAPS, and the gap is a compatibility term with a right-hand side. The pinned census: an 18 m rail (α 12.0e-6) against an 8 mm gap, warmed 45 °C. The free expansion is 12.0e-6 × 18000 × 45 = 9.72 mm — MORE than the gap. The rail closes the 8 mm freely (no stress in that stroke) and then the neighbors force the remaining 1.72 mm back: the stroke. The stress rides only the stroke: σ = E × stroke/L = 200000 × 1.72/18000 = 19.1111 MPa of compression — far below the 96.0 MPa of a fully constrained bar, which is exactly why gaps exist. And the honest zero: had the gap been 9.72 mm or more, the rail would never touch, and the stress would be exactly zero. A gap bigger than the free expansion is a temperature range with no thermal stress at all.' },
    { kind: 'figure', caption: 'The rail gap map: 9.72 mm wanted against an 8 mm gap — the free stroke costs nothing, the forced 1.72 mm returns as 19.1111 MPa. Gap it or stress it; the zero-stress gap is the free expansion itself.', svg: somIF3() },
    { kind: 'callout', tone: 'warn', title: 'Stress lives only in the forced stroke', text: 'The most common examination slip in this chapter is pricing the FULL thermal expansion into the stress. The gap swallows the first 8 mm for free; only the 1.72 mm stroke that the neighbors refuse becomes stress. The pattern: σ = E × max(0, α·L·ΔT − gap)/L — the max(0, ·) is the physics. A gap that is never closed never stresses; a gap swamped by expansion stresses only the overflow.' },
    { kind: 'heading', text: 'Composite members: one force, two ledgers' },
    { kind: 'para', text: 'Put TWO materials between the same rigid walls and the bookkeeping becomes genuinely indeterminate — lesson 3.1\u2019s machinery with the thermal term added. The pinned census: a steel rod (A = 300 mm²) and an aluminum tube (A = 450 mm²) share the space between rigid walls, both L = 350 mm, warmed 30 °C. The steel wants 12.0e-6 × 350 × 30 = 0.126 mm; the aluminum wants 23.0e-6 × 350 × 30 = 0.2415 mm. The walls forbid BOTH. Because the members share the boundaries, they share one unknown: a common compressive force F. Each member\u2019s ledger reads individually: δ_i = δ_Ti − F·L/(E_iA_i), and the walls\u2019 zero adds the two to nothing. One equation, one unknown — F comes out 21688.5246 N (engine truth), compressing the steel to 72.2951 MPa and the aluminum to 48.1967 MPa.' },
    { kind: 'derivation', title: 'The composite ledger', statement: 'Two materials, one common force, two thermal wants — the sum closes on zero.', steps: [
      { label: 'The wants', formula: '\\delta_{Ts} = 0.126\\,\\text{mm},\\quad \\delta_{Ta} = 0.2415\\,\\text{mm}', explanation: 'α·L·ΔT per member — the aluminum wants nearly twice the steel\u2019s growth, because its α is nearly twice as large at the same length and ΔT.' },
      { label: 'The flexibilities', formula: 'f_s = \\frac{350}{200000 \\times 300} = 5.8333333\\text{e-}6,\\quad f_a = \\frac{350}{70000 \\times 450} = 1.1111111\\text{e-}5\\;\\text{mm/N}', explanation: 'Lesson 3.1\u2019s bookkeeping units, per member. The aluminum tube is nearly twice as flexible — it will absorb more of the shared force\u2019s push-back per newton.' },
      { label: 'The shared ledger', formula: '(\\delta_{Ts} - F f_s) + (\\delta_{Ta} - F f_a) = 0 \\;\\Rightarrow\\; F = \\frac{0.126 + 0.2415}{1.6944444\\text{e-}5} = 21688.5246\\,\\text{N}', explanation: 'ENGINE TRUTH (the pre-prose hand target 21692.3077 was a division drift, corrected per the RUN 21 law): the combined wants of 0.3675 mm are bought back at 1.6944444e-5 mm per newton.' },
      { label: 'The stresses', formula: '\\sigma_s = \\frac{21688.5246}{300} = 72.2951\\,\\text{MPa},\\quad \\sigma_a = \\frac{21688.5246}{450} = 48.1967\\,\\text{MPa}', explanation: 'Both compressive — when both members want to GROW, restraint squeezes both. The steel lands more stressed (larger force on smaller area) even though the aluminum wanted more growth.' },
      { label: 'The check', formula: '(0.126 - 21688.5246 \\times 5.8333333\\text{e-}6) + (0.2415 - 21688.5246 \\times 1.1111111\\text{e-}5) = 0', explanation: 'Each member\u2019s residual is exactly cancelled by its share of F — the numeric closure habit of lesson 3.1, unchanged. Run it every time.' },
    ], result: 'F 21688.5246 N common; σ 72.2951 / 48.1967 MPa compression — two materials, one force, both ledgers closed on zero.' },
    { kind: 'figure', caption: 'The composite pair at the pinned census: steel rod and aluminum tube both wanting to grow, both ending compressed by the common force 21688.5246 N — stresses 72.2951 and 48.1967 MPa.', svg: somIF4() },
    { kind: 'figure', caption: 'The α census (our register): steel 12.0e-6, copper 17.0e-6, brass 19.0e-6, aluminum 23.0e-6 per °C — at the same ΔT the aluminum member wants nearly twice the steel\u2019s growth, and restraint prices the difference.', svg: somIF5() },
    { kind: 'para', text: 'Which member ends up MORE stressed is the composite census\u2019 quiet lesson, and it is worth slowing down for. The aluminum wanted nearly twice the growth (0.2415 against 0.126 mm) — yet the steel lands the higher stress, 72.2951 against 48.1967 MPa, because stress is force over AREA and the aluminum tube spreads the shared force over 450 mm² while the steel rod carries it on 300. The want drives the FORCE (a more eager member pulls the common F up), but the GEOMETRY prices the stress. In composite design, the member with the smaller area and the bigger modulus is usually the one to watch — the ledger tells you the force, and the area tells you who feels it.' },
    { kind: 'figure', caption: 'The two-term ledger flow: the thermal want α·L·ΔT and the mechanical answer F·L/(EA) feed one equation — δ_T + δ_P = 0 between rigid walls, or = the gap in a gapped joint; hot runs compression, cold runs tension, and the same ledger serves both poles.', svg: somIF6() },
    { kind: 'heading', text: 'The cooled pole: tension from the cold side' },
    { kind: 'para', text: 'The ledger\u2019s two poles deserve one more pass, because the WARM pole and the COLD pole are not symmetric in their consequences even though the magnitudes are identical. Heating a restrained member squeezes it — compression, which ductile members tolerate well and which buckling (a later chapter\u2019s subject) turns slender members\u2019 problem. Cooling a restrained member stretches it — tension, the direction in which cracks PROPAGATE: cold brittle steel under tension is the DBTT lesson\u2019s worst case, the Liberty-ship scenario re-derived in ledger arithmetic. The pinned witness: −40 °C on the constrained steel rod = 96.0 MPa of tension; −50 °C on the aluminum register = 80.5 MPa. The professional reading of any thermal design is therefore two-sided ALWAYS: price the hot stroke AND the cold stroke, because the same joint may live through both in one season.' },
    { kind: 'callout', tone: 'definition', title: 'Thermal stress — the formal definition', text: 'A member is said to carry THERMAL STRESS when its temperature-induced strain α·ΔT is prevented, wholly or partly, by restraint: the stress equals E·α·ΔT under full constraint (96.0 MPa on the witness at 40 °C), E·max(0, δ_T − gap)/L behind a gap (19.1111 MPa on the pinned rail), and E·α·ΔT minus the shared relief in composite members (72.2951/48.1967 MPa on the pinned pair). A free member carries ZERO thermal stress — the definition turns entirely on the restraint, never on the temperature alone.' },
    { kind: 'para', text: 'Properties of the constrained thermal stress, each with its verified instance from the census:' },
    { kind: 'list', marker: 'roman', items: [
      '(i) it is geometry-independent — the witness\u2019s 96.0 MPa holds for ANY area and length of the same steel at the same ΔT, because area and length cancel in the ledger;',
      '(ii) it is linear in temperature — the E·α slope 2.4 MPa/°C for steel, 1.61 for the aluminum register, 1.87 for copper;',
      '(iii) it is two-poled — +96.0 MPa of compression at +40 °C and 96.0 MPa of tension at −40 °C, the same line through the origin;',
      '(iv) it costs no external force — the wall force 19200 N is a REACTION to the temperature, never an applied load;',
      '(v) it yields: the yield-temperature race ends at 104.1667 °C (steel) and 93.1677 °C (aluminum), after which the ledger\u2019s linear law gives way to the register\u2019s plateau.',
    ] },
    { kind: 'table', caption: 'The sign discipline of the two-term ledger — the whole lesson\u2019s bookkeeping in one census.', head: ['case', 'δ_T sign', 'what the walls do', 'δ_P sign', 'the stress', 'the pinned read'], rows: [
      ['hot, rigid walls', '+', 'push back (squeeze)', '−', 'compression', 'steel 2 m, +40 °C: 96.0 MPa, 19200 N'],
      ['cold, rigid walls', '−', 'hold out (stretch)', '+', 'tension', 'steel 2 m, −40 °C: 96.0 MPa tension'],
      ['hot, gapped', '+ (overflow only)', 'refuse the overflow', '−', 'compression on the stroke', 'rail 18 m, 8 mm gap, +45: 19.1111 MPa'],
      ['composite, hot', '+ both', 'one common squeeze', '− both', 'both compression', '21688.5246 N: 72.2951 / 48.1967 MPa'],
      ['one hot segment', '+ that segment', 'the cold twin dragged in', 'mixed', 'same σ in both', 'F 22500 N: 75.0 MPa both, δ ±0.1125'],
    ] },
    { kind: 'terms', items: [
      { term: 'Coefficient of thermal expansion (α)', def: 'Free strain per degree: δ_T = α·L·ΔT. Our register: steel 12.0e-6, aluminum 23.0e-6, copper 17.0e-6, brass 19.0e-6 per °C.' },
      { term: 'Free thermal expansion', def: 'Growth with zero stress — strain without force; the only case where temperature change costs nothing.' },
      { term: 'Constrained thermal stress', def: 'σ = E·α·ΔT when rigid geometry forbids the growth; geometry-independent, material-driven, linear in ΔT (steel slope 2.4 MPa/°C).' },
      { term: 'The two-term ledger', def: 'δ_T + δ_P = 0 between rigid walls, or = the gap in a gapped joint; the thermal want plus the mechanical answer must equal what the boundary imposes.' },
      { term: 'Expansion gap', def: 'A designed clearance that swallows free expansion; only the overflow (the stroke) becomes stress — σ = E·max(0, δ_T − gap)/L.' },
      { term: 'Stroke', def: 'The forced part of the thermal expansion — the amount the boundary pushes back; 1.72 mm on the pinned rail census, worth 19.1111 MPa.' },
      { term: 'Composite thermal member', def: 'Two materials sharing boundaries: one common force F, two individual ledgers δ_i = δ_Ti − F·f_i, summed to the boundary\u2019s sentence.' },
      { term: 'Cooled-bar tension', def: 'Cooling a restrained member produces tension: the walls hold it from shrinking; 96.0 MPa on the steel witness at −40 °C.' },
      { term: 'Yield-temperature race', def: 'The ΔT at which a constrained member first yields: σ_y/(E·α) — 104.1667 °C for the register steel, 93.1677 °C for our aluminum: aluminum yields first.' },
      { term: 'Bimetallic bending', def: 'Two bonded strips with different α bend toward the low-α side when heated — the mismatch (0.0168 mm on the pinned strip census) drives the curvature.' },
      { term: 'Wall force', def: 'The reaction the restraint applies: F = σ·A = EA·δ_T/L on the witness — 19200 N both ways at ΔT 40.' },
      { term: 'Zero-stress gap', def: 'The gap equal to the full free expansion α·L·ΔT — 9.72 mm on the pinned rail: any gap this large or larger carries no thermal stress at all.' },
      { term: 'Neutral temperature', def: 'The laying temperature of a continuous-welded rail chosen so hot and cold seasons split the restrained stress budget — the practice that makes gapless track safe (the historical close of this lesson).' },
    ] },
    { kind: 'heading', text: 'Worked illustrations' },
    { kind: 'example', title: 'The copper read, both directions of the ledger', steps: [
      'Split: a copper bar (E 110000, α 17.0e-6), L = 1.5 m, ΔT = 60 °C — free first, then constrained.',
      'Take the free read: δ_T = 17.0e-6 × 1500 × 60 = 1.53 mm — strain 1.02e-3, zero stress.',
      'Compute the constrained slope: E·α = 110000 × 17.0e-6 = 1.87 MPa/°C.',
      'Now, the constrained stress: σ = 1.87 × 60 = 112.2 MPa.',
      'Check the physics: copper is softer than steel (110000 vs 200000) but twice as eager per degree in stress terms only through the product — 1.87 vs 2.4 MPa/°C; the walls pay in proportion.'],
      answer: 'Free: 1.53 mm, zero stress. Constrained: 112.2 MPa — the E·α product, not either factor alone, sets the price.' },
    { kind: 'example', title: 'The gap that never closes', steps: [
      'Split: a 12 m rail, gap 6 mm, ΔT = 40 °C, α 12.0e-6.',
      'Take the free expansion: 12.0e-6 × 12000 × 40 = 5.76 mm.',
      'Compute the stroke: max(0, 5.76 − 6) = 0 — the gap swallows everything with 0.24 mm to spare.',
      'Now, the stress: σ = E × 0/12000 = 0 — the honest zero.',
      'Check the boundary: contact never happens; the rail is FREE all day at this temperature. The zero-stress gap for ΔT 40 is 5.76 mm.'],
      answer: 'Free 5.76 mm < gap 6 mm: zero stroke, zero stress — a gap oversized by 0.24 mm buys a stress-free range.' },
    { kind: 'example', title: 'The yield-temperature race', steps: [
      'Split: at what ΔT does a fully constrained member first reach yield?',
      'Take the steel register: σ_y 250, slope E·α = 2.4 MPa/°C → ΔT_y = 250/2.4 = 104.1667 °C.',
      'Compute the aluminum register: σ_y 150, slope 70000 × 23.0e-6 = 1.61 MPa/°C → ΔT_y = 150/1.61 = 93.1677 °C.',
      'Now, the read: despite the lower yield, the aluminum yields FIRST — its shallower stress slope cannot outrun its bigger α.',
      'Check the design meaning: constrained aluminum gear must budget thermal relief below ~93 °C rises; steel buys ~11 more degrees.'],
      answer: 'Steel 104.1667 °C, aluminum 93.1677 °C — the aluminum yields first; the race is run on the E·α slope against σ_y.' },
    { kind: 'example', title: 'The bimetallic strip: the mismatch as a driver', steps: [
      'Split: two bonded strips — steel (α 12.0e-6) and brass (α 19.0e-6) — L = 80 mm, heated 30 °C, both FREE to bend.',
      'Take the wants: steel 12.0e-6 × 80 × 30 = 0.0288 mm; brass 19.0e-6 × 80 × 30 = 0.0456 mm.',
      'Compute the mismatch: 0.0456 − 0.0288 = 0.0168 mm — the brass side insists on being longer than the bond allows.',
      'Now, the geometry: unequal growth in BONDED layers forces curvature — the strip bends toward the low-α (steel) side, brass outside the arc.',
      'Check the uses: thermostats, circuit breakers, oven thermometers — all running on exactly this mismatch; no walls, no stress — the bond converts the conflict into shape.'],
      answer: 'Mismatch 0.0168 mm over 80 mm bends the strip toward the steel side — the same ledger, spent on curvature instead of stress.' },
    { kind: 'example', title: 'One hot segment: the cold twin dragged in', steps: [
      'Split: a steel bar of two segments (both A = 300 mm²) — seg1 L = 500 mm heated 50 °C, seg2 L = 300 mm cold — between rigid walls.',
      'Take seg1\u2019s want: δ_T = 12.0e-6 × 500 × 50 = 0.3 mm; seg2 wants nothing.',
      'Compute the shared force: the walls\u2019 zero needs the total stretch gone: F = 0.3/((500+300)/(200000 × 300)) = 0.3/1.3333333e-5 = 22500 N.',
      'Now, the stresses: BOTH segments carry F on A = 300 → σ = 75.0 MPa compression in each — the cold segment is compressed by a temperature change it never felt.',
      'Check the deformations: δ₁ = 0.3 − 22500 × 500/6e7 = +0.1125 mm; δ₂ = −22500 × 300/6e7 = −0.1125 mm; sum zero.'],
      answer: 'F 22500 N, σ 75.0 MPa in both segments, δ +0.1125/−0.1125 — restraint couples members; the cold twin pays too.' },
    { kind: 'example', title: 'The cold pole, read on the register', steps: [
      'Split: two constrained members cooled — the steel witness (E 200000, α 12.0e-6) by 40 °C and the aluminum register (E 70000, α 23.0e-6) by 50 °C.',
      'Take the steel: σ = 200000 × 12.0e-6 × 40 = 96.0 MPa — TENSION on cooling.',
      'Compute the aluminum: σ = 70000 × 23.0e-6 × 50 = 80.5 MPa — also tension.',
      'Now, the reading: same formula, same line, opposite direction — the walls PULL on a shrinking member.',
      'Check the design consequence: cold-side tension is the crack-propagation direction; the DBTT story of lesson 2.3 is this ledger\u2019s failure mode.'],
      answer: 'Steel 96.0 MPa tension at −40 °C; aluminum 80.5 MPa at −50 °C — the cold pole is a tension machine.' },
    { kind: 'example', title: 'The gap dial, one more setting', steps: [
      'Split: the 12 m rail with its ΔT 50 census — free 7.2 mm — now against a 5 mm gap instead of the 6 mm no-contact case.',
      'Take the overflow: 7.2 − 5 = 2.2 mm of forced stroke.',
      'Compute the stress: σ = 200000 × 2.2/12000 = 36.6667 MPa compression.',
      'Now, the dial: gap 6 mm at ΔT 40 was ZERO stress; gap 5 mm at ΔT 50 is 36.6667 MPa; no gap at all would be 120 MPa (full constraint).',
      'Check the pattern: every millimeter of gap removed from the free want converts 200000/12000 = 16.6667 MPa of new stress — the dial\u2019s exchange rate.'],
      answer: 'Stroke 2.2 mm → 36.6667 MPa; each swallowed millimeter of free growth is 16.6667 MPa never felt.' },
    { kind: 'example', title: 'The zero-stress gap, read and designed', steps: [
      'Split: the 18 m rail\\u2019s two gap settings — the pinned 8 mm and the hypothetical 9.72 mm.',
      'Take the free want: α·L·ΔT = 12.0e-6 × 18000 × 45 = 9.72 mm.',
      'Compute the pinned case: gap 8 mm → stroke 1.72 mm → σ = 200000 × 1.72/18000 = 19.1111 MPa compression.',
      'Now, the zero case: gap = 9.72 mm → stroke 0 → σ = 0 — the whole 45 °C rise rides free.',
      'Check the rule: the zero-stress gap IS the free expansion; every millimeter short of it converts 200000/18000 = 11.1111 MPa of stress.'],
      answer: 'Gap 8 mm → 19.1111 MPa; gap 9.72 mm → zero; the exchange rate is 11.1111 MPa per swallowed millimeter.' },
    { kind: 'example', title: 'The wall force, both roads to 19200 N', steps: [
      'Split: the witness\\u2019s wall force computed two independent ways.',
      'Take the stress road: σ = E·α·ΔT = 96.0 MPa; F = σ·A = 96.0 × 200 = 19200 N.',
      'Compute the ledger road: F = EA·δ_T/L = 200000 × 200 × 0.96/2000 = 19200 N.',
      'Now, the meaning: the two roads are the ledger\\u2019s two sides — the force that makes the stress and the force that undoes the growth — and they agree because the ledger closes.',
      'Check the habit: any constrained-member answer can be verified this way in one line; if the two roads diverge, a sign or a unit has slipped.'],
      answer: 'F = 19200 N by both roads — σ·A and EA·δ_T/L agree because the ledger closes exactly.' },
    { kind: 'example', title: 'The composite closure check, run live', steps: [
      'Split: verify the pinned composite census closes numerically, member by member.',
      'Take the steel: residual = 0.126 − 21688.5246 × 5.8333333e-6 = 0.126 − 0.1265164.',
      'Compute: the steel\\u2019s share of F buys back 0.1265164 mm — slightly MORE than its want, a residual of −0.0005164 mm.',
      'Now, the aluminum: 0.2415 − 21688.5246 × 1.1111111e-5 = 0.2415 − 0.2409836 = +0.0005164 mm.',
      'Check the sum: −0.0005164 + 0.0005164 = 0 — the two residuals cancel to the last decimal; the walls hold, the ledger closes.'],
      answer: 'Residuals −0.0005164 and +0.0005164 sum to zero — the composite census closes exactly at F 21688.5246 N.' },
    { kind: 'quiz', title: 'Check the ledger', items: [
      { q: 'A fully constrained steel bar (E 200000, α 12.0e-6) is heated 40 °C. The stress is',
        options: ['96.0 MPa of tension', 'no stress — it cannot expand, so nothing happens', '96.0 MPa of compression', '19200 N of force but no stress', '2.4 MPa of compression'],
        answer: 2,
        explain: 'σ = E·α·ΔT = 200000 × 12.0e-6 × 40 = 96.0 MPa, COMPRESSIVE — the walls squeeze back the growth they forbid. Option C\u2019s number is the wall FORCE in newtons (19200), not the stress; option E is the slope per degree, not the read.' },
      { q: 'The stress-temperature line of a fully constrained bar has slope',
        options: ['0.96 MPa/°C', '2.4 MPa/°C for the register steel (the product E·α)', '24 MPa/°C', '96 MPa/°C', 'it is not a line — the stress saturates'],
        answer: 1,
        explain: 'σ = (E·α)·ΔT is linear through the origin; steel\u2019s product is 200000 × 12.0e-6 = 2.4 MPa/°C. Option A is the witness\u2019s free expansion in mm, option D the stress at 40 °C — numbers from the wrong ledger row.' },
      { q: 'A bar that is FREE to expand warms by ΔT. The stress it carries is',
        options: ['zero — free expansion is strain without stress', 'E·α·ΔT, same as constrained', 'proportional to the length', 'equal to the yield stress at large ΔT', 'compressive, always'],
        answer: 0,
        explain: 'No restraint, no force, no stress — the growth simply happens (0.96 mm on the witness). E·α·ΔT is the CONSTRAINED bar\u2019s line; length affects the millimeters, never the stress, of a free bar.' },
      { q: 'An 18 m rail (α 12.0e-6) against an 8 mm gap warms 45 °C. The rail stress is',
        options: ['19.1111 MPa compression — free 9.72 mm swamps the gap, stroke 1.72 mm', 'zero — the gap never closes', '96.0 MPa — fully constrained', '9.72 MPa', '19.1111 MPa of tension'],
        answer: 0,
        explain: 'Free expansion 9.72 mm > gap 8 mm: the first 8 mm costs nothing, the forced stroke 1.72 mm prices as σ = 200000 × 1.72/18000 = 19.1111 MPa compression. Option B forgets that free growth EXCEEDS the gap; option C ignores the gap entirely.' },
      { q: 'Cooling a fully constrained steel bar 40 °C produces',
        options: ['compression of 96 MPa', 'nothing — cold relaxes stress away', '96.0 MPa of TENSION — the walls hold it from shrinking', 'tension only if α were negative', 'a stress-free gap'],
        answer: 2,
        explain: 'The ledger reverses: δ_T negative (wants to shrink), the walls refuse, so they PULL — tension. The magnitude is the same 96.0 MPa, and this pole is why restrained members crack in cold snaps. Option A is the heating direction; option B is the reflex this lesson exists to break.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A copper bar (α 17.0e-6), free to expand, L = 1.5 m, warms 60 °C. How much does it grow, and what stress does it carry?',
          solution: ['Split: the free-expansion read.',
            'Take δ_T = α·L·ΔT = 17.0e-6 × 1500 × 60.',
            'Compute δ_T = 1.53 mm.',
            'Check the restraint: none — the bar is free.',
            'Hence, the stress is exactly zero: strain without force.'],
          answer: 'Growth 1.53 mm; stress 0 — free expansion is free.' },
        { q: 'The same copper bar (E 110000) is then clamped between rigid walls. What stress does the 60 °C rise produce?',
          solution: ['Split: the constrained line, slope E·α.',
            'Take the slope: 110000 × 17.0e-6 = 1.87 MPa/°C.',
            'Compute σ = 1.87 × 60 = 112.2 MPa.',
            'Check the direction: heating + rigid walls → compression.',
            'Hence, 112.2 MPa of compressive stress from a temperature change nobody applied as a load.'],
          answer: '112.2 MPa compression (slope 1.87 MPa/°C).',
          figures: [{ caption: 'E2\u2019s copper readout: free 1.53 mm against held 112.2 MPa — the E·α product 1.87 MPa/°C does the pricing.', svg: somIS1() }] },
        { q: 'A 12 m steel rail (α 12.0e-6) is laid with a 6 mm gap. The rail warms 40 °C. Does it stress?',
          solution: ['Split: compare the want against the gap.',
            'Take the free expansion: 12.0e-6 × 12000 × 40 = 5.76 mm.',
            'Compute the stroke: 5.76 − 6 = −0.24 → the gap is NOT closed.',
            'Now, the stress: zero — no contact, no force, no stress.',
            'Check the margin: the gap even has 0.24 mm left over for a little more warming.'],
          answer: 'No — free 5.76 mm < gap 6 mm; the rail stays stress-free (zero-stress gap 5.76 mm).' },
      ] },
      { level: 'L2', questions: [
        { q: 'The same 12 m rail now warms 50 °C against a 5 mm gap. Find the stroke and the stress.',
          solution: ['Split: the overflow ledger.',
            'Take the free expansion: 12.0e-6 × 12000 × 50 = 7.2 mm.',
            'Compute the stroke: 7.2 − 5 = 2.2 mm forced back.',
            'Now, the stress: σ = 200000 × 2.2/12000 = 36.6667 MPa compression.',
            'Check: only the stroke stresses — the swallowed 5 mm was free.'],
          answer: 'Stroke 2.2 mm; σ 36.6667 MPa compression.' },
        { q: 'A composite variant: steel tube (A = 500 mm²) around an aluminum core (A = 200 mm²), both L = 400 mm, between rigid walls, warmed 35 °C. Find the common force and both stresses.',
          solution: ['Split: two wants, one force, one ledger.',
            'Take the wants: steel 12.0e-6 × 400 × 35 = 0.168 mm; aluminum 23.0e-6 × 400 × 35 = 0.322 mm.',
            'Compute the flexibilities: f_s = 400/(200000 × 500) = 4e-6; f_a = 400/(70000 × 200) = 2.8571429e-5 mm/N.',
            'Now, the force: F = (0.168 + 0.322)/(3.2571429e-5) = 15043.8596 N (engine truth).',
            'Check the stresses: σ_s = 15043.8596/500 = 30.0877 MPa; σ_a = 15043.8596/200 = 75.2193 MPa — both compression, the slimmer core more stressed.'],
          answer: 'F 15043.8596 N; σ 30.0877 (steel) / 75.2193 (aluminum) MPa compression.' },
        { q: 'A 2 m steel bar is constrained and COOLED 45 °C. Find the stress and the wall force on A = 200 mm².',
          solution: ['Split: the cold pole of the ledger.',
            'Take the magnitude: σ = E·α·ΔT = 200000 × 12.0e-6 × 45 = 108.0 MPa.',
            'Now, the direction: cooling wants shrinkage; the walls hold it out — TENSION.',
            'Compute the wall force: F = 108.0 × 200 = 21600 N, pulling.',
            'Check against the hot direction: same arithmetic, opposite sign — the ledger has two poles.'],
          answer: '108.0 MPa of tension; the walls pull with 21600 N.' },
      ] },
      { level: 'L3', questions: [
        { q: 'At what temperature rise does each register member (steel σ_y 250, aluminum σ_y 150) first yield when fully constrained?',
          solution: ['Split: the yield-temperature race.',
            'Take the steel slope: E·α = 2.4 MPa/°C → ΔT_y = 250/2.4 = 104.1667 °C.',
            'Compute the aluminum slope: 70000 × 23.0e-6 = 1.61 MPa/°C → ΔT_y = 150/1.61 = 93.1677 °C.',
            'Now, the read: the aluminum yields first despite the lower stress ceiling — its α is heavy and its E light.',
            'Hence, constrained design budgets temperature rises against σ_y/(E·α), member by member.'],
          answer: 'Steel 104.1667 °C; aluminum 93.1677 °C — aluminum yields first.' },
        { q: 'Re-read the pinned composite census: where does the 21688.5246 N go, and are both members compressed?',
          solution: ['Split: the force\u2019s journey and the signs.',
            'Take the census: steel rod A 300 + aluminum tube A 450, L 350, ΔT +30.',
            'Compute the wants: 0.126 + 0.2415 = 0.3675 mm total, both positive — both want to grow.',
            'Now, the shared squeeze: F 21688.5246 N compresses BOTH (σ 72.2951 and 48.1967 MPa).',
            'Check: the aluminum wanted more growth but lands LESS stressed — its bigger area 450 vs 300 spreads the same force.'],
          answer: 'The common force 21688.5246 N compresses both members — 72.2951 MPa in the steel, 48.1967 in the aluminum.' },
      ] },
      { level: 'L4', questions: [
        { q: 'A bimetallic strip: steel (α 12.0e-6) and brass (α 19.0e-6) bonded strips, L = 80 mm, heated 30 °C. Compute both free growths, the mismatch, and say which way the strip bends.',
          solution: ['Split: two wants, one bond, one curvature.',
            'Take the wants: steel 0.0288 mm; brass 0.0456 mm.',
            'Compute the mismatch: 0.0456 − 0.0288 = 0.0168 mm.',
            'Now, the geometry: the bond forbids the length difference — the conflict converts to curvature, bending toward the LOW-α (steel) side.',
            'Check the mechanism: brass outside the arc, steel inside; larger α = more eager = the outside of the bend.'],
          answer: 'Wants 0.0288 / 0.0456 mm, mismatch 0.0168 mm; the strip bends toward the steel side.' },
        { q: 'A two-segment steel bar (A = 300 mm² both): seg1 L = 500 mm is heated 50 °C while seg2 L = 300 mm stays cold; the pair sits between rigid walls. Find F, the stress in BOTH segments, and each segment\u2019s deformation.',
          solution: ['Split: one hot segment, one dragged twin, one ledger.',
            'Take the want: seg1 grows α·L·ΔT = 12.0e-6 × 500 × 50 = 0.3 mm free; seg2 wants nothing.',
            'Compute the shared force: F = 0.3/((500 + 300)/(200000 × 300)) = 0.3/1.3333333e-5 = 22500 N.',
            'Now, the stresses: 22500/300 = 75.0 MPa compression in BOTH segments.',
            'Check the deformations: δ₁ = 0.3 − 0.1875 = +0.1125 mm; δ₂ = −0.1125 mm; sum zero — the walls satisfied, the cold twin compressed.'],
          answer: 'F 22500 N; σ 75.0 MPa both; δ +0.1125 / −0.1125 mm — restraint couples members that never felt the heat.',
          figures: [{ caption: 'E10\u2019s two-segment ladder: the hot segment keeps +0.1125 mm, the cold twin absorbs −0.1125 mm, both at 75.0 MPa.', svg: somIS2() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'The essay: rails, bridges and long pipelines are engineered against thermal stress. Using the pinned rail numbers (18 m, 8 mm gap, ΔT 45 → 19.1111 MPa; zero-stress gap 9.72 mm), explain the design economics of gaps versus restraint.',
          solution: ['Split: the two design poles and the arithmetic between them.',
            'Take the restrained pole: no gap means full constraint — the same rail at ΔT 45 would carry E·α·ΔT = 200000 × 12.0e-6 × 45 = 108 MPa.',
            'Now, the gapped pole: the 8 mm gap cuts the stress to 19.1111 MPa — a 5.65× relief bought with 8 mm of clearance.',
            'Take the zero-stress pole: a 9.72 mm gap (the free expansion) makes the whole 45 °C range stress-free.',
            'Compute the cost side: gaps are play — joints rattle, wheels click, water corrodes; continuous-welded rail trades the gap for restrained stress and buys safety elsewhere (clip fasteners, neutral-temperature laying).',
            'Hence, the gap is a dial between motion and stress, and the ledger prices every setting.'],
          answer: 'Full restraint 108 MPa; 8 mm gap 19.1111 MPa; 9.72 mm gap zero — the gap dial trades clearance for stress, and every position is priced by δ_T + δ_P.' },
        { q: 'The bookkeeping-discipline essay: when is thermal stress a design load, and when is it honestly irrelevant? Use the ledger\u2019s two poles and at least two pinned numbers.',
          solution: ['Split: the restraint decides, not the temperature.',
            'Take the free pole: the witness rod free at ΔT 40 grows 0.96 mm with ZERO stress — temperature alone is never a load.',
            'Now, the restrained pole: the same rod clamped carries 96.0 MPa — the RESTRAINT converted the want into stress.',
            'Take the intermediate: the 8 mm rail gap carried only the overflow (19.1111 MPa on the 1.72 mm stroke) — partial restraint, partial price.',
            'Compute the design rule: thermal stress enters the check whenever δ_T is forbidden — rigid walls, cold welded joints, composite bonds, misfits; it stays irrelevant where growth is free.',
            'Hence, the honest question is never “how hot does it get?” but “who forbids the growth?” — the ledger answers only after restraint is named.'],
          answer: 'Temperature stresses nothing by itself; restraint does — 0 stress free, 96.0 MPa clamped, 19.1111 MPa behind a gap: name the restraint, then run the ledger.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The design essay: specify the minimum expansion gap for an 18 m rail that must never exceed σ_allow = 50 MPa at ΔT = +60 °C (α 12.0e-6, E 200000), and check the cold side honestly.',
          solution: ['Split: the budget, the free want, the gap, the pole.',
            'Take the stress budget as a stroke budget: stroke ≤ σ_allow·L/E = 50 × 18000/200000 = 4.5 mm.',
            'Compute the free want: δ_T = 12.0e-6 × 18000 × 60 = 12.96 mm.',
            'Now, the minimum gap: gap ≥ 12.96 − 4.5 = 8.46 mm — any smaller gap exceeds 50 MPa at 60 °C.',
            'Check the cold pole: cooling ΔT −30 wants 6.48 mm of shrinkage; if the gap can OPEN freely (it can — gaps widen on cooling), the cold side is tension-free for THIS joint, but a continuous-welded version would carry E·α·30 = 72 MPa of tension — the DBTT danger zone of lesson 2.3.',
            'Hence, the gap is two-sided design: hot side against compression, cold side against tension, and continuous rails need a neutral temperature laid in.'],
          answer: 'Minimum gap 8.46 mm (free 12.96 − allowed stroke 4.5); the cold side opens the gap freely here, but a welded alternative would run 72 MPa of cold tension — design both poles.' },
      ] },
    ] },
    { kind: 'para', text: 'One honesty note about the α census itself: coefficients of thermal expansion are not constants — they drift a few percent across wide temperature ranges, and design codes quote them per material CLASS at the service band. The register\u2019s steel 12.0e-6 is a room-temperature working number, honest to a few percent over the −30 to +60 °C band most civil and mechanical problems live in; cryogenic or turbine-hot design re-reads the tables. The lesson\u2019s arithmetic is exact for the numbers it pins; the honest engineer carries the band in the back pocket, the same way lesson 2.3 carried the calibration band on every read.' },
    { kind: 'para', text: 'A closing note on where the thermal term hides in practice: almost nowhere is restraint total and almost nowhere is freedom total. Bolted joints flex, supports spring, gaps corrode shut, and concrete creep slowly yields to the push. Every one of those is a boundary that accepts SOME displacement — which in the ledger means δ_P carries only part of δ_T, and the stress lands between the free zero and the constrained maximum. The professional habit is to price BOTH poles first (zero and E·α·ΔT), then ask which side of the range the real boundary lives on; the pinned rails showed the full dial — 0, 19.1111, 108 MPa for the same temperature event.' },
    { kind: 'callout', tone: 'exam', title: 'The exam-corner pattern', text: 'Thermal problems arrive in exactly four costumes: fully constrained (σ = E·α·ΔT, no geometry), gapped (σ = E·max(0, δ_T − gap)/L), composite (one common F, individual ledgers summed to the boundary sentence), and the single-hot-segment (the whole assembly forced by one member\u2019s want — F = δ_T/Σf over the FULL length). Name the costume, write the ledger with the right right-hand side, and the numbers fall out — 96.0, 19.1111, 21688.5246, 22500 in this lesson\u2019s census, every one an engine pin.' },
    { kind: 'callout', tone: 'historical', title: 'The railway\u2019s long argument with the sun', text: 'Railway engineers have argued with thermal expansion since the first iron roads: early track copied the jointed-gap solution — clicking joints, one every rail length, stress-free by design. Continuous welded rail, laid from the 1960s onward, removed the clicks by REMOVING the gaps: kilometers of rail working at restrained stress year-round, made safe by anchoring the rail to sleepers strong enough to hold it at a chosen NEUTRAL TEMPERATURE and by rail steels whose ductility (the Charpy lesson again) tolerates the cold-side tension. The clicking joint and the silent welded rail are the two poles of this lesson\u2019s ledger, built in steel across a continent.' },
    { kind: 'para', text: 'The ledger also explains a puzzle every workshop hand knows: parts that fit hot refuse to fit cold. A shaft that slides into its bore at machining temperature seizes at winter dawn — the clearance was a gap sized at one temperature and spent by the ledger at another. The pinned rail arithmetic in miniature: a 0.02 mm clearance on a 100 mm steel shaft-bore pair is swallowed by a cooling of 0.02/(12.0e-6 × 100) = 16.7 °C against the sizing temperature. Interference fits use the same physics deliberately — assembly heat or cold opens the gap, room temperature closes it into the preload of lesson 3.1\u2019s misfit ledger. One law, two temperatures, every press-fit on the shop floor.' },
    { kind: 'para', text: 'The axial toolkit now handles forces nobody applies: assemblies load themselves through misfit (lesson 3.1) and temperature (this lesson) with the same three-step machine. One frontier remains in the chapter\u2019s register — the local truths that σ = P/A quietly assumes. Away from grips and discontinuities the read is honest; near a hole or a step it is not, and under three simultaneous stress components the whole one-dimensional bookkeeping needs its generalization. The final lesson prices all of it: Saint-Venant\u2019s principle, stress concentrations, and the multiaxial law.' },
  ],
}
