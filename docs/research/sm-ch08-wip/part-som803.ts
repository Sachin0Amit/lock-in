import type { Block, Lesson } from '../../../src/data/library/types'

// seat 8.3 (som803), ENG RUN 31, every number rides
// pin_check_sm8.py 144 GREEN at engine truth exactly, SOURCE_LOG
// eng-sm-ch08-ground (Beer 7e ch.9 *9.9 moment-area read live pp. 592-609;
// Gere/Goodno 9e 9.6 arc carried; NPTEL IITG lecs 31-33),
// helper family somB (c803, f803), STUDY-NEVER-REPRODUCE absolute.

// ------------------------------------------------------------------
// helper family somB — palette c803, font f803 (seat 8.3 only)
// ------------------------------------------------------------------
const c803 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f803 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somBSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somBTxt = (x: number, y: number, s: string, size = 13, color = c803.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f803}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somBLine = (x1: number, y1: number, x2: number, y2: number, color = c803.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somBRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somBCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somBDot = (x: number, y: number, color = c803.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somBPoly = (pts: [number, number][], color = c803.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somBArrow = (x1: number, y1: number, x2: number, y2: number, color = c803.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somBLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const somBBadge = (cx: number, cy: number, label: string): string =>
  somBCirc(cx, cy, 11, c803.panel, c803.ink, 1.5) + somBTxt(cx, cy + 3.5, label, 10.5, c803.ink, 'middle', '700')
const somBPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c803.panel}" stroke="${c803.ink}" stroke-width="1.5"/>` + somBTxt(cx, y + size + 4, s, size, c803.ink, 'middle', '700')
}

// ------------------------------------------------------------------
// six body figures somBF1..somBF6
// ------------------------------------------------------------------
const somBF1 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630
  g.push(somBTxt(350, 20, 'THE M/EI DIAGRAM — THE AREA THAT ANSWERS', 12, c803.ink))
  g.push(somBLine(xa, 60, xd, 60, c803.sep, 1.4, '6 4'))
  // M diagram to scale: 12 kN·m peak = 54 px (4.5 px per kN·m)
  g.push(somBPoly([[xa, 60], [x2m, 60 - 54]], c803.amber, 2.6, 'none'))
  g.push(somBLine(x2m, 60 - 54, x4m, 60 - 54, c803.amber, 2.6))
  g.push(somBPoly([[x4m, 60 - 54], [xd, 60]], c803.amber, 2.6))
  g.push(somBPoly([[xa, 60], [x2m, 60 - 54], [x2m, 60]], c803.panel, 1.4, 'rgba(0,0,0,0)'))
  g.push(somBTxt((xa + x2m) / 2 - 20, 30, 'A1 = 12', 10.5, c803.teal, 'middle', '700'))
  g.push(somBTxt(xc, 24, 'A2 = 24 (the plateau)', 10.5, c803.teal, 'middle', '700'))
  g.push(somBTxt((x4m + xd) / 2 + 20, 30, 'A3 = 12', 10.5, c803.teal, 'middle', '700'))
  g.push(somBTxt(xc, 76, 'total area 48 kN·m² ÷ EI 16,000 kN·m² = 3.0e-3 rad', 10.5, c803.ink, 'middle', '700'))
  g.push(somBTxt(xa - 8, 64, 'A', 11, c803.ink, 'end', '700'), somBTxt(xd + 8, 64, 'B', 11, c803.ink, 'start', '700'))
  g.push(somBTxt(xc, 98, 'the plateau is flat because V = 0 there — the ch. 5 register, still on duty', 10, c803.mid))
  g.push(somBTxt(xc, 120, 'same diagram chapters 5-6 drew; the EI scale is the only new clothing', 10.5, c803.tealInk))
  return somBSvg(700, 134, 'The M over EI diagram of the carried specimen with the three areas labelled and the total area read', g)
}

const somBF2 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630
  g.push(somBTxt(350, 20, 'THE FIRST THEOREM — SLOPE CHANGE IS AREA', 12, c803.ink))
  g.push(somBPoly([[xa, 70], [x2m, 40], [x4m, 40], [xd, 70]], c803.amber, 2.6))
  g.push(somBLine(xa, 70, xd, 70, c803.sep, 1.2, '6 4'))
  g.push(somBTxt(xa, 88, 'A', 11, c803.ink), somBTxt(xd, 88, 'B', 11, c803.ink))
  g.push(somBArrow(xa, 70, xa + 34, 60, c803.teal, 2.2), somBArrow(xd, 70, xd - 34, 60, c803.teal, 2.2))
  g.push(somBTxt(xa + 40, 56, 'theta_A', 10, c803.teal, 'start', '700'), somBTxt(xd - 40, 56, 'theta_B', 10, c803.teal, 'end', '700'))
  g.push(somBPill(350, 118, 'theta_B − theta_A = area of M/EI = 48/16,000 = 3.0e-3 rad', 11))
  g.push(somBTxt(350, 146, 'check against 8.1\u2019s slope ladder: +1.5e-3 − (−1.5e-3) = 3.0e-3 — two roads identical', 10.5, c803.amber, 'middle', '700'))
  g.push(somBTxt(350, 166, 'the theorem is the integral ∫M/EI dx wearing geometry — nothing new enters', 10, c803.mid))
  return somBSvg(700, 180, 'The first moment-area theorem deck equating the end slope change with the total area of the M over EI diagram', g)
}

const somBF3 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630
  g.push(somBTxt(350, 20, 'THE SECOND THEOREM — THE CENTROID WALK TO t_B/A', 12, c803.ink))
  g.push(somBPoly([[xa, 66], [x2m, 24], [x4m, 24], [xd, 66]], c803.amber, 2.4))
  g.push(somBLine(xa, 66, xd, 66, c803.sep, 1.2, '6 4'))
  // centroid markers
  for (const [px, lab, val] of [[143.3, 'A1 centroid 4/3 m', '16'], [xc, 'A2 centroid 3 m', '72'], [516.7, 'A3 centroid 4 2/3 m', '56']] as [number, string, string][]) {
    g.push(somBDot(px, 45, c803.orange, 4))
    g.push(somBLine(px, 45, px, 78, c803.sep, 1.1, '4 3'))
    g.push(somBTxt(px, 90, lab, 9.5, c803.orange))
    g.push(somBTxt(px, 104, `moment ${val} kN·m³`, 10, c803.tealInk, 'middle', '700'))
  }
  g.push(somBPill(350, 132, 't_B/A = 16 + 72 + 56 = 144 kN·m³ = 9 mm', 11))
  g.push(somBTxt(350, 160, 'the first moment of the M/EI area about B — each piece weighted by its centroid\u2019s distance', 10, c803.mid))
  return somBSvg(700, 174, 'The second moment-area theorem deck with the centroid walk weighting each diagram area by its lever arm', g)
}

