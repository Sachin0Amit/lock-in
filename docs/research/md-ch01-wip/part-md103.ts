import type { Block, Lesson } from '../../../types'

// seat 1.3 (md103), ENG RUN 54 — machine-design ch.1, lesson 'From Stress to Dimension'.
// Orchestrator direct-write on the banked spec (spec-md103.md) after the swarm wave
// seated md101 + md102 whole first-try and THIS seat died empty (the degraded-gateway
// law — the direct-write fallback rode fast behind the seat, per the RUN 50-53
// precedent). Born ELI5 (amendment 17): the voice of docs/project/ELI5_PEDAGOGY.md
// carries the whole seat — tiny sentences, home-first analogies, name-and-gloss, warm
// coach — while every formal anchor and every Cengage solution staircase stays (Sol.
// inline, Now,/So,/Hence, ∴ terminal line, no step numbers).
// REGISTER M1 (the crate-lift frame, declared): block + crate W = 12 kN; the pulley pin
//   carries 12 kN in DOUBLE shear, 6000 N per plane; the tie braces the jib tip at 30 deg,
//   T = 12/sin(30°) = 24 kN EXACT; jib compression 20.784610 kN; the jib is a simple span
//   L = 500 mm with the block at midspan, M = W·L/4 = 1,500,000 N·mm EXACT.
// REGISTER M2 (the working-stress law): S_yt = 250 MPa, n = 2 static → σ_w = 125 MPa EXACT;
//   the Tresca half-yield τ_y = 125 MPa EXACT → τ_w = 62.5 MPa EXACT.
// REGISTER M3 (walk 1, the tie bar, axial): A_req = 24000/125 = 192 mm² EXACT; d_req =
//   √(4A/π) = 15.635280 mm; preferred 16; A_act = 64·π = 201.061930 mm²; σ_act = 375/π =
//   119.366207 MPa; n_act = 2·π/3 = 2.094395.
// REGISTER M4 (walk 2, the pin, double shear): A_req = 6000/62.5 = 96 mm² EXACT; d_req =
//   11.055813 mm; preferred 12; A_act = 36·π = 113.097336 mm²; τ_act = 53.051648 MPa;
//   n_pin = 3·π/4 = 2.356194; the single-shear contrast: A = 192 mm² EXACT and the tie's own
//   d_req = 15.635280 mm — double shear halves the pin, and halving the area divides d by
//   √2 = 1.414214.
// REGISTER M5 (walk 3, the jib beam): Z_req = M/σ_w = 12,000 mm³ EXACT; the h = 2b rectangle
//   gives Z = 2b³/3, so b³ = 18,000 EXACT → b_req = 26.207414 mm, h_req = 52.414827 mm; the
//   standard plate 30 × 60 buys Z = 18,000 mm³ EXACT; σ_beam = 250/3 = 83.333333 MPa;
//   n_beam = 3.0 EXACT; the overshoot ratio bought/required = 1.5 EXACT.
// REGISTER M6 (the Kt witness): flat tie 40 × 8 mm, 8 mm cotter hole; σ_gross = 75 MPa EXACT;
//   Kirsch 1898: the circular hole reads Kt = 3 EXACT → σ_peak = 225 MPa EXACT; n_eff =
//   10/9 = 1.111111; the upsize 50 × 8: 60 EXACT → 180 EXACT → 25/18 = 1.388889; the
//   elliptical law Kt = 1 + 2a/b: 5 / 3 / 2 EXACT for a/b = 2 / 1 / 0.5; the slit limit.
// REGISTER M8 (the ladder law): the walks 15.635280 → 16, 11.055813 → 12, 18.499913 → 20,
//   22.111626 → 25; the stock ladder 10, 12, 16, 20, 25, 32, 40, 50 mm; the R10 step
//   1.258925. Quiz key seated [1,3,2,4,2] (probe_md1_keys.py, free vs the LIVE census).
// All numbers ride scripts/pin_check_md1.py (87/87 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are OURS;
// no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdF — palette c632, font f632 (seat 1.3 only)
// ------------------------------------------------------------------
const c632 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#9a4a08', orange: '#5b21b6', red: '#b91c1c', green: '#1d4ed8', panel: '#dce5ec', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f632 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdFSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdFTxt = (x: number, y: number, s: string, size = 13, color = c632.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f632 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdFLine = (x1: number, y1: number, x2: number, y2: number, color = c632.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdFCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c632.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdFDot = (x: number, y: number, color = c632.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdFArrow = (x1: number, y1: number, x2: number, y2: number, color = c632.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdFLine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdFHalo = (x: number, y: number, s: string, size = 13, color = c632.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f632 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdFPoly = (pts: [number, number][], color = c632.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdFRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c632.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdFPill = (cx: number, cy: number, s: string, size = 11.5, color = c632.ink): string => {
  const w = s.length * size * 0.52 + 28
  return '<rect x="' + (cx - w / 2) + '" y="' + (cy - size * 1.15) + '" width="' + w + '" height="' + size * 2.3 + '" rx="' + size * 1.15 + '" fill="#eaf3f1" stroke="' + c632.teal + '" stroke-width="1.4"/><text x="' + cx + '" y="' + (cy + size * 0.42) + '" font-family="' + f632 + '" font-size="' + size + '" fill="' + color + '" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
}
const mdFBadge = (cx: number, cy: number, s: string): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#eaf3f1" stroke="' + c632.teal + '" stroke-width="1.8"/><text x="' + cx + '" y="' + (cy + 4) + '" font-family="' + f632 + '" font-size="11" fill="' + c632.ink + '" text-anchor="middle" font-weight="700">' + s + '</text>'
const mdFPlate = (x: number, y: number, w: number, h: number, fill = c632.panel): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + c632.sep + '" stroke-width="1"/>'
const mdFZig = (x1: number, y1: number, x2: number, y2: number, n: number, color = c632.ink, w = 2.2): string => {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy)
  const ux = dx / L, uy = dy / L, px = -uy, py = ux
  const amp = 9
  let d = 'M ' + x1 + ' ' + y1 + ' L ' + (x1 + dx * 0.08) + ' ' + (y1 + dy * 0.08) + ' '
  for (let i = 0; i < n; i++) {
    const t1 = 0.08 + (i + 0.5) / n * 0.84, t0 = 0.08 + i / n * 0.84
    const sgn = i % 2 === 0 ? 1 : -1
    d += 'L ' + (x1 + dx * t0 + px * amp * sgn) + ' ' + (y1 + dy * t0 + py * amp * sgn) + ' L ' + (x1 + dx * t1 + px * amp * sgn * 0.55) + ' ' + (y1 + dy * t1 + py * amp * sgn * 0.55) + ' '
  }
  d += 'L ' + (x2 - dx * 0.06) + ' ' + (y2 - dy * 0.06) + ' L ' + x2 + ' ' + y2
  return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linejoin="round"/>'
}

// ------------------------------------------------------------------
// body figure F1 — the three-walk menu
// ------------------------------------------------------------------
const mdFF1 = (): string => {
  const g: string[] = []
  g.push(mdFTxt(450, 22, 'THE THREE-WALK MENU — ONE FRAME, THREE LOAD STATES, THREE DESIGN EQUATIONS', 11.5, c632.ink))
  // panel 1: axial
  g.push(mdFPlate(20, 40, 272, 196, '#f5f8f7'))
  g.push(mdFTxt(156, 62, 'WALK 1 · AXIAL — THE TIE BAR', 11.5, c632.tealInk, 'middle', '700'))
  g.push(mdFLine(60, 118, 252, 118, c632.ink, 6))
  g.push(mdFArrow(252, 118, 270, 118, c632.red, 3))
  g.push(mdFArrow(60, 118, 42, 118, c632.red, 3))
  g.push(mdFHalo(156, 98, 'P = 24 kN pulls both ends', 10.5, c632.red))
  g.push(mdFPill(156, 152, 'A = P ÷ σw', 11.5))
  g.push(mdFTxt(156, 190, 'A_req 192 mm² EXACT', 10.5, c632.ink))
  g.push(mdFTxt(156, 204, 'd_req 15.635280 mm → buy 16 mm', 10.5, c632.ink))
  // panel 2: double shear
  g.push(mdFPlate(314, 40, 272, 196, '#f5f8f7'))
  g.push(mdFTxt(450, 62, 'WALK 2 · DOUBLE SHEAR — THE PIN', 11.5, c632.tealInk, 'middle', '700'))
  g.push(mdFRect(420, 96, 24, 44, '#eaf3f1', c632.ink, 1.8))
  g.push(mdFRect(456, 96, 24, 44, '#eaf3f1', c632.ink, 1.8))
  g.push(mdFLine(412, 118, 488, 118, c632.ink, 7))
  g.push(mdFArrow(450, 78, 450, 96, c632.red, 2.5))
  g.push(mdFArrow(450, 174, 450, 152, c632.red, 2.5))
  g.push(mdFPill(450, 198, 'A = P ÷ (2·τw) per plane', 11))
  g.push(mdFTxt(450, 228, '6000 N per plane; 96 mm² EXACT → 12 mm', 10, c632.ink))
  // panel 3: bending
  g.push(mdFPlate(594, 40, 276, 196, '#f5f8f7'))
  g.push(mdFTxt(732, 62, 'WALK 3 · BENDING — THE JIB BEAM', 11.5, c632.tealInk, 'middle', '700'))
  g.push(mdFLine(630, 120, 834, 120, c632.ink, 5))
  g.push(mdFPoly([[630, 120], [622, 132], [638, 132]], c632.ink, 1.8, '#dce5ec'))
  g.push(mdFPoly([[834, 120], [826, 132], [842, 132]], c632.ink, 1.8, '#dce5ec'))
  g.push(mdFArrow(732, 70, 732, 108, c632.red, 2.5))
  g.push(mdFHalo(742, 92, 'W = 12 kN at midspan', 10.5, c632.red, 'start'))
  g.push(mdFPill(732, 156, 'Z = M ÷ σw', 11.5))
  g.push(mdFTxt(732, 190, 'M = 1,500,000 N·mm EXACT', 10.5, c632.ink))
  g.push(mdFTxt(732, 204, 'Z_req 12,000 mm³ EXACT → 30 × 60 plate', 10.5, c632.ink))
  return mdFSvg(890, 248, 'The three-walk menu: the axial tie bar, the pin in double shear and the beam in bending, each panel carrying its design equation and its walked numbers', g.join(''))
}

