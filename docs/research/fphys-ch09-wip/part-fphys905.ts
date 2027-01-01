import type { Lesson } from '../../../src/data/library/types'

// Seat 9.5 · 'Physisorption against Chemisorption: The Isotherm Crafts' · helper family 9E
// (f9E / g9E / fphys9E / *9e) — names disjoint from every sibling seat's family (9.1 owns *9a,
//   9.2 owns *9b, 9.3 owns *9c, 9.4 owns *9d, 9.6 owns *9f, and so on to 9.10), per the chapter
//   contract in docs/research/fphys-ch09-wip/SPEC_CORE.md.

export const f9E = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#99f6e4', ice: '#ccfbf1', white: '#ffffff', paper: '#fffdf5' }
export const g9E = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys9E = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t9e = (x: number, y: number, s: string, size = 13, color = f9E.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g9E}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l9e = (x1: number, y1: number, x2: number, y2: number, color = f9E.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b9e = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c9e = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a9e = (x1: number, y1: number, x2: number, y2: number, color = f9E.ink, w = 1.8, dash = ''): string =>
  l9e(x1, y1, x2, y2, color, w, dash) + c9e(x2, y2, 3.5, color)
export const d9e = (cx: number, cy: number, fill = f9E.orange, r = 4.5): string => c9e(cx, cy, r, fill)

/* Figure 1 geometry — the two-crafts map: left panel a physisorption slab with three stacked
 * layers of guest discs joined by dashed faint-tug connectors (multilayer, reversible); right
 * panel a chemisorption slab with one bonded row of discs plus one refused guest hovering above
 * (monolayer, specific); each panel carries its own ΔH band pill; teal verdict box banks the
 * velcro-versus-weld reading. */

/* Figure 2 geometry — the Freundlich log-log line: axes log p (right) and log(x/m) (up), the
 * straight signature line from the amber intercept dot log k through the two pinned reads
 * (4 kPa → 1.000, 9 kPa → 1.500) and a hollow 16 kPa → 2.000 marker for the exercise walk,
 * a red note that the line never levels, slope tag 1/n = 0.5, teal footer. */

/* Figure 3 geometry — the Langmuir curve: axes p (kPa) and x/m, a dashed teal monolayer ceiling
 * at x/m → 1, the rising curve bending flat, three pinned points (1 kPa → 0.3333, 4 kPa →
 * 0.6667, 20 kPa → 0.9091) with axis ticks, a teal leader tagging the ≈ linear low-p start
 * (0.1 kPa → 0.0476), flattening note and a low-p/high-p footer. */

/* Figure 4 geometry — the enthalpy ladder: two magnitude bars on one depth axis, the
 * physisorption band 20–40 darkened inside its faint run, the chemisorption band 80–240 dark
 * inside its long run, scale ticks 0–250, craft annotations above and between the bars, teal
 * verdict box on the tenfold depth gap. */

/* Solution figure S1 geometry — the 16 kPa walk: pair stated (k 0.5, n 2 → x/m = k·√p),
 * √16 = 4 → x/m 2.000, ratio check (p ×4 lifts x/m ×2, power ½), teal verdict with the log-line
 * cross-check and the no-ceiling footer. */

/* Solution figure S2 geometry — the low-p read: p 0.1 kPa → K·p 0.05, exact 0.05 ÷ 1.05 =
 * 0.0476 against the ≈ K·p shortcut, contrast at 20 kPa (0.9091 near the ceiling), teal verdict
 * on the ≈ linear start and the shortcut that dies at high p. */

export const lessonFphys905: Lesson = {
  id: 'pchem-isotherm-crafts',
  number: '9.5',
  title: 'Physisorption against Chemisorption: The Isotherm Crafts',
  concepts: [
    'physisorption: the velcro craft — weak van der Waals grip, non-specific, reversible, multilayer',
    'chemisorption: the weld craft — chemical bonds, specific, practically irreversible, monolayer',
    'the enthalpy bands: ΔH(ads) of 20–40 kJ mol⁻¹ versus 80–240 kJ mol⁻¹ price the two crafts',
    'the adsorption isotherm: x/m plotted against pressure p at one fixed temperature',
    'the Freundlich isotherm: x/m = k · p to the power 1/n, with 1/n between 0 and 1 — no ceiling, fails at saturation',
    'the log trick: log(x/m) = log k + (1/n) · log p — a straight line of slope 0.5 for n = 2',
    'the Langmuir isotherm: x/m = Kp/(1 + Kp) — ≈ linear at low p, saturation below 1 at high p',
    'why two crafts need two curves: monolayer ceilings, specificity and the pressure dial',
  ],
  objectives: [
    'Sort any surface grip into the velcro craft or the weld craft using the pinned enthalpy bands 20–40 and 80–240 kJ mol⁻¹.',
    'Compute Freundlich reads for k 0.5 and n 2 — 1.000 at 4 kPa, 1.500 at 9 kPa, 2.000 at 16 kPa — and work the ratio rule alone.',
    'Convert the Freundlich rule into its log-log straight line, read the slope 1/n = 0.5 and the intercept log k, and state where the line fails.',
    'Compute Langmuir reads for K 0.5 kPa⁻¹ — 0.0476 at 0.1 kPa, 0.3333 at 1 kPa, 0.6667 at 4 kPa, 0.9091 at 20 kPa — and locate the ≈ linear zone.',
    'Match each craft to its curve: which one bends at saturation, which never does, and why the monolayer picture forces a ceiling.',
  ],
  prerequisites: ['pchem-adsorption-crafts'],
  sources: ['ncert-class-12-surface-chemistry', 'openstax-chemistry-2e', 'libretexts-vdw-a8'],
  blocks: [
    { kind: 'para', text: 'Run your hand along a strip of velcro. Then think of a welder fusing two steel plates. Both join things. Yet the two joins could not be more different. Velcro holds by hundreds of tiny hooks. Pull gently and the strips sigh apart. Warm them, chill them, swap the partners — velcro does not care what it grips today. The weld is another creature. The two plates have truly become one metal. To part them you must melt your way back. And a welder is picky about partners. Steel welds to steel. Steel will not weld to a puddle of water. Hold those two pictures: velcro and weld. They are the two ways a surface grabs a molecule, and this lesson is about nothing else. Lesson 9.2 taught you that surfaces grab — molecules sit ON a surface instead of soaking in. Now we ask the deeper question. HOW hard does the surface hold? There are exactly two answers. Every craft in surface chemistry picks one of them. Today you learn to tell the two apart at a glance. You will price each grip in kilojoules per mole. Then you will meet the isotherm — the graph that shows how much a surface holds at each pressure. Two famous curves run that graph: the Freundlich curve and the Langmuir curve. By the last page you will read both, compute both, and know exactly where each one tells the truth.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-9-5-sponge.webp', alt: 'a bone-dry yellow kitchen sponge beside the same sponge soaked through and dripping, showing bulk absorption as the contrast to the surface-only films of adsorption', caption: 'a kitchen sponge drinks water through its whole body — that is absorption; this lesson prices the surface films of adsorption' },
    { kind: 'para', text: 'First, keep the sponge in its place. The sponge drinks water INTO its thickness. That bulk-soaking word is absorption, and lesson 9.2 already fenced it off from adsorption. Adsorption holds its guests ON the skin. Nothing in this lesson soaks anywhere. Every film we price is a surface film. Now for the road ahead. Section one names the two crafts and gives each a personality. Section two prices them in heat — the enthalpy bands. Section three builds the isotherm idea: amount held against pressure, at one fixed temperature. Sections four and five walk the Freundlich curve and its log trick, with our own worked numbers. Section six walks the Langmuir curve to its saturation ceiling. Section seven puts the whole census together and shows why two crafts need two different curves. Keep the velcro-versus-weld question in your pocket the whole way. Every graph in this lesson is secretly answering it.' },
    { kind: 'callout', tone: 'insight', title: 'Why the isotherm matters to you', text: 'An isotherm is a machine\u2019s report card. The charcoal in a gas mask is judged by one question. So are the beads in a drying packet. So is the metal that will catalyse a factory reaction. The question: how much will this surface hold, at this pressure, at this temperature? The answer is a curve. Industry reads such curves the way a doctor reads a pulse. The curve says how hard the surface works when the gas is scarce. It says where the surface quits as the gas crowds in. It even whispers which craft the surface is running. Two curves cover the syllabus. Freundlich is the flexible field-worker. Langmuir is the principled theorist with a parking lot. Learn to read both, and a whole branch of applied chemistry opens its books to you.' },
    { kind: 'heading', text: 'Two Crafts on One Surface' },
    { kind: 'para', text: 'Here is the question this lesson answers. A molecule touches a surface. The surface grabs it. How strong is the hold, and what kind of hold is it? Chemistry splits every grip into two crafts. The soft craft is called PHYSISORPTION. Say the name slowly: physi-sorption. The first half comes from a root meaning physical. So physisorption means physical adsorption — the molecule is held by physical forces, not by any new bond. It is the velcro of our opening. The hard craft is called CHEMISORPTION. Its first half comes from chemical. Chemisorption means chemical adsorption — the surface and the molecule form a true chemical bond. It is the weld of our opening. Two names, two crafts, two whole personalities. Take them one at a time, and let the formal definitions arrive only after the pictures are set.' },
    { kind: 'callout', tone: 'definition', title: 'Physisorption', text: 'Physisorption is adsorption in which the adsorbate is held to the adsorbent by weak van der Waals forces. Those are the faint universal tugs every molecule feels. No chemical bond forms. The grip is non-specific, so any molecule can land anywhere. It is reversible: warming the surface frees the film. The enthalpy of adsorption is small, and the film can stack in many layers. In five-year-old words: physisorption is velcro. Tiny hooks catch the molecule gently. Pull a little and it lets go. Warm it and the hooks open. And one velcro strip will grab anything fuzzy — it is not picky about partners.' },
    { kind: 'para', text: 'Now gloss the fancy word inside the definition. VAN DER WAALS FORCES are the faint tugs that exist between ALL molecules, everywhere, always. Lesson 9.7 will tour them properly. For now you need only this: they are weak, they are universal, and they need no ceremony. Because the tug is universal, physisorption is NON-SPECIFIC. The surface does not check the guest\u2019s identity. Any gas molecule that drifts close gets caught. Because the tug is weak, the grip is REVERSIBLE — warm the surface a little and the film walks off. Desorption, the leaving, costs almost nothing. And here is the detail with the biggest consequences. Once a layer has landed, the top of THAT layer is still a surface with spare pull. A second layer can land on the first. A third on the second. The film grows in a stack. Chemists call this a MULTILAYER film. Velcro on velcro on velcro. No activation energy is needed either — landing is instant. The whole craft runs colder, softer and shallower than you might guess. Its extent falls as temperature rises. It favours low temperature for exactly the ΔG reasons you proved in lesson 9.2.' },
    { kind: 'callout', tone: 'definition', title: 'Chemisorption', text: 'Chemisorption is adsorption in which the adsorbent forms a true chemical bond with the adsorbate. That bond is the kind that holds molecules together in compounds. The grip is highly specific: the surface accepts particular partners and refuses others. It is practically irreversible, and it fills at most one layer, because the bonding sites are used up. Chemical bonds are strong, so the enthalpy of adsorption is large. The process may need activation energy — a kick — before the bond can form. In five-year-old words: chemisorption is welding. The surface and the molecule melt into one chemical whole. Only the right partner welds. Once welded, the join does not come apart by gentle pulling.' },
    { kind: 'para', text: 'Read that definition again for its three hard consequences. First, SPECIFICITY. A chemical bond demands matching partners, like the welder\u2019s steel-to-steel rule. One gas may weld itself to a metal while its neighbour bounces off untouched. Second, IRREVERSIBILITY. A chemical bond does not loosen for gentle warming. Practically, the film stays put. Lesson 9.2\u2019s referee equation already showed this: a deep ΔH grip needs hundreds of kelvin before desorption wins. Third, the MONOLAYER. Bonding needs a free site on the surface. Once every site has bonded its guest, no second layer can form. The top of a bonded layer is chemically satisfied. It is not hungry the way a raw surface is. So the weld craft fills one layer and stops. One more consequence hides in the definition\u2019s last line. Forming a chemical bond can need ACTIVATION ENERGY — an energy kick before the bond bites. That kick gives chemisorption a strange temperature habit you will meet in the bands section: its rate first RISES with temperature, then falls. And one surface can even run both crafts at once — a welded base layer with velcro sheets stacked on top of it.' },
    { kind: 'heading', text: 'The Enthalpy Bands' },
    { kind: 'para', text: 'Craft talk is fine. Numbers are better. Lesson 9.2 proved that every grab releases heat: the enthalpy of adsorption, ΔH(ads), is negative. This lesson pins the sizes of that heat, as magnitude bands, one band per craft. The velcro craft sits in a band of 20 to 40 kilojoules per mole. The weld craft sits in a band of 80 to 240 kilojoules per mole. Read those bands as price tags. A physisorbed mole pays the surface 20 to 40 kJ of warmth when it lands. A chemisorbed mole pays 80 to 240. The weld band starts where the velcro band tops out at three times its floor, and stretches to six times its ceiling. That is a deep, honest gap between two kinds of holding.' },
    { kind: 'para', text: 'The bands are not lonely numbers. Each one drags its whole craft census behind it. The 20–40 band travels with van der Waals weakness, non-specific grabbing, reversibility, multilayer stacking, no activation, and an extent that falls as temperature rises. The 80–240 band travels with chemical bonds, partner specificity, practical irreversibility, one-layer-only filling and a possible activation kick. It also travels with an odd temperature habit. The RATE of chemisorption first rises with temperature. The kick helps molecules over the barrier. Then, past a maximum, the rate falls. The exothermic equilibrium pulls the landing back. Memorise the two bands as a pair. They are the fastest sorting tool in this chapter. See a ΔH near 30? Think velcro. See one near 150? Think weld. The map below pins both crafts side by side so you can audit any grip against its band.' },
    { kind: 'figure', caption: 'the two-crafts map: a velcro slab stacking three reversible layers against a weld slab of one bonded row refusing a wrong partner', svg: fphys9E(680, 400, 'The two crafts map: a physisorption slab with three stacked reversible layers in the 20 to 40 band, and a chemisorption slab with one bonded monolayer row in the 80 to 240 band that refuses a wrong partner', [
      t9e(340, 24, 'the two crafts on one surface', 15, f9E.ink, 'middle', '700'),
      b9e(24, 40, 306, 268, f9E.white, f9E.teal),
      t9e(177, 62, 'physisorption — the velcro craft', 12.5, f9E.tealInk, 'middle', '700'),
      t9e(177, 84, 'faint van der Waals tugs · non-specific', 10.5, f9E.ink),
      t9e(177, 102, 'reversible: warming peels the film away', 10.5, f9E.orange),
      t9e(177, 120, 'stacking multilayer: sheet upon sheet', 10.5, f9E.ink),
      b9e(64, 132, 226, 24, f9E.panel, f9E.amber, 12),
      t9e(177, 148, 'ΔH band 20–40 kJ mol⁻¹', 11.5, f9E.ink, 'middle', '700'),
      t9e(177, 176, 'guests stack: layer 1, 2, 3 — no ceiling yet', 10.5, f9E.tealInk),
      b9e(44, 252, 266, 20, f9E.ice, f9E.teal, 4),
      c9e(62, 238, 7, f9E.white, f9E.teal, 1.2), c9e(85, 238, 7, f9E.white, f9E.teal, 1.2), c9e(108, 238, 7, f9E.white, f9E.teal, 1.2), c9e(131, 238, 7, f9E.white, f9E.teal, 1.2), c9e(154, 238, 7, f9E.white, f9E.teal, 1.2), c9e(177, 238, 7, f9E.white, f9E.teal, 1.2), c9e(200, 238, 7, f9E.white, f9E.teal, 1.2), c9e(223, 238, 7, f9E.white, f9E.teal, 1.2), c9e(246, 238, 7, f9E.white, f9E.teal, 1.2), c9e(269, 238, 7, f9E.white, f9E.teal, 1.2), c9e(292, 238, 7, f9E.white, f9E.teal, 1.2),
      c9e(85, 220, 7, f9E.white, f9E.teal, 1.2), c9e(108, 220, 7, f9E.white, f9E.teal, 1.2), c9e(131, 220, 7, f9E.white, f9E.teal, 1.2), c9e(154, 220, 7, f9E.white, f9E.teal, 1.2), c9e(177, 220, 7, f9E.white, f9E.teal, 1.2), c9e(200, 220, 7, f9E.white, f9E.teal, 1.2), c9e(223, 220, 7, f9E.white, f9E.teal, 1.2), c9e(246, 220, 7, f9E.white, f9E.teal, 1.2), c9e(269, 220, 7, f9E.white, f9E.teal, 1.2),
      c9e(108, 202, 7, f9E.white, f9E.teal, 1.2), c9e(131, 202, 7, f9E.white, f9E.teal, 1.2), c9e(154, 202, 7, f9E.white, f9E.teal, 1.2), c9e(177, 202, 7, f9E.white, f9E.teal, 1.2), c9e(200, 202, 7, f9E.white, f9E.teal, 1.2), c9e(223, 202, 7, f9E.white, f9E.teal, 1.2), c9e(246, 202, 7, f9E.white, f9E.teal, 1.2),
      l9e(131, 231, 131, 227, f9E.teal, 1.2, '2 2'), l9e(177, 231, 177, 227, f9E.teal, 1.2, '2 2'), l9e(223, 231, 223, 227, f9E.teal, 1.2, '2 2'), l9e(131, 213, 131, 209, f9E.teal, 1.2, '2 2'), l9e(177, 213, 177, 209, f9E.teal, 1.2, '2 2'), l9e(223, 213, 223, 209, f9E.teal, 1.2, '2 2'),
      t9e(177, 288, 'adsorbent surface', 10.5, f9E.ink),
      b9e(350, 40, 306, 268, f9E.white, f9E.orange),
      t9e(503, 62, 'chemisorption — the weld craft', 12.5, f9E.orange, 'middle', '700'),
      t9e(503, 84, 'true chemical bonds · specific to a partner', 10.5, f9E.ink),
      t9e(503, 102, 'needs activation to bite · practically irreversible', 10.5, f9E.ink),
      t9e(503, 120, 'monolayer: one sheet, then the sites run out', 10.5, f9E.tealInk),
      b9e(390, 132, 226, 24, f9E.panel2, f9E.orange, 12),
      t9e(503, 148, 'ΔH band 80–240 kJ mol⁻¹', 11.5, f9E.ink, 'middle', '700'),
      b9e(370, 252, 266, 20, f9E.ice, f9E.orange, 4),
      l9e(392, 252, 392, 246, f9E.orange, 2.4), l9e(415, 252, 415, 246, f9E.orange, 2.4), l9e(438, 252, 438, 246, f9E.orange, 2.4), l9e(461, 252, 461, 246, f9E.orange, 2.4), l9e(484, 252, 484, 246, f9E.orange, 2.4), l9e(507, 252, 507, 246, f9E.orange, 2.4), l9e(530, 252, 530, 246, f9E.orange, 2.4), l9e(553, 252, 553, 246, f9E.orange, 2.4), l9e(576, 252, 576, 246, f9E.orange, 2.4), l9e(599, 252, 599, 246, f9E.orange, 2.4), l9e(622, 252, 622, 246, f9E.orange, 2.4),
      c9e(392, 238, 8, f9E.white, f9E.orange, 2), c9e(415, 238, 8, f9E.white, f9E.orange, 2), c9e(438, 238, 8, f9E.white, f9E.orange, 2), c9e(461, 238, 8, f9E.white, f9E.orange, 2), c9e(484, 238, 8, f9E.white, f9E.orange, 2), c9e(507, 238, 8, f9E.white, f9E.orange, 2), c9e(530, 238, 8, f9E.white, f9E.orange, 2), c9e(553, 238, 8, f9E.white, f9E.orange, 2), c9e(576, 238, 8, f9E.white, f9E.orange, 2), c9e(599, 238, 8, f9E.white, f9E.orange, 2), c9e(622, 238, 8, f9E.white, f9E.orange, 2),
      c9e(438, 200, 8, f9E.red, f9E.white, 1.5),
      t9e(452, 203, 'wrong partner: refused', 10, f9E.red, 'start'),
      t9e(503, 288, 'adsorbent surface', 10.5, f9E.ink),
      b9e(24, 320, 632, 52, f9E.panel, f9E.teal, 6),
      t9e(340, 342, 'two grips, two crafts: velcro stacks and releases — weld bites and holds', 12, f9E.ink, 'middle', '700'),
      t9e(340, 360, 'the enthalpy bands 20–40 and 80–240 kJ mol⁻¹ price the difference', 12, f9E.tealInk),
    ]) },
    { kind: 'para', text: 'Audit the map panel by panel. The left panel is the velcro craft. Its guest discs stack in three layers, joined by dashed connectors that stand for faint tugs. Nothing stops the stack — no ceiling yet. Its band pill reads 20–40 kJ mol⁻¹, and its caption line promises the film peels off when warmed. The right panel is the weld craft. Every guest sits in one bonded row, each disc welded to the slab by a thick short bond. Above them hovers one red stranger labelled wrong partner: refused. That refused disc is SPECIFICITY drawn in one circle. The right panel\u2019s band pill reads 80–240 kJ mol⁻¹ — three to six times deeper. Now carry the map into the next sections. The velcro panel will grow layers freely, so its uptake curve never wants to flatten. The weld panel runs out of sites after one row, so its uptake curve must flatten. That single difference builds the whole story of the isotherms.' },
    { kind: 'heading', text: 'The Isotherm Idea' },
    { kind: 'callout', tone: 'definition', title: 'Adsorption isotherm', text: 'An adsorption isotherm is the graph of the amount adsorbed per unit mass of adsorbent, x/m, against pressure p at ONE fixed temperature. Each temperature gives its own curve — hence iso-therm, same temperature. In five-year-old words: it is the surface\u2019s growth chart. Lean on the gas harder, and the film grows. Keep the weather (the temperature) fixed so the growth chart stays honest, and draw the line of growth against leaning.' },
    { kind: 'para', text: 'Now unpack the pieces, because examiners start here. The quantity x/m is a ratio. The numerator x is the mass of gas adsorbed. The denominator m is the mass of adsorbent doing the adsorbing. So x/m is the load per gram — how many grams of gas each gram of surface holds. It is the film\u2019s weight on the surface\u2019s scales. The pressure p is the gas\u2019s push. Raise the pressure and you crowd more molecules against the surface each second, so more land and x/m grows. The temperature is held FIXED while you dial the pressure. Why? Because temperature is a second dial, and a film is sensitive to both. Warming a film shakes guests off, as lesson 9.2 proved with ΔG. If you turned two dials at once, the curve would tangle both effects. One dial at a time keeps the science clean. Fix T, sweep p, plot the result: that plotted curve is the isotherm.' },
    { kind: 'para', text: 'Every isotherm you will ever read has the same three neighbourhoods. At LOW pressure the film is thin and the sites are mostly empty. Fresh surface welcomes every arrival, and uptake climbs briskly. At MEDIUM pressure the film is working hard and the curve climbs steadily. At HIGH pressure the craft\u2019s true character shows. A weld surface runs out of sites: its curve must flatten toward a ceiling. A pure velcro stack has no ceiling, so it keeps climbing. But real surfaces always bend a little at the top. An honest rule must know where it stops working. Two famous rules describe these curves. The Freundlich rule is an empirical formula — a curve-fitter, honest over the middle range. The Langmuir rule is a principled formula built from the monolayer picture — it knows about ceilings. The next two sections walk them, one at a time, with our own worked numbers riding along.' },
    { kind: 'heading', text: 'The Freundlich Walk' },
    { kind: 'para', text: 'The first rule is the older and simpler one. FREUNDLICH — a name you can remember as friend-like — proposed in 1909 a plain power law. In modern notation the Freundlich isotherm reads $x/m = k\\,p^{1/n}$. Two dials sit in the formula. The dial k sets the OVERALL SIZE of the uptake: bigger k, bigger film, all else equal. The dial n sets the GENTLENESS: it controls how fast the uptake grows as pressure rises. The formula is written with a fractional power, one over n. The pinned census for that power: 1/n lies between 0 and 1, always. Never zero, never one, always in between. That little fraction is the whole personality of the curve. A power smaller than one means growth that slows as it climbs — brisk when the surface is empty, sluggish when it is busy.' },
    { kind: 'para', text: 'Time to ride our own worked example, the one this lesson computes everywhere. Take k = 0.5 and n = 2. Then the power 1/n is one half, so the rule becomes x/m = k·√p. The square root makes the walk painless. At p = 4 kPa: the root of 4 is 2, so x/m = 0.5 × 2 = 1.000. At p = 9 kPa: the root of 9 is 3, so x/m = 0.5 × 3 = 1.500. Stop and admire the pair. Tripling the pressure from 4 to 9 lifted the film only from 1.000 to 1.500 — a ratio of 1.5. The film grew, but far less than the pressure did. That is the fractional power doing its gentle work. You can even skip the formula and reason by ratio alone. From 4 kPa to 9 kPa the pressure multiplies by 2.25. The power ½ turns that into 1.5. So the film multiplies by 1.5. Same answer, no square roots needed.' },
    { kind: 'para', text: 'The walk\u2019s habit deserves a name: sub-linear growth. Double the pressure and the film LESS than doubles. Quadruple it and the film doubles — as 4 to 16 kPa takes x/m from 1.000 to 2.000, a ratio of exactly 2. The bigger n is, the gentler the climb. And one more honest note before we trust this rule too far. The Freundlich rule is a fit, not a theory. It has no ceiling built in, because a power law never flattens. Real surfaces DO flatten at high pressure — the sites fill, the film stops. So the Freundlich curve is trustworthy over the middle pressures and disgraceful near saturation. Keep that warning; it returns in the log trick and again in the exercises. The figure below draws our own line so you can see the sub-linear habit with your own eyes.' },
    { kind: 'figure', caption: 'the freundlich log-log line for k 0.5, n 2: straight through 1.000 at 4 kPa and 1.500 at 9 kPa, slope 0.5', svg: fphys9E(640, 400, 'The Freundlich log-log line: a straight line of slope 0.5 through intercept log k, marked at 4 kPa giving 1.000, 9 kPa giving 1.500, and a hollow marker at 16 kPa giving 2.000, with a red note that the line never levels', [
      t9e(320, 24, 'the Freundlich line: log(x/m) against log p', 14, f9E.ink, 'middle', '700'),
      a9e(80, 330, 612, 330, f9E.ink, 2),
      a9e(80, 330, 80, 60, f9E.ink, 2),
      t9e(346, 352, 'log p — pressure on the log scale →', 11.5, f9E.ink),
      t9e(74, 56, 'log(x/m) ↑', 10.5, f9E.ink, 'end'),
      l9e(80, 310, 560, 70, f9E.mid, 2.6),
      d9e(80, 310, f9E.amber, 4.5),
      t9e(94, 316, 'intercept = log k (k = 0.5, so log k ≈ −0.3)', 10.5, f9E.amber, 'start'),
      t9e(500, 96, 'slope = 1/n = 0.5', 11.5, f9E.amber, 'end', '700'),
      t9e(150, 130, 'no flat ceiling — the line never levels', 10.5, f9E.red, 'start'),
      d9e(210, 245, f9E.teal, 5),
      t9e(220, 258, '4 kPa → x/m 1.000', 10.5, f9E.ink, 'start', '700'),
      d9e(330, 185, f9E.teal, 5),
      t9e(322, 176, '9 kPa → x/m 1.500', 10.5, f9E.ink, 'end', '700'),
      c9e(420, 140, 5.5, f9E.white, f9E.orange, 2.5),
      t9e(430, 158, '16 kPa → 2.000 — your walk', 10.5, f9E.orange, 'start'),
      b9e(60, 366, 560, 28, f9E.panel, f9E.teal, 6),
      t9e(340, 384, 'a straight log-log line with slope 0.5 — the Freundlich signature for k 0.5, n 2', 11.5, f9E.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Read the line in the figure above, and notice what a strange plot it is. Both axes carry logarithms — the horizontal axis logs the pressure, the vertical logs the uptake. On log-log paper our power law straightens into one clean line. Three markers ride it. The first pinned read, 4 kPa → x/m 1.000, sits low on the line. The second, 9 kPa → 1.500, sits higher. The hollow orange marker at 16 kPa → 2.000 belongs to the exercise walk you will compute in a moment. The amber tag names the line\u2019s slope: 1/n, which for n = 2 is 0.5. The red note whispers the rule\u2019s secret weakness: nothing on this line ever levels. How do you measure that slope from data? You take logarithms by hand — which is exactly the trick of the next section.' },
    { kind: 'heading', text: 'The Log Trick' },
    { kind: 'para', text: 'Here is the oldest lab trick on the syllabus, and it is lovely. You cannot SEE a power in a scatter of data. But you can take logarithms of both sides of the Freundlich rule. Do it, and the power law turns into the equation of a straight line: $\\log(x/m) = \\log k + (1/n)\\,\\log p$. Compare it with the schoolbook line y = c + m·x. The y of our line is log(x/m). The x of our line is log p. The intercept c is log k. The slope m is the Freundlich factor 1/n itself. So a chemist plots log(x/m) against log p, lays a ruler on the points, and reads two dials straight off the graph. The slope hands over 1/n. The intercept hands over log k, and k follows. One plot, both constants, no guessing.' },
    { kind: 'para', text: 'Test the trick on our own numbers, k = 0.5 and n = 2. The slope must be 1/n = 0.5. The intercept must be log 0.5, which is about minus 0.3. Now check the two pinned reads against the line. At p = 4 kPa: log(x/m) should be log k + 0.5 × log 4. That is minus 0.3 plus 0.5 × 0.602 — which is 0. And log 1.000 is indeed 0. At p = 9 kPa: the line predicts minus 0.3 plus 0.5 × 0.954, which is 0.176. And log 1.500 is indeed 0.176. The line, the rule and the reads all sing the same note. This is why the slope is quoted as 0.5 in the pinned register: slope equals 1/n equals one half whenever n is 2.' },
    { kind: 'para', text: 'Now the honesty clause. The log trick inherits the Freundlich rule\u2019s weakness, and adds one of its own. Because a power law never flattens, the log-log line never bends either. Plot REAL data near saturation and the points fall away BELOW the straight line — the film refuses to keep climbing while the line insists. So laboratories trust the log plot only over the middle-pressure stretch, where the fit is honest. The moment a plot curls downward at high pressure, the Freundlich rule has told you everything it knows. You need a rule with a ceiling. That rule is next. It comes from counting sites instead of fitting curves, and it ends in a parking lot.' },
    { kind: 'heading', text: 'Langmuir and the Saturation Ceiling' },
    { kind: 'para', text: 'Picture an empty parking lot at dawn. Cars arrive faster and faster as morning traffic builds. At first, nearly every arriving car finds a space. But the lot has a fixed number of spaces. Once they are all taken, the lot is full, and no amount of extra traffic parks another car. That lot is the Langmuir picture of a surface. The spaces are SITES — bonding spots on the surface. The cars are gas molecules. And the lot being full is the MONOLAYER: one layer of guests occupying every site, after which uptake must stop. The weld craft thinks exactly this way, which is why Langmuir\u2019s rule and chemisorption belong together. The rule even agrees with our map: the right panel\u2019s bonded row is a full parking lot.' },
    { kind: 'para', text: 'Langmuir turned the lot into a formula, and the formula balances two traffic flows: molecules landing on free sites, and molecules leaving occupied ones. The result is the Langmuir isotherm, $x/m = Kp/(1 + Kp)$. Its dial K measures grip strength per unit pressure — a number with units of one over pressure, kPa⁻¹ in our work. The formula hides two simple behaviours. At LOW pressure, Kp is tiny next to 1. The denominator is about 1, so x/m is about K·p. Uptake is ≈ LINEAR in the pressure — the curve leaves the origin as a straight line, the nearly empty lot waving cars straight in. At HIGH pressure, Kp is huge. The denominator is about Kp, so x/m is about 1 — the uptake flattens toward the value 1 and cannot pass it. That ceiling is the full lot, the monolayer, drawn as a dashed line on every honest Langmuir plot.' },
    { kind: 'para', text: 'Ride our own worked surface now: K = 0.5 kPa⁻¹. At p = 0.1 kPa: Kp is 0.05, so x/m = 0.05 ÷ 1.05 = 0.0476. That hugs the shortcut K·p = 0.05 — the ≈ linear start. At p = 1 kPa: Kp is 0.5, so x/m = 0.5 ÷ 1.5 = 0.3333. At p = 4 kPa: Kp is 2, so x/m = 2 ÷ 3 = 0.6667. At p = 20 kPa: Kp is 10, so x/m = 10 ÷ 11 = 0.9091 — nearly touching the ceiling. Watch the census in that list. Four reads, four characters: a linear start, a working middle, a flattening top, a ceiling that is approached but never crossed. Langmuir saturates BELOW 1. That is the pinned signature of the principled rule. The figure below draws all four neighbourhoods of our own curve so you can see the lot filling.' },
    { kind: 'figure', caption: 'the langmuir curve for K 0.5 kPa⁻¹: ≈ linear start at 0.1 kPa, pinned points 0.3333, 0.6667, 0.9091, and the dashed monolayer ceiling', svg: fphys9E(640, 400, 'The Langmuir curve: uptake against pressure rising from a linear start, bending through the pinned points 0.3333 at 1 kilopascal, 0.6667 at 4 kilopascals and 0.9091 at 20 kilopascals, flattening toward the dashed monolayer ceiling of one', [
      t9e(320, 22, 'the Langmuir curve: one layer, then the ceiling', 14, f9E.ink, 'middle', '700'),
      a9e(80, 330, 612, 330, f9E.ink, 2),
      a9e(80, 330, 80, 56, f9E.ink, 2),
      t9e(74, 52, 'x/m ↑', 10.5, f9E.ink, 'end'),
      t9e(346, 352, 'pressure p (kPa) →', 11.5, f9E.ink),
      l9e(80, 80, 540, 80, f9E.teal, 1.6, '7 5'),
      t9e(636, 84, 'ceiling: x/m → 1', 10.5, f9E.tealInk, 'end'),
      t9e(320, 96, 'as p grows the curve flattens — the sites run out', 10.5, f9E.tealInk),
      l9e(80, 330, 93, 281, f9E.mid, 2.4), l9e(93, 281, 106, 248, f9E.mid, 2.4), l9e(106, 248, 132, 207, f9E.mid, 2.4), l9e(132, 207, 158, 182, f9E.mid, 2.4), l9e(158, 182, 184, 166, f9E.mid, 2.4), l9e(184, 166, 236, 146, f9E.mid, 2.4), l9e(236, 146, 288, 133, f9E.mid, 2.4), l9e(288, 133, 340, 125, f9E.mid, 2.4), l9e(340, 125, 444, 114, f9E.mid, 2.4), l9e(444, 114, 600, 106, f9E.mid, 2.4),
      a9e(150, 300, 86, 318, f9E.teal, 1.6),
      t9e(154, 296, '0.1 kPa → 0.0476 — the ≈ linear start', 10.5, f9E.tealInk, 'start'),
      c9e(106, 248, 5, f9E.orange, f9E.white, 1.5),
      t9e(120, 262, '1 kPa → 0.3333', 10.5, f9E.ink, 'start', '700'),
      c9e(184, 166, 5, f9E.orange, f9E.white, 1.5),
      t9e(192, 186, '4 kPa → 0.6667', 10.5, f9E.ink, 'start', '700'),
      c9e(600, 106, 5, f9E.orange, f9E.white, 1.5),
      t9e(592, 136, '20 kPa → 0.9091', 10.5, f9E.ink, 'end', '700'),
      t9e(80, 348, '0', 10.5, f9E.tealInk), t9e(106, 348, '1', 10.5, f9E.tealInk), t9e(184, 348, '4', 10.5, f9E.tealInk), t9e(600, 348, '20', 10.5, f9E.tealInk),
      t9e(320, 384, 'low p reads ≈ linear · high p hugs the ceiling — one curve, two readings', 11.5, f9E.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Trace the curve in the figure above from left to right, and the parking lot fills before your eyes. Near the origin, the teal leader tags the pinned low-p read: 0.1 kPa → 0.0476. It rides the ≈ linear start, where the empty lot waves every car in. The first orange point, 1 kPa → 0.3333, sits where traffic has built but spaces remain. The second, 4 kPa → 0.6667, is the lot past half full — the curve is already bending. The third, 20 kPa → 0.9091, nearly touches the dashed ceiling. That ceiling is the monolayer: x/m approaches 1 and never passes it. Compare this picture with the Freundlich line of the previous figure. One bends, one never does. That contrast is not a drawing style. It is the difference between a rule that counts sites and a rule that only fits.' },
    { kind: 'heading', text: 'Why Two Crafts, Why Two Curves' },
    { kind: 'para', text: 'Now assemble the whole census. The velcro craft — physisorption — grips by faint van der Waals tugs. It is non-specific, reversible, needs no activation, stacks layer upon layer, and its extent falls as temperature rises. Its heat band is 20–40 kJ mol⁻¹. The weld craft — chemisorption — grips by true chemical bonds. It is specific, practically irreversible, may need an activation kick, fills one layer only, and its rate rises with temperature to a maximum, then falls. Its heat band is 80–240 kJ mol⁻¹. The curves inherit their crafts. A rule built for a surface with fixed sites must bend at the top. Langmuir saturates below 1. It is the natural curve for the monolayer craft. A rule built by pure curve-fitting has no sites to count. Freundlich never levels. It serves the mid-pressure stretch of any isotherm and fails at saturation.' },
    { kind: 'para', text: 'So how does a chemist choose a curve for fresh data? Run the diagnostics you have just learned. Plot log(x/m) against log p. If the points lie on a straight line of slope between 0 and 1, the Freundlich rule is honest in that range. The slope reads 1/n directly. If the same plot curls downward at high pressure, the surface has hit its sites. Switch to Langmuir. Fit K from the low-pressure linear stretch. Check the ceiling near 1. If the low-pressure data hug a straight line through the origin, that is the Langmuir ≈ linear start — K·p with the 1 forgotten. A weld surface probed at room temperature almost always shows the Langmuir shape. A soft velcro film at low coverage often fits Freundlich beautifully. Two crafts, two curves, and now you own the sorting table.' },
    { kind: 'figure', caption: 'the enthalpy ladder: the 20–40 kJ mol⁻¹ velcro band against the 80–240 kJ mol⁻¹ weld band on one depth axis', svg: fphys9E(640, 400, 'The enthalpy ladder: a depth axis in kilojoules per mole with the physisorption band 20 to 40 darkened inside a faint bar and the chemisorption band 80 to 240 dark inside a long bar, scale ticks to 250, and a verdict on the tenfold gap', [
      t9e(320, 24, 'the enthalpy ladder: pricing the two grips', 14, f9E.ink, 'middle', '700'),
      t9e(320, 66, 'physisorption: faint tug — reversible, multilayer, no activation', 10.5, f9E.tealInk),
      t9e(92, 96, 'physisorption', 10.5, f9E.tealInk, 'end'),
      b9e(100, 78, 72, 26, f9E.faint, f9E.teal),
      b9e(136, 78, 36, 26, f9E.teal, f9E.teal),
      t9e(180, 96, '20–40', 10.5, f9E.ink, 'start', '700'),
      t9e(320, 136, 'chemisorption: true bonds — specific, monolayer, needs activation', 10.5, f9E.orange),
      t9e(92, 168, 'chemisorption', 10.5, f9E.orange, 'end'),
      b9e(100, 150, 432, 26, f9E.panel2, f9E.orange),
      b9e(244, 150, 288, 26, f9E.orange, f9E.orange),
      t9e(540, 168, '80–240', 10.5, f9E.ink, 'start', '700'),
      l9e(100, 176, 100, 182, f9E.ink, 1.4), l9e(190, 176, 190, 182, f9E.ink, 1.4), l9e(280, 176, 280, 182, f9E.ink, 1.4), l9e(370, 176, 370, 182, f9E.ink, 1.4), l9e(460, 176, 460, 182, f9E.ink, 1.4), l9e(550, 176, 550, 182, f9E.ink, 1.4),
      t9e(100, 196, '0', 10.5, f9E.ink), t9e(190, 196, '50', 10.5, f9E.ink), t9e(280, 196, '100', 10.5, f9E.ink), t9e(370, 196, '150', 10.5, f9E.ink), t9e(460, 196, '200', 10.5, f9E.ink), t9e(550, 196, '250', 10.5, f9E.ink),
      t9e(320, 220, 'grip depth — magnitude of ΔH(ads) in kJ mol⁻¹ →', 11.5, f9E.ink),
      t9e(320, 244, 'the weld craft may need an activation kick before the bond bites', 10.5, f9E.ink),
      t9e(320, 262, 'velcro: extent falls as T rises · weld: rate rises to a max, then falls', 10.5, f9E.tealInk),
      b9e(60, 280, 560, 52, f9E.panel, f9E.teal, 6),
      t9e(340, 302, 'the bands are the census: 20–40 for velcro, 80–240 for weld', 12, f9E.ink, 'middle', '700'),
      t9e(340, 320, 'a tenfold depth gap is why the two crafts price differently', 11.5, f9E.tealInk),
    ]) },
    { kind: 'para', text: 'Climb the ladder in the figure above and feel the depth gap. The top bar is the velcro band. Its dark 20–40 stretch is a short stripe near the axis — a shallow well that modest warming can empty. The lower bar is the weld band: its dark 80–240 stretch runs from three times the velcro floor to six times the velcro ceiling. Between the bars sit the craft captions — activation for one, none for the other. Below the axis sit the temperature habits: the velcro extent simply falls as T rises, while the weld rate climbs to a maximum before falling. Read the ladder as the final audit tool. When an exam hands you an enthalpy of adsorption, place it on this axis first. The band it lands in names the craft, and the craft names the curve.' },
    { kind: 'para', text: 'One last look forward, and the lesson closes its loop. Lesson 9.2\u2019s black granules in the fridge run the velcro craft — non-specific, reversible, 20–40 kJ mol⁻¹ — which is why gentle warming regenerates them. The catalyst metals of lesson 9.9 will run the weld craft. Reactants must chemisorb before they can react. That is exactly why the monolayer picture and Langmuir\u2019s sites will matter there. And the isotherm you can now read is the bridge between the two worlds. It prices the surface. It names the craft. It warns you honestly where each rule stops telling the truth. Velcro and weld. Freundlich and Langmuir. Two grips, two curves, one graph-reading skill you will use for the rest of surface chemistry.' },
    { kind: 'terms', items: [
      { term: 'x/m', def: 'the mass x of gas adsorbed per mass m of adsorbent — the load per gram, the isotherm\u2019s vertical quantity' },
      { term: 'adsorption isotherm', def: 'the curve of x/m against pressure p at one fixed temperature; each temperature owns its own curve' },
      { term: 'physisorption', def: 'adsorption by weak van der Waals forces — non-specific, reversible, multilayer, no activation, band 20–40 kJ mol⁻¹, extent falls with temperature' },
      { term: 'chemisorption', def: 'adsorption by true chemical bonds — specific, practically irreversible, monolayer, may need activation, band 80–240 kJ mol⁻¹, rate rises to a max then falls' },
      { term: 'Freundlich isotherm', def: 'the empirical power rule $x/m = k\\,p^{1/n}$ with k the capacity dial and 1/n between 0 and 1; honest mid-range, fails at saturation' },
      { term: 'Freundlich factor 1/n', def: 'the fractional power and the slope of the log-log line; for n = 2 it is 0.5, and the rule reads x/m = k·√p' },
      { term: 'log form', def: 'the straight-line rewrite $\\log(x/m) = \\log k + (1/n)\\,\\log p$ — slope gives 1/n, intercept gives log k' },
      { term: 'Langmuir isotherm', def: 'the site-counting rule $x/m = Kp/(1 + Kp)$ — ≈ linear at low p where K·p is small, saturating toward 1 at high p' },
      { term: 'monolayer ceiling', def: 'the saturation value of the Langmuir curve: one full layer of bonded guests, approached but never crossed' },
    ] },
    { kind: 'table', caption: 'the two-craft census: every cell is a pinned register value from this lesson', head: ['census line', 'physisorption — the velcro craft', 'chemisorption — the weld craft'], rows: [
      ['grip type', 'weak van der Waals forces', 'true chemical bonds'],
      ['enthalpy band ΔH(ads)', '20–40 kJ mol⁻¹', '80–240 kJ mol⁻¹'],
      ['specificity', 'non-specific — any molecule welcome', 'specific — picky about its partner'],
      ['reversibility', 'reversible — warming frees the film', 'practically irreversible'],
      ['layers built', 'multilayer stack', 'monolayer only'],
      ['activation', 'none — landing is instant', 'may need an activation kick'],
      ['temperature habit', 'extent falls as T rises', 'rate rises to a max, then falls'],
      ['natural curve', 'Freundlich fits the mid range, fails at saturation', 'Langmuir — ≈ linear start, ceiling below 1'],
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L2', questions: [
        { q: 'A charcoal sample follows the Freundlich rule with k = 0.5 and n = 2. Predict x/m at 16 kPa. Then check the answer by ratio alone, against the pinned read of 1.000 at 4 kPa.',
          solution: ['Frame the rule: $x/m = k\\,p^{1/n}$ with k = 0.5 and n = 2. The power 1/n is one half, so for this sample the rule reads x/m = k·√p — a square-root climb.', 'Now, take the square root of the pressure: √16 = 4. The walk was chosen so the root is clean.', 'So, multiply: x/m = 0.5 × 4 = 2.000. The Freundlich prediction at 16 kPa is 2.000.', 'Hence, check by ratio alone: 4 kPa to 16 kPa multiplies the pressure by 4. The power ½ turns 4 into 2. So the film doubles, 1.000 → 2.000. Two roads, one answer.', 'The census holds: 2.000 at 16 kPa, twice the 1.000 held at 4 kPa. And note the shape of the climb: no ceiling appears anywhere, because a power law never flattens. Freundlich keeps climbing at every pressure you feed it.'],
          answer: 'x/m at 16 kPa = 2.000 — twice the 1.000 held at 4 kPa, by rule and by ratio',
          figures: [{ caption: 'the 16 kPa walk: k 0.5, n 2 give x/m = k·√p, so √16 = 4 and x/m = 2.000', svg: fphys9E(640, 330, 'The 16 kilopascal walk: k 0.5 and n 2 give x/m equals k times root p, root 16 is 4, x/m equals 2.000, ratio check doubling, verdict box and no-ceiling footer', [
            t9e(320, 24, 'the 16 kPa walk — Freundlich, k 0.5 · n 2', 15, f9E.ink, 'middle', '700'),
            b9e(40, 48, 560, 56, f9E.white, f9E.sep),
            t9e(320, 70, 'the pair: k = 0.5 · n = 2 → the power ½, so x/m = k·√p', 13, f9E.ink, 'middle', '700'),
            t9e(320, 90, 'Freundlich grows x/m as p to the power 1/n — with n 2 that is √p', 11.5, f9E.tealInk),
            a9e(320, 104, 320, 116, f9E.amber, 2.2),
            b9e(40, 116, 560, 56, f9E.white, f9E.sep),
            t9e(320, 138, 'at p 16: √16 = 4 → x/m = 0.5 × 4 = 2.000', 13, f9E.ink, 'middle', '700'),
            t9e(320, 158, 'the pinned reads: 1.000 at 4 kPa and 1.500 at 9 kPa', 11.5, f9E.tealInk),
            a9e(320, 172, 320, 184, f9E.amber, 2.2),
            b9e(40, 184, 560, 56, f9E.white, f9E.sep),
            t9e(320, 206, 'ratio check: p ×4 lifts x/m ×2 — 2.000 is twice 1.000', 13, f9E.ink, 'middle', '700'),
            t9e(320, 226, 'power ½: (16 ÷ 4) to the power ½ = 2 — doubling, not quadrupling', 11.5, f9E.tealInk),
            b9e(40, 240, 560, 56, f9E.panel, f9E.teal, 6),
            t9e(320, 262, 'x/m at 16 kPa = 2.000 — Freundlich, k 0.5, n 2', 14, f9E.ink, 'middle', '700'),
            t9e(320, 282, 'the log line log(x/m) = log k + 0.5·log p predicts the same 2.000', 12, f9E.tealInk),
            t9e(320, 316, 'no saturation bend here — Freundlich keeps climbing', 12, f9E.ink),
          ]) }] },
        { q: 'Use the ratio rule alone, no square roots. The sample of Exercise 1 holds x/m = 1.000 at 4 kPa. Predict its x/m at 9 kPa. Then confirm with the full rule.',
          solution: ['Start from the pinned read: x/m = 1.000 at p = 4 kPa, on the same k = 0.5, n = 2 surface.', 'Now, scale the pressure: 9 ÷ 4 = 2.25. The power is ½, so the film scales by 2.25 to the power ½ — which is 1.5.', 'So, lift the read: 1.000 × 1.5 = 1.500. The prediction is 1.500 at 9 kPa.', 'Hence, confirm with the full rule: x/m = 0.5 × √9 = 0.5 × 3 = 1.500. The ratio road and the formula road land on the same number.', 'The ratio 1.500 ÷ 1.000 = 1.5 is the pinned census for this pressure pair: tripling-ish pressure, gentle half-again film. Sub-linear growth, exactly as the power ½ promised.'],
          answer: 'x/m at 9 kPa = 1.500 — the ratio 1.5 over the 4 kPa read, confirmed by 0.5 × √9' },
        { q: 'The log-log line of this sample passes through (log 4, log 1.000) and (log 9, log 1.500). Read the slope, name n, and predict x/m at 16 kPa from the line alone.',
          solution: ['Write the line: $\\log(x/m) = \\log k + (1/n)\\,\\log p$. Its slope is the Freundlich factor 1/n — that is the whole log trick.', 'Now, take the rise between the two points: log 1.500 − log 1.000 = 0.176 − 0 = 0.176.', 'So, take the run: log 9 − log 4 = 0.954 − 0.602 = 0.352. Slope = 0.176 ÷ 0.352 = 0.5, so 1/n = 0.5 and n = 2 — the sample\u2019s own dial, read off the graph.', 'Hence, climb to 16 kPa on the line: log(x/m) = 0 + 0.5 × 0.602 = 0.301. Undo the log: 10 to the power 0.301 is 2.000.', 'The line alone returned the same 2.000 as Exercise 1\u2019s direct walk: rule, ratio and log-log line all agree. One warning rides along — this line never bends, so near saturation the real data will fall below it.'],
          answer: 'slope 0.5 → n = 2 · log(x/m) at 16 kPa = 0.301 → x/m = 2.000 from the line' },
      ] },
      { level: 'L4', questions: [
        { q: 'A metal surface follows the Langmuir rule with K = 0.5 kPa⁻¹. Compute x/m at 1 kPa and at 4 kPa. State what the near-doubling of the read tells you about the denominator.',
          solution: ['Frame the rule: $x/m = Kp/(1 + Kp)$ with K = 0.5 kPa⁻¹ — the site-counting curve with its ceiling at 1.', 'Now, at 1 kPa: Kp = 0.5 × 1 = 0.5, so x/m = 0.5 ÷ 1.5 = 0.3333. The lot is a third full.', 'So, at 4 kPa: Kp = 0.5 × 4 = 2, so x/m = 2 ÷ 3 = 0.6667. That is almost exactly double the 1 kPa read.', 'Hence, read the trend honestly: quadrupling the pressure did not quadruple the read. The denominator 1 + Kp grows with p — from 1.5 to 3 — and that growth is the curve bending toward the monolayer ceiling.', 'Census: 0.3333 at 1 kPa and 0.6667 at 4 kPa, both pinned reads. The linear shortcut K·p is already drifting from the truth: K·p at 4 kPa would say 2, but the ceiling caps the read at 0.6667.'],
          answer: 'x/m = 0.3333 at 1 kPa · x/m = 0.6667 at 4 kPa — the denominator bending the curve toward the ceiling' },
        { q: 'The same surface (K = 0.5 kPa⁻¹) is probed at 0.1 kPa. Compute the exact read and compare it with the ≈ linear shortcut K·p. Then explain why the shortcut works here but fails at 20 kPa.',
          solution: ['Set the scene: p = 0.1 kPa is the deep low-pressure zone, where the parking lot is nearly empty.', 'Now, run the rule exactly: K·p = 0.5 × 0.1 = 0.05. So x/m = 0.05 ÷ 1.05 = 0.0476.', 'So, compare with the shortcut: the ≈ linear read says x/m ≈ K·p = 0.05. The exact 0.0476 sits a few percent below it — the shortcut is honest here because 1 + K·p ≈ 1 when K·p is small.', 'Hence, test the shortcut where it dies: at 20 kPa, K·p = 10, and the shortcut would predict a read of 10. That is nonsense past the ceiling. The exact rule gives 10 ÷ 11 = 0.9091. The shortcut only works while K·p stays small.', 'The census: 0.0476 at 0.1 kPa is the pinned ≈ linear read. The curve starts as a straight line of slope K, then bends to saturate below 1. Linear low, bending high: the Langmuir signature in one walk.'],
          answer: 'x/m at 0.1 kPa = 0.0476 · the shortcut K·p = 0.05 works low and dies high (20 kPa → 0.9091, not 10)',
          figures: [{ caption: 'the low-p read: K 0.5 at 0.1 kPa gives exactly 0.0476 against the ≈ linear shortcut 0.05', svg: fphys9E(640, 330, 'The low pressure read: K 0.5 at 0.1 kilopascal gives K p 0.05, exact read 0.05 divided by 1.05 is 0.0476, shortcut works low, at 20 kilopascals exact 0.9091 near the ceiling, verdict and footer', [
            t9e(320, 24, 'the low-p read — Langmuir, K 0.5 kPa⁻¹', 15, f9E.ink, 'middle', '700'),
            b9e(40, 48, 560, 56, f9E.white, f9E.sep),
            t9e(320, 70, 'the probe: p = 0.1 kPa → K·p = 0.5 × 0.1 = 0.05', 13, f9E.ink, 'middle', '700'),
            t9e(320, 90, 'denominator 1 + K·p = 1.05 — barely more than 1 at low p', 11.5, f9E.tealInk),
            a9e(320, 104, 320, 116, f9E.amber, 2.2),
            b9e(40, 116, 560, 56, f9E.white, f9E.sep),
            t9e(320, 138, 'exact: x/m = 0.05 ÷ 1.05 = 0.0476', 13, f9E.ink, 'middle', '700'),
            t9e(320, 158, 'shortcut: ≈ K·p = 0.05 — the pinned ≈ linear low-p read', 11.5, f9E.tealInk),
            a9e(320, 172, 320, 184, f9E.amber, 2.2),
            b9e(40, 184, 560, 56, f9E.white, f9E.sep),
            t9e(320, 206, 'contrast at 20 kPa: exact read 10 ÷ 11 = 0.9091 — near the ceiling 1', 13, f9E.ink, 'middle', '700'),
            t9e(320, 226, 'the shortcut dies at high p: K·p = 10 is not small, and 1 + K·p is not ≈ 1', 11.5, f9E.tealInk),
            b9e(40, 240, 560, 56, f9E.panel, f9E.teal, 6),
            t9e(320, 262, 'x/m at 0.1 kPa = 0.0476 — the curve starts ≈ linear', 14, f9E.ink, 'middle', '700'),
            t9e(320, 282, 'kPa⁻¹ is K\u2019s unit: grip counted per kPa of pressure', 12, f9E.tealInk),
            t9e(320, 316, 'Langmuir saturates below 1 — Freundlich never does', 12, f9E.ink),
          ]) }] },
        { q: 'At 20 kPa the Langmuir surface of Exercise 5 reads 0.9091. Explain what happens as the pressure rises further. Then explain why the Freundlich rule with k = 0.5, n = 2 would disgrace itself on the same data.',
          solution: ['Read the ceiling first: the monolayer picture allows x/m to approach 1 and never pass it. At 20 kPa the read is already 0.9091 — the lot is nine-tenths full.', 'Now, push the pressure: at p = 40 kPa, K·p = 20, and x/m = 20 ÷ 21 = 0.9524. Closer to the ceiling, still below it. At 100 kPa, K·p = 50 and the read is 50 ÷ 51 = 0.9804. The curve hugs the ceiling.', 'So, run the Freundlich rival on the same data. With k = 0.5, n = 2 it reads 0.5 × √40 = 3.162 at 40 kPa — far past the ceiling of 1. At 100 kPa it claims 5. A rule with no sites cannot know the lot is full.', 'Hence, the verdict: Langmuir saturates below 1 because the monolayer counts sites. Freundlich has no ceiling. It overshoots wildly at high pressure and is trusted only over the middle range.', 'The census closes the lesson: two crafts, two curves. The weld craft\u2019s monolayer demands the Langmuir bend. The curve-fit of Freundlich serves the mid-range and hands over when the ceiling appears.'],
          answer: 'Langmuir saturates below 1 (0.9091 at 20 kPa → 0.9524 at 40 kPa) · Freundlich overshoots (3.162 at 40 kPa) and never bends' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check Yourself', items: [
      { q: 'A film on a charcoal surface peels off completely when you warm it a little. Which craft is running, and why?',
        options: [
          'physisorption — the velcro craft: a weak, reversible van der Waals grip inside the 20–40 kJ mol⁻¹ band',
          'chemisorption — the weld craft, because only the strongest grips can ever be reversed by warming',
          'absorption, because a film that leaves must have been soaked inside the bulk all along',
          'desorption gone wrong — a film that peels off proves the surface never truly held anything',
          'a multilayer Langmuir film, since Langmuir curves always reverse when warmed',
        ],
        answer: 0,
        explain: 'Option A is the pinned census: physisorption is weak, reversible, van der Waals, band 20–40 kJ mol⁻¹ — so mild warming frees the film. Option B is backwards: the weld craft\u2019s deep 80–240 grips are practically irreversible, the opposite of peeling. Option C confuses the surface film with bulk soaking — absorption is the sponge\u2019s trick, not this film\u2019s. Option D denies the real hold physisorption provides; a reversible grip is still a grip. Option E misuses Langmuir, which is an isotherm rule, not a film type, and never promises reversal on warming.' },
      { q: 'A Freundlich plot of log(x/m) against log p is a straight line of slope 0.5. What is n?',
        options: [
          '0.25',
          '1',
          '2',
          '4',
          'n cannot be recovered from the slope at all',
        ],
        answer: 2,
        explain: 'Option C is the pinned algebra: the log trick gives slope = 1/n, so 1/n = 0.5 and n = 2. Option A squares the confusion, treating the slope as 1 over n squared. Option B reads the slope as n itself, swapping the fraction. Option D inverts the relationship, as if n = 1/slope with the roles flipped. Option E gives up too early. Recovering 1/n from the slope is precisely why the log trick exists, and it works for every Freundlich line.' },
      { q: 'For K = 0.5 kPa⁻¹ the Langmuir read at 20 kPa is 0.9091. What happens as the pressure climbs further?',
        options: [
          'x/m keeps growing without limit, following the Freundlich climb',
          'x/m falls back down toward the low-pressure value 0.0476',
          'the curve hands over to the Freundlich log-log straight line',
          'x/m flattens toward the monolayer ceiling of 1 — the sites run out',
          'the ceiling itself rises with pressure, so no flattening ever appears',
        ],
        answer: 3,
        explain: 'Option D is the pinned behaviour: Langmuir saturates below 1 as the sites fill — at 20 kPa the read 0.9091 already hugs the ceiling. Option A is Freundlich\u2019s failure mode, not Langmuir\u2019s truth. Option B invents a reversal the rule never makes; the read only approaches 1. Option C confuses two separate models that describe different regimes. Option E breaks the monolayer picture — the ceiling is the fixed count of bonding sites in one layer, so it cannot rise with pressure.' },
      { q: 'Which census line matches physisorption, the velcro craft?',
        options: [
          'chemical bonds, specific, monolayer, ΔH band 80–240 kJ mol⁻¹',
          'ΔH band 80–240 kJ mol⁻¹, needs activation, practically irreversible',
          'weak van der Waals grip, non-specific, multilayer, ΔH band 20–40 kJ mol⁻¹',
          'a weak grip that is nevertheless chemically specific to one partner',
          'ΔH band 240 kJ mol⁻¹, covalent bonding, multilayer stacking',
        ],
        answer: 2,
        explain: 'Option C is the pinned band: physisorption grips by weak van der Waals forces, is non-specific, stacks multilayers, and sits at 20–40 kJ mol⁻¹. Options A and B describe the weld craft — bonds, specificity, activation and the 80–240 band. Option D mixes the crafts: specificity belongs to chemical bonding, never to the universal faint tug. Option E doubles the band to 240, adds covalent bonding, yet keeps multilayer stacking — a chimera, since bonded monolayers cannot stack chemically.' },
      { q: 'At very low pressure, what does the Langmuir curve do?',
        options: [
          'jumps straight up to the monolayer ceiling',
          'follows the Freundlich log-log line of slope 0.5',
          'becomes exactly flat, as if the surface were saturated already',
          'switches over to chemisorption and releases no heat',
          'runs ≈ linear in p — at 0.1 kPa with K 0.5 kPa⁻¹ it reads 0.0476, close to the shortcut K·p = 0.05',
        ],
        answer: 4,
        explain: 'Option E is the pinned low-p read: when K·p is small, the denominator 1 + K·p ≈ 1, so x/m ≈ K·p. That is exactly linear — our surface reads 0.0476 against the 0.05 shortcut. Option A skips the whole empty-lot regime and lands at the ceiling. Option B borrows the Freundlich signature, a different rule\u2019s line. Option C claims saturation where nearly every site is still free. Option D invents a model switch and contradicts the exothermic census — every adsorption releases heat.' },
    ] },
  ],
}
