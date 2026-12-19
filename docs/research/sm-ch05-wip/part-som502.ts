import type { Block, Lesson } from '../../../src/data/library/types'

/* part-som502 — seat 5.2 'Load, Shear and Moment: the Differential Relations'
 * (ENG RUN 27, orchestrator-writes after the wave + fast-tier solo relaunch
 * died empty — the 32nd-34th record, the degraded-gateway law). Every number
 * rides pin_check_sm5.py 116 GREEN at engine truth exactly (WS2 the UDL
 * witness: R_A = R_B = 12 kN, V = 12 − 4x ladder 12/8/4/0/−4/−8/−12,
 * M = 12x − 2x² ladder 10/16/18/16/10, M_max 18 = wL²/8 both roads at x 3
 * where V crosses zero, dV/dx = −4 = −w, ΔV span −24 = −load area; WS3 the
 * mixed-load witness: R_B 11.5 = 92/8, R_A 10.5, V 10.5 / 0.5 / 0.5 − 3(x−4),
 * V(6) = −5.5, V zero at x 4.1666667, V(8−) = −11.5 = −R_B, M 21 @2 / 22 @4 /
 * 22.0416667 @4.1666667 / 0 @8, ΔV on [4,8] = −12, areas 21 / 1 / 0.0416667 /
 * −22.0416667; WS5 the couple witness: R_A −3 down, R_B +3, V = −3 constant,
 * M −6 → jump +15 → +9 → 0 at x 5). Helper family somP (stems somP, c502,
 * f502), palette c502 value-identical to the DLD slate. STUDY-NEVER-
 * REPRODUCE absolute: every witness, figure, quiz item and exercise below is
 * OUR OWN. Reference ground: Beer & Johnston 7e ch.5 (Shear and Bending-
 * Moment Diagrams) + Gere & Goodno 9e ch.4 + NPTEL IITM 112106319 /
 * 112107147 lec25 + MIT 2.001 LEC 5-6 (SOURCE_LOG eng-sm-ch05-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c502 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f502 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somPSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somPTxt = (x: number, y: number, s: string, size = 13, color = c502.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f502}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somPLine = (x1: number, y1: number, x2: number, y2: number, color = c502.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somPRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somPCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somPDot = (x: number, y: number, color = c502.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somPPoly = (pts: [number, number][], color = c502.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somPArrow = (x1: number, y1: number, x2: number, y2: number, color = c502.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somPLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — the slope law on WS2. */
const somPF1 = (): string => {
  const p: string[] = []
  const X = (x: number): number => 90 + x * 78
  p.push(somPTxt(320, 22, 'The slope law: dV/dx = −w on WS2', 13.5, c502.ink, 'middle', '700'))
  p.push(somPRect(X(0), 40, X(6) - X(0), 12, c502.panel, c502.red, 1.6))
  p.push(somPTxt(X(3), 34, 'w = 4 kN/m down along the whole span', 11.5, c502.red, 'middle', '700'))
  somPLine(X(0), 84, X(6), 84, c502.sep, 1.4)
  p.push(somPTxt(40, 88, 'V (kN)', 11, c502.mid, 'end'))
  p.push(somPPoly([[X(0), 48], [X(6), 120]], c502.green, 2.6))
  p.push(somPLine(X(0), 84, X(6), 84, c502.sep, 1.2, '4 3'))
  p.push(somPDot(X(3), 84, c502.amber, 5))
  p.push(somPTxt(X(3), 74, 'V = 0 at x 3', 11, c502.amber, 'middle', '700'))
  p.push(somPTxt(X(0.4), 52, 'V(0) = 12', 10.5, c502.green, 'start', '700'))
  p.push(somPTxt(X(5.4), 134, 'V(6) = −12', 10.5, c502.red, 'middle', '700'))
  p.push(somPLine(X(1), 56, X(1), 72, c502.teal, 2))
  p.push(somPTxt(X(1), 66, 'slope −4 kN per metre', 10.5, c502.tealInk, 'start', '700'))
  p.push(somPTxt(320, 172, 'the load intensity IS the shear slope: constant w gives a straight V', 12, c502.mid))
  return somPSvg(640, 196, 'UDL witness shear ramp with slope annotation', p.join(''))
}

/* F2 — the vertex law on WS2. */
const somPF2 = (): string => {
  const p: string[] = []
  const X = (x: number): number => 90 + x * 78
  p.push(somPTxt(320, 22, 'The vertex law: M peaks exactly where V crosses zero', 13.5, c502.ink, 'middle', '700'))
  somPLine(X(0), 60, X(6), 60, c502.sep, 1.4)
  p.push(somPTxt(40, 64, 'V (kN)', 11, c502.mid, 'end'))
  p.push(somPPoly([[X(0), 28], [X(6), 92]], c502.green, 2.2))
  p.push(somPDot(X(3), 60, c502.amber, 5))
  somPLine(X(3), 60, X(3), 168, c502.sep, 1.4, '3 3')
  p.push(somPTxt(X(3), 22, 'the zero tick', 10.5, c502.amber, 'middle', '700'))
  somPLine(X(0), 172, X(6), 172, c502.sep, 1.4)
  p.push(somPTxt(40, 176, 'M (kN·m)', 11, c502.mid, 'end'))
  const Y = (m: number): number => 172 - m * 5.2
  const par = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6].map((x) => [X(x), Y(12 * x - 2 * x * x)] as [number, number])
  p.push(somPPoly(par, c502.orange, 2.6))
  p.push(somPDot(X(3), Y(18), c502.orange, 5.5))
  p.push(somPTxt(X(3), Y(18) - 12, 'M_max 18 = wL²/8', 11, c502.orange, 'middle', '700'))
  p.push(somPTxt(X(1), 188, '10', 10.5, c502.mid), somPTxt(X(2), 188, '16', 10.5, c502.mid), somPTxt(X(4), 188, '16', 10.5, c502.mid), somPTxt(X(5), 188, '10', 10.5, c502.mid))
  p.push(somPTxt(320, 216, 'the dashed plumb line is the whole law: climb under positive V, peak at zero, fall under negative', 12, c502.mid))
  return somPSvg(640, 236, 'Vertex law with moment parabola under shear zero crossing', p.join(''))
}

