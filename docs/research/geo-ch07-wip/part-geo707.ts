import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — orange hues,        */
/* the tangent-family seat of ch.7: burnt orange ink on warm paper)    */
/* ------------------------------------------------------------------ */
const c77 = {
  ink: '#7c2d12', // primary text — deep burnt-orange ink
  mid: '#c2410c', // mid orange — circle strokes, axes
  teal: '#9a3412', // rust — captions, helper strokes, secondary structure
  amber: '#d97706', // connectors, belt, motion
  orange: '#ea580c', // accent — key values, highlights
  red: '#dc2626', // marked points — centres of similitude
  green: '#16a34a', // structure strokes — the tangents themselves
  panel: '#ffedd5', // orange tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#fed7aa', // light separators (bar fills)
  faint: '#fdba74', // faint dots, grids, ghost strokes
  white: '#ffffff',
  paper: '#fff7ed',
}
const f77 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo77 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo77Txt = (
  x: number, y: number, s: string,
  size = 12, color = c77.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f77}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo77Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c77.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo77Dot = (x: number, y: number, color = c77.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const geo77Circle = (
  cx: number, cy: number, r: number,
  color = c77.mid, w = 2.6, fill = c77.panel, fillOp = 0.5, dash = '',
): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo77Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/** arc on a circle (screen coords: 0 = east, positive angles run downward) */
const geo77Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2.4, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const sweep = a1 > a0 ? 1 : 0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${big} ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** right-angle mark at corner c between unit directions u and v */
const geo77RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 12, color = c77.ink): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

type P77 = [number, number]

/**
 * The exact common tangents of circle 1 (radius r1, centre (0,0)) and
 * circle 2 (radius r2, centre (d,0)): a line {n·X = c} is tangent to both
 * exactly when |n| = 1, |c| = r1 and |n·(d,0) − c| = r2. Returns the contact
 * pair {a on circle 1, b on circle 2} for every common tangent line.
 */
const geo77Tangents = (r1: number, r2: number, d: number): Array<{ a: P77; b: P77 }> => {
  const out: Array<{ a: P77; b: P77 }> = []
  const seen = new Set<string>()
  for (const c of [r1, -r1]) for (const s of [1, -1]) {
    const mx = (c + s * r2) / d
    if (Math.abs(mx) > 1 + 1e-12) continue
    const my2 = 1 - mx * mx
    for (const my of my2 <= 1e-12 ? [0] : [Math.sqrt(my2), -Math.sqrt(my2)]) {
      let nx = mx, ny = my, cc = c
      if (cc < 0) { nx = -nx; ny = -ny; cc = -cc }
      const key = `${nx.toFixed(9)}|${ny.toFixed(9)}|${cc.toFixed(9)}`
      if (seen.has(key)) continue
      seen.add(key)
      const a: P77 = [nx * cc, ny * cc]
      const b: P77 = [d - nx * (nx * d - cc), -ny * (nx * d - cc)]
      out.push({ a, b })
    }
  }
  return out
}

/** pick the DIRECT pair (contacts on the same side) and its upper member */
const geo77Direct = (r1: number, r2: number, d: number): Array<{ a: P77; b: P77 }> =>
  geo77Tangents(r1, r2, d).filter((t) => t.a[1] * t.b[1] > 0)

/** pick the TRANSVERSE pair (contacts on opposite sides), upper member first */
const geo77Transverse = (r1: number, r2: number, d: number): Array<{ a: P77; b: P77 }> =>
  geo77Tangents(r1, r2, d).filter((t) => t.a[1] * t.b[1] < 0)

