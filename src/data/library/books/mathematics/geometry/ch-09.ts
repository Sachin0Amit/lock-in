import type { Chapter, Lesson } from '../../../types'

/**
 * Geometry — chapter 9 "Areas: Heron's Formula and the Plane Region" (CLOSED
 * COMPLETE by RUN 140, 2026-11-30 — the maths lane, whole-chapter cadence,
 * v9.6 protocol — three seats banked across runs 138-140).
 *
 * The three seats: 9.1 'Areas of Rectangles, Parallelograms and Triangles'
 * (geo901, banked harness-green v-geo901 58/58); 9.2 'Heron's Formula,
 * Derived' (geo902, banked v-geo902 73/73 — 8,073 words, 8+3 figures, written
 * WHOLE by the orchestrator at RUN 139 after the four-authoring-agent wall);
 * 9.3 'Sectors, Segments and Combinations of Figures' (geo903 — the RUN 139
 * timed-out stray VALIDATED at RUN 140 against spec-geo903.md +
 * scripts/pin_check_geo138.py, then REPAIRED by the orchestrator: the
 * Exercise 7 solution plate repriced honestly to radius 12, the flag outline
 * decimal corrected in three places (12 + 16 + 2√61 ≈ 43.6204994), the
 * garden forgetting-trap prose fixed to its true arithmetic, the 3π quiz
 * option rounded to 9.4247780, and the slice-witness table added — banked
 * v-geo903 124/124, 10,207 words, 10 body + 3 solution figures, quiz
 * [1,4,3,0,2]). The master pin set: scripts/pin_check_geo138.py 98/98.
 *
 * PROVENANCE: ground = the reference-scan-first pass (v9.2 amendment 9,
 * banked in docs/research/GEO_CH09_MASTER_PLAN.md + SOURCE_LOG's run-138
 * block): NCERT class IX Mathematics ch. 12 'Heron's Formula' and ch. 11
 * 'Areas of Parallelograms and Triangles' (the real books — the equal-area
 * figures register, Heron's s-formula with its numeric routes), the NCERT
 * class VII perimeter-and-area register (the circle's regions), the
 * mensuration canon (sector = θ/360 · πr², the segment machine, the
 * inscribed-n-gon walk to π), Archimedes' Measurement of a Circle (the
 * 96-gon bounds 3 10/71 < π < 3 1/7 — stated historically, never
 * reproduced), and the sibling geometry chapters 1-8 (the ratio bank from
 * the bisected equilateral, the Pythagoras engine, the altitude craft).
 * STUDY-NEVER-REPRODUCE absolute: every roster, witness, figure, exercise
 * and quiz item below is OUR OWN, engine-pinned in
 * scripts/verify-book5-ch09.ts (which re-runs the verify-first harnesses
 * against THIS file and closes with the CLOSED chapter census).
 */
/* ================================================================== */
/* lesson 9.1 — from docs/research/geo-ch09-wip/part-geo901.ts              */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — deep blue family,   */
/* hue-shifted to the areas chapter)                                   */
/* ------------------------------------------------------------------ */
const c91 = {
  ink: '#166534', // primary text — deep blue ink
  mid: '#0d9488', // mid blue — axes, shapes, structure
  teal: '#0e7490', // captions, secondary structure, parallels
  amber: '#d97706', // heights, moved pieces, connectors
  orange: '#ea580c', // ticks, highlights, key values
  red: '#dc2626', // right angles, the stalled case
  green: '#16a34a', // verdicts, equal-area certificates
  panel: '#fef3c7', // blue tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#fcd34d', // light separators (bar fills)
  faint: '#fcd34d', // faint grids, arcs
  white: '#ffffff',
  paper: '#ffedd5',
}
const f91 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo91 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo91Txt = (
  x: number, y: number, s: string,
  size = 13, color = c91.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f91}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const geo91Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c91.ink, w = 1.8, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo91Dot = (x: number, y: number, color = c91.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo91Poly = (
  pts: number[][], fill: string, opacity: number, stroke: string, w = 1.8,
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
  parts.push(`<rect x="${x0}" y="${y0}" width="${5 * u}" height="${3 * u}" fill="${c91.panel}" fill-opacity="0.55" stroke="${c91.mid}" stroke-width="1.8"/>`)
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
  parts.push(`<rect x="${x0}" y="${y0}" width="${12 * u}" height="${8 * u}" fill="${c91.panel}" fill-opacity="0.55" stroke="${c91.mid}" stroke-width="1.8"/>`)
  parts.push(geo91Line(x0, y0 + 8 * u + 30, x0 + 12 * u, y0 + 8 * u + 30, c91.amber, 2))
  parts.push(geo91Line(x0, y0 + 8 * u + 24, x0, y0 + 8 * u + 36, c91.amber, 2))
  parts.push(geo91Line(x0 + 12 * u, y0 + 8 * u + 24, x0 + 12 * u, y0 + 8 * u + 36, c91.amber, 2))
  parts.push(geo91Txt(x0 + 6 * u, y0 + 8 * u + 26, 'base b = 12', 12.5, c91.ink))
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
  parts.push(geo91Poly([A, B, C, D], c91.panel, 0.6, c91.mid, 2))
  parts.push(geo91Poly([A, D, H], c91.panel2, 0.85, c91.amber, 1.8))
  parts.push(geo91Line(H[0], H[1], B[0], B[1], c91.ink, 1.8, '7 5'))
  parts.push(geo91Poly([B, C, [476, 240]], 'none', 0, c91.amber, 1.8))
  parts.push(geo91Poly([[380, 240], [476, 112], [476, 240]], c91.panel2, 0.55, c91.amber, 1.8, ))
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
  parts.push(geo91Poly([A, B, C, D], c91.panel, 0.5, c91.mid, 2))
  parts.push(geo91Poly([A, B, D], c91.panel2, 0.75, c91.amber, 1.8))
  parts.push(geo91Line(A[0], A[1], C[0], C[1], c91.ink, 1.8))
  parts.push(geo91Line(B[0], B[1], D[0], D[1], c91.amber, 1.8, ''))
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
  parts.push(geo91Poly([A, B, C], c91.panel, 0.7, c91.mid, 2))
  parts.push(geo91Poly([B, D, C], c91.panel2, 0.7, c91.amber, 1.8))
  parts.push(geo91Line(A[0], A[1], D[0], D[1], c91.faint, 1.6, '6 5'))
  parts.push(geo91Txt(A[0], A[1] + 22, 'A', 12.5, c91.ink), geo91Txt(B[0], B[1] + 22, 'B', 12.5, c91.ink))
  parts.push(geo91Txt(C[0] + 16, C[1] - 4, 'C', 12.5, c91.ink), geo91Txt(D[0] + 6, D[1] - 12, 'D', 12.5, c91.ink))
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
    out.push(geo91Line(cx - dx, cy - dy, cx + dx, cy + dy, color, 1.8))
  }
  return out.join('')
}

/* F6 — the obtuse case: sides 13 and 15 on base 4, altitude foot OUTSIDE, h = 12, K = 24. */
const geo91FigObtuse = (alt: string): string => {
  const parts: string[] = []
  const u = 16
  const B = [320, 260], C = [384, 260], A = [240, 68], L = [240, 260]
  parts.push(geo91Poly([A, B, C], c91.panel, 0.6, c91.mid, 2))
  parts.push(geo91Line(B[0], B[1], L[0], L[1], c91.faint, 2, '6 5'))
  parts.push(geo91Line(A[0], A[1], L[0], L[1], c91.amber, 1.8))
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
  parts.push(geo91Line(A[0] - 40, 240, B[0] + 90, 240, c91.ink, 1.8))
  parts.push(geo91Line(80, 112, 560, 112, c91.teal, 1.8, '8 6'))
  parts.push(geo91Poly([A, B, [280, 112]], c91.panel, 0.65, c91.mid, 2))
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
  parts.push(`<polygon points="${x0},${y0} ${x0 + 5 * u},${y0} ${x0 + 5 * u},${y0 + 5 * u} ${x0 + 12 * u},${y0 + 5 * u} ${x0 + 12 * u},${y0 + 10 * u} ${x0},${y0 + 10 * u}" fill="${c91.panel}" fill-opacity="0.55" stroke="${c91.mid}" stroke-width="1.8"/>`)
  parts.push(geo91Line(x0 + 5 * u, y0, x0 + 5 * u, y0 + 10 * u, c91.amber, 1.8, '6 5'))
  parts.push(geo91Line(x0 + 5 * u, y0 + 5 * u, x0 + 12 * u, y0 + 5 * u, c91.amber, 1.8, '6 5'))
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
  parts.push(geo91Poly([[30, 210], [150, 210], [190, 130], [70, 130]], c91.panel, 0.6, c91.mid, 1.8))
  parts.push(band(20))
  parts.push(geo91Txt(110, 236, 'the parallelogram', 11.5, c91.ink))
  parts.push(geo91Txt(110, 254, 'base 10, height 4', 11, c91.teal))
  // panel 2: cut
  parts.push(geo91Poly([[240, 210], [360, 210], [400, 130], [280, 130]], c91.panel, 0.6, c91.mid, 1.8))
  parts.push(geo91Poly([[240, 210], [280, 130], [280, 210]], c91.panel2, 0.85, c91.amber, 1.8))
  parts.push(geo91Line(280, 210, 360, 210, c91.amber, 1.8, '5 4'))
  parts.push(band(230))
  parts.push(geo91Txt(320, 236, 'cut the left flank', 11.5, c91.ink))
  parts.push(geo91Txt(320, 254, '(the amber triangle)', 11, c91.teal))
  // panel 3: rectangle
  parts.push(`<rect x="460" y="130" width="160" height="80" fill="${c91.panel}" fill-opacity="0.6" stroke="${c91.green}" stroke-width="1.8"/>`)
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
  parts.push(geo91Poly([A, B, C], c91.panel, 0.6, c91.mid, 1.8))
  parts.push(geo91Line(B[0], B[1], L[0], L[1], c91.faint, 2, '5 4'))
  parts.push(geo91Line(A[0], A[1], L[0], L[1], c91.amber, 1.8))
  parts.push(geo91RA(L[0], L[1], 1, 0, 0, -1, 11, c91.red))
  parts.push(geo91Txt(330, 252, '4', 12, c91.ink))
  parts.push(geo91Txt(300, 150, '13', 12, c91.orange, 'end'))
  parts.push(geo91Txt(350, 138, '15', 12, c91.orange))
  parts.push(geo91Txt(250, 158, '12', 12, c91.amber, 'end'))
  parts.push(geo91Txt(215, 252, '5', 12, c91.red))
  parts.push(geo91Txt(445, 130, '13² = 5² + h²  →  h² = 169 − 25', 12, c91.ink, 'start'))
  parts.push(geo91Txt(445, 152, 'h = 12  (the 5-12-13 triple again)', 12, c91.teal, 'start'))
  parts.push(geo91Txt(445, 178, 'A = ½ · 4 · 12 = 24', 13, c91.orange, 'start', '700'))
  parts.push(geo91Txt(445, 204, 'Heron cross-check:', 11.5, c91.ink, 'start'))
  parts.push(geo91Txt(445, 224, 's = 16 → √(16·3·1·12) = √576 = 24', 11.5, c91.green, 'start'))
  parts.push(geo91Head('SOLUTION FIGURE: THE OBTUSE COMPUTATION', 'the external foot, the 5-12-13 rescue, and the Heron agreement'))
  return `<svg viewBox="0 0 640 260" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>The obtuse 13-15-4 triangle with external foot, altitude 12, the Pythagoras line giving h from the 5-12-13 triple, and the Heron cross-check arriving at the same area 24.</desc>${parts.join('')}</svg>`
}

