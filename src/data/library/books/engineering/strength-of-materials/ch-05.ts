import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Strength of Materials — chapter 5 "Shear Force and Bending Moment
 * Diagrams" — COMPLETE (3 of 3).
 *
 * BANKED IN ENG RUN 27 (2026-12-20, the 01:35 IST fire: seats 5.1 + 5.2) AND
 * ITS CONTINUATION FIRE (the 07:35 IST slot: seat 5.3) under the whole-chapter
 * cadence, CLOSED in the continuation run. The verify-first ground was banked
 * first (the pin engine scripts/pin_check_sm5.py — 116/116 GREEN pre-prose,
 * every witness engine-computed at double precision) and the master plan
 * docs/research/sm-ch05-wip/SM_CH05_MASTER_PLAN.md committed + pushed before
 * any prose (the bank-first law). Reference ground SOURCE_LOG
 * eng-sm-ch05-ground: Beer & Johnston 7e ch.5 'Analysis and Design of Beams
 * for Bending' (web re-confirmed 2026-12-20), Gere & Goodno 9e ch.4 'Shear
 * Forces and Bending Moments' (WebAssign TOC live 2026-12-20 — the
 * singularity-function bookkeeping arc), MIT OCW 2.001 LEC 5-6 + MIT 1.050,
 * NPTEL IITM 112106319 (K. Ramesh) + 112107147 lec25 (S.P. Harsha, live on
 * digimat), GATE 2026 ME Section 2 — six independent legs, two real books.
 * The authoring wave + fast-tier solo relaunch died empty across both fires
 * (the 32nd-34th record, the degraded-gateway law) — all three seats landed
 * by ORCHESTRATOR-WRITES per the amendment-5 ladder. THE AMENDMENT-16 SVG
 * AUDIT: scripts/sm5_svg_harness.ts over all 24 chapter figures, 61 -> 5 ->
 * 1 -> 0 across three at-source rounds before assembly. THE SEATS: 5.1 'The
 * Diagrams as a Fluent Craft' (som501), 5.2 'Load, Shear and Moment: the
 * Differential Relations' (som502), 5.3 'Singularity Functions for Beam
 * Bookkeeping' (som503). Every seat's counted words ride the countLessonWords
 * floors (>= 6,000): som501 6,029, som502 6,148, som503 6,361 — the chapter
 * 18,538. Six-plus body figures + two solution figures per seat, all
 * code-computed SVG on the DLD slate, helper families somO/somP/somQ disjoint
 * (palettes c501/c502/c503 value-identical), quiz keys probed FREE vs the LIVE
 * all-books census (5.1 [2,3,2,3,0], 5.2 [3,1,4,1,0], 5.3 [1,4,3,0,0] —
 * pairwise spreads 4/4/4, >= 4 vs the som bank). THE ARC THE CHAPTER CARRIES:
 * 5.1 draws the diagrams fluently on WS1 (P 12 at midspan of L 6: reactions
 * 6/6, V +6/-6, M ladder 6/12/18/12/6, M_max 18 = P·L/4) and WS4 (the
 * overhang: reactions 3.3333333/8.6666667, M 10 at x 3, -4 at B, the free-end
 * closures, contraflexure at 5.1428571); 5.2 states the differential
 * relations dV/dx = -w and dM/dx = V and prices them on WS2 (w 4: the vertex
 * 18 = wL²/8 at x 3), WS3 (the mixed load: R 10.5/11.5, the vertex
 * 22.0416667 at x 4.1666667, the signed-area walk 21/1/0.0416667/-22.0416667)
 * and WS5 (the couple: V continuous, M jumping +15); 5.3 compresses every
 * witness into one-line bracket form — WS6 = WS3 in brackets
 * (V = 10.5<x>⁰ − 10<x−2>⁰ − 3<x−4>¹, M = 10.5<x>¹ − 10<x−2>¹ −
 * 1.5<x−4>², true Unicode superscripts in prose and comments alike)
 * brute-forced EQUAL to the piecewise road on a 33-point lattice, the degree
 * ladder from q to V to M (each integration raises the bracket degree by
 * one), the couple rungs, and the closure bookkeeping that signs every line.
 * STUDY-NEVER-REPRODUCE absolute.
 */


/* ==================== seat 5.1 (som501) ====================


/* part-som501 — seat 5.1 'The Diagrams as a Fluent Craft' (ENG RUN 27,
 * orchestrator-writes after the wave + fast-tier solo relaunch died empty —
 * the 32nd-34th record, the degraded-gateway law). Every number rides
 * pin_check_sm5.py 116 GREEN at engine truth exactly (WS1 the point-load
 * witness: R_A = R_B = 6 kN, V +6 / −6 with the 12 kN jump at the load,
 * M ladder 6/12/18/12/6 kN·m, M_max 18 = P·L/4 both roads at midspan;
 * WS4 the overhang witness: R_B 8.6666667 = 52/6, R_A 3.3333333, V
 * 3.3333333 / −4.6666667 / right-limit 4.0 then 4 − 2(x−6) to the free-end
 * closure V(8) = 0, M 10 at x 3, −4 at B = −w·a²/2 both roads, −1 at x 7,
 * 0 at x 8, contraflexure x 5.1428571, |M|max 10 governs; cantilever
 * comparator P 12 L 6: M_wall 72 = 4 × the simply-supported 18; small
 * cantilever L 4 P 6: M_wall 24). Helper family somO (stems somO, c501,
 * f501), palette c501 value-identical to the DLD slate. STUDY-NEVER-
 * REPRODUCE absolute: every witness, figure, quiz item and exercise below
 * is OUR OWN. Reference ground: Beer & Johnston 7e ch.5 'Analysis and
 * Design of Beams for Bending' (Shear and Bending-Moment Diagrams) + Gere
 * & Goodno 9e ch.4 + NPTEL IITM 112106319 / 112107147 lec25 + MIT 2.001
 * LEC 5-6 (SOURCE_LOG eng-sm-ch05-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c501 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f501 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somOSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somOTxt = (x: number, y: number, s: string, size = 13, color = c501.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f501}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somOLine = (x1: number, y1: number, x2: number, y2: number, color = c501.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somORect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somOCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somODot = (x: number, y: number, color = c501.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somOPoly = (pts: [number, number][], color = c501.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somOArrow = (x1: number, y1: number, x2: number, y2: number, color = c501.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somOLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — the beam census: support symbols and member types. */
const somOF1 = (): string => {
  const p: string[] = []
  p.push(somOTxt(320, 22, 'The beam vocabulary: supports and members', 13.5, c501.ink, 'middle', '700'))
  const wall = (x: number, y: number): string => somORect(x, y, 12, 34, c501.panel, c501.mid, 1.6)
  p.push(wall(70, 40), somOPoly([[82, 74], [102, 40], [122, 74]], c501.teal, 2.2, c501.white))
  p.push(somOTxt(112, 96, 'pin support', 11.5, c501.tealInk))
  p.push(wall(190, 40), somOCirc(216, 56, 12, c501.white, c501.teal, 2.2), somOLine(204, 68, 228, 68, c501.teal, 2.2))
  p.push(somOTxt(218, 96, 'roller support', 11.5, c501.tealInk))
  p.push(somORect(310, 40, 12, 34, c501.sep, c501.mid, 1.6), somOLine(322, 44, 336, 48, c501.mid, 1.4), somOLine(322, 54, 336, 58, c501.mid, 1.4), somOLine(322, 64, 336, 68, c501.mid, 1.4))
  p.push(somOTxt(336, 96, 'fixed support', 11.5, c501.tealInk))
  const beam = (x: number, y: number, len: number): string => somORect(x, y, len, 9, c501.amber)
  p.push(beam(60, 140, 150), somOCirc(60, 156, 6, c501.white, c501.teal, 2), somOCirc(210, 156, 6, c501.white, c501.teal, 2), somOArrow(135, 118, 135, 136, c501.red, 2))
  p.push(somOTxt(135, 112, 'P', 11.5, c501.red, 'middle', '700'), somOTxt(135, 186, 'simply supported', 11.5, c501.tealInk))
  p.push(beam(250, 140, 130), somOCirc(250, 156, 6, c501.white, c501.teal, 2), somOCirc(330, 156, 6, c501.white, c501.teal, 2), somOLine(380, 149, 380, 164, c501.amber, 5))
  p.push(somOTxt(352, 186, 'overhanging', 11.5, c501.tealInk))
  p.push(somORect(470, 128, 12, 34, c501.sep, c501.mid, 1.6), beam(482, 140, 120), somOArrow(600, 118, 600, 136, c501.red, 2))
  p.push(somOTxt(545, 186, 'cantilever', 11.5, c501.tealInk))
  p.push(somOTxt(320, 236, 'the support decides what the end can carry: a rotation, a slide, or nothing', 12, c501.mid))
  return somOSvg(640, 260, 'Beam support types and member types with labels', p.join(''))
}

/* F2 — WS1 three-deck picture: beam, V-diagram, M-diagram. */
const somOF2 = (): string => {
  const p: string[] = []
  const X = (x: number): number => 90 + x * 70
  p.push(somOTxt(320, 20, 'WS1 walked end to end: L 6 m, P 12 kN at x 3', 13.5, c501.ink, 'middle', '700'))
  p.push(somORect(X(0), 44, X(6) - X(0), 9, c501.amber))
  p.push(somOPoly([[X(0), 62], [X(0) - 14, 44], [X(0) + 14, 44]], c501.teal, 2, c501.white))
  p.push(somOTxt(X(0) - 20, 40, 'R_A 6', 11, c501.tealInk, 'end', '700'))
  p.push(somOCirc(X(6), 58, 7, c501.white, c501.teal, 2))
  p.push(somOTxt(X(6) + 16, 42, 'R_B 6', 11, c501.tealInk, 'start', '700'))
  p.push(somOArrow(X(3), 28, X(3), 40, c501.red, 2.2))
  p.push(somOTxt(X(3) + 10, 34, 'P 12 kN', 11.5, c501.red, 'start', '700'))
  somOLine(X(0), 96, X(6), 96, c501.sep, 1.4)
  p.push(somOTxt(54, 100, 'V (kN)', 11, c501.mid, 'end'))
  p.push(somOPoly([[X(0), 96], [X(0), 60], [X(3), 60], [X(3), 132], [X(6), 132], [X(6), 96]], c501.green, 2.4))
  p.push(somOLine(X(0), 96, X(6), 96, c501.sep, 1.2, '4 3'))
  p.push(somOTxt(X(1.5), 82, '+6', 11, c501.green, 'middle', '700'))
  p.push(somOTxt(X(4.5), 146, '−6', 11, c501.red, 'middle', '700'))
  p.push(somOLine(X(3), 58, X(3), 134, c501.amber, 1.6, '3 3'))
  p.push(somOTxt(X(3) + 8, 66, 'jump 12 = P', 10.5, c501.amber, 'start', '700'))
  somOLine(X(0), 176, X(6), 176, c501.sep, 1.4)
  p.push(somOTxt(54, 180, 'M (kN·m)', 11, c501.mid, 'end'))
  p.push(somOPoly([[X(0), 176], [X(3), 128], [X(6), 176]], c501.orange, 2.4))
  p.push(somOPoly([[X(0), 176], [X(3), 128], [X(6), 176]], 'none', 0, c501.orange, ''))
  p.push(somODot(X(3), 128, c501.orange, 5))
  p.push(somOTxt(X(3) + 14, 114, 'M_max 18 = P·L/4', 11, c501.orange, 'start', '700'))
  p.push(somOTxt(X(1), 190, '6', 10.5, c501.mid), somOTxt(X(2), 190, '12', 10.5, c501.mid), somOTxt(X(4), 190, '12', 10.5, c501.mid), somOTxt(X(5), 190, '6', 10.5, c501.mid))
  p.push(somOTxt(320, 226, 'one beam, two pictures: the shear steps, the moment peaks — both close at the ends', 12, c501.mid))
  return somOSvg(640, 250, 'WS1 beam with shear diagram and moment diagram', p.join(''))
}

/* F3 — the sign-convention map. */
const somOF3 = (): string => {
  const p: string[] = []
  p.push(somOTxt(320, 22, 'The section convention: V up-left, M sag-positive', 13.5, c501.ink, 'middle', '700'))
  p.push(somORect(90, 52, 220, 10, c501.amber))
  p.push(somOArrow(310, 57, 370, 57, c501.green, 2.4))
  p.push(somOTxt(390, 61, 'V + (upward sum on the left)', 11.5, c501.green, 'start', '700'))
  p.push(somOPoly([[150, 52], [150, 26]], 'none', 0), somOArrow(150, 30, 150, 50, c501.green, 2))
  p.push(somOTxt(162, 42, 'V pushes up on the right face', 11, c501.tealInk, 'start'))
  p.push(somOPoly([[110, 96], [200, 116], [290, 96]], c501.orange, 2.6))
  p.push(somOTxt(200, 140, 'M + sagging (the beam smiles)', 11.5, c501.orange, 'middle', '700'))
  p.push(somOPoly([[110, 176], [200, 156], [290, 176]], c501.red, 2.6, 'none', ''))
  p.push(somOTxt(200, 200, 'M − hogging (the beam frowns)', 11.5, c501.red, 'middle', '700'))
  const rules: [string, string][] = [
    ['1', 'point forces jump V by the force'],
    ['2', 'couples jump M by the couple'],
    ['3', 'slope of M = V'],
    ['4', 'area under V = ΔM'],
  ]
  rules.forEach(([n, t], i) => {
    const y = 224 + Math.floor(i / 2) * 28
    const x = 90 + (i % 2) * 230
    p.push(somOCirc(x, y, 12, c501.panel, i % 2 ? c501.amber : c501.green, 2.4))
    p.push(somOTxt(x, y + 4.5, n, 11, c501.ink, 'middle', '700'))
    p.push(somOTxt(x + 18, y + 4, t, 10.5, c501.tealInk, 'start'))
  })
  return somOSvg(640, 272, 'Sign convention map with positive shear and sagging moment', p.join(''))
}

/* F4 — the area read on WS1. */
const somOF4 = (): string => {
  const p: string[] = []
  const X = (x: number): number => 100 + x * 80
  p.push(somOTxt(320, 22, 'The area read: the V-rectangle becomes the M-rise', 13.5, c501.ink, 'middle', '700'))
  p.push(somORect(X(0), 48, X(3) - X(0), 34, c501.panel, c501.green, 1.8))
  p.push(somOPoly([[X(0), 82], [X(0), 48], [X(3), 48], [X(3), 82]], c501.green, 2.2))
  p.push(somOTxt((X(0) + X(3)) / 2, 70, '6 × 3 = 18', 11.5, c501.tealInk, 'middle', '700'))
  p.push(somOTxt(X(3) + 10, 66, 'area under V on [0, 3]', 11, c501.mid, 'start'))
  somOLine(X(0), 118, X(6), 118, c501.sep, 1.4)
  p.push(somOPoly([[X(0), 118], [X(3), 74], [X(6), 118]], c501.orange, 2.4, c501.panel))
  p.push(somODot(X(3), 74, c501.orange, 5))
  p.push(somOArrow(X(3), 90, X(3), 76, c501.orange, 1.8))
  p.push(somOTxt(X(3), 136, 'the area lands as the peak: 18', 11, c501.orange, 'middle', '700'))
  p.push(somOTxt(X(1.5), 158, 'M climbs 6 kN·m per metre — the slope IS the shear', 12, c501.mid))
  p.push(somOTxt(320, 178, 'the draftsman never integrates twice: draw V, read its area, and M appears', 12, c501.tealInk))
  return somOSvg(640, 196, 'Area under shear diagram becoming moment peak', p.join(''))
}

