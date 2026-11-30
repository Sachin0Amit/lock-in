import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — deep rose family,   */
/* hue-shifted to the Heron lesson)                                    */
/* ------------------------------------------------------------------ */
const c92 = {
  ink: '#881337', // primary text — deep rose ink
  mid: '#e11d48', // mid rose — axes, shapes, structure
  teal: '#0f766e', // captions, secondary structure, parallels
  amber: '#d97706', // heights, moved pieces, connectors
  orange: '#ea580c', // ticks, highlights, key values
  red: '#dc2626', // right angles, the stalled case
  green: '#16a34a', // verdicts, reconciled routes
  panel: '#ffe4e6', // rose tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#fecdd3', // light separators (bar fills)
  faint: '#fda4af', // faint grids, arcs
  white: '#ffffff',
  paper: '#fff1f2',
}
const f92 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo92 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo92Txt = (
  x: number, y: number, s: string,
  size = 13, color = c92.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f92}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo92Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c92.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo92Dot = (x: number, y: number, color = c92.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo92Poly = (
  pts: number[][], fill: string, opacity: number, stroke: string, w = 2.6,
): string =>
  `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${fill}" fill-opacity="${opacity}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`

const geo92RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 14, color = c92.ink,
): string => {
  const n1 = Math.hypot(ux, uy) || 1
  const n2 = Math.hypot(vx, vy) || 1
  const x1 = cx + (ux / n1) * s
  const y1 = cy + (uy / n1) * s
  const x2 = cx + (vx / n2) * s
  const y2 = cy + (vy / n2) * s
  const x3 = x1 + (vx / n2) * s
  const y3 = y1 + (vy / n2) * s
  return `<polyline points="${x1},${y1} ${x3},${y3} ${x2},${y2}" fill="none" stroke="${color}" stroke-width="1.8"/>`
}

