/* SEAT 5.3 STAGE A — cg503 helpers + figure builders (MATHS RUN 160,
 * orchestrator-writes after the staged fast-tier agent returned empty — the
 * RUN 158/159 gateway-wall fallback, 7 consecutive empty deaths across fires).
 * Pure SVG code — the body file part-cg503-body.ts carries the Lesson object
 * and references these builders. Palette = the slate family of the cg4/cg502
 * precedent; every builder takes (ariaLabel, description) and embeds them as
 * aria-label + <title>/<desc>; every string is caret-free (Unicode
 * superscripts x², y², t₁, ⁻ only) and dollar-free. Workhorse throughout:
 * y² = 12x (a = 3). */

const cg503C = {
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
const cg503Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg503Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg503C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg503Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg503Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg503C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg503Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg503C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg503Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg503C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg503Dot = (x: number, y: number, color = cg503C.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg503Rect = (x: number, y: number, w: number, h: number, fill: string, rx = 4, op = 1): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${rx}" opacity="${op}"/>`

const cg503Axes = (x0: number, y0: number, w: number, h: number, color = cg503C.mid): string => {
  const ax = `<path d="M ${x0 - w} ${y0} L ${x0 + w} ${y0}" stroke="${color}" stroke-width="2"/>`
  const ay = `<path d="M ${x0} ${y0 + h} L ${x0} ${y0 - h}" stroke="${color}" stroke-width="2"/>`
  const heads = `<path d="M ${x0 + w} ${y0} l -7 -3.5 l 0 7 z" fill="${color}"/><path d="M ${x0} ${y0 - h} l -3.5 7 l 7 0 z" fill="${color}"/>`
  return ax + ay + heads
}

const cg503Plate = (x: number, y: number, s: string, size = 11, pad = 5): string => {
  const w = s.length * size * 0.56 + 2 * pad
  const h = size + 2 * pad
  return cg503Rect(x - w / 2, y - h + size * 0.28, w, h, cg503C.panel, 3, 0.92)
}

const cg503Arrow = (x1: number, y1: number, x2: number, y2: number, color: string, w = 2.4): string => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy)
  const ux = dx / len
  const uy = dy / len
  const hs = 8
  const head = `M ${x2} ${y2} L ${x2 - hs * ux + 3.2 * uy} ${y2 - hs * uy - 3.2 * ux} L ${x2 - hs * ux - 3.2 * uy} ${y2 - hs * uy + 3.2 * ux} z`
  return cg503Line(x1, y1, x2 - hs * ux * 0.6, y2 - hs * uy * 0.6, color, w) +
    `<path d="${head}" fill="${color}"/>`
}

const cg503Bracket = (x1: number, x2: number, y: number, color: string, label: string, size = 10.5, labelDy = 14): string => {
  const mid = (x1 + x2) / 2
  return cg503Line(x1, y, x2, y, color, 2) +
    cg503Line(x1, y - 4, x1, y + 4, color, 2) +
    cg503Line(x2, y - 4, x2, y + 4, color, 2) +
    cg503Txt(mid, y + labelDy, label, size, color)
}

/* BOTH branches of y² = 12x as one path */
const cg503Parab = (x0: number, y0: number, scale: number, xmax: number, color = cg503C.blue, w = 3): string => {
  const upper: Array<[number, number]> = []
  const lower: Array<[number, number]> = []
  for (let x = 0.05; x <= xmax + 1e-9; x += Math.max(0.08, xmax / 90)) {
    const y = Math.sqrt(12 * x)
    upper.push([x0 + scale * x, y0 - scale * y])
    lower.push([x0 + scale * x, y0 + scale * y])
  }
  const d = upper.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ') +
    ' ' + lower.reverse().map((p) => `L ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`
}

const cg503Svg = (w: number, h: number, aria: string, desc: string, body: string): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}"><title>${aria}</title><desc>${desc}</desc>${body}</svg>`