/* F5 — WS4 three-deck picture. */
const somOF5 = (): string => {
  const p: string[] = []
  const X = (x: number): number => 80 + x * 60
  p.push(somOTxt(320, 20, 'WS4 walked end to end: overhang to x 8', 13.5, c501.ink, 'middle', '700'))
  p.push(somORect(X(0), 42, X(8) - X(0), 9, c501.amber))
  p.push(somOPoly([[X(0), 60], [X(0) - 13, 42], [X(0) + 13, 42]], c501.teal, 2, c501.white))
  p.push(somOTxt(X(0) - 18, 38, 'R_A 3.33', 10.5, c501.tealInk, 'end', '700'))
  p.push(somOCirc(X(6), 56, 7, c501.white, c501.teal, 2))
  p.push(somOTxt(X(6) - 10, 34, 'R_B 8.67', 10.5, c501.tealInk, 'end', '700'))
  p.push(somOArrow(X(3), 26, X(3), 38, c501.red, 2))
  p.push(somOTxt(X(3) + 8, 34, 'P 8 kN', 11, c501.red, 'start', '700'))
  for (let i = 0; i < 4; i++) p.push(somOArrow(X(6.25 + i * 0.5), 20, X(6.25 + i * 0.5), 38, c501.red, 1.6))
  p.push(somOTxt(X(7), 14, 'w 2 kN/m', 11, c501.red, 'middle', '700'))
  p.push(somOLine(X(0), 92, X(8), 92, c501.sep, 1.4))
  p.push(somOTxt(48, 96, 'V (kN)', 10.5, c501.mid, 'end'))
  p.push(somOPoly([[X(0), 92], [X(0), 66], [X(3), 66], [X(3), 112], [X(6), 112], [X(6), 66], [X(8), 92]], c501.green, 2.2))
  p.push(somOLine(X(0), 92, X(8), 92, c501.sep, 1.1, '4 3'))
  p.push(somOTxt(X(1.5), 78, '+3.33', 10.5, c501.green, 'middle', '700'))
  p.push(somOTxt(X(4.5), 126, '−4.67', 10.5, c501.red, 'middle', '700'))
  p.push(somOTxt(X(6) - 10, 74, 'jump +8.67', 10.5, c501.amber, 'end', '700'))
  p.push(somOTxt(X(7.4), 72, '→ 0', 10.5, c501.green, 'start', '700'))
  p.push(somOLine(X(0), 148, X(8), 148, c501.sep, 1.4))
  p.push(somOTxt(48, 152, 'M (kN·m)', 10.5, c501.mid, 'end'))
  p.push(somOPoly([[X(0), 148], [X(3), 112], [X(5.1428571), 148], [X(6), 164], [X(8), 148]], c501.orange, 2.2))
  p.push(somODot(X(3), 112, c501.orange, 5))
  p.push(somOTxt(X(3) - 10, 100, '+10', 10.5, c501.orange, 'end', '700'))
  p.push(somODot(X(6), 164, c501.red, 5))
  p.push(somOTxt(X(6), 182, '−4 at B', 10.5, c501.red, 'middle', '700'))
  p.push(somOLine(X(5.1428571), 118, X(5.1428571), 166, c501.sep, 1.4, '3 3'))
  p.push(somOTxt(X(5.1428571) + 10, 134, 'contraflexure 5.14', 10.5, c501.mid, 'start'))
  p.push(somOTxt(320, 216, 'the overhang closes both diagrams: V(8) = 0, M(8) = 0 — the free checks', 12, c501.mid))
  return somOSvg(640, 240, 'WS4 overhanging beam with shear and moment diagrams', p.join(''))
}

/* F6 — the craft checklist. */
const somOF6 = (): string => {
  const p: string[] = []
  p.push(somOTxt(320, 26, 'The craft checklist: six rules every diagram obeys', 13.5, c501.ink, 'middle', '700'))
  const rules: [string, string, string][] = [
    ['1', 'Reactions first', 'the whole picture leans on the two support forces'],
    ['2', 'V jumps at point forces', 'by the force, signed by sense'],
    ['3', 'Slope of M = V', 'the shear value IS the moment slope'],
    ['4', 'Area under V = ΔM', 'walk the areas, land the moments'],
    ['5', 'M extreme where V = 0', 'or where V itself jumps'],
    ['6', 'Close every diagram', 'V and M end at zero at free ends'],
  ]
  rules.forEach(([n, t, d], i) => {
    const col = i % 2
    const row = Math.floor(i / 2)
    const x = 150 + col * 320
    const y = 74 + row * 66
    p.push(somOCirc(x - 34, y, 13, c501.panel, i % 2 ? c501.amber : c501.green, 2.4))
    p.push(somOTxt(x - 34, y + 4.5, n, 11.5, c501.ink, 'middle', '700'))
    p.push(somOTxt(x, y - 4, t, 12.5, c501.tealInk, 'start', '700'))
    p.push(somOTxt(x, y + 14, d, 10.5, c501.mid, 'start'))
  })
  p.push(somOTxt(320, 246, 'the checklist is the chapter: every later beam diagram is these six rules, repeated', 12, c501.mid))
  return somOSvg(640, 268, 'Six rule craft checklist with numbered discs', p.join(''))
}