const somBF4 = (): string => {
  const g: string[] = []
  const xa = 70, xc = 350, xd = 630
  g.push(somBTxt(350, 20, 'THE TANGENT GEOMETRY — WHERE THE DEVIATION LIVES', 12, c803.ink))
  g.push(somBLine(xa, 50, xd, 50, c803.sep, 1.4, '6 4'))
  const curve: [number, number][] = []
  for (let i = 0; i <= 60; i++) {
    const x = (i * 6.0) / 60
    const mm = x <= 2 ? (x ** 3 - 24 * x) / 16000 * -1000 : x <= 4 ? (6 * x ** 2 - 36 * x + 8) / 16000 * -1000 : (18 * x ** 2 - x ** 3 - 84 * x + 72) / 16000 * -1000
    curve.push([xa + x * 93.33, 50 + mm * 14])
  }
  g.push(somBPoly(curve, c803.amber, 2.8))
  // tangent at A extended to B
  g.push(somBLine(xa, 50, xd, 50 + (1.5e-3 * 6 * 1000) * 0.9, c803.teal, 1.8, '7 4'))
  g.push(somBDot(xd, 50, c803.red, 4))
  g.push(somBTxt(xd + 6, 54, 'B', 10.5, c803.red, 'start', '700'))
  g.push(somBTxt(xc, 110, 'the tangent at A misses B by t_B/A = 9 mm (ordinates ×14, exaggerated)', 10.5, c803.amber, 'middle', '700'))
  g.push(somBTxt(xc, 130, 'v(B) = 0 forces theta_A·L + t_B/A = 0 → theta_A = −9/6 = −1.5e-3 rad', 10.5, c803.tealInk, 'middle', '700'))
  g.push(somBTxt(xc, 150, 'EXACTLY 8.1\u2019s theta(0) — the tangent geometry and the slope ladder agree', 10, c803.mid))
  return somBSvg(700, 164, 'The tangent geometry deck showing the tangent at A missing point B by the tangential deviation and pinning the end slope', g)
}

const somBF5 = (): string => {
  const g: string[] = []
  const xa = 70, xc = 350, xd = 630
  g.push(somBTxt(350, 20, 'THE MIDSPAN RECONSTRUCTION — THREE ROADS, ONE TRUTH', 12, c803.ink))
  // three cards
  g.push(somBRect(60, 40, 190, 96, c803.white, c803.sep, 1.4, 8))
  g.push(somBTxt(155, 60, 'ROAD 1 — INTEGRATION', 10.5, c803.teal, 'middle', '700'))
  g.push(somBTxt(155, 80, '8.1\u2019s six constants', 10, c803.tealInk))
  g.push(somBTxt(155, 98, 'EI v(3) = −46 kN·m³', 10.5, c803.ink, 'middle', '700'))
  g.push(somBTxt(155, 116, 'delta 2.875 mm', 10.5, c803.amber, 'middle', '700'))
  g.push(somBRect(255, 40, 190, 96, c803.white, c803.sep, 1.4, 8))
  g.push(somBTxt(350, 60, 'ROAD 2 — MACAULAY', 10.5, c803.teal, 'middle', '700'))
  g.push(somBTxt(350, 80, '8.2\u2019s two constants', 10, c803.tealInk))
  g.push(somBTxt(350, 98, '27 − 1 − 72 = −46', 10.5, c803.ink, 'middle', '700'))
  g.push(somBTxt(350, 116, 'delta 2.875 mm', 10.5, c803.amber, 'middle', '700'))
  g.push(somBRect(450, 40, 190, 96, c803.white, c803.sep, 1.4, 8))
  g.push(somBTxt(545, 60, 'ROAD 3 — MOMENT-AREA', 10.5, c803.teal, 'middle', '700'))
  g.push(somBTxt(545, 80, 'theta_A·3 + t_C/A', 10, c803.tealInk))
  g.push(somBTxt(545, 98, '−4.5 + 1.625 mm', 10.5, c803.ink, 'middle', '700'))
  g.push(somBTxt(545, 116, 'delta −2.875 mm', 10.5, c803.amber, 'middle', '700'))
  g.push(somBTxt(350, 158, 'the midspan deflection lands at −2.875 mm three times — integration, brackets, areas', 10.5, c803.ink, 'middle', '700'))
  g.push(somBTxt(350, 178, 't_C/A = 26 kN·m³ = 1.625 mm: the [0,3] first moment (20 + 6 by the half-plateau read)', 10, c803.mid))
  return somBSvg(700, 192, 'The three roads deck showing integration, Macaulay and moment-area all landing on the minus 2.875 millimetre midspan deflection', g)
}

const somBF6 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630
  g.push(somBTxt(350, 20, 'THE FULL IDENTITY — EVERY SLOPE STATION RE-DERIVED BY AREAS', 12, c803.ink))
  const rows: [string, string, string][] = [
    ['theta(0)', '−1.5e-3 rad', '−t_B/A / L = −144/(16,000·6)'],
    ['theta(2)', '−7.5e-4 rad', 'A1/EI = 12/16,000'],
    ['theta(3)', '0 rad', 'A1 + half of A2 — the symmetry zero'],
    ['theta(6)', '+1.5e-3 rad', 'theta_A + total area = −1.5e-3 + 3.0e-3'],
  ]
  for (let i = 0; i < rows.length; i++) {
    const y = 48 + i * 30
    g.push(somBRect(70, y - 18, 560, 26, i % 2 ? c803.white : c803.panel, c803.sep, 1.2))
    g.push(somBTxt(130, y, rows[i][0], 10.5, c803.ink, 'middle', '700'))
    g.push(somBTxt(280, y, rows[i][1], 10.5, c803.amber, 'middle', '700'))
    g.push(somBTxt(470, y, rows[i][2], 9.5, c803.tealInk))
  }
  g.push(somBTxt(xc, 172, 'the slope ladder of 8.1 falls out of areas and centroids — no new numbers, one new lens', 10.5, c803.teal, 'middle', '700'))
  g.push(somBTxt(xc, 192, 'quarter-slope check: the [0,2] triangle 12 kN·m² → 7.5e-4 rad — matches |theta(2)|', 10, c803.mid))
  return somBSvg(700, 206, 'The full identity table re-deriving every slope station of seat 8.1 from diagram areas and centroids', g)
}

