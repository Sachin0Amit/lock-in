import type { Block, Lesson } from '../../../types'

// seat 2.2 (md202), ENG RUN 55 — machine-design ch.2, lesson 'Tresca and von Mises Priced'.
// Orchestrator direct-write on the banked spec (spec-md202.md) after the swarm wave died
// empty three-for-three (the degraded-gateway law — the direct-write fallback behind every
// seat, per the RUN 50-55 precedent). Born ELI5 (amendment 17): the voice of
// docs/project/ELI5_PEDAGOGY.md carries the whole seat — tiny sentences, home-first
// analogies, name-and-gloss, warm coach — while every formal anchor and every Cengage
// solution staircase stays (Sol. inline, Now,/So,/Hence, ∴ terminal line, no step numbers).
// REGISTER M11 (the four stress states under the three theories, S_yt = 250 MPa):
//   State A uniaxial (100, 0, 0) MPa: Rankine 100, Tresca tau_max 50, Mises 100 EXACT
//   (the uniaxial identity); margins n = 2.5 / 5 EXACT / 2.5.
//   State B pure shear tau = 100 (principals 100 / 0 / −100): Rankine 100, Tresca 100,
//   Mises 173.205081 = tau·sqrt(3); n = 2.5 / 2.5 / 1.443375 = 2.5/sqrt(3).
//   State C combined (sigma_x = 80, tau_xy = 30): Mohr center 40, radius R = 50 EXACT
//   (the 3-4-5 triangle); sigma_1 = 90 EXACT, sigma_2 = −10 EXACT; Rankine 90,
//   Tresca 50 EXACT, Mises 95.393920 = sqrt(9100) (cross-checked by the plane-stress form
//   sqrt(sigma_x² + 3·tau²) = sqrt(6400 + 2700)); n = 2.777778 / 5 EXACT / 2.620712.
//   State D equal biaxial (100, 100, 0): Rankine 100, Tresca 50 EXACT, Mises 100; the
//   hydrostatic component invisible to Tresca and Mises.
//   The hydrostatic witness (200, 200, 200): Tresca 0 EXACT, Mises 0 EXACT, Rankine 200
//   EXACT — Rankine alone predicts failure; Bridgman's experiments side with Tresca/Mises.
// REGISTER M11f (the yield-locus spread at S_yt = 250): pure-shear yield Tresca S_yt/2 =
//   125 EXACT, Mises S_yt/sqrt(3) = 144.337567; the Tresca/Mises ratio sqrt(3)/2 = 0.866025
//   EXACT; the max disagreement 15.470054% (= 2/sqrt(3) − 1), sitting at pure shear; the
//   hexagon inscribed in the ellipse, agreeing at the six uniaxial corners.
// The theory history (named, no numbers reproduced): Rankine the max-principal-stress
//   theory for the brittle camp; Tresca 1864 the max-shear theory for ductile metals;
//   von Mises 1913 (Huber-Henky-von Mises) the distortion-energy theory, the experiments'
//   winner.
// All numbers ride scripts/pin_check_md2.py (74/74 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdH — palette c722, font f722 (seat 2.2 only)
// ------------------------------------------------------------------
const c722 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#9a4a08', orange: '#5b21b6', red: '#b91c1c', green: '#1d4ed8', panel: '#dce5ec', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f722 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdHSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdHTxt = (x: number, y: number, s: string, size = 13, color = c722.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f722 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdHLine = (x1: number, y1: number, x2: number, y2: number, color = c722.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdHCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c722.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdHDot = (x: number, y: number, color = c722.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdHArrow = (x1: number, y1: number, x2: number, y2: number, color = c722.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdHLine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdHHalo = (x: number, y: number, s: string, size = 13, color = c722.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f722 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdHPoly = (pts: [number, number][], color = c722.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdHRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c722.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdHPill = (cx: number, cy: number, s: string, size = 11.5, color = c722.ink): string => {
  const w = s.length * size * 0.52 + 28
  return '<rect x="' + (cx - w / 2) + '" y="' + (cy - size * 1.15) + '" width="' + w + '" height="' + size * 2.3 + '" rx="' + size * 1.15 + '" fill="#eaf3f1" stroke="' + c722.teal + '" stroke-width="1.4"/><text x="' + cx + '" y="' + (cy + size * 0.42) + '" font-family="' + f722 + '" font-size="' + size + '" fill="' + color + '" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
}
const mdHBadge = (cx: number, cy: number, s: string): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#eaf3f1" stroke="' + c722.teal + '" stroke-width="1.8"/><text x="' + cx + '" y="' + (cy + 4) + '" font-family="' + f722 + '" font-size="11" fill="' + c722.ink + '" text-anchor="middle" font-weight="700">' + s + '</text>'
const mdHPlate = (x: number, y: number, w: number, h: number, fill = c722.panel): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + c722.sep + '" stroke-width="1"/>'

// ------------------------------------------------------------------
// body figure F1 — the three-theory panel
// ------------------------------------------------------------------
const mdHF1 = (): string => {
  const g: string[] = []
  g.push(mdHTxt(450, 22, 'THREE THEORIES, THREE QUESTIONS ABOUT ONE STRESS STATE', 11.5, c722.ink))
  // Rankine panel
  g.push(mdHPlate(24, 42, 274, 170, '#f5f8f7'))
  g.push(mdHTxt(161, 64, 'RANKINE — THE BIGGEST ARROW', 11.5, '#8a2f2f', 'middle', '700'))
  g.push(mdHRect(90, 100, 60, 40, '#f3e7e7', c722.ink, 1.8))
  g.push(mdHArrow(150, 120, 200, 120, c722.red, 2.5))
  g.push(mdHArrow(90, 120, 56, 120, c722.red, 2.5))
  g.push(mdHHalo(161, 168, 'the largest principal stress decides', 10.5, '#8a2f2f'))
  g.push(mdHPill(161, 196, 'the brittle camp\u2019s theory', 10.5))
  // Tresca panel
  g.push(mdHPlate(308, 42, 274, 170, '#f5f8f7'))
  g.push(mdHTxt(445, 64, 'TRESCA — THE BIGGEST SLIDE', 11.5, c722.tealInk, 'middle', '700'))
  g.push(mdHLine(415, 106, 475, 134, c722.teal, 2.6))
  g.push(mdHLine(415, 134, 475, 106, c722.teal, 2.6))
  g.push(mdHHalo(445, 92, '45° planes', 10.5, c722.tealInk))
  g.push(mdHHalo(445, 168, 'the max shear (s1 − s3)/2 decides', 10.5, c722.tealInk))
  g.push(mdHPill(445, 196, 'the conservative ductile theory', 10.5))
  // von Mises panel
  g.push(mdHPlate(592, 42, 274, 170, '#f5f8f7'))
  g.push(mdHTxt(729, 64, 'VON MISES — THE DISTORTION ENERGY', 11.5, '#5b21b6', 'middle', '700'))
  g.push(mdHRect(664, 98, 52, 40, '#f3ecfa', c722.ink, 1.8))
  g.push(mdHPoly([[664, 98], [672, 106], [664, 114], [656, 106]], c722.orange, 1.8, '#f3ecfa'))
  g.push(mdHPoly([[716, 98], [724, 106], [716, 114], [708, 106]], c722.orange, 1.8, '#f3ecfa'))
  g.push(mdHHalo(729, 168, 'the shape-change energy decides', 10.5, '#5b21b6'))
  g.push(mdHPill(729, 196, 'the experiments\u2019 winner', 10.5))
  g.push(mdHTxt(450, 236, 'one stress state, three verdicts — the honest designer knows which question each theory asks', 11, c722.mid))
  return mdHSvg(890, 256, 'The three-theory panel: Rankine reading the largest principal arrow, Tresca reading the maximum slide on the 45-degree planes, and von Mises reading the shape-change energy of the distorted cube, with each theory\u2019s camp named beneath', g.join(''))
}

