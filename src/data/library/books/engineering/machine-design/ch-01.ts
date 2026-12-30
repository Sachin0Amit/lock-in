import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Machine Design — chapter 1 "The Design Discipline" — CLOSED COMPLETE (3 of 3),
 * ENG RUN 54 (2026-12-30, the 07:35 IST fire).
 *
 * AUTHORED IN ENG RUN 54: seats 1.1 'The Design Process and Its Codes'
 * (md101) and 1.2 'Factor of Safety Priced Honestly' (md102) STAGED WHOLE by
 * the swarm wave first-try, 1.3 'From Stress to Dimension' (md103) ORCHESTRATOR
 * DIRECT-WRITTEN on the banked spec (spec-md103.md) after its seat died empty
 * (the degraded-gateway law; the direct-write fallback behind every seat) —
 * and BORN ELI5 (amendment 17, 2026-12-28): the docs/project/ELI5_PEDAGOGY.md
 * voice carries every seat (tiny sentences, home-first analogies,
 * name-and-gloss, warm coach), with the formal definition anchors ("X is said
 * to be…" + "In five-year-old words: …" glosses) and the Cengage solution
 * staircase kept, and EVERY pin intact.
 * The verify-first ground was banked pre-prose (the pin engine
 * scripts/pin_check_md1.py — 87/87 GREEN, 5 hand-constant slips caught BEFORE
 * any prose) and the bank-first commit pushed (b2ad8f17) before any prose (the
 * bank-first law). Reference ground (reference-scan-first): SOURCE_LOG keys
 * eng-md-ch1-shigley-toc (Shigley's Mechanical Engineering Design, Budynas &
 * Nisbett — REAL BOOK, the ch.1 register 1.1-1.15 via the Library of Congress
 * ECIP TOC), eng-md-ch1-khurmi-considerations (Khurmi & Gupta, A Textbook of
 * Machine Design — REAL BOOK, the 12-consideration ch.1 register),
 * eng-md-ch1-codes-landscape (ASME portfolio + the B1.1/B18/B30 trio),
 * eng-md-ch1-fos-web and eng-md-ch1-kt-kirsch (Kirsch 1898 Kt = 3 + Peterson's
 * Stress Concentration Factors), fetched live 2026-12-30.
 * THE REGISTERS (ours): M1 the crate-lift frame (declared loads): W = 12 kN,
 * rope legs 6000 N each, the pulley pin 12 kN in DOUBLE shear (6000 N per
 * plane), the tie T = 12/sin(30°) = 24 kN EXACT (jib compression 20.784610 kN),
 * the jib a 500 mm simple span at midspan: M = 1,500,000 N·mm EXACT;
 * M2 the working-stress law: S_yt = 250 MPa, n = 2 → σ_w = 125 MPa EXACT,
 * the Tresca half-yield τ_y = 125 MPa EXACT → τ_w = 62.5 MPa EXACT;
 * M3 the tie walk: A_req = 192 mm² EXACT, d_req = 15.635280 mm, preferred 16,
 * A_act = 64·π = 201.061930 mm², σ_act = 375/π = 119.366207 MPa,
 * n_act = 2·π/3 = 2.094395; M4 the pin walk: A_req = 96 mm² EXACT,
 * d_req = 11.055813 mm, preferred 12, A_act = 36·π = 113.097336 mm²,
 * τ_act = 53.051648 MPa, n_pin = 3·π/4 = 2.356194 (single-shear contrast
 * 192 mm² EXACT / 15.635280 mm, the √2 = 1.414214 ratio); M5 the beam walk:
 * Z_req = 12,000 mm³ EXACT, b³ = 18,000 EXACT (26.207414 × 52.414827 mm), the
 * plate 30 × 60 buys 18,000 mm³ EXACT, σ = 250/3 = 83.333333 MPa, n = 3.0
 * EXACT, overshoot ratio 1.5 EXACT; M6 the Kt witness: the 40 × 8 tie's
 * 8 mm hole reads σ_gross = 75 MPa EXACT, Kt = 3 (Kirsch 1898), σ_peak =
 * 225 MPa EXACT, n_eff = 10/9 = 1.111111, the 50 × 8 upsize 60/180 EXACT →
 * 25/18 = 1.388889, the elliptical law 5/3/2 EXACT for a/b = 2/1/0.5;
 * M7 the FoS witnesses: 2.094395 / brittle 5 EXACT / shock n = 4 (384 mm²
 * EXACT, 22.111626 mm → 25) / the design factor nd = 1.4 walk (33.6 kN EXACT,
 * 268.8 mm² EXACT, 18.499913 mm → 20, n_real = 2.8 EXACT = 2 × 1.4);
 * M8 the codes register: the R10 step 1.258925, the raw series
 * 12.589254/15.848932/19.952623/25.118864/31.622777/39.810717/50.118723, the
 * stock ladder 10/12/16/20/25/32/40/50 mm, the four rounding walks
 * 15.635280→16, 11.055813→12, 18.499913→20, 22.111626→25; M9 the
 * design-process register: the 7-rung ladder, the 3 species, the 12 general
 * considerations, Shigley ch.1's 15 sections, the 6 code bodies with ASME's
 * B1.1/B18/B30 trio.
 * Keys seated FREE vs the fresh LIVE census (1,190 lessons / 838 distinct
 * keys, dumped 2026-12-30T02:15:39.250Z): md101 [4,4,3,2,0], md102
 * [4,3,1,4,0], md103 [1,3,2,4,2] — pairwise ≥ 3, disjoint from the live bank,
 * the md bank (empty) and every carried tm seated key.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is OUR OWN
 * from OUR registers; no book figure or example appears here.
 */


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



export const chapter1: Chapter = {
  number: 1,
  slug: 'the-design-discipline',
  title: 'The Design Discipline',
  summary:
    'Design versus analysis; the design process from specification to drawing; standards and codes as the profession’s memory; the factor of safety priced honestly against uncertainty in material, load and manufacture; allowable stresses and the design equation; and the economic and manufacturing considerations that make a sized part a real part.',
  status: 'complete',
  lessons: [lessonMd101, lessonMd102, lessonMd103],
  plannedLessons: [],
}
