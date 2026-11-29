import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c21 = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, light strokes, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / negative verdict
  green: '#16a34a', // structure strokes — boxes, axes, node circles
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  faint: '#5eead4', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const f21 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* mech2B SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const mech2BTxt = (
  x: number, y: number, s: string,
  size = 13, color = c21.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f21}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mech2BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c21.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mech2BDot = (x: number, y: number, color = c21.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const mech2BCircle = (x: number, y: number, r: number, fill: string, stroke: string, w = 2.4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const mech2BHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

const mech2BArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c21.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return mech2BLine(x1, y1, x2, y2, color, w, dash) + mech2BHead(x2, y2, a, color, 8.5)
}

const mech2BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const mech2BArc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** a curved CCW couple arrow around (cx, cy) — free vectors get circles */
const mech2BCouple = (cx: number, cy: number, r: number, color = c21.orange, w = 2.6): string => {
  const a0 = -Math.PI * 0.15, a1 = Math.PI * 1.05
  const hx = cx + r * Math.cos(a1), hy = cy + r * Math.sin(a1)
  return mech2BArc(cx, cy, r, a0, a1, color, w) + mech2BHead(hx, hy, (a1 * 180) / Math.PI + 90, color, 8)
}

/** pin support: triangle apex at (x, y) with hatched ground */
const mech2BPin = (x: number, y: number): string[] => {
  const p: string[] = []
  p.push(`<polygon points="${x},${y} ${x - 13},${y + 20} ${x + 13},${y + 20}" fill="${c21.paper}" stroke="${c21.green}" stroke-width="2.4"/>`)
  p.push(mech2BLine(x - 22, y + 20, x + 22, y + 20, c21.ink, 2.2))
  for (let i = -18; i <= 18; i += 9) p.push(mech2BLine(x + i, y + 20, x + i - 7, y + 29, c21.teal, 1.4))
  return p
}

/** roller support: triangle on two circles with hatched ground */
const mech2BRoller = (x: number, y: number): string[] => {
  const p: string[] = []
  p.push(`<polygon points="${x},${y} ${x - 12},${y + 17} ${x + 12},${y + 17}" fill="${c21.paper}" stroke="${c21.green}" stroke-width="2.4"/>`)
  p.push(mech2BCircle(x - 7, y + 24, 5.5, c21.paper, c21.green, 2))
  p.push(mech2BCircle(x + 7, y + 24, 5.5, c21.paper, c21.green, 2))
  p.push(mech2BLine(x - 22, y + 31, x + 22, y + 31, c21.ink, 2.2))
  for (let i = -18; i <= 18; i += 9) p.push(mech2BLine(x + i, y + 31, x + i - 7, y + 40, c21.teal, 1.4))
  return p
}

/** fixed wall segment at x, from y1 to y2, hatching on the left */
const mech2BWall = (x: number, y1: number, y2: number): string[] => {
  const p: string[] = []
  p.push(mech2BLine(x, y1, x, y2, c21.ink, 3))
  for (let y = y1 + 8; y < y2; y += 16) p.push(mech2BLine(x, y, x - 13, y - 9, c21.teal, 1.4))
  return p
}

/* ------------------------------------------------------------------ */
/* F1 builder — the load-intensity concept: strip, area, centroid      */
/* w(u) = 30 + 180·u(1 − u)(1 + 0.8u) px — a curved, asymmetric        */
/* diagram; the centroid dot sits at the TRUE numeric centroid of the  */
/* drawn curve (∫u w du / ∫w du = 0.516667).                           */
/* ------------------------------------------------------------------ */
const mech2BConcept = (o: { aria: string }): string => {
  const W = 660, H = 372
  const x0 = 70, x1 = 590, yB = 300 // beam line
  const wAt = (u: number): number => 30 + 180 * u * (1 - u) * (1 + 0.8 * u)
  // exact polynomial moments of the drawn curve
  const A = 30 + 180 * (1 / 2 - 0.2 / 3 - 0.8 / 4) // ∫w du = 72
  const M = 30 / 2 + 180 * (1 / 3 - 0.2 / 4 - 0.8 / 5) // ∫u w du = 37.2
  const uBar = M / A
  const xBar = x0 + uBar * (x1 - x0)
  const parts: string[] = []
  // the load area
  const pts: string[] = [`${x0},${yB}`]
  for (let i = 0; i <= 40; i++) {
    const u = i / 40
    pts.push(`${(x0 + u * (x1 - x0)).toFixed(1)},${(yB - wAt(u)).toFixed(1)}`)
  }
  pts.push(`${x1},${yB}`)
  parts.push(`<polygon points="${pts.join(' ')}" fill="${c21.panel}" fill-opacity="0.9" stroke="${c21.green}" stroke-width="2.4"/>`)
  // faint vertical strips hinting at the slicing
  for (let i = 1; i < 10; i++) {
    const u = i / 10
    parts.push(mech2BLine(x0 + u * (x1 - x0), yB - 2, x0 + u * (x1 - x0), yB - wAt(u) + 2, c21.faint, 1.4))
  }
  // the highlighted strip at u = 0.42
  const su = 0.42, sw = 0.055
  const sx = x0 + su * (x1 - x0), sx2 = x0 + (su + sw) * (x1 - x0)
  parts.push(`<rect x="${sx.toFixed(1)}" y="${(yB - wAt(su + sw / 2)).toFixed(1)}" width="${(sx2 - sx).toFixed(1)}" height="${wAt(su + sw / 2).toFixed(1)}" fill="${c21.panel2}" stroke="${c21.amber}" stroke-width="2.2"/>`)
  parts.push(mech2BLine(sx, yB - wAt(su + sw / 2) - 34, sx, yB - wAt(su + sw / 2) - 2, c21.amber, 1.6, '4 3'))
  parts.push(mech2BTxt(sx - 14, yB - wAt(su + sw / 2) - 38, 'strip: force ≈ w(x)·dx', 12, c21.amber, 'end'))
  // the beam
  parts.push(mech2BLine(x0 - 16, yB, x1 + 16, yB, c21.green, 3.2))
  parts.push(mech2BTxt(160, yB + 26, 'beam (rigid body)', 12, c21.tealInk))
  // labels
  parts.push(mech2BTxt(x0 + 24, yB - wAt(0.55) - 12, 'w(x)  N/m', 13, c21.ink, 'start'))
  parts.push(mech2BTxt((x0 + x1) / 2, 64, 'the whole spread replaces by ONE resultant', 13, c21.ink))
  // the resultant arrow through the centroid
  parts.push(mech2BArrow(xBar, 118, xBar, yB - 4, c21.orange, 3.4))
  parts.push(mech2BTxt(xBar, 106, 'R = ∫w dx (the AREA)', 12.5, c21.orange))
  parts.push(mech2BDot(xBar, yB, c21.red, 5))
  parts.push(mech2BTxt(xBar, yB + 44, 'x̄ = ∫x·w dx / ∫w dx', 12.5, c21.red))
  parts.push(mech2BLine(xBar, yB + 8, xBar, yB + 30, c21.red, 1.6, '4 3'))
  parts.push(mech2BTxt((x0 + x1) / 2, H - 12, 'each strip pushes w(x)·dx; the sums fix both the size of R and its line of action', 12, c21.tealInk))
  return mech2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 builder — the standard-shapes panel (rect / triangle / parabola)  */
/* Same w₀ height and same base L in all three panels, so the three    */
/* areas stand in the honest ratio 1 : 1/2 : 2/3.                      */
/* ------------------------------------------------------------------ */
const mech2BShapes = (o: { aria: string }): string => {
  const W = 680, H = 340
  const parts: string[] = []
  const h0 = 130, L = 150, yB = 262
  const centers = [120, 340, 560]
  const titles = ['rectangle', 'triangle (peak at left)', 'parabola w₀(1 − x²/L²)']
  centers.forEach((cx, i) => {
    const xl = cx - L / 2, xr = cx + L / 2
    parts.push(mech2BTxt(cx, 46, titles[i]!, 12.5, c21.ink))
    parts.push(mech2BLine(xl - 12, yB, xr + 12, yB, c21.green, 3))
    // vertical intensity arrows inside each shape
    if (i === 0) {
      parts.push(`<rect x="${xl}" y="${yB - h0}" width="${L}" height="${h0}" fill="${c21.panel}" stroke="${c21.green}" stroke-width="2.2"/>`)
      for (let k = 0; k < 4; k++) {
        const ax = xl + 18 + k * ((L - 36) / 3)
        parts.push(mech2BArrow(ax, yB - h0 + 6, ax, yB - 6, c21.amber, 1.8))
      }
      parts.push(mech2BTxt(xl - 10, yB - h0 + 6, 'w₀', 12.5, c21.ink, 'end'))
      parts.push(mech2BArrow(cx, 108, cx, yB - 5, c21.orange, 3.2))
      parts.push(mech2BTxt(cx, 96, 'R = w₀L', 12.5, c21.orange))
      parts.push(mech2BTxt(cx, 308, 'at L/2', 12, c21.tealInk))
    } else if (i === 1) {
      parts.push(`<polygon points="${xl},${yB - h0} ${xl},${yB} ${xr},${yB}" fill="${c21.panel}" stroke="${c21.green}" stroke-width="2.2"/>`)
      for (let k = 0; k < 4; k++) {
        const u = 0.14 + k * 0.21
        const ax = xl + u * L
        parts.push(mech2BArrow(ax, yB - h0 * (1 - u) + 5, ax, yB - 5, c21.amber, 1.8))
      }
      parts.push(mech2BTxt(xl - 10, yB - h0 + 6, 'w₀', 12.5, c21.ink, 'end'))
      const xc = xl + L / 3
      parts.push(mech2BArrow(xc, 108, xc, yB - 5, c21.orange, 3.2))
      parts.push(mech2BTxt(xc, 96, 'R = w₀L/2', 12.5, c21.orange))
      parts.push(mech2BTxt(xc, 308, 'at L/3 from the peak', 12, c21.tealInk))
    } else {
      const ptsP: string[] = [`${xl},${yB}`]
      for (let k = 0; k <= 30; k++) {
        const u = k / 30
        ptsP.push(`${(xl + u * L).toFixed(1)},${(yB - h0 * (1 - u * u)).toFixed(1)}`)
      }
      ptsP.push(`${xr},${yB}`)
      parts.push(`<polygon points="${ptsP.join(' ')}" fill="${c21.panel}" stroke="${c21.green}" stroke-width="2.2"/>`)
      for (let k = 0; k < 4; k++) {
        const u = 0.16 + k * 0.2
        const ax = xl + u * L
        parts.push(mech2BArrow(ax, yB - h0 * (1 - u * u) + 5, ax, yB - 5, c21.amber, 1.8))
      }
      parts.push(mech2BTxt(xl - 10, yB - h0 + 6, 'w₀', 12.5, c21.ink, 'end'))
      const xc = xl + (3 * L) / 8
      parts.push(mech2BArrow(xc, 108, xc, yB - 5, c21.orange, 3.2))
      parts.push(mech2BTxt(xc, 96, 'R = 2w₀L/3', 12.5, c21.orange))
      parts.push(mech2BTxt(xc, 308, 'at 3L/8 from the peak', 12, c21.tealInk))
    }
    parts.push(mech2BTxt(cx, 286, 'L', 12, c21.tealInk))
  })
  parts.push(mech2BTxt(W / 2, H - 10, 'areas in the ratio 1 : 1/2 : 2/3 — same w₀ and L throughout', 12, c21.tealInk))
  return mech2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F3 builder — the signature beam: uniform 600 N/m on [0, 4] plus a   */
/* triangular block peaking at 1200 N/m at x = 4 and falling to zero   */
/* at B. Everything computed: 70 px/m, 0.09 px per N/m.                */
/* ------------------------------------------------------------------ */
const mech2BSignature = (o: { aria: string }): string => {
  const W = 720, H = 470
  const x0 = 90, s = 70, yB = 300 // 70 px per metre
  const kH = 0.09 // px per N/m
  const xm = (m: number): number => x0 + m * s
  const parts: string[] = []
  // the two load blocks
  parts.push(`<rect x="${xm(0)}" y="${yB - 600 * kH}" width="${4 * s}" height="${600 * kH}" fill="${c21.panel}" stroke="${c21.green}" stroke-width="2.2"/>`)
  for (let k = 0; k < 5; k++) {
    const ax = xm(0.35 + k * 0.82)
    parts.push(mech2BArrow(ax, yB - 600 * kH + 5, ax, yB - 5, c21.amber, 1.8))
  }
  parts.push(`<polygon points="${xm(4)},${yB - 1200 * kH} ${xm(4)},${yB} ${xm(8)},${yB}" fill="${c21.panel2}" stroke="${c21.green}" stroke-width="2.2"/>`)
  for (let k = 0; k < 4; k++) {
    const u = 0.16 + k * 0.21
    const ax = xm(4 + u * 4)
    const h = 1200 * kH * (1 - u)
    parts.push(mech2BArrow(ax, yB - h + 4, ax, yB - 5, c21.amber, 1.8))
  }
  parts.push(mech2BTxt(xm(2), yB - 600 * kH - 12, '600 N/m', 12, c21.ink))
  parts.push(mech2BTxt(xm(4) + 10, yB - 1200 * kH - 10, '1200 N/m', 12, c21.ink, 'start'))
  // the beam
  parts.push(mech2BLine(xm(0), yB, xm(8), yB, c21.green, 3.4))
  parts.push(...mech2BPin(xm(0), yB))
  parts.push(...mech2BRoller(xm(8), yB))
  parts.push(mech2BTxt(xm(0) - 14, yB - 12, 'A', 13, c21.ink, 'end'))
  parts.push(mech2BTxt(xm(8) + 14, yB - 12, 'B', 13, c21.ink, 'start'))
  // the two resultants (arrows 152 -> 296)
  parts.push(mech2BArrow(xm(2), 152, xm(2), yB - 4, c21.orange, 3.2))
  parts.push(mech2BTxt(xm(2), 128, 'R₁ = 2400 N', 12.5, c21.orange))
  parts.push(mech2BTxt(xm(2), 144, '(at 2 m)', 11.5, c21.orange))
  parts.push(mech2BArrow(xm(16 / 3), 152, xm(16 / 3), yB - 4, c21.orange, 3.2))
  parts.push(mech2BTxt(xm(16 / 3), 128, 'R₂ = 2400 N', 12.5, c21.orange))
  parts.push(mech2BTxt(xm(16 / 3), 144, '(at 16/3 m)', 11.5, c21.orange))
  // the reactions through the supports
  parts.push(mech2BArrow(xm(0), 388, xm(0), yB + 2, c21.red, 3.2))
  parts.push(mech2BTxt(xm(0), 404, 'R_A = 2600 N', 12.5, c21.red))
  parts.push(mech2BArrow(xm(8), 388, xm(8), yB + 2, c21.red, 3.2))
  parts.push(mech2BTxt(xm(8), 404, 'R_B = 2200 N', 12.5, c21.red))
  // dimension line
  parts.push(mech2BLine(xm(0), 430, xm(8), 430, c21.teal, 1.6))
  parts.push(mech2BLine(xm(0), 424, xm(0), 436, c21.teal, 1.6))
  parts.push(mech2BLine(xm(4), 424, xm(4), 436, c21.teal, 1.6))
  parts.push(mech2BLine(xm(8), 424, xm(8), 436, c21.teal, 1.6))
  parts.push(mech2BTxt(xm(2), 450, '4 m', 12, c21.tealInk))
  parts.push(mech2BTxt(xm(6), 450, '4 m', 12, c21.tealInk))
  parts.push(mech2BTxt(xm(4), 64, 'the signature beam: 8 m span, pin at A, roller at B', 13, c21.ink))
  parts.push(mech2BTxt(xm(4), 84, 'uniform block + falling triangle: R_A = 2600 N, R_B = 2200 N', 12, c21.tealInk))
  return mech2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 builder — the cantilever triangle: 0 at the wall rising to       */
/* 1200 N/m at the tip over 3 m. R = 1800 N at 2 m; M_A = 3600 N·m.    */
/* ------------------------------------------------------------------ */
const mech2BCantileverTri = (o: { aria: string }): string => {
  const W = 640, H = 380
  const x0 = 110, s = 120, yB = 260, kH = 0.09
  const xm = (m: number): number => x0 + m * s
  const parts: string[] = []
  parts.push(...mech2BWall(x0, 120, 330))
  parts.push(`<polygon points="${xm(0)},${yB} ${xm(3)},${yB} ${xm(3)},${yB - 1200 * kH}" fill="${c21.panel}" stroke="${c21.green}" stroke-width="2.2"/>`)
  for (let k = 0; k < 4; k++) {
    const u = 0.18 + k * 0.21
    const ax = xm(u * 3)
    parts.push(mech2BArrow(ax, yB - 1200 * kH * u + 4, ax, yB - 5, c21.amber, 1.8))
  }
  parts.push(mech2BLine(xm(0), yB, xm(3), yB, c21.green, 3.4))
  parts.push(mech2BTxt(xm(3) + 12, yB - 1200 * kH - 6, '1200 N/m', 12, c21.ink, 'start'))
  parts.push(mech2BArrow(xm(2), 120, xm(2), yB - 4, c21.orange, 3.2))
  parts.push(mech2BTxt(xm(2), 108, 'R = 1800 N', 12.5, c21.orange))
  parts.push(mech2BTxt(xm(2), 92, '(at 2 m from the wall)', 11.5, c21.orange))
  parts.push(mech2BCouple(74, 232, 26, c21.red))
  parts.push(mech2BTxt(124, 178, 'M_A = 3600 N·m', 12, c21.red, 'start'))
  parts.push(mech2BArrow(xm(0) + 18, 330, xm(0) + 18, yB + 2, c21.red, 3))
  parts.push(mech2BTxt(xm(0) + 18, 350, 'A_y = 1800 N', 12, c21.red))
  // dimensions
  parts.push(mech2BLine(xm(0), 300, xm(3), 300, c21.teal, 1.6))
  parts.push(mech2BLine(xm(0), 294, xm(0), 306, c21.teal, 1.6))
  parts.push(mech2BLine(xm(2), 294, xm(2), 306, c21.teal, 1.6))
  parts.push(mech2BLine(xm(3), 294, xm(3), 306, c21.teal, 1.6))
  parts.push(mech2BTxt(xm(1), 320, '2 m', 12, c21.tealInk))
  parts.push(mech2BTxt(xm(2.5), 320, '1 m', 12, c21.tealInk))
  parts.push(mech2BTxt(W / 2, 44, 'the cantilever triangle: fixed at the wall, loaded 0 to 1200 N/m', 13, c21.ink))
  parts.push(mech2BTxt(W / 2, H - 12, 'M_A = R·(2 m) = 1800·2 = 3600 N·m — the fixed end carries the whole moment', 12, c21.tealInk))
  return mech2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F5 builder — the trapezoid double split: 750 -> 300 N/m over 5 m,   */
/* split as rectangle + triangle (left) and as two triangles (right).  */
/* Both splits land the resultant at x̄ = 15/7 m from the steep end.    */
/* ------------------------------------------------------------------ */
const mech2BTrapezoid = (o: { aria: string; note?: string }): string => {
  const W = 700, H = 392
  const yB = 280, s = 50, kH = 0.12 // 50 px/m, 0.12 px per N/m
  const parts: string[] = []
  parts.push(mech2BTxt(W / 2, 40, 'the trapezoid 750 N/m → 300 N/m over 5 m, split two ways', 13, c21.ink))
  const drawPanel = (x0: number, mode: 1 | 2): void => {
    const xEnd = x0 + 5 * s
    const hSteep = 750 * kH, hShallow = 300 * kH
    if (mode === 1) {
      parts.push(`<rect x="${x0}" y="${yB - hShallow}" width="${5 * s}" height="${hShallow}" fill="${c21.panel}" stroke="${c21.green}" stroke-width="2.2"/>`)
      parts.push(`<polygon points="${x0},${yB - hSteep} ${xEnd},${yB - hShallow} ${x0},${yB - hShallow}" fill="${c21.panel2}" stroke="${c21.green}" stroke-width="2.2"/>`)
    } else {
      parts.push(`<polygon points="${x0},${yB - hSteep} ${xEnd},${yB} ${x0},${yB}" fill="${c21.panel}" stroke="${c21.green}" stroke-width="2.2"/>`)
      parts.push(`<polygon points="${x0},${yB} ${xEnd},${yB - hShallow} ${xEnd},${yB}" fill="${c21.panel2}" stroke="${c21.green}" stroke-width="2.2"/>`)
    }
    parts.push(mech2BLine(x0 - 10, yB, xEnd + 10, yB, c21.green, 3))
    parts.push(mech2BTxt(x0 - 8, yB - hSteep + 4, '750', 11.5, c21.ink, 'end'))
    parts.push(mech2BTxt(xEnd + 8, yB - hShallow + 4, '300', 11.5, c21.ink, 'start'))
    // the split resultants, labelled in two rows under the beam
    const row = (m: number, label: string, y: number): void => {
      const x = x0 + m * s
      parts.push(mech2BDot(x, yB, c21.amber, 4))
      parts.push(mech2BLine(x, yB + 4, x, y - 12, c21.amber, 1.6, '4 3'))
      parts.push(mech2BTxt(x, y, label, 11.5, c21.amber))
    }
    if (mode === 1) {
      row(5 / 3, '1125 N at 5/3 m', yB + 34)
      row(2.5, '1500 N at 2.5 m', yB + 56)
    } else {
      row(5 / 3, '1875 N at 5/3 m', yB + 34)
      row(10 / 3, '750 N at 10/3 m', yB + 56)
    }
    // the combined resultant at 15/7
    const xBar = x0 + (15 / 7) * s
    parts.push(mech2BArrow(xBar, 128, xBar, yB - 4, c21.orange, 3.2))
    parts.push(mech2BTxt(xBar, 116, 'R = 2625 N', 12.5, c21.orange))
    parts.push(mech2BTxt(xBar, 100, 'at x̄ = 15/7 m', 11.5, c21.orange))
    parts.push(mech2BDot(xBar, yB, c21.red, 4.5))
  }
  drawPanel(60, 1)
  drawPanel(390, 2)
  parts.push(mech2BTxt(185, 70, 'split 1: rectangle + triangle', 12.5, c21.ink))
  parts.push(mech2BTxt(515, 70, 'split 2: two triangles', 12.5, c21.ink))
  parts.push(mech2BTxt(W / 2, H - 12, o.note ?? 'both splits: R = 2625 N at x̄ = 15/7 from the steep end (20/7 from shallow)', 12, c21.tealInk))
  return mech2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S1 builder — the mixed-beam replacement FBD (Exercise 6): the       */
/* signature beam reduced to two point loads plus the reactions.       */
/* ------------------------------------------------------------------ */
const mech2BReplace = (o: { aria: string }): string => {
  const W = 710, H = 360
  const x0 = 90, s = 70, yB = 220
  const xm = (m: number): number => x0 + m * s
  const parts: string[] = []
  parts.push(mech2BLine(xm(0), yB, xm(8), yB, c21.green, 3.4))
  parts.push(...mech2BPin(xm(0), yB))
  parts.push(...mech2BRoller(xm(8), yB))
  parts.push(mech2BTxt(xm(0) - 14, yB - 12, 'A', 13, c21.ink, 'end'))
  parts.push(mech2BTxt(xm(8) + 14, yB - 12, 'B', 13, c21.ink, 'start'))
  parts.push(mech2BArrow(xm(2), 130, xm(2), yB - 4, c21.orange, 3.2))
  parts.push(mech2BTxt(xm(2), 118, 'R₁ = 2400 N (at 2 m)', 12.5, c21.orange))
  parts.push(mech2BArrow(xm(16 / 3), 130, xm(16 / 3), yB - 4, c21.orange, 3.2))
  parts.push(mech2BTxt(xm(16 / 3), 118, 'R₂ = 2400 N (at 16/3 m)', 12.5, c21.orange))
  parts.push(mech2BArrow(xm(0), 300, xm(0), yB + 2, c21.red, 3.2))
  parts.push(mech2BTxt(xm(0), 318, 'R_A = 2600 N', 12.5, c21.red))
  parts.push(mech2BArrow(xm(8), 300, xm(8), yB + 2, c21.red, 3.2))
  parts.push(mech2BTxt(xm(8), 318, 'R_B = 2200 N', 12.5, c21.red))
  parts.push(mech2BTxt(W / 2 - 35, 60, 'the replacement free-body diagram: two point loads, two reactions', 12.5, c21.ink))
  parts.push(mech2BTxt(W / 2 - 35, 348, 'check ΣM_B: 2600·8 = 20800 = 2400·6 + 2400·8/3 — the other support closes it', 12, c21.tealInk))
  return mech2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S2 builder — the parabolic spandrel (Exercise 3): w = 2400(1 − x²/L²)*/
/* over 4 m with the integration strip and R = 6400 N at 3L/8 = 1.5 m. */
/* ------------------------------------------------------------------ */
const mech2BSpandrel = (o: { aria: string }): string => {
  const W = 660, H = 372
  const x0 = 100, s = 120, yB = 300, kH = 0.045
  const xm = (m: number): number => x0 + m * s
  const wAt = (m: number): number => 2400 * (1 - (m / 4) ** 2)
  const parts: string[] = []
  const pts: string[] = [`${xm(0)},${yB}`]
  for (let k = 0; k <= 32; k++) {
    const m = (k / 32) * 4
    pts.push(`${xm(m).toFixed(1)},${(yB - wAt(m) * kH).toFixed(1)}`)
  }
  pts.push(`${xm(4)},${yB}`)
  parts.push(`<polygon points="${pts.join(' ')}" fill="${c21.panel}" stroke="${c21.green}" stroke-width="2.4"/>`)
  // the integration strip at x = 1.2 m
  const sm = 1.2, smW = 0.18
  parts.push(`<rect x="${xm(sm)}" y="${(yB - wAt(sm + smW / 2) * kH).toFixed(1)}" width="${(smW * s).toFixed(1)}" height="${(wAt(sm + smW / 2) * kH).toFixed(1)}" fill="${c21.panel2}" stroke="${c21.amber}" stroke-width="2.2"/>`)
  parts.push(mech2BLine(xm(0), yB, xm(4), yB, c21.green, 3.2))
  parts.push(mech2BTxt(180, 322, 'strip w(x)·dx', 12, c21.amber))
  parts.push(mech2BTxt(xm(4) + 16, yB + 6, 'L = 4 m', 12, c21.tealInk, 'start'))
  parts.push(mech2BTxt(xm(0) + 6, 182, 'w₀ = 2400 N/m', 12, c21.ink, 'end'))
  parts.push(mech2BTxt(150, 156, 'w = w₀(1 − x²/L²)', 12.5, c21.ink, 'start'))
  parts.push(mech2BArrow(xm(1.5), 122, xm(1.5), yB - 4, c21.orange, 3.2))
  parts.push(mech2BTxt(xm(1.5), 110, 'R = 2w₀L/3 = 6400 N', 12.5, c21.orange))
  parts.push(mech2BTxt(xm(1.5), 94, 'at 3L/8 = 1.5 m from the peak', 11.5, c21.orange))
  parts.push(mech2BDot(xm(1.5), yB, c21.red, 4.5))
  parts.push(mech2BTxt(W / 2, 46, 'the parabolic spandrel: strip areas sum to the area, strip moments to the moment', 12.5, c21.ink))
  parts.push(mech2BTxt(W / 2, H - 12, '∫w dx = 2w₀L/3 = 6400 N and ∫x·w dx / ∫w dx = 3L/8 = 1.5 m — both by exact integration', 12, c21.tealInk))
  return mech2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S4 builder — the cantilever + couple (Exercise 8): uniform 500 N/m   */
/* over 4 m with a 600 N·m CCW couple at midspan; M_A = 4600 N·m.      */
/* ------------------------------------------------------------------ */
const mech2BCantCouple = (o: { aria: string }): string => {
  const W = 660, H = 384
  const x0 = 110, s = 120, yB = 260, kH = 0.09
  const xm = (m: number): number => x0 + m * s
  const parts: string[] = []
  parts.push(...mech2BWall(x0, 120, 340))
  parts.push(`<rect x="${xm(0)}" y="${yB - 500 * kH}" width="${4 * s}" height="${500 * kH}" fill="${c21.panel}" stroke="${c21.green}" stroke-width="2.2"/>`)
  for (let k = 0; k < 5; k++) {
    const ax = xm(0.35 + k * 0.82)
    parts.push(mech2BArrow(ax, yB - 500 * kH + 5, ax, yB - 5, c21.amber, 1.8))
  }
  parts.push(mech2BLine(xm(0), yB, xm(4), yB, c21.green, 3.4))
  parts.push(mech2BTxt(xm(2), yB - 500 * kH - 12, '500 N/m over 4 m', 12, c21.ink))
  parts.push(mech2BArrow(xm(2), 150, xm(2), yB - 4, c21.orange, 3.2))
  parts.push(mech2BTxt(xm(2), 138, 'R = 2000 N (at 2 m)', 12.5, c21.orange))
  parts.push(mech2BCouple(462, 208, 24, c21.orange))
  parts.push(mech2BTxt(462, 166, 'M = 600 N·m (a free vector)', 12, c21.orange))
  parts.push(mech2BCouple(74, 232, 26, c21.red))
  parts.push(mech2BTxt(124, 178, 'M_A = 4600 N·m', 12, c21.red, 'start'))
  parts.push(mech2BArrow(xm(0) + 18, 330, xm(0) + 18, yB + 2, c21.red, 3))
  parts.push(mech2BTxt(xm(0) + 18, 350, 'A_y = 2000 N', 12, c21.red))
  parts.push(mech2BLine(xm(0) + 40, 302, xm(4), 302, c21.teal, 1.6))
  parts.push(mech2BLine(xm(4), 296, xm(4), 308, c21.teal, 1.6))
  parts.push(mech2BTxt(xm(2.2), 322, '4 m', 12, c21.tealInk))
  parts.push(mech2BTxt(W / 2, 44, 'the couple rides through to the wall unchanged', 12.5, c21.ink))
  parts.push(mech2BTxt(W / 2, H - 12, 'M_A = 2000·2 + 600 = 4600 N·m — resultants multiply by their arms; couples do not', 12, c21.tealInk))
  return mech2BSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* LESSON 2.2 — Distributed Loads and Their Resultants                 */
/* ================================================================== */
export const lessonMech202: Lesson = {
  id: 'mech-distributed-loads-and-their-resultants',
  number: '2.2',
  title: 'Distributed Loads and Their Resultants',
  concepts: [
    'distributed load',
    'load intensity',
    'resultant',
    'centroid of the load diagram',
    'triangular load',
    'trapezoidal load',
    'line of action',
    'equivalent system',
  ],
  objectives: [
    'Define load intensity $w(x)$ and state the two reduction integrals — the resultant as the AREA of the load diagram, its line of action through the centroid',
    'Derive and memorise the rectangle and triangle receipts, and recover every other shape by splitting it into those two',
    'Replace a mixed distributed load by its resultants and solve for pin and roller reactions with the equilibrium machine of Lesson 2.1',
    'Compute cantilever fixed-end moments from resultants, with applied couples riding through unchanged',
    'Split a trapezoid both ways and prove the two splits agree on the resultant and its line of action',
    'Recognise where the resultant trick is exact — external reactions of a rigid body — and where it fails: internal shear and bending keep the real $w(x)$',
  ],
  prerequisites: ['mech-moments-couples-and-their-algebra'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'No real load is a point' },
    {
      kind: 'para',
      text: 'Snow settles on a roof without asking where the point of application is. Sand piles on a floor slab, wind pushes on a whole wall face, water presses along the entire depth of a dam — and not one of these loads acts at a single mathematical point. Yet everything you have built so far in this book — resultants, moments, free-body diagrams, the equilibrium equations — was phrased for forces that DO act at points. The bridge between the two is this lesson\u2019s single idea: a distributed load, spread over a length, can be replaced by ONE resultant force of the right size acting on the right line of action. After the replacement, the whole machine of Chapter 1 and Lesson 2.1 runs unchanged.',
    },
    {
      kind: 'para',
      text: 'The replacement is not a rough sketch; it is exact, and the reason it is exact is geometry. A load spread along a beam with intensity $w(x)$ newtons per metre draws a PICTURE — the load-intensity diagram, height $w$ above each point of the span. The total force delivered by the load is the area of that picture, and the line of action of the single force that could replace it passes through the centroid of that picture. So the statics of distributed loads is secretly the geometry of areas and centroids: compute an area, locate a centroid, drop one arrow. The mathematicians\u2019 centroid machinery and the engineers\u2019 beam problems turn out to be the same subject wearing two coats.',
    },
    {
      kind: 'para',
      text: 'The numbers in this lesson are chosen the way this book always chooses them: so that the arithmetic stays exact. The rectangle witness is $800\\,\\text{N/m}$ over $6\\,\\text{m}$ — a resultant of $4800\\,\\text{N}$, which corresponds to a mass of about $489.463782\\,\\text{kg}$ at standard gravity, acting at the midspan $3\\,\\text{m}$ mark. The triangle witness is $900\\,\\text{N/m}$ over the same $6\\,\\text{m}$ — resultant $2700\\,\\text{N}$ acting one-third of the span from the peak. The signature beam mixes a uniform block and a triangular block on one $8\\,\\text{m}$ span and closes with integer reactions $2600\\,\\text{N}$ and $2200\\,\\text{N}$. Every one of these numbers was recomputed by exact rational arithmetic before a single sentence of prose was allowed to quote it.',
    },
    {
      kind: 'para',
      text: 'One honest caveat belongs in the opening, not the footnote, because it separates statics from the subject that comes after it. Replacing a distributed load by its resultant is exact for the EXTERNAL behaviour of a rigid body — the reactions at supports come out identically. It is FALSE for internal effects: the shear and bending inside the beam depend on how the load is actually spread, and a resultant that matches the reactions will not match the internal forces. Strength of Materials therefore keeps $w(x)$ as a function and differentiates it. This lesson gives you the reduction that is legitimate — and tells you clearly where it stops being legitimate.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'What the replacement buys you',
      text: 'The point of reducing a spread load to one arrow is ECONOMY OF THOUGHT: the snow-laden roof, the sand-covered slab and the wind-pushed wall all become a point force on a line of action, and the support reactions follow from the three equations you already own. The point of keeping the load as a function is INTERNAL honesty: shear, bending and deflection feel the spread. An engineer who knows both — and knows WHICH question is being asked — is equipped for both subjects.',
    },
    /* -------------------------------------------------------------- */
    /* 2. load intensity and the resultant                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Load intensity and the resultant' },
    {
      kind: 'para',
      text: 'Fix the vocabulary first. A load distributed along a line — a beam, a shaft, a wall bracket — is described by its INTENSITY: the force per unit length at each point of the span. If the beam runs along an $x$-axis from $0$ to $L$, the intensity is a function $w(x)$, measured in newtons per metre, and its graph above the span is the load-intensity diagram. A uniform load has $w(x) = w_0$, a constant: the diagram is a rectangle, and engineers say \u201cuniformly distributed load\u201d, often abbreviated UDL. A linearly varying load draws a triangle or a trapezoid; a curved law draws a curve. The language of this lesson applies to all of them at once.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Distributed load and its resultant',
      text: 'A load is said to be DISTRIBUTED over a span $[0, L]$ when force is delivered continuously along the span with intensity $w(x)$ force per unit length. Its RESULTANT is the single force $R$ that delivers the same total force and the same total moment about every point of the span. Thus, $R = \\int_0^L w(x)\\,dx$, acting at $\\bar{x} = \\int_0^L x\\,w(x)\\,dx \\big/ \\int_0^L w(x)\\,dx$ through the centroid of the load diagram.',
    },
    {
      kind: 'para',
      text: 'Read the definition twice, because both halves carry one physical statement each. The size of the resultant is the AREA of the diagram: each metre of span contributes $w(x)$ newtons per metre times one metre, and the areas add. The position of the resultant is the CENTROID of the diagram: the line of action passes through the balance point of the area, exactly as a cardboard cut-out of the diagram would balance on a knife edge at that $x$. These two statements deserve a proper derivation — they are the engine of everything that follows, and Varignon\u2019s theorem from Lesson 2.1 does the heavy lifting.',
    },
    {
      kind: 'derivation',
      title: 'The resultant as area, the line of action as centroid',
      statement: 'For a load of intensity $w(x)$ on $[0, L]$, show that the replacement force has magnitude $R = \\int_0^L w(x)\\,dx$ and acts at $\\bar{x} = \\int_0^L x\\,w(x)\\,dx / \\int_0^L w(x)\\,dx$, measured from the left end.',
      steps: [
        { label: 'Slice the load into strips', formula: '\\Delta F \\approx w(x)\\,\\Delta x', explanation: 'Cut the span into short pieces of length $\\Delta x$. Over each piece the intensity is nearly constant, so the piece carries a force $w(x)\\,\\Delta x$ — the area of a thin vertical strip of the diagram.' },
        { label: 'Match the total force', formula: 'R = \\lim \\sum w(x)\\,\\Delta x = \\int_0^L w(x)\\,dx', explanation: 'The resultant must deliver the same total force as all the strips together. The sum of strip areas is the area under the intensity curve — the integral. SIZE fixed.' },
        { label: 'Match the moment about the left end', formula: '\\sum x\\,w(x)\\,\\Delta x \\to \\int_0^L x\\,w(x)\\,dx', explanation: 'Each strip acts at its own station $x$, contributing moment $x \\cdot w(x)\\,\\Delta x$ about the left end. This is Varignon from Lesson 2.1 doing the bookkeeping strip by strip.' },
        { label: 'Let the resultant carry the same moment', formula: '\\bar{x}\\,R = \\int_0^L x\\,w(x)\\,dx', explanation: 'A single force $R$ at station $\\bar{x}$ contributes moment $\\bar{x} R$. Equivalence of the two systems about the left end demands equality — and by the same argument about EVERY point, which is what makes the replacement a true equivalent system.' },
        { label: 'Divide', formula: '\\bar{x} = \\frac{\\int_0^L x\\,w(x)\\,dx}{\\int_0^L w(x)\\,dx}', explanation: 'The station of the resultant is the area-moment divided by the area — precisely the x-coordinate of the CENTROID of the load diagram, the same quotient that defines the centroid of a plane area.' },
      ],
      result: 'Thus a distributed load of intensity $w(x)$ is replaced, for external purposes, by a single force equal to the AREA of the load diagram acting through the diagram\u2019s CENTROID: $R = \\int w\\,dx$ at $\\bar{x} = \\int x w\\,dx / \\int w\\,dx$. The two integrals are the whole theory; every shape formula in this lesson is one of them evaluated.',
    },
    {
      kind: 'equation',
      latex: 'R = \\int_0^L w(x)\\,dx \\qquad \\text{(the resultant is the area of the load diagram)}',
      note: 'Units: $w$ in N/m times $dx$ in m gives newtons — an area in diagram units IS a force.',
    },
    {
      kind: 'equation',
      latex: '\\bar{x} = \\frac{\\int_0^L x\\,w(x)\\,dx}{\\int_0^L w(x)\\,dx} \\qquad \\text{(the line of action through the centroid)}',
      note: 'Measured from the left end; the numerator is the first moment of the load area about that end.',
    },
    {
      kind: 'para',
      text: 'The figure below shows the whole argument as one picture: a curved intensity law, one highlighted strip carrying $w(x)\\,dx$, the total area shaded as the resultant $R$, and the centroid dot fixing where $R$ must act. Nothing in the picture depends on the particular curve — swap in any $w(x)$ and only the numbers change, never the two integrals.',
    },
    {
      kind: 'figure',
      caption: 'The load intensity concept. A spread load of intensity w(x) N/m draws a diagram over the span; one highlighted strip of width dx carries force w(x)·dx. The resultant R equals the whole shaded area, ∫w dx, and its line of action passes through the centroid of the diagram at x̄ = ∫x·w dx / ∫w dx — the balance point of the drawn area, marked by the red dot. Strip forces add to the area; strip moments add to the moment that fixes the station.',
      svg: mech2BConcept({ aria: 'A beam carrying a curved distributed load: one strip of the load diagram is highlighted and labelled w of x times dx, the whole area is labelled R equals the integral of w dx, and the resultant arrow acts through the centroid point marked x bar.' }),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The rigidity caveat — read before using R anywhere',
      text: 'The area-and-centroid replacement is EXACT for the external effects on a rigid body: reactions at supports, moments about outside points, the whole equilibrium machine. It is FALSE for internal effects. The shear just inside a support, the bending moment at midspan, the deflection curve — all of these depend on where the load actually sits, not merely on its resultant. Strength of Materials therefore refuses the trick and keeps $w(x)$ as a living function: shear is its integral, load its derivative. Use the resultant for reactions; never use it to shortcut an internal force diagram.',
    },
    {
      kind: 'para',
      text: 'A note on where this sits in the library. The integrals above are first moments of area — the geometry book develops them for their own sake, and Lesson 2.1 built the moment machinery ($\\Sigma M$, Varignon, couples) that the derivation just spent. The honest forward pointer is to strength of materials, where the same $w(x)$ reappears as the source term of the shear and bending equations; the resultant trick stops working exactly there, and the reason — internal effects feel the spread — is the caveat above. Nothing in between is needed: with the two integrals in hand, you can already solve every reaction problem in this lesson.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the standard shapes and their receipts                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The standard shapes and their receipts' },
    {
      kind: 'para',
      text: 'Because the resultant is an area and the line of action a centroid, every standard load shape reduces to two geometry facts. You do not need many shapes — in fact you need exactly TWO cold: the rectangle and the triangle. Every other diagram in this lesson, including the parabola and every trapezoid, is either integrated once on the spot or split into rectangles and triangles. The table collects the receipts this section derives; the witness column gives the worked number this lesson carries for each.',
    },
    {
      kind: 'table',
      caption: 'The standard-shape census — every resultant and line of action derived in this section, with the lesson\u2019s worked witnesses',
      head: ['Shape (peak at left)', 'Resultant R', 'Line of action', 'Witness in this lesson'],
      rows: [
        ['Rectangle: $w_0$ over $L$', '$R = w_0 L$', 'at $L/2$', '$800$ over $6$: $R = 4800$ N at 3 m'],
        ['Triangle: peak $w_0$, zero at right', '$R = \\frac{w_0 L}{2}$', '$L/3$ from the peak ($2L/3$ from zero)', '$900$ over $6$: $R = 2700$ N at 2 m from the peak'],
        ['Parabola: $w = w_0(1 - x^2/L^2)$', '$R = \\frac{2w_0 L}{3}$', '$3L/8$ from the peak', '$2400$ over $4$: $R = 6400$ N at 1.5 m'],
        ['Spandrel: $y = kx^n$', '$A = \\frac{bh}{n+1}$', '$\\frac{(n+1)b}{n+2}$ from the zero end', '$n = 1$ recovers the triangle row'],
        ['Trapezoid: $w_a \\to w_b$ over $L$', '$R = \\frac{(w_a + w_b)L}{2}$', '$\\frac{L(w_a + 2w_b)}{3(w_a + w_b)}$ from the $w_a$ end', '$750 \\to 300$ over $5$: $R = 2625$ N at $15/7$ m'],
        ['Signature beam (mixed)', '$R_1 + R_2 = 4800$ N', 'blocks at 2 m and $16/3$ m', 'reactions $R_B = 2200$ N, $R_A = 2600$ N'],
      ],
    },
    {
      kind: 'para',
      text: 'The rectangle needs no derivation: constant intensity $w_0$ over a span $L$ makes the diagram a rectangle of base $L$ and height $w_0$, so $R = w_0 L$ and the centroid sits at the midspan $L/2$. The triangle deserves the full treatment, because its centroid is the single most misremembered number in this subject — and the exact integration shows WHY the answer is what it is.',
    },
    {
      kind: 'derivation',
      title: 'The triangular load by exact integration',
      statement: 'A load rises from zero at the right end to a peak $w_0$ at the left end of a span $L$ — that is, $w(x) = w_0(1 - x/L)$ on $[0, L]$ with the peak at $x = 0$. Show that $R = w_0 L/2$ acting at $L/3$ from the peak.',
      steps: [
        { label: 'Integrate for the resultant', formula: '\\int_0^L w_0\\left(1 - \\frac{x}{L}\\right) dx = w_0\\left(L - \\frac{L}{2}\\right) = \\frac{w_0 L}{2}', explanation: 'The antiderivative is $x - x^2/(2L)$; evaluating at $L$ leaves $L/2$. The area of the triangle is half the enclosing rectangle — as geometry always said.' },
        { label: 'Integrate for the moment', formula: '\\int_0^L x\\,w_0\\left(1 - \\frac{x}{L}\\right) dx = w_0\\left(\\frac{L^2}{2} - \\frac{L^2}{3}\\right) = \\frac{w_0 L^2}{6}', explanation: 'The antiderivative is $x^2/2 - x^3/(3L)$; evaluating at $L$ gives $L^2/6$. This is the first moment of the load area about the peak end.' },
        { label: 'Divide', formula: '\\bar{x} = \\frac{w_0 L^2/6}{w_0 L/2} = \\frac{L}{3}', explanation: 'The $w_0$ cancels — the centroid location never depends on the scale of the diagram, only on its shape. The station is $L/3$ from the PEAK end.' },
        { label: 'Read it from the far end', formula: 'L - \\frac{L}{3} = \\frac{2L}{3} \\text{ from the zero end}', explanation: 'Measured from the zero end the same point sits at $2L/3$. Two-thirds from the zero end, one-third from the peak: BOTH phrasings describe one dot, and exam questions phrase it either way on purpose.' },
      ],
      result: 'Thus a triangular load of peak $w_0$ over a span $L$ has resultant $R = w_0 L/2$ acting at $L/3$ from the peak, that is $2L/3$ from the zero end. For the witness — $900\\,\\text{N/m}$ over $6\\,\\text{m}$ — the exact receipts are $\\int w\\,dx = 2700\\,\\text{N}$ and $\\bar{x} = 2\\,\\text{m}$ from the peak, $4\\,\\text{m}$ from the zero end.',
    },
    {
      kind: 'para',
      text: 'Say the witness out loud with the ends named, because the naming is where the errors live: the $900\\,\\text{N/m}$ triangle over $6\\,\\text{m}$ gives $R = 2700\\,\\text{N}$ acting $2\\,\\text{m}$ from the peak end — equivalently $4\\,\\text{m}$ from the zero end. The resultant hugs the HEAVY end, as it must: more area sits there. If a solution ever places a triangular resultant at $L/3$ from the ZERO end, it has swapped the ends — the single most common error in this subject, and the one this lesson\u2019s engine was built to catch.',
    },
    {
      kind: 'derivation',
      title: 'The parabolic load and the spandrel law',
      statement: 'A load follows $w = w_0(1 - x^2/L^2)$ on $[0, L]$, peaking at $w_0$ at $x = 0$ and dying to zero at $x = L$. Show that $R = 2w_0 L/3$ acting at $3L/8$ from the peak; then generalise to the spandrel law for $y = kx^n$.',
      steps: [
        { label: 'Integrate for the resultant', formula: '\\int_0^L w_0\\left(1 - \\frac{x^2}{L^2}\\right) dx = w_0\\left(L - \\frac{L}{3}\\right) = \\frac{2w_0 L}{3}', explanation: 'The antiderivative is $x - x^3/(3L^2)$. Two-thirds of the enclosing rectangle survives the parabola — visibly more than the triangle\u2019s one-half, because the parabola stays fat near the peak.' },
        { label: 'Integrate for the moment', formula: '\\int_0^L x\\,w_0\\left(1 - \\frac{x^2}{L^2}\\right) dx = w_0\\left(\\frac{L^2}{2} - \\frac{L^2}{4}\\right) = \\frac{w_0 L^2}{4}', explanation: 'The antiderivative is $x^2/2 - x^4/(4L^2)$. The first moment of the parabolic area about the peak end.' },
        { label: 'Divide', formula: '\\bar{x} = \\frac{w_0 L^2/4}{2w_0 L/3} = \\frac{3L}{8}', explanation: 'Three-eighths of the span from the peak — between the triangle\u2019s $L/3$ and the rectangle\u2019s $L/2$, exactly where a fat-but-tapering shape should balance.' },
        { label: 'Generalise: the spandrel', formula: 'y = kx^n \\text{ on } [0, b]: \\quad A = \\frac{bh}{n+1}, \\quad \\bar{x} = \\frac{(n+1)b}{n+2}', explanation: 'With height $h = kb$ at $x = b$: the area is $\\int_0^b kx^n dx = kb^{n+1}/(n+1) = bh/(n+1)$, and the centroid station is $\\int x \\cdot kx^n dx / A = b(n+1)/(n+2)$, measured from the ZERO end where the curve starts.' },
        { label: 'Check the law against the family', formula: 'n = 0: \\; \\bar{x} = \\tfrac{b}{2}; \\quad n = 1: \\; \\bar{x} = \\tfrac{2b}{3}; \\quad n = 2: \\; \\bar{x} = \\tfrac{3b}{4}', explanation: 'For $n = 0$ the spandrel is the rectangle, centroid at $b/2$ — recovered. For $n = 1$ it is the triangle, centroid at $2b/3$ from the zero end — the triangle receipt read from its zero end, recovered. For $n = 2$ the parabolic spandrel balances at $3b/4$ from the zero end.' },
      ],
      result: 'Thus the parabolic load $w_0(1 - x^2/L^2)$ gives $R = 2w_0 L/3$ at $3L/8$ from the peak; and every power-law spandrel $y = kx^n$ obeys $A = bh/(n+1)$ with centroid $(n+1)b/(n+2)$ from the zero end. For the witness — $2400\\,\\text{N/m}$ over $4\\,\\text{m}$ — the receipts are $R = 2400 \\cdot 8/3 = 6400\\,\\text{N}$ at $3 \\cdot 4/8 = 1.5\\,\\text{m}$ from the peak.',
    },
    {
      kind: 'figure',
      caption: 'The standard shapes panel: rectangle, triangle and parabola drawn with the SAME peak intensity w₀ and the SAME base L, so their areas — and resultants — stand in the honest ratio 1 : 1/2 : 2/3. Each orange arrow is the resultant, placed at the true centroid: L/2 for the rectangle, L/3 from the peak for the triangle, 3L/8 from the peak for the parabola. The triangle\u2019s arrow hugs the heavy end; the parabola\u2019s sits between the two.',
      svg: mech2BShapes({ aria: 'Three load diagrams side by side: a rectangle with resultant at midspan, a triangle with resultant one third of the base from the peak, and a parabola with resultant three eighths of the base from the peak, areas in ratio one, one half and two thirds.' }),
    },
    {
      kind: 'para',
      text: 'For example, run the three witnesses through the receipts: (i) the rectangle $800\\,\\text{N/m}$ over $6\\,\\text{m}$ gives $R = 800 \\times 6 = 4800\\,\\text{N}$ at $3\\,\\text{m}$; (ii) the triangle $900\\,\\text{N/m}$ over $6\\,\\text{m}$ gives $R = 900 \\times 6/2 = 2700\\,\\text{N}$ at $2\\,\\text{m}$ from the peak; (iii) the parabola $2400\\,\\text{N/m}$ over $4\\,\\text{m}$ gives $R = 2400 \\times 2 \\times 4/3 = 6400\\,\\text{N}$ at $1.5\\,\\text{m}$ from the peak. The $4800\\,\\text{N}$ rectangle resultant corresponds to a mass of $489.463782\\,\\text{kg}$ at standard gravity — a heavy room\u2019s worth of snow, carried by one arrow at midspan.',
    },
    {
      kind: 'example',
      title: 'A floor joist carries a uniform load of 800 N/m over its 6 m span. Replace the load by its resultant and state where it acts.',
      steps: [
        'Sol. The diagram is a rectangle of height $800\\,\\text{N/m}$ and base $6\\,\\text{m}$, so the resultant is the area: $R = 800 \\times 6 = 4800\\,\\text{N}$.',
        'The centroid of a rectangle sits at the midspan: $\\bar{x} = 6/2 = 3\\,\\text{m}$ from either end.',
        'So, the replacement is a single downward force of $4800\\,\\text{N}$ at the $3\\,\\text{m}$ mark — at standard gravity this is the weight of about $489.463782\\,\\text{kg}$.',
        'Check by the integrals: $\\int_0^6 800\\,dx = 4800$ and $\\int_0^6 x \\cdot 800\\,dx / 4800 = 800 \\cdot 18/4800 = 3\\,\\text{m}$ — area and centroid agree with the geometry read.',
        'Hence $R = 4800\\,\\text{N}$ acting at $3\\,\\text{m}$.',
      ],
      answer: '$R = 4800$ N acting downward at the midspan, $3$ m from either end',
    },
    {
      kind: 'formula',
      name: 'The resultant of a distributed load',
      latex: 'R = \\int_0^L w(x)\\,dx',
      note: 'The resultant is the AREA of the load-intensity diagram — strip areas $w(x)\\,dx$ summed over the span.',
    },
    {
      kind: 'formula',
      name: 'The line of action through the centroid',
      latex: '\\bar{x} = \\frac{\\int_0^L x\\,w(x)\\,dx}{\\int_0^L w(x)\\,dx}',
      note: 'The station of the resultant is the centroid of the diagram — first moment of the load area over the area.',
    },
    {
      kind: 'formula',
      name: 'Rectangle and triangle resultants',
      latex: 'R = w_0 L \\text{ at } \\tfrac{L}{2}; \\quad R = \\tfrac{w_0 L}{2} \\text{ at } \\tfrac{L}{3} \\text{ from the peak}',
      note: 'The two receipts to memorise cold — every other shape splits into these or integrates by the same two integrals.',
    },
    {
      kind: 'formula',
      name: 'The parabolic resultant',
      latex: 'R = \\frac{2w_0 L}{3} \\text{ at } \\frac{3L}{8} \\text{ from the peak}',
      note: 'For $w = w_0(1 - x^2/L^2)$; the spandrel law $y = kx^n$ gives $A = bh/(n+1)$ at $(n+1)b/(n+2)$ from the zero end.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Two receipts are enough',
      text: 'Resist memorising a zoo of shapes. The rectangle and the triangle — with the triangle\u2019s centroid AT $L/3$ FROM THE PEAK — generate everything: a trapezoid is a rectangle plus a triangle (or two triangles), a parabola integrates once, a truncated curve splits into standard pieces. Examiners know this and construct accordingly; the skill being tested is the SPLIT, not the recall.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the signature beam                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The signature beam' },
    {
      kind: 'para',
      text: 'Now the lesson\u2019s centrepiece: a beam carrying TWO different distributed loads at once, solved end to end with integer arithmetic. The span is $8\\,\\text{m}$, pin-supported at A ($x = 0$) and roller-supported at B ($x = 8$). The load: a uniform $600\\,\\text{N/m}$ block on the left half $[0, 4]$, then a triangular block peaking at $1200\\,\\text{N/m}$ just past midspan — at $x = 4$ — and falling linearly to zero at B. Note the second block\u2019s shape honestly: its peak sits at its LEFT end (the junction), so its centroid lies $L/3 = 4/3\\,\\text{m}$ to the right of that peak.',
    },
    {
      kind: 'example',
      title: 'The signature beam: 8 m span, pin at A, roller at B, uniform 600 N/m on [0, 4] and a triangular block peaking at 1200 N/m at x = 4 falling to zero at B. Find both reactions.',
      steps: [
        'Sol. Replace each block first. The uniform block: $R_1 = 600 \\times 4 = 2400\\,\\text{N}$ at its midspan, $x = 2\\,\\text{m}$.',
        'The triangular block: base $4\\,\\text{m}$, peak $1200\\,\\text{N/m}$ at the junction — so $R_2 = 1200 \\times 4/2 = 2400\\,\\text{N}$ acting $L/3 = 4/3\\,\\text{m}$ from the peak: at $x = 4 + 4/3 = 16/3\\,\\text{m}$.',
        'Now, take moments about A (the pin), which kills $R_A$: $\\Sigma M_A = 0$ gives $R_B \\times 8 = 2400 \\times 2 + 2400 \\times 16/3 = 4800 + 12800 = 17600$.',
        'So, $R_B = 17600/8 = 2200\\,\\text{N}$, and vertical balance gives $R_A = 4800 - 2200 = 2600\\,\\text{N}$.',
        'Check by moments about B, the OTHER support: $R_A \\times 8 = 2600 \\times 8 = 20800$, and the loads give $2400 \\times (8 - 2) + 2400 \\times (8 - 16/3) = 14400 + 2400 \\times 8/3 = 14400 + 6400 = 20800$ — the two sides agree exactly.',
        'Hence $R_A = 2600\\,\\text{N}$ and $R_B = 2200\\,\\text{N}$, with the cross-check $20800 = 20800$.',
      ],
      answer: '$R_A = 2600$ N and $R_B = 2200$ N (ΣM_A: $17600/8$; cross-check ΣM_B: $20800 = 20800$)',
    },
    {
      kind: 'figure',
      caption: 'The signature beam: 8 m span with pin A and roller B, a uniform 600 N/m block on [0, 4] and a triangular block peaking at 1200 N/m at x = 4 and falling to zero at B. The two resultants — R₁ = 2400 N at 2 m and R₂ = 2400 N at 16/3 m ≈ 5.33 m — are drawn true to scale, as are the reactions R_A = 2600 N and R_B = 2200 N. Each block totals 2400 N, yet B carries less: R₂ stands closer to B, so its moment about A is larger per newton.',
      svg: mech2BSignature({ aria: 'An eight metre beam with a pin at the left end and a roller at the right end: a uniform load block of 600 newtons per metre over the left four metres, a triangular load peaking at 1200 newtons per metre at midspan and falling to zero at the right end, resultants of 2400 newtons at 2 metres and at 16 thirds metres, and reactions of 2600 newtons at the pin and 2200 newtons at the roller.' }),
    },
    {
      kind: 'para',
      text: 'Study the asymmetry before moving on, because it is the whole pedagogical point of this witness. Both blocks total exactly $2400\\,\\text{N}$ — the load is numerically balanced — yet the reactions are NOT equal: $R_A = 2600$ against $R_B = 2200$. The reason is moment: the triangular block\u2019s resultant stands at $16/3\\,\\text{m}$, deep into the right half, so it leans on B far harder than the uniform block\u2019s resultant at $2\\,\\text{m}$ leans on A. Equal loads, unequal arms, unequal reactions — the see-saw logic of Lesson 2.1, now arrived at through areas and centroids.',
    },
    {
      kind: 'para',
      text: 'The engine\u2019s deepest check on this witness is worth quoting because it shows the power of the integral form: integrating the ACTUAL load function over the whole span — $600$ on $[0,4]$ and $300(8 - x)$ on $[4,8]$ — gives $\\int_0^8 w\\,dx = 4800\\,\\text{N}$ and $\\int_0^8 x\\,w\\,dx = 17600\\,\\text{N}\\cdot\\text{m}$, so the combined centroid sits at $17600/4800 = 11/3\\,\\text{m}$ and $R_B = 17600/8 = 2200\\,\\text{N}$ directly. The two-block split and the single integration give IDENTICAL reactions — as they must, because both are the same two integrals wearing different clothes. When your split and your integral disagree, one of them contains a transcription error; run both until they agree.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why moments about A, and why the cross-check about B',
      text: 'Moments about the pin A eliminate $R_A$ from the first equation — one unknown, one equation, immediate answer. The cross-check about B then eliminates $R_B$ instead and tests the answer with INDEPENDENT arithmetic: $2600 \\times 8 = 20800$ against $14400 + 6400$. A solution that checks about only one support has tested nothing; a solution that checks about both has tested everything except the load replacement itself — which the integral receipt above closes.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the cantilever family                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The cantilever family' },
    {
      kind: 'para',
      text: 'A cantilever — fixed at a wall, free at the tip — adds one bookkeeping item to the replacement method: the wall supplies not just a force but a MOMENT, and the fixed-end moment $M_A$ is found by moments about the wall. The recipe never varies: replace the load by $R$ at $\\bar{x}$, balance forces for the wall\u2019s vertical reaction, and take moments about the wall for $M_A = R \\cdot \\bar{x}$ (plus any applied couples, which — being free vectors, Lesson 2.1\u2019s law — ride through unchanged).',
    },
    {
      kind: 'example',
      title: 'A 3 m cantilever carries a triangular load rising from zero at the wall to 1200 N/m at the tip. Find the resultant, the wall reaction, and the fixed-end moment.',
      steps: [
        'Sol. The diagram is a triangle with the PEAK at the free tip: $R = 1200 \\times 3/2 = 1800\\,\\text{N}$.',
        'The centroid sits $2L/3 = 2\\,\\text{m}$ from the ZERO end — the wall — and therefore $1\\,\\text{m}$ from the tip; the resultant acts at $\\bar{x} = 2\\,\\text{m}$ from the wall.',
        'Vertical balance: the wall pushes up with $A_y = 1800\\,\\text{N}$.',
        'Moments about the wall: $M_A = R \\cdot \\bar{x} = 1800 \\times 2 = 3600\\,\\text{N}\\cdot\\text{m}$, sense opposing the load\u2019s clockwise lean about A.',
        'Hence $R = 1800\\,\\text{N}$ at $2\\,\\text{m}$ from the wall, $A_y = 1800\\,\\text{N}$ up, and $M_A = 3600\\,\\text{N}\\cdot\\text{m}$.',
      ],
      answer: '$R = 1800$ N at 2 m from the wall; $A_y = 1800$ N upward; $M_A = 3600$ N·m',
    },
    {
      kind: 'figure',
      caption: 'The cantilever triangle: zero intensity at the wall rising to 1200 N/m at the 3 m tip. The resultant R = 1800 N acts at 2 m — two-thirds of the way from the zero end, one-third back from the peak — and the wall answers with A_y = 1800 N up and the fixed-end moment M_A = 1800·2 = 3600 N·m drawn as the red couple arc at the wall. The geometry is true to scale: the load heights, the resultant station and the dimension ticks are all computed from the witness numbers.',
      svg: mech2BCantileverTri({ aria: 'A three metre cantilever fixed at a wall, loaded by a triangular load rising from zero at the wall to 1200 newtons per metre at the tip, with the 1800 newton resultant at two metres, an upward wall reaction of 1800 newtons, and a fixed-end moment of 3600 newton metres.' }),
    },
    {
      kind: 'para',
      text: 'The second member of the family mixes a load with an applied couple — and the couple is the lesson inside the lesson. A uniform $500\\,\\text{N/m}$ over $4\\,\\text{m}$ gives $R = 2000\\,\\text{N}$ at $2\\,\\text{m}$; a clockwise-facing $600\\,\\text{N}\\cdot\\text{m}$ couple applied at midspan adds to the wall moment DIRECTLY: $M_A = 2000 \\times 2 + 600 = 4600\\,\\text{N}\\cdot\\text{m}$. The couple never acquires an arm — it is a free vector, position-free by Lesson 2.1\u2019s theorem — so \u201cwhere is the couple applied?\u201d is a question with no consequence for the wall. Students who multiply the couple by a distance have confused it with a force; the engine\u2019s witness arithmetic makes the distinction unmissable.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The couple rides through',
      text: 'An applied couple contributes to a fixed-end moment AT ITS OWN VALUE, independent of where along the beam it acts. In symbols: for a load replaced by $R$ at $\\bar{x}$ plus applied couples $M_1, M_2, \\ldots$, the wall carries $M_A = R\\,\\bar{x} + \\Sigma M_i$. Resultants multiply by their arms; couples, being free vectors (Lesson 2.1), do not — a $600\\,\\text{N}\\cdot\\text{m}$ couple at midspan, at the tip, or anywhere on the span changes $M_A$ by exactly $600$.',
    },
    {
      kind: 'example',
      title: 'A 4 m cantilever carries a uniform 500 N/m over its whole length plus a 600 N·m counterclockwise couple applied at midspan. Find the fixed-end moment.',
      steps: [
        'Sol. Replace the uniform load: $R = 500 \\times 4 = 2000\\,\\text{N}$ at the midspan $\\bar{x} = 2\\,\\text{m}$.',
        'The wall\u2019s vertical reaction: $A_y = 2000\\,\\text{N}$ up.',
        'Moments about the wall: the resultant contributes $2000 \\times 2 = 4000\\,\\text{N}\\cdot\\text{m}$; the couple contributes its full $600\\,\\text{N}\\cdot\\text{m}$ — no arm, because a couple is a free vector.',
        'So, $M_A = 4000 + 600 = 4600\\,\\text{N}\\cdot\\text{m}$, the sense fixed by the couple\u2019s own direction added to the load\u2019s.',
        'Hence $M_A = 4600\\,\\text{N}\\cdot\\text{m}$ (and $A_y = 2000\\,\\text{N}$).',
      ],
      answer: '$M_A = 2000 \\times 2 + 600 = 4600$ N·m, with $A_y = 2000$ N upward',
      figures: [
        {
          caption: 'The cantilever with an applied couple: uniform 500 N/m over 4 m gives R = 2000 N at 2 m, and the 600 N·m couple — drawn as a circular arc because a couple is a free vector, position-free — adds itself straight to the wall moment: M_A = 2000·2 + 600 = 4600 N·m. The wall also answers with A_y = 2000 N upward.',
          svg: mech2BCantCouple({ aria: 'A four metre cantilever fixed at a wall carrying a uniform 500 newtons per metre load, with the 2000 newton resultant at two metres, a circular arrow for the applied 600 newton metre couple, an upward wall reaction of 2000 newtons, and a fixed-end moment of 4600 newton metres.' }),
        },
      ],
    },
    {
      kind: 'para',
      text: 'The family\u2019s curved member anticipates the design question that ends this lesson. A parabolic load $w_0(1 - x^2/L^2)$ with $w_0 = 2400\\,\\text{N/m}$ at the wall over $4\\,\\text{m}$ has $R = 2w_0L/3 = 6400\\,\\text{N}$ acting at $3L/8 = 1.5\\,\\text{m}$, so the wall carries $M_A = 6400 \\times 1.5 = 9600\\,\\text{N}\\cdot\\text{m}$ — the heaviest moment of the lesson, earned by the fattest diagram. And the design question runs the same arithmetic backwards: GIVEN the moment, solve for the load.',
    },
    {
      kind: 'example',
      title: 'Inverse design: a triangular load peaking at the wall of a 4 m cantilever must produce a fixed-end moment of 3600 N·m. Find the required peak intensity.',
      steps: [
        'Sol. Write the moment in terms of the unknown peak $w_0$: the resultant is $R = w_0 L/2 = 2w_0$, acting at $L/3 = 4/3\\,\\text{m}$ from the wall (the peak end).',
        'So, $M_A = R \\cdot \\bar{x} = 2w_0 \\times 4/3 = \\frac{8w_0}{3}$, and the requirement reads $\\frac{8w_0}{3} = 3600$.',
        'Solve: $w_0 = 3 \\times 3600/8 = 1350\\,\\text{N/m}$.',
        'Check the receipt: $R = 1350 \\times 4/2 = 2700\\,\\text{N}$ at $4/3\\,\\text{m}$, and $2700 \\times 4/3 = 3600\\,\\text{N}\\cdot\\text{m}$ — the required moment, exactly.',
        'Hence $w_0 = 6M/L^2 = 6 \\times 3600/16 = 1350\\,\\text{N/m}$.',
      ],
      answer: '$w_0 = 6M/L^2 = 6 \\times 3600/16 = 1350$ N/m, with $R = 2700$ N at $4/3$ m',
    },
    /* -------------------------------------------------------------- */
    /* 6. trapezoids and the double split                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Trapezoids and the double split' },
    {
      kind: 'para',
      text: 'A trapezoidal load — intensity $w_a$ at one end sliding linearly to $w_b$ at the other — is the workhorse shape of real design codes, and it is ALSO the perfect test of whether you understand the replacement method, because it can be split two different ways and both must agree. The witness: $750\\,\\text{N/m}$ at the steep end falling to $300\\,\\text{N/m}$ over a $5\\,\\text{m}$ span. SPLIT ONE: a rectangle of $300\\,\\text{N/m}$ over the whole $5\\,\\text{m}$, plus the $450\\,\\text{N/m}$ triangle sitting on top of it. SPLIT TWO: no rectangle at all — one triangle peaking at $750$ on the steep side, one peaking at $300$ on the shallow side.',
    },
    {
      kind: 'derivation',
      title: 'The trapezoid centroid formula',
      statement: 'For a trapezoidal load with intensity $w_a$ at the left end and $w_b$ at the right end of a span $L$, show that $R = (w_a + w_b)L/2$ acting at $\\bar{x} = L(w_a + 2w_b)/(3(w_a + w_b))$ from the $w_a$ end.',
      steps: [
        { label: 'Write the intensity', formula: 'w(x) = w_a + (w_b - w_a)\\frac{x}{L}', explanation: 'A linear slide from $w_a$ to $w_b$ — the definition of a trapezoidal diagram.' },
        { label: 'Integrate for the resultant', formula: 'R = \\int_0^L w(x)\\,dx = w_a L + \\frac{(w_b - w_a)L}{2} = \\frac{(w_a + w_b)L}{2}', explanation: 'Rectangle plus triangle, integrated in one line — the average of the end intensities times the span.' },
        { label: 'Integrate for the moment', formula: '\\int_0^L x\\,w(x)\\,dx = \\frac{w_a L^2}{2} + \\frac{(w_b - w_a)L^2}{3} = \\frac{L^2(w_a + 2w_b)}{6}', explanation: 'The rectangle\u2019s moment $w_a L^2/2$ plus the triangle\u2019s $(w_b - w_a)L^2/3$; collected over the common denominator 6.' },
        { label: 'Divide', formula: '\\bar{x} = \\frac{L^2(w_a + 2w_b)/6}{(w_a + w_b)L/2} = \\frac{L(w_a + 2w_b)}{3(w_a + w_b)}', explanation: 'Measured from the $w_a$ end. The weights are asymmetric on purpose: the $w_b$ end enters DOUBLED because the triangle\u2019s centroid sits toward $w_b$.' },
        { label: 'Check the degenerate cases', formula: 'w_a = w_b = w_0: \\; \\bar{x} = \\tfrac{L}{2}; \\quad w_a = w_0, \\; w_b = 0: \\; \\bar{x} = \\tfrac{L}{3}', explanation: 'Equal ends give the rectangle\u2019s midspan; a zero right end gives the triangle\u2019s $L/3$ from the peak — the formula contains both memorised receipts as special cases, which is the sign of a formula worth keeping.' },
      ],
      result: 'Thus a trapezoid of end intensities $w_a$, $w_b$ over $L$ has resultant $R = (w_a + w_b)L/2$ acting at $\\bar{x} = L(w_a + 2w_b)/(3(w_a + w_b))$ from the $w_a$ end. For the witness — $750 \\to 300$ over $5\\,\\text{m}$ — this gives $R = 2625\\,\\text{N}$ at $\\bar{x} = 5(750 + 600)/(3 \\times 1050) = 6750/3150 = 15/7\\,\\text{m}$ from the steep end.',
    },
    {
      kind: 'example',
      title: 'The double split: a trapezoidal load runs from 750 N/m at the steep end to 300 N/m at the shallow end over 5 m. Replace it by its resultant, once via rectangle-plus-triangle and once via two triangles, and show the two splits agree.',
      steps: [
        'Sol. SPLIT ONE — rectangle plus triangle. The rectangle: $300 \\times 5 = 1500\\,\\text{N}$ at $2.5\\,\\text{m}$. The triangle: peak $750 - 300 = 450$ over base $5$, so $R_t = 450 \\times 5/2 = 1125\\,\\text{N}$ at $L/3 = 5/3\\,\\text{m}$ from the steep end (the peak end of the triangle).',
        'Combine split one: total $R = 1500 + 1125 = 2625\\,\\text{N}$, and $\\bar{x} = (1500 \\times 2.5 + 1125 \\times 5/3)/2625 = (3750 + 1875)/2625 = 5625/2625 = 15/7\\,\\text{m}$ from the steep end.',
        'SPLIT TWO — two triangles. The peak-750 triangle: $750 \\times 5/2 = 1875\\,\\text{N}$ at $5/3\\,\\text{m}$ from the steep end. The peak-300 triangle peaks at the SHALLOW end, so it acts at $L/3 = 5/3$ from there $= 10/3\\,\\text{m}$ from the steep end: $R = 300 \\times 5/2 = 750\\,\\text{N}$.',
        'Combine split two: total $R = 1875 + 750 = 2625\\,\\text{N}$ — same as before — and $\\bar{x} = (1875 \\times 5/3 + 750 \\times 10/3)/2625 = (3125 + 2500)/2625 = 5625/2625 = 15/7\\,\\text{m}$.',
        'So, both splits deliver $R = 2625\\,\\text{N}$ at $\\bar{x} = 15/7 \\approx 2.142857\\,\\text{m}$ from the steep end — which is $5 - 15/7 = 20/7\\,\\text{m}$ from the shallow end.',
        'Check against the closed form: $\\bar{x} = 5(750 + 2 \\times 300)/(3 \\times 1050) = 6750/3150 = 15/7$ — formula, split one and split two all agree.',
        'Hence $R = 2625\\,\\text{N}$ acting at $15/7\\,\\text{m}$ from the steep end ($20/7\\,\\text{m}$ from the shallow end), verified both ways.',
      ],
      answer: '$R = 2625$ N at $\\bar{x} = 15/7 \\approx 2.142857$ m from the steep end — both splits and the closed form agree ($20/7$ m from the shallow end)',
    },
    {
      kind: 'figure',
      caption: 'The trapezoid double split. Left: split one — the 300 N/m rectangle (amber tint) plus the 450 N/m triangle on top (orange tint), resultants 1500 N at 2.5 m and 1125 N at 5/3 m. Right: split two — the peak-750 triangle (1875 N at 5/3 m) plus the peak-300 triangle (750 N at 10/3 m). Both panels land the SAME combined resultant, R = 2625 N, at the SAME station x̄ = 15/7 ≈ 2.142857 m from the steep end — the red dots coincide because there is only one trapezoid, and any correct chop of it must find the same balance point.',
      svg: mech2BTrapezoid({ aria: 'Two panels of the same trapezoidal load from 750 to 300 newtons per metre over five metres: the left split into a rectangle of 1500 newtons at two and a half metres plus a triangle of 1125 newtons at five thirds metres, the right split into two triangles of 1875 and 750 newtons, both placing the total 2625 newton resultant at fifteen sevenths metres from the steep end.' }),
    },
    {
      kind: 'para',
      text: 'The agreement is not luck, and it is worth one sentence on why: both splits describe the SAME area, and the two reduction integrals depend only on the area and its first moment — not on how you chopped it. This is the practical face of a general principle: resultant replacement is SPLIT-INVARIANT, so you may chop a complicated diagram any way that makes the arithmetic friendly, and a different chop then becomes a free check of the first. The engine of this lesson verifies the witness both ways with exact rationals — $5625/2625 = 15/7$ from each — before the prose is allowed to print either.',
    },
    {
      kind: 'formula',
      name: 'The trapezoid centroid formula',
      latex: '\\bar{x} = \\frac{L(w_a + 2w_b)}{3(w_a + w_b)} \\text{ from the } w_a \\text{ end}',
      note: 'With $R = (w_a + w_b)L/2$; contains the rectangle ($L/2$) and triangle ($L/3$ from the peak) receipts as special cases.',
    },
    /* -------------------------------------------------------------- */
    /* 7. simply supported beams: the exam register                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Simply supported beams: the exam register' },
    {
      kind: 'para',
      text: 'Three configurations account for most examination questions on this subject, and each is one moment equation once the load is replaced. THE FIRST: a triangular load over the FULL span, zero at one support and peaking $w$ at the other. The witness: $0 \\to 1200\\,\\text{N/m}$ over $6\\,\\text{m}$ with the peak at the pin A. The resultant is $R = 1200 \\times 6/2 = 3600\\,\\text{N}$ acting $L/3 = 2\\,\\text{m}$ from the peak — that is, $2\\,\\text{m}$ from A and $4\\,\\text{m}$ from B. Moments about A: $R_B = 3600 \\times 2/6 = 1200\\,\\text{N}$; vertical balance: $R_A = 3600 - 1200 = 2400\\,\\text{N}$. The cross-check about B: $2400 \\times 6 = 14400$ and $3600 \\times 4 = 14400$ — the receipt closes.',
    },
    {
      kind: 'para',
      text: 'That first configuration deserves generalising, because the result is memorable and examiners love it. For a triangle peaking at one support of a span $L$ with total $wL/2$: the support under the PEAK carries $R_A = wL/3$ and the far support carries $R_B = wL/6$ — a two-to-one split, the heavy end taking double. Verify on the witness: $wL/3 = 1200 \\times 6/3 = 2400\\,\\text{N}$ and $wL/6 = 1200 \\times 6/6 = 1200\\,\\text{N}$. The two-to-one law is worth half a memory: it turns a full moment equation into a one-line read, and it survives scale changes (any $w$, any $L$) because both sides scale identically.',
    },
    {
      kind: 'para',
      text: 'THE SECOND configuration: the trapezoid beam. The witness: $750 \\to 300\\,\\text{N/m}$ over $5\\,\\text{m}$ with the steep end on the pin A. The resultant is the section\u2019s $R = 2625\\,\\text{N}$ at $\\bar{x} = 15/7\\,\\text{m}$ from A. Moments about A: $R_B = 2625 \\times (15/7)/5 = 1125\\,\\text{N}$; balance: $R_A = 2625 - 1125 = 1500\\,\\text{N}$. Note the honest fraction $15/7$ riding through the algebra UNROUNDED — converting to $2.143$ mid-chain would leave the final check off by newtons, exactly the contamination Lesson 1.3\u2019s rounding law forbids. Fractions to the end, one decimal in the report.',
    },
    {
      kind: 'para',
      text: 'THE THIRD configuration: the partial-span uniform load — a UDL that covers only the middle of the beam. The witness: $450\\,\\text{N/m}$ from $x = 1$ to $x = 4$ on a $6\\,\\text{m}$ span. The resultant is $R = 450 \\times 3 = 1350\\,\\text{N}$ acting at the covered region\u2019s midpoint, $\\bar{x} = 2.5\\,\\text{m}$. Moments about A: $R_B = 1350 \\times 2.5/6 = 562.5\\,\\text{N}$; balance: $R_A = 1350 - 562.5 = 787.5\\,\\text{N}$. The half-newton answers are exact — no rounding — and the check about B reads $787.5 \\times 6 = 4725 = 1350 \\times 3.5$, the arm from B being $6 - 2.5 = 3.5\\,\\text{m}$.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'For example, the full-span triangle (peak at a support): replace by $wL/2$ at $L/3$ from the peak, then split the reactions $wL/3$ and $wL/6$ — the two-to-one law.',
        'For example, the trapezoid beam (steep end on a support): $R = (w_a + w_b)L/2$ at $L(w_a + 2w_b)/(3(w_a + w_b))$ from the steep end, carried as an exact fraction to the last line.',
        'For example, the partial-span uniform: $R = w \\times \\ell$ at the midpoint of the covered length $\\ell$, then one moment equation about the nearer support.',
        'For example, any hybrid of the three: replace block by block, then take moments about the support that kills the most unknowns — the method never changes, only the bookkeeping.',
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One moment equation does it',
      text: 'Every simply supported beam in this section was solved by ONE moment equation plus ONE force balance: moments about a support eliminate that support\u2019s reaction, and the vertical balance delivers the other. The skill being tested is entirely in the REPLACEMENT — get $R$ and $\\bar{x}$ right for each block, and the equilibrium half is two lines you could do in your sleep from Lesson 2.1.',
    },
    /* -------------------------------------------------------------- */
    /* 8. composite loads and superposition                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Composite loads and superposition' },
    {
      kind: 'para',
      text: 'Real beams carry several loads at once, and the replacement method extends without ceremony: replace EACH block by its own resultant, then hand the collection of point forces to the equilibrium machine. The witness: a $6\\,\\text{m}$ simply supported beam carrying a uniform $300\\,\\text{N/m}$ on $[0, 4]$ plus a triangular block rising from zero at $x = 4$ to $600\\,\\text{N/m}$ at $x = 6$. The uniform block gives $R_1 = 300 \\times 4 = 1200\\,\\text{N}$ at $2\\,\\text{m}$. The triangle has base $2\\,\\text{m}$ with its peak at the RIGHT end, so its centroid sits $2L/3 = 4/3\\,\\text{m}$ from its zero end: $R_2 = 600 \\times 2/2 = 600\\,\\text{N}$ at $x = 4 + 4/3 = 16/3\\,\\text{m}$.',
    },
    {
      kind: 'example',
      title: 'A 6 m beam with pin A and roller B carries a uniform 300 N/m on [0, 4] and a triangular block rising from zero at x = 4 to 600 N/m at x = 6. Find both reactions.',
      steps: [
        'Sol. Replace each block: $R_1 = 300 \\times 4 = 1200\\,\\text{N}$ at $x = 2\\,\\text{m}$, and $R_2 = 600 \\times 2/2 = 600\\,\\text{N}$ at $x = 4 + 2 \\cdot 2/3 = 16/3\\,\\text{m}$ (two-thirds of its base beyond the zero end).',
        'The total load is $R = 1200 + 600 = 1800\\,\\text{N}$.',
        'Now, moments about A: $R_B \\times 6 = 1200 \\times 2 + 600 \\times 16/3 = 2400 + 3200 = 5600$, so $R_B = 5600/6 = 2800/3 = 933.333333\\,\\text{N}$.',
        'So, $R_A = 1800 - 2800/3 = 5400/3 - 2800/3 = 2600/3 = 866.666667\\,\\text{N}$.',
        'Check by moments about B: $R_A \\times 6 = 2600/3 \\times 6 = 5200$, and the loads give $1200 \\times (6 - 2) + 600 \\times (6 - 16/3) = 4800 + 600 \\times 2/3 = 4800 + 400 = 5200$ — exact.',
        'Hence $R_A = 2600/3 = 866.666667\\,\\text{N}$ and $R_B = 2800/3 = 933.333333\\,\\text{N}$ — exact fractions reported as honest 6-decimal decimals.',
      ],
      answer: '$R_A = 2600/3 = 866.666667$ N and $R_B = 2800/3 = 933.333333$ N',
    },
    {
      kind: 'para',
      text: 'The honest-decimal discipline from Lesson 1.3 applies verbatim here: the answers are exact fractions $2600/3$ and $2800/3$ whose decimals never terminate, so the chain carries FRACTIONS and the report alone prints $866.666667$ and $933.333333$. Notice also the pleasing near-symmetry: B carries only $66.666667\\,\\text{N}$ more than A, because the heavy triangle leans toward B while the longer uniform block leans toward A — the moments nearly cancel.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The superposition law for distributed loads',
      text: 'If a load diagram is the SUM of two diagrams — same span, intensities adding pointwise — then its resultant is the sum of their resultants and its line of action is the AREA-WEIGHTED mean of theirs. In symbols: $R = R_1 + R_2$ and $\\bar{x} = (R_1\\bar{x}_1 + R_2\\bar{x}_2)/(R_1 + R_2)$. The reason is linearity of the two reduction integrals: integrals of sums are sums of integrals, so replacement commutes with decomposition — and reactions, being computed FROM the resultants, superpose too.',
    },
    {
      kind: 'para',
      text: 'Run the law on the cleanest possible witness: superpose a uniform $300\\,\\text{N/m}$ with a triangular $300\\,\\text{N/m}$ peaking at end A, both over a $6\\,\\text{m}$ span. The uniform contributes $R_A = R_B = 900\\,\\text{N}$ (its $1800\\,\\text{N}$ resultant sits at midspan). The triangle contributes $900\\,\\text{N}$ at $L/3 = 2\\,\\text{m}$ from A, so $R_B = 900 \\times 2/6 = 300\\,\\text{N}$ and $R_A = 600\\,\\text{N}$. Totals by superposition: $R_A = 900 + 600 = 1500\\,\\text{N}$ and $R_B = 900 + 300 = 1200\\,\\text{N}$.',
    },
    {
      kind: 'para',
      text: 'Now read the SAME beam as what it visibly is — a single trapezoidal load running from $600\\,\\text{N/m}$ at A (the uniform floor plus the triangle\u2019s peak) down to $300\\,\\text{N/m}$ at B. The trapezoid receipts give $R = (600 + 300) \\times 6/2 = 2700\\,\\text{N}$ at $\\bar{x} = 6(600 + 2 \\times 300)/(3 \\times 900) = 7200/2700 = 8/3\\,\\text{m}$ from the steep end A. Moments about A: $R_B = 2700 \\times (8/3)/6 = 1200\\,\\text{N}$; balance: $R_A = 2700 - 1200 = 1500\\,\\text{N}$. The trapezoid read and the superposition read AGREE — and both splits of the trapezoid (rectangle-plus-triangle or two triangles) place the resultant at the same $8/3\\,\\text{m}$, because they are the same area. One beam, three decompositions, one answer: that is what linearity buys.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Superposition as a free check',
      text: 'Whenever a load diagram decomposes naturally — uniform floor plus triangle, two triangles, block plus block — solve it BOTH ways. The decomposed solve and the single-shape solve use different arithmetic on the same physics, so agreement is a genuine test: in the witness above, 1500/1200 came out of four small numbers superposed AND out of the trapezoid formula. Two roads, one destination, zero extra memorisation.',
    },
    /* -------------------------------------------------------------- */
    /* 9. how distributed-load chains fail                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'How distributed-load chains fail' },
    {
      kind: 'para',
      text: 'The examination record on this material is remarkably uniform: the same five errors, year after year, each costing a full solution. Rehearse them as refusals.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'For example, the PEAK-ZERO SWAP: placing a triangular resultant at $L/3$ from the ZERO end instead of the peak. The centroid is $L/3$ from the PEAK, $2L/3$ from zero — the resultant hugs the heavy end, always. In the $900\\,\\text{N/m}$ witness the station is $2\\,\\text{m}$ from the peak; writing $2\\,\\text{m}$ from the zero end moves $2700\\,\\text{N}$ by two full metres and wrecks every downstream moment.',
        'For example, the EQUAL-TOTALS reflex: splitting reactions evenly because two load blocks have equal totals. The signature beam\u2019s blocks EACH total $2400\\,\\text{N}$, yet the reactions are $2600$ and $2200$ — arms, not totals, decide. A diagram\u2019s resultant position is at least as informative as its area.',
        'For example, the ARMED COUPLE: multiplying an applied couple by a distance. Couples are free vectors — a $600\\,\\text{N}\\cdot\\text{m}$ couple adds $600$ to the wall moment wherever it acts. The cantilever witness $M_A = 2000 \\times 2 + 600 = 4600\\,\\text{N}\\cdot\\text{m}$ has no $600 \\times 2$ in it anywhere.',
        'For example, the MID-CHAIN DECIMAL: rounding $15/7$ to $2.14$ (or $2.143$) inside the moment equation. The exact value is $15/7 = 2.142857\\ldots$; a mid-chain rounding puts the final cross-check off by newtons — the contamination Lesson 1.3 banned. Carry $15/7$ as a fraction; print $2.142857$ only in the report.',
        'For example, the INTERNAL shortcut: using the resultant to compute shear or bending inside the beam. The replacement is exact for external reactions of a rigid body and FALSE inside — the shear just past a support depends on the real spread. Strength of Materials exists precisely because the trick stops there; keep the two registers separate.',
      ],
    },
    /* -------------------------------------------------------------- */
    /* 10. terms + formula cards                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Terms and formulas to carry forward' },
    {
      kind: 'terms',
      items: [
        { term: 'distributed load', def: 'A load delivered continuously along a span with intensity $w(x)$ force per unit length, rather than at a point. Its diagram\u2019s area is a force; its replacement runs through that area\u2019s centroid.' },
        { term: 'load intensity', def: 'The force per unit length $w(x)$ at each station of the span, in N/m. Constant intensity draws a rectangle; linear draws a triangle or trapezoid; the graph above the span is the load-intensity diagram.' },
        { term: 'resultant', def: 'The single force equivalent to a distributed load for external purposes: $R = \\int_0^L w(x)\\,dx$ — the AREA of the load diagram — acting through the diagram\u2019s centroid.' },
        { term: 'centroid of the load diagram', def: 'The balance point of the load area, $\\bar{x} = \\int_0^L x\\,w\\,dx / \\int_0^L w\\,dx$ from the left end. Rectangle: $L/2$. Triangle: $L/3$ from the peak. Parabola $w_0(1 - x^2/L^2)$: $3L/8$ from the peak.' },
        { term: 'triangular load', def: 'A load varying linearly from zero at one end to a peak $w_0$ at the other: resultant $w_0 L/2$ acting $L/3$ from the peak — the single most misremembered station in elementary statics.' },
        { term: 'trapezoidal load', def: 'A load sliding linearly between end intensities $w_a$ and $w_b$: resultant $(w_a + w_b)L/2$ acting at $L(w_a + 2w_b)/(3(w_a + w_b))$ from the $w_a$ end; splits into rectangle + triangle or two triangles, both agreeing.' },
        { term: 'line of action', def: 'The line along which a force acts. For a distributed load\u2019s resultant it passes through the centroid of the load diagram, perpendicular to the span — the station $\\bar{x}$ of the reduction integrals.' },
        { term: 'equivalent system', def: 'Two force systems with the same resultant and the same total moment about every point. A distributed load and its area-resultant are equivalent for EXTERNAL effects of a rigid body — and for nothing internal.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The inverse design of a triangular cantilever',
      latex: 'w_0 = \\frac{6M}{L^2}',
      note: 'The peak intensity that produces a required fixed-end moment $M$ on a span $L$: from $M = (w_0L/2)(L/3) = w_0L^2/6$.',
    },
    {
      kind: 'formula',
      name: 'The superposition of load diagrams',
      latex: 'R = R_1 + R_2, \\quad \\bar{x} = \\frac{R_1\\bar{x}_1 + R_2\\bar{x}_2}{R_1 + R_2}',
      note: 'Linearity of the reduction integrals: decompose a diagram any way you like — the replacement, and hence the reactions, superpose.',
    },
    /* -------------------------------------------------------------- */
    /* 11. exam corner                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exam corner: how these solutions are graded' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The four laws of the distributed-load chain',
      text: '(1) Memorise ONLY the rectangle and the triangle — with the triangle\u2019s resultant at $L/3$ FROM THE PEAK — and split everything else into them; a zoo of half-remembered shape formulas is how marks leak. (2) Replace every block BEFORE any equilibrium: name $R$ and $\\bar{x}$ for each piece, then run the Lesson 2.1 machine — graders award the replacement and the equilibrium as separate marks. (3) Check by moments about the OTHER support: the signature beam\u2019s $20800 = 20800$ costs ten seconds and certifies both reactions at once. (4) Respect the rigidity caveat: the resultant trick is for REACTIONS, never for internal shear or bending — an answer that uses it inside the beam has answered a different question.',
    },
    {
      kind: 'para',
      text: 'Marks distribute much as they did in Lesson 2.1: the replacement (each $R$ and $\\bar{x}$ with its receipt) is typically the first half of the credit, the moment equation and balance the rest, and the cross-check the difference between a good answer and a certain one. Units are part of the statement — $933.333333$ without newtons is incomplete, and $15/7$ without metres is unlocatable. When the answer is a non-terminating fraction, print BOTH faces, fraction and honest decimal, exactly as this lesson has done throughout: $2800/3 = 933.333333\\,\\text{N}$.',
    },
    /* -------------------------------------------------------------- */
    /* 12. quiz                                                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The resultant of a distributed load of intensity $w(x)$ over a span $L$ is found by —',
          options: [
            'multiplying the peak intensity by the length, $R = w_0 L$ — true for every shape of diagram',
            'computing the area of the load-intensity diagram, $\\int_0^L w(x)\\,dx$ — for a rectangle of height $w_0$ and base $L$ this gives $R = w_0 L$',
            'averaging the two end intensities and multiplying by the span — the only rule that works for curved loads',
            'adding the two end intensities and dividing by the span length',
          ],
          answer: 1,
          explain: 'The resultant is the AREA under the intensity curve: strip forces $w(x)\\,dx$ sum to the integral. Option (a) is the rectangle\u2019s special case mistaken for the general law — a triangle of peak $w_0$ carries only $w_0 L/2$. Option (c) describes the trapezoid rule $(w_a + w_b)L/2$, which holds only for LINEAR diagrams and fails for curves. Option (d) has the wrong dimensions altogether: N/m plus N/m over m is N/m\u00b2, not a force.',
        },
        {
          q: 'A triangular load rises from zero at the left end of a span $L$ to a peak $w_0$ at the right end. Its resultant acts at —',
          options: [
            'one-third of the span from the peak end, $L/3$ — equivalently $2L/3$ from the zero end',
            'one-third of the span from the zero end, $L/3$ — the centroid of a triangle is one-third of the way from any side',
            'midspan, $L/2$ — the centroid of any diagram symmetric in appearance',
            'two-thirds of the span from the peak end, $2L/3$',
          ],
          answer: 0,
          explain: 'Exact integration gives $\\bar{x} = \\int x w\\,dx / \\int w\\,dx = 2L/3$ from the zero end, which is $L/3$ from the peak: the resultant hugs the heavy end because more area sits there. Option (b) is the classic peak-zero swap — the single most common error in the subject. Option (c) is false symmetry: a triangle is not symmetric. Option (d) swaps the ends in the other direction; only (a) names both distances consistently.',
        },
        {
          q: 'The signature beam of this lesson — 8 m span, pin at A, roller at B, uniform 600 N/m on [0, 4] and a triangular block peaking at 1200 N/m at x = 4 falling to zero at B — has reactions —',
          options: [
            '$R_A = 2200$ N and $R_B = 2600$ N — the mirror solve, since the triangle leans on B',
            '$R_A = R_B = 2400$ N — each block totals 2400 N, so the supports split evenly',
            '$R_A = 2600$ N and $R_B = 2200$ N — moments about A give $17600/8 = 2200$ N at B, and the total 4800 N closes the pair',
            '$R_A = 3000$ N and $R_B = 1800$ N — the load counted from the heavy end',
          ],
          answer: 2,
          explain: 'The replacements are $R_1 = 2400$ N at 2 m and $R_2 = 2400$ N at $4 + 4/3 = 16/3$ m; moments about A give $R_B \\times 8 = 4800 + 12800 = 17600$, so $R_B = 2200$ N and $R_A = 4800 - 2200 = 2600$ N, cross-checked by $2600 \\times 8 = 20800 = 14400 + 6400$. Option (a) swaps the pair. Option (b) is the equal-totals reflex: arms, not totals, decide — $R_2$ stands nearer B yet B carries LESS because both moments about A are what matter. Option (d) fits no equation on the page.',
        },
        {
          q: 'Replacing a distributed load by its resultant is —',
          options: [
            'exact for every purpose — internal shear and bending follow from the resultant just as reactions do',
            'an approximation everywhere, since the load is really spread out and cannot be honestly concentrated',
            'exact only when the diagram is a rectangle, because only rectangles have a definite centroid',
            'exact for the external reactions of a rigid body, but false for internal effects — shear and bending keep the real $w(x)$',
          ],
          answer: 3,
          explain: 'The two reduction integrals match the total force and the total moment, which is exactly what a rigid body\u2019s equilibrium sees — so reactions come out identically. Internal effects depend on where the load sits BETWEEN supports, so the replacement loses information there: Strength of Materials keeps $w(x)$ as a function. Option (a) ignores that loss. Option (b) overstates: for external purposes the replacement is exact, not approximate. Option (c) invents a restriction — every shape above has a centroid.',
        },
        {
          q: 'A triangular load peaking at the wall must give a 4 m cantilever a fixed-end moment of 3600 N·m. The required peak intensity is —',
          options: [
            '$w_0 = 900$ N/m — one quarter of the moment over the span',
            '$w_0 = 6M/L^2 = 6 \\times 3600/16 = 1350$ N/m, with resultant $R = 2700$ N acting at $4/3$ m',
            '$w_0 = 1800$ N/m — half the moment in newtons per metre',
            '$w_0 = 2M/L^2 = 450$ N/m — the uniform-load formula borrowed',
          ],
          answer: 1,
          explain: 'With the peak at the wall, $M_A = (w_0 L/2)(L/3) = w_0 L^2/6$, so $w_0 = 6M/L^2 = 6 \\times 3600/16 = 1350$ N/m; the receipt $R = 2700$ N at $4/3$ m gives $2700 \\times 4/3 = 3600$ N·m exactly. Option (a) and (c) are pattern-matched guesses that fail the receipt. Option (d) borrows the wrong formula — the uniform-load relation would be $M = w_0L^2/2$, a different animal.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 13. graded exercises (15, L1–L6, full Cengage chains)          */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — distributed loads and their resultants',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'A beam carries a uniform load of 800 N/m over its 6 m span. Replace the load by its resultant and state the station where it acts.',
              solution: [
                'Sol. The diagram is a rectangle of height $800\\,\\text{N/m}$ and base $6\\,\\text{m}$; the resultant is the area.',
                'Compute the area: $R = 800 \\times 6 = 4800\\,\\text{N}$.',
                'The centroid of a rectangle is at midspan: $\\bar{x} = 6/2 = 3\\,\\text{m}$ from either end.',
                'Hence the replacement is a single downward force of $4800\\,\\text{N}$ at the $3\\,\\text{m}$ mark — the weight of about $489.463782\\,\\text{kg}$ at standard gravity.',
              ],
              answer: '$R = 4800$ N acting at the midspan, 3 m from either end',
            },
            {
              q: 'A triangular load peaks at 900 N/m at the left end of a 6 m span and falls linearly to zero at the right end. Replace it by its resultant.',
              solution: [
                'Sol. The diagram is a triangle of peak $900\\,\\text{N/m}$ over base $6\\,\\text{m}$, so the resultant is half the enclosing rectangle: $R = 900 \\times 6/2 = 2700\\,\\text{N}$.',
                'The centroid of a triangular load sits $L/3$ from the PEAK end: $\\bar{x} = 6/3 = 2\\,\\text{m}$ from the left (peak) end.',
                'Equivalently, measured from the zero end the station is $2L/3 = 4\\,\\text{m}$ — the resultant hugs the heavy end.',
                'Hence $R = 2700\\,\\text{N}$ acting at $2\\,\\text{m}$ from the peak ($4\\,\\text{m}$ from the zero end).',
              ],
              answer: '$R = 2700$ N at 2 m from the peak end, that is 4 m from the zero end',
            },
            {
              q: 'A uniform load of 500 N/m covers a 4 m cantilever from the wall to the tip. Replace it by its resultant.',
              solution: [
                'Sol. Rectangle again: $R = 500 \\times 4 = 2000\\,\\text{N}$.',
                'The centroid is at the covered length\u2019s midpoint: $\\bar{x} = 4/2 = 2\\,\\text{m}$ from the wall.',
                'The wall will later carry $M_A = 2000 \\times 2 = 4000\\,\\text{N}\\cdot\\text{m}$ — recorded here for the exercises that build on this replacement.',
                'Hence $R = 2000\\,\\text{N}$ at $2\\,\\text{m}$ from the wall.',
              ],
              answer: '$R = 2000$ N acting at 2 m from the wall',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A load follows the parabola $w = w_0(1 - x^2/L^2)$ with $w_0 = 2400$ N/m over a span of $L = 4$ m, peaking at $x = 0$. Replace it by its resultant.',
              solution: [
                'Sol. Integrate for the size: $R = \\int_0^L w_0(1 - x^2/L^2)\\,dx = 2w_0L/3 = 2400 \\times 8/3 = 6400\\,\\text{N}$.',
                'Integrate for the station: $\\bar{x} = \\int_0^L x\\,w\\,dx / R = (w_0 L^2/4)/(2w_0 L/3) = 3L/8$.',
                'So, $\\bar{x} = 3 \\times 4/8 = 1.5\\,\\text{m}$ from the peak end — between the triangle\u2019s $L/3$ and the rectangle\u2019s $L/2$, as a fat-but-tapering shape deserves.',
                'Hence $R = 6400\\,\\text{N}$ at $1.5\\,\\text{m}$ from the peak.',
              ],
              answer: '$R = 2w_0L/3 = 6400$ N acting at $3L/8 = 1.5$ m from the peak',
              figures: [
                {
                  caption: 'The parabolic spandrel of this exercise: w = 2400(1 − x²/L²) over 4 m, with the integration strip highlighted at x = 1.2 m carrying w(x)·dx. The strip areas sum to the area R = 2w₀L/3 = 6400 N, and the strip moments sum to the first moment that places the resultant at 3L/8 = 1.5 m from the peak — both receipts by exact integration.',
                  svg: mech2BSpandrel({ aria: 'A parabolic load diagram of peak 2400 newtons per metre over a four metre span, with one integration strip highlighted, the 6400 newton resultant arrow at 1.5 metres from the peak, and the centroid dot on the baseline.' }),
                },
              ],
            },
            {
              q: 'A 3 m cantilever carries a triangular load rising from zero at the wall to 1200 N/m at the tip. Find the resultant, the wall reaction, and the fixed-end moment.',
              solution: [
                'Sol. Triangle with the peak at the TIP: $R = 1200 \\times 3/2 = 1800\\,\\text{N}$.',
                'The centroid sits $2L/3 = 2\\,\\text{m}$ from the zero end (the wall), that is $1\\,\\text{m}$ back from the tip.',
                'Vertical balance gives the wall reaction: $A_y = 1800\\,\\text{N}$ upward.',
                'Moments about the wall: $M_A = 1800 \\times 2 = 3600\\,\\text{N}\\cdot\\text{m}$.',
                'Hence $R = 1800\\,\\text{N}$ at $2\\,\\text{m}$, $A_y = 1800\\,\\text{N}$ up, $M_A = 3600\\,\\text{N}\\cdot\\text{m}$.',
              ],
              answer: '$R = 1800$ N at 2 m from the wall; $A_y = 1800$ N upward; $M_A = 3600$ N·m',
            },
            {
              q: 'A 6 m simply supported beam carries a uniform 450 N/m from x = 1 m to x = 4 m only. Find both reactions.',
              solution: [
                'Sol. The covered length is $\\ell = 4 - 1 = 3\\,\\text{m}$, so $R = 450 \\times 3 = 1350\\,\\text{N}$.',
                'The resultant acts at the midpoint of the covered region: $\\bar{x} = (1 + 4)/2 = 2.5\\,\\text{m}$ from A.',
                'Moments about A: $R_B \\times 6 = 1350 \\times 2.5 = 3375$, so $R_B = 562.5\\,\\text{N}$.',
                'So, $R_A = 1350 - 562.5 = 787.5\\,\\text{N}$.',
                'Hence $R_B = 562.5\\,\\text{N}$ and $R_A = 787.5\\,\\text{N}$ — the half-newtons are exact.',
              ],
              answer: '$R_B = 562.5$ N and $R_A = 787.5$ N',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'A trapezoidal load runs from 750 N/m at the steep end to 300 N/m at the shallow end over 5 m. Replace it by its resultant via BOTH splits and show they agree.',
              solution: [
                'Sol. SPLIT ONE — rectangle plus triangle: the rectangle $300 \\times 5 = 1500\\,\\text{N}$ at $2.5\\,\\text{m}$; the triangle $450 \\times 5/2 = 1125\\,\\text{N}$ at $5/3\\,\\text{m}$ from the steep end.',
                'Combine: $R = 1500 + 1125 = 2625\\,\\text{N}$ at $\\bar{x} = (1500 \\times 2.5 + 1125 \\times 5/3)/2625 = 5625/2625 = 15/7\\,\\text{m}$.',
                'SPLIT TWO — two triangles: $750 \\times 5/2 = 1875\\,\\text{N}$ at $5/3\\,\\text{m}$ and $300 \\times 5/2 = 750\\,\\text{N}$ at $10/3\\,\\text{m}$ from the steep end.',
                'Combine again: $R = 1875 + 750 = 2625\\,\\text{N}$ at $\\bar{x} = (1875 \\times 5/3 + 750 \\times 10/3)/2625 = 5625/2625 = 15/7\\,\\text{m}$ — the splits agree.',
                'So, the station is $15/7 \\approx 2.142857\\,\\text{m}$ from the steep end, which is $5 - 15/7 = 20/7\\,\\text{m}$ from the shallow end.',
                'Hence $R = 2625\\,\\text{N}$ at $15/7\\,\\text{m}$ from the steep end, verified both ways.',
              ],
              answer: '$R = 2625$ N at $15/7 \\approx 2.142857$ m from the steep end ($20/7$ m from the shallow end), both splits agreeing',
              figures: [
                {
                  caption: 'The trapezoid split for this exercise: the 750 → 300 N/m diagram over 5 m chopped as rectangle-plus-triangle (1500 N at 2.5 m + 1125 N at 5/3 m) and as two triangles (1875 N at 5/3 m + 750 N at 10/3 m). Both chops deliver R = 2625 N at the same station x̄ = 15/7 from the steep end — replacement is split-invariant.',
                  svg: mech2BTrapezoid({ aria: 'The trapezoid from 750 to 300 newtons per metre over five metres split two ways, rectangle plus triangle on the left and two triangles on the right, both placing the 2625 newton resultant at fifteen sevenths metres from the steep end.' }),
                },
              ],
            },
            {
              q: 'The signature beam: 8 m span, pin at A, roller at B, uniform 600 N/m on [0, 4] and a triangular block peaking at 1200 N/m at x = 4 falling linearly to zero at B. Find both reactions.',
              solution: [
                'Sol. Replace the blocks: $R_1 = 600 \\times 4 = 2400\\,\\text{N}$ at $x = 2\\,\\text{m}$; $R_2 = 1200 \\times 4/2 = 2400\\,\\text{N}$ at $x = 4 + 4/3 = 16/3\\,\\text{m}$ (its peak is at the junction).',
                'Moments about A: $R_B \\times 8 = 2400 \\times 2 + 2400 \\times 16/3 = 4800 + 12800 = 17600$, so $R_B = 2200\\,\\text{N}$.',
                'So, $R_A = 4800 - 2200 = 2600\\,\\text{N}$.',
                'Check by moments about B: $2600 \\times 8 = 20800$ and $2400 \\times 6 + 2400 \\times 8/3 = 14400 + 6400 = 20800$ — the cross-check closes.',
                'Hence $R_A = 2600\\,\\text{N}$ and $R_B = 2200\\,\\text{N}$.',
              ],
              answer: '$R_A = 2600$ N and $R_B = 2200$ N (ΣM_A: 17600/8; ΣM_B cross-check: 20800 = 20800)',
              figures: [
                {
                  caption: 'The replacement free-body diagram of the signature beam: the two distributed blocks are gone, replaced by the point loads R₁ = 2400 N at 2 m and R₂ = 2400 N at 16/3 m, with the reactions R_A = 2600 N and R_B = 2200 N. The check line underneath is the moment equation about B — 2600·8 = 20800 = 2400·6 + 2400·8/3 — certifying both reactions at once.',
                  svg: mech2BReplace({ aria: 'A free-body diagram of an eight metre beam with a pin and a roller, carrying two point loads of 2400 newtons at two metres and at sixteen thirds metres, with reactions of 2600 newtons and 2200 newtons, and a check line reading the moment about B.' }),
                },
              ],
            },
            {
              q: 'A 6 m simply supported beam carries a triangular load over its full span, from zero at the roller B to a peak of 1200 N/m at the pin A. Find both reactions.',
              solution: [
                'Sol. The resultant: $R = 1200 \\times 6/2 = 3600\\,\\text{N}$, acting $L/3 = 2\\,\\text{m}$ from the peak — from A.',
                'Moments about A: $R_B \\times 6 = 3600 \\times 2 = 7200$, so $R_B = 1200\\,\\text{N}$.',
                'So, $R_A = 3600 - 1200 = 2400\\,\\text{N}$ — the two-to-one split of the classic result.',
                'Check about B: $2400 \\times 6 = 14400 = 3600 \\times 4$, the arm from B being $6 - 2 = 4\\,\\text{m}$.',
                'Hence $R_B = 1200\\,\\text{N}$ and $R_A = 2400\\,\\text{N}$ — equivalently $wL/6$ and $wL/3$.',
              ],
              answer: '$R_B = 1200$ N and $R_A = 2400$ N — the classic $wL/6$ and $wL/3$ split',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A 4 m cantilever carries a uniform 500 N/m over its whole length plus a 600 N·m couple applied at midspan. Find the fixed-end moment and the wall reaction.',
              solution: [
                'Sol. Replace the uniform load: $R = 500 \\times 4 = 2000\\,\\text{N}$ at the midspan $\\bar{x} = 2\\,\\text{m}$.',
                'Vertical balance: $A_y = 2000\\,\\text{N}$ upward.',
                'Moments about the wall: the resultant contributes $2000 \\times 2 = 4000\\,\\text{N}\\cdot\\text{m}$; the couple contributes its full $600\\,\\text{N}\\cdot\\text{m}$ — free vectors carry no arm.',
                'So, $M_A = 4000 + 600 = 4600\\,\\text{N}\\cdot\\text{m}$.',
                'Hence $M_A = 4600\\,\\text{N}\\cdot\\text{m}$ and $A_y = 2000\\,\\text{N}$.',
              ],
              answer: '$M_A = 2000 \\times 2 + 600 = 4600$ N·m, with $A_y = 2000$ N upward',
              figures: [
                {
                  caption: 'The cantilever with an applied couple for this exercise: the uniform 500 N/m block gives R = 2000 N at 2 m, and the 600 N·m couple — drawn as a circular arc because couples are free vectors — adds itself to the wall moment without acquiring an arm: M_A = 2000·2 + 600 = 4600 N·m.',
                  svg: mech2BCantCouple({ aria: 'A four metre cantilever with a uniform 500 newtons per metre load, the 2000 newton resultant at two metres, a circular arrow for the 600 newton metre couple, and a fixed-end moment of 4600 newton metres at the wall.' }),
                },
              ],
            },
            {
              q: 'A 5 m simply supported beam carries a trapezoidal load from 750 N/m at the pin A (the steep end) to 300 N/m at the roller B. Find both reactions.',
              solution: [
                'Sol. The resultant is the section\u2019s receipt: $R = (750 + 300) \\times 5/2 = 2625\\,\\text{N}$ at $\\bar{x} = 15/7\\,\\text{m}$ from the steep end A.',
                'Moments about A: $R_B \\times 5 = 2625 \\times 15/7 = 39375/7$, so $R_B = 39375/35 = 1125\\,\\text{N}$.',
                'So, $R_A = 2625 - 1125 = 1500\\,\\text{N}$.',
                'Check about B: $1500 \\times 5 = 7500$ and $2625 \\times (5 - 15/7) = 2625 \\times 20/7 = 7500$ — the shallow-end arm $20/7$ closes it.',
                'Hence $R_B = 1125\\,\\text{N}$ and $R_A = 1500\\,\\text{N}$.',
              ],
              answer: '$R_B = 1125$ N and $R_A = 1500$ N',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A 4 m cantilever carries a parabolic load $w = w_0(1 - x^2/L^2)$ with $w_0 = 2400$ N/m peaking at the wall. Find the fixed-end moment.',
              solution: [
                'Sol. The resultant: $R = 2w_0L/3 = 2400 \\times 8/3 = 6400\\,\\text{N}$.',
                'The station: $\\bar{x} = 3L/8 = 1.5\\,\\text{m}$ from the wall (the peak end).',
                'Vertical balance: $A_y = 6400\\,\\text{N}$ upward.',
                'Moments about the wall: $M_A = 6400 \\times 1.5 = 9600\\,\\text{N}\\cdot\\text{m}$.',
                'Hence $M_A = 9600\\,\\text{N}\\cdot\\text{m}$ — the heaviest moment of the lesson, from the fattest diagram.',
              ],
              answer: '$M_A = 6400 \\times 1.5 = 9600$ N·m',
            },
            {
              q: 'A 6 m simply supported beam carries a uniform 300 N/m on [0, 4] plus a triangular block rising from zero at x = 4 to 600 N/m at x = 6. Find both reactions exactly.',
              solution: [
                'Sol. Replace the blocks: $R_1 = 300 \\times 4 = 1200\\,\\text{N}$ at $2\\,\\text{m}$; $R_2 = 600 \\times 2/2 = 600\\,\\text{N}$ at $4 + 2 \\times 2/3 = 16/3\\,\\text{m}$ (centroid two-thirds of the base beyond the zero end).',
                'The total load: $R = 1200 + 600 = 1800\\,\\text{N}$.',
                'Moments about A: $R_B \\times 6 = 1200 \\times 2 + 600 \\times 16/3 = 2400 + 3200 = 5600$, so $R_B = 5600/6 = 2800/3 = 933.333333\\,\\text{N}$.',
                'So, $R_A = 1800 - 2800/3 = 2600/3 = 866.666667\\,\\text{N}$.',
                'Check about B: $2600/3 \\times 6 = 5200 = 1200 \\times 4 + 600 \\times 2/3$ — exact.',
                'Hence $R_A = 2600/3 = 866.666667\\,\\text{N}$ and $R_B = 2800/3 = 933.333333\\,\\text{N}$.',
              ],
              answer: '$R_A = 2600/3 = 866.666667$ N and $R_B = 2800/3 = 933.333333$ N',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Inverse design: a triangular load peaking at the wall of a 4 m cantilever must produce a fixed-end moment of exactly 3600 N·m. Find the required peak intensity, and verify with the resultant receipt.',
              solution: [
                'Sol. Write the moment in terms of the unknown peak: $R = w_0 L/2 = 2w_0$ acting at $L/3 = 4/3\\,\\text{m}$ from the wall.',
                'So, $M_A = 2w_0 \\times 4/3 = 8w_0/3$, and the requirement reads $8w_0/3 = 3600$.',
                'Solve: $w_0 = 3 \\times 3600/8 = 1350\\,\\text{N/m}$ — the inverse-design formula $w_0 = 6M/L^2$.',
                'Verify the receipt: $R = 1350 \\times 4/2 = 2700\\,\\text{N}$ at $4/3\\,\\text{m}$, and $2700 \\times 4/3 = 3600\\,\\text{N}\\cdot\\text{m}$ — the required moment, exactly.',
                'Hence $w_0 = 1350\\,\\text{N/m}$, with resultant $2700\\,\\text{N}$ at $4/3\\,\\text{m}$.',
              ],
              answer: '$w_0 = 6M/L^2 = 1350$ N/m, with $R = 2700$ N at $4/3$ m and the receipt $2700 \\times 4/3 = 3600$ N·m',
            },
            {
              q: 'Superpose a uniform 300 N/m with a triangular 300 N/m peaking at end A, both over a 6 m simply supported span. Find the reactions both ways — by superposition and by reading the beam as a single trapezoid — and show the two reads agree.',
              solution: [
                'Sol. BY SUPERPOSITION: the uniform gives $R_A = R_B = 900\\,\\text{N}$ (its $1800\\,\\text{N}$ resultant at midspan); the triangle gives $R = 900\\,\\text{N}$ at $L/3 = 2\\,\\text{m}$ from A, so $R_B = 900 \\times 2/6 = 300\\,\\text{N}$ and $R_A = 600\\,\\text{N}$.',
                'Total by superposition: $R_A = 900 + 600 = 1500\\,\\text{N}$ and $R_B = 900 + 300 = 1200\\,\\text{N}$.',
                'BY THE TRAPEZOID READ: the summed diagram runs from $600\\,\\text{N/m}$ at A (steep) to $300\\,\\text{N/m}$ at B, so $R = (600 + 300) \\times 6/2 = 2700\\,\\text{N}$ at $\\bar{x} = 6(600 + 600)/(3 \\times 900) = 8/3\\,\\text{m}$ from the steep end.',
                'Moments about A: $R_B = 2700 \\times (8/3)/6 = 1200\\,\\text{N}$, and $R_A = 2700 - 1200 = 1500\\,\\text{N}$.',
                'So, the two reads agree exactly: $R_A = 1500\\,\\text{N}$ and $R_B = 1200\\,\\text{N}$, with the trapezoid centroid at $8/3\\,\\text{m}$ from the steep end — and both trapezoid splits (rectangle + triangle, or two triangles) place it at the same $8/3$.',
                'Hence $R_A = 1500\\,\\text{N}$ and $R_B = 1200\\,\\text{N}$, confirmed by the trapezoid read at $\\bar{x} = 8/3\\,\\text{m}$.',
              ],
              answer: '$R_A = 1500$ N and $R_B = 1200$ N — superposition and the trapezoid read agree, with the centroid at $8/3$ m from the steep end',
            },
          ],
        },
      ],
    },
  ],
}
