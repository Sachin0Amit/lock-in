import type { Block, Lesson } from '../../../src/data/library/types'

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
        options: ['M to jump by the force, V continuous', 'V to jump by the force and M to stay continuous', 'both V and M to jump', 'neither diagram to change shape there', 'V to jump and M to jump by the same value'],
        answer: 1,
        explain: 'The jump ledger is the convention\u2019s mechanical core: a point force changes the upward-force sum the instant the cut passes it (V steps by the force — WS1\u2019s 12 kN step), but a force at a station injects no instant rotation, so M stays continuous — its slope merely changes. Couples are the mirror case (V continuous, M jumps); both jumping at once is what no single load does.' },
      { q: 'On WS4, the moment at roller B reads −4 kN·m. The honest cross-check is —',
        options: ['R_B multiplied by the span 6', 'the cantilever read −w·a²/2 with a = 2, w = 2, which also gives −4', 'zero — B is a support, so M must vanish there', '+10 minus the V jump', 'the contraflexure equation solved at B'],
        answer: 1,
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
