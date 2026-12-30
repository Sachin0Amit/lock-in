import type { Block, Lesson } from '../../../types'

// seat 1.1 (md101), ENG RUN 54 — machine-design ch.1, lesson 'The Design Process and Its Codes'.
// Born ELI5 (amendment 17): the voice of docs/project/ELI5_PEDAGOGY.md carries the whole seat —
// tiny sentences, home-first analogies, name-and-gloss, warm coach — while every formal anchor
// and every Cengage solution staircase stays (Sol. inline, Now,/So,/Hence, ∴ terminal line).
// REGISTER M1 (the crate-lift story world, declared loads — the frame analysis is the handoff,
// not re-derived): crate + block W = 12 kN; two-fall block, 6000 N on each rope leg; the pulley
// pin carries 12 kN in DOUBLE shear, 6000 N per plane; the tie braces the jib tip at 30 deg to
// the horizontal, its vertical component carries the pull, T = 12/sin(30°) = 24 kN EXACT; the
// jib takes 20.784610 kN of compression. Register M8 (the R10 preferred-size ladder): the step
// is the tenth root of ten, 1.258925; the raw series 12.589254, 15.848932, 19.952623, 25.118864,
// 31.622777 (the fifth step is √1000), 39.810717, 50.118723; the stock ladder 10, 12, 16, 20,
// 25, 32, 40, 50 mm; the four honest walks 15.635280 → 16, 11.055813 → 12, 18.499913 → 20,
// 22.111626 → 25 — UP every time. Register M9 (structure): the design ladder has EXACTLY 7
// rungs (the need, the synthesis, the analysis, the material, the element sizing, the drawing,
// the production and test — tests feed the spec); the three species adaptive / developmental /
// new (the hoist is developmental — declared); the 12 general considerations; six code bodies
// ISO, ASME (B1.1 unified inch screw threads; B18 bolts, nuts, screws; B30 cranes, hoists,
// lifting), AGMA, SAE, AISC, BIS; Shigley ch.1's 15 section titles as the real-book map.
// All numbers ride scripts/pin_check_md1.py (87/87 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are OURS;
// no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdD — palette c612, font f612 (seat 1.1 only)
// ------------------------------------------------------------------
const c612 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#9a4a08', orange: '#5b21b6', red: '#b91c1c', green: '#1d4ed8', panel: '#dce5ec', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f612 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdDSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdDTxt = (x: number, y: number, s: string, size = 13, color = c612.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f612 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdDLine = (x1: number, y1: number, x2: number, y2: number, color = c612.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdDCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c612.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdDDot = (x: number, y: number, color = c612.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdDArrow = (x1: number, y1: number, x2: number, y2: number, color = c612.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdDLine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdDHalo = (x: number, y: number, s: string, size = 13, color = c612.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f612 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdDPoly = (pts: [number, number][], color = c612.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdDRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c612.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdDPill = (cx: number, cy: number, s: string, size = 11.5, color = c612.ink): string => {
  const w = s.length * size * 0.52 + 28
  return '<rect x="' + (cx - w / 2) + '" y="' + (cy - size * 1.15) + '" width="' + w + '" height="' + size * 2.3 + '" rx="' + size * 1.15 + '" fill="#eaf3f1" stroke="' + c612.teal + '" stroke-width="1.4"/><text x="' + cx + '" y="' + (cy + size * 0.42) + '" font-family="' + f612 + '" font-size="' + size + '" fill="' + color + '" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
}
const mdDBadge = (cx: number, cy: number, s: string): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#eaf3f1" stroke="' + c612.teal + '" stroke-width="1.8"/><text x="' + cx + '" y="' + (cy + 4) + '" font-family="' + f612 + '" font-size="11" fill="' + c612.ink + '" text-anchor="middle" font-weight="700">' + s + '</text>'
const mdDArc = (cx: number, cy: number, r: number, a0: number, a1: number, color = c612.ink, w = 1.8): string => {
  const pts: [number, number][] = []
  const n = 14
  for (let i = 0; i <= n; i++) {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)])
  }
  return mdDPoly(pts, color, w)
}
const mdDZig = (x1: number, y1: number, x2: number, y2: number, n: number, color = c612.ink, w = 2.2): string => {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy)
  const ux = dx / L, uy = dy / L, px = -uy, py = ux
  const amp = 3
  let d = 'M ' + x1 + ' ' + y1 + ' L ' + (x1 + dx * 0.08) + ' ' + (y1 + dy * 0.08) + ' '
  for (let i = 0; i < n; i++) {
    const t1 = 0.08 + ((i + 0.5) / n) * 0.84, t0 = 0.08 + (i / n) * 0.84
    const sgn = i % 2 === 0 ? 1 : -1
    d += 'L ' + (x1 + dx * t0 + px * amp * sgn) + ' ' + (y1 + dy * t0 + py * amp * sgn) + ' L ' + (x1 + dx * t1 + px * amp * sgn * 0.55) + ' ' + (y1 + dy * t1 + py * amp * sgn * 0.55) + ' '
  }
  d += 'L ' + (x2 - dx * 0.06) + ' ' + (y2 - dy * 0.06) + ' L ' + x2 + ' ' + y2
  return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linejoin="round"/>'
}

// ------------------------------------------------------------------
// body figure F1 — the seven-rung design ladder
// ------------------------------------------------------------------
const mdDF1 = (): string => {
  const g: string[] = []
  g.push(mdDTxt(400, 20, 'THE SEVEN-RUNG DESIGN LADDER — ONE RUNG AT A TIME, NEVER SKIPPED', 11.5, c612.ink))
  const rungs: [string, string][] = [
    ['rung 1 — the need: the specification, written first', '#275d59'],
    ['rung 2 — the synthesis: the mechanism sketch', '#275d59'],
    ['rung 3 — the analysis: the forces priced', '#275d59'],
    ['rung 4 — the material: the selection', '#275d59'],
    ['rung 5 — the element sizing: the stresses vs the allowances', '#9a4a08'],
    ['rung 6 — the drawing: the working drawings, every size frozen', '#275d59'],
    ['rung 7 — the production and test: build it, load it, learn', '#275d59'],
  ]
  rungs.forEach((r, i) => {
    const x = 50 + i * 28, y = 58 + i * 50
    g.push(mdDRect(x, y, 690 - i * 28, 40, i === 4 ? '#fdf3e7' : c612.cream, i === 4 ? c612.amber : c612.sep, i === 4 ? 2 : 1.5, 6))
    g.push(mdDBadge(x + 26, y + 20, String(i + 1)))
    g.push(mdDTxt(x + 48, y + 25, r[0], 11, r[1], 'start', i === 4 ? '700' : '600'))
  })
  g.push(mdDLine(744, 378, 768, 378, c612.amber, 2, '6 4'))
  g.push(mdDLine(768, 378, 768, 78, c612.amber, 2, '6 4'))
  g.push(mdDArrow(768, 78, 748, 78, c612.amber, 2))
  g.push(mdDHalo(762, 228, 'tests feed the spec', 10, c612.amber, 'end'))
  g.push(mdDHalo(700, 52, 'the loop back lands on rung 1', 10, c612.amber, 'end'))
  g.push(mdDPill(400, 424, 'the ladder: need, synthesis, analysis, material, element sizing, drawing, production and test — then the loop back', 10.5))
  return mdDSvg(800, 456, 'The seven-rung design ladder drawn as an ascending staircase of bars: rung 1 the need or specification, rung 2 the synthesis or mechanism sketch, rung 3 the analysis or forces priced, rung 4 the material selection, rung 5 the element sizing where stresses meet allowances, rung 6 the working drawings, rung 7 the production and test, with a dashed loop-back arrow carrying what the tests teach from rung 7 to rung 1.', g)
}

