import type { Lesson } from '../../../src/data/library/types'

// Seat 5.5 · 'Hydrogen's Weak Glue' · helper family G (fcG / fcG2 / fchemG / cg*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fcG = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fcG2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fchemG = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const cgTxt = (x: number, y: number, s: string, size = 13, color = fcG.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fcG2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const cgLine = (x1: number, y1: number, x2: number, y2: number, color = fcG.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const cgBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const cgCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const cgArrow = (x1: number, y1: number, x2: number, y2: number, color = fcG.ink, w = 1.8): string =>
  cgLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const cgDot = (cx: number, cy: number, fill = fcG.teal): string => cgCircle(cx, cy, 4, fill)

/* Figure B geometry: four bp bars from baseline y=340, px-per-K = 240/373. */
const bpH = (v: number): number => v * 240 / 373
const bpX = (i: number): number => 90 + i * 170

export const lessonFchem505: Lesson = {
  id: 'fchem-hydrogen-glue',
  number: '5.5',
  title: 'Hydrogen\u2019s Weak Glue',
  concepts: ['hydrogen bond', 'intermolecular force', 'intramolecular hydrogen bond', 'donor', 'acceptor', 'lone pair', 'electronegativity', 'boiling-point anomaly', 'surface tension', 'ice lattice'],
  objectives: [
    'Locate the hydrogen bond BETWEEN molecules: the H already dressed to one electronegative partner (O, N or F) leaves a bare positive tip that a lone pair on a neighbouring molecule can embrace',
    'Price the glue honestly: 10-40 kJ/mol against the covalent O-H bond\u2019s 463 — weak per bond, mighty in crowds',
    'Read the group-16 boiling-point ladder H₂O 373 > H₂Te 271 > H₂Se 232 > H₂S 213 K as the anomaly it is — the LIGHT hydride boils HIGHEST — and run the same read on group 17 (HF 293 > HI 237 > HBr 207 > HCl 188, the +105 K HF gap) and the group-15 taster (NH₃ 240 > PH₃ 186)',
    'Count ice\u2019s four hydrogen bonds per water — 2 donated from its own H atoms + 2 accepted on its lone pairs — and connect the open tetrahedral lattice to ice\u2019s density 0.93 against water\u2019s 1.00',
    'Classify bridges as intra- or intermolecular through the o-nitrophenol versus p-nitrophenol register, and name the daily consequences (surface tension, mixing, DNA\u2019s pairs) the glue buys',
  ],
  prerequisites: ['fchem-covalent-ledger'],
  sources: ['ncert-class11-chem-bonding', 'jdlee-concise-inorganic'],
  blocks: [

    /* -------------------------------------------------------------- */
    /* Section 1 · The Glue Between Molecules                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Glue Between Molecules' },
    { kind: 'para', text: 'Every bond this chapter has priced so far lives INSIDE a particle: the ionic network\u2019s +/− lattice, the covalent pair parked between two atoms, the metal\u2019s core-to-sea web. But the world you live in is full of particles sitting BESIDE one another — water molecules crowding in a glass, ethanol molecules mixing with water, one DNA strand hugging its partner — and something must hold THOSE arrangements together. The between-molecules attractions are the intermolecular forces, and they are feeble cousins of the bonds inside: melt ice or boil water and every covalent O-H bond inside every molecule survives untouched — only the BETWEEN-molecule glue gives way. That division of labour is this lesson\u2019s first fact: boiling water breaks no chemical bond at all. The strongest member of the intermolecular family is the hydrogen bond, and it is strong enough — barely — to organise the matter of life.' },
    { kind: 'para', text: 'The hydrogen bond\u2019s mechanism is a three-body story, and every word matters. Body one: a hydrogen atom already bonded COVALENTLY to a small, strongly electronegative atom — oxygen, nitrogen or fluorine are the only three that qualify. The electronegative partner pulls the shared pair hard toward itself (the ΔEN bookkeeping of lesson 5.3: H-O 1.4, H-N 0.9, H-F 1.9), leaving the hydrogen — a bare proton wearing almost no electron clothes — with a pronounced positive tip. Body two: a LONE PAIR on the electronegative atom of a NEIGHBOURING molecule — oxygen, nitrogen or fluorine again, sitting exposed on the molecule\u2019s outside. Body three: the embrace itself — the bare H tip of molecule one nestles into the lone pair of molecule two, and an electrostatic attraction closes the gap. That attraction IS the hydrogen bond: donor (the X-H side) to acceptor (the lone-pair side), drawn as a dashed bridge in every diagram this lesson ships.' },
    { kind: 'para', text: 'Now the price tag, and the honesty it demands. A single hydrogen bond carries roughly 10-40 kJ/mol — against the covalent O-H bond\u2019s 463 kJ/mol, roughly a tenth to a twentieth of the strength. Weak, per bond. But the glue\u2019s power was never in single bonds; it is in CROWDS. One water molecule can grip several neighbours at once (section 3 counts exactly four in ice), a mole of water runs bonds by the mole, and the summed embrace is what holds oceans together and proteins folded. Figure A draws the canonical two-molecule bridge with donor and acceptor marked: follow the dashed line and you are looking at the single most consequential weak interaction in science. The figure\u2019s dashed bridge is deliberately thinner than any covalent line — the drawing itself keeps the strength register honest.' },
    { kind: 'figure', caption: 'The water dimer, the glue\u2019s minimal unit: the H of the left water (donor, covalently dressed to its own O) embraces a lone pair on the right water\u2019s O (acceptor). The dashed bridge is the hydrogen bond — 10-40 kJ/mol against the covalent O-H\u2019s 463. Both O atoms keep their lone pairs drawn; the bridge never breaks either covalent bond.', svg: fchemG(760, 400, 'Water dimer hydrogen bond: left water donates one H to a lone pair on the right water oxygen, dashed bridge between them, lone pairs drawn as dot pairs, covalent bonds solid', [
        cgTxt(380, 28, 'the glue between molecules: donor H → acceptor lone pair', 14, fcG.tealInk),
        cgTxt(380, 48, 'the covalent bonds stay solid; the dashed bridge is the hydrogen bond', 12, fcG.mid),
        cgCircle(235, 205, 30, fcG.panel, fcG.teal, 2.5),
        cgTxt(235, 212, 'O', 17, fcG.ink, 'middle', '700'),
        cgLine(258, 190, 300, 155, fcG.ink, 2.4),
        cgCircle(308, 149, 12, fcG.white, fcG.ink, 1.6),
        cgTxt(308, 154, 'H', 12.5, fcG.ink, 'middle', '700'),
        cgLine(212, 190, 175, 152, fcG.ink, 2.4),
        cgCircle(167, 146, 12, fcG.white, fcG.ink, 1.6),
        cgTxt(167, 151, 'H', 12.5, fcG.ink, 'middle', '700'),
        cgDot(215, 175, fcG.teal), cgDot(227, 168, fcG.teal),
        cgDot(248, 240, fcG.teal), cgDot(236, 247, fcG.teal),
        cgTxt(235, 272, 'donor water', 12.5, fcG.tealInk, 'middle', '700'),
        cgTxt(235, 292, '2 lone pairs kept, 2 H to give', 12, fcG.mid),
        cgCircle(475, 205, 30, fcG.panel, fcG.orange, 2.5),
        cgTxt(475, 212, 'O', 17, fcG.ink, 'middle', '700'),
        cgLine(498, 190, 540, 155, fcG.ink, 2.4),
        cgCircle(548, 149, 12, fcG.white, fcG.ink, 1.6),
        cgTxt(548, 154, 'H', 12.5, fcG.ink, 'middle', '700'),
        cgLine(452, 190, 415, 152, fcG.ink, 2.4),
        cgCircle(407, 146, 12, fcG.white, fcG.ink, 1.6),
        cgTxt(407, 151, 'H', 12.5, fcG.ink, 'middle', '700'),
        cgDot(513, 232, fcG.teal), cgDot(523, 222, fcG.teal),
        cgDot(440, 240, fcG.teal), cgDot(452, 247, fcG.teal),
        cgTxt(475, 272, 'acceptor water', 12.5, fcG.orange, 'middle', '700'),
        cgTxt(475, 292, 'the embraced lone pair does the gripping', 12, fcG.mid),
        cgLine(320, 149, 435, 196, fcG.amber, 2.6, '7 5'),
        cgTxt(377, 122, 'the hydrogen bond (dashed)', 12.5, fcG.amber),
        cgTxt(377, 330, '10-40 kJ/mol across this bridge — vs 463 inside each covalent O-H', 12.5, fcG.ink),
        cgTxt(380, 376, 'boiling water breaks bridges like this one — never the solid O-H lines', 12.5, fcG.tealInk),
      ]) },
    { kind: 'image', src: '/figures/foundation-chemistry/fchem-5-5-strider.webp', alt: 'A water strider insect standing on the surface of a pond, its legs dimpling the water skin without breaking through — surface tension in action, the collective pull of countless hydrogen-bonded water molecules', caption: 'The water strider walks on a pond the way the glue predicts: every leg sits on a skin of water molecules gripped to their neighbours by hydrogen bonds in crowds — the collective strength of weak bridges made visible.' },
    { kind: 'para', text: 'The strider in the photograph above is the register\u2019s daily receipt. Each of its legs rests on a "skin" that forms because surface water molecules grip their neighbours sideways, pulling the surface taut — the same collective grip that rounds a dripping tap into beads. One weak bond could never hold an insect; billions gripping sideways at once hold it effortlessly. Keep the two scales separate in your head — weak per bridge, mighty per crowd — and the whole lesson follows. The misread to pre-kill here, before it forms: the hydrogen bond does NOT break or replace the covalent O-H bonds inside any molecule. The water molecule survives every bridge intact; the glue works strictly BETWEEN molecules (with one elegant exception, section 4\u2019s intramolecular fold) and never rewrites their insides.' },

    /* -------------------------------------------------------------- */
    /* Section 2 · The Water Anomaly                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Water Anomaly' },
    { kind: 'para', text: 'Boiling points across a family of similar hydrides should climb smoothly with molecular mass — bigger electron clouds, stronger between-molecule attractions, higher boil. Group 16 obliges for three of its four members: H₂Te boils at 271 K, H₂Se at 232 K, H₂S at 213 K — a strictly rising (downward in mass) staircase. Then water shatters the pattern: H₂O, the LIGHTEST hydride of the family, boils at 373 K — a hundred degrees and more above the trend line, above every heavier sibling. Figure B draws the four bars and marks the anomaly: water\u2019s bar towers where it should sink lowest. The counterfactual makes the stakes vivid: extrapolate the S-to-Se-to-Te staircase back to water\u2019s mass and the trend predicts a boil near 200 K — below H₂S\u2019s 213. Without the glue, water would boil far below room temperature and the liquid-water register — oceans, blood, rain, the whole biosphere\u2019s solvent — would not exist.' },
    { kind: 'figure', caption: 'The group-16 boiling-point ladder: H₂S 213, H₂Se 232, H₂Te 271 K climb with mass as the trend expects — then H₂O at 373 K towers 160 K above the next sibling, the lightest hydride boiling HIGHEST. The anomaly badge marks the glue\u2019s work.', svg: fchemG(760, 450, 'Group 16 boiling point ladder: four bars, H2S 213 K, H2Se 232 K, H2Te 271 K, H2O 373 K with an anomaly badge on the water bar', [
        cgTxt(380, 28, 'the group-16 ladder: mass climbs, then water breaks the rule', 14, fcG.tealInk),
        cgTxt(380, 48, 'three bars obey the trend; the lightest hydride towers 160 K above the next', 12, fcG.mid),
        cgLine(50, 340, 700, 340, fcG.mid, 2),
        cgBox(bpX(0), 340 - bpH(213), 100, bpH(213), fcG.panel, fcG.amber, 4),
        cgTxt(bpX(0) + 50, 340 - bpH(213) - 12, '213 K', 12.5, fcG.ink),
        cgBox(bpX(1), 340 - bpH(232), 100, bpH(232), fcG.panel, fcG.amber, 4),
        cgTxt(bpX(1) + 50, 340 - bpH(232) - 12, '232 K', 12.5, fcG.ink),
        cgBox(bpX(2), 340 - bpH(271), 100, bpH(271), fcG.panel, fcG.amber, 4),
        cgTxt(bpX(2) + 50, 340 - bpH(271) - 12, '271 K', 12.5, fcG.ink),
        cgBox(bpX(3), 340 - bpH(373), 100, bpH(373), fcG.panel2, fcG.orange, 4),
        cgTxt(bpX(3) + 50, 340 - bpH(373) - 12, '373 K', 12.5, fcG.ink),
        cgTxt(bpX(0) + 50, 362, 'H₂S', 13, fcG.ink, 'middle', '700'),
        cgTxt(bpX(1) + 50, 362, 'H₂Se', 13, fcG.ink, 'middle', '700'),
        cgTxt(bpX(2) + 50, 362, 'H₂Te', 13, fcG.ink, 'middle', '700'),
        cgTxt(bpX(3) + 50, 362, 'H₂O', 13, fcG.ink, 'middle', '700'),
        cgTxt(bpX(0) + 50, 384, 'mass 34', 12, fcG.mid),
        cgTxt(bpX(1) + 50, 384, 'mass 79', 12, fcG.mid),
        cgTxt(bpX(2) + 50, 384, 'mass 128', 12, fcG.mid),
        cgTxt(bpX(3) + 50, 384, 'mass 18 — the lightest', 12, fcG.mid),
        cgCircle(726, 150, 28, fcG.white, fcG.orange, 2.4),
        cgTxt(726, 146, 'the', 12, fcG.orange, 'middle', '700'),
        cgTxt(726, 161, 'glue', 12, fcG.orange, 'middle', '700'),
        cgTxt(380, 424, 'without the glue the trend predicts a boil near 200 K — no liquid water register at all', 12.5, fcG.ink),
      ]) },
    { kind: 'para', text: 'Why water, and why only water? Because among the group-16 hydrides only water\u2019s hydrogens hang on an oxygen small and electronegative enough to run the glue hard — each molecule donating two H-bonds and accepting two more on its lone pairs, gripping a crowd instead of a neighbour. The same story re-runs across the periodic table\u2019s other glue-capable families. Group 17: the ladder HF 293 > HI 237 > HBr 207 > HCl 188 K runs DOWNWARD with mass for three members, and then HF — lightest of all — towers 105 K above its own trend (293 against the extrapolated ≈188-200). Group 15 gives the taster: NH₃ boils at 240 K against PH₃\u2019s 186, the same lightest-member bump, gentler because nitrogen carries just one lone pair and donates fewer bridges. Three families, three anomalies, one cause: N, O and F are the only atoms small enough AND electronegative enough to run the glue — the ΔEN register (H-F 1.9, H-O 1.4, H-N 0.9) draws the qualification line, and chlorine\u2019s H-Cl at 0.9-equivalent grip but big, diffuse Cl lone pairs explains why HCl stays on the plain trend.' },
    { kind: 'para', text: 'The exam-facing read compresses to one discipline: WHEN you see a hydride boiling-point ladder, check two things in order. First, which member is the lightest — it should boil LOWEST if only mass mattered. Second, does it sit ABOVE the trend instead? If yes, the glue is running, and the explanation names the mechanism (bare H tips embracing lone pairs) plus the qualification (small, electronegative partner atoms: N, O, F only). If the ladder shows no anomaly — HCl against HI, or CH₄ against the heavier alkanes — the answer says so honestly: no glue-capable partner, mass trend rules. The anomaly is not decoration on the ladder; it is the single sharpest evidence the intermolecular family exists at all, and examiners know it.' },
    { kind: 'callout', tone: 'exam', title: 'The bp-ladder classics, and how they are asked', text: 'Three shapes cover the register. (1) THE ANOMALY READ: given the group-16 ladder (373/271/232/213), explain why water — lightest — boils highest; the earning answer names hydrogen bonding AND the counterfactual (≈200 K without it, no liquid water). (2) THE GAP ARITHMETIC: quote the +105 K HF gap (293 against HCl\u2019s 188) and attribute it to F\u2019s smallness and electronegativity. (3) THE QUALIFICATION QUESTION: why HF and H₂O yes but HCl no — N, O, F only; small AND electronegative; chlorine\u2019s lone pairs are big and diffuse. Every shape is the same mechanism wearing a different ladder; practise the numbers until the ladders are reflex.' },

    /* -------------------------------------------------------------- */
    /* Section 3 · Ice: the Glue at Work                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Ice: the Glue at Work' },
    { kind: 'para', text: 'Freeze water and the glue reveals its architecture. Each water molecule owns exactly four grip-points: TWO hydrogen atoms to donate (each H a bare tip) and TWO lone pairs on its oxygen to accept with. In ice, every molecule uses all four — each water hydrogen-bonded to FOUR neighbours, two through its own hydrogens and two through its lone pairs — and the geometry the four directions impose is tetrahedral, the lone pairs pushing the bond frame into the 109-degree-class arrangement lesson 5.3\u2019s VSEPR work already taught. The result is an OPEN lattice: a crystal full of six-sided channels, every molecule holding its neighbours at arm\u2019s length because the four bridges demand the space. Figure C draws the fragment and the census — count any molecule\u2019s dashed bridges in the drawing and the total is four, 2+2, exactly as the census demands.' },
    { kind: 'para', text: 'The open lattice has a measurable consequence, and it is one of chemistry\u2019s famous numbers: ice floats. The rigid four-bridge network holds the molecules FARTHER apart than the rowdy, partially-collapsed arrangement liquid water keeps at the same temperature — density of ice 0.93 g/cm³ against water\u2019s 1.00. Water is one of the very few substances whose SOLID is less dense than its liquid, and the consequences run the biosphere: lakes freeze from the TOP, the floating ice lid insulates the water beneath, and the winter lake bottom stays liquid at 4 degrees — fish survive; the ecosystem\u2019s solvent never locks solid from the floor up. Melt the ice and the lattice partially collapses — the 2+2 bridges loosen, molecules slip into the open channels, and the liquid DENSIFIES (the maximum-density register near 4 °C, one line here — the deeper structure belongs to the physical book). The glue built the openness; melting merely unbuilt it.' },
    { kind: 'figure', caption: 'The ice lattice fragment: the central water holds FOUR dashed bridges \u2014 2 donated through its own H atoms (the small circles mid-bridge) and 2 accepted on its lone pairs \u2014 the open tetrahedral network full of channels. The density chips read the consequence: ice 0.93 g/cm\u00b3 against water 1.00 \u2014 the solid floats.', svg: fchemG(760, 470, 'Ice lattice fragment: a central water molecule with four dashed hydrogen bond bridges to four neighbouring water molecules, two bridges carrying the donated hydrogen circles, density chips showing ice 0.93 against water 1.00', [
        cgTxt(380, 28, 'ice: the glue\u2019s architecture \u2014 four bridges per water, 2 donated + 2 accepted', 14, fcG.tealInk),
        cgTxt(380, 48, 'the tetrahedral frame opens channels; the open crystal floats on its own melt', 12, fcG.mid),
        cgCircle(380, 210, 26, fcG.panel, fcG.orange, 2.4),
        cgTxt(380, 216, 'O', 15, fcG.ink, 'middle', '700'),
        cgCircle(190, 130, 26, fcG.panel, fcG.teal, 2.2),
        cgTxt(190, 136, 'O', 15, fcG.ink, 'middle', '700'),
        cgCircle(570, 130, 26, fcG.panel, fcG.teal, 2.2),
        cgTxt(570, 136, 'O', 15, fcG.ink, 'middle', '700'),
        cgCircle(190, 300, 26, fcG.panel, fcG.teal, 2.2),
        cgTxt(190, 306, 'O', 15, fcG.ink, 'middle', '700'),
        cgCircle(570, 300, 26, fcG.panel, fcG.teal, 2.2),
        cgTxt(570, 306, 'O', 15, fcG.ink, 'middle', '700'),
        cgLine(362, 190, 216, 146, fcG.amber, 2.4, '7 5'),
        cgCircle(300, 172, 9, fcG.white, fcG.ink, 1.4),
        cgTxt(300, 176, 'H', 10.5, fcG.ink, 'middle', '700'),
        cgLine(398, 190, 544, 146, fcG.amber, 2.4, '7 5'),
        cgCircle(460, 172, 9, fcG.white, fcG.ink, 1.4),
        cgTxt(460, 176, 'H', 10.5, fcG.ink, 'middle', '700'),
        cgLine(362, 228, 216, 282, fcG.amber, 2.4, '7 5'),
        cgLine(398, 228, 544, 282, fcG.amber, 2.4, '7 5'),
        cgTxt(75, 90, 'donated: the central water\u2019s own H rides each upper bridge', 12, fcG.mid, 'start'),
        cgTxt(75, 380, 'accepted: its 2 lone pairs grip the lower bridges', 12, fcG.mid, 'start'),
        cgTxt(380, 245, 'the central water', 12, fcG.orange),
        cgTxt(380, 340, '4 bridges per water \u2014 the census 2 + 2 \u2014 each neighbour held at arm\u2019s length', 12.5, fcG.orange, 'middle', '700'),
        cgTxt(380, 364, 'the open tetrahedral lattice full of channels', 12, fcG.mid),
        cgBox(80, 396, 270, 40, fcG.paper, fcG.sep, 8),
        cgTxt(215, 421, 'ice: 0.93 g/cm\u00b3 \u2014 floats', 12.5, fcG.tealInk, 'middle', '700'),
        cgBox(410, 396, 270, 40, fcG.paper, fcG.sep, 8),
        cgTxt(545, 421, 'water: 1.00 g/cm\u00b3 \u2014 denser', 12.5, fcG.ink, 'middle', '700'),
        cgTxt(380, 458, 'lakes freeze from the top; the lid insulates the living water beneath', 12.5, fcG.ink),
      ]) },
    { kind: 'callout', tone: 'insight', title: 'Weak but collective — the lesson\u2019s one-line spine', text: 'No single hydrogen bond (10-40 kJ/mol) can fight a covalent O-H (463) and win; no crowd of them can be beaten by anything the molecular world owns. Four bridges per molecule organise ice into an open lattice that floats on its own melt; a pond\u2019s worth of sideways grips carries an insect; three families\u2019 boiling ladders bend 100 K out of line. Whenever a question asks "how can something SO weak matter SO much", the answer is the census: weak per bridge, multiplied by bridges per molecule, multiplied by molecules per mole.' },

    /* -------------------------------------------------------------- */
    /* Section 4 · Inside versus Between                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Inside versus Between' },
    { kind: 'para', text: 'The bridge\u2019s home is usually BETWEEN molecules — but one elegant exception proves the mechanism by breaking the rule: the INTRAMOLECULAR hydrogen bond, where donor and acceptor sit on the SAME molecule. The textbook pair is the two nitrophenols — near-identical molecules differing only in WHERE the nitro group sits. In o-nitrophenol (ortho: adjacent), the OH\u2019s hydrogen sits close enough to reach the nitro group\u2019s OWN oxygen: the H bridges two atoms of one molecule, closing a six-membered chelation ring — the glue folded inside, gripping nobody else. In p-nitrophenol (para: opposite corner), the OH and the nitro face sit too far apart for any internal reach; the molecule\u2019s H instead bridges the NEXT molecule\u2019s atoms — the glue working outward in the standard intermolecular way. Same formula-adjacent structures, same bond types inside, one bridge redirected.' },
    { kind: 'para', text: 'The consequences are measurable and examinable at school depth, and the direction is the point: o-nitrophenol, its grip folded inward, offers its neighbours almost nothing — molecules slide apart easily, so it is the MORE volatile of the pair and rides steam distillation (the classroom separation where the o-form carries over with the vapour while the p-form stays behind, its intermolecular bridges gripping it into the pot). p-Nitrophenol, gripping outward, packs tighter, boils higher, dissolves differently. One bridge\u2019s redirection — inside versus outside — flips a whole separation behaviour, which is why the pair is the register\u2019s favourite exam contrast. Figure D (in the solutions) draws the two arrangements side by side; learn to DRAW the distinction, not just quote it.' },
    { kind: 'para', text: 'The glue\u2019s daily register, honestly summarised: water\u2019s high surface tension (the strider\u2019s skin, the bead\u2019s roundness); alcohol-and-water mixing freely in all proportions (the two glues interlock); DNA\u2019s two strands pairing (each bridge weak, the summed grip precise enough to unzip for copying and re-zip intact); protein folding, soap\u2019s work, the dew on morning grass — all the same bridges at different scales. And the register closes with the discipline this chapter keeps teaching: the glue is BETWEEN-particle bookkeeping, never INSIDE-particle chemistry. Water boiled stays water; ice melted stays H₂O; DNA unzipped stays paired. No covalent ledger changes under the glue\u2019s influence — which is exactly what makes the glue a bonding CHAPTER\u2019s closing instrument rather than a chemistry of new substances.' },
    { kind: 'callout', tone: 'warn', title: 'The misread that costs the glue marks', text: 'MISREAD: "the hydrogen bond breaks the covalent O-H and forms a new bond instead." It does nothing of the sort — the covalent O-H line survives at full strength (463 kJ/mol, unchanged); the bridge is an ADDITIONAL, weaker (10-40) attraction running from that already-dressed H to a NEIGHBOUR\u2019s lone pair. Boiling water, melting ice, unzipping DNA: every glue event breaks BRIDGES only. If an answer implies the molecule itself is altered, the marks are gone — the glue works strictly between particles (the o-nitrophenol fold being the one sanctioned exception, and even there no covalent line breaks).' },
    { kind: 'callout', tone: 'historical', title: 'One line of history', text: 'The glue that makes life\u2019s solvent liquid was controversial well into the twentieth century — chemists argued over whether water\u2019s strange numbers (the 373 K boil, the floating ice, the 4 °C density peak) needed a new interaction at all; the hydrogen-bond picture won because it explained ALL THREE with one mechanism, and biology\u2019s whole architecture — from DNA\u2019s paired strands to protein folds — turned out to be written in it.' },

    /* -------------------------------------------------------------- */
    /* Section 5 · Reading the Glue Like a Chemist                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Reading the Glue Like a Chemist' },
    { kind: 'para', text: 'Three worked reads, each a full walk of one skill. READ ONE — PREDICT THE BOILING LADDER: given the hydrides H₂O, H₂S, H₂Se and H₂Te unranked, order them by boiling point and justify. The mass instinct ranks them H₂Te > H₂Se > H₂S > H₂O — and gets three of four right but the medal wrong. The glue-corrected read: mass ranks the middle three (271 > 232 > 213), then the glue lifts the lightest member ABOVE them all (373) because only oxygen among the four is small and electronegative enough to run bridges. The discipline: mass FIRST as the baseline trend, glue SECOND as the correction, qualification (N, O, F) THIRD as the reason the correction applies here and not to H₂S. Three steps, one ladder, every mark earned.' },
    { kind: 'para', text: 'READ TWO — THE GAP ARITHMETIC: the group-17 register asks how far HF sits above its own trend, and the answer is pure subtraction on the pinned ladder. HF boils at 293 K; HCl — the next member, beyond glue\u2019s reach — boils at 188 K. The gap is $293 - 188 = +105$ K, and the honest attribution runs: fluorine is the most electronegative element on the map (4.0 against chlorine\u2019s 3.0, the pinned ΔEN H-F 1.9), the smallest atom that runs the glue, so HF\u2019s bridges are the strongest in the whole register — strong enough that HF, a molecule of mass 20, boils ABOVE water\u2019s heavier H₂S-neighbours\u2019 territory and 105 K over its own family trend. The read teaches the arithmetic AND its limit: the +105 K is a direction chip measured against the family\u2019s own trend line, not a conversion factor for anything else.' },
    { kind: 'para', text: 'READ THREE — CLASSIFY THE BRIDGE: a structure shows an H sitting between two electronegative atoms. Intra or inter? The machine: find the PARTICLE boundary first. If donor and acceptor atoms belong to the SAME molecule — the o-nitrophenol arrangement, H bridging its own OH\u2019s O to its own nitro-O — the bridge is intramolecular, the grip folded inward, volatility UP. If the two atoms belong to DIFFERENT molecules — water\u2019s dimer, ice\u2019s lattice, DNA\u2019s paired strands, p-nitrophenol\u2019s outward reach — the bridge is intermolecular, the grip collective, cohesion UP and volatility DOWN. Then state the consequence the classification predicts (intra: more volatile, steam-distillable; inter: tighter packing, higher boil). Boundary first, name second, consequence third — the three-step read turns any bridge diagram into marks.' },
    { kind: 'example', title: 'Worked example: the full glue audit of HF versus HCl', steps: [
      'Draw both molecules\u2019 working faces: HF is H dressed to F (ΔEN 1.9 — the strongest H-tip in the register); HCl is H dressed to Cl (grip weaker, and Cl\u2019s lone pairs big and diffuse).',
      'Run the qualification: F is small AND electronegative — glue-capable; Cl, though electronegative enough to polarise, is too large and diffuse to concentrate charge at a lone pair — glue effectively off for HCl\u2019s ladder position.',
      'Predict the ladders: group 17 runs DOWN with mass (HI 237 > HBr 207 > HCl 188) for the glueless three; HF lifts ABOVE the trend at 293 — the anomaly member.',
      'Do the gap arithmetic: $293 - 188 = +105$ K — the size of the glue\u2019s lift on the family\u2019s own scale.',
      'State the consequence honestly: HF\u2019s bridges raise its boil, its acidity register\u2019s quirks and its hydrogen-fluoride dangers alike — one mechanism, several ledgers; the school-depth promise stops at the boiling-point read.',
    ] },

    { kind: 'heading', text: 'Crowds, Not Singles: How Weak Bridges Build Strong Stuff' },
    { kind: 'para', text: 'Before the anomaly section, stop on the number that makes the whole lesson possible: one hydrogen bond carries 10 to 40 kJ/mol \u2014 the covalent O\u2013H bond inside the same molecule carries 463. The glue is an order of magnitude weaker than any proper bond, and that weakness is not a defect; it is the design. Because each bridge is cheap to make and cheap to break, water can rearrange its grip millions of times a second, flowing, spilling, and welcoming every polar guest. And because the bridges come in CROWDS \u2014 each water molecule gripping several neighbours at once \u2014 the crowd\u2019s total invoice is enormous. Singly the glue is a whisper; by the crowd it is a shout, and every consequence this lesson teaches is the shout priced in boiling points and densities.' },
    { kind: 'table', caption: 'The two hydride ladders side by side \u2014 the anomaly rides the top row of both', head: ['Hydride (group 16)', 'bp (K)', 'Hydride (group 17)', 'bp (K)'], rows: [
      ['H\u2082O', '373', 'HF', '293'],
      ['H\u2082Te', '271', 'HI', '237'],
      ['H\u2082Se', '232', 'HBr', '207'],
      ['H\u2082S', '213', 'HCl', '188'],
    ] },
    { kind: 'para', text: 'Read the table one row at a time and the anomaly stops being a curiosity and becomes a signature. Below the top row, both ladders descend smoothly as the molecules lighten \u2014 H\u2082Te 271 down to H\u2082S 213, HI 237 down to HCl 188 \u2014 exactly what mass-and-electrons boiling physics predicts. Then the top rows snap the pattern: the LIGHTEST hydride of each family boils HIGHEST, water at 373 and HF at 293. The break is the glue\u2019s fingerprint: only the top-row hydrides partner their hydrogens with the small, greedy atoms \u2014 O at 3.5 and F at 4.0 on the electronegativity register \u2014 so only the top rows grow crowds of bridges. The anomaly is not water being strange; it is the glue being counted.' },
    { kind: 'callout', tone: 'insight', title: 'Why the anomaly sits at the top', text: 'Ask the question the exam actually asks: why the LIGHTEST hydride? The polarity pull does the answering. Fluorine\u2019s 4.0 against hydrogen\u2019s 2.1 leaves H almost bare (a \u0394EN of 1.9, the chapter\u2019s largest outside the ionic pairs), oxygen\u2019s 3.5 leaves it nearly as bare (1.4), nitrogen\u2019s 3.0 next (0.9) \u2014 and the bare, +polarised hydrogen is exactly the rider the lone-pair bridge wants. The heavier cousins pair hydrogen with sulfur (2.5) and chlorine\u2019s neighbours down the family, where the pull thins and the bridges stop forming. Small and greedy at the top, roomy and lax below: the anomaly rides where the polarity is.' },
    { kind: 'heading', text: 'Melting versus Boiling: Two Different Escapes' },
    { kind: 'para', text: 'Here is a distinction the lesson\u2019s registers make easy to miss and easy to fix once seen: melting and boiling are two DIFFERENT escapes from the glue, priced differently because they break different amounts of it. Melting ice into liquid water loosens the crowd \u2014 some bridges let go, the scaffold collapses into a fluid, but most water molecules in the liquid still grip several neighbours most of the time; the glue survives melting in a loosened form. Boiling is the total escape: single water riders tear completely out of the crowd, paying for every bridge they held. That is why the boiling register of a hydrogen-bonded liquid moves so dramatically when the glue appears (the +105 K HF gap, the water anomaly) while melting registers move far more gently \u2014 the melt only renovates the crowd, the boil auctions it.' },
    { kind: 'para', text: 'The same two-escape logic explains the kitchen at a glance. Warm a kettle and the crowd at the surface never stops gripping \u2014 right up to 373 K, where single riders can tear free faster than the crowd re-grips, and the boil begins. Chill the same water and the crowd tightens into the ice scaffold at 273 K without ANY rider leaving the liquid \u2014 freezing is a re-architecture, not an escape. And the steam that leaves a boiling kettle is the one state with no bridges at all: single H\u2082O units flying free, which is why steam must be cooled enormously before it re-enters the crowd \u2014 the glue it regains is the burn\u2019s hidden price.' },
    { kind: 'example', title: 'READ FOUR \u2014 THE HF GAP AUDIT', steps: [
      'Set the no-glue model seat for HF: without bridges it should sit near its family\u2019s mass floor, at or below HCl\u2019s 188 K register.',
      'Place the measured register: HF boils at 293 K \u2014 the model seat misses by 293 \u2212 188 = 105 K.',
      'Audit the miss through the glue: HF\u2019s \u0394EN of 1.9 grows the densest bridge crowds in the family, and the crowd\u2019s invoice is exactly the 105 K.',
      'Cross-check the same audit on ammonia: NH\u2083 at 240 K against PH\u2083\u2019s 186 K floor \u2014 a +54 K gap on the weaker (0.9) polarity pull, precisely the ladder the dEN register ordered: F 1.9 > O 1.4 > N 0.9.',
    ] },
    { kind: 'example', title: 'READ FIVE \u2014 THE FREEZE-FROM-TOP LEDGER', steps: [
      'Carry the ice census into the pond: each water in the scaffold holds four bridges (two donated H, two accepted lone pairs), locking the molecules a fixed arm-span apart.',
      'Read the density receipt: the locked scaffold wastes space, so ice at 0.93 g/cm\u00b3 floats on water at 1.00 \u2014 the glue\u2019s architecture is the float.',
      'Follow the winter pond: the surface cools first, freezes first, and the floating ice LID insulates the water beneath \u2014 the pond freezes from the top down.',
      'Verdict: the fish keep their liquid winter under the lid \u2014 a whole ecosystem parked on the fact that 0.93 < 1.00, the census\u2019s quietest consequence and the glue\u2019s largest.',
    ] },
    { kind: 'callout', tone: 'exam', title: 'The two-word classifier', text: 'The unit\u2019s classifier deserves its exam drill: any bridge question is answered with INTRA or INTER first. Inside one molecule \u2014 o-nitrophenol\u2019s chelating grip \u2014 is intra; the bridge satisfies the molecule alone, so the molecules stay unacquainted and the crystal boils soft (the steam-distillation register this seat already banked). Between molecules \u2014 p-nitrophenol, water, HF, ammonia \u2014 is inter; each molecule grips its neighbours and the boiling register climbs. Write the classifier before any number: it decides the whole answer, and the numbers only follow it.' },
    { kind: 'para', text: 'One widening glance before the ledger closes, because the glue\u2019s reach honestly deserves it: the same bridge that lifts water\u2019s boiling point holds together the molecules of life. The rungs of the DNA ladder are hydrogen-bonded pairs \u2014 cheap enough to unzip for copying, strong enough (by crowd) to hold the code; the folded shapes of proteins are pinned by the same bridges along their backbones. Biology does not use a different chemistry \u2014 it uses THIS chapter\u2019s weakest glue, selected by census and polarity exactly as this lesson taught, repeated until the whisper becomes the loudest structure in the cell. Study-never-reproduce, but study-and-marvel: the water anomaly and the DNA rung are one idea.' },
    { kind: 'para', text: 'And the hand-off writes itself: chapter 6 will pour acids and bases into exactly this liquid \u2014 the glue-crowded, ion-welcoming water this lesson finally explained \u2014 and the ionic dress of lesson 5.2 will meet its payment plan there. When that happens you will already know why water is the universal stage: not because it is a passive liquid, but because it is the most actively hydrogen-bonded liquid a school syllabus can name. The glue priced every page of this seat; the next chapter simply spends the credit.' },
    { kind: 'para', text: 'The dEN register prices one last surprise worth naming before the ledger closes: water boils HIGHER than HF (373 against 293) even though HF carries the STRONGER individual bridge \u2014 its 1.9 polarity pull beats water\u2019s 1.4. The census resolves it. Each water molecule owns TWO donor hydrogens AND two acceptor lone pairs \u2014 the 2+2 census the ice section counted \u2014 so every molecule grips four neighbours at once, a full four-armed handshake. HF can only chain: each molecule offers one donor hydrogen and a few lone pairs, roughly two grips per molecule, and a chain is a thinner crowd than a web. Stronger bridge, thinner crowd against a weaker bridge, denser crowd \u2014 and the crowd wins. This is the unit\u2019s softest lesson said twice: counting the census beats admiring the strongest single grip, in ice, in liquid water, and in the exam answer.' },
    { kind: 'para', text: 'And the melt-versus-boil distinction earns its closing drill, because it is the lesson\u2019s most re-asked question in disguise. When a register moves a little \u2014 ice melting near where no-glue solvents melt \u2014 the escape only LOOSENED the crowd, and the glue survived into the liquid. When a register moves enormously \u2014 water\u2019s 373 against its model seat near 200, HF\u2019s 105 K gap \u2014 the escape BROKE the crowd entirely, and the invoice is the glue\u2019s. So the examiner\u2019s line \u201cexplain the difference between the melting and boiling behaviour\u201d is really asking one thing: which escape disrupts the bridges, and by how much of the crowd? Melt = renovate the crowd; boil = auction it. Two verbs, one census, full marks.' },

    { kind: 'heading', text: 'The Seat\u2019s Ledger, Closed' },
    { kind: 'para', text: 'What this lesson bought, line by line: the between-molecules family and its strongest member, the hydrogen bond — donor H-tip to acceptor lone pair, 10-40 kJ/mol against the covalent 463; the three family ladders (group 16: 373/271/232/213; group 17: 293/237/207/188 with the +105 K HF gap; group 15: NH₃ 240 > PH₃ 186) read as mass-trend-plus-glue-correction with the N-O-F qualification; ice\u2019s four-bridge census (2 donated + 2 accepted) and the open lattice that floats (0.93 against 1.00) freezing lakes from the top; the intramolecular fold — o-nitrophenol inward, p-nitrophenol outward — and the volatility consequence; and the three worked reads turning ladders, gaps and bridge diagrams into marks. The chapter now owns all four of its dressings — ionic, covalent, metallic and the glue between — and the review seat walks every register once more before the book\u2019s next chapter opens.' },

    { kind: 'quiz', items: [
      { q: 'The hydrogen bond forms when…', options: ['a hydrogen molecule shares an electron pair with another molecule', 'an H already covalently bonded to O, N or F is attracted to a lone pair on a neighbouring molecule', 'two hydrogen atoms transfer electrons to oxygen', 'any two molecules with hydrogens attract each other equally'], answer: 1, explain: 'The mechanism needs BOTH conditions: the H already dressed to a small electronegative partner (the bare-tip donor) AND an exposed lone pair to receive it (the acceptor). Plain H₂ molecules or hydrogens on carbon carry no such tips — option D is the every-hydrogen misread the qualification kills.' },
      { q: 'H₂O boils at 373 K while the heavier H₂S boils at 213 K. The correct explanation is…', options: ['water\u2019s covalent O-H bonds are stronger than H₂S\u2019s, so it boils harder', 'oxygen runs hydrogen bonds between molecules, so a crowd of extra bridges must be broken before water boils', 'water is lighter, and light things boil higher', 'sulfur\u2019s lone pairs are smaller than oxygen\u2019s'], answer: 1, explain: 'Boiling breaks BETWEEN-molecule bridges only — the covalent O-H lines survive untouched (killing option A, the classic misread). Water\u2019s O runs the glue; H₂S\u2019s S does not qualify; so water pays the extra bridge-breaking bill at 373 K against the mass trend\u2019s ≈200 K prediction. Lightness alone would put water BELOW H₂S, never above.' },
      { q: 'Ice floats on water because…', options: ['ice contains trapped air bubbles by definition', 'ice\u2019s covalent bonds stretch when frozen', 'cold water sinks, so ice must rise', 'hydrogen bonds in ice are stronger than in water, pushing molecules apart into an open lattice of lower density 0.93 against 1.00'], answer: 3, explain: 'The four-bridge census (2 donated + 2 accepted) locks each water into the open tetrahedral lattice — molecules held at arm\u2019s length, density 0.93 g/cm³ against the liquid\u2019s 1.00. Melt the lattice and bridges loosen, molecules slip into the channels, the liquid densifies. The floating lid is the glue\u2019s architecture, not trapped air.' },
      { q: 'Which hydride shows the EXAM-QUOTED family gap of +105 K, and against which member is it measured?', options: ['HF \u2014 293 against HCl\u2019s 188', 'H\u2082O \u2014 373 against H\u2082S\u2019s 213', 'NH\u2083 \u2014 240 against PH\u2083\u2019s 186', 'HI \u2014 237 against HBr\u2019s 207'], answer: 0, explain: 'The pinned gap arithmetic: HF 293 \u2212 HCl 188 = +105 K \u2014 the exam\u2019s quoted family gap, earned by fluorine\u2019s extreme electronegativity (\u0394EN 1.9, the map\u2019s strongest H-tips). Water\u2019s lift is larger in absolute K but the REGISTER\u2019S quoted gap is HF\u2019s +105 against its own next member.' },
      { q: 'o-Nitrophenol steam-distils while p-nitrophenol stays in the pot. The mechanism is\u2026', options: ['p-nitrophenol is heavier, and mass alone decides volatility', 'o-nitrophenol\u2019s covalent bonds are weaker', 'o-nitrophenol\u2019s bridge folds INSIDE its own molecule (intramolecular), leaving little grip for neighbours \u2014 it volatilises easily; p-nitrophenol grips OUTWARD (intermolecular) and packs tight', 'both form identical intermolecular bridges; the difference is impurity'], answer: 2, explain: 'One bridge redirected: the ortho arrangement puts the nitro oxygen within reach of the OH hydrogen, so the grip closes inward (the chelation ring) and the molecules offer each other almost nothing \u2014 easy vapour carry-over. The para arrangement cannot reach itself; it grips the NEXT molecule, packs tight, stays behind. Same bonds, same masses\u2019-neighbourhood \u2014 bridge DIRECTION decides.' },
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Name the three atoms that can run the hydrogen bond as donors, and the three that can serve as acceptors — and state the TWO properties each must have.', solution: [
          'Donors: any X-H where X is oxygen, nitrogen or fluorine — O-H, N-H, F-H tips.',
          'Acceptors: a lone pair ON oxygen, nitrogen or fluorine — exposed on the molecule\u2019s outside.',
          'Property one, ELECTRONEGATIVE: the atom must pull the shared pair hard enough to bare the H tip (the ΔEN register: H-F 1.9, H-O 1.4, H-N 0.9).',
          'Property two, SMALL: the atom must concentrate that pull into a tiny volume — chlorine\u2019s lone pairs, though on an electronegative atom, are big and diffuse, which is why HCl stays glueless in practice.',
        ], answer: 'Donors O-H/N-H/F-H; acceptors O, N, F lone pairs; both roles need small AND strongly electronegative atoms — N, O, F only.' },
        { q: 'Quote the two numbers that price the glue against the covalent bond, and state what boiling water actually breaks.', solution: [
          'The glue: roughly 10-40 kJ/mol per hydrogen bond — the BETWEEN-molecules bridge.',
          'The covalent O-H bond: 463 kJ/mol — the INSIDE-molecule line.',
          'Boiling water breaks ONLY the bridges: every molecule leaves the liquid with its two O-H bonds intact and its census unchanged — H₂O out of the kettle is still H₂O.',
          'The strength ratio (a twentieth to a tenth) is why glue events happen at 373 K while covalent events need flame-scale energy — two separate ledgers, never mixed.',
        ], answer: 'Bridge 10-40 vs covalent O-H 463 kJ/mol; boiling breaks bridges only — no covalent line is touched.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Draw the group-17 boiling ladder from the pinned numbers (HF 293, HI 237, HBr 207, HCl 188 K), identify the anomaly member, and compute the gap it sits above the trend.', solution: [
          'Plot the four bars on one scale: HCl 188, HBr 207, HI 237 climb WITH mass as the glueless trend expects.',
          'Identify the anomaly: HF — the LIGHTEST member — sits at 293 K, above every heavier sibling, breaking the mass rule exactly as water broke group 16\u2019s.',
          'Compute the gap: $293 - 188 = +105$ K — the lift above the family\u2019s own next-member baseline.',
          'Attribute: fluorine — the smallest, most electronegative glue-runner (ΔEN H-F 1.9) — concentrates the H-tip hardest, so HF\u2019s bridges are the register\u2019s strongest.',
        ], answer: 'Ladder 188/207/237 rising with mass; HF at 293 is the anomaly, +105 K above HCl — F\u2019s smallness plus electronegativity.', figures: [{ caption: 'The group-17 ladder: HCl 188, HBr 207, HI 237 K obey the mass trend; HF at 293 K towers +105 K above its own next member — the strongest glue-lift in the register.', svg: fchemG(760, 300, 'Group 17 boiling ladder: four bars HCl 188, HBr 207, HI 237, HF 293 K, the HF bar highlighted with a plus 105 K gap chip', [
              cgTxt(380, 28, 'the group-17 ladder: three obey mass, HF breaks it', 14, fcG.tealInk),
              cgLine(60, 240, 700, 240, fcG.mid, 2),
              cgBox(110, 240 - (188 * 150 / 293), 100, 188 * 150 / 293, fcG.panel, fcG.amber, 4),
              cgTxt(160, 240 - (188 * 150 / 293) - 12, '188 K', 12.5, fcG.ink),
              cgBox(300, 240 - (207 * 150 / 293), 100, 207 * 150 / 293, fcG.panel, fcG.amber, 4),
              cgTxt(350, 240 - (207 * 150 / 293) - 12, '207 K', 12.5, fcG.ink),
              cgBox(490, 240 - (237 * 150 / 293), 100, 237 * 150 / 293, fcG.panel, fcG.amber, 4),
              cgTxt(540, 240 - (237 * 150 / 293) - 12, '237 K', 12.5, fcG.ink),
              cgBox(650, 240 - (293 * 150 / 293), 90, 293 * 150 / 293, fcG.panel2, fcG.orange, 4),
              cgTxt(695, 90, '293 K', 12.5, fcG.ink),
              cgTxt(160, 262, 'HCl', 13, fcG.ink, 'middle', '700'),
              cgTxt(350, 262, 'HBr', 13, fcG.ink, 'middle', '700'),
              cgTxt(540, 262, 'HI', 13, fcG.ink, 'middle', '700'),
              cgTxt(695, 262, 'HF', 13, fcG.ink, 'middle', '700'),
              cgTxt(695, 284, '+105 K', 12.5, fcG.orange, 'middle', '700'),
              cgTxt(380, 296, 'the lightest member boils highest — F runs the glue hardest (ΔEN 1.9)', 12.5, fcG.ink),
            ]) }] },
        { q: 'Classify each bridge as intra- or intermolecular and predict the consequence: (a) two water molecules in a raindrop; (b) the OH hydrogen of o-nitrophenol reaching its own nitro group; (c) a DNA base pair across two strands.', solution: [
          '(a) INTERmolecular: donor and acceptor sit on DIFFERENT molecules — the raindrop\u2019s cohesion, its surface tension, its roundness all follow from the outward grip.',
          '(b) INTRAmolecular: both bridge atoms belong to the SAME molecule (the six-membered chelation ring) — grip folded inward, little offered to neighbours, volatility UP, steam-distillable.',
          '(c) INTERmolecular: the bridge runs ACROSS the strand boundary — weak singly, but the summed grip pairs the strands precisely, strong enough to hold and weak enough to unzip for copying.',
          'The machine: particle boundary FIRST (same molecule or different), name SECOND, consequence THIRD (intra: volatility up; inter: cohesion up).',
        ], answer: '(a) inter — cohesion; (b) intra — volatility up, steam-distillable; (c) inter across strands — precise, reversible pairing.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Build the full counterfactual argument for water\u2019s anomaly: what would water\u2019s boiling point be WITHOUT the glue, what follows for the liquid register, and why does H₂S sit on the trend while H₂O does not?', solution: [
          'The baseline: mass trends say the lightest hydride boils lowest — extrapolate H₂S 213 → H₂Se 232 → H₂Te 271 backwards and water lands near 200 K.',
          'The counterfactual: at ≈200 K water would be a gas at every life-relevant temperature — no oceans, no rain, no blood solvent, no biosphere register at all.',
          'The correction: oxygen is small AND electronegative (ΔEN H-O 1.4), so each water runs bridges to a crowd — the extra bridges must break before boiling, lifting the observed boil to 373 K, 160 K above the next sibling H₂Te\u2019s 271.',
          'Why H₂S obeys: sulfur is bigger and its lone pairs diffuse — no glue-capable grip — so H₂S rides the plain mass trend at 213 K.',
          'The discipline: trend (mass) → correction (glue) → qualification (N, O, F) — the three-step read that earns every mark on any hydride ladder.',
        ], answer: 'Without glue water boils ≈200 K — a gas, no liquid register; O\u2019s bridges lift it to 373 K; H₂S stays on trend because S\u2019s lone pairs cannot grip.', figures: [{ caption: 'The counterfactual strip: the mass trend (dashed) predicts water near 200 K; the glue lifts the real bar to 373 K — the 160 K lift is the biosphere\u2019s margin.', svg: fchemG(760, 280, 'Counterfactual strip: dashed trend bar to 200 K versus real water bar 373 K, the lift marked as the biosphere margin', [
              cgTxt(380, 28, 'water\u2019s anomaly: the trend line against the real bar', 14, fcG.tealInk),
              cgLine(70, 220, 700, 220, fcG.mid, 2),
              cgBox(150, 220 - (200 * 130 / 373), 110, 200 * 130 / 373, fcG.white, fcG.mid, 3),
              cgLine(150, 220 - (200 * 130 / 373), 260, 220 - (200 * 130 / 373), fcG.mid, 2, '6 4'),
              cgTxt(205, 238, 'the no-glue water: ≈200 K', 12, fcG.mid),
              cgTxt(205, 258, 'a gas at every life temperature', 12, fcG.mid),
              cgBox(460, 220 - (373 * 130 / 373), 110, 373 * 130 / 373, fcG.panel2, fcG.orange, 4),
              cgTxt(515, 76, '373 K', 12.5, fcG.ink),
              cgTxt(515, 238, 'the real water: glue lifts it', 12, fcG.ink),
              cgArrow(300, 130, 440, 130, fcG.orange, 2.2),
              cgTxt(370, 112, '+≈160 K of glue', 12.5, fcG.orange),
              cgTxt(380, 272, 'the margin between ≈200 K and 373 K is where oceans, rain and blood live', 12.5, fcG.ink),
            ]) }] },
        { q: 'The o- versus p-nitrophenol separation: state which form steam-distils, draw the bridge distinction in words, and connect the outcome to the intra/inter classification machine.', solution: [
          'The outcome: o-NITROphenol distils (carried over with steam); p-nitrophenol stays in the pot.',
          'The o-form\u2019s bridge: the OH hydrogen reaches the nitro group\u2019s oxygen ON THE SAME molecule — a six-membered chelation ring, the INTRAmolecular fold; the molecule\u2019s grip is spent on itself, so neighbours feel almost nothing.',
          'The p-form\u2019s bridge: OH and nitro sit at opposite corners — no internal reach — so the H bonds to the NEXT molecule\u2019s atoms, the INTERmolecular grip; molecules pack tight, volatility low.',
          'The machine re-run: particle boundary first (same molecule → intra; different → inter), name second, consequence third (intra: volatility up, steam-distillable; inter: cohesion up, stays behind).',
          'The chapter\u2019s seal: one bridge, redirected inside versus outside, flips an entire separation behaviour — the glue\u2019s between-particles law (with its one sanctioned exception) is the whole story.',
        ], answer: 'o-form distils (bridge folded intra, grip spent internally); p-form stays (bridge outward, inter, packs tight) — boundary, name, consequence.' },
      ] },
    ] },
  ],
}
