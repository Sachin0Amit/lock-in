import type { Lesson } from '../../../src/data/library/types'

// Seat 5.R · 'Unit 5 Completion Review' · helper family H (fcH / fcH2 / fchemH / ch*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fcH = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fcH2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fchemH = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const chTxt = (x: number, y: number, s: string, size = 13, color = fcH.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fcH2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const chLine = (x1: number, y1: number, x2: number, y2: number, color = fcH.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const chBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const chCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const chArrow = (x1: number, y1: number, x2: number, y2: number, color = fcH.ink, w = 1.8): string =>
  chLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const chDot = (cx: number, cy: number, fill = fcH.orange): string => chCircle(cx, cy, 4.5, fill)

/* Figure A geometry: five stations on a looped route. */
const stX = (i: number): number => [130, 380, 630, 380, 130][i]
const stY = (i: number): number => [110, 110, 110, 250, 250][i]

/* Figure B geometry: four dress cards on one strip. */
const cardX = (i: number): number => 40 + i * 180

export const lessonFchem5R: Lesson = {
  id: 'fchem-unit-5-review',
  number: '5.R',
  title: 'Unit 5 Completion Review',
  concepts: ['octet census re-derivation', 'Born-Haber audit re-run', 'Lewis build rehearsal', 'formal-charge re-derivation', 'sea-density verdict', 'hydrogen-bond census', 'bond-type synthesis', 'school-depth limits'],
  objectives: [
    'Re-derive, never re-state: run the gap-to-noble census machine on fresh elements (Na, S, Al), each with its Lewis symbol drawn and its route named',
    'Re-run the Born-Haber audit with the pinned five-bar ladder (108.4 / 496 / 121 / −348.6 / −788.0 → −411.2) and re-read the property ladder (NaCl 1074 K against Cl₂\u2019s 172) and the Fajans ordering (Li⁺ 60 < Na⁺ 95 < K⁺ 133 pm; LiCl 878 < NaCl 1074 K)',
    'Re-build water stepwise from its 8-electron census, re-read the order/length ladder (N₂ 109.8 < O₂ 121 < F₂ 143 pm), re-run the bond-energy arithmetic (−184 per equation, −92 per mol) and re-derive O₃\u2019s formal charges (+1 / 0 / −1, sum 0)',
    'Re-read the metallic strength ladder (Na 371 < Cu 1356 < W 3683 K) as sea density, and re-check the malleable-versus-brittle split against 5.2\u2019s like-charge crack',
    'Re-read both glue ladders (373/271/232/213 and 293/237/207/188), recompute the +105 K HF gap, re-count ice\u2019s 4-bond census (2+2) and classify bridges intra versus inter',
  ],
  prerequisites: ['fchem-octet-rule', 'fchem-ionic-dress', 'fchem-covalent-ledger', 'fchem-metallic-sea', 'fchem-hydrogen-glue'],
  sources: ['ncert-class11-chem-bonding', 'jdlee-concise-inorganic'],
  blocks: [

    /* -------------------------------------------------------------- */
    /* Opening · the reviewer\u2019s bench                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Reviewer\u2019s Bench' },
    { kind: 'image', src: '/figures/foundation-chemistry/fchem-5R-specimens.webp', alt: 'A reviewer\u2019s bench of bonding specimens arranged together — cubic halite crystals, a coil of copper wire, a chunk of sulphur and a small ice-like crystal — one object per bond type the unit covered', caption: 'The bench: one specimen per register the unit dressed — halite for the ionic lattice, copper for the sea, sulfur for the covalent pairs, ice for the glue. Every station of this review walks one of them.' },
    { kind: 'para', text: 'The bench above sets the review\u2019s rules: five specimens, five stations, and at every station the register is RE-DERIVED from the pinned numbers — never re-stated as a slogan. The unit\u2019s promise was machine-readable chemistry: count a census, close a gap, price a network, and the property falls out. A review that only repeats adjectives proves nothing; a review that re-runs the machines on the same pinned arithmetic proves the reader owns them. So each station below re-derives one register\u2019s spine results, the tables collect what each register honestly carries at school depth, and the closing unit map folds the three dresses plus the glue into one comparison — with every depth-limit marked, because knowing where a model STOPS is as examinable as knowing where it runs.' },
    { kind: 'callout', tone: 'insight', title: 'How to use this review', text: 'Attempt each station\u2019s re-derivation BEFORE reading its worked walk — cover the solution column, run the numbers, then check. The five stations follow the chapter\u2019s order (octet, ionic, covalent, metallic, glue), and every number in them is the same pinned arithmetic the lessons used: if your re-derivation lands elsewhere, the error is in your run, not in the register. Finish at the unit map and the exam register; they are the compression the exam actually asks for.' },

    /* -------------------------------------------------------------- */
    /* Station One · the Octet Register                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Station One: the Octet Register' },
    { kind: 'para', text: 'The machine, restated once and then run three times: count the outer census, find the gap to the nearest noble census, close the gap by give, take or share. FRESH RUN A — Na: (2,8,1), outer census 1; the nearest noble closure is EMPTYING down to the (2,8) beneath — one electron given, sodium reads neon underneath, so Na is a GIVER with a Lewis symbol of one single dot. FRESH RUN B — S: (2,8,6), outer census 6, gap 2 to the full eight; sulfur closes by TAKING or SHARING two — two hands extended, Lewis symbol two singles plus two pairs. FRESH RUN C — Al: (2,8,3), outer census 3; the cheap closure is GIVING all three (emptying down), which is why aluminium forms Al³⁺ and why its chloride is AlCl₃ — three chlorines each taking one. Three elements, three verdicts, one machine: the same arithmetic that built the chapter\u2019s first lesson, re-run cold.' },
    { kind: 'table', head: ['Fresh run', 'Census', 'Gap', 'Route', 'Lands on'], rows: [
      ['Na (2,8,1)', 'outer 1', 'give 1', 'transfer — emptying down', 'neon\u2019s (2,8) beneath'],
      ['S (2,8,6)', 'outer 6', 'take/share 2', 'two hands extended', 'argon\u2019s (2,8,8) when filled'],
      ['Al (2,8,3)', 'outer 3', 'give 3', 'transfer ×3', 'neon\u2019s (2,8) beneath'],
    ] },
    { kind: 'para', text: 'The exception census re-runs in one breath, because it is the register\u2019s honest edge: BeCl₂ leaves beryllium with FOUR electrons around it (two shared pairs, an incomplete octet — row 2\u2019s thin census cannot pay for more); BF₃ leaves boron with SIX (three pairs, incomplete again); PCl₅ puts TEN around phosphorus and SF₆ TWELVE (expanded octets — row 3\u2019s outer shell simply holds more); and the odd-electron radicals NO (11), NO₂ (17) and ClO₂ (19) carry one unpaired electron each because odd censuses cannot pair completely. Six species, three failure families, one lesson: the octet rule is a census RULE with census EDGES, and the examiner\u2019s exception question is always asking whether you kept the edges marked.' },
    { kind: 'callout', tone: 'exam', title: 'Station One\u2019s exam register', text: 'Two shapes cover the station. (1) THE PREDICTION: given a fresh element\u2019s position, state the gap and the route (Na gives 1; S takes 2; Al gives 3) — the Lewis symbol\u2019s dot count IS the answer\u2019s spine. (2) THE EXCEPTION CLASSIFICATION: given BeCl₂ / BF₃ / PCl₅ / SF₆ / NO, name the family (incomplete 4, incomplete 6, expanded 10, expanded 12, odd-electron 11/17/19) and the reason each lands there (row-2 shortfall, row-3 room, odd count). Practise the censuses as a six-item chant; they are the unit\u2019s most-quoted list.' },

    /* -------------------------------------------------------------- */
    /* Station Two · the Ionic Register                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Station Two: the Ionic Register' },
    { kind: 'para', text: 'The Born-Haber audit re-runs line by line: sublimation +108.4 (vaporise the sodium), ionisation +496 (strip the outer electron), half-dissociation +121 (split half a mole of Cl₂ — the bond energy 242 per mole, half a mole\u2019s worth), electron affinity −348.6 (chlorine takes the electron), lattice formation −788.0 (the network condenses). Sum: $108.4 + 496 + 121 - 348.6 - 788.0 = -411.2$ kJ/mol against the measured −411 — the staircase closes because Hess\u2019s law says it must. The re-derivation\u2019s discipline is the SIGNS: two stairs charge you (making gaseous ions costs), two pay you (taking the electron, building the lattice), and the lattice stair pays by far the most — 788 against the +725.4 the ion-making charged, leaving 411.2 over. Any audit question is this sum wearing different clothes.' },
    { kind: 'para', text: 'The property ladder re-read: NaCl melts at 1074 K, molecular Cl₂ at 172 K — the 902 K gap is the network-versus-nudge divide, tearing the six-around-six lattice versus nudging whole molecules past each other. The fingerprints re-check: solid NaCl conducts NOT (ions locked), molten conducts (ions freed), solution conducts (ions ferried); the sharp blow cleaves (like charges align along the slip plane). And the Fajans ordering re-runs: Li⁺ 60 < Na⁺ 95 < K⁺ 133 pm — the smallest cation polarises hardest, so covalent character runs LiCl > NaCl > KCl while melting point runs LiCl 878 < NaCl 1074 < — the same fold read from both ends. Five pinned facts, one station, all of them the RUN not the slogan.' },
    { kind: 'callout', tone: 'warn', title: 'Station Two\u2019s two classic misreads, re-collected', text: 'MISREAD ONE: "a NaCl molecule." No — an infinite lattice, formula as 1:1 census ratio, each ion six-coordinate. MISREAD TWO: "lattice enthalpy is one bond." No — the summed release of a mole of network, 788 kJ/mol, which is why it dwarfs every single-pair number. Both die the same way: the lattice, not the pair, is the product; price the network, never the pair.' },

    /* -------------------------------------------------------------- */
    /* Station Three · the Covalent Register                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Station Three: the Covalent Register' },
    { kind: 'para', text: 'A fresh Lewis build, stepwise, on water — the census first: H brings 1 each (2 total), O brings 6, so H₂O carries 8 valence electrons. Build: O takes the centre; the two H\u2019s bond to it with one pair each (2 pairs, 4 electrons spent); the remaining 4 electrons land as TWO lone pairs on O; every atom closes its noble census — O reads 4 shared + 4 lone = 8, each H reads 2. The build explains the shape for free: two lone pairs push the two bond pairs down, the bent 104.5°-class geometry the VSEPR work taught. Then the ladders re-read: bond order runs N₂ (3) < O₂ (2) < F₂ (1) DOWN while length runs 109.8 < 121 < 143 pm UP — more shared pairs pull the nuclei closer; H–H 74 and H–Cl 127 pm sit the same way (more order, shorter bond).' },
    { kind: 'para', text: 'The enthalpy arithmetic re-runs: break H–H (436) and Cl–Cl (242), form two H–Cl (2 × 431): $436 + 242 - 2 \\times 431 = -184$ kJ for the equation as written — 92 per mole of HCl. Signs discipline: bonds BROKEN charge the ledger, bonds FORMED pay it, and the payout proves the products sit lower. The formal charges re-derive on ozone: central O carries 6 − 2 − 3 = +1 (six valence, two non-bonding, three from the half-shared bonds), the double-bond terminal 6 − 4 − 2 = 0, the single-bond terminal 6 − 6 − 1 = −1; the sum closes at zero, as it must for a neutral molecule. And the resonance re-read: the two bonding patterns draw equally valid structures, the REAL ozone a blend of both — the formal-charge ladder tells you which pattern carries the burden where.' },
    { kind: 'table', head: ['Re-derivation', 'Machine', 'Pinned result'], rows: [
      ['H₂O census build', '8 electrons → 2 bond pairs + 2 lone pairs', 'bent geometry; every census closed'],
      ['Order/length ladder', 'N₂ 3 / O₂ 2 / F₂ 1 against 109.8 / 121 / 143 pm', 'more order → shorter bond'],
      ['Bond-energy ledger', '436 + 242 − 2 × 431', '−184 per equation, −92 per mol HCl'],
      ['O₃ formal charges', 'central 6−2−3, double 6−4−2, single 6−6−1', '+1 / 0 / −1, sum 0'],
    ] },
    { kind: 'callout', tone: 'exam', title: 'Station Three\u2019s exam register', text: 'The station\u2019s four questions are the unit\u2019s four machines: BUILD a Lewis structure from the valence census (spend pairs on bonds first, park the rest as lone pairs, check every noble census); READ the order/length ladder; RUN the bond-energy ledger with signs discipline; DERIVE formal charges with the 6−X−Y formula and close the sum at zero. Each is arithmetic on pinned numbers — no slogans required, no partial marks for hand-waving.' },

    /* -------------------------------------------------------------- */
    /* Station Four · the Metallic Register                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Station Four: the Metallic Register' },
    { kind: 'para', text: 'The strength ladder re-reads as sea density: Na melts at 371 K (one sea electron per atom, big loose cores), Cu at 1356 K (a richer sea, tighter packing), W at 3683 K (the school summit) — strictly rising, and the re-derivation names BOTH terms: more delocalised electrons per core and shorter core-to-sea distances. The sea-density verdict re-runs on the fresh pair Mg versus Na: Mg donates TWO sea electrons to a doubly charged, smaller core — both attraction terms rise together — so magnesium out-hardens sodium, which the register confirms (sodium cuts with a knife; magnesium builds). The honest edge re-marks: when the two terms DISAGREE, the first-pass model declines to rank — direction instruments, not conversion tables.' },
    { kind: 'para', text: 'The malleable-versus-brittle split re-checks against Station Two\u2019s crack: the metal\u2019s rows glide through the sea and the core-to-sea attraction never switches off mid-slide (DENT), while the ionic lattice\u2019s rows slide into like-charge alignment and the plane blows apart (CLEAVE). Same blow, opposite verdicts, both diagnostic — and the alloy register re-quotes: guests on lattice sites (brass\u2019s zinc, substitutional) or in the gaps (steel\u2019s carbon, interstitial) bump the glide track, so hardness rises as ductility falls. The station\u2019s compression: one sea, every metallic property in one move, and the crack left to the ionic neighbours as the contrast that proves the model.' },
    { kind: 'figure', caption: 'The five-station route: octet census → ionic audit → covalent build → metallic sea → glue census, each station re-deriving its register\u2019s spine results from the same pinned arithmetic. The bench specimens ride the stations: halite (2), sulfur (3), copper (4), ice (5).', svg: fchemH(760, 330, 'Five station route map: octet, ionic, covalent, metallic and glue stations connected by a path, each with a numbered badge and its specimen named', [
        chTxt(380, 26, 'the five-station route: every register re-derived, never re-stated', 14, fcH.tealInk),
        chLine(190, 110, 320, 110, fcH.mid, 2.2),
        chLine(440, 110, 570, 110, fcH.mid, 2.2),
        chLine(630, 132, 630, 210, fcH.mid, 2.2),
        chLine(630, 210, 470, 250, fcH.mid, 2.2),
        chLine(290, 250, 220, 250, fcH.mid, 2.2),
        chCircle(stX(0), stY(0), 24, fcH.panel, fcH.orange, 2.2),
        chTxt(stX(0), stY(0) + 6, '1', 15, fcH.ink, 'middle', '700'),
        chTxt(stX(0), stY(0) + 44, 'the octet census', 12.5, fcH.ink),
        chTxt(stX(0), stY(0) + 62, 'sulfur\u2019s gap of two', 12, fcH.mid),
        chCircle(stX(1), stY(1), 24, fcH.panel, fcH.teal, 2.2),
        chTxt(stX(1), stY(1) + 6, '2', 15, fcH.ink, 'middle', '700'),
        chTxt(stX(1), stY(1) + 44, 'the ionic audit', 12.5, fcH.ink),
        chTxt(stX(1), stY(1) + 62, 'halite and the −411.2 close', 12, fcH.mid),
        chCircle(stX(2), stY(2), 24, fcH.panel, fcH.green, 2.2),
        chTxt(stX(2), stY(2) + 6, '3', 15, fcH.ink, 'middle', '700'),
        chTxt(stX(2), stY(2) + 44, 'the covalent build', 12.5, fcH.ink),
        chTxt(stX(2), stY(2) + 62, 'water\u2019s 8-electron census', 12, fcH.mid),
        chCircle(stX(3), stY(3), 24, fcH.panel, fcH.amber, 2.2),
        chTxt(stX(3), stY(3) + 6, '4', 15, fcH.ink, 'middle', '700'),
        chTxt(stX(3), stY(3) + 40, 'the metallic sea', 12.5, fcH.ink),
        chTxt(stX(3), stY(3) + 58, 'copper\u2019s glide and W\u2019s 3683', 12, fcH.mid),
        chCircle(stX(4), stY(4), 24, fcH.panel, fcH.red, 2.2),
        chTxt(stX(4), stY(4) + 6, '5', 15, fcH.ink, 'middle', '700'),
        chTxt(stX(4), stY(4) + 40, 'the glue census', 12.5, fcH.ink),
        chTxt(stX(4), stY(4) + 58, 'ice\u2019s 2+2 and the +105 K gap', 12, fcH.mid),
        chTxt(380, 44, 'attempt each re-derivation before reading its walk — the machines, not the slogans', 12.5, fcH.ink),
      ]) },

    /* -------------------------------------------------------------- */
    /* Station Five · the Glue Register                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Station Five: the Glue Register' },
    { kind: 'para', text: 'The two ladders re-read: group 16 runs H₂O 373 > H₂Te 271 > H₂Se 232 > H₂S 213 K — the LIGHTEST hydride boils highest, 160 K above the next sibling; group 17 runs HF 293 > HI 237 > HBr 207 > HCl 188, and the gap arithmetic re-runs: $293 - 188 = +105$ K, the exam\u2019s quoted family gap, fluorine\u2019s ΔEN 1.9 earning it. The group-15 taster re-quotes: NH₃ 240 > PH₃ 186. The qualification re-checks: donors O-H/N-H/F-H, acceptors lone pairs on O/N/F — small AND electronegative, which is why HCl (big diffuse Cl lone pairs) stays on the plain trend. The mechanism re-runs in one sentence: the H already dressed to an electronegative partner leaves a bare positive tip, and a neighbour\u2019s lone pair embraces it — 10-40 kJ/mol against the covalent O-H\u2019s 463, weak per bridge, mighty in crowds.' },
    { kind: 'para', text: 'Ice\u2019s census re-counts: every water holds FOUR bridges — 2 donated from its own H atoms, 2 accepted on its lone pairs — the open tetrahedral lattice, density 0.93 against water\u2019s 1.00, lakes freezing from the top. The bridge classifier re-runs: find the particle boundary first — same molecule (o-nitrophenol\u2019s inward chelation ring) is INTRAmolecular, grip folded, volatility up, steam-distillable; different molecules (water\u2019s dimer, ice, DNA\u2019s pairs, p-nitrophenol\u2019s outward reach) is INTERmolecular, grip collective, cohesion up. And the misread re-kills: the glue NEVER breaks the covalent O-H — boiling water breaks bridges only, 463 kJ/mol\u2019s worth of covalent line untouched. Five re-derivations, one station, and the unit\u2019s last machine hums.' },
    { kind: 'callout', tone: 'historical', title: 'One line for the bench', text: 'Every number on this bench was fought over before it was pinned — the ionic lattice\u2019s audit (Born and Haber, 1919), the sea (Drude, 1900), the glue (contested into the 1930s) — and the unit\u2019s models survived because they explained REGISTERS, not anecdotes; the review\u2019s discipline of re-derivation is the same discipline that pinned them.' },

    /* -------------------------------------------------------------- */
    /* The Unit Map                                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Misreads the Unit Killed' },
    { kind: 'para', text: 'A review earns its place by killing misreads, and this unit killed three that ride through a whole chemistry course if left alive. Misread one: the NaCl MOLECULE \u2014 the unit\u2019s first station showed the formula unit is a census line, not an object; the lattice is the product and the cube is its receipt, and no single pair owns 788 kJ/mol. Misread two: the sea as a bag of loose atoms \u2014 the metallic glue is the POOL, and the pool belongs to no core; that is why it conducts, glides, and alloys. Misread three: the glue that breaks bonds \u2014 10 to 40 kJ/mol against the covalent O\u2013H 463 means hydrogen bonds reshape crowds, never snap the covalent ledger. Name each misread, name its correction, and the unit\u2019s five dresses stay honest.' },
    { kind: 'para', text: 'The unit also carried its honesty labels well, and a reviewer should count them the way the censuses were counted. The crude lattice model predicted 5.4 and the world said 4.8 \u2014 direction kept, number labelled. The no-glue model seat for water sat near 200 K and the real register reads 373 \u2014 the anomaly is the glue\u2019s invoice, not a data error. The octet rule itself was never sold as a law: BeCl\u2082 at 4, BF\u2083 at 6, PCl\u2085 at 10, SF\u2086 at 12, and the odd-electron crowd NO 11, NO\u2082 17, ClO\u2082 19 keep it a RULE with a fixed exception census. A student who can recite the labels has learned the chapter\u2019s deepest habit \u2014 models are hired for their direction and fired for their dishonesty.' },
    { kind: 'callout', tone: 'exam', title: 'The four shapes the exam wears', text: 'The unit\u2019s exam-visible shapes repeat four ways. Shape one: predict the tighter lattice from r\u2080 and the charge product (NaCl 276 pm / 788 kJ/mol against KCl 314 / 715; MgO\u2019s product of four). Shape two: place the hydride ladder\u2019s anomaly and price it (water 373 over H\u2082Te 271; the HF gap of 105 K; ammonia\u2019s 240 over 186). Shape three: classify a bond from the dEN register (0.9 covalent-leaning polar, 2.1 ionic dress, 1.4 and 1.9 the glue\u2019s polarity pulls). Shape four: read a property ladder and name the dress it proves (mp 1074 against 172; the metallic 371 < 1356 < 3683 climb). Four shapes, one machine \u2014 every question is the machine wearing a different coat.' },
    { kind: 'para', text: 'The reviewer\u2019s bench photograph earns its final read now that every station has walked: one specimen per register, arranged in the order the unit taught them. The halite cube is the ionic dress \u2014 the lattice you can hold; the copper coil is the sea \u2014 drawn through dies because the glue survives the glide; the sulfur chunk is the covalent ledger\u2019s crowd \u2014 S\u2088 rings holding a molecular solid that melts soft; the ice cube is the glue \u2014 four bridges per molecule, floating at 0.93. The bench is the unit\u2019s map in objects, and any one of them can open any one of the five stations when the revision clock is short.' },
    { kind: 'para', text: 'The machine, finally, is yours to re-run on any species the next chapter or the exam hall offers. Four questions, always in order: what is the outer census of each atom; how far is each from its nearest noble census; which dress closes the gap most cheaply \u2014 transfer, share, pool, or none of the three; and what does the property ladder say when the prediction is audited. Run it on NaCl and you get the lattice; on H\u2082O you get the glue and its anomaly; on Cu you get the sea; on He you get the empty drive that keeps He\u2082 from ever forming. The unit taught five lessons; the machine is the sixth, and it travels.' },
    { kind: 'para', text: 'Where the unit hands its load forward: chapter 6 pours acids, bases and salts into the liquid this unit finally explained, and the ionic dress meets water\u2019s payment plan there; chapter 8 builds solutions on the same lattice-and-glue ground; the covalent ledger waits for carbon\u2019s chapter to grow into its giant networks. Nothing this unit taught ends here \u2014 the dresses are the working wardrobe of every chapter ahead, and the bench stays set.' },
    { kind: 'heading', text: 'The Unit Map' },
    { kind: 'figure', caption: 'The unit map on one strip: four cards — ionic, covalent, metallic, the glue — each with who holds the electrons, its typical melting register, and the school-depth limit it honestly carries.', svg: fchemH(760, 330, 'Unit map strip: four dress cards comparing electron holding, melting register and depth limit for ionic, covalent, metallic and hydrogen glue bonding', [
        chTxt(380, 26, 'the unit map: three dresses + the glue, one strip', 14, fcH.tealInk),
        chBox(cardX(0), 50, 165, 220, fcH.paper, fcH.orange, 10),
        chTxt(cardX(0) + 82, 76, 'IONIC', 13.5, fcH.orange, 'middle', '700'),
        chTxt(cardX(0) + 82, 102, 'transfer: ions own', 12, fcH.ink),
        chTxt(cardX(0) + 82, 122, 'the electrons', 12, fcH.ink),
        chTxt(cardX(0) + 82, 150, 'mp: network register', 12, fcH.mid),
        chTxt(cardX(0) + 82, 170, 'NaCl 1074 K', 12.5, fcH.ink, 'middle', '700'),
        chTxt(cardX(0) + 82, 200, 'limit: the crude model', 12, fcH.red),
        chTxt(cardX(0) + 82, 218, 'overshoots (MgO 5.4x vs 4.8x)', 12, fcH.red),
        chBox(cardX(1), 50, 165, 220, fcH.paper, fcH.green, 10),
        chTxt(cardX(1) + 82, 76, 'COVALENT', 13.5, fcH.green, 'middle', '700'),
        chTxt(cardX(1) + 82, 102, 'sharing: pairs owned', 12, fcH.ink),
        chTxt(cardX(1) + 82, 122, 'by the two atoms', 12, fcH.ink),
        chTxt(cardX(1) + 82, 150, 'mp: molecular floor', 12, fcH.mid),
        chTxt(cardX(1) + 82, 170, 'H₂O 373 (glue-lifted)', 12.5, fcH.ink, 'middle', '700'),
        chTxt(cardX(1) + 82, 200, 'limit: no shapes,', 12, fcH.red),
        chTxt(cardX(1) + 82, 218, 'no polarities at this depth', 12, fcH.red),
        chBox(cardX(2), 50, 165, 220, fcH.paper, fcH.amber, 10),
        chTxt(cardX(2) + 82, 76, 'METALLIC', 13.5, fcH.amber, 'middle', '700'),
        chTxt(cardX(2) + 82, 102, 'the sea: owned by', 12, fcH.ink),
        chTxt(cardX(2) + 82, 122, 'the whole crystal', 12, fcH.ink),
        chTxt(cardX(2) + 82, 150, 'mp: sea-density ladder', 12, fcH.mid),
        chTxt(cardX(2) + 82, 170, '371 → 1356 → 3683 K', 12.5, fcH.ink, 'middle', '700'),
        chTxt(cardX(2) + 82, 200, 'limit: no band theory —', 12, fcH.red),
        chTxt(cardX(2) + 82, 218, 'why Cu conducts, S does not', 12, fcH.red),
        chBox(cardX(3), 50, 165, 220, fcH.paper, fcH.teal, 10),
        chTxt(cardX(3) + 82, 76, 'THE GLUE', 13.5, fcH.teal, 'middle', '700'),
        chTxt(cardX(3) + 82, 102, 'bridges: no owner,', 12, fcH.ink),
        chTxt(cardX(3) + 82, 122, 'between molecules', 12, fcH.ink),
        chTxt(cardX(3) + 82, 150, 'lift: 10-40 kJ/mol', 12, fcH.mid),
        chTxt(cardX(3) + 82, 170, '+105 K on HF', 12.5, fcH.ink, 'middle', '700'),
        chTxt(cardX(3) + 82, 200, 'limit: one sanctioned', 12, fcH.red),
        chTxt(cardX(3) + 82, 218, 'exception (o-nitrophenol)', 12, fcH.red),
        chTxt(380, 300, 'read the strip column by column: who holds, what melts, where the model stops', 12.5, fcH.ink),
      ]) },
    { kind: 'para', text: 'Read the map\u2019s rows and the unit compresses to one sentence per row. WHO HOLDS: ionic electrons change owners outright, covalent pairs are owned by two atoms, the metallic sea belongs to everyone, and the glue\u2019s bridges belong to nobody — four holdings, one census language. WHAT MELTS: the ionic network and the metallic sea sit in the high network register (1074 K; 371-3683 K by sea density), molecules melt at the floor (172-353 K) unless glue-lifted (water\u2019s 373), and the glue\u2019s own price is the 10-40 bridge. WHERE THE MODEL STOPS: each card\u2019s red line is the honest edge — the crude lattice model overshoots MgO, the covalent register defers shapes and polarities, the sea defers band theory, and the glue carries exactly one intramolecular exception. The exam asks the map\u2019s rows more often than any single lesson.' },
    { kind: 'table', head: ['The register', 'Its spine numbers', 'The exam\u2019s favourite question', 'The deeper book that reopens it'], rows: [
      ['octet census', 'gaps to noble; exceptions 4/6/10/12; odd 11/17/19', 'predict the formula; classify the exception', 'quantum-chemistry shell bookkeeping'],
      ['ionic lattice', '−411.2 audit; 788 vs 715 vs 3795; 1074 vs 172 K', 'find the missing stair; the like-charge crack', 'physical-chemistry thermodynamic cycle'],
      ['covalent ledger', '−184/−92; 109.8<121<143 pm; O₃ +1/0/−1', 'build the Lewis structure; run the ledger', 'organic + physical re-derivations'],
      ['metallic sea', '371<1356<3683 K; 2.1×10⁷ S/m; alloys', 'the slide-versus-crack verdict', 'physical-chemistry band theory'],
      ['the glue', '373/271/232/213; 293/237/207/188; +105 K; 2+2; 0.93', 'the anomaly read; intra versus inter', 'biochemistry\u2019s folded world'],
    ] },
    { kind: 'para', text: 'The unit\u2019s promise versus the deeper books, stated once and honestly: this chapter promised the FIRST PASS — census machines that predict formulas, ladders that rank strengths, fingerprints that classify solids — and it delivered exactly that, with every number pinned and every edge marked. What it explicitly did NOT deliver: why eight works (the shell arithmetic\u2019s quantum spine), the shapes-and-polarities of the covalent world, band theory\u2019s conductor census, the thermodynamic cycle\u2019s exact algebra, the glue\u2019s role in the molecules of life. Those are the physical, organic, inorganic and biochemistry books\u2019 to reopen — the hand-offs are printed in the table above, and the honest first pass is what makes the deeper passes learnable.' },
    { kind: 'callout', tone: 'exam', title: 'The unit-final register: what the paper will ask', text: 'Five questions own the unit\u2019s exam face, and this review has re-run all five: (1) PREDICT from a census (Na gives 1, S takes 2, Al gives 3 — formula out). (2) AUDIT the lattice (the five-stair sum to −411.2, signs disciplined). (3) BUILD and PRICE covalently (Lewis build from the census; −184/−92 ledger; formal charges closing at zero). (4) CLASSIFY the solid (solid-conductor ⇒ metal; solid-off/molten-on ⇒ ionic; never-conducts-low-melt ⇒ molecular). (5) READ the glue ladders (the anomaly member, the +105 K gap, the 2+2 ice census, intra versus inter). Run each once more cold and the unit is owned.' },

    { kind: 'quiz', items: [
      { q: 'Fresh run: aluminium (2,8,3) meets chlorine. What does the census machine predict, and why?', options: ['Al gives all three outer electrons (emptying down to neon\u2019s census) and each of THREE chlorines takes one — the formula is AlCl₃', 'Al shares three pairs with one Cl, giving AlCl', 'Al gives one electron to each of three chlorines is wrong — Al TAKES three electrons from Cl₂', 'Al and Cl form a metallic alloy because both are metals'], answer: 0, explain: 'The census: Al\u2019s outer 3 empties DOWN to the complete (2,8) beneath — giving is cheaper than taking five; each Cl (gap 1) takes one. The charge balance +3 with 3 × (−1) closes at zero, and AlCl₃ writes the audit. Option A breaks the census (one Cl cannot take three), option D misreads the map (aluminium is a metal, chlorine is not).' },
      { q: 'The Born-Haber staircase sums to −411.2 kJ/mol for NaCl. Which single term does the heavy lifting, and why?', options: ['ionisation (+496) — the biggest number on the stairs', 'electron affinity (−348.6) — the only negative stair besides the lattice', 'the lattice stair (−788.0) — the summed release of the whole six-around-six network, covering the +725.4 ion-making charge and leaving 411.2 over', 'sublimation (+108.4) — vaporising the metal first'], answer: 2, explain: 'The lattice stair prices the NETWORK — every core attracting every neighbour — so it dwarfs the single-pair numbers. The audit\u2019s logic: ion-making charges +725.4 total; only a −788 payout closes the ledger negative at −411.2 against the measured −411. Option A is the biggest POSITIVE stair — it charges, it does not pay.' },
      { q: 'Ozone\u2019s formal charges, re-derived: the central O carries…', options: ['−1 (it holds the lone pairs)', '0 on all three atoms — ozone is symmetric', '+2 on the central atom because it bonds twice', '+1 (6 − 2 − 3: six valence, two non-bonding, three from its half-shared bonds), with the double-bond terminal 0 and the single-bond terminal −1 — sum zero'], answer: 3, explain: 'The 6−X−Y machine: central 6−2−3 = +1 (two lone electrons, three shared halves), double-terminal 6−4−2 = 0, single-terminal 6−6−1 = −1 — the sum closes at zero for the neutral molecule, and the resonance blend shares the burden. Option C confuses symmetry of the BLEND with equality of the DRAWN structures.' },
      { q: 'The re-run sea-density verdict on Mg versus Na says magnesium is the harder metal because…', options: ['magnesium is heavier, and weight grips', 'magnesium\u2019s sea is colder', 'both attraction terms rise together — Mg donates TWO sea electrons to a doubly charged, smaller core, against Na\u2019s one electron to a +1 big core', 'sodium\u2019s electrons are delocalised but magnesium\u2019s are not'], answer: 2, explain: 'The two-term read: sea contribution (2 against 1) AND core terms (+2 small against +1 big) point the SAME way, so the first-pass verdict is safe — and the register confirms (sodium cuts with a knife). Option D is the model\u2019s misread: ALL metals\u2019 electrons are delocalised; that is the definition of the sea, not sodium\u2019s peculiarity.' },
      { q: 'The glue station\u2019s gap arithmetic: HF boils at 293 K and HCl at 188 K. The read is…', options: ['a +105 K gap caused by HF\u2019s greater mass', 'a +105 K gap (293 − 188) — F\u2019s small, strongly electronegative grip (ΔEN 1.9) runs the register\u2019s strongest bridges, lifting HF above its own family trend', 'no gap — both sit on the same trend', 'a −105 K gap because HF is lighter'], answer: 1, explain: '$293 - 188 = +105$ K, and the attribution is the qualification: F is the smallest, most electronegative glue-runner, so HF\u2019s bridges are the strongest in the register — the exam\u2019s quoted family gap. Mass runs the WRONG way (HF is the lighter), which is exactly why the gap is diagnostic of the glue.' },
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Re-run the gap machine on phosphorus (2,8,5) and magnesium (2,8,2): state each gap, each route, and the formula their union writes.', solution: [
          'P: outer census 5, gap 3 to the full eight — P takes or shares THREE, three hands extended (its Lewis symbol: three singles + one pair).',
          'Mg: outer census 2, and the cheap closure is GIVING both — emptying down to neon\u2019s (2,8), Mg²⁺.',
          'The union: three chlorines (gap 1 each) take magnesium\u2019s two given electrons? No — the balance: Mg²⁺ (+2) pairs with TWO Cl⁻ (−1 each), sum zero → MgCl₂; phosphorus\u2019s gap of 3 pairs with three Cl⁻ → PCl₃.',
          'The discipline: gap FIRST, route SECOND (give if ≤3 and a noble sits beneath; take/share if the gap is small), formula THIRD by charge balance — every formula is the audit line.',
        ], answer: 'P gap 3 (takes/shares 3) → PCl₃; Mg gap 2 (gives 2, emptying down) → MgCl₂.' },
        { q: 'State the three fingerprints that classify an unknown solid as metallic, ionic or molecular — one line each.', solution: [
          'METALLIC: conducts as a SOLID (the sea is already mobile) + malleable (the slide never switches the attraction off) + network-register melt.',
          'IONIC: solid off / molten ON (locked ions freed by the torn lattice) + brittle cleavage (like charges align along the slip plane) + high network melt.',
          'MOLECULAR: never conducts (no carriers at all) + low melt in the 172-353 K floor (only between-molecule nudges to break).',
          'Run them in order — solid conduction first, molten conduction second, melt register third — and the classification is a one-move read.',
        ], answer: 'Solid-conductor = metallic; solid-off/molten-on + cleaves = ionic; never-conducts + low-melt = molecular.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Re-run the Born-Haber audit\u2019s lattice-line swap: Na⁺ (95 pm) → K⁺ (133 pm) in the chloride lattice. Name the moved stair, quote both r₀ values, and size the change.', solution: [
          'The moved stair: LATTICE only — sublimation, ionisation, ½D and affinity price the atoms\u2019 own bookkeeping and never notice the cation swap.',
          'The radii: r₀(NaCl) = 95 + 181 = 276 pm; r₀(KCl) = 133 + 181 = 314 pm — 38 pm of extra separation.',
          'The physics: identical +1/−1 charges across a LONGER gap attract less — Coulomb\u2019s distance law lands on the lattice stair.',
          'The size: 788 → 715 kJ/mol, −73 kJ/mol of glue — the distance price, direction certain.',
        ], answer: 'Only the lattice stair moved: r₀ 276 → 314 pm, glue 788 → 715 kJ/mol (−73).', figures: [{ caption: 'The audit bar re-run: NaCl\u2019s lattice stair at 788 (r₀ 276 pm) against KCl\u2019s 715 (r₀ 314 pm) — the +38 pm of separation prices at −73 kJ/mol of glue.', svg: fchemH(760, 260, 'Lattice audit bars: NaCl 788 at 276 pm against KCl 715 at 314 pm, the 73 kJ per mol distance price marked', [
              chTxt(380, 28, 'the lattice stair under the swap: same charges, longer gap', 14, fcH.tealInk),
              chBox(120, 80, 100, 130, fcH.panel2, fcH.orange, 4),
              chTxt(170, 68, '788.0', 12.5, fcH.ink),
              chTxt(170, 232, 'NaCl · r₀ 276 pm', 12.5, fcH.ink, 'middle', '700'),
              chBox(450, 105, 100, 105, fcH.panel, fcH.amber, 4),
              chTxt(500, 93, '715.0', 12.5, fcH.ink),
              chTxt(500, 232, 'KCl · r₀ 314 pm', 12.5, fcH.ink, 'middle', '700'),
              chArrow(300, 170, 420, 170, fcH.orange, 2),
              chTxt(360, 152, '+38 pm', 12, fcH.orange),
              chTxt(380, 252, 'the +38 pm of separation costs 73 kJ/mol of glue — the audit\u2019s distance read', 12.5, fcH.ink),
            ]) }] },
        { q: 'Re-derive ozone\u2019s formal-charge ladder from scratch, and state what the sum closing at zero certifies.', solution: [
          'The machine per atom: formal charge = valence − non-bonding − half the bonding electrons.',
          'Central O (one double, one single bond, one lone pair): 6 − 2 − 3 = +1.',
          'Double-bond terminal (two lone pairs): 6 − 4 − 2 = 0; single-bond terminal (three lone pairs): 6 − 6 − 1 = −1.',
          'The sum: +1 + 0 + (−1) = 0 — exactly the neutral molecule\u2019s charge, certifying the bookkeeping is internally consistent; the resonance blend spreads the burden across both drawn patterns.',
        ], answer: 'Central +1, double-terminal 0, single-terminal −1, sum 0 — the neutral molecule\u2019s audit closes.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The full unit walk in one question: a solid X melts at 1074 K, conducts when molten but not as a solid, cleaves under a blow; its lattice stair prices at 788 kJ/mol with r₀ 276 pm. Identify the register, run the audit\u2019s five stairs, and state the two misreads the identification must avoid.', solution: [
          'The register: solid-off/molten-on plus flat cleavage plus 1074 K — the IONIC register (NaCl itself); the like-charge crack is the confirmation.',
          'The audit re-run: sub +108.4, ionise +496, ½D +121, affinity −348.6, lattice −788.0 → $108.4 + 496 + 121 - 348.6 - 788.0 = -411.2$ against the measured −411 — the staircase closes.',
          'MISREAD ONE avoided: X is not "a molecule with one bond" — an infinite six-around-six lattice, the formula a 1:1 census ratio.',
          'MISREAD TWO avoided: the 788 kJ/mol is not one bond\u2019s strength — the summed network release, which is why the stair dwarfs everything else.',
          'The cross-checks: Fajans\u2019 fold on the neighbours (Li⁺ 60 < Na⁺ 95 < K⁺ 133 pm; LiCl 878 < NaCl 1074 K) and the crude model\u2019s honest overshoot on MgO (5.4× predicted, 4.8× = 3795 measured) mark the register\u2019s edges.',
        ], answer: 'Ionic (NaCl): the five-stair audit closes at −411.2; the lattice is the product (misread one) and 788 prices the network (misread two).', figures: [{ caption: 'The audit\u2019s five bars re-walked: +108.4, +496, +121 up; −348.6, −788.0 down; the running total lands at −411.2 against the measured −411.', svg: fchemH(760, 300, 'Born-Haber five bars re-walked: sub 108.4, ionise 496, half D 121 up, affinity minus 348.6 and lattice minus 788 down, total minus 411.2', [
              chTxt(380, 26, 'the audit re-walked: five stairs, one ledger', 14, fcH.tealInk),
              chLine(50, 130, 700, 130, fcH.mid, 2),
              chBox(80, 130 - (108.4 * 90 / 788), 80, 108.4 * 90 / 788, fcH.panel, fcH.amber, 3),
              chTxt(120, 130 - (108.4 * 90 / 788) - 10, '+108.4', 12, fcH.ink),
              chBox(210, 130 - (496 * 90 / 788), 80, 496 * 90 / 788, fcH.panel2, fcH.orange, 3),
              chTxt(250, 130 - (496 * 90 / 788) - 10, '+496', 12, fcH.ink),
              chBox(340, 130 - (121 * 90 / 788), 80, 121 * 90 / 788, fcH.panel, fcH.amber, 3),
              chTxt(380, 130 - (121 * 90 / 788) - 10, '+121', 12, fcH.ink),
              chBox(470, 130, 80, 348.6 * 90 / 788, fcH.panel, fcH.teal, 3),
              chTxt(510, 130 + (348.6 * 90 / 788) + 16, '−348.6', 12, fcH.ink),
              chBox(600, 130, 80, 788 * 90 / 788, fcH.panel2, fcH.teal, 3),
              chTxt(640, 130 + 100 + 16, '−788.0', 12, fcH.ink),
              chTxt(120, 250, 'total −411.2', 12.5, fcH.orange, 'middle', '700'),
              chTxt(380, 286, 'the lattice stair covers the +725.4 ion-making charge and leaves 411.2 over — against measured −411', 12.5, fcH.ink),
            ]) }] },
        { q: 'The glue station\u2019s synthesis: from the two pinned ladders and the ice census, build the complete "weak but collective" argument — mechanism, qualification, anomaly arithmetic, and the floating-ice consequence — in five steps.', solution: [
          'MECHANISM: the H already dressed to O/N/F leaves a bare positive tip; a neighbour\u2019s lone pair embraces it — the bridge at 10-40 kJ/mol against the covalent O-H\u2019s 463.',
          'QUALIFICATION: donors and acceptors must be small AND electronegative — O, N, F only; chlorine\u2019s diffuse lone pairs leave HCl on the plain trend.',
          'ANOMALY ARITHMETIC: group 16 — H₂O 373 > H₂Te 271 > H₂Se 232 > H₂S 213 (the lightest highest); group 17 — HF 293 > HI 237 > HBr 207 > HCl 188, gap $293 - 188 = +105$ K; group 15 — NH₃ 240 > PH₃ 186.',
          'THE ICE CENSUS: 4 bridges per water (2 donated + 2 accepted) open a tetrahedral lattice — density 0.93 against 1.00, ice floats, lakes freeze from the top.',
          'THE COLLECTIVE SEAL: no single bridge fights a covalent bond; crowds of them bend three families\u2019 ladders, carry insects, and open the lattice that floats — weak per bridge, mighty per census.',
        ], answer: 'Tip-plus-lone-pair at 10-40; O/N/F only; 373-ladder and +105 K; ice\u2019s 2+2 opens and floats; crowds do the mighty work.' },
      ] },
    ] },
  ],
}