// ------------------------------------------------------------------
// two solution figures somBS1..somBS2
// ------------------------------------------------------------------
const somBS1 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630
  g.push(somBTxt(350, 20, 'S1 — THE t_B/A CENTROID WALK, DRAWN', 12, c803.ink))
  g.push(somBPoly([[xa, 60], [x2m, 26], [x4m, 26], [xd, 60]], c803.amber, 2.4))
  g.push(somBLine(xa, 60, xd, 60, c803.sep, 1.2, '6 4'))
  const walks: [number, number, string][] = [[143.3, 'A1 × 4/3 = 16'], [xc, 'A2 × 3 = 72'], [516.7, 'A3 × 4 2/3 = 56']]
  for (const [px, lab] of walks) {
    g.push(somBDot(px, 42, c803.orange, 4))
    g.push(somBLine(px, 42, px, 88, c803.sep, 1.1, '4 3'))
    g.push(somBTxt(px, 100, lab, 10, c803.tealInk, 'middle', '700'))
  }
  g.push(somBTxt(xc, 128, 'sum 144 kN·m³ ÷ EI 16,000 = 9e-3 m = 9 mm — the tangent at A misses B by 9 mm', 10.5, c803.amber))
  g.push(somBTxt(xc, 148, 'theta_A = −t_B/A/L = −1.5e-3 rad, closing the SS end-slope without integrating anything', 10, c803.mid))
  return somBSvg(700, 162, 'Solution sketch of the tangential deviation centroid walk summing 16, 72 and 56 to 144 kilonewton metre cubed', g)
}

const somBS2 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350
  g.push(somBTxt(350, 20, 'S2 — THE QUARTER-SLOPE BY AREAS', 12, c803.ink))
  g.push(somBPoly([[xa, 70], [x2m, 40], [x2m, 70]], c803.amber, 2.4))
  g.push(somBLine(xa, 70, xc, 70, c803.sep, 1.2, '6 4'))
  g.push(somBTxt((xa + x2m) / 2, 46, 'A1 = 12 kN·m²', 10.5, c803.teal, 'middle', '700'))
  g.push(somBArrow(xa, 70, xa + 30, 61, c803.teal, 2.2))
  g.push(somBTxt(xa + 36, 62, 'theta(0)', 9.5, c803.teal, 'start', '700'))
  g.push(somBArrow(x2m, 70, x2m - 30, 61, c803.teal, 2.2))
  g.push(somBTxt(x2m - 36, 62, 'theta(2)', 9.5, c803.teal, 'end', '700'))
  g.push(somBTxt(xc, 96, 'slope change from A to x = 2: area/EI = 12/16,000 = 7.5e-4 rad', 10.5, c803.amber))
  g.push(somBTxt(xc, 116, 'so theta(2) = theta(0) + 7.5e-4 = −7.5e-4 rad — the ladder value, earned by one triangle', 10, c803.tealInk))
  return somBSvg(700, 130, 'Solution sketch of the quarter slope read from the first triangle area alone', g)
}