// ------------------------------------------------------------------
// body figure F2 — walk 1, the tie bar panel
// ------------------------------------------------------------------
const mdFF2 = (): string => {
  const g: string[] = []
  g.push(mdFTxt(450, 22, 'WALK 1 — FROM ALLOWANCE TO AREA TO DIAMETER TO THE SHELF', 11.5, c632.ink))
  const steps = [
    ['1', 'allowance', 'σw = 125 MPa'],
    ['2', 'area first', 'A = P ÷ σw'],
    ['3', '192 mm² EXACT', 'A_req'],
    ['4', 'd = √(4A ÷ π)', '15.635280 mm'],
    ['5', 'ladder', 'buy 16 mm'],
    ['6', 'audit', 'σ 119.366207'],
    ['7', 're-read n', '2.094395'],
  ]
  const xs = [70, 178, 286, 394, 502, 610, 718]
  for (let i = 0; i < 7; i++) {
    g.push(mdFBadge(xs[i], 66, steps[i][0]))
    if (i < 6) g.push(mdFArrow(xs[i] + 14, 66, xs[i + 1] - 14, 66, c632.sep, 1.8))
    g.push(mdFTxt(xs[i], 94, steps[i][1], 10.5, c632.tealInk, 'middle', '700'))
    g.push(mdFTxt(xs[i], 110, steps[i][2], 10.5, c632.ink))
  }
  // the bar sketch
  g.push(mdFPlate(150, 140, 480, 62, '#f5f8f7'))
  g.push(mdFLine(190, 171, 590, 171, c632.ink, 8))
  g.push(mdFArrow(590, 171, 610, 171, c632.red, 3))
  g.push(mdFArrow(190, 171, 170, 171, c632.red, 3))
  g.push(mdFHalo(390, 148, 'the tie bar: 24 kN of pull', 11, c632.red))
  g.push(mdFTxt(450, 214, 'the audit is the loop closing: the bought bar carries 119.366207 MPa, so the real safety factor is 2.094395 — the round-up bought margin', 10.5, c632.mid))
  return mdFSvg(890, 230, 'Walk 1: the seven-step ladder from the allowance 125 MPa through the area 192 mm squared EXACT and the diameter 15.635280 mm to the bought 16 mm and the audit 2.094395', g.join(''))
}

// ------------------------------------------------------------------
// body figure F3 — the double-shear plane sketch
// ------------------------------------------------------------------
const mdFF3 = (): string => {
  const g: string[] = []
  g.push(mdFTxt(450, 22, 'DOUBLE SHEAR — TWO PLANES SHARE THE PULL', 11.5, c632.ink))
  // clevis plates
  g.push(mdFRect(320, 70, 26, 100, '#dce5ec', c632.ink, 1.8))
  g.push(mdFRect(380, 70, 26, 100, '#dce5ec', c632.ink, 1.8))
  g.push(mdFTxt(333, 184, 'outer eye', 10.5, c632.mid))
  g.push(mdFTxt(393, 184, 'inner eye', 10.5, c632.mid))
  // the pin through both
  g.push(mdFLine(300, 120, 426, 120, c632.ink, 9))
  g.push(mdFCirc(300, 120, 7, c632.amber, '#7c3b06', 2))
  g.push(mdFCirc(426, 120, 7, c632.amber, '#7c3b06', 2))
  g.push(mdFHalo(300, 148, 'the pin', 11, '#7c3b06'))
  // shear planes marked
  g.push(mdFLine(346, 92, 346, 148, c632.red, 2, '5 4'))
  g.push(mdFLine(380, 92, 380, 148, c632.red, 2, '5 4'))
  g.push(mdFHalo(346, 82, 'plane 1', 10.5, c632.red))
  g.push(mdFHalo(380, 96, 'plane 2', 10.5, c632.red))
  // load arrows
  g.push(mdFArrow(363, 44, 363, 66, c632.red, 2.5))
  g.push(mdFHalo(363, 38, '12 kN total', 10.5, c632.red))
  // the sharing law
  g.push(mdFPill(600, 80, '12 kN ÷ 2 planes = 6000 N per plane', 11.5))
  g.push(mdFPill(600, 128, 'A_req = 6000 ÷ 62.5 = 96 mm² EXACT', 11.5))
  g.push(mdFTxt(600, 166, 'd_req = √(4A ÷ π) = 11.055813 mm → the ladder buys 12 mm', 11, c632.ink))
  g.push(mdFTxt(600, 196, 'single shear would carry the whole 12 kN on ONE plane: A = 192 mm² EXACT,', 11, c632.mid))
  g.push(mdFTxt(600, 212, 'd_req = 15.635280 mm — the tie bar\u2019s own number. Double shear halves the pin.', 11, c632.mid))
  return mdFSvg(890, 216, 'The double-shear sketch: the pin passes through outer and inner eyes, two shear planes marked in red, the sharing law 6000 N per plane and the single-shear contrast stamped', g.join(''))
}

// ------------------------------------------------------------------
// body figure F4 — the beam walk panel
// ------------------------------------------------------------------
const mdFF4 = (): string => {
  const g: string[] = []
  g.push(mdFTxt(450, 22, 'WALK 3 — THE BEAM PRICES A SECTION MODULUS, NOT AN AREA', 11.5, c632.ink))
  // span sketch
  g.push(mdFLine(120, 130, 780, 130, c632.ink, 6))
  g.push(mdFPoly([[120, 130], [110, 146], [130, 146]], c632.ink, 1.8, '#dce5ec'))
  g.push(mdFPoly([[780, 130], [770, 146], [790, 146]], c632.ink, 1.8, '#dce5ec'))
  g.push(mdFArrow(450, 70, 450, 118, c632.red, 2.5))
  g.push(mdFHalo(450, 64, 'W = 12 kN at midspan', 11, c632.red))
  g.push(mdFLine(120, 168, 780, 168, c632.sep, 1.2))
  g.push(mdFTxt(120, 184, 'A', 11, c632.mid))
  g.push(mdFTxt(780, 184, 'B', 11, c632.mid))
  g.push(mdFTxt(450, 184, 'L = 500 mm', 11, c632.mid))
  // M diagram hint
  g.push(mdFPoly([[120, 232], [450, 196], [780, 232]], c632.orange, 2.2, '#f3ecfa'))
  g.push(mdFHalo(450, 214, 'M_max = W·L ÷ 4 = 1,500,000 N·mm EXACT', 11, '#5b21b6'))
  // the section walk
  g.push(mdFPlate(150, 250, 600, 66, '#f5f8f7'))
  g.push(mdFRect(200, 258, 36, 50, '#eaf3f1', c632.ink, 2))
  g.push(mdFHalo(218, 248, '30 × 60', 10.5, c632.tealInk))
  g.push(mdFTxt(450, 334, 'required Z = M ÷ σw = 12,000 mm³ EXACT', 11, c632.ink))
  g.push(mdFTxt(450, 350, 'the h = 2b rectangle: Z = 2b³ ÷ 3, so b³ = 18,000 EXACT → 26.207414 × 52.414827 mm', 10.5, c632.ink))
  g.push(mdFTxt(450, 366, 'the plate 30 × 60 buys Z = 18,000 mm³ EXACT → σ = 83.333333 MPa → n = 3.0 EXACT', 10.5, c632.tealInk, 'middle', '700'))
  return mdFSvg(890, 380, 'Walk 3: the simply supported jib with the midspan load, the parabolic bending-moment hint peaking at 1,500,000 N-millimetre EXACT, and the section walk to the 30 by 60 plate at n = 3.0 EXACT', g.join(''))
}