export const lessonSom501: Lesson = {
  id: 'som-diagrams-fluent-craft',
  number: '5.1',
  title: 'The Diagrams as a Fluent Craft',
  concepts: ['shear force diagram', 'bending moment diagram', 'sign convention', 'simply supported beam', 'overhanging beam', 'cantilever', 'point of contraflexure', 'free-end closure'],
  objectives: [
    'Draw the shear-force and bending-moment diagrams of determinate beams fluently, reactions first',
    'Apply the jump rules: point forces step V, couples step M, everything else stays continuous',
    'Use the slope and area reads (dM/dx = V, ΔM = area under V) to locate moments without integrating',
    'Close every diagram honestly at free ends and supports, and read the governing section',
  ],
  prerequisites: ['som-honest-limits-noncircular-thin-walled'],
  sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'heading', text: 'The beam enters the book' },
    { kind: 'para', text: 'Chapter 4 taught the book\u2019s first load-bearing member that twists; this chapter teaches the one that bends. Beams are the workhorses of the built world — floor joists, bridge girders, machine spindles, crane rails — and every one of them answers the same two questions before any fibre stress can be priced: what does the material INSIDE the beam carry at each station along its length? The two answers are the shear force V and the bending moment M, and the pictures that show them station by station — the shear-force diagram and the bending-moment diagram — are the working drawings of the whole bending world. Every later chapter of this book (the flexure formula, shearing stresses, deflections) consumes V and M as its raw material; this seat teaches the craft of producing them quickly and without error.' },
    { kind: 'para', text: 'The word craft is chosen honestly. Drawing a correct SFD and BMD is not a matter of remembering a formula: it is a small set of rules — reactions first, jumps at forces, slope from shear, area into moment, extremes at zero crossings, closures at free ends — applied in order, on any beam, under any load. The exam halls test exactly this fluency: a mixed beam, twenty minutes, a diagram that must close. The two witnesses of this seat — WS1, the simply supported beam with a midspan load, and WS4, the overhanging beam — are chosen to exercise every rule at least once, and every number in them rides the pin engine at double precision, so the diagrams you learn to draw here are the same ones the verifier re-draws.' },
    { kind: 'terms', items: [
      { term: 'shear force V', def: 'the internal transverse force at a beam section: the sum of UPWARD forces acting on the segment to the left of the cut (kN)' },
      { term: 'bending moment M', def: 'the internal moment at a beam section: the sum of moments of the left-segment forces about the cut, sag-positive (kN·m)' },
      { term: 'shear-force diagram (SFD)', def: 'the graph of V against x along the beam — the picture of how the transverse internal force is distributed' },
      { term: 'bending-moment diagram (BMD)', def: 'the graph of M against x along the beam — the picture the flexure formula will consume in chapter 6' },
      { term: 'point of contraflexure', def: 'a station where M passes through zero and the curvature changes sign — the beam switches from smiling to frowning' },
      { term: 'free-end closure', def: 'the discipline check that V and M both read zero at an unloaded free end of a beam' },
      { term: 'governing section', def: 'the station of maximum |M| — the section chapter 6\u2019s design arithmetic will size' },
      { term: 'UDL', def: 'uniformly distributed load: a load spread evenly along a stretch of beam, quoted in kN/m' },
    ] },
    { kind: 'heading', text: 'The vocabulary: members, supports, loads' },
    { kind: 'para', text: 'Beam language begins with the members. A SIMPLY SUPPORTED beam rests on a pin at one end and a roller at the other — it can carry loads across a span but offers no restraint against end moments. A CANTILEVER is fixed into a wall at one end and free at the other — the wall must supply both a force and a moment. An OVERHANGING beam stretches PAST one of its supports, so part of the member hangs free — the family WS4 belongs to. FIXED-END and CONTINUOUS beams (more than two supports) close the census; the continuous case is statically indeterminate and waits for chapter 8\u2019s machinery, but its diagrams obey exactly the same craft.' },
    { kind: 'para', text: 'The supports decide what each end can carry, and the diagrams carry the same information back. A pin takes force in any direction (two reaction components in the plane, but on our beams only the vertical one works for vertical loads); a roller takes force perpendicular to its surface (vertical here); a fixed support takes force AND moment. The loads come in three costumes: a POINT FORCE (quoted in kN, applied at one station), a UNIFORMLY DISTRIBUTED LOAD (quoted in kN/m, spread along a stretch), and a COUPLE (quoted in kN·m, a pure moment applied at a station). Chapter 5 prices the first two everywhere and names the third; triangular and varying loads join in chapter 6\u2019s world and the singularity functions of seat 5.3 handle them in one line.' },
    { kind: 'figure', caption: 'Figure F1 — the beam census: the three support symbols and the member types every later chapter assumes.', svg: somOF1() },
    { kind: 'para', text: 'Figure F1 is the passport control of the whole chapter: before any diagram is drawn, the beam must be identified — member type, support types, load types. The identification is not pedantry. Each support type dictates a boundary value the diagrams must honor (a free end demands V = 0 and M = 0 there; a fixed end can carry anything, which is why cantilever diagrams start from the loaded free end and WORK toward the wall). The census also fixes the reaction count: a simply supported beam gives two unknowns and two equilibrium equations, so every witness in this chapter is determinate — statics alone hands over the reactions, and the diagrams can begin.' },
    { kind: 'heading', text: 'The section convention' },
    { kind: 'para', text: 'V and M are INTERNAL forces, and internal forces need a sign convention the way a map needs north. The book\u2019s convention, fixed for the whole chapter (and the shelf): x runs left to right along the beam; a cut exposes the section; V at the cut is the sum of UPWARD forces acting on the segment to the LEFT of the cut — so a left-support up-reaction gives positive shear, and a net downward load on the left segment flips V negative. M at the cut is the sum of moments of the left-segment forces taken about the cut, SAG-POSITIVE: a stretch of beam that smiles (compresses its top fibre) carries positive M; a stretch that frowns (tension on top) carries negative M. The convention is arbitrary in the way north is arbitrary — but once fixed, every diagram in the library obeys it, and every read of every diagram is unambiguous.' },
    { kind: 'para', text: 'The convention earns its keep in the jump rules, which are its mechanical consequences. A point force crossing the cut changes the upward-force sum by exactly that force: V JUMPS at point forces, up for up-forces, down for down-forces, and M stays continuous (a force at a station adds no instant rotation). A couple is the mirror image: it carries no net force, so V stays continuous, but it injects a step into the moment balance — M JUMPS by the couple. Distributed loads are the gentle middle: they load V with a slope (−w, seat 5.2\u2019s relation) and M with a curve. Figure F3 fixes the four rules the whole chapter runs on, and every witness walks them.' },
    { kind: 'figure', caption: 'Figure F3 — the sign-convention map: positive V on the left-face sum, sag-positive M, and the four jump/slope/area rules.', svg: somOF3() },
    { kind: 'heading', text: 'WS1 walked end to end' },
    { kind: 'para', text: 'The central witness is the smallest beam that shows everything: WS1, simply supported, span L = 6 m, carrying a point load P = 12 kN down at midspan x = 3 m. Rule one, reactions first: symmetry splits the load evenly, R_A = R_B = 6 kN up (and the moment equation confirms: R_B·6 = 12·3, R_B = 6). Rule two, the V walk: start at A, where R_A steps V up to +6 kN; nothing acts between A and the load, so V holds +6 across [0, 3); at x = 3 the load steps V DOWN by 12, to −6 kN; V holds −6 across (3, 6]; at B the roller steps V up by 6, closing the diagram to zero. The V-diagram is a two-step staircase, and the step at the load is exactly the load.' },
    { kind: 'para', text: 'The M walk rides rule three: the slope of M is V. From A, slope +6 per metre for three metres — M climbs from 0 to 18 kN·m at midspan. Past the load the slope flips to −6, and M descends symmetrically to 0 at B. The M-diagram is a triangle with its apex at the load, and the apex value is worth two roads: the area read (rule four) gives 6 × 3 = 18 kN·m, and the standard midspan formula gives M_max = P·L/4 = 12·6/4 = 18 kN·m — the same number to every decimal, the witness\u2019s first identity check. The M ladder at x = 1, 2, 3, 4, 5 reads 6, 12, 18, 12, 6 kN·m — a straight-climb, straight-fall triangle, because a point load between supports never curves the moment line.' },
    { kind: 'figure', caption: 'Figure F2 — WS1\u2019s three-deck picture: the beam with load and reactions, the V staircase, the M triangle peaking at 18 kN·m.', svg: somOF2() },
    { kind: 'para', text: 'Figure F2 is the seat\u2019s master picture and worth a slow read. The two diagrams sit under the beam they describe, aligned station for station — that alignment is the craft\u2019s secret. The V step at x = 3 and the M apex at x = 3 are the SAME event seen twice: the force that steps the shear is the vertex of the moment. The dashed zero lines make the sign reads honest (V positive left of the load, negative right — the left-segment sum flips when the load crosses into it). And the closure is already visible: both diagrams return to zero at B, not as a courtesy but because R_B is the last force in the ledger and the free-body arithmetic ends there. A diagram that fails to close is not roughly right — it is wrong, and rule six will catch it.' },
    { kind: 'heading', text: 'The area read and the slope read' },
    { kind: 'para', text: 'Rules three and four deserve their own section because they are the difference between drafting and grinding. The SLOPE READ — dM/dx = V, stated fully in seat 5.2 — says the moment diagram\u2019s slope at any station is the shear value there: V = +6 gives the climb of 6 kN·m per metre on WS1\u2019s left half. The AREA READ — ΔM = area under V between two stations — is its integral: walk the V diagram, add up its areas, and the M landmarks land without ever writing M(x) as a formula. On WS1\u2019s left half the area is the rectangle 6 kN × 3 m = 18 kN·m, and that area IS the peak moment. Figure F4 draws the landing: the shaded rectangle below becoming the shaded triangle\u2019s height above.' },
    { kind: 'figure', caption: 'Figure F4 — the area read: the V-rectangle 6 × 3 = 18 lands as the M-triangle\u2019s peak of 18 kN·m.', svg: somOF4() },
    { kind: 'para', text: 'The reads also compose into the longest walk the craft makes, and the exam pays extra for it: walking a beam\u2019s ENTIRE moment diagram from reactions alone, using only slopes and areas. The recipe is mechanical. Read V at every station the load map names (every jump, every stretch); convert each V stretch into its area (rectangles under constants, triangles under ramps, seat 5.2\u2019s trapezoids under the richer paths); stack the areas station by station, respecting sign; and finish with the closure — the last area must land M at the value the beam\u2019s end demands (zero at a free end or a simply supported end). On WS4 that walk produces 10, then the fall through contraflexure, then −4 at B, then the overhang\u2019s climb through −1 to 0 — six landmarks, no formula written, no integration performed. The walk is seat 5.2\u2019s subject taken to full speed; here it is enough to see that the two reads turn diagram-drawing into bookkeeping.' },
    { kind: 'para', text: 'The pair of reads also explains why rule five exists. M climbs while V is positive, falls while V is negative — so its EXTREME can only sit where V crosses zero (the climb hands over to the fall) or at a V jump (the climb is interrupted). On WS1 the crossing is replaced by the jump itself, and the apex sits exactly at the load. Seat 5.2 will meet the crossing version on the UDL witness, where the parabola\u2019s vertex sits exactly under V\u2019s zero tick. This locating rule is the fastest exam instrument the chapter offers: find where V is zero, and you have found where M is biggest — no calculus, no formula sheet, one look.' },
    { kind: 'example', title: 'WS1 walked by the checklist', steps: [
      'Split: reactions, the V walk, the M walk, the closure.',
      'Take: rule one — symmetry on P 12 kN at midspan of L 6 m: R_A = R_B = 6 kN.',
      'Take: rule two — V steps to +6 at A, holds to x = 3, steps down 12 to −6, holds to B, steps up 6 to close.',
      'Take: rules three-four — slope ±6 kN·m/m; area under V on [0, 3] = 6 × 3 = 18 kN·m = M(3).',
      'Check: P·L/4 = 12·6/4 = 18 — the two roads agree; the M ladder 6/12/18/12/6 is symmetric.',
      'Check: rule six — V and M both close to 0 at B.',
      'Hence: WS1\u2019s diagrams are the staircase (±6 kN) and the triangle (peak 18 kN·m) — every rule exercised once.'],
      answer: 'V ±6 kN with the 12 kN step at the load; M peaks 18 kN·m = P·L/4 = the area read — both diagrams close.' },
    { kind: 'table', caption: 'The WS1/WS4 witness ledger (every number engine-pinned, pin_check_sm5.py 116 GREEN)', head: ['quantity', 'WS1 (point load)', 'WS4 (overhang)'], rows: [
      ['span and loads', 'L 6 m; P 12 kN at x 3', 'A-B 6 m, overhang to 8; P 8 at x 3; w 2 kN/m on [6,8]'],
      ['reactions (kN)', 'R_A = R_B = 6', 'R_A = 3.3333333; R_B = 8.6666667'],
      ['V reads (kN)', '+6 then −6; jump 12 at the load', '3.3333333 / −4.6666667; jump 8.6666667 at B; ramp 4 → 0'],
      ['M landmarks (kN·m)', 'ladder 6/12/18/12/6; max 18 = P·L/4', '+10 at x 3; −4 at B = −w·a²/2; −1 at x 7; 0 at x 8'],
      ['special stations', 'apex at the load (x 3)', 'contraflexure at x 5.1428571; closures V(8) = 0, M(8) = 0'],
      ['governing |M| (kN·m)', '18 at midspan', '10 at x 3'],
    ] },
    { kind: 'heading', text: 'The overhang witness WS4' },
    { kind: 'para', text: 'WS4 adds the two features the flat census hides: a support that sits INSIDE the load path (the roller at B takes the overhang\u2019s weight back) and a free end that must close. The beam runs from pin A at x = 0, over roller B at x = 6, out to free end C at x = 8; P = 8 kN down sits at x = 3, and a UDL w = 2 kN/m rides the overhang [6, 8]. Rule one first, by moments about A: R_B·6 = 8·3 + 2·2·7, so R_B = (24 + 28)/6 = 52/6 = 8.6666667 kN, and R_A = 12 − 8.6666667 = 3.3333333 kN. The roller is visibly the stronger prop — it carries the overhang\u2019s 4 kN plus its share of P.' },
    { kind: 'para', text: 'The V walk now shows both jump costumes. From A, V holds +3.3333333 kN to x = 3, where the load steps it down 8 to −4.6666667 kN; that value holds to B. At B the roller steps V UP by R_B = 8.6666667, landing at the right-limit 4.0 kN — and then the overhang\u2019s UDL takes over: V ramps down at 2 kN per metre, reading 4 − 2(x−6): at x = 6.5 it is 3.0 kN, and at x = 8 it arrives at exactly 0. THE FREE-END CLOSURE: the diagram ends where it must, not by luck but by ledger — the UDL\u2019s whole area (2 × 2 = 4 kN) is exactly what remained after the jump. An overhang diagram that misses this closure has miscounted somewhere, and the check is free.' },
    { kind: 'para', text: 'The M walk adds the sign change. Slope +3.3333333 from A climbs M to +10 kN·m at x = 3 (the area 3.3333333 × 3); slope −4.6666667 then drives M down through zero — the POINT OF CONTRAFLEXURE, where the beam switches from smiling to frowning — at x = 5.1428571 m (M = 0 where 3.3333333x = 8(x−3)); and M lands at B at 10 − 4.6666667·3 = −4 kN·m. The hogging value at the support carries its own honest cross-check: past B the only load is the UDL, so the moment there must be the cantilever read −w·a²/2 with a = 2: −2·2²/2 = −4 kN·m — both roads agree, the witness\u2019s second identity. On the overhang M climbs (slope +4 shrinking to 0) through −1 kN·m at x = 7 to close at 0 at the free end. The governing section is |M|_max = 10 kN·m at x = 3 — the census chapter 6 will size.' },
    { kind: 'figure', caption: 'Figure F5 — WS4\u2019s three-deck picture: the overhang beam, the V walk with the B-jump and the ramp to zero, the M walk with contraflexure at 5.1428571 m.', svg: somOF5() },
    { kind: 'heading', text: 'The comparator: cantilever against simply supported' },
    { kind: 'para', text: 'The cheapest way to feel what support configuration buys is the comparator: hang the SAME load at the SAME span two ways. P = 12 kN at the tip of a 6 m cantilever puts M_wall = P·L = 72 kN·m — the wall fights the whole lever arm alone. The same 12 kN at midspan of the simply supported WS1 put only 18 kN·m at midspan, because the two supports SHARE the lever (each reaction does half the work at half the reach). The ratio is exactly 4 — the fixed-end/cantilever penalty is a factor of four at equal span and load, and it is the reason cantilevers are deep, heavily-reinforced members wherever they appear. The small cantilever variant (L = 4, P = 6) scales the read: M_wall = 24 kN·m with V = 6 kN constant along the whole span — a cantilever\u2019s shear under a tip load is flat, its moment a straight ramp.' },
    { kind: 'para', text: 'The comparator also fixes where the governing section hides on each member. The simply supported beam\u2019s worst section sits midspan (18 kN·m); the cantilever\u2019s sits at the wall (72); the overhang WS4\u2019s sits at its span-third (10) — not at the support where the sign flips. |M|_max is the quantity design consumes, and it does not always live where intuition first points. That is the whole argument for drawing the full diagram rather than quoting a formula: the diagram SHOWS the governing section; the formula only shows the one the writer remembered.' },
    { kind: 'para', text: 'A quiet observation on WS4\u2019s reactions closes the comparator\u2019s ledger and previews seat 5.2\u2019s economy. The roller at B carries 8.6666667 kN — more than twice its partner — because it stands between the span load and the overhang; move the overhang\u2019s UDL inward and the split rebalances; remove the overhang and the beam collapses to WS1\u2019s arithmetic. Nothing about the beam\u2019s material entered any of these numbers: V and M are PURE STATICS — the equilibrium engine of engineering-mechanics wearing new clothes — and that is why the diagrams can be taught as a craft before the material\u2019s stiffness (chapter 6\u2019s flexure world) is ever consulted. The diagrams are the beam\u2019s skeleton; the material gives them flesh; and the skeleton comes first in every honest course.' },
    { kind: 'callout', tone: 'warn', title: 'Three drafting traps', text: 'Trap one: skipping the reactions — every jump and every slope hangs on them, and an R error rewrites the whole diagram. Trap two: sign flips on the V walk — after the load crosses into the left segment, V\u2019s sign flips (WS1\u2019s −6 half) and forgetting it lands the contraflexure on the wrong side. Trap three: trusting the free end — V(8) = 0 and M(8) = 0 on WS4 are CHECKS, not assumptions; if they fail, re-walk the areas before touching anything else.' },
    { kind: 'callout', tone: 'exam', title: 'The exam-corner pattern', text: 'The hall\u2019s costumes for this seat: the reaction-first sprint (moments about one support, then the force sum — 30 seconds); the jump bookkeeping walk (call out every step: +R_A, −P, +R_B); the contraflexure location (set the two linear M pieces equal and solve); the free-end closure read (V = 0, M = 0 as the answer-check); and the comparator question (72 vs 18, the factor 4). Name the costume, apply the rule, and never quote a diagram you have not closed.' },
    { kind: 'callout', tone: 'historical', title: 'The diagrams become drawing', text: 'The internal-force diagram has a real lineage: Jakob Bernoulli and Euler wrestled the elastic curve in the 1690s-1740s, but the working SFD-BMD craft crystallized in the 19th-century engineering schools — Louis Navier\u2019s 1826 resume made internal moment the design quantity, and the German graphical-kinematics school (Karl Culmann, then Otto Mohr, 1860s-1870s) turned the relations into drawing instruments that draftsman could run by ruler. The diagrams you draw in this seat are the direct descendants of those instruments. Dates and debts are the record; no quotes are invented.' },
    { kind: 'heading', text: 'The craft checklist' },
    { kind: 'para', text: 'Everything this seat taught compresses into six rules, and Figure F6 pins them in order: reactions first; V jumps at point forces; the slope of M is V; the area under V is ΔM; M is extreme where V crosses zero (or jumps); close every diagram at free ends. The rules are not independent — the closures are consequences of the ledger, the extremes are consequences of the slope read — but running them IN ORDER is what makes the craft fast: identification, reactions, jumps, slopes, areas, checks, done. The chapter\u2019s remaining two seats deepen exactly two of the six: seat 5.2 prices the slope and area reads as the differential relations on richer load paths, and seat 5.3 teaches the bracket notation that writes whole diagrams as one line. The craft compounds — that is what a shelf is for.' },
    { kind: 'figure', caption: 'Figure F6 — the craft checklist: the six rules of fluent diagram drawing, in run order.', svg: somOF6() },
    { kind: 'quiz', title: 'Seat 5.1 check', items: [
      { q: 'On WS1 (simply supported, P 12 kN at midspan), the shear just LEFT of the load reads —',
        options: ['−6 kN — the load has already acted', '+12 kN — the load itself, at full value', '+6 kN — R_A alone sums upward on the left segment', '0 kN — the reactions cancel inside the span', '+3 kN — the load splits evenly at the section'],
        answer: 2,
        explain: 'V at a cut is the sum of UPWARD forces on the LEFT segment: only R_A = 6 kN acts left of x = 3, so V = +6 kN. The load has not entered the left segment yet (it enters at the jump); 0 would mean the reactions cancel, but they act at opposite ends of the ledger; +12 confuses the internal force with the external load; +3 invents a split that only reactions do.' },
      { q: 'M on WS1 peaks at midspan because —',
        options: ['the load is largest at midspan', 'M is always largest at the supports', 'the M curve is a parabola on every beam', 'V crosses (here: jumps through) zero there, and ΔM = area under V accumulates to its extreme', 'the reactions are equal'],
        answer: 3,
        explain: 'M climbs while V is positive and falls while V is negative, so its extreme lands exactly where V passes through zero — on WS1 that is the jump at the load, and the accumulated area (6 × 3 = 18) is the peak. The load\u2019s magnitude never alone locates the apex; supports often carry the SMALLEST span moments here (though hogging peaks live at supports on overhangs); the M curve on WS1 is a triangle, not a parabola; equal reactions are a symmetry consequence, not the mechanism.' },
      { q: 'A concentrated point force applied at a station causes —',
        options: ['M to jump by the force, V continuous', 'both V and M to jump', 'V to jump by the force and M to stay continuous', 'neither diagram to change shape there', 'V to jump and M to jump by the same value'],
        answer: 2,
        explain: 'The jump ledger is the convention\u2019s mechanical core: a point force changes the upward-force sum the instant the cut passes it (V steps by the force — WS1\u2019s 12 kN step), but a force at a station injects no instant rotation, so M stays continuous — its slope merely changes. Couples are the mirror case (V continuous, M jumps); both jumping at once is what no single load does.' },
      { q: 'On WS4, the moment at roller B reads −4 kN·m. The honest cross-check is —',
        options: ['R_B multiplied by the span 6', 'zero — B is a support, so M must vanish there', '+10 minus the V jump', 'the cantilever read −w·a²/2 with a = 2, w = 2, which also gives −4', 'the contraflexure equation solved at B'],
        answer: 3,
        explain: 'Past B the overhang carries only the UDL, so the support moment must equal the classic cantilever read −w·a²/2 = −2·2²/2 = −4 kN·m — two independent roads to the same number, which is what makes the read trustworthy. R_B times the span is dimensionally a moment but kinematically meaningless here; supports on overhangs carry hogging, not zero; the contraflexure (M = 0) sits at x = 5.1428571, not at B.' },
      { q: 'The same P = 12 kN and L = 6 m, hung as a cantilever tip load and as WS1\u2019s midspan load, produce peak moments of —',
        options: ['72 vs 18 — the fixed end carries exactly four times the moment', '18 vs 18 — span governs, support type never does', '18 vs 72 — the simply supported beam works harder', '12 vs 6 — the reaction sizes decide everything', '36 vs 9 — always a factor of four, the other way round'],
        answer: 0,
        explain: 'The cantilever wall fights the full lever arm alone: P·L = 12·6 = 72 kN·m; the simply supported pair shares the work: P·L/4 = 18 kN·m at midspan — ratio exactly 4 at equal span and load. Support configuration is precisely what changes the moment ledger (that is why the comparator exists); the reverse ratio and the fixed factor-of-four-regardless-of-configuration are scrambled readings of the same two numbers.' },
    ] },
    { kind: 'exercises', title: 'Seat 5.1 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A cantilever of length L = 4 m carries a tip load P = 6 kN. Read V along the span and the wall moment.',
          solution: ['Split: the two reads, shear then moment.',
            'Take: V is constant along a cantilever under a tip load — the left-of-cut sum from the free end is just P: V = 6 kN (sign by convention).',
            'Take: the wall fights the whole lever arm: M_wall = P·L = 6·4 = 24 kN·m.',
            'Check: the free end closes (V and M read 0 there before the load is summed) — the walk is consistent.',
            'Hence: V = 6 kN constant; M_wall = 24 kN·m — the tip-load cantilever in two numbers.'],
          answer: 'V = 6 kN constant; M_wall = 24 kN·m.',
          figures: [{ caption: 'The L 4 cantilever with its tip load: V flat at 6 kN, M ramping to 24 kN·m at the wall (S1).', svg: somOSvg(560, 190, 'Small cantilever with constant shear and wall moment', [somORect(70, 30, 300, 8, c501.amber), somORect(62, 22, 10, 26, c501.sep), somOArrow(370, 18, 370, 38, c501.red, 2), somOTxt(370, 14, 'P 6 kN', 10.5, c501.red, 'middle', '700'), somOLine(70, 74, 370, 74, c501.sep, 1.2), somOPoly([[70, 58], [370, 58]], c501.green, 2), somOTxt(210, 52, 'V = 6 kN', 10.5, c501.green, 'middle', '700'), somOLine(70, 122, 370, 122, c501.sep, 1.2), somOPoly([[70, 92], [370, 122]], c501.orange, 2), somOTxt(150, 140, 'M_wall 24', 10.5, c501.orange, 'middle', '700'), somOTxt(285, 100, 'M ramp', 10.5, c501.orange, 'middle'), somOTxt(280, 172, 'the tip-load cantilever: flat V, ramped M', 11.5, c501.mid, 'middle')]) }] },
        { q: 'On WS1, read the reaction at A and the shear on the left half, and say why they share a value.',
          solution: ['Split: the reaction read, then the V read, then the link.',
            'Take: symmetry splits the midspan load evenly: R_A = R_B = 12/2 = 6 kN.',
            'Take: V on [0, 3) is the left-segment upward sum = R_A = +6 kN.',
            'Check: the two values coincide BECAUSE nothing else acts on the left half — the first stretch of any simply supported V-diagram is its R_A read.',
            'Hence: R_A = 6 kN and V = +6 kN on [0, 3) — one number, two roles.'],
          answer: 'R_A = 6 kN; V = +6 kN on the left half — the first V stretch is the R_A read.' },
        { q: 'On WS1, read the bending moment at x = 2 m.',
          solution: ['Split: slope and area roads.',
            'Take: the slope of M is V = 6 kN·m per metre on the left half.',
            'Take: M(2) = 6·2 = 12 kN·m (the area of the V-rectangle 6 × 2).',
            'Check: the ladder 6/12/18/12/6 places 12 exactly at x = 2 — consistent.',
            'Hence: M(2) = 12 kN·m.'],
          answer: 'M(2) = 12 kN·m.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Preview of seat 5.2\u2019s witness: a simply supported beam L = 6 m carries a UDL w = 4 kN/m. Read R_A and V at x = 2.',
          solution: ['Split: the UDL\u2019s reaction, then the V ramp.',
            'Take: R_A = wL/2 = 4·6/2 = 12 kN.',
            'Take: V(x) = R_A − w·x = 12 − 4·2 = 4 kN at x = 2.',
            'Check: V ramps down at w per metre — the slope read already working.',
            'Hence: R_A = 12 kN; V(2) = 4 kN — the UDL staircase becomes a ramp.'],
          answer: 'R_A = 12 kN; V(2) = 4 kN.' },
        { q: 'On WS4, read V and M at the free end C (x = 8) and the moment at B — and name the check each read performs.',
          solution: ['Split: the two closures and the hogging read.',
            'Take: V ramps 4 − 2(x−6) past B: V(8) = 4 − 2·2 = 0 kN — the free-end closure.',
            'Take: M past B: M(8) = −4 + (the area under V on [6,8]) = −4 + 0 = 0 kN·m — the second closure.',
            'Take: M at B = −w·a²/2 = −2·2²/2 = −4 kN·m (the cantilever read).',
            'Check: both closures PASS — the overhang ledger is honest.',
            'Hence: V(8) = 0, M(8) = 0, M(B) = −4 kN·m — three reads, two of them free checks.'],
          answer: 'V(8) = 0, M(8) = 0 (the closures); M(B) = −4 kN·m (the cantilever read).' },
        { q: 'On WS1, confirm the peak moment by both roads — the area read and the standard formula.',
          solution: ['Split: road one (area), road two (formula).',
            'Take: road one — area under V on [0, 3] = 6 × 3 = 18 kN·m.',
            'Take: road two — M_max = P·L/4 = 12·6/4 = 18 kN·m.',
            'Check: identical to every decimal — the witness\u2019s first identity.',
            'Hence: M_max = 18 kN·m at midspan, both roads.'],
          answer: 'M_max = 18 kN·m — area read and P·L/4 agree exactly.' },
      ] },
      { level: 'L3', questions: [
        { q: 'On WS4, derive the roller reaction R_B from the moment equation and then R_A from the force sum.',
          solution: ['Split: moments about A, then the vertical sum.',
            'Take: ΣM_A = 0: R_B·6 − 8·3 − 2·2·7 = 0 → R_B·6 = 24 + 28 = 52 → R_B = 52/6 = 8.6666667 kN.',
            'Take: ΣF_y = 0: R_A = 8 + 4 − 8.6666667 = 3.3333333 kN.',
            'Check: the sum 3.3333333 + 8.6666667 = 12 = the total load — the ledger closes at reaction level.',
            'Hence: R_B = 8.6666667 kN, R_A = 3.3333333 kN — the roller carries the overhang\u2019s share.'],
          answer: 'R_B = 8.6666667 kN (52/6); R_A = 3.3333333 kN.' },
        { q: 'On WS4, locate the point of contraflexure between x = 3 and x = 6.',
          solution: ['Split: the two M lines, then their crossing.',
            'Take: left of x = 3: M = 3.3333333x (climbing); right of x = 3: M = 10 − 4.6666667(x−3) (falling).',
            'Take: set 3.3333333x = 8(x−3) (the falling line re-rooted): 3.3333333x = 8x − 24 → 24 = 4.6666667x → x = 5.1428571 m.',
            'Check: M(5.1428571) = 3.3333333·5.1428571 = 17.1428571 − wait — by the falling road: 10 − 4.6666667·2.1428571 = 10 − 10 = 0. Both roads read 0.',
            'Hence: contraflexure at x = 5.1428571 m — the smile hands over to the frown.'],
          answer: 'x = 5.1428571 m (M = 0 between the climb and the fall).' },
      ] },
      { level: 'L4', questions: [
        { q: 'The comparator: the same P = 12 kN and L = 6 m, hung as a cantilever tip load and placed as WS1\u2019s midspan load. Compare the peak moments and argue the ratio.',
          solution: ['Split: the two peaks, then the ratio, then the why.',
            'Take: cantilever: M_wall = P·L = 72 kN·m.',
            'Take: simply supported: M_max = P·L/4 = 18 kN·m.',
            'Take: the ratio 72/18 = 4 exactly.',
            'Check: the why — the wall fights the whole arm with one support; the pair shares the lever (each reaction at half-arm duty) — a structural, not numerical, factor.',
            'Hence: 72 vs 18 kN·m — support configuration is worth a factor of four.'],
          answer: '72 kN·m vs 18 kN·m — ratio 4, the fixed-end lever-arm penalty.',
          figures: [{ caption: 'The comparator bars: cantilever 72 kN·m against simply supported 18 kN·m — the factor of four, drawn (S2).', svg: somOSvg(560, 190, 'Cantilever versus simply supported peak moments', [somOLine(80, 150, 480, 150, c501.mid, 1.6), somORect(140, 150 - 96, 90, 96, c501.red, '', 0, 3), somORect(330, 150 - 24, 90, 24, c501.green, '', 0, 3), somOTxt(185, 46, '72', 11.5, c501.red, 'middle', '700'), somOTxt(375, 118, '18', 11.5, c501.green, 'middle', '700'), somOTxt(185, 166, 'cantilever', 11, c501.ink, 'middle'), somOTxt(375, 166, 'simply supported', 11, c501.ink, 'middle'), somOTxt(280, 40, 'ratio 72/18 = 4', 12, c501.amber, 'middle', '700'), somOTxt(280, 186, 'same P 12 kN, same L 6 m — the support ledger decides', 11.5, c501.mid, 'middle')]) }] },
        { q: 'On WS4, run the governing-section census: where does |M| peak, and what value rides to chapter 6\u2019s design table?',
          solution: ['Split: the candidate stations, their magnitudes, the verdict.',
            'Take: candidates — x = 3 (+10) and B (−4); no other station competes (the ramps are monotone).',
            'Take: |M| at x 3 = 10; |M| at B = 4.',
            'Take: the verdict — x = 3 governs at 10 kN·m.',
            'Check: the apex coincides with the V jump (rule five) — the locating rule agrees.',
            'Hence: the governing section is x = 3 at |M| = 10 kN·m — the number ch.6 sizes.'],
          answer: '|M|_max = 10 kN·m at x = 3 (vs 4 at B) — x = 3 governs.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The sign-convention essay: state the book\u2019s V and M conventions and argue why ONE fixed convention is the whole discipline, quoting WS1\u2019s and WS4\u2019s sign reads as evidence.',
          solution: ['Split: the two conventions, the argument, the evidence.',
            'Take: V = the sum of UPWARD forces on the LEFT segment; M sag-positive (smiling positive, hogging negative).',
            'Take: the argument — internal forces have no natural sign; a convention is a coordinate system for diagrams. Once fixed, every jump, slope, area and closure is unambiguous, and any two readers re-derive the same picture.',
            'Take: evidence — WS1 reads V +6/−6 across the load (the left sum flips when the load enters it) and M 0→18→0 sag-positive throughout; WS4 reads V dipping to −4.6666667 after its point load and M swinging to −4 at B (hogging at the support, by the same convention).',
            'Check: flip the convention and every number changes sign but no conclusion moves — which is exactly the point: the CONCLUSIONS are convention-free, the diagrams are not.',
            'Hence: one fixed convention, applied without exception, is what makes the diagrams a language.'],
          answer: 'V = upward-left sum, M sag-positive; one fixed convention turns the diagrams into an unambiguous language (WS1: +6/−6, peak +18; WS4: −4.6666667, hogging −4).' },
        { q: 'The jump-rules essay: what jumps, where, by how much — and what stays continuous. Quote WS1\u2019s and WS4\u2019s jumps as the evidence.',
          solution: ['Split: the two jump rules, the continuity twins, the evidence.',
            'Take: point FORCES jump V by the force (up at up-forces); COUPLES jump M by the couple; V is continuous through couples; M is continuous through point forces; distributed loads jump nothing — they give V a slope.',
            'Take: evidence — WS1: V steps +6 → −6 at x = 3, a jump of exactly P = 12 kN, while M is continuous through the same station (its slope changes sign there instead). WS4: V jumps UP by R_B = 8.6666667 at the roller (a force), while the overhang\u2019s UDL never jumps V — it only ramps it at w = 2 per metre.',
            'Check: the continuity twins are what make the area walk legal — ΔM across a point force is well-defined precisely because M does not jump there.',
            'Hence: forces step the shear, couples step the moment, slopes and areas carry everything else.'],
          answer: 'Forces jump V (WS1: 12 kN at the load; WS4: 8.6666667 at B), couples jump M; M stays continuous through forces, V through couples and everywhere else a UDL acts.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The WS4 synthesis: walk the beam end to end from the reactions — every V stretch, every M landmark, the contraflexure, and the two closures — as one continuous ledger.',
          solution: ['Split: reactions; the V walk; the M walk; the checks.',
            'Take: reactions — R_B·6 = 8·3 + 2·2·7 → R_B = 8.6666667 kN; R_A = 3.3333333 kN.',
            'Take: the V walk — +3.3333333 on [0,3); −4.6666667 on (3,6) (jump −8 at the load); +8.6666667 at B to the right-limit 4.0; ramp 4 − 2(x−6) to V(8) = 0 (closure one).',
            'Take: the M walk — slope +3.3333333 to M(3) = +10; slope −4.6666667 down through the contraflexure at x = 5.1428571 to M(B) = −4; on the overhang the cantilever read confirms −w·a²/2 = −4; slope +4 shrinking to 0 carries M through −1 at x = 7 to M(8) = 0 (closure two).',
            'Check: both closures pass; the cantilever read agrees with the ledger at B; the governing section reads |M| = 10 at x = 3.',
            'Hence: WS4 fully walked — 3.3333333 / −4.6666667 / 4.0→0 in shear; +10 / 0 (at 5.1428571) / −4 / −1 / 0 in moment; both diagrams honest to the last station.'],
          answer: 'V: +3.3333333 → −4.6666667 → jump +8.6666667 → 4.0 → 0; M: +10 → contraflexure 5.1428571 → −4 at B → −1 → 0; closures V(8) = 0 and M(8) = 0 both pass.' },
      ] },
    ] },
  ],
}