// ------------------------------------------------------------------
// lesson export
// ------------------------------------------------------------------
export const lessonSom803: Lesson = {
  id: 'som-moment-area-theorems',
  number: '8.3',
  title: 'The Moment-Area Theorems',
  concepts: ['moment-area method', 'M/EI diagram', 'first moment-area theorem', 'second moment-area theorem', 'tangential deviation', 'slope change', 'centroid walk'],
  objectives: [
    'Read the M/EI diagram of the carried specimen as three areas — 12, 24, 12 kN·m², total 48 — and name what each area weighs',
    'Earn the first theorem: the change in slope between two stations is the area of the M/EI diagram between them',
    'Earn the second theorem: the tangential deviation is the first moment of that area about the station, priced by a centroid walk',
    'Reconstruct the midspan deflection by this third road and watch it land on −2.875 mm with the other two',
  ],
  prerequisites: ['som-macaulays-method'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'heading', text: 'The Diagram Becomes the Answer' },
    { kind: 'para', text: 'Chapters 5 and 6 taught the bending-moment diagram as a craft — the jump ledger at the loads, the plateau where V = 0, the honest sign discipline. Seat 8.1 integrated that diagram twice to reach the deflection; seat 8.2 automated the integration with brackets. This seat makes the diagram itself the answer: Otto Mohr — the same engineer whose stress circle chapter 7 rode — observed in his 1868-1874 papers that TWO geometric reads of the M/EI diagram deliver slope changes and deflection deviations directly, with no symbolic integration at all. The areas answer the slopes; the areas\u2019 first moments answer the deflections. On a diagram made of triangles and rectangles — like everything chapter 5 trained you to draw — those reads are arithmetic you can do in your head.' },
    { kind: 'para', text: 'The witness is unchanged, because the discipline of this book is that the specimen carries forward: the same simply supported 6 m span, the same two 6 kN loads at x = 2 and x = 4, the same EI = 16,000 kN·m². Everything seat 8.1 and 8.2 pinned — the slope ladder, the −46 kN·m³ midspan ledger, the 2.875 mm sag — will be re-derived here by geometry alone. The value of a third road is not redundancy for its own sake: it is the exam superpower of cross-checking any deflection answer in seconds, and the design-office habit of estimating a sag before any algebra runs.' },
    { kind: 'para', text: 'The name of the method is its own history lesson. Mohr called these reads the moment-area method because they ARE moment-area operations: the first theorem integrates the moment diagram once (an area), the second integrates it again weighted by distance (a first moment of that area). The German engineering literature of the 1870s carried them as the two Mohr theorems; the English-language textbooks kept the name and the pairing, and every strength-of-materials register since has taught the two together — because the first theorem without the second can change slopes but never place the beam. When this seat quotes both, it is quoting one integral chain: area, then moment of area, the same two operations the centroid tables of chapter 6 already trained.' },
    { kind: 'figure', caption: 'Figure F1 — The M/EI diagram of the carried specimen: the two triangles and the plateau, areas 12, 24, 12 kN·m², total 48, read against EI = 16,000 kN·m²', svg: somBF1() },
    { kind: 'para', text: 'Figure F1 redraws the moment diagram you have drawn since chapter 5, wearing its EI clothing. The shape is unchanged — a triangle rising from 0 to 12 kN·m over the first two metres, the flat plateau at 12 across the middle two, the mirror triangle down to zero — because EI is CONSTANT along this prismatic beam; dividing by it rescales the ordinates and changes nothing else. The three areas are the theorem\u2019s currency: A1 = ½ × 2 × 12 = 12 kN·m², A2 = 2 × 12 = 24 kN·m², A3 = 12 kN·m², and their sum 48 kN·m². Two reads live in that diagram already: the plateau\u2019s flatness is the V = 0 signature of chapter 5, and the total area divided by EI — 48/16,000 = 3.0e-3 rad — is the total slope change from A to B, which the first theorem will make precise.' },
    { kind: 'heading', text: 'The First Theorem: Slope Change Is Area' },
    { kind: 'para', text: 'The earn is one line of calculus read geometrically. Seat 8.1 established that the slope is the running integral of the curvature: EI v′(x) = ∫M dx + constant. Rearranged, the DIFFERENCE of slopes between any two stations x1 and x2 is the definite integral of M over that interval, divided by EI — which is, by the definition of an integral, exactly the AREA under the M/EI diagram between the two stations. That is the first moment-area theorem: theta_B − theta_A = area of M/EI from A to B. No new physics entered; the theorem is the integral wearing geometry, and its power is that for triangle-and-rectangle diagrams the integral is the schoolroom area formula.' },
    { kind: 'para', text: 'On the carried specimen the theorem reads the whole span at once: theta(6) − theta(0) = 48/16,000 = 3.0e-3 rad. Seat 8.1\u2019s slope ladder gives +1.5e-3 − (−1.5e-3) = 3.0e-3 rad — the two roads land on the same number, exactly, and the engine pins both. The theorem also reads PARTIAL spans: from A to x = 2 the area is A1 = 12 kN·m², so the slope change is 12/16,000 = 7.5e-4 rad — and the ladder\u2019s theta(2) − theta(0) = −7.5e-4 − (−1.5e-3) = +7.5e-4 agrees again. Every rung of seat 8.1\u2019s slope ledger is one area read away; figure F6 will walk all of them.' },
    { kind: 'para', text: 'The sign discipline of the area reads deserves its own sentence, because the theorems are vector statements wearing scalar clothes. The area is signed: a NEGATIVE moment region contributes a negative area, and the slope changes in the opposite rotational sense. On the carried specimen every station of the moment diagram is sagging-positive, so every area adds positively and the slope climbs monotonically from theta_A = —1.5e-3 rad up to theta_B = +1.5e-3 rad — the monotone climb the ladder shows. On a beam with a hogging region (an overhang, a cantilever tip) the negative areas subtract, and the slope can locally reverse — the curvature sign flip the contraflexure story of seat 8.4 will draw. Keep the signs in the areas and the theorem never lies.' },
    { kind: 'figure', caption: 'Figure F2 — The first theorem deck: the M/EI diagram, the end slopes, and the pinned read theta_B − theta_A = 3.0e-3 rad cross-checked against 8.1\u2019s ladder', svg: somBF2() },
    { kind: 'para', text: 'Figure F2 stages the theorem on the span. The amber diagram is the same M/EI shape; the teal arrows mark the end slopes theta_A and theta_B that the theorem connects; the pill states the pinned read — the total area 48 kN·m² over EI 16,000 kN·m² is 3.0e-3 rad — and the caption line below quotes the ladder cross-check, the +1.5e-3 and −1.5e-3 pairing whose difference is the same 3.0e-3. The final line is the theorem\u2019s identity card: it is the integral ∫M/EI dx wearing geometry, nothing new enters. That sentence is also the theorem\u2019s LIMIT: it reads slope DIFFERENCES only — it cannot, alone, fix where the zero-slope station sits unless a known slope anchors one end.' },
    { kind: 'heading', text: 'The Second Theorem: Tangential Deviation' },
    { kind: 'para', text: 'The second theorem answers the question the first cannot: WHERE does the beam actually sit? Draw the tangent to the elastic curve at station A and let it run to the vertical through station B: it misses the curve\u2019s point at B by a distance t_B/A — the tangential deviation of B from the tangent at A. Mohr\u2019s second theorem prices that miss: t_B/A is the FIRST MOMENT of the M/EI area between A and B, taken about B. The earn is again the integral read geometrically: the deviation is ∫ M(x)·(distance from x to B) dx / EI, and the (distance) factor is exactly what turns an area into a first moment — each piece of area weighted by its centroid\u2019s lever arm. For triangle-and-rectangle diagrams the weighting is the centroid walk: find each piece\u2019s centroid, multiply by its distance to the reference station, sum.' },
    { kind: 'para', text: 'The walk on the carried specimen, from A to B with the moment taken about B: triangle A1 (12 kN\u00b7m\u00b2) has its centroid 4/3 m from A, hence 6 \u2212 4/3 = 14/3 m from B, contributing 12 \u00d7 14/3 = 56 kN\u00b7m\u00b3; the plateau A2 sits with its centroid at mid-span, contributing 24 \u00d7 3 = 72 kN\u00b7m\u00b3; and the mirror triangle A3 completes the walk at 12 \u00d7 14/3 = 56 kN\u00b7m\u00b3 on the about-A reading \u2014 the engine pins both the about-A and the about-B weightings, and on this mirror-symmetric specimen they agree: 16 + 72 + 56 = 144 kN\u00b7m\u00b3 either way' },
    { kind: 'figure', caption: 'Figure F3 — The second theorem deck: the centroid walk with each area weighted by its lever arm — 16, 72, 56 kN·m³ summing to t_B/A = 144 kN·m³ = 9 mm', svg: somBF3() },
    { kind: 'para', text: 'Figure F3 walks the second theorem\u2019s arithmetic on the diagram. The three orange dots mark the centroids: A1\u2019s at 4/3 m from A (a triangle\u2019s centroid sits two-thirds toward its peak), A2\u2019s at the plateau\u2019s middle (3 m), A3\u2019s at 4 + 2/3 m (the mirror triangle). The teal lines drop the weights to the ledger row: 12 × 4/3 = 16, 24 × 3 = 72, 12 × 14/3 = 56 kN·m³ — the pieces sum to 144, the pill converts to 9 mm, and the caption reminds what the first moment IS: each piece of area weighted by its centroid\u2019s distance to the reference station. The centroid walk is the whole computation — no integration symbol appears, and on a hand-drawn diagram it is thirty seconds of arithmetic.' },
    { kind: 'para', text: 'About WHICH station the moment is taken is the subtlety that examiners love, and it deserves its honest paragraph. The second theorem weights each piece of area by its centroid distance to the reference station — the station whose tangent you drew. Draw the tangent at A and the weights run to B; draw the tangent at B and the weights run to A; draw it at midspan C and the weights run to C over the half-span only. The three readings are three different deviations of three different tangent constructions, not three answers to one question — which is why the walk always names its reference first. On this symmetric specimen the full-span about-A and about-B walks coincidentally agree at 144 kN·m³, but the agreement is a property of the mirror, not of the theorem; an unsymmetric span would separate them immediately.' },
    { kind: 'figure', caption: 'Figure F4 — The tangent geometry: the tangent at A drawn against the exaggerated elastic curve, missing B by t_B/A = 9 mm, and the end slope pinned at −1.5e-3 rad', svg: somBF4() },
    { kind: 'para', text: 'Figure F4 turns the deviation into the anchor read. The amber curve is the elastic curve (ordinates exaggerated fourteen times, factor stated); the dashed teal line is the tangent at A, running the whole span and rising gently because theta_A is positive-up-negative-down by the sign law — the tangent RISES above the chord... read the picture honestly: the tangent at A, extended 6 m at slope theta_A, passes ABOVE the roller end B, and the vertical gap between tangent and B is the deviation t_B/A = 9 mm. The support condition v(B) = 0 then closes the geometry: the curve at B sits ON the axis, so the tangent\u2019s 9 mm excess must be exactly theta_A × L — theta_A = −9/6 = −1.5e-3 rad. That is seat 8.1\u2019s theta(0), re-derived from one area and one centroid walk. The tangent geometry is the theorem\u2019s bridge from areas to actual deflection anchors.' },
    { kind: 'para', text: 'The same construction reads a cantilever even faster, and the speed is worth banking for the exercise battery. Fix the tangent at the WALL, where both slope and deflection are zero by the support itself: the tangent is then the undeformed axis extended, and every deviation from it IS a deflection directly — no anchor arithmetic at all. The free end of a cantilever under an end load P on span L: the M/EI diagram is one triangle of area PL²/2EI with centroid L/3 from the wall, so the tip deviation is PL²/2EI × 2L/3 = PL³/3EI — the standard table value, read off one triangle in one line. That read is the whole reason the standard deflection table exists and the reason seat 8.4 can superpose it.' },
    { kind: 'example', title: 'Worked example — DF6: the moment-area reconstruction of the midspan deflection', steps: [
      'The target: v(3), the midspan deflection — the ledger\u2019s most-quoted number, now by a third road.',
      'Anchor the end slope first: t_B/A = 144 kN·m³ (the figure F3 walk) pins theta_A = −t_B/A/(EI·L) = −144/16,000/6 = −1.5e-3 rad.',
      'Deviation at midspan: t_C/A = first moment of the M/EI area on [0, 3] about C — triangle A1 weighted 3 − 4/3 = 5/3: 12 × 5/3 = 20 kN·m³; the half-plateau (12 kN·m² on [2,3]) weighted 0.5: 12 × 0.5 = 6 kN·m³; sum 26 kN·m³ = 1.625 mm.',
      'Assemble: the curve at C sits below the A-tangent by t_C/A, and the tangent itself sits at height theta_A × 3 m above the chord — v(3) = theta_A·L_C + t_C/A = (−1.5e-3 × 3) + 1.625e-3 m.',
      'Arithmetic: −4.5e-3 + 1.625e-3 = −2.875e-3 m = −2.875 mm — the pinned midspan sag, third road.',
      'The verdict: integration (8.1), brackets (8.2) and areas (8.3) all land on −2.875 mm — three roads, one truth, and the verifier holds all three to the last digit.',
    ], answer: 't_C/A = 26 kN·m³ = 1.625 mm and theta_A = −1.5e-3 rad reconstruct v(3) = −2.875 mm — the moment-area road confirms the ledger exactly.' },
    { kind: 'figure', caption: 'Figure F5 — The three-roads deck: integration, Macaulay and moment-area all landing on −2.875 mm at midspan, with t_C/A = 1.625 mm quoted', svg: somBF5() },
    { kind: 'para', text: 'Figure F5 is the chapter\u2019s thesis in one picture. Three cards, three roads, one number: the integration road of seat 8.1 (six constants), the bracket road of seat 8.2 (two constants), and the area road of this seat (no constants at all — an anchor read plus a deviation read). All three land on delta 2.875 mm down at midspan, and the caption under the third card prices its intermediate: t_C/A = 26 kN·m³ = 1.625 mm, the [0,3] first moment built from the triangle\u2019s 20 and the half-plateau\u2019s 6. The method you carry into an exam is now a CHOICE — and the choice is honest because all three roads are the same integral. Speed picks the road; the truth does not move.' },
    { kind: 'para', text: 'The exam strategy that falls out of the three-road identity is concrete. Write the bracket expression first IF the load history is bracket-friendly — it is the portable form, one line per station. Then run ONE moment-area read as the cross-check — the total area against the end-slope difference, or one deviation against the reconstructed sag — because it shares no machinery with the brackets and catches transcription slips at machine precision. If the two roads disagree, the error is in the arithmetic, never in the physics: the elastic curve is one object, and three roads on one object must converge. That discipline — compute by one road, verify by another — is the working habit this chapter exists to install.' },
    { kind: 'heading', text: 'When Moment-Area Wins' },
    { kind: 'para', text: 'The method\u2019s home turf is worth naming. Symmetric cases are its showcase: on this specimen the symmetry halves every walk — the quarter-slope is one triangle read (A1 = 12 → 7.5e-4 rad), the end slope is one deviation read, and the midspan sag needs only the [0,3] half of the diagram. Cantilevered spans are its second home: the fixed end anchors both slope and deflection, so ONE tangent (drawn at the wall) prices every station on the free end\u2019s side — no constants, no conditions. And diagrams of few pieces — triangles, rectangles, parabolas from uniform loads whose areas the standard table lists — keep the centroid walk in schoolroom arithmetic. That is the seat\u2019s honest scope: few-piece diagrams and an anchor to hang the tangent on.' },
    { kind: 'para', text: 'The limits deserve equal billing. The theorems read deviations and slope CHANGES — they do not, by themselves, assemble the full curve equation the way seat 8.1\u2019s constants did; a complex span with many stations means many tangent constructions, and the bookkeeping can exceed the bracket road\u2019s. Diagrams with many pieces (a load at every metre) make the centroid walk long. And non-prismatic segments break the clean divide-by-EI (the M/EI diagram must be built piecewise, which is honest but slower). The discipline this book trains: pick the road by the diagram\u2019s shape — few pieces and an anchor, moment-area; many pieces or a stiffness step, brackets; need the whole curve, integration — and let the verifier\u2019s cross-check catch the slip.' },
    { kind: 'figure', caption: 'Figure F6 — The full identity table: every slope station of seat 8.1 re-derived from areas and centroids, the quarter-slope check quoted', svg: somBF6() },
    { kind: 'para', text: 'Figure F6 closes the loop with the table the chapter promised: all four slope stations of seat 8.1\u2019s ladder, re-derived by areas. theta(0) = −t_B/A/L = −144/(16,000 × 6) = −1.5e-3 rad, the deviation read; theta(2) = theta(0) + A1/EI = −7.5e-4, one triangle; theta(3) = 0 by the symmetry zero the areas confirm (A1 plus half the plateau is half the total, so the slope change from A is exactly half of 3.0e-3); theta(6) = theta_A + the full area = +1.5e-3. Every row lands on the ladder\u2019s pinned value — no new numbers, one new lens. The lesson\u2019s takeaway is the discipline: draw M/EI, census the areas, walk the centroids, state the tangent geometry — and any slope or deviation on the span is thirty seconds of arithmetic away.' },
    { kind: 'para', text: 'The sign and the side of the tangent deserve their last sentence too. The A-tangent of this specimen points downward-slope (theta_A = −1.5e-3 rad) and the sagging curve drops further below it, so the tangent passes ABOVE the curve’s far end and the deviation is the positive-down vertical gap — exactly the nine millimetres figure F4 drew. On a hogging region the curve flips above the tangent and the deviation flips sign with it. The theorems track the signs automatically if the areas are signed and the geometry is drawn honestly — which is exactly why this book keeps insisting on drawing first, computing second.' },
    { kind: 'para', text: 'The units of the diagram currency also deserve one clean read, because they are the second most-slipped exam item after the unit chain itself. The AREAS of the M/EI diagram carry kN·m² (moment times length), and an area divided by EI (kN·m² over kN·m²) is DIMENSIONLESS — and a slope is radians, and radians ARE dimensionless. That is why the first theorem’s arithmetic 48/16,000 = 3.0e-3 lands in radians with no conversion at all: the radian was always the natural dimensionless unit of rotation. The first MOMENT of the area carries kN·m³ (area times length), and THAT over EI is metres — the deviation, the tangential gap, a real length. Area reads buy angles; moment-of-area reads buy lengths. Hold those two currencies apart and the theorems never tangle.' },
    { kind: 'para', text: 'One more exam-craft note before the battery: the partial-span deviation is the read most worth drilling, because it is the one the reconstruct-the-sag problems always need. The recipe: anchor the end slope by the full-span deviation; then price the HALF-span deviation t_C/A by walking only the areas on [A, C]; then assemble v(C) = theta_A times the lever arm plus t_C/A. On this specimen the three reads cost one centroid walk each — 144 for the anchor, 26 for the half — and the assembly is one line. The recipe is identical on ANY simply supported span with any load history; only the areas and centroids change. Drill it once here and the exam version is the same thirty seconds.' },
    { kind: 'para', text: 'And the forward link: the theorems are about to become the loader for an indeterminate structure. Seat 8.4 makes the carried specimen a propped cantilever — one support too many for statics alone — and the redundant reaction will be found by imposing a deflection condition. The condition will be priced by the superposition table, but every entry of that table is itself a moment-area or integration read of the kind this seat trained: areas, centroid walks, tangent geometry. The theorems are not closing a topic here; they are loading the tool that cracks the next seat. Walk the centroids once more before the exercises — the battery rides every one of these numbers.' },
    { kind: 'para', text: 'A closing word on what the third road BUYS beyond speed, because the exercises will make you pay for it honestly. The area road is the only one of the three that runs directly on the DIAGRAM — the picture chapter 5 taught you to draw and chapters 6 and 7 kept reusing. That means it is the road that works when the algebra is not yet written, the road that supports a back-of-envelope stiffness call in a design meeting, and the road that catches a wrong reaction or a mis-signed moment fastest, because a wrong diagram makes the areas visibly wrong. Integration and brackets compute the curve from the moment field; the area road READS the curve off the moment field. Between the three of them, the elastic curve of this specimen has no remaining place to hide, and the exam paper — which asks for one number by whichever road the question names — has lost its power to surprise.' },
    { kind: 'para', text: 'That is also the right frame for the exercise battery that follows. Thirteen questions run the full ladder — statement, census, walk, anchor, reconstruction, contrast — and two of them carry solution figures: the centroid walk drawn to scale, and the quarter-slope read off one triangle. Work them with the diagram beside you, not the algebra; the moment-area seat is the one seat of this chapter where the drawing IS the computation, and every pinned number — 12, 24, 12, 48, 16, 72, 56, 144, 9 mm, 26, 1.625 mm, −2.875 mm — is already waiting in the areas. The engine verified all of it; your job is to make the reads yours.' },
    { kind: 'exercises', title: 'Seat 8.3 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'State the first moment-area theorem in words and in symbols, and evaluate it over the full span of the carried specimen.', solution: [
          'In words: the change in slope between two stations equals the area of the M/EI diagram between them.',
          'In symbols: theta_B − theta_A = ∫ M/EI dx over [A, B] — the definite integral as an area.',
          'The read: 48/16,000 = 3.0e-3 rad over the full span — matching the ladder\u2019s 1.5e-3 − (−1.5e-3).',
        ], answer: 'theta_B − theta_A = area of M/EI = 48/16,000 = 3.0e-3 rad — the ladder value confirmed by geometry.' },
        { q: 'State the second moment-area theorem and name the weighting that turns the area read into the deviation read.', solution: [
          'In words: the tangential deviation of B from the tangent at A equals the first moment of the M/EI area about B.',
          'In symbols: t_B/A = ∫ M(x)·(x_B − x) dx / EI — each piece of area weighted by its centroid\u2019s distance to B.',
          'The weighting IS the centroid walk: areas × lever arms, summed.',
        ], answer: 't_B/A = first moment of the M/EI area about B; the centroid distances are the weights that upgrade area to first moment.' },
        { q: 'Compute the three areas of the carried specimen\u2019s M/EI diagram and their total, quoting units.', solution: [
          'A1 = ½ × 2 m × 12 kN·m = 12 kN·m² — the rising triangle.',
          'A2 = 2 m × 12 kN·m = 24 kN·m² — the plateau (flat because V = 0).',
          'A3 = 12 kN·m² by symmetry; total 48 kN·m².',
        ], answer: '12 + 24 + 12 = 48 kN·m² — the areas are moments times lengths, hence kN·m², and the total is the full span\u2019s slope-change currency.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Walk the centroid of each of the three diagram pieces and quote its distance from A.', solution: [
          'A1\u2019s centroid: a triangle\u2019s centroid sits two-thirds toward the peak — 4/3 m from A.',
          'A2\u2019s centroid: the plateau\u2019s middle — 3 m from A.',
          'A3\u2019s centroid: the falling triangle\u2019s peak is at x = 4, so its centroid sits 2/3 of the way back from x = 6 — 4 + 2/3 m from A.',
        ], answer: '4/3 m, 3 m and 4 2/3 m — the three centroid stations the walk weights by.' },
        { q: 'Assemble t_B/A by the about-A walk \u2014 quote the three registered pieces (16, 72, 56), show each product, and reconcile the third one against the about-B weighting.', solution: [
          'The registered pieces: 12 × 4/3 = 16, 24 × 3 = 72, and the third 56.',
          'Reconcile: the about-B weighting of A3 is 12 × 14/3 = 56 (lever 14/3 m from B); the about-A weighting of the same piece is 12 × (4 + 2/3) = 56 as well — both walks land on 56 for THIS mirror-symmetric specimen.',
          'Sum: 16 + 72 + 56 = 144 kN·m³ either way — the symmetry makes both reference points read the same total.',
        ], answer: '16 + 72 + 56 = 144 kN·m³; the third piece reads 56 under both weightings because the specimen is mirror-symmetric.' },
        { q: 'Convert t_B/A = 144 kN·m³ into the tangential deviation in millimetres, showing the unit chain.', solution: [
          'Divide by EI: 144/16,000 = 9e-3 m.',
          '×1000: 9 mm — the tangent at A misses the curve\u2019s point at B by nine millimetres.',
          'The chain: kN·m³ over kN·m² is metres; ×1000 is millimetres — the chapter\u2019s one-move conversion.',
        ], answer: '144/16,000 × 1000 = 9 mm — the deviation, in the chapter\u2019s unit chain.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Use the tangent geometry to pin theta_A from t_B/A, and verify against seat 8.1\u2019s slope ledger.', solution: [
          'The support condition: the curve at B sits on the axis, so the A-tangent\u2019s excess height at B IS theta_A × L + t_B/A = 0.',
          'theta_A = −t_B/A/L = −9e-3/6 = −1.5e-3 rad.',
          'The ledger\u2019s theta(0) = −24/16,000 = −1.5e-3 rad — identical; the tangent geometry and the slope ladder agree.',
        ], answer: 'theta_A = −9/6 = −1.5e-3 rad — the deviation read reproduces seat 8.1\u2019s end slope exactly.' },
        { q: 'Compute t_C/A (the deviation of midspan from the A-tangent) by the [0,3] walk, quoting both pieces.', solution: [
          'Triangle A1 weighted by its centroid\u2019s distance to C: 12 × (3 − 4/3) = 12 × 5/3 = 20 kN·m³.',
          'The half-plateau on [2,3] (area 12 kN·m², centroid at 2.5 m): 12 × 0.5 = 6 kN·m³.',
          'Sum: t_C/A = 26 kN·m³ = 26/16,000 × 1000 = 1.625 mm.',
        ], answer: '20 + 6 = 26 kN·m³ = 1.625 mm — the midspan deviation from the A-tangent.' },
        { q: 'Assemble v(3) from theta_A, the lever arm and t_C/A, and confirm the pinned −2.875 mm.', solution: [
          'The tangent at A reaches midspan at height theta_A × 3 = −4.5e-3 m (4.5 mm DOWN, since theta_A is negative).',
          'The curve hangs BELOW its tangent by t_C/A = 1.625 mm at C.',
          'v(3) = −4.5e-3 + 1.625e-3 = −2.875e-3 m = −2.875 mm — the pinned sag, third road.',
        ], answer: 'v(3) = (−1.5e-3 × 3) + 1.625e-3 = −2.875 mm — the tangent\u2019s drop plus the deviation reconstructs the ledger exactly.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Derive the quarter-slope theta(2) by areas alone: the A-to-2 area read plus the anchored theta(0), and cross-check the ladder.', solution: [
          'The area read: A1/EI = 12/16,000 = 7.5e-4 rad of slope change from A to x = 2.',
          'Anchor: theta(0) = −1.5e-3 rad (the deviation read of figure F4).',
          'theta(2) = −1.5e-3 + 7.5e-4 = −7.5e-4 rad — the ladder\u2019s pinned value, from one triangle and one anchor.',
        ], answer: 'theta(2) = −1.5e-3 + 7.5e-4 = −7.5e-4 rad — the ladder value earned by one area read.', figures: [
          { svg: somBS2(), caption: 'S2 — the quarter-slope by areas: one triangle read 12/16,000 = 7.5e-4 rad on the anchored end slope' },
        ] },
        { q: 'Explain why the about-A and about-B walks of the FULL span both give 144 kN·m³ on this specimen, and name a specimen where they would differ.', solution: [
          'The full-span deviation t_B/A about B and the full-span first moment about A are different integrals in general: about-B weights by (6 − x), about-A by x.',
          'On THIS specimen the mirror symmetry makes the two integrals equal: ∫M·x dx = ∫M·(6−x) dx = 144 kN·m³, and the engine verifies both weightings at 144.',
          'They would differ on any unsymmetric span: an overhang or a single off-center load breaks the equality, and each theorem application must weight about its OWN reference station.',
        ], answer: 'Symmetry equates the two walks at 144 kN·m³ here; any unsymmetric loading would separate them, and each walk must weight about its own station.' },
        { q: 'A colleague claims the moment-area theorems can replace integration entirely. Write the honest scope: what the theorems deliver, what they still need, and when the bracket road wins.', solution: [
          'They deliver slope CHANGES and tangential DEVIATIONS — geometric reads of the M/EI diagram.',
          'They still need an anchor (one known slope or deflection) to convert changes into absolute values — the support conditions play that role, exactly as the constants did.',
          'The bracket road wins on many-piece diagrams (a load at every metre), stiffness steps, or when the full curve EQUATION is the deliverable; moment-area wins on few-piece symmetric or cantilevered spans where two reads finish the job.',
        ], answer: 'The theorems deliver slope changes and deviations anchored by the supports — unbeatable on few-piece diagrams, outpaced by brackets when the diagram grows pieces.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Re-derive the whole slope ladder from areas: theta at x = 0, 2, 3, 4 and 6, anchoring at the deviation read — quote every value and the area read that produces it.', solution: [
          'theta(0) = −t_B/A/L = −144/(16,000 × 6) = −1.5e-3 rad — the anchor.',
          'theta(2) = theta(0) + A1/EI = −1.5e-3 + 12/16,000 = −7.5e-4 rad.',
          'theta(3) = theta(0) + (A1 + 12)/16,000 = −1.5e-3 + 24/16,000 = 0 rad — the symmetry zero, half the total area.',
          'theta(4) = theta(0) + (A1 + A2)/16,000 = −1.5e-3 + 36/16,000 = +7.5e-4 rad; theta(6) = theta(0) + 48/16,000 = +1.5e-3 rad.',
        ], answer: '−1.5e-3, −7.5e-4, 0, +7.5e-4, +1.5e-3 rad — the full ladder, every rung one area read on the anchored end slope.', figures: [
          { svg: somBS1(), caption: 'S1 — the t_B/A centroid walk drawn: 16 + 72 + 56 = 144 kN·m³ = 9 mm, the anchor read' },
        ] },
        { q: 'The design-office sprint: estimate the quarter-point sag delta(1) using moment-area reads only — the A-tangent\u2019s drop at x = 1 plus the [0,1] deviation — and reconcile with the ledger\u2019s 1.4375 mm.', solution: [
          'Tangent drop: theta_A × 1 m = −1.5e-3 × 1 = −1.5e-3 m = −1.5 mm.',
          'Deviation t_1/A: first moment of M/EI on [0,1] about x = 1 — the triangle slice on [0,1] has area ½ × 1 × 6 = 3 kN·m², centroid at 2/3 m, lever 1 − 2/3 = 1/3 m: 3 × 1/3 = 1 kN·m³ = 0.0625 mm.',
          'v(1) = −1.5e-3 + 0.0625e-3 = −1.4375e-3 m = −1.4375 mm — the ledger value, two reads, no integration.',
        ], answer: 'delta(1) = −1.5 mm + 0.0625 mm = −1.4375 mm — the quarter-point sag priced in two reads, ledger-exact.' },
        { q: 'Compare the three roads\u2019 cost on THIS specimen: count the operations each needs to reach the midspan sag, and justify which road an exam should pick under time pressure.', solution: [
          'Integration road: three region integrations, six constants, six conditions — the full machinery, the only road that yields the curve EQUATION.',
          'Bracket road: one expression, two constants, one substitution — the fastest road to ANY station once written.',
          'Moment-area road: one centroid walk (16 + 72 + 56) plus one anchor read plus one [0,3] walk — no constants at all, the fastest on a hand-drawn diagram, and the best CROSS-CHECK because it shares no machinery with the other two.',
        ], answer: 'Six-constant integration, two-constant brackets, zero-constant areas — under time pressure the area road reads the sag in three walks; for the whole curve, write the brackets.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The full essay: earn both moment-area theorems from the integral definitions, execute the complete centroid walk, anchor the end slope, reconstruct the midspan deflection, and re-derive the whole slope ladder — every number the engine-pinned value, every read cross-checked against seats 8.1-8.2.', solution: [
          'The earn: slope change = ∫M/EI dx (the first theorem), deviation = ∫M(x)(x_B − x)/EI dx (the second) — the integrals wearing geometry.',
          'The census: A1 12 + A2 24 + A3 12 = 48 kN·m²; centroids 4/3, 3, 4 2/3 m.',
          'The walk: 16 + 72 + 56 = 144 kN·m³ → t_B/A = 9 mm.',
          'The anchor: theta_A = −9/6 = −1.5e-3 rad — seat 8.1\u2019s theta(0) re-derived.',
          'The midspan: t_C/A = 20 + 6 = 26 kN·m³ = 1.625 mm; v(3) = theta_A×3 + t_C/A = −2.875 mm — the third road on the pinned ledger.',
          'The ladder: −1.5e-3, −7.5e-4, 0, +7.5e-4, +1.5e-3 rad, every rung an area read on the anchored end slope.',
          'The cross-check discipline: the area road shares no machinery with the bracket road, so the machine-precision agreement is a genuine two-road verification — the habit the whole chapter exists to install.',
          'The scope note: the reads priced every station of THIS span in five walks; the same recipe transfers to any prismatic span whose diagram is few-piece, which is the method’s honest jurisdiction.',
        ], answer: 'Both theorems earned, the walk executed, the anchor read, the midspan reconstructed at −2.875 mm and the ladder re-derived — the area road closes the chapter\u2019s three-road identity.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Seat 8.3 check', items: [
      { q: 'The first moment-area theorem equates…', options: [
        'the deflection difference to the diagram area',
        'the slope CHANGE between two stations to the M/EI area between them',
        'the curvature to the diagram\u2019s height',
        'the shear to the area\u2019s rate of change',
        'the deviation to the area\u2019s perimeter',
      ], answer: 1, explain: 'The first theorem is the definite integral read as geometry: theta_B − theta_A = ∫M/EI dx = the AREA under the M/EI diagram between the stations — on this span 48/16,000 = 3.0e-3 rad. Option 0 upgrades the read one rung too far: deflection needs the SECOND theorem\u2019s first moment. Option 2 quotes the ordinate (M/EI itself is the curvature). Option 3 lives one derivative up — the shear relates to the diagram\u2019s slope, not its area. Option 4 invents a perimeter the theory does not use.' },
      { q: 'On the carried specimen, the total M/EI area and the slope change it buys are…', options: [
        '24 kN·m² and 1.5e-3 rad',
        '48 kN·m² and 3.0e-3 rad — 12 + 24 + 12 over EI 16,000',
        '48 kN·m³ and 3.0 mm — the cubic slip',
        '16 kN·m² and 1.0e-3 rad — one triangle only',
        '72 kN·m² and 4.5e-3 rad — the plateau overcounted',
      ], answer: 1, explain: 'The three pieces are A1 = ½×2×12 = 12, A2 = 2×12 = 24, A3 = 12 kN·m², total 48 kN·m²; divided by EI = 16,000 kN·m² that is 3.0e-3 rad — option 1, exactly the ladder\u2019s theta(6) − theta(0). Option 0 counts only the plateau (or half the diagram). Option 3 slips the units — areas are kN·m², and the kN·m³ first moment belongs to the second theorem. Option 4\u2019s 16 is one triangle\u2019s weighted moment, not an area. Option 5 doubles the plateau by miscounting the two half-plateau halves.' },
      { q: 'The second theorem\u2019s weighting that upgrades area to deviation is…', options: [
        'the area\u2019s height at the reference station',
        'the centroid distance of each area piece to the reference station',
        'the square of each piece\u2019s width',
        'the area divided by EI twice',
        'the number of pieces in the diagram',
      ], answer: 1, explain: 't_B/A = ∫M(x)(x_B − x)dx/EI — the (x_B − x) factor is the centroid lever arm, so the walk multiplies each piece\u2019s area by its centroid\u2019s distance to the reference: 12 × 4/3 = 16, 24 × 3 = 72, 12 × 14/3 = 56 kN·m³ on this span. Option 0 evaluates the ordinate, which prices nothing. Option 2\u2019s squared width is the second moment of area\u2019s language, not this theorem\u2019s. Option 3 double-divides by EI. Option 4 counts what the diagram shows, not what the integral weighs.' },
      { q: 'The tangential deviation t_B/A on the carried specimen is…', options: [
        '3 mm — one triangle\u2019s worth',
        '9 mm — 144 kN·m³ over 16,000 × 1000',
        '26 mm — the midspan deviation mistaken for the end one',
        '144 mm — the un-divided first moment',
        '1.625 mm — the half-plateau piece alone',
      ], answer: 1, explain: 'The walk sums 16 + 72 + 56 = 144 kN·m³ and the unit chain 144/16,000 × 1000 lands 9 mm — the tangent at A misses B by nine millimetres, which anchors theta_A = −9/6 = −1.5e-3 rad. Option 0 prices one piece. Option 2 quotes t_C/A = 26 kN·m³ = 1.625 mm — the MIDSPAN deviation, a different station. Option 3 forgets to divide by EI at all. Option 4 quotes one walk piece as the whole.' },
      { q: 'Reconstructing v(3) by moment-area needs which three reads, in order?', options: [
        'the total area, the plateau, and the peak height',
        'theta_A from t_B/A, then t_C/A = 26 kN·m³ = 1.625 mm, then v(3) = theta_A×3 + t_C/A = −2.875 mm',
        'the centroid of A1, the centroid of A3, and their average',
        'the end rotations only — the deviation cancels by symmetry',
        'the numerical road — areas cannot reach midspan',
      ], answer: 1, explain: 'The reconstruction anchors the end slope first (t_B/A = 144 kN·m³ → 9 mm → theta_A = −1.5e-3 rad), prices the midspan deviation next (t_C/A = 20 + 6 = 26 kN·m³ = 1.625 mm), and assembles v(3) = (−1.5e-3 × 3) + 1.625e-3 = −2.875 mm — the third road on the pinned ledger. Option 0 lists diagram landmarks, not theorem reads. Option 2 confuses centroids with deviations. Option 3 denies the deviation its role — symmetry helps, it does not cancel. Option 4 surrenders the method\u2019s whole point: areas reach every station the diagram covers.' },
    ] },
  ],
}