/* F3 — WS3 full load path. */
const somPF3 = (): string => {
  const p: string[] = []
  const X = (x: number): number => 70 + x * 62
  p.push(somPTxt(320, 18, 'WS3: P 10 kN at x 2 + w 3 kN/m on [4, 8]', 13.5, c502.ink, 'middle', '700'))
  p.push(somPRect(X(0), 38, X(8) - X(0), 9, c502.amber))
  p.push(somPPoly([[X(0), 56], [X(0) - 12, 38], [X(0) + 12, 38]], c502.teal, 2, c502.white))
  p.push(somPTxt(X(0) - 16, 34, 'R_A 10.5', 10.5, c502.tealInk, 'end', '700'))
  p.push(somPCirc(X(8), 52, 7, c502.white, c502.teal, 2))
  p.push(somPTxt(X(8) + 14, 36, 'R_B 11.5', 10.5, c502.tealInk, 'start', '700'))
  p.push(somPArrow(X(2), 16, X(2), 34, c502.red, 2))
  p.push(somPTxt(X(2), 12, 'P 10', 10.5, c502.red, 'middle', '700'))
  p.push(somPRect(X(4), 22, X(4) - X(0), 0, 'none'))
  p.push(somPRect(X(4), 20, X(8) - X(4), 14, c502.panel, c502.red, 1.4))
  p.push(somPTxt(X(6), 16, 'w 3 kN/m', 10.5, c502.red, 'middle', '700'))
  somPLine(X(0), 80, X(8), 80, c502.sep, 1.4)
  p.push(somPTxt(26, 84, 'V', 10.5, c502.mid, 'end'))
  p.push(somPPoly([[X(0), 56], [X(2), 56], [X(2), 74], [X(4), 74], [X(6.1666667), 114], [X(8), 114]], c502.green, 2.2))
  p.push(somPLine(X(0), 80, X(8), 80, c502.sep, 1.1, '4 3'))
  p.push(somPTxt(X(1), 50, '10.5', 10, c502.green, 'middle', '700'))
  p.push(somPTxt(X(3), 70, '0.5', 10, c502.green, 'middle', '700'))
  p.push(somPDot(X(4.1666667), 80, c502.amber, 4))
  p.push(somPTxt(X(4.4), 104, 'zero at 4.17', 10, c502.amber, 'start', '700'))
  p.push(somPTxt(X(7), 126, '−11.5 = −R_B', 10, c502.red, 'middle', '700'))
  somPLine(X(0), 144, X(8), 144, c502.sep, 1.4)
  p.push(somPTxt(26, 148, 'M', 10.5, c502.mid, 'end'))
  const Y = (m: number): number => 144 - m * 3.4
  const seg = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4].map((x) => [X(x), Y(x < 2 ? 10.5 * x : 21 + 0.5 * (x - 2))] as [number, number])
  p.push(somPPoly(seg, c502.orange, 2.2))
  const seg2 = [4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8].map((x) => [X(x), Y(22 + 0.5 * (x - 4) - 1.5 * (x - 4) * (x - 4))] as [number, number])
  p.push(somPPoly(seg2, c502.orange, 2.2))
  p.push(somPDot(X(2), Y(21), c502.orange, 4))
  p.push(somPDot(X(4.1666667), Y(22.0416667), c502.orange, 5))
  p.push(somPTxt(X(4.4), Y(22.0416667) - 10, 'M_max 22.04', 10, c502.orange, 'start', '700'))
  p.push(somPTxt(X(6.5), 158, 'closes to 0 at B', 10, c502.mid))
  p.push(somPTxt(320, 196, 'three V stretches, two M lines and one parabola — the mixed path in one picture', 12, c502.mid))
  return somPSvg(640, 216, 'WS3 mixed load beam with shear and moment diagrams', p.join(''))
}

/* F4 — the signed-area walk on WS3. */
const somPF4 = (): string => {
  const p: string[] = []
  p.push(somPTxt(320, 24, 'The signed-area walk: ΔM = area under V', 13.5, c502.ink, 'middle', '700'))
  const bars: [string, number, string][] = [['[0, 2]: 21', 21, c502.green], ['[2, 4]: 1', 1, c502.green], ['sliver 4→4.17: +0.042', 0.4, c502.amber], ['triangle 4.17→8: −22.04', 22, c502.red]]
  bars.forEach(([lab, v, col], i) => {
    const x = 90 + i * 130
    const h = Math.max(6, Math.round(v / 22 * 90))
    const y = 150 - (v >= 0 ? h : 0)
    p.push(somPRect(x, y, 64, h, col, '', 0, 3))
    p.push(somPTxt(x + 32, y - 8, lab.split(': ')[1], 10.5, v >= 0 ? c502.tealInk : c502.red, 'middle', '700'))
    p.push(somPTxt(x + 32, 168, lab.split(': ')[0], 10, c502.mid))
  })
  p.push(somPLine(70, 150, 570, 150, c502.sep, 1.6))
  p.push(somPTxt(320, 196, 'the M ledger: 0 → 21 → 22 → 22.0416667 → 0 — the walk closes where the beam ends', 12, c502.tealInk))
  p.push(somPTxt(320, 220, 'positive areas raise M, negative areas lower it — sign is the whole bookkeeping', 12, c502.mid))
  return somPSvg(640, 240, 'Signed area walk bars landing moment ledger', p.join(''))
}

/* F5 — the couple witness WS5. */
const somPF5 = (): string => {
  const p: string[] = []
  const X = (x: number): number => 110 + x * 80
  p.push(somPTxt(320, 22, 'The couple witness: V never jumps, M jumps by the couple', 13.5, c502.ink, 'middle', '700'))
  p.push(somPRect(X(0), 44, X(5) - X(0), 9, c502.amber))
  p.push(somPPoly([[X(0), 62], [X(0) - 12, 44], [X(0) + 12, 44]], c502.teal, 2, c502.white))
  p.push(somPTxt(X(0) - 14, 40, 'R_A 3 down', 10.5, c502.tealInk, 'end', '700'))
  p.push(somPCirc(X(5), 58, 7, c502.white, c502.teal, 2))
  p.push(somPTxt(X(5) + 14, 42, 'R_B 3 up', 10.5, c502.tealInk, 'start', '700'))
  p.push(somPCirc(X(2), 34, 13, c502.panel, c502.orange, 2.4))
  p.push(somPArrow(X(2) + 9, 34, X(2) - 9, 30, c502.orange, 2))
  p.push(somPTxt(X(2), 14, 'M0 = 15 kN·m at x 2', 11, c502.orange, 'middle', '700'))
  somPLine(X(0), 92, X(5), 92, c502.sep, 1.4)
  p.push(somPTxt(56, 96, 'V (kN)', 10.5, c502.mid, 'end'))
  p.push(somPPoly([[X(0), 106], [X(5), 106]], c502.green, 2.4))
  p.push(somPTxt(X(2.5), 118, 'V = −3 constant — the couple adds NO force, so no jump', 11, c502.green, 'middle', '700'))
  somPLine(X(0), 152, X(5), 152, c502.sep, 1.4)
  p.push(somPTxt(56, 156, 'M (kN·m)', 10.5, c502.mid, 'end'))
  p.push(somPPoly([[X(0), 152], [X(2), 182]], c502.orange, 2.4))
  p.push(somPLine(X(2), 152, X(2), 122, c502.amber, 1.8, '4 3'))
  p.push(somPPoly([[X(2), 122], [X(5), 152]], c502.orange, 2.4))
  p.push(somPDot(X(2), 182, c502.orange, 4.5))
  p.push(somPDot(X(2), 122, c502.orange, 4.5))
  p.push(somPTxt(X(1.5), 196, '−6', 10.5, c502.red, 'middle', '700'))
  p.push(somPTxt(X(2) + 12, 128, 'jump +15', 10.5, c502.amber, 'start', '700'))
  p.push(somPTxt(X(2.8), 132, '+9', 10.5, c502.orange, 'start', '700'))
  p.push(somPTxt(320, 232, 'one couple, one discontinuity — and the diagrams still close at both ends', 12, c502.mid))
  return somPSvg(640, 252, 'Couple witness with flat shear and moment jump', p.join(''))
}