/* ==================== seat 5.2 (som502) ====================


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
  p.push(somPTxt(52, 88, 'V (kN)', 11, c502.mid, 'end'))
  p.push(somPPoly([[X(0), 48], [X(6), 120]], c502.green, 2.6))
  p.push(somPLine(X(0), 84, X(6), 84, c502.sep, 1.2, '4 3'))
  p.push(somPDot(X(3), 84, c502.amber, 5))
  p.push(somPTxt(X(3), 74, 'V = 0 at x 3', 11, c502.amber, 'middle', '700'))
  p.push(somPTxt(84, 44, 'V(0) = 12', 10.5, c502.green, 'end', '700'))
  p.push(somPTxt(X(5.4), 134, 'V(6) = −12', 10.5, c502.red, 'middle', '700'))
  p.push(somPLine(X(1), 56, X(1), 72, c502.teal, 2))
  p.push(somPTxt(X(1), 100, 'slope −4 kN per metre', 10.5, c502.tealInk, 'middle', '700'))
  p.push(somPTxt(320, 172, 'the load intensity IS the shear slope: constant w gives a straight V', 12, c502.mid))
  return somPSvg(640, 196, 'UDL witness shear ramp with slope annotation', p.join(''))
}

/* F2 — the vertex law on WS2. */
const somPF2 = (): string => {
  const p: string[] = []
  const X = (x: number): number => 90 + x * 78
  p.push(somPTxt(320, 22, 'The vertex law: M peaks exactly where V crosses zero', 13.5, c502.ink, 'middle', '700'))
  somPLine(X(0), 60, X(6), 60, c502.sep, 1.4)
  p.push(somPTxt(52, 64, 'V (kN)', 11, c502.mid, 'end'))
  p.push(somPPoly([[X(0), 28], [X(6), 92]], c502.green, 2.2))
  p.push(somPDot(X(3), 60, c502.amber, 5))
  somPLine(X(3), 60, X(3), 168, c502.sep, 1.4, '3 3')
  p.push(somPTxt(X(3) - 10, 184, 'zero tick', 10.5, c502.amber, 'end', '700'))
  somPLine(X(0), 172, X(6), 172, c502.sep, 1.4)
  p.push(somPTxt(52, 176, 'M (kN·m)', 11, c502.mid, 'end'))
  const Y = (m: number): number => 172 - m * 5.2
  const par = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6].map((x) => [X(x), Y(12 * x - 2 * x * x)] as [number, number])
  p.push(somPPoly(par, c502.orange, 2.6))
  p.push(somPDot(X(3), Y(18), c502.orange, 5.5))
  p.push(somPTxt(X(3) - 8, 110, 'M_max 18 = wL²/8', 11, c502.orange, 'end', '700'))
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
  p.push(somPTxt(X(8) + 16, 56, 'R_B 11.5', 10.5, c502.tealInk, 'start', '700'))
  p.push(somPArrow(X(2), 26, X(2), 34, c502.red, 2))
  p.push(somPTxt(X(2) - 8, 30, 'P 10', 10.5, c502.red, 'end', '700'))
  p.push(somPRect(X(4), 22, X(4) - X(0), 0, 'none'))
  p.push(somPRect(X(4), 24, X(8) - X(4), 13, c502.panel, c502.red, 1.4))
  p.push(somPTxt(X(4) - 8, 32, 'w 3 kN/m', 10.5, c502.red, 'end', '700'))
  somPLine(X(0), 80, X(8), 80, c502.sep, 1.4)
  p.push(somPTxt(26, 84, 'V', 10.5, c502.mid, 'end'))
  p.push(somPPoly([[X(0), 56], [X(2), 56], [X(2), 74], [X(4), 74], [X(6.1666667), 114], [X(8), 114]], c502.green, 2.2))
  p.push(somPLine(X(0), 80, X(8), 80, c502.sep, 1.1, '4 3'))
  p.push(somPTxt(X(1), 68, '10.5', 10, c502.green, 'middle', '700'))
  p.push(somPTxt(X(3), 64, '0.5', 10, c502.green, 'middle', '700'))
  p.push(somPDot(X(4.1666667), 80, c502.amber, 4))
  p.push(somPTxt(X(4.1666667) + 8, 66, 'zero at 4.17', 10, c502.amber, 'start', '700'))
  p.push(somPTxt(X(8), 106, 'V(8−) = −11.5', 10, c502.red, 'end', '700'))
  somPLine(X(0), 144, X(8), 144, c502.sep, 1.4)
  p.push(somPTxt(26, 148, 'M', 10.5, c502.mid, 'end'))
  const Y = (m: number): number => 144 - m * 3.4
  const seg = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4].map((x) => [X(x), Y(x < 2 ? 10.5 * x : 21 + 0.5 * (x - 2))] as [number, number])
  p.push(somPPoly(seg, c502.orange, 2.2))
  const seg2 = [4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8].map((x) => [X(x), Y(22 + 0.5 * (x - 4) - 1.5 * (x - 4) * (x - 4))] as [number, number])
  p.push(somPPoly(seg2, c502.orange, 2.2))
  p.push(somPDot(X(2), Y(21), c502.orange, 4))
  p.push(somPDot(X(4.1666667), Y(22.0416667), c502.orange, 5))
  p.push(somPTxt(X(3) - 24, 96, 'M_max 22.04', 10, c502.orange, 'end', '700'))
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
  p.push(somPTxt(X(0) - 14, 38, 'R_A 3 down', 10.5, c502.tealInk, 'end', '700'))
  p.push(somPCirc(X(5), 58, 7, c502.white, c502.teal, 2))
  p.push(somPTxt(X(5) + 16, 58, 'R_B 3 up', 10.5, c502.tealInk, 'start', '700'))
  p.push(somPCirc(170, 74, 13, c502.panel, c502.orange, 2.4))
  p.push(somPArrow(182, 74, 164, 70, c502.orange, 2))
  p.push(somPLine(183, 74, 266, 52, c502.orange, 1.2, '3 2'))
  p.push(somPTxt(152, 78, 'M0 = 15 kN·m at x 2', 11, c502.orange, 'end', '700'))
  somPLine(X(0), 92, X(5), 92, c502.sep, 1.4)
  p.push(somPTxt(56, 96, 'V (kN)', 10.5, c502.mid, 'end'))
  p.push(somPPoly([[X(0), 106], [X(5), 106]], c502.green, 2.4))
  p.push(somPTxt(70, 128, 'V = −3 — no jump', 11, c502.green, 'start', '700'))
  somPLine(X(0), 152, X(5), 152, c502.sep, 1.4)
  p.push(somPTxt(56, 156, 'M (kN·m)', 10.5, c502.mid, 'end'))
  p.push(somPPoly([[X(0), 152], [X(2), 182]], c502.orange, 2.4))
  p.push(somPLine(X(2), 152, X(2), 122, c502.amber, 1.8, '4 3'))
  p.push(somPPoly([[X(2), 122], [X(5), 152]], c502.orange, 2.4))
  p.push(somPDot(X(2), 182, c502.orange, 4.5))
  p.push(somPDot(X(2), 122, c502.orange, 4.5))
  p.push(somPTxt(X(1.5), 196, '−6', 10.5, c502.red, 'middle', '700'))
  p.push(somPTxt(X(2) - 14, 126, '+9', 10.5, c502.orange, 'end', '700'))
  p.push(somPTxt(X(2) + 14, 144, 'jump +15', 10.5, c502.amber, 'start', '700'))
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
      p.push(somPTxt(548, y + 34, 'integrate once', 9.5, c502.mid, 'start'))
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
          figures: [{ caption: 'The WS3 loaded strip: the 3 × 4 = 12 kN load rectangle and the ΔV = −12 bar it drives (S1).', svg: somPSvg(560, 180, 'Load rectangle and shear drop bar', [somPRect(90, 30, 260, 26, c502.panel, c502.red, 1.6), somPTxt(220, 22, 'w 3 kN/m on [4, 8]', 10.5, c502.red, 'middle', '700'), somPLine(90, 70, 350, 70, c502.sep, 1.4), somPPoly([[90, 62], [350, 98]], c502.green, 2.2), somPTxt(84, 60, '+0.5', 10, c502.green, 'end', '700'), somPTxt(330, 108, '−11.5', 10, c502.red, 'middle', '700'), somPRect(410, 62, 60, 48, c502.red, '', 0, 3), somPTxt(440, 56, 'ΔV', 10.5, c502.ink, 'middle', '700'), somPTxt(440, 124, '−12 kN', 10.5, c502.red, 'middle', '700'), somPTxt(280, 160, 'the load\u2019s whole area leaves V exactly −R_B', 11.5, c502.mid, 'middle')]) }] },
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