/* ---------- figure 1: the tangent point form at (3, 6) ---------- */
export const cg503TangentPointSvg = (ariaLabel: string, description: string): string => {
  const X = (x: number) => 200 + 11 * x
  const Y = (y: number) => 230 - 11 * y
  const body = cg503Rect(0, 0, 560, 420, cg503C.white) +
    cg503Axes(X(0), Y(0), 170, 150) +
    cg503Parab(X(0), Y(0), 11, 13) +
    cg503Line(X(-3), Y(-12), X(-3), Y(12), cg503C.teal, 1.8, '6 5') +
    cg503Halo(X(-3) - 6, Y(11), 'directrix x = −3', 10.5, cg503C.teal, 'end') +
    cg503Line(X(-3), Y(0), X(10), Y(13), cg503C.amber, 3) +
    cg503Dot(X(3), Y(0), cg503C.teal, 5) +
    cg503Halo(X(3) + 8, Y(0) + 18, 'focus (3, 0)', 11.5, cg503C.teal, 'start') +
    cg503Dot(X(3), Y(6), cg503C.violet, 5.5) +
    cg503Halo(X(3) + 10, Y(6) - 10, 'contact (3, 6)', 11, cg503C.violet, 'start') +
    cg503Dot(X(-3), Y(0), cg503C.green, 5) +
    cg503Halo(X(-3) - 8, Y(0) + 20, 'tangent meets axis (−3, 0)', 10.5, cg503C.green, 'end') +
    cg503Plate(462, 96, 'tangent y = x + 3', 11) +
    cg503Txt(462, 96, 'tangent y = x + 3', 11, cg503C.ink) +
    cg503Txt(462, 118, 'slope 1, from yy₁ = 2a(x + x₁)', 10.5, cg503C.sec) +
    cg503Txt(462, 138, '6y = 6(x + 3) at (3, 6)', 10.5, cg503C.sec) +
    cg503Txt(280, 400, 'the point-form tangent at (x₁, y₁): yy₁ = 2a(x + x₁)', 12, cg503C.ink, 'middle', '700')
  return cg503Svg(560, 420, ariaLabel, description, body)
}

/* ---------- figure 2: the slope-form contact map ---------- */
export const cg503SlopeFormSvg = (ariaLabel: string, description: string): string => {
  const X = (x: number) => 180 + 10 * x
  const Y = (y: number) => 240 - 10 * y
  const body = cg503Rect(0, 0, 560, 420, cg503C.white) +
    cg503Axes(X(0), Y(0), 170, 146) +
    cg503Parab(X(0), Y(0), 10, 16) +
    cg503Line(X(-2.5), Y(-13 / 12), X(8), Y(155 / 12), cg503C.amber, 2.8) +
    cg503Dot(X(27 / 16), Y(9 / 2), cg503C.amber, 5.5) +
    cg503Halo(X(27 / 16) + 8, Y(9 / 2) - 10, 'contact (27/16, 9/2)', 10.5, cg503C.amber, 'start') +
    cg503Line(X(-12), Y(0), X(16), Y(14), cg503C.violet, 2.8) +
    cg503Dot(X(12), Y(12), cg503C.violet, 5.5) +
    cg503Halo(X(12) - 8, Y(12) - 12, 'contact (12, 12)', 10.5, cg503C.violet, 'end') +
    cg503Dot(X(3), Y(0), cg503C.teal, 5) +
    cg503Halo(X(3) + 8, Y(0) + 18, 'focus (3, 0)', 11.5, cg503C.teal, 'start') +
    cg503Plate(462, 120, 'm = 4/3: y = (4/3)x + 9/4', 10.5) +
    cg503Txt(462, 120, 'm = 4/3: y = (4/3)x + 9/4', 10.5, cg503C.amber) +
    cg503Txt(462, 140, 't = 2: 2y = x + 12, slope 1/2', 10.5, cg503C.violet) +
    cg503Txt(462, 160, 'every m owns exactly one tangent', 10.5, cg503C.sec) +
    cg503Txt(280, 400, 'slope form y = mx + a/m touches at (a/m², 2a/m)', 12, cg503C.ink, 'middle', '700')
  return cg503Svg(560, 420, ariaLabel, description, body)
}

