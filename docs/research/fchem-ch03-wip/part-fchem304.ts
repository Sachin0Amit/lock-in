/* part-fchem304 — seat 304, lesson 3.4 'Isotopes Counted' */
import type { Lesson } from '../../../src/data/library/types'

const fcD = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fE3 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const fchem3DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const fD3Txt = (x: number, y: number, s: string, size = 13, color = fcD.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fE3}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const fD3Line = (x1: number, y1: number, x2: number, y2: number, color = fcD.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const fD3Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const fD3Circle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const fD3Arrow = (x1: number, y1: number, x2: number, y2: number, color = fcD.ink, w = 1.8): string =>
  fD3Line(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

/* body SVG (i): the hydrogen isotope census panel */
const figD_Hcensus = fchem3DSvg(660, 316, 'The hydrogen isotope census panel: protium, deuterium and tritium with proton and neutron counts and A values', [
  fD3Txt(330, 26, 'The hydrogen family: same Z = 1, three neutron counts', 15, fcD.ink, 'middle', '700'),
  fD3Txt(100, 56, 'isotope', 11, fcD.tealInk, 'middle', '700'),
  fD3Txt(300, 56, 'nucleus census', 11, fcD.tealInk, 'middle', '700'),
  fD3Txt(520, 56, 'census grammar', 11, fcD.tealInk, 'middle', '700'),
  fD3Line(24, 66, 636, 66, fcD.sep, 1.5),
  fD3Box(28, 82, 144, 44, fcD.panel, fcD.amber),
  fD3Txt(100, 100, 'protium', 13, fcD.ink, 'middle', '700'),
  fD3Txt(100, 118, 'H-1', 11, fcD.orange, 'middle', '700'),
  fD3Circle(216, 104, 11, fcD.amber, fcD.ink, 1.5),
  fD3Txt(216, 108, 'p', 10, fcD.white, 'middle', '700'),
  fD3Txt(244, 108, '0 neutrons', 11, fcD.tealInk, 'start', '600'),
  fD3Txt(430, 98, '1 proton + 0 neutrons', 12, fcD.ink, 'start', '600'),
  fD3Txt(430, 118, 'A = 1 + 0 = 1', 12, fcD.orange, 'start', '700'),
  fD3Line(28, 140, 632, 140, fcD.sep, 1.5),
  fD3Box(28, 164, 144, 44, fcD.panel, fcD.amber),
  fD3Txt(100, 182, 'deuterium', 13, fcD.ink, 'middle', '700'),
  fD3Txt(100, 200, 'H-2', 11, fcD.orange, 'middle', '700'),
  fD3Circle(216, 186, 11, fcD.amber, fcD.ink, 1.5),
  fD3Txt(216, 190, 'p', 10, fcD.white, 'middle', '700'),
  fD3Circle(246, 186, 11, fcD.teal, fcD.ink, 1.5),
  fD3Txt(246, 190, 'n', 10, fcD.white, 'middle', '700'),
  fD3Txt(430, 180, '1 proton + 1 neutron', 12, fcD.ink, 'start', '600'),
  fD3Txt(430, 200, 'A = 1 + 1 = 2', 12, fcD.orange, 'start', '700'),
  fD3Line(28, 222, 632, 222, fcD.sep, 1.5),
  fD3Box(28, 246, 144, 44, fcD.panel, fcD.amber),
  fD3Txt(100, 264, 'tritium', 13, fcD.ink, 'middle', '700'),
  fD3Txt(100, 282, 'H-3', 11, fcD.orange, 'middle', '700'),
  fD3Circle(216, 268, 11, fcD.amber, fcD.ink, 1.5),
  fD3Txt(216, 272, 'p', 10, fcD.white, 'middle', '700'),
  fD3Circle(246, 268, 11, fcD.teal, fcD.ink, 1.5),
  fD3Txt(246, 272, 'n', 10, fcD.white, 'middle', '700'),
  fD3Circle(276, 268, 11, fcD.teal, fcD.ink, 1.5),
  fD3Txt(276, 272, 'n', 10, fcD.white, 'middle', '700'),
  fD3Txt(430, 262, '1 proton + 2 neutrons', 12, fcD.ink, 'start', '600'),
  fD3Txt(430, 282, 'A = 1 + 2 = 3', 12, fcD.orange, 'start', '700'),
  fD3Txt(330, 306, 'Z = 1 for all three — the neutron column alone climbs 0, 1, 2', 11.5, fcD.tealInk, 'middle', '600')
])

/* body SVG (ii): the chloride weighted-average see-saw, 35.5 with 35.45 beside it */
const figD_Seesaw = fchem3DSvg(660, 330, 'The chloride weighted average drawn as a see-saw: 75 percent chlorine-35 and 25 percent chlorine-37 balance at 35.5, with the precise ladder mark at 35.45 beside it', [
  fD3Txt(330, 26, 'The chloride weighted average as a see-saw', 14, fcD.ink, 'middle', '700'),
  fD3Box(104, 64, 96, 44, fcD.panel2, fcD.orange),
  fD3Txt(152, 82, 'Cl-35', 13, fcD.ink, 'middle', '700'),
  fD3Txt(152, 100, '75%', 12, fcD.orange, 'middle', '700'),
  fD3Box(456, 64, 96, 44, fcD.panel2, fcD.orange),
  fD3Txt(504, 82, 'Cl-37', 13, fcD.ink, 'middle', '700'),
  fD3Txt(504, 100, '25%', 12, fcD.orange, 'middle', '700'),
  fD3Line(90, 112, 570, 112, fcD.ink, 2),
  fD3Line(270, 114, 248, 154, fcD.ink, 1.8),
  fD3Line(270, 114, 292, 154, fcD.ink, 1.8),
  fD3Line(248, 154, 292, 154, fcD.ink, 1.8),
  fD3Line(90, 212, 570, 212, fcD.ink, 2),
  fD3Line(90, 206, 90, 218, fcD.ink, 2),
  fD3Line(210, 206, 210, 218, fcD.ink, 2),
  fD3Line(330, 206, 330, 218, fcD.ink, 2),
  fD3Line(450, 206, 450, 218, fcD.ink, 2),
  fD3Line(570, 206, 570, 218, fcD.ink, 2),
  fD3Txt(90, 234, '34', 12, fcD.ink),
  fD3Txt(210, 234, '35', 12, fcD.ink),
  fD3Txt(330, 234, '36', 12, fcD.ink),
  fD3Txt(450, 234, '37', 12, fcD.ink),
  fD3Txt(570, 234, '38', 12, fcD.ink),
  fD3Arrow(270, 158, 270, 204, fcD.orange, 1.8),
  fD3Txt(282, 172, 'school ladder lands at 35.5', 12, fcD.orange, 'start', '700'),
  fD3Circle(264, 212, 4, fcD.teal),
  fD3Line(264, 220, 264, 252, fcD.teal, 2, '5 4'),
  fD3Txt(264, 272, 'precise ladder lands beside it at 35.45', 11.5, fcD.tealInk, 'middle', '600')
])

/* body SVG (iii): the Ca-40 vs Ar-40 isobar boxes */
const figD_Isobars = fchem3DSvg(660, 318, 'Isobar boxes for calcium-40 and argon-40: different Z and N routes that both reach mass number 40', [
  fD3Txt(330, 26, 'Isobars: calcium-40 and argon-40 share A = 40', 14, fcD.ink, 'middle', '700'),
  fD3Box(40, 48, 286, 196, fcD.white, fcD.amber),
  fD3Txt(183, 76, 'calcium-40', 14, fcD.ink, 'middle', '700'),
  fD3Txt(183, 104, 'Z = 20 protons', 12.5, fcD.ink),
  fD3Txt(183, 126, 'N = 20 neutrons', 12.5, fcD.ink),
  fD3Txt(183, 150, 'A = 20 + 20 = 40', 12.5, fcD.orange, 'middle', '700'),
  fD3Txt(183, 186, 'element: calcium (Z = 20)', 11.5, fcD.tealInk),
  fD3Box(334, 48, 286, 196, fcD.white, fcD.teal),
  fD3Txt(477, 76, 'argon-40', 14, fcD.ink, 'middle', '700'),
  fD3Txt(477, 104, 'Z = 18 protons', 12.5, fcD.ink),
  fD3Txt(477, 126, 'N = 22 neutrons', 12.5, fcD.ink),
  fD3Txt(477, 150, 'A = 18 + 22 = 40', 12.5, fcD.orange, 'middle', '700'),
  fD3Txt(477, 186, 'element: argon (Z = 18)', 11.5, fcD.tealInk),
  fD3Box(140, 262, 380, 40, fcD.panel, fcD.sep),
  fD3Txt(330, 288, 'same A = 40, different Z — the isobar pair', 13, fcD.ink, 'middle', '700')
])

/* body SVG (iv): the N = A − Z census ladder on gold */
const figD_GoldLadder = fchem3DSvg(560, 310, 'The census ladder for gold: mass number 197, atomic number 79, neutron number 118', [
  fD3Txt(280, 26, 'The census ladder on gold: N = A − Z', 14, fcD.ink, 'middle', '700'),
  fD3Box(120, 48, 320, 58, fcD.panel, fcD.amber),
  fD3Txt(280, 72, 'A = 197', 14, fcD.ink, 'middle', '700'),
  fD3Txt(280, 92, 'mass number — protons + neutrons', 11, fcD.tealInk),
  fD3Arrow(280, 106, 280, 138, fcD.ink, 1.8),
  fD3Txt(294, 126, 'subtract the protons', 11.5, fcD.orange, 'start', '600'),
  fD3Box(120, 138, 320, 58, fcD.panel2, fcD.orange),
  fD3Txt(280, 162, 'Z = 79', 14, fcD.ink, 'middle', '700'),
  fD3Txt(280, 182, 'the protons', 11, fcD.tealInk),
  fD3Arrow(280, 196, 280, 228, fcD.ink, 1.8),
  fD3Txt(294, 216, 'whatever remains is the neutrons', 11.5, fcD.orange, 'start', '600'),
  fD3Box(120, 228, 320, 62, fcD.white, fcD.teal),
  fD3Txt(280, 254, 'N = 197 − 79 = 118', 14, fcD.tealInk, 'middle', '700'),
  fD3Txt(280, 274, 'check: 79 + 118 = 197', 11, fcD.ink)
])

/* solution SVG: the carbon ladder rung by rung (used inside an L3 exercise) */
const figD_CarbonWalk = fchem3DSvg(620, 232, 'The carbon weighted-average ladder: 12 times 0.9893 plus 13.00335 times 0.0107 sums to 12.0107, printed as 12.011', [
  fD3Txt(310, 24, 'The carbon ladder, rung by rung', 13, fcD.ink, 'middle', '700'),
  fD3Box(60, 44, 500, 44, fcD.panel, fcD.sep),
  fD3Txt(310, 64, '12 × 0.9893 = 11.8716', 12.5, fcD.ink, 'middle', '600'),
  fD3Txt(310, 80, 'the carbon-12 share of the average', 10.5, fcD.tealInk),
  fD3Box(60, 100, 500, 44, fcD.panel, fcD.sep),
  fD3Txt(310, 120, '13.00335 × 0.0107 = 0.139136', 12.5, fcD.ink, 'middle', '600'),
  fD3Txt(310, 136, 'the carbon-13 share', 10.5, fcD.tealInk),
  fD3Box(60, 156, 500, 52, fcD.panel2, fcD.orange),
  fD3Txt(310, 178, 'sum: 12.010736 ≈ 12.0107', 13, fcD.ink, 'middle', '700'),
  fD3Txt(310, 196, 'the table prints this as 12.011', 11, fcD.orange, 'middle', '600')
])

export const lessonFchem304: Lesson = {
  id: 'fchem-isotopes-counted',
  number: '3.4',
  title: 'Isotopes Counted',
  concepts: ['Atomic number and mass number', 'Isotopes', 'Isobars and isotones', 'Weighted-average atomic masses', 'The carbon-12 mole tie', 'Why the price list shows decimals'],
  objectives: [
    'Run the Z, A, N census on real nuclei, closing every count through $N = A - Z$.',
    'Explain why atomic masses carry decimals as honest weighted averages of isotope families.',
    'Walk the chlorine, carbon and oxygen ladders at both school and precise registers without mixing them.',
    'Tie the isotope picture back to the chapter 2 mole ledger through the exact carbon-12 definition.'
  ],
  prerequisites: ['fchem-model-ladder', 'fchem-mole-ledger'],
  sources: ['ncert-class9-atoms-molecules', 'ncert-class11-chem-u2'],
  blocks: [
    { kind: 'heading', text: 'The price list that prints decimals' },
    { kind: 'para', text: 'Open any periodic table and look at the mass column. Sodium sits near a clean 23, but chlorine prints 35.5, carbon prints 12.011, and oxygen prints 16.00 with two trailing zeros that look almost deliberate. Nothing on that page is broken. The decimals are the subject of this lesson, and by the end of it every digit in that column will trace back to a counted nucleus and an honest weighted average. The table is not rounding lazily; it is reporting family data.' },
    { kind: 'para', text: 'The column looks authoritative, and it is — but it is also a summary, and a summary hides a story. Behind every entry stands a crowd of nuclei that are not identical twins but near-twins: same element, slightly different mass. The printed number is the average weight of that family, weighted by how often each member occurs. Read it carelessly and you might think every chlorine atom weighs 35.5 units; read it correctly and you know that a natural sample mixes two chlorine weights in a three-to-one ratio, and 35.5 is the honest compromise. This lesson teaches the correct reading, from the nucleus outward.' },
    { kind: 'para', text: 'Chapter 2 built the mole ledger: we weighed elements by the mole and used $6.022 \\times 10^{23}$ as the counting number without ever asking where the masses in the ledger came from. This lesson goes one floor down. The mass of one mole is the mass of an enormous crowd of atoms, and the atoms in that crowd are not all identical — they are a small family of heavier and lighter twins. The decimals in the price list are the average weight of the twins, and each average can be rebuilt from exactly two ingredients: a census of each nucleus, and the share of each twin in the crowd.' },
    { kind: 'para', text: 'The plan is a walk, not a leap. First we fix the census grammar — Z, A and N — that names every nucleus exactly. Then we meet isotopes, the twins themselves, through the named hydrogen family and the carbon family. Then the weighted average is built twice for chlorine, once at school depth and once at laboratory precision, and both ladders stay side by side on the page. Carbon and oxygen get their own walks, isobars and isotones extend the vocabulary, and the final stop closes the loop with the mole definition itself. Keep a pencil ready: every ladder in this lesson closes in three short steps.' },
    { kind: 'callout', tone: 'insight', title: 'What changes after this lesson', text: 'After this lesson the periodic table stops being a list of single weights and becomes a summary of family averages. When chapter 2 said that 1 mol of chlorine weighs about 35.5 g, that sentence was using the price list; now you can rebuild the 35.5 from the nuclei that make it, and you can say precisely how the more careful 35.45 differs from it.' },
    { kind: 'para', text: 'Two chapters stand behind this one. The model-ladder lesson fixed the picture of the atom — a dense nucleus holding the protons and neutrons, electrons occupying the space around it — and the mole ledger taught us to weigh matter by counting crowds. This lesson sits exactly between them: it reads the nucleus with the census grammar, and it explains the masses the ledger used. Where chapter 2 asked how much a mole weighs, this lesson asks why that number carries a decimal — and answers it by counting the nucleus itself.' },

    { kind: 'heading', text: 'Z, A, N: the census grammar' },
    { kind: 'para', text: 'Every nucleus is fully described by three counted numbers. The atomic number Z counts protons and acts as the identity card of the element: an atom with Z = 1 is hydrogen, an atom with Z = 79 is gold, and no two elements share the same Z. The mass number A counts nucleons — the protons and neutrons together — because both of them sit in the nucleus and both carry nearly the same mass. The neutron number N counts the neutrons alone, the quietest member of the trio and the one the periodic table never prints.' },
    { kind: 'para', text: 'The three numbers are locked together by one subtraction. Since A counts protons plus neutrons and Z counts the protons, the neutrons are whatever remains: $N = A - Z$. Isotope names written like carbon-14 read the mass number straight off the label, so the name carries A and the element name carries Z, and N is always one subtraction away. That subtraction is the single most used line of this chapter; every census we run, from hydrogen to uranium, will close through it and then verify itself by adding back.' },
    { kind: 'equation', latex: 'N = A - Z', note: 'The census grammar: mass number minus atomic number leaves the neutron count.' },
    { kind: 'para', text: 'One habit keeps the grammar honest: always close the census by adding back. Subtract to find N, then verify Z + N = A before trusting the card. The habit costs one line of arithmetic and catches every transcription slip — a swapped digit, a missed neutron, a name misread as a proton count. Professional chemistry works the same way: no census is reported until the two independent paths to A agree. We will run the check on every nucleus in this lesson, from the barest hydrogen to the heavy uranium nucleus.' },
    { kind: 'para', text: 'Run the grammar on the gold atom we first census in the model-ladder lesson. Gold carries $Z = 79$ protons and $A = 197$ nucleons in total, so $N = A - Z = 197 - 79 = 118$: the gold nucleus holds 118 neutrons. The check is the whole point of writing the line — 79 + 118 = 197, so the nucleon bookkeeping closes exactly. One subtraction, one verification, and the nucleus is completely specified. The figure below walks that subtraction as a three-step ladder, and the same three steps will run for every nuclide in this lesson.' },
    { kind: 'figure', caption: 'The census ladder for gold: start from A = 197, remove the Z = 79 protons, and N = 118 neutrons remain.', svg: figD_GoldLadder },
    { kind: 'para', text: 'The grammar also explains why the table needs all three numbers. Z alone says which element the atom is, but it says nothing about how heavy the nucleus is. A says how many nucleons the nucleus holds, but many completely different nuclei can share the same A, as we will see when calcium-40 and argon-40 appear later in the lesson. Only the pair Z and N — or equivalently Z and A — pins down one exact nuclear species. Chemists call such a species a nuclide, and the census is how a nuclide is named without ambiguity.' },
    { kind: 'callout', tone: 'definition', title: 'The three questions every census answers', text: 'Before any isotope arithmetic, a nucleus must answer three questions. Which element is it? Read Z. How heavy is it? Read A. How are the nucleons split? Subtract: $N = A - Z$. The answers form the census card, and every later idea in this chapter — isotopes, isobars, weighted averages, the mole tie — is written on census cards.' },
    { kind: 'terms', items: [
      { term: 'Atomic number (Z)', def: 'The count of protons in a nucleus. It fixes the identity of the element and the seat in the periodic table; every atom of an element shares it.' },
      { term: 'Mass number (A)', def: 'The count of nucleons, protons plus neutrons together. It appears in isotope names such as carbon-14 and drives the census subtraction.' },
      { term: 'Neutron number (N)', def: 'The count of neutrons, recovered as $N = A - Z$. It is the column in which atoms of one element differ from each other.' },
      { term: 'Nuclide', def: 'One exact nuclear species, named completely by its census card — for instance the gold nuclide with Z = 79 and A = 197.' }
    ] },
    { kind: 'table', caption: 'A first census table, built only from nuclei this chapter pins', head: ['Nuclide', 'Z (protons)', 'N (neutrons)', 'A (nucleons)'], rows: [
      ['hydrogen-1', '1', '0', '1'],
      ['carbon-14', '6', '8', '14'],
      ['gold-197', '79', '118', '197'],
      ['uranium-238', '92', '146', '238']
    ] },
    { kind: 'para', text: 'Reading the table above is itself a small lesson in scale. Hydrogen-1 is the only nuclide in it with an empty neutron column; carbon-14 balances six protons against eight neutrons; and the heavy entries show neutrons pulling ahead of protons. Yet the grammar treats them all identically — the name gives A, the element gives Z, one subtraction gives N, one addition verifies. A rule that spans a factor of two hundred in nucleon count without modification is a rule worth memorizing.' },
    { kind: 'callout', tone: 'warn', title: 'Do not read A as a weight in grams', text: 'The mass number is a count of nucleons, not a mass in grams. It tracks the mass of one nucleus closely, but the price list speaks in grams per mole of a whole isotope family, and the bridge between the count A and the printed decimal is the weighted average built later in this lesson. Keep the two ideas in separate pockets.' },

    { kind: 'heading', text: 'Isotopes: same Z, different N' },
    { kind: 'para', text: 'Here is the discovery that makes decimals necessary. Take one element, so Z is fixed. The protons cannot change without changing the element itself, but the neutrons are a separate census column, and nuclei of the same element can carry different neutron counts. Atoms with the same Z but different N — and therefore different A — are called isotopes. They are chemically the same element, because chemistry is governed by the electrons and the electrons track Z, but they are physically different nuclei with different masses.' },
    { kind: 'para', text: 'The definition is worth stating with care, because two near-misses confuse it. Isotopes are not different elements — they share Z, so they sit in the same seat of the periodic table and carry the same chemistry. And isotopes are not different states — no ordinary reaction rearranges a nucleus by adding neutrons; the neutron count is fixed at the birth of the nucleus. An isotope is simply one member of the family of nuclei that an element supports, each member named by its mass number and distinguished from its siblings only by the neutron column.' },
    { kind: 'para', text: 'Hydrogen gives the family its named celebrities, and the census panel below lays all three out in one picture. Protium carries 1 proton and 0 neutrons, so $A = 1 + 0 = 1$. Deuterium carries 1 proton and 1 neutron, so $A = 1 + 1 = 2$. Tritium carries 1 proton and 2 neutrons, so $A = 1 + 2 = 3$. No other element displays its isotopes so dramatically, because adding one neutron to a nucleus that holds only one proton nearly doubles the mass; for heavy elements the twins differ by only a small percentage. The proton column never moves; that is what makes all three hydrogen.' },
    { kind: 'figure', caption: 'The hydrogen census panel: all three isotopes hold Z = 1, and only the neutron column climbs from 0 to 1 to 2.', svg: figD_Hcensus },
    { kind: 'para', text: 'The panel shows the isotope pattern in its purest form, and the same pattern runs through every element of the table, including the carbon that anchors the mole. The image below shows the idea as three identical atoms in cut-away: the outer shells and the overall size read the same from the outside, while the inner bead rings differ from nucleus to nucleus. The picture carries the structure of the family; the exact counts stay here in the text and in the census panel, where they can actually be checked.' },
    { kind: 'image', src: '/figures/foundation-chemistry/fchem-3-4-isotopes.webp', alt: 'Three identical silver atoms shown in cut-away, each with a different pattern of inner bead rings around the central core', caption: 'Three isotopes drawn as identical atoms in cut-away: the outer structure matches, the inner bead rings differ — the counts live in the census table, never in the picture.' },
    { kind: 'para', text: 'The cut-away view earns its place in one more way: it separates what the eye can check from what only the census can check. From outside, the three atoms are indistinguishable — same size, same shells, same place in the table. Only the census, or a genuinely nuclear measurement, reveals which member of the family an atom belongs to. That is why every count in this lesson lives in tables and ladders rather than in pictures: pictures assert structure, and the counts behind the structure must be verifiable arithmetic.' },
    { kind: 'para', text: 'Carbon follows the same script one row down. Carbon carries $Z = 6$, so carbon-12 is the nuclide with $N = 12 - 6 = 6$ neutrons; carbon-13 stretches the neutron count to 7; and carbon-14 holds 6 protons and 8 neutrons, which the census confirms as $6 + 8 = 14$. The element stays carbon through all three, because the proton count never moves. When the mole tie closes at the end of this lesson, it will be the carbon-12 member of this family that carries the definition, and you should already see why: it is the lightest and most famous of the carbon twins.' },
    { kind: 'para', text: 'Heavy nuclei carry big censuses. Uranium-238 announces $A = 238$ in its name and carries $Z = 92$ protons, so the grammar gives $N = 238 - 92 = 146$ neutrons. One element, one isotope, and the arithmetic closes: 92 + 146 = 238. Notice how the neutron count outgrows the proton count in heavy nuclei — 146 against 92 — and the census grammar captures that drift without any new machinery. The grammar is not a model of the nucleus; it is bookkeeping, and bookkeeping is exactly what makes the next section possible.' },
    { kind: 'para', text: 'Why does chemistry barely notice the twins while the price list notices them constantly? Chemistry is played by electrons, and in a neutral atom the electron count equals the proton count Z — identical across the family, so the twins react alike and bond alike. But weighing is played by nuclei, and the nuclei differ in mass. That division of labor — electrons decide behavior, nuclei decide weight — is why isotopes stayed invisible to early chemistry, and why the mass column of the table is where the family structure finally shows.' },
    { kind: 'callout', tone: 'historical', title: 'How the twins got their name', text: 'The word isotope means same place: isotopes of an element occupy the same place in the periodic table, because Z, not A, decides the seat. The name encodes the central lesson of this section — the table is organized by proton count, and the twins differ only in the neutron column that the table never prints.' },

    { kind: 'heading', text: 'The weighted average: the chloride walk at two depths' },
    { kind: 'para', text: 'Now the decimals can be attacked head-on. A natural sample of chlorine is not one nucleus repeated billions of times; it is a mixture. Roughly three quarters of the atoms are chlorine-35 and one quarter are chlorine-37, where 35 and 37 are the mass numbers A of the two isotopes. A mole of chlorine therefore weighs neither 35 g nor 37 g but something in between, tilted toward the majority isotope. The price list averages the family, and the averaging rule is a weighted average: multiply each isotope mass by its share of the crowd, then add the pieces.' },
    { kind: 'equation', latex: '\\bar{A} = f_1 A_1 + f_2 A_2', note: 'The weighted-average rule: each isotope mass A times its abundance fraction f, summed over the whole family.' },
    { kind: 'para', text: 'The word weighted deserves attention, because it is what separates an average from a guess. If the two chlorine isotopes appeared equally often, the average would sit midway at 36; because chlorine-35 appears three times as often, the average is pulled three quarters of the way toward 35. The abundance fractions are the weights, and they must sum to exactly 1 so that the whole crowd is accounted for. Every ladder in this lesson begins with that check — convert the shares to fractions, confirm they close to 1, and only then multiply.' },
    { kind: 'para', text: 'The school register runs that rule with rounded inputs. It takes the isotope masses to be the mass numbers 35 and 37, and it takes the shares to be the tidy fractions 0.75 and 0.25. The derivation below walks the three steps — split, take, check — and the walk lands on exactly 35.5, the value school books print for chlorine. Nothing here is approximate in spirit: inside the school register, the answer 35.5 is exact, because the register declared its rounding before computing.' },
    { kind: 'derivation', title: 'The school chloride ladder, walked step by step', statement: 'The school register claims chlorine averages 35.5 from a 75/25 mix of the two chlorine isotopes, and the claim can be rebuilt from the rule alone.', steps: [
      { label: 'Split', formula: 'f_1 = 0.75, \\quad f_2 = 0.25', explanation: 'Three of every four chlorine atoms are chlorine-35 and one in four is chlorine-37, so the fractions are 0.75 and 0.25, and they sum to $0.75 + 0.25 = 1$.' },
      { label: 'Take', formula: '\\bar{A} = 35 \\times 0.75 + 37 \\times 0.25', explanation: 'Multiply each isotope mass by its fraction. The two pieces are $35 \\times 0.75 = 26.25$ and $37 \\times 0.25 = 9.25$.' },
      { label: 'Check', formula: '\\bar{A} = 26.25 + 9.25 = 35.5', explanation: 'The pieces sum to exactly 35.5, and the fraction check $0.75 + 0.25 = 1$ confirms that no member of the family was dropped from the average.' }
    ], result: 'School register: the weighted average of the chlorine pair is exactly 35.5.' },
    { kind: 'para', text: 'The school register is not a toy; it is the register in which most classroom and exam arithmetic lives, and it deserves respect for its transparency. The inputs are small integers and tidy fractions, every product can be checked mentally, and the answer 35.5 repeats exactly in book after book because the rounding rules are declared up front. When a later register refines the inputs, it refines the answer by the same amount and in the same direction — 35.5 becomes 35.45 — so the registers agree on the story even when they differ in the last decimal.' },
    { kind: 'para', text: 'The see-saw in the figure below is the same computation drawn as a balance. The chlorine-35 crowd of 75 percent sits at mass 35 on the left arm, the chlorine-37 quarter sits at 37 on the right arm, and the balance point settles at 35.5 — much closer to 35 than to 37, exactly as a 75/25 tilt demands. Beside the school mark, the figure also shows the precise ladder landing at 35.45, and the two marks together tell the two-register story at a single glance: same see-saw, different rounding habits.' },
    { kind: 'figure', caption: 'The chloride see-saw: the 75/25 weighting balances the school ladder at exactly 35.5, while the precise ladder lands beside it at 35.45.', svg: figD_Seesaw },
    { kind: 'para', text: 'The precise register repeats the identical walk with measured inputs instead of rounded ones. The isotope masses are measured rather than taken to be A: chlorine-35 weighs 34.96885 units and chlorine-37 weighs 36.96590 units on the same scale. The abundances are measured too: 0.7576 and 0.2424, which still sum to exactly 1.0000. The derivation below runs the same three steps with this richer data, and the ladder lands at 35.453, which the printed table rounds to 35.45 — the value you will actually see in the mass column.' },
    { kind: 'derivation', title: 'The precise chlorine ladder, same walk with measured data', statement: 'The laboratory register uses measured isotope masses and measured abundances, rounding only at the very end.', steps: [
      { label: 'Split', formula: 'f_1 = 0.7576, \\quad f_2 = 0.2424', explanation: 'The measured abundances of the two chlorine isotopes, and they close the fraction check at $0.7576 + 0.2424 = 1.0000$.' },
      { label: 'Take', formula: '\\bar{A} = 34.96885 \\times 0.7576 + 36.96590 \\times 0.2424', explanation: 'Each isotope carries its own measured mass, not the rounded school integer. The two products are 26.4924 and 8.9605.' },
      { label: 'Check', formula: '\\bar{A} = 26.4924 + 8.9605 = 35.453 \\approx 35.45', explanation: 'The precise ladder lands at 35.453, which the printed table rounds to 35.45. The school ladder rounded first and computed; this ladder computed and rounded last.' }
    ], result: 'Precise register: 35.453, printed as 35.45 — the table value a careful measurement defends.' },
    { kind: 'para', text: 'A quick sanity rule guards every ladder: a weighted average of a family can never fall below the lightest member or rise above the heaviest. Chlorine lands between 35 and 37, carbon between 12 and 13.00335, oxygen between 15.9949 and 17.9992. If a computed average strays outside the family range, a share was mishandled — a fraction left as a percentage, a weight applied to the wrong isotope, or a family member dropped entirely. The range check costs one glance and catches nearly every weighted-average mistake.' },
    { kind: 'callout', tone: 'insight', title: 'Two registers, both honest', text: 'The school 35.5 and the precise 35.45 are not a right answer and a wrong answer. The school ladder rounds the masses to whole numbers and the abundances to tidy fractions first, then computes exactly inside those rules; the precise ladder computes with measured values and rounds only at the end. Each register is honest within its own rounding rules, and this lesson will always say which register it is walking.' },
    { kind: 'para', text: 'Which register should you use? The school register, whenever a problem offers school numbers — 35, 37, 75 percent, 25 percent — because then 35.5 is the intended exact answer. The precise register, whenever a printed table value like 35.45 must be rebuilt or checked. What you should never do is mix the two ladders in one line: taking rounded masses with measured fractions, or rounding in the middle of the walk, produces a number that belongs to neither register and defends nothing. Rounding honestly means choosing the register first and staying inside it.' },
    { kind: 'callout', tone: 'warn', title: 'Percent versus fraction: the classic slip', text: 'Abundances arrive as percentages — 75 percent, 98.93 percent, 99.757 percent — but the ladder consumes fractions: 0.75, 0.9893, 0.99757. Divide by 100 before multiplying, and let the fraction check expose any slip: 75 + 25 closes to 100 as percentages and to 1 as fractions, and only the fraction form belongs inside the weighted average.' },

    { kind: 'heading', text: 'More ladders: carbon to 12.011, oxygen to 16.00' },
    { kind: 'para', text: 'The chlorine walk is the template, and the whole price list is filled in by repeating it. Carbon prints 12.011, and that value comes from a two-isotope ladder: carbon-12 at 98.93 percent with mass 12, and carbon-13 at 1.07 percent with measured mass 13.00335. The derivation below walks it, and the fractions close the check perfectly because $0.9893 + 0.0107 = 1$. Carbon is the same story as chlorine with a much more lopsided crowd — the lighter twin dominates even more strongly than chlorine-35 does.' },
    { kind: 'derivation', title: 'The carbon ladder to the printed 12.011', statement: 'Natural carbon is 98.93 percent carbon-12 and 1.07 percent carbon-13, and the printed mass 12.011 is the weighted average of that pair.', steps: [
      { label: 'Split', formula: 'f_1 = 0.9893, \\quad f_2 = 0.0107', explanation: 'The two carbon isotopes carry the whole family between them, and the fraction check closes: $0.9893 + 0.0107 = 1$.' },
      { label: 'Take', formula: '\\bar{A} = 12 \\times 0.9893 + 13.00335 \\times 0.0107', explanation: 'The two products are $12 \\times 0.9893 = 11.8716$ and $13.00335 \\times 0.0107 = 0.139136$.' },
      { label: 'Check', formula: '\\bar{A} = 11.8716 + 0.139136 = 12.010736 \\approx 12.0107', explanation: 'The sum rounds to 12.0107, and the table prints the same value to three decimals as 12.011 — the price-list entry this ladder defends.' }
    ], result: 'Carbon prints 12.011, and the ladder rebuilds it as 12.010736 before rounding.' },
    { kind: 'para', text: 'Notice where that decimal comes from. Carbon is 98.93 percent carbon-12, so the average sits just above 12, and the size of the lift — about 0.011 — is set entirely by the one percent of heavier twins. If natural carbon were pure carbon-12, the price list would print exactly 12 with no decimal at all; the decimal is the fingerprint of the 1.07 percent of carbon-13. Read this way, every decimal in the mass column is a census report in disguise, telling you how much heavier twin the family carries.' },
    { kind: 'para', text: 'Compare the three families now sitting on the page, and the pattern deepens. Chlorine splits into a 75/25 pair, so its decimal is large — the school register moves from 35 all the way to 35.5. Carbon splits into a 99-to-1 pair, so its decimal is small — about 0.011. Oxygen is dominated by one isotope at 99.757 percent, so its printed 16.00 differs from the main mass 15.9949 by only a rounding step. The size of the decimal measures how mixed the family is: a big decimal means a genuine blend, a small one means a barely disturbed majority.' },
    { kind: 'para', text: 'Oxygen prints 16.00, and its ladder has three rungs because oxygen ships three isotopes: oxygen-16 at 99.757 percent with mass 15.9949, oxygen-17 at 0.038 percent with mass 16.9991, and oxygen-18 at 0.205 percent with mass 17.9992. The three fractions still close the check: $0.99757 + 0.00038 + 0.00205 = 1.00000$. The rule does not care how many rungs the ladder has — multiply each mass by its fraction and add, three times instead of twice, and the average falls out the same way.' },
    { kind: 'derivation', title: 'The oxygen ladder to the printed 16.00', statement: 'Natural oxygen mixes three isotopes, and their weighted average lands at 15.9994, printed as 16.00.', steps: [
      { label: 'Split', formula: 'f_1 = 0.99757, \\quad f_2 = 0.00038, \\quad f_3 = 0.00205', explanation: 'The three oxygen isotopes take shares that sum to exactly 1.00000, so the family is complete and no rung is missing.' },
      { label: 'Take', formula: '\\bar{A} = 15.9949 \\times 0.99757 + 16.9991 \\times 0.00038 + 17.9992 \\times 0.00205', explanation: 'The three products are 15.9560, 0.0065 and 0.0369 — the middle rung is almost invisible, which is what a 0.038 percent share should look like.' },
      { label: 'Check', formula: '\\bar{A} = 15.9560 + 0.0065 + 0.0369 = 15.9994 \\approx 16.00', explanation: 'The sum 15.9994 rounds to 16.00 at the precision the table declares. The trailing zeros are a rounding statement, not a claim that the ladder gave exactly 16.' }
    ], result: 'Oxygen prints 16.00, rebuilt from the three-rung ladder as 15.9994.' },
    { kind: 'para', text: 'Oxygen also shows why trailing zeros deserve respect. The printed 16.00 does not say the ladder landed on exactly 16; it says the ladder landed on 15.9994 and the table keeps two decimal places. The zeros carry real information about how the register rounds, exactly like the 35.45 that closes the chlorine ladder. A price list is a report with a declared precision, and once you can rebuild two or three entries yourself, you can read the declaration instead of guessing at it.' },
    { kind: 'para', text: 'The ladders also explain why no price-list entry is ever labeled with an isotope name. The table does not sell chlorine-35 or chlorine-37; it sells chlorine as nature mixes it. A sample you weigh in the laboratory contains the natural blend, so the ledger must quote the blend average. A special sample enriched in one isotope would shift the average — the ladder lets you compute the new price from the new shares — but that is chemistry beyond the table. The printed decimal is a statement about the natural mixture, and the natural mixture is what the mole ledger weighed in chapter 2.' },
    { kind: 'callout', tone: 'exam', title: 'Exam-style ladder questions', text: 'Exam-style weighted-average questions hand you the isotope masses and the fractional abundances and ask for the average. The three-step walk — convert percentages to fractions, multiply each mass by its fraction, add and round the way the table does — always closes. Run the fraction check first: if the fractions do not sum to 1, an isotope of the family is missing from the data, and the walk must not start.' },

    { kind: 'heading', text: 'Isobars and isotones: the sibling vocabulary' },
    { kind: 'para', text: 'Two more words finish the family tree, and both are census words. Isobars are nuclei of different elements that share the same mass number A — same A, different Z. Isotones are nuclei that share the same neutron number N — same N, different Z. The roots keep the definitions straight: the bar in isobar is the old Greek word for weight, so isobars are equal-weight nuclei of different elements, and isotones are the nuclei that have tuned their neutron columns to the same count. Both words describe relationships the census grammar exposes in one line.' },
    { kind: 'para', text: 'The pinned pair for isobars is calcium-40 and argon-40. Calcium-40 carries $Z = 20$, so its census gives $N = 40 - 20 = 20$: twenty protons and twenty neutrons, and $20 + 20 = 40$ nucleons in all. Argon-40 carries $Z = 18$, so its census gives $N = 40 - 18 = 22$: eighteen protons and twenty-two neutrons, and $18 + 22 = 40$ nucleons in all. Both nuclei hold exactly 40 nucleons, and that shared total is what makes them isobars. What separates them is Z — twenty protons make calcium, eighteen make argon, and the proton count alone decides which box of the periodic table each atom occupies.' },
    { kind: 'figure', caption: 'The isobar pair: calcium-40 and argon-40 reach the same mass number 40 by different Z and N routes.', svg: figD_Isobars },
    { kind: 'para', text: 'The isobar pair is also the cleanest proof that A alone never identifies an element. If you met a nucleus with $A = 40$ and nothing else, the census could not tell you whether it is calcium or argon; you must ask for Z or for N before the nuclide is named. That is why this lesson insists on the full three-number card. Chemists identify by Z, weigh by A, and only the completed census names a nucleus exactly. An isotope question and an isobar question differ only in which column the two nuclei share, so run the census first and let the shared column decide the word.' },
    { kind: 'para', text: 'The census distinguishes the sibling words without any new machinery, and it is worth rehearsing the drill once in prose. Given two nuclei, write both census cards. If the Z column matches and the N column differs, they are isotopes of one element. If the A column matches while Z differs, they are isobars. If the N column matches while Z differs, they are isotones. Three words, three shared columns — the vocabulary of this whole section is a routing table over the census card, and the census card is the only tool it needs.' },
    { kind: 'callout', tone: 'warn', title: 'Isotope or isobar: check the Z column first', text: 'Isotopes share Z and differ in N and therefore in A; isobars share A and differ in Z (and usually in N too). Chlorine-35 and chlorine-37 are isotopes of one element; calcium-40 and argon-40 are isobars of two different elements. When an exam-style question offers both words as options, run the census, find the shared column, and let that decide — never guess from the sound of the words.' },
    { kind: 'callout', tone: 'exam', title: 'Reading isobar questions calmly', text: 'Exam-style isobar questions usually give Z for each atom and the shared A, then ask for the relationship. The safe order is always the same: compute each N by subtraction, verify each Z + N closes to A, and only then name the pair. Isobars share A but not Z, so any option claiming calcium-40 and argon-40 are one element is wrong on the census alone.' },
    { kind: 'terms', items: [
      { term: 'Isotope', def: 'Nuclei with the same Z but different N and A: same element, different neutron count. Protium, deuterium and tritium are the named example.' },
      { term: 'Isobar', def: 'Nuclei with the same A but different Z: same mass number, different elements. Calcium-40 (Z = 20, N = 20) and argon-40 (Z = 18, N = 22) are the pinned pair.' },
      { term: 'Isotone', def: 'Nuclei with the same N but different Z: same neutron count, different elements. A census word, read straight off the N column.' }
    ] },

    { kind: 'heading', text: 'The mole tie: the definition closes the loop' },
    { kind: 'para', text: 'One loose thread from chapter 2 still dangles, and this is where it gets tied. The mole ledger used $6.022 \\times 10^{23}$ atoms per mole and weighed 1 mol of carbon as exactly 12 g, without saying what made those numbers respectable. Both statements resolve together, because the mole is defined through a single named nuclide. By definition, 1 mol of carbon-12 weighs exactly 12 g — not approximately, exactly — and $6.022 \\times 10^{23}$ is the number of carbon-12 atoms in that exact 12 g sample. Chapter 2 used the number as a counting tool; chapter 3 has now explained what the counter was counting: nuclei of one chosen isotope, each with Z = 6 and N = 6.' },
    { kind: 'para', text: 'The definition also explains why carbon-12 and not carbon-13 or the 12.011 average anchors the mole. An average would drag measurement into the definition, because weighted averages shift slightly whenever abundance measurements improve, and a definition cannot be allowed to drift. A single nuclide is a countable, definable object: carbon-12 carries Z = 6 and N = 6, hence A = 12, and the definition can pin 12 g to it permanently. The price-list value 12.011 then becomes a derived quantity — the honest weighted average of the natural carbon family, sitting just above the exact 12 of the pure anchor isotope, and the carbon ladder of the previous section is precisely how the lift from 12 to 12.011 is computed.' },
    { kind: 'para', text: 'The word exactly does heavy lifting in the definition, and it is worth dwelling on. Measurements can always be refined, but definitions are chosen, not measured: picking carbon-12 and declaring 1 mol of it to be 12 g makes that equality true by fiat, forever, independent of any apparatus. Every other mass on the table is then measured against that fixed anchor, which is why the price list is really a table of ratios to carbon-12 rather than raw weights. The ladder values — 12.011, 35.45, 16.00 — all inherit their meaning from the one exact sentence: 1 mol of carbon-12 is exactly 12 g.' },
    { kind: 'para', text: 'Now re-read the chapter 2 price list with isotope eyes, and it becomes a different document. The entry 1 mol of chlorine at about 35.5 g is the school register of this lesson; the precise register prints 35.45. The entry 1 mol of carbon at about 12.01 g is the carbon ladder. The mole ledger never lied — it was reporting weighted family averages all along, rounded to whatever precision each register declares. That is the honesty sentence the two chapters share: chapter 2 counted the crowd, and chapter 3 explains the decimals the crowd produces.' },
    { kind: 'para', text: 'Notice what the tie does to the chapter 2 counting number. $6.022 \\times 10^{23}$ atoms now has a home: it is the size of the crowd that 12 g of pure carbon-12 contains, fixed by the definition itself. When chapter 2 counted moles of any substance with that number, it was borrowing the carbon-12 crowd as a universal unit of amount. The borrowing was legitimate precisely because the anchor nuclide is a single, definable species — and the census grammar now tells you exactly which species it is: Z = 6, N = 6, A = 12.' },
    { kind: 'para', text: 'The loop now closes cleanly, and it is worth saying the whole chain in one breath. The census grammar names nuclei with Z, A and N. Isotopes are the same-Z families the grammar exposes, from the three hydrogens to the carbon twins. Weighted averages turn family data into the decimals of the price list, at both the school and the precise register. And the mole definition chooses one member of one family — carbon-12 — to carry the exact 12 g that ties counting to weighing. Every number on the periodic table now traces back to counted protons and neutrons, and every arithmetic claim in this lesson can be re-derived from the census in a single line.' },
    { kind: 'callout', tone: 'insight', title: 'What to carry forward', text: 'Carry three sentences into the rest of the chapter. One: $N = A - Z$ runs every census, and the add-back check proves it. Two: the price list prints weighted averages, so a decimal there is family data, not noise. Three: 1 mol of carbon-12 is exactly 12 g by definition, and $6.022 \\times 10^{23}$ atoms of that nuclide fill it — the chapter 2 counter with its definition finally attached.' },
    { kind: 'para', text: 'One habit carries the lesson forward: whenever a mass appears in any later chapter, ask which register produced it and which ladder would rebuild it. School problems will quote 35.5; precise work will quote 35.45; both are chlorine, both are honest, and neither is a typo. The reflex of rebuilding a decimal from a census and a set of shares turns the periodic table from a page to be memorized into an argument to be checked — which is exactly the habit this chapter has been building since the model-ladder lesson opened it.' },

    { kind: 'quiz', items: [
      { q: 'An atom of some element carries Z = 17 and A = 35. How many neutrons does its nucleus hold?',
        options: ['35', '52', '18', '17'],
        answer: 2,
        explain: 'The census grammar gives N = A − Z = 35 − 17 = 18. The value 35 counts all nucleons, 52 adds instead of subtracting (35 + 17), and 17 is the proton count that identifies the element, not the neutron count.' },
      { q: 'Protium, deuterium and tritium all carry Z = 1. In which census column do the three atoms differ?',
        options: ['proton count', 'neutron count', 'electron count', 'they differ in none'],
        answer: 1,
        explain: 'All three are hydrogen, so each carries Z = 1 proton, and the electrons track Z in a neutral atom. The family differs only in N, which runs 0, 1, 2 across protium, deuterium and tritium — the same Z with different N is exactly the isotope pattern.' },
      { q: 'Chlorine-35 and chlorine-37 both carry Z = 17. The two atoms are best described as…',
        options: ['isotopes of one element', 'isobars of two elements', 'isotones of one element', 'different elements'],
        answer: 0,
        explain: 'Same Z with different N, and therefore different A, is the isotope pattern; isobars would share A across different elements, and different elements would need different Z. Chlorine-35 and chlorine-37 are one element in two weights.' },
      { q: 'Using the school register inputs 35 × 0.75 + 37 × 0.25, the weighted average of the chlorine pair comes to…',
        options: ['34.5', '36.0', '35.0', '35.5'],
        answer: 3,
        explain: 'The school ladder gives 26.25 + 9.25 = 35.5 exactly. The value 36.0 would need more weight on chlorine-37, 34.5 sits below both isotope masses, and 35.0 ignores the chlorine-37 quarter entirely. The precise register later lands at 35.45, and both registers are honest.' },
      { q: 'The mole definition anchors one exact mass to one chosen nuclide. Which atom is the anchor?',
        options: ['oxygen-16', 'hydrogen-1', 'carbon-12', 'uranium-238'],
        answer: 2,
        explain: 'By definition, 1 mol of carbon-12 weighs exactly 12 g, which ties the counting unit of chapter 2 to one named nuclide with Z = 6 and N = 6. Oxygen-16, hydrogen-1 and uranium-238 are not the defining nuclide, so only carbon-12 anchors the mole.' }
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Run the full census on uranium-238. The nucleus carries Z = 92 protons, and the name announces the mass number. Report A, N and the proton-plus-neutron total, and show the census closing.',
          solution: [
            'Split: the census grammar names three quantities — Z counts protons, A counts nucleons, and N counts neutrons, recovered by $N = A - Z$.',
            'Take: the name uranium-238 announces $A = 238$, and the lesson pins $Z = 92$, so the subtraction reads $N = 238 - 92$.',
            'Now: $238 - 92 = 146$, so the nucleus holds 146 neutrons alongside its 92 protons.',
            'Check: $92 + 146 = 238 = A$, so the nucleon bookkeeping closes exactly, and the census card reads Z = 92, N = 146, A = 238.'
          ],
          answer: 'A = 238, Z = 92, N = 146 — the 238 nucleons split into 92 protons and 146 neutrons, and 92 + 146 closes the census.' },
        { q: 'Carbon-14 carries 6 protons and 8 neutrons in its nucleus. Report Z, N and A, state which number the name announces, and verify the census.',
          solution: [
            'Split: the name carbon-14 announces the mass number, so $A = 14$ is read straight from the label without any arithmetic.',
            'Take: the nucleus holds 6 protons, so $Z = 6$, and 8 neutrons, so $N = 8$.',
            'Check: $Z + N = 6 + 8 = 14 = A$, so the census closes, and the proton count also confirms the atom is genuinely carbon.',
            'Hence: carbon-14 is the nuclide with Z = 6, N = 8, A = 14 — same Z as carbon-12, one isotope seat apart in the neutron column.'
          ],
          answer: 'Z = 6, N = 8, A = 14; the 14 in the name is the nucleon count, and 6 + 8 verifies it.' }
      ] },
      { level: 'L3', questions: [
        { q: 'A school register prices chlorine from a 75/25 mix of chlorine-35 and chlorine-37. Walk the weighted average 35 × 0.75 + 37 × 0.25 step by step and report the register value.',
          solution: [
            'Split: 75 percent is the fraction $0.75$ on chlorine-35 and 25 percent is $0.25$ on chlorine-37, and the fraction check closes: $0.75 + 0.25 = 1$.',
            'Take: $35 \\times 0.75 = 26.25$ and $37 \\times 0.25 = 9.25$, so the ladder reads $26.25 + 9.25$.',
            'Now: $26.25 + 9.25 = 35.5$ exactly — inside the school register this is an exact answer, not a rounded one.',
            'Check: the result sits between 35 and 37 and much closer to 35, which is exactly what a 75/25 tilt toward chlorine-35 predicts.'
          ],
          answer: '35.5 — the school register value for chlorine, rebuilt from the 75/25 ladder in three steps.' },
        { q: 'The mass table prints carbon as 12.011. Rebuild that decimal from the measured pair: carbon-12 at 98.93 percent with mass 12, and carbon-13 at 1.07 percent with mass 13.00335.',
          solution: [
            'Split: convert the percentages to fractions, $0.9893$ and $0.0107$, and run the fraction check: $0.9893 + 0.0107 = 1$.',
            'Take: $12 \\times 0.9893 = 11.8716$, and $13.00335 \\times 0.0107 = 0.139136$ — two products, one per rung.',
            'Now: $11.8716 + 0.139136 = 12.010736$, which rounds to 12.0107 and prints in the table as 12.011.',
            'Check: the average must sit just above 12, because only about one carbon atom in a hundred is the heavier carbon-13 — the tiny decimal is the fingerprint of that one percent.',
            'So: the printed 12.011 is the honest weighted average of the natural carbon family, and the ladder rebuilds it completely.'
          ],
          answer: '12.010736, rounded to 12.0107 and printed in the table as 12.011.',
          figures: [{ caption: 'The carbon ladder: 12 × 0.9893 + 13.00335 × 0.0107 closes at 12.0107, printed as 12.011.', svg: figD_CarbonWalk }] }
      ] },
      { level: 'L5', questions: [
        { q: 'Calcium-40 has Z = 20 and argon-40 has Z = 18. Run both censuses, show that the two nuclei deserve the isobar name, and state which number the census uses to tell them apart.',
          solution: [
            'Split: each name announces the mass number, so $A = 40$ for both nuclei before any subtraction is done.',
            'Take: calcium-40 gives $N = A - Z = 40 - 20 = 20$; argon-40 gives $N = 40 - 18 = 22$.',
            'Check: $20 + 20 = 40$ and $18 + 22 = 40$, so both bookkeepings close on the same mass number by different routes.',
            'Hence: same A but different Z makes the pair isobars, and it is Z — the proton count — that decides which element each atom belongs to.'
          ],
          answer: 'Ca-40: Z = 20, N = 20; Ar-40: Z = 18, N = 22; both A = 40 — isobars, distinguished by Z alone.' },
        { q: 'A mass table prints chlorine as 35.45, not 35.5. Rebuild the precise ladder from the measured masses 34.96885 and 36.96590 with abundances 0.7576 and 0.2424, and then say, honestly, what the school 35.5 was doing.',
          solution: [
            'Split: run the fraction check first — $0.7576 + 0.2424 = 1.0000$, so the two isotopes carry the whole pricing weight between them.',
            'Take: $34.96885 \\times 0.7576 = 26.4924$, and $36.96590 \\times 0.2424 = 8.9605$ — measured masses, not the school integers.',
            'Now: $26.4924 + 8.9605 = 35.453$, which the table prints to two decimals as 35.45.',
            'So: the school ladder used rounded masses 35 and 37 and rounded fractions 0.75 and 0.25, landing on exactly 35.5; it rounded first and computed, while the precise ladder computed and rounded last.',
            'Hence: 35.5 and 35.45 are the same walk at two depths, and each register is honest inside its own rounding rules as long as the two are never mixed.'
          ],
          answer: '35.453, printed as 35.45; the school 35.5 is the same weighted average computed from rounded inputs.' }
      ] }
    ] },
  ]
}
