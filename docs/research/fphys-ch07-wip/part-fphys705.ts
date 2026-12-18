import type { Lesson } from '../../../src/data/library/types'

// Seat 7.5 · 'Ionic Radii, Radius Ratio and Nearest Neighbours' · helper family E
// (f7E / g7E / fphys7E / t7e l7e b7e c7e a7e d7e) — names disjoint from every
// sibling seat's helpers, per the chapter contract (ch.6 used fpA..fpG/pa..pg).

const f7E = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g7E = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphys7E = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const t7e = (x: number, y: number, s: string, size = 12.5, color = f7E.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g7E}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const l7e = (x1: number, y1: number, x2: number, y2: number, color = f7E.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const b7e = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const c7e = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const a7e = (x1: number, y1: number, x2: number, y2: number, color = f7E.ink, w = 1.8, dash = ''): string =>
  l7e(x1, y1, x2, y2, color, w, dash) + c7e(x2, y2, 3.5, color)
const d7e = (cx: number, cy: number, fill = f7E.orange): string => c7e(cx, cy, 4.5, fill)
// seat-E extras: circled badges (dark ink on a light disc, ring carries the colour)
// and label chips with the pill width computed from the label — amendment-16 legibility.
const e7eBadge = (cx: number, cy: number, label: string, ring = f7E.teal): string =>
  c7e(cx, cy, 12, f7E.white, ring, 2.5) + t7e(cx, cy + 4.5, label, 12.5, f7E.ink, 'middle', '700')
const e7eChip = (x: number, y: number, label: string, fill = f7E.panel, stroke = f7E.teal, ink = f7E.ink): string => {
  const w = Math.round(label.length * 6.4 + 18)
  return b7e(x, y, w, 20, fill, stroke, 10) + t7e(x + w / 2, y + 14, label, 10, ink, 'middle', '700')
}

/* Figure 1 geometry — the hole-ratio ladder: a vertical ratio axis with four
 * rungs seated by badge (CN 3, 4, 6, 8), each carrying its hole name and its
 * exact floor (2/√3 − 1 = 0.1547, √(3/2) − 1 = 0.2247, √2 − 1 = 0.4142,
 * √3 − 1 = 0.7320), and the three coordination windows sitting as chips in the
 * gaps between rungs; one verdict box closes the ladder. */

/* Figure 2 geometry — the three census reads as three side-by-side panels:
 * NaCl (3×3 anion grid with 4 small cations in the inner gaps, chip 95÷181 =
 * 0.525), CsCl (4 corner anions + body-centre cation with dashed 8-touch
 * spokes, chip 169÷181 = 0.934), ZnS (a tetrahedron of 4 anions + centre
 * cation, chip 74÷184 = 0.402); each panel ends in its coordination verdict,
 * one shared verdict box under all three. */

/* Figure 3 geometry — the void census map: one left box (N close-packed
 * anions) feeding two arrows to N octahedral (one per anion) and 2N
 * tetrahedral (two per anion) boxes, a chip row of occupancy registers
 * (NaCl all octa, ZnS half tetra, Li₂O all tetra), and the per-fcc-cell
 * count (4 octa + 8 tetra) as the closing note. */

/* Figure 4 geometry — the isoelectronic shrink walk: six radius bars
 * (171, 140, 136, 95, 65, 50 pm) over one baseline for N³⁻ O²⁻ F⁻ Na⁺ Mg²⁺
 * Al³⁺, each bar topped by its Z badge (7, 8, 9, 11, 12, 13) and value,
 * one rising-Z arrow underneath sealing the monotone 171 → 50 read. */

/* Solution figure S1 geometry — the anion-floor walk: given box → floor
 * equation box → verdict box (100 ÷ 0.4142 = 241.4 pm), one trust note under. */

/* Solution figure S2 geometry — the window-classification walk: three ledger
 * rows (ratio chip → window chip → verdict box) for 0.39, 0.55, 0.86, one
 * honesty note about edge-hugging candidates underneath. */

export const lessonFphys7E: Lesson = {
  id: 'pchem-radius-ratio-census',
  number: '7.5',
  title: 'Ionic Radii, Radius Ratio and Nearest Neighbours',
  concepts: ['octahedral and tetrahedral holes', 'the radius ratio and its windows', 'coordination numbers 4, 6 and 8', 'the NaCl, CsCl and ZnS registers', 'the void census N octahedral + 2N tetrahedral', 'the isoelectronic radius series', 'unit-cell stoichiometry of ionic crystals'],
  objectives: [
    'Count the holes a close-packed anion array owes — N octahedral and 2N tetrahedral per N anions — and convert hole occupancy into formulas (ZnS, Al₂O₃, Li₂Se, TiO₂, CaF₂) the way the OpenStax worked examples walk.',
    'Reproduce the four limiting ratios from touching-sphere geometry — triangular 0.1547, tetrahedral 0.2247, octahedral 0.4142, cubic 0.7320 — and seat the CN 4, CN 6 and CN 8 windows between them.',
    'Run the census on the three canonical registers: Na⁺/Cl⁻ = 0.525 → NaCl 6:6, Cs⁺/Cl⁻ = 0.934 → CsCl 8:8, Zn²⁺/S²⁻ = 0.402 → ZnS 4:4, every ratio quoted to three decimals from the school radii.',
    'Explain where ionic radii come from, how the isoelectronic series N³⁻ 171 pm → Al³⁺ 50 pm demonstrates the charge-driven shrink, and why a radius table depends on the coordination number it was measured at.',
    'Apply the school read — cation radius ÷ window floor — including the classic register where a 100 pm cation in a rock-salt solid demands an anion of at least 241.4 pm, and state honestly where the rule bends.',
  ],
  prerequisites: ['pchem-doping-preview', 'pchem-defect-census'],
  sources: ['openstax-chemistry-2e', 'school-solid-state-register'],
  blocks: [
    { kind: 'heading', text: 'Why Size Runs the Crystal' },
    { kind: 'para', text: 'The prerequisite lessons catalogued what happens when a lattice is imperfect — the Schottky and Frenkel vacancies of the defect census, the donor and acceptor seats of the doping preview — but in both of them the lattice itself was taken as given. This lesson asks the deeper question: what fixes the lattice in the first place? Why does sodium chloride pack one way, caesium chloride another, and zinc sulphide a third, when all three are simple 1:1 ionic solids? The answer is size. The last three lessons of the packing thread treated a crystal as spheres of ONE size — identical atoms sharing corners, edges and faces. Ionic crystals are different on exactly this point: they consist of two kinds of spheres of markedly different sizes, the bulky anions and the compact cations, and the whole architecture follows from how the small spheres fit among the large ones. OpenStax states the two governing factors plainly: stable ionic structures result when ions of one charge are surrounded by as many oppositely charged ions as possible and when cations and anions are in contact — and which arrangement achieves both is decided by the relative sizes of the ions and by the cation-to-anion count the formula demands.' },
    { kind: 'para', text: 'The photograph below is the whole lesson in one frame. Large marbles packed in a single layer leave curved gaps between them, and the small steel ball bearings dropped onto the tray seat themselves into exactly those gaps — they cannot rest anywhere else, and they rattle if they are too small for the seat. The marbles play the anions: the big, heavily charged spheres that touch one another and carry the framework. The ball bearings play the cations: small, dense, and homeless except inside the gaps. A real crystal builds the same picture in three dimensions, and it adds one question the tray cannot ask: which gap does a given ball-bearing fit? There are gaps of several sizes on offer, each demanding a minimum ball size, and each offering a fixed number of neighbours in return. That trade — a size criterion paid for with a coordination number — is the radius ratio rule, and this lesson prices it, window by window, from pure touching-sphere geometry.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-7-5-marbles.webp', alt: 'Large glossy blue marbles packed tightly in a single layer on a dark tray with several small shiny steel ball bearings resting in the curved gaps between the marbles under studio macro lighting', caption: 'the macroscopic twin of the ionic census: marbles close-pack like anions and the ball bearings seat themselves in the curved gaps — which gap a ball can occupy is a pure size question, and that is the radius ratio rule.' },
    { kind: 'heading', text: 'Holes in the Close-Packed Array' },
    { kind: 'para', text: 'Build the picture in the standard way: the anions, being larger, are the packers, and the cations live in the holes — the interstices — the packing leaves behind. When one close-packed layer of spheres rests on another, two distinct kinds of gap survive, and OpenStax names both. The smaller hole sits under three spheres of one layer and over one sphere of the next: the four anions surrounding it mark the corners of a tetrahedron, so it is a tetrahedral hole, and a cation seated inside touches four anions. The larger hole sits at the centre of six anions, three in each layer, arranged at the corners of an octahedron: an octahedral hole, and its cation touches six anions. The two holes differ in size because they differ in crowd — four neighbours squeeze a seat more tightly than six spread wider — and every ionic crystal built on close packing is a bookkeeping exercise in which of these seats the cations take, and how many of them they take.' },
    { kind: 'para', text: 'There is a third seat, and it appears when the cation is too large even for the octahedral hole. If no cation fits among close-packed anions, the anions may abandon close packing altogether and adopt a more open simple cubic array; the gaps in that looser framework are cubic holes, each surrounded by eight anions at the corners of a cube. In a simple cubic array of anions there is one cubic hole per anion, and in caesium chloride every one of those holes is occupied; in the fluorite description of calcium fluoride, half of them are. The ladder is therefore complete: tetrahedral seats for the smallest cations, octahedral seats for middleweights, cubic seats for heavyweights — with the anion framework itself re-arranging from closest-packed to simple cubic to make room at the top of the ladder. Which rung a given ion pair lands on is the business of the radius ratio, two sections ahead.' },
    { kind: 'para', text: 'Before any ratio is computed, the census of holes must be counted, because stoichiometry comes from that count. Per N close-packed anions the array owes N octahedral holes and 2N tetrahedral holes — one octahedral gap per anion, two tetrahedral gaps per anion. The figure below draws the census as a map: one box of anions, two boxes of holes, and a chip row of the standard occupancy registers — rock salt fills every octahedral hole, zinc blende fills half the tetrahedral holes, the anti-fluorite family fills all the tetrahedral holes. The same census in unit-cell clothing: an fcc cell of anions holds 4 anions (8 corners at 1/8 each plus 6 faces at 1/2 each), hence 4 octahedral holes — 1 at the body centre and 12 quarter-shares on the edges — and 8 tetrahedral holes, one inside each of the 8 small cubes the cell divides into. N and 2N, or 4 and 8 per cell: one count, two clothing sizes.' },
    { kind: 'figure', caption: 'the void census map: N close-packed anions carry N octahedral holes (one per anion, 3+3 coordination) and 2N tetrahedral holes (two per anion, 3+1 coordination), with the occupancy registers — NaCl fills all N octahedral, ZnS fills N of the 2N tetrahedral, Li₂O fills all 2N tetrahedral — and the per-cell read of 4 octahedral plus 8 tetrahedral for a 4-anion fcc cell.', svg: fphys7E(680, 340, 'Void census map showing N close-packed anions producing N octahedral and two N tetrahedral holes with occupancy register chips', [
      t7e(340, 24, 'the void census — how many holes does close packing owe?', 15, f7E.ink, 'middle', '700'),
      t7e(340, 44, 'count once, use everywhere: N anions carry N octahedral + 2N tetrahedral holes', 12, f7E.tealInk, 'middle', '700'),
      b7e(36, 72, 204, 116, f7E.white, f7E.sep),
      t7e(138, 100, 'N close-packed anions', 12.5, f7E.ink, 'middle', '700'),
      c7e(100, 136, 17, f7E.faint, f7E.tealInk, 1.5),
      c7e(138, 136, 17, f7E.faint, f7E.tealInk, 1.5),
      c7e(176, 136, 17, f7E.faint, f7E.tealInk, 1.5),
      t7e(138, 172, 'N of them, touching', 10.5, f7E.ink, 'middle'),
      a7e(244, 112, 296, 112, f7E.mid, 2),
      a7e(244, 150, 296, 214, f7E.mid, 2),
      b7e(300, 80, 344, 68, f7E.panel2, f7E.amber),
      t7e(472, 106, 'N octahedral holes — one per anion', 12.5, f7E.ink, 'middle', '700'),
      t7e(472, 128, 'three anions above the gap + three below', 11, f7E.ink, 'middle'),
      b7e(300, 180, 344, 68, f7E.panel, f7E.sep),
      t7e(472, 206, '2N tetrahedral holes — two per anion', 12.5, f7E.ink, 'middle', '700'),
      t7e(472, 228, 'three anions in one layer + one in the next', 11, f7E.ink, 'middle'),
      e7eChip(36, 264, 'NaCl: all N octa filled', f7E.panel, f7E.teal),
      e7eChip(216, 264, 'ZnS: N of the 2N tetra filled', f7E.panel2, f7E.amber),
      e7eChip(436, 264, 'Li₂O: all 2N tetra filled', f7E.panel, f7E.teal),
      t7e(340, 308, 'per fcc cell of 4 anions: 4 octahedral + 8 tetrahedral holes — the census the density walk reuses', 12, f7E.tealInk, 'middle', '700'),
      t7e(340, 330, 'hole occupancy is what turns packing arithmetic into chemical formulas', 12, f7E.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Occupancy converts directly into chemical formulas, and the OpenStax worked examples run the conversion twice. Zinc sulphide: the array carries 2N tetrahedral holes per N sulphide ions, zinc ions occupy one-half of them, so the cation count is N — one Zn per S, the formula ZnS, with 4 zinc and 4 sulphide ions in the unit cell. Aluminium oxide — sapphire: aluminium ions occupy two-thirds of the octahedral holes in a close-packed array of oxide ions; per N oxide ions that is 2N/3 cations, a ratio of 2 Al to 3 O, and the formula is Al₂O₃. The check-your-learning twins run the same walk in reverse: lithium ions in ALL the tetrahedral holes of a selenide array give 2N cations per N anions — Li₂Se — and titanium in half the octahedral holes of an oxide array gives TiO₂. The ceilings are worth memorising alongside: cations in tetrahedral holes cap at a 2:1 cation-to-anion ratio, cations in octahedral holes cap at 1:1 — because the hole census itself sets the maximum.' },
    { kind: 'callout', tone: 'insight', title: 'The void census is a treaty between geometry and stoichiometry', text: 'One counting rule — N octahedral and 2N tetrahedral holes per N close-packed anions — quietly powers half of solid-state chemistry. It explains why ZnS is ZnS (half the tetrahedral holes filled), why Al₂O₃ is Al₂O₃ (two-thirds of the octahedral holes filled), why Li₂O and Na₂O are possible at all (all 2N tetrahedral holes filled — the 2:1 ceiling), and why a compound cannot ask for more cations than holes: the geometry physically runs out of seats. The same census returns in the density lesson as the z = 4 of the rock-salt unit cell, and again in the close-packing lesson where hcp and ccp arrays — different stacking, identical hole statistics — offer the same seats. Learn the count once and it keeps paying: the holes are not a detail of packing, they are the bookkeeping system the ionic crystal uses to state its own formula.' },
    { kind: 'heading', text: 'The Radius Ratio Windows' },
    { kind: 'para', text: 'Which hole does a cation choose? Geometry answers with a limiting size for each seat. A cation just fits a hole when it touches every surrounding anion simultaneously — that is the packed, stable arrangement both conditions of the opening demand. Shrink the cation below that critical size and contact is lost: it rattles in a seat it no longer fills, and the crystal carries unnecessary empty space around it. Grow the cation beyond it and the cation pushes its neighbours apart: the anion framework distorts, and when the pushing exceeds a threshold the whole structure re-organises into the next, roomier geometry. So each hole type owns a floor — the limiting radius ratio where the cation exactly touches all its neighbours — and the four floors, computed from touching-sphere geometry alone, are the load-bearing numbers of this lesson: triangular 0.1547 for three planar anions, tetrahedral 0.2247 (that is √(3/2) − 1), octahedral 0.4142 (√2 − 1), and cubic 0.7320 (√3 − 1). The figure below seats the ladder.' },
    { kind: 'derivation', title: 'Deriving the octahedral floor from the touching-sphere geometry', statement: 'The octahedral ratio √2 − 1 = 0.4142 is not a memorised constant — it falls out of one square of touching circles. Four anions of radius R sit at the corners of a square, each touching its two neighbours, and the cation seats itself at the centre, touching all four. Two lines of arithmetic recover the floor.', steps: [
      { label: 'Set the square of anions', explanation: 'Four anions in a plane, each touching its two neighbours: the side of their square is one anion diameter.', formula: '\\text{square side} \\quad s = 2R' },
      { label: 'Carry the square diagonal', explanation: 'The centre cation will touch two OPPOSITE anions along the diagonal — so the diagonal must be computed first.', formula: 'd = s\\sqrt{2} = 2\\sqrt{2}\\,R' },
      { label: 'Impose contact across the diagonal', explanation: 'The cation of radius r touches both opposite anions: the diagonal equals two contact distances, cation radius plus anion radius, end to end.', formula: '2(r + R) = 2\\sqrt{2}\\,R' },
      { label: 'Solve for the cation radius', explanation: 'Divide by two and isolate r — the cation radius the seat demands at exact contact.', formula: 'r + R = \\sqrt{2}\\,R \\quad\\Longrightarrow\\quad r = (\\sqrt{2} - 1)\\,R' },
      { label: 'Seat the floor', explanation: 'Divide by the anion radius and evaluate: the octahedral floor is 0.4142 to four decimals — the number the CN 6 window is built on.', formula: '\\frac{r}{R} = \\sqrt{2} - 1 = 0.4142' },
    ], result: 'the octahedral limiting ratio r⁺/r⁻ = √2 − 1 = 0.4142 — a cation larger than 0.4142 × the anion radius fits the six-coordinated seat; the same construction with the body diagonal gives the cubic floor √3 − 1 = 0.7320, and the tetrahedron centre-to-vertex distance gives √(3/2) − 1 = 0.2247.' },
    { kind: 'para', text: 'Read the ladder in the figure from the bottom rung upward, and the windows assemble themselves. Below 0.1547 no seat at all — even three planar anions cannot be touched, and such cations sit in distorted, heavily coordinated positions no simple rule describes. From 0.1547 the triangular seat opens, a planar curiosity that ionic solids almost never adopt. From 0.2247 the tetrahedral seat opens and with it the CN 4 window, which runs up to the next floor: 0.225 to 0.414. From 0.4142 the octahedral seat opens and the CN 6 window runs to the cubic floor: 0.414 to 0.732. Above 0.732 the cubic seat takes over — CN 8, in the simple-cubic anion framework the last section described. Note the elegant handover at each boundary: the upper edge of one window IS the lower floor of the next geometry, because the ratio that makes the cation exactly fill an octahedral hole is the same ratio at which a cubic seating becomes possible. At an exact boundary either geometry satisfies contact — the census is genuinely ambiguous there, and real crystals resolve it by finer energetics the ratio rule does not price.' },
    { kind: 'figure', caption: 'the hole-ratio ladder: the four limiting ratios seated by coordination number — triangular 0.1547 (CN 3), tetrahedral √(3/2) − 1 = 0.2247 (CN 4), octahedral √2 − 1 = 0.4142 (CN 6), cubic √3 − 1 = 0.7320 (CN 8) — with the CN 4, CN 6 and CN 8 windows seated as chips between the rungs.', svg: fphys7E(680, 430, 'Hole ratio ladder with four limiting ratios seated by coordination number and the CN four six and eight windows between rungs', [
      t7e(340, 24, 'the hole-ratio ladder — the limiting r⁺/r⁻ census', 15, f7E.ink, 'middle', '700'),
      t7e(340, 44, 'each hole is a floor — smaller cations rattle, larger ones push the anions apart', 12, f7E.tealInk, 'middle', '700'),
      t7e(30, 62, 'limiting ratio r⁺/r⁻', 11.5, f7E.ink, 'start', '700'),
      a7e(110, 372, 110, 66, f7E.ink, 1.8),
      l7e(110, 336, 140, 336, f7E.ink, 2),
      e7eBadge(154, 336, '3', f7E.mid),
      t7e(188, 332, 'triangular hole · 2/√3 − 1 = 0.1547', 12.5, f7E.ink, 'start', '700'),
      t7e(188, 350, 'CN 3 — three planar anions; rare in ionic solids', 11.5, f7E.amber, 'start'),
      l7e(110, 272, 140, 272, f7E.ink, 2),
      e7eBadge(154, 272, '4', f7E.amber),
      t7e(188, 268, 'tetrahedral hole · √(3/2) − 1 = 0.2247', 12.5, f7E.ink, 'start', '700'),
      t7e(188, 286, 'CN 4 — the ZnS register opens here (window 0.225–0.414)', 11.5, f7E.amber, 'start'),
      l7e(110, 196, 140, 196, f7E.ink, 2),
      e7eBadge(154, 196, '6', f7E.teal),
      t7e(188, 192, 'octahedral hole · √2 − 1 = 0.4142', 12.5, f7E.ink, 'start', '700'),
      t7e(188, 210, 'CN 6 — the NaCl floor (window 0.414–0.732)', 11.5, f7E.amber, 'start'),
      l7e(110, 116, 140, 116, f7E.ink, 2),
      e7eBadge(154, 116, '8', f7E.orange),
      t7e(188, 112, 'cubic hole · √3 − 1 = 0.7320', 12.5, f7E.ink, 'start', '700'),
      t7e(188, 130, 'CN 8 — the CsCl floor (window above 0.732)', 11.5, f7E.amber, 'start'),
      e7eChip(530, 306, 'CN 3 · below 0.225', f7E.panel, f7E.mid),
      e7eChip(530, 230, 'CN 4 · 0.225–0.414', f7E.panel2, f7E.amber),
      e7eChip(530, 154, 'CN 6 · 0.414–0.732', f7E.panel, f7E.teal),
      e7eChip(530, 80, 'CN 8 · above 0.732', f7E.panel2, f7E.orange),
      b7e(40, 388, 600, 34, f7E.panel, f7E.teal, 6),
      t7e(340, 410, 'the ratio picks the window — the window picks the CN — the CN names the structure', 12.5, f7E.ink, 'middle', '700'),
    ]) },
    { kind: 'table', caption: 'the radius-ratio windows at a glance — the four floors from touching-sphere geometry, the coordination window each opens, and the three school registers seated in them', head: ['hole', 'CN', 'limiting ratio r⁺/r⁻', 'window for that CN', 'school register seated'], rows: [
      ['triangular', '3', '2/√3 − 1 = 0.1547', 'below 0.225 (planar)', 'almost never adopted'],
      ['tetrahedral', '4', '√(3/2) − 1 = 0.2247', '0.225–0.414', 'ZnS: 74/184 = 0.402 → 4:4'],
      ['octahedral', '6', '√2 − 1 = 0.4142', '0.414–0.732', 'NaCl: 95/181 = 0.525 → 6:6'],
      ['cubic', '8', '√3 − 1 = 0.7320', 'above 0.732', 'CsCl: 169/181 = 0.934 → 8:8'],
    ] },
    { kind: 'para', text: 'Using the table is a three-line discipline, and the discipline matters as much as the numbers. Line one: compute the ratio as cation radius over anion radius — numerator and denominator are never interchangeable, and reversing them once turns every verdict upside down. Line two: quote the ratio to three decimals and seat it in the window, using ONE consistent radius register — mixing radii from different tables, or radii measured at different coordination numbers, quietly corrupts the ratio before any window sees it. Line three: read the coordination number, then name the structure the CN corresponds to. What the rule is NOT: a law. It is a first filter derived from a sphere model — real ions are not hard balls, bonds carry covalent character, and lattice enthalpy weighs in. The filter is astonishingly good on its own turf: the three classic registers all land cleanly, and the borderline failures are themselves informative, a point the caution below returns to.' },
    { kind: 'callout', tone: 'warn', title: 'Three ways the window rule gets abused', text: 'Abuse one: treating the window edges as sharp fences. A ratio of 0.410 is inside the CN 4 window by only 0.004 — far smaller than the uncertainty in the radii themselves, so quoting “CN 4, definitely” is false confidence; the honest form is “CN 4 by the census, near the octahedral edge.” Abuse two: mixing radius registers. Every ratio must be computed from one table, at one coordination convention; splicing a cation from one register with an anion from another can move a ratio across an entire window. Abuse three: flipping the fraction. The ratio is ALWAYS cation over anion — the small number over the large — and a ratio above 1 is an immediate alarm that the fraction was inverted, not that the crystal is exotic. Examiners set all three traps; the census walks of this lesson model the clean form.' },
    { kind: 'heading', text: 'The Census Reads: NaCl, CsCl and ZnS' },
    { kind: 'para', text: 'Now run the machine on the three canonical registers, all quoted from the school solid-state register in picometres. Rock salt first: r(Na⁺) = 95, r(Cl⁻) = 181. The ratio is 95 ÷ 181 = 0.525 — comfortably inside the octahedral window 0.414 to 0.732 — so each sodium ion coordinates six chloride ions and, by charge balance, each chloride six sodium ions: a 6:6 structure. The architecture is exactly the hole-census bookkeeping of the last section: chloride ions in a face-centred cubic close-packed array, sodium ions filling EVERY octahedral hole — the body-centre seat and the twelve edge quarter-seats — giving 4 Na⁺ and 4 Cl⁻ per unit cell, 4 formula units, neighbours touching along the cell edges. The figure below seats all three registers side by side; note how the anion sizes barely differ (181, 181, 184 pm) while the structures diverge completely — the cation size alone is re-seating the crystal.' },
    { kind: 'figure', caption: 'the three census reads side by side: NaCl at ratio 0.525 (chloride fcc array, every octahedral hole filled, 6:6, four formula units per cell), CsCl at 0.934 (chloride simple cubic array, caesium at the body centre, 8:8, one formula unit per cell) and ZnS at 0.402 (sulphide fcc array, zinc in half the tetrahedral holes, 4:4, four formula units per cell).', svg: fphys7E(680, 410, 'Three structure panels for NaCl CsCl and ZnS with ratio chips and coordination verdicts', [
      t7e(340, 24, 'the three census reads — NaCl, CsCl, ZnS', 15, f7E.ink, 'middle', '700'),
      t7e(340, 44, 'anion sizes nearly equal (181, 181, 184 pm) — the cation size alone re-seats the structure', 12, f7E.tealInk, 'middle', '700'),
      b7e(28, 62, 200, 260, f7E.white, f7E.sep),
      t7e(128, 86, 'NaCl — rock salt', 12.5, f7E.tealInk, 'middle', '700'),
      e7eChip(74, 96, '95 ÷ 181 = 0.525', f7E.panel, f7E.teal),
      c7e(74, 158, 14, f7E.faint, f7E.tealInk, 1.5), c7e(118, 158, 14, f7E.faint, f7E.tealInk, 1.5), c7e(162, 158, 14, f7E.faint, f7E.tealInk, 1.5),
      c7e(74, 200, 14, f7E.faint, f7E.tealInk, 1.5), c7e(118, 200, 14, f7E.faint, f7E.tealInk, 1.5), c7e(162, 200, 14, f7E.faint, f7E.tealInk, 1.5),
      c7e(74, 242, 14, f7E.faint, f7E.tealInk, 1.5), c7e(118, 242, 14, f7E.faint, f7E.tealInk, 1.5), c7e(162, 242, 14, f7E.faint, f7E.tealInk, 1.5),
      c7e(96, 179, 7, f7E.orange), c7e(140, 179, 7, f7E.orange), c7e(96, 221, 7, f7E.orange), c7e(140, 221, 7, f7E.orange),
      t7e(128, 276, 'Cl⁻ fcc array — every octahedral', 10.5, f7E.ink, 'middle'),
      t7e(128, 292, 'hole filled — 6:6, 4 + 4 per cell', 10.5, f7E.ink, 'middle'),
      t7e(128, 308, 'neighbours touch along cell edges', 10.5, f7E.tealInk, 'middle'),
      b7e(240, 62, 200, 260, f7E.white, f7E.sep),
      t7e(340, 86, 'CsCl — caesium chloride', 12.5, f7E.tealInk, 'middle', '700'),
      e7eChip(286, 96, '169 ÷ 181 = 0.934', f7E.panel2, f7E.orange),
      c7e(298, 172, 14, f7E.faint, f7E.tealInk, 1.5), c7e(382, 172, 14, f7E.faint, f7E.tealInk, 1.5),
      c7e(298, 232, 14, f7E.faint, f7E.tealInk, 1.5), c7e(382, 232, 14, f7E.faint, f7E.tealInk, 1.5),
      l7e(340, 202, 298, 172, f7E.amber, 1.4, '4 3'), l7e(340, 202, 382, 172, f7E.amber, 1.4, '4 3'),
      l7e(340, 202, 298, 232, f7E.amber, 1.4, '4 3'), l7e(340, 202, 382, 232, f7E.amber, 1.4, '4 3'),
      c7e(340, 202, 8, f7E.orange),
      t7e(340, 276, 'Cl⁻ simple cubic array — Cs⁺ at', 10.5, f7E.ink, 'middle'),
      t7e(340, 292, 'the body centre — 8:8, 1 + 1 per cell', 10.5, f7E.ink, 'middle'),
      t7e(340, 308, '8 corner touches (4 shown in plane)', 10.5, f7E.tealInk, 'middle'),
      b7e(452, 62, 200, 260, f7E.white, f7E.sep),
      t7e(552, 86, 'ZnS — zinc blende', 12.5, f7E.tealInk, 'middle', '700'),
      e7eChip(498, 96, '74 ÷ 184 = 0.402', f7E.panel, f7E.amber),
      l7e(552, 206, 552, 156, f7E.amber, 1.4, '4 3'), l7e(552, 206, 512, 210, f7E.amber, 1.4, '4 3'),
      l7e(552, 206, 592, 210, f7E.amber, 1.4, '4 3'), l7e(552, 206, 552, 248, f7E.amber, 1.4, '4 3'),
      c7e(552, 156, 13, f7E.faint, f7E.tealInk, 1.5), c7e(512, 210, 13, f7E.faint, f7E.tealInk, 1.5),
      c7e(592, 210, 13, f7E.faint, f7E.tealInk, 1.5), c7e(552, 248, 13, f7E.faint, f7E.tealInk, 1.5),
      c7e(552, 206, 7, f7E.orange),
      t7e(552, 276, 'S²⁻ fcc array — Zn²⁺ in half the', 10.5, f7E.ink, 'middle'),
      t7e(552, 292, 'tetra holes — 4:4, 4 + 4 per cell', 10.5, f7E.ink, 'middle'),
      t7e(552, 308, 'alternating tetrahedral seats only', 10.5, f7E.tealInk, 'middle'),
      b7e(28, 336, 624, 56, f7E.panel, f7E.teal, 6),
      t7e(340, 358, '0.525 → octahedral · 0.934 → cubic · 0.402 → tetrahedral — one rule, three structures', 12.5, f7E.ink, 'middle', '700'),
      t7e(340, 380, 'and three cell censuses: 4, 1 and 4 formula units — the z the density walk reuses', 12, f7E.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Caesium chloride second: r(Cs⁺) = 169 against the same r(Cl⁻) = 181. The ratio is 169 ÷ 181 = 0.934 — well beyond the cubic floor 0.732 — so the crystal promotes the anion array itself: the chlorides abandon close packing and adopt a simple cubic framework, whose cubic holes are large enough to seat the bulky caesium. Every cubic hole is occupied, the caesium sits at the body centre of the cube touching all eight corner chlorides, and the coordination is 8:8. One caution the examinations love: this is NOT a body-centred cubic lattice in the crystallographic sense — the species at the centre is different from the species at the corners, so there is no lattice point at the centre; the description “bcc” belongs to metals, where every sphere is identical. The cell census likewise shrinks: 8 corner chlorides at 1/8 each plus 1 caesium at the body centre give 1 + 1 = 1 formula unit per cell — the z = 1 that the density walk for CsCl-type crystals uses.' },
    { kind: 'para', text: 'Zinc blende third, and the register tightens. r(Zn²⁺) = 74 against r(S²⁻) = 184 gives 74 ÷ 184 = 0.402 — inside the tetrahedral window 0.225 to 0.414, though close to its upper edge. The verdict: coordination number 4, the zinc ions seated in tetrahedral holes of a close-packed sulphide array. OpenStax renders the same census in words: the zinc ion radius is only about 40 percent of the sulphide radius, so the small ions locate in ALTERNATING tetrahedral holes — one half of the 2N seats filled, every sulphide still touching four zincs. The cell census matches: 4 sulphide ions on the fcc lattice points and 4 zinc ions in their tetrahedral seats, 4 + 4 = 4 formula units per cell. Note what the near-edge position predicts and the mineral record confirms: zinc sulphide is polymorphic — the cubic zinc blende and the hexagonal wurtzite differ only in how the layers stack, and BOTH seat the zinc in tetrahedral holes, because the ratio that picks CN 4 picks the hole type while leaving the stacking a free choice.' },
    { kind: 'para', text: 'Set the three registers side by side and the deeper pattern shows. The anion is nearly the same in all three — chloride 181, chloride 181, sulphide 184 — so the structural variety is bought entirely with the cation: 95 promotes nothing and fills octahedral holes in a close-packed array; 169 overflows the octahedral seat and forces the anions into the looser simple cubic framework to open cubic holes; 74 slips into the tetrahedral seats and leaves half of them empty. The coordination census 6:6, 8:8, 4:4 follows mechanically, and so does the cell stoichiometry — 4, 1 and 4 formula units per cell respectively — which is precisely the z that the density lesson multiplies into d = zM/(a³NA). One rule, three structures, three cell censuses: the radius ratio is the single lever, and the hole census of the first section is the machinery it moves.' },
    { kind: 'heading', text: 'Ionic Radii Themselves' },
    { kind: 'para', text: 'Every ratio above began with two radii, and the radii deserve their own audit, because they are assignments rather than measurements. What X-ray diffraction measures is the CONTACT distance — the internuclear separation between touching ions, 276 pm for the Na–Cl pair of the school register. Splitting that distance between the two spheres is a convention, and different conventions split it differently: the school register seats Na⁺ at 95 pm, while the OpenStax worked example quotes 102 pm against the same 181 pm chloride. Both partitions serve the census, because the windows are generous: 95 ÷ 181 = 0.525 and 102 ÷ 181 = 0.564 both sit squarely in the octahedral window, and both read 6:6. The robust quantity is the ratio inside a window; the fragile quantity is any single radius. A second caveat travels with every table: radii are measured at a stated coordination number, and an ion measured in a CN 6 environment reads larger than the same ion in a CN 4 environment — so the honest ratio uses radii measured at the coordination the prediction is testing, or at least admits the drift.' },
    { kind: 'para', text: 'The cleanest demonstration of what ionic radius responds to is the isoelectronic series — six species carrying the SAME ten electrons: N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺, Al³⁺. The register runs 171, 140, 136, 95, 65, 50 pm, and the figure below walks it: a monotone shrink as the nuclear charge climbs from +7 to +13. Same electron cloud, ever stronger nuclear pull — the ten electrons are drawn closer with every added proton, and no change in charge sign interrupts the fall. The series also splits cleanly into its two camps: the three anions (171, 140, 136) are all swollen beyond any neutral atom of their size, extra electrons repelling each other on an unchanged nuclear charge, while the three cations (95, 65, 50) are shrunken well below their neutral parents, the electron surplus gone and the pull uprated. The Born-Haber lesson ahead reuses exactly this physics when it walks neutral sodium 186 pm down to Na⁺ 95 and neutral chlorine up to Cl⁻ 181 in the lattice-enthalpy ledger.' },
    { kind: 'figure', caption: 'the isoelectronic shrink walk: six ten-electron species on one baseline — N³⁻ 171, O²⁻ 140, F⁻ 136, Na⁺ 95, Mg²⁺ 65, Al³⁺ 50 pm — each bar carrying its nuclear-charge badge from Z = 7 to Z = 13, the monotone 171 → 50 fall sealed by the rising-Z arrow underneath.', svg: fphys7E(680, 352, 'Isoelectronic shrink walk with six radius bars for N3 minus O2 minus F minus Na plus Mg2 plus Al3 plus falling from 171 to 50 picometres', [
      t7e(340, 24, 'the isoelectronic shrink walk — ten electrons, six radii', 15, f7E.ink, 'middle', '700'),
      t7e(340, 44, 'N³⁻ → O²⁻ → F⁻ → Na⁺ → Mg²⁺ → Al³⁺ : same electron census, rising nuclear charge', 12, f7E.tealInk, 'middle', '700'),
      a7e(60, 272, 60, 72, f7E.ink, 1.8),
      t7e(30, 62, 'radius (pm)', 11.5, f7E.ink, 'start', '700'),
      b7e(92, 101, 56, 171, f7E.teal, f7E.tealInk, 3),
      e7eBadge(120, 67, '7', f7E.mid),
      t7e(120, 93, '171', 12, f7E.ink, 'middle', '700'),
      t7e(120, 292, 'N³⁻', 12.5, f7E.ink, 'middle', '700'),
      b7e(182, 132, 56, 140, f7E.mid, f7E.tealInk, 3),
      e7eBadge(210, 98, '8', f7E.mid),
      t7e(210, 124, '140', 12, f7E.ink, 'middle', '700'),
      t7e(210, 292, 'O²⁻', 12.5, f7E.ink, 'middle', '700'),
      b7e(272, 136, 56, 136, f7E.faint, f7E.tealInk, 3),
      e7eBadge(300, 102, '9', f7E.mid),
      t7e(300, 128, '136', 12, f7E.ink, 'middle', '700'),
      t7e(300, 292, 'F⁻', 12.5, f7E.ink, 'middle', '700'),
      b7e(362, 177, 56, 95, f7E.amber, f7E.ink, 3),
      e7eBadge(390, 143, '11', f7E.amber),
      t7e(390, 169, '95', 12, f7E.ink, 'middle', '700'),
      t7e(390, 292, 'Na⁺', 12.5, f7E.ink, 'middle', '700'),
      b7e(452, 207, 56, 65, f7E.orange, f7E.ink, 3),
      e7eBadge(480, 173, '12', f7E.orange),
      t7e(480, 199, '65', 12, f7E.ink, 'middle', '700'),
      t7e(480, 292, 'Mg²⁺', 12.5, f7E.ink, 'middle', '700'),
      b7e(542, 222, 56, 50, f7E.red, f7E.ink, 3),
      e7eBadge(570, 188, '13', f7E.red),
      t7e(570, 214, '50', 12, f7E.ink, 'middle', '700'),
      t7e(570, 292, 'Al³⁺', 12.5, f7E.ink, 'middle', '700'),
      l7e(120, 272, 120, 278, f7E.ink, 1.6), l7e(210, 272, 210, 278, f7E.ink, 1.6), l7e(300, 272, 300, 278, f7E.ink, 1.6),
      l7e(390, 272, 390, 278, f7E.ink, 1.6), l7e(480, 272, 480, 278, f7E.ink, 1.6), l7e(570, 272, 570, 278, f7E.ink, 1.6),
      l7e(60, 272, 640, 272, f7E.ink, 2),
      a7e(96, 318, 614, 318, f7E.mid, 2),
      t7e(340, 338, 'nuclear charge Z rises 7 → 13 — ten electrons pulled ever closer: 171 → 50 pm, monotone down', 12.5, f7E.tealInk, 'middle', '700'),
    ]) },
    { kind: 'callout', tone: 'historical', title: 'Goldschmidt’s tables and Pauling’s first rule — the 1920s settle the sizes', text: 'The radius-ratio census was assembled in one crowded decade. Victor Goldschmidt published his ionic radii tables in 1926 — the first systematic register, built by partitioning measured contact distances among the ions of each crystal — and it is his partitioning spirit that every modern table, including the school register this lesson quotes, inherits. Linus Pauling then supplied the theory: his 1928–1929 papers on the principles determining ionic crystal structures stated as the FIRST of his five rules that a coordination polyhedron of anions forms about each cation, the cation–anion distance set by the sum of the radii and the coordination number set by the radius ratio — the rule this lesson derives, window by window, from touching spheres. The windows themselves were tabulated soon after and have survived a century of diffraction data essentially intact, which is a rare compliment for a spherical-cow model.' },
    { kind: 'para', text: 'The practical fruit of all this is the school read — the backwards use of the window floor. Given the cation and the structure it must adopt, the window floor sets the smallest anion that can still be touched: divide the cation radius by the floor ratio. The worked example below runs the classic register: a rock-salt-structure AB solid with a 100 pm cation demands an anion of at least 100 ÷ 0.4142 = 241.4 pm. The same read runs forwards: given the anion, the largest cation a window admits is floor × anion radius — 0.4142 × 184 = 76.2 pm for any octahedral seat among sulphides, which is exactly the margin the zinc blende register just cleared by 2.2 pm. Keep the direction straight — division when hunting the anion floor, multiplication when capping the cation — and the windows become a two-way sizing tool rather than a memorised list.' },
    { kind: 'example', title: 'The school read — a 100 pm cation demands a 241.4 pm anion', steps: [
      'State the register: a solid AB crystallizes in the NaCl (rock-salt) structure, and the school register gives the cation radius as 100 pm.',
      'Name the floor: the rock-salt structure seats the cation in octahedral holes, and the octahedral floor from the touching-sphere geometry is √2 − 1 = 0.4142.',
      'Set the contact condition: for the cation to touch all six anions, r⁺ ≥ 0.4142 × r⁻ — rearranged for the smallest admissible anion, r⁻ = r⁺ ÷ 0.4142.',
      'Substitute the census: r⁻ = 100 ÷ 0.4142 = 241.4 pm — the anion floor for a 100 pm cation in six-coordination.',
      'Read the verdict both ways: any anion smaller than 241.4 pm leaves the cation rattling and demotes the census toward tetrahedral seats; any larger anion still touches, with the ratio sinking deeper into the octahedral window.',
    ], answer: 'anion floor = 100 ÷ 0.4142 = 241.4 pm — the smallest anion that still touches a 100 pm cation in the rock-salt (6:6) structure' },
    { kind: 'heading', text: 'The Census Sealed' },
    { kind: 'para', text: 'Seal the census as one working loop, run it on any ion pair the examination offers. Radii in: two numbers, one register, picometres. Ratio out: cation over anion, three decimals. Window: 0.225–0.414 for CN 4, 0.414–0.732 for CN 6, above 0.732 for CN 8, with the floors 0.2247, 0.4142 and 0.7320 quotable from √(3/2) − 1, √2 − 1 and √3 − 1. Coordination: the window names it for the cation, charge balance mirrors it for the anion. Structure: 6:6 is rock salt, 8:8 is caesium chloride, 4:4 is zinc blende. And the cell census closes the loop: 4 formula units for the two close-packed arrays, 1 for the simple-cubic one — the z of every density calculation these structures will ever feed. The three registers are the anchors to memorise: 0.525, 0.934, 0.402 — sodium, caesium, zinc — each already seated in the figure of the census reads.' },
    { kind: 'para', text: 'And seal the honesty with it, because the rule’s edge cases are where the real chemistry lives. The zinc register’s 0.402 hugs the octahedral boundary, and zinc sulphide repays the ambiguity with polymorphism — two stackings, both tetrahedral — while magnesium oxide, with a similar ratio, holds the octahedral seat without wobble. Compounds with substantial covalent character can defy the windows outright, because shared electrons change the effective sizes the rule assumes; the rule is a first filter over a spherical model, not a theorem about the quantum ground state. The filters this chapter has built now connect into one chain: the unit-cell grammar counts the shares, the cubic arithmetic prices the packing, the defect census and doping preview populate the imperfections, and THIS lesson fixes why the perfect parent lattices are shaped as they are. Ahead, the close-packing lesson returns to the anion arrays to compare hcp with ccp stacking — the same holes either way — and the Born-Haber lesson converts the radii into lattice enthalpies, where the 787.2 of rock salt against the 3795 of magnesium oxide shows the same size-and-charge census pricing bonds instead of seats.' },
    { kind: 'callout', tone: 'exam', title: 'The exam-day recipe for any radius-ratio census', text: 'The marks live in the sequence, so run it the same way every time. One: write both radii with units — bare numbers forfeit the units mark. Two: compute the ratio cation ÷ anion to three decimals and SHOW the division. Three: name the window with its bounds — “0.525 lies in 0.414–0.732, the octahedral window.” Four: state the coordination number for BOTH ions (6:6, not just “six”). Five: name the structure — rock salt, caesium chloride, zinc blende — and, when asked, the cell census (4 + 4 = 4, or 1 + 1 = 1 formula units). Six: if the question flips the read (anion floor, cation ceiling), divide by or multiply by the floor ratio explicitly — 100 ÷ 0.4142 = 241.4 pm — and quote the floor itself as √2 − 1. Every step is one mark in the classic papers; candidates who jump from radii to “NaCl structure” collect the two endpoint marks and donate the method marks in between.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A cation just fits an octahedral hole in a close-packed anion array. Its limiting radius ratio equals —',
        options: ['√2 − 1 = 0.4142 — four anions touch along the square diagonal and two cap the gap', '√(3/2) − 1 = 0.2247 — the tetrahedral floor', '√3 − 1 = 0.7320 — the cubic floor', '2/√3 − 1 = 0.1547 — the triangular floor'],
        answer: 0,
        explain: 'The octahedral seat is priced by four anions in a plane touching along the square diagonal, which measures 2√2 R; the cation at the centre touches two opposite anions across it, so 2(r + R) = 2√2 R and r/R = √2 − 1 = 0.4142 (option A). Options B, C and D are the real floors of the WRONG seats — tetrahedral 0.2247, cubic 0.7320, triangular 0.1547 — and the derivation block walks option A line by line from the square geometry.' },
      { q: 'The school register gives r(Na⁺) = 95 pm and r(Cl⁻) = 181 pm. The radius ratio and the coordination it decrees are —',
        options: ['0.525 → tetrahedral, CN 4', '0.525 → octahedral, CN 6 — the rock-salt 6:6 register', '0.934 → cubic, CN 8', '0.402 → tetrahedral, CN 4'],
        answer: 1,
        explain: '95 ÷ 181 = 0.525, which sits between 0.4142 and 0.732 — the octahedral window — so each Na⁺ touches six Cl⁻ and each Cl⁻ six Na⁺: the rock-salt 6:6 structure (option B). Option C quotes the caesium register (169 ÷ 181 = 0.934, cubic, 8:8); option D quotes the zinc blende register (74 ÷ 184 = 0.402); option A seats a correct ratio in the wrong window — the classic fraction-or-window mix-up the warn callout lists.' },
      { q: 'A close-packed array contains N anions. The void census it carries is —',
        options: ['N octahedral holes and 2N tetrahedral holes', 'N octahedral holes and N tetrahedral holes', '2N octahedral holes and N tetrahedral holes', 'no holes — close packing leaves none'],
        answer: 0,
        explain: 'Per close-packed anion the array owes one octahedral hole (three anions above the gap, three below) and two tetrahedral holes (three-plus-one, on both stagger positions) — option A. Per fcc unit cell of 4 anions that is 4 octahedral plus 8 tetrahedral, the census the hole-occupancy formulas ride on: all octa filled gives 1:1 (NaCl), half the tetra gives 1:1 (ZnS), all tetra gives 2:1 (Li₂O). Option D fails on arithmetic — even the tightest sphere packing leaves 26 percent of the volume void.' },
      { q: 'Zn²⁺ (74 pm) against S²⁻ (184 pm): the radius ratio predicts —',
        options: ['0.934 → cubic hole → CsCl-type 8:8', '0.402 → tetrahedral window → ZnS-type 4:4, with Zn²⁺ in half the tetrahedral holes', '0.525 → octahedral hole → NaCl-type 6:6', '0.1547 → triangular hole → planar three-coordination'],
        answer: 1,
        explain: '74 ÷ 184 = 0.402, inside the tetrahedral window 0.225–0.414, so zinc blende seats Zn²⁺ in alternating (half) tetrahedral holes of the S²⁻ fcc array — 4 + 4 = 4 formula units per cell (option B). Option A is the caesium ratio against chloride; option C is the sodium ratio; option D quotes the triangular floor, a planar geometry ionic solids essentially never adopt. Note the honest coda: 0.402 sits near the octahedral edge, and zinc sulphide’s two polymorphs agree on CN 4 while differing only in stacking.' },
      { q: 'The isoelectronic ten-electron series N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺, Al³⁺ shows radii 171, 140, 136, 95, 65, 50 pm. What does the census establish?',
        options: ['the radius grows as the charge grows, positive or negative alike', 'all six ions have identical radii because their electron count is identical', 'the radius oscillates unpredictably across the series', 'the radius falls monotonically as the nuclear charge rises — more protons pull the same ten electrons closer'],
        answer: 3,
        explain: 'All six species carry the same ten-electron census, but the nuclear charge climbs from +7 to +13, and the radius falls steadily 171 → 50 pm with no reversal — option D. Option B mistakes equal electrons for equal radii; option A inverts the trend for the cation half of the series; option C invents an oscillation the monotone register refutes. The series is the cleanest proof that ionic radius is nuclear-charge-governed rather than electron-count-governed, and the Born-Haber lesson reuses the same shrink and swell (Na 186 → 95, Cl → 181) in the lattice-enthalpy ledger.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Compute the radius ratio for rock salt from r(Na⁺) = 95 pm and r(Cl⁻) = 181 pm, and predict the coordination number of both ions and the name of the structure.',
          solution: ['Split the census: divide the cation radius by the anion radius — 95 ÷ 181 = 0.525 (0.5249 to four decimals).', 'Seat the ratio: 0.525 lies between 0.4142 and 0.732 — squarely inside the octahedral window.', 'Read the coordination: the window decrees CN 6 for the cation, and charge balance mirrors it for the anion — a 6:6 structure.', 'Name the register: the rock-salt (NaCl) structure — Cl⁻ in a close-packed fcc array, Na⁺ filling every octahedral hole.', 'Cross-check the cell: 4 Cl⁻ (8 × 1/8 + 6 × 1/2) plus 4 Na⁺ (1 centre + 12 × 1/4 edges) = 4 formula units, the 1:1 stoichiometry the formula demands.'],
          answer: '0.525 → octahedral window → CN 6:6 — the rock-salt (NaCl) structure, 4 formula units per cell' },
        { q: 'A close-packed array contains 1.20×10²³ oxide ions. How many octahedral and tetrahedral voids does it carry? If Al³⁺ ions occupy two-thirds of the octahedral voids (the sapphire census), how many aluminium ions are present and what formula follows?',
          solution: ['Count the holes: N anions carry N octahedral + 2N tetrahedral — 1.20×10²³ octahedral and 2.40×10²³ tetrahedral voids.', 'Seat the occupancy: two-thirds of the octahedral holes filled gives 2/3 × 1.20×10²³ = 8.0×10²² Al³⁺ ions.', 'Form the ratio: Al : O = 8.0×10²² : 1.20×10²³ = 2 : 3 — cations to anions.', 'Name the formula: Al₂O₃ — the sapphire census, exactly the OpenStax worked example walked in this lesson.', 'Close the charge ledger: 2 × (+3) = +6 against 3 × (−2) = −6 — electrostatically balanced, as a real formula must be.'],
          answer: '1.20×10²³ octahedral + 2.40×10²³ tetrahedral voids; 8.0×10²² Al³⁺ → the formula Al₂O₃' },
      ] },
      { level: 'L3', questions: [
        { q: 'The zinc blende register seats Zn²⁺ at 74 pm and S²⁻ at 184 pm. Compute the radius ratio, verify it lands in the tetrahedral window, and compute the smallest Zn²⁺ radius that would push the pair into the octahedral window.',
          solution: ['Compute the ratio: 74 ÷ 184 = 0.402 (0.4022 to four decimals).', 'Seat it: 0.402 lies between 0.225 and 0.414 — inside the tetrahedral window, close to its upper edge.', 'Read the register: CN 4 — Zn²⁺ occupies alternating tetrahedral holes of the S²⁻ fcc array, half of the 2N seats, giving ZnS with 4 + 4 ions per cell.', 'Find the promotion radius: the octahedral floor is 0.4142, so r = 0.4142 × 184 = 76.2 pm — the Zn²⁺ radius at which an octahedral seating becomes possible.', 'State the margin: only 2.2 pm of headroom — a register revision of a few picometres could flip a borderline census, which is why the windows are guides with error bars, not fences.'],
          answer: '0.402 → tetrahedral window → CN 4 (ZnS 4:4); the octahedral promotion radius is 0.4142 × 184 = 76.2 pm' },
        { q: 'Lithium selenide can be described as a closest-packed array of selenide ions with lithium ions in ALL of the tetrahedral holes. Using the void census, derive the formula of lithium selenide and count the ions per fcc unit cell.',
          solution: ['Count the holes: per N Se²⁻ anions the close-packed array carries 2N tetrahedral holes.', 'Seat the occupancy: all 2N holes filled by Li⁺ gives 2N cations against N anions — a 2:1 census.', 'Write the formula: Li₂Se.', 'Count per cell: an fcc cell holds 4 anions (8 × 1/8 corners + 6 × 1/2 faces) and therefore 8 tetrahedral holes — all filled by 8 Li⁺.', 'Verify the cell stoichiometry: 8 Li⁺ : 4 Se²⁻ = 2 : 1 per cell, and the charge ledger closes at 8 × (+1) = 8 against 4 × (−2) = 8.'],
          answer: 'Li₂Se; 8 Li⁺ and 4 Se²⁻ per fcc unit cell — all 8 tetrahedral holes filled' },
      ] },
      { level: 'L5', questions: [
        { q: 'A solid AB crystallizes in the NaCl (rock-salt) structure, and its cation has radius 100 pm. Using the octahedral floor ratio, compute the minimum anion radius that still allows contact in an octahedral hole, and state what happens if the real anion is smaller than your answer.',
          solution: ['State the floor: in the octahedral geometry the limiting ratio is √2 − 1 = 0.4142 — the cation at exact contact with all six surrounding anions.', 'Set the condition: contact requires r⁺ ≥ 0.4142 × r⁻; rearranged for the smallest admissible anion, r⁻ = r⁺ ÷ 0.4142.', 'Substitute the census: r⁻ = 100 ÷ 0.4142 = 241.4 pm — the anion floor for a 100 pm cation in six-coordination.', 'Interpret the inequality: an anion smaller than 241.4 pm cannot be touched in the octahedral seat, and the census demotes the pair toward tetrahedral (CN 4) seating instead.', 'Name the school read: cation ÷ window floor — 100 ÷ 0.4142 = 241.4 pm, the register quoted in every solid-state classroom, always with the floor itself quoted as √2 − 1.'],
          answer: 'anion floor = 100 ÷ 0.4142 = 241.4 pm; a smaller anion demotes the structure toward tetrahedral (CN 4) coordination',
          figures: [{ caption: 'the anion-floor walk: the octahedral floor 0.4142 divides the 100 pm cation radius into the 241.4 pm anion floor — the school read, one division long.', svg: fphys7E(640, 330, 'Anion floor computation walk from a 100 picometre cation through the octahedral floor to 241.4 picometres', [
            t7e(320, 24, 'the anion-floor walk — cation 100 pm in the octahedral window', 15, f7E.ink, 'middle', '700'),
            b7e(40, 52, 560, 62, f7E.white, f7E.sep),
            t7e(320, 76, 'given: a rock-salt-structure AB solid, r⁺ = 100 pm, anion radius unknown', 12.5, f7E.ink, 'middle'),
            t7e(320, 98, 'the octahedral floor: contact requires r⁺/r⁻ ≥ 0.4142 (√2 − 1)', 12.5, f7E.tealInk, 'middle'),
            a7e(320, 118, 320, 136, f7E.mid, 2),
            b7e(40, 140, 560, 56, f7E.white, f7E.sep),
            t7e(320, 162, 'floor condition: r⁺ = 0.4142 × r⁻  →  r⁻ = r⁺ ÷ 0.4142', 12.5, f7E.ink, 'middle'),
            t7e(320, 184, 'substitute the census: r⁻ = 100 ÷ 0.4142', 12.5, f7E.ink, 'middle'),
            a7e(320, 200, 320, 218, f7E.mid, 2),
            b7e(40, 222, 560, 62, f7E.panel, f7E.teal),
            t7e(320, 246, 'r⁻ = 241.4 pm — the smallest anion that still touches', 13.5, f7E.ink, 'middle', '700'),
            t7e(320, 268, 'smaller anions leave the cation rattling; larger ones sink deeper into the window', 11.5, f7E.tealInk, 'middle'),
            t7e(320, 308, 'the school read: divide the cation radius by the window floor — never round the floor itself', 12, f7E.ink, 'middle'),
          ]) }] },
        { q: 'Three AB solids are screened for structure. Candidate P shows a radius ratio of 0.39; candidate Q shows 0.55; candidate R shows 0.86. Classify each candidate by window, coordination number and structure name, and identify which candidate sits closest to a window edge — the one most likely to defy the classification.',
          solution: ['Classify P: 0.39 lies between 0.225 and 0.414 — the tetrahedral window — CN 4, a zinc-blende (ZnS-type) 4:4 structure.', 'Classify Q: 0.55 lies between 0.414 and 0.732 — the octahedral window — CN 6, a rock-salt (NaCl-type) 6:6 structure.', 'Classify R: 0.86 exceeds 0.732 — the cubic window — CN 8, a caesium-chloride (CsCl-type) 8:8 structure in the simple-cubic anion array.', 'Locate the edge risk: P sits at 0.39, only 0.024 below the 0.414 boundary; Q (0.55) is mid-window and R (0.86) is well clear — P carries the thinnest margin.', 'Flag the honest caveat: the near-edge candidate P is the likeliest to defy the census — real crystals add covalent character and lattice-enthalpy terms the sphere model ignores, and borderline registers (ZnS itself at 0.402) are exactly where exceptions live.'],
          answer: 'P: CN 4, ZnS-type 4:4; Q: CN 6, NaCl-type 6:6; R: CN 8, CsCl-type 8:8; P is nearest the 0.414 edge and most likely to defy the rule',
          figures: [{ caption: 'the window-classification walk: three screened ratios (0.39, 0.55, 0.86) seat in the tetrahedral, octahedral and cubic windows — CN 4, 6 and 8 verdicts, with the edge-hugging candidate flagged.', svg: fphys7E(680, 330, 'Window classification walk with three ratio rows seating tetrahedral octahedral and cubic verdicts', [
            t7e(340, 24, 'the window-classification walk — three ratios, three verdicts', 15, f7E.ink, 'middle', '700'),
            e7eChip(40, 64, 'ratio = 0.39', f7E.panel, f7E.teal),
            a7e(146, 74, 186, 74, f7E.mid, 2),
            e7eChip(190, 64, 'tetrahedral · 0.225–0.414', f7E.panel2, f7E.amber),
            a7e(378, 74, 418, 74, f7E.mid, 2),
            b7e(422, 54, 216, 40, f7E.panel, f7E.teal, 8),
            t7e(530, 70, 'CN 4 — ZnS-type 4:4', 12, f7E.ink, 'middle', '700'),
            t7e(530, 86, 'cation in tetrahedral holes', 10, f7E.tealInk, 'middle'),
            e7eChip(40, 138, 'ratio = 0.55', f7E.panel, f7E.teal),
            a7e(146, 148, 186, 148, f7E.mid, 2),
            e7eChip(190, 138, 'octahedral · 0.414–0.732', f7E.panel2, f7E.amber),
            a7e(372, 148, 412, 148, f7E.mid, 2),
            b7e(422, 128, 216, 40, f7E.panel, f7E.teal, 8),
            t7e(530, 144, 'CN 6 — NaCl-type 6:6', 12, f7E.ink, 'middle', '700'),
            t7e(530, 160, 'cation in octahedral holes', 10, f7E.tealInk, 'middle'),
            e7eChip(40, 212, 'ratio = 0.86', f7E.panel, f7E.teal),
            a7e(146, 222, 186, 222, f7E.mid, 2),
            e7eChip(190, 212, 'cubic · above 0.732', f7E.panel2, f7E.orange),
            a7e(340, 222, 380, 222, f7E.mid, 2),
            b7e(422, 202, 216, 40, f7E.panel, f7E.teal, 8),
            t7e(530, 218, 'CN 8 — CsCl-type 8:8', 12, f7E.ink, 'middle', '700'),
            t7e(530, 234, 'cation in cubic holes', 10, f7E.tealInk, 'middle'),
            t7e(340, 296, 'classify from the ratio alone — window first, structure name second', 12.5, f7E.tealInk, 'middle', '700'),
            t7e(340, 316, 'the candidate nearest a window edge carries the widest error bar — flag it', 12, f7E.ink, 'middle'),
          ]) }] },
      ] },
    ] },
  ],
}

// v-fphys705.ts P02 reads the export under the ch-06-style short name; keep both
// so the seat harness and the chapter contract (lessonFphys7E) both resolve.
export const lessonFphysE: Lesson = lessonFphys7E