/* ---------- figure 3: tangents at focal-chord ends meet on the directrix ---------- */
export const cg503DirectrixMeetSvg = (ariaLabel: string, description: string): string => {
  const X = (x: number) => 230 + 11 * x
  const Y = (y: number) => 250 - 11 * y
  const body = cg503Rect(0, 0, 560, 420, cg503C.white) +
    cg503Axes(X(0), Y(0), 170, 136) +
    cg503Parab(X(0), Y(0), 11, 13) +
    cg503Line(X(-3), Y(-12), X(-3), Y(12), cg503C.teal, 2.2, '6 5') +
    cg503Halo(X(-3) - 8, Y(10), 'directrix x = −3', 11, cg503C.teal, 'end') +
    cg503Line(X(12), Y(12), X(0.75), Y(-3), cg503C.amber, 3) +
    cg503Line(X(-3), Y(9 / 2), X(13), Y(25 / 2), cg503C.blue, 2.6) +
    cg503Line(X(-1.5), Y(3 / 2), X(5.5), Y(-25 / 2), cg503C.green, 2.6) +
    cg503Dot(X(3), Y(0), cg503C.teal, 5) +
    cg503Halo(X(3) + 8, Y(0) + 20, 'focus (3, 0)', 11.5, cg503C.teal, 'start') +
    cg503Dot(X(12), Y(12), cg503C.blue, 5) +
    cg503Halo(X(12) - 6, Y(12) - 12, 'P(2) and its tangent', 10.5, cg503C.blue, 'end') +
    cg503Dot(X(0.75), Y(-3), cg503C.green, 5) +
    cg503Halo(X(0.75) + 8, Y(-3) + 18, 'P(−½) and its tangent', 10.5, cg503C.green, 'start') +
    cg503Dot(X(-3), Y(9 / 2), cg503C.red, 6) +
    cg503Plate(X(-3) - 96, Y(9 / 2) - 24, 'tangents meet (−3, 9/2)', 10.5) +
    cg503Txt(X(-3) - 96, Y(9 / 2) - 24, 'tangents meet (−3, 9/2)', 10.5, cg503C.ink) +
    cg503Txt(280, 400, 'focal-chord tangents meet on the directrix: (at₁t₂, a(t₁ + t₂)) = (−3, 9/2)', 11.5, cg503C.ink, 'middle', '700')
  return cg503Svg(560, 420, ariaLabel, description, body)
}

/* ---------- figure 4: the pair of tangents from (−1, 2) ---------- */
export const cg503PairTangentsSvg = (ariaLabel: string, description: string): string => {
  const X = (x: number) => 200 + 13 * x
  const Y = (y: number) => 200 - 13 * y
  const body = cg503Rect(0, 0, 560, 420, cg503C.white) +
    cg503Axes(X(0), Y(0), 160, 150) +
    cg503Parab(X(0), Y(0), 13, 9.5) +
    cg503Line(X(-3.5), Y(-0.5), X(9), Y(12), cg503C.blue, 2.8) +
    cg503Line(X(-4), Y(11), X(3.5), Y(-23 / 2), cg503C.green, 2.8) +
    cg503Line(X(0), Y(-3), X(3.6), Y(39 / 5), cg503C.amber, 2.4, '7 5') +
    cg503Dot(X(-1), Y(2), cg503C.red, 6) +
    cg503Halo(X(-1) - 10, Y(2) - 8, 'from (−1, 2)', 11, cg503C.red, 'end') +
    cg503Dot(X(3), Y(6), cg503C.violet, 5.5) +
    cg503Halo(X(3) + 10, Y(6) - 8, 'touch (3, 6)', 11, cg503C.violet, 'start') +
    cg503Dot(X(1 / 3), Y(-2), cg503C.violet, 5.5) +
    cg503Halo(X(1 / 3) + 10, Y(-2) + 20, 'touch (1/3, −2)', 11, cg503C.violet, 'start') +
    cg503Plate(452, 300, 'y = x + 3  and  y = −3x − 1', 10.5) +
    cg503Txt(452, 300, 'y = x + 3  and  y = −3x − 1', 10.5, cg503C.ink) +
    cg503Txt(452, 320, 'chord of contact y = 3x − 3', 10.5, cg503C.amber) +
    cg503Txt(452, 340, 'from T² = S·S₁, S₁ = 16', 10.5, cg503C.sec) +
    cg503Txt(280, 400, 'the pair of tangents from an outside point, T² = SS₁', 12, cg503C.ink, 'middle', '700')
  return cg503Svg(560, 420, ariaLabel, description, body)
}

