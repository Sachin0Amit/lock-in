import type { Lesson } from '../../../src/data/library/types'

// Seat 10.1 · 'The EM Register Read' · helper family K (f10K / g10K / fphys10K / *10k)
// — names disjoint from every sibling seat's family (10.2 owns f10L…/t10l…,
//   10.3 owns f10M…/t10m…, and so on), per the chapter contract in
//   docs/research/fphys-ch10-wip/SPEC_CORE.md.
// Import note: the three-level '../../../src' path is the one every sibling
// part compiles with and resolves to src/data/library/types.

const f10K = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g10K = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys10K = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t10k = (x: number, y: number, s: string, size = 13, color = f10K.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g10K}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t10kp = (x: number, y: number, s: string, size = 13, color = f10K.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g10K}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l10k = (x1: number, y1: number, x2: number, y2: number, color = f10K.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b10k = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c10k = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a10k = (x1: number, y1: number, x2: number, y2: number, color = f10K.ink, w = 1.8, dash = ''): string =>
  l10k(x1, y1, x2, y2, color, w, dash) + c10k(x2, y2, 3.5, color)
export const d10k = (cx: number, cy: number, fill = f10K.orange, r = 4.5): string => c10k(cx, cy, r, fill)

/* Figure 1 geometry — wave anatomy as two side-by-side panels: the left panel
 * draws a short-wavelength wave (four tight cycles, orange) under a 'high ν'
 * note and a one-λ measuring bracket, the right panel draws a long-wavelength
 * wave (one lazy cycle, teal) under a 'low ν' note with its own longer λ
 * bracket, and a shared teal verdict strip pins c = λν for both. */

/* Figure 2 geometry — the sodium walk as a ledger: four stacked boxes (λ 589
 * nm measured → ν = c/λ = 5.09 × 10¹⁴ Hz → E = hν = 3.37 × 10⁻¹⁹ J → 2.11 eV
 * = 203 kJ mol⁻¹) linked by arrows, ending in a teal wavenumber verdict box
 * (ν̄ = 1/λ = 1.698 × 10⁴ cm⁻¹). */

/* Figure 3 geometry — the region ladder as one horizontal log bar from 10³ m
 * to 10⁻¹² m split into seven warm-colored segments (radio, microwave, IR,
 * visible, UV, X-ray, gamma), decade tick labels below, a dashed 589 nm
 * sodium marker rising through the visible sliver with a light-disc '589'
 * badge, and an amber verdict strip on the wavelength-up-energy-down law. */

/* Figure 4 geometry — the photon-energy probes as four horizontal bars on one
 * 0–650 kJ mol⁻¹ scale (11.9 J mol⁻¹ sliver, 23.9, sodium's 203, UV's 598),
 * a dashed red bond-breaking marker near 400 kJ mol⁻¹, grid lines, and a red
 * verdict strip on why UV burns and streetlights do not. */

/* Solution figure S1 geometry — the 450 nm walk ledger: three boxes (ν 6.662
 * × 10¹⁴ Hz → E 4.414 × 10⁻¹⁹ J → 265.8 kJ mol⁻¹) feeding a teal bluer-than-
 * sodium verdict against 203 kJ mol⁻¹. */

/* Solution figure S2 geometry — the wavenumber converter: two boxes (589 nm →
 * 1.698 × 10⁴ cm⁻¹; 200 nm → 5.00 × 10⁴ cm⁻¹), a ratio box (2.94, matching
 * 598 ÷ 203), and a teal ruler-reads-energy verdict. */

export const lessonFphys1001: Lesson = {
  id: 'pchem-em-register-read',
  number: '10.1',
  title: 'The EM Register Read',
  concepts: [
    'the electromagnetic wave: electric and magnetic fields riding each other through empty space at c = 2.998 × 10⁸ m s⁻¹, tied by c = λν',
    'the photon: light arrives in indivisible coins of energy E = hν = hc/λ, with h = 6.626 × 10⁻³⁴ J s — higher frequency, richer coin',
    'the sodium walk: λ 589 nm → ν 5.09 × 10¹⁴ Hz → E 3.37 × 10⁻¹⁹ J = 2.11 eV = 203 kJ mol⁻¹ → ν̄ 1.698 × 10⁴ cm⁻¹',
    'the region ladder: radio ~10⁶ Hz → microwave (1 cm = 11.9 J mol⁻¹) → IR (5000 nm = 23.9 kJ mol⁻¹) → visible 400–700 nm → UV (200 nm = 598 kJ mol⁻¹) → X-ray → gamma — wavelength up, energy down',
    'the wavenumber ν̄ = 1/λ in cm⁻¹ — spectroscopy’s favorite ruler, born in this lesson; larger ν̄ means a richer photon',
    'the observing census: wavelengths read from kilometers (10³ m) down to picometers (10⁻¹² m) — one spectrum, seven rooms',
    'the chapter map: every later seat reads one rung — 10.2 counts light through solutions, 10.3 tastes microwave + IR, 10.4 jumps electrons with UV-vis, 10.6 trades in color',
  ],
  objectives: [
    'Name the three wave words — wavelength, frequency and speed — and run c = λν across them, as the sodium walk turns 589 nm into 5.09 × 10¹⁴ Hz.',
    'Price a photon two ways with E = hν and E = hc/λ using h = 6.626 × 10⁻³⁴ J s, and convert one sodium photon into 3.37 × 10⁻¹⁹ J, 2.11 eV and 203 kJ mol⁻¹.',
    'Recite the region ladder from radio (around 10⁶ Hz) to gamma (below 0.01 nm) with its probe energies — microwave 11.9 J mol⁻¹, IR 23.9 kJ mol⁻¹, UV 598 kJ mol⁻¹ — and seat any wavelength on its rung.',
    'Compute wavenumbers with ν̄ = 1/λ in cm⁻¹ and read them as an energy ruler — sodium’s 1.698 × 10⁴ cm⁻¹ against the UV probe’s 5.00 × 10⁴ cm⁻¹.',
    'Explain why the 200 nm photon burns (598 kJ mol⁻¹ crosses the roughly 400 kJ mol⁻¹ bond-breaking mark while sodium’s 203 never reaches it) and map the chapter: 10.2 counting, 10.3 tasters, 10.4 electronic jumps, 10.6 color.',
  ],
  prerequisites: ['fchem-bohr-spectrum'],
  sources: ['ncert-class-11-structure-of-atom', 'openstax-chemistry-2e', 'pavia-intro-spectroscopy'],
  blocks: [
    { kind: 'para', text: 'Walk home under a streetlight after dark and you are walking through an experiment. The lamp above you burns a salt called sodium, and sodium refuses to glow politely in every color at once. It pours out one yellow — one single yellow — and that yellow paints the whole street. Park a prism in that light and the beam does something almost rude: it refuses to spread into a rainbow the way sunlight does. It stays one stubborn yellow band, thin as a receipt line. That stubbornness is the best news in physics, because it means light can be read like a ledger. Every beam carries a number, every number prices a packet of energy, and the packet can be counted, spent and banked. This lesson teaches you to read that ledger. By the end, the streetlight’s yellow will not just look like honey — it will read as 589 nanometers, then as 5.09 × 10¹⁴ waves per second, then as 3.37 × 10⁻¹⁹ joules, then as 203 kilojoules per mole, then as 1.698 × 10⁴ waves per centimetre. Five prices, one photon, one walk.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-10-1-prism.webp', alt: 'a glass prism splitting a narrow beam of light into a fanned spectrum of warm colors on a dark table, the sodium-yellow line held intact in the incident beam', caption: 'a prism at work — the instrument that first taught us light can be sorted, priced and read line by line.' },
    { kind: 'para', text: 'The photograph holds the whole lesson in one frame. A prism sorts light because light is a wave — a ripple of electric and magnetic fields — and every wave carries a length you can measure. The photograph also hints at the deeper story: the beam entering the prism is not a smooth fluid but a stream of tiny packets, each packet carrying a fixed parcel of energy that the prism cannot change, only redirect. So this lesson runs two trades at once. First we learn the wave words — wavelength, frequency and one fixed speed — and the tidy equation that ties them. Then we learn the photon words — one constant, one equation — and start pricing the packets. Once both trades are learned, we spend them on one real beam, the sodium streetlight’s yellow, and walk it step by step from a measured color to a banked energy. Then we stand back and see the whole neighborhood: every color of light from radio whispers to gamma punches, arranged on one ladder that the rest of this chapter will climb rung by rung.' },
    { kind: 'heading', text: 'The Wave Anatomy: Three Words, One Speed' },
    { kind: 'para', text: 'Start with a rope. Flick one end and a hump travels down the line; flick it rhythmically and a train of humps marches along. Light behaves the same way, except the rope is invisible and there are two of them — an electric field and a magnetic field, each a ripple, each driving the other, neither needing air or water or any material to travel through. That is why sunlight crosses empty space to reach us. The whole arrangement is called an electromagnetic wave — the name simply says electric and magnetic ripples moving together — and everything in this lesson, from streetlight yellow to X-rays, is one of these waves. Before pricing anything, you need three words, and each one is smaller than it sounds.' },
    { kind: 'para', text: 'Word one: wavelength. Take the traveling ripple and measure the distance from one crest to the next crest — or trough to trough, or any repeating point to its next twin. That distance is the wavelength, written with the Greek letter λ. It is a pure length, so it wears length units. Light’s wavelengths run from kilometers at the laziest end down to picometers — a picometer is 10⁻¹² of a meter, a thousandth of a nanometer — at the most violent end. When we say the streetlight glows at 589 nm, we are reporting exactly this measurement: crest-to-crest, the yellow ripple repeats every 589 nanometers, where a nanometer is 10⁻⁹ of a meter. Small number, humble meaning — just the size of one repeat of the wave.' },
    { kind: 'para', text: 'Word two: frequency. Stand at one fixed point and count how many crests march past you each second. That count is the frequency, written with the Greek letter ν and measured in hertz — one hertz means one wave per second. Frequency is the wave’s tempo. A lazy radio wave saunters past at around 10⁶ crests per second; the yellow streetlight ripple sprints past at 5.09 × 10¹⁴ crests per second, as we will compute in a moment. Fast tempo means the wave repeats a lot in the time you spend watching it. Notice the trade hiding between the two words: if every crest marches at the same marching speed, then a wave with short repeats must pass often, and a wave with long repeats must pass seldom. Short wavelength and high frequency travel together; long wavelength and low frequency travel together. The trade is not a coincidence — it is bookkeeping, and the bookkeeping has a name.' },
    { kind: 'para', text: 'Word three: the speed. Every electromagnetic wave in empty space marches at exactly the same pace — the speed of light, c = 2.998 × 10⁸ m s⁻¹. That is about three hundred million meters every second, one fixed tempo for the entire family, from sluggish radio to furious gamma. One speed for everyone is what turns the two words above into one equation. Speed equals distance-per-repeat times repeats-per-second: the wave advances one wavelength per cycle, and cycles arrive at the frequency, so the march speed is λ times ν. Written out, the master tie of this whole lesson reads c = λν — the speed of light equals wavelength times frequency. Rearrange it and it becomes a converter: ν = c/λ turns a measured color into a counted tempo, and λ = c/ν runs the trade backward. The next figure draws the trade so you can see it rather than memorize it.' },
    { kind: 'figure', caption: 'wave anatomy in two panels: a short-wavelength wave repeating fast on the left, a long-wavelength wave repeating slowly on the right, both marching at the same speed c — the see-saw behind c = λν.', svg: fphys10K(680, 400, 'Two panels of wave anatomy: the left panel shows a short wavelength wave with four tight cycles labelled high frequency, the right panel shows a long wavelength wave with one lazy cycle labelled low frequency, each with a measuring bracket for one lambda, and a shared verdict strip reading c equals lambda times nu', [
      t10k(340, 24, 'wave anatomy — two shapes, one shared speed', 15, f10K.ink, 'middle', '700'),
      b10k(40, 46, 295, 252, f10K.white, f10K.sep, 8),
      t10k(187, 68, 'panel one — short λ', 13, f10K.orange, 'middle', '700'),
      t10k(187, 86, 'the wave repeats fast', 11, f10K.ink, 'middle'),
      `<path d="M 60 178 q 16 -50 32 0 q 16 50 32 0 q 16 -50 32 0 q 16 50 32 0 q 16 -50 32 0 q 16 50 32 0 q 16 -50 32 0 q 16 50 32 0" stroke="${f10K.orange}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      l10k(60, 172, 60, 184, f10K.amber, 1.5), l10k(124, 172, 124, 184, f10K.amber, 1.5),
      a10k(60, 266, 124, 266, f10K.amber, 1.5),
      t10k(92, 284, 'one λ — short', 10.5, f10K.amber, 'middle', '700'),
      t10k(187, 306, 'high ν — many crests each second', 11.5, f10K.tealInk, 'middle', '700'),
      b10k(345, 46, 295, 252, f10K.white, f10K.sep, 8),
      t10k(492, 68, 'panel two — long λ', 13, f10K.teal, 'middle', '700'),
      t10k(492, 86, 'the wave repeats slow', 11, f10K.ink, 'middle'),
      `<path d="M 365 178 q 63.75 -50 127.5 0 q 63.75 50 127.5 0" stroke="${f10K.teal}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      l10k(365, 172, 365, 184, f10K.tealInk, 1.5), l10k(620, 172, 620, 184, f10K.tealInk, 1.5),
      a10k(365, 266, 620, 266, f10K.tealInk, 1.5),
      t10k(492, 284, 'one λ — long', 10.5, f10K.tealInk, 'middle', '700'),
      t10k(492, 306, 'low ν — few crests each second', 11.5, f10K.tealInk, 'middle', '700'),
      b10k(40, 318, 600, 62, f10K.panel, f10K.teal, 8),
      t10k(340, 340, 'both waves march at the same c = 2.998 × 10⁸ m s⁻¹', 12.5, f10K.ink, 'middle', '700'),
      t10k(340, 362, 'c = λν ties the three words — short λ must ride with high ν, and the other way round', 11.5, f10K.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the figure as a see-saw, because it is one. The left panel’s wave is cramped — its crests crowd together, its wavelength is short, so its tempo must be high: many crests sweep past any fixed point each second. The right panel’s wave is stretched — one lazy repeat occupies the same room four tight ones did, so its tempo is low. But both ripples advance at the identical speed c; the figure’s verdict strip pins that speed for both panels. The see-saw law falls straight out: because c = λν holds for every member of the family, wavelength and frequency can never rise together. Clamp one, and the other is decided. That is why reading a color is the same act as counting a tempo — the two are one fact wearing two clothes, and the converter between the clothes is a single division.' },
    { kind: 'callout', tone: 'definition', title: 'The electromagnetic wave, defined', text: 'An ELECTROMAGNETIC WAVE is a traveling ripple of oscillating electric and magnetic fields that sustains itself through empty space — no medium required — and every such wave travels at the same speed in vacuum, c = 2.998 × 10⁸ m s⁻¹. Its shape is fixed by two measures: the wavelength λ, the crest-to-crest repeat distance, and the frequency ν, the number of crests passing a fixed point each second, bound together by c = λν. In five-year-old words: light is a wiggle that needs no rope, no water, no air — it carries its own invisible rope along. The wiggle’s width is the wavelength, the wiggle’s tempo is the frequency, and every wiggle, fat or skinny, races along at the very same speed. Width times tempo always lands on that same speed — that is the see-saw every color obeys.' },
    { kind: 'heading', text: 'The Photon: Light Arrives in Coins' },
    { kind: 'para', text: 'The wave story is half the truth, and the half that surprises people is the other half. Light does not deliver its energy smoothly, like a river filling a pond. It delivers in packets — indivisible little coins, each carrying one fixed parcel of energy and no more. The packet is called a photon, and the name earns its keep: you cannot receive half a photon, any more than a vending machine can accept half a coin. A dim beam simply sends fewer coins per second; a bright beam sends more. But the brightness never changes what each individual coin is worth — that price is set by something else entirely, and the something else is the wave’s tempo.' },
    { kind: 'para', text: 'Here is the price tag, and it is the most consequential equation in this chapter: E = hν. The E is the energy carried by one photon. The ν is the frequency you already know — crests per second. And h is a constant of nature called the Planck constant, h = 6.626 × 10⁻³⁴ J s, measured in joule-seconds. The number is astonishingly small, and that smallness is the reason light feels smooth to us: single coins are nearly worthless, so a beam delivering trillions of trillions of them per second feels like a continuous flow. But the law inside the equation is bold and simple. Energy per coin rides on frequency alone — double the tempo, double the price. Slow radio coins are nearly free; the fast yellow coins of the streetlight carry real money; ultraviolet coins carry enough to spend on breaking chemical bonds.' },
    { kind: 'para', text: 'Because frequency and wavelength are locked by c = λν, the price tag has a second face. Substitute ν = c/λ into E = hν and you get E = hc/λ — energy per coin equals two constants over the wavelength. This form makes the see-saw financial: short wavelength means expensive photons, long wavelength means cheap ones. The two faces are the same law, and you should feel free to use whichever the problem hands you. A color on your desk? Take E = hc/λ. A tempo from a datasheet? Take E = hν. In both cases h and c are the same two faithful constants — 6.626 × 10⁻³⁴ J s and 2.998 × 10⁸ m s⁻¹ — and the walk we run next uses both faces on the very same photon, just to prove they agree.' },
    { kind: 'para', text: 'One honest warning about sizes before we price anything. One photon’s energy — a few times 10⁻¹⁹ joules for visible light — is far too small to feel or to weigh usefully on its own. Chemistry never meets a single photon; it meets them by the mole, the chemist’s crowd of 6.022 × 10²³. So the working numbers of this chapter are usually mole-prices: what a whole crowd of photons banks. The streetlight’s yellow coin is priced around 10⁻¹⁹ joules alone, but a mole of those coins banks around 10⁵ joules — hundreds of kilojoules, which is real chemistry money, the same scale as the energy locked inside chemical bonds. Keep both scales in your head: the coin price in joules for one packet, the crowd price in kilojoules per mole for the mole. The sodium walk, coming now, will carry one photon across both scales without dropping it.' },
    { kind: 'callout', tone: 'definition', title: 'The photon and its price, defined', text: 'A PHOTON is one indivisible packet of electromagnetic energy — light delivers energy only in whole photons, never in fractions. The energy of a single photon is E = hν, where ν is the wave’s frequency and h is the PLANCK CONSTANT, h = 6.626 × 10⁻³⁴ J s. Since ν = c/λ, the same price can be written E = hc/λ. Photon energy is proportional to frequency and inversely proportional to wavelength: faster tempo, richer coin; longer wave, cheaper coin. In five-year-old words: light is not a smooth juice poured out of a jug — it is a bag of coins, and the machine only accepts whole coins. Each coin’s worth is decided by how fast the wiggle shivers. Slow shiver, penny. Fast shiver, banknote. The fastest shivers carry enough money to buy a broken bond.' },
    { kind: 'heading', text: 'The Sodium Walk: One Yellow Photon, Priced Four Ways' },
    { kind: 'para', text: 'Now put the tools to work on the beam you met at the door. The sodium streetlight pours out one yellow line, and the spectroscope pins that line at λ = 589 nm — 589 × 10⁻⁹ of a meter, a hair’s-breadth repeat distance. Everything that follows is three honest steps, each using one equation you already own, and each landing on a number you should keep for the rest of your chemistry life. This is the walk the whole chapter is named for: a register read, one measured color converted into every currency a chemist spends.' },
    { kind: 'para', text: 'Step one: color into tempo. The wave’s speed is fixed at c = 2.998 × 10⁸ m s⁻¹, and the master tie c = λν rearranges to ν = c/λ. Feed the numbers: 2.998 × 10⁸ m s⁻¹ divided by 589 × 10⁻⁹ m gives ν = 5.09 × 10¹⁴ Hz. Stop and feel that number. While you read this sentence, more than five hundred trillion crests of yellow light sweep past your eye every second. The division always works this way — meter after meter of march speed chopped into nanometer-sized repeats yields hundreds of trillions of repeats per second, because 10⁸ divided by 10⁻⁹ lands near 10¹⁷ before the 589 trims it down. Visible-light frequencies live in the 10¹⁴–10¹⁵ neighborhood, and you have just computed one honestly.' },
    { kind: 'para', text: 'Step two: tempo into coin price. Multiply by the Planck constant: E = hν = 6.626 × 10⁻³⁴ J s × 5.09 × 10¹⁴ Hz = 3.37 × 10⁻¹⁹ J. That is the price of one yellow photon — one three-thousandth of a billionth of a billionth of a joule, give or take. Small, as promised, and utterly precise: every single photon in that streetlight beam carries exactly this parcel and no other. Chemists often rescale the same price in electronvolts, a unit sized for atomic work — one electronvolt is the energy one electron gains crossing one volt, and our photon reads 2.11 eV (the handy mental shortcut 1240/589 lands on the same number). Same price, smaller clothes.' },
    { kind: 'para', text: 'Step three: coin price into crowd price. Multiply by the crowd: 3.37 × 10⁻¹⁹ J per photon times 6.022 × 10²³ photons per mole banks 203 kJ mol⁻¹. Now the number speaks chemistry. Two hundred and three kilojoules per mole is the same scale as the bond energies you have met — the price of pulling real molecules apart. A mole of yellow photons carries enough money to start unfastening the chemical world, if the molecules agree to accept the coins. You can check the whole walk in one move with the second face of the price tag: E = hc/λ with λ = 589 × 10⁻⁹ m lands on the identical 3.37 × 10⁻¹⁹ J per photon — both faces agree, as they must. The next figure banks the walk as a ledger, one box per step.' },
    { kind: 'figure', caption: 'the sodium walk as a ledger: 589 nm measured, converted to 5.09 × 10¹⁴ Hz, priced at 3.37 × 10⁻¹⁹ J, rescaled to 2.11 eV and 203 kJ mol⁻¹ — with the wavenumber verdict waiting at the bottom.', svg: fphys10K(680, 470, 'The sodium walk ledger: a measured box for lambda 589 nanometres, a conversion box for nu equals c over lambda equals 5.09 times 10 to the 14 hertz, a price box for E equals h nu equals 3.37 times 10 to the minus 19 joules, a units box for 2.11 electronvolts equals 203 kilojoules per mole, and a teal verdict box with wavenumber 1.698 times 10 to the 4 per centimetre', [
      t10k(340, 24, 'the sodium walk — one yellow photon, priced four ways', 15, f10K.ink, 'middle', '700'),
      b10k(40, 42, 600, 62, f10K.white, f10K.sep, 8),
      t10k(340, 64, 'measure the color: λ = 589 nm', 13, f10K.ink, 'middle', '700'),
      t10k(340, 88, 'the sodium streetlight’s single yellow line, crest to crest', 11, f10K.tealInk, 'middle'),
      a10k(340, 106, 340, 122, f10K.ink, 2),
      b10k(40, 124, 600, 62, f10K.white, f10K.sep, 8),
      t10k(340, 146, 'trade it for tempo: ν = c/λ = 5.09 × 10¹⁴ Hz', 13, f10K.ink, 'middle', '700'),
      t10k(340, 170, '2.998 × 10⁸ m s⁻¹ ÷ 589 × 10⁻⁹ m — hundreds of trillions of crests per second', 11, f10K.tealInk, 'middle'),
      a10k(340, 188, 340, 204, f10K.ink, 2),
      b10k(40, 206, 600, 62, f10K.white, f10K.sep, 8),
      t10k(340, 228, 'price one photon: E = hν = 3.37 × 10⁻¹⁹ J', 13, f10K.ink, 'middle', '700'),
      t10k(340, 252, '6.626 × 10⁻³⁴ J s × 5.09 × 10¹⁴ Hz — E = hc/λ lands on the same coin', 11, f10K.tealInk, 'middle'),
      a10k(340, 270, 340, 286, f10K.ink, 2),
      b10k(40, 288, 600, 62, f10K.panel, f10K.amber, 8),
      t10k(340, 310, 'speak the chemist’s units: 2.11 eV = 203 kJ mol⁻¹', 13, f10K.ink, 'middle', '700'),
      t10k(340, 334, 'a mole of yellow photons banks 203 kJ — bond-scale money', 11, f10K.tealInk, 'middle'),
      a10k(340, 352, 340, 368, f10K.ink, 2),
      b10k(40, 370, 600, 62, f10K.panel, f10K.teal, 8),
      t10k(340, 392, 'wavenumber verdict: ν̄ = 1/λ = 1.698 × 10⁴ cm⁻¹', 13, f10K.ink, 'middle', '700'),
      t10k(340, 416, 'four prices, one photon — and spectroscopy’s favorite ruler is already in your hand', 11, f10K.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the ledger top to bottom and you have read the entire lesson so far in one picture: measure a color, trade it for a tempo, price the coin, rescale for the crowd. The amber box is the one to remember at exam time — 203 kJ mol⁻¹ is the number a chemist quotes, because chemistry happens to crowds, not to lone photons. The teal box at the bottom introduces the last conversion of the walk, and it deserves its own section, because that little inverted unit — waves per centimetre — is about to become the ruler you use for the rest of spectroscopy. Before the ruler, though, we owe the walk one wider view: where does yellow sit among all the colors light can wear?' },
    { kind: 'heading', text: 'The Region Ladder: Seven Rooms, One See-Saw' },
    { kind: 'para', text: 'Visible light — the band your eye reads, 400 to 700 nm — is one narrow room in a seven-room house. The full house is called the electromagnetic spectrum, and it stretches across fifteen powers of ten: from waves a kilometer long (10³ m) down to gamma rays shorter than a picometer (10⁻¹² m). Every room is the same physics — one speed, one see-saw, one price law — and the rooms differ only in wavelength, which means they differ only in coin price. Walk the house from the ground floor up. Radio waves are the longest and laziest: more than a meter, some kilometers, with frequencies around 10⁶ Hz — coins worth almost nothing. Microwaves shrink to between a millimeter and a meter; our workhorse probe is a 1 cm photon, and a mole of those banks just 11.9 J mol⁻¹ — warming money, not breaking money.' },
    { kind: 'para', text: 'Infrared comes next, from 700 nm out to 1 mm, with frequencies around 10¹³ Hz; our probe there is a 5000 nm photon, priced at 23.9 kJ mol⁻¹ — a thousand times richer than the microwave coin, still shy of bond money. Then the visible room, 400–700 nm, where sodium’s yellow and its 203 kJ mol⁻¹ live alongside every color you have ever seen. Above it the ultraviolet room, 10 to 400 nm, turns serious: our probe is a 200 nm photon worth 598 kJ mol⁻¹ per mole — comfortably past the scale where chemical bonds start to break, which is exactly why the Sun’s UV burns skin while its visible warmth does not. The X-ray room, 0.01 to 10 nm, prices its coins higher still, and the gamma room — below 0.01 nm — carries the richest photons in nature, the only light born inside atomic nuclei. The next figure draws the whole house as one bar, with sodium’s yellow pinned where it belongs.' },
    { kind: 'figure', caption: 'the electromagnetic ladder as one bar from 10³ m to 10⁻¹² m: seven warm-colored rooms from radio to gamma, decade ticks below, and sodium’s 589 nm line marked inside the visible sliver.', svg: fphys10K(680, 340, 'The electromagnetic spectrum as one horizontal bar from 10 to the 3 metres down to 10 to the minus 12 metres, split into seven labeled regions radio, microwave, infrared, visible, ultraviolet, X-ray and gamma, with a dashed marker for the 589 nanometre sodium line inside the visible band and an amber verdict strip on the wavelength energy see-saw', [
      t10k(340, 22, 'the electromagnetic ladder — fifteen powers of ten, seven rooms', 15, f10K.ink, 'middle', '700'),
      l10k(414.6, 66, 414.6, 118, f10K.ink, 1.5, '5 4'),
      c10k(414.6, 56, 13, f10K.panel, f10K.amber, 2),
      t10kp(414.6, 60, '589', 11, f10K.ink, 'middle', '700'),
      t10k(398, 60, 'sodium’s yellow — 589 nm', 11, f10K.amber, 'end', '700'),
      b10k(70, 78, 112, 40, f10K.mid, f10K.mid, 3),
      b10k(182, 78, 112, 40, f10K.teal, f10K.teal, 3),
      b10k(294, 78, 117.8, 40, f10K.amber, f10K.amber, 3),
      b10k(411.8, 78, 9, 40, f10K.orange, f10K.orange, 2),
      b10k(420.8, 78, 59.9, 40, f10K.red, f10K.red, 3),
      b10k(480.7, 78, 112, 40, f10K.green, f10K.green, 3),
      b10k(592.7, 78, 37.3, 40, f10K.tealInk, f10K.tealInk, 3),
      l10k(70, 118, 70, 124, f10K.ink, 1.5), l10k(182, 118, 182, 124, f10K.ink, 1.5), l10k(294, 118, 294, 124, f10K.ink, 1.5), l10k(480.7, 118, 480.7, 124, f10K.ink, 1.5), l10k(630, 118, 630, 124, f10K.ink, 1.5),
      t10k(70, 136, '10³ m', 10.5, f10K.ink, 'middle'), t10k(182, 136, '1 m', 10.5, f10K.ink, 'middle'), t10k(294, 136, '1 mm', 10.5, f10K.ink, 'middle'), t10k(480.7, 136, '1 nm', 10.5, f10K.ink, 'middle'), t10k(630, 136, '10⁻¹² m', 10.5, f10K.ink, 'middle'),
      t10k(126, 158, 'radio', 11.5, f10K.ink, 'middle', '700'), t10k(126, 174, 'around 10⁶ Hz', 10.5, f10K.tealInk, 'middle'),
      t10k(238, 158, 'microwave', 11.5, f10K.ink, 'middle', '700'), t10k(238, 174, '1 cm = 11.9 J mol⁻¹', 10.5, f10K.tealInk, 'middle'),
      t10k(352, 158, 'IR', 11.5, f10K.ink, 'middle', '700'), t10k(352, 174, '5000 nm = 23.9 kJ mol⁻¹', 10.5, f10K.tealInk, 'middle'),
      t10k(416, 158, 'visible', 11.5, f10K.ink, 'middle', '700'), t10k(416, 174, '400–700 nm', 10.5, f10K.ink, 'middle'),
      t10k(451, 196, 'UV', 11.5, f10K.ink, 'middle', '700'), t10k(451, 212, '200 nm = 598 kJ mol⁻¹', 10.5, f10K.tealInk, 'middle'),
      t10k(537, 158, 'X-ray', 11.5, f10K.ink, 'middle', '700'), t10k(537, 174, '0.01–10 nm', 10.5, f10K.tealInk, 'middle'),
      t10k(606, 196, 'gamma', 11.5, f10K.ink, 'middle', '700'), t10k(600, 212, 'below 0.01 nm', 10.5, f10K.tealInk, 'middle'),
      t10k(340, 238, '← longer λ, cheaper photons        shorter λ, richer photons →', 11, f10K.ink, 'middle'),
      b10k(40, 254, 600, 62, f10K.panel, f10K.amber, 8),
      t10k(340, 276, 'the see-saw law: wavelength climbs, coin price sinks — always', 12.5, f10K.ink, 'middle', '700'),
      t10k(340, 298, 'from radio’s 10⁶ Hz whispers to gamma’s picometer punches, every room is one rung of one ladder', 11, f10K.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Stand back from the figure and read its shape. The bar runs left to right through fifteen decades — from 10³ m, a wavelength you could pace out in a field, down to 10⁻¹² m, smaller than any atom’s comfortable size. The rooms are not evenly famous: the visible sliver where sodium’s marker rises is one part in a hundred thousand of the whole bar, which is worth a pause — everything you have ever seen occupies a strip thinner than the line that marks it. Below the bar, each room carries its probe price, and the prices fall as the wavelengths grow: 598 kJ mol⁻¹ at 200 nm, 203 at 589, 23.9 at 5000, 11.9 joules at a centimeter. The see-saw never takes a day off. The dashed marker through the visible sliver is this chapter’s through-line: the streetlight photon, seated exactly where 589 nm belongs.' },
    { kind: 'para', text: 'The ladder deserves a table, because exam questions live in tables. Below, each room lists its wavelength home, the probe photon this chapter prices, and who in the chapters ahead reads that rung. Every number in it is one you have already seen computed or pinned — nothing new, just the same ledger wearing rows.' },
    { kind: 'table', caption: 'the region ladder — seven rooms of the electromagnetic spectrum with this chapter’s probe photons (probe energies per mole of photons; NCERT and OpenStax registers)', head: ['region', 'wavelength home', 'our probe photon (per mole)', 'who reads this rung'], rows: [
      ['radio', 'more than ~1 m, up to kilometers (10³ m)', '~10⁶ Hz photons — nearly free coins', 'the ladder’s floor; broadcast territory, no seat below lives here'],
      ['microwave', '~1 mm to 1 m', '1 cm = 11.9 J mol⁻¹ — warming money only', '10.3, the rotation taster'],
      ['infrared', '700 nm to 1 mm', '5000 nm = 23.9 kJ mol⁻¹', '10.3, the vibration taster'],
      ['visible', '400–700 nm', '589 nm = 203 kJ mol⁻¹ (sodium’s yellow)', '10.2 counts light through solutions; 10.6 trades in color'],
      ['ultraviolet', '10–400 nm', '200 nm = 598 kJ mol⁻¹ — past the bond-breaking mark', '10.4, the electronic jump'],
      ['X-ray', '0.01–10 nm', 'coins far past the bond-breaking mark', 'core-electron territory, met again in 10.5’s census'],
      ['gamma', 'below 0.01 nm', 'the richest coins in nature — nuclear-born', 'beyond this chapter’s seats'],
    ] },
    { kind: 'para', text: 'One more reading of the table before the ruler. Notice the fourth column is the chapter map in disguise — every remaining seat of this book plants its flag on exactly one rung. That is not a slogan; it is the physics of why spectroscopy exists. Molecules can only spend photon money on the chores the photon can afford, so each rung’s price selects which molecular chore it can pay for: microwaves pay for spinning, infrared pays for vibrating, visible and ultraviolet pay for electron jumps. Price the photon and you have already chosen the experiment. The figure that follows makes the money argument directly, drawing the four probe prices as bars against the bond-breaking mark.' },
    { kind: 'heading', text: 'The Wavenumber: Spectroscopy’s Favorite Ruler, Born Here' },
    { kind: 'para', text: 'Now meet the ruler. Flip the wavelength upside down: divide one by λ and you get the number of waves packed into one centimetre — the wavenumber, written ν̄ and read in cm⁻¹, inverse centimetres. Where λ asks how long one wave is, ν̄ asks how many waves fit in a centimetre’s worth of room. Sodium’s yellow line: λ = 589 nm = 5.89 × 10⁻⁵ cm, so ν̄ = 1/λ = 1.698 × 10⁴ cm⁻¹. About seventeen thousand yellow waves fit side by side in a single centimetre. The wavenumber is born right here, in this lesson, and spectroscopy will never let it go: infrared spectra are printed in cm⁻¹, Raman shifts in cm⁻¹, rotational line tables in cm⁻¹. Learn to feel it now and the rest of the chapter reads like a price list.' },
    { kind: 'para', text: 'Why do spectroscopists prefer an upside-down wavelength? Two reasons, both practical. First, the ruler runs the same direction as energy: because E = hc/λ, halving λ doubles the coin price, and ν̄ rises exactly in step. Bigger ν̄, richer photon — no mental flip required, unlike wavelength where bigger means cheaper. Check it with our two registered probes: sodium’s 589 nm reads 1.698 × 10⁴ cm⁻¹, the UV probe’s 200 nm reads 5.00 × 10⁴ cm⁻¹, and the ratio 5.00/1.698 is 2.94 — which is precisely 598/203. The ruler and the energy agree to three digits, because they are the same information in different clothes. Second, wavenumbers keep honest spacing across fifteen decades of wavelengths: a difference of a thousand cm⁻¹ means the same proportional hop wherever you sit on the ladder.' },
    { kind: 'callout', tone: 'definition', title: 'The wavenumber, defined', text: 'The WAVENUMBER ν̄ of light is the reciprocal of its wavelength, ν̄ = 1/λ, quoted in cm⁻¹ — the number of wave repeats packed into one centimetre of travel. It is proportional to photon energy through E = hc ν̄, so it serves as a direct energy ruler: larger ν̄ means a richer photon, and spectroscopic features at higher wavenumber correspond to more energetic light. In five-year-old words: wavelength measures one wave with a ruler; wavenumber counts how many waves squeeze into a centimetre, like counting how many pickets fit in one fence panel. Fewer, fatter pickets mean a lazy cheap wave; more, thinner pickets mean a fast expensive one. The count and the money climb the same staircase — that is why the whole trade keeps its books in cm⁻¹.' },
    { kind: 'para', text: 'The money argument deserves its own picture, and the figure below draws it. Four probe photons, four bars on one kilojoule-per-mole scale: the microwave coin’s 11.9 J mol⁻¹ barely leaves the axis; the IR probe’s 23.9 kJ mol⁻¹ makes a stubby bar; sodium’s yellow climbs to 203; the UV probe towers at 598. Over them all falls a dashed line near 400 kJ mol⁻¹ — the rough scale at which typical chemical bonds start to unfasten when a photon pays for it. Bars that end short of the line can warm and wiggle molecules but cannot break them; bars that cross it can. One glance explains why a microwave oven heats your lunch without unmaking it, why infrared only shivers bonds, and why ultraviolet burns.' },
    { kind: 'figure', caption: 'the photon-energy probes: 11.9 J mol⁻¹, 23.9, 203 and 598 kJ mol⁻¹ as bars on one scale, with the dashed bond-breaking mark near 400 kJ mol⁻¹ — only the UV bar crosses it.', svg: fphys10K(680, 420, 'Photon energy probe bars on a 0 to 650 kilojoule per mole scale: a sliver for the microwave probe at 11.9 joules per mole, a short bar for the infrared probe at 23.9 kilojoules per mole, a mid bar for sodium yellow at 203, a long bar for the ultraviolet probe at 598, a dashed bond-breaking marker near 400, and a red verdict strip on why UV burns', [
      t10k(340, 22, 'the photon-energy probes — who can break a bond?', 15, f10K.ink, 'middle', '700'),
      l10k(223.8, 70, 223.8, 300, f10K.faint, 1), l10k(297.7, 70, 297.7, 300, f10K.faint, 1), l10k(371.5, 70, 371.5, 300, f10K.faint, 1), l10k(445.4, 70, 445.4, 300, f10K.faint, 1), l10k(519.2, 70, 519.2, 300, f10K.faint, 1), l10k(593.1, 70, 593.1, 300, f10K.faint, 1),
      t10k(445.4, 58, 'dashed mark: ~400 kJ mol⁻¹ — bonds start breaking', 11, f10K.red, 'middle', '700'),
      l10k(445.4, 64, 445.4, 300, f10K.red, 1.8, '6 4'),
      l10k(150, 70, 150, 300, f10K.ink, 1.8),
      t10k(142, 96, 'UV probe · 200 nm', 11.5, f10K.ink, 'end', '700'),
      b10k(150, 82, 441.6, 22, f10K.red, f10K.red, 4),
      t10kp(584, 97, '598 kJ mol⁻¹', 12, f10K.white, 'end', '700'),
      t10k(142, 148, 'sodium’s yellow · 589 nm', 11.5, f10K.ink, 'end', '700'),
      b10k(150, 134, 149.9, 22, f10K.amber, f10K.amber, 4),
      t10kp(294, 149, '203 kJ mol⁻¹', 12, f10K.white, 'end', '700'),
      t10k(142, 200, 'IR probe · 5000 nm', 11.5, f10K.ink, 'end', '700'),
      b10k(150, 186, 17.7, 22, f10K.orange, f10K.orange, 4),
      t10k(174, 200, '23.9 kJ mol⁻¹', 11, f10K.ink, 'start', '700'),
      t10k(142, 252, 'microwave probe · 1 cm', 11.5, f10K.ink, 'end', '700'),
      b10k(150, 238, 1.5, 22, f10K.teal, f10K.teal, 1),
      t10k(174, 252, '11.9 J mol⁻¹', 11, f10K.ink, 'start', '700'),
      t10k(223.8, 314, '100', 10.5, f10K.ink, 'middle'), t10k(297.7, 314, '200', 10.5, f10K.ink, 'middle'), t10k(371.5, 314, '300', 10.5, f10K.ink, 'middle'), t10k(445.4, 314, '400', 10.5, f10K.ink, 'middle'), t10k(519.2, 314, '500', 10.5, f10K.ink, 'middle'), t10k(593.1, 314, '600', 10.5, f10K.ink, 'middle'), t10k(150, 314, '0', 10.5, f10K.ink, 'middle'),
      t10k(636, 314, 'kJ mol⁻¹', 10.5, f10K.ink, 'end'),
      b10k(40, 330, 600, 62, f10K.panel, f10K.red, 8),
      t10k(340, 352, 'past the dashed mark, a photon can unfasten bonds — 598 clears it, 203 and below never reach', 12.5, f10K.ink, 'middle', '700'),
      t10k(340, 374, 'why ultraviolet burns skin and streetlights only make light', 11, f10K.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the bars as a verdict, because they are one. The microwave bar cannot even be seen against the mark — its whole mole-bank is 11.9 joules, thirty-odd thousand times short of the 400 kJ line, which is why microwaves spin molecules and warm food but never shred it. The IR bar reaches barely six percent of the mark: enough to set bonds vibrating, not breaking. Sodium’s yellow climbs to about half the mark — real money, but bonds refuse the coin; a streetlight can shine on your hand all night with nothing worse than warmth. The UV bar crosses the line with a third to spare, and anything past the line pays for unfastening bonds — the chemistry of sunburn. Keep the dashed line in your head; the exercises will ask you to place photons against it, and the whole discipline of photochemistry lives on which side of that line a photon lands.' },
    { kind: 'heading', text: 'The Chapter Map: Six Seats, One Ladder' },
    { kind: 'para', text: 'This lesson built the ladder; the rest of the chapter climbs it. Seat by seat, here is the route, and every stop is one rung you can already price. Next, seat 10.2 counts light through solutions: a beam of visible or ultraviolet light enters a sample, and the seat’s law — Beer-Lambert — computes exactly how much of the money gets absorbed on the way through. It is the accounting office of the chapter; its currency is the photon money you priced today. After that, seat 10.3 sends two tasters down the lower rungs: a microwave taster that spins whole molecules, and an infrared taster that sets bonds vibrating. Both write their results in wavenumbers — the ruler born in this lesson — so today’s ν̄ = 1/λ is their daily handwriting.' },
    { kind: 'para', text: 'Higher up, seat 10.4 works the ultraviolet-visible rung, where photons are rich enough to jump electrons between orbitals — the electronic jumps behind everything from β-carotene’s orange to the deep colors of metal complexes. Its window is the same visible-UV money you priced here at 203 and 598 kJ mol⁻¹. Then seat 10.5 takes the census of instruments, and seat 10.6 closes the chapter at the visible rung itself, where the see-saw becomes the world you see: it formalizes c = λν and ν̄ = 1/λ, walks the visible band color by color, and explains why copper solutions glow blue and sodium lamps glow yellow — absorption, reflection and the color that survives. Note what 10.6 will revisit: our own streetlight walk, back for an encore at its home rung.' },
    { kind: 'para', text: 'So the map is a ladder, the ladder is a price list, and the price list is one see-saw. Measure a wavelength anywhere on it, and you now hold every other number on the line: tempo from c = λν, coin from E = hν, crowd price from the mole, ruler position from ν̄ = 1/λ. The streetlight you walked under at the start is now a fully priced line item — 589 nm, 5.09 × 10¹⁴ Hz, 3.37 × 10⁻¹⁹ J, 2.11 eV, 203 kJ mol⁻¹, 1.698 × 10⁴ cm⁻¹. The exercises next send bluer photons, longer photons and picometer photons down the same walk, and the quiz checks that the ladder has become reflex. When you can run the walk on any wavelength handed to you, this lesson has done its job, and the chapter is ready to climb.' },
    { kind: 'terms', items: [
      { term: 'wavelength (λ)', def: 'the crest-to-crest repeat distance of a light wave, in metres; light’s λ runs from 10³ m (radio) down to 10⁻¹² m (gamma), with sodium’s yellow at 589 nm.' },
      { term: 'frequency (ν)', def: 'the count of crests passing a fixed point each second, in hertz; tied to wavelength by c = λν — sodium’s yellow repeats 5.09 × 10¹⁴ times per second.' },
      { term: 'speed of light (c)', def: 'the one marching speed shared by every electromagnetic wave in vacuum, c = 2.998 × 10⁸ m s⁻¹ — the constant that makes c = λν a converter.' },
      { term: 'photon', def: 'one indivisible packet of light energy; beams differ only in coins per second, never in half-coins. One yellow photon carries 3.37 × 10⁻¹⁹ J.' },
      { term: 'Planck constant (h)', def: 'the coin-pricing constant of nature, h = 6.626 × 10⁻³⁴ J s; it converts tempo into money through E = hν, or wavelength into money through E = hc/λ.' },
      { term: 'electromagnetic spectrum', def: 'the full seven-room house of light — radio, microwave, infrared, visible (400–700 nm), ultraviolet, X-ray, gamma — one physics, fifteen decades of wavelength.' },
      { term: 'wavenumber (ν̄)', def: 'the reciprocal wavelength ν̄ = 1/λ in cm⁻¹ — spectroscopy’s energy ruler, born in this lesson; sodium’s line reads 1.698 × 10⁴ cm⁻¹ and the UV probe 5.00 × 10⁴ cm⁻¹.' },
      { term: 'bond-breaking mark', def: 'the rough photon price near 400 kJ mol⁻¹ above which photons can unfasten chemical bonds; the 200 nm UV probe clears it at 598, sodium’s 203 never reaches it.' },
    ] },
    { kind: 'exercises', title: 'Work the register', sets: [
      { level: 'L2', questions: [
        { q: 'A violet-blue museum lamp floods a display with light at λ = 450 nm — bluer and tighter than sodium’s streetlight yellow. Run the full sodium-style walk on this color: convert 450 nm to a frequency, price one photon in joules, bank a mole of them in kilojoules, and say how the crowd price compares with sodium’s 203 kJ mol⁻¹.',
          solution: 'Sol. Convert the color to a tempo first: λ = 450 nm = 450 × 10⁻⁹ m, and ν = c/λ = 2.998 × 10⁸ ÷ 450 × 10⁻⁹ = 6.662 × 10¹⁴ Hz — a faster shiver than sodium’s 5.09 × 10¹⁴, as bluer light owes. Now, price one coin with E = hν: 6.626 × 10⁻³⁴ J s × 6.662 × 10¹⁴ Hz = 4.414 × 10⁻¹⁹ J per photon. So, bank the crowd: 4.414 × 10⁻¹⁹ J × 6.022 × 10²³ per mole lands at 265.8 kJ mol⁻¹. So, stand it beside the register: sodium’s yellow banks 203 kJ mol⁻¹, and 265.8 is about 31 percent more — the see-saw kept its promise, because the shorter wavelength rode the higher price. Hence, the 450 nm photon carries ν = 6.662 × 10¹⁴ Hz and E = 4.414 × 10⁻¹⁹ J, banking 265.8 kJ mol⁻¹ — bluer than sodium and richer by a third.',
          answer: 'ν = 6.662 × 10¹⁴ Hz, E = 4.414 × 10⁻¹⁹ J per photon, 265.8 kJ mol⁻¹ per mole — about 31% richer than sodium’s 203',
          figures: [{ caption: 'the 450 nm walk as a ledger: 6.662 × 10¹⁴ Hz, then 4.414 × 10⁻¹⁹ J, then 265.8 kJ mol⁻¹ — a bluer coin than sodium’s 203.', svg: fphys10K(640, 310, 'The 450 nanometre walk ledger: a box for nu equals c over lambda equals 6.662 times 10 to the 14 hertz, a box for E equals h nu equals 4.414 times 10 to the minus 19 joules, a box banking 265.8 kilojoules per mole, and a teal verdict comparing it with sodium at 203 kilojoules per mole', [
            t10k(320, 24, 'the 450 nm walk — a bluer photon priced', 14.5, f10K.ink, 'middle', '700'),
            b10k(40, 44, 560, 44, f10K.white, f10K.sep, 6),
            t10k(320, 64, 'tempo: ν = c/λ = 6.662 × 10¹⁴ Hz', 12.5, f10K.ink, 'middle', '700'),
            t10k(320, 80, '2.998 × 10⁸ ÷ 450 × 10⁻⁹ — faster than sodium’s 5.09 × 10¹⁴', 11, f10K.tealInk, 'middle'),
            b10k(40, 96, 560, 44, f10K.white, f10K.sep, 6),
            t10k(320, 116, 'one coin: E = hν = 4.414 × 10⁻¹⁹ J', 12.5, f10K.ink, 'middle', '700'),
            t10k(320, 132, '6.626 × 10⁻³⁴ × 6.662 × 10¹⁴ — the second face hc/λ agrees', 11, f10K.tealInk, 'middle'),
            b10k(40, 148, 560, 44, f10K.white, f10K.sep, 6),
            t10k(320, 168, 'the crowd: 265.8 kJ mol⁻¹', 12.5, f10K.ink, 'middle', '700'),
            t10k(320, 184, '4.414 × 10⁻¹⁹ × 6.022 × 10²³ — bond-scale money, still shy of the ~400 mark', 11, f10K.tealInk, 'middle'),
            b10k(40, 200, 560, 44, f10K.panel, f10K.teal, 6),
            t10k(320, 220, 'verdict: 265.8 against sodium’s 203 kJ mol⁻¹ — bluer, richer by ~31%', 12.5, f10K.ink, 'middle', '700'),
            t10k(320, 236, 'shorter λ, richer coin — the see-saw never rests', 11, f10K.tealInk, 'middle'),
            b10k(40, 252, 560, 44, f10K.panel, f10K.amber, 6),
            t10k(320, 272, 'ruler check: ν̄ = 1/λ = 2.22 × 10⁴ cm⁻¹ — above sodium’s 1.698 × 10⁴', 12.5, f10K.ink, 'middle', '700'),
            t10k(320, 288, 'the wavenumber read the same verdict before the arithmetic did', 11, f10K.tealInk, 'middle'),
          ]) }] },
        { q: 'The infrared probe of the region ladder is a 5000 nm photon. Convert 5000 nm to a frequency, check it against the ladder’s promise that infrared lives near 10¹³ Hz, and use the register to state the probe’s mole price. Where does that price seat the photon — below or above the microwave probe’s 11.9 J mol⁻¹, and by roughly what factor?',
          solution: 'Sol. Convert first: 5000 nm = 5 × 10⁻⁶ m, so ν = c/λ = 2.998 × 10⁸ ÷ 5 × 10⁻⁶ = 5.996 × 10¹³ Hz. Now, check the ladder: the register pins infrared near 10¹³ Hz, and 5.996 × 10¹³ is just under 6 × 10¹³ — the computation landed on its rung. So, read the price from the register: the 5000 nm probe banks 23.9 kJ mol⁻¹, pinned in the table and on the probe bars. So, seat it against the neighbor below: 23.9 kJ mol⁻¹ against the microwave probe’s 11.9 J mol⁻¹ is 23,900 against 11.9 — a factor of almost exactly 2,000, earned by a 500-fold jump in frequency squared through the two constants, the see-saw compounding across two rungs. Hence, the 5000 nm photon runs at ν ≈ 6.0 × 10¹³ Hz on the 10¹³ rung and banks 23.9 kJ mol⁻¹ — about 2,000 times the microwave coin.',
          answer: 'ν ≈ 6.0 × 10¹³ Hz (the 10¹³ infrared rung), probe price 23.9 kJ mol⁻¹ — about 2,000× the microwave probe’s 11.9 J mol⁻¹' },
        { q: 'Line up the ladder’s four priced probes — microwave 1 cm at 11.9 J mol⁻¹, infrared 5000 nm at 23.9 kJ mol⁻¹, sodium 589 nm at 203 kJ mol⁻¹, ultraviolet 200 nm at 598 kJ mol⁻¹ — and rank them by photon energy. Then, for each, decide from the bond-breaking mark near 400 kJ mol⁻¹ whether a mole of such photons can break typical bonds, and state the wavelength rule the ranking demonstrates.',
          solution: 'Sol. Rank the coins first, smallest to largest: 11.9 J mol⁻¹, then 23.9 kJ mol⁻¹, then 203 kJ mol⁻¹, then 598 kJ mol⁻¹ — microwave, infrared, yellow, ultraviolet, in that order. Now, test each against the dashed mark near 400 kJ mol⁻¹: the microwave coin is tens of thousands of times short, the infrared coin reaches only about six percent of the mark, and sodium’s 203 stops at roughly half — none of the three can break typical bonds. So, test the top coin: 598 clears 400 with a third to spare, so the 200 nm photon is the only one of the four that can unfasten bonds — which is why UV burns and the other three merely warm, wiggle or illuminate. So, read the rule off the ranking: the coins grow richer exactly as the wavelengths shrink — 1 cm, 5000 nm, 589 nm, 200 nm — the see-saw of c = λν and E = hc/λ doing its work across three decades. Hence, the ranking is 11.9 J mol⁻¹ < 23.9 kJ mol⁻¹ < 203 kJ mol⁻¹ < 598 kJ mol⁻¹, only the UV probe crosses the ~400 kJ mol⁻¹ mark, and shorter wavelength always means the richer photon.',
          answer: '11.9 J mol⁻¹ (microwave) < 23.9 kJ mol⁻¹ (IR) < 203 kJ mol⁻¹ (sodium) < 598 kJ mol⁻¹ (UV); only the 200 nm probe crosses the ~400 kJ mol⁻¹ bond-breaking mark — shorter λ, richer photon' },
      ] },
      { level: 'L4', questions: [
        { q: 'Convert two registered colors into the spectroscopist’s ruler. Compute the wavenumber of sodium’s 589 nm line and of the ultraviolet probe’s 200 nm wavelength, both in cm⁻¹. Then read the ruler like an energy meter: take the ratio of the two wavenumbers and confirm it matches the ratio of the register’s energies, 598 against 203 kJ mol⁻¹.',
          solution: 'Sol. Set up the ruler: ν̄ = 1/λ with λ in centimetres, so first dress both wavelengths in cm — 589 nm = 5.89 × 10⁻⁵ cm and 200 nm = 2.00 × 10⁻⁵ cm. Now, flip the sodium line: 1 ÷ 5.89 × 10⁻⁵ = 1.698 × 10⁴ cm⁻¹, the register’s value exactly. So, flip the UV line: 1 ÷ 2.00 × 10⁻⁵ = 5.00 × 10⁴ cm⁻¹, also on the register. So, read the ruler as energy: 5.00 × 10⁴ ÷ 1.698 × 10⁴ = 2.94, and the register’s own ratio is 598 ÷ 203 = 2.94 — the same number to three digits, because ν̄ is proportional to E through E = hc ν̄. Hence, sodium’s yellow reads 1.698 × 10⁴ cm⁻¹ and the UV probe 5.00 × 10⁴ cm⁻¹, with the wavenumber ratio 2.94 matching the energy ratio 598/203 — the ruler and the money are one.',
          answer: '589 nm → ν̄ = 1.698 × 10⁴ cm⁻¹; 200 nm → ν̄ = 5.00 × 10⁴ cm⁻¹; ratio 2.94 = 598/203 — larger ν̄, richer photon',
          figures: [{ caption: 'the wavenumber converter: 589 nm flips to 1.698 × 10⁴ cm⁻¹ and 200 nm to 5.00 × 10⁴ cm⁻¹, with the 2.94 ratio matching 598 ÷ 203.', svg: fphys10K(640, 310, 'The wavenumber converter ledger: a box flipping 589 nanometres to 1.698 times 10 to the 4 per centimetre, a box flipping 200 nanometres to 5.00 times 10 to the 4 per centimetre, a ratio box reading 2.94 matching 598 over 203, and a teal verdict that the ruler reads energy', [
            t10k(320, 24, 'the wavenumber converter — λ turned into ν̄', 14.5, f10K.ink, 'middle', '700'),
            b10k(40, 44, 560, 44, f10K.white, f10K.sep, 6),
            t10k(320, 64, 'sodium’s yellow: 589 nm = 5.89 × 10⁻⁵ cm → ν̄ = 1.698 × 10⁴ cm⁻¹', 12.5, f10K.ink, 'middle', '700'),
            t10k(320, 80, '1 ÷ 5.89 × 10⁻⁵ — the register’s value, flipped honestly', 11, f10K.tealInk, 'middle'),
            b10k(40, 96, 560, 44, f10K.white, f10K.sep, 6),
            t10k(320, 116, 'the UV probe: 200 nm = 2.00 × 10⁻⁵ cm → ν̄ = 5.00 × 10⁴ cm⁻¹', 12.5, f10K.ink, 'middle', '700'),
            t10k(320, 132, '1 ÷ 2.00 × 10⁻⁵ — nearly 3× higher on the ruler', 11, f10K.tealInk, 'middle'),
            b10k(40, 148, 560, 44, f10K.white, f10K.sep, 6),
            t10k(320, 168, 'ruler ratio: 5.00 × 10⁴ ÷ 1.698 × 10⁴ = 2.94', 12.5, f10K.ink, 'middle', '700'),
            t10k(320, 184, 'and the energies agree: 598 ÷ 203 = 2.94', 11, f10K.tealInk, 'middle'),
            b10k(40, 200, 560, 44, f10K.panel, f10K.teal, 6),
            t10k(320, 220, 'verdict: larger ν̄ = richer photon — cm⁻¹ is an energy ruler in disguise', 12.5, f10K.ink, 'middle', '700'),
            t10k(320, 236, 'born in this lesson, worn by every spectrum ahead', 11, f10K.tealInk, 'middle'),
            b10k(40, 252, 560, 44, f10K.panel, f10K.amber, 6),
            t10k(320, 272, 'direction check: 200 nm sits higher than 589 nm on the ruler — shorter λ, bigger ν̄', 12.5, f10K.ink, 'middle', '700'),
            t10k(320, 288, 'no mental flip needed — the ruler climbs with the money', 11, f10K.tealInk, 'middle'),
          ]) }] },
        { q: 'The dashed mark on the probe chart sits near 400 kJ mol⁻¹ — the scale at which typical bonds start to break. Sodium’s yellow banks 203 kJ mol⁻¹ and the 200 nm ultraviolet probe banks 598 kJ mol⁻¹. How far short of the mark does sodium’s coin fall, and by what factor does the UV coin clear it? Finish by explaining, in one sentence each, why a streetlight never causes sunburn and why UV does.',
          solution: 'Sol. Measure sodium’s shortfall first: the mark reads about 400 kJ mol⁻¹ and sodium banks 203 kJ mol⁻¹, so the yellow coin falls 400 − 203 = 197 kJ mol⁻¹ short — barely half the money a bond demands, and bonds do not accept installments. Now, measure the UV surplus: 598 ÷ 400 = 1.5, so the 200 nm photon clears the mark by half again — it pays the breaking price with change to spare, and the change goes into the fragments’ motion. So, answer the streetlight: its 203 kJ mol⁻¹ coins cannot cross the mark, so they can only warm skin and excite electrons harmlessly — no bond unfastens, no sunburn. So, answer the Sun: its short-UV coins near 598 kJ mol⁻¹ sail past the mark and pay for breaking bonds in skin — the chemistry of sunburn is the bond-breaking mark crossed. Hence, sodium’s coin falls 197 kJ mol⁻¹ short of the ~400 mark while the UV coin clears it 1.5× over — one side of the line shines, the other side burns.',
          answer: 'sodium falls ~197 kJ mol⁻¹ short of the ~400 kJ mol⁻¹ mark; the 200 nm UV probe clears it by a factor of 598/400 ≈ 1.5 — streetlights shine, UV burns' },
        { q: 'The ladder’s observing census runs from kilometers (10³ m) to picometers (10⁻¹² m). Price the fastest end of the ladder: take a 1 pm gamma photon, compute its frequency and the energy of one photon in joules, then bank a mole of them and compare with the UV probe’s 598 kJ mol⁻¹. What does the answer say about why gamma rays sit beyond this chapter’s seats?',
          solution: 'Sol. Convert the tempo first: λ = 10⁻¹² m, so ν = c/λ = 2.998 × 10⁸ ÷ 10⁻¹² = 2.998 × 10²⁰ Hz — the fastest shiver on the ladder, eight orders above visible light. Now, price one coin: E = hν = 6.626 × 10⁻³⁴ × 2.998 × 10²⁰ = 1.987 × 10⁻¹³ J per photon. So, bank the crowd: 1.987 × 10⁻¹³ J × 6.022 × 10²³ lands near 1.2 × 10⁸ kJ mol⁻¹ — about 2 × 10⁵ times the UV probe’s 598 kJ mol⁻¹, hundreds of thousands of times past any bond-breaking mark. So, read the verdict: gamma coins are so rich they do not negotiate with chemistry at all — they strip nuclei and shatter any bond in passing, which is why their biology is radiation damage and their chemistry seat in this chapter stays empty. Hence, the 1 pm photon runs at ν = 2.998 × 10²⁰ Hz and carries E = 1.987 × 10⁻¹³ J, banking about 1.2 × 10⁸ kJ mol⁻¹ per mole — the richest coin on the ladder, roughly 2 × 10⁵ times the UV probe.',
          answer: 'ν = 2.998 × 10²⁰ Hz, E = 1.987 × 10⁻¹³ J per photon, ≈ 1.2 × 10⁸ kJ mol⁻¹ per mole — about 2 × 10⁵ × the 598 kJ mol⁻¹ UV probe' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The photon price law E = hν says what happens when a wave’s frequency is doubled?',
        options: ['the energy of each photon doubles — coins ride the tempo', 'the energy of each photon halves — energy falls as frequency climbs', 'the energy of each photon is unchanged — only brightness changes', 'the energy of each photon quadruples — energy goes as frequency squared', 'nothing measurable — frequency sets color, not energy'],
        answer: 0,
        explain: 'E = hν is a straight proportionality: with h fixed at 6.626 × 10⁻³⁴ J s, doubling ν doubles E per coin, so option A is the law. Option B invented an inverse law that belongs to wavelength, not frequency. Option C confuses the coin price with the coin count — brightness changes coins per second, never the price of one coin. Option D squared the frequency for no reason the equation supports. Option E denies the very link the equation pins: tempo and money are locked together.' },
      { q: 'The sodium streetlight photon, priced through ν = c/λ = 5.09 × 10¹⁴ Hz and E = hν, carries',
        options: ['1.698 × 10⁴ J per photon', '598 kJ per photon', '3.37 × 10⁻¹⁹ J per photon', '6.626 × 10⁻³⁴ J per photon', '2.11 kJ per photon'],
        answer: 2,
        explain: 'Multiply h = 6.626 × 10⁻³⁴ J s by ν = 5.09 × 10¹⁴ Hz and one yellow coin reads 3.37 × 10⁻¹⁹ J, option C. Option A dressed the wavenumber 1.698 × 10⁴ cm⁻¹ in joules it does not wear. Option B is the UV probe’s crowd price, a different rung entirely. Option D is h itself, the per-hertz exchange rate, not a photon’s worth. Option E misconverted the 2.11 eV figure into kilojoules — the honest crowd price is 203 kJ mol⁻¹, and a single coin never carries kilojoules.' },
      { q: 'One mole of the 1 cm microwave probe photons banks',
        options: ['598 kJ mol⁻¹', '11.9 J mol⁻¹', '23.9 kJ mol⁻¹', '203 kJ mol⁻¹', '2.11 eV per mole'],
        answer: 1,
        explain: 'The register pins the 1 cm probe at 11.9 J mol⁻¹ — warming money only, option B. Option A is the 200 nm ultraviolet probe, the richest coin on our chart. Option C is the infrared probe at 5000 nm, a different rung by a factor of about 2,000. Option D is sodium’s yellow at 589 nm. Option E welds an electronvolt tag onto a per-mole phrase that never wears it — 2.11 eV is one sodium photon alone, not a mole of microwave photons.' },
      { q: 'Sodium’s yellow line, written on the spectroscopist’s wavenumber ruler, reads',
        options: ['5.09 × 10¹⁴ cm⁻¹', '589 cm⁻¹', '2.11 × 10⁴ cm⁻¹', '5.00 × 10⁴ cm⁻¹', '1.698 × 10⁴ cm⁻¹'],
        answer: 4,
        explain: 'Flip the wavelength in centimetres: 1 ÷ 5.89 × 10⁻⁵ cm = 1.698 × 10⁴ cm⁻¹, option E — the register’s value and the number every infrared table will use. Option A is the frequency 5.09 × 10¹⁴ Hz wearing the wrong unit. Option B is the bare wavelength number 589 flipped upside down without any unit surgery. Option C swapped the 2.11 eV energy into the ruler’s clothes. Option D is the 200 nm probe’s wavenumber — the UV rung, nearly three times higher than sodium’s.' },
      { q: 'Why does 200 nm ultraviolet burn skin while 1 cm microwave light only warms it?',
        options: ['microwave photons travel slower than UV photons', 'UV photons travel slower, so they linger in the skin', 'both carry the same energy per photon — only the dose differs', 'the microwave probe carries 598 kJ mol⁻¹, plenty to cook bonds gently', 'the 200 nm photon banks 598 kJ mol⁻¹ — past the ~400 kJ mol⁻¹ bond-breaking mark — while the 1 cm photon banks only 11.9 J mol⁻¹'],
        answer: 4,
        explain: 'The honest pricing is option E: 598 kJ mol⁻¹ clears the bond-breaking mark near 400, while 11.9 J mol⁻¹ is tens of thousands of times short — one coin can unfasten bonds, the other can only waggle them. Option A is wrong on physics: all electromagnetic waves travel at the same c. Option B slows the wrong photon and invents a lingering mechanism. Option C denies the see-saw that the whole ladder is built on. Option D mislabels the microwave probe with the UV probe’s price — and cooking bonds gently is not a thing photons do.' },
    ] },
  ],
}
