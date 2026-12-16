import type { Lesson } from '../../../src/data/library/types'

// Seat 5.5 · 'Batteries, Fuel Cells and Corrosion' · helper family Z (fpZ / fpZ2 / fphysZ / pz*)
// — names disjoint from every sibling seat's helpers (V owns pv*, W owns pw*, X owns px*,
//   Y owns py*), per the chapter contract.

const fpZ = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpZ2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysZ = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const pzTxt = (x: number, y: number, s: string, size = 13, color = fpZ.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpZ2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pzLine = (x1: number, y1: number, x2: number, y2: number, color = fpZ.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pzBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pzCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pzArrow = (x1: number, y1: number, x2: number, y2: number, color = fpZ.ink, w = 1.8, dash = ''): string =>
  pzLine(x1, y1, x2, y2, color, w, dash) + pzCircle(x2, y2, 3.5, color)
const pzDot = (cx: number, cy: number, fill = fpZ.orange): string => pzCircle(cx, cy, 4.5, fill)
const pzPoly = (points: string, color = fpZ.ink, w = 2, fill = 'none'): string =>
  `<polyline points="${points}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"/>`
const pzRect = (x: number, y: number, w: number, h: number, fill: string, stroke = 'none', sw = 0, r = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ''} fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`

/* Figure 1 geometry — the primary-vs-secondary battery map: two column headers at y 50-88
 * (PRIMARY x 60-310, SECONDARY x 340-590); four chemistry chips 250 wide × 64 tall at
 * y 108 and y 196; verdict chips at y 288; the one-way/reversible strip across the base. */

/* Figure 2 geometry — the lead-storage loop: overall-reaction box at top y 44-86; two plates
 * (Pb left x 90-170, PbO₂ right x 470-550) spanning y 150-300 in electrolyte y 120-320;
 * discharge arrows (red) run outward along the top, charge arrows (teal) return along the
 * bottom; PbSO₄ coats both plates; the hydrometer note sits across the base. */

/* Figure 3 geometry — the fuel-cell anatomy: H₂ inlet at top-left (x 60), O₂ inlet top-right
 * (x 330); porous electrodes y 130-170; NaOH electrolyte y 170-300; water outlet bottom-right;
 * half-reactions beside each electrode (12.5px); efficiency bars on the right half at x 470-600
 * with the 70% bar topping at py 200 and the 40% bar at py 280 on a py 380 baseline (3 px per %). */

/* Figure 4 geometry — the corrosion spot map: iron bar y 190-260 across x 40-600; the anodic
 * spot at x 170 (Fe → Fe²⁺, E° −0.44 V) shedding electrons rightward; the cathodic spot at
 * x 380 (O₂ + 4H⁺ + 4e⁻ → 2H₂O, E° +1.23 V); rust bloom Fe₂O₃·xH₂O above the anodic spot;
 * the sacrificial Mg block bolted at x 540 with its own oxidation label; the E°cell 1.67 V
 * verdict chip in the top-right corner. */

/* Solution figure S1 geometry — the mercury-cell constancy walk: three stacked reaction
 * strips (anode / cathode / overall) at y 90 / 150 / 210, each 480 wide; the verdict box
 * beneath at y 270 carrying the Q = 1 → E constant 1.35 V sentence. */

/* Solution figure S2 geometry — the corrosion ledger strip: two potential seats on one
 * horizontal axis (cathode +1.23 V at px 420, anode −0.44 V at px 160), the subtraction
 * arrow between them, and the 1.67 V verdict chip at the right end. */

export const lessonFphysZ: Lesson = {
  id: 'pchem-batteries-fuel-corrosion',
  number: '5.5',
  title: 'Batteries, Fuel Cells and Corrosion',
  concepts: ['primary battery', 'dry cell (Leclanché)', 'mercury cell constancy', 'lead storage battery', 'Ni-Cd secondary cell', 'hydrogen–oxygen fuel cell', 'efficiency ledger ΔrG° = −nFE°', 'electrochemical corrosion and sacrificial protection'],
  objectives: [
    'Classify batteries into primary (throwaway: dry cell, mercury cell) and secondary (rechargeable: lead storage, Ni-Cd) and justify the classification from the chemistry of each.',
    'Write the electrode reactions of the dry cell (Zn → Zn²⁺ + 2e⁻; MnO₂ + NH₄⁺ + e⁻ → MnO(OH) + NH₃), the mercury cell (Zn(Hg) + HgO → ZnO + Hg), and the lead storage battery (Pb + PbO₂ + 2H₂SO₄ ⇌ 2PbSO₄ + 2H₂O).',
    'Explain why the mercury cell holds ~1.35 V constant (no solution-phase ion changes, so Q stays 1) while the dry cell sags from ~1.5 V as it works.',
    'Combine the fuel-cell half-reactions in alkaline medium into 2H₂ + O₂ → 2H₂O and price its ledger through $\\Delta_r G^{\\circ} = -nFE^{\\circ} \\approx -474.3\\ \\mathrm{kJ}$ per 2 mol H₂ at E° = 1.23 V.',
    'Reconstruct corrosion as an electrochemical short circuit: anodic Fe → Fe²⁺ + 2e⁻ (E° = −0.44 V), cathodic O₂ + 4H⁺ + 4e⁻ → 2H₂O (E° = +1.23 V), E°cell = 1.67 V, and judge the prevention ladder from paint to sacrificial Mg/Zn.',
  ],
  prerequisites: ['pchem-kohlrausch-faraday', 'pchem-emf-ledger'],
  sources: ['ncert-class12-chem-electrochemistry', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'Chemistry That Carries Its Own Circuit' },
    { kind: 'para', text: 'Everything this chapter has built — half-reactions, the EMF ledger, the Nernst walk — has treated the cell as an instrument: something you assemble on a bench, read a voltage from, and dismantle. This lesson turns the cell around and asks the practical question: which spontaneous redox reactions are worth packaging? A battery is a galvanic cell that has been engineered into a portable object — the salt bridge replaced by a porous barrier, the solutions thickened into pastes, the electrodes shaped into containers and grids — all so that a chemical reaction with a positive E° can push electrons through a torch bulb, a hearing aid, a starter motor or a spacecraft. The three families this lesson surveys are chosen by exactly the criterion the previous lessons established: a large positive cell potential, reactants that can be stored safely inside the casing, and products that do not quickly choke the reaction they came from.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-5-5-battery.webp', alt: 'A collection of household batteries standing on a workshop bench beside a folded circuit diagram, soft window light falling across the metal casings', caption: 'The everyday face of electrochemistry: sealed galvanic cells, each one a packaged reaction with its own E°cell, anode and cathode hidden behind the casing.' },
    { kind: 'para', text: 'The photograph makes the point better than any definition: every cylinder and button on that bench is a complete electrochemical system — an anode, a cathode, an electrolyte, and a sealed casing that doubles as one of the electrodes. Nothing about the outside tells you the chemistry inside; a torch cell and a watch cell differ in voltage, lifetime and constancy in ways the eye cannot see. Those differences are exactly what the half-reaction ledger can read. The dry cell in a torch sags from its ~1.5 V as it works because its reaction products pile up at the electrodes; the mercury button cell holds ~1.35 V almost perfectly steady because nothing in its electrolyte changes concentration; the lead-acid battery under a car bonnet is the only one on the bench that runs backwards on command, because every species in its overall reaction is a condensed phase that can be regenerated by forcing current the other way. The lesson’s first job is to make that classification systematic.' },
    { kind: 'para', text: 'The classification turns on one question: can the cell reaction be reversed by pushing current through it? A PRIMARY battery is built around a reaction that runs once — the reactants are consumed, the products accumulate harmlessly, and the cell is discarded. Its chemistry is chosen so the products do not damage the casing (that is a design constraint, not a thermodynamic one): the dry cell’s zinc container dissolves slowly from the inside, and when it thins through, the cell leaks. A SECONDARY battery, by contrast, is built so that every species in the overall reaction is a solid or a liquid that stays put: pass current the other way and the discharge products are converted back into the original reactants, cycle after cycle. The lead storage battery re-forms its Pb and PbO₂ plates; the Ni-Cd cell re-forms its Cd and Ni(OH)₃. Reversibility is not a property of spontaneity — every galvanic reaction is spontaneous in one direction only — it is a property of WHERE the reactants and products live: gases that escape, or ions that wander into solution, cannot be summoned back by an ordinary charger, but solids bolted to the plates can.' },
    { kind: 'callout', tone: 'insight', title: 'Reversibility is about geography, not spontaneity', text: 'Every battery reaction is spontaneous in one direction only — ΔG° < 0 cannot be argued with. What separates a secondary battery from a primary one is where the reactants and products sit. The lead storage battery’s overall reaction Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O moves only solids and the acid itself: the products (PbSO₄) stay bolted to the plates, so forcing current backward simply undoes the bookkeeping. The dry cell’s products — Zn²⁺ wandering off, NH₃ gas, water — leave the electrode neighbourhood forever, so no charger can call them home. When you classify a battery, ask first where each species lives; the voltage and the lifetime follow from that answer.' },
    { kind: 'heading', text: 'The Dry Cell: Chemistry in a Paste' },
    { kind: 'para', text: 'The dry cell — the Leclanché cell in its modern sealed form — is the oldest primary battery still in mass production, and its anatomy is worth walking once because every design idea in the lesson appears in it. The negative terminal is the container itself: a zinc can that serves as both casing and anode, oxidizing to Zn²⁺ and releasing electrons: Zn(s) → Zn²⁺(aq) + 2e⁻. Down the centre runs a carbon (graphite) rod, the positive terminal, surrounded by a black paste of manganese dioxide mixed with ammonium chloride and zinc chloride — the electrolyte, held moist rather than liquid so the cell can be shipped and tipped in any orientation (the “dry” in dry cell). At the carbon–paste interface the cathode reaction is a reduction of manganese: MnO₂(s) + NH₄⁺(aq) + e⁻ → MnO(OH)(s) + NH₃(aq). Notice the bookkeeping carefully: manganese drops from the +4 state in MnO₂ to the +3 state in MnO(OH), one electron per manganese, and the ammonium ion is dismantled into ammonia in the same stroke.' },
    { kind: 'para', text: 'The two half-reactions do not share a species that stays dissolved, so adding them for an overall reaction is less clean than the Daniell cell was — the cathode step consumes NH₄⁺ and releases NH₃, and the ammonia is partly taken up by the Zn²⁺ in a complex, partly escapes as gas through vents. What the ledger can pin down is the working voltage: the dry cell delivers about 1.5 V when fresh, and — this is the primary-battery signature — that voltage SAGS as the cell works. The reason is the Nernst walk of the previous lessons: the reaction products (Zn²⁺, NH₃, MnO(OH)) accumulate in the paste around the electrodes, the reaction quotient Q drifts away from its fresh value, and E = E° − (0.059/n) log Q decays in response. Rest the cell overnight and the voltage partially recovers as the products diffuse away from the interface — the familiar “tired torch” phenomenon, which is concentration polarization made visible. The cell dies for good when the zinc can has thinned through and the paste escapes: a primary battery is consumed twice over, once at the anode and once at the casing.' },
    { kind: 'figure', caption: 'the battery census on one map: the two primary chemistries (dry cell ~1.5 V, mercury cell ~1.35 V constant) against the two secondary ones (lead storage with 38% H₂SO₄, Ni-Cd) — the classification turns on whether the products can be rebuilt by a charger.', svg: fphysZ(640, 420, 'Battery census map with primary dry cell 1.5 volt and mercury cell 1.35 volt on the left and secondary lead storage Pb PbO2 and Ni-Cd on the right with recharge verdict chips', [
      pzTxt(320, 26, 'the battery census: four chemistries, one classification', 15, fpZ.ink, 'middle', '700'),
      pzBox(60, 44, 250, 34, fpZ.panel, fpZ.sep),
      pzTxt(185, 66, 'PRIMARY — one discharge, then discard', 13, fpZ.ink, 'middle', '700'),
      pzBox(340, 44, 250, 34, fpZ.panel2, fpZ.sep),
      pzTxt(465, 66, 'SECONDARY — rechargeable many times', 13, fpZ.orange, 'middle', '700'),
      pzBox(60, 96, 250, 64, fpZ.white, fpZ.tealInk),
      pzTxt(185, 116, 'dry cell (Leclanché) — ~1.5 V', 13, fpZ.tealInk, 'middle', '700'),
      pzTxt(185, 134, 'Zn case anode · MnO₂ + NH₄⁺ cathode', 12, fpZ.ink),
      pzTxt(185, 150, 'NH₄Cl + ZnCl₂ paste — products pile up', 12, fpZ.ink),
      pzBox(60, 184, 250, 64, fpZ.white, fpZ.tealInk),
      pzTxt(185, 204, 'mercury cell — ~1.35 V constant', 13, fpZ.tealInk, 'middle', '700'),
      pzTxt(185, 222, 'Zn(Hg) + HgO → ZnO + Hg', 12, fpZ.ink),
      pzTxt(185, 238, 'no solution ion changes — Q stays 1', 12, fpZ.ink),
      pzBox(340, 96, 250, 64, fpZ.white, fpZ.orange),
      pzTxt(465, 116, 'lead storage — 38% H₂SO₄', 13, fpZ.orange, 'middle', '700'),
      pzTxt(465, 134, 'Pb + PbO₂ + 2H₂SO₄ ⇌ 2PbSO₄ + 2H₂O', 12, fpZ.ink),
      pzTxt(465, 150, 'every product stays on the plates', 12, fpZ.ink),
      pzBox(340, 184, 250, 64, fpZ.white, fpZ.orange),
      pzTxt(465, 204, 'Ni-Cd — Cd + 2Ni(OH)₃', 13, fpZ.orange, 'middle', '700'),
      pzTxt(465, 222, '→ CdO + 2Ni(OH)₂ + H₂O', 12, fpZ.ink),
      pzTxt(465, 238, 'jelly-roll geometry · long cycle life', 12, fpZ.ink),
      pzBox(60, 272, 250, 38, fpZ.panel, fpZ.tealInk),
      pzTxt(185, 296, 'runs once — the products accumulate', 12, fpZ.tealInk, 'middle', '700'),
      pzBox(340, 272, 250, 38, fpZ.panel2, fpZ.orange),
      pzTxt(465, 296, 'recharge runs the reaction backward', 12, fpZ.orange, 'middle', '700'),
      pzTxt(320, 340, 'the classification is a question about WHERE the reactants live:', 12.5, fpZ.ink, 'middle', '700'),
      pzTxt(320, 362, 'gases escape and ions wander — but solids bolted to the plates', 12.5, fpZ.ink),
      pzTxt(320, 382, 'can be rebuilt by forcing current the other way', 12.5, fpZ.ink),
      pzArrow(70, 400, 290, 400, fpZ.red, 2),
      pzTxt(180, 414, 'discharge →', 12, fpZ.red, 'middle', '700'),
      pzArrow(350, 400, 570, 400, fpZ.teal, 2),
      pzTxt(460, 414, '← recharge', 12, fpZ.teal, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Figure 1 lays the four chemistries side by side, and the map rewards a slow read. Down the left column, both primary cells share a zinc-based anode — the metal sits at −0.76 V against the standard hydrogen electrode, comfortably negative, so it hands over electrons to almost anything — and both are sealed once and for all. The difference between them is not the voltage (1.5 against 1.35) but the SLOPE of the decay curve, and that difference is pure thermodynamic bookkeeping, as the mercury section below will show. Down the right column, both secondary cells keep their products in place: the lead storage battery holds its PbSO₄ on the plates and its water in the acid, and the Ni-Cd cell holds its oxides and hydroxides inside sealed pockets. The verdict chips at the bottom are the exam-ready summary: a primary battery runs its reaction once because its products leave; a secondary battery can run it backward because its products stay. One question, four answers, one map.' },
    { kind: 'heading', text: 'The Mercury Cell: A Voltage That Will Not Drift' },
    { kind: 'para', text: 'The mercury cell is a button-sized primary battery built for instruments — watches, cameras, hearing aids — where a sagging voltage is not an inconvenience but an error. Its anode is not pure zinc but zinc amalgam, Zn(Hg): zinc dissolved in liquid mercury, which keeps the metal surface smooth and uniform as it is consumed. The cathode is a paste of mercuric oxide (HgO) mixed with carbon for conductivity, and the electrolyte is a paste of potassium hydroxide (KOH) containing dissolved zinc oxide (ZnO). The half-reactions run in the alkaline medium: at the anode, Zn(Hg) + 2OH⁻ → ZnO + H₂O + 2e⁻; at the cathode, HgO + H₂O + 2e⁻ → Hg + 2OH⁻. Add them and everything soluble cancels — the OH⁻ consumed at one electrode is exactly the OH⁻ released at the other, and the water cancels in the same way — leaving the beautifully compact overall reaction: Zn(Hg) + HgO → ZnO + Hg.' },
    { kind: 'para', text: 'That overall reaction is the entire engineering genius of the cell, and it deserves to be read as a ledger rather than a recipe. Count what the electrolyte does in it: NOTHING. Every solution-phase species — OH⁻, H₂O — cancels between the two half-reactions, so the concentrations of the ions in the KOH/ZnO paste never change as the cell discharges. Now invoke the Nernst equation in the form the previous lessons established: E = E° − (0.059/n) log Q. If no ion concentration changes, the reaction quotient Q is built entirely from activities of pure solids and liquids — Zn(Hg), ZnO, HgO, Hg — and every one of those has activity 1 by definition. So Q = 1 for the whole working life of the cell, log Q = 0, and E = E° = 1.35 V, constant to the last microvolt the electrolyte can deliver. This is the constancy register: the mercury cell does not merely hold its voltage well, it holds it EXACTLY, because its reaction was designed so that the Nernst correction has nothing to correct.' },
    { kind: 'callout', tone: 'exam', title: 'The constancy question, answered properly', text: '“Why does the mercury cell give a constant voltage?” is a favourite examination question, and the full-credit answer has three sentences, not one. First: the overall reaction Zn(Hg) + HgO → ZnO + Hg involves no solution-phase species whose concentration changes. Second: therefore the reaction quotient Q is a product of unit activities of pure solids and liquids, so Q = 1 throughout discharge. Third: with log Q = 0 the Nernst correction vanishes and E = E° ≈ 1.35 V for the whole working life. The one-line answer (“no ions change”) earns half marks; the three-sentence answer quotes the Nernst mechanism and earns all of them.' },
    { kind: 'heading', text: 'The Lead Storage Battery: A Reaction You Can Run Backward' },
    { kind: 'para', text: 'The lead storage battery is the secondary workhorse of the whole electrochemical shelf — the battery under every car bonnet — and its chemistry is a single reaction wearing two directions. During discharge the anode is metallic lead (Pb) and the cathode is lead dioxide (PbO₂) supported on a grid; the electrolyte is sulfuric acid at about 38% by mass, dense enough that its density can double as a fuel gauge. The half-reactions in acid medium are: at the anode, Pb(s) + SO₄²⁻(aq) → PbSO₄(s) + 2e⁻; at the cathode, PbO₂(s) + SO₄²⁻(aq) + 4H⁺(aq) + 2e⁻ → PbSO₄(s) + 2H₂O(l). Both electrodes consume a sulfate ion and both deposit PbSO₄ — the same insoluble salt — so during discharge BOTH plates slowly turn into the same white compound. Add the halves and the electrons cancel: Pb(s) + PbO₂(s) + 2H₂SO₄(aq) → 2PbSO₄(s) + 2H₂O(l). This is the discharge direction, spontaneous, E°cell well positive.' },
    { kind: 'para', text: 'Now run the film backward. Pass an external current the opposite way — the alternator in a car, or a bench charger — and the half-reactions reverse: the PbSO₄ on the left plate is forced back to Pb, the PbSO₄ on the right back to PbO₂, and the water is re-converted to H₂SO₄. Every reactant and product is a solid bolted to a plate or the acid itself; nothing escaped, nothing wandered off, so the reaction is genuinely reversible in the industrial sense — hundreds of cycles deep. And the reversibility hands you a measurement for free: the discharge consumes 2 mol of H₂SO₄ per cycle of the overall reaction and produces 2 mol of water, so the acid gets THINNER as the battery discharges. The hydrometer — a little float that reads the density of the electrolyte — is therefore a state-of-charge meter: full charge reads the dense 38% acid, a discharged battery reads watery acid. That hydrometer honesty is the electrochemistry of the ledger made visible in a garage instrument.' },
    { kind: 'figure', caption: 'the lead storage loop drawn honestly: discharge consumes 2 H₂SO₄ and coats both plates in PbSO₄ while electrons flow Pb → PbO₂ through the external circuit; recharge forces the same reaction backward and rebuilds Pb and PbO₂ — which is why the hydrometer reading falls and rises with the state of charge.', svg: fphysZ(640, 452, 'Lead storage battery loop with Pb and PbO2 plates in 38 percent H2SO4 electrolyte, discharge electron flow Pb PbO2, sulfate arrows to both plates forming PbSO4, and recharge reverse arrow', [
      pzTxt(320, 24, 'the lead storage battery: one reaction, two directions', 15, fpZ.ink, 'middle', '700'),
      pzBox(70, 38, 500, 36, fpZ.panel, fpZ.sep),
      pzTxt(320, 61, 'Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O   (discharge)', 14, fpZ.ink, 'middle', '700'),
      pzRect(50, 132, 540, 190, fpZ.panel, fpZ.sep, 2, 10),
      pzTxt(325, 216, '38% H₂SO₄ electrolyte', 12.5, fpZ.tealInk, 'middle', '700'),
      pzRect(70, 148, 64, 160, fpZ.faint, fpZ.tealInk, 2, 6),
      pzRect(506, 148, 64, 160, fpZ.panel2, fpZ.orange, 2, 6),
      pzTxt(102, 340, 'Pb plate', 13, fpZ.tealInk, 'middle', '700'),
      pzTxt(102, 356, 'anode on discharge', 12, fpZ.tealInk),
      pzTxt(538, 340, 'PbO₂ plate', 13, fpZ.orange, 'middle', '700'),
      pzTxt(538, 356, 'cathode on discharge', 12, fpZ.orange),
      pzTxt(325, 158, 'discharge: e⁻ flow Pb → PbO₂ through the lamp', 12.5, fpZ.red, 'middle', '700'),
      pzArrow(150, 172, 500, 172, fpZ.red, 2.2),
      pzArrow(300, 248, 185, 248, fpZ.amber, 2),
      pzArrow(350, 248, 465, 248, fpZ.amber, 2),
      pzTxt(325, 268, 'SO₄²⁻ drifts to BOTH plates — PbSO₄ forms on each', 12, fpZ.amber, 'middle', '700'),
      pzArrow(500, 300, 150, 300, fpZ.teal, 2.2, '7 5'),
      pzTxt(325, 322, 'charge: the current forced backward rebuilds Pb and PbO₂', 12.5, fpZ.teal, 'middle', '700'),
      pzTxt(190, 384, 'Pb + SO₄²⁻ → PbSO₄ + 2e⁻', 12.5, fpZ.tealInk, 'middle', '700'),
      pzTxt(470, 384, 'PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻ → PbSO₄ + 2H₂O', 12.5, fpZ.orange, 'middle', '700'),
      pzBox(60, 402, 520, 42, fpZ.white, fpZ.sep, 8),
      pzTxt(320, 419, '2 H₂SO₄ consumed per discharge → the acid thins → the hydrometer reading falls', 12, fpZ.ink),
      pzTxt(320, 435, 'recharge regenerates the acid — the same float climbs back up', 12, fpZ.ink),
    ]) },
    { kind: 'para', text: 'Figure 2 is the lesson’s picture of reversibility, and its two arrows deserve opposite readings. The solid red arrow at the top is the discharge: electrons leave the Pb plate (the anode; the Pb²⁺/Pb couple itself reads −0.13 V, pinned on the potential table) and arrive at the PbO₂ plate (the cathode, whose Pb⁴⁺ dioxide is a strong oxidant in acid), and the amber arrows show the sulfate ions drifting to BOTH plates because both half-reactions need SO₄²⁻. The dashed teal arrow at the bottom is the recharge: the same wire, the same plates, the current forced the other way. Look at what the loop does to the electrolyte: the discharge line consumes 2 mol of H₂SO₄ and makes 2 mol of water, so the acid thins and the hydrometer sinks; the recharge line regenerates the acid and the float climbs. A driver who has ever watched a “battery warning” light knows the loop’s outer signs; the figure shows that those signs are the stoichiometry of Pb + PbO₂ + 2H₂SO₄ ⇌ 2PbSO₄ + 2H₂O read through a float.' },
    { kind: 'heading', text: 'The Ni-Cd Cell: Reversibility in a Sealed Roll' },
    { kind: 'para', text: 'The nickel–cadmium cell is the second secondary battery in the census, and its overall reaction is the shortest in the lesson: Cd(s) + 2Ni(OH)₃(s) → CdO(s) + 2Ni(OH)₂(s) + H₂O(l). On discharge, cadmium metal is oxidized to cadmium oxide at the anode while nickel(III) hydroxide is reduced to nickel(II) hydroxide at the cathode; the electrolyte is a KOH solution whose OH⁻ concentration does not appear in the overall reaction at all — the net reaction consumes none of it. The cell’s geometry is its signature: the electrodes are rolled together with a separator into a compact spiral — the “jelly roll” — which packs a large plate area into a small can and lets the cell deliver high currents without warping. Compared with the lead storage battery it holds two honest advantages and one honest bill: it has a LONGER life (hundreds of deep cycles without sulfation, the failure mode that ages lead plates), it is sealed and maintenance-free, and it is MORE EXPENSIVE, because cadmium and nickel are costlier metals than lead and the sealed construction is precision work.' },
    { kind: 'callout', tone: 'warn', title: 'Do not confuse the two secondary verdicts', text: 'Two wrong answers turn up every year when secondary batteries are examined. First: “the electrolyte is used up as the Ni-Cd discharges” — false; read the overall reaction Cd + 2Ni(OH)₃ → CdO + 2Ni(OH)₂ + H₂O and notice that KOH does not appear in it at all (it is the LEAD battery whose acid is consumed, 2 H₂SO₄ per discharge). Second: “recharging creates new energy” — false; the charger pays the full ΔG bill to push the reaction uphill, and the battery merely stores the paid work as chemistry. Reversibility means the same species return; it does not mean anything is free.' },
    { kind: 'heading', text: 'Fuel Cells: Electricity Without the Flame' },
    { kind: 'para', text: 'Every battery so far carries its reactants inside the casing, and dies when they run out. A fuel cell removes that ceiling: the reactants are fed in from outside as long as the supply lasts, and the products are removed as they form. The hydrogen–oxygen fuel cell — the most important of the family — runs exactly the reaction a hydrogen flame would run, 2H₂ + O₂ → 2H₂O, but it never lights the flame. A conventional thermal power plant burns the fuel, uses the heat to boil steam, drives a turbine, and only then makes electricity: chemical energy → heat → mechanical → electrical, three conversions, each taxed, and the heat step capped by the Carnot limit that no engineering can repeal. The result is a plant that delivers roughly 40% of the fuel’s energy as electricity at best. The fuel cell skips the heat entirely: it is a galvanic cell, the reaction runs at two porous electrodes, the electrons take the external route, and the conversion is direct — chemical energy → electrical, with an efficiency of the order of 70%. The difference between 70% and 40% is the entire industrial argument for the technology.' },
    { kind: 'figure', caption: 'the hydrogen–oxygen fuel cell, opened up: H₂ and O₂ fed to porous Pt/Pd-coated carbon electrodes on either side of a concentrated NaOH electrolyte, OH⁻ shuttling from the cathode to the anode while the product water drains away — and on the right, the 70%-versus-40% efficiency bars that justify the whole apparatus.', svg: fphysZ(640, 460, 'Hydrogen oxygen fuel cell anatomy with H2 and O2 inlets, porous electrodes with Pt Pd catalyst, NaOH electrolyte, OH shuttle, water outlet, and efficiency bars 70 percent fuel cell versus 40 percent thermal plant', [
      pzTxt(320, 24, 'the hydrogen–oxygen fuel cell: burning without the flame', 15, fpZ.ink, 'middle', '700'),
      pzRect(30, 96, 370, 254, fpZ.panel, fpZ.sep, 2, 10),
      pzTxt(95, 54, 'H₂ gas in', 12.5, fpZ.tealInk, 'middle', '700'),
      pzArrow(95, 60, 95, 128, fpZ.tealInk, 1.8),
      pzTxt(325, 54, 'O₂ gas in', 12.5, fpZ.orange, 'middle', '700'),
      pzArrow(325, 60, 325, 128, fpZ.orange, 1.8),
      pzRect(45, 130, 150, 42, fpZ.faint, fpZ.tealInk, 1.6, 6),
      pzTxt(120, 156, 'porous C · Pt/Pd', 12, fpZ.tealInk, 'middle', '700'),
      pzRect(215, 130, 150, 42, fpZ.panel2, fpZ.orange, 1.6, 6),
      pzTxt(290, 156, 'porous C · Pt/Pd', 12, fpZ.orange, 'middle', '700'),
      pzTxt(120, 198, '2H₂ + 4OH⁻ → 4H₂O + 4e⁻', 12.5, fpZ.tealInk, 'middle', '700'),
      pzTxt(290, 198, 'O₂ + 2H₂O + 4e⁻ → 4OH⁻', 12.5, fpZ.orange, 'middle', '700'),
      pzArrow(230, 226, 150, 226, fpZ.amber, 2),
      pzTxt(190, 244, 'OH⁻ migrates cathode → anode', 12, fpZ.amber, 'middle', '700'),
      pzTxt(210, 284, 'concentrated NaOH electrolyte', 12.5, fpZ.tealInk, 'middle', '700'),
      pzBox(45, 302, 180, 40, fpZ.white, fpZ.tealInk, 8),
      pzTxt(135, 318, 'overall:', 12, fpZ.ink),
      pzTxt(135, 336, '2H₂ + O₂ → 2H₂O', 12.5, fpZ.ink, 'middle', '700'),
      pzBox(240, 302, 150, 40, fpZ.white, fpZ.sep, 8),
      pzTxt(315, 318, 'Apollo register:', 12, fpZ.ink, 'middle', '700'),
      pzTxt(315, 336, 'crew drank the water', 12, fpZ.ink, 'middle', '700'),
      pzArrow(300, 352, 300, 372, fpZ.teal, 1.8),
      pzTxt(300, 388, 'product water drains out', 12.5, fpZ.ink),
      pzTxt(520, 118, 'conversion efficiency', 13.5, fpZ.ink, 'middle', '700'),
      pzRect(440, 190, 70, 190, fpZ.faint, fpZ.tealInk, 2, 4),
      pzTxt(475, 180, 'fuel cell ~70%', 12.5, fpZ.tealInk, 'middle', '700'),
      pzRect(540, 272, 70, 108, fpZ.panel2, fpZ.orange, 2, 4),
      pzTxt(575, 262, 'thermal ~40%', 12.5, fpZ.orange, 'middle', '700'),
      pzLine(430, 380, 620, 380, fpZ.ink, 1.6),
      pzTxt(520, 404, 'chemical energy → electricity directly', 12, fpZ.ink),
      pzTxt(520, 424, 'no flame, no heat engine, no Carnot cap', 12, fpZ.ink),
      pzTxt(520, 444, 'the 30-point gap is the whole argument', 12, fpZ.tealInk, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Figure 3 walks the anatomy, and every part of it is the alkaline half-reactions wearing hardware. Hydrogen gas is fed to the left porous electrode and oxygen to the right; both electrodes are porous carbon loaded with finely divided platinum or palladium, catalysts whose job is to split the gas molecules at the surface so the electrode reaction can run at a useful rate. The electrolyte between them is a concentrated solution of NaOH. At the anode the hydrogen reacts with the hydroxide ions of the electrolyte: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻ — the electrons leave through the external circuit and the water they help form drains out as the product. At the cathode the oxygen is reduced: O₂ + 2H₂O + 4e⁻ → 4OH⁻ — the oxygen consumes the electrons arriving through the circuit and hands hydroxide back to the electrolyte. The amber arrow in the middle is the cell’s quiet secret: OH⁻ is made at the cathode and consumed at the anode, so the hydroxide migrates from right to left and closes the ionic circuit. Add the halves, cancel the 4OH⁻ and the 4H₂O, and the overall reaction is the innocent-looking 2H₂ + O₂ → 2H₂O — plain water out, roughly 70% of the fuel’s energy delivered as electricity.' },
    { kind: 'para', text: 'The ledger beneath the anatomy deserves its own derivation, because it is the EMF ledger of the previous lessons doing industrial work. The cell potential is read from the O₂/H₂O couple: E° = 1.23 V, the same value Table 2.1 lists for O₂ + 4H⁺ + 4e⁻ → 2H₂O — the alkaline half-reactions above are that couple written in OH⁻, and the cell potential is a property of the couple, not of the notation. With n = 4 electrons per overall reaction, the ledger ΔrG° = −nFE°cell prices the fuel’s free energy, and the derivation below carries the multiplication through to the number this lesson owns: ΔrG° ≈ −474.3 kJ per 2 mol of hydrogen. That number is the denominator of the efficiency fraction — the most work the reaction can ever deliver — and the 70% register says the real cell gets most of the way to it.' },
    { kind: 'derivation', title: 'The fuel-cell ledger: pricing 2H₂ + O₂ → 2H₂O at the electrode level', statement: 'The O₂/H₂O couple reads E° = +1.23 V on the potential table (the O₂ + 4H⁺ + 4e⁻ → 2H₂O line); run in alkaline solution it is the same couple written in OH⁻. Price the maximum electrical work of the hydrogen fuel cell per 2 mol of H₂ consumed.', steps: [
      { label: 'Count the electrons', explanation: 'The alkaline cathode takes 4 electrons per O₂ (O₂ + 2H₂O + 4e⁻ → 4OH⁻) and the anode releases exactly 4 per 2 H₂ (2H₂ + 4OH⁻ → 4H₂O + 4e⁻); the electrons balance, so the overall reaction 2H₂ + O₂ → 2H₂O transfers n = 4 electrons per run.', formula: 'n = 4' },
      { label: 'Apply the EMF ledger', explanation: 'The ledger ΔrG° = −nFE°cell from the previous lesson prices the maximum electrical work; with F = 96487 C mol⁻¹ and the couple’s E° = 1.23 V, the per-run bill is:', formula: '\\Delta_r G^{\\circ} = -nFE^{\\circ}_{cell} = -4 \\times 96487 \\times 1.23' },
      { label: 'Multiply', explanation: '4 × 96487 = 385,948 C of charge per 2 mol H₂; carried through 1.23 V the product is 474,316 J, quoted to the register’s four figures:', formula: '\\Delta_r G^{\\circ} = -385{,}948 \\times 1.23\\ \\mathrm{J} \\approx -474.3\\ \\mathrm{kJ}' },
      { label: 'Read the verdict', explanation: 'About −474 kJ of free energy is available per 2 mol of hydrogen — and because the galvanic route bypasses the heat engine, the cell can deliver roughly 70% of the fuel’s energy as electricity, against about 40% for the best thermal plant. The 30-point gap is the Carnot toll the fuel cell never pays.', formula: '' },
    ], result: 'ΔrG° ≈ −474.3 kJ per 2 mol H₂ — the ledger behind the fuel cell’s ~70% efficiency against ~40% for combustion plants.' },
    { kind: 'callout', tone: 'historical', title: 'The Apollo register', text: 'The hydrogen–oxygen fuel cell earned its keep in the most demanding electrical system ever flown: the Apollo spacecraft. Banks of fuel cells supplied the command and service module’s power through the lunar missions, and their exhaust — pure water, condensed from the 2H₂ + O₂ → 2H₂O reaction — was collected and drunk by the crew. The register is worth remembering because it makes the chemistry tangible: a power plant so clean that its waste product was on the drinking roster. The same reaction, run the cheap way in a thermal plant, would have delivered barely half the work per kilogram of reactant and needed a cooling tower to dump the difference.' },
    { kind: 'heading', text: 'Corrosion: The Battery a Metal Builds Against Itself' },
    { kind: 'para', text: 'Rusting looks like slow chemistry — iron quietly oxidizing in damp air — but the electrochemical reading of it is sharper and far more useful: rusting is a battery that a piece of metal builds against itself. On a moist iron surface there are always slightly anodic regions and slightly cathodic regions, set by stress, impurities, grain boundaries or salt. At the anodic spot iron oxidizes exactly as it would in a battery anode: Fe(s) → Fe²⁺(aq) + 2e⁻, with the couple’s potential E°(Fe²⁺/Fe) = −0.44 V. At the cathodic spot, on the same metal a few millimetres away, dissolved oxygen is reduced in the acidic film of moisture: O₂ + 4H⁺ + 4e⁻ → 2H₂O, E° = +1.23 V. The metal itself conducts the electrons from anode to cathode, the moisture film conducts the ions — the two half-cells are short-circuited through the very object they live on. No wire, no salt bridge, no separation: the whole apparatus of a galvanic cell, collapsed onto one rusty surface.' },
    { kind: 'figure', caption: 'the corrosion spot map: an anodic spot (Fe → Fe²⁺, E° = −0.44 V) and a cathodic spot (O₂ + 4H⁺ + 4e⁻ → 2H₂O, E° = +1.23 V) share one iron surface for a short-circuited cell of E°cell = 1.67 V — the Fe²⁺ oxidizes on to rust (Fe₂O₃·xH₂O), and a sacrificial Mg block bolted to the right end offers itself as the cheaper anode.', svg: fphysZ(640, 440, 'Corrosion spot map on one iron surface with anodic Fe to Fe2plus spot at minus 0.44 volt, cathodic oxygen reduction spot at plus 1.23 volt, electron flow, rust Fe2O3 xH2O bloom, Ecell 1.67 volt verdict chip and sacrificial Mg block', [
      pzTxt(320, 24, 'corrosion: a battery the metal builds against itself', 15, fpZ.ink, 'middle', '700'),
      pzBox(420, 40, 200, 52, fpZ.panel, fpZ.sep, 8),
      pzTxt(520, 60, 'E°cell = 1.23 − (−0.44)', 12, fpZ.ink, 'middle', '700'),
      pzTxt(520, 80, '= 1.67 V — rusting is spontaneous', 12, fpZ.red, 'middle', '700'),
      pzTxt(170, 120, 'rust bloom', 12.5, fpZ.red, 'middle', '700'),
      pzTxt(170, 138, 'Fe₂O₃·xH₂O', 12.5, fpZ.red, 'middle', '700'),
      pzCircle(170, 162, 18, fpZ.panel2, fpZ.red, 2),
      pzArrow(170, 196, 170, 184, fpZ.red, 1.6),
      pzTxt(380, 120, 'O₂ + H₂O from the air', 12.5, fpZ.tealInk, 'middle', '700'),
      pzArrow(380, 130, 380, 197, fpZ.tealInk, 1.6),
      pzRect(40, 190, 560, 70, fpZ.white, fpZ.ink, 2),
      pzCircle(170, 225, 26, fpZ.panel2, fpZ.orange, 2.5),
      pzCircle(380, 225, 26, fpZ.panel, fpZ.tealInk, 2.5),
      pzTxt(275, 214, 'e⁻ flow through the metal', 12, fpZ.red, 'middle', '700'),
      pzArrow(202, 228, 348, 228, fpZ.red, 2.2),
      pzRect(545, 196, 52, 58, fpZ.panel2, fpZ.orange, 2.5, 4),
      pzTxt(571, 230, 'Mg', 14, fpZ.orange, 'middle', '700'),
      pzTxt(140, 286, 'anodic spot', 13, fpZ.orange, 'middle', '700'),
      pzTxt(140, 304, 'Fe → Fe²⁺ + 2e⁻  (E° = −0.44 V)', 12.5, fpZ.orange, 'middle', '700'),
      pzTxt(380, 286, 'cathodic spot', 13, fpZ.tealInk, 'middle', '700'),
      pzTxt(380, 304, 'O₂ + 4H⁺ + 4e⁻ → 2H₂O  (E° = +1.23 V)', 12.5, fpZ.tealInk, 'middle', '700'),
      pzTxt(570, 286, 'sacrificial Mg block', 12.5, fpZ.orange, 'middle', '700'),
      pzTxt(570, 302, 'Mg → Mg²⁺ + 2e⁻', 12, fpZ.orange, 'middle', '700'),
      pzTxt(632, 320, 'E° = −2.36 V — more active than Fe', 12, fpZ.orange, 'end'),
      pzTxt(632, 336, 'Fe is protected — Mg corrodes instead', 12, fpZ.ink, 'end'),
      pzTxt(320, 386, 'the couple runs at E°cell 1.67 V with no separation at all — anode and cathode', 12.5, fpZ.ink),
      pzTxt(320, 406, 'sit on ONE surface, and the iron itself closes the circuit', 12.5, fpZ.ink),
      pzTxt(320, 426, 'prevention: paint, Sn/Zn plating, or a sacrificial Mg/Zn block bolted on', 12, fpZ.tealInk),
    ]) },
    { kind: 'para', text: 'Figure 4 assembles the short-circuited cell, and its verdict chip carries the number that explains why prevention is a whole industry: E°cell = 1.23 − (−0.44) = 1.67 V. That is a larger cell potential than the Daniell cell’s 1.10 V — rusting is not marginal chemistry, it is a powerfully spontaneous reaction with a couple as favourable as many designed batteries. The Fe²⁺ released at the anodic spot does not stay divalent for long: dissolved oxygen oxidizes it further to Fe³⁺, and the ferric ions hydrolyze and precipitate as hydrated ferric oxide, Fe₂O₃·xH₂O — the familiar brown scale that blooms above the anodic spot in the figure. The x in the formula is the honest confession that the hydrate’s water content varies with the weather; the Fe₂O₃ core is the constant. Note where the rust forms relative to where the iron dissolves: the anode is eaten, but the rust can deposit near the cathode, which is why pitting — deep holes at anodic spots — can hollow a pipe under rust that looks like a healthy crust.' },
    { kind: 'example', title: 'Price the rusting couple: E°cell = 1.67 V', steps: ['Identify the two spots: anodic Fe → Fe²⁺ + 2e⁻ with E°(Fe²⁺/Fe) = −0.44 V; cathodic O₂ + 4H⁺ + 4e⁻ → 2H₂O with E° = +1.23 V (the Table 2.1 line).', 'Apply the ledger rule E°cell = E°cathode − E°anode, both as reduction potentials: E°cell = 1.23 − (−0.44).', 'Add: 1.23 + 0.44 = 1.67 V.', 'Verdict: with ΔG° = −nFE° this strongly negative, rusting needs no assistance — every moist patch of iron is a running cell, and only interrupting the circuit (coating, plating, sacrificial anode) can stop it.'], answer: 'E°cell = 1.67 V — the rusting couple is more spontaneous than most batteries we build on purpose.' },
    { kind: 'para', text: 'The prevention ladder is the same electrochemistry, climbed in the opposite direction, and each rung interrupts the short circuit at a different point. The lowest rung is a physical barrier: paint, grease, or polymer coatings (bisphenol-type epoxy lacquers are the modern choice) seal the surface away from the moisture film, so no electrolyte, no cell. One rung up is plating: cover the iron with a thin layer of another metal — tin for food cans, zinc for galvanized steel — and the coating either stands between iron and electrolyte or, better, participates. Zinc plating is the clever one: zinc’s couple (Zn²⁺/Zn = −0.76 V) is BELOW iron’s (−0.44 V), so if the coating is scratched, the zinc becomes the anode of the small local cell and corrodes while the exposed iron is forced to be the cathode. Tin plating has the opposite polarity (Sn²⁺/Sn ≈ −0.14 V, above iron): intact tin protects, but a scratch makes iron the anode and the can rusts faster at the scratch than bare steel would — the reason dented tin cans rust in rings.' },
    { kind: 'para', text: 'The top rung is the most elegant: do not coat the iron — hang a more active metal on it and let THAT be the anode. A block of magnesium (E°(Mg²⁺/Mg) = −2.36 V) or zinc bolted to an underground pipeline or a ship’s hull becomes the anode of every local couple on the structure: it oxidizes preferentially, Mg → Mg²⁺ + 2e⁻, floods the metal with electrons, and holds the iron below its oxidation potential so the iron’s own anodic spots go silent. The sacrificial anode corrodes instead of the object — the name is the mechanism — and it is renewed on a schedule, which is vastly cheaper than renewing the pipeline. Figure 4’s right-hand block is that bargain drawn in miniature: the Mg at −2.36 V is more active than the Fe at −0.44 V, so the couple that once rusted the iron now rusts the block, and the pipe survives. The same principle, run with an impressed external current instead of a sacrificial metal, is the basis of the anodic-protection systems that guard long pipelines; the chemistry is identical — keep the iron cathodic and it cannot corrode.' },
    { kind: 'callout', tone: 'insight', title: 'One couple, two careers', text: 'Stand back and notice what the lesson has really built: the SAME couple — O₂ + 4H⁺ + 4e⁻ → 2H₂O at +1.23 V against H₂ at 0.00 V — runs the fuel cell’s cathode AND the rust spot’s cathode. In the fuel cell we court the couple: porous catalysts, pure gases, an engineered electrolyte, 70% of the free energy harvested. In corrosion we flee it: coatings, plating, sacrificial anodes, all to stop the same 1.67 V couple from running. Electrochemistry is indifferent to our intentions — E°cell = 1.23 − (−0.44) is 1.67 V whether the electrons earn money in a spacecraft or eat a fence post — and mastery of this chapter is largely the ability to see which side of that indifference a given piece of hardware sits on.' },
    { kind: 'table', caption: 'The lesson’s five electrochemical devices in one ledger — type, electrodes, electrolyte, and the verdict that classifies each', head: ['Device', 'Type', 'Anode (−) on discharge', 'Cathode (+) on discharge', 'Electrolyte', 'Voltage & verdict'], rows: [['Dry cell (Leclanché)', 'primary', 'Zn can: Zn → Zn²⁺ + 2e⁻', 'C rod + MnO₂: MnO₂ + NH₄⁺ + e⁻ → MnO(OH) + NH₃', 'NH₄Cl + ZnCl₂ moist paste', '~1.5 V; sags as products pile up at the electrodes'], ['Mercury cell', 'primary', 'Zn(Hg): Zn(Hg) + 2OH⁻ → ZnO + H₂O + 2e⁻', 'HgO + C: HgO + H₂O + 2e⁻ → Hg + 2OH⁻', 'KOH + ZnO paste', '~1.35 V CONSTANT — no solution ion changes, Q = 1'], ['Lead storage', 'secondary', 'Pb: Pb + SO₄²⁻ → PbSO₄ + 2e⁻', 'PbO₂: PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻ → PbSO₄ + 2H₂O', '38% H₂SO₄', 'rechargeable; hydrometer reads the acid density'], ['Ni-Cd', 'secondary', 'Cd: Cd + 2OH⁻ → CdO + H₂O + 2e⁻', '2Ni(OH)₃ + 2e⁻ → 2Ni(OH)₂ + 2OH⁻', 'KOH solution', 'Cd + 2Ni(OH)₃ → CdO + 2Ni(OH)₂ + H₂O; long life, costlier'], ['H₂–O₂ fuel cell', 'flow cell (fuel fed in)', 'H₂ electrode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻', 'O₂ electrode: O₂ + 2H₂O + 4e⁻ → 4OH⁻', 'concentrated NaOH', 'E° = 1.23 V; ~70% efficient, water the only product']] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A watch needs a cell whose voltage stays essentially constant over its whole working life. Which chemistry delivers that, and why?',
        options: ['the dry cell — its MnO₂ cathode buffers the potential as the cell discharges', 'the lead storage cell — the hydrometer keeps the acid density automatically adjusted', 'the mercury cell — its overall reaction Zn(Hg) + HgO → ZnO + Hg leaves no solution-phase concentration to change, so Q = 1 and E = E° ≈ 1.35 V throughout', 'the Ni-Cd cell — the KOH electrolyte is circulated so the OH⁻ concentration stays uniform'],
        answer: 2,
        explain: 'Constancy is a Nernst statement: the mercury cell’s overall reaction involves only the amalgam liquid and pure solids, so the reaction quotient Q is a product of unit activities, log Q = 0, and E = E° ≈ 1.35 V for the whole working life. The dry cell’s products accumulate in the paste (its voltage sags from ~1.5 V), the lead storage cell’s acid thins and thickens through every cycle, and the Ni-Cd makes no constancy claim at all.' },
      { q: 'During DISCHARGE of a lead storage battery, what happens to the electrolyte, and what does the garage hydrometer read?',
        options: ['H₂SO₄ is regenerated and the density rises — discharge recharges the acid', 'nothing measurable — H₂SO₄ acts only as a catalyst for the plate reactions', '2 mol of H₂SO₄ are consumed per cycle of Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O, so the acid thins and the hydrometer float sinks', 'water is consumed while the acid concentrates — the float climbs toward the 38% reading'],
        answer: 2,
        explain: 'Both half-reactions consume SO₄²⁻, and the overall discharge converts 2 H₂SO₄ into 2 H₂O: the dense acid literally dilutes as the battery discharges, so the hydrometer — a density float — sinks with the state of charge. Charging reverses the arithmetic and the float climbs back. The other options invert the stoichiometry or misread H₂SO₄ as a catalyst when it is a reactant.' },
      { q: 'In the alkaline hydrogen–oxygen fuel cell, which reaction runs at the CATHODE?',
        options: ['2H₂ + 4OH⁻ → 4H₂O + 4e⁻ — hydrogen oxidized at the porous Pt/Pd surface', 'Zn(Hg) + 2OH⁻ → ZnO + H₂O + 2e⁻', 'Fe → Fe²⁺ + 2e⁻', 'O₂ + 2H₂O + 4e⁻ → 4OH⁻ — oxygen reduced, hydroxide handed back to the electrolyte'],
        answer: 3,
        explain: 'The cathode is where reduction happens, and in the alkaline fuel cell the reduction is of oxygen: O₂ + 2H₂O + 4e⁻ → 4OH⁻, four electrons per O₂. The hydrogen oxidation in the first option runs at the ANODE, and the other two reactions belong to other devices entirely — the mercury cell’s anode and iron’s corrosion anode. This n = 4 cathode is what fixes the fuel-cell ledger at ΔrG° = −4F × 1.23 ≈ −474.3 kJ per 2 mol H₂.' },
      { q: 'Price the rusting couple: anodic Fe → Fe²⁺ + 2e⁻ (E° = −0.44 V) against cathodic O₂ + 4H⁺ + 4e⁻ → 2H₂O (E° = +1.23 V). What is E°cell?',
        options: ['1.67 V — 1.23 − (−0.44); rusting is strongly spontaneous', '0.79 V — the potentials subtracted with the sign of the anode mishandled', '−1.23 V — the cathode potential taken alone with a sign error', '2.36 V — the magnesium couple quoted in place of iron’s'],
        answer: 0,
        explain: 'E°cell = E°cathode − E°anode = 1.23 − (−0.44) = 1.67 V: subtracting a negative reduction potential means adding the magnitudes. The 1.67 V verdict says every moist patch of iron runs a short-circuited battery more favourable than the Daniell cell’s 1.10 V — which is why rusting needs prevention, not persuasion. Option 2 forgets that the anode enters the ledger as −0.44, and option 4 imports a metal that belongs to sacrificial protection, not to the iron couple.' },
      { q: 'A buried steel pipeline needs protection by a sacrificial anode. Which metal fits the job, and what happens to it?',
        options: ['copper (E° = +0.34 V) — it plates onto the steel and coats it against the soil', 'magnesium (E° = −2.36 V) — it becomes the anode of the couple and corrodes itself, holding the steel cathodic', 'tin (E° = −0.14 V) — it sits above iron and plates out harmlessly', 'silver (E° = +0.80 V) — too noble to corrode, so it protects the pipe indefinitely'],
        answer: 1,
        explain: 'A sacrificial anode must be MORE easily oxidized than iron, so its reduction potential must sit below −0.44 V: magnesium at −2.36 V (or zinc at −0.76 V) qualifies, oxidizes in the iron’s place, and floods the structure with electrons that silence the iron’s own anodic spots. Copper and silver sit ABOVE iron — attached, they would make the iron the anode and accelerate the rusting. Tin, also above iron, is why scratched tin cans rust in rings.' },
    ] },
    { kind: 'para', text: 'Two habits carry this lesson out of the device census and back into the examination hall. First: every voltage quoted here is a ledger reading — E°cell from a couple, E = E° − (0.059/n) log Q from its drift, ΔG° = −nFE° from its price — and the devices are just the couples wearing hardware. When a question hands you a battery you have never met, do not hunt for a memorized answer; identify the anode, identify the cathode, subtract the potentials, and ask where the products live. That four-step reflex classified every cell in this lesson and will classify any cell the paper invents. Second: the constancy question — why does one cell hold its voltage and another sag — is ALWAYS a question about Q. If the overall reaction leaves the solution untouched, the voltage is constant (mercury, 1.35 V); if products accumulate or reactants thin, the voltage walks (dry cell from 1.5 V, lead storage through its hydrometer cycle). Quote the Nernst mechanism whenever you quote the verdict, and the answer is complete.' },
    { kind: 'para', text: 'A closing word of honesty about the devices themselves, because the chemistry that makes them useful also makes some of them hazardous. The mercury cell’s immaculate constancy rides on metallic mercury and mercuric oxide — poisons — and the button cells in modern instruments have largely migrated to other chemistries for exactly that reason; the lesson keeps the mercury register because its Q = 1 argument is the cleanest teaching of the Nernst correction in the whole chapter. The Ni-Cd cell’s cadmium is a regulated heavy metal, which is why spent Ni-Cd packs are collected rather than binned. And the sacrificial anode, the most elegant trick in the prevention ladder, is not a fix but a transaction: the Mg block IS being consumed while it protects, on a schedule set by the chemistry of its own −2.36 V couple. Every device in this lesson obeys the same law the chapter opened with — you may choose which half of a redox couple runs where, but the electron arithmetic always balances, and somebody always pays it.' },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Write the electrode reactions of the dry cell and state why its voltage falls from ~1.5 V as the cell works.',
          solution: ['Anode (the zinc can): Zn(s) → Zn²⁺(aq) + 2e⁻.', 'Cathode (carbon rod in the MnO₂ paste): MnO₂(s) + NH₄⁺(aq) + e⁻ → MnO(OH)(s) + NH₃ — manganese drops from +4 to +3, one electron per Mn.', 'The cell is primary: Zn²⁺, NH₃ and MnO(OH) accumulate in the paste, so the reaction quotient Q drifts away from its fresh value as discharge proceeds.', 'Nernst: E = E° − (0.059/n) log Q — as Q grows, the subtracted term grows, and E sags below the fresh ~1.5 V; resting the cell lets products diffuse away from the interfaces and the voltage partially recovers.'],
          answer: 'Zn → Zn²⁺ + 2e⁻ and MnO₂ + NH₄⁺ + e⁻ → MnO(OH) + NH₃; the ~1.5 V sags because Q rises as the products accumulate.' },
        { q: 'Write the overall discharge reaction of the lead storage battery and state exactly what the charger does.',
          solution: ['Anode: Pb(s) + SO₄²⁻(aq) → PbSO₄(s) + 2e⁻; cathode: PbO₂(s) + SO₄²⁻(aq) + 4H⁺(aq) + 2e⁻ → PbSO₄(s) + 2H₂O(l).', 'Add with n = 2: Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O — both plates turn into PbSO₄ and 2 mol of acid are consumed per cycle.', 'The charger forces current backward: the PbSO₄ on one plate is re-reduced to Pb, the PbSO₄ on the other is re-oxidized to PbO₂, and 2 H₂O re-combine with SO₃ to restore the H₂SO₄.', 'Because every species is a solid bolted to a plate or the acid itself, nothing escapes and the cycle repeats — the definition of a secondary battery.'],
          answer: 'Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O on discharge; the charger reverses it, rebuilding Pb, PbO₂ and the acid.' },
      ] },
      { level: 'L3', questions: [
        { q: 'From the overall reaction of the lead storage battery, how many moles of H₂SO₄ are consumed per mole of Pb oxidized at the anode, and why does the hydrometer reading fall during discharge? Show the accounting.',
          solution: ['The overall reaction Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O pairs 1 mol of Pb at the anode with 1 mol of PbO₂ at the cathode and consumes 2 mol of H₂SO₄ per run.', 'Split the 2: the anode half Pb + SO₄²⁻ → PbSO₄ + 2e⁻ takes one sulfate (one H₂SO₄), and the cathode half PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻ → PbSO₄ + 2H₂O takes the second sulfate plus the 4 H⁺ that the two acid molecules supplied.', 'Each consumed H₂SO₄ ends its journey as insoluble PbSO₄ bolted to a plate; the reaction also makes 2 mol of H₂O, which dilutes the remaining acid.', 'The electrolyte therefore loses dense H₂SO₄ and gains light H₂O as discharge proceeds, so its density falls and the hydrometer float sinks — the garage’s direct read-out of the state of charge.'],
          answer: '2 mol of H₂SO₄ per mol of Pb (one at each electrode); the acid thins, so the hydrometer float sinks.' },
        { q: 'Show from the half-reactions that the mercury cell’s electrolyte is a spectator, and state what the Nernst equation therefore says about its voltage through the whole discharge.',
          solution: ['Anode: Zn(Hg) + 2OH⁻ → ZnO + H₂O + 2e⁻; cathode: HgO + H₂O + 2e⁻ → Hg + 2OH⁻.', 'Add the halves: the 2 OH⁻ released at the cathode cancel the 2 OH⁻ consumed at the anode, and the H₂O made at the anode cancels the H₂O consumed at the cathode.', 'Overall: Zn(Hg) + HgO → ZnO + Hg — only pure solids and the amalgam liquid remain; no solution-phase species survives the addition.', 'Nernst: E = E° − (0.059/n) log Q, and here Q is built from unit activities alone (pure condensed phases), so Q = 1, log Q = 0, and E = E° ≈ 1.35 V for the whole working life — the constancy register.'],
          answer: 'Zn(Hg) + HgO → ZnO + Hg; Q = 1 throughout, so E = E° ≈ 1.35 V — constant.',
          figures: [{ caption: 'the mercury-cell constancy walk: the OH⁻ and H₂O cancel exactly in the overall reaction, leaving Q = 1 and E = E° ≈ 1.35 V.', svg: fphysZ(640, 344, 'Mercury cell constancy walk with anode and cathode strips cancelling OH and H2O, overall reaction Zn Hg plus HgO to ZnO plus Hg, and the Q equals 1 verdict box with constant 1.35 volt', [
            pzTxt(320, 24, 'the mercury-cell constancy walk', 15, fpZ.ink, 'middle', '700'),
            pzBox(60, 48, 520, 56, fpZ.white, fpZ.tealInk),
            pzTxt(320, 72, 'anode:  Zn(Hg) + 2OH⁻ → ZnO + H₂O + 2e⁻', 13, fpZ.tealInk, 'middle', '700'),
            pzTxt(320, 92, 'consumes 2 OH⁻, makes 1 H₂O', 12, fpZ.ink),
            pzBox(60, 116, 520, 56, fpZ.white, fpZ.orange),
            pzTxt(320, 140, 'cathode:  HgO + H₂O + 2e⁻ → Hg + 2OH⁻', 13, fpZ.orange, 'middle', '700'),
            pzTxt(320, 160, 'consumes 1 H₂O, makes 2 OH⁻', 12, fpZ.ink),
            pzBox(60, 184, 520, 52, fpZ.panel, fpZ.sep),
            pzTxt(320, 208, 'overall:  Zn(Hg) + HgO → ZnO + Hg', 13.5, fpZ.ink, 'middle', '700'),
            pzTxt(320, 226, 'only solids + the amalgam — the electrolyte cancels completely', 12, fpZ.ink),
            pzBox(60, 250, 520, 72, fpZ.white, fpZ.green),
            pzTxt(320, 274, 'Q = a(ZnO)·a(Hg) / (a(Zn(Hg))·a(HgO)) = 1  →  log Q = 0', 12.5, fpZ.ink, 'middle', '700'),
            pzTxt(320, 300, 'E = E° − (0.059/n)·0 = E° ≈ 1.35 V — constant for life', 12.5, fpZ.tealInk, 'middle', '700'),
          ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'A scratch in a galvanized (zinc-plated) steel sheet exposes iron metal beside zinc metal under a film of moist, aerated water. Build the corrosion cell that forms, compute its E°cell, and decide what corrodes.',
          solution: ['Collect the couples: Zn²⁺/Zn = −0.76 V; Fe²⁺/Fe = −0.44 V; the aerated cathode reaction O₂ + 4H⁺ + 4e⁻ → 2H₂O at +1.23 V.', 'The more negative metal is the anode: zinc (−0.76 V) sits below iron (−0.44 V), so zinc oxidizes, Zn → Zn²⁺ + 2e⁻, and the exposed iron is forced to be the cathode.', 'Price the iron-side verdict if zinc were absent: the iron spot against the oxygen cathode runs E°cell = 1.23 − (−0.44) = 1.67 V — rusting, strongly spontaneous.', 'With zinc present the local couple Zn|Fe reads E°cell = −0.44 − (−0.76) = 0.32 V: modest but positive, and it consumes ZINC, not iron — every electron the zinc releases holds the iron cathodic.', 'Conclusion: the scratch rusts nothing; the zinc around it corrodes sacrificially until it is consumed — the mechanism of galvanization.'],
          answer: 'Zn is the anode (−0.76 V below Fe’s −0.44 V); Zn|Fe runs at 0.32 V and the oxygen couple at 1.67 V — zinc corrodes, the iron is protected.',
          figures: [{ caption: 'the corrosion ledger strip: the two reduction potentials seated on one axis, subtracted by the ledger rule into the 1.67 V verdict.', svg: fphysZ(640, 320, 'Corrosion ledger strip with cathode oxygen couple at plus 1.23 volt and anode iron couple at minus 0.44 volt on one axis, subtraction arrow and verdict chip 1.67 volt rusting spontaneous', [
            pzTxt(320, 24, 'the corrosion ledger: 1.67 V straight off the potential table', 15, fpZ.ink, 'middle', '700'),
            pzTxt(420, 130, 'cathode', 13, fpZ.tealInk, 'middle', '700'),
            pzTxt(420, 150, 'O₂ + 4H⁺ + 4e⁻ → 2H₂O', 12, fpZ.tealInk),
            pzCircle(420, 172, 9, fpZ.panel, fpZ.tealInk, 2),
            pzTxt(420, 196, '+1.23 V', 12.5, fpZ.tealInk, 'middle', '700'),
            pzTxt(160, 130, 'anode', 13, fpZ.orange, 'middle', '700'),
            pzTxt(160, 150, 'Fe → Fe²⁺ + 2e⁻', 12, fpZ.orange),
            pzCircle(160, 172, 9, fpZ.panel2, fpZ.orange, 2),
            pzTxt(160, 196, '−0.44 V', 12.5, fpZ.orange, 'middle', '700'),
            pzLine(100, 172, 540, 172, fpZ.ink, 1.6),
            pzArrow(408, 222, 184, 222, fpZ.red, 2),
            pzTxt(296, 244, 'E°cell = E°cathode − E°anode', 12.5, fpZ.red, 'middle', '700'),
            pzBox(150, 258, 340, 50, fpZ.panel, fpZ.sep),
            pzTxt(320, 280, 'E°cell = 1.23 − (−0.44)', 13, fpZ.ink, 'middle', '700'),
            pzTxt(320, 298, '= 1.67 V — rusting is spontaneous', 12.5, fpZ.red, 'middle', '700'),
          ]) }] },
        { q: 'The full fuel-cell ledger, end to end. (a) Count n for the alkaline hydrogen–oxygen cell. (b) Compute ΔrG° per 2 mol of H₂ at E° = 1.23 V with F = 96487 C mol⁻¹. (c) Compute the electrical work the cell actually delivers at ~70% efficiency, and state in one sentence why the thermal route cannot be judged on ΔG alone.',
          solution: ['(a) Cathode O₂ + 2H₂O + 4e⁻ → 4OH⁻; anode 2H₂ + 4OH⁻ → 4H₂O + 4e⁻; add and cancel to 2H₂ + O₂ → 2H₂O — the run transfers n = 4 electrons.', '(b) Ledger: ΔrG° = −nFE° = −4 × 96487 × 1.23 J; 4 × 96487 = 385,948 C, and 385,948 × 1.23 = 474,316 J.', '(b) continued: ΔrG° ≈ −474.3 kJ per 2 mol H₂ — the free energy the couple offers as electrical work.', '(c) At ~70% efficiency the deliverable work is 0.70 × 474.3 ≈ 332 kJ per 2 mol H₂ — the direct galvanic route, no flame anywhere.', '(d) The thermal route must burn the fuel to heat and pass through a heat engine, so its ceiling is set by the Carnot limit (about 40% in practice), not by ΔG — it can never be compared cell-to-cell without paying that toll first.'],
          answer: 'n = 4; ΔrG° ≈ −474.3 kJ per 2 mol H₂; at ~70% the cell delivers ≈ 332 kJ as electricity — the thermal route is Carnot-capped near 40% of the fuel’s energy.' },
      ] },
    ] },
  ],
}