/* ---------- figure 5: the normal anatomy at (3, 6) ---------- */
export const cg503NormalAnatomySvg = (ariaLabel: string, description: string): string => {
  const X = (x: number) => 230 + 11 * x
  const Y = (y: number) => 250 - 11 * y
  /* one-sided axis (up-only) + upper-branch-only curve: keeps the bottom strip
   * clear for the subtangent/subnormal bracket labels (the detector bar) */
  const upper: Array<[number, number]> = []
  for (let x = 0.05; x <= 12 + 1e-9; x += Math.max(0.08, 12 / 90)) {
    const y = Math.sqrt(12 * x)
    upper.push([X(x), Y(y)])
  }
  const parabUp = `<path d="${upper.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt[0].toFixed(1)} ${pt[1].toFixed(1)}`).join(' ')}" fill="none" stroke="${cg503C.blue}" stroke-width="3" stroke-linecap="round"/>`
  const axH = cg503Line(X(-15.4), Y(0), X(15.5), Y(0), cg503C.mid, 2) +
    `<path d="M ${X(15.5)} ${Y(0)} l -7 -3.5 l 0 7 z" fill="${cg503C.mid}"/>`
  const axV = cg503Line(X(0), Y(0), X(0), Y(12.3), cg503C.mid, 2) +
    `<path d="M ${X(0)} ${Y(12.3)} l -3.5 7 l 7 0 z" fill="${cg503C.mid}"/>`
  const body = cg503Rect(0, 0, 560, 420, cg503C.white) +
    axH + axV +
    parabUp +
    cg503Line(X(-3), Y(0), X(8), Y(11), cg503C.blue, 2.8) +
    cg503Halo(X(6.4), Y(9.4) + 16, 'tangent y = x + 3', 10.5, cg503C.blue, 'start') +
    cg503Line(X(2), Y(7), X(10.5), Y(-3 / 2), cg503C.amber, 2.8) +
    cg503Halo(X(9.4) + 10, Y(-1.4) - 12, 'normal y + x = 9', 10.5, cg503C.amber, 'start') +
    cg503Dot(X(3), Y(6), cg503C.violet, 5.5) +
    cg503Halo(X(3) + 10, Y(6) - 10, 'P(1) = (3, 6)', 11, cg503C.violet, 'start') +
    cg503Dot(X(-3), Y(0), cg503C.blue, 5) +
    cg503Dot(X(9), Y(0), cg503C.amber, 5) +
    cg503Bracket(X(-3), X(3), Y(0) + 26, cg503C.blue, 'subtangent 6 = 2x₁', 10.5, 40) +
    cg503Bracket(X(3), X(9), Y(0) + 26, cg503C.amber, 'subnormal 6 = 2a', 10.5, 58) +
    cg503Plate(468, 300, 'lengths 6√2 each', 10.5) +
    cg503Txt(468, 300, 'lengths 6√2 each', 10.5, cg503C.ink) +
    cg503Txt(468, 320, 'tangent slope 1, normal slope −1', 10.5, cg503C.sec) +
    cg503Txt(280, 400, 'the normal at P: perpendicular to the tangent, foot x₁ + 2a on the axis', 11.5, cg503C.ink, 'middle', '700')
  return cg503Svg(560, 420, ariaLabel, description, body)
}

/* ---------- figure 6: the three normals from (12, 0) ---------- */
export const cg503ThreeNormalsSvg = (ariaLabel: string, description: string): string => {
  const X = (x: number) => 170 + 13 * x
  const Y = (y: number) => 170 - 13 * y
  const body = cg503Rect(0, 0, 560, 420, cg503C.white) +
    cg503Axes(X(0), Y(0), 166, 145) +
    cg503Parab(X(0), Y(0), 13, 12) +
    cg503Line(X(4), Y(-8 * Math.SQRT2), X(12), Y(0), cg503C.green, 2.6) +
    cg503Line(X(4), Y(8 * Math.SQRT2), X(12), Y(0), cg503C.amber, 2.6) +
    cg503Dot(X(12), Y(0), cg503C.red, 6) +
    cg503Halo(X(12) + 10, Y(0) - 8, 'from (12, 0)', 11, cg503C.red, 'start') +
    cg503Dot(X(0), Y(0), cg503C.blue, 5.5) +
    cg503Halo(X(0) + 10, Y(0) + 20, 'contact (0, 0), slope 0', 10.5, cg503C.blue, 'start') +
    cg503Dot(X(6), Y(6 * Math.SQRT2), cg503C.amber, 5) +
    cg503Halo(X(6) - 8, Y(6 * Math.SQRT2) - 8, '(6, 6√2), slope −√2', 10.5, cg503C.amber, 'end') +
    cg503Dot(X(6), Y(-6 * Math.SQRT2), cg503C.green, 5) +
    cg503Halo(X(6) - 8, Y(-6 * Math.SQRT2) + 22, '(6, −6√2), slope √2', 10.5, cg503C.green, 'end') +
    cg503Plate(452, 96, 'cubic 3m(m² − 2) = 0', 10.5) +
    cg503Txt(452, 96, 'cubic 3m(m² − 2) = 0', 10.5, cg503C.ink) +
    cg503Txt(452, 116, 'slopes m = 0, ±√2', 10.5, cg503C.sec) +
    cg503Txt(452, 136, 'conormal sum t₁ + t₂ + t₃ = 0', 10.5, cg503C.sec) +
    cg503Txt(280, 400, 'three normals from an outside point; the parameters sum to zero', 11.5, cg503C.ink, 'middle', '700')
  return cg503Svg(560, 420, ariaLabel, description, body)
}

