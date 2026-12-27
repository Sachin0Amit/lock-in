/* SEAT 5.1 STAGE A — cg501 helpers + figure builders (parallel-swarm RUN 159,
 * orchestrator-writes after the gateway wall — the RUN 158 precedent; the ladder
 * law: helpers first, body second). Pure SVG code — the body file
 * part-cg501-body.ts carries the Lesson object and references these builders.
 * Palette = the slate family of the cg4 precedent; every builder takes
 * (ariaLabel, description) and embeds them as aria-label + <title>/<desc>;
 * every string is caret-free (Unicode superscripts x², y², ⁻ only) and
 * dollar-free. */

const cg501C = {
  ink: '#1e293b',
  mid: '#334155',
  sec: '#64748b',
  light: '#94a3b8',
  panel: '#e2e8f0',
  blue: '#2563eb',
  green: '#059669',
  violet: '#7c3aed',
  amber: '#d97706',
  red: '#dc2626',
  teal: '#0d9488',
  white: '#ffffff',
}
const cg501Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg501Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg501C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg501Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg501Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg501C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg501Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg501C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg501Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg501C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg501Dot = (x: number, y: number, color = cg501C.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg501Rect = (x: number, y: number, w: number, h: number, fill: string, rx = 4, op = 1): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${rx}" opacity="${op}"/>`

/* axis cross with small arrowheads */
const cg501Axes = (x0: number, y0: number, w: number, h: number, color = cg501C.mid): string => {
  const ax1 = `<path d="M ${x0 - w} ${y0} L ${x0 + w} ${y0}" stroke="${color}" stroke-width="2"/>`
  const ay1 = `<path d="M ${x0} ${y0 + h} L ${x0} ${y0 - h}" stroke="${color}" stroke-width="2"/>`
  const heads = `<path d="M ${x0 + w} ${y0} l -7 -3.5 l 0 7 z" fill="${color}"/><path d="M ${x0} ${y0 - h} l -3.5 7 l 7 0 z" fill="${color}"/>`
  return ax1 + ay1 + heads
}

/* light plate behind a text label */
const cg501Plate = (x: number, y: number, s: string, size = 11, pad = 5): string => {
  const w = s.length * size * 0.56 + 2 * pad
  const h = size + 2 * pad
  return cg501Rect(x - w / 2, y - h + size * 0.28, w, h, cg501C.panel, 3, 0.92)
}

/* BOTH branches of y² = 12x as one path, mapped by (x0 + scale·x, y0 − scale·y).
 * Sweep x from 0.05 to xmax; upper branch first (y positive), then lower reversed. */
const cg501Parab = (x0: number, y0: number, scale: number, xmax: number, color = cg501C.blue, w = 3): string => {
  const pts: string[] = []
  const upper: Array<[number, number]> = []
  const lower: Array<[number, number]> = []
  for (let x = 0.05; x <= xmax + 1e-9; x += Math.max(0.08, xmax / 90)) {
    const y = Math.sqrt(12 * x)
    upper.push([x0 + scale * x, y0 - scale * y])
    lower.push([x0 + scale * x, y0 + scale * y])
  }
  const d = upper.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ') +
    ' ' + lower.reverse().map((p) => `L ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
  pts.push(`<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`)
  return pts.join('')
}

const cg501Svg = (w: number, h: number, aria: string, desc: string, body: string): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}"><title>${aria}</title><desc>${desc}</desc>${body}</svg>`

/* ---------- figure 1: the four conic cuts of the double cone ---------- */
export const cg501ConeCutsSvg = (ariaLabel: string, description: string): string => {
  const panel = (ox: number, label: string, cut: string, sub: string): string => {
    const cx = ox + 50
    const cone = `<path d="M ${cx} 22 L ${cx - 34} 104 M ${cx} 22 L ${cx + 34} 104" stroke="${cg501C.sec}" stroke-width="2" fill="none"/>` +
      `<ellipse cx="${cx}" cy="60" rx="26" ry="7" fill="none" stroke="${cg501C.light}" stroke-width="1.6"/>`
    return cone + cut + cg501Plate(cx, 130, label, 11) + cg501Txt(cx, 130, label, 11, cg501C.ink) +
      cg501Txt(cx, 144, sub, 10, cg501C.sec)
  }
  const circle = `<path d="M 30 70 Q 50 62 70 78" stroke="${cg501C.blue}" stroke-width="3" fill="none"/>`
  const parab = `<path d="M 134 52 Q 150 96 178 96" stroke="${cg501C.teal}" stroke-width="3" fill="none"/>`
  const ell = `<ellipse cx="258" cy="72" rx="17" ry="11" fill="none" stroke="${cg501C.violet}" stroke-width="3" transform="rotate(-24 258 72)"/>`
  const hyp = `<path d="M 322 88 Q 350 60 378 82" stroke="${cg501C.amber}" stroke-width="3" fill="none"/>` +
    `<path d="M 318 52 Q 346 78 380 56" stroke="${cg501C.amber}" stroke-width="3" fill="none"/>`
  const body = cg501Rect(0, 0, 480, 158, cg501C.white) +
    panel(4, 'circle', circle, 'e = 0') +
    panel(124, 'parabola', parab, 'e = 1') +
    panel(244, 'ellipse', ell, 'e < 1') +
    panel(364, 'hyperbola', hyp, 'e > 1')
  return cg501Svg(480, 158, ariaLabel, description, body)
}

/* ---------- figure 2: the focus–directrix construction on y² = 12x ---------- */
export const cg501ConstructionSvg = (ariaLabel: string, description: string): string => {
  const X = (x: number) => 200 + 12 * x
  const Y = (y: number) => 240 - 12 * y
  const body =
    cg501Rect(0, 0, 560, 420, cg501C.white) +
    cg501Axes(X(0), Y(0), 180, 150) +
    cg501Line(X(-3), 60, X(-3), 400, cg501C.red, 2.5, '7 5') +
    cg501Txt(X(-3), 48, 'directrix x = −3', 12, cg501C.red) +
    cg501Parab(X(0) - 12 * 0, Y(0), 12, 16) +
    cg501Dot(X(3), Y(0), cg501C.teal, 5) +
    cg501Halo(X(3) + 4, Y(0) - 12, 'focus S(3, 0)', 12, cg501C.teal, 'start') +
    /* witness (3,6): SP vertical = 6, PM horizontal = 6 */
    cg501Line(X(3), Y(0), X(3), Y(6), cg501C.green, 2.2) +
    cg501Line(X(-3), Y(6), X(3), Y(6), cg501C.amber, 2.2, '5 4') +
    cg501Dot(X(3), Y(6), cg501C.ink, 4.5) +
    cg501Plate(X(3) + 66, Y(6) + 4, 'P(3, 6): SP = 6 = PM', 11) +
    cg501Txt(X(3) + 66, Y(6) + 4, 'P(3, 6): SP = 6 = PM', 11, cg501C.ink) +
    /* witness (12,12): SP = 15 = PM */
    cg501Line(X(12), Y(0), X(12), Y(12), cg501C.green, 2.2) +
    cg501Line(X(-3), Y(12), X(12), Y(12), cg501C.amber, 2.2, '5 4') +
    cg501Dot(X(12), Y(12), cg501C.ink, 4.5) +
    cg501Plate(X(12) - 74, Y(12) - 14, 'Q(12, 12): SP = 15 = PM', 11) +
    cg501Txt(X(12) - 74, Y(12) - 14, 'Q(12, 12): SP = 15 = PM', 11, cg501C.ink) +
    cg501Txt(X(9), Y(0) + 22, 'SP = x + a on y² = 12x', 12, cg501C.ink)
  return cg501Svg(560, 420, ariaLabel, description, body)
}

/* ---------- figure 3: the four standard forms quadrant grid ---------- */
export const cg501FourFormsSvg = (ariaLabel: string, description: string): string => {
  const arm = (cx: number, cy: number, dir: 'r' | 'l' | 'u' | 'd', color: string, lab: string, focusLab: string): string => {
    const s = 20
    let d = ''
    if (dir === 'r') d = `<path d="M ${cx} ${cy} Q ${cx + s * 1.2} ${cy - s * 1.7} ${cx + s * 2.4} ${cy - s * 3.2} M ${cx} ${cy} Q ${cx + s * 1.2} ${cy + s * 1.7} ${cx + s * 2.4} ${cy + s * 3.2}" stroke="${color}" stroke-width="3" fill="none"/>` + cg501Dot(cx + s, cy, color, 4)
    if (dir === 'l') d = `<path d="M ${cx} ${cy} Q ${cx - s * 1.2} ${cy - s * 1.7} ${cx - s * 2.4} ${cy - s * 3.2} M ${cx} ${cy} Q ${cx - s * 1.2} ${cy + s * 1.7} ${cx - s * 2.4} ${cy + s * 3.2}" stroke="${color}" stroke-width="3" fill="none"/>` + cg501Dot(cx - s, cy, color, 4)
    if (dir === 'u') d = `<path d="M ${cx} ${cy} Q ${cx - s * 1.7} ${cy - s * 1.2} ${cx - s * 3.2} ${cy - s * 2.4} M ${cx} ${cy} Q ${cx + s * 1.7} ${cy - s * 1.2} ${cx + s * 3.2} ${cy - s * 2.4}" stroke="${color}" stroke-width="3" fill="none"/>` + cg501Dot(cx, cy - s, color, 4)
    if (dir === 'd') d = `<path d="M ${cx} ${cy} Q ${cx - s * 1.7} ${cy + s * 1.2} ${cx - s * 3.2} ${cy + s * 2.4} M ${cx} ${cy} Q ${cx + s * 1.7} ${cy + s * 1.2} ${cx + s * 3.2} ${cy + s * 2.4}" stroke="${color}" stroke-width="3" fill="none"/>` + cg501Dot(cx, cy + s, color, 4)
    let lx = cx, ly = cy + 26, anch = 'middle'
    if (dir === 'r') { lx = cx + s * 2.4 + 12; ly = cy + 2; anch = 'start' }
    if (dir === 'l') { lx = cx - s * 2.4 - 12; ly = cy + 2; anch = 'end' }
    if (dir === 'u') { lx = cx; ly = cy - s * 2.4 - 26; anch = 'middle' }
    if (dir === 'd') { lx = cx; ly = cy + s * 2.4 + 18; anch = 'middle' }
    return d + cg501Txt(lx, ly, lab, 12.5, color, anch, '700') + cg501Txt(lx, ly + 16, focusLab, 10.5, cg501C.sec, anch)
  }
  const body = cg501Rect(0, 0, 480, 380, cg501C.white) +
    cg501Line(240, 24, 240, 356, cg501C.light, 1.6, '6 5') +
    cg501Line(24, 190, 456, 190, cg501C.light, 1.6, '6 5') +
    cg501Dot(240, 190, cg501C.ink, 3.5) +
    arm(240, 190, 'r', cg501C.blue, 'y² = 4ax', 'focus (a, 0)') +
    arm(240, 190, 'l', cg501C.green, 'y² = −4ax', 'focus (−a, 0)') +
    arm(240, 190, 'u', cg501C.violet, 'x² = 4ay', 'focus (0, a)') +
    arm(240, 190, 'd', cg501C.amber, 'x² = −4ay', 'focus (0, −a)') +
    cg501Txt(240, 30, 'one vertex, four costumes — the directrix always sits a behind the vertex', 11, cg501C.sec)
  return cg501Svg(480, 380, ariaLabel, description, body)
}

/* ---------- figure 4: latus-rectum anatomy of y² = 12x ---------- */
export const cg501LatusRectumSvg = (ariaLabel: string, description: string): string => {
  const X = (x: number) => 170 + 16 * x
  const Y = (y: number) => 240 - 16 * y
  const body = cg501Rect(0, 0, 520, 400, cg501C.white) +
    cg501Axes(X(0), Y(0), 150, 160) +
    cg501Parab(X(0), Y(0), 16, 14) +
    cg501Line(X(3), Y(6), X(3), Y(-6), cg501C.teal, 3) +
    cg501Dot(X(3), Y(0), cg501C.teal, 5) +
    cg501Dot(X(3), Y(6), cg501C.teal, 4.5) +
    cg501Dot(X(3), Y(-6), cg501C.teal, 4.5) +
    cg501Halo(X(3) + 8, Y(6) - 8, 'A(3, 6)', 11.5, cg501C.teal, 'start') +
    cg501Halo(X(3) + 8, Y(-6) + 16, 'B(3, −6)', 11.5, cg501C.teal, 'start') +
    cg501Halo(X(3) - 10, Y(0) - 10, 'S(3, 0)', 11.5, cg501C.teal, 'end') +
    cg501Plate(392, 150, 'latus rectum AB = 4a = 12', 11.5) +
    cg501Txt(392, 150, 'latus rectum AB = 4a = 12', 11.5, cg501C.ink) +
    cg501Txt(392, 172, 'semi-latus rectum SA = 2a = 6', 11, cg501C.sec) +
    cg501Txt(392, 192, 'the focal chord ⊥ to the axis', 11, cg501C.sec)
  return cg501Svg(520, 400, ariaLabel, description, body)
}

/* ---------- figure 5: the shifted parabola (y−1)² = 12(x−2) ---------- */
export const cg501ShiftedSvg = (ariaLabel: string, description: string): string => {
  const X = (x: number) => 204 + 18 * x
  const Y = (y: number) => 260 - 18 * y
  const ghost = cg501Parab(X(0), Y(0), 18, 12, cg501C.light, 2)
  /* shifted curve: sweep the shifted coordinate */
  const pts: string[] = []
  const up: Array<[number, number]> = []
  const dn: Array<[number, number]> = []
  for (let t = 0.05; t <= 9.5; t += 0.1) {
    const yy = Math.sqrt(12 * t)
    up.push([X(2 + t), Y(1 - yy)])
    dn.push([X(2 + t), Y(1 + yy)])
  }
  const d = up.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ') +
    ' ' + dn.reverse().map((p) => `L ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
  const shifted = `<path d="${d}" fill="none" stroke="${cg501C.violet}" stroke-width="3" stroke-linecap="round"/>`
  const body = cg501Rect(0, 0, 560, 400, cg501C.white) +
    cg501Axes(X(0), Y(0), 190, 150) +
    ghost + shifted +
    cg501Line(X(-1), 60, X(-1), 380, cg501C.red, 2.4, '7 5') +
    cg501Txt(X(-1), 50, 'directrix x = −1', 12, cg501C.red) +
    cg501Dot(X(2), Y(1), cg501C.violet, 5) +
    cg501Halo(X(2) + 6, Y(1) + 18, 'vertex (2, 1)', 11.5, cg501C.violet, 'start') +
    cg501Dot(X(5), Y(1), cg501C.teal, 5) +
    cg501Halo(X(5) + 6, Y(1) - 10, 'focus (5, 1)', 11.5, cg501C.teal, 'start') +
    cg501Line(X(5), Y(1), X(5), Y(7), cg501C.green, 2.2) +
    cg501Line(X(-1), Y(7), X(5), Y(7), cg501C.amber, 2.2, '5 4') +
    cg501Dot(X(5), Y(7), cg501C.ink, 4.5) +
    cg501Plate(X(5) + 74, Y(7) + 6, 'P(5, 7): SP = 6 = PM', 11) +
    cg501Txt(X(5) + 74, Y(7) + 6, 'P(5, 7): SP = 6 = PM', 11, cg501C.ink) +
    cg501Txt(430, 360, '(y − 1)² = 12(x − 2)', 12.5, cg501C.violet, 'middle', '700') +
    cg501Txt(430, 378, 'ghost: y² = 12x', 10.5, cg501C.sec)
  return cg501Svg(560, 400, ariaLabel, description, body)
}

/* ---------- figure 6: position regions — the three probes ---------- */
export const cg501RegionsSvg = (ariaLabel: string, description: string): string => {
  const X = (x: number) => 170 + 14 * x
  const Y = (y: number) => 240 - 14 * y
  const body = cg501Rect(0, 0, 520, 400, cg501C.white) +
    cg501Axes(X(0), Y(0), 160, 160) +
    /* concave region tint: the area left of the parabola (toward the focus) */
    cg501Rect(20, 40, 170, 320, cg501C.panel, 6, 0.5) +
    cg501Parab(X(0), Y(0), 14, 14) +
    cg501Dot(X(3), Y(0), cg501C.teal, 5) +
    cg501Halo(X(3) + 6, Y(0) - 10, 'focus inside', 11, cg501C.teal, 'start') +
    cg501Dot(X(1), Y(3), cg501C.green, 5) +
    cg501Plate(X(1) + 6, Y(3) - 14, '(1, 3): S₁ = −3 inside', 10.5) +
    cg501Txt(X(1) + 6, Y(3) - 14, '(1, 3): S₁ = −3 inside', 10.5, cg501C.ink) +
    cg501Dot(X(0), Y(5), cg501C.red, 5) +
    cg501Plate(X(0) + 92, Y(5), '(0, 5): S₁ = 25 outside', 10.5) +
    cg501Txt(X(0) + 92, Y(5), '(0, 5): S₁ = 25 outside', 10.5, cg501C.ink) +
    cg501Dot(X(10), Y(4), cg501C.green, 5) +
    cg501Plate(X(10), Y(4) - 18, '(10, 4): S₁ = −104 inside', 10.5) +
    cg501Txt(X(10), Y(4) - 18, '(10, 4): S₁ = −104 inside', 10.5, cg501C.ink) +
    cg501Txt(430, 366, 'S₁ = y₁² − 4ax₁', 12, cg501C.ink, 'middle', '700') +
    cg501Txt(430, 384, 'negative → concave side', 10.5, cg501C.sec)
  return cg501Svg(520, 400, ariaLabel, description, body)
}

/* ---------- figure 7: the bisected chord 2y − 3x = 2 on y² = 12x ---------- */
export const cg501BisectedSvg = (ariaLabel: string, description: string): string => {
  const X = (x: number) => 210 + 26 * x
  const Y = (y: number) => 235 - 26 * y
  const e1x = 2 + (4 * Math.SQRT2) / 3, e1y = 4 + 2 * Math.SQRT2
  const e2x = 2 - (4 * Math.SQRT2) / 3, e2y = 4 - 2 * Math.SQRT2
  const body = cg501Rect(0, 0, 560, 400, cg501C.white) +
    cg501Axes(X(0), Y(0), 170, 160) +
    cg501Parab(X(0), Y(0), 26, 7.6) +
    cg501Line(X(e2x), Y(e2y), X(e1x), Y(e1y), cg501C.amber, 2.8) +
    cg501Dot(X(e1x), Y(e1y), cg501C.amber, 4.5) +
    cg501Dot(X(e2x), Y(e2y), cg501C.amber, 4.5) +
    cg501Dot(X(2), Y(4), cg501C.blue, 5.5) +
    cg501Halo(X(2) + 8, Y(4) - 10, 'midpoint (2, 4)', 11.5, cg501C.blue, 'start') +
    cg501Halo(X(e1x) + 2, Y(e1y) - 12, '(3.89, 6.83)', 10.5, cg501C.amber, 'start') +
    cg501Halo(X(e2x) - 2, Y(e2y) + 20, '(0.11, 1.17)', 10.5, cg501C.amber, 'end') +
    cg501Plate(430, 330, 'chord 2y − 3x = 2', 11.5) +
    cg501Txt(430, 330, 'chord 2y − 3x = 2', 11.5, cg501C.ink) +
    cg501Txt(430, 350, 'T = S₁: 4y − 6(x + 2) = −8', 10.5, cg501C.sec) +
    cg501Txt(430, 368, 'ends x = 2 ± 4√2⁄3', 10.5, cg501C.sec)
  return cg501Svg(560, 400, ariaLabel, description, body)
}