// ------------------------------------------------------------------
// body figure F5 — the Kt = 3 hole field
// ------------------------------------------------------------------
const mdFF5 = (): string => {
  const g: string[] = []
  g.push(mdFTxt(450, 22, 'THE GEOMETRY TAX — A HOLE TRIPLES THE STRESS IT SITS IN', 11.5, c632.ink))
  // the plate
  g.push(mdFRect(60, 52, 400, 130, '#f5f8f7', c632.ink, 2))
  // stress flow lines crowding around the hole
  for (const dy of [-42, -21, 0, 21, 42]) {
    if (dy === 0) continue
    const y = 117 + dy
    const bulge = 46 - Math.abs(dy) * 0.55
    g.push(mdFPoly([[70, y], [230 - bulge, y], [240, y + Math.sign(dy) * 6], [250, y + Math.sign(dy) * 10], [260, y + Math.sign(dy) * 6], [270 + bulge, y], [450, y]], c632.teal, 1.6))
  }
  // the hole
  g.push(mdFCirc(250, 117, 22, '#ffffff', c632.ink, 2.2))
  g.push(mdFTxt(250, 198, '8 mm hole', 10.5, c632.ink))
  // load arrows
  g.push(mdFArrow(30, 117, 58, 117, c632.red, 2.5))
  g.push(mdFArrow(462, 117, 490, 117, c632.red, 2.5))
  g.push(mdFHalo(250, 44, '40 × 8 mm tie, P = 24 kN', 10.5, c632.red))
  // the numbers
  g.push(mdFPill(700, 70, 'σ_gross = 24000 ÷ 320 = 75 MPa EXACT', 11))
  g.push(mdFPill(700, 112, 'Kt = 3 (Kirsch 1898)', 11.5))
  g.push(mdFPill(700, 154, 'σ_peak = 3 × 75 = 225 MPa EXACT', 11, c632.red))
  g.push(mdFTxt(700, 196, 'n_eff = 250 ÷ 225 = 1.111111 — the hole nearly', 11, c632.mid))
  g.push(mdFTxt(700, 212, 'kills the margin the plain bar had built.', 11, c632.mid))
  return mdFSvg(890, 240, 'The Kt witness: stress-flow lines crowd around the 8 mm hole in the 40 by 8 tie, the peak callouts 75 MPa EXACT gross, Kt = 3 and 225 MPa EXACT peak, the effective factor 1.111111 stamped', g.join(''))
}

// ------------------------------------------------------------------
// body figure F6 — the elliptical-law family
// ------------------------------------------------------------------
const mdFF6 = (): string => {
  const g: string[] = []
  g.push(mdFTxt(450, 22, 'THE ELLIPTICAL LAW — Kt = 1 + 2a ÷ b (a ACROSS THE LOAD)', 11.5, c632.ink))
  const panels: [number, number, number, number, string][] = [
    [160, 26, 12, 5, 'a ÷ b = 2'],
    [450, 20, 8, 3, 'a ÷ b = 1'],
    [740, 14, 7, 2, 'a ÷ b = 0.5'],
  ]
  for (const [cx, ra, rb, kt, lab] of panels) {
    g.push(mdFRect(cx - 90, 48, 180, 120, '#f5f8f7', c632.sep, 1))
    g.push(mdFArrow(cx - 76, 108, cx - 52, 108, c632.red, 2))
    g.push(mdFArrow(cx + 76, 108, cx + 52, 108, c632.red, 2))
    g.push(mdFEllipse(cx, 108, ra, rb))
    g.push(mdFTxt(cx, 192, lab, 11, c632.ink, 'middle', '700'))
    g.push(mdFPill(cx, 220, 'Kt = ' + kt + ' EXACT', 12, kt >= 5 ? c632.red : c632.ink))
  }
  g.push(mdFTxt(450, 258, 'the slit limit: as b shrinks toward zero, Kt climbs without bound — cracks are deadly, fillets are mercy', 11, c632.mid))
  return mdFSvg(890, 274, 'The elliptical-hole family: three hole shapes with a over b of 2, 1 and 0.5 carrying Kt of 5, 3 and 2 EXACT, the load arrows across, the slit-limit warning beneath', g.join(''))
}

// ellipse helper (two arcs of one ellipse)
const mdFEllipse = (cx: number, cy: number, ra: number, rb: number): string =>
  '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + ra + '" ry="' + rb + '" fill="#ffffff" stroke="' + c632.ink + '" stroke-width="2"/>'

// ------------------------------------------------------------------
// solution figure S1 — the tie-with-hole re-sizing
// ------------------------------------------------------------------
const mdFS1 = (): string => {
  const g: string[] = []
  g.push(mdFTxt(450, 20, 'THE UPSIZE WALK — 40 × 8 BARELY LIVES, 50 × 8 BREATHES', 11, c632.ink))
  // before
  g.push(mdFPlate(40, 40, 360, 92, '#f5f8f7'))
  g.push(mdFRect(60, 56, 320, 60, '#ffffff', c632.ink, 2))
  g.push(mdFCirc(220, 86, 14, '#ffffff', c632.red, 2.2))
  g.push(mdFTxt(220, 148, '40 × 8: σ_peak 225 MPa EXACT · n_eff 1.111111', 10.5, c632.red, 'middle', '700'))
  // after
  g.push(mdFPlate(490, 40, 360, 92, '#f5f8f7'))
  g.push(mdFRect(510, 50, 320, 72, '#ffffff', c632.ink, 2))
  g.push(mdFCirc(670, 86, 14, '#ffffff', c632.teal, 2.2))
  g.push(mdFTxt(670, 148, '50 × 8: σ_peak 180 MPa EXACT · n_eff 1.388889', 10.5, c632.tealInk, 'middle', '700'))
  // arrows of flow
  g.push(mdFArrow(36, 86, 58, 86, c632.red, 2))
  g.push(mdFArrow(382, 86, 404, 86, c632.red, 2))
  g.push(mdFArrow(486, 86, 508, 86, c632.red, 2))
  g.push(mdFArrow(832, 86, 854, 86, c632.red, 2))
  g.push(mdFTxt(450, 168, 'same load, same hole, wider tie: the gross stress falls from 75 to 60 MPa EXACT, the peak from 225 to 180 EXACT', 11, c632.mid))
  return mdFSvg(890, 182, 'The upsize walk: before and after panels of the flat tie with the cotter hole, the 40 by 8 panel at peak 225 and margin 1.111111, the 50 by 8 panel at peak 180 and margin 1.388889', g.join(''))
}