/* ==================== seat 5.3 (som503) ====================


/* part-som503 — seat 5.3 'Singularity Functions for Beam Bookkeeping'
 * (ENG RUN 27 CONTINUATION, 2026-12-20, the 07:35 IST fire, orchestrator-writes
 * per the amendment-5 ladder — RUN 27's wave AND fast-tier solo relaunch both
 * died empty for this seat, the 32nd-34th record, the degraded-gateway law; the
 * pointer named orchestrator-writes the expected path). Every number rides
 * pin_check_sm5.py 116 GREEN at engine truth exactly (the bracket evaluation
 * rule: <x−2>⁰ reads 0 at 1.5, 1 at 2 and 1 at 2.5 — evaluate AT a as 1;
 * <x−4>¹ reads 2 at x 6, <x−4>² reads 9 at x 7; the degree ladder q⁻¹ →
 * V⁰ → M¹; WS6 = WS3 in brackets: V = 10.5<x>⁰ − 10<x−2>⁰ − 3<x−4>¹ and
 * M = 10.5<x>¹ − 10<x−2>¹ − 1.5<x−4>² (true superscripts in comments and
 * prose alike) brute-forced EQUAL to the piecewise
 * road on a 33-point lattice, max |diff| 0.000, M(8) = 0 and V(8-) = -11.5 =
 * -R_B closures; WS1 V(4) -6 / M(5) 6 / M(3) 18 / M(6) 0; WS2 V(2) 4 / M(3) 18
 * / M(6) 0; WS4 V(7) 2 / M(3) 10 / M(6) -4 / M(7) -1 / M(8) 0; WS5 M(3) 6 /
 * M(5) 0 with the jump 15; E5 WS6 M(5) = 21; E10 WS6 M(7) = 10 = 73.5 - 50 -
 * 13.5). Helper family somQ (stems somQ, c503, f503 — disjoint from
 * somA..somN + somO/somP), palette c503 value-identical to the DLD slate.
 * SVG-text angle brackets are escaped &lt; &gt; (the figure svg is injected as
 * HTML); prose renders through React text nodes where the raw brackets are
 * safe. STUDY-NEVER-REPRODUCE absolute: every witness, figure, quiz item and
 * exercise below is OUR OWN. Reference ground: Beer & Johnston 7e ch.5
 * (Analysis and Design of Beams for Bending) + Gere & Goodno 9e ch.4 (the
 * singularity-function bookkeeping arc) + MIT 2.001 LEC 5-6 (SOURCE_LOG
 * eng-sm-ch05-ground, six legs, two real books). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c503 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f503 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somQSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somQTxt = (x: number, y: number, s: string, size = 13, color = c503.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f503}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somQLine = (x1: number, y1: number, x2: number, y2: number, color = c503.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somQRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somQCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somQDot = (x: number, y: number, color = c503.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somQPoly = (pts: [number, number][], color = c503.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somQArrow = (x1: number, y1: number, x2: number, y2: number, color = c503.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somQLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — the bracket evaluation census. */
const somQF1 = (): string => {
  const p: string[] = []
  p.push(somQTxt(320, 22, 'The bracket evaluation census: closed before a, open from a onward', 13.5, c503.ink, 'middle', '700'))
  p.push(somQTxt(24, 66, '&lt;x−2&gt;⁰', 11.5, c503.ink, 'start', '700'))
  p.push(somQLine(70, 78, 194, 78, c503.sep, 4))
  p.push(somQLine(194, 78, 566, 78, c503.teal, 4))
  p.push(somQDot(194, 78, c503.amber, 6))
  p.push(somQTxt(120, 62, 'closed: 0', 10.5, c503.mid, 'middle', '700'))
  p.push(somQTxt(420, 62, 'open: 1', 10.5, c503.tealInk, 'middle', '700'))
  p.push(somQTxt(194, 100, 'a = 2 — read 1 AT a', 10.5, c503.amber, 'middle', '700'))
  p.push(somQTxt(24, 146, '&lt;x−4&gt;¹ · &lt;x−4&gt;²', 11.5, c503.ink, 'start', '700'))
  p.push(somQLine(70, 158, 318, 158, c503.sep, 4))
  p.push(somQLine(318, 158, 566, 158, c503.teal, 4))
  p.push(somQDot(318, 158, c503.amber, 6))
  p.push(somQTxt(170, 142, 'closed: 0', 10.5, c503.mid, 'middle', '700'))
  p.push(somQTxt(318, 140, 'a = 4', 10.5, c503.amber, 'middle', '700'))
  p.push(somQTxt(450, 176, 'open: &lt;x−4&gt;¹ reads 2 at x 6 · &lt;x−4&gt;² reads 9 at x 7', 10.5, c503.tealInk, 'middle', '700'))
  p.push(somQTxt(320, 200, 'evaluate AT a as 1 — the switch’s exact placement is the rule’s whole content', 11.5, c503.mid))
  return somQSvg(640, 210, 'Bracket evaluation census: closed zero before the station, open from the station onward', p.join(''))
}

/* F2 — the degree ladder. */
const somQF2 = (): string => {
  const p: string[] = []
  p.push(somQTxt(320, 22, 'The degree ladder: each integration raises the degree by one', 13.5, c503.ink, 'middle', '700'))
  const row = (y: number, letter: string, ring: string, name: string, example: string): void => {
    p.push(somQCirc(48, y, 13, c503.panel, ring, 2.4))
    p.push(somQTxt(48, y + 4.5, letter, 12.5, c503.ink, 'middle', '700'))
    p.push(somQTxt(75, y + 4.5, name, 12, c503.ink, 'start', '700'))
    p.push(somQTxt(620, y + 4.5, example, 10.5, c503.mid, 'end'))
  }
  row(62, 'q', c503.red, 'the load line (degree −1)', '10.5&lt;x&gt;⁻¹ − 10&lt;x−2&gt;⁻¹ − 3&lt;x−4&gt;⁰')
  row(122, 'V', c503.amber, 'the shear line (degree 0)', '10.5&lt;x&gt;⁰ − 10&lt;x−2&gt;⁰ − 3&lt;x−4&gt;¹')
  row(182, 'M', c503.teal, 'the moment line (degree 1)', '10.5&lt;x&gt;¹ − 10&lt;x−2&gt;¹ − 1.5&lt;x−4&gt;²')
  p.push(somQArrow(320, 78, 320, 104, c503.teal, 2))
  p.push(somQTxt(338, 96, '+1', 10.5, c503.tealInk, 'start', '700'))
  p.push(somQArrow(320, 138, 320, 164, c503.teal, 2))
  p.push(somQTxt(338, 156, '+1', 10.5, c503.tealInk, 'start', '700'))
  p.push(somQTxt(320, 212, 'the integration constants fold into the reaction terms — the ladder never needs them separately', 11, c503.mid))
  return somQSvg(640, 225, 'Degree ladder from load line to shear line to moment line with WS6 examples', p.join(''))
}

/* F3 — WS6's one-line V and M vs the piecewise three-stretch. */
const somQF3 = (): string => {
  const p: string[] = []
  const X = (x: number): number => 70 + x * 62
  const yV = (v: number): number => 73 - 2.25 * v
  const yM = (m: number): number => 200 - 2.609 * m
  p.push(somQTxt(320, 22, 'WS6: WS3 in brackets — the same picture the piecewise road drew', 13.5, c503.ink, 'middle', '700'))
  somQLine(X(0), 73, X(8), 73, c503.sep, 1.2, '4 3')
  p.push(somQTxt(52, 77, 'V (kN)', 11, c503.mid, 'end'))
  p.push(somQPoly([[X(0), yV(10.5)], [X(2), yV(10.5)], [X(2), yV(0.5)], [X(4), yV(0.5)], [X(8), yV(-11.5)]], c503.green, 2.6))
  p.push(somQTxt(132, 44, 'V = 10.5', 10.5, c503.tealInk, 'middle', '700'))
  p.push(somQTxt(256, 66, '0.5', 10.5, c503.tealInk, 'middle', '700'))
  p.push(somQDot(X(4.1666667), 73, c503.amber, 4.5))
  p.push(somQTxt(328, 122, 'zero at x 4.1666667', 10, c503.amber, 'middle', '700'))
  p.push(somQTxt(566, 112, '−11.5 = −R_B', 10, c503.red, 'end', '700'))
  p.push(somQTxt(132, 110, 'jump −10 at x 2', 10, c503.mid))
  somQLine(X(0), 200, X(8), 200, c503.sep, 1.2, '4 3')
  p.push(somQTxt(52, 160, 'M (kN·m)', 11, c503.mid, 'end'))
  p.push(somQPoly([[X(0), yM(0)], [X(2), yM(21)], [X(4), yM(22)], [X(4.1666667), yM(22.0416667)], [X(4.5), yM(21.875)], [X(5), yM(21)], [X(5.5), yM(19.375)], [X(6), yM(17)], [X(6.5), yM(13.875)], [X(7), yM(10)], [X(7.5), yM(5.375)], [X(8), yM(0)]], c503.teal, 2.4))
  p.push(somQTxt(194, 139, '21', 10.5, c503.tealInk, 'middle', '700'))
  p.push(somQTxt(306, 136, '22', 10.5, c503.tealInk, 'end', '700'))
  p.push(somQTxt(336, 136, '22.0416667', 10.5, c503.tealInk, 'start', '700'))
  p.push(somQTxt(566, 176, 'M(8) = 0', 10, c503.tealInk, 'end', '700'))
  p.push(somQTxt(320, 240, 'one bracket line each: V = 10.5&lt;x&gt;⁰ − 10&lt;x−2&gt;⁰ − 3&lt;x−4&gt;¹ · M = 10.5&lt;x&gt;¹ − 10&lt;x−2&gt;¹ − 1.5&lt;x−4&gt;²', 11, c503.mid))
  return somQSvg(640, 250, 'WS6 bracket lines draw the same shear and moment pictures as the piecewise road', p.join(''))
}

/* F4 — the WS4 bracket beam map. */
const somQF4 = (): string => {
  const p: string[] = []
  const X = (x: number): number => 70 + x * 62
  p.push(somQTxt(320, 22, 'WS4 in brackets: the whole beam in two lines', 13.5, c503.ink, 'middle', '700'))
  p.push(somQRect(X(0), 64, X(8) - X(0), 12, c503.panel, c503.ink, 1.6))
  p.push(somQPoly([[X(0), 76], [X(0) - 9, 92], [X(0) + 9, 92]], c503.ink, 2, c503.panel))
  p.push(somQLine(X(0) - 13, 92, X(0) + 13, 92, c503.ink, 2))
  p.push(somQCirc(X(6) - 7, 84, 6, c503.white, c503.ink, 1.8))
  p.push(somQCirc(X(6) + 7, 84, 6, c503.white, c503.ink, 1.8))
  p.push(somQLine(X(6) - 14, 92, X(6) + 14, 92, c503.ink, 2))
  p.push(somQArrow(X(3), 36, X(3), 60, c503.red, 2.4))
  p.push(somQTxt(X(3) - 8, 52, 'P = 8 kN', 11, c503.red, 'end', '700'))
  p.push(somQRect(X(6), 44, X(8) - X(6), 10, c503.panel, c503.red, 1.5))
  p.push(somQTxt(X(7), 38, 'w = 2 kN/m', 10.5, c503.red, 'middle', '700'))
  p.push(somQTxt(X(0), 106, 'A', 11, c503.ink, 'middle', '700'))
  p.push(somQTxt(X(6), 106, 'B', 11, c503.ink, 'middle', '700'))
  p.push(somQTxt(X(8), 106, 'C (free)', 11, c503.ink, 'middle', '700'))
  somQLine(X(0), 78, X(0), 112, c503.sep, 1, '3 2')
  somQLine(X(3), 78, X(3), 112, c503.sep, 1, '3 2')
  somQLine(470, 78, 470, 112, c503.sep, 1, '3 2')
  p.push(somQTxt(70, 128, '+3.3333333&lt;x&gt;⁰', 10.5, c503.tealInk, 'start', '700'))
  p.push(somQTxt(256, 128, '−8&lt;x−3&gt;⁰', 10.5, c503.tealInk, 'middle', '700'))
  p.push(somQTxt(470, 128, '+8.6666667&lt;x−6&gt;⁰ − 2&lt;x−6&gt;¹', 10.5, c503.tealInk, 'middle', '700'))
  p.push(somQTxt(320, 162, 'M ladder: M(3) = 10 · M(6) = −4 · M(7) = −1 · M(8) = 0', 11.5, c503.ink, 'middle', '700'))
  p.push(somQTxt(320, 190, 'V(7) = 3.3333333 − 8 + 8.6666667 − 2·1 = 2 kN — four terms, one read', 11, c503.mid))
  p.push(somQTxt(320, 214, 'M crosses zero at x 5.1428571 — the bracket line finds it too (set the line to zero and solve)', 11, c503.mid))
  return somQSvg(640, 235, 'WS4 overhang beam mapped into bracket terms at stations 0, 3 and 6', p.join(''))
}

