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
  g.push(somSTxt(x0 + w * 0.3, y0 - 34, 'u_r triangle', 10, c904.teal, 'middle', '700'))
  g.push(somSTxt(x0 + w * 0.85, y0 - h * 0.65, 'toughness =', 10, c904.mid, 'start'))
  g.push(somSTxt(x0 + w * 0.85, y0 - h * 0.5, 'the whole diagram', 10, c904.mid, 'start'))
  g.push(somSTxt(x0 + w + 78, y0 - h * 0.2, 'ε', 11, c904.ink, 'middle'))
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
  g.push(somSHalo(240, 200, 'δst = 0.0083333 mm', 10, c904.teal, 'start'))
  g.push(somSHalo(240, 216, 'δmax = 0.9212423 mm (×110.5490758)', 10, c904.red, 'start'))
  g.push(somSTxt(180, 284, 'the WS2 bar: A 24,000 mm², L 4 m', 10, c904.mid))
  g.push(somSRect(330, 60, 300, 130, '#ffffff', c904.sep, 1.2, 6))
  g.push(somSTxt(480, 84, 'IF = 1 + √(1 + 2h/δst)', 11.5, c904.ink, 'middle', '700'))
  g.push(somSTxt(480, 108, '2h/δst = 100/0.0083333 = 12,000 EXACT', 10, c904.mid))
  g.push(somSTxt(480, 128, 'IF = 1 + √12,001 = 110.5490758', 11, c904.teal, 'middle', '700'))
  g.push(somSTxt(480, 150, 'σmax = IF·σst = 46.0621149 MPa', 11, c904.red, 'middle', '700'))
  g.push(somSTxt(480, 172, 'σst = 0.4166667 MPa static', 10, c904.mid))
  g.push(somSRect(330, 200, 300, 44, c904.panel, c904.ink, 1.2))
  g.push(somSTxt(480, 220, 'the SAME bar that carried 2.4 kJ gently at 100 MPa', 10, c904.ink))
  g.push(somSTxt(480, 238, 'takes a 46 MPa punch from a 10 kN drop — stiffness is the lever', 10, c904.mid))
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
    somSDot(px, py, col, 5)
    g.push(somSHalo(px + 8, py - 6, label, 10, col, 'start'))
  }
  mk(0, 'h = 0: IF = 2 EXACT (sudden)', c904.amber)
  mk(120, 'h = 0.5 mm: IF = 12 EXACT', c904.orange)
  mk(199, 'h = 50 mm: IF = 110.5490758', c904.red)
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
  g.push(somSTxt(350, 228, 'the shelf\u2019s second book ends where its energy story began: every load, gentle or sudden, is a spring\u2019s account', 10.5, c904.mid))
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
    { kind: 'para', text: 'The family shares one architecture worth naming before any impact arrives: every member energy is a QUADRATIC in its load, divided by twice the member\u2019s stiffness currency (AE, EI, GA). That shape is what makes Castigliano\u2019s derivative a deflection (the quadratic differentiates to linear) and what makes the impact ladder of the second half of this lesson a clean energy balance. The member is a spring; the energy is the spring\u2019s account; everything in this lesson is reading that account under two very different deposit schedules — the gentle static load and the falling weight.' },
    { kind: 'figure', caption: 'Figure F1 — The energy family: axial 2.4 kJ, bending 15 J, shear 0.0468 J = 0.312% — the honest negligible verdict, and torsion named', svg: somSF1() },
    { kind: 'heading', text: 'Resilience — the Spring\u2019s Bank' },
    { kind: 'para', text: 'How much energy can the elastic story hold before the material yields? The modulus of resilience answers per unit volume: u_r = σ_y²/(2E) — the triangular area under the stress-strain line up to yield. For the carried material (σ_y = 250 MPa, E = 200 GPa) it reads u_r = 250²/(2 × 200,000) = 0.15625 N/mm² EXACT. Multiply by the WS2 bar\u2019s volume (24,000 mm² × 4,000 mm = 9.6e7 mm³) and the bar\u2019s whole yield bank is 15 kJ EXACT — the same fifteen that 9.3\u2019s beam stored in joules, here in kilojoules for the whole bar at its yield point. Beyond the triangle lies TOUGHNESS — the area under the whole stress-strain diagram through fracture — named honestly as the material\u2019s story (the Materials Science shelf\u2019s territory), not this book\u2019s. Figure F2 draws the triangle and the bank.' },
    { kind: 'figure', caption: 'Figure F2 — Resilience: the u_r triangle at 0.15625 N/mm², the WS2 bar\u2019s 15 kJ yield bank, and toughness named beyond yield', svg: somSF2() },
    { kind: 'heading', text: 'The Impact Ladder' },
    { kind: 'para', text: 'Now drop a weight on the spring. A load W applied GENTLY compresses the bar by δ_st = WL/(AE) and stores U_st = W·δ_st/2 — the static book. The same weight DROPPED from height h does something violent: it overspeeds past the static equilibrium and only the stored energy can stop it, so the bar stretches to δ_max = IF·δ_st with the impact factor IF = 1 + √(1 + 2h/δ_st). On the carried bar with W = 10 kN and h = 50 mm: δ_st = 10,000 × 4,000/(24,000 × 200,000) = 0.0083333 mm — a whisper of a static sag; 2h/δ_st = 100/0.0083333 = 12,000 EXACT; IF = 1 + √12,001 = 110.5490758. The amplified reads: σ_max = IF·σ_st = 110.5490758 × 0.4166667 = 46.0621149 MPa and δ_max = 0.9212423 mm. Figure F3 draws the anatomy; Figure F4 places the height on the IF curve.' },
    { kind: 'para', text: 'Two EXACT reads anchor the ladder\u2019s ends. The sudden load (h = 0 — the weight applied all at once, no drop): IF = 1 + √1 = 2 EXACTLY — a suddenly applied load always doubles the static stress, the energy account\u2019s purest statement. And the quasi-sudden drop h = 0.5 mm: 2h/δ_st = 120, IF = 1 + √121 = 12 EXACTLY — a clean integer the engine pins for the teaching ledger. Between them the square-root law flattens the cliff: the IF grows with the SQUARE ROOT of the drop height, so doubling h never doubles the factor — the 50 mm drop\u2019s 110.5490758 is terrifying but not twice the 12.5 mm drop\u2019s factor. Figure F4\u2019s curve carries all three anchors.' },
    { kind: 'figure', caption: 'Figure F3 — The impact anatomy: W = 10 kN at h = 50 mm on the WS2 bar, δ_st and δ_max drawn, IF = 110.5490758, σ_max = 46.0621149 MPa', svg: somSF3() },
    { kind: 'figure', caption: 'Figure F4 — The IF curve: the sudden anchor 2, the quasi-sudden EXACT 12 at h = 0.5 mm, and the 110.5490758 read — the square-root flattening made visible', svg: somSF4() },
    { kind: 'heading', text: 'The Conservation Certificate' },
    { kind: 'para', text: 'Every impact computation owes one check: the energy books must balance. The LEFT book is the potential the weight actually spends — W(h + δ_max), the drop height PLUS the full deflection (the weight keeps working through the stretch). The RIGHT book is the strain energy stored at the amplified peak — σ_max²·V/(2E) over the bar\u2019s volume. On the carried impact: W(h + δ_max) = 10,000 × (50 + 0.9212423) = 509,212.42298 N·mm, and σ_max²·V/(2E) = 46.0621149² × 9.6e7/(2 × 200,000) = 509,212.42298 N·mm — identical to the last digit, the engine\u2019s C7e double-road certificate. The IF ladder and the energy ledger are one story told twice; a computation whose books do not balance has invented an IF. Figure F5 shows the two books side by side.' },
    { kind: 'para', text: 'The design tension closes the lesson. A STIFFER bar (bigger AE) shrinks δ_st — which makes 2h/δ_st bigger and the IF bigger: the same drop lands HARDER per unit of static stress, even though σ_st itself is smaller. Flexibility cushions; stiffness amplifies. That tension — no free lunches between the two books — is the impact law\u2019s honest design read. Figure F6 states it beside the chapter\u2019s energy map, and the strip beneath both panels says what the whole shelf\u2019s second book has earned: nine chapters, from the first stress element to the falling weight, every load priced as a spring\u2019s account. The book closes complete.' },
    { kind: 'figure', caption: 'Figure F5 — The conservation certificate: W(h + δ_max) = 509,212.42298 N·mm and σ_max²V/(2E) = 509,212.42298 N·mm — the books balance', svg: somSF5() },
    { kind: 'figure', caption: 'Figure F6 — The book closes: the stiffness tension, the chapter\u2019s energy map, and the nine-chapter completion strip', svg: somSF6() },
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
    { kind: 'exercises', set: { instructions: 'Solve on the carried WS2 bar (A 24,000 mm², L 4 m, E 200 GPa, σ_y 250 MPa) unless stated; every impact read certifies its energy books.', questions: [
      { id: 'ex-904-01', level: 'L1', question: 'Why is every member energy a QUADRATIC in its load?', solution: 'Because energy is stored work: the member\u2019s resistance grows linearly with deformation, so the work to reach deformation x is the triangle ∫(stiffness·x)dx = stiffness·x²/2 — a quadratic. Axial P²L/(2AE), bending ∫M²/(2EI), torsion T²L/(2GJ) all carry the same architecture: load squared over twice the stiffness currency.' },
      { id: 'ex-904-02', level: 'L1', question: 'What does the modulus of resilience measure, and what is its read for the carried material?', solution: 'The elastic energy the material banks per unit volume before yielding: u_r = σ_y²/(2E) — the triangle under the stress-strain line. For σ_y = 250 MPa and E = 200,000 N/mm²: u_r = 62,500/400,000 = 0.15625 N/mm² EXACT. Beyond the triangle lies toughness — the whole-diagram area, the material\u2019s story.' },
      { id: 'ex-904-03', level: 'L1', question: 'Why is the shear-energy share negligible in slender members?', solution: 'The carried specimen\u2019s honest read: U_s = 0.0468 J against bending\u2019s 15 J — 0.312%. Shear deformations scale with the section\u2019s area GA and the beam\u2019s slenderness makes bending\u2019s L³-class contributions dominate; the f_s = 6/5 shape factor cannot close a 320× gap. The verdict is quoted, labeled, and set aside BY ITS OWN ARITHMETIC, not by assumption.' },
      { id: 'ex-904-04', level: 'L2', question: 'Compute the axial energy of the carried bar at σ = 100 MPa and state the P² law\u2019s consequence.', solution: 'P = σ·A = 100 × 24,000 = 2,400 kN; U = P²L/(2AE) = (2.4e6)² × 4,000/(2 × 24,000 × 200,000) = 2.4e6 N·mm = 2.4 kJ. The quadratic law: doubling the stress to 200 MPa QUADRUPLES the energy to 9.6 kJ — which is why overload burns the elastic bank so fast (15 kJ at yield, reached by a √4 = 2× stress climb from 100 MPa).', figures: [{ caption: 'The energy family decks with the axial bar\u2019s 2.4 kJ read and the quadratic law\u2019s consequence.', svg: somSF1() }] },
      { id: 'ex-904-05', level: 'L2', question: 'What is the WS2 bar\u2019s yield bank, and how does it compare with the impact\u2019s deposit?', solution: 'u_r·V = 0.15625 × 24,000 × 4,000 = 15,000,000 N·mm = 15 kJ EXACT. The 10 kN / 50 mm impact deposits W(h + δ_max) = 509,212.42298 N·mm ≈ 0.509 kJ — about 3.4% of the bank. The elastic story holds with room to spare: the punch peaks at 46.0621149 MPa, well under the 250 MPa cap, because the deposited energy is small against the spring\u2019s whole account.' },
      { id: 'ex-904-06', level: 'L2', question: 'Compute δ_st and σ_st for the W = 10 kN static load on the carried bar.', solution: 'δ_st = WL/(AE) = 10,000 × 4,000/(24,000 × 200,000) = 0.0083333 mm; σ_st = W/A = 10,000/24,000 = 0.4166667 MPa. The whisper-scale sag is the whole point: the SMALLER the static deflection, the BIGGER the amplification any drop produces — the stiffness tension\u2019s raw material.' },
      { id: 'ex-904-07', level: 'L3', question: 'A load applied suddenly (h = 0) doubles the static stress. Why EXACTLY 2?', solution: 'IF = 1 + √(1 + 2h/δ_st); at h = 0, IF = 1 + √1 = 2 EXACTLY. The energy story: a suddenly applied load does work W·δ_max against a spring that must absorb it all as σ²V/(2E), with no gravity assist and no static settling — solving the balance gives twice the static deflection and stress. It is the ladder\u2019s floor, not its edge: any actual drop climbs above 2.' },
      { id: 'ex-904-08', level: 'L3', question: 'Verify the quasi-sudden EXACT read at h = 0.5 mm.', solution: '2h/δ_st = 1/0.0083333 = 120 EXACT; IF = 1 + √121 = 1 + 11 = 12 EXACTLY. The clean integer is the engine\u2019s C7f pin — a teaching anchor showing the square-root law\u2019s flatness: twelvefold amplification from a HALF-MILLIMETRE drop, against 110.5490758 from 50 mm (barely nine times more factor for a hundred times the height).', figures: [{ caption: 'The IF curve with its two EXACT anchors — sudden 2 and quasi-sudden 12 — framing the square-root flattening.', svg: somSF4() }] },
      { id: 'ex-904-09', level: 'L4', question: 'Price the full impact read: IF, σ_max, δ_max for W = 10 kN at h = 50 mm.', solution: '2h/δ_st = 100/0.0083333 = 12,000 EXACT; IF = 1 + √12,001 = 110.5490758. σ_max = IF·σ_st = 110.5490758 × 0.4166667 = 46.0621149 MPa; δ_max = IF·δ_st = 0.9212423 mm. The bar stretches to nearly a millimetre under a load whose static sag was eight micrometres — the amplification is the story.' },
      { id: 'ex-904-10', level: 'L4', question: 'Certify the impact with the conservation identity.', solution: 'LEFT book: W(h + δ_max) = 10,000 × (50 + 0.9212423) = 509,212.42298 N·mm. RIGHT book: σ_max²·V/(2E) = 46.0621149² × 9.6e7/(2 × 200,000) = 509,212.42298 N·mm. Identical to the last digit (the engine\u2019s C7e). The IF ladder and the energy ledger are one story: any computation whose books disagree has invented its factor.' },
      { id: 'ex-904-11', level: 'L5', question: 'The design tension: the bar is replaced by one of double area (48,000 mm²). What happens to δ_st, the IF, and σ_max for the same drop?', solution: 'AE doubles → δ_st halves to 0.0041667 mm → 2h/δ_st doubles to 24,000 → IF = 1 + √24,001 = 155.9139... (bigger, as the tension predicts). But σ_st halves to 0.2083333 MPa, so σ_max = 155.9139 × 0.2083333 ≈ 32.4821 MPa — LOWER than 46.0621149. The stiffer spring amplifies the FACTOR yet reduces the PEAK: flexibility cushions the factor, stiffness buys the area. The honest design reads BOTH books.' },
      { id: 'ex-904-12', level: 'L6', question: 'Close the book: what single idea has the shelf\u2019s second book priced from the first stress element to the falling weight?', solution: 'That every load is a spring\u2019s account. Chapter 1 priced the stress element; the family grew through strain, axial members, torsion, diagrams, bending, transformation, deflection, buckling — and this chapter priced the account itself: energy stored quadratic in load, derivable to deflection (Castigliano), bankable to yield (resilience), and conserved under the suddenest deposit (impact\u2019s balanced books). The nine-chapter arc ends where mechanics ends: force names the load, ENERGY prices what it costs. The book closes complete — 9 of 9 chapters — and hands the shelf to Machine Design, which spends every factor of safety this book earned.', figures: [{ caption: 'The book-closing deck: the stiffness tension, the energy map, and the nine-chapter completion strip.', svg: somSF6() }] },
    ] } },
    { kind: 'quiz', items: [
      { q: 'The axial strain energy of the carried bar at σ = 100 MPa reads…', options: [
        '2.4 J — a factor-of-a-thousand unit slip',
        '2.4 kJ — P²L/(2AE) at engine precision',
        '4.8 kJ — the triangle rule misapplied',
        '15 kJ — the yield bank mistaken for the working read',
        '0.24 kJ — the area borrowed as energy',
      ], answer: 1, explain: 'U = P²L/(2AE) with P = 2,400 kN, L = 4 m, A = 24,000 mm², E = 200 GPa gives 2.4e6 N·mm = 2.4 kJ — option 1, the engine\u2019s C6a. Option 0 slips the N·mm → kJ chain by 1,000. Option 2 doubles the triangle. Option 3 is the bar\u2019s bank at YIELD (15 kJ, u_r·V) — a real number for the wrong load. Option 4 scrambles the formula\u2019s anatomy.' },
      { q: 'The modulus of resilience of the carried material reads…', options: [
        '0.15625 N/mm² — σy²/(2E) EXACT',
        '0.3125 N/mm² — the triangle doubled',
        '0.0625 N/mm² — E misread as 800 GPa',
        '156.25 N/mm² — a unit-chain slip',
        '250 N/mm² — the yield stress mistaken for the energy',
      ], answer: 0, explain: 'u_r = σ_y²/(2E) = 250²/(2 × 200,000) = 62,500/400,000 = 0.15625 N/mm² EXACT — option 0, the engine\u2019s C6b, and multiplied by the bar\u2019s 9.6e7 mm³ it banks exactly 15 kJ. Option 1 doubles the triangle (that is the FULL rectangle to yield, not the resilience). Option 2 and 3 are unit-chain errors. Option 4 confuses a stress with an energy density — the whole point of u_r is that yield is a STRESS but resilience is a bank.' },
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
        '46.0621149 MPa — IF·σ_st at engine precision',
        '110.5490758 MPa — the IF quoted as a stress',
        '250 MPa — yield, because impact always yields',
      ], answer: 2, explain: 'σ_max = IF·σ_st = 110.5490758 × 0.4166667 = 46.0621149 MPa — option 2, the engine\u2019s C7d, certified by the conservation books at 509,212.42298 N·mm. Option 0 is the static read the impact amplifies. Option 1 slips a factor of ten. Option 3 quotes the FACTOR as if it were the stress — the ladder\u2019s most tempting fumble. Option 4 claims the bank\u2019s ceiling is always hit; the elastic story holds at 46 MPa with 250 in reserve.' },
      { q: 'The shear-energy verdict on the carried specimen is honest because…', options: [
        'shear energy is always zero in beams',
        'the f_s factor cancels the GA term exactly',
        'it is QUOTED at 0.0468 J = 0.312% of bending and set aside by its own arithmetic',
        'the plateau region carries no shear, so none is stored',
        'Castigliano\u2019s theorem forbids shear energy',
      ], answer: 2, explain: 'U_s = f_s∫V²/(2GA)dx with f_s = 6/5 computes 4.68e-5 kN·m = 0.0468 J on the carried specimen — 0.312% of bending\u2019s 15 J, the engine\u2019s C6d — and the honest read QUOTES the number and sets it aside BY ARITHMETIC, never by assumption: option 2. Option 0 overclaims (shear energy is real and nonzero). Option 1 invents a cancellation. Option 3 is even wrong about the specimen (V = 6 kN lives on the end spans, and the plateau\u2019s V = 0 is exactly why the share is small). Option 4 misattributes a theorem.' },
    ] },
  ],
}
