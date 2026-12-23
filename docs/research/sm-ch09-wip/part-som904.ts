import type { Block, Lesson } from '../../../src/data/library/types'

// seat 9.4 (som904), ENG RUN 33 orchestrator-write STAGED PARTIAL (the
// degraded-gateway ladder: two waves died empty; the orchestrator staged the
// skeleton + figures + core blocks — the next fire's seat ENRICHES the prose
// to the 6,000-word floor). Every number rides pin_check_sm9.py 43/43 GREEN
// at engine truth exactly, SOURCE_LOG eng-sm-ch09-ground, helper family
// somS (c904, f904), STUDY-NEVER-REPRODUCE absolute. THIS LESSON CLOSES THE
// BOOK: its assembly flips the som STATUS to 'complete' (RUN 34 close chain).

// ------------------------------------------------------------------
// helper family somS — palette c904, font f904 (seat 9.4 only)
// ------------------------------------------------------------------
const c904 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f904 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somSSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somSTxt = (x: number, y: number, s: string, size = 13, color = c904.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f904}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somSLine = (x1: number, y1: number, x2: number, y2: number, color = c904.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somSRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somSCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somSDot = (x: number, y: number, color = c904.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somSPoly = (pts: [number, number][], color = c904.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somSArrow = (x1: number, y1: number, x2: number, y2: number, color = c904.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somSLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const somSBadge = (cx: number, cy: number, label: string): string =>
  somSCirc(cx, cy, 11, c904.panel, c904.ink, 1.5) + somSTxt(cx, cy + 3.5, label, 10.5, c904.ink, 'middle', '700')
const somSPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c904.panel}" stroke="${c904.ink}" stroke-width="1.5"/>` + somSTxt(cx, y + size + 4, s, size, c904.ink, 'middle', '700')
}
const somSHalo = (x: number, y: number, s: string, size = 13, color = c904.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f904}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// six body figures somSF1..somSF6 (compact staged decks; enrichable)
// ------------------------------------------------------------------
const somSF1 = (): string => {
  const g: string[] = []
  g.push(somSTxt(350, 20, 'THE ENERGY FAMILY — AXIAL, BENDING, SHEAR, AND THE HONEST SHEAR READ', 11.5, c904.ink))
  g.push(somSRect(60, 44, 190, 120, '#ffffff', c904.sep, 1.2, 6))
  g.push(somSTxt(155, 66, 'AXIAL', 10.5, c904.teal, 'middle', '700'))
  g.push(somSLine(85, 90, 225, 90, c904.sep, 2), somSArrow(100, 76, 100, 90, c904.teal, 2), somSArrow(210, 76, 210, 90, c904.teal, 2))
  g.push(somSTxt(155, 112, 'U = P²L/(2AE)', 10.5, c904.ink))
  g.push(somSTxt(155, 130, '2.4 kJ at σ = 100 MPa', 10.5, c904.teal, 'middle', '700'))
  g.push(somSRect(255, 44, 190, 120, '#ffffff', c904.sep, 1.2, 6))
  g.push(somSTxt(350, 66, 'BENDING', 10.5, c904.amber, 'middle', '700'))
  g.push(somSPoly([[275, 100], [310, 82], [350, 78], [390, 82], [425, 100]], c904.amber, 2))
  g.push(somSTxt(350, 124, 'U = ∫M²/(2EI) dx', 10.5, c904.ink))
  g.push(somSTxt(350, 142, '15 J at P = 6 kN', 10.5, c904.amber, 'middle', '700'))
  g.push(somSRect(450, 44, 190, 120, '#ffffff', c904.sep, 1.2, 6))
  g.push(somSTxt(545, 66, 'SHEAR', 10.5, c904.orange, 'middle', '700'))
  g.push(somSRect(490, 86, 110, 22, c904.panel, c904.orange, 1.5), somSArrow(505, 80, 505, 94, c904.orange, 1.8), somSArrow(585, 80, 585, 94, c904.orange, 1.8))
  g.push(somSTxt(545, 124, 'U_s = f_s∫V²/(2GA) dx', 10.5, c904.ink))
  g.push(somSTxt(545, 142, '0.0468 J = 0.312% of bending', 10.5, c904.orange, 'middle', '700'))
  g.push(somSRect(60, 176, 580, 34, c904.panel, c904.ink, 1.2))
  g.push(somSTxt(350, 198, 'f_s = 6/5 for the rectangle; the shear share is honest AND negligible in slender members', 11, c904.ink))
  g.push(somSTxt(350, 230, 'torsion joins the family by the same law: U_t = T²L/(2GJ) — named, the ch.4 register\u2019s G', 10.5, c904.mid))
  return somSSvg(700, 246, 'The energy family: axial 2.4 kJ, bending 15 J, shear 0.0468 J with the negligible share verdict', g)
}
const somSF2 = (): string => {
  const g: string[] = []
  g.push(somSTxt(350, 20, 'RESILIENCE — THE ENERGY THE ELASTIC SPRING CAN BANK', 12, c904.ink))
  const x0 = 110, y0 = 190, w = 220, h = 120
  g.push(somSLine(x0, y0, x0 + w + 60, y0, c904.ink, 2), somSLine(x0, y0, x0, y0 - h, c904.ink, 2))
  g.push(somSPoly([[x0, y0], [x0 + w * 0.62, y0 - h], [x0 + w * 0.62, y0], [x0, y0]], c904.teal, 2.2))
  g.push(somSPoly([[x0 + w * 0.62, y0 - h], [x0 + w, y0 - h * 0.8], [x0 + w * 1.15, y0 - h * 0.5]], c904.red, 2.2))
  g.push(somSHalo(x0 + w * 0.62, y0 - h - 10, 'σy = 250 MPa', 10.5, c904.red, 'middle'))
  g.push(somSHalo(x0 + w * 0.3, y0 - 34, 'u_r triangle', 10, c904.teal, 'middle', '700'))
  g.push(somSHalo(x0 + w * 0.85, y0 - h * 0.65, 'toughness =', 10, c904.mid, 'start'))
  g.push(somSHalo(x0 + w * 0.85, y0 - h * 0.5, 'the whole diagram', 10, c904.mid, 'start'))
  g.push(somSTxt(330, 180, 'ε', 11, c904.ink, 'middle'))
  g.push(somSPill(220, 226, 'u_r = σy²/(2E) = 0.15625 N/mm² EXACT', 11))
  g.push(somSPill(500, 130, 'yield bank of the WS2 bar:', 10.5))
  g.push(somSPill(500, 158, 'u_r × V = 15 kJ EXACT (V = 9.6e7 mm³)', 11))
  g.push(somSTxt(350, 262, 'the elastic spring\u2019s whole account: fifteen kilojoules before the first permanent deformation', 10.5, c904.mid))
  return somSSvg(700, 280, 'The stress strain diagram with the resilience triangle shaded and the 15 kilojoule yield bank of the bar', g)
}
const somSF3 = (): string => {
  const g: string[] = []
  g.push(somSTxt(350, 20, 'THE IMPACT ANATOMY — A WEIGHT, A HEIGHT, AN AMPLIFIED BAR', 12, c904.ink))
  g.push(somSLine(150, 60, 210, 60, c904.sep, 2), somSTxt(180, 52, 'W = 10 kN at h = 50 mm', 10.5, c904.red, 'middle', '700'))
  g.push(somSArrow(180, 66, 180, 148, c904.red, 2.2))
  g.push(somSTxt(196, 110, 'h', 11, c904.red, 'start', '700'))
  g.push(somSRect(160, 152, 40, 100, c904.panel, c904.ink, 2))
  g.push(somSLine(150, 262, 230, 262, c904.ink, 2.5))
  g.push(somSHalo(232, 200, 'δst = 0.0083333 mm', 10, c904.teal, 'start'))
  g.push(somSHalo(220, 216, 'δmax = 0.9212423 mm', 10, c904.red, 'start'))
  g.push(somSHalo(226, 232, '(×110.5490758)', 10, c904.red, 'start'))
  g.push(somSTxt(180, 284, 'the WS2 bar: A 24,000 mm², L 4 m', 10, c904.mid))
  g.push(somSRect(330, 60, 300, 130, '#ffffff', c904.sep, 1.2, 6))
  g.push(somSTxt(480, 84, 'IF = 1 + √(1 + 2h/δst)', 11.5, c904.ink, 'middle', '700'))
  g.push(somSTxt(480, 108, '2h/δst = 100/0.0083333 = 12,000 EXACT', 10, c904.mid))
  g.push(somSTxt(480, 128, 'IF = 1 + √12,001 = 110.5490758', 11, c904.teal, 'middle', '700'))
  g.push(somSTxt(480, 150, 'σmax = IF·σst = 46.0621149 MPa', 11, c904.red, 'middle', '700'))
  g.push(somSTxt(480, 172, 'σst = 0.4166667 MPa static', 10, c904.mid))
  g.push(somSRect(330, 200, 300, 44, c904.panel, c904.ink, 1.2))
  g.push(somSTxt(480, 220, 'the SAME bar that carried 2.4 kJ gently at 100 MPa', 10, c904.ink))
  g.push(somSTxt(480, 238, 'takes a 46 MPa punch from a 10 kN drop — stiffness decides', 10, c904.mid))
  return somSSvg(700, 296, 'The impact anatomy: weight drop height and the amplified bar with the impact factor 110.55', g)
}
const somSF4 = (): string => {
  const g: string[] = []
  g.push(somSTxt(350, 20, 'THE IF CURVE — WHERE h SITS ON THE AMPLIFICATION LADDER', 12, c904.ink))
  const x0 = 120, y0 = 200, w = 460, h = 110
  g.push(somSLine(x0, y0, x0 + w, y0, c904.ink, 2), somSLine(x0, y0, x0, y0 - h - 16, c904.ink, 2))
  const pts: [number, number][] = []
  for (let k = 0; k <= 200; k += 2) {
    const IFv = 1 + Math.sqrt(1 + k)
    const px = x0 + k / 200 * w
    const py = y0 - Math.min(IFv, 115) / 115 * h
    pts.push([px, py])
  }
  g.push(somSPoly(pts, c904.teal, 2.4))
  g.push(somSTxt(x0 + w / 2, y0 + 20, '2h/δst', 10.5, c904.ink))
  g.push(somSHalo(x0 - 14, y0 - h - 6, 'IF', 11, c904.ink, 'middle'))
  const mk = (k: number, label: string, col: string) => {
    const IFv = 1 + Math.sqrt(1 + k)
    const px = x0 + k / 200 * w, py = y0 - IFv / 115 * h
    g.push(somSDot(px, py, col, 5))
    g.push(somSHalo(px + 8, py - 6, label, 10, col, 'start'))
  }
  mk(0, 'h = 0: IF = 2 EXACT (sudden)', c904.amber)
  mk(120, 'h = 0.5 mm: IF = 12 EXACT', c904.orange)
  {
    const px = x0 + 199 / 200 * w, py = y0 - (1 + Math.sqrt(1 + 199)) / 115 * h
    g.push(somSDot(px, py, c904.red, 5))
    g.push(somSHalo(690, 170, 'h = 50 mm: IF = 110.5490758', 10, c904.red, 'end'))
  }
  g.push(somSTxt(350, 240, 'the square root flattens the cliff: doubling the height never doubles the factor', 10.5, c904.mid))
  g.push(somSTxt(350, 264, 'the two EXACT reads (2 and 12) are the curve\u2019s honest anchors — the engine pins both', 10.5, c904.mid))
  return somSSvg(700, 282, 'The impact factor curve with the three marked reads: sudden 2, quasi-sudden 12 and the 50 mm drop 110.55', g)
}
const somSF5 = (): string => {
  const g: string[] = []
  g.push(somSTxt(350, 20, 'THE ENERGY IDENTITY — THE IMPACT\u2019S OWN CONSERVATION CHECK', 12, c904.ink))
  g.push(somSRect(80, 50, 240, 130, '#ffffff', c904.sep, 1.2, 6))
  g.push(somSTxt(200, 74, 'THE LEFT BOOK', 10.5, c904.teal, 'middle', '700'))
  g.push(somSTxt(200, 98, 'W·(h + δmax)', 11.5, c904.ink, 'middle', '700'))
  g.push(somSTxt(200, 118, 'the potential the weight actually', 10, c904.mid))
  g.push(somSTxt(200, 136, 'spends through the FULL deflection', 10, c904.mid))
  g.push(somSTxt(200, 162, '= 509,212.42298 N·mm', 11, c904.teal, 'middle', '700'))
  g.push(somSRect(380, 50, 240, 130, '#ffffff', c904.sep, 1.2, 6))
  g.push(somSTxt(500, 74, 'THE RIGHT BOOK', 10.5, c904.amber, 'middle', '700'))
  g.push(somSTxt(500, 98, 'σmax²·V/(2E)', 11.5, c904.ink, 'middle', '700'))
  g.push(somSTxt(500, 118, 'the strain energy the bar stores', 10, c904.mid))
  g.push(somSTxt(500, 136, 'at its amplified peak stress', 10, c904.mid))
  g.push(somSTxt(500, 162, '= 509,212.42298 N·mm', 11, c904.amber, 'middle', '700'))
  g.push(somSRect(80, 196, 540, 34, c904.panel, c904.teal, 1.5))
  g.push(somSTxt(350, 218, 'IDENTICAL TO THE LAST DIGIT — the IF ladder and the energy ledger are one story', 11, c904.tealInk, 'middle', '700'))
  g.push(somSTxt(350, 252, 'this is the check every impact computation owes: the two books must balance or the IF is fiction', 10.5, c904.mid))
  return somSSvg(700, 268, 'The energy identity: the potential book and the strain energy book both at 509212.4 N mm', g)
}
const somSF6 = (): string => {
  const g: string[] = []
  g.push(somSTxt(350, 20, 'THE BOOK CLOSES — THE STIFFNESS TENSION AND THE ENERGY MAP', 12, c904.ink))
  g.push(somSRect(70, 44, 270, 110, '#ffffff', c904.sep, 1.2, 6))
  g.push(somSTxt(205, 66, 'THE STIFFNESS TENSION', 10.5, c904.red, 'middle', '700'))
  g.push(somSTxt(205, 88, 'stiffer bar → smaller δst', 10.5, c904.ink))
  g.push(somSTxt(205, 106, '→ bigger IF per drop', 10.5, c904.ink))
  g.push(somSTxt(205, 128, 'but σst smaller — σmax = IF·σst', 10.5, c904.ink))
  g.push(somSTxt(205, 146, 'the honest verdict: flexibility cushions, stiffness amplifies', 9.5, c904.mid))
  g.push(somSRect(360, 44, 270, 110, '#ffffff', c904.sep, 1.2, 6))
  g.push(somSTxt(495, 66, 'THE CHAPTER\u2019S ENERGY MAP', 10.5, c904.teal, 'middle', '700'))
  g.push(somSTxt(495, 88, '9.3: U = ∫M²/2EI — one beam', 10.5, c904.ink))
  g.push(somSTxt(495, 106, '9.4: the member family + impact', 10.5, c904.ink))
  g.push(somSTxt(495, 124, 'one derivative law, one conservation law', 10.5, c904.ink))
  g.push(somSTxt(495, 146, 'and the book\u2019s story closes on energy', 9.5, c904.mid))
  g.push(somSRect(70, 168, 560, 40, c904.panel, c904.teal, 1.5))
  g.push(somSTxt(350, 190, 'STRENGTH OF MATERIALS — COMPLETE: nine chapters, from the first stress element to the falling weight', 11, c904.tealInk, 'middle', '700'))
  g.push(somSTxt(350, 228, 'the shelf\u2019s second book ends where its energy story began: every load is a spring\u2019s account', 10.5, c904.mid))
  return somSSvg(700, 244, 'The book closing deck: the stiffness tension, the chapter energy map and the completion strip', g)
}

// ------------------------------------------------------------------
// lesson export (9.4)
// ------------------------------------------------------------------
export const lessonSom904: Lesson = {
  id: 'som-strain-energy-and-impact-loading',
  number: '9.4',
  title: 'Strain Energy and Impact Loading',
  concepts: ['strain energy', 'axial member energy', 'bending energy', 'shear energy', 'modulus of resilience', 'impact factor', 'sudden loading', 'energy conservation', 'book close'],
  objectives: [
    'Assemble the member energy family — axial P²L/(2AE), bending ∫M²/(2EI), shear f_s∫V²/(2GA) — with the honest 0.312% shear verdict',
    'Bank the elastic spring\u2019s account: u_r = σy²/(2E) = 0.15625 N/mm² and the WS2 bar\u2019s 15 kJ yield bank',
    'Price impact loading end to end: δst, the IF ladder, σmax = 46.0621149 MPa, and the conservation identity that certifies it',
    'Close the book\u2019s energy story — the stiffness tension, the family map, and the nine-chapter arc\u2019s verdict',
  ],
  prerequisites: ['som-castiglianos-theorem'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'heading', text: 'The Member Family\u2019s Energy' },
    { kind: 'para', text: 'Lesson 9.3 opened the energy engine on one beam; this closing lesson runs it across the whole member family. An AXIAL member stores U = P²L/(2AE) — on the carried WS2 bar (A = 24,000 mm², L = 4 m) that is 2.4 kJ at a gentle σ = 100 MPa (P = 2,400 kN). A BENDING member stores U = ∫M²/(2EI) dx — 9.3\u2019s own integral, 15 J on the carried specimen at P = 6 kN. A SHEAR-loaded member stores U_s = f_s·∫V²/(2GA) dx with the rectangle\u2019s shape factor f_s = 6/5 — and on the carried specimen that computes to 4.68e-5 kN·m = 0.0468 J, which is 0.312% of the bending energy. That last number is the honest verdict the figure leads with: shear energy in slender members is real, correct, and negligible — quoted, labeled, and then set aside by its own arithmetic. Figure F1 lays the family out; torsion joins by the same law (U_t = T²L/(2GJ), named with chapter 4\u2019s G register and left unpriced).' },
    { kind: 'para', text: 'Walk the three priced members once and the family’s arithmetic is one page. The AXIAL bar under 2,400 kN at 100 MPa stores U = P²L/(2AE) = 2.4 kJ on the carried WS2 bar — the biggest bank in the family at the book’s standard stress, because the whole cross-section works uniformly. The BENDING beam at the 6 kN service loads stores 15 J — three hundred times less, because only the outer fibres near yield-stress levels do the carrying while the neutral axis idles: bending is a structurally expensive way to store energy, which is why shafts and columns and bars out-store beams of the same volume. The SHEAR term is the honest afterthought: U_s = f_s·∫V²/(2GA) dx with the rectangle’s form factor f_s = 6/5 prices the shear distortion the Euler-Bernoulli theory ignored, and on the carried specimen it reads 0.0468 J — 0.312% of the bending energy, negligible in a slender beam and said so honestly. The percentages are the design sentence: in slender members the bending term IS the story (99.69% here), and the shear term joins only when spans shorten and sections deepen. Every family number is engine-pinned — 2.4 kJ, 15 J, 0.0468 J, 0.312% — and the exercises ride them all, because the impact ladder that closes the lesson needs the family’s arithmetic at exact precision to certify its energy books.' },
    { kind: 'para', text: 'The family shares one architecture worth naming before any impact arrives: every member energy is a QUADRATIC in its load, divided by twice the member\u2019s stiffness currency (AE, EI, GA). That shape is what makes Castigliano\u2019s derivative a deflection (the quadratic differentiates to linear) and what makes the impact ladder of the second half of this lesson a clean energy balance. The member is a spring; the energy is the spring\u2019s account; everything in this lesson is reading that account under two very different deposit schedules — the gentle static load and the falling weight.' },
    { kind: 'para', text: 'Torsion completes the family with the ch.4 register, and the shared architecture is worth naming before the impact arrives. A circular shaft under torque T stores U_t = T²L/(2GJ) — J the polar second moment the torsion chapter priced (πd⁴/32 for a solid shaft), G = 76,923.0769 MPa the shear modulus the elastic-constants chapter derived from E and ν (200,000/(2 × 1.3) = 76,923.0769, the carried number to its last decimal). The family’s ONE architecture: every member energy is a QUADRATIC in its load divided by TWICE the member’s stiffness — axial P²/2(AE/L), torsion T²/2(GJ/L), bending the integral M²/2(EI) because the beam’s stiffness is distributed along its span. The architecture hands the whole family its derivative rule (Castigliano’s, last lesson), its scaling law (energy quadratic, displacement linear), and its work identity (U = ½ × load × displacement) — one sentence each, no new machinery. It also hands the impact lesson its engine: a dropped weight trades its potential energy INTO that quadratic bank, and the peak force and stress are read off the parabola where the energy lands. The book’s last technical chapter is thus the family’s payoff chapter: nine chapters of registers and stiffnesses become one quadratic sentence, and the sentence prices the crash.' },
    { kind: 'figure', caption: 'Figure F1 — The energy family: axial 2.4 kJ, bending 15 J, shear 0.0468 J = 0.312% — the honest negligible verdict, and torsion named', svg: somSF1() },
    { kind: 'para', text: 'The form factor deserves its honesty paragraph, because f_s = 6/5 is not a decoration — it is the Timoshenko correction the slender-beam theory owed. The Euler-Bernoulli beam bends without shear distortion; real sections ALSO shear, the cross-sections tilting into S-curves the elementary theory forbids, and the energy of that distortion is priced by f_s·∫V²/(2GA) with the factor depending on the section’s shape: 6/5 for the solid rectangle (the carried WS2), higher for flanged sections, approaching 1 for thin-tube webs. On the six-metre specimen the correction is 0.312% — genuine but negligible, and the lesson says so in those words rather than quietly dropping it. The honesty matters at the boundaries: a DEEP beam (span comparable to depth) drives the shear share up through the V² term and the short lever arm of bending, and at some geometry the 0.312% becomes 30% — the theory’s own arithmetic telling you when to stop trusting it. The same duty ran through the whole book: the small-slope reduction in the deflection chapters, the thin-wall assumption in the pressure-vessel register, the elastic jurisdiction in this chapter’s columns — every formula carries its domain, and the family figure’s honest 0.312% is the domain discipline’s last and smallest exhibit. Slender members: shear joins the ledger, nods, and sits down.' },
    { kind: 'heading', text: 'Resilience — the Spring\u2019s Bank' },
    { kind: 'para', text: 'How much energy can the elastic story hold before the material yields? The modulus of resilience answers per unit volume: u_r = σ_y²/(2E) — the triangular area under the stress-strain line up to yield. For the carried material (σ_y = 250 MPa, E = 200 GPa) it reads u_r = 250²/(2 × 200,000) = 0.15625 N/mm² EXACT. Multiply by the WS2 bar\u2019s volume (24,000 mm² × 4,000 mm = 9.6e7 mm³) and the bar\u2019s whole yield bank is 15 kJ EXACT — the same fifteen that 9.3\u2019s beam stored in joules, here in kilojoules for the whole bar at its yield point. Beyond the triangle lies TOUGHNESS — the area under the whole stress-strain diagram through fracture — named honestly as the material\u2019s story (the Materials Science shelf\u2019s territory), not this book\u2019s. Figure F2 draws the triangle and the bank.' },
    { kind: 'para', text: 'The modulus of resilience is the material’s own spring rating, and its anatomy is a triangle. Per unit volume, the elastic energy at the yield point is u_r = σ_y²/(2E) — the area of the stress-strain triangle from 0 to σ_y at slope E — and on the carried steel it reads 0.15625 N/mm²: 250²/(2 × 200,000), an EXACT pinned read. Multiply by the WS2 bar’s volume V = 24,000 × 4,000 = 9.6e7 mm³ and the bar’s total elastic bank at yield is 15 kJ — the yield-strain-energy capacity the whole bar holds before its first fibre yields. Two design readings fall out. The material’s: u_r rewards LOW modulus and HIGH yield — spring steels, rubber, composites — which is why a spring’s material is chosen for resilience, not for stiffness. The member’s: the bank scales with VOLUME at fixed material, so a bigger bar banks more energy but also STIFFENS (bigger A raises AE, shrinking δ_st) — the tension the impact ladder will price honestly, where more area means less deflection means HARDER landings at the same drop. The 15 kJ figure also calibrates the lesson’s impact case: the dropped weight in this lesson’s ledger delivers 509,212.42298 N·mm ≈ 0.51 kJ on landing — about 3.4% of the bar’s total yield bank, which is WHY the impact read stays elastic and the certificate below can close its books without a yield caveat.' },
    { kind: 'figure', caption: 'Figure F2 — Resilience: the u_r triangle at 0.15625 N/mm², the WS2 bar\u2019s 15 kJ yield bank, and toughness named beyond yield', svg: somSF2() },
    { kind: 'para', text: 'Toughness is resilience’s overripe sibling and the boundary of this book’s elastic world, worth naming honestly at the exact place the triangle ends. Resilience prices the triangle UNDER the elastic line — every joule recoverable, the spring returns it all on unloading. Toughness prices the WHOLE area under the stress-strain curve to fracture — the yield plateau, the strain-hardening climb, the necking fall — and it is the property that absorbs crashes past the elastic limit: a tough material deforms, holds on, and spends energy through plastic work that no elastic formula returns. This book’s machinery — superposition, Castigliano, the impact ladder below — lives INSIDE the triangle: linear, reversible, conservative. The moment a member yields under impact, the ladder’s arithmetic (and every formula before it) loses jurisdiction, which is why every impact read in this lesson carries its below-yield certificate — σ_max = 46.0621149 MPa against 250, a factor of nearly six of headroom. The design hierarchy is worth memorizing as a sentence: stiffness for precision, strength for the working load, resilience for the elastic bank, toughness for the crash — four different titles measured by four different areas on the same curve, and this final chapter prices the third while certifying it against the fourth.' },
    { kind: 'heading', text: 'The Impact Ladder' },
    { kind: 'para', text: 'Now drop a weight on the spring. A load W applied GENTLY compresses the bar by δ_st = WL/(AE) and stores U_st = W·δ_st/2 — the static book. The same weight DROPPED from height h does something violent: it overspeeds past the static equilibrium and only the stored energy can stop it, so the bar stretches to δ_max = IF·δ_st with the impact factor IF = 1 + √(1 + 2h/δ_st). On the carried bar with W = 10 kN and h = 50 mm: δ_st = 10,000 × 4,000/(24,000 × 200,000) = 0.0083333 mm — a whisper of a static sag; 2h/δ_st = 100/0.0083333 = 12,000 EXACT; IF = 1 + √12,001 = 110.5490758. The amplified reads: σ_max = IF·σ_st = 110.5490758 × 0.4166667 = 46.0621149 MPa and δ_max = 0.9212423 mm. Figure F3 draws the anatomy; Figure F4 places the height on the IF curve.' },
    { kind: 'para', text: 'The gentle-load baseline is the ladder’s first rung and the reference every impact factor is measured against. Apply W = 10 kN SLOWLY to the WS2 bar (L 4 m, A 24,000 mm², E 200 GPa): the bar compresses δ_st = WL/(AE) = 10,000 × 4,000/(24,000 × 200,000) = 0.0083333 mm — eight-and-a-third micrometres — and the stress reads σ_st = W/A = 10,000/24,000 = 0.4166667 MPa, a whisper against the 250 MPa yield. The bank behind the whisper: U_st = W·δ_st/2 = 10,000 × 0.0083333/2 = 41.6666667 N·mm, and the engine prices it a SECOND road — U_st = W²L/(2AE) = (10,000)² × 4,000/(2 × 24,000 × 200,000) = 41.6666667 N·mm, identical because the quadratic architecture and the work triangle are the same statement. The subscript st stands for STATIC, and its meaning is the whole comparison: a gently applied load pays for its deflection gradually, the energy books close at ½Wδ, and the member never sees more than its static stress. Drop the same weight from a height and the books no longer close at ½Wδ — the weight spends its POTENTIAL (W times the drop PLUS the extra deflection) into the same elastic bank, and the factor by which that exceeds the static half is the impact factor the next rung prices. The bar’s tiny δ_st is about to matter enormously: it is the DENOMINATOR of the ladder.' },
    { kind: 'para', text: 'Two EXACT reads anchor the ladder\u2019s ends. The sudden load (h = 0 — the weight applied all at once, no drop): IF = 1 + √1 = 2 EXACTLY — a suddenly applied load always doubles the static stress, the energy account\u2019s purest statement. And the quasi-sudden drop h = 0.5 mm: 2h/δ_st = 120, IF = 1 + √121 = 12 EXACTLY — a clean integer the engine pins for the teaching ledger. Between them the square-root law flattens the cliff: the IF grows with the SQUARE ROOT of the drop height, so doubling h never doubles the factor — the 50 mm drop\u2019s 110.5490758 is terrifying but not twice the 12.5 mm drop\u2019s factor. Figure F4\u2019s curve carries all three anchors.' },
    { kind: 'para', text: 'The impact factor’s anatomy rewards a slow read, because every symbol is a lever. IF = 1 + √(1 + 2h/δ_st): the leading 1 is the static state itself, the square-root term is the DROP’s leverage, and the ratio 2h/δ_st inside it compares the potential energy of the fall (W·h, doubled by the algebra’s ½-architecture) against the static bank (½W·δ_st). On the carried case: h = 50 mm against δ_st = 0.0083333 mm gives 2h/δ_st = 100/0.0083333 = 12,000 EXACT — the engine’s pinned integer, and the arithmetic that explains everything that follows: the bar is so stiff (so small a δ_st) that a modest 50 mm drop carries twelve THOUSAND times the static bank’s leverage. IF = 1 + √12,001 = 110.5490758 — the member sees one hundred and ten times its static stress, not because the weight grew but because the ENERGY of the fall concentrates into a spring that barely yields. That concentration is the design story of the whole lesson: impact severity is a RATIO, not a force — soften the spring (raise δ_st) and the same fall prices less; stiffen it and the same fall bites harder. The stress and deflection landings on the next rung certify that this 110-fold read stays inside the elastic triangle, which is the only place the ladder’s arithmetic is legal.' },
    { kind: 'figure', caption: 'Figure F3 — The impact anatomy: W = 10 kN at h = 50 mm on the WS2 bar, δ_st and δ_max drawn, IF = 110.5490758, σ_max = 46.0621149 MPa', svg: somSF3() },
    { kind: 'para', text: 'The landings convert the factor into numbers a design can check, and both certify elastic. Stress: σ_max = IF × σ_st = 110.5490758 × 0.4166667 = 46.0621149 MPa — against the 250 MPa yield, a factor of 5.4 of headroom, so the bar absorbs the drop WITHOUT yielding and the elastic arithmetic keeps its jurisdiction (had the read crossed 250, the honest verdict would be a yielded member and a PAST-this-book analysis). Deflection: δ_max = IF × δ_st = 110.5490758 × 0.0083333 = 0.9212423 mm — the bar compresses nine-tenths of a millimetre under the landing, 110.5490758 times its static whisper, and returns it all on rebound (no yield, no set). The pair is the certificate the conservation books will re-derive independently: the member survived the 0.51 kJ landing inside its 15 kJ bank, spending 3.4% of capacity. Note the asymmetry worth remembering: the stress factor and the deflection factor are the SAME number — impact scales the whole static state uniformly, one IF on every read — because the elastic system has one shape and the impact only scales its amplitude. That uniformity is also the ladder’s limitation, stated honestly: it prices a LINEAR spring hit by ONE mass with no losses; real landings have contact compliance, wave effects and damping, all of which softening the read slightly — the ladder is the honest ceiling, and designs keep their margin below it.' },
    { kind: 'figure', caption: 'Figure F4 — The IF curve: the sudden anchor 2, the quasi-sudden EXACT 12 at h = 0.5 mm, and the 110.5490758 read — the square-root flattening made visible', svg: somSF4() },
    { kind: 'para', text: 'The curve’s two EXACT anchors make the whole IF family checkable in the head. At h = 0 — the weight applied all at once, no drop, the SUDDEN load — IF = 1 + √1 = 2 EXACTLY: a suddenly applied load always doubles the static stress, because the full weight arrives before the spring has deflected, the member must absorb W·δ/2-equivalent dynamics from a standing start, and the books close at twice the static state. That single exact read is a design proverb: anything dropped onto anything sees AT LEAST twice its static stress, even with zero drop height. The second anchor prices the quasi-sudden transition: at h = 0.5 mm — sixty times δ_st, yet still tiny against everyday drops — IF = 1 + √(1 + 120) = 1 + 11 = 12 EXACTLY, the engine’s clean integer. The curve’s shape between and beyond the anchors is the square root’s shape: steep at first (IF climbs fast while h is comparable to δ_st) and then shallow (the √ dilutes every doubling of h into a mere ×1.41 of the excess). The dilution is the designer’s friend and trap at once: dropping from 5,000 mm instead of 50 mm raises IF from 110.5490758 to only 1 + √(1 + 1,200,000) ≈ 1,096.5 — a tenfold drop-height buys a tenfold IF (the √ of 100), NOT a hundredfold — but every factor of the square root is still a factor the member pays. The lesson’s honest summary: drop height is leverage, δ_st is the fulcrum, and the curve never comes back down.' },
    { kind: 'heading', text: 'The Conservation Certificate' },
    { kind: 'para', text: 'Every impact computation owes one check: the energy books must balance. The LEFT book is the potential the weight actually spends — W(h + δ_max), the drop height PLUS the full deflection (the weight keeps working through the stretch). The RIGHT book is the strain energy stored at the amplified peak — σ_max²·V/(2E) over the bar\u2019s volume. On the carried impact: W(h + δ_max) = 10,000 × (50 + 0.9212423) = 509,212.42298 N·mm, and σ_max²·V/(2E) = 46.0621149² × 9.6e7/(2 × 200,000) = 509,212.42298 N·mm — identical to the last digit, the engine\u2019s C7e double-road certificate. The IF ladder and the energy ledger are one story told twice; a computation whose books do not balance has invented an IF. Figure F5 shows the two books side by side.' },
    { kind: 'para', text: 'The certificate’s two books deserve their full arithmetic, because the identity is the lesson’s seal. The LEFT book is the potential the weight actually spends: W(h + δ_max) — the fall through the drop height h PLUS the extra descent through the bar’s compression δ_max (the weight rides the top of the bar down as the bar compresses, so its potential bill includes both). LEFT: 10,000 N × (50 + 0.9212423) mm = 10,000 × 50.9212423 = 509,212.423 N·mm. The RIGHT book is the elastic bank the bar actually holds at peak compression: σ_max²·V/(2E) — the resilience formula at the ACTUAL peak stress over the whole volume — 46.0621149² × 9.6e7/(2 × 200,000) = 2,121.711 × 9.6e7/4e5 = 509,212.42298 N·mm. The books agree to the last quoted digit — the engine’s identity, pinned both roads — and their agreement is not decoration: it certifies that the IF arithmetic, the uniform scaling and the quadratic bank are one consistent story, with no energy invented or lost. (The honest footnote the books carry: a real landing also spends heat in contact and sound in the air, so the true peak stress is slightly BELOW the ladder’s read — the formula is the no-loss ceiling, which is the safe direction for design.) The identity W(h + δ_max) = σ_max²V/(2E) is this chapter’s last formula and the book’s last conservation statement, and it closes exactly.' },
    { kind: 'para', text: 'The design tension closes the lesson. A STIFFER bar (bigger AE) shrinks δ_st — which makes 2h/δ_st bigger and the IF bigger: the same drop lands HARDER per unit of static stress, even though σ_st itself is smaller. Flexibility cushions; stiffness amplifies. That tension — no free lunches between the two books — is the impact law\u2019s honest design read. Figure F6 states it beside the chapter\u2019s energy map, and the strip beneath both panels says what the whole shelf\u2019s second book has earned: nine chapters, from the first stress element to the falling weight, every load priced as a spring\u2019s account. The book closes complete.' },
    { kind: 'para', text: 'The lever set deserves its honest table, because impact design is full of counterintuitive signs. LENGTH: longer bar → bigger δ_st → smaller 2h/δ_st → smaller IF — softness helps, which is why impact absorbers are long and slender. MODULUS: softer material (smaller E) → bigger δ_st → smaller IF — the same lever through the material. DROP HEIGHT: smaller h → smaller IF, down to the sudden-load floor of 2 — never below. AREA: the trap. Bigger area → stiffer bar (AE up) → SMALLER δ_st → LARGER IF — and although σ_st falls (W/A), the product IF × σ_st can still RISE: on the carried numbers, doubling A changes δ_st to 0.0041667 mm, IF to 1 + √(1 + 24,000) ≈ 155.93, and σ_max to 155.93 × 0.2083333 = 32.49 MPa — the stress FELL (the area won) but by far less than the area doubled, because the stiffness tax ate most of the gain. The general sentence: an impact member wants to be SOFT (long, low-modulus, generous δ_st), and area is a stress lever that pays a stiffness tax. The same tension explains real hardware: leaf springs are long and thin, buffers are elastomers, and nobody absorbs a crash by adding cross-section at constant length without checking the IF arithmetic first. The lesson’s design duty is exactly that check — and the exercises run it at engine precision on the carried bar.' },
    { kind: 'figure', caption: 'Figure F5 — The conservation certificate: W(h + δ_max) = 509,212.42298 N·mm and σ_max²V/(2E) = 509,212.42298 N·mm — the books balance', svg: somSF5() },
    { kind: 'para', text: 'The nine-chapter arc deserves its summary walk, because this book has been one continuous ledger with a single cast of registers. Chapter 1 defined stress and priced the bar’s A; chapter 2 completed the elastic constants and delivered G and the Poisson web; chapter 3 made the axial member a stiffness (AE) and priced its first deflection — the same PL/AE the energy road re-derived last lesson; chapter 4 spun the shaft, priced GJ and the torsion shear; chapter 5 drew the shear and moment diagrams this chapter’s energy integrals consumed; chapter 6 bent the beam, priced I and the section modulus the buckling census inherited; chapter 7 transformed stress and strain so the weak axis and the principal directions could be named; chapter 8 deflected the beam four ways and set the anchors (2.5, 2.875, 1.5e-3) that Castigliano landed a fifth way; and chapter 9 — this chapter — closed the loop with the two verdicts the whole book was building toward: WHERE structures stop being elastic (the column’s jurisdiction line, the slenderness map, the transition) and WHAT structures do with energy (the family, the bank, the crash). The carried registers — E 200 GPa, ν 0.30, A 24,000 mm², I_z 80.0e6 mm⁴, I_y 28.8e6 mm⁴, σ_y 250 MPa — have appeared in every chapter since their birth, and the engine re-pinned them all the way: no number in the book that another number cannot check.' },
    { kind: 'figure', caption: 'Figure F6 — The book closes: the stiffness tension, the chapter\u2019s energy map, and the nine-chapter completion strip', svg: somSF6() },
    { kind: 'para', text: 'What the reader now owns is a complete elastic toolkit with its jurisdiction stamped on every tool, and the exam register is the honest inventory. The toolkit: stress and strain analyses with their transformations; axial, torsion and bending stiffnesses; the SFBM diagrams; deflection by five roads; the buckling census with its end conditions, slenderness map and transition; the energy family with Castigliano’s derivative and the impact ladder with its conservation seal. The jurisdiction stamps: elasticity (every formula’s first wall), small slope (the deflection family’s), thin-wall and Euler-Bernoulli where named, the 0.5 σ_y convention honestly labeled, the sudden-load floor of 2 — each a boundary the book drew rather than hid. The GATE ME Section 2 register rides the same inventory: the syllabus’s strength-of-materials block is exactly this book’s nine chapters, and the exercises have quoted its pinned arithmetic at exam precision throughout. The shelf’s registry order sends the engineering lane onward to theory-of-machines next — links, cams, gears and the dynamics this statics-and-materials book deliberately set aside — and the strength-of-materials book’s own status now flips to COMPLETE: nine chapters, thirty-one lessons, every lesson gated, every number two-road certified where the arithmetic allowed it and honestly single-road where it did not. The statics story ends here, told.' },
    { kind: 'para', text: 'The chapter’s own ledger, for the record: the energy family priced on every member (2.4 kJ axial, 15 J bending, 0.0468 J shear at 0.312%, torsion named with its register); the resilience triangle at 0.15625 N/mm² and the bar’s 15 kJ yield bank; the impact ladder with its EXACT anchors (sudden 2, quasi-sudden 12), its carried read (IF 110.5490758, σ_max 46.0621149 MPa, δ_max 0.9212423 mm), and its conservation certificate closed to the last digit (509,212.42298 N·mm both books). Every figure, exercise and quiz item in this final seat quotes the same pinned witnesses, and the five-road deflection certificate of the previous lesson stands behind them. The book’s last word belongs to the discipline it preached from its first page: no number without a road to check it, no formula without a jurisdiction, no lesson without the carried registers carrying it through.' },
    { kind: 'example', title: 'Worked example — C7: the impact ledger on the carried bar', steps: [
      'The registers: WS2 bar A = 24,000 mm², L = 4,000 mm, E = 200,000 N/mm²; W = 10,000 N dropped from h = 50 mm.',
      'The static sag: δ_st = WL/(AE) = 10,000 × 4,000/(24,000 × 200,000) = 0.0083333 mm; σ_st = W/A = 0.4166667 MPa.',
      'The static book: U_st = W·δ_st/2 = 10,000 × 0.0083333/2 = 41.6666667 N·mm — the W²L/(2AE) road lands the identical read (C7b, two roads).',
      'The amplification: 2h/δ_st = 100/0.0083333 = 12,000 EXACT; IF = 1 + √(1 + 12,000) = 1 + √12,001 = 110.5490758.',
      'The amplified reads: σ_max = IF·σ_st = 110.5490758 × 0.4166667 = 46.0621149 MPa; δ_max = IF·δ_st = 0.9212423 mm.',
      'The conservation check: W(h + δ_max) = 10,000 × 50.9212423 = 509,212.42298 N·mm; σ_max²·V/(2E) = 46.0621149² × 9.6e7/(2 × 200,000) = 509,212.42298 N·mm — identical (C7e).',
      'The ladder\u2019s anchors: sudden load h = 0 gives IF = 2 EXACT; the quasi-sudden h = 0.5 mm gives 2h/δ_st = 120 and IF = 1 + √121 = 12 EXACT (C7f).',
      'The verdict: a 10 kN weight dropped from 50 mm punches the bar at 46.0621149 MPa — 110.5490758 times its static stress — while the bar\u2019s 15 kJ yield bank (u_r·V) dwarfs the 509 J deposited; the elastic story holds with room to spare, and the books balance.',
    ], answer: 'δ_st = 0.0083333 mm, IF = 110.5490758 (2h/δ_st = 12,000 EXACT), σ_max = 46.0621149 MPa, δ_max = 0.9212423 mm, and the conservation identity certifies both books at 509,212.42298 N·mm — with the sudden and quasi-sudden EXACT anchors (IF 2 and 12) framing the ladder.' },
    { kind: 'para', text: 'Solve on the carried WS2 bar (A 24,000 mm², L 4 m, E 200 GPa, σ_y 250 MPa) unless stated; every impact read certifies its energy books.' },
    { kind: 'exercises', title: 'Seat 9.4 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Why is every member energy a QUADRATIC in its load?', solution: 'Because energy is stored work: the member\u2019s resistance grows linearly with deformation, so the work to reach deformation x is the triangle ∫(stiffness·x)dx = stiffness·x²/2 — a quadratic. Axial P²L/(2AE), bending ∫M²/(2EI), torsion T²L/(2GJ) all carry the same architecture: load squared over twice the stiffness currency.' },
        { q: 'What does the modulus of resilience measure, and what is its read for the carried material?', solution: 'The elastic energy the material banks per unit volume before yielding: u_r = σ_y²/(2E) — the triangle under the stress-strain line. For σ_y = 250 MPa and E = 200,000 N/mm²: u_r = 62,500/400,000 = 0.15625 N/mm² EXACT. Beyond the triangle lies toughness — the whole-diagram area, the material\u2019s story.' },
        { q: 'Why is the shear-energy share negligible in slender members?', solution: 'The carried specimen\u2019s honest read: U_s = 0.0468 J against bending\u2019s 15 J — 0.312%. Shear deformations scale with the section\u2019s area GA and the beam\u2019s slenderness makes bending\u2019s L³-class contributions dominate; the f_s = 6/5 shape factor cannot close a 320× gap. The verdict is quoted, labeled, and set aside BY ITS OWN ARITHMETIC, not by assumption.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the axial energy of the carried bar at σ = 100 MPa and state the P² law\u2019s consequence.', solution: 'P = σ·A = 100 × 24,000 = 2,400 kN; U = P²L/(2AE) = (2.4e6)² × 4,000/(2 × 24,000 × 200,000) = 2.4e6 N·mm = 2.4 kJ. The quadratic law: doubling the stress to 200 MPa QUADRUPLES the energy to 9.6 kJ — which is why overload burns the elastic bank so fast (15 kJ at yield, reached by a √4 = 2× stress climb from 100 MPa).', figures: [{ caption: 'The energy family decks with the axial bar\u2019s 2.4 kJ read and the quadratic law\u2019s consequence.', svg: somSF1() }] },
        { q: 'What is the WS2 bar\u2019s yield bank, and how does it compare with the impact\u2019s deposit?', solution: 'u_r·V = 0.15625 × 24,000 × 4,000 = 15,000,000 N·mm = 15 kJ EXACT. The 10 kN / 50 mm impact deposits W(h + δ_max) = 509,212.42298 N·mm ≈ 0.509 kJ — about 3.4% of the bank. The elastic story holds with room to spare: the punch peaks at 46.0621149 MPa, well under the 250 MPa cap, because the deposited energy is small against the spring\u2019s whole account.' },
        { q: 'Compute δ_st and σ_st for the W = 10 kN static load on the carried bar.', solution: 'δ_st = WL/(AE) = 10,000 × 4,000/(24,000 × 200,000) = 0.0083333 mm; σ_st = W/A = 10,000/24,000 = 0.4166667 MPa. The whisper-scale sag is the whole point: the SMALLER the static deflection, the BIGGER the amplification any drop produces — the stiffness tension\u2019s raw material.' },
      ] },
      { level: 'L3', questions: [
        { q: 'A load applied suddenly (h = 0) doubles the static stress. Why EXACTLY 2?', solution: 'IF = 1 + √(1 + 2h/δ_st); at h = 0, IF = 1 + √1 = 2 EXACTLY. The energy story: a suddenly applied load does work W·δ_max against a spring that must absorb it all as σ²V/(2E), with no gravity assist and no static settling — solving the balance gives twice the static deflection and stress. It is the ladder\u2019s floor, not its edge: any actual drop climbs above 2.' },
        { q: 'Verify the quasi-sudden EXACT read at h = 0.5 mm.', solution: '2h/δ_st = 1/0.0083333 = 120 EXACT; IF = 1 + √121 = 1 + 11 = 12 EXACTLY. The clean integer is the engine\u2019s C7f pin — a teaching anchor showing the square-root law\u2019s flatness: twelvefold amplification from a HALF-MILLIMETRE drop, against 110.5490758 from 50 mm (barely nine times more factor for a hundred times the height).', figures: [{ caption: 'The IF curve with its two EXACT anchors — sudden 2 and quasi-sudden 12 — framing the square-root flattening.', svg: somSF4() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Price the full impact read: IF, σ_max, δ_max for W = 10 kN at h = 50 mm.', solution: '2h/δ_st = 100/0.0083333 = 12,000 EXACT; IF = 1 + √12,001 = 110.5490758. σ_max = IF·σ_st = 110.5490758 × 0.4166667 = 46.0621149 MPa; δ_max = IF·δ_st = 0.9212423 mm. The bar stretches to nearly a millimetre under a load whose static sag was eight micrometres — the amplification is the story.' },
        { q: 'Certify the impact with the conservation identity.', solution: 'LEFT book: W(h + δ_max) = 10,000 × (50 + 0.9212423) = 509,212.42298 N·mm. RIGHT book: σ_max²·V/(2E) = 46.0621149² × 9.6e7/(2 × 200,000) = 509,212.42298 N·mm. Identical to the last digit (the engine\u2019s C7e). The IF ladder and the energy ledger are one story: any computation whose books disagree has invented its factor.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The design tension: the bar is replaced by one of double area (48,000 mm²). What happens to δ_st, the IF, and σ_max for the same drop?', solution: 'AE doubles → δ_st halves to 0.0041667 mm → 2h/δ_st doubles to 24,000 → IF = 1 + √24,001 = 155.9139... (bigger, as the tension predicts). But σ_st halves to 0.2083333 MPa, so σ_max = 155.9139 × 0.2083333 ≈ 32.4821 MPa — LOWER than 46.0621149. The stiffer spring amplifies the FACTOR yet reduces the PEAK: flexibility cushions the factor, stiffness buys the area. The honest design reads BOTH books.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the book: what single idea has the shelf\u2019s second book priced from the first stress element to the falling weight?', solution: 'That every load is a spring\u2019s account. Chapter 1 priced the stress element; the family grew through strain, axial members, torsion, diagrams, bending, transformation, deflection, buckling — and this chapter priced the account itself: energy stored quadratic in load, derivable to deflection (Castigliano), bankable to yield (resilience), and conserved under the suddenest deposit (impact\u2019s balanced books). The nine-chapter arc ends where mechanics ends: force names the load, ENERGY prices what it costs. The book closes complete — 9 of 9 chapters — and hands the shelf to Machine Design, which spends every factor of safety this book earned.', figures: [{ caption: 'The book-closing deck: the stiffness tension, the energy map, and the nine-chapter completion strip.', svg: somSF6() }] },
      ] },
    ] },
    { kind: 'quiz', items: [
      { q: 'The axial strain energy of the carried bar at σ = 100 MPa reads…', options: [
        '2.4 kJ — P²L/(2AE) at engine precision',
        '2.4 J — a factor-of-a-thousand unit slip',
        '4.8 kJ — the triangle rule misapplied',
        '15 kJ — the yield bank mistaken for the working read',
        '0.24 kJ — the area borrowed as energy',
      ], answer: 0, explain: 'U = P²L/(2AE) with P = 2,400 kN, L = 4 m, A = 24,000 mm², E = 200 GPa gives 2.4e6 N·mm = 2.4 kJ — option 0, the engine\u2019s C6a. Option 1 slips the N·mm → kJ chain by 1,000. Option 2 doubles the triangle. Option 3 is the bar\u2019s bank at YIELD (15 kJ, u_r·V) — a real number for the wrong load. Option 4 scrambles the formula\u2019s anatomy.' },
      { q: 'The modulus of resilience of the carried material reads…', options: [
        '156.25 N/mm² — a unit-chain slip',
        '0.3125 N/mm² — the triangle doubled',
        '0.0625 N/mm² — E misread as 800 GPa',
        '0.15625 N/mm² — σy²/(2E) EXACT',
        '250 N/mm² — the yield stress mistaken for the energy',
      ], answer: 3, explain: 'u_r = σ_y²/(2E) = 250²/(2 × 200,000) = 62,500/400,000 = 0.15625 N/mm² EXACT — option 3, the engine\u2019s C6b, and multiplied by the bar\u2019s 9.6e7 mm³ it banks exactly 15 kJ. Option 1 doubles the triangle (that is the FULL rectangle to yield, not the resilience). Option 2 and 3 are unit-chain errors. Option 4 confuses a stress with an energy density — the whole point of u_r is that yield is a STRESS but resilience is a bank.' },
      { q: 'A load applied suddenly (h = 0) produces an impact factor of…', options: [
        '1 — the static case, no amplification',
        '2 EXACTLY — the sudden load\u2019s floor',
        '√2 — the square-root law at the origin',
        '12 — the quasi-sudden anchor misplaced',
        '110.5490758 — the 50 mm drop\u2019s factor',
      ], answer: 1, explain: 'IF = 1 + √(1 + 2h/δ_st) at h = 0 gives 1 + √1 = 2 EXACTLY — option 1, the engine\u2019s C7f anchor: a suddenly applied load always doubles the static stress because the spring must absorb the full work with no gravity assist. Option 0 denies the suddenness. Option 2 invents a law. Option 3 is the h = 0.5 mm anchor (IF = 12 EXACT — a different rung). Option 4 is the 50 mm drop — the ladder\u2019s far end, not its floor.' },
      { q: 'For W = 10 kN dropped h = 50 mm on the carried bar, the peak stress reads…', options: [
        '0.4166667 MPa — the static stress without amplification',
        '4.606 MPa — a factor-ten slip on the IF',
        '250 MPa — yield, because impact always yields',
        '110.5490758 MPa — the IF quoted as a stress',
        '46.0621149 MPa — IF·σ_st at engine precision',
      ], answer: 4, explain: 'σ_max = IF·σ_st = 110.5490758 × 0.4166667 = 46.0621149 MPa — option 4, the engine\u2019s C7d, certified by the conservation books at 509,212.42298 N·mm. Option 0 is the static read the impact amplifies. Option 1 slips a factor of ten. Option 3 quotes the FACTOR as if it were the stress — the ladder\u2019s most tempting fumble. Option 2 claims the bank\u2019s ceiling is always hit; the elastic story holds at 46 MPa with 250 in reserve.' },
      { q: 'The shear-energy verdict on the carried specimen is honest because…', options: [
        'shear energy is always zero in beams',
        'the f_s factor cancels the GA term exactly',
        'Castigliano\u2019s theorem forbids shear energy',
        'the plateau region carries no shear, so none is stored',
        'it is QUOTED at 0.0468 J = 0.312% of bending and set aside by its own arithmetic',
      ], answer: 4, explain: 'U_s = f_s∫V²/(2GA)dx with f_s = 6/5 computes 4.68e-5 kN·m = 0.0468 J on the carried specimen — 0.312% of bending\u2019s 15 J, the engine\u2019s C6d — and the honest read QUOTES the number and sets it aside BY ARITHMETIC, never by assumption: option 4. Option 0 overclaims (shear energy is real and nonzero). Option 1 invents a cancellation. Option 3 is even wrong about the specimen (V = 6 kN lives on the end spans, and the plateau\u2019s V = 0 is exactly why the share is small). Option 2 misattributes a theorem.' },
    ] },
  ],
}