/* main seat: witness pair r1 = 3 at O1, r2 = 1 at O2, d = 10, at 30 px/unit */
const U77 = 30, OX77 = 100, OY77 = 260
const px77 = (x: number): number => OX77 + x * U77
const py77 = (y: number): number => OY77 - y * U77
const W1 = { r: 3, d: 10 } // witness radii and separation (r2 = 1)

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the census panel: five positions, 4/3/2/1/0        */
/* ------------------------------------------------------------------ */
const geo77Census = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo77Txt(450, 20, 'THE COMMON-TANGENT CENSUS — COUNT BY RELATIVE POSITION', 13, c77.ink, 'middle', '700'))
  const panels: Array<{ name: string; d: number; count: string; cond: string }> = [
    { name: 'disjoint', d: 10, count: 'FOUR tangents', cond: 'd beyond r₁ + r₂' },
    { name: 'external touch', d: 4.5, count: 'THREE tangents', cond: 'd equals r₁ + r₂' },
    { name: 'intersecting', d: 3.5, count: 'TWO tangents', cond: 'd between 1.5 and 4.5' },
    { name: 'internal touch', d: 1.5, count: 'ONE tangent', cond: 'd equals r₁ − r₂' },
    { name: 'nested', d: 1, count: 'ZERO tangents', cond: 'd under r₁ − r₂' },
  ]
  const u = 8, r1 = 3, r2 = 1.5, oy = 100
  panels.forEach((p, k) => {
    const off = 8 + k * 180
    const o1x = off + 30, o2x = off + 30 + p.d * u
    parts.push(geo77Txt(off + 84, 44, p.name, 11, c77.teal, 'middle', '700'))
    parts.push(geo77Line(off + 6, oy, off + 162, oy, c77.faint, 1.2, '2 5'))
    parts.push(geo77Circle(o1x, oy, r1 * u, c77.mid, 2.2))
    parts.push(geo77Circle(o2x, oy, r2 * u, c77.orange, 2))
    if (p.name === 'nested') parts.push(geo77Circle(o2x, oy, r2 * u, c77.orange, 2, c77.white, 0))
    const tang = geo77Tangents(r1, r2, p.d)
    for (const t of tang) {
      const ax = o1x + t.a[0] * u, ay = oy - t.a[1] * u
      const bx = o1x + t.b[0] * u, by = oy - t.b[1] * u
      if (Math.hypot(bx - ax, by - ay) < 0.6) {
        parts.push(geo77Line(ax, ay - r1 * u, ax, ay + r1 * u, c77.green, 1.8))
      } else {
        const L = Math.hypot(bx - ax, by - ay), e = 0.22
        const ux = (bx - ax) / L, uy = (by - ay) / L
        parts.push(geo77Line(ax - e * L * ux, ay - e * L * uy, bx + e * L * ux, by + e * L * uy, c77.green, 1.8))
      }
    }
    parts.push(geo77Txt(off + 84, 178, p.count, 12, c77.ink, 'middle', '700'))
    parts.push(geo77Txt(off + 84, 196, p.cond, 11, c77.teal))
  })
  parts.push(geo77Txt(450, 220, 'one witness family (r₁ = 3, r₂ = 1.5) slid through all five positions', 11.5, c77.teal))
  return geo77Svg(900, 232, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the direct tangents and the √96 shift triangle     */
/* ------------------------------------------------------------------ */
const geo77DirectFig = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo77Txt(320, 20, 'THE DIRECT COMMON TANGENTS — WITNESS r₁ = 3, r₂ = 1, d = 10', 13, c77.ink, 'middle', '700'))
  const dir = geo77Direct(3, 1, 10)
  const up = dir.find((t) => t.a[1] > 0)!
  parts.push(geo77Circle(px77(0), py77(0), 90, c77.mid, 2.6))
  parts.push(geo77Circle(px77(10), py77(0), 30, c77.orange, 2.4))
  parts.push(geo77Line(70, 260, 580, 260, c77.faint, 1.4))
  parts.push(geo77Line(px77(up.a[0]) - 23.5, py77(up.a[1]) - 4.8, 550, 260, c77.green, 2.4))
  parts.push(geo77Line(px77(up.a[0]) - 23.5, py77(-up.a[1]) + 4.8, 550, 260, c77.green, 2.4))
  parts.push(geo77Line(92.4, 197.1, 439.2, 269.4, c77.teal, 1.8, '6 5'))
  parts.push(geo77Line(px77(0), py77(0), px77(0.4), py77(1.9596), c77.ink, 1.8))
  const fx = px77(0.4), fy = py77(1.9596)
  parts.push(geo77RA(fx, fy, -0.2, 0.98, 0.98, 0.2, 12, c77.ink))
  parts.push(geo77Dot(px77(0), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(px77(10), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(550, 260, c77.red, 5))
  parts.push(geo77Dot(px77(up.a[0]), py77(up.a[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.a[0]), py77(-up.a[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.b[0]), py77(up.b[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.b[0]), py77(-up.b[1]), c77.green, 3.6))
  parts.push(geo77Dot(fx, fy, c77.teal, 3.6))
  parts.push(geo77Txt(250, 254, 'd = 10', 11.5, c77.ink))
  parts.push(geo77Txt(94, 188, '2', 12, c77.orange, 'end', '700'))
  parts.push(geo77Txt(520, 318, '√96 = 4√6 ≈ 9.7979590', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(80, 376, 'O₁', 12, c77.ink))
  parts.push(geo77Txt(400, 306, 'O₂', 12, c77.ink))
  parts.push(geo77Txt(556, 250, 'E', 12.5, c77.red, 'start', '700'))
  parts.push(geo77Txt(112, 162, 'C₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(414, 224, 'C₂', 12, c77.ink, 'start'))
  parts.push(geo77Txt(112, 366, 'C₁′', 12, c77.ink, 'end'))
  parts.push(geo77Txt(414, 302, 'C₂′', 12, c77.ink, 'start'))
  parts.push(geo77Txt(120, 196, 'F', 12, c77.teal, 'start', '700'))
  parts.push(geo77Txt(320, 448, 'slide the tangent toward O₂ until it passes through the centre', 11, c77.teal))
  parts.push(geo77Txt(320, 464, 'right triangle O₁FO₂: legs r₁ − r₂ = 2 and √96 = 4√6 ≈ 9.7979590, hypotenuse d = 10', 11, c77.teal))
  return geo77Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the transverse tangents and the √84 helper         */
/* ------------------------------------------------------------------ */
const geo77TransverseFig = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo77Txt(320, 20, 'THE TRANSVERSE COMMON TANGENTS — WITNESS r₁ = 3, r₂ = 1, d = 10', 13, c77.ink, 'middle', '700'))
  const tra = geo77Transverse(3, 1, 10)
  const up = tra.find((t) => t.a[1] > 0)!
  parts.push(geo77Circle(px77(0), py77(0), 90, c77.mid, 2.6))
  parts.push(geo77Circle(px77(10), py77(0), 30, c77.orange, 2.4))
  parts.push(geo77Line(70, 260, 580, 260, c77.faint, 1.4))
  parts.push(geo77Line(114, 167.9, 410, 297.1, c77.green, 2.4))
  parts.push(geo77Line(114, 352.1, 410, 222.9, c77.green, 2.4))
  parts.push(geo77Line(129.7, 142, 422, 269.6, c77.teal, 1.8, '6 5'))
  parts.push(geo77Line(px77(0), py77(0), px77(1.6), py77(3.6661), c77.ink, 1.8))
  const fx = px77(1.6), fy = py77(3.6661)
  parts.push(geo77RA(fx, fy, -0.4, 0.9165, 0.9165, 0.4, 12, c77.ink))
  parts.push(geo77Dot(px77(0), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(px77(10), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(325, 260, c77.red, 5))
  parts.push(geo77Dot(px77(up.a[0]), py77(up.a[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.a[0]), py77(-up.a[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.b[0]), py77(up.b[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.b[0]), py77(-up.b[1]), c77.green, 3.6))
  parts.push(geo77Dot(fx, fy, c77.teal, 3.6))
  parts.push(geo77Txt(250, 254, 'd = 10', 11.5, c77.ink))
  parts.push(geo77Txt(84, 188, '4', 12, c77.orange, 'end', '700'))
  parts.push(geo77Txt(516, 288, '√84 = 2√21 ≈ 9.1651514', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(80, 376, 'O₁', 12, c77.ink))
  parts.push(geo77Txt(400, 306, 'O₂', 12, c77.ink))
  parts.push(geo77Txt(325, 244, 'I', 12.5, c77.red, 'middle', '700'))
  parts.push(geo77Txt(126, 164, 'T₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(420, 312, 'T₂', 12, c77.ink, 'start'))
  parts.push(geo77Txt(130, 366, 'T₁′', 12, c77.ink, 'end'))
  parts.push(geo77Txt(398, 216, 'T₂′', 12, c77.ink, 'start'))
  parts.push(geo77Txt(156, 146, 'F′', 12, c77.teal, 'start', '700'))
  parts.push(geo77Txt(320, 448, 'slide the tangent until it passes through O₂: the helper sits r₁ + r₂ from O₁', 11, c77.teal))
  parts.push(geo77Txt(320, 464, 'right triangle O₁F′O₂: legs r₁ + r₂ = 4 and √84 = 2√21 ≈ 9.1651514, hypotenuse d = 10', 11, c77.teal))
  return geo77Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the external centre E: both direct tangents meet   */
/* ------------------------------------------------------------------ */
const geo77External = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo77Txt(320, 20, 'THE EXTERNAL CENTRE OF SIMILITUDE — BOTH DIRECT TANGENTS PASS THROUGH E', 13, c77.ink, 'middle', '700'))
  const dir = geo77Direct(3, 1, 10)
  const up = dir.find((t) => t.a[1] > 0)!
  parts.push(geo77Circle(px77(0), py77(0), 90, c77.mid, 2.6))
  parts.push(geo77Circle(px77(10), py77(0), 30, c77.orange, 2.4))
  parts.push(geo77Line(70, 260, 600, 260, c77.faint, 1.4))
  parts.push(geo77Line(px77(up.a[0]) - 23.5, py77(up.a[1]) - 4.8, 563.7, 262.8, c77.green, 2.4))
  parts.push(geo77Line(px77(up.a[0]) - 23.5, py77(-up.a[1]) + 4.8, 563.7, 257.2, c77.green, 2.4))
  parts.push(geo77Dot(px77(0), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(px77(10), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(550, 260, c77.red, 5.5))
  parts.push(geo77Dot(px77(up.a[0]), py77(up.a[1]), c77.green, 3.4))
  parts.push(geo77Dot(px77(up.a[0]), py77(-up.a[1]), c77.green, 3.4))
  parts.push(geo77Dot(px77(up.b[0]), py77(up.b[1]), c77.green, 3.4))
  parts.push(geo77Dot(px77(up.b[0]), py77(-up.b[1]), c77.green, 3.4))
  parts.push(geo77Txt(250, 244, 'EO₁ = 15', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(475, 240, 'EO₂ = 5', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(250, 276, 'd = 10', 11.5, c77.ink))
  parts.push(geo77Txt(100, 200, 'r₁ = 3', 11.5, c77.ink))
  parts.push(geo77Txt(400, 252, 'r₂ = 1', 11.5, c77.ink))
  parts.push(geo77Txt(80, 376, 'O₁', 12, c77.ink))
  parts.push(geo77Txt(400, 306, 'O₂', 12, c77.ink))
  parts.push(geo77Txt(556, 250, 'E', 12.5, c77.red, 'start', '700'))
  parts.push(geo77Txt(112, 162, 'C₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(414, 224, 'C₂', 12, c77.ink, 'start'))
  parts.push(geo77Txt(112, 366, 'C₁′', 12, c77.ink, 'end'))
  parts.push(geo77Txt(414, 302, 'C₂′', 12, c77.ink, 'start'))
  parts.push(geo77Txt(320, 448, 'E divides O₁O₂ externally in the ratio of the radii — beyond the smaller circle', 11, c77.teal))
  parts.push(geo77Txt(320, 464, 'EO₁ : EO₂ = 15 : 5 = 3 : 1 = r₁ : r₂, and EO₁ − EO₂ = 15 − 5 = 10 = d', 11, c77.teal))
  return geo77Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the internal centre I: both transverse tangents    */
/* ------------------------------------------------------------------ */
const geo77Internal = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo77Txt(320, 20, 'THE INTERNAL CENTRE OF SIMILITUDE — BOTH TRANSVERSE TANGENTS PASS THROUGH I', 13, c77.ink, 'middle', '700'))
  const tra = geo77Transverse(3, 1, 10)
  const up = tra.find((t) => t.a[1] > 0)!
  parts.push(geo77Circle(px77(0), py77(0), 90, c77.mid, 2.6))
  parts.push(geo77Circle(px77(10), py77(0), 30, c77.orange, 2.4))
  parts.push(geo77Line(70, 260, 580, 260, c77.faint, 1.4))
  parts.push(geo77Line(114, 167.9, 410, 297.1, c77.green, 2.4))
  parts.push(geo77Line(114, 352.1, 410, 222.9, c77.green, 2.4))
  parts.push(geo77Dot(px77(0), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(px77(10), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(325, 260, c77.red, 5.5))
  parts.push(geo77Dot(px77(up.a[0]), py77(up.a[1]), c77.green, 3.4))
  parts.push(geo77Dot(px77(up.a[0]), py77(-up.a[1]), c77.green, 3.4))
  parts.push(geo77Dot(px77(up.b[0]), py77(up.b[1]), c77.green, 3.4))
  parts.push(geo77Dot(px77(up.b[0]), py77(-up.b[1]), c77.green, 3.4))
  parts.push(geo77Txt(212, 240, 'IO₁ = 7.5', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(356, 228, 'IO₂ = 2.5', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(212, 280, 'd = 10', 11.5, c77.ink))
  parts.push(geo77Txt(100, 200, 'r₁ = 3', 11.5, c77.ink))
  parts.push(geo77Txt(400, 252, 'r₂ = 1', 11.5, c77.ink))
  parts.push(geo77Txt(86, 372, 'O₁', 12, c77.ink))
  parts.push(geo77Txt(400, 306, 'O₂', 12, c77.ink))
  parts.push(geo77Txt(325, 244, 'I', 12.5, c77.red, 'middle', '700'))
  parts.push(geo77Txt(126, 164, 'T₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(420, 312, 'T₂', 12, c77.ink, 'start'))
  parts.push(geo77Txt(130, 366, 'T₁′', 12, c77.ink, 'end'))
  parts.push(geo77Txt(398, 216, 'T₂′', 12, c77.ink, 'start'))
  parts.push(geo77Txt(320, 448, 'I divides O₁O₂ internally in the ratio of the radii — between the centres', 11, c77.teal))
  parts.push(geo77Txt(320, 464, 'IO₁ : IO₂ = 7.5 : 2.5 = 3 : 1 = r₁ : r₂, and IO₁ + IO₂ = 7.5 + 2.5 = 10 = d', 11, c77.teal))
  return geo77Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the homothety at E with scale 1/3                  */
/* ------------------------------------------------------------------ */
const geo77Homothety = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo77Txt(320, 20, 'THE HOMOTHETY AT E — SCALE r₂/r₁ = 1/3 MAPS CIRCLE 1 ONTO CIRCLE 2', 13, c77.ink, 'middle', '700'))
  const dir = geo77Direct(3, 1, 10)
  const up = dir.find((t) => t.a[1] > 0)!
  parts.push(geo77Circle(px77(0), py77(0), 90, c77.mid, 2.6))
  parts.push(geo77Circle(px77(10), py77(0), 30, c77.green, 3))
  parts.push(geo77Line(550, 260, 98.4, 167.8, c77.amber, 1.8, '7 5'))
  parts.push(geo77Line(550, 260, 98.4, 352.2, c77.amber, 1.8, '7 5'))
  parts.push(geo77Dot(px77(0), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(px77(10), py77(0), c77.green, 4.5))
  parts.push(geo77Dot(550, 260, c77.red, 5.5))
  parts.push(geo77Dot(px77(up.a[0]), py77(up.a[1]), c77.ink, 3.6))
  parts.push(geo77Dot(px77(up.a[0]), py77(-up.a[1]), c77.ink, 3.6))
  parts.push(geo77Dot(px77(up.b[0]), py77(up.b[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.b[0]), py77(-up.b[1]), c77.green, 3.6))
  parts.push(geo77Txt(478, 230, '×1/3', 12, c77.amber, 'middle', '700'))
  parts.push(geo77Txt(100, 200, 'r₁ = 3', 11.5, c77.ink))
  parts.push(geo77Txt(400, 252, 'r₂ = 1', 11.5, c77.green))
  parts.push(geo77Txt(80, 376, 'O₁', 12, c77.ink))
  parts.push(geo77Txt(416, 318, 'O₂ = image', 11.5, c77.green, 'start', '700'))
  parts.push(geo77Txt(556, 250, 'E', 12.5, c77.red, 'start', '700'))
  parts.push(geo77Txt(112, 162, 'C₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(414, 224, 'C₂', 12, c77.green, 'start'))
  parts.push(geo77Txt(112, 366, 'C₁′', 12, c77.ink, 'end'))
  parts.push(geo77Txt(414, 302, 'C₂′', 12, c77.green, 'start'))
  parts.push(geo77Txt(320, 448, 'every ray from E maps circle 1 onto circle 2; the tangents through E map to themselves', 11, c77.teal))
  parts.push(geo77Txt(320, 464, 'EO₂ = EO₁/3: 5 = 15/3 — the centres, the contact points, every point at scale 1/3', 11, c77.teal))
  return geo77Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the anti-homothety at I with scale −1/3            */
/* ------------------------------------------------------------------ */
const geo77Anti = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo77Txt(320, 20, 'THE ANTI-HOMOTHETY AT I — SCALE −1/3, THE HALF-TURN FOLDED IN', 13, c77.ink, 'middle', '700'))
  const tra = geo77Transverse(3, 1, 10)
  const up = tra.find((t) => t.a[1] > 0)!
  parts.push(geo77Circle(px77(0), py77(0), 90, c77.mid, 2.6))
  parts.push(geo77Circle(px77(10), py77(0), 30, c77.green, 3))
  parts.push(geo77Line(114, 167.9, 406.3, 295.5, c77.amber, 1.8, '7 5'))
  parts.push(geo77Line(114, 352.1, 406.3, 224.5, c77.amber, 1.8, '7 5'))
  parts.push(geo77Dot(px77(0), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(px77(10), py77(0), c77.green, 4.5))
  parts.push(geo77Dot(325, 260, c77.red, 5.5))
  parts.push(geo77Dot(px77(up.a[0]), py77(up.a[1]), c77.ink, 3.6))
  parts.push(geo77Dot(px77(up.a[0]), py77(-up.a[1]), c77.ink, 3.6))
  parts.push(geo77Dot(px77(up.b[0]), py77(up.b[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.b[0]), py77(-up.b[1]), c77.green, 3.6))
  parts.push(geo77Txt(325, 214, '×(−1/3)', 12, c77.amber, 'middle', '700'))
  parts.push(geo77Txt(100, 200, 'r₁ = 3', 11.5, c77.ink))
  parts.push(geo77Txt(400, 252, 'r₂ = 1', 11.5, c77.green))
  parts.push(geo77Txt(86, 372, 'O₁', 12, c77.ink))
  parts.push(geo77Txt(448, 284, 'O₂ = image', 11.5, c77.green, 'start', '700'))
  parts.push(geo77Txt(325, 244, 'I', 12.5, c77.red, 'middle', '700'))
  parts.push(geo77Txt(126, 164, 'T₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(420, 312, 'T₂', 12, c77.green, 'start'))
  parts.push(geo77Txt(130, 366, 'T₁′', 12, c77.ink, 'end'))
  parts.push(geo77Txt(398, 216, 'T₂′', 12, c77.green, 'start'))
  parts.push(geo77Txt(320, 448, 'the scale is NEGATIVE: each ray maps circle 1 onto circle 2 through the half-turn at I', 11, c77.teal))
  parts.push(geo77Txt(320, 464, 'IO₂ = IO₁/3 with direction reversed: 2.5 = 7.5/3 on the far side — the anti-homothety', 11, c77.teal))
  return geo77Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the open belt around both circles                  */
/* ------------------------------------------------------------------ */
const geo77Belt = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo77Txt(320, 20, 'THE OPEN BELT — 2 TANGENT SEGMENTS + 2 WRAP ARCS', 13, c77.ink, 'middle', '700'))
  const dir = geo77Direct(3, 1, 10)
  const up = dir.find((t) => t.a[1] > 0)!
  const aDeg = 78.4630410
  parts.push(geo77Circle(px77(0), py77(0), 90, c77.mid, 2.6))
  parts.push(geo77Circle(px77(10), py77(0), 30, c77.orange, 2.4))
  parts.push(geo77Line(px77(up.a[0]), py77(up.a[1]), px77(up.b[0]), py77(up.b[1]), c77.amber, 3))
  parts.push(geo77Line(px77(up.a[0]), py77(-up.a[1]), px77(up.b[0]), py77(-up.b[1]), c77.amber, 3))
  parts.push(geo77Arc(px77(10), py77(0), 30, (-aDeg * Math.PI) / 180, (aDeg * Math.PI) / 180, c77.amber, 3))
  parts.push(geo77Arc(px77(0), py77(0), 90, (aDeg * Math.PI) / 180, ((360 - aDeg) * Math.PI) / 180, c77.amber, 3))
  parts.push(geo77Dot(px77(0), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(px77(10), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(px77(up.a[0]), py77(up.a[1]), c77.ink, 3.4))
  parts.push(geo77Dot(px77(up.b[0]), py77(up.b[1]), c77.ink, 3.4))
  parts.push(geo77Dot(px77(up.a[0]), py77(-up.a[1]), c77.ink, 3.4))
  parts.push(geo77Dot(px77(up.b[0]), py77(-up.b[1]), c77.ink, 3.4))
  parts.push(geo77Txt(262, 226, '√96 ≈ 9.7980', 11.5, c77.amber, 'middle', '700'))
  parts.push(geo77Txt(262, 310, '√96 ≈ 9.7980', 11.5, c77.amber, 'middle', '700'))
  parts.push(geo77Txt(58, 260, 'wrap 10.6329', 11.5, c77.teal, 'middle', '700'))
  parts.push(geo77Txt(474, 260, 'wrap 2.7389', 11.5, c77.teal, 'middle', '700'))
  parts.push(geo77Txt(100, 200, 'r₁ = 3', 11.5, c77.ink))
  parts.push(geo77Txt(400, 252, 'r₂ = 1', 11.5, c77.ink))
  parts.push(geo77Txt(80, 376, 'O₁', 12, c77.ink))
  parts.push(geo77Txt(400, 306, 'O₂', 12, c77.ink))
  parts.push(geo77Txt(112, 162, 'C₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(414, 224, 'C₂', 12, c77.ink, 'start'))
  parts.push(geo77Txt(112, 366, 'C₁′', 12, c77.ink, 'end'))
  parts.push(geo77Txt(414, 302, 'C₂′', 12, c77.ink, 'start'))
  parts.push(geo77Txt(320, 448, 'open belt ≈ 32.9677202', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(320, 464, '2 × 9.7980 + 10.6329 + 2.7389 = 32.9677; the crossed belt = 34.1888', 11, c77.teal))
  return geo77Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — tangent lengths from E (the 7.3 law, twice)        */
/* ------------------------------------------------------------------ */
const geo77TanFromE = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo77Txt(320, 20, 'TANGENT LENGTHS FROM E — THE 7.3 LAW ACROSS TWO CIRCLES', 13, c77.ink, 'middle', '700'))
  const dir = geo77Direct(3, 1, 10)
  const up = dir.find((t) => t.a[1] > 0)!
  parts.push(geo77Circle(px77(0), py77(0), 90, c77.mid, 2.6))
  parts.push(geo77Circle(px77(10), py77(0), 30, c77.orange, 2.4))
  parts.push(geo77Line(94.5, 167, 550, 260, c77.faint, 1.6))
  parts.push(geo77Line(94.5, 353, 550, 260, c77.faint, 1.6))
  parts.push(geo77Line(550, 260, px77(up.a[0]), py77(up.a[1]), c77.green, 3.4))
  parts.push(geo77Line(550, 260, px77(up.a[0]), py77(-up.a[1]), c77.green, 3.4))
  parts.push(geo77Dot(px77(0), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(px77(10), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(550, 260, c77.red, 5.5))
  parts.push(geo77Dot(px77(up.a[0]), py77(up.a[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.a[0]), py77(-up.a[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.b[0]), py77(up.b[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.b[0]), py77(-up.b[1]), c77.green, 3.6))
  parts.push(geo77Txt(262, 150, '|EC₁| = 6√6 ≈ 14.6969385', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(486, 322, '|EC₂| = 2√6 ≈ 4.8989795', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(86, 282, 'O₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(400, 244, 'O₂', 12, c77.ink))
  parts.push(geo77Txt(556, 250, 'E', 12.5, c77.red, 'start', '700'))
  parts.push(geo77Txt(112, 162, 'C₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(414, 224, 'C₂', 12, c77.ink, 'start'))
  parts.push(geo77Txt(112, 366, 'C₁′', 12, c77.ink, 'end'))
  parts.push(geo77Txt(414, 302, 'C₂′', 12, c77.ink, 'start'))
  parts.push(geo77Txt(320, 448, 'from E the two tangents to EACH circle are equal — the 7.3 two-tangent law, applied twice', 11, c77.teal))
  parts.push(geo77Txt(320, 464, 'and the two lengths compare as the radii do: 6√6 : 2√6 = 3 : 1 = r₁ : r₂', 11, c77.teal))
  return geo77Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the census drill (r1=5, r2=2, d=9) solved      */
/* ------------------------------------------------------------------ */
const geo77SolCensus = (aria: string): string => {
  const parts: string[] = []
  const u = 20, o1x = 150, o2x = 330, oy = 150
  parts.push(geo77Txt(320, 20, 'DRILL — r₁ = 5, r₂ = 2, d = 9: FOUR COMMON TANGENTS', 13, c77.ink, 'middle', '700'))
  parts.push(geo77Circle(o1x, oy, 100, c77.mid, 2.4))
  parts.push(geo77Circle(o2x, oy, 40, c77.orange, 2.2))
  parts.push(geo77Line(30, oy, 470, oy, c77.faint, 1.3, '2 5'))
  const tang = geo77Tangents(5, 2, 9)
  for (const t of tang) {
    const ax = o1x + t.a[0] * u, ay = oy - t.a[1] * u
    const bx = o1x + t.b[0] * u, by = oy - t.b[1] * u
    const L = Math.hypot(bx - ax, by - ay), e = 0.16
    const ux = (bx - ax) / L, uy = (by - ay) / L
    parts.push(geo77Line(ax - e * L * ux, ay - e * L * uy, bx + e * L * ux, by + e * L * uy, c77.green, 2))
    parts.push(geo77Dot(ax, ay, c77.green, 3))
    parts.push(geo77Dot(bx, by, c77.green, 3))
  }
  parts.push(geo77Dot(o1x, oy, c77.ink, 4))
  parts.push(geo77Dot(o2x, oy, c77.ink, 4))
  parts.push(geo77Txt(320, 286, 'd = 9 is beyond r₁ + r₂ = 7, so the circles are disjoint: FOUR common tangents', 11, c77.teal))
  parts.push(geo77Txt(144, 268, 'O₁', 12, c77.ink))
  parts.push(geo77Txt(330, 176, 'O₂', 12, c77.ink))
  parts.push(geo77Txt(174, 44, 'D₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(352, 106, 'D₂', 12, c77.ink, 'start'))
  parts.push(geo77Txt(180, 270, 'D₁′', 12, c77.ink, 'end'))
  parts.push(geo77Txt(354, 204, 'D₂′', 12, c77.ink, 'start'))
  parts.push(geo77Txt(240, 92, 'N₁', 12, c77.ink, 'start'))
  parts.push(geo77Txt(282, 192, 'N₂', 12, c77.ink, 'end'))
  parts.push(geo77Txt(240, 220, 'N₁′', 12, c77.ink, 'start'))
  parts.push(geo77Txt(282, 116, 'N₂′', 12, c77.ink, 'end'))
  return geo77Svg(640, 300, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the √96 shift triangle built on the witness    */
/* ------------------------------------------------------------------ */
const geo77SolDirect = (aria: string): string => {
  const parts: string[] = []
  const oy = 240
  parts.push(geo77Txt(320, 20, 'DRILL — THE DIRECT SEGMENT BUILT: √96 = 4√6 ≈ 9.7979590', 13, c77.ink, 'middle', '700'))
  const dir = geo77Direct(3, 1, 10)
  const up = dir.find((t) => t.a[1] > 0)!
  parts.push(geo77Circle(px77(0), oy, 90, c77.faint, 1.6, c77.paper, 0.6, '5 4'))
  parts.push(geo77Circle(px77(10), oy, 30, c77.faint, 1.6, c77.paper, 0.6, '5 4'))
  parts.push(geo77Line(70, oy, 580, oy, c77.faint, 1.4))
  parts.push(geo77Line(px77(up.a[0]) - 23.5, oy - 88.2 - 4.8, 550, oy, c77.green, 2.2))
  parts.push(geo77Line(92.4, 177.1, 439.2, 249.4, c77.teal, 1.8, '6 5'))
  parts.push(geo77Line(px77(0), oy, px77(0.4), oy - 58.8, c77.ink, 1.8))
  const fx = px77(0.4), fy = oy - 58.8
  parts.push(geo77RA(fx, fy, -0.2, 0.98, 0.98, 0.2, 12, c77.ink))
  parts.push(geo77Dot(px77(0), oy, c77.ink, 4.5))
  parts.push(geo77Dot(px77(10), oy, c77.ink, 4.5))
  parts.push(geo77Dot(fx, fy, c77.teal, 3.6))
  parts.push(geo77Dot(550, oy, c77.red, 5))
  parts.push(geo77Txt(250, 234, 'd = 10', 11.5, c77.ink))
  parts.push(geo77Txt(94, 168, '2', 12, c77.orange, 'end', '700'))
  parts.push(geo77Txt(500, 290, '√96 = 4√6 ≈ 9.7979590', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(86, 262, 'O₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(400, 286, 'O₂', 12, c77.ink))
  parts.push(geo77Txt(112, 142, 'C₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(122, 158, 'F', 12, c77.teal, 'start', '700'))
  parts.push(geo77Txt(556, 230, 'E', 12.5, c77.red, 'start', '700'))
  parts.push(geo77Txt(320, 400, 'the shift: slide the tangent toward O₂ until it passes through the centre', 11, c77.teal))
  parts.push(geo77Txt(320, 416, 'legs 2 and √96: 2² + 96 = 10² — Pythagoras is the whole proof', 11, c77.teal))
  return geo77Svg(640, 430, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — E and I located on the line of centres         */
/* ------------------------------------------------------------------ */
const geo77SolDivision = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo77Txt(320, 20, 'DRILL — BOTH SIMILITUDE CENTRES ON THE LINE OF CENTRES (TO SCALE)', 13, c77.ink, 'middle', '700'))
  parts.push(geo77Circle(px77(0), 150, 90, c77.faint, 1.6, c77.paper, 0.6, '5 4'))
  parts.push(geo77Circle(px77(10), 150, 30, c77.faint, 1.6, c77.paper, 0.6, '5 4'))
  parts.push(geo77Line(70, 150, 600, 150, c77.faint, 1.4))
  parts.push(geo77Dot(px77(0), 150, c77.ink, 4.5))
  parts.push(geo77Dot(px77(10), 150, c77.ink, 4.5))
  parts.push(geo77Dot(550, 150, c77.red, 5.5))
  parts.push(geo77Dot(325, 150, c77.red, 5.5))
  parts.push(geo77Txt(310, 136, 'EO₁ = 15', 11, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(475, 136, 'EO₂ = 5', 11, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(207, 268, 'IO₁ = 7.5', 11, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(385, 268, 'IO₂ = 2.5', 11, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(100, 258, 'O₁', 12, c77.ink))
  parts.push(geo77Txt(400, 196, 'O₂', 12, c77.ink))
  parts.push(geo77Txt(556, 136, 'E', 12.5, c77.red, 'start', '700'))
  parts.push(geo77Txt(315, 172, 'I', 12.5, c77.red, 'middle', '700'))
  parts.push(geo77Txt(320, 286, 'E: external division 3 : 1 — EO₁ = 15, EO₂ = 5 (difference 10)', 11, c77.teal))
  parts.push(geo77Txt(320, 302, 'I: internal division 3 : 1 — IO₁ = 7.5, IO₂ = 2.5 (sum 10)', 11, c77.teal))
  return geo77Svg(640, 320, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the open belt assembled and summed             */
/* ------------------------------------------------------------------ */
const geo77SolBelt = (aria: string): string => {
  const parts: string[] = []
  const oy = 240
  parts.push(geo77Txt(320, 20, 'DRILL — THE OPEN BELT, ASSEMBLED AND SUMMED', 13, c77.ink, 'middle', '700'))
  const dir = geo77Direct(3, 1, 10)
  const up = dir.find((t) => t.a[1] > 0)!
  const aDeg = 78.4630410
  parts.push(geo77Circle(px77(0), oy, 90, c77.mid, 2.4))
  parts.push(geo77Circle(px77(10), oy, 30, c77.orange, 2.2))
  parts.push(geo77Line(px77(up.a[0]), oy - 88.2, px77(up.b[0]), oy - 29.4, c77.amber, 3))
  parts.push(geo77Line(px77(up.a[0]), oy + 88.2, px77(up.b[0]), oy + 29.4, c77.amber, 3))
  parts.push(geo77Arc(px77(10), oy, 30, (-aDeg * Math.PI) / 180, (aDeg * Math.PI) / 180, c77.amber, 3))
  parts.push(geo77Arc(px77(0), oy, 90, (aDeg * Math.PI) / 180, ((360 - aDeg) * Math.PI) / 180, c77.amber, 3))
  parts.push(geo77Dot(px77(0), oy, c77.ink, 4))
  parts.push(geo77Dot(px77(10), oy, c77.ink, 4))
  parts.push(geo77Txt(262, 206, '√96 ≈ 9.7980', 11.5, c77.amber, 'middle', '700'))
  parts.push(geo77Txt(262, 290, '√96 ≈ 9.7980', 11.5, c77.amber, 'middle', '700'))
  parts.push(geo77Txt(58, 240, 'wrap 10.6329', 11.5, c77.teal, 'middle', '700'))
  parts.push(geo77Txt(474, 240, 'wrap 2.7389', 11.5, c77.teal, 'middle', '700'))
  parts.push(geo77Txt(86, 262, 'O₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(400, 286, 'O₂', 12, c77.ink))
  parts.push(geo77Txt(320, 396, '2 × 9.7979590 + 10.6329255 + 2.7388768 = 32.9677202', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(320, 412, 'the crossed belt: 2 × 9.1651514 + 4 × 3.9646263 = 34.1888082', 11, c77.teal))
  return geo77Svg(640, 430, aria, parts)
}

/* ------------------------------------------------------------------ */
/* lesson object                                                       */
/* ------------------------------------------------------------------ */
export const lessonGeo707: Lesson = {
  id: 'geo-common-tangents-and-centres-of-similitude',
  number: '7.7',
  title: 'Common Tangents and Centres of Similitude',
  concepts: ['common tangent', 'direct common tangent', 'transverse common tangent', 'centre of similitude', 'homothety', 'belt problem', 'touching circles'],
  objectives: [
    'Count the common tangents of two circles from their relative position: the census 4/3/2/1/0 as d falls from beyond r₁ + r₂ to under |r₁ − r₂|',
    'Compute both tangent segments from Pythagoras: √(d² − (r₁−r₂)²) for the direct pair and √(d² − (r₁+r₂)²) for the transverse pair, via the shift trick',
    'Locate the external and internal centres of similitude by dividing the line of centres externally and internally in the ratio r₁ : r₂',
    'Read the tangent family as a homothety: scale r₂/r₁ at E, scale −r₂/r₁ at I, and use the equal tangent lengths from either centre',
    'Assemble belt lengths from tangent segments plus wrap arcs, and re-read eclipses and transits as similitude configurations',
  ],
  prerequisites: ['geo-tangents-and-the-alternate-segment-theorem', 'geo-dilations-scale-factors-and-similarity-re-read'],
  sources: ['geo-ncert9-circles-ground-135', 'geo-drive-m1-triangles-ground-135', 'geo-circle-canon-135'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. the census                                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Two circles, one question: the common-tangent census' },
    {
      kind: 'para',
      text: 'One circle and one line: that was the business of Lesson 7.3, where a tangent kissed a circle once and taught us the $90^\\circ$ contact law. Two circles and a shared line is a richer affair, because now the line must satisfy TWO tangency demands at once — distance $r_1$ from the first centre, distance $r_2$ from the second — and the two demands can agree with each other in more ways than one. A common tangent of two circles is a straight line tangent to both. Draw two coins on the table and hold a ruler against both at once: the ruler can rest on top of both coins, wedged between them, or fail entirely — and which of those happens is decided by exactly one number, the gap between the centres measured against the two radii.',
    },
    {
      kind: 'para',
      text: 'Fix vocabulary before counting. A direct common tangent (also called an external common tangent) leaves both circles on the SAME side of the line — the ruler resting on top of both coins. A transverse common tangent (also called an internal common tangent) has the circles on OPPOSITE sides — the ruler wedged between the coins, touching each from a different side. The names are worth memorising through their geometry: direct tangents do not cross the segment joining the centres, while transverse tangents must cross it, because a line with the two centres on opposite sides has no choice. Every count in the census below is a count of direct plus transverse lines, and every one of them will be earned rather than asserted.',
    },
    {
      kind: 'para',
      text: 'The census itself is a short ladder, and it hangs on a single comparison: the centre distance $d$ against the sum $r_1 + r_2$ and the difference $|r_1 - r_2|$. If the circles are far apart ($d > r_1 + r_2$) a ruler can ride over both and wedge between them: four common tangents, two of each kind. If the circles touch externally ($d = r_1 + r_2$) the two transverse tangents merge into the single tangent at the shared point: three. If they overlap ($|r_1 - r_2| < d < r_1 + r_2$) no line can wedge between them, but both can still be ridden from one side: two, both direct. If they touch internally ($d = |r_1 - r_2|$) only the tangent at the shared point survives: one. And if one circle sits strictly inside the other ($d < |r_1 - r_2|$) no line can touch the inner circle without crossing the outer: zero. Figure F1 walks one witness family through all five positions so you can watch the count fall 4, 3, 2, 1, 0.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the common-tangent census. One family (r₁ = 3, r₂ = 1.5) slides through the five positions: disjoint d = 10 gives four tangents (two direct, two transverse); external touch d = 4.5 gives three; intersecting d = 3.5 gives two; internal touch d = 1.5 gives one; nested d = 1 gives none. Every drawn line is tangent to both circles at its contact points.',
      svg: geo77Census('Five panels showing the same two circles in the five relative positions: disjoint with four common tangents, externally touching with three, intersecting with two, internally touching with one, and one circle nested inside the other with none.'),
    },
    {
      kind: 'para',
      text: 'The witness pair for the whole lesson is fixed now so that every later number lands on the same drawing: circle 1 with radius $r_1 = 3$ centred at $O_1$, circle 2 with radius $r_2 = 1$ centred at $O_2$, and the centres $d = 10$ apart. Since $10 > 3 + 1 = 4$, the witness is comfortably disjoint and owns all four tangents — the roomiest seat in the census, which is why it is the one we draw. The working theme of the lesson: every quantity attached to this pair (tangent segment lengths, the two similitude centres, the homothety scales, belt lengths) is computed from exactly three numbers $3$, $1$, $10$, and every such computation below is machine-verified before the prose is allowed to print it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Common tangent, and the census in one box',
      text: 'A common tangent of two circles is a line tangent to both. Direct (external) common tangents keep both centres on the same side; transverse (internal) common tangents put the centres on opposite sides, so they cross the line of centres. The count depends only on the position: $d > r_1 + r_2$ gives four (2 direct + 2 transverse); $d = r_1 + r_2$ gives three; $|r_1 - r_2| < d < r_1 + r_2$ gives two; $d = |r_1 - r_2|$ gives one; $d < |r_1 - r_2|$ gives zero. The reasons chain: a transverse line needs the gap between the circles to exist ($d \\geq r_1 + r_2$ puts the discs in the way), and a direct line needs neither disc to swallow the other ($d \\geq |r_1 - r_2|$).',
    },
    {
      kind: 'para',
      text: 'Why should the ladder be trusted at its joints? Because each rung is a continuity claim you can feel in Figure F1. Slide the right-hand circle leftward and the two transverse tangents tilt steeper and steeper; at the moment of external contact they coincide — two lines become one, which is why the count drops by exactly one there and why the merged line stands at right angles to the line of centres. Keep sliding: inside the overlap the wedge region between the discs closes entirely and both transverse lines vanish together. Slide further and each direct tangent, which has been flattening toward the line of centres, flattens onto it at the internal touch and disappears. The census is not five unrelated facts; it is one sliding family photographed five times.',
    },
    {
      kind: 'table',
      caption: 'The tangent-count census — every row verified by exact enumeration of the tangent lines (engine check E02)',
      head: ['Position', 'Condition on d', 'Tangents', 'Breakdown', 'Witness row (r₁ = 3, r₂ = 1)'],
      rows: [
        ['disjoint', 'd > r₁ + r₂', 'four', '2 direct + 2 transverse', 'd = 10 beyond 4: four'],
        ['external touch', 'd = r₁ + r₂', 'three', '2 direct + 1 at the touch point', 'd = 4: three'],
        ['intersecting', '|r₁ − r₂| < d < r₁ + r₂', 'two', '2 direct only', 'd = 3 (between 2 and 4): two'],
        ['internal touch', 'd = |r₁ − r₂|', 'one', '1 at the touch point', 'd = 2: one'],
        ['nested', 'd < |r₁ − r₂|', 'zero', 'no common tangent exists', 'd = 1 (under 2): zero'],
      ],
    },
    {
      kind: 'para',
      text: 'The census also survives an algebraic interrogation, and the interrogation is worth watching once because it generalises. Write a line as $n \\cdot X = c$ with $n$ a unit vector: tangency to circle 1 demands $|c| = r_1$, tangency to circle 2 demands $|n \\cdot O_2 - c| = r_2$, and since $n \\cdot O_2$ telescopes to $d$ times one component of $n$, the whole system collapses to a handful of linear equations in the components of $n$. Solving them and discarding duplicates (a line and its negative describe the same line) yields exactly the census counts — four candidates survive for the disjoint witness, and the surviving lines can then each be verified at their contact points: unit normal, distance 3 from $O_1$, distance 1 from $O_2$, right angles at both feet. The lesson’s verification engine ran exactly this audit, which is why the census table can be printed without an asterisk: every row is a theorem with a certificate, not a memory item with a hope.',
    },
    {
      kind: 'para',
      text: 'Read the third row’s condition carefully, because it is written with the difference $|r_1 - r_2|$ and that absolute value is load-bearing: when circle 2 is the larger one the roles of the radii swap, and the condition survives only because of the bars. The census answers the first question any exam asks about two circles — how many common tangents? — in one comparison, before any length is computed. The next two sections compute those lengths; the two after that find where the tangents MEET, which is where the lesson turns from counting to structure.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the direct tangents                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The direct common tangents and the shift trick' },
    {
      kind: 'para',
      text: 'How long is the piece of a common tangent between its two contact points? For the direct pair there is a one-move proof that turns the question into Pythagoras, and the move is a parallel slide. Take the upper direct tangent of the witness pair, touching circle 1 at $C_1$ and circle 2 at $C_2$, and slide the whole line TOWARD the centres (perpendicularly to itself) until it passes through $O_2$, the centre of the smaller circle. The slide moves the line by exactly $r_2$, because the line started at distance $r_2$ from $O_2$ and ends up passing through it. The radii being equal-tilted, the slid line now sits at distance $r_1 - r_2$ from $O_1$ — the two original distances $r_1$ and $r_2$ were measured on the same side, and sliding toward the centres subtracts. Figure F2 draws the slid line dashed and names the foot of the perpendicular from $O_1$ as $F$.',
    },
    {
      kind: 'figure',
      caption: 'Figure F2 — the direct tangents of the witness pair, with the shift trick made visible. Sliding the upper tangent toward O₂ until it passes through the centre leaves it at distance r₁ − r₂ = 2 from O₁: the right triangle O₁FO₂ has legs r₁ − r₂ = 2 and √96 = 4√6 ≈ 9.7979590 under hypotenuse d = 10. The direct tangents meet at E = (15, 0), beyond the smaller circle.',
      svg: geo77DirectFig('The witness pair r1 = 3 and r2 = 1 with centres ten apart: both green direct common tangents drawn meeting at the red point E, and a dashed helper line through O2 cutting the radius at F to form the right triangle with legs 2 and the square root of 96.'),
    },
    {
      kind: 'para',
      text: 'Now read the triangle $O_1 F O_2$ in Figure F2. The angle at $F$ is right (the slid line is perpendicular to the dropped perpendicular), the hypotenuse is the centre distance $|O_1 O_2| = d = 10$, and the short leg is $|O_1 F| = r_1 - r_2 = 2$. The remaining leg — the piece of the slid line from $F$ to $O_2$ — is therefore $\\sqrt{d^2 - (r_1 - r_2)^2}$, and here $\\sqrt{100 - 4} = \\sqrt{96} = 4\\sqrt{6} \\approx 9.7979590$. But the slid line is PARALLEL to the original tangent, and parallel lines cut any transversal in proportional pieces; sliding the line by $r_2$ along the perpendicular direction does not change the length of the segment cut off between the two perpendicular feet, because $O_1 C_1$ and $O_2 C_2$ (both perpendicular to the tangent) remain the perpendicular feet after the slide. So the tangent segment $|C_1 C_2|$ equals $|F O_2|$: the direct common tangent segment of the witness pair is $\\sqrt{96} = 4\\sqrt{6} \\approx 9.7979590$.',
    },
    {
      kind: 'derivation',
      title: 'The direct common tangent segment, proved by the shift trick',
      statement: 'Claim: for two circles of radii $r_1$, $r_2$ with centres $d$ apart ($d > |r_1 - r_2|$), each direct common tangent cuts a segment of length $\\sqrt{d^2 - (r_1 - r_2)^2}$ between its contact points. On the witness pair this reads $\\sqrt{100 - 4} = \\sqrt{96} = 4\\sqrt{6} \\approx 9.7979590$.',
      steps: [
        {
          label: 'Slide the tangent',
          formula: 'd(C_1\\text{-line},\\ O_2) = r_2 \\quad\\Longrightarrow\\quad \\text{slide by } r_2 \\text{ toward the centres}',
          explanation: 'The line starts at distance $r_2$ from $O_2$; sliding it perpendicularly to itself until it passes through $O_2$ uses up exactly that distance. Because both circles were on the same side (direct tangent), the slid line now stands at distance $r_1 - r_2$ from $O_1$.',
        },
        {
          label: 'Name the right triangle',
          formula: 'O_1F = r_1 - r_2,\\quad \\angle O_1FO_2 = 90^\\circ,\\quad O_1O_2 = d',
          explanation: 'The slid line passes through $O_2$, and $F$ is the foot of the perpendicular from $O_1$: the triangle $O_1FO_2$ is right-angled at $F$ with known hypotenuse and one leg.',
        },
        {
          label: 'Apply Pythagoras',
          formula: 'FO_2 = \\sqrt{d^2 - (r_1 - r_2)^2}',
          explanation: 'On the witness pair: $\\sqrt{10^2 - 2^2} = \\sqrt{96} = 4\\sqrt{6} \\approx 9.7979590$. The slide did not move the feet: $O_1C_1$ and $O_2C_2$ are the SAME perpendiculars as $O_1F$ and $O_2$’s zero-length drop, so $C_1C_2$ and $FO_2$ are matching segments of parallel lines between the same two perpendiculars — equal.',
        },
        {
          label: 'Keep the certificate',
          formula: 'C_1C_2 = \\sqrt{d^2 - (r_1-r_2)^2} = \\sqrt{96} = 4\\sqrt{6} \\approx 9.7979590',
          explanation: 'The engine drew the upper tangent from its computed contact points $C_1 = (0.6, 2.9393877)$ and $C_2 = (10.2, 0.9797959)$ and measured $|C_1C_2| = 9.7979590$: formula and figure agree to all printed digits, and the radii meet the tangent at right angles at both contacts (dot products 0).',
        },
      ],
      result: 'Direct common tangent segment $= \\sqrt{d^2 - (r_1 - r_2)^2}$; on the witness $\\sqrt{96} = 4\\sqrt{6} \\approx 9.7979590$, earned from one slide and one right triangle.',
    },
    {
      kind: 'para',
      text: 'It is worth pausing on how the figure earns trust, because the discipline generalises to every drawing in this lesson. Figure F2 is not an artist’s impression of a shift triangle: the contact points are computed from the tangent conditions ($C_1 = (0.6, 2.9393877)$ on circle 1, $C_2 = (10.2, 0.9797959)$ on circle 2), the dashed helper is the true slid line through $O_2$, and the right-angle mark at $F$ sits where the dot products actually vanish. Measure the figure and you recover the mathematics: the contact segment spans $9.7979590$ units of the thirty-to-the-unit scale, the short leg measures exactly $2$, and the two green tangents converge at the red point labelled $E$. A reader with a ruler can audit the prose against the drawing — which is precisely the standard every figure below will be held to.',
    },
    {
      kind: 'para',
      text: 'Two by-products of the derivation are worth pocketing. First, the tangent’s TILT: the slid triangle shows the direct tangents make angle $\\arcsin\\bigl(\\tfrac{r_1 - r_2}{d}\\bigr)$ with the line of centres — for the witness, $\\arcsin(0.2) = 11.5369590^\\circ$, so the two direct tangents meet at twice that, $23.0739181^\\circ$, whenever they meet at a finite point (equal radii make the angle zero: the tangents run parallel, and the meeting point sails off to infinity). Second, the contact radius: since the contact radius is perpendicular to the tangent, it makes $90^\\circ - 11.5369590^\\circ = 78.4630410^\\circ$ with the line of centres — which is why the drawn contact point $C_1$ sits at $(0.6, 2.9393877)$, nearly on top of circle 1. Both facts get reused the moment we ask where the direct tangents meet, which is the business of Section 4.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two classic slips on the direct segment',
      text: 'FIRST, subtracting in the wrong place: the direct segment uses the DIFFERENCE $(r_1 - r_2)^2$ and the transverse uses the SUM $(r_1 + r_2)^2$ — mixing them turns the witness pair’s $4\\sqrt{6} \\approx 9.7979590$ into $2\\sqrt{21} \\approx 9.1651514$ and costs the method mark even though the arithmetic inside is flawless. The audit: the direct segment is always the LONGER of the two (subtracting less under the square root), so if your “direct” comes out shorter than your “transverse”, swap them. SECOND, forgetting the census before the formula: $\\sqrt{d^2 - (r_1 - r_2)^2}$ is real only when $d \\geq |r_1 - r_2|$, and $\\sqrt{d^2 - (r_1+r_2)^2}$ only when $d \\geq r_1 + r_2$ — the formulas do not merely fail outside those ranges, the tangents themselves cease to exist, which is exactly the census of Section 1 read algebraically.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the transverse tangents                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The transverse common tangents: threading between the circles' },
    {
      kind: 'para',
      text: 'The transverse pair repeats the shift trick with one honest change of sign, and the change is the whole story. A transverse tangent keeps the two centres on OPPOSITE sides, so when we slide it (again perpendicularly to itself) until it passes through $O_2$, the slid line moves AWAY from $O_1$ by $r_2$ instead of toward: the distance from $O_1$ grows from $r_1$ to $r_1 + r_2$. The right triangle therefore has short leg $r_1 + r_2$ rather than $r_1 - r_2$, hypotenuse $d$ as before, and the tangent segment — equal to the third leg by the same parallel-lines argument as before — is $\\sqrt{d^2 - (r_1 + r_2)^2}$. On the witness pair: $\\sqrt{100 - 16} = \\sqrt{84} = 2\\sqrt{21} \\approx 9.1651514$, slightly shorter than the direct $4\\sqrt{6} \\approx 9.7979590$ because the leg under the square root grew from 4 to 16. Figure F3 draws the pair, the dashed helper through $O_2$, and the helper triangle with legs $4$ and $\\sqrt{84}$.',
    },
    {
      kind: 'figure',
      caption: 'Figure F3 — the transverse tangents of the witness pair. Both green tangents cross the line of centres, meeting it at I = (7.5, 0) between the circles; each upper contact pairs with a lower contact on the other circle. The dashed helper sits at distance r₁ + r₂ = 4 from O₁: the right triangle O₁F′O₂ has legs r₁ + r₂ = 4 and √84 = 2√21 ≈ 9.1651514 under hypotenuse d = 10.',
      svg: geo77TransverseFig('The witness pair r1 = 3 and r2 = 1 with centres ten apart: both green transverse common tangents crossing the centre line at the red point I, and a dashed helper line through O2 forming the right triangle with legs 4 and the square root of 84.'),
    },
    {
      kind: 'para',
      text: 'The crossing is not an accident of the drawing — it is the definition finally cashed. A transverse tangent has $O_1$ and $O_2$ on opposite sides, so the segment $O_1 O_2$ must pierce the line somewhere; the engine computed the piercing point for the upper tangent and found $x = 7.5$, exactly the internal centre of similitude that Section 5 will name $I$. The tilt also steepens, exactly as the algebra predicts: $\\arcsin\\bigl(\\tfrac{r_1 + r_2}{d}\\bigr) = \\arcsin(0.4) = 23.5781785^\\circ$, so the two transverse tangents meet at $I$ under $47.1563570^\\circ$ — a visibly wider cone than the direct pair’s $23.0739181^\\circ$, because threading between the circles is a tighter manoeuvre than riding over them. The contact radius follows the same rule as ever: $90^\\circ - 23.5781785^\\circ = 66.4218215^\\circ$ from the line of centres, which is why the upper transverse contact $T_1 = (1.2, 2.7495454)$ sits lower on circle 1 than the direct contact did.',
    },
    {
      kind: 'derivation',
      title: 'The transverse common tangent segment, by the same shift',
      statement: 'Claim: for two circles of radii $r_1$, $r_2$ with centres $d$ apart ($d \\geq r_1 + r_2$), each transverse common tangent cuts a segment of length $\\sqrt{d^2 - (r_1 + r_2)^2}$ between its contact points. On the witness pair: $\\sqrt{100 - 16} = \\sqrt{84} = 2\\sqrt{21} \\approx 9.1651514$.',
      steps: [
        {
          label: 'Slide, watching the sign',
          formula: '\\text{slide by } r_2 \\text{ until through } O_2 \\quad\\Longrightarrow\\quad d(\\text{slid line},\\ O_1) = r_1 + r_2',
          explanation: 'Opposite sides means the slide toward $O_2$ carries the line FURTHER from $O_1$: the distances add instead of subtracting. This single sign is the entire difference from the direct case.',
        },
        {
          label: 'The right triangle',
          formula: 'O_1F = r_1 + r_2,\\quad \\angle O_1FO_2 = 90^\\circ,\\quad O_1O_2 = d',
          explanation: 'On the witness pair the helper foot is $F = (1.6, 3.6660605)$: the leg $|O_1F| = 4$ sticks out beyond circle 1 (radius 3), which is why the drawn helper triangle clears the disc instead of cutting it as the direct helper did.',
        },
        {
          label: 'Pythagoras, then transfer',
          formula: 'C_1C_2 = FO_2 = \\sqrt{d^2 - (r_1 + r_2)^2} = \\sqrt{84} = 2\\sqrt{21} \\approx 9.1651514',
          explanation: 'The feet argument runs verbatim: contact radii stay perpendicular through the slide, so the contact segment equals the helper leg. The engine measured $|C_1C_2| = 9.1651514$ off the drawn contacts $T_1 = (1.2, 2.7495454)$ and $T_2 = (9.6, -0.9165151)$ — agreement to all printed digits.',
        },
        {
          label: 'Why shorter, in one sentence',
          explanation: 'Subtracting a bigger square leaves less under the root: the transverse pair pays for threading between the circles, and the census is consistent — at $d = r_1 + r_2$ the payment is total and the segment vanishes, merging the pair into the single touch tangent.',
        },
      ],
      result: 'Transverse common tangent segment $= \\sqrt{d^2 - (r_1 + r_2)^2}$; on the witness $\\sqrt{84} = 2\\sqrt{21} \\approx 9.1651514$, the shorter thread.',
    },
    {
      kind: 'para',
      text: 'The crossing point $x = 7.5$ can be earned a second way, and the agreement is the kind of check this book trades in. The tangent line tilts at $23.5781785^\\circ$ to the centre line and passes through the contact point $T_1 = (1.2, 2.7495454)$; descending at that slope, it drops the $2.7495454$ vertical units after exactly $2.7495454/\\tan(23.5781785^\\circ) = 6.3$ horizontal units, landing at $1.2 + 6.3 = 7.5$. The same number falls out of the division formula of Section 5 before that section is even written: $\\tfrac{d\\,r_1}{r_1 + r_2} = \\tfrac{30}{4} = 7.5$. Geometry (where the line pierces the axis) and algebra (where the ratio puts the centre) agree to the digit — and the lower tangent, by mirror symmetry, pierces at the identical point, which is why the two transverse tangents form a cone with apex at $I$ rather than two unrelated crossing lines.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — count, then compute: the family (4, 1, 7)',
      steps: [
        'The circles: $r_1 = 4$, $r_2 = 1$, centres $d = 7$ apart. Census first: is $7$ beyond $r_1 + r_2 = 5$? Yes — disjoint, so FOUR common tangents, two of each kind.',
        'Direct segment: $\\sqrt{d^2 - (r_1 - r_2)^2} = \\sqrt{49 - 9} = \\sqrt{40} = 2\\sqrt{10} \\approx 6.3245553$.',
        'Transverse segment: $\\sqrt{d^2 - (r_1 + r_2)^2} = \\sqrt{49 - 16} = \\sqrt{33}$? No — careful: $r_1 + r_2 = 5$, so $\\sqrt{49 - 25} = \\sqrt{24} = 2\\sqrt{6} \\approx 4.8989795$ (the engine flagged exactly this slip in drafting: $49 - 16$ would belong to a different pair).',
        'Sanity: direct $6.3245553$ exceeds transverse $4.8989795$, as it must; both are positive because $7$ clears both $|r_1 - r_2| = 3$ and $r_1 + r_2 = 5$.',
        'Hence four tangents, with segments $2\\sqrt{10} \\approx 6.3245553$ and $2\\sqrt{6} \\approx 4.8989795$ — census, formula, audit, in that order.',
      ],
      answer: 'four common tangents; direct $2\\sqrt{10} \\approx 6.3245553$, transverse $2\\sqrt{6} \\approx 4.8989795$',
    },

    /* -------------------------------------------------------------- */
    /* 4. the external centre                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The external centre of similitude: where the direct tangents meet' },
    {
      kind: 'para',
      text: 'Extend the two direct tangents of the witness pair to the right and they meet — Figure F4 shows the meeting point at $(15, 0)$, on the line of centres, beyond the smaller circle. This point deserves a name and a title: it is the external centre of similitude $E$, and its title is earned by a ratio. Measure from $E$: the distance to $O_1$ is $15$, to $O_2$ is $5$, and $15 : 5 = 3 : 1 = r_1 : r_2$. The external centre divides the line of centres EXTERNALLY in the ratio of the radii — externally meaning $E$ sits outside the segment $O_1O_2$, on the side of the smaller circle, so that the distances DIFFER by $d$: indeed $15 - 5 = 10$. The engine solved the two conditions $EO_1 = 3\\,EO_2$ and $EO_1 - EO_2 = 10$ and got $(15, 5)$ — the same point the tangents chose on their own.',
    },
    {
      kind: 'figure',
      caption: 'Figure F4 — the external centre of similitude. Both direct tangents pass through E = (15, 0), beyond the smaller circle; the ratio ticks read EO₁ = 15 and EO₂ = 5, in ratio 3 : 1 = r₁ : r₂ with difference 15 − 5 = 10 = d. E divides O₁O₂ externally in the ratio of the radii.',
      svg: geo77External('The witness pair with both green direct common tangents extended to meet at the red point E fifteen units from O1 and five from O2, with the distances labelled and the ratio three to one noted.'),
    },
    {
      kind: 'para',
      text: 'Why MUST both direct tangents pass through one point? Lesson 7.3 already paid for this: from an external point, the two tangent segments to a circle are equal (the two-tangent law, proved there by the hypotenuse-leg congruence of the two right triangles). Suppose the direct tangents meet at some point $E$ on the far side of the small circle. From $E$, the two tangents to circle 1 are equal — call their common length $t_1$; the two tangents to circle 2 are equal — call theirs $t_2$. But each tangent LINE touches both circles, so the long tangent from $E$ to circle 1’s contact splits at circle 2’s contact into $t_2 + $ the contact segment, and the contact segment is the SAME piece $\\sqrt{96}$ on both lines. Hence $t_1 = t_2 + \\sqrt{96}$ on both lines identically — no contradiction, and the two lines are pinned to a single symmetric seat on the line of centres. The cleaner argument is the one the engine ran: solve the ratio equations and the point is FORCED to $(15, 0)$; then check both tangent lines pass through it (the engine’s collinearity audit returned cross product zero for both).',
    },
    {
      kind: 'para',
      text: 'Figure F9 quotes the 7.3 law one more time and reads a bonus off it: from $E$, the tangent length to circle 1 is $\\sqrt{15^2 - 3^2} = \\sqrt{216} = 6\\sqrt{6} \\approx 14.6969385$, and to circle 2 is $\\sqrt{5^2 - 1^2} = \\sqrt{24} = 2\\sqrt{6} \\approx 4.8989795$. Each circle owns a PAIR of equal tangents from $E$, and across the two circles the lengths sit in ratio $6\\sqrt{6} : 2\\sqrt{6} = 3 : 1$ — the radii ratio again, everywhere the same ratio, as if the whole configuration were stamped with it. Which, the next paragraph argues, it exactly is.',
    },
    {
      kind: 'figure',
      caption: 'Figure F9 — tangent lengths from E. The two tangents from E to circle 1 both measure 6√6 ≈ 14.6969385 and the two from E to circle 2 both measure 2√6 ≈ 4.8989795 (the 7.3 two-tangent law applied at each circle); across circles the ratio is 3 : 1 = r₁ : r₂.',
      svg: geo77TanFromE('The witness pair with the heavy green tangent segments from the red point E marked: both tangents to the large circle measure the same length, as do both to the small circle, and the two lengths compare as three to one.'),
    },
    {
      kind: 'para',
      text: 'Why should equal pairs from $E$ have been expected, beyond the 7.3 citation? The proof there was two lines and bears repeating because it is the engine of this whole section: the segment from $E$ to the centre, the radius to a contact point, and the tangent segment form a right triangle (the $90^\\circ$ contact law); the two triangles built on the two contacts of ONE circle share hypotenuse $EO$ and leg $r$, so hypotenuse-leg congruence forces the two tangent segments equal. Nothing in that argument notices which circle is being touched, so it runs twice, once per circle, and the two runs are independent — which is why the pairs are equal WITHIN each circle while the ACROSS-circles comparison is governed by the dilation instead. Two theorems, cleanly partitioned: 7.3 owns the within-pair equalities, the homothety owns the across-pair ratio, and Figure F9 is the overlap of their jurisdictions.',
    },
    {
      kind: 'para',
      text: 'The structural reading: a DILATION centred at $E$ with scale $r_2/r_1$ maps circle 1 onto circle 2. Check it on the witness: the image of $O_1$ is $E + \\tfrac13 (O_1 - E) = (15, 0) + \\tfrac13(-15, 0) = (10, 0) = O_2$, and a dilation of scale $1/3$ multiplies every radius by $1/3$: radius $3$ becomes $1$. Every ray from $E$ is mapped to itself, so each direct tangent — a line through $E$ touching circle 1 — is mapped to a line through $E$ touching circle 2 that is THE SAME LINE: the tangents are shared because they are invariant rays of the map. Figure F6 draws the rays and the scale. This is the 5.4 handshake arriving on schedule: Lesson 5.4 taught that a dilation is fixed by a centre and a scale, and that similarities carry figures to similar figures; here two circles — always similar — are carried onto each other by the specific dilation the tangents point at.',
    },
    {
      kind: 'figure',
      caption: 'Figure F6 — the homothety at E. Dashed rays from E through the contact points: E + (1/3)(C₁ − E) = C₂ on both rays, O₂ = E + (1/3)(O₁ − E), and radius 3 shrinks to radius 1 — the dilation of scale 1/3 that maps circle 1 onto circle 2, carrying each direct tangent to itself.',
      svg: geo77Homothety('Dashed rays from the red point E through both circles: points on the large circle map to points one third of the way to E on the small circle, the centres correspond the same way, and the small circle is drawn as the image under scale one third.'),
    },
    {
      kind: 'derivation',
      title: 'The similitude divisions, solved from the ratio conditions',
      statement: 'Claim: the external centre divides $O_1O_2$ externally in the ratio $r_1 : r_2$, at distances $EO_1 = \\tfrac{d\\,r_1}{r_1 - r_2}$ and $EO_2 = \\tfrac{d\\,r_2}{r_1 - r_2}$; the internal centre divides internally at $IO_1 = \\tfrac{d\\,r_1}{r_1 + r_2}$ and $IO_2 = \\tfrac{d\\,r_2}{r_1 + r_2}$. The witness pair pins both rows.',
      steps: [
        {
          label: 'Write the external conditions',
          formula: 'EO_1 = \\tfrac{r_1}{r_2}\\,EO_2,\\qquad EO_1 - EO_2 = d',
          explanation: 'Two conditions, two unknowns: the ratio (the definition of similitude centre) and the difference (forced by $E$ sitting outside the segment on the small-circle side).',
        },
        {
          label: 'Solve them',
          formula: '\\bigl(\\tfrac{r_1}{r_2} - 1\\bigr)EO_2 = d \\Longrightarrow EO_2 = \\tfrac{d\\,r_2}{r_1 - r_2},\\quad EO_1 = \\tfrac{d\\,r_1}{r_1 - r_2}',
          explanation: 'Witness: $EO_2 = \\tfrac{10 \\cdot 1}{2} = 5$, $EO_1 = \\tfrac{10 \\cdot 3}{2} = 15$. The engine solved and confirmed, and separately confirmed the tangents pass through $(15, 0)$ — ratio and tangency agree.',
        },
        {
          label: 'The internal twin',
          formula: 'IO_1 = \\tfrac{r_1}{r_2}\\,IO_2,\\qquad IO_1 + IO_2 = d \\Longrightarrow IO_1 = \\tfrac{d\\,r_1}{r_1+r_2},\\ IO_2 = \\tfrac{d\\,r_2}{r_1+r_2}',
          explanation: 'Same ratio, but $I$ sits BETWEEN the centres so the distances SUM to $d$: witness $IO_1 = \\tfrac{30}{4} = 7.5$, $IO_2 = \\tfrac{10}{4} = 2.5$, and $7.5 + 2.5 = 10$.',
        },
        {
          label: 'The ratio machine',
          formula: '\\tfrac{EO_1}{EO_2} = \\tfrac{IO_1}{IO_2} = \\tfrac{r_1}{r_2}',
          explanation: 'One ratio, two centres: $15/5 = 7.5/2.5 = 3$. Everything else in this lesson — which tangents pass through which centre, what scale maps which circle onto which — is this line wearing different clothes.',
        },
      ],
      result: 'External: $(15, 5)$; internal: $(7.5, 2.5)$ — both divisions in ratio $r_1 : r_2 = 3 : 1$, one by difference $d$, one by sum $d$.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — locating E and I for the family (4, 1, 7)',
      steps: [
        'The family from Illustration 1: $r_1 = 4$, $r_2 = 1$, $d = 7$. External centre: $EO_1 = \\tfrac{d\\,r_1}{r_1 - r_2} = \\tfrac{28}{3} \\approx 9.3333333$ and $EO_2 = \\tfrac{7}{3} \\approx 2.3333333$, sitting $9.3333333 - 2.3333333 = 7 = d$ apart.',
        'Audit the ratio: $\\tfrac{28/3}{7/3} = 4 = r_1/r_2$ ✓, and $E$ lies beyond the smaller circle ($EO_2 \\approx 2.3333333 < 7$ from $O_1$ means $E$ is $9.3333333$ out, past the far edge of circle 2).',
        'Internal centre: $IO_1 = \\tfrac{d\\,r_1}{r_1 + r_2} = \\tfrac{28}{5} = 5.6$ and $IO_2 = \\tfrac{7}{5} = 1.4$, summing to $7 = d$ with ratio $5.6/1.4 = 4$ ✓.',
        'The homothety scales: $r_2/r_1 = \\tfrac14$ from $E$, and $-\\tfrac14$ from $I$ — the negative sign to be earned in Section 5.',
        'Hence $E$ at distance $28/3 \\approx 9.3333333$ from $O_1$ and $I$ at $5.6$: both on the line of centres, both stamped with the ratio $4 : 1$.',
      ],
      answer: 'EO₁ = 28/3 ≈ 9.3333333, EO₂ = 7/3 ≈ 2.3333333; IO₁ = 5.6, IO₂ = 1.4; scales ±1/4',
    },
    {
      kind: 'table',
      caption: 'The ratio machine on the witness pair — one ratio, two centres, four distances (engine checks E13–E15)',
      head: ['Centre', 'Division', 'Distances', 'Ratio', 'Check'],
      rows: [
        ['E (external)', 'outside, past the smaller circle', 'EO₁ = 15, EO₂ = 5', 'r₁ : r₂ = 3 : 1', 'EO₁ − EO₂ = 10 = d'],
        ['I (internal)', 'between the centres', 'IO₁ = 7.5, IO₂ = 2.5', 'r₁ : r₂ = 3 : 1', 'IO₁ + IO₂ = 10 = d'],
        ['tangents through E', 'the 2 direct tangents', '6√6 ≈ 14.6969385 and 2√6 ≈ 4.8989795', '3 : 1', 'equal pairs at each circle (7.3)'],
        ['tangents through I', 'the 2 transverse tangents', '3√21/2 ≈ 6.8738642 and √21/2 ≈ 2.2912878', '3 : 1', 'equal pairs at each circle (7.3)'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The centre of similitude is a viewpoint',
      text: 'Stand at $E$ and look at the two circles: they subtend the SAME angle, $2\\arcsin(r_1/EO_1) = 2\\arcsin(r_2/EO_2)$ — on the witness, $2\\arcsin(3/15) = 2\\arcsin(1/5) = 23.0739181^\\circ$. That is not a coincidence to admire but the DEFINITION of the point doing its job: $E$ is exactly where the two discs look the same size, and the tangent cone from $E$ — the two grazing sight lines — is exactly the pair of direct common tangents. An eclipse is this configuration with the moon, the sun and the eye at a similitude centre; the moon need not be anywhere near the sun’s size, only near the right RATIO of size to distance. The lesson returns to this in Section 7 with the transit arithmetic.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the internal centre                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The internal centre: the same ratio with a half-turn folded in' },
    {
      kind: 'para',
      text: 'Section 3 left a clue on the table: the transverse tangents cross the line of centres at $x = 7.5$. Figure F5 names that point $I$ and reads its ratio: $IO_1 = 7.5$, $IO_2 = 2.5$, and $7.5 : 2.5 = 3 : 1 = r_1 : r_2$ — the SAME ratio as at $E$, but the division is now INTERNAL: $I$ sits between the centres, so its two distances SUM to $d$ ($7.5 + 2.5 = 10$) instead of differing by it. The derivation of Section 4 solved both divisions from one ratio condition each; the tangents independently chose the same two points, exactly as the two-tangent-law argument forced them to. Between the two centres the lesson’s cast is complete: every common tangent of the witness pair passes through $E$ or through $I$ — the direct pair through the external centre, the transverse pair through the internal one.',
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — the internal centre of similitude. Both transverse tangents pass through I = (7.5, 0) between the centres; the ratio ticks read IO₁ = 7.5 and IO₂ = 2.5, in ratio 3 : 1 = r₁ : r₂ with sum 7.5 + 2.5 = 10 = d. I divides O₁O₂ internally in the ratio of the radii.',
      svg: geo77Internal('The witness pair with both green transverse common tangents crossing at the red point I between the centres, seven and a half units from O1 and two and a half from O2, with the distances labelled and the ratio three to one noted.'),
    },
    {
      kind: 'para',
      text: 'Now the beautiful half. The dilation reading works at $I$ too, but the scale comes out NEGATIVE: the map $X \\mapsto I - \\tfrac13 (X - I)$ sends $O_1$ to $I - \\tfrac13(O_1 - I) = (7.5, 0) + (2.5, 0) = (10, 0) = O_2$ and shrinks radius 3 to radius 1 — yet a negative scale is not a shrink alone, it is a shrink COMPOSED WITH A HALF-TURN about the centre, the 5.4 dilation with its direction reversed. Watch where the upper transverse contact $T_1 = (1.2, 2.7495454)$ goes: $I - \\tfrac13(T_1 - I) = (7.5 + 2.1,\\ -0.9165151) = (9.6, -0.9165151) = T_2$ — the LOWER contact of circle 2. The ray enters circle 1 at the top and delivers its image at the bottom, which is precisely the threading the transverse tangents draw. Figure F7 shows the half-turn folded into the scale.',
    },
    {
      kind: 'figure',
      caption: 'Figure F7 — the anti-homothety at I. Dashed rays through I: the upper transverse contact T₁ of circle 1 maps to the LOWER transverse contact T₂ of circle 2 under scale −1/3, the half-turn built into the negative dilation. The scale is −r₂/r₁ = −1/3.',
      svg: geo77Anti('Dashed rays through the red point I between the circles: each ray enters the large circle above the centre line and meets the small circle below it, showing the half-turn folded into the negative scale minus one third.'),
    },
    {
      kind: 'para',
      text: 'The tangent lengths from $I$ close the pattern: to circle 1, $\\sqrt{7.5^2 - 3^2} = \\sqrt{47.25} = \\tfrac{3\\sqrt{21}}{2} \\approx 6.8738642$; to circle 2, $\\sqrt{2.5^2 - 1^2} = \\sqrt{5.25} = \\tfrac{\\sqrt{21}}{2} \\approx 2.2912878$. Equal pairs at each circle (7.3 again), ratio $3 : 1$ across the circles (the stamp again), and both transverse tangents threading through $I$ to make each pair the two legs of one cone. One honest note about placement: $I$ lies between the circles exactly when they are disjoint — the census condition $d > r_1 + r_2$ is what leaves room for it — and as the circles close to external touch, $I$ marches to the touch point and the transverse cone closes onto the single shared tangent. The internal centre is a resident of the gap; no gap, no interior residence, and the census row says so.',
    },
    {
      kind: 'para',
      text: 'The edge cases deserve one honest paragraph, because exams love them and the formulas behave beautifully right up to their edges. Equal radii kill the external centre softly: $r_1 - r_2 = 0$ puts $E$ at infinity, the direct tangents open into parallels to the line of centres, and the direct segment formula degrades gracefully to $\\sqrt{d^2} = d$ — no singularity, just a limit. Equal radii also flatten the internal centre onto the midpoint of $O_1O_2$ with ratio $1 : 1$ and scale $-1$. At the other extreme, one radius much larger than the other drags $E$ far out (for $r_1 = 10$, $r_2 = 1$, $d = 11$, external touch, $EO_1 = \\tfrac{11 \\cdot 10}{9} \\approx 12.2222222$), which is the astronomy case in miniature: the similitude viewpoint retreats as the discs diverge in size. Every degenerate row of the census is one of these limits taken exactly, never a formula breaking down.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why one centre must carry a negative scale',
      text: 'Both maps send circle 1 onto circle 2, but they disagree about ORIENTATION along the line of centres: from $E$, the image of any point of circle 1 lies on the SAME ray (a positive dilation keeps direction); from $I$, points of circle 1 land on the ray through the OPPOSITE side (a negative dilation reverses direction). The tangents report the difference faithfully: the direct pair keeps each tangent on its own side (both contacts above the line, say), while the transverse pair swaps top for bottom. A centre with $\\tfrac{EO_1}{EO_2} = \\tfrac{r_1}{r_2}$ by difference pairs with scale $+\\tfrac{r_2}{r_1}$; a centre with $\\tfrac{IO_1}{IO_2} = \\tfrac{r_1}{r_2}$ by sum pairs with $-\\tfrac{r_2}{r_1}$. Same ratio, opposite signs — the two signs are why there are TWO centres and not one.',
    },

    /* -------------------------------------------------------------- */
    /* 6. construction register + belt                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Drawing them: the construction register and the belt problem' },
    {
      kind: 'para',
      text: 'Everything computed so far can be drawn with ruler and compasses, and the register is short enough to state here while its full working belongs to Chapter 8, which owns constructions. For the TRANSVERSE tangents: draw the circle on $O_1O_2$ as diameter; where it meets the circle centred $O_1$ with radius $r_1 + r_2$, draw lines from $O_1$ through those meeting points — they meet circle 1 at the transverse contacts, because the diameter circle makes the angle at the meeting point right (Thales, 7.2) and the resulting triangle is exactly the shift triangle with leg $r_1 + r_2$. For the DIRECT tangents: the same Thales trick run with radius $r_1 - r_2$ — draw the circle on $O_1O_2$ as diameter, intersect it with the circle centred $O_1$ of radius $r_1 - r_2$, and the lines from $O_1$ through the intersections carry the direct contacts. Both constructions are the shift triangle rebuilt point by point; Chapter 8 will execute them with straightedge discipline and verify the contacts.',
    },
    {
      kind: 'para',
      text: 'The belt problem is where the tangent segments earn a physical wage: a strap wraps two pulleys, straight where it runs tangent and curved where it wraps. The OPEN belt (uncrossed, Figure F8) rides over both pulleys: its length is two direct tangent segments plus the far-wrap arc of each pulley. On the witness pulleys ($r_1 = 3$, $r_2 = 1$, $d = 10$): the straights contribute $2\\sqrt{96} = 19.5959179$; the contact radius of each direct tangent stands at $78.4630410^\\circ$ from the centre line, so the big pulley wraps $360^\\circ - 2 \\times 78.4630410^\\circ = 203.0739181^\\circ$ of arc, length $3 \\times \\tfrac{203.0739181^\\circ}{180^\\circ}\\pi = 10.6329255$, and the small pulley wraps the remaining $156.9260819^\\circ$, length $2.7388768$. Total: $19.5959179 + 10.6329255 + 2.7388768 = 32.9677202$.',
    },
    {
      kind: 'figure',
      caption: 'Figure F8 — the open belt on the witness pulleys. Two straight tangent segments (each √96 ≈ 9.7980) plus the wrap arcs: 203.0739181° on the big pulley (length 10.6329255) and 156.9260819° on the small one (length 2.7388768); total open belt ≈ 32.9677202.',
      svg: geo77Belt('The open belt drawn around both witness circles: two straight amber segments tangent to both circles plus the amber wrap arc around the far side of each circle, with the segment and arc lengths labelled.'),
    },
    {
      kind: 'para',
      text: 'The CROSSED belt trades the direct tangents for transverse ones — the strap twists between the pulleys — and pays for it twice over: the straights shrink to $2\\sqrt{84} = 18.3303028$, but each pulley now wraps more than half a turn, $180^\\circ + 2\\arcsin(0.4) = 227.1563570^\\circ$ each, contributing $(r_1 + r_2) \\times \\tfrac{227.1563570^\\circ}{180^\\circ}\\pi = 4 \\times 3.9646263 = 15.8585054$. Total: $18.3303028 + 15.8585054 = 34.1888082$, about $1.22$ longer than the open belt on the same pulleys — the classic engineer’s fact that a crossed drive reverses rotation at a cost in strap. The general formulas, with $\\alpha = \\arcsin\\bigl(\\tfrac{r_1 - r_2}{d}\\bigr)$ and $\\beta = \\arcsin\\bigl(\\tfrac{r_1 + r_2}{d}\\bigr)$, are collected in the formula cards below; the engine verified both totals two independent ways (formula and drawn-arc sums).',
    },

    /* -------------------------------------------------------------- */
    /* 7. registers                                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The registers: exam drills, the eclipse re-read, and the doors ahead' },
    {
      kind: 'para',
      text: 'The exam register runs through the similitude centres as length machines. Drill one: tangent lengths from a similitude centre — from $E$ or $I$, tangents to each circle are equal in pairs (7.3), and across circles they scale by $r_1 : r_2$, so ONE tangent length and the ratio determine all four. Drill two: the division formulas — given $r_1$, $r_2$, $d$, both centres are two-line computations ($\\tfrac{d\\,r_1}{r_1 - r_2}, \\tfrac{d\\,r_2}{r_1 - r_2}$ and $\\tfrac{d\\,r_1}{r_1 + r_2}, \\tfrac{d\\,r_2}{r_1 + r_2}$), and the checks write themselves ($EO_1 - EO_2 = d$, $IO_1 + IO_2 = d$). Drill three: the census under disguise — examiners hide the position test inside words (“one lies partly inside the other” is intersecting, $2 < 4$: two tangents) or inside near-boundary numbers ($d = 2.1$ against $|r_1 - r_2| = 2$: two tangents with a vanishingly short direct segment $\\sqrt{0.41} \\approx 0.6403124$). Illustration 3 works drill one end to end.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the tangent-length chase from both centres (family 4, 1, 7)',
      steps: [
        'From Illustration 2 the centres sit at $EO_1 = \\tfrac{28}{3} \\approx 9.3333333$ and $IO_1 = 5.6$. Tangent length from $E$ to circle 1: $\\sqrt{\\bigl(\\tfrac{28}{3}\\bigr)^2 - 16} = \\sqrt{\\tfrac{784 - 144}{9}} = \\sqrt{\\tfrac{640}{9}} = \\tfrac{8\\sqrt{10}}{3} \\approx 8.4327404$.',
        'From $E$ to circle 2: $\\sqrt{\\bigl(\\tfrac{7}{3}\\bigr)^2 - 1} = \\sqrt{\\tfrac{49 - 9}{9}} = \\tfrac{2\\sqrt{10}}{3} \\approx 2.1081851$ — ratio $8.4327404 : 2.1081851 = 4 : 1 = r_1 : r_2$ ✓.',
        'From $I$ to circle 1: $\\sqrt{5.6^2 - 16} = \\sqrt{15.36} = \\tfrac{8\\sqrt{6}}{5} \\approx 3.9191836$; from $I$ to circle 2: $\\sqrt{1.4^2 - 1} = \\sqrt{0.96} = \\tfrac{2\\sqrt{6}}{5} \\approx 0.9797959$ — ratio $4 : 1$ ✓ again.',
        'Cross-check by the power read (7.5): $\\bigl(\\tfrac{8\\sqrt{10}}{3}\\bigr)^2 = \\tfrac{640}{9}$ equals $EO_1^2 - r_1^2$ ✓; $\\bigl(\\tfrac{8\\sqrt{6}}{5}\\bigr)^2 = \\tfrac{384}{25} = 15.36$ equals $IO_1^2 - r_1^2$ ✓.',
        'Hence all eight tangent lengths from the two centres, one per line of arithmetic, every one stamped with the ratio $4 : 1$.',
      ],
      answer: 'from E: 8√10/3 ≈ 8.4327404 and 2√10/3 ≈ 2.1081851; from I: 8√6/5 ≈ 3.9191836 and 2√6/5 ≈ 0.9797959 — ratio r₁ : r₂ throughout',
    },
    {
      kind: 'para',
      text: 'A closing register of the lesson’s numbers, gathered in one place so the exercises can be auditioned against them. Witness pair, $r_1 = 3$, $r_2 = 1$, $d = 10$: census four; direct segment $\\sqrt{96} = 4\\sqrt{6} \\approx 9.7979590$; transverse segment $\\sqrt{84} = 2\\sqrt{21} \\approx 9.1651514$; centres $E = (15, 0)$ and $I = (7.5, 0)$ with distances $15$, $5$ and $7.5$, $2.5$; scales $\\tfrac13$ and $-\\tfrac13$; tangent lengths from $E$: $6\\sqrt{6} \\approx 14.6969385$ and $2\\sqrt{6} \\approx 4.8989795$; from $I$: $\\tfrac{3\\sqrt{21}}{2} \\approx 6.8738642$ and $\\tfrac{\\sqrt{21}}{2} \\approx 2.2912878$; tilts $11.5369590^\\circ$ and $23.5781785^\\circ$; cones $23.0739181^\\circ$ and $47.1563570^\\circ$; contact angles $78.4630410^\\circ$ and $66.4218215^\\circ$; belts $32.9677202$ and $34.1888082$. Twelve lines, every number machine-verified, none printed on faith — the census of the census, and the right place to start any revision.',
    },
    {
      kind: 'para',
      text: 'The eclipse re-read, with the arithmetic this time. From $E = (15, 0)$, circle 1 (radius 3) subtends $2\\arcsin\\bigl(\\tfrac{3}{15}\\bigr) = 23.0739181^\\circ$; circle 2 (radius 1 at distance 5) subtends $2\\arcsin\\bigl(\\tfrac{1}{5}\\bigr) = 23.0739181^\\circ$ — the SAME angle, which is the similitude property stated visually, and it is ALSO the angle between the direct tangents: the grazing sight lines of the tangent cone are the rim of the eclipse. During a total solar eclipse the moon (small, near) sits at the sun-earth system’s external similitude centre reading, and the corona that peeks out is the bit of the sun outside the tangent cone. During a TRANSIT (Venus crossing the sun’s disc) the same ratio machinery says when the silhouette fits inside: the angular sizes and the alignment do all the talking, and the centres of similitude are the points from which the two discs share a rim. The geometry of this lesson is, among other things, the mathematics of looking.',
    },
    {
      kind: 'para',
      text: 'Two doors open at the end of the lesson. Door one, back one chapter: Coordinate Geometry will re-derive the common tangents as LINES with equations — a line tangent to $x^2 + y^2 = r_1^2$ and to a shifted circle is the same census run in algebra, and the similitude centres will reappear as points dividing the centre segment in $r_1 : r_2$, now solvable by section formula. Door two, forward: Chapter 8 owns ruler-and-compass CONSTRUCTION, and the register sketched in Section 6 (Thales circles on the line of centres) is exactly the ground it will build on. The belt register, meanwhile, pays off immediately in mechanics — any wrapped drive, cable or conveyor is this lesson’s tangent segments plus wrap arcs, and the witness numbers $\\sqrt{96}$ and $\\sqrt{84}$ are now, officially, belt lengths.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the census, the two segments, the two centres',
      text: 'The topic examines fast. FIRST answer the census question in one line — compare $d$ with $r_1 + r_2$ and $|r_1 - r_2|$; state “disjoint, so four” before touching a length. SECOND compute segments with the shift triangle, writing the legs explicitly ($r_1 - r_2$ direct, $r_1 + r_2$ transverse) — the stated triangle earns the method mark; on the witness pair the expected answers are $4\\sqrt{6} \\approx 9.7979590$ and $2\\sqrt{21} \\approx 9.1651514$. THIRD place the centres by the division formulas and VERIFY with the sum/difference checks ($15 - 5 = 10$, $7.5 + 2.5 = 10$) — the checks catch swapped formulas instantly, since a “difference of $10$” from the internal formulas is impossible. The standard traps: using the transverse formula for equal radii (then $\\sqrt{d^2 - (2r)^2}$ can go imaginary — for $r_1 = r_2$ the transverse segment is $\\sqrt{d^2 - 4r^2}$, real only when $d \\geq 2r$, the touching census again); reporting tangent COUNT without kind (say “two direct”); and mixing up which centre the transverse tangents pass through ($I$, internal, internally divided). Typical mark scheme: census comparison one mark, each segment with its stated triangle one mark, each centre with its check one mark, and the passing-through statement (which tangents through which centre) one mark.',
    },

    /* -------------------------------------------------------------- */
    /* 8. formula cards                                                */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Five cards collect the lesson: the census, the two segment formulas with their shift triangles, the division formulas for the two centres, and the belt totals. Each card carries its witness-pair value so the memory has a number to audition against.',
    },
    {
      kind: 'formula',
      name: 'The tangent-count census',
      latex: 'd > r_1 + r_2: 4;\\quad d = r_1 + r_2: 3;\\quad |r_1 - r_2| < d < r_1 + r_2: 2;\\quad d = |r_1 - r_2|: 1;\\quad d < |r_1 - r_2|: 0',
      note: 'count common tangents by comparing d with the sum r₁ + r₂ and the difference |r₁ − r₂|; witness (r₁ = 3, r₂ = 1): d = 10 → four, d = 4 → three, d = 3 → two, d = 2 → one, d = 1 → zero',
    },
    {
      kind: 'formula',
      name: 'Direct common tangent segment',
      latex: '\\ell_{\\text{direct}} = \\sqrt{d^2 - (r_1 - r_2)^2}',
      note: 'shift the tangent parallel until it passes through one centre; the shift triangle has legs r₁ − r₂ and ℓ_direct under hypotenuse d — witness: √(100 − 4) = √96 = 4√6 ≈ 9.7979590',
    },
    {
      kind: 'formula',
      name: 'Transverse common tangent segment',
      latex: '\\ell_{\\text{transverse}} = \\sqrt{d^2 - (r_1 + r_2)^2}',
      note: 'same shift, but the tangent passes between the circles so the helper sits at r₁ + r₂ — witness: √(100 − 16) = √84 = 2√21 ≈ 9.1651514; the transverse tangents cross the line of centres at I',
    },
    {
      kind: 'formula',
      name: 'The similitude divisions',
      latex: '\\frac{EO_1}{EO_2} = \\frac{IO_1}{IO_2} = \\frac{r_1}{r_2},\\quad EO_1 = \\frac{d\\,r_1}{r_1 - r_2},\\quad EO_2 = \\frac{d\\,r_2}{r_1 - r_2},\\quad IO_1 = \\frac{d\\,r_1}{r_1 + r_2},\\quad IO_2 = \\frac{d\\,r_2}{r_1 + r_2}',
      note: 'E divides externally (distances differ by d), I internally (distances sum to d); witness: EO₁ = 15, EO₂ = 5, IO₁ = 7.5, IO₂ = 2.5; the direct tangents pass through E with homothety scale r₂/r₁ = 1/3, the transverse through I with scale −1/3',
    },
    {
      kind: 'formula',
      name: 'Belt lengths on two pulleys',
      latex: 'L_{\\text{open}} = 2\\sqrt{d^2 - (r_1 - r_2)^2} + r_1(\\pi + 2\\alpha) + r_2(\\pi - 2\\alpha),\\quad \\alpha = \\arcsin\\tfrac{r_1 - r_2}{d};\\quad L_{\\text{crossed}} = 2\\sqrt{d^2 - (r_1 + r_2)^2} + (r_1 + r_2)(\\pi + 2\\beta),\\quad \\beta = \\arcsin\\tfrac{r_1 + r_2}{d}',
      note: 'tangent segments plus wrap arcs; witness: open 19.5959179 + 10.6329255 + 2.7388768 = 32.9677202, crossed 18.3303028 + 15.8585054 = 34.1888082',
    },

    /* -------------------------------------------------------------- */
    /* 9. terms                                                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'Common tangent', def: 'A line tangent to two circles at once. It must stand at distance $r_1$ from $O_1$ and distance $r_2$ from $O_2$ simultaneously, and the count depends only on the relative position (the census 4/3/2/1/0).' },
        { term: 'Direct common tangent', def: 'A common tangent leaving both circles on the same side (also called an external common tangent). It does not cross the segment $O_1O_2$; both direct tangents meet at the external centre of similitude, and the segment between contact points is $\\sqrt{d^2 - (r_1 - r_2)^2}$.' },
        { term: 'Transverse common tangent', def: 'A common tangent with the circles on opposite sides (also called an internal common tangent). It crosses the line of centres at the internal centre of similitude; the segment between contact points is $\\sqrt{d^2 - (r_1 + r_2)^2}$.' },
        { term: 'Centre of similitude', def: 'A point on the line of centres from which both circles are seen under the same angle — equivalently, a point dividing $O_1O_2$ in the ratio $r_1 : r_2$. Each circle’s pair of tangents from such a point is equal (7.3), and across circles the tangent lengths scale as $r_1 : r_2$.' },
        { term: 'External centre of similitude', def: 'The point $E$ dividing $O_1O_2$ externally in the ratio $r_1 : r_2$, at $EO_1 = \\tfrac{d r_1}{r_1 - r_2}$, $EO_2 = \\tfrac{d r_2}{r_1 - r_2}$ (witness: 15 and 5). Both direct common tangents pass through $E$; the dilation centred at $E$ with scale $r_2/r_1$ maps circle 1 onto circle 2.' },
        { term: 'Internal centre of similitude', def: 'The point $I$ dividing $O_1O_2$ internally in the ratio $r_1 : r_2$, at $IO_1 = \\tfrac{d r_1}{r_1 + r_2}$, $IO_2 = \\tfrac{d r_2}{r_1 + r_2}$ (witness: 7.5 and 2.5). Both transverse common tangents pass through $I$; the dilation centred at $I$ has scale $-r_2/r_1$, a half-turn folded into the shrink.' },
        { term: 'Homothety', def: 'A dilation: the map $X \\mapsto S + k(X - S)$ with centre $S$ and scale $k$. Circles are always similar, and the tangent configuration hands over the centre ($E$ or $I$) and the scale ($\\pm r_2/r_1$): two circles are carried onto each other by two homotheties, one direct and one opposite.' },
        { term: 'The shift trick', def: 'Slide a common tangent parallel to itself until it passes through one centre; the slid line, the perpendicular from the other centre and the centre distance form the right triangle whose legs $r_1 \\mp r_2$ (direct/transverse) and $\\sqrt{d^2 - (r_1 \\mp r_2)^2}$ solve both segment lengths at once.' },
        { term: 'Belt problem', def: 'The length of a strap wrapped around two pulleys: two common tangent segments plus the wrap arcs. Open belt: $2\\sqrt{d^2 - (r_1 - r_2)^2} + r_1(\\pi + 2\\alpha) + r_2(\\pi - 2\\alpha)$ with $\\alpha = \\arcsin\\tfrac{r_1 - r_2}{d}$; crossed belt uses the transverse segment and longer wraps. Witness: 32.9677202 open, 34.1888082 crossed.' },
        { term: 'Touching circles', def: 'External touch ($d = r_1 + r_2$): the two transverse tangents merge into the one shared tangent at the touch point — three tangents in all. Internal touch ($d = |r_1 - r_2|$): only that shared tangent survives — one in all. The touch tangent stands perpendicular to the line of centres at the contact.' },
        { term: 'Line of centres', def: 'The segment joining the two centres, the axis on which the whole lesson is organised: the census compares $d$ against the radii, the shift triangles hang off it, and both similitude centres divide it in the ratio $r_1 : r_2$.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. quiz (key [2,3,0,4,1] — PINNED)                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Two circles have radii 3 and 1 with centres 10 apart. How many common tangents do they own?',
          options: [
            'two — the circles overlap too much',
            'three — they touch externally',
            'four common tangents — the circles are disjoint, since 10 > 3 + 1 = 4',
            'five — every pair of circles owns five',
          ],
          answer: 2,
          explain: 'The census is one comparison: $d = 10$ exceeds $r_1 + r_2 = 4$, so the circles are disjoint and own the full set of four — two direct and two transverse. Option (a) is wrong because overlapping needs $d < 4$, nowhere near 10. Option (b) is the touching census, which needs $d = 4$ exactly. Option (d) invents a fifth: no position ever produces five — the ladder runs 4, 3, 2, 1, 0. The audit habit: compare $d$ with the sum AND the difference before counting.',
        },
        {
          q: 'For the same pair (r₁ = 3, r₂ = 1, d = 10), the direct common tangent segment between contact points measures —',
          options: [
            '$\\sqrt{84} = 2\\sqrt{21} \\approx 9.1651514$ — that is the transverse segment',
            'exactly 8, half the centre distance',
            'exactly 10, the centre distance itself',
            '$\\sqrt{96} = 4\\sqrt{6}$ — that is 4√6 ≈ 9.7979590, from $\\sqrt{d^2 - (r_1 - r_2)^2} = \\sqrt{100 - 4}$',
          ],
          answer: 3,
          explain: 'The direct segment subtracts the DIFFERENCE of squares: $\\sqrt{100 - 2^2} = \\sqrt{96} = 4\\sqrt{6} \\approx 9.7979590$. Option (a) quotes the transverse segment $\\sqrt{100 - 16}$ — the classic sum-for-difference swap. Option (b) has no source: 8 arises for the equal-radii transverse case $\\sqrt{100 - 36}$, not here. Option (c) confuses the segment with the centre distance; the tangent segment is shorter than $d$ precisely because the radii differ ($r_1 - r_2 = 2$ is the leg Pythagoras subtracts). The standing audit: the direct segment is the longer of the two — here 9.7979590 against 9.1651514.',
        },
        {
          q: 'The external centre of similitude of the witness pair is the point that divides O₁O₂ —',
          options: [
            'externally in the ratio r₁ : r₂ — EO₁ = 15 and EO₂ = 5, beyond the smaller circle',
            'internally in the ratio r₁ : r₂ — that point lies between the centres',
            'externally in the ratio r₂ : r₁ — beyond the larger circle',
            'at the midpoint of O₁O₂, which is why both tangents pass through it',
          ],
          answer: 0,
          explain: 'The external centre divides EXTERNALLY in $r_1 : r_2 = 3 : 1$, so its distances differ by $d$: $15 - 5 = 10$, with $E$ on the smaller circle’s side. Option (b) describes the INTERNAL centre $I$ at $(7.5, 2.5)$ — right ratio, wrong side. Option (c) inverts the ratio: inverting would put the point beyond the larger circle, where no tangent cone sees both discs alike. Option (d) is the midpoint $(5, 0)$ — equidistant from the centres is a ratio $1 : 1$, which is the similitude centre only of equal circles. The check that settles every such question: $EO_1 - EO_2$ must equal $d$.',
        },
        {
          q: 'The dilation centred at I that maps circle 1 onto circle 2 has scale —',
          options: [
            '$+\\tfrac{1}{3}$, the same scale as the map centred at E',
            '$+3$, the inverse of the shrink',
            '$-3$',
            '$+\\tfrac{1}{9}$, because areas scale by the square',
            'the scale is −1/3 — the shrink with a half-turn folded in, i.e. $-\\tfrac{r_2}{r_1}$',
          ],
          answer: 4,
          explain: 'From $I$, the image of $O_1$ lies on the ray through $I$ on the OPPOSITE side: $I - \\tfrac13(O_1 - I) = (10, 0) = O_2$. The scale is $-\\tfrac{r_2}{r_1} = -\\tfrac{1}{3}$: magnitude one third (radius 3 to radius 1), sign negative (direction reversed). Option (a) belongs to the map centred at $E$, which keeps direction. Option (b) maps circle 2 onto circle 1 from $E$, not circle 1 onto circle 2 from $I$. Option (c) has the right sign but would triple the radius. Option (d) confuses the length scale with the area scale — dilations act on lengths by $k$, on areas by $k^2$. The transverse tangents certify the sign: each swaps top contact for bottom contact.',
        },
        {
          q: 'Two circles overlap partially (|r₁ − r₂| < d < r₁ + r₂). The number of common tangents is —',
          options: [
            'four — position never changes the count',
            'exactly 2 common tangents — both direct, since no line can thread between overlapping discs',
            'three — one per contact, but there is no contact',
            'zero — overlapping destroys all tangency',
          ],
          answer: 1,
          explain: 'Inside the overlap band the wedge between the discs has closed, so both transverse tangents vanish; each disc still shows its outer rim, so the two direct tangents survive: exactly 2 common tangents, both direct. Option (a) denies the census ladder, which moves 4/3/2/1/0 as $d$ falls. Option (c) is incoherent — three tangents require an actual touch point at $d = r_1 + r_2$. Option (d) overshoots: full tangency loss waits for $d \\leq |r_1 - r_2|$, one circle swallowing the other. Quick memory hook: overlap keeps the pair of tangents you can ride, kills the pair you would have to wedge.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 11. graded exercises (15, L1-L6, full Cengage step solutions)   */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — the census, the segments, the centres',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Classify the pair $r_1 = 5$, $r_2 = 2$, $d = 9$ by relative position, count its common tangents, and state how many of each kind.',
              solution: [
                'Sol. Compare $d$ with the two census thresholds: $r_1 + r_2 = 7$ and $|r_1 - r_2| = 3.',
                'Test: $9 > 7$, so the circles are disjoint — neither touches the other and neither contains the other.',
                'Census row: disjoint means the full set — four common tangents, two direct and two transverse.',
                'Check by the transverse existence test: the wedge between the discs is $9 - 5 - 2 = 2$ units wide, so transverse tangents exist; and $9$ clears $3$, so direct tangents exist.',
                'Hence the pair is disjoint with four common tangents (2 direct + 2 transverse).',
              ],
              answer: 'disjoint (9 beyond 7): four common tangents, 2 direct + 2 transverse',
              figures: [
                {
                  caption: 'The census drill solved for Exercise 1: r₁ = 5, r₂ = 2, d = 9 drawn to scale with all four common tangents — direct contacts D₁, D₂, D₁′, D₂′ and transverse contacts N₁, N₂, N₁′, N₂′ — since d = 9 is beyond r₁ + r₂ = 7.',
                  svg: geo77SolCensus('Solution diagram: two disjoint circles of radii five and two with centres nine apart, all four green common tangents drawn with their contact points labelled, verdict four tangents because nine is beyond seven.'),
                },
              ],
            },
            {
              q: 'For circles of radii $r_1 = 4$ and $r_2 = 1$, classify the position and count the common tangents when the centre distance is $d = 5$, then $d = 3.5$, then $d = 2$.',
              solution: [
                'Sol. Thresholds first: $r_1 + r_2 = 5$ and $|r_1 - r_2| = 3.',
                'At $d = 5$: equality with the sum — external touch; the two transverse tangents merge at the touch point. Count: three.',
                'At $d = 3.5$: between 3 and 5 — intersecting. Count: two, both direct.',
                'At $d = 2$: below the difference 3 — nested, circle 2 inside circle 1. Count: zero.',
                'Hence three, two, zero — the census ladder sampled at three positions of one family.',
              ],
              answer: 'd = 5: three; d = 3.5: two; d = 2: zero',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Two equal circles of radius 3 have centres 10 apart. Find both common tangent segment lengths, and state where their direct tangents meet.',
              solution: [
                'Sol. Equal radii: $r_1 - r_2 = 0$, so the direct segment reads $\\sqrt{10^2 - 0^2} = 10 = d$ exactly.',
                'Why equal to $d$: with no radius difference to shift over, the direct tangents run PARALLEL to the line of centres — the shift triangle flattens, and the tangent segment coincides with the centre distance.',
                'Transverse segment: $\\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8$ exactly.',
                'Meeting point: parallel lines never meet — the external centre of equal circles sits at infinity, while the internal centre sits at the midpoint $(5, 0)$ with ratio $1 : 1$.',
                'Hence direct segments $10$, transverse segments $8$, four tangents, and the direct pair parallel to the line of centres.',
              ],
              answer: 'direct 10 = d (tangents parallel to the line of centres), transverse 8; E at infinity',
            },
            {
              q: 'For the witness pair $r_1 = 3$, $r_2 = 1$, $d = 10$: compute both common tangent segment lengths from the shift triangles, quoting the legs each time.',
              solution: [
                'Sol. Direct: slide the tangent until it passes through $O_2$; the helper sits $r_1 - r_2 = 2$ from $O_1$.',
                'Direct segment: $\\sqrt{10^2 - 2^2} = \\sqrt{100 - 4} = \\sqrt{96} = 4\\sqrt{6} \\approx 9.7979590$.',
                'Transverse: slide until through $O_2$ on the far side; the helper sits $r_1 + r_2 = 4$ from $O_1$.',
                'Transverse segment: $\\sqrt{10^2 - 4^2} = \\sqrt{100 - 16} = \\sqrt{84} = 2\\sqrt{21} \\approx 9.1651514$.',
                'Audit: direct exceeds transverse as it must, and both are real because $10$ clears both 4 and 2 — four tangents, lengths $4\\sqrt{6} \\approx 9.7979590$ and $2\\sqrt{21} \\approx 9.1651514$.',
              ],
              answer: 'direct 4√6 ≈ 9.7979590 (legs 2, √96, 10); transverse 2√21 ≈ 9.1651514 (legs 4, √84, 10)',
              figures: [
                {
                  caption: 'The direct-segment drill solved for Exercise 4: the dashed shift line through O₂ meets the radius at F, building the right triangle with legs r₁ − r₂ = 2 and √96 = 4√6 ≈ 9.7979590 under hypotenuse d = 10.',
                  svg: geo77SolDirect('Solution diagram: the witness circles ghosted, the upper direct tangent drawn, the dashed helper through O2 cutting the radius at F, and the right triangle labelled with legs two and the square root of 96 under hypotenuse ten.'),
                },
              ],
            },
            {
              q: 'Compute the direct and transverse common tangent segments for $r_1 = 5$, $r_2 = 1$, $d = 12$, as exact surds and decimals.',
              solution: [
                'Sol. Position check: $12 > 6 = r_1 + r_2$, so all four tangents exist.',
                'Direct: $\\sqrt{12^2 - (5 - 1)^2} = \\sqrt{144 - 16} = \\sqrt{128} = 8\\sqrt{2} \\approx 11.3137085$.',
                'Transverse: $\\sqrt{12^2 - (5 + 1)^2} = \\sqrt{144 - 36} = \\sqrt{108} = 6\\sqrt{3} \\approx 10.3923048$.',
                'Audit: $11.3137085 > 10.3923048$ ✓, and the tilt check reads $\\arcsin(4/12) = 19.4712206^\\circ$ for the direct pair, steeper $\\arcsin(6/12) = 30^\\circ$ for the transverse pair.',
                'Hence direct $8\\sqrt{2} \\approx 11.3137085$ and transverse $6\\sqrt{3} \\approx 10.3923048$.',
              ],
              answer: 'direct 8√2 ≈ 11.3137085; transverse 6√3 ≈ 10.3923048',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Locate both centres of similitude for $r_1 = 4$, $r_2 = 2$, $d = 6$, and verify each with its sum/difference check.',
              solution: [
                'Sol. External centre: $EO_1 = \\tfrac{d r_1}{r_1 - r_2} = \\tfrac{6 \\cdot 4}{2} = 12$ and $EO_2 = \\tfrac{6 \\cdot 2}{2} = 6$.',
                'Check: $12 - 6 = 6 = d$ ✓, and the ratio $12 : 6 = 2 : 1 = r_1 : r_2$ ✓ — $E$ sits 6 beyond $O_2$, past the smaller circle.',
                'Internal centre: $IO_1 = \\tfrac{d r_1}{r_1 + r_2} = \\tfrac{24}{6} = 4$ and $IO_2 = \\tfrac{12}{6} = 2$.',
                'Check: $4 + 2 = 6 = d$ ✓, ratio $4 : 2 = 2 : 1$ ✓ — $I$ sits between the centres, 2 short of $O_2$.',
                'Hence $E$ at distance 12 from $O_1$ (6 beyond $O_2$) and $I$ at distance 4 from $O_1$: the ratio $2 : 1$ stamped on both divisions.',
              ],
              answer: 'EO₁ = 12 and EO₂ = 6; IO₁ = 4 and IO₂ = 2 — ratio 2 : 1 both ways',
              figures: [
                {
                  caption: 'The similitude-division drill solved for Exercise 6: the line of centres drawn to scale with E at 12 from O₁ (6 beyond O₂) and I at 4 from O₁ (2 short of O₂), both divisions in the ratio 2 : 1.',
                  svg: geo77SolDivision('Solution diagram: the line of centres to scale with both circles ghosted, the red external point E twelve units from O1 and the red internal point I four units from O1, distances labelled fifteen and five style with the ratio two to one noted.'),
                },
              ],
            },
            {
              q: 'From the external centre $E$ of the witness pair ($r_1 = 3$, $r_2 = 1$, $d = 10$, $EO_1 = 15$), compute the tangent length to each circle and verify the ratio claim.',
              solution: [
                'Sol. Tangent length from $E$ to circle 1: $\\sqrt{EO_1^2 - r_1^2} = \\sqrt{15^2 - 3^2} = \\sqrt{225 - 9} = \\sqrt{216} = 6\\sqrt{6} \\approx 14.6969385$.',
                'Tangent length from $E$ to circle 2: $\\sqrt{EO_2^2 - r_2^2} = \\sqrt{5^2 - 1^2} = \\sqrt{24} = 2\\sqrt{6} \\approx 4.8989795$.',
                'Two-tangent law (7.3) at each circle: both tangents from $E$ to circle 1 measure $6\\sqrt{6} \\approx 14.6969385$; both to circle 2 measure $2\\sqrt{6} \\approx 4.8989795$.',
                'Ratio: $6\\sqrt{6} : 2\\sqrt{6} = 3 : 1 = r_1 : r_2$ — the tangent lengths scale exactly as the radii, the homothety of scale $\\tfrac13$ at work.',
                'Hence $6\\sqrt{6} \\approx 14.6969385$ and $2\\sqrt{6} \\approx 4.8989795$, in ratio $3 : 1$.',
              ],
              answer: '6√6 ≈ 14.6969385 to circle 1 and 2√6 ≈ 4.8989795 to circle 2; ratio 3 : 1',
            },
            {
              q: 'For $r_1 = 5$, $r_2 = 2$, $d = 10$: locate both similitude centres and state the scale of the dilation centred at each that maps circle 1 onto circle 2.',
              solution: [
                'Sol. External: $EO_1 = \\tfrac{10 \\cdot 5}{3} = \\tfrac{50}{3} \\approx 16.6666667$, $EO_2 = \\tfrac{20}{3} \\approx 6.6666667$; check $\\tfrac{50}{3} - \\tfrac{20}{3} = 10 = d$ ✓.',
                'Internal: $IO_1 = \\tfrac{10 \\cdot 5}{7} = \\tfrac{50}{7} \\approx 7.1428571$, $IO_2 = \\tfrac{20}{7} \\approx 2.8571429$; check $\\tfrac{50}{7} + \\tfrac{20}{7} = 10 = d$ ✓.',
                'Scale from $E$: $r_2/r_1 = \\tfrac{2}{5} = 0.4$ (positive — direct rays), mapping radius 5 to radius 2 and $O_1$ to $O_2$ along same-side rays.',
                'Scale from $I$: $-r_2/r_1 = -0.4$ (negative — opposite rays, the half-turn folded in), matching how the transverse tangents swap top for bottom contacts.',
                'Hence centres at $\\bigl(\\tfrac{50}{3}, \\tfrac{20}{3}\\bigr)$ from $O_1$ and $\\bigl(\\tfrac{50}{7}, \\tfrac{20}{7}\\bigr)$ from $O_1$, with scales $0.4$ and $-0.4$.',
              ],
              answer: 'EO₁ = 50/3 ≈ 16.6666667, EO₂ = 20/3 ≈ 6.6666667; IO₁ = 50/7 ≈ 7.1428571, IO₂ = 20/7 ≈ 2.8571429; scales ±2/5 = ±0.4',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Circles of radii 8 and 2 touch externally ($d = 10$). Count the common tangents, describe the tangent at the touch point, and compute the direct tangent segment.',
              solution: [
                'Sol. Census: $d = 10 = r_1 + r_2$, external touch — three common tangents.',
                'Touch point: on the line of centres, 8 from $O_1$ (and 2 from $O_2$); the shared tangent there stands PERPENDICULAR to the line of centres.',
                'Why it is tangent to both: it sits at distance 8 = $r_1$ from $O_1$ and distance $10 - 8 = 2 = r_2$ from $O_2$ — both contact laws at once, at the single shared point.',
                'Direct segment: $\\sqrt{10^2 - (8 - 2)^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8$ exactly.',
                'Hence three tangents (two direct of length 8, one shared at the touch point), and the transverse pair has merged into the shared tangent.',
              ],
              answer: 'three tangents; the shared tangent stands at x = 8 perpendicular to the line of centres; direct segment 8',
            },
            {
              q: 'Compute the angle between the two direct tangents and between the two transverse tangents (a) for the witness pair $r_1 = 3$, $r_2 = 1$, $d = 10$, and (b) for $r_1 = 5$, $r_2 = 1$, $d = 12$.',
              solution: [
                'Sol. (a) Direct tilt: $\\arcsin\\bigl(\\tfrac{r_1 - r_2}{d}\\bigr) = \\arcsin(0.2) = 11.5369590^\\circ$, so the direct pair meets at $2 \\times 11.5369590^\\circ = 23.0739181^\\circ$.',
                'Transverse tilt: $\\arcsin(0.4) = 23.5781785^\\circ$, so the transverse pair meets at $47.1563570^\\circ$ — the wider cone at $I$.',
                '(b) Direct: $2\\arcsin\\bigl(\\tfrac{5 - 1}{12}\\bigr) = 2\\arcsin\\bigl(\\tfrac{1}{3}\\bigr) = 2 \\times 19.4712206^\\circ = 38.9424413^\\circ$.',
                'Transverse for (b): $2\\arcsin\\bigl(\\tfrac{6}{12}\\bigr) = 2 \\times 30^\\circ = 60^\\circ$ — the right-angle-shaped cone, since the sum leg is half the distance.',
                'Hence (a) $23.0739181^\\circ$ and $47.1563570^\\circ$; (b) $38.9424413^\\circ$ and $60^\\circ$.',
              ],
              answer: '(a) direct 23.0739181°, transverse 47.1563570°; (b) direct 38.9424413°, transverse 60°',
            },
            {
              q: 'The witness pulleys ($r_1 = 3$, $r_2 = 1$, $d = 10$) drive an open belt, then a crossed belt. Compute both lengths.',
              solution: [
                'Sol. Open belt straights: $2\\sqrt{10^2 - 2^2} = 2\\sqrt{96} = 19.5959179$.',
                'Open belt wraps: contact radius at $\\arcsin(0.2) = 11.5369590^\\circ$ from the tilt, so contact angle $78.4630410^\\circ$; big pulley wraps $360^\\circ - 2 \\times 78.4630410^\\circ = 203.0739181^\\circ$, length $3\\pi \\times \\tfrac{203.0739181}{180} = 10.6329255$; small pulley wraps $156.9260819^\\circ$, length $2.7388768$.',
                'Open total: $19.5959179 + 10.6329255 + 2.7388768 = 32.9677202$.',
                'Crossed belt: straights $2\\sqrt{100 - 16} = 2\\sqrt{84} = 18.3303028$; each pulley wraps $180^\\circ + 2\\arcsin(0.4) = 227.1563570^\\circ$, total wrap $(3 + 1)\\pi \\times \\tfrac{227.1563570}{180} = 15.8585054$.',
                'Crossed total: $18.3303028 + 15.8585054 = 34.1888082$ — the longer strap, as the crossing must wrap extra.',
              ],
              answer: 'open belt 32.9677202; crossed belt 34.1888082',
              figures: [
                {
                  caption: 'The belt drill solved for Exercise 11: the open belt assembled on the witness pulleys — two straight segments of √96 ≈ 9.7980 each, wrap 10.6329255 on the big pulley and 2.7388768 on the small — totalling 32.9677202.',
                  svg: geo77SolBelt('Solution diagram: the open belt around both witness circles with the two straight amber segments and both wrap arcs labelled, and the arithmetic of the sum thirty two point nine six printed below.'),
                },
              ],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'From the internal centre $I$ of the witness pair ($IO_1 = 7.5$, $IO_2 = 2.5$), compute the tangent length to each circle; verify one of them by the power-of-a-point read.',
              solution: [
                'Sol. To circle 1: $\\sqrt{7.5^2 - 3^2} = \\sqrt{56.25 - 9} = \\sqrt{47.25} = \\tfrac{3\\sqrt{21}}{2} \\approx 6.8738642$.',
                'To circle 2: $\\sqrt{2.5^2 - 1^2} = \\sqrt{6.25 - 1} = \\sqrt{5.25} = \\tfrac{\\sqrt{21}}{2} \\approx 2.2912878$.',
                'Two-tangent law at each circle: both transverse tangents from $I$ deliver equal lengths at circle 1, and equal lengths at circle 2 — the pairs the threaded tangents physically are.',
                'Power check (7.5): the signed power of $I$ with respect to circle 1 is $IO_1^2 - r_1^2 = 56.25 - 9 = 47.25$, and the tangent length is its square root $6.8738642$ ✓ — the same number both ways.',
                'Ratio: $6.8738642 : 2.2912878 = 3 : 1 = r_1 : r_2$; hence $\\tfrac{3\\sqrt{21}}{2} \\approx 6.8738642$ and $\\tfrac{\\sqrt{21}}{2} \\approx 2.2912878$.',
              ],
              answer: '3√21/2 ≈ 6.8738642 and √21/2 ≈ 2.2912878; ratio 3 : 1, power check 47.25 ✓',
            },
            {
              q: 'For $r_1 = 3$, $r_2 = 1$ with centre distance $d = 2.1$, count the common tangents and compute the direct segment; then repeat the count at $d = 1.9$. What happens at $d = 2$ exactly?',
              solution: [
                'Sol. Thresholds: $r_1 + r_2 = 4$ and $|r_1 - r_2| = 2.',
                'At $d = 2.1$: $2 < 2.1 < 4$ — intersecting; count two, both direct.',
                'Direct segment: $\\sqrt{2.1^2 - 2^2} = \\sqrt{4.41 - 4} = \\sqrt{0.41} \\approx 0.6403124$ — a short, nearly radial sliver.',
                'At $d = 1.9$: $1.9 < 2$ — nested; count zero, no common tangent of any kind.',
                'At $d = 2$ exactly: internal touch — the direct segment shrinks to $\\sqrt{0} = 0$, both direct tangents collapse onto the single tangent at the touch point: count one. Hence 2.1 → two (segment $\\sqrt{0.41} \\approx 0.6403124$); 1.9 → zero; 2 → one.',
              ],
              answer: 'd = 2.1: two tangents, direct segment √0.41 ≈ 0.6403124; d = 1.9: zero; d = 2: one',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove the transverse-segment formula: for circles of radii $r_1$, $r_2$ with centres $d \\geq r_1 + r_2$ apart, each transverse common tangent cuts a segment of length $\\sqrt{d^2 - (r_1 + r_2)^2}$. Then evaluate on $r_1 = 3$, $r_2 = 1$, $d = 10$ and say why the value must be smaller than the direct segment’s.',
              solution: [
                'Sol. Slide the transverse tangent parallel to itself, perpendicularly, until it passes through $O_2$.',
                'Because the tangent keeps $O_1$ and $O_2$ on opposite sides, the slide AWAY from $O_2$’s side moves the line further from $O_1$: its distance from $O_1$ becomes $r_1 + r_2$ (was $r_1$, and the slide consumed the $r_2$ gap in the unlucky direction).',
                'Let $F$ be the foot of the perpendicular from $O_1$ to the slid line: triangle $O_1FO_2$ is right at $F$ with $|O_1F| = r_1 + r_2$ and hypotenuse $|O_1O_2| = d$.',
                'Pythagoras: $|FO_2| = \\sqrt{d^2 - (r_1 + r_2)^2}$. The contact radii $O_1C_1$, $O_2C_2$ are the same perpendiculars after unsliding, so $|C_1C_2| = |FO_2|$: the formula.',
                'Witness: $\\sqrt{100 - 16} = \\sqrt{84} = 2\\sqrt{21} \\approx 9.1651514$. Smaller than the direct $\\sqrt{96} = 4\\sqrt{6} \\approx 9.7979590$ because $(r_1 + r_2)^2 = 16$ exceeds $(r_1 - r_2)^2 = 4$: bigger leg subtracted, less remains — and at $d = r_1 + r_2$ nothing remains, which is the census again.',
              ],
              answer: '√(d² − (r₁+r₂)²); witness √84 = 2√21 ≈ 9.1651514, shorter than the direct √96 = 4√6 ≈ 9.7979590',
            },
            {
              q: 'The eclipse exercise. From the external centre $E$ of the witness pair, compute the angle each circle subtends, and show that both equal the angle between the direct tangents. State the transit reading.',
              solution: [
                'Sol. Angular size of circle 1 from $E$: the tangent from $E$ touches at distance $\\sqrt{15^2 - 3^2} = 6\\sqrt{6}$, and the half-angle satisfies $\\sin = \\tfrac{3}{15} = \\tfrac{1}{5}$, so the disc subtends $2\\arcsin\\bigl(\\tfrac{3}{15}\\bigr) = 2\\arcsin(0.2) = 23.0739181^\\circ$.',
                'Angular size of circle 2 from $E$: half-angle $\\tfrac{1}{5}$ again, so $2\\arcsin\\bigl(\\tfrac{1}{5}\\bigr) = 23.0739181^\\circ$ — the SAME angle.',
                'The direct tangents are exactly the two grazing sight lines from $E$, one per side of the twin discs, so the angle between them IS the common angular size: $23.0739181^\\circ$, engine-verified.',
                'Why equal had to hold: $E$ divides the centres in ratio $3 : 1 = r_1 : r_2$, so $\\tfrac{r_1}{EO_1} = \\tfrac{r_2}{EO_2}$ — equal size-to-distance ratios, equal angles, the defining property of the similitude centre.',
                'Transit reading: a smaller nearer disc shares the rim of a larger farther one precisely when viewed from a similitude centre; at such a viewpoint an eclipse total, off it the nearer disc’s silhouette either falls short (annular) or overspills (partial).',
              ],
              answer: 'both subtend 2 arcsin(1/5) = 23.0739181°, equal to the direct-tangent angle — the similitude property, seen',
            },
          ],
        },
      ],
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
