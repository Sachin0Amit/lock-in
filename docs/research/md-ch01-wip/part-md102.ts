import type { Block, Lesson } from '../../../types'

// seat 1.2 (md102), ENG RUN 54 — machine-design ch.1 'The Design Process and Its
// Codes', lesson 'Factor of Safety Priced Honestly'. Born ELI5 (the voice law of
// docs/project/ELI5_PEDAGOGY.md): tiny sentences, home-first analogies (the
// umbrella and the forecast, the lunchbox and the extra snack), name-and-gloss
// at first use, warm coach — while every definition callout keeps its formal
// opening and every solution keeps the Cengage staircase (Sol. → Now, → So, →
// Hence → ∴), no step numbers.
// REGISTER digest (scripts/pin_check_md1.py, 87/87 ALL GREEN — M2 + M7):
//   the register steel: S_yt = 250 MPa declared; ductile static n = 2 gives
//   sigma_w = 250/2 = 125 MPa EXACT; shear by the Tresca half-yield:
//   tau_y = 125 MPa EXACT, tau_w = 62.5 MPa EXACT.
//   witness 1, the tie audit (ductile static): P = 24 kN, A_req = 192 mm² EXACT,
//   d_req = 15.635280 mm → preferred 16 mm, A_act = 64·pi = 201.061930 mm²,
//   sigma_act = 375/pi = 119.366207 MPa, n_act = 2·pi/3 = 2.094395.
//   witness 2 (brittle): S_ut = 200 MPa, sigma_work = 40 MPa → n = 5 EXACT —
//   brittle prices the ULTIMATE and takes the BIGGER n.
//   witness 3 (shock): n = 4 → sigma_w = 62.5 MPa EXACT → A = 24000/62.5 =
//   384 mm² EXACT → d_req = 22.111626 mm → preferred 25 mm.
//   witness 4 (design factor): nd = 1.4 on the LOAD → P_design = 33.6 kN EXACT,
//   A_nd = 268.8 mm² EXACT, d_nd = 18.499913 mm → preferred 20 mm; the real
//   load reads sigma_real = 89.285714 MPa and n_real = 2.8 EXACT — the identity
//   n_real = n_static × nd = 2 × 1.4 EXACT.
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every
// drawing below are OURS; no book figure or example appears here.