/* F6 — the relation card. */
const somPF6 = (): string => {
  const p: string[] = []
  p.push(somPTxt(320, 24, 'The relation card: q → V → M', 13.5, c502.ink, 'middle', '700'))
  const rows: [string, string, string][] = [
    ['q (kN/m)', 'the load line — forces and distributed intensities', c502.red],
    ['V (kN)', 'integrate q once; slope −w; jumps at point forces', c502.green],
    ['M (kN·m)', 'integrate V once; slope V; jumps at couples', c502.orange],
  ]
  rows.forEach(([t, d, col], i) => {
    const y = 66 + i * 62
    p.push(somPRect(120, y - 16, 400, 44, c502.panel, col, 2, 6))
    p.push(somPTxt(150, y + 6, t, 12.5, col, 'start', '700'))
    p.push(somPTxt(215, y + 6, d, 10.5, c502.tealInk, 'start'))
    if (i < 2) {
      p.push(somPArrow(540, y + 24, 540, y + 44, c502.mid, 2))
      p.push(somPTxt(536, y + 58, 'integrate: slope −w / area into V' , 9.5, c502.mid, 'end'))
    }
  })
  p.push(somPTxt(320, 244, 'downhill: differentiate to check · uphill: integrate to build — the card drafts both ways', 12, c502.mid))
  return somPSvg(640, 264, 'Relation card with load shear moment ladder', p.join(''))
}

