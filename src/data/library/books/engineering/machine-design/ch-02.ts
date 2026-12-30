import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Machine Design — chapter 2 "Static Loading and the Failure Theories" —
 * CLOSED COMPLETE (3 of 3), ENG RUN 55 (2026-12-30, the 13:35 IST fire).
 *
 * AUTHORED IN ENG RUN 55: seats 2.1 'Ductile versus Brittle Failure' (md201),
 * 2.2 'Tresca and von Mises Priced' (md202) and 2.3 'Stress Concentration in
 * Design' (md203) — ALL THREE ORCHESTRATOR DIRECT-WRITTEN on the banked specs
 * (spec-md201..203.md) after the swarm wave died empty three-for-three (the
 * degraded-gateway law; the direct-write fallback behind every seat, the RUN
 * 50-55 precedent) — and BORN ELI5 (amendment 17, 2026-12-28): the
 * docs/project/ELI5_PEDAGOGY.md voice carries every seat (tiny sentences,
 * home-first analogies, name-and-gloss, warm coach), with the formal
 * definition anchors ("X is said to be…" + "In five-year-old words: …"
 * glosses) and the Cengage solution staircase kept, and EVERY pin intact.
 * The verify-first ground was banked pre-prose (the pin engine
 * scripts/pin_check_md2.py — 74/74 GREEN, 3 hand-constant slips caught BEFORE
 * any prose) and the bank-first commit pushed (8c906cb7) before any prose (the
 * bank-first law). Reference ground (reference-scan-first): SOURCE_LOG keys
 * eng-md-ch2-shigley-ch6 (Shigley's Mechanical Engineering Design — REAL
 * BOOK, ch.6 'Failures Resulting from Static Loading' 6.1-6.14 via the
 * Library of Congress ECIP TOC), eng-md-ch2-theories-web (the yield-locus
 * spread: Tresca/Mises max disagreement 2/sqrt(3) − 1 = 15.470054% at pure
 * shear, the hexagon inscribed in the ellipse, Huber-Henky-von Mises naming,
 * Tresca 1864 / von Mises 1913 / Bridgman's hydrostatic verdict),
 * eng-md-ch2-notch-web (q = (Kf−1)/(Kt−1), gray CI q ≈ 0.2, ductile steel
 * high q, Kf = Kt when in doubt), fetched live 2026-12-30.
 * THE REGISTERS (ours): M10 the material-census witnesses (ductile steel
 * S_yt = 250 MPa at 22% elongation; gray cast iron S_ut = 200 MPa at 0.6%;
 * the elongation ratio 36.666667; the 5% ductility boundary; the pricing law
 * ductile -> yield / brittle -> ultimate); M11 the four stress states under
 * Rankine/Tresca/von Mises: A uniaxial (100, 0, 0) -> 100/50/100 EXACT with
 * n = 2.5/5 EXACT/2.5 (the uniaxial identity sigma' = sigma); B pure shear
 * tau = 100 -> 100/100/173.205081 = tau·sqrt(3) with n = 2.5/2.5/1.443375;
 * C combined (sigma_x = 80, tau_xy = 30) -> Mohr center 40, radius 50 EXACT
 * (the 3-4-5 triangle), sigma_1 = 90 EXACT, sigma_2 = −10 EXACT, readings
 * 90/50 EXACT/95.393920 = sqrt(9100) (cross-checked by the plane-stress form
 * sqrt(6400 + 2700)), n = 2.777778/5 EXACT/2.620712; D equal biaxial
 * (100, 100, 0) -> 100/50 EXACT/100 (the hydrostatic share invisible);
 * H hydrostatic (200, 200, 200) -> Tresca 0 EXACT / Mises 0 EXACT /
 * Rankine 200 EXACT (Bridgman's experiments side with Tresca/Mises);
 * M11f the yield-locus spread: pure-shear yield 125 EXACT vs 144.337567
 * (250/sqrt(3)), ratio sqrt(3)/2 = 0.866025 EXACT, max disagreement
 * 15.470054%, the hexagon inscribed in the ellipse agreeing at the six
 * uniaxial corners; M12 the Kt census: Kirsch 1898 Kt = 3 EXACT, the
 * finite-width fit 2.506464 (d/D 0.2) / 2.155875 (d/D 0.5), the elliptical
 * law 5/3/2 EXACT for a/b = 2/1/0.5, the notch-sensitivity walk Kf = 2.8/1.4
 * EXACT at Kt = 3 and 4.6/1.8 EXACT at Kt = 5 (q = 0.9/0.2), the safe-side
 * rule Kf = Kt, the ch.1 tie re-priced 75/225 EXACT -> 10/9 = 1.111111 with
 * the all-three-theories-agree-at-the-uniaxial-edge beat, and THE design law
 * (ductile-static may often price gross; brittle-static prices Kt/Kf in full;
 * fatigue feels every notch — ch.3's hook).
 * Keys seated FREE vs the fresh LIVE census (1,193 lessons / 841 distinct
 * keys, dumped 2026-12-30T08:09:01.802Z): md201 [0,3,1,1,2], md202
 * [3,1,0,1,4], md203 [0,4,2,1,1] — pairwise ≥ 3 (4/3/4), disjoint from the
 * live bank, the md ch.1 bank and every carried seated key.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is OUR OWN
 * from OUR registers; no book figure or example appears here.
 */


// seat 2.1 (md201), ENG RUN 55 — machine-design ch.2, lesson 'Ductile versus Brittle Failure'.
// Orchestrator direct-write on the banked spec (spec-md201.md) after the swarm wave died
// empty three-for-three (the degraded-gateway law — the direct-write fallback behind every
// seat, per the RUN 50-55 precedent). Born ELI5 (amendment 17): the voice of
// docs/project/ELI5_PEDAGOGY.md carries the whole seat — tiny sentences, home-first
// analogies, name-and-gloss, warm coach — while every formal anchor and every Cengage
// solution staircase stays (Sol. inline, Now,/So,/Hence, ∴ terminal line, no step numbers).
// REGISTER M10 (the material-census witnesses): the ductile steel witness S_yt = 250 MPa,
//   elongation 22%; the gray cast iron witness S_ut = 200 MPa, elongation 0.6%; the
//   elongation ratio 22/0.6 = 36.666667; the ductility boundary at 5% elongation; the
//   pricing law: ductile prices the YIELD, brittle prices the ULTIMATE.
// The real-book map: Shigley ch.6 'Failures Resulting from Static Loading' — 6.1 Static
//   Strength, 6.2 Stress Concentration, 6.3 Failure Theories, 6.4-6.7 the ductile
//   theories, 6.8-6.10 the brittle theories, 6.11 Selection of Failure Criteria, 6.13
//   Introduction to Fracture Mechanics (section TITLES only, no numbers reproduced).
// The ch.1 carries: the tie audit n_act = 2.094395 (16 mm bar), the FoS witnesses
//   (ductile 2.094395, brittle 5 EXACT), the redistribution teaser handed to 2.3.
// All numbers ride scripts/pin_check_md2.py (74/74 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdG — palette c712, font f712 (seat 2.1 only)
// ------------------------------------------------------------------
const c712 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#9a4a08', orange: '#5b21b6', red: '#b91c1c', green: '#1d4ed8', panel: '#dce5ec', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f712 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdGSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdGTxt = (x: number, y: number, s: string, size = 13, color = c712.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f712 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdGLine = (x1: number, y1: number, x2: number, y2: number, color = c712.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdGCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c712.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdGDot = (x: number, y: number, color = c712.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdGArrow = (x1: number, y1: number, x2: number, y2: number, color = c712.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdGLine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdGHalo = (x: number, y: number, s: string, size = 13, color = c712.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f712 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdGPoly = (pts: [number, number][], color = c712.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdGRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c712.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdGPill = (cx: number, cy: number, s: string, size = 11.5, color = c712.ink): string => {
  const w = s.length * size * 0.52 + 28
  return '<rect x="' + (cx - w / 2) + '" y="' + (cy - size * 1.15) + '" width="' + w + '" height="' + size * 2.3 + '" rx="' + size * 1.15 + '" fill="#eaf3f1" stroke="' + c712.teal + '" stroke-width="1.4"/><text x="' + cx + '" y="' + (cy + size * 0.42) + '" font-family="' + f712 + '" font-size="' + size + '" fill="' + color + '" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
}
const mdGBadge = (cx: number, cy: number, s: string): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#eaf3f1" stroke="' + c712.teal + '" stroke-width="1.8"/><text x="' + cx + '" y="' + (cy + 4) + '" font-family="' + f712 + '" font-size="11" fill="' + c712.ink + '" text-anchor="middle" font-weight="700">' + s + '</text>'
const mdGPlate = (x: number, y: number, w: number, h: number, fill = c712.panel): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + c712.sep + '" stroke-width="1"/>'

// ------------------------------------------------------------------
// body figure F1 — the two-witness stress-strain panel
// ------------------------------------------------------------------
const mdGF1 = (): string => {
  const g: string[] = []
  g.push(mdGTxt(450, 22, 'TWO WITNESSES, TWO TEMPERAMENTS — THE SAME PULL, TWO ENDINGS', 11.5, c712.ink))
  // steel panel (ductile)
  g.push(mdGPlate(30, 44, 410, 190, '#f5f8f7'))
  g.push(mdGTxt(235, 66, 'DUCTILE WITNESS — THE REGISTER STEEL', 11.5, c712.tealInk, 'middle', '700'))
  g.push(mdGLine(70, 200, 400, 200, c712.mid, 1.6))
  g.push(mdGLine(70, 200, 70, 84, c712.mid, 1.6))
  g.push(mdGPoly([[70, 200], [90, 118], [130, 100], [210, 100], [260, 88], [300, 96], [330, 74], [352, 86]], c712.teal, 2.6))
  g.push(mdGHalo(238, 92, 'the plateau — it yields and holds', 10.5, c712.tealInk))
  g.push(mdGHalo(235, 180, 'the neck — then the tear', 10.5, c712.orange))
  g.push(mdGTxt(235, 224, 'S_yt = 250 MPa · elongation 22%', 11, c712.ink))
  // cast iron panel (brittle)
  g.push(mdGPlate(460, 44, 410, 190, '#f5f8f7'))
  g.push(mdGTxt(665, 66, 'BRITTLE WITNESS — THE GRAY CAST IRON', 11.5, '#8a2f2f', 'middle', '700'))
  g.push(mdGLine(500, 200, 830, 200, c712.mid, 1.6))
  g.push(mdGLine(500, 200, 500, 84, c712.mid, 1.6))
  g.push(mdGPoly([[500, 200], [520, 130], [560, 106], [600, 92]], '#b91c1c', 2.6))
  g.push(mdGHalo(652, 92, 'the snap — no warning', 10.5, '#b91c1c'))
  g.push(mdGTxt(665, 224, 'S_ut = 200 MPa · elongation 0.6%', 11, c712.ink))
  g.push(mdGTxt(450, 262, 'the ductile witness bends and warns; the brittle witness cracks and is done — same pull, different character', 11, c712.mid))
  return mdGSvg(890, 282, 'The two-witness panel: the ductile steel stress-strain curve with its yield plateau, necking and tear beside the gray cast iron curve that climbs and snaps, the strength and elongation of each stamped beneath', g.join(''))
}

// ------------------------------------------------------------------
// body figure F2 — the elongation boundary ruler
// ------------------------------------------------------------------
const mdGF2 = (): string => {
  const g: string[] = []
  g.push(mdGTxt(450, 22, 'THE ELONGATION RULER — WHERE THE NAMES CHANGE', 11.5, c712.ink))
  g.push(mdGLine(80, 110, 820, 110, c712.ink, 3))
  for (const t of [0, 10, 20, 30, 40]) {
    const x = 80 + t * 18.5
    g.push(mdGLine(x, 104, x, 116, c712.sep, 1.4))
    g.push(mdGTxt(x, 134, String(t) + '%', 10.5, c712.mid))
  }
  g.push(mdGTxt(80 + 5 * 18.5, 134, '5% — the boundary', 10.5, c712.tealInk, 'middle', '700'))
  g.push(mdGTxt(80 + 5 * 18.5, 96, '5%', 11, c712.tealInk, 'middle', '700'))
  g.push(mdGLine(80 + 5 * 18.5, 102, 80 + 5 * 18.5, 118, c712.teal, 2.4))
  g.push(mdGTxt(80 + 0.6 * 18.5, 160, 'gray CI 0.6% — brittle', 10.5, '#b91c1c'))
  g.push(mdGTxt(80 + 22 * 18.5, 160, 'steel 22% — ductile', 10.5, c712.tealInk))
  g.push(mdGPill(450, 196, 'ratio 22 ÷ 0.6 = 36.666667 — the stretch budget between the witnesses', 11.5))
  g.push(mdGTxt(450, 232, 'above 5% elongation a material is called ductile; below it, brittle — one ruler, two names', 11, c712.mid))
  return mdGSvg(890, 252, 'The elongation ruler: a percent-elongation axis from zero to forty percent with the five percent ductility boundary marked, the gray cast iron witness at 0.6 percent on the brittle side and the steel witness at 22 percent on the ductile side, the ratio 36.666667 stamped', g.join(''))
}

// ------------------------------------------------------------------
// body figure F3 — the cup-and-cone shear planes
// ------------------------------------------------------------------
const mdGF3 = (): string => {
  const g: string[] = []
  g.push(mdGTxt(450, 22, 'THE CUP-AND-CONE — DUCTILE FAILURE LIVES ON THE 45° SHEAR PLANES', 11.5, c712.ink))
  // the bar with the cone
  g.push(mdGRect(140, 70, 240, 40, '#eaf3f1', c712.ink, 2))
  g.push(mdGRect(510, 70, 240, 40, '#eaf3f1', c712.ink, 2))
  g.push(mdGPoly([[380, 70], [450, 90], [510, 70]], c712.teal, 2.2, '#d7ebe7'))
  g.push(mdGPoly([[380, 110], [450, 90], [510, 110]], c712.teal, 2.2, '#d7ebe7'))
  g.push(mdGHalo(450, 94, 'the cup-and-cone mouth', 10.5, c712.tealInk))
  g.push(mdGArrow(110, 90, 138, 90, c712.red, 2.5))
  g.push(mdGArrow(790, 90, 762, 90, c712.red, 2.5))
  g.push(mdGHalo(450, 52, 'the pull', 10.5, c712.red))
  // the 45 degree plane callout
  g.push(mdGLine(160, 190, 250, 130, c712.orange, 2.4))
  g.push(mdGLine(250, 130, 340, 190, c712.orange, 2.4, '5 4'))
  g.push(mdGHalo(250, 122, '45° — the max-shear plane', 10.5, c712.orange))
  g.push(mdGTxt(450, 226, 'the cone slopes at 45 degrees because ductile metal shears — it slides along the planes of biggest shear before it lets go', 11, c712.mid))
  return mdGSvg(890, 246, 'The cup-and-cone sketch: the pulled bar with the cone-shaped ductile fracture between the halves, the 45-degree maximum-shear plane traced beside, and the pull arrows at the grips', g.join(''))
}

// ------------------------------------------------------------------
// body figure F4 — the perpendicular brittle fracture
// ------------------------------------------------------------------
const mdGF4 = (): string => {
  const g: string[] = []
  g.push(mdGTxt(450, 22, 'THE FLAT SNAP — BRITTLE FAILURE LIVES ON THE TENSION PLANE', 11.5, c712.ink))
  g.push(mdGRect(160, 70, 230, 40, '#f3e7e7', c712.ink, 2))
  g.push(mdGRect(500, 70, 230, 40, '#f3e7e7', c712.ink, 2))
  g.push(mdGLine(390, 70, 390, 110, '#b91c1c', 3))
  g.push(mdGLine(500, 70, 500, 110, '#b91c1c', 3))
  g.push(mdGHalo(450, 94, 'the flat break — square to the pull', 10.5, '#b91c1c'))
  g.push(mdGArrow(130, 90, 158, 90, c712.red, 2.5))
  g.push(mdGArrow(770, 90, 742, 90, c712.red, 2.5))
  g.push(mdGHalo(450, 52, 'the pull', 10.5, c712.red))
  g.push(mdGTxt(450, 160, 'no neck, no warning, no 45-degree slide — the crack runs straight across the plane that carries the tension', 11, c712.mid))
  g.push(mdGTxt(450, 186, 'the same pull that bent the steel witness simply ends the cast-iron one', 11, c712.mid))
  g.push(mdGPill(450, 220, 'perpendicular fracture = the tension plane: the brittle signature', 11.5))
  return mdGSvg(890, 236, 'The flat snap: the brittle fracture square to the pull on the tension plane, the pull arrows at the grips, the perpendicular signature pill beneath', g.join(''))
}

// ------------------------------------------------------------------
// body figure F5 — the pricing-law panel
// ------------------------------------------------------------------
const mdGF5 = (): string => {
  const g: string[] = []
  g.push(mdGTxt(450, 22, 'THE PRICING LAW — WHICH STRENGTH DOES THE DESIGN USE?', 11.5, c712.ink))
  const rows: [number, string, string, string, string][] = [
    [70, 'DUCTILE STEEL', 'prices the YIELD', 'S_yt = 250 MPa', 'ch.1 tie audit n = 2.094395'],
    [150, 'GRAY CAST IRON', 'prices the ULTIMATE', 'S_ut = 200 MPa', 'ch.1 witness n = 5 EXACT'],
  ]
  for (const [y, name, law, strength, carry] of rows) {
    g.push(mdGPlate(60, y, 780, 62, '#f5f8f7'))
    g.push(mdGTxt(120, y + 38, name, 12, y === 70 ? c712.tealInk : '#8a2f2f', 'start', '700'))
    g.push(mdGPill(330, y + 31, law, 11))
    g.push(mdGTxt(520, y + 35, strength, 11.5, c712.ink))
    g.push(mdGTxt(700, y + 35, carry, 10.5, c712.mid))
  }
  g.push(mdGTxt(450, 250, 'the split is honest arithmetic: yield is where ductile metal changes character, ultimate is all brittle metal has', 11, c712.mid))
  g.push(mdGTxt(450, 274, 'and the brittle witness takes the bigger safety factor — no warning means more margin', 11, c712.mid))
  return mdGSvg(890, 296, 'The pricing-law panel: two rows naming the ductile steel pricing its yield strength of 250 megapascals with the chapter-one tie audit carried, and the gray cast iron pricing its ultimate of 200 megapascals with the chapter-one brittle witness at factor five exact', g.join(''))
}

// ------------------------------------------------------------------
// body figure F6 — the Shigley ch.6 map
// ------------------------------------------------------------------
const mdGF6 = (): string => {
  const g: string[] = []
  g.push(mdGTxt(450, 22, 'THE REAL BOOK\u2019S MAP — SHIGLEY CH.6, THE FAILURE CENSUS', 11.5, c712.ink))
  const chips: [number, string][] = [
    [66, '6.1 Static Strength'], [66, '6.2 Stress Concentration'], [250, '6.3 Failure Theories'],
    [66, '6.4-6.7 the ductile theories'], [250, '6.8-6.10 the brittle theories'],
    [66, '6.11 Selection of Failure Criteria'], [250, '6.13 Fracture Mechanics glimpse'],
  ]
  let cy = 60
  let left = true
  for (const [, s] of chips) {
    const x = left ? 250 : 640
    g.push(mdGPill(x, cy, s, 10.5))
    cy += 24
    left = !left
  }
  g.push(mdGTxt(450, 236, 'this lesson prices 6.1 (the two temperaments); 2.2 prices 6.3-6.7 (the theories); 2.3 prices 6.2 (the geometry tax)', 11, c712.mid))
  g.push(mdGTxt(450, 262, 'the map is named, never copied — every number in this book is our own register arithmetic', 10.5, c712.mid))
  return mdGSvg(890, 284, 'The real book map: seven chips naming the Shigley chapter six sections from static strength through stress concentration, failure theories, the ductile and brittle theory groups, selection of criteria and the fracture mechanics glimpse, with the lesson ownership beneath', g.join(''))
}

// ------------------------------------------------------------------
// solution figures
// ------------------------------------------------------------------
const mdGS1 = (): string => {
  const g: string[] = []
  g.push(mdGTxt(450, 20, 'READING THE CURVES — WHAT THE PLATEAU AND THE SNAP MEAN', 11, c712.ink))
  g.push(mdGPlate(40, 36, 400, 130, '#f5f8f7'))
  g.push(mdGPoly([[70, 150], [100, 78], [140, 62], [220, 62], [280, 52], [330, 66]], c712.teal, 2.4))
  g.push(mdGHalo(230, 52, 'plateau: stretch without extra force', 10.5, c712.tealInk))
  g.push(mdGTxt(240, 184, 'ductile: warns first', 11, c712.tealInk, 'middle', '700'))
  g.push(mdGPlate(450, 36, 400, 130, '#f5f8f7'))
  g.push(mdGPoly([[480, 150], [510, 96], [550, 66]], '#b91c1c', 2.4))
  g.push(mdGHalo(660, 60, 'snap: no plateau at all', 10.5, '#b91c1c'))
  g.push(mdGTxt(650, 184, 'brittle: breaks first', 11, '#8a2f2f', 'middle', '700'))
  g.push(mdGTxt(450, 214, 'the designer reads the curve once and knows which strength to price', 11, c712.mid))
  return mdGSvg(890, 230, 'The curve-reading sketch: the ductile curve with its plateau beside the brittle curve that rises and breaks, each on its own panel with the honest verdict beneath', g.join(''))
}

const mdGS2 = (): string => {
  const g: string[] = []
  g.push(mdGTxt(450, 20, 'THE FRACTURE-PLANE PANEL — WHO SLIDES AND WHO SNAPS', 11, c712.ink))
  g.push(mdGPlate(40, 36, 400, 130, '#f5f8f7'))
  g.push(mdGRect(80, 66, 120, 30, '#eaf3f1', c712.ink, 1.8))
  g.push(mdGRect(280, 66, 120, 30, '#eaf3f1', c712.ink, 1.8))
  g.push(mdGPoly([[200, 66], [240, 81], [280, 66]], c712.teal, 2, '#d7ebe7'))
  g.push(mdGPoly([[200, 96], [240, 81], [280, 96]], c712.teal, 2, '#d7ebe7'))
  g.push(mdGTxt(240, 184, 'ductile: 45° shear slides', 11, c712.tealInk, 'middle', '700'))
  g.push(mdGPlate(450, 36, 400, 130, '#f5f8f7'))
  g.push(mdGRect(490, 66, 120, 30, '#f3e7e7', c712.ink, 1.8))
  g.push(mdGRect(690, 66, 120, 30, '#f3e7e7', c712.ink, 1.8))
  g.push(mdGLine(610, 66, 610, 96, '#b91c1c', 2.6))
  g.push(mdGLine(690, 66, 690, 96, '#b91c1c', 2.6))
  g.push(mdGTxt(650, 184, 'brittle: perpendicular snap', 11, '#8a2f2f', 'middle', '700'))
  g.push(mdGTxt(450, 214, 'the fracture plane names the mechanism: shear slides, tension snaps', 11, c712.mid))
  return mdGSvg(890, 230, 'The fracture-plane panel: the ductile bar broken with the cone between the halves beside the brittle bar broken square, the two mechanisms named beneath', g.join(''))
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonMd201: Lesson = {
  id: 'md-ductile-brittle-failure',
  number: '2.1',
  title: 'Ductile versus Brittle Failure',
  concepts: ['ductile failure', 'brittle failure', 'yield strength', 'ultimate strength', 'elongation', 'cup-and-cone', 'fracture plane', 'material census'],
  objectives: [
    'Read the two witness materials off their stress-strain sketches: the register steel that yields on a flat plateau, necks and tears in a cup-and-cone at 45 degrees, and the gray cast iron that climbs to a flat snap with no warning.',
    'Place any material on the elongation ruler: above 5% elongation it is ductile, below it brittle — with the witnesses at 22% and 0.6% and their stretch budget priced at 36.666667.',
    'Apply the honest pricing law: a ductile part prices its yield strength S_yt (our steel at 250 MPa), a brittle part prices its ultimate S_ut (our cast iron at 200 MPa) — and the brittle witness takes the bigger safety factor because nothing warns.',
    'Match every fracture to its mechanism by the plane it ran on: the 45-degree shear slide of the cup-and-cone against the perpendicular tension-plane snap.',
    'Carry the design consequences: the ductile part redistributes (local yield sheds load — priced in 2.3), the brittle part carries its stress state raw (2.2\u2019s theories), and the chapter-one audits are remembered, never re-derived.',
    'Walk the real book\u2019s map: Shigley ch.6\u2019s census of static failure from static strength through the ductile and brittle theory groups to the selection law and the fracture-mechanics glimpse.',
  ],
  prerequisites: ['md-from-stress-to-dimension'],
  sources: ['eng-md-ch2-shigley-ch6', 'eng-md-ch2-theories-web', 'gate-2026-me-syllabus'],
  blocks: [
    /* ==================== section 1: two endings ==================== */
    { kind: 'heading', text: 'Two witnesses, two endings' },
    { kind: 'para', text: 'Chapter 1 taught you to price a part: the allowance, the design equation, the shelf, the audit. Every walk there assumed one thing we never said out loud — that the material tells you HOW it will quit. This chapter is about that how. Two witnesses stand for all materials: a steel that stretches, pinches thin and tears like plasticine, and a cast iron that cracks like a cold biscuit with no warning at all. Same laboratory pull, opposite endings. The designer who knows which ending is coming knows which number to trust and which theory to use.' },
    { kind: 'para', text: 'The plasticine witness first. Pull a steel bar in a testing machine and three things happen in order. The pull climbs and the bar stretches a little, elastically — let go and it springs back. Then the needle stops climbing while the bar keeps stretching: the yield plateau, the moment the metal changes character and starts to flow. Keep pulling and the middle of the bar pinches thin — the neck — before it finally tears with a torn, dull surface. Tear plasticine by hand and you will see the same mouth: slanted, rough, cupped on one side and pointed on the other.' },
    { kind: 'para', text: 'The biscuit witness next. Pull a gray cast iron bar and there is no plateau, no neck, no warning. The needle climbs to a maximum and the bar simply comes apart — a flat, bright break square across the bar, like a biscuit snapped between your fingers. Nothing bent. Nothing stretched. The break announces itself by happening. Both endings are useful to know; only one of them is useful to see coming.' },
    { kind: 'para', text: 'Learn the two endings’ vocabulary now, because the whole chapter speaks it. DUCTILITY is the capacity to yield — to flow — before separating: stretch, plateau, neck, tear. BRITTLENESS is the opposite temperament: no flow, no plateau, separation right at the ceiling. Neither word means weak. Our cast-iron witness at 200 MPa is a strong material by any shop-floor standard — it simply refuses to warn you. And neither word is an insult: bridges of gray iron carried trains for a century, honestly priced. The words describe HOW a material quits, and the how decides everything the designer does next.' },
    { kind: 'para', text: 'A laboratory scene makes the gap physical. Two coupons sit side by side in the machine, same gauge length, same pull rate. The steel coupon’s extensometer keeps clicking as the force holds steady through the plateau — an inch of stretch you can watch. The iron coupon’s test is over before the operator has finished leaning in: one click, two bright halves in the tray. The steel test fills a page of readings; the iron test fills two lines. That brevity is the whole danger — a material that ends the conversation early leaves the designer carrying every question alone.' },
    { kind: 'callout', tone: 'definition', title: 'Ductile and brittle failure', text: 'Ductile failure is said to be the failure of a material that yields before it separates: a stress-strain curve with a yield plateau, visible necking, and a slanted cup-and-cone fracture on the maximum-shear planes at 45 degrees. Brittle failure is said to be the failure of a material that separates with no yield warning: no plateau, no necking, and a flat fracture perpendicular to the pull, on the plane that carries the tension. In five-year-old words: plasticine stretches and pinches thin before it lets go — that is ductile; a cold biscuit just snaps — that is brittle.' },
    { kind: 'figure', caption: 'The two-witness panel: the steel curve with its plateau, neck and tear beside the cast-iron curve that climbs and snaps — same pull, opposite endings', svg: mdGF1() },

    /* ==================== section 2: the ruler ==================== */
    { kind: 'heading', text: 'The elongation ruler' },
    { kind: 'para', text: 'How does the profession sort every material into the two camps without pulling every bar twice? One number: elongation — how much longer the bar is at the break, as a percent of its original length. Our steel witness stretches 22% before it quits; our cast-iron witness stretches 0.6%. The convention draws the line at 5%: above it, a material is called ductile; below it, brittle. One ruler, two names, and every material you will ever meet sits on it somewhere.' },
    { kind: 'para', text: 'The gap between the witnesses is worth feeling. The steel stretched 22 ÷ 0.6 = 36.666667 times farther than the iron before it gave up. That is not a small engineering difference — it is the difference between a part that bends and shouts and a part that vanishes silently. When a designer chooses a material, this number is one of the first things the choice buys: stretch budget, or none.' },
    { kind: 'example', title: 'Illustration 1 — sorting the census', steps: [
      'The steel witness: elongation 22% — above the 5% boundary → ductile.',
      'The cast-iron witness: elongation 0.6% — below the boundary → brittle.',
      'The ratio: 22 ÷ 0.6 = 36.666667 — the stretch budget between the two witnesses.',
      'A declared aluminum at 18%: above the boundary → ductile, same camp as steel.',
      'A declared white cast iron at 0.8%: below → brittle, same camp as gray iron.',
      'The verdict: one ruler, four materials sorted — and each camp carries its own pricing law.',
    ], answer: 'Steel 22% and aluminum 18% are ductile; gray iron 0.6% and white iron 0.8% are brittle; the witnesses differ by a factor of 36.666667 in stretch.' },
    { kind: 'para', text: 'The ruler has honest neighbors worth naming. There is no hard wall at exactly 5.000% — it is a working convention, the place where the two camps’ arithmetic changes. A material at 6% still gets the ductile pricing law; a material at 4.9% still gets the brittle one. What the boundary really marks is where the plateau can be trusted to exist and to warn. Materials near the line — some aluminum alloys, some high-strength steels — are handled with the brittle camp’s caution precisely because their warning range is thin. The designer’s rule of thumb: the closer a material sits to the boundary, the more the brittle-camp habits protect you.' },
    { kind: 'example', title: 'Illustration 4 — the ruler’s edge cases', steps: [
      'A declared high-strength steel at 14% elongation: ductile, well above the boundary — yield priced, standard factors.',
      'Now, a declared spring steel at 11%: still ductile, but its plateau is shorter — the warning range is thinner.',
      'So, a declared malleable cast iron at 6%: technically ductile, yet handled with one foot in the brittle camp.',
      'Hence the honest habit: near the boundary, borrow the brittle camp’s bigger factors — the cushion costs less than the surprise.',
      '∴ The boundary sorts; the distance from the boundary calibrates how much caution the sort deserves.',
    ], answer: 'Materials far above 5% take the full ductile pricing; materials near the line (6% malleable iron, short-plateau spring steels) borrow the brittle camp’s caution.' },
    { kind: 'figure', caption: 'The elongation ruler: the 5% boundary marked between the 0.6% cast-iron witness and the 22% steel witness, the ratio 36.666667 stamped', svg: mdGF2() },
    { kind: 'callout', tone: 'theorem', title: 'The ductility boundary', text: 'A material is said to be ductile when its elongation at failure exceeds 5 percent, and brittle when it does not. In five-year-old words: stretch the material once; if it grows by more than one part in twenty before it quits, it is in the plasticine camp.' },

    /* ==================== section 3: the fracture planes ==================== */
    { kind: 'heading', text: 'The fracture plane names the mechanism' },
    { kind: 'para', text: 'Look at the broken surfaces again, because they are testimony. The steel\u2019s cup-and-cone slopes at 45 degrees to the bar\u2019s axis — and 45 degrees is exactly where the maximum SHEAR lives in a pulled bar (the plane where the sliding force is biggest). The metal did not tear apart in tension at the end; it sheared — slid along the planes of biggest sliding — after having yielded long before. The slanted mouth is the signature of shear doing the final work.' },
    { kind: 'para', text: 'The iron\u2019s break is square — perpendicular to the pull, on the plane that carries the pure tension. No sliding happened. The material held until one plane could hold no more tension, and then let go across it all at once. The fracture plane names the mechanism: slanted means shear (ductile), square means tension (brittle). An examiner can hand you a photo of a broken bar and you can already say which camp it came from.' },
    { kind: 'para', text: 'One more piece of testimony hides in the surfaces’ texture. The ductile tear is dull and fibrous — the metal was still working as it let go, fibres dragging across fibres. The brittle break is bright and granular — crystals cleaving along flat facets, light flashing off the fresh faces. Maintenance crews read this without any instrument: a dull slanted stub says the part yelled before it died; a bright square stub says it died silently. The fracture surface is the cheapest forensic laboratory in engineering, and it reports the same verdict as the elongation ruler every time.' },
    { kind: 'para', text: 'The 45-degree fact deserves its own sentence of respect, because it is the same 45 degrees you will meet again in Mohr’s circle: in a bar under pure tension, the plane tilted 45 degrees carries the largest shear stress — half the applied tension — while the crosswise plane carries all the tension and no shear. Ductile metal, being weak in shear once it has yielded, slides on the 45-degree planes; brittle metal, weak in tension, cracks on the crosswise one. Two temperaments, two planes, one circle — the geometry the next lesson draws properly.' },
    { kind: 'figure', caption: 'The cup-and-cone: the ductile fracture\u2019s 45-degree mouth on the maximum-shear planes, the pull at the grips', svg: mdGF3() },
    { kind: 'figure', caption: 'The flat snap: the brittle fracture square to the pull, on the tension plane — the perpendicular signature', svg: mdGF4() },
    { kind: 'example', title: 'Illustration 2 — reading two broken bars', steps: [
      'Bar A: the break is slanted with a cupped mouth; the bar necked before letting go.',
      'Now, the slanted mouth is the 45-degree shear plane — the maximum-shear signature.',
      'So, bar A yielded first: ductile failure; price the part against the yield strength.',
      'Bar B: the break is flat and square, no neck anywhere, no warning.',
      'Hence bar B failed in tension across the perpendicular plane: brittle failure; price it against the ultimate.',
      '∴ Two photos, two verdicts — the fracture plane names both the mechanism and the pricing law.',
    ], answer: 'Bar A is ductile (the 45-degree cup-and-cone, yield priced); bar B is brittle (the perpendicular snap, ultimate priced).' },

    /* ==================== section 4: the pricing law ==================== */
    { kind: 'heading', text: 'The pricing law — yield or ultimate' },
    { kind: 'para', text: 'Chapter 1\u2019s factor-of-safety lesson quietly made a choice every time it priced a part: which strength goes on top of the ratio n = S/σ? The answer is the material\u2019s temperament. A ductile part is priced against its YIELD strength — the plateau is where it stops behaving (our steel: S_yt = 250 MPa). A brittle part has no plateau; the only meaningful ceiling is its ULTIMATE — the snap itself (our iron: S_ut = 200 MPa). And because the brittle ending gives no warning, the brittle part takes the bigger safety factor: chapter 1\u2019s cast-iron witness carried n = 5 EXACT while the ductile tie was honest at n ≈ 2.' },
    { kind: 'para', text: 'Notice what the law does NOT say. It does not say brittle materials are weaker — our iron\u2019s 200 MPa is a respectable number. It says brittle materials are less FORGIVING. The steel that is loaded past its yield bends, and someone sees it and derates the machine. The iron that is loaded past its strength is already in two pieces. The safety factor is not just arithmetic; it is the price of silence.' },
    { kind: 'terms', items: [
      { term: 'Ductility', def: 'The capacity to yield and flow before separating — measured by elongation at failure. In five-year-old words: how much the material stretches and pinches before it lets go, like plasticine.' },
      { term: 'Brittleness', def: 'The temperament that separates with no yield warning — no plateau, no necking, a flat snap. In five-year-old words: the cold biscuit character — strong until suddenly gone.' },
      { term: 'Yield strength S_yt', def: 'The stress where the plateau begins — the design ceiling for ductile parts (the steel witness: 250 MPa). In five-year-old words: where the metal starts to bend and stops being honest.' },
      { term: 'Ultimate strength S_ut', def: 'The stress at the curve’s maximum — the design ceiling for brittle parts (the iron witness: 200 MPa). In five-year-old words: the biggest pull the biscuit ever took, all of it at the snap.' },
      { term: 'Elongation', def: 'The percent by which the gauge length grows at failure — the ruler number that sorts the camps (22% vs 0.6% here, the line at 5%). In five-year-old words: how much longer the stick got before it quit.' },
      { term: 'Cup-and-cone fracture', def: 'The ductile fracture surface: a slanted, dull mouth at 45 degrees, cupped on one half and pointed on the other. In five-year-old words: the torn plasticine mouth — evidence the metal sheared as it let go.' },
      { term: 'Shear plane (45°)', def: 'The plane in a pulled bar carrying the maximum shear — half the tension — where the ductile fracture slides. In five-year-old words: the sliding plane, tilted halfway between flat and upright.' },
      { term: 'Tension plane', def: 'The crosswise plane carrying the full pull and no shear — where the brittle fracture snaps. In five-year-old words: the flat crack path, square to the pull.' },
      { term: 'Redistribution', def: 'The ductile mercy: local yield at a pile-up sheds load to neighbours and the part holds. In five-year-old words: one kid sets down part of his load and the friends carry it — priced in 2.3.' },
    ] },
    { kind: 'para', text: 'The pricing law has a quiet corollary about which numbers belong in the register at all. For the ductile camp, the yield — not the ultimate — is the design ceiling, because a part that has yielded has already failed its purpose even if it has not broken: a shaft that bent is a shaft that no longer runs true. For the brittle camp the ultimate is not just the ceiling but nearly the whole story, because there is no usable range between starting to fail and failed. The register steel’s S_yt = 250 MPa and the iron’s S_ut = 200 MPa are therefore not comparable numbers — each is its camp’s honest end of behavior, priced differently because the endings differ.' },
    { kind: 'para', text: 'And strength is not stiffness — a distinction the census keeps sharp. Stiffness (the slope, the modulus) decides how much a part deflects under load; strength decides how much it can carry before the temperament changes or the part separates. The two witnesses could even swap slopes without changing this lesson’s verdicts, because the verdicts hang on the PLATEAU and the SNAP, not on the climb. The designer prices stiffness for the service condition and strength for the failure condition — two questions, two numbers, one census.' },
    { kind: 'figure', caption: 'The pricing-law panel: ductile prices the yield (250 MPa, the tie audit carried), brittle prices the ultimate (200 MPa, the bigger n carried)', svg: mdGF5() },
    { kind: 'para', text: 'The camps are not even symmetric in the two directions of stress, and the honest census records that too. Brittle materials are usually STRONGER in compression than in tension — gray iron crushes at several times the pull it snaps at, because cracks close rather than open under squeeze — so cast iron’s classic homes are compression-rich parts: machine beds, blocks, housings. Ductile materials carry roughly symmetric strengths in tension and compression, which is part of why steel frames work equally well pulled or pushed. The designer reads the whole census row — tension, compression, elongation — not just one cell of it.' },
    { kind: 'para', text: 'Bending quietly mixes the two, and the mixed case is worth one paragraph of respect. A beam in bending is tension on one face and compression on the other — a stress STATE, not a single number — so a gray-iron beam fails by cracking across its tension face while its compression face still has reserve. That is the reader’s first taste of why single-number thinking eventually fails: real parts live in states, and states are 2.2’s whole business. This lesson’s two witnesses are the vocabulary; the theories are the grammar.' },
    { kind: 'callout', tone: 'definition', title: 'The pricing law', text: 'The pricing law is said to be the rule that a ductile part is designed against its yield strength S_yt — the end of elastic honesty — while a brittle part is designed against its ultimate strength S_ut, with the larger safety factor as the price of no warning. In five-year-old words: the plasticine kid gets judged by when he starts to bend; the biscuit gets judged by when he breaks — and the biscuit gets a bigger cushion.' },

    /* ==================== section 5: the consequences ==================== */
    { kind: 'heading', text: 'The consequences the designer carries' },
    { kind: 'para', text: 'The two temperaments set the rest of the chapter\u2019s agenda. A ductile part is merciful in one more way: if a hole or a corner piles the stress up locally, the metal there can yield a little, shed the extra load to its neighbours, and keep going — a redistribution that makes static design of ductile parts surprisingly tolerant of sharp geometry. That is 2.3\u2019s law, and it is the single most comforting fact in stress concentration. A brittle part has no such mercy: its stress state must be taken raw, with the full local pile-up priced — which is why 2.2 builds the theories that see the WHOLE state and why the brittle witness always walks with the bigger n.' },
    { kind: 'para', text: 'And the real book keeps the whole census on one page. Shigley\u2019s chapter 6 — the failure chapter this one mirrors — walks from static strength, through stress concentration, into the failure theories for ductile materials and then for brittle ones, closes with the honest selection law, and glances at fracture mechanics where cracks have their own arithmetic. Our three lessons walk the same ground in the same order: the temperaments (this lesson), the theories priced on our own stress states (2.2), and the geometry tax in design (2.3).' },
    { kind: 'example', title: 'Illustration 3 — the consequences, priced honestly', steps: [
      'The ductile consequence: redistribution — local yield sheds load, so sharp geometry is often forgiven in static design.',
      'Now, the brittle consequence: no redistribution — the stress state is taken raw, geometry priced in full.',
      'So, the theory split: 2.2 builds the ductile theories (Tresca, von Mises) and names the brittle ones (Rankine, Mohr).',
      'Hence the factor split: the ductile tie was honest at n = 2.094395; the iron carried n = 5 EXACT — the price of silence.',
      '∴ The temperament decides the theory, the factor, and the forgiveness — three choices, one ruler.',
    ], answer: 'Ductile: redistribution, ductile theories, smaller n. Brittle: raw states, Rankine/Mohr, the bigger n — all three follow from the temperament.' },
    { kind: 'para', text: 'Temperature and time lean on the boundary too, and the honest census notes the lean. Steels that are ductile on a summer afternoon turn brittle in arctic cold — the plateau narrows as the thermometer falls, which is why ship steel grades and winter service grades differ. Cast iron barely notices the cold (it never had a plateau to lose) but loses strength as temperature climbs. Creep — slow stretch under steady load at high temperature — belongs to neither camp’s arithmetic and gets its own treatment later in the shelf. The census is a photograph at room temperature; the designer knows the camera.' },
    { kind: 'example', title: 'Illustration 5 — the census in service', steps: [
      'The register steel in summer service: ductile, plateau trusted, yield priced at 250 MPa, n ≈ 2 honest.',
      'Now, the same steel in an arctic service grade: the plateau narrows — the census is re-checked, the factor re-considered.',
      'So, the gray iron in a hot housing: its 200 MPa ultimate drifts down with temperature — the census notes the derate.',
      'Hence the habit: the temperament is a property of the material AND the service condition together.',
      '∴ The ruler is read twice — once in the laboratory, once in the weather the part will actually live in.',
    ], answer: 'The census is read at service temperature: cold narrows the ductile plateau, heat derates the brittle ultimate — the factor follows the weather.' },
    { kind: 'figure', caption: 'The real book\u2019s map: the Shigley ch.6 census named as chips, with each of our three lessons\u2019 share marked beneath', svg: mdGF6() },

    { kind: 'para', text: 'One census habit closes the lesson. The two witnesses are not the whole shelf — they are the two ENDS of it, and real materials fill the space between: steels of every plateau length, aluminums near the boundary, cast irons of several brittlenesses, and the ceramics far beyond the iron that make gray iron look stretchy. The designer’s census keeps elongation beside every strength number for exactly this reason: the strength tells you the ceiling, the elongation tells you the temperament, and the temperament tells you which theory, which factor and which forgiveness the part may claim. Chapter 1 priced the parts; this chapter prices the endings; the census carries both.' },
    { kind: 'para', text: 'And a last honest note on what this lesson did NOT do: it never invented a number. The 250 and the 200, the 22% and the 0.6%, the 5% line and the 36.666667 ratio — all of it is our own declared register, computed and checked by the pin engine before a word of prose was written. The real books supply the STRUCTURE — the census order, the section map, the vocabulary — and the law of this lane is that structure is borrowed, numbers are earned. That habit is what makes the arithmetic in 2.2 trustworthy before you have read a word of it.' },
    { kind: 'example', title: 'Illustration 6 — the two-camp card, filled in', steps: [
      'Camp ductile: warning by bending; price the yield (250 MPa on our register); elongation above 5%; fracture slanted at 45°.',
      'Now, camp brittle: silence then snap; price the ultimate (200 MPa on our register); elongation below 5%; fracture square.',
      'So, the factor follows the camp: the tie was honest at 2.094395; the iron carried 5 EXACT.',
      'Hence the theory follows the camp: Tresca and von Mises for the plasticine camp; Rankine and Mohr for the biscuit camp.',
      '∴ One card, two columns — and every design decision in this chapter falls out of choosing the right column first.',
    ], answer: 'The card: ductile = yield, small n, Tresca/von Mises, slanted fracture; brittle = ultimate, big n, Rankine/Mohr, square fracture.' },
    { kind: 'para', text: 'The trade’s own naming keeps the camps straight in the stock list. The ductile steel family centers on the mild, low-carbon grades — the ones with long plateaus and honest bends — with the higher-carbon and alloyed cousins trading warning range for strength, their plateaus shortening as the strength climbs. The brittle family centers on the cast irons: gray iron (the workhorse, graphite flakes inside, 0.6% elongation, famously damping), white iron (harder, more brittle still), and malleable iron (heat-treated toward the boundary). The names on the delivery note are the census’s shorthand — and every one of them hides an elongation number the designer reads before the strength.' },
    { kind: 'para', text: 'A closing image to carry into the exercises: the two witnesses are not rivals — they are tools. You build the frame that must warn from the plasticine camp, and you build the bed that must not wear from the biscuit camp, and the census is what tells you which tool you are holding. Failure analysis, material selection, safety factors, even the theories two lessons ahead — all of it is one question asked again and again: which ending is this part buying? The crew that can answer that in one sentence can use every formula in this book.' },
    { kind: 'example', title: 'Illustration 7 — the inspector’s one-question card', steps: [
      'A part arrives cracked in service. Question one: was the fracture slanted and dull, or square and bright?',
      'Now, slanted and dull → shear did the final work → the part yielded first → ductile camp → check the load history against the yield ceiling.',
      'So, square and bright → tension snapped it → no warning anywhere → brittle camp → check the stress state raw, and suspect a hidden sharp corner.',
      'Hence the follow-up differs by camp: the ductile part’s paperwork asks where the overload came from; the brittle part’s asks where the stress concentrated.',
      '∴ One question, two roads — the census in a sentence, carried in a pocket.',
    ], answer: 'Slanted-dull = ductile: check the load history. Square-bright = brittle: check the stress state and the geometry. The fracture’s face is the first page of the report.' },
    { kind: 'para', text: 'And the card generalizes beyond broken parts: the same one question sorts MATERIALS before any part exists. Choosing between two candidate steels for a bracket that takes knocks? Read the elongations first — the longer plateau is the bracket that survives the knocks between inspections. Choosing a bed casting for a grinder? The brittle camp’s damping and compression strength are the point, priced with the ultimate and the bigger factor. Selection, inspection, failure analysis — one question, three uses, and every one of them starts at the fracture face or the census row.' },
    /* ==================== section 6: the quiz ==================== */
    { kind: 'heading', text: 'Check yourself' },
    { kind: 'quiz', title: 'Check yourself — seat 2.1', items: [
      { q: 'Which witness shows a yield plateau and necks before it breaks?',
        options: ['the ductile steel witness (22% elongation)', 'the gray cast iron witness (0.6%)', 'both witnesses equally', 'neither witness', 'the witness with the higher strength'],
        answer: 0,
        explain: 'The steel witness yields on a flat plateau, necks, and tears in a cup-and-cone — the full ductile sequence. The cast-iron witness has no plateau and no necking at all; it climbs to its maximum and snaps, which is exactly why it is the brittle witness with 0.6% elongation.' },
      { q: 'The cup-and-cone fracture runs on planes at 45 degrees. What lives on those planes?',
        options: ['the maximum tension', 'the minimum tension', 'pure compression', 'the maximum shear', 'zero stress'],
        answer: 3,
        explain: 'In a pulled bar the maximum shear lives on planes at 45 degrees to the axis. The ductile fracture\u2019s slanted cup-and-cone mouth is the signature of shear doing the final work — the metal slides along the biggest-shear planes after yielding, which is what makes the break slanted.' },
      { q: 'Where does the profession draw the ductility boundary?',
        options: ['at 1% elongation', 'at 5% elongation', 'at 10% elongation', 'at 22% elongation', 'there is no boundary'],
        answer: 1,
        explain: 'The convention calls a material ductile when its elongation at failure exceeds 5% and brittle below that. Our witnesses sit at 22% (ductile steel) and 0.6% (gray cast iron) — far on either side of the line, which is why they carry the two temperaments so cleanly.' },
      { q: 'Which strength does a BRITTLE part price its design against?',
        options: ['the yield strength, like ductile parts', 'the ultimate strength S_ut', 'half the ultimate', 'the elongation', 'the modulus of elasticity'],
        answer: 1,
        explain: 'A brittle material has no yield plateau — the only honest ceiling is the ultimate, the snap itself. Our cast-iron witness prices S_ut = 200 MPa, and because the ending gives no warning it takes the bigger safety factor (chapter 1\u2019s n = 5 EXACT witness).' },
      { q: 'How many times farther did the steel witness stretch than the iron witness (22 ÷ 0.6)?',
        options: ['22 times', '3.666667 times', '36.666667 times', '5 times', '360 times'],
        answer: 2,
        explain: '22 ÷ 0.6 = 36.666667 — the stretch budget between the two witnesses. It is the honest size of the temperament gap: the steel warns and bends through a range more than thirty-six times wider than the iron\u2019s silent one, which is why designers pay for ductility.' },
    ] },

    /* ==================== section 7: the exercises ==================== */
    { kind: 'exercises', title: 'Practice — seat 2.1', sets: [
      { level: 'L1', questions: [
        { q: 'Three declared materials arrive with elongations of 18%, 4% and 0.8%. Sort them on the ruler.',
          solution: [
            'Sol. The boundary is 5% elongation — above it ductile, below it brittle.',
            'Now, 18% > 5% → the first material is ductile (same camp as the 22% steel witness).',
            'So, 4% < 5% → the second is brittle (just under the line — the boundary is honest, not generous).',
            'Hence 0.8% < 5% → the third is brittle (same camp as the 0.6% gray iron).',
            '∴ Ductile / brittle / brittle — one ruler, three verdicts, no testing machine needed.',
          ], answer: '18% ductile; 4% brittle; 0.8% brittle — sorted by the 5% elongation boundary.' },
        { q: 'Walk the stretch budget: how many times farther does the steel witness stretch than the iron witness, and what does the number buy?',
          solution: [
            'Sol. The steel witness: elongation 22%. The iron witness: elongation 0.6%.',
            'Now, the ratio: 22 ÷ 0.6 = 36.666667.',
            'So, the steel\u2019s warning range — plateau, neck, tear — is more than thirty-six times the iron\u2019s.',
            'Hence the buy: inspection windows, overload bending that shows itself, and a design that can be derated before it dies.',
            '∴ 36.666667 — the stretch budget is the physical meaning of ductility\u2019s mercy.',
          ], answer: '22 ÷ 0.6 = 36.666667; the number buys the warning range — visible bending before any break.' },
        { q: 'State the pricing law in one sentence each for the two camps, with the witnesses\u2019 numbers.',
          solution: [
            'Sol. Ductile: price the YIELD — our steel at S_yt = 250 MPa, the end of elastic honesty.',
            'Now, brittle: price the ULTIMATE — our iron at S_ut = 200 MPa, the snap itself.',
            'So, the factor follows: the brittle camp takes the bigger n (the iron carried 5 EXACT in ch.1; the ductile tie was honest at 2.094395).',
            'Hence the law is a pair: which strength, and how much cushion — both set by the temperament.',
            '∴ Yield with a small cushion for the plasticine camp; ultimate with a big cushion for the biscuit camp.',
          ], answer: 'Ductile prices S_yt = 250 MPa with the smaller n; brittle prices S_ut = 200 MPa with the bigger n (5 EXACT).' },
      ] },
      { level: 'L2', questions: [
        { q: 'Read the two stress-strain sketches: what does the plateau mean, and what does its absence mean?',
          solution: [
            'Sol. The steel curve climbs, then goes FLAT while the bar keeps stretching — the yield plateau.',
            'Now, a plateau means the metal flows at constant force: character change, elastic honesty over.',
            'So, the iron curve climbs with no flat part and no necking — it holds until it snaps.',
            'Hence the absence of a plateau means there is no flow range: no warning, no mercy, ultimate only.',
            '∴ The plateau is the ductile signature; its absence is the brittle one — read once, priced forever.',
          ], answer: 'The plateau is yield — the flow range where ductile metal warns; its absence is the brittle signature with only the ultimate to price.',
          figures: [{ caption: 'the curves side by side: the plateau against the snap, each with its honest verdict', svg: mdGS1() }] },
        { q: 'Match each fracture to its mechanism: the slanted cup-and-cone mouth and the flat square break.',
          solution: [
            'Sol. The cup-and-cone slopes at 45 degrees — the plane of maximum shear in a pulled bar.',
            'Now, shear is sliding: the metal slid along the biggest-shear planes after yielding — the ductile signature.',
            'So, the flat break is perpendicular to the pull — the plane of pure tension.',
            'Hence no sliding happened in the flat break: it let go across the tension plane at once — the brittle signature.',
            '∴ Slanted = shear = ductile; square = tension = brittle — the fracture plane names the mechanism.',
          ], answer: 'The 45-degree cup-and-cone is shear (ductile); the perpendicular flat break is tension (brittle).',
          figures: [{ caption: 'who slides and who snaps: the cone against the square break, the two mechanisms drawn', svg: mdGS2() }] },
        { q: 'Re-read chapter 1\u2019s tie audit as a ductile part: which strength priced it, and what was the audit\u2019s verdict?',
          solution: [
            'Sol. The tie is the register steel — ductile, so it prices the YIELD: S_yt = 250 MPa.',
            'Now, the audit (carried, never re-derived): bought 16 mm, real stress 119.366207 MPa.',
            'So, n_act = 250 ÷ 119.366207 = 2.094395 — above the spec\u2019s 2, the round-up\u2019s margin.',
            'Hence the pricing law did the choosing: yield on top of the ratio, because the tie\u2019s temperament is plasticine.',
            '∴ The tie audit is a ductile audit: S_yt priced, n = 2.094395, the same numbers chapter 1 filed.',
          ], answer: 'The tie priced its yield (250 MPa); the carried audit reads σ_act = 119.366207 MPa and n_act = 2.094395.' },
      ] },
      { level: 'L3', questions: [
        { q: 'A declared aluminum arrives at 18% elongation. Which camp, and what changes in its design arithmetic?',
          solution: [
            'Sol. 18% > 5% → aluminum is ductile, the plasticine camp.',
            'Now, the pricing: its design ratio uses the yield strength, not the ultimate.',
            'So, the factor can be smaller — the steel witness carried n ≈ 2; the iron needed 5 EXACT.',
            'Hence the consequences carry too: redistribution is available (2.3\u2019s law) and overload tends to bend, not snap.',
            '∴ Aluminum designs price yield, carry smaller factors, and forgive geometry — all because 18% > 5%.',
          ], answer: 'Ductile; price the yield, allow the smaller factor, expect redistribution and visible overload.' },
        { q: 'Essay: what does the warning-before-break property BUY a design team?',
          solution: [
            'Sol. A ductile part loaded past its yield bends — visibly, measurably, before it breaks.',
            'Now, the buy one: inspection — a bent guard bar announces itself at the next walk-round.',
            'So, the buy two: derating — the machine can be slowed or unloaded while the part still holds.',
            'Hence the buy three: overload factor honesty — accidental excursions cost a dent, not a catastrophe.',
            '∴ Ductility buys time: the whole difference between a maintenance item and an accident report.',
          ], answer: 'It buys visible warning — bending before breaking — so inspection, derating and honest overload factors all become possible.' },
        { q: 'Essay: why does the brittle witness take the bigger safety factor?',
          solution: [
            'Sol. The brittle ending is silent: no plateau, no neck, no warning of any kind.',
            'Now, a safety factor is a cushion against the unknowns — load overshoot, strength scatter, geometry drift.',
            'So, with no warning, every unknown must be paid for IN ADVANCE, in margin.',
            'Hence the iron carried n = 5 EXACT in chapter 1 while the ductile tie was honest at 2.094395.',
            '∴ The bigger factor is the price of silence — margin buys what ductility would have bought for free.',
          ], answer: 'Because nothing warns: the cushion that ductility provides through bending must be bought with margin — n = 5 EXACT versus 2.094395.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Essay: describe each failure as a scene — what the crew would SEE in each ending.',
          solution: [
            'Sol. The ductile scene: the bar stretches, the middle pinches thin, the surface tears dull and slanted.',
            'Now, the crew sees the neck before the tear — the 45-degree mouth opens gradually.',
            'So, the brittle scene: a click, and two clean bright faces square across the bar.',
            'Hence nothing moved before the click — the break IS the announcement.',
            '∴ Two scenes, two checklists: the ductile one ends with a measurement, the brittle one with a cleanup.',
          ], answer: 'Ductile: stretch, neck, dull slanted tear — visible in stages. Brittle: a sudden flat bright snap, square to the pull — the break is the announcement.' },
        { q: 'Essay: why must a brittle part\u2019s THEORY see the whole stress state?',
          solution: [
            'Sol. A ductile part forgives: local yield at a corner sheds load to neighbours (2.3\u2019s law).',
            'Now, a brittle part has no such mercy — whatever the local state is, that is what it must survive.',
            'So, the theory cannot just read the biggest single number; it must price the SHAPE of the state.',
            'Hence 2.2 builds exactly that: Rankine for the brittle camp, Tresca and von Mises for the ductile one.',
            '∴ Brittle honesty is state-shaped honesty — the reason the failure theories exist at all.',
          ], answer: 'Because nothing redistributes: the full local stress state must be priced raw, which is what the failure theories of 2.2 do.' },
        { q: 'Essay: what does the redistribution teaser promise, and where is it priced?',
          solution: [
            'Sol. The teaser: a ductile part at a sharp corner local-yields, sheds the extra load, and holds.',
            'Now, that means a hole\u2019s piled-up stress may not actually break a ductile plate in static service.',
            'So, the promise is priced in 2.3 — the stress-concentration lesson — with the honest limits named there.',
            'Hence this lesson only plants the flag: the temperament enables the mercy.',
            '∴ Redistribution is ductility\u2019s second gift; its arithmetic lives one lesson ahead.',
          ], answer: 'It promises local-yield relief at notches for ductile parts; 2.3 prices that relief honestly, with its limits.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Essay: walk the real book\u2019s map and place our three lessons on it.',
          solution: [
            'Sol. Shigley ch.6 opens with static strength (6.1) — the two temperaments, our 2.1.',
            'Now, it walks stress concentration (6.2) — the geometry tax, our 2.3.',
            'So, it builds the failure theories (6.3-6.7 ductile, 6.8-6.10 brittle) — our 2.2.',
            'Hence it closes with the selection law (6.11) and the fracture-mechanics glimpse (6.13) — later chapters\u2019 ground.',
            '∴ The same census, the same order — the map named, never copied: every number in our book is our own register arithmetic.',
          ], answer: '2.1 takes 6.1 (the temperaments); 2.2 takes 6.3-6.10 (the theories); 2.3 takes 6.2 (the geometry tax) — the ch.6 census walked in our order.' },
        { q: 'Essay: why does the designer keep a material census at all — the same part, two materials, two verdicts?',
          solution: [
            'Sol. The same tie drawn in steel and in gray iron faces different endings under the same overload.',
            'Now, the steel ending: a bend at the overload, a visible warning, a derated machine.',
            'So, the iron ending: a flat snap at the overload, no warning, a cleanup.',
            'Hence the census is not a parts list — it is a temperament list that decides pricing, factors and theories.',
            '∴ The designer keeps the census because the MATERIAL, not the drawing, decides how the story ends.',
          ], answer: 'Because the temperament decides the ending: yield-priced with warning, or ultimate-priced with silence — the census is a temperament list.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the seat as an examiner: restate the pins and hand the reader to 2.2.',
          solution: [
            'Sol. The pins: S_yt = 250 MPa at 22% elongation; S_ut = 200 MPa at 0.6%; the boundary at 5%; the ratio 36.666667.',
            'Now, the mechanisms: the 45-degree cup-and-cone is shear (ductile); the perpendicular snap is tension (brittle).',
            'So, the pricing law: ductile prices yield, brittle prices ultimate, and the brittle camp carries the bigger n.',
            'Hence the agenda: the theories that price the WHOLE state come next, then the geometry tax.',
            '∴ Seat 2.2 prices Rankine, Tresca and von Mises on four stress states of our own — the temperaments are about to meet arithmetic.',
          ], answer: 'Pins: 250/22%, 200/0.6%, the 5% boundary, the 36.666667 ratio, the two fracture planes, the pricing law. On to 2.2 — the theories priced.',
        },
      ] },
    ] },
  ],
}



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



// seat 2.3 (md203), ENG RUN 55 — machine-design ch.2, lesson 'Stress Concentration in Design'.
// Orchestrator direct-write on the banked spec (spec-md203.md) after the swarm wave died
// empty three-for-three (the degraded-gateway law — the direct-write fallback behind every
// seat, per the RUN 50-55 precedent). Born ELI5 (amendment 17): the voice of
// docs/project/ELI5_PEDAGOGY.md carries the whole seat — tiny sentences, home-first
// analogies, name-and-gloss, warm coach — while every formal anchor and every Cengage
// solution staircase stays (Sol. inline, Now,/So,/Hence, ∴ terminal line, no step numbers).
// REGISTER M12 (the Kt census):
//   Kirsch 1898: the small circular hole in a wide plate reads Kt = 3 EXACT.
//   The finite-width Roark chart fit Kt = 3.000 − 3.140q + 3.667q² − 1.527q³ with q = d/D:
//   at q = 0.2 -> Kt = 2.506464; at q = 0.5 -> Kt = 2.155875 (the crowd eases as the hole
//   fills the plate).
//   The elliptical law Kt = 1 + 2a/b (a across the load): 5 / 3 / 2 EXACT for a/b = 2 / 1
//   / 0.5; the slit limit (b -> 0 sends Kt up without bound).
//   The notch-sensitivity walk Kf = 1 + q(Kt − 1): ductile steel q = 0.9 -> Kf = 2.8 EXACT
//   at Kt = 3; gray cast iron q = 0.2 -> Kf = 1.4 EXACT; at Kt = 5: 4.6 / 1.8 EXACT; the
//   safe-side rule Kf = Kt when q is unknown.
//   The ch.1 tie re-priced (carried): gross 75 MPa EXACT, peak 225 MPa EXACT,
//   n_eff = 10/9 = 1.111111, with the all-three-theories-agree-at-the-uniaxial-hole-edge
//   beat (the theories diverge only in combined states — 2.2's table).
//   THE design law: ductile parts local-yield and redistribute (static design may often
//   ignore Kt and price the gross section); brittle parts carry their geometry raw (Kt or
//   Kf must be priced); fatigue feels the notch in every metal (ch.3's hook).
// All numbers ride scripts/pin_check_md2.py (74/74 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdI — palette c732, font f732 (seat 2.3 only)
// ------------------------------------------------------------------
const c732 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#9a4a08', orange: '#5b21b6', red: '#b91c1c', green: '#1d4ed8', panel: '#dce5ec', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f732 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdISvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdITxt = (x: number, y: number, s: string, size = 13, color = c732.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f732 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdILine = (x1: number, y1: number, x2: number, y2: number, color = c732.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdICirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c732.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdIDot = (x: number, y: number, color = c732.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdIArrow = (x1: number, y1: number, x2: number, y2: number, color = c732.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdILine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdIHalo = (x: number, y: number, s: string, size = 13, color = c732.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f732 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdIPoly = (pts: [number, number][], color = c732.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdIRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c732.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdIPill = (cx: number, cy: number, s: string, size = 11.5, color = c732.ink): string => {
  const w = s.length * size * 0.52 + 28
  return '<rect x="' + (cx - w / 2) + '" y="' + (cy - size * 1.15) + '" width="' + w + '" height="' + size * 2.3 + '" rx="' + size * 1.15 + '" fill="#eaf3f1" stroke="' + c732.teal + '" stroke-width="1.4"/><text x="' + cx + '" y="' + (cy + size * 0.42) + '" font-family="' + f732 + '" font-size="' + size + '" fill="' + color + '" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
}
const mdIBadge = (cx: number, cy: number, s: string): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#eaf3f1" stroke="' + c732.teal + '" stroke-width="1.8"/><text x="' + cx + '" y="' + (cy + 4) + '" font-family="' + f732 + '" font-size="11" fill="' + c732.ink + '" text-anchor="middle" font-weight="700">' + s + '</text>'
const mdIPlate = (x: number, y: number, w: number, h: number, fill = c732.panel): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + c732.sep + '" stroke-width="1"/>'

// ------------------------------------------------------------------
// body figure F1 — the Kt = 3 hole field (ours)
// ------------------------------------------------------------------
const mdIF1 = (): string => {
  const g: string[] = []
  g.push(mdITxt(450, 22, 'THE DOORWAY LAW — A HOLE TRIPLES THE STRESS AT ITS EDGE', 11.5, c732.ink))
  g.push(mdIRect(50, 50, 420, 140, '#f5f8f7', c732.ink, 2))
  for (const dy of [-44, -22, 22, 44]) {
    const y = 120 + dy
    const bulge = 44 - Math.abs(dy) * 0.5
    g.push(mdIPoly([[60, y], [230 - bulge, y], [242, y + Math.sign(dy) * 6], [250, y + Math.sign(dy) * 10], [258, y + Math.sign(dy) * 6], [270 + bulge, y], [460, y]], c732.teal, 1.6))
  }
  g.push(mdICirc(250, 120, 24, '#ffffff', c732.ink, 2.2))
  g.push(mdIArrow(28, 120, 48, 120, c732.red, 2.5))
  g.push(mdIArrow(472, 120, 492, 120, c732.red, 2.5))
  g.push(mdIHalo(250, 46, '40 × 8 mm tie, P = 24 kN', 10.5, c732.red))
  g.push(mdITxt(250, 214, 'the 8 mm hole', 10.5, c732.ink))
  g.push(mdIPill(700, 70, 'sigma_gross = 24000 ÷ 320 = 75 MPa EXACT', 10.5))
  g.push(mdIPill(700, 112, 'Kt = 3 (Kirsch 1898)', 11.5))
  g.push(mdIPill(700, 154, 'sigma_peak = 225 MPa EXACT', 11, c732.red))
  g.push(mdITxt(700, 196, 'the margin at the edge: 250 ÷ 225 = 1.111111', 11, c732.mid))
  return mdISvg(890, 236, 'The Kirsch field: stress-flow lines crowd around the 8 millimetre hole in the flat tie, the gross 75 megapascals exact lifts to the peak 225 exact by Kirsch 1898, and the margin at the edge reads 1.111111', g.join(''))
}

// ------------------------------------------------------------------
// body figure F2 — the finite-width curve
// ------------------------------------------------------------------
const mdIF2 = (): string => {
  const g: string[] = []
  g.push(mdITxt(450, 22, 'THE FINITE-WIDTH EASING — THE CROWD CALMS AS THE HOLE FILLS THE PLATE', 11.5, c732.ink))
  g.push(mdILine(90, 200, 830, 200, c732.ink, 2))
  g.push(mdILine(90, 200, 90, 70, c732.mid, 1.4))
  g.push(mdIHalo(70, 84, 'Kt', 11, c732.mid, 'end'))
  g.push(mdIHalo(838, 216, 'd/D', 11, c732.mid, 'end'))
  const qPts: [number, number][] = [[0, 3.0], [0.2, 2.506464], [0.5, 2.155875], [0.7, 1.9]]
  for (const [q, kt] of qPts) {
    const x = 90 + q * 1000
    const y = 200 - (kt - 1.5) * 90
    g.push(mdIDot(x, y, c732.teal, 5))
    g.push(mdIHalo(x, y - 14, q === 0 ? '3.000' : q === 0.7 ? '' : String(kt.toFixed(6)), 10.5, c732.tealInk))
  }
  g.push(mdIPoly(qPts.map(([q, kt]) => [90 + q * 1000, 200 - (kt - 1.5) * 90] as [number, number]), c732.teal, 2))
  g.push(mdITxt(90 + 0.2 * 1000, 228, 'd/D = 0.2', 10.5, c732.mid))
  g.push(mdITxt(90 + 0.5 * 1000, 228, 'd/D = 0.5', 10.5, c732.mid))
  g.push(mdITxt(450, 260, 'the chart fit is OUR register: Kt = 3.000 − 3.140·q + 3.667·q² − 1.527·q³ (declared schematic — two computed points pinned)', 11, c732.mid))
  g.push(mdITxt(450, 286, '2.506464 at d/D = 0.2 and 2.155875 at d/D = 0.5 — easing, never below 2 on the net section', 11, c732.mid))
  return mdISvg(890, 306, 'The finite-width curve: the stress concentration factor falling from 3.000 at the wide-plate limit through 2.506464 at d over D of 0.2 to 2.155875 at 0.5, the two computed points pinned on the declared-schematic trend', g.join(''))
}

// ------------------------------------------------------------------
// body figure F3 — the elliptical family (carried)
// ------------------------------------------------------------------
const mdIF3 = (): string => {
  const g: string[] = []
  g.push(mdITxt(450, 22, 'THE ELLIPTICAL LAW — SHAPE THE HOLE, PRICE THE MERCY', 11.5, c732.ink))
  const panels: [number, number, number, number, string][] = [
    [160, 26, 12, 5, 'a ÷ b = 2'],
    [450, 20, 8, 3, 'a ÷ b = 1'],
    [740, 14, 7, 2, 'a ÷ b = 0.5'],
  ]
  for (const [cx, ra, rb, kt, lab] of panels) {
    g.push(mdIRect(cx - 90, 48, 180, 130, '#f5f8f7', c732.sep, 1))
    g.push(mdIArrow(cx - 76, 108, cx - 52, 108, c732.red, 2))
    g.push(mdIArrow(cx + 76, 108, cx + 52, 108, c732.red, 2))
    g.push('<ellipse cx="' + cx + '" cy="108" rx="' + ra + '" ry="' + rb + '" fill="#ffffff" stroke="' + c732.ink + '" stroke-width="2"/>')
    g.push(mdITxt(cx, 198, lab, 11, c732.ink, 'middle', '700'))
    g.push(mdIPill(cx, 226, 'Kt = ' + kt + ' EXACT', 12, kt >= 5 ? c732.red : c732.ink))
  }
  g.push(mdITxt(450, 264, 'Kt = 1 + 2a÷b with a across the load: stretch ACROSS and pay (5), stay circular (3), stretch ALONG and save (2)', 11, c732.mid))
  g.push(mdITxt(450, 290, 'and the slit limit: as b shrinks toward zero the factor climbs without bound — cracks are deadly, fillets are mercy', 11, c732.mid))
  return mdISvg(890, 306, 'The elliptical-hole family: three hole shapes with a over b of 2, 1 and 0.5 carrying factors 5, 3 and 2 exact, the load arrows across, the slit-limit warning beneath', g.join(''))
}

// ------------------------------------------------------------------
// body figure F4 — the notch-sensitivity panel
// ------------------------------------------------------------------
const mdIF4 = (): string => {
  const g: string[] = []
  g.push(mdITxt(450, 22, 'NOTCH SENSITIVITY — WHO FEELS THE DOORWAY', 11.5, c732.ink))
  const rows: [number, string, string, string, string][] = [
    [64, 'ductile steel', 'q = 0.9', 'Kf = 2.8 EXACT', 'feels the notch'],
    [124, 'gray cast iron', 'q = 0.2', 'Kf = 1.4 EXACT', 'barely notices'],
  ]
  for (const [y, name, q, kf, verdict] of rows) {
    g.push(mdIPlate(60, y, 780, 48, '#f5f8f7'))
    g.push(mdITxt(150, y + 30, name, 12, y === 64 ? c732.tealInk : '#8a2f2f', 'start', '700'))
    g.push(mdIPill(320, y + 24, q, 11))
    g.push(mdITxt(490, y + 28, kf, 12, c732.ink, 'middle', '700'))
    g.push(mdIHalo(670, y + 28, verdict, 11, y === 64 ? c732.amber : c732.tealInk))
  }
  g.push(mdIPill(450, 208, 'Kf = 1 + q·(Kt − 1) at Kt = 3 — and at Kt = 5 the pair reads 4.6 / 1.8 EXACT', 11.5))
  g.push(mdITxt(450, 244, 'the safe-side rule: when q is unknown, use Kf = Kt — the doorway assumed fully felt', 11, c732.mid))
  g.push(mdITxt(450, 270, 'the irony: gray iron\u2019s own graphite flakes are worse than any machined notch — its Kf barely moves', 11, c732.mid))
  return mdISvg(890, 292, 'The notch-sensitivity panel: two rows comparing the ductile steel at q 0.9 giving Kf 2.8 exact against the gray cast iron at q 0.2 giving 1.4 exact, the formula pill and the safe-side rule beneath', g.join(''))
}

// ------------------------------------------------------------------
// body figure F5 — the redistribution sketch
// ------------------------------------------------------------------
const mdIF5 = (): string => {
  const g: string[] = []
  g.push(mdITxt(450, 22, 'THE MERCY AND THE RAW DEAL — WHO MAY IGNORE THE HOLE', 11.5, c732.ink))
  // ductile panel
  g.push(mdIPlate(40, 44, 400, 150, '#f5f8f7'))
  g.push(mdITxt(240, 66, 'DUCTILE: the local yield sheds load', 11, c732.tealInk, 'middle', '700'))
  g.push(mdIRect(70, 88, 340, 52, '#eaf3f1', c732.ink, 1.8))
  g.push(mdICirc(240, 114, 18, '#ffffff', c732.ink, 2))
  g.push(mdICirc(240, 114, 30, 'none', c732.amber, 1.8, '4 4'))
  g.push(mdIHalo(240, 164, 'the yield ring: load rerouted around', 10.5, c732.amber))
  g.push(mdITxt(240, 210, 'static design may often price the GROSS section', 10.5, c732.tealInk, 'middle', '700'))
  // brittle panel
  g.push(mdIPlate(450, 44, 400, 150, '#f5f8f7'))
  g.push(mdITxt(650, 66, 'BRITTLE: the state stays raw', 11, '#8a2f2f', 'middle', '700'))
  g.push(mdIRect(480, 88, 340, 52, '#f3e7e7', c732.ink, 1.8))
  g.push(mdICirc(650, 114, 18, '#ffffff', c732.ink, 2))
  g.push(mdILine(650 - 18, 114 - 12, 650 + 18, 114 + 12, '#b91c1c', 2.4))
  g.push(mdIHalo(650, 164, 'the crack line: no rerouting anywhere', 10.5, '#b91c1c'))
  g.push(mdITxt(650, 210, 'Kt (or Kf) MUST be priced in full', 10.5, '#8a2f2f', 'middle', '700'))
  g.push(mdITxt(450, 246, 'and fatigue feels the notch in EVERY metal — that is chapter 3\u2019s opening argument', 11, c732.mid))
  return mdISvg(890, 266, 'The mercy sketch: the ductile plate with its shaded yield ring rerouting load around the hole beside the brittle plate with the crack line running through, the design rules beneath each and the fatigue note at the bottom', g.join(''))
}

// ------------------------------------------------------------------
// body figure F6 — the tie re-pricing panel
// ------------------------------------------------------------------
const mdIF6 = (): string => {
  const g: string[] = []
  g.push(mdITxt(450, 22, 'THE CH.1 TIE, RE-PRICED — ONE MARGIN, THREE THEORIES, ONE HOLE', 11.5, c732.ink))
  g.push(mdIPlate(60, 44, 780, 118, '#f5f8f7'))
  g.push(mdIRect(100, 62, 300, 60, '#ffffff', c732.ink, 2))
  g.push(mdICirc(250, 92, 14, '#ffffff', c732.red, 2.2))
  g.push(mdIArrow(78, 92, 98, 92, c732.red, 2))
  g.push(mdIArrow(422, 92, 442, 92, c732.red, 2))
  g.push(mdIHalo(250, 140, 'the 40 × 8 tie with its 8 mm hole', 10.5, c732.ink))
  g.push(mdIPill(620, 66, 'gross 75 MPa EXACT', 10.5))
  g.push(mdIPill(620, 104, 'peak 3 × 75 = 225 MPa EXACT', 10.5, c732.red))
  g.push(mdIPill(620, 142, 'n_eff = 250 ÷ 225 = 1.111111', 11, c732.tealInk))
  g.push(mdITxt(450, 186, 'the edge state is locally UNIAXIAL — so Rankine, Tresca and von Mises all read the SAME 1.111111 there', 11, c732.mid))
  g.push(mdITxt(450, 212, 'the theories split only in COMBINED states (2.2\u2019s table); at a uniaxial edge they speak with one voice', 11, c732.mid))
  g.push(mdIPill(450, 244, 'the bar\u2019s audit was 2.094395; the hole\u2019s audit is 1.111111 — two receipts, one part', 11.5))
  return mdISvg(890, 264, 'The tie re-pricing panel: the flat tie with the hole drawn at left, the gross, peak and margin pills at right, and the all-theories-agree note with the two-audit comparison stamped beneath', g.join(''))
}

// ------------------------------------------------------------------
// solution figures
// ------------------------------------------------------------------
const mdIS1 = (): string => {
  const g: string[] = []
  g.push(mdITxt(450, 20, 'THE UPSIZE WALK — THE 50 × 8 ANSWER, RE-READ', 11, c732.ink))
  g.push(mdIPlate(40, 36, 400, 96, '#f5f8f7'))
  g.push(mdIRect(60, 52, 340, 44, '#ffffff', c732.ink, 2))
  g.push(mdICirc(230, 74, 14, '#ffffff', c732.red, 2.2))
  g.push(mdITxt(230, 122, '40 × 8: peak 225 EXACT · n_eff 1.111111', 10.5, c732.red, 'middle', '700'))
  g.push(mdIPlate(450, 36, 400, 96, '#f5f8f7'))
  g.push(mdIRect(470, 48, 340, 48, '#ffffff', c732.ink, 2))
  g.push(mdICirc(640, 72, 14, '#ffffff', c732.teal, 2.2))
  g.push(mdITxt(640, 122, '50 × 8: peak 180 EXACT · n_eff 1.388889', 10.5, c732.tealInk, 'middle', '700'))
  g.push(mdITxt(450, 152, 'same load, same hole, wider tie — gross 60 EXACT, peak 180 EXACT, margin 25/18', 11, c732.mid))
  return mdISvg(890, 168, 'The upsize walk: the 40 by 8 tie at peak 225 and margin 1.111111 beside the 50 by 8 tie at peak 180 and margin 1.388889, the shared arithmetic named beneath', g.join(''))
}

const mdIS2 = (): string => {
  const g: string[] = []
  g.push(mdITxt(450, 20, 'THE FINITE-WIDTH FIT, CHECKED AT TWO POINTS', 11, c732.ink))
  g.push(mdIPlate(60, 34, 780, 104, '#f5f8f7'))
  g.push(mdITxt(450, 58, 'Kt = 3.000 − 3.140·q + 3.667·q² − 1.527·q³   (q = d/D)', 12, c732.ink, 'middle', '700'))
  g.push(mdITxt(280, 92, 'q = 0.2:  3.000 − 0.628 + 0.146680 − 0.012216', 11, c732.ink))
  g.push(mdITxt(280, 114, '= 2.506464', 11.5, c732.tealInk, 'middle', '700'))
  g.push(mdITxt(640, 92, 'q = 0.5:  3.000 − 1.570 + 0.916750 − 0.190875', 11, c732.ink))
  g.push(mdITxt(640, 114, '= 2.155875', 11.5, c732.tealInk, 'middle', '700'))
  g.push(mdITxt(450, 162, 'the wide-plate limit 3.000 anchors the curve; the two computed points pin it honestly', 11, c732.mid))
  return mdISvg(890, 180, 'The finite-width fit checked: the cubic formula displayed, the q equals 0.2 arithmetic summing to 2.506464 and the q equals 0.5 arithmetic summing to 2.155875, the 3.000 anchor named beneath', g.join(''))
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonMd203: Lesson = {
  id: 'md-stress-concentration-design',
  number: '2.3',
  title: 'Stress Concentration in Design',
  concepts: ['stress concentration', 'Kt', 'Kirsch', 'finite-width correction', 'notch sensitivity', 'Kf', 'fillet', 'redistribution', 'brittle design'],
  objectives: [
    'Define the stress concentration factor honestly — sigma_max = Kt · sigma_nominal, a property of GEOMETRY alone — and read the Kirsch 1898 register: the small circular hole in a wide plate costs Kt = 3 EXACT.',
    'Apply the finite-width correction from our chart fit: Kt = 3.000 − 3.140·q + 3.667·q² − 1.527·q³ at q = d/D, reading 2.506464 at d/D = 0.2 and 2.155875 at d/D = 0.5 — the crowd eases as the hole fills the plate.',
    'Carry the elliptical law\u2019s three readings (5 / 3 / 2 EXACT for a/b = 2 / 1 / 0.5) and the slit limit that makes fillets the design\u2019s mercy.',
    'Walk the notch-sensitivity bridge Kf = 1 + q·(Kt − 1): ductile steel at q = 0.9 reads 2.8 EXACT at Kt = 3 (4.6 at Kt = 5), gray cast iron at q = 0.2 reads 1.4 EXACT (1.8 at Kt = 5), and the safe-side rule is Kf = Kt when q is unknown.',
    'Re-price the chapter-1 tie at the hole — gross 75 EXACT, peak 225 EXACT, n_eff = 1.111111 — and show that all three theories read the SAME margin at the locally uniaxial edge, diverging only in combined states.',
    'Apply the design law with its limits: ductile parts local-yield and may often price the gross section in static service; brittle parts carry their geometry raw; fatigue feels the notch in every metal — chapter 3\u2019s hook.',
  ],
  prerequisites: ['md-tresca-von-mises-priced'],
  sources: ['eng-md-ch2-shigley-ch6', 'eng-md-ch2-notch-web', 'eng-md-ch2-theories-web', 'gate-2026-me-syllabus'],
  blocks: [
    /* ==================== section 1: the doorway law ==================== */
    { kind: 'heading', text: 'The doorway law, priced properly' },
    { kind: 'para', text: 'Chapter 1 ended with a warning: the tie bar\u2019s cotter hole nearly killed its margin — the audit at the hole read 1.111111 where the plain bar read 2.094395. This lesson is that warning\u2019s full arithmetic. The doorway law says stress crowds at geometric discontinuities the way people crowd at a narrow door; the CROWDING NUMBER is the stress concentration factor Kt, and it depends on the doorway\u2019s SHAPE alone — not on the material, not on the strength. Same hole in steel or in cast iron: same 3.' },
    { kind: 'para', text: 'The anchor number is old and exact. Kirsch solved the elastic field of a small circular hole in a wide plate under pull in 1898, and the answer is beautiful in its simplicity: at the hole\u2019s edge, on the transverse diameter, the stress is exactly three times the nominal — Kt = 3 EXACT. A hole that removes material makes the remaining material work three times harder at one precise spot. The field decays quickly with distance, which is why two holes placed far apart each cost their own 3 and do not gang up; place them close and they interact — spacing is a design tool.' },
    { kind: 'callout', tone: 'definition', title: 'The stress concentration factor', text: 'The stress concentration factor Kt is said to be the ratio of the highest local stress at a geometric discontinuity to the nominal stress computed on the reference section: sigma_max = Kt · sigma_nominal. Kt is said to be a property of GEOMETRY alone. In five-year-old words: the doorway law — the shape of the gap decides how hard the crowd squeezes through it, and the crowd\u2019s mood (the material) does not change the squeezing.' },
    { kind: 'terms', items: [
      { term: 'Stress concentration factor Kt', def: 'The geometry-only multiplier sigma_max = Kt · sigma_nominal at a discontinuity. In five-year-old words: how many people squeeze through a doorway meant for one.' },
      { term: 'Kirsch solution (1898)', def: 'The exact elastic field of a small circular hole in a wide plate: Kt = 3 at the edge. In five-year-old words: the first careful measurement of the doorway crowd.' },
      { term: 'Finite-width correction', def: 'The easing of Kt as the hole\u2019s diameter grows relative to the plate width — our fit reads 2.506464 at d/D = 0.2 and 2.155875 at 0.5. In five-year-old words: when the door takes most of the wall, the crowd spreads its pushing.' },
      { term: 'Elliptical law', def: 'Kt = 1 + 2a/b for an elliptical hole, a across the load: 5 / 3 / 2 for a/b = 2 / 1 / 0.5. In five-year-old words: a door stretched sideways traps more crowd; a door stretched along the walking direction lets them through.' },
      { term: 'Slit limit', def: 'As the ellipse\u2019s along-load half-width b shrinks toward zero, Kt climbs without bound — the crack arithmetic. In five-year-old words: a zero-width door is an infinite crowd — why cracks are deadly.' },
      { term: 'Notch sensitivity q', def: 'The fraction of the theoretical excess a material actually feels: q = (Kf − 1)/(Kt − 1), between 0 and 1. In five-year-old words: how much of the doorway crowd the material truly notices.' },
      { term: 'Fatigue factor Kf', def: 'The effective factor Kf = 1 + q·(Kt − 1) that the material behaves as if it had. In five-year-old words: the crowd after the material\u2019s own deafness is accounted for.' },
      { term: 'Redistribution', def: 'The ductile mercy: local yield at the notch sheds load to neighbours, so static design may often price the gross section. In five-year-old words: the crowd\u2019s front row sits down and the rest flow around.' },
    ] },
    { kind: 'para', text: 'Why is the factor a GEOMETRY property? Because the crowding happens in the elastic field itself: the load’s flow lines must bend around the hole, and bent lines pack tighter, exactly as water speeds up around a rock in a stream. The stream’s speed-up does not care whether the water is hot or cold — the rock’s shape sets it. That is why the same drawing’s hole costs 3 in steel, in aluminum, in titanium: the field is solved by the shape and the load, long before any material property enters. The material’s vote comes later, through a different door (the q bridge of the fourth section).' },
    { kind: 'para', text: 'The flow-line picture also earns its keep as an inspection eye. Lines packed tight at a corner: expect a high factor there. Lines flowing smoothly: the geometry is kind. A designer who sketches load lines loosely — the way plumbers sketch water — can rank candidate layouts before any chart is opened: the sketch will not give the exact 3, but it will tell which of two holes is kinder, and that ranking is usually the whole design decision. The charts then price the winner precisely.' },
    { kind: 'figure', caption: 'The Kirsch field: the flow lines crowding around the tie\u2019s 8 mm hole, the gross 75 EXACT lifting to the peak 225 EXACT, and the 1.111111 margin stamped', svg: mdIF1() },

    /* ==================== section 2: the finite width ==================== */
    { kind: 'heading', text: 'The finite-width easing' },
    { kind: 'para', text: 'Kirsch\u2019s 3 belongs to an INFINITE plate — a fiction no workshop sells. In a real plate of width D the hole\u2019s d/D ratio moves the number: the chart fit our register carries, Kt = 3.000 − 3.140·q + 3.667·q² − 1.527·q³ with q = d/D, reads 2.506464 at q = 0.2 and 2.155875 at q = 0.5. The crowd calms as the hole fills the plate — the flow lines have less room to bunch, so the peak RELATIVE to the net section eases. The easing never reaches 2 on the net section, and the wide-plate limit 3.000 anchors the curve at q = 0.' },
    { kind: 'para', text: 'Read the trend as design advice rather than trivia: a hole in a narrow web is proportionally kinder than the same hole in a wide flange, so the honest check always asks what fraction of the width the hole occupies. The engine pinned both computed points (and the arithmetic is walked in the exercises): 3.000 − 0.628 + 0.146680 − 0.012216 = 2.506464, and 3.000 − 1.570 + 0.916750 − 0.190875 = 2.155875. Two points, one fit, honest margins at both.' },
    { kind: 'para', text: 'A practical corollary of the field’s fast decay: distance is mercy. Two holes far apart each cost their own 3 and never conspire; two holes close together interact, and the shared zone can push the combined factor ABOVE either alone. The rule of thumb the profession walks by: give a hole roughly its own diameter of clear material before the next feature, and the charts apply cleanly. Clusters — a pin hole beside a keyway beside a shoulder — are exactly where the honest designer stops trusting single-feature charts and starts measuring or modelling.' },
    { kind: 'example', title: 'Illustration 4 — the spacing habit, applied', steps: [
      'A web needs two 8 mm holes across its 80 mm width.',
      'Now, spaced 40 mm apart, each hole sees the other across 5 diameters of clear steel — the interaction is negligible; each reads near its own finite-width factor.',
      'So, spaced 12 mm apart, the fields overlap: the shared zone between them carries the crowding of both — the chart’s single-hole number is no longer honest.',
      'Hence the habit: roughly one diameter of separation per feature, or a measured/modelled price for the cluster.',
      '∴ Spacing is a design lever: mercy costs millimeters of layout, not grams of steel.',
    ], answer: 'Wide spacing keeps each hole’s chart price honest (near its own factor); tight spacing makes the fields conspire — give features room or model the cluster.' },
    { kind: 'figure', caption: 'The finite-width curve: the 3.000 wide-plate anchor easing through 2.506464 at d/D = 0.2 to 2.155875 at d/D = 0.5 — declared schematic, two computed points pinned', svg: mdIF2() },
    { kind: 'example', title: 'Illustration 1 — the fit, walked at both points', steps: [
      'The fit: Kt = 3.000 − 3.140·q + 3.667·q² − 1.527·q³, with q = d/D.',
      'Now, at q = 0.2: 3.000 − 0.628 + 0.146680 − 0.012216 = 2.506464.',
      'So, at q = 0.5: 3.000 − 1.570 + 0.916750 − 0.190875 = 2.155875.',
      'Hence the trend: the peak eases by ~16% from the wide-plate law as the hole doubles its share of the width.',
      '\u2234 Two computed points pin the curve: 2.506464 and 2.155875 — the doorway calms as it fills the wall.',
    ], answer: 'Kt = 2.506464 at d/D = 0.2 and 2.155875 at d/D = 0.5, from our chart fit — the finite-width easing quantified.' },

    /* ==================== section 3: shape and slit ==================== */
    { kind: 'heading', text: 'Shape the hole, price the mercy' },
    { kind: 'para', text: 'The circular hole is only one doorway. The elliptical law Kt = 1 + 2a/b — a across the load, b along it — prices every stretched shape: an ellipse twice as wide as tall across the load reads 1 + 4 = 5 EXACT; the circle is the 3 case; an ellipse stretched ALONG the load reads 1 + 1 = 2 EXACT. The design verb is right there: orient the opening. An elongated inspection slot laid along the load direction is measurably kinder than a round one of the same area — geometry is the cheapest material the designer buys.' },
    { kind: 'para', text: 'And the law\u2019s dark edge is the slit limit. Let b shrink toward zero — an ellipse becoming a crack — and 1 + 2a/b climbs without bound: the crowd through a zero-width door is infinite. That is the mathematical reason cracks are catastrophic and radii are mercy: a fillet replaces a corner (a near-slit) with a curve, trading an unbounded factor for a small finite one. Every generous fillet radius on a drawing is this law applied by hand, centuries before the law was written.' },
    { kind: 'para', text: 'The orientation lever deserves its own sentence of practice, because it costs nothing. Any opening that MUST be elongated — an inspection slot, a lubrication groove outlet — should be laid ALONG the load’s direction when the drawing has the freedom: the elliptical law reads 2 along the load against 5 across it, a 150% tax difference for the same opening area. And where the orientation is fixed by function, the edges get radiused to push toward the gentle end of the family. The law is honest about the extremes and merciful in between — the designer chooses where on the curve to sit.' },
    { kind: 'figure', caption: 'The elliptical family: 5 / 3 / 2 EXACT across the load, at the circle, along the load — and the slit warning stamped beneath', svg: mdIF3() },

    /* ==================== section 4: who feels it ==================== */
    { kind: 'heading', text: 'Notch sensitivity — who feels the doorway' },
    { kind: 'para', text: 'Here is the lesson\u2019s twist: the material DOES get a vote after all — not on Kt (geometry fixes that), but on how much of it the part BEHAVES as if it felt. The bridge is the notch sensitivity q = (Kf − 1)/(Kt − 1), a number between 0 and 1, and the effective factor is Kf = 1 + q·(Kt − 1). Our registers: ductile steel at q = 0.9 reads Kf = 1 + 0.9 × 2 = 2.8 EXACT at Kt = 3 — it feels 90% of the doorway. Gray cast iron at q = 0.2 reads 1.4 EXACT — it barely notices, because its internal graphite flakes are already sharper stress-raisers than any machined notch; the doorway adds almost nothing the house did not already contain.' },
    { kind: 'para', text: 'The safe-side rule completes the bridge: when q is unknown, use Kf = Kt — assume the crowd is felt in full. The rule costs margin, never safety. And the honest scope note: Kf\u2019s home turf is FATIGUE (chapter 3\u2019s whole landscape); in static service the ductile camp\u2019s redistribution (the next section) usually makes the question moot for steel. But the bridge belongs here because it is the honest answer to \u201cdoes the material matter?\u201d — geometry fixes the crowd, the material decides how much of it is felt.' },
    { kind: 'para', text: 'Why does ductile steel feel 90% of the doorway in FATIGUE but forgive it in static? The mechanisms differ. In static service the yield ring physically redistributes: the overloaded edge flows, its stress stops climbing, and the neighbours take the slack — the peak is capped near the yield, and the part carries on at gross levels. Under a MILLION small cycles there is no single big overload to trigger that flow — each cycle nudges the edge a little, and the accumulated damage climbs exactly where the elastic field says the crowd is thickest. The doorway’s bill comes due in fatigue because the mercy needs a big shove to activate.' },
    { kind: 'para', text: 'Gray iron’s deafness has its own beautiful mechanism: the graphite flakes inside the material are themselves sharp internal notches — thousands of them, random and worse than anything a machinist cuts. The external doorway adds a crowd to a hall already full of them, so the RELATIVE effect of the new hole is small (q ≈ 0.2). The same logic makes the safe-side rule honest for NEW materials: until the alloy’s internal census is known, assume it feels everything (Kf = Kt). Deafness is earned by demonstrated internal mercy, never assumed.' },
    { kind: 'figure', caption: 'The notch-sensitivity panel: steel 0.9 -> 2.8 EXACT against iron 0.2 -> 1.4 EXACT, the Kt = 5 pair 4.6 / 1.8 named, the safe-side rule stamped', svg: mdIF4() },
    { kind: 'example', title: 'Illustration 2 — the Kt = 5 pair, walked', steps: [
      'The sharper doorway: an elliptical hole across the load, Kt = 5 EXACT.',
      'Now, the ductile steel (q = 0.9): Kf = 1 + 0.9 × (5 − 1) = 4.6 EXACT.',
      'So, the gray iron (q = 0.2): Kf = 1 + 0.2 × 4 = 1.8 EXACT.',
      'Hence the spread: the sharper doorway widens the FEEL gap — 4.6 against 1.8, where the mild doorway read 2.8 against 1.4.',
      '\u2234 Sharper geometry punishes sensitive materials faster — the q-bridge prices exactly how much faster.',
    ], answer: 'At Kt = 5: steel 4.6 EXACT, iron 1.8 EXACT — the sensitivity gap widens with the doorway\u2019s sharpness.' },

    /* ==================== section 5: the mercy ==================== */
    { kind: 'heading', text: 'The mercy — and its honest limits' },
    { kind: 'para', text: 'Now the design law of the whole chapter, and it is the most comforting fact in stress concentration. A DUCTILE part at a notch does not read the elastic peak and fail: the metal at the edge yields first — a tiny ring of plastic material — and that ring sheds load to its neighbours, spreading the pile-up instead of holding it. The part carries on at its gross-section level. The consequence is startling and true: in STATIC service, ductile steel parts may often price the GROSS section and ignore Kt entirely — the doorway exists, but the crowd sits down before it crushes anyone.' },
    { kind: 'para', text: 'The limits are what make the law honest. A BRITTLE part has no yield ring — nothing reroutes, the crack line runs straight through the pile-up — so gray iron must price Kt (or its own Kf) in full, always. And FATIGUE feels the notch in every metal, ductile included: the yield ring protects against one overload, not against a million small ones — chapter 3\u2019s opening argument. The law, stated with all three clauses: ductile-static may forgive; brittle-static may not; fatigue never does. Any use of \u201cignore the hole\u201d outside the first clause is not conservatism, it is a mistake.' },
    { kind: 'para', text: 'The mercy’s arithmetic is worth one honest walk, because “ignore the hole” sounds like negligence until the mechanism is priced. Consider the tie at 24 kN: the elastic edge demands 225 where the gross carries 75 — and 225 sits BELOW the 250 yield. The tie runs ELASTIC at the hole even at rated load, and the mercy never fires. It is the backup for the day an overload pushes the edge past 250: the ring yields, the load reroutes, and the part holds at a level the gross section can carry. That is the mechanism — not ignorance, but a designed-in second line of defense, stationed behind the first by the material’s own temperament.' },
    { kind: 'figure', caption: 'The mercy and the raw deal: the ductile plate\u2019s yield ring rerouting load beside the brittle plate\u2019s crack line — and the fatigue clause underneath every metal', svg: mdIF5() },
    { kind: 'callout', tone: 'theorem', title: 'The design law, all three clauses', text: 'The stress-concentration design law is said to be: in static service a DUCTILE part may often price the gross section because local yield redistributes the pile-up; a BRITTLE part must price Kt or Kf in full because nothing redistributes; under FATIGUE loading every metal must price the notch (via Kf) regardless of ductility. In five-year-old words: the plasticine kid can let the crowd shove and recover; the biscuit cannot; and the wind (a million small gusts) eventually gets everyone.' },

    /* ==================== section 6: the tie, re-priced ==================== */
    { kind: 'heading', text: 'The tie re-priced — one margin, three theories' },
    { kind: 'para', text: 'Carry chapter 1\u2019s tie back to the table and finish its story. The 40 × 8 flat tie with its 8 mm hole: gross area 320 mm², gross stress 24000/320 = 75 MPa EXACT, Kirsch peak 3 × 75 = 225 MPa EXACT, margin at the hole 250/225 = 1.111111 — carried, never re-derived. The NEW question is 2.2\u2019s: does it matter which THEORY reads the edge? The answer is no, and the reason is the edge\u2019s SHAPE of state: at the hole\u2019s transverse edge the local state is essentially UNIAXIAL — one live tension — and under uniaxial every theory scales identically (Rankine = Mises = the applied stress; Tresca reads half with a half ceiling). Three lenses, one verdict: 1.111111.' },
    { kind: 'para', text: 'That agreement is 2.2\u2019s table turned inside out: the theories diverge only in COMBINED states, and the hole\u2019s edge is not combined. The divergence returns the moment a hole sits in a bent-and-twisted shaft — there the local state at the notch is genuinely mixed, and the lens choice matters again. The lesson\u2019s honest scope: at uniaxial edges all doors lead to the same margin; at combined edges, bring the camp\u2019s lens. The tie\u2019s two receipts — 2.094395 on the plain bar, 1.111111 at the hole — now sit side by side, each honest, each explaining the other.' },
    { kind: 'example', title: 'Illustration 6 — the mercy’s second line, walked', steps: [
      'The tie’s edge under rated load: 225 MPa — elastic, below the 250 yield; the mercy never fires.',
      'Now, an overload day: the pull climbs 20% and the edge demands 270 — past yield.',
      'So, the yield ring fires: the edge flows at ~250, sheds the extra 20 to its neighbours, and the gross section still carries the day.',
      'Hence the part survives the overload with a small permanent stretch at the hole — visible, inspectable, honest.',
      '∴ The mercy is not permission to ignore geometry; it is the second line of defense that ductility stations behind the first.',
    ], answer: 'Rated load runs elastic at 225; a 20% overload fires the yield ring at the edge, reroutes load, and the part survives visibly — the second line of defense.' },
    { kind: 'figure', caption: 'The tie re-pricing panel: the two audits side by side — 2.094395 on the plain bar, 1.111111 at the hole — with the all-theories-agree note stamped', svg: mdIF6() },
    { kind: 'example', title: 'Illustration 3 — the 50 × 8 answer, re-read through the chapter', steps: [
      'The upsize: 50 × 8 — gross area 400 mm², gross stress 24000 ÷ 400 = 60 MPa EXACT.',
      'Now, the Kirsch lift: 3 × 60 = 180 MPa EXACT; the margin 250 ÷ 180 = 1.388889 (= 25/18).',
      'So, the ductile reading: in static service the steel would redistribute anyway — the upsize is bought mostly for the fatigue clause.',
      'Hence the honest engineering: the wider tie buys future-proofing (ch.3\u2019s million cycles) AND a static margin that all three theories agree on.',
      '\u2234 Receipt: 60 -> 180 EXACT -> 1.388889 — the mercy priced, the fatigue clause pre-paid.',
    ], answer: 'The 50 × 8 tie reads gross 60 EXACT, peak 180 EXACT, n_eff = 1.388889 — bought for the fatigue clause as much as for the static margin.',
    figures: [{ caption: 'the upsize walk re-read: the two ties, the two margins, and the clause that really bought the steel', svg: mdIS1() }] },

    { kind: 'para', text: 'The chapter closes on a bigger honest arc than one lesson. 2.1 gave the temperaments; 2.2 gave the lenses that price whole states; 2.3 gave the geometry tax and its clause-bounded mercy — and together they complete the STATIC ladder: from material census, through stress states, to the drawing’s every corner. What the ladder has not yet met is TIME: loads that repeat. A crane hook lifted a million times, a shaft rotated a billion cycles, a spring breathed forever — under repetition the doorway’s bill comes due in EVERY metal, the mercy does not fire, and a new diagram (the S-N curve) becomes the honest judge. Chapter 3 begins exactly there, with the endurance limit and the modifying factors that decide what repetition costs.' },
    { kind: 'para', text: 'And the register habit carries forward unchanged: every number in this lesson was engine-pinned before its prose existed — the 3.000 anchor, the two fit points, the four Kf readings, the tie’s carried receipts. The charts and fits we used are OUR declarations of real published curves, checked at the points we priced, never a borrowed table copied blind. That is the lane’s standing law: structure may be learned from the books; numbers must be earned from the engine. The reader who carries that habit forward owns every verdict they file.' },
    { kind: 'para', text: 'One more daily-craft note before the quiz: the charts are read, not memorized. Kt values live in handbooks as families of curves — one family per feature (holes, shoulders, grooves, keyways) and one curve per geometry ratio — and the honest practice is to quote the chart with its OWN anchor: “the shoulder-fillet chart at r/d = 0.15 reads about 1.9” carries its provenance in the sentence. What this lesson priced is the ANCHOR of the whole family (Kirsch’s 3) and the two correction habits (finite width, sensitivity) — enough to read any chart in the book critically rather than copy it blindly. A chart read critically is a tool; a chart copied blindly is a liability.' },
    { kind: 'para', text: 'And a last word on where the factors LIVE in a drawing office. The tie’s 1.111111 belongs on the drawing’s audit block; the chart fits belong in the design file beside the calculation that used them; the three-clause law belongs in the design-review checklist — because the mercy’s clauses are exactly what a reviewer checks when a junior prices a brittle part off its gross section. Knowledge that stays in the designer’s head retires with the designer; knowledge that lands on the checklist survives the office. Chapter 1’s codes law, applied to this chapter’s own craft.' },
    { kind: 'example', title: 'Illustration 7 — the reviewer’s checklist, walked on a new part', steps: [
      'A junior files a gray-iron bracket priced at its gross section: n = 2.5 with a Kt = 3 slot present.',
      'Now, checklist clause two fires: brittle-static must price the notch — the real edge demand is 3 × the gross.',
      'So, the true margin: the gross stress × 3 against S_ut — if that reads below the brittle factor’s budget, the drawing goes back.',
      'Hence the fix is drawn, not argued: a radius on the slot ends (toward the elliptical law) or a thicker section at the slot.',
      '∴ The checklist catches in review what the mercy would have caught in service — clause two exists because the mercy does not.',
    ], answer: 'The reviewer applies clause two: the brittle bracket must price the notch; the true margin is the gross × 3 against S_ut, and the fix is geometric.' },
    { kind: 'para', text: 'The same checklist walks the ductile case politely. A steel plate with a hole priced at gross: clause one checks the material (ductile?), the loading family (static?), and the edge’s state (below yield at rated load?) — three yes answers and the gross pricing stands. Change one answer — brittle material, cyclic service, or an edge already past yield at rated load — and the pricing changes with it. The clauses are short because the questions are short: what material, what loading, what does the edge actually see? Three honest questions, asked every time.' },
    /* ==================== section 7: the quiz ==================== */
    { kind: 'heading', text: 'Check yourself' },
    { kind: 'quiz', title: 'Check yourself — seat 2.3', items: [
      { q: 'As the hole\u2019s d/D ratio grows in a finite plate, the stress concentration factor...',
        options: ['eases downward, toward about 2 on the net section', 'grows without bound', 'stays exactly 3', 'drops to 1', 'first falls, then rises past 3'],
        answer: 0,
        explain: 'The finite-width easing is real: our fit reads 2.506464 at d/D = 0.2 and 2.155875 at d/D = 0.5 — the crowd calms as the hole fills the plate, never reaching 1, anchored at 3.000 by the wide-plate limit.' },
      { q: 'Ductile steel with q = 0.9 behaves at a Kt = 3 doorway as if it carried which effective factor?',
        options: ['Kf = 3.9', 'Kf = 2.0', 'Kf = 1.9', 'Kf = 2.7', 'Kf = 2.8 EXACT'],
        answer: 4,
        explain: 'Kf = 1 + q·(Kt − 1) = 1 + 0.9 × 2 = 2.8 EXACT — the steel feels 90% of the theoretical crowd. The gray-iron comparison (q = 0.2 -> 1.4 EXACT) is the same bridge with a mostly-deaf material.' },
      { q: 'Which material may often IGNORE Kt and price the gross section in STATIC design?',
        options: ['gray cast iron', 'any brittle ceramic', 'ductile steel', 'all materials equally', 'none — Kt always governs'],
        answer: 2,
        explain: 'Ductile steel\u2019s local yield ring redistributes the pile-up — the static mercy. Gray iron (no redistribution) and every material under fatigue loading must price the notch; the law has three clauses and only the first grants the forgiveness.' },
      { q: 'Which hole orientation RELIEVES the concentration for the same opening?',
        options: ['stretched across the load (a/b = 2)', 'stretched ALONG the load (a/b = 0.5)', 'a square opening', 'a larger circular hole', 'orientation does not matter'],
        answer: 1,
        explain: 'The elliptical law Kt = 1 + 2a/b with a across the load: stretching ALONG the load gives 1 + 2(0.5) = 2 EXACT — kinder than the circle\u2019s 3. Stretching across worsens to 5; orientation is a free design lever.' },
      { q: 'The chapter-1 tie\u2019s margin at its cotter hole reads what, and do the three theories disagree there?',
        options: ['2.094395, with a 15.470054% split', '1.111111, and the theories agree (the edge is locally uniaxial)', '1.388889, with Tresca reading half', '3.000 EXACT, no split possible', '1.111111, with a full theory spread'],
        answer: 1,
        explain: 'The hole-edge state is essentially uniaxial (one live tension), and under uniaxial all three theories scale identically — Rankine, Tresca and Mises all read 250 ÷ 225 = 1.111111. The famous 15.470054% split belongs to COMBINED states like 2.2\u2019s State B, not to this edge.' },
    ] },

    /* ==================== section 8: the exercises ==================== */
    { kind: 'exercises', title: 'Practice — seat 2.3', sets: [
      { level: 'L1', questions: [
        { q: 'A plate carries a nominal 40 MPa at a Kt = 3 hole. Price the peak and the margin on the register steel.',
          solution: [
            'Sol. The multiplier: sigma_max = Kt \u00b7 sigma_nominal = 3 \u00d7 40 = 120 MPa.',
            'Now, the margin: n = 250 \u00f7 120 = 2.083333.',
            'So, the honest note: the gross margin read 250 \u00f7 40 = 6.25 \u2014 the hole spent more than half of it.',
            'Hence the doorway\u2019s bill: the same plate, one hole, margin 6.25 -> 2.083333.',
            '\u2234 sigma_peak = 120 MPa, n = 2.083333 \u2014 the doorway priced.',
          ], answer: 'sigma_peak = 120 MPa; n = 2.083333 (the gross margin was 6.25).' },
        { q: 'Restate the definition in one sentence, then name the year and the value of the circular-hole register.',
          solution: [
            'Sol. The definition: Kt is the ratio of the highest local stress at a discontinuity to the nominal stress \u2014 geometry alone decides it.',
            'Now, the register: Kirsch, 1898, the small circular hole in a wide plate.',
            'So, the value: Kt = 3 EXACT at the transverse edge.',
            'Hence the scope: material, strength, load level \u2014 none of them move the 3; only the doorway\u2019s shape does.',
            '\u2234 Kt, geometry alone; Kirsch 1898; the circle reads 3 EXACT.',
          ], answer: 'Kt = sigma_max/sigma_nominal is geometry alone; Kirsch (1898) fixed the circular hole at 3 EXACT.' },
        { q: 'A tie carries 24 kN over a 50 × 8 section. Price the gross stress and the Kirsch peak with its 8 mm hole.',
          solution: [
            'Sol. Gross area: 50 \u00d7 8 = 400 mm\u00b2; gross stress = 24000 \u00f7 400 = 60 MPa EXACT.',
            'Now, the lift: 3 \u00d7 60 = 180 MPa EXACT at the edge.',
            'So, the margin: 250 \u00f7 180 = 1.388889 (= 25/18).',
            'Hence the two-audit picture: the plain 50 \u00d7 8 bar would audit at 250 \u00f7 60 = 4.166667 \u2014 the hole spent most of that too.',
            '\u2234 Gross 60 EXACT, peak 180 EXACT, n_eff = 1.388889.',
          ], answer: 'Gross 60 MPa EXACT; peak 180 MPa EXACT; n_eff = 1.388889.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Walk the finite-width fit at d/D = 0.2 and d/D = 0.5 and state the easing.',
          solution: [
            'Sol. The fit: Kt = 3.000 \u2212 3.140q + 3.667q\u00b2 \u2212 1.527q\u00b3.',
            'Now, q = 0.2: 3.000 \u2212 0.628 + 0.146680 \u2212 0.012216 = 2.506464.',
            'So, q = 0.5: 3.000 \u2212 1.570 + 0.916750 \u2212 0.190875 = 2.155875.',
            'Hence the easing: about 16% down from the wide-plate law as the hole\u2019s share doubles \u2014 and never below 2 on the net section.',
            '\u2234 2.506464 and 2.155875 \u2014 the doorway calms as it fills the wall.',
          ], answer: '2.506464 at d/D = 0.2; 2.155875 at d/D = 0.5 \u2014 the finite-width easing quantified.',
          figures: [{ caption: 'the fit checked at two points: the arithmetic laid out, the 3.000 anchor named', svg: mdIS2() }] },
        { q: 'Price the elliptical family: Kt for a/b = 2, 1, 0.5 \u2014 and state the slit warning.',
          solution: [
            'Sol. The law: Kt = 1 + 2a/b, a across the load.',
            'Now, a/b = 2: 1 + 4 = 5 EXACT \u2014 the doorway stretched across the crowd.',
            'So, a/b = 1: 1 + 2 = 3 EXACT \u2014 Kirsch\u2019s circle. a/b = 0.5: 1 + 1 = 2 EXACT \u2014 the doorway stretched along the walk.',
            'Hence the warning: b -> 0 sends 2a/b up without bound \u2014 the crack arithmetic.',
            '\u2234 5 / 3 / 2 EXACT, and the slit limit is why fillets exist.',
          ], answer: 'Kt = 5, 3, 2 EXACT for a/b = 2, 1, 0.5; the slit limit sends the factor up without bound as b -> 0.' },
        { q: 'Walk Kf at Kt = 5 for both registers and name the safe-side rule.',
          solution: [
            'Sol. The bridge: Kf = 1 + q(Kt \u2212 1).',
            'Now, ductile steel q = 0.9: Kf = 1 + 0.9 \u00d7 4 = 4.6 EXACT.',
            'So, gray iron q = 0.2: Kf = 1 + 0.2 \u00d7 4 = 1.8 EXACT.',
            'Hence the rule: when q is unknown, use Kf = Kt = 5 \u2014 assume the crowd is felt fully; the rule costs margin, never safety.',
            '\u2234 4.6 / 1.8 EXACT, and the unknown-q habit is Kf = Kt.',
          ], answer: 'At Kt = 5: steel 4.6 EXACT, iron 1.8 EXACT; unknown q -> use Kf = Kt.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Re-price the chapter-1 tie at its hole and show all three theories read the same margin.',
          solution: [
            'Sol. The carries: gross 24000 \u00f7 320 = 75 MPa EXACT; peak 3 \u00d7 75 = 225 MPa EXACT.',
            'Now, the margin: 250 \u00f7 225 = 1.111111 (= 10/9).',
            'So, the state at the edge is locally UNIAXIAL \u2014 one live tension \u2014 and under uniaxial every theory scales identically.',
            'Hence Rankine = Mises = 1.111111 and Tresca = (225/2)/(250/2) = 1.111111: three lenses, one verdict.',
            '\u2234 The tie\u2019s hole audits at 1.111111 under ALL THREE theories \u2014 the split waits for combined states.',
          ], answer: 'Gross 75 EXACT, peak 225 EXACT, n_eff = 1.111111 under all three theories \u2014 the edge is locally uniaxial.',
          figures: [{ caption: 'the two audits side by side: the plain bar\u2019s 2.094395 and the hole\u2019s 1.111111, one part, two receipts', svg: mdIS1() }] },
        { q: 'Essay: the redistribution mercy \u2014 what it is, why it works, where it stops.',
          solution: [
            'Sol. What: a ductile part at a notch local-yields in a small ring and sheds load to neighbours.',
            'Now, why: yielding is flow \u2014 the overloaded edge stops carrying extra while the neighbours pick it up.',
            'So, the consequence: static design of ductile parts may often price the GROSS section and ignore Kt.',
            'Hence the stops: brittle parts have no yield ring (Kt priced in full), and fatigue feels the notch in every metal.',
            '\u2234 The mercy is real, mechanical, and clause-bounded \u2014 ductile-static yes; brittle-static no; fatigue never.',
          ], answer: 'The yield ring reroutes the pile-up, so ductile-static may price gross; brittle parts and all fatigue service must price the notch.' },
        { q: 'Essay: the 40 \u00d7 8 vs 50 \u00d7 8 decision \u2014 what actually bought the wider tie?',
          solution: [
            'Sol. The static reading: both margins clear (1.111111 and 1.388889) and the ductile mercy applies to both.',
            'Now, the fatigue clause: under a million cycles the notch is felt in every metal \u2014 Kf decides there, not the mercy.',
            'So, the wider tie lowers the gross (75 -> 60 EXACT) AND the peak (225 -> 180 EXACT), pre-paying the fatigue bill.',
            'Hence the honest verdict: the steel was bought for ch.3\u2019s million cycles at least as much as for the static margin.',
            '\u2234 The upsize is a fatigue purchase wearing a static disguise \u2014 the clause ordering matters.',
          ], answer: 'Both static margins were already workable; the wider tie pre-pays the fatigue clause (Kf pricing in ch.3) \u2014 that is what bought the steel.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Essay: the fillet-mercy census \u2014 the geometry habits that keep doorways kind.',
          solution: [
            'Sol. Generous fillet radii at shoulders: the slit limit says corners are near-cracks; a curve trades unbounded for finite.',
            'Now, hole spacing: two holes far apart each cost their own Kt; close holes gang up \u2014 spacing is a design tool.',
            'So, oriented openings: slots laid ALONG the load read Kt = 2 where across-the-load reads 5.',
            'Hence the census: radius, spacing, orientation \u2014 three free levers that geometry alone sets.',
            '\u2234 Geometry is the cheapest material: every one of these levers costs drawing ink, not grams of steel.',
          ], answer: 'Radii (vs the slit limit), generous spacing (vs ganging up), and along-the-load orientations (2 vs 5) \u2014 the three free geometry levers.' },
        { q: 'A new alloy arrives with unknown q. Price the honest factor for a Kt = 3 feature and justify the choice.',
          solution: [
            'Sol. The bridge needs q \u2014 and q is unknown for this alloy.',
            'Now, the safe-side rule: use Kf = Kt = 3 \u2014 assume the doorway is felt in full.',
            'So, the cost of the rule: margin \u2014 the design prices a factor the alloy may never actually feel.',
            'Hence the justification: the rule costs material, never safety \u2014 and a tested q can refund the margin later.',
            '\u2234 Kf = 3 (the full doorway), refunded to 1 + q \u00d7 2 the day the alloy\u2019s q is measured.',
          ], answer: 'Use Kf = Kt = 3 \u2014 the conservative default; a measured q later refunds the excess as margin.' },
        { q: 'Essay: why does the finite-width easing never reach 2?',
          solution: [
            'Sol. The easing reflects the crowd having less room to bunch as the hole fills the plate.',
            'Now, the net section shrinks at the same time \u2014 the nominal stress on the REMAINING material climbs.',
            'So, the peak relative to the NET section stays bounded away from 2 in the tested range \u2014 the fit reads 2.155875 at q = 0.5.',
            'Hence the honest framing: the easing is RELATIVE to the wide-plate law, not an absolute rescue.',
            '\u2234 The crowd calms, but a filled wall still crowds \u2014 the floor of the easing sits near 2.',
          ], answer: 'The easing is relative: the peak over the net-section nominal stays near and above 2 across the tested d/D range.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Essay: state the design law with all three clauses and one engineering example each.',
          solution: [
            'Sol. Clause one, ductile-static: a steel bracket with a drilled hole may price the gross section \u2014 the yield ring forgives.',
            'Now, clause two, brittle-static: a gray-iron lever with the same hole must price Kt or Kf \u2014 nothing reroutes.',
            'So, clause three, fatigue: every metal, every notch \u2014 Kf decides, and chapter 3\u2019s S-N arithmetic consumes it.',
            'Hence the audit habit: before applying \u201cignore the hole\u201d, name the material camp AND the loading family.',
            '\u2234 Three clauses, three examples \u2014 the law is one sentence with two escape hatches, and the escapes have names.',
          ], answer: 'Ductile-static may forgive (the steel bracket); brittle-static cannot (the iron lever); fatigue never does (every metal, via Kf).' },
        { q: 'Essay: the two receipts \u2014 why the tie carries BOTH 2.094395 and 1.111111, and why neither is wrong.',
          solution: [
            'Sol. 2.094395 is the PLAIN bar\u2019s audit: the 16 mm round bar against its gross section.',
            'Now, 1.111111 is the HOLE\u2019s audit: the flat 40 ×8 tie at the Kirsch peak.',
            'So, they price different features of one design \u2014 the drawing carries both, each on its own section.',
            'Hence the honesty: neither number is the part\u2019s \u201creal\u201d margin; each is the margin OF A SECTION, and the drawing names which.',
            '\u2234 A part has as many margins as it has critical sections \u2014 the audit names the section, always.',
          ], answer: 'They audit different sections (plain bar vs the hole\u2019s edge); a part carries one margin per critical section, and the drawing names each.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the seat and the chapter as an examiner: the receipt, the law, and the door to chapter 3.',
          solution: [
            'Sol. The receipt: Kirsch 3; the fit 2.506464 / 2.155875; the ellipse 5/3/2; Kf 2.8/1.4 and 4.6/1.8; the tie 75/225 EXACT -> 1.111111.',
            'Now, the law: ductile-static may forgive; brittle-static cannot; fatigue never does.',
            'So, the chapter\u2019s arc: temperaments (2.1), theories on states (2.2), geometry taxes and mercy (2.3) \u2014 the static ladder complete.',
            'Hence the door: fatigue feels every notch a million times \u2014 the S-N diagram, the endurance limit and Goodman\u2019s line are chapter 3\u2019s ground.',
            '\u2234 The static ladder is climbed; the variable-load world begins next \u2014 and it starts with the doorway\u2019s bill coming due a million times.',
          ], answer: 'The Kt census filed, the three-clause law stated, the static ladder complete \u2014 chapter 3 opens on fatigue, where every notch\u2019s bill comes due a million times.',
        },
      ] },
    ] },
  ],
}



export const chapter2: Chapter = {
  number: 2,
  slug: 'static-loading-and-failure-theories',
  title: 'Static Loading and the Failure Theories',
  summary:
    'Stress states under combined loading; ductile versus brittle failure read from the material census; the maximum-principal-stress, maximum-shear (Tresca) and distortion-energy (von Mises) theories priced on worked stress states; stress concentration factors in design; and the honest choice between theories by material class.',
  status: 'complete',
  lessons: [lessonMd201, lessonMd202, lessonMd203],
  plannedLessons: [],
}