// ------------------------------------------------------------------
// helper family mdE — palette c622, font f622 (seat 1.2 only)
// ------------------------------------------------------------------
const c622 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#2f5f5c', amber: '#b45309', violet: '#6d28d9', red: '#b91c1c', blue: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff', cream: '#f8fafc', mint: '#eef4f2' }
const f622 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdESvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdETxt = (x: number, y: number, s: string, size = 13, color = c622.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f622 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdEHalo = (x: number, y: number, s: string, size = 13, color = c622.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f622 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3.2" stroke-linejoin="round">' + s + '</text>'
const mdELine = (x1: number, y1: number, x2: number, y2: number, color = c622.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdERect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c622.ink, sw = 1.6, rx = 0): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + '/>'
const mdECirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c622.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdEDot = (x: number, y: number, color = c622.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdEArrow = (x1: number, y1: number, x2: number, y2: number, color = c622.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdELine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdEPoly = (pts: [number, number][], color = c622.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdEPill = (cx: number, cy: number, s: string, size = 11, color = c622.ink): string => {
  const w = s.length * size * 0.52 + 28
  return '<rect x="' + (cx - w / 2) + '" y="' + (cy - size * 1.15) + '" width="' + w + '" height="' + size * 2.3 + '" rx="' + size * 1.15 + '" fill="' + c622.mint + '" stroke="' + c622.teal + '" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy + size * 0.42) + '" font-family="' + f622 + '" font-size="' + size + '" fill="' + color + '" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
}

// ------------------------------------------------------------------
// body figure F1 — the margin picture
// ------------------------------------------------------------------
const mdEF1 = (): string => {
  const g: string[] = []
  g.push(mdEHalo(400, 24, 'THE MARGIN PICTURE — STRENGTH 250 MPa ABOVE, WORKING 125 MPa BELOW, n = 2 EXACT', 11.5, c622.ink))
  // the ground line
  g.push(mdELine(100, 380, 700, 380, c622.ink, 2.5))
  // the strength bar
  g.push(mdERect(150, 180, 110, 200, c622.teal, c622.teal, 1.5))
  g.push(mdEHalo(205, 168, 'strength S_yt = 250 MPa', 11, c622.tealInk))
  // the working-stress bar
  g.push(mdERect(360, 280, 110, 100, c622.amber, c622.amber, 1.5))
  g.push(mdEHalo(415, 268, 'working stress σ = 125 MPa', 11, c622.amber))
  // dashed guides and right-edge values
  g.push(mdELine(265, 180, 650, 180, c622.teal, 1.4, '5 4'))
  g.push(mdELine(475, 280, 650, 280, c622.amber, 1.4, '5 4'))
  g.push(mdEHalo(656, 174, '250 MPa', 10, c622.tealInk, 'end'))
  g.push(mdEHalo(656, 296, '125 MPa', 10, c622.amber, 'end'))
  // the n bracket between the two levels
  g.push(mdEArrow(560, 186, 560, 274, c622.violet, 2.4))
  g.push(mdEHalo(570, 232, 'the gap: n = 250/125 = 2 EXACT', 10.5, c622.violet, 'start'))
  g.push(mdEHalo(570, 252, 'one more working stress of headroom', 10, c622.violet, 'start'))
  // bottom reading
  g.push(mdEHalo(400, 402, 'the margin S − σ_w = 250 − 125 = 125 MPa is the room between the two bars', 10, c622.mid))
  g.push(mdEPill(400, 426, 'n counts how many working stresses stack up to the strength — here exactly two', 11))
  return mdESvg(800, 456, 'The margin picture: a tall teal bar for the strength of 250 megapascals stands beside a shorter amber bar for the working stress of 125 megapascals; the violet bracket between the two tops is the margin of 125 megapascals, and the ratio 250 over 125 lands on exactly 2, the factor of safety of the register.', g)
}

// ------------------------------------------------------------------
// body figure F2 — the n = S/σ see-saw panel
// ------------------------------------------------------------------
const mdEF2 = (): string => {
  const g: string[] = []
  g.push(mdEHalo(400, 24, 'THE RATIO n = S/σ DRAWN AS A SEE-SAW — THE PLANK RESTS LEVEL AT n = 2 EXACT', 11.5, c622.ink))
  // the two route panels
  const panel = (x: number, title: string, l1: string, l2: string, col: string) => {
    g.push(mdERect(x, 56, 250, 96, c622.cream, c622.sep, 1.5, 8))
    g.push(mdEHalo(x + 125, 80, title, 10.5, col))
    g.push(mdETxt(x + 125, 106, l1, 11, c622.ink, 'middle', '700'))
    g.push(mdETxt(x + 125, 130, l2, 10, c622.mid))
  }
  panel(40, 'the audit route — after the part exists', 'n = S/σ — measure, then divide', 'the real stress graded against the strength', c622.teal)
  panel(510, 'the design route — before the part exists', 'σ_w = S/n — choose n, permit', 'the chosen price written on the drawing', c622.amber)
  // the see-saw: plank, boxes, fulcrum
  g.push(mdELine(180, 300, 620, 300, c622.teal, 5))
  g.push(mdERect(140, 236, 110, 64, c622.panel, c622.ink, 2, 6))
  g.push(mdETxt(195, 262, 'S = 250 MPa', 11.5, c622.ink))
  g.push(mdETxt(195, 284, 'the strength end', 10, c622.mid))
  g.push(mdERect(550, 236, 110, 64, c622.panel, c622.ink, 2, 6))
  g.push(mdETxt(605, 262, 'σ = 125 MPa', 11.5, c622.ink))
  g.push(mdETxt(605, 284, 'the working end', 10, c622.mid))
  g.push('<polygon points="400,388 366,300 434,300" fill="' + c622.panel + '" stroke="' + c622.ink + '" stroke-width="2"/>')
  g.push(mdEHalo(400, 412, 'n = S/σ = 250/125 = 2 EXACT — the plank rests level', 11, c622.ink))
  g.push(mdEHalo(400, 440, 'same division, two directions: audit after, design before', 10, c622.mid))
  return mdESvg(800, 456, 'The ratio drawn as a see-saw: a plank rests level on a fulcrum with the strength of 250 megapascals on one end and the working stress of 125 megapascals on the other, balancing at exactly 2; two side panels name the audit route that measures after the part exists and the design route that permits a stress before it exists.', g)
}

// ------------------------------------------------------------------
// body figure F3 — the ductile vs brittle witnesses
// ------------------------------------------------------------------
const mdEF3 = (): string => {
  const g: string[] = []
  g.push(mdEHalo(400, 24, 'TWO TEMPERAMENTS — DUCTILE STEEL WARNS BEFORE IT BREAKS, GRAY IRON JUST SNAPS', 11.5, c622.ink))
  // left panel: the ductile portrait
  g.push(mdERect(40, 44, 352, 300, c622.cream, c622.sep, 1.5, 8))
  g.push(mdEHalo(216, 66, 'ductile steel — it bows first', 11, c622.teal))
  g.push(mdEArrow(90, 320, 370, 320, c622.ink, 2))
  g.push(mdEArrow(90, 320, 90, 88, c622.ink, 2))
  g.push(mdETxt(240, 338, 'strain →', 10, c622.mid, 'start'))
  g.push(mdETxt(100, 100, 'stress ↑', 10, c622.mid, 'start'))
  g.push(mdEPoly([[90, 320], [140, 250], [190, 180], [215, 176], [240, 178], [290, 152], [320, 140], [336, 158], [352, 190]], c622.teal, 3))
  g.push(mdEDot(190, 180, c622.red, 5))
  g.push(mdEHalo(206, 208, 'yield — the warning starts', 10, c622.red, 'start'))
  g.push(mdEHalo(150, 130, 'S_yt = 250 MPa', 10.5, c622.tealInk))
  // right panel: the brittle portrait
  g.push(mdERect(408, 44, 352, 300, c622.cream, c622.sep, 1.5, 8))
  g.push(mdEHalo(584, 66, 'gray cast iron — it snaps', 11, c622.red))
  g.push(mdEArrow(458, 320, 738, 320, c622.ink, 2))
  g.push(mdEArrow(458, 320, 458, 88, c622.ink, 2))
  g.push(mdETxt(608, 338, 'strain →', 10, c622.mid, 'start'))
  g.push(mdETxt(468, 100, 'stress ↑', 10, c622.mid, 'start'))
  g.push(mdEPoly([[458, 320], [560, 240], [620, 180], [652, 130]], c622.red, 3))
  g.push(mdEPoly([[652, 130], [668, 152], [676, 118]], c622.red, 2.4))
  g.push(mdEHalo(646, 210, 'fracture — no warning', 10, c622.red, 'start'))
  g.push(mdEHalo(560, 110, 'S_ut = 200 MPa', 10.5, c622.amber))
  // captions and the law
  g.push(mdEHalo(216, 370, 'bend it, it bows — you see failure coming', 10, c622.tealInk))
  g.push(mdEHalo(584, 370, 'snap — like a biscuit, no notice at all', 10, c622.red))
  g.push(mdEPill(400, 402, 'the temperament sets the price: ductile reads S_yt at n = 2 static; brittle reads S_ut and pays n = 5 EXACT', 11))
  g.push(mdEHalo(400, 438, 'the bigger brittle n is not fear — it is the price of having no warning bell', 10, c622.mid))
  return mdESvg(800, 456, 'Two stress-strain portraits side by side: the ductile steel curve climbs, bows onto a yield plateau marked at 250 megapascals and keeps climbing before it tears, while the gray iron curve climbs straight to its ultimate of 200 megapascals and snaps with a jagged break and no warning.', g)
}

// ------------------------------------------------------------------
// body figure F4 — the four-witness panel
// ------------------------------------------------------------------
const mdEF4 = (): string => {
  const g: string[] = []
  g.push(mdEHalo(400, 24, 'THE FOUR WITNESSES — ONE LAW OF PRICING, FOUR HONEST RECEIPTS', 11.5, c622.ink))
  const panel = (x: number, name: string, lines: string[], verdict: string, col: string) => {
    g.push(mdERect(x, 52, 178, 252, c622.cream, c622.sep, 1.5, 8))
    g.push(mdEHalo(x + 89, 80, name, 10.5, col))
    lines.forEach((s, i) => g.push(mdETxt(x + 89, 108 + i * 24, s, 10, c622.ink)))
    g.push(mdERect(x + 20, 236, 138, 44, c622.mint, col, 1.6, 6))
    g.push(mdEHalo(x + 89, 264, verdict, 11, col, 'middle', '700'))
  }
  panel(20, 'witness 1 — the tie audit', ['P = 24 kN, σ_w = 125 MPa', 'A_req 192 mm² EXACT', 'bought 16 mm:', 'σ_act = 119.366207 MPa'], 'n_act = 2.094395', c622.teal)
  panel(210, 'witness 2 — brittle housing', ['gray iron, S_ut = 200 MPa', 'σ_work = 40 MPa', 'priced on the ULTIMATE', 'no yield warning given'], 'n = 5 EXACT', c622.amber)
  panel(400, 'witness 3 — the shock walk', ['the load may hide impact', 'n = 4 → σ_w = 62.5 MPa', 'A_req = 384 mm² EXACT', 'd 22.111626 → 25 mm'], 'n = 4 EXACT', c622.violet)
  panel(590, 'witness 4 — design factor', ['nd = 1.4 on the LOAD', 'P 24 → 33.6 kN EXACT', 'A 192 → 268.8 mm² EXACT', 'identity: 2 × 1.4'], 'n_real = 2.8 EXACT', c622.blue)
  g.push(mdEPill(400, 358, 'witnesses 1 and 4 are the same tie: the audit reads 2.094395, the inflated load reads 2.8 EXACT', 11))
  g.push(mdEHalo(400, 424, 'the bigger n for brittle and shock is honest pricing: no warnings, hidden loads — margin bought on purpose', 10, c622.mid))
  return mdESvg(800, 456, 'Four witness panels on one wall: the ductile tie audit reading 2.094395 after buying the 16 millimetre bar, the brittle housing priced on its ultimate strength at exactly 5, the shock walk paying exactly 4 with 384 square millimetres of area, and the design-factor walk landing on exactly 2.8, which is 2 times 1.4.', g)
}

// ------------------------------------------------------------------
// body figure F5 — the nd-on-load walk
// ------------------------------------------------------------------
const mdEF5 = (): string => {
  const g: string[] = []
  g.push(mdEHalo(400, 24, 'THE DESIGN-FACTOR WALK — nd = 1.4 ON THE LOAD, THE IDENTITY STAMPED 2.8 EXACT', 11.5, c622.ink))
  // left cross-section: the audited 16 mm tie (scale 6 px per mm)
  g.push(mdEHalo(170, 158, 'P = 24 kN, the real load', 10.5, c622.ink))
  g.push(mdECirc(170, 240, 48, c622.mint, c622.teal, 2.5))
  g.push(mdEHalo(170, 244, '16 mm', 11.5, c622.ink))
  g.push(mdEHalo(170, 314, 'the audit tie: A_act = 201.061930 mm²', 10, c622.tealInk))
  g.push(mdEHalo(170, 336, 'n_act = 2.094395', 11, c622.tealInk, 'middle', '700'))
  // right cross-section: the design 20 mm tie
  g.push(mdEHalo(610, 158, 'P_design = 33.6 kN EXACT', 10.5, c622.blue))
  g.push(mdECirc(610, 240, 60, c622.mint, c622.blue, 2.5))
  g.push(mdEHalo(610, 244, '20 mm', 11.5, c622.ink))
  g.push(mdEHalo(610, 324, 'the design tie: A_nd = 268.8 mm² EXACT', 10, c622.blue))
  g.push(mdEHalo(610, 346, 'n_real = 2.8 EXACT', 11, c622.blue, 'middle', '700'))
  // the two center arrows
  g.push(mdEArrow(300, 216, 480, 216, c622.amber, 2.4))
  g.push(mdEHalo(390, 204, 'P: 24 → 33.6 kN EXACT (× 1.4)', 10.5, c622.amber))
  g.push(mdEArrow(300, 268, 480, 268, c622.amber, 2.4))
  g.push(mdEHalo(390, 290, 'A: 192 → 268.8 mm² EXACT (× 1.4)', 10.5, c622.amber))
  // the identity stamp
  g.push(mdERect(210, 380, 380, 48, c622.mint, c622.blue, 2, 10))
  g.push(mdEHalo(400, 402, 'the identity: n_real = n_static × nd', 11, c622.ink))
  g.push(mdEHalo(400, 422, '= 2 × 1.4 = 2.8 EXACT', 11.5, c622.blue, 'middle', '700'))
  return mdESvg(800, 456, 'The design-factor walk: the audited 16 millimetre tie carrying the real 24 kilonewtons reads a factor of 2.094395; inflating the load to exactly 33.6 kilonewtons buys exactly 268.8 square millimetres and the preferred 20 millimetre tie, and the real load then measures exactly 2.8 — the stamped identity 2 times 1.4.', g)
}

// ------------------------------------------------------------------
// body figure F6 — the cost-vs-n trade-off sketch
// ------------------------------------------------------------------
const mdEF6 = (): string => {
  const g: string[] = []
  g.push(mdEHalo(400, 24, 'THE PRICE OF n — TWO HONEST CURVES AND THE PRICED MIDDLE (SCHEMATIC: TRENDS ONLY, NO DATA)', 11.5, c622.ink))
  // the priced middle zone behind the curves
  g.push('<rect x="350" y="96" width="120" height="274" fill="' + c622.teal + '" fill-opacity="0.08"/>')
  g.push(mdEHalo(410, 90, 'the priced middle: n = 2 to 4 for static steel', 10, c622.tealInk))
  // axes
  g.push(mdEArrow(120, 370, 730, 370, c622.ink, 2.2))
  g.push(mdEArrow(120, 370, 120, 80, c622.ink, 2.2))
  g.push(mdEHalo(430, 392, 'the chosen factor of safety n →', 10.5, c622.ink))
  g.push(mdEHalo(104, 96, 'the cost ↑', 10.5, c622.ink))
  // the two honest curves (declared schematic)
  const rise: [number, number][] = [[150, 360], [230, 348], [310, 326], [390, 292], [470, 244], [550, 182], [630, 112]]
  const fall: [number, number][] = [[150, 108], [230, 190], [310, 262], [390, 312], [470, 340], [550, 354], [630, 360]]
  g.push(mdEPoly(rise, c622.teal, 3))
  g.push(mdEPoly(fall, c622.red, 3))
  g.push(mdEHalo(560, 160, 'the cost of safety: weight, money, space', 10, c622.tealInk, 'start'))
  g.push(mdEHalo(160, 150, 'the cost of risk: the gamble', 10, c622.red, 'start'))
  g.push(mdEPill(400, 428, 'declared schematic — the curves show the tug between two honest costs; the choice is priced, never guessed', 11))
  return mdESvg(800, 456, 'A declared schematic sketch: the cost of safety rises with the chosen factor of safety while the cost of risk falls, the shaded priced middle sits near factors of 2 to 4 for static steel work, and the axes carry trends only with no measured data points.', g)
}

// ------------------------------------------------------------------
// solution figure S1 — the margin bar (for the L1 margin exercise)
// ------------------------------------------------------------------
const mdES1 = (): string => {
  const g: string[] = []
  g.push(mdEHalo(380, 22, 'THE MARGIN — S − σ_w = 250 − 125 = 125 MPa OF HEADROOM AT THE REGISTER', 11.5, c622.ink))
  // the full-strength bracket
  g.push(mdEHalo(380, 46, 'the strength S_yt = 250 MPa spans the whole bar', 10, c622.tealInk))
  g.push(mdELine(60, 56, 700, 56, c622.teal, 1.6))
  g.push(mdELine(60, 50, 60, 62, c622.teal, 1.6))
  g.push(mdELine(700, 50, 700, 62, c622.teal, 1.6))
  // the bar: working fill then margin fill
  g.push(mdERect(60, 84, 300, 40, c622.amber, c622.amber, 1.4))
  g.push(mdERect(360, 84, 300, 40, c622.mint, c622.teal, 1.6))
  g.push(mdELine(360, 84, 360, 124, c622.ink, 2))
  // tick readings
  g.push(mdEHalo(60, 146, '0 MPa', 10, c622.ink))
  g.push(mdEHalo(210, 146, 'σ_w = 125 MPa', 10, c622.amber))
  g.push(mdEHalo(360, 146, '125 MPa', 10, c622.ink))
  g.push(mdEHalo(660, 146, 'S = 250 MPa', 10, c622.tealInk))
  // the margin bracket underneath
  g.push(mdELine(360, 166, 700, 166, c622.teal, 1.6))
  g.push(mdELine(360, 160, 360, 172, c622.teal, 1.6))
  g.push(mdELine(700, 160, 700, 172, c622.teal, 1.6))
  g.push(mdEHalo(530, 188, 'the margin the surprises spend: scatter, overshoot, drift, wear', 10, c622.tealInk))
  g.push(mdEHalo(380, 210, 'n = 2 means the working stress sits exactly half-way down the strength bar', 10, c622.mid))
  return mdESvg(760, 224, 'The margin bar: the full strength of 250 megapascals spans the bar, the working stress of 125 megapascals fills the left half, and the right half is the margin of 125 megapascals of headroom that scatter, overshoot, drift and wear are allowed to spend.', g)
}

// ------------------------------------------------------------------
// solution figure S2 — the nd identity sketch (for the L3 identity exercise)
// ------------------------------------------------------------------
const mdES2 = (): string => {
  const g: string[] = []
  g.push(mdEHalo(380, 22, 'THE IDENTITY — nd ON THE LOAD MULTIPLIES n BY THE SAME nd', 11.5, c622.ink))
  // three boxes: promise, choice, measured truth
  g.push(mdERect(50, 64, 200, 70, c622.cream, c622.teal, 1.8, 8))
  g.push(mdEHalo(150, 90, 'the promise', 10.5, c622.teal))
  g.push(mdETxt(150, 114, 'n_static = 2', 11.5, c622.ink, 'middle', '700'))
  g.push(mdERect(280, 64, 200, 70, c622.cream, c622.amber, 1.8, 8))
  g.push(mdEHalo(380, 90, 'the choice', 10.5, c622.amber))
  g.push(mdETxt(380, 114, 'nd = 1.4 on the LOAD', 11.5, c622.ink, 'middle', '700'))
  g.push(mdERect(510, 64, 200, 70, c622.cream, c622.blue, 1.8, 8))
  g.push(mdEHalo(610, 90, 'the measured truth', 10.5, c622.blue))
  g.push(mdETxt(610, 114, 'n_real = 2.8 EXACT', 11.5, c622.ink, 'middle', '700'))
  g.push(mdEArrow(252, 99, 278, 99, c622.mid, 2.2))
  g.push(mdEArrow(482, 99, 508, 99, c622.mid, 2.2))
  // the reading underneath
  g.push(mdEHalo(380, 172, 'P_design = nd × P inflates the load; the area follows; the real stress falls by nd', 10.5, c622.ink))
  g.push(mdEHalo(380, 200, 'n_real = n_static × nd = 2 × 1.4 = 2.8 EXACT — the factors multiply, never add', 11, c622.blue, 'middle', '700'))
  g.push(mdEHalo(380, 226, 'witness 4, restated: the audit after the part exists proves the multiplication', 10, c622.mid))
  return mdESvg(760, 240, 'The identity sketch: a promise box of static factor 2, a choice box inflating the load by 1.4, and a measured truth box of exactly 2.8, chained by arrows, with the sentence underneath stating that the factors multiply and never add.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonMd102: Lesson = {
  id: 'md-factor-of-safety-priced',
  number: '1.2',
  title: 'Factor of Safety Priced Honestly',
  concepts: [
    'factor of safety',
    'allowable stress',
    'working stress',
    'yield strength',
    'ultimate strength',
    'design factor',
    'uncertainty',
    'reliability',
    'margin',
  ],
  objectives: [
    'State n = S/σ with the ductile/brittle strength switch so you can price any part honestly.',
    'Run the design route σ_w = S/n so you can turn a chosen n into a permitted stress and an area.',
    'Audit a bought part (A_act, σ_act, n_act) so you can prove the rounding bought margin.',
    'Apply the design factor nd on the load and the identity n_real = n_static × nd so you can promise and then measure safety.',
    'Recite the uncertainty ladder and the cost truth so you can defend your chosen n as priced, never guessed.',
  ],
  prerequisites: ['md-design-process-and-codes'],
  sources: ['eng-md-ch1-shigley-toc', 'eng-md-ch1-khurmi-considerations', 'eng-md-ch1-fos-web', 'gate-2026-me-syllabus'],
  blocks: [
    { kind: 'para', text: 'Take an umbrella out because the forecast says rain, and the day stays dry — you carried extra for nothing, and nothing bad happened. Leave it home because the sky looks friendly, and a storm finds you — you carried nothing when everything was needed. Safety works exactly like that umbrella: it is not a feeling, it is a price. You pay a little extra — extra metal here, extra rope there — because the world can surprise the drawing. This lesson prices that extra honestly. The machine-design word for it is the factor of safety, written n. The last seat walked the design process and its codes; this seat asks the question every drawing must answer before anyone cuts metal: how strong is strong enough? We answer it four times, with four witnesses — a ductile tie bar, a brittle housing, a shock-loaded twin of the tie, and a design-factor walk — and every witness pays with numbers you can check to six decimals.' },
    { kind: 'heading', text: 'The ratio that prices safety' },
    { kind: 'para', text: 'Two words carry the whole seat, and they are not the same word. Strength is what the material can take: pull on a steel coupon in a lab and it fights back until it yields — starts to stretch and will not spring back — and finally breaks. Stress is what the part is actually asked to take: the load spread over the area that carries it. Strength lives in the material; stress lives in the job. Safety is the comparison of the two, and the comparison is a division. Ask how many times over the part could take its own job, and you have asked for the factor of safety: n = S/σ — the strength divided by the working stress. In five-year-old words: if your wagon can haul ten bricks and you load five, the wagon lives at half its strength, and the count — ten divided by five, which is two — is the factor of safety. Can you feel why counting beats guessing? The count can be audited; the guess cannot.' },
    { kind: 'callout', tone: 'definition', title: 'The factor of safety, formally and in five-year-old words', text: 'The FACTOR OF SAFETY is said to be the ratio of the material\u2019s strength — the yield strength S_yt for a ductile material, the ultimate strength S_ut for a brittle one — to the working stress the part actually carries: n = S/σ. At the register steel (S_yt = 250 MPa) carrying σ = 125 MPa, n = 250/125 = 2 EXACT. In five-year-old words: count how many of the loads the part really feels would snap it; that count is n. Two means it could take two. The count is the whole safety story in one division.' },
    { kind: 'figure', caption: 'fig 1.2.1 — the margin picture: the strength bar of 250 MPa stands beside the working-stress bar of 125 MPa at the register price n = 2; the bracket names the gap — one full working stress of headroom, the margin S − σ_w = 125 MPa.', svg: mdEF1() },
    { kind: 'para', text: 'One division, two directions, and the direction depends on WHEN you ask. Ask after the part exists — the tie is bought, the load is real — and you audit: measure the real stress σ the part carries, divide the strength by it, and read the factor of safety n = S/σ. Ask before the part exists — nothing is bought yet, only a drawing — and you design: choose n first, divide the strength by your chosen n, and permit that stress on the drawing: σ_w = S/n. Same division, opposite arrows. The audit reads the truth after the fact; the design sets the rule before the fact. And the two must meet: a part built to σ_w = S/n should, audited on its real load, read an n at least as big as the one you chose. When it reads bigger — as our witnesses will — the difference is the margin the rounding and the preferred sizes quietly paid for. Keep the two arrows apart in your head and the whole subject stays honest.' },
    { kind: 'figure', caption: 'fig 1.2.2 — the ratio n = S/σ drawn as a see-saw: strength 250 MPa on one end, working stress 125 MPa on the other, the plank level at n = 2 EXACT; the side panels name the audit route (after the part exists) and the design route σ_w = S/n (before).', svg: mdEF2() },
    { kind: 'callout', tone: 'definition', title: 'The working stress, formally and in five-year-old words', text: 'The WORKING STRESS is said to be the stress the finished part carries in service — computed from the real load and the real area after the part exists, never from the wishful sketch. For the witness-1 tie it is σ_act = 119.366207 MPa on the bought 16 mm bar. In five-year-old words: the backpack really weighs what it weighs on the walk home — the working stress is what the strap really feels, not what the label promised.' },
    { kind: 'callout', tone: 'definition', title: 'The allowable stress, formally and in five-year-old words', text: 'The ALLOWABLE STRESS is said to be the stress the designer permits at the drawing stage: σ_w = S/n. At the register, choosing n = 2 on S_yt = 250 MPa permits σ_w = 125 MPa EXACT. In five-year-old words: the rule of the game set before play begins — the snack box may hold up to the line drawn on it, and the line is the strength cut into n equal shares. The part never knows the line exists; the drawing does.' },
    { kind: 'heading', text: 'The register: one steel, one price' },
    { kind: 'para', text: 'Now fix the materials and the numbers this whole chapter uses. The register steel is declared with S_yt = 250 MPa — the yield strength, the stress where ductile steel starts to stretch and will not spring back. Static ductile work is priced at n = 2, the classic promise: the part carries at most half its yield strength on an ordinary day. The design route then permits σ_w = S/n = 250/2 = 125 MPa EXACT. Shear gets its own courtesy call: Tresca\u2019s rule says yielding in shear starts at half the yield stress, so τ_y = 125 MPa EXACT, and the permitted shear at n = 2 is τ_w = 62.5 MPa EXACT. Keep the four numbers warm — 250, 125, 125, 62.5 — because every witness in this seat walks through them and the exercises price every step again. When this seat hands off to seat 1.3, these same numbers will become diameters, pin sizes and beam sections.' },
    { kind: 'example', title: 'The register walk: from n = 2 to the permitted stresses, both temperaments of loading', steps: [
      'Sol. Declare the register steel: S_yt = 250 MPa, and choose the static ductile price n = 2.',
      'Now, the design route: σ_w = S/n = 250/2 = 125 MPa EXACT — the drawing permits 125 and no more.',
      'So, the shear reading by Tresca: yielding in shear starts at half the yield stress, τ_y = 125 MPa EXACT, so the permitted shear is τ_w = τ_y/n = 125/2 = 62.5 MPa EXACT.',
      'Hence the margin: S − σ_w = 250 − 125 = 125 MPa of headroom — the gap figure 1.2.1 draws.',
      '∴ σ_w = 125 MPa EXACT, τ_w = 62.5 MPa EXACT, margin 125 MPa — the register prices are set.',
    ], answer: 'σ_w = 250/2 = 125 MPa EXACT; by Tresca τ_y = 125 MPa EXACT so τ_w = 62.5 MPa EXACT at n = 2; the margin S − σ_w = 125 MPa of headroom.' },
    { kind: 'heading', text: 'Witness one — the ductile tie, bought and audited' },
    { kind: 'para', text: 'Witness one is a tie bar in the register steel, promised a steady pull P = 24 kN — a static, ductile job, so the price is n = 2 and the permitted stress is σ_w = 125 MPa. The drawing asks its first honest question: what area carries 24000 N at 125 MPa? Divide: A_req = P/σ_w = 24000/125 = 192 mm² EXACT. A round bar of that area would need d_req = √(4A/π) = √(4·192/π) = 15.635280 mm — and no catalogue sells a 15.635280 millimetre bar. Bars come in preferred sizes, whole and half millimetres that toolrooms actually stock, so the drawing takes the next one up: 16 mm. That single rounding is the quiet hero of the audit that follows, and it is why the seat\u2019s first witness is worth two paragraphs and one example: buying a part is not the end of the arithmetic, it is the start of the truth.' },
    { kind: 'para', text: 'Buy the 16 mm bar and the real area is A_act = π·8² = 64π = 201.061930 mm² — about 4.7 percent richer than the 192 the arithmetic asked for. Now audit it honestly: the real stress is σ_act = 24000/201.061930 = 119.366207 MPa, a little under the permitted 125. The real factor of safety is n_act = 250/119.366207 = 2.094395 — above the promised 2. Read what happened, because it is the whole philosophy of preferred sizes in three lines: the design said at least 2; the rounding paid extra; the audit confirms 2.094395. Nobody mourns the extra 4.7 percent of steel, because margin is the product the customer actually buys. The audit is a gate, not a garnish — had the shelf stocked only a 15 mm bar, the audit would read below 2 and the designer must walk to the next size, not shrug.' },
    { kind: 'example', title: 'The witness-1 audit: buy 16 mm, then read the real factor', steps: [
      'Sol. The load and the price: P = 24 kN = 24000 N and σ_w = 125 MPa, so A_req = 24000/125 = 192 mm² EXACT.',
      'Now, the diameter: d_req = √(4A/π) = √(4·192/π) = 15.635280 mm, and the catalogue speaks in preferred sizes: buy the 16 mm bar.',
      'So, the bought area: A_act = π·8² = 64π = 201.061930 mm² — about 4.7 percent richer than the requirement.',
      'Hence the audit: σ_act = 24000/201.061930 = 119.366207 MPa, under the permitted 125, and n_act = 250/119.366207 = 2.094395 ≥ 2 — the rounding bought the margin.',
      '∴ A_req 192 mm² EXACT → d_req 15.635280 → bought 16 mm → A_act 201.061930 mm² → σ_act 119.366207 MPa → n_act 2.094395.',
    ], answer: 'Buy d = 16 mm: A_act = 201.061930 mm², σ_act = 119.366207 MPa, n_act = 2.094395 ≥ 2 — the preferred size quietly paid extra safety.' },
    { kind: 'heading', text: 'Witness two — the brittle housing pays for silence' },
    { kind: 'para', text: 'Witness two lives in a different temperament. A gray cast-iron housing carries σ_work = 40 MPa, and gray iron\u2019s strength sheet lists only S_ut = 200 MPa — an ultimate, no usable yield. Ductile steel warns you: it yields, bows, stretches — the structure visibly complains before it breaks, and every operator has seen a bent bracket as a warning. Gray iron does not. It sits stiff and silent until it snaps, like a biscuit — no bow, no groan, no notice, just fracture. A material with no warning bell cannot be priced on the warning. So the law changes twice: brittle parts price on the ULTIMATE strength, not a yield that never announces itself, and they take the BIGGER factor of safety to pay for the silence. Here the audit reads n = S_ut/σ_work = 200/40 = 5 EXACT. Five, not two — the bigger n is not timid design; it is the honest price of a material that gives no notice.' },
    { kind: 'figure', caption: 'fig 1.2.3 — two temperaments: ductile steel climbs, yields onto a plateau (the warning) and climbs again; gray iron climbs straight to fracture with no warning — why the ductile tie prices S_yt at n = 2 and the brittle housing prices S_ut at n = 5 EXACT.', svg: mdEF3() },
    { kind: 'para', text: 'Set the two stress-strain portraits side by side and the pricing law stops sounding like a rule and starts sounding like common sense. The ductile curve climbs to its yield point, walks a plateau — the warning — then climbs again as the material hardens, and only then tears; there are whole percents of stretching between the first complaint and the end. The brittle curve climbs straight to fracture and stops. Everything about the two prices follows from those two shapes: the ductile part reads S_yt, carries n = 2 in static work, and leans on the plateau as its emergency margin — a part that briefly crosses its yield bends visibly, and bending is news you can act on. The brittle part reads S_ut and pays n = 5 because its only margin is the one you build on paper. Neither number is generosity; both are receipts. When the exam asks why cast iron carries a bigger factor of safety than steel, the answer is one sentence long: it never warns you.' },
    { kind: 'heading', text: 'Witness three — shock raises the price' },
    { kind: 'para', text: 'Witness three is the same tie bar with a suspicion added: the load may not always be the polite, steady 24 kN. A hoist starts and stops; a press slams; a truck hits a pothole; a crane picks up its load with a jerk. Loads that hide impacts deserve a bigger price, and the designer declares it before the drawing, not after the accident: for possible shock, choose n = 4. Then the walk repeats, mechanically and calmly: the permit falls to σ_w = 250/4 = 62.5 MPa EXACT — half the static permission. The area doubles: A_req = 24000/62.5 = 384 mm² EXACT — exactly double the static 192, digit for digit. The diameter: d_req = √(4·384/π) = 22.111626 mm, and the catalogue buy is the preferred 25 mm. Notice the shape of the law, because it is the seat\u2019s most quotable sentence: the harder the load hides, the bigger the n — and the area pays double for a doubled n because the permit fell by half.' },
    { kind: 'example', title: 'The witness-3 walk: shock doubles the price, the area follows', steps: [
      'Sol. The load may hide shock, so choose n = 4: σ_w = 250/4 = 62.5 MPa EXACT.',
      'Now, the area: A_req = 24000/62.5 = 384 mm² EXACT — exactly double the static 192 mm² EXACT.',
      'So, the diameter: d_req = √(4·384/π) = 22.111626 mm, and the catalogue buy is the preferred 25 mm.',
      'Hence the rule behind the walk: the harder the load hides, the bigger the n — shock was declared before the part was drawn, not discovered after it broke.',
      '∴ n = 4 → σ_w = 62.5 MPa EXACT → A_req = 384 mm² EXACT → d_req = 22.111626 → preferred 25 mm.',
    ], answer: 'σ_w = 62.5 MPa EXACT; A_req = 384 mm² EXACT; d_req = 22.111626 mm; buy 25 mm — the shock price, paid in area.' },
    { kind: 'heading', text: 'Witness four — the design factor rides the load' },
    { kind: 'callout', tone: 'definition', title: 'The design factor, formally and in five-year-old words', text: 'The DESIGN FACTOR nd is said to be the multiplier the designer chooses BEFORE the part exists, applied to the loads: P_design = nd × P. After the part exists, the measured ratio strength/stress is the factor of safety n — the audit number. For the witness-4 tie, nd = 1.4 inflates P = 24 kN to P_design = 33.6 kN EXACT and lands n_real = 2.8 EXACT. In five-year-old words: pack for the biggest picnic you can imagine; when the real picnic comes, weigh the bag again — that weighing is n. The promise and the weighing share a ratio shape and nothing else.' },
    { kind: 'para', text: 'Witness four fixes a confusion that costs marks: the difference between the design factor and the factor of safety. The design factor nd is the multiplier the designer chooses BEFORE the part exists, and it rides on the LOAD, not on the stress: P_design = nd × P. The factor of safety n is the ratio measured AFTER the part exists: strength over the real working stress. Two names, two moments, two jobs. Witness four walks the design route on the register tie: choose nd = 1.4 — a 40 percent allowance for load overshoot — and the numbers fall in a line. The load inflates: P_design = 1.4 × 24 = 33.6 kN EXACT. The area follows at the unchanged σ_w = 125 MPa: A_nd = 33600/125 = 268.8 mm² EXACT. The diameter: d_nd = √(4·268.8/π) = 18.499913 mm, so the buy is the preferred 20 mm. Nothing here touched the register n = 2; the insurance rode the load instead.' },
    { kind: 'para', text: 'Now the punchline, and it is an identity worth memorizing. The bought 20 mm tie carries the design area, and the real load is still 24 kN. The real stress reads σ_real = 24000/268.8 = 89.285714 MPa, and the audit returns n_real = 250/89.285714 = 2.8 EXACT. Look at the chain: static price 2, design factor 1.4, real factor 2.8 — and 2 × 1.4 = 2.8 EXACT. The identity is general: multiply the load by nd and you multiply the real factor of safety by the same nd. That is WHY riding the factor on the load is the honest way to insure a part: the audit afterward can see the whole story. The promise of 2 plus the insurance of 1.4 did not add up to 3.4 — it multiplied to 2.8, as insurance always multiplies. Feed the same meal twice, though, and the part gets fat for no reason: this seat\u2019s exercises will hold you to one door or the other, never both.' },
    { kind: 'figure', caption: 'fig 1.2.4 — the design-factor walk on the load: P 24 → 33.6 kN EXACT (× 1.4), the section 192 → 268.8 mm² EXACT (× 1.4), the bar 16 → 20 mm, and the identity stamped: n_real = n_static × nd = 2 × 1.4 = 2.8 EXACT.', svg: mdEF5() },
    { kind: 'example', title: 'The witness-4 walk: nd = 1.4 on the load, and the identity lands', steps: [
      'Sol. Choose the design factor nd = 1.4 and inflate the LOAD: P_design = 1.4 × 24 = 33.6 kN EXACT.',
      'Now, size on the inflated load at the same σ_w = 125 MPa: A_nd = 33600/125 = 268.8 mm² EXACT.',
      'So, the diameter: d_nd = √(4·268.8/π) = 18.499913 mm — again the catalogue rounds up: buy 20 mm.',
      'Hence the real-load audit: σ_real = 24000/268.8 = 89.285714 MPa, and n_real = 250/89.285714 = 2.8 EXACT.',
      '∴ n_real = n_static × nd = 2 × 1.4 = 2.8 EXACT — multiplying the load by nd multiplies the real factor by the same nd.',
    ], answer: 'P_design = 33.6 kN EXACT; A_nd = 268.8 mm² EXACT; d_nd = 18.499913 → preferred 20 mm; σ_real = 89.285714 MPa; n_real = 2.8 EXACT = 2 × 1.4 — the identity stamped.' },
    { kind: 'figure', caption: 'fig 1.2.5 — the four witnesses on one wall: the ductile audit n_act = 2.094395, the brittle n = 5 EXACT, the shock price n = 4 on 384 mm² EXACT, and the design-factor identity n_real = 2 × 1.4 = 2.8 EXACT.', svg: mdEF4() },
    { kind: 'heading', text: 'The uncertainty ladder and the price of n' },
    { kind: 'para', text: 'Why does anyone choose n bigger than 1 at all? Not fear — arithmetic honesty. Four surprises stand between the drawing and the world, and this seat calls them the uncertainty ladder. Rung one, strength scatter: coupons lie a little — the same bar stock yields here at 252 and there at 247, so the printed S_yt is a promise with a wobble. Rung two, load overshoot: the world exceeds the spec — the hoist lifts the load the label never mentioned, the wind outblows the forecast. Rung three, geometry drift: tolerances and fits move the area — a diameter 0.1 mm thin is a stress a few percent rich, and a bored hole is a section gone. Rung four, environment: temperature, corrosion and wear nibble the strength year after year, quietly and without asking. Each rung alone is small; stacked on a bad day they are not. n = 2 static is not padding — it is bookkeeping for the ladder.' },
    { kind: 'figure', caption: 'fig 1.2.6 — the price of n, declared schematic: the cost of safety (weight, money) rises with n, the cost of risk (the gamble) falls, and the honest choice lives in the priced middle — trends only, no data.', svg: mdEF6() },
    { kind: 'para', text: 'And the ladder has a price tag on both ends, which is why this lesson says priced honestly and not simply make it safe. Choose n too big and the part pays forever: n = 10 on our tie demands A = 24000/25 = 960 mm² and a 35 mm bar — five times the steel of the honest design, heavy, expensive, and it forces every bracket, bearing and bolt around it to grow too. Choose n too small and the gamble is real: n = 1.05 leaves five percent between the working stress and the strength, and one wobbly coupon, one overloaded shift, one corroded year can spend the whole margin — and fracture is not a fine you can pay, it is an ending. Between the waste and the gamble sits the priced middle: n = 2 to 4 for static steel work, more for shock, more again for brittle. Look at figure 1.2.6 and read the tug: the cost of safety rises with n, the cost of risk falls with n, and the honest designer buys where the two curves together are cheapest. The choice is priced, never guessed — that sentence is the seat\u2019s title.' },
    { kind: 'para', text: 'Walk out of this seat carrying four things. The definition: n = S/σ, with the temperament switch — S_yt for ductile, S_ut for brittle, and the bigger n for the silent material. The register: 250 MPa and n = 2 static, so σ_w = 125 MPa EXACT, τ_y = 125 MPa EXACT by Tresca, and τ_w = 62.5 MPa EXACT. The four witnesses: the tie audit at 2.094395 on the 16 mm bar, the brittle 5 EXACT on the housing, the shock 4 buying 384 mm² EXACT and the 25 mm bar, and the design-factor identity 2 × 1.4 = 2.8 EXACT. And the ladder: strength scatter, load overshoot, geometry drift, environment — the four honest reasons n > 1. Seat 1.3 takes the next step, from stress to dimension: the walks that turn a permitted stress into a diameter, a pin size, a beam section. You now own the price; the next seat buys the hardware with it.' },
    { kind: 'terms', items: [
      { term: 'Factor of safety n', def: 'The ratio of the material\u2019s strength (yield for ductile, ultimate for brittle) to the working stress the part actually carries: n = S/σ — the register tie audits at 2.094395. In five-year-old words: count how many of the real loads it would take to snap the part; that count is n.' },
      { term: 'Working stress', def: 'The stress the finished part carries in service, read from the real load and the real area after the part exists — 119.366207 MPa on the audited 16 mm tie. In five-year-old words: what the rope really feels once the game starts, not what the label said.' },
      { term: 'Allowable stress σ_w', def: 'The stress the designer permits at the drawing stage: σ_w = S/n — 125 MPa EXACT for the register steel at n = 2. In five-year-old words: the line drawn on the snack box before anyone packs it; the part stays under the line.' },
      { term: 'Yield strength S_yt', def: 'The stress at which a ductile material starts to stretch for good — the warning bell; the register steel rings it at 250 MPa. In five-year-old words: the point where the toy bends and does not spring back.' },
      { term: 'Ultimate strength S_ut', def: 'The biggest stress a material can touch before it breaks — 200 MPa for the gray iron housing. In five-year-old words: the hardest pull the rope survives, right before it snaps.' },
      { term: 'Design factor nd', def: 'The multiplier the designer chooses BEFORE the part exists, applied to the loads (P_design = nd × P); after the part exists, the measured ratio strength/stress is the factor of safety n. In five-year-old words: the bump-up you plan with; the factor of safety is what you measure afterwards.' },
      { term: 'The uncertainty ladder', def: 'The four honest reasons n > 1: strength scatter (coupons lie a little), load overshoot (the world exceeds the spec), geometry drift (tolerances and fits move the area), environment (temperature, corrosion, wear). In five-year-old words: the four ways the world can surprise the drawing.' },
      { term: 'Margin', def: 'The headroom between the strength and the working stress, S − σ_w — 125 MPa at the register. In five-year-old words: the extra snack in the lunchbox — the room between enough and too much.' },
      { term: 'Reliability', def: 'The measured odds that a part does its job for its stated life — Shigley\u2019s section 1.13 opens it as a probability study, the statistical cousin of the factor of safety. In five-year-old words: how sure you are that the umbrella opens when the rain comes.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 1.2', items: [
      { q: 'A ductile tie carries σ = 125 MPa and its steel has S_yt = 250 MPa. Which statement is the factor of safety, stated the way this seat states it?',
        options: ['n = σ/S, the stress divided by the strength — 0.5', 'n = S − σ, the difference of the two — 125 MPa', 'n = S + σ, the sum of the two — 375 MPa', 'n = S × σ, the product of the two', 'n = S/σ, strength over working stress, with S = S_yt for ductile and S_ut for brittle — 2 EXACT'],
        answer: 4,
        explain: 'The factor of safety is said to be the ratio of strength to working stress: n = S/σ, and the strength switches by temperament — yield S_yt for ductile, ultimate S_ut for brittle. Here 250/125 = 2 EXACT. The other options are mangled arithmetic wearing the definition\u2019s clothes: flipped, subtracted, added or multiplied.' },
      { q: 'A gray cast-iron housing carries σ_work = 40 MPa and its S_ut = 200 MPa. Which strength does this seat price it on, and what n follows?',
        options: ['the yield strength — gray iron yields politely first, so n = 2.5', 'the register steel\u2019s S_yt = 250 MPa, so n = 6.25', 'half the ultimate, 100 MPa, because iron is conservative — n = 2.5', 'the ULTIMATE strength S_ut, because brittle iron gives no yield warning — n = 200/40 = 5 EXACT', 'neither — brittle parts are exempt from factor-of-safety pricing'],
        answer: 3,
        explain: 'Brittle materials fracture with no yield warning, so the law prices the ULTIMATE strength S_ut and takes the BIGGER n to pay for the silence: 200/40 = 5 EXACT. Pricing gray iron on yield would pretend a warning the metal never gives; exempting it from pricing would pretend the fracture does not happen.' },
      { q: 'The witness-1 tie was rounded up to d = 16 mm on the 24 kN load. What working stress does the bought bar actually carry?',
        options: ['125 MPa exactly — rounding never moves the stress', 'σ_act = 24000/201.061930 = 119.366207 MPa', '192 MPa — the area value wearing stress clothes', '62.5 MPa — the shock value, not the static audit', '250 MPa — the strength, not the stress'],
        answer: 1,
        explain: 'The preferred 16 mm bar carries A_act = π·8² = 201.061930 mm², so the real stress is 24000/201.061930 = 119.366207 MPa — just under the permitted 125 — and the audit reads n_act = 250/119.366207 = 2.094395 ≥ 2. The rounding up to a preferred size is exactly where the extra margin came from.' },
      { q: 'The designer applies nd = 1.4 to the LOAD of the n_static = 2 tie. After the part exists, what factor of safety does the real load measure?',
        options: ['n_real = 1.4 — the design factor is the answer itself', 'n_real = 2 — inflating the load cannot move the measured ratio', 'n_real = 1.4/2 = 0.7 — the part is now unsafe', 'n_real = 2 + 1.4 = 3.4 — factors add when loads inflate', 'n_real = n_static × nd = 2 × 1.4 = 2.8 EXACT'],
        answer: 4,
        explain: 'Inflating the load by nd inflates the bought area by nd, so the REAL stress falls by nd and the measured factor rises by the same nd: n_real = 2 × 1.4 = 2.8 EXACT, matching the audit 250/89.285714. The identity is the whole witness-4 lesson — the factors multiply; they never add, replace or cancel.' },
      { q: 'The same 24 kN tie is re-priced for possible shock with n = 4. What required area does that buy?',
        options: ['A_req = 24000/62.5 = 384 mm² EXACT (d_req 22.111626 → preferred 25 mm)', 'A_req = 192 mm² EXACT — shock cannot change the static audit', 'A_req = 268.8 mm² EXACT — the design-factor area, reused here', 'A_req = 192 mm², then halved to 96 mm² for safety', 'A_req = 480 mm² EXACT — shock always doubles the static area'],
        answer: 0,
        explain: 'Shock raises the price to n = 4, so σ_w = 250/4 = 62.5 MPa EXACT and A_req = 24000/62.5 = 384 mm² EXACT — exactly double the static 192, and the diameter walks to 22.111626, preferred 25. A bigger factor BUYS more area; the doubling here follows from the halved permit, not from a fixed shock knob.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 1.2', sets: [
      { level: 'L1', questions: [
        { q: 'Read n = S/σ for two mini-cases of the register steel: (a) the tie carries σ = 125 MPa; (b) a second tie carries σ = 62.5 MPa.',
          solution: [
            'Sol. Mini-case a: the register steel S_yt = 250 MPa carries σ = 125 MPa, so n = S/σ = 250/125 = 2 EXACT — the part could take its load twice over.',
            'Now, mini-case b: the same steel at σ = 62.5 MPa, so n = 250/62.5 = 4 EXACT — halve the stress, double the count.',
            'So, the reading rule: n counts how many of the real working stresses stack up to the strength — 2 and 4 here.',
            'Hence both mini-cases sit on the safe side of 1: the strength still leads the stress by a wide, countable margin.',
            '∴ mini-case a n = 2 EXACT; mini-case b n = 4 EXACT.',
          ], answer: 'a: n = 250/125 = 2 EXACT; b: n = 250/62.5 = 4 EXACT — strength over working stress, counted, never guessed.' },
        { q: 'Walk the design route σ_w = S/n for the register steel at n = 2, and state what the drawing may permit.',
          solution: [
            'Sol. The register steel: S_yt = 250 MPa, and the designer chooses the static ductile price n = 2.',
            'Now, the design route runs the division the other way: σ_w = S/n = 250/2 = 125 MPa EXACT.',
            'So, the drawing may permit 125 MPa of tension — and no more — anywhere the bar works in static ductile service.',
            'Hence the direction check: the audit will read n = S/σ on the built part, and it must come back at 2 or above.',
            '∴ σ_w = S/n = 250/2 = 125 MPa EXACT at the register price n = 2.',
          ], answer: 'σ_w = S/n = 250/2 = 125 MPa EXACT; the chosen n cuts the strength into n permitted shares of 125 MPa each.' },
        { q: 'Define the margin at the register and say why n = 2 makes it exactly one working stress wide.',
          solution: [
            'Sol. The margin is the headroom between the strength and the permitted stress: margin = S − σ_w.',
            'Now, the register numbers: S = 250 MPa and σ_w = 125 MPa, so the margin = 250 − 125 = 125 MPa EXACT.',
            'So, read it as distance: the working stress sits exactly half-way down from the strength to zero — one full working stress of headroom remains.',
            'Hence the margin is the cushion the surprises spend: scatter, overshoot, drift and wear all draw on this 125 MPa, not on the strength directly.',
            '∴ margin = S − σ_w = 125 MPa of headroom at the register — n = 2 means one working stress of cushion.',
          ], answer: 'margin = S − σ_w = 250 − 125 = 125 MPa of headroom; n = 250/125 = 2 EXACT makes the margin exactly one working stress wide.',
          figures: [{ caption: 'the margin picture, L1: the strength bar spans 250 MPa; the working stress occupies the first 125; the remaining 125 MPa of headroom is the margin the surprises spend', svg: mdES1() }] },
      ] },
      { level: 'L2', questions: [
        { q: 'Run witness 1 end to end: P = 24 kN on the register steel at n = 2. Find A_req, d_req, the bought size, σ_act and n_act.',
          solution: [
            'Sol. The price first: static ductile work on the register steel takes n = 2, so σ_w = 250/2 = 125 MPa EXACT.',
            'Now, the load P = 24 kN = 24000 N asks for A_req = 24000/125 = 192 mm² EXACT.',
            'So, the diameter: d_req = √(4A/π) = √(4·192/π) = 15.635280 mm; the catalogue says buy the preferred 16 mm.',
            'Hence the audit on the bought bar: A_act = π·8² = 201.061930 mm², σ_act = 24000/201.061930 = 119.366207 MPa, n_act = 250/119.366207 = 2.094395 ≥ 2.',
            '∴ A_req 192 mm² EXACT → d_req 15.635280 → bought 16 mm → σ_act 119.366207 MPa → n_act 2.094395 — the rounding bought the margin.',
          ], answer: 'A_req = 192 mm² EXACT; d_req = 15.635280 mm; bought 16 mm; A_act = 201.061930 mm²; σ_act = 119.366207 MPa; n_act = 2.094395.' },
        { q: 'Run witness 2 end to end: the gray iron housing carries σ_work = 40 MPa with S_ut = 200 MPa. State the brittle law and price n.',
          solution: [
            'Sol. The temperament first: gray cast iron is brittle — no usable yield — so the price rides the ULTIMATE strength S_ut = 200 MPa.',
            'Now, the working stress is given: σ_work = 40 MPa on the housing.',
            'So, the factor of safety: n = S_ut/σ_work = 200/40 = 5 EXACT.',
            'Hence the law behind the 5: brittle fracture gives no warning, so the bigger n is the price of the silence — a ductile part would have carried 2.',
            '∴ n = S_ut/σ_work = 200/40 = 5 EXACT, priced on the ultimate — the brittle law, paid in full.',
          ], answer: 'n = S_ut/σ_work = 200/40 = 5 EXACT — brittle parts price the ultimate strength and take the bigger factor because fracture comes without warning.' },
        { q: 'State the Tresca half-yield law and walk it for the register steel at n = 2: find τ_y and then τ_w.',
          solution: [
            'Sol. Tresca\u2019s rule for ductile metals: yielding in shear starts at half the yield stress, so τ_y = S_yt/2.',
            'Now, the register steel: τ_y = 250/2 = 125 MPa EXACT.',
            'So, the price: the same n = 2 applies to shear, so τ_w = τ_y/n = 125/2 = 62.5 MPa EXACT.',
            'Hence the chain to recite: 250 → 125 (the half-yield) → 62.5 (the permitted share) — each division is one honest cut.',
            '∴ τ_y = 125 MPa EXACT and τ_w = 62.5 MPa EXACT — the Tresca half-yield, priced at n = 2.',
          ], answer: 'τ_y = S_yt/2 = 125 MPa EXACT; τ_w = τ_y/n = 125/2 = 62.5 MPa EXACT — the shear limit a pin or key in this steel may carry in static service.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Run witness 3 end to end: the same 24 kN tie may take shock, so n = 4. Find σ_w, A_req, d_req and the preferred size.',
          solution: [
            'Sol. The suspicion first: the load may hide shock, so declare n = 4 before the drawing.',
            'Now, the permit falls: σ_w = S_yt/n = 250/4 = 62.5 MPa EXACT — half the static 125.',
            'So, the area doubles: A_req = 24000/62.5 = 384 mm² EXACT — exactly twice the static 192 mm² EXACT.',
            'Hence the diameter and the buy: d_req = √(4·384/π) = 22.111626 mm, and the catalogue round-up lands on the preferred 25 mm.',
            '∴ n = 4 → σ_w = 62.5 MPa EXACT → A_req = 384 mm² EXACT → d_req = 22.111626 → preferred 25 mm — the shock price, paid in area.',
          ], answer: 'σ_w = 62.5 MPa EXACT; A_req = 384 mm² EXACT; d_req = 22.111626 mm; preferred 25 mm — the harder the load hides, the bigger the n.' },
        { q: 'Run witness 4 end to end: apply nd = 1.4 to the LOAD of the 24 kN tie, size at σ_w = 125 MPa, then audit under the real load.',
          solution: [
            'Sol. The choice: nd = 1.4 rides on the LOAD, so P_design = 1.4 × 24 = 33.6 kN EXACT.',
            'Now, size on the inflated load at the unchanged σ_w = 125 MPa: A_nd = 33600/125 = 268.8 mm² EXACT.',
            'So, the diameter: d_nd = √(4·268.8/π) = 18.499913 mm; the catalogue buy is the preferred 20 mm.',
            'Hence the real-load audit: σ_real = 24000/268.8 = 89.285714 MPa, and n_real = 250/89.285714 = 2.8 EXACT.',
            '∴ P_design 33.6 kN EXACT → A_nd 268.8 mm² EXACT → d_nd 18.499913 → 20 mm → σ_real 89.285714 MPa → n_real = 2 × 1.4 = 2.8 EXACT.',
          ], answer: 'P_design = 33.6 kN EXACT; A_nd = 268.8 mm² EXACT; d_nd = 18.499913 → preferred 20 mm; σ_real = 89.285714 MPa; n_real = 2.8 EXACT.',
          figures: [{ caption: 'the nd identity, L3: the promise n_static = 2, the choice nd = 1.4 on the load, the measured truth n_real = 2.8 EXACT — the factors multiply', svg: mdES2() }] },
        { q: 'Prove the identity n_real = n_static × nd on the register tie, checking it in both directions.',
          solution: [
            'Sol. State the claim: n_real = n_static × nd — inflating the load by nd multiplies the measured factor by the same nd.',
            'Now, watch it happen on the register: n_static = 2 promised, nd = 1.4 chosen, and the audit read n_real = 2.8 EXACT.',
            'So, check the arithmetic both ways: 2 × 1.4 = 2.8 EXACT, and 2.8/2 = 1.4 EXACT — the multiplication survives its own undoing.',
            'Hence the mechanism: the design area grew by nd while the real load stayed home, so the real stress fell by nd and the ratio rose by nd.',
            '∴ n_real = n_static × nd = 2 × 1.4 = 2.8 EXACT — the factors multiply, never add.',
          ], answer: 'n_real = n_static × nd = 2 × 1.4 = 2.8 EXACT (and 2.8/2 = 1.4 EXACT back): the audit proved the multiplication on the bought 20 mm tie.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Match the four scenarios to the four rungs of the uncertainty ladder: a coupon reads 247 against a promised 250; a hoist lifts 26 kN against a spec of 24; a bar comes off the lathe 0.1 mm thin; a section spends a year in damp, wearing air.',
          solution: [
            'Sol. Scenario 1 — the coupon reads 247 against 250: that is strength scatter, rung one; coupons lie a little, and the printed strength is a promise with a wobble.',
            'Now, scenario 2 — the hoist lifts 26 against 24: that is load overshoot, rung two; the world exceeds the spec.',
            'So, scenario 3 — the bar comes back 0.1 mm thin: that is geometry drift, rung three; tolerances and fits move the area and richen the stress.',
            'Hence scenario 4 — damp air and wear nibble the section for a year: that is environment, rung four; temperature, corrosion and wear eat strength quietly.',
            '∴ scatter → strength, overshoot → load, drift → geometry, wear → environment — the four honest reasons n > 1.',
          ], answer: '(1) strength scatter; (2) load overshoot; (3) geometry drift; (4) environment — each scenario sits on exactly one rung, and the four together are why n is never 1.' },
        { q: 'Mini-essay: price both ends of the n dial — why is n = 10 waste and n = 1.05 a gamble?',
          solution: [
            'Sol. The waste end first: n = 10 on the 24 kN tie demands A = 24000/25 = 960 mm² and a 35 mm bar — five times the steel for no new promise.',
            'Now, the gamble end: n = 1.05 leaves a 5 percent gap, and one coupon wobble, one overloaded shift or one corroded year can spend it all.',
            'So, the priced middle: static steel work lives at n = 2 to 4; shock and brittle temperaments pay more — each choice is a receipt, not a vibe.',
            'Hence the essay\u2019s one line: safety is bought by the kilogram and lost by the percent, and the honest designer pays in the middle where both prices are fair.',
            '∴ n = 10 is heavy waste; n = 1.05 is an honest gamble; the choice is priced, never guessed.',
          ], answer: 'n = 10 buys five times the weight of n = 2 — waste the load never asked for; n = 1.05 leaves a 5 percent margin one surprise consumes — a gamble; the priced middle pays for the ladder, not for fantasy.' },
        { q: 'Read the two stress-strain portraits of figure 1.2.3 and explain why they split the pricing law.',
          solution: [
            'Sol. The ductile portrait: the curve climbs to yield, walks a plateau, climbs again — the part bows and complains long before fracture.',
            'Now, the brittle portrait: the curve climbs straight to fracture and stops — no plateau, no bow, no complaint.',
            'So, the pricing follows the shapes: ductile reads S_yt = 250 MPa at n = 2 static; brittle reads S_ut and pays the bigger n = 5 EXACT at the housing.',
            'Hence the exam sentence: the bigger brittle factor is not timidity — it is the price of a material that gives no warning before it snaps.',
            '∴ ductile: yield warning, price n = 2; brittle: sudden fracture, price the ULTIMATE at n = 5 EXACT.',
          ], answer: 'The ductile curve shows a yield plateau and bows before fracture — a loud warning — so it prices S_yt at n = 2; the brittle curve snaps straight from S_ut with no warning, so it prices the ultimate at the bigger n = 5 EXACT.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Essay: the design factor nd and the factor of safety n share a ratio shape. Argue why they must keep two names and two moments, using the two witnesses that prove it.',
          solution: [
            'Sol. Before the part exists, only nd can act: it is a chosen multiplier on the LOAD, P_design = nd × P — witness 4 chose 1.4 and drew A_nd = 268.8 mm² EXACT.',
            'Now, after the part exists, only n can speak: it is the measured ratio S/σ on the real load — witness 1 audited n_act = 2.094395 on the bought 16 mm tie.',
            'So, the two never swap jobs: nd sizes the drawing, n grades the built part; calling the audit number a design factor (or the reverse) is the mark-losing slip.',
            'Hence the honest sentence: the design factor is the promise written before; the factor of safety is the truth measured after — and a good design makes the truth exceed the promise.',
            '∴ nd acts before the part exists on the load; n is measured after on the part — two names, two moments, one division.',
          ], answer: 'nd is chosen before the part exists and applied to the loads; n is measured after as S/σ on the real hardware. Same ratio shape, different moments — merging them double-counts, and the witnesses (268.8 mm² EXACT drawn; 2.094395 audited) prove both jobs are real.' },
        { q: 'Reliability teaser, one paragraph, no numbers: name where the factor-of-safety story hands off (Shigley 1.13) and why the ladder is only the first word on uncertainty.',
          solution: [
            'Sol. Name it first: Shigley\u2019s Mechanical Engineering Design, section 1.13, opens reliability — the study of the probability that a part survives its rated life.',
            'Now, the connection to this seat: the factor of safety is a single number guarding against uncertainty; reliability asks how OFTEN that guard holds when the uncertainties are counted with their own frequencies.',
            'So, the design lever changes shape: instead of one bigger n, the designer may demand better data, wider test samples and honest distributions — strength scatter becomes a curve, not a wobble.',
            'Hence the teaser\u2019s point: this seat priced safety with one dial (n); the reliability treatment adds the statistics that say how much that dial can be trusted — a full treatment waits for later chapters.',
            '∴ Reliability (Shigley section 1.13, named) is the statistical cousin of the factor of safety: same uncertainty, counted properly — the doorway left open here, no numbers yet.',
          ], answer: 'The four-rung ladder explains why n > 1 exists; Shigley section 1.13 (named) opens reliability — the probability grammar that measures how sure a chosen factor actually is. One paragraph, no numbers: the handoff is honest and open.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The examiner close: restate the pins of seat 1.2 — the register, the four witnesses, the ladder, the identity — and hand the reader to seat 1.3.',
          solution: [
            'Sol. The definitions: n = S/σ with the temperament switch — S_yt for ductile, S_ut for brittle; σ_w = S/n permits the stress; nd is the pre-part multiplier on the load.',
            'Now, the register: S_yt = 250 MPa and n = 2 static give σ_w = 125 MPa EXACT; τ_y = 125 MPa EXACT by Tresca, so τ_w = 62.5 MPa EXACT.',
            'So, the four witnesses: the tie audit 192 mm² EXACT → 16 mm → n_act = 2.094395; brittle 200/40 = 5 EXACT; shock n = 4 → 384 mm² EXACT → 25 mm; the identity n_real = 2 × 1.4 = 2.8 EXACT.',
            'Hence the ladder and the price: strength scatter, load overshoot, geometry drift, environment — and the cost truth, n too big heavy, n too small a gamble.',
            '∴ The price is set and priced; seat 1.3 buys the hardware — the walks from permitted stress to diameter, pin size and beam section begin there.',
          ], answer: 'Pins: S_yt = 250 MPa; σ_w = 125 MPa EXACT; τ_y = 125, τ_w = 62.5 MPa EXACT; witnesses 2.094395, 5 EXACT, 4 (384 mm² EXACT, 25 mm), 2.8 EXACT = 2 × 1.4; the four-rung ladder; the cost truth. On to seat 1.3 — from stress to dimension.' },
      ] },
    ] },
  ],
}

export default lessonMd102
