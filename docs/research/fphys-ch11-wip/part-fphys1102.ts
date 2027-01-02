import type { Lesson } from '../../../src/data/library/types'

// Seat 11.2 · 'Quantum Yield' · helper family R (f11R / g11R / fphys11R / *11r)
// — names disjoint from every sibling seat's family (11.1 owns f11Q…/t11q…,
//   11.3 owns f11S…/t11s…, 11.4 f11T…, 11.5 f11U…), per the chapter contract
//   in docs/research/fphys-ch11-wip/SPEC_CORE.md.
// Every number printed below is pinned in pin_check_fphys11.py (74/74).

const f11R = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g11R = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys11R = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t11r = (x: number, y: number, s: string, size = 13, color = f11R.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g11R}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t11rp = (x: number, y: number, s: string, size = 13, color = f11R.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g11R}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l11r = (x1: number, y1: number, x2: number, y2: number, color = f11R.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b11r = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c11r = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a11r = (x1: number, y1: number, x2: number, y2: number, color = f11R.ink, w = 1.8, dash = ''): string =>
  l11r(x1, y1, x2, y2, color, w, dash) + c11r(x2, y2, 3.5, color)
export const d11r = (cx: number, cy: number, fill = f11R.orange, r = 4.5): string => c11r(cx, cy, r, fill)

/* Figure 1 geometry — the yield ledger as a left-to-right flow: a white panel
 * of orange photon dots (photons absorbed), a middle amber panel holding three
 * choice chips (react / glow / warm, widths computed from their labels), a
 * white panel of green product dots (molecules reacted), then a teal fraction
 * strip naming Φ = molecules reacted ÷ photons absorbed and an amber verdict. */

/* Figure 2 geometry — the three registers as three columns on one log ladder:
 * faint gridlines at 10⁰, 10², 10⁴ and 10⁶ (each rung a hundredfold step), the
 * Φ = 0.4 stub (lossy) barely lifting off the floor, Φ = 1.0 topping out
 * exactly on the 10⁰ line (perfect primary), Φ = 10⁶ reaching the top rung
 * (chain register); white bold value labels ride inside the saturated bars. */

/* Figure 3 geometry — the Beer tie-in as two panels: the left panel's orange
 * beam carries 2.0 × 10¹⁶ photons s⁻¹ incident, the right panel's green beam
 * stops in a small cell that drinks half of it (1.0 × 10¹⁶ photons s⁻¹
 * absorbed at A = 0.301, T = 0.50), with an arithmetic strip and a verdict. */

/* Figure 4 geometry — the fluorescence-yield census as four horizontal bars on
 * a 0 → 1 scale with faint quarter gridlines: tryptophan 0.13 (red), quinine
 * sulfate 0.60 (amber), rhodamine 6G 0.94 (orange), fluorescein 0.95 (green);
 * owner names sit left of the axis, white value labels ride inside the bars. */

/* Solution figure S1 geometry — the walk-a ledger: two count boxes (1.0 × 10⁻⁴
 * mol reacted over 2.5 × 10⁻⁵ mol photons absorbed), a division box landing
 * on 4.0, and a teal verdict seating the score in the chain register. */

/* Solution figure S2 geometry — the H₂/Cl₂ chain fuse cartoon: one blue photon
 * lights one fuse (Cl₂ → 2 Cl·), the chain loop regrows the fuse while it makes
 * HCl, a shelf of HCl product boxes piles up, and a red verdict carries the
 * 10⁶ HCl-per-quantum register. */

export const lessonFphys1102: Lesson = {
  id: 'pchem-quantum-yield-ledger',
  number: '11.2',
  title: 'Quantum Yield',
  concepts: [
    'the quantum yield Φ = molecules reacted ÷ photons absorbed — one division grades the whole experiment',
    'the three registers: Φ below 1 leaks, Φ at 1 breaks even, Φ above 1 announces a chain',
    'walk-a: 1.0 × 10⁻⁴ mol reacted ÷ 2.5 × 10⁻⁵ mol photons absorbed → Φ = 4.0, the chain register',
    'walk-c: 0.012 mol product ÷ 0.030 mol photons absorbed → Φ = 0.4, the lossy register',
    'the chain giant: H₂ + Cl₂ → 2 HCl runs up to 10⁶ HCl molecules per blue-light quantum absorbed',
    'the Beer tie-in: A = 0.301 → T = 0.50 → of 2.0 × 10¹⁶ photons s⁻¹ incident, 1.0 × 10¹⁶ s⁻¹ absorbed',
    'the fluorescence-yield census: tryptophan 0.13, quinine sulfate 0.60, rhodamine 6G 0.94, fluorescein 0.95',
    'the photon-efficiency restate: Φf = photons emitted ÷ photons absorbed, bounded by 0 and 1',
  ],
  objectives: [
    'Define the quantum yield Φ = molecules reacted ÷ photons absorbed and compute it from two mole counts, as walk-a turns 1.0 × 10⁻⁴ ÷ 2.5 × 10⁻⁵ into 4.0.',
    'Read the three registers from a score alone — lossy below 1, perfect primary at 1.0, chain above 1 — and place walk-c’s 0.4 and walk-a’s 4.0 in their homes.',
    'Run the Beer tie-in: convert A = 0.301 into T = 0.50, then halve the incident 2.0 × 10¹⁶ photons s⁻¹ into the 1.0 × 10¹⁶ photons s⁻¹ the cell actually absorbs.',
    'Rank the fluorescence census — tryptophan 0.13, quinine sulfate 0.60, rhodamine 6G 0.94, fluorescein 0.95 — and restate Φf = photons emitted ÷ photons absorbed with its 0 → 1 bound.',
    'Explain why the hydrogen-chlorine chain’s Φ up to 10⁶ does not break the one-photon-one-molecule law, because the chain, not the photon, carries the extra work.',
  ],
  prerequisites: ['pchem-two-photo-laws'],
  sources: ['wiki-quantum-yield', 'libretexts-ia-fluor', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'para', text: 'Find a candy machine. Put in one coin. Most days you get one candy. That is a fair trade, and you can predict it. Now imagine a stranger machine. Some days it swallows your coin and hands out nothing. Some days it hands you a whole bag from one coin. You would want a score for that machine. The score is easy. Count the candies that came out. Count the coins that went in. Divide. One number now describes the machine. Photochemistry runs exactly this machine with light. The coin is a photon. The candy is a molecule that reacted. Some systems hand out one molecule per photon. Some hand out almost nothing. One famous system hands out a million. This lesson teaches you to keep that ledger. The ledger has a name — the quantum yield — and it is the most useful single number in photochemistry. By the end you will compute it twice, read it three ways, and meet four glowing molecules that wear it proudly.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-11-2-counter.webp', alt: 'a small glass cuvette of bright glowing green liquid in a metal holder, facing a round black detector window on a dark optics bench with faint green light pooling on the black table', caption: 'a glowing cuvette facing its detector — the counter that keeps the photon ledger honest, one click at a time.' },
    { kind: 'para', text: 'Look at the photograph before the vocabulary arrives. A small glass cell sits in a metal holder. It holds a liquid that glows green — brightly, eagerly, as if lit from inside. The glow is real light, made by the molecules themselves. Facing the cell stands a round black window. That window is a detector, and its whole job is counting. It counts the photons that leave the cell, one by one, and turns them into numbers. Now hold two ideas at once. Light went into that cell. Light came back out. Between those two events the molecules made a choice — react, glow, or warm. This lesson is the bookkeeping of that choice. The cell in the photograph is a fluorescence machine, and its score is one of the four you will meet in the census ahead. Every number in this lesson comes from counting light the way this bench counts it.' },
    { kind: 'heading', text: 'The Yield Idea: One Fraction Grades the Light' },
    { kind: 'para', text: 'Start with the candy machine’s question, asked in the lab’s words. A lamp pours photons onto a sample. The sample is a cell full of molecules. Two counts describe the visit. The first count is the photons the sample absorbed — the coins it actually swallowed. The second count is the molecules that reacted — the candies that dropped. Divide the second count by the first. The answer is one bare number, and that number is the score. Chemists call the score the quantum yield. The name is heavier than the idea. ‘Quantum’ just means the photon — the indivisible coin of light you priced in the last chapter. ‘Yield’ just means what came out. So the quantum yield is the yield per quantum: what one absorbed photon managed to do.' },
    { kind: 'para', text: 'Why divide at all? Why not simply count the product? Because counting alone lies. A bright lamp drives more product than a dim lamp. A long experiment drives more than a short one. A wide cell drives more than a narrow one. Raw counts measure the lamp, the clock and the glassware as much as the chemistry. The ratio removes all of that. It asks a fairer question: for each photon the sample actually absorbed, how many molecules reacted? Bright or dim, long or short, the answer stays comparable. That is why one number can grade a reaction honestly. It is also why the denominator matters so much — and the Beer tie-in later in this lesson exists to keep that denominator honest.' },
    { kind: 'para', text: 'One law from the last lesson runs underneath everything here. You met it as the Stark-Einstein law: one photon absorbed activates one molecule. That is the primary act — the first thing the light does. But the primary act is only the opening move. The activated molecule then stands at a fork with three roads. Road one: it reacts, and a product appears. Road two: it emits a photon, and a glow appears. Road three: it hands its energy to the neighbourhood as heat, and nothing visible happens at all. What the molecule does with its activation decides the size of the score. The score, in other words, is not a property of the photon. It is a report on the molecule’s choice.' },
    { kind: 'figure', caption: 'the yield ledger as a flow: photons absorbed on the left, the molecule’s three roads in the middle, molecules reacted on the right — and one fraction naming the whole visit.', svg: fphys11R(680, 390, 'The quantum yield ledger as a flow: a left panel of orange photon dots labelled photons absorbed, a middle amber panel where the activated molecule may react, glow or warm, a right panel of green dots labelled molecules reacted, and a fraction strip reading Phi equals molecules reacted divided by photons absorbed', [
      t11r(340, 26, 'the yield ledger — one fraction grades the light', 15, f11R.ink, 'middle', '700'),
      b11r(22, 56, 200, 120, f11R.white, f11R.sep, 8),
      t11r(122, 80, 'light in', 13.5, f11R.ink, 'middle', '700'),
      d11r(68, 104), d11r(94, 116), d11r(120, 100), d11r(146, 114), d11r(172, 102),
      t11r(122, 148, 'photons absorbed — the coins in', 11, f11R.tealInk),
      a11r(228, 116, 262, 116, f11R.ink, 2),
      b11r(268, 56, 152, 120, f11R.panel, f11R.amber, 8),
      t11r(344, 80, 'the molecule chooses', 12.5, f11R.ink, 'middle', '700'),
      b11r(282, 94, 124, 20, f11R.white, f11R.sep, 10),
      t11r(344, 108, 'react — make product', 10.5, f11R.ink),
      b11r(282, 120, 124, 20, f11R.white, f11R.sep, 10),
      t11r(344, 134, 'glow — emit light', 10.5, f11R.ink),
      b11r(282, 146, 124, 20, f11R.white, f11R.sep, 10),
      t11r(344, 160, 'warm — dump heat', 10.5, f11R.ink),
      a11r(428, 116, 458, 116, f11R.ink, 2),
      b11r(464, 56, 194, 120, f11R.white, f11R.sep, 8),
      t11r(561, 80, 'chemistry out', 13.5, f11R.ink, 'middle', '700'),
      d11r(506, 104, f11R.green), d11r(532, 116, f11R.green), d11r(558, 100, f11R.green), d11r(584, 114, f11R.green), d11r(610, 102, f11R.green),
      t11r(561, 148, 'molecules reacted — the work', 11, f11R.tealInk),
      b11r(30, 196, 620, 84, f11R.panel, f11R.teal, 8),
      t11r(340, 224, 'Φ = molecules reacted ÷ photons absorbed', 15, f11R.ink, 'middle', '700'),
      t11r(340, 252, 'one division — count out over count in', 11.5, f11R.tealInk),
      b11r(30, 296, 620, 72, f11R.panel2, f11R.amber, 8),
      t11r(340, 320, 'a big score means a chain carried the work', 12.5, f11R.ink, 'middle', '700'),
      t11r(340, 344, 'a small score means the energy leaked away', 11.5, f11R.tealInk),
    ]) },
    { kind: 'para', text: 'Read the figure left to right, like a receipt. On the left, the coins: photons absorbed by the cell. In the middle, the fork: the activated molecule may react, glow, or warm. On the right, the work: molecules reacted. The fraction at the bottom ties the ends together. Count out, over count in. One division, and the whole experiment is graded. Notice what the middle panel does not show. It does not show the photon deciding anything. The photon only pays. The molecule chooses. Keep that division of labour in mind, because it explains the strangest number in this lesson — a score of a million.' },
    { kind: 'para', text: 'How would you measure the two counts on a real bench? The molecules are the easy half. Weigh the product, or read its concentration on an instrument, and the mole count follows. The photons are the harder half, and that is what the black window in the photograph is for. A detector turns light into a countable signal, tick by tick. Place it after the cell and it counts survivors. Place a twin before the cell and it counts arrivals. Subtract, and the absorbed count appears. Every quantum-yield experiment ever run is some version of that subtraction, and every one of them lives or dies by how honestly the subtraction is done.' },
    { kind: 'heading', text: 'The Three Registers: Leak, Break Even, Chain' },
    { kind: 'para', text: 'Now meet the three registers. The word ‘register’ means the neighbourhood where a score lives. Scores below one live in the lossy register. Scores at exactly one live at the break-even. Scores above one live in the chain register. Three neighbourhoods, one rule for moving between them: what the excited molecule did with its activation. The registers are not grades of good and bad. They are descriptions. A leaky cell is not a failure; it is a molecule that preferred the heat road. A chain is not a miracle; it is a molecule whose products kept the reaction going. Learn the neighbourhoods, and any score tells you its story at a glance.' },
    { kind: 'para', text: 'The lossy register is the common one. A photon arrives and activates a molecule. The molecule starts down the reaction road — and then stalls. Its energy drains into the surrounding liquid as small jostles of heat. Or it spits the energy back out as a photon of its own, a glow that does no chemistry. Either way the activation is spent, and no product appears. The score sinks below one. The pinned walk-c is the honest example. A cell absorbs 0.030 mol of photons. Only 0.012 mol of product forms. The division reads Φ = 0.4. Four photons in ten achieved chemistry. Six in ten paid for nothing the chemist wanted.' },
    { kind: 'para', text: 'The break-even sits at Φ = 1.0. Every absorbed photon causes exactly one molecular event, and no activation is wasted. This is the Stark-Einstein law’s own neighbourhood: one photon, one molecule, nothing leaked and nothing chained. A score of exactly 1.0 is rare and precious. It says the apparatus is clean, the chemistry is obedient, and the counting is honest. Most real systems hover near it from one side or the other. When a textbook says a photochemical reaction obeys the Einstein law, this is the number it means. One coin in, one candy out — the machine the candy-seller promised you.' },
    { kind: 'para', text: 'The chain register is the strange one, and it is where photochemistry becomes spectacular. A photon activates one molecule. That molecule reacts — and its product is reactive too. The reactive product attacks a neighbour, makes product, and regenerates a partner that can attack again. The loop repeats. One photon lit one fuse, and the fuse kept relighting itself. The hydrogen-chlorine reaction is the giant of this register. Under blue light, H₂ + Cl₂ → 2 HCl runs up to 10⁶ HCl molecules for every quantum absorbed. One coin, a million candies. The score Φ = 10⁶ is not an error and not a trick. It is a chain announcing itself, and the arithmetic ahead will show you why nobody’s law was broken on the way.' },
    { kind: 'para', text: 'You already own a feel for the three registers, so name them in ordinary machines. A fair vending machine is the break-even: one coin, one drink, every time. A broken machine is the lossy register: coins vanish, and nothing drops. A rumour is the chain register: one whisper in one ear, and by evening the whole town knows. Notice the rumour carefully, because it is the deepest of the three. The whisperer never got louder. The listeners did all the repeating. That is exactly how the hydrogen-chlorine flask behaves. The photon whispers once, and the molecules do every bit of the shouting that follows.' },
    { kind: 'figure', caption: 'the three registers on one logarithmic ladder: Φ = 0.4 for the lossy walk, Φ = 1.0 at the break-even, Φ = 10⁶ for the hydrogen-chlorine chain — each gridline a hundredfold step.', svg: fphys11R(680, 410, 'Three registers on a logarithmic ladder: a stubby bar at Phi 0.4 for the lossy register, a bar topping out exactly on the gridline labelled 10 to the 0 at Phi 1.0 for the perfect primary register, and a tall bar reaching the gridline labelled 10 to the 6 at Phi one million for the chain register, with gridlines at 10 to the 0, 10 to the 2, 10 to the 4 and 10 to the 6', [
      t11r(340, 26, 'the three registers — one ladder, six orders', 15, f11R.ink, 'middle', '700'),
      l11r(70, 260, 640, 260, f11R.faint, 1), l11r(70, 200, 640, 200, f11R.faint, 1), l11r(70, 140, 640, 140, f11R.faint, 1), l11r(70, 80, 640, 80, f11R.faint, 1),
      t11r(62, 264, '10⁰', 11, f11R.ink, 'end'), t11r(62, 204, '10²', 11, f11R.ink, 'end'), t11r(62, 144, '10⁴', 11, f11R.ink, 'end'), t11r(62, 84, '10⁶', 11, f11R.ink, 'end'),
      l11r(70, 290, 640, 290, f11R.ink, 1.8),
      b11r(130, 271.9, 100, 18.1, f11R.red, f11R.red, 4),
      b11r(290, 260, 100, 30, f11R.amber, f11R.amber, 4),
      b11r(450, 80, 100, 210, f11R.green, f11R.green, 4),
      t11rp(180, 284, 'Φ = 0.4', 11, f11R.white, 'middle', '700'),
      t11rp(340, 279, 'Φ = 1.0', 12, f11R.white, 'middle', '700'),
      t11rp(500, 100, 'Φ = 10⁶', 13, f11R.white, 'middle', '700'),
      t11r(180, 310, 'lossy register', 12, f11R.ink, 'middle', '700'),
      t11r(340, 310, 'perfect primary', 12, f11R.ink, 'middle', '700'),
      t11r(500, 310, 'chain register', 12, f11R.ink, 'middle', '700'),
      b11r(40, 344, 600, 56, f11R.panel, f11R.red, 8),
      t11r(340, 364, 'Φ = 0.4 leaks · Φ = 1.0 breaks even · Φ = 10⁶ chains', 12.5, f11R.ink, 'middle', '700'),
      t11r(340, 386, 'each rung multiplies by one hundred — the bars climb the same log ladder', 11, f11R.tealInk),
    ]) },
    { kind: 'para', text: 'Read the ladder slowly, because your eye will complain. The three bars do not share an ordinary ruler. Each gridline multiplies by one hundred: 10⁰, then 10², then 10⁴, then 10⁶. The lossy bar barely lifts off the floor. The break-even bar tops out exactly at the 10⁰ line — which is the whole point of the number one. The chain bar rockets six orders up to the 10⁶ line. On a ruler this steep, walk-a’s Φ = 4.0 would sit just a finger’s width above the break-even. The chain giant stands a quarter of a million times taller than that. Same fraction, same ledger, wildly different chemistry — and every step of the climb is paid for by loops, not by photons.' },
    { kind: 'callout', tone: 'definition', title: 'The quantum yield, defined', text: 'The QUANTUM YIELD Φ of a photochemical reaction is the ratio of the number of molecules reacted to the number of photons absorbed: Φ = molecules reacted ÷ photons absorbed. Each photon absorbed activates one molecule in the primary act; what that molecule then does with the activation — react, emit light, or warm its surroundings — decides where Φ lands, from the lossy register below 1, through the break-even at 1.0, up to the chain register above 1. In five-year-old words: Φ is the candy machine’s score. Count the candies that dropped out. Count the coins you fed in. Divide the first count by the second. A score near one means the machine is fair. A small score means the machine ate your coins. A huge score means the machine found a clever way to make many candies from a single coin — and that clever way has a name in chemistry: a chain.' },
    { kind: 'callout', tone: 'definition', title: 'The three registers, defined', text: 'The THREE REGISTERS of the quantum yield are: the LOSSY REGISTER, Φ below 1, where excited molecules leak their activation to heat or to light that does no chemistry — walk-c’s 0.4 lives here; the PERFECT PRIMARY REGISTER, Φ equal to 1.0, where every absorbed photon causes exactly one molecular event, the break-even demanded by the Stark-Einstein law; and the CHAIN REGISTER, Φ above 1, where one absorbed photon initiates a chain whose later loops do the extra work — the hydrogen-chlorine chain reaches up to 10⁶ HCl molecules per blue-light quantum. In five-year-old words: a score under one is a machine that drops candies on the floor. A score of exactly one is a machine that trades you fairly, coin for candy. A score over one is a machine whose candy makes more candy — you feed it one coin, and its candies keep producing new candies long after your coin is gone.' },
    { kind: 'heading', text: 'The Beer Tie-In: Count Only the Photons That Stay' },
    { kind: 'para', text: 'One trap ruins more quantum-yield calculations than any other, and it hides in the denominator. The fraction’s bottom line must count photons absorbed — never photons aimed. A lamp can pour a huge flux at a cell. Most of that light may pass straight through, reflected off the glass or scattered by the solvent. Those photons activate nothing. Let them into the denominator and the score shrinks, so an honest chain looks lazy and an honest leak looks even worse. The question becomes practical fast: how do you count the photons that actually stayed inside the cell? The answer is a law you already own, dressed in one new piece of arithmetic.' },
    { kind: 'para', text: 'The law is the Beer-Lambert law from the spectroscopy chapter. Shine the beam through the cell and read the absorbance A. The absorbance converts into a transmittance T — the fraction of the beam that passes through untouched. The pinned tie-in uses friendly numbers. At A = 0.301, the transmittance is T = 0.50. Half the beam comes out the far side. The other half never leaves: the cell drank it. So the absorbed fraction is one minus the transmittance, and here that is exactly 0.50. One quick check keeps the direction honest. A zero absorbance would mean a fully transparent cell — nothing absorbed, nothing to count. A huge absorbance would mean a black cell — everything absorbed.' },
    { kind: 'para', text: 'Now put a rate on it. Suppose the lamp delivers 2.0 × 10¹⁶ photons s⁻¹ to the cell. That flux is the incident beam — everything aimed at the window. The absorbed rate is the incident rate times the absorbed fraction. The arithmetic is one line: 2.0 × 10¹⁶ × 0.50 = 1.0 × 10¹⁶ photons s⁻¹. That smaller stream is the only one allowed under the fraction bar. This is the Grotthuss-Draper toll gate from the last lesson, wearing numbers: only absorbed light brings about change, so only absorbed light earns a place in the ledger. The photons that pass through the cell are tourists. The photons the cell drinks are the ones that work.' },
    { kind: 'para', text: 'One more piece of honesty belongs here, because examinations love it. The absorbed fraction is not a fixed property of a substance. It depends on the cell, the concentration, and the wavelength. The same dye that drinks half the beam in a shallow cuvette may drink nearly all of it in a deeper one. So a quantum yield is always reported with its conditions attached. A careful chemist re-measures the absorbance in the same cell, at the same wavelength, before trusting any denominator. The pinned tie-in keeps its conditions simple on purpose: A = 0.301, T = 0.50, half the beam absorbed. Learn the arithmetic on the simple case first, then carry the caution into the lab.' },
    { kind: 'figure', caption: 'the Beer tie-in in two panels: 2.0 × 10¹⁶ photons s⁻¹ aimed at the cell, and 1.0 × 10¹⁶ photons s⁻¹ absorbed once A = 0.301 transmits half the beam.', svg: fphys11R(680, 402, 'The Beer tie-in in two panels: the left panel shows an orange incident beam of 2.0 times 10 to the 16 photons per second, the right panel shows a green beam stopping in a small cell that absorbs 1.0 times 10 to the 16 photons per second, and a strip reads absorbance 0.301 giving transmittance 0.50', [
      t11r(340, 26, 'the Beer tie-in — count only the photons that stay', 15, f11R.ink, 'middle', '700'),
      b11r(40, 56, 280, 180, f11R.white, f11R.sep, 8),
      t11r(180, 80, 'incident beam', 13.5, f11R.ink, 'middle', '700'),
      t11r(180, 106, '2.0 × 10¹⁶ photons s⁻¹', 13, f11R.orange, 'middle', '700'),
      a11r(64, 150, 296, 150, f11R.orange, 2.5),
      d11r(100, 150), d11r(140, 150), d11r(180, 150), d11r(220, 150), d11r(260, 150),
      t11r(180, 182, 'all the light that falls on the cell', 11, f11R.tealInk),
      a11r(328, 146, 352, 146, f11R.ink, 2),
      b11r(360, 56, 280, 180, f11R.white, f11R.sep, 8),
      t11r(500, 80, 'absorbed in the cell', 13.5, f11R.ink, 'middle', '700'),
      t11r(500, 106, '1.0 × 10¹⁶ photons s⁻¹', 13, f11R.green, 'middle', '700'),
      a11r(384, 150, 470, 150, f11R.green, 2.5),
      b11r(470, 126, 46, 48, f11R.panel, f11R.teal, 4),
      d11r(484, 142, f11R.green, 3.5), d11r(500, 152, f11R.green, 3.5), d11r(486, 160, f11R.green, 3.5),
      t11r(500, 196, 'half the beam stays behind', 11, f11R.tealInk),
      b11r(40, 252, 600, 60, f11R.panel, f11R.teal, 8),
      t11r(340, 276, 'A = 0.301 → T = 0.50 — the cell drinks half the beam', 12.5, f11R.ink, 'middle', '700'),
      t11r(340, 298, 'absorbed = 2.0 × 10¹⁶ × (1 − 0.50) = 1.0 × 10¹⁶ photons s⁻¹', 11.5, f11R.tealInk),
      b11r(40, 328, 600, 56, f11R.panel2, f11R.amber, 8),
      t11r(340, 350, 'only the absorbed half may sit under the yield’s fraction bar', 12.5, f11R.ink, 'middle', '700'),
      t11r(340, 372, 'photons that pass through never activate a molecule', 11, f11R.tealInk),
    ]) },
    { kind: 'para', text: 'Read the two panels as one beam with two fates. The left panel shows the incident flux — every photon the lamp sent. The right panel shows what the cell kept. The strip between them does the arithmetic in one line: absorbed equals incident times one minus the transmittance. Fix this habit now, because examinations set the trap on purpose. A problem will hand you the incident flux, the absorbance and the product count in one breath. Your first move is to convert. Your second move is to divide. Skip the conversion and every downstream number is wrong — including, in the next section, the glow. The detector in the opening photograph measures the beam after the cell, which is exactly how the absorbed count is pinned down on a real bench.' },
    { kind: 'callout', tone: 'definition', title: 'The absorbed fraction, defined', text: 'Only ABSORBED photons can drive photochemistry, so the quantum yield’s denominator must count the ABSORBED PHOTON FLUX, never the incident flux. The Beer-Lambert law supplies the conversion: the transmittance T is the fraction of the beam that passes through, and the absorbed fraction is 1 − T. At A = 0.301 the transmittance reads T = 0.50, so an incident flux of 2.0 × 10¹⁶ photons s⁻¹ leaves 1.0 × 10¹⁶ photons s⁻¹ absorbed in the cell. In five-year-old words: you cannot score the candy machine by counting every coin that was ever waved at it. Some coins bounce off the glass and never go in. Count only the coins the machine truly swallowed. The Beer-Lambert law is the trick that tells you how many bounced — half of them, when the little window reads 0.301.' },
    { kind: 'heading', text: 'The Fluorescence Census: Four Glows, Four Scores' },
    { kind: 'para', text: 'Now spend the ledger on light itself. An excited molecule has a road the candy machine never had: it can shine. It can drop back to a lower state and hand its energy out as a fresh photon. That glow is fluorescence, and it too has a yield. The definition restates the same fraction with new counts. The fluorescence quantum yield, written Φf, is the photons emitted divided by the photons absorbed. Count the light that came out. Count the light that went in. Divide. Call this the photon-efficiency restate, because that is all it is: efficiency, written as a count of photons. The same ledger that graded a reaction now grades a lamp — and the molecule under study is the lamp.' },
    { kind: 'para', text: 'The census of real dyes makes the number vivid. Four owners carry pinned scores. Tryptophan — an amino acid hiding inside every protein — reads Φf = 0.13. Quinine sulfate, the bitter glow of tonic water, reads 0.60. Rhodamine 6G, a workhorse laser dye, reads 0.94. Fluorescein, the favourite of fluorescence benches everywhere, reads 0.95. Read those as coins per hundred. Tryptophan returns thirteen coins of glow per hundred photons absorbed. Quinine returns sixty. Rhodamine returns ninety-four. Fluorescein returns ninety-five. Same fraction, four personalities, one honest league table.' },
    { kind: 'para', text: 'Why can no dye score above one? Because emission costs photons, and the only supply is absorption. A molecule cannot emit more photons than it drank — every glow photon must be paid for by one absorbed photon. So the bound is bookkeeping, not opinion: Φf runs from 0 to 1 and never beyond. The space below 1 is where the leaks live. A molecule that races to heat before it can shine loses coins. A molecule that shines promptly keeps them. Tryptophan’s 0.13 says it almost always takes the heat road. Fluorescein’s 0.95 says it almost always shines. Between them sit quinine’s steady 0.60 and rhodamine’s brilliant 0.94 — four numbers, four tempers.' },
    { kind: 'para', text: 'Quinine sulfate deserves one picture, because it is the friendliest door into the census. Pour tonic water into a glass and hold it under an ultraviolet lamp in a dark room. The drink glows a pale, ghostly tint. That glow is quinine handing absorbed photons straight back out. It is not a strong glow by the standards of the table — sixty coins in every hundred come back — but it is visible, and it made quinine the classic classroom demonstration of fluorescence. The lesson is not that quinine is special. The lesson is that a yield is a personality. Some molecules keep their coins. Some spend them on heat. Some, like quinine, hand most of them back as light for you to see.' },
    { kind: 'figure', caption: 'the fluorescence-yield census: four bars for tryptophan at 0.13, quinine sulfate at 0.60, rhodamine 6G at 0.94 and fluorescein at 0.95 — glow scored per photon absorbed.', svg: fphys11R(680, 430, 'The fluorescence yield census as four horizontal bars on a zero to one scale: tryptophan at 0.13, quinine sulfate at 0.60, rhodamine 6G at 0.94 and fluorescein at 0.95, with owner names left of the axis, quarter gridlines at 0.25, 0.50, 0.75 and 1.00, and a verdict that fluorescein returns 95 photons per hundred absorbed', [
      t11r(340, 26, 'the fluorescence census — four glows, four scores', 15, f11R.ink, 'middle', '700'),
      l11r(270, 64, 270, 300, f11R.faint, 1), l11r(390, 64, 390, 300, f11R.faint, 1), l11r(510, 64, 510, 300, f11R.faint, 1), l11r(630, 64, 630, 300, f11R.faint, 1),
      l11r(150, 64, 150, 300, f11R.ink, 1.8),
      l11r(150, 300, 630, 300, f11R.ink, 1.8),
      b11r(150, 83, 62.4, 26, f11R.red, f11R.red, 4),
      t11r(142, 100, 'tryptophan', 11.5, f11R.ink, 'end', '700'),
      t11rp(181, 100, '0.13', 12, f11R.white, 'middle', '700'),
      b11r(150, 143, 288, 26, f11R.amber, f11R.amber, 4),
      t11r(142, 160, 'quinine sulfate', 11.5, f11R.ink, 'end', '700'),
      t11rp(400, 160, '0.60', 12, f11R.white, 'middle', '700'),
      b11r(150, 203, 451.2, 26, f11R.orange, f11R.orange, 4),
      t11r(142, 220, 'rhodamine 6G', 11.5, f11R.ink, 'end', '700'),
      t11rp(560, 220, '0.94', 12, f11R.white, 'middle', '700'),
      b11r(150, 263, 456, 26, f11R.green, f11R.green, 4),
      t11r(142, 280, 'fluorescein', 11.5, f11R.ink, 'end', '700'),
      t11rp(566, 280, '0.95', 12, f11R.white, 'middle', '700'),
      t11r(150, 322, '0', 10.5, f11R.ink), t11r(270, 322, '0.25', 10.5, f11R.ink), t11r(390, 322, '0.50', 10.5, f11R.ink), t11r(510, 322, '0.75', 10.5, f11R.ink), t11r(630, 322, '1.00', 10.5, f11R.ink),
      t11r(390, 348, 'Φf = photons emitted ÷ photons absorbed — bounded by 0 and 1', 11.5, f11R.tealInk),
      b11r(40, 366, 600, 44, f11R.panel, f11R.amber, 8),
      t11r(340, 388, 'fluorescein returns 95 coins in every hundred — tryptophan only 13', 12.5, f11R.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Read the census as a league table. The shortest bar belongs to tryptophan, and it is the great leaker: almost nine coins in ten never become light. Quinine sulfate’s amber bar returns three coins in five — respectable for a molecule that also loves to dump heat. The two long bars belong to the laser dyes, and their message is simple. Rhodamine 6G converts 94 photons in every hundred into new light. Fluorescein’s green bar tops the table at 95. This is why those two names appear on every serious fluorescence bench: they waste almost nothing. The photograph at the top of this lesson shows the green end of that league — a cell pouring back nearly everything it drank, with the black window counting each returning photon.' },
    { kind: 'heading', text: 'The Pinned Walk: Two Ledgers, One Fraction' },
    { kind: 'para', text: 'Time to run the pinned walks yourself. Walk-a begins with two counts. A cell absorbs 2.5 × 10⁻⁵ mol of photons. The product that forms measures 1.0 × 10⁻⁴ mol. Set the fraction first, so the units can watch themselves: Φ = 1.0 × 10⁻⁴ ÷ 2.5 × 10⁻⁵. Now divide the powers of ten before touching the decimals. 10⁻⁴ over 10⁻⁵ leaves 10¹, so the answer must land near one times 10¹. Then divide the decimals: 1.0 over 2.5 is 0.4. Multiply the pieces: 0.4 × 10¹ = 4.0. So Φ = 4.0. The product outnumbered the photons four to one — and no photon ever made four molecules by itself. Each photon started a short chain, and the chain finished the extra work. Walk-a lives in the chain register.' },
    { kind: 'para', text: 'Walk-c reads the other way, and it is just as instructive. A different cell absorbs 0.030 mol of photons. Only 0.012 mol of product appears. The fraction is shorter this time, because the powers already match: Φ = 0.012 ÷ 0.030 = 0.4. Four molecules in ten per photon absorbed — or, said plainly, six photons in ten bought nothing. Where did their activations go? The excited molecules took the heat road or the glow road, and neither road makes product. Walk-c lives in the lossy register, and its score is a map of the leaks. Notice how honest the number is. It does not say the chemistry failed. It says the chemistry succeeded four times in ten — and it points a finger straight at the six failures.' },
    { kind: 'para', text: 'Set the two walks side by side and the lesson’s whole shape appears. Same fraction. Same units — moles over moles, so the units cancel and a bare number remains. Wildly different meanings. Walk-a’s 4.0 reports a chain. Walk-c’s 0.4 reports a leak. The break-even at 1.0 reports a perfect primary act, and the chain giant at 10⁶ reports a fuse that never stops. A single division, and each quotient lands in its own register. The detector in the photograph counts both sides of that division — the photons that arrived and the photons that left — and that is why the bench looks so serious. It is doing arithmetic that changes its meaning with every decimal place.' },
    { kind: 'para', text: 'A quick habit will save you on every yield question you ever meet. Before you divide, guess the size of the answer you expect. Product count larger than the photon count? Expect a score above one, and start hunting for a chain. Product count smaller? Expect a score below one, and start hunting for leaks. The two counts nearly equal? Expect something near the break-even. The habit takes two seconds, and it catches most arithmetic slips before they happen. It also keeps the registers in your head as neighbourhoods rather than formulas — which is exactly how working chemists hold them.' },
    { kind: 'terms', items: [
      { term: 'quantum yield (Φ)', def: 'molecules reacted ÷ photons absorbed — one division grades the whole experiment; walk-a reads 4.0 and walk-c reads 0.4.' },
      { term: 'lossy register', def: 'the neighbourhood of scores below 1, where excited molecules leak their activation to heat or to light that does no chemistry; walk-c’s Φ = 0.4 lives here.' },
      { term: 'perfect primary register', def: 'the break-even at Φ = 1.0, where every absorbed photon causes exactly one molecular event — the Stark-Einstein law’s own address.' },
      { term: 'chain register', def: 'the neighbourhood of scores above 1, where one photon lights a fuse and later loops carry the work; the hydrogen-chlorine chain reaches up to 10⁶ HCl per quantum.' },
      { term: 'primary act', def: 'the first thing light does: one photon absorbed activates one molecule. Everything after the primary act — reaction, glow, heat — is the molecule’s choice.' },
      { term: 'absorbed fraction', def: 'the share of the incident beam the cell actually drinks, equal to 1 − T; at A = 0.301 the transmittance is 0.50, so half of 2.0 × 10¹⁶ photons s⁻¹ is absorbed: 1.0 × 10¹⁶ s⁻¹.' },
      { term: 'photon flux', def: 'photons arriving per second; the Beer tie-in’s incident flux reads 2.0 × 10¹⁶ photons s⁻¹, and only the absorbed 1.0 × 10¹⁶ s⁻¹ may enter the yield’s denominator.' },
      { term: 'fluorescence quantum yield (Φf)', def: 'photons emitted ÷ photons absorbed — the photon-efficiency restate, bounded by 0 and 1; fluorescein scores 0.95 and tryptophan only 0.13.' },
      { term: 'fluorescence-yield census', def: 'the four pinned glow scores: tryptophan 0.13, quinine sulfate 0.60, rhodamine 6G 0.94, fluorescein 0.95 — coins of light per hundred photons absorbed.' },
    ] },
    { kind: 'table', caption: 'the yield register — where a score lives, and what the number is telling you (all values pinned in the chapter engine).', head: ['register', 'Φ', 'the pinned walk', 'what the number says'], rows: [
      ['lossy register', '0.4', 'walk-c: 0.012 mol product ÷ 0.030 mol photons', 'activations leak to heat or light — six photons in ten achieve nothing'],
      ['perfect primary', '1.0', 'the Stark-Einstein break-even', 'one photon, one molecule — nothing wasted, nothing chained'],
      ['chain register', '4.0', 'walk-a: 1.0 × 10⁻⁴ mol ÷ 2.5 × 10⁻⁵ mol', 'four molecules per photon — a short chain carried the extra work'],
      ['chain giant', '10⁶', 'H₂ + Cl₂ → 2 HCl under blue light', 'up to a million HCl molecules for every quantum absorbed'],
    ] },
    { kind: 'table', caption: 'the fluorescence-yield census — four dyes scored by the photons they return (pinned values).', head: ['glow owner', 'Φf', 'photons out per 100 absorbed', 'the reading'], rows: [
      ['tryptophan', '0.13', '13', 'nine coins in ten leak away as heat'],
      ['quinine sulfate', '0.60', '60', 'six coins in ten come back as glow'],
      ['rhodamine 6G', '0.94', '94', 'almost every coin returns as light'],
      ['fluorescein', '0.95', '95', 'the census champion — five coins in a hundred lost'],
    ] },
    { kind: 'exercises', title: 'Work the ledger', sets: [
      { level: 'L2', questions: [
        { q: 'A photochemical cell drinks 2.5 × 10⁻⁵ mol of photons during an experiment. The product that forms measures 1.0 × 10⁻⁴ mol. Compute the quantum yield Φ, and say which register the answer sits in. The ledger diagram below lays the two counts out before you divide.',
          solution: 'Sol. Write the fraction with its meaning attached: Φ = molecules reacted ÷ photons absorbed, so 1.0 × 10⁻⁴ mol sits on top and 2.5 × 10⁻⁵ mol sits underneath. Now, divide the powers of ten before the decimals: 10⁻⁴ ÷ 10⁻⁵ = 10¹, so the answer must land near one times 10¹. So, finish the arithmetic on the decimals: 1.0 ÷ 2.5 = 0.4, and 0.4 × 10¹ = 4.0. So, read the register: the score sits above 1, and no single photon can make four molecules — a short chain must have carried the extra work. Hence, Φ = 1.0 × 10⁻⁴ ÷ 2.5 × 10⁻⁵ = 4.0 — four molecules per photon absorbed, seated in the chain register.',
          answer: 'Φ = 1.0 × 10⁻⁴ ÷ 2.5 × 10⁻⁵ = 4.0 — above 1, so walk-a belongs to the chain register',
          figures: [{ caption: 'the walk-a ledger: 1.0 × 10⁻⁴ mol of product over 2.5 × 10⁻⁵ mol of photons absorbed, dividing to Φ = 4.0 in the chain register.', svg: fphys11R(640, 310, 'The walk-a ledger: a box for 1.0 times 10 to the minus 4 moles of molecules reacted, a box for 2.5 times 10 to the minus 5 moles of photons absorbed, a division box landing on 4.0, and a teal verdict seating Phi equals 4.0 in the chain register', [
            t11r(320, 24, 'the walk-a ledger — one division, one verdict', 14.5, f11R.ink, 'middle', '700'),
            b11r(40, 42, 560, 56, f11R.white, f11R.sep, 6),
            t11r(320, 64, 'molecules reacted: 1.0 × 10⁻⁴ mol', 12.5, f11R.ink, 'middle', '700'),
            t11r(320, 86, 'the work the light finished', 11, f11R.tealInk),
            b11r(40, 106, 560, 56, f11R.white, f11R.sep, 6),
            t11r(320, 128, 'photons absorbed: 2.5 × 10⁻⁵ mol', 12.5, f11R.ink, 'middle', '700'),
            t11r(320, 150, 'the coins the cell actually drank', 11, f11R.tealInk),
            b11r(40, 170, 560, 56, f11R.white, f11R.sep, 6),
            t11r(320, 192, 'divide: 1.0 × 10⁻⁴ ÷ 2.5 × 10⁻⁵ = 4.0', 12.5, f11R.ink, 'middle', '700'),
            t11r(320, 214, 'the moles cancel — a bare number remains', 11, f11R.tealInk),
            b11r(40, 234, 560, 56, f11R.panel, f11R.teal, 6),
            t11r(320, 256, 'Φ = 4.0 — four molecules per photon: the chain register', 12.5, f11R.ink, 'middle', '700'),
            t11r(320, 278, 'above 1 — one photon lit more than one fuse', 11, f11R.tealInk),
          ]) }] },
        { q: 'Another cell tells a sadder story. It absorbs 0.030 mol of photons, but only 0.012 mol of product appears. Compute Φ, name the register, and say where the missing activations went.',
          solution: 'Sol. Set the fraction: Φ = 0.012 mol ÷ 0.030 mol. Now, divide: 0.012 ÷ 0.030 = 0.4, a score plainly below 1. So, read the register: a score under 1 is the lossy register, where activations never become product. So, account for the missing work: 0.030 − 0.012 = 0.018 mol of absorbed photons began activations that ended as heat or as glow, and neither road makes product. Hence, Φ = 0.4 — four molecules in ten per photon absorbed, a lossy-register score, with six photons in ten spent on leaks.',
          answer: 'Φ = 0.012 ÷ 0.030 = 0.4 — the lossy register; 0.018 mol of activations leaked to heat or light' },
        { q: 'The Beer tie-in. A cuvette in the beam reads an absorbance A = 0.301, and the lamp delivers 2.0 × 10¹⁶ photons s⁻¹. What fraction of the beam passes through? How many photons s⁻¹ does the cell absorb? And why must the denominator of Φ use the absorbed count rather than the incident count?',
          solution: 'Sol. Convert the absorbance into a transmittance: A = 0.301 corresponds to T = 0.50, so half the beam passes and half stays inside. Now, put a rate on the absorbed half: 2.0 × 10¹⁶ × 0.50 = 1.0 × 10¹⁶ photons s⁻¹ absorbed. So, defend the denominator: photons that pass through the cell never activate a molecule, so counting them would swell the bottom of the fraction and shrink an honest score — the Grotthuss-Draper toll gate in arithmetic. Hence, T = 0.50, the absorbed rate is 1.0 × 10¹⁶ photons s⁻¹, and only that absorbed stream may sit under the yield’s fraction bar.',
          answer: 'T = 0.50; absorbed rate = 1.0 × 10¹⁶ photons s⁻¹ — only absorbed photons may enter Φ' },
      ] },
      { level: 'L3', questions: [
        { q: 'The fluorescence census lists four owners: tryptophan at Φf = 0.13, quinine sulfate at 0.60, rhodamine 6G at 0.94 and fluorescein at 0.95. Rank them from leakiest to most brilliant. Then say, for every 100 photons each owner absorbs, how many come back out as light — and who wastes the most.',
          solution: 'Sol. Rank the scores as they stand: tryptophan 0.13, then quinine sulfate 0.60, then rhodamine 6G 0.94, then fluorescein 0.95 at the top. Now, convert each score into coins per hundred: 0.13 × 100 = 13, 0.60 × 100 = 60, 0.94 × 100 = 94, and 0.95 × 100 = 95. So, name the great waster: tryptophan returns only 13 photons per hundred absorbed, so it loses 87 in every hundred to heat and other roads. Hence, the order is tryptophan < quinine sulfate < rhodamine 6G < fluorescein, and tryptophan wastes the most — 87 of every 100 absorbed photons never become glow.',
          answer: 'tryptophan 13 < quinine sulfate 60 < rhodamine 6G 94 < fluorescein 95 photons per 100 absorbed; tryptophan wastes 87 in every hundred' },
        { q: 'The hydrogen-chlorine chain is the giant of the register. Under blue light, H₂ + Cl₂ → 2 HCl runs up to 10⁶ HCl molecules for every quantum absorbed. Compare that score with walk-a’s Φ = 4.0. How many times taller does the chain giant stand? Then explain why such a score does not break the one-photon-one-molecule law you met in the previous lesson. The cartoon below shows the fuse and the chain.',
          solution: 'Sol. Set the comparison as a division: 10⁶ ÷ 4.0 = 2.5 × 10⁵, so the chain giant stands a quarter of a million times taller than walk-a. Now, defend the law: the Stark-Einstein law governs only the primary act — one absorbed photon activates exactly one molecule — and that promise was never broken; the photon still did all it ever does. So, locate the extra work: the activated chlorine splits, the pieces attack hydrogen, and every loop of the chain regrows a reactive partner, so one lit fuse keeps lighting new fuses until about a million HCl molecules exist. Hence, the chain’s Φ = 10⁶ is 2.5 × 10⁵ times walk-a’s 4.0, and the law survives because the chain — not the photon — carries the work.',
          answer: '10⁶ ÷ 4.0 = 2.5 × 10⁵ times taller; the law holds because the primary act is still one photon for one molecule — the chain does the rest',
          figures: [{ caption: 'the chain fuse cartoon: one blue photon lights one fuse, the loop regrows the fuse while it makes HCl, and the products pile up toward 10⁶ per quantum.', svg: fphys11R(640, 320, 'The hydrogen-chlorine chain fuse: one blue photon lights one fuse by splitting a chlorine molecule, the chain loop regrows the fuse while making HCl, a shelf of HCl product boxes piles up, and a verdict strip reads up to 10 to the 6 HCl molecules per quantum absorbed', [
            t11r(320, 24, 'the chain fuse — one photon buys a million products', 14.5, f11R.ink, 'middle', '700'),
            b11r(36, 48, 150, 88, f11R.white, f11R.sep, 6),
            t11r(111, 72, 'one photon', 12.5, f11R.ink, 'middle', '700'),
            d11r(111, 96, f11R.orange, 6),
            t11r(111, 124, 'blue light arrives', 10.5, f11R.tealInk),
            a11r(194, 92, 226, 92, f11R.ink, 2),
            b11r(232, 48, 160, 88, f11R.panel, f11R.amber, 6),
            t11r(312, 72, 'one fuse lit', 12.5, f11R.ink, 'middle', '700'),
            t11r(312, 94, 'Cl₂ → 2 Cl·', 12.5, f11R.tealInk, 'middle', '700'),
            t11r(312, 124, 'one molecule splits in two', 10.5, f11R.tealInk),
            a11r(400, 92, 432, 92, f11R.ink, 2),
            b11r(438, 48, 166, 88, f11R.white, f11R.sep, 6),
            t11r(521, 72, 'the chain walks', 12.5, f11R.ink, 'middle', '700'),
            t11r(521, 94, 'H· + Cl₂ → HCl + Cl·', 11.5, f11R.tealInk, 'middle', '700'),
            t11r(521, 124, 'each loop regrows the fuse', 10.5, f11R.tealInk),
            a11r(521, 144, 521, 164, f11R.green, 1.8),
            t11r(320, 182, 'the products pile up — HCl, loop after loop', 11.5, f11R.ink, 'middle', '700'),
            b11r(60, 196, 54, 32, f11R.panel2, f11R.green, 4), t11r(87, 217, 'HCl', 12, f11R.tealInk, 'middle', '700'),
            b11r(130, 196, 54, 32, f11R.panel2, f11R.green, 4), t11r(157, 217, 'HCl', 12, f11R.tealInk, 'middle', '700'),
            b11r(200, 196, 54, 32, f11R.panel2, f11R.green, 4), t11r(227, 217, 'HCl', 12, f11R.tealInk, 'middle', '700'),
            b11r(270, 196, 54, 32, f11R.panel2, f11R.green, 4), t11r(297, 217, 'HCl', 12, f11R.tealInk, 'middle', '700'),
            b11r(340, 196, 54, 32, f11R.panel2, f11R.green, 4), t11r(367, 217, 'HCl', 12, f11R.tealInk, 'middle', '700'),
            b11r(410, 196, 54, 32, f11R.panel2, f11R.green, 4), t11r(437, 217, 'HCl', 12, f11R.tealInk, 'middle', '700'),
            b11r(480, 196, 54, 32, f11R.panel2, f11R.green, 4), t11r(507, 217, 'HCl', 12, f11R.tealInk, 'middle', '700'),
            c11r(548, 212, 3, f11R.green), c11r(560, 212, 3, f11R.green), c11r(572, 212, 3, f11R.green),
            b11r(36, 244, 568, 56, f11R.panel, f11R.red, 6),
            t11r(320, 266, 'up to 10⁶ HCl molecules per blue quantum absorbed', 13, f11R.ink, 'middle', '700'),
            t11r(320, 288, 'Φ = 10⁶ — the chain register’s signature', 11.5, f11R.tealInk),
          ]) }] },
        { q: 'Fluorescein drinks an absorbed beam of 1.0 × 10¹⁶ photons s⁻¹ — the rate the Beer tie-in delivers. With Φf = 0.95, how many photons s⁻¹ come back out as glow? Do the same for tryptophan at Φf = 0.13. Then explain, in one sentence, why no fluorescence yield can ever exceed 1.',
          solution: 'Sol. Apply the photon-efficiency restate: Φf = photons emitted ÷ photons absorbed, so the emitted rate equals Φf times the absorbed rate. Now, run fluorescein: 0.95 × 1.0 × 10¹⁶ = 9.5 × 10¹⁵ photons s⁻¹ of glow. So, run tryptophan on the same beam: 0.13 × 1.0 × 10¹⁶ = 1.3 × 10¹⁵ photons s⁻¹ — roughly seven times dimmer than fluorescein. So, defend the ceiling: every emitted photon must be paid for by one absorbed photon, and a molecule cannot emit more photons than it drank, so scores above 1 are impossible by bookkeeping alone. Hence, fluorescein returns 9.5 × 10¹⁵ photons s⁻¹ and tryptophan 1.3 × 10¹⁵ photons s⁻¹, and the bound Φf ≤ 1 is pure counting, not luck.',
          answer: 'fluorescein: 9.5 × 10¹⁵ photons s⁻¹ emitted; tryptophan: 1.3 × 10¹⁵ photons s⁻¹ — no dye can emit more photons than it absorbed' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The quantum yield Φ of a photochemical reaction is defined as',
        options: ['molecules reacted ÷ photons absorbed — the ledger of the light', 'photons absorbed ÷ molecules reacted — the same two numbers flipped upside down', 'photons emitted ÷ photons incident — the detector’s raw score', 'molecules reacted ÷ photons incident — every photon aimed at the cell', 'photon energy ÷ thermal energy — a ratio of coins, not of counts'],
        answer: 0,
        explain: 'Φ counts what the light achieved per photon the cell actually drank: molecules reacted on top, photons absorbed underneath — so option A is the ledger. Option B flips the fraction, which would make a brilliant chain look tiny and a leaky cell look busy. Option C describes a detector reading, not a reaction score, and it counts photons that never met a molecule. Option D uses the incident beam, so photons that passed straight through the cell would swell the score’s denominator — the Beer tie-in exists to keep them out. Option E compares energies, and Φ never touches energy at all; it is a count of events, not a price.' },
      { q: 'A cell absorbs 2.5 × 10⁻⁵ mol of photons and 1.0 × 10⁻⁴ mol of product forms. The quantum yield reads',
        options: ['0.4 — the lossy register', '1.0 — the perfect primary register', '2.5 × 10⁻⁵ — the photon count itself', '10⁶ — the hydrogen-chlorine chain’s score', '4.0 — four molecules per photon, the chain register'],
        answer: 4,
        explain: 'Divide the top count by the bottom count: 1.0 × 10⁻⁴ ÷ 2.5 × 10⁻⁵ = 4.0, and any score above 1 announces a chain — option E. Option A belongs to walk-c, where 0.012 ÷ 0.030 gives 0.4; those are different numbers entirely. Option B would need product and photon counts in perfect balance, and here the product outnumbers the photons four to one. Option C is the denominator of the fraction, not the fraction itself. Option D is the chain giant’s score, and no honest division of these two small counts reaches a million.' },
      { q: 'A cuvette reads A = 0.301, so T = 0.50, and the lamp delivers 2.0 × 10¹⁶ photons s⁻¹. The rate at which the cell absorbs photons is',
        options: ['1.0 × 10¹⁶ s⁻¹ — half the beam stays behind', '2.0 × 10¹⁶ s⁻¹ — the whole incident beam counts', '4.0 × 10¹⁶ s⁻¹ — the cell doubles the beam', '0.30 × 10¹⁶ s⁻¹ — the absorbance multiplied by the flux', 'zero — a reading of A = 0.301 lets everything through'],
        answer: 0,
        explain: 'T = 0.50 means half the beam passes and half is absorbed, so 2.0 × 10¹⁶ × 0.50 = 1.0 × 10¹⁶ photons s⁻¹ stay behind — option A. Option B counts photons that sailed through the cell without activating anything, and the yield’s denominator must exclude them. Option C invents amplification; a cuvette absorbs light, it never multiplies a beam. Option D multiplies by the absorbance 0.301, but absorbance is a logarithmic reading, not a fraction of the beam. Option E contradicts the arithmetic: A = 0.301 transmits exactly half, not everything.' },
      { q: 'Which owner of the fluorescence census turns the largest share of absorbed photons into glow?',
        options: ['tryptophan, with Φf = 0.13', 'quinine sulfate, with Φf = 0.60', 'fluorescein, with Φf = 0.95', 'the lossy register, with Φ = 0.4', 'rhodamine 6G, with Φf = 0.94'],
        answer: 2,
        explain: 'Fluorescein tops the census at Φf = 0.95 — ninety-five photons of glow for every hundred absorbed — so option C wins. Option A names the census’s great leaker: tryptophan returns only 13 per hundred. Option B’s quinine sulfate sits respectably mid-table at 60 per hundred. Option E’s rhodamine 6G is a close runner-up at 94, one coin short of the champion. Option D does not belong to this census at all: 0.4 is walk-c’s reaction yield, a lossy score for making product, not a fluorescence score for making light.' },
      { q: 'The hydrogen-chlorine chain reports Φ up to 10⁶ without breaking any law. How is that possible?',
        options: ['each blue photon secretly contains a million smaller photons', 'the detector miscounts green light and inflates the product count', 'Φ above 1 is impossible, so the reported score must be wrong', 'one photon activates one molecule in the primary act — the chain then carries the rest of the work', 'the cell absorbs a million photons for every quantum of blue light'],
        answer: 3,
        explain: 'The Stark-Einstein law guards only the first step: one absorbed photon activates one molecule, and that promise holds — option D. The activated chlorine then starts a chain whose loops remake the reactive partner, so one lit fuse ends up producing about a million HCl molecules. Option A invents sub-photons; light arrives in whole coins or not at all. Option B blames the instrument, but the million-fold score is real chemistry. Option C denies the chain register this lesson computed twice. Option E confuses the photon count with the product count — the absorbed quanta are few and the products are many.' },
    ] },
  ],
}
