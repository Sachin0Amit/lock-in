import type { Block, Lesson } from '../../../src/data/library/types'

/* part-som602 — seat 6.2 'Section Modulus and Beam Design' (ENG RUN 28,
 * ORCHESTRATOR-WRITES per the amendment-5 ladder: the wave died empty and
 * both the solo relaunch and the fast-tier compact relaunch died empty for
 * this seat — the 35th-37th record of the degraded-gateway class; the
 * pointer named orchestrator-writes the expected path). Every number rides
 * pin_check_sm6.py 141 GREEN at engine truth exactly (WS4 the design
 * witness: S = I/c = 8.0e-4 m³ = 8.0e5 mm³ with the bh²/6 identity, sigma =
 * M/S = 22.5 at the carried M 18, S_req 109090.9091 mm³ at sigma_allow 165,
 * the seat b 80/h 92: S 112853.3333, sigma 159.4990548 <= 165, area 7360 =
 * 3.2608696× lighter; WS5 hollow-vs-solid: solid d 100 A 7853.9816 / I
 * 4908738.5212 / S 98174.7705 vs hollow D 100 t 10 A 2827.4334 / I
 * 2898119.2229 / S 57962.3845, at M 5 sigma 50.9295818 / 86.2628418, S per
 * area 12.5 / 20.5 mm, the hollow weighs 36%; WS6 the transformed section:
 * timber 100×160 + steel plate 100×10 below, n = 20, timber->steel 5×160 at
 * y 10..170, plate at y 0..10, ybar 42.7777778 from the bottom, I
 * 4926111.1111 mm⁴, at M 6 steel-unit top 154.9565806 -> timber actual
 * 7.7478290, plate bottom 52.1033044; WS7 eccentric axial + kern: P 200 kN
 * + M 12 on the 120×200, sigma_P 8.3333333, corners +23.3333333 /
 * −6.6666667, kern e_k = Z/A = 33.3333333 mm = h/6). Helper family somS
 * (stems somS, c602, f602), palette c602 value-identical to the DLD slate.
 * STUDY-NEVER-REPRODUCE absolute: every witness, figure, quiz item and
 * exercise below is OUR OWN. Reference ground: Beer & Johnston 7e ch.4
 * 'Pure Bending' secs 4.4-4.6 + 4.12 and the ch.5 design flow (the full
 * book PDF downloaded live 2026-12-20) + NPTEL K. Ramesh IITM lec26/28
 * (downloaded live) + Hibbeler 9e/10e design-check flow (TOC web-confirmed)
 * — SOURCE_LOG eng-sm-ch06-ground. */