// ------------------------------------------------------------------
// body figure F2 — the three species of design
// ------------------------------------------------------------------
const mdDF2 = (): string => {
  const g: string[] = []
  g.push(mdDTxt(400, 20, 'THE THREE SPECIES — HOW MUCH MUST BE PROVEN', 11.5, c612.ink))
  const panel = (ox: number, title: string, col: string, hot: boolean, lines: string[], v1: string, v2: string) => {
    g.push(mdDRect(ox, 56, 226, 270, c612.cream, hot ? c612.teal : c612.sep, hot ? 2.4 : 1.5, 8))
    g.push(mdDHalo(ox + 113, 84, title, 12, col, 'middle', '700'))
    if (hot) g.push(mdDHalo(ox + 113, 64, 'our hoist', 10, c612.teal))
    lines.forEach((s, i) => g.push(mdDTxt(ox + 16, 180 + i * 20, s, 10, c612.ink, 'start')))
    g.push(mdDRect(ox + 18, 252, 190, 52, '#eaf3f1', col, 1.4, 6))
    g.push(mdDHalo(ox + 113, 274, v1, 10, col))
    g.push(mdDHalo(ox + 113, 290, v2, 10, col))
  }
  // adaptive panel with its glyph
  panel(24, 'adaptive', c612.orange, false, [
    'an existing design,',
    'a new size or a new place.',
    'the idea is already proven;',
    'you stretch it, not invent it.',
  ], 'the same hoist,', 'sized for a heavier crate')
  g.push(mdDRect(54, 104, 52, 30, c612.panel, c612.ink, 1.8))
  g.push(mdDArrow(112, 119, 138, 119, c612.amber, 2.2))
  g.push(mdDRect(142, 96, 78, 44, 'none', c612.ink, 1.8))
  g.push(mdDHalo(96, 148, 'same idea, new size', 9.8, c612.orange))
  // developmental panel with its glyph
  panel(288, 'developmental', c612.teal, true, [
    'an existing design,',
    'made better.',
    'same job, improved:',
    'lighter, stronger, safer.',
  ], 'our hoist lives here —', 'developmental, declared')
  g.push(mdDRect(344, 100, 104, 44, c612.panel, c612.teal, 1.8))
  g.push(mdDArrow(396, 140, 396, 102, c612.teal, 2.6))
  g.push(mdDHalo(396, 162, 'same idea, made better', 9.8, c612.teal))
  // new panel with its glyph
  panel(552, 'new', c612.red, false, [
    'a fresh design,',
    'from a blank sheet.',
    'nothing proven yet;',
    'everything must be tested.',
  ], 'highest risk,', 'highest reward')
  g.push(mdDRect(608, 100, 104, 44, 'none', c612.mid, 1.6, 0, '6 4'))
  g.push(mdDTxt(660, 128, '?', 14, c612.mid))
  g.push(mdDHalo(660, 162, 'a fresh idea', 9.8, c612.red))
  g.push(mdDPill(400, 356, 'same sweater, new size — adaptive; same sweater, better wool — developmental; a sweater never seen — new', 10.5))
  g.push(mdDTxt(400, 430, 'the crate-lift hoist is developmental — declared: the frame is proven, the improvements are not', 10, c612.ink))
  return mdDSvg(800, 456, 'The three species of design side by side: adaptive takes an existing design and gives it a new size, developmental keeps an existing design and improves it, and new starts from a blank sheet; the crate-lift hoist is declared developmental, so it must prove its improvements and may trust the proven frame.', g)
}

// ------------------------------------------------------------------
// body figure F3 — the crate-lift story world
// ------------------------------------------------------------------
const mdDF3 = (): string => {
  const g: string[] = []
  g.push(mdDTxt(400, 20, 'THE CRATE-LIFT STORY WORLD — EVERY FORCE NAMED ON A PLATE', 11.5, c612.ink))
  // ground and hatching
  g.push(mdDLine(60, 400, 740, 400, c612.ink, 3))
  for (let i = 0; i < 9; i++) g.push(mdDLine(100 + i * 75, 400, 88 + i * 75, 412, c612.mid, 1.4))
  // mast, cap, jib
  g.push(mdDLine(140, 400, 140, 120, c612.ink, 4))
  g.push(mdDRect(130, 112, 20, 10, c612.panel, c612.ink, 1.4))
  g.push(mdDLine(140, 120, 560, 120, c612.teal, 4))
  g.push(mdDHalo(360, 134, 'the jib', 10, c612.tealInk))
  // tie at 30 degrees with the angle arc
  g.push(mdDLine(140, 362, 560, 120, c612.amber, 3))
  g.push(mdDDot(140, 362, c612.ink, 4))
  g.push(mdDLine(140, 362, 245, 362, c612.mid, 1.4, '5 4'))
  g.push(mdDArc(140, 362, 46, -30, 0, c612.orange, 1.8))
  g.push(mdDHalo(200, 345, '30°', 10.5, c612.orange))
  g.push(mdDHalo(198, 296, 'the tie braces the tip', 10, c612.amber, 'start'))
  // tie plate below the tie, with a leader
  g.push(mdDLine(334, 320, 334, 254, c612.mid, 1.2, '4 3'))
  g.push(mdDRect(250, 320, 168, 30, c612.cream, c612.amber, 1.5, 5))
  g.push(mdDHalo(334, 339, 'the tie: T = 24 kN EXACT', 10, c612.amber))
  // jib plate above the jib
  g.push(mdDRect(330, 80, 190, 30, c612.cream, c612.teal, 1.5, 5))
  g.push(mdDHalo(425, 100, 'jib compression 20.784610 kN', 10, c612.tealInk))
  // pin, rope legs, pull arrow
  g.push(mdDCirc(560, 120, 9, c612.panel, c612.ink, 2.2))
  g.push(mdDHalo(604, 104, 'the pulley pin: 12 kN, double shear', 10, c612.ink, 'start'))
  g.push(mdDHalo(604, 122, '6000 N per plane', 10, c612.red, 'start'))
  g.push(mdDZig(552, 130, 552, 300, 6, c612.mid, 2))
  g.push(mdDZig(568, 130, 568, 300, 6, c612.mid, 2))
  g.push(mdDHalo(540, 212, '6000 N', 10, c612.mid, 'end'))
  g.push(mdDHalo(582, 244, '6000 N', 10, c612.mid, 'start'))
  g.push(mdDArrow(560, 205, 560, 140, c612.red, 2.4))
  g.push(mdDHalo(560, 224, 'the 12 kN pull arrives at the tip', 10, c612.red))
  // block and crate with the W plate
  g.push(mdDRect(536, 300, 48, 34, c612.panel, c612.ink, 2))
  g.push(mdDRect(524, 340, 72, 44, c612.panel, c612.ink, 2, 4))
  g.push(mdDHalo(560, 366, 'the crate', 10, c612.ink))
  g.push(mdDRect(600, 338, 152, 32, c612.cream, c612.ink, 1.5, 5))
  g.push(mdDHalo(676, 358, 'crate + block W = 12 kN', 10, c612.ink))
  g.push(mdDPill(400, 440, 'one hoist, three honest numbers: 24 kN up the tie, 20.784610 kN down the jib, 12 kN through the pin', 11))
  return mdDSvg(800, 456, 'The crate-lift story world: a mast and jib gantry with the tie braced at 30 degrees to the horizontal, the pulley pin at the jib tip carrying 12 kilonewtons in double shear at 6000 newtons per plane, two rope legs of 6000 newtons each feeding the two-fall block and the crate of total weight W equal to 12 kilonewtons, the tie tension T of 24 kilonewtons exact, and a jib compression of 20.784610 kilonewtons.', g)
}

// ------------------------------------------------------------------
// body figure F4 — the codes landscape
// ------------------------------------------------------------------
const mdDF4 = (): string => {
  const g: string[] = []
  g.push(mdDTxt(400, 20, 'THE CODES LANDSCAPE — SIX BODIES, ONE FENCE', 11.5, c612.ink))
  const chip = (ox: number, oy: number, name: string, col: string, lines: string[]) => {
    g.push(mdDRect(ox, oy, 226, 132, c612.cream, c612.sep, 1.5, 8))
    g.push(mdDHalo(ox + 113, oy + 26, name, 13, col, 'middle', '700'))
    lines.forEach((s, i) => g.push(mdDHalo(ox + 113, oy + 52 + i * 18, s, 10, c612.ink)))
  }
  chip(24, 48, 'ISO', c612.teal, ['the world body —', 'one vocabulary, so a bolt', 'fits any nut, anywhere'])
  chip(288, 48, 'ASME', c612.orange, ['more than 500 standards;', 'the B-series owns threaded', 'and lifting hardware'])
  chip(552, 48, 'AGMA', c612.green, ['the gear people —', 'tooth counts, strengths,', 'oils and tolerances'])
  chip(24, 196, 'SAE', c612.green, ['the land-vehicle people —', 'cars, trucks, farm', 'and site machines'])
  chip(288, 196, 'AISC', c612.green, ['steel construction —', 'beams, columns, joints,', 'bolted and welded'])
  chip(552, 196, 'BIS / IS', c612.orange, ['India’s bureau;', 'IS 2062 E250 — the register', 'steel S_yt = 250 MPa echoes it'])
  g.push(mdDRect(24, 344, 752, 52, '#fdf3e7', c612.orange, 1.8, 8))
  g.push(mdDHalo(400, 360, 'the ASME B-trio — our hoist plays in B30', 10.5, c612.orange))
  g.push(mdDPill(170, 382, 'B1.1 unified inch screw threads', 10.5))
  g.push(mdDPill(415, 382, 'B18 bolts, nuts, screws', 10.5))
  g.push(mdDPill(645, 382, 'B30 cranes, hoists, lifting', 10.5))
  g.push(mdDPill(400, 426, 'a code is the priced memory of everyone’s failures — read it before you invent', 11))
  return mdDSvg(800, 456, 'The codes landscape as six chips: ISO the world body, ASME with more than 500 standards and the B-series for threaded and lifting hardware, AGMA for gears, SAE for land vehicles, AISC for steel construction, and BIS issuing the IS grades that the register steel of 250 megapascals echoes; beneath them the ASME B-trio strip names B1.1 unified inch screw threads, B18 bolts nuts and screws, and B30 cranes hoists and lifting.', g)
}

