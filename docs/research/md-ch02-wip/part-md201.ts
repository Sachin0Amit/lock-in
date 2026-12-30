import type { Block, Lesson } from '../../../types'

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

export default lessonMd201