export const lessonSom502: Lesson = {
  id: 'som-load-shear-moment-differential-relations',
  number: '5.2',
  title: 'Load, Shear and Moment: the Differential Relations',
  concepts: ['dV/dx = −w', 'dM/dx = V', 'area under V diagram', 'vertex law', 'couple jump', 'closure discipline', 'signed-area walk'],
  objectives: [
    'State and apply the two differential relations dV/dx = −w and dM/dx = V on real load paths',
    'Walk ΔM = area under V and ΔV = −area under load as the diagrams are drawn, not after',
    'Locate maximum moments by the vertex law (V crossing zero) on distributed-load beams',
    'Price the couple\u2019s discontinuity honestly: V continuous, M jumping by the couple',
    'Close every diagram at the supports and free ends as the standing error-catch',
  ],
  prerequisites: ['som-diagrams-fluent-craft'],
  sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'heading', text: 'From rules to relations' },
    { kind: 'para', text: 'Seat 5.1 taught the diagrams as six rules; this seat states the two of them that do the heavy lifting as DIFFERENTIAL RELATIONS and prices both on real load paths. The first relation, dV/dx = −w, says the shear diagram\u2019s slope at any station is minus the load intensity there — under w = 0 the shear is flat, under a constant w it ramps linearly, under richer loads it curves. The second, dM/dx = V, says the moment diagram\u2019s slope is the shear value itself. Integrated, they become the area laws: ΔV = minus the area under the load curve, and ΔM = the area under the V diagram. Together they are the grammar of every beam drawing ever drafted — and they are also a FREE error-catch, because any diagram that violates them is wrong before a single formula is checked.' },
    { kind: 'para', text: 'The seat\u2019s witnesses are chosen to exercise every branch of the relations. WS2, the UDL witness (a 6 m span carrying w = 4 kN/m across its whole length), is the pure case: a straight V ramp, a parabolic M, the vertex law in its cleanest form. WS3, the mixed-load witness (8 m span, a 10 kN point force at x = 2 and a 3 kN/m stretch over [4, 8]), is the exam\u2019s favourite animal: three V stretches, a plateau at 0.5 kN, a vertex hiding at x = 4.1666667, and a signed-area walk with a sliver and a big triangle. WS5, the couple witness (5 m span, one 15 kN·m couple), prices the discontinuity the point loads cannot show: V continuous, M jumping. Every number below rides the pin engine at double precision.' },
    { kind: 'terms', items: [
      { term: 'differential relations', def: 'the pair dV/dx = −w and dM/dx = V linking load, shear and moment diagrams' },
      { term: 'area law (ΔM)', def: 'the change in bending moment between two stations equals the signed area under the V diagram between them' },
      { term: 'load-area law (ΔV)', def: 'the change in shear across a stretch equals MINUS the area under the load curve on that stretch' },
      { term: 'vertex law', def: 'the bending moment is extreme exactly where V crosses zero (or where V itself jumps)' },
      { term: 'closure discipline', def: 'the standing check that diagrams end at the values the supports and free ends demand (usually zero)' },
      { term: 'signed area', def: 'area counted with sign: positive under positive V (raising M), negative under negative V (lowering M)' },
      { term: 'concentrated couple', def: 'a pure moment applied at a station (kN·m): adds no net force, so V stays continuous while M steps' },
    ] },
    { kind: 'heading', text: 'WS2: the UDL witness and the slope law' },
    { kind: 'para', text: 'WS2 is simply supported, L = 6 m, carrying w = 4 kN/m down along its whole span. Reactions first: the total load is 4 × 6 = 24 kN, split evenly, so R_A = R_B = 12 kN. Now the slope law draws V without a single formula: V starts at 12 (the R_A step) and ramps DOWN at w = 4 kN per metre across the span — the ladder at x = 0, 1, 2, 3, 4, 5, 6 reads 12, 8, 4, 0, −4, −8, −12 kN. The ramp crosses zero exactly at midspan (x = 3), and closes at −12 at B — which is exactly −R_B, the closure read seat 5.1 promised: the last meter of ramp lands the diagram precisely on the reaction it must meet.' },
    { kind: 'para', text: 'The load-area law is the same walk stated as arithmetic: ΔV across the whole span = −(area under the load curve) = −(4 × 6) = −24 kN, and indeed V goes from +12 to −12, a drop of exactly 24. The M diagram now rises by the second relation: its slope is V itself, big and positive at A, shrinking to zero at midspan, then growing negative — a PARABOLA, because a linear V integrates to a quadratic M. The ladder at x = 1, 2, 3, 4, 5 reads 10, 16, 18, 16, 10 kN·m, and the peak is worth two roads: the vertex read 18 kN·m and the standard formula wL²/8 = 4·36/8 = 18 kN·m — the witness\u2019s identity check, exact to every decimal.' },
    { kind: 'para', text: 'The closure read on WS2 deserves its own sentence because it is the relation that keeps the walk honest. The ramp ends at −12 kN — and −12 is exactly −R_B: the diagram\u2019s last value is the reaction it must meet, forced by the load-area law rather than by luck. The symmetry of the beam doubles the check: V crosses zero exactly at midspan (x = 3), and the M ladder reads symmetrically 10/16/18/16/10, because a symmetric load on a symmetric span drafts symmetric diagrams. Neither fact is decoration — both are catches. A ramp that ends anywhere but −R_B has miscounted its areas; a vertex that lands off midspan on this beam has flipped a sign. The relations price the diagram AND audit it in the same pass.' },
    { kind: 'figure', caption: 'Figure F1 — the slope law on WS2: the load strip w = 4 kN/m and the V ramp 12 → −12 with its slope −4 kN/m annotation.', svg: somPF1() },
    { kind: 'heading', text: 'The vertex law' },
    { kind: 'para', text: 'WS2\u2019s peak moment sits at x = 3 — and the relations say WHY, not just where. M climbs while V is positive, falls while V is negative; its slope passes through zero exactly where V does. So on any distributed-load beam, the maximum moment sits at the V zero-crossing: THE VERTEX LAW. Figure F2 draws the plumb line: the V ramp\u2019s tick at x = 3 hangs directly above the parabola\u2019s vertex at 18 kN·m. The law is the chapter\u2019s fastest locator — on WS3 it will find a vertex the piecewise formulas would happily miss at a glance — and it doubles as the design rule of thumb (the beam\u2019s worst fibre stress lives at the vertex, chapter 6\u2019s business). One caution keeps it honest: at a V JUMP the moment keeps climbing right through the discontinuity (the slope flips mid-stride), so on point-load beams the apex rides the jump itself, seat 5.1\u2019s WS1 case.' },
    { kind: 'para', text: 'The vertex law also carries the seat\u2019s design preview. Chapter 6 sizes beams by their extreme fibre stress, and that stress scales with the extreme moment — so the vertex is where the section must be strongest. On WS2 the peak 18 kN·m sits at midspan, which is why simply supported floor beams are deepest there; on WS3 the peak 22.0416667 kN·m sits at 4.1666667 m, just past the mid-point toward the loaded stretch — the load map, not habit, decides. The law even warns the designer about the OTHER peak: where V is most negative, M is falling fastest, and on beams with overhangs or fixed ends the falling side can overtake the vertex (WS4\u2019s −4 at B was small, but a heavier overhang flips the verdict). The census the relations draft is the census design consumes.' },
    { kind: 'para', text: 'The design ubiquity of WS2\u2019s case deserves a paragraph of its own, because the UDL is the load the built world actually applies. Self-weight of a uniform member is a UDL; brick veneer on a floor beam is a UDL; snow on a roof girder is a UDL; the water load on a small culvert deck is very nearly one. That ubiquity is why the relations were first drawn as drafting instruments: the mill and railway engineers of the 19th century drew w strips on every girder they sized, and the vertex law told them where the deepest section belonged before a single formula ran. The modern reader inherits the same economy \u2014 reactions, one slope, one vertex read, one closure \u2014 and the exam’s most common beam question is WS2 with different numbers, which is why this witness’s ladder is worth knowing by heart: 12/8/4/0/−4/−8/−12 and 10/16/18/16/10.' },
    { kind: 'figure', caption: 'Figure F2 — the vertex law: the M parabola 10/16/18/16/10 peaking at 18 exactly under V\u2019s zero tick at x = 3.', svg: somPF2() },
    { kind: 'example', title: 'WS2 priced end to end by the relations only', steps: [
      'Split: reactions; the V ramp; the M parabola; the checks.',
      'Take: R_A = R_B = wL/2 = 12 kN; the V ladder 12/8/4/0/−4/−8/−12 (slope −4 = −w).',
      'Take: ΔV across the span = −(4·6) = −24 — from +12 to −12, the law holds.',
      'Take: slope of M = V; the areas stack to the M ladder 10/16/18/16/10 with the vertex 18 at x = 3.',
      'Check: wL²/8 = 4·36/8 = 18 — the vertex read and the formula agree exactly.',
      'Take: the closure road — V(6−) = 12 − 4·6 = −12 = −R_B; M(6) = 12·6 − 2·36 = 0 — the far end closes.',
      'Check: M(6) = 0 — the closure at B.',
      'Hence: WS2 priced by slopes and areas alone — the vertex law located the peak before any formula ran.'],
      answer: 'R_A = R_B = 12 kN; V 12 → −12 (slope −4); M peaks 18 kN·m at x = 3 = wL²/8 — all four relation reads hold.' },
    { kind: 'heading', text: 'WS3: the mixed-load witness' },
    { kind: 'para', text: 'WS3 carries the exam\u2019s whole zoo at once: simply supported, L = 8 m; P = 10 kN down at x = 2; w = 3 kN/m down on [4, 8]. Reactions by moments about A: R_B·8 = 10·2 + 3·4·6 = 20 + 72 = 92, so R_B = 11.5 kN, and R_A = 22 − 11.5 = 10.5 kN. The V walk now changes costume three times: +10.5 kN from A to the point load; a JUMP of −10 at x = 2 leaves a slim plateau at +0.5 kN from x = 2 to x = 4; then the distributed stretch ramps V at −3 per metre from 0.5: V(6) = −5.5, and the ramp crosses zero at x = 4.1666667 m (= 4 + 0.5/3). The ramp ends at V(8−) = 0.5 − 3·4 = −11.5 kN — again exactly −R_B, the closure read passing on the mixed path.' },
    { kind: 'para', text: 'The slim plateau between x = 2 and x = 4 is the witness\u2019s quiet teacher. A 0.5 kN shear is almost nothing — two percent of the reaction — yet the M ledger still climbs under it, by exactly 1 kN·m over two metres, and the plateau\u2019s existence is what lets the parabola start from 22 rather than from 21. Mixed beams teach that the diagrams carry EVERY station\u2019s information: there is no stretch so small that its area can be skipped, because the skipped area is precisely where the next formula\u2019s constant must come from. The exam\u2019s mixed-beam problems are graded on exactly this completeness — the candidate who jumps the shear from 10.5 straight to the ramp (forgetting the point load\u2019s own −10 step before the UDL begins) lands a plateau of 10.5 and a vertex off by ten kilonewton-metres, and every subsequent read inherits the error.' },
    { kind: 'para', text: 'The M walk collects the areas as it goes: 10.5 × 2 = 21 kN·m at x = 2; the plateau adds 0.5 × 2 = 1 kN·m to reach 22 at x = 4; and the ramp\u2019s area now splits its sign — a positive sliver 0.5 × 0.1666667/2 = 0.0416667 kN·m while V is still positive, then a big negative triangle as V runs to −11.5. The signed total on [4, 8] is −22 kN·m, landing M(8) = 0 — the closure again. The parabola\u2019s vertex sits where the ramp crossed zero: M_max = 22.0416667 kN·m at x = 4.1666667 m. Note what the relations did: the maximum moment hides 0.1666667 m PAST the plateau\u2019s end, a station no piecewise glance would flag — but the vertex law found it, because it is where V crosses zero.' },
    { kind: 'figure', caption: 'Figure F3 — WS3\u2019s full load path: three V stretches (10.5 / 0.5 plateau / ramp through zero at 4.1666667) and the M ledger 21 → 22 → 22.0416667 → 0.', svg: somPF3() },
    { kind: 'heading', text: 'The signed-area walk' },
    { kind: 'para', text: 'Figure F4 draws WS3\u2019s M ledger as the four bars it is: 21 under the first stretch, 1 under the plateau, the +0.0416667 sliver, and the −22.0416667 triangle that closes the ledger to zero. The walk is the relations\u2019 practical form, and its bookkeeping rule is one line: areas ADD WITH SIGN — positive V raises M, negative V lowers it. Draftsmen ran exactly this walk by ruler for a century before symbolic engines existed, and the modern FE preprocessor runs it in brackets (seat 5.3\u2019s subject). The walk\u2019s speed is its trap: under exam pressure the sliver is the term most often dropped, and dropping 0.0416667 costs the vertex read its honesty (22.0416667 becomes 22 — close, but the closure then misses by exactly the sliver\u2019s worth of area). The discipline is to call out EVERY stretch\u2019s area, however small, before stacking.' },
    { kind: 'para', text: 'The trapezoid is the walk\u2019s workhorse formula and worth naming: the area under a linear V stretch is the average of its end values times the length — (V_start + V_end)/2 × span. On WS3\u2019s [0, 2] stretch that is (10.5 + 0.5)/2 × 2 = 21 kN·m, the exact landing the example confirms; on [2, 4] it is (0.5 + 0.5)/2 × 2 = 1. Triangles and rectangles are the trapezoid\u2019s special cases, and parabola-under-curve areas (the load side of the law) follow the same averaging logic one power up. The formula\u2019s power is that it runs on END VALUES the draftsman already trusts — no antiderivative is ever written, which is why the walk survives the exam hall\u2019s arithmetic pressure where symbol-pushing fails.' },
    { kind: 'para', text: 'The DOWNHILL direction of the card is worth running once on WS2 as a rehearsal, because it is the ten-second audit under exam pressure. Take any drawn V ramp: its slope must read −4 kN/m per metre of span — measure two ladder values a metre apart (12 to 8) and the slope is confirmed. Take the drawn M curve: its slope must equal V everywhere — at x = 1 the slope should read 8, and indeed the ladder climbs from 10 toward 16 at that rate; at x = 4 the slope should read −4, and the ladder falls from 18 toward 16 (wait \u2014 at x = 4 the climb is over; the fall from 18 through 16 to 10 runs at −4 per metre, exactly V(4)). Both audits pass without a formula, and an error as small as a mis-stepped ladder value breaks one of them locally \u2014 which is the point: the downhill checks catch errors where they live.' },
    { kind: 'figure', caption: 'Figure F4 — the signed-area walk on WS3: 21 / 1 / +0.0416667 / −22.0416667 stacking to the closure at zero.', svg: somPF4() },
    { kind: 'heading', text: 'WS5: the couple witness' },
    { kind: 'para', text: 'WS5 isolates the discontinuity the first two witnesses cannot show. A 5 m simply supported beam carries NOTHING but a sag-positive couple M0 = 15 kN·m applied at x = 2. Statics: ΣM_A = 0 gives R_B·5 = 15, so R_B = 3 kN up — and R_A = −3 kN, i.e. 3 kN DOWNWARD (the couple makes the near support pull). Now the jump rules split the couple\u2019s effect exactly as promised: a couple carries NO net force, so V NEVER JUMPS — V = −3 kN, constant across the whole span (the left-segment upward sum is just R_A). But M steps: slope −3 per metre drives M from 0 down to −6 kN·m at x = 2−, the couple JUMPS M by +15 to +9 kN·m, and the slope −3 carries it back to M(5) = 0 — the closure at B, exact.' },
    { kind: 'para', text: 'The witness\u2019s lesson is the pair of twins: V continuous through a couple, M continuous through a point force — the two loads each disturb exactly one diagram. The exam exploits the asymmetry relentlessly (the couple\u2019s V-continuity is among the most-missed reads in beam mechanics), and the design world leans on it: couples enter beams through eccentric connections and gear reactions, and their M-jumps are where flange stress peaks live. Figure F5 shows the flat V line and the single M riser of exactly 15 — one load, one discontinuity, both diagrams still closing at the ends.' },
    { kind: 'para', text: 'WS5 also earns its keep as the mirror-maker. Flip the couple\u2019s sense (hogging-negative) and the ladder flips: +6, a −15 step, −9, closure 0 — every sign reversed, every continuity unchanged, and the reactions swap too (R_A pulls UP, R_B pushes down). The pair of ladders is the examiner\u2019s favourite discriminator: candidates who memorized \u2014couple gives a jump\u2014 without the SIGN convention land the wrong ladder half the time, and the half marks they lose are the convention\u2019s tuition fee. The design reader should note the +9 kN·m sagging peak near midspan-right: a pure couple on a simply supported beam produces its WORST moment near the couple itself, which is why eccentric connections are detailed with stiffeners rather than hope.' },
    { kind: 'figure', caption: 'Figure F5 — WS5: V flat at −3 kN (no jump through the couple), M running −6 → jump +15 → +9 → closure 0.', svg: somPF5() },
    { kind: 'heading', text: 'The relation card' },
    { kind: 'para', text: 'Everything this seat priced folds into one card, and Figure F6 is that card. The load line q sits on top; one integration down sits V (slope −w, jumps at point forces); one more sits M (slope V, jumps at couples). The card drafts BOTH ways: uphill by integration — build V from the load areas, build M from the V areas, fold the constants into the reactions — and downhill by differentiation — CHECK any drawn diagram by verifying its slopes against the card (does the V slope really read −w on the loaded stretch? does the M slope really equal V?). The downhill direction is the free error-catch under exam pressure: a diagram that survives its own slopes is almost certainly right, because the relations are local — they catch errors where they live instead of at the far end. Seat 5.3 will write the card\u2019s uphill direction as one line of brackets per diagram.' },
    { kind: 'para', text: 'The card also states the seat\u2019s position in the chapter\u2019s arc. Seat 5.1 drew the diagrams as rules; this seat proved the rules are calculus in drafting clothes; seat 5.3 will compress the calculus into bracket notation that writes a whole diagram as one line. The compression is not convenience for its own sake: one-line diagrams are what symbolic engines, FE preprocessors and this book\u2019s own verifiers compute, and the bracket form makes the closures automatic (the far-end evaluation falls out of the line rather than from a walk). A reader who owns the card AND the brackets can draft by hand, verify by line, and defend both — which is the whole competence the chapter exists to build.' },
    { kind: 'para', text: 'One final honest note on what the relations do NOT cover, so the card is quoted with its conditions in the same breath \u2014 the shelf\u2019s standing law. The relations are statements of equilibrium along the beam’s axis: they assume the beam is straight and the loads act transversely in one plane, and they say nothing about the material, the section, or the deflections (chapter 6 converts V and M into stresses; chapter 8 converts M into curvature). They also do not price the INTERNAL details of the load transfer \u2014 the local crushing under a bearing plate, the shear lag near a flange \u2014 which live in chapter 6\u2019s shearing-stress world. Within their conditions the relations are exact; outside them the honest draftsman names the boundary and calls the bigger theory. Every formula in this book carries its passport; the relations\u2019 passport has exactly two entries.' },
    { kind: 'figure', caption: 'Figure F6 — the relation card: the q → V → M ladder with the integration arrows carrying the slope/area laws.', svg: somPF6() },
    { kind: 'table', caption: 'The three witnesses\u2019 relation ledger (every number engine-pinned, pin_check_sm5.py 116 GREEN)', head: ['read', 'WS2 (UDL)', 'WS3 (mixed)', 'WS5 (couple)'], rows: [
      ['reactions (kN)', '12 / 12', '10.5 / 11.5', '−3 (down) / +3'],
      ['V shape', 'ramp 12 → −12 (slope −4)', '10.5 / plateau 0.5 / ramp to −11.5', 'constant −3'],
      ['dV/dx = −w', '−4 everywhere', '−3 on [4, 8]; 0 elsewhere', '0 (no distributed load)'],
      ['M landmarks (kN·m)', '10/16/18/16/10, peak 18 = wL²/8', '21 / 22 / 22.0416667 at x 4.1666667', '−6 → jump +15 → +9 → 0'],
      ['ΔV read (kN)', '−24 = −(4·6)', '−12 on [4,8] = −(3·4)', '0 across the couple'],
      ['closures', 'V(6−) = −12 = −R_B; M(6) = 0', 'V(8−) = −11.5 = −R_B; M(8) = 0', 'M(5) = 0'],
      ['the vertex read', 'M_max 18 kN·m at x 3', 'M_max 22.0416667 kN·m at x 4.1666667', 'peak +9 right of the couple'],
    ] },
    { kind: 'callout', tone: 'warn', title: 'Three relation traps', text: 'Trap one: the SIGN of dV/dx — with x rightward and w downward the slope is MINUS w; writing +w flips every ramp. Trap two: reading M_max away from V = 0 — the vertex law is a theorem, not a habit; on WS3 the peak sits at 4.1666667, not at the plateau\u2019s end (where a hurried eye looks). Trap three: dropping the sliver — the +0.0416667 area is small but load-bearing; without it the closure misses by exactly its value and the whole walk is suspect.' },
    { kind: 'callout', tone: 'exam', title: 'The exam-corner pattern', text: 'The hall\u2019s costumes for this seat: the vertex-location question (find V\u2019s zero, quote M there — WS3\u2019s 4.1666667 / 22.0416667 pair); the couple trap (V continuous, M jumps — WS5 is the proof case); the area walk under time pressure (call out every stretch, slivers included); and the closure sprint (V(8−) = −R_B, M(end) = 0 as the ten-second error-catch). Name the costume, run the relation, and let the closures sign the work.' },
    { kind: 'callout', tone: 'historical', title: 'The relations become instruments', text: 'The differential relations carry a real lineage: Daniel Bernoulli and Euler\u2019s elastic-line correspondence of the 1730s-40s built the slope-curvature chain that beam theory climbs; Saint-Venant\u2019s 1864 beam notes systematized the internal-force accounting; and in the 1860s-70s Karl Culmann and Otto Mohr made the area walk a GRAPHICAL instrument — Mohr\u2019s diagram methods are the reason German engineering drawings of the era carry V and M curves ruled to scale. The card you hold is their machine, re-derivable from two lines of calculus. Dates and debts are the record; no quotes are invented.' },
    { kind: 'callout', tone: 'definition', title: 'The relations, boxed', text: 'With x measured along the beam, w the downward load intensity, V the shear (the upward-left sum) and M the sag-positive moment: dV/dx = −w and dM/dx = V. Their integrated forms: V(x₂) = V(x₁) − the area of w between the stations, and M(x₂) = M(x₁) + the area of V between them. The first pair is local (slopes), the second global (areas); both hold on any straight beam, prismatic or not, and break only where the load itself is singular — the jumps the jump rules already price.' },
    { kind: 'quiz', title: 'Seat 5.2 check', items: [
      { q: 'On a stretch carrying distributed load w downward, the shear diagram\u2019s slope is —',
        options: ['+w per metre — load adds shear', '0 — distributed loads never touch V', 'equal to V itself — the two relations coincide', '−w per metre — the relation dV/dx = −w', 'anything — the slope depends on the material'],
        answer: 3,
        explain: 'The first relation is dV/dx = −w: the load intensity is MINUS the shear slope (WS2\u2019s ramp falls at exactly 4 kN/m under w = 4). +w flips every ramp; distributed loads are precisely the thing that slopes V (constants hold it, jumps are point forces); dM/dx = V is the OTHER relation — the two never coincide; and no material property enters the statics of V and M.' },
      { q: 'On WS3, the maximum bending moment sits at —',
        options: ['x = 4 — the end of the plateau, where the UDL starts', 'x = 4.1666667 — exactly where the V ramp crosses zero', 'x = 2 — under the point load, like every beam', 'x = 8 — where V is most negative', 'x = 6 — the midpoint of the loaded stretch'],
        answer: 1,
        explain: 'The vertex law: M is extreme where V crosses zero. WS3\u2019s ramp 0.5 − 3(x−4) crosses at x = 4.1666667 m, and M there reads 22.0416667 kN·m — the seat\u2019s deepest read. The plateau\u2019s end (22) is close but NOT the peak; point loads locate peaks only through their jumps (WS1\u2019s case); the most-negative V locates the steepest M slope, not its peak; and midpoints are not where zero-crossings live.' },
      { q: 'A concentrated couple applied at a station causes —',
        options: ['V to jump by the couple and M to stay continuous', 'both V and M to jump by the couple', 'V to jump by half the couple — couples split their effect', 'neither diagram to change — couples are internal', 'V to stay continuous and M to jump by exactly the couple'],
        answer: 4,
        explain: 'The couple\u2019s twins: it adds NO net force, so V is continuous (WS5\u2019s V is flat at −3 across the whole span), but it injects a pure moment, so M steps by exactly the couple (−6 → +9 across M0 = 15). Point forces are the mirror case (V jumps, M continuous); halves and both-jumping have no basis; and a couple applied AT a station is an external load by every ledger.' },
      { q: 'The ΔV read across WS3\u2019s loaded stretch [4, 8] is —',
        options: ['+12 kN — the load area, added', '−12 kN — minus the load area 3·4, exactly as the ramp shows', '−1.5 kN — the average load times nothing', '−11.5 kN — the value of R_B', '0 — V starts and ends near the same plateau'],
        answer: 1,
        explain: 'The load-area law: ΔV = −(area under the load curve) = −(3 kN/m × 4 m) = −12 kN. The ramp carries V from +0.5 down to −11.5 — a drop of exactly 12, closing at −R_B. +12 inverts the sign; the average-intensity read scrambles the arithmetic; −11.5 is the ENDPOINT value, not the change; and 0 ignores the ramp entirely.' },
      { q: 'The closure discipline (diagrams ending at −R_B and at zero) is best described as —',
        options: ['a consequence of the ledger: the last load area lands V on −R_B and the last V area lands M on its end value', 'a courtesy step done if time remains', 'true only for simply supported beams', 'a check that replaces the need for correct reactions', 'an assumption about the supports'],
        answer: 0,
        explain: 'The closures are THEOREMS of the walk: summing every load area must leave V at the final reaction\u2019s negative (all loads are accounted for), and stacking every V area must land M at the end value the support or free end demands (WS2: −12 = −R_B and M(6) = 0; WS3: −11.5 = −R_B and M(8) = 0). They are checks, not replacements for correct reactions — wrong reactions fail the closure; and the discipline applies to overhangs, cantilevers and couples alike.' },
    ] },
    { kind: 'exercises', title: 'Seat 5.2 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'On WS2 (L = 6 m, w = 4 kN/m), read V at x = 1 and say what fixes its value there.',
          solution: ['Split: the ramp read.',
            'Take: V(x) = R_A − w·x = 12 − 4·1 = 8 kN.',
            'Check: the ladder 12/8/4/0/−4/−8/−12 places 8 exactly at x = 1 — the slope −4 at work.',
            'Hence: V(1) = 8 kN — the reaction minus one metre\u2019s load area.'],
          answer: 'V(1) = 8 kN.' },
        { q: 'On WS2, read the bending moment at x = 2.',
          solution: ['Split: the parabola read.',
            'Take: M(x) = 12x − 2x² at x = 2: 24 − 8 = 16 kN·m.',
            'Check: the area walk — 12·2 minus the triangle (4·2²/2 = 8) gives 16 — the two roads agree.',
            'Hence: M(2) = 16 kN·m.'],
          answer: 'M(2) = 16 kN·m.' },
        { q: 'State the slope of the V diagram on WS2 and what it means for the diagram\u2019s shape.',
          solution: ['Split: the relation, the value, the consequence.',
            'Take: dV/dx = −w = −4 kN per metre on the whole span.',
            'Take: the consequence — V is a straight line falling 4 kN per metre, from +12 at A to −12 at B.',
            'Check: the ladder 12/8/4/0/−4/−8/−12 falls uniformly — the shape is the relation.',
            'Hence: slope −4 kN/m; constant w always drafts a linear V.'],
          answer: 'dV/dx = −4 kN/m — V is one straight falling line.' },
      ] },
      { level: 'L2', questions: [
        { q: 'On WS3, price the ΔV read across the loaded stretch [4, 8] and name the law it exercises.',
          solution: ['Split: the load area, the law, the check.',
            'Take: area under the load on [4, 8] = 3 kN/m × 4 m = 12 kN.',
            'Take: the load-area law: ΔV = −12 kN.',
            'Check: the ramp carries V from +0.5 to −11.5 — a drop of exactly 12. The law holds to the decimal.',
            'Check: the closure downstream — V(8−) = −11.5 = −R_B confirms the drop landed exactly where the ledger demands.',
            'Hence: ΔV = −12 kN on [4, 8] — the load-area law priced.'],
          answer: 'ΔV = −12 kN = −(3·4) — the load-area law.',
          figures: [{ caption: 'The WS3 loaded strip: the 3 × 4 = 12 kN load rectangle and the ΔV = −12 bar it drives (S1).', svg: somPSvg(560, 180, 'Load rectangle and shear drop bar', [somPRect(90, 30, 260, 26, c502.panel, c502.red, 1.6), somPTxt(220, 22, 'w 3 kN/m on [4, 8]', 10.5, c502.red, 'middle', '700'), somPLine(90, 70, 350, 70, c502.sep, 1.4), somPPoly([[90, 62], [350, 98]], c502.green, 2.2), somPTxt(110, 58, '+0.5', 10, c502.green, 'start', '700'), somPTxt(330, 108, '−11.5', 10, c502.red, 'middle', '700'), somPRect(410, 62, 60, 48, c502.red, '', 0, 3), somPTxt(440, 56, 'ΔV', 10.5, c502.ink, 'middle', '700'), somPTxt(440, 124, '−12 kN', 10.5, c502.red, 'middle', '700'), somPTxt(280, 160, 'the load\u2019s whole area leaves V exactly −R_B', 11.5, c502.mid, 'middle')]) }] },
        { q: 'On WS3, read V at x = 6 and say which stretch\u2019s slope produced it.',
          solution: ['Split: the stretch, the ramp, the read.',
            'Take: x = 6 sits on the distributed stretch, where V ramps at −3 per metre from +0.5 at x = 4.',
            'Take: V(6) = 0.5 − 3·(6−4) = 0.5 − 6 = −5.5 kN.',
            'Check: the zero-crossing at 4.1666667 lies between — V is already negative at 6, consistent.',
            'Hence: V(6) = −5.5 kN, two metres down the −3 ramp.'],
          answer: 'V(6) = −5.5 kN.' },
        { q: 'On WS2, confirm the peak moment by both roads.',
          solution: ['Split: the vertex read and the formula read.',
            'Take: the vertex read — V crosses zero at x = 3; the area walk to there gives 12·3 − (4·3²/2) = 36 − 18 = 18 kN·m.',
            'Take: the formula read — M_max = wL²/8 = 4·36/8 = 18 kN·m.',
            'Check: identical to every decimal — the witness\u2019s identity.',
            'Hence: M_max = 18 kN·m at x = 3, both roads.'],
          answer: 'M_max = 18 kN·m = wL²/8 at the vertex.' },
      ] },
      { level: 'L3', questions: [
        { q: 'On WS3, locate where the V ramp crosses zero.',
          solution: ['Split: the ramp line, its root.',
            'Take: on [4, 8], V(x) = 0.5 − 3(x−4).',
            'Take: set 0.5 − 3(x−4) = 0: x − 4 = 0.5/3 = 0.1666667 → x = 4.1666667 m.',
            'Check: V(6) = −5.5 is consistent — the crossing sits just past the plateau\u2019s end.',
            'Check: at that station the plateau\u2019s +0.5 has just been eaten — three metres of ramp would need 9.5 more kN than the stretch carries, so the crossing lands early, exactly as 0.5/3 predicts.',
            'Hence: the zero-crossing at x = 4.1666667 m — the vertex law\u2019s station.'],
          answer: 'x = 4.1666667 m (= 4 + 0.5/3).' },
        { q: 'On WS3, read the maximum bending moment at that crossing.',
          solution: ['Split: the parabola evaluated at the vertex.',
            'Take: on [4, 8], M = 22 + 0.5(x−4) − 1.5(x−4)².',
            'Take: at x − 4 = 0.1666667: M = 22 + 0.0833333 − 1.5·0.0277778 = 22 + 0.0833333 − 0.0416667 = 22.0416667 kN·m.',
            'Check: the area road — 22 plus the sliver 0.5·0.1666667/2 = 0.0416667 — the same read.',
            'Hence: M_max = 22.0416667 kN·m at x = 4.1666667 m.'],
          answer: 'M_max = 22.0416667 kN·m — vertex law located, area walk confirmed.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Walk WS5\u2019s moment ladder end to end and state what stays continuous.',
          solution: ['Split: reactions, the two slopes, the jump, the closure.',
            'Take: R_B·5 = 15 → R_B = 3 kN up; R_A = −3 kN (downward).',
            'Take: slope −3 = V: M falls 0 → −6 at x = 2−; the couple jumps M by +15 to +9; slope −3 carries M(5) = 9 − 9 = 0.',
            'Take: the continuity read — V = −3 kN NEVER jumps: the couple adds no net force.',
            'Check: both diagrams close (V returns through R_B\u2019s step; M lands 0 at B).',
            'Hence: the ladder −6 / +9 / 0 with the +15 riser — V continuous, M stepped.'],
          answer: 'M: 0 → −6 → jump +15 → +9 → 0; V = −3 constant throughout.' },
        { q: 'On WS3, run the signed-area walk from x = 0 to x = 2 and confirm it lands M(2).',
          solution: ['Split: the stretch, its area, the landing.',
            'Take: on [0, 2], V falls from 10.5 to 0.5 (the jump comes AT x = 2, after the stretch).',
            'Take: the area = (10.5 + 0.5)/2 × 2 = 21 kN·m (the trapezoid read).',
            'Take: M(2) = 0 + 21 = 21 kN·m — and the piecewise formula 10.5·2 = 21 agrees.',
            'Check: the trapezoid road and the formula road agree to every decimal.',
            'Hence: the walk lands M(2) = 21 kN·m — areas are the moment ledger.'],
          answer: 'Area 21 kN·m lands M(2) = 21 kN·m — trapezoid and formula agree.',
          figures: [{ caption: 'The signed-area ledger on WS3: 21 / 1 / +0.0416667 / −22.0416667 stacking to the zero closure (S2).', svg: somPSvg(560, 190, 'Signed area ledger bars for WS3', [somPLine(70, 120, 490, 120, c502.sep, 1.6), somPRect(90, 48, 80, 72, c502.green, '', 0, 3), somPRect(190, 116, 80, 4, c502.green, '', 0, 3), somPRect(290, 118, 80, 2, c502.amber, '', 0, 2), somPRect(390, 48, 80, 72, c502.red, '', 0, 3), somPTxt(130, 42, '21', 10.5, c502.tealInk, 'middle', '700'), somPTxt(230, 110, '1', 10.5, c502.tealInk, 'middle', '700'), somPTxt(330, 112, '+0.042', 9.5, c502.amber, 'middle', '700'), somPTxt(430, 42, '−22.04', 10.5, c502.red, 'middle', '700'), somPTxt(130, 138, '[0, 2]', 10, c502.mid), somPTxt(230, 138, '[2, 4]', 10, c502.mid), somPTxt(330, 138, 'sliver', 10, c502.mid), somPTxt(430, 138, 'triangle', 10, c502.mid), somPTxt(280, 168, '0 → 21 → 22 → 22.0416667 → 0 — the ledger closes', 11.5, c502.tealInk, 'middle')]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'The relations essay: what does EACH of dV/dx = −w and dM/dx = V tell the draftsman, and how do their integrals extend the story? Quote WS2 and WS3 evidence.',
          solution: ['Split: the two slopes, the two areas, the evidence.',
            'Take: dV/dx = −w gives SHAPE from the load: w = 0 drafts flat V (WS3\u2019s plateau), constant w drafts a straight ramp (WS2\u2019s −4), richer loads draft curves.',
            'Take: dM/dx = V gives SHAPE from the shear: constant V drafts a straight M (WS1\u2019s triangle sides), linear V drafts a parabola (WS2\u2019s 10/16/18/16/10).',
            'Take: the integrals give CHANGE: ΔV = −load area (WS3\u2019s −12 on [4,8]); ΔM = V area (WS3\u2019s 21 / 1 / sliver / triangle stack).',
            'Check: the four reads cross-check each other on every witness — the ladders satisfy all four simultaneously.',
            'Take: the relations hold on ANY straight beam — prismatic or tapered, loaded or idle — because they are equilibrium statements, not material claims; the material enters only when V and M are converted to stress (chapter 6).',
            'Hence: the relations are the diagrams\u2019 grammar — shape from slopes, change from areas, everywhere the same two lines.'],
          answer: 'Slopes give shape (flat/ramp/parabola), areas give change (ΔV = −load area, ΔM = V area); WS2 and WS3 price all four reads exactly.' },
        { q: 'The jump-and-extreme essay: where do diagrams jump, why does M_max sit at V = 0 or at a V jump, and why does V NOT jump at a couple? Quote the proof case.',
          solution: ['Split: the jump ledger, the extreme logic, the couple proof.',
            'Take: point forces jump V by the force (WS1\u2019s 12, WS3\u2019s 10); couples jump M by the couple (WS5\u2019s 15); distributed loads jump nothing — they slope V.',
            'Take: the extreme logic — M climbs under positive V and falls under negative V, so its turning point is V = 0 (WS2\u2019s x = 3, WS3\u2019s 4.1666667) or a V jump that interrupts the climb (WS1\u2019s apex at the load).',
            'Take: the couple proof — a couple carries no net force, so the upward-force sum cannot change: WS5\u2019s V is flat at −3 through the station while M steps +15.',
            'Check: the twins are complementary — each load type disturbs exactly one diagram, and the other\u2019s continuity is what makes the area walk legal.',
            'Take: the mirror test — flip a couple\u2019s sense and every sign flips while the continuities hold; the candidate who memorizes the jump without the convention lands the wrong ladder and loses the half marks that are the convention\u2019s tuition fee.',
            'Hence: forces step shear, couples step moment, and the vertex law locates every peak the two of them miss.'],
          answer: 'Forces jump V, couples jump M (V continuous there); M_max sits at V = 0 or at a V jump — WS5 is the couple\u2019s proof case.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The WS3 synthesis: walk the whole beam by the RELATIONS ONLY — no piecewise formulas — from the reactions to every V landmark and every M landmark, ending at the closures.',
          solution: ['Split: reactions; the V walk by jumps and slopes; the M walk by areas; the closures.',
            'Take: reactions — ΣM_A: R_B·8 = 10·2 + 3·4·6 = 92 → R_B = 11.5 kN; R_A = 22 − 11.5 = 10.5 kN.',
            'Take: the V walk — start +10.5 (R_A); jump −10 at x = 2 → plateau 0.5; slope −3 = −w from x = 4 → zero at x = 4.1666667; ramp to V(8−) = 0.5 − 12 = −11.5 = −R_B (closure one).',
            'Take: the M walk — area 10.5 × 2 = 21 at x = 2; plateau adds 0.5 × 2 = 1 → 22 at x = 4; sliver +0.0416667 to the vertex at 4.1666667 → M_max 22.0416667; triangle −22.0416667 → M(8) = 0 (closure two).',
            'Check: every relation holds on every stretch — slope −3 on the ramp, slope = V under the plateau, ΔV = −12, ΔM = −22 on [4, 8].',
            'Take: the vertex defense — M_max 22.0416667 at x 4.1666667 was found by the zero-crossing, not by formula, and the area walk confirmed it to six decimals; a synthesis that ends with its vertex defended is a synthesis the marker trusts.',
            'Hence: WS3 fully walked by slopes and areas — reactions 10.5/11.5; V 10.5 / 0.5 / ramp through 4.1666667 to −11.5; M 21 / 22 / 22.0416667 / 0; both closures pass.'],
          answer: 'By relations only: V 10.5 → 0.5 → ramp (zero at 4.1666667) → −11.5 = −R_B; M 21 → 22 → 22.0416667 (vertex) → 0; closures V(8−) = −R_B and M(8) = 0 both pass.' },
      ] },
    ] },
  ],
}
