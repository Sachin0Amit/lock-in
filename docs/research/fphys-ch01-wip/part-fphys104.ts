import type { Lesson } from '../../../src/data/library/types'
// Seat 1.4 · 'The Gibbs Engine' · helper family D (fpD / fpD2 / fphysD / pd*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fpD = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpD2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysD = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pdTxt = (x: number, y: number, s: string, size = 12.5, color = fpD.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="${fpD.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpD2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pdTxtBare = (x: number, y: number, s: string, size = 12.5): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + fpD2 + '" font-size="' + size + '" fill="#ffffff" text-anchor="middle" font-weight="700">' + s + '</text>'
const pdLine = (x1: number, y1: number, x2: number, y2: number, color = fpD.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pdBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pdRect = (x: number, y: number, w: number, h: number, fill: string, opacity = 1): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${opacity !== 1 ? ` fill-opacity="${opacity}"` : ''}/>`
const pdCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pdArrow = (x1: number, y1: number, x2: number, y2: number, color = fpD.ink, w = 1.8): string =>
  pdLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const pdDot = (cx: number, cy: number, fill = fpD.orange): string => pdCircle(cx, cy, 4.5, fill)
// pdPill: light disc/pill badge, dark ink text — pill width computed from the label.
const pdPill = (cx: number, cy: number, label: string, stroke = fpD.amber, ink = fpD.ink, fill = fpD.white, size = 12.5): string => {
  const w = Math.ceil(label.length * 7.4 + 20)
  return pdBox(cx - w / 2, cy - 12.5, w, 25, fill, stroke, 12.5) + pdTxt(cx, cy + 4.5, label, size, ink, 'middle', '700')
}

export const lessonFphys104: Lesson = {
  id: 'pchem-the-gibbs-engine',
  number: '1.4',
  title: 'The Gibbs Engine',
  concepts: ['Gibbs energy', 'spontaneity', 'the quadrant map', 'flip temperature', 'the equilibrium bridge', 'standard formation Gibbs energy', 'thermodynamics versus kinetics', 'maximum non-expansion work'],
  objectives: [
    'Define Gibbs energy as the one temperature-tagged number that weighs the enthalpy and entropy drivers together, ΔG = ΔH − TΔS, and read its sign as a verdict',
    'Classify any reaction onto the quadrant map from the signs of ΔH and ΔS, and compute the flip temperature T = ΔH/ΔS for the two temperature-divided cards',
    'Work the limestone decomposition completely — ΔH +178.3 kJ mol⁻¹, ΔS +160.6 J K⁻¹ mol⁻¹, ΔG(298) +130.4 kJ mol⁻¹ by two agreeing routes, flip ≈ 1110 K',
    'Run the equilibrium bridge both directions: ΔG° = −2.303 RT log K, with the ozone witness (+163 kJ mol⁻¹ from Kp 2.47 × 10⁻²⁹) and the Problem 5.13 witness (K = 2.4 × 10² from ΔG° −13.6)',
    'Use the ΔfG° formation table honestly — elements carry zero, products minus reactants, and the result must agree with the ΔH − TΔS engine within table rounding',
    'Separate the two registers a ΔG verdict touches: direction (thermodynamics, settled once) and speed (kinetics, a different chapter entirely)',
  ],
  prerequisites: ['pchem-hesss-craft', 'pchem-entropys-direction'],
  sources: ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* Section 1 · Two Drivers, One Engine                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Two Drivers, One Engine' },
    { kind: 'para', text: 'Every reaction you have met so far answered one question at a time. Lesson 1.2 asked HOW MUCH: Hess’s craft turned a handful of measured combustions into any formation enthalpy you needed, and the ledger closed to the joule. Lesson 1.3 asked WHICH WAY: the entropy census counted how energy and matter disperse, and ΔS declared a direction. But reactions do not run one question at a time. Real chemistry carries both ledgers simultaneously — heat flows in or out AND particles order or disperse — and the two verdicts can point in opposite directions. This lesson builds the single number that weighs both at once, at a stated temperature, and that one number runs the rest of this book’s reaction register.' },
    { kind: 'para', text: 'Start with the sharpest disagreement you already own. Iron rusting — the oxidation 4 Fe + 3 O₂ → 2 Fe₂O₃ — carries ΔH = −1648 kJ mol⁻¹: heat pours out, and the energy driver says go, loudly. The same reaction carries ΔS = −549.4 J K⁻¹ mol⁻¹: dispersed gaseous oxygen is caged into an ordered oxide lattice, and the dispersion driver says stop — that much ordering is a huge entropy debt. So which ledger wins? Watch the world answer: gates rust, chains rust, whole cliffs of iron rust. The honest conclusion is not that one driver always beats the other. It is that the verdict depends on TEMPERATURE, and neither of the two numbers you own so far can price that dependence alone.' },
    { kind: 'para', text: 'What the two seats left you is a pair of dials and no instrument to combine them. What you need is one number that weighs the enthalpy ledger AND the entropy ledger at a stated temperature — because the entropy ledger’s weight genuinely changes with temperature. Heat dumped into the surroundings buys more entropy at 298 K than the same heat at 1000 K: the surroundings’ gain is −ΔH divided by T, so a bigger T returns less ordering credit per kilojoule. Temperature is the exchange rate between the two currencies, and any honest referee must carry it inside the arithmetic rather than bolt it on afterwards.' },
    { kind: 'para', text: 'The instrument is Gibbs energy. For a reaction at temperature T, define $\\Delta G = \\Delta H - T\\Delta S$ — the enthalpy change minus the entropy change multiplied by the temperature that prices it. The definition carries its units honestly: keep ΔH in kJ mol⁻¹ and convert ΔS to kJ K⁻¹ mol⁻¹ (divide the tabulated J value by 1000) before multiplying by T. The sign of ΔG is the whole verdict. ΔG < 0 and the combined ledger sits downhill — the reaction can proceed, whether or not anyone has found the route yet. ΔG > 0 and it sits uphill: only the reverse runs. ΔG = 0 exactly, and the drivers cancel — that register is equilibrium, where forward and reverse proceed at identical pace.' },
    { kind: 'para', text: 'Run the engine on the iron witness and the disagreement dissolves. At 298 K the entropy debt is priced at $T\\Delta S = 298 \\times (-0.5494) = -163.7$ kJ mol⁻¹ — the ordering claws back 163.7 of the 1648 kJ the oxidation pays out. The engine nets the two: ΔG = −1648 + 163.7 = −1484.3 kJ mol⁻¹, still enormously negative. Energy wins this round by an order of magnitude, which is why rust wins on Earth. But notice the terms are not symmetric: ΔH is roughly fixed while the penalty TΔS grows in strict proportion to T. Push T high enough and ANY entropy debt becomes unpayable — and that one line of reasoning is the flip temperature this lesson’s whole geography hangs on.' },
    { kind: 'para', text: 'Two disciplines before the map. First, ΔG is a state function computed from state functions: its value depends only on the two registers’ endpoints, never on the route between them — which is exactly why a table can hand you a verdict with no experiment at all. Second, ΔG < 0 is a licence, not a schedule: it says the reaction CAN proceed and says nothing about how fast. Section 5 owns that distinction properly; carry it loosely until then.' },
    { kind: 'callout', tone: 'insight', title: 'The two-driver ledger, in one breath', text: 'Every reaction carries two drivers: enthalpy (heat out is favourable) and entropy (dispersion is favourable). Gibbs energy prices them in one line — ΔG = ΔH − TΔS — with temperature as the exchange rate between them. Negative ΔG means the combined ledger sits downhill and the reaction can proceed; zero means equilibrium; positive means the reverse owns the register. When the two drivers agree, the verdict is permanent. When they disagree, temperature decides which voice is louder — and that decision has an address: the flip temperature.' },
    { kind: 'callout', tone: 'historical', title: 'Yale, 1873–1878: the engine’s architect', text: 'Josiah Willard Gibbs, professor of mathematical physics at Yale, built the engine in a run of papers from 1873 to 1878, the longest titled On the Equilibrium of Heterogeneous Substances. The work was dense, quiet and decades ahead of its audience: American journals barely noticed it, and the register only caught fire when Ostwald translated it into German in 1892 and Le Chatelier into French soon after. The energy function ΔH − TΔS carries his name — Gibbs energy, still often called Gibbs free energy — and the equilibrium bridge of section 4 is his construction too. One of the most consequential instruments in chemistry very nearly sat unread in a library drawer.' },

    /* -------------------------------------------------------------- */
    /* Section 2 · The Quadrant Map                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Quadrant Map' },
    { kind: 'para', text: 'Four sign combinations, four cards. The Gibbs engine sorts every reaction in this chapter onto a two-sign map: ΔH across (negative on the left, positive on the right) and ΔS up (positive on top, negative below). Figure A draws all four cards with their verdicts. The whole skill of this section is reading a reaction onto the correct card in ten seconds: signs first, temperature second, verdict third.' },
    { kind: 'figure', caption: 'The quadrant map: the signs of ΔH and ΔS pick each reaction’s card, and the flip temperature T = ΔH/ΔS divides the two split cards — the −50 kJ witness flips at 500 K, limestone at 1110 K.', svg: fphysD(760, 560, 'The quadrant map of Gibbs spontaneity with four cards: always spontaneous when dH is negative and dS positive, never spontaneous when both signs flip, and two temperature-divided cards split at the flip temperature — the minus fifty kilojoule witness at 500 kelvin and limestone at 1110 kelvin', [
        pdTxt(380, 30, 'the quadrant map: ΔG = ΔH − TΔS sorts every reaction into a card', 14, fpD.tealInk),
        pdTxt(380, 50, 'ΔH across, ΔS up — the signs pick the card, temperature splits the divided cards', 12, fpD.mid),
        pdLine(380, 70, 380, 532, fpD.ink, 1.2),
        pdLine(28, 301, 732, 301, fpD.ink, 1.2),
        pdBox(32, 74, 328, 218, fpD.paper, fpD.sep, 10),
        pdTxt(196, 104, 'ALWAYS SPONTANEOUS', 15, fpD.green, 'middle', '700'),
        pdTxt(196, 126, 'ΔH < 0 · ΔS > 0', 13, fpD.ink, 'middle', '700'),
        pdTxt(196, 148, 'both drivers pull downhill at once:', 12.5, fpD.mid),
        pdTxt(196, 166, 'ΔG = ΔH − TΔS stays negative', 12.5, fpD.ink),
        pdTxt(196, 188, 'at every temperature — no flip exists', 12, fpD.mid),
        pdTxt(196, 214, 'border witness: free expansion,', 12, fpD.ink),
        pdTxt(196, 232, 'ΔH ≈ 0, ΔS +13.4 J K⁻¹ mol⁻¹,', 12, fpD.ink),
        pdTxt(196, 250, 'so ΔG stays negative at every T', 12, fpD.ink),
        pdBox(400, 74, 328, 218, fpD.paper, fpD.sep, 10),
        pdTxt(564, 104, 'SPONTANEOUS ABOVE THE FLIP', 14, fpD.amber, 'middle', '700'),
        pdTxt(564, 126, 'ΔH > 0 · ΔS > 0', 13, fpD.ink, 'middle', '700'),
        pdTxt(564, 148, 'heat in — but dispersion pays it back', 12.5, fpD.mid),
        pdTxt(564, 166, 'once T passes the flip T = ΔH/ΔS', 12.5, fpD.ink),
        pdLine(484, 190, 644, 180, fpD.orange, 1.8, '5 4'),
        pdPill(564, 214, '1110 K'),
        pdTxt(564, 244, 'limestone: ΔH +178.3, ΔS +160.6', 12, fpD.ink),
        pdTxt(564, 262, 'water boiling: flip ≈ 370 K (true: 373 K)', 12, fpD.ink),
        pdBox(32, 310, 328, 218, fpD.paper, fpD.sep, 10),
        pdTxt(196, 340, 'SPONTANEOUS BELOW THE FLIP', 14, fpD.amber, 'middle', '700'),
        pdTxt(196, 362, 'ΔH < 0 · ΔS < 0', 13, fpD.ink, 'middle', '700'),
        pdTxt(196, 384, 'heat out — but ordering charges rent', 12.5, fpD.mid),
        pdTxt(196, 402, 'that grows with T: runs while T < ΔH/ΔS', 12.5, fpD.ink),
        pdLine(116, 430, 276, 420, fpD.orange, 1.8, '5 4'),
        pdPill(196, 450, '500 K'),
        pdTxt(196, 480, 'witness: ΔH −50, ΔS −100 J K⁻¹ mol⁻¹', 12, fpD.ink),
        pdTxt(196, 498, 'iron rusting: ΔS −549.4, flip ≈ 3000 K', 12, fpD.ink),
        pdTxt(196, 516, 'so iron rusts at every practical temperature', 12, fpD.ink),
        pdBox(400, 310, 328, 218, fpD.paper, fpD.sep, 10),
        pdTxt(564, 340, 'NEVER SPONTANEOUS', 15, fpD.red, 'middle', '700'),
        pdTxt(564, 362, 'ΔH > 0 · ΔS < 0', 13, fpD.ink, 'middle', '700'),
        pdTxt(564, 384, 'both drivers pull uphill at once:', 12.5, fpD.mid),
        pdTxt(564, 402, 'ΔG = ΔH − TΔS stays positive', 12.5, fpD.ink),
        pdTxt(564, 424, 'no temperature rescues the forward', 12, fpD.mid),
        pdTxt(564, 442, 'direction — only the reverse runs', 12, fpD.mid),
        pdTxt(564, 468, 'witness: the reverse of every', 12, fpD.ink),
        pdTxt(564, 486, 'always-spontaneous reaction', 12, fpD.ink),
        pdTxt(380, 552, 'ΔH < 0 left · ΔH > 0 right · ΔS > 0 up · ΔS < 0 down — signs pick the card, T divides the splits', 12.5, fpD.ink),
      ]) },
    { kind: 'para', text: 'Two cards never consult a thermometer. Top-left — ΔH < 0 with ΔS > 0 — heat out AND dispersion up: both drivers pull downhill, ΔG = ΔH − TΔS stays negative at every temperature, and no flip exists. The register’s cleanest witness sits on this card’s edge: the free expansion of lesson 1.1, where an ideal gas spreads into a vacuum with ΔH ≈ 0 and ΔS = +13.4 J K⁻¹ mol⁻¹ — the engine returns ΔG = −T × 0.0134, negative at every positive temperature, which is exactly why the gas needs no push at all. Bottom-right is the same verdict inverted: ΔH > 0 with ΔS < 0, both drivers uphill, ΔG positive at every temperature, never spontaneous. Nothing you do to the temperature rescues the forward direction; only the reverse reaction — an always-card reaction — can run.' },
    { kind: 'para', text: 'The two diagonal cards are where temperature earns its seat at the table. Bottom-left — ΔH < 0 with ΔS < 0 — heat out but ordering in: the enthalpy driver pays and the entropy driver charges, and the charge grows in strict proportion to T. Set ΔG = ΔH − TΔS = 0 and solve: $T_{\\text{flip}} = \\Delta H / \\Delta S$ — the flip temperature, where the two drivers exactly cancel. Below it ΔG is negative and the reaction runs; above it the entropy bill outgrows the enthalpy payout and the reverse takes over. Top-right — ΔH > 0 with ΔS > 0 — is the same bargain mirrored: heat must be paid in, but dispersion pays it back at a rate set by T, so the reaction is refused below its flip and runs above it.' },
    { kind: 'para', text: 'Work the chapter’s own witness and watch the map compute. A reaction carries ΔH = −50 kJ mol⁻¹ and ΔS = −100 J K⁻¹ mol⁻¹ — heat out, ordering in, the bottom-left card, so a flip must exist: $T_{\\text{flip}} = 50000 / 100 = 500$ K. Probe below it: $\\Delta G(300) = -50 - 300 \\times (-0.100) = -20$ kJ mol⁻¹ — it runs. Probe above: $\\Delta G(600) = -50 + 60 = +10$ kJ mol⁻¹ — refused, and the reverse now owns the register. One reaction, two verdicts, divided cleanly at 500 K; on Figure A that reaction is the pill in the bottom-left card.' },
    { kind: 'para', text: 'The same arithmetic prices reactions you have already met, and the flip temperatures it returns are worth keeping as landmarks. Iron oxidation: 1648000 ÷ 549.4 ≈ 3000 K — the flip sits far above every temperature Earth offers, so rust wins everywhere here. Methane combustion: ΔS = −242.8 J K⁻¹ mol⁻¹ (three gas molecules collapse to one plus a liquid) against ΔH = −890.3 kJ mol⁻¹ gives 890300 ÷ 242.8 ≈ 3667 K — combustion is spontaneous below a furnace no domestic flame reaches. Water vapourisation is the finest check of all: ΔH = +44.01 kJ mol⁻¹ with ΔS = +118.9 J K⁻¹ mol⁻¹ puts the flip at 44010 ÷ 118.9 ≈ 370 K — and water actually boils at 373 K. The three-kelvin gap is the honest aside this book keeps making: ΔH and ΔS were tabulated at 298 K and drift slowly as T rises, so the engine’s first pass lands within one percent of the truth.' },
    { kind: 'para', text: 'So the working craft is a three-step scan, and it is the same scan in every costume the examiner wears. Read the signs of ΔH and ΔS and name the card. If the card is a divided one, compute the flip — with the unit trap disarmed first. Compare the probe temperature with the flip and read the verdict off the correct side. The exercises run this scan on all four cards, and the quiz holds the misreads up for inspection.' },
    { kind: 'callout', tone: 'warn', title: 'The unit trap in T = ΔH/ΔS', text: 'The flip formula only works when the two drivers share units: ΔH in kJ mol⁻¹ demands ΔS in kJ K⁻¹ mol⁻¹, so divide the tabulated J value by 1000 before dividing. Limestone’s flip is 178300 ÷ 160.6 ≈ 1110 K — not 178.3 ÷ 160.6 = 1.1 K, which would return absurd warmth and a wrong verdict. Make the conversion a reflex: the moment a J K⁻¹ mol⁻¹ value enters a Gibbs computation, it leaves as kJ.' },

    /* -------------------------------------------------------------- */
    /* Section 3 · The Limestone Flip                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Limestone Flip' },
    { kind: 'para', text: 'The chapter’s full-length witness is the reaction sitting on every classroom shelf: limestone. Chalk, limestone and marble are all calcium carbonate, and every lime kiln in history exists to roast it into quicklime: CaCO₃ → CaO + CO₂. The question this section answers completely, from raw tables to verdict, is the one a kiln operator actually asks: at 298 K, in the cool register, does the decomposition run — and if not, where does the verdict change?' },
    { kind: 'para', text: 'Take the enthalpy ledger first, with lesson 1.2’s craft. The formation enthalpies are pinned: CaO −635.1, CO₂ −393.5, calcite (the mineral register of CaCO₃) −1206.9 kJ mol⁻¹. Products minus reactants: $\\Delta H = (-635.1 + (-393.5)) - (-1206.9) = -1028.6 + 1206.9 = +178.3$ kJ mol⁻¹. Strongly endothermic — a decomposition must be paid for in heat, as anyone who has watched a kiln burn fuel already suspects. But endothermic does not mean impossible; the second driver still has a vote.' },
    { kind: 'para', text: 'Now the entropy ledger, with lesson 1.3’s census. The standard molar entropies are CaO 39.8, CO₂ 213.7, calcite 92.9 J K⁻¹ mol⁻¹. Products minus reactants: $\\Delta S = 39.8 + 213.7 - 92.9 = +160.6$ J K⁻¹ mol⁻¹. The direction is unmistakable: a solid splits into a solid plus a GAS, and gas-forming is the most reliable dispersion win in the chapter. One driver demands payment (+178.3), the other drives forward (+160.6) — the top-right card of Figure A, spontaneous above the flip, refused below it.' },
    { kind: 'para', text: 'Figure B draws the engine’s output as a thermometer, and the first reading on it is the room-temperature verdict. At 298 K the entropy rebate has only been priced at $298.15 \\times 0.1606 = 47.9$ kJ mol⁻¹, so ΔG = 178.3 − 47.9 = +130.4 kJ mol⁻¹. Decisively positive: limestone holds together at room temperature, on a shelf, in a quarry, in the bones of a cathedral. No kiln, no quicklime — the engine refuses the decomposition at 298 K by a margin larger than most reaction enthalpies.' },
    { kind: 'figure', caption: 'The limestone flip thermometer, drawn to scale: ΔG = 178.3 − 0.1606·T descends from +130.4 kJ mol⁻¹ at 298 K, crosses zero on the light disc at 1110 K, and keeps falling — quicklime becomes the favoured register above the flip.', svg: fphysD(760, 480, 'The limestone flip thermometer drawn to scale: the line dG equals 178.3 minus 0.1606 times T falls from plus 130.4 at 298 kelvin, crosses zero at 1110 kelvin on a light disc badge, and keeps falling to about minus 63 at 1500 kelvin', [
        pdTxt(380, 28, 'the limestone flip thermometer: ΔG = 178.3 − 0.1606·T in kJ mol⁻¹', 14, fpD.tealInk),
        pdTxt(380, 48, 'CaCO₃ → CaO + CO₂ — the decomposition turns favourable above the 1110 K flip', 12, fpD.mid),
        pdPill(300, 72, 'T < 1110 K → ΔG > 0'),
        pdPill(613, 72, 'T > 1110 K → ΔG < 0'),
        pdRect(90, 90, 426.6, 310, '#fff7ed'),
        pdRect(516.6, 90, 193.4, 310, '#ecfdf5'),
        pdLine(90, 90, 710, 90, fpD.sep, 1),
        pdLine(90, 161.5, 710, 161.5, fpD.sep, 1),
        pdLine(90, 233.1, 710, 233.1, fpD.sep, 1),
        pdLine(90, 376.2, 710, 376.2, fpD.sep, 1),
        pdLine(90, 304.6, 710, 304.6, fpD.ink, 1.6),
        pdTxt(84, 94, '+180', 12, fpD.mid, 'end'),
        pdTxt(84, 165.5, '+120', 12, fpD.mid, 'end'),
        pdTxt(84, 237.1, '+60', 12, fpD.mid, 'end'),
        pdTxt(84, 308.6, '0', 12, fpD.ink, 'end', '700'),
        pdTxt(84, 380.2, '−60', 12, fpD.mid, 'end'),
        pdLine(90, 90, 90, 400, fpD.ink, 1.6),
        pdLine(90, 400, 710, 400, fpD.ink, 1.6),
        pdLine(90, 400, 90, 406, fpD.ink, 1.2), pdLine(214, 400, 214, 406, fpD.ink, 1.2), pdLine(338, 400, 338, 406, fpD.ink, 1.2),
        pdLine(462, 400, 462, 406, fpD.ink, 1.2), pdLine(586, 400, 586, 406, fpD.ink, 1.2), pdLine(710, 400, 710, 406, fpD.ink, 1.2),
        pdTxt(90, 420, '250', 12, fpD.ink), pdTxt(214, 420, '500', 12, fpD.ink), pdTxt(338, 420, '750', 12, fpD.ink),
        pdTxt(462, 420, '1000', 12, fpD.ink), pdTxt(586, 420, '1250', 12, fpD.ink), pdTxt(710, 420, '1500', 12, fpD.ink),
        pdLine(90, 139.9, 710, 380.6, fpD.orange, 2.5),
        pdDot(113.8, 149.0),
        pdPill(240, 120, 'ΔG(298) = +130.4'),
        pdTxt(280, 262, 'ΔG > 0: refused', 12, fpD.orange),
        pdTxt(580, 360, 'ΔG < 0: favoured', 12, fpD.green),
        pdCircle(516.6, 304.6, 26, fpD.white, fpD.amber, 2),
        pdTxt(516.6, 308.6, '1110 K', 12, fpD.ink, 'middle', '700'),
        pdLine(516.6, 330.6, 516.6, 400, fpD.ink, 1.2, '4 4'),
        pdTxt(400, 442, 'T in kelvin', 12.5, fpD.ink),
        pdTxt(400, 464, 'left of the flip ΔG > 0: calcite holds · right of it ΔG < 0: quicklime + CO₂ favoured', 12, fpD.mid),
      ]) },
    { kind: 'para', text: 'One number from one route is a claim; the same number from two independent routes is a result. The formation table of Gibbs energies — Lange’s register — carries ΔfG°(CaO) = −603.3, ΔfG°(CO₂) = −394.4, ΔfG°(calcite) = −1129.1 kJ mol⁻¹. Products minus reactants: (−603.3 − 394.4) − (−1129.1) = −997.7 + 1129.1 = +131.4 kJ mol⁻¹. The two routes agree within 1 kJ — 130.4 against 131.4 — and on Figure B’s scale the two answers are the same dot. The 0.98 kJ gap is table rounding, not physics: each table carries its own sig-figs and its own reference measurements. Chemguide’s independent register returns the same witness once more, at +178 kJ and +0.1604 kJ K⁻¹ mol⁻¹, computing +131 kJ at 293 K — the same dot again, at a slightly different temperature. When two routes and three tables land within a kilojoule of one another, the verdict is as solid as this book’s arithmetic gets.' },
    { kind: 'para', text: 'The thermometer’s real payload is the crossing. Set ΔG = 0 and solve: $T = \\Delta H / \\Delta S = 178300 / 160.6 \\approx 1110$ K. Below 1110 K the decomposition is uphill; above it, downhill — and the line keeps falling at 0.1606 kJ mol⁻¹ per kelvin, so at 1500 K ΔG sits near −62.6 kJ mol⁻¹ and the decomposition is firmly the favoured register. That crossing explains the geography of the lime industry: limestone sits inert in quarries at 298 K, and kilns are run well above 1110 K to force the flip. Quicklime plus carbon dioxide is not a worse register — it is a hotter one, and the driver arithmetic says so to the kelvin.' },
    { kind: 'para', text: 'Read the numbers back off Figure B and the engine’s structure is naked. At every temperature the verdict is +178.3 — the unpaid heat bill — minus 0.1606·T, the dispersion rebate. At 298 the rebate is 47.9 and the bill wins by 130.4. At 1110 the two cancel exactly. Above 1110 the rebate wins and the sign flips for good. One straight line, one crossing, one kiln industry’s worth of consequences.' },
    { kind: 'callout', tone: 'exam', title: 'The flip-temperature question', text: 'Flip-temperature questions are three-liners, and examiners set them because each line is a distinct skill. Line one: ΔH by products minus reactants from formation enthalpies — limestone gives +178.3 kJ mol⁻¹. Line two: ΔS the same way from entropy tables, converted to kJ K⁻¹ mol⁻¹ — +160.6 ÷ 1000. Line three: divide and STATE THE SIDE: T = ΔH/ΔS ≈ 1110 K, spontaneous above it because both drivers are positive, refused below. Full marks live on the final clause — a bare number without the side is half an answer.' },

    /* -------------------------------------------------------------- */
    /* Section 4 · The Equilibrium Bridge                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Equilibrium Bridge' },
    { kind: 'para', text: 'So far ΔG has answered verdicts at a standard state: pure reactants becoming pure products, everything at 1 bar and 298 K. But a positive ΔG° does not mean NO products form — it means equilibrium sits on the reactant side, and the size of ΔG° measures how far. The Gibbs engine connects the verdict register to the position register with one line: $\\Delta G^\\circ = -2.303\\,RT\\log K$, where K is the equilibrium constant of the reaction and the logarithm is base ten. That line is the equilibrium bridge, and it runs in both directions.' },
    { kind: 'para', text: 'Read what the bridge charges. At 298 K the constant is 2.303 × 8.314 × 298 = 5705.8 J mol⁻¹ ≈ 5.706 kJ mol⁻¹, so every single unit of log K costs 5.706 kJ mol⁻¹ of ΔG°. A reaction with K = 1 sits exactly at equilibrium and carries ΔG° = 0. Push K down to 0.1 — log K = −1 — and the standard register is charged +5.7 kJ mol⁻¹; push K up to 10 and the register pays out 5.7. Ten powers of ten in K is 57 kJ mol⁻¹; twenty-nine is 163. The bridge prices distance-from-equilibrium in kilojoules, one decade at a time.' },
    { kind: 'para', text: 'The register’s ozone witness runs the bridge in its natural direction. NCERT Problem 5.12 gives Kp = 2.47 × 10⁻²⁹ for the formation 3 O₂ → 2 O₃ at 298 K — a number so small the reaction barely manufactures ozone at all. Convert: log Kp = −28.6, so ΔG° = −5.706 × (−28.6) = +163 kJ mol⁻¹. The verdict register confirms it independently: Lange’s formation table lists ΔfG°(O₃) = +163.2 kJ mol⁻¹, and the bridge returns 163.2 on the nose. Ozone is the rare compound that sits UPHILL of its elements — which is why stratospheric ozone exists only because sunlight pays the bill, and why it collapses back to O₂ the moment it can.' },
    { kind: 'para', text: 'Figure C lays the bridge out as a number line, and its reverse crossing is just as useful. NCERT Problem 5.13 hands you ΔG° = −13.6 kJ mol⁻¹ and asks for K. Run the bridge backwards: $\\log K = 13.6 / 5.706 = 2.38$, so $K = 10^{2.38} = 2.4 \\times 10^{2}$ — products dominate the register, exactly what a negative ΔG° promises. Two problems, one machine: +163 kJ mol⁻¹ buys a K near 10⁻²⁹, −13.6 buys one near 10², and the exchange rate is the same 5.706 kJ mol⁻¹ per decade in both directions.' },
    { kind: 'figure', caption: 'The equilibrium bridge at 298 K: every ΔG° lands on a log K — ozone’s +163 kJ mol⁻¹ pins Kp near 10⁻²⁹ (reactants rule), Problem 5.13’s −13.6 kJ mol⁻¹ lifts K to 2.4 × 10² (products rule).', svg: fphysD(760, 340, 'The K bridge number line at 298 kelvin: upper row reads dG standard in kilojoules per mole from plus 171 at log K minus 30 down to minus 171 at plus 30; ozone marks log K near minus 28.6 and Problem 5.13 marks log K at plus 2.38', [
        pdTxt(380, 28, 'the K bridge at 298 K: ΔG° = −2.303 RT log K', 14, fpD.tealInk),
        pdTxt(380, 48, 'log K = −ΔG° ÷ 5.706 — every standard Gibbs energy converts to an equilibrium register', 12, fpD.mid),
        pdTxt(380, 118, 'upper row: ΔG° in kJ mol⁻¹ · lower row: log K', 12, fpD.mid),
        pdTxt(70, 138, '+171', 12, fpD.mid), pdTxt(176.7, 138, '+114', 12, fpD.mid), pdTxt(283.3, 138, '+57', 12, fpD.mid),
        pdTxt(390, 138, '0', 12, fpD.ink, 'middle', '700'), pdTxt(496.7, 138, '−57', 12, fpD.mid), pdTxt(603.3, 138, '−114', 12, fpD.mid), pdTxt(710, 138, '−171', 12, fpD.mid),
        pdLine(390, 146, 390, 168, fpD.ink, 1.5),
        pdLine(70, 155, 710, 155, fpD.ink, 2.2),
        pdLine(70, 150, 70, 160, fpD.ink, 1.2), pdLine(176.7, 150, 176.7, 160, fpD.ink, 1.2), pdLine(283.3, 150, 283.3, 160, fpD.ink, 1.2),
        pdLine(390, 150, 390, 160, fpD.ink, 1.2), pdLine(496.7, 150, 496.7, 160, fpD.ink, 1.2), pdLine(603.3, 150, 603.3, 160, fpD.ink, 1.2), pdLine(710, 150, 710, 160, fpD.ink, 1.2),
        pdTxt(70, 180, '−30', 12, fpD.ink, 'middle', '700'), pdTxt(176.7, 180, '−20', 12, fpD.ink, 'middle', '700'), pdTxt(283.3, 180, '−10', 12, fpD.ink, 'middle', '700'),
        pdTxt(390, 180, '0', 12, fpD.ink, 'middle', '700'), pdTxt(496.7, 180, '+10', 12, fpD.ink, 'middle', '700'), pdTxt(603.3, 180, '+20', 12, fpD.ink, 'middle', '700'), pdTxt(710, 180, '+30', 12, fpD.ink, 'middle', '700'),
        pdTxt(215, 210, 'K < 1 — reactants dominate', 12, fpD.orange),
        pdTxt(545, 210, 'K > 1 — products dominate', 12, fpD.green),
        pdLine(84.9, 160, 84.9, 242, fpD.orange, 1.6, '4 4'),
        pdCircle(84.9, 258, 16, fpD.white, fpD.orange, 2),
        pdTxt(84.9, 262.5, 'O₃', 12.5, fpD.ink, 'middle', '700'),
        pdPill(222, 258, 'Kp = 2.47×10⁻²⁹ → ΔG° = +163', fpD.orange),
        pdLine(415.4, 160, 415.4, 242, fpD.teal, 1.6, '4 4'),
        pdCircle(415.4, 258, 16, fpD.white, fpD.teal, 2),
        pdTxt(415.4, 262.5, '13.6', 12, fpD.ink, 'middle', '700'),
        pdPill(540, 258, 'ΔG° = −13.6 → K = 2.4×10²', fpD.teal),
        pdTxt(380, 322, '5.706 kJ mol⁻¹ = 2.303 × 8.314 × 298 ÷ 1000 — the 298 K bridge constant', 12, fpD.ink),
      ]) },
    { kind: 'para', text: 'The bridge is what makes the formation table of Gibbs energies usable, and the convention is lesson 1.2’s ported over intact. Every element in its standard state carries ΔfG° = 0 — graphite, O₂, N₂, H₂, Na, Cl₂ all sit at zero by agreement — and every compound’s ΔfG° is the Gibbs energy of forming one mole of it FROM those elements, measured against that shared zero. Because formation is the common origin, any reaction’s standard Gibbs energy is products minus reactants with coefficients counted: $\\Delta_r G^\\circ = \\sum \\nu \\Delta_f G^\\circ(\\text{products}) - \\sum \\nu \\Delta_f G^\\circ(\\text{reactants})$. Section 3 already ran the machinery on limestone and landed +131.4; the table below is the shelf the machinery reads from.' },
    { kind: 'table', head: ['Substance', 'ΔfG° in kJ mol⁻¹', 'How to read the entry'], rows: [
      ['CO₂ (g)', '−394.4', 'burnt carbon: forming it from graphite and O₂ pays out heavily'],
      ['H₂O (l)', '−237.1', 'liquid water, deep and stable below its elements'],
      ['H₂O (g)', '−228.6', 'the vapour sits 8.5 kJ mol⁻¹ higher — the dispersion it carries is not free'],
      ['NH₃ (g)', '−16.4', 'barely negative: ammonia sits close to equilibrium with its elements'],
      ['NaCl (s)', '−384.1', 'the ionic lattice lands in a deep register'],
      ['C₂H₅OH (l)', '−174.8', 'ethanol: moderately stable against its elements'],
      ['glucose (s)', '−910.6', 'the deep store biology runs on — and combustion pays it all back'],
      ['O₃ (g)', '+163.2', 'the one positive entry: ozone is uphill of its elements, and the bridge says Kp ≈ 10⁻²⁹'],
    ] },
    { kind: 'para', text: 'Why does assigning elements zero work at all? Because Gibbs energy, like enthalpy, is only ever measured as a difference — ΔG is a state function, and state functions have no absolute altitude, only separations. Picking the elements as the shared origin is bookkeeping, not a claim that elements are worthless; it is the same agreement that made ΔfH tables usable in lesson 1.2, ported to a second register. The payoff is the same too: any reaction you can write, you can price — products minus reactants, one table, no calorimeter, no kiln.' },
    { kind: 'callout', tone: 'insight', title: 'One bridge, two registers', text: 'ΔG° and K are the same fact written in two languages. ΔG° = −2.303 RT log K converts a verdict into a position: at 298 K, every 5.706 kJ mol⁻¹ of ΔG° is exactly one power of ten in K. Ozone’s +163 kJ mol⁻¹ is Kp ≈ 10⁻²⁹ — reactants rule; Problem 5.13’s −13.6 kJ mol⁻¹ is K ≈ 240 — products rule. When the equilibrium chapter later asks where a reaction actually settles, this bridge is the road it arrives on.' },

    /* -------------------------------------------------------------- */
    /* Section 5 · Reading ΔG in the Real Register                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Reading ΔG in the Real Register' },
    { kind: 'para', text: 'The most misread number in the chapter is a negative ΔG. It does not say the reaction is running. It does not say the reaction is running soon. It says the register sits downhill — that the reaction CAN proceed — and that is all it says. The cleanest proof is one you can watch: rust. The engine priced iron oxidation at ΔG = −1484.3 kJ mol⁻¹ at 298 K, one of the most decisively negative verdicts in the whole Gibbs register, and yet the photograph beside this paragraph shows the consequence taking years to cross a chain. Spontaneity you can watch — moving at the speed of patience.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-1-4-rust.webp', alt: 'Macro photograph of orange rust blooming across the twisted links of an old iron chain, the visible face of a Gibbs-decisive oxidation running at years per millimetre', caption: 'Spontaneity you can watch: the Gibbs engine signed iron rusting long ago — ΔG ≈ −1484 kJ mol⁻¹ — and kinetics sets the pace, millimetre by patient millimetre.' },
    { kind: 'para', text: 'Diamond makes the second, sharper witness. Graphite is carbon’s standard-state reference — ΔfG° = 0 by convention — and diamond sits slightly above that zero: the allotropic register diamond occupies is not the favoured one at 298 K. The engine’s verdict for diamond → graphite is therefore negative — the conversion is downhill — and yet every diamond ever handed down a generation is still a diamond. Two Gibbs-negative processes, rusting and graphitising, both licensed by the engine and both proceeding at speeds no laboratory session will ever display. The verdict register and the stopwatch register are simply different books.' },
    { kind: 'para', text: 'What stands between a licence and a pace is the activation barrier, and that barrier belongs to a different discipline: kinetics. The Gibbs engine reads only the endpoints — the altitude of reactants versus products — and declares the slope. Kinetics reads the road between them: the pass the molecules must climb, how many carry enough energy to climb it, and how often a climb ends in the product valley. Rusting is Gibbs-decisive and kinetically stingy: the pass is high, the climb is slow, and so the most decisively spontaneous reaction you own takes years to finish a sentence. The full machinery of barriers and rates is the kinetics chapters’ business — but from this lesson forward keep the two books separate: direction from ΔG, speed from kinetics, and never let one borrow the other’s vocabulary.' },
    { kind: 'para', text: 'A negative ΔG also carries a second, quieter meaning that the engine’s accounting makes natural: the Gibbs energy change is the MAXIMUM non-expansion work the reaction can deliver. A reaction with ΔG = −1484.3 kJ mol⁻¹ can hand over at most 1484.3 kJ mol⁻¹ of useful work — electrical, mechanical, chemical — before the ledger is spent, and the word maximum is doing the honest work: real machines harvest some fraction of the ceiling, never more than it. This first-pass statement is enough to explain why the register bothers with Gibbs energy at all — it is not merely a verdict but a price, the currency every engine, cell and battery later trades in.' },
    { kind: 'para', text: 'One more register habit worth owning: because ΔG is a state function, the number you quote does not depend on the route the reaction actually takes. The engine reads endpoints, tables supply endpoints, and the verdict follows — the route matters enormously to kinetics and to engineering, and not at all to the sign of ΔG. That route-independence is precisely why two independent tables could return the same limestone verdict within a kilojoule in section 3: state functions make table bookkeeping lawful, and the two-route agreement was the audit of that lawfulness.' },
    { kind: 'callout', tone: 'warn', title: 'ΔG < 0 is NOT “fast”', text: 'If you remember one misread from this lesson, make it this one. Negative ΔG licenses a process; the pace is kinetics’ property, set by the activation barrier — rust is the everyday proof, diamond the heirloom proof. Conversely, a positive ΔG does not mean nothing happens: it means the REVERSE runs, and the forward direction needs feeding — a kiln held above 1110 K, or sunlight paying for ozone. Say direction, say kinetics, or say both — never confuse them.' },

    /* -------------------------------------------------------------- */
    /* Section 6 · The Exam Craft                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Craft' },
    { kind: 'para', text: 'Every Gibbs question this chapter’s examiner can set is one of three questions wearing different clothes. Question one: compute ΔG at 298 K. Question two: find the flip temperature. Question three: classify the quadrant and read the verdict at an arbitrary T. Master the three ladders and the chapter is yours; the worked witnesses below re-run the two you already own — the quadrant witness and the limestone flip — in exam format.' },
    { kind: 'para', text: 'Ladder one, compute ΔG at 298. Collect ΔH by formation sums (products minus reactants), collect ΔS the same way from entropy tables, convert ΔS to kJ K⁻¹ mol⁻¹, then price: ΔG = ΔH − TΔS at T = 298 — or 298.15 when the register is feeling precise; on these witnesses the difference is under 0.1 kJ. The limestone run: +178.3 − 298.15 × 0.1606 = +130.4 kJ mol⁻¹. Cross-check against the ΔfG° table whenever the question offers one: +131.4, agreement within 1 kJ, and say so — the honesty clause is worth marks in this book’s register.' },
    { kind: 'para', text: 'Ladder two, the flip temperature. Set ΔG = 0 and divide: T = ΔH/ΔS, units converted, SIDE stated. Limestone: 178300 ÷ 160.6 ≈ 1110 K, spontaneous above. The quadrant witness: 50000 ÷ 100 = 500 K, spontaneous below — because the signs differ, the side differs, and quoting the side is the half-answer examiners withhold marks for.' },
    { kind: 'para', text: 'Ladder three, the quadrant. Name the card from the two signs; the card names whether a flip exists at all. The always and never cards end the question immediately — every temperature shares one verdict — and the two divided cards hand you to ladder two with the probe temperature in hand. At the census level this is a ten-second read, and it is the read the exercise set drills on all four cards at once.' },
    { kind: 'para', text: 'One further distinction belongs in every exam answer: the standard register versus the actual one. ΔG° is computed for pure substances at 1 bar — a bookkeeping state, not the state of your beaker. The actual Gibbs energy tracks the mixture you actually have through $\\Delta G = \\Delta G^\\circ + RT\\ln Q$, where Q is the reaction quotient — products over reactants, each raised to its coefficient, evaluated at the moment in question. When Q = 1 the two registers coincide; when Q < 1 (reactant-heavy) the actual ΔG sits lower than ΔG° and the reaction is more willing than its standard verdict suggests; when Q > 1 it sits higher. This lesson names the machinery and its logic; the equilibrium chapter owns the full Q arithmetic — and the bridge of section 4 is precisely the Q = 1 station on that line.' },
    { kind: 'example', title: 'Three ladder runs on pinned witnesses', steps: [
      'Run one — verdict at 298: the quadrant witness (ΔH −50 kJ mol⁻¹, ΔS −100 J K⁻¹ mol⁻¹) prices to ΔG(298) = −50 + 29.8 = −20.2 kJ mol⁻¹ — spontaneous, two kelvin-shifted from the pinned ΔG(300) = −20.',
      'Run two — the flip: limestone divides at 178300 ÷ 160.6 ≈ 1110 K; the same division on the witness gives 500 K. The two numbers are the chapter’s two temperature addresses.',
      'Run three — the quadrant read: witness (−, −) is the below-flip card, so 300 K runs and 600 K refuses; limestone (+, +) is the above-flip card, so 298 K refuses and any kiln temperature above 1110 K runs.',
    ], answer: 'Compute ΔG, divide for the flip, name the card and the side — three ladders, every Gibbs question.' },
    { kind: 'callout', tone: 'exam', title: 'What full marks look like', text: 'A full-mark Gibbs answer carries four items: the drivers (ΔH and ΔS, with units), the engine’s number at the stated temperature, the flip temperature when the card is divided, and the VERDICT WITH ITS SIDE — spontaneous above ≈ 1110 K, not merely 1110 K. Two honest extras earn credit: acknowledging table rounding when two routes disagree by under a kJ, and refusing to claim speed from ΔG. Memorise the limestone register — +178.3, +160.6, +130.4, +131.4, 1110 K — it is the chapter’s benchmark, and it travels.' },
    { kind: 'para', text: 'The engine is built, mapped, bridged and drilled. One register of the chapter’s machinery remains, and it is the most practical one: what happens to heat itself when reactions run — heat capacities, calorimetry, and the measurement side of everything this lesson has priced. Lesson 1.5 picks up the calorimeter exactly where lesson 1.1 left it.' },

    { kind: 'quiz', items: [
      { q: 'A reaction carries ΔH = −50 kJ mol⁻¹ and ΔS = −100 J K⁻¹ mol⁻¹. What does the Gibbs engine return at 600 K?', options: ['ΔG = −90 kJ mol⁻¹ — strongly spontaneous at 600 K', 'ΔG = −10 kJ mol⁻¹ — still spontaneous at 600 K', 'ΔG = +10 kJ mol⁻¹ — the ordering driver has won and the reaction refuses', 'ΔG = 0 — 600 K is exactly the flip temperature'], answer: 2, explain: 'The engine prices $T\\Delta S = 600 \\times (-0.100) = -60$ kJ mol⁻¹, so ΔG = −50 + 60 = +10 kJ mol⁻¹: past the 500 K flip the growing entropy bill outweighs the fixed enthalpy payout. −90 and −10 both fumble the sign of the TΔS term, and 600 K is not the flip — at 500 K exactly, ΔG would be zero.' },
      { q: 'Limestone decomposition carries ΔH = +178.3 kJ mol⁻¹ and ΔS = +160.6 J K⁻¹ mol⁻¹. Near which temperature does its ΔG cross zero?', options: ['≈ 370 K — the register where water boils', '≈ 1110 K — the lime-kiln register', '≈ 500 K — the quadrant witness register', '≈ 298 K — it flips at room temperature'], answer: 1, explain: 'The flip temperature is T = ΔH/ΔS = 178300 ÷ 160.6 ≈ 1110 K, which is why limestone sits as calcite on a shelf and gives quicklime only inside a kiln. 370 K belongs to water vapourisation, 500 K to the −50 kJ witness, and at 298 K the verdict is still +130.4 kJ mol⁻¹ — decisively not spontaneous.' },
      { q: 'A reaction has ΔH < 0 and ΔS > 0. Which verdict does the quadrant map return?', options: ['Spontaneous at every temperature — both drivers pull downhill and no flip exists', 'Spontaneous only above its flip temperature ΔH/ΔS', 'Spontaneous only below its flip temperature ΔH/ΔS', 'Never spontaneous at any temperature, because heat is released'], answer: 0, explain: 'ΔG = ΔH − TΔS with ΔH negative and TΔS negative for every positive T, so ΔG stays negative at every temperature — the always-spontaneous card of Figure A. A flip temperature only exists when the drivers disagree, as in the two divided cards, and option 3 misreads the sign of the enthalpy driver: heat OUT is favourable.' },
      { q: 'NCERT Problem 5.12 gives Kp = 2.47 × 10⁻²⁹ for 3 O₂ → 2 O₃ at 298 K. What does the bridge return?', options: ['ΔG° = −163 kJ mol⁻¹ — ozone formation is strongly favoured', 'ΔG° = −13.6 kJ mol⁻¹ — the Problem 5.13 register', 'ΔG° = 0 — a Kp that tiny means the reaction is already at equilibrium', 'ΔG° = +163 kJ mol⁻¹ — ozone sits far above the equilibrium line, matching Lange’s ΔfG°(O₃) = 163.2'], answer: 3, explain: 'ΔG° = −2.303 RT log Kp = −5.706 × (−28.6) = +163 kJ mol⁻¹: a Kp near 10⁻²⁹ means the standard register sits far above equilibrium, and the bridge charges that distance as a large positive Gibbs energy. The negative options reverse the bridge’s direction, and Lange’s independent table value of 163.2 confirms the arithmetic to the decimal.' },
      { q: 'Old iron gates rust through over years although ΔG for the oxidation is about −1484 kJ mol⁻¹. What does this register teach?', options: ['Kinetics owns speed — the activation barrier keeps a Gibbs-favourable process slow, so the verdict covers direction only', 'The ΔG must be wrong — a truly spontaneous process finishes in seconds', 'Rust is actually non-spontaneous; it merely looks that way in wet weather', 'The gate sits above the flip temperature, which is why rusting eventually completes'], answer: 0, explain: 'A negative ΔG licenses the process; it says nothing about how fast the activation pass is climbed — that is kinetics’ territory, and the rusted chain in the photograph is the everyday proof. Option 3 inverts the logic (rusting is spontaneous BELOW its ≈ 3000 K flip), and options 1 and 2 discard a verdict the ledger genuinely returned.' },
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A candidate reaction carries ΔH = −50 kJ mol⁻¹ and ΔS = −100 J K⁻¹ mol⁻¹. Compute ΔG at 300 K and at 600 K, locate the flip temperature, and state the verdict at each temperature.', solution: [
          'Convert the entropy driver to the enthalpy scale first: ΔS = −100 J K⁻¹ mol⁻¹ = −0.100 kJ K⁻¹ mol⁻¹, so the engine reads ΔG = −50 − T × (−0.100) kJ mol⁻¹.',
          'Take: at 300 K, $\\Delta G = -50 - 300 \\times (-0.100) = -50 + 30 = -20$ kJ mol⁻¹ — negative, the reaction runs.',
          'Now: at 600 K, $\\Delta G = -50 + 60 = +10$ kJ mol⁻¹ — positive, the reaction refuses and the reverse owns the register.',
          'Check: the flip sits where the two drivers cancel, $T = 50000 / 100 = 500$ K — between the two probe temperatures, exactly as the sign change demands.',
        ], answer: 'ΔG(300) = −20 kJ mol⁻¹ (runs); ΔG(600) = +10 kJ mol⁻¹ (refuses); flip at 500 K — spontaneous below it only.' },
        { q: 'Use standard formation Gibbs energies (CaO −603.3, CO₂ −394.4, calcite −1129.1 kJ mol⁻¹) to compute ΔG° for CaCO₃ → CaO + CO₂ at 298 K, and cross-check it against the ΔH − TΔS route’s +130.4 kJ mol⁻¹.', solution: [
          'Split: products first — ΔfG° sum = −603.3 + (−394.4) = −997.7 kJ mol⁻¹.',
          'Now: the reactant — calcite carries ΔfG° = −1129.1 kJ mol⁻¹, so $\\Delta_r G^\\circ = -997.7 - (-1129.1) = +131.4$ kJ mol⁻¹.',
          'Check: the engine route returned +130.4 kJ mol⁻¹ at 298 K — the two independent routes agree within 1 kJ, which is table rounding, not error.',
          'Hence: ΔG° is decisively positive — calcite holds together at 298 K and the decomposition must wait for a kiln above ≈ 1110 K.',
        ], answer: 'ΔG° = +131.4 kJ mol⁻¹ via the formation table, agreeing with +130.4 from ΔH − TΔS within 1 kJ — non-spontaneous at 298 K.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Classify four pinned reactions onto the quadrant map and compute each flip temperature: iron oxidation (ΔH −1648 kJ mol⁻¹, ΔS −549.4 J K⁻¹ mol⁻¹), water vapourisation (ΔH +44.01, ΔS +118.9), methane combustion (ΔH −890.3, ΔS −242.8), and limestone decomposition (ΔH +178.3, ΔS +160.6). State each verdict at 298 K.', solution: [
          'Iron: flip = 1648000 ÷ 549.4 ≈ 3000 K; the signs are (−, −), the below-the-flip card, and 298 K sits far below 3000 K — the reaction runs (rust).',
          'Water: flip = 44010 ÷ 118.9 ≈ 370 K; signs (+, +), the above-the-flip card — refused at 298 K, and the true boiling point of 373 K lands right where the estimate says.',
          'Methane: flip = 890300 ÷ 242.8 ≈ 3667 K; signs (−, −) — 298 K is far below the flip, so combustion runs, the ordering entropy notwithstanding.',
          'Limestone: flip = 178300 ÷ 160.6 ≈ 1110 K; signs (+, +) — refused at 298 K, quicklime only above 1110 K.',
          'The strip below lines the four up in one pass. Notice that three of the four verdicts never change anywhere on Earth, because their flips sit at 370 K or in the thousands of kelvin.',
        ], answer: 'Iron (−, −) runs below ≈ 3000 K; water (+, +) runs above ≈ 370 K; methane (−, −) runs below ≈ 3667 K; limestone (+, +) runs above ≈ 1110 K — at 298 K only iron and methane proceed.', figures: [{ caption: 'The quadrant classifier strip: each pinned reaction’s drivers compute a flip temperature, and 298 K lands on one side of it — methane and iron run, water and limestone refuse.', svg: fphysD(760, 430, 'The quadrant classifier strip: four reactions with their drivers, flip temperatures near 1110, 370, 3667 and 3000 kelvin, and verdicts at 298 kelvin', [
              pdTxt(380, 28, 'the quadrant classifier strip: four pinned reactions, one machine', 14, fpD.tealInk),
              pdTxt(380, 48, 'drivers → flip temperature → verdict at 298 K — tint marks the verdict side', 12, fpD.mid),
              pdTxt(105, 74, 'reaction', 12.5, fpD.mid), pdTxt(305, 74, 'drivers (ΔH · ΔS)', 12.5, fpD.mid),
              pdTxt(470, 74, 'flip T = ΔH/ΔS', 12.5, fpD.mid), pdTxt(645, 74, 'verdict at 298 K', 12.5, fpD.mid),
              pdBox(10, 84, 190, 66, '#fff7ed', fpD.sep, 8), pdBox(210, 84, 190, 66, fpD.paper, fpD.sep, 8),
              pdBox(410, 84, 120, 66, fpD.paper, fpD.sep, 8), pdBox(540, 84, 210, 66, '#fff7ed', fpD.sep, 8),
              pdTxt(105, 124, 'CaCO₃ → CaO + CO₂', 12.5, fpD.ink),
              pdTxt(305, 112, 'ΔH +178.3 kJ mol⁻¹', 12, fpD.ink), pdTxt(305, 132, 'ΔS +160.6 J K⁻¹ mol⁻¹', 12, fpD.ink),
              pdTxt(470, 112, '≈ 1110 K', 12, fpD.ink, 'middle', '700'), pdTxt(470, 132, '(+ , +) card', 12, fpD.mid),
              pdTxt(645, 112, 'above 1110 K only —', 12, fpD.ink), pdTxt(645, 132, 'refused at 298 K', 12, fpD.orange, 'middle', '700'),
              pdBox(10, 156, 190, 66, '#fff7ed', fpD.sep, 8), pdBox(210, 156, 190, 66, fpD.paper, fpD.sep, 8),
              pdBox(410, 156, 120, 66, fpD.paper, fpD.sep, 8), pdBox(540, 156, 210, 66, '#fff7ed', fpD.sep, 8),
              pdTxt(105, 196, 'H₂O(l) → H₂O(g)', 12.5, fpD.ink),
              pdTxt(305, 184, 'ΔH +44.01 kJ mol⁻¹', 12, fpD.ink), pdTxt(305, 204, 'ΔS +118.9 J K⁻¹ mol⁻¹', 12, fpD.ink),
              pdTxt(470, 184, '≈ 370 K', 12, fpD.ink, 'middle', '700'), pdTxt(470, 204, '(+ , +) card', 12, fpD.mid),
              pdTxt(645, 184, 'true boiling 373 K —', 12, fpD.ink), pdTxt(645, 204, 'refused at 298 K', 12, fpD.orange, 'middle', '700'),
              pdBox(10, 228, 190, 66, '#ecfdf5', fpD.sep, 8), pdBox(210, 228, 190, 66, fpD.paper, fpD.sep, 8),
              pdBox(410, 228, 120, 66, fpD.paper, fpD.sep, 8), pdBox(540, 228, 210, 66, '#ecfdf5', fpD.sep, 8),
              pdTxt(105, 268, 'CH₄ + 2 O₂ → CO₂ + 2 H₂O', 12, fpD.ink),
              pdTxt(305, 256, 'ΔH −890.3 kJ mol⁻¹', 12, fpD.ink), pdTxt(305, 276, 'ΔS −242.8 J K⁻¹ mol⁻¹', 12, fpD.ink),
              pdTxt(470, 256, '≈ 3667 K', 12, fpD.ink, 'middle', '700'), pdTxt(470, 276, '(− , −) card', 12, fpD.mid),
              pdTxt(645, 256, 'spontaneous at 298 K —', 12, fpD.ink), pdTxt(645, 276, 'flip far above any flame', 12, fpD.green, 'middle', '700'),
              pdBox(10, 300, 190, 66, '#ecfdf5', fpD.sep, 8), pdBox(210, 300, 190, 66, fpD.paper, fpD.sep, 8),
              pdBox(410, 300, 120, 66, fpD.paper, fpD.sep, 8), pdBox(540, 300, 210, 66, '#ecfdf5', fpD.sep, 8),
              pdTxt(105, 340, '4 Fe + 3 O₂ → 2 Fe₂O₃', 12, fpD.ink),
              pdTxt(305, 328, 'ΔH −1648 kJ mol⁻¹', 12, fpD.ink), pdTxt(305, 348, 'ΔS −549.4 J K⁻¹ mol⁻¹', 12, fpD.ink),
              pdTxt(470, 328, '≈ 3000 K', 12, fpD.ink, 'middle', '700'), pdTxt(470, 348, '(− , −) card', 12, fpD.mid),
              pdTxt(645, 328, 'spontaneous at 298 K —', 12, fpD.ink), pdTxt(645, 348, 'rust wins at any Earth T', 12, fpD.green, 'middle', '700'),
              pdTxt(380, 398, 'flip = ΔH ÷ ΔS with ΔS converted to kJ K⁻¹ mol⁻¹ — the two split cards own the flip', 12, fpD.mid),
            ]) }] },
        { q: 'Run the equilibrium bridge both ways at 298 K. (a) NCERT Problem 5.12 gives Kp = 2.47 × 10⁻²⁹ for 3 O₂ → 2 O₃ — find ΔG°. (b) A reaction with ΔG° = −13.6 kJ mol⁻¹ (Problem 5.13) — find K.', solution: [
          'Bridge constant first: 2.303 × 8.314 × 298 = 5705.8 J mol⁻¹ = 5.706 kJ mol⁻¹ at 298 K, so ΔG° in kJ mol⁻¹ equals −5.706 × log K.',
          'Take (a): log Kp = log(2.47 × 10⁻²⁹) = −28.6, so $\\Delta G^\\circ = -5.706 \\times (-28.6) = +163$ kJ mol⁻¹ — and Lange’s table ΔfG°(O₃) = 163.2 corroborates.',
          'Now (b), the reverse crossing: $\\log K = 13.6 / 5.706 = 2.38$.',
          'Hence: $K = 10^{2.38} = 2.4 \\times 10^{2}$ — products dominate the register, exactly what a negative ΔG° promises.',
          'Check the symmetry: +163 kJ mol⁻¹ buys a K near 10⁻²⁹ and −13.6 buys one near 10² — the bridge charges or pays 5.706 kJ mol⁻¹ per decade of log K, both directions.',
        ], answer: '(a) ΔG° = +163 kJ mol⁻¹ (Lange: 163.2); (b) log K = 2.38, K = 2.4 × 10².' },
      ] },
      { level: 'L5', questions: [
        { q: 'Work the limestone decomposition from raw tables to verdict. (a) ΔH from formation enthalpies (CaO −635.1, CO₂ −393.5, calcite −1206.9 kJ mol⁻¹). (b) ΔS from standard molar entropies (CaO 39.8, CO₂ 213.7, calcite 92.9 J K⁻¹ mol⁻¹). (c) ΔG at 298 K by both routes. (d) The flip temperature. (e) The Chemguide cross-check (+178 kJ, +0.1604 kJ K⁻¹ mol⁻¹, +131 kJ at 293 K).', solution: [
          'Take (a): $\\Delta H = (-635.1 - 393.5) - (-1206.9) = -1028.6 + 1206.9 = +178.3$ kJ mol⁻¹ — strongly endothermic, as a decomposition should be.',
          'Now (b): $\\Delta S = 39.8 + 213.7 - 92.9 = +160.6$ J K⁻¹ mol⁻¹ = +0.1606 kJ K⁻¹ mol⁻¹ — the gas product more than pays for the solid it leaves.',
          'So (c): route one, ΔG = 178.3 − 298.15 × 0.1606 = +130.4 kJ mol⁻¹; route two, the ΔfG° table (CaO −603.3, CO₂ −394.4, calcite −1129.1) gives (−603.3 − 394.4) − (−1129.1) = +131.4 kJ mol⁻¹.',
          'Check (e): the routes disagree by 0.98 kJ — under 1 kJ, pure table rounding; on Figure B’s scale the two answers are the same dot. Chemguide’s register (+178, +0.1604 → +131 at 293 K) lands in the same place.',
          'Hence (d): T = ΔH/ΔS = 178300 ÷ 160.6 ≈ 1110 K, ΔG = 0 there and negative above it — calcite on the shelf, quicklime in the kiln; every lime kiln in history runs this equation uphill of its flip.',
        ], answer: 'ΔH +178.3 kJ mol⁻¹; ΔS +160.6 J K⁻¹ mol⁻¹; ΔG(298) = +130.4 (engine route) and +131.4 (table route), within 1 kJ; flip ≈ 1110 K — decomposition favourable only above it.' },
        { q: 'Build the full Gibbs ledger for iron oxidation (4 Fe + 3 O₂ → 2 Fe₂O₃): ΔH = −1648 kJ mol⁻¹ and ΔS = −549.4 J K⁻¹ mol⁻¹ at 298 K. Compute ΔG, the surroundings’ entropy change, the total entropy change, and the flip temperature; then explain what the ledger does and does not promise about the rust you can see on old chains.', solution: [
          'Convert: ΔS = −0.5494 kJ K⁻¹ mol⁻¹, so $T\\Delta S = 298 \\times (-0.5494) = -163.7$ kJ mol⁻¹ at 298 K.',
          'Take: $\\Delta G = -1648 - (-163.7) = -1648 + 163.7 = -1484.3$ kJ mol⁻¹ — hugely negative despite the heavy ordering.',
          'Second-law cross-check: the surroundings receive the 1648 kJ, so ΔS(surr) = 1648000 ÷ 298 = +5530 J K⁻¹ mol⁻¹, and the total ΔS = −549.4 + 5530 = +4981 J K⁻¹ mol⁻¹ — positive, exactly what a spontaneous process owes the universe.',
          'Now the flip: T = 1648000 ÷ 549.4 ≈ 3000 K — no Earthly temperature un-rusts iron; the verdict is permanent here, and the ledger below shows why the sliver reclaimed never dents the payout.',
          'What it does NOT promise: speed. The maximum non-expansion work is 1484.3 kJ mol⁻¹, but the activation barrier is kinetics’ property — the chain rusts over years, not seconds. The Gibbs engine signed the verdict; kinetics sets the schedule.',
        ], answer: 'ΔG = −1484.3 kJ mol⁻¹; ΔS(surr) = +5530 J K⁻¹ mol⁻¹; ΔS(total) = +4981 J K⁻¹ mol⁻¹ > 0; flip ≈ 3000 K — spontaneous at every practical temperature, yet slow because kinetics owns speed.', figures: [{ caption: 'The iron-oxidation ledger: ΔH = −1648 kJ mol⁻¹ pays everything up front, the ordered lattice claws back only TΔS = +163.7 kJ mol⁻¹ at 298 K, and the net ΔG = −1484.3 kJ mol⁻¹ stays enormously negative.', svg: fphysD(760, 270, 'The iron-oxidation Gibbs ledger at 298 kelvin: a red bar of minus 1648 kilojoules with a green sliver of plus 163.7 reclaimed, net dG minus 1484.3 kilojoules per mole, flip near 3000 kelvin', [
              pdTxt(380, 28, 'the iron-oxidation ΔG ledger at 298 K', 14, fpD.tealInk),
              pdTxt(380, 48, 'ΔH pays the whole bill; TΔS claws back a sliver; ΔG stays deep in the red', 12, fpD.mid),
              pdTxt(380, 96, 'ΔH = −1648 kJ mol⁻¹ — the oxidation pays everything up front', 12.5, fpD.ink),
              pdRect(70, 110, 620, 40, '#dc2626'),
              pdRect(70, 110, 61.6, 40, '#16a34a'),
              pdTxtBare(100.8, 134, '+163.7', 12.5),
              pdTxtBare(410.8, 134, 'ΔH −1648', 12.5),
              pdLine(131.6, 158, 131.6, 168, fpD.ink, 1.5), pdLine(690, 158, 690, 168, fpD.ink, 1.5), pdLine(131.6, 168, 690, 168, fpD.ink, 1.5),
              pdTxt(410.8, 188, 'ΔG = ΔH − TΔS = −1648 + 163.7 = −1484.3 kJ mol⁻¹ — the net the reaction keeps', 12.5, fpD.ink),
              pdTxt(380, 220, 'flip temperature ≈ 3000 K — rust wins at every Earth temperature', 12, fpD.ink),
              pdTxt(380, 240, 'surroundings check: 1648000 ÷ 298 = +5530 J K⁻¹ mol⁻¹; total ΔS = −549.4 + 5530 = +4981 > 0', 12, fpD.ink),
            ]) }] },
      ] },
    ] },
  ],
}
