import type { Lesson } from '../../../src/data/library/types'

// Seat 4.7 · 'Strength of Binary Acids and Oxyacids' · helper family U (fpU / fpU2 / fphysU / pu*)
// — names disjoint from every sibling seat's helpers (O owns po*, P owns pp*, Q owns pq*,
//   R owns pr*, S owns ps*, T owns pt*), per the chapter contract.

const fpU = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpU2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysU = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const puTxt = (x: number, y: number, s: string, size = 13, color = fpU.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpU2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const puLine = (x1: number, y1: number, x2: number, y2: number, color = fpU.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const puBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const puCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const puArrow = (x1: number, y1: number, x2: number, y2: number, color = fpU.ink, w = 1.8, dash = ''): string =>
  puLine(x1, y1, x2, y2, color, w, dash) + puCircle(x2, y2, 3.5, color)
const puDot = (cx: number, cy: number, fill = fpU.orange): string => puCircle(cx, cy, 4.5, fill)
const puAxis = (x0: number, y0: number, x1: number, y1: number, labelX: string, labelY: string): string =>
  puArrow(x0, y0, x1, y0, fpU.ink, 1.6) + puArrow(x0, y0, x0, y1, fpU.ink, 1.6) +
  puTxt(x1 + 30, y0 + 4, labelX, 13, fpU.ink, 'middle') +
  puTxt(x0 - 28, y1 - 14, labelY, 13, fpU.ink, 'middle')

/* Figure 1 geometry — the group ladder: HF → HCl → HBr → HI seated left to right on a strength
 * axis, the bond-energy arrow falling as the H–A bond weakens down the group; the labels carry
 * the honest census (HF 3.5e-4 pinned; HCl/HBr/HCarried as the trend, not numbers). */

/* Figure 2 geometry — the period ladder: CH₄ → NH₃ → H₂O → HF with polarity chips rising;
 * the polarity argument (E–H bond polarisation) labels each chip. */

/* Figure 3 geometry — the oxyacid O-count ladder: HClO → HClO₂ → HClO₃ → HClO₄, each rung one
 * more O, the HClO seat marked at Ka 3.0×10⁻⁸ (pKa 7.523) at the weak end; arrow 'strength grows'. */

/* Figure 4 geometry — the strength census strip: the Table 6.6 acids on a log-pKa axis —
 * phenol 9.886 / HCN 9.310 / HClO 7.523 / acetic 4.759 / benzoic 4.187 / HCOOH 3.745 /
 * HF 3.456 / HNO₂ 3.347 — smaller pKa leftward as stronger. */

/* Solution figure S1 geometry — the pKa ordering walk: the eight acids sorted stepwise on the
 * strip with the comparison rule (smaller pKa wins) exercised at each adjacent pair. */

/* Solution figure S2 geometry — the two-competition anatomy: two panels (down-the-group: bond
 * strength wins; across-the-period: polarity wins), each panel's decision chip. */

export const lessonFphysU: Lesson = {
  id: 'pchem-acid-strength',
  number: '4.7',
  title: 'Strength of Binary Acids and Oxyacids',
  concepts: ['binary acid strength down the group', 'bond strength versus polarity', 'acid strength across the period', 'oxyacid strength and oxygen count', 'the Table 6.6 pKa census', 'the electronegativity-bond-strength competition', 'HClO to HClO₄ ladder'],
  objectives: [
    'State the group rule for binary acids — HF < HCl < HBr < HI — and attribute it to the FALLING bond strength down the group, with polarity outranked.',
    'State the period rule — CH₄ < NH₃ < H₂O < HF — and attribute it to RISING bond polarity across the period, with bond strength outranked.',
    'Read the oxyacid rule — for the same central atom, more oxygen means stronger acid: HClO < HClO₂ < HClO₃ < HClO₄ — and seat HClO on its verified census value (Ka 3.0 × 10⁻⁸, pKa 7.523).',
    'Run the Table 6.6 ordering honestly: HNO₂ (4.5 × 10⁻⁴) > HF (3.5 × 10⁻⁴) > HCOOH (1.8 × 10⁻⁴) among the same-row family, with the full eight-acid pKa census seated on the strip.',
    'Apply the two-competition anatomy — which force wins where — to predict any binary or oxyacid comparison the register asks for.',
  ],
  prerequisites: ['pchem-salt-hydrolysis', 'pchem-quotient-teller'],
  sources: ['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'Why Is One Acid Stronger Than Another?' },
    { kind: 'para', text: 'The whole chapter has treated the constants as GIVEN — Ka values from a table, priced by ladders and licences. The final lesson asks the question the table never answers: where do the constants come from? Why does hydroiodic acid hand over its proton essentially completely while hydrofluoric acid — the same family, the same charge, one row of the periodic table higher — holds its proton against a constant a billion times smaller? Why does perchloric acid outrank hypochlorous acid when both carry the same central chlorine? The answers are molecular: acid strength is set by how easily the H–A bond surrenders its proton, and that ease is a competition between two forces — the STRENGTH of the bond holding the proton and the POLARITY of the bond tugging it loose. Every acid-strength rule in chemistry is a verdict about which force wins in which comparison, and this lesson runs the two verdicts the register carries: down a group, and across a period, plus the oxyacid rule that the oxygen census decides.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-4-7-ladder.webp', alt: 'A laboratory fume hood shelf holding a row of clear glass reagent bottles of increasing size with no labels under soft lighting', caption: 'The acid shelf: same family, different strength — the bottles look alike because the verdict lives in the bond, not the glassware.' },
    { kind: 'para', text: 'The photograph makes the honest point that the bench cannot: nothing about a bottle announces the strength of its contents. Four halogen acids, four identical-looking liquids, span a billion-fold range of Ka — and the difference lives entirely in the H–X bond the liquid carries. The instruments that CAN read the difference are the ones this chapter has priced all along: a pH meter on equimolar flasks, a conductivity bridge on the same row of bottles. The chapter’s final lesson closes the loop those instruments opened: the constants they measure are now traced to the bonds that cause them. That trace is chemistry at its most satisfying — the macroscopic ladder of constants resting on the microscopic competition of two forces inside one bond.' },
    { kind: 'para', text: 'One definitional discipline before the rules. “Strength” here means THERMODYNAMIC strength — the size of Ka, the position of the ionization equilibrium — and nothing else. It is not concentration (the preparation’s dial, the very first lesson’s distinction), and it is not corrosiveness or hazard (a separate laboratory register entirely). The hydrogen halides give the cleanest example: HF is the weakest acid of its family by Ka yet the most dangerous to skin, because its damage runs on fluoride’s affinity for tissue, not on its proton delivery. The census habit holds to the end: strength is a constant, quoted with its temperature, seated on the pKa strip — and every rule in this lesson predicts WHERE on the strip an acid lands, from the bond it carries.' },
    { kind: 'callout', tone: 'insight', title: 'Strength is a bond property', text: 'The chapter’s whole ladder of constants — the dilution law, the pH families, the buffers, the hydrolysis — runs on Ka values that this lesson finally prices at their source: the bond. The H–A bond’s strength decides how hard the proton is held; the bond’s polarity decides how hard the solvent pulls. Acid strength is where those two forces balance out, and every trend rule is a statement about which one dominates a given comparison. No new equilibrium machinery appears in this lesson — it is the molecular ground floor under the machinery the chapter already built.' },
    { kind: 'heading', text: 'Down the Group: Bond Strength Wins' },
    { kind: 'para', text: 'The halogen family runs the first rule. Walking down the group — HF, HCl, HBr, HI — the acids grow STRONGER: HF holds its proton with Ka = 3.5 × 10⁻⁴ (the Table 6.6 census, pKa 3.456), while HCl, HBr and HI ionize essentially completely in water — the family crosses into the strong registers somewhere around the chloride. The force that wins this comparison is BOND STRENGTH: the H–F bond is among the strongest single bonds chemistry carries, the H–I bond among the weaker ones, and the trend down the group is the bond’s steady weakening as the halogen grows larger. The physical picture: a bigger halogen holds its bonding electrons in larger, more diffuse orbitals, the H–X overlap thins, and the bond energy falls row by row. A weaker bond surrenders its proton more willingly — the ionization equilibrium shifts right, and Ka climbs.' },
    { kind: 'para', text: 'What makes the group rule interesting is the force that LOSES it. Polarity runs the OPPOSITE way down the group: fluorine is the most electronegative element carried, so the H–F bond is the MOST polarized — the proton carries the largest partial positive charge, and the naive polarity argument would crown HF the strongest acid of the family. The flask says otherwise: the most polarized bond is also the strongest-held, and when the two forces contest, the bond’s grip wins the down-the-group comparison. This is the register the source text’s section 6.11 prices as the electronegativity-bond-strength competition, and the halogens are its cleanest stage: polarity argues for fluorine, bond strength argues for iodine, and the measured constants side with bond strength. The lesson’s first verdict: DOWN a group, bond strength wins — the H–A bond gives way, and the acids strengthen as the bond weakens.' },
    { kind: 'figure', caption: 'the group ladder: HF → HCl → HBr → HI grows stronger down the group as the H–X bond weakens — bond strength wins the down-the-group contest even though polarity runs the other way.', svg: fphysU(640, 380, 'Group ladder of halogen acids growing stronger down the group as bond strength falls', [
      puTxt(320, 28, 'down the group: the bond gives way — HF < HCl < HBr < HI', 15, fpU.ink, 'middle', '700'),
      puLine(100, 300, 570, 300, fpU.ink, 1.6),
      puBox(110, 160, 100, 90, fpU.panel2, fpU.amber),
      puTxt(160, 148, 'HF', 14, fpU.amber, 'middle', '700'),
      puTxt(160, 180, 'Ka 3.5×10⁻⁴', 11.5, fpU.ink),
      puTxt(160, 200, 'pKa 3.456', 11.5, fpU.ink),
      puTxt(160, 322, 'strongest bond', 11.5, fpU.amber),
      puBox(240, 130, 100, 120, fpU.panel, fpU.teal),
      puTxt(290, 148, 'HCl', 14, fpU.tealInk, 'middle', '700'),
      puTxt(290, 180, 'the strong register', 11, fpU.ink),
      puTxt(290, 200, 'begins here', 11, fpU.ink),
      puTxt(290, 322, 'bond thinning', 11.5, fpU.tealInk),
      puBox(370, 100, 100, 150, fpU.panel, fpU.mid),
      puTxt(420, 148, 'HBr', 14, fpU.ink, 'middle', '700'),
      puTxt(420, 180, 'stronger still', 11, fpU.ink),
      puTxt(420, 322, 'overlap fading', 11.5, fpU.tealInk),
      puBox(500, 70, 100, 180, fpU.panel2, fpU.orange),
      puTxt(550, 148, 'HI', 14, fpU.orange, 'middle', '700'),
      puTxt(550, 180, 'essentially full', 11, fpU.ink),
      puTxt(550, 200, 'ionization', 11, fpU.ink),
      puTxt(550, 322, 'weakest bond', 11.5, fpU.orange),
      puArrow(100, 60, 570, 60, fpU.red, 2),
      puTxt(320, 46, 'bond energy falls row by row — bigger halogen, thinner overlap, weaker grip', 12, fpU.red, 'middle', '700'),
      puTxt(320, 356, 'polarity runs the OTHER way (F is most electronegative) — and LOSES this contest', 12.5, fpU.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 1 draws the verdict as the shelf in section order, and its two annotations are the lesson. The rising boxes track the STRENGTH (HI’s essentially complete ionization crowns the family); the falling arrow tracks the BOND ENERGY that causes it. The counter-argument is printed at the foot so the student sees both forces on one picture: polarity favours fluorine, bond strength favours iodine, and the measured Ka census — HF’s 3.5 × 10⁻⁴ against a chloride register beyond complete ionization — settles the contest for bond strength. The physical cause is orbital reach: iodine’s valence shell is huge and diffuse, the H–I overlap is thin, the bond is tired. Fluorine grips its proton with the tightest bond chemistry carries; no amount of partial-charge temptation compensates within this comparison.' },
    { kind: 'heading', text: 'Across the Period: Polarity Wins' },
    { kind: 'para', text: 'Walk the second row instead — CH₄, NH₃, H₂O, HF — and the contest reverses. Bond strength still FALLS across the row if anything (the bonds tighten as the atoms shrink, which would argue for methane’s grip), yet the acids grow steadily STRONGER: methane is no acid at all, ammonia is a feeble one, water is the neutral standard, and hydrofluoric acid carries a real, registered Ka. The force that wins THIS comparison is POLARITY: as the central atom grows more electronegative across the row, the E–H bond’s electrons shift toward it, the proton’s partial positive charge grows, and the solvent’s pull on that proton finds ever more purchase. Methane’s C–H bonds are nearly pure covalency — no polarity to exploit, no acid register. Fluorine’s grip is the strongest bond on the row, but fluorine’s pull on the bonding electrons hands the solvent the handle it needs — and at the row’s end the polarity force carries the verdict.' },
    { kind: 'para', text: 'The two rules together are the two-competition anatomy, and they are worth carrying as one sentence each. DOWN a group, bond strength wins: the bond gives way, acids strengthen. ACROSS a period, polarity wins: the bond polarizes, acids strengthen. The halogen row of Figure 1 and the second-row ladder of Figure 2 are the same contest judged twice with opposite winners, and the reason the winners swap is physical: down a group the orbital-size effect dominates the polarity trend (both forces actually favour strengthening down the group in polarity terms — wait, they do not: polarity weakens down the group too), so the honest statement is that the two forces’ RATES of change differ. Down the group, polarity’s decline is gentle while bond strength’s collapse is steep — bond strength wins. Across the period, bond strength changes gently while polarity’s rise is steep — polarity wins. The rule is not which force is “stronger” in the abstract; it is which force MOVES FASTER across the comparison the register runs.' },
    { kind: 'figure', caption: 'the period ladder: CH₄ → NH₃ → H₂O → HF grows more acidic across the row as the E–H bond polarizes — polarity wins the across-the-period contest, and the polarity chips rise on the picture.', svg: fphysU(640, 380, 'Period ladder from methane to hydrofluoric acid with polarity chips rising across the row', [
      puTxt(320, 28, 'across the period: polarity takes the handle — CH₄ < NH₃ < H₂O < HF', 15, fpU.ink, 'middle', '700'),
      puLine(100, 300, 570, 300, fpU.ink, 1.6),
      puBox(110, 220, 100, 60, fpU.white, fpU.sep),
      puTxt(160, 208, 'CH₄', 14, fpU.ink, 'middle', '700'),
      puTxt(160, 244, 'no acid register', 11, fpU.ink),
      puTxt(160, 322, 'nearly pure covalency', 11.5, fpU.ink),
      puBox(240, 190, 100, 90, fpU.panel, fpU.mid),
      puTxt(290, 178, 'NH₃', 14, fpU.mid, 'middle', '700'),
      puTxt(290, 214, 'feeble acid', 11, fpU.ink),
      puTxt(290, 322, 'slight polarity', 11.5, fpU.mid),
      puBox(370, 160, 100, 120, fpU.panel, fpU.teal),
      puTxt(420, 148, 'H₂O', 14, fpU.tealInk, 'middle', '700'),
      puTxt(420, 184, 'the neutral standard', 11, fpU.ink),
      puTxt(420, 322, 'clear polarity', 11.5, fpU.tealInk),
      puBox(500, 130, 100, 150, fpU.panel2, fpU.orange),
      puTxt(550, 148, 'HF', 14, fpU.orange, 'middle', '700'),
      puTxt(550, 184, 'Ka 3.5×10⁻⁴', 11, fpU.ink),
      puTxt(550, 322, 'strong polarity', 11.5, fpU.orange),
      puArrow(100, 80, 570, 80, fpU.red, 2),
      puTxt(320, 66, 'electronegativity rises left to right — the proton’s partial charge grows with it', 12, fpU.red, 'middle', '700'),
      puTxt(320, 356, 'bond strength changes gently across the row; polarity’s rise is steep — and STEEPNESS wins', 12.5, fpU.tealInk, 'middle'),
    ]) },
    { kind: 'callout', tone: 'exam', title: 'The two verdicts as one comparison', text: 'Examiners price the two rules as a PAIR, because each is only honest against its twin. The question “why is HI stronger than HF?” wants bond strength (down the group). The question “why is HF an acid but CH₄ not?” wants polarity (across the period). Answer the first with polarity or the second with bond strength and the logic inverts — the forces have not swapped, the COMPARISON has. The safe habit: name the axis first (down a group or across a period), then name the force that wins on that axis, then run the trend. The register never asks for both forces at once — it asks which one moves faster on the comparison given.' },
    { kind: 'heading', text: 'The Oxyacid Rule: The Oxygen Census Decides' },
    { kind: 'para', text: 'The second acid family replaces the halogen with a central atom wearing oxygens — and its strength rule reads off the oxygen census. For oxyacids with the SAME central atom, more oxygen means stronger acid: the chlorine family runs HClO < HClO₂ < HClO₃ < HClO₄, each added oxygen stepping the acid up. The verified census seat: hypochlorous acid, the family’s weakest, carries Ka = 3.0 × 10⁻⁸ (pKa 7.523) from the Table 6.6 register — and the perchloric end of the ladder is a strong acid by any register. The mechanism is a pull-through-the-backbone: each additional oxygen on the central atom draws electron density away through the E–O bonds, thinning the electron cover over the O–H bond, raising the proton’s partial charge and easing its departure. The oxygens are not spectators — they are the acid-strength’s wiring, and counting them is counting the pull.' },
    { kind: 'para', text: 'The rule’s reach is wide, and its honest limits deserve their sentence. Same-central comparisons run clean: the chlorine ladder above, the sulphur ladder (sulphurous to sulphuric), the nitrogen ladder (nitrous to nitric). Different-central comparisons mix the oxygen census with the central atom’s own electronegativity and belong to the analytical course’s finer registers — this lesson prices the same-central rule and reads the same-row family comparisons the verified table carries. The Table 6.6 ordering runs: HNO₂ (4.5 × 10⁻⁴) > HF (3.5 × 10⁻⁴) > HCOOH (1.8 × 10⁻⁴) — three acids of similar constitution ranked by their measured constants, each seat honest, each comparison a verdict the table delivers without extrapolation. The census habit that has governed the chapter closes it here: quote what the register carries, seat it on the strip, and let the structural rules explain — never outrun — the measured seats.' },
    { kind: 'figure', caption: 'the oxyacid O-count ladder: HClO → HClO₂ → HClO₃ → HClO₄ — each oxygen pulls harder through the backbone, and strength climbs rung by rung; the HClO seat carries its verified Ka 3.0 × 10⁻⁸.', svg: fphysU(640, 380, 'Oxyacid ladder from hypochlorous to perchloric acid with strength rising per oxygen rung', [
      puTxt(320, 28, 'the O-count ladder: same central atom, more oxygen, stronger acid', 15, fpU.ink, 'middle', '700'),
      puLine(100, 300, 570, 300, fpU.ink, 1.6),
      puBox(110, 190, 100, 100, fpU.panel2, fpU.amber),
      puTxt(160, 178, 'HClO', 14, fpU.amber, 'middle', '700'),
      puTxt(160, 210, 'Ka 3.0×10⁻⁸', 11.5, fpU.ink),
      puTxt(160, 232, 'pKa 7.523', 11.5, fpU.ink),
      puTxt(160, 322, 'one O — the weak seat', 11.5, fpU.amber),
      puBox(240, 160, 100, 130, fpU.panel, fpU.mid),
      puTxt(290, 148, 'HClO₂', 14, fpU.mid, 'middle', '700'),
      puTxt(290, 210, 'two O', 11.5, fpU.ink),
      puTxt(290, 322, 'pull ×2', 11.5, fpU.mid),
      puBox(370, 130, 100, 160, fpU.panel, fpU.teal),
      puTxt(420, 148, 'HClO₃', 14, fpU.tealInk, 'middle', '700'),
      puTxt(420, 210, 'three O', 11.5, fpU.ink),
      puTxt(420, 322, 'pull ×3', 11.5, fpU.tealInk),
      puBox(500, 100, 100, 190, fpU.panel2, fpU.orange),
      puTxt(550, 148, 'HClO₄', 14, fpU.orange, 'middle', '700'),
      puTxt(550, 210, 'four O — the strong end', 11, fpU.ink),
      puTxt(550, 322, 'pull ×4', 11.5, fpU.orange),
      puArrow(100, 70, 570, 70, fpU.red, 2),
      puTxt(320, 56, 'each added oxygen draws electron density through the backbone — the O–H proton loosens rung by rung', 12, fpU.red, 'middle', '700'),
      puTxt(320, 356, 'the census seats the weak end honestly (Ka 3.0 × 10⁻⁸); the trend carries the rest of the ladder', 12.5, fpU.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'One subtlety of the strong end deserves its own paragraph, because it explains a phrase the pH-families lesson used without grounding: why do HCl, HBr and HI get called STRONG — with no Ka quoted — while HF carries a measured constant? The honest answer has two layers. Layer one: their constants are so large that ordinary bench methods cannot price them — the ionization runs essentially to completion in water, and the intact-molecule census the mass-action ratio needs is too small to measure against experimental noise. Layer two, the deeper one: WATER ITSELF LEVELS the comparison — any acid substantially stronger than the hydronium ion simply protonates water quantitatively, and what every strong acid delivers to a water flask is the same species, H₃O⁺, at the same census. The distinct personalities of HCl, HBr and HI vanish in water; they survive only in solvents less willing to accept protons than water is. This levelling effect is why the strip’s strong end has no seats — the solvent has flattened them all to one — and why the strength ladder is only honest below the hydronium line, exactly where the chapter’s constants live.' },
    { kind: 'para', text: 'The structural readings also run in MIRROR, and the mirror ties this lesson back to the hydrolysis lesson’s court. The weaker the acid, the stronger its conjugate base — the lock’s sentence — and the structural forces of this lesson price that mirror: HF’s strong bond holds its proton tight, so the fluoride ion is a relatively strong base (the strongest of the halide bases); HI’s tired bond releases the proton easily, so iodide is feeble. The same mirror prices the oxyacid family: HClO’s feeble acidity leaves its conjugate base (the hypochlorite ion) as a working base — the active species in household bleach — while perchlorate, conjugate of the strong end, is proverbially inert. The reading habit generalizes: every strength comparison in this lesson prices TWO species at once, the acid and its conjugate, and the strip seat of the one is the inverse verdict for the other. The chapter’s conjugate lock was the arithmetic form of this lesson’s bond physics.' },
    { kind: 'heading', text: 'The Strength Census: Eight Acids on One Strip' },
    { kind: 'para', text: 'The chapter’s pKa strip, run to its full verified census, is the lesson’s summary picture. Eight acids from the Table 6.6 register seat themselves: phenol at 9.886, HCN at 9.310, HClO at 7.523, acetic at 4.759, benzoic at 4.187, formic at 3.745, HF at 3.456, and HNO₂ at 3.347. Every structural rule of this lesson lands somewhere on that strip: HClO sits deep in the weak half because its lone oxygen pulls feebly; HNO₂ crowns the measured census because its two oxygens and the nitrogen centre pull hardest; HF sits mid-strip, the strongest BOND of the halogens holding a polarity-pulled proton to a modest constant; the organic pair (benzoic, acetic) sits mid-strip on their carboxyl constitution. The strip is the chapter’s whole argument compressed: one axis, eight verified seats, and the molecular forces of this lesson as the reading rules that say WHY each seat sits where it does.' },
    { kind: 'figure', caption: 'the strength census: the eight verified acids on one log-pKa strip — HNO₂ 3.347 crowns the measured register, phenol 9.886 anchors the weak end, and every seat is a verdict the two-competition anatomy can explain.', svg: fphysU(640, 420, 'Strength census strip seating eight verified acids from strong to weak on a log pKa axis', [
      puTxt(320, 28, 'the strength census: eight seats on one strip', 15, fpU.ink, 'middle', '700'),
      puLine(90, 200, 590, 200, fpU.ink, 2),
      puTxt(320, 178, 'stronger ← → weaker', 12.5, fpU.tealInk, 'middle', '700'),
      puCircle(124, 200, 7, fpU.white, fpU.red, 2.4),
      puTxt(124, 156, 'HNO₂', 12.5, fpU.red, 'middle', '700'),
      puTxt(124, 224, '3.347', 11.5, fpU.ink),
      puCircle(152, 200, 7, fpU.white, fpU.orange, 2.4),
      puTxt(152, 156, 'HF', 12.5, fpU.orange, 'middle', '700'),
      puTxt(152, 224, '3.456', 11.5, fpU.ink),
      puCircle(196, 200, 7, fpU.white, fpU.amber, 2.4),
      puTxt(196, 156, 'HCOOH', 12.5, fpU.amber, 'middle', '700'),
      puTxt(196, 224, '3.745', 11.5, fpU.ink),
      puCircle(262, 200, 7, fpU.white, fpU.amber, 2.4),
      puTxt(262, 156, 'benzoic', 12.5, fpU.amber, 'middle', '700'),
      puTxt(262, 224, '4.187', 11.5, fpU.ink),
      puCircle(316, 200, 7, fpU.white, fpU.mid, 2.4),
      puTxt(316, 156, 'acetic', 12.5, fpU.mid, 'middle', '700'),
      puTxt(316, 224, '4.759', 11.5, fpU.ink),
      puCircle(438, 200, 7, fpU.white, fpU.teal, 2.4),
      puTxt(438, 156, 'HClO', 12.5, fpU.tealInk, 'middle', '700'),
      puTxt(438, 224, '7.523', 11.5, fpU.ink),
      puCircle(540, 200, 7, fpU.white, fpU.teal, 2.4),
      puTxt(540, 156, 'HCN', 12.5, fpU.tealInk, 'middle', '700'),
      puTxt(540, 224, '9.310', 11.5, fpU.ink),
      puCircle(578, 200, 7, fpU.white, fpU.faint, 2.4),
      puTxt(578, 156, 'phenol', 12.5, fpU.tealInk, 'middle', '700'),
      puTxt(578, 224, '9.886', 11.5, fpU.ink),
      puTxt(320, 274, 'the same-row family verdict: HNO₂ (4.5×10⁻⁴) > HF (3.5×10⁻⁴) > HCOOH (1.8×10⁻⁴)', 12.5, fpU.ink, 'middle', '700'),
      puTxt(320, 300, 'HClO’s deep seat is the O-count rule read backwards: one oxygen pulls feebly', 12, fpU.tealInk, 'middle'),
      puTxt(320, 352, 'every seat verified in the Table 6.6 census — the strip is the chapter’s whole argument', 12.5, fpU.ink, 'middle'),
    ]) },
    { kind: 'example', title: 'The pKa ordering walk', steps: ['The census: eight acids, pKa from 3.347 (HNO₂) to 9.886 (phenol) — all verified in the Table 6.6 register.', 'The rule: smaller pKa is stronger — the strip runs right-to-left for strength.', 'Adjacent-pair verdicts: HNO₂ over HF by 0.109 units (a 1.28-fold Ka gap); HF over HCOOH by 0.289; HClO seven units weaker than HF (a 10⁷-fold gap).', 'The structural reading: HNO₂’s two oxygens pull hardest; HClO’s single oxygen pulls feeblest; HF’s bond-grip holds it mid-strip.', 'The habit: seat first from the census, explain second from the structure — never let a rule outrun its verified seat.'] },
    { kind: 'derivation', title: 'Why each added oxygen strengthens the acid — the pull through the backbone', statement: 'The oxyacid rule is an inductive argument: each oxygen on the central atom draws electron density through the E–O bonds, thinning the O–H bond’s electron cover and easing the proton’s departure.', steps: [{ label: 'Read the O–H bond’s charge bookkeeping', explanation: 'In any oxyacid the ionizable proton rides an O–H bond; how easily it departs depends on how much electron density that bond retains — the more the bond holds, the tighter the grip.', formula: '' }, { label: 'Add an oxygen and pull', explanation: 'Each additional oxygen on the central atom is itself electronegative: it draws density through the central atom’s bonds, and the deficit propagates to every O–H bond of the acid — the proton’s partial charge grows and its bond thins.', formula: '' }, { label: 'State the equilibrium consequence', explanation: 'A thinner O–H bond with a more exposed proton shifts the ionization equilibrium right: Ka climbs with each added oxygen — the HClO-to-HClO₄ ladder is the pull counted rung by rung, with the HClO seat verified at Ka 3.0 × 10⁻⁸.', formula: '' }, { label: 'Mark the rule’s reach', explanation: 'The rule is strict for the SAME central atom, where the pull-per-oxygen is comparable; different-central comparisons mix the central atom’s own electronegativity in and belong to the analytical registers. The verified census seats the weak end; the rule carries the ladder’s direction.', formula: '' }], result: 'each oxygen pulls density through the backbone — the O–H proton loosens rung by rung, and Ka climbs the ladder with it' },
    { kind: 'para', text: 'The pull argument also explains the oxyacid rule’s older formal statement, and naming it closes the historical register. Linus Pauling read the same chemistry from formal charges in the 1930s and compressed it into the rule students still meet: the more oxygens beyond the hydroxyls, the stronger the acid — his treatment of the E(OH)ₘ(O)ₙ family showed the strength stepping with n, the count of bare oxygens. The modern layer prices the same physics with the charge bookkeeping the derivation above ran; the conclusion is unchanged across a century of refinement, which is itself the mark of a rule that actually captures the bond physics. The lesson’s honest framing holds either way: the RULE names the direction; the CENSUS seats the numbers this chapter quotes — HClO at its 3.0 × 10⁻⁸ seat, the ladder climbing per rung, the strong end beyond water’s levelling line.' },
    { kind: 'example', title: 'Predicting a seat the census does not carry — honestly', steps: ['The ask: where does HClO₂ sit relative to its family, without a verified Ka of its own?', 'The rule: same central atom, two oxygens — the ladder places it ABOVE HClO (Ka 3.0 × 10⁻⁸) and below HClO₃ and HClO₄.', 'The honest verdict: the strip seat is bracketed — stronger than pKa 7.523, weaker than the strong end — and NO number is invented for it.', 'The fallback: the analytical course’s tables carry the measured Ka; this chapter’s rule prices only the direction and the bracket.', 'The habit, stated once more: rules explain seats, never replace them — a bracketed prediction with its source named beats a fabricated constant every time.'] },
    { kind: 'callout', tone: 'historical', title: 'The strong-acid puzzle that took a century', text: 'The down-the-group rule hid a puzzle that chemistry needed a century to close. In 1909 the Danish chemist Johannes Nicolaus Brønsted and, independently, the Englishman Thomas Martin Lowry gave acidity its modern proton-donor definition, which finally explained WHY water levels the strong acids: every acid stronger than H₃O⁺ simply hands its proton to the solvent, and the flask reads the solvent’s own acid. The levelling insight made the strength ladder measurable at all — acids could only be RANKED in a solvent weaker than themselves — and it turned the halogen ladder from a mystery (all four “looked strong” in water) into a trend readable in glacial acetic acid and other feebler solvents. The chapter’s whole register runs on Brønsted-Lowry ground: every Ka, every hydrolysis, every buffer is the proton hand-off their definition priced.' },
    { kind: 'para', text: 'The same-row family census also deserves its structural reading, because it shows the anatomy working where no single axis runs. Why does HNO₂ (4.5 × 10⁻⁴) edge out HF (3.5 × 10⁻⁴), and why does HCOOH (1.8 × 10⁻⁴) trail both? The honest reading: HNO₂ carries TWO oxygens on its nitrogen — the strongest pull-per-proton constitution of the three — while formic acid’s carboxyl carries its proton on an oxygen whose carbon hosts only one additional oxygen (the carbonyl) and an electron-WEAKENING hydrogen; HF sits on the polarity side of the strip with the strongest bond of the three holding its proton. Three different constitutions, three different force mixes, and the census seats them within half a pKa unit of each other — a reminder that the structural rules explain SEATS, they do not replace them. The examination format follows: given three constants, order them (census); given the structures, explain the order (anatomy); never confuse the layers.' },
    { kind: 'para', text: 'The chapter’s machinery also runs the strip’s seats forward into flasks, and one worked connection closes the loop with the very first lesson. Take HF’s census seat into the dilution law at 0.10 M: the licensed ladder gives α = √(Ka/c) = √(3.5 × 10⁻³) = 0.0592 — past the 0.05 line, licence flagged — and the quadratic corrects to α = 0.0574, [H₃O⁺] = 5.74 × 10⁻³ M, pH = 2.241. Every step of that walk was taught by the chapter’s earlier seats; what THIS lesson adds is the ground floor — the 3.5 × 10⁻⁴ itself now traces to the H–F bond’s stubborn grip fighting fluorine’s maximal pull, the strongest bond on the strip winning its mid-strip seat from polarity’s strongest pull. The chapter’s full arc in one flask: bond to constant, constant to ladder, ladder to licence, licence to honest pH. The student who can run that whole chain owns the ionic register end to end.' },
    { kind: 'heading', text: 'The Competition Anatomy, Applied' },
    { kind: 'para', text: 'The two-competition anatomy earns its keep as a PREDICTION tool, and two worked comparisons show its grammar. Comparison one: H₂S against HCl — same-row central atoms (sulphur, chlorine), so the polarity rule runs; chlorine is more electronegative, the H–Cl bond polarizes harder, and HCl is the stronger acid — the register agrees emphatically. Comparison two: H₂S against H₂Se — down the group within the chalcogens, so the bond-strength rule runs; selenium’s larger orbitals weaken the H–Se bond, and H₂Se is the stronger acid — again the register agrees. The grammar: name the axis, name the winning force, run the trend. Where the axis is ambiguous (diagonal comparisons, mixed constitutions), the honest answer is the census — quote the measured constants and let the structural argument stay qualitative. The anatomy predicts; the register confirms; neither outruns the other.' },
    { kind: 'figure', caption: 'the two-competition anatomy as a decision map: down the group bond strength wins, across the period polarity wins — and where the axis blurs, the verified census speaks.', svg: fphysU(640, 380, 'Decision map for the two force competitions with worked comparisons and census fallback', [
      puTxt(320, 28, 'the two-competition anatomy: name the axis, run the winner', 15, fpU.ink, 'middle', '700'),
      puBox(60, 70, 260, 120, fpU.panel, fpU.teal),
      puTxt(190, 98, 'DOWN the group', 13, fpU.tealInk, 'middle', '700'),
      puTxt(190, 126, 'bond strength wins', 12.5, fpU.ink, 'middle', '700'),
      puTxt(190, 152, 'HF < HCl < HBr < HI', 12.5, fpU.ink, 'middle', '700'),
      puTxt(190, 176, 'worked: H₂S < H₂Se', 12, fpU.ink, 'middle', '700'),
      puBox(330, 70, 260, 120, fpU.panel2, fpU.amber),
      puTxt(460, 98, 'ACROSS the period', 13, fpU.amber, 'middle', '700'),
      puTxt(460, 126, 'polarity wins', 12.5, fpU.ink, 'middle', '700'),
      puTxt(460, 152, 'CH₄ < NH₃ < H₂O < HF', 12.5, fpU.ink, 'middle', '700'),
      puTxt(460, 176, 'worked: H₂S < HCl', 12, fpU.ink, 'middle', '700'),
      puBox(150, 220, 340, 70, fpU.white, fpU.sep),
      puTxt(320, 246, 'the oxyacid rule: same central atom — count the oxygens', 12.5, fpU.ink, 'middle', '700'),
      puTxt(320, 270, 'HClO (Ka 3.0×10⁻⁸) < HClO₂ < HClO₃ < HClO₄', 12.5, fpU.tealInk, 'middle', '700'),
      puTxt(320, 320, 'where the axis blurs, the verified census speaks — rules explain seats, never outrun them', 12.5, fpU.red, 'middle', '700'),
      puTxt(320, 356, 'the chapter’s habit closes: predict from structure, confirm from register, quote both', 12, fpU.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The life-and-industry registers of the census deserve their survey, because the strip’s seats are working species far beyond the bench. Gastric juice runs hydrochloric acid — a strong-acid register, levelled in water, at concentrations that read pH 1.5-2 in the stomach: the body’s strongest working acid, doing protein chemistry the weak-acid family cannot. Household bleach runs the OTHER end: sodium hypochlorite solutions hold the hypochlorite ion — HClO’s conjugate base — as the active oxidizing species, whose existence and mild basicity both descend from HClO’s census seat. Formic acid is the ant’s sting and the leather industry’s tanning register; benzoic acid and its salts are the food-preservative register, effective precisely because its mid-strip seat lets it cross membranes in the protonated form. Eight seats, eight working registers — the census is not an examination abstraction but the shelf chemistry of bodies, households and industry, each seat doing the duty its strength assigns.' },
    { kind: 'para', text: 'Beyond the strip’s weak end lies a regime the lesson can only name honestly, because its constants are the analytical literature’s own: the SUPERACIDS. Mixtures built from fluorinated strong acids and antimony pentafluoride reach acidities orders of magnitude beyond sulphuric — strong enough to protonate hydrocarbons, chemistry that earned George Olah the 1994 Nobel Prize and opened carbocation chemistry to the bench. The register’s honesty note: no superacid carries a Ka seat in this chapter’s verified layer, and the lesson will not invent one — the regime is NAMED, its place on the map is stated (beyond the levelling line, readable only in special solvents), and its numbers stay with the literature that measured them. The naming-without-numbering is the same discipline the polybasic lesson ran on its second stair: an honest register admits what it carries and defers what it does not.' },
    { kind: 'callout', tone: 'exam', title: 'The strength answer’s four-line format', text: 'Full-mark strength answers run a fixed four-line format, worth internalizing now. Line one — the comparison’s axis: “down the group” or “across the period” or “same central atom, count the oxygens.” Line two — the winning force: bond strength, polarity, or the oxygen census. Line three — the trend written out: HF < HCl < HBr < HI, or HClO < HClO₂ < HClO₃ < HClO₄. Line four — the census anchor: the verified seat that grounds the trend (HF 3.5 × 10⁻⁴, HClO 3.0 × 10⁻⁸). Every strength question on every paper this chapter’s format fits; a trend quoted without its axis and anchor is a guess dressed as chemistry.' },
    { kind: 'table', caption: 'The two rules and the oxyacid census, priced on the verified register', head: ['Comparison', 'Winning force', 'The verdict'], rows: [['down the group (HF → HI)', 'bond strength falls — the bond gives way', 'HI essentially fully ionized; HF Ka 3.5 × 10⁻⁴'], ['across the period (CH₄ → HF)', 'polarity rises — the solvent gains the handle', 'HF Ka 3.5 × 10⁻⁴; CH₄ no acid register'], ['same-central oxyacids (HClO → HClO₄)', 'the oxygen census pulls through the backbone', 'HClO Ka 3.0 × 10⁻⁸ (pKa 7.523); the ladder climbs per O'], ['the same-row family (Table 6.6)', 'the measured census decides', 'HNO₂ (4.5 × 10⁻⁴) > HF (3.5 × 10⁻⁴) > HCOOH (1.8 × 10⁻⁴)']] },
    { kind: 'para', text: 'The chapter’s last synthesis gathers the six lessons into one arc. The dilution law built the ladder; the pH families seated the outputs; the buffers held pairs; the polybasic lesson stacked the stairs; the hydrolysis lesson released single ions into water; and this lesson descended to the bond, where every constant on every strip was minted. The arc’s through-line is the one habit the whole chapter ran: seat first from the verified census, explain second from structure, license every shortcut, replay every register. The strength rules of this lesson are the explanation layer; the constants are the evidence layer; and the reader who can move between them — predicting HF’s seat from its bond, confirming it from the table, then running the dilution law on the flask — owns the chapter entire. The constants were never the point; the READING of constants was, and the reading now runs from bond to flask without a gap.' },
    { kind: 'para', text: 'A closing word on where the seven lessons of this chapter meet, because the meeting point is the chapter’s own definition of mastery. The dilution law priced the weak acid’s census; the pH families seated the outputs; the buffers stocked the pairs; the polybasic lesson stacked the stairs; the hydrolysis lesson released the ions; and this lesson minted the constants from bonds. What binds them is not any single formula but the reading discipline each taught in its own dialect: name the register you are in, quote its verified constants, license your shortcuts, replay your answers. A flask, a strip, a bond and a table are four views of one thing, and the chapter’s exercises have run all four views on the same acids — HF priced from its bond here, from its constant in the pH families, from its licence check in the dilution law, from its salt’s hydrolysis in the lesson before. The student who sees the four views as one sees the whole register — and the examination’s every question, whatever its costume, is asking for one of the four.' },
    { kind: 'para', text: 'The shelf beyond this chapter is already wired: the electrochemistry fold will price the same equilibria at electrodes, the kinetics fold will time them, and the biochemistry shelf will run them at body temperature with renormalized constants. Every one of those registers carries this chapter’s habits forward — the census seat first, the explanation second, the licence always. The ionic register is closed; the reading of it is now the reader’s own.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'Down the halogen group, acid strength rises HF < HCl < HBr < HI because —',
        options: ['electronegativity falls, weakening polarity', 'the acids become more concentrated down the group', 'the ions get heavier and ionize faster', 'the H–X bond grows weaker as the halogen grows larger — bond strength wins down the group'],
        answer: 3,
        explain: 'The winning force is BOND STRENGTH: the H–X bond thins as the halogen’s orbitals grow (weakest grip on iodine), so the proton departs most readily from HI. Option A names the LOSING force of this comparison; B confuses strength with concentration; C invents a kinetic criterion — strength is thermodynamic, a Ka size.' },
      { q: 'Across the second period, the acid ladder runs CH₄ < NH₃ < H₂O < HF because —',
        options: ['the bonds grow weaker across the row', 'bond polarity rises with electronegativity — polarity wins across the period', 'the molecules get smaller and hand over protons faster', 'hydrogen bonding assists only the last member'],
        answer: 0,
        explain: 'Across the period the polarity force wins: the E–H bond polarizes harder as the central atom’s electronegativity climbs, giving the solvent more handle on the proton. Methane’s near-pure covalency leaves no handle; fluorine’s pull makes HF a registered acid. The bond-strength force changes gently across the row and loses this contest — the mirror verdict of the down-the-group rule.' },
      { q: 'The oxyacid ladder for the same central atom runs HClO < HClO₂ < HClO₃ < HClO₄. The verified census seat at its weak end is —',
        options: ['Ka(HClO₄) = 3.0 × 10⁻⁸', 'pKa(HClO) = 3.523', 'Ka(HClO) = 3.0 × 10⁻², pKa 1.523', 'Ka(HClO) = 3.0 × 10⁻⁸, pKa 7.523'],
        answer: 3,
        explain: 'The honest reading: Ka(HClO) = 3.0 × 10⁻⁸ converts to pKa = −log(3.0 × 10⁻⁸) = 7.523, the weak-end seat from the Table 6.6 census. Option A seats the constant on the wrong acid; B slips the pKa’s leading digit; C flips the exponent’s sign.' },
      { q: 'The Table 6.6 same-row family ordering reads —',
        options: ['HF > HNO₂ > HCOOH — the halogen leads', 'HNO₂ (4.5 × 10⁻⁴) > HF (3.5 × 10⁻⁴) > HCOOH (1.8 × 10⁻⁴) — the measured census order', 'HCOOH > HF > HNO₂ — the organic acid crowns the row', 'all three tie — same-row acids share one constant'],
        answer: 1,
        explain: 'The honest seat: the measured constants run HNO₂ 4.5 × 10⁻⁴ > HF 3.5 × 10⁻⁴ > HCOOH 1.8 × 10⁻⁴ — the census order, quoted with each constant. The ordering is not predicted by a single rule; it is MEASURED, seated on the strip, and then explained structurally. Option A inverts the top two; C inverts all three.' },
      { q: 'The two-competition anatomy’s honest summary is —',
        options: ['polarity always wins, because electronegativity rules chemistry', 'down the group bond strength wins; across the period polarity wins — the axis decides the winner', 'bond strength always wins, because grip beats pull', 'neither force matters; only concentration sets acid strength'],
        answer: 1,
        explain: 'The two rules are a PAIR with opposite winners, and the comparison’s axis picks the winner: down the group the bond’s grip collapses steeply (bond strength wins); across the period the polarity rises steeply (polarity wins). Options B and C each name one force as universal — both fail on the opposite axis. And strength is thermodynamic: concentration is a separate dial entirely.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Seat the verified census on the strip: convert to pKa and order — HF (3.5 × 10⁻⁴), acetic (1.74 × 10⁻⁵), HCN (4.9 × 10⁻¹⁰).',
          solution: ['HF: pKa = −log(3.5 × 10⁻⁴) = 3.456.', 'Acetic: pKa = −log(1.74 × 10⁻⁵) = 4.759.', 'HCN: pKa = −log(4.9 × 10⁻¹⁰) = 9.310.', 'Order (strongest first): HF 3.456 < acetic 4.759 < HCN 9.310 — the smaller pKa wins each comparison.'],
          answer: 'HF (3.456) > acetic (4.759) > HCN (9.310) on the strength strip' },
        { q: 'Name the winning force for each comparison BEFORE running the trend: (a) HBr vs HF; (b) H₂O vs CH₄; (c) HClO₃ vs HClO.',
          solution: ['(a) Down the group within the halogens — bond strength wins: HBr is the stronger acid.', '(b) Across the period — polarity wins: H₂O carries a real (neutral-standard) register; CH₄ carries none.', '(c) Same-central oxyacids — the oxygen census: HClO₃ (three O) outranks HClO (one O, Ka 3.0 × 10⁻⁸).', 'The grammar: axis first, force second, trend third — the anatomy is only honest when the axis is named.'],
          answer: '(a) bond strength → HBr; (b) polarity → H₂O; (c) O-count → HClO₃' },
      ] },
      { level: 'L3', questions: [
        { q: 'The same-row family census: HNO₂ (4.5 × 10⁻⁴), HF (3.5 × 10⁻⁴), HCOOH (1.8 × 10⁻⁴). Convert all three to pKa, order them, and compute the Ka ratio of the strongest to the weakest.',
          solution: ['pKa(HNO₂) = −log(4.5 × 10⁻⁴) = 3.347.', 'pKa(HF) = −log(3.5 × 10⁻⁴) = 3.456.', 'pKa(HCOOH) = −log(1.8 × 10⁻⁴) = 3.745.', 'Order: HNO₂ (3.347) > HF (3.456) > HCOOH (3.745) — the measured census order, seated within 0.4 pKa units.', 'The ratio: 4.5 × 10⁻⁴ / 1.8 × 10⁻⁴ = 2.5 — the strongest of the row is only two-and-a-half times the weakest, a tight family clustering the narrow pKa band shows.'],
          answer: 'pKa 3.347 / 3.456 / 3.745; HNO₂ > HF > HCOOH; the strength spread is 2.5-fold' },
        { q: 'Two chalcogen comparisons: (a) H₂S vs H₂Se; (b) H₂S vs HCl. Name the axis and the winning force for each, and state the verdict.',
          solution: ['(a) Down the group (S → Se within the chalcogens): bond strength wins — the H–Se bond is weaker (larger orbitals, thinner overlap), so H₂Se is the stronger acid.', '(b) Across the period (S then Cl on the second-and-third-row boundary read as the polarity comparison): polarity wins — chlorine’s greater electronegativity polarizes H–Cl harder, so HCl is the stronger acid by a wide margin.', 'The grammar holds both: same axis named, different winner on each — the two forces never swap their axes.', 'The honest footnote: the exact Ka values for H₂S/H₂Se ride the analytical registers; the DIRECTION is what the anatomy prices.'],
          figures: [{ caption: 'the two-competition anatomy run on the chalcogen pair — one axis, one winner per panel, both verdicts written.', svg: fphysU(640, 340, 'Two competition anatomy run on chalcogen comparisons with verdicts written', [
            puTxt(320, 28, 'the anatomy, run twice: S/Se and S/Cl', 15, fpU.ink, 'middle', '700'),
            puBox(60, 60, 260, 120, fpU.panel, fpU.teal),
            puTxt(190, 88, '(a) DOWN the group: S → Se', 12.5, fpU.tealInk, 'middle', '700'),
            puTxt(190, 116, 'bond strength wins', 12.5, fpU.ink, 'middle', '700'),
            puTxt(190, 144, 'H–Se bond weaker → H₂Se stronger', 12, fpU.ink, 'middle', '700'),
            puTxt(190, 164, 'verdict: H₂S < H₂Se', 12.5, fpU.tealInk, 'middle', '700'),
            puBox(330, 60, 260, 120, fpU.panel2, fpU.amber),
            puTxt(460, 88, '(b) ACROSS: S then Cl', 12.5, fpU.amber, 'middle', '700'),
            puTxt(460, 116, 'polarity wins', 12.5, fpU.ink, 'middle', '700'),
            puTxt(460, 144, 'H–Cl polarizes harder → HCl stronger', 12, fpU.ink, 'middle', '700'),
            puTxt(460, 164, 'verdict: H₂S < HCl', 12.5, fpU.amber, 'middle', '700'),
            puTxt(320, 222, 'same anatomy, two axes, two different winners — the forces never swap their axes', 12.5, fpU.ink, 'middle'),
            puTxt(320, 252, 'directions priced here; exact Ka values ride the analytical registers', 12, fpU.tealInk, 'middle'),
            puTxt(320, 306, 'axis → force → trend: the anatomy’s three-beat grammar, run to its verdicts', 12.5, fpU.ink, 'middle'),
          ]) }],
          answer: '(a) bond strength → H₂Se stronger; (b) polarity → HCl stronger' },
      ] },
      { level: 'L5', questions: [
        { q: 'The full anatomy monster: a student claims “HF must be the strongest acid in chemistry because fluorine is the most electronegative element.” Diagnose the claim with the two-competition anatomy, price what the register actually carries, and state which comparisons the polarity force does and does not win.',
          solution: ['The diagnosis: the claim runs the polarity force on the WRONG axis — fluorine’s electronegativity wins ACROSS the period (CH₄ < NH₃ < H₂O < HF), but DOWN the group bond strength wins, and HF is the WEAKEST of its own halogen family.', 'The register: HF carries Ka 3.5 × 10⁻⁴ (pKa 3.456) — a genuine acid, but the halogen ladder runs HF < HCl < HBr < HI, with HCl and beyond in the strong registers.', 'Where polarity DOES win: the period ladder (the CH₄-to-HF row), where the polarity rise is steep and bond strength moves gently.', 'Where polarity LOSES: the halogen ladder, where bond strength’s collapse outruns polarity’s gentle decline.', 'The synthesis: no force is universal — the axis decides the winner, and the verified census (HF’s own seat, mid-strip) referees every argument the anatomy can construct.'],
          figures: [{ caption: 'the two-competition anatomy for the HF question — which axis the claim ran, and where each force actually wins.', svg: fphysU(640, 360, 'Anatomy diagnosis of the hydrofluoric acid claim showing which axis each force wins', [
            puTxt(320, 28, 'the HF claim, diagnosed', 15, fpU.ink, 'middle', '700'),
            puBox(70, 60, 250, 110, fpU.panel2, fpU.amber),
            puTxt(195, 88, 'the claim ran', 12.5, fpU.amber, 'middle', '700'),
            puTxt(195, 114, '“most electronegative → strongest”', 11.5, fpU.ink, 'middle', '700'),
            puTxt(195, 140, 'that is the ACROSS-axis rule', 11.5, fpU.ink, 'middle', '700'),
            puTxt(195, 158, 'applied to a DOWN-axis family', 11.5, fpU.red, 'middle', '700'),
            puBox(330, 60, 250, 110, fpU.panel, fpU.teal),
            puTxt(455, 88, 'the register answers', 12.5, fpU.tealInk, 'middle', '700'),
            puTxt(455, 114, 'HF < HCl < HBr < HI', 12.5, fpU.ink, 'middle', '700'),
            puTxt(455, 140, 'Ka(HF) = 3.5×10⁻⁴, pKa 3.456', 11.5, fpU.ink, 'middle', '700'),
            puTxt(455, 158, 'bond strength wins down the group', 11.5, fpU.tealInk, 'middle', '700'),
            puTxt(320, 210, 'where polarity DOES win: CH₄ < NH₃ < H₂O < HF (the period ladder)', 12.5, fpU.ink, 'middle'),
            puTxt(320, 240, 'where bond strength wins: HF < HCl < HBr < HI (the group ladder)', 12.5, fpU.ink, 'middle'),
            puTxt(320, 300, 'the axis decides the winner — the census referees every claim', 12.5, fpU.red, 'middle', '700'),
            puTxt(320, 336, 'predict from structure, confirm from register, quote both — the chapter’s last habit', 12, fpU.tealInk, 'middle'),
          ]) }],
          answer: 'the claim crossed the axes; polarity wins across the period, bond strength wins down the group, and the register seats HF at Ka 3.5 × 10⁻⁴ — the weakest of its own family' },
        { q: 'The census monster: build the full eight-seat strip from the verified constants (phenol 1.3 × 10⁻¹⁰, HCN 4.9 × 10⁻¹⁰, HClO 3.0 × 10⁻⁸, acetic 1.74 × 10⁻⁵, benzoic 6.5 × 10⁻⁵, HCOOH 1.8 × 10⁻⁴, HF 3.5 × 10⁻⁴, HNO₂ 4.5 × 10⁻⁴), convert each to pKa, and assign each seat its structural reading (O-count, bond grip, or organic constitution).',
          solution: ['pKa(phenol) = −log(1.3 × 10⁻¹⁰) = 9.886 — the weak end: an aromatic O–H with minimal pull.', 'pKa(HCN) = 9.310 — the C–H acidity of a nitrile constitution, feeble pull.', 'pKa(HClO) = 7.523 — the O-count rule: ONE oxygen pulls feebly through the chlorine.', 'pKa(acetic) = 4.759 and pKa(benzoic) = 4.187 — the carboxyl constitution: two oxygens on the acid carbon, benzoic’s ring pulling slightly harder.', 'pKa(HCOOH) = 3.745 — the same constitution with a stronger pull (no electron-donating methyl).', 'pKa(HF) = 3.456 — the strongest bond on the strip holding a polarity-pulled proton to a mid-strip seat.', 'pKa(HNO₂) = 3.347 — the census crown: two oxygens on nitrogen pulling hardest of the measured register.', 'The reading: each seat explained by its constitution, each explanation subordinate to its measured constant — the chapter’s whole method on one strip.'],
          answer: '9.886 / 9.310 / 7.523 / 4.759 / 4.187 / 3.745 / 3.456 / 3.347 — eight seats, eight structural readings, one verified census' },
      ] },
    ] },
  ],
}