// ------------------------------------------------------------------
// body figure F5 — the R10 ladder: raw series and stock rungs
// ------------------------------------------------------------------
const mdDF5 = (): string => {
  const g: string[] = []
  g.push(mdDTxt(400, 20, 'THE R10 LADDER — RAW SERIES ABOVE, STOCK RUNGS BELOW', 11.5, c612.ink))
  const vx = (v: number): number => 70 + (v - 10) * 15.952
  g.push(mdDArrow(70, 180, 745, 180, c612.ink, 2))
  g.push(mdDHalo(760, 184, 'mm', 10, c612.mid, 'start'))
  g.push(mdDHalo(400, 128, 'each step multiplies by 1.258925 — the tenth root of ten', 10, c612.ink))
  const raw = [12.589254, 15.848932, 19.952623, 25.118864, 31.622777, 39.810717, 50.118723]
  raw.forEach((v, i) => {
    const x = vx(v)
    g.push(mdDDot(x, 180, c612.teal, 5))
    g.push(mdDLine(x, 180, x, 188, c612.mid, 1.4))
    g.push(mdDLine(x, 186, x, 290, c612.sep, 1.1, '3 4'))
    g.push(mdDHalo(x, i % 2 === 0 ? 162 : 146, v.toFixed(6), 10, c612.tealInk))
  })
  g.push(mdDHalo(90, 206, 'the raw R10 series', 10, c612.tealInk, 'start'))
  const ladder = [10, 12, 16, 20, 25, 32, 40, 50]
  ladder.forEach((v) => {
    const x = vx(v)
    g.push(mdDRect(x - 13, 294, 26, 14, c612.panel, c612.teal, 1.6, 3))
    g.push(mdDHalo(x, 326, v === 50 ? '50 mm' : String(v), 10.5, c612.tealInk))
  })
  g.push(mdDHalo(740, 340, 'sizes in mm', 10, c612.mid, 'end'))
  const walks: [number, number][] = [
    [11.055813, 12], [15.635280, 16], [18.499913, 20], [22.111626, 25],
  ]
  walks.forEach((wk, i) => {
    const x0 = vx(wk[0]), x1 = vx(wk[1])
    g.push(mdDDot(x0, 352, c612.amber, 5.5))
    g.push(mdDArrow(x0, 352, x1 - 14, 301, c612.amber, 2))
    g.push(mdDHalo(x0, i % 2 === 0 ? 384 : 398, wk[0].toFixed(6), 9.8, c612.amber))
  })
  g.push(mdDHalo(430, 336, 'computed sizes walk UP to the next rung — never down', 10, c612.amber))
  g.push(mdDPill(400, 432, 'the honest rule: walk UP — 22.111626 buys 25 even though 20 sits nearer', 11))
  return mdDSvg(800, 456, 'The R10 preferred-size ladder: the raw series dots at 12.589254, 15.848932, 19.952623, 25.118864, 31.622777, 39.810717 and 50.118723 sit on an axis where each step multiplies by 1.258925, the tenth root of ten; beneath them the stock rungs 10, 12, 16, 20, 25, 32, 40 and 50 millimetres wait, and four computed sizes 11.055813, 15.635280, 18.499913 and 22.111626 walk up to the rungs 12, 16, 20 and 25.', g)
}

// ------------------------------------------------------------------
// body figure F6 — the twelve considerations wheel
// ------------------------------------------------------------------
const mdDF6 = (): string => {
  const g: string[] = []
  g.push(mdDTxt(400, 20, 'THE TWELVE CONSIDERATIONS — SPIN THE WHEEL ON EVERY JOB', 11.5, c612.ink))
  const cx = 400, cy = 248
  const spokes: [string, string][] = [
    ['type of load and stresses', 'middle'], ['motion of parts', 'start'], ['material selection', 'start'],
    ['form and size of parts', 'start'], ['frictional resistance and lubrication', 'start'], ['convenient and economical features', 'start'],
    ['use of standard parts', 'middle'], ['safety of operation', 'end'], ['workshop facilities', 'end'],
    ['number to be manufactured', 'end'], ['cost of construction', 'end'], ['assembling', 'end'],
  ]
  g.push(mdDCirc(cx, cy, 40, c612.panel, c612.teal, 2))
  g.push(mdDTxt(cx, cy - 4, 'the 12', 11, c612.tealInk))
  g.push(mdDTxt(cx, cy + 14, 'considerations', 10.5, c612.tealInk))
  spokes.forEach((sp, i) => {
    const a = ((-90 + i * 30) * Math.PI) / 180
    const bx = cx + 120 * Math.cos(a), by = cy + 120 * Math.sin(a)
    g.push(mdDLine(cx + 48 * Math.cos(a), cy + 48 * Math.sin(a), cx + 104 * Math.cos(a), cy + 104 * Math.sin(a), c612.sep, 1.6))
    g.push(mdDBadge(bx, by, String(i + 1)))
    const lx = cx + 158 * Math.cos(a), ly = cy + 158 * Math.sin(a)
    let anchor = sp[1], ly2 = ly
    if (i === 0) ly2 = ly - 6
    if (i === 6) ly2 = ly + 14
    if (i === 1 || i === 2) ly2 = ly + 4
    if (i === 10 || i === 11) ly2 = ly + 4
    g.push(mdDHalo(lx, ly2, sp[0], 10, c612.ink, anchor))
  })
  g.push(mdDPill(400, 442, 'each consideration pokes a different rung: spin the wheel before you draw, and after', 11))
  return mdDSvg(800, 456, 'The twelve considerations wheel: twelve numbered spokes around a hub, named in order — type of load and stresses, motion of parts, material selection, form and size of parts, frictional resistance and lubrication, convenient and economical features, use of standard parts, safety of operation, workshop facilities, number to be manufactured, cost of construction, and assembling.', g)
}

// ------------------------------------------------------------------
// solution figure S1 — the stock-ladder walk
// ------------------------------------------------------------------
const mdDS1 = (): string => {
  const g: string[] = []
  g.push(mdDTxt(400, 20, 'S1 — THE STOCK-LADDER WALK: 15.635280 BUYS 16', 11.5, c612.ink))
  const bars: [number, string, string][] = [
    [60, '25 mm', 'the next honest stop'],
    [124, '20 mm', 'room to spare'],
    [188, '16 mm — THE BUY', 'up, honest — the promise kept'],
    [252, '12 mm', 'below the need: unsafe'],
  ]
  bars.forEach((b) => {
    g.push(mdDRect(120, b[0], 440, 26, b[0] === 188 ? '#eaf3f1' : c612.cream, b[0] === 188 ? c612.teal : c612.sep, b[0] === 188 ? 2 : 1.5, 5))
    g.push(mdDTxt(140, b[0] + 17, b[1], 11, b[0] === 188 ? c612.tealInk : c612.ink, 'start', b[0] === 188 ? '700' : '600'))
    g.push(mdDHalo(572, b[0] + 17, b[2], 10, b[0] === 252 ? c612.red : c612.mid, 'start'))
  })
  g.push(mdDDot(400, 240, c612.amber, 6))
  g.push(mdDArrow(400, 233, 400, 217, c612.amber, 2.4))
  g.push(mdDHalo(412, 244, 'computed 15.635280 mm', 10, c612.amber, 'start'))
  g.push(mdDPill(400, 306, 'the honest rule: UP to the first rung at or above the need — 15.635280 walks to 16', 11))
  return mdDSvg(800, 330, 'The stock-ladder walk sketch: four rungs 25, 20, 16 and 12 millimetres stacked with the biggest on top, the computed 15.635280 millimetre need sitting between the 12 and 16 rungs, and an arrow climbing up into the 16 millimetre bar, which is marked as the honest buy.', g)
}

