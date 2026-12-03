import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — deep violet family, */
/* hue-shifted to the circle-and-composites chapter)                   */
/* ------------------------------------------------------------------ */
const c93 = {
  ink: '#4c1d95', // primary text — deep violet ink
  mid: '#7c3aed', // mid violet — circles, arcs, axes
  teal: '#0f766e', // captions, chords, secondary structure
  amber: '#d97706', // arcs, moved pieces, connectors
  orange: '#ea580c', // ticks, highlights, key values
  red: '#dc2626', // centres, right angles, the honest ✗
  green: '#16a34a', // verdicts, additivity certificates
  panel: '#ede9fe', // violet tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#ddd6fe', // light separators (bar fills)
  faint: '#c4b5fd', // faint arcs, grids
  white: '#ffffff',
  paper: '#f5f3ff',
}
const f93 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo93 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo93Txt = (
  x: number, y: number, s: string,
  size = 13, color = c93.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f93}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo93Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c93.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo93Dot = (x: number, y: number, color = c93.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo93Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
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
const geo93Sector = (cx: number, cy: number, r: number, m0: number, m1: number, fill: string, fillOp: number, stroke: string, w = 2.6): string => {
  const p = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const [x0, y0] = p(m0), [x1, y1] = p(m1)
  const sweep = m1 > m0 ? 0 : 1
  const big = Math.abs(m1 - m0) > 180 ? 1 : 0
  return `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${big} ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`
}

const geo93Circ = (cx: number, cy: number, r: number, color = c93.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo93Svg = (w: number, h: number, aria: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${aria}" xmlns="http://www.w3.org/2000/svg"><title>${aria}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/** regular n-gon inscribed in a circle, first vertex at math-angle a0 (degrees) */
const geo93Ngon = (cx: number, cy: number, r: number, n: number, a0: number, fill: string, fillOp: number, stroke: string, w = 2.2): string => {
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
  const cx = 168, cy = 208, r = 6 * u // 174 px
  const p = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const P0 = p(30), P1 = p(90)
  parts.push(geo93Circ(cx, cy, r, c93.faint, 1.6))
  parts.push(geo93Sector(cx, cy, r, 30, 90, c93.panel, 0.65, c93.mid, 2.6))
  parts.push(geo93Arc(cx, cy, r, 30, 90, c93.amber, 4, ''))
  parts.push(geo93Line(cx, cy, P1[0], P1[1], c93.ink, 2.6))
  parts.push(geo93Line(cx, cy, P0[0], P0[1], c93.ink, 2.6))
  parts.push(geo93Line(P0[0], P0[1], P1[0], P1[1], c93.teal, 2.2, '7 5'))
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
  parts.push(geo93Txt(cm[0] - 12, cm[1] + 26, 'chord = 6', 11.5, c93.teal, 'end', '700'))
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
  // single-line head-sub (81 chars, 320 ± 289 at y=42) garbled across the arc label and the arc top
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
    parts.push(geo93Sector(cxx, cy, r, 0, half, c93.panel, 0.8, c93.mid, 2.4))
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
  const cx = 150, cy = 224, r = 7 * u // 175
  parts.push(geo93Sector(cx, cy, r, 0, 90, c93.panel, 0.7, c93.mid, 2.6))
  parts.push(geo93Arc(cx, cy, r, 0, 90, c93.amber, 4, ''))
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
  return geo93Svg(640, 330, aria, 'A quarter circle of radius 7 with the right angle marked at the centre and both radii labelled 7; the right column prices the quarter as 49 pi over 4, about 38.4845100, and as the 22 over 7 fraction giving exactly 38.5, with the honest gap of about 0.0154900 between them.', parts)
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
  parts.push(geo93Sector(cx, cy, r, 0, 90, c93.panel, 0.55, c93.mid, 2.4))
  parts.push(geo93Poly([[cx, cy], [P0[0], P0[1]], [P1[0], P1[1]]], c93.white, 0.82, c93.ink, 2.2))
  parts.push(geo93Arc(cx, cy, r, 0, 90, c93.amber, 4, ''))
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
  parts.push(geo93Sector(cx, cy, r, -60, 60, c93.panel, 0.45, c93.mid, 2.2))
  parts.push(geo93Poly([[cx, cy], [M[0], M[1]], Pup], c93.amber, 0.5, c93.amber, 2))
  parts.push(geo93Poly([[cx, cy], [M[0], M[1]], Pdn], c93.teal, 0.45, c93.teal, 2))
  parts.push(geo93Arc(cx, cy, r, -60, 60, c93.amber, 3.6, ''))
  parts.push(geo93Line(Pup[0], Pup[1], Pdn[0], Pdn[1], c93.ink, 2.6))
  parts.push(geo93Line(cx, cy, M[0], M[1], c93.ink, 2.4))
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
  parts.push(geo93Sector(cx, cy, r, 0, 90, c93.panel, 0.5, c93.mid, 2.2))
  parts.push(geo93Poly([[cx, cy], [P0[0], P0[1]], [P1[0], P1[1]]], c93.white, 0.85, c93.ink, 2))
  parts.push(geo93Arc(cx, cy, r, 0, 90, c93.amber, 3.4, ''))
  parts.push(geo93Dot(cx, cy, c93.red, 4.5))
  parts.push(geo93RA(cx, cy, 1, 0, 0, -1, 14, c93.red))
  parts.push(geo93Txt(cx - 30, cy - 78, 'r = 6', 12, c93.ink, 'middle', '700'))
  parts.push(geo93Txt(cx + 84, cy - 88, 'sector 9π ≈ 28.2743339', 11.5, c93.mid, 'start', '700'))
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
  parts.push(geo93Circ(cx, cy, R, c93.mid, 2.6))
  parts.push(geo93Ngon(cx, cy, R, 24, 0, c93.white, 0.0, c93.faint, 1.6))
  parts.push(geo93Ngon(cx, cy, R, 12, 0, c93.panel2, 0.5, c93.orange, 2))
  parts.push(geo93Ngon(cx, cy, R, 6, 0, c93.panel, 0.62, c93.teal, 2.6))
  const v0: [number, number] = [cx + R, cy]
  parts.push(geo93Line(cx, cy, v0[0], v0[1], c93.ink, 2.4))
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
  return geo93Svg(640, 314, aria, 'One circle of radius 1 carrying three nested polygons: the violet 6-gon, the amber 12-gon and the faint 24-gon outline, with a radius drawn and the column listing the census areas 2.5980762, 3.0000000, 3.1058285, 3.1393502 and 3.1410320 marching toward pi 3.1415927 from below.', parts)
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
  parts.push(geo93Line(x0, axisY, x1, axisY, c93.ink, 2.4))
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
    parts.push(geo93Line(mx, axisY - 16, mx, axisY + 16, color, 2.2))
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
  parts.push(`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${c93.panel}" fill-opacity="0.6" stroke="${c93.mid}" stroke-width="2.6"/>`)
  const cx = x0 + w / 2, r = 2 * u // 68
  parts.push(`<path d="M ${x0} ${y0} A ${r} ${r} 0 0 1 ${x0 + w} ${y0} Z" fill="${c93.panel2}" fill-opacity="0.7" stroke="${c93.amber}" stroke-width="2.8"/>`)
  parts.push(geo93Line(cx, y0, cx, y0 - r, c93.teal, 2, '6 4'))
  parts.push(geo93Dot(cx, y0, c93.red, 4))
  parts.push(geo93Txt(cx + 26, y0 - r / 2, 'r = 2', 12, c93.teal, 'start', '700'))
  parts.push(geo93Txt(x0 + w / 2, y0 + h / 2 + 4, '4 × 3', 12.5, c93.ink, 'middle', '700'))
  parts.push(geo93Line(x0, y0 + h + 22, x0 + w, y0 + h + 22, c93.ink, 2))
  parts.push(geo93Txt(x0 + w / 2, y0 + h + 44, '4', 12, c93.ink, 'middle', '700'))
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
  return geo93Svg(640, 300, aria, 'A window drawn true to scale: a four by three rectangle with a semicircle of radius 2 on its top edge, the dashed radius marked, and a column pricing the glass as 12 plus 2 pi, about 18.2831853, and the frame as 10 plus 2 pi, about 16.2831853, warning that the rectangle top edge is interior and never priced.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the garden with cross paths (subtract once)        */
/* ------------------------------------------------------------------ */
const geo93Garden = (aria: string): string => {
  const parts: string[] = []
  const u = 12
  const x0 = 60, y0 = 44, W = 30 * u, H = 20 * u // 360 × 240
  parts.push(`<rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="${c93.panel}" fill-opacity="0.5" stroke="${c93.mid}" stroke-width="2.6"/>`)
  const px = x0 + W / 2, pz = y0 + H / 2
  // horizontal path 30 × 2, vertical path 20 × 2
  parts.push(`<rect x="${x0}" y="${(pz - u).toFixed(1)}" width="${W}" height="${2 * u}" fill="${c93.panel2}" fill-opacity="0.85" stroke="${c93.amber}" stroke-width="2"/>`)
  parts.push(`<rect x="${(px - u).toFixed(1)}" y="${y0}" width="${2 * u}" height="${H}" fill="${c93.panel2}" fill-opacity="0.85" stroke="${c93.amber}" stroke-width="2"/>`)
  parts.push(`<rect x="${(px - u).toFixed(1)}" y="${(pz - u).toFixed(1)}" width="${2 * u}" height="${2 * u}" fill="${c93.white}" fill-opacity="0.9" stroke="${c93.red}" stroke-width="2.6"/>`)
  parts.push(geo93Txt(px, pz + 4, '2×2', 11.5, c93.red, 'middle', '700'))
  parts.push(geo93Line(x0, y0 + H + 22, x0 + W, y0 + H + 22, c93.ink, 2))
  parts.push(geo93Txt(x0 + W / 2, y0 + H + 42, '30', 12, c93.ink, 'middle', '700'))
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
  parts.push(geo93Poly([A, B, C, D], c93.panel, 0.6, c93.mid, 2.6))
  const scx = x0 + 5 * u, scr = 2 * u, sy = y0 - 4 * u
  parts.push(`<path d="M ${(scx - scr).toFixed(1)} ${sy} A ${scr} ${scr} 0 0 1 ${(scx + scr).toFixed(1)} ${sy} Z" fill="${c93.panel2}" fill-opacity="0.75" stroke="${c93.amber}" stroke-width="2.8"/>`)
  parts.push(geo93Line(scx, sy, scx, sy - scr, c93.teal, 2, '6 4'))
  parts.push(geo93Txt(scx + 12, sy - scr / 2, 'r = 2', 12, c93.teal, 'start', '700'))
  parts.push(geo93Dot(scx, sy, c93.red, 4))
  parts.push(geo93Line(x0, y0 + 22, x0 + 10 * u, y0 + 22, c93.ink, 2))
  parts.push(geo93Txt(x0 + 5 * u, y0 + 44, '10', 12, c93.ink, 'middle', '700'))
  parts.push(geo93Line(D[0], D[1] - 12, C[0], C[1] - 12, c93.ink, 2))
  // the 6 label sits 26px left of the dashed radius stroke (x = scx), clear of the arc flank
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
  parts.push(geo93Sector(cx, cy, r, -60, 60, c93.panel, 0.5, c93.mid, 2.2))
  parts.push(geo93Poly([[cx, cy], [M[0], M[1]], Pup], c93.white, 0.85, c93.ink, 1.8))
  parts.push(geo93Poly([[cx, cy], [M[0], M[1]], Pdn], c93.white, 0.85, c93.ink, 1.8))
  parts.push(geo93Arc(cx, cy, r, -60, 60, c93.amber, 3.4, ''))
  parts.push(geo93Line(cx, cy, M[0], M[1], c93.teal, 2.2, '5 4'))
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
  return geo93Svg(640, 280, aria, 'The 120 degree segment drill at radius 12: violet sector priced 48 pi, the white O-triangle halved by the dashed teal apothem into two 30-60-90 right triangles with hypotenuse 12, and the priced column ending at segment 48 pi minus 36 root 3, about 88.4426183.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the shaded square minus its inscribed circle   */
/* ------------------------------------------------------------------ */
const geo93SolShaded = (aria: string): string => {
  const parts: string[] = []
  const u = 22
  const x0 = 130, y0 = 60, S = 14 * u // 308
  parts.push(`<rect x="${x0}" y="${y0}" width="${S}" height="${S}" fill="${c93.panel}" fill-opacity="0.6" stroke="${c93.mid}" stroke-width="2.6"/>`)
  const cx = x0 + S / 2, cy = y0 + S / 2, R = 7 * u
  parts.push(`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${c93.white}" fill-opacity="0.92" stroke="${c93.amber}" stroke-width="2.8"/>`)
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
  return geo93Svg(640, 280, aria, 'A fourteen by fourteen square with its inscribed circle of radius 7 removed white, the dashed radius marked, and the column pricing the shaded corners as 196 minus 49 pi, about 42.0619600.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the n-gon walk from 6 sides to 12              */
/* ------------------------------------------------------------------ */
const geo93SolWalk = (aria: string): string => {
  const parts: string[] = []
  const cx = 190, cy = 178, R = 132
  parts.push(geo93Circ(cx, cy, R, c93.mid, 2.4))
  parts.push(geo93Ngon(cx, cy, R, 12, 0, c93.panel2, 0.45, c93.orange, 2))
  parts.push(geo93Ngon(cx, cy, R, 6, 0, c93.panel, 0.55, c93.teal, 2.6))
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
  return geo93Svg(640, 290, aria, 'A circle with the amber 12-gon and the violet hexagon nested, one dashed radius to the new mid-arc vertex at 30 degrees marked red, twin amber arcs marking the halved 30 degree step, and the column pricing the perimeter march 6 to 6.2116571 toward 2 pi.', parts)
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
