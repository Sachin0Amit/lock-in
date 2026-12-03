import type { Lesson } from '../../../src/data/library/types'

const fcC = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fD3 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fchem3CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const fC3Txt = (x: number, y: number, s: string, size = 13, color = fcC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fD3}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const fC3Line = (x1: number, y1: number, x2: number, y2: number, color = fcC.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const fC3Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const fC3Circle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const fC3Arrow = (x1: number, y1: number, x2: number, y2: number, color = fcC.ink, w = 1.8): string =>
  fC3Line(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const fC3Ell = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, rot = 0): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="2"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''}/>`
const fC3Elec = (x: number, y: number, up: boolean, color: string): string =>
  up
    ? fC3Line(x, y + 9, x, y - 7, color, 2) + `<polygon points="${x},${y - 13} ${x - 4},${y - 6} ${x + 4},${y - 6}" fill="${color}"/>`
    : fC3Line(x, y - 9, x, y + 7, color, 2) + `<polygon points="${x},${y + 13} ${x - 4},${y + 6} ${x + 4},${y + 6}" fill="${color}"/>`

const orbitalPanelSvg = fchem3CSvg(760, 270, 'Orbital shape panel: the spherical s cloud, the two-lobed p dumbbell and the four-lobed d clover, each drawn with axes', [
  fC3Txt(130, 24, 's — spherical cloud', 12.5, fcC.tealInk, 'middle', '700'),
  fC3Line(30, 140, 230, 140, fcC.mid, 1.2, '3 5'),
  fC3Line(130, 55, 130, 225, fcC.mid, 1.2, '3 5'),
  fC3Circle(130, 140, 60, fcC.panel, fcC.tealInk, 2),
  fC3Circle(130, 140, 42, fcC.white),
  fC3Circle(130, 140, 3.5, fcC.amber),
  fC3Txt(130, 250, 'one lane, ml = 0, no orientation', 10.5, fcC.ink),
  fC3Txt(380, 24, 'p — dumbbell cloud', 12.5, fcC.amber, 'middle', '700'),
  fC3Line(270, 140, 490, 140, fcC.mid, 1.2, '3 5'),
  fC3Line(380, 60, 380, 220, fcC.mid, 1.2, '3 5'),
  fC3Ell(330, 140, 44, 22, fcC.panel2, fcC.amber),
  fC3Ell(430, 140, 44, 22, fcC.panel2, fcC.amber),
  fC3Circle(380, 140, 3.5, fcC.amber),
  fC3Txt(380, 250, 'two lobes, three lanes ml = −1, 0, +1', 10.5, fcC.ink),
  fC3Txt(630, 24, 'd — clover cloud', 12.5, fcC.orange, 'middle', '700'),
  fC3Line(540, 140, 720, 140, fcC.mid, 1.2, '3 5'),
  fC3Line(630, 50, 630, 230, fcC.mid, 1.2, '3 5'),
  fC3Ell(660, 112, 30, 15, fcC.panel2, fcC.orange, -45),
  fC3Ell(600, 168, 30, 15, fcC.panel2, fcC.orange, -45),
  fC3Ell(600, 112, 30, 15, fcC.panel2, fcC.orange, 45),
  fC3Ell(660, 168, 30, 15, fcC.panel2, fcC.orange, 45),
  fC3Circle(630, 140, 3.5, fcC.amber),
  fC3Txt(630, 250, 'four lobes of one d orbital set', 10.5, fcC.ink),
])

const fillMapSvg = fchem3CSvg(760, 330, 'The n plus l filling map: subshell boxes 1s 2s 2p 3s 3p 4s 3d arranged by n and n plus l, with six numbered arrows giving the filling order', [
  fC3Txt(380, 22, 'THE n + l FILLING MAP — READ ALONG THE ARROWS', 12.5, fcC.ink, 'middle', '700'),
  fC3Txt(110, 48, 'n + l = 1', 10, fcC.mid),
  fC3Txt(210, 48, 'n + l = 2', 10, fcC.mid),
  fC3Txt(310, 48, 'n + l = 3', 10, fcC.mid),
  fC3Txt(410, 48, 'n + l = 4', 10, fcC.mid),
  fC3Txt(510, 48, 'n + l = 5', 10, fcC.mid),
  fC3Txt(610, 48, 'n + l = 6', 10, fcC.mid),
  fC3Txt(710, 48, 'n + l = 7', 10, fcC.mid),
  fC3Box(80, 69, 60, 42, fcC.white, fcC.tealInk),
  fC3Txt(110, 94, '1s · 2', 12.5, fcC.ink, 'middle', '700'),
  fC3Box(180, 127, 60, 42, fcC.white, fcC.tealInk),
  fC3Txt(210, 152, '2s · 2', 12.5, fcC.ink, 'middle', '700'),
  fC3Box(280, 127, 60, 42, fcC.panel, fcC.amber),
  fC3Txt(310, 152, '2p · 6', 12.5, fcC.ink, 'middle', '700'),
  fC3Box(280, 185, 60, 42, fcC.white, fcC.tealInk),
  fC3Txt(310, 210, '3s · 2', 12.5, fcC.ink, 'middle', '700'),
  fC3Box(380, 185, 60, 42, fcC.panel, fcC.amber),
  fC3Txt(410, 210, '3p · 6', 12.5, fcC.ink, 'middle', '700'),
  fC3Box(380, 243, 60, 42, fcC.white, fcC.tealInk),
  fC3Txt(410, 268, '4s · 2', 12.5, fcC.ink, 'middle', '700'),
  fC3Box(480, 185, 60, 42, fcC.panel2, fcC.orange),
  fC3Txt(510, 210, '3d · 10', 12.5, fcC.ink, 'middle', '700'),
  fC3Arrow(140, 100, 180, 127, fcC.orange, 1.8),
  fC3Circle(160, 113, 9, fcC.white, fcC.orange, 2),
  fC3Txt(160, 117, '1', 10, fcC.orange, 'middle', '700'),
  fC3Arrow(240, 148, 280, 148, fcC.orange, 1.8),
  fC3Circle(260, 148, 9, fcC.white, fcC.orange, 2),
  fC3Txt(260, 152, '2', 10, fcC.orange, 'middle', '700'),
  fC3Arrow(310, 169, 310, 185, fcC.orange, 1.8),
  fC3Circle(310, 177, 9, fcC.white, fcC.orange, 2),
  fC3Txt(310, 181, '3', 10, fcC.orange, 'middle', '700'),
  fC3Arrow(340, 206, 380, 206, fcC.orange, 1.8),
  fC3Circle(360, 206, 9, fcC.white, fcC.orange, 2),
  fC3Txt(360, 210, '4', 10, fcC.orange, 'middle', '700'),
  fC3Arrow(410, 227, 410, 243, fcC.orange, 1.8),
  fC3Circle(410, 235, 9, fcC.white, fcC.orange, 2),
  fC3Txt(410, 239, '5', 10, fcC.orange, 'middle', '700'),
  fC3Arrow(440, 258, 488, 232, fcC.orange, 1.8),
  fC3Circle(464, 245, 9, fcC.white, fcC.orange, 2),
  fC3Txt(464, 249, '6', 10, fcC.orange, 'middle', '700'),
  fC3Txt(410, 315, 'Ties in the sum — 2p and 3s both give n + l = 3 — go to the lower n: 2p fills before 3s', 11, fcC.ink),
])

const nitrogenBookSvg = fchem3CSvg(660, 250, 'Nitrogen address book: 1s and 2s boxes with opposed-spin pairs and three 2p boxes with single parallel-spin electrons, Hund rule arrangement', [
  fC3Txt(330, 22, 'NITROGEN — 1s2 2s2 2p3, THREE UNPAIRED ELECTRONS', 12.5, fcC.ink, 'middle', '700'),
  fC3Txt(78, 60, '1s', 13, fcC.ink, 'middle', '700'),
  fC3Box(100, 36, 84, 40, fcC.white, fcC.tealInk),
  fC3Elec(122, 56, true, fcC.green),
  fC3Elec(162, 56, false, fcC.amber),
  fC3Txt(200, 60, 'paired — opposed spins, lane full', 10.5, fcC.mid, 'start'),
  fC3Txt(78, 129, '2s', 13, fcC.ink, 'middle', '700'),
  fC3Box(100, 105, 84, 40, fcC.white, fcC.tealInk),
  fC3Elec(122, 125, true, fcC.green),
  fC3Elec(162, 125, false, fcC.amber),
  fC3Txt(200, 129, 'paired — opposed spins, lane full', 10.5, fcC.mid, 'start'),
  fC3Txt(78, 198, '2p', 13, fcC.ink, 'middle', '700'),
  fC3Box(100, 174, 84, 40, fcC.panel2, fcC.amber),
  fC3Elec(122, 194, true, fcC.green),
  fC3Box(194, 174, 84, 40, fcC.panel2, fcC.amber),
  fC3Elec(216, 194, true, fcC.green),
  fC3Box(288, 174, 84, 40, fcC.panel2, fcC.amber),
  fC3Elec(310, 194, true, fcC.green),
  fC3Txt(388, 198, 'singly filled, spins parallel — Hund', 10.5, fcC.amber, 'start'),
  fC3Txt(330, 238, 'Pauli caps each box at two opposed spins; Hund spreads 2p singly before pairing', 10.5, fcC.ink),
])

const ladderSvg = fchem3CSvg(520, 230, 'Shell capacity ladder: boxes for n equal 1 to 4 growing in height, labelled 2, 8, 18 and 32 electrons', [
  fC3Txt(260, 20, 'THE SHELL-CAPACITY LADDER — CAPACITY 2n²', 12, fcC.ink, 'middle', '700'),
  fC3Box(40, 150, 100, 40, fcC.white, fcC.tealInk),
  fC3Txt(90, 168, 'n = 1', 10, fcC.mid),
  fC3Txt(90, 183, '2 electrons', 11, fcC.ink, 'middle', '700'),
  fC3Box(155, 125, 100, 65, fcC.panel, fcC.tealInk),
  fC3Txt(205, 143, 'n = 2', 10, fcC.mid),
  fC3Txt(205, 158, '8 electrons', 11, fcC.ink, 'middle', '700'),
  fC3Box(270, 100, 100, 90, fcC.panel, fcC.amber),
  fC3Txt(320, 118, 'n = 3', 10, fcC.amber),
  fC3Txt(320, 133, '18 electrons', 11, fcC.ink, 'middle', '700'),
  fC3Box(385, 75, 100, 115, fcC.panel2, fcC.amber),
  fC3Txt(435, 93, 'n = 4', 10, fcC.amber),
  fC3Txt(435, 108, '32 electrons', 11, fcC.ink, 'middle', '700'),
  fC3Txt(260, 212, '2n² doubled at every rung: 2, 8, 18, 32', 10.5, fcC.mid),
])

const crWalkSvg = fchem3CSvg(680, 210, 'Chromium census walk: argon core box of 18 electrons, then 4s1 box at 19, then 3d5 box at 24, matching Z', [
  fC3Txt(340, 20, 'CHROMIUM (Z = 24) — CENSUS WALK TO THE HALF-FILLED 3d STREET', 12, fcC.ink, 'middle', '700'),
  fC3Box(30, 55, 200, 64, fcC.panel, fcC.tealInk),
  fC3Txt(130, 77, 'argon core', 10.5, fcC.mid),
  fC3Txt(130, 95, '1s2 2s2 2p6 3s2 3p6', 12, fcC.ink, 'middle', '700'),
  fC3Txt(130, 112, 'census 18', 9.5, fcC.ink),
  fC3Arrow(230, 87, 280, 87, fcC.orange, 1.8),
  fC3Box(280, 55, 90, 64, fcC.white, fcC.amber),
  fC3Txt(325, 92, '4s1', 13, fcC.ink, 'middle', '700'),
  fC3Txt(325, 110, 'census 19', 9.5, fcC.ink),
  fC3Arrow(370, 87, 420, 87, fcC.orange, 1.8),
  fC3Box(420, 55, 100, 64, fcC.panel2, fcC.orange),
  fC3Txt(470, 92, '3d5', 13, fcC.ink, 'middle', '700'),
  fC3Txt(470, 110, 'census 24', 9.5, fcC.ink),
  fC3Arrow(520, 87, 560, 87, fcC.orange, 1.8),
  fC3Box(560, 55, 100, 64, fcC.white, fcC.green),
  fC3Txt(610, 92, '24', 15, fcC.green, 'middle', '700'),
  fC3Txt(610, 110, 'matches Z', 9.5, fcC.ink),
  fC3Txt(340, 175, 'The naive 3d4 4s2 gives way to 3d5 4s1 — five parallel spins, census still 24.', 10.5, fcC.ink),
  fC3Txt(340, 195, 'Pauli and Hund hold throughout; near-equal 4s and 3d energies let the symmetry win.', 9.5, fcC.mid),
])

export const lessonFchem303: Lesson = {
  id: 'fchem-electron-address',
  number: '3.3',
  title: 'The Electron\u2019s Address',
  concepts: ['Shells and subshells', 'Quantum numbers n, l, ml, ms', 'Orbital shapes s, p, d', 'The Pauli exclusion principle', 'The Aufbau order and the n+l rule', "Hund's rule", 'Electronic configurations'],
  objectives: [
    "Name an electron's full postal address with the four quantum numbers n, l, ml and ms, and say what each number fixes",
    'Count shell and subshell capacities — 2n2 for shells, 2(2l+1) for subshells — with the honest arithmetic that earns every figure',
    'Sketch the shapes of s, p and d orbitals and connect each shape to the l and ml values that draw it',
    'Write electronic configurations up to Z = 29 with the Pauli, Aufbau and Hund rules, telling the chromium and copper exceptions honestly',
  ],
  sources: ['ncert-class11-chem-u2', 'openstax-chem2e-ch6'],
  prerequisites: ['fchem-bohr-spectrum'],
  blocks: [
    /* ---------- 1. Opening: from orbits to addresses ---------- */
    { kind: 'heading', text: 'From Orbits to Addresses' },
    { kind: 'para', text: 'The prerequisite lesson on spectra left the atom with a tidy scaffold: a heavy nucleus carrying the positive charge, and electrons circling it in orbits labelled by a single number n. That Bohr picture earned its keep honestly — the labelled orbits explained why hydrogen glows in discrete lines rather than a continuous smear, and the spectrum arithmetic predicted the line positions to remarkable precision. But even as it succeeded, the model felt borrowed. A planet on a track knows exactly where it is at every instant; an electron, the evidence kept insisting, does not. This lesson replaces the track with something stranger and truer — a cloud of probability — and with it a completely new way to say where an electron is.' },
    { kind: 'para', text: 'The replacement needs a metaphor, and this lesson borrows one from the post office. To deliver a letter, nobody asks where a person is at this exact instant; one asks for their address — the country, the city, the street, the lane, and which side of the shared bed they sleep on. Quantum mechanics says the same of an electron: it has no exact position to report, but it has an address, four numbers that fix everything the atom needs to know about it. Two electrons in the same atom may share the first three numbers, but never all four — and that refusal is precisely what makes the address book work. By the end of this lesson you will read an electron\u2019s full address as fluently as you read your own.' },
    { kind: 'para', text: 'Why does the address matter? Because chemistry is the behaviour of electrons, and behaviour follows address. Two elements sit near each other in the periodic table precisely when their outer electrons hold nearly the same addresses, and that is why sodium and potassium — both carrying a lone outer s electron — behave like chemical twins. The noble gases are inert because their address books are full in a particular, symmetric way that no ordinary atom can improve upon cheaply. Every trend the coming lessons will chart — atomic size, ionisation energy, valency — is downstream of the address system built here.' },
    { kind: 'callout', tone: 'insight', title: 'The postal metaphor, mapped once and kept', text: 'Keep one mapping in view all lesson: the principal number n is the postcode, the azimuthal number l is the street, the magnetic number ml is the lane on that street, and the spin number ms is the side of the bed. A shell is the whole postcode district, a subshell is one street, an orbital is one lane, and each lane houses at most two electrons sleeping head-to-tail — spins opposed. The metaphor is a map, not the territory: the four numbers come from solving the quantum wave equation, and the shapes they draw are clouds, not rooms. But as a filing system it is remarkably faithful, and every configuration this lesson writes is an entry in the ledger it describes.' },
    { kind: 'para', text: 'The lesson makes seven stops on the way to that fluency. It begins with shells — the postcodes — and the capacity arithmetic that counts how many electrons a district can house. It then splits each shell into subshells, the streets named s, p, d and f, and draws the orbital clouds those streets are paved with. The four quantum numbers then assemble into a complete, worked address for one element, nitrogen, read straight from its address book. Three filling rules — Pauli, Aufbau and Hund — next govern how the book fills, and the final stretch builds configurations element by element up to copper, meeting the two famous honest exceptions on the way.' },

    /* ---------- 2. Shells ---------- */
    { kind: 'heading', text: 'Shells: The Postcode' },
    { kind: 'para', text: 'The coarsest division of the address book is the shell. All electrons whose principal quantum number n matches belong to one shell: n = 1 is the innermost district, n = 2 the next ring out, and so on without end. Older notation named these districts K, L, M, N — a relic of early X-ray spectroscopy — but the number has outlived the letter, and this lesson writes n = 1 throughout. What makes a shell more than a label is that its electrons share a common energy scale and a common capacity, and both facts can be counted exactly rather than looked up.' },
    { kind: 'para', text: 'The capacity question has a precise answer with a short derivation. A shell of number n offers a certain number of orbitals — lanes — and the Pauli principle, met fully later in this lesson, caps each lane at two electrons. Counting the lanes honestly gives n² orbitals per shell; doubling for the two spins gives 2n² electrons. The census is small and worth carrying in memory: the shell n = 1 holds 2 electrons, n = 2 holds 8, n = 3 holds 18, n = 4 holds 32. Every figure is earned, not asserted — the derivation below walks the counting once so the census never has to be taken on trust.' },
    { kind: 'formula', name: 'Shell capacity', latex: '2n^2', note: 'Each factor is earned: the n² counts the orbitals the shell offers, the 2 counts the spins Pauli allows per orbital.' },
    { kind: 'derivation', title: 'Why a shell holds 2n² electrons', statement: 'Count the orbitals a shell offers, then let Pauli fill each one with at most two electrons.', steps: [
      { label: 'Orbitals per subshell', formula: '2l+1', explanation: 'A subshell with azimuthal number $l$ offers $2l + 1$ orbitals: one lane for s, three for p, five for d.' },
      { label: 'Sum the lanes of the shell', formula: '\\sum_{l=0}^{n-1} (2l+1) = n^2', explanation: 'Adding $1 + 3 + 5 + \\dots$ up through the $n$-th subshell is the sum of the first $n$ odd numbers, which is exactly $n^2$.' },
      { label: 'Apply Pauli per orbital', formula: '2 \\times n^2 = 2n^2', explanation: 'Every orbital takes at most two electrons with opposed spins, so the shell capacity doubles the orbital count.' },
    ], result: 'A shell with principal number n carries n² orbitals and at most 2n² electrons — the census 2, 8, 18, 32 for the first four shells.' },
    { kind: 'para', text: 'Run the census by hand once and the pattern sticks for life. The first shell, n = 1, carries a single subshell 1s with one orbital — capacity 2. The second, n = 2, carries 2s and 2p: one lane plus three lanes, four orbitals, capacity 8. The third, n = 3, carries 3s, 3p and 3d — one, three and five lanes, nine orbitals, capacity 18. The fourth, n = 4, adds an f street to reach sixteen orbitals and a capacity of 32. The table below lines the whole census up in one view.' },
    { kind: 'table', caption: 'The shell census: every figure is earned — orbitals by the lane counting, capacity by doubling for spin.', head: ['Shell', 'Subshells it carries', 'Orbitals (n²)', 'Capacity (2n²)'], rows: [
      ['n = 1', '1s', '1', '2'],
      ['n = 2', '2s, 2p', '4', '8'],
      ['n = 3', '3s, 3p, 3d', '9', '18'],
      ['n = 4', '4s, 4p, 4d, 4f', '16', '32'],
    ] },
    { kind: 'para', text: 'Two quiet facts in that table repay a second look. The orbital count per shell is always a perfect square — 1, 4, 9, 16 — because the lane counts are the odd numbers, whose running sums are the squares. And each shell carries exactly n streets: the shell n = 3 offers the three subshells 3s, 3p and 3d, no more and no fewer, because l is only allowed the values from 0 up to n − 1. Both facts return as cross-checks in the exercises at the end of the lesson, where you will re-derive them rather than recall them.' },
    { kind: 'callout', tone: 'warn', title: 'A capacity is a ceiling, not a timetable', text: 'The 2n² census says how many electrons a shell can hold, never when it holds them. Shell n = 3 is rated for 18 electrons, yet the filling map later in this lesson shows potassium and calcium pausing after 4s before any 3d electron arrives. Configurations are written in filling order, not in shell-capacity order, and confusing the two is one of the most common errors this chapter examines. Read the census as room in the hotel; read Aufbau for the order in which the rooms actually fill.' },

    /* ---------- 3. Subshells ---------- */
    { kind: 'heading', text: 'Subshells: The Street' },
    { kind: 'para', text: 'A postcode district is not one street, and a shell is not one level of detail. Within shell n, the azimuthal number l sorts electrons into subshells — streets — with l allowed the values 0, 1, 2, up to n − 1. Shell n = 1 has just the one street, l = 0. Shell n = 2 has two, l = 0 and l = 1. Shell n = 3 carries l = 0, 1, 2 — three streets, named s, p and d — and shell n = 4 adds the fourth, f. The number of streets in a shell is always n, which is exactly what the census table of the last section displayed in its second column.' },
    { kind: 'para', text: 'The street names are museum pieces from the spectroscopy benches of the early twentieth century: emission lines that appeared sharp, principal, diffuse and fundamental lent their initials to the l = 0, 1, 2 and 3 subshells, and the letters stuck even after the physics underneath was rewritten. One sentence of history is enough; what matters now is the arithmetic each street carries. A subshell with azimuthal number l offers 2l + 1 orbitals and therefore holds 2(2l + 1) electrons — the same Pauli doubling applied one level finer.' },
    { kind: 'terms', items: [
      { term: 'Shell (n)', def: 'The postcode of the address — the principal quantum number. A shell collects every electron whose first number matches, and holds at most $2n^2$ electrons across its streets.' },
      { term: 'Subshell (l)', def: 'The street within a shell, labelled s, p, d or f for l = 0, 1, 2, 3. Its capacity is $2(2l+1)$ electrons spread over $2l+1$ orbitals.' },
      { term: 'Orbital', def: 'One lane of a subshell — a probability cloud that holds at most two electrons of opposed spin. The word names a standing wave of the electron, never a track.' },
      { term: 'Degenerate orbitals', def: "Orbitals of the same subshell that share one energy in an isolated atom — the three 2p lanes, for example. Hund's rule governs how such an equal-energy set fills." },
    ] },
    { kind: 'formula', name: 'Subshell capacity', latex: '2(2l+1)', note: 'The inner 2l + 1 counts the orbitals on the street; the outer 2 is Pauli\u2019s opposed-spin pair per orbital.' },
    { kind: 'para', text: 'Apply the rule street by street and the familiar capacities appear. An s street (l = 0) has one orbital and holds 2 electrons. A p street (l = 1) has three orbitals and holds 6. A d street (l = 2) has five orbitals and holds 10, and an f street (l = 3) has seven and holds 14. The sequence 2, 6, 10, 14 climbs in steps of four — one extra orbital at each step, worth two electrons each — and every configuration you will ever write is assembled from these four capacities alone.' },
    { kind: 'table', caption: 'The street census: one rule, four streets, and the capacities that build every configuration in chemistry.', head: ['Subshell', 'l value', 'Orbitals (2l+1)', 'Capacity 2(2l+1)', 'Name origin'], rows: [
      ['s', '0', '1', '2', 'sharp'],
      ['p', '1', '3', '6', 'principal'],
      ['d', '2', '5', '10', 'diffuse'],
      ['f', '3', '7', '14', 'fundamental'],
    ] },
    { kind: 'para', text: 'The two tables now cross-check each other, and honest arithmetic demands the check. Shell n = 4 carries streets s, p, d and f with capacities 2 + 6 + 10 + 14 = 32, which is exactly 2 × 4² — the shell census confirmed from the street side. Shell n = 3 gives 2 + 6 + 10 = 18, again matching 2 × 3², and shell n = 2 gives 2 + 6 = 8. The census is one piece of arithmetic said two ways, which is the best kind of arithmetic: the kind that cannot quietly disagree with itself.' },

    /* ---------- 4. Orbitals and shapes ---------- */
    { kind: 'heading', text: 'Orbitals: The Probability Cloud' },
    { kind: 'para', text: 'The word orbital names the lane itself, and it deserves care because it is deliberately not orbit. An orbital is a standing-wave pattern of the electron — a cloud map of where the electron is likely to be found if you look. The uncertainty principle, met properly later in this chapter, is why the map cannot shrink to a point: an electron that knew its position exactly would have to give up knowing its energy, and the atom would fall apart. So chemistry keeps the cloud and reads it statistically, which turns out to lose nothing that any experiment can see.' },
    { kind: 'para', text: 'Artists render these clouds as glowing mists, and the picture below shows two of them exactly as the rendering engines draw them: one soft and spherical, one shaped like a dumbbell with two lobes meeting at a bright centre. The image carries no labels or numbers — precise geometry belongs to the drawn figure underneath it — but it gives the right first impression: clouds have interiors and fading edges, not skins. Look at it once for the feel of the thing, then read the clean panel below, which draws the same three orbital families with their axes.' },
    { kind: 'image', src: '/figures/foundation-chemistry/fchem-3-3-clouds.webp', alt: 'Two glowing probability clouds on a dark background — one a soft spherical shell of light, the other a dumbbell with two bright lobes meeting at a centre', caption: 'Probability clouds as the artist sees them: the spherical s cloud and the two-lobed p cloud carry no labels here, because every precise number in this lesson lives in the drawn figures and tables around this picture.' },
    { kind: 'para', text: 'The panel draws the three shapes every chemistry course expects you to know. The s cloud is spherical: from its centre it fades outward equally in every direction, which is why an s orbital needs no directional label — its single lane is ml = 0 and there is no orientation to tell apart. The p cloud is a dumbbell: two lobes meeting at the nucleus, with a nodal plane between them where the probability falls to exactly zero. The d cloud drawn here is a four-lobed clover standing on the diagonals; the fifth member of the d family — the one pointing along the z axis — trades the clover for a dumbbell with a ring around its waist.' },
    { kind: 'figure', caption: 'Orbital shapes in the house palette: the spherical s cloud, the two-lobed p dumbbell and the four-lobed d clover, each drawn with its axes so the lane directions are visible.', svg: orbitalPanelSvg },
    { kind: 'para', text: 'Shapes connect back to the streets they belong to. Every orbital in an s subshell is a sphere, and the spheres grow with n: the 2s cloud reaches farther out than 1s, and 3s farther still, each adding an interior layer of nodal structure that the school course names and moves past. The p family are dumbbells, and the three p orbitals differ only in which axis they lie along — one convention labels them x, y and z — the three lanes ml = −1, 0, +1. Shape, in other words, is what the l and ml numbers look like when they are drawn in space.' },
    { kind: 'para', text: 'One convention keeps every such picture honest: the boundary you see is not an edge. Drawings show the surface inside which the electron spends roughly ninety per cent of its time, because a true cloud fades outward forever and would make an unreadable figure if drawn to full extent. This is the same honesty as a map that draws the coastline at mean tide — the real shoreline breathes with every wave. Nothing measurable in chemistry depends on the missing outer ten per cent; what matters is the cloud\u2019s shape, its lobes and its nodes, because those decide how orbitals overlap when bonds form.' },

    /* ---------- 5. The four quantum numbers ---------- */
    { kind: 'heading', text: 'The Four Quantum Numbers' },
    { kind: 'para', text: 'Four numbers, then, fix an electron completely. The principal number n names the shell — the postcode. The azimuthal number l names the subshell — the street. The magnetic number ml names which orbital on that street — the lane — and it runs from −l to +l in integer steps, so a p street (l = 1) offers the lanes −1, 0 and +1. The spin number ms is the side of the bed, ±1/2, the only quantum number with the same two values for every electron in the universe. Together the four form an address no two electrons in an atom may share.' },
    { kind: 'para', text: 'The numbers chain together: each fixes the range of the next. A given n allows l from 0 up to n − 1; a given l allows ml from −l to +l; and ms adds its ±1/2 on top of whatever lane is chosen. Take nitrogen\u2019s outer region as the worked example: for n = 2, l = 1 — a 2p street — the lanes are ml = −1, 0, +1, three of them, exactly as the shape panel\u2019s three dumbbells promised. Every allowed address passes the chain check, and every chain-violating set — ml = 2 on a p street, say — names a lane that does not exist anywhere in physics.' },
    { kind: 'para', text: 'One honest footnote about the lane labels themselves: the signs of ml are a convention, like choosing which end of the x axis is positive. What physics fixes is that a p street has three distinct lanes; the drawing\u2019s choice of which dumbbell is called −1 and which +1 is bookkeeping. The same holds for the spin sign — calling the first occupant +1/2 is convention, not measurement. What is never conventional is the counting: three lanes for p, five for d, two spin sides per lane, and no address ever repeated.' },
    { kind: 'table', caption: 'Nitrogen\u2019s address book: seven electrons, seven full addresses, and no address repeated — the Pauli principle rendered as a ledger.', head: ['Electron', 'n (postcode)', 'l (street)', 'ml (lane)', 'ms (side)'], rows: [
      ['the 1s pair', '1', '0 — s', '0', '+1/2 and −1/2'],
      ['the 2s pair', '2', '0 — s', '0', '+1/2 and −1/2'],
      ['first 2p electron', '2', '1 — p', '−1', '+1/2'],
      ['second 2p electron', '2', '1 — p', '0', '+1/2'],
      ['third 2p electron', '2', '1 — p', '+1', '+1/2'],
    ] },
    { kind: 'para', text: 'Read the table as a census of nitrogen, electron by electron. The two 1s electrons share postcode 1, street s and lane 0, differing only in spin side — a full lane, +1/2 against −1/2. The 2s pair repeats the pattern one postcode out. The three 2p electrons then spread one per lane, all three on the +1/2 side, which is Hund\u2019s rule staging its entrance — the next section gives it the full appointment it has earned. The census sums 2 + 2 + 1 + 1 + 1 = 7, nitrogen\u2019s atomic number exactly, so the books balance.' },
    { kind: 'para', text: 'The table also shows what the Pauli principle really forbids. Nothing stops two electrons sharing a postcode, a street, even a lane — the 1s pair does exactly that, and the atom is fine with it. What no two electrons in an atom may share is the complete four-number address; the spin side is where cohabiting electrons must part company. That single sentence, applied lane by lane, quietly generated every capacity in this lesson: 2 per orbital, 6 per p street, 10 per d street, and 2n² per shell.' },
    { kind: 'callout', tone: 'exam', title: 'Exam-style: spotting the impossible address', text: 'Examiners like asking which quantum-number set cannot exist, and the chain check answers in two seconds. The set n = 2, l = 2 is impossible because a shell offers streets only up to l = n − 1, so n = 2 has no d street at all. The set n = 3, l = 1, ml = −2 is impossible because a p street\u2019s lanes run only from −1 to +1. The set n = 2, l = 1, ml = 0, ms = −1/2, by contrast, is a perfectly ordinary 2p electron — the third of nitrogen\u2019s, in fact, as the table above shows. Practise the check until it is reflex.' },

    /* ---------- 6. Pauli, Aufbau, Hund ---------- */
    { kind: 'heading', text: 'The Filling Rules: Pauli, Aufbau, Hund' },
    { kind: 'para', text: 'Three rules govern how the address book fills, and each earns its place by answering a different question. Pauli answers how many fit here: at most two per orbital, spins opposed. Aufbau answers where the next electron goes: into the lowest-energy orbital still open, in the order the n + l map displays. Hund answers how electrons share equal-energy lanes: singly first, spins parallel, before any lane takes a second occupant. Together they turn the capacity arithmetic of the first sections into configurations — and none of the three ever contradicts another, because each works a different question.' },
    { kind: 'para', text: 'Pauli\u2019s exclusion principle is the census law already at work in every table of this lesson: two electrons may share an orbital only if their ms values differ, +1/2 against −1/2. It is worth pausing on how much weight this one principle carries. Every capacity met so far — 2 per orbital, 6 per p street, 10 per d street, 2n² per shell — is Pauli multiplied by an orbital count. Chemistry\u2019s periodicity itself, the whole architecture of the next chapter, rests on this single refusal of electrons to share a complete address.' },
    { kind: 'para', text: 'Aufbau — the building-up order — says each added electron enters the lowest-energy orbital still vacant. The surprise is that energy does not climb simply with n: the 4s street sits lower in energy than the 3d street, so potassium\u2019s nineteenth electron enters 4s, not 3d. The working tool is the n + l rule: among the vacant subshells, the one with the lower n + l sum fills first, and when two sums tie, the lower n wins. For 4s the sum is 4 + 0 = 4; for 3d it is 3 + 2 = 5 — so 4s fills before 3d, the crossing that shapes the entire transition-metal block. The map below assembles the order in one picture.' },
    { kind: 'figure', caption: 'The n + l filling map: subshell boxes arranged by n and by n + l, with numbered arrows reading 1s, 2s, 2p, 3s, 3p, 4s, 3d — and each box carrying its Pauli capacity.', svg: fillMapSvg },
    { kind: 'para', text: 'Read the map along its numbered arrows: 1s, 2s, 2p, 3s, 3p, 4s, 3d — the filling order every configuration in this lesson follows. The tie-break matters just as much as the ordering: 2p and 3s both sum to n + l = 3, and the rule hands the tie to the lower n, so 2p fills before 3s — which is why neon completes 2p6 before sodium opens 3s1. The boxes also carry their capacities, so the census arithmetic rides along free: 2, 2, 6, 2, 6, 2, 10 across the seven boxes drawn. Practise reproducing this map from memory until the arrows are automatic.' },
    { kind: 'formula', name: 'The n + l rule', latex: 'n + l \\text{ lower fills first; ties go to the lower } n', note: 'A working guide for the overwhelming majority of elements — with two famous, honest exceptions met in the next section.' },
    { kind: 'para', text: 'Hund\u2019s rule governs the lanes within one street. When several orbitals share the same energy — the three 2p lanes, say — electrons enter them singly before any lane takes a second occupant, and the singly-entering electrons keep their spins parallel, all +1/2 or all −1/2. Nitrogen\u2019s three 2p electrons are the textbook cast: one electron in each lane, three parallel spins, three unpaired electrons in total. Only at oxygen, whose fourth 2p electron must share a lane, does pairing begin — and even then Hund insists the first three stay unpaired. The boxes below draw the arrangement exactly.' },
    { kind: 'figure', caption: 'Nitrogen\u2019s address book drawn as boxes: 1s and 2s each hold one opposed-spin pair, while Hund\u2019s rule keeps the three 2p electrons singly in their own boxes with parallel spins.', svg: nitrogenBookSvg },
    { kind: 'para', text: 'Unpaired spins are not bookkeeping trivia; they are measurable laboratory fact. Atoms with unpaired electrons are drawn weakly into magnetic fields — the behaviour called paramagnetism — and nitrogen, with its three unpaired 2p electrons, is paramagnetic, while neon, with every lane paired, is not. The address book thus reaches out of the ledger and into the lab: count the unpaired spins and you have predicted a magnetic behaviour before touching an instrument. Few pages of bookkeeping pay their rent so visibly.' },
    { kind: 'callout', tone: 'warn', title: 'Hund\u2019s rule is not an ordering rule', text: 'A common slide into error treats Hund like Aufbau and spreads electrons across different subshells. Hund applies only within one degenerate set — the equal-energy lanes of a single street. For carbon\u2019s 2p2, the two electrons share the 2p street and take two different lanes with parallel spins; for nitrogen\u2019s 2p3 the pattern completes one per lane. Hund never sends a 2p electron shopping in the 3s street — capacity remains Pauli\u2019s business and order remains Aufbau\u2019s. Keep each rule on its own job and the trio never contradicts itself.' },

    /* ---------- 7. The configuration ladder ---------- */
    { kind: 'heading', text: 'The Configuration Ladder' },
    { kind: 'para', text: 'A configuration writes the census as a string: each subshell with its occupancy as a superscript, in the style 1s2 2s2 2p3. Written in the n + l order, the string is the atom\u2019s address ledger read front to back, and the discipline behind it is always the same: fill by the map, respect Pauli\u2019s two per lane, apply Hund inside each street, then add the census and check it against Z. The ladder below climbs from hydrogen to copper by exactly that discipline, one honest line at a time.' },
    { kind: 'para', text: 'The first ten elements go without drama. Hydrogen is 1s1 and helium 1s2, the first street full. Lithium opens postcode 2 with 1s2 2s1, and beryllium completes the 2s pair. Carbon\u2019s 1s2 2s2 2p2 puts its two p electrons in separate 2p lanes with parallel spins, exactly as Hund directs; nitrogen completes the one-per-lane pattern at 1s2 2s2 2p3 with three unpaired electrons; oxygen\u2019s fourth p electron finally pairs, and neon closes the row at 1s2 2s2 2p6 — a full shell, the census 2 + 8 exactly.' },
    { kind: 'para', text: 'Sodium then opens postcode 3 the way lithium opened postcode 2 — one lone 3s electron, giving 1s2 2s2 2p6 3s1 — and that rhyme is why the two metals are chemical twins. Magnesium completes 3s2; aluminium through argon fill the 3p street lane by lane and pair by pair until argon closes it at 1s2 2s2 2p6 3s2 3p6, census 2 + 2 + 6 + 2 + 6 = 18. Notice the honesty hiding in that census: argon\u2019s third shell is rated for 18 and holds exactly 18, yet its 3d street stands empty — the shell reads full because 3d\u2019s energy lies above the 4s crossing, which the next paragraph walks straight into.' },
    { kind: 'para', text: 'The crossing arrives at potassium. The n + l map says 4s (sum 4) precedes 3d (sum 5), so potassium\u2019s nineteenth electron opens 4s: 1s2 2s2 2p6 3s2 3p6 4s1 — and calcium completes the pair at 4s2, census 20. Only then does the 3d street take traffic: scandium through zinc fill it lane by lane, ten electrons deep. Iron, Z = 26, reads 1s2 2s2 2p6 3s2 3p6 3d6 4s2 — census 18 + 6 + 2 = 26, with the 4s pair comfortably filled before the d street began. The table below lines the whole ladder up for revision.' },
    { kind: 'table', caption: 'The ladder from hydrogen to copper: fill by the map, cap by Pauli, spread by Hund — and check every census against Z.', head: ['Element', 'Z', 'Configuration', 'Census check'], rows: [
      ['Hydrogen', '1', '1s1', '1'],
      ['Helium', '2', '1s2', '2'],
      ['Lithium', '3', '1s2 2s1', '2 + 1'],
      ['Carbon', '6', '1s2 2s2 2p2', '2 + 2 + 2'],
      ['Nitrogen', '7', '1s2 2s2 2p3', '2 + 2 + 3'],
      ['Oxygen', '8', '1s2 2s2 2p4', '2 + 2 + 4'],
      ['Neon', '10', '1s2 2s2 2p6', '2 + 8'],
      ['Sodium', '11', '1s2 2s2 2p6 3s1', '10 + 1'],
      ['Argon', '18', '1s2 2s2 2p6 3s2 3p6', '2 + 2 + 6 + 2 + 6 = 18'],
      ['Potassium', '19', '1s2 2s2 2p6 3s2 3p6 4s1', '18 + 1'],
      ['Calcium', '20', '1s2 2s2 2p6 3s2 3p6 4s2', '18 + 2'],
      ['Chromium', '24', '1s2 2s2 2p6 3s2 3p6 3d5 4s1', '18 + 5 + 1'],
      ['Iron', '26', '1s2 2s2 2p6 3s2 3p6 3d6 4s2', '18 + 6 + 2'],
      ['Copper', '29', '1s2 2s2 2p6 3s2 3p6 3d10 4s1', '18 + 10 + 1'],
    ] },
    { kind: 'para', text: 'Chemists compress the long strings with a noble-gas shorthand once the ladder is known: potassium reads [Ar] 4s1, iron reads [Ar] 3d6 4s2, with [Ar] standing for argon\u2019s entire census of 18. The shorthand is bookkeeping, not new physics — it hides nothing that the full string does not say, and exam answers accept either form unless the question demands the full walk. Use it to keep long configurations readable, but keep the ability to expand it instantly, because the census check — the addition against Z — only works when every occupancy is out on the table.' },
    { kind: 'para', text: 'Two elements then break the neat pattern, and honesty demands they be met head-on. Chromium, Z = 24, naively predicts 1s2 2s2 2p6 3s2 3p6 3d4 4s2; nature writes 1s2 2s2 2p6 3s2 3p6 3d5 4s1 instead, promoting one 4s electron into 3d. The prize is a half-filled d street — one electron in each of the five 3d lanes, five parallel spins, a symmetric arrangement that sits lower in energy at this school depth of explanation. Copper, Z = 29, makes the same move one step further: the naive 3d9 4s2 becomes 3d10 4s1, a completely filled d street. Both censuses balance — 18 + 5 + 1 = 24 and 18 + 10 + 1 = 29 — and neither violates Pauli or Hund; the promotions happen because the 4s and 3d energies lie so nearly equal that the symmetry gain tips the balance.' },
    { kind: 'para', text: 'How should a school course treat these exceptions? Honestly and specifically: learn chromium\u2019s 3d5 4s1 and copper\u2019s 3d10 4s1 as pinned facts, justify them with the near-degeneracy of 4s and 3d and the symmetry of half-filled and filled streets, and resist inventing a tidy algorithm that claims to predict every anomaly — there are further exceptions beyond Z = 30 that belong to a deeper course. What the n + l map guarantees is the overwhelming pattern: it gives the filling order for the vast majority of the table and flags exactly the neighbourhood — the 4s/3d border — where nature keeps its small surprises. Predict with the map; report the exceptions as measured facts.' },
    { kind: 'callout', tone: 'insight', title: 'The address book closes', text: 'One last look at the metaphor before the exercises. Bohr\u2019s orbits gave the electron a house number; the four quantum numbers give it a full postal address — postcode, street, lane, side of the bed — precise enough that no two electrons in any atom ever share one. That address system, not the orbit, is what the periodic table is printed on: element 19 behaves like element 11 because both carry a lone outer electron with the same street name s. The next lessons chart size, ionisation energy and valency by reading exactly this ledger.' },

    /* ---------- Closing ---------- */
    { kind: 'heading', text: 'What the Address Buys You' },
    { kind: 'para', text: 'The lesson\u2019s arithmetic is now all in place: shells hold 2n² electrons, subshells hold 2(2l + 1), orbitals hold 2, and the filling order runs by n + l with ties to the lower n. The shapes are in place too — s spheres, p dumbbells, d clovers — because shapes are what the numbers look like when drawn in space. And the discipline is in place: Pauli caps, Aufbau orders, Hund spreads, each on its own job. What remains is practice, and the recap below plus the exercises run the census, the rules and the exceptions until the address book opens without hesitation.' },
    { kind: 'list', items: [
      'Pauli — an orbital holds at most two electrons, spins opposed; every capacity in this lesson is this rule multiplied by an orbital count.',
      'Aufbau — the next electron enters the lowest open orbital, read by the n + l map with ties going to the lower n.',
      'Hund — within one street\u2019s equal-energy lanes, electrons fill singly first with parallel spins before any pairing begins.',
    ] },
    { kind: 'para', text: 'Keep the honest footnotes in working memory as well, because examiners probe them. The 2n² census is a ceiling, not a timetable; the ninety-per-cent boundary of an orbital drawing is a convention, not an edge; the signs of ml and ms are conventions, not measurements; and chromium and copper are measured facts, not failures of the rules. Each footnote is a small act of honesty that keeps the address book exactly as truthful as the experiments it was built from. With the metaphor, the arithmetic and the exceptions all aligned, the exercises below are simply the same story told in numbers.' },

    /* ---------- Quiz ---------- */
    { kind: 'quiz', title: 'Check Your Address Book', items: [
      {
        q: 'A shell has principal quantum number n = 3. What is the greatest number of electrons it can hold?',
        options: ['18', '8', '9', '32'],
        answer: 0,
        explain: 'Shell capacity is 2n² = 2 × 9 = 18: the three streets 3s, 3p and 3d hold 2 + 6 + 10 = 18 electrons. Option 8 forgets the d street entirely, 9 counts orbitals rather than electrons, and 32 is the capacity of n = 4, not n = 3.',
      },
      {
        q: 'By the n + l rule, which subshell fills first, and why?',
        options: ['3d, because it has the smaller n value', '3d, because n + l = 5 exceeds 4', '4s, because its n + l value of 4 is lower than 3d\u2019s value of 5', 'both fill together, since the n + l sums cannot separate them'],
        answer: 2,
        explain: 'The 4s street sums to 4 + 0 = 4 while 3d sums to 3 + 2 = 5, and the lower sum fills first — so potassium and calcium place electrons in 4s before any 3d electron arrives. The tie-break (lower n first) only decides equal sums, such as 2p and 3s both at 3.',
      },
      {
        q: 'Applying Hund\u2019s rule to nitrogen\u2019s 2p3 subshell, how many unpaired electrons does the atom carry?',
        options: ['1', '3', '5', '6'],
        answer: 1,
        explain: 'The three 2p electrons occupy the three equal-energy 2p orbitals singly, with parallel spins, before any pairing begins — so all three remain unpaired and nitrogen is paramagnetic. Option 1 ignores Hund\u2019s rule, 5 counts every 2p slot rather than the occupied ones, and 6 double-counts the subshell capacity.',
      },
      {
        q: 'Which string is copper\u2019s (Z = 29) actual ground-state configuration?',
        options: ['1s2 2s2 2p6 3s2 3p6 3d9 4s2', '1s2 2s2 2p6 3s2 3p6 3d10 4s2', '1s2 2s2 2p6 3s2 3p6 3d5 4s1', '1s2 2s2 2p6 3s2 3p6 3d10 4s1'],
        answer: 3,
        explain: 'Copper promotes one 4s electron into 3d to complete the filled 3d10 street — a symmetry gain the naive 3d9 4s2 fill misses. Option 1 carries the wrong census (it would total 30), option 0 is the naive prediction, and option 2 is chromium\u2019s half-filled pattern, not copper\u2019s filled one.',
      },
      {
        q: 'What does the Pauli exclusion principle say an orbital can hold?',
        options: ['At most two electrons, and their spins must be opposed', 'At most six electrons with any spin arrangement', 'At most two electrons, provided both spins are parallel', 'Exactly one electron, since two may never share an orbital'],
        answer: 0,
        explain: 'Pauli caps each orbital at two electrons whose ms values differ — +1/2 against −1/2, that is, opposed spins. Option 2 violates the principle because parallel spins would give the two electrons identical full addresses, and option 3 overstates the rule: sharing a lane is allowed whenever the spin sides differ.',
      },
    ] },

    /* ---------- Exercises ---------- */
    { kind: 'exercises', title: 'Worked Exercises', sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Using the shell-capacity rule, find how many electrons the shell with n = 4 can hold, and verify the whole shell census 2, 8, 18, 32.',
            solution: [
              'Split: the capacity of a shell with principal number $n$ is $2n^2$ — orbital count times Pauli\u2019s two spins.',
              'Take: for $n = 4$ the capacity is $2 \\times 4^2 = 2 \\times 16 = 32$ electrons.',
              'Check the rungs below it: $n = 1$ gives $2 \\times 1^2 = 2$; $n = 2$ gives $2 \\times 2^2 = 8$; $n = 3$ gives $2 \\times 3^2 = 18$.',
              'Now, the census 2, 8, 18, 32 is the squares 1, 4, 9, 16 each doubled — the arithmetic is honest at every rung.',
            ],
            answer: '32 electrons, completing the census 2, 8, 18, 32.',
            figures: [
              { caption: 'The shell-capacity ladder: 2n² for n = 1 to 4, drawn as the census 2, 8, 18, 32.', svg: ladderSvg },
            ],
          },
          {
            q: 'How many orbitals does a d subshell contain, and how many electrons can it hold? Verify both figures with the subshell rules.',
            solution: [
              'Split: a d subshell has $l = 2$, so its orbital count is $2l + 1$.',
              'Take: $2 \\times 2 + 1 = 5$ orbitals, and Pauli caps each at 2 electrons.',
              'Hence the capacity is $2(2l + 1) = 2 \\times 5 = 10$ electrons.',
              'Check: the same rule gives s = 2, p = 6, d = 10, f = 14 — the street census every configuration is built from.',
            ],
            answer: '5 orbitals, holding at most 10 electrons.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "Write nitrogen's ground-state configuration (Z = 7) and state how many unpaired electrons Hund's rule leaves it with.",
            solution: [
              'Split: place the 7 electrons in filling order — 1s first, then 2s, then the 2p lanes.',
              'Now, 1s takes 2 and 2s takes 2, leaving $7 - 4 = 3$ electrons for the 2p street.',
              'So, Hund\u2019s rule sends each of the three into its own 2p lane with parallel spins: $1s^2\\,2s^2\\,2p^3$.',
              'Check: the census $2 + 2 + 3 = 7 = Z$ balances, and the three singly-held lanes mean 3 unpaired electrons — hence nitrogen is paramagnetic.',
            ],
            answer: '1s2 2s2 2p3, with 3 unpaired electrons.',
          },
          {
            q: 'Write the ground-state configuration of iron (Z = 26), confirming the census reaches 26 with 4s filled before 3d.',
            solution: [
              'Split: fill in the n + l order; $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6$ is the argon core, a census of 18.',
              'Take: the next two electrons enter 4s, since its n + l of 4 beats 3d\u2019s 5 — census $18 + 2 = 20$.',
              'Now, the remaining $26 - 20 = 6$ enter the 3d street: $3d^6$ raises the census to 26.',
              'Check: $18 + 2 + 6 = 26 = Z$, and the full string reads $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6\\,3d^6\\,4s^2$ with the 4s pair in place first.',
            ],
            answer: '1s2 2s2 2p6 3s2 3p6 3d6 4s2, census 26.',
          },
        ],
      },
      {
        level: 'L5',
        questions: [
          {
            q: 'Chromium (Z = 24) breaks the naive Aufbau prediction. Predict its configuration by the plain rules, then give the observed ground state and the honest reason for the difference.',
            solution: [
              'Split: the naive fill puts 4s before 3d and packs each fully — $3d^4\\,4s^2$, census $18 + 4 + 2 = 24$.',
              'Now, nature writes $3d^5\\,4s^1$ instead: one 4s electron is promoted into 3d, giving one electron in each of the five 3d lanes.',
              'So, the half-filled street — five parallel spins, a symmetric arrangement — sits lower in energy at this school depth, and the near-equal 4s/3d energies make the promotion cheap.',
              'Check: census $18 + 5 + 1 = 24 = Z$, and neither Pauli nor Hund is broken anywhere along the walk.',
            ],
            answer: 'Naive: 3d4 4s2. Observed: 1s2 2s2 2p6 3s2 3p6 3d5 4s1, census 24.',
            figures: [
              { caption: 'Chromium\u2019s census walk: the argon core of 18, then 4s1 at 19, then 3d5 at 24 — the books land exactly on Z.', svg: crWalkSvg },
            ],
          },
          {
            q: "Write copper's ground-state configuration (Z = 29) and give the complete four-number address of its lone 4s electron.",
            solution: [
              'Split: the naive fill predicts $3d^9\\,4s^2$; nature prefers the completely filled d street.',
              'Take: copper is $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6\\,3d^{10}\\,4s^1$, census $18 + 10 + 1 = 29 = Z$.',
              'Now, the lone electron\u2019s address: $n = 4$ (postcode); $l = 0$ (an s street); $m_l = 0$ (the single s lane); $m_s = +\\tfrac{1}{2}$, spin up by the usual convention for a first occupant.',
              'Check: the four numbers $(4,\\ 0,\\ 0,\\ +\\tfrac{1}{2})$ name that electron uniquely — Pauli guarantees no other electron in copper holds the same full address.',
            ],
            answer: '1s2 2s2 2p6 3s2 3p6 3d10 4s1; the 4s electron\u2019s address is (4, 0, 0, +1/2).',
          },
        ],
      },
    ] },
  ],
}