/* F5 — the closure bookkeeping table. */
const somQF5 = (): string => {
  const p: string[] = []
  const cols = [24, 84, 340, 530, 616]
  const rows = [
    ['WS1', '6&lt;x&gt;¹ − 12&lt;x−3&gt;¹', '6·6 − 12·3 = 36 − 36', '0'],
    ['WS2', '12&lt;x&gt;¹ − 2&lt;x&gt;²', '12·6 − 2·36 = 72 − 72', '0'],
    ['WS3', '10.5&lt;x&gt;¹ − 10&lt;x−2&gt;¹ − 1.5&lt;x−4&gt;²', '10.5·8 − 10·6 − 1.5·16 = 84 − 60 − 24', '0'],
    ['WS4', '3.3333333&lt;x&gt;¹ − 8&lt;x−3&gt;¹ + 8.6666667&lt;x−6&gt;¹ − &lt;x−6&gt;²', '26.6666664 − 40 + 17.3333334 − 4', '0'],
    ['WS5', '−3&lt;x&gt;¹ + 15&lt;x−2&gt;⁰', '−3·5 + 15·1 = −15 + 15', '0'],
  ]
  p.push(somQTxt(320, 22, 'The closure bookkeeping: every witness lands its demanded value, free', 13.5, c503.ink, 'middle', '700'))
  p.push(somQRect(24, 40, 592, 24, c503.panel, '', 0))
  const heads = ['witness', 'the one-line M', 'the far-end read', 'demanded']
  const cxs = [54, 212, 435, 573]
  heads.forEach((h, i) => p.push(somQTxt(cxs[i], 56, h, 10.5, c503.ink, 'middle', '700')))
  rows.forEach((r, ri) => {
    const top = 64 + ri * 26
    if (ri % 2 === 1) p.push(somQRect(24, top, 592, 26, '#ffffff', '', 0))
    p.push(somQTxt(cxs[0], top + 17.5, r[0], 10.5, c503.ink, 'middle', '700'))
    p.push(somQTxt(cxs[1], top + 17.5, r[1], 9.5, c503.tealInk, 'middle'))
    p.push(somQTxt(cxs[2], top + 17.5, r[2], 9.5, c503.mid, 'middle'))
    p.push(somQTxt(cxs[3], top + 17.5, r[3], 12, c503.teal, 'middle', '700'))
  })
  for (const x of cols) p.push(somQLine(x, 40, x, 194, c503.sep, 1))
  for (const y of [40, 64, 90, 116, 142, 168, 194]) p.push(somQLine(24, y, 616, y, c503.sep, 1))
  p.push(somQTxt(320, 214, 'every row lands 0 — the closure the supports demand, read free off the one line', 11, c503.mid))
  return somQSvg(640, 225, 'Closure bookkeeping table for the five witnesses, all landing zero', p.join(''))
}

/* F6 — the workflow card. */
const somQF6 = (): string => {
  const p: string[] = []
  p.push(somQTxt(320, 22, 'The workflow card: five moves, every beam', 13.5, c503.ink, 'middle', '700'))
  const bx = [85, 205, 325, 445, 560]
  const rings = [c503.red, c503.amber, c503.teal, c503.green, c503.orange]
  const names = ['reactions', 'the q line in brackets', 'integrate to V', 'integrate to M', 'evaluate + close']
  const subs = ['ΣM and ΣF', 'every term its station', 'degrees rise', 'degrees rise', 'the closures sign it']
  for (let i = 0; i < 5; i++) {
    if (i < 4) p.push(somQLine(bx[i] + 18, 74, bx[i + 1] - 18, 74, c503.sep, 1.6))
    p.push(somQCirc(bx[i], 74, 15, c503.panel, rings[i], 2.4))
    p.push(somQTxt(bx[i], 79, String(i + 1), 13, c503.ink, 'middle', '700'))
    p.push(somQTxt(bx[i], 108, names[i], 10.5, c503.ink, 'middle', '700'))
    p.push(somQTxt(bx[i], 124, subs[i], 9.5, c503.mid))
  }
  p.push(somQTxt(320, 160, 'WS4 walked end to end: 3.3333333&lt;x&gt;⁰ − 8&lt;x−3&gt;⁰ + 8.6666667&lt;x−6&gt;⁰ − 2&lt;x−6&gt;¹ → V(7) = 2, M(8) = 0', 10.5, c503.tealInk, 'middle'))
  p.push(somQTxt(320, 184, 'two lines of brackets carry the whole beam — the card the seat leaves the reader with', 11, c503.mid))
  return somQSvg(640, 205, 'Workflow card with five numbered moves from reactions to closures', p.join(''))
}

/* S1 — E5's two-road table: WS6 M(5) = 21 both roads. */
const somQS1 = (): string => {
  const p: string[] = []
  p.push(somQRect(40, 30, 240, 24, c503.panel, '', 0))
  p.push(somQRect(280, 30, 240, 24, c503.panel, '', 0))
  p.push(somQTxt(160, 46, 'the bracket road', 11, c503.ink, 'middle', '700'))
  p.push(somQTxt(400, 46, 'the piecewise road', 11, c503.ink, 'middle', '700'))
  const l1 = ['10.5·5 = 52.5', '−10·(5−2) = −30', '−1.5·(5−4)² = −1.5', 'sum = 21 kN·m']
  const l2 = ['10.5·5 = 52.5', '−10·3 = −30', '−1.5·1² = −1.5', 'sum = 21 kN·m']
  l1.forEach((t, i) => p.push(somQTxt(105, 76 + i * 24, t, 10.5, i === 3 ? c503.teal : c503.mid, 'start', i === 3 ? '700' : '600')))
  l2.forEach((t, i) => p.push(somQTxt(345, 76 + i * 24, t, 10.5, i === 3 ? c503.teal : c503.mid, 'start', i === 3 ? '700' : '600')))
  p.push(somQLine(280, 30, 280, 150, c503.sep, 1))
  for (const y of [30, 54, 78, 102, 126, 150]) p.push(somQLine(40, y, 520, y, c503.sep, 0.8))
  p.push(somQLine(40, 30, 40, 150, c503.sep, 1))
  p.push(somQLine(520, 30, 520, 150, c503.sep, 1))
  p.push(somQTxt(280, 172, 'M(5) = 21 kN·m — the bracket road and the piecewise road agree to every decimal', 10.5, c503.tealInk, 'middle'))
  return somQSvg(560, 180, 'Two-road table for WS6 moment at x 5, both roads landing 21', p.join(''))
}

/* S2 — E10's M(7) bar ledger: 73.5 − 50 − 13.5 = 10. */
const somQS2 = (): string => {
  const p: string[] = []
  const rows: [string, number, string][] = [
    ['10.5·7', 73.5, c503.green],
    ['−10·(7−2)', -50, c503.red],
    ['−1.5·(7−4)²', -13.5, c503.red],
    ['M(7)', 10, c503.amber],
  ]
  rows.forEach((r, i) => {
    const y = 36 + i * 30
    p.push(somQTxt(130, y + 11, r[0], 10.5, c503.ink, 'end', '700'))
    const w = Math.abs(r[1]) * 3
    p.push(somQRect(140, y, Math.max(w, 3), 14, r[2], '', 0, 3))
    const val = i === 3 ? '= 10 kN·m' : String(r[1])
    p.push(somQTxt(144 + Math.max(w, 3), y + 11, val, i === 3 ? 12 : 10.5, i === 3 ? c503.tealInk : c503.mid, 'start', i === 3 ? '700' : '600'))
  })
  p.push(somQTxt(280, 158, '73.5 − 50 − 13.5 = 10 — the one-line read at x 7, engine-pinned', 11, c503.mid))
  return somQSvg(560, 170, 'Bar ledger for WS6 moment at x 7: terms stack to 10', p.join(''))
}