/* ---------- figure 7: the reflection property ---------- */
export const cg503ReflectionSvg = (ariaLabel: string, description: string): string => {
  const X = (x: number) => 170 + 11 * x
  const Y = (y: number) => 250 - 11 * y
  const body = cg503Rect(0, 0, 560, 420, cg503C.white) +
    cg503Axes(X(0), Y(0), 166, 136) +
    cg503Parab(X(0), Y(0), 11, 12) +
    cg503Line(X(-4.2), Y(-7 / 5), X(8), Y(11), cg503C.sec, 1.8, '6 5') +
    cg503Halo(X(7.2), Y(10.2) + 18, 'the tangent is the mirror', 10.5, cg503C.sec, 'start') +
    cg503Arrow(X(-6), Y(6), X(3), Y(6), cg503C.amber, 2.6) +
    cg503Halo(X(-6), Y(6) - 26, 'in: parallel to the axis', 10.5, cg503C.amber, 'start') +
    cg503Arrow(X(3), Y(6), X(3), Y(0.4), cg503C.violet, 2.6) +
    cg503Halo(X(3) + 12, Y(3), 'out: through the focus', 10.5, cg503C.violet, 'start') +
    cg503Dot(X(3), Y(6), cg503C.violet, 5.5) +
    cg503Halo(X(3) - 10, Y(6) + 20, 'P(1) = (3, 6)', 11, cg503C.violet, 'end') +
    cg503Dot(X(3), Y(0), cg503C.teal, 5.5) +
    cg503Halo(X(3) + 12, Y(0) + 20, 'focus (3, 0)', 11.5, cg503C.teal, 'start') +
    cg503Plate(462, 300, 'subnormal constant 2a', 10.5) +
    cg503Txt(462, 300, 'subnormal constant 2a', 10.5, cg503C.ink) +
    cg503Txt(462, 320, 'the law behind the headlight beam', 10.5, cg503C.sec) +
    cg503Txt(280, 400, 'rays parallel to the axis reflect straight through the focus', 12, cg503C.ink, 'middle', '700')
  return cg503Svg(560, 420, ariaLabel, description, body)
}

/* ---------- solution figure SF1: the tangent at P(2) = (12, 12) ---------- */
export const cg503SolTangentSvg = (ariaLabel: string, description: string): string => {
  const X = (x: number) => 180 + 9 * x
  const Y = (y: number) => 230 - 9 * y
  const body = cg503Rect(0, 0, 560, 420, cg503C.white) +
    cg503Axes(X(0), Y(0), 175, 155) +
    cg503Parab(X(0), Y(0), 9, 16) +
    cg503Line(X(-12), Y(0), X(18), Y(15), cg503C.blue, 2.8) +
    cg503Dot(X(12), Y(12), cg503C.violet, 5.5) +
    cg503Halo(X(12) - 8, Y(12) - 12, 'P(2) = (12, 12)', 11, cg503C.violet, 'end') +
    cg503Dot(X(-12), Y(0), cg503C.green, 5) +
    cg503Halo(X(-12) + 6, Y(0) + 20, 'axis foot (−12, 0)', 10.5, cg503C.green, 'start') +
    cg503Dot(X(3), Y(0), cg503C.teal, 5) +
    cg503Halo(X(3) + 8, Y(0) + 18, 'focus (3, 0)', 11.5, cg503C.teal, 'start') +
    cg503Plate(452, 120, 'tangent 2y = x + 12', 10.5) +
    cg503Txt(452, 120, 'tangent 2y = x + 12', 10.5, cg503C.blue) +
    cg503Txt(452, 140, 'slope 1/t = 1/2', 10.5, cg503C.sec) +
    cg503Txt(280, 400, 'ty = x + at² at t = 2: 2y = x + 12, meeting the axis at (−12, 0)', 11.5, cg503C.ink, 'middle', '700')
  return cg503Svg(560, 420, ariaLabel, description, body)
}