/* ============ figure builders (computed from the pinned bank) ============ */
const c602 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f602 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somSSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somSTxt = (x: number, y: number, s: string, size = 13, color = c602.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f602}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somSLine = (x1: number, y1: number, x2: number, y2: number, color = c602.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somSRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somSCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somSDot = (x: number, y: number, color = c602.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somSPoly = (pts: [number, number][], color = c602.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somSArrow = (x1: number, y1: number, x2: number, y2: number, color = c602.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somSLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
/* the amendment-16 badge: light disc, dark digit, semantic colour on the ring */
const somSBadge = (x: number, y: number, n: string, ring = c602.amber): string =>
  somSCirc(x, y, 11, c602.white, ring, 2.2) + somSTxt(x, y + 4.5, n, 11.5, c602.ink, 'middle', '700')

/* F1 — the allowable-stress design flow: M -> S_req -> seat -> check. */
const somSF1 = (): string => somSSvg(680, 330, 'The four-step allowable-stress design flow: from the governing moment through the required modulus to the seated section and the honest check', [
  somSRect(30, 40, 150, 64, c602.panel, c602.sep, 1.6, 8),
  somSTxt(105, 66, 'governing moment', 11.5, c602.tealInk, 'middle', '700'), somSTxt(105, 88, 'M = 18 kN·m', 13, c602.ink, 'middle', '700'),
  somSArrow(185, 72, 225, 72, c602.amber, 2.4),
  somSRect(230, 40, 170, 64, c602.panel, c602.sep, 1.6, 8),
  somSTxt(315, 62, 'divide by the allowable', 11.5, c602.tealInk, 'middle', '700'), somSTxt(315, 86, 'S_req = M/σ_allow', 13, c602.ink, 'middle', '700'),
  somSArrow(405, 72, 445, 72, c602.amber, 2.4),
  somSRect(450, 40, 200, 64, c602.panel, c602.sep, 1.6, 8),
  somSTxt(550, 60, 'seat a real section', 11.5, c602.tealInk, 'middle', '700'), somSTxt(550, 84, 'S &gt;= S_req', 13, c602.ink, 'middle', '700'),
  somSPoly([[550, 108], [550, 150]], c602.sep, 1.6, 'none', '4 4'), somSArrow(550, 152, 550, 178, c602.amber, 2.4),
  somSRect(230, 182, 170, 64, c602.panel, c602.sep, 1.6, 8),
  somSTxt(315, 204, 'honest check', 11.5, c602.tealInk, 'middle', '700'), somSTxt(315, 228, 'σ = M/S &lt;= σ_allow', 13, c602.ink, 'middle', '700'),
  somSArrow(310, 246, 310, 274, c602.amber, 2.4),
  somSRect(150, 278, 330, 40, '#e2e8f0', c602.amber, 1.8, 8),
  somSTxt(315, 303, 'this seat runs all four steps on pinned witnesses', 11.5, c602.ink, 'middle', '600'),
])

/* F2 — the WS4 seat story: h_req 90.4534 -> h 92. */
const somSF2 = (): string => somSSvg(680, 340, 'The WS4 design witness: the required modulus 109090.9091 mm cubed seats as a b 80 rectangle of height 92 mm giving S 112853.3333 and sigma 159.4990548 MPa', [
  somSLine(60, 280, 620, 280, c602.sep, 1.5), somSTxt(340, 302, 'section height h (mm)', 11.5, c602.mid, 'middle'),
  somSRect(80, 80, 60, 200, c602.panel, c602.sep, 1.6), somSTxt(110, 68, 'b 80', 11.5, c602.ink, 'middle', '700'),
  somSLine(80, 280 - (90.4534 / 92) * 200, 160, 280 - (90.4534 / 92) * 200, c602.red, 2.2, '5 3'),
  somSTxt(196, 280 - (90.4534 / 92) * 200 - 8, 'h_req 90.4534', 10.5, c602.red, 'start', '700'),
  somSRect(200, 80, 76, 200, c602.amber, c602.ink, 2), somSTxt(238, 68, 'h 92 (seated)', 11.5, c602.ink, 'middle', '700'),
  somSTxt(238, 190, '80', 12, c602.ink, 'middle', '700'),
  somSLine(300, 180, 420, 180, c602.sep, 1.4, '4 4'),
  somSRect(424, 96, 220, 168, c602.panel, c602.sep, 1.6, 8),
  somSTxt(534, 120, 'S_req 109090.9091', 12, c602.red, 'middle', '700'),
  somSTxt(534, 144, 'S seated 112853.3333', 12, c602.teal, 'middle', '700'),
  somSTxt(534, 168, 'σ = 159.4990548 MPa', 12, c602.ink, 'middle', '700'),
  somSTxt(534, 192, 'allow 165 — closes', 12, c602.teal, 'middle', '700'),
  somSTxt(534, 216, 'area 7360 (3.2608696× light)', 12, c602.amber, 'middle', '700'),
  somSTxt(534, 244, 'the check IS the design', 10.5, c602.mid, 'middle'),
])

/* F3 — the WS5 hollow-vs-solid per-kilo bars. */
const somSF3 = (): string => somSSvg(680, 340, 'The hollow-versus-solid ledger: equal outer diameter 100 mm, the hollow carries modulus per area 20.5 mm against the solid 12.5 mm while weighing 36 percent', [
  somSLine(60, 280, 620, 280, c602.sep, 1.5),
  somSRect(120, 160, 90, 120, c602.panel, c602.sep, 1.6), somSTxt(165, 148, 'solid d 100', 11.5, c602.ink, 'middle', '700'), somSTxt(165, 172, 'S/A 12.5', 11, c602.teal, 'middle', '700'), somSTxt(165, 192, 'A 7853.9816', 10.5, c602.mid, 'middle'),
  somSRect(340, 160, 90, 120, c602.panel, c602.sep, 1.6), somSCirc(385, 220, 40, c602.white, c602.sep, 1.8), somSCirc(385, 220, 32, c602.panel, c602.sep, 1.4), somSTxt(385, 148, 'hollow D 100 t 10', 11.5, c602.ink, 'middle', '700'), somSTxt(385, 296, 'S/A 20.5', 11, c602.teal, 'middle', '700'), somSTxt(385, 316, 'A 2827.4334 (36%)', 10.5, c602.mid, 'middle'),
  somSRect(520, 120, 110, 160, '#e2e8f0', c602.amber, 1.8, 8),
  somSTxt(575, 144, 'same M 5 kN·m', 11, c602.ink, 'middle', '700'),
  somSTxt(575, 166, 'solid σ 50.9295818', 11, c602.ink, 'middle', '600'),
  somSTxt(575, 188, 'hollow σ 86.2628418', 11, c602.ink, 'middle', '600'),
  somSTxt(575, 214, 'per KILO the hollow', 11, c602.teal, 'middle', '700'),
  somSTxt(575, 232, 'wins: 20.5 vs 12.5', 11, c602.teal, 'middle', '700'),
  somSTxt(575, 260, 'material away from', 10, c602.mid, 'middle'),
  somSTxt(575, 276, 'the axis is cheap', 10, c602.mid, 'middle'),
])

/* F4 — the WS6 transformed section. */
const somSF4 = (): string => somSSvg(680, 360, 'The transformed-section witness: timber 100 wide by 160 deep with a steel plate 100 by 10 bonded below, transformed to steel as a 5-wide timber strip, neutral axis 42.7777778 mm from the bottom', [
  somSRect(80, 60, 44, 240, c602.panel, c602.sep, 1.6), somSTxt(102, 48, 'timber 100×160 (E 10 GPa)', 11, c602.ink, 'middle', '700'),
  somSRect(80, 300, 44, 18, c602.amber, c602.ink, 1.8), somSTxt(150, 314, 'steel plate 100×10 (E 200 GPa)', 11, c602.ink, 'start', '700'),
  somSLine(200, 60, 200, 330, c602.sep, 1.2, '4 4'), somSArrow(200, 195, 240, 195, c602.amber, 2),
  somSRect(250, 168, 12, 160, c602.panel, c602.sep, 1.4), somSTxt(288, 250, 'timber /n', 11, c602.ink, 'start', '600'),
  somSRect(250, 328, 96, 16, c602.amber, c602.ink, 1.6), somSTxt(298, 340, 'plate 100 wide', 10.5, c602.ink, 'middle', '700'),
  somSLine(250, 360, 350, 360, c602.sep, 1.4), somSTxt(300, 354, 'y = 0', 10.5, c602.mid, 'middle'),
  somSLine(240, 318.4, 380, 318.4, c602.red, 2.2, '6 3'), somSTxt(452, 322, 'NA ybar 42.7777778', 11, c602.red, 'start', '700'),
  somSRect(460, 60, 200, 150, c602.panel, c602.sep, 1.6, 8),
  somSTxt(560, 84, 'transform to STEEL', 11.5, c602.tealInk, 'middle', '700'),
  somSTxt(560, 106, 'n = 20, timber 100 -&gt; 5', 11, c602.ink, 'middle', '600'),
  somSTxt(560, 128, 'I_tr 4926111.1111 mm⁴', 11, c602.ink, 'middle', '600'),
  somSTxt(560, 150, 'M 6: steel-unit 154.9565806', 10.5, c602.ink, 'middle', '600'),
  somSTxt(560, 170, 'timber actual = /20', 10.5, c602.teal, 'middle', '600'),
  somSTxt(560, 190, '= 7.7478290 MPa', 11, c602.teal, 'middle', '700'),
])

/* F5 — the WS7 superposed stress block. */
const somSF5 = (): string => somSSvg(680, 340, 'The eccentric-axial superposition: the centric 8.3333333 MPa adds the bending plus-minus 15 MPa giving corner stresses 23.3333333 and minus 6.6666667 MPa', [
  somSRect(60, 70, 26, 200, c602.panel, c602.sep, 1.6), somSTxt(73, 58, '120×200', 10.5, c602.mid, 'middle'),
  somSLine(100, 170, 620, 170, c602.sep, 1.2, '4 4'), somSTxt(360, 158, 'the centroidal axis', 10.5, c602.mid, 'middle'),
  somSRect(110, 140, 440, 60, c602.teal, c602.teal, 1, 4), somSTxt(330, 130, 'axial: +8.3333333 everywhere (P 200 kN / A 24000)', 11, c602.tealInk, 'middle', '700'),
  somSPoly([[110, 170], [550, 140]], c602.amber, 2.4), somSPoly([[110, 170], [550, 200]], c602.amber, 2.4),
  somSTxt(330, 216, 'bending: ±15.0 at the fibres (M 12 kN·m)', 11, c602.amber, 'middle', '700'),
  somSTxt(590, 140, '+23.3333333', 11.5, c602.teal, 'middle', '700'), somSTxt(590, 208, '−6.6666667', 11.5, c602.red, 'middle', '700'),
  somSRect(80, 244, 520, 60, '#e2e8f0', c602.amber, 1.8, 8),
  somSTxt(340, 268, 'superposition is legal while the material stays linear-elastic', 11.5, c602.ink, 'middle', '600'),
  somSTxt(340, 290, 'the negative corner is the tension warning — the kern (F6) prices it', 11, c602.ink, 'middle'),
])

/* F6 — the kern card. */
const somSF6 = (): string => somSSvg(680, 300, 'The kern of the 120 by 200 rectangle: a centric load may drift 33.3333333 mm, one sixth of the depth, before any tension fibre appears', [
  somSRect(150, 60, 120, 200, c602.panel, c602.sep, 1.6),
  somSCirc(210, 160, 56, '#e2e8f0', c602.amber, 2, '5 3'),
  somSDot(210, 160, c602.ink, 4.5), somSTxt(210, 186, 'kern', 11, c602.ink, 'middle', '700'),
  somSDot(286, 160, c602.red, 4.5), somSTxt(320, 148, 'e = 33.3333333', 11, c602.red, 'start', '700'),
  somSTxt(320, 166, '= h/6 (the edge)', 10.5, c602.mid, 'start'),
  somSRect(420, 70, 230, 180, c602.panel, c602.sep, 1.6, 8),
  somSTxt(535, 96, 'the kern discipline', 11.5, c602.tealInk, 'middle', '700'),
  somSTxt(535, 120, 'e_k = Z/A = (I/c)/A', 11.5, c602.ink, 'middle', '600'),
  somSTxt(535, 144, '= 8.0e5 / 24000 mm', 11, c602.ink, 'middle', '600'),
  somSTxt(535, 168, '= 33.3333333 mm', 11.5, c602.teal, 'middle', '700'),
  somSTxt(535, 196, 'inside: every fibre', 10.5, c602.ink, 'middle'),
  somSTxt(535, 214, 'stays compressed', 10.5, c602.ink, 'middle'),
  somSTxt(340, 286, 'masonry and concrete columns live entirely inside their kerns', 11, c602.mid, 'middle'),
])

export const lessonSom602: Lesson = {
  id: 'som-section-modulus-beam-design',
  number: '6.2',
  title: 'Section Modulus and Beam Design',
  concepts: ['section modulus', 'allowable stress design', 'transformed section', 'modular ratio', 'eccentric axial loading', 'kern of a section', 'hollow vs solid sections', 'weight economy'],
  objectives: [
    'Use S = I/c as the one-number design instrument of the flexure formula',
    'Size a beam from an allowable stress and check the seat honestly',
    'Transform multi-material sections with the modular ratio n = E2/E1',
    'Superpose axial + bending stress and price the kern (no-tension zone)',
  ],
  prerequisites: ['som-flexure-formula-earned'],
  sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'heading', text: 'From formula to instrument' },
    { kind: 'para', text: 'Seat 6.1 earned the flexure formula the honest way — from the strain geometry, through Hooke, to equilibrium — and priced stresses on two witnesses. This seat turns that formula into the working instrument of the whole design world. The insight is bookkeeping, not new physics: in σ = M·c/I, the section supplies the ratio I/c and the load supplies M, so a section can be summarised by ONE number, the SECTION MODULUS S = I/c, and the worst bending stress is always σ_max = M/S. Everything a catalogue, a code book, or an exam table says about a beam section is a promise about S. This seat reads that promise, designs against it, and then extends it three times — to sections made of several materials, to members loaded axially AND in bending, and to the honest question of where the load may sit before tension appears.' },
    { kind: 'para', text: 'The word design deserves its own sentence. Analysis asks: given the beam, what is the stress? Design asks the reverse: given the stress we permit, what section do we need? The two share every formula, but the design direction adds an institution — the ALLOWABLE STRESS σ_allow, the strength the material offers divided by the factor of safety the application demands. For this seat the register is σ_allow = 165 MPa, a sane working number for structural steel well below the library\u2019s carried σ_y = 250 MPa. The design flow is then four steps — find the governing M, divide by σ_allow to get the REQUIRED modulus, seat a real section whose S meets it, and re-run the check honestly. Figure F1 is the flow, and every witness of this seat walks all four steps with engine-pinned numbers.' },
    { kind: 'figure', caption: 'Figure F1 — the allowable-stress design flow: M → S_req → seat → check, the loop every real beam passes through.', svg: somSF1() },
    { kind: 'para', text: 'Figure F1 is worth memorising as a SHAPE, not a formula. The governing moment M comes from the diagram craft of chapter 5 — for our carried specimen that is the 18 kN·m peak of the single-load road (and the four-point evolution\u2019s constant 12 kN·m plateau, when the pure-bending stretch is the governed one). The division M/σ_allow is dimensional honesty in action: newton-metres over megapascals lands in cubic millimetres, exactly the unit a section table quotes. The seat step is where engineering judgement lives — many sections clear S_req, and the designer weighs weight, depth limits, cost and connection practicality. The check step is the culture of this book: the seat is not done until the ACTUAL S, not the hoped-for one, is divided back into M.' },
    { kind: 'callout', tone: 'insight', title: 'Why one number works', text: 'Every rectangle of depth h and width b has S = bh²/6; every solid circle has S = πd³/32; every catalogue shape lists its S once. The flexure formula never changes — the SECTION changes, and S is how it reports itself. When a code book says a W-shape \u201chas S = 1,140,000 mm³\u201d, it has done the I/c division for you, and the whole design flow of Figure F1 runs on that quoted number without ever opening the geometry.' },
    { kind: 'terms', items: [
      { term: 'section modulus S', def: 'the section\u2019s bending summary S = I/c: the extreme-fibre distance divided into the second moment of area, quoted in mm³; σ_max = M/S' },
      { term: 'allowable stress σ_allow', def: 'the stress a design permits: the material strength divided by the factor of safety (this seat\u2019s register: 165 MPa against a 250 MPa yield)' },
      { term: 'required modulus S_req', def: 'the modulus a member must offer: S_req = M/σ_allow — the number the catalogue is searched against' },
      { term: 'transformed section', def: 'an equivalent single-material section for a member made of several materials: each material\u2019s width is scaled by the modular ratio so one E drives the flexure formula' },
      { term: 'modular ratio n', def: 'the stiffness quotient n = E₂/E₁ (here 20 for steel over timber); widths divide by n when transforming into the stiffer material\u2019s units' },
      { term: 'eccentric axial loading', def: 'a compressive (or tensile) force applied off the centroid — it superposes a uniform P/A stress with a bending M = P·e stress' },
      { term: 'kern (of a section)', def: 'the zone around the centroid within which a compressive load may act without producing any tension fibre: e_k = Z/A, which is h/6 for a rectangle' },
      { term: 'weight economy', def: 'the honest per-kilogram comparison of sections: modulus PER AREA (S/A, quoted in mm) prices how much bending capability each kilogram buys' },
    ] },
    { kind: 'heading', text: 'WS4: the section-modulus design witness' },
    { kind: 'para', text: 'The witness is the 6.1 rectangle carried over — 120 mm wide, 200 mm deep, E = 200 GPa — now read through its modulus. The second moment is I_z = 8.0e-5 m⁴ = 80.0e6 mm⁴ (the engine\u2019s pinned value; note 8.0e-5 m⁴ × 10¹² = 8.0e7 mm⁴ = 80.0e6 mm⁴ — write it as 80.0e6 mm⁴ and never 80.0e7) and the extreme-fibre distance is c = 100 mm, so S = I/c = 8.0e-4 m³ = 8.0e5 mm³. The rectangle identity S = bh²/6 confirms both roads: 0.12 × 0.2²/6 = 8.0e-4 m³ to every decimal. Now the identity check this seat lives for: at the carried peak M = 18 kN·m, σ = M/S = 18000/8.0e-4 = 22.5 MPa — EXACTLY the σ_max seat 6.1 read through σ = Mc/I. Two roads, one number: the modulus is nothing new, it is the flexure formula reorganised around the section.' },
    { kind: 'para', text: 'Where does the catalogue enter? In practice the designer does NOT compute I for a rolled steel joist — the manufacturer has already divided I by c and printed S in a table, in cm³ or 10³ mm³. The skill being taught here is reading that table against a brief: convert M into the same units (kN·m and MPa give S_req directly in 10³ mm³ — divide M in N·mm by σ in N/mm²), scan the column, and shortlist every section whose S clears S_req. Then the tie-breakers — weight per metre, flange thickness for bolted connections, the depth the architecture allows — do the real choosing. The exam world compresses this into a single row of the table printed at the back of the paper; the muscle is the same either way, and WS4 exercises it on a section simple enough to check by hand.' },
    { kind: 'para', text: 'The design brief now drives the same section\u2019s arithmetic backward. Given σ_allow = 165 MPa and the governing M = 18 kN·m, the member must offer S_req = M/σ_allow = 18000/165e6 = 1.0909e-4 m³ = 109090.9091 mm³. A rectangle is wanted at width b = 80 mm, so the depth follows from S = bh²/6 rearranged: h_req = √(6·S_req/b) = √(6 × 109090.9091/80) = 90.4534 mm. Nobody stocks a 90.4534 — the SEAT is the engineering act: choose h = 92 mm, recompute honestly, S = 80 × 92²/6 = 112853.3333 mm³, and the actual stress σ = 18000/1.1285333e-4 = 159.4990548 MPa, which clears 165 with a 5.5009452 MPa margin (3.3339 percent under). Figure F2 draws the whole story: the dashed h_req line, the seated bar above it, the check ledger on the right.' },
    { kind: 'figure', caption: 'Figure F2 — the WS4 seat: h_req = 90.4534 mm seats as h = 92 mm; S lands at 112853.3333 mm³ and the stress closes at 159.4990548 MPa.', svg: somSF2() },
    { kind: 'para', text: 'Figure F2 also carries the weight ledger, and it deserves a slow read because it is the quiet economic engine of the whole subject. The seated section\u2019s area is 80 × 92 = 7360 mm², against the 120 × 200 witness\u2019s 24000 mm² — the SAME 18 kN·m carried at 159.4990548 instead of 22.5 MPa by a member 3.2608696 times lighter. Deep-and-narrow is not an aesthetic preference: S grows with h², so depth buys modulus quadratically while width buys it only linearly. The exam world prices exactly this trade — and so do real roofs, which is why joists stand on edge. The honest limit rides along: the shear check (seat 6.3\u2019s τ = VQ/It) and the deflection check (chapter 8\u2019s machinery) still owe their own verdicts; S wins the BENDING round only.' },
    { kind: 'heading', text: 'WS5: hollow against solid — the per-kilo ledger' },
    { kind: 'para', text: 'The deepest design instinct in bending is that material near the neutral axis is nearly unemployed: σ = My/I is ZERO at the axis and grows only linearly with distance, so the core of a solid section works hard for almost nothing. WS5 prices the instinct with the cleanest pair the engine offers: a solid circle d = 100 mm (A = 7853.9816 mm², I = 4908738.5212 mm⁴, S = 98174.7705 mm³) against a hollow circle of the SAME outer diameter D = 100 mm with wall t = 10 mm (d_i = 80; A = 2827.4334 mm², I = 2898119.2229 mm⁴, S = 57962.3845 mm³). At the same M = 5 kN·m the solid runs σ = 50.9295818 MPa and the hollow 86.2628418 MPa — the solid is stiffer in absolute terms, exactly as its bigger S promises.' },
    { kind: 'para', text: 'But the per-kilo ledger flips the verdict, and the flip is the lesson. Divide modulus by area: the solid offers S/A = 12.5 mm, the hollow 20.5 mm — the hollow carries 64 percent more bending capability per unit of material, while WEIGHING 36 percent of the solid (2827.4334/7853.9816). At equal weight the hollow wins the stress round decisively; at equal outer size the solid wins only when absolute stiffness, not economy, governs. Figure F3 draws the pair and their bars. The exam-world translation is direct: when a question offers a hollow section and a solid one at the same area, the hollow\u2019s bigger S/A is the intended read; when a code sets a minimum wall thickness, it is pricing the buckling and local-failure limits this book\u2019s honest-census style always names — the S/A win is real but not unconditional.' },
    { kind: 'para', text: 'The per-kilo discipline explains the most familiar silhouette in construction: the I-BEAM. Take the WS5 instinct to its logical end — push ALL the material as far from the axis as the web can hold, and connect the two flanges with just enough web to carry the shear and keep the flanges acting together. The result is a section whose S per kilo embarrasses every solid shape at the same depth: the two flanges, living at the extreme fibres where σ = My/I pays full price, do nearly all the bending work, while the thin web between them does nearly all the shear work (the seat 6.3 witness will price that split exactly: 4.3358756 MPa in the web against 1.1339091 MPa in the flange root of our own I 200×100×12/8). When a catalogue quotes an S for an I-shape, it is quoting the end point of exactly the hollow-vs-solid trade WS5 began.' },
    { kind: 'figure', caption: 'Figure F3 — the WS5 hollow-vs-solid pair: equal outer size, the hollow at 36 percent of the weight and modulus-per-area 20.5 mm against 12.5 mm.', svg: somSF3() },
    { kind: 'heading', text: 'WS6: bending members of several materials' },
    { kind: 'para', text: 'Real beams are often composites — a timber joist with a steel flitch plate, a concrete slab on a steel deck, a printed circuit board\u2019s copper on laminate. The flexure formula assumed ONE material (one E in Hooke\u2019s law), and the TRANSFORMED SECTION is the classical repair. The idea is a currency conversion: pick one material as the standard (here the steel, the stiffer), then scale every other material\u2019s WIDTH by the modular ratio so the strain compatibility and the force balance survive with a single E. If the reference E is the steel\u2019s, a width b of timber becomes b/n with n = E_steel/E_timber — the timber is softer, so it counts as less area, the exact amount that keeps its FORCE honest at the shared strain.' },
    { kind: 'para', text: 'WS6 is the engine\u2019s witness: a timber beam 100 mm wide × 160 mm deep with a steel plate 100 × 10 mm bonded to its BOTTOM face; E_t = 10 GPa, E_s = 200 GPa, so n = 20. Transformed to steel units the timber becomes 100/20 = 5 mm wide (A = 800 mm², centroid at y = 90 mm from the bottom) and the plate stays 100 × 10 (A = 1000 mm², centroid y = 5 mm). The composite centroid lands at ȳ = 42.7777778 mm from the bottom — pulled DOWN toward the plate, because steel counts twenty times per millimetre of width. The transformed second moment is I_tr = 4926111.1111 mm⁴. At M = 6 kN·m the steel-unit top-fibre stress reads 154.9565806 MPa, and the actual timber stress is that number DIVIDED BY n: 7.7478290 MPa — the plate\u2019s bottom fibre carries 52.1033044 MPa. Figure F4 draws the geometry and the two-stress story: one strain diagram, two stress scales.' },
    { kind: 'figure', caption: 'Figure F4 — the WS6 transformed section: timber → 5 mm wide, plate stays 100 mm; the NA drops to 42.7777778 mm and the two materials read stress on different scales.', svg: somSF4() },
    { kind: 'para', text: 'The transformed section rewards one habit above all: keep the STRAIN diagram sacred. Both materials share the same linear strain field ε = κ·y (they are bonded — no slip), so the strain read at any fibre is common property; each material converts with its OWN E. That is why the timber stress is the steel-unit reading divided by n, and why the plate — sitting far from the axis in the transformed section — punches above its area. The exam trap is the reverse conversion: if the section had been transformed to TIMBER units, the steel widths would multiply by n, and the final stresses must still land on the same physical numbers. Sanity-check direction: the stiffer material, being closer to behaving like the reference, needs the smaller width change; the softer one compresses dramatically. And the honest limit: the bond must actually deliver that strain compatibility — glue and shear connectors are 6.3\u2019s shear-flow customers.' },
    { kind: 'para', text: 'The several-materials world also carries its own honest census of WHERE the method applies. It assumes linear elasticity in every material (no yielding anywhere, or the shared strain field breaks), it assumes the bond holds (the slip case becomes a partially-composite problem with its own reduced-strength machinery, outside this shelf\u2019s register), and it assumes the section stays plane — the 6.1 geometry, unbroken. Within those limits the method is exact, and its footprint in the exam halls is wide: flitch beams, bonded plates, bimetallic strips, reinforced-concrete T-beams in their uncracked regime — all are WS6 with the numbers changed. The pinned rhythm is always the same four beats: choose the reference material, scale the widths, relocate the centroid, take the transformed I. Every beat is bookkeeping; only the strain diagram is physics, and it never changes.' },
    { kind: 'example', title: 'WS6 walked by the modular ratio', steps: [
      'Split: transform, locate the NA, take I, read the two stresses.',
      'Take: n = E_s/E_t = 200/10 = 20; timber width 100/20 = 5 mm; the plate unchanged at 100 mm.',
      'Take: ȳ = (800 × 90 + 1000 × 5)/1800 = 42.7777778 mm from the bottom; I_tr = 4926111.1111 mm⁴ (parallel-axis on both parts).',
      'Take: at M 6 kN·m the steel-unit top fibre: σ = 6000 × 0.1272222/4.9261107e-6 = 154.9565806 MPa.',
      'Check: the timber is IN that top region — its actual stress is the steel-unit read ÷ n: 7.7478290 MPa; the plate bottom fibre reads 52.1033044 MPa.',
      'Hence: one strain field, two stress scales — the transformed section keeps the bookkeeping honest while the materials differ by a factor of twenty.'],
      answer: 'ȳ = 42.7777778 mm; I_tr = 4926111.1111 mm⁴; timber 7.7478290 MPa (the steel-unit 154.9565806 ÷ 20); plate 52.1033044 MPa at M 6 kN·m.' },
    { kind: 'heading', text: 'WS7: eccentric axial loading and the kern' },
    { kind: 'para', text: 'Columns rarely enjoy perfectly centric loads, and the repair is superposition: a force P applied at eccentricity e is EQUIVALENT to a centric P plus a bending couple M = P·e. The stress field is then the sum of the two familiar fields — the uniform P/A and the linear ±Mc/I. WS7 runs the engine\u2019s numbers on the carried 120 × 200 rectangle as a short column: P = 200 kN centric gives σ_P = 200000/0.024 = 8.3333333 MPa of uniform compression; adding M = 12 kN·m contributes ±15.0 MPa at the fibres, so the corners read +23.3333333 MPa (compression, the loaded side) and −6.6666667 MPa — the minus sign is a TENSION fibre on the far side. Figure F5 draws the block and the sum.' },
    { kind: 'para', text: 'That tension corner generalises into the seat\u2019s last instrument, the KERN: the zone around the centroid inside which a compressive load produces NO tension anywhere. For the rectangle it is the h/6 × b/6 diamond at the centre: e_k = Z/A = (I/c)/A = 8.0e-4/0.024 = 0.0333333 m = 33.3333333 mm, exactly h/6. Load inside the kern — as WS7\u2019s sibling check at e = 20 mm does (bend ±5.0, corners +13.3333333/+3.3333333, still all compression) — and every fibre stays compressed; drift past it and a tension skin opens. The institution that cares is masonry and unreinforced concrete, materials strong in compression and nearly absent in tension: their columns and arches are designed to keep the resultant INSIDE the kern. Figure F6 is the card, and the exam register prices the h/6 rule directly.' },
    { kind: 'para', text: 'The kern also closes the loop with WS4\u2019s modulus in an elegant way worth naming. The kern formula e_k = Z/A uses the SAME Z = I/c the design flow uses — the modulus is not only the stress converter of the catalogue but also the eccentricity ruler of the column. For a solid circle the kern is d/8; for the hollow sections WS5 celebrated, the kern SHRINKS toward the wall ring (less area near the axis to anchor the compression), which is one honest price the tube pays for its per-kilo win: beautiful in bending, touchier under eccentric load. The exam register loves exactly this cross-reading — a section chosen for its S, then checked for its kern, in one question — and the pinned numbers of both witnesses are already in your hand.' },
    { kind: 'figure', caption: 'Figure F5 — eccentric axial superposition on the 120×200: +8.3333333 MPa uniform ± 15.0 bending lands the corners at +23.3333333 and −6.6666667 MPa.', svg: somSF5() },
    { kind: 'figure', caption: 'Figure F6 — the kern card: e_k = Z/A = 33.3333333 mm = h/6 for the rectangle; inside it, no fibre feels tension.', svg: somSF6() },
    { kind: 'example', title: 'WS7 walked by superposition', steps: [
      'Split: the centric field, the couple field, the corner sum, the kern read.',
      'Take: σ_P = P/A = 200000/0.024 = 8.3333333 MPa compression everywhere.',
      'Take: the couple M = 12 kN·m bends ±Mc/I = ±15.0 MPa at the 100 mm fibres.',
      'Take: corners +23.3333333 MPa (compression) and −6.6666667 MPa (tension) — the far side has opened.',
      'Check: the load\u2019s effective eccentricity e = M/P = 12/200 = 0.06 m = 60 mm EXCEEDS the kern 33.3333333 mm — the tension was predictable from the kern alone.',
      'Hence: the kern is the one-look instrument — 60 > 33.3333333 said tension before any stress was summed.'],
      answer: 'Corners +23.3333333 / −6.6666667 MPa; the tension corner was predicted by e = 60 mm > kern 33.3333333 mm.' },
    { kind: 'table', caption: 'The seat 6.2 witness ledger (every number engine-pinned, pin_check_sm6.py 141 GREEN)', head: ['quantity', 'WS4 (S design)', 'WS5 (hollow/solid)', 'WS6 (transformed)', 'WS7 (kern)'], rows: [
      ['section', 'rectangle 120×200; seat 80×92', 'solid d 100 vs hollow D 100 t 10', 'timber 100×160 + plate 100×10', 'rectangle 120×200'],
      ['key constants', 'S 8.0e5 mm³; S_req 109090.9091', 'S 98174.7705 / 57962.3845 mm³', 'n 20; I_tr 4926111.1111 mm⁴', 'A 24000 mm²; I 80.0e6 mm⁴'],
      ['governing load', 'M 18 kN·m, σ_allow 165 MPa', 'M 5 kN·m', 'M 6 kN·m', 'P 200 kN + M 12 kN·m'],
      ['headline reads', 'σ 159.4990548 ≤ 165; area 7360 (3.2608696×)', 'σ 50.9295818 / 86.2628418 MPa', 'ȳ 42.7777778; timber 7.7478290; plate 52.1033044', '+23.3333333 / −6.6666667 MPa'],
      ['economy read', 'S/A 12.5 → per-kilo discipline', 'S/A 12.5 / 20.5 mm; weight 36%', 'strain shared, stress scaled by n', 'kern e_k 33.3333333 mm = h/6'],
    ] },
    { kind: 'table', caption: 'The four instruments at a glance — what each extends, and the identity that runs it', head: ['instrument', 'extends', 'the identity', 'the trap it kills'], rows: [
      ['section modulus S = I/c', 'the flexure formula as a catalogue number', 'σ_max = M/S (the 22.5 identity)', 're-deriving I for every check'],
      ['per-kilo ledger S/A', 'weight economy of sections', 'S/A 12.5 vs 20.5 mm (WS5)', 'confusing absolute stiffness with economy'],
      ['transformed section', 'several materials under one E', 'timber stress = steel-unit ÷ n', 'forgetting the width scaling b/n'],
      ['kern Z/A', 'eccentric axial loading', 'e_k = h/6 for rectangles', 'letting a compression-only material feel tension'],
    ] },
    { kind: 'heading', text: 'The design voice: what this seat buys' },
    { kind: 'para', text: 'Step back and the seat\u2019s four witnesses form one argument. The modulus S = I/c compresses a section\u2019s bending worth into one catalogue number (WS4); the per-kilo ledger S/A tells you which sections are worth their weight (WS5); the transformed section extends the same modulus arithmetic across materials that Hooke\u2019s one-E assumption had frozen out (WS6); and the kern prices where a load may sit before the compression-only assumption collapses (WS7). Every one of them is the 6.1 flexure formula seen from the designer\u2019s chair — no new physics, one new institution per witness. The exam halls test the same four instruments under time pressure, and the shortcuts are exactly the pinned identities: S = bh²/6 for rectangles, σ = M/S both roads, timber stress = steel-unit/n, kern = h/6.' },
    { kind: 'para', text: 'The honest census closes the seat the way the shelf always does. The bending round is won by S — but the SAME beam still owes the shear check (seat 6.3\u2019s τ = VQ/(It), which will show the web carrying what the flanges shed), the deflection check (chapter 8), and the stability check for the slender cases (chapter 9\u2019s Euler world). A design that cleared 165 MPa in bending and failed in shear or deflection is not mostly right — it is wrong, and the culture of this book is to name which verdict is still owed. What this seat GUARANTEES is narrower and stronger: the bending arithmetic, on any section, in any material mix, with the load\u2019s eccentricity priced — is now a four-step loop you can run, check, and defend.' },
    { kind: 'para', text: 'One more habit deserves planting before the seat closes: WRITE THE UNITS THROUGH THE ARITHMETIC. Every drift this shelf\u2019s ledgers ever caught — and the engine\u2019s own corrections this chapter banked are the proof — came from a unit left implicit: a moment quoted in kN·m fed to a modulus in m³, a section constant quoted in mm⁴ against a metre-based c, an 80.0e6 mm⁴ written as 80.0e7 because a decimal slipped in the exponent. The pinned roundings of this seat are quoted to seven decimals precisely so that a drift of ANY size is visible: 109090.9091 mm³, 159.4990548 MPa, 42.7777778 mm, 33.3333333 mm — each number is a fingerprint, and the verifier re-computes every one. In the exam hall the same discipline is worth marks per minute: carry the units, and the wrong road announces itself before the answer does.' },
    { kind: 'exercises', title: 'Seat 6.2 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Compute S for the WS4 rectangle (120 × 200 mm) two roads — I/c and bh²/6 — and confirm the identity.',
          solution: ['Split: the two roads, then the identity.',
            'Take: road one — I = 80.0e6 mm⁴, c = 100 mm, S = 80.0e6/100 = 8.0e5 mm³.',
            'Take: road two — S = bh²/6 = 120 × 200²/6 = 120 × 40000/6 = 8.0e5 mm³.',
            'Check: identical to every digit — the rectangle identity holds (it is I/c written out).',
            'Check: the unit chain too — bh²/6 has mm × mm² = mm³, the modulus\u2019s own unit, so no conversion was ever owed and the two roads must agree by construction before any digit is compared.',
            'Hence: S = 8.0e5 mm³ = 8.0e-4 m³, one section one number — the identity the whole catalogue world rides.'],
          answer: 'S = 8.0e5 mm³ both roads — I/c and bh²/6 agree exactly.' },
        { q: 'At the carried peak M = 18 kN·m, read σ_max through S and confirm it equals seat 6.1\u2019s Mc/I read.',
          solution: ['Split: the S road, then the 6.1 comparison.',
            'Take: σ = M/S = 18000/8.0e-4 = 22.5 MPa.',
            'Take: seat 6.1 read σ_max = Mc/I = 18000 × 0.1/8.0e-5 = 22.5 MPa.',
            'Check: the two roads are algebraically the same expression re-bracketed — 22.5 both ways.',
            'Hence: S = I/c is the flexure formula with the section factored out.'],
          answer: 'σ_max = 22.5 MPa by both roads — the modulus identity confirmed.' },
        { q: 'The WS5 solid circle (d = 100 mm) carries M = 5 kN·m. Read σ_max from its S.',
          solution: ['Split: S first, then the stress.',
            'Take: S = 98174.7705 mm³ = 9.81747705e-5 m³ (engine-pinned).',
            'Take: σ = M/S = 5000/9.81747705e-5 = 50.9295818 MPa.',
            'Check: against the Mc/I road: I = 4908738.5212 mm⁴, c = 50 mm — the same 50.9295818.',
            'Hence: σ_max = 50.9295818 MPa — the catalogue number at work.'],
          answer: 'σ_max = 50.9295818 MPa.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Design a rectangular section at b = 60 mm for the brief (M = 18 kN·m, σ_allow = 165 MPa): find h_req, seat a stock depth, and run the check.',
          solution: ['Split: S_req, h_req, the seat, the check.',
            'Take: S_req = M/σ_allow = 18000/165e6 = 1.0909e-4 m³ = 109090.9091 mm³.',
            'Take: h_req = √(6·S_req/b) = √(6 × 109090.9091/60) = √10909.0909 = 104.4466 mm.',
            'Take: seat the stock depth h = 106 mm: S = 60 × 106²/6 = 112360 mm³.',
            'Check: σ = 18000/1.1236e-4 = 160.1993592 MPa ≤ 165 — closes with margin.',
            'Hence: h_req 104.4466 → seat 106; σ 160.1993592 MPa, the loop run honestly.'],
          answer: 'h_req = 104.4466 mm; seated h 106 gives S 112360 mm³ and σ = 160.1993592 MPa ≤ 165.' },
        { q: 'Find the kern of a square 100 × 100 mm column and say what load drift it tolerates.',
          solution: ['Split: Z, A, the quotient, the read.',
            'Take: Z = bh²/6 = 100 × 100²/6 = 166666.6667 mm³.',
            'Take: A = 10000 mm²; e_k = Z/A = 166666.6667/10000 = 16.6666667 mm.',
            'Check: the rectangle rule e_k = h/6 = 100/6 = 16.6666667 — both roads agree.',
            'Hence: the load may drift 16.6666667 mm (h/6) before any tension fibre appears.'],
          answer: 'e_k = 16.6666667 mm = h/6 — the kern is the h/6 × h/6 diamond.' },
        { q: 'On the WS4 seat (b 80, h 92), quantify the design margin against σ_allow — and why the margin exists at all.',
          solution: ['Split: the margin, the percent, the cause.',
            'Take: margin = 165 − 159.4990548 = 5.5009452 MPa.',
            'Take: percent = 5.5009452/165 = 3.3339 percent under the allowable.',
            'Take: the margin exists because stock depths are discrete — h jumped from 90.4534 to 92.',
            'Check: at h = 90.5 the stress would sit at ~165 exactly; discreteness bought the slack.',
            'Hence: the seat closes 3.3339 percent under — the honest cost of catalogues.'],
          answer: 'Margin 5.5009452 MPa (3.3339 percent under) — the price of a discrete stock depth.',
          figures: [{ caption: 'The WS4 seat check: S_req 109090.9091 against the seated 112853.3333 mm³ — the bar clears the requirement line (S1).', svg: somSSvg(560, 190, 'Seat check bar chart: required modulus 109090.9091 against seated modulus 112853.3333 cubic millimetres', [somSLine(60, 150, 520, 150, c602.sep, 1.4), somSTxt(290, 172, 'the seat clears the requirement — margin 3.3339 percent', 11, c602.mid, 'middle'), somSRect(100, 70, 140, 80, c602.panel, c602.red, 1.8), somSTxt(170, 60, 'S_req 109090.9091', 11, c602.red, 'middle', '700'), somSRect(300, 58, 160, 92, c602.amber, c602.ink, 1.8), somSTxt(380, 48, 'S seated 112853.3333', 11, c602.ink, 'middle', '700'), somSTxt(380, 110, 'σ 159.4990548', 10.5, c602.tealInk, 'middle', '600'), somSLine(60, 40, 520, 40, c602.teal, 1.6, '5 3'), somSTxt(60, 32, 'the allow line: σ 165', 10.5, c602.teal, 'start', '700')]) }] },
      ] },
      { level: 'L3', questions: [
        { q: 'The WS6 composite carries M = 12 kN·m (double the witness). Read the steel-unit top stress and the actual timber stress.',
          solution: ['Split: linearity first, then the n-division.',
            'Take: the steel-unit read scales linearly: 2 × 154.9565806 = 309.9131612 MPa.',
            'Take: the timber\u2019s actual stress = steel-unit ÷ n = 309.9131612/20 = 15.4956581 MPa.',
            'Check: the plate bottom fibre doubles the same way: 2 × 52.1033044 = 104.2066088 MPa.',
            'Check: all readings remain in the elastic range — the linear superposition is legal.',
            'Hence: timber 15.4956581 MPa; plate 104.2066088 MPa at M 12 kN·m.'],
          answer: 'Steel-unit top 309.9131612; timber actual 15.4956581 MPa; plate 104.2066088 MPa.' },
        { q: 'Price the WS5 pair per kilo: how much more bending capability does the hollow offer per unit area, and at what weight fraction?',
          solution: ['Split: the S ratio, the S/A ratio, the weight fraction.',
            'Take: absolute S ratio = 98174.7705/57962.3845 = 1.6937669 — the solid leads absolutely.',
            'Take: S/A = 98174.7705/7853.9816 = 12.5 mm vs 57962.3845/2827.4334 = 20.5 mm.',
            'Take: weight fraction = 2827.4334/7853.9816 = 0.36 — the hollow is 36 percent of the solid.',
            'Check: per kilo the hollow offers 20.5/12.5 = 1.64 times the modulus per unit material.',
            'Hence: the hollow loses the absolute round, wins the per-kilo round 64 percent at 36 percent weight.'],
          answer: 'S/A 20.5 vs 12.5 mm (1.64× per unit material) at 36 percent of the weight — economy belongs to the hollow.',
          figures: [{ caption: 'The WS5 per-kilo bars: modulus per area 12.5 (solid) vs 20.5 mm (hollow) — the hollow\u2019s bar stands taller on 36 percent of the material (S2).', svg: somSSvg(560, 190, 'Per-kilo modulus bars: solid 12.5 versus hollow 20.5 millimetres of modulus per area', [somSLine(60, 150, 520, 150, c602.sep, 1.4), somSRect(120, 106, 120, 44, c602.panel, c602.sep, 1.8), somSTxt(180, 96, 'solid S/A 12.5', 11, c602.ink, 'middle', '700'), somSRect(320, 76, 120, 74, c602.amber, c602.ink, 1.8), somSTxt(380, 66, 'hollow S/A 20.5', 11, c602.ink, 'middle', '700'), somSTxt(380, 120, 'at 36% weight', 10.5, c602.teal, 'middle', '600'), somSTxt(290, 172, 'per unit of material, the hollow wins 1.64×', 11, c602.mid, 'middle')]) }] },
      ] },
      { level: 'L4', questions: [
        { q: 'The 120 × 200 column takes P = 100 kN centric with M = 24 kN·m. Read both corner stresses.',
          solution: ['Split: the uniform field, the bending field, the corners.',
            'Take: σ_P = P/A = 100000/0.024 = 4.1666667 MPa compression.',
            'Take: bend = Mc/I = 24000 × 0.1/8.0e-5 = 30.0 MPa at the fibres.',
            'Take: corners = 4.1666667 ± 30.0 → +34.1666667 MPa and −25.8333333 MPa.',
            'Check: M/P = 24/100 = 0.24 m = 240 mm — far outside the kern 33.3333333 mm, so tension was certain.',
            'Hence: +34.1666667 / −25.8333333 MPa — a bending-dominated column.'],
          answer: 'Corners +34.1666667 MPa and −25.8333333 MPa; e = 240 mm ≫ kern 33.3333333 mm.' },
        { q: 'P = 200 kN acts at e = 20 mm on the same column. Show every fibre stays compressed — by the kern first, then by the sum.',
          solution: ['Split: the kern verdict, then the numeric confirmation.',
            'Take: kern read — e = 20 mm < e_k = 33.3333333 mm, so NO tension is possible.',
            'Take: M = P·e = 200000 × 0.02 = 4000 N·m; bend = 4000 × 0.1/8.0e-5 = 5.0 MPa.',
            'Take: corners = 8.3333333 ± 5.0 → +13.3333333 / +3.3333333 MPa — all positive compression.',
            'Check: both roads agree — the kern predicted the sign before any arithmetic.',
            'Hence: +13.3333333 / +3.3333333 MPa, compression-only — the load sits inside the kern.'],
          answer: 'Corners +13.3333333 / +3.3333333 MPa — compression everywhere, as the kern (20 < 33.3333333 mm) promised.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Check the WS6 steel plate against the 250 MPa yield at M = 12 kN·m, and state the honest limit the transformed section assumes.',
          solution: ['Split: the doubled stress, the margin, the assumption.',
            'Take: plate bottom fibre at M 12 = 2 × 52.1033044 = 104.2066088 MPa.',
            'Take: margin to yield = 250 − 104.2066088 = 145.7933912 MPa — comfortable.',
            'Take: the assumption — the bond delivers FULL strain compatibility (no slip).',
            'Check: slip would invalidate the shared strain diagram — the transformed section\u2019s whole premise.',
            'Hence: 104.2066088 MPa against 250 — the steel is fine; the GLUE is the honest limit, and 6.3\u2019s shear flow prices it.'],
          answer: 'Plate 104.2066088 MPa (margin 145.7933912); the assumed limit is perfect bond — priced by shear flow in seat 6.3.' },
        { q: 'The WS4 seated section (80 × 92): what moment drives it exactly to σ_allow, and what headroom does the seat carry over the 18 kN·m brief?',
          solution: ['Split: invert the design equation, then the margin.',
            'Take: M_allow = σ_allow × S = 165e6 × 1.1285333e-4 = 18620.8 N·m = 18.6208 kN·m.',
            'Take: headroom = 18.6208 − 18 = 0.6208 kN·m (3.4 percent over the brief).',
            'Check: consistent with the stress read — 159.4990548 is 3.3339 percent under 165.',
            'Check: both percent reads agree because σ = M/S is linear in M.',
            'Hence: the seat carries M up to 18.6208 kN·m — 0.6208 kN·m of honest headroom.'],
          answer: 'M_allow = 18.6208 kN·m; headroom 0.6208 kN·m over the brief.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Capstone: for the WS4 seat, compute the safety factor on yield (250 MPa) and assemble the honest verdict — what this seat\u2019s check does and does not guarantee.',
          solution: ['Split: the factor, the margin, the verdict\u2019s boundary.',
            'Take: SF = σ_y/σ_actual = 250/159.4990548 = 1.5674074 on yield.',
            'Take: the yield margin = 250 − 159.4990548 = 90.5009452 MPa.',
            'Take: the seat also cleared σ_allow = 165 with margin 5.5009452 — the DESIGN factor is the 250/165 ≈ 1.52 the code already spent.',
            'Check: the verdict\u2019s boundary — bending ONLY; shear (6.3), deflection (ch. 8) and stability (ch. 9) still owe their own verdicts.',
            'Hence: SF 1.5674074 on yield, the bending verdict closed — the member is bending-honest, and the remaining checks are named, not assumed.'],
          answer: 'SF = 1.5674074 on yield (margin 90.5009452 MPa); the guarantee is bending-only — shear, deflection and stability are separate verdicts.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Seat 6.2 check', items: [
      { q: 'The section modulus S of the 120 × 200 rectangle reads 8.0e5 mm³ because —',
        options: ['S = bh³/12 — the full second moment, not a modulus', 'S = b·h/2 — half the area times the depth', 'S = I/c = 80.0e6 mm⁴ / 100 mm — the extreme-fibre distance divided into the second moment', 'S = A·c — the first moment of the whole section about its own axis', 'S = bh²/4 — the rectangle\u2019s plastic modulus'],
        answer: 2,
        explain: 'The modulus is DEFINED as I/c: 80.0e6 mm⁴ over the 100 mm extreme fibre gives 8.0e5 mm³, and the rectangle identity S = bh²/6 = 120 × 40000/6 confirms it. bh³/12 is I itself (no division by c); b·h/2 is an area, dimensionally wrong for mm³-per-mm; A·c is the FIRST moment, which vanishes about the centroid; bh²/4 is the PLASTIC modulus, a different (yield-collapse) instrument.' },
      { q: 'The design brief M = 18 kN·m at σ_allow = 165 MPa needs a modulus of —',
        options: ['109090.9091 mm³ — S_req = M/σ_allow, the newton-metres over megapascals landing in cubic millimetres', '22.5e5 mm³ — the witness S scaled by the moment', '8.0e5 mm³ — the witness rectangle already qualifies', '1.0909e4 mm³ — a thousandth of the honest quotient', '165e3 mm³ — the allowable times the span'],
        answer: 0,
        explain: 'S_req = M/σ_allow = 18000 N·m / 165e6 Pa = 1.0909e-4 m³ = 109090.9091 mm³ — the units chain is the check (N·m/Pa = m³). 22.5e5 confuses the stress read with the modulus need; the witness 8.0e5 fails the brief (its σ would be 22.5 > 165 at M 18 only because 18 kN·m is the SAME brief — check: 18000/8e-4 = 22.5 MPa > 165, so the witness does NOT qualify); the two small options scramble the decimal chain.' },
      { q: 'In the WS6 transformed section, the actual timber stress at the top fibre is —',
        options: ['154.9565806 MPa — the timber reads the steel-unit stress directly', '3099.131612 MPa — the steel-unit read times n', '0.775 MPa — the steel-unit read divided by n squared', '77.478290 MPa — the steel-unit read halved, a guess dressed as a conversion', '7.7478290 MPa — the steel-unit 154.9565806 divided by n = 20, because the timber converts stress with its own smaller E at the shared strain'],
        answer: 4,
        explain: 'The bond enforces ONE strain field; stress = E × strain, and the transformed-section arithmetic ran with E_steel, so timber readings divide by n = E_s/E_t = 20: 154.9565806/20 = 7.7478290 MPa. Reading steel-unit stress directly ignores the stiffness difference; multiplying by n doubles down the wrong way; the n² and half guesses have no mechanical parent.' },
      { q: 'The kern of the 120 × 200 rectangle is 33.3333333 mm because —',
        options: ['the centroid sits a third of the way down any rectangle', 'the first moment Q at the centroid is maximal there', 'the plastic modulus divided by the area gives h/4', 'the section modulus divided by the area gives Z/A = h/6, the eccentricity at which the extreme-fibre bending stress exactly equals the uniform P/A compression', 'h/6 is a code-book constant independent of the section'],
        answer: 3,
        explain: 'Tension first appears when P·e·c/I exceeds P/A — solving P·e·c/I = P/A gives e = I/(A·c) = Z/A = 8.0e-4/0.024 = 33.3333333 mm = h/6 for the rectangle. The centroid position and Q-at-centroid are real facts but idle here; Z/A with the PLASTIC modulus gives h/4, a different instrument; h/6 is a DERIVED result for rectangles (other sections kern differently — circles kern d/8).' },
      { q: 'At equal outer diameter, the hollow section (D 100, t 10) beats the solid (d 100) in the design sense because —',
        options: ['it is stiffer in absolute terms — bigger I and bigger S', 'it carries the same stress at the same M, so nothing differs', 'hollow sections never fail — the absent core eliminates every failure mode', 'the wall thickness removes the shear-carrying core that limits solid sections', 'its per-kilo ledger wins: S/A 20.5 vs 12.5 mm — 1.64× the modulus per unit material at 36 percent of the weight'],
        answer: 4,
        explain: 'The hollow\u2019s S/A = 57962.3845/2827.4334 = 20.5 mm against the solid\u2019s 12.5 mm — per kilogram of material it buys 1.64× the bending capability, which is why tubes span roof trusses. The solid IS stiffer absolutely (S 98174.7705 vs 57962.3845), so option 1 states the losing side; option 2 ignores the stress reads 50.9295818 vs 86.2628418; shear still needs checking in tubes (6.3); and every failure mode — buckling, local wall crippling, shear — remains alive in hollow sections.' },
    ] },
  ],
}
