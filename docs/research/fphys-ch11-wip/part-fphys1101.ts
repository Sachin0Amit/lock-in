import type { Lesson } from '../../../src/data/library/types'

// Seat 11.1 · 'The Two Laws' · helper family Q (f11Q / g11Q / fphys11Q / *11q)
// — names disjoint from every sibling seat's family (11.2 owns f11R…/t11r…,
//   11.3 owns f11S…/t11s…, 11.4 owns f11T…, 11.5 owns f11U…), per the chapter
//   contract in docs/research/fphys-ch11-wip/SPEC_CORE.md.
// Import note: the three-level '../../../src' path is the one every sibling
// part compiles with and resolves to src/data/library/types.
// Every number printed below is pinned in pin_check_fphys11.py (74/74):
// hc = 1.986 × 10⁻²⁵ J m; 200 nm → 9.93 × 10⁻¹⁹ J → 598 kJ mol⁻¹;
// 250 nm → 478.7 kJ mol⁻¹; 300 nm → 399.2 kJ mol⁻¹; 450 nm → 265.8;
// 700 nm → 170.7; kT at 300 K = 2.49 kJ mol⁻¹; the sunburn ratio 160×;
// A = 0.301 → half the beam absorbed.

const f11Q = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g11Q = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys11Q = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t11q = (x: number, y: number, s: string, size = 13, color = f11Q.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g11Q}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t11qp = (x: number, y: number, s: string, size = 13, color = f11Q.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g11Q}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l11q = (x1: number, y1: number, x2: number, y2: number, color = f11Q.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b11q = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c11q = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a11q = (x1: number, y1: number, x2: number, y2: number, color = f11Q.ink, w = 1.8, dash = ''): string =>
  l11q(x1, y1, x2, y2, color, w, dash) + c11q(x2, y2, 3.5, color)
export const d11q = (cx: number, cy: number, fill = f11Q.orange, r = 4.5): string => c11q(cx, cy, r, fill)

/* Figure 1 geometry — absorbed versus transmitted as two side-by-side
 * panels: the left panel draws a pale cell that passes a thick exit beam and
 * drinks only two thin sips, the right panel draws a dark cell that drinks
 * three thick gulps and releases only a thin ribbon, and a red verdict
 * strip pins the Grotthuss-Draper gatekeeper rule underneath both. */

/* Figure 2 geometry — the photon price ladder as five horizontal bars on one
 * 0–650 kJ mol⁻¹ scale (598, 478.7, 399.2, 265.8 and 170.7 for 200, 250, 300,
 * 450 and 700 nm), faint grid lines each hundred, a dashed red bond mark at
 * ~400, tick labels below, and a red verdict strip on the see-saw. */

/* Figure 3 geometry — the two-coin panel: a small thermal coin (2.49 kJ
 * mol⁻¹, kT at 300 K) ringed by a crowd of faint dots on the left, one large
 * 300 nm photon coin (399.2 kJ mol⁻¹) on the right, a 160× ratio arrow
 * between them, and an amber verdict strip on shared heat versus exact
 * coins. */

/* Figure 4 geometry — the two law cards: the left card carries the
 * Grotthuss-Draper statement, its 1817/1842 date pill and a three-box flow
 * (light in → absorbed? → change); the right card carries the Stark-Einstein
 * statement, its 1908–1913 date pill and a two-box flow (one photon → one
 * molecule); a red verdict strip reads the pair as gatekeeper plus counter. */

/* Solution figure S1 geometry — the 250 nm einstein walk ledger: four
 * stacked boxes (λ 250 nm measured → E = hc/λ = 7.95 × 10⁻¹⁹ J → one einstein
 * = 478.7 kJ mol⁻¹ → the Stark-Einstein verdict of at most one mole) linked
 * by arrows. */

/* Solution figure S2 geometry — the absorbed-fraction bar pair at A = 0.301:
 * a full-length incident bar above a half-length absorbed bar, a dashed
 * guide dropping from one end to the other, the Beer-Lambert arithmetic box,
 * and the Grotthuss-Draper verdict on which half may act. */

export const lessonFphys1101: Lesson = {
  id: 'pchem-two-photo-laws',
  number: '11.1',
  title: 'The Two Laws',
  concepts: [
    'the Grotthuss-Draper law: only light absorbed by a system can bring about a photochemical change — Grotthuss 1817, Draper 1842',
    'the Stark-Einstein law: every photon absorbed activates exactly one molecule in the primary act — Stark and Einstein, 1908 to 1913',
    'the einstein: one mole of photons, banking 399.2 kJ mol⁻¹ at 300 nm and 478.7 kJ mol⁻¹ at 250 nm',
    'the photon price ladder E = hc/λ with hc = 1.986 × 10⁻²⁵ J m — 598 kJ mol⁻¹ at 200 nm falling to 170.7 kJ mol⁻¹ at 700 nm',
    'the absorbed fraction I_abs = I₀(1 − 10⁻ᴬ): chapter 10’s Beer-Lambert law deciding which photons may act; A = 0.301 hands half the beam to chemistry',
    'the two coins: the thermal kT = 2.49 kJ mol⁻¹ at 300 K against the 300 nm einstein at 399.2 kJ mol⁻¹ — a 160× gap',
    'the chapter map: 11.2 grades the law’s "at most" as quantum yield, 11.3 times the excited state, 11.4 and 11.5 spend the laws on sky and eye',
  ],
  objectives: [
    'State the Grotthuss-Draper law and apply it: decide which beams may act, and compute the absorbed fraction with I_abs = I₀(1 − 10⁻ᴬ), as A = 0.301 hands half the beam to chemistry.',
    'State the Stark-Einstein law in both forms — one photon activates one molecule, and one einstein activates at most one mole — and run the 250 nm walk to 478.7 kJ mol⁻¹.',
    'Price photons with E = hc/λ using hc = 1.986 × 10⁻²⁵ J m: 9.93 × 10⁻¹⁹ J and 598 kJ mol⁻¹ at 200 nm, falling to 170.7 kJ mol⁻¹ at 700 nm.',
    'Contrast the two coins: the thermal kT = 2.49 kJ mol⁻¹ at 300 K against the 300 nm einstein at 399.2 kJ mol⁻¹, and quote the 160× sunburn ratio.',
    'Read the two laws as one register — gatekeeper, then counter — and place the five ladder photons against the dashed ~400 kJ mol⁻¹ bond mark.',
  ],
  prerequisites: ['pchem-light-waves-color'],
  sources: ['wiki-photoelectrochem-laws', 'wiki-photochemistry', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'para', text: 'Set a glass flask of pale liquid on a wooden bench, where a narrow shaft of sunlight can find it. Watch the beam for a while. Dust motes drift through the light like slow snow. The liquid glows softly where the beam enters it, and the bench holds a small warm circle where the beam lands. Nothing else seems to happen. Now ask the two questions this lesson exists to answer. First: does the light that passes straight through the flask change anything at all? Second: when light does change something, how much does each single molecule get? The first question has a blunt answer. Only the light the liquid drinks can act. The second question has a beautiful answer. One particle of light wakes one molecule — never more, never less. Two questions, two laws, and both were written down more than a century ago. This lesson reads both laws, prices the coins they count, and shows why they turn photochemistry into a vending machine that gives exact change.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-11-1-flask.webp', alt: 'a glass conical flask of pale liquid standing on a wooden lab bench while a narrow shaft of sunlight passes through it, dust motes drifting in the bright beam', caption: 'a shaft of sunlight crossing a flask of pale liquid — the beam that passes through untouched does nothing; only the light the liquid absorbs can begin a change.' },
    { kind: 'para', text: 'The photograph holds both laws in one frame. The beam enters the flask. Some of it comes out the far side, still bright, still busy — and chemically idle. Some of it never comes out at all. The liquid drinks that part, and only that part can start a reaction. That is the first law, and it sounds almost too simple to be a law. Behind it waits the second question. When the liquid swallows one particle of light, how many molecules can that one particle wake? Exactly one. That is the second law, and its exactness is what makes photochemistry feel like a coin machine while ordinary chemistry feels like a crowded market. Notice the dust motes too. They shine because they scatter light sideways, and scattered light is a third fate — like transmitted light, it never enters the chemistry. This lesson walks both laws, prices the coins they count, and ends with two numbers worth carrying forever: 2.49 and 399.2 kilojoules per mole, the two coins every later seat will spend.' },
    { kind: 'heading', text: 'Law One: Only the Light You Drink Can Act' },
    { kind: 'para', text: 'Start in a parking lot on a sunny afternoon. Two cars sit side by side, one white, one black. Touch both. The black one burns your hand. The white one only warms it. Nothing about the sunlight differs — the very same beam falls on both cars. The difference is what each paint drinks. Black paint swallows nearly every photon that lands on it, and the swallowed light becomes heat. White paint refuses most of the photons and bounces them back toward your eye — which is exactly why you see it as white. Refused light does no work at all. The dark shirt you regret wearing in summer behaves the same way, and so does a pale liquid in a sunbeam. Light that is absorbed can do work. Light that is reflected or transmitted does nothing, however brightly it shines.' },
    { kind: 'para', text: 'Chemistry states the parking-lot lesson as its first law of photochemistry. It is called the GROTTHUSS-DRAPER LAW — the principle of photochemical activation, the rule that decides which light is allowed to act at all. In plain words: only light that a system absorbs can bring about a photochemical change in that system. The law carries two names because two people found it, a generation apart. Theodor Grotthuss set the idea down in 1817. John William Draper gave it its clear statement in 1842. Both were telling chemists the same patient thing. Shine all the light you like on a substance. If the substance will not absorb it, no chemistry will happen — not slowly, not faintly, not at all. The law is a gatekeeper, and the gate has no exceptions.' },
    { kind: 'para', text: 'Now put the law in a beam’s clothing, because a laboratory needs numbers. Shine a lamp through a glass cell of liquid. The beam arrives with a certain strength — call the arriving light I₀, the incident intensity. Two fates await it, and only two. Part of the beam passes through and out the far side; that part is the transmitted light. Part of the beam is drunk by the liquid; that part is the absorbed light, and its strength is written I_abs. The first law says the books must be kept on the drunk part alone. Chapter 10 already handed you the accountant’s tool. The Beer-Lambert law ties the absorbance A to the fraction of the beam that gets through: the transmitted fraction is 10⁻ᴬ. Whatever is not transmitted must have been drunk. So the absorbed fraction is one minus that, and the absorbed intensity reads I_abs = I₀(1 − 10⁻ᴬ). Read that little formula twice. It is the honest ledger of every photochemical experiment you will ever run, and it is the first place examiners look for cheaters.' },
    { kind: 'figure', caption: 'two fates for one beam: a pale solution transmits a thick exit beam and drinks almost nothing, while a dark solution drinks most of the beam and lets only a thin ribbon through — only the drunk part can act.', svg: fphys11Q(680, 410, 'Two panels of light meeting a glass cell: on the left a pale liquid passes a thick transmitted beam and drinks only a little, on the right a dark liquid drinks most of the beam and releases only a thin ribbon, with a verdict strip stating that only absorbed light can act, the Grotthuss-Draper law of 1817 and 1842', [
      t11q(340, 24, 'absorbed or transmitted — only one fate does chemistry', 15, f11Q.ink, 'middle', '700'),
      b11q(40, 46, 295, 262, f11Q.white, f11Q.sep, 8),
      t11q(187, 68, 'panel one — pale solution', 13, f11Q.orange, 'middle', '700'),
      t11q(187, 86, 'most of the beam passes through', 11, f11Q.ink, 'middle'),
      t11q(80, 172, 'light in', 10.5, f11Q.ink, 'middle'),
      a11q(56, 186, 104, 186, f11Q.ink, 2.5),
      b11q(108, 132, 130, 108, f11Q.paper, f11Q.sep, 6),
      t11q(173, 156, 'pale liquid', 11, f11Q.ink, 'middle'),
      a11q(150, 210, 150, 226, f11Q.amber, 2),
      a11q(196, 210, 196, 226, f11Q.amber, 2),
      a11q(242, 186, 312, 186, f11Q.teal, 5),
      t11q(285, 206, 'thick exit beam', 10.5, f11Q.tealInk, 'middle'),
      t11q(173, 258, 'barely drunk', 10.5, f11Q.amber, 'middle'),
      b11q(345, 46, 295, 262, f11Q.white, f11Q.sep, 8),
      t11q(492, 68, 'panel two — dark solution', 13, f11Q.tealInk, 'middle', '700'),
      t11q(492, 86, 'most of the beam is drunk inside', 11, f11Q.ink, 'middle'),
      t11q(385, 172, 'light in', 10.5, f11Q.ink, 'middle'),
      a11q(361, 186, 409, 186, f11Q.ink, 2.5),
      b11q(413, 132, 130, 108, f11Q.ink, f11Q.ink, 6),
      t11qp(478, 156, 'dark liquid', 11, f11Q.white, 'middle'),
      a11q(440, 200, 440, 228, f11Q.amber, 4),
      a11q(478, 200, 478, 228, f11Q.amber, 4),
      a11q(516, 200, 516, 228, f11Q.amber, 4),
      a11q(547, 186, 617, 186, f11Q.teal, 1.5),
      t11q(585, 206, 'thin exit beam', 10.5, f11Q.tealInk, 'middle'),
      t11q(478, 258, 'most coins drunk here', 10.5, f11Q.amber, 'middle'),
      b11q(40, 322, 600, 62, f11Q.panel, f11Q.red, 8),
      t11q(340, 344, 'only the absorbed part can act — Grotthuss 1817, Draper 1842', 12.5, f11Q.ink, 'middle', '700'),
      t11q(340, 366, 'light that passes through untouched is money that never enters the machine', 11, f11Q.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the figure as a tale of two cells. The left cell holds a pale liquid. The beam enters, and almost all of it marches out the far side as a thick bright ribbon. The chemistry that cell can do is nearly nothing, because it drank nearly nothing — two thin sips, no more. The right cell holds a dark liquid. The beam enters exactly the same way, but only a thin ribbon escapes. Everything else was absorbed inside, and that absorbed part is the cell’s entire chemical budget for the day. Notice what the figure refuses to draw: any arrow at all from the transmitted beam to a reaction. There is none to draw. The transmitted light may warm the bench, light the room, please your eye. It will never rearrange one molecule of the liquid it passed through, because it never became the liquid’s money.' },
    { kind: 'para', text: 'One honest warning belongs with the gatekeeper. Absorption is not the same thing as dark color to your eye — it only means the molecules take up those particular photons. A crystal may look perfectly clear and still drink ultraviolet thirstily; your eyeballs cannot see the drinking, but the sunburn can feel it. This is why photochemists never trust their eyes about the first law. They measure the absorbance A at the working wavelength on an instrument, then compute the absorbed fraction from the ledger. What looks idle may be busy, and what looks busy may be idle. The instrument, not the eye, keeps the gate.' },
    { kind: 'callout', tone: 'definition', title: 'The Grotthuss-Draper law, defined', text: 'The GROTTHUSS-DRAPER LAW, the principle of photochemical activation, states that only light absorbed by a system can bring about a photochemical change in that system; transmitted, reflected and scattered light are chemically inert, however bright. The absorbed intensity follows from the Beer-Lambert law of chapter 10 as I_abs = I₀(1 − 10⁻ᴬ), where I₀ is the incident intensity and A is the absorbance at the working wavelength. In five-year-old words: the drink is the whole thing. A beam of light is like a glass of juice offered to the liquid. The liquid can only use what it truly swallows. Whatever it refuses pours straight past and does nothing — even if it is the biggest, brightest glass of juice in the world. Want to know how much was swallowed? Ask the little window called absorbance, and the Beer-Lambert trick turns it into a fraction.' },
    { kind: 'heading', text: 'Law Two: One Photon, One Molecule' },
    { kind: 'para', text: 'The first law decides which light may act. The second law decides how much acting each particle of light can do. Find a turnstile at a subway station, or a gumball machine in a shop. Put in one coin. The turnstile spins once. The machine drops one gumball. One coin, one turn, one treat — never two treats for one coin, and never half a treat for half a coin. The machine has no family discounts and no group tickets. Photochemistry keeps exactly this kind of machine at its heart, and the coin is the photon, the smallest packet light delivers. The whole second law is one sentence about that machine: the exchange rate never changes.' },
    { kind: 'para', text: 'The rule has a name: the STARK-EINSTEIN LAW — also called the photochemical equivalence law, the law of one-for-one exchange between light and matter. In plain words: every photon that a system absorbs activates exactly one molecule in the primary act — the very first step of the photochemical change. The law carries two names because Johannes Stark and Albert Einstein stated it between 1908 and 1913, while physics was still quarreling about what photons were. Their claim is blunt. A photon cannot be split between two molecules. A molecule cannot collect a discount by taking half a photon today and the other half tomorrow. The exchange rate is one for one — always, everywhere, at every wavelength the system agrees to absorb.' },
    { kind: 'para', text: 'Why is the rate so rigid? Think about the energy books. A photon arrives carrying one fixed parcel of energy, priced by its wavelength alone. When a molecule absorbs it, that whole parcel lands on one molecule, and only one. There is no mechanism for halving the parcel in mid-air, because the photon is one indivisible coin — chapter 10 taught you that light delivers energy only in whole photons. So the parcel cannot be shared, and a second molecule cannot be paid from the same coin. What happens after the payment is a different story. The woken molecule may react, may glow, may dump the energy as heat, or may pass the excitement to a neighbor. The law is silent about all of that, because the law governs only the door where the coin is paid.' },
    { kind: 'para', text: 'Scaled up to the chemist’s crowd, the law becomes a price list — and it needs one new word. One mole of photons — 6.022 × 10²³ of them, all of one wavelength — is called one EINSTEIN, named in the law’s honor. One einstein is simply the mole of light, the same way one mole of carbon is 6.022 × 10²³ atoms. Now the per-mole restatement reads: one einstein of absorbed light activates at most one mole of molecules in the primary act. Read the phrase "at most" carefully, because that is where the honesty lives. The law promises one activation per photon, never more. It does not promise the activation will become product. A woken molecule may still waste its coin, and seat 11.2 will grade exactly how often that waste happens.' },
    { kind: 'para', text: 'Why "at most" and not "exactly"? Because the primary act is only the first domino. A photon wakes one molecule — that part is fixed and exact, forever. But the woken molecule may then pass its excitement along, and a chain reaction may run far beyond the first push; seat 11.2 will count a famous chain where one photon’s work grows enormous. The law also forbids the opposite cheat. No photon, however rich, can wake two molecules at the primary door. One coin, one turn. The equivalence is exact at the door, whatever happens inside the fairground afterwards. Keep those two halves apart in your head — primary exactness, secondary freedom — and no exam question about this law will ever trip you.' },
    { kind: 'para', text: 'What is one coin worth? Chapter 10 priced photons, and the price tag returns here with new work to do. A photon’s energy is E = hc/λ, where h is the Planck constant, c is the speed of light, and λ is the wavelength. Group the two constants together and you get one fixed number worth memorizing: hc = 1.986 × 10⁻²⁵ J m. Divide it by any wavelength in meters and you hold the price of one coin in joules. Multiply that price by 6.022 × 10²³ and you hold the price of one einstein in joules per mole — the number a chemist actually quotes. The shorter the wavelength, the richer every coin. That single see-saw builds the whole price ladder this lesson now climbs, rung by rung, from harsh ultraviolet down to deep red.' },
    { kind: 'figure', caption: 'the photon price ladder: bars at 200, 250, 300, 450 and 700 nm on one 0 to 650 kJ mol⁻¹ scale — 598, 478.7, 399.2, 265.8 and 170.7 — with the dashed bond mark near 400.', svg: fphys11Q(680, 410, 'The photon price ladder: five horizontal bars on a 0 to 650 kilojoule per mole scale for light at 200, 250, 300, 450 and 700 nanometres, valued at 598, 478.7, 399.2, 265.8 and 170.7 kilojoules per mole, with faint grid lines each hundred, a dashed red bond-breaking mark near 400, and a verdict that shorter wavelength means a richer coin', [
      t11q(340, 24, 'the photon price ladder — five colors, one kJ mol⁻¹ scale', 15, f11Q.ink, 'middle', '700'),
      t11q(451.5, 56, 'dashed mark: ~400 kJ mol⁻¹ — bonds unfasten', 11, f11Q.red, 'middle', '700'),
      l11q(225.4, 64, 225.4, 296, f11Q.faint, 1), l11q(300.8, 64, 300.8, 296, f11Q.faint, 1), l11q(376.2, 64, 376.2, 296, f11Q.faint, 1), l11q(526.9, 64, 526.9, 296, f11Q.faint, 1), l11q(602.3, 64, 602.3, 296, f11Q.faint, 1),
      l11q(451.5, 64, 451.5, 296, f11Q.red, 1.8, '6 4'),
      l11q(150, 64, 150, 296, f11Q.ink, 1.8),
      l11q(150, 296, 640, 296, f11Q.ink, 1.8),
      t11q(142, 86, '200 nm — UV', 11.5, f11Q.ink, 'end', '700'),
      b11q(150, 74, 450.8, 24, f11Q.red, f11Q.red, 4),
      t11qp(590.8, 90, '598 kJ mol⁻¹', 11.5, f11Q.white, 'end', '700'),
      t11q(142, 130, '250 nm — UV', 11.5, f11Q.ink, 'end', '700'),
      b11q(150, 118, 361, 24, f11Q.orange, f11Q.orange, 4),
      t11qp(501, 134, '478.7 kJ mol⁻¹', 11.5, f11Q.white, 'end', '700'),
      t11q(142, 174, '300 nm — UV-B', 11.5, f11Q.ink, 'end', '700'),
      b11q(150, 162, 301, 24, f11Q.amber, f11Q.amber, 4),
      t11qp(441, 178, '399.2 kJ mol⁻¹', 11.5, f11Q.white, 'end', '700'),
      t11q(142, 218, '450 nm — blue', 11.5, f11Q.ink, 'end', '700'),
      b11q(150, 206, 200.4, 24, f11Q.mid, f11Q.mid, 4),
      t11qp(340.4, 222, '265.8 kJ mol⁻¹', 11.5, f11Q.white, 'end', '700'),
      t11q(142, 262, '700 nm — red', 11.5, f11Q.ink, 'end', '700'),
      b11q(150, 250, 128.7, 24, f11Q.teal, f11Q.teal, 4),
      t11qp(268.7, 266, '170.7 kJ mol⁻¹', 11.5, f11Q.white, 'end', '700'),
      t11q(150, 312, '0', 10.5, f11Q.ink, 'middle'), t11q(225.4, 312, '100', 10.5, f11Q.ink, 'middle'), t11q(300.8, 312, '200', 10.5, f11Q.ink, 'middle'), t11q(376.2, 312, '300', 10.5, f11Q.ink, 'middle'), t11q(451.5, 312, '400', 10.5, f11Q.ink, 'middle'), t11q(526.9, 312, '500', 10.5, f11Q.ink, 'middle'), t11q(602.3, 312, '600', 10.5, f11Q.ink, 'middle'),
      b11q(40, 330, 600, 62, f11Q.panel, f11Q.red, 8),
      t11q(340, 352, 'shorter wavelength, richer coin — 598 at 200 nm falls to 170.7 at 700 nm', 12.5, f11Q.ink, 'middle', '700'),
      t11q(340, 374, 'only the 200 and 250 nm coins cross the dashed mark — the 300 nm coin lands a hair short at 399.2', 11, f11Q.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the ladder from the top down. A 200 nm photon — harsh ultraviolet, the kind the ozone layer eats first — carries 9.93 × 10⁻¹⁹ J per coin, and a mole of those coins banks 598 kJ mol⁻¹. Move to 250 nm and the coin is still rich: one einstein there is worth 478.7 kJ mol⁻¹, and that number is about to star in the law’s own worked walk. At 300 nm — the sunburn wavelength — one einstein banks 399.2 kJ mol⁻¹, landing a hair short of the dashed mark. Down at 450 nm, in the honest blue, the price falls to 265.8 kJ mol⁻¹. At 700 nm, the deep red edge of sight, it falls to 170.7 kJ mol⁻¹. One law, five prices, one see-saw. Every time the wavelength grows, the coin shrinks, and the shrinking is not gentle — it is an exact inverse, the same E = hc/λ you already own.' },
    { kind: 'para', text: 'The dashed mark on the ladder deserves its own slow look. Near 400 kJ mol⁻¹ sits the rough scale at which typical chemical bonds start to unfasten when a photon pays for the breaking. The 200 nm einstein clears that mark with room to spare, and the 250 nm einstein clears it too. The 300 nm einstein stops at 399.2 — one deep breath short — which is a wonderfully honest thing for a figure to admit. A single 300 nm photon usually cannot snap a typical bond outright; it needs a molecule willing to do something cleverer with the coin, such as jumping an electron and letting the weakened bond follow. The blue and red coins stay far below the mark. They can wake electrons and set molecules humming, but they cannot buy broken bonds. Price the photon and you have already predicted the kind of chemistry it can afford.' },
    { kind: 'callout', tone: 'definition', title: 'The Stark-Einstein law, defined', text: 'The STARK-EINSTEIN LAW, the photochemical equivalence law, states that each photon absorbed by a system activates exactly one molecule in the primary photochemical act — the first step of the chemical change. Restated per mole: one einstein of absorbed light — one mole of photons, 6.022 × 10²³ coins — activates at most one mole of molecules in that primary act. Later secondary steps may multiply the output or squander it, but the primary exchange rate is fixed at one for one. In five-year-old words: the light machine is the fairest machine ever built. One coin buys exactly one ride, and it never gives two rides for one coin. It also never gives half a ride, even to a very small molecule. What you do with your ride — scream, laugh, or fall asleep — is your own business, not the machine’s.' },
    { kind: 'heading', text: 'The Pinned Walk: Pricing One Einstein at 300 nm' },
    { kind: 'para', text: 'Time to run the law’s arithmetic on one real coin, slowly, with every number showing. This walk is the heart of the seat, and every figure in it is pinned on the chapter’s engine. Take the sunburn wavelength, λ = 300 nm. The question has two parts. What does one einstein of this light bank? And what does the second law say that bank may buy? Three steps answer both, and each step uses one tool you already own from today or from chapter 10.' },
    { kind: 'para', text: 'Step one: price one coin. The grouped constant is hc = 1.986 × 10⁻²⁵ J m, and the wavelength is 300 × 10⁻⁹ m. Divide the first by the second: 1.986 × 10⁻²⁵ ÷ 300 × 10⁻⁹ lands near 6.62 × 10⁻¹⁹ J. So one 300 nm photon carries about 6.62 × 10⁻¹⁹ joules — an invisibly small coin, exactly as every single photon is. Keep the honest caveat in view. No balance ever weighed one photon, and no chemistry ever happened to one alone. The single coin matters only because the crowd of coins matters, and the crowd is the chemist’s home ground.' },
    { kind: 'para', text: 'Step two: bank the crowd. One einstein is 6.022 × 10²³ photons, so multiply the single-coin price by the crowd: 6.62 × 10⁻¹⁹ J × 6.022 × 10²³ per mole. The register reads 399.2 kJ mol⁻¹ for one einstein at 300 nm. Pause on the size of that number, because it is the whole point of the lesson. It is bond money. Typical bonds unfasten near the dashed mark of roughly 400 kJ mol⁻¹, and this einstein lands just beneath it. The 250 nm einstein, richer at 478.7 kJ mol⁻¹, crosses the mark outright — which is why deep ultraviolet is the bond-breaking region of the ladder, and why the ozone layer’s habit of drinking that light is a favor to every surface below it.' },
    { kind: 'para', text: 'Step three: read the law’s verdict. One einstein absorbed means, at most, one mole of molecules activated in the primary act — never more, whatever the lamp or the bottle promises. So the 300 nm einstein’s 399.2 kJ mol⁻¹ is the price of waking one mole, and no photon of that color can be talked into waking two. Flip the statement and it becomes a spending rule worth memorizing: in a primary photochemical act, the energy spent per mole reacted equals the einstein price at the absorbing wavelength. Run that rule at 250 nm and it reads 478.7 kJ mol⁻¹ per mole reacted — the law’s minimum price, quoted as a single honest number. The exercises will ask you to run the same walk on your own fingers.' },
    { kind: 'callout', tone: 'definition', title: 'The einstein, defined', text: 'One EINSTEIN of light is one mole of photons — 6.022 × 10²³ particles of light, all of one given wavelength. The energy carried by one einstein is the single-photon price multiplied by Avogadro’s number: at 300 nm one einstein banks 399.2 kJ mol⁻¹, at 250 nm it banks 478.7 kJ mol⁻¹, and at 700 nm it banks 170.7 kJ mol⁻¹. The Stark-Einstein law gives the unit its job: one einstein absorbed activates at most one mole of molecules in the primary act. In five-year-old words: a photon is one tiny coin, far too small to buy anything alone. An einstein is a whole piggy bank of coins — a mole of them, counted the way chemists count everything. And the piggy bank’s worth depends on the color of the coins inside: the blue-violet piggy banks hold a lot more than the red ones.' },
    { kind: 'heading', text: 'The Two Coins: Heat’s Small Change against Light’s Exact Coin' },
    { kind: 'para', text: 'Stand at a bonfire on a cold night. Everyone in the circle gets warm. Nobody in the circle can say which log was theirs, because the fire does not hand each person a private log — it scatters countless tiny heat coins over the whole crowd. Ordinary thermal chemistry works exactly this way. A flask warmed on a heater receives energy shared across all of its molecules at once: a drizzle of small coins, spread over everything, belonging to no one in particular. Now walk back to the gumball machine. One coin, one turn, one treat — addressed, exact, private. Photochemistry spends money the second way, and the contrast between the two ways is the deepest difference between the two chemistries. It also has a number attached, and the number is pinned.' },
    { kind: 'para', text: 'The thermal coin has a name and a value. At temperature T, the typical thermal energy available per molecule is kT, where k is the Boltzmann constant — the gas constant divided by Avogadro’s number, the same constant wearing per-molecule clothes. At the laboratory-friendly temperature of 300 K, this thermal coin reads kT = 2.49 kJ mol⁻¹. Per mole of molecules, that is the loose change the whole crowd shares: small, blurry, and spread over everything. Warm the room and the coin grows. Cool it and the coin shrinks. But at any ordinary temperature it stays tiny next to what a single photon of visible or ultraviolet light can carry — and that smallness is not an accident. It is the reason heat must sneak chemistry through the crowd, while light can hand one molecule a fortune.' },
    { kind: 'para', text: 'Now set the two coins side by side, both quoted at 300 K, both per mole. The thermal coin: 2.49 kJ mol⁻¹, shared by the crowd. The 300 nm photon coin: 399.2 kJ mol⁻¹ per einstein, delivered whole to whichever molecule drinks it. Divide the second by the first and the register pins the ratio: 399.2 ÷ 2.49 is about 160. One ultraviolet photon carries roughly one hundred and sixty times the energy of the thermal coin. That is why a sunburn is not a warming. Heat can only offer every molecule its blurry 2.49 share, and no molecule can collect enough shares to break a bond. The 300 nm photon offers one chosen molecule a 399.2 fortune in a single payment — enough to start unfastening the chemical world, if the molecule agrees to take the coin.' },
    { kind: 'figure', caption: 'the two coins side by side: the thermal crowd coin at 2.49 kJ mol⁻¹ against the 300 nm photon coin at 399.2 kJ mol⁻¹ — a 160× gap, drawn friendly rather than to scale.', svg: fphys11Q(680, 400, 'The two coins compared: a small thermal coin worth 2.49 kilojoules per mole ringed by a crowd of faint dots on the left, one large 300 nanometre photon coin worth 399.2 kilojoules per mole on the right, a red arrow between them labelled 160 times, and an amber verdict strip explaining that heat is many small coins shared by a crowd while light is one exact coin per molecule', [
      t11q(340, 24, 'the two coins — heat’s small change against light’s exact coin', 15, f11Q.ink, 'middle', '700'),
      t11q(190, 106, 'the thermal coin', 13, f11Q.amber, 'middle', '700'),
      t11q(190, 124, 'kT at 300 K', 11, f11Q.tealInk, 'middle'),
      c11q(190, 180, 34, f11Q.panel, f11Q.amber, 2.5),
      t11q(190, 176, '2.49', 13, f11Q.ink, 'middle', '700'),
      t11q(190, 193, 'kJ mol⁻¹', 10.5, f11Q.ink, 'middle'),
      c11q(120, 152, 3, f11Q.faint), c11q(112, 190, 3, f11Q.faint), c11q(124, 228, 3, f11Q.faint), c11q(150, 254, 3, f11Q.faint), c11q(200, 256, 3, f11Q.faint), c11q(238, 238, 3, f11Q.faint), c11q(252, 196, 3, f11Q.faint), c11q(244, 154, 3, f11Q.faint), c11q(96, 168, 3, f11Q.faint),
      t11q(490, 72, 'one 300 nm photon coin', 13, f11Q.orange, 'middle', '700'),
      t11q(490, 90, 'per mole of photons — one einstein', 11, f11Q.tealInk, 'middle'),
      c11q(490, 180, 78, f11Q.panel2, f11Q.orange, 3),
      t11q(490, 176, '399.2', 16, f11Q.ink, 'middle', '700'),
      t11q(490, 197, 'kJ mol⁻¹', 11, f11Q.ink, 'middle'),
      t11q(340, 200, '160×', 20, f11Q.red, 'middle', '700'),
      a11q(238, 214, 394, 214, f11Q.red, 2),
      b11q(40, 296, 600, 62, f11Q.panel, f11Q.amber, 8),
      t11q(340, 318, 'heat is many small coins shared by the whole crowd — light is one exact coin per molecule', 12.5, f11Q.ink, 'middle', '700'),
      t11q(340, 340, '2.49 against 399.2 kJ mol⁻¹ — the honest ratio is 160×, whatever the coin sizes suggest', 11, f11Q.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the two-coin panel slowly, because it explains photochemistry’s superpower. The small coin on the left is not a failure. It is the honest size of heat at 300 K, and it is shared by every molecule in the room — that is what makes heat so good at cooking things evenly and so bad at choosing. The big coin on the right is not heat at all. It is one photon’s price, and it belongs to a single molecule: the one that absorbed it. This is why photochemical reactions are selective in a way thermal ones can never be. A green flask sitting in sunlight stays green if its molecules refuse green light — the first law vetoes those photons at the door. Warm the same flask gently and nothing so choosy happens: heat enters every molecule that bumps the walls. Light picks its customers one by one, and the second law makes each purchase exact. Remember the honest caption, though — the coins are drawn friendly, not to scale. The truthful gap between them is the 160× the numbers carry.' },
    { kind: 'heading', text: 'The Two Laws, Carded' },
    { kind: 'para', text: 'Both laws now sit in your hand, and it pays to see them as two cards that work together. The first card is the gatekeeper. It stands at the door of every photochemical experiment and asks one question of each arriving photon: will this system absorb you? If the answer is no, the photon is turned away, however rich it is. If the answer is yes, it steps inside. The second card is the counter. Inside the door, it allows exactly one activation per admitted photon in the primary act — never more, never less. Gatekeeper, then counter. Veto, then exact change. Every photochemical experiment you will ever read about runs these two cards in this exact order, and most mistakes in this subject come from swapping them: counting photons that were never absorbed, or letting one absorbed photon pay for two molecules.' },
    { kind: 'figure', caption: 'the two laws as cards: Grotthuss-Draper from 1817 and 1842 gates which photons may act, and Stark-Einstein from 1908 to 1913 counts one activation per admitted photon.', svg: fphys11Q(680, 430, 'Two law cards side by side: the left card states the Grotthuss-Draper law that only absorbed light acts, with an 1817 and 1842 date pill and a flow of light in, absorbed, change; the right card states the Stark-Einstein law that one photon activates one molecule, with a 1908 to 1913 date pill and a flow of one photon to one molecule; a verdict strip reads the pair as gatekeeper plus counter', [
      t11q(340, 24, 'the two laws, carded — dates, statements, and what each one counts', 15, f11Q.ink, 'middle', '700'),
      b11q(40, 48, 295, 300, f11Q.white, f11Q.amber, 8),
      t11q(187, 76, 'LAW ONE — GROTHUSS-DRAPER', 13.5, f11Q.amber, 'middle', '700'),
      l11q(60, 90, 314, 90, f11Q.sep, 2),
      t11q(187, 116, 'only light ABSORBED by a system', 12.5, f11Q.ink, 'middle', '700'),
      t11q(187, 134, 'can bring about a photochemical change', 12.5, f11Q.ink, 'middle', '700'),
      b11q(97, 150, 180, 24, f11Q.panel2, f11Q.amber, 12),
      t11q(187, 166, 'Grotthuss 1817 · Draper 1842', 10.5, f11Q.ink, 'middle', '700'),
      b11q(58, 206, 76, 40, f11Q.panel, f11Q.sep, 6),
      t11q(96, 230, 'light in', 10.5, f11Q.ink, 'middle', '700'),
      a11q(138, 226, 158, 226, f11Q.ink, 1.8),
      b11q(162, 206, 76, 40, f11Q.panel2, f11Q.amber, 6),
      t11q(200, 230, 'absorbed?', 10.5, f11Q.ink, 'middle', '700'),
      a11q(242, 226, 262, 226, f11Q.ink, 1.8),
      b11q(266, 206, 52, 40, f11Q.panel, f11Q.teal, 6),
      t11q(292, 230, 'change', 10.5, f11Q.ink, 'middle', '700'),
      t11q(187, 276, 'no absorption — nothing happens', 10.5, f11Q.red, 'middle'),
      t11q(187, 300, 'the gatekeeper law — it vetoes photons', 11, f11Q.tealInk, 'middle'),
      b11q(345, 48, 295, 300, f11Q.white, f11Q.teal, 8),
      t11q(492, 76, 'LAW TWO — STARK-EINSTEIN', 13.5, f11Q.tealInk, 'middle', '700'),
      l11q(365, 90, 619, 90, f11Q.sep, 2),
      t11q(492, 116, 'every photon absorbed activates', 12.5, f11Q.ink, 'middle', '700'),
      t11q(492, 134, 'ONE molecule — the primary act', 12.5, f11Q.ink, 'middle', '700'),
      b11q(402, 150, 180, 24, f11Q.panel2, f11Q.teal, 12),
      t11q(492, 166, 'Stark & Einstein 1908–1913', 10.5, f11Q.ink, 'middle', '700'),
      b11q(363, 206, 76, 40, f11Q.panel, f11Q.sep, 6),
      t11q(401, 230, 'one photon', 10.5, f11Q.ink, 'middle', '700'),
      a11q(443, 226, 463, 226, f11Q.ink, 1.8),
      b11q(467, 206, 86, 40, f11Q.panel2, f11Q.teal, 6),
      t11q(510, 230, 'one molecule', 10.5, f11Q.ink, 'middle', '700'),
      t11q(492, 276, 'one einstein — at most one mole', 11, f11Q.tealInk, 'middle'),
      t11q(492, 300, 'the counter law — it counts one for one', 11, f11Q.tealInk, 'middle'),
      b11q(40, 366, 600, 56, f11Q.panel, f11Q.red, 8),
      t11q(340, 388, 'law one gates the light; law two counts it — together they price every photochemical act', 12.5, f11Q.ink, 'middle', '700'),
      t11q(340, 408, 'absorb first, then count one activation per photon — the register every later seat keeps', 11, f11Q.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Watch the cards at work on a real bench. A chemist fills a cell with a pale yellow solution and shines 450 nm blue light through it. The solution plainly loves blue — its yellow color proves it, because yellow is the light it refuses, and refusing is the color of what remains. The first card admits the blue photons; most are drunk, and only the drunk ones may act. The second card counts: each drunk photon wakes one molecule, so a whole einstein of drunk 450 nm light — banking 265.8 kJ mol⁻¹ — wakes at most one mole of molecules. Now swap the lamp for a red one at 700 nm. The yellow solution shrugs it off; nearly every photon passes through untouched. The first card vetoes the entire beam, and no reaction begins, though the lamp shines all day and the cell glows like a lantern. Two lamps, two verdicts, one pair of laws.' },
    { kind: 'para', text: 'One more scene, and the cards click for good. The same chemist leaves the pale cell in sunlight and returns an hour later to find the solution unchanged, even though sunlight contains plenty of 450 nm light. Why did nothing happen? The first card does not explain it — the blue was absorbed, after all. The answer lives in the second card’s quiet phrase "in the primary act." The absorbed photons woke their one molecule each, exactly as promised; the woken molecules simply chose to spill the coin as heat instead of reacting. The laws were never broken. The gatekeeper admitted the light, the counter paid one-for-one, and the molecules wasted their rides. Seat 11.2 exists to grade exactly that waste, and it will call the grade the quantum yield.' },
    { kind: 'terms', items: [
      { term: 'Grotthuss-Draper law', def: 'the first law of photochemistry — only light absorbed by a system can bring about a photochemical change; stated by Grotthuss in 1817 and Draper in 1842. Transmitted, reflected and scattered light are chemically idle.' },
      { term: 'Stark-Einstein law', def: 'the photochemical equivalence law — every photon absorbed activates exactly one molecule in the primary act, and one einstein activates at most one mole; stated by Stark and Einstein between 1908 and 1913.' },
      { term: 'einstein', def: 'one mole of photons of one wavelength — 6.022 × 10²³ coins of light; banks 399.2 kJ mol⁻¹ at 300 nm, 478.7 kJ mol⁻¹ at 250 nm and 170.7 kJ mol⁻¹ at 700 nm.' },
      { term: 'absorbed intensity (I_abs)', def: 'the part of the incident beam a sample drinks, I_abs = I₀(1 − 10⁻ᴬ) by the Beer-Lambert law; at A = 0.301 exactly half the beam is absorbed — and only that half may act.' },
      { term: 'absorbance (A)', def: 'the logarithmic scale of chapter 10’s Beer-Lambert law; the transmitted fraction is 10⁻ᴬ, so the absorbed fraction is 1 − 10⁻ᴬ — at A = 0.301 the two fractions are equal at 0.50.' },
      { term: 'primary act', def: 'the very first step of a photochemical change — one absorbed photon meeting one molecule; secondary steps may follow and multiply the product, but the one-for-one exchange is fixed here.' },
      { term: 'thermal coin (kT)', def: 'the typical thermal energy per molecule at temperature T, with k the Boltzmann constant; at 300 K it reads 2.49 kJ mol⁻¹ — the small change heat shares across the whole crowd.' },
      { term: 'photon price (E = hc/λ)', def: 'the energy of one photon, set by wavelength alone through hc = 1.986 × 10⁻²⁵ J m; shorter wavelength, richer coin — from 9.93 × 10⁻¹⁹ J at 200 nm down to 2.84 × 10⁻¹⁹ J at 700 nm.' },
    ] },
    { kind: 'table', caption: 'the photon price ladder — one coin and one einstein at five wavelengths (values pinned on the chapter engine; bond mark near 400 kJ mol⁻¹)', head: ['wavelength', 'one photon (J)', 'one einstein (kJ mol⁻¹)', 'what the coin can pay for'], rows: [
      ['200 nm — harsh UV', '9.93 × 10⁻¹⁹', '598', 'clears the ~400 bond mark easily — the ozone layer drinks this light first'],
      ['250 nm — deep UV', '7.95 × 10⁻¹⁹', '478.7', 'the Stark-Einstein walk: one einstein activates at most one mole'],
      ['300 nm — sunburn UV-B', '6.62 × 10⁻¹⁹', '399.2', 'a hair short of the bond mark — and 160× the thermal coin kT'],
      ['450 nm — blue', '4.41 × 10⁻¹⁹', '265.8', 'wakes electrons and drives selective photochemistry; too poor to break typical bonds'],
      ['700 nm — deep red', '2.84 × 10⁻¹⁹', '170.7', 'the cheapest visible coin — gentle jumps and warming only'],
    ] },
    { kind: 'para', text: 'Read the table as the lesson’s whole ledger in five rows. The middle column is the coin a single photon carries; the third column is the piggy bank a mole of those coins fills. Both fall together as the wavelength grows, because E = hc/λ ties them at the hip. The last column is the honest spending guide, and notice how it echoes the dashed mark of the ladder figure: the top two rows can afford broken bonds, the middle row lands at the mark’s doorstep, and the bottom two rows must content themselves with waking electrons. When an exam hands you a wavelength, train yourself to see the whole row at once — coin, bank, and purchasing power. That habit is worth more than any memorized list of colors.' },
    { kind: 'para', text: 'The register closes with a map, because the two laws are the floor the whole chapter stands on. Seat 11.2 takes the second law’s "at most" and grades it: the quantum yield counts what fraction of absorbed photons actually became product, from lossy reactions below one to chain reactions far above it. Seat 11.3 opens the woken molecule’s internal staircase — the Jablonski diagram — and times how fast an excited molecule spends its coin, from 10⁻¹⁵ s absorption to slow glows. Seats 11.4 and 11.5 spend the laws on the world: the ozone shield above your head and the retinal in your own eye. Every one of those seats will assume you own today’s arithmetic — the gate that admits only absorbed light, the counter that allows one photon one molecule, and the price ladder running from 598 down to 170.7 kilojoules per mole. Learn the two cards now, and the rest of the chapter is already yours.' },
    { kind: 'exercises', title: 'Work the register', sets: [
      { level: 'L2', questions: [
        { q: 'Deep ultraviolet light at λ = 250 nm enters a cell. Run the Stark-Einstein walk on it: price one photon in joules using hc = 1.986 × 10⁻²⁵ J m, bank one full einstein in kilojoules per mole, and state the most that einstein can activate in the primary act.',
          solution: 'Sol. Price one coin first: E = hc/λ = 1.986 × 10⁻²⁵ J m ÷ 250 × 10⁻⁹ m = 7.95 × 10⁻¹⁹ J per photon. Now, bank the crowd: one einstein is one mole of photons, so 7.95 × 10⁻¹⁹ J × 6.022 × 10²³ photons per mole lands on the register at 478.7 kJ mol⁻¹ per einstein. So, read the law: the Stark-Einstein law allows exactly one activation per absorbed photon, so one einstein — one mole of photons — activates at most one mole of molecules in the primary act. So, notice the honesty in the phrase "at most": later secondary steps may multiply the product, but the primary exchange rate can never exceed one for one. Hence, one 250 nm photon carries 7.95 × 10⁻¹⁹ J, one einstein banks 478.7 kJ mol⁻¹, and that einstein can activate at most one mole of molecules in the primary act.',
          answer: 'E = 7.95 × 10⁻¹⁹ J per photon; one einstein = 478.7 kJ mol⁻¹; at most one mole activated in the primary act',
          figures: [{ caption: 'the 250 nm walk as a ledger: 7.95 × 10⁻¹⁹ J per coin, then 478.7 kJ mol⁻¹ per einstein, then the Stark-Einstein verdict of at most one mole.', svg: fphys11Q(640, 310, 'The 250 nanometre einstein walk as a ledger: a box measuring lambda 250 nanometres, a box pricing one photon at 7.95 times 10 to the minus 19 joules, a box banking one einstein at 478.7 kilojoules per mole, and a teal verdict box stating the Stark-Einstein law allows at most one mole of activations', [
            t11q(320, 24, 'the 250 nm walk — pricing one einstein', 14.5, f11Q.ink, 'middle', '700'),
            b11q(40, 44, 560, 44, f11Q.white, f11Q.sep, 6),
            t11q(320, 64, 'measure the color: λ = 250 nm', 12.5, f11Q.ink, 'middle', '700'),
            t11q(320, 80, 'deep ultraviolet, on the ozone shield’s doorstep', 11, f11Q.tealInk, 'middle'),
            a11q(320, 90, 320, 104, f11Q.ink, 2),
            b11q(40, 106, 560, 44, f11Q.white, f11Q.sep, 6),
            t11q(320, 126, 'price one coin: E = hc/λ = 7.95 × 10⁻¹⁹ J', 12.5, f11Q.ink, 'middle', '700'),
            t11q(320, 142, '1.986 × 10⁻²⁵ J m ÷ 250 × 10⁻⁹ m — one deep-UV coin', 11, f11Q.tealInk, 'middle'),
            a11q(320, 152, 320, 166, f11Q.ink, 2),
            b11q(40, 168, 560, 44, f11Q.white, f11Q.sep, 6),
            t11q(320, 188, 'bank one einstein: 478.7 kJ mol⁻¹', 12.5, f11Q.ink, 'middle', '700'),
            t11q(320, 204, '7.95 × 10⁻¹⁹ J × 6.022 × 10²³ photons per mole', 11, f11Q.tealInk, 'middle'),
            a11q(320, 214, 320, 228, f11Q.ink, 2),
            b11q(40, 230, 560, 44, f11Q.panel, f11Q.teal, 6),
            t11q(320, 250, 'Stark-Einstein verdict: one einstein wakes at most one mole', 12.5, f11Q.ink, 'middle', '700'),
            t11q(320, 266, 'one photon, one molecule — the law’s minimum price per mole reacted', 11, f11Q.tealInk, 'middle'),
          ]) }] },
        { q: 'A solution reads absorbance A = 0.301 at the wavelength of the lamp. Using the ledger I_abs = I₀(1 − 10⁻ᴬ), find the fraction of the incident beam the solution absorbs. Then say what the Grotthuss-Draper law concludes about the light that passes through untouched.',
          solution: 'Sol. Write the ledger: the absorbed fraction is I_abs ÷ I₀ = 1 − 10⁻ᴬ, and the cell reads A = 0.301. Now, evaluate the power of ten: 10⁻⁰·³⁰¹ = 0.50, so one minus that leaves 1 − 0.50 = 0.50. So, exactly half of the incident beam is absorbed by the solution, and the other half passes through untouched. So, apply the first law: only the absorbed half can bring about a photochemical change — the transmitted half is chemically idle, however bright it looks on the bench. So, apply the second law to the same half: each photon in the absorbed half wakes at most one molecule, so the absorbed half-einstein can activate at most half a mole in the primary act. Hence, at A = 0.301 the solution absorbs 0.50 of the incident light — half the beam is chemistry money, and the other half can change nothing at all.',
          answer: 'I_abs = 0.50 I₀ — half the beam is absorbed and may act; the transmitted half can change nothing',
          figures: [{ caption: 'the absorbed fraction at A = 0.301: the incident bar above, the half-length absorbed bar below, and the Beer-Lambert arithmetic that hands half the beam to chemistry.', svg: fphys11Q(640, 310, 'The absorbed fraction bar pair at absorbance 0.301: a full-length bar for the incident beam, a half-length bar for the absorbed light, a dashed guide dropping between their ends, a box computing one minus ten to the minus 0.301 equals 0.50, and a teal verdict that only the absorbed half may act', [
            t11q(320, 24, 'the absorbed fraction at A = 0.301 — half the beam stays', 14.5, f11Q.ink, 'middle', '700'),
            t11q(142, 86, 'incident light I₀', 11.5, f11Q.ink, 'end', '700'),
            b11q(150, 70, 460, 26, f11Q.sep, f11Q.sep, 4),
            t11q(380, 87, 'I₀ — the whole incident beam', 11.5, f11Q.ink, 'middle', '700'),
            t11q(142, 150, 'absorbed light', 11.5, f11Q.ink, 'end', '700'),
            b11q(150, 134, 230, 26, f11Q.orange, f11Q.orange, 4),
            t11q(388, 150, 'absorbed = I₀(1 − 10⁻ᴬ) = 0.50 I₀', 11.5, f11Q.ink, 'start', '700'),
            l11q(380, 100, 380, 134, f11Q.ink, 1.2, '4 3'),
            b11q(40, 190, 560, 44, f11Q.panel, f11Q.amber, 6),
            t11q(320, 210, 'at A = 0.301: 10⁻ᴬ = 0.50, so 1 − 0.50 = 0.50', 12.5, f11Q.ink, 'middle', '700'),
            t11q(320, 226, 'the Beer-Lambert tie from chapter 10 — only this half may act', 11, f11Q.tealInk, 'middle'),
            b11q(40, 246, 560, 44, f11Q.panel, f11Q.teal, 6),
            t11q(320, 266, 'Grotthuss-Draper verdict: the absorbed half is the chemistry money', 12.5, f11Q.ink, 'middle', '700'),
            t11q(320, 282, 'the transmitted half shines on, changing nothing', 11, f11Q.tealInk, 'middle'),
          ]) }] },
        { q: 'The thermal coin at 300 K is kT = 2.49 kJ mol⁻¹, and one einstein of 300 nm light banks 399.2 kJ mol⁻¹. Compute the ratio between the two coins, and explain in two sentences why the photon coin can start bond chemistry that the thermal coin cannot.',
          solution: 'Sol. Set the two prices side by side: the photon einstein banks 399.2 kJ mol⁻¹ and the thermal coin reads 2.49 kJ mol⁻¹ at 300 K. Now, divide the richer by the poorer: 399.2 ÷ 2.49 lands near 160, the register’s pinned sunburn ratio. So, one 300 nm photon carries about one hundred and sixty times the energy of the thermal coin. So, read what each coin can buy: the dashed bond mark sits near 400 kJ mol⁻¹, and the photon einstein lands just under it — close enough to begin unfastening bonds when its energy is delivered whole to a single molecule. So, read the thermal side: heat shares its 2.49 kJ mol⁻¹ across the whole crowd, and no single molecule ever collects a bond-breaking fortune from it. Hence, the ratio is 160×, and the difference is delivery — light pays one molecule in full, while heat pays everyone in pennies.',
          answer: '399.2 ÷ 2.49 ≈ 160× — the photon coin is 160 times the thermal coin, and it is delivered whole to one molecule' },
      ] },
      { level: 'L4', questions: [
        { q: 'Rank the five ladder photons — 200, 250, 300, 450 and 700 nm — by the energy banked per einstein. Then compute the price ratio between the richest and the poorest coin, and state the wavelength rule the ranking demonstrates.',
          solution: 'Sol. Read the register first: 598 kJ mol⁻¹ at 200 nm, 478.7 at 250 nm, 399.2 at 300 nm, 265.8 at 450 nm and 170.7 at 700 nm. Now, rank them from richest to poorest: 598, then 478.7, then 399.2, then 265.8, then 170.7 — the richest coin sits at the shortest wavelength and the poorest at the longest. So, take the ratio of the two ends: 598 ÷ 170.7 is about 3.5, so the 200 nm einstein is roughly three and a half times the 700 nm einstein. So, check the rule underneath: the wavelength ratio runs 700 ÷ 200 = 3.5 as well, because E = hc/λ makes the price inversely proportional to the wavelength — the see-saw of chapter 10 doing its work on every rung. Hence, the ranking runs 598 > 478.7 > 399.2 > 265.8 > 170.7 kJ mol⁻¹, the end-to-end ratio is about 3.5×, and shorter wavelength always means the richer einstein.',
          answer: '598 > 478.7 > 399.2 > 265.8 > 170.7 kJ mol⁻¹; richest ÷ poorest ≈ 3.5× — the einstein price runs inversely with wavelength' },
        { q: 'One einstein of 300 nm light — banking 399.2 kJ mol⁻¹ — falls on a cell whose absorbance at that wavelength is A = 0.301. Work the two laws together: how much light is absorbed, how much energy does the absorbed part bank, and what is the most it can activate in the primary act?',
          solution: 'Sol. Apply the first law’s ledger: the absorbed fraction is 1 − 10⁻ᴬ = 1 − 10⁻⁰·³⁰¹ = 1 − 0.50 = 0.50, so half the einstein is drunk — 0.50 mol of photons. Now, bank the absorbed energy: 0.50 × 399.2 kJ mol⁻¹ = 199.6 kJ absorbed by the cell. So, apply the second law: each absorbed photon activates at most one molecule, so 0.50 mol of absorbed photons activates at most 0.50 mol of molecules in the primary act. So, check the honesty of the other half: the transmitted 0.50 einstein passes through untouched and can do nothing, however long the lamp shines — the first law vetoes it at the door. Hence, the cell absorbs 0.50 einstein of light, banking 199.6 kJ, and that absorbed light can activate at most 0.50 mol of molecules in the primary act.',
          answer: '0.50 einstein absorbed, banking 199.6 kJ; at most 0.50 mol of molecules activated in the primary act' },
        { q: 'A student claims that a very energetic photon could excite two molecules at once, splitting its energy between them. Use the Stark-Einstein law to settle the claim, and explain the difference between the primary act and the secondary steps that may follow it.',
          solution: 'Sol. State the law: every photon absorbed activates exactly one molecule in the primary act — the exchange rate at the door is one for one. Now, test the claim against it: a photon is one indivisible coin, so it cannot be split between two molecules, and no molecule can collect half a photon now and the other half later — the claim fails at the primary door. So, separate the two stages honestly: the primary act is the single photon-meets-molecule event the law governs, while secondary steps are everything the woken molecule does afterwards — reacting, glowing, passing energy to a neighbor, or starting a chain. So, see why the law says "at most" one mole per einstein: chains may grow the final product far beyond one mole, but that growth is secondary work, never a second activation bought by the same photon. Hence, the claim is false — one photon, one activation, always; any extra product comes from secondary steps, never from splitting the coin.',
          answer: 'The claim is false: one photon activates exactly one molecule in the primary act; extra product arises only from secondary steps, never from splitting one photon' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A beam of light passes completely through a solution — every photon transmitted, none absorbed. What does the Grotthuss-Draper law say about photochemical change in that solution?',
        options: ['none at all — only absorbed light can act, and this beam was never absorbed', 'the transmitted photons still react, because light is energy', 'half the beam reacts, because transmission splits the energy in two', 'a reaction runs only if the beam is ultraviolet rather than visible', 'the reaction runs twice as fast, because no light was wasted'],
        answer: 0,
        explain: 'The Grotthuss-Draper law — Grotthuss 1817, Draper 1842 — states that only light absorbed by a system can bring about a photochemical change, so a fully transmitted beam causes nothing, option A. Option B ignores the veto: energy that is never absorbed never enters the chemistry. Option C invents a split the law forbids — transmission is not absorption, and the absorbed fraction here is exactly zero. Option D smuggles in a wavelength rule that belongs to no law: unabsorbed ultraviolet is exactly as idle as unabsorbed visible light. Option E rewards the beam for wasting everything — a fully transmitted beam has wasted every single one of its photons.' },
      { q: 'The Stark-Einstein law, restated for one mole, says that one einstein of absorbed light',
        options: ['activates exactly two moles, because each photon is shared by two molecules', 'activates as many moles as the lamp is bright', 'activates at most one mole of molecules — one photon, one molecule, in the primary act', 'is simply another name for the Grotthuss-Draper principle', 'activates nothing unless the light is visible'],
        answer: 2,
        explain: 'One einstein is one mole of photons — 6.022 × 10²³ coins of one wavelength — and the Stark-Einstein law, stated between 1908 and 1913, fixes the primary exchange rate at one photon per molecule, so one einstein activates at most one mole, option C. Option A breaks the one-for-one rule by sharing a single photon between two molecules. Option B confuses brightness with the exchange rate: a brighter lamp sends more photons, each still worth exactly one activation. Option D confuses the two laws — Grotthuss-Draper gates which photons may act, while Stark-Einstein counts them. Option E adds a visibility condition no law contains; the counting works at every wavelength the system absorbs.' },
      { q: 'One einstein of 300 nm light banks which energy — and what exactly is an einstein?',
        options: ['2.49 kJ per mole — the thermal coin at 300 K', '170.7 kJ mol⁻¹ — the price of a 700 nm photon', '399.2 kJ mol⁻¹ — one mole of 300 nm photons, one einstein', '598 kJ mol⁻¹ — the price of the 200 nm probe', '478.7 kJ mol⁻¹ — the price of the 250 nm photon'],
        answer: 2,
        explain: 'An einstein is one mole of photons — 6.022 × 10²³ coins of one wavelength — and at 300 nm that mole banks 399.2 kJ mol⁻¹, option C. Option A quotes the thermal coin kT at 300 K, which is heat, not light. Option B quotes the 700 nm einstein, the cheapest coin on the ladder. Option D quotes the 200 nm einstein from the top rung. Option E quotes the 250 nm einstein used in the Stark-Einstein walk. Only option C pairs the right wavelength with the right unit — a single 300 nm photon carries just 6.62 × 10⁻¹⁹ J, never kilojoules.' },
      { q: 'At 300 K the thermal coin is kT = 2.49 kJ mol⁻¹. How does the 300 nm photon einstein compare with it?',
        options: ['about equal — both are forms of heat', '160 times smaller', '2.49 times larger', 'about 160 times larger — 399.2 against 2.49 kJ mol⁻¹', 'exactly double'],
        answer: 3,
        explain: 'The register pins the sunburn ratio: 399.2 kJ mol⁻¹ for the 300 nm einstein against 2.49 kJ mol⁻¹ for the thermal coin, and 399.2 ÷ 2.49 is about 160, option D. Option A erases the whole contrast — a photon einstein is not heat and is never shared by the crowd. Option B inverts the division, making the richer coin the poorer one. Option C merely repeats the thermal coin’s own value as if it were a ratio. Option E invents a factor of two that no division of these numbers produces. The 160× gap is exactly why one photon can start bond chemistry while heat at 300 K cannot.' },
      { q: 'A solution reads A = 0.301 at the lamp’s wavelength. The absorbed fraction, I_abs = I₀(1 − 10⁻ᴬ), is',
        options: ['0.10 — one tenth of the beam', '0.90 — nine tenths of the beam', '0.30 — about one third of the beam', '0.75 — three quarters of the beam', '0.50 — half the beam is absorbed, and only that half may act'],
        answer: 4,
        explain: 'Evaluate the power of ten: 10⁻⁰·³⁰¹ = 0.50, so 1 − 0.50 = 0.50 — half the incident light is absorbed, option E. Option A would require an absorbance near 1.0, not 0.301. Option B confuses the absorbed fraction with the transmitted fraction of a much darker cell. Option C simply echoes the absorbance number without converting it — A is a logarithm, not a fraction. Option D matches no value the formula produces at this absorbance. And by the Grotthuss-Draper law, that absorbed half is the only part of the beam that can drive any chemistry at all.' },
    ] },
  ],
}
