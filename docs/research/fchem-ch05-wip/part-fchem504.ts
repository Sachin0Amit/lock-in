import type { Lesson } from '../../../src/data/library/types'

// Seat 5.4 · 'Metallic Bonding' · helper family F (fcF / fcF2 / fchemF / cf*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fcF = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fcF2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fchemF = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const cfTxt = (x: number, y: number, s: string, size = 13, color = fcF.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fcF2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const cfLine = (x1: number, y1: number, x2: number, y2: number, color = fcF.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const cfBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const cfCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const cfArrow = (x1: number, y1: number, x2: number, y2: number, color = fcF.ink, w = 1.8): string =>
  cfLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const cfDot = (cx: number, cy: number, fill = fcF.teal): string => cfCircle(cx, cy, 3.6, fill)

/* Figure A geometry: 5x4 cation grid, spacing 135 x-wise / 95 y-wise, origin (95, 105). */
const coreX = (c: number): number => 95 + c * 135
const coreY = (r: number): number => 105 + r * 95

/* Figure B geometry: three strength bars from baseline y=330, px-per-K = 230/3683. */
const slH = (v: number): number => v * 230 / 3683
const slX = (i: number): number => 110 + i * 220

export const lessonFchem504: Lesson = {
  id: 'fchem-metallic-sea',
  number: '5.4',
  title: 'Metallic Bonding',
  concepts: ['metallic bond', 'electron sea', 'delocalised electrons', 'cation core', 'malleability', 'ductility', 'electrical conductivity', 'thermal conductivity', 'lustre', 'alloy', 'interstitial alloy', 'substitutional alloy'],
  objectives: [
    'Draw the electron-sea model: a lattice of metal cation cores parked in a shared pool of delocalised outer electrons that belongs to the WHOLE crystal, not to any pair',
    'Explain how one picture accounts for the whole metallic property register — malleability and ductility, electrical conductivity, thermal conduction and lustre — and mark where the first-pass model stops',
    'Read the strength ladder as sea density: Na melts at 371 K and boils at 1156 K with one sea electron per atom, Cu melts at 1356 K with a fuller sea and tighter packing, W holds to 3683 K',
    'Contrast the metallic slide with the ionic crack of lesson 5.2: layers of cations slide through the sea without any like-charge alignment ever forming',
    'Describe both alloy architectures — steel\u2019s interstitial carbon and brass\u2019s substitutional zinc — and why the bump in the lattice hardens the metal',
  ],
  prerequisites: ['fchem-ionic-dress'],
  sources: ['ncert-class11-chem-bonding', 'jdlee-concise-inorganic'],
  blocks: [

    /* -------------------------------------------------------------- */
    /* Section 1 · The Third Dress                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Third Dress' },
    { kind: 'para', text: 'Two roads to a noble census are now on the table: the transfer trade of lesson 5.2, where a metal hands electrons outright to a non-metal, and the sharing pacts of lesson 5.3, where non-metals pool pairs. But the map\u2019s left side poses a question neither road answers: what holds a block of PURE sodium together? Every atom in that block is a giver with the same sparse census — one outer electron each, no takers anywhere, nobody willing to receive. Transfer is impossible (both partners want to give), and outright sharing between two atoms fixes nothing (each Na pair would still be one electron short of a full octet between them). Yet the block holds: solid sodium sits on the shelf at room temperature, melts only at 371 K, and no sieve can separate it into atoms. The metals demand a third dress, and the dress is the strangest of the three.' },
    { kind: 'para', text: 'The answer: the metals SHARE WITH EVERYTHING AT ONCE. Every atom in the crystal lets go of its outer electron(s), and those electrons do not pair off two-by-two between neighbours — they delocalise into a single mobile POOL that flows through the entire crystal, belonging to no atom and to all of them. What remains visible is a lattice of cation cores: sodium\u2019s (2,8) kernels, each carrying its +1 charge, parked in fixed positions like oranges in a crate — while the shed outer electrons wash between them as a continuous sea. The metallic bond is the collective attraction of the positive cores for the negative sea that surrounds and permeates them. No single Na-Na "bond line" can be drawn, any more than you can point to one strand of glue holding a laminated sheet; the glue is the whole pool acting on the whole lattice. Figure A draws the picture honestly: fixed cores, mobile dots, no pair lines anywhere.' },
    { kind: 'para', text: 'Notice the census bookkeeping underneath. Each sodium atom arrived with (2,8,1); after donating to the sea, its core reads (2,8) — complete, noble-censused, stable as a kernel. The electron that left is not lost; it is IN the sea, and the sea in turn floods around every core, so every core sits embedded in more than enough negative charge to satisfy the attraction that the lost electron used to provide. The octet rule is still running the show — the cores ARE noble-censused — but the completion is collective rather than pairwise. This is also the honest answer to why metals cannot form discrete molecules: any single pair of sodium atoms, sharing one pair between two, would leave both cores competing for the same two electrons; only the crowd solution works. One honesty chip per this book\u2019s register: the sea is a FIRST-PASS model. The deeper truth — energy bands, the reason copper conducts and sulfur does not — belongs to the physical-chemistry book; here the sea earns its keep as the picture that explains the property register, and its edges are marked where it leaves off.' },
    { kind: 'figure', caption: 'The electron-sea map: a lattice of cation cores (each a noble-censused kernel with its + charge) parked in fixed rows, washed by a pool of delocalised outer electrons (the small teal dots) that belong to the whole crystal. No bond lines connect pairs — the attraction is collective, core-to-sea.', svg: fchemF(760, 560, 'Electron sea map: a four by five grid of sodium cation cores in fixed rows, small teal sea electrons scattered in every channel between them, no bond lines between pairs', [
        cfTxt(380, 28, 'the third dress: cores in a crate, electrons in a sea', 14, fcF.tealInk),
        cfTxt(380, 48, 'every core reads the noble census beneath; the shed electrons belong to everyone', 12, fcF.mid),
        cfCircle(coreX(0), coreY(0), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(0), coreY(0) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(1), coreY(0), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(1), coreY(0) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(2), coreY(0), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(2), coreY(0) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(3), coreY(0), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(3), coreY(0) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(4), coreY(0), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(4), coreY(0) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(0), coreY(1), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(0), coreY(1) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(1), coreY(1), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(1), coreY(1) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(2), coreY(1), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(2), coreY(1) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(3), coreY(1), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(3), coreY(1) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(4), coreY(1), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(4), coreY(1) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(0), coreY(2), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(0), coreY(2) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(1), coreY(2), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(1), coreY(2) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(2), coreY(2), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(2), coreY(2) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(3), coreY(2), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(3), coreY(2) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(4), coreY(2), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(4), coreY(2) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(0), coreY(3), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(0), coreY(3) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(1), coreY(3), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(1), coreY(3) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(2), coreY(3), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(2), coreY(3) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(3), coreY(3), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(3), coreY(3) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfCircle(coreX(4), coreY(3), 17, fcF.panel, fcF.amber, 2),
        cfTxt(coreX(4), coreY(3) + 5, '+', 13, fcF.orange, 'middle', '700'),
        cfDot(coreX(0) + 65, coreY(0) + 55), cfDot(coreX(1) + 65, coreY(0) + 55), cfDot(coreX(2) + 65, coreY(0) + 55), cfDot(coreX(3) + 65, coreY(0) + 55),
        cfDot(coreX(0) + 45, coreY(0) + 80), cfDot(coreX(1) + 85, coreY(0) + 80), cfDot(coreX(2) + 50, coreY(0) + 80), cfDot(coreX(3) + 90, coreY(0) + 80),
        cfDot(coreX(0) + 65, coreY(1) + 55), cfDot(coreX(1) + 65, coreY(1) + 55), cfDot(coreX(2) + 65, coreY(1) + 55), cfDot(coreX(3) + 65, coreY(1) + 55),
        cfDot(coreX(0) + 90, coreY(1) + 80), cfDot(coreX(1) + 40, coreY(1) + 80), cfDot(coreX(2) + 85, coreY(1) + 80), cfDot(coreX(3) + 50, coreY(1) + 80),
        cfDot(coreX(0) + 65, coreY(2) + 55), cfDot(coreX(1) + 65, coreY(2) + 55), cfDot(coreX(2) + 65, coreY(2) + 55), cfDot(coreX(3) + 65, coreY(2) + 55),
        cfDot(coreX(0) + 50, coreY(2) + 80), cfDot(coreX(1) + 90, coreY(2) + 80), cfDot(coreX(2) + 45, coreY(2) + 80), cfDot(coreX(3) + 85, coreY(2) + 80),
        cfDot(coreX(0) + 65, coreY(3) + 45), cfDot(coreX(1) + 65, coreY(3) + 45), cfDot(coreX(2) + 65, coreY(3) + 45), cfDot(coreX(3) + 65, coreY(3) + 45),
        cfCircle(60, 505, 13, fcF.panel, fcF.amber, 2),
        cfTxt(60, 510, '+', 13, fcF.orange, 'middle', '700'),
        cfTxt(96, 510, 'a cation core: the (2,8) kernel with its +1', 12, fcF.mid, 'start'),
        cfDot(452, 505, fcF.teal),
        cfDot(464, 505, fcF.teal),
        cfTxt(492, 510, 'a sea electron: mobile, unpaired', 12, fcF.mid, 'start'),
        cfTxt(380, 548, 'the sea floods every channel — pull any core and the sea follows; slide a row and the sea follows', 12.5, fcF.ink),
      ]) },
    { kind: 'image', src: '/figures/foundation-chemistry/fchem-5-4-copper.webp', alt: 'Bright copper wire strands twisted together and partially stripped of insulation, showing the metal drawn into flexible cable — the everyday face of the delocalised electron sea at work', caption: 'Copper wire: strand after strand drawn through dies without breaking — the sea lets rows of cores glide past one another (ductility) while the same pool carries the current (conductivity). One pool, two properties, one photograph.' },
    { kind: 'para', text: 'One misread dies here before it can form: the metallic bond is NOT an ionic bond with electron donors standing by. In the ionic crystal of lesson 5.2, the electrons changed OWNERS — Na⁺ and Cl⁻ are distinct charged bodies, and the attraction runs between fixed opposite charges. In the metal, the electrons changed CITIZENSHIP: they belong to no owner at all, and the attraction runs between every core and the shared pool. There are no anions in a metal — nothing negative is stationary — and there are no pairs. When this lesson\u2019s exam questions ask you to "state the nature of the metallic bond", the earning answer names the delocalised pool and the collective core-to-sea attraction, and explicitly denies both the pair-bond picture and the ionic picture. The sea is the whole point; lose the sea and you have lost the model.' },

    /* -------------------------------------------------------------- */
    /* Section 2 · The Sea Explains the Metal Properties               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Sea Explains the Metal Properties' },
    { kind: 'para', text: 'A model earns its place by explaining what was already known, and the sea explains the entire metallic property register in one sweep — which is why the malleability-and-cohesive-force fold and the structure-and-bonding fold of the chapter plan both live in this one section. Start with the property that gave the sea its name. Metals conduct electricity superbly — sodium\u2019s conductivity is about 2.1×10⁷ siemens per metre at room temperature, copper\u2019s better still — because conduction IS mobile charge carriers, and the sea is an ocean of them: push electrons in one end of a wire and sea electrons flow out the other, while the cation cores never move at all. Solid ionic NaCl (ions locked), solid iodine (no carriers at all) and solid copper (a full sea) make the three-way comparison every exam paper reaches for. The same mobility answers heat: jiggle the cores at the flame-end of a spoon and the sea electrons pick up the jiggling and ferry it down the length far faster than the slow core-to-core vibration alone — which is why metals feel cold to the touch and why pans wear metal bottoms.' },
    { kind: 'para', text: 'The malleability-and-cohesive-force fold is the sea\u2019s second victory, and it is best told as the direct opposite of lesson 5.2\u2019s crack. Strike an ionic crystal and layers must slide — and sliding aligns like charges along the slip plane, repulsion ignites, the crystal cleaves. Strike a metal bar and layers slide TOO — but sliding through the sea breaks nothing: as one row of cores glides over the next, the sea simply flows along, and the cores remain bathed in negative charge on every side throughout the slide. The attraction never switches off, so the metal DENTS (malleable) and DRAWS into wire (ductile) instead of shattering. The cohesive force — the sum of every core\u2019s pull on the shared sea — survives the deformation wholesale. Gold hammered into leaf, copper drawn into cable: both are the sea refusing to let go, while salt crystals split along flat planes under the same treatment. One picture, two opposite verdicts, and the verdict is diagnostic of the bond type underneath.' },
    { kind: 'para', text: 'The register\u2019s remaining members fall the same way. LUSTRE: the sea\u2019s mobile electrons respond to incident light and re-emit it, giving the characteristic metallic sheen — the reason polished iron and silver act as mirrors while sulfur sits matte. (The full optics is band-theory territory; the sea gives the honest first-pass version, marked as such.) THERMAL conduction was covered above — the sea ferries the jiggling. And the structure-and-bonding fold closes the trio: metals, like ionic crystals, are held in extended lattices rather than molecules, so their melting points sit in the network register (section 3\u2019s ladder) rather than the molecular one — but unlike the ionic lattice, the metal lattice conducts as a SOLID, because the sea is already mobile at room temperature. That single contrast — solid conductor versus solid insulator — is the fastest exam-safe way to tell a metal from an ionic solid without melting anything.' },
    { kind: 'figure', caption: 'The slide-versus-crack split: a metal\u2019s rows glide through the sea and the attraction never switches off (left); an ionic lattice\u2019s rows slide into like-charge alignment and the plane blows apart (right). Same blow, opposite verdicts.', svg: fchemF(760, 380, 'Slide versus crack: left panel shows metal core rows gliding through the sea with attraction intact, right panel shows ionic rows aligned like charge to like charge along a crack', [
        cfTxt(380, 26, 'the slide-versus-crack split: what happens mid-deformation', 14, fcF.tealInk),
        cfBox(40, 50, 330, 280, fcF.paper, fcF.sep, 10),
        cfTxt(205, 78, 'the metallic slide', 13, fcF.ink, 'middle', '700'),
        cfCircle(95, 140, 15, fcF.panel, fcF.amber, 2),
        cfTxt(95, 145, '+', 12, fcF.orange, 'middle', '700'),
        cfCircle(205, 140, 15, fcF.panel, fcF.amber, 2),
        cfTxt(205, 145, '+', 12, fcF.orange, 'middle', '700'),
        cfCircle(315, 140, 15, fcF.panel, fcF.amber, 2),
        cfTxt(315, 145, '+', 12, fcF.orange, 'middle', '700'),
        cfCircle(130, 210, 15, fcF.panel, fcF.amber, 2),
        cfTxt(130, 215, '+', 12, fcF.orange, 'middle', '700'),
        cfCircle(240, 210, 15, fcF.panel, fcF.amber, 2),
        cfTxt(240, 215, '+', 12, fcF.orange, 'middle', '700'),
        cfDot(160, 140), cfDot(173, 152), cfDot(250, 140), cfDot(283, 152),
        cfDot(185, 210), cfDot(198, 222), cfDot(275, 210), cfDot(308, 222),
        cfDot(160, 290), cfDot(250, 290), cfDot(198, 302),
        cfTxt(205, 258, 'rows glide; the sea flows along', 12.5, fcF.ink),
        cfTxt(205, 308, 'attraction never switches off → DENT', 12.5, fcF.green, 'middle', '700'),
        cfBox(390, 50, 330, 280, fcF.panel2, fcF.orange, 10),
        cfTxt(555, 78, 'the ionic crack', 13, fcF.ink, 'middle', '700'),
        cfCircle(430, 140, 15, fcF.white, fcF.orange, 2),
        cfTxt(430, 145, '+', 12, fcF.orange, 'middle', '700'),
        cfCircle(530, 140, 15, fcF.white, fcF.orange, 2),
        cfTxt(530, 145, '+', 12, fcF.orange, 'middle', '700'),
        cfCircle(630, 140, 15, fcF.white, fcF.orange, 2),
        cfTxt(630, 145, '+', 12, fcF.orange, 'middle', '700'),
        cfCircle(470, 210, 15, fcF.white, fcF.orange, 2),
        cfTxt(470, 215, '+', 12, fcF.orange, 'middle', '700'),
        cfCircle(570, 210, 15, fcF.white, fcF.orange, 2),
        cfTxt(570, 215, '+', 12, fcF.orange, 'middle', '700'),
        cfCircle(666, 210, 15, fcF.white, fcF.orange, 2),
        cfTxt(666, 215, '+', 12, fcF.orange, 'middle', '700'),
        cfCircle(470, 290, 15, fcF.white, fcF.teal, 2),
        cfTxt(470, 295, '−', 12, fcF.tealInk, 'middle', '700'),
        cfCircle(570, 290, 15, fcF.white, fcF.teal, 2),
        cfTxt(570, 295, '−', 12, fcF.tealInk, 'middle', '700'),
        cfLine(400, 176, 428, 170, fcF.red, 2),
        cfLine(428, 170, 456, 182, fcF.red, 2),
        cfLine(456, 182, 484, 170, fcF.red, 2),
        cfLine(484, 170, 512, 182, fcF.red, 2),
        cfLine(512, 182, 540, 170, fcF.red, 2),
        cfLine(540, 170, 568, 182, fcF.red, 2),
        cfLine(568, 182, 596, 170, fcF.red, 2),
        cfLine(596, 170, 624, 182, fcF.red, 2),
        cfLine(624, 182, 652, 170, fcF.red, 2),
        cfLine(652, 170, 680, 176, fcF.red, 2),
        cfTxt(555, 250, 'a half-slide: + faces + → REPULSION', 12.5, fcF.red, 'middle', '700'),
        cfTxt(555, 308, 'the plane blows apart → CLEAVE', 12.5, fcF.orange, 'middle', '700'),
        cfTxt(380, 360, 'the sea flows with the slide; the ionic lattice\u2019s attraction switches sides mid-slide', 12.5, fcF.ink),
      ]) },
    { kind: 'callout', tone: 'insight', title: 'One sea, four properties, zero exceptions at school depth', text: 'Conductivity (the sea IS mobile charge), malleability and ductility (slides never switch the attraction off), lustre (the sea re-emits light), thermal conduction (the sea ferries the jiggle) — every classic metallic property is the same delocalised pool doing a different job. When a question hands you a property and asks for the bond type, run the sea check first: "does the sea explain this in one move?" For the four register properties, the answer is always yes — and for brittleness it is always no, which is exactly how the ionic crack stays diagnostic.' },

    /* -------------------------------------------------------------- */
    /* Section 3 · The Strength Ladder                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Strength Ladder' },
    { kind: 'para', text: 'If the glue is core-attracting-sea, the glue\u2019s strength should scale with two variables: how many electrons each atom contributes to the sea, and how tightly the cores pack. The pinned strength ladder tests the logic. Sodium: one sea electron per atom, big core, loose packing — melting point 371 K (a hair above room temperature; sodium is the metal you can cut with a knife), boiling point 1156 K. Copper: more sea electrons per atom from its richer outer census, smaller core, much tighter packing — melting point 1356 K. Tungsten: the ladder\u2019s summit — melting point 3683 K, the metal that survives white-hot in a lamp filament. The direction is strictly rising, and the sea-density argument is the honest first-pass read: more delocalised electrons per core means more attraction per core; smaller cores packed tighter means shorter core-to-sea distances and stronger Coulomb pull throughout. Same law as the ionic menu of lesson 5.2 — charge product and distance — wearing metallic clothes.' },
    { kind: 'figure', caption: 'The strength ladder on one scale: Na melts at 371 K (one sea electron, loose packing), Cu at 1356 K (a richer sea, tighter cores), W at 3683 K (the school-ladder summit). Rising melting point tracks rising sea density and packing tightness.', svg: fchemF(760, 430, 'Strength ladder: three melting point bars, sodium 371 K, copper 1356 K, tungsten 3683 K, on a common scale', [
        cfTxt(380, 28, 'the strength ladder: melting point tracks sea density', 14, cfF_tealInk()),
        cfTxt(380, 48, 'same scale for all three bars — the rise is strictly Na < Cu < W', 12, cfF_mid()),
        cfLine(50, 330, 700, 330, fcF.mid, 2),
        cfBox(slX(0), 330 - slH(371), 110, slH(371), fcF.panel, cfF_amber(), 4),
        cfTxt(slX(0) + 55, 330 - slH(371) - 12, '371 K', 12.5, fcF.ink),
        cfBox(slX(1), 330 - slH(1356), 110, slH(1356), fcF.panel2, cfF_orange(), 4),
        cfTxt(slX(1) + 55, 330 - slH(1356) - 12, '1356 K', 12.5, fcF.ink),
        cfBox(slX(2), 330 - slH(3683), 110, slH(3683), fcF.panel, cfF_teal(), 4),
        cfTxt(slX(2) + 55, 330 - slH(3683) - 12, '3683 K', 12.5, fcF.ink),
        cfTxt(slX(0) + 55, 352, 'Na', 13, fcF.ink, 'middle', '700'),
        cfTxt(slX(0) + 55, 374, '1 sea e⁻, loose pack', 12, cfF_mid()),
        cfTxt(slX(1) + 55, 352, 'Cu', 13, fcF.ink, 'middle', '700'),
        cfTxt(slX(1) + 55, 374, 'richer sea, tight pack', 12, cfF_mid()),
        cfTxt(slX(2) + 55, 352, 'W', 13, fcF.ink, 'middle', '700'),
        cfTxt(slX(2) + 55, 374, 'the school summit', 12, cfF_mid()),
        cfTxt(380, 416, 'more sea electrons + tighter cores = stronger core-to-sea attraction = higher melting point', 12.5, fcF.ink),
      ]) },
    { kind: 'para', text: 'Two edges keep the ladder honest. First, the ladder ranks STRENGTH, not conductivity: tungsten\u2019s towering melting point does not make it a better wire — copper\u2019s combination of a rich sea with excellent ductility is why cables are copper, and tungsten\u2019s claim to fame is refusing to melt, which is why filaments are tungsten. The properties answer different questions, and the sea explains both without ranking them. Second, the ladder\u2019s arithmetic is directional, not convertible: "three and a half times the sea contribution" does not mean "three and a half times the melting point", because packing geometry, core size and the deeper band structure all share the billing. The ladder is another direction instrument — this chapter is full of them, and by now the pattern should be familiar: direction certain from the pinned numbers, magnitude approximate, edges marked. The exam respects that discipline precisely because it is the honest one.' },
    { kind: 'callout', tone: 'exam', title: 'The property-ladder classics, and how they are asked', text: 'Four shapes cover the metals at exam depth. (1) THE REGISTRATION QUESTION: given melting points and conductivity readings, classify the solid as ionic, molecular or metallic — the solid-conductor verdict (melts high AND conducts as a solid) is the metallic fingerprint. (2) THE SLIDE QUESTION: explain malleable-versus-brittle by what happens to the attraction during a layer slide — sea flows (metal dents), like-charge alignment ignites (salt cracks). (3) THE LADDER QUESTION: order Na, Cu, W by melting point and justify with sea density and packing — quote 371 < 1356 < 3683 K. (4) THE ALLOY QUESTION: name the architecture (interstitial or substitutional) and why hardness rises. Every shape is the sea model answering in one move; practice until each answer is a reflex, not an essay.' },

    /* -------------------------------------------------------------- */
    /* Section 4 · Alloys: Tuning the Sea                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Alloys: Tuning the Sea' },
    { kind: 'para', text: 'The sea\u2019s tolerance is the metals\u2019 superpower: because the glue is collective rather than pairwise, the lattice accepts FOREIGN atoms without the whole structure collapsing — and that acceptance is the alloy. Two architectures cover the school register. INTERSTITIAL: the guest atom is small enough to sit in the GAPS between host cores — carbon in iron is the flagship, steel\u2019s carbon wedged into the iron lattice\u2019s interstices without displacing any iron. SUBSTITUTIONAL: the guest atom is similar in size and simply REPLACES a host atom on its lattice site — zinc standing in for copper in brass, one atom at a time. Either way the sea absorbs the newcomer: the guest contributes (or borrows) from the shared pool, the cores stay parked, and the crystal remains a metal. No ionic lattice could survive such casual editing — displace a Cl⁻ with a sodium-sized stranger and the charge balance collapses; the sea simply renegotiates.' },
    { kind: 'para', text: 'Why does alloying HARDEN the metal? The malleability story of section 2 holds the answer: pure metals dent because rows of cores slide through the sea unimpeded — the plane between two rows is a smooth glide track. Drop a foreign atom onto that track and the glide meets a BUMP: an interstitial carbon sits IN the slip plane\u2019s path (steel), or a substitutional zinc is bigger or smaller than the copper it replaced, warping the plane locally (brass). Every bump forces the sliding rows to climb over it or detour around it, and enough bumps lock the glide entirely — which is why steel out-hardens pure iron and brass out-hardens pure copper. The strength-for-ductility trade is the alloy\u2019s ledger: you exchange some of the pure metal\u2019s glide for hardness, and the exact exchange rate is metallurgy\u2019s business. The carbon census of steel — how much carbon, which phases — is taught properly later in its own book; here the honest one-line register is: small guest in the gaps, glide meets bumps, hardness rises.' },
    { kind: 'para', text: 'The daily register makes the architecture visible. Stainless steel (iron + carbon interstitial, plus chromium for the rust resistance) builds bridges and knife blades; brass (copper + zinc substitutional) makes instruments and fittings; bronze (copper + tin, substitutional again) named an entire age of human history. In every case the alloy\u2019s achievement is the same negotiation: keep the sea\u2019s conductivity and workability where wanted, buy hardness with bumps where needed. And the register cuts both ways — pure metals are prized precisely where glide is the point (copper wire drawn mile after mile, gold leaf hammered thin), alloys where locks are the point (rails, springs, armour). Choosing between them is section 5\u2019s third worked read.' },
    { kind: 'callout', tone: 'warn', title: 'The misread that costs the alloy marks', text: 'An alloy is NOT a compound and NOT a solution in the ionic sense: there is no fixed small formula (steel\u2019s carbon varies continuously), no charge-balance ledger to audit, and no new substance with its own melting point in the molecular register — an alloy is a MIXTURE at the lattice scale, the sea renegotiated around guests. Writing "Fe₃C is the formula of steel" earns nothing; writing "carbon sits interstitially, the glide meets bumps, hardness rises" earns the marks. Keep the architecture words — interstitial and substitutional — precise, and the question is yours.' },

    /* -------------------------------------------------------------- */
    /* Section 5 · Reading Metals Like a Chemist                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Reading Metals Like a Chemist' },
    { kind: 'para', text: 'Three worked reads, each a full walk of one skill. READ ONE — PREDICT THE HARDER METAL FROM SEA DENSITY: magnesium versus sodium. Both are group metals with parked cores, but magnesium\u2019s outer census carries TWO electrons against sodium\u2019s one, and the Mg²⁺ core is smaller and doubly charged besides. So magnesium\u2019s sea is denser and the core-to-sea attraction runs harder on both terms — prediction: magnesium is harder, higher-melting, less glide-friendly than sodium. The register confirms: sodium is the knife-cuttable metal that must be stored under oil, while magnesium holds shape as a structural metal. Note the double counting — charge AND sea contribution point the same way here, which is why the prediction is safe; when the two terms disagree, the honest answer is "directions conflict, deeper book needed".' },
    { kind: 'figure', caption: 'The sea-density verdict: Na donates one sea electron to a +1 core; Mg donates two to a +2 core of smaller radius. Two terms of the attraction both rise — sodium cuts, magnesium holds.', svg: fchemF(760, 250, 'Sea density comparison: sodium one sea electron plus one core charge, magnesium two sea electrons plus two core charge, magnesium the harder metal', [
        cfTxt(380, 28, 'read one: the sea-density verdict, Na versus Mg', 14, cfF_tealInk()),
        cfBox(60, 55, 280, 120, fcF.paper, fcF.sep, 10),
        cfTxt(200, 90, 'Na', 16, fcF.ink, 'middle', '700'),
        cfTxt(200, 116, '1 sea electron · core +1 · big core', 12, cfF_mid()),
        cfTxt(200, 140, 'cuts with a knife; stored under oil', 12.5, fcF.orange),
        cfBox(420, 55, 280, 120, fcF.paper, fcF.sep, 10),
        cfTxt(560, 90, 'Mg', 16, fcF.ink, 'middle', '700'),
        cfTxt(560, 116, '2 sea electrons · core +2 · small core', 12, cfF_mid()),
        cfTxt(560, 140, 'structural metal; holds shape', 12.5, fcF.green),
        cfArrow(348, 115, 412, 115, fcF.orange, 2.2),
        cfTxt(380, 205, 'both attraction terms rise together → the sea grips harder → magnesium out-hardens sodium', 12.5, fcF.ink),
      ]) },
    { kind: 'para', text: 'READ TWO — THE CONDUCTIVITY VERDICT: a lab hands you three unlabelled solids, X (conducts as a solid, melts above 1300 K, dents under a hammer), Y (insulates as a solid, conducts when molten, cleaves cleanly under a blow) and Z (insulates always, melts near room temperature). Run the fingerprints in order. X conducts as a SOLID — only the sea is mobile in a solid — so X is metallic; the high melt and the dent agree (Cu-register). Y\u2019s solid-off/molten-on switch is the ionic signature of lesson 5.2\u2019s locked lattice, and the clean cleavage is the like-charge crack — Y is ionic (NaCl-register). Z never conducts and melts low — no carriers, no network, only nudge-apart molecules — Z is molecular (the Cl₂ register). Three solids, three bond types, three one-move verdicts: the whole chapter\u2019s property logic compressed into a single exam question, which is exactly why the question is popular.' },
    { kind: 'para', text: 'READ THREE — THE ALLOY-CHOICE REGISTER: a school workshop needs (a) wire that draws smoothly for a circuit practical, (b) a hammer face that never dents, (c) a coil that survives a red-hot burner. Reason each choice in one move. (a) Glide is the requirement — pure copper, substitution-free, its slip planes uncut; alloying would add bumps and stiffen the draw. (b) Locks are the requirement — a hardened alloy (a steel face), its interstitial carbon locking every glide track. (c) Refusal to melt is the requirement — the ladder\u2019s summit, tungsten (3683 K), the filament metal. Three choices, three different properties, all read off the same sea model: glide for the wire, bumps for the hammer, sea density plus packing for the coil. The register\u2019s power is precisely this — one picture, every shopping decision.' },
    { kind: 'example', title: 'Worked example: the alloy bump, drawn and read', steps: [
      'Set the pure-metal baseline: in pure copper, the plane between two core rows is a smooth glide track — a hammer blow slides rows through the sea, the attraction never switches off, the metal DENTS.',
      'Introduce the guest: substitutional zinc atoms (slightly different size) replace some copper atoms ON lattice sites; interstitial carbon (in steel) wedges into the gaps ALONG the glide paths.',
      'Re-run the slide: a gliding row now meets each guest as a bump — the rows must climb or detour, and with enough guests the glide locks.',
      'Read the ledger: hardness rises (the blow cannot glide), ductility falls (the wire-draw fights the same bumps), conductivity dips slightly (guests scatter the sea) — the alloy\u2019s three-way trade in one sentence.',
      'Name the architecture honestly: brass = substitutional (like-for-like on sites); steel = interstitial (carbon in the gaps); both are lattice-scale MIXTURES, never compounds with fixed formulas.',
    ], }, 

    { kind: 'heading', text: 'The Sea Reads the Census Book' },
    { kind: 'para', text: 'The sea model earns one deeper read before the worked finds: it reads the electron census of the whole periodic table. Every metal atom arrives at the pool carrying its outer census \u2014 sodium parks one electron in the sea, magnesium parks two \u2014 and the core that remains is a positive ion of predictable charge. The glue is then census arithmetic: a two-electron sea held by a +2 core pool pulls harder per atom than a one-electron sea held by a +1 core pool, which is the sea-density argument the strength ladder already made. The same bookkeeping explains why the metals live where they do on the map you walked in chapter 4: small outer censuses (one, two, three) with roomy cores are the sea\u2019s natural tenants \u2014 hand over the few, share the pool, and the whole block coheres.' },
    { kind: 'para', text: 'Conductivity re-reads through the same census. The pool is delocalised \u2014 no electron belongs to any particular core \u2014 so a battery\u2019s pull at one end of a wire nudges the whole pool, and electrons flow out the other end without any single bond having to break. Sodium\u2019s register of roughly 2.1 \u00d7 10\u2077 siemens per metre is the receipt for that flow: compare it with the ionic lattice from lesson 5.2, where the electrons are LOCKED into their transfer trade and the solid conducts nothing at all. One dress pools its electrons, the other imprisons them \u2014 and the conductivity ladder separates the dresses more cleanly than any single measurement you could name.' },
    { kind: 'callout', tone: 'exam', title: 'Conductivity versus temperature', text: 'The exam loves the direction question: what happens to a metal\u2019s conductivity as it warms? The sea explains it in one line \u2014 the cores vibrate harder, the pool scatters off the rattling cores, and the current meets more traffic. So conductivity FALLS as temperature rises, a direction every metal follows. Contrast the ionic route: an ionic solid conducts nothing when cold and solid, then jumps when melted or dissolved because the ions themselves become the mobile carriers. Two different carriers, two different directions \u2014 name the carrier and the answer writes itself.' },
    { kind: 'heading', text: 'Alloy Architects, Continued' },
    { kind: 'para', text: 'The alloy section\u2019s two architectures deserve their full names and their full logic. The INTERSTITIAL build slots small guests into the gaps between parked cores: carbon atoms living in iron\u2019s gaps make steel, and the guests jam the glide planes \u2014 the rows of cores can no longer slide past one another freely, so the metal hardens and the ductility drops. The SUBSTITUTIONAL build swaps guests onto the seats themselves: zinc atoms standing where copper atoms would stand make brass, and the odd-sized substitutes also snag the glide \u2014 more gently, so brass bends without shattering. Either way the sea tolerates the intrusion: a guest of almost any size still contributes or borrows pool electrons, which is exactly why metals alone among the bond types can be blended freely. Try the same trick on an ionic lattice and the charge book explodes; try it on a covalent network and the shared-pair geometry breaks. The sea\u2019s tolerance is the alloy\u2019s licence.' },
    { kind: 'example', title: 'READ FOUR \u2014 THE ALLOY-ARCHITECT AUDIT', steps: [
      'Name the guests and their seats: carbon sits in the GAPS of iron\u2019s lattice (interstitial) because carbon atoms are small enough to fit between the parked cores.',
      'Predict the consequence through the glide: gap guests jam the sliding planes hardest, so steel should be hard and notably less ductile than pure iron.',
      'Contrast the second build: zinc REPLACES copper on the seats (substitutional) because zinc atoms are close to copper in size \u2014 the snag on glide is gentler.',
      'Verdict with the sea\u2019s licence: brass stays workable and steel stays hard, and both exist only because the delocalised pool does not care which core donates it \u2014 the architecture is tuned by seat choice, and the glue survives every swap.',
    ] },
    { kind: 'example', title: 'READ FIVE \u2014 THE DUCTILITY WALK', steps: [
      'Re-walk the seat\u2019s slide-versus-crack figure: strike a metal and one plane of cores shifts a half-row sideways while the sea simply follows \u2014 the glue never needed any particular pair to stay put.',
      'Run the same strike on the ionic lattice of lesson 5.2: shifting one plane brings like-charged ions face to face, the repulsion tears the crystal, and the lattice cleaves \u2014 brittleness is the transfer trade\u2019s receipt.',
      'Compare with the covalent dress of lesson 5.3: shifting a plane there would have to break actual shared pairs mid-bond, so covalent networks resist until they snap.',
      'Write the one-line verdict: ductility belongs to the dress whose glue is not attached to any neighbour-pair \u2014 the sea is the only glue that survives a slide, and that is why the copper wire in this lesson\u2019s photograph was drawn through dies without breaking.',
    ] },
    { kind: 'para', text: 'The strength ladder also reads backward, and the backward read prices the alkali metals honestly. Run the ladder Na 371, Cu 1356, W 3683 K and ask what a ONE-electron sea over a roomy, low-charge core would feel like: the glue is the weakest the sea can be, the cores glide at the slightest warmth, and the metal is soft enough to cut with a knife \u2014 that is sodium, the ladder\u2019s bottom step. The same backward read explains the softness trend down group 1 that chapter 4\u2019s map promised: the census stays at one while the core grows roomier, the grip per atom thins, and the metal softens. The sea model did not just explain conductivity and ductility \u2014 it quietly explained a trend the periodic map had been showing all along.' },
    { kind: 'callout', tone: 'insight', title: 'Where the sea ends', text: 'Every model has a border, and the sea\u2019s border is the metalloid line. Move across a period from aluminium toward silicon and the outer electrons stop pooling: silicon\u2019s four outer electrons lock into a covalent network instead, and the free pool thins to almost nothing \u2014 silicon conducts, but barely, which is exactly why the computer industry could build semiconductors on it. The sea model does not fail at that border; it hands over honestly, the way the octet rule handed over to its exceptions in lesson 5.1. Metals where the pool is deep, metalloids where it is thin, nonmetals where it never forms \u2014 the sea\u2019s depth is the map\u2019s metalness.' },
    { kind: 'para', text: 'With the third dress fitted, the chapter\u2019s wardrobe stands complete: the transfer trade for the electron-hungry meeting the electron-loose, the shared-pair ledger for the gentler mutual grip, and now the pooled sea for the crowd of identical cores. Three dresses, one machine behind them all \u2014 count the outer census, find the gap to the nearest noble, and ask which wearing closes that gap most cheaply. The next lesson adds the dress that lives BETWEEN molecules rather than inside any particle, and it will be the weakest glue in the chapter with the loudest consequences.' },
    { kind: 'para', text: 'The strength ladder also wears an exam coat worth trying on. Coat one orders the metals: sodium 371, copper 1356, tungsten 3683 kelvin \u2014 and the answer is the sea-density read, one electron per roomy core against two per smaller core against the packed multi-electron pool of tungsten. Coat two asks the DIRECTION question: would a metal\u2019s melting point rise or fall moving left-to-right across a period, as the outer census grows from one toward four? The sea first deepens (more donors per core, the glue strengthens, the register climbs) and then the census turns covalent and the sea drains \u2014 the climb-and-fall shape chapter 4\u2019s map drew without explaining. Both coats hang on one hook: the glue is census arithmetic, and the ladder is its receipt.' },

    { kind: 'heading', text: 'The Seat\u2019s Ledger, Closed' },
    { kind: 'para', text: 'What this lesson bought, line by line: the third dress — cation cores parked in a delocalised sea that belongs to the whole crystal, the glue collective and ownerless; the property register read in one sweep (conductivity 2.1×10⁷ S/m-class for sodium\u2019s sea, malleable slide against the ionic crack, lustre, thermal ferry); the strength ladder Na 371 < Cu 1356 < W 3683 K read as sea density and packing; the alloy architectures — interstitial carbon in steel, substitutional zinc in brass — hardening the metal by bumping the glide; and the three worked reads turning the model into predictions. The final lesson of the chapter takes the glue OUTSIDE the bonds altogether: the weak, collective, utterly essential attractions BETWEEN molecules — hydrogen\u2019s weak glue, the reason water is liquid and ice floats.' },

    { kind: 'quiz', items: [
      { q: 'In the electron-sea model, the mobile electrons of a metal belong to…', options: ['the pair of atoms they came from', 'the individual cation cores nearest them', 'the whole crystal — a delocalised pool shared by every core', 'fixed positions between four neighbouring cores'], answer: 3, explain: 'Delocalisation IS the model: the shed outer electrons form one mobile pool flooding the entire lattice, owned by no atom. The moment the electrons belong to a pair or a fixed site, the picture has collapsed back into covalent or ionic bonding — and none of the metallic properties would follow.' },
      { q: 'Which property combination is the reliable fingerprint of a METALLIC solid at school depth?', options: ['insulates as a solid, conducts when molten, brittle', 'conducts as a solid, malleable, high melting point in the network register', 'insulates always, melts near room temperature, soft', 'conducts as a solid but shatters under a hammer'], answer: 0, explain: 'Only the sea is mobile in a SOLID, so solid-state conduction is the metallic fingerprint — and it pairs with malleability (the slide never switches the attraction off) and a network-register melting point. Option A is the ionic signature (locked ions, molten-on, cleaves), option C the molecular one.' },
      { q: 'Sodium melts at 371 K while copper melts at 1356 K and tungsten at 3683 K. The honest first-pass explanation for the strictly rising ladder is…', options: ['richer sea contribution per atom and tighter-packed, smaller cores strengthen the core-to-sea attraction', 'copper and tungsten have heavier atoms, and weight alone sets melting point', 'tungsten is an alloy, so its bumps lock the glide', 'sodium\u2019s electrons are lazier than tungsten\u2019s'], answer: 0, explain: 'The sea-density read: more delocalised electrons per core plus smaller, tighter cores means more attraction acting over shorter distances — Na (one sea electron, loose) < Cu (richer sea, tight) < W (the school summit). Mass alone fails (sodium\u2019s atoms are heavier than copper\u2019s per the map, yet it melts lowest), and tungsten is an element, not an alloy.' },
      { q: 'Steel is harder than pure iron because the interstitial carbon…', options: ['forms ionic bonds with the iron cores', 'replaces iron atoms on lattice sites', 'sits in the gaps along the glide planes, so sliding rows must climb bumps and the glide locks', 'dissolves the electron sea and stops all sliding'], answer: 2, explain: 'Interstitial architecture: small carbon atoms wedge into the gaps between iron cores — directly in the slip planes — so every layer slide meets a bump. Enough bumps and the glide locks: hardness up, ductility down. Option B describes the OTHER architecture (substitutional, as in brass), and option C would make steel an insulator — it is not.' },
      { q: 'An aluminium power line and a cast-iron hammer face make opposite demands on the same sea model. The correct pairing of demand and material logic is…', options: ['the line needs locks; the face needs glide', 'the line needs glide (drawn wire: pure metal, uncut slip planes); the face needs locks (hardened alloy: glide meets bumps)', 'both need maximum sea density, so both should be tungsten', 'the line conducts by ion migration, the face by electron pairs'], answer: 1, explain: 'Glide for the wire: pure metal, slip planes uncut by guests, the sea lets rows slide while the wire draws. Locks for the hammer: an alloy\u2019s bumps stop the glide, so the face dents not. Tungsten\u2019s summit answers a THIRD demand (refusing to melt), not these two — and conduction in metals is sea-electron drift, never ion migration or pair bonds.' },
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'State the three sentences of the electron-sea model: what the cores are, what the sea is, and what the glue is.', solution: [
          'The cores: every atom sheds its outer electron(s), leaving cation kernels that each read a complete noble census beneath — Na\u2019s core is the (2,8) kernel carrying +1.',
          'The sea: the shed outer electrons delocalise into one mobile pool that floods the whole crystal, owned by no atom and attracted to every core.',
          'The glue: the collective attraction of every positive core for the shared negative pool — no pair lines, no fixed partners, the network\u2019s total holds the metal together.',
        ], answer: 'Noble-censused cation cores parked in a lattice; a delocalised electron pool flooding the crystal; the collective core-to-sea attraction is the glue.' },
        { q: 'A hammer strikes a copper sheet and a salt crystal with the same force. Predict each outcome and name the one-line reason for each.', solution: [
          'Copper: DENTS. The rows of cores slide through the sea; during the slide every core stays bathed in the pool, the attraction never switches off, so the deformation is absorbed without fracture.',
          'Salt: CLEAVES. Sliding aligns like charges along the slip plane — rows of Na⁺ face rows of Na⁺ — and the like-charge repulsion blows the crystal apart along that plane.',
          'The contrast in one line: the sea flows with the slide; the ionic lattice\u2019s attraction switches sides mid-slide. Same blow, opposite verdicts, both diagnostic.',
        ], answer: 'Copper dents (the sea flows with the slide); salt cleaves (like charges align along the slip plane and repel).' },
      ] },
      { level: 'L3', questions: [
        { q: 'Magnesium and sodium sit side by side as group metals. Predict which is harder and higher-melting, and justify from the two attraction terms — then state the honest edge of the prediction.', solution: [
          'Term one, sea contribution: Mg\u2019s outer census donates TWO electrons per atom to the sea against Na\u2019s one — magnesium\u2019s pool is denser.',
          'Term two, cores: the Mg core is doubly charged (+2) AND smaller in radius than Na\u2019s +1 core — shorter core-to-sea distances, harder pull per core.',
          'Verdict: both terms point the same way, so magnesium out-hardens and out-melts sodium — which the register confirms (sodium cuts with a knife and stores under oil; magnesium works as a structural metal).',
          'The honest edge: when the two terms DISAGREE (a small core but a thin sea, say), the first-pass model cannot rank them confidently — direction instruments, not conversion tables; the deeper band-structure book owns the tie-breaks.',
        ], answer: 'Mg (2 sea electrons, +2 small core) beats Na (1, +1 big) on both attraction terms — harder and higher-melting; the edge: the model ranks confidently only when both terms agree.', figures: [{ caption: 'The Mg-vs-Na ladder: sea contribution (2 against 1) and core charge (+2 against +1) both favour magnesium, whose smaller core shortens every core-to-sea distance — sodium yields to the knife.', svg: fchemF(760, 240, 'Magnesium versus sodium ladder: two sea electrons against one, core plus two against plus one, magnesium harder', [
              cfTxt(380, 28, 'the sea-density verdict: two terms, one direction', 14, cfF_tealInk()),
              cfLine(380, 60, 380, 200, fcF.mid, 1.5, '6 5'),
              cfBox(80, 70, 250, 110, fcF.paper, fcF.sep, 10),
              cfTxt(205, 100, 'Na: 1 sea e⁻ · core +1 · larger core', 12.5, cfF_mid()),
              cfTxt(205, 128, 'both terms LOW → glue soft', 12.5, fcF.orange),
              cfTxt(205, 152, 'cuts with a knife', 12.5, fcF.ink),
              cfBox(430, 70, 250, 110, fcF.paper, fcF.sep, 10),
              cfTxt(555, 100, 'Mg: 2 sea e⁻ · core +2 · smaller core', 12.5, cfF_mid()),
              cfTxt(555, 128, 'both terms HIGH → glue firm', 12.5, fcF.green),
              cfTxt(555, 152, 'a structural metal', 12.5, fcF.ink),
              cfTxt(380, 226, 'when both attraction terms agree, the first-pass verdict is safe', 12.5, fcF.ink),
            ]) }] },
        { q: 'Brass hardens copper; steel hardens iron. Name each alloy\u2019s architecture, explain the hardening in one move each, and state the one misread to avoid about what an alloy IS.', solution: [
          'Brass: SUBSTITUTIONAL — zinc atoms, similar in size, stand in for copper atoms on lattice sites; each replacement locally warps the slip plane.',
          'Steel: INTERSTITIAL — carbon atoms, small, wedge into the GAPS between iron cores, sitting directly along the glide paths.',
          'The hardening move (both cases): a gliding row meets the guest as a bump — climb or detour — and with enough bumps the glide locks; hardness up, ductility down.',
          'The misread: an alloy is NOT a compound — no fixed formula (steel\u2019s carbon varies continuously), no charge-balance audit, a lattice-scale MIXTURE the sea renegotiates around guests.',
        ], answer: 'Brass substitutional, steel interstitial; guests bump the glide and lock it (hardness up); the misread — calling the alloy a compound with a formula.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Three unlabelled solids: X conducts as a solid, melts above 1300 K, dents under a hammer; Y insulates as a solid, conducts when molten, cleaves on flat planes; Z never conducts, melts near 400 K. Classify each with its bond type and full chain of fingerprints.', solution: [
          'X — METALLIC: solid-state conduction means mobile carriers in a solid, and only the sea qualifies; the network-register melt (above 1300 K, the Cu register) and the dent (the slide never switches the attraction off) both agree.',
          'Y — IONIC: solid-off/molten-on is the locked-lattice signature (ions exist but cannot move until the lattice tears open), and flat-plane cleavage is the like-charge crack of lesson 5.2 — the NaCl register complete.',
          'Z — MOLECULAR: no carriers ever (no ions, no sea), a low melt near the molecular register (naphthalene\u2019s 353 K neighbourhood) — only weak between-molecule attractions to break.',
          'Cross-check the triad against this chapter\u2019s ladders: X reads the sea\u2019s conductivity plus the strength ladder; Y reads the property ladder\u2019s ionic end (1074 K) plus the crack; Z reads the 172–353 K molecular floor.',
          'The discipline: run the fingerprints in fixed order (solid conduction → molten conduction → melt register → mechanical verdict) and each classification is a one-move read, no guessing.',
        ], answer: 'X metallic (solid conduction + high melt + dent), Y ionic (solid-off/molten-on + cleaves), Z molecular (never conducts + low melt) — the chapter\u2019s three registers in one question.' },
        { q: 'Build the full sea-density argument that tungsten (3683 K) outlasts copper (1356 K) in a lamp filament, and then explain why copper — not tungsten — is the wiring metal. Two different questions, one model.', solution: [
          'The filament question is REFUSAL TO MELT: the coil runs white-hot, so the metal must survive far above 1300 K — tungsten\u2019s dense sea and tightly packed small cores hold the lattice to 3683 K, the school ladder\u2019s summit.',
          'Copper at 1356 K would fail a white-hot filament — but the filament question never asked about drawing or ductility, so tungsten wins it outright.',
          'The wiring question is DRAWING plus CONDUCTION: miles of wire must DRAW through dies (glide must survive — copper\u2019s slip planes stay uncut) while the sea carries the current (rich sea, excellent conductivity).',
          'Tungsten would fail the wiring job not on conductivity but on workability — its locked-strong glide is the very property that made it the filament champion.',
          'The model\u2019s discipline: one sea, properties read off it SEPARATELY — melting (sea density + packing), ductility (uncut glide), conduction (pool mobility). Properties answer different questions; the model never ranks them for you.',
        ], answer: 'Tungsten wins the filament on sea density and packing (3683 K refusal to melt); copper wins the wiring on uncut glide (drawing) plus its rich mobile sea — one model, two different questions.', figures: [{ caption: 'The alloy-and-choice strip: pure metal, uncut slip planes — glide wins (wire); guest atoms as bumps along the same planes — locks win (hammer face); the two demands never mix.', svg: fchemF(760, 230, 'Alloy bump sketch: pure metal smooth glide track versus alloy glide track with guest bumps locking the slide', [
              cfTxt(380, 26, 'the alloy bump: what guests do to the glide track', 14, cfF_tealInk()),
              cfLine(80, 90, 340, 90, fcF.mid, 2.4),
              cfDot(120, 90, fcF.orange), cfDot(200, 90, fcF.orange), cfDot(280, 90, fcF.orange),
              cfTxt(210, 60, 'pure metal: a smooth glide track', 12.5, fcF.ink),
              cfTxt(210, 118, 'rows slide; the metal dents and draws', 12, cfF_mid()),
              cfLine(420, 90, 680, 90, fcF.mid, 2.4),
              cfDot(450, 90, fcF.orange), cfDot(490, 78, fcF.amber), cfDot(530, 90, fcF.orange), cfDot(570, 102, fcF.amber), cfDot(610, 90, fcF.orange), cfDot(650, 78, fcF.amber),
              cfTxt(550, 60, 'alloy: guests ride the track as bumps', 12.5, fcF.ink),
              cfTxt(550, 118, 'rows climb or lock; hardness rises', 12, cfF_mid()),
              cfArrow(360, 90, 412, 90, fcF.orange, 2),
              cfTxt(380, 165, 'guests on lattice sites = substitutional (brass) · guests in the gaps = interstitial (steel)', 12.5, fcF.ink),
              cfTxt(380, 205, 'same sea, edited lattice: glide for the wire, bumps for the hammer', 12.5, fcF.ink),
            ]) }] },
      ] },
    ] },
  ],
}

function cfF_mid(): string { return fcF.mid }
function cfF_tealInk(): string { return fcF.tealInk }
function cfF_amber(): string { return fcF.amber }
function cfF_orange(): string { return fcF.orange }
function cfF_teal(): string { return fcF.teal }
