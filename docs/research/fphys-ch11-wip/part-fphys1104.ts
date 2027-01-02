import type { Lesson } from '../../../src/data/library/types'

// Seat 11.4 · 'The Atmospheric Preview' · helper family T (f11T / g11T / fphys11T / *11t)
// — names disjoint from every sibling seat's family (11.1 owns f11Q…/t11q…,
//   11.2 owns f11R…/t11r…, 11.3 owns f11S…/t11s…, 11.5 owns f11U…/t11u…), per
//   the chapter contract in docs/research/fphys-ch11-wip/SPEC_CORE.md.
// Import note: the three-level '../../../src' path is the one every sibling
// part compiles with and resolves to src/data/library/types.
// Every number printed below is pinned in pin_check_fphys11.py (74/74):
// O₂ photolysis threshold < 242 nm (LibreTexts Chem 315: 'shorter than about
// 240 nm'); the 242 nm photon price 494.4 kJ mol⁻¹; O₃ photolysis band
// 240-310 nm; shield band 200-310 nm, max absorption near 250 nm; 97-99% of
// the Sun's 200-315 nm UV absorbed; UV-C 100-280 / UV-B 280-315 / UV-A
// 315-400 nm; ozone-hole threshold 220 DU (NASA Ozone Watch); the 300 vs
// 600 nm ratio walk 2.0× (399.2 against 199.6 kJ mol⁻¹).

