import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — deep blue family,   */
/* hue-shifted to the areas chapter)                                   */
/* ------------------------------------------------------------------ */
const c91 = {
  ink: '#1e3a8a', // primary text — deep blue ink
  mid: '#2563eb', // mid blue — axes, shapes, structure
  teal: '#0e7490', // captions, secondary structure, parallels
  amber: '#d97706', // heights, moved pieces, connectors
  orange: '#ea580c', // ticks, highlights, key values
  red: '#dc2626', // right angles, the stalled case
  green: '#16a34a', // verdicts, equal-area certificates
  panel: '#dbeafe', // blue tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#bfdbfe', // light separators (bar fills)
  faint: '#93c5fd', // faint grids, arcs
  white: '#ffffff',
  paper: '#eff6ff',
}
const f91 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo91 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo91Txt = (
  x: number, y: number, s: string,
  size = 13, color = c91.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f91}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo91Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c91.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo91Dot = (x: number, y: number, color = c91.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo91Poly = (
  pts: number[][], fill: string, opacity: number, stroke: string, w = 2.6,
): string =>
  `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${fill}" fill-opacity="${opacity}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`

const geo91RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 14, color = c91.ink,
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

const geo91Head = (title: string, sub: string): string => {
  const parts: string[] = []
  parts.push(geo91Txt(320, 24, title, 13, c91.ink, 'middle', '700'))
  parts.push(geo91Txt(320, 42, sub, 11.5, c91.teal, 'middle', '400'))
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* geo91 body figures (code-computed, true to scale)                   */
/* ------------------------------------------------------------------ */

/* F1 — the unit-square tiling of a 5×3 rectangle (u = 40 px). */
const geo91FigUnit = (alt: string): string => {
  const parts: string[] = []
  const u = 40
  const x0 = 170, y0 = 70
  parts.push(`<rect x="${x0}" y="${y0}" width="${5 * u}" height="${3 * u}" fill="${c91.panel}" fill-opacity="0.55" stroke="${c91.mid}" stroke-width="2.6"/>`)
  for (let i = 1; i < 5; i++)
    parts.push(geo91Line(x0 + i * u, y0, x0 + i * u, y0 + 3 * u, c91.faint, 1.4))
  for (let j = 1; j < 3; j++)
    parts.push(geo91Line(x0, y0 + j * u, x0 + 5 * u, y0 + j * u, c91.faint, 1.4))
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 3; j++)
      parts.push(geo91Txt(x0 + i * u + u / 2, y0 + j * u + u / 2 + 4, '1', 11, c91.teal))
  parts.push(geo91Line(x0, y0 + 3 * u + 26, x0 + 5 * u, y0 + 3 * u + 26, c91.ink, 2))
  parts.push(geo91Txt(x0 + 2.5 * u, y0 + 3 * u + 50, '5 unit lengths', 12.5, c91.ink))
  parts.push(geo91Line(x0 - 26, y0, x0 - 26, y0 + 3 * u, c91.ink, 2))
  parts.push(geo91Txt(x0 - 40, y0 + 1.5 * u + 4, '3 units', 12.5, c91.ink))
  parts.push(geo91Txt(500, 140, '5 × 3 = 15', 17, c91.ink, 'middle', '700'))
  parts.push(geo91Txt(500, 166, 'unit squares', 12, c91.teal))
  parts.push(geo91Txt(500, 190, 'cover it exactly', 12, c91.teal))
  parts.push(geo91Head('THE UNIT-SQUARE AXIOM', 'area begins as counting the squares that tile the region'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>A five by three grid of unit squares, each labelled 1, with side arrows naming 5 unit lengths and 3 units, and the verdict 5 times 3 equals 15 unit squares.</desc>${parts.join('')}</svg>`
}

/* F2 — the rectangle machine 12 × 8 = 96 (u = 24 px). */
const geo91FigRect = (alt: string): string => {
  const parts: string[] = []
  const u = 24
  const x0 = 120, y0 = 70
  parts.push(`<rect x="${x0}" y="${y0}" width="${12 * u}" height="${8 * u}" fill="${c91.panel}" fill-opacity="0.55" stroke="${c91.mid}" stroke-width="2.6"/>`)
  parts.push(geo91Line(x0, y0 + 8 * u + 30, x0 + 12 * u, y0 + 8 * u + 30, c91.amber, 2))
  parts.push(geo91Line(x0, y0 + 8 * u + 24, x0, y0 + 8 * u + 36, c91.amber, 2))
  parts.push(geo91Line(x0 + 12 * u, y0 + 8 * u + 24, x0 + 12 * u, y0 + 8 * u + 36, c91.amber, 2))
  parts.push(geo91Txt(x0 + 6 * u, y0 + 8 * u + 54, 'base b = 12', 12.5, c91.ink))
  parts.push(geo91Line(x0 - 30, y0, x0 - 30, y0 + 8 * u, c91.amber, 2))
  parts.push(geo91Line(x0 - 36, y0, x0 - 24, y0, c91.amber, 2))
  parts.push(geo91Line(x0 - 36, y0 + 8 * u, x0 - 24, y0 + 8 * u, c91.amber, 2))
  parts.push(geo91Txt(x0 - 46, y0 + 4 * u + 4, 'height h = 8', 12.5, c91.ink))
  parts.push(geo91Txt(510, 150, 'A = b × h', 17, c91.ink, 'middle', '700'))
  parts.push(geo91Txt(510, 176, '= 12 × 8 = 96', 14, c91.orange, 'middle', '700'))
  parts.push(geo91Txt(510, 200, 'square units', 12, c91.teal))
  parts.push(geo91Head('THE RECTANGLE MACHINE', 'tiling forces area = base × height — the first area theorem'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>A twelve by eight rectangle with arrows naming the base 12 and the height 8 and the verdict area equals 96 square units.</desc>${parts.join('')}</svg>`
}

/* F3 — the cut-and-slide dissection: parallelogram base 10, height 4 → rectangle. */
const geo91FigSlide = (alt: string): string => {
  const parts: string[] = []
  const u = 32
  const A = [60, 240], B = [380, 240], D = [156, 112], C = [476, 112]
  const H = [156, 240]
  parts.push(geo91Poly([A, B, C, D], c91.panel, 0.6, c91.mid, 2.8))
  parts.push(geo91Poly([A, D, H], c91.panel2, 0.85, c91.amber, 2.6))
  parts.push(geo91Line(H[0], H[1], B[0], B[1], c91.ink, 2.2, '7 5'))
  parts.push(geo91Poly([B, C, [476, 240]], 'none', 0, c91.amber, 2.4))
  parts.push(geo91Poly([[380, 240], [476, 112], [476, 240]], c91.panel2, 0.55, c91.amber, 2.4, ))
  parts.push(geo91RA(H[0], H[1], -1, 0, 0, -1, 12, c91.red))
  parts.push(geo91Txt(A[0], A[1] + 22, 'A', 12.5, c91.ink), geo91Txt(B[0] + 2, B[1] + 22, 'B', 12.5, c91.ink))
  parts.push(geo91Txt(D[0] - 4, D[1] - 12, 'D', 12.5, c91.ink), geo91Txt(C[0] + 6, C[1] - 12, 'C', 12.5, c91.ink))
  parts.push(geo91Txt(H[0] + 2, H[1] + 22, 'H', 12.5, c91.amber))
  parts.push(geo91Txt(240, 270, 'base 10', 12.5, c91.ink))
  parts.push(geo91Line(120, 130, 120, 240, c91.amber, 2))
  parts.push(geo91Txt(104, 190, 'h = 4', 12, c91.ink))
  parts.push(geo91Txt(520, 150, 'cut triangle', 12.5, c91.amber, 'middle', '700'))
  parts.push(geo91Txt(520, 172, 'slides right:', 12.5, c91.ink))
  parts.push(geo91Txt(520, 194, '10 × 4 rectangle', 12.5, c91.green, 'middle', '700'))
  parts.push(geo91Txt(520, 216, 'A = 10 × 4 = 40', 13, c91.orange, 'middle', '700'))
  parts.push(geo91Head('THE CUT-AND-SLIDE DISSECTION', 'the two flanking triangles are congruent — SAS — so the box takes their place'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>A parallelogram A B C D with the left triangle A D H shaded, the foot H of the perpendicular from D, and the congruent triangle shown slid to the right edge completing the ten by four rectangle of area 40.</desc>${parts.join('')}</svg>`
}

/* F4 — both diagonals: each diagonal halves the parallelogram. */
const geo91FigDiag = (alt: string): string => {
  const parts: string[] = []
  const A = [90, 250], B = [410, 250], D = [186, 122], C = [506, 122]
  parts.push(geo91Poly([A, B, C, D], c91.panel, 0.5, c91.mid, 2.8))
  parts.push(geo91Poly([A, B, D], c91.panel2, 0.75, c91.amber, 2.4))
  parts.push(geo91Line(A[0], A[1], C[0], C[1], c91.ink, 2.2))
  parts.push(geo91Line(B[0], B[1], D[0], D[1], c91.amber, 2.2, ''))
  const M = [298, 186]
  parts.push(geo91Dot(M[0], M[1], c91.red, 4.5))
  parts.push(geo91Txt(A[0], A[1] + 22, 'A', 12.5, c91.ink), geo91Txt(B[0], B[1] + 22, 'B', 12.5, c91.ink))
  parts.push(geo91Txt(D[0] - 6, D[1] - 12, 'D', 12.5, c91.ink), geo91Txt(C[0] + 6, C[1] - 12, 'C', 12.5, c91.ink))
  parts.push(geo91Txt(M[0] + 14, M[1] + 4, 'M', 12, c91.red))
  parts.push(geo91Txt(300, 292, 'diagonal AB? no — the diagonals AC and BD cross at the centre M', 11.5, c91.teal))
  parts.push(geo91Txt(560, 90, 'each half:', 12.5, c91.ink, 'middle', '700'))
  parts.push(geo91Txt(560, 112, '½ of 10 × 4', 12.5, c91.ink, 'middle', '700'))
  parts.push(geo91Txt(560, 134, '= 20', 14, c91.orange, 'middle', '700'))
  parts.push(geo91Head('THE DIAGONAL HALVES', 'SSS shows each diagonal splits the parallelogram into two congruent triangles'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>A parallelogram with both diagonals drawn crossing at midpoint M, one of the two triangles shaded, annotated as one half of ten by four equals twenty.</desc>${parts.join('')}</svg>`
}

/* F5 — the duplicate-triangle completion: triangle + its 180° twin = parallelogram. */
const geo91FigTwin = (alt: string): string => {
  const parts: string[] = []
  const A = [80, 190], B = [400, 190], C = [240, 62], D = [560, 62]
  parts.push(geo91Poly([A, B, C], c91.panel, 0.7, c91.mid, 2.8))
  parts.push(geo91Poly([B, D, C], c91.panel2, 0.7, c91.amber, 2.4))
  parts.push(geo91Line(A[0], A[1], D[0], D[1], c91.faint, 1.6, '6 5'))
  parts.push(geo91Txt(A[0], A[1] + 22, 'A', 12.5, c91.ink), geo91Txt(B[0], B[1] + 22, 'B', 12.5, c91.ink))
  parts.push(geo91Txt(C[0] - 4, C[1] - 12, 'C', 12.5, c91.ink), geo91Txt(D[0] + 6, D[1] - 12, 'D', 12.5, c91.ink))
  parts.push(geo91Tick(B[0] + 18, 126, 45, c91.green, 1.6))
  parts.push(geo91Tick(C[0] + 130, 126, -45, c91.green, 1.6))
  parts.push(geo91Txt(320, 250, 'the amber twin completes the parallelogram A C D B — so the triangle is HALF of it', 12, c91.teal))
  parts.push(geo91Txt(560, 150, '½ × b × h', 13, c91.orange, 'middle', '700'))
  parts.push(geo91Head('THE DUPLICATE COMPLETION', 'a second congruent copy turns any triangle into a parallelogram'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>A triangle A B C shaded blue and its rotated duplicate B D C shaded amber, together forming the parallelogram A C D B, with green congruence ticks on the two slanted sides.</desc>${parts.join('')}</svg>`
}

const geo91Tick = (x: number, y: number, deg: number, color: string, n = 1): string => {
  const L = 9
  const out: string[] = []
  for (let k = 0; k < n; k++) {
    const off = (k - (n - 1) / 2) * 5
    const cx = x + Math.cos(((deg + 90) * Math.PI) / 180) * off
    const cy = y + Math.sin(((deg + 90) * Math.PI) / 180) * off
    const dx = (L / 2) * Math.cos((deg * Math.PI) / 180)
    const dy = (L / 2) * Math.sin((deg * Math.PI) / 180)
    out.push(geo91Line(cx - dx, cy - dy, cx + dx, cy + dy, color, 2.2))
  }
  return out.join('')
}

/* F6 — the obtuse case: sides 13 and 15 on base 4, altitude foot OUTSIDE, h = 12, K = 24. */
const geo91FigObtuse = (alt: string): string => {
  const parts: string[] = []
  const u = 16
  const B = [320, 260], C = [384, 260], A = [240, 68], L = [240, 260]
  parts.push(geo91Poly([A, B, C], c91.panel, 0.6, c91.mid, 2.8))
  parts.push(geo91Line(B[0], B[1], L[0], L[1], c91.faint, 2, '6 5'))
  parts.push(geo91Line(A[0], A[1], L[0], L[1], c91.amber, 2.4))
  parts.push(geo91RA(L[0], L[1], 1, 0, 0, -1, 12, c91.red))
  parts.push(geo91Txt(A[0] - 14, A[1], 'A', 12.5, c91.ink))
  parts.push(geo91Txt(B[0] + 4, B[1] + 22, 'B', 12.5, c91.ink), geo91Txt(C[0] + 6, C[1] + 22, 'C', 12.5, c91.ink))
  parts.push(geo91Txt(L[0] - 6, L[1] + 22, 'L', 12.5, c91.amber))
  parts.push(geo91Txt(352, 288, 'base 4', 12, c91.ink))
  parts.push(geo91Txt(282, 170, '13', 12, c91.orange, 'end'))
  parts.push(geo91Txt(330, 150, '15', 12, c91.orange))
  parts.push(geo91Txt(226, 170, 'h = 12', 12, c91.amber, 'end'))
  parts.push(geo91Txt(180, 288, 'foot 5 OUTSIDE', 11.5, c91.red))
  parts.push(geo91Txt(520, 140, 'A = ½ · 4 · 12', 13.5, c91.ink, 'middle', '700'))
  parts.push(geo91Txt(520, 164, '= 24', 14, c91.orange, 'middle', '700'))
  parts.push(geo91Txt(520, 190, 'the altitude may', 11.5, c91.teal))
  parts.push(geo91Txt(520, 208, 'fall OUTSIDE —', 11.5, c91.teal))
  parts.push(geo91Txt(520, 226, 'the area does not care', 11.5, c91.teal))
  parts.push(geo91Head('THE OBTUSE PLATE: 13, 15, 4', 'the foot lands beyond B — the machine ½·b·h survives untouched'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>An obtuse triangle with short base 4, sides 13 and 15, the dashed extension of the base to the external foot L, the amber altitude of 12 with a right-angle mark, and the area verdict one half times four times twelve equals 24.</desc>${parts.join('')}</svg>`
}

/* F7 — the same-parallels sweep: apex slides, area stays ½·10·4 = 20. */
const geo91FigSweep = (alt: string): string => {
  const parts: string[] = []
  const A = [120, 240], B = [440, 240]
  parts.push(geo91Line(A[0] - 40, 240, B[0] + 90, 240, c91.ink, 2.2))
  parts.push(geo91Line(80, 112, 560, 112, c91.teal, 1.8, '8 6'))
  parts.push(geo91Poly([A, B, [280, 112]], c91.panel, 0.65, c91.mid, 2.8))
  parts.push(geo91Poly([A, B, [200, 112]], 'none', 0, c91.faint, 2))
  parts.push(geo91Poly([A, B, [360, 112]], 'none', 0, c91.faint, 2))
  parts.push(geo91Dot(200, 112, c91.teal, 4), geo91Dot(280, 112, c91.orange, 5), geo91Dot(360, 112, c91.teal, 4))
  parts.push(geo91Txt(280, 98, 'C′ — and any other point of this line', 11.5, c91.teal))
  parts.push(geo91Line(190, 130, 370, 130, c91.amber, 2, '5 4'))
  parts.push(geo91Txt(A[0], A[1] + 22, 'A', 12.5, c91.ink), geo91Txt(B[0], B[1] + 22, 'B', 12.5, c91.ink))
  parts.push(geo91Txt(280, 268, 'common base 10', 12, c91.ink))
  parts.push(geo91Line(60, 150, 60, 240, c91.amber, 2))
  parts.push(geo91Txt(44, 200, 'h = 4', 12, c91.ink))
  parts.push(geo91Txt(560, 200, 'every one', 12.5, c91.ink, 'middle', '700'))
  parts.push(geo91Txt(560, 220, '= ½·10·4 = 20', 12.5, c91.orange, 'middle', '700'))
  parts.push(geo91Head('SAME BASE, SAME PARALLELS, SAME AREA', 'the apex may slide the whole parallel — the height never changes'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>Three triangles on the same base of 10 between two parallel lines, the middle one shaded, arrows along the upper parallel, each annotated as one half of ten times four equals twenty.</desc>${parts.join('')}</svg>`
}

/* F8 — the composite L-shape: 12×10 minus the 7×5 notch = 50 + 35 = 85. */
const geo91FigL = (alt: string): string => {
  const parts: string[] = []
  const u = 24
  const x0 = 80, y0 = 60
  parts.push(`<polygon points="${x0},${y0} ${x0 + 5 * u},${y0} ${x0 + 5 * u},${y0 + 5 * u} ${x0 + 12 * u},${y0 + 5 * u} ${x0 + 12 * u},${y0 + 10 * u} ${x0},${y0 + 10 * u}" fill="${c91.panel}" fill-opacity="0.55" stroke="${c91.mid}" stroke-width="2.6"/>`)
  parts.push(geo91Line(x0 + 5 * u, y0, x0 + 5 * u, y0 + 10 * u, c91.amber, 2.2, '6 5'))
  parts.push(geo91Line(x0 + 5 * u, y0 + 5 * u, x0 + 12 * u, y0 + 5 * u, c91.amber, 2.2, '6 5'))
  parts.push(geo91Poly([[x0 + 5 * u + 4, y0 + 5 * u + 4], [x0 + 12 * u - 4, y0 + 5 * u + 4], [x0 + 12 * u - 4, y0 + 10 * u - 4], [x0 + 5 * u + 4, y0 + 10 * u - 4]], c91.panel2, 0.7, 'none', 0))
  parts.push(geo91Txt(x0 + 2.5 * u, y0 + 5 * u, '5 × 10', 12.5, c91.ink))
  parts.push(geo91Txt(x0 + 2.5 * u, y0 + 5 * u + 20, '= 50', 12.5, c91.orange, 'middle', '700'))
  parts.push(geo91Txt(x0 + 8.5 * u, y0 + 7.5 * u + 4, '7 × 5 = 35', 12.5, c91.ink))
  parts.push(geo91Txt(520, 150, '50 + 35', 14, c91.ink, 'middle', '700'))
  parts.push(geo91Txt(520, 174, '= 85', 15, c91.orange, 'middle', '700'))
  parts.push(geo91Txt(520, 200, 'additivity at work', 11.5, c91.teal))
  parts.push(geo91Txt(520, 218, '(notch: 7 × 5 = 35)', 11.5, c91.teal))
  parts.push(geo91Head('THE COMPOSITE DISCIPLINE', 'split into rectangles, machine each, add — the L-region yields 85'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>An L-shaped region of outer size twelve by ten with the top-right seven by five notch removed, split by dashed amber lines into a five by ten rectangle of area 50 and a seven by five rectangle of area 35, totalling 85.</desc>${parts.join('')}</svg>`
}

/* ------------------------------------------------------------------ */
/* geo91 solution figures                                              */
/* ------------------------------------------------------------------ */

/* S1 — the reassembly walk: parallelogram → cut → slide → rectangle. */
const geo91FigReassemble = (alt: string): string => {
  const parts: string[] = []
  const band = (x0: number) => geo91Line(x0, 250, x0 + 170, 250, c91.faint, 1.4)
  // panel 1: the parallelogram
  parts.push(geo91Poly([[30, 210], [150, 210], [190, 130], [70, 130]], c91.panel, 0.6, c91.mid, 2.4))
  parts.push(band(20))
  parts.push(geo91Txt(110, 236, 'the parallelogram', 11.5, c91.ink))
  parts.push(geo91Txt(110, 254, 'base 10, height 4', 11, c91.teal))
  // panel 2: cut
  parts.push(geo91Poly([[240, 210], [360, 210], [400, 130], [280, 130]], c91.panel, 0.6, c91.mid, 2.4))
  parts.push(geo91Poly([[240, 210], [280, 130], [280, 210]], c91.panel2, 0.85, c91.amber, 2.2))
  parts.push(geo91Line(280, 210, 360, 210, c91.amber, 1.8, '5 4'))
  parts.push(band(230))
  parts.push(geo91Txt(320, 236, 'cut the left flank', 11.5, c91.ink))
  parts.push(geo91Txt(320, 254, '(the amber triangle)', 11, c91.teal))
  // panel 3: rectangle
  parts.push(`<rect x="460" y="130" width="160" height="80" fill="${c91.panel}" fill-opacity="0.6" stroke="${c91.green}" stroke-width="2.6"/>`)
  parts.push(band(450))
  parts.push(geo91Txt(540, 236, 'the rectangle 10 × 4', 11.5, c91.green, 'middle', '700'))
  parts.push(geo91Txt(540, 254, 'A = 40 — done', 11.5, c91.orange, 'middle', '700'))
  parts.push(geo91Txt(205, 175, '→', 16, c91.ink), geo91Txt(425, 175, '→', 16, c91.ink))
  parts.push(geo91Head('SOLUTION FIGURE: THE REASSEMBLY WALK', 'why EVERY parallelogram owns a rectangle of equal area'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>Three panels: a slanted parallelogram on a ground line, the same shape with its left amber triangle cut off, and the resulting ten by four rectangle of area forty.</desc>${parts.join('')}</svg>`
}

/* S2 — the 13-15-4 computation plate for the obtuse solution. */
const geo91FigObtuseSol = (alt: string): string => {
  const parts: string[] = []
  const u = 13
  const B = [330, 230], C = [382, 230], A = [265, 74], L = [265, 230]
  parts.push(geo91Poly([A, B, C], c91.panel, 0.6, c91.mid, 2.6))
  parts.push(geo91Line(B[0], B[1], L[0], L[1], c91.faint, 2, '5 4'))
  parts.push(geo91Line(A[0], A[1], L[0], L[1], c91.amber, 2.2))
  parts.push(geo91RA(L[0], L[1], 1, 0, 0, -1, 11, c91.red))
  parts.push(geo91Txt(330, 252, '4', 12, c91.ink))
  parts.push(geo91Txt(300, 150, '13', 12, c91.orange, 'end'))
  parts.push(geo91Txt(350, 138, '15', 12, c91.orange))
  parts.push(geo91Txt(250, 158, '12', 12, c91.amber, 'end'))
  parts.push(geo91Txt(215, 252, '5', 12, c91.red))
  parts.push(geo91Txt(470, 130, '13² = 5² + h²  →  h² = 169 − 25', 12, c91.ink, 'start'))
  parts.push(geo91Txt(470, 152, 'h = 12  (the 5-12-13 triple again)', 12, c91.teal, 'start'))
  parts.push(geo91Txt(470, 178, 'A = ½ · 4 · 12 = 24', 13, c91.orange, 'start', '700'))
  parts.push(geo91Txt(470, 204, 'Heron cross-check:', 11.5, c91.ink, 'start'))
  parts.push(geo91Txt(470, 224, 's = 16 → √(16·3·1·12) = √576 = 24', 11.5, c91.green, 'start'))
  parts.push(geo91Head('SOLUTION FIGURE: THE OBTUSE COMPUTATION', 'the external foot, the 5-12-13 rescue, and the Heron agreement'))
  return `<svg viewBox="0 0 640 260" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>The obtuse 13-15-4 triangle with external foot, altitude 12, the Pythagoras line giving h from the 5-12-13 triple, and the Heron cross-check arriving at the same area 24.</desc>${parts.join('')}</svg>`
}

/* S3 — the composite split machine for the garden-with-paths solution. */
const geo91FigComposite = (alt: string): string => {
  const parts: string[] = []
  const x0 = 90, y0 = 60, u = 16
  parts.push(`<rect x="${x0}" y="${y0}" width="${30 * u}" height="${20 * u}" fill="${c91.panel}" fill-opacity="0.45" stroke="${c91.mid}" stroke-width="2.6"/>`)
  parts.push(`<rect x="${x0 + 13 * u}" y="${y0}" width="${2 * u}" height="${20 * u}" fill="${c91.panel2}" stroke="${c91.amber}" stroke-width="1.6"/>`)
  parts.push(`<rect x="${x0}" y="${y0 + 9 * u}" width="${30 * u}" height="${2 * u}" fill="${c91.panel2}" stroke="${c91.amber}" stroke-width="1.6"/>`)
  parts.push(`<rect x="${x0 + 13 * u}" y="${y0 + 9 * u}" width="${2 * u}" height="${2 * u}" fill="${c91.sep}" stroke="${c91.red}" stroke-width="1.6"/>`)
  parts.push(geo91Txt(320, 96, '30 m', 12, c91.ink))
  parts.push(geo91Txt(56, 168, '20 m', 12, c91.ink))
  parts.push(geo91Txt(320, 226, 'paths width 2', 11.5, c91.amber))
  parts.push(geo91Txt(500, 130, 'paths = 60 + 40 − 4', 12, c91.ink, 'start'))
  parts.push(geo91Txt(500, 152, '= 96  (the cross counted twice)', 11.5, c91.teal, 'start'))
  parts.push(geo91Txt(500, 178, 'grass = 600 − 96 = 504', 12.5, c91.green, 'start', '700'))
  parts.push(geo91Head('SOLUTION FIGURE: THE CROSS-PATHS MACHINE', 'add the two path strips, subtract the doubly-counted crossing once'))
  return `<svg viewBox="0 0 640 260" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>A thirty by twenty field with one vertical and one horizontal path strip of width two crossing at a red-marked two by two square, annotated with the add-subtract computation to grass area 504.</desc>${parts.join('')}</svg>`
}

export const lessonGeo901: Lesson = {
  id: 'geo-areas-of-rectangles-parallelograms-and-triangles',
  number: '9.1',
  title: 'Areas of Rectangles, Parallelograms and Triangles',
  concepts: ['area postulate', 'unit square', 'additivity', 'congruence invariance', 'base and height', 'dissection', 'altitude', 'common-base triangles'],
  objectives: [
    'State the two area postulates — congruent figures have equal areas, and area adds over dissections — and explain why they make area a PROVED quantity rather than a measured one',
    'Prove the rectangle machine A = b × h from the unit-square axiom, and run it on the witnesses 5 × 3 = 15, 12 × 8 = 96 and the square 9 × 9 = 81',
    'Prove the parallelogram machine A = b × h by the cut-and-slide dissection, with the congruent-flank justification, and say why the height is the PERPENDICULAR distance, never the slant side',
    'Prove the triangle machine A = ½ × b × h two ways — the diagonal-halves argument and the duplicate-completion argument — and re-derive both',
    'Handle the obtuse case honestly: compute the area when the altitude foot falls OUTSIDE the base (the 13-15-4 triangle, external foot 5, h = 12, K = 24)',
    'Use the equal-area theorem for triangles on a common base between the same parallels, and the additivity postulate to price composite regions (the L-shape at 85 and the cross-paths garden at 504)',
    'Say precisely where the ½·b·h machine STALLS — three sides given, no altitude — and why the next lesson must build a sides-only machine (Heron)',
  ],
  prerequisites: ['geo-the-undefined-words-and-the-defined-ones', 'geo-euclids-five-postulates-the-rules-of-the-game', 'geo-pythagoras-proved-the-theorem-earned', 'geo-parallelograms-and-their-family-tree'],
  sources: ['geo-ch09-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. area as a proved quantity                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Area as a proved quantity' },
    {
      kind: 'para',
      text: 'This chapter is about a number with a quiet reputation: the AREA of a plane region. In earlier work you have used area formulas as recipes — multiply the sides, halve the product, done. That habit ends here. From this lesson on, every area formula is a THEOREM: it is earned from two modest postulates by explicit construction, and you will be able to say, for each one, exactly which argument forces it. The discipline matters because the recipes hide their hypotheses. "Area equals base times height" is true of parallelograms — and false of slanted quadrilaterals in general — and a student who never saw the proof has no way to detect where the recipe stops being legal. The proof is the boundary marker.',
    },
    {
      kind: 'para',
      text: 'The ground floor is the unit-square axiom: a square whose sides are one unit long has area one square unit, and this is what "square unit" MEANS. Area is a function that eats a plane region and returns a non-negative number, and the entire theory of this chapter is forced by just two further demands — the two area postulates. They are deliberately minimal, because everything else (the rectangle machine, the parallelogram machine, the triangle machine, the composite discipline) will be proved from them, not assumed. When a whole theory stands on two legs, you can check at every step which leg is carrying the weight, and the exercises will keep asking you to do exactly that.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The two area postulates',
      text: 'POSTULATE A1 (congruence invariance): congruent figures have equal areas. If one region can be carried onto another by the rigid motions you practised in the transformations chapter — slides, flips, turns — the two regions have the same area. POSTULATE A2 (additivity): if a region is the union of two sub-regions that meet at most along their boundary edges, the area of the whole is the SUM of the areas of the parts. Together with the unit-square axiom (a 1 × 1 square has area 1), these two demands drive every result in this chapter.',
    },
    {
      kind: 'para',
      text: 'Notice what the postulates do NOT say. They do not say the area of a rectangle is its length times its width — that is going to be proved. They do not say area is preserved by cutting a figure apart and reassembling it — that, too, will be earned, from A1 plus A2 together, and it is the engine of every dissection argument in this chapter. And they say nothing about circles, whose area (the πr² story) is deferred to Lesson 9.3, where it will be met honestly as a LIMIT rather than a theorem of this type. Keeping the scope clean is part of the honesty: each machine in this lesson owns exactly the figures its proof covers, and no more.',
    },
    {
      kind: 'para',
      text: 'One more habit to build before the machines: every area answer carries a UNIT — square centimetres, square metres, square units if the scale is abstract. The unit is not decoration; it is the traces of the unit-square axiom still visible in the answer. A triangle with base 10 cm and height 4 cm does not have area "20" — it has area 20 square centimetres, because twenty of those one-centimetre squares tile it. Examination mark schemes deduct for missing units, and now you can see that this is not pedantry: the unit records WHICH square was counted as 1, and without it the number is unanchored.',
    },
    {
      kind: 'figure',
      caption: 'The unit-square axiom at work: a 5 × 3 rectangle tiled by fifteen unit squares, each counted as 1, with the side arrows naming the 5 and the 3, and the first area theorem of the chapter waiting at the right.',
      svg: geo91FigUnit('A five by three rectangle fully tiled by unit squares, each labelled 1, with dimension arrows for 5 and 3 units and the count 5 times 3 equals 15.'),
    },

    /* -------------------------------------------------------------- */
    /* 2. the rectangle machine                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The rectangle machine: A = b × h' },
    {
      kind: 'para',
      text: 'Take a rectangle with base b and height h, where b and h are whole numbers of units first. The unit-square axiom plus additivity finish the job in one move: the rectangle is exactly the union of b columns, each column containing h unit squares — that is what the integer dimensions MEAN — so A2 adds the pieces and the area is b × h. Figure F2 runs the witness 12 × 8: twelve columns of eight squares each, ninety-six square units, no approximation anywhere. The formula is not a definition here; it is the shadow cast by the tiling, and the tiling is licensed by the two postulates.',
    },
    {
      kind: 'para',
      text: 'The witnesses to carry forward: 5 × 3 = 15 (the tile-count you can literally check by eye in Figure F1), 12 × 8 = 96 (the machine at work), and the square case 9 × 9 = 81 — a square is just the rectangle with b = h, and the special name b² for the result is the reason "nine squared" is eighty-one. Each of these three numbers will be recomputed by the harness that gates this lesson, and every exercise that prices a rectangle this lesson will trace back through the same two postulates. That is the whole point of the discipline: nothing here is memorised into existence.',
    },
    {
      kind: 'para',
      text: 'What about rectangles whose sides are not whole numbers — base 3.2, height 2.5, or worse, base √2? The honest answer has two floors. The first floor: the machine A = b × h still holds, and the proof idea survives — you subdivide more finely, counting partial squares — but writing that argument rigorously needs the limit idea, and the shelf meets limits properly in Lesson 9.3 and beyond. The second floor, which this book takes: the formula is TRUE for all real base and height, we verify it numerically on computed witnesses, and the fully general proof is named as the doorstep of calculus rather than pretended. Honesty about which floor you are standing on is itself a geometry skill.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the tiled floor: price and cost',
      steps: [
        'Now the rectangle machine prices the floor: A = 12 × 8 = 96 square metres.',
        'So each square metre is tiled at ₹45, and the cost is 96 × 45.',
        'Compute: 96 × 45 = 96 × 40 + 96 × 5 = 3840 + 480 = 4320.',
        'Hence the tiling costs ₹4,320 — the machine plus one multiplication, both units tracked throughout.',
      ],
      answer: '₹4,320',
    },
    {
      kind: 'figure',
      caption: 'The rectangle machine as a picture: base 12 and height 8 with their amber arrows, the tiling implied by the integer dimensions, and the verdict A = b × h = 96 square units.',
      svg: geo91FigRect('A twelve by eight rectangle with base and height arrows and the verdict area equals ninety-six square units.'),
    },

    /* -------------------------------------------------------------- */
    /* 3. the parallelogram machine: the cut-and-slide                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The parallelogram machine: the cut-and-slide dissection' },
    {
      kind: 'para',
      text: 'A parallelogram leans. Its base b runs along the ground and its height h is the PERPENDICULAR distance between the two parallel sides — the vertical gap — not the length of the slanted side. That distinction is the single most common examination error in this chapter, and it exists because the leaning shape LOOKS like it should be priced by its slant. The machine says A = b × h anyway: the lean is irrelevant. Here is the proof that makes that claim inevitable rather than plausible.',
    },
    {
      kind: 'derivation',
      title: 'The cut-and-slide proof (every parallelogram is a rectangle in disguise)',
      statement: 'Claim: every parallelogram of base b and height h reassembles into the b × h rectangle — cut one flank triangle, slide it by a translation, and SAS fills the gap exactly.',
      steps: [
        {
          label: "Name the triangle",
          explanation: 'Let the parallelogram be ABCD with base AB on the ground and the top side DC above it; drop the perpendicular DH from D to the line AB, with foot H.',
        },
        {
          label: "Cut the left flank",
          explanation: 'Cut off the left flank: the triangle ADH between the slant AD, the perpendicular DH and the ground segment AH.',
        },
        {
          label: "Slide the flank",
          explanation: 'So compare triangle ADH with the triangle that completes the rectangle on the right: slide it by the vector that carries H to B and D to the corner above B.',
        },
        {
          label: "Match the gap triangle",
          explanation: 'Now the moved triangle has two legs of lengths AH and DH; the gap triangle at the right end of the parallelogram has legs BH and DH.',
        },
        {
          label: "SAS congruence",
          explanation: 'But AH = BH as segments of the ground line, because AD and BC are equal and parallel (the parallelogram property from the family-tree lesson) — so the two right triangles are congruent by SAS (right angle, one leg equal, hypotenuse AD = BC equal).',
        },
        {
          label: "Exact fill",
          explanation: 'Hence the slid triangle EXACTLY fills the right gap: the parallelogram reassembles into the rectangle of base AB and height DH.',
        },
        {
          label: "Machine proved",
          explanation: 'Therefore, by additivity and congruence invariance working together, A(parallelogram) = A(rectangle) = b × h — proved, for every lean, from the two postulates.',
        },
      ],
      result: 'A(parallelogram) = A(rectangle) = b × h, for every lean — proved from postulates A1 and A2.',
    },
    {
      kind: 'para',
      text: 'Run the machine on the chapter witness: base 10, height 4, area 10 × 4 = 40, whatever the lean. Figure F3 shows the dissection at full scale — the amber left triangle, its dashed landing zone on the right, the ten-by-four rectangle they compose. The proof also explains WHY the height must be perpendicular: the rectangle the dissection builds has the perpendicular gap as its second side, so the machine prices the gap, and the slant never enters the arithmetic. If an exercise hands you the slant side (say 5) and the base (10) and asks for the area, the correct response is to demand the height — the slant is structurally the wrong number, and computing 10 × 5 = 50 would be a legal-looking use of an illegal input.',
    },
    {
      kind: 'figure',
      caption: 'The cut-and-slide dissection at full scale: the parallelogram ABCD with the amber flank triangle ADH cut at the foot H, the congruent copy shown slid into the right gap, and the reassembled 10 × 4 rectangle of area 40.',
      svg: geo91FigSlide('A parallelogram with its left flank triangle cut off and slid to the right, reassembling into a ten by four rectangle of area forty.'),
    },

    /* -------------------------------------------------------------- */
    /* 4. the triangle machine, part 1: the two halves arguments      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The triangle machine: two proofs that A = ½ × b × h' },
    {
      kind: 'para',
      text: 'The triangle is the workhorse of the whole plane-region story — every polygon prices as a sum of triangles — so its machine deserves two independent proofs. The first is the diagonal argument. In the parallelogram ABCD of the dissection figure, draw a diagonal; the two triangles it cuts the parallelogram into are congruent (SSS: each triangle owns three of the same four side-lengths — check it: AB = DC and AD = BC are the parallelogram properties, and the diagonal is shared), so by postulate A1 each carries exactly half the area. Half of b × h is ½ × b × h, and one of the halves is shaded amber in Figure F4. Any triangle can be doubled into such a parallelogram, so the machine is universal.',
    },
    {
      kind: 'derivation',
      title: 'The second proof: the duplicate completion',
      statement: 'Claim: any triangle plus its half-turn twin composes a parallelogram of base b and height h — so the triangle is exactly half the box, by A1 and A2 alone.',
      steps: [
        {
          label: "Turn the copy",
          explanation: 'Take any triangle ABC and make a second copy of it, turned 180° about the midpoint of side AB.',
        },
        {
          label: "Land the twin",
          explanation: 'So the copy lands with its vertices at A, B and a new point D, and the union of the two triangles is the quadrilateral ACBD.',
        },
        {
          label: "Parallelogram certified",
          explanation: 'Now AC is parallel and equal to BD, and CB is parallel and equal to AD — the two pairs come from the half-turn you practised in the isometry chapter — so ACBD is a parallelogram of base b and height h.',
        },
        {
          label: "Halve by postulates",
          explanation: 'Hence A(triangle) = ½ · A(parallelogram) = ½ × b × h, by A1 (the twins are congruent) and A2 (they tile the parallelogram).',
        },
        {
          label: "Two roads, one landing",
          explanation: 'Hence the machine needs neither proof to trust the other: two independent roads, one destination — the mark of a theorem with no hidden assumptions.',
        },
      ],
      result: 'A(triangle) = ½ × b × h — the second independent road to the machine.',
    },
    {
      kind: 'figure',
      caption: 'The duplicate completion: triangle ABC in blue, its half-turn twin BDC in amber, green ticks certifying the congruence, and the parallelogram ACDB they compose — the triangle is half of the base-times-height box.',
      svg: geo91FigTwin('A triangle and its half-turn duplicate composing a parallelogram, with congruence ticks and the one-half base-times-height verdict.'),
    },
    {
      kind: 'figure',
      caption: 'The diagonal halves: the parallelogram with both diagonals drawn, crossing at the centre M, one half shaded amber — SSS certifies the two triangles congruent, so each owns exactly half of 10 × 4 = 40.',
      svg: geo91FigDiag('A parallelogram with both diagonals crossing at midpoint M and one of the two congruent halves shaded, annotated as twenty.'),
    },
    {
      kind: 'para',
      text: 'Why insist on TWO proofs for one formula? Because each proof carries its own insurance. The diagonal argument leans on the parallelogram properties (opposite sides equal, the SSS congruence) — it is the quick road but it borrows the parallelogram theory. The duplicate-completion argument leans on the half-turn isometry — it rebuilds everything from the triangle alone, and it generalises silently to cases the diagonal road cannot even state. When two roads of different construction reach the same machine, the machine is no longer an accident of one proof\u2019s machinery, and later — when the exercises ask WHICH postulate carries a given step — you will be able to answer for each road separately. That skill, tracing a formula back to its assumptions along multiple paths, is the real content of this section; the number ½ × b × h is just the receipt.',
    },
    {
      kind: 'para',
      text: 'The machine in action on right triangles first, because the height is one of the legs and no construction is needed. The 3-4-5 triangle: legs 3 and 4 about the right angle, hypotenuse 5 (3² + 4² = 5², the Pythagorean identity you proved in its own chapter). Area = ½ × 3 × 4 = 6. Then the scaled witness: the 24-32-40 right triangle is the 3-4-5 triple times eight — 24² + 32² = 576 + 1024 = 1600 = 40² — and its area is ½ × 24 × 32 = 384. Both numbers ride the harness. Scaling check before we go on: doubling BOTH legs quadruples the area (the machine is a product), and the 24-32-40 triangle is the 3-4-5 with each leg multiplied by 8 — and 6 × 8 × 8 = 384. The product structure of the machine shows through.',
    },

        /* -------------------------------------------------------------- */
    /* 5. the obtuse case: the altitude may fall outside              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The obtuse case: when the foot falls outside the base' },
    {
      kind: 'para',
      text: 'Everything so far quietly assumed the altitude lands ON the base. For an obtuse triangle — one angle wider than 90° — it does not: drop the altitude from the vertex at the sharp end and the foot lands BEYOND the base, on its extension. Students meet this case in tests and lose marks not because the machine fails but because they distrust it. So meet the case head-on with the chapter witness: a triangle with base 4 and sides 13 and 15. The angle at the base is obtuse, the altitude from the opposite vertex has length 12, and the foot sits 5 units OUTSIDE the base. The area is ½ × 4 × 12 = 24 — and the whole craft is confirming those three numbers honestly.',
    },
        {
      kind: 'derivation',
      title: 'Finding the external altitude of the 13-15-4 triangle',
      statement: "Claim: for the 13-15-4 triangle the altitude foot lands OUTSIDE the 4-base, 5 units beyond B, with height 12 \u2014 the two-Pythagoras subtraction handles the external foot with no special handling.",
      steps: [
        {
          label: "Name the triangle",
          explanation: 'Let the triangle have base BC = 4 and sides AB = 13, AC = 15; drop the altitude from A to the line BC and let it land at L, outside the segment, with BL = x and the height AL = h.',
        },
        {
          label: "First Pythagoras (ALB)",
          explanation: 'Now Pythagoras in the right triangle ALB: x² + h² = 13² = 169.',
        },
        {
          label: "Second Pythagoras (ALC)",
          explanation: 'So Pythagoras in the right triangle ALC, whose ground leg is LC = LB + BC = x + 4: (x + 4)² + h² = 15² = 225.',
        },
        {
          label: "Subtract \u2014 foot freed",
          explanation: 'Hence subtract the first equation from the second: (x + 4)² − x² = 225 − 169, so 8x + 16 = 56, giving 8x = 40 and x = 5.',
        },
        {
          label: "Height recovered, triple surfaced",
          explanation: 'Now the first equation returns the height: h² = 169 − 25 = 144, so h = 12 — and the 5-12-13 triple surfaces inside the algebra, exactly as it did in the constructions chapter.',
        },
        {
          label: "Machine survives the obtuse case",
          explanation: 'Therefore A = ½ · BC · AL = ½ × 4 × 12 = 24: the machine survives the obtuse case untouched, because additivity never cared where the foot landed.',
        },
      ],
      result: "A = \u00bd \u00d7 4 \u00d7 12 = 24 \u2014 the machine survives the obtuse case untouched.",
    },
    {
      kind: 'figure',
      caption: 'The obtuse plate: the 13-15-4 triangle with the dashed extension of its short base, the external foot L five units beyond B, the amber altitude of 12 with its right-angle mark, and the area verdict ½ · 4 · 12 = 24.',
      svg: geo91FigObtuse('An obtuse triangle with base 4, sides 13 and 15, external foot L, altitude 12 and area 24.'),
    },
    {
      kind: 'para',
      text: 'The same algebra closes the chapter bridge triangle: sides 13, 14, 15 with base 14. Here the foot lands INSIDE (the triangle is acute), splitting the base into x and 14 − x with x = (14² + 13² − 15²)/(2 × 14) = 140/28 = 5, so the split is 5 and 9, both sub-triangles right: 5-12-13 and 9-12-15 (check: 9² + 12² = 81 + 144 = 225 = 15²). The height is 12 again and the area is ½ × 14 × 12 = 84. Notice the pattern underneath: the SAME altitude 12 serves both triangles, and the hidden Pythagorean triples in the foot splits are not luck — they are the algebra of right triangles wearing different base lengths. This 84 is the flagship witness of the NEXT lesson, where Heron will recover it from the three sides alone.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the machine never breaks',
      text: 'The area machine ½ × b × h does not know whether the foot fell inside or outside. The two postulates price regions by what they are, not by where their perpendiculars land: sliding the apex changes the shape but not the base, not the parallel line through it, and not the height. The next section turns that observation into a theorem of its own — and the exercises will make you earn it twice, once with the foot inside and once with it outside.',
    },

    /* -------------------------------------------------------------- */
    /* 6. equal areas: common base, same parallels                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Equal areas: the common-base theorem' },
    {
      kind: 'para',
      text: 'Here is the first area theorem that is not a formula but a COMPARISON. Fix a segment AB — the common base — and a line through it. Fix a second line, parallel to the first, at height h. Now pick ANY point C on that upper parallel and form triangle ABC: its area is ½ × b × h. Slide C along the parallel to any other point C′ and form triangle ABC′: the base is the same segment, the height is the same perpendicular gap, and the machine prices it ½ × b × h again. The two triangles have DIFFERENT shapes — one leans left, one leans right, their side lengths disagree completely — and the SAME area. That is Figure F7, and the equation block below is its whole content.',
    },
    {
      kind: 'equation',
      latex: 'A(\\triangle ABC) = \\tfrac{1}{2}\\, b h = A(\\triangle ABC\\prime) \\quad \\text{for every } C\\prime \\text{ on the parallel} \\tag{9.1}',
      note: 'the common-base equal-area law: equal base, equal height, equal area — shape independence is the entire theorem',
    },
    {
      kind: 'para',
      text: 'The theorem earns its keep the moment a figure hides a height from you. Suppose two triangles stand on the same base of 10 between the same parallels and the first has area 20 — then the second has area 20 too, no measurement required, because the theorem says the ½·b·h value is a property of the STRIP, not of the apex. Examinations adore this move: a quadrilateral or a composite region is drawn with an apex somewhere along a parallel and the whole computation collapses to "same base, same strip, same area". The sweep figure shows three apexes on one parallel; the shaded middle triangle and the two outlined cousins all price at ½ × 10 × 4 = 20.',
    },
    {
      kind: 'figure',
      caption: 'The same-parallels sweep: three apexes riding one parallel above a common base of 10, the middle triangle shaded, every triangle in the strip priced at ½ · 10 · 4 = 20 regardless of its lean.',
      svg: geo91FigSweep('Three triangles on a common base between the same parallels, each with area twenty.'),
    },
    {
      kind: 'para',
      text: 'One caution keeps the theorem honest: the base must be COMMON — the same segment, not merely equal segments — and the parallels must be the SAME two lines. Equal-area triangles on two different bases of equal length in two different strips are equal for the computational reason (same b, same h) rather than the structural one, and a proof that cites the theorem where only the computation applies is a proof wearing borrowed clothes. The distinction matters in the exercises: some ask you to CITE the common-base law, others ask you to COMPUTE both areas — and the mark scheme knows the difference even if the answer agrees.',
    },

    /* -------------------------------------------------------------- */
    /* 6b. the park priced twice, and the median fair share          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The park priced twice, and the median\u2019s fair share' },
    {
      kind: 'para',
      text: 'Every triangle so far was priced by ONE base and ONE height chosen for us by the givens. But the machine accepts any side as the base — and a triangle that is honest once must be honest again. Take the park triangle back down off the shelf: legs 24 and 32 about the right angle, hypotenuse 40, area $\\tfrac{1}{2} \\cdot 24 \\cdot 32 = 384$. Now price it AGAIN, treating the hypotenuse 40 as the base. The altitude to the hypotenuse drops from the right-angle corner and splits the base into two pieces; the piece nearest the leg 24 runs $x = \\tfrac{24^2 + 40^2 - 32^2}{2 \\cdot 40} = \\tfrac{1152}{80} = 14.4$, and the height comes out of Pythagoras: $h^2 = 24^2 - 14.4^2 = 576 - 207.36 = 368.64$, so $h = 19.2$ — an EXACT decimal, not a rounded convenience. The machine then certifies the second price: $\\tfrac{1}{2} \\cdot 40 \\cdot 19.2 = 384$, the same 384 through a different door. And the two halves are old friends in disguise: the near half runs 14.4-19.2-24 — a 3-4-5 scaled by 4.8 — and the far half runs 25.6-19.2-32 — a 3-4-5 scaled by 6.4 with the legs swapped. Every altitude-to-the-hypotenuse drop in a right triangle cuts the triple into two smaller triples, and the arithmetic lands exactly every time the given triple is Pythagorean.',
    },
    {
      kind: 'derivation',
      title: 'The altitude read backwards: h = 2K/b',
      statement: 'Claim: for any triangle of area K and chosen base b, the altitude h to that base satisfies $h = \\tfrac{2K}{b}$ — the machine run in reverse, from the area back to the height.',
      steps: [
        {
          label: 'Start from the machine',
          formula: 'K = \\tfrac{1}{2} b h',
          explanation: 'The area machine takes the base and the height and produces the area. Nothing in it is one-way: it is one equation in three quantities, and any two determine the third.',
        },
        {
          label: 'Solve for the height',
          formula: '2K = b h \\to h = \\tfrac{2K}{b}',
          explanation: 'Multiply both sides by 2, then divide by the base. The height is the area doubled, per unit of base — which is exactly the intuition: the height counts how many base-lengths of area the triangle carries.',
        },
        {
          label: 'Certify on the park',
          formula: 'h = \\tfrac{2 \\cdot 384}{40} = 19.2',
          explanation: 'The legs route priced the park at 384; the reversed machine hands back the hypotenuse altitude 19.2 with no construction at all — and the direct computation above (foot 14.4, Pythagoras) independently agrees. Two routes, one number: that agreement is the whole verify-first discipline in miniature.',
        },
      ],
      result: 'The altitude to any base of a triangle of area K is $h = \\tfrac{2K}{b}$ — the machine runs forwards to price areas and backwards to recover heights, and every honest triangle agrees with itself both ways.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The median\u2019s fair share',
      text: 'A MEDIAN joins a vertex to the midpoint of the opposite side, and it always cuts the area exactly in half: the two small triangles stand on bases of $\\tfrac{b}{2}$ (the median lands at the midpoint) with the SAME height (their apexes coincide at the original vertex), so each carries $\\tfrac{1}{2} \\cdot \\tfrac{b}{2} \\cdot h = \\tfrac{K}{2}$. The equal split needs no symmetry of the TRIANGLE — a scalene triangle\u2019s median is just as fair — because the fairness lives in the machine\u2019s base factor, not in the shape. Every median of every triangle bisects its area, three medians, three fair shares each.',
    },
    {
      kind: 'para',
      text: 'The fair-share fact certifies itself on the bridge triangle: the 13-14-15 triangle priced 84 through its altitude 12 to the base 14. Draw the median from the apex to the midpoint of that base: the two small triangles stand on bases of 7 with the same height 12, so each prices $\\tfrac{1}{2} \\cdot 7 \\cdot 12 = 42$ — and $42 + 42 = 84$, the whole. The next lesson will recover this same 84 from the three sides alone, with no altitude and no foot split at all; the median\u2019s split is one more way the SAME number shows through, which is exactly why it makes the best possible bridge: area is a property of the triangle, and every honest route lands on it.',
    },
    {
      kind: 'example',
      title: 'Illustration 5 — the roof\u2019s altitude recovered from its area',
      steps: [
        'Split the question: a right triangle with legs 10 and 24 about the right angle, hypotenuse 26 (check: $10^2 + 24^2 = 100 + 576 = 676 = 26^2$).',
        'Now the area, the easy way: the legs are perpendicular, so $K = \\tfrac{1}{2} \\cdot 10 \\cdot 24 = 120$.',
        'Now the altitude to the hypotenuse, the reversed machine: $h = \\tfrac{2K}{26} = \\tfrac{240}{26} = \\tfrac{120}{13} \\approx 9.2307692$.',
        'Hence the foot: the near piece runs $x = \\tfrac{10^2 + 26^2 - 24^2}{2 \\cdot 26} = \\tfrac{200}{52} = \\tfrac{50}{13} \\approx 3.8461538$.',
        'Check the split by Pythagoras: $10^2 - x^2 = 100 - \\tfrac{2500}{169} = \\tfrac{14400}{169}$, and $\\sqrt{\\tfrac{14400}{169}} = \\tfrac{120}{13}$ — the same height, certified twice.',
        'Hence $K = 120$ square units and the hypotenuse altitude is $\\tfrac{120}{13} \\approx 9.2307692$ with the foot $\\tfrac{50}{13} \\approx 3.8461538$ from the near corner.',
      ],
      answer: 'area 120 square units; altitude to the 26-side 120/13 ≈ 9.2307692, foot 50/13 ≈ 3.8461538.',
    },
    {
      kind: 'table',
      caption: 'The same triangle, two machines: each witness priced by its friendly route and re-priced by the reversed machine on a second base — every row\u2019s two prices agree, because the area belongs to the triangle and not to the route. The last row previews the next lesson, where Heron\u2019s formula prices all three sides at once with no altitude anywhere.',
      head: ['triangle', 'friendly route', 'area', 'second base, reversed machine'],
      rows: [
        ['3-4-5', 'legs 3, 4', '6', 'base 5: h = 12/5 = 2.4 — ½·5·2.4 = 6'],
        ['park 24-32-40', 'legs 24, 32', '384', 'base 40: h = 19.2 — ½·40·19.2 = 384'],
        ['bridge 13-14-15', 'base 14, foot 5/9, h 12', '84', 'base 15: foot 6.6, h = 11.2 — ½·15·11.2 = 84'],
        ['9-10-17', 'base 17, foot 154/17, h = 72/17', '36', 'base 9: h = 8 — ½·9·8 = 36'],
      ],
    },
    {
      kind: 'para',
      text: 'Two honest notes before the door opens. First, the 9-10-17 row hides its prettiest fact in plain sight: priced on base 9 the height is exactly 8, because 9-10-17 is one of the triples whose altitude lands on a whole number — the Heron side of the next lesson will show why such surprises cluster near the near-degenerate triangles. Second, the reversed machine never lies about FEASIBILITY: a demanded height larger than every side is not a hard question but an impossible one, and $h = \\tfrac{2K}{b}$ against the triangle\u2019s own sides exposes it immediately. The machine, run forwards or backwards, is the same single equation — and every exam question in this chapter, however it is dressed, is that equation wearing given two of its three letters and asking for the third.',
    },
    {
      kind: 'para',
      text: 'The examination register makes the third face explicit. Some questions hand you the base and the height and ask for the area — the machine forwards, one multiplication and a half. Some hand you the area and the base and ask for the height — the machine reversed, $h = \\tfrac{2K}{b}$, exactly the park\u2019s 19.2 route. And some hand you the area and the height and ask for the BASE: $b = \\tfrac{2K}{h}$, the same reversal on the other factor — a triangle of area 96 standing on an altitude of 12 must stand on a base of 16, and no diagram is needed to say so. Practise all three faces until the choice is reflexive: the mark scheme\u2019s variant list is little more than the machine\u2019s variable list, read in every order.',
    },

    /* -------------------------------------------------------------- */
    /* 7. additivity at work: composites and the honest door          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Additivity at work: composite regions and the open door' },
    {
      kind: 'para',
      text: 'Postulate A2 turns every composite region into bookkeeping. The L-shape of Figure F8: a 12 × 10 rectangle with the top-right 7 × 5 notch removed. Two roads, both legal. The split road: cut the L into the 5 × 10 left column (area 50) and the 7 × 5 bottom-right rectangle (area 35); the area is 50 + 35 = 85. The subtraction road: price the full 12 × 10 = 120 box and subtract the missing 7 × 5 = 35 notch; the area is 120 − 35 = 85. The two roads agree because splitting a region and removing a region are both A2 operations — and when they DISAGREE in an exercise, the arithmetic is wrong, because the postulates are not optional.',
    },
    {
      kind: 'figure',
      caption: 'The composite discipline: the L-shaped region (outer 12 × 10, notch 7 × 5) split by dashed lines into the 5 × 10 column and the 7 × 5 rectangle, pricing 50 + 35 = 85 either way you run the bookkeeping.',
      svg: geo91FigL('An L-shaped region split into a five by ten rectangle of area fifty and a seven by five rectangle of area thirty-five, totalling eighty-five.'),
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the cross-paths garden: the subtract-once rule',
      steps: [
        'Now price the field whole: 30 × 20 = 600 square metres.',
        'So price the vertical path strip: 30 × 2 = 60; the horizontal strip: 20 × 2 = 40.',
        'Hence the crossing square 2 × 2 = 4 was counted in BOTH strips, so the true path area is 60 + 40 − 4 = 96.',
        'Therefore grass = 600 − 96 = 504 square metres — the subtract-once rule, and the reason the crossing square is drawn red in the solution figure.',
      ],
      answer: '504 square metres',
    },
    {
      kind: 'para',
      text: 'The garden problem is the archetype of a whole examination family — paths, borders, ring-roads — and every member is solved by the same three-beat rhythm: price the whole, price the parts, fix the double count. Figure S3 in the exercises walks it in pictures. What makes the family honest rather than trick-based is that each beat is a postulate: the whole-price is the rectangle machine, the part-prices are machines too, and the subtract-once fix is additivity applied in reverse. When a student later meets the same rhythm with VOLUMES in the solids chapter, the muscles are already there.',
    },
    {
      kind: 'para',
      text: 'Now the honest door. Every machine in this lesson needs a HEIGHT. The rectangle hands it over for free; the parallelogram needs one perpendicular dropped; the triangle needs one altitude found — and finding it needs either a right angle already in the figure or the Pythagorean algebra of the obtuse case. But the examination and the field survey keep asking a question this lesson cannot answer cleanly: the THREE SIDES are given and nothing else. The foot-split algebra still runs — for the 9-10-17 triangle it returns the rational-but-fractional height 72/17 (area 36), and for the 11-12-13 triangle it returns the SURD height 12√105/13 (area 6√105 ≈ 61.4817046) — but every new triangle restarts the whole campaign, and a draughtsman pricing forty plots a day does not want a fresh algebra each time. What the craft needs is a machine that eats three sides and returns the area directly. That machine exists; its name is Heron\u2019s formula; it is the next lesson, and it will be DERIVED here in this book, not announced.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam shape of this lesson',
      text: 'Three question families own the marks. (1) MACHINE RUNS: price a rectangle, parallelogram or triangle from the right inputs — the trap is always the slant-instead-of-height substitution. (2) THE OBTUSE CASE: an external-foot altitude via the two-Pythagoras subtraction, with the hidden triple doing the rescue. (3) COMPOSITES: the split/add or whole/subtract bookkeeping, with the cross-paths double count as the starred trap. And the theory questions ask WHY: which postulate carries the cut-and-slide, why the common-base law needs the same strip, where the ½·b·h machine stalls. Answer the why-questions in postulate language — A1 and A2 — and the marks follow.',
    },
    {
      kind: 'table',
      caption: 'The chapter witness bench: every number is recomputed by the run-138 pin harness before any prose ships.',
      head: ['figure', 'inputs', 'machine', 'area'],
      rows: [
        ['unit squares', '5 × 3', 'tile count', '15'],
        ['floor', '12 × 8', 'A = b × h', '96'],
        ['square', '9 × 9', 'A = b × h', '81'],
        ['parallelogram', 'b = 10, h = 4', 'cut-and-slide → box', '40'],
        ['triangle on it', 'b = 10, h = 4', '½ × b × h', '20'],
        ['right 3-4-5', 'legs 3, 4', '½ · leg · leg', '6'],
        ['park right', 'legs 24, 32', '½ · leg · leg', '384'],
        ['bridge acute', '13-14-15, base 14', 'foot 5/9, h = 12', '84'],
        ['obtuse', '13-15-4, base 4', 'external foot 5, h = 12', '24'],
        ['L-shape', '12 × 10 minus 7 × 5', 'split or subtract', '85'],
        ['garden', '30 × 20, paths 2', 'whole − (60 + 40 − 4)', '504'],
      ],
    },

        /* -------------------------------------------------------------- */
    /* 8. self-check quiz — key [3, 2, 0, 1, 4]                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The "height" that the parallelogram machine A = b × h prices is…',
          options: [
            'the length of the slanted side, because the shape leans',
            'whatever side is longest, since area favours big numbers',
            'the diagonal that crosses the parallelogram',
            'the PERPENDICULAR distance between the two parallel sides — the vertical gap, whatever the lean',
            'half the base, by symmetry with the triangle machine',
          ],
          answer: 3,
          explain: 'The cut-and-slide proof builds a rectangle whose second side is the perpendicular gap, so the machine prices the GAP — the slant never enters the arithmetic (option (a) is the classic trap, legal-looking and wrong). Option (b) invents a longest-side rule no postulate supports. Option (c) confuses a measuring segment with a distance between parallel lines. Option (e) confuses the triangle machine with the parallelogram one.',
        },
        {
          q: 'The area of the 3-4-5 right triangle (legs 3 and 4 about the right angle) is…',
          options: [
            '15 — half the perimeter times two',
            '12 — the product of all three sides',
            '6 — ½ × 3 × 4, the legs about the right angle',
            '10 — the hypotenuse times two',
            '60 — the full product divided by nothing',
          ],
          answer: 2,
          explain: 'In a right triangle the legs are base and height simultaneously, so A = ½ × 3 × 4 = 6. Option (a) is the perimeter in disguise (3+4+5=12, and 12+3=15 has no machine behind it). Option (b) is abc, a product of all three sides with no proof. Option (d) uses the hypotenuse as if it were a leg. Option (e) forgot the ½ and the choice of two legs.',
        },
        {
          q: 'In the 13-15-4 triangle (base 4, sides 13 and 15), the altitude from the sharp vertex…',
          options: [
            'lands 5 units OUTSIDE the base, with height 12 — the two-Pythagoras subtraction finds both',
            'lands inside the base, splitting it 2 and 2',
            'does not exist, because the triangle is obtuse',
            'lands inside, splitting the base 1 and 3',
            'lands 12 units out along the extension',
          ],
          answer: 0,
          explain: 'The subtraction x² + h² = 169 against (x + 4)² + h² = 225 gives 8x + 16 = 56, so x = 5 — and since the base is only 4, that puts the foot 5 units BEYOND the near endpoint: EXTERNAL, on the extension; then h² = 169 − 25 = 144, h = 12. Option (b) halves nothing in this triangle. Option (c) is a category error: obtuse triangles have altitudes; the feet just land on extensions. Option (d) would need a Pythagorean triple on a 1-3 split — none exists. Option (e) swaps the height and the external distance.',
        },
        {
          q: 'Two triangles stand on the SAME base between the SAME two parallels. They are…',
          options: [
            'necessarily congruent, since same base and same height fix the shape',
            'of EQUAL AREA, though generally of different shapes and side lengths',
            'in a ratio fixed by how far apart their apexes sit along the parallel',
            'never equal in area unless the apexes coincide',
            'necessarily similar, by the parallel postulate',
          ],
          answer: 1,
          explain: 'The common-base law prices every triangle in the strip at ½ × b × h — the apex may slide the whole parallel without touching the area (that is exactly what the sweep figure shows). Congruence (option (a)) fails the moment the apex moves; sliding changes side lengths. Option (c) invents a distance law that no postulate grants. Option (d) is the opposite of the theorem. Option (e) confuses equal area with similarity — sliding produces scalene and near-isosceles cousins with one area.',
        },
        {
          q: 'The 12 × 10 rectangle with the 7 × 5 top-right notch removed (the L-shape) has area…',
          options: [
            '120 — the full rectangle, the notch is negligible',
            '95 — half the notch was subtracted',
            '35 — only the remaining rectangle counts',
            '60 — half the outer rectangle',
            '85 — by the split (50 + 35) AND by subtraction (120 − 35): the two roads agree',
          ],
          answer: 4,
          explain: 'Split road: the 5 × 10 column (50) plus the 7 × 5 rectangle (35) gives 85. Subtraction road: the full 12 × 10 = 120 box minus the 7 × 5 = 35 notch gives 85. Additivity forces the two roads to agree — that agreement is not luck but the postulate doing its job. Option (a) ignored the notch; (b) subtracted half a notch with no postulate behind the halving; (c) priced only one part; (d) invented a halving.',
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
                    q: 'A rectangle measures 12 cm by 7 cm. State the machine you use and compute its area.',
                    solution: [
                'The sides are perpendicular by definition of a rectangle, so the rectangle machine applies directly.',
                'Now compute: A = b × h = 12 × 7 = 84.',
                'So the area is 84 square centimetres — twenty-eight unit squares per band, three bands.',
                      ],
          answer: '84 cm²',
                  },
          {
                    q: 'A square has side 6 m. Find its area, and say why the square case is a special case of the rectangle machine.',
                    solution: [
                'A square is the rectangle with base equal to height: b = h = 6.',
                'So A = b × h = 6 × 6 = 36 square metres.',
                'Hence the special notation b² — "six squared" is thirty-six — is just the machine with its two inputs equal.',
                      ],
          answer: '36 m²',
                  },
          {
                    q: 'A triangle has base 14 cm and the perpendicular height to that base is 5 cm. Compute the area.',
                    solution: [
                'The inputs are exactly what the triangle machine eats: base and the perpendicular height.',
                'Now A = ½ × b × h = ½ × 14 × 5 = ½ × 70 = 35.',
                'So the area is 35 square centimetres.',
                      ],
          answer: '35 cm²',
                  },
        ] },
        { level: 'L2', questions: [
          {
                    q: 'A parallelogram has base 9 cm and height 6 cm, with the slanted side 7 cm long. Compute the area — and state which given number the machine refuses.',
                    solution: [
                'The machine prices the perpendicular gap: A = b × h = 9 × 6 = 54 square centimetres.',
                'So the slant side 7 is the refused input: the cut-and-slide proof builds the rectangle from the gap, not the lean.',
                'Hence any answer using 7 (like 9 × 7 = 63) is a legal-looking use of an illegal input — the height must be perpendicular.',
                      ],
          answer: '54 cm² (the slant 7 is refused)',
                  },
          {
                    q: 'A right triangle has legs 9 cm and 12 cm about the right angle, and hypotenuse 15. Find its area two ways: by the leg machine, and by ½ × hypotenuse × (altitude to the hypotenuse) after you find that altitude.',
                    solution: [
                'Now the leg road: A = ½ × 9 × 12 = 54 square centimetres.',
                'So the second road needs the altitude d to the hypotenuse: the area identity ½ · 15 · d = 54 forces d = 108/15 = 7.2.',
                'Hence the check road: ½ × 15 × 7.2 = 54 — the same number, because area does not care which side wears the base label.',
                      ],
          answer: '54 cm² (altitude to hypotenuse 7.2 cm)',
                  },
          {
                    q: 'A rectangular hall is 6 m by 5 m. Carpet costs ₹80 per square metre. Find the total cost.',
                    solution: [
                'Now the machine prices the hall: A = 6 × 5 = 30 square metres.',
                'So the cost is 30 × 80 = 2400.',
                'Hence the carpeting costs ₹2,400 — the unit bookkeeping (square metres × rupees per square metre) tracks itself.',
                      ],
          answer: '₹2,400',
                  },
        ] },
        { level: 'L3', questions: [
          {
                    q: 'A parallelogram has base 12 cm, slanted side 5 cm, and the perpendicular distance between its parallel sides is 4 cm. Compute the area, and explain why the slant side never enters it.',
                    solution: [
                'The machine eats the perpendicular distance: A = 12 × 4 = 48 square centimetres.',
                'So why is 5 refused? The cut-and-slide moves the flank triangle by a TRANSLATION; the reassembled rectangle has sides base 12 and gap 4, and the slant is only the hypotenuse of the moved flank (indeed a 3-4-5 flank).',
                'Hence the lean is bookkeeping that cancels: 12 × 5 would price a rectangle the dissection never builds.',
                      ],
          answer: '48 cm²',
          figures: [{
                        caption: 'The reassembly walk: the leaning parallelogram, the amber flank cut at its foot, and the 12 × 4 rectangle the pieces compose — the machine priced the gap all along.',
                        svg: geo91FigReassemble('Three panels showing the parallelogram, the cut flank triangle, and the reassembled rectangle of area forty-eight base twelve gap four.'),
                      }],
                  },
          {
                    q: 'An isosceles triangle has two sides of 5 cm and a base of 6 cm. Find its area (hint: drop the altitude to the base and use Pythagoras).',
                    solution: [
                'The altitude to the base of an isosceles triangle bisects the base: each half is 3 cm.',
                'Now Pythagoras in either half: h² = 5² − 3² = 25 − 9 = 16, so h = 4.',
                'So A = ½ × 6 × 4 = 12 square centimetres — and note the half-base 3, height 4, side 5 is the 3-4-5 triple again.',
                      ],
          answer: '12 cm²',
                  },
          {
                    q: 'A triangle has base 4 cm and the two sides from the base endpoints are 13 cm and 15 cm. Compute its area, naming the position of the altitude foot.',
                    solution: [
                'Let the foot L sit at distance x from the near endpoint, possibly outside, and the height be h.',
                'Now the two Pythagoras equations: x² + h² = 169 and (x + 4)² + h² = 225.',
                'So subtracting gives 8x + 16 = 56, hence x = 5 — and since 5 > 4, the foot is 5 units OUTSIDE the base; h² = 169 − 25 = 144, h = 12.',
                'Therefore A = ½ × 4 × 12 = 24 square centimetres; the external foot never bothered the machine.',
                      ],
          answer: '24 cm² (external foot 5, height 12)',
          figures: [{
                        caption: 'The obtuse computation plate: the external foot at distance 5, the 5-12-13 rescue of the height, and the Heron cross-check agreeing at 24.',
                        svg: geo91FigObtuseSol('The obtuse 13-15-4 triangle computation with external foot five, height twelve and the Heron cross-check at twenty-four.'),
                      }],
                  },
        ] },
        { level: 'L4', questions: [
          {
                    q: 'A triangle has sides 13, 14, 15. Taking the side of length 14 as the base, find where the altitude foot lands, the height, and the area.',
                    solution: [
                'Let the foot split the base 14 into x (near the side-13 endpoint) and 14 − x.',
                'Now the two Pythagoras equations: x² + h² = 13² = 169 and (14 − x)² + h² = 15² = 225.',
                'So subtracting: (14 − x)² − x² = 56, hence 196 − 28x = 56, giving 28x = 140 and x = 5 — an INSIDE foot with split 5 and 9.',
                'Hence h² = 169 − 25 = 144, h = 12: the hidden triples are 5-12-13 and 9-12-15 (81 + 144 = 225).',
                'Therefore A = ½ × 14 × 12 = 84 square centimetres — the flagship witness the next lesson recovers from the sides alone.',
                      ],
          answer: 'foot split 5/9, h = 12, A = 84 cm²',
                  },
          {
                    q: 'A 40 m × 25 m field has two 3 m wide paths crossing at right angles, one parallel to each side. Find the grass area.',
                    solution: [
                'Now the whole field: 40 × 25 = 1000 square metres.',
                'So the vertical strip: 40 × 3 = 120; the horizontal strip: 25 × 3 = 75.',
                'Hence the crossing 3 × 3 = 9 is counted twice; true path area = 120 + 75 − 9 = 186.',
                'Therefore grass = 1000 − 186 = 814 square metres — the subtract-once rule scales to any widths.',
                      ],
          answer: '814 m²',
          figures: [{
                        caption: 'The cross-paths machine: the two amber strips, the red double-counted crossing, and the add-then-subtract-once bookkeeping to 504 in the illustrated 30 × 20 sibling.',
                        svg: geo91FigComposite('A field with two crossing path strips and the double-count fix, annotated to the grass total.'),
                      }],
                  },
        ] },
        { level: 'L5', questions: [
          {
                    q: 'State the common-base equal-area law precisely, name the postulate(s) it rests on, and exhibit two NON-congruent triangles on base 10 between the same parallels that both have area 20.',
                    solution: [
                'The law: every triangle on the same base segment, with apex on the same parallel line, has the same area ½ × b × h.',
                'Now the proof rests on the area machine (itself from A1 and A2) — the base and the parallel strip fix b and h, and the apex position enters no formula.',
                'So the two exhibits: apex at (2, 4) and apex at (8, 4) over the base from (0, 0) to (10, 0) — different side lengths (about 4.47 versus 8.94 on one side), the same ½ × 10 × 4 = 20.',
                'Hence congruence fails while area agrees: the strip, not the apex, owns the number.',
                      ],
          answer: 'equal areas 20 each; congruence fails',
                  },
          {
                    q: 'A park is a 20 m × 12 m rectangle; a right-triangular pond with legs 6 m and 8 m is carved out at one corner. Find the lawn area.',
                    solution: [
                'Now the whole park: 20 × 12 = 240 square metres.',
                'So the pond is a right triangle: ½ × 6 × 8 = 24 square metres.',
                'Hence lawn = 240 − 24 = 216 square metres — the subtraction road of additivity, with the pond as the hole.',
                      ],
          answer: '216 m²',
                  },
        ] },
        { level: 'L6', questions: [
          {
                    q: 'The L-shaped region (outer 12 × 10, notch 7 × 5) was priced by BOTH the split road and the subtraction road, and the roads agreed at 85. Explain why agreement was guaranteed, and what would violate which postulate if the roads disagreed.',
                    solution: [
                'The split road uses A2 forward: the L is the union of the 5 × 10 column and the 7 × 5 rectangle meeting along a full edge, so its area IS 50 + 35.',
                'Now the subtraction road uses A2 backward: the full rectangle contains the notch, so the L equals the box minus the notch — and A2 applied to box = L ∪ notch gives 120 = A(L) + 35.',
                'So both roads are restatements of the SAME postulate applied to the same dissection family; agreement is forced, not coincidental.',
                'Hence if two honest roads disagreed, one of the "regions" was not a region — overlapping pieces (A2 needs meeting-at-the-boundary only) or an arithmetic slip; the postulate is never the suspect.',
                      ],
          answer: 'agreement is forced by A2; disagreement means overlapping pieces or arithmetic error',
                  },
          {
                    q: 'Research-and-craft: the ½·b·h machine needs a height. Price the 11-12-13 triangle by the foot-split road (base 13), watch the height turn surd, and state honestly what the NEXT lesson must build.',
                    solution: [
                'Let the foot split the base 13 into x and 13 − x, with the side 12 at the near endpoint: the two Pythagoras equations are x² + h² = 144 and (13 − x)² + h² = 121.',
                'Now subtracting the second from the first: x² − (13 − x)² = 23, so 26x − 169 = 23 and x = 192/26 = 96/13 ≈ 7.385 — an inside foot splitting 96/13 and 73/13.',
                'So h² = 144 − (96/13)² = (144·169 − 9216)/169 = 15120/169, giving h = 12√105/13 ≈ 9.4514 — a SURD height — and A = ½ · 13 · 12√105/13 = 6√105 ≈ 61.4817046.',
                'Hence the honest cost of the old road: a fresh algebra per triangle, with surd heights to carry through every later computation — and Heron next lesson will price this same triangle from s = 18 alone: K = √(18·7·6·5) = √3780 = 6√105, the same 61.4817046 with no altitude at all.',
                'Therefore the next lesson builds the sides-only machine — Heron\u2019s formula — derived, not announced.',
                      ],
          answer: 'h = 12√105/13 ≈ 9.4514, A = 6√105 ≈ 61.4817046; Heron next',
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
        { term: 'unit-square axiom', def: 'a 1 × 1 square has area 1 — the meaning of "square unit" and the ground floor of every area statement' },
        { term: 'area postulate A1 (congruence invariance)', def: 'congruent figures have equal areas; rigid motions never change area' },
        { term: 'area postulate A2 (additivity)', def: 'a region union of two parts meeting at most at the boundary has area the sum of the parts' },
        { term: 'base and height (b, h)', def: 'a chosen side and the PERPENDICULAR distance to it (or to the line containing it) — the only pair the machines eat' },
        { term: 'cut-and-slide dissection', def: 'the proof that a parallelogram reassembles into the b × h rectangle: cut one flank, slide by the translation, SAS fills the gap' },
        { term: 'duplicate completion', def: 'the half-turn twin of a triangle completes a parallelogram — the second proof that the triangle is half the box' },
        { term: 'altitude (and its foot)', def: 'the perpendicular from a vertex to the base line; the foot may land OUTSIDE the base for obtuse triangles' },
        { term: 'common-base equal-area law', def: 'triangles on the same base between the same parallels have equal areas — the apex may slide the whole strip' },
        { term: 'subtract-once rule', def: 'when two composite parts overlap, price the union whole and subtract the double-counted intersection exactly once' },
        { term: 'surd height', def: 'an altitude that is irrational (e.g. 12√105/13 ≈ 9.4514 for the 11-12-13 triangle) — the honest cost of the foot-split road that Heron will retire' },
      ],
    },
        {
      kind: 'formula',
      name: 'rectangle machine',
      latex: 'A = b \\times h',
      note: 'proved by tiling; the first area theorem',
    },
    {
      kind: 'formula',
      name: 'square',
      latex: 'A = b^2',
      note: 'the machine with its two inputs equal',
    },
    {
      kind: 'formula',
      name: 'parallelogram machine',
      latex: 'A = b \\times h',
      note: 'h = the perpendicular gap; cut-and-slide earns it',
    },
    {
      kind: 'formula',
      name: 'triangle machine',
      latex: 'A = \\tfrac{1}{2}\\, b h',
      note: 'two proofs: diagonal halves; duplicate completion',
    },
    {
      kind: 'formula',
      name: 'right-triangle special case',
      latex: 'A = \\tfrac{1}{2} (\\text{leg}_1)(\\text{leg}_2)',
      note: 'the legs are base and height at once',
    },
    {
      kind: 'formula',
      name: 'foot-split algebra',
      latex: 'x = \\dfrac{a^2 + c^2 - b^2}{2a},\\quad h^2 = c^2 - x^2',
      note: 'the two-Pythagoras subtraction; inside or outside feet',
    },
    {
      kind: 'formula',
      name: 'common-base law',
      latex: 'A(\\triangle ABC) = A(\\triangle ABC\\prime)',
      note: 'same base, same parallels — shape independent',
    },
  ],
}

/* -- APPEND TAIL (sections land above this line) -- */