/* ---------- solution figure SF2: the normal-cubic picture ---------- */
export const cg503SolCubicSvg = (ariaLabel: string, description: string): string => {
  const ox = 260, oy = 170, px = 70, py = 14
  const pts: string[] = []
  for (let m = -1.9; m <= 1.9001; m += 0.02) {
    const v = 3 * m * m * m - 6 * m
    pts.push(`${pts.length === 0 ? 'M' : 'L'} ${(ox + m * px).toFixed(1)} ${(oy - v * py).toFixed(1)}`)
  }
  const body = cg503Rect(0, 0, 520, 340, cg503C.white) +
    cg503Axes(ox, oy, 145, 135) +
    cg503Txt(ox + 148, oy + 4, 'm', 12, cg503C.ink, 'start') +
    cg503Txt(ox - 12, oy - 135, '3m³ − 6m', 12, cg503C.ink) +
    `<path d="${pts.join(' ')}" fill="none" stroke="${cg503C.blue}" stroke-width="3"/>` +
    cg503Dot(ox, oy, cg503C.violet, 5.5) +
    cg503Halo(ox + 4, oy + 22, 'm = 0', 11, cg503C.violet, 'start') +
    cg503Dot(ox - Math.SQRT2 * px, oy, cg503C.amber, 5.5) +
    cg503Halo(ox - Math.SQRT2 * px - 8, oy - 12, 'm = −√2', 11, cg503C.amber, 'end') +
    cg503Dot(ox + Math.SQRT2 * px, oy, cg503C.green, 5.5) +
    cg503Halo(ox + Math.SQRT2 * px + 8, oy + 22, 'm = √2', 11, cg503C.green, 'start') +
    cg503Plate(430, 60, '3m(m² − 2) = 0', 10.5) +
    cg503Txt(430, 60, '3m(m² − 2) = 0', 10.5, cg503C.ink) +
    cg503Txt(260, 322, 'the normal-slope cubic for normals from (12, 0) on y² = 12x', 11.5, cg503C.ink)
  return cg503Svg(520, 340, ariaLabel, description, body)
}

/* ---------- solution figure SF3: the subtangent/subnormal strip at (3, 6) ---------- */
export const cg503SolSubnormalSvg = (ariaLabel: string, description: string): string => {
  const x0 = 60, u = 24, ay = 90
  const body = cg503Rect(0, 0, 560, 220, cg503C.white) +
    cg503Line(x0, ay, x0 + 12 * u, ay, cg503C.mid, 3) +
    cg503Dot(x0 + 3 * u, ay, cg503C.ink, 5) +
    cg503Halo(x0 + 3 * u, ay - 14, 'vertex 0', 11, cg503C.ink) +
    cg503Dot(x0, ay, cg503C.blue, 5) +
    cg503Halo(x0, ay - 14, 'tangent foot −3', 10.5, cg503C.blue) +
    cg503Dot(x0 + 6 * u, ay, cg503C.violet, 5) +
    cg503Halo(x0 + 6 * u, ay - 14, 'contact 3', 11, cg503C.violet) +
    cg503Dot(x0 + 12 * u, ay, cg503C.amber, 5) +
    cg503Halo(x0 + 12 * u, ay - 14, 'normal foot 9', 11, cg503C.amber) +
    cg503Bracket(x0, x0 + 6 * u, ay + 34, cg503C.blue, 'subtangent 2x₁ = 6', 10.5) +
    cg503Bracket(x0 + 6 * u, x0 + 12 * u, ay + 34, cg503C.amber, 'subnormal 2a = 6', 10.5) +
    cg503Txt(x0 + 6 * u, ay + 82, 'at P(1) = (3, 6): the axis strip of lesson 5.3', 11.5, cg503C.sec)
  return cg503Svg(560, 220, ariaLabel, description, body)
}