// ------------------------------------------------------------------
// solution figure S2 — the tie at 30 degrees
// ------------------------------------------------------------------
const mdDS2 = (): string => {
  const g: string[] = []
  g.push(mdDTxt(400, 20, 'S2 — THE TIE AT 30°: THE VERTICAL LEG CARRIES THE PULL', 11.5, c612.ink))
  g.push(mdDLine(140, 290, 520, 290, c612.mid, 1.6, '5 4'))
  g.push(mdDLine(520, 71, 520, 290, c612.mid, 1.6, '5 4'))
  g.push(mdDLine(140, 290, 520, 71, c612.teal, 3))
  g.push(mdDDot(140, 290, c612.ink, 4.5))
  g.push(mdDDot(520, 71, c612.ink, 4.5))
  g.push(mdDRect(508, 278, 12, 12, 'none', c612.mid, 1.4))
  g.push(mdDArc(140, 290, 50, -30, 0, c612.orange, 1.8))
  g.push(mdDHalo(204, 272, '30°', 10.5, c612.orange))
  g.push(mdDRect(150, 96, 190, 30, c612.cream, c612.teal, 1.5, 5))
  g.push(mdDHalo(245, 115, 'the tie: T = 24 kN EXACT', 10, c612.tealInk))
  g.push(mdDRect(536, 150, 246, 32, c612.cream, c612.red, 1.5, 5))
  g.push(mdDHalo(659, 170, 'T·sin(30°) = 12 kN — the pull', 10, c612.red))
  g.push(mdDRect(240, 306, 300, 32, c612.cream, c612.amber, 1.5, 5))
  g.push(mdDHalo(390, 326, 'T·cos(30°) = 20.784610 kN — the jib push', 10, c612.amber))
  g.push(mdDPill(400, 362, 'so the tie pulls 12 kN upward: T = 12/sin(30°) = 24 kN EXACT', 11))
  return mdDSvg(800, 380, 'The tie-angle sketch: the tie runs at 30 degrees above the horizontal from the mast anchor to the jib tip, the vertical leg of its tension equals the 12 kilonewton downward pull, the horizontal leg pushes 20.784610 kilonewtons along the jib, and the hypotenuse itself is the tie tension of 24 kilonewtons exact.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonMd101: Lesson = {
  id: 'md-design-process-and-codes',
  number: '1.1',
  title: 'The Design Process and Its Codes',
  concepts: [
    'machine design',
    'design process',
    'specification',
    'synthesis',
    'analysis',
    'codes and standards',
    'standard parts',
    'preferred sizes',
    'design factor',
  ],
  objectives: [
    'Name the seven rungs of the design process in order so you can place any machine task on the right rung.',
    'Sort designs into the three species so you can declare how much proof a project still owes.',
    'Spin the twelve considerations over any design so you can catch the forgotten spoke before the shop does.',
    'Read the codes landscape (ISO, ASME with B1.1, B18, B30, AGMA, SAE, AISC, BIS) and walk a computed size UP the R10 stock ladder so you can buy honest sizes.',
  ],
  prerequisites: ['tom-critical-speed-whirling'],
  sources: ['eng-md-ch1-shigley-toc', 'eng-md-ch1-khurmi-considerations', 'eng-md-ch1-codes-landscape', 'gate-2026-me-syllabus'],
  blocks: [
    { kind: 'para', text: 'Picture a small workshop on a Saturday morning. A crate of parts and its lifting block sit on the floor. Together they weigh W = 12 kN — about the weight of a small car pressing on one spot. A little gantry hoist leans over them: one vertical post, one horizontal jib, one tie, one pulley pin, one rope. You pull the rope. The crate floats up. That whole machine had to be designed by somebody — and designed does not mean guessed. It means the designer walked a path with named steps, priced every force, and bought every part from an honest list. This lesson walks that path with you, one step at a time, using our little hoist as the guide. Keep the hoist in your head. Every idea in this chapter will shake its hand.' },
    { kind: 'figure', caption: 'fig 1.1.1 — the crate-lift story world: the mast and jib, the tie at 30°, the pulley pin (12 kN, double shear, 6000 N per plane), the two 6000 N rope legs, the crate + block W = 12 kN, the tie at T = 24 kN EXACT, the jib at 20.784610 kN of compression.', svg: mdDF3() },
    { kind: 'para', text: 'Before we climb, one rule of the house. A machine is never designed by magic. Somebody first writes down what the machine must do. Then they sketch how it might do it. Then they check the sketch with sums. Then they pick materials, sizes, drawings, and finally they build and test. In five-year-old words: you wish, you draw, you check, you build, you test. The grown-up book calls this walk the design process, and it is the map for this whole chapter. Our map has exactly seven rungs, three kinds of journeys, twelve things to think about, one rulebook of codes, and one honest ladder of sizes. That is five ideas. We will meet them all before the quiz.' },
    { kind: 'heading', text: 'The need comes first: the specification' },
    { kind: 'para', text: 'Every machine starts as a wish. You cannot build for a wish that keeps changing, so the wish is written down and pinned to the wall. The written wish is called the specification. It says what the machine must do, how hard it must work, where it must fit, how long it must last, and which rules it must obey. Until this sheet exists, nothing else may start — because a wish you cannot read is a wish you cannot build. Think of a birthday wish list before the shopping trip. The list is not the present. But without the list, you come home with the wrong present, every time.' },
    { kind: 'callout', tone: 'definition', title: 'The specification, formally and in five-year-old words', text: 'A specification is said to be the statement, written before any part exists, of what the machine must do: the duty it performs, the loads it carries, the space it must fit, the life it must last, and the codes and standards it must obey. In five-year-old words: it is the wish list you write before the shopping trip — and the shop checks every item against it, or the trip starts again.' },
    { kind: 'para', text: 'Here is our hoist’s specification, the way a careful designer writes it. Duty: lift a crate and its block, together W = 12 kN, and lower them gently, a few lifts each working day. Loads: the two-fall block splits the weight, so each of the two rope legs carries 6000 N. Space: it must fit one small workshop bay. Life: years of Saturdays, not one lucky lift. Rules: lifting hardware obeys the lifting codes — we will meet B30 soon. Five fields, one page, and the whole machine now has a contract. Can you guess which field the 6000 N came from? The loads field. The loads are declared here, priced once by the frame analysis and handed to us; the next seat walks that pricing. Our job today is to keep them honest, not to re-derive them.' },
    { kind: 'heading', text: 'The seven-rung ladder' },
    { kind: 'para', text: 'Climbing a real ladder, you take one rung at a time, and you never skip. The design process climbs the same way, and our book gives the ladder exactly seven rungs. Rung 1 is the need — the specification we just wrote. Rung 2 is the synthesis — the mechanism sketch, where you choose the parts and how they connect. Rung 3 is the analysis — the forces priced, every load found with sums. Rung 4 is the material — the selection of what the parts are made of. Rung 5 is the element sizing — the stresses versus the allowances, which decides what size each part should be. Rung 6 is the drawing — the working drawings that freeze every size in ink. Rung 7 is the production and test — build it, load it, and learn. Seven rungs. Say them once out loud; the quiz will ask.' },
    { kind: 'figure', caption: 'fig 1.1.2 — the seven-rung design ladder: need, synthesis, analysis, material, element sizing, drawing, production and test — with the dashed loop back that carries what the tests teach to rung 1.', svg: mdDF1() },
    { kind: 'callout', tone: 'definition', title: 'Synthesis and analysis, formally and in five-year-old words', text: 'A synthesis is said to be the act of choosing a scheme: which parts, which arrangement, which route the forces will take. An analysis is said to be the act of pricing that scheme: computing the forces, the stresses and the deflections the choice implies. In five-year-old words: synthesis is building the tower of blocks on the carpet; analysis is pushing it gently to find out whether it falls.' },
    { kind: 'para', text: 'Watch our hoist climb. The need wrote W = 12 kN and 6000 N per rope leg. The synthesis drew the jib, the tie braced at 30°, the two-fall block and the pin. The analysis priced the tie at T = 24 kN EXACT and the jib at 20.784610 kN of compression, with 12 kN through the pin in double shear — 6000 N per plane. The material picked steel. The element sizing chose sizes from an honest ladder, which we meet soon. The drawing froze them. The production and test built the frame and hung the crate. And then something lovely happens: the test teaches. If the tie hums, or the pin runs warm, what you learn walks back up the ladder and edits the specification. Tests feed the spec — rung 7 hands its lessons to rung 1, and the ladder becomes a wheel.' },
    { kind: 'callout', tone: 'insight', title: 'The ladder is secretly a wheel', text: 'A design is never finished on the first climb. The production and test rung sends its findings back to the need: what broke, what hummed, what cost too much. Each trip around the wheel buys a better machine. In five-year-old words: the first pancake teaches the batter.' },
    { kind: 'example', title: 'The hoist climbs the seven rungs', steps: [
      'Sol. Rung 1, the need: a crate and its block, together W = 12 kN, must rise and lower smoothly in a small workshop — the specification sheet is written first.',
      'Now, rung 2, the synthesis: a small gantry — one jib, one tie braced at 30°, one two-fall pulley block on a pin; the sketch chooses the route every force will take.',
      'So, rung 3, the analysis: the declared loads are priced — 6000 N per rope leg, 12 kN through the pin in double shear, T = 24 kN EXACT up the tie, 20.784610 kN of compression down the jib.',
      'Hence rungs 4 and 5: pick the material, then the element sizing asks what size each member should be so its stresses sit inside the allowances — the part starts to exist on paper.',
      'Now, rungs 6 and 7: the working drawings freeze every size; production and test build the frame and hang the crate, and what the test teaches feeds back into rung 1 — the loop closes.',
      '∴ Seven rungs from wish to workshop: need, synthesis, analysis, material, element sizing, drawing, production and test — and the loop back.',
    ], answer: 'The hoist climbs all seven rungs: the need (W = 12 kN specified), the synthesis (jib, tie at 30°, two-fall block, pin), the analysis (6000 N legs, 12 kN pin in double shear, 24 kN EXACT tie, 20.784610 kN jib), the material, the element sizing, the drawing, the production and test — with tests feeding the spec.' },
    { kind: 'heading', text: 'Three species of design' },
    { kind: 'para', text: 'Not every design starts from a blank sheet. Think of sweaters. Hand your uncle’s old sweater to a tailor who re-cuts it for you: same sweater, new size — that is one kind of designing. Take a proven sweater and make it warmer with better wool: same sweater, made better — a second kind. And sometimes somebody invents a sweater nobody has ever seen: a third kind. Machines have the same three species. Adaptive design takes an existing design and changes its size or arrangement. Developmental design keeps an existing design and improves it. New design starts from nothing. Our crate-lift hoist is developmental — say it with me: the hoist improves a proven frame; it does not invent one.' },
    { kind: 'figure', caption: 'fig 1.1.3 — the three species: adaptive (existing design, new size), developmental (existing design, improved — our hoist, declared) and new (fresh from a blank sheet).', svg: mdDF2() },
    { kind: 'para', text: 'Why does the species matter? Because it tells you how much you must prove. A new design must prove everything: every force, every part, every test, twice. An adaptive design inherits proofs — the old design already survived its tests, so you re-check only what the new size changed. A developmental design sits between: the frame is trusted, the improvements are not. Our hoist, being developmental, must prove its tie, its pin and its jib, and may trust the ladder of its ancestors for the rest. Species first, then effort. That ordering saves real money and real skin.' },
    { kind: 'heading', text: 'The twelve considerations' },
    { kind: 'para', text: 'A machine design is like packing a school bag. You cannot pack everything; you must think of every kind of thing: books, lunch, water, keys, the rain coat. Machine design has its own bag list, and our book names exactly twelve general considerations. In order: type of load and stresses; motion of parts; material selection; form and size of parts; frictional resistance and lubrication; convenient and economical features; use of standard parts; safety of operation; workshop facilities; number to be manufactured; cost of construction; assembling. Twelve spokes on one wheel. A good designer spins the wheel on every project and asks each spoke one question: have I thought about you today?' },
    { kind: 'figure', caption: 'fig 1.1.4 — the twelve considerations wheel: the twelve spokes named in order, from type of load and stresses around to assembling.', svg: mdDF6() },
    { kind: 'para', text: 'Spin the wheel on our hoist and watch it work. Type of load and stresses: the tie pulls, the jib squeezes, the pin shears. Motion of parts: the block rides the rope legs; the pin turns. Material selection: steel, because steel pulls and squeezes well. Form and size of parts: sizes from the honest ladder. Frictional resistance and lubrication: oil the pin, or it grumbles. Convenient and economical features: one person must be able to work it. Use of standard parts: the rope, the pin and the bolts come from catalogs. Safety of operation: B30 and a hook latch. Workshop facilities: build it with the machines the shop owns. Number to be manufactured: one hoist, maybe three. Cost of construction: the Saturday budget. Assembling: it must come through the door in pieces and bolt together inside. Twelve questions, twelve answers, one machine.' },
    { kind: 'heading', text: 'Codes and standards: the shared memory' },
    { kind: 'para', text: 'Here is a warm thought: when you read a code, you are reading other people’s scars. Long ago, somewhere, a rope snapped, a bolt stripped, a crane tipped — and the people who understood wrote down a rule so it would not happen to you. Enough rules, gathered and agreed by a standing body of experts, become a code. One agreed recipe inside a code — a thread shape, a bolt head, a rope grade — is a standard. In five-year-old words: a code is the family recipe book written in ink after somebody once burned the cake. You read it so you need not burn your own.' },
    { kind: 'callout', tone: 'definition', title: 'Codes and standards, formally and in five-year-old words', text: 'A code is said to be a set of rules, agreed by a standing body of experts, that fixes how a class of hardware is sized, made and tested; a standard is said to be one agreed recipe within it — a thread, a bolt head, a rope grade. In five-year-old words: a code is the family recipe book written in ink after somebody once burned the cake; you read it so you need not burn your own.' },
    { kind: 'para', text: 'Six bodies matter to us, and each owns its yard. ISO is the world body — one vocabulary, so a bolt made in one country fits a nut made in another. ASME is the mechanical society, with more than 500 standards, and its B-series is our hoist’s own family: B1.1 unified inch screw threads; B18 bolts, nuts, screws; B30 cranes, hoists, lifting — the very yard our gantry plays in. AGMA owns gears. SAE owns land vehicles. AISC owns steel construction. And BIS — India’s bureau — issues the IS grades; the register steel S_yt = 250 MPa echoes the IS 2062 E250 structural grade (we say echoes, declared, not derived). Six yards, one fence: whatever you build, somebody’s code already lives there.' },
    { kind: 'figure', caption: 'fig 1.1.5 — the codes landscape: ISO, ASME (with the B-trio B1.1, B18, B30), AGMA, SAE, AISC and BIS, each owning its yard of hardware.', svg: mdDF4() },
    { kind: 'para', text: 'Codes buy three quiet gifts. First, interchangeability: a standard bolt threads into any standard nut, in any city, in any decade. Second, safety: a code carries the worst lessons of a whole industry, so a young engineer starts where the old ones bled. Third, speed: when the rope, the pin and the hook are catalog parts, you draw less and build sooner — that is the use-of-standard-parts spoke of our wheel doing real work. A wise designer invents only what must be invented, and buys the rest off the shelf, with the code’s blessing stamped right on it.' },
    { kind: 'para', text: 'Reading a code is a skill too, and it is easier than it looks. Start with the scope page: it tells you which machines the code governs and which it does not — read the wrong book and every page is wasted. Our hoist reads B30 first, because B30 owns cranes, hoists and lifting. Then find the clause that owns YOUR part: the hook clause, the rope clause, the sheave clause. Each clause is short, bossy and kind: it says the minimum, not the ambition. In five-year-old words: it is the fire-drill card by the classroom door — you do not read it for fun, you read it until you could walk out blindfold. A designer who knows the clause can sketch to it from the first line, and the drawing rung becomes a formality instead of a fight.' },
    { kind: 'heading', text: 'Preferred sizes: the R10 ladder' },
    { kind: 'para', text: 'Now a secret about sizes. Machines have shoe sizes. You cannot buy a size 15.635280 shoe; you buy the 16 and walk on. Machine parts are the same: mills, stores and tools are built around agreed ladders of sizes, called preferred sizes, and a computed size is walked UP to the nearest rung. Our ladder is the R10 series: it grows each step by the same factor, the tenth root of ten, 1.258925. Start at 10 and multiply: 12.589254, 15.848932, 19.952623, 25.118864, 31.622777, 39.810717, 50.118723. The fifth step, 31.622777, is √1000 wearing a decimal coat — the halfway house of the decade. Those are the raw series, the exact rungs. What shops actually stock is a tidied ladder: 10, 12, 16, 20, 25, 32, 40, 50 mm.' },
    { kind: 'callout', tone: 'definition', title: 'Preferred sizes, formally and in five-year-old words', text: 'A preferred size is said to be one rung of an agreed ladder of sizes (such as the R10 series, stepping by the tenth root of ten, 1.258925) that mills, stores and tools are built around, so a computed size is walked UP to the nearest rung rather than made exactly. In five-year-old words: machines have shoe sizes; nobody stitches a size 15.635280 shoe — you buy the 16 and walk on.' },
    { kind: 'figure', caption: 'fig 1.1.6 — the R10 ladder: the raw series dots 12.589254 to 50.118723 above, the stock rungs 10 to 50 mm below, and the four computed sizes walking UP to 12, 16, 20 and 25.', svg: mdDF5() },
    { kind: 'para', text: 'The walking rule has one honest wrinkle, and it is the whole moral of this section. The rule is UP — to the nearest ladder size at or above the computed size. Not nearest, and never down. Watch the four walks. 15.635280 walks up to 16. 11.055813 walks up to 12. 18.499913 walks up to 20. And 22.111626 walks up to 25 — even though 20 sits nearer, because 20 would undershoot the need, and undershooting is how parts whisper before they break. Up costs a little extra metal. Down costs the thing the machine was built to protect. The ladder buys honesty; walk it up.' },
    { kind: 'callout', tone: 'warn', title: 'The rounding-down trap', text: 'The classic beginner’s slip is to round a computed size down to a tidier number, or to the nearest without checking which way nearest falls. A computed size is a need, not a wish: 22.111626 mm does not become 20 because 20 is closer — it becomes 25. In five-year-old words: the ladder is a staircase, not a slide; you may climb up it, never down.' },
    { kind: 'example', title: 'Buying from the stock ladder', steps: [
      'Sol. Four computed sizes arrive from the element-sizing rung: 15.635280, 11.055813, 18.499913 and 22.111626 mm.',
      'Now, the honest rule walks each one UP to the nearest rung of the stock ladder 10, 12, 16, 20, 25, 32, 40, 50 mm — never down.',
      'So, 15.635280 buys 16; 11.055813 buys 12; 18.499913 buys 20; and 22.111626 buys 25 — even though 20 sits nearer, because 20 would undershoot the need.',
      'Hence up costs a little stock and buys a lot of honesty: every walk lands at or above the computed size, never below it.',
      '∴ 15.635280 → 16, 11.055813 → 12, 18.499913 → 20, 22.111626 → 25 mm.',
    ], answer: 'Walks: 15.635280 to 16, 11.055813 to 12, 18.499913 to 20, 22.111626 to 25 mm — UP to the nearest stock rung every time, because a bought size below the need quietly breaks the sizing promise.' },
    { kind: 'heading', text: 'Pricing the story world' },
    { kind: 'para', text: 'Every force in this lesson is declared — priced once by the frame analysis and handed to us as a register, because pricing is the next seat’s job and mapping is ours. Hold the three pins. The crate and block weigh W = 12 kN. The two-fall block splits it, so each rope leg carries 6000 N. The pin gathers both legs and carries 12 kN in double shear — 6000 N per plane. Then the tip: the tie braces the jib at 30° to the horizontal, its vertical component carries the pull, so T = 12/sin(30°) = 24 kN EXACT, and the jib feels 20.784610 kN of compression. Three members, three honest numbers. Now walk them one at a time — the three examples below are the walk.' },
    { kind: 'example', title: 'The tie carries the jib tip: 24 kN EXACT', steps: [
      'Sol. At the jib tip the pull acts straight down with 12 kN: the two rope legs hand their 6000 N each to the pin, and the pin hands the whole 12 kN to the tip.',
      'Now, the tie braces the tip at 30° to the horizontal, so only its vertical component fights the downward pull: T·sin(30°) must equal 12 kN.',
      'So, sin(30°) = 0.5 — the 30° angle gives the tie exactly half its force in the vertical direction, and T = 12/0.5 = 24 kN EXACT.',
      'Hence the tie is sized for 24 kN of tension, and the same 24 kN hands a horizontal push of T·cos(30°) to the jib — priced in the next example.',
      '∴ T = 12/sin(30°) = 24 kN EXACT.',
    ], answer: 'T = 12/sin(30°) = 12/0.5 = 24 kN EXACT — the tie’s vertical component carries the 12 kN pull, and the 30° angle’s half-sine doubles the tension.' },
    { kind: 'example', title: 'The jib feels the squeeze: 20.784610 kN', steps: [
      'Sol. The tie pulls the jib tip with T = 24 kN EXACT along the 30° line.',
      'Now, split it at the tip: the vertical leg T·sin(30°) = 12 kN already carries the crate; the horizontal leg pushes along the jib.',
      'So, the compression = T·cos(30°) = 24 × 0.866025 = 20.784610 kN — twelve times the cosine of the same angle, priced to six decimals.',
      'Hence the joint’s story: one 24 kN tie pull arrives, and it leaves as a 12 kN vertical carry plus a 20.784610 kN squeeze down the jib.',
      '∴ Jib compression = T·cos(30°) = 20.784610 kN.',
    ], answer: 'Jib compression = 24 × cos(30°) = 20.784610 kN — the horizontal leg of the tie pull; the vertical leg, 12 kN, is the part that carries the crate.' },
    { kind: 'example', title: 'The pulley pin shares 12 kN between two planes', steps: [
      'Sol. Two rope legs arrive at the pin: 6000 N + 6000 N = 12 kN total.',
      'Now, double shear means the pin can shear across two separate planes, and the load splits evenly: 6000 N per plane.',
      'So, each plane is priced against 6000 N, half the pin total — that is the whole gift of the second plane.',
      'Hence the contrast: in single shear, one plane would swallow the full 12 kN, double the bill; double shear halves what each plane must survive.',
      '∴ The pin: 12 kN total in double shear, 6000 N per plane.',
    ], answer: 'The pin carries 12 kN in double shear — two planes share it as 6000 N per plane; single shear would charge the whole 12 kN on one plane, twice the price.' },
    { kind: 'heading', text: 'The design factor, one teaser' },
    { kind: 'para', text: 'One door stays shut today, and it opens in seat 1.2: the factor of safety. But take the teaser with you. The design factor n_d is chosen before the part exists — a margin applied to the loads while the paper is still blank. The factor of safety n is measured after the part exists — strength over working stress, graded on the finished thing. One is a promise; the other is a report card. Seat 1.2 walks both, with the hoist as the witness. Today you only need to know that the two live on opposite sides of the drawing: n_d on the loads, n on the strengths, and never to be mixed up mid-sentence.' },
    { kind: 'heading', text: 'Where the real book walks' },
    { kind: 'para', text: 'Our walk is not invented this afternoon — it is the standard walk of the whole subject, and the real book’s table of contents reads like our ladder seen from above. Its fifteen sections: Design; Mechanical Engineering Design; Interaction between Design Process Elements; Design Tools and Resources; The Design Engineer’s Professional Responsibilities; Codes and Standards; Economics; Safety and Product Liability; The Adequacy Assessment; Uncertainty; Stress and Strength; Design Factor and Factor of Safety; Reliability; Units and Preferred Units; Calculations and Significant Figures. Notice what the book does with its order: it climbs our same ladder — need, tools, codes, economics, safety — and then spends its second half on the analysis rung: uncertainty, stress and strength, the design factor and factor of safety, reliability, units, significant figures. The ladder we climbed today is the book’s own spine.' },
    { kind: 'heading', text: 'The close, and the door to 1.2' },
    { kind: 'para', text: 'One last look before the exercises. You now own the seven-rung ladder — the need, the synthesis, the analysis, the material, the element sizing, the drawing, the production and test, with tests feeding the spec. You own the three species — adaptive, developmental, new — and our hoist is developmental. You own twelve considerations, six code bodies with the ASME trio B1.1, B18, B30, the R10 law at 1.258925, the raw series to 50.118723, the stock ladder 10 to 50 mm, and four honest up-walks. The hoist hangs from three numbers: 24 kN EXACT up the tie, 20.784610 kN down the jib, 6000 N on each pin plane. Next seat prices the margin: the factor of safety, computed honestly, walk by walk. Bring the ladder. You will need the rungs.' },
    { kind: 'terms', items: [
      { term: 'Design', def: 'The act of turning a need into a plan for a part or machine that meets it. In five-year-old words: drawing the bridge from what we wish for to what we will build.' },
      { term: 'Specification', def: 'The written sheet of what the machine must do: the duty, the loads, the space, the life, the rules. In five-year-old words: the wish list written before any shopping.' },
      { term: 'Synthesis', def: 'The step where parts and arrangements are chosen and sketched — the mechanism takes shape on paper. In five-year-old words: the make-believe build, before the real build.' },
      { term: 'Analysis', def: 'The step where the forces, stresses and deflections of the chosen arrangement are computed. In five-year-old words: asking the sketch hard questions until it admits its loads.' },
      { term: 'Codes and standards', def: 'Written rules agreed by standing bodies that fix sizes, materials, tests and safe practice for a class of hardware. In five-year-old words: the family recipe book that keeps every cook from the same old burn.' },
      { term: 'Standard parts', def: 'Parts bought ready-made to a code — bolts, bearings, ropes — instead of invented per machine. In five-year-old words: snap-together bricks for machines; take the catalog part and move on.' },
      { term: 'Preferred sizes', def: 'The agreed ladders of sizes (like R10, stepping by 1.258925) that stocks and tools are built around. In five-year-old words: shoe sizes for machines — you cannot buy size 15.635280, you buy 16.' },
      { term: 'Design factor n_d', def: 'The safety margin chosen before the part exists, applied to the loads it must carry. In five-year-old words: the head-start you give the part on purpose.' },
      { term: 'Factor of safety n', def: 'The margin measured after the part exists: strength over working stress. In five-year-old words: the grade the finished part actually earns.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 1.1', items: [
      { q: 'The seven-rung ladder: which rung answers the question "what should the part be — how big, so the stresses stay inside the allowances?"',
        options: ['rung 1 — the need: the specification', 'rung 2 — the synthesis: the mechanism sketch', 'rung 3 — the analysis: the forces priced', 'rung 4 — the material: the selection', 'rung 5 — the element sizing: the stresses vs the allowances'],
        answer: 4,
        explain: 'Element sizing is where a shape and a size are chosen so every stress sits below its allowance — that is the "what should the part be" question. The need says why, the synthesis sketches how, the analysis prices the loads, and the material picks the stuff; none of those fixes the size.' },
      { q: 'A workshop re-sizes its proven crate-lift hoist so it can lift a heavier crate. Which species of design is that?',
        options: ['a new design — drawn on a blank sheet', 'a developmental design — the same hoist improved', 'not a design at all — only maintenance', 'the design process does not sort designs', 'an adaptive design — the existing design, a new size'],
        answer: 4,
        explain: 'Adaptive means the design already exists and only its size or arrangement changes to suit a new need — exactly a re-size for a heavier crate. Developmental would improve the same design (the hoist as built is developmental), and a new design starts from nothing; maintenance is not designing at all.' },
      { q: 'Which standards body owns B30 — the code family for cranes, hoists and lifting hardware that our gantry calls home?',
        options: ['ISO — the world body', 'AGMA — the gear people', 'SAE — the land-vehicle people', 'ASME — the mechanical people, B-series and all', 'AISC — the steel-construction people'],
        answer: 3,
        explain: 'B30 sits inside ASME’s B-series: B1.1 owns unified inch screw threads, B18 owns bolts, nuts and screws, and B30 owns cranes, hoists and lifting — our hoist’s own family. AGMA owns gears, SAE owns land vehicles, AISC owns steel construction, and ISO speaks for the whole world, not one hardware family.' },
      { q: 'A computed bar comes out 15.635280 mm. Which stock size does the honest ladder rule buy?',
        options: ['12 mm — the rung below is cheaper', '15 mm — round to the same whole number', '16 mm — UP to the nearest ladder size', '20 mm — always buy the biggest rung', '12.589254 mm — the raw series step'],
        answer: 2,
        explain: 'The honest rule walks UP: a computed size is a need, and buying a smaller bar than the need is a quiet under-strength. So 15.635280 mm climbs to the 16 mm rung. 12 mm undershoots, 20 mm wastes stock for no reason, and 12.589254 mm is a raw R10 value, not a stock shelf size.' },
      { q: 'The R10 preferred-size law grows each step by one exact factor. What is it?',
        options: ['1.258925 — the tenth root of ten', '1.100000 — ten percent each step', '1.500000 — half again each step', '2.000000 — doubling each step', '1.618034 — the golden ratio'],
        answer: 0,
        explain: 'R10 takes ten steps per decade, so each step multiplies by the tenth root of ten, 1.258925. Walk it from 10 and the raw series reads 12.589254, 15.848932, 19.952623, 25.118864, 31.622777, 39.810717, 50.118723. The golden ratio belongs to shells and spirals, not to size steps.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 1.1', sets: [
      { level: 'L1', questions: [
        { q: 'A school workshop wants a small jib crane to lift 50 kg sacks of rice from a pallet to a shelf. Name what each of the seven rungs does for THIS crane.',
          solution: [
            'Sol. Rung 1, the need: the specification — a 50 kg sack, pallet to shelf, gently, every school day; written down first.',
            'Now, rung 2, the synthesis: the mechanism sketch — a post, a jib, a tie, a hoist trolley; the route every force will take is chosen here.',
            'So, rung 3, the analysis: the forces priced — sack weight into rope load, rope load into jib and tie, every number found.',
            'Hence rungs 4 and 5: the material is selected, then the element sizing asks what size each member should be so its stresses sit inside the allowances.',
            'Now, rungs 6 and 7: the working drawings freeze the sizes; the production and test build the crane and load the first sack — and what the test teaches feeds back to rung 1.',
            '∴ Seven rungs: need, synthesis, analysis, material, element sizing, drawing, production and test — walked in order, never skipped.',
          ], answer: 'Need (the specification), synthesis (the sketch), analysis (the forces), material (the selection), element sizing (stresses vs allowances), drawing (the working drawings), production and test — with the loop back to the need.' },
        { q: 'Sort these three journeys into the three species: (a) a proven hoist frame re-drawn to lift a heavier crate; (b) the same hoist made lighter with a better tie layout; (c) a delivery drone nobody has built before.',
          solution: [
            'Sol. Journey (a) changes a size on an existing design: existing design, new size — that is the adaptive species.',
            'Now, journey (b) keeps the same hoist and improves it: existing design, made better — the developmental species, which is what our crate-lift hoist is, declared.',
            'So, journey (c) starts from a blank sheet: nothing proven, everything to test — the new species.',
            'Hence the species is decided by how much is inherited, not by how big the change looks: inheritance heavy, adaptive; improvement, developmental; inheritance zero, new.',
            '∴ (a) adaptive; (b) developmental; (c) new.',
          ], answer: '(a) adaptive — existing design, new size; (b) developmental — existing design, improved (the hoist is developmental); (c) new — fresh from a blank sheet.' },
        { q: 'Write the specification sheet for our crate-lift hoist — the five fields, one honest line each.',
          solution: [
            'Sol. Duty: lift a crate and its block, together W = 12 kN, and lower them gently, a few lifts each working day.',
            'Now, loads: the two-fall block splits the weight — 6000 N on each of the two rope legs, and 12 kN through the pulley pin in double shear.',
            'So, space: one small workshop bay, the hoist overhead, the crate swinging clear of the bench.',
            'Hence life and rules: years of Saturdays, not one lucky lift — and lifting hardware obeys the lifting codes, B30’s family.',
            '∴ Five fields: duty, loads, space, life, rules — the wish list pinned to the wall before any metal is cut.',
          ], answer: 'Duty: W = 12 kN lifted and lowered gently. Loads: 6000 N per rope leg, 12 kN at the pin in double shear. Space: one workshop bay. Life: years of Saturdays. Rules: the lifting codes (B30’s family).' },
      ] },
      { level: 'L2', questions: [
        { q: 'Map the wheel to three designs — a bicycle bell, a biscuit-packing conveyor, our crate-lift hoist. For each, name the four considerations that bite hardest, and say why in one line.',
          solution: [
            'Sol. The bicycle bell: motion of parts (a striker must swing and spring back), convenient and economical features (thumb-sized, cheap), use of standard parts (a stock spring and screw), cost of construction (pocket money).',
            'Now, the biscuit-packing conveyor: motion of parts (a steady belt speed), frictional resistance and lubrication (the belt rides rollers), number to be manufactured (a production run, not one), assembling (line crews build it in shifts).',
            'So, the crate-lift hoist: type of load and stresses (tie in tension, jib in compression, pin in shear), safety of operation (B30’s lifting rules), workshop facilities (built with the shop’s own machines), material selection (steel for all three members).',
            'Hence four spokes each, twelve in all — the same wheel spun three ways; a design that skips a spoke is a design that will be surprised.',
            '∴ Bell, conveyor, hoist: four biting considerations each, twelve honest answers in all.',
          ], answer: 'Bell: motion of parts, convenient and economical features, use of standard parts, cost of construction. Conveyor: motion of parts, frictional resistance and lubrication, number to be manufactured, assembling. Hoist: type of load and stresses, safety of operation, workshop facilities, material selection.' },
        { q: 'Match each piece of hardware to its code home — a threaded adjusting rod, an eye bolt, a chain hoist — and name the body that owns all three.',
          solution: [
            'Sol. The threaded adjusting rod lives or dies by its thread shape: that is B1.1, unified inch screw threads, under ASME.',
            'Now, the eye bolt is a bolt: B18, bolts, nuts, screws — again ASME.',
            'So, the chain hoist lifts things: B30, cranes, hoists, lifting — our gantry’s own yard, and again ASME.',
            'Hence one body owns all three: ASME, the mechanical society with more than 500 standards; its B-series is a hardware shelf from thread to crane.',
            '∴ B1.1 the thread, B18 the bolt, B30 the hoist — all under ASME.',
          ], answer: 'Threaded rod to B1.1 (unified inch screw threads); eye bolt to B18 (bolts, nuts, screws); chain hoist to B30 (cranes, hoists, lifting) — all three owned by ASME.' },
        { q: 'A tie bar computes to 15.635280 mm. Walk it onto the stock ladder 10, 12, 16, 20, 25, 32, 40, 50 mm, and say why the walk is up.',
          solution: [
            'Sol. The computed size is the need: 15.635280 mm of honest steel.',
            'Now, read the ladder upward from the need: 16 is the first rung at or above it — 12 sits below, and below is a quiet under-strength.',
            'So, the walk buys 16 mm: 0.364720 mm of gift steel, every bit of it working as margin.',
            'Hence the why: a computed size is a promise about stress; rounding down breaks the promise quietly — up keeps it loudly.',
            '∴ 15.635280 walks UP to 16 mm.',
          ], answer: '15.635280 mm buys the 16 mm rung — UP to the first ladder size at or above the need; never down, because down under-delivers the promise the sizing rung made.', figures: [{ caption: 'the stock-ladder walk: the computed 15.635280 mm climbs to the 16 mm rung while 12 mm sits below the need and 20, 25 wait above', svg: mdDS1() }] },
      ] },
      { level: 'L3', questions: [
        { q: 'Check the R10 law by hand: multiply 12.589254 by 1.258925 and show the product is the next raw rung, 15.848932.',
          solution: [
            'Sol. The R10 law says each step multiplies by the tenth root of ten, 1.258925.',
            'Now, multiply: 12.589254 × 1.258925 = 15.848932 to six decimals — the second raw rung, exactly as the register promises.',
            'So, the check is the ladder’s spine: one factor, applied forever — 15.848932 × 1.258925 = 19.952623, and the series walks on to 50.118723.',
            'Hence no table is being recited: every raw value is the last one grown by 1.258925, and any slip shows as a broken chain.',
            '∴ 12.589254 × 1.258925 = 15.848932 — the R10 step, checked.',
          ], answer: '12.589254 × 1.258925 = 15.848932 (six decimals) — the second raw R10 rung, grown from the first by the tenth root of ten, 1.258925.' },
        { q: 'Build the fourth raw step from the first: start at 12.589254 and climb three factors of 1.258925. Where do you land, and what is the fifth step’s secret?',
          solution: [
            'Sol. First factor: 12.589254 × 1.258925 = 15.848932.',
            'Now, second factor: 15.848932 × 1.258925 = 19.952623.',
            'So, third factor: 19.952623 × 1.258925 = 25.118864 — the fourth raw rung, reached by three honest multiplications.',
            'Hence the fifth rung, 31.622777, is the show-off: it is √1000 wearing a decimal coat, the halfway house of the decade from 10 to 100.',
            '∴ The fourth raw step is 25.118864; the fifth, 31.622777, is √1000.',
          ], answer: '12.589254 → 15.848932 → 19.952623 → 25.118864, by three factors of 1.258925; the fifth raw rung 31.622777 equals √1000 (exact-family).' },
        { q: 'The raw series says 19.952623 mm but the shop stocks 10, 12, 16, 20, 25, 32, 40, 50 mm. Which rung is bought, and how close did the raw value come?',
          solution: [
            'Sol. The computed need is 19.952623 mm; the ladder rungs at or above it are 20, 25, 32, 40 and 50.',
            'Now, the first rung at or above the need is 20 — the nearest above, and the honest walk lands there.',
            'So, the closeness: 20 − 19.952623 = 0.047377 mm of gift steel — less than a twentieth of a millimetre.',
            'Hence here the nearest rung and the up-rule agree; the rule still says UP, because on another day (22.111626) nearest and up disagree, and up wins.',
            '∴ 19.952623 walks up to 20 mm, missing it by only 0.047377 mm.',
          ], answer: 'The 20 mm rung is bought; the raw 19.952623 missed it by 0.047377 mm. The rule is UP regardless — nearest happens to agree here, but up is the law, not nearest.' },
      ] },
      { level: 'L4', questions: [
        { q: 'At the jib tip the pull is 12 kN, straight down. The tie braces the tip at 30° to the horizontal. Walk the tie tension T and show it lands on 24 kN EXACT.',
          solution: [
            'Sol. The tie may fight the pull only with its vertical component: T·sin(30°) must carry the whole 12 kN.',
            'Now, sin(30°) = 0.5 — the 30° angle gives the tie exactly half its force in the vertical direction.',
            'So, T × 0.5 = 12 kN, so T = 12/0.5 = 24 kN EXACT — the shallow angle doubles the tie’s bill.',
            'Hence the tie is sized for 24 kN of tension, and the same 24 kN hands a horizontal push to the jib, priced in the next question.',
            '∴ T = 12/sin(30°) = 24 kN EXACT.',
          ], answer: 'T = 12/sin(30°) = 12/0.5 = 24 kN EXACT — the vertical component carries the 12 kN pull, and the 30° angle’s half-sine doubles the tension.', figures: [{ caption: 'the tie-angle sketch: the 12 kN pull is carried by the vertical leg T·sin(30°), while T·cos(30°) = 20.784610 kN pushes along the jib', svg: mdDS2() }] },
        { q: 'The tie pulls the jib tip with T = 24 kN EXACT along the 30° line. Price the compression the jib must swallow.',
          solution: [
            'Sol. Split the tie pull at the tip: the vertical leg T·sin(30°) = 12 kN already carries the crate.',
            'Now, the horizontal leg pushes along the jib: T·cos(30°) = 24 × 0.866025.',
            'So, the compression = 20.784610 kN — twenty-four times the cosine of the same angle, priced to six decimals.',
            'Hence the joint’s story: one 24 kN tie pull arrives, and it leaves as a 12 kN vertical carry plus a 20.784610 kN squeeze down the jib.',
            '∴ Jib compression = T·cos(30°) = 20.784610 kN.',
          ], answer: 'Jib compression = 24 × cos(30°) = 20.784610 kN — the horizontal leg of the tie pull; the vertical leg (12 kN) is the part that carries the crate.' },
        { q: 'The pulley pin gathers both rope legs and carries 12 kN in double shear. Split it per plane, and say what single shear would have charged.',
          solution: [
            'Sol. Two legs arrive at the pin: 6000 N + 6000 N = 12 kN total.',
            'Now, double shear means the pin can shear across two separate planes, and the load splits evenly: 6000 N per plane.',
            'So, each plane is priced against 6000 N, half the pin total — that is the whole gift of the second plane.',
            'Hence the contrast: in single shear, one plane would swallow the full 12 kN, double the bill; double shear halves what each plane must survive.',
            '∴ 6000 N per shear plane (12 kN split two ways); single shear would charge 12 kN on one plane.',
          ], answer: 'Double shear: 6000 N per plane, two planes sharing the 12 kN pin load. Single shear would put the whole 12 kN on one plane — twice the price per plane.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Essay: the strength-of-materials ladder says analysis prices what exists, while design dimensions what does not yet exist. Unpack that sentence using the hoist.',
          solution: [
            'Sol. Analysis begins at a finished arrangement: the jib, the tie and the pin are given, so the only question is what they feel — 12 kN down the tip, 24 kN EXACT up the tie, 20.784610 kN down the jib.',
            'Now, design begins one rung earlier: nothing is given, so the question is what the members should be — which sizes keep those very stresses inside the allowances.',
            'So, analysis is a judge: it grades what stands. Design is an author: it writes what will stand, and then the judge checks the manuscript.',
            'Hence the ladder orders them forever: synthesis sketches, analysis prices, element sizing chooses — and the test rung grades the built thing against the whole chain.',
            '∴ Analysis prices what exists; design dimensions what does not; the ladder is the order in which the two take turns.',
          ], answer: 'Analysis takes a given arrangement and finds its forces and stresses (the judge); design chooses the sizes that keep those stresses inside the allowances (the author) — the ladder sequences the turn-taking, and the test rung grades the build.' },
        { q: 'Essay: a code is the priced memory of everyone’s failures. Defend the sentence, then name the price we pay for the memory.',
          solution: [
            'Sol. Every line in a lifting code began as a lesson somebody paid for: a snapped rope, a stripped hook, a tipped crane — each incident priced in damage, then written as a rule.',
            'Now, the standing body of experts gathers those rules, tests them against new hardware, and re-issues them — so B30’s hoisting clauses are decades of Saturdays that went wrong, compressed into paragraphs.',
            'So, reading a code is reading scars: the engineer who obeys it inherits thousands of failures they never had to suffer.',
            'Hence the price we pay: codes can lag the newest idea, and obeying one costs stock sizes, test schedules and margin — a small tax on every build, buying immunity from old disasters.',
            '∴ A code is the priced memory of everyone’s failures — we pay a small, honest tax to inherit it.',
          ], answer: 'Each code line is a failure somebody already paid for, gathered and re-tested by a standing body; obeying it buys inherited immunity at a small tax (stock sizes, tests, margin) — memory worth the price.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Examiner’s close: restate the seat’s pinned structures and numbers — the rungs, the species, the twelve considerations, the six bodies with the ASME trio, the R10 law with its raw series and walks, and the hoist’s three forces — then hand the reader to seat 1.2.',
          solution: [
            'Sol. The structures: a seven-rung ladder — the need, the synthesis, the analysis, the material, the element sizing, the drawing, the production and test, with tests feeding the spec; three species — adaptive, developmental, new — and the hoist is developmental; twelve considerations; six bodies — ISO, ASME, AGMA, SAE, AISC, BIS — with the ASME trio B1.1 unified inch screw threads, B18 bolts nuts screws, B30 cranes hoists lifting.',
            'Now, the size law: R10 steps by the tenth root of ten, 1.258925; the raw series 12.589254, 15.848932, 19.952623, 25.118864, 31.622777 (√1000), 39.810717, 50.118723; the stock ladder 10, 12, 16, 20, 25, 32, 40, 50 mm; the walks 15.635280 → 16, 11.055813 → 12, 18.499913 → 20, 22.111626 → 25 — UP every time.',
            'So, the hoist’s forces: W = 12 kN declared; 6000 N per rope leg; the pin’s 12 kN in double shear, 6000 N per plane; T = 12/sin(30°) = 24 kN EXACT; jib compression 20.784610 kN.',
            'Hence the handoff: the design factor n_d is chosen before the part exists and rides the loads; the factor of safety n is measured after — seat 1.2 prices that margin honestly, walk by walk.',
            '∴ Seven rungs, three species, twelve spokes, six bodies, one ladder law, three honest forces — on to seat 1.2, the factor of safety.',
          ], answer: 'Rungs 7 (need, synthesis, analysis, material, element sizing, drawing, production and test; tests feed the spec); species 3, hoist developmental; considerations 12; bodies 6 with B1.1, B18, B30 under ASME; R10 step of 1.258925, raw series to 50.118723, ladder 10 to 50 mm, four up-walks; forces: 24 kN EXACT tie, 20.784610 kN jib, 6000 N per pin plane. Next: the factor of safety, priced honestly in seat 1.2.' },
      ] },
    ] },
  ],
}

export default lessonMd101