const f11T = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g11T = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys11T = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t11t = (x: number, y: number, s: string, size = 13, color = f11T.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g11T}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t11tp = (x: number, y: number, s: string, size = 13, color = f11T.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g11T}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l11t = (x1: number, y1: number, x2: number, y2: number, color = f11T.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b11t = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c11t = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a11t = (x1: number, y1: number, x2: number, y2: number, color = f11T.ink, w = 1.8, dash = ''): string =>
  l11t(x1, y1, x2, y2, color, w, dash) + c11t(x2, y2, 3.5, color)
export const d11t = (cx: number, cy: number, fill = f11T.orange, r = 4.5): string => c11t(cx, cy, r, fill)

/* Figure 1 geometry — the Chapman cycle as a wheel: four labelled station
 * boxes at the compass points (top: O₂ + hν under 242 nm → 2 O·; right:
 * O· + O₂ + A → O₃ + A; bottom: O₃ + hν 240-310 nm → O₂ + O·; left:
 * O₃ + O· → 2 O₂), a faint circle through the middle with four teal arc
 * arrows chasing clockwise, a hub note (made as fast as spent · Chapman
 * 1930), and a verdict strip on the shield being photochemistry. */

/* Figure 2 geometry — the UV band ladder: a 100-400 nm axis at 1.8 px per
 * nm carrying three band segments (UV-C red, UV-B orange, UV-A teal), a
 * shaded shield bar from 200 to 310 nm above them with the '97-99% drunk
 * here' note, a dashed marker at the 250 nm maximum, and an amber verdict
 * strip on what reaches the ground. */

/* Figure 3 geometry — the bond-survival bars: three photon prices on one
 * 0-600 kJ mol⁻¹ scale (494.4 at the 242 nm gate in teal, 399.2 at 300 nm
 * in amber, 199.6 at 600 nm in orange), a dashed red line at the ~498
 * kJ mol⁻¹ O=O bond the gate coin lands level with, and a red verdict strip
 * naming the gate a price gate. */

/* Figure 4 geometry — the ground's UV budget in three lanes: UV-C stopped
 * whole by the ozone wall, UV-B stopped to a thin leak, UV-A arriving whole
 * past a shield that barely touches it, over an amber budget strip. */

/* Solution figure S1 geometry — the sun-shield ratio ledger: three stacked
 * boxes (300 nm → 399.2 kJ mol⁻¹; 600 nm → 199.6; ratio 2.0×) feeding a
 * teal verdict on halving the wavelength. */

/* Solution figure S2 geometry — the shield bar measured: the full 100-400
 * nm UV row split into its three bands, the 200-310 nm shield strip riding
 * above it, ruler ticks below, and a bracket reading the window as 110 nm
 * of the 300 nm row. */

export const lessonFphys1104: Lesson = {
  id: 'pchem-atmospheric-preview',
  number: '11.4',
  title: 'The Atmospheric Preview',
  concepts: [
    'the ozone shield: the layer of O₃ that drinks 97-99% of the Sun\u2019s 200-315 nm ultraviolet, absorbing hardest near 250 nm inside its 200-310 nm shield band',
    'the oxygen gate: only photons under 242 nm — priced at 494.4 kJ mol⁻¹ per mole — can split the O=O bond worth about 498 kJ mol⁻¹; at longer wavelengths the bond survives',
    'the Chapman cycle (Sydney Chapman, 1930): four steps — O₂ + hν → 2 O·; O· + O₂ + A → O₃ + A; O₃ + hν → O₂ + O·; O₃ + O· → 2 O₂ — a circle that builds and spends the shield forever',
    'the third body A: any molecule standing nearby that carries away the heat released when ozone forms, letting step 2 close its books',
    'the ultraviolet census: UV-C 100-280 nm (all blocked), UV-B 280-315 nm (mostly blocked), UV-A 315-400 nm (reaches the ground)',
    'the Dobson watch: the ozone-hole threshold reads 220 Dobson Units on NASA\u2019s Ozone Watch, and the sun-shield ratio prices a 300 nm photon at 2.0× a 600 nm photon',
    'the preview frame: photochemistry builds the shield — this lesson opens the door, and the environmental-chemistry book owns the full atmosphere register later',
  ],
  objectives: [
    'State the oxygen photolysis gate — light under 242 nm — and price the gate photon at 494.4 kJ mol⁻¹ per mole against the O=O bond\u2019s roughly 498 kJ mol⁻¹.',
    'Recite the four Chapman steps in order, name the third body A, and say which steps build ozone and which steps spend it.',
    'Read the ultraviolet census — UV-C 100-280 nm, UV-B 280-315 nm, UV-A 315-400 nm — and place each band against the shield band of 200-310 nm.',
    'Run the sun-shield ratio walk: 399.2 kJ mol⁻¹ at 300 nm against 199.6 kJ mol⁻¹ at 600 nm, landing the 2.0× verdict.',
    'Quote the ozone-hole threshold — 220 Dobson Units, NASA Ozone Watch — and frame this lesson honestly as a preview of the environmental-chemistry register.',
  ],
  prerequisites: ['pchem-jablonski-read'],
  sources: ['wiki-ozone-oxygen-cycle', 'libretexts-chem315-ozone', 'nasa-ozonewatch-hole'],
  blocks: [
    { kind: 'para', text: 'Go outside on a clear day and look up. The sky looks calm. It is not. A storm of light is falling on you right now, and part of that storm is ultraviolet — the rich, burning family of light you priced in chapter 10. Ultraviolet photons carry bond-breaking money. So why are you still standing there? Something above your head is drinking the worst of it before it touches you. That something is not a wall. It is not a force field. It is a molecule. The molecule is called ozone, and this lesson is its story. Better still: the shield over your head is built by the very light it stops. Sunlight makes the sunscreen. By the end of this lesson you will know how that impossible loop works, step by step, and you will hold every number on its ledger.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-11-4-sky.webp', alt: 'a vast clear sky above a snow-capped mountain range, the deep zenith fading to pale turquoise at the horizon with thin cirrus wisps drifting high', caption: 'the sky as a working instrument — the sunlight falling through it is busy building the shield that drinks the harshest of it.' },
    { kind: 'para', text: 'The photograph shows the shield doing its quiet work. The sky in it looks peaceful from the ground, but the camera is really photographing a filter. Above that snow line sits a layer of air that takes out photons fast enough to unfasten the molecules of your skin. Nothing in the picture announces the drama. That is how a good shield behaves. You only notice it when it fails — and the failure has a name and a number, which we will meet before the end.' },
    { kind: 'para', text: 'One honest word about the shape of this lesson before we start. This is a preview. The atmospheric chemists keep the full register — winds, seasons, the chemistry of an entire ocean of air — and the environmental-chemistry book in this library owns that register. What belongs to physical chemistry is the photochemistry: which photon splits which bond, at what price, and with what bookkeeping. That is the part you already own the tools for. You priced photons in chapter 10. You learned what absorption means in this chapter\u2019s first seat. Now we spend those coins in the sky, and the sky turns out to be the largest photochemistry laboratory on Earth.' },
    { kind: 'heading', text: 'A Sunscreen Made of Sunlight' },
    { kind: 'para', text: 'Think of the beach first. You smear on sunscreen, and the cream absorbs the burning light before your skin does. The planet wears sunscreen too. Ours is not a lotion. Ours is a gas. High above your head floats ozone — oxygen\u2019s restless cousin, three oxygen atoms holding hands instead of the usual two, written O₃. Do not confuse it with the oxygen you breathe, which is the two-atom pair, written O₂. Same element, different handshake, and the handshake changes everything. The pair is shy about light. The triplet is a greedy drinker, and its greed is what keeps you alive.' },
    { kind: 'para', text: 'Here is the register\u2019s headline. The ozone layer absorbs 97-99% of the Sun\u2019s 200-315 nm ultraviolet — nearly all of the harshest light that reaches the top of the sky. It drinks hardest near 250 nm, and its drinking window runs from 200 to 310 nm. Sit with that number a moment. Out of every hundred burning photons that arrive in that band, only one to three slip through. The other ninety-seven or so die in a molecule. A gas thinner than a city commute does that, all day, every day, for free. The next question is the interesting one: how does a gas drink light? And the answer is the word this whole chapter has been building toward.' },
    { kind: 'para', text: 'The word is photolysis — the splitting of a molecule by absorbed light. You met absorption in the Jablonski lesson: a photon arrives, a molecule takes its energy, and the molecule jumps to an excited state. Usually the molecule then relaxes, glows, or shivers the energy away as heat. But when the absorbed coin is rich enough, something bolder happens. The molecule does not relax at all. It comes apart. The bond between two atoms cannot hold the deposited energy, and the pieces fly free. That is photolysis, and it is the working stroke of every step in the shield\u2019s engine. A photon is spent. A bond is unfastened. Two fragments drift apart, carrying the photon\u2019s money between them.' },
    { kind: 'para', text: 'Now for the beautiful part — the loop that gives this lesson its title. The shield is made by sunlight itself. The same ultraviolet that ozone drinks is the light that builds ozone in the first place. Split an oxygen pair with a harsh photon, and the loose fragments latch onto other pairs to make ozone. The ozone then drinks the softer ultraviolet and splits again, and the pieces tidy themselves back into ordinary oxygen. Sunlight runs the whole circle. No plug, no pump, no factory — just light, air, and the price list you already learned to read. To see the loop clearly you need it drawn, and the drawing has a name and a date.' },
    { kind: 'callout', tone: 'definition', title: 'The ozone shield, defined', text: 'The OZONE LAYER is the band of the stratosphere where ozone, O₃, absorbs the Sun\u2019s harshest ultraviolet; it takes in 97-99% of the 200-315 nm light that reaches it, with maximum absorption near 250 nm inside a shield band running from 200 to 310 nm. In five-year-old words: the sky wears sunscreen. The sunscreen is a gas with three holding hands instead of two, and it gulps down the burning light so your skin does not have to. It gulps almost all of it — leave a hundred burning light-packets at the top of the sky, and only one to three get through. The rest are spent tearing that gas apart, which sounds violent, and is — but the gas puts itself back together, so the gulping never runs out.' },
    { kind: 'heading', text: 'The Chapman Circle: Four Steps That Never Stop' },
    { kind: 'para', text: 'In 1930 a scientist named Sydney Chapman wrote the loop down. His register is called the Chapman cycle, and it is not a tank — it is a fountain. Ozone is not a stored treasure that the sky guards. It is a flow, made as fast as it is spent, the way a fountain keeps its shape while its water never stops moving. Four steps, one circle, and every atom that leaves one species enters another. Learn the four steps and you can read every ozone headline ever printed, because they are all footnotes to this circle.' },
    { kind: 'para', text: 'Step one is the gate. An oxygen pair meets a photon of light under 242 nm and splits: O₂ + hν → 2 O·. The hν is the chemist\u2019s shorthand for one photon — the energy coin itself. The dot after the O marks a radical — an atom with an unpaired electron, desperate to bond with something, anything, soon. Why under 242 nm? Because that wavelength is the price gate, and we will price it honestly in a few paragraphs. For now, hold the fact: ordinary light cannot open the oxygen pair. Only the harsh short coins can.' },
    { kind: 'para', text: 'Step two is the build. A loose oxygen atom bumps into an ordinary pair and sticks: O· + O₂ + A → O₃ + A. Read that A carefully, because it is the step\u2019s quiet hero. The A stands for any third body — any molecule standing nearby, nitrogen, oxygen, anything. Its whole job is to carry away the heat. Making ozone releases energy, and a newborn ozone holding all that energy would shake itself apart in the very next instant. The third body takes the heat and walks away, slightly warmer, and the ozone survives. No helper, no shield. It is like needing a friend to hold your change while you close a deal — the deal cannot close while your hands are full.' },
    { kind: 'para', text: 'Step three is the drinking. Ozone meets light in the 240-310 nm band and splits again: O₃ + hν → O₂ + O·. This step is the shield at work. The light it drinks is exactly the light that would otherwise reach the ground and unfasten your molecules. Notice the asymmetry, because it is the whole trick: oxygen needs light under 242 nm to split, but ozone splits at softer light, from 240 up to 310 nm. The shield can drink photons that are too poor to break oxygen. That is why the shield gets built and spent at different counters of the same bank.' },
    { kind: 'para', text: 'Step four is the tidy-up. A leftover ozone molecule meets a loose oxygen atom and both become ordinary pairs: O₃ + O· → 2 O₂. Nothing is wasted and nothing accumulates. The wheel closes, and the circle begins again with the next harsh photon. Draw the four steps as stations on a wheel and the lesson\u2019s first figure appears — the circle that every later number in this seat hangs from.' },
    { kind: 'figure', caption: 'the Chapman cycle as a turning circle: four labelled stations joined by arrows — oxygen split by light under 242 nm, ozone built with a third body carrying the heat away, ozone split again by light of 240-310 nm, and the cleanup that re-makes oxygen.', svg: fphys11T(680, 520, 'The Chapman cycle drawn as a wheel of four labelled stations joined by clockwise arrows: step one splits oxygen with light under 242 nanometres, step two builds ozone while a third body carries the heat away, step three splits ozone again with light of 240 to 310 nanometres, and step four closes the loop by rebuilding ordinary oxygen — with a note that Sydney Chapman published the cycle in 1930', [
      t11t(340, 24, 'the Chapman cycle — four steps, one turning wheel', 15, f11T.ink, 'middle', '700'),
      b11t(165, 46, 350, 64, f11T.white, f11T.sep, 8),
      b11t(177, 60, 26, 26, f11T.panel, f11T.amber, 13),
      t11tp(190, 78, '1', 12.5, f11T.ink, 'middle', '700'),
      t11t(215, 72, 'O₂ + hν (under 242 nm) → 2 O·', 12.5, f11T.ink, 'start', '700'),
      t11t(215, 90, 'sunlight splits the oxygen pair', 10.5, f11T.tealInk, 'start'),
      c11t(340, 250, 100, 'none', f11T.faint, 2),
      `<path d="M 357 152 A 100 100 0 0 1 438 233" stroke="${f11T.teal}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      c11t(438, 233, 4.5, f11T.teal),
      `<path d="M 438 267 A 100 100 0 0 1 357 348" stroke="${f11T.teal}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      c11t(357, 348, 4.5, f11T.teal),
      `<path d="M 323 348 A 100 100 0 0 1 242 267" stroke="${f11T.teal}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      c11t(242, 267, 4.5, f11T.teal),
      `<path d="M 242 233 A 100 100 0 0 1 323 152" stroke="${f11T.teal}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      c11t(323, 152, 4.5, f11T.teal),
      t11t(340, 246, 'the cycle turns —', 11, f11T.ink, 'middle', '700'),
      t11t(340, 264, 'made as fast as spent', 11, f11T.tealInk, 'middle'),
      t11t(340, 284, 'Sydney Chapman · 1930', 10.5, f11T.amber, 'middle', '700'),
      b11t(452, 217, 216, 66, f11T.white, f11T.sep, 8),
      t11t(470, 239, 'step 2 — the build', 10.5, f11T.amber, 'start', '700'),
      t11t(470, 257, 'O· + O₂ + A → O₃ + A', 12.5, f11T.ink, 'start', '700'),
      t11t(470, 275, 'A carries the heat away', 10.5, f11T.tealInk, 'start'),
      b11t(12, 217, 216, 66, f11T.white, f11T.sep, 8),
      t11t(30, 239, 'step 4 — the close', 10.5, f11T.amber, 'start', '700'),
      t11t(30, 257, 'O₃ + O· → 2 O₂', 12.5, f11T.ink, 'start', '700'),
      t11t(30, 275, 'the cleanup step', 10.5, f11T.tealInk, 'start'),
      b11t(165, 380, 350, 68, f11T.white, f11T.sep, 8),
      t11t(215, 402, 'step 3 — the drinking', 10.5, f11T.amber, 'start', '700'),
      t11t(215, 422, 'O₃ + hν (240-310 nm) → O₂ + O·', 12.5, f11T.ink, 'start', '700'),
      t11t(215, 440, 'ozone drinks the ultraviolet', 10.5, f11T.tealInk, 'start'),
      b11t(40, 464, 600, 48, f11T.panel, f11T.teal, 8),
      t11t(340, 484, 'the shield is photochemistry — ozone is built by the same light it drinks', 12, f11T.ink, 'middle', '700'),
      t11t(340, 504, 'four steps trade the atoms around, and none of them is ever lost', 10.5, f11T.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the wheel clockwise from the top. Step one splits oxygen with the harshest light. Step two builds ozone, with the third body A carrying off the heat. Step three lets ozone drink the softer ultraviolet and split — this is the shield\u2019s actual working stroke. Step four tidies the pieces back into the oxygen you breathe. Then the wheel turns again. The hub note is the sentence to keep: the cycle makes ozone as fast as it spends it. Nothing is stored. Nothing runs out. The wheel turns for as long as the Sun sends light, and the atoms simply go around and around, wearing different handshakes each lap.' },
    { kind: 'callout', tone: 'definition', title: 'The Chapman cycle, defined', text: 'The CHAPMAN CYCLE, published by Sydney Chapman in 1930, is the four-step photochemical loop that continuously builds and destroys stratospheric ozone: (1) O₂ + hν (under 242 nm) → 2 O·; (2) O· + O₂ + A → O₃ + A, where A is any third body carrying away the released heat; (3) O₃ + hν (240-310 nm) → O₂ + O·; and (4) O₃ + O· → 2 O₂. In five-year-old words: the sky runs a fountain, not a water tank. The Sun\u2019s short light cuts open an oxygen pair. The loose pieces stick onto other pairs and make ozone — but a helper has to carry the extra heat away, or the brand-new ozone falls straight back apart. Then softer sunlight cuts the ozone open again, and the leftover pieces tidy themselves back into plain oxygen. Round and round, all day, every day. The fountain is the tank.' },
    { kind: 'heading', text: 'The Ultraviolet Census: Three Bands, One Shield' },
    { kind: 'para', text: 'Ultraviolet is not one thing. The register sorts it into three bands, and the sorting matters because the shield treats each band differently. UV-C runs from 100 to 280 nm — the shortest, richest, most violent coins. UV-B runs from 280 to 315 nm — still burning money, the band your skin complains about. UV-A runs from 315 to 400 nm — the gentlest of the three, the edge of the visible rainbow. Learn the three names now, because every sunburn headline, every sunscreen bottle, and every ozone story you will ever read is really a statement about which of these three bands got through.' },
    { kind: 'para', text: 'Now set the shield against the census. The ozone drinking window runs from 200 to 310 nm. Lay that window over the bands and the verdict writes itself. UV-C sits entirely inside the window — every photon of it dies in the shield, and nothing under 280 nm reaches the ground. UV-B straddles the window\u2019s edge — most of it is drunk, but the window ends at 310 nm while the band runs to 315, so a thin leak survives. UV-A sits entirely outside the window — ozone barely touches it, and it arrives at the ground almost whole. One window, three fates. The next figure draws the arrangement on one ruler so you can see the geometry instead of memorizing it.' },
    { kind: 'figure', caption: 'the ultraviolet census from 100 to 400 nm: three bands with the shield band of 200-310 nm shaded above them, where ozone drinks 97-99% of the light.', svg: fphys11T(680, 380, 'The ultraviolet census as a ladder from 100 to 400 nanometres: three band segments labelled UV-C from 100 to 280 nanometres, UV-B from 280 to 315 and UV-A from 315 to 400, a shaded shield bar from 200 to 310 nanometres above them noting that ozone drinks 97 to 99 percent of that light, a marker for maximum absorption near 250 nanometres, and a verdict strip on what reaches the ground', [
      t11t(340, 22, 'the ultraviolet census — three bands, one shield', 15, f11T.ink, 'middle', '700'),
      t11t(350, 56, 'max absorption near 250 nm', 11, f11T.amber, 'middle', '700'),
      l11t(350, 66, 350, 116, f11T.amber, 1.8, '5 4'),
      b11t(260, 120, 198, 40, f11T.panel, f11T.teal, 6),
      t11t(359, 146, 'ozone drinks 97-99% of it', 12.5, f11T.ink, 'middle', '700'),
      t11t(470, 146, 'the shield band · 200-310 nm', 11.5, f11T.tealInk, 'start', '700'),
      l11t(260, 162, 260, 186, f11T.teal, 1.2, '4 3'),
      l11t(458, 162, 458, 186, f11T.teal, 1.2, '4 3'),
      b11t(80, 190, 324, 46, f11T.red, f11T.red, 4),
      t11t(242, 210, 'UV-C', 12.5, f11T.white, 'middle', '700'),
      t11t(242, 228, '100-280 nm', 10.5, f11T.white, 'middle'),
      b11t(404, 190, 63, 46, f11T.orange, f11T.orange, 4),
      t11t(435.5, 210, 'UV-B', 10.5, f11T.white, 'middle', '700'),
      t11t(435.5, 228, '280-315', 10.5, f11T.white, 'middle'),
      b11t(467, 190, 153, 46, f11T.teal, f11T.teal, 4),
      t11t(543.5, 210, 'UV-A', 12.5, f11T.white, 'middle', '700'),
      t11t(543.5, 228, '315-400 nm', 10.5, f11T.white, 'middle'),
      l11t(80, 246, 620, 246, f11T.ink, 1.5),
      l11t(80, 246, 80, 252, f11T.ink, 1.5), l11t(260, 246, 260, 252, f11T.ink, 1.5), l11t(404, 246, 404, 252, f11T.ink, 1.5), l11t(467, 246, 467, 252, f11T.ink, 1.5), l11t(620, 246, 620, 252, f11T.ink, 1.5),
      t11t(80, 266, '100', 10.5, f11T.ink, 'middle'), t11t(260, 266, '200', 10.5, f11T.ink, 'middle'), t11t(404, 266, '280', 10.5, f11T.ink, 'middle'), t11t(467, 266, '315', 10.5, f11T.ink, 'middle'), t11t(620, 266, '400', 10.5, f11T.ink, 'middle'),
      t11t(350, 288, 'wavelength λ (nm) — the ruler the whole lesson reads', 11, f11T.ink, 'middle'),
      b11t(40, 300, 600, 64, f11T.panel, f11T.amber, 8),
      t11t(340, 322, 'the verdict: under 280 nm, nothing reaches the ground', 12.5, f11T.ink, 'middle', '700'),
      t11t(340, 344, 'UV-B leaks a little, UV-A arrives whole — the census the ground actually receives', 11, f11T.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the ladder left to right, the way light gets poorer. The red block is UV-C — every photon inside it lands in the shield\u2019s window and dies there. The orange sliver is UV-B — mostly inside the window, but its last few nanometres poke past the 310 nm edge, and that poking past is the leak your sunscreen worries about. The long teal block is UV-A — outside the window altogether, riding down to the ground nearly untouched. The shaded bar above the bands is the shield itself: 200 to 310 nm, drinking 97-99% of what enters it, with its deepest gulp near 250 nm. The dashed marker pins that maximum. Geometry, not memory: once you can see where the window sits, you can predict what lands.' },
    { kind: 'heading', text: 'Why 242 Nanometres? The Price of the Oxygen Bond' },
    { kind: 'para', text: 'Back to the gate. Step one needs light under 242 nm — that number is the oxygen photolysis threshold, the wavelength below which a photon can split the O₂ pair. LibreTexts Chem 315 rounds the same cut to a friendlier phrase: shorter than about 240 nm. Both statements point at one price. A mole of photons at 242 nm banks 494.4 kJ mol⁻¹. And the O=O bond — the handshake the photon must break — costs about 498 kJ mol⁻¹ to pull apart. Set those two numbers side by side and the gate explains itself. At 242 nm the coin lands level with the bond\u2019s price, within a hair. At any longer wavelength the coin shrinks below the price, and the bond keeps its money.' },
    { kind: 'para', text: 'This is the honesty check the whole register rests on. The gate is not a wall that light bounces off. The gate is a price that light must outbid. Photons richer than the bond\u2019s cost can buy the break. Photons poorer than it cannot, and the oxygen pair rides on unbroken no matter how long the light shines. That is why the sky\u2019s filter is selective in exactly the way it is: the harsh short coins get spent splitting oxygen, the middle coins get spent splitting ozone, and the gentle long coins pass through both without paying for anything. Three counters, one bank, and the price list decides everything.' },
    { kind: 'para', text: 'And here is the asymmetry that makes the shield clever. Ozone\u2019s own bonds are looser than oxygen\u2019s, so ozone splits at softer light — the 240-310 nm window. Do the pricing at the window\u2019s heart: a 300 nm photon banks 399.2 kJ mol⁻¹ per mole. That is far too poor for the O=O pair, but it is plenty for ozone. So the shield can be built by light at one counter and spent by light at a cheaper counter. Even the maximum-absorption photon near 250 nm — worth 478.7 kJ mol⁻¹ per mole — is still under the oxygen gate. The sky runs a business where the raw material costs more than the product can resell for, and sunlight pays both bills. The next figure draws the three prices as bars against the bond\u2019s line.' },
    { kind: 'figure', caption: 'the price gate: photon coins of 494.4 (242 nm), 399.2 (300 nm) and 199.6 kJ mol⁻¹ (600 nm) against the dashed oxygen-bond line near 498 — only the gate coin comes level with the bond.', svg: fphys11T(680, 376, 'Bond survival bars on a 0 to 600 kilojoule per mole scale: a long teal bar for the photon price at the 242 nanometre gate reading 494.4, an amber bar for the 300 nanometre photon at 399.2, a short orange bar for the 600 nanometre photon at 199.6, and a dashed red line at about 498 kilojoules per mole marking the oxygen-oxygen bond that the gate coin lands level with', [
      t11t(340, 22, 'the price gate — can the photon buy the break?', 15, f11T.ink, 'middle', '700'),
      t11t(550, 58, 'the O=O bond ≈ 498 kJ mol⁻¹', 11, f11T.red, 'end', '700'),
      l11t(557.6, 66, 557.6, 258, f11T.red, 1.8, '6 4'),
      l11t(231.8, 70, 231.8, 258, f11T.faint, 1), l11t(313.6, 70, 313.6, 258, f11T.faint, 1), l11t(395.5, 70, 395.5, 258, f11T.faint, 1), l11t(477.3, 70, 477.3, 258, f11T.faint, 1),
      l11t(150, 70, 150, 258, f11T.ink, 1.8),
      t11t(142, 107, '242 nm — the gate', 11.5, f11T.ink, 'end', '700'),
      b11t(150, 90, 404.5, 24, f11T.teal, f11T.teal, 4),
      t11tp(546, 107, '494.4 kJ mol⁻¹', 11.5, f11T.white, 'end', '700'),
      t11t(142, 167, '300 nm — UV-B coin', 11.5, f11T.ink, 'end', '700'),
      b11t(150, 150, 326.6, 24, f11T.amber, f11T.amber, 4),
      t11tp(468, 167, '399.2 kJ mol⁻¹', 11.5, f11T.white, 'end', '700'),
      t11t(142, 227, '600 nm — visible coin', 11.5, f11T.ink, 'end', '700'),
      b11t(150, 210, 163.3, 24, f11T.orange, f11T.orange, 4),
      t11tp(305, 227, '199.6 kJ mol⁻¹', 11.5, f11T.white, 'end', '700'),
      t11t(160, 132, 'the gate coin lands level with the bond — a hair under', 10.5, f11T.red, 'start', '700'),
      t11t(150, 278, '0', 10.5, f11T.ink, 'middle'), t11t(231.8, 278, '100', 10.5, f11T.ink, 'middle'), t11t(313.6, 278, '200', 10.5, f11T.ink, 'middle'), t11t(395.5, 278, '300', 10.5, f11T.ink, 'middle'), t11t(477.3, 278, '400', 10.5, f11T.ink, 'middle'), t11t(557.6, 278, '500', 10.5, f11T.ink, 'middle'), t11t(636, 278, 'kJ mol⁻¹', 10.5, f11T.ink, 'end'),
      b11t(40, 296, 600, 64, f11T.panel, f11T.red, 8),
      t11t(340, 318, 'only coins under 242 nm outbid the O=O bond — the gate is a price gate', 12.5, f11T.ink, 'middle', '700'),
      t11t(340, 340, 'at 300 nm and 600 nm the bond keeps its money — oxygen rides on unbroken', 11, f11T.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the bars as a ladder of affordability. The teal bar — the 242 nm gate coin — reaches 494.4 and stops a hair under the dashed bond line at 498. That hair is the whole threshold: light at exactly the gate is already too poor, and the real cut sits at slightly shorter wavelengths still. The amber bar, the 300 nm UV-B coin, stops at 399.2 — nearly a hundred kilojoules short, helpless against oxygen. The orange bar, the 600 nm coin, crawls to 199.6, a quarter of the way. Only the top of the ladder buys the break. And notice what the amber bar does buy: ozone, whose bonds are looser. The same chart that forbids oxygen explains the shield.' },
    { kind: 'callout', tone: 'definition', title: 'Photolysis and the oxygen gate, defined', text: 'PHOTOLYSIS is the splitting of a molecule by absorbed light: a photon is absorbed, its energy is banked in the molecule, and when that bank exceeds a bond\u2019s price the molecule comes apart. Oxygen\u2019s gate sits under 242 nm, where one mole of photons banks 494.4 kJ mol⁻¹ — level with the roughly 498 kJ mol⁻¹ price of the O=O bond — so at any longer wavelength the bond survives. In five-year-old words: light is a coin, and a bond is a piggy bank with a price tag. If your coin is big enough, you can buy the break. Oxygen\u2019s piggy bank costs almost exactly the 242 nm coin — so anything cheaper bounces off, and the piggy bank stays shut. That is why plain sunshine never rips the air apart, and why the sky\u2019s short harsh light does.' },
    { kind: 'heading', text: 'The Worked Walk: Half the Wavelength, Twice the Coin' },
    { kind: 'para', text: 'Time to run one walk on this register, the way this book always does. Two photons leave the Sun. One is ultraviolet at 300 nm. One is orange-ish visible light at 600 nm. The question is the chapter\u2019s oldest question: how do their energies compare? You already own the tool — the price law E = hc/λ — and the register has already done the arithmetic. A mole of 300 nm photons banks 399.2 kJ mol⁻¹. A mole of 600 nm photons banks 199.6 kJ mol⁻¹. Take the ratio and the walk lands on its pinned answer: 399.2 ÷ 199.6 = 2.0. The 300 nm photon carries 2.0× the energy of the 600 nm photon.' },
    { kind: 'para', text: 'Now check the answer against the law, because a walk you cannot check is a walk you cannot trust. E = hc/λ puts the wavelength in the denominator. Six hundred nanometres is exactly twice three hundred. So the 600 nm coin must be exactly half the 300 nm coin — no exceptions, anywhere on the ladder. The register\u2019s ratio, 2.0×, is the law wearing arithmetic. Say it in see-saw words: halve the wavelength and you double the coin. Say it in sky words: the Sun\u2019s short light is the rich light, and the shield must take the rich coins first, because rich coins are the ones that break bonds.' },
    { kind: 'para', text: 'One honest warning before the number goes in your notebook. The ratio compares coin prices, never coin counts. A cloudy sky sends fewer photons per second, not cheaper ones — brightness is a headcount, not a price tag, exactly as the two-laws seat taught. So when you read that a 300 nm photon outbids a 600 nm photon two to one, you are comparing single coins. The Sun may send more of one kind than the other, and the atmosphere filters both on the way down. The price is fixed by the wavelength alone. The count is weather.' },
    { kind: 'heading', text: 'The Ground\u2019s Budget, and the Hole Watch' },
    { kind: 'para', text: 'Put the whole lesson on the ground\u2019s ledger and read the budget. Under 280 nm — the whole of UV-C — the ground receives nothing at all; the shield drinks that band entire. Between 280 and 315 nm — UV-B — a thin leak gets through, and that leak is the band sunburn is made of. From 315 to 400 nm — UV-A — the light arrives nearly whole, because it sits outside ozone\u2019s drinking window. The budget writes itself: zero UV-C, a whiff of UV-B, all of UV-A. That is the sunlight you actually stand in. The next figure draws the three lanes and their verdicts so the budget is a picture, not a paragraph to memorize.' },
    { kind: 'figure', caption: 'the ground\u2019s ultraviolet budget in three lanes: UV-C stopped whole by the ozone wall, UV-B stopped to a thin leak, and UV-A arriving whole past a shield that barely touches it.', svg: fphys11T(680, 356, 'The ground ultraviolet budget in three lanes: ultraviolet C stopped whole by the ozone wall so nothing lands, ultraviolet B mostly stopped with one thin leak reaching the ground, and ultraviolet A riding past a thin shield strip to land whole — with an amber verdict strip on the final budget', [
      t11t(340, 22, 'the ground\u2019s ultraviolet budget — who gets through?', 15, f11T.ink, 'middle', '700'),
      b11t(60, 44, 180, 48, f11T.white, f11T.sep, 8),
      t11t(150, 64, 'UV-C', 12.5, f11T.ink, 'middle', '700'),
      t11t(150, 82, '100-280 nm', 10.5, f11T.tealInk, 'middle'),
      b11t(250, 44, 180, 48, f11T.white, f11T.sep, 8),
      t11t(340, 64, 'UV-B', 12.5, f11T.ink, 'middle', '700'),
      t11t(340, 82, '280-315 nm', 10.5, f11T.tealInk, 'middle'),
      b11t(440, 44, 180, 48, f11T.white, f11T.sep, 8),
      t11t(530, 64, 'UV-A', 12.5, f11T.ink, 'middle', '700'),
      t11t(530, 82, '315-400 nm', 10.5, f11T.tealInk, 'middle'),
      a11t(150, 98, 150, 114, f11T.ink, 1.8), a11t(340, 98, 340, 114, f11T.ink, 1.8), a11t(530, 98, 530, 114, f11T.ink, 1.8),
      b11t(60, 120, 180, 64, f11T.panel, f11T.teal, 8),
      t11t(150, 142, 'all of it stopped', 12, f11T.ink, 'middle', '700'),
      t11t(150, 160, 'the ozone wall', 10.5, f11T.tealInk, 'middle'),
      b11t(250, 120, 180, 64, f11T.panel, f11T.teal, 8),
      t11t(340, 142, 'mostly stopped', 12, f11T.ink, 'middle', '700'),
      t11t(340, 160, '97-99% drunk here', 10.5, f11T.tealInk, 'middle'),
      b11t(440, 120, 180, 64, f11T.panel, f11T.sep, 8),
      t11t(530, 142, 'no shield here', 12, f11T.ink, 'middle', '700'),
      t11t(530, 160, 'ozone lets it pass', 10.5, f11T.tealInk, 'middle'),
      a11t(150, 188, 150, 204, f11T.ink, 1.8), a11t(340, 188, 340, 204, f11T.ink, 1.8), a11t(530, 188, 530, 204, f11T.ink, 1.8),
      b11t(60, 212, 180, 56, f11T.panel2, f11T.orange, 8),
      t11t(150, 234, 'nothing lands', 12, f11T.ink, 'middle', '700'),
      t11t(150, 252, 'the ground never sees it', 10.5, f11T.tealInk, 'middle'),
      b11t(250, 212, 180, 56, f11T.panel2, f11T.orange, 8),
      t11t(340, 234, 'a thin leak', 12, f11T.ink, 'middle', '700'),
      t11t(340, 252, 'sunburn\u2019s share', 10.5, f11T.tealInk, 'middle'),
      b11t(440, 212, 180, 56, f11T.panel2, f11T.teal, 8),
      t11t(530, 234, 'all of it arrives', 12, f11T.ink, 'middle', '700'),
      t11t(530, 252, 'the skin still feels it', 10.5, f11T.tealInk, 'middle'),
      b11t(40, 282, 600, 58, f11T.panel, f11T.amber, 8),
      t11t(340, 304, 'the budget: zero UV-C, a whiff of UV-B, all of UV-A', 12.5, f11T.ink, 'middle', '700'),
      t11t(340, 324, 'the shield is a molecule, not a wall — and the leak is what sunscreen answers', 11, f11T.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the three lanes top to bottom. The left lane is a wall: every UV-C photon that enters the ozone strip dies there, and the verdict box below stays empty of arrivals. The middle lane is a sieve: the strip drinks 97-99% of what enters, but the band\u2019s edge pokes past the window and a thin leak survives — the sunburn lane, the reason sunscreen exists. The right lane is an open door: ozone barely notices UV-A, and the whole band lands on your skin. Notice that the lanes are not equally dangerous — they are equally truthful. The budget is what it is, and knowing which lane a photon travels in is most of the battle.' },
    { kind: 'para', text: 'Now the watch. NASA\u2019s Ozone Watch keeps a running measurement of the shield\u2019s thickness, and the unit it books in is the Dobson unit — the bookkeeping of the ozone column, counting how much ozone stands in the slice of air above a patch of ground. The register draws one famous line on every map: the ozone-hole threshold sits at 220 Dobson Units. A column reading below that line is counted as hole conditions — the shield over that patch has thinned until the 97-99% promise can no longer be honestly kept. Below a thin column, the UV-B leak widens, and the ground beneath takes more of the burning band than it should.' },
    { kind: 'para', text: 'And the hole, when it forms, is a photochemistry story too — never a weather story. The shield is built and spent by the Chapman steps, so a hole means the spending outran the building: ozone destroyed faster than step two can resupply it. That imbalance has its own chemistry, with catalysts and cold clouds and a polar winter of its own, and every bit of that register belongs to the environmental-chemistry book in this library. This seat hands you the key and points at the door. The full atmosphere ledger — the winds, the seasons, the treaties, the recovery — waits on the sibling shelf, and you now arrive there already speaking the language.' },
    { kind: 'para', text: 'Close the ledger the way this book always closes one, by reciting it. The oxygen gate: light under 242 nm, priced at 494.4 kJ mol⁻¹ per mole, level with the O=O bond\u2019s roughly 498. The circle: four Chapman steps, building and spending ozone forever, with the third body A carrying away the heat. The census: UV-C all blocked, UV-B mostly blocked, UV-A through. The shield band: 200 to 310 nm, drinking 97-99% of the Sun\u2019s 200-315 nm light, hardest near 250 nm. The watch: 220 Dobson Units, the hole\u2019s threshold. And the ratio to carry out the door: a 300 nm photon carries 2.0× the energy of a 600 nm photon, because halving the wavelength always doubles the coin. You came in asking why you can stand in the sun. You leave with the answer priced.' },
    { kind: 'terms', items: [
      { term: 'photolysis', def: 'the splitting of a molecule by absorbed light; for oxygen the threshold sits under 242 nm, where a mole of photons banks 494.4 kJ mol⁻¹ — level with the ~498 kJ mol⁻¹ O=O bond.' },
      { term: 'ozone layer (the shield)', def: 'the stratospheric band of O₃ that drinks 97-99% of the Sun\u2019s 200-315 nm ultraviolet, absorbing hardest near 250 nm across the 200-310 nm shield band.' },
      { term: 'shield band', def: 'ozone\u2019s drinking window, 200-310 nm wide; its photolysis band — where the drinking actually splits molecules — runs 240-310 nm.' },
      { term: 'Chapman cycle', def: 'Sydney Chapman\u2019s 1930 four-step loop: O₂ + hν (under 242 nm) → 2 O·; O· + O₂ + A → O₃ + A; O₃ + hν (240-310 nm) → O₂ + O·; O₃ + O· → 2 O₂ — building and spending the shield forever.' },
      { term: 'third body (A)', def: 'any molecule standing nearby that carries away the heat released when ozone forms; without A the newborn ozone would shake itself apart before the shield could use it.' },
      { term: 'ultraviolet census', def: 'the three-band register of ultraviolet light: UV-C 100-280 nm (all blocked by ozone), UV-B 280-315 nm (mostly blocked), UV-A 315-400 nm (reaches the ground).' },
      { term: 'Dobson unit (DU)', def: 'the column bookkeeping unit for overhead ozone — how much ozone stands in the air above a patch of sky; NASA\u2019s Ozone Watch draws the ozone-hole threshold at 220 DU.' },
      { term: 'sun-shield ratio', def: 'the pinned energy walk of this seat: a 300 nm photon banks 399.2 kJ mol⁻¹ per mole and a 600 nm photon 199.6, so the shorter coin carries 2.0× the energy.' },
    ] },
    { kind: 'table', caption: 'the ultraviolet census — what the shield drinks and what the ground receives (NASA and Wikipedia ozone-layer registers)', head: ['band', 'wavelength home', 'the shield\u2019s verdict', 'the ground\u2019s share'], rows: [
      ['UV-C', '100-280 nm', 'blocked entirely — the deepest cut of the 200-310 nm shield band', 'nothing at all'],
      ['UV-B', '280-315 nm', 'mostly blocked — the 97-99% band\u2019s burning edge ends at 310 nm', 'a thin leak — the sunburn band'],
      ['UV-A', '315-400 nm', 'barely touched — outside ozone\u2019s 240-310 nm drinking window', 'nearly all of it'],
    ] },
    { kind: 'table', caption: 'the Chapman ledger — four steps, two light counters, one third body', head: ['step', 'the reaction', 'its job in the cycle', 'the photon price'], rows: [
      ['step 1', 'O₂ + hν (under 242 nm) → 2 O·', 'splits the oxygen pair — the gate that feeds the wheel', '494.4 kJ mol⁻¹ at the 242 nm cut'],
      ['step 2', 'O· + O₂ + A → O₃ + A', 'builds ozone; A carries the released heat away', 'no photon spent — heat goes to A'],
      ['step 3', 'O₃ + hν (240-310 nm) → O₂ + O·', 'ozone drinks the ultraviolet — the shield\u2019s working stroke', '399.2 kJ mol⁻¹ at 300 nm inside the window'],
      ['step 4', 'O₃ + O· → 2 O₂', 'tidies the leftovers back into breathable oxygen', 'no photon spent — a dark step'],
    ] },
    { kind: 'exercises', title: 'Work the shield', sets: [
      { level: 'L2', questions: [
        { q: 'A photon arrives at exactly 242 nm, the oxygen gate. Price a mole of such photons — start from hc = 1.986 × 10⁻²⁵ J m and the Avogadro crowd — and set the answer against the O=O bond\u2019s roughly 498 kJ mol⁻¹. Then say what happens to an oxygen molecule that meets a 300 nm photon instead, priced at 399.2 kJ mol⁻¹.',
          solution: 'Sol. Write the price law in its per-mole clothes: one photon banks E = hc/λ, and a whole mole banks that times the Avogadro crowd, 6.022 × 10²³ per mole, divided by one thousand for kilojoules. Now, feed the gate: 1.986 × 10⁻²⁵ J m ÷ 242 × 10⁻⁹ m, all times 6.022 × 10²³ ÷ 1000, lands at 494.4 kJ mol⁻¹ — the register\u2019s gate price. So, set it against the bond: the O=O pair costs about 498 kJ mol⁻¹ to pull apart, and 494.4 sits at that mark within a hair — the gate is where the photon\u2019s coin meets the bond\u2019s price, and the real cut sits a touch shorter still. So, test the longer light: a 300 nm photon banks 399.2 kJ mol⁻¹, nearly a hundred kilojoules short, so the oxygen pair keeps its bond and the light passes on. Hence, the 242 nm gate prices at 494.4 kJ mol⁻¹ per mole — level with the ~498 kJ mol⁻¹ O=O bond — while the 300 nm coin at 399.2 leaves oxygen unbroken.',
          answer: '494.4 kJ mol⁻¹ at the 242 nm gate — level with the ~498 kJ mol⁻¹ O=O bond; the 300 nm coin (399.2 kJ mol⁻¹) cannot split oxygen' },
        { q: 'Two photons leave the Sun: one at 300 nm, one at 600 nm. Price a mole of each from the register, take the ratio, and explain in words a five-year-old would accept why halving the wavelength must double the coin.',
          solution: 'Sol. Start from the register\u2019s pinned prices: a mole of 300 nm photons banks 399.2 kJ mol⁻¹ and a mole of 600 nm photons banks 199.6 kJ mol⁻¹. Now, take the ratio: 399.2 ÷ 199.6 = 2.0 — the sun-shield ratio this seat pins. So, check it against the price law: E = hc/λ puts the wavelength in the denominator, and 600 nm is exactly twice 300 nm, so its coin must be exactly half — the arithmetic and the law agree to the digit. So, say it small: the 600 nm light wiggles half as fast, so each of its packets carries half the money; slow wiggle means small coin, and the packets never come in fractions. Hence, the 300 nm photon carries 2.0× the energy of the 600 nm photon — 399.2 against 199.6 kJ mol⁻¹ per mole — because the price always rides inverse to the wavelength.',
          answer: 'the ratio is 2.0× — 399.2 kJ mol⁻¹ at 300 nm against 199.6 kJ mol⁻¹ at 600 nm; halve the wavelength, double the coin',
          figures: [{ caption: 'the sun-shield ratio ledger: 399.2 kJ mol⁻¹ at 300 nm against 199.6 kJ mol⁻¹ at 600 nm, landing the pinned 2.0× verdict.', svg: fphys11T(640, 324, 'The 300 versus 600 nanometre energy ledger: a box pricing the 300 nanometre coin at 399.2 kilojoules per mole, a box pricing the 600 nanometre coin at 199.6, a ratio box reading 399.2 divided by 199.6 equals 2.0 times, and a teal verdict that halving the wavelength doubles the coin', [
            t11t(320, 24, 'the sun-shield ratio — 300 nm against 600 nm', 14.5, f11T.ink, 'middle', '700'),
            b11t(40, 44, 560, 56, f11T.white, f11T.sep, 6),
            t11t(320, 64, 'photon one: 300 nm → 399.2 kJ mol⁻¹ per mole', 12.5, f11T.ink, 'middle', '700'),
            t11t(320, 84, 'the UV-B coin — the band ozone drinks', 11, f11T.tealInk, 'middle'),
            a11t(320, 104, 320, 114, f11T.ink, 2),
            b11t(40, 116, 560, 56, f11T.white, f11T.sep, 6),
            t11t(320, 136, 'photon two: 600 nm → 199.6 kJ mol⁻¹ per mole', 12.5, f11T.ink, 'middle', '700'),
            t11t(320, 156, 'twice the wavelength — half the coin', 11, f11T.tealInk, 'middle'),
            a11t(320, 176, 320, 186, f11T.ink, 2),
            b11t(40, 188, 560, 56, f11T.white, f11T.sep, 6),
            t11t(320, 208, 'ratio: 399.2 ÷ 199.6 = 2.0×', 12.5, f11T.ink, 'middle', '700'),
            t11t(320, 228, 'E = hc/λ puts λ in the denominator — the law behind the number', 11, f11T.tealInk, 'middle'),
            a11t(320, 248, 320, 258, f11T.ink, 2),
            b11t(40, 260, 560, 56, f11T.panel, f11T.teal, 6),
            t11t(320, 280, 'verdict: a 300 nm photon carries 2.0× the 600 nm coin', 12.5, f11T.ink, 'middle', '700'),
            t11t(320, 300, 'halve the wavelength, double the price — the see-saw again', 11, f11T.tealInk, 'middle'),
          ]) }] },
        { q: 'Three photons arrive at the top of the atmosphere: one at 270 nm, one at 300 nm, one at 340 nm. Seat each in its band of the ultraviolet census, and say what the ground receives of each.',
          solution: 'Sol. Read the census bands first: UV-C runs 100-280 nm, UV-B runs 280-315 nm, and UV-A runs 315-400 nm. Now, seat the 270 nm photon: it sits inside UV-C, and the shield blocks that band entire — the ground receives nothing of it. So, seat the 300 nm photon: it sits inside UV-B, the band ozone mostly blocks, so a thin leak is all that lands. So, seat the 340 nm photon: it sits inside UV-A, beyond the shield\u2019s 200-310 nm drinking window, so it arrives nearly whole. Hence, 270 nm is UV-C and fully blocked, 300 nm is UV-B and mostly blocked, and 340 nm is UV-A and reaches the ground almost untouched.',
          answer: '270 nm — UV-C, fully blocked; 300 nm — UV-B, mostly blocked with a thin leak; 340 nm — UV-A, reaches the ground nearly whole' },
      ] },
      { level: 'L5', questions: [
        { q: 'The shield band runs 200-310 nm, and the full ultraviolet row runs 100-400 nm. Measure how wide the shield\u2019s drinking window is against the whole row, and then explain why the window\u2019s placement — not just its width — is what protects the ground.',
          solution: 'Sol. Measure the window: the shield band ends at 310 nm and begins at 200 nm, so its width is 310 − 200 = 110 nm. Now, measure the street it lives on: the ultraviolet census runs from 100 to 400 nm, a 300 nm row. So, set the widths side by side: 110 nm of 300 nm is a little over a third of the street — the shield is a window, not a wall. So, read the placement: the window sits over the dangerous end, swallowing the whole of UV-C\u2019s burning back and nearly all of UV-B, which is how the layer drinks 97-99% of the Sun\u2019s 200-315 nm light while letting the gentler UV-A through untouched. Hence, the shield\u2019s drinking window is 110 nm wide inside the 300 nm ultraviolet row — placed exactly where the burning photons live, which matters more than its size.',
          answer: '110 nm wide (200-310) inside the 300 nm ultraviolet row (100-400) — about a third of the street, set over the whole of UV-C and nearly all of UV-B, which is how 97-99% of the 200-315 nm light gets drunk',
          figures: [{ caption: 'the shield\u2019s drinking window measured: 110 nm wide, from 200 to 310 nm, inside the 300 nm ultraviolet row running 100 to 400 nm.', svg: fphys11T(640, 292, 'The shield bar measured: the full ultraviolet row from 100 to 400 nanometres split into UV-C, UV-B and UV-A segments, the shield strip from 200 to 310 nanometres riding above it, ruler ticks at 100, 200, 280, 315 and 400 nanometres, a marker for maximum absorption near 250 nanometres, and a verdict that the window is 110 nanometres of the 300 nanometre row', [
            t11t(320, 22, 'the shield\u2019s drinking window — measured', 14.5, f11T.ink, 'middle', '700'),
            t11t(320, 44, 'max absorption near 250 nm', 10.5, f11T.amber, 'middle', '700'),
            l11t(320, 50, 320, 70, f11T.amber, 1.8, '5 4'),
            t11t(70, 62, 'the full UV row: 100-400 nm', 10.5, f11T.ink, 'start', '700'),
            b11t(236.7, 74, 183.3, 40, f11T.panel, f11T.teal, 4),
            t11t(328, 98, 'the shield band 200-310 nm', 11, f11T.ink, 'middle', '700'),
            b11t(70, 120, 300, 44, f11T.red, f11T.red, 4),
            b11t(370, 120, 58.3, 44, f11T.orange, f11T.orange, 4),
            b11t(428.3, 120, 141.7, 44, f11T.teal, f11T.teal, 4),
            t11t(220, 146, 'UV-C', 11.5, f11T.white, 'middle', '700'),
            t11t(399, 146, 'UV-B', 10, f11T.white, 'middle', '700'),
            t11t(499, 146, 'UV-A', 11.5, f11T.white, 'middle', '700'),
            l11t(70, 168, 70, 174, f11T.ink, 1.5), l11t(236.7, 168, 236.7, 174, f11T.ink, 1.5), l11t(370, 168, 370, 174, f11T.ink, 1.5), l11t(428.3, 168, 428.3, 174, f11T.ink, 1.5), l11t(570, 168, 570, 174, f11T.ink, 1.5),
            t11t(70, 188, '100', 10.5, f11T.ink, 'middle'), t11t(236.7, 188, '200', 10.5, f11T.ink, 'middle'), t11t(370, 188, '280', 10.5, f11T.ink, 'middle'), t11t(428.3, 188, '315', 10.5, f11T.ink, 'middle'), t11t(570, 188, '400 nm', 10.5, f11T.ink, 'middle'),
            l11t(236.7, 196, 236.7, 202, f11T.amber, 1.5), l11t(420, 196, 420, 202, f11T.amber, 1.5), a11t(236.7, 200, 420, 200, f11T.amber, 1.5),
            t11t(328, 218, '110 nm wide', 10.5, f11T.amber, 'middle', '700'),
            b11t(40, 228, 560, 52, f11T.panel, f11T.teal, 6),
            t11t(320, 248, 'the window is 110 nm of the 300 nm row — set over the burning end', 11.5, f11T.ink, 'middle', '700'),
            t11t(320, 266, '97-99% of the Sun\u2019s 200-315 nm light dies inside it', 11, f11T.tealInk, 'middle'),
          ]) }] },
        { q: 'Write the four Chapman steps in order, name the step that needs a third body, and explain why the cycle is a circle rather than a one-way street. Then say which steps build ozone and which steps spend it.',
          solution: 'Sol. Write the circle: step 1 splits oxygen, O₂ + hν under 242 nm → 2 O·; step 2 builds ozone, O· + O₂ + A → O₃ + A; step 3 splits ozone again, O₃ + hν in the 240-310 nm window → O₂ + O·; step 4 tidies up, O₃ + O· → 2 O₂. Now, name the helper: step 2 alone needs the third body A — any molecule that carries away the heat the new ozone releases, so the newborn molecule survives its own birth. So, call the builders and the spenders: steps 1 and 2 build the shield, step 3 spends ozone to drink the ultraviolet, and step 4 spends the leftovers re-making oxygen. So, answer the shape: every atom that leaves one species enters another, and the same oxygen atoms go around forever — nothing accumulates and nothing runs out. Hence, the Chapman cycle is four steps around one circle: build at 1 and 2, drink at 3, tidy at 4, with A carrying step 2\u2019s heat.',
          answer: 'O₂ + hν (under 242 nm) → 2 O·; O· + O₂ + A → O₃ + A; O₃ + hν (240-310 nm) → O₂ + O·; O₃ + O· → 2 O₂ — steps 1 and 2 build the shield, step 3 spends it drinking, step 4 tidies, and A carries away step 2\u2019s heat' },
        { q: 'NASA\u2019s Ozone Watch draws the ozone-hole threshold at 220 Dobson Units. Explain what the number is watching, what it means when a column reads below it, and why the news matters for the UV-B leak in the ground\u2019s budget.',
          solution: 'Sol. Say what the unit watches: a Dobson unit is the bookkeeping of the ozone column — it counts how much ozone stands in the slice of air above a patch of sky, so a thin column reads a small number. Now, read the threshold: NASA\u2019s Ozone Watch pins the hole line at 220 Dobson Units, and a column reading below it is counted as hole conditions — the shield over that patch has thinned until the 97-99% drinking can no longer be honestly claimed. So, follow the budget: a thinner shield drinks less of the 200-315 nm band, so the UV-B leak widens and more of the burning band reaches the ground beneath the hole. So, name the story\u2019s home: ozone is built and spent by the Chapman steps, so a hole means the spending outran the building — a photochemistry imbalance, never a change of weather. Hence, the threshold is 220 Dobson Units; below it the column counts as a hole, and the ground underneath takes a larger UV-B leak.',
          answer: '220 Dobson Units is the overhead-ozone thinness line; below it the shield\u2019s 97-99% drinking fails, the UV-B leak widens, and the hole is a photochemistry imbalance — ozone spent faster than the Chapman circle rebuilds it' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'Oxygen molecules split only under light shorter than a cut. Where does the cut sit?',
        options: ['below 242 nm — the Chapman register\u2019s threshold', 'below 310 nm — anywhere in ozone\u2019s drinking window', 'below 400 nm — the whole ultraviolet census', 'below 315 nm — the edge of the UV-A band', 'at any wavelength — oxygen splits whenever light shines on it'],
        answer: 0,
        explain: 'The engine pins the oxygen photolysis threshold at under 242 nm, so option A is the register\u2019s own gate. Option B hands oxygen the drinking window that belongs to ozone, 240-310 nm — a different molecule with a looser bond. Option C hands oxygen the entire ultraviolet census, but photons between 242 and 400 nm carry less than the 494.4 kJ mol⁻¹ the O=O bond demands. Option D quotes the UV-A boundary, which belongs to the ground\u2019s budget and not to oxygen\u2019s gate. Option E ignores the price gate completely — shine 600 nm light on oxygen for a year and every bond survives, because that coin banks only 199.6 kJ mol⁻¹.' },
      { q: 'Which band of sunlight reaches the ground almost unopposed?',
        options: ['UV-C, 100-280 nm — the harshest coins of all', 'the shield band, 200-310 nm — ozone\u2019s drinking window', 'UV-B, 280-315 nm — the sunburn band', 'none of them — ozone stops every ultraviolet photon', 'UV-A, 315-400 nm — past the shield\u2019s reach'],
        answer: 4,
        explain: 'UV-A runs 315-400 nm, entirely outside ozone\u2019s 200-310 nm drinking window, so it lands nearly whole — option E is the honest census. Option A names UV-C, the band the shield stops entirely, so nothing under 280 nm arrives. Option B names the shield band itself, where 97-99% of the light dies — the opposite of a free ride. Option C names UV-B, which is mostly blocked and arrives only as the thin leak sunscreen answers. Option D flatters the shield into a wall; the budget honestly reads zero UV-C, a whiff of UV-B, and all of UV-A.' },
      { q: 'The mole price of a photon right at the 242 nm cut reads',
        options: ['399.2 kJ mol⁻¹ — the price of a 300 nm photon', '494.4 kJ mol⁻¹ — a hair under the O=O bond it must outbid', '199.6 kJ mol⁻¹ — the price of a 600 nm photon', '220 kJ mol⁻¹ — the Dobson threshold wearing kilojoules', '498 kJ mol⁻¹ — the price of the O=O bond itself'],
        answer: 1,
        explain: 'Walk the arithmetic: 1.986 × 10⁻²⁵ J m divided by 242 × 10⁻⁹ m, times 6.022 × 10²³ and over 1000, banks 494.4 kJ mol⁻¹ — option B is the register\u2019s gate price. Option A is the 300 nm UV-B coin, which splits ozone but never oxygen. Option C is the 600 nm visible coin, a quarter of the way to the bond. Option D dresses NASA\u2019s 220 Dobson Unit hole threshold in kilojoules it never wears. Option E quotes the O=O bond\u2019s own price, about 498 — the thing the gate coin must beat, not the coin itself.' },
      { q: 'Step 2 of the Chapman cycle reads O· + O₂ + A → O₃ + A. What is A, and why must it be there?',
        options: ['A is a second photon — ozone needs two light quanta to form at all', 'A is a catalyst wall — ozone only ever forms on dust surfaces', 'A is the loose oxygen atom being split apart by the light', 'A is any third body that carries away the heat released as ozone forms', 'A is optional decoration — the step runs exactly the same without it'],
        answer: 3,
        explain: 'The register\u2019s A is any third body — any molecule standing nearby that collides with the newborn ozone and carts off the heat of formation, option D; without it the fresh ozone holds too much energy and falls straight back apart. Option A invents a two-photon mechanism the cycle never uses. Option B moves the chemistry onto dust surfaces, but step 2 runs in the open air. Option C misreads A as the photolysis product, which is the O· written on the left. Option E would leave the ozone holding its birth heat, and the shield would collapse before it could drink anything.' },
      { q: 'NASA\u2019s Ozone Watch draws the ozone-hole line at what reading?',
        options: ['98 Dobson Units — borrowed from the 97-99% absorption figure', '220 Dobson Units — the published hole threshold', '242 Dobson Units — the oxygen gate re-dressed as a column', '310 Dobson Units — the shield band\u2019s upper edge', '400 Dobson Units — the end of the ultraviolet census'],
        answer: 1,
        explain: 'The register pins the hole threshold at 220 Dobson Units, option B — the line NASA\u2019s maps are drawn around, and a column below it counts as hole conditions. Option A borrows the 97-99% absorption percentage and puts it in Dobson\u2019s clothes — a percentage is not a column thickness. Option C welds the 242 nm photolysis gate onto the wrong unit entirely; nanometres are wavelengths, not amounts of ozone. Option D quotes the shield band\u2019s upper edge, 310 nm — again a wavelength. Option E quotes the census\u2019s end, which describes light, not the air it passes through.' },
    ] },
  ],
}
