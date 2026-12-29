import type { Chapter, Lesson } from '../../../types'

/**
 * Coordinate Geometry — chapter 5 "The Parabola" (OPENED + CLOSED COMPLETE by
 * the MATHS LANE RUNS 159-160, 2026-12-24/28 — the whole chapter as a
 * three-seat authoring swarm, one lesson per seat, per
 * docs/project/RUN_PROTOCOL.md's WHOLE-CHAPTER CADENCE).
 *
 * The three seats: 5.1 'Focus, Directrix and the Standard Parabola' (cg501 —
 * the equidistance definition, the derivation of y^2 = 4ax, the four standard
 * forms, latus rectum 4a, shifted-axis forms, equation from focus+directrix,
 * position of a point S1, chord bisected at a point T = S1, focal distance
 * x + a, key 34012); 5.2 'Focal Chords and the Parametric Form' (cg502 — the
 * parametric point (at^2, 2at), the focal chord condition t1t2 = -1, focal
 * segments and the harmonic mean 2a, the length formula 4a(1+m^2)/m^2,
 * perpendicular focal chords 1/L + 1/L' = 1/(4a), the slope-1 chord of length
 * 24, key 41203); 5.3 'Tangents and Normals to the Parabola' (cg503 — the
 * point form yy1 = 2a(x + x1), the slope form y = mx + a/m with contact
 * (a/m^2, 2a/m), the parametric tangent ty = x + at^2, the directrix meeting
 * theorem (at1t2, a(t1+t2)), perpendicular tangents, the pair of tangents
 * T^2 = SS1 from (-1, 2) factoring (y - x - 3)(y + 3x + 1), the chord of
 * contact y = 3x - 3, the normal in point/parametric/slope forms with its
 * constant subnormal 2a, the three-normals cubic 3m(m^2 - 2) = 0 from (12, 0)
 * with conormal sum 0, the reflection property, key 20431; ELI5-voiced per
 * amendment 17, the first maths-lane lesson authored under the owner's
 * 2026-12-28 pedagogy law).
 *
 * THE PIN REGISTER: scripts/pin_check_cg5.py (96/96 GREEN at RUN 159,
 * re-run this fire). Keys 34012/41203/20431 probed FREE vs the live library
 * census at RUN 159 (verified disjoint at assembly).
 *
 * Reference ground (v9.2 amendment 9 — books AND internet, SOURCE_LOG
 * cg-ch05-cengage-m3-05 + cg-ch05-web-ground): the Cengage M3-05 module
 * (Tesseract-OCR'd, method shapes only), OpenStax College Algebra 2e section
 * 8.3, the AMSI chords-tangents-normals notes; the sibling ch.3/ch.4
 * cross-refs.
 *
 * The assembler keeps each seat's prefixed helpers (cg501..cg503) and its
 * own palette consts (cg501C..cg503C); the shipped lesson objects are
 * byte-pass-through from the merged parts. Equation tags partitioned per
 * seat: cg501 (5.1)-(5.10), cg502 (5.11)-(5.20), cg503 (5.21)-(5.30).
 * Seats 5.1/5.2 authored pre-amendment-17 (grown-up voice, queued for the
 * ELI5 retrofit campaign); seat 5.3 authored ELI5.
 */


/* ------------------------------------------------------------------ */
/* seat 1 palette + font (the DLD slate family, per BOOK_FORMAT)        */
/* ------------------------------------------------------------------ */
/* ================== seat 501 ================== */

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
const cg501Parab = (x0: number, y0: number, scale: number, xmax: number, color = cg501C.blue, w = 3, ymax = Infinity): string => {
  const pts: string[] = []
  const upper: Array<[number, number]> = []
  const lower: Array<[number, number]> = []
  for (let x = 0.05; x <= xmax + 1e-9; x += Math.max(0.08, xmax / 90)) {
    const y = Math.sqrt(12 * x)
    if (scale * y > ymax) break // keep both branches inside the frame — no viewBox overflow
    upper.push([x0 + scale * x, y0 - scale * y])
    lower.push([x0 + scale * x, y0 + scale * y])
  }
  /* the lower branch starts its OWN subpath — never a straight connector chord
   * between the two branch tips (the RUN 161 audit's TEXT/PATH artifact) */
  const d = upper.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ') +
    ' ' + lower.reverse().map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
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
    cg501Line(240, 42, 240, 356, cg501C.light, 1.6, '6 5') +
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
    cg501Parab(X(0), Y(0), 16, 14, cg501C.blue, 3, 152) +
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
  const ghost = cg501Parab(X(0), Y(0), 18, 12, cg501C.light, 2, 136)
  /* shifted curve: sweep the shifted coordinate */
  const pts: string[] = []
  const up: Array<[number, number]> = []
  const dn: Array<[number, number]> = []
  for (let t = 0.05; t <= 4.27; t += 0.1) {
    const yy = Math.sqrt(12 * t)
    up.push([X(2 + t), Y(1 - yy)])
    dn.push([X(2 + t), Y(1 + yy)])
  }
  const d = up.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ') +
    ' ' + dn.reverse().map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
  const shifted = `<path d="${d}" fill="none" stroke="${cg501C.violet}" stroke-width="3" stroke-linecap="round"/>`
  const body = cg501Rect(0, 0, 560, 400, cg501C.white) +
    cg501Axes(X(0), Y(0), 190, 136) +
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
    cg501Parab(X(0), Y(0), 14, 14, cg501C.blue, 3, 152) +
    cg501Dot(X(3), Y(0), cg501C.teal, 5) +
    cg501Halo(X(3) + 6, Y(0) - 10, 'focus inside', 11, cg501C.teal, 'start') +
    cg501Dot(X(1), Y(3), cg501C.green, 5) +
    cg501Halo(X(1) + 8, Y(3) - 12, '(1, 3): S₁ = −3 inside', 10.5, cg501C.ink, 'start') +
    cg501Dot(X(0), Y(5), cg501C.red, 5) +
    cg501Halo(X(0) + 92, Y(5) + 4, '(0, 5): S₁ = 25 outside', 10.5, cg501C.ink, 'middle') +
    cg501Dot(X(10), Y(4), cg501C.green, 5) +
    cg501Halo(X(10), Y(4) + 26, '(10, 4): S₁ = −104 inside', 10.5, cg501C.ink, 'middle') +
    cg501Txt(430, 366, 'S₁ = y₁² − 4ax₁', 12, cg501C.ink, 'middle', '700') +
    cg501Txt(430, 384, 'negative → concave side', 10.5, cg501C.sec)
  return cg501Svg(520, 400, ariaLabel, description, body)
}