export const lessonSom503: Lesson = {
  id: 'som-singularity-functions-beam-bookkeeping',
  number: '5.3',
  title: 'Singularity Functions for Beam Bookkeeping',
  concepts: ['singularity functions', 'Macaulay brackets', 'evaluation rule', 'degree ladder', 'one-line V and M', 'couple rungs', 'closure bookkeeping'],
  objectives: [
    'State the bracket evaluation rule <x−a>⁰ = 0 for x < a and 1 for x ≥ a, evaluated AT a as 1',
    'Integrate load lines to shear and moment lines by the degree ladder (each integration raises the degree by one)',
    'Write WS1, WS2, WS3 (WS6), WS4 and WS5 as single bracket lines and evaluate them at any station',
    'Price the couple’s rungs honestly: M0<x−a>⁻² in the load line, M0<x−a>⁻¹ in shear, the jump in moment',
    'Use the closures as the standing error-catch on any bracket line — the far end must land its demanded value',
  ],
  prerequisites: ['som-load-shear-moment-differential-relations'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'heading', text: 'Why one line beats four' },
    { kind: 'para', text: 'Seats 5.1 and 5.2 drew the diagrams the craftsman’s way: reactions first, then a piecewise formula per stretch, then the area and slope checks. The piecewise road is honest and it works — but look at its bookkeeping bill. WS3 alone demanded three shear stretches and three moment formulas, each with its own domain, each with its own constant, each a fresh chance to drop a term or misread a boundary. WS4 demanded four of each. A draftsman with six witnesses and an exam clock is paying that bill over and over — and every re-derivation is a fresh opportunity for exactly the errors the closures catch at the end.' },
    { kind: 'para', text: 'Singularity functions — the bracket notation most books tie to Macaulay’s 1919 deflection note — collapse that bill to ONE line per diagram. The whole shear history of WS3 becomes V = 10.5<x>⁰ − 10<x−2>⁰ − 3<x−4>¹, and the whole moment history becomes M = 10.5<x>¹ − 10<x−2>¹ − 1.5<x−4>². Two lines carry the entire beam: every jump, every ramp, every closure is already inside them, and evaluating at any station is pure arithmetic. This seat states the notation, proves it equal to the piecewise road witness by witness, and leaves a workflow card that later chapters — deflection especially — will reuse unchanged.' },
    { kind: 'terms', items: [
      { term: 'singularity function', def: 'the bracket <x−a>ⁿ: zero for x < a, (x−a)ⁿ for x ≥ a — a term that stays off before its station and switches on at it' },
      { term: 'evaluation rule', def: '<x−a>⁰ reads 0 for x < a and 1 for x ≥ a, with the value AT a taken as 1 — the switch’s exact placement' },
      { term: 'degree ladder', def: 'each integration raises the bracket degree by one: point loads ride q at −1, shear at 0, moment at 1' },
      { term: 'one-line V and M', def: 'the whole shear or moment history of a beam written as a single bracket sum instead of per-stretch piecewise formulas' },
      { term: 'couple rungs', def: 'a concentrated couple enters the load line at M0<x−a>⁻², contributes M0<x−a>⁻¹ to shear, and lands as a jump in moment' },
      { term: 'closure bookkeeping', def: 'evaluating the one-line M at the far end and demanding the value the supports or free end forces — usually zero' },
      { term: 'lattice check', def: 'the brute-force comparison of the bracket road against the piecewise road on a grid of stations, the equality proof of this seat' },
    ] },
    { kind: 'heading', text: 'The bracket and its evaluation rule' },
    { kind: 'para', text: 'The notation’s whole content is a switch. Write <x−a>ⁿ with sharp brackets and read it: for x < a the bracket is CLOSED and contributes nothing, no matter what power it carries; for x ≥ a the bracket is OPEN and behaves as the ordinary power (x−a)ⁿ. The degree-zero bracket is the pure switch: <x−a>⁰ is 0 before a and 1 from a onward — and the value AT a is taken as 1, the switch counted already thrown at its own station. That placement matters at every point-load station in this chapter: the jump lives at x = a, and the one-sided convention that assigns it to the right side is what makes the one-line V agree with the piecewise road everywhere a craftsman evaluates it.' },
    { kind: 'para', text: 'Once open, powers grow normally — that is the notation’s second gift. The bracket <x−4>¹ is off before x = 4 and reads (x−4) after it: at x = 6 it reads 2, at x = 7 it reads 3. The bracket <x−4>² is off before 4 and reads (x−4)² after it: at x = 7 it reads 9. Nothing is memorized beyond the switch; everything after it is school arithmetic on (x−a). Figure F1 prices the census exactly as the pin engine computes it: closed zero before the station, one at the station, ordinary growth after — the three facts every evaluation in this seat reduces to.' },
    { kind: 'para', text: 'Why sharp brackets at all? Because the ordinary parenthesis (x−a)ⁿ cannot turn itself off — it grows for every x, including the stretches where the load it represents has not started yet. The bracket is a parenthesis with a discipline: the same algebra, but the term itself knows where it begins. That self-knowledge is what lets one line carry a whole beam: each load announces its own station, and the sum never needs the drafsman to remember which formula applied where. The notation is a bookkeeping machine — the section that proves it equal to the piecewise road is the machine’s acceptance test.' },
    { kind: 'figure', caption: 'Figure F1 — the bracket evaluation census: <x−2>⁰ closed before 2 and open from it, <x−4>¹ and <x−4>² growing normally once open; the switch reads 1 AT a.', svg: somQF1() },
    { kind: 'heading', text: 'The degree ladder: load to shear to moment' },
    { kind: 'para', text: 'The differential relations of seat 5.2 — dV/dx = −w and dM/dx = V — are what make brackets more than shorthand. Integrating is now a DEGREE operation: each integration raises every bracket’s power by one. Start from the load line q, where a point force P at station a rides as P<x−a>⁻¹ and a distributed load w starting at a rides as w<x−a>⁰. One integration lifts the point force to a degree-zero step P<x−a>⁰ in V and the distributed load to a ramp w<x−a>¹. A second integration lifts them again — the step becomes a ramp P<x−a>¹ in M and the ramp becomes the parabola w<x−a>²/2. The ladder for WS6’s numbers: q at degrees −1 and 0, V at 0 and 1, M at 1 and 2.' },
    { kind: 'para', text: 'Two bookkeeping details make the ladder honest. First, the integration constants: the classic piecewise road carries one constant per stretch, and merging them is where beginners slip. The bracket road needs none of that bookkeeping — the constants fold into the reaction terms themselves. The reaction R_A<x>⁰ already steps V up at x = 0; the free constant that integration would otherwise add is exactly the adjustment that makes the reaction’s size come out right, so the ladder is written directly with the computed reactions and never touches a bare +C. Second, the coefficient halves: integrating −3<x−4>¹ into the moment line gives −3<x−4>²/2 = −1.5<x−4>² — the 1.5 in WS6’s M line is the UDL’s intensity divided by the new degree, nothing more.' },
    { kind: 'para', text: 'The ladder also fixes where the couple lives — three rungs lower. A concentrated couple M0 at station a enters the load line at degree −2: M0<x−a>⁻². Its first integration lands M0<x−a>⁻¹ in the shear line — a term whose contribution to any net force is nil, which is exactly the statement that V is continuous through a couple. Its second integration lands M0<x−a>⁰ in the moment line — the degree-zero STEP, the jump itself. WS5’s witness already showed it: V flat at −3 through the couple’s station, M stepping +15. In bracket language the couple simply rides the ladder two rungs below the point force, and the continuity laws of seat 5.1 become degree arithmetic.' },
    { kind: 'figure', caption: 'Figure F2 — the degree ladder on WS6’s numbers: q at −1/0, V at 0/1, M at 1/2; each integration raises the degree by one and folds its constant into the reactions.', svg: somQF2() },
    { kind: 'example', title: 'WS6 priced end to end in brackets', steps: [
      'Split: reactions; the q line; two integrations; the evaluations and closures.',
      'Take: reactions first — WS3’s ledger: R_A = 10.5 kN up, R_B = 11.5 kN up (the ΣM_A road: R_B·8 = 10·2 + 3·4·6 = 92).',
      'Take: the q line in brackets, downward loads negative: q = 10.5<x>⁻¹ − 10<x−2>⁻¹ − 3<x−4>⁰.',
      'Take: integrate once — V = 10.5<x>⁰ − 10<x−2>⁰ − 3<x−4>¹; integrate again — M = 10.5<x>¹ − 10<x−2>¹ − 1.5<x−4>² (the −3 ramp halves to −1.5).',
      'Check: evaluate V at x = 6: 10.5 − 10 − 3·2 = −5.5 kN — the piecewise road’s −5.5 exactly.',
      'Check: evaluate M at x = 5: 10.5·5 − 10·3 − 1.5·1 = 52.5 − 30 − 1.5 = 21 kN·m — the piecewise road agrees.',
      'Take: the closures — M(8) = 10.5·8 − 10·6 − 1.5·16 = 84 − 60 − 24 = 0, and V(8−) = 10.5 − 10 − 12 = −11.5 = −R_B.',
      'Hence: two bracket lines carry WS3 whole — every stretch, every jump, both closures, no piecewise bookkeeping anywhere.'],
      answer: 'q = 10.5<x>⁻¹ − 10<x−2>⁻¹ − 3<x−4>⁰ → V = 10.5<x>⁰ − 10<x−2>⁰ − 3<x−4>¹ → M = 10.5<x>¹ − 10<x−2>¹ − 1.5<x−4>²; M(8) = 0 and V(8−) = −11.5 = −R_B.' },
    { kind: 'heading', text: 'WS6: WS3 in brackets, brute-forced equal' },
    { kind: 'para', text: 'WS6 is WS3 — the mixed-load witness of seat 5.2 — rewritten in brackets, and the seat’s central claim is that the two roads are not merely similar but IDENTICAL: same V values at every station, same M values, same closures. The pin engine settles the claim the honest way, by brute force. It walks a lattice of 33 stations — every quarter-metre from 0 to 8, nudged +0.001 off the load stations because the exact station point is the one-sided limit both roads share but neither owns — and evaluates BOTH roads at every station. The verdict: maximum |difference| 0.000 on V and 0.000 on M. Two roads, thirty-three stations, zero disagreement.' },
    { kind: 'para', text: 'The agreement is worth pausing on, because each road earns it differently. The piecewise road knows the beam stretch by stretch: a formula on [0, 2), another on (2, 4), a third on (4, 8), each hand-fitted with its constants. The bracket road knows nothing of stretches — it holds one sum and lets the switches decide which terms are awake at each station. That two such different machines land every decimal equal is the notation’s proof of worth: the brackets are not an approximation or a mnemonic but a REENCODING of the same equilibrium, compressed into a form a computer can evaluate and a draftsman can carry. Figure F3 draws both roads’ shared picture: the V ledger with its jump, plateau and vertex tick, the M ledger with its 21 / 22 / 22.0416667 landmarks closing to zero.' },
    { kind: 'para', text: 'And the closures ride free — the one-line discipline’s standing dividend. M(8) = 10.5·8 − 10·6 − 1.5·16 = 84 − 60 − 24 = 0 needs no separate derivation: it is one evaluation of the line the seat already holds. V(8−) = 10.5 − 10 − 12 = −11.5 = −R_B likewise. On the piecewise road each closure meant walking the last stretch’s formula; on the bracket road the closure is the same arithmetic as any other station, which is why the workflow card puts evaluate and close in the same breath. The line that carries the beam also checks itself — the property seat 5.2’s closure discipline promised, delivered as native notation.' },
    { kind: 'figure', caption: 'Figure F3 — WS6’s one-line V and M drawing the same three-stretch pictures as the piecewise road: jump −10 at x 2, the vertex tick at 4.1666667, the 21 / 22 / 22.0416667 M landmarks and the zero closure.', svg: somQF3() },
    { kind: 'heading', text: 'The earlier witnesses in brackets' },
    { kind: 'para', text: 'The machine earns its keep on the whole chapter’s register — every witness of seats 5.1 and 5.2 re-encodes into brackets and lands the same numbers. WS1, the point-load witness: V = 6<x>⁰ − 12<x−3>⁰ + 6<x−6>⁰ (the two reactions and the load, each a degree-zero step at its station) and M = 6<x>¹ − 12<x−3>¹. Evaluate: V(4) = 6 − 12 + 0 = −6 kN (the +6<x−6>⁰ term still asleep — the switch at work); M(5) = 30 − 24 = 6 kN·m; M(3) = 18 − 0 = 18 kN·m, the apex; M(6) = 36 − 36 = 0, the closure. Four reads, one line each way, no stretch boundaries written anywhere.' },
    { kind: 'para', text: 'WS2, the UDL witness, shows the ladder’s continuous-load rung: V = 12<x>⁰ − 4<x>¹ and M = 12<x>¹ − 2<x>² — the distributed load starts at x = 0, so its brackets open immediately and the line reads like an ordinary polynomial. Evaluate: V(2) = 12 − 8 = 4 kN; M(3) = 36 − 18 = 18 kN·m, the vertex; M(6) = 72 − 72 = 0, the closure. WS4, the overhang witness, is the richest map: V = 3.3333333<x>⁰ − 8<x−3>⁰ + 8.6666667<x−6>⁰ − 2<x−6>¹ — four terms at three stations, the roller reaction and the overhang ramp both switching at x = 6 — and M = 3.3333333<x>¹ − 8<x−3>¹ + 8.6666667<x−6>¹ − <x−6>². Evaluate: V(7) = 3.3333333 − 8 + 8.6666667 − 2·1 = 2 kN; M(3) = 10; M(6) = 3.3333333·6 − 8·3 = 20 − 24 = −4 kN·m with the overhang terms still asleep; M(8) = 0, the free end’s closure. Five landmark reads, one line each way — the map every later chapter inherits.' },
    { kind: 'para', text: 'WS5, the couple witness, completes the register and prices the couple’s rungs in the moment line itself: M = −3<x>¹ + 15<x−2>⁰. The couple rides the degree-zero bracket — off before x = 2, a bare +15 from it onward. Evaluate: M(3) = −9 + 15 = 6 kN·m (the engine’s exact 6); M(5) = −15 + 15 = 0, the closure; and the jump M(2+) − M(2−) = 15, the couple itself, now visible as the step of a bracket term. Figure F4 maps WS4’s four terms onto the beam’s stations — the picture to hold: each load hangs its own bracket at its own station, and the sum below is the whole beam. The lattice law applies to every witness, not just WS6: the engine runs the same brute-force equality on all of them, and every one lands max |diff| 0.000.' },
    { kind: 'figure', caption: 'Figure F4 — the WS4 bracket beam map: four terms at stations 0, 3 and 6; the V(7) read = 2 kN; the M ladder 10 / −4 / −1 / 0; the contraflexure at 5.1428571 found by setting the line to zero.', svg: somQF4() },
    { kind: 'heading', text: 'The one-line discipline and its two traps' },
    { kind: 'para', text: 'The bracket road fails in exactly two characteristic ways, and both are caught by the same free check. Error one: the forgotten switch — evaluating a bracket as if it were open before its station, reading <x−6>⁰ at x = 4 as 1 instead of 0. The wrong line then counts loads that have not happened yet. Error two: the dropped reaction — writing the load line from the applied loads alone and never seating R_A<x>⁰ (and its friend at the far support). The line then integrates to moments missing the support’s contribution entirely, and the beam carries nothing. Both errors share a signature: the closure misses. M(end) lands short by exactly the missing term’s contribution — the forgotten switch usually over-counts, the dropped reaction under-counts, and either way the far-end evaluation stops matching the demanded zero (or the known free-end value).' },
    { kind: 'para', text: 'Hence the discipline: write the reactions in FIRST, as bracket terms at their own stations; let every applied load carry its own bracket; integrate by the ladder without ever inventing a bare constant; and close by evaluating at the far end before trusting any intermediate read. The closure table in Figure F5 is the discipline’s receipt — all five witnesses evaluated at their far ends, all landing 0: WS1 36 − 36, WS2 72 − 72, WS3 84 − 60 − 24, WS4 26.6666664 − 40 + 17.3333334 − 4, WS5 −15 + 15. Five lines, five zero landings, zero separate derivations. A candidate who closes every bracket answer this way converts the notation’s structure into marks: the marker’s first check IS the far-end read.' },
    { kind: 'para', text: 'The discipline also explains what the notation is FOR in the wider book. Chapter 6 needs M at the governing section to price bending stress; the deflection chapter needs M everywhere to integrate the elastic curve — and integrating brackets is exactly as mechanical as evaluating them, which is why the bracket form is the deflection chapter’s native language. The one-line discipline is thus not a party trick for this seat: it is the form the rest of the book consumes. Learn it here on witnesses whose piecewise answers are already known, and every later integration starts from a line the closures have already signed.' },
    { kind: 'figure', caption: 'Figure F5 — the closure bookkeeping table: all five witnesses’ one-line M evaluated at the far end, every row landing the demanded 0.', svg: somQF5() },
    { kind: 'heading', text: 'The workflow card' },
    { kind: 'para', text: 'The seat’s craft summary fits on a card of five moves. One: reactions — ΣM and ΣF, the same first move as every seat before; brackets change nothing here. Two: the q line in brackets — reactions seated at their stations with positive-up signs, every applied load hung on its own bracket, couples at the −2 rung. Three: integrate to V — every degree rises by one, coefficients divided by the new degree, no bare constants anywhere. Four: integrate to M — the same lift again, the UDL’s ramp now a parabola with its half-coefficient. Five: evaluate and close — read any station the question names, then demand the far-end value before trusting anything. Figure F6 draws the card with WS4’s two lines as the worked example.' },
    { kind: 'para', text: 'Two habits make the card fast in an exam hall. First, write the lines CLEAN the first time — reactions positive-up in the V line, downward loads negative, each bracket at its own station — because almost every bracket error traceable in graded work is a sign or station slip made while writing, not while integrating. Second, evaluate at the load stations FIRST, before any question asks: V just right of each jump and M at each station are the landmarks the piecewise road took minutes to fit, and on the bracket road they are ten seconds of arithmetic each. WS4’s landmark row — V(7) = 2, M(3) = 10, M(6) = −4, M(7) = −1, M(8) = 0 — is the card’s own demo: five reads, one line, no formulas fitted.' },
    { kind: 'para', text: 'The card closes the chapter’s arc with the promise the shelf’s later chapters will keep. Engineering-mechanics built the reactions; seat 5.1 built the pictures; seat 5.2 built the relations that check them; this seat built the one-line form that carries them. Chapter 6 will take the M line to the governing section and price the bending stress in it; the deflection chapter will integrate the very same lines for slopes and displacements. The reader who owns the five moves owns the beam’s whole statical story in two lines of brackets — which is exactly as much bookkeeping as a moving, load-carrying structure deserves.' },
    { kind: 'figure', caption: 'Figure F6 — the workflow card: reactions, the q line in brackets, integrate twice by the degree ladder, evaluate and close; WS4’s two lines as the worked demo.', svg: somQF6() },
    { kind: 'table', caption: 'The chapter’s register in one-line brackets (every number engine-pinned, pin_check_sm5.py 116 GREEN)', head: ['witness', 'the one-line V', 'the one-line M', 'the landmark reads'], rows: [
      ['WS1 (point load)', '6<x>⁰ − 12<x−3>⁰ + 6<x−6>⁰', '6<x>¹ − 12<x−3>¹', 'V(4) −6; M(3) 18; M(6) 0'],
      ['WS2 (UDL)', '12<x>⁰ − 4<x>¹', '12<x>¹ − 2<x>²', 'V(2) 4; M(3) 18; M(6) 0'],
      ['WS3 = WS6 (mixed)', '10.5<x>⁰ − 10<x−2>⁰ − 3<x−4>¹', '10.5<x>¹ − 10<x−2>¹ − 1.5<x−4>²', 'V(6) −5.5; M(5) 21; M(8) 0'],
      ['WS4 (overhang)', '3.3333333<x>⁰ − 8<x−3>⁰ + 8.6666667<x−6>⁰ − 2<x−6>¹', '3.3333333<x>¹ − 8<x−3>¹ + 8.6666667<x−6>¹ − <x−6>²', 'V(7) 2; M(7) −1; M(8) 0'],
      ['WS5 (couple)', '−3<x>⁰', '−3<x>¹ + 15<x−2>⁰', 'M(3) 6; jump 15; M(5) 0'],
    ] },
    { kind: 'callout', tone: 'warn', title: 'Three bracket traps', text: 'Trap one: the forgotten switch — evaluating a closed bracket as open (reading <x−6>⁰ at x = 4 as 1); the closure over-counts by the phantom term. Trap two: the dropped reaction — a load line built from applied loads alone never seats R_A<x>⁰, and the moment line lands short of its closure by exactly the missing support. Trap three: the coefficient half — integrating −3<x−4>¹ gives −3<x−4>²/2, not −3<x−4>²; the 1.5 in WS6’s M line is the ladder’s division at work, and skipping it misses every parabola read by a factor of two.' },
    { kind: 'callout', tone: 'exam', title: 'The exam-corner pattern', text: 'The hall’s costumes for this seat: the write-the-one-line question (WS3 or WS4 in brackets, reactions first); the evaluate-at-a-station sprint (one bracket sum, ten seconds); the couple-rung question (−2 in q, −1 in V, the jump in M — WS5 is the proof case); and the closure sprint (M(end) = 0 as the marker’s ten-second check). Name the costume, run the ladder, and let the closure sign the work — the bracket answer that closes itself is the answer the marker trusts.' },
    { kind: 'callout', tone: 'historical', title: 'The bracket becomes a method', text: 'The discontinuous-function idea inside the brackets traces to Rudolf Clebsch’s 1862 treatise on elasticity, but the beam draftsman’s instrument is W. H. Macaulay’s 1919 note on deflection — the paper that fixed the sharp-bracket convention for carrying loaded beams through integrations without piecewise bookkeeping. Every later mechanics text that writes <x−a> for beams follows that note, and the deflection chapters that integrate these lines by the ladder are running his machine. The notation’s history is therefore not decoration: the switch, the ladder and the closure discipline are the 1919 method, still winning marks a century on. Dates and debts are the record; no quotes are invented.' },
    { kind: 'callout', tone: 'definition', title: 'The bracket rules, boxed', text: 'The singularity function <x−a>ⁿ equals 0 for x < a and (x−a)ⁿ for x ≥ a, with the degree-zero bracket evaluated AT a as 1. Each integration raises the degree by one and divides the coefficient by the new degree; integration constants fold into the reaction terms. A point force rides q at P<x−a>⁻¹; a UDL starting at a rides q at w<x−a>⁰; a couple rides q at M0<x−a>⁻², V at M0<x−a>⁻¹ and lands as the jump in M. With reactions positive-up, downward loads carry minus signs. The standing check: evaluate the one-line M at the far end and demand the value the supports or free end forces.' },
    { kind: 'quiz', title: 'Seat 5.3 check', items: [
      { q: 'The bracket <x−2>⁰ evaluated at x = 1.5, x = 2 and x = 2.5 reads —',
        options: ['0, 0, 1 — the switch throws one metre after a', '0, 1, 1 — closed before a, 1 AT a and from a onward', '1, 1, 1 — degree-zero brackets never close', '0, x−2, 1 — the bracket returns its argument at a', '0.75, 1, 1.25 — the switch ramps linearly through a'],
        answer: 1,
        explain: 'The evaluation rule is the whole notation: <x−a>⁰ = 0 for x < a and 1 for x ≥ a, evaluated AT a as 1 — the switch is thrown at its own station, and the pin engine seats exactly 0/1/1. The 0/0/1 reading throws the switch a metre late; an always-open bracket is a plain parenthesis; returning the argument is degree-one behaviour, not degree zero; and the switch is a step, never a ramp.' },
      { q: 'The degree ladder hands the moment line from the load line because —',
        options: ['each integration raises the degree by two', 'the integration constants supply the curvature', 'degree counts reactions, not integrations', 'the couple rungs absorb the degree change', 'each integration raises the degree by exactly one — q⁻¹ lifts to V⁰ and again to M¹'],
        answer: 4,
        explain: 'The ladder is one-for-one: one integration lifts every bracket one degree (−1 → 0 → 1), so the load line integrates once to shear and once to moment, coefficients divided by the new degree (−3<x−4>¹ → −1.5<x−4>²). A two-per-integration climb would leave M at degree 3; the constants fold into the reaction terms rather than supplying curvature; and couples ride the same ladder as everything else, just two rungs lower.' },
      { q: 'WS6’s one-line M = 10.5<x>¹ − 10<x−2>¹ − 1.5<x−4>² evaluated at x = 8 gives —',
        options: ['22.0416667 — the vertex value rides the line to the end', '−11.5 — the shear closure leaks into the moment', '21 — the x = 5 read carried forward', '0 — the closure: 84 − 60 − 24 = 0', '8 — the station number alone'],
        answer: 3,
        explain: 'Evaluate: 10.5·8 = 84; 10·(8−2) = 60; 1.5·(8−4)² = 1.5·16 = 24; 84 − 60 − 24 = 0 — exactly the closure the simply supported end demands, read free off the line. The vertex 22.0416667 sits at x = 4.1666667, not at the far end; −11.5 is the SHEAR closure V(8−) = −R_B, not the moment read; and earlier station reads never carry forward — each evaluation runs the whole line.' },
      { q: 'A concentrated couple M0 applied at station a enters the bracket bookkeeping as —',
        options: ['M0<x−a>⁻² in the load line, M0<x−a>⁻¹ in shear, and a jump of M0 in the moment line', 'M0<x−a>⁰ in all three lines alike — couples are degree-zero animals', 'a step of M0 in the shear line and continuity in the moment line', 'nothing anywhere — couples are internal and never enter the lines', 'a ramp of slope M0 in the moment line from a onward'],
        answer: 0,
        explain: 'The couple rides the ladder two rungs below the point force: its q-line term M0<x−a>⁻² integrates to M0<x−a>⁻¹ in V — a term adding no net force, which is why V stays continuous through the station — and its second integration lands the degree-zero step M0<x−a>⁰ in M, the jump itself (WS5: −6 → +9 across M0 = 15). Point forces are the mirror case, and a couple applied AT a station is an external load by every ledger.' },
      { q: 'The standing check that catches BOTH beginner bracket errors — the forgotten switch and the dropped reaction — is —',
        options: ['the closure: evaluate the one-line M at the far end and demand the value the supports or free end forces', 'comparing the two integration constants against each other', 're-differentiating the moment line back to the load line', 'checking that no bracket degree exceeds one', 'averaging the bracket and piecewise reads at midspan'],
        answer: 0,
        explain: 'Both errors leave the line off by exactly the missing contribution, and the far-end evaluation exposes it: WS1–WS5 all close to 0 — 36 − 36, 72 − 72, 84 − 60 − 24, 26.6666664 − 40 + 17.3333334 − 4, −15 + 15 — so a dropped term or a false-open switch breaks a zero the supports demand. Constants need no comparing (they fold into the reactions); differentiation is slower than evaluation; UDL terms legitimately reach degree 2; and midspan averages prove nothing.' },
    ] },
    { kind: 'exercises', title: 'Seat 5.3 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Evaluate the bracket <x−2>⁰ at x = 1.5, x = 2.0 and x = 2.5, and say what the middle value teaches about the switch.',
          solution: ['Split: three evaluations of one degree-zero bracket.',
            'Take: at x = 1.5 the bracket is closed (1.5 < 2) — it reads 0.',
            'Take: at x = 2.0 the station itself is reached — the rule evaluates AT a as 1.',
            'Take: at x = 2.5 the bracket is open — degree zero reads 1.',
            'Check: the pin engine seats exactly 0 / 1 / 1 at the three stations.',
            'Hence: the switch throws AT its own station — a = 2 belongs to the open side, and every load station in the chapter follows this one-sided placement.'],
          answer: '0 / 1 / 1 — closed before 2, evaluated AT 2 as 1, open from 2 onward.' },
        { q: 'Write WS2’s moment line in brackets and evaluate it at x = 3 — the vertex read.',
          solution: ['Split: the line, the evaluation, the cross-check.',
            'Take: WS2 in brackets is M = 12<x>¹ − 2<x>² — reaction term and UDL term, both open from x = 0.',
            'Take: at x = 3 both brackets are open: 12·3 − 2·9 = 36 − 18 = 18 kN·m.',
            'Check: the piecewise road’s vertex read M_max = wL²/8 = 4·36/8 = 18 kN·m — agreement to every decimal.',
            'Hence: M(3) = 18 kN·m — the bracket line hands the vertex as bare arithmetic, no piecewise fitting anywhere.'],
          answer: 'M = 12<x>¹ − 2<x>² gives M(3) = 36 − 18 = 18 kN·m, equal to wL²/8.' },
        { q: 'The integration ladder: integrate <x−a>⁰ twice and track what happens to the degree and the coefficient at each lift.',
          solution: ['Split: two integrations, two ledgers (degree, coefficient).',
            'Take: the first lift — <x−a>⁰ integrates to <x−a>¹: degree 0 → 1, coefficient unchanged (divide by 1).',
            'Take: the second lift — <x−a>¹ integrates to <x−a>²/2: degree 1 → 2, coefficient divided by the new degree 2.',
            'Check: the ladder’s WS6 case: −3<x−4>¹ integrates to −1.5<x−4>² — the −3 ramp halves, exactly the 1.5 in WS6’s M line.',
            'Hence: each integration raises the degree by one and divides the coefficient by that new degree — the two moves ARE the ladder.'],
          answer: '<x−a>⁰ → <x−a>¹ → <x−a>²/2 — degree +1 each lift, coefficient divided by the new degree.' },
      ] },
      { level: 'L2', questions: [
        { q: 'WS1’s bracket shear line is V = 6<x>⁰ − 12<x−3>⁰ + 6<x−6>⁰. Evaluate V at x = 4 and say why the third term contributes nothing there.',
          solution: ['Split: the three terms, their switches, the sum.',
            'Take: at x = 4 the first term is open: 6·1 = 6.',
            'Take: the second term opened at x = 3: −12·1 = −12.',
            'Take: the third term’s station is x = 6 — still closed at x = 4, so it reads 0 (the switch at work).',
            'Check: V(4) = 6 − 12 + 0 = −6 kN, matching the piecewise road’s −6 on (3, 6).',
            'Hence: V(4) = −6 kN — the closed bracket is the term that knows the load at x = 6 has not happened yet.'],
          answer: 'V(4) = 6 − 12 + 0 = −6 kN — the +6<x−6>⁰ term is still switched off at x = 4.' },
        { q: 'Evaluate WS6’s moment line at x = 5 by the bracket road, and confirm the piecewise road lands the same number.',
          solution: ['Split: the bracket evaluation; the piecewise confirmation.',
            'Take: M = 10.5<x>¹ − 10<x−2>¹ − 1.5<x−4>² at x = 5: 10.5·5 − 10·3 − 1.5·1.',
            'Take: the arithmetic: 52.5 − 30 − 1.5 = 21 kN·m.',
            'Check: the piecewise road at x = 5 is the same sum term by term — 10.5·5, minus 10·(5−2), minus 1.5·(5−4)² — landing 21.',
            'Check: the pin engine seats M(5) = 21 at 1e-9 (E5’s pinned value).',
            'Hence: M(5) = 21 kN·m both roads — see the two-road table in the solution figure.'],
          answer: 'M(5) = 52.5 − 30 − 1.5 = 21 kN·m — bracket and piecewise agree exactly.',
          figures: [{ caption: 'The two-road table for M(5): the bracket road and the piecewise road landing 21 kN·m term by term (S1).', svg: somQS1() }] },
        { q: 'Evaluate WS1’s bracket moment line M = 6<x>¹ − 12<x−3>¹ at x = 5, and verify against the piecewise M(x) = 6x on [0, 3) and 6x − 12(x−3) beyond.',
          solution: ['Split: the bracket read, then the piecewise road.',
            'Take: at x = 5 both brackets are open: 6·5 − 12·2 = 30 − 24 = 6 kN·m.',
            'Take: the piecewise road: on (3, 6], M = 6x − 12(x−3) = 6·5 − 12·2 = 30 − 24 = 6 kN·m.',
            'Check: the two roads agree, and the M ladder 6/12/18/12/6 places 6 exactly at x = 5.',
            'Hence: M(5) = 6 kN·m — one evaluation, no stretch bookkeeping.'],
          answer: 'M(5) = 30 − 24 = 6 kN·m — the piecewise road lands the same 6.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Evaluate WS6’s shear line V = 10.5<x>⁰ − 10<x−2>⁰ − 3<x−4>¹ at x = 6, spelling out what each bracket contributes.',
          solution: ['Split: three terms, three contributions.',
            'Take: 10.5<x>⁰ is open from 0: contributes +10.5.',
            'Take: −10<x−2>⁰ opened at 2: contributes −10.',
            'Take: −3<x−4>¹ opened at 4 with (6−4) = 2: contributes −3·2 = −6.',
            'Check: V(6) = 10.5 − 10 − 6 = −5.5 kN — the pin engine’s −5.5 exactly (E7).',
            'Hence: V(6) = −5.5 kN — the ramp term’s (x−4) growth is the UDL eating the shear past x = 4.'],
          answer: 'V(6) = 10.5 − 10 − 6 = −5.5 kN.' },
        { q: 'The degree-ladder read: how many integrations carry the load line to the moment line, and where does a concentrated couple ride on the ladder? Name its three rungs.',
          solution: ['Split: the count, the couple’s rungs, the sense check.',
            'Take: two integrations — q (degree −1/0 terms) → V (degree 0/1) → M (degree 1/2); each lift raises the degree by exactly one.',
            'Take: the couple rides at the BOTTOM: M0<x−a>⁻² in q (the −2 rung), M0<x−a>⁻¹ in V (the −1 rung), and the degree-zero step M0<x−a>⁰ in M (the jump).',
            'Check: WS5’s witness — V continuous through the couple (its −1 rung adds no net force), M stepping exactly +15.',
            'Hence: two integrations, and the couple rides −2 → −1 → the step — the continuity laws of seat 5.1 as degree arithmetic.'],
          answer: 'Two integrations; the couple rides M0<x−a>⁻² in q, M0<x−a>⁻¹ in V, and lands the jump M0<x−a>⁰ in M.' },
      ] },
      { level: 'L4', questions: [
        { q: 'WS5’s bracket moment line is M = −3<x>¹ + 15<x−2>⁰. Evaluate M at x = 3, and read the size of the jump at x = 2 straight off the line.',
          solution: ['Split: the evaluation; the jump read.',
            'Take: at x = 3 both terms are open: −3·3 + 15·1 = −9 + 15 = 6 kN·m.',
            'Take: the jump — just left of 2 the couple term is closed (M = −6), just right it is open (M = +9): the step is 15, the couple itself.',
            'Check: the pin engine seats M(3) = 6 and the jump = 15 (E9’s pinned pair).',
            'Hence: M(3) = 6 kN·m with a jump of 15 kN·m at x = 2 — the couple visible as the step of its own bracket term.'],
          answer: 'M(3) = −9 + 15 = 6 kN·m; the jump at x = 2 is exactly 15 = M0.' },
        { q: 'Evaluate WS6’s moment line at x = 7 — the E10 read — and show the three-term ledger as a signed stack.',
          solution: ['Split: three terms, signed, stacked.',
            'Take: 10.5<x>¹ at 7: 10.5·7 = 73.5.',
            'Take: −10<x−2>¹ at 7: −10·5 = −50.',
            'Take: −1.5<x−4>² at 7: −1.5·9 = −13.5.',
            'Check: 73.5 − 50 − 13.5 = 10 kN·m — the pin engine’s M(7) = 10 exactly (E10).',
            'Hence: M(7) = 10 kN·m — see the bar ledger in the solution figure: one big deposit, two withdrawals, a 10 landing.'],
          answer: 'M(7) = 73.5 − 50 − 13.5 = 10 kN·m.',
          figures: [{ caption: 'The bar ledger for M(7): +73.5, −50 and −13.5 stacking to the 10 kN·m landing (S2).', svg: somQS2() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'The why-brackets essay: what does the one-line form buy over the piecewise road — for the draftsman, for the computer, and for the closures? Ground the essay in WS3’s bill.',
          solution: ['Split: the piecewise bill, the bracket form, the three buyers.',
            'Take: WS3’s piecewise bill — three V stretches and three M formulas, each with its own domain and constant, each a fresh chance to drop a term or misread a boundary.',
            'Take: the bracket form — V = 10.5<x>⁰ − 10<x−2>⁰ − 3<x−4>¹ and M = 10.5<x>¹ − 10<x−2>¹ − 1.5<x−4>²: two lines, every term self-locating at its own station.',
            'Take: the draftsman buys memory — no stretch map to maintain; the computer buys a loop — one evaluation per station, no branch logic; the closures buy themselves — M(8) = 84 − 60 − 24 = 0 is one evaluation, not a derivation.',
            'Check: the lattice — 33 stations, both roads, max |diff| 0.000 on V and M: the compression lost nothing.',
            'Take: and the form COMPOSES — the deflection chapter integrates these same lines for slopes and displacements, which piecewise constants would have made miserable.',
            'Hence: brackets buy one line, one loop and free closures — the form the rest of the book consumes.'],
          answer: 'One line per diagram: memory for the draftsman, a loop for the computer, free closures for the checker — WS3’s three-stretch bill collapses to two bracket lines, lattice-proven equal.' },
        { q: 'The two-errors essay: name the two beginner bracket errors, show what each does to a line’s reads, and prove the closure catches both — with WS2 as the worked case.',
          solution: ['Split: the two errors, their signatures, the catch.',
            'Take: error one, the forgotten switch — evaluating a bracket as open before its station (reading <x−6>⁰ at x = 4 as 1): the line counts loads that have not happened yet, over-counting every read after the phantom switch.',
            'Take: error two, the dropped reaction — a load line built from applied loads alone never seats R_A<x>⁰: the line under-counts by exactly the missing support from the first station onward.',
            'Take: WS2 as the case — the honest line 12<x>¹ − 2<x>² closes M(6) = 72 − 72 = 0; drop the reaction term and the far-end read is −72; false-open a term that is not even there and the reads drift high by its whole value.',
            'Check: the closure table — WS1 36 − 36, WS2 72 − 72, WS3 84 − 60 − 24, WS4 26.6666664 − 40 + 17.3333334 − 4, WS5 −15 + 15: five demanded zeros, any missing term breaks its zero visibly.',
            'Hence: the closure is the two errors’ shared tripwire — evaluate the far end FIRST, and a line that closes is a line the grader trusts.'],
          answer: 'The forgotten switch over-counts, the dropped reaction under-counts, and both break the far-end closure — WS2’s 72 − 72 = 0 is the tripwire in action.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The WS4 bracket synthesis end to end: write the shear and moment lines, then produce the landmark reads V(7), M(3), M(6), M(7) and the closure M(8) — the whole beam in two lines of brackets.',
          solution: ['Split: reactions; the two lines; the five reads; the closures.',
            'Take: reactions — ΣM_A about A: R_B·6 = 8·3 + 2·2·7 = 24 + 28 = 52, so R_B = 8.6666667 kN; R_A = 12 − 8.6666667 = 3.3333333 kN.',
            'Take: the V line — V = 3.3333333<x>⁰ − 8<x−3>⁰ + 8.6666667<x−6>⁰ − 2<x−6>¹ (roller and ramp both switch at 6).',
            'Take: the M line — M = 3.3333333<x>¹ − 8<x−3>¹ + 8.6666667<x−6>¹ − <x−6>² (the ramp’s parabola coefficient 2/2 = 1).',
            'Take: the reads — V(7) = 3.3333333 − 8 + 8.6666667 − 2·1 = 2 kN; M(3) = 10; M(6) = 3.3333333·6 − 8·3 = 20 − 24 = −4 kN·m (overhang terms asleep); M(7) = 23.3333331 − 32 + 8.6666667 − 1 ≈ −1 kN·m — the fraction road lands it exactly: 70/3 − 32 + 26/3 − 1 = 96/3 − 33 = −1.',
            'Check: the closure — M(8) = 26.6666664 − 40 + 17.3333334 − 4 = 0, the free end’s demanded zero; V(8) = 3.3333333 − 8 + 8.6666667 − 4 = 0 likewise.',
            'Check: the pin engine seats V(7) = 2, M(3) = 10, M(6) = −4, M(7) = −1, M(8) = 0 at engine precision (E13).',
            'Hence: two lines of brackets carry WS4 whole — five landmark reads and both closures, no piecewise formula ever fitted.'],
          answer: 'V = 3.3333333<x>⁰ − 8<x−3>⁰ + 8.6666667<x−6>⁰ − 2<x−6>¹ and M = 3.3333333<x>¹ − 8<x−3>¹ + 8.6666667<x−6>¹ − <x−6>²; V(7) = 2, M(3) = 10, M(6) = −4, M(7) = −1, M(8) = 0.' },
      ] },
    ] },
  ],
}


export const chapter5: Chapter = {
  number: 5,
  slug: 'shear-force-and-bending-moment',
  title: 'Shear Force and Bending Moment Diagrams',
  summary:
    'The beam vocabulary (support and load types); internal forces in beams; shear and bending-moment diagrams drawn fluently with the load-shear-moment differential relations; singularity functions as the compact notation; design of prismatic beams for bending introduced — the craft every later structural and machine chapter assumes.',
  status: 'complete',
  lessons: [lessonSom501, lessonSom502, lessonSom503],
  plannedLessons: [],
}