// ------------------------------------------------------------------
// body figure F2 — State A panel
// ------------------------------------------------------------------
const mdHF2 = (): string => {
  const g: string[] = []
  g.push(mdHTxt(450, 22, 'STATE A — UNIAXIAL TENSION: WHERE ALL THEORIES AGREE ON THE CEILING', 11.5, c722.ink))
  g.push(mdHLine(120, 130, 780, 130, c722.ink, 7))
  g.push(mdHArrow(780, 130, 810, 130, c722.red, 3))
  g.push(mdHArrow(120, 130, 90, 130, c722.red, 3))
  g.push(mdHHalo(450, 96, 'sigma_1 = 100 MPa, sigma_2 = 0, sigma_3 = 0', 11, c722.red))
  g.push(mdHPill(240, 186, 'Rankine 100', 11.5))
  g.push(mdHPill(450, 186, 'Tresca 50', 11.5))
  g.push(mdHPill(660, 186, 'Mises 100 EXACT', 11.5, c722.tealInk))
  g.push(mdHTxt(450, 232, 'the Mises identity: in uniaxial tension the equivalent stress EQUALS the applied stress — every theory reads the same ending', 11, c722.mid))
  g.push(mdHTxt(450, 258, 'margins on S_yt = 250: n = 2.5 / 5 EXACT / 2.5 — Tresca\u2019s half-price reading is its conservative habit, not a disagreement', 11, c722.mid))
  return mdHSvg(890, 278, 'State A: the uniaxial bar with the 100 megapascal pull, the three theory readings 100, 50 and 100 exact stamped on pills, and the margins 2.5, 5 and 2.5 named beneath', g.join(''))
}

// ------------------------------------------------------------------
// body figure F3 — State B panel
// ------------------------------------------------------------------
const mdHF3 = (): string => {
  const g: string[] = []
  g.push(mdHTxt(450, 22, 'STATE B — PURE SHEAR: WHERE THE THEORIES SPLIT', 11.5, c722.ink))
  // the shear element
  g.push(mdHRect(330, 90, 140, 90, '#eaf3f1', c722.ink, 2))
  g.push(mdHArrow(330, 116, 296, 116, c722.teal, 2.4))
  g.push(mdHArrow(470, 116, 504, 116, c722.teal, 2.4))
  g.push(mdHArrow(382, 90, 382, 56, c722.teal, 2.4))
  g.push(mdHArrow(418, 180, 418, 214, c722.teal, 2.4))
  g.push(mdHHalo(450, 74, 'tau = 100 MPa on all four faces', 10.5, c722.tealInk))
  g.push(mdHHalo(450, 130, 'principals 100 / 0 / −100', 10.5, c722.ink))
  // the readings
  g.push(mdHPill(700, 76, 'Rankine 100', 11))
  g.push(mdHPill(700, 116, 'Tresca 100', 11))
  g.push(mdHPill(700, 156, 'Mises 173.205081 = tau·sqrt(3)', 11, c722.orange))
  g.push(mdHTxt(700, 196, 'n: 2.5 / 2.5 / 1.443375', 11.5, c722.ink, 'middle', '700'))
  g.push(mdHTxt(450, 246, 'pure shear is the theories\u2019 loudest argument: Mises reads 1.732× the applied shear, Tresca reads it once', 11, c722.mid))
  return mdHSvg(890, 266, 'State B: the pure-shear element with its 100 megapascal shear arrows and the principal pair 100 and minus 100, the three theory readings on pills, and the split named beneath', g.join(''))
}

// ------------------------------------------------------------------
// body figure F4 — the Mohr circle for State C
// ------------------------------------------------------------------
const mdHF4 = (): string => {
  const g: string[] = []
  g.push(mdHTxt(450, 22, 'STATE C — THE COMBINED STATE, PRICED OFF ONE MOHR CIRCLE', 11.5, c722.ink))
  const cx = 380, cy = 150, R = 120
  g.push(mdHLine(cx - 190, cy, cx + 190, cy, c722.mid, 1.4))
  g.push(mdHLine(cx, cy + 150, cx, cy - 150, c722.mid, 1.4))
  g.push(mdHCirc(cx, cy, R, 'none', c722.teal, 2.4))
  // the diameter through the two points
  g.push(mdHLine(cx - 96, cy - 72, cx + 96, cy + 72, c722.orange, 1.8, '5 4'))
  g.push(mdHDot(cx + 96, cy + 72, c722.red, 5))
  g.push(mdHDot(cx - 96, cy - 72, c722.red, 5))
  g.push(mdHDot(cx, cy, c722.tealInk, 5))
  g.push(mdHHalo(cx + 108, cy + 88, 'sigma_1 = 90', 10.5, c722.red, 'start'))
  g.push(mdHHalo(cx - 106, cy - 82, 'sigma_2 = −10', 10.5, c722.red, 'end'))
  g.push(mdHHalo(cx, cy + 20, 'center 40', 10.5, c722.tealInk))
  // the 3-4-5 triangle
  g.push(mdHPoly([[cx, cy], [cx + 38.4, cy - 28.8], [cx, cy - 28.8]], c722.amber, 1.6, '#fdf2e3'))
  g.push(mdHHalo(cx + 24, cy - 40, 'R = 50 (3-4-5)', 10.5, c722.amber))
  g.push(mdHTxt(700, 92, 'sigma_x = 80, tau_xy = 30', 11.5, c722.ink, 'middle', '700'))
  g.push(mdHTxt(700, 120, 'center = 80/2 = 40', 11, c722.mid))
  g.push(mdHTxt(700, 148, 'R = sqrt(40² + 30²) = 50 EXACT', 11, c722.mid))
  g.push(mdHTxt(700, 176, 'readings: 90 / 50 / 95.393920', 11.5, c722.tealInk, 'middle', '700'))
  g.push(mdHTxt(700, 204, 'n: 2.777778 / 5 EXACT / 2.620712', 11.5, c722.ink, 'middle', '700'))
  g.push(mdHTxt(450, 286, 'one drawing, two principals, three verdicts — the circle is the cheapest instrument in the chapter', 11, c722.mid))
  return mdHSvg(890, 306, 'The Mohr circle for State C: the circle centered at 40 megapascals with radius 50 exact on the 3-4-5 triangle, the principals 90 and minus 10 marked at the diameter ends, and the three theory readings with their margins listed beside', g.join(''))
}

// ------------------------------------------------------------------
// body figure F5 — the four-state table
// ------------------------------------------------------------------
const mdHF5 = (): string => {
  const g: string[] = []
  g.push(mdHTxt(450, 22, 'THE FOUR-STATE RECEIPT — THREE THEORIES PRICED ON OUR OWN STATES', 11.5, c722.ink))
  const rows: [number, string, string, string, string, string][] = [
    [64, 'A uniaxial 100', '100', '50', '100 EXACT', '2.5 / 5 / 2.5'],
    [118, 'B pure shear 100', '100', '100', '173.205081', '2.5 / 2.5 / 1.443375'],
    [172, 'C combined 80+30', '90', '50 EXACT', '95.393920', '2.777778 / 5 / 2.620712'],
    [226, 'D biaxial 100/100', '100', '50 EXACT', '100', '2.5 / 5 / 2.5'],
  ]
  g.push(mdHPlate(50, 46, 800, 214, '#f5f8f7'))
  g.push(mdHTxt(210, 58, 'state', 10.5, c722.mid, 'middle', '700'))
  g.push(mdHTxt(400, 58, 'Rankine', 10.5, '#8a2f2f', 'middle', '700'))
  g.push(mdHTxt(510, 58, 'Tresca', 10.5, c722.tealInk, 'middle', '700'))
  g.push(mdHTxt(640, 58, 'von Mises', 10.5, '#5b21b6', 'middle', '700'))
  g.push(mdHTxt(780, 58, 'n margin', 10.5, c722.mid, 'middle', '700'))
  for (const [y, s1, r, t, m, n] of rows) {
    g.push(mdHLine(50, y + 34, 850, y + 34, c722.sep, 0.8))
    g.push(mdHTxt(210, y + 26, s1, 11, c722.ink, 'middle', '700'))
    g.push(mdHTxt(400, y + 26, r, 11, c722.ink, 'middle'))
    g.push(mdHTxt(510, y + 26, t, 11, c722.ink, 'middle'))
    g.push(mdHTxt(640, y + 26, m, 11, c722.ink, 'middle'))
    g.push(mdHTxt(780, y + 26, n, 11, c722.ink, 'middle'))
  }
  g.push(mdHTxt(450, 286, 'every number is our own register arithmetic — the theories are the lenses, the states are ours', 11, c722.mid))
  return mdHSvg(890, 306, 'The four-state receipt table: states A through D with their Rankine, Tresca and von Mises readings and the safety margins, the pure shear and combined states showing the widest theory spread', g.join(''))
}