/* ---------- figure 7: the bisected chord 2y − 3x = 2 on y² = 12x ---------- */
export const cg501BisectedSvg = (ariaLabel: string, description: string): string => {
  const X = (x: number) => 210 + 26 * x
  const Y = (y: number) => 210 - 26 * y
  const e1x = 2 + (4 * Math.SQRT2) / 3, e1y = 4 + 2 * Math.SQRT2
  const e2x = 2 - (4 * Math.SQRT2) / 3, e2y = 4 - 2 * Math.SQRT2
  const body = cg501Rect(0, 0, 560, 400, cg501C.white) +
    cg501Axes(X(0), Y(0), 170, 160) +
    cg501Parab(X(0), Y(0), 26, 7.6, cg501C.blue, 3, 186) +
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


/* SEAT 5.1 STAGE B — the Lesson object. Tags (5.1)-(5.10) partitioned to this
 * seat; quiz key 34012; every number is a pinned witness of
 * scripts/pin_check_cg5.py (96/96 GREEN). Orchestrator-written at source after
 * the RUN 159 gateway wall (6 empty agent deaths) — the RUN 158 precedent. */

export const lessonCg501: Lesson = {
  id: 'cg-focus-directrix-standard-parabola',
  number: '5.1',
  title: 'Focus, Directrix and the Standard Parabola',
  concepts: ['the equidistance definition', 'the derivation of y² = 4ax', 'the four standard forms', 'the latus rectum', 'shifted-axis forms', 'position of a point S₁', 'the bisected chord T = S₁'],
  objectives: [
    'State the conic definition — the locus of points whose distance to a fixed focus equals their distance to a fixed directrix — and explain why e = 1 picks out the parabola from the four plane cuts of the double cone',
    'Derive y² = 4ax from SP = PM with focus (a, 0) and directrix x = −a, and certify the identity SP = x + a on the chapter workhorse y² = 12x with the pinned witnesses P(3, 6) and Q(12, 12), whose focal distances are 6 and 15',
    'Read focus, directrix and latus-rectum ends straight off each of the four standard forms — y² = 4ax, y² = −4ax, x² = 4ay, x² = −4ay — and rebuild the equation from a given focus and directrix, as in the pinned constructions x² = −12y, y² = 20x and x² = 8y',
    'Shift the vertex anywhere on the plane: convert vertex (2, 1) with focus (5, 1) into (y − 1)² = 12(x − 2) with directrix x = −1, and certify the witness point (5, 7) by SP = PM = 6',
    'Locate any point relative to the parabola by one evaluation of S₁ = y₁² − 4ax₁ — the pinned probes (1, 3), (0, 5) and (10, 4) on y² = 12x land inside, outside and inside again',
    'Write down the chord of y² = 4ax bisected at a given midpoint via T = S₁, and verify the pinned chord 2y − 3x = 2 through the symmetric ends (2 ± 4√2/3, 4 ± 2√2) whose midpoint is exactly (2, 4)',
  ],
  prerequisites: ['cg-homogenization-curves-through-origin', 'cg-orthogonal-coaxal-systems'],
  sources: ['cg-ch05-cengage-m3-05', 'cg-ch05-web-ground'],
  blocks: [
    {
      kind: 'para',
      text: 'Chapter 4 closed with the circle — the most symmetric conic, the one whose general equation surrendered its centre and radius almost without being asked. This chapter meets the opposite temperament. The parabola has no centre: it is an open curve with one focus, one directrix and one axis, and every one of its properties is a consequence of a single balancing act — the point of the curve stands exactly as far from a fixed point as it stands from a fixed line. That equidistance is the whole theory. From it we will derive the standard equation $y^2 = 4ax$ in one line of algebra, read off the four standard costumes the curve wears depending on which way it opens, shift its vertex anywhere on the plane, classify every point of the plane by one sign, and bisect chords with a formula so clean it feels like a gift. Throughout the chapter, one workhorse carries the numbers: the parabola $y^2 = 12x$, for which $a = 3$, the focus sits at (3, 0), the directrix is the line $x = -3$, and the latus rectum measures 12. Every witness we meet this chapter is read off that one curve.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'What the chapter buys',
      text: 'The circle needed two data — a centre and a radius — and gave back perfect symmetry. The parabola needs a focus and a directrix, and gives back something more useful to physics and engineering: a curve that turns parallel rays into converging ones, that appears wherever a quantity grows as the square of another, and that sits at the heart of every projectile path. The equation $y^2 = 4ax$ is not just algebra; it is the shape of a thrown ball and the profile of a satellite dish.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'What a Conic Section Is',
    },
    {
      kind: 'para',
      text: 'Take a fixed vertical line $\\ell$ and another line $m$ crossing it at a point V at some angle. Rotating $m$ around $\\ell$ while keeping the angle fixed sweeps out a double-napped right circular cone — two cones joined at their common apex V. Now slice this surface with a flat plane. Depending on the tilt of the cutting plane, the slice is a circle, an ellipse, a parabola or a hyperbola: the four conic sections. When the cut runs parallel to one slant line of the cone — parallel to the generator, as the classical texts say — exactly one nappe is opened up and the slice is the parabola. Cut more steeply than the generator and the plane closes the curve into an ellipse (or its perfect case, the circle). Cut less steeply and the plane escapes through both nappes, handing you the two branches of a hyperbola.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — the four plane cuts of the double cone, tagged by eccentricity: the circle (e = 0), the parabola (e = 1), the ellipse (e < 1) and the hyperbola (e > 1). The parabola is the boundary case — the cut exactly parallel to the generator.',
      svg: cg501ConeCutsSvg('The four conic sections as plane cuts of a double cone', 'Four small panels each showing a stylized double cone with a cutting line: the circle cut horizontal, the parabola cut parallel to the generator, the ellipse cut at a shallower angle, the hyperbola cutting both nappes. Labels carry the eccentricity of each curve.'),
    },
    {
      kind: 'para',
      text: 'The classical census of these cuts is one number, the eccentricity $e$: the constant ratio of a point’s distance to the focus to its distance to a fixed directrix. The circle is the degenerate $e = 0$ — every point equidistant from a centre, no directrix worth naming. The ellipse keeps $0 < e < 1$: closer to the focus than to the directrix. The hyperbola runs $e > 1$, nearer the directrix than the focus. And exactly at $e = 1$ — distance to focus equals distance to directrix, with equality — sits the parabola. That boundary position is why the parabola has no centre: the two families it separates, the closed ellipses and the open hyperbolas, each carry a centre of symmetry, and the parabola is the knife-edge between them. The next section turns this single ratio into an equation.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Equidistance Definition',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The parabola as a locus',
      text: 'A parabola is the set of all points in a plane whose distance from a fixed point S (the focus) equals their distance from a fixed line l (the directrix), with S not on l. The line through S perpendicular to l is the axis of the parabola; the point where the axis meets the curve is the vertex.',
    },
    {
      kind: 'para',
      text: 'Two features of this definition repay attention before any algebra. First, the focus must not lie on the directrix — if it did, the locus collapses to the line through the focus perpendicular to the directrix, and no curve results. Second, the axis is forced: it is the perpendicular from the focus to the directrix, and the curve is symmetric about it. The vertex sits halfway between focus and directrix — a fact we will not assume but recover from the algebra in a moment, as the constant term of a completed square. In every picture this chapter draws, the directrix is dashed and the focus is a filled dot, so you can always re-derive the definition from the drawing itself: any point on the curve carries a segment to the focus and a segment to the directrix of equal length.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'Deriving y² = 4ax',
    },
    {
      kind: 'para',
      text: 'Put the vertex — whatever it turns out to be — at the origin, and let the axis be the x-axis with the curve opening to the right. Say the focus is S(a, 0) with $a > 0$; then the directrix is the vertical line $x = -a$. (Why symmetric placements? Because the vertex, by the definition, sits midway between focus and directrix, and the cleanest coordinates put it at the origin; the algebra will confirm the placement rather than assume it.) For a general point P(x, y) on the curve, the definition reads SP = PM, where M is the foot of the perpendicular from P to the directrix.',
    },
    {
      kind: 'derivation',
      title: 'The standard equation from SP = PM',
      statement: 'Focus S(a, 0), directrix x = −a, locus of P(x, y) with SP = PM.',
      steps: [
        { label: 'Write both distances', formula: 'SP^2 = (x - a)^2 + y^2, \\qquad PM^2 = (x + a)^2', explanation: 'The squared distance from P to the focus, and the squared distance from P to the vertical line x = −a (the horizontal gap from x to −a).' },
        { label: 'Impose the definition', formula: '(x - a)^2 + y^2 = (x + a)^2', explanation: 'SP = PM is equivalent to SP² = PM² — both sides are non-negative, so squaring loses nothing.' },
        { label: 'Expand both squares', formula: 'x^2 - 2ax + a^2 + y^2 = x^2 + 2ax + a^2', explanation: 'The x² and a² terms cancel in pairs — the equation is about to become linear in x.' },
        { label: 'Cancel and solve', formula: 'y^2 = 4ax', explanation: 'Moving −2ax to the right side doubles it: 4ax. This is Equation (5.1), the standard form.' },
      ],
      result: 'y² = 4ax — the standard equation of the parabola opening right, vertex at the origin, Equation (5.1).',
    },
    {
      kind: 'para',
      text: 'Notice what the derivation certified on the way: the vertex really is at the origin. Setting $y = 0$ in $y^2 = 4ax$ forces $x = 0$, so the axis meets the curve exactly at (0, 0) — the midpoint between S(a, 0) and the directrix $x = -a$, exactly as the definition promised. Notice also the bonus identity hiding in the second step: $SP^2 = (x - a)^2 + y^2 = (x-a)^2 + 4ax = (x + a)^2$, so for every point of the curve the focal distance is $SP = x + a$. Equation (5.2) records it. This is the working form of the definition — focal distance without any square roots.',
    },
    {
      kind: 'equation',
      latex: 'SP \\;=\\; PM \\;=\\; x + a \\tag{5.2}',
      note: 'the focal distance identity: on y² = 4ax the distance from P(x₁, y₁) to the focus is x₁ + a, never a square root.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 — the construction on the workhorse y² = 12x (a = 3): focus S(3, 0), directrix x = −3, and the two pinned witnesses P(3, 6) and Q(12, 12), each drawn with its equal focal and directrix segments (SP = 6 = PM and SP = 15 = PM).',
      svg: cg501ConstructionSvg('The focus-directrix construction of y squared equals 12x', 'The parabola y² = 12x with focus (3, 0) and dashed directrix x = −3. Witness point P(3, 6) carries a green vertical segment to the axis foot (SP = 6) and an amber horizontal segment to the directrix (PM = 6). Witness Q(12, 12) carries the same pair with SP = 15 = PM.'),
    },
    {
      kind: 'para',
      text: 'The workhorse parabola $y^2 = 12x$ puts $a = 3$, and the witnesses in Figure 2 are worth checking by hand because they are the certification the rest of the chapter stands on. At P(3, 6): the curve test is $6^2 = 36 = 12 \\cdot 3$ — the point lies on the parabola. The focal distance is $SP = \\sqrt{(3-3)^2 + 6^2} = 6$, and the directrix distance is $PM = |3 - (-3)| = 6$: equal, as the definition demands. At Q(12, 12): the curve test is $12^2 = 144 = 12 \\cdot 12$; the focal distance is $\\sqrt{(12-3)^2 + 144} = \\sqrt{225} = 15$, and the directrix distance is $|12 + 3| = 15$. Both witnesses also confirm Equation (5.2) in its no-square-root form: $SP = x + a = 3 + 3 = 6$ and $12 + 3 = 15$. From here on, a point is on the workhorse if and only if its $y$-coordinate squared equals twelve times its $x$-coordinate — a one-line test you should apply to every number this chapter quotes.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Four Standard Forms',
    },
    {
      kind: 'para',
      text: 'The derivation chose the x-axis for the axis of symmetry and the rightward direction for the opening. Both choices were free. Keeping the vertex at the origin but flipping either choice produces three sibling equations, and the four together are the standard forms of the parabola. They are worth memorizing as a table — not as four unrelated formulas but as one formula, $y^2 = 4ax$ or $x^2 = 4ay$, with a sign that points the opening.',
    },
    {
      kind: 'table',
      caption: 'Table 1 — the four standard forms with vertex at the origin; a > 0 throughout.',
      head: ['equation', 'opens', 'focus', 'directrix', 'latus-rectum ends'],
      rows: [
        ['y² = 4ax', 'right', '(a, 0)', 'x = −a', '(a, ±2a)'],
        ['y² = −4ax', 'left', '(−a, 0)', 'x = a', '(−a, ±2a)'],
        ['x² = 4ay', 'up', '(0, a)', 'y = −a', '(±2a, a)'],
        ['x² = −4ay', 'down', '(0, −a)', 'y = a', '(±2a, −a)'],
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure 3 — the four costumes around one vertex. Each standard form is the same curve rotated: the coefficient sign aims the opening, and the focus always sits a units inside the curve along the axis while the directrix sits a units behind the vertex.',
      svg: cg501FourFormsSvg('The four standard parabola forms around one vertex', 'A 2x2 quadrant arrangement around a common origin: y² = 4ax opening right in blue with focus (a, 0); y² = −4ax opening left in green with focus (−a, 0); x² = 4ay opening up in violet with focus (0, a); x² = −4ay opening down in amber with focus (0, −a).'),
    },
    {
      kind: 'para',
      text: 'Every row of Table 1 carries the same anatomy. The length $4a$ — the coefficient on the squared-free side — is the latus rectum, the focal chord perpendicular to the axis: the chord through the focus parallel to the directrix. Its endpoints sit at (a, ±2a) on the rightward form because at $x = a$ the equation gives $y^2 = 4a^2$. The quantity $a$ itself is the vertex-to-focus distance, and also the vertex-to-directrix distance — the two halves of the definition meet at the vertex. Two parabolas are called equal parabolas when they share the same latus-rectum length $4a$, regardless of orientation: equal $a$ means the same focal pull, the same optical shape, merely aimed differently.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The sign is the steering',
      text: 'The single most common examination slip is reading the direction backwards: y² = −4ax opens LEFT (negative x), not down, and x² = −4ay opens DOWN, not left. The rule: the squared variable tells you which axis is the transverse one (y² spreads along y, so the curve runs along x), and the sign on the linear side tells you which way. Check with a witness point whenever in doubt: (a, 2a) satisfies y² = 4ax only when both coordinates are positive together.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Latus Rectum',
    },
    {
      kind: 'para',
      text: 'The latus rectum deserves its own paragraph because it will return in lesson 5.2 as the calibration stick of focal chords. It is the chord through the focus perpendicular to the axis — on $y^2 = 4ax$ the vertical segment from (a, −2a) to (a, 2a). Its length is $4a$, its midpoint is the focus itself, and each half — a focus-to-endpoint segment of length $2a$ — is the semi-latus rectum. On the workhorse $y^2 = 12x$: latus rectum from (3, −6) to (3, 6), length 12, semi-latus rectum 6. Figure 4 draws the anatomy; keep the numbers attached to the picture, because lesson 5.2 will prove that this $2a$ is the harmonic mean of the two segments of ANY focal chord, and the latus rectum is the special focal chord whose two segments are already equal.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 — the latus-rectum anatomy of y² = 12x: the focal chord perpendicular to the axis runs from A(3, 6) to B(3, −6) through the focus S(3, 0); length AB = 4a = 12; each half SA = 2a = 6.',
      svg: cg501LatusRectumSvg('The latus rectum anatomy of y squared equals 12x', 'The parabola y² = 12x with the vertical teal chord from (3, 6) to (3, −6) through the focus (3, 0). Labels give the latus rectum length 4a = 12, the semi-latus rectum 2a = 6, and note that this is the focal chord perpendicular to the axis.'),
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'Shifted Axes: the Vertex Form',
    },
    {
      kind: 'para',
      text: 'Nothing in the derivation cared that the vertex sat at the origin — that was a coordinate convenience. Translate the whole picture by a vector (h, k): the vertex moves to (h, k), the focus to (h + a, k), the directrix to $x = h - a$, and the equation, by the substitution $x \\to x - h$, $y \\to y - k$, becomes $(y - k)^2 = 4a(x - h)$. The vertical-axis twins shift the same way: $(x - h)^2 = 4a(y - k)$. These are the vertex forms. Reading one is a two-step ritual: the squared-and-shifted variable names the axis, the sign aims the opening, and the constants (h, k) carry the vertex.',
    },
    {
      kind: 'equation',
      latex: '(y - k)^2 = 4a(x - h), \\qquad (x - h)^2 = 4a(y - k) \\tag{5.3}',
      note: 'the vertex forms: vertex (h, k), focus (h + a, k) or (h, k + a) as the axis is horizontal or vertical, directrix x = h − a or y = k − a.',
    },
    {
      kind: 'figure',
      caption: 'Figure 5 — the pinned shifted parabola: vertex (2, 1), focus (5, 1), directrix x = −1, equation (y − 1)² = 12(x − 2); the witness point (5, 7) carries SP = 6 = PM. The grey ghost shows the untranslated workhorse y² = 12x for contrast.',
      svg: cg501ShiftedSvg('The shifted parabola with vertex at two comma one', 'The violet curve is (y − 1)² = 12(x − 2) with vertex (2, 1), focus (5, 1) and dashed red directrix x = −1. Witness point (5, 7) carries a green segment to the focus and an amber segment to the directrix, both of length 6. The untranslated y² = 12x is drawn as a light grey ghost.'),
    },
    {
      kind: 'para',
      text: 'The pinned shifted witness certifies the ritual. Vertex (2, 1) with focus (5, 1): the focus sits 3 units right of the vertex, so $a = 3$, the axis is horizontal, the opening is rightward, and the equation is $(y - 1)^2 = 12(x - 2)$ with directrix $x = 2 - 3 = -1$. Now check the witness P(5, 7) against BOTH authorities. The curve: $(7 - 1)^2 = 36 = 12 \\cdot (5 - 2) = 36$ — the point lies on the shifted parabola. The definition: $SP = \\sqrt{(5 - 5)^2 + (7 - 1)^2} = 6$ and $PM = |5 - (-1)| = 6$ — equal, as promised. The witness sits directly above the focus, which makes SP a clean vertical segment; the directrix segment is horizontal, and the two meet at the witness in a right angle. Any point of this curve passes the same double test, and any claimed point that fails either half is simply not on the curve — the test is the definition.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'From Focus and Directrix to the Equation',
    },
    {
      kind: 'para',
      text: 'The reverse construction — equation from focus and directrix — is the form most examination questions take, and it is pure recipe once you see that the data always pin down three things: which way the axis runs, which way the curve opens, and how big $a$ is. The axis is the perpendicular from focus to directrix; the opening points away from the directrix; and $a$ is half the distance between focus and directrix (the vertex sits midway). Three pinned constructions show the recipe at three orientations.',
    },
    {
      kind: 'example',
      title: 'Focus (0, −3), directrix y = 3 — the downward form',
      steps: [
        'Split: the focus and the directrix are equidistant from the origin (both 3 units), so the vertex is the origin.',
        'Take: the axis is the y-axis and the focus lies BELOW the directrix — the curve opens downward, the x² = −4ay costume.',
        'Read: focus (0, −3) = (0, −a) gives a = 3, so 4a = 12.',
        'Hence: the equation is x² = −12y.',
        'Check: the witness (−6, −3) satisfies (−6)² = 36 = −12·(−3); its distance to the focus (0, −3) is 6 and to the directrix y = 3 is |−3 − 3| = 6 — SP = PM.',
      ],
      answer: 'x² = −12y, opening down, vertex at the origin.',
    },
    {
      kind: 'example',
      title: 'Latus-rectum ends (5, 10) and (5, −10), opening rightward',
      steps: [
        'Split: the latus rectum is the focal chord ⊥ to the axis, so its midpoint IS the focus: S = ((5+5)/2, (10−10)/2) = (5, 0).',
        'Take: the ends are (5, ±10) = (a, ±2a), so a = 5 and the latus rectum 4a = 20.',
        'Read: opening right means the y² = 4ax costume.',
        'Hence: the equation is y² = 20x, focus (5, 0), directrix x = −5.',
        'Check: the witness (20, 20) satisfies 20² = 400 = 20·20; its focal distance is √((20−5)² + 20²) = √625 = 25 and its directrix distance is |20 − (−5)| = 25 — SP = PM = 25 = x + a.',
      ],
      answer: 'y² = 20x with focus (5, 0) and directrix x = −5.',
    },
    {
      kind: 'example',
      title: 'Vertex at the origin, focus (0, 2)',
      steps: [
        'Split: the vertex is given at the origin and the focus sits 2 units up the y-axis, so a = 2 and the axis is vertical.',
        'Take: the focus (0, 2) = (0, a) is ABOVE the vertex, so the curve opens upward — the x² = 4ay costume with 4a = 8.',
        'Hence: the equation is x² = 8y, and the directrix is y = −2.',
        'Check: the witness (4, 2) satisfies 4² = 16 = 8·2; its focal distance is √((4−0)² + (2−2)²) = 4 and its directrix distance is |2 − (−2)| = 4 — SP = PM.',
      ],
      answer: 'x² = 8y with directrix y = −2.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'Position of a Point: the Sign of S₁',
    },
    {
      kind: 'para',
      text: 'A parabola cuts its plane into two regions — the concave interior that holds the focus, and the convex exterior beyond the curve. For the circle, chapter 4 located a point by completing the square; for the parabola the test is a single evaluation. Define $S_1$ as the value the parabola’s rearranged expression takes at the point: for $y^2 = 4ax$,',
    },
    {
      kind: 'equation',
      latex: 'S_1 \\;=\\; y_1^2 - 4a x_1 \\tag{5.4}',
      note: 'S₁ < 0: the point is on the concave side (inside, with the focus); S₁ > 0: outside; S₁ = 0: on the curve itself.',
    },
    {
      kind: 'figure',
      caption: 'Figure 6 — the three pinned probes on y² = 12x: (1, 3) evaluates to S₁ = −3 (inside, on the focus side), (0, 5) to S₁ = 25 (outside) and (10, 4) to S₁ = −104 (inside again — deep in the concave region even though its x is large).',
      svg: cg501RegionsSvg('Position of a point by the sign of S one', 'The parabola y² = 12x with the concave region lightly tinted. Three probe dots: (1, 3) green labelled S₁ = −3 inside; (0, 5) red labelled S₁ = 25 outside; (10, 4) green labelled S₁ = −104 inside. The focus dot marks the interior.'),
    },
    {
      kind: 'para',
      text: 'The three pinned probes walk the whole sign logic. At (1, 3): $S_1 = 9 - 12 = -3 < 0$, inside — and visually right, because the parabola at $y = 3$ has $x = 9/12 = 0.75$, so the point with $x = 1$ sits beyond it, on the focus side. At (0, 5): $S_1 = 25 - 0 = 25 > 0$, outside — at $y = 5$ the curve has $x = 25/12 \\approx 2.08$, so a point at $x = 0$ sits behind the curve, away from the focus. At (10, 4): $S_1 = 16 - 120 = -104 < 0$, inside — and here is the trap the sign test catches that the eye misses: $x = 10$ looks far along the axis, but at $y = 4$ the curve has only reached $x = 16/12 \\approx 1.33$, so the point is deep inside the concave region. The sign of $S_1$ is pure bookkeeping — no picture needed, no square roots, one multiplication and one subtraction.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Why examinations love S₁',
      text: 'The same evaluation returns three answers examiners ask for: the region verdict (the sign), the tangent length from an external point (the square root — lesson 4.2’s circle story reborn), and the position of a chord’s midpoint (the next section). Keep S₁ as a number, not a verdict: the sign is the position, the magnitude is the geometry.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Bisected Chord: T = S₁',
    },
    {
      kind: 'para',
      text: 'Chapter 4’s circle carried a beautiful bisector formula: the chord of a circle bisected at M is perpendicular to the radius through M. The parabola carries a different but equally clean one. Write T for the tangent-expression — the expression $yy_1 - 2a(x + x_1)$ obtained from $y^2 = 4ax$ by the replacements $y^2 \\to yy_1$, $x \\to (x + x_1)/2$ — and S₁ for the position value of the previous section. Then the chord of the parabola whose MIDPOINT is (x₁, y₁) has the equation',
    },
    {
      kind: 'equation',
      latex: 'T \\;=\\; S_1 \\qquad\\Longleftrightarrow\\qquad y\\,y_1 \\;=\\; 2a\\,(x + x_1) \\;+\\; (y_1^2 - 4a x_1) \\;-\\; 2a\\,(x + x_1) \\quad\\text{reads}\\quad y\\,y_1 - 2a\\,(x + x_1) \\;=\\; y_1^2 - 4a x_1 \\tag{5.5}',
      note: 'the bisected-chord formula: T = S₁. The tangent expression evaluated as an equation equals the position value at the midpoint.',
    },
    {
      kind: 'derivation',
      title: 'Why T = S₁ bisects',
      statement: 'The line L through the midpoint M(x₁, y₁) of a chord of y² = 4ax has equation yy₁ − 2a(x + x₁) = y₁² − 4ax₁.',
      steps: [
        { label: 'Parametrize the chord ends', formula: 'P = (x_1 + u,\\, y_1 + v), \\quad Q = (x_1 - u,\\, y_1 - v)', explanation: 'A chord bisected at M has endpoints placed symmetrically about M — one vector u, v out and the same vector back.' },
        { label: 'Both ends satisfy the curve', formula: '(y_1+v)^2 = 4a(x_1+u) \\quad\\text{and}\\quad (y_1-v)^2 = 4a(x_1-u)', explanation: 'Membership in the parabola, one equation per endpoint.' },
        { label: 'Subtract the two', formula: '4 y_1 v = 8 a u \\quad\\Rightarrow\\quad v = \\frac{2a\\,u}{y_1}', explanation: 'The cross-terms survive the subtraction; the squares cancel. This is the direction condition of every chord through M.' },
        { label: 'Add the two', formula: '2 y_1^2 + 2 v^2 = 8 a x_1 \\quad\\Rightarrow\\quad v^2 = 4a x_1 - y_1^2 = -S_1', explanation: 'The squares survive the addition; this fixes the half-length — a real chord needs v² > 0, i.e. S₁ < 0: the midpoint must be INSIDE.' },
        { label: 'Assemble the line', formula: 'y - y_1 = \\frac{v}{u}(x - x_1) = \\frac{2a}{y_1}(x - x_1) \\quad\\Longleftrightarrow\\quad y\\,y_1 - 2a\\,x = y_1\\,y_1 - 2a\\,x_1', explanation: 'Substituting v/u and clearing the denominator rearranges exactly into the T = S₁ form.' },
      ],
      result: 'The chord bisected at (x₁, y₁) is yy₁ − 2a(x + x₁) = S₁ — and only interior midpoints (S₁ < 0) own a real chord, Equation (5.5).',
    },
    {
      kind: 'figure',
      caption: 'Figure 7 — the pinned bisected chord on y² = 12x: midpoint (2, 4) with S₁ = −8, chord 2y − 3x = 2, symmetric ends (2 ± 4√2/3, 4 ± 2√2) ≈ (3.89, 6.83) and (0.11, 1.17).',
      svg: cg501BisectedSvg('The chord bisected at two comma four on y squared equals 12x', 'The parabola y² = 12x with the amber chord 2y − 3x = 2 through the endpoints (3.89, 6.83) and (0.11, 1.17), bisected at the blue midpoint dot (2, 4). Labels carry the T = S₁ computation and the end coordinates.'),
    },
    {
      kind: 'para',
      text: 'The pinned witness runs the machine end to end on the workhorse. Midpoint (2, 4) on $y^2 = 12x$: the position value is $S_1 = 4^2 - 12 \\cdot 2 = 16 - 24 = -8$ — negative, so a real chord exists. The bisected-chord formula reads $4y - 6(x + 2) = -8$, which simplifies to $2y - 3x = 2$. Where does this line cut the parabola? Substitute $y = (3x + 2)/2$ into $y^2 = 12x$: the quadratic $9x^2 - 36x + 4 = 0$ has roots $x = 2 \\pm 4\\sqrt{2}/3 \\approx 3.8856$ and $0.1144$, with $y$-values $4 \\pm 2\\sqrt{2} \\approx 6.8284$ and $1.1716$. The two ends are symmetric about (2, 4) to the last decimal — their average is exactly (2, 4), which was the whole point. Note the honest structure the derivation surfaced: the half-chord length squared is $-S_1 = 8$, so a midpoint with $S_1 > 0$ would own no real chord at all — the formula would return a line that misses the curve.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'Focal Distance and the Closing Handoff',
    },
    {
      kind: 'para',
      text: 'One fact from the derivation deserves its own card before the chapter moves on: the focal distance identity $SP = x + a$. It converted two square-root computations into two additions at the pinned witnesses — (3, 6) needs $3 + 3$ and (12, 12) needs $12 + 3$ — and it is the reason the parametric form of lesson 5.2 works so cleanly: at the parametric point $(at^2, 2at)$ the focal distance becomes $a(1 + t^2)$, a polynomial in the parameter. The identity also explains the latus rectum’s length with no computation: the latus-rectum endpoints (a, ±2a) sit at focal distance $a + a = 2a$ from the focus, top and bottom, so the chord measures $4a$.',
    },
    {
      kind: 'para',
      text: 'Lesson 5.2 now picks up the parameter idea in earnest. The point $(at^2, 2at)$ sweeps the whole parabola as $t$ runs over the reals; chords through two parameters $t_1$ and $t_2$ get one-line equations; and the focal chord — the chord through the focus — acquires the startlingly simple condition $t_1 t_2 = -1$, the same condition that will make two tangents perpendicular in lesson 5.3. The workhorse $y^2 = 12x$ stays with us: its parametric point is $(3t^2, 6t)$, and its pinned focal chord joins $P(2) = (12, 12)$ to $P(-1/2) = (3/4, -3)$ straight through the focus (3, 0).',
    },
    {
      kind: 'terms',
      items: [
        { term: 'conic section', def: 'The plane slice of a double right circular cone: circle, ellipse, parabola or hyperbola, classified by the eccentricity e.' },
        { term: 'focus', def: 'The fixed point S of the equidistance definition; on y² = 4ax it sits at (a, 0), inside the concave region.' },
        { term: 'directrix', def: 'The fixed line l of the definition, a units behind the vertex; never touched by the curve itself.' },
        { term: 'eccentricity', def: 'The constant ratio (distance to focus)/(distance to directrix); e = 1 defines the parabola.' },
        { term: 'axis', def: 'The line through the focus perpendicular to the directrix — the parabola’s only line of symmetry.' },
        { term: 'vertex', def: 'The midpoint between focus and directrix, where the axis meets the curve; the origin of every standard form.' },
        { term: 'latus rectum', def: 'The focal chord perpendicular to the axis: length 4a, endpoints (a, ±2a), midpoint at the focus.' },
        { term: 'S₁ (position value)', def: 'The evaluation y₁² − 4ax₁; its sign locates the point (inside/outside/on) and its magnitude prices the chord through it.' },
        { term: 'T = S₁', def: 'The bisected-chord formula: the chord with midpoint (x₁, y₁) is yy₁ − 2a(x + x₁) = y₁² − 4ax₁.' },
      ],
    },
    { kind: 'formula', name: 'Standard form (rightward)', latex: 'y^2 = 4ax', note: 'focus (a, 0), directrix x = −a, latus rectum 4a with ends (a, ±2a); the workhorse y² = 12x is the case a = 3.' },
    { kind: 'formula', name: 'Focal distance identity', latex: 'SP = x_1 + a', note: 'no square roots: the distance from P(x₁, y₁) on the curve to the focus is the x-coordinate plus a. Witness: (12, 12) on y² = 12x has SP = 15.' },
    { kind: 'formula', name: 'The four costumes', latex: 'y^2 = 4ax,\\; y^2 = -4ax,\\; x^2 = 4ay,\\; x^2 = -4ay', note: 'the squared variable names the axis, the sign aims the opening; focus and directrix always a units apart around the vertex.' },
    { kind: 'formula', name: 'Vertex forms', latex: '(y-k)^2 = 4a(x-h), \\qquad (x-h)^2 = 4a(y-k)', note: 'vertex (h, k); focus (h + a, k) or (h, k + a); directrix x = h − a or y = k − a. Witness: (y − 1)² = 12(x − 2) has vertex (2, 1), focus (5, 1), directrix x = −1.' },
    { kind: 'formula', name: 'Position value', latex: 'S_1 = y_1^2 - 4a x_1', note: 'S₁ < 0 inside (concave side), S₁ > 0 outside, S₁ = 0 on the curve. Probes on y² = 12x: (1, 3) → −3; (0, 5) → 25; (10, 4) → −104.' },
    { kind: 'formula', name: 'Bisected chord', latex: 'y\\,y_1 - 2a(x + x_1) = y_1^2 - 4a x_1 \\quad (T = S_1)', note: 'real only when S₁ < 0. Witness: midpoint (2, 4) on y² = 12x gives 2y − 3x = 2 with ends (2 ± 4√2/3, 4 ± 2√2).' },
    {
      kind: 'quiz',
      title: 'Self-check quiz 5.1',
      items: [
        {
          q: 'For every point P(x₁, y₁) on the parabola y² = 4ax, the focal distance SP equals',
          options: ['y₁ + 2a', 'x₁ + a', 'x₁ − a', '2x₁', '√(x₁² + y₁²)'],
          answer: 1,
          explain: 'Squaring SP and substituting y₁² = 4ax₁ gives SP² = (x₁ − a)² + 4ax₁ = (x₁ + a)², so SP = x₁ + a — the focal distance identity (5.2), certified at (12, 12) on the workhorse where 12 + 3 = 15. x₁ − a is the gap to the focus measured along x but with the wrong sign (it would vanish at the vertex, where SP = a); 2x₁ doubles nothing real; √(x₁² + y₁²) is the distance to the VERTEX, not the focus — at (12, 12) it reads √288 ≈ 16.97, not 15; and y₁ + 2a is a coordinate mash with no geometric meaning.',
        },
        {
          q: 'The parabola with focus (0, −a) and directrix y = a has standard equation',
          options: ['x² = −4ay', 'y² = 4ax', 'y² = −4ax', 'x² = 4ay', 'y² = 4ay'],
          answer: 0,
          explain: 'The axis is the y-axis (focus and directrix both sit on it) and the focus lies BELOW the directrix, so the curve opens downward — the x² = −4ay row of Table 1. The pinned construction ran exactly this recipe with a = 3: focus (0, −3), directrix y = 3, equation x² = −12y, witness (−6, −3) with SP = PM = 6. y² = 4ax and y² = −4ax have their axes along x (the directrix would be vertical, not horizontal); x² = 4ay opens UP with focus (0, a) — the sign steers; y² = 4ay is not a standard form at all (both variables squared on the wrong sides).',
        },
        {
          q: 'The shifted parabola with vertex (2, 1) and focus (5, 1) sends its witness point (5, 7) to focal and directrix distances',
          options: ['6 and 6', '5 and 6', '7 and 7', '3 and 3', '12 and 12'],
          answer: 0,
          explain: 'The equation is (y − 1)² = 12(x − 2) with a = 3 and directrix x = −1. The point (5, 7) passes the curve test ((7 − 1)² = 36 = 12·3) and then the definition: SP = √((5−5)² + (7−1)²) = 6 vertically to the focus (5, 1), and PM = |5 − (−1)| = 6 horizontally to the directrix — Figure 5 draws both segments. 5 and 6 forgets that the witness sits directly above the FOCUS (not 5 units but 6); 7 and 7 reads the y-coordinate twice; 3 and 3 is the vertex-to-focus and vertex-to-directrix distance (true AT the vertex, not at the witness); 12 and 12 borrows the workhorse latus rectum.',
        },
        {
          q: 'On y² = 12x the position value S₁ = y₁² − 4ax₁ at the point (10, 4) reads',
          options: ['+104, so the point is outside', '−104, so the point is outside', '−104, so the point is inside', '+104, so the point is inside', '0, so the point is on the curve'],
          answer: 2,
          explain: 'S₁ = 4² − 12·10 = 16 − 120 = −104. The sign is negative, which places (10, 4) on the concave side WITH the focus — inside (Figure 6). This is the pinned trap: x = 10 looks far along the axis, but at height y = 4 the curve has only reached x = 16/12 ≈ 1.33, so the point is deep in the interior. +104 gets the arithmetic backwards (120 − 16); either sign paired with the wrong region reverses the rule of (5.4); and 0 would mean the point sits exactly ON the curve — but 16 ≠ 120.',
        },
        {
          q: 'The chord of y² = 12x bisected at (2, 4) has equation',
          options: ['y = x', '3y − 2x = 4', 'y = 2x − 4', 'x = 2', '2y − 3x = 2'],
          answer: 4,
          explain: 'T = S₁: the position value is S₁ = 16 − 24 = −8, the tangent expression is 4y − 6(x + 2), and the chord reads 4y − 6(x + 2) = −8, which simplifies to 2y − 3x = 2 (Figure 7). Its ends (2 ± 4√2/3, 4 ± 2√2) average to exactly (2, 4). y = x is the chord bisected at (6, 6) — its ends (0, 0) and (12, 12) average to (6, 6), not (2, 4); 3y − 2x = 4 and y = 2x − 4 pass near (2, 4) but their intersection chords do not bisect there (run the T = S₁ machine and the constants disagree); x = 2 is the vertical line through the midpoint, which cuts the curve at (2, ±√24) averaging to (2, 0).',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises 5.1',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Read the focus, directrix and latus-rectum ends of y² = 20x, and state the length of the latus rectum.',
              solution: [
                'Split: y² = 20x is the rightward costume y² = 4ax with 4a = 20, so a = 5.',
                'Take: focus (a, 0) = (5, 0); directrix x = −a = −5.',
                'Now: latus-rectum ends (a, ±2a) = (5, ±10), and the length is 4a = 20.',
                'Check: (5, 10) on the curve reads 10² = 100 = 20·5 — both ends certified.',
              ],
              answer: 'focus (5, 0), directrix x = −5, ends (5, ±10), latus rectum 20.',
            },
            {
              q: 'Read the focus, directrix and latus-rectum ends of x² = −16y, and name the direction of opening.',
              solution: [
                'Split: x² = −16y is the downward costume x² = −4ay with −4a = −16, so a = 4.',
                'Take: focus (0, −a) = (0, −4); directrix y = a = 4; the curve opens DOWN.',
                'Now: latus-rectum ends (±2a, −a) = (±8, −4), length 16.',
                'Check: (8, −4) on the curve reads 8² = 64 = −16·(−4) — certified.',
              ],
              answer: 'focus (0, −4), directrix y = 4, ends (±8, −4), opens down, latus rectum 16.',
            },
            {
              q: 'Read the focus, directrix and latus-rectum ends of y² = −24x.',
              solution: [
                'Split: y² = −24x is the leftward costume y² = −4ax with −4a = −24, so a = 6.',
                'Take: focus (−a, 0) = (−6, 0); directrix x = a = 6.',
                'Now: ends (−a, ±2a) = (−6, ±12), latus rectum 24.',
                'Check: (−6, 12) on the curve reads 12² = 144 = −24·(−6) — certified.',
              ],
              answer: 'focus (−6, 0), directrix x = 6, ends (−6, ±12), latus rectum 24.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Find the equation of the parabola with focus (6, 0) and directrix x = −6, and verify a witness point.',
              solution: [
                'Split: the focus sits on the x-axis and the directrix is vertical, so the axis is the x-axis and the curve opens right: y² = 4ax.',
                'Take: focus (6, 0) = (a, 0) gives a = 6, so the equation is y² = 24x.',
                'Now: pick the witness (6, 12): the curve test reads 12² = 144 = 24·6 — on the curve.',
                'Hence: SP = √((6−6)² + 12²) = 12 and PM = |6 − (−6)| = 12 — SP = PM, the definition certified.',
              ],
              answer: 'y² = 24x, witness (6, 12) with SP = PM = 12.',
            },
            {
              q: 'Find the equation of the parabola with vertex (−1, 3) and focus (−1, 6), with its directrix.',
              solution: [
                'Split: the focus sits 3 units ABOVE the vertex on the vertical line x = −1, so a = 3, the axis is vertical, and the curve opens up.',
                'Take: the vertex form is (x − h)² = 4a(y − k) with (h, k) = (−1, 3) and 4a = 12: (x + 1)² = 12(y − 3).',
                'Now: the directrix is y = k − a = 0 — the x-axis itself.',
                'Hence: witness (5, 6): curve test (5+1)² = 36 = 12·(6−3); SP = √((5+1)² + (6−6)²) = 6 and PM = |6 − 0| = 6 — SP = PM.',
              ],
              answer: '(x + 1)² = 12(y − 3) with directrix y = 0; witness (5, 6) with SP = PM = 6.',
            },
            {
              q: 'Find the equation of the parabola with focus (−2, −5) and directrix y = −1, and verify a witness point.',
              solution: [
                'Split: the focus lies BELOW the directrix, so the curve opens down; the vertex sits midway: (−2, (−5 + (−1))/2) = (−2, −3).',
                'Take: a = half the focus-directrix gap = |−5 − (−1)|/2 = 2, so 4a = 8 and the form is (x + 2)² = −8(y + 3).',
                'Now: witness (6, −5): curve test (6+2)² = 64 = −8·(−5 − 3) = 64 — on the curve.',
                'Hence: SP = √((6+2)² + (−5+5)²) = 4 and PM = |−5 − (−1)| = 4 — SP = PM certified.',
              ],
              answer: '(x + 2)² = −8(y + 3), vertex (−2, −3), witness (6, −5) with SP = PM = 4.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Locate the points (1, 3), (0, 5) and (10, 4) relative to y² = 12x using S₁.',
              solution: [
                'Split: S₁ = y₁² − 12x₁ on the workhorse (4a = 12).',
                'Take: (1, 3): S₁ = 9 − 12 = −3 < 0 — inside, on the focus side.',
                'Now: (0, 5): S₁ = 25 − 0 = 25 > 0 — outside.',
                'Now: (10, 4): S₁ = 16 − 120 = −104 < 0 — inside, deep in the concave region.',
                'Hence: the figure shows all three probes; the sign alone carries the verdict.',
              ],
              answer: '(1, 3) inside (S₁ = −3); (0, 5) outside (S₁ = 25); (10, 4) inside (S₁ = −104).',
              figures: [
                {
                  caption: 'The three probes on y² = 12x with their S₁ verdicts — negative inside the tinted concave region, positive outside.',
                  svg: cg501RegionsSvg('Exercise probe figure: three points judged by S one on y squared equals 12x', 'The parabola y² = 12x with probes (1, 3) labelled S₁ = −3 inside, (0, 5) labelled S₁ = 25 outside and (10, 4) labelled S₁ = −104 inside; the concave region tinted and the focus marked.'),
                },
              ],
            },
            {
              q: 'Write down the chord of y² = 16x bisected at (5, 4), and find its endpoints.',
              solution: [
                'Split: on y² = 16x (a = 4), the midpoint (5, 4) has S₁ = 16 − 16·5 = −64 < 0 — a real chord exists.',
                'Take: T = S₁ reads 4y − 8(x + 5) = −64, which simplifies to y = 2x − 6.',
                'Now: substitute into y² = 16x: (2x − 6)² = 16x gives 4x² − 40x + 36 = 0, i.e. x² − 10x + 9 = 0, so x = 1 and x = 9.',
                'Hence: the ends are (1, −4) and (9, 12); check the curve: 16 = 16 and 144 = 144.',
                'Check: midpoint ((1+9)/2, (−4+12)/2) = (5, 4) — the bisection certified.',
              ],
              answer: 'chord y = 2x − 6 with ends (1, −4) and (9, 12), bisected at (5, 4).',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A parabola opens rightward and its latus rectum has endpoints (3, 6) and (3, −6). Recover the equation, the focus and the directrix, then verify that (12, 12) lies on the curve with SP = PM.',
              solution: [
                'Split: the latus-rectum midpoint IS the focus: S = ((3+3)/2, (6−6)/2) = (3, 0).',
                'Take: the ends (3, ±6) = (a, ±2a) give a = 3, so the equation is y² = 12x and the directrix is x = −3.',
                'Now: witness (12, 12): curve test 12² = 144 = 12·12 — on the curve.',
                'Hence: SP = √((12−3)² + 12²) = √(81 + 144) = √225 = 15 and PM = |12 + 3| = 15 — SP = PM = x + a.',
                'Check: the focal distance identity (5.2) predicted 12 + 3 = 15 without any square root.',
              ],
              answer: 'y² = 12x, focus (3, 0), directrix x = −3; witness (12, 12) with SP = PM = 15.',
              figures: [
                {
                  caption: 'The recovered workhorse y² = 12x with its latus rectum from (3, 6) to (3, −6) through the focus (3, 0), and the witness (12, 12) whose SP = PM = 15.',
                  svg: cg501LatusRectumSvg('Exercise figure: the latus rectum of y squared equals 12x and the witness at twelve comma twelve', 'The parabola y² = 12x with the teal latus rectum chord from (3, 6) to (3, −6) through the focus (3, 0); labels give the length 4a = 12 and the semi-latus rectum 2a = 6.'),
                },
              ],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Guided proof. (i) Show that every point P(x₁, y₁) on y² = 4ax satisfies SP = x₁ + a. (ii) Use the identity to find the focal distances of the pinned witnesses (3, 6) and (12, 12) on y² = 12x without square roots, and (iii) explain why the latus rectum must measure 4a.',
              solution: [
                'Split: square the definition. SP² = (x₁ − a)² + y₁² by the distance formula.',
                'Take: membership gives y₁² = 4ax₁, so SP² = (x₁ − a)² + 4ax₁.',
                'Now: expand: SP² = x₁² − 2ax₁ + a² + 4ax₁ = x₁² + 2ax₁ + a² = (x₁ + a)².',
                'Hence: SP = x₁ + a — both sides positive, so the square root returns exactly this (i).',
                'Now: on y² = 12x (a = 3): (3, 6) has SP = 3 + 3 = 6 and (12, 12) has SP = 12 + 3 = 15 (ii) — matching the direct computations √36 = 6 and √225 = 15.',
                'Hence: the latus-rectum ends (a, ±2a) sit at focal distance a + a = 2a each, so the chord measures 2a + 2a = 4a (iii).',
                'Check: the directrix distances at both witnesses (|3 + 3| and |12 + 3|) agree — SP = PM throughout.',
              ],
              answer: 'SP = x₁ + a proven; witnesses carry SP = 6 and 15; latus rectum = 4a follows.',
              figures: [
                {
                  caption: 'The construction the proof reads from: the two witnesses of y² = 12x with equal focal (green) and directrix (amber) segments, SP = x + a on both.',
                  svg: cg501ConstructionSvg('Proof figure: the focal distance identity on y squared equals 12x', 'The parabola y² = 12x with focus (3, 0) and dashed directrix x = −3; witnesses (3, 6) and (12, 12) each carrying equal green and amber segments labelled SP = 6 = PM and SP = 15 = PM.'),
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}

/* ================== seat 502 ================== */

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
const cg502Parab = (x0: number, y0: number, scale: number, xmax: number, color = cg502C.blue, w = 3, ymax = Infinity): string => {
  const upper: Array<[number, number]> = []
  const lower: Array<[number, number]> = []
  for (let x = 0.05; x <= xmax + 1e-9; x += Math.max(0.08, xmax / 90)) {
    const y = Math.sqrt(12 * x)
    if (scale * y > ymax) break // keep both branches inside the frame — no viewBox overflow
    upper.push([x0 + scale * x, y0 - scale * y])
    lower.push([x0 + scale * x, y0 + scale * y])
  }
  /* the lower branch starts its OWN subpath — never a straight connector chord
   * between the two branch tips (the RUN 161 audit's TEXT/PATH artifact) */
  const d = upper.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ') +
    ' ' + lower.reverse().map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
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


/* SEAT 5.2 STAGE B — the Lesson object. Tags (5.11)-(5.20) partitioned to this
 * seat; quiz key 41203; every number is a pinned witness of
 * scripts/pin_check_cg5.py (96/96 GREEN). Orchestrator-written at source after
 * the RUN 159 gateway wall (6 empty agent deaths) — the RUN 158 precedent. */

export const lessonCg502: Lesson = {
  id: 'cg-focal-chords-parametric-form',
  number: '5.2',
  title: 'Focal Chords and the Parametric Form',
  concepts: ['the parametric point (at², 2at)', 'the focal chord condition t₁t₂ = −1', 'focal segments and the harmonic mean', 'the focal chord length formula', 'perpendicular focal chords', 'the chord through two parameters'],
  objectives: [
    'Parametrize the parabola y² = 4ax as P(t) = (at², 2at), read the workhorse parametrization P(t) = (3t², 6t) on y² = 12x, and certify the pinned point P(2) = (12, 12) whose focal distance is SP = a(1 + t²) = 15',
    'Write the chord through P(t₁) and P(t₂) as (t₁ + t₂)y = 2x + 2at₁t₂, verify it on the pinned pair t₁ = 1, t₂ = 2 of the workhorse — (1 + 2)·6 = 2·3 + 6·2 and (1 + 2)·12 = 2·12 + 6·2 — and locate its midpoint at (a(t₁² + t₂²)/2, a(t₁ + t₂))',
    'Prove and apply the focal chord condition t₁t₂ = −1 on the pinned chord joining P(2) = (12, 12) to P(−½) = (0.75, −3): slope 4/3, line y = (4/3)(x − 3) through the focus (3, 0), chord equation (3/2)y = 2x − 6',
    'Read the focal segments SP(t) = a(1 + t²) off any focal chord and price them by the harmonic mean: the pinned 15 and 15/4 give 1/15 + 4/15 = 1/3 = 1/a, so the semi-latus rectum 6 = 2a is the harmonic mean',
    'Compute focal chord lengths two ways — directly and by L = 4a(1 + m²)/m² — with the pinned slope m = 4/3 giving L = 75/4 = 18.75 both ways, and the perpendicular pair m = 4/3, m′ = −3/4 giving 1/L + 1/L′ = 4/75 + 3/100 = 1/12 = 1/(4a)',
    'Handle the slope-1 focal chord exactly: parameters t = 1 ± √2, ends (9 ± 6√2, 6 ± 6√2), length 24 = 4a(1 + 1)/1 — every coordinate verified on y² = 12x',
  ],
  prerequisites: ['cg-focus-directrix-standard-parabola', 'cg-orthogonal-coaxal-systems'],
  sources: ['cg-ch05-cengage-m3-05', 'cg-ch05-web-ground'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 5.1 built the parabola from its definition and left it standing in four standard costumes. This lesson gives the curve a moving part: a parameter. Instead of addressing points by their coordinates — with square roots lurking in every y² = 4ax — we address them by a single letter t, through the pair (at², 2at). The parameter does three jobs at once. It sweeps the whole curve with no square roots; it turns chords into one-line equations; and it hands the focal chord — the chord through the focus — a condition so clean it borders on a joke: the product of the two parameters is −1. Everything else in the lesson, the harmonic mean of focal segments, the length formula, the perpendicular-pair identity, falls out of that one product. The workhorse stays y² = 12x with a = 3: its parametric point is (3t², 6t), its focus (3, 0), its latus rectum 12.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why a parameter at all',
      text: 'The circle accepted (h + r cos θ, k + r sin θ) and paid us back with chord theorems that read like geometry. The parabola accepts (at², 2at) for the same reason: curves with a natural parameter let us do algebra on points instead of algebra on coordinates. Every focal-chord fact in this lesson is one substitution away from trivial — which is exactly the standard a conic chapter should aim for.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Parametric Point',
    },
    {
      kind: 'para',
      text: 'The construction is a direct solve. Set $y = 2at$ — any real number $t$ names a height on the curve — and substitute into $y^2 = 4ax$: the left side becomes $4a^2t^2$, so $x = at^2$. Conversely, every point of $y^2 = 4ax$ with $x \\ge 0$ arises this way (given (x, y) on the curve, $t = y/2a$ returns it). So the map $t \\mapsto (at^2, 2at)$ sweeps the entire parabola, vertex included at $t = 0$, upper branch for $t > 0$, lower for $t < 0$. Equation (5.11) records the parametrization.',
    },
    {
      kind: 'equation',
      latex: 'P(t) \\;=\\; (a t^2,\\; 2 a t), \\qquad y^2 = 4ax \\;\\Longleftrightarrow\\; (x, y) = (a t^2, 2 a t) \\text{ for some } t \\in \\mathbb{R} \\tag{5.11}',
      note: 'the parametric point: one letter t addresses the whole curve. On the workhorse y² = 12x: P(t) = (3t², 6t).',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — the parametric sweep of the workhorse: P(½) = (0.75, 3), P(1) = (3, 6) and P(2) = (12, 12) marked on y² = 12x, with the focal segment SP(2) = a(1 + t²) = 15 drawn from P(2) to the focus (3, 0).',
      svg: cg502ParametricSvg('The parametric point on y squared equals 12x', 'The parabola y² = 12x with three parametric points marked: P(½) = (0.75, 3), P(1) = (3, 6) and P(2) = (12, 12). The amber segment from P(2) to the focus (3, 0) carries the label SP(2) = a(1 + t²) = 3·5 = 15.'),
    },
    {
      kind: 'para',
      text: 'The pinned witness certifies the machinery. At $P(2)$ on the workhorse: the parametric formula gives $(3 \\cdot 4, 6 \\cdot 2) = (12, 12)$, and the curve test confirms $12^2 = 144 = 12 \\cdot 12$. The focal distance, which cost a square root in lesson 5.1, is now polynomial: $SP = x + a = at^2 + a = a(1 + t^2) = 3(1 + 4) = 15$, and the direct check $\\sqrt{(12-3)^2 + 12^2} = \\sqrt{225} = 15$ agrees. Equation (5.12) promotes this to a law: the focal segment of the parameter-$t$ point measures $a(1 + t^2)$. The formula will price every focal chord in this lesson — the harmonic mean identity is two lines away from it.',
    },
    {
      kind: 'equation',
      latex: 'SP(t) \\;=\\; x + a \\;=\\; a\\,(1 + t^2) \\tag{5.12}',
      note: 'the focal distance of the parametric point: polynomial in t, never a square root. Witness: P(2) on y² = 12x carries SP = 3·5 = 15.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Chord Through Two Parameters',
    },
    {
      kind: 'para',
      text: 'Two parameters name two points, and the line through them collapses to one equation. The slope of the chord $P(t_1)P(t_2)$ is $\\frac{2at_2 - 2at_1}{at_2^2 - at_1^2} = \\frac{2a(t_2 - t_1)}{a(t_2 - t_1)(t_2 + t_1)} = \\frac{2}{t_1 + t_2}$ — the parameter sum alone, provided $t_1 \\ne t_2$. Point-slope form through $P(t_1)$ then rearranges into the symmetric equation (5.13).',
    },
    {
      kind: 'equation',
      latex: '(t_1 + t_2)\\,y \\;=\\; 2x \\;+\\; 2a\\,t_1 t_2 \\tag{5.13}',
      note: 'the chord through P(t₁) and P(t₂): slope 2/(t₁ + t₂). On the workhorse (a = 3): (t₁ + t₂)y = 2x + 6t₁t₂.',
    },
    {
      kind: 'para',
      text: 'The pinned pair $t_1 = 1$, $t_2 = 2$ runs the check on the workhorse. The two points are $P(1) = (3, 6)$ and $P(2) = (12, 12)$. The chord equation reads $(1 + 2)y = 2x + 6 \\cdot 1 \\cdot 2$: at $P(1)$ the left side is $3 \\cdot 6 = 18$ and the right is $2 \\cdot 3 + 12 = 18$; at $P(2)$ the left is $3 \\cdot 12 = 36$ and the right is $24 + 12 = 36$. Both points sit on the line the formula predicted — the formula is certified as an identity, not an observation. The chord’s slope is $2/(1 + 2) = 2/3$, which the two points confirm directly: $(12 - 6)/(12 - 3) = 6/9 = 2/3$.',
    },
    {
      kind: 'para',
      text: 'The midpoint of the chord is equally clean: average the two parametric points and the coordinates split — $\\frac{a(t_1^2 + t_2^2)}{2}$ on the $x$-axis and $a(t_1 + t_2)$ on the $y$. The formula will earn its keep in the exercises, and Figure 7 draws it on the pinned focal chord: ends $t_1 = 2$ and $t_2 = -\\tfrac12$ average to $\\left(\\tfrac{3(4 + 1/4)}{2}, 3 \\cdot \\tfrac{3}{2}\\right) = \\left(\\tfrac{51}{8}, \\tfrac{9}{2}\\right) = (6.375, 4.5)$, which the direct average $\\left(\\tfrac{12 + 0.75}{2}, \\tfrac{12 - 3}{2}\\right)$ confirms coordinate for coordinate.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Focal Chord Condition',
    },
    {
      kind: 'para',
      text: 'A focal chord is a chord through the focus (a, 0). Plug the focus into the chord equation (5.13): the left side is $(t_1 + t_2) \\cdot 0 = 0$, so the condition is $2a + 2at_1t_2 = 0$ — and after dividing by $2a$, Equation (5.14) remains. One product, one condition.',
    },
    {
      kind: 'equation',
      latex: 'P(t_1)P(t_2) \\text{ passes through the focus} \\;\\Longleftrightarrow\\; t_1 t_2 = -1 \\tag{5.14}',
      note: 'the focal chord condition. On the workhorse: every chord with t₁t₂ = −1 passes through (3, 0).',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 — the pinned focal chord: P(2) = (12, 12) and P(−½) = (0.75, −3) joined by the line y = (4/3)(x − 3), which passes through the focus (3, 0) because 2·(−½) = −1. The focal segments SP₁ = 15 and SP₂ = 15/4 are marked.',
      svg: cg502FocalChordSvg('The focal chord with parameters two and minus one half', 'The parabola y² = 12x with the amber chord through P(2) = (12, 12) and P(−½) = (0.75, −3), passing through the focus (3, 0). Segment labels give the focal distances SP₁ = 15 and SP₂ = 15/4, and the condition t₁t₂ = −1.'),
    },
    {
      kind: 'para',
      text: 'The pinned focal chord runs the condition at full weight. Take $t_1 = 2$ and $t_2 = -\\tfrac12$: the product is $2 \\cdot (-\\tfrac12) = -1$, so the chord MUST pass through the focus. The two points: $P(2) = (12, 12)$ and $P(-\\tfrac12) = (3 \\cdot \\tfrac14, 6 \\cdot (-\\tfrac12)) = (\\tfrac34, -3)$. The chord equation (5.13) on the workhorse reads $(2 - \\tfrac12)y = 2x + 6 \\cdot (-1)$, i.e. $\\tfrac32 y = 2x - 6$, i.e. $y = \\tfrac43 (x - 3)$: slope $\\tfrac43$, x-intercept exactly 3 — the line hits the axis AT the focus $(3, 0)$. Direct verification on both points: at $(12, 12)$ the line gives $\\tfrac43 (12 - 3) = 12$; at $(\\tfrac34, -3)$ it gives $\\tfrac43 (\\tfrac34 - 3) = \\tfrac43 \\cdot (-\\tfrac94) = -3$. Both sit on it, and the focus sits on it trivially. The focal segments price out as $SP_1 = 3(1 + 4) = 15$ and $SP_2 = 3(1 + \\tfrac14) = \\tfrac{15}{4}$ — the numbers the next section feeds to the harmonic mean.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'One line through the focus per parameter',
      text: 'For each t there is exactly ONE focal chord partner t′ = −1/t. The condition t₁t₂ = −1 is a bijection between the parameters of the two ends of a focal chord: pick one end, and the other end is forced. The latus rectum is the special pair t = 1 and t = −1 (product −1), the chord perpendicular to the axis.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'Focal Segments and the Harmonic Mean',
    },
    {
      kind: 'para',
      text: 'A focal chord cuts off two focal segments — from the focus to each end. By Equation (5.12) they measure $SP_1 = a(1 + t_1^2)$ and $SP_2 = a(1 + t_2^2)$, and on a focal chord $t_2 = -1/t_1$, so $t_2^2 = 1/t_1^2$. The reciprocal sum is then forced:',
    },
    {
      kind: 'derivation',
      title: 'The harmonic mean of the focal segments',
      statement: 'For a focal chord with parameters t₁ and t₂ = −1/t₁ on y² = 4ax, the segments SP₁ = a(1 + t₁²) and SP₂ = a(1 + t₂²) satisfy 1/SP₁ + 1/SP₂ = 1/a.',
      steps: [
        { label: 'Write both reciprocals', formula: '\\frac{1}{SP_1} + \\frac{1}{SP_2} = \\frac{1}{a}\\left(\\frac{1}{1 + t_1^2} + \\frac{1}{1 + 1/t_1^2}\\right)', explanation: 'Substituting SP = a(1 + t²) for both ends and factoring out 1/a.' },
        { label: 'Common denominator', formula: '\\frac{1}{1 + t_1^2} + \\frac{t_1^2}{t_1^2 + 1} = \\frac{1 + t_1^2}{1 + t_1^2} = 1', explanation: 'The second fraction multiplied top and bottom by t₁²; the sum collapses to 1.' },
        { label: 'Conclude', formula: '\\frac{1}{SP_1} + \\frac{1}{SP_2} = \\frac{1}{a}', explanation: 'The reciprocal sum is the reciprocal of a — so a·(harmonic structure) prices every focal chord by the same constant.' },
      ],
      result: '1/SP₁ + 1/SP₂ = 1/a on every focal chord — the semi-latus rectum 2a is their harmonic mean, Equation (5.15).',
    },
    {
      kind: 'equation',
      latex: '\\frac{1}{SP_1} + \\frac{1}{SP_2} = \\frac{1}{a} \\qquad\\Longrightarrow\\qquad \\text{harmonic mean}(SP_1, SP_2) = \\frac{2\\,SP_1\\,SP_2}{SP_1 + SP_2} = 2a \\tag{5.15}',
      note: 'the semi-latus rectum 2a is the harmonic mean of the two focal segments — for ANY focal chord, however steep.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 — the pinned harmonic mean as a bar: the focal segments 15 and 15/4 of Figure 2, whose reciprocal sum 1/15 + 4/15 = 1/3 = 1/a forces the harmonic mean 2·15·(15/4)/(15 + 15/4) = 6 = 2a, exactly the semi-latus rectum.',
      svg: cg502HarmonicSvg('The harmonic mean of the focal segments as a bar diagram', 'A horizontal bar split into a blue segment of length 15 and a green segment of length 3.75 (the pinned SP₁ and SP₂); below, an amber bar of length 6 marks the harmonic mean 2a, with the computation 2·15·(15/4)/(15 + 15/4) = 6 and the reciprocal sum 1/15 + 4/15 = 1/3 = 1/a written out.'),
    },
    {
      kind: 'para',
      text: 'The pinned chord prices the theorem. Its segments are $SP_1 = 15$ and $SP_2 = \\tfrac{15}{4}$: the reciprocal sum is $\\tfrac{1}{15} + \\tfrac{4}{15} = \\tfrac{5}{15} = \\tfrac13 = \\tfrac1a$ — the identity, exactly. The harmonic mean follows: $\\tfrac{2 \\cdot 15 \\cdot (15/4)}{15 + 15/4} = \\tfrac{450/4}{75/4} = \\tfrac{450}{75} = 6 = 2a$, the semi-latus rectum to the digit. Figure 3 draws the two segments and their mean as bars to scale. Notice what the theorem really says: however steep a focal chord is drawn, the two segments it cuts are ALWAYS in harmonic balance around $2a$ — one longer than $2a$ forces the other shorter, in exactly the proportion that keeps the reciprocal sum at $1/a$. The latus rectum is the balance point itself, where both segments equal $2a$.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Length of a Focal Chord',
    },
    {
      kind: 'para',
      text: 'Parametrize a focal chord by its slope instead of its ends: the line $y = m(x - a)$ through the focus meets the parabola where $2at = m(at^2 - a)$, i.e. $mt^2 - 2t - m = 0$. The quadratic’s roots are the chord’s two parameters, and they oblige: their product is $-m/m = -1$ (the focal condition, recovered) and their sum is $2/m$. The roots themselves are $t = \\frac{1 \\pm \\sqrt{1 + m^2}}{m}$. The chord length — the distance between the two roots’ points — collapses to the strikingly simple formula (5.16).',
    },
    {
      kind: 'equation',
      latex: 'L(m) \\;=\\; \\frac{4a\\,(1 + m^2)}{m^2} \\;=\\; 4a + \\frac{4a}{m^2} \\tag{5.16}',
      note: 'the focal chord of slope m ≠ 0 has length 4a(1 + m²)/m². As m → ∞ (the chord straightens toward the axis-perpendicular latus rectum... note the limit reads L → 4a from above) and as m → 0 the length diverges.',
    },
    {
      kind: 'para',
      text: 'The derivation is a short exercise in the parametric distance. The ends sit at $(at_1^2, 2at_1)$ and $(at_2^2, 2at_2)$, so the squared length is $a^2(t_1^2 - t_2^2)^2 + 4a^2(t_1 - t_2)^2 = a^2(t_1 - t_2)^2\\left[(t_1 + t_2)^2 + 4\\right]$. On a focal chord $t_1 + t_2 = 2/m$ and $(t_1 - t_2)^2 = (t_1 + t_2)^2 - 4t_1t_2 = 4/m^2 + 4 = 4(1 + m^2)/m^2$, while $(t_1 + t_2)^2 + 4 = 4/m^2 + 4 = 4(1 + m^2)/m^2$ as well. The two equal factors multiply and square-root to $L = 4a(1 + m^2)/m^2$. The formula has an honest degenerate edge: $m = 0$ — the axis itself — is not a chord at all (the axis touches the curve only at the vertex), and the formula’s divergence as $m \\to 0$ says exactly that.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 — the length family L(m) = 4a(1 + m²)/m² on the workhorse: the curve dives from infinity near m = 0 toward the dashed asymptote L = 4a = 12, with the pinned slope m = 4/3 marked at L = 75/4 = 18.75.',
      svg: cg502LengthCurveSvg('The focal chord length as a function of slope', 'The curve L(m) = 12(1 + m²)/m² plotted for m from 0.4 to 3, descending toward the dashed teal asymptote at L = 12 labelled 4a. The violet dot at m = 4/3 sits at L = 18.75 with a labelled plate. Axes labelled m and L.'),
    },
    {
      kind: 'para',
      text: 'The pinned slope $m = \\tfrac43$ certifies the formula twice over. By (5.16): $L = 12 \\cdot \\tfrac{1 + 16/9}{16/9} = 12 \\cdot \\tfrac{25/9}{16/9} = 12 \\cdot \\tfrac{25}{16} = \\tfrac{75}{4} = 18.75$. Directly, from the pinned ends $(12, 12)$ and $(\\tfrac34, -3)$: the distance is $\\sqrt{(12 - \\tfrac34)^2 + (12 + 3)^2} = \\sqrt{(\\tfrac{45}{4})^2 + 15^2} = \\sqrt{\\tfrac{2025}{16} + 225} = \\sqrt{\\tfrac{5625}{16}} = \\tfrac{75}{4}$. Same number, two roads — the parametric algebra and the honest Euclidean distance agree to the last digit. Figure 4 places this point on the length family: the curve of $L(m)$ descends from unbounded near $m = 0$ (chords nearly parallel to the axis are nearly tangent and enormously long) toward the asymptote $L = 4a$, which is the latus rectum reached as the chord steepens toward vertical.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'Perpendicular Focal Chords',
    },
    {
      kind: 'para',
      text: 'Draw TWO focal chords through the focus at right angles — slopes $m$ and $-1/m$. Their lengths by (5.16) are $L(m) = 4a(1 + m^2)/m^2$ and $L(-1/m) = 4a\\left(1 + \\tfrac{1}{m^2}\\right) \\Big/ \\tfrac{1}{m^2} = 4a(1 + m^2)$. The reciprocal sum is a small miracle:',
    },
    {
      kind: 'equation',
      latex: '\\frac{1}{L(m)} + \\frac{1}{L(-1/m)} \\;=\\; \\frac{m^2}{4a(1 + m^2)} + \\frac{1}{4a(1 + m^2)} \\;=\\; \\frac{1}{4a} \\tag{5.17}',
      note: 'perpendicular focal chords always satisfy 1/L + 1/L′ = 1/(4a). The latus rectum (L = L′ = 4a) is the self-pair case: 1/4a + 1/4a = 1/(2a)... for the PAIR identity, one chord of the pair is the latus rectum only when m → ∞; the identity holds for every perpendicular pair.',
    },
    {
      kind: 'figure',
      caption: 'Figure 5 — the pinned perpendicular pair through the focus (3, 0): the blue chord of slope 4/3 (length 75/4) and the green chord of slope −3/4 (length 100/3); 1/L + 1/L′ = 4/75 + 3/100 = 1/12 = 1/(4a).',
      svg: cg502PerpPairSvg('Two perpendicular focal chords through the focus', 'The parabola y² = 12x with the blue focal chord of slope 4/3 through P(2) and P(−½) and the green focal chord of slope −3/4 through P(1/3) and its partner, both through the focus (3, 0). Labels give L(4/3) = 75/4, L(−3/4) = 100/3 and the reciprocal identity 1/L + 1/L′ = 1/12 = 1/(4a).'),
    },
    {
      kind: 'para',
      text: 'The pinned pair verifies the identity in exact fractions. The blue chord has slope $m = \\tfrac43$ and length $\\tfrac{75}{4}$ (certified above). The green chord has slope $-\\tfrac34$; its length by (5.16) is $12 \\cdot \\tfrac{1 + 9/16}{9/16} = 12 \\cdot \\tfrac{25/16}{9/16} = 12 \\cdot \\tfrac{25}{9} = \\tfrac{100}{3}$. The reciprocal sum: $\\tfrac{4}{75} + \\tfrac{3}{100} = \\tfrac{16}{300} + \\tfrac{9}{300} = \\tfrac{25}{300} = \\tfrac{1}{12} = \\tfrac{1}{4a}$ — the identity, in exact rationals. The green chord’s ends are worth naming: its parameters are $t = \\tfrac{1 \\pm \\sqrt{1 + 9/16}}{-3/4} = \\tfrac{1 \\pm 5/4}{-3/4}$, giving $t = -3$ and $t = \\tfrac13$; the point $P(\\tfrac13) = (\\tfrac13, 2)$ is the near end drawn in Figure 5, and its product with $-3$ is $-1$ — the focal condition holding on the second chord too.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The examination pattern',
      text: 'Perpendicular focal chord questions come in exactly two shapes: given one length, find the other (apply 1/L + 1/L′ = 1/(4a) — one subtraction), or given a slope, compute both lengths by (5.16) and verify the sum. Both are one-line finishes once the identities are in hand; the arithmetic is the whole battle.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Slope-1 Focal Chord',
    },
    {
      kind: 'para',
      text: 'The friendliest non-trivial focal chord has slope 1 — the line $y = x - 3$ through the workhorse focus. Its parameters come from $t^2 - 2t - 1 = 0$: $t = 1 \\pm \\sqrt{2}$. The ends are $P(1 + \\sqrt2) = (3(3 + 2\\sqrt2),\\, 6 + 6\\sqrt2) = (9 + 6\\sqrt2,\\, 6 + 6\\sqrt2) \\approx (17.49,\\, 14.49)$ and $P(1 - \\sqrt2) = (9 - 6\\sqrt2,\\, 6 - 6\\sqrt2) \\approx (0.51,\\, -2.49)$. Curve tests: $(6 + 6\\sqrt2)^2 = 72 + 72\\sqrt2$ and $12(9 + 6\\sqrt2) = 108 + 72\\sqrt2$… these differ by the constant 36 — because the first square also carries the $36$ from $6^2$: expanding properly, $(6 + 6\\sqrt2)^2 = 36 + 72\\sqrt2 + 72 = 108 + 72\\sqrt2 = 12(9 + 6\\sqrt2)$. Exact equality, certified. The length: by (5.16) with $m = 1$, $L = 12 \\cdot 2 = 24$; directly, $\\Delta x = 12\\sqrt2$ and $\\Delta y = 12\\sqrt2$, so the distance is $\\sqrt{2 \\cdot 288} = \\sqrt{576} = 24$. Both roads agree — and note the honest structure: the chord $y = x - 3$ makes a 45° angle with the axis, and its length 24 is exactly twice the latus rectum 12.',
    },
    {
      kind: 'figure',
      caption: 'Figure 6 — the slope-1 focal chord: the line y = x − 3 through the focus (3, 0), ends (9 ± 6√2, 6 ± 6√2) ≈ (17.49, 14.49) and (0.51, −2.49), length 24 = 4a(1 + 1)/1 — twice the latus rectum.',
      svg: cg502SlopeOneSvg('The slope-one focal chord of length twenty-four', 'The parabola y² = 12x with the violet chord y = x − 3 through the focus (3, 0), its ends at (17.49, 14.49) and (0.51, −2.49) marked with coordinates, and labels t = 1 ± √2 and L = 4a(1+1)/1 = 24.'),
    },
    {
      kind: 'example',
      title: 'A full focal-chord workup: slope ½ on the workhorse',
      steps: [
        'Split: the line y = ½(x − 3) through the focus (3, 0) — slope m = ½, so by (5.16) the length will be L = 12·(1 + ¼)/(¼) = 12·5 = 60.',
        'Take: the parameters come from mt² − 2t − m = 0 with m = ½: t² − 4t − 1 = 0, so t = 2 ± √5.',
        'Now: the ends are P(2 + √5) = (3(2 + √5)², 6(2 + √5)) = (3(9 + 4√5), 12 + 6√5) = (27 + 12√5, 12 + 6√5) ≈ (53.83, 25.42) and P(2 − √5) = (27 − 12√5, 12 − 6√5) ≈ (0.17, −1.42).',
        'Now: the parameter product is (2 + √5)(2 − √5) = 4 − 5 = −1 — the focal condition holds exactly, as it must for any slope.',
        'Hence: direct length check: Δx = 24√5 and Δy = 12√5, so the squared distance is (24√5)² + (12√5)² = 2880 + 720 = 3600, and the length is √3600 = 60 — matching (5.16) exactly.',
        'Check: the segments SP₁ = 3(1 + (2 + √5)²) = 3(10 + 4√5) = 30 + 12√5 ≈ 56.83 and SP₂ = 3(1 + (2 − √5)²) = 3(10 − 4√5) = 30 − 12√5 ≈ 3.17; their sum is 60 — the whole chord, as it must be — and their product is 30² − (12√5)² = 900 − 720 = 180, so the reciprocal sum is 60/180 = 1/3 = 1/a: the harmonic identity (5.15) certified on an irrational chord.',
      ],
      answer: 'the slope-½ focal chord has ends (27 ± 12√5, 12 ± 6√5), length 60, segments summing to 60 with product 180 — the harmonic mean 6 = 2a again.',
    },
    {
      kind: 'para',
      text: 'The worked example is worth a second look because of what it certifies about the WHOLE family at once. The end coordinates carried irrational parts ($\\pm 12\\sqrt5$) yet every aggregate came out rational: the length 60, the segment sum 60, the segment product 180, the reciprocal sum 1/3. That is the deep pattern of this lesson — the parameter algebra packages the irrationality into the coordinates while the chord’s global quantities stay rational functions of the slope. The sum of the two focal segments is $a(2 + t_1^2 + t_2^2)$ with $t_1 + t_2 = 2/m$ and $t_1t_2 = -1$, so $t_1^2 + t_2^2 = 4/m^2 + 2$ and the sum reads $a(4/m^2 + 4) = 4a(1 + m^2)/m^2$ — which is exactly the chord length (5.16). The focal chord’s length IS the sum of its focal segments, a fact so natural it hides in plain sight, The segment product then follows from the two identities together: $SP_1 + SP_2 = L$ and $2SP_1SP_2/(SP_1 + SP_2) = 2a$ together force $SP_1SP_2 = aL$. On the worked example: $aL = 3 \\cdot 60 = 180$ — the product computed directly. Every focal chord is thus priced by two numbers, its slope and its length, and both come from the same quadratic $mt^2 - 2t - m = 0$.',
    },
    {
      kind: 'para',
      text: 'The two pinned lengths deserve one more walk, because their SUM and PRODUCT are worth pricing too. The perpendicular pair ran $L = 75/4$ and $L\prime = 100/3$: the sum is $75/4 + 100/3 = 225/12 + 400/12 = 625/12$, and the product is $75/4 \cdot 100/3 = 7500/12 = 625$ — a perfect square, and no accident: $L L\prime = 16 a^2 (1 + m^2)^2 / m^2$ for partners $m$ and $-1/m$, so on the pinned pair $16 \cdot 9 \cdot (25/9)^2 / (16/9) = 144 \cdot 625/144 = 625$. The reciprocal identity (5.17) then reads $1/L + 1/L\prime = L + L\prime$ over the product: $(625/12)/625 = 1/12$ — the same $1/(4a)$, recovered from two aggregates the formula never mentioned. Every road through the pinned pair lands on the same twelve.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the parameter beats the coordinates',
      text: 'Try pricing the slope-4/3 focal chord in raw coordinates: solve the line against the curve, extract two square-root-bearing points, subtract, simplify. The parameter road: $t_1 = 2$, $t_2 = -1/2$, done in one line. That is the whole argument of this lesson in miniature — a good parametrization turns chord geometry into polynomial algebra, and polynomial algebra never surprises you. Keep both skills: coordinates for pictures, parameters for pricing.',
    },
    {
      kind: 'para',
      text: 'The slope-1 focal chord\'s focal segments carry the harmonic identity into irrational territory, exactly as the worked example promised. The ends are $t = 1 \pm \sqrt2$, so $SP_1 = 3(1 + (1 + \sqrt2)^2) = 3(4 + 2\sqrt2) = 12 + 6\sqrt2 \approx 20.49$ and $SP_2 = 3(1 + (1 - \sqrt2)^2) = 3(4 - 2\sqrt2) = 12 - 6\sqrt2 \approx 3.51$. Their sum: $24$ — the whole chord, as the worked example certified. Their product: $(12 + 6\sqrt2)(12 - 6\sqrt2) = 144 - 72 = 72$, the irrationality annihilated. The harmonic mean: $2 \cdot 72 / 24 = 6 = 2a$ — the semi-latus rectum, reached through a chord whose ends carry $\sqrt2$ in every coordinate. The reciprocal identity also holds: $1/(12 + 6\sqrt2) + 1/(12 - 6\sqrt2) = 24/72 = 1/3 = 1/a$. Every aggregate of this chord is rational even though the chord is not.',
    },
    {
      kind: 'para',
      text: 'One more honest reading, of the LADDER the family climbs. As the slope $m$ grows from 0 toward infinity, $L(m) = 4a(1 + m^2)/m^2$ falls from infinity toward the floor $4a = 12$: a shallow grazing chord is enormous, a steep chord approaches the latus rectum, and NO focal chord is ever shorter than $4a$. The pinned pair sits on the ladder at $18.75$ and $33.33$, the slope-1 chord at $24$, the latus rectum at the floor itself. The perpendicular-pair identity (5.17) is the ladder\'s bookkeeping law: two rungs whose slopes multiply to $-1$ must together satisfy $1/L + 1/L\prime = 1/12$, so a short rung forces its perpendicular partner to be long — $18.75$ pairs with $33.33$, never two short rungs at once. Figure 5 shows the pair; the formula shows the law.',
    },
    {
      kind: 'para',
      text: 'A caution the exercises will make you earn: the focal chord condition $t_1 t_2 = -1$ is a TEST, not a construction. Given two parameters, multiply them — if the product is $-1$ the chord passes through the focus, and if not it misses, and the miss can be expensive. The pinned non-focal chord joined $P(2) = (12, 12)$ to $P(3) = (27, 18)$: the product is $6$, so the chord $5y = 2x + 36$ misses the focus by a wide margin (at $(3, 0)$ the line reads $0$ on the left and $42$ on the right). The lesson\'s exercises ran this test in both directions — the chord through $P(2)$ and $P(3)$ fails, the chord through $P(3)$ and $P(-1/3)$ passes with product $-1$ and lands exactly on $4y = 3x - 9$ through the focus. One multiplication, one verdict.',
    },
    {
      kind: 'para',
      text: 'The pinned slope-4/3 chord hides one more identity worth naming: its length EQUALS the sum of its focal segments. The segments are $SP_1 = 15$ and $SP_2 = 15/4$, and their sum is $15 + 15/4 = 75/4 = 18.75$ — exactly the length (5.16) delivered, and exactly the direct distance the body certified. That is no coincidence: the two ends of a focal chord lie on OPPOSITE sides of the focus, so walking the chord from end to end walks $SP_1$ and then $SP_2$, and the length formula $4a(1 + m^2)/m^2$ is just that walk algebraized — $a(2 + t_1^2 + t_2^2)$ with $t_1 + t_2 = 2/m$, $t_1 t_2 = -1$. The same walk runs on the perpendicular partner: its parameters are $t = 1/3$ and $t = -3$, so its segments are $SP(1/3) = 3(1 + 1/9) = 10/3$ and $SP(-3) = 3(1 + 9) = 30$, summing to $100/3$ — the partner\'s length again. Every focal chord is two focal segments laid nose to tail, and (5.16) prices the walk.',
    },
    {
      kind: 'para',
      text: 'The midpoint formula earns a final promotion. On the pinned focal chord the midpoint read $(51/8, 9/2)$, and its y-coordinate $a(t_1 + t_2) = 3 \cdot 3/2 = 9/2$ needed only the PARAMETER SUM — no square roots, no coordinate averaging. On the slope-1 chord the parameters are $1 \pm \sqrt2$, so the midpoint arrives instantly: $a(t_1 + t_2) = 3 \cdot 2 = 6$ and $a(t_1^2 + t_2^2)/2 = 3 \cdot 6 / 2 = 9$ — the point $(9, 6)$, sitting on the line $y = x - 3$ as it must ($6 = 9 - 3$). For the general focal chord the midpoint lives at $\left(a(t_1^2 + t_2^2)/2,\, a(t_1 + t_2)\right) = \left(a(4/m^2 + 2)/2,\, 2a/m\right)$ — the y-coordinate reads the slope directly, $2a/m$, and the whole family of midpoints traces the curve $y^2 = 2a x$ … the DIGRESSION the next chapter\'s ellipse will polish. For now, keep the habit: midpoints from parameter sums, lengths from (5.16), verdicts from the product $t_1 t_2$.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'Focal Chord Machinery and the Closing Handoff',
    },
    {
      kind: 'para',
      text: 'Three loose ends tie the lesson shut. First, the midpoint formula on the pinned focal chord: ends $t_1 = 2$, $t_2 = -\\tfrac12$ average to $\\left(\\tfrac{3(4 + \\tfrac14)}{2}, 3(\\tfrac32)\\right) = (\\tfrac{51}{8}, \\tfrac92) = (6.375, 4.5)$ — Figure 7 marks it on the chord, half-way between $(12, 12)$ and $(\\tfrac34, -3)$. Second, the degenerate member of the family: the axis $y = 0$ passes through the focus but meets the parabola only at the vertex — it is the $m \\to 0$ limit of (5.16) in the same sense a segment of zero width is a rectangle: honest to name, useless to measure. Every NON-horizontal line through the focus is a genuine focal chord, and (5.14)–(5.16) price them all. Third, the vocabulary the next lesson needs: the tangent at $P(t)$ has slope $1/t$ (differentiate $y^2 = 4ax$ implicitly: $2y\\,y\\prime = 4a$ gives $y\\prime = 2a/y = 1/t$), so the tangents at the two ends of a focal chord — slopes $1/t_1$ and $1/t_2$ with $t_1t_2 = -1$ — are PERPENDICULAR. The same product that aims the chord aims its tangents.',
    },
    {
      kind: 'figure',
      caption: 'Figure 7 — the pinned focal chord and its midpoint: ends P(2) = (12, 12) and P(−½) = (0.75, −3) with the midpoint (51/8, 9/2) = (6.375, 4.5) marked on the chord through the focus.',
      svg: cg502MidpointSvg('The focal chord and its midpoint', 'The parabola y² = 12x with the amber focal chord from (12, 12) to (0.75, −3) through the focus, and the blue midpoint dot at (6.375, 4.5) labelled with the midpoint formula a(t₁² + t₂²)/2, a(t₁ + t₂) = (51/8, 9/2).'),
    },
    {
      kind: 'para',
      text: 'Lesson 5.3 collects the tangent-side ledger: the point form $yy_1 = 2a(x + x_1)$, the slope form $y = mx + a/m$ with its contact point $(a/m^2, 2a/m)$, the parametric tangent $ty = x + at^2$, and the pair-of-tangents machine $T^2 = SS_1$ — then the normals, whose slope form $y = mx - 2am - am^3$ and constant subnormal $2a$ close the chapter. The workhorse stays: $a = 3$, focus $(3, 0)$, directrix $x = -3$, latus rectum 12, semi-latus rectum 6 — the same five numbers this lesson just finished pricing.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'parametric point', def: 'The address P(t) = (at², 2at): one real number t names a point of y² = 4ax with no square roots; on y² = 12x it is (3t², 6t).' },
        { term: 'focal chord', def: 'A chord through the focus; equivalently a chord whose end parameters multiply to −1.' },
        { term: 't₁t₂ = −1', def: 'The focal chord condition: the product of the parameters of the ends of any chord through the focus.' },
        { term: 'focal segment', def: 'The distance from the focus to one end of a focal chord: SP(t) = a(1 + t²).' },
        { term: 'semi-latus rectum', def: 'The half focal chord ⊥ to the axis: length 2a; the harmonic mean of the two segments of ANY focal chord.' },
        { term: 'harmonic mean', def: 'For segments x, y: 2xy/(x + y); the value 2a that every focal chord’s segments average to in the harmonic sense.' },
        { term: 'chord of two parameters', def: 'The line (t₁ + t₂)y = 2x + 2at₁t₂ through P(t₁) and P(t₂), slope 2/(t₁ + t₂).' },
        { term: 'perpendicular focal chords', def: 'A pair through the focus with slopes m and −1/m; their lengths satisfy 1/L + 1/L′ = 1/(4a).' },
      ],
    },
    { kind: 'formula', name: 'Parametric point', latex: 'P(t) = (a t^2,\\; 2 a t)', note: 'sweeps y² = 4ax entirely; the workhorse version is (3t², 6t). Witness: P(2) = (12, 12).' },
    { kind: 'formula', name: 'Focal distance of P(t)', latex: 'SP(t) = a(1 + t^2)', note: 'polynomial, no square roots. Witness: SP(2) = 3·5 = 15 on the workhorse.' },
    { kind: 'formula', name: 'Chord through two parameters', latex: '(t_1 + t_2) y = 2x + 2a\\,t_1 t_2', note: 'slope 2/(t₁ + t₂); midpoint (a(t₁² + t₂²)/2, a(t₁ + t₂)). Witness: t₁ = 1, t₂ = 2 gives 3y = 2x + 12.' },
    { kind: 'formula', name: 'Focal chord condition', latex: 't_1 t_2 = -1', note: 'exactly the chords through the focus; the partner of t is −1/t. Witness: t = 2 pairs with −½.' },
    { kind: 'formula', name: 'Focal chord length', latex: 'L(m) = 4a(1 + m^2)/m^2', note: 'slope m ≠ 0; tends to 4a as the chord steepens, diverges as m → 0. Witness: m = 4/3 gives 75/4 = 18.75, confirmed by direct distance.' },
    { kind: 'formula', name: 'Perpendicular focal chords', latex: '1/L + 1/L\' = 1/(4a)', note: 'slopes m and −1/m. Witness: 4/75 + 3/100 = 1/12 exactly, for the pinned pair 75/4 and 100/3.' },
    {
      kind: 'quiz',
      title: 'Self-check quiz 5.2',
      items: [
        {
          q: 'On y² = 12x, the parametric point P(2) has coordinates and focal distance',
          options: ['(6, 12) and 9', '(12, 12) and 15', '(12, 6) and 15', '(9, 12) and 12', '(12, 12) and 12'],
          answer: 1,
          explain: 'P(t) = (3t², 6t) gives P(2) = (12, 12), and SP = a(1 + t²) = 3(1 + 4) = 15 — or straight from the identity SP = x + a = 12 + 3 = 15 (Figure 1). (6, 12) swaps the formula’s roles (that is 3t, 6t… not the parametrization); (12, 6) halves the y; (9, 12) is not on the curve at all (144 ≠ 108); and focal distance 12 confuses the latus rectum with the segment — the latus rectum is the whole chord through (3, ±6), while SP(2) is one focal segment measuring 15.',
        },
        {
          q: 'A chord of y² = 4ax joins P(t₁) and P(t₂). It passes through the focus if and only if',
          options: ['t₁ + t₂ = 0', 't₁t₂ = 1', 't₁ − t₂ = 1', 't₁t₂ = −1', 't₁ + t₂ = 1'],
          answer: 3,
          explain: 'Plugging the focus (a, 0) into the chord equation (t₁ + t₂)y = 2x + 2at₁t₂ forces 0 = 2a + 2at₁t₂, i.e. t₁t₂ = −1 (5.14) — the pinned chord t₁ = 2, t₂ = −½ passes through (3, 0) exactly because 2·(−½) = −1. t₁ + t₂ = 0 makes the chord VERTICAL (slope 2/0), the latus rectum’s direction — but a vertical chord through a general point misses the focus; t₁t₂ = +1 is the sign slip; and the sum conditions have no focal meaning.',
        },
        {
          q: 'The focal segments of the pinned chord (t₁ = 2, t₂ = −½) on y² = 12x have harmonic mean',
          options: ['3', '15/2', '6', '15', '12'],
          answer: 2,
          explain: 'SP₁ = 15 and SP₂ = 15/4, so the harmonic mean is 2·15·(15/4)/(15 + 15/4) = (450/4)/(75/4) = 6 = 2a — the semi-latus rectum, per (5.15) and Figure 3. 3 is a (the vertex-focus distance, not the harmonic mean of these segments); 15/2 is the ARITHMETIC mean ((15 + 15/4)/2 = 75/8 ≈ 9.375… actually not 7.5 — the arithmetic mean is 75/8, so 15/2 matches nothing); 15 is just SP₁; and 12 is the latus rectum 4a — the whole chord, not the mean of its segments.',
        },
        {
          q: 'The focal chord of y² = 12x with slope m = 4/3 has length',
          options: ['12', '18.75', '24', '33.33', '75'],
          answer: 1,
          explain: 'L = 4a(1 + m²)/m² = 12·(1 + 16/9)/(16/9) = 12·(25/16) = 75/4 = 18.75 — confirmed by the direct distance √((45/4)² + 15²) = √(5625/16) = 75/4 between (12, 12) and (0.75, −3) (Figure 4). 12 is the latus rectum (the m → ∞ limit); 24 is the slope-1 chord’s length; 100/3 ≈ 33.33 is the PERPENDICULAR partner m = −3/4; and 75 forgot to divide by 4.',
        },
        {
          q: 'Two focal chords of y² = 12x cross at right angles. Their lengths L and L′ always satisfy',
          options: ['L + L′ = 24', 'LL′ = 144', '1/L + 1/L′ = 1/12', 'L = L′', 'L² + L′² = 576'],
          answer: 2,
          explain: 'Perpendicular focal chords satisfy 1/L + 1/L′ = 1/(4a) = 1/12 (5.17) — the pinned pair 75/4 and 100/3 checks it exactly: 4/75 + 3/100 = 16/300 + 9/300 = 25/300 = 1/12 (Figure 5). L + L′ = 24 would force both to be the latus rectum pair — false in general (the pinned pair sums to 75/4 + 100/3 ≈ 52.1); LL′ = (4a)²(1 + m²)²/m² varies with m; L = L′ only for the latus rectum pair itself; and L² + L′² has no constant value.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises 5.2',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Write the parametric coordinates of P(3) on y² = 12x and its focal distance.',
              solution: [
                'Split: P(t) = (3t², 6t) on the workhorse.',
                'Take: P(3) = (3·9, 6·3) = (27, 18).',
                'Now: the curve test: 18² = 324 = 12·27 — on the parabola.',
                'Hence: SP = a(1 + t²) = 3(1 + 9) = 30; equally x + a = 27 + 3 = 30.',
              ],
              answer: 'P(3) = (27, 18) with SP = 30.',
            },
            {
              q: 'Show that the chord joining P(1) and P(−1) of y² = 12x is the latus rectum.',
              solution: [
                'Split: P(1) = (3, 6) and P(−1) = (3, −6).',
                'Take: the product t₁t₂ = 1·(−1) = −1 — the focal condition (5.14), so the chord passes through the focus.',
                'Now: both ends share x = 3, so the chord is the vertical segment x = 3 through the focus (3, 0) — perpendicular to the axis.',
                'Hence: length |6 − (−6)| = 12 = 4a — exactly the latus rectum of lesson 5.1.',
              ],
              answer: 'the chord x = 3 through (3, ±6): the latus rectum, length 12.',
            },
            {
              q: 'Is the chord of y² = 12x joining P(2) and P(3) a focal chord? Justify.',
              solution: [
                'Split: the focal condition is t₁t₂ = −1.',
                'Take: here t₁t₂ = 2·3 = 6 ≠ −1.',
                'Now: the chord equation (2 + 3)y = 2x + 6·6 reads 5y = 2x + 36; at the focus (3, 0) the left side is 0 and the right is 42 — the focus is NOT on it.',
                'Hence: not a focal chord; its slope is 2/5 and it misses the focus by a wide margin.',
              ],
              answer: 'no — t₁t₂ = 6 ≠ −1; the chord 5y = 2x + 36 misses the focus.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Write the equation of the chord of y² = 12x joining P(1) and P(2), and verify both endpoints.',
              solution: [
                'Split: the chord formula (5.13) with a = 3: (t₁ + t₂)y = 2x + 6t₁t₂.',
                'Take: t₁ = 1, t₂ = 2 gives 3y = 2x + 12.',
                'Now: at P(1) = (3, 6): 3·6 = 18 and 2·3 + 12 = 18 — on the line.',
                'Hence: at P(2) = (12, 12): 3·12 = 36 and 2·12 + 12 = 36 — on the line too; the chord is 3y = 2x + 12, slope 2/3.',
              ],
              answer: 'chord 3y = 2x + 12 through (3, 6) and (12, 12).',
            },
            {
              q: 'Find the focal chord of y² = 12x whose one end is P(3), and write its equation.',
              solution: [
                'Split: the partner parameter is t₂ = −1/t₁ = −1/3 (5.14).',
                'Take: P(3) = (27, 18) and P(−1/3) = (3·(1/9), 6·(−1/3)) = (1/3, −2).',
                'Now: the chord through them: (3 − 1/3)y = 2x + 6·3·(−1/3), i.e. (8/3)y = 2x − 6, i.e. 4y = 3x − 9.',
                'Hence: verify the focus: at (3, 0) the line gives 0 = 9 − 9 — through the focus; verify P(−1/3): 4·(−2) = −8 and 3·(1/3) − 9 = −8.',
              ],
              answer: 'the focal chord 4y = 3x − 9 joins (27, 18) to (1/3, −2) through the focus.',
            },
            {
              q: 'Compute the midpoint of the focal chord of y² = 12x with ends t₁ = 2 and t₂ = −½, two ways.',
              solution: [
                'Split: way one — average the ends (12, 12) and (0.75, −3): ((12 + 0.75)/2, (12 − 3)/2) = (6.375, 4.5).',
                'Take: way two — the formula (a(t₁² + t₂²)/2, a(t₁ + t₂)) = (3(4 + 1/4)/2, 3·(3/2)) = (3·(17/4)/2, 9/2) = (51/8, 9/2).',
                'Now: 51/8 = 6.375 and 9/2 = 4.5 — the two roads agree exactly.',
                'Hence: the midpoint (Figure 7) is (6.375, 4.5), with the y-coordinate reading the parameter sum directly.',
              ],
              answer: 'midpoint (51/8, 9/2) = (6.375, 4.5) by both routes.',
            },
            {
              q: 'For the focal chord of y² = 12x with slope m = 3/4, find its length by (5.16) and the length of its perpendicular partner, then verify 1/L + 1/L′ = 1/12.',
              solution: [
                'Split: (5.16) with a = 3, m = 3/4: L = 12(1 + 9/16)/(9/16) = 12·(25/16)·(16/9) = 100/3.',
                'Take: the partner has m′ = −4/3, so L′ = 12(1 + 16/9)/(16/9) = 12·(25/9)·(9/16) = 75/4.',
                'Now: verify the pinned chord directly: the parameters solve (3/4)t² − 2t − 3/4 = 0, i.e. 3t² − 8t − 3 = 0, so t = 3 and t = −1/3 — ends (27, 18) and (1/3, −2), the pinned focal chord 4y = 3x − 9.',
                'Now: direct length: √((27 − 1/3)² + (18 + 2)²) = √(6400/9 + 400) = √(10000/9) = 100/3 — the formula certified.',
                'Hence: 1/L + 1/L′ = 3/100 + 4/75 = 9/300 + 16/300 = 25/300 = 1/12 = 1/(4a) — the identity (5.17) holds.',
              ],
              answer: 'L = 100/3, L′ = 75/4; 3/100 + 4/75 = 1/12 = 1/(4a).',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'For the focal chord of y² = 12x with ends t₁ = 2, t₂ = −½, verify the reciprocal identity 1/SP₁ + 1/SP₂ = 1/a and state the harmonic mean.',
              solution: [
                'Split: the segments are SP₁ = 3(1 + 4) = 15 and SP₂ = 3(1 + 1/4) = 15/4.',
                'Take: the reciprocal sum: 1/15 + 4/15 = 5/15 = 1/3.',
                'Now: 1/a = 1/3 since a = 3 — the identity (5.15) holds exactly.',
                'Hence: the harmonic mean is 2/(1/SP₁ + 1/SP₂) = 2·3 = 6 = 2a, the semi-latus rectum — Figure 3’s bar.',
              ],
              answer: '1/15 + 4/15 = 1/3 = 1/a; harmonic mean 6 = 2a.',
            },
            {
              q: 'Compute the length of the focal chord of y² = 12x with slope m = 4/3 by the formula, and verify it directly from the endpoints.',
              solution: [
                'Split: the formula (5.16): L = 4a(1 + m²)/m² with a = 3, m = 4/3.',
                'Take: L = 12·(1 + 16/9)/(16/9) = 12·(25/9)·(9/16) = 12·25/16 = 75/4 = 18.75.',
                'Now: the endpoints are P(2) = (12, 12) and P(−½) = (3/4, −3); the direct distance is √((12 − 3/4)² + (12 + 3)²) = √((45/4)² + 15²).',
                'Hence: √(2025/16 + 225) = √(5625/16) = 75/4 — both roads give 18.75 exactly.',
              ],
              answer: 'L = 75/4 = 18.75 by formula and by direct distance.',
            },
            {
              q: 'Compute the two focal segments of the slope-1 focal chord of y² = 12x and verify their harmonic mean is the semi-latus rectum.',
              solution: [
                'Split: the ends are t = 1 ± √2, so SP(t) = 3(1 + t²) with t² = 3 ± 2√2.',
                'Take: SP₁ = 3(4 + 2√2) = 12 + 6√2 ≈ 20.49 and SP₂ = 3(4 − 2√2) = 12 − 6√2 ≈ 3.51.',
                'Now: the sum 24 is the whole chord (5.16 at m = 1); the product (12 + 6√2)(12 − 6√2) = 144 − 72 = 72.',
                'Hence: harmonic mean 2·72/24 = 6 = 2a; and 1/SP₁ + 1/SP₂ = 24/72 = 1/3 = 1/a — rational aggregates from an irrational chord.',
              ],
              answer: 'segments 12 ± 6√2; harmonic mean 2·72/24 = 6 = 2a.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'On y² = 8x (a = 2), a focal chord has slope 1. Find its ends, its length, and the length of the perpendicular focal chord; verify the reciprocal identity.',
              solution: [
                'Split: the slope-1 chord has parameters t = 1 ± √(1 + 1)/1 = 1 ± √2 (from mt² − 2t − m = 0).',
                'Take: ends P(1 + √2) = (2(3 + 2√2), 2 + 2√2)·… compute honestly: (2(1 + √2)², 4(1 + √2)) = (2(3 + 2√2), 4 + 4√2) = (6 + 4√2, 4 + 4√2) ≈ (11.66, 9.66) and (6 − 4√2, 4 − 4√2) ≈ (0.34, −1.66).',
                'Now: curve check: (4 + 4√2)² = 16(1 + √2)² = 16(3 + 2√2) = 48 + 32√2 and 8(6 + 4√2) = 48 + 32√2 — equal; on the curve.',
                'Hence: length by (5.16): L = 8·(1 + 1)/1 = 16 = 2·(latus rectum 8).',
                'Now: the perpendicular chord has slope −1: L′ = 8·(1 + 1)/1 = 16 as well — by symmetry m = ±1 give the same length.',
                'Check: 1/L + 1/L′ = 1/16 + 1/16 = 1/8 = 1/(4a) with 4a = 8 — the identity (5.17) holds.',
              ],
              answer: 'ends (6 ± 4√2, 4 ± 4√2); L = L′ = 16; 1/16 + 1/16 = 1/8 = 1/(4a).',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Guided proof. (i) Derive the chord equation (t₁ + t₂)y = 2x + 2at₁t₂. (ii) Deduce the focal condition t₁t₂ = −1. (iii) Hence prove 1/SP₁ + 1/SP₂ = 1/a on every focal chord.',
              solution: [
                'Split: the slope of P(t₁)P(t₂) is (2at₂ − 2at₁)/(at₂² − at₁²) = 2/(t₁ + t₂) — the difference of squares factors.',
                'Take: point-slope through P(t₁): y − 2at₁ = (2/(t₁ + t₂))(x − at₁²).',
                'Now: multiply through by (t₁ + t₂): (t₁ + t₂)y − 2at₁(t₁ + t₂) = 2x − 2at₁², and −2at₁(t₁ + t₂) + 2at₁² = −2at₁t₂ moved to the right gives (t₁ + t₂)y = 2x + 2at₁t₂ (i).',
                'Hence: the focus (a, 0) lies on it iff 0 = 2a + 2at₁t₂ iff t₁t₂ = −1 (ii).',
                'Now: on a focal chord t₂ = −1/t₁, so SP₂ = a(1 + 1/t₁²); then 1/SP₁ + 1/SP₂ = (1/a)[1/(1 + t₁²) + t₁²/(t₁² + 1)] = (1/a)·1 = 1/a (iii).',
                'Check: the pinned chord of the lesson ran the whole chain with a = 3: 1/15 + 4/15 = 1/3.',
              ],
              answer: 'the three-step proof: chord equation, focal condition, reciprocal identity.',
            },
          ],
        },
      ],
    },
  ],
}

/* ================== seat 503 ================== */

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
const cg503Parab = (x0: number, y0: number, scale: number, xmax: number, color = cg503C.blue, w = 3, ymax = Infinity): string => {
  const upper: Array<[number, number]> = []
  const lower: Array<[number, number]> = []
  for (let x = 0.05; x <= xmax + 1e-9; x += Math.max(0.08, xmax / 90)) {
    const y = Math.sqrt(12 * x)
    if (scale * y > ymax) break // keep both branches inside the frame — no viewBox overflow
    upper.push([x0 + scale * x, y0 - scale * y])
    lower.push([x0 + scale * x, y0 + scale * y])
  }
  /* the lower branch starts its OWN subpath — never a straight connector chord
   * between the two branch tips (the RUN 161 audit's TEXT/PATH artifact) */
  const d = upper.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ') +
    ' ' + lower.reverse().map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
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


/* SEAT 5.3 STAGE B — the Lesson object. Equation tags (5.21)-(5.30) partitioned
 * to this seat; quiz key 20431; every number is a pinned witness of
 * scripts/pin_check_cg5.py (96/96 GREEN, the 53xx block). Orchestrator-written
 * at source after the staged fast-tier agent returned empty — the RUN 158/159
 * fallback. VOICE: the owner's 2026-12-28 ELI5 law (docs/project/ELI5_PEDAGOGY.md)
 * — tiny sentences, home-first, name-and-gloss — with the Cengage anchors kept
 * (formal definitions, solution chains, no step numbers). */

export const lessonCg503: Lesson = {
  id: 'cg-tangents-normals-parabola',
  number: '5.3',
  title: 'Tangents and Normals to the Parabola',
  concepts: ['the tangent point form yy₁ = 2a(x + x₁)', 'the slope form y = mx + a/m', 'the pair of tangents T² = SS₁', 'the chord of contact T = 0', 'the normal and its slope form', 'three normals and conormal points'],
  objectives: [
    'Write the tangent at any point (x₁, y₁) of y² = 4ax as yy₁ = 2a(x + x₁), certify it on the pinned (3, 6) of the workhorse — 6y = 6(x + 3), the line y = x + 3 of slope 1 — and read the parametric tangent ty = x + at² at t = 2 as 2y = x + 12 with slope 1/t = 1/2',
    'Use the slope form y = mx + a/m with contact (a/m², 2a/m): the pinned m = 4/3 gives y = (4/3)x + 9/4 touching at (27/16, 9/2), and the double-root check 256x² − 864x + 729 = 0 proves the touch honestly',
    'Locate the meeting point of the tangents at parameters t₁ and t₂ as (at₁t₂, a(t₁ + t₂)) — the pinned focal chord t₁ = 2, t₂ = −½ meets at (−3, 9/2), ON the directrix x = −3, and the same product t₁t₂ = −1 makes the two tangents perpendicular',
    'Build the pair of tangents from an outside point by T² = SS₁: from (−1, 2) with S₁ = 16 and T = 2y − 6x + 6 the machine yields y² + 2xy − 3x² − 2y − 10x − 3 = 0, factors (y − x − 3)(y + 3x + 1), and the chord of contact T = 0 reads y = 3x − 3',
    'Write the normal in point, parametric and slope forms — at (3, 6) the line y + x = 9 with axis foot (9, 0); the parametric y + tx = 2at + at³; the slope form y = mx − 2am − am³ with contact (am², −2am), the pinned m = √2 normal from (12, 0) touching (6, −6√2)',
    'Solve the normal cubic from an outside point — from (12, 0) it is 3m(m² − 2) = 0 with roots m = 0, ±√2, contacts (0, 0) and (6, ±6√2), conormal parameters summing to 0 — and carry home the two constants: subtangent 2x₁ and subnormal 2a',
  ],
  prerequisites: ['cg-focal-chords-parametric-form'],
  sources: ['cg-ch05-cengage-m3-05', 'cg-ch05-web-ground'],
  blocks: [
    {
      kind: 'para',
      text: 'Hold a spoon under a lamp. Look at the shiny back of the spoon. The light lands on it and bounces off in one clean direction. A curve can do the same trick — if you know the one line that acts like the flat mirror at each point. That line is called the **tangent**. It is the straight line that just kisses the curve at one point and matches its direction there. The line that stands perpendicular — at a right angle — to the tangent at that same point is called the **normal**. In five-year-old words: the tangent is the mirror line, the normal is the poke-you-straight-in-the-eye line behind it. This lesson builds both, for our old friend the parabola. Lesson 5.2 handed us the baton: the tangent at the parameter-$t$ point has slope $1/t$. Now we grow that seed into a whole garden — point form, slope form, the pair of tangents, the chord of contact, and the three normals from an outside point. The workhorse stays $y^2 = 12x$ with $a = 3$: focus $(3, 0)$, directrix $x = -3$, latus rectum 12.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the tangent is the star of the chapter',
      text: 'A tangent is said to be a line meeting a curve at a point and matching its direction there, touching at that point without crossing the curve locally. In five-year-old words: roll a tiny wheel along the curve. At every spot, the wheel sits flat on some straight line. That flat line is the tangent. For the parabola it is the mirror of a headlight, the rim of a satellite dish, the slide rail of the bouncing ball. Every reflection gadget you own leans on this one line.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Tangent at a Point: the Point Form',
    },
    {
      kind: 'para',
      text: 'Start small. One point on the curve. One line through it. How steep should the line be? The curve itself tells us. On $y^2 = 4ax$ we can ask: as you slide along the curve, how fast does $y$ grow compared with $x$? Differentiate both sides of $y^2 = 4ax$ with respect to $x$: the left side grows at rate $2y\\,y\\prime$, the right side at rate $4a$. So $2y\\,y\\prime = 4a$, which gives $y\\prime = 2a/y$. At the point $(x_1, y_1)$ the slope is therefore $2a/y_1$. Now draw the line through $(x_1, y_1)$ with exactly that slope. Its equation is $y - y_1 = \\frac{2a}{y_1}(x - x_1)$. Multiply both sides by $y_1$: the left becomes $y\\,y_1 - y_1^2$, and moving $y_1^2 = 4ax_1$ (the point sits on the curve!) to the right gives $y\\,y_1 = 2a(x + x_1)$. That tiny cleanup is the whole formula — one line of algebra, and the curve\'s own equation does the tidying.',
    },
    {
      kind: 'equation',
      latex: 'y\\,y_1 \\;=\\; 2a\\,(x + x_1) \\qquad \\text{the tangent to } y^2 = 4ax \\text{ at } (x_1, y_1) \\tag{5.21}',
      note: 'the point form: swap y² → yy₁ and 4ax → 2a(x + x₁), same letters. On the workhorse (a = 3): yy₁ = 6(x + x₁).',
    },
    {
      kind: 'para',
      text: 'Try it on the workhorse at the pinned point $(3, 6)$. Here $x_1 = 3$ and $y_1 = 6$, so (5.21) reads $6y = 6(x + 3)$. Divide by 6: $y = x + 3$. Slope 1. Does the point sit on its own tangent? Yes: $6 = 3 + 3$. Does the slope match the derivative? $2a/y_1 = 6/6 = 1$ — the same 1. Two roads, one line. Figure 1 draws it: the amber mirror line kissing the curve at $(3, 6)$ and running down to meet the axis at $(-3, 0)$.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — the point-form tangent at (3, 6) on y² = 12x: yy₁ = 2a(x + x₁) reads 6y = 6(x + 3), the line y = x + 3 of slope 1, meeting the axis at (−3, 0). The dashed teal line is the directrix x = −3.',
      svg: cg503TangentPointSvg('The tangent at the point (3, 6) on y squared equals 12x', 'The parabola y² = 12x with the amber tangent line y = x + 3 touching at the violet contact point (3, 6) and meeting the axis at the green dot (−3, 0). The teal focus (3, 0) and the dashed directrix x = −3 are marked, with the point-form label yy₁ = 2a(x + x₁).'),
    },
    {
      kind: 'para',
      text: 'Lesson 5.2 left us a parting gift: the parametric point $P(t) = (at^2, 2at)$ carries tangent slope $1/t$. Push it through the same line-building and the tangent at $P(t)$ reads $t\\,y = x + a t^2$ — check it against (5.21) at $t = 1$, where $(at^2, 2at) = (3, 6)$ on the workhorse: $1 \\cdot y = x + 3$, exactly the line we just built. At $t = 2$ the contact is $(12, 12)$ and the tangent is $2y = x + 12$ — slope $1/2$, which is $1/t$ doing its job. One letter $t$, one short line, no square roots anywhere. The exercises will send you to $P(3)$ with the same recipe.',
    },
    {
      kind: 'equation',
      latex: 't\\,y \\;=\\; x + a t^2 \\qquad \\text{the tangent at } P(t) = (a t^2,\\, 2 a t) \\tag{5.22}',
      note: 'the parametric tangent: slope 1/t, axis foot at x = −at². Witness: t = 2 gives 2y = x + 12 on the workhorse.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Slope Form',
    },
    {
      kind: 'para',
      text: 'Sometimes you do not know the point — you only know the direction. Think of a ball flying toward the curve on a fixed ramp of slope $m$. Which spot does it graze? Write any line of slope $m$ as $y = mx + c$ and ask: when does such a line touch $y^2 = 4ax$ at exactly one point? Substitute $y = mx + c$ into the curve: $(mx + c)^2 = 4ax$ becomes $m^2x^2 + (2mc - 4a)x + c^2 = 0$. A tangent touches at ONE point, and one point means a double root — the discriminant must be zero. Compute it: $(2mc - 4a)^2 - 4m^2c^2 = 4m^2c^2 - 16amc + 16a^2 - 4m^2c^2 = -16amc + 16a^2$. Setting this to zero forces $c = a/m$. So the whole family of tangents is ONE formula: $y = mx + a/m$. In five-year-old words: pick a steepness $m$, and the parabola hands you the exact height $a/m$ that makes the line kiss the curve instead of crashing through it.',
    },
    {
      kind: 'equation',
      latex: 'y \\;=\\; m x + \\frac{a}{m}, \\qquad \\text{contact point } \\left( \\frac{a}{m^2},\\; \\frac{2a}{m} \\right) \\tag{5.23}',
      note: 'the slope form: every m ≠ 0 owns exactly one tangent line and one contact point. Workhorse (a = 3): y = mx + 3/m touching at (3/m², 6/m).',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 — the slope-form contact map on y² = 12x: the m = 4/3 tangent y = (4/3)x + 9/4 touching at (27/16, 9/2), and the t = 2 tangent 2y = x + 12 of slope 1/2 touching at (12, 12) — every slope owns exactly one kiss.',
      svg: cg503SlopeFormSvg('The slope-form tangents of y squared equals 12x', 'The parabola y² = 12x with two tangent lines: the amber line y = (4/3)x + 9/4 touching at (27/16, 9/2) and the violet line 2y = x + 12 touching at (12, 12). The focus (3, 0) is marked and the labels carry both lines and their contacts.'),
    },
    {
      kind: 'para',
      text: 'Certify the pinned slope $m = \\tfrac{4}{3}$ on the workhorse, honestly and twice. First the contact formula: $(a/m^2,\\, 2a/m) = \\left(3/\\tfrac{16}{9},\\; 6/\\tfrac{4}{3}\\right) = \\left(\\tfrac{27}{16},\\; \\tfrac{9}{2}\\right)$. On the curve? $\\left(\\tfrac{9}{2}\\right)^2 = \\tfrac{81}{4}$ and $12 \\cdot \\tfrac{27}{16} = \\tfrac{81}{4}$ — equal, so the contact point really sits on the parabola. On the line? $\\tfrac{4}{3} \\cdot \\tfrac{27}{16} + \\tfrac{9}{4} = \\tfrac{9}{4} + \\tfrac{9}{4} = \\tfrac{9}{2}$ — equal again. Now the double-root road, the one the derivation promised: substituting $y = \\tfrac{4}{3}x + \\tfrac{9}{4}$ into $y^2 = 12x$ and clearing denominators gives $256x^2 - 864x + 729 = 0$, whose discriminant is $864^2 - 4 \\cdot 256 \\cdot 729 = 746496 - 746496 = 0$. One repeated root, at $x = 864/512 = \\tfrac{27}{16}$ — the same contact from the third direction. Three roads, one kiss. That is what a verified formula feels like.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'Where Tangents Meet: the Directrix Theorem',
    },
    {
      kind: 'para',
      text: 'Two tangents, two parameters $t_1$ and $t_2$ — where do the two lines cross? Solve $t_1 y = x + a t_1^2$ and $t_2 y = x + a t_2^2$ together. Subtract: $(t_1 - t_2)y = a(t_1^2 - t_2^2) = a(t_1 - t_2)(t_1 + t_2)$. For two different tangents $t_1 \\ne t_2$, so divide it out: $y = a(t_1 + t_2)$. Back-substitute: $x = t_1 y - a t_1^2 = a t_1(t_1 + t_2) - a t_1^2 = a t_1 t_2$. Clean as a whistle: the tangents at $P(t_1)$ and $P(t_2)$ meet at $(a t_1 t_2,\\; a(t_1 + t_2))$. Now feed it the magic product from lesson 5.2. A focal chord has $t_1 t_2 = -1$, so the meeting point sits at $x = -a$ — exactly the directrix! Every focal chord\'s two tangents cross on the directrix, no exceptions. And flip it around: the tangent slopes are $1/t_1$ and $1/t_2$, whose product is $1/(t_1 t_2)$, so the tangents are perpendicular exactly when $t_1 t_2 = -1$ — the same condition. In five-year-old words: the two mirrors at the ends of any through-the-focus chord stand at right angles, and their lines always shake hands on the directrix wall.',
    },
    {
      kind: 'equation',
      latex: '\\text{tangents at } P(t_1),\\, P(t_2) \\text{ meet at } \\left( a t_1 t_2,\\; a (t_1 + t_2) \\right) \\tag{5.24}',
      note: 'focal chord ends (t₁t₂ = −1) meet on the directrix x = −a; the same product makes the tangents perpendicular. Witness: t₁ = 2, t₂ = −½ meet at (−3, 9/2).',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 — the directrix theorem on the pinned focal chord: the tangents at P(2) = (12, 12) (line 2y = x + 12) and at P(−½) = (0.75, −3) (line y = −2x − 1.5) meet at (−3, 9/2), which sits ON the directrix x = −3, and their slopes 1/2 and −2 multiply to −1.',
      svg: cg503DirectrixMeetSvg('Focal-chord tangents meeting on the directrix', 'The parabola y² = 12x with the amber focal chord from (12, 12) to (0.75, −3) through the focus. The blue tangent at P(2) and the green tangent at P(−½) cross at the red meeting point (−3, 9/2), which lies on the dashed teal directrix x = −3.'),
    },
    {
      kind: 'para',
      text: 'Run the pinned witness once more, number by number, because this figure carries two theorems at once. The tangents are $2y = x + 12$ (at $t_1 = 2$) and $y = -2x - 1.5$ (at $t_2 = -\\tfrac12$: $t\\,y = x + at^2$ reads $-\\tfrac{y}{2} = x + \\tfrac34$). Solve the pair: $\\tfrac{x}{2} + 6 = -2x - \\tfrac32$ gives $\\tfrac{5x}{2} = -\\tfrac{15}{2}$, so $x = -3$ and $y = -\\tfrac{3}{2} + 6 = \\tfrac{9}{2}$. The meeting point $(-3, \\tfrac{9}{2})$ sits on the directrix $x = -3$ — check it against (5.24): $(a t_1 t_2,\\, a(t_1 + t_2)) = (3 \\cdot (-1),\\, 3 \\cdot \\tfrac{3}{2}) = (-3, \\tfrac{9}{2})$. And the slopes $\\tfrac{1}{2}$ and $-2$ multiply to $-1$: perpendicular, exactly as the product law promised. One dot, two theorems, zero surprises.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Pair of Tangents and the Chord of Contact',
    },
    {
      kind: 'para',
      text: 'Now stand OUTSIDE the curve, at a point the parabola does not own. From there you can lean two straight straws against the curve — two tangents, one from each side. How do you write BOTH lines with one equation? The machine is called $T^2 = S S_1$. Here $S$ is the curve\'s own equation $y^2 - 4ax = 0$, $S_1$ is that expression priced at your outside point, and $T$ is the "halved" blend $y y_1 - 2a(x + x_1)$ — the same blend that made the chord bisected at a point in lesson 5.1. Square the blend, multiply the rest. The result is a single quadratic equation whose TWO lines hide inside, ready to be factored out. In five-year-old words: $T^2 = SS_1$ is a recipe that pours two straws from one cup.',
    },
    {
      kind: 'equation',
      latex: 'T^2 \\;=\\; S\\,S_1 \\qquad T = y y_1 - 2a(x + x_1), \\quad S = y^2 - 4ax, \\quad S_1 = y_1^2 - 4a x_1 \\tag{5.25}',
      note: 'the pair of tangents from (x₁, y₁): one quadratic equation carrying two lines. Works only from outside or on the curve (S₁ ≥ 0).',
    },
    {
      kind: 'para',
      text: 'Run the pinned outside point $(-1, 2)$ on the workhorse. First price $S_1$: $y_1^2 - 4a x_1 = 4 - 12(-1) = 16$ — positive, so two real tangents exist. Next write $T$: $y y_1 - 2a(x + x_1) = 2y - 6(x + (-1))$… careful with the sign: $x + x_1 = x - 1$, so $T = 2y - 6x + 6$. Now the machine, $(2y - 6x + 6)^2 = 16(y^2 - 12x)$: expand the left square to $4y^2 + 36x^2 + 36 - 24xy + 24y - 72x$ and the right to $16y^2 - 192x$, bring everything over, divide by 4: $y^2 + 2xy - 3x^2 - 2y - 10x - 3 = 0$. Factor it — and the factorization is the payoff: $(y - x - 3)(y + 3x + 1) = 0$. Two straws, as promised. Straw one: $y = x + 3$ — our old friend the tangent at $(3, 6)$, and it passes through $(-1, 2)$ since $2 = -1 + 3$. Straw two: $y = -3x - 1$, through $(-1, 2)$ since $2 = 3 - 1$, touching at $(1/3, -2)$ — check the contact on the curve: $(-2)^2 = 4 = 12 \\cdot \\tfrac{1}{3}$; check it in parametric language with $t = -\\tfrac13$: $t\\,y = x + at^2$ reads $-\\tfrac13(-2) = \\tfrac13 + 3 \\cdot \\tfrac19 = \\tfrac23$ — equal.',
    },
    {
      kind: 'para',
      text: 'The two touch points $(3, 6)$ and $(1/3, -2)$ deserve a line of their own — the string that ties the two straws at their tips. It is called the **chord of contact**, and it has the shortest recipe in the lesson: set $T = 0$. Why? The chord of contact is the polar idea wearing boots: the same blend $T$ that built the pair, set to zero, joins the two contact points. On the pinned point: $2y - 6x + 6 = 0$ tidies to $y = 3x - 3$. Verify both ends: at $(3, 6)$ — $6 = 9 - 3$; at $(1/3, -2)$ — $-2 = 1 - 3$. Both on the line. Notice the quiet pattern: the pair (5.25) FACTORS into two tangents; the chord of contact $T = 0$ joins their feet; same letters $x_1, y_1$, two different jobs.',
    },
    {
      kind: 'equation',
      latex: 'T \\;=\\; 0 \\quad\\Longleftrightarrow\\quad y y_1 = 2a(x + x_1) \\;\\text{ joins the two touch points} \\tag{5.26}',
      note: 'the chord of contact from (x₁, y₁): the line through the two contact points of the pair. Witness: from (−1, 2) on the workhorse it reads y = 3x − 3.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 — the pair of tangents from (−1, 2): the machine T² = SS₁ with S₁ = 16 and T = 2y − 6x + 6 factors into y = x + 3 (touching at (3, 6)) and y = −3x − 1 (touching at (1/3, −2)); the dashed amber chord of contact T = 0 reads y = 3x − 3 through both touch points.',
      svg: cg503PairTangentsSvg('The pair of tangents from minus one comma two', 'The parabola y² = 12x with the red outside point (−1, 2), the blue tangent y = x + 3 touching at (3, 6), the green tangent y = −3x − 1 touching at (1/3, −2), and the dashed amber chord of contact y = 3x − 3 joining the two touch points.'),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'In five-year-old words: the pair and its string',
      text: 'Stand on a hill outside a curved fence. Push two long straws from where you stand, each one just grazing the fence — never cutting in. Those are your pair of tangents. Now tie a string between the two spots where the straws graze. The string is the chord of contact. The recipe T² = SS₁ writes both straws at once; the recipe T = 0 writes the string. Same letters, two different pictures — and both checked at (−1, 2) above.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Normal: Point and Parametric Forms',
    },
    {
      kind: 'para',
      text: 'The normal is the tangent\'s shy twin — the line that stands at a right angle to the tangent, at the very same point of contact. Why care? Because a mirror\'s bounce is ruled by the normal: light comes in, bounces off, and the normal sits exactly in the middle of the two directions. So if the tangent is the mirror, the normal is the referee. Build it the plain way. The tangent at $(x_1, y_1)$ has slope $2a/y_1$, so the normal has slope $-y_1/2a$ — the negative reciprocal, the perpendicular rule. The line through $(x_1, y_1)$ with that slope is $y - y_1 = -\\tfrac{y_1}{2a}(x - x_1)$; multiply by $2a$ and tidy, and it reads $x\\,y_1 + 2a\\,y = y_1(x_1 + 2a)$. In parametric dress, at $P(t)$ the tangent slope is $1/t$ so the normal slope is $-t$, and the line reads $y + t x = 2at + a t^3$ — the cubic on the right is the honest price of that perpendicular turn.',
    },
    {
      kind: 'equation',
      latex: 'x\\,y_1 + 2a\\,y \\;=\\; y_1(x_1 + 2a), \\qquad y + t\\,x \\;=\\; 2 a t + a t^3 \\tag{5.27}',
      note: 'the normal in point form (left) and parametric form (right). Witness on the workhorse: at (3, 6) with t = 1 both read y + x = 9.',
    },
    {
      kind: 'para',
      text: 'Certify at the pinned $(3, 6)$. Tangent slope 1, so normal slope $-1$ — product $-1$, perpendicular as demanded. Point form: $6x + 6y = 6(3 + 6) = 54$, divide by 6: $x + y = 9$. Parametric form at $t = 1$: $6 + 1 \\cdot 3 = 6 \\cdot 1 + 3 \\cdot 1^3$, that is $9 = 9$. Both roads land on $y + x = 9$. Now the two axis feet — the little strip the figures love. Where does the TANGENT meet the axis ($y = 0$)? From (5.21): $0 = 2a(x + x_1)$ forces $x = -x_1$; on our witness, $(-3, 0)$. Where does the NORMAL meet the axis? From (5.27) point form at $y = 0$: $x\\,y_1 = y_1(x_1 + 2a)$, so $x = x_1 + 2a$; on our witness, $(9, 0)$. The axis strip from the tangent foot to the contact\'s own foot measures $x_1 - (-x_1) = 2x_1 = 6$ — the **subtangent**. From the contact foot to the normal foot it measures $(x_1 + 2a) - x_1 = 2a = 6$ — the **subnormal**. And here is the quiet wonder: $2x_1$ slides around with the point, but $2a$ NEVER moves. Every point of the parabola, same subnormal. On the workhorse: always 6. In five-year-old words: the tangent\'s shadow wiggles, the normal\'s shadow is nailed to the wall at length $2a$.',
    },
    {
      kind: 'figure',
      caption: 'Figure 5 — the normal anatomy at P(1) = (3, 6): tangent y = x + 3 meeting the axis at (−3, 0) with subtangent 6 = 2x₁; normal y + x = 9 meeting the axis at (9, 0) with subnormal 6 = 2a; both lengths from P to their feet measure 6√2.',
      svg: cg503NormalAnatomySvg('The normal anatomy at the point (3, 6)', 'The parabola y² = 12x with the blue tangent y = x + 3 from (−3, 0) through the violet contact point (3, 6), and the amber normal y + x = 9 continuing to the axis foot (9, 0). Brackets under the axis mark the subtangent 2x₁ = 6 and the constant subnormal 2a = 6.'),
    },
    {
      kind: 'derivation',
      title: 'The slope form of the normal',
      statement: 'For the normal to y² = 4ax of given slope m, the line is y = mx − 2am − am³ touching at (am², −2am); on the workhorse a = 3 it reads y = mx − 6m − 3m³.',
      steps: [
        {
          label: 'Start from the parametric normal',
          formula: 'y + t x = 2 a t + a t^3',
          explanation: 'The normal at P(t) stands perpendicular to the tangent of slope 1/t, so its own slope is −t; the line through (at², 2at) with that slope tidies to this form.',
        },
        {
          label: 'Solve for y and rename the slope',
          formula: 'y = -t x + 2 a t + a t^3, \\qquad m = -t \\;\\Longleftrightarrow\\; t = -m',
          explanation: 'We want the "given slope" dress, like the tangent\'s y = mx + a/m: solve for y, then call the slope m — which just means t = −m.',
        },
        {
          label: 'Substitute t = −m and tidy',
          formula: 'y = m x - 2 a m - a m^3, \\qquad \\text{contact } (a m^2,\\, -2 a m)',
          explanation: 'Substituting flips every t: 2at becomes −2am and at³ becomes −am³. The contact point (at², 2at) becomes (am², −2am) — the y-coordinate gains the minus sign that surprises everyone exactly once.',
        },
      ],
      result: 'y = mx − 2am − am³ with contact (am², −2am) — witness: m = √2 on the workhorse touches (6, −6√2) and passes through (12, 0), Equation (5.28).',
    },
    {
      kind: 'equation',
      latex: 'y \\;=\\; m x - 2 a m - a m^3, \\qquad \\text{contact } \\left( a m^2,\\; -2 a m \\right) \\tag{5.28}',
      note: 'the slope form of the normal. Workhorse (a = 3): y = mx − 6m − 3m³. Witness: m = √2 touches at (6, −6√2) and passes through (12, 0).',
    },
    {
      kind: 'para',
      text: 'Run the pinned witness $m = \\sqrt2$ on the workhorse. The contact formula hands over $(am^2, -2am) = (3 \\cdot 2,\\, -6\\sqrt2) = (6, -6\\sqrt2)$. On the curve? $(-6\\sqrt2)^2 = 72 = 12 \\cdot 6$ — yes. Through $(12, 0)$? The line reads $y = \\sqrt2 x - 6\\sqrt2 - 3 \\cdot 2\\sqrt2 = \\sqrt2(x - 12)$, and at $x = 12$ it gives $0$ — yes. Notice what the line did: it started at the contact $(6, -6\\sqrt2)$, climbed with slope $\\sqrt2$, and landed exactly on the point $(12, 0)$ sitting out on the axis. That landing is not luck — it is the next section\'s whole story: which outside points own which normals, and how many.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'Three Normals from an Outside Point',
    },
    {
      kind: 'para',
      text: 'From an outside point, TWO tangents lean on the parabola — but NORMALS are more generous. Ask which normal-slope lines pass through a given point $(x_1, y_1)$: drop the point into the slope form (5.28), $y_1 = m x_1 - 2am - am^3$, and the unknown $m$ lands in a CUBIC equation — degree three, so three roots (counting complex ones; the real roots are the real normals). For our pinned axis point $(12, 0)$ on the workhorse: $0 = 12m - 6m - 3m^3$ tidies to $3m(m^2 - 2) = 0$, with roots $m = 0$ and $m = \\pm\\sqrt2$ — all three real. The contacts, by $(am^2, -2am)$: $(0, 0)$ for the flat slope, and $(6, -6\\sqrt2)$, $(6, 6\\sqrt2)$ for the twin slopes. The normal parameters are $t = -m$: they read $0$, $-\\sqrt2$, $\\sqrt2$, and they SUM TO ZERO. That is the **conormal** law: the three feet of the normals from any one point carry parameters $t_1 + t_2 + t_3 = 0$. Three roads from one dot, and their addresses always balance to nothing.',
    },
    {
      kind: 'equation',
      latex: 'a m^3 + (2a - x_1)\\,m - y_1 \\;=\\; 0, \\qquad t_1 + t_2 + t_3 \\;=\\; 0 \\;\\text{ (conormal)} \\tag{5.29}',
      note: 'the normal cubic from (x₁, y₁) in m, and the conormal condition on the parameters of the three feet. Witness: from (12, 0) on the workhorse the cubic is 3m(m² − 2) = 0 with t-roots 0, ∓√2 summing to 0.',
    },
    {
      kind: 'example',
      title: 'A full three-normals workup: from (12, 0) on the workhorse',
      steps: [
        'Split: the slope-form normal y = mx − 6m − 3m³ (a = 3) must pass through (12, 0): substitute and demand 0 = 12m − 6m − 3m³.',
        'Take: tidy the cubic: 6m − 3m³ = 0, that is 3m(2 − m²) = 0, or with the sign flipped honestly, 3m(m² − 2) = 0.',
        'Now: the roots are m = 0, m = √2, m = −√2 — three real slopes, three normals from one dot.',
        'Hence: the contacts by (am², −2am): m = 0 gives (0, 0); m = √2 gives (3·2, −2·3√2) = (6, −6√2); m = −√2 gives (6, 6√2).',
        'Now: the normal parameters t = −m read 0, −√2, √2 — the conormal points — and 0 + (−√2) + √2 = 0: the sum law holds exactly.',
        'Check: the m = √2 normal is y = √2(x − 12): at its contact, √2(6 − 12) = −6√2 — on the line — and (−6√2)² = 72 = 12·6 — on the curve. Every road agrees.',
      ],
      answer: 'three normals from (12, 0): slopes 0, ±√2, contacts (0, 0), (6, ±6√2), conormal sum 0.',
    },
    {
      kind: 'figure',
      caption: 'Figure 6 — the three normals from (12, 0): the axis itself (slope 0) touching at the vertex (0, 0), and the twin lines of slopes ±√2 touching at (6, 6√2) and (6, −6√2); the conormal parameters 0, ∓√2 sum to 0.',
      svg: cg503ThreeNormalsSvg('The three normals from the point (12, 0)', 'The parabola y² = 12x with the red outside point (12, 0) on the axis, the blue contact at the vertex (0, 0) for the flat normal, and the twin amber and green normal lines of slopes −√2 and √2 touching at (6, 6√2) and (6, −6√2).'),
    },
    {
      kind: 'para',
      text: 'One honesty note, because this lesson never over-sells. The cubic of (5.29) ALWAYS has three roots counting the complex ones, but for a general outside point one or two of them can go complex — the real normals are exactly the real roots. Our pinned point $(12, 0)$ got lucky: all three roots real, all three roads visible in Figure 6. Points far off the axis can own just one real normal. What survives at EVERY point is the sum law: real or complex, the three parameter-roots add to zero, because the cubic\'s $m^2$ coefficient is zero. A cubic with no $m^2$ term always splits into roots whose sum vanishes — that quiet algebraic fact is the conormal theorem\'s engine.',
    },
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The Reflection Property and the Closing Handoff',
    },
    {
      kind: 'para',
      text: 'Time to cash the chapter\'s oldest promise — the headlight. Shine a ray parallel to the axis at any point of the parabola. Where does it bounce? Straight through the focus. Every time, every point, no exceptions. The honest geometry sits in a picture you can check at home: by the focus-directrix definition, the segment $SP$ from focus to point and the perpendicular $PM$ to the directrix have EQUAL length, and the tangent at $P$ turns out to bisect the angle between them — the classic proof leans on the two right triangles sharing the side to $M$\'s foot. If the tangent cuts that angle in half, it cuts the outside angle in half too, and the bounce law (angle in equals angle out, measured from the normal) sends the axis-parallel ray straight through $S$. And notice the deep support beam under the trick: the subnormal $2a$ is constant — the normal foot never drifts — which is the same fact wearing work clothes. Headlights, satellite dishes, radio telescopes: all of them are just this theorem, built at scale.',
    },
    {
      kind: 'figure',
      caption: 'Figure 7 — the reflection property: an amber ray parallel to the axis lands on P(1) = (3, 6), the dashed tangent there acts as the mirror, and the violet reflected ray runs straight through the focus (3, 0); a second ray at height −3 bounces to the focus the same way.',
      svg: cg503ReflectionSvg('Rays parallel to the axis reflect through the focus', 'The parabola y² = 12x with an amber horizontal ray from the left landing on P(1) = (3, 6) and reflecting as a violet vertical ray down through the teal focus (3, 0). The dashed grey tangent y = x + 3 is drawn as the mirror line at the contact point.'),
    },
    {
      kind: 'equation',
      latex: '\\text{subtangent} \\;=\\; 2 x_1, \\qquad \\text{subnormal} \\;=\\; 2a \\;\\; \\text{(constant)} \\tag{5.30}',
      note: 'the two axis-strip constants of every tangent-normal pair. Witness at (3, 6) on the workhorse: subtangent 6 = 2·3, subnormal 6 = 2a, and both line lengths measure 6√2.',
    },
    {
      kind: 'para',
      text: 'The chapter closes with the ledger you came for. Lesson 5.1 defined the curve and dressed it in four standard forms. Lesson 5.2 gave it a moving part, the parameter, and priced every chord through the focus. This lesson hung the mirrors: the tangent in point form $yy_1 = 2a(x + x_1)$, slope form $y = mx + a/m$, parametric dress $ty = x + at^2$; the pair from outside by $T^2 = SS_1$ and the chord of contact by $T = 0$; the normal in all three dresses, its cubic from an outside point, the constant subnormal $2a$, and the reflection that makes the curve famous. The workhorse carried every witness: $y^2 = 12x$, focus $(3, 0)$, directrix $x = -3$, latus rectum 12 — five numbers, three lessons, one curve. Next chapter the ellipse borrows the whole toolbox and pays it back with interest.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'tangent (to a parabola)', def: 'The mirror line at a point of the curve: yy₁ = 2a(x + x₁) at (x₁, y₁), slope 2a/y₁; touches without crossing locally.' },
        { term: 'normal', def: 'The line perpendicular to the tangent at the same contact: xy₁ + 2ay = y₁(x₁ + 2a); slope −y₁/2a.' },
        { term: 'subtangent', def: 'The axis length from the tangent foot (−x₁, 0) to the contact\'s foot (x₁, 0): measures 2x₁.' },
        { term: 'subnormal', def: 'The axis length from the contact\'s foot to the normal foot (x₁ + 2a, 0): measures 2a, the SAME for every point of the curve.' },
        { term: 'chord of contact', def: 'The line T = 0 joining the two touch points of the tangents drawn from an outside point; from (−1, 2) on the workhorse it reads y = 3x − 3.' },
        { term: 'pair of tangents (T² = SS₁)', def: 'One quadratic equation carrying the two tangents from (x₁, y₁); from (−1, 2) it factors as (y − x − 3)(y + 3x + 1) = 0.' },
        { term: 'conormal points', def: 'The parameters t₁, t₂, t₃ of the three normal feet from one outside point; their sum is always 0.' },
        { term: 'reflection property', def: 'A ray parallel to the axis reflects off the parabola straight through the focus; the engine of headlights and satellite dishes.' },
      ],
    },
    { kind: 'formula', name: 'Tangent point form', latex: 'y y_1 = 2a(x + x_1)', note: 'the mirror line at (x₁, y₁). Witness: at (3, 6) on y² = 12x it reads 6y = 6(x + 3), the line y = x + 3.' },
    { kind: 'formula', name: 'Parametric tangent', latex: 't y = x + a t^2', note: 'slope 1/t, axis foot −at². Witness: t = 2 gives 2y = x + 12 touching (12, 12).' },
    { kind: 'formula', name: 'Tangent slope form', latex: 'y = m x + a/m', note: 'contact (a/m², 2a/m). Witness: m = 4/3 gives y = (4/3)x + 9/4 touching (27/16, 9/2), double root 256x² − 864x + 729 = 0.' },
    { kind: 'formula', name: 'Tangent intersection', latex: '(a t_1 t_2,\\; a(t_1 + t_2))', note: 'focal-chord ends meet on the directrix and stand perpendicular. Witness: (−3, 9/2) for t₁ = 2, t₂ = −½.' },
    { kind: 'formula', name: 'Pair of tangents', latex: 'T^2 = S S_1', note: 'from (−1, 2) on the workhorse: S₁ = 16, T = 2y − 6x + 6, expanding to (y − x − 3)(y + 3x + 1) = 0.' },
    { kind: 'formula', name: 'Chord of contact', latex: 'T = 0', note: 'joins the two touch points. Witness: from (−1, 2) it reads y = 3x − 3 through (3, 6) and (1/3, −2).' },
    { kind: 'formula', name: 'Normal, all dresses', latex: 'x y_1 + 2 a y = y_1(x_1 + 2a); \\quad y + t x = 2at + at^3; \\quad y = m x - 2am - am^3', note: 'contact (am², −2am) in the slope dress. Witness: y + x = 9 at (3, 6); m = √2 passes through (12, 0).' },
    { kind: 'formula', name: 'Subtangent and subnormal', latex: '2 x_1 \\;\\text{ and }\\; 2 a', note: 'the axis strip of any tangent-normal pair; the subnormal never moves. Witness: 6 and 6 at (3, 6), lengths 6√2 each.' },
    {
      kind: 'quiz',
      title: 'Self-check quiz 5.3',
      items: [
        {
          q: 'On y² = 12x, the tangent at the point (3, 6) is the line',
          options: ['y = 3x', 'y = x + 3', '2y = x + 12', 'y = 6x + 3', 'y = x − 3'],
          answer: 1,
          explain: 'The point form (5.21) reads yy₁ = 2a(x + x₁): at (3, 6) with a = 3 that is 6y = 6(x + 3), which divides down to y = x + 3 — slope 2a/y₁ = 6/6 = 1 (Figure 1). 2y = x + 12 is a REAL tangent too, but it touches at (12, 12) (t = 2), not at (3, 6); y = 3x and y = 6x + 3 have the wrong slopes (6 and 6 swapped for 1); and y = x − 3 is the parallel line through the vertex — it crosses the curve at (0, 0) and again at (12, 12), so it cuts instead of kissing.',
        },
        {
          q: 'A line of slope m = 2 touches y² = 12x. Its y-intercept c must be',
          options: ['3/2', '3', '6', '2/3', '12'],
          answer: 0,
          explain: 'The slope form (5.23) fixes the intercept: c = a/m = 3/2 — pick the steepness, and the parabola hands you the height (the body\'s double-root argument is the proof). c = 3 would be right for m = 1; c = 6 belongs to the t = 2 tangent whose slope is 1/2, not 2; 2/3 flips the fraction; and 12 is 4a, the latus rectum, which no intercept formula produces. For m = 2 the contact is (a/m², 2a/m) = (3/4, 3).',
        },
        {
          q: 'The tangents at the two ends of any focal chord of y² = 12x meet',
          options: ['on the directrix x = −3', 'at the focus (3, 0)', 'at the vertex (0, 0)', 'on the axis y = 0', 'on the latus rectum x = 3'],
          answer: 0,
          explain: 'The meeting point of the tangents at t₁ and t₂ is (at₁t₂, a(t₁ + t₂)) by (5.24), and a focal chord forces t₁t₂ = −1 (lesson 5.2), so the x-coordinate is 3·(−1) = −3 — exactly the directrix (Figure 3). The pinned pair t₁ = 2, t₂ = −½ meets at (−3, 9/2), and the same product makes the slopes 1/2 and −2 perpendicular. The focus, vertex and axis are ON the meeting line\'s journey but never host the meeting itself; the latus rectum is the special focal chord whose own tangents meet at (−3, 0) — still the directrix.',
        },
        {
          q: 'From (−1, 2) the pair of tangents to y² = 12x, built by T² = SS₁, factors as',
          options: ['(y − x)(y + x + 1) = 0', '(y + x)(y − x − 3) = 0', '(y − 2x)(y + 2x − 1) = 0', '(y − 3x)(y + x + 3) = 0', '(y − x − 3)(y + 3x + 1) = 0'],
          answer: 4,
          explain: 'S₁ = y₁² − 4ax₁ = 4 − 12(−1) = 16 and T = 2y − 6x + 6, so (2y − 6x + 6)² = 16(y² − 12x) expands and tidies to y² + 2xy − 3x² − 2y − 10x − 3 = 0 — which factors as (y − x − 3)(y + 3x + 1) = 0 (Figure 4). The first line y = x + 3 touches at (3, 6), the second y = −3x − 1 touches at (1/3, −2), and BOTH pass through (−1, 2): 2 = −1 + 3 and 2 = 3 − 1. The other factorizations either miss the point or produce lines that cut the curve; only the pinned pair grazes twice.',
        },
        {
          q: 'For EVERY point of y² = 12x, the subnormal — the axis strip from the contact\'s foot to the normal\'s foot — measures',
          options: ['2x₁, it slides with the point', '3', '12', '6', 'x₁ + 3'],
          answer: 3,
          explain: 'The normal meets the axis at x₁ + 2a, so the subnormal is (x₁ + 2a) − x₁ = 2a = 6 on the workhorse — CONSTANT for every point of the curve (5.30 and Figure 5). It is 2x₁ that slides with the point — that is the SUBTANGENT, the neighbouring strip from the tangent foot (−x₁, 0); 3 is a itself (the vertex-focus distance, half the subnormal); 12 is 4a, the latus rectum; and x₁ + 3 is the normal foot\'s coordinate, not the strip. At the pinned (3, 6): subtangent 6, subnormal 6 — equal HERE, unequal almost everywhere else.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises 5.3',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Write the equation of the tangent to y² = 12x at the point (3, 6), and state its slope.',
              solution: [
                'Split: the point form (5.21) with a = 3: yy₁ = 6(x + x₁).',
                'Take: at (3, 6) this reads 6y = 6(x + 3).',
                'Now: divide by 6: y = x + 3; verify the point: 6 = 3 + 3 — on the line.',
                'Hence: the slope is 1, which matches the derivative 2a/y₁ = 6/6 = 1.',
              ],
              answer: 'tangent y = x + 3, slope 1.',
            },
            {
              q: 'Find where the tangent y = x + 3 meets the axis of y² = 12x, and state the subtangent of the contact point (3, 6).',
              solution: [
                'Split: the axis is y = 0; put y = 0 in y = x + 3.',
                'Take: 0 = x + 3 gives x = −3 — the tangent foot (−3, 0).',
                'Now: the contact\'s own foot is (3, 0), so the strip between the feet measures 3 − (−3) = 6.',
                'Hence: the subtangent is 2x₁ = 2·3 = 6 — Figure 1\'s strip, as (5.30) says.',
              ],
              answer: 'axis foot (−3, 0); subtangent 6 = 2x₁.',
            },
            {
              q: 'The line y = x + c touches y² = 12x. Find c and the contact point.',
              solution: [
                'Split: the slope form (5.23) demands c = a/m with m = 1.',
                'Take: c = 3/1 = 3 — the line is exactly the pinned tangent y = x + 3.',
                'Now: the contact is (a/m², 2a/m) = (3/1, 6/1) = (3, 6).',
                'Hence: verify on the curve: 6² = 36 = 12·3 — the contact sits on the parabola.',
              ],
              answer: 'c = 3; the contact is (3, 6).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Write the tangent to y² = 12x at P(2) = (12, 12) in parametric form, verify P(2) lies on it, and find its axis foot.',
              figures: [
                {
                  caption: 'The solution diagram: the tangent 2y = x + 12 of slope 1/2 at P(2) = (12, 12), meeting the axis at (−12, 0); the focus (3, 0) marked for scale.',
                  svg: cg503SolTangentSvg('The tangent at P(2) equals (12, 12)', 'The parabola y² = 12x with the blue tangent line 2y = x + 12 touching at the violet point (12, 12) and meeting the axis at the green foot (−12, 0). The teal focus (3, 0) is marked, with the slope label 1/t = 1/2.'),
                },
              ],
              solution: [
                'Split: the parametric tangent (5.22): ty = x + at² with a = 3, t = 2.',
                'Take: 2y = x + 3·4, that is 2y = x + 12 — slope 1/t = 1/2.',
                'Now: verify P(2): 2·12 = 24 and 12 + 12 = 24 — on the line; and (12, 12) is on the curve since 12² = 144 = 12·12.',
                'Hence: the axis foot (y = 0) is x = −at² = −12 — matching the point-form foot −x₁ at (−12, 0).',
              ],
              answer: '2y = x + 12, verified 24 = 24; the axis foot is (−12, 0).',
            },
            {
              q: 'At (3, 6) on y² = 12x, write the normal, find its axis foot, and state the subtangent and subnormal.',
              figures: [
                {
                  caption: 'The solution diagram: the axis strip at (3, 6) — tangent foot (−3, 0), contact foot (3, 0), normal foot (9, 0) — with subtangent 2x₁ = 6 and subnormal 2a = 6.',
                  svg: cg503SolSubnormalSvg('The subtangent and subnormal strip at (3, 6)', 'A strip diagram of the axis with four marked feet: the blue tangent foot at −3, the vertex 0, the violet contact foot at 3, and the amber normal foot at 9. Brackets below label the subtangent 2x₁ = 6 and the constant subnormal 2a = 6.'),
                },
              ],
              solution: [
                'Split: the tangent at (3, 6) has slope 1, so the normal has slope −1 (perpendicular).',
                'Take: through (3, 6): y − 6 = −(x − 3), which tidies to y + x = 9 — matching (5.27) point form: 6x + 6y = 54.',
                'Now: the axis foot (y = 0) is x = 9 — the point (9, 0) = (x₁ + 2a, 0).',
                'Hence: subtangent 3 − (−3) = 6 = 2x₁; subnormal 9 − 3 = 6 = 2a; the line lengths to both feet measure √(36 + 36) = 6√2 each.',
              ],
              answer: 'normal y + x = 9 with axis foot (9, 0); subtangent 6, subnormal 6 = 2a.',
            },
            {
              q: 'Is the line y = 2x + 3 a tangent to y² = 12x? Justify with the slope form, then with a direct substitution.',
              solution: [
                'Split: the slope form (5.23) demands the intercept c = a/m = 3/2 for slope m = 2.',
                'Take: here c = 3 ≠ 3/2 — the line fails the tangency test already.',
                'Now: substitute honestly: (2x + 3)² = 12x gives 4x² + 12x + 9 = 12x, that is 4x² + 9 = 0 — no real solution.',
                'Hence: not a tangent; the line misses the curve entirely (a tangent would leave a double root, like the pinned 256x² − 864x + 729 = 0).',
              ],
              answer: 'no — c = 3 ≠ a/m = 3/2; the substitution gives 4x² + 9 = 0 with no real point.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Build the pair of tangents from (−1, 2) to y² = 12x by T² = SS₁, factor it, and write the chord of contact.',
              solution: [
                'Split: S₁ = y₁² − 4ax₁ = 4 − 12(−1) = 16, and T = yy₁ − 2a(x + x₁) = 2y − 6x + 6.',
                'Take: the machine (5.25): (2y − 6x + 6)² = 16(y² − 12x).',
                'Now: expand and tidy: y² + 2xy − 3x² − 2y − 10x − 3 = 0, which factors as (y − x − 3)(y + 3x + 1) = 0.',
                'Hence: the straws y = x + 3 (touching (3, 6), t = 1) and y = −3x − 1 (touching (1/3, −2), t = −1/3); the chord of contact T = 0 reads y = 3x − 3, through (3, 6): 6 = 9 − 3, and (1/3, −2): −2 = 1 − 3.',
              ],
              answer: '(y − x − 3)(y + 3x + 1) = 0; contacts (3, 6) and (1/3, −2); chord of contact y = 3x − 3.',
            },
            {
              q: 'Find every normal from (12, 0) to y² = 12x: the cubic, its roots, the contact points, and the conormal sum.',
              figures: [
                {
                  caption: 'The solution diagram: the normal-slope cubic 3m³ − 6m for normals from (12, 0), crossing zero at m = 0 and m = ±√2 — the three real slopes.',
                  svg: cg503SolCubicSvg('The normal cubic for normals from (12, 0)', 'A graph of 3m cubed minus 6m against m, crossing the m-axis at the three roots m = 0 (violet), m = −√2 (amber) and m = √2 (green). The plate reads 3m(m² − 2) = 0 and the caption row names the normals from (12, 0).'),
                },
              ],
              solution: [
                'Split: the cubic (5.29) with a = 3, (x₁, y₁) = (12, 0): 3m³ + (6 − 12)m − 0 = 0.',
                'Take: tidy to 3m³ − 6m = 0, that is 3m(m² − 2) = 0 — roots m = 0, m = ±√2.',
                'Now: the contacts by (am², −2am): (0, 0), (6, −6√2), (6, 6√2); curve checks (±6√2)² = 72 = 12·6.',
                'Hence: the normal parameters t = −m read 0, ∓√2, and 0 + (−√2) + √2 = 0 — the conormal sum law exactly.',
              ],
              answer: '3m(m² − 2) = 0; slopes 0, ±√2; contacts (0, 0), (6, ±6√2); conormal sum 0.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'On y² = 4x (a = 1), find the tangent of slope m = 2, verify its contact point on BOTH the line and the curve, and write the normal at that contact.',
              solution: [
                'Split: the slope form (5.23) with a = 1, m = 2: y = 2x + 1/2.',
                'Take: the contact is (a/m², 2a/m) = (1/4, 1).',
                'Now: verify on the curve: 1² = 1 = 4·(1/4) — yes; verify on the line: 2·(1/4) + 1/2 = 1 — yes.',
                'Now: the normal has slope −1/m = −1/2: y − 1 = −(1/2)(x − 1/4), which tidies to x + 2y = 9/4.',
                'Hence: the axis strip checks: tangent foot (−1/4, 0), normal foot (1 + 1/4, 0) = (5/4, 0); subtangent 1/2 = 2x₁, subnormal 1 = 2a.',
              ],
              answer: 'tangent y = 2x + 1/2 touching (1/4, 1); normal x + 2y = 9/4; subnormal 1 = 2a.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Guided proof. (i) Derive the slope form y = mx + a/m from the double-root condition. (ii) Derive the meeting point (at₁t₂, a(t₁ + t₂)) of the tangents at two parameters. (iii) Hence prove that the tangents at the ends of a focal chord meet on the directrix and are perpendicular.',
              solution: [
                'Split: substitute y = mx + c into y² = 4ax: m²x² + (2mc − 4a)x + c² = 0.',
                'Take: tangency = one repeated root = zero discriminant: (2mc − 4a)² − 4m²c² = 16a² − 16amc = 0, so c = a/m — (i) done.',
                'Now: for (ii), solve t₁y = x + at₁² and t₂y = x + at₂² by subtraction: (t₁ − t₂)y = a(t₁ − t₂)(t₁ + t₂) gives y = a(t₁ + t₂), then x = t₁y − at₁² = at₁t₂.',
                'Hence: for (iii), a focal chord has t₁t₂ = −1 (lesson 5.2), so the meeting point sits at x = −a — the directrix; and the tangent slopes 1/t₁, 1/t₂ have product 1/(t₁t₂) = −1 — perpendicular.',
                'Check: the pinned chord t₁ = 2, t₂ = −½ ran the whole chain numerically: meeting (−3, 9/2), slopes 1/2 and −2.',
              ],
              answer: 'the three-step proof: slope form, intersection point, directrix meeting + perpendicularity.',
            },
          ],
        },
      ],
    },
  ],
}


export const chapter5: Chapter = {
  number: 5,
  slug: 'the-parabola',
  title: 'The Parabola',
  summary:
    'The first conic, met as the locus of a point equidistant from focus and directrix: the standard equation and its four forms, the latus rectum and shifted axes, the parametric point (at², 2at) and the focal chord condition t₁t₂ = −1, the harmonic mean of focal segments, the tangent in point, slope and parametric forms, the pair of tangents T² = SS₁ and the chord of contact, tangents meeting on the directrix, the normal in all three dresses with its constant subnormal 2a, the three-normals cubic with conormal points summing to zero, and the reflection property that powers every headlight.',
  status: 'complete',
  lessons: [lessonCg501, lessonCg502, lessonCg503],
}
