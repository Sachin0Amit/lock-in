import type { Lesson } from '../../../src/data/library/types'

// Seat 5.1 · 'The Octet Rule' · helper family C (fcC / fcC2 / fchemC / cc*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fcC = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fcC2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fchemC = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const ccTxt = (x: number, y: number, s: string, size = 13, color = fcC.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fcC2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const ccLine = (x1: number, y1: number, x2: number, y2: number, color = fcC.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const ccBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const ccCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const ccArrow = (x1: number, y1: number, x2: number, y2: number, color = fcC.ink, w = 1.8): string =>
  ccLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const ccDot = (cx: number, cy: number, fill = fcC.orange): string => ccCircle(cx, cy, 4.5, fill)

/* Figure A geometry: Lewis-symbol ladder — 3 columns of 250 px from x=30, cards 200×150. */
const laX = (col: number): number => 30 + col * 250
const laCX = (col: number): number => laX(col) + 100

export const lessonFchem501: Lesson = {
  id: 'fchem-octet-rule',
  number: '5.1',
  title: 'The Octet Rule',
  concepts: ['octet rule', 'Lewis symbols', 'valence electrons', 'noble-gas census', 'incomplete octet', 'expanded octet', 'odd-electron radical', 'electron transfer and sharing'],
  objectives: [
    'State the energy reason atoms bond: the bonded, noble-gas-census arrangement sits lower in energy, and bond formation releases energy',
    'Draw correct Lewis dot symbols for H, Na, Mg, C, N, O, F and Cl — singles on the four sides first, then pairs — and read each symbol’s valence census at sight',
    'Run the octet as a first-pass bookkeeping machine: count the gap from each outer census to the nearest noble census and predict transfer, single share or double share',
    'Recite the exception censuses — BeCl₂ 4 and BF₃ 6 (incomplete), PCl₅ 10 and SF₆ 12 (expanded), NO 11, NO₂ 17 and ClO₂ 19 (odd-electron radicals) — and classify each honestly',
    'Explain the He₂ non-bond on census grounds — helium is complete at two, so no vacancy, no drive — and contrast it with the H₂ drive',
  ],
  prerequisites: ['fchem-family-census', 'fchem-first-trends'],
  sources: ['ncert-class11-chem-bonding', 'jdlee-concise-inorganic'],
  blocks: [

    /* -------------------------------------------------------------- */
    /* Section 1 · Why Atoms Bond                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why Atoms Bond' },
    { kind: 'para', text: 'Every chemistry you have ever watched — rust spreading on iron, salt vanishing into soup, a match flaring — is atoms rearranging their partnerships. Lesson 4.4 gave you the families and their faces; this chapter asks the question those families exist to answer: WHY do atoms bond at all? The honest first-pass answer has two layers. The surface layer is bookkeeping: atoms arrange themselves so that each carries a complete outer census, the electron count of a noble gas. The layer underneath is energy: the arrangement with complete outer censuses is also the arrangement that sits LOWER in energy, and everything in physics slides downhill toward lower energy. This lesson builds the bookkeeping layer carefully, names it the octet rule, and keeps the energy layer visible underneath — because bookkeeping taken as magic is exactly the misread this chapter exists to prevent.' },
    { kind: 'para', text: 'Start with the energy layer, because it is the part you can weigh. When bonds form, energy is released — the products sit in a lower-energy valley than the separated atoms did, and the difference leaves as heat and light. The numbers are pinned and reproducible. Break one mole of H–H bonds (436 kJ) and one mole of Cl–Cl bonds (242 kJ), let the atoms re-pair into two moles of H–Cl bonds (431 kJ each), and the ledger closes at $436 + 242 - 2 \\times 431 = -184$ kJ for the equation as written — 184 kJ released, 92 kJ for every mole of HCl formed. Nobody has to instruct the mixture; hydrogen and chlorine release the energy spontaneously, sometimes explosively. Bond formation pays out energy. That single experimental fact is the whole "why" of bonding, and every rule in this chapter is an attempt to predict WHEN the payout happens.' },
    { kind: 'para', text: 'Now the bookkeeping layer. If bonded arrangements are lower in energy, which arrangements do atoms pick? The empirical clue had been sitting on the map all along: the noble gases — helium, neon, argon and the rest — are the famously reluctant family, outer censuses complete, chemistry nearly nil. Atoms of every other element, the pattern suggested, behave as if they WANT what the nobles already have: a complete outer census — eight electrons in the outermost shell for most atoms, or the two-electron pair for the atoms small enough that helium is their nearest reference. Bond formation, on this reading, is the atoms’ joint route to a noble census: each atom in the product can count eight outer electrons (or two) as its own, either by taking electrons outright or by sharing them, and the completed arrangement is the one that releases the energy.' },
    { kind: 'para', text: 'Two roads lead to the same destination, and the road an atom takes is decided by its starting census. GIVE: an atom with a sparse outer census — sodium’s lone outer electron, magnesium’s pair — can empty its outer shell by transfer, dropping to the complete census of the shell beneath, which already belongs to a noble gas. TAKE: an atom with a nearly full census — chlorine’s seven, oxygen’s six — can fill the last seats by taking or sharing. Between the givers on the map’s left and the takers on its right, the two roads meet: metals hand electrons to non-metals (the ionic road), non-metals share with non-metals (the covalent road). The octet rule is the traffic law both roads obey; the roads themselves get their own lessons later in the chapter.' },
    { kind: 'para', text: 'One honesty note before the rule is even stated, in this book’s register: the noble-census drive is a bookkeeping rule, not a force. No atom reaches out wanting eight of anything; electrons rearrange because the resulting arrangement is lower in energy, and the census language is the human shorthand that predicts WHICH arrangements win. The shorthand is astonishingly good for the main-group elements this chapter cares about — and it has famous, teachable failures, which section 4 owns honestly rather than hides. Rule first, exceptions second, energy underneath: that is the order the rest of this lesson runs in.' },
    { kind: 'callout', tone: 'insight', title: 'The energy why, in one breath', text: 'Atoms bond because the bonded arrangement is lower in energy, and the surplus leaves as released heat — the H₂ + Cl₂ ledger above closes at −184 kJ per equation, 92 kJ per mole of HCl. The noble-gas census is the reliable SIGNPOST of those low arrangements: products in which every atom counts eight outer electrons (or the helium pair) are overwhelmingly the ones that pay out. When a later question asks you to judge whether a bond will form, you are really asking whether the route lowers the energy — and the census gap is how you estimate it without a calorimeter.' },

    /* -------------------------------------------------------------- */
    /* Section 2 · The Octet as the Working Rule                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Octet as the Working Rule' },
    { kind: 'para', text: 'State the rule the way the textbooks do, then immediately unpack it. THE OCTET RULE: atoms combine in such a way that each atom attains eight electrons in its outer shell — or, for the lightest atoms, the two-electron census of helium. The name is arithmetic, not mysticism: octet is Latin-flavored for "group of eight", the outer census neon and argon carry. The rule was framed in the 1910s, when the electron had been discovered but the quantum atom was still being drafted; chemists needed a rule that could predict formulas from the periodic table they already owned, and the noble-gas census was the most stubborn pattern on that table. The Kossel–Lewis electronic picture of valence — Kossel pushing the transfer road, Lewis the sharing road — built the whole first-pass theory of bonding on this one census claim.' },
    { kind: 'para', text: 'The reference shelf makes the rule concrete. Helium’s single shell closes at two — the 1s pair, a census so complete that helium forms no compounds at all. Neon closes its second shell at (2,8): two inner electrons plus the full outer eight. Argon closes at (2,8,8): the same outer eight, one shell deeper. These three censuses are the octet rule’s targets. Fluorine, oxygen, nitrogen and carbon on the second row aim at neon’s (2,8); sodium, magnesium and chlorine on the third row aim outward at argon’s (2,8,8) by filling up — or, for the sparse metals, inward at neon’s (2,8) by emptying down. The rule’s phrase "nearest noble census" is doing real work here: which noble an atom targets depends on which direction is cheaper, and the outer census decides.' },
    { kind: 'para', text: 'As a working rule, the octet earns its keep the moment you let it compute. Count each atom’s outer census, find the gap to its nearest noble census, and close the gap — by transfer or by share. Chlorine: census 7, gap 1, so chlorine takes or shares exactly one electron. Oxygen: census 6, gap 2, so oxygen forms exactly two bonds. Carbon: census 4, gap 4, so carbon shares four pairs. Sodium: census 1, and the cheap closure is to give that one away. Run the machine over the main-group table and the classic formulas fall out: water H₂O (oxygen’s gap of two, filled by two hydrogens), methane CH₄ (carbon’s gap of four, filled by four hydrogens), ammonia NH₃ (nitrogen’s gap of three), carbon dioxide CO₂ (two oxygens’ gaps of two, filled by one carbon sharing two pairs with each). The valence censuses of those molecules — 8, 8, 8 and 16 — are this chapter’s pinned arithmetic, and the next lesson draws every one of the dot structures.' },
    { kind: 'para', text: 'Notice what the rule does NOT claim, because the misreads begin there. The octet rule is not a law of physics about the number eight; it is a bookkeeping entry that records, in census language, which arrangements release energy. It says nothing about WHY eight works (the shell arithmetic of lesson 3.3 and the quantum book beneath this chapter answer that), it does not apply cleanly to the transition bridge, and it fails outright for a short, famous list of species — section 4’s entire subject. Treat it as you treat the shell model itself: a first-pass instrument, spectacularly effective on the main-group road, to be carried with its edges marked. Every exam question on exceptions is, at bottom, a test of whether you kept those edges marked.' },
    { kind: 'table', head: ['Noble atom', 'Shell census', 'Outer census', 'Who aims here'], rows: [
      ['helium', 'one shell', 'complete at 2 — the 1s pair', 'H, by giving or sharing 1; every H in every hydride'],
      ['neon', 'two shells', '(2,8) — the first full octet', 'C, N, O, F by sharing; Na, Mg by emptying down'],
      ['argon', 'three shells', '(2,8,8) — the octet one shell deeper', 'Cl, S, P by filling their outer census to eight'],
    ] },
    { kind: 'para', text: 'Read the table row by row and the rule’s economy shows itself: three censuses — 2, (2,8) and (2,8,8) — are the destinations of every main-group bonding decision this chapter makes. When you later meet the exceptions, notice that they cluster exactly where the shelf runs out: the second-row atoms (beryllium, boron) that cannot reach eight, and the third-row atoms (phosphorus, sulfur) whose outer shell can hold more than eight. The exceptions are not random scattered trouble; they are the census shelf’s edges, and section 4 walks them one card at a time.' },

    /* -------------------------------------------------------------- */
    /* Section 3 · Lewis Symbols: the Electron Bookkeeper              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Lewis Symbols: the Electron Bookkeeper' },
    { kind: 'para', text: 'A rule about outer electrons needs a way to write outer electrons down, and the American chemist Gilbert Newton Lewis supplied it in 1916: the Lewis symbol, the simplest bookkeeping device in chemistry. Take the element’s letter — the one- or two-letter symbol you already own — and set dots around it, one dot for each OUTER electron. The letter stands for the kernel: the nucleus plus every completed inner shell, all the electrons no ordinary reaction can reach. The dots stand for the outer census: the only electrons that bond, the only electrons chemistry ever trades. Valence electrons, dots, outer census — one idea under three names, and the Lewis symbol is how it is drawn.' },
    { kind: 'para', text: 'The significance of the symbol is bigger than its sketch. Read a Lewis symbol and you are reading the atom’s working face: how many hands it can extend (its singles), how many pairs it keeps to itself (its lone pairs), how far it sits from a noble census. Sodium’s one dot says: a giver, one electron away from a complete census underneath. Chlorine’s seven dots say: a taker, one electron away from a full shell. Carbon’s four singles say: neither — a sharer, with exactly four hands to extend. The family portrait of lesson 4.4 becomes portable here: you can carry the whole left-to-right chemistry of a period in eight little drawings, and every structure lesson after this one — dot structures, shapes, polarities — begins by writing these symbols down.' },
    { kind: 'para', text: 'The drawing convention has one rule and one refinement, and both matter for what follows. THE RULE: the dots reproduce the outer census — for the second- and third-row elements that means the ns² np⁶ sweep, drawn with whatever census the atom actually carries. THE REFINEMENT: before any two dots sit together as a PAIR, each of the four sides of the symbol gets one SINGLE dot; pairing starts only once every side is occupied. The refinement is not decoration — it is the rule’s predictive engine, because the singles are precisely the hands an atom extends to partners. Oxygen, with six dots, therefore draws as two singles and two pairs (two hands, two kept pairs); nitrogen, with five, as three singles and one pair; fluorine, with seven, as one single and three pairs. The dots you see are the bonds you can predict.' },
    { kind: 'para', text: 'Figure A walks the ladder across six pinned censuses, each card drawn by the convention: hydrogen alone with its single dot; carbon with one single on each of its four sides; nitrogen with its pair on top and three singles; oxygen, fluorine and chlorine completing the climb to seven. Two reads come free with the drawing. First, the climb 1 → 4 → 5 → 6 → 7 across a period is the outer census filling, seat by seat — the map’s avenue grammar drawn in dots. Second, chlorine’s card looks exactly like fluorine’s: same seven dots, one shell deeper — the family repetition that lesson 4.4 named, now visible at the level of the symbol itself. When two symbols show the same dots, the rule expects the same chemistry.' },
    { kind: 'figure', caption: 'The Lewis-symbol ladder: six element cards with the dots computed from each outer census — H 1, C 4, N 5, O 6, F 7, Cl 7. Orange dots are singles (the bonding hands); teal dots are pairs. Singles sit on the four sides first and pair up only when a side must take a second dot.', svg: fchemC(760, 470, 'Six Lewis-symbol cards: hydrogen with one single dot, carbon with four singles, nitrogen with one pair and three singles, oxygen with two pairs and two singles, fluorine and chlorine each with three pairs and one single', [
        ccTxt(380, 36, 'the Lewis-symbol ladder: dots are the outer electrons', 14, fcC.tealInk),
        ccTxt(380, 56, 'one card per element: the letter is the kernel, the dots are the outer census', 12, fcC.mid),
        ccBox(laX(0), 74, 200, 150, fcC.paper, fcC.sep, 10),
        ccTxt(laCX(0), 156, 'H', 20, fcC.ink, 'middle', '700'),
        ccTxt(laCX(0), 177, 'hydrogen', 12, fcC.mid),
        ccDot(laCX(0), 105),
        ccTxt(laCX(0), 240, 'H · 1 outer electron', 12, fcC.ink),
        ccBox(laX(1), 74, 200, 150, fcC.paper, fcC.sep, 10),
        ccTxt(laCX(1), 156, 'C', 20, fcC.ink, 'middle', '700'),
        ccTxt(laCX(1), 177, 'carbon', 12, fcC.mid),
        ccDot(laCX(1), 105),
        ccDot(laCX(1) + 62, 149),
        ccDot(laCX(1), 199),
        ccDot(laCX(1) - 62, 149),
        ccTxt(laCX(1), 240, 'C · 4 outer electrons', 12, fcC.ink),
        ccBox(laX(2), 74, 200, 150, fcC.paper, fcC.sep, 10),
        ccTxt(laCX(2), 156, 'N', 20, fcC.ink, 'middle', '700'),
        ccTxt(laCX(2), 177, 'nitrogen', 12, fcC.mid),
        ccDot(laCX(2) - 8, 105, fcC.teal),
        ccDot(laCX(2) + 8, 105, fcC.teal),
        ccDot(laCX(2) + 62, 149),
        ccDot(laCX(2), 199),
        ccDot(laCX(2) - 62, 149),
        ccTxt(laCX(2), 240, 'N · 5 outer electrons', 12, fcC.ink),
        ccBox(laX(0), 258, 200, 150, fcC.paper, fcC.sep, 10),
        ccTxt(laCX(0), 340, 'O', 20, fcC.ink, 'middle', '700'),
        ccTxt(laCX(0), 361, 'oxygen', 12, fcC.mid),
        ccDot(laCX(0) - 8, 289, fcC.teal),
        ccDot(laCX(0) + 8, 289, fcC.teal),
        ccDot(laCX(0) + 62, 333),
        ccDot(laCX(0) - 8, 383, fcC.teal),
        ccDot(laCX(0) + 8, 383, fcC.teal),
        ccDot(laCX(0) - 62, 333),
        ccTxt(laCX(0), 426, 'O · 6 outer electrons', 12, fcC.ink),
        ccBox(laX(1), 258, 200, 150, fcC.paper, fcC.sep, 10),
        ccTxt(laCX(1), 340, 'F', 20, fcC.ink, 'middle', '700'),
        ccTxt(laCX(1), 361, 'fluorine', 12, fcC.mid),
        ccDot(laCX(1), 289),
        ccDot(laCX(1) + 62, 325, fcC.teal),
        ccDot(laCX(1) + 62, 341, fcC.teal),
        ccDot(laCX(1) - 8, 383, fcC.teal),
        ccDot(laCX(1) + 8, 383, fcC.teal),
        ccDot(laCX(1) - 62, 325, fcC.teal),
        ccDot(laCX(1) - 62, 341, fcC.teal),
        ccTxt(laCX(1), 426, 'F · 7 outer electrons', 12, fcC.ink),
        ccBox(laX(2), 258, 200, 150, fcC.paper, fcC.sep, 10),
        ccTxt(laCX(2), 340, 'Cl', 20, fcC.ink, 'middle', '700'),
        ccTxt(laCX(2), 361, 'chlorine', 12, fcC.mid),
        ccDot(laCX(2), 289),
        ccDot(laCX(2) + 62, 325, fcC.teal),
        ccDot(laCX(2) + 62, 341, fcC.teal),
        ccDot(laCX(2) - 8, 383, fcC.teal),
        ccDot(laCX(2) + 8, 383, fcC.teal),
        ccDot(laCX(2) - 62, 325, fcC.teal),
        ccDot(laCX(2) - 62, 341, fcC.teal),
        ccTxt(laCX(2), 426, 'Cl · 7 outer electrons', 12, fcC.ink),
        ccTxt(380, 446, 'the convention: one single on each of the four sides first, then pair', 12.5, fcC.ink),
        ccTxt(380, 464, 'the singles are the hands an atom extends to partners', 12.5, fcC.ink),
      ]) },
    { kind: 'table', head: ['Element', 'Outer census', 'Lewis symbol (dots around the letter)', 'Valence count'], rows: [
      ['H', 'one electron, shell 1', 'one single dot', '1'],
      ['Na', 'one outer electron above (2,8)', 'one single dot', '1'],
      ['Mg', 'two outer electrons above (2,8)', 'two singles (a filled s pair, drawn apart by convention)', '2'],
      ['C', 'four outer electrons', 'four singles, one per side', '4'],
      ['N', 'five outer electrons', 'three singles + one pair', '5'],
      ['O', 'six outer electrons', 'two singles + two pairs', '6'],
      ['F', 'seven outer electrons', 'one single + three pairs', '7'],
      ['Cl', 'seven outer electrons, shell 3', 'one single + three pairs (the same face as F)', '7'],
    ] },
    { kind: 'para', text: 'Scan the pinned table’s valence column and the give/take geography of section 1 reappears in dots. One or two dots (Na, Mg): the givers, whose road is transfer — hand the whole outer census to a partner and expose the complete census beneath. Six or seven dots (O, F, Cl): the takers, whose road is taking or sharing enough singles to complete the sweep. Four dots (C): the pure middle, too far from both edges to transfer cheaply, so carbon’s road is sharing, almost always. The dot count IS the strategy; the octet rule reads it off without any experiment. That is the quiet magic of Lewis’s device: a drawing convention that doubles as a prediction machine.' },
    { kind: 'para', text: 'One more read before the portrait: the kernel/dot split is what makes the symbol honest. The inner electrons are not forgotten; they are out of the game — sealed inside the letter, already living in complete censuses of their own. Why do only the dots trade? Because every inner shell of every main-group atom is already at noble-census peace, with no vacancy a partner could fill and no surplus a partner would want; the outer census is the only census with both a gap and hands. A Lewis symbol is small precisely because it draws the electrons that CAN change hands and no others. When much later chapters strike the kernel itself with high-energy light and the inner shells finally answer, the game changes — but that is physics beyond the reach of any ordinary bond, and the dot convention draws exactly the ordinary game.' },
    { kind: 'para', text: 'The portrait below shows the device’s author. Gilbert Newton Lewis was, by every account, a chemist’s chemist — and the single idea his name now anchors is this lesson’s subject: that the bond is electrons shared in pairs, written as dots. His 1916 paper drew the first dot structures this book teaches; his name also anchors the electron-pair bond itself, the Lewis bond, and the Lewis acids and bases of a later chapter. When this lesson’s symbols feel too simple to be important, remember the portrait: a drawing simple enough for a school notebook turned out to organize all of structural chemistry.' },
    { kind: 'image', src: '/figures/foundation-chemistry/fchem-5-1-lewis.webp', alt: 'Black-and-white portrait of Gilbert Newton Lewis, the American chemist whose 1916 shared-electron-pair paper and dot symbols became the bookkeeping of the chemical bond', caption: 'Gilbert Newton Lewis — the chemist whose dots became chemistry’s electron bookkeeping. His 1916 paper proposed the shared-electron-pair picture of the bond, the idea the Lewis symbol draws one dot at a time.' },
    { kind: 'callout', tone: 'historical', title: '1916: the dots arrive', text: 'Lewis’s paper "The Atom and the Molecule" (1916) proposed the shared electron-pair bond, drawn on a cubical model of the atom; Irving Langmuir’s 1919 papers developed and popularized the picture so effectively that the register remembers the pair of them together — the Lewis–Langmuir theory of valence. The name octet came with the picture: eight as the filled outer census. One line of honesty travels with the story: Lewis knew the dots were bookkeeping, not mechanism — the quantum mechanics that explains WHY pairs and octets work was still a decade away, and this book’s own deeper chapters reopen the question exactly where Lewis left it.' },

    /* -------------------------------------------------------------- */
    /* Section 4 · The Octet's Honest Exceptions                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Octet’s Honest Exceptions' },
    { kind: 'para', text: 'A rule this useful earns its exceptions, and the octet’s are famous enough to anchor exam papers. Three families break the rule of eight, and all three live near the census shelf’s edges. The INCOMPLETE OCTETS: atoms that stop short of eight because they bring too few electrons to close the sweep. The EXPANDED OCTETS: atoms that sail past eight because their outer shell has room to spare. And the ODD-ELECTRON SPECIES: molecules whose total electron count is odd, so that no arrangement — however clever — can pair everything. Each family is a small, pinned census, and each teaches the same lesson: the octet rule predicts the strong majority of main-group structures, and it names its own failures precisely.' },
    { kind: 'para', text: 'Start with the shortfalls. Beryllium brings two outer electrons and, in beryllium chloride, ends with FOUR electrons around it — its own pair plus one shared pair from each of two chlorines, a census of 4 where the rule demanded 8. Boron brings three and, in boron trifluoride, ends with SIX around it — three shared pairs, a census of 6. Both central atoms are second-row elements: their shells are small, their valence counts are low, and completing an octet would demand more electron traffic than their thin outer censuses can pay for. The compounds exist and are stable — BeCl₂ and BF₃ are real, working chemicals — and that is the point: the octet rule is a strong tendency, not a prison. First-pass bookkeeping records the shortfall honestly: 4 around Be, 6 around B, incomplete.' },
    { kind: 'para', text: 'Now the overflows. Phosphorus brings five outer electrons and, in phosphorus pentachloride, shares one pair with each of five chlorines: 10 electrons around P — five of its own plus five shared pairs. Sulfur brings six and, in sulfur hexafluoride, shares with six fluorines: 12 around S. Both atoms stand in the third row, where the outer census of eight does NOT exhaust the shell — the third shell’s full capacity is eighteen seats (lesson 3.3’s $2n^2$ arithmetic at n = 3), and the extra room lets the shared pairs stack past the octet. Second-row atoms have no such room, which is why oxygen never expands but sulfur does: the shelf above the octet exists on row 3 and simply does not exist on row 2. The rule of eight is the row-2 story; row 3 can extend it.' },
    { kind: 'para', text: 'The third family fails differently: not by falling short or overflowing, but by being ODD. Nitric oxide, NO, carries eleven valence electrons — nitrogen’s five plus oxygen’s six, $5 + 6 = 11$. Eleven cannot be arranged entirely in pairs; however the dots are pushed, one electron must remain unpaired. Nitrogen dioxide, NO₂, carries seventeen (five plus twelve from two oxygens); chlorine dioxide, ClO₂, nineteen (seven plus twelve). The unpaired electron has a name — such species are RADICALS — and a consequence: an unpaired electron is a dangling hand, forever ready to grab a partner, which is why NO is so eagerly reactive. Odd-electron species cannot obey the octet rule even on paper; the census arithmetic forbids it before chemistry even begins.' },
    { kind: 'para', text: 'Put the three families side by side and the meta-lesson writes itself. The rule of eight fails low on row 2 (Be, B), fails high on row 3 (P, S), and fails odd wherever an odd census walks in (NO, NO₂, ClO₂). None of these failures is hidden or embarrassing; each is a PINNED census you can recite — 4, 6, 10, 12, 11, 17, 19 — and each marks where the first-pass bookkeeping hands off to the deeper theory this book builds later. When an examiner asks why BF₃ violates the octet rule, the full-mark answer has two moves: the census (six around boron, because boron brings only three) and the classification (an incomplete octet, a row-2 shortfall). Figure C strips the four headline electron counts onto one card row; the quiz and the exercises drill all seven.' },
    { kind: 'figure', caption: 'The exception census strip: electrons around the named central atom — BeCl₂ 4 and BF₃ 6 (incomplete octets), PCl₅ 10 and SF₆ 12 (expanded octets). Each light disc carries the count that breaks the rule of eight.', svg: fchemC(760, 300, 'Four exception cards: BeCl2 with 4 electrons around Be, BF3 with 6 around B, PCl5 with 10 around P, SF6 with 12 around S, each count on a light disc', [
        ccTxt(380, 36, 'the exception census strip: electrons around the central atom', 14, fcC.tealInk),
        ccBox(24, 58, 170, 200, fcC.paper, fcC.sep, 10),
        ccTxt(109, 88, 'BeCl₂', 15, fcC.ink, 'middle', '700'),
        ccTxt(109, 110, 'around Be', 12, fcC.mid),
        ccTxt(109, 140, 'Be', 18, fcC.ink, 'middle', '700'),
        ccCircle(109, 190, 19, fcC.white, fcC.amber, 2),
        ccTxt(109, 196, '4', 16, fcC.ink, 'middle', '700'),
        ccTxt(109, 236, 'incomplete octet', 12, fcC.orange),
        ccBox(210, 58, 170, 200, fcC.paper, fcC.sep, 10),
        ccTxt(295, 88, 'BF₃', 15, fcC.ink, 'middle', '700'),
        ccTxt(295, 110, 'around B', 12, fcC.mid),
        ccTxt(295, 140, 'B', 18, fcC.ink, 'middle', '700'),
        ccCircle(295, 190, 19, fcC.white, fcC.amber, 2),
        ccTxt(295, 196, '6', 16, fcC.ink, 'middle', '700'),
        ccTxt(295, 236, 'incomplete octet', 12, fcC.orange),
        ccBox(396, 58, 170, 200, fcC.panel2, fcC.orange, 10),
        ccTxt(481, 88, 'PCl₅', 15, fcC.ink, 'middle', '700'),
        ccTxt(481, 110, 'around P', 12, fcC.mid),
        ccTxt(481, 140, 'P', 18, fcC.ink, 'middle', '700'),
        ccCircle(481, 190, 19, fcC.white, fcC.orange, 2),
        ccTxt(481, 196, '10', 16, fcC.ink, 'middle', '700'),
        ccTxt(481, 236, 'expanded octet', 12, fcC.orange),
        ccBox(582, 58, 170, 200, fcC.panel2, fcC.orange, 10),
        ccTxt(667, 88, 'SF₆', 15, fcC.ink, 'middle', '700'),
        ccTxt(667, 110, 'around S', 12, fcC.mid),
        ccTxt(667, 140, 'S', 18, fcC.ink, 'middle', '700'),
        ccCircle(667, 190, 19, fcC.white, fcC.orange, 2),
        ccTxt(667, 196, '12', 16, fcC.ink, 'middle', '700'),
        ccTxt(667, 236, 'expanded octet', 12, fcC.orange),
        ccTxt(380, 286, 'the count is electrons AROUND the named central atom — one shared pair contributes two', 12.5, fcC.ink),
      ]) },
    { kind: 'callout', tone: 'exam', title: 'What the examiner asks about exceptions', text: 'The exception census is a memorise-and-justify item: name the species, give the count around the central atom, classify the family. The pinned seven: BeCl₂ 4 and BF₃ 6 (incomplete); PCl₅ 10 and SF₆ 12 (expanded); NO 11, NO₂ 17 and ClO₂ 19 (odd-electron radicals). Two traps recur: quoting a count for the WHOLE molecule instead of around the named central atom — PCl₅’s forty total electrons are not the answer, 10 around P is — and calling odd-electron species "expanded octets". Eleven is not more-than-eight in the rule’s sense; it is unpairable, a radical. Say the count, name the family, and the marks follow.' },

    /* -------------------------------------------------------------- */
    /* Section 5 · Why He₂ Does Not Exist                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why He₂ Does Not Exist' },
    { kind: 'para', text: 'Helium sits at the rule’s edge and refuses every bond — and the census argument for why is the cleanest piece of logic in this chapter. A helium atom’s single shell is ALREADY complete: two electrons, the 1s pair, the census of a noble gas with nothing missing. To bond, an atom needs a vacancy — a gap between its census and a noble census that a partner’s electron can close. Helium has no gap. It cannot take an electron (nowhere to put it without opening a costly new shell), and it has nothing to give (handing over either electron would strip a complete shell). Two helium atoms meet, each complete, and each has precisely nothing to offer the other: no vacancy to fill, no surplus to share. The drive that pulls other atoms together — the energy payout of completing a census — simply does not exist here. He₂ is not unstable; it is UNMOTIVATED.' },
    { kind: 'para', text: 'Hydrogen makes the contrast perfect, because it is helium minus exactly one electron. Each H carries census 1, one short of the helium pair; two H atoms each contribute their single to one shared pair, and BOTH now count two — the helium census — around themselves. The vacancy exists, the sharing closes it, and the arrangement pays out energy (the pinned H–H bond energy of 436 kJ/mol is the payout’s size). The same logic ran the ladder in Figure A: hydrogen’s one dot is the whole story of hydrogen chemistry. One dot, one vacancy, one bond: H₂. No vacancy: no bond. The two lightest atoms, neighbours on the first row, split cleanly into the rule’s best case and its cleanest refusal.' },
    { kind: 'para', text: 'The refusal is as informative as the formation. He₂’s nonexistence is not a footnote; it is the rule’s control experiment — the one pair of atoms in which every driving term is absent by census arithmetic alone. Because the gap is zero, no amount of crowding, cooling or coaxing changes the first-pass verdict: the vacancies that bond formation is supposed to fill simply are not there. Notice what this buys the rule’s credibility: it predicts the strongest everyday molecule (H₂) and the cleanest non-molecule (He₂) from the same two questions — where is the vacancy, and can a shared pair close it? A bookkeeping scheme that answers both directions from one census gap has earned its place as the chapter’s working engine, and the quiz’s last item holds the misread up for inspection one more time.' },
    { kind: 'para', text: 'An honesty note in the book’s register: this census argument is the first-pass answer, and it is genuinely the right first pass — the vacancy logic predicts every hydride’s existence and helium’s silence. But the deeper bookkeeping, molecular-orbital theory, returns to this question later in the book and re-derives the result with sharper tools: it counts electrons in molecule-wide orbitals and shows that in He₂ the filling and the emptying balance to exactly zero bond order, while in H₂ the balance tips to one. Same verdict, deeper mechanism. When you meet that chapter, today’s argument still stands as the fast read; the MO book is the slow, exact read beneath it.' },
    { kind: 'callout', tone: 'warn', title: 'The misread: "helium wants eight"', text: 'The single most common octet-rule error is applying the rule to helium: "helium wants eight electrons like every noble gas, so He₂ fails because helium cannot reach eight." False, and in a specific way. Helium does NOT want eight: it is COMPLETE at two, its nearest noble census being itself. No vacancy means no drive, and no drive means no molecule — the rule predicts nonexistence, not frustration. Fix the misread by always asking the rule’s real question: what is the gap between this atom’s census and its NEAREST noble census? For helium the gap is zero, and a zero gap is the rule’s strongest possible verdict: nothing to do, nothing to bond.' },

    /* -------------------------------------------------------------- */
    /* Section 6 · Reading Bonds from Symbols                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Reading Bonds from Symbols' },
    { kind: 'para', text: 'Everything this lesson built — the census gap, the dot convention, the give/take geography — compresses into a three-line reading drill you can run on any pair of main-group atoms. Line one: write each Lewis symbol and its valence census. Line two: find each atom’s gap to its nearest noble census. Line three: close the gaps in the cheapest way the two censuses allow — transfer when a giver meets a taker, sharing when both need small credits. Figure B runs the machine on three pinned rows before you try it on anything new; the three worked reads below are the same machine at full length.' },
    { kind: 'figure', caption: 'The octet-gap machine on three pinned censuses: sodium gives one (transfer), chlorine takes or shares one (single share), oxygen shares two (double share) — one machine, three bond predictions.', svg: fchemC(760, 340, 'Three-row machine: element census cards for Na, Cl and O leading through gap statements to bond predictions NaCl, Cl2 and H2O', [
        ccTxt(380, 36, 'the octet-gap machine: census → gap → prediction', 14, fcC.tealInk),
        ccTxt(140, 64, 'element + census', 12, fcC.mid),
        ccTxt(400, 64, 'gap to the noble census', 12, fcC.mid),
        ccTxt(655, 64, 'bond prediction', 12, fcC.mid),
        ccBox(50, 80, 180, 62, fcC.paper, fcC.sep, 8),
        ccTxt(140, 104, 'Na', 14, fcC.ink, 'middle', '700'),
        ccTxt(140, 126, 'one outer electron', 12, fcC.mid),
        ccArrow(232, 111, 266, 111),
        ccBox(270, 80, 260, 62, fcC.panel, fcC.amber, 8),
        ccTxt(400, 104, 'give 1 → the outer shell empties', 12.5, fcC.ink),
        ccTxt(400, 126, 'the (2,8) beneath is complete — Na⁺', 12.5, fcC.ink),
        ccArrow(532, 111, 566, 111),
        ccBox(570, 80, 170, 62, fcC.panel2, fcC.orange, 8),
        ccTxt(655, 104, 'ionic: hand 1 to Cl', 12.5, fcC.ink),
        ccTxt(655, 126, 'Na⁺ · Cl⁻ → NaCl', 12.5, fcC.ink),
        ccBox(50, 160, 180, 62, fcC.paper, fcC.sep, 8),
        ccTxt(140, 184, 'Cl', 14, fcC.ink, 'middle', '700'),
        ccTxt(140, 206, 'one short of full', 12, fcC.mid),
        ccArrow(232, 191, 266, 191),
        ccBox(270, 160, 260, 62, fcC.panel, fcC.amber, 8),
        ccTxt(400, 184, 'needs 1 → 7 + 1 = 8', 12.5, fcC.ink),
        ccTxt(400, 206, 'the argon census (2,8,8)', 12.5, fcC.ink),
        ccArrow(532, 191, 566, 191),
        ccBox(570, 160, 170, 62, fcC.panel2, fcC.orange, 8),
        ccTxt(655, 184, 'take or share 1', 12.5, fcC.ink),
        ccTxt(655, 206, 'NaCl · Cl₂ · HCl', 12.5, fcC.ink),
        ccBox(50, 240, 180, 62, fcC.paper, fcC.sep, 8),
        ccTxt(140, 264, 'O', 14, fcC.ink, 'middle', '700'),
        ccTxt(140, 286, 'two short of full', 12, fcC.mid),
        ccArrow(232, 271, 266, 271),
        ccBox(270, 240, 260, 62, fcC.panel, fcC.amber, 8),
        ccTxt(400, 264, 'needs 2 → 6 + 2 = 8', 12.5, fcC.ink),
        ccTxt(400, 286, 'the neon census (2,8)', 12.5, fcC.ink),
        ccArrow(532, 271, 566, 271),
        ccBox(570, 240, 170, 62, fcC.panel2, fcC.orange, 8),
        ccTxt(655, 264, 'share 2 with two H', 12.5, fcC.ink),
        ccTxt(655, 286, 'H₂O, two lone pairs left', 12.5, fcC.ink),
        ccTxt(380, 326, 'one machine, three outputs: transfer, single share, double share', 12.5, fcC.ink),
      ]) },
    { kind: 'para', text: 'READ ONE, the ionic preview: sodium meets chlorine. Sodium’s symbol carries one dot — census 1, with the census beneath its outer shell already complete at (2,8). Chlorine’s carries seven — census 7, one short of (2,8,8). The cheapest closure is a handoff: sodium gives its single to chlorine, and both atoms land on noble censuses simultaneously — sodium at neon’s (2,8) as Na⁺, chlorine at argon’s (2,8,8) as Cl⁻. Opposite charges now attract, and the ionic road begins; the full ledger of what that attraction pays — the lattice enthalpy, the −411 kJ/mol formation energy of NaCl — is the coming lesson’s arithmetic. For now, bookkeeping’s verdict is enough: the transfer closes both gaps at once, which is why it happens.' },
    { kind: 'para', text: 'READ TWO, the single share: two chlorine atoms meet. Both carry census 7, both one short — and there is no giver in sight, no atom with a spare electron to hand over. When givers are unavailable, takers pair with takers: each chlorine extends its single, the two singles pair up into one SHARED pair sitting between the letters, and each atom counts the shared pair as its own. Both censuses close at eight ($7 + 1$), the shared pair is the covalent bond, and Cl₂ is the molecule every structure lesson uses as its first example. Notice the bookkeeping symmetry the transfer read lacked: here NEITHER atom gives anything up permanently — each lends one electron to a pair both own.' },
    { kind: 'para', text: 'READ THREE, the double share: hydrogen meets oxygen. Oxygen’s symbol shows six dots — two singles, two pairs — census 6, a gap of two. Hydrogen shows one — census 1, one short of the helium pair. Oxygen needs two credits; each hydrogen can supply exactly one; so oxygen extends both of its singles, pairing one with each of two hydrogens. Two shared pairs form, and the count closes on both sides at once: oxygen reads $6 + 2 = 8$ (two bond pairs, two lone pairs), and each hydrogen reads its helium pair of 2. That molecule is water — the pinned H₂O census of 8 — and its two leftover pairs are not trivia: they are the crowded negative side of the molecule that later lessons use to explain water’s shape and its hydrogen-bonding habits. The exercise set rebuilds this read step by step with the full dot ladder.' },
    { kind: 'example', title: 'Three gap-reads on new pairs', steps: [
      'Magnesium meets oxygen. Mg carries two dots (census 2, complete shell beneath); O carries six (gap 2). Transfer: Mg hands both outer electrons over — Mg²⁺ at (2,8) beneath, O²⁻ at (2,8) complete. Both noble censuses close at once: the ionic road, MgO.',
      'Hydrogen meets chlorine. H census 1 (gap 1 to the helium pair); Cl census 7 (gap 1 to argon). Neither side is a cheap giver, so they share: one bond pair, H reads 2, Cl reads 8. That is HCl — and the pair sits slightly closer to chlorine than to hydrogen, an unequal sharing this chapter prices later.',
      'Carbon meets hydrogen. C carries four singles (census 4, gap 4); H carries one (gap 1). Carbon extends all four singles, pairing with four hydrogens: four shared pairs, C reads 8, each H reads 2. That is CH₄ — the pinned census of 8 — and four hands is why carbon builds four-link cages, the skeleton of all organic chemistry.',
    ], answer: 'MgO by double transfer; HCl by single share; CH₄ by four-way share — the gap machine names the road, and the octet rule closes every census.' },
    { kind: 'para', text: 'Sharpen the read with one distinction the machine cannot make alone. HCl and Cl₂ close the same censuses with the same single shared pair — H reads its helium pair in both, each Cl reads eight in both — yet the two molecules are not the same thing, because the census machine is silent on where the shared pair chooses to sit. The pinned electronegativity gaps say it: Cl₂’s gap is 0 (identical atoms, an even bet), while HCl’s is 0.9 (chlorine pulls the pair slightly toward itself). Same bookkeeping, different molecule — and that is exactly why the chapter continues: census closure is the first pass, and the lessons ahead price the lopsidedness, the shapes and the strengths that the dots alone do not carry.' },
    { kind: 'para', text: 'The drill generalizes, and that is the lesson’s real deliverable. Any main-group pair you can draw symbols for, the machine reads: symbols, gaps, closure. The rest of the chapter deepens each road — the ionic road’s lattices and enthalpies, the covalent road’s shapes and polarities — and every one of those lessons begins exactly here: write the symbols, count the gap, close the census. The octet rule is not the deepest statement of why atoms bond; it is the sharpest first pass, and a first pass you can now run in three lines is worth more, on every exam and every unfamiliar molecule, than a deep theory you cannot yet carry.' },

    { kind: 'quiz', items: [
      { q: 'Two layers explain why atoms bond. Which statement is the honest PAIRING of them?', options: ['Atoms bond to obey the octet rule, which is a law of physics about the number eight', 'The bonded arrangement with complete noble-gas censuses sits lower in energy, and the census bookkeeping is the shorthand that predicts it', 'Atoms bond because sharing electrons creates magnetism between the kernels', 'Atoms bond to use up spare protons that would otherwise attract each other'], answer: 1, explain: 'The energy layer is the cause — bond formation releases energy (the H₂ + Cl₂ ledger closes at −184 kJ per equation) — and the octet census is the reliable bookkeeping signpost of which arrangements pay out. The octet rule is not a physics law about eight; that is the misread section 2 warns about, and the other two options invent forces nobody measures.' },
      { q: 'Chlorine’s Lewis symbol shows seven dots. How many electrons must it take or share to reach the nearest noble census, and which census is that?', options: ['Three — to complete a census of ten', 'Seven — the dots themselves are the gap', 'One — reaching the argon census (2,8,8)', 'Zero — chlorine is already a noble gas'], answer: 2, explain: 'Chlorine’s outer census is 7, so the gap is $8 - 7 = 1$: one taken electron makes Cl⁻ at argon’s (2,8,8), or one shared pair closes the same census in Cl₂ or HCl. "Seven" confuses the dot count with the gap, "three" invents a census of ten, and "zero" is helium’s verdict, not chlorine’s.' },
      { q: 'How many electrons surround the central atom in SF₆, and what is the classification?', options: ['Twelve — an expanded octet, allowed because the third shell has room past eight', 'Eight — a normal octet, since sulfur shares only four pairs', 'Six — an incomplete octet, because fluorine hoards the electrons', 'Ten — an odd-electron census with one electron unpaired'], answer: 0, explain: 'Sulfur brings six outer electrons and shares one pair with each of six fluorines: $6 + 6 = 12$ around S, the expanded-octet signature. The third shell’s capacity (eighteen by the 2n² arithmetic) is what licenses the overflow on row 3 — row-2 oxygen has no such room. "Ten" also miscounts, and odd-electron radicals like NO are a different family entirely.' },
      { q: 'Why is BeCl₂ called an incomplete-octet exception?', options: ['Because the chlorine atoms run out of electrons to share', 'Because beryllium ends with twelve electrons around it', 'Because the molecule carries an odd total of valence electrons', 'Because beryllium stops at four electrons around it — its own pair plus one shared pair from each chlorine'], answer: 3, explain: 'Beryllium brings only two outer electrons, so BeCl₂ closes with a census of 4 around Be — two from its own pair plus two from the two shared pairs — far short of eight. That is the incomplete family, a row-2 shortfall; the odd-electron family (NO, NO₂, ClO₂) is about unpairable ODD counts, and nothing here is odd.' },
      { q: 'He₂ does not form. Which census statement is the correct reason?', options: ['Each helium atom is already complete at two — there is no vacancy to fill, so nothing drives the bond', 'Each helium atom wants eight electrons and cannot get them from another helium', 'Two complete atoms repel because their electron clouds are both negatively charged', 'A helium atom would need to give away both electrons, which costs more than any bond pays'], answer: 0, explain: 'Helium’s nearest noble census is itself: complete at the 1s pair. Bonding needs a gap between an atom’s census and a noble census, and helium’s gap is zero — no vacancy, no sharing, no payout, no molecule. "Helium wants eight" is the classic misread: the two-electron census is helium’s DESTINATION, not a shortfall, and H₂ works precisely because hydrogen is one short of that same pair.' },
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Water is H₂O. Build its Lewis dot structure from the Lewis symbols, and show by counting that oxygen reaches an octet while each hydrogen reaches the helium pair.', solution: [
          'Write the symbols first: O carries six dots (two singles, two pairs); each H carries one single.',
          'Count the census: $6 + 1 + 1 = 8$ electrons in play — even, so a fully paired arrangement is possible.',
          'O needs 2 to reach 8 and each H needs 1 to reach 2, so oxygen extends both of its singles, pairing one with each hydrogen.',
          'Check the finished structure: two bond pairs sit between O and the two H; O’s original two pairs remain as lone pairs. Oxygen counts $4 + 4 = 8$ (four shared electrons, four lone); each hydrogen counts the shared pair as 2 — the helium census.',
        ], answer: 'H₂O: two O–H bond pairs plus two lone pairs on oxygen — O reads 8, each H reads 2.', figures: [{ caption: 'The H₂O dot-construction ladder in three steps: count oxygen’s six, invite the two hydrogens carrying one each, then share — two bond pairs plus two lone pairs close oxygen’s census at eight and each hydrogen’s at two.', svg: fchemC(760, 300, 'Three-step ladder: oxygen with six dots, oxygen plus two hydrogen symbols, then the shared structure with two bond pairs and two lone pairs', [
              ccTxt(380, 34, 'building H₂O from Lewis symbols: count → invite → share', 14, fcC.tealInk),
              ccBox(18, 56, 224, 180, fcC.paper, fcC.sep, 8),
              ccTxt(130, 76, 'STEP 1 · count', 12.5, fcC.mid),
              ccTxt(130, 148, 'O', 18, fcC.ink, 'middle', '700'),
              ccDot(122, 110, fcC.teal), ccDot(138, 110, fcC.teal),
              ccDot(84, 144, fcC.teal), ccDot(84, 156, fcC.teal),
              ccDot(176, 148), ccDot(130, 182),
              ccTxt(130, 214, 'O brings 6 — two singles ready', 12, fcC.ink),
              ccArrow(244, 146, 266, 146),
              ccBox(268, 56, 224, 180, fcC.paper, fcC.sep, 8),
              ccTxt(380, 76, 'STEP 2 · invite', 12.5, fcC.mid),
              ccTxt(380, 148, 'O', 18, fcC.ink, 'middle', '700'),
              ccDot(372, 110, fcC.teal), ccDot(388, 110, fcC.teal),
              ccDot(334, 144, fcC.teal), ccDot(334, 156, fcC.teal),
              ccDot(426, 148), ccDot(380, 182),
              ccTxt(302, 110, 'H', 16, fcC.ink, 'middle', '700'), ccDot(302, 92),
              ccTxt(458, 110, 'H', 16, fcC.ink, 'middle', '700'), ccDot(458, 92),
              ccTxt(380, 214, 'each H is 1 short of helium', 12, fcC.ink),
              ccArrow(494, 146, 516, 146),
              ccBox(518, 56, 224, 180, fcC.paper, fcC.sep, 8),
              ccTxt(630, 76, 'STEP 3 · share', 12.5, fcC.mid),
              ccTxt(630, 148, 'O', 18, fcC.ink, 'middle', '700'),
              ccTxt(556, 104, 'H', 16, fcC.ink, 'middle', '700'),
              ccTxt(704, 104, 'H', 16, fcC.ink, 'middle', '700'),
              ccLine(612, 136, 570, 116), ccDot(599, 130, fcC.amber), ccDot(587, 124, fcC.amber),
              ccLine(648, 136, 690, 116), ccDot(661, 130, fcC.amber), ccDot(673, 124, fcC.amber),
              ccDot(588, 152, fcC.teal), ccDot(588, 164, fcC.teal),
              ccDot(622, 182, fcC.teal), ccDot(638, 182, fcC.teal),
              ccTxt(630, 214, 'O reads 8; each H reads 2', 12, fcC.ink),
              ccTxt(380, 272, 'each shared pair counts for both atoms — O reads 4 shared + 4 lone = 8, each H reads 2', 12.5, fcC.ink),
            ]) }] },
        { q: 'Write the Lewis symbols of Na, Mg, C and F, and state the valence census each symbol encodes.', solution: [
          'Na: one outer electron above the complete (2,8) — one single dot; valence census 1, a giver.',
          'Mg: two outer electrons above (2,8) — two singles drawn apart by convention; census 2, also a giver.',
          'C: four outer electrons, no pairs yet — four singles, one per side; census 4, the sharer with four hands.',
          'F: seven outer electrons — one single plus three pairs; census 7, one short of full, a taker. The dot count IS the strategy: few dots give, many dots take, four dots share.',
        ], answer: 'Na 1, Mg 2, C 4, F 7 — few dots give, many dots take, four dots share.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Show the electron transfer when sodium meets chlorine: write both Lewis symbols, the transfer, and the noble census each ion lands on.', solution: [
          'Symbols: Na carries one single dot (census 1 above a complete (2,8)); Cl carries seven dots (census 7, one short of (2,8,8)).',
          'The cheapest closure is a handoff: Na gives its single to Cl — Na now reads (2,8) complete below an empty outer shell, and Cl now reads $7 + 1 = 8$.',
          'Name the ions: Na⁺ (neon’s census beneath) and Cl⁻ (argon’s census complete). Both gaps closed by one transfer.',
          'Opposite charges then hold the pair together in the lattice — the ionic road, whose full ledger the next lesson prices. Check: electrons are conserved — one dot moved, none vanished.',
        ], answer: 'Na gives 1 → Na⁺ at (2,8); Cl takes 1 → Cl⁻ at (2,8,8); the transfer closes both noble censuses at once.' },
        { q: 'BF₃ is a real, stable molecule that breaks the octet rule. Count the electrons around boron, and explain which exception family it belongs to and why.', solution: [
          'Boron brings three outer electrons — three singles, one per side (its pinned valence count).',
          'Three fluorines each carry seven dots (one single, three pairs) and extend their singles to pair with boron.',
          'Three shared pairs form: around B the count is six — three shared pairs carrying three electrons from boron and three from the fluorines — two short of an octet.',
          'Classification: an INCOMPLETE octet, a row-2 shortfall — boron’s thin census cannot pay for more bonding. The molecule exists anyway, which shows the rule is a strong tendency, not a prison; the deeper books explain why the shortfall is tolerated.',
        ], answer: '6 electrons around B (three shared pairs) — an incomplete octet, caused by boron’s valence census of 3.' },
      ] },
      { level: 'L5', questions: [
        { q: 'NO (nitric oxide) exists and is reactive. Run the full census: total valence electrons, why no dot arrangement can close both octets, and what such species are called. Where do NO₂ and ClO₂ sit on the same list?', solution: [
          'Count the census: N brings 5, O brings 6, so NO carries $5 + 6 = 11$ valence electrons.',
          'Ask the pairing question: 11 is ODD, so an all-pairs arrangement is arithmetically impossible — pairs consume electrons two at a time, and eleven cannot divide into pairs.',
          'The best structures leave one electron unpaired somewhere in the molecule; that dangling hand grabs partners eagerly, which is why NO is so reactive.',
          'Name the family: odd-electron species, or radicals. The pinned list also carries NO₂ ($5 + 12 = 17$) and ClO₂ ($7 + 12 = 19$) — the same odd-count logic at 17 and 19.',
        ], answer: 'NO: 11 valence electrons, odd and unpairable — one electron stays unpaired, so NO is a radical; NO₂ (17) and ClO₂ (19) sit on the same list.', figures: [{ caption: 'The NO census strip: nitrogen brings five, oxygen brings six, and eleven is odd — no arrangement of pairs can close both octets, so one electron stays unpaired and NO is a radical.', svg: fchemC(760, 250, 'Census strip: N brings 5 plus O brings 6 equals 11 total, one electron unpaired, NO is a radical', [
              ccTxt(380, 34, 'the NO census: five plus six is eleven — an odd number', 14, fcC.tealInk),
              ccBox(30, 58, 170, 110, fcC.paper, fcC.sep, 8),
              ccTxt(115, 108, 'N', 18, fcC.ink, 'middle', '700'),
              ccTxt(115, 140, 'brings 5 outer electrons', 12, fcC.mid),
              ccTxt(218, 118, '+', 16, fcC.ink, 'middle', '700'),
              ccBox(246, 58, 170, 110, fcC.paper, fcC.sep, 8),
              ccTxt(331, 108, 'O', 18, fcC.ink, 'middle', '700'),
              ccTxt(331, 140, 'brings 6 outer electrons', 12, fcC.mid),
              ccArrow(424, 113, 462, 113),
              ccCircle(510, 113, 24, fcC.panel, fcC.amber, 2),
              ccTxt(510, 119, '11', 18, fcC.ink, 'middle', '700'),
              ccTxt(510, 152, 'total', 12, fcC.mid),
              ccArrow(544, 113, 582, 113),
              ccBox(590, 58, 150, 110, fcC.panel2, fcC.orange, 8),
              ccTxt(665, 88, 'one electron stays', 12.5, fcC.ink),
              ccTxt(665, 112, 'unpaired → a radical', 12.5, fcC.ink),
              ccTxt(665, 140, 'why NO reacts', 12, fcC.tealInk),
              ccTxt(380, 222, 'an even census pairs completely; eleven cannot — the odd electron makes NO restless', 12.5, fcC.ink),
            ]) }] },
        { q: 'Contrast H₂ and He₂ in the octet bookkeeping: why does one form and the other never does? State what the deeper molecular-orbital treatment later re-derives.', solution: [
          'H carries census 1: one short of the helium pair — a real vacancy. Two H atoms pool their singles into one shared pair, and each then counts 2, the noble census: the drive exists and pays out (the pinned H–H bond energy is 436 kJ/mol).',
          'He carries census 2: ALREADY the noble census — no vacancy below, no surplus above. A second He offers nothing the first can accept, and vice versa.',
          'The drive is therefore zero: no gap to close means no energy payout means no molecule. He₂ is unmotivated, not merely unstable.',
          'Deeper bookkeeping: molecular-orbital theory re-derives the same verdict by counting molecule-wide orbitals — He₂ balances to zero bond order while H₂ tips to one. Same conclusion, exact mechanism.',
        ], answer: 'H₂: vacancy + shared pair + payout — it forms; He₂: census complete at 2, zero gap, zero drive — it never forms.' },
      ] },
    ] },
  ],
}