// ------------------------------------------------------------------
// body figure F6 — the yield locus
// ------------------------------------------------------------------
const mdHF6 = (): string => {
  const g: string[] = []
  g.push(mdHTxt(450, 22, 'THE YIELD LOCUS — THE HEXAGON INSCRIBED IN THE ELLIPSE', 11.5, c722.ink))
  const cx = 450, cy = 170, a = 220, b = 130
  g.push(mdHLine(cx - a - 30, cy, cx + a + 30, cy, c722.mid, 1.2))
  g.push(mdHLine(cx, cy + b + 30, cx, cy - b - 30, c722.mid, 1.2))
  // the Mises ellipse
  g.push('<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + a + '" ry="' + b + '" fill="#f3ecfa" stroke="#5b21b6" stroke-width="2.4"/>')
  // the Tresca hexagon (inscribed, corners at the uniaxial points)
  const hx = (t: number) => cx + a * Math.cos(t), hy = (t: number) => cy - b * Math.sin(t)
  const c1 = 0, c2 = Math.PI / 3, c3 = 2 * Math.PI / 3
  const pts: [number, number][] = [
    [hx(c1), hy(c1)], [hx(c2), hy(c2)], [hx(c3), hy(c3)],
    [hx(Math.PI), hy(Math.PI)], [hx(Math.PI + c2), hy(Math.PI + c2)], [hx(Math.PI + c3), hy(Math.PI + c3)],
  ]
  g.push(mdHPoly(pts.concat([pts[0]]), c722.teal, 2.2, 'none'))
  // agreement corners dotted
  for (const p of pts) g.push(mdHDot(p[0], p[1], c722.tealInk, 4.5))
  g.push(mdHHalo(hx(c1) + 10, hy(c1) + 18, 'the six uniaxial corners: agreement', 10.5, c722.tealInk, 'start'))
  // the pure-shear gap on the flat
  g.push(mdHHalo(cx - 66, hy(c2) - 12, 'pure shear: the 15.470054% gap', 10.5, c722.amber))
  g.push(mdHPill(450, 320, 'Tresca 125 EXACT vs Mises 144.337567 — ratio sqrt(3)/2 = 0.866025', 11.5))
  g.push(mdHTxt(450, 356, 'they agree exactly at the corners, never disagree by more than 15.470054%, and the whole argument lives at pure shear', 11, c722.mid))
  return mdHSvg(890, 380, 'The yield locus: the von Mises ellipse with the Tresca hexagon inscribed inside it, the six agreement corners dotted at the uniaxial positions, and the pure-shear gap labeled with the 15.470054 percent maximum disagreement', g.join(''))
}

// ------------------------------------------------------------------
// solution figures
// ------------------------------------------------------------------
const mdHS1 = (): string => {
  const g: string[] = []
  g.push(mdHTxt(450, 20, 'THE MOHR WALK — STATE C FROM TWO NUMBERS TO TWO PRINCIPALS', 11, c722.ink))
  g.push(mdHPlate(40, 34, 500, 150, '#f5f8f7'))
  const cx = 200, cy = 110, R = 70
  g.push(mdHLine(50, cy, 470, cy, c722.mid, 1.2))
  g.push(mdHCirc(cx, cy, R, 'none', c722.teal, 2.2))
  g.push(mdHLine(cx - 56, cy - 42, cx + 56, cy + 42, c722.orange, 1.6, '4 4'))
  g.push(mdHDot(cx + 56, cy + 42, c722.red, 4.5))
  g.push(mdHDot(cx - 56, cy - 42, c722.red, 4.5))
  g.push(mdHHalo(cx + 14, cy + 20, 'center 40', 10.5, c722.tealInk))
  g.push(mdHHalo(cx + 66, cy + 54, '90', 10.5, c722.red, 'start'))
  g.push(mdHHalo(cx - 64, cy - 50, '−10', 10.5, c722.red, 'end'))
  g.push(mdHHalo(cx + 44, cy - 46, 'R = 50', 10.5, c722.amber))
  g.push(mdHTxt(770, 60, 'center = sigma_x ÷ 2 = 40', 10.5, c722.ink, 'middle', '700'))
  g.push(mdHTxt(770, 86, 'R = sqrt(40² + 30²) = 50', 10.5, c722.ink, 'middle', '700'))
  g.push(mdHTxt(770, 112, 'sigma_1 = 40 + 50 = 90', 10.5, c722.ink, 'middle', '700'))
  g.push(mdHTxt(770, 138, 'sigma_2 = 40 − 50 = −10', 10.5, c722.ink, 'middle', '700'))
  g.push(mdHTxt(770, 164, 'the 3-4-5 triangle again', 10.5, c722.tealInk, 'middle', '700'))
  g.push(mdHTxt(450, 208, 'center, radius, read the ends — three steps, two principals, every theory unblocked', 11, c722.mid))
  return mdHSvg(890, 226, 'The Mohr walk: the circle built from center 40 and radius 50 on the 3-4-5 triangle with the principals 90 and minus 10 read at the diameter ends and the arithmetic listed beside', g.join(''))
}

const mdHS2 = (): string => {
  const g: string[] = []
  g.push(mdHTxt(450, 20, 'THE SPREAD RECEIPT — WHERE THE THEORIES AGREE AND WHERE THEY ARGUE', 11, c722.ink))
  const bars: [number, string, string, string][] = [
    [56, 'uniaxial corners', 'agree exactly', c722.tealInk],
    [96, 'biaxial equal', 'Tresca reads half', c722.amber],
    [136, 'pure shear', 'the 15.470054% gap', c722.red],
    [176, 'hydrostatic', '0 vs 0 vs 200', '#5b21b6'],
  ]
  for (const [y, name, verdict, col] of bars) {
    g.push(mdHPlate(60, y - 16, 780, 30, '#f5f8f7'))
    g.push(mdHTxt(240, y + 4, name, 11, c722.ink, 'start', '700'))
    g.push(mdHHalo(620, y + 4, verdict, 11, col))
  }
  g.push(mdHTxt(450, 218, 'the arguments are bounded: never more than 15.470054% — and the experiments sit with von Mises', 11, c722.mid))
  return mdHSvg(890, 236, 'The spread receipt: four rows naming where the theories agree exactly, where Tresca reads half, where the 15.470054 percent gap sits, and the hydrostatic 0 versus 0 versus 200 verdict, with the bounded-honesty line beneath', g.join(''))
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonMd202: Lesson = {
  id: 'md-tresca-von-mises-priced',
  number: '2.2',
  title: 'Tresca and von Mises Priced',
  concepts: ['Rankine', 'Tresca', 'von Mises', 'principal stress', 'maximum shear', 'distortion energy', 'equivalent stress', 'Mohr circle', 'hydrostatic stress', 'yield locus'],
  objectives: [
    'State the three classical failure theories in their own words: Rankine\u2019s maximum principal stress, Tresca\u2019s maximum shear tau_max = (sigma_max − sigma_min)/2, and von Mises\u2019s distortion energy sigma\u2032 = sqrt(0.5[(s1−s2)² + (s2−s3)² + (s3−s1)²]).',
    'Price State A (uniaxial 100 MPa) under all three: 100 / 50 / 100 EXACT — the uniaxial identity that sigma\u2032 equals sigma — with margins n = 2.5 / 5 EXACT / 2.5 on S_yt = 250.',
    'Price State B (pure shear 100 MPa): 100 / 100 / 173.205081 = tau·sqrt(3), with n = 2.5 / 2.5 / 1.443375 — the loudest theory split, and the yield pair 125 vs 144.337567 behind it.',
    'Build State C\u2019s Mohr circle from sigma_x = 80 and tau_xy = 30: center 40, radius 50 EXACT on the 3-4-5 triangle, principals 90 and −10, readings 90 / 50 EXACT / 95.393920 = sqrt(9100) cross-checked by the plane-stress form.',
    'Read the honest spread: Tresca/Mises ratio sqrt(3)/2 = 0.866025, max disagreement 15.470054% at pure shear, the hexagon inscribed in the ellipse, the hydrostatic witness (0 / 0 / 200) and Bridgman\u2019s verdict.',
    'Choose the theory by material class: Tresca as the conservative hand check, von Mises as the experiments\u2019 winner for ductile metals, Rankine and Mohr for the brittle camp — the choice law with its bounded caveat.',
  ],
  prerequisites: ['md-ductile-brittle-failure'],
  sources: ['eng-md-ch2-shigley-ch6', 'eng-md-ch2-theories-web', 'gate-2026-me-syllabus'],
  blocks: [
    /* ==================== section 1: three lenses ==================== */
    { kind: 'heading', text: 'Three lenses on one stress state' },
    { kind: 'para', text: 'Last lesson sorted the materials: plasticine camp, biscuit camp. This lesson prices the STATES — because a real part almost never lives in the simple one-arrow world of a tie bar. A shaft carries bending and torsion at once. A pressure vessel wall carries two tensions. A key seat carries shear tucked inside tension. The stress at a point in those parts is a STATE: several numbers at once, with principals and shears all live together. The question a failure theory answers is: given this whole state, how close is the material to its ceiling?' },
    { kind: 'para', text: 'Three classical theories answer, each with its own question. RANKINE asks only about the biggest single arrow: when the largest principal stress reaches the strength, failure. TRESCA (1864) asks about the biggest slide: when the maximum shear reaches the shear-yield, yielding. VON MISES (1913) asks about the shape-change energy: when the distortion energy of the state reaches the energy the metal can absorb, yielding. Three questions, one state, three verdicts — and the honest designer knows which question each lens is asking before trusting any verdict.' },
    { kind: 'para', text: 'A state is worth drawing before it is worth pricing. Every point in a loaded part carries three perpendicular faces, and on each face a normal stress and a shear stress can live together. Turn the imaginary cube at that point until the shear on all three faces vanishes, and the normals you are left holding are the PRINCIPAL stresses — the state’s skeleton, its honest coordinates. Every theory in this lesson eats the skeleton; the formulas above are just recipes for cooking the skeleton out of whatever faces you were first handed. That is why this lesson’s states are written as principal triples.' },
    { kind: 'para', text: 'And the state is why single-number thinking eventually fails. A tie bar’s state has one live arrow — the biggest number IS the state, and chapter 1’s arithmetic was enough. But a shaft’s surface carries tension and shear together; a vessel wall carries two tensions; a key seat tucks shear inside compression. There the biggest single number no longer tells the story: a state with 90 and −10 is more dangerous than one with a bare 90, and no amount of staring at the 90 alone reveals that. The theories exist to compress the WHOLE state into one honest verdict — and the honest designer knows which compressing rule each verdict used.' },
    { kind: 'callout', tone: 'definition', title: 'The three theories, formally', text: 'The maximum-principal-stress theory (Rankine) is said to predict failure when the largest principal stress, tension or compression, reaches the material\u2019s strength. The maximum-shear-stress theory (Tresca, 1864) is said to predict yielding when the maximum shear tau_max = (sigma_max − sigma_min)/2 reaches the shear-yield strength. The distortion-energy theory (von Mises, 1913; also Huber-Henky-von Mises) is said to predict yielding when the equivalent stress sigma\u2032 = sqrt(0.5[(s1−s2)² + (s2−s3)² + (s3−s1)²]) reaches the yield strength S_yt. In five-year-old words: Rankine watches the tallest tower, Tresca watches the biggest shove between neighbours, and von Mises watches how much the little cube of metal gets twisted out of shape.' },
    { kind: 'terms', items: [
      { term: 'Principal stresses', def: 'The three special normal stresses (s1, s2, s3) on planes that carry no shear — the state\u2019s honest skeleton. In five-year-old words: the three arrows you get when you turn the cube until nothing slides.' },
      { term: 'Rankine theory', def: 'Failure when the biggest principal stress reaches the strength — the brittle camp\u2019s lens. In five-year-old words: watch only the tallest tower.' },
      { term: 'Tresca theory', def: 'Yielding when tau_max = (s_max − s_min)/2 reaches the shear-yield — the conservative ductile lens (1864). In five-year-old words: watch the biggest shove.' },
      { term: 'von Mises theory', def: 'Yielding when sigma\u2032 = sqrt(0.5[(s1−s2)² + (s2−s3)² + (s3−s1)²]) reaches S_yt — the experiments\u2019 winner (1913). In five-year-old words: watch how twisted the cube gets.' },
      { term: 'Equivalent stress', def: 'The single number sigma\u2032 that a combined state reads under von Mises — the state\u2019s one-number verdict. In five-year-old words: the whole state squeezed into one honest number.' },
      { term: 'Hydrostatic stress', def: 'A state with all three principals equal — pure squeeze, no shape change. In five-year-old words: the deep-pool squeeze, equal from every side.' },
      { term: 'Yield locus', def: 'The boundary in stress-space where yielding begins — the Mises ellipse with Tresca\u2019s hexagon inscribed inside. In five-year-old words: the fence around the safe region, drawn twice.' },
      { term: 'Mohr circle', def: 'The circle that carries every normal-and-shear pair a state can show — center at the average, radius at half the spread. In five-year-old words: the state\u2019s whole wardrobe on one hanger.' },
    ] },
    { kind: 'figure', caption: 'The three-theory panel: Rankine reading the tallest arrow, Tresca the biggest slide on the 45-degree planes, von Mises the cube\u2019s twist energy — each lens with its camp named', svg: mdHF1() },

    /* ==================== section 2: State A ==================== */
    { kind: 'heading', text: 'State A — the uniaxial handshake' },
    { kind: 'para', text: 'Price the simplest state first: a bar pulled by sigma_1 = 100 MPa with no other stress. Rankine reads 100 — the only arrow there is. Tresca reads the max shear (100 − 0)/2 = 50 — the slide that lives on the 45-degree planes. Von Mises reads 100 EXACT — and this identity matters: for ANY uniaxial state the Mises equivalent stress equals the applied stress. The formulas were built so that the simple case needs no conversion. All three lenses are calibrated to agree on the ceiling of the simple pull.' },
    { kind: 'para', text: 'The margins on our register steel (S_yt = 250) tell the calibration story again: Rankine 250/100 = 2.5, Tresca 250/50 = 5 EXACT, Mises 250/100 = 2.5. Tresca\u2019s 5 is not a disagreement about reality — it is the same state read in shear units, where the yield ceiling is half the tensile one. Read in one currency the theories agree at uniaxial; the trouble starts only when the state mixes arrows and slides, which is exactly where the next two states take us.' },
    { kind: 'para', text: 'The handshake runs in reverse too, and the reverse run is where the theories earn their keep. Chapter 1 priced margins from known stresses; the theories can also price ALLOWABLE states from known margins. If the shaft surface may carry n = 2.5 under von Mises, the allowed sigma′ is 250/2.5 = 100, and every combination of bending and torsion that keeps the equivalent at or under 100 is safe. The margin is a fence, and the state is a point — design is keeping the point inside the fence. That picture is the next figure’s whole message, and every solver in the world still works in it.' },
    { kind: 'example', title: 'Illustration 4 — running the handshake in reverse', steps: [
      'The budget: n = 2.5 on S_yt = 250 under von Mises.',
      'Now, the allowed equivalent: sigma′_allow = 250/2.5 = 100 EXACT.',
      'So, any uniaxial pull up to 100 alone is safe (the identity), and so is any mixed state whose sigma′ stays at or under 100.',
      'Hence a combined candidate (sigma_x = 60, tau_xy = 20) checks in one line: sqrt(60² + 3 × 20²) = sqrt(4800) = 69.282032 ≤ 100 — inside the fence.',
      '∴ The margin is a fence; the state is a point; design keeps the point inside.',
    ], answer: 'The allowed sigma′ = 100 EXACT; the candidate state reads 69.282032 — inside the fence with room to spare.' },
    { kind: 'figure', caption: 'State A: the uniaxial bar, the three readings 100 / 50 / 100 EXACT stamped, and the margins 2.5 / 5 EXACT / 2.5 — the uniaxial handshake', svg: mdHF2() },

    /* ==================== section 3: State B ==================== */
    { kind: 'heading', text: 'State B — pure shear, the loudest argument' },
    { kind: 'para', text: 'Pure shear — a shaft in torsion, a key in its seat — hides a surprise: its principals are NOT zero. A shear element with tau = 100 MPa carries principals sigma_1 = 100, sigma_2 = 0, sigma_3 = −100 (tension at 45 degrees one way, compression the other — the reason torsion tests of brittle chalk break on a 45-degree spiral). Price the state: Rankine reads the tension principal, 100. Tresca reads the max shear (100 − (−100))/2 = 100 — the applied shear itself. Von Mises reads sqrt(3)·100 = 173.205081 — MORE than either single number on the element.' },
    { kind: 'para', text: 'The margins now split: 2.5 / 2.5 / 1.443375. Under von Mises the state is nearly half-consumed by a shear that Rankine and Tresca call only a quarter consumed. The disagreement is not an accident — it is the theories\u2019 deepest difference, and it has a clean closed form: in pure shear, Tresca\u2019s yield reads tau = S_yt/2 = 125 EXACT while von Mises reads tau = S_yt/sqrt(3) = 144.337567. The ratio of the two predictions is sqrt(3)/2 = 0.866025 — Tresca sits 15.470054% lower, on the safe side, and this pure-shear corner is where that gap is widest.' },
    { kind: 'para', text: 'The 45-degree principals of pure shear explain a shop-floor mystery worth naming: chalk snaps in a SPIRAL. Twist a piece of chalk and it breaks along a helix that climbs at 45 degrees — the brittle material failing across the tension principal that torsion hides. Ductile shafts, by contrast, shear on the crosswise planes. One experiment, two materials, two spiral directions — and the fracture plane reads the temperament exactly as it did in the tension tests of 2.1. The hidden principals are not bookkeeping; they are the reason torsion failures look the way they look.' },
    { kind: 'para', text: 'Pure shear is also the book’s first look at the shaft problem it will own later: a rotating shaft under torque lives in State B, and its sizing arithmetic will be State B’s margins dressed in shaft clothes. The 1.732 multiplier and the 125-versus-144.337567 yield pair are exactly what the shaft chapter will reuse. Nothing in this lesson is throwaway — the states are the shelf’s recurring characters, and this is their introduction.' },
    { kind: 'example', title: 'Illustration 1 — the shear-yield pair', steps: [
      'The question: at what applied shear does each theory call the register steel yielded?',
      'Now, Tresca: tau_max = (s1 − s3)/2 = tau applied, so yield at tau = S_yt/2 = 125 EXACT.',
      'So, von Mises: sigma\u2032 = tau·sqrt(3), so yield at tau = 250/sqrt(3) = 144.337567.',
      'Hence the ratio: 125/144.337567 = sqrt(3)/2 = 0.866025 — Tresca predicts yield 15.470054% earlier.',
      '\u2234 The conservative tax has an exact size: bounded by 2/sqrt(3) − 1 = 15.470054%, paid only in the pure-shear corner.',
    ], answer: 'Tresca yields at 125 EXACT, von Mises at 144.337567 — a sqrt(3)/2 = 0.866025 ratio, the 15.470054% conservative tax at its maximum.' },
    { kind: 'figure', caption: 'State B: the shear element with its hidden principals 100/0/−100, the readings 100 / 100 / 173.205081, and the loudest split named', svg: mdHF3() },

    /* ==================== section 4: State C ==================== */
    { kind: 'heading', text: 'State C — the combined state and its circle' },
    { kind: 'para', text: 'Now the honest everyday state: sigma_x = 80 MPa of tension with tau_xy = 30 MPa of shear riding on it — a loaded shaft\u2019s surface, say. Mohr\u2019s circle prices it in three steps. The center sits at sigma_x/2 = 40. The radius is the hypotenuse of the (40, 30) right triangle: sqrt(40² + 30²) = 50 EXACT — the 3-4-5 triangle this shelf has met twice before, arriving by geometry instead of by rope. Read the ends of the diameter: sigma_1 = 40 + 50 = 90 EXACT, sigma_2 = 40 − 50 = −10 EXACT. One drawing, and the state\u2019s whole skeleton stands in the open.' },
    { kind: 'para', text: 'Price it. Rankine: the biggest principal, 90. Tresca: (90 − (−10))/2 = 50 EXACT. Von Mises: sqrt(0.5[(90 − 0)² + (0 − (−10))² + (−10 − 90)²]) = sqrt(9100) = 95.393920 — and the plane-stress shortcut cross-checks it: sqrt(sigma_x² + 3·tau_xy²) = sqrt(6400 + 2700) = sqrt(9100), the same 95.393920. The margins: 250/90 = 2.777778, 250/50 = 5 EXACT, 250/95.393920 = 2.620712. Notice the honest pattern: on a MIXED state the three theories give three different answers for the first time — 2.78 / 5 / 2.62 — and the designer\u2019s job is knowing which reading to file.' },
    { kind: 'para', text: 'The plane-stress shortcut deserves one more sentence of praise, because it is the working engineer’s daily tool. For any state with sigma_y = 0 — a shaft surface, a plate edge, most of the catalog — the Mises equivalent is sqrt(sigma_x² + 3·tau²), one square root, no circle needed. State C verified it: sqrt(6400 + 2700) = sqrt(9100), the same 95.393920 the three-dimensional formula gave. The long formula is the theory; the shortcut is the habit; the honest designer carries both and cross-checks when the stakes are high.' },
    { kind: 'figure', caption: 'State C\u2019s Mohr circle: center 40, radius 50 EXACT on the 3-4-5 triangle, the principals 90 and −10 read at the diameter ends, the three readings and margins beside', svg: mdHF4() },
    { kind: 'callout', tone: 'theorem', title: 'The circle\u2019s three-step walk', text: 'For any plane state (sigma_x, sigma_y, tau_xy) the Mohr circle is said to have its center at (sigma_x + sigma_y)/2 and its radius sqrt(((sigma_x − sigma_y)/2)² + tau_xy²); the principals are center plus and minus the radius, and tau_max is the radius. In five-year-old words: find the middle, measure the reach, read the two ends — the whole state in three steps.' },

    /* ==================== section 5: States D and H ==================== */
    { kind: 'heading', text: 'States D and H — the hydrostatic surprise' },
    { kind: 'para', text: 'Equal biaxial tension — sigma_1 = sigma_2 = 100, sigma_3 = 0 — teaches the quiet fact. Rankine reads 100. Tresca reads (100 − 0)/2 = 50 EXACT — HALF. Von Mises reads sqrt(0.5[0 + 100² + 100²]) = 100 — the hydrostatic part of the state (the equal 100/100 share) contributes NOTHING to the distortion energy, because equal squeeze changes volume, not shape. The state behaves exactly like uniaxial 100 as far as yielding goes: n = 2.5 / 5 / 2.5. Shape-change is the currency of ductile yield, and equal pull is not shape change.' },
    { kind: 'para', text: 'Push the idea to the limit and the surprise becomes a verdict. Equal TRIAXIAL stress — 200, 200, 200 — is pure hydrostatic squeeze. Tresca reads (200 − 200)/2 = 0 EXACT: no shear, no yield, ever. Von Mises reads 0 EXACT: no distortion, no yield, ever. Rankine alone reads 200 and predicts failure. And the experiments — Bridgman\u2019s, squeezing metals to enormous balanced pressures — side with Tresca and Mises: metals survive hydrostatic pressure that would drown Rankine\u2019s verdict. The honest lesson: every theory is a MODEL, and this is where the simplest one visibly breaks.' },
    { kind: 'example', title: 'Illustration 2 — the hydrostatic verdict', steps: [
      'The state: 200, 200, 200 — pure squeeze, no direction favored.',
      'Now, Tresca: (200 − 200)/2 = 0 EXACT — no slide anywhere.',
      'So, von Mises: all three differences zero, sigma\u2032 = 0 EXACT — no shape change anywhere.',
      'Hence Rankine reads 200 EXACT and alone predicts failure — but Bridgman\u2019s pressure experiments show metals holding far beyond.',
      '\u2234 The ductile theories know something Rankine does not: metals yield to shape change, not to balanced squeeze.',
    ], answer: 'The hydrostatic witness reads 0 / 0 / 200 — Tresca and von Mises correctly never yield it; Rankine alone breaks, and the experiments break with Tresca and Mises.' },
    { kind: 'para', text: 'State D is not a museum piece — it is a pressure vessel’s wall in miniature. A thin pressurized shell carries two near-equal tensions (hoop and lengthwise), which is why vessel steels under static pressure behave so close to their uniaxial coupons. The invisible hydrostatic share explains a curious fact of vessel design: adding balanced internal pressure does not push a ductile wall toward yield as fast as the raw pressure number suggests. The state’s skeleton, not the biggest arrow, is what the yield watches — and vessels are where that insight pays its rent.' },
    { kind: 'example', title: 'Illustration 5 — the vessel-wall glimpse', steps: [
      'A thin wall carries two near-equal tensions — the vessel’s hoop and lengthwise pair, a skeleton close to State D’s shape.',
      'Now, the Mises reading of that honest pair sits between the uniaxial and biaxial verdicts — the near-equal share contributes little.',
      'So, the vessel margin under Mises stays close to the uniaxial coupon’s margin — the state’s balanced character protects it.',
      'Hence the design habit: vessel walls are priced on the Mises equivalent of the FULL skeleton, never on the hoop arrow alone.',
      '∴ State D’s lesson is the vessel’s law: the balanced share is invisible to yield — price the skeleton, not the tallest arrow.',
    ], answer: 'Near-equal biaxial states behave close to their uniaxial margins under Mises — the vessel wall’s protection is the state’s balance, and the skeleton is what gets priced.' },
    { kind: 'figure', caption: 'The four-state receipt: A through D with all three readings and margins — our own states, our own arithmetic, the spread honest on the page', svg: mdHF5() },

    /* ==================== section 6: the locus and the choice ==================== */
    { kind: 'heading', text: 'The fence around safe — and the choice' },
    { kind: 'para', text: 'Draw every state\u2019s verdict at once and the yield locus appears: in the plane of two principal stresses, von Mises\u2019s boundary is a smooth ellipse and Tresca\u2019s is a hexagon INSIDE it — touching the ellipse at the six uniaxial corners, staying inside everywhere else. Inside the fence: safe. On it: yield. Outside: yielded. The gap between fence and hexagon is biggest at pure shear — the 15.470054% you already priced — and zero at the corners. Tresca is the fence drawn a little tighter on purpose: conservative where the experiments say Mises is exact, never outside it.' },
    { kind: 'para', text: 'The choice law falls out of the two camps. For DUCTILE metals: von Mises is the experiments\u2019 winner and the default of every modern solver; Tresca is the hand arithmetic \u2014 (biggest minus smallest) over two \u2014 and its conservatism is bounded, at most 15.470054% on the safe side. For BRITTLE materials: Rankine\u2019s single-arrow reading (and Mohr\u2019s tension-weighted cousin) is the honest lens, because 2.1\u2019s biscuit camp fails by tension cracks, not by flow. And the hydrostatic caveat rides along: no simple theory should be trusted where the state is nearly balanced squeeze — that is where models, not materials, argue.' },
    { kind: 'figure', caption: 'The yield locus: the Mises ellipse with Tresca\u2019s hexagon inscribed, the six agreement corners dotted, the pure-shear gap labeled 15.470054%', svg: mdHF6() },
    { kind: 'para', text: 'A modern note belongs here, because the reader will meet these theories inside software long before meeting them in a lab. Every finite-element solver colors its stress plots by von Mises — the red zones are sigma′ approaching the yield — and the solver’s defaults carry this lesson’s choice law silently. The honest user knows three things the color map does not say: that the default lens is the ductile winner, that a brittle part needs Rankine’s lens instead, and that Tresca’s bounded conservatism is still the fastest hand check in the corridor. Software prices the state; the designer still chooses the lens.' },
    { kind: 'para', text: 'And the hand-check culture survives for a reason that no solver replaces. A Mohr circle takes ninety seconds on paper and it SHOWS the state — the radius that misses the 3-4-5 pattern, the principal that lands on the wrong side of zero, the margin that quietly fell below the budget — all of it visible before any spreadsheet commits. The strongest teams in practice run both: the solver for the field, the sketch for the sense. This lesson’s four states are sized so the reader can run every one on paper in under a minute — that speed is the point.' },
    { kind: 'example', title: 'Illustration 3 — filing State C\u2019s receipt', steps: [
      'The state: sigma_x = 80, tau_xy = 30 — the loaded shaft\u2019s surface.',
      'Now, the camp: ductile steel — von Mises is the winner, Tresca the hand check.',
      'So, the filed margin: n = 250 ÷ 95.393920 = 2.620712 (Mises), with Tresca\u2019s 5 EXACT as the safe-side companion.',
      'Hence the honest note: Rankine\u2019s 2.777778 is NOT the ductile verdict — it is the brittle lens on a ductile state.',
      '\u2234 The receipt carries the state, the camp, the theory, and the margin — four entries, no ambiguity.',
    ], answer: 'State C filed: ductile camp, Mises margin 2.620712 (Tresca companion 5 EXACT); Rankine\u2019s 2.777778 is the brittle lens, not the verdict.' },

    { kind: 'para', text: 'The receipt habit is the lesson’s quiet legacy. Every priced state in this chapter files four entries — the state, the camp, the lens, the margin — and the filing is what makes designs auditable months later. “State C, ductile, Mises, 2.620712” is a sentence any teammate can re-derive; “it looked fine” is not. The four-state table on this page is the chapter’s whole method at a glance, and the exercises walk it until the filing is automatic. Arithmetic that cannot be re-walked is not engineering; it is decoration.' },
    { kind: 'para', text: 'One last bridge, and it is the chapter’s whole arc in a sentence. 2.1 gave the temperaments, this lesson gave the lenses, and both so far assumed the state’s numbers were TRUE — measured honestly at a smooth point of a smooth part. But parts have holes, shoulders and keyways, and at those boundaries the local numbers climb far above the smooth-world values. How much, when it matters, and when the ductile camp is allowed to forgive it — that is the geometry tax, and it is 2.3’s whole business.' },
    { kind: 'para', text: 'A word on how the states were chosen, because it is method, not decoration. The four states are a ladder: the calibration case (uniaxial), the loudest split (pure shear), the honest everyday mix (the 80-and-30 combined state), and the boundary walker (the balanced biaxial pair). Together they cover every personality a state can have — single-arrow, slide-led, mixed, and balanced — and any new state a reader ever meets will feel like one of the four wearing different clothes. The exercises push that recognition: read the state, name its personality, pick the lens, file the margin.' },
    { kind: 'para', text: 'The ladder also explains why the lesson never prices a state under only ONE theory. The theories are lenses, and lenses are checked against each other — a margin that only one lens ever computed has never been argued with. On our four states the spread runs from exact agreement (uniaxial) to the full 15.470054% argument (pure shear), and seeing that range once teaches more than any rule about which lens to trust: the lens disagreement ITSELF is information about the state’s character. A designer who knows the spread can look at two engineers’ margins and tell whether they argued or agreed.' },
    { kind: 'para', text: 'The shear-yield pair also settles a habit worth breaking. Many handbooks print a single “shear yield = half the tensile yield” line and leave it there — that is Tresca’s 125, and it is conservative. The Mises register says 144.337567, and laboratory torsion tests of ductile steels line up with the bigger number. The honest practice: quote Tresca’s 125 for quick safe-side checks, quote Mises’s 144.337567 when the calculation will actually decide a dimension, and know WHICH sentence you are speaking. The 15.470054% tax is real money in material terms — paying it unnecessarily is how parts get heavy.' },
    { kind: 'para', text: 'History gives the lenses their names and their characters. Tresca published his yield experiments in 1864, punching and squeezing metals, and his criterion — the biggest slide wins — carried engineering for decades because it is computable by hand. Von Mises’s 1913 formulation (with Huber’s earlier energy insight and Hencky’s later naming — hence Huber-Henky-von Mises) gave the distortion-energy rule its clean mathematics, and twentieth-century test programs made it the ductile standard. Rankine’s arrow-reading predates both and survives honestly in the brittle camp, where flow never starts and the biggest tension is the whole story. The theories are not rivals; they are three centuries of accumulating honesty.' },
    { kind: 'para', text: 'And one caution that the four states quietly teach: the theories price YIELDING — the plasticine camp’s ending. A brittle material’s snap needs the tension-weighted lenses (Rankine, and Mohr’s modifications that 2.1’s map named), and a part whose failure mode is buckling, wear or fatigue needs entirely different arithmetic — later chapters’ ground. The failure theories are one powerful instrument in a drawer of instruments, and the honest designer reads the state, names the camp, and THEN opens the drawer. Opening the drawer first is how the wrong theory gets applied to the right number.' },
    { kind: 'example', title: 'Illustration 6 — the solver conversation, translated', steps: [
      'The solver colors a shaft shoulder red: sigma′ = 231 MPa against S_yt = 250 — its margin reads 1.082251.',
      'Now, translate: the red is the MISES equivalent — the ductile winner’s one-number verdict on the local state.',
      'So, the hand check: pull the state’s principals off the same node and run Tresca — the safe-side companion, bounded by the 15.470054% habit.',
      'Hence the decision vocabulary: n = 1.082251 is inside the factor budget only if the budget was set at 1.05 — otherwise the shoulder grows a radius.',
      '∴ The solver speaks Mises; the designer answers in margins; the shoulder geometry is 2.3’s opening argument.',
    ], answer: 'The solver’s red zone is the Mises margin (231 vs 250 gives 1.082251); the hand Tresca check and the geometry decision carry it to 2.3.' },
    { kind: 'para', text: 'The exercises below reuse the same four states on purpose: repetition with variation is how the lenses become reflexes. By the third walk you should feel the rhythm — skeleton first (principals or the shortcut), lens second (the camp’s choice), margin third (the one filed number) — and the rhythm is the chapter’s real deliverable, more than any single verdict. A reader who can price an unseen combined state in three minutes on paper has learned this lesson; a reader who can only recite the formulas has not.' },
    { kind: 'para', text: 'One more habit before the quiz, and it costs one line per calculation: write the UNITS at every step. The states here are in megapascals, the strengths in megapascals, so the margins come out dimensionless — but the shortcut sqrt(sigma_x² + 3·tau²) only works when both terms share units, and mixed-unit inputs are the classic silent slip. The register keeps everything in MPa end to end, the bridge 1 MPa = 1 N/mm² from chapter 1 does the rest, and the pin engine checked every constant before this lesson was written. Units at every step: the cheapest gate in engineering.' },
    /* ==================== section 7: the quiz ==================== */
    { kind: 'heading', text: 'Check yourself' },
    { kind: 'quiz', title: 'Check yourself — seat 2.2', items: [
      { q: 'Which theory reads pure hydrostatic pressure as harmless?',
        options: ['Rankine', 'Tresca only', 'von Mises only', 'both Tresca and von Mises', 'all three theories'],
        answer: 3,
        explain: 'Hydrostatic stress has all principals equal, so tau_max = 0 (Tresca reads 0) and every Mises difference is zero (sigma\u2032 = 0) — neither ever predicts yield under balanced squeeze. Rankine alone reads the pressure itself and wrongly predicts failure; Bridgman\u2019s experiments side with Tresca and Mises.' },
      { q: 'A pure shear of tau = 100 MPa reads what equivalent stress under von Mises?',
        options: ['100 MPa', '173.205081 MPa', '50 MPa', '141.421356 MPa', '200 MPa'],
        answer: 1,
        explain: 'In pure shear the principals are tau, 0, −tau, so sigma\u2032 = sqrt(0.5[tau² + tau² + 4·tau²]) = tau·sqrt(3) = 173.205081 for tau = 100. The hidden 45-degree tension-compression pair is why torsion stresses read 1.732× bigger under Mises than on the element.' },
      { q: 'State C (sigma_x = 80, tau_xy = 30) has a Mohr circle of what radius?',
        options: ['50 EXACT', '40 EXACT', '30 EXACT', '70 EXACT', '55 EXACT'],
        answer: 0,
        explain: 'Center = 80/2 = 40; radius = sqrt(40² + 30²) = 50 EXACT — the 3-4-5 triangle arriving through Mohr geometry. The principals read 40 + 50 = 90 and 40 − 50 = −10, and tau_max is the radius itself.' },
      { q: 'Which theory prices ductile steel most accurately, per the experiments?',
        options: ['Rankine', 'von Mises', 'Tresca', 'Mohr\u2019s circle alone', 'they are all identical'],
        answer: 1,
        explain: 'The distortion-energy theory (von Mises, 1913) matches the ductile yield experiments best — it is the default of modern solvers. Tresca is the conservative companion (inscribed hexagon, at most 15.470054% safe-side), and Rankine is the brittle camp\u2019s lens, not the ductile verdict.' },
      { q: 'At pure shear, where do Tresca and von Mises place the register steel\u2019s yield?',
        options: ['100 and 100', '125 and 125', '173.205081 and 173.205081', '125 and 200', '125 EXACT and 144.337567'],
        answer: 4,
        explain: 'Tresca yields at tau = S_yt/2 = 125 EXACT; von Mises at tau = S_yt/sqrt(3) = 144.337567. The ratio is sqrt(3)/2 = 0.866025 — Tresca sits 15.470054% lower, the maximum of the bounded conservative gap, and pure shear is exactly where it lives.' },
    ] },

    /* ==================== section 8: the exercises ==================== */
    { kind: 'exercises', title: 'Practice — seat 2.2', sets: [
      { level: 'L1', questions: [
        { q: 'A state reads sigma_1 = 60, sigma_3 = 20. Price its Tresca max shear.',
          solution: [
            'Sol. The formula: tau_max = (sigma_max − sigma_min)/2.',
            'Now, (60 − 20)/2 = 20 MPa.',
            'So, on the register steel the margin would be 250 ÷ 20 = 12.5 — the state is barely working.',
            'Hence the reading: the slide between the biggest and smallest arrows is one-third of the biggest arrow here.',
            '\u2234 tau_max = 20 MPa — two arrows in, one honest slide out.',
          ], answer: 'tau_max = (60 − 20)/2 = 20 MPa.' },
        { q: 'Restate the uniaxial identity in your own words and verify it on sigma = 40.',
          solution: [
            'Sol. The identity: in uniaxial tension, sigma\u2032 (Mises) EQUALS the applied sigma.',
            'Now, verify: principals (40, 0, 0); sigma\u2032 = sqrt(0.5[40² + 0 + 40²]) = sqrt(0.5 × 3200) = sqrt(1600) = 40 EXACT.',
            'So, Tresca reads (40 − 0)/2 = 20 — the same state in shear currency.',
            'Hence all three lenses are calibrated at uniaxial: 40 / 20 / 40 — the formulas were built for it.',
            '\u2234 The identity holds: sigma\u2032 = sigma in uniaxial, verified at 40 EXACT.',
          ], answer: 'sigma\u2032 = sqrt(1600) = 40 EXACT equals the applied sigma — the uniaxial identity verified.' },
        { q: 'Walk the plane-stress Mises shortcut on sigma_x = 50, tau_xy = 20.',
          solution: [
            'Sol. The shortcut: sigma\u2032 = sqrt(sigma_x² + 3·tau_xy²) (for sigma_y = 0).',
            'Now, sqrt(50² + 3 × 20²) = sqrt(2500 + 1200) = sqrt(3700).',
            'So, sigma\u2032 = 60.827625 MPa.',
            'Hence the margin on the register steel: 250 ÷ 60.827625 = 4.109801.',
            '\u2234 The shortcut prices the combined state in one sqrt — no principals needed first.',
          ], answer: 'sigma\u2032 = sqrt(3700) = 60.827625 MPa; n = 4.109801 on S_yt = 250.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Price State A (uniaxial 100) under all three theories with margins.',
          solution: [
            'Sol. Rankine: the biggest principal = 100; n = 250 ÷ 100 = 2.5.',
            'Now, Tresca: (100 − 0)/2 = 50; n = 250 ÷ 50 = 5 EXACT.',
            'So, von Mises: the uniaxial identity gives 100 EXACT; n = 2.5.',
            'Hence the receipt: 100 / 50 / 100 EXACT with margins 2.5 / 5 EXACT / 2.5.',
            '\u2234 At uniaxial all lenses are calibrated — Tresca\u2019s 5 is shear currency, not a disagreement.',
          ], answer: 'State A: Rankine 100 (n 2.5), Tresca 50 (n 5 EXACT), Mises 100 EXACT (n 2.5).' },
        { q: 'Price State B (pure shear 100) under all three theories with margins.',
          solution: [
            'Sol. The hidden principals: (100, 0, −100).',
            'Now, Rankine: 100; Tresca: (100 − (−100))/2 = 100; Mises: 100·sqrt(3) = 173.205081.',
            'So, the margins: 2.5 / 2.5 / 250 ÷ 173.205081 = 1.443375 (= 2.5/sqrt(3)).',
            'Hence the honest note: Mises reads 1.732× the applied shear — pure shear is the theories\u2019 loudest split.',
            '\u2234 Receipt: 100 / 100 / 173.205081 with n = 2.5 / 2.5 / 1.443375.',
          ], answer: 'State B: 100 / 100 / 173.205081, margins 2.5 / 2.5 / 1.443375 — the loudest split.' },
        { q: 'Build State C\u2019s Mohr circle (sigma_x = 80, tau_xy = 30) and read its principals.',
          solution: [
            'Sol. Center: 80/2 = 40.',
            'Now, radius: sqrt(40² + 30²) = 50 EXACT — the 3-4-5 triangle.',
            'So, sigma_1 = 40 + 50 = 90 EXACT; sigma_2 = 40 − 50 = −10 EXACT.',
            'Hence tau_max = the radius = 50 EXACT — ready for Tresca without another stroke.',
            '\u2234 Center, radius, ends: 40 / 50 / (90, −10) — the state\u2019s skeleton in three steps.',
          ], answer: 'Center 40, radius 50 EXACT, principals 90 and −10, tau_max 50 EXACT.',
          figures: [{ caption: 'the Mohr walk: center, radius, two ends — State C from two numbers to two principals', svg: mdHS1() }] },
      ] },
      { level: 'L3', questions: [
        { q: 'Price State C fully under all three theories with margins.',
          solution: [
            'Sol. Rankine: sigma_1 = 90; n = 250 ÷ 90 = 2.777778.',
            'Now, Tresca: (90 − (−10))/2 = 50 EXACT; n = 5 EXACT.',
            'So, von Mises: sqrt(0.5[90² + 10² + 100²]) = sqrt(9100) = 95.393920; n = 2.620712.',
            'Hence the cross-check: the plane-stress form sqrt(80² + 3 × 30²) = sqrt(6400 + 2700) = sqrt(9100) — the same number.',
            '\u2234 Receipt: 90 / 50 EXACT / 95.393920 with n = 2.777778 / 5 EXACT / 2.620712 — three lenses, one state, first honest spread.',
          ], answer: 'State C: 90 / 50 EXACT / 95.393920, margins 2.777778 / 5 EXACT / 2.620712.' },
        { q: 'Price State D (100, 100, 0) and name what the equal share contributes.',
          solution: [
            'Sol. Rankine: 100; n = 2.5.',
            'Now, Tresca: (100 − 0)/2 = 50 EXACT; n = 5 EXACT.',
            'So, von Mises: sqrt(0.5[0 + 100² + 100²]) = 100 EXACT; n = 2.5 — identical to uniaxial 100.',
            'Hence the beat: the equal 100/100 hydrostatic share contributes NOTHING to distortion — volume change is free.',
            '\u2234 Receipt: 100 / 50 EXACT / 100 with n = 2.5 / 5 EXACT / 2.5 — the hydrostatic part invisible.',
          ], answer: 'State D: 100 / 50 EXACT / 100, margins 2.5 / 5 EXACT / 2.5 — the equal share invisible to Tresca and Mises.' },
        { q: 'Verify the bounded gap: compute the Tresca/Mises disagreement at pure shear on our register.',
          solution: [
            'Sol. Tresca\u2019s pure-shear yield: S_yt/2 = 125 EXACT.',
            'Now, Mises\u2019s: S_yt/sqrt(3) = 144.337567.',
            'So, the ratio: 125 ÷ 144.337567 = sqrt(3)/2 = 0.866025.',
            'Hence the gap: (144.337567 − 125)/125 = 15.470054% — Tresca predicts yield this much earlier.',
            '\u2234 The conservative tax is EXACTLY bounded: 2/sqrt(3) − 1 = 15.470054%, maximum at pure shear, zero at the corners.',
          ], answer: '125 EXACT vs 144.337567; ratio sqrt(3)/2 = 0.866025; the gap 15.470054% — the bounded conservative tax.',
          figures: [{ caption: 'the spread receipt: where the theories agree, where Tresca reads half, and the 15.470054% pure-shear gap', svg: mdHS2() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Price the hydrostatic witness (200, 200, 200) and give the honest verdict.',
          solution: [
            'Sol. Tresca: (200 − 200)/2 = 0 EXACT — no slide anywhere.',
            'Now, von Mises: every difference zero, sigma\u2032 = 0 EXACT — no shape change anywhere.',
            'So, Rankine: 200 EXACT — alone predicting failure.',
            'Hence the verdict: Bridgman\u2019s pressure experiments show metals surviving balanced squeeze far beyond Rankine\u2019s verdict — the ductile theories are right.',
            '\u2234 Receipt: 0 / 0 / 200 — and the experiments side with the zeros: metals yield to shape change, not to balanced squeeze.',
          ], answer: 'The hydrostatic witness reads 0 / 0 / 200; the experiments side with Tresca and Mises — Rankine breaks where metals hold.' },
        { q: 'Essay: choose the theory for two new jobs — a ductile shaft under bending plus torsion, and a gray-iron bracket in tension.',
          solution: [
            'Sol. The shaft: ductile steel, a mixed state — von Mises is the winner; file sigma\u2032 and its margin.',
            'Now, the hand check on the same shaft: Tresca via the Mohr circle — bounded conservative, never outside Mises.',
            'So, the bracket: brittle gray iron, tension-dominated — Rankine\u2019s single-arrow reading (Mohr\u2019s cousin) is the honest lens.',
            'Hence the law: the MATERIAL\u2019s camp chooses the lens — flow camp gets distortion energy, crack camp gets the biggest arrow.',
            '\u2234 Two jobs, two lenses — and the choice is the camp\u2019s, made once, carried every time.',
          ], answer: 'Shaft: von Mises (Tresca companion). Bracket: Rankine/Mohr. The material\u2019s camp chooses the lens.' },
        { q: 'Essay: what does the Mohr circle buy that the formulas alone do not?',
          solution: [
            'Sol. The circle is a DRAWING: center, radius, two ends — the state\u2019s geometry visible.',
            'Now, it prices every plane at once: any cut through the part has its normal-and-shear pair ON the circle.',
            'So, the 45-degree max-shear planes, the principals, and the zero-shear planes are all read off one figure.',
            'Hence the buy: errors become visible (a radius that misses the 3-4-5 pattern looks wrong), and the state\u2019s character — tension-led or shear-led — shows at a glance.',
            '\u2234 The formulas compute the verdict; the circle shows WHY — and drawings catch slips that formulas hide.',
          ], answer: 'The circle buys the state\u2019s geometry: every plane\u2019s pair visible at once, slips catchable by eye, and the state\u2019s character legible in one figure.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Essay: the hexagon inside the ellipse — where they agree, where they split, why Tresca survives.',
          solution: [
            'Sol. They agree EXACTLY at the six uniaxial corners — the calibration points every theory must hit.',
            'Now, between the corners Tresca\u2019s hexagon stays INSIDE the Mises ellipse: Tresca predicts yield earlier.',
            'So, the split is biggest at pure shear: the 15.470054% gap, exact and bounded.',
            'Hence Tresca survives because its error is one-sided (safe) and small (never more than the bound) — a hand tool with a guarantee.',
            '\u2234 A conservative fence inside the true one: tight enough to be safe, close enough to be honest.',
          ], answer: 'Agreement at six corners; the split bounded at 15.470054% at pure shear; Tresca survives as the one-sided, bounded hand tool.' },
        { q: 'Essay: why the hydrostatic caveat matters for the honest designer.',
          solution: [
            'Sol. Every theory is a model with a domain where it has been tested.',
            'Now, near-balanced states (deep squeeze, interference fits, hydraulic chambers) sit at the models\u2019 edge.',
            'So, there Rankine overpredicts failure and the ductile theories read near-zero — the honest move is knowing which regime the part lives in.',
            'Hence the caveat: trust the theories where the state has a real spread (a dominant biggest arrow), question them where the spread vanishes.',
            '\u2234 Models are honest only inside their evidence \u2014 the designer\u2019s job is knowing where the evidence ends.',
          ], answer: 'The caveat: the theories are tested where the state has spread; near-balanced hydrostatic states are the models\u2019 edge — read them with suspicion.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the seat as an examiner: restate the four-state receipt and hand the reader to 2.3.',
          solution: [
            'Sol. The receipt: A 100/50/100 EXACT; B 100/100/173.205081; C 90/50 EXACT/95.393920; D 100/50 EXACT/100.',
            'Now, the margins on S_yt = 250: 2.5/5/2.5, 2.5/2.5/1.443375, 2.777778/5/2.620712, 2.5/5/2.5.',
            'So, the spread: zero at uniaxial, maximum 15.470054% at pure shear, the hexagon inside the ellipse.',
            'Hence the hydrostatic honesty: 0/0/200 with Bridgman\u2019s verdict — models have domains.',
            '\u2234 Seat 2.3 adds the last ingredient: GEOMETRY — the notch that piles the stress up and the ductile mercy that forgives it.',
          ], answer: 'Four states priced, the spread bounded, the hydrostatic caveat carried. On to 2.3 — the geometry tax and the mercy.',
        },
      ] },
    ] },
  ],
}

export default lessonMd202