// ------------------------------------------------------------------
// solution figure S2 — the beam section audit sketch
// ------------------------------------------------------------------
const mdFS2 = (): string => {
  const g: string[] = []
  g.push(mdFTxt(450, 20, 'THE SECTION AUDIT — WHAT THE 30 × 60 PLATE REALLY BOUGHT', 11, c632.ink))
  // the section drawn
  g.push(mdFRect(150, 44, 72, 144, '#eaf3f1', c632.ink, 2.4))
  g.push(mdFLine(120, 116, 232, 116, c632.sep, 1.4, '4 4'))
  g.push(mdFTxt(104, 120, 'N·A', 10.5, c632.mid))
  // dimension labels
  g.push(mdFArrow(150, 202, 222, 202, c632.teal, 1.8))
  g.push(mdFTxt(186, 216, 'b = 30', 10.5, c632.tealInk))
  g.push(mdFArrow(240, 44, 240, 188, c632.teal, 1.8))
  g.push(mdFTxt(252, 120, 'h = 60', 10.5, c632.tealInk, 'start'))
  // the numbers
  g.push(mdFPill(560, 62, 'Z = b·h² ÷ 6 = 30 × 3600 ÷ 6', 11))
  g.push(mdFPill(560, 100, 'Z_act = 18,000 mm³ EXACT', 11.5))
  g.push(mdFTxt(560, 136, 'σ = 1,500,000 ÷ 18,000 = 83.333333 MPa (250 ÷ 3)', 10.5, c632.ink))
  g.push(mdFTxt(560, 154, 'n = 250 ÷ 83.333333 = 3.0 EXACT', 11, c632.tealInk, 'middle', '700'))
  g.push(mdFTxt(560, 176, 'the overshoot ratio 18,000 ÷ 12,000 = 1.5 EXACT:', 10.5, c632.mid))
  g.push(mdFTxt(560, 192, 'stress divides by 1.5, the factor multiplies by 1.5.', 10.5, c632.mid))
  return mdFSvg(890, 228, 'The section audit sketch: the 30 by 60 rectangle with the neutral axis dashed, the Z arithmetic on pills, the stress 83.333333 and the factor 3.0 EXACT, the 1.5 EXACT overshoot law beneath', g.join(''))
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonMd103: Lesson = {
  id: 'md-from-stress-to-dimension',
  number: '1.3',
  title: 'From Stress to Dimension',
  concepts: ['design equation', 'axial sizing', 'double shear', 'bending stress', 'section modulus', 'stress concentration', 'Kt', 'preferred sizes', 'audit'],
  objectives: [
    'Price an area FIRST from the design equation — A = P ÷ σw for the axial tie, A = P ÷ (2·τw) per plane for the pin in double shear, Z = M ÷ σw for the beam in bending — and say why the equation runs backward from the analysis book\u2019s forward walk.',
    'Walk the full sizing ladder three times on one frame: the tie bar 192 mm² EXACT to d 15.635280 to the 16 mm shelf size, the pin 96 mm² EXACT to d 11.055813 to the 12 mm shelf size, the beam 12,000 mm³ EXACT to the 30 × 60 plate at 18,000 mm³ EXACT.',
    'Close every walk with the audit: buy the preferred size, re-compute the real stress (119.366207, 53.051648, 83.333333 MPa) and re-read the real safety factor (2.094395, 2.356194, 3.0 EXACT).',
    'Glimpse the geometry tax: a cotter hole reads Kt = 3 by Kirsch 1898, so the 40 × 8 tie peaks at 225 MPa EXACT and its margin drops to 1.111111 — then fix it honestly by upsizing to 50 × 8 (1.388889) and name the elliptical law Kt = 1 + 2a ÷ b.',
    'Buy from the stock ladder, never from the calculator: the R10 step of 1.258925, the ladder 10 to 50 mm, and the four rounding walks 15.635280 → 16, 11.055813 → 12, 18.499913 → 20, 22.111626 → 25.',
    'Carry the chapter close: the ladder walked end to end from need to codes to n to dimension, and the next chapter named — static loading and the failure theories.',
  ],
  prerequisites: ['md-factor-of-safety-priced'],
  sources: ['eng-md-ch1-shigley-toc', 'eng-md-ch1-kt-kirsch', 'gate-2026-me-syllabus'],
  blocks: [
    /* ==================== section 1: the drawing answers backward ==================== */
    { kind: 'heading', text: 'The question the drawing answers' },
    { kind: 'para', text: 'Last lesson you met the factor of safety: the strength divided by the working stress, priced honestly. Today the ratio flips around. The designer does not ask what stress a given bar carries. The designer asks a stranger question: how BIG should the bar be so the stress it carries stays under the allowance? The analysis book walked forward: load, then stress, then a verdict. Design walks backward: allowance first, then the size that makes the forward walk safe. That backward walk is the whole craft of this chapter, and it fits in one sentence: pick the allowance, divide the load by it, and the answer is an area.' },
    { kind: 'para', text: 'Think of a cookie sheet and a cutting line. You have exactly one cup of dough (the load). You have decided the cookies must never be thicker than two centimetres (the allowance). The area of the tray you spread the dough over is no longer a free choice — one cup spread thin gives one area, and the thickness falls wherever the area grows. The design equation is exactly that division: spread the load over enough area and no spot of the part works harder than the allowance you chose. Everything else in this lesson is bookkeeping on top of that one division.' },
    { kind: 'para', text: 'Our story world stays the workshop crate-lift from the two lessons before. The crate and its lifting block weigh 12 kN. The frame analysis — done the strength-of-materials way, in that book\u2019s own language — handed us three members to size: the tie bar pulling with 24 kN EXACT, the pulley pin squeezed in double shear with 6000 N on each of its two planes, and the jib beam bent by a midspan pull over a 500 mm span. Three members, three load states, three design equations. Same allowance, same steel, same shelf of stock sizes. By the end of the lesson all three members will have real, purchasable dimensions.' },
    { kind: 'callout', tone: 'definition', title: 'The design equation', text: 'The design equation is said to be the sizing rule that runs from the allowance to the geometry: the required area is the load divided by the allowable stress, A = P ÷ σw, with the shear form A = P ÷ τw (double shear splits it across the planes) and the bending form Z = M ÷ σw, where Z is the section modulus. In five-year-old words: you know the biggest squeeze the cookie dough may take, so you spread the dough over just enough tray — the tray size is the load divided by the allowed squeeze.' },
    { kind: 'terms', items: [
      { term: 'The design equation', def: 'The sizing rule A = P ÷ σw (axial), A = P ÷ τw (shear), Z = M ÷ σw (bending) — allowance first, geometry second. In five-year-old words: divide the pull by the allowed squeeze; the answer is how much material must be there.' },
      { term: 'Working stress σw', def: 'The stress the designer permits at the drawing stage, S ÷ n — 125 MPa on our register steel. In five-year-old words: the speed limit you set before anyone drives.' },
      { term: 'Double shear', def: 'A pin loaded so that TWO planes inside it must shear to break it — each plane carries half the load. In five-year-old words: one cookie snapped by two hands at once; each hand does half the snapping.' },
      { term: 'Section modulus Z', def: 'The beam\u2019s area-for-bending: the bending stress is M ÷ Z, so the required Z is M ÷ σw. In five-year-old words: a beam\u2019s muscle score; bend it with a moment and the ache is the moment divided by the muscle.' },
      { term: 'Stress concentration factor Kt', def: 'The geometry multiplier σ_max = Kt × σ_nominal that a hole or notch adds — 3 for a small circular hole in a wide plate. In five-year-old words: the crowd at a narrow door; three people try to squeeze through a gap meant for one.' },
      { term: 'Preferred sizes', def: 'The stock ladder a workshop actually shelves — 10, 12, 16, 20, 25, 32, 40, 50 mm — stepped by the R10 law 1.258925. In five-year-old words: the shop does not sell a 15.635280 mm bar; it sells the sizes on its shelf, so you take the next one up.' },
      { term: 'The audit', def: 'The closing loop of every walk: buy the preferred size, re-compute the real stress, re-read n = S ÷ σ_real. In five-year-old words: after you buy the shelf size, step on the scale again and see what you really got.' },
      { term: 'Kirsch, 1898', def: 'The elasticist who first solved the hole-in-a-plate stress field and found the edge stress triples: Kt = 3. In five-year-old words: the first person to measure how hard a doorway crowds.' },
    ] },
    { kind: 'figure', caption: 'The three-walk menu: the tie bar priced axially, the pulley pin priced in double shear, the jib priced in bending — one frame, one allowance, three design equations', svg: mdFF1() },

    /* ==================== section 2: walk 1, the tie bar ==================== */
    { kind: 'heading', text: 'Walk 1 — the tie bar, priced axially' },
    { kind: 'para', text: 'The tie is the frame\u2019s shallow brace at 30 degrees, and its pull is T = 12 ÷ sin(30°) = 24 kN EXACT — the vertical half of its tension carries the whole block. The allowance is the one you priced last lesson: ductile steel, yield 250 MPa, static load, safety factor 2, so σw = 125 MPa. The design equation divides the pull by the allowance: A = 24000 ÷ 125 = 192 mm² EXACT. Notice what the division bought: not a diameter, an AREA. The equation speaks in areas; the shop sells diameters; the bridge between them is the circle\u2019s area formula, and it is the next step of the walk.' },
    { kind: 'para', text: 'The bridge: A = π·d² ÷ 4, so d = √(4A ÷ π) = √(768 ÷ π) = 15.635280 mm. The calculator\u2019s number is a truth about geometry, not a thing you can buy. The workshop shelves round bar in the preferred ladder — 10, 12, 16, 20, 25, 32, 40, 50 millimetres — and the honest rule is UP: the first ladder size at or above the computed one. 15.635280 climbs to 16 mm. Buying smaller would let the real stress beat the allowance; buying the next rung up is how the design respects both the arithmetic and the shelf.' },
    { kind: 'example', title: 'Illustration 1 — the tie bar walked end to end', steps: [
      'Allowance first: ductile, static, n = 2 on S_yt = 250 MPa → σw = 250 ÷ 2 = 125 MPa EXACT.',
      'Area from the design equation: A = P ÷ σw = 24000 ÷ 125 = 192 mm² EXACT.',
      'Diameter from the circle: d = √(4A ÷ π) = √(768 ÷ π) = 15.635280 mm.',
      'The shelf: the ladder says 16 mm — UP from 15.635280, never down.',
      'The audit: A_act = π ÷ 4 × 16² = 201.061930 mm², so σ_act = 24000 ÷ 201.061930 = 119.366207 MPa, and n_act = 250 ÷ 119.366207 = 2.094395.',
      'The verdict: the bought bar is slightly stronger than the spec asked — the round-up IS the margin, and the audit is the receipt that proves it.',
    ], answer: 'A_req = 192 mm² EXACT; d_req = 15.635280 mm; buy 16 mm; the audit reads σ_act = 119.366207 MPa and n_act = 2.094395.' },
    { kind: 'figure', caption: 'Walk 1 panel: from the allowance through the area and the diameter to the shelf size, and the audit closing the loop at 2.094395', svg: mdFF2() },
    { kind: 'callout', tone: 'insight', title: 'Why the audit always lands above the spec', text: 'Every walk here buys a bigger area than the equation demanded, because the ladder only sells whole rungs upward. Bigger area, smaller real stress, higher real safety factor — the direction is always safe. In five-year-old words: the shop sells the next size up, so you always get a little more cookie than the recipe needed; the audit is weighing it to know how much more.' },

    /* ==================== section 3: walk 2, the pin ==================== */
    { kind: 'heading', text: 'Walk 2 — the pulley pin, priced in double shear' },
    { kind: 'para', text: 'The pulley pin hangs the block, and the block pulls it with 12 kN. The pin sits in a clevis: an outer eye, an inner eye, the pin through both. If the pin broke, it would snap across TWO planes at once — the plane inside the outer eye and the plane inside the inner eye. That arrangement has a name, double shear, and it changes the arithmetic by exactly one division: each plane carries half the pull. 12 kN ÷ 2 = 6000 N per plane. The allowance is the shear cousin of the tension one: steel yields in shear at about half its tensile yield (the Tresca half-yield, τy = 125 MPa EXACT), so with n = 2 the shear allowance is τw = 62.5 MPa EXACT.' },
    { kind: 'para', text: 'The design equation for shear reads A = P ÷ τw per plane: A = 6000 ÷ 62.5 = 96 mm² EXACT. The circle bridge again: d = √(4 × 96 ÷ π) = 11.055813 mm, and the ladder lifts it to 12 mm. Now watch the audit light up: A_act = π ÷ 4 × 12² = 113.097336 mm², so τ_act = 6000 ÷ 113.097336 = 53.051648 MPa, and the real factor is n = 125 ÷ 53.051648 = 2.356194 — which is exactly 3·π ÷ 4, a small piece of arithmetic poetry the engine noticed and pinned.' },
    { kind: 'para', text: 'The contrast teaches the arrangement\u2019s worth. Give the SAME pin only ONE shear plane — single shear, the whole 12 kN on one cross-section — and the area requirement doubles: A = 12000 ÷ 62.5 = 192 mm² EXACT, d = 15.635280 mm. That is the tie bar\u2019s own number, the coincidence of two halves of one frame: what the tie needs in tension, the single-shear pin would need in shear. Double shear halves the pin. There is even a law hiding in the ratio: halving the area divides the diameter by √2 = 1.414214, and indeed 15.635280 ÷ √2 = 11.055813. Geometry keeps its promises.' },
    { kind: 'example', title: 'Illustration 2 — the pin walked, and the single-shear what-if', steps: [
      'Split the load: two planes share 12 kN → 6000 N per plane.',
      'Allowance: τy = 125 MPa EXACT, n = 2 → τw = 62.5 MPa EXACT.',
      'Area per plane: A = 6000 ÷ 62.5 = 96 mm² EXACT.',
      'Diameter: d = √(4 × 96 ÷ π) = 11.055813 mm → the ladder buys 12 mm.',
      'Audit: A_act = 113.097336 mm², τ_act = 53.051648 MPa, n = 2.356194 (exactly 3·π ÷ 4).',
      'The what-if: single shear needs A = 192 mm² EXACT and d = 15.635280 mm — double shear halves the pin, and the d ratio is √2 = 1.414214.',
    ], answer: 'A_req = 96 mm² EXACT per plane; d_req = 11.055813 mm; buy 12 mm; audit τ_act = 53.051648 MPa, n = 2.356194; single shear would need the tie\u2019s own 15.635280 mm.' },
    { kind: 'figure', caption: 'The double-shear sketch: the pin through outer and inner eyes, the two shear planes marked, 6000 N per plane, and the single-shear contrast stamped beside', svg: mdFF3() },

    /* ==================== section 4: walk 3, the beam ==================== */
    { kind: 'heading', text: 'Walk 3 — the jib beam, priced in bending' },
    { kind: 'para', text: 'The jib is the horizontal member, 500 mm between its supports, with the block hanging at midspan. A beam in bending does not carry one stress spread over one area — the stress grows and shrinks across the height of the section, and engineers bundle that whole shape story into one number, the section modulus Z. The design equation changes only its noun: Z = M ÷ σw. First the moment: M = W·L ÷ 4 for a central load on a simple span = 12000 × 500 ÷ 4 = 1,500,000 N·mm EXACT. Then the modulus: Z = 1,500,000 ÷ 125 = 12,000 mm³ EXACT. The walk now hunts a SHAPE, not an area.' },
    { kind: 'para', text: 'Pick the honest rectangle, twice as tall as wide: h = 2b. Its section modulus is Z = b·h² ÷ 6 = b·4b² ÷ 6 = 2b³ ÷ 3. Set that equal to the requirement and the cube appears: 2b³ ÷ 3 = 12000, so b³ = 18,000 EXACT and b = 26.207414 mm, h = 52.414827 mm. The calculator again hands a truth no shop shelves. The plate ladder offers 30 × 60 — the next standard section up — and its modulus lands beautifully: Z = 30 × 60² ÷ 6 = 30 × 3600 ÷ 6 = 18,000 mm³ EXACT. Exactly one and a half times the requirement. The audit closes: σ = 1,500,000 ÷ 18,000 = 83.333333 MPa (which is 250 ÷ 3), and n = 250 ÷ 83.333333 = 3.0 EXACT. The beam did not just clear the bar; it cleared it by a clean half.' },
    { kind: 'para', text: 'That overshoot is worth naming, because it is a LAW, not luck: when the bought modulus is bigger than the required one by the ratio r, the real stress is the allowance divided by r, and the real safety factor is the spec\u2019s factor multiplied by r. Here r = 18,000 ÷ 12,000 = 1.5 EXACT, so the stress fell 125 → 83.333333 and the factor rose 2 → 3.0 EXACT. One ratio, three consequences, all in the same direction. Whenever a rounding lifts you to a shelf size, compute r once and the whole audit falls out of it.' },
    { kind: 'example', title: 'Illustration 3 — the beam walked, with the overshoot law read off', steps: [
      'Moment first: M = W·L ÷ 4 = 12000 × 500 ÷ 4 = 1,500,000 N·mm EXACT.',
      'Modulus required: Z = M ÷ σw = 1,500,000 ÷ 125 = 12,000 mm³ EXACT.',
      'The h = 2b rectangle: Z = 2b³ ÷ 3 → b³ = 3 × 12000 ÷ 2 = 18,000 EXACT.',
      'Cube root: b = 26.207414 mm, h = 52.414827 mm — not on any shelf.',
      'The shelf: the 30 × 60 plate gives Z = 30 × 60² ÷ 6 = 18,000 mm³ EXACT.',
      'Audit: σ = 1,500,000 ÷ 18,000 = 83.333333 MPa, n = 3.0 EXACT; the overshoot ratio r = 1.5 EXACT ties them: stress ÷ r, factor × r.',
    ], answer: 'Z_req = 12,000 mm³ EXACT; the h = 2b walk gives 26.207414 × 52.414827 mm; buy the 30 × 60 plate (Z = 18,000 mm³ EXACT); the audit reads σ = 83.333333 MPa and n = 3.0 EXACT via the overshoot ratio 1.5 EXACT.' },
    { kind: 'figure', caption: 'Walk 3 panel: the simply supported jib with the midspan pull, the moment peak 1,500,000 N·mm EXACT, and the section walk into the 30 × 60 plate', svg: mdFF4() },

    /* ==================== section 5: the geometry tax ==================== */
    { kind: 'heading', text: 'The geometry tax — Kt glimpsed' },
    { kind: 'para', text: 'Every tie bar in the world needs a hole somewhere — ours carries a cotter hole for the clevis pin. And a hole is where the smooth story of the design equation develops a catch. The stress-flow lines through a loaded plate are like a river around a rock: they crowd around the obstruction, and where they crowd, the stress rises. The rise has a number, the stress concentration factor Kt, defined by σ_max = Kt × σ_nominal. For a small circular hole in a wide plate under pull, the answer is exact and old: Kt = 3, from Kirsch\u2019s solution of 1898. Three times the average — from nothing but geometry.' },
    { kind: 'para', text: 'Price our tie\u2019s hole honestly. The flat tie is 40 mm wide, 8 mm thick: the gross area is 320 mm², the average (gross) stress is 24000 ÷ 320 = 75 MPa EXACT. Kt = 3 lifts the edge of the hole to 3 × 75 = 225 MPa EXACT. Now read the factor of safety there: 250 ÷ 225 = 1.111111. The plain 16 mm bar you sized in walk 1 carried a factor of 2.094395; the hole it needs for its own hardware nearly erases the margin. This is why the walk never ends at the calculator — the geometry a design must carry (holes, threads, shoulders, keyways) taxes the smooth numbers, and the tax is paid at the edge of the notch.' },
    { kind: 'callout', tone: 'definition', title: 'The stress concentration factor', text: 'The stress concentration factor Kt is said to be the ratio of the highest local stress at a geometric discontinuity to the nominal stress computed on the gross (or net) section: σ_max = Kt × σ_nominal. Kt is a property of GEOMETRY alone, not of the material. In five-year-old words: the doorway law — the narrower the gap in the crowd, the harder the squeezing at the door, and the number depends only on the shape of the doorway.' },
    { kind: 'para', text: 'The honest fixes come in two shapes. The first is brute: widen the tie so the same hole sits in more steel. Upsize to 50 × 8: the gross stress falls to 24000 ÷ 400 = 60 MPa EXACT, the peak to 3 × 60 = 180 MPa EXACT, and the factor at the hole rises to 250 ÷ 180 = 1.388889. Still not the plain bar\u2019s 2.094395 — but breathing. The second fix is clever: shape the hole itself. The elliptical law Kt = 1 + 2a ÷ b (a across the load, b along it) says the circle (a ÷ b = 1) is the Kt = 3 case, an ellipse stretched ACROSS the load (a ÷ b = 2) worsens to Kt = 5, and an ellipse stretched ALONG the load (a ÷ b = 0.5) RELIEVES to Kt = 2. And the slit limit — b shrinking toward zero, a crack — sends Kt climbing without bound. That is the whole reason cracks are deadly and fillets are mercy: geometry, not strength, sets the crowd at the door.' },
    { kind: 'example', title: 'Illustration 4 — the hole priced, then upsized', steps: [
      'Gross area: 40 × 8 = 320 mm² → σ_gross = 24000 ÷ 320 = 75 MPa EXACT.',
      'The tax: Kt = 3 (Kirsch 1898) → σ_peak = 225 MPa EXACT.',
      'The margin at the hole: n_eff = 250 ÷ 225 = 1.111111.',
      'The upsize: 50 × 8 → σ_gross = 60 MPa EXACT → σ_peak = 180 MPa EXACT → n_eff = 1.388889.',
      'The ellipse law: Kt = 1 + 2a ÷ b gives 5, 3, 2 for a ÷ b = 2, 1, 0.5 — and the slit limit warns why fillets exist.',
    ], answer: 'The 8 mm hole on the 40 × 8 tie peaks at 225 MPa EXACT (n_eff 1.111111); the 50 × 8 upsize peaks at 180 MPa EXACT (n_eff 1.388889); the elliptical law prices the shapes in between.' },
    { kind: 'figure', caption: 'The Kt = 3 field: the stress-flow lines crowd around the cotter hole, the gross 75 MPa EXACT lifts to the peak 225 MPa EXACT, and the margin at the hole reads 1.111111', svg: mdFF5() },
    { kind: 'figure', caption: 'The elliptical-law family: Kt = 5, 3 and 2 EXACT for a ÷ b = 2, 1 and 0.5 — stretch across the load and pay, stretch along it and save, and never let b become a crack', svg: mdFF6() },

    /* ==================== section 6: the audit closes ==================== */
    { kind: 'heading', text: 'The audit closes the loop' },
    { kind: 'para', text: 'Stand back and read the three walks as one habit. The design equation hands a geometry (an area, or a modulus). The circle and the cube root turn it into a size. The ladder turns the size into something a workshop can hand you. And the audit turns the purchase back into numbers: re-compute the real stress on the bought geometry, re-read the real factor, and file both on the drawing. Walk 1: buy 16, audit 119.366207 MPa and 2.094395. Walk 2: buy 12, audit 53.051648 MPa and 2.356194. Walk 3: buy 30 × 60, audit 83.333333 MPa and 3.0 EXACT. Three walks, one receipt format.' },
    { kind: 'para', text: 'The ladder itself deserves one more look, because it is a code in miniature. The stock sizes 10, 12, 16, 20, 25, 32, 40, 50 mm are not folklore; they walk by (roughly) the R10 law — each step multiplies by the tenth root of ten, 1.258925 — rounded to friendly digits. That is why the four walks here landed so neatly: 15.635280 → 16, 11.055813 → 12, 18.499913 → 20, 22.111626 → 25. The step is coarse on purpose. A world that sold every conceivable diameter would stock ten thousand bars to save one gram of steel; the ladder trades a little waste for a working warehouse, and the audit prices the waste honestly as extra margin.' },
    { kind: 'callout', tone: 'theorem', title: 'The sizing ladder, stated once', text: 'Every design walk runs allowance → geometry → size → shelf → audit: the design equation divides the load by the allowance; the shape law (circle, cube root) turns the geometry into a size; the preferred ladder buys the next size UP; the audit re-prices the real stress and the real factor on what was bought. In five-year-old words: decide the biggest squeeze, divide to get the size, take the next size the shop has, then step on the scale and write down what you really got.' },

    /* ==================== section 7: the chapter close ==================== */
    { kind: 'heading', text: 'The chapter, walked end to end' },
    { kind: 'para', text: 'Three lessons, one ladder. Lesson 1.1 gave the process: the seven rungs from the need to the production floor, the codes and standards that carry everyone\u2019s priced mistakes, the preferred-size ladder that keeps the workshop sane. Lesson 1.2 gave the honest ratio: the factor of safety, the yield-and-ultimate split between ductile and brittle, the uncertainty ladder that justifies every n above 1, and the design factor that sizes the load before the part exists. And this lesson gave the walks themselves: three members of one frame, three load states, three design equations, three audits — 16 mm, 12 mm, 30 × 60, with the real factors 2.094395, 2.356194 and 3.0 EXACT filed on the drawing.' },
    { kind: 'para', text: 'The machine-design book now knows how to size a part against ONE number, the allowance. What it does not yet know is which number to trust when the stress is not one simple pull — when a shaft bends and twists at once, when the steel is brittle, when the state of stress has three faces. That is the next chapter\u2019s business: static loading and the failure theories, where the allowance itself gets built — Tresca and von Mises priced on real stress states, and the honest choice between them by material class. The walks you just learned will run again there, one level deeper, and the audit will still close every one of them.' },
    { kind: 'example', title: 'Illustration 5 — the examiner\u2019s close', steps: [
      'The frame: W = 12 kN; tie 24 kN EXACT at 30°; pin 12 kN double shear (6000 N per plane); jib M = 1,500,000 N·mm EXACT.',
      'The allowance: σw = 125 MPa EXACT (S_yt 250, n 2); τw = 62.5 MPa EXACT.',
      'Walk 1: A 192 mm² EXACT → d 15.635280 → buy 16 → audit 119.366207 MPa, n 2.094395.',
      'Walk 2: A 96 mm² EXACT per plane → d 11.055813 → buy 12 → audit 53.051648 MPa, n 2.356194.',
      'Walk 3: Z 12,000 mm³ EXACT → 26.207414 × 52.414827 → buy 30 × 60 → audit 83.333333 MPa, n 3.0 EXACT.',
      'The tax: the cotter hole reads Kt = 3 → 225 MPa EXACT at the edge → n_eff 1.111111; the 50 × 8 upsize answers 1.388889.',
    ], answer: 'The chapter\u2019s receipt: three members sized by allowance → geometry → shelf → audit, the numbers 16 mm, 12 mm, 30 × 60 with real factors 2.094395, 2.356194, 3.0 EXACT — and the hole\u2019s tax priced at 1.111111 before the upsize answered it.' },

    { kind: 'quiz', title: 'Check yourself — seat 1.3', items: [
      { q: 'A tie bar carries a static pull of P. Which area does the design equation price FIRST?',
        options: ['A = M ÷ σw, the bending modulus', 'A = P ÷ σw, the pull over the allowable stress', 'A = P ÷ (2·τw), the double-shear split', 'A = π·d³ ÷ 6, the cube of the diameter', 'A = P × σw, the pull times the allowance'],
        answer: 1,
        explain: 'Axial loading prices the simple area: A = P ÷ σw. The bending modulus Z = M ÷ σw belongs to walk 3, the double-shear split to walk 2, and multiplying by the allowance has no meaning at all — the equation always DIVIDES the load by what the material may carry.' },
      { q: 'The pulley pin carries 12 kN in double shear. What force must EACH shear plane carry?',
        options: ['12 kN', '24 kN', '3 kN', '6 kN', '9 kN'],
        answer: 3,
        explain: 'Double shear splits the pull across two internal planes: 12 kN ÷ 2 = 6000 N = 6 kN per plane. That halving is the whole point of the clevis arrangement — single shear would put the whole 12 kN on one plane and double the required area from 96 mm² to 192 mm² EXACT.' },
      { q: 'The jib carries M = 1,500,000 N·mm and the allowance is 125 MPa. What section modulus does the design equation demand?',
        options: ['6,000 mm³', '9,000 mm³', '12,000 mm³', '18,000 mm³', '24,000 mm³'],
        answer: 2,
        explain: 'Z = M ÷ σw = 1,500,000 ÷ 125 = 12,000 mm³ EXACT. The 30 × 60 plate the ladder buys carries 18,000 mm³ EXACT — the overshoot ratio 1.5 EXACT that turns the allowance 125 into the real 83.333333 MPa and the factor 2 into 3.0 EXACT.' },
      { q: 'The 40 × 8 tie carries its cotter hole. With Kt = 3, what stress does the hole\u2019s edge see?',
        options: ['75 MPa', '150 MPa', '200 MPa', '240 MPa', '225 MPa'],
        answer: 4,
        explain: 'The gross stress is 24000 ÷ 320 = 75 MPa EXACT, and the hole triples it at the edge: 3 × 75 = 225 MPa EXACT. That peak leaves only 250 ÷ 225 = 1.111111 of margin — the geometry tax that makes the 50 × 8 upsize (peak 180 MPa EXACT, n_eff 1.388889) worth buying.' },
      { q: 'The shock-sized tie computes d_req = 22.111626 mm. Which stock size does the ladder law buy?',
        options: ['12 mm', '16 mm', '25 mm', '32 mm', '20 mm'],
        answer: 2,
        explain: 'The honest rule is UP to the nearest ladder size at or above the computed one: 22.111626 climbs to 25 mm (the ladder runs 10, 12, 16, 20, 25, 32, 40, 50 by the R10 step of 1.258925). Buying 20 would leave the real stress above the allowance — never down.' },
    ] },

    { kind: 'exercises', title: 'Practice — seat 1.3', sets: [
      { level: 'L1', questions: [
        { q: 'A hanger rod carries a static pull of 8000 N on the same register steel (σw = 125 MPa). Walk the design equation and the circle bridge.',
          solution: [
            'Sol. The design equation first: A = P ÷ σw = 8000 ÷ 125 = 64 mm² EXACT.',
            'Now, the circle bridge: d = √(4A ÷ π) = √(256 ÷ π) = 9.027033 mm.',
            'So, the ladder: the first stock size at or above 9.027033 is 10 mm.',
            'Hence the audit: A_act = π ÷ 4 × 10² = 78.539816 mm², σ_act = 8000 ÷ 78.539816 = 101.859164 MPa, n_act = 250 ÷ 101.859164 = 2.454369.',
            '∴ A_req = 64 mm² EXACT, d_req = 9.027033 mm, buy 10 mm; the audit reads 101.859164 MPa and a real factor of 2.454369.',
          ], answer: 'A = 64 mm² EXACT; d_req = 9.027033 mm; buy 10 mm; σ_act = 101.859164 MPa, n_act = 2.454369.' },
        { q: 'State, in order, the four stages of the sizing walk and say why the audit is not optional.',
          solution: [
            'Sol. Stage 1, the allowance: σw = S ÷ n, the stress the drawing may let live.',
            'Now, stage 2, the geometry: the design equation divides the load by it (A or Z).',
            'So, stage 3, the shelf: the shape law gives a raw size and the preferred ladder buys the next one UP.',
            'Hence stage 4, the audit: re-compute the real stress on the bought geometry and re-read n = S ÷ σ_act.',
            '∴ The audit is not optional because the shelf only sells approximations — the receipt (119.366207, 53.051648, 83.333333 MPa on our three walks) is the proof the approximation is safe, and the drawing files it.',
          ], answer: 'Allowance → geometry → shelf → audit; the audit matters because the ladder sells approximations and the drawing must carry their honest re-priced numbers.' },
        { q: 'The tie bar\u2019s audit read 119.366207 MPa on 201.061930 mm². Show the unit bridge that makes those numbers one sentence.',
          solution: [
            'Sol. The load is 24000 N and the bought area is 201.061930 mm².',
            'Now, the bridge: 1 MPa = 1 N per mm², so newtons divided by square millimetres read directly in MPa.',
            'So, σ_act = 24000 ÷ 201.061930 = 119.366207 N per mm² = 119.366207 MPa.',
            'Hence the same bridge priced every walk: 53.051648 and 83.333333 both came from N over mm².',
            '∴ One unit bridge — 1 MPa = 1 N/mm² — turns every stress arithmetic in the book into plain division with no conversions to drop.',
          ], answer: 'Because 1 MPa = 1 N/mm², σ_act = 24000 ÷ 201.061930 = 119.366207 N/mm² = 119.366207 MPa — the bridge that carried all three walks.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Walk the tie bar end to end: from P = 24 kN and σw = 125 MPa to the bought size and the audit numbers.',
          solution: [
            'Sol. A_req = 24000 ÷ 125 = 192 mm² EXACT.',
            'Now, d_req = √(4 × 192 ÷ π) = √(768 ÷ π) = 15.635280 mm.',
            'So, the ladder buys 16 mm (up, never down).',
            'Hence the audit: A_act = 64·π = 201.061930 mm², σ_act = 375 ÷ π = 119.366207 MPa, n_act = 2·π ÷ 3 = 2.094395.',
            '∴ Buy 16 mm; the receipt reads 119.366207 MPa and a real factor of 2.094395.',
          ], answer: '192 mm² EXACT → 15.635280 mm → 16 mm; σ_act = 119.366207 MPa, n_act = 2.094395.',
          figures: [{ caption: 'walk 1 re-drawn: the pull, the area, the diameter, the shelf size and the audit\u2019s two numbers, all on one bar', svg: mdFF2() }] },
        { q: 'Contrast the pin in double shear with the same pin in single shear, and read the √2 law out of the pair.',
          solution: [
            'Sol. Double shear: 6000 N per plane, A_req = 6000 ÷ 62.5 = 96 mm² EXACT, d_req = 11.055813 mm.',
            'Now, single shear: the whole 12 kN on one plane, A_req = 12000 ÷ 62.5 = 192 mm² EXACT, d_req = 15.635280 mm.',
            'So, the area ratio is 2 EXACT — double shear halves the pin\u2019s area need.',
            'Hence the diameter ratio: d scales with √A, so d_single ÷ d_double = √2 = 1.414214 (15.635280 ÷ 1.414214 = 11.055813, checked).',
            '∴ Double shear halves the area and divides the diameter by √2 = 1.414214 — the clevis buys its keep in exactly those two numbers.',
          ], answer: '96 vs 192 mm² EXACT; 11.055813 vs 15.635280 mm; the ratio is √2 = 1.414214 exactly.' },
        { q: 'Audit the bought 12 mm pin: area, real shear stress, real safety factor — and name the exact closed form hiding in the factor.',
          solution: [
            'Sol. A_act = π ÷ 4 × 12² = 36·π = 113.097336 mm².',
            'Now, τ_act = 6000 ÷ 113.097336 = 53.051648 MPa.',
            'So, n = τy ÷ τ_act = 125 ÷ 53.051648 = 2.356194.',
            'Hence the closed form: 125 × 36·π ÷ 6000 = 3·π ÷ 4 exactly — 2.356194 is 3π/4 wearing a decimal coat.',
            '∴ The audit: 113.097336 mm², 53.051648 MPa, n = 2.356194 = 3·π ÷ 4.',
          ], answer: 'A_act = 113.097336 mm²; τ_act = 53.051648 MPa; n = 2.356194, exactly 3π/4.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Walk the jib beam end to end: from W = 12 kN on L = 500 mm to the bought plate and the audit, naming the overshoot law as you go.',
          solution: [
            'Sol. M = W·L ÷ 4 = 12000 × 500 ÷ 4 = 1,500,000 N·mm EXACT.',
            'Now, Z_req = M ÷ σw = 1,500,000 ÷ 125 = 12,000 mm³ EXACT.',
            'So, the h = 2b rectangle: Z = 2b³ ÷ 3 → b³ = 18,000 EXACT → b = 26.207414 mm, h = 52.414827 mm.',
            'Hence the shelf: the 30 × 60 plate gives Z = 30 × 3600 ÷ 6 = 18,000 mm³ EXACT.',
            'The audit: σ = 1,500,000 ÷ 18,000 = 83.333333 MPa and n = 3.0 EXACT.',
            '∴ Buy 30 × 60; the overshoot ratio 18,000 ÷ 12,000 = 1.5 EXACT ties it: stress ÷ 1.5, factor × 1.5.',
          ], answer: 'M = 1,500,000 N·mm EXACT; Z_req = 12,000 mm³ EXACT; buy 30 × 60; σ = 83.333333 MPa, n = 3.0 EXACT, via the overshoot ratio 1.5 EXACT.',
          figures: [{ caption: 'the section audit: the 30 × 60 rectangle, its modulus arithmetic and the 1.5 EXACT overshoot law that connects allowance, real stress and real factor', svg: mdFS2() }] },
        { q: 'Derive the h = 2b rectangle\u2019s modulus law from scratch and check it at the bought plate.',
          solution: [
            'Sol. A rectangle of base b and height h bends with Z = b·h² ÷ 6.',
            'Now, set h = 2b: Z = b·(2b)² ÷ 6 = b·4b² ÷ 6 = 2b³ ÷ 3.',
            'So, the requirement 12,000 forces 2b³ ÷ 3 = 12,000, i.e. b³ = 18,000 EXACT.',
            'Hence the check at the shelf: b = 30, h = 60 → Z = 30 × 3600 ÷ 6 = 18,000 mm³ EXACT — and note 30³ = 27,000 while 2 × 30³ ÷ 3 = 18,000: the law agrees with the direct formula.',
            '∴ Z = 2b³ ÷ 3 for the h = 2b family; it priced b³ = 18,000 EXACT and certifies the 30 × 60 plate at 18,000 mm³ EXACT.',
          ], answer: 'Z = b·h² ÷ 6 becomes 2b³ ÷ 3 when h = 2b; at 30 × 60 it reads 18,000 mm³ EXACT, matching the direct formula.' },
        { q: 'The ladder bought 30 × 60 where 26.207414 × 52.414827 was computed. Show that ONE ratio carries the whole audit.',
          solution: [
            'Sol. The overshoot ratio: r = Z_act ÷ Z_req = 18,000 ÷ 12,000 = 1.5 EXACT.',
            'Now, stress obeys the same ratio inverted: σ_act = σw ÷ r = 125 ÷ 1.5 = 83.333333 MPa.',
            'So, the factor obeys the ratio directly: n_act = n_spec × r = 2 × 1.5 = 3.0 EXACT.',
            'Hence one division bought three conclusions: 1.5 EXACT, 83.333333 MPa, 3.0 EXACT.',
            '∴ The audit is one ratio long whenever the shelf lands cleanly: r = 1.5 EXACT, and stress ÷ r, factor × r do the rest.',
          ], answer: 'r = 1.5 EXACT; σ_act = 125 ÷ 1.5 = 83.333333 MPa; n_act = 2 × 1.5 = 3.0 EXACT.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Price the cotter hole on the 40 × 8 tie: gross stress, peak stress, margin at the hole.',
          solution: [
            'Sol. Gross area: 40 × 8 = 320 mm² → σ_gross = 24000 ÷ 320 = 75 MPa EXACT.',
            'Now, the tax: Kt = 3 by Kirsch\u2019s 1898 solution for a small circular hole in a wide plate.',
            'So, σ_peak = 3 × 75 = 225 MPa EXACT at the hole\u2019s edge.',
            'Hence the margin there: n_eff = 250 ÷ 225 = 1.111111 (exactly 10 ÷ 9).',
            '∴ The hole\u2019s receipt: 75 → 225 MPa EXACT and a margin of 1.111111 — the plain bar\u2019s 2.094395 nearly erased by geometry.',
          ], answer: 'σ_gross = 75 MPa EXACT; σ_peak = 225 MPa EXACT; n_eff = 1.111111.',
          figures: [{ caption: 'the upsize walk: the 40 × 8 tie at peak 225 EXACT beside the 50 × 8 tie at peak 180 EXACT — same load, same hole, more steel', svg: mdFS1() }] },
        { q: 'Upsize the tie to 50 × 8 and show the hole\u2019s tax in the new numbers.',
          solution: [
            'Sol. New gross area: 50 × 8 = 400 mm² → σ_gross = 24000 ÷ 400 = 60 MPa EXACT.',
            'Now, the same Kt = 3: σ_peak = 180 MPa EXACT.',
            'So, n_eff = 250 ÷ 180 = 1.388889 (exactly 25 ÷ 18).',
            'Hence the honest reading: the margin rose from 1.111111 to 1.388889 — better, still short of the plain bar\u2019s 2.094395.',
            '∴ The 50 × 8 receipt: 60 → 180 MPa EXACT, n_eff = 1.388889; geometry still taxes, but the tie can breathe.',
          ], answer: 'σ_gross = 60 MPa EXACT; σ_peak = 180 MPa EXACT; n_eff = 1.388889 (25/18).' },
        { q: 'Read the elliptical law Kt = 1 + 2a ÷ b three ways and state the slit warning.',
          solution: [
            'Sol. The circle: a ÷ b = 1 → Kt = 1 + 2 = 3 EXACT (Kirsch\u2019s case).',
            'Now, stretched across the load: a ÷ b = 2 → Kt = 1 + 4 = 5 EXACT — worse.',
            'So, stretched along the load: a ÷ b = 0.5 → Kt = 1 + 1 = 2 EXACT — relief.',
            'Hence the slit limit: b → 0 (a crack) sends 2a ÷ b upward without bound; no material strength outruns it.',
            '∴ Kt reads 5, 3, 2 EXACT for a ÷ b = 2, 1, 0.5 — and the slit limit is the reason cracks are deadly and fillets are mercy.',
          ], answer: 'Kt = 5, 3, 2 EXACT for a/b = 2, 1, 0.5; as b → 0 the factor climbs without bound — fillets and radii are the design\u2019s mercy.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Essay: one frame, three load states, three design equations. Show that the walks differ only in the noun the equation prices.',
          solution: [
            'Sol. The tie is pulled: its noun is AREA, A = P ÷ σw, and the circle turns 192 mm² EXACT into 15.635280 mm.',
            'Now, the pin is sheared on two planes: the noun is still AREA but the allowance is the shear cousin, A = 6000 ÷ 62.5 = 96 mm² EXACT per plane.',
            'So, the jib is bent: the noun changes to the SECTION MODULUS, Z = M ÷ σw = 12,000 mm³ EXACT, because bending stress lives in a shape, not a spot.',
            'Hence the shared skeleton: allowance → divide → shape law → ladder → audit. Every walk here ran it; only the noun and the shape law changed.',
            '∴ One habit, three costumes: the design equation always divides the load state by the allowance; the geometry (circle, cube root) and the noun (area, modulus) are the only things that move.',
          ], answer: 'The three walks share allowance → divide → shape → ladder → audit; they differ only in the noun priced (area vs modulus) and the shape law applied (circle vs cube root).' },
        { q: 'Essay: what does the finished drawing carry, and why is that file the design\u2019s real deliverable?',
          solution: [
            'Sol. The drawing carries the specification: the loads handed over by the frame analysis (24 kN EXACT, 12 kN double shear, the 500 mm span).',
            'Now, it carries the decisions: the allowance 125 MPa EXACT, the factors chosen (2 static, and the shock walk\u2019s 4 where the load may arrive hard).',
            'So, it carries the purchases: 16 mm bar, 12 mm pin, the 30 × 60 plate — shelf names, not calculator dreams.',
            'Hence it carries the audits: 119.366207, 53.051648, 83.333333 MPa and the real factors 2.094395, 2.356194, 3.0 EXACT — the receipts proving each purchase.',
            '∴ The drawing is the design\u2019s deliverable because it holds the whole honest chain — spec, decision, purchase, audit — and any future reader can re-walk it from those four layers alone.',
          ], answer: 'The drawing files the spec, the allowance decisions, the shelf purchases (16, 12, 30 × 60) and the audit receipts (119.366207 / 53.051648 / 83.333333 MPa with factors 2.094395 / 2.356194 / 3.0 EXACT) — the whole chain is the deliverable.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the seat as an examiner: restate the chapter\u2019s receipt and hand the reader to the next chapter.',
          solution: [
            'Sol. The chapter\u2019s receipt: three members of the crate-lift sized by one habit — allowance → geometry → shelf → audit.',
            'Now, the numbers: the tie buys 16 mm (n_act 2.094395), the pin buys 12 mm (n_pin 2.356194), the jib buys 30 × 60 (n_beam 3.0 EXACT).',
            'So, the tax is priced too: the cotter hole reads Kt = 3, peaking at 225 MPa EXACT and 1.111111 of margin, answered by the 50 × 8 upsize at 1.388889.',
            'Hence the habit generalizes: whatever the load state, the design equation divides it by the allowance, the ladder buys up, and the audit files the truth.',
            '∴ Next chapter: static loading and the failure theories — where the allowance itself is built, Tresca and von Mises priced on real stress states, and the walks run one level deeper with the same audit closing every one.',
          ], answer: 'Receipt: 16 mm, 12 mm, 30 × 60 with real factors 2.094395, 2.356194, 3.0 EXACT, plus the hole\u2019s tax at 1.111111 answered by 1.388889. On to ch.2 — the failure theories build the allowance itself.',
        },
      ] },
    ] },
  ],
}

export default lessonMd103