/* S3 — the composite split machine for the garden-with-paths solution. */
const geo91FigComposite = (alt: string): string => {
  const parts: string[] = []
  const x0 = 90, y0 = 60, u = 16
  parts.push(`<rect x="${x0}" y="${y0}" width="${30 * u}" height="${20 * u}" fill="${c91.panel}" fill-opacity="0.45" stroke="${c91.mid}" stroke-width="1.8"/>`)
  parts.push(`<rect x="${x0 + 13 * u}" y="${y0}" width="${2 * u}" height="${20 * u}" fill="${c91.panel2}" stroke="${c91.amber}" stroke-width="1.6"/>`)
  parts.push(`<rect x="${x0}" y="${y0 + 9 * u}" width="${30 * u}" height="${2 * u}" fill="${c91.panel2}" stroke="${c91.amber}" stroke-width="1.6"/>`)
  parts.push(`<rect x="${x0 + 13 * u}" y="${y0 + 9 * u}" width="${2 * u}" height="${2 * u}" fill="${c91.sep}" stroke="${c91.red}" stroke-width="1.6"/>`)
  parts.push(geo91Txt(320, 96, '30 m', 12, c91.ink))
  parts.push(geo91Txt(56, 168, '20 m', 12, c91.ink))
  parts.push(geo91Txt(320, 226, 'paths width 2', 11.5, c91.amber))
  parts.push(geo91Txt(470, 130, 'paths = 60 + 40 − 4', 12, c91.ink, 'start'))
  parts.push(geo91Txt(470, 152, '= 96  (the cross counted twice)', 11.5, c91.teal, 'start'))
  parts.push(geo91Txt(470, 178, 'grass = 600 − 96 = 504', 12.5, c91.green, 'start', '700'))
  parts.push(geo91Head('SOLUTION FIGURE: THE CROSS-PATHS MACHINE', 'add the two path strips, subtract the doubly-counted crossing once'))
  return `<svg viewBox="0 0 640 400" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>A thirty by twenty field with one vertical and one horizontal path strip of width two crossing at a red-marked two by two square, annotated with the add-subtract computation to grass area 504.</desc>${parts.join('')}</svg>`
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

/* ================================================================== */
/* lesson 9.2 — from docs/research/geo-ch09-wip/part-geo902.ts              */
/* ================================================================== */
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
  `<text x="${x}" y="${y}" font-family="${f92}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const geo92Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c92.ink, w = 1.8, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo92Dot = (x: number, y: number, color = c92.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo92Poly = (
  pts: number[][], fill: string, opacity: number, stroke: string, w = 1.8,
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
  parts.push(geo92Txt(320, 16, title, 13, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(320, 32, sub, 11.5, c92.teal, 'middle', '400'))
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
  parts.push(geo92Poly([A, B, C], c92.panel, 0.6, c92.mid, 2))
  parts.push(geo92Line(L[0], L[1], A[0], A[1], c92.faint, 1.6, '5 5'))
  parts.push(geo92Dot(L[0], L[1], c92.faint, 3))
  parts.push(geo92Txt(B[0], B[1] + 22, 'B', 12.5, c92.ink), geo92Txt(C[0] + 2, C[1] + 22, 'C', 12.5, c92.ink))
  parts.push(geo92Txt(A[0], A[1] + 20, 'A', 12.5, c92.ink))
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
  parts.push(geo92Poly([A, B, C], c92.panel, 0.45, c92.mid, 2))
  parts.push(geo92Line(A[0], A[1], L[0], L[1], c92.amber, 2))
  parts.push(geo92RA(L[0], L[1], -1, 0, 0, -1, 12, c92.red))
  parts.push(geo92Txt(B[0] - 12, B[1] + 22, 'B', 12.5, c92.ink), geo92Txt(C[0] + 18, C[1] + 26, 'C', 12.5, c92.ink))
  parts.push(geo92Txt(A[0], A[1] + 20, 'A', 12.5, c92.ink))
  parts.push(geo92Txt(L[0] - 10, L[1] + 28, 'L', 12.5, c92.amber))
  parts.push(geo92Line(B[0], B[1] + 14, L[0], L[1] + 14, c92.orange, 2))
  parts.push(geo92Line(B[0], B[1] + 9, B[0], B[1] + 19, c92.orange, 2))
  parts.push(geo92Line(L[0], L[1] + 9, L[0], L[1] + 19, c92.orange, 2))
  parts.push(geo92Txt(150, 266, 'x = 5', 12.5, c92.orange, 'middle', '700'))
  parts.push(geo92Line(L[0], L[1] + 14, C[0], C[1] + 14, c92.teal, 2))
  parts.push(geo92Line(C[0], C[1] + 9, C[0], C[1] + 19, c92.teal, 2))
  parts.push(geo92Txt(262, 266, '14 − x = 9', 12.5, c92.teal, 'middle', '700'))
  parts.push(geo92Txt(172, 170, 'h = 12', 12.5, c92.amber, 'end', '700'))
  parts.push(geo92Txt(381, 100, 'the foot-split algebra:', 12, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(381, 122, 'two Pythagoras equations,', 12, c92.ink, 'middle'))
  parts.push(geo92Txt(381, 140, 'one subtraction,', 12, c92.ink, 'middle'))
  parts.push(geo92Txt(381, 158, 'and the 5-12-13 triple', 12, c92.teal, 'middle'))
  parts.push(geo92Txt(381, 176, 'surfaces inside the split', 12, c92.teal, 'middle'))
  parts.push(geo92Txt(381, 204, 'K = ½ · 14 · 12 = 84', 13, c92.green, 'middle', '700'))
  parts.push(geo92Head('THE AL CONSTRUCTION', 'altitude from A, foot L on BC — every length here is computed, none assumed'))
  return `<svg viewBox="0 0 640 300" role="img" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title><desc>The thirteen fourteen fifteen triangle with the altitude from A drawn to the foot L, splitting the base fourteen into five and nine, height twelve marked amber, and the area verdict eighty-four.</desc>${parts.join('')}</svg>`
}

/* F3 — the two-Pythagoras system: the two right triangles ALB and ALC
   shaded separately, their equations displayed at the right. */
const geo92FigSys = (alt: string): string => {
  const parts: string[] = []
  const A = [190, 38], B = [110, 230], C = [334, 230], L = [190, 230]
  parts.push(geo92Poly([A, L, B], c92.panel2, 0.8, c92.amber, 1.8))
  parts.push(geo92Poly([A, L, C], c92.panel, 0.8, c92.mid, 1.8))
  parts.push(geo92Line(A[0], A[1], L[0], L[1], c92.amber, 1.8))
  parts.push(geo92RA(L[0], L[1], -1, 0, 0, -1, 12, c92.red))
  parts.push(geo92Txt(B[0], B[1] + 22, 'B', 12.5, c92.ink), geo92Txt(C[0] + 2, C[1] + 22, 'C', 12.5, c92.ink))
  parts.push(geo92Txt(A[0], A[1] + 20, 'A', 12.5, c92.ink), geo92Txt(L[0] - 6, L[1] + 20, 'L', 12.5, c92.amber))
  parts.push(geo92Txt(140, 140, 'c = 13', 12, c92.ink, 'end'))
  parts.push(geo92Txt(273, 140, 'b = 15', 12, c92.ink, 'start'))
  parts.push(geo92Txt(104, 200, 'right triangle ALB', 10.5, c92.amber, 'end'))
  parts.push(geo92Txt(308, 186, 'right triangle ALC', 10.5, c92.mid, 'start'))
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
  parts.push(geo92Poly([A, B, C], c92.panel, 0.5, c92.mid, 1.8))
  parts.push(geo92Line(A[0], A[1], L[0], L[1], c92.amber, 1.8, '5 4'))
  parts.push(geo92Txt(B[0] - 2, B[1] + 18, 'B', 11.5, c92.ink), geo92Txt(C[0] + 4, C[1] + 18, 'C', 11.5, c92.ink))
  parts.push(geo92Txt(A[0], A[1] + 20, 'A', 11.5, c92.ink))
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
  parts.push(geo92Poly([A, B, C], c92.panel, 0.4, c92.mid, 1.8))
  parts.push(`<circle cx="${I[0]}" cy="${I[1]}" r="${r}" fill="${c92.white}" fill-opacity="0.85" stroke="${c92.teal}" stroke-width="2"/>`)
  parts.push(geo92Dot(I[0], I[1], c92.teal, 3.5))
  parts.push(geo92Line(I[0], I[1], T1[0], T1[1], c92.faint, 1.6, '4 4'))
  parts.push(geo92Dot(T1[0], T1[1], c92.teal, 3))
  parts.push(geo92Dot(T2[0], T2[1], c92.teal, 3))
  parts.push(geo92Dot(T3[0], T3[1], c92.teal, 3))
  parts.push(geo92Txt(B[0], B[1] + 22, 'B', 12.5, c92.ink), geo92Txt(C[0] + 2, C[1] + 22, 'C', 12.5, c92.ink))
  parts.push(geo92Txt(A[0], A[1] + 20, 'A', 12.5, c92.ink))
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
  parts.push(geo92Poly([A, B, C], c92.panel, 0.55, c92.mid, 2))
  parts.push(geo92Line(A[0], A[1], L[0], L[1], c92.amber, 2, '5 4'))
  parts.push(geo92Txt(B[0], B[1] + 22, 'B', 12.5, c92.ink), geo92Txt(C[0] + 2, C[1] + 22, 'C', 12.5, c92.ink))
  parts.push(geo92Txt(A[0] + 6, A[1] + 20, 'A', 12.5, c92.ink))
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
  parts.push(`<rect x="80" y="76" width="96" height="128" fill="${c92.panel}" fill-opacity="0.7" stroke="${c92.mid}" stroke-width="1.8"/>`)
  parts.push(geo92Txt(128, 144, '6', 12.5, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(160, 68, '8', 12.5, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(128, 236, 'cyclic rectangle 6 × 8', 11, c92.teal, 'middle'))
  parts.push(geo92Txt(128, 254, 's = 14 → 8·6·8·6 = 2304', 11, c92.ink, 'middle'))
  parts.push(geo92Txt(128, 272, 'K = √2304 = 48 = its own area', 11.5, c92.green, 'middle', '700'))
  parts.push(geo92Line(240, 140, 268, 140, c92.mid, 2))
  parts.push(geo92Txt(254, 130, '→', 14, c92.mid, 'middle', '700'))
  parts.push(`<rect x="292" y="84" width="240" height="132" rx="10" fill="${c92.panel2}" fill-opacity="0.6" stroke="${c92.amber}" stroke-width="2"/>`)
  parts.push(geo92Txt(412, 108, 'BRAHMAGUPTA\u2019S DOOR', 12.5, c92.ink, 'middle', '700'))
  parts.push(geo92Txt(412, 126, 'a cyclic quadrilateral', 11, c92.ink, 'middle'))
  parts.push(geo92Txt(412, 142, '(all vertices on one circle):', 11, c92.ink, 'middle'))
  parts.push(geo92Txt(412, 160, 'K = √((s−a)(s−b)(s−c)(s−d))', 12.5, c92.amber, 'middle', '700'))
  parts.push(geo92Txt(412, 180, 'sanity anchor: the rectangle above', 10.5, c92.teal, 'middle'))
  parts.push(geo92Txt(412, 196, '5·6·7·8 → s = 13 → 8·7·6·5 = 1680', 10.5, c92.ink, 'middle'))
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
  parts.push(geo92Poly([A, B, C], c92.panel, 0.55, c92.mid, 1.8))
  parts.push(geo92Line(A[0], A[1], L[0], L[1], c92.amber, 1.8))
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
  parts.push(geo92Poly([A, B, C], c92.panel, 0.55, c92.mid, 1.8))
  parts.push(geo92Txt(B[0], B[1] + 22, 'B', 12.5, c92.ink), geo92Txt(C[0] + 2, C[1] + 22, 'C', 12.5, c92.ink))
  parts.push(geo92Txt(A[0], A[1] + 20, 'A', 12.5, c92.ink))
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

/* ================================================================== */
/* lesson 9.3 — from docs/research/geo-ch09-wip/part-geo903.ts              */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — deep violet family, */
/* hue-shifted to the circle-and-composites chapter)                   */
/* ------------------------------------------------------------------ */
const c93 = {
  ink: '#14532d', // primary text — deep violet ink
  mid: '#16a34a', // mid violet — circles, arcs, axes
  teal: '#0f766e', // captions, chords, secondary structure
  amber: '#d97706', // arcs, moved pieces, connectors
  orange: '#ea580c', // ticks, highlights, key values
  red: '#dc2626', // centres, right angles, the honest ✗
  green: '#16a34a', // verdicts, additivity certificates
  panel: '#ffedd5', // violet tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#fcd34d', // light separators (bar fills)
  faint: '#fcd34d', // faint arcs, grids
  white: '#ffffff',
  paper: '#ffedd5',
}
const f93 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo93 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo93Txt = (
  x: number, y: number, s: string,
  size = 13, color = c93.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f93}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const geo93Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c93.ink, w = 1.8, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo93Dot = (x: number, y: number, color = c93.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo93Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 1.8, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo93RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 14, color = c93.ink): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

const geo93Head = (title: string, sub: string): string => {
  const parts: string[] = []
  parts.push(geo93Txt(320, 24, title, 13, c93.ink, 'middle', '700'))
  parts.push(geo93Txt(320, 42, sub, 11.5, c93.teal, 'middle', '400'))
  return parts.join('')
}

/** open arc on a circle: math angles m0..m1 in degrees, anticlockwise positive (screen y flipped) */
const geo93Arc = (cx: number, cy: number, r: number, m0: number, m1: number, color: string, w = 2, dash = ''): string => {
  const p = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const [x0, y0] = p(m0), [x1, y1] = p(m1)
  const sweep = m1 > m0 ? 0 : 1
  const big = Math.abs(m1 - m0) > 180 ? 1 : 0
  return `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${big} ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** filled sector: centre, radius, math angles m0..m1 in degrees (anticlockwise positive) */
const geo93Sector = (cx: number, cy: number, r: number, m0: number, m1: number, fill: string, fillOp: number, stroke: string, w = 1.8): string => {
  const p = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const [x0, y0] = p(m0), [x1, y1] = p(m1)
  const sweep = m1 > m0 ? 0 : 1
  const big = Math.abs(m1 - m0) > 180 ? 1 : 0
  return `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${big} ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`
}

const geo93Circ = (cx: number, cy: number, r: number, color = c93.mid, w = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo93Svg = (w: number, h: number, aria: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${aria}" xmlns="http://www.w3.org/2000/svg"><title>${aria}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/** regular n-gon inscribed in a circle, first vertex at math-angle a0 (degrees) */
const geo93Ngon = (cx: number, cy: number, r: number, n: number, a0: number, fill: string, fillOp: number, stroke: string, w = 1.8): string => {
  const pts: Array<[number, number]> = []
  for (let k = 0; k < n; k++) {
    const m = a0 + (k * 360) / n
    pts.push([cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)])
  }
  return geo93Poly(pts, fill, fillOp, stroke, w)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the sector plate: arc, chord, radius, the gap      */
/* ------------------------------------------------------------------ */
const geo93SectorPlate = (aria: string): string => {
  const parts: string[] = []
  const u = 29
  const cx = 180, cy = 208, r = 6 * u // 174 px
  const p = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const P0 = p(30), P1 = p(90)
  parts.push(geo93Circ(cx, cy, r, c93.faint, 1.6))
  parts.push(geo93Sector(cx, cy, r, 30, 90, c93.panel, 0.65, c93.mid, 1.8))
  parts.push(geo93Arc(cx, cy, r, 30, 90, c93.amber, 1.8, ''))
  parts.push(geo93Line(cx, cy, P1[0], P1[1], c93.ink, 1.8))
  parts.push(geo93Line(cx, cy, P0[0], P0[1], c93.ink, 1.8))
  parts.push(geo93Line(P0[0], P0[1], P1[0], P1[1], c93.teal, 1.8, '7 5'))
  parts.push(geo93Dot(cx, cy, c93.red, 5))
  parts.push(geo93Txt(cx - 16, cy + 16, 'O', 12.5, c93.red))
  // the central-angle mark at 60°
  parts.push(geo93Arc(cx, cy, 44, 30, 90, c93.red, 1.8))
  parts.push(geo93Txt(cx + 26, cy - 44, '60°', 12, c93.red))
  parts.push(geo93Txt(cx - 22, cy - 92, 'r = 6', 12.5, c93.ink))
  // arc + chord labels
  const pm = p(60)
  // arc label sits right of the arc's upper flank — clear of the arc stroke, faint circle and chord
  parts.push(geo93Txt(296, 62, 'arc = 2π ≈ 6.2831853', 11.5, c93.amber, 'start', '700'))
  const cm: [number, number] = [(P0[0] + P1[0]) / 2, (P0[1] + P1[1]) / 2]
  parts.push(geo93Txt(cm[0] - 8, cm[1] + 22, 'chord = 6', 11.5, c93.teal, 'end', '700'))
  // right-hand annotation column
  parts.push(geo93Txt(408, 84, 'the sector is the pie slice:', 11.5, c93.teal, 'start', '700'))
  parts.push(geo93Txt(408, 106, 'two radii + the arc between', 11.5, c93.ink, 'start'))
  parts.push(geo93Txt(408, 128, 'area = 6π ≈ 18.8495559', 12, c93.orange, 'start', '700'))
  parts.push(geo93Txt(408, 150, 'arc a = 2π ≈ 6.2831853', 12, c93.amber, 'start', '700'))
  parts.push(geo93Txt(408, 172, 'chord c = 6 (hexagon side)', 12, c93.teal, 'start', '700'))
  parts.push(geo93Txt(408, 194, 'gap a − c ≈ 0.2831853:', 12, c93.ink, 'start', '700'))
  parts.push(geo93Txt(408, 214, 'the rim bulges past its chord —', 11.5, c93.ink, 'start'))
  parts.push(geo93Txt(408, 232, 'curvature, priced at last', 11.5, c93.ink, 'start'))
  parts.push(geo93Line(396, 250, 624, 250, c93.sep, 1.6))
  parts.push(geo93Txt(408, 272, 'sector = (θ/360)·πr²', 12.5, c93.ink, 'start', '700'))
  parts.push(geo93Txt(408, 292, 'arc = (θ/360)·2πr', 12.5, c93.ink, 'start', '700'))
  parts.push(geo93Txt(408, 312, 'one fraction, two dimensions', 11.5, c93.teal, 'start'))
  parts.push(geo93Txt(320, 24, 'THE SECTOR PLATE AT r = 6, θ = 60°', 13, c93.ink, 'middle', '700'))
  // whole-plate lines live under the figure: the top-right corner belongs to the arc, and the old
  // start-anchored lines at x=408 estimated past the right edge (408 + 42·11.5·0.62 ≈ 707 > 640)
  parts.push(geo93Txt(320, 404, 'the whole plate is 36π ≈ 113.0973355;', 11.5, c93.teal, 'middle', '400'))
  parts.push(geo93Txt(320, 420, 'the 60° slice owns exactly one sixth of it', 11.5, c93.teal, 'middle', '400'))
  return geo93Svg(640, 428, aria, 'A circle of radius 6 with the 60 degree sector shaded: two ink radii from the centre O, the amber arc labelled 2 pi, about 6.2831853, the dashed teal chord labelled 6, and the red 60 degree angle at the centre; the right column prices the slice as 6 pi, about 18.8495559, and the arc-chord gap as about 0.2831853.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the fraction-of-the-whole dials                    */
/* ------------------------------------------------------------------ */
const geo93Dials = (aria: string): string => {
  const parts: string[] = []
  const r = 66, cy = 150
  const dials: Array<[number, number, string, string]> = [
    [118, 90, '1/4', '90° → quarter'],
    [320, 60, '1/6', '60° → sixth'],
    [522, 72, '1/5', '72° → fifth'],
  ]
  for (const [cxx, half, frac, cap] of dials) {
    parts.push(geo93Circ(cxx, cy, r, c93.faint, 1.6))
    parts.push(geo93Sector(cxx, cy, r, 0, half, c93.panel, 0.8, c93.mid, 1.8))
    parts.push(geo93Dot(cxx, cy, c93.red, 4))
    parts.push(geo93Txt(cxx, cy + r + 24, cap, 12, c93.ink, 'middle', '700'))
    parts.push(geo93Txt(cxx, cy + r + 44, `fraction ${frac}`, 11.5, c93.orange, 'middle', '700'))
  }
  // the machine strip: 6 equal cells, one shaded — the 60° share
  const x0 = 96, y0 = 288, cell = 74.6
  for (let i = 0; i < 6; i++) {
    parts.push(`<rect x="${(x0 + i * cell).toFixed(1)}" y="${y0}" width="${cell.toFixed(1)}" height="26" fill="${i === 0 ? c93.panel : c93.white}" fill-opacity="${i === 0 ? 0.9 : 0.6}" stroke="${c93.mid}" stroke-width="1.6"/>`)
    if (i === 0) parts.push(geo93Txt(x0 + cell / 2, y0 + 18, '60°', 11.5, c93.ink, 'middle', '700'))
    else parts.push(geo93Txt(x0 + i * cell + cell / 2, y0 + 18, '60°', 11.5, c93.faint, 'middle'))
  }
  parts.push(geo93Txt(320, 334, 'six 60° slices reassemble the whole plate — the fraction θ/360 is the whole machine', 11.5, c93.teal, 'middle', '700'))
  parts.push(geo93Head('THE FRACTION-OF-THE-WHOLE MACHINE', 'θ in degrees → fraction = θ/360 → sector = fraction × πr², arc = fraction × 2πr'))
  return geo93Svg(640, 352, aria, 'Three small circles each carry one shaded sector: a 90 degree quarter marked as one fourth, a 60 degree sector marked as one sixth, and a 72 degree sector marked as one fifth; below, a strip of six equal cells with the first cell shaded shows six 60 degree slices reassembling the whole plate.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the quarter of radius 7 and the 22/7 honesty       */
/* ------------------------------------------------------------------ */
const geo93Quarter = (aria: string): string => {
  const parts: string[] = []
  const u = 25
  const cx = 180, cy = 224, r = 7 * u // 175
  parts.push(geo93Sector(cx, cy, r, 0, 90, c93.panel, 0.7, c93.mid, 1.8))
  parts.push(geo93Arc(cx, cy, r, 0, 90, c93.amber, 1.8, ''))
  parts.push(geo93Dot(cx, cy, c93.red, 5))
  parts.push(geo93Txt(cx - 16, cy + 16, 'O', 12.5, c93.red))
  parts.push(geo93RA(cx, cy, 1, 0, 0, -1, 16, c93.red))
  parts.push(geo93Txt(cx + 46, cy + 32, 'r = 7', 12.5, c93.ink, 'middle', '700'))
  parts.push(geo93Txt(cx - 24, cy - 92, 'r = 7', 12.5, c93.ink, 'middle', '700'))
  // right-hand honesty column
  parts.push(geo93Txt(408, 84, 'route 1 — the exact machine:', 11.5, c93.teal, 'start', '700'))
  parts.push(geo93Txt(408, 106, '(90/360)·π·49 = 49π/4', 12, c93.ink, 'start'))
  parts.push(geo93Txt(408, 126, '≈ 38.4845100', 12.5, c93.orange, 'start', '700'))
  parts.push(geo93Txt(408, 152, 'route 2 — the 22/7 fraction:', 11.5, c93.teal, 'start', '700'))
  parts.push(geo93Txt(408, 174, '49·(22/7)/4 = 38.5 exactly', 12, c93.ink, 'start'))
  parts.push(geo93Txt(408, 200, 'the gap: 38.5 − 38.4845100', 12, c93.ink, 'start'))
  parts.push(geo93Txt(408, 220, '≈ 0.0154900', 12.5, c93.red, 'start', '700'))
  parts.push(geo93Line(396, 240, 624, 240, c93.sep, 1.6))
  parts.push(geo93Txt(408, 262, '22/7 is a lie told kindly:', 11.5, c93.teal, 'start', '700'))
  parts.push(geo93Txt(408, 282, 'a decimal convenience, never', 11.5, c93.ink, 'start'))
  parts.push(geo93Txt(408, 300, 'a definition — π is a limit', 11.5, c93.ink, 'start'))
  parts.push(geo93Head('THE QUARTER OF RADIUS 7, PRICED TWICE', 'the machine is exact in π; the fraction rounds the quarter up by 0.0154900'))
  return geo93Svg(640, 404, aria, 'A quarter circle of radius 7 with the right angle marked at the centre and both radii labelled 7; the right column prices the quarter as 49 pi over 4, about 38.4845100, and as the 22 over 7 fraction giving exactly 38.5, with the honest gap of about 0.0154900 between them.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the segment machine: sector minus the O-triangle   */
/* ------------------------------------------------------------------ */
const geo93Seg90 = (aria: string): string => {
  const parts: string[] = []
  const u = 28
  const cx = 160, cy = 232, r = 6 * u // 168
  const p = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const P0 = p(0), P1 = p(90)
  parts.push(geo93Sector(cx, cy, r, 0, 90, c93.panel, 0.55, c93.mid, 1.8))
  parts.push(geo93Poly([[cx, cy], [P0[0], P0[1]], [P1[0], P1[1]]], c93.white, 0.82, c93.ink, 1.8))
  parts.push(geo93Arc(cx, cy, r, 0, 90, c93.amber, 1.8, ''))
  parts.push(geo93Dot(cx, cy, c93.red, 5))
  parts.push(geo93Txt(cx - 16, cy + 16, 'O', 12.5, c93.red))
  parts.push(geo93RA(cx, cy, 1, 0, 0, -1, 16, c93.red))
  parts.push(geo93Txt(cx + 44, cy + 24, 'r = 6', 12.5, c93.ink, 'middle', '700'))
  parts.push(geo93Txt(cx - 22, cy - 90, 'r = 6', 12.5, c93.ink, 'middle', '700'))
  parts.push(geo93Txt(cx + 96, cy - 96, 'sector', 11.5, c93.mid, 'start', '700'))
  parts.push(geo93Txt(cx + 96, cy - 114, '9π ≈ 28.2743339', 11.5, c93.mid, 'start'))
  parts.push(geo93Txt(cx + 52, cy - 34, 'O-triangle', 11.5, c93.ink, 'start', '700'))
  parts.push(geo93Txt(cx + 52, cy - 16, '= 18', 11.5, c93.ink, 'start'))
  parts.push(geo93Txt(cx + 118, cy - 132, 'segment', 11.5, c93.amber, 'start', '700'))
  parts.push(geo93Txt(cx + 118, cy - 150, '9π − 18 ≈ 10.2743339', 11.5, c93.amber, 'start'))
  parts.push(geo93Head('THE SEGMENT MACHINE AT r = 6, θ = 90°', 'the white O-triangle leaves the amber segment — sector minus triangle'))
  return geo93Svg(640, 300, aria, 'A quarter sector of radius 6 shaded violet with the isosceles right triangle from the centre drawn in white: the amber curved sliver between the chord and the arc is the segment, labelled 9 pi minus 18, about 10.2743339, while the sector and the triangle carry their own prices 9 pi and 18.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the 120° O-triangle from two halved right halves   */
/* ------------------------------------------------------------------ */
const geo93OTri120 = (aria: string): string => {
  const parts: string[] = []
  const u = 25
  const cx = 170, cy = 210, r = 6 * u // 150
  const p = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const Pup = p(60), Pdn = p(-60), M: [number, number] = [cx + 3 * u, cy]
  parts.push(geo93Circ(cx, cy, r, c93.faint, 1.5))
  parts.push(geo93Sector(cx, cy, r, -60, 60, c93.panel, 0.45, c93.mid, 1.8))
  parts.push(geo93Poly([[cx, cy], [M[0], M[1]], Pup], c93.amber, 0.5, c93.amber, 2))
  parts.push(geo93Poly([[cx, cy], [M[0], M[1]], Pdn], c93.teal, 0.45, c93.teal, 2))
  parts.push(geo93Arc(cx, cy, r, -60, 60, c93.amber, 2, ''))
  parts.push(geo93Line(Pup[0], Pup[1], Pdn[0], Pdn[1], c93.ink, 1.8))
  parts.push(geo93Line(cx, cy, M[0], M[1], c93.ink, 1.8))
  parts.push(geo93Dot(cx, cy, c93.red, 5))
  parts.push(geo93Dot(M[0], M[1], c93.red, 4))
  parts.push(geo93RA(M[0], M[1], -1, 0, 0, -1, 12, c93.red))
  parts.push(geo93Txt(cx - 16, cy + 18, 'O', 12.5, c93.red))
  parts.push(geo93Txt(M[0] + 12, M[1] - 8, 'M', 12.5, c93.red))
  parts.push(geo93Txt(cx + 30, cy - 46, '30°', 11.5, c93.amber, 'start', '700'))
  parts.push(geo93Txt(cx + 30, cy + 52, '30°', 11.5, c93.teal, 'start', '700'))
  parts.push(geo93Txt(cx + 40, cy + 4, '3', 12, c93.ink, 'start', '700'))
  parts.push(geo93Txt(M[0] + 8, cy - 64, '3√3', 12, c93.amber, 'start', '700'))
  parts.push(geo93Txt(398, 88, 'the halved-angle build:', 11.5, c93.teal, 'start', '700'))
  parts.push(geo93Txt(398, 108, 'chord = 6√3 ≈ 10.3923048', 12, c93.ink, 'start', '700'))
  parts.push(geo93Txt(398, 128, 'half-chord = 3√3 ≈ 5.1961524', 12, c93.amber, 'start'))
  parts.push(geo93Txt(398, 148, 'apothem = 3 by Pythagoras:', 12, c93.teal, 'start'))
  parts.push(geo93Txt(398, 166, '36 = 9 + 27 — the ratios', 12, c93.teal, 'start'))
  parts.push(geo93Txt(398, 184, 'banked in Chapter 8)', 12, c93.teal, 'start'))
  parts.push(geo93Line(396, 200, 624, 200, c93.sep, 1.6))
  parts.push(geo93Txt(398, 220, 'triangle = ½ · chord · apothem', 11.5, c93.ink, 'start'))
  parts.push(geo93Txt(398, 238, '½ · 6√3 · 3 = 9√3 ≈ 15.5884573', 12, c93.orange, 'start', '700'))
  parts.push(geo93Txt(398, 260, 'sector 12π ≈ 37.6991118', 12, c93.mid, 'start', '700'))
  parts.push(geo93Txt(398, 280, 'segment 12π − 9√3 ≈ 22.1106546', 12, c93.green, 'start', '700'))
  parts.push(geo93Head('THE 120° O-TRIANGLE, BUILT FROM ITS TWO 30° HALVES', 'bisect the slice: two 30·60·90 halves give half-chord and apothem — nothing new'))
  // viewBox extended past the faint circle's bottom rim (cy+r+stroke = 360.75) so the
  // circle and the teal 30° triangle can never read as clipped at the bottom edge
  return geo93Svg(640, 376, aria, 'A 120 degree sector of radius 6 split by the apothem into two right triangles shaded amber and teal: the chord 6 root 3 stands vertical, the apothem 3 runs from the centre to its midpoint M, the half-chord is 3 root 3, and the column prices the O-triangle as 9 root 3 and the segment as 12 pi minus 9 root 3, about 22.1106546.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the 90° segment computation plate (Illustration 3) */
/* ------------------------------------------------------------------ */
const geo93SolSeg90 = (aria: string): string => {
  const parts: string[] = []
  const u = 24
  const cx = 150, cy = 200, r = 6 * u // 144
  const p = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const P0 = p(0), P1 = p(90)
  parts.push(geo93Sector(cx, cy, r, 0, 90, c93.panel, 0.5, c93.mid, 1.8))
  parts.push(geo93Poly([[cx, cy], [P0[0], P0[1]], [P1[0], P1[1]]], c93.white, 0.85, c93.ink, 2))
  parts.push(geo93Arc(cx, cy, r, 0, 90, c93.amber, 2, ''))
  parts.push(geo93Dot(cx, cy, c93.red, 4.5))
  parts.push(geo93RA(cx, cy, 1, 0, 0, -1, 14, c93.red))
  parts.push(geo93Txt(cx - 30, cy - 78, 'r = 6', 12, c93.ink, 'middle', '700'))
  parts.push(geo93Txt(cx + 22, cy - 88, 'sector', 11.5, c93.mid, 'start', '700'))
  parts.push(geo93Txt(cx + 22, cy - 72, '9π ≈ 28.2743339', 11.5, c93.mid, 'start', '700'))
  // slides down-left inside the white triangle: the hypotenuse (chord x = y + 94) sits at
  // x 272..282 across the glyph band, so end-anchor at (250,188) keeps ~22px of clearance
  parts.push(geo93Txt(cx + 100, cy - 12, 'triangle 18', 11.5, c93.ink, 'end', '700'))
  parts.push(geo93Txt(cx + 108, cy - 122, 'segment 9π − 18 ≈ 10.2743339', 11.5, c93.amber, 'start'))
  parts.push(geo93Head('ILLUSTRATION 3, ON THE PLATE', 'sector minus triangle: 9π ≈ 28.2743339 take away 18 leaves the amber segment'))
  return geo93Svg(640, 268, aria, 'The 90 degree segment computation at radius 6: the quarter sector priced 9 pi, the white central triangle priced 18, and the amber segment between chord and arc priced 9 pi minus 18, about 10.2743339.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the n-gon doubling walk: 6 → 12 → 24 at r = 1      */
/* ------------------------------------------------------------------ */
const geo93Doubling = (aria: string): string => {
  const parts: string[] = []
  const cx = 190, cy = 186, R = 138
  parts.push(geo93Circ(cx, cy, R, c93.mid, 1.8))
  parts.push(geo93Ngon(cx, cy, R, 24, 0, c93.white, 0.0, c93.faint, 1.6))
  parts.push(geo93Ngon(cx, cy, R, 12, 0, c93.panel2, 0.5, c93.orange, 2))
  parts.push(geo93Ngon(cx, cy, R, 6, 0, c93.panel, 0.62, c93.teal, 1.8))
  const v0: [number, number] = [cx + R, cy]
  parts.push(geo93Line(cx, cy, v0[0], v0[1], c93.ink, 1.8))
  parts.push(geo93Dot(cx, cy, c93.red, 5))
  parts.push(geo93Txt(cx - 14, cy + 16, 'O', 12.5, c93.red))
  parts.push(geo93Txt(cx + 62, cy + 24, 'r = 1', 12, c93.ink, 'middle', '700'))
  parts.push(geo93Txt(408, 84, 'areas of the walk (r = 1):', 11.5, c93.teal, 'start', '700'))
  parts.push(geo93Txt(408, 106, '6-gon → 2.5980762', 12, c93.teal, 'start', '700'))
  parts.push(geo93Txt(408, 126, '12-gon → 3.0000000', 12, c93.orange, 'start', '700'))
  parts.push(geo93Txt(408, 146, '24-gon → 3.1058285', 12, c93.ink, 'start', '700'))
  parts.push(geo93Txt(408, 166, '… 96-gon → 3.1393502', 12, c93.ink, 'start', '700'))
  parts.push(geo93Txt(408, 186, '… 192-gon → 3.1410320', 12, c93.ink, 'start', '700'))
  parts.push(geo93Txt(408, 206, 'π = 3.1415927 — the target', 12.5, c93.red, 'start', '700'))
  parts.push(geo93Line(396, 224, 624, 224, c93.sep, 1.6))
  parts.push(geo93Txt(408, 244, 'perimeter 6 → 6.2116571 → …', 11.5, c93.teal, 'start'))
  parts.push(geo93Txt(408, 262, '→ 6.2820639 → 2π = 6.2831853', 11.5, c93.teal, 'start'))
  parts.push(geo93Txt(408, 282, 'always BEHIND the rim', 11.5, c93.ink, 'start'))
  parts.push(geo93Head('THE DOUBLING WALK: 6 → 12 → 24 SIDES ON THE r = 1 CIRCLE', 'each doubling fills more of the disc — the polygons march to π from below, forever'))
  return geo93Svg(640, 330, aria, 'One circle of radius 1 carrying three nested polygons: the violet 6-gon, the amber 12-gon and the faint 24-gon outline, with a radius drawn and the column listing the census areas 2.5980762, 3.0000000, 3.1058285, 3.1393502 and 3.1410320 marching toward pi 3.1415927 from below.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the Archimedes window: 3 10/71 < π < 3 1/7         */
/* ------------------------------------------------------------------ */
const geo93Bounds = (aria: string): string => {
  const parts: string[] = []
  const x0 = 40, x1 = 620, v0 = 3.139, v1 = 3.144
  const X = (v: number): number => x0 + ((v - v0) / (v1 - v0)) * (x1 - x0)
  const axisY = 172
  // the Archimedes window band
  const bx0 = X(3 + 10 / 71), bx1 = X(3 + 1 / 7)
  parts.push(`<rect x="${bx0.toFixed(1)}" y="128" width="${(bx1 - bx0).toFixed(1)}" height="44" fill="${c93.panel}" fill-opacity="0.65" stroke="${c93.mid}" stroke-width="1.8"/>`)
  parts.push(geo93Txt((bx0 + bx1) / 2, 120, 'the Archimedes window', 11.5, c93.mid, 'middle', '700'))
  parts.push(geo93Line(x0, axisY, x1, axisY, c93.ink, 1.8))
  // markers: [value, above-label, below-label, color]
  const marks: Array<[number, string, string, string]> = [
    [3.1393502, '', '', c93.teal],
    [3 + 10 / 71, '', '3 10/71 = 3.1408451', c93.ink],
    [3.1410320, '', '', c93.orange],
    [3.1415927, '', '', c93.red],
    [3 + 1 / 7, '', '', c93.ink],
  ]
  for (const [v, above, below, color] of marks) {
    const mx = X(v)
    parts.push(geo93Line(mx, axisY - 16, mx, axisY + 16, color, 1.8))
    parts.push(geo93Dot(mx, axisY, color, 4))
    if (above) parts.push(geo93Txt(mx, 152, above, 11.5, color, 'middle', '700'))
    if (below) parts.push(geo93Txt(mx, 206, below, 11.5, color, 'middle', '700'))
  }
  // polygon labels ride above the band (staggered 84/108) so none of them crosses a
  // band edge stroke, and each keeps 14px+ of vertical air from its neighbour
  parts.push(geo93Txt(X(3.1393502), 108, '96-gon 3.1393502', 11.5, c93.teal, 'middle', '700'))
  parts.push(geo93Txt(X(3.1410320), 84, '192-gon 3.1410320', 11.5, c93.orange, 'middle', '700'))
  // the 1/7 bound rides high too — at y=152 it crossed the band's right edge stroke
  parts.push(geo93Txt(X(3 + 1 / 7), 84, '3 1/7 = 3.1428571', 11.5, c93.ink, 'middle', '700'))
  // π label slides right of its tick so it never merges with the 3 10/71 label
  parts.push(geo93Txt(X(3.1415927) + 9, 206, 'π = 3.1415927', 11.5, c93.red, 'start', '700'))
  parts.push(geo93Txt(x0 + 2, axisY + 34, '3.139', 11, c93.teal, 'start'))
  parts.push(geo93Txt(x1 - 2, axisY + 34, '3.144', 11, c93.teal, 'end'))
  parts.push(geo93Line(x0, 234, x1, 234, c93.sep, 1.6))
  parts.push(geo93Txt(320, 254, 'the window is exactly 1/497 ≈ 0.0020121 wide: 3 1/7 − 3 10/71', 12, c93.ink, 'middle', '700'))
  parts.push(geo93Txt(320, 272, 'and π sits inside it forever — trapped, not guessed', 11.5, c93.teal, 'middle'))
  parts.push(geo93Head('ARCHIMEDES’ WINDOW, REDRAWN TO SCALE', 'the 96-gon bounds that trapped π, with the doubling walk still marching inside'))
  return geo93Svg(640, 296, aria, 'A number line from 3.139 to 3.144 showing the violet Archimedes window between 3.1408451 and 3.1428571, with the 96-gon value 3.1393502, the 192-gon value 3.1410320 and pi 3.1415927 marked inside, and the window width 1 over 497, about 0.0020121, printed below.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the window: rectangle + semicircle                 */
/* ------------------------------------------------------------------ */
const geo93Window = (aria: string): string => {
  const parts: string[] = []
  const u = 34
  const x0 = 140, y0 = 176, w = 4 * u, h = 3 * u // 136 × 102
  parts.push(`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${c93.panel}" fill-opacity="0.6" stroke="${c93.mid}" stroke-width="1.8"/>`)
  const cx = x0 + w / 2, r = 2 * u // 68
  parts.push(`<path d="M ${x0} ${y0} A ${r} ${r} 0 0 1 ${x0 + w} ${y0} Z" fill="${c93.panel2}" fill-opacity="0.7" stroke="${c93.amber}" stroke-width="1.8"/>`)
  parts.push(geo93Line(cx, y0, cx, y0 - r, c93.teal, 2, '6 4'))
  parts.push(geo93Dot(cx, y0, c93.red, 4))
  parts.push(geo93Txt(cx + 26, y0 - r / 2, 'r = 2', 12, c93.teal, 'start', '700'))
  parts.push(geo93Txt(x0 + w / 2, y0 + h / 2 + 4, '4 × 3', 12.5, c93.ink, 'middle', '700'))
  parts.push(geo93Line(x0, y0 + h + 8, x0 + w, y0 + h + 8, c93.ink, 2))
  parts.push(geo93Txt(x0 + w / 2, y0 + h + 22, '4', 12, c93.ink, 'middle', '700'))
  parts.push(geo93Line(x0 - 20, y0, x0 - 20, y0 + h, c93.ink, 2))
  parts.push(geo93Txt(x0 - 30, y0 + h / 2 + 4, '3', 12, c93.ink, 'middle', '700'))
  parts.push(geo93Txt(408, 84, 'split → machine → sum:', 11.5, c93.teal, 'start', '700'))
  parts.push(geo93Txt(408, 106, 'rectangle 4 × 3 = 12', 12, c93.ink, 'start', '700'))
  parts.push(geo93Txt(408, 126, '½π·2² = 2π ≈ 6.2831853', 12, c93.amber, 'start', '700'))
  parts.push(geo93Txt(408, 148, 'area 12 + 2π ≈ 18.2831853', 12.5, c93.orange, 'start', '700'))
  parts.push(geo93Line(396, 164, 624, 164, c93.sep, 1.6))
  parts.push(geo93Txt(408, 186, 'perimeter discipline:', 11.5, c93.teal, 'start', '700'))
  parts.push(geo93Txt(408, 206, 'sides 3 + 4 + 3, then arc πr:', 11.5, c93.ink, 'start'))
  parts.push(geo93Txt(408, 226, '10 + 2π ≈ 16.2831853', 12, c93.ink, 'start', '700'))
  parts.push(geo93Txt(408, 248, 'the rectangle’s top edge is', 11.5, c93.teal, 'start'))
  parts.push(geo93Txt(408, 266, 'INSIDE — it is never priced', 11.5, c93.ink, 'start'))
  parts.push(geo93Head('THE WINDOW: RECTANGLE 4 × 3 PLUS SEMICIRCLE r = 2', 'glass 18.2831853, frame 16.2831853 — two different questions'))
  return geo93Svg(640, 304, aria, 'A window drawn true to scale: a four by three rectangle with a semicircle of radius 2 on its top edge, the dashed radius marked, and a column pricing the glass as 12 plus 2 pi, about 18.2831853, and the frame as 10 plus 2 pi, about 16.2831853, warning that the rectangle top edge is interior and never priced.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the garden with cross paths (subtract once)        */
/* ------------------------------------------------------------------ */
const geo93Garden = (aria: string): string => {
  const parts: string[] = []
  const u = 12
  const x0 = 60, y0 = 44, W = 30 * u, H = 20 * u // 360 × 240
  parts.push(`<rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="${c93.panel}" fill-opacity="0.5" stroke="${c93.mid}" stroke-width="1.8"/>`)
  const px = x0 + W / 2, pz = y0 + H / 2
  // horizontal path 30 × 2, vertical path 20 × 2
  parts.push(`<rect x="${x0}" y="${(pz - u).toFixed(1)}" width="${W}" height="${2 * u}" fill="${c93.panel2}" fill-opacity="0.85" stroke="${c93.amber}" stroke-width="2"/>`)
  parts.push(`<rect x="${(px - u).toFixed(1)}" y="${y0}" width="${2 * u}" height="${H}" fill="${c93.panel2}" fill-opacity="0.85" stroke="${c93.amber}" stroke-width="2"/>`)
  parts.push(`<rect x="${(px - u).toFixed(1)}" y="${(pz - u).toFixed(1)}" width="${2 * u}" height="${2 * u}" fill="${c93.white}" fill-opacity="0.9" stroke="${c93.red}" stroke-width="1.8"/>`)
  parts.push(geo93Txt(px, pz + 4, '2×2', 11.5, c93.red, 'middle', '700'))
  parts.push(geo93Line(x0, y0 + H + 8, x0 + W, y0 + H + 8, c93.ink, 2))
  parts.push(geo93Txt(x0 + W / 2, y0 + H + 22, '30', 12, c93.ink, 'middle', '700'))
  parts.push(geo93Line(x0 - 20, y0, x0 - 20, y0 + H, c93.ink, 2))
  parts.push(geo93Txt(x0 - 30, y0 + H / 2 + 4, '20', 12, c93.ink, 'middle', '700'))
  // on the grass, 10px under the horizontal strip's bottom edge and 36px left of the census column
  parts.push(geo93Txt(px + 96, pz + 32, 'width 2', 11.5, c93.amber, 'middle', '700'))
  parts.push(geo93Txt(408, 84, 'the paths, counted honestly:', 11.5, c93.teal, 'start', '700'))
  parts.push(geo93Txt(408, 106, '30·2 + 20·2 = 60 + 40 = 100', 12, c93.ink, 'start'))
  parts.push(geo93Txt(408, 126, 'but the 2 × 2 crossing sits in', 11.5, c93.ink, 'start'))
  parts.push(geo93Txt(408, 144, 'BOTH strips — subtract once: −4', 11.5, c93.red, 'start', '700'))
  parts.push(geo93Txt(408, 166, 'paths = 60 + 40 − 4 = 96', 12.5, c93.orange, 'start', '700'))
  parts.push(geo93Line(396, 182, 624, 182, c93.sep, 1.6))
  parts.push(geo93Txt(408, 204, 'grass = whole − paths', 11.5, c93.teal, 'start', '700'))
  parts.push(geo93Txt(408, 224, '= 30 × 20 − 96 = 600 − 96', 12, c93.ink, 'start'))
  parts.push(geo93Txt(408, 244, '= 504 square units', 12.5, c93.green, 'start', '700'))
  parts.push(geo93Head('THE GARDEN WITH CROSS PATHS, 30 × 20, WIDTH 2', 'add both strips, subtract the double-counted crossing once — 96 paths, 504 grass'))
  return geo93Svg(640, 308, aria, 'A thirty by twenty garden with an amber cross of two paths of width 2, the two by two central crossing outlined in red, and a column computing the path area 60 plus 40 minus 4 equals 96 and the grass 600 minus 96 equals 504.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F10 — the trapezium plus semicircle plate               */
/* ------------------------------------------------------------------ */
const geo93Trap = (aria: string): string => {
  const parts: string[] = []
  const u = 26
  const x0 = 120, y0 = 252
  const A: [number, number] = [x0, y0], B: [number, number] = [x0 + 10 * u, y0]
  const C: [number, number] = [x0 + 8 * u, y0 - 4 * u], D: [number, number] = [x0 + 2 * u, y0 - 4 * u]
  parts.push(geo93Poly([A, B, C, D], c93.panel, 0.6, c93.mid, 1.8))
  const scx = x0 + 5 * u, scr = 2 * u, sy = y0 - 4 * u
  parts.push(`<path d="M ${(scx - scr).toFixed(1)} ${sy} A ${scr} ${scr} 0 0 1 ${(scx + scr).toFixed(1)} ${sy} Z" fill="${c93.panel2}" fill-opacity="0.75" stroke="${c93.amber}" stroke-width="1.8"/>`)
  parts.push(geo93Line(scx, sy, scx, sy - scr, c93.teal, 2, '6 4'))
  parts.push(geo93Txt(scx + 12, sy - scr / 2, 'r = 2', 12, c93.teal, 'start', '700'))
  parts.push(geo93Dot(scx, sy, c93.red, 4))
  parts.push(geo93Line(x0, y0 + 22, x0 + 10 * u, y0 + 22, c93.ink, 2))
  parts.push(geo93Txt(x0 + 5 * u, y0 + 44, '10', 12, c93.ink, 'middle', '700'))
  parts.push(geo93Line(D[0], D[1] - 12, C[0], C[1] - 12, c93.ink, 2))
  parts.push(geo93Txt(x0 + 4 * u, D[1] - 20, '6', 12, c93.ink, 'middle', '700'))
  parts.push(geo93Line(x0 - 22, y0, x0 - 22, y0 - 4 * u, c93.amber, 2))
  parts.push(geo93Txt(x0 - 32, y0 - 2 * u + 4, '4', 12, c93.amber, 'middle', '700'))
  parts.push(geo93Txt(408, 84, 'split → machine → sum:', 11.5, c93.teal, 'start', '700'))
  parts.push(geo93Txt(408, 106, 'trapezium ½(10 + 6)·4 = 32', 12, c93.ink, 'start', '700'))
  parts.push(geo93Txt(408, 126, '½π·2² = 2π ≈ 6.2831853', 12, c93.amber, 'start', '700'))
  parts.push(geo93Txt(408, 148, 'total 32 + 2π ≈ 38.2831853', 12.5, c93.orange, 'start', '700'))
  parts.push(geo93Line(396, 164, 624, 164, c93.sep, 1.6))
  parts.push(geo93Txt(408, 186, 'outline discipline (L4 drill):', 11.5, c93.teal, 'start', '700'))
  parts.push(geo93Txt(408, 206, '10 + 1 + 1 + 2·2√5 + πr =', 11.5, c93.ink, 'start'))
  parts.push(geo93Txt(408, 226, '10 + 2 + 8.9442719 + 6.2831853', 11.5, c93.ink, 'start'))
  parts.push(geo93Txt(408, 246, '≈ 27.2274572', 12.5, c93.ink, 'start', '700'))
  parts.push(geo93Head('THE TRAPEZIUM PLUS SEMICIRCLE PLATE', 'the 6-side carries a semicircle of radius 2 — one machine per part'))
  return geo93Svg(640, 300, aria, 'An isosceles trapezium with parallel sides 10 and 6 and height 4, carrying a semicircle of radius 2 on its short top side with the dashed radius marked; the column prices the trapezium 32, the semicircle 2 pi, and the total 32 plus 2 pi, about 38.2831853, with the outline length about 27.2274572.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the 120° segment computation plate (L3 drill)  */
/* ------------------------------------------------------------------ */
const geo93SolSeg120 = (aria: string): string => {
  const parts: string[] = []
  const u = 11 // 12 units at 11 px/unit — the SAME 132 px plate the body drew at radius 6
  const cx = 160, cy = 176, r = 12 * u // 132
  const p = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const Pup = p(60), Pdn = p(-60), M: [number, number] = [cx + 6 * u, cy] // apothem 6 units = 66 px
  parts.push(geo93Sector(cx, cy, r, -60, 60, c93.panel, 0.5, c93.mid, 1.8))
  parts.push(geo93Poly([[cx, cy], [M[0], M[1]], Pup], c93.white, 0.85, c93.ink, 1.8))
  parts.push(geo93Poly([[cx, cy], [M[0], M[1]], Pdn], c93.white, 0.85, c93.ink, 1.8))
  parts.push(geo93Arc(cx, cy, r, -60, 60, c93.amber, 2, ''))
  parts.push(geo93Line(cx, cy, M[0], M[1], c93.teal, 1.8, '5 4'))
  parts.push(geo93Dot(cx, cy, c93.red, 4.5))
  parts.push(geo93RA(M[0], M[1], -1, 0, 0, -1, 11, c93.red))
  parts.push(geo93Txt(cx + 22, cy + 4, '6', 11.5, c93.teal, 'start', '700'))
  parts.push(geo93Txt(408, 84, 'the drill, priced in order:', 11.5, c93.teal, 'start', '700'))
  parts.push(geo93Txt(408, 106, 'sector 48π ≈ 150.7964474', 12, c93.mid, 'start', '700'))
  parts.push(geo93Txt(408, 126, 'chord 12√3 ≈ 20.7846097', 12, c93.ink, 'start', '700'))
  parts.push(geo93Txt(408, 146, 'triangle 36√3 ≈ 62.3538291', 11.5, c93.ink, 'start'))
  parts.push(geo93Txt(408, 168, 'segment 48π − 36√3 ≈ 88.4426183', 12, c93.green, 'start', '700'))
  parts.push(geo93Line(396, 186, 624, 186, c93.sep, 1.6))
  parts.push(geo93Txt(408, 208, 'the same 30-60-90 build the body', 11.5, c93.teal, 'start'))
  parts.push(geo93Txt(408, 226, 'priced at radius 6: lengths double,', 11.5, c93.teal, 'start'))
  parts.push(geo93Txt(408, 244, 'areas quadruple — hypotenuse 12', 11.5, c93.teal, 'start'))
  parts.push(geo93Head('EXERCISE 7, SOLVED ON THE PLATE', 'sector 48π minus O-triangle 36√3 — Chapter 8 ratios at radius 12'))
  return geo93Svg(640, 320, aria, 'The 120 degree segment drill at radius 12: violet sector priced 48 pi, the white O-triangle halved by the dashed teal apothem into two 30-60-90 right triangles with hypotenuse 12, and the priced column ending at segment 48 pi minus 36 root 3, about 88.4426183.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the shaded square minus its inscribed circle   */
/* ------------------------------------------------------------------ */
const geo93SolShaded = (aria: string): string => {
  const parts: string[] = []
  const u = 22
  const x0 = 130, y0 = 60, S = 14 * u // 308
  parts.push(`<rect x="${x0}" y="${y0}" width="${S}" height="${S}" fill="${c93.panel}" fill-opacity="0.6" stroke="${c93.mid}" stroke-width="1.8"/>`)
  const cx = x0 + S / 2, cy = y0 + S / 2, R = 7 * u
  parts.push(`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${c93.white}" fill-opacity="0.92" stroke="${c93.amber}" stroke-width="1.8"/>`)
  parts.push(geo93Line(cx, cy, cx + R, cy, c93.teal, 2, '6 4'))
  parts.push(geo93Dot(cx, cy, c93.red, 4.5))
  parts.push(geo93Txt(cx + R / 2, cy - 8, 'r = 7', 11.5, c93.teal, 'middle', '700'))
  parts.push(geo93Txt(408, 84, 'the shaded corners, priced:', 11.5, c93.teal, 'start', '700'))
  parts.push(geo93Txt(408, 106, 'square 14 × 14 = 196', 12, c93.ink, 'start', '700'))
  parts.push(geo93Txt(408, 126, 'circle 49π ≈ 153.9380400', 12, c93.amber, 'start', '700'))
  parts.push(geo93Txt(408, 148, 'shaded 196 − 49π ≈ 42.0619600', 12.5, c93.orange, 'start', '700'))
  parts.push(geo93Line(396, 166, 624, 166, c93.sep, 1.6))
  parts.push(geo93Txt(408, 188, 'the four corners are the whole', 11.5, c93.teal, 'start'))
  parts.push(geo93Txt(408, 206, 'question: one subtraction', 11.5, c93.teal, 'start'))
  parts.push(geo93Txt(408, 224, 'all four at once — additivity', 11.5, c93.teal, 'start'))
  parts.push(geo93Txt(408, 242, 'run backwards (the hole rule)', 11.5, c93.teal, 'start'))
  parts.push(geo93Head('EXERCISE 12, SOLVED ON THE PLATE', 'square 196 minus circle 49π — the subtract-the-hole machine'))
  return geo93Svg(640, 390, aria, 'A fourteen by fourteen square with its inscribed circle of radius 7 removed white, the dashed radius marked, and the column pricing the shaded corners as 196 minus 49 pi, about 42.0619600.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the n-gon walk from 6 sides to 12              */
/* ------------------------------------------------------------------ */
const geo93SolWalk = (aria: string): string => {
  const parts: string[] = []
  const cx = 190, cy = 178, R = 132
  parts.push(geo93Circ(cx, cy, R, c93.mid, 1.8))
  parts.push(geo93Ngon(cx, cy, R, 12, 0, c93.panel2, 0.45, c93.orange, 2))
  parts.push(geo93Ngon(cx, cy, R, 6, 0, c93.panel, 0.55, c93.teal, 1.8))
  // one bisection: from vertex at 0° to vertex at 60°, new vertex at 30°
  const p = (m: number): [number, number] => [cx + R * Math.cos((m * Math.PI) / 180), cy - R * Math.sin((m * Math.PI) / 180)]
  const V30 = p(30)
  parts.push(geo93Line(cx, cy, V30[0], V30[1], c93.ink, 1.8, '6 4'))
  parts.push(geo93Dot(V30[0], V30[1], c93.red, 4.5))
  parts.push(geo93Arc(cx, cy, 46, 0, 30, c93.amber, 2, ''))
  parts.push(geo93Arc(cx, cy, 58, 0, 30, c93.amber, 2, ''))
  parts.push(geo93Txt(cx + 64, cy - 30, '30°', 11.5, c93.amber, 'start', '700'))
  parts.push(geo93Dot(cx, cy, c93.red, 4.5))
  parts.push(geo93Txt(408, 84, 'each old side, bisected at the', 11.5, c93.teal, 'start', '700'))
  parts.push(geo93Txt(408, 102, 'rim, becomes two new sides:', 11.5, c93.teal, 'start'))
  parts.push(geo93Txt(408, 122, '6 sides → 12, step 60° → 30°', 11.5, c93.ink, 'start'))
  parts.push(geo93Txt(408, 142, 'perimeter 6 → 6.2116571', 12, c93.orange, 'start', '700'))
  parts.push(geo93Txt(408, 162, '(target 2π = 6.2831853)', 11.5, c93.ink, 'start'))
  parts.push(geo93Line(396, 180, 624, 180, c93.sep, 1.6))
  parts.push(geo93Txt(408, 200, 'the walk NEVER passes the rim:', 11.5, c93.teal, 'start', '700'))
  parts.push(geo93Txt(408, 218, 'chords cut inside the rim, so', 11.5, c93.ink, 'start'))
  parts.push(geo93Txt(408, 236, 'perimeter stays behind 2π —', 11.5, c93.ink, 'start'))
  parts.push(geo93Txt(408, 254, 'and the gap quarters each time', 11.5, c93.ink, 'start'))
  parts.push(geo93Head('EXERCISE 14, SOLVED ON THE PLATE', 'the doubling step, true to scale: one red vertex lands mid-arc'))
  return geo93Svg(640, 330, aria, 'A circle with the amber 12-gon and the violet hexagon nested, one dashed radius to the new mid-arc vertex at 30 degrees marked red, twin amber arcs marking the halved 30 degree step, and the column pricing the perimeter march 6 to 6.2116571 toward 2 pi.', parts)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonGeo903: Lesson = {
  id: 'geo-sectors-segments-and-combinations-of-figures',
  number: '9.3',
  title: 'Sectors, Segments and Combinations of Figures',
  concepts: ['sector', 'arc length', 'segment', 'apothem', 'inscribed polygon', 'the area limit', 'composite region', 'additivity'],
  objectives: [
    'Run the fraction-of-the-whole machine: price any sector as (θ/360)·πr² and its arc as (θ/360)·2πr, and explain why one fraction prices both the slice and its rim',
    'Compute the pinned witnesses: the 60° sector of radius 6 (6π ≈ 18.8495559), the quarter of radius 7 (49π/4 ≈ 38.4845100 against the 22/7 twin 38.5), the 72° slice of radius 10 (20π ≈ 62.8318531) and the semicircle of radius 5',
    'Build a segment honestly: sector minus the O-centred triangle, with the triangle computed from the halved-angle right triangles, the 30-60-90 ratios banked in Chapter 8 and Pythagoras — and name sine as Trigonometry\u2019s door for the general angle',
    'Recount the inscribed-polygon doubling census from n = 3 to n = 192 and say what a limit is: the gap to π shrinks below any tolerance, and Archimedes\u2019 96-gon brackets the value as 3 10/71 < π < 3 1/7',
    'Price composite regions by additivity — split, machine, sum; subtract-the-hole; subtract the double-counted crossing once — across the L-shape, the window, the garden paths, the house plate, the flag and the trapezium-plus-semicircle',
    'Keep perimeter and area apart on composite figures, and carry the discipline forward to Chapter 10, where the same additivity meets new machines in the third dimension',
  ],
  prerequisites: ['geo-areas-of-rectangles-parallelograms-and-triangles', 'geo-herons-formula-derived', 'geo-angles-in-a-circle-centre-circumference-segment'],
  sources: ['geo-ch09-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. the circle joins the plane-region story                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The circle joins the plane-region story' },
    {
      kind: 'para',
      text: 'Every region priced so far in this chapter has been bounded by straight lines. The rectangle surrendered to base times height, the parallelogram to the cut-and-slide, the triangle to half the box, Heron\u2019s formula priced the triangle from its sides alone — and each machine, at bottom, was a statement that a region\u2019s area is the count of unit squares it covers. The circle has been waiting in the wings the whole time: it is the one plane figure whose boundary is not made of straight edges at all, and no tiling of unit squares, however clever, will ever fit its round rim exactly. This lesson brings the circle into the plane-region story — not as a curiosity appended to the polygons, but as the figure that forces the deepest idea in the book: that some areas are known only as limits.',
    },
    {
      kind: 'para',
      text: 'Two formulas carry the whole of Chapter 7\u2019s inheritance forward, and we state them once, cleanly. The circumference of a circle of radius $r$ is $2\\pi r$: the rim\u2019s length, one dimensional quantity. The area of the same circle is $\\pi r^2$: the count of unit squares inside, one two-dimensional quantity. Both wear the same mysterious coefficient $\\pi = 3.1415927$ (seven decimals, as this book pins it), and both are worth exactly as much as the story behind that coefficient. A formula quoted without its story is a superstition; the story of $\\pi$ is this lesson\u2019s centrepiece, and it deserves to be told honestly before a single slice is priced.',
    },
    {
      kind: 'para',
      text: 'So, the honest stage-setting. What kind of thing is $\\pi$? Not a measurement — no tape measure, however fine, ever wraps a circle perfectly, and every physical measurement of a round object returns a decimal that wobbles in the last places. Not a definition either, in the casual sense: you may not simply legislate that the rim is 3.1415927 diameters long. The truth is sharper: $\\pi$ is a LIMIT — a fixed value that an infinite process approaches, with the approach itself being the proof. Squeeze regular polygons inside a circle of radius 1, double and redouble their number of sides, and their areas climb toward one number while their perimeters climb toward another; the two targets are $\\pi$ and $2\\pi$. That is not a slogan about polygons; it is what $\\pi$ IS — the value the walk converges to. Section 4 runs the walk in full, with the census table and Archimedes\u2019 ancient bounds. Everything between here and there is downstream machinery that the walk certifies.',
    },
    {
      kind: 'para',
      text: 'The plan of the lesson, in six moves. Section 2 builds the sector machine: any slice of a circle is a fraction of the whole plate, and the same fraction prices the arc on its rim. Section 3 builds the segment machine: a sector with the central triangle removed, where the triangle is computed by the halved-angle right triangles and the 30-60-90 ratios you banked in Chapter 8 — with sine named honestly as Trigonometry\u2019s door for the general angle. Section 4 runs the inscribed-polygon doubling census all the way to Archimedes\u2019 96-gon and says precisely what a limit is — the second limit of your course, after the infinite decimal tail of Advanced Algebra, and the doorstep of Integral Calculus. Section 5 turns to composite figures, where additivity — split, machine, sum, with holes subtracted — prices everything the examiners can draw. Section 6 assembles the aptitude roster and opens the door to Chapter 10\u2019s third dimension. The witness bench at the end collects every number, each one recomputed by this lesson\u2019s engine before the prose was allowed to ship.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'π before the machines: Rhind, Zhou and the honest fraction',
      text: 'The area of a circle was old news before Greek geometry made it a theorem: the Egyptian Rhind papyrus (about 1650 BC) prices the circle as the square on eight-ninths of the diameter — a coefficient of about 3.16, off by under one percent — and Chinese surveying texts carried similar working approximations. The decisive move belongs to Archimedes of Syracuse (about 250 BC), who trapped the circle between inscribed and circumscribed 96-gons and proved the value sits between 3 10/71 and 3 1/7 — the same bounds this lesson\u2019s Section 4 rewalks. Every classroom shortcut since, including the beloved 22/7, is a decimal echo of his upper bound; the lesson\u2019s rule is to use such fractions only with their warning label attached.',
    },

    /* -------------------------------------------------------------- */
    /* 2. sectors: the fraction-of-the-whole machine                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Sectors: the fraction-of-the-whole machine' },
    {
      kind: 'para',
      text: 'Cut a circle into slices and you are pricing the pie. A sector is the region bounded by two radii and the arc between them — the pie slice in the strict sense — and the whole machinery of this section rests on one observation so simple it barely looks like a theorem: the slices are proportional to their angles. Six slices of $60°$ reassemble the whole plate, because $6 \\times 60 = 360$; four quarters of $90°$ do the same, and five slices of $72°$ — the pentagon\u2019s own angle from Chapter 8 — close the circle once more. So a slice of angle $\\theta$ owns the fraction $\\tfrac{\\theta}{360}$ of everything the circle has: the fraction of the area, the fraction of the rim. That is the entire machine, and it deserves to be stated once as an equation.',
    },
    {
      kind: 'equation',
      latex: 'S(\\theta) = \\frac{\\theta}{360}\\,\\pi r^2, \\qquad a(\\theta) = \\frac{\\theta}{360}\\, 2\\pi r \\tag{9.3}',
      note: 'the fraction-of-the-whole machine: one fraction prices both the slice and its rim — area and arc length are the same proportionality read in two dimensions',
    },
    {
      kind: 'para',
      text: 'Read the equation with care, because it is doing two jobs at once. In the area line, $\\pi r^2$ is the whole plate\u2019s worth of unit squares, and the fraction carves out the slice\u2019s share. In the arc line, $2\\pi r$ is the whole rim\u2019s length, and the same fraction carves out the arc — the curved edge of the slice. One proportionality, two dimensions: that is why the machine never needs to be memorised twice. The engine of this lesson recomputes every witness below before the prose ships, in exactly the form the equation states: multiply the fraction, then multiply by the whole.',
    },
    {
      kind: 'figure',
      caption: 'The sector plate at radius 6 and 60°: two ink radii from the centre O, the amber arc labelled 2π ≈ 6.2831853, the dashed teal chord labelled 6, the red 60° at the centre, and the right-hand column pricing the slice as 6π ≈ 18.8495559 — with the arc-minus-chord gap 0.2831853 priced as the first honest taste of curvature.',
      svg: geo93SectorPlate('The sector plate at radius 6 and 60 degrees: the shaded slice between two radii, the amber arc, the dashed chord, and the annotation column with the area, arc and gap decimals.'),
    },
    {
      kind: 'para',
      text: 'The plate of Figure F1 repays a second look, because its annotations carry a concealed lesson. The sector at $r = 6$, $\\theta = 60°$ prices out at $(60/360) \\cdot \\pi \\cdot 36 = 6\\pi \\approx 18.8495559$, and its arc at $(60/360) \\cdot 2\\pi \\cdot 6 = 2\\pi \\approx 6.2831853$. But the figure also draws the chord — the straight segment joining the arc\u2019s two ends — and the chord of a $60°$ arc is exactly $6$: the radius itself, the hexagon-side fact you walked around a circle in Chapter 8 ($c = 2r\\sin 30° = r$, or without any trigonometry, by the equilateral triangle the two radii and the chord force). Now compare rim to chord: $2\\pi - 6 \\approx 0.2831853$. The curved edge is longer than the straight one joining the same two points, and the excess has a definite, computable size. That gap is curvature made into a number — the first appearance in this course of the fact that a straight line is the shortest path between two points, with the premium for going round quantified to seven decimals.',
    },
    {
      kind: 'figure',
      caption: 'The fraction-of-the-whole dials: a 90° quarter priced as 1/4, a 60° sector priced as 1/6 and a 72° sector priced as 1/5, each on its own circle; beneath them, six equal cells with the first shaded show six 60° slices reassembling the whole plate — the machine is the fraction θ/360 and nothing else.',
      svg: geo93Dials('Three dials with shaded sectors of 90, 60 and 72 degrees labelled as one fourth, one sixth and one fifth, and a six-cell strip showing six 60 degree slices making up the whole circle.'),
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the 60° slice of a radius-6 plate: area, arc, and the gap',
      steps: [
        'Split the problem into the two lines of the machine: the area of the slice, then the length of its arc.',
        'Now the fraction: $\\theta = 60°$ gives $\\tfrac{60}{360} = \\tfrac{1}{6}$ — one sixth of the plate, as the dial of Figure F2 shows.',
        'So the area: $\\tfrac{1}{6} \\cdot \\pi \\cdot 6^2 = 6\\pi \\approx 18.8495559$ square units — slice plus two radii is the whole boundary of that region.',
        'Hence the arc: $\\tfrac{1}{6} \\cdot 2\\pi \\cdot 6 = 2\\pi \\approx 6.2831853$ units of rim.',
        'Now the chord for the contrast: the two radii and the chord form an equilateral triangle (two radii meeting at $60°$), so the chord is exactly $6$.',
        'Check the curvature premium: arc minus chord = $2\\pi - 6 \\approx 0.2831853$ — the rim\u2019s bulge past the straight join, priced.',
        'Hence sector $6\\pi \\approx 18.8495559$, arc $2\\pi \\approx 6.2831853$, chord $6$, gap $0.2831853$.',
      ],
      answer: 'area 6π ≈ 18.8495559; arc 2π ≈ 6.2831853; chord 6; arc − chord ≈ 0.2831853.',
    },
    {
      kind: 'para',
      text: 'One further slice deserves its own paragraph because it carries the lesson\u2019s honesty theme: the quarter circle. Take $r = 7$ — chosen because $7^2 = 49$ and because $49$ has a famous affair with the fraction $22/7$. The machine prices the quarter exactly: $\\tfrac{90}{360} \\cdot \\pi \\cdot 49 = \\tfrac{49\\pi}{4} \\approx 38.4845100$. The classroom-fraction route replaces $\\pi$ by $22/7$ and computes $49 \\cdot \\tfrac{22}{7} / 4 = 38.5$ exactly — a clean number, suspiciously clean. The two routes differ by $38.5 - 38.4845100 \\approx 0.0154900$: the fraction route OVERCHARGES the quarter by a fiftieth of a square unit and a bit. There is nothing wrong with $22/7$ as a working decimal — it is Archimedes\u2019 own upper bound, rounded — but there is everything wrong with confusing it with $\\pi$. The fraction is a convenience; the machine is a definition; and Figure F3 keeps both prices on the plate side by side so the difference never hides.',
    },
    {
      kind: 'figure',
      caption: 'The quarter of radius 7 priced twice: the machine route gives 49π/4 ≈ 38.4845100 and the 22/7 fraction route gives exactly 38.5 — the gap of about 0.0154900 is the fraction\u2019s honest surcharge, printed in red so it cannot hide.',
      svg: geo93Quarter('A quarter circle of radius 7 with its right angle marked, beside a column pricing it as 49 pi over 4, about 38.4845100, and as exactly 38.5 by the 22 over 7 fraction, with the gap about 0.0154900 flagged in red.'),
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the pentagon\u2019s 72° slice of a radius-10 plate',
      steps: [
        'Recognise the register: $72°$ is the pentagon\u2019s central angle — $360/5 = 72$ — so the slice is exactly one fifth of the plate.',
        'Now the fraction: $\\tfrac{72}{360} = \\tfrac{1}{5}$, no arithmetic needed beyond Chapter 8\u2019s five-step walk.',
        'So the area: $\\tfrac{1}{5} \\cdot \\pi \\cdot 10^2 = 20\\pi \\approx 62.8318531$ square units.',
        'Hence the arc: $\\tfrac{1}{5} \\cdot 2\\pi \\cdot 10 = 4\\pi \\approx 12.5663706$ units of rim.',
        'Now the chord — and here the ratio bank runs out: the half-angle is $36°$, and $36°$ sits in neither the 30-60-90 nor the 45-45-90 register.',
        'So quote the chord honestly from behind Trigonometry\u2019s door: $c = 2 \\cdot 10 \\cdot \\sin 36° \\approx 11.7557050$ — correct to seven decimals, and labelled as quoted, not derived.',
        'Hence sector $20\\pi \\approx 62.8318531$, arc $4\\pi \\approx 12.5663706$, chord $\\approx 11.7557050$ — with the honest note that this chord waits for Trigonometry.',
      ],
      answer: 'sector 20π ≈ 62.8318531; arc 4π ≈ 12.5663706; chord 2·10·sin 36° ≈ 11.7557050 (quoted, via Trigonometry\u2019s door).',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Degrees in, degrees out — the machine\u2019s only clause',
      text: 'The fraction θ/360 assumes θ is measured in DEGREES. If an exam question hands you radians (a measure this book deliberately postpones), the fraction becomes θ/2π and the machine reads S = ½θr². Mixing the two measures is the classic sector catastrophe: a student who reads θ = 1.2 radians as 1.2 degrees underprices a slice by a factor of 300. This chapter\u2019s convention is degrees throughout, written with the degree sign every time; if the sign is missing in a problem, ask which measure is meant before running the machine. The engine that checks this lesson\u2019s numbers runs degrees everywhere, and so should you.',
    },

    /* -------------------------------------------------------------- */
    /* 3. segments: the sector with a bite taken out                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Segments: the sector with a bite taken out' },
    {
      kind: 'para',
      text: 'Slice the pie and then eat the middle: what remains on the plate is the segment. Formally, a segment of a circle is the region between a chord and the arc it subtends — the curved sliver that the slice\u2019s straight sides used to bound. The machine that prices it is pure additivity, the same principle Section 5 will lean on for whole composites, applied once inside a single circle: the segment is the sector MINUS the triangle formed at the centre. The sector you can already price with the fraction machine. The triangle — two radii and the chord — is the new citizen, and pricing it honestly, without borrowing machinery this book has not built, is the whole content of the section.',
    },
    {
      kind: 'para',
      text: 'The friendly case first: a right angle at the centre. Take $r = 6$ and $\\theta = 90°$ (Figure F4). The sector is $\\tfrac{90}{360} \\cdot \\pi \\cdot 36 = 9\\pi \\approx 28.2743339$. The O-triangle — the triangle with vertices at the centre and at the two ends of the arc — has two radii of length 6 meeting at a right angle, so it is the friendliest triangle in the book: legs perpendicular, area $\\tfrac{1}{2} \\cdot 6 \\cdot 6 = 18$. No ratios, no doors, just Chapter 9\u2019s right-triangle machine. Subtract: $9\\pi - 18 \\approx 10.2743339$. That number IS the segment — the amber sliver of Figure F4, curved on one side, straight on the other, priced exactly by subtraction.',
    },
    {
      kind: 'derivation',
      title: 'The segment machine: sector minus the O-triangle',
      statement: 'Claim: for a slice of angle $\\theta$ in a circle of radius $r$, the segment between chord and arc has area $\\text{(sector)} - \\text{(O-triangle)}$ — and for $r = 6$, $\\theta = 90°$ it equals $9\\pi - 18 \\approx 10.2743339$. The argument is additivity applied at the centre, with the triangle priced by whatever honest tool the angle permits.',
      steps: [
        {
          label: 'The sector half',
          formula: 'S = \\tfrac{\\theta}{360}\\,\\pi r^2',
          explanation: 'The fraction machine of Section 2 prices the whole slice. At $\\theta = 90°$, $r = 6$: $\\tfrac{1}{4} \\cdot \\pi \\cdot 36 = 9\\pi \\approx 28.2743339$. The sector\u2019s boundary runs along two radii and the arc; the region is exactly the plate the slice covers.',
        },
        {
          label: 'The triangle half, friendly case',
          formula: 'K = \\tfrac{1}{2} \\cdot r \\cdot r',
          explanation: 'The O-triangle has two sides that are radii. When the angle between them is $90°$ the legs are perpendicular, so the area machine of Lesson 9.1 applies directly: $\\tfrac{1}{2} \\cdot 6 \\cdot 6 = 18$. The triangle\u2019s third side is the chord — and the chord will matter again in a moment.',
        },
        {
          label: 'Subtract once, price exactly',
          formula: '9\\pi - 18 \\approx 10.2743339',
          explanation: 'The triangle sits INSIDE the sector, sharing the two radii, so one subtraction prices the curved leftover: $28.2743339 - 18 = 10.2743339$ to seven decimals. No approximation is made anywhere in the derivation — the only decimal step is evaluating the exact expression $9\\pi - 18$.',
        },
        {
          label: 'Why additivity licenses the subtraction',
          formula: 'K(\\text{sector}) = K(\\text{triangle}) + K(\\text{segment})',
          explanation: 'The triangle and the segment tile the sector with no overlap and no gap: their union is the sector, their common boundary is the chord (plus nothing else). This is the additivity principle of Lesson 9.1 stated for curved regions — and it is the same principle that will price every composite in Section 5. The segment machine is not a new axiom; it is additivity doing one round of bookkeeping.',
        },
      ],
      result: 'The segment is the sector minus the O-centred triangle: at $r = 6$, $\\theta = 90°$, exactly $9\\pi - 18 \\approx 10.2743339$ — additivity applied once, with the triangle priced by the friendly right-angle case.',
    },
    {
      kind: 'figure',
      caption: 'The segment machine at radius 6 and 90°: the quarter sector shaded violet and priced 9π ≈ 28.2743339, the white O-triangle priced 18, and the amber leftover between chord and arc priced 9π − 18 ≈ 10.2743339 — additivity doing one round of bookkeeping inside a single circle.',
      svg: geo93Seg90('The 90 degree segment machine at radius 6: violet quarter sector, white central right triangle, amber curved segment labelled with the decimal 10.2743339, right angle marked at the centre O.'),
    },
    {
      kind: 'para',
      text: 'Now the case that earns the section its keep: a WIDE slice, where the O-triangle is no longer right-angled and its perpendicular height no longer coincides with a side. Take $r = 6$ and $\\theta = 120°$ (Figure F5). The sector is easy — $\\tfrac{120}{360} \\cdot \\pi \\cdot 36 = 12\\pi \\approx 37.6991118$ — but the O-triangle is isosceles with a $120°$ apex, and Lesson 9.1\u2019s perpendicular-height discipline demands that we drop a height before pricing. Drop it from the apex O straight to the chord. By symmetry of the isosceles triangle the foot lands at the chord\u2019s midpoint M, the $120°$ splits into two $60°$ halves, and the triangle splits into two right triangles. Each right triangle has hypotenuse $6$ (a radius), one angle of $60°$ and one of $30°$ — exactly the 30-60-90 triangle whose ratios (short leg : long leg : hypotenuse = $1 : \\sqrt{3} : 2$) Chapter 8 banked from the bisected equilateral. Read the legs off the ratios: the short leg — the apothem, the perpendicular distance from centre to chord — is $3$ (half the hypotenuse $6$), and the long leg — half the chord — is $3\\sqrt{3} \\approx 5.1961524$. Pythagoras certifies the pair: $3^2 + (3\\sqrt{3})^2 = 9 + 27 = 36 = 6^2$.',
    },
    {
      kind: 'derivation',
      title: 'The 120° O-triangle from its two halved-angle right triangles',
      statement: 'Claim: the O-triangle of the $120°$ slice at $r = 6$ has chord $6\\sqrt{3} \\approx 10.3923048$, apothem $3$, area $\\tfrac{1}{2} \\cdot \\text{chord} \\cdot \\text{apothem} = 9\\sqrt{3} \\approx 15.5884573$, and the segment is $12\\pi - 9\\sqrt{3} \\approx 22.1106546$. The only tools are the isosceles symmetry, the 30-60-90 ratios banked in Chapter 8, and Pythagoras.',
      steps: [
        {
          label: 'Bisect at the apex',
          formula: '120° \\to 60° + 60°',
          explanation: 'The O-triangle has two equal sides (radii, both 6), so it is isosceles and the height from the apex bisects both the apex angle and the base. The foot M is the chord\u2019s midpoint — the same midpoint-symmetry that placed Euclid I.1\u2019s apex in Chapter 8. Two right triangles now stand where one stubborn isosceles stood.',
        },
        {
          label: 'Name the half-angle triangle',
          formula: '30\\text{-}60\\text{-}90: \\; 1 : \\sqrt{3} : 2',
          explanation: 'Each right triangle carries angles $60°$ at O (half of $120°$), $90°$ at M, and therefore $30°$ at the chord\u2019s end. Chapter 8\u2019s bisected equilateral banked the ratios: opposite the $30°$ stands the short leg, opposite the $60°$ the long leg $\\sqrt{3}$ times it, and the hypotenuse is twice the short leg.',
        },
        {
          label: 'Read off apothem and half-chord',
          formula: 'a = 3, \\quad \\tfrac{c}{2} = 3\\sqrt{3}',
          explanation: 'The hypotenuse is the radius 6 — twice the short leg, so the short leg (the apothem) is 3, and the long leg (half the chord) is $3\\sqrt{3} \\approx 5.1961524$. Pythagoras certifies: $9 + 27 = 36$. The full chord is $6\\sqrt{3} \\approx 10.3923048$.',
        },
        {
          label: 'Price the triangle, then the segment',
          formula: '\\tfrac{1}{2} \\cdot 6\\sqrt{3} \\cdot 3 = 9\\sqrt{3}, \\quad 12\\pi - 9\\sqrt{3} \\approx 22.1106546',
          explanation: 'The O-triangle is base-times-height over two with base the chord and height the apothem: $\\tfrac{1}{2} \\cdot 6\\sqrt{3} \\cdot 3 = 9\\sqrt{3} \\approx 15.5884573$. Subtract from the sector $12\\pi \\approx 37.6991118$: the segment is $12\\pi - 9\\sqrt{3} \\approx 22.1106546$, exact expression first, decimal second.',
        },
      ],
      result: 'Chord $6\\sqrt{3}$, apothem $3$, O-triangle $9\\sqrt{3} \\approx 15.5884573$, segment $12\\pi - 9\\sqrt{3} \\approx 22.1106546$ — built entirely from the halved-angle right triangles, the Chapter 8 ratio bank and Pythagoras.',
    },
    {
      kind: 'table',
      caption: 'The slice census at radius 6: the three witnesses side by side, machine columns first and derived segment last. The 60° row keeps its segment cells open on purpose — its equilateral O-triangle is one banked ratio away, but this lesson prices segments only where the full derivation has run (90° perpendicular, 120° halved-angle); the open cells are the honesty, not a gap.',
      head: ['slice at r = 6', 'sector', 'O-triangle', 'segment'],
      rows: [
        ['60°', '6π ≈ 18.8495559', '—', '—'],
        ['90°', '9π ≈ 28.2743339', '18 (perpendicular legs)', '9π − 18 ≈ 10.2743339'],
        ['120°', '12π ≈ 37.6991118', '9√3 ≈ 15.5884573 (halved-angle)', '12π − 9√3 ≈ 22.1106546'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The 120° O-triangle built from its two 30° halves: the amber and teal right triangles carry hypotenuse 6 (a radius), apothem 3 and half-chord 3√3 ≈ 5.1961524; the right-angle mark stands at the foot M, and the column prices the O-triangle 9√3 ≈ 15.5884573 and the segment 12π − 9√3 ≈ 22.1106546.',
      svg: geo93OTri120('The 120 degree O-triangle decomposition at radius 6: two right triangles shaded amber and teal inside the sector, the vertical chord 6 root 3, the horizontal apothem 3 to the midpoint M, and the priced column with 9 root 3 and 22.1106546.'),
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the 90° segment of a radius-6 plate, end to end',
      steps: [
        'Split the region in two named parts: the sector (two radii + arc) and the O-triangle (two radii + chord); the segment is the difference.',
        'Now the sector: $\\theta = 90°$ gives the fraction $\\tfrac{1}{4}$, so $\\tfrac{1}{4} \\cdot \\pi \\cdot 36 = 9\\pi \\approx 28.2743339$.',
        'So the O-triangle: two radii of 6 meet at $90°$ — legs perpendicular, area $\\tfrac{1}{2} \\cdot 6 \\cdot 6 = 18$, the friendly case.',
        'Now subtract once: $9\\pi - 18 \\approx 10.2743339$ — the exact expression first, its seven-decimal evaluation second.',
        'Check the shape of the answer: the segment must be smaller than the sector (it is, $10.2743339 < 28.2743339$) and smaller than half the sector (it is, since the triangle takes more than half of any nondegenerate slice).',
        'Hence the segment is $9\\pi - 18 \\approx 10.2743339$ square units — Figure\u2019s plate shows all three prices side by side.',
      ],
      answer: 'segment = 9π − 18 ≈ 10.2743339 square units (sector 9π ≈ 28.2743339, O-triangle 18).',
      figures: [
        {
          caption: 'Illustration 3, on the plate: the quarter sector priced 9π ≈ 28.2743339, the white O-triangle priced 18, and the amber segment priced 9π − 18 ≈ 10.2743339 — one subtraction, priced exactly.',
          svg: geo93SolSeg90('The 90 degree segment computation plate at radius 6: violet sector, white central triangle, amber segment, with the three prices printed beside their regions.'),
        },
      ],
    },
    {
      kind: 'para',
      text: 'A boundary must be named before it can be respected. The general-angle O-triangle — apex $37°$, $51°$, $89°$, any angle — cannot be priced by the ratio bank: the 30-60-90 and 45-45-90 registers cover only the angles that bisect from $60°$ and $90°$, and every other apex needs the length of the half-chord relative to the radius as a NUMBER, not a ratio. Trigonometry owns exactly that question: the half-chord of a slice with apex $\\theta$ is $r \\sin(\\theta/2)$, and the apothem is $r \\cos(\\theta/2)$ — so the general segment machine is one sine and one cosine away. That door stays closed in this book, deliberately: the ratio-bank cases ($90°$ and $120°$, both witnesses above) prove the machine end to end with honest tools, and the door is NAMED so you know precisely what you will be handed when Trigonometry opens it. Naming the boundary is not a confession of weakness; it is how this course keeps every printed decimal auditable.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Sector, chord, segment, apothem — the four words of the circle\u2019s interior',
      text: 'A SECTOR is the region bounded by two radii and their arc — the pie slice. A CHORD is the straight segment joining two points of the circle; the chord of a slice joins the two ends of its arc (the chord of a 60° arc at any radius equals the radius — the hexagon-side fact). A SEGMENT is the region between a chord and the arc it subtends: sector minus the O-triangle. The APOTHEM is the perpendicular distance from the centre to a chord — for an inscribed regular polygon it is the distance from centre to side, and it is the height that prices every O-triangle. Keep the four words straight and every exam sentence about slices reads without ambiguity.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the limit: the n-gon march to π                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The limit: the n-gon march to π' },
    {
      kind: 'para',
      text: 'Everything so far has used $\\pi$ as if it were a familiar household number. Time to earn it. The honest question is: what makes $\\pi r^2$ the area of the circle? For a polygon, area is triangles: an inscribed regular $n$-gon splits into $n$ congruent isosceles triangles, each with base a side and height the apothem, so the polygon\u2019s area is exactly $\\tfrac{1}{2} \\cdot \\text{perimeter} \\cdot \\text{apothem}$ — the perimeter-times-apothem-over-two machine. And now the march: double the number of sides and the polygon hugs the circle more tightly. The sides walk smaller steps, the rim-ward bulge shrinks, the polygon\u2019s area climbs closer to the disc\u2019s. The inscribed polygon is always BEHIND the circle — its area is always less than the disc\u2019s — but the shortfall has a definite behaviour: it shrinks, and it shrinks fast, roughly quartering at every doubling. The census table below is the walk, printed to seven decimals.',
    },
    {
      kind: 'table',
      caption: 'The doubling census on the radius-1 circle: inscribed regular n-gons, their areas and perimeters to seven decimals, and the gap between each area and π — every number recomputed by this lesson\u2019s engine (sine used by the ENGINE only; the prose derives the landmarks geometrically).',
      head: ['n', 'step per side', 'area (r = 1)', 'perimeter (r = 1)', 'gap to π', 'note'],
      rows: [
        ['3', '120°', '1.2990381', '5.1961524', '1.8425545', 'the triangle — a slow start'],
        ['6', '60°', '2.5980762', '6.0000000', '0.5435164', 'the hexagon: side = radius'],
        ['12', '30°', '3.0000000', '6.2116571', '0.1415927', 'exactly 3 — a genuine landmark'],
        ['24', '15°', '3.1058285', '6.2652572', '0.0357641', 'the gap more than halves'],
        ['48', '7.5°', '3.1326286', '6.2787004', '0.0089640', '… and quarters again'],
        ['96', '3.75°', '3.1393502', '6.2820639', '0.0022425', 'Archimedes’ polygon'],
        ['192', '1.875°', '3.1410320', '6.2829049', '0.0005607', 'π = 3.1415927 in sight'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The doubling walk on the radius-1 circle: the violet 6-gon (area 2.5980762), the amber 12-gon (area 3.0000000 exactly) and the faint 24-gon outline (area 3.1058285) nested inside one disc, with the census column marching 2.5980762 → 3.0000000 → 3.1058285 → 3.1393502 → 3.1410320 toward π = 3.1415927, always from below.',
      svg: geo93Doubling('The inscribed doubling walk on a radius 1 circle: three nested polygons with 6, 12 and 24 sides shaded violet, amber and faint respectively, a radius drawn to the centre, and the census areas listed toward pi from below.'),
    },
    {
      kind: 'para',
      text: 'Read the census the way a mathematician reads a table — for its TREND, not its entries. First: every area is below $\\pi = 3.1415927$, forever, because an inscribed polygon misses the rim by construction; the walk approaches from one side only. Second: the gaps $1.8425545$, $0.5435164$, $0.1415927$, $0.0357641$, $0.0089640$, $0.0022425$, $0.0005607$ shrink without stalling, and the SHRINKING ITSELF accelerates toward a strict pattern: each gap is roughly one quarter of the previous one (ratios $0.2526$, then $0.2506$, then $0.2502$, then $0.2500$ — the doubling walk behaves like repeated division by 4). Third: the perimeters march in step toward $2\\pi = 6.2831853$ — $6$ for the hexagon (Chapter 8\u2019s walk, where the side equals the radius), $6.2116571$, $6.2652572$, $6.2820639$, $6.2829049$, never once crossing the target. Two one-sided marches, both converging on the same coefficient. That convergence is not an experiment; it is the DEFINITION of the target: $\\pi$ is the number the areas approach, $2\\pi$ the number the perimeters approach, and the formula $\\pi r^2$ is the area law the walk certifies.',
    },
    {
      kind: 'derivation',
      title: 'Why the halving gaps must shrink — the shape of the march',
      statement: 'Claim: at every doubling of the census, the new gap $\\pi - A(2n)$ is roughly one quarter of the old gap $\\pi - A(n)$ — the measured ratios run $0.2526, \\; 0.2506, \\; 0.2502, \\; 0.2500$ — so the gaps die geometrically fast, which is exactly why finitely many polygons can trap $\\pi$ as tightly as Archimedes did.',
      steps: [
        {
          label: 'What a doubling leaves behind',
          formula: '\\pi - A(2n) < \\tfrac{1}{4}\\,(\\pi - A(n)) \\text{ asymptotically}',
          explanation: 'Doubling the sides replaces each side\u2019s rim-spanning cap by two flatter caps. The bulge of a cap shrinks like the square of its span (the same quadratic effect that made the arc-chord gap of Section 2 tiny for small angles), so each halving of the step angle divides the leftover bulge — and with it the area shortfall — by roughly four.',
        },
        {
          label: 'The measured ratios, honest to four decimals',
          formula: '0.2526, \\; 0.2506, \\; 0.2502, \\; 0.2500',
          explanation: 'The census gaps give $0.0357641/0.1415927 = 0.2526$, $0.0089640/0.0357641 = 0.2506$, $0.0022425/0.0089640 = 0.2502$, $0.0005607/0.0022425 = 0.2500$. The ratio falls toward exactly $1/4$ as the angles shrink — the geometric engine of the march, visible in the table itself.',
        },
        {
          label: 'Why one-sided convergence still earns the name of limit',
          formula: '\\pi - A(n) < \\varepsilon \\text{ for all large } n',
          explanation: 'A limit does not require approaching from both sides, nor ever touching: it requires the gap to fall below ANY tolerance you name. The census gap is already below one hundredth at $n = 48$ ($0.0089640 < 0.01$), below one thousandth at $n = 192$ ($0.0005607 < 0.001$) — and the quartering guarantees the gap passes every tolerance you could name, at some finite row. That is the whole definition, met here for the first time since Advanced Algebra\u2019s infinite decimal tail.',
        },
        {
          label: 'The honest division of labour',
          formula: '\\text{the walk justifies the VALUE; } \\pi r^2 \\text{ is the law the walk supports}',
          explanation: 'The polygons prove that a specific number — the area target of the doubling walk — exists and pins to 3.1415927. The statement that the DISC\u2019S area equals that target is the definition the walk supports: the disc is the polygon you get when the doubling never stops. This is the same honesty the 22/7 warning demanded: the walk computes the value; it does not legislate the formula.',
        },
      ],
      result: 'The gaps quarter at each doubling (ratios $0.2526 \\to 0.2500$), so the areas and perimeters converge to single targets — $\\pi$ and $2\\pi$ — and the convergence below any named tolerance is what the word LIMIT means.',
    },
    {
      kind: 'para',
      text: 'Archimedes enters here, and his entrance is the point of the whole walk. Working without decimals, without algebra, and without any machinery beyond polygons and the exhaustion argument he inherited from Eudoxus, Archimedes bounded the circle from both sides: inscribed polygons approach $\\pi$ from below, CIRCUMSCRIBED polygons (polygons through which the circle passes — sides tangent outside) approach from above. With 96 sides in each role he proved the value lies between $3\\tfrac{10}{71}$ and $3\\tfrac{1}{7}$ — in decimals, $3.1408451 < \\pi < 3.1428571$. Figure F7 redraws that window to scale: the violet band is the trap, the 96-gon and 192-gon markers are the inscribed march still climbing, and $\\pi$ sits inside the band, where it has sat for twenty-two centuries. The window\u2019s width is $\\tfrac{1}{7} - \\tfrac{10}{71} = \\tfrac{1}{497} \\approx 0.0020121$ — two thousandths of a unit, achieved with geometry alone. Every later refinement (Liu Hui\u2019s 192-gon, al-Kashi\u2019s 16 decimals, the billions of today) is the same walk taken further, not a different idea.',
    },
    {
      kind: 'figure',
      caption: 'The Archimedes window redrawn to scale: the number line 3.139 → 3.144 with the violet band 3 10/71 = 3.1408451 to 3 1/7 = 3.1428571 trapping π = 3.1415927, the 96-gon marker 3.1393502 just outside the band and the 192-gon marker 3.1410320 already inside it — the window is 1/497 ≈ 0.0020121 wide.',
      svg: geo93Bounds('A scaled number line with the Archimedes window band, markers for the 96-gon and 192-gon polygon areas and for pi itself, and the annotation that the window is one over 497 wide.'),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'What a limit is — the second limit of your course',
      text: 'A LIMIT is a target value fixed by a process whose outputs close in on it, with the closing-in defined strictly: for every tolerance you name, some step of the process lands and stays within that tolerance. The infinite decimal 0.999… of Advanced Algebra was your first limit (the tail\u2019s gap to 1 shrinks below any tolerance); the doubling walk is your second. Two limits later, Integral Calculus will meet a third — the Riemann sum, rectangles marching under a curve exactly as polygons march inside a circle — and will call the target the integral. Nothing new is added here except the discipline of naming tolerances; the shape of the argument is already yours.',
    },
    {
      kind: 'para',
      text: 'One more consequence of the census deserves printing because examinations love it: the landmarks. The 12-gon\u2019s area on the unit circle is EXACTLY 3 — the census pins $3.0000000$, and the exactness is structural, not a rounding accident: the census formula evaluates it through the banked ratio $\\sin 30° = \\tfrac{1}{2}$, while the other rows wait behind the door named in Section 3. That makes the 12-gon the natural coarse plate for $\\pi$: $\\pi$ exceeds it by exactly $0.1415927$, and the working estimate 3 has served every surveyor since the compass walk first inscribed a hexagon. The hexagon itself pins $2.5980762$ — six copies of the Chapter 8 equilateral tile, each of area $\\tfrac{\\sqrt{3}}{4} \\approx 0.4330127$ — the one census row a reader can rebuild end to end with nothing but the ratio bank and Pythagoras. Every other row is the ENGINE\u2019S bookkeeping, and the table caption says so in plain words: the walk is the reader\u2019s; the sine is the engine\u2019s.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Liu Hui, 263 AD — the same walk, independently',
      text: 'The Chinese mathematician Liu Hui, commenting on the Nine Chapters in 263 AD, ran the identical doubling argument: start from the hexagon, double to 12, 24, 48, 96, 192 sides, and report the gaps shrinking. His commentary records the 192-gon area and prices π close to 3.14 — with a stated preference for the coarser 3 because surveyors need a number a clerk can multiply. The independence of the walk (Greek exhaustion and Chinese doubling reaching the same trap from the same hexagon) is the strongest evidence that the limit is IN the circle, not in the culture that studied it.',
    },

    /* -------------------------------------------------------------- */
    /* 5. combinations: additivity is the machine                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Combinations: additivity is the machine' },
    {
      kind: 'para',
      text: 'Real regions do not arrive shaped like one machine\u2019s input. A window is a rectangle wearing a semicircle; a garden is a rectangle crossed by paths; a flag is a rectangle carrying a triangle; a plate is a trapezium with a round tab. The single principle that prices them all is the one Lesson 9.1 proved by cutting rectangles apart and the segment machine of Section 3 already used inside a circle: ADDITIVITY. If a region splits into parts with no overlap and no gaps, its area is the sum of the parts\u2019 areas; and if a region is a big region minus a hole, its area is the difference. Every composite in this section is one of those two moves — split-and-sum, or whole-minus-hole — run with machines you already own.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Additivity of area (the combination principle), with its two working forms',
      text: 'If a region R is the union of parts with no overlapping interiors, then the area of R is the sum of the parts\u2019 areas: split → machine → sum. Dually, if R is a region M with a sub-region H removed, the area of R is the area of M minus the area of H: whole − hole. The proof is the tiling axiom itself — counting the unit squares of a union is counting the squares of each part once — and the only discipline it demands is bookkeeping: every square counted exactly once, so shared boundaries are never counted and double-covered crossings are subtracted once. The segment machine (sector − triangle) was this principle at radius 6; the composites below run it at street scale.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) SPLIT the figure into parts whose machines you own: rectangles, triangles, trapezia, sectors, semicircles — never into anything you cannot price.',
        '(ii) MACHINE each part separately, writing the exact expression (the π stays as π) and its seven-decimal evaluation side by side.',
        '(iii) SUM (or subtract) exactly once, and say in words what was added or removed — the sentence is the proof that no part was counted twice.',
        '(iv) ANSWER the question that was asked: an AREA question wants square units; a PERIMETER question wants the boundary walk, and interior edges are not on the boundary.',
      ],
    },
    {
      kind: 'figure',
      caption: 'The window composite drawn true to scale: the 4 × 3 rectangle with the semicircle of radius 2 seated on its top edge, the dashed radius marking the arc\u2019s reach, and the two honest prices — glass 12 + 2π ≈ 18.2831853, frame 10 + 2π ≈ 16.2831853 — with the rectangle\u2019s top edge flagged as interior and never priced.',
      svg: geo93Window('The window composite: a four by three rectangle with an amber semicircle of radius 2 on top, dashed radius to the rim, and the annotation column pricing glass and frame with the interior-edge warning.'),
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the window: glass area and frame length, both asked',
      steps: [
        'Split the window into its two machines: the 4 × 3 rectangle below, the semicircle of radius 2 above.',
        'Now the glass area: rectangle $4 \\times 3 = 12$; semicircle $\\tfrac{1}{2}\\pi \\cdot 2^2 = 2\\pi \\approx 6.2831853$.',
        'So the glass sums to $12 + 2\\pi \\approx 18.2831853$ square units — exact expression first, decimal second, every time.',
        'Hence the frame: walk the boundary — left side 3, sill 4, right side 3, then the arc $\\pi r = 2\\pi \\approx 6.2831853$.',
        'Now the discipline beat: the rectangle\u2019s TOP edge (length 4) is where rectangle meets semicircle — interior, so it belongs to NEITHER price.',
        'Check: frame = $3 + 4 + 3 + 2\\pi = 10 + 2\\pi \\approx 16.2831853$ — smaller than the glass number, as a length of a frame should be smaller than an area of glass (different units entirely).',
        'Hence glass $12 + 2\\pi \\approx 18.2831853$ square units; frame $10 + 2\\pi \\approx 16.2831853$ units.',
      ],
      answer: 'glass 12 + 2π ≈ 18.2831853 square units; frame 10 + 2π ≈ 16.2831853 units — interior edges priced by neither.',
    },
    {
      kind: 'figure',
      caption: 'The garden with cross paths, 30 × 20 with paths of width 2: the amber strips cross at a red-outlined 2 × 2 square that sits in BOTH strips, so the honest count is 60 + 40 − 4 = 96 paths and 600 − 96 = 504 grass — the subtract-once discipline drawn to scale.',
      svg: geo93Garden('The garden plan: a thirty by twenty rectangle, two amber crossing path strips of width 2, the red two by two central crossing, and the column with the paths 96 and grass 504 arithmetic.'),
    },
    {
      kind: 'para',
      text: 'The garden is the subtract-once figure, and its trap deserves its own sentence: the crossing square is INSIDE both strips, so adding strip areas counts it TWICE and the honest path area needs one subtraction — $30 \\cdot 2 + 20 \\cdot 2 - 2 \\cdot 2 = 60 + 40 - 4 = 96$. A student who forgets the crossing reports 100 paths and 500 grass — four square units of fiction on each side of the ledger. The grass question is then one more subtraction: $600 - 96 = 504$. Notice what makes the whole computation auditable: every sentence names its region (strips, crossing, whole) and every number carries its role (60 and 40 are strips, 4 is the crossing, 96 is paths, 504 is grass). Composite problems reward bookkeeping prose as much as arithmetic — the examiners\u2019 mark schemes are written in exactly that language.',
    },
    {
      kind: 'figure',
      caption: 'The trapezium-plus-semicircle plate: parallel sides 10 and 6 with height 4, the semicircle of radius 2 seated on the 6-side with its dashed radius, the machine column pricing trapezium 32 and semicircle 2π for a total 32 + 2π ≈ 38.2831853, and the outline discipline printed below for the L4 drill.',
      svg: geo93Trap('The trapezium plate with semicircle: violet trapezium with parallel sides 10 and 6, height arrow 4, amber semicircle of radius 2 on the short side, and the column with total 38.2831853 and outline 27.2274572.'),
    },
    {
      kind: 'para',
      text: 'The trapezium plate adds one new machine to the composite toolkit and shows it sharing work with the circle\u2019s. The trapezium with parallel sides $a$ and $b$ and height $h$ prices as $\\tfrac{1}{2}(a+b)h$ — here $\\tfrac{1}{2}(10 + 6) \\cdot 4 = 32$, the rectangle-plus-triangle split done once and for all. Seated on its 6-unit top side is a semicircle of radius 2: the diameter 4 fits inside the side 6 with a unit of overhang at each end, which matters enormously the moment someone asks for the OUTLINE — the boundary then runs bottom 10, two slanted legs $\\sqrt{4^2 + 2^2} = \\sqrt{20} = 2\\sqrt{5} \\approx 4.4721360$ each, the two leftover top notches of 1 apiece, and the arc $\\pi r = 2\\pi$: $10 + 2 + 2\\sqrt{20} + 2\\pi \\approx 27.2274572$. The area question never sees the overhang ($32 + 2\\pi \\approx 38.2831853$), but the outline question cannot survive without it — which is precisely the perimeter-versus-area discipline of the next section.',
    },
    {
      kind: 'para',
      text: 'A word on where these composites sit in the chapter\u2019s architecture. The L-shape (outer $12 \\times 10$, notch $7 \\times 5$, area 85) was Section 5 of Lesson 9.1\u2019s opening argument; here it returns in the exercises priced BOTH ways — split-and-sum ($50 + 35$) and whole-minus-hole ($120 - 35$) — because the two routes agreeing is itself evidence that additivity is law, not luck. The window, garden and trapezium plates carry the circle\u2019s machines into the street: after this section, a curved boundary is no longer a novelty but one more machine in the split, and the exercises will mix plates freely — square with circular hole, flag with triangular roof, semicircle seated on a slanted top — because that mixing is what the examination actually asks.',
    },

    /* -------------------------------------------------------------- */
    /* 6. perimeter discipline on composite figures                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Perimeter discipline on composite figures' },
    {
      kind: 'para',
      text: 'Area and perimeter fail together in exactly one way: the careless hand prices the wrong question. The window\u2019s glass and frame differ; the garden\u2019s paths and grass differ; the flag\u2019s cloth and its border differ; and each error has the same anatomy — an interior edge priced as if it were boundary, or a boundary edge priced as if it were interior. The discipline is mechanical and worth stating as a checklist. First: mark the boundary with a pencil trace before any arithmetic — walk it, and every edge you cross twice is interior. Second: for AREA, use the split and let interior edges do their job as machine inputs (the window\u2019s 4-edge is the semicircle\u2019s diameter). Third: for PERIMETER, keep only the traced edges and price each once — including the curved ones at their arc lengths. Fourth: sanity-check the units and the sizes: a perimeter of a window whose glass is 18 square units should be a modest number of units, not hundreds.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The two classic composite catastrophes — and their one-line cures',
      text: 'Catastrophe 1: the double count — strips, roofs or rings summed while their overlap sits in both terms (the garden\u2019s 2 × 2 crossing). Cure: subtract the overlap once, by name. Catastrophe 2: the interior edge — a seam priced into a perimeter (the window\u2019s rectangle top) or a boundary edge priced into an area (a border treated as glass). Cure: trace the boundary first; interior edges are machine inputs, never outputs. Both catastrophes are bookkeeping failures, not mathematics failures — and both are worth zero marks in an exam, which is why the checklist lives here and not in a footnote.',
    },
    {
      kind: 'para',
      text: 'The flag plate exercises the checklist at its most exam-typical. The flag is a $12 \\times 8$ rectangle carrying an isosceles triangle of base 12 and height 5 on its top edge: the cloth prices $96 + \\tfrac{1}{2} \\cdot 12 \\cdot 5 = 96 + 30 = 126$ — the pinned witness. The outline prices differently: bottom 12, two vertical sides 8 apiece, and the two roof slants $\\sqrt{6^2 + 5^2} = \\sqrt{61} \\approx 7.8102497$ each — the shared 12-edge (rectangle top, triangle base) is interior and vanishes from the walk. The outline is $12 + 16 + 2\\sqrt{61} \\approx 43.6204994$. Two questions, one figure, two different numbers — and the L3 drill asks for both, which is exactly how examination boards ask it.',
    },

    /* -------------------------------------------------------------- */
    /* 7. the aptitude roster and the door to the third dimension     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The aptitude roster and the door to the third dimension' },
    {
      kind: 'para',
      text: 'The examination families of this lesson, named honestly so the practice can be aimed. FAMILY 1 — MACHINE RUNS: one sector, one segment, one semicircle, priced cold (the fraction machine, the sector-minus-triangle machine, the halved-angle triangle). FAMILY 2 — SHADED REGIONS: a composite with a bite or a hole, priced by subtract-the-hole (square minus inscribed circle, square minus quarter-circle, ring problems in disguise). FAMILY 3 — STREET COMPOSITES: window, garden, flag, house, plate — the split → machine → sum discipline with the crossing and interior-edge traps armed. FAMILY 4 — LIMIT REASONING: the census read for trend, the halving gaps, the Archimedes window, and the honest sentence about what π is. The exercises below carry fifteen items across six levels in exactly those families, every number engine-checked, and every exam-style item labelled as such.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The shaded-region sentence that earns the method mark',
      text: 'Every shaded-region mark scheme in this family rewards the same opening sentence: name the whole, name the hole, subtract once. Write "shaded = square 14 × 14 − circle r = 7 = 196 − 49π ≈ 42.0619600" and the method mark is yours even if the arithmetic wobbles; write only the decimal and a slip costs everything. The same sentence shape serves the crossing trap (paths = strip + strip − crossing) and the segment (segment = sector − triangle): name-whole-name-hole-subtract is this lesson\u2019s single most bankable sentence.',
    },
    {
      kind: 'para',
      text: 'And the door forward. Chapter 10 lifts the whole lesson into the third dimension: the fraction machine becomes the cone\u2019s and sphere\u2019s slice law, the segment\u2019s subtract-once becomes the shell and washer methods that price solids with holes, and the doubling walk — polygons marching inside a circle — becomes rectangles marching under a curve, which Integral Calculus will name the integral. The additivity sentence survives the lift unchanged: a solid splits into slabs, slabs machine, slabs sum. Nothing in Chapter 10 is new in kind; it is this lesson\u2019s bookkeeping with one more axis. That is the right frame of mind to carry forward: machines you can name, bookkeeping you can audit, and honesty about which doors stay shut until their course arrives.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'sector', def: 'the region bounded by two radii and the arc between them — the pie slice, priced by the fraction θ/360 of the whole plate' },
        { term: 'arc length', def: 'the length of a circle\u2019s boundary piece: the same fraction θ/360 of the full circumference 2πr — a length, never an area' },
        { term: 'chord', def: 'the straight segment joining two points of a circle; the chord of a 60° arc equals the radius (the hexagon-side fact)' },
        { term: 'segment', def: 'the region between a chord and the arc it subtends: sector minus the O-centred triangle — additivity inside one circle' },
        { term: 'apothem', def: 'the perpendicular distance from the centre to a chord (or to a regular polygon\u2019s side) — the height that prices every O-triangle and every polygon tile' },
        { term: 'inscribed polygon', def: 'a polygon whose vertices all sit on the circle; its area and perimeter approach πr² and 2πr from below as the sides double' },
        { term: 'the area limit', def: 'the value the doubling walk converges to: for every tolerance ε, some polygon\u2019s gap to π is below ε — the second limit of the course' },
        { term: 'composite region', def: 'a region built from (or carved out of) machine-priced parts — windows, gardens, plates, shaded leftovers' },
        { term: 'additivity', def: 'the principle that a union of non-overlapping parts has the sum of the parts\u2019 areas — split → machine → sum, holes subtracted once' },
      ],
    },
    {
      kind: 'formula',
      name: 'The sector machine',
      latex: 'S = \\tfrac{\\theta}{360}\\,\\pi r^2',
      note: 'θ in degrees; the fraction of the whole plate does all the work — at r = 6, θ = 60°: 6π ≈ 18.8495559',
    },
    {
      kind: 'formula',
      name: 'The arc machine',
      latex: 'a = \\tfrac{\\theta}{360}\\, 2\\pi r',
      note: 'the same fraction of the rim — at r = 6, θ = 60°: 2π ≈ 6.2831853, chord 6, gap 0.2831853',
    },
    {
      kind: 'formula',
      name: 'The segment machine',
      latex: 'K = \\tfrac{\\theta}{360}\\,\\pi r^2 - \\tfrac{1}{2}(\\text{chord})(\\text{apothem})',
      note: 'sector minus the O-triangle; the triangle via halved-angle right triangles — 9π − 18 ≈ 10.2743339 at r = 6, θ = 90°; 12π − 9√3 ≈ 22.1106546 at θ = 120°',
    },
    {
      kind: 'formula',
      name: 'The semicircle pair',
      latex: 'A = \\tfrac{1}{2}\\pi r^2, \\qquad P = \\pi r + 2r',
      note: 'area halves with the plate; the boundary keeps the diameter — at r = 5: 12.5π ≈ 39.2699082 and 5π + 10 ≈ 25.7079633',
    },
    {
      kind: 'formula',
      name: 'The trapezium machine',
      latex: 'A = \\tfrac{1}{2}(a + b)\\,h',
      note: 'the rectangle-plus-triangle split in one card — ½(10 + 6)·4 = 32 on the plate of Figure F10',
    },
    {
      kind: 'formula',
      name: 'The doubling law (stated)',
      latex: 'A_n \\longrightarrow \\pi r^2, \\qquad P_n \\longrightarrow 2\\pi r \\quad \\text{as } n \\text{ doubles}',
      note: 'the gaps quarter at each doubling (ratios 0.2526 → 0.2500); Archimedes’ 96-gon traps 3.1408451 < π < 3.1428571',
    },
    {
      kind: 'formula',
      name: 'The composite discipline',
      latex: 'A(\\text{composite}) = \\textstyle\\sum A(\\text{parts}) - \\textstyle\\sum A(\\text{overlaps, holes})',
      note: 'split → machine → sum; the crossing subtracted once (garden: 60 + 40 − 4 = 96); interior edges never priced',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [1,4,3,0,2] — PINNED)                                */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The fraction-of-the-whole machine prices a 60° slice of a radius-6 plate as…',
          options: [
            '2π ≈ 6.2831853 — the machine\u2019s area answer for any 60° slice',
            '6π ≈ 18.8495559 — (60/360)·π·36: one sixth of the whole plate\u2019s 36π',
            '36π ≈ 113.0973355 — the plate\u2019s full area, no fraction applied',
            '6 — the chord length, which is a length and not an area at all',
            '3π ≈ 9.4247780 — halving the fraction once more than the machine asks',
          ],
          answer: 1,
          explain: 'The slice owns the fraction θ/360 = 60/360 = 1/6 of everything the circle has; the plate is π·6² = 36π, so the slice is 6π ≈ 18.8495559 square units. Option (a) prices the ARC (the same fraction of the rim 2πr = 12π gives 2π) — an honest length wearing the wrong question. Option (c) forgets the fraction entirely and prices the whole plate. Option (d) quotes the chord of 60°, which is genuinely 6 (the hexagon-side fact) but is a length, not an area. Option (e) applies the fraction twice — 1/12 of the plate — as if 60° were half of a 120° slice rather than a slice in its own right.',
        },
        {
          q: 'The segment machine at r = 6, θ = 90°: what does it leave between chord and arc?',
          options: [
            '9π ≈ 28.2743339 — the whole quarter sector is the segment',
            '18 — the O-triangle is itself the curved leftover',
            '9π + 18 ≈ 46.2743339 — the sector and the triangle added together',
            'π·6 ≈ 18.8495559 — half the sector, by symmetry of the right angle',
            '9π − 18 ≈ 10.2743339 — sector minus the O-centred triangle',
          ],
          answer: 4,
          explain: 'The segment is the sector with the central triangle removed: 9π − 18 ≈ 10.2743339, with the triangle priced ½·6·6 = 18 because the two radii meet at 90° (legs perpendicular). Option (a) prices the SECTOR and forgets the bite. Option (b) prices only the triangle — the part that is NOT in the segment. Option (c) runs additivity backwards: the triangle is inside the sector, so it is subtracted, never added. Option (d) invents a symmetry that does not exist — halving the sector would give a 45° slice, not the segment. The amber sliver of Figure F4 is exactly this 10.2743339.',
        },
        {
          q: 'On the radius-1 circle, the 12-gon of the doubling census has area…',
          options: [
            'exactly π — the walk lands on the target and stops there',
            'a decimal with no pattern — the census is experimental noise',
            '3.2 and rising past π — by the 24-gon the polygons overshoot the disc',
            '3.0000000 — exactly 3, pinned by the census and the banked ratio sin 30° = 1/2',
            '2.5980762 — that value belongs to a different row of the table',
          ],
          answer: 3,
          explain: 'The census row for n = 12 reads area 3.0000000, perimeter 6.2116571: the dodecagon\u2019s twelve tiles evaluate through sin 30° = 1/2 — banked arithmetic — and the area is exactly 3, with π exceeding it by 0.1415927. Option (a) misunderstands a limit: the walk approaches π forever and never lands. Option (b) is defeated by the trend: the gaps quarter at each doubling (0.2526 → 0.2500 ratios) — the opposite of noise. Option (c) is impossible by construction: an inscribed polygon misses the rim, so no census row can exceed π = 3.1415927. Option (d) confuses rows: 2.5980762 is the hexagon\u2019s area, three census rows earlier.',
        },
        {
          q: 'The window: rectangle 4 × 3 with a semicircle of radius 2 seated on top. The GLASS area is…',
          options: [
            '12 + 2π ≈ 18.2831853 — split, machine, sum, with the semicircle at half its circle',
            '12 — the rectangle alone, as if the semicircle were not glass',
            '12 + 4π ≈ 24.5663706 — pricing the semicircle as a whole circle of radius 2',
            '2π ≈ 6.2831853 — the arc length wearing an area\u2019s clothes',
            '12 × 2π ≈ 75.3982237 — multiplying the parts instead of adding them',
          ],
          answer: 0,
          explain: 'Additivity: rectangle 4 × 3 = 12, semicircle ½π·2² = 2π ≈ 6.2831853, total 12 + 2π ≈ 18.2831853 square units. Option (b) drops the round half of the window. Option (c) forgets the SEMI — the machine halves the circle\u2019s πr² = 4π to 2π. Option (d) quotes the frame\u2019s arc (a length) as if it covered glass. Option (e) multiplies where the principle says add — the parts do not interact, they compose. The frame question, for contrast, prices 10 + 2π ≈ 16.2831853 with the interior 4-edge excluded — a different question with a different number.',
        },
        {
          q: 'Why is 22/7 honest only with its warning label attached?',
          options: [
            'because 22/7 IS π, exactly — the warning is a historical footnote',
            'because 22/7 is a random guess with no geometric standing',
            'because the quarter of radius 7 prices 49π/4 ≈ 38.4845100 by the machine but 38.5 by the fraction — an overcharge of ≈ 0.0154900: 22/7 is a decimal convenience, π is the exact limit',
            'because fractions are never allowed in geometry — only decimals may appear',
            'because π = 3.1415927 exactly and no fraction can rival a terminating decimal',
          ],
          answer: 2,
          explain: 'The two routes differ: the machine gives (90/360)·π·49 = 49π/4 ≈ 38.4845100; the fraction route gives 49·(22/7)/4 = 38.5 exactly — the fraction OVERCHARGES by 38.5 − 38.4845100 ≈ 0.0154900. Option (a) is the classic error the warning exists to prevent: 22/7 differs from π (it is Archimedes\u2019 upper bound 3 1/7, rounded). Option (b) undersells it: the fraction has first-class standing as a proved BOUND, it is just not the value. Option (d) is a rule this book does not follow — fractions appear throughout, labelled. Option (e) misses the point: π is exact as a LIMIT (3.1415927 to the pinned seven places), and the question is which tool carries which authority — the machine prices exactly, the fraction approximates.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises                                                      */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Slices, Segments and Composites',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Price the 45° sector of a circle of radius 8: its area and its arc length.',
            solution: [
              'Split the machine into its two lines: the fraction, then the two multiplications.',
              'Now the fraction: $\\theta = 45°$ gives $\\tfrac{45}{360} = \\tfrac{1}{8}$ — an eighth of the plate, since $8 \\times 45 = 360$.',
              'So the area: $\\tfrac{1}{8} \\cdot \\pi \\cdot 8^2 = \\tfrac{64\\pi}{8} = 8\\pi \\approx 25.1327412$ square units.',
              'Hence the arc: $\\tfrac{1}{8} \\cdot 2\\pi \\cdot 8 = 2\\pi \\approx 6.2831853$ units of rim.',
              'Check the shape: the slice is small (an eighth), and indeed $25.1327412 < \\pi \\cdot 64 = 201.0619298$ — far below the whole plate.',
              'Hence area $8\\pi \\approx 25.1327412$ and arc $2\\pi \\approx 6.2831853$.',
            ],
            answer: 'area 8π ≈ 25.1327412 square units; arc 2π ≈ 6.2831853 units.',
          },
          {
            q: 'A quarter-pie is cut from a circle of radius 14. Give its area and the perimeter of the piece (arc plus the two straight radii).',
            solution: [
              'Split the question: an AREA line and a BOUNDARY line — the boundary of a pie piece includes the two radii.',
              'Now the area: $\\tfrac{90}{360} = \\tfrac{1}{4}$, so $\\tfrac{1}{4} \\cdot \\pi \\cdot 14^2 = \\tfrac{196\\pi}{4} = 49\\pi \\approx 153.9380400$ square units.',
              'Hence the arc: $\\tfrac{1}{4} \\cdot 2\\pi \\cdot 14 = 7\\pi \\approx 21.9911486$ units.',
              'Now the boundary walk: arc $7\\pi$ plus the two radii $14 + 14 = 28$ — the crust and the two cuts.',
              'So the perimeter is $7\\pi + 28 \\approx 49.9911486$ units — a different question from the area, priced with a different boundary.',
              'Hence area $49\\pi \\approx 153.9380400$; piece perimeter $7\\pi + 28 \\approx 49.9911486$.',
            ],
            answer: 'area 49π ≈ 153.9380400 square units; perimeter 7π + 28 ≈ 49.9911486 units.',
          },
          {
            q: 'An arc of a circle of radius 9 subtends 120° at the centre. How long is the arc?',
            solution: [
              'Recognise the fraction first: $\\tfrac{120}{360} = \\tfrac{1}{3}$ — a third of the rim.',
              'The whole rim: $2\\pi r = 2\\pi \\cdot 9 = 18\\pi$.',
              'So the arc is $\\tfrac{1}{3} \\cdot 18\\pi = 6\\pi \\approx 18.8495559$ units.',
              'Check the bounds: the chord of 120° is $9\\sqrt{3} \\approx 15.5884573$, and the arc $18.8495559$ exceeds even the diameter $2r = 18$ — a 120° rim is longer than the straight span it subtends; the only hard bound is the whole rim $18\\pi \\approx 56.5486678$.',
              'Hence arc $6\\pi \\approx 18.8495559$ units.',
            ],
            answer: 'arc 6π ≈ 18.8495559 units (the fraction 1/3 of the rim 18π).',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'A semicircular protractor plate has radius 5. Price its area and its full boundary.',
            solution: [
              'Split: the plate is half a disc, and its boundary is arc plus diameter — the pinned semicircle pair.',
              'Now the area: $\\tfrac{1}{2} \\pi \\cdot 5^2 = \\tfrac{25\\pi}{2} = 12.5\\pi \\approx 39.2699082$ square units.',
              'Hence the boundary: arc $\\pi r = 5\\pi \\approx 15.7079633$ plus the diameter $10$.',
              'So the perimeter is $5\\pi + 10 \\approx 25.7079633$ units.',
              'Check the two answers against the whole circle ($r = 5$): area $25\\pi \\approx 78.5398163$ halves to $39.2699082$ ✓; rim $10\\pi \\approx 31.4159265$ becomes arc $5\\pi$ plus the new straight edge 10 ✓.',
              'Hence area $12.5\\pi \\approx 39.2699082$; boundary $5\\pi + 10 \\approx 25.7079633$.',
            ],
            answer: 'area 12.5π ≈ 39.2699082 square units; boundary 5π + 10 ≈ 25.7079633 units.',
          },
          {
            q: 'Take a 90° sector of a circle of radius 10 and remove the triangle at the centre. Price the leftover segment.',
            solution: [
              'Split: segment = sector − O-triangle, and at 90° the triangle is the friendly perpendicular case.',
              'Now the sector: $\\tfrac{1}{4} \\cdot \\pi \\cdot 10^2 = 25\\pi \\approx 78.5398163$ square units.',
              'So the O-triangle: two radii of 10 meet at 90° — area $\\tfrac{1}{2} \\cdot 10 \\cdot 10 = 50$.',
              'Now subtract once: $25\\pi - 50 \\approx 78.5398163 - 50 = 28.5398163$ square units.',
              'Check the shape: the segment is a third of the sector here ($28.54/78.54 \\approx 0.36$), plausible for a right-angle bite.',
              'Hence segment $25\\pi - 50 \\approx 28.5398163$ square units.',
            ],
            answer: 'segment 25π − 50 ≈ 28.5398163 square units (sector 25π, triangle 50).',
          },
          {
            q: 'On a circle of radius 7, compare the 60° arc with its chord: give both lengths and the gap.',
            solution: [
              'Split: the arc is a fraction of the rim; the chord is the hexagon-side fact.',
              'Now the arc: $\\tfrac{1}{6} \\cdot 2\\pi \\cdot 7 = \\tfrac{7\\pi}{3} \\approx 7.3303829$ units.',
              'So the chord: the two radii and the chord form an equilateral triangle (60° at the centre), so the chord equals the radius: $7$.',
              'Now the gap: $\\tfrac{7\\pi}{3} - 7 \\approx 0.3303829$ units — the curvature premium at $r = 7$.',
              'Compare with the $r = 6$ witness ($2\\pi - 6 \\approx 0.2831853$): the gap grows with the radius, as it must — the same angle stretches with the plate.',
              'Hence arc $7\\pi/3 \\approx 7.3303829$, chord $7$, gap $\u2248 0.3303829$.',
            ],
            answer: 'arc 7π/3 ≈ 7.3303829; chord 7; gap 7π/3 − 7 ≈ 0.3303829.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Exam-style: a 120° slice of a circle of radius 12 has its central triangle removed. Price the segment, building the O-triangle from its halved-angle right triangles.',
            solution: [
              'Split: segment = sector − O-triangle; the sector first, the triangle from the ratio bank.',
              'Now the sector: $\\tfrac{120}{360} = \\tfrac{1}{3}$, so $\\tfrac{1}{3} \\cdot \\pi \\cdot 144 = 48\\pi \\approx 150.7964474$ square units.',
              'So the O-triangle: isosceles with a 120° apex — drop the height from the centre to the chord; it bisects apex and chord into two 30-60-90 right triangles.',
              'Now read the ratios: hypotenuse = radius $12$; short leg (apothem) = $6$; long leg (half-chord) = $6\\sqrt{3} \\approx 10.3923048$; chord = $12\\sqrt{3} \\approx 20.7846097$.',
              'Check with Pythagoras: $6^2 + (6\\sqrt{3})^2 = 36 + 108 = 144 = 12^2$ ✓.',
              'Hence the triangle: $\\tfrac{1}{2} \\cdot 12\\sqrt{3} \\cdot 6 = 36\\sqrt{3} \\approx 62.3538291$.',
              'Now subtract once: $48\\pi - 36\\sqrt{3} \\approx 150.7964474 - 62.3538291 = 88.4426183$ square units.',
              'Hence segment $48\\pi - 36\\sqrt{3} \\approx 88.4426183$ — Figure\u2019s plate carries the same build at radius 12.',
            ],
            answer: 'sector 48π ≈ 150.7964474; O-triangle 36√3 ≈ 62.3538291; segment 48π − 36√3 ≈ 88.4426183 square units.',
            figures: [
              {
                caption: 'Exercise 7, solved on the plate: the 120° sector priced 48π, the white O-triangle halved by the dashed apothem (two 30-60-90 halves, hypotenuse 12) priced 36√3, and the segment priced 48π − 36√3 ≈ 88.4426183.',
                svg: geo93SolSeg120('The 120 degree segment drill plate at radius 12: violet sector, white central triangle split by the dashed apothem into two 30-60-90 halves with hypotenuse 12, and the priced column ending at segment 48 pi minus 36 root 3, about 88.4426183.'),
              },
            ],
          },
          {
            q: 'Exam-style: a flag is a 12 × 8 rectangle carrying an isosceles triangle of base 12 and height 5 on its top edge. Price the cloth and the full outline.',
            solution: [
              'Split the CLOTH: rectangle $12 \\times 8 = 96$; roof triangle $\\tfrac{1}{2} \\cdot 12 \\cdot 5 = 30$.',
              'So the cloth sums to $96 + 30 = 126$ square units — the shared edge harms nothing in an area sum.',
              'Now the OUTLINE: trace the boundary — bottom $12$, two vertical sides $8 + 8$, and the two roof slants.',
              'Now the roof slants: half-base 6 and height 5 give $\\sqrt{6^2 + 5^2} = \\sqrt{61} \\approx 7.8102497$ each; two of them $\\approx 15.6204994$.',
              'Discipline beat: the rectangle\u2019s top edge (the triangle\u2019s base, length 12) is INTERIOR — it appears in neither outline term.',
              'So the outline is $12 + 16 + 2\\sqrt{61} \\approx 43.6204994$ units.',
              'Hence cloth 126 square units; outline $12 + 16 + 2\\sqrt{61} \\approx 43.6204994$ units.',
            ],
            answer: 'cloth 96 + 30 = 126 square units; outline 12 + 16 + 2√61 ≈ 43.6204994 units (interior 12-edge priced by neither).',
          },
          {
            q: 'A house plate is a 6 × 6 square carrying a roof triangle of base 6 and height 3. Price the plate\u2019s area and the length of its roof line (the two slanted edges).',
            solution: [
              'Split: square $6 \\times 6 = 36$; roof $\\tfrac{1}{2} \\cdot 6 \\cdot 3 = 9$.',
              'So the plate\u2019s area is $36 + 9 = 45$ square units — the pinned house witness.',
              'Now the roof line: each slant runs from a wall\u2019s top corner to the ridge, over half-base 3 and rise 3.',
              'So each slant is $\\sqrt{3^2 + 3^2} = \\sqrt{18} = 3\\sqrt{2} \\approx 4.2426407$ units.',
              'Hence the roof line (both slants) is $2 \\cdot 3\\sqrt{2} = 6\\sqrt{2} \\approx 8.4852814$ units.',
              'Check the shape: each slant (4.24) must exceed its rise (3) and its half-base (3) — it does, as a hypotenuse should.',
              'Hence area 45; roof line $6\\sqrt{2} \\approx 8.4852814$.',
            ],
            answer: 'area 36 + 9 = 45 square units; roof line 2·3√2 = 6√2 ≈ 8.4852814 units.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style: the plate of Figure F10 — a trapezium with parallel sides 10 and 6, height 4, carrying a semicircle of radius 2 seated on its 6-side. Price the plate\u2019s area, then its full outline (the diameter 4 sits mid-side, leaving notches of 1).',
            solution: [
              'Split the AREA: trapezium $\\tfrac{1}{2}(10 + 6) \\cdot 4 = 32$; semicircle $\\tfrac{1}{2}\\pi \\cdot 2^2 = 2\\pi \\approx 6.2831853$.',
              'So the area is $32 + 2\\pi \\approx 38.2831853$ square units — the pinned plate witness.',
              'Now the OUTLINE: trace the boundary — bottom $10$; two slanted legs; the top notches; the arc.',
              'Now the legs: each spans horizontal $2$ (from the 10-base\u2019s end to the 6-top\u2019s end) and height $4$: $\\sqrt{4^2 + 2^2} = \\sqrt{20} = 2\\sqrt{5} \\approx 4.4721360$ each.',
              'So the notches: the 6-side minus the diameter $4$ leaves $1 + 1$; and the arc is $\\pi r = 2\\pi \\approx 6.2831853$.',
              'Sum the walk: $10 + 2\\sqrt{20} + 1 + 1 + 2\\pi = 10 + 2 + 8.9442719 + 6.2831853 \\approx 27.2274572$ units.',
              'Hence area $32 + 2\\pi \\approx 38.2831853$; outline $\\approx 27.2274572$ — two questions, two numbers, one trace.',
            ],
            answer: 'area 32 + 2π ≈ 38.2831853 square units; outline 10 + 2 + 2√20 + 2π ≈ 27.2274572 units.',
          },
          {
            q: 'A 30 × 20 garden is crossed by two straight paths of width 2, one parallel to each side. Price the paths and the grass.',
            solution: [
              'Split the PATHS: horizontal strip $30 \\times 2 = 60$; vertical strip $20 \\times 2 = 40$.',
              'Now the trap: the $2 \\times 2$ crossing sits in BOTH strips — adding them counts it twice.',
              'So subtract the crossing once: paths = $60 + 40 - 2 \\cdot 2 = 60 + 40 - 4 = 96$ square units.',
              'Hence the grass: whole $30 \\times 20 = 600$; grass = $600 - 96 = 504$ square units.',
              'Check by the other route: the paths split the grass into four blocks, each $\\tfrac{30-2}{2} \\times \\tfrac{20-2}{2} = 14 \\times 9$ — sum $4 \\cdot 126 = 504$ ✓ — the two routes agreeing is additivity\u2019s receipt.',
              'Hence paths 96; grass 504 — booked two ways, agreed once.',
            ],
            answer: 'paths 60 + 40 − 4 = 96 square units; grass 600 − 96 = 504 square units (four 14 × 9 blocks agree).',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style shaded region: a square of side 14 contains its inscribed circle (radius 7). The circle is cut away. Price the shaded corners, and state the opening sentence that earns the method mark.',
            solution: [
              'The method-mark sentence: name the whole, name the hole, subtract once.',
              'Name the whole: the square $14 \\times 14 = 196$ square units.',
              'Name the hole: the inscribed circle, radius 7 — diameter 14 touches all four sides — area $\\pi \\cdot 7^2 = 49\\pi \\approx 153.9380400$.',
              'Now subtract once: shaded = $196 - 49\\pi \\approx 196 - 153.9380400 = 42.0619600$ square units.',
              'Check the shape: the circle must fill most of the square ($153.94/196 \\approx 0.785$ — indeed $\\pi/4$), so the corners are a fifth and a bit: $42.06/196 \\approx 0.215$ ✓.',
              'Hence shaded $196 - 49\\pi \\approx 42.0619600$ square units.',
            ],
            answer: 'shaded = 196 − 49π ≈ 42.0619600 square units (square minus inscribed circle, subtract once).',
            figures: [
              {
                caption: 'Exercise 12, solved on the plate: the 14 × 14 square with the inscribed circle (radius 7, dashed radius marked) removed white; the shaded corners price 196 − 49π ≈ 42.0619600 by one subtraction.',
                svg: geo93SolShaded('The shaded square plate: violet square of side 14 with the amber-rimmed white inscribed circle of radius 7 removed, dashed radius marked, and the column pricing the corners 196 minus 49 pi, about 42.0619600.'),
              },
            ],
          },
          {
            q: 'Exam-style, two routes: the L-shaped region with outer rectangle 12 × 10 and a 7 × 5 rectangular notch removed from one corner. Price it by whole-minus-hole AND by split-and-sum, and confirm the two agree.',
            solution: [
              'Route 1 — whole minus hole: whole $12 \\times 10 = 120$; hole $7 \\times 5 = 35$; area $120 - 35 = 85$.',
              'Route 2 — split and sum: cut the L into the $5 \\times 10$ column and the $7 \\times 5$ foot: $50 + 35 = 85$.',
              'The two routes agree at $85$ square units — as they must, because additivity is a law: both bookkeepings count each unit square exactly once.',
              'Now the trap audit: the natural horizontal cut gives the $12 \\times 5$ bottom bar (60) over the $5 \\times 5$ upper column (25): $60 + 25 = 85$ — any split whose parts do not overlap the notch works; a cut that re-covers the notch double-counts.',
              'So the discipline: choose cuts whose parts do not overlap, and let whole-minus-hole arbitrate.',
              'Hence area 85 square units by both routes — the pinned L-shape witness, priced twice.',
            ],
            answer: 'whole − hole: 120 − 35 = 85; split: 50 + 35 = 85 — both routes give 85 square units.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Limit reasoning: from the doubling census (r = 1), show that the halving gaps shrink by reading the table\u2019s trend — quote the gaps, compute two successive ratios, and explain what a limit is in one sentence.',
            solution: [
              'Quote the gaps from the census: $1.8425545$ then $0.5435164$, then $0.1415927$, $0.0357641$, $0.0089640$, $0.0022425$, $0.0005607$ — for $n = 3$ to $192$.',
              'Now the ratios: $0.0357641/0.1415927 = 0.2526$ and $0.0089640/0.0357641 = 0.2506$ — each halving roughly QUARTERS the gap.',
              'So the march dies geometrically: the gap passes below $0.01$ at $n = 48$ and below $0.001$ by $n = 192$, and the quartering guarantees it passes ANY tolerance someone names.',
              'The one-sentence definition: a limit is the target whose gap falls below every named tolerance at some finite step of the process — approached, never touched.',
              'Check the perimeter side: $6 \\to 6.2116571 \\to 6.2652572 \\to 6.2820639 \\to 6.2829049$ — marching to $2\\pi = 6.2831853$ from below, the same discipline on the rim.',
              'Hence the areas converge to $\\pi = 3.1415927$ and the perimeters to $2\\pi = 6.2831853$, both from below, both by quartering gaps.',
            ],
            answer: 'gaps 1.8425545 → 0.0005607 with ratios ≈ 0.2526, 0.2506 (quartering); limit = the target whose gap falls below every named tolerance.',
            figures: [
              {
                caption: 'Exercise 14, solved on the plate: the hexagon-to-dodecagon doubling step drawn true to scale — one red vertex lands mid-arc at the 30° mark, twin arcs mark the halved step, and the perimeter march 6 → 6.2116571 toward 2π stays below the rim.',
                svg: geo93SolWalk('The doubling step plate: circle with amber 12-gon and violet hexagon, dashed radius to the new mid-arc vertex, twin amber 30 degree arcs, and the perimeter march annotated toward 2 pi from below.'),
              },
            ],
          },
          {
            q: 'Research item (stated, walked, not reproduced): Archimedes trapped π with 96-sided polygons. Quote the bounds as decimals, verify both census rows sit honestly, and state the division of labour between the walk and the formula πr².',
            solution: [
              'The bounds: $3\\tfrac{10}{71} = 3.1408451$ and $3\\tfrac{1}{7} = 3.1428571$ — so $3.1408451 < \\pi < 3.1428571$, a window $1/497 \\approx 0.0020121$ wide.',
              'Now the inscribed 96-gon: area $3.1393502$ and perimeter $6.2820639$ — both BELOW their targets ($\\pi$, $2\\pi$), as an inscribed polygon must be.',
              'Check the trap closes: the inscribed 96-gon area $3.1393502$ sits below the lower bound — no contradiction, since Archimedes trapped the CIRCUMFERENCE: his inscribed 96-gon perimeter $6.2820639$ already pins $\\pi > 3.1410319$, inside the window, while the area walk lags as the census says it must.',
              'So the honest picture: inscribed polygons approach from below, circumscribed from above, and the 96-gon pair is what first squeezed π to two thousandths.',
              'The division of labour: the walk justifies the VALUE of π (3.1415927 to the pinned places); the formula $\\pi r^2$ is the DEFINITION the walk supports — the disc is the polygon whose doubling never stops.',
              'Hence $3.1408451 < 3.1415927 < 3.1428571$, with the 96-gon rows $3.1393502$ and $6.2820639$ standing honestly below their targets.',
            ],
            answer: '3 10/71 = 3.1408451 < π < 3 1/7 = 3.1428571 (window 1/497 ≈ 0.0020121); 96-gon 3.1393502 and 6.2820639 below π and 2π; the walk justifies the value, πr² is the supported definition.',
          },
        ] },
      ],
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}

export const chapter9: Chapter = {
  number: 9,
  slug: 'areas-in-geometry',
  title: 'Areas: Heron’s Formula and the Plane Region',
    summary:
      'Area as a proved quantity: rectangles and parallelograms from the axioms, triangles, and Heron\u2019s formula derived (the algebra of AL and the surd craft it banked doing the work). Then the circle\u2019s regions — sector, segment — with the area and circumference limits met honestly (the first limit in the shelf since Advanced Algebra\u2019s infinite tail, and a doorstep Calculus will formalise). Combinations of plane figures complete the aptitude-exam scope.',
  status: 'complete',
  lessons: [lessonGeo901, lessonGeo902, lessonGeo903],
  plannedLessons: [],
}
