/* SEAT 5.2 STAGE A — cg502 helpers + figure builders (parallel-swarm RUN 159,
 * orchestrator-writes after the gateway wall — the RUN 158 precedent; the ladder
 * law: helpers first, body second). Pure SVG code — the body file
 * part-cg502-body.ts carries the Lesson object and references these builders.
 * Palette = the slate family of the cg4 precedent; every builder takes
 * (ariaLabel, description) and embeds them as aria-label + <title>/<desc>;
 * every string is caret-free (Unicode superscripts x², y², t₁, ⁻ only) and
 * dollar-free. */

const cg502C = {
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
const cg502Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg502Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg502C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg502Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg502Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg502C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg502Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg502C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg502Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg502C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg502Dot = (x: number, y: number, color = cg502C.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg502Rect = (x: number, y: number, w: number, h: number, fill: string, rx = 4, op = 1): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${rx}" opacity="${op}"/>`

const cg502Axes = (x0: number, y0: number, w: number, h: number, color = cg502C.mid): string => {
  const ax = `<path d="M ${x0 - w} ${y0} L ${x0 + w} ${y0}" stroke="${color}" stroke-width="2"/>`
  const ay = `<path d="M ${x0} ${y0 + h} L ${x0} ${y0 - h}" stroke="${color}" stroke-width="2"/>`
  const heads = `<path d="M ${x0 + w} ${y0} l -7 -3.5 l 0 7 z" fill="${color}"/><path d="M ${x0} ${y0 - h} l -3.5 7 l 7 0 z" fill="${color}"/>`
  return ax + ay + heads
}

const cg502Plate = (x: number, y: number, s: string, size = 11, pad = 5): string => {
  const w = s.length * size * 0.56 + 2 * pad
  const h = size + 2 * pad
  return cg502Rect(x - w / 2, y - h + size * 0.28, w, h, cg502C.panel, 3, 0.92)
}

/* BOTH branches of y² = 12x as one path */
const cg502Parab = (x0: number, y0: number, scale: number, xmax: number, color = cg502C.blue, w = 3): string => {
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

const cg502Svg = (w: number, h: number, aria: string, desc: string, body: string): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}"><title>${aria}</title><desc>${desc}</desc>${body}</svg>`

/* ---------- figure 1: the parametric point P(t) ---------- */
export const cg502ParametricSvg = (ariaLabel: string, description: string): string => {
  const X = (x: number) => 150 + 13 * x
  const Y = (y: number) => 250 - 13 * y
  const body = cg502Rect(0, 0, 540, 400, cg502C.white) +
    cg502Axes(X(0), Y(0), 170, 150) +
    cg502Parab(X(0), Y(0), 13, 16) +
    cg502Dot(X(3), Y(0), cg502C.teal, 5) +
    cg502Halo(X(3) + 6, Y(0) - 10, 'focus (3, 0)', 11.5, cg502C.teal, 'start') +
    cg502Dot(X(0.75), Y(3), cg502C.green, 4.5) +
    cg502Halo(X(0.75) + 8, Y(3) + 18, 'P(½) = (0.75, 3)', 10.5, cg502C.green, 'start') +
    cg502Dot(X(3), Y(6), cg502C.violet, 4.5) +
    cg502Halo(X(3) + 8, Y(6) - 8, 'P(1) = (3, 6)', 10.5, cg502C.violet, 'start') +
    cg502Dot(X(12), Y(12), cg502C.ink, 4.5) +
    cg502Halo(X(12) + 4, Y(12) - 12, 'P(2) = (12, 12)', 10.5, cg502C.ink, 'start') +
    cg502Line(X(12), Y(12), X(3), Y(0), cg502C.amber, 2.2) +
    cg502Plate(X(9), Y(6), 'SP(2) = a(1 + t²) = 3·5 = 15', 11) +
    cg502Txt(X(9), Y(6), 'SP(2) = a(1 + t²) = 3·5 = 15', 11, cg502C.ink) +
    cg502Txt(430, 376, 'P(t) = (3t², 6t) on y² = 12x', 12, cg502C.ink, 'middle', '700')
  return cg502Svg(540, 400, ariaLabel, description, body)
}

/* ---------- figure 2: the pinned focal chord t₁ = 2, t₂ = −½ ---------- */
export const cg502FocalChordSvg = (ariaLabel: string, description: string): string => {
  const X = (x: number) => 150 + 11 * x
  const Y = (y: number) => 290 - 11 * y
  const body = cg502Rect(0, 0, 560, 420, cg502C.white) +
    cg502Axes(X(0), Y(0), 180, 170) +
    cg502Parab(X(0), Y(0), 11, 17) +
    cg502Line(X(12), Y(12), X(0.75), Y(-3), cg502C.amber, 3) +
    cg502Dot(X(3), Y(0), cg502C.teal, 5) +
    cg502Halo(X(3) - 8, Y(0) - 12, 'focus (3, 0)', 11.5, cg502C.teal, 'end') +
    cg502Dot(X(12), Y(12), cg502C.violet, 5) +
    cg502Halo(X(12) + 4, Y(12) - 10, 'P(2) = (12, 12)', 11, cg502C.violet, 'start') +
    cg502Dot(X(0.75), Y(-3), cg502C.green, 5) +
    cg502Halo(X(0.75) + 8, Y(-3) + 20, 'P(−½) = (0.75, −3)', 11, cg502C.green, 'start') +
    cg502Plate(X(7.4), Y(4.6), 'SP₁ = 15', 11) +
    cg502Txt(X(7.4), Y(4.6), 'SP₁ = 15', 11, cg502C.ink) +
    cg502Plate(X(1.7), Y(-1.2), 'SP₂ = 15/4', 11) +
    cg502Txt(X(1.7), Y(-1.2), 'SP₂ = 15/4', 11, cg502C.ink) +
    cg502Txt(452, 400, 't₁t₂ = 2·(−½) = −1', 12, cg502C.amber, 'middle', '700')
  return cg502Svg(560, 420, ariaLabel, description, body)
}

/* ---------- figure 3: the harmonic-mean bar ---------- */
export const cg502HarmonicSvg = (ariaLabel: string, description: string): string => {
  const x0 = 70
  const unit = 26 /* 15 units -> 390 px; 15/4 -> 97.5 px */
  const s1 = 15 * unit
  const s2 = 3.75 * unit
  const hm = 6 * unit
  const body = cg502Rect(0, 0, 560, 220, cg502C.white) +
    cg502Line(x0, 80, x0 + s1, 80, cg502C.blue, 8) +
    cg502Line(x0 + s1 + 6, 80, x0 + s1 + 6 + s2, 80, cg502C.green, 8) +
    cg502Halo(x0 + s1 / 2, 60, 'SP₁ = 15', 12, cg502C.blue) +
    cg502Halo(x0 + s1 + 6 + s2 / 2, 60, 'SP₂ = 15/4', 12, cg502C.green) +
    cg502Line(x0, 130, x0 + hm, 130, cg502C.amber, 5) +
    cg502Dot(x0 + hm, 130, cg502C.amber, 5) +
    cg502Halo(x0 + hm + 10, 134, 'harmonic mean = 2·15·(15/4)/(15 + 15/4) = 6 = 2a', 11.5, cg502C.amber, 'start') +
    cg502Txt(x0, 170, 'the semi-latus rectum is the harmonic mean of the two segments of ANY focal chord', 11.5, cg502C.sec, 'start') +
    cg502Txt(x0, 190, '1/SP₁ + 1/SP₂ = 1/15 + 4/15 = 1/3 = 1/a', 11.5, cg502C.sec, 'start')
  return cg502Svg(560, 220, ariaLabel, description, body)
}

/* ---------- figure 4: the focal chord length family L(m) ---------- */
export const cg502LengthCurveSvg = (ariaLabel: string, description: string): string => {
  const ox = 70, oy = 280, px = 120, py = 5.6 /* L up to 48 px */
  const pts: string[] = []
  for (let m = 0.4; m <= 3.0001; m += 0.05) {
    const L = 12 * (1 + m * m) / (m * m)
    pts.push(`${pts.length === 0 ? 'M' : 'L'} ${(ox + m * px).toFixed(1)} ${(oy - L * py).toFixed(1)}`)
  }
  const body = cg502Rect(0, 0, 520, 340, cg502C.white) +
    cg502Axes(ox, oy, 380, 240) +
    cg502Txt(ox + 390, oy + 4, 'm', 12, cg502C.ink, 'start') +
    cg502Txt(ox - 12, oy - 240, 'L', 12, cg502C.ink) +
    cg502Line(ox, oy - 12 * py, ox + 360, oy - 12 * py, cg502C.teal, 2, '7 5') +
    cg502Halo(ox + 300, oy - 12 * py - 10, 'asymptote L = 4a = 12', 11, cg502C.teal, 'start') +
    `<path d="${pts.join(' ')}" fill="none" stroke="${cg502C.blue}" stroke-width="3"/>` +
    cg502Dot(ox + (4 / 3) * px, oy - 18.75 * py, cg502C.violet, 5) +
    cg502Plate(ox + (4 / 3) * px + 88, oy - 18.75 * py - 4, 'm = 4/3: L = 75/4 = 18.75', 10.5) +
    cg502Txt(ox + (4 / 3) * px + 88, oy - 18.75 * py - 4, 'm = 4/3: L = 75/4 = 18.75', 10.5, cg502C.ink) +
    cg502Txt(ox + 200, 322, 'L(m) = 4a(1 + m²)/m² — every slope m ≠ 0 owns exactly one focal chord', 11.5, cg502C.ink)
  return cg502Svg(520, 340, ariaLabel, description, body)
}

/* ---------- figure 5: perpendicular focal chords m = 4/3 and m = −3/4 ---------- */
export const cg502PerpPairSvg = (ariaLabel: string, description: string): string => {
  const X = (x: number) => 160 + 9 * x
  const Y = (y: number) => 240 - 9 * y
  /* chord 2 (slope −3/4): ends t = 1/3 and t = −3; keep the visible span honest */
  const body = cg502Rect(0, 0, 560, 420, cg502C.white) +
    cg502Axes(X(0), Y(0), 180, 160) +
    cg502Parab(X(0), Y(0), 9, 15) +
    cg502Line(X(12), Y(12), X(0.75), Y(-3), cg502C.blue, 3) +
    cg502Line(X(1 / 3), Y(2), X(9), Y(-15), cg502C.green, 3) +
    cg502Dot(X(3), Y(0), cg502C.teal, 5) +
    cg502Halo(X(3) + 8, Y(0) + 18, 'focus (3, 0)', 11.5, cg502C.teal, 'start') +
    cg502Dot(X(12), Y(12), cg502C.blue, 4.5) +
    cg502Halo(X(12) - 4, Y(12) - 12, 'P(2)', 11, cg502C.blue, 'end') +
    cg502Dot(X(0.75), Y(-3), cg502C.blue, 4.5) +
    cg502Halo(X(0.75) - 8, Y(-3) + 18, 'P(−½)', 11, cg502C.blue, 'end') +
    cg502Dot(X(1 / 3), Y(2), cg502C.green, 4.5) +
    cg502Halo(X(1 / 3) + 10, Y(2) - 6, 'P(1/3)', 11, cg502C.green, 'start') +
    cg502Dot(X(3.5), Y(-7), cg502C.green, 4.5) +
    cg502Halo(X(3.5) + 10, Y(-7) + 4, 'on the m′ = −3/4 chord', 10.5, cg502C.green, 'start') +
    cg502Plate(432, 60, 'L(4/3) = 75/4', 11) +
    cg502Txt(432, 60, 'L(4/3) = 75/4', 11, cg502C.blue) +
    cg502Plate(432, 84, 'L(−3/4) = 100/3', 11) +
    cg502Txt(432, 84, 'L(−3/4) = 100/3', 11, cg502C.green) +
    cg502Txt(432, 108, '1/L + 1/L′ = 1/12 = 1/(4a)', 11, cg502C.ink) +
    cg502Txt(432, 128, 'perpendicular focal chords', 10.5, cg502C.sec)
  return cg502Svg(560, 420, ariaLabel, description, body)
}

/* ---------- figure 6: the slope-1 focal chord, length 24 ---------- */
export const cg502SlopeOneSvg = (ariaLabel: string, description: string): string => {
  const X = (x: number) => 150 + 11 * x
  const Y = (y: number) => 290 - 11 * y
  const ax = 9 + 6 * Math.SQRT2, ay = 6 + 6 * Math.SQRT2
  const bx = 9 - 6 * Math.SQRT2, by = 6 - 6 * Math.SQRT2
  const body = cg502Rect(0, 0, 560, 420, cg502C.white) +
    cg502Axes(X(0), Y(0), 180, 170) +
    cg502Parab(X(0), Y(0), 11, 17) +
    cg502Line(X(bx), Y(by), X(ax), Y(ay), cg502C.violet, 3) +
    cg502Dot(X(3), Y(0), cg502C.teal, 5) +
    cg502Halo(X(3) + 8, Y(0) + 18, 'focus (3, 0)', 11.5, cg502C.teal, 'start') +
    cg502Dot(X(ax), Y(ay), cg502C.violet, 5) +
    cg502Halo(X(ax) - 6, Y(ay) - 10, '(17.49, 14.49)', 10.5, cg502C.violet, 'end') +
    cg502Dot(X(bx), Y(by), cg502C.violet, 5) +
    cg502Halo(X(bx) + 4, Y(by) + 20, '(0.51, −2.49)', 10.5, cg502C.violet, 'start') +
    cg502Plate(440, 340, 't = 1 ± √2', 11) +
    cg502Txt(440, 340, 't = 1 ± √2', 11, cg502C.ink) +
    cg502Txt(440, 360, 'L = 4a(1 + 1)/1 = 24', 11, cg502C.ink) +
    cg502Txt(440, 380, 'the chord y = x − 3', 10.5, cg502C.sec)
  return cg502Svg(560, 420, ariaLabel, description, body)
}

/* ---------- figure 7: the focal chord and its midpoint ---------- */
export const cg502MidpointSvg = (ariaLabel: string, description: string): string => {
  const X = (x: number) => 150 + 11 * x
  const Y = (y: number) => 290 - 11 * y
  const body = cg502Rect(0, 0, 560, 420, cg502C.white) +
    cg502Axes(X(0), Y(0), 180, 170) +
    cg502Parab(X(0), Y(0), 11, 17) +
    cg502Line(X(12), Y(12), X(0.75), Y(-3), cg502C.amber, 3) +
    cg502Dot(X(3), Y(0), cg502C.teal, 5) +
    cg502Halo(X(3) - 8, Y(0) - 12, 'focus', 11, cg502C.teal, 'end') +
    cg502Dot(X(6.375), Y(4.5), cg502C.blue, 5.5) +
    cg502Halo(X(6.375) + 10, Y(4.5) - 8, 'midpoint (51/8, 9/2)', 11, cg502C.blue, 'start') +
    cg502Plate(452, 360, '(a(t₁² + t₂²)/2, a(t₁ + t₂))', 10.5) +
    cg502Txt(452, 360, '(a(t₁² + t₂²)/2, a(t₁ + t₂))', 10.5, cg502C.ink) +
    cg502Txt(452, 380, '= (51/8, 9/2) = (6.375, 4.5)', 10.5, cg502C.sec)
  return cg502Svg(560, 420, ariaLabel, description, body)
}
