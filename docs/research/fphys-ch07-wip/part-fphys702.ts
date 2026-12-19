import type { Lesson } from '../../../src/data/library/types'

// Seat 7.2 · 'The Cubic Arithmetic' · helper family 7B (f7B / g7B / fphys7B / *7b)
// — names disjoint from every sibling seat's helpers (7.1 owns *7a … 7.11 owns *7k;
//   ch.6 used fpA–fpG / pa–pg / fphysA–G), per the chapter contract.

const f7B = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g7B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphys7B = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const t7b = (x: number, y: number, s: string, size = 13, color = f7B.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g7B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const t7bw = (x: number, y: number, s: string, size = 13, color = f7B.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g7B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const l7b = (x1: number, y1: number, x2: number, y2: number, color = f7B.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const b7b = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const c7b = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const a7b = (x1: number, y1: number, x2: number, y2: number, color = f7B.ink, w = 1.8, dash = ''): string =>
  l7b(x1, y1, x2, y2, color, w, dash) + c7b(x2, y2, 3.5, color)
const d7b = (cx: number, cy: number, fill = f7B.orange, r = 4.5): string => c7b(cx, cy, r, fill)

/* Figure 1 geometry — the efficiency ladder as three vertical bars on one baseline:
 * bar heights scale 74.05% to 230 px (sc 162.5, bcc 211.1, fcc 230), mid-green /
 * teal / amber fills, value labels ('52.36% ≈ 52.4' and kin) seated above each bar
 * clear of the grid, census sub-labels under the baseline, gridlines at 25 / 50 / 75
 * with left-edge tick text, and a teal verdict line under the panel. */

/* Figure 2 geometry — the radius relations as three panels: a simple-cubic face
 * square with the edge highlighted and halved; a bcc cube wireframe with the body
 * diagonal dashed and its corner-to-centre half solid; an fcc face square with the
 * face diagonal dashed and its corner-to-face-centre half solid. Each panel carries
 * a pill chip whose width is computed from its label (r = a/2 = 0.500a, r = √3a/4 =
 * 0.4330a, r = a/(2√2) = 0.3536a) and a one-line verdict; a teal box banks the row. */

/* Figure 3 geometry — the alpha-polonium density walk as a five-row ledger (edge in
 * pm, pm-to-cm conversion, cubed volume, one-atom mass over N_A, the quotient) with
 * a vertical amber arrow down the left margin and a teal verdict box adding r = a/2
 * = 168 pm read off the same edge. */

/* Figure 4 geometry — the void-fraction map: three horizontal bars of equal length,
 * the filled fraction in solid green with its label inside-left and the empty
 * remainder in the pale panel fill with its label at the right end — 47.6 / 32.0 /
 * 26.0 percent — closed by a teal verdict line on the hole census ahead. */

export const lessonFphys7B: Lesson = {
  id: 'pchem-cubic-arithmetic',
  number: '7.2',
  title: 'The Cubic Arithmetic',
  concepts: ['packing efficiency: the filled fraction of the cell', 'PE(simple cubic) = π/6 = 52.36% ≈ 52.4 with 47.6% void', 'PE(bcc) = π√3/8 = 68.02% ≈ 68.0 with 32.0% void', 'PE(fcc / ccp) = π/(3√2) = 74.05% ≈ 74.0 with 26.0% void', 'radius relations: r = a/2 = 0.500a, r = √3a/4 = 0.4330a, r = a/(2√2) = 0.3536a', 'densities from the arithmetic: α-Po 9.16 g cm⁻³, Ca 1.53 g cm⁻³, Ag 10.5 g cm⁻³', 'the simple-cubic hypothesis falsified: nickel 2.23 against measured 8.90'],
  objectives: [
    'Compute the packing efficiency of each cubic cell from its census and its touch line — π/6 = 52.36% ≈ 52.4 for simple cubic, π√3/8 = 68.02% ≈ 68.0 for bcc, and π/(3√2) = 74.05% ≈ 74.0 for fcc — and quote the matching void fractions 47.6, 32.0 and 26.0 percent.',
    'Derive and use the three radius relations r = a/2 = 0.500a, r = √3a/4 = 0.4330a and r = a/(2√2) = 0.3536a, converting a measured edge into an atomic radius and back.',
    'Run the density walk end to end — census z, pm-to-cm conversion, cell volume a³, cell mass zM ÷ N_A, the quotient — reproducing the register values for α-polonium (9.16 g cm⁻³), calcium (1.53 g cm⁻³) and silver (10.5 g cm⁻³).',
    'Falsify a structure hypothesis with the same arithmetic: nickel proposed as simple cubic predicts 2.23 g cm⁻³ against a measured 8.90 g cm⁻³, and the factor of four is the fcc census speaking.',
    'Read the efficiency ladder 52.4 → 68.0 → 74.0 as physics, not trivia: coordination, void space and the close-packed ceiling that the ionic lessons of this chapter will price sphere by sphere.',
  ],
  prerequisites: ['pchem-unit-cell-grammar', 'pchem-catalysis-registers'],
  sources: ['openstax-chemistry-2e', 'school-solid-state-register'],
  blocks: [
    { kind: 'heading', text: 'Packing Efficiency: the Filled Fraction of the Cell' },
    { kind: 'para', text: 'The previous lesson built the grammar: cells, shares, the census that prices corner, edge, face and body positions into whole atoms per cell. This lesson puts numbers where the grammar was qualitative and asks the question a grocer asks every morning: how much of the box do the oranges actually fill? The answer is called the PACKING EFFICIENCY — the fraction of a unit cell’s volume that the spherical particles themselves occupy — and it is the single most quoted number in the solid-state chapter. Every structure in this book competes on it: metals choose their lattices by it, ionic crystals size their holes by its complement, and the whole hierarchy from loose to dense packing that runs through this chapter is measured on this one scale. The definition is deceptively simple. Take one unit cell; add up the volumes of the spheres that belong to it by the census — z spheres in all; divide by the cell’s own volume. Three numbers enter the arithmetic: the count z from the contribution census, the radius r from the touch-line geometry of the previous lesson, and the cell edge a that links them. Nothing else is needed, and everything else in the quantitative chapter — densities, hole sizes, radius ratios — is billed against the result.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-7-2-oranges.webp', alt: 'A wooden crate packed with identical oranges arranged in neat offset layers, each orange settled into the hollow between two oranges of the layer beneath, viewed from above', caption: 'grocers discovered packing efficiency long before crystallographers did: identical oranges dumped into a crate settle into offset layers, each fruit resting in the hollow between two fruits of the layer beneath — the closest-packed arrangement that books roughly three-quarters of the space, and the physical model for the 74.0 percent ceiling this lesson derives from the face-centred cubic cell.' },
    { kind: 'para', text: 'The crate in the image above is the lesson’s physical anchor, and it deserves a slow look. Poured at random, the oranges would settle into whichever local hollows they find first — and what they find, overwhelmingly, is the offset arrangement: each layer sits in the gaps of the layer below, fruit above hollow, hollow above fruit. Stack them instead in neat squared columns, one orange directly above another, and the crate visibly loosens — more air, more bruising, fewer fruit per box. The grocer’s two stacks are the lesson’s two extremes: the squared stack is the geometry of the simple cubic cell, the offset stack is the geometry of closest packing, and the difference between them is not a detail of fruit handling but a four-to-one ratio in leftover air that this lesson will compute exactly — 47.6 percent void against 26.0 percent void. Spheres are not oranges, but the arithmetic does not care: identical spheres in a gravitational field or in a chemical bond find the same economies, which is why the metals census of the previous lesson kept pointing at twelve neighbours and why the numbers in this lesson keep landing near the crate’s three-quarters.' },
    { kind: 'para', text: 'Set the definition down formally before computing anything. The packing efficiency (also called the packing fraction or the volume occupied) is PE = (z × the volume of one sphere) ÷ (the volume of the unit cell), where z is the number of spheres the census assigns to the cell and the sphere volume is the familiar four-thirds π r cubed. Its complement — one hundred percent minus the packing efficiency — is the VOID FRACTION, the share of the cell left empty, and the two numbers always move together: quote one and you have quoted both. The efficiency is a pure number, a ratio of two volumes, so the units of the edge cancel — but only if the same edge generates both volumes, which is exactly where the touch-line relations of the previous lesson enter. Each cubic cell touches along its own line (the edge for simple cubic, the body diagonal for bcc, the face diagonal for fcc), and each touch line converts the edge a into the radius r. Substitute that relation into the sphere volume, divide by a cubed, and every cell-specific detail falls away, leaving a closed-form constant: a multiple of π, the same for every simple-cubic crystal regardless of element. Three cells, three constants — the rest of this lesson computes them and then cashes them for densities.' },
    { kind: 'callout', tone: 'insight', title: 'One ratio, three constants, no exceptions', text: 'Notice what the packing arithmetic does NOT depend on: the element, the atomic mass, the temperature, the electronic structure. Once the cell is cubic and the particles are identical spheres touching along the touch line, the efficiency is pure geometry — π/6 for simple cubic, π√3/8 for bcc, π/(3√2) for fcc — identical for polonium, iron and copper alike. That is why the register can bank one ladder of constants for the whole periodic table, and why a measured density that disagrees with the geometry is information about the STRUCTURE, never about the arithmetic. The same divorce of geometry from chemistry returns later: the radius-ratio census sizes ionic holes with exactly these cubic constants.' },
    { kind: 'heading', text: 'The Three Packing Efficiencies' },
    { kind: 'para', text: 'Begin with the loosest rung. The simple cubic cell carries one sphere per cell (the census: 8 corners × 1/8 = 1) and touches along its edge, so a = 2r and r = a/2 = 0.500a. The sphere volume is (4/3)π(a/2)³ = (4/3)π a³/8 = πa³/6. The cell volume is a³. The quotient is π/6 = 0.5236 — a packing efficiency of 52.36 percent, quoted everywhere as ≈ 52.4 — and the void fraction, the complement, is 47.64 ≈ 47.6 percent. Read that number physically: in a simple-cubic crystal nearly half the volume is empty space. No metal chooses this arrangement if it can avoid it — the previous lesson noted that α-polonium is the lone metallic exception — and the reason is now a number: almost half the cell is air, the coordination count is a meagre six, and every atom hangs by contacts along the cell edges only. The efficiency and the coordination number tell the same story twice, which is a habit worth forming early: in this chapter every structural fact has a second witness in the arithmetic.' },
    { kind: 'para', text: 'The body-centred rung climbs by contact, not by census alone. The bcc cell carries two spheres per cell (8 corners × 1/8 = 1, plus the body centre × 1) and touches along the body diagonal: the corner-to-centre line spans two radii, and the full diagonal measures √3 a, so (√3/2) a = 2r and r = √3a/4 = 0.4330a. Two spheres of that radius fill 2 × (4/3)π(√3a/4)³ = 2 × (4/3)π × 3√3 a³/64 = π√3 a³/8. Divide by a³: the efficiency is π√3/8 = 0.6802 — 68.02 percent, quoted as ≈ 68.0 — and the void fraction falls to 32.0 percent. Two structural changes did all the work: the count rose from one sphere to two, and the touch line moved from the edge to the diagonal, which let the same edge shelter spheres of radius 0.4330a instead of 0.500a — smaller relative spheres, but more of them, and the empty share dropped by more than fifteen percentage points. The eight-contact coordination number of the previous lesson and this 68.0 belong to the same physics: the body-centre atom bought four neighbours above and four below at the price of leaving its own layer’s edges slack.' },
    { kind: 'figure', caption: 'the three packing efficiencies as one ladder: simple cubic π/6 = 52.36% ≈ 52.4, body-centred π√3/8 = 68.02% ≈ 68.0, face-centred π/(3√2) = 74.05% ≈ 74.0 — bar heights on one scale, with the census and radius relation printed under each rung and the void fraction waiting as the complement of each bar.', svg: fphys7B(680, 396, 'Packing efficiency ladder: three vertical bars for simple cubic at 52.36 percent, body centred at 68.02 percent and face centred at 74.05 percent, with census labels beneath each bar and a verdict line', [
      t7b(340, 26, 'the three packing efficiencies — the cubic ladder', 15, f7B.ink, 'middle', '700'),
      t7b(340, 46, 'filled fraction of the cell volume, from the census and the touch line', 11.5, f7B.tealInk, 'middle'),
      l7b(80, 252.3, 640, 252.3, f7B.sep, 1, '4 4'), t7b(72, 256, '25', 10.5, f7B.tealInk, 'end'),
      l7b(80, 174.5, 640, 174.5, f7B.sep, 1, '4 4'), t7b(72, 178.5, '50', 10.5, f7B.tealInk, 'end'),
      l7b(80, 96.8, 640, 96.8, f7B.sep, 1, '4 4'), t7b(72, 100.8, '75', 10.5, f7B.tealInk, 'end'),
      l7b(80, 330, 640, 330, f7B.ink, 2.2),
      b7b(145, 167.5, 90, 162.5, f7B.mid, f7B.ink, 3),
      t7b(190, 155, '52.36% ≈ 52.4', 12.5, f7B.ink, 'middle', '700'),
      b7b(315, 118.9, 90, 211.1, f7B.teal, f7B.tealInk, 3),
      t7b(360, 107, '68.02% ≈ 68.0', 12.5, f7B.tealInk, 'middle', '700'),
      b7b(485, 100, 90, 230, f7B.amber, f7B.orange, 3),
      t7b(530, 88, '74.05% ≈ 74.0', 12.5, f7B.orange, 'middle', '700'),
      t7b(190, 352, 'simple cubic', 12.5, f7B.ink, 'middle', '700'),
      t7b(360, 352, 'body-centred', 12.5, f7B.ink, 'middle', '700'),
      t7b(530, 352, 'face-centred (ccp)', 12.5, f7B.ink, 'middle', '700'),
      t7b(190, 370, 'z = 1 · r = a/2 = 0.500a', 11, f7B.tealInk, 'middle'),
      t7b(360, 370, 'z = 2 · r = 0.4330a', 11, f7B.tealInk, 'middle'),
      t7b(530, 370, 'z = 4 · r = 0.3536a', 11, f7B.tealInk, 'middle'),
      t7b(340, 388, 'the ladder climbs 52.4 → 68.0 → 74.0 — and 74.0 is the ceiling for identical spheres', 12, f7B.tealInk, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'The bars in the figure above are the lesson’s headline, and the third bar has not yet been earned — the face-centred efficiency needs a derivation of its own, which this lesson performs in full below. But read the two earned bars against each other first, because the comparison is the physics. The climb from 52.4 to 68.0 cost one interior atom and a change of touch line; the further climb to 74.0 costs six face sites and a still smaller relative radius, 0.3536a — and yet the cell ends up fuller, not emptier, because four spheres in the same edge-length cube simply overpower the shrinkage. That inversion (smaller spheres, fuller cell) is the single most counter-intuitive result in the chapter, and it is worth memorising as a slogan: close packing is bought with MORE spheres of SMALLER relative size, never with bigger spheres. The ladder also fixes an order of preference that metals obey in reality: given the choice, atoms fall into the densest arrangement available, which is why the metals census of the previous lesson listed simple cubic as a rarity of one element and closest packing as the arrangement of roughly two-thirds of all metals.' },
    { kind: 'callout', tone: 'warn', title: 'Efficiency slips that cost marks', text: 'Slip one: quoting the VOID fraction as the efficiency — 47.6, 32.0 and 26.0 are the empty shares; the efficiencies are their complements 52.4, 68.0 and 74.0, and the examiner reads a quoted 47.6 percent packing efficiency as a definition not learnt. Slip two: rounding before the quotient — compute π/6 = 0.5236 then convert to 52.36 ≈ 52.4; rounding the sphere volume early lands on 52.5 or 51.9 and loses the method mark. Slip three: carrying the wrong radius relation across cells — using 0.500a for bcc or 0.4330a for fcc poisons every downstream number, because the radius relation is the only cell-specific input. Slip four: quoting 74.0 for the hexagonal close-packed arrangement as if it were a DIFFERENT number — hcp shares the closest-packed ceiling 74.05 with fcc, as a later lesson verifies sphere for sphere; the two structures differ in stacking sequence, not in density.' },
    { kind: 'heading', text: 'The Radius Relations' },
    { kind: 'para', text: 'Everything in the packing arithmetic flows through one set of three ratios, so bank them cleanly before any density walk. The relations come straight from the touch lines of the previous lesson, one Pythagoras run each. Simple cubic touches along the edge: a = 2r, so r = a/2 = 0.500a. Body-centred cubic touches along the body diagonal, which measures √3 a for a cube; the contact runs over its first half, corner to centre, so (√3/2)a = 2r and r = √3a/4 = 0.4330a (a four-decimal witness: 0.4330). Face-centred cubic touches along the face diagonal, which measures √2 a; the contact runs corner to face centre over its half, so (√2/2)a = 2r, giving r = a/√2 ÷ 2 = a/(2√2) = 0.3536a (and 0.3536 is the four-decimal form to carry). Two habits make these ratios usable rather than decorative: quote them to four decimals (0.4330, 0.3536) because density walks amplify small errors through the cube, and always re-derive rather than recall — each is one square-root identity away from its touch line, and the re-derivation is the check that the right cell is being priced.' },
    { kind: 'figure', caption: 'the three radius relations read off their touch lines: simple cubic r = a/2 = 0.500a along the edge, body-centred r = √3a/4 = 0.4330a along half the body diagonal, face-centred r = a/(2√2) = 0.3536a along half the face diagonal — one Pythagoras run per cell, four decimals each, the only cell-specific inputs the packing arithmetic needs.', svg: fphys7B(680, 430, 'Radius relations in three panels: simple cubic edge halved, body centred cube with body diagonal half marked, face centred face diagonal half marked, each with a pill label for the radius relation', [
      t7b(340, 26, 'the radius relations — r from a, one touch line per cell', 15, f7B.ink, 'middle', '700'),
      b7b(28, 56, 204, 264, f7B.white, f7B.sep, 6),
      t7b(130, 80, 'simple cubic', 13, f7B.mid, 'middle', '700'),
      l7b(80, 130, 180, 130, f7B.ink, 2), l7b(180, 130, 180, 230, f7B.ink, 2), l7b(180, 230, 80, 230, f7B.ink, 2), l7b(80, 230, 80, 130, f7B.ink, 2),
      l7b(80, 130, 180, 130, f7B.amber, 4.5),
      d7b(80, 130, f7B.mid), d7b(180, 130, f7B.mid), d7b(180, 230, f7B.mid), d7b(80, 230, f7B.mid),
      d7b(130, 130, f7B.orange),
      l7b(80, 258, 180, 258, f7B.orange, 1.2), l7b(80, 252, 80, 264, f7B.orange, 1.2), l7b(130, 252, 130, 264, f7B.orange, 1.2), l7b(180, 252, 180, 264, f7B.orange, 1.2),
      t7b(130, 282, 'edge = 2r — corners touch along it', 11, f7B.ink, 'middle'),
      b7b(56, 292, 148, 20, f7B.panel, f7B.amber, 9),
      t7b(130, 306, 'r = a/2 = 0.500a', 11, f7B.ink, 'middle', '700'),
      b7b(238, 56, 204, 264, f7B.white, f7B.sep, 6),
      t7b(340, 80, 'body-centred', 13, f7B.tealInk, 'middle', '700'),
      l7b(288, 130, 368, 130, f7B.ink, 2), l7b(368, 130, 368, 210, f7B.ink, 2), l7b(368, 210, 288, 210, f7B.ink, 2), l7b(288, 210, 288, 130, f7B.ink, 2),
      l7b(300, 118, 380, 118, f7B.teal, 1.4), l7b(380, 118, 380, 198, f7B.teal, 1.4), l7b(380, 198, 300, 198, f7B.teal, 1.4), l7b(300, 198, 300, 118, f7B.teal, 1.4),
      l7b(288, 130, 300, 118, f7B.teal, 1.4), l7b(368, 130, 380, 118, f7B.teal, 1.4), l7b(368, 210, 380, 198, f7B.teal, 1.4), l7b(288, 210, 300, 198, f7B.teal, 1.4),
      l7b(288, 210, 380, 118, f7B.amber, 1.8, '5 4'),
      l7b(288, 210, 334, 164, f7B.orange, 4),
      c7b(334, 164, 6, f7B.tealInk),
      d7b(288, 210, f7B.mid), d7b(380, 118, f7B.mid), d7b(380, 198, f7B.mid), d7b(300, 198, f7B.mid), d7b(300, 118, f7B.mid), d7b(368, 130, f7B.mid), d7b(368, 210, f7B.mid), d7b(288, 130, f7B.mid),
      t7b(340, 238, 'body diagonal √3a — touch on its half', 11, f7B.ink, 'middle'),
      t7b(340, 256, '(√3/2)a = 2r', 11, f7B.ink, 'middle'),
      b7b(264, 292, 152, 20, f7B.panel, f7B.teal, 9),
      t7b(340, 306, 'r = √3a/4 = 0.4330a', 11, f7B.ink, 'middle', '700'),
      b7b(448, 56, 204, 264, f7B.white, f7B.sep, 6),
      t7b(550, 80, 'face-centred', 13, f7B.amber, 'middle', '700'),
      l7b(498, 130, 598, 130, f7B.ink, 2), l7b(598, 130, 598, 230, f7B.ink, 2), l7b(598, 230, 498, 230, f7B.ink, 2), l7b(498, 230, 498, 130, f7B.ink, 2),
      l7b(498, 130, 598, 230, f7B.amber, 1.8, '5 4'),
      l7b(498, 130, 548, 180, f7B.orange, 4),
      d7b(548, 180, f7B.mid, 6),
      d7b(498, 130, f7B.mid), d7b(598, 130, f7B.mid), d7b(598, 230, f7B.mid), d7b(498, 230, f7B.mid),
      t7b(550, 252, 'face diagonal √2a — touch on its half', 11, f7B.ink, 'middle'),
      t7b(550, 270, '(√2/2)a = 2r', 11, f7B.ink, 'middle'),
      b7b(470, 292, 160, 20, f7B.panel, f7B.orange, 9),
      t7b(550, 306, 'r = a/(2√2) = 0.3536a', 11, f7B.ink, 'middle', '700'),
      b7b(90, 340, 500, 56, f7B.panel, f7B.teal, 6),
      t7b(340, 364, 'smaller relative spheres, fuller cell: 0.500a → 0.4330a → 0.3536a', 12.5, f7B.ink, 'middle', '700'),
      t7b(340, 384, 'the shrink is paid for by the census: 1 → 2 → 4 spheres per cell', 11.5, f7B.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The figure above puts the three relations on one drawing, and its third panel explains the inversion that the efficiency ladder set up. In the face-centred cell the touch line has moved to the SHORTEST available diagonal — the face diagonal, shorter than the body diagonal — so the radius the edge can afford shrinks to 0.3536a, the smallest of the three. Small relative spheres would seem to mean less filled volume, yet the face-centred cell is the fullest of all: the same cube now carries four spheres (eight corner shares plus six half-face shares) instead of two, and four spheres at 0.3536a outweigh two at 0.4330a and one at 0.500a by a margin the derivation below prices exactly. The panels also show why the relations cannot be swapped: each touch line is drawn on its own cell, and mixing them — pricing an fcc cell with the body diagonal, or a bcc cell with the edge — is the commonest source of wrong efficiencies in examination scripts. One cell, one touch line, one ratio: the discipline is three lines long and saves every downstream number.' },
    { kind: 'para', text: 'Before the derivation, cash the relations once in their easiest direction — edge to radius — because the same three moves return with interest in the density walks. Given a measured edge, the radius is one division away: a simple-cubic edge of 336 pm means r = 336 ÷ 2 = 168 pm; a face-centred edge of 558.8 pm means r = 558.8 ÷ 2.8284 = 197.6 pm; a face-centred edge of 409 pm means r = 409 ÷ 2.8284 = 144.6 pm. The reverse direction is just as useful and slightly subtler: given a tabulated radius, multiply to recover the edge (r × 2 for simple cubic, r × 2√2 for face-centred), which is how a predicted cell edge is checked against a diffraction measurement. Notice what the middle relation, 0.4330a, implies about body-centred metals: their nearest neighbours lie FARTHER apart than their own cell edges are long — the touch line 0.866a of the previous lesson exceeds the edge a — so bcc crystals look loose in photographs precisely because their contact network runs diagonally through the cell while the edge carries no contact at all. Every one of these readings is the radius relation speaking.' },
    { kind: 'heading', text: 'The fcc Packing Efficiency, Derived' },
    { kind: 'derivation', title: 'Packing efficiency of the face-centred cubic cell, step by step', statement: 'The face-centred cubic cell is the closest-packed rung of the cubic ladder, and its efficiency is the number every later lesson quotes as the ceiling. The derivation runs the full template — census, touch line, cube, sum, quotient — and ends on a closed-form constant: π divided by three root two. The simple-cubic and body-centred efficiencies (π/6 and π√3/8) are the same template with a one-sphere and a two-sphere census, already computed above; this derivation earns the third bar honestly, one auditable step at a time.', steps: [
      { label: 'Census the cell', explanation: 'Eight corner atoms at 1/8 each and six face atoms at 1/2 each — the contribution census of the previous lesson, applied and summed.', formula: 'z = 8 \\times \\tfrac{1}{8} + 6 \\times \\tfrac{1}{2} = 1 + 3 = 4' },
      { label: 'Seat the touch line', explanation: 'In fcc the corner atom touches the face-centre atom along the face diagonal, which measures √2 a; the contact spans two radii over the diagonal’s first half, corner to face centre.', formula: 'a\\sqrt{2} = 4r \\quad\\Rightarrow\\quad r = \\frac{a}{2\\sqrt{2}} = 0.3536\\,a' },
      { label: 'Cube the radius relation', explanation: 'The sphere volume needs r cubed, so cube the relation first — the denominator doubles the root’s power and the algebra must be exact, not rounded.', formula: 'r^{3} = \\left(\\frac{a}{2\\sqrt{2}}\\right)^{3} = \\frac{a^{3}}{8 \\times 2\\sqrt{2}} = \\frac{a^{3}}{16\\sqrt{2}}' },
      { label: 'Sum the sphere volumes', explanation: 'Four spheres, each four-thirds π times the cubed radius — the count from step one multiplies the volume from step three, and the product simplifies to a single fraction of a cubed.', formula: '4 \\times \\frac{4}{3}\\pi r^{3} = \\frac{16\\pi}{3} \\times \\frac{a^{3}}{16\\sqrt{2}} = \\frac{\\pi\\,a^{3}}{3\\sqrt{2}}' },
      { label: 'Divide by the cell volume', explanation: 'The cell is a cube of edge a, so its volume is a cubed; the quotient cancels a cubed entirely, leaving the closed-form constant — no edge, no element, pure geometry.', formula: '\\text{PE} = \\frac{\\pi a^{3} / (3\\sqrt{2})}{a^{3}} = \\frac{\\pi}{3\\sqrt{2}} = 0.7405' },
      { label: 'Convert to a percentage', explanation: 'Multiply by one hundred and quote both the exact figure and the register rounding — and take the complement to bank the void fraction in the same breath.', formula: '\\text{PE} = 0.7405 \\times 100\\% = 74.05\\% \\approx 74.0\\% \\quad (\\text{void} = 26.0\\%)' },
    ], result: 'PE(fcc) = π/(3√2) = 74.05% ≈ 74.0, void 26.0 — the closest-packed ceiling of the cubic ladder, earned from the census z = 4 and the face-diagonal touch line alone; the same template with z = 1, r = a/2 gives π/6 = 52.4 and with z = 2, r = √3a/4 gives π√3/8 = 68.0.' },
    { kind: 'para', text: 'The derivation is worth memorising as a PROCEDURE rather than a result, because the procedure is reused verbatim twice more in this lesson’s exercises and once more in the density section. Its five moves — census, touch line, cube the relation, sum the sphere volumes, divide by a cubed — contain exactly one place where a cell-specific decision is made (the touch line in step two) and one place where census discipline enters (step one); everything else is bookkeeping that no cell can alter. That is also why the result deserves its rounding discipline: the exact quotient π/(3√2) evaluates to 0.74048, which converts to 74.048 percent and is quoted in every register as 74.05 ≈ 74.0 — and the void fraction 25.95 is quoted as 26.0. Quote the four-significant form when the argument needs precision and the rounded form when the argument needs memory; never quote 74 for bcc or 68 for fcc, since the two constants differ by six full percentage points and no rounding survives that confusion.' },
    { kind: 'para', text: 'With the ceiling earned, the three void fractions can be read as a family rather than as three loose numbers. Simple cubic leaves 47.6 percent of its cell empty — nearly half; body-centred leaves 32.0; face-centred leaves 26.0. The gaps between the rungs (15.6 points from sc to bcc, 6.0 from bcc to fcc) say something structural: the first climb is cheap, bought with one interior atom and a diagonal touch line, while the second climb is expensive, bought only by rebuilding the whole cell around face sites — which is why some metals compromise on bcc (iron among them at the right temperatures) rather than pay the full close-packed price. The void fraction is also, literally, where the rest of this chapter lives: those empty percentages are not dead space but the HOLES in which smaller ions can sit, and the ionic lessons ahead will size those holes — tetrahedral and octahedral — directly from the geometry this lesson has priced. The figure below banks the three complements on one map so the family reads at a glance.' },
    { kind: 'figure', caption: 'the void-fraction map — the empty share of each cubic cell: simple cubic 47.6 percent void, body-centred 32.0 percent void, face-centred 26.0 percent void; the filled segment of each bar carries the packing efficiency of this lesson and the pale remainder is the hole space the ionic lessons ahead will price.', svg: fphys7B(680, 310, 'Void fraction map: three horizontal bars showing filled fractions 52.4, 68.0 and 74.0 percent in green with void remainders 47.6, 32.0 and 26.0 percent in pale panel fill, with a verdict line on the hole census', [
      t7b(340, 26, 'the void-fraction map — the empty share of each cell', 15, f7B.ink, 'middle', '700'),
      t7b(96, 78, 'simple cubic', 12.5, f7B.ink, 'end', '700'),
      b7b(110, 62, 220, 30, f7B.mid, f7B.ink, 3),
      b7b(330, 62, 200, 30, f7B.panel2, f7B.sep, 3),
      t7bw(220, 81, 'filled 52.4%', 11.5, f7B.white, 'middle', '700'),
      t7b(430, 81, 'void 47.6%', 11.5, f7B.ink, 'middle', '700'),
      t7b(96, 138, 'body-centred', 12.5, f7B.ink, 'end', '700'),
      b7b(110, 122, 285, 30, f7B.teal, f7B.tealInk, 3),
      b7b(395, 122, 135, 30, f7B.panel2, f7B.sep, 3),
      t7bw(252, 141, 'filled 68.0%', 11.5, f7B.white, 'middle', '700'),
      t7b(462, 141, 'void 32.0%', 11.5, f7B.ink, 'middle', '700'),
      t7b(96, 198, 'face-centred', 12.5, f7B.ink, 'end', '700'),
      b7b(110, 182, 311, 30, f7B.amber, f7B.orange, 3),
      b7b(421, 182, 109, 30, f7B.panel2, f7B.sep, 3),
      t7bw(265, 201, 'filled 74.0%', 11.5, f7B.white, 'middle', '700'),
      t7b(475, 201, 'void 26.0%', 11.5, f7B.ink, 'middle', '700'),
      l7b(110, 228, 530, 228, f7B.ink, 1.6),
      t7b(110, 246, '0%', 10.5, f7B.tealInk, 'middle'), t7b(320, 246, '50%', 10.5, f7B.tealInk, 'middle'), t7b(530, 246, '100%', 10.5, f7B.tealInk, 'middle'),
      b7b(90, 258, 560, 40, f7B.panel, f7B.teal, 6),
      t7b(370, 278, 'the pale remainders are not waste: they are the holes the ionic lessons price (7.5)', 12, f7B.ink, 'middle', '700'),
      t7b(370, 292, '26.0 percent of the closest-packed cell is the hole system tetrahedral + octahedral', 11, f7B.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The map above turns the three complements into one visual habit: every bar is a whole cell, the solid segment is where the spheres are, and the pale remainder is where everything else in this chapter happens. Fix the largest remainder first — the simple-cubic 47.6 — because it explains, better than any prose, why the structure is a periodic-table rarity: a lattice that wastes nearly half its volume can hold only a lattice whose bonding tolerates slack, and α-polonium’s is the only metallic answer on record. The body-centred 32.0 is the working compromise of the transition metals. The face-centred 26.0 is the state of the art among cubic cells, and its remainder is exactly the hole inventory — one octahedral plus two tetrahedral holes per sphere, as the void census of the radius-ratio lesson will count — that lets a rock-salt crystal pack two different ion sizes into one lattice without either ion touching its own kind. When the ionic lessons quote hole sizes as fractions of the sphere radius, the fractions come from the geometry of THIS figure’s pale remainders; nothing in the chain is new, only re-directed.' },
    { kind: 'heading', text: 'Densities from the Arithmetic' },
    { kind: 'para', text: 'The efficiency ladder becomes laboratory physics the moment a molar mass steps into the census. The master formula reads d = z M ÷ (a³ N_A): the cell holds z atoms (the census), each atom weighs M ÷ N_A grams (molar mass over Avogadro’s number), and the cell measures a³ in cubic centimetres — so the quotient is a density in grams per cubic centimetre, with the edge converted from picometres to centimetres (divide by 10¹⁰) BEFORE cubing. Every number in that formula has already been built in this chapter: z comes from the contribution census, a comes from the diffraction measurement or from the radius relation run in reverse, and the packing efficiencies of this lesson are the cross-check that the cell is what it claims to be. The table below banks the whole cubic family on one page — cell, census count, radius relation, efficiency and void fraction — because every density walk of this and the next lesson opens by quoting two of its columns.' },
    { kind: 'table', caption: 'the cubic families banked: for each cell the census count z, the radius relation that converts edge to radius, the packing efficiency derived in this lesson, and the void fraction — the five columns every density walk and every hole calculation in this chapter quotes', head: ['cell', 'atoms per cell (z)', 'radius relation', 'packing efficiency', 'void fraction'], rows: [
      ['simple cubic (sc)', '1', 'r = a/2 = 0.500a', 'π/6 = 52.36% ≈ 52.4%', '47.6%'],
      ['body-centred cubic (bcc)', '2', 'r = √3a/4 = 0.4330a', 'π√3/8 = 68.02% ≈ 68.0%', '32.0%'],
      ['face-centred cubic (fcc / ccp)', '4', 'r = a/(2√2) = 0.3536a', 'π/(3√2) = 74.05% ≈ 74.0%', '26.0%'],
    ] },
    { kind: 'para', text: 'Now run the walk that made the register. Alpha-polonium is the one simple-cubic metal, measured with edge a = 336 pm, molar mass M = 209 g mol⁻¹, and the census says z = 1. Convert the edge first: a = 336 × 10⁻¹⁰ cm = 3.36 × 10⁻⁸ cm. Cube it: the cell volume is (3.36 × 10⁻⁸)³ = 3.79 × 10⁻²³ cm³. Weigh the cell: one atom of molar mass 209 over Avogadro’s number gives m = 209 ÷ 6.022 × 10²³ = 3.47 × 10⁻²² g. Divide: d = 3.47 × 10⁻²² ÷ 3.79 × 10⁻²³ = 9.16 g cm⁻³ — the register value, and the density that certifies the cell: a simple-cubic proposal that produced 9.16 for polonium would be confirmed on the spot. The same edge also prices the radius through this lesson’s relation: r = a/2 = 336 ÷ 2 = 168 pm. Two numbers from one measurement, and both are engine-pinned: 9.16 and 168. The figure below walks the ledger row by row, and the pattern of those rows — convert, cube, weigh, divide — is identical for every cell that follows.' },
    { kind: 'figure', caption: 'the alpha-polonium density walk as a ledger: edge 336 pm converted to 3.36 × 10⁻⁸ cm, cell volume 3.79 × 10⁻²³ cm³, one-atom mass 3.47 × 10⁻²² g, and the quotient 9.16 g cm⁻³ — with the radius r = a/2 = 168 pm banked from the same edge in the verdict box.', svg: fphys7B(680, 344, 'Alpha polonium density walk: five ledger rows from edge 336 picometres to density 9.16 grams per cubic centimetre, with an arrow down the left margin and a verdict box adding radius 168 picometres', [
      t7b(340, 26, 'the α-Po density walk — one edge, two register numbers', 15, f7B.ink, 'middle', '700'),
      b7b(150, 48, 500, 44, f7B.white, f7B.sep),
      t7b(400, 68, 'edge: a = 336 pm — the measured simple-cubic cell', 13, f7B.ink, 'middle', '700'),
      t7b(400, 85, 'z = 1 (census: 8 corners × 1/8)', 11, f7B.tealInk, 'middle'),
      a7b(120, 92, 120, 132, f7B.amber, 2.5),
      b7b(150, 96, 500, 44, f7B.white, f7B.sep),
      t7b(400, 116, 'convert: a = 3.36 × 10⁻⁸ cm (1 pm = 10⁻¹⁰ cm)', 13, f7B.ink, 'middle', '700'),
      t7b(400, 133, 'convert BEFORE cubing — the pm-to-cm bookkeeping', 11, f7B.tealInk, 'middle'),
      a7b(120, 140, 120, 180, f7B.amber, 2.5),
      b7b(150, 144, 500, 44, f7B.white, f7B.sep),
      t7b(400, 164, 'volume: V = a³ = (3.36 × 10⁻⁸)³ = 3.79 × 10⁻²³ cm³', 13, f7B.ink, 'middle', '700'),
      t7b(400, 181, 'three factors of 3.36 and three of 10⁻⁸', 11, f7B.tealInk, 'middle'),
      a7b(120, 188, 120, 228, f7B.amber, 2.5),
      b7b(150, 192, 500, 44, f7B.white, f7B.sep),
      t7b(400, 212, 'mass: m = 1 × 209 ÷ 6.022 × 10²³ = 3.47 × 10⁻²² g', 13, f7B.ink, 'middle', '700'),
      t7b(400, 229, 'z = 1 sphere per cell × M ÷ N_A', 11, f7B.tealInk, 'middle'),
      a7b(120, 236, 120, 276, f7B.amber, 2.5),
      b7b(150, 240, 500, 44, f7B.panel, f7B.orange, 6),
      t7b(400, 260, 'density: d = 3.47 × 10⁻²² ÷ 3.79 × 10⁻²³ = 9.16 g cm⁻³', 13.5, f7B.ink, 'middle', '700'),
      t7b(400, 277, 'mass over volume — the register value, certified', 11, f7B.tealInk, 'middle'),
      b7b(150, 296, 500, 40, f7B.panel, f7B.teal, 6),
      t7b(400, 316, 'radius from the same edge: r = a/2 = 336 ÷ 2 = 168 pm', 12.5, f7B.ink, 'middle', '700'),
      t7b(400, 330, 'the touch line is the edge itself — the sc relation', 11, f7B.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The ledger in the figure above generalises by changing exactly one input per metal: the census z and the radius relation travel together with the cell type, while the convert-cube-weigh-divide spine never moves. Calcium changes the cell, not the spine: calcium packs face-centred cubic with measured edge a = 558.8 pm and molar mass 40.078, the census gives z = 4, and the walk returns d = 4 × 40.078 ÷ (6.022 × 10²³ × (5.588 × 10⁻⁸)³) = 1.53 g cm⁻³ with radius r = a/(2√2) = 197.6 pm — both register. Silver changes only the arithmetic’s inputs again: face-centred with edge 409 pm, the same z = 4 census, radius r = 409 ÷ 2.8284 = 144.6 pm and density 10.5 g cm⁻³. Three metals, three edges, one template — and the template is now trusted enough to run in the only direction harder than forward: given a measured density and an element, PROPOSE the cell, compute, and keep only the proposal that survives. The example below runs silver end to end as the worked template; the exercises then turn the template on a hypothesis that deserves to die.' },
    { kind: 'example', title: 'One edge, two register numbers — silver, worked end to end', steps: [
      'Set the cell: silver packs face-centred cubic with measured edge a = 409 pm. Quote the census first: z = 8 × (1/8) + 6 × (1/2) = 4 atoms per cell.',
      'Convert the edge before cubing: a = 409 pm = 4.09 × 10⁻⁸ cm, so the cell volume is V = a³ = (4.09 × 10⁻⁸)³ = 6.84 × 10⁻²³ cm³.',
      'Price the radius from the touch line: fcc touches along half the face diagonal, so r = a/(2√2) = 409 ÷ 2.8284 = 144.6 pm — the first register number.',
      'Weigh the cell: m = z × M ÷ N_A = 4 × 107.868 ÷ 6.022 × 10²³ = 7.17 × 10⁻²² g of silver per cell.',
      'Divide mass by volume: d = 7.17 × 10⁻²² ÷ 6.84 × 10⁻²³ = 10.5 g cm⁻³ — the second register number, and the density that certifies the fcc proposal.',
      'Cross-check with the efficiency: an fcc cell must fill 74.0 percent of its volume; the measured density landing on 10.5 with z = 4 and r = 144.6 pm is that efficiency wearing units.',
    ], answer: 'r = 409 ÷ (2√2) = 144.6 pm; d = 4 × 107.868 ÷ (6.022 × 10²³ × (4.09 × 10⁻⁸)³) = 10.5 g cm⁻³ — both register values from one edge and one census.' },
    { kind: 'callout', tone: 'historical', title: 'Kepler’s crates and the price of a conjecture', text: 'The question “how tightly can identical spheres pack?” is old enough to have a patron saint: in 1611 Johannes Kepler asserted that the offset, closest-packed arrangement fills about three-quarters of space and that nothing does better — his crate-of-cannonballs claim, made four centuries before the crystallography that made it physical. The assertion resisted proof for 398 years (the computer-assisted proof landed in 2014 and remains debated in form), but chemistry never waited for it: face-centred cubic and its hexagonal twin were measured at 74.05 percent by X-ray diffraction, and the grocers’ crates in the lesson’s opening image had run the experiment empirically for centuries. Barlow’s 1883 stacking diagrams — drawn for salts, not metals — are the direct ancestors of this lesson’s derivation. What Kepler guessed, the cubic arithmetic prices.' },
    { kind: 'heading', text: 'The Arithmetic Sealed' },
    { kind: 'para', text: 'Seal the lesson with its hardest use — the falsification of a structure hypothesis, which is where the arithmetic stops describing and starts deciding. Nickel presents the case: measured edge a = 352.4 pm, molar mass 58.7, measured density 8.90 g cm⁻³. A student proposes simple cubic, z = 1. Run the template honestly: a = 3.524 × 10⁻⁸ cm, cell volume (3.524 × 10⁻⁸)³ = 4.38 × 10⁻²³ cm³, cell mass 58.7 ÷ 6.022 × 10²³ = 9.75 × 10⁻²³ g, predicted density 2.23 g cm⁻³. The measured 8.90 is almost exactly FOUR times the prediction — and the factor of four is not noise, it is a census: four atoms per cell is the face-centred count, and 4 × 2.23 = 8.90 closes the books. The sc hypothesis is ruled out, nickel is certified as cubic closest-packed (the OpenStax metals census agrees, listing Ni among the CCP metals), and the density formula has done what density formulas do best: one measured number, two rival censuses, only one survivor.' },
    { kind: 'para', text: 'Recite the whole lesson as one card before moving on. The efficiencies: simple cubic π/6 = 52.36 ≈ 52.4 percent, body-centred π√3/8 = 68.02 ≈ 68.0 percent, face-centred π/(3√2) = 74.05 ≈ 74.0 percent — the ceiling for identical spheres, shared with hexagonal close packing. The void fractions, their complements: 47.6, 32.0 and 26.0 percent. The radius relations that feed every walk: r = a/2 = 0.500a, r = √3a/4 = 0.4330a, r = a/(2√2) = 0.3536a. The density template: convert the edge pm → cm, cube, weigh z atoms, divide — producing 9.16 for α-polonium (r = 168 pm), 1.53 for calcium (r = 197.6 pm), 10.5 for silver (r = 144.6 pm), and the 2.23-against-8.90 falsification for nickel. Where the chapter goes next is already visible in this card: the 26.0 percent remainder of the closest-packed cell is the hole inventory the radius-ratio lesson prices (tetrahedral and octahedral holes, radius-ratio windows, the 6:6 and 8:8 structures), and the density template returns as its own lesson with reverse runs — molar masses and edges back-computed from measured densities. Nothing later contradicts this lesson; everything later quotes it.' },
    { kind: 'para', text: 'Roll-call the numbers one final time, because they are the lesson’s witnesses and every later lesson subpoenas them by name. The efficiencies: 52.4 for simple cubic, 68.0 for body-centred, 74.0 for face-centred — with their void complements 47.6, 32.0 and 26.0. The radius factors at four decimals: 0.4330 along the body diagonal, 0.3536 along the face diagonal, with 0.500 as the edge’s own share. The density registers and the radii they carried: α-polonium 9.16 with r = 168 pm, calcium 1.53 with r = 197.6 pm, silver 10.5 with r = 144.6 pm. And the falsification that proved the template can judge as well as compute: nickel predicted at 2.23 if simple cubic, measured at 8.90, verdict fcc. Say them aloud once and the coming lessons will feel like reunions — the hole census greets the 26.0, the radius-ratio windows greet the 0.3536, and the density lesson greets the whole walk it inherits.' },
    { kind: 'callout', tone: 'exam', title: 'How examiners ask the cubic arithmetic', text: 'Four standard costumes. Costume one: derive an efficiency — the marks sit in the five derivation moves (census, touch line, cube, sum, quotient); an answer of 74.0 without the face-diagonal step is a memorised figure and scores half. Costume two: the density walk — α-Po to 9.16, Ca to 1.53, Ag to 10.5 — where the method mark lives in the pm-to-cm conversion BEFORE cubing; failing to convert costs the whole walk, not just a slip. Costume three: the hypothesis test — the nickel pattern (predict 2.23, measure 8.90, conclude z = 4) generalises to any element and any proposed z; the examiner wants the ratio measured ÷ predicted compared against candidate census ratios 1, 2, 4. Costume four: the radius relation — given an edge, produce the radius to four decimals (0.4330a, 0.3536a carry precision marks). In every costume the engine truth is fixed: 52.4, 68.0, 74.0; 47.6, 32.0, 26.0; 9.16, 1.53, 10.5 — quote the register and show the template.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'Identical spheres pack in a simple cubic cell: atoms touch along the edge, r = a/2, z = 1. What fraction of the cell’s volume do the spheres fill?',
        options: ['π/6 = 52.36% ≈ 52.4% — one sphere of radius a/2 inside a cube of edge a', 'π√3/8 = 68.02% ≈ 68.0% — the body-centred rung of the ladder', 'π/(3√2) = 74.05% ≈ 74.0% — the closest-packed ceiling', '47.6% — the share of the cell the spheres leave empty'],
        answer: 0,
        explain: 'One sphere of radius a/2 fills (4/3)π(a/2)³ = πa³/6 of the cell a³, so the efficiency is π/6 = 52.36% ≈ 52.4 (option A). Option B is the bcc efficiency with a two-sphere census, option C the fcc ceiling derived in this lesson, and option D quotes the VOID fraction — the complement 47.6% — mistaking the empty share for the filled share.' },
      { q: 'In a body-centred cubic cell the atoms touch along the body diagonal. Which radius relation follows from that touch line?',
        options: ['r = √3a/4 = 0.4330a — the contact runs over half the body diagonal, and that half spans two radii', 'r = a/2 = 0.500a — the edge is the touch line, as in simple cubic', 'r = a/(2√2) = 0.3536a — the face diagonal carries the contact, as in fcc', 'r = √3a/2 = 0.866a — the full body diagonal equals one atomic diameter'],
        answer: 0,
        explain: 'The body diagonal of a cube measures √3a, and the bcc touch line runs corner to centre over its first half: (√3/2)a = 2r, so r = √3a/4 = 0.4330a (option A). Option B is the simple-cubic edge relation, option C the face-centred face-diagonal relation, and option D halves the wrong way — the full diagonal spans four radii, not one diameter.' },
      { q: 'The step-by-step derivation of the face-centred cubic packing efficiency ends on which closed-form value?',
        options: ['π/6 — the quotient left when one sphere of radius a/2 is divided by a³', 'π/(3√2) = 74.05% ≈ 74.0% — four spheres of radius a/(2√2) over a³', 'π√3/8 — the quotient for two spheres of radius √3a/4 over a³', 'π/4 — a plausible-looking ratio that no cubic census produces'],
        answer: 1,
        explain: 'The fcc walk gives z = 4 spheres of radius a/(2√2); their total volume is 4 × (4/3)π × a³/(16√2) = πa³/(3√2), and dividing by a³ leaves π/(3√2) = 0.7405 → 74.05% ≈ 74.0 (option B). Option A is the simple-cubic constant, option C the body-centred one, and option D belongs to no cell in this chapter — a distractor built from the right symbols in the wrong census.' },
      { q: 'Alpha-polonium crystallises simple cubic with edge a = 336 pm, M = 209, z = 1. Its register density is:',
        options: ['9.16 g cm⁻³ — one atom’s mass over the cubed edge, converted pm → cm before cubing', '2.23 g cm⁻³ — the sc-hypothesis prediction for nickel, a different metal entirely', '1.53 g cm⁻³ — the calcium walk with a face-centred census z = 4', '10.5 g cm⁻³ — the silver walk with edge 409 pm'],
        answer: 0,
        explain: 'Convert a = 336 pm = 3.36 × 10⁻⁸ cm; V = a³ = 3.79 × 10⁻²³ cm³; the cell carries one atom of mass 209 ÷ 6.022 × 10²³ = 3.47 × 10⁻²² g; d = 3.47 × 10⁻²² ÷ 3.79 × 10⁻²³ = 9.16 g cm⁻³ (option A). The other three options are the register numbers of other walks in this lesson — 2.23 (nickel if simple cubic), 1.53 (calcium fcc) and 10.5 (silver fcc) — quoted to tempt cells and elements into the wrong ledger.' },
      { q: 'Nickel: measured edge a = 352.4 pm, measured density 8.90 g cm⁻³. A student proposes z = 1 (simple cubic). What does the arithmetic conclude?',
        options: ['the hypothesis is confirmed — 2.23 g cm⁻³ is close enough to 8.90 to accept', 'the edge should be remeasured before any structural conclusion is drawn', 'ruled out — z = 1 predicts 2.23 g cm⁻³, four times too light, while z = 4 (fcc) predicts 8.90 and matches', 'the density formula does not apply to transition metals like nickel'],
        answer: 2,
        explain: 'The simple-cubic census predicts d = 58.7 ÷ (6.022 × 10²³ × (3.524 × 10⁻⁸)³) = 2.23 g cm⁻³ — a quarter of the measured 8.90 — so the hypothesis fails by exactly the fcc census factor; with z = 4 the same edge and mass return 8.90 and the books close (option C). Option A ignores a fourfold discrepancy, option B evades the test the template was built to run, and option D is simply false — the density formula is the metals walk of this very lesson.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Walk the packing efficiency of the simple cubic cell from its census to its percentage: show every step from z = 1 and r = a/2 to the closed-form value, and state the void fraction.',
          solution: [
            'Census the cell: a simple cubic cell carries atoms only at its eight corners, and eight cells meet at each corner, so z = 8 × (1/8) = 1 sphere per cell.',
            'Seat the touch line: neighbouring corners touch along the cell edge, so the edge spans two radii — a = 2r, giving r = a/2 = 0.500a.',
            'Volume of the sphere: V = (4/3)πr³ = (4/3)π(a/2)³ = (4/3)π × a³/8 = πa³/6.',
            'Divide by the cell volume: PE = (πa³/6) ÷ a³ = π/6 = 0.5236, which converts to 52.36% and is quoted in the register as ≈ 52.4%.',
            'Take the complement for the void fraction: 100 − 52.36 = 47.64 ≈ 47.6% of the cell is empty space — nearly half, which is why simple cubic is the periodic table’s rarest metallic arrangement.',
          ],
          answer: 'PE(sc) = π/6 = 52.36% ≈ 52.4%; void fraction 47.6%.' },
        { q: 'Show from first principles that the body-centred cubic cell packs π√3/8 = 68.02% ≈ 68.0: begin at the census z = 2, seat the touch line on the body diagonal, and finish with the void fraction.',
          solution: [
            'Census the cell: corners contribute 8 × (1/8) = 1 atom and the body centre contributes 1 whole atom, so z = 2 spheres per cell.',
            'Seat the touch line: the body diagonal of a cube measures √3a by Pythagoras, the contact runs corner-to-centre over its first half, so (√3/2)a = 2r and r = √3a/4 = 0.4330a.',
            'Cube the relation: r³ = (√3a/4)³ = 3√3 a³/64 — cube the numerator’s √3 to 3√3 and the denominator’s 4 to 64.',
            'Sum the sphere volumes: 2 × (4/3)π × 3√3a³/64 = (8π/3) × 3√3a³/64 = π√3a³/8.',
            'Divide by a³ and convert: PE = π√3/8 = 0.6802 → 68.02%, quoted as ≈ 68.0%; the void fraction is the complement 100 − 68.02 = 31.98 ≈ 32.0%.',
            'Read the climb: one interior atom and a diagonal touch line lifted the efficiency from 52.4 to 68.0 and cut the empty share by more than fifteen points.',
          ],
          answer: 'PE(bcc) = π√3/8 = 68.02% ≈ 68.0%; void fraction 32.0%.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Alpha-polonium is the one simple-cubic metal: edge a = 336 pm, molar mass M = 209 g mol⁻¹, z = 1. Compute its density and its atomic radius, quoting the pm-to-cm conversion explicitly and checking both answers against the register (9.16 g cm⁻³, 168 pm).',
          solution: [
            'Convert the edge before cubing: a = 336 pm = 336 × 10⁻¹⁰ cm = 3.36 × 10⁻⁸ cm — the conversion is division by 10¹⁰, and it must precede the cube or the units collapse.',
            'Cube for the cell volume: V = a³ = (3.36 × 10⁻⁸)³ = 37.93 × 10⁻²⁴ = 3.79 × 10⁻²³ cm³.',
            'Weigh the cell: the census gives z = 1, so m = 1 × 209 ÷ 6.022 × 10²³ mol⁻¹ = 3.47 × 10⁻²² g per cell.',
            'Divide mass by volume: d = 3.47 × 10⁻²² ÷ 3.79 × 10⁻²³ = 9.16 g cm⁻³ — the register density, confirming the simple-cubic proposal for α-polonium.',
            'Price the radius from the same edge: the sc touch line is the edge itself, so r = a/2 = 336 ÷ 2 = 168 pm — the register radius.',
            'Both numbers certify one measurement: 9.16 g cm⁻³ and 168 pm are the edge and census wearing units, which is the whole point of the template.',
          ],
          answer: 'd = 9.16 g cm⁻³; r = a/2 = 168 pm — both register.' },
        { q: 'Calcium packs face-centred cubic with measured edge a = 558.8 pm and molar mass M = 40.078 g mol⁻¹. Compute the density and the atomic radius, verify each against the register (1.53 g cm⁻³, 197.6 pm), and name the census step that separates this walk from the polonium one.',
          solution: [
            'Census the cell: the fcc cell carries corners 8 × (1/8) = 1 plus faces 6 × (1/2) = 3, so z = 4 atoms per cell — the census step that differs from polonium’s z = 1.',
            'Convert and cube: a = 558.8 pm = 5.588 × 10⁻⁸ cm, so V = a³ = (5.588 × 10⁻⁸)³ = 1.746 × 10⁻²² cm³.',
            'Weigh the cell: m = z × M ÷ N_A = 4 × 40.078 ÷ 6.022 × 10²³ = 160.312 ÷ 6.022 × 10²³ = 2.663 × 10⁻²² g.',
            'Divide mass by volume: d = 2.663 × 10⁻²² ÷ 1.746 × 10⁻²² = 1.53 g cm⁻³ — the register density on the first pass.',
            'Price the radius from the fcc touch line: the contact runs half the face diagonal, so r = a/(2√2) = 558.8 ÷ 2.8284 = 197.6 pm — the register radius.',
            'The walk is drawn in the figure attached to this solution: convert, cube, weigh with z = 4, divide, then read the radius off the face-diagonal relation — the same spine as polonium with a heavier census.',
          ],
          answer: 'd = 1.53 g cm⁻³; r = a/(2√2) = 197.6 pm — both register; the census z = 4 is the step the polonium walk never took.',
          figures: [{ caption: 'the calcium density walk as a ledger: census z = 4 from the fcc shares, edge 558.8 pm converted to 5.588 × 10⁻⁸ cm, cell volume 1.746 × 10⁻²² cm³, cell mass 2.663 × 10⁻²² g, and the quotient 1.53 g cm⁻³ — with the radius r = a/(2√2) = 197.6 pm banked in the verdict box.', svg: fphys7B(640, 344, 'Calcium density walk ledger: census four atoms per cell, edge 558.8 picometres converted to centimetres, cell volume, cell mass, density 1.53 grams per cubic centimetre, and radius 197.6 picometres', [
            t7b(320, 24, 'the Ca density walk — the fcc census carries it', 15, f7B.ink, 'middle', '700'),
            b7b(130, 46, 480, 44, f7B.white, f7B.sep),
            t7b(370, 66, 'census: 8 × (1/8) + 6 × (1/2) = z = 4 atoms per cell', 13, f7B.ink, 'middle', '700'),
            t7b(370, 83, 'the fcc share arithmetic — one line, one count', 11, f7B.tealInk, 'middle'),
            a7b(100, 90, 100, 126, f7B.amber, 2.5),
            b7b(130, 130, 480, 44, f7B.white, f7B.sep),
            t7b(370, 150, 'convert + cube: a = 5.588 × 10⁻⁸ cm → V = 1.746 × 10⁻²² cm³', 13, f7B.ink, 'middle', '700'),
            t7b(370, 167, '558.8 pm ÷ 10¹⁰, then cubed — convert BEFORE cubing', 11, f7B.tealInk, 'middle'),
            a7b(100, 174, 100, 210, f7B.amber, 2.5),
            b7b(130, 214, 480, 44, f7B.white, f7B.sep),
            t7b(370, 234, 'mass: m = 4 × 40.078 ÷ 6.022 × 10²³ = 2.663 × 10⁻²² g', 13, f7B.ink, 'middle', '700'),
            t7b(370, 251, 'z = 4 spheres × M ÷ N_A', 11, f7B.tealInk, 'middle'),
            a7b(100, 258, 100, 294, f7B.amber, 2.5),
            b7b(130, 298, 480, 44, f7B.panel, f7B.orange, 6),
            t7b(370, 318, 'density: d = 2.663 × 10⁻²² ÷ 1.746 × 10⁻²² = 1.53 g cm⁻³', 13.5, f7B.ink, 'middle', '700'),
            t7b(370, 335, 'register confirmed — and r = a/(2√2) = 197.6 pm from the same edge', 11, f7B.tealInk, 'middle'),
          ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'Nickel has measured edge a = 352.4 pm, molar mass M = 58.7 g mol⁻¹ and measured density 8.90 g cm⁻³. Test the hypothesis that nickel is simple cubic (z = 1): compute the predicted density, compare it with the measurement, and state which census the factor between them supports — drawing the falsification walk.',
          solution: [
            'Convert and cube under the hypothesis: a = 352.4 pm = 3.524 × 10⁻⁸ cm, so V = a³ = (3.524 × 10⁻⁸)³ = 4.38 × 10⁻²³ cm³.',
            'Predict the density if z = 1: m = 1 × 58.7 ÷ 6.022 × 10²³ = 9.75 × 10⁻²³ g, so d(sc) = 9.75 × 10⁻²³ ÷ 4.38 × 10⁻²³ = 2.23 g cm⁻³.',
            'Compare prediction with measurement: 8.90 ÷ 2.23 = 4.0 — the measured crystal is exactly four times heavier per cell than the hypothesis allows, far beyond any rounding or experimental slack.',
            'Interpret the factor: a factor of four is not noise, it is a census — four atoms per cell is the face-centred count, and 4 × 2.23 = 8.90 g cm⁻³ reproduces the measurement exactly.',
            'Verdict: the simple-cubic hypothesis is ruled out; nickel packs cubic closest-packed (fcc, z = 4), in agreement with the OpenStax metals census that lists Ni among the CCP metals.',
            'The falsification walk — predicted 2.23 against measured 8.90, closed by the factor four — is drawn in the figure attached to this solution.',
          ],
          answer: 'sc predicts 2.23 g cm⁻³; measured 8.90 = 4.0 × prediction — simple cubic ruled out, fcc (z = 4) supported.',
          figures: [{ caption: 'the nickel falsification walk: the simple-cubic hypothesis bar at 2.23 g cm⁻³ against the measured bar at 8.90 g cm⁻³, the factor of four marked between them, and the verdict that 4 × 2.23 = 8.90 closes the books on the fcc census (z = 4).', svg: fphys7B(640, 340, 'Nickel falsification walk: horizontal bar for the simple cubic hypothesis at 2.23 grams per cubic centimetre against the measured bar at 8.90, factor four badge, verdict box for the fcc census', [
            t7b(320, 26, 'the Ni falsification walk — hypothesis vs measurement', 15, f7B.ink, 'middle', '700'),
            t7b(180, 78, 'if sc (z = 1)', 12.5, f7B.ink, 'end', '700'),
            b7b(196, 60, 105, 30, f7B.orange, f7B.red, 3),
            t7b(312, 79, '2.23 g cm⁻³ predicted', 12, f7B.red, 'middle', '700'),
            t7b(180, 148, 'measured', 12.5, f7B.ink, 'end', '700'),
            b7b(196, 130, 420, 30, f7B.teal, f7B.tealInk, 3),
            t7bw(406, 149, '8.90 g cm⁻³ measured', 12, f7B.white, 'middle', '700'),
            c7b(500, 105, 17, f7B.panel, f7B.amber, 2.5),
            t7b(500, 110.5, '×4', 11.5, f7B.ink, 'middle', '700'),
            t7b(320, 186, '8.90 ÷ 2.23 = 4.0 — the gap is exactly one census wide', 12.5, f7B.ink, 'middle', '700'),
            b7b(60, 204, 520, 44, f7B.white, f7B.sep),
            t7b(320, 224, 'the factor points at the census: z = 4 is the fcc count', 13, f7B.ink, 'middle', '700'),
            t7b(320, 241, '4 × 2.23 = 8.90 g cm⁻³ — the same edge, the heavier census', 11.5, f7B.tealInk, 'middle'),
            b7b(60, 260, 520, 56, f7B.panel, f7B.teal, 6),
            t7b(320, 282, 'verdict: simple cubic ruled out — nickel packs cubic closest-packed (fcc)', 13, f7B.ink, 'middle', '700'),
            t7b(320, 302, 'one measured density, two rival censuses, one survivor — the template deciding', 11.5, f7B.tealInk, 'middle'),
            t7b(320, 332, 'witnesses banked: 2.23 predicted · 8.90 measured · factor 4 · z = 4', 11.5, f7B.ink, 'middle'),
          ]) }] },
        { q: 'A proposed structure claims calcium is simple cubic (z = 1) with the measured edge a = 558.8 pm. Compute the density that hypothesis predicts, compare it with the measured 1.53 g cm⁻³, and name the census that survives — then state the packing efficiency each proposal implies.',
          solution: [
            'Convert and cube under the hypothesis: a = 558.8 pm = 5.588 × 10⁻⁸ cm, so V = a³ = (5.588 × 10⁻⁸)³ = 1.746 × 10⁻²² cm³.',
            'Predict the mass if z = 1: m = 1 × 40.078 ÷ 6.022 × 10²³ = 6.655 × 10⁻²³ g per cell.',
            'Predict the density: d(sc) = 6.655 × 10⁻²³ ÷ 1.746 × 10⁻²² = 0.381 g cm⁻³ — implausibly light for a metal that sinks in water and bites like calcium does.',
            'Compare with measurement: 1.53 ÷ 0.381 = 4.0 — once again the discrepancy is exactly the fcc census factor, and 4 × 0.381 = 1.53 g cm⁻³ closes the books.',
            'Attach the efficiencies: the rejected hypothesis implies the simple-cubic packing of 52.4 percent; the surviving census implies the face-centred packing of 74.0 percent with radius r = a/(2√2) = 197.6 pm — density and efficiency telling one story.',
            'Verdict: calcium packs face-centred cubic (z = 4); the hypothesis dies by the same arithmetic that killed it for nickel, which is the template working as designed.',
          ],
          answer: 'sc predicts 0.381 g cm⁻³; measured 1.53 = 4.0 × prediction — calcium is fcc (z = 4, PE 74.0%, r = 197.6 pm).' },
      ] },
    ] },
  ],
}

// Harness witness alias — v-fphys702.ts P02 reads the ch.6-style seat-letter export name.
export const lessonFphysB: Lesson = lessonFphys7B