const geo92Head = (title: string, sub: string): string => {
  const parts: string[] = []
  parts.push(geo92Txt(320, 24, title, 13, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(320, 42, sub, 11.5, c92.teal, 'middle', '400'))
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* geo92 body figures (code-computed, true to scale)                   */
/* ------------------------------------------------------------------ */

/* F1 — the sides-only problem plate: 13-14-15 drawn true to scale (u = 16),
   foot of the would-be altitude shown DOTTED — no height is given. */
const geo92FigStall = (alt: string): string => {
  const parts: string[] = []
  const A = [190, 38], B = [110, 230], C = [334, 230], L = [190, 230]
  parts.push(geo92Poly([A, B, C], c92.panel, 0.6, c92.mid, 2.8))
  parts.push(geo92Line(L[0], L[1], A[0], A[1], c92.faint, 1.6, '5 5'))
  parts.push(geo92Dot(L[0], L[1], c92.faint, 3))
  parts.push(geo92Txt(B[0], B[1] + 22, 'B', 12.5, c92.ink), geo92Txt(C[0] + 2, C[1] + 22, 'C', 12.5, c92.ink))
  parts.push(geo92Txt(A[0], A[1] - 12, 'A', 12.5, c92.ink))
  parts.push(geo92Txt(150, 140, '13', 13, c92.ink, 'end', '700'))
  parts.push(geo92Txt(280, 140, '15', 13, c92.ink, 'start', '700'))
  parts.push(geo92Txt(222, 254, '14', 13, c92.orange, 'middle', '700'))
  parts.push(geo92Txt(360, 90, 'given:', 12.5, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(360, 112, 'three sides', 12.5, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(360, 134, '13 · 14 · 15', 13, c92.teal, 'middle', '700'))
  parts.push(geo92Txt(360, 166, 'the old machine', 12, c92.ink, 'middle'))
  parts.push(geo92Txt(360, 186, 'K = ½ · b · h', 12.5, c92.ink, 'middle'))
  parts.push(geo92Txt(360, 208, 'STALLS — h is the unknown', 12, c92.red, 'middle', '700'))
  parts.push(geo92Head('THE SIDES-ONLY PROBLEM', 'three sides and no altitude — the case the survey plots actually arrive in'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>A thirteen fourteen fifteen triangle drawn to scale with the three side lengths labelled, the would-be altitude shown only as a dotted hint, and the note that the half base times height machine stalls because the height is unknown.</desc>${parts.join('')}</svg>`
}

/* F2 — the AL altitude construction: the same 13-14-15 at u = 16 with the
   altitude AL drawn (foot 5 from B, 9 from C), h = 12 amber. */
const geo92FigAL = (alt: string): string => {
  const parts: string[] = []
  const A = [190, 38], B = [110, 230], C = [334, 230], L = [190, 230]
  parts.push(geo92Poly([A, B, C], c92.panel, 0.45, c92.mid, 2.8))
  parts.push(geo92Line(A[0], A[1], L[0], L[1], c92.amber, 3))
  parts.push(geo92RA(L[0], L[1], -1, 0, 0, -1, 12, c92.red))
  parts.push(geo92Txt(B[0], B[1] + 22, 'B', 12.5, c92.ink), geo92Txt(C[0] + 2, C[1] + 22, 'C', 12.5, c92.ink))
  parts.push(geo92Txt(A[0], A[1] - 12, 'A', 12.5, c92.ink))
  parts.push(geo92Txt(L[0] - 6, L[1] + 20, 'L', 12.5, c92.amber))
  parts.push(geo92Line(B[0], B[1] + 14, L[0], L[1] + 14, c92.orange, 2))
  parts.push(geo92Line(B[0], B[1] + 9, B[0], B[1] + 19, c92.orange, 2))
  parts.push(geo92Line(L[0], L[1] + 9, L[0], L[1] + 19, c92.orange, 2))
  parts.push(geo92Txt(150, 266, 'x = 5', 12.5, c92.orange, 'middle', '700'))
  parts.push(geo92Line(L[0], L[1] + 14, C[0], C[1] + 14, c92.teal, 2))
  parts.push(geo92Line(C[0], C[1] + 9, C[0], C[1] + 19, c92.teal, 2))
  parts.push(geo92Txt(262, 266, '14 − x = 9', 12.5, c92.teal, 'middle', '700'))
  parts.push(geo92Txt(178, 140, 'h = 12', 12.5, c92.amber, 'end', '700'))
  parts.push(geo92Txt(360, 100, 'the foot-split algebra:', 12, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(360, 122, 'two Pythagoras equations,', 12, c92.ink, 'middle'))
  parts.push(geo92Txt(360, 140, 'one subtraction,', 12, c92.ink, 'middle'))
  parts.push(geo92Txt(360, 158, 'and the 5-12-13 triple', 12, c92.teal, 'middle'))
  parts.push(geo92Txt(360, 176, 'surfaces inside the split', 12, c92.teal, 'middle'))
  parts.push(geo92Txt(360, 204, 'K = ½ · 14 · 12 = 84', 13, c92.green, 'middle', '700'))
  parts.push(geo92Head('THE AL CONSTRUCTION', 'altitude from A, foot L on BC — every length here is computed, none assumed'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>The thirteen fourteen fifteen triangle with the altitude from A drawn to the foot L, splitting the base fourteen into five and nine, height twelve marked amber, and the area verdict eighty-four.</desc>${parts.join('')}</svg>`
}

/* F3 — the two-Pythagoras system: the two right triangles ALB and ALC
   shaded separately, their equations displayed at the right. */
const geo92FigSys = (alt: string): string => {
  const parts: string[] = []
  const A = [190, 38], B = [110, 230], C = [334, 230], L = [190, 230]
  parts.push(geo92Poly([A, L, B], c92.panel2, 0.8, c92.amber, 2.4))
  parts.push(geo92Poly([A, L, C], c92.panel, 0.8, c92.mid, 2.4))
  parts.push(geo92Line(A[0], A[1], L[0], L[1], c92.amber, 2.6))
  parts.push(geo92RA(L[0], L[1], -1, 0, 0, -1, 12, c92.red))
  parts.push(geo92Txt(B[0], B[1] + 22, 'B', 12.5, c92.ink), geo92Txt(C[0] + 2, C[1] + 22, 'C', 12.5, c92.ink))
  parts.push(geo92Txt(A[0], A[1] - 12, 'A', 12.5, c92.ink), geo92Txt(L[0] - 6, L[1] + 20, 'L', 12.5, c92.amber))
  parts.push(geo92Txt(140, 140, 'c = 13', 12, c92.ink, 'end'))
  parts.push(geo92Txt(268, 140, 'b = 15', 12, c92.ink, 'start'))
  parts.push(geo92Txt(150, 148, 'right triangle ALB', 10.5, c92.amber, 'middle'))
  parts.push(geo92Txt(272, 148, 'right triangle ALC', 10.5, c92.mid, 'middle'))
  parts.push(geo92Txt(500, 84, 'THE SYSTEM', 12, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(500, 110, 'x² + h² = 169', 12.5, c92.amber, 'middle', '700'))
  parts.push(geo92Txt(500, 132, '(14 − x)² + h² = 225', 12.5, c92.mid, 'middle', '700'))
  parts.push(geo92Txt(500, 158, 'subtract:', 12, c92.teal, 'middle'))
  parts.push(geo92Txt(500, 178, '196 − 28x = 56', 12.5, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(500, 200, 'x = 5, h² = 144, h = 12', 12.5, c92.green, 'middle', '700'))
  parts.push(geo92Txt(500, 228, 'two unknowns, two right triangles', 10.5, c92.teal, 'middle'))
  parts.push(geo92Head('THE TWO-PYTHAGORAS SYSTEM', 'each sub-triangle contributes one equation — subtraction frees x, then Pythagoras returns h'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>The altitude splits the triangle into two shaded right triangles, the amber one giving x squared plus h squared equals one sixty-nine and the rose one giving fourteen minus x squared plus h squared equals two twenty-five, with the subtraction solving x equals five and h equals twelve.</desc>${parts.join('')}</svg>`
}

/* F4 — the factorisation walk: four boxes carrying the algebra from
   K² = ¼a²(c−x)(c+x) to the s-form, each step a difference of squares. */
const geo92FigFact = (alt: string): string => {
  const parts: string[] = []
  const rows: [number, string, string][] = [
    [58, 'K² = ¼ · a² · (c − x)(c + x)', 'h² = c² − x² factors as a difference of squares'],
    [116, 'c + x = ((a + c)² − b²)/(2a) = (a + c + b)(a + c − b)/(2a)', 'complete the square, then difference of squares'],
    [174, 'c − x = (b² − (a − c)²)/(2a) = (b + a − c)(b − a + c)/(2a)', 'the same trick on the other factor'],
    [232, '16 K² = (a + b + c)(−a + b + c)(a + b − c)(a + c − b) = 16 · s(s − a)(s − b)(s − c)', 'all four factors are 2s minus twice a side — the s-form'],
  ]
  for (const [y, main, sub] of rows) {
    parts.push(`<rect x="24" y="${y - 24}" width="592" height="46" rx="9" fill="${c92.paper}" stroke="${c92.sep}" stroke-width="1.6"/>`)
    parts.push(geo92Txt(320, y - 5, main, 12.5, c92.ink, 'middle', '700'))
    parts.push(geo92Txt(320, y + 14, sub, 10.5, c92.teal, 'middle', '400'))
  }
  parts.push(geo92Txt(320, 94, '↓', 15, c92.mid, 'middle', '700'))
  parts.push(geo92Txt(320, 152, '↓', 15, c92.mid, 'middle', '700'))
  parts.push(geo92Txt(320, 210, '↓', 15, c92.mid, 'middle', '700'))
  parts.push(geo92Head('THE FACTORISATION WALK', 'from the altitude algebra to Heron\u2019s form — four honest steps, no magic'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>Four stacked boxes showing the algebra walk from K squared equals one quarter a squared times c minus x times c plus x, through the two difference-of-squares factorisations of c plus x and c minus x, ending at sixteen K squared equals the four side sums whose substitution gives s times its three offcuts.</desc>${parts.join('')}</svg>`
}

/* F5 — the three-ways plate: one triangle, three independent routes, one
   area — 84 every time (the reconciliation certificate). */
const geo92FigThree = (alt: string): string => {
  const parts: string[] = []
  const A = [258, 60], B = [178, 226], C = [402, 226], L = [258, 226]
  parts.push(geo92Poly([A, B, C], c92.panel, 0.5, c92.mid, 2.6))
  parts.push(geo92Line(A[0], A[1], L[0], L[1], c92.amber, 2.4, '5 4'))
  parts.push(geo92Txt(B[0] - 2, B[1] + 18, 'B', 11.5, c92.ink), geo92Txt(C[0] + 4, C[1] + 18, 'C', 11.5, c92.ink))
  parts.push(geo92Txt(A[0], A[1] - 10, 'A', 11.5, c92.ink))
  parts.push(geo92Txt(218, 150, '13', 11.5, c92.ink, 'end', '700'))
  parts.push(geo92Txt(334, 150, '15', 11.5, c92.ink, 'start', '700'))
  parts.push(geo92Txt(290, 244, '14', 11.5, c92.orange, 'middle', '700'))
  parts.push(geo92Txt(96, 84, 'ROUTE 1', 11.5, c92.amber, 'middle', '700'))
  parts.push(geo92Txt(96, 104, 'the altitude road:', 11, c92.ink, 'middle'))
  parts.push(geo92Txt(96, 122, 'foot 5/9, h = 12', 11, c92.ink, 'middle'))
  parts.push(geo92Txt(96, 140, '½ · 14 · 12 = 84', 11.5, c92.amber, 'middle', '700'))
  parts.push(geo92Txt(544, 84, 'ROUTE 2', 11.5, c92.mid, 'middle', '700'))
  parts.push(geo92Txt(544, 104, 'Heron: s = 21', 11, c92.ink, 'middle'))
  parts.push(geo92Txt(544, 122, '21 · 8 · 7 · 6 = 7056', 11, c92.ink, 'middle'))
  parts.push(geo92Txt(544, 140, '√7056 = 84', 11.5, c92.mid, 'middle', '700'))
  parts.push(geo92Txt(320, 278, 'ROUTE 3 — the hidden triples: 5-12-13 and 9-12-15 live inside the 5/9 foot split — and ½·9·12 + ½·5·12 = 54 + 30 = 84', 11, c92.teal, 'middle'))
  parts.push(geo92Txt(320, 296, 'three independent roads, one landing: 84 — the reconciliation certificate', 11.5, c92.green, 'middle', '700'))
  parts.push(geo92Head('THE THREE-WAYS WITNESS', 'the flagship triangle priced by altitude algebra, by Heron, and by the triples it hides'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>The thirteen fourteen fifteen triangle in the centre with route one the altitude road at eighty-four on the left, route two Heron at eighty-four on the right, and route three the hidden triples summing to eighty-four along the bottom.</desc>${parts.join('')}</svg>`
}

/* F6 — the s-offcuts tangent picture: the incircle of 13-14-15 (r = K/s = 4
   units = 64 px at u = 16), tangent lengths s−a = 7, s−b = 6, s−c = 8. */
const geo92FigOff = (alt: string): string => {
  const parts: string[] = []
  const A = [190, 38], B = [110, 230], C = [334, 230]
  const I = [206, 166], r = 64
  const T1 = [206, 230]
  const T2 = [146.9, 141.4]
  const T3 = [257.2, 127.6]
  parts.push(geo92Poly([A, B, C], c92.panel, 0.4, c92.mid, 2.6))
  parts.push(`<circle cx="${I[0]}" cy="${I[1]}" r="${r}" fill="${c92.white}" fill-opacity="0.85" stroke="${c92.teal}" stroke-width="2.4"/>`)
  parts.push(geo92Dot(I[0], I[1], c92.teal, 3.5))
  parts.push(geo92Line(I[0], I[1], T1[0], T1[1], c92.faint, 1.6, '4 4'))
  parts.push(geo92Dot(T1[0], T1[1], c92.teal, 3))
  parts.push(geo92Dot(T2[0], T2[1], c92.teal, 3))
  parts.push(geo92Dot(T3[0], T3[1], c92.teal, 3))
  parts.push(geo92Txt(B[0], B[1] + 22, 'B', 12.5, c92.ink), geo92Txt(C[0] + 2, C[1] + 22, 'C', 12.5, c92.ink))
  parts.push(geo92Txt(A[0], A[1] - 12, 'A', 12.5, c92.ink))
  parts.push(geo92Txt(150, 262, 's − b = 6', 12, c92.orange, 'middle', '700'))
  parts.push(geo92Txt(280, 262, 's − c = 8', 12, c92.teal, 'middle', '700'))
  parts.push(geo92Txt(148, 100, 's − a = 7', 12, c92.ink, 'end', '700'))
  parts.push(geo92Txt(244, 88, 's − a = 7', 12, c92.ink, 'start', '700'))
  parts.push(geo92Txt(500, 100, 's = 21 splits into', 12, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(500, 122, 'three tangent offcuts', 12, c92.teal, 'middle'))
  parts.push(geo92Txt(500, 146, '6 + 8 + 7 = 21 = s', 12.5, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(500, 172, 'inradius r = K/s = 4', 12, c92.teal, 'middle'))
  parts.push(geo92Txt(500, 196, 'the incircle touches each side', 10.5, c92.teal, 'middle'))
  parts.push(geo92Txt(500, 212, 'exactly where the offcuts meet', 10.5, c92.teal, 'middle'))
  parts.push(geo92Head('THE s-OFFCUTS PICTURE', 'the three Heron factors are the tangent lengths the incircle cuts from the semiperimeter'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>The thirteen fourteen fifteen triangle with its incircle of radius four units, the three tangent points marked, and the tangent lengths seven, six and eight labelling the three s offcuts that sum to the semiperimeter twenty-one.</desc>${parts.join('')}</svg>`
}

/* F7 — the 3 : 5 : 7 ratio triangle: perimeter 300 → sides 60-100-140,
   drawn true to scale (u = 2), s = 150, K = 1500√3. */
const geo92FigRatio = (alt: string): string => {
  const parts: string[] = []
  const A = [295.7, 165.8], B = [110, 240], C = [390, 240], L = [295.7, 240]
  parts.push(geo92Poly([A, B, C], c92.panel, 0.55, c92.mid, 2.8))
  parts.push(geo92Line(A[0], A[1], L[0], L[1], c92.amber, 2, '5 4'))
  parts.push(geo92Txt(B[0], B[1] + 22, 'B', 12.5, c92.ink), geo92Txt(C[0] + 2, C[1] + 22, 'C', 12.5, c92.ink))
  parts.push(geo92Txt(A[0] + 6, A[1] - 10, 'A', 12.5, c92.ink))
  parts.push(geo92Txt(196, 196, '100', 12.5, c92.ink, 'end', '700'))
  parts.push(geo92Txt(352, 196, '60', 12.5, c92.ink, 'start', '700'))
  parts.push(geo92Txt(250, 262, '140', 12.5, c92.orange, 'middle', '700'))
  parts.push(geo92Txt(130, 90, 'ratio 3 : 5 : 7', 12.5, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(130, 112, 'perimeter 300', 12, c92.ink, 'middle'))
  parts.push(geo92Txt(130, 134, 'parts: 300/15 = 20', 11.5, c92.teal, 'middle'))
  parts.push(geo92Txt(130, 156, 'sides 60 · 100 · 140', 11.5, c92.teal, 'middle'))
  parts.push(geo92Txt(500, 100, 's = 150', 12.5, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(500, 122, '150 · 90 · 50 · 10', 12, c92.ink, 'middle'))
  parts.push(geo92Txt(500, 142, '= 6 750 000', 12, c92.ink, 'middle'))
  parts.push(geo92Txt(500, 166, 'K = √6 750 000', 12.5, c92.mid, 'middle', '700'))
  parts.push(geo92Txt(500, 186, '= 1500√3', 13, c92.green, 'middle', '700'))
  parts.push(geo92Txt(500, 208, '≈ 2598.0762114', 12, c92.orange, 'middle', '700'))
  parts.push(geo92Head('THE RATIO ROSTER', 'ratio problems reduce to the parts machine — then Heron prices the result in one stroke'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>A one hundred forty base triangle with sides one hundred and sixty drawn to scale, annotated with the ratio three to five to seven, perimeter three hundred, semiperimeter one hundred fifty, and the exact area fifteen hundred root three.</desc>${parts.join('')}</svg>`
}

/* F8 — the Brahmagupta door: the rectangle sanity anchor (6 × 8 rectangle
   inscribed in its circumcircle, Brahmagupta returns 48) and the honest
   general door (sides 5-6-7-8 → √1680) labelled as a door, not a theorem. */
const geo92FigBrah = (alt: string): string => {
  const parts: string[] = []
  parts.push(`<circle cx="128" cy="140" r="80" fill="none" stroke="${c92.faint}" stroke-width="2" stroke-dasharray="5 5"/>`)
  parts.push(`<rect x="80" y="76" width="96" height="128" fill="${c92.panel}" fill-opacity="0.7" stroke="${c92.mid}" stroke-width="2.6"/>`)
  parts.push(geo92Txt(128, 144, '6', 12.5, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(160, 68, '8', 12.5, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(128, 236, 'cyclic rectangle 6 × 8', 11, c92.teal, 'middle'))
  parts.push(geo92Txt(128, 254, 's = 14 → 8·6·8·6 = 2304', 11, c92.ink, 'middle'))
  parts.push(geo92Txt(128, 272, 'K = √2304 = 48 = its own area', 11.5, c92.green, 'middle', '700'))
  parts.push(geo92Line(240, 140, 268, 140, c92.mid, 2))
  parts.push(geo92Txt(254, 130, '→', 14, c92.mid, 'middle', '700'))
  parts.push(`<rect x="292" y="84" width="240" height="132" rx="10" fill="${c92.panel2}" fill-opacity="0.6" stroke="${c92.amber}" stroke-width="2.2"/>`)
  parts.push(geo92Txt(412, 112, 'BRAHMAGUPTA\u2019S DOOR', 12.5, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(412, 134, 'a cyclic quadrilateral (all vertices on one circle):', 11, c92.ink, 'middle'))
  parts.push(geo92Txt(412, 154, 'K = √((s−a)(s−b)(s−c)(s−d))', 12.5, c92.amber, 'middle', '700'))
  parts.push(geo92Txt(412, 178, 'sanity anchor: the rectangle above', 10.5, c92.teal, 'middle'))
  parts.push(geo92Txt(412, 194, 'sides 5 · 6 · 7 · 8 → s = 13 → 8·7·6·5 = 1680', 11, c92.ink, 'middle'))
  parts.push(geo92Txt(412, 212, 'K = √1680 = 2√420 ≈ 40.9878031', 11.5, c92.orange, 'middle', '700'))
  parts.push(geo92Head('THE DOOR, HONESTLY LABELLED', 'Heron\u2019s four-factor pattern survives one side more — stated, sanity-checked, not proved here'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>A six by eight rectangle inside its circumcircle priced at forty-eight by Brahmagupta as the sanity anchor, an arrow, and a panel stating the cyclic quadrilateral formula with the five six seven eight witness priced at root sixteen eighty.</desc>${parts.join('')}</svg>`
}

/* ------------------------------------------------------------------ */
/* geo92 solution figures (SVG inside exercise solutions)              */
/* ------------------------------------------------------------------ */

/* S1 — the AL algebra walk as five computed steps beside the mini triangle. */
const geo92FigWalk = (alt: string): string => {
  const parts: string[] = []
  const A = [80, 144], B = [40, 240], C = [152, 240], L = [80, 240]
  parts.push(geo92Poly([A, B, C], c92.panel, 0.55, c92.mid, 2.2))
  parts.push(geo92Line(A[0], A[1], L[0], L[1], c92.amber, 2.2))
  parts.push(geo92RA(L[0], L[1], -1, 0, 0, -1, 9, c92.red))
  parts.push(geo92Txt(96, 140, '13-14-15', 10.5, c92.teal, 'start'))
  const steps: [number, string][] = [
    [76, 'x² + h² = 13² = 169'],
    [104, '(14 − x)² + h² = 15² = 225'],
    [132, 'subtract: 196 − 28x = 56 → x = 5'],
    [160, 'h² = 169 − 25 = 144 → h = 12'],
    [188, 'K = ½ · 14 · 12 = 84'],
  ]
  for (const [y, s] of steps) {
    parts.push(`<rect x="200" y="${y - 17}" width="416" height="28" rx="7" fill="${c92.paper}" stroke="${c92.sep}" stroke-width="1.4"/>`)
    parts.push(geo92Txt(408, y + 3, s, 12, c92.ink, 'middle', '600'))
  }
  parts.push(geo92Txt(408, 216, 'the walk the harness recomputes line by line', 10.5, c92.teal, 'middle'))
  parts.push(geo92Head('THE ALGEBRA WALK', 'five steps from three sides to the area'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>A small thirteen fourteen fifteen triangle with its altitude beside five stacked step boxes carrying the two Pythagoras equations, the subtraction, the height recovery and the area eighty-four.</desc>${parts.join('')}</svg>`
}

/* S2 — the witness triangle to scale with the Heron battery beside it. */
const geo92FigScale = (alt: string): string => {
  const parts: string[] = []
  const A = [190, 38], B = [110, 230], C = [334, 230]
  parts.push(geo92Poly([A, B, C], c92.panel, 0.55, c92.mid, 2.6))
  parts.push(geo92Txt(B[0], B[1] + 22, 'B', 12.5, c92.ink), geo92Txt(C[0] + 2, C[1] + 22, 'C', 12.5, c92.ink))
  parts.push(geo92Txt(A[0], A[1] - 12, 'A', 12.5, c92.ink))
  parts.push(geo92Txt(150, 140, '13', 12.5, c92.ink, 'end', '700'))
  parts.push(geo92Txt(280, 140, '15', 12.5, c92.ink, 'start', '700'))
  parts.push(geo92Txt(222, 254, '14', 12.5, c92.orange, 'middle', '700'))
  parts.push(geo92Txt(500, 88, 's = (13 + 14 + 15)/2 = 21', 12, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(500, 114, 'offcuts: 8, 7, 6', 12, c92.teal, 'middle'))
  parts.push(geo92Txt(500, 140, '21 · 8 · 7 · 6 = 7056', 12.5, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(500, 166, 'K = √7056 = 84 cm²', 13, c92.green, 'middle', '700'))
  parts.push(geo92Txt(500, 196, 'cross-check: ½ · 14 · 12 = 84', 11.5, c92.teal, 'middle'))
  parts.push(geo92Txt(500, 216, 'the altitude route agrees', 11, c92.teal, 'middle'))
  parts.push(geo92Head('THE WITNESS TO SCALE', '13-14-15 priced by Heron with the altitude cross-check riding beside'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>The thirteen fourteen fifteen triangle at scale with the Heron battery at the right: semiperimeter twenty-one, offcuts eight seven six, product seven thousand fifty-six, square root eighty-four, and the altitude cross-check agreeing.</desc>${parts.join('')}</svg>`
}

/* S3 — the invariance roster: the SAME triangle on three base choices,
   all three pricing K = 84 (each drawn true to scale, u = 8). */
const geo92FigInvar = (alt: string): string => {
  const parts: string[] = []
  const t1A = [60, 144], t1B = [20, 240], t1C = [132, 240], t1L = [60, 240]
  parts.push(geo92Poly([t1A, t1B, t1C], c92.panel, 0.55, c92.mid, 2))
  parts.push(geo92Line(t1A[0], t1A[1], t1L[0], t1L[1], c92.amber, 1.8))
  parts.push(geo92Txt(76, 190, 'base 14', 10.5, c92.ink, 'start', '700'))
  parts.push(geo92Txt(76, 208, 'foot 5/9', 10, c92.teal, 'start'))
  parts.push(geo92Txt(76, 226, 'h = 12 → 84', 10.5, c92.green, 'start', '700'))
  const t2A = [247.2, 150.4], t2B = [180, 240], t2C = [300, 240], t2L = [247.2, 240]
  parts.push(geo92Poly([t2A, t2B, t2C], c92.panel, 0.55, c92.mid, 2))
  parts.push(geo92Line(t2A[0], t2A[1], t2L[0], t2L[1], c92.amber, 1.8))
  parts.push(geo92Txt(247, 132, 'base 15', 10.5, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(247, 264, 'x = 8.4, h = 11.2 → 84', 10.5, c92.green, 'middle', '700'))
  const t3A = [400.9, 136.6], t3B = [340, 240], t3C = [444, 240], t3L = [400.9, 240]
  parts.push(geo92Poly([t3A, t3B, t3C], c92.panel, 0.55, c92.mid, 2))
  parts.push(geo92Line(t3A[0], t3A[1], t3L[0], t3L[1], c92.amber, 1.8))
  parts.push(geo92Txt(416, 182, 'base 13', 10.5, c92.ink, 'start', '700'))
  parts.push(geo92Txt(416, 200, 'x = 99/13 ≈ 7.6154', 10, c92.teal, 'start'))
  parts.push(geo92Txt(416, 218, 'h = 12.9257 → 84', 10.5, c92.green, 'start', '700'))
  parts.push(geo92Txt(320, 292, 'one triangle, three base choices, one area — invariance is the certificate that all three walks are honest', 11, c92.teal, 'middle'))
  parts.push(geo92Head('THE INVARIANCE ROSTER', 'K = 84 under every base choice — each mini-triangle computed at scale'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>Three small true-to-scale triangles of the same thirteen fourteen fifteen shape priced on base fourteen, base fifteen and base thirteen, all returning area eighty-four.</desc>${parts.join('')}</svg>`
}

export const lessonGeo902: Lesson = {
  id: 'geo-herons-formula-derived',
  number: '9.2',
  title: 'Heron\u2019s Formula, Derived',
  concepts: ['semiperimeter', 'Heron\u2019s formula', 'altitude algebra', 'surd', 'rationalised area', 'cyclic quadrilateral door'],
  objectives: [
    'State Heron\u2019s formula K = √(s(s−a)(s−b)(s−c)) with s the semiperimeter, and explain why the three factors s−a, s−b, s−c are the natural offcuts of s',
    'Run the formula on the witness battery — 3-4-5, 5-12-13, 5-5-6, 8-15-17, 9-10-17, 4-13-15, the equilateral side 6, 11-12-13 and the ratio 3 : 5 : 7 roster — with every number recomputed by the harness',
    'Derive the formula in full from the altitude algebra: the two-Pythagoras system for the foot x and height h, then the difference-of-squares factorisation into the s-form',
    'Verify the compact factored twin 16K² = (a+b+c)(−a+b+c)(a+b−c)(a+c−b) on the witnesses, and connect it to the 2s structure of the semiperimeter',
    'Judge honestly WHEN Heron wins (three sides, no height, scalene surd altitudes) and when the altitude route wins (right triangles, where ½·leg·leg is faster)',
    'Rationalise surd areas (9√3, 6√105, 1500√3) and carry them to seven-decimal witnesses without losing the exact form',
    'Name Brahmagupta\u2019s cyclic-quadrilateral generalization as an honestly-labelled door with its rectangle sanity anchor, and point the cosine law road for Trigonometry',
  ],
  prerequisites: ['geo-pythagoras-proved-the-theorem-earned', 'geo-parallelograms-and-their-family-tree', 'geo-areas-of-rectangles-parallelograms-and-triangles'],
  sources: ['geo-ch09-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. the problem Heron solved                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The problem Heron solved: three sides, no altitude' },
    {
      kind: 'para',
      text: 'The last lesson ended on a stall. The triangle machine $K = \\tfrac{1}{2}bh$ needs a HEIGHT — and the survey plot, the triangular park, the advertising wall keep arriving with their three sides measured and nothing else. For the 13-14-15 triangle the foot-split algebra of Lesson 9.1 rescued us beautifully: the foot landed 5 and 9 along the base, the 5-12-13 triple surfaced, the height read off as 12, and the area came to 84. But run the same campaign on the 11-12-13 triangle and the height turns SURD — $h = \\tfrac{12\\sqrt{105}}{13}$ — and on the 9-10-17 triangle it turns fractional ($72/17$). Every new triangle restarts the whole siege: build the perpendicular in your head, solve a fresh pair of Pythagoras equations, carry the surd through every later computation. A draughtsman pricing forty plots before sunset does not want a fresh algebra per plot; the craft needs a machine that eats the three sides DIRECTLY and hands back the area.',
    },
    {
      kind: 'para',
      text: 'That machine is two thousand years old. Heron (or Hero) of Alexandria, working roughly 10–75 CE, compiled the Metrica — an encyclopedic handbook of mensuration: areas of plane regions, surfaces and volumes of solids, and the mechanical tricks of the surveyor\u2019s trade. Book I of the Metrica states, proves and exercises the formula this lesson derives: the area of a triangle from its three sides alone. Scholarship adds a honest footnote: the same result appears in Archimedes-era sources, and some historians attribute it to Archimedes himself, with Heron the transmitter rather than the discoverer — we name that possibility as scholarship, not folklore, exactly as we separate legend from theorem everywhere on this shelf. What is beyond attribution is the formula\u2019s reach: it is still the standard instrument for pricing land parcels, and every CAD package and computational geometry library carries a copy of it in some form.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Heron of Alexandria (c. 10–75 CE)',
      text: 'A Greek engineer and mathematician working in Alexandria, the Mediterranean\u2019s mechanical capital: inventor-documenter of the aeolipile (the first recorded steam engine), vending machines for holy water, force pumps and theodolite ancestors — and author of the Metrica, whose Book I carries the sides-only area formula this lesson derives. The Archimedes-priority question is genuinely open in the scholarship; the formula\u2019s name follows the book that transmitted it.',
    },
    {
      kind: 'figure',
      caption: 'The sides-only problem at full scale: the 13-14-15 triangle drawn true to scale, its three sides labelled, the would-be altitude shown only as a dotted hint — the half-base-times-height machine stalls because the height is exactly what nobody measured.',
      svg: geo92FigStall('A thirteen fourteen fifteen triangle with its three sides labelled and the altitude only hinted, showing the stall of the half base times height machine.'),
    },

    /* -------------------------------------------------------------- */
    /* 2. the formula stated with s                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The formula: s and its three offcuts' },
    {
      kind: 'para',
      text: 'Here is the machine, stated before it is earned so you know the destination of the algebra. For a triangle with sides $a$, $b$, $c$, define the SEMIPERIMETER $s = \\dfrac{a + b + c}{2}$ — half the perimeter, the name says it literally. Then Heron\u2019s formula prices the area as $K = \\sqrt{s(s-a)(s-b)(s-c)}$: one square root over a product of four factors, each of them a length, each of them positive for a genuine triangle. The three subtractions $s-a$, $s-b$, $s-c$ are the natural OFFCUTS of the semiperimeter — walk the perimeter and pair each side against the remaining half, and the three offcuts are what survive. The picture that makes them visible is the incircle: a circle tangent to all three sides has radius $r = K/s$, and the tangent segments from the vertices cut the sides into six pieces that pair up into exactly $s$, $s-a$, $s-b$, $s-c$. Figure F6 draws it for the flagship triangle.',
    },
    {
      kind: 'para',
      text: 'Run it once on the smallest witness before any proof, just to see the machinery turn. The 3-4-5 triangle: $s = (3+4+5)/2 = 6$, and the offcuts are $s-a = 3$, $s-b = 2$, $s-c = 1$. So $K = \\sqrt{6 \\cdot 3 \\cdot 2 \\cdot 1} = \\sqrt{36} = 6$ — which is exactly the leg-machine answer $\\tfrac{1}{2} \\cdot 3 \\cdot 4 = 6$ from Lesson 9.1. Two independent instruments, one reading: the first entry in the reconciliation table this lesson will keep. The formula has no preferred base, no preferred vertex, no altitude anywhere in it — feed it the sides in any order and the product does not care, because multiplication is commutative and the three offcuts are simply a relabeling when the sides swap names.',
    },
    {
      kind: 'para',
      text: 'Notice what the formula REFUSES to do, because the refusal is part of the honesty. Feed it sides that form no triangle — say 2, 3, 9 — and the offcuts betray you before any root is taken: $s = 7$ gives $s - 9 = -2$, a NEGATIVE factor, and the product under the root goes negative. That is not a machine failure; it is the triangle inequality (the shelf proved it in its own chapter) speaking through arithmetic: no genuine triangle has those sides, and Heron\u2019s product KNOWS. Push to the exact boundary — sides 2, 3, 5, where the inequality is tight — and the offcut $s - 5 = 0$ collapses the product to zero: a DEGENERATE triangle, three collinear points, area genuinely zero. So the formula carries its own validity check inside the offcuts: three positive offcuts certify a real triangle, a zero offcut certifies a flat one, and a negative offcut certifies nonsense input. No other area instrument this shelf has built tests its own inputs so visibly, and the exercises will make you use that check on planted data.',
    },
    {
      kind: 'para',
      text: 'One more symmetry worth naming before the derivation, because students ask it every year: the formula has NO preferred base, and that is not an accident of notation but a theorem-shaped fact. The product $s(s-a)(s-b)(s-c)$ treats the three sides identically — swap the names of $a$ and $b$ and the product merely reorders its factors, and multiplication does not care about order. Compare that with the altitude machine $\\tfrac{1}{2}bh$, where choosing a different base changes BOTH the base and the height and yet the product must land on the same number — the invariance the last lesson promised and this lesson\u2019s exercises will prove by brute force (all three base choices of the flagship land on 84, with three different feet and three different heights). The symmetry of Heron\u2019s form is the algebraic face of that geometric invariance: the sides-only machine prices the REGION, and the region does not know which side you happened to call the base.',
    },
    {
      kind: 'equation',
      latex: 'K = \\sqrt{s\\,(s-a)(s-b)(s-c)}, \\qquad s = \\tfrac{a+b+c}{2} \\tag{9.2}',
      note: 'Heron\u2019s formula: the area from the three sides alone — s and its three offcuts under one square root',
    },
    {
      kind: 'para',
      text: 'A compact TWIN of the same statement deserves a first look now and a second look after the derivation. Multiply the four factors out in pairs and the semiperimeter disguises itself: $(a+b+c)(-a+b+c)(a+b-c)(a+c-b) = 16\\,s(s-a)(s-b)(s-c) = 16K^2$, because $a+b+c = 2s$ and, for instance, $-a+b+c = 2(s-a)$. So the factored form $16K^2 = (a+b+c)(-a+b+c)(a+b-c)(a+c-b)$ says the same thing without naming $s$ at all — and it is the form you will meet in computational libraries, where the four sums are cheaper than four subtractions from a stored semiperimeter. The derivation below will make BOTH forms fall out of the same altitude algebra; nothing here is two theories.',
    },
    {
      kind: 'figure',
      caption: 'The s-offcuts as tangent lengths: the incircle of the 13-14-15 triangle (inradius $r = K/s = 4$) touches each side where the tangent segments meet, and the six tangent pieces pair into the offcuts 7, 6 and 8 that sum to $s = 21$.',
      svg: geo92FigOff('The thirteen fourteen fifteen triangle with incircle radius four and tangent lengths seven, six and eight labelling the three s offcuts.'),
    },

    /* -------------------------------------------------------------- */
    /* 3. the AL derivation, part 1                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The derivation, part 1: the two-Pythagoras system' },
    {
      kind: 'para',
      text: 'Now earn the formula the honest way — from the altitude algebra you already own, with no new postulates, exactly the campaign Lesson 9.1 ran on single triangles. We shall run it on a GENERAL triangle, keep the algebra symbolic, and watch the s-form assemble itself at the end of part 2. Name the triangle: base $a = BC$, the other sides $b = CA$ and $c = AB$. Drop the altitude from $A$ and let its foot be $L$ on the line $BC$, at distance $x$ from $B$ — $x$ may be inside or beyond the segment, and the algebra will not care. Write $h = AL$ for the height. The two right triangles $ALB$ and $ALC$ each contribute one Pythagorean equation, and that pair is the whole system.',
    },
    {
      kind: 'derivation',
      title: 'The two-Pythagoras system (solving for x and h)',
      statement: 'Claim: the altitude from A of a triangle with sides a = BC, b = CA, c = AB meets line BC at distance x = (a² + c² − b²)/(2a) from B, with h² = c² − x² — the foot and the height in pure sides.',
      steps: [
        {
          label: "First Pythagoras (ALB)",
          explanation: 'In right triangle ALB the legs are x and h and the hypotenuse is c: the equation is x² + h² = c².',
        },
        {
          label: "Second Pythagoras (ALC)",
          explanation: 'In right triangle ALC the ground leg is LC = BC − LB = a − x (the signed bookkeeping of Lesson 9.1 makes this correct for an outside foot too) and the hypotenuse is b: the equation is (a − x)² + h² = b².',
        },
        {
          label: "Subtract — h cancels",
          explanation: 'Subtract the first equation from the second: (a − x)² − x² = b² − c², and the h² term cancels — that cancellation is the entire strategic point of the system.',
        },
        {
          label: "Expand the difference of squares",
          explanation: 'Now expand the difference of squares: (a − x)² − x² = a² − 2ax, so a² − 2ax = b² − c², giving 2ax = a² + c² − b².',
        },
        {
          label: "Foot formula",
          explanation: 'Hence the foot position in pure sides: x = (a² + c² − b²)/(2a) — no height ever needed to locate the foot.',
        },
        {
          label: "Height recovered",
          explanation: 'Then the first equation returns the height: h² = c² − x², so h = √(c² − x²), and the area is K = ½ · a · h by the triangle machine.',
        },
      ],
      result: 'x = (a² + c² − b²)/(2a), h² = c² − x², and K = ½ · a · h — the altitude algebra closed.',
    },
    {
      kind: 'figure',
      caption: 'The two-Pythagoras system as a picture: the altitude splits the 13-14-15 triangle into the amber right triangle ALB ($x^2 + h^2 = 169$) and the rose right triangle ALC ($(14-x)^2 + h^2 = 225$); the subtraction frees $x = 5$ and Pythagoras returns $h = 12$.',
      svg: geo92FigSys('The altitude splitting the triangle into two shaded right triangles whose equations subtract to give x equals five and h equals twelve.'),
    },
    {
      kind: 'para',
      text: 'Test the system on the flagship before generalising, because every formula this book ships has already run on concrete witnesses. The 13-14-15 triangle on base $a = 14$, with $b = 15$ and $c = 13$: the foot formula gives $x = (196 + 169 - 225)/28 = 140/28 = 5$ — the split 5 and 9 straight from three sides, no construction. Then $h^2 = 169 - 25 = 144$, so $h = 12$, and $K = \\tfrac{1}{2} \\cdot 14 \\cdot 12 = 84$. The same triangle on base $a = 15$ instead (so $b = 13$, $c = 14$): $x = (225 + 196 - 169)/30 = 252/30 = 8.4$, then $h^2 = 196 - 70.56 = 125.44$ and $h = 11.2$, giving $K = \\tfrac{1}{2} \\cdot 15 \\cdot 11.2 = 84$ again. One triangle, three base choices, one area — the invariance is itself evidence that the whole walk is honest, and the harness recomputes every one of those decimals.',
    },
    {
      kind: 'para',
      text: 'The system also carries the OBTUSE case without one change of plan — the case that needed special handling in Lesson 9.1. Take the 4-13-15 triangle on base $a = 4$ (so $b = 15$, $c = 13$): the foot formula returns $x = (16 + 169 - 225)/8 = 72/8 = 9$, and since $9 > 4$ the foot sits FIVE units beyond the near endpoint — an external foot, exactly as the 13-15-4 witness of the last lesson promised. The algebra does not blink: $h^2 = 169 - 81 = 144$, so $h = 12$, and $K = \\tfrac{1}{2} \\cdot 4 \\cdot 12 = 24$, landing on the battery row. The extension triangle beyond the base carries the 5-12-13 triple again — the external foot is 9, the base is 4, and $9 - 4 = 5$ is the overhang that completes the triple. The moral is quiet but real: the foot formula plus Pythagoras is ONE piece of algebra covering every shape of triangle, inside foot or outside, and Heron (next section) will retire even that piece.',
    },
    {
      kind: 'figure',
      caption: 'The AL construction on the flagship: the altitude from A with its foot L splitting the base 14 into $x = 5$ and $14 - x = 9$, the 5-12-13 triple surfacing in the left half and the 9-12-15 triple in the right, and the verdict $K = 84$.',
      svg: geo92FigAL('The thirteen fourteen fifteen triangle with the altitude drawn, the base split five and nine, height twelve, and area eighty-four.'),
    },

    /* -------------------------------------------------------------- */
    /* 4. the AL derivation, part 2: the factorisation                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The derivation, part 2: the factorisation into the s-form' },
    {
      kind: 'para',
      text: 'Part 1 ended at $K = \\tfrac{1}{2}ah$ with $h^2 = c^2 - x^2$ and $x$ expressed in pure sides. Now do to the algebra what we did to triangles in Lesson 9.1: DISSECT it. The difference of squares $c^2 - x^2 = (c-x)(c+x)$ is the crack, and both cracks are about to be pried open by substitution, because $x$ is itself a fraction of pure side lengths. This is the step where the semiperimeter is born — not declared, born — as the four factors refuse to stay asymmetric. Keep the algebra in view line by line; Figure F4 walks the same four steps as boxes, and the derivation block carries them in full formality.',
    },
    {
      kind: 'derivation',
      title: 'From K = ½·a·h to Heron\u2019s s-form',
      statement: 'Claim: substituting the foot formula into K² = ¼a²(c² − x²) and factorising the two differences of squares rewrites the area as K = √(s(s−a)(s−b)(s−c)) — the semiperimeter born mid-algebra.',
      steps: [
        {
          label: "The crack",
          explanation: 'Start from K² = ¼ · a² · h² = ¼ · a² · (c² − x²) = ¼ · a² · (c − x)(c + x) — the difference of squares is the crack.',
        },
        {
          label: "Substitute the foot",
          explanation: 'Substitute x = (a² + c² − b²)/(2a) into c + x and put over the common denominator 2a: c + x = (2ac + a² + c² − b²)/(2a) = ((a + c)² − b²)/(2a).',
        },
        {
          label: "First difference of squares",
          explanation: 'Factor the numerator as a difference of squares: (a + c)² − b² = (a + c + b)(a + c − b) — so c + x = (a + b + c)(a + c − b)/(2a).',
        },
        {
          label: "Second difference of squares",
          explanation: 'Now the other factor: c − x = (2ac − a² − c² + b²)/(2a) = (b² − (a − c)²)/(2a) = (b + a − c)(b − a + c)/(2a).',
        },
        {
          label: "Denominators cancel",
          explanation: 'Multiply the two factors back into K²: the (2a)² denominators cancel the a² exactly, leaving 16K² = (a + b + c)(a + c − b)(a + b − c)(−a + b + c) — four factors, each a signed sum of the sides.',
        },
        {
          label: "The s-form assembles",
          explanation: 'Rewrite each factor as 2s minus twice a side: a + b + c = 2s, −a + b + c = 2(s − a), a + b − c = 2(s − c), a + c − b = 2(s − b); the four 2\u2019s carry the 16 across, and K² = s(s − a)(s − b)(s − c) — Heron\u2019s form, derived.',
        },
      ],
      result: 'K = √(s(s−a)(s−b)(s−c)) — Heron\u2019s form, derived.',
    },
    {
      kind: 'figure',
      caption: 'The factorisation walk as boxes: from $K^2 = \\tfrac{1}{4}a^2(c-x)(c+x)$, through the two difference-of-squares prys on $c+x$ and $c-x$, to $16K^2$ as the four signed side-sums that repackage into $s(s-a)(s-b)(s-c)$.',
      svg: geo92FigFact('Four boxes showing the algebra walk from the area squared to the semiperimeter form of Heron\u2019s formula.'),
    },
    {
      kind: 'para',
      text: 'Check the compact twin on the flagship before moving on: $16K^2 = (13+14+15)(-13+14+15)(13+14-15)(13-14+15) = 42 \\cdot 16 \\cdot 12 \\cdot 14$. Multiply in pairs: $42 \\cdot 16 = 672$ and $12 \\cdot 14 = 168$, then $672 \\cdot 168 = 112896$. Divide by 16: $112896/16 = 7056$, and $\\sqrt{7056} = 84$ — the flagship\u2019s area, third road, same landing. The harness pins the same computation for the 8-15-17 and 9-10-17 witnesses, so the factored form is not a display piece; it is a second, independent face of the same theorem. Note which arithmetic vanished: no surd, no fraction, no altitude — the entire two-Pythagoras campaign has been compressed into one multiplication and one square root, and that compression is precisely what the surveyor was buying.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the witness battery                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The witness battery: the formula at full load' },
    {
      kind: 'para',
      text: 'A formula earns trust the way a bridge earns a load rating: by carrying weight, repeatedly, with the readings published. The battery below is this lesson\u2019s load test — ten triangles spanning every family the examinations ask about: the right triangles (where the leg machine cross-checks instantly), the isosceles pair (5-5-6 and the equilateral), the scalene classics (8-15-17, 9-10-17, 4-13-15, 11-12-13), and the ratio roster that turns a perimeter into an area. Every row of the table is recomputed by the pin harness before a word of prose ships, and every row has a STORY: 9-10-17 shows the semiperimeter offcut collapsing to 1, the smallest nonzero offcut a triangle can carry; 4-13-15 shows an offcut 1 again from a different door; 5-5-6 shows Heron doing the isosceles altitude work in one line.',
    },
    {
      kind: 'table',
      caption: 'The Heron witness battery: s, its three offcuts, and the area — every product and square root recomputed by the run-138 pin harness (scripts/pin_check_geo138.py, 98/98 green) before any prose shipped.',
      head: ['sides a-b-c', 's', 'offcuts s−a, s−b, s−c', 'product s(s−a)(s−b)(s−c)', 'K'],
      rows: [
        ['3-4-5', '6', '3, 2, 1', '36', '6'],
        ['5-12-13', '15', '10, 3, 2', '900', '30'],
        ['5-5-6', '8', '3, 3, 2', '144', '12'],
        ['8-15-17', '20', '12, 5, 3', '3600', '60'],
        ['9-10-17', '18', '9, 8, 1', '1296', '36'],
        ['4-13-15', '16', '12, 3, 1', '576', '24'],
        ['6-6-6 (equilateral)', '9', '3, 3, 3', '243', '9√3 ≈ 15.5884573'],
        ['11-12-13', '18', '7, 6, 5', '3780', '6√105 ≈ 61.4817046'],
        ['13-14-15 (flagship)', '21', '8, 7, 6', '7056', '84'],
        ['60-100-140 (ratio 3:5:7)', '150', '90, 50, 10', '6 750 000', '1500√3 ≈ 2598.0762114'],
      ],
    },
    {
      kind: 'para',
      text: 'The battery also teaches you to READ a triangle before pricing it — the two-second scan that separates craft from substitution. Look at the sides first: is one the sum-difference of the others (9-10-17 carries the near-degenerate fingerprint of offcut 1)? Is the triangle right (a Pythagorean triple means the leg machine wins the duel before it starts)? Is it isosceles (the altitude bisects the base, so either machine runs in one line)? Is it the equilateral (all offcuts equal, the √3 family)? Only when none of the fast patterns fire does the full Heron run begin — and even then the offcut scan tells you whether the product will rationalise (a perfect-square offcut factor) or stay surd. Students who skip the scan pay for it twice: once in wasted arithmetic on a triangle the leg machine would have finished instantly, and once in examination time, which is the only truly non-renewable resource in the room.',
    },
    {
      kind: 'figure',
      caption: 'The three-ways reconciliation on the flagship: the 13-14-15 triangle priced by the altitude road (foot 5/9, $h = 12$), by Heron ($s = 21$, product 7056), and by the hidden triples inside the foot split — three independent roads, one landing at 84.',
      svg: geo92FigThree('The flagship triangle in the centre with the altitude route at eighty-four on the left, the Heron route at eighty-four on the right, and the hidden triples route along the bottom.'),
    },
    {
      kind: 'para',
      text: 'Two rows deserve a second read. The equilateral side 6: the altitude road gives $x = 3$, $h = \\sqrt{27} = 3\\sqrt{3} \\approx 5.1961524$, so $K = \\tfrac{1}{2} \\cdot 6 \\cdot 3\\sqrt{3} = 9\\sqrt{3}$ — and Heron gives $\\sqrt{243}$, which factors as $\\sqrt{81 \\cdot 3} = 9\\sqrt{3}$: the SAME surd from two machineries, decimal $15.5884573$ to seven places. And 11-12-13, the triangle whose surd height ($12\\sqrt{105}/13 \\approx 9.4514$) taxed Lesson 9.1\u2019s altitude road: Heron returns $\\sqrt{3780} = \\sqrt{36 \\cdot 105} = 6\\sqrt{105} \\approx 61.4817046$ with no surd height carried anywhere — the factorisation inside the product did the rationalising for us. That contrast is the first honest data point for the section after next: for this triangle, Heron is not just convenient, it is the cleaner instrument.',
    },
    {
      kind: 'para',
      text: 'The 9-10-17 row deserves its story told, because it is the honest picture of WHY the sides-only machine changed the craft. Run the old altitude road on it: the foot formula gives $x = (17^2 + 9^2 - 10^2)/(2 \\cdot 17) = (289 + 81 - 100)/34 = 270/34 = 135/17$, so the height is $h = \\sqrt{81 - (135/17)^2} = \\sqrt{(23409 - 18225)/289} = \\sqrt{5184/289} = 72/17$ — a FRACTIONAL height, $72/17 \\approx 4.2353$, and the area is $\\tfrac{1}{2} \\cdot 17 \\cdot 72/17 = 36$. Every step legal, every fraction carried by hand, one dropped sign away from ruin at each line. Heron on the same data: $s = 18$, offcuts $9, 8, 1$, product $1296$, root $36$ — four factors, one root, no fraction ever formed. The landing is identical; the error surface is not. That contrast, repeated across the whole battery, is the empirical case for the formula — and the derivation above is the theoretical case: nothing was assumed that the altitude algebra had not already proved.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Reading the offcuts, not just the product',
      text: 'The battery rewards a habit: before reaching for the square root, look at the three offcuts. If one offcut is 1 (9-10-17, 4-13-15), the product is nearly a perfect square and the root is a whole number — the near-degenerate triangles hide clean areas. If all three offcuts are equal (the equilateral), the area is a clean multiple of √3. If the offcuts split into Pythagorean-friendly pairs with s (8-7-6 with 21), expect a whole-number area. The offcuts are the triangle\u2019s fingerprint; Heron\u2019s square root is just the fingerprint reader.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the craft: surds, rationalisation, and the method duel      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The craft: surd areas and the method duel' },
    {
      kind: 'para',
      text: 'When the product under the root is not a perfect square, the area is a SURD — an exact irrational number — and the craft is to leave it exact and decimal it HONESTLY. The discipline this shelf banked in Advanced Algebra applies verbatim: factor the product, pull every perfect square out of the root, and leave one square-free survivor. $\\sqrt{243} = \\sqrt{81 \\cdot 3} = 9\\sqrt{3}$. $\\sqrt{3780} = \\sqrt{36 \\cdot 105} = 6\\sqrt{105}$. $\\sqrt{6\\,750\\,000} = \\sqrt{2\\,250\\,000 \\cdot 3} = 1500\\sqrt{3}$ — and that last one is not a textbook curio but the answer to a real examination archetype: a triangular plot whose sides are in the ratio $3 : 5 : 7$ with perimeter 300 m. The parts machine divides 300 by $3+5+7 = 15$ to get 20 per part, the sides are 60, 100, 140, the semiperimeter is 150, the offcuts are 90, 50, 10, the product is $150 \\cdot 90 \\cdot 50 \\cdot 10 = 6\\,750\\,000$, and the area is $1500\\sqrt{3}$ m² — $2598.0762114$ to seven decimal places. Both forms are THE answer: the surd is the exact one, the decimal is the witness that the arithmetic really ran.',
    },
    {
      kind: 'figure',
      caption: 'The ratio roster at scale: the 60-100-140 triangle drawn true to scale with the parts machine beside it — 300 ÷ 15 = 20 per part, sides 60 · 100 · 140, and Heron pricing $K = 1500\\sqrt{3} \\approx 2598.0762114$ in one stroke.',
      svg: geo92FigRatio('The sixty one hundred one hundred forty triangle drawn to scale with the ratio machine and the Heron computation to fifteen hundred root three.'),
    },
    {
      kind: 'para',
      text: 'Now the method DUEL, because an honest craft knows when NOT to use its newest tool. Heron wins when the height is missing or ugly: three sides given (the survey plot), or a scalene triangle whose altitude is a surd you would carry through five further computations (11-12-13 — Heron\u2019s $6\\sqrt{105}$ beats the altitude road\u2019s $\\tfrac{12\\sqrt{105}}{13} \\cdot \\tfrac{13}{2}$ both for effort and for error surface). The altitude route wins when the triangle is RIGHT: for legs $p$, $q$ about the right angle, $K = \\tfrac{1}{2}pq$ is ONE multiplication against Heron\u2019s four-factor product — and the 3-4-5 row shows both instruments agreeing at 6. The isosceles case is a coin toss done honestly: 5-5-6 by altitude is drop, halve, Pythagoras ($h = 4$, $K = 12$); by Heron it is $s = 8$, offcuts 3-3-2, $\\sqrt{144} = 12$ — one line each, and the harness carries both. The skill the examinations reward is not loyalty to a formula but the two-second audit: WHAT is given, and which machine eats those inputs with the least ceremony.',
    },
    {
      kind: 'list',
      ordered: false,
      marker: 'roman',
      items: [
        'Given three sides and nothing else — run Heron; the altitude road needs a construction the data does not license.',
        'Given a right triangle\u2019s legs — run ½ · leg · leg; Heron would be four factors doing one multiplication\u2019s job.',
        'Given base and height in any triangle — run ½ · b · h; the data is already shaped for the machine.',
        'Given an isosceles triangle\u2019s sides — either road is one line; pick the one whose arithmetic you can check in your head.',
        'Given a ratio or a perimeter — convert to sides first (the parts machine), then let Heron take the whole product in one stroke.',
        'Given an area and asked for a side — run Heron BACKWARDS: set K, keep the offcuts symbolic, and solve for what is missing.',
      ],
    },

    /* -------------------------------------------------------------- */
    /* 7. exam archetypes and the honest doors                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The examination archetypes, re-authored' },
    {
      kind: 'para',
      text: 'Three question families own the marks in this territory, and each deserves its own worked shape — re-authored here from the archetype structure, never copied from any source. FAMILY 1, sides-plus-perimeter: two sides and the perimeter are given, and the third side must be RECONSTRUCTED before any formula runs. Take sides 6 m and 10 m with perimeter 30 m: the third side is $30 - 6 - 10 = 14$, then $s = 15$ and the offcuts are $9, 5, 1$ — product $15 \\cdot 9 \\cdot 5 \\cdot 1 = 675$, area $\\sqrt{675} = 15\\sqrt{3} \\approx 25.9807621$ m². The family\u2019s whole trick is the reconstruction beat; students who skip it and try to run Heron on three of the four numbers produce garbage that no root can rescue. FAMILY 2, ratio-to-area: the 3:5:7 roster above is the archetype — convert, then price. FAMILY 3, area-to-side (Heron run backwards): an equilateral park has area $25\\sqrt{3} \\approx 43.3012702$ m²; since an equilateral of side $a$ has area $\\tfrac{\\sqrt{3}}{4}a^2$, we get $a^2 = 100$ and $a = 10$ m — and Heron verifies: $s = 15$, offcuts $5, 5, 5$, product $1875 = 625 \\cdot 3$, root $25\\sqrt{3}$. Both doors, one landing, the reconciliation habit doing quiet work.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the triangular park: sides, perimeter, area, fencing',
      steps: [
        'Now reconstruct the missing side: the park has two sides 6 m and 10 m and perimeter 30 m, so the third side is 30 − 6 − 10 = 14 m.',
        'So the semiperimeter is s = 30/2 = 15, and the three offcuts are 15 − 6 = 9, 15 − 14 = 1 and 15 − 10 = 5.',
        'Hence the product is 15 · 9 · 5 · 1 = 675, and K = √675 = √(225 · 3) = 15√3 ≈ 25.9807621 m².',
        'Now the fencing rider: fence posts every 2 m around the whole perimeter need 30/2 = 15 posts.',
        'Therefore the park prices at 15√3 square metres and fences with 15 posts — two instruments, one run.',
      ],
      answer: '15√3 ≈ 25.9807621 m²; 15 posts',
    },
    {
      kind: 'para',
      text: 'A word on DECIMAL DISCIPLINE, because the examination punishes its absence more than any other slip in this territory. The exact surd and the decimal witness are different ANIMALS doing different jobs. The exact form $6\\sqrt{105}$ is the answer: it factors cleanly, it can be squared to recover $3780$, it can be compared with other surds, and it survives every later computation unchanged. The seven-decimal witness $61.4817046$ is EVIDENCE: it proves the arithmetic actually ran, it lets a reader verify the root at a calculator, and it anchors the magnitude. What decimals must NEVER do is replace the exact form — a student who answers \'about 61.5\' has thrown away the factorisation, the verifiability and half the marks. The craft standard on this shelf: carry the surd exact, quote the decimal to seven places as a witness, and round NOWHERE else. The same discipline that banked √105 in Advanced Algebra applies verbatim here — the tools change, the honesty does not.',
    },
    {
      kind: 'para',
      text: 'The method duel also has a COMPOSITE face worth naming, because real exam problems rarely hand you one triangle alone. When a figure mixes a rectangle with a triangular cap, or a field with a triangular annex, the audit runs per REGION: price each piece with the machine its own inputs license, then let additivity do the joining — the same postulate that priced the L-shape and the garden in Lesson 9.1. The flywheel wall below shows the pattern: rectangle by $b \\times h$, equilateral cap by Heron (three equal sides, all offcuts equal, one clean surd), sum, done. What is FORBIDDEN is mixing inputs across regions — borrowing the rectangle\'s height as if it were the triangle\'s, or running Heron on a side list that belongs to two different regions. The piece boundaries are the formula boundaries, and the additivity postulate is the only bridge.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the flywheel wall: a composite priced by Heron and the rectangle machine',
      steps: [
        'Now decompose the wall plate: a 4 m × 3 m rectangle carries an equilateral triangular cap of side 4 m along its top.',
        'So the rectangle prices 4 × 3 = 12 m² by the Lesson 9.1 machine.',
        'Hence the cap prices by Heron: s = 6, offcuts 2, 2, 2, product 48, K = √48 = 4√3 ≈ 6.9282032 m².',
        'Now add the regions — additivity, the same postulate as always: 12 + 4√3 ≈ 18.9282032 m².',
        'Therefore the whole plate is 12 + 4√3 square metres, exact and decimalled, both regions priced by their own machines.',
      ],
      answer: '12 + 4√3 ≈ 18.9282032 m²',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the survey plot with the obtuse corner: one algebra, external foot included',
      steps: [
        'Now the plot arrives as sides 4 m, 13 m and 15 m — no angles, no heights, the raw survey data.',
        'So the semiperimeter is s = (4 + 13 + 15)/2 = 16, and the offcuts are 12, 3 and 1.',
        'Hence Heron prices it blind: 16 · 12 · 3 · 1 = 576 and K = √576 = 24 m².',
        'Now the cross-check with the obtuse algebra: the foot of the altitude sits at x = (16 + 169 − 225)/8 = 9 — five units OUTSIDE the 4 m base — and h² = 169 − 81 = 144 gives h = 12.',
        'Therefore ½ · 4 · 12 = 24 m² confirms Heron, and the external foot cost the computation nothing.',
      ],
      answer: '24 m² (Heron blind, altitude cross-checked with external foot)',
    },
    {
      kind: 'para',
      text: 'Beyond the three families sit the doors — generalizations named honestly, walked to their sanity checks, and left UNPROVED with the proof named as future shelf territory. The first door is Brahmagupta\u2019s: a cyclic quadrilateral (all four vertices on one circle) with sides $a, b, c, d$ has area $K = \\sqrt{(s-a)(s-b)(s-c)(s-d)}$ — Heron\u2019s pattern with one side more and no factor of $s$ outside the root. The sanity anchor is the rectangle: a 6 × 8 rectangle is cyclic (every rectangle is — its vertices sit on the circle whose diameter is the diagonal), so Brahmagupta must return its own area: $s = 14$, product $(14-6)(14-8)(14-6)(14-8) = 8 \\cdot 6 \\cdot 8 \\cdot 6 = 2304$, root $48$ — exactly $6 \\times 8$. The door works on the anchor; the full proof rides on Ptolemy\u2019s theorem and waits for the circle-theorems shelf to be fully banked. The second door is the cosine law road: with trigonometry, $b^2 = a^2 + c^2 - 2ac\\cos B$ and the area becomes $\\tfrac{1}{2}ac\\sin B$ — Trigonometry\u2019s territory, named and left closed.',
    },
    {
      kind: 'figure',
      caption: 'The Brahmagupta door with its sanity anchor: the 6 × 8 rectangle inscribed in its circumcircle, where Brahmagupta\u2019s four-offcut pattern returns exactly the rectangle\u2019s own area 48 — and the general cyclic door priced on sides 5-6-7-8 at √1680 = 2√420 ≈ 40.9878031, labelled a door, not a theorem.',
      svg: geo92FigBrah('The six by eight rectangle in its circumcircle as the sanity anchor for Brahmagupta, and the cyclic quadrilateral formula with the five six seven eight witness.'),
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam shape of this lesson',
      text: 'The starred marks live in four places. (1) SIDES-PLUS-PERIMETER: reconstruct the third side FIRST — the skipped reconstruction beat is the single most common shipwreck. (2) THE METHOD AUDIT: questions hand you a right triangle and watch for Heron abuse, or hand three sides and watch for an invented height. (3) SURD AREAS: leave 6√105 exact, decimal it to seven places only as a witness — mark schemes pay for BOTH forms. (4) OFFCUT ARITHMETIC: the product s(s−a)(s−b)(s−c) rewards neat factorisation (√3780 → 6√105) and punishes decimal drift. And the theory questions ask WHY the formula has no preferred base (the product is symmetric) and what the offcuts mean (the tangent-length fingerprint).',
    },
    {
      kind: 'para',
      text: 'A closing craft note on EXAM-STYLE HONESTY, the house rule of this shelf. Some exercises below are labelled by their shape: they are the archetypes the boards and the aptitude papers actually ask — sides-plus-perimeter reconstructions, ratio rosters, method-audit traps — and they are labelled as such so you can recognise the family in the wild. But every number in them is OURS: re-authored, recomputed, and pinned by the harness before shipping. Nothing is copied from any source; the archetypes are common property of the craft, the specific triangles, perimeters, ratios and rupees are this book\'s own. When an exercise says an examination would ask it this way, that is a claim about the SHAPE of the question — and when it shows a wrong option marked as the classic trap, the trap is the one the mark schemes genuinely report year after year: the slant-for-height swap, the skipped reconstruction, the offcut dropped from the product. Learn the traps here and the real papers hold no surprises.',
    },
    {
      kind: 'para',
      text: 'One door forward closes the lesson. Everything here priced REGIONS with straight edges — and the circle has been waiting since Chapter 7 with its sectors and segments, the regions bounded by arcs. The honest question Heron\u2019s story leaves open is the one Lesson 9.1 already flagged: WHERE does $\\pi r^2$ come from? Not from the two area postulates alone — a circle cannot be tiled by unit squares — but from a LIMIT argument that this shelf will meet for the first time in the next lesson, with Archimedes\u2019 polygon doubling doing the work. The additivity postulate will price every composite of circles and polygons; the limit will price the circle itself. Bring the offcut habit with you: the next lesson\u2019s machines, too, will be read through their factor structure.',
    },
    /* -------------------------------------------------------------- */
    /* 8. self-check quiz — key [4, 1, 0, 2, 3]                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Heron\u2019s formula prices the 8-15-17 triangle as…',
          options: [
            '√(20 · 12 · 5) — the three offcuts alone suffice under the root',
            '½ · 15 · 8 — the longest side times another side, no root needed',
            '(8 + 15 + 17)/2 = 20 — half the perimeter IS the area',
            '√(20 + 12 + 5 + 3) — the offcuts ADD under the root',
            '√(20 · 12 · 5 · 3) = √3600 = 60 — s times its three offcuts, all four factors multiplied',
          ],
          answer: 4,
          explain: 's = 20 and the offcuts are 12, 5, 3; the formula multiplies ALL FOUR factors and takes one square root: √3600 = 60 (which cross-checks instantly — 8² + 15² = 289 = 17², so the leg machine gives ½·8·15 = 60). Option (a) dropped the factor s. Option (b) is a legal-looking illegal product. Option (c) confuses the semiperimeter with the area. Option (d) added under a root that multiplies.',
        },
        {
          q: 'The semiperimeter offcuts s−a, s−b, s−c of the 11-12-13 triangle are…',
          options: [
            '11, 12, 13 — the sides themselves come back as the offcuts',
            '7, 6, 5 — each side subtracted from s = 18',
            '18, 18, 18 — three copies of the semiperimeter',
            '6, 6, 6 — each side halved',
            '9, 4, 1 — the sides squared and subtracted from 121',
          ],
          answer: 1,
          explain: 's = (11 + 12 + 13)/2 = 18, so the offcuts are 18 − 11 = 7, 18 − 12 = 6, 18 − 13 = 5 — and 18·7·6·5 = 3780, whose root is 6√105 ≈ 61.4817046. Option (a) forgets the subtraction entirely. Option (c) confuses s with its offcuts. Option (d) halves instead of subtracting. Option (e) invents a squared machinery no lesson taught.',
        },
        {
          q: 'A right triangle with legs 9 and 12 about the right angle arrives. The fastest HONEST area instrument is…',
          options: [
            '½ · 9 · 12 = 54 — the legs are base and height at once; Heron would spend four factors doing one multiplication\u2019s job',
            'Heron first — always run the newest formula on every input',
            'the hypotenuse 15 times a leg — the hypotenuse is a fine height',
            'the average of the three sides, times two',
            'the perimeter squared, divided by four',
          ],
          answer: 0,
          explain: 'In a right triangle the legs are simultaneously base and height, so ½·9·12 = 54 in one move — this is exactly the method-duel verdict of the lesson. Heron works too (s = 18, offcuts 9, 6, 3 → √2916 = 54) but spends four factors to reach the same landing. Option (b) is loyalty, not craft. Option (c) uses the hypotenuse as a leg — wrong by definition. Options (d) and (e) are machines nobody proved.',
        },
        {
          q: 'Two sides of a triangular plot are 6 m and 10 m and the perimeter is 30 m. The area is…',
          options: [
            '√(15 · 9 · 5) — two offcuts suffice when a side is missing',
            '30 m² — the perimeter itself, since all three sides are known',
            '15√3 ≈ 25.9807621 m² — reconstruct the third side 14 first, then s = 15 and 15·9·5·1 = 675',
            '6√105 ≈ 61.4817046 m² — the battery\u2019s 11-12-13 row, recycled',
            '1500√3 ≈ 2598.0762114 m² — the ratio roster\u2019s answer, scaled up',
          ],
          answer: 2,
          explain: 'The reconstruction beat comes FIRST: third side = 30 − 6 − 10 = 14, then s = 15, offcuts 9, 5, 1, product 675, and √675 = 15√3 ≈ 25.9807621. Option (a) dropped the offcut 1 — and every offcut multiplies. Option (b) is a category error: perimeter is a length, area is squared. Option (c) skipped the reconstruction — running Heron on the wrong trio of numbers is the archetype\u2019s classic shipwreck, and the skipped beat is exactly where the mark scheme splits the two. Options (d) and (e) quote the battery\u2019s OTHER rows — recognising whose answer is whose is part of the craft.',
        },
        {
          q: 'Brahmagupta\u2019s door, honestly stated in this lesson, is…',
          options: [
            'a proved theorem pricing ALL quadrilaterals from their sides',
            'a four-sided variant of the triangle machine, proved here in full',
            'exactly Heron\u2019s formula with s moved outside the root',
            'the cyclic-quadrilateral area K = √((s−a)(s−b)(s−c)(s−d)) — named, sanity-checked on the rectangle (it returns 48 for 6 × 8), but NOT proved here',
            'a definition of what a circle is, needed before sectors',
          ],
          answer: 3,
          explain: 'The door is REAL for cyclic quadrilaterals (vertices on one circle) and this lesson walks its sanity anchor — the 6 × 8 rectangle, where the pattern returns exactly the rectangle\u2019s own area 48 — but the proof (via Ptolemy) is named as future shelf territory, not smuggled in. Option (a) overclaims: general quadrilaterals are NOT fixed by their sides. Option (b) claims a proof the lesson never ran. Option (c) misstates the pattern — no bare s factor sits outside the root. Option (e) confuses a generalization door with the circle\u2019s definition.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 9. exercises — 15, levels L1–L6                                */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Practice exercises',
      sets: [
        { level: 'L1', questions: [
          {
                    q: 'Run Heron\u2019s formula on the 3-4-5 triangle, showing s, all three offcuts, the product and the root — then cross-check with the right-triangle leg machine.',
                    solution: [
                'Now the semiperimeter: s = (3 + 4 + 5)/2 = 6.',
                'So the offcuts are s − 3 = 3, s − 4 = 2, s − 5 = 1.',
                'Hence the product is 6 · 3 · 2 · 1 = 36 and K = √36 = 6.',
                'Now the cross-check: 3² + 4² = 25 = 5², so the triangle is right with legs 3 and 4, and ½ · 3 · 4 = 6 — the two instruments agree.',
                      ],
          answer: 'K = 6 (both roads)',
                  },
          {
                    q: 'An isosceles triangle has two sides of 5 cm and a base of 6 cm. Price it by Heron, then by the altitude road, and confirm the two landings.',
                    solution: [
                'Now Heron: s = (5 + 5 + 6)/2 = 8, offcuts 3, 3, 2.',
                'So the product is 8 · 3 · 3 · 2 = 144 and K = √144 = 12 cm².',
                'Hence the altitude road: the foot bisects the base into 3 and 3, and h² = 5² − 3² = 16, so h = 4.',
                'Now ½ · 6 · 4 = 12 cm² — one line each, one landing; the isosceles case is the coin toss the lesson described.',
                      ],
          answer: '12 cm² (both roads)',
                  },
          {
                    q: 'For the flagship 13-14-15 triangle, compute s and all three offcuts WITHOUT finding the area, and state the product s(s−a)(s−b)(s−c).',
                    solution: [
                'Now the semiperimeter: s = (13 + 14 + 15)/2 = 42/2 = 21.',
                'So the offcuts are 21 − 13 = 8, 21 − 14 = 7, 21 − 15 = 6.',
                'Hence the product is 21 · 8 · 7 · 6: in pairs, 21 · 8 = 168 and 7 · 6 = 42, so 168 · 42 = 7056.',
                'Therefore the battery\u2019s flagship row is pinned: product 7056, and the next exercise takes the root.',
                      ],
          answer: 's = 21, offcuts 8, 7, 6, product 7056',
                  },
        ] },
        { level: 'L2', questions: [
          {
                    q: 'Run Heron\u2019s formula on the 5-12-13 triangle and explain why the answer was never in doubt.',
                    solution: [
                'Now the semiperimeter: s = (5 + 12 + 13)/2 = 15, offcuts 10, 3, 2.',
                'So the product is 15 · 10 · 3 · 2 = 900 and K = √900 = 30.',
                'Hence the no-doubt part: 5² + 12² = 25 + 144 = 169 = 13², so the triangle is right and the leg machine gives ½ · 5 · 12 = 30 instantly.',
                'Now both instruments read 30 — the battery\u2019s cleanest reconciliation.',
                      ],
          answer: 'K = 30',
                  },
          {
                    q: 'The 8-15-17 triangle: verify it is right, then price it BOTH by the leg machine and by Heron, quoting every factor.',
                    solution: [
                'Now the right-angle check: 8² + 15² = 64 + 225 = 289 = 17² — right, with legs 8 and 15.',
                'So the leg machine: K = ½ · 8 · 15 = 60.',
                'Hence Heron: s = (8 + 15 + 17)/2 = 20, offcuts 12, 5, 3, product 20 · 12 · 5 · 3 = 3600, root 60.',
                'Therefore the two roads land together at 60 — the factored-form twin (16 · 3600 = 57600, four side-sums 40·24·10·6 = 57600) also agrees.',
                      ],
          answer: 'K = 60 (both roads)',
                  },
          {
                    q: 'Use the compact factored form 16K² = (a+b+c)(−a+b+c)(a+b−c)(a+c−b) on the 9-10-17 triangle and recover K.',
                    solution: [
                'Now the four side-sums: 9 + 10 + 17 = 36; −9 + 10 + 17 = 18; 9 + 10 − 17 = 2; 9 − 10 + 17 = 16.',
                'So 16K² = 36 · 18 · 2 · 16 = 648 · 32 = 20736.',
                'Hence K² = 20736/16 = 1296 and K = √1296 = 36.',
                'Now the s-form agrees: s = 18, offcuts 9, 8, 1, product 1296 — the twin faces of one theorem, and the battery row confirmed.',
                      ],
          answer: 'K = 36',
                  },
        ] },
        { level: 'L3', questions: [
          {
                    q: 'Price the 4-13-15 triangle by Heron, quoting s, the offcuts and the factorisation of the product.',
                    solution: [
                'Now the semiperimeter: s = (4 + 13 + 15)/2 = 16, offcuts 12, 3, 1.',
                'So the product is 16 · 12 · 3 · 1 = 576.',
                'Hence K = √576 = 24 — a whole number, because the offcut 1 signals a near-degenerate triangle hiding a clean area.',
                'Now the offcut-reading habit pays: one offcut of 1 meant the root would be a whole number before we ever took it.',
                      ],
          answer: 'K = 24',
                  },
          {
                    q: 'An equilateral triangle has side 6. Price it by Heron, rationalise the surd, and cross-check by the altitude road (quote the height to seven decimals).',
                    solution: [
                'Now Heron: s = 9, offcuts 3, 3, 3, product 9 · 27 = 243.',
                'So K = √243 = √(81 · 3) = 9√3 — the rationalised exact form.',
                'Hence the decimal witness: 9√3 ≈ 15.5884573.',
                'Now the altitude road: x = 3, h = √(36 − 9) = √27 = 3√3 ≈ 5.1961524, so K = ½ · 6 · 3√3 = 9√3 — the same surd from two machineries.',
                      ],
          answer: 'K = 9√3 ≈ 15.5884573',
          figures: [{
                        caption: 'The witness triangle to scale: the 13-14-15 flagship with its Heron battery beside it — s = 21, offcuts 8, 7, 6, product 7056, root 84, and the altitude cross-check riding at ½ · 14 · 12.',
                        svg: geo92FigScale('The thirteen fourteen fifteen triangle at scale with the Heron battery to eighty-four and the altitude cross-check.'),
                      }],
                  },
          {
                    q: 'Price the flagship 13-14-15 by Heron and reconcile with the altitude road of Lesson 9.1 (foot 5/9, h = 12).',
                    solution: [
                'Now Heron: s = 21, offcuts 8, 7, 6, product 7056, root 84.',
                'So the altitude road: x = (14² + 13² − 15²)/(2·14) = 140/28 = 5, h² = 169 − 25 = 144, h = 12, K = ½ · 14 · 12 = 84.',
                'Hence the reconciliation: two instruments of completely different construction, one landing at 84.',
                'Now note what Heron SKIPPED: no foot, no triple, no height — the sides alone carried the whole campaign.',
                      ],
          answer: 'K = 84 (both roads)',
                  },
        ] },
        { level: 'L4', questions: [
          {
                    q: 'Price the 11-12-13 triangle by Heron, rationalising √3780 completely — then explain why this triangle is Heron\u2019s showcase against the altitude road.',
                    solution: [
                'Now the semiperimeter: s = 18, offcuts 7, 6, 5, product 18 · 7 · 6 · 5 = 3780.',
                'So the factorisation: 3780 = 36 · 105, hence √3780 = 6√105.',
                'Hence the exact area K = 6√105 ≈ 61.4817046.',
                'Now the showcase part: the altitude road returns the SURD height 12√105/13 ≈ 9.4514 and then K = ½ · 13 · 12√105/13 = 6√105 — the same answer, but only after carrying a surd height through the algebra.',
                'Therefore Heron is not merely convenient here; it is the cleaner instrument — the product\u2019s internal factorisation did the rationalising for us.',
                      ],
          answer: 'K = 6√105 ≈ 61.4817046',
                  },
          {
                    q: 'A triangular plot has sides in the ratio 3 : 5 : 7 and perimeter 300 m. Find the sides, then the area — exact form and seven-decimal witness.',
                    solution: [
                'Now the parts machine: 3 + 5 + 7 = 15 parts, so one part is 300/15 = 20.',
                'So the sides are 60, 100 and 140 m, and s = 300/2 = 150.',
                'Hence the offcuts are 90, 50, 10 and the product is 150 · 90 · 50 · 10 = 6 750 000.',
                'Now the rationalisation: 6 750 000 = 2 250 000 · 3, so K = √6 750 000 = 1500√3 ≈ 2598.0762114 m².',
                'Therefore the plot prices at 1500√3 square metres — exact form carried, decimal witness quoted.',
                      ],
          answer: 'K = 1500√3 ≈ 2598.0762114 m²',
                  },
        ] },
        { level: 'L5', questions: [
          {
                    q: 'An equilateral park has area 25√3 ≈ 43.3012702 m². Find its side by running Heron BACKWARDS, and verify the side by running Heron forwards.',
                    solution: [
                'Now the backwards run: an equilateral of side a has s = 3a/2 and all three offcuts equal a/2.',
                'So Heron\u2019s product is (3a/2)(a/2)³ = 3a⁴/16, and K² = 3a⁴/16 forces K = (√3/4)a² — the equilateral machine.',
                'Hence (√3/4)a² = 25√3 gives a² = 100 and a = 10 m.',
                'Now the forwards verification: s = 15, offcuts 5, 5, 5, product 1875 = 625 · 3, root 25√3 — the park\u2019s own area, landing closed.',
                      ],
          answer: 'side a = 10 m (verified forwards)',
                  },
          {
                    q: 'Price the 13-14-15 flagship THREE ways in full: (i) the altitude road with the foot algebra, (ii) Heron\u2019s product, (iii) the hidden-triples split — and state what the triple landing certifies.',
                    solution: [
                'Now road (i): x = (196 + 169 − 225)/28 = 5, h² = 169 − 25 = 144, h = 12, K = ½ · 14 · 12 = 84.',
                'So road (ii): s = 21, offcuts 8, 7, 6, product 7056, root 84.',
                'Hence road (iii): the foot splits 14 into 5 and 9, and the halves carry the triples 5-12-13 and 9-12-15 — ½ · 5 · 12 + ½ · 9 · 12 = 30 + 54 = 84.',
                'Now the certificate: three roads of independent construction (altitude algebra, four-factor product, composite additivity) all return 84 — the reconciliation habit proving the machinery, not just the answer.',
                      ],
          answer: '84 by all three roads',
          figures: [{
                        caption: 'The AL algebra walk beside the flagship triangle: the two Pythagoras equations, the subtraction to x = 5, the height recovery to h = 12, and the landing K = 84 — the walk road (i) runs, recomputed line by line.',
                        svg: geo92FigWalk('The five step algebra walk from the two Pythagoras equations to the area eighty-four beside the small flagship triangle.'),
                      }],
                  },
        ] },
        { level: 'L6', questions: [
          {
                    q: 'THE INVARIANCE AUDIT: the 13-14-15 triangle priced on base 14 gives K = 84. Price the SAME triangle on base 15 and on base 13 via the foot formula, quote every foot and height, and explain what the triple landing certifies about the area concept itself.',
                    solution: [
                'Now base 15 (b = 13, c = 14): x = (225 + 196 − 169)/30 = 252/30 = 8.4, h² = 196 − 70.56 = 125.44, h = 11.2.',
                'So K = ½ · 15 · 11.2 = 84 — the first re-pricing lands on the same number.',
                'Hence base 13 (b = 14, c = 15): x = (169 + 225 − 196)/26 = 198/26 = 99/13 ≈ 7.6154, h² = 225 − (99/13)² = (38025 − 9801)/169 = 28224/169, h = 168/13 ≈ 12.9257, and K = ½ · 13 · 168/13 = 84.',
                'Now the certificate: the area is a property of the REGION, not of the base label — three different feet (5, 8.4, 99/13), three different heights (12, 11.2, 168/13), one area.',
                'Therefore any walk that returns a different number for the same triangle has made an arithmetic slip, never a conceptual discovery — invariance is the error detector the exercises keep using.',
                      ],
          answer: '84 on every base choice (feet 5, 8.4, 99/13; heights 12, 11.2, 168/13)',
          figures: [{
                        caption: 'The invariance roster: the same 13-14-15 triangle drawn true to scale on three base choices, each priced by its own foot and height, all three landings at 84.',
                        svg: geo92FigInvar('Three small true-to-scale triangles of the same shape priced on base fourteen, fifteen and thirteen, all returning eighty-four.'),
                      }],
                  },
          {
                    q: 'THE HONEST DOOR: (i) verify on the 6 × 8 rectangle that Brahmagupta\u2019s cyclic pattern returns the rectangle\u2019s own area; (ii) price the cyclic quadrilateral with sides 5, 6, 7, 8 by the door; (iii) explain why the rectangle is a legitimate sanity anchor and what exactly remains unproved.',
                    solution: [
                'Now the anchor: the rectangle 6 × 8 is cyclic (all four vertices on the circle whose diameter is the 10-diagonal), so Brahmagupta MUST return its own area if the door is honest.',
                'So run it: s = (6 + 8 + 6 + 8)/2 = 14, product (14−6)(14−8)(14−6)(14−8) = 8 · 6 · 8 · 6 = 2304, root 48 = 6 × 8 — the anchor holds.',
                'Hence the general run: sides 5, 6, 7, 8 give s = 13 and product 8 · 7 · 6 · 5 = 1680, so K = √1680 = 2√420 ≈ 40.9878031.',
                'Now what remains unproved: THAT the four-offcut pattern holds for EVERY cyclic quadrilateral — the lesson verified the pattern on the rectangle and on one more cyclic case, but the general proof rides on Ptolemy\u2019s theorem and is named, not smuggled.',
                'Therefore the door is used exactly as labelled: a verified pattern carried as a door, with its proof owed to the circle-theorems shelf.',
                      ],
          answer: 'anchor 48 ✓; K = 2√420 ≈ 40.9878031; general proof unproved here',
                  },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. terms + formula cards                                      */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'semiperimeter (s)', def: 'half the perimeter, s = (a + b + c)/2 — the semiperimeter whose three offcuts carry Heron\u2019s product' },
        { term: 'offcuts (s−a, s−b, s−c)', def: 'each side subtracted from the semiperimeter — the three factors beside s under the root, and (via the incircle) the triangle\u2019s tangent-length fingerprint' },
        { term: 'Heron\u2019s formula', def: 'K = √(s(s−a)(s−b)(s−c)) — the area from three sides alone; derived here from the altitude algebra, not announced' },
        { term: 'two-Pythagoras system', def: 'the pair x² + h² = c² and (a − x)² + h² = b² whose subtraction frees the foot x = (a² + c² − b²)/(2a) and returns h' },
        { term: 'foot formula', def: 'x = (a² + c² − b²)/(2a) — the altitude foot located in pure sides, valid for inside and outside feet alike' },
        { term: 'factored twin', def: '16K² = (a+b+c)(−a+b+c)(a+b−c)(a+c−b) — Heron\u2019s form without the semiperimeter named; the computational-library face' },
        { term: 'surd area', def: 'an exact irrational area (9√3, 6√105, 1500√3) — carried in exact form with a seven-decimal witness quoted honestly' },
        { term: 'rationalisation', def: 'pulling perfect squares out of the root: √3780 = √(36·105) = 6√105 — the craft that keeps surd areas exact' },
        { term: 'the method duel', def: 'the honest audit of WHICH machine eats the given inputs with least ceremony — Heron for sides-only and surd heights, ½·leg·leg for right triangles' },
        { term: 'Brahmagupta\u2019s door', def: 'the cyclic-quadrilateral generalization K = √((s−a)(s−b)(s−c)(s−d)) — sanity-checked on the rectangle (48) and named as unproved here' },
        { term: 'degenerate triangle', def: 'sides whose triangle inequality is tight — the offcut s − (longest side) collapses to 0 and the area is genuinely zero; Heron\u2019s product flags the flat case before any root' },
        { term: 'inradius (r = K/s)', def: 'the radius of the incircle, the circle tangent to all three sides — Heron\u2019s area divided by the semiperimeter, the bridge between the offcuts and the tangent picture' },
        { term: 'parts machine', def: 'the ratio-to-sides conversion — divide the perimeter by the sum of the ratio parts, multiply each part back; the standard pre-beat of the ratio rosters' },
        { term: 'invariance of area', def: 'one triangle, any base choice, one area — the certificate that all honest walks land together and disagreement means arithmetic error' },
      ],
    },
        {
      kind: 'formula',
      name: 'Heron\u2019s formula',
      latex: 'K = \\sqrt{s(s-a)(s-b)(s-c)}',
      note: 's = (a+b+c)/2 — the sides-only machine, derived from the altitude algebra',
    },
    {
      kind: 'formula',
      name: 'semiperimeter',
      latex: 's = \\dfrac{a+b+c}{2}',
      note: 'half the perimeter; the offcuts live in it',
    },
    {
      kind: 'formula',
      name: 'foot formula',
      latex: 'x = \\dfrac{a^2 + c^2 - b^2}{2a}',
      note: 'the altitude foot from pure sides; h² = c² − x² follows',
    },
    {
      kind: 'formula',
      name: 'factored twin',
      latex: '16K^2 = (a+b+c)(-a+b+c)(a+b-c)(a+c-b)',
      note: 'the same theorem without naming s — each factor is 2s minus twice a side',
    },
    {
      kind: 'formula',
      name: 'right-triangle fast lane',
      latex: 'K = \\tfrac{1}{2}(\\text{leg}_1)(\\text{leg}_2)',
      note: 'when the triangle is right, one multiplication beats four factors',
    },
    {
      kind: 'formula',
      name: 'equilateral machine',
      latex: 'K = \\dfrac{\\sqrt{3}}{4}a^2',
      note: 'Heron with all offcuts equal — the backwards run finds sides from areas',
    },
    {
      kind: 'formula',
      name: 'Brahmagupta\u2019s door',
      latex: 'K = \\sqrt{(s-a)(s-b)(s-c)(s-d)}',
      note: 'cyclic quadrilaterals only; sanity anchor 6 × 8 → 48; proof owed to Ptolemy',
    },
  ],
}

/* -- APPEND TAIL (sections land above this line) -- */
