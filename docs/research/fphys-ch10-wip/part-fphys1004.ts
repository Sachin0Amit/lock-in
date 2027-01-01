import type { Lesson } from '../../../src/data/library/types'

// Seat 10.4 · 'The Electronic Preview' · helper family N (f10N / g10N / fphys10N / *10n)
// — names disjoint from every sibling seat's family (10.1 owns f10K…/t10k…,
//   10.2 owns f10L…/t10l…, 10.3 owns f10M…/t10m…, 10.5 owns f10O…/t10o…,
//   10.6 owns f10P…/t10p…), per the chapter contract in
//   docs/research/fphys-ch10-wip/SPEC_CORE.md.
// Import note: the seat brief's '../../../../src' path climbs above the repo
// root (no src/ exists there); the three-level path below is the one every
// sibling part compiles with and resolves to src/data/library/types.

const f10N = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g10N = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys10N = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t10n = (x: number, y: number, s: string, size = 13, color = f10N.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g10N}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t10np = (x: number, y: number, s: string, size = 13, color = f10N.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g10N}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l10n = (x1: number, y1: number, x2: number, y2: number, color = f10N.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b10n = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c10n = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a10n = (x1: number, y1: number, x2: number, y2: number, color = f10N.ink, w = 1.8, dash = ''): string =>
  l10n(x1, y1, x2, y2, color, w, dash) + c10n(x2, y2, 3.5, color)
export const d10n = (cx: number, cy: number, fill = f10N.orange, r = 4.5): string => c10n(cx, cy, r, fill)

/* Figure 1 geometry — the orbital ladder as five floors: sigma at the bottom
 * (bonded floor), pi above it (the C=C floor), the lone-pair shelf n between
 * pi and the empty pi* landing pad, and the empty sigma* roof on top; four
 * priced jumps listed in a lane on the right, one arrow-icon row each, and a
 * teal verdict strip stating the gap-is-the-price law. */

/* Figure 2 geometry — the transition census as a money ledger: four stacked
 * boxes (sigma→sigma* far UV below ~150 nm; n→sigma* ~150–250 nm; pi→pi*
 * ethene 165 nm at 725 kJ mol⁻¹; n→pi* carbonyl ~285 nm at 420 kJ mol⁻¹),
 * then four qualitative gap bars, widest first, with price pills beside the
 * two priced jumps, and a verdict strip on cheapest-jump-longest-wave. */

/* Figure 3 geometry — the conjugation march on one true 100–500 nm scale:
 * ethene station at 165 nm below the axis, butadiene at 217 nm and
 * beta-carotene at ~450 nm above it, a falling-price arrow 725 → 551 → 266,
 * tick labels every 100 nm, and a verdict strip on the carrot law. */

/* Figure 4 geometry — the absorption band sketch: absorbance against
 * wavelength with a bell-shaped band peaking at a dashed lambda-max drop
 * line, a counting-law panel on the right carrying A = εbc with its unit
 * gloss, and a verdict strip on counting at the fattest point. */

/* Solution figure S1 geometry — the butadiene ledger: three boxes (lambda
 * 217 nm, photon 9.15 × 10⁻¹⁹ J, per mole 551 kJ mol⁻¹) feeding a teal
 * verdict strip carrying the conjugation tax, 725 − 551 = 174 kJ mol⁻¹. */

/* Solution figure S2 geometry — the carotene converter: three boxes (450 nm,
 * photon 4.414 × 10⁻¹⁹ J = 265.8 kJ mol⁻¹) feeding a teal frequency box
 * ν = c/λ = 6.662 × 10¹⁴ Hz. */

export const lessonFphys1004: Lesson = {
  id: 'pchem-electronic-preview',
  number: '10.4',
  title: 'The Electronic Preview',
  concepts: [
    'the orbital ladder: σ and π bonding floors, the n lone-pair shelf, empty π* and σ* floors above — the gap a photon crosses sets its price',
    'the transition census: σ→σ* far UV below ~150 nm, the widest gap; n→σ* ~150–250 nm; π→π* on ethene λmax 165 nm (725 kJ mol⁻¹); n→π* on the carbonyl ~285 nm (420 kJ mol⁻¹), the weakest and longest',
    'the chromophore: the absorption-owning unit — C=C runs π→π*, C=O runs n→π*; an auxochrome shifts the chromophore’s band',
    'the conjugation walk: ethene 165 nm → 1,3-butadiene 217 nm (551 kJ mol⁻¹) → β-carotene’s eleven C=C ~450 nm (~266 kJ mol⁻¹, visible light)',
    'the conjugation law: more conjugation = smaller gap = redder absorption — far-UV colorless becomes visibly colored; the carrot IS the spectrum',
    'UV-vis counting: Beer-Lambert A = εbc read at the λmax — 10.2’s law doing 10.4’s counting',
    'the doorway: orbitals from wave mechanics, symmetry selection rules and term symbols belong to the quantum-chemistry book (qchem-the-dual-register), taught there, never here',
  ],
  objectives: [
    'Name the orbital ladder — σ and π bonding floors, the n lone-pair shelf, the empty π* and σ* floors above — and read a transition’s price straight off the gap it crosses.',
    'Recite the four-jump census with prices: σ→σ* in the far UV below ~150 nm (the widest gap), n→σ* near 150–250 nm, π→π* on ethene at λmax 165 nm (725 kJ mol⁻¹), and n→π* on a carbonyl at about 285 nm (420 kJ mol⁻¹).',
    'Walk the conjugation march — ethene 165 nm to butadiene 217 nm (551 kJ mol⁻¹) to β-carotene near 450 nm (~266 kJ mol⁻¹) — and state the law it proves: more conjugation, smaller gap, redder absorption.',
    'Spot chromophores (C=C running π→π*, C=O running n→π*) and auxochromes, and say what a lone-pair appendage does to a band without owning the absorption itself.',
    'Convert wavelength to photon energy with E = hc/λ and count chromophores in solution with Beer-Lambert A = εbc, always measured at the λmax.',
  ],
  prerequisites: ['pchem-rotational-vibrational-tasters'],
  sources: ['pavia-intro-spectroscopy', 'openstax-chemistry-2e', 'libretexts-spectroscopy-modules'],
  blocks: [
    { kind: 'para', text: 'Tape a paper star to the wall, shine an ordinary lamp on it, and nothing happens. Now borrow the party trick: a small ultraviolet lamp — the blacklight kind — and the same dull star blazes back at you, ghost-bright, as if it had swallowed the dark and turned it into light. Tonic water does it too, in a glass, on the same sort of night. Nothing in that room changed except the light you fed it. The lamp was handing out bigger photons than the ceiling lamp does, and some things in the room could accept them — because those photons are big enough to do something deeper than warm or wiggle. They are big enough to lift an electron. The glow you saw was the receipt: something drank an ultraviolet photon, and paid part of it straight back as visible light. This lesson is about the drinking half of that trick — the biggest photons chemistry usually asks a molecule to accept, and what a molecule has to own before it can accept one.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-10-4-glow.webp', alt: 'a darkened room where a small ultraviolet lamp makes tonic water, paper stars and highlighter markings blaze with an eerie borrowed light', caption: 'under the UV lamp, quiet things blaze — photons big enough to move electrons have found drinkers, and this lesson prices the drink.' },
    { kind: 'para', text: 'Stand the trick on the ladder this chapter has been climbing. Lesson 10.1 read the whole electromagnetic register and gave you the exchange rate: E = hc/λ, so short wavelength means big photon. Lesson 10.2 turned light getting through a sample into a counting law, Beer-Lambert’s A = εbc. Lesson 10.3 let infrared photons nudge molecules — spin them, and stretch and bend their bonds — and those jumps were small change, tens of kJ mol⁻¹. This lesson climbs to the next rung, where the photons stop nudging and start evicting. An ultraviolet or visible photon carries enough energy to move an ELECTRON — not the bond, the electron — from an orbital it lives in up to an orbital it is normally forbidden to visit. Chemists call that an electronic transition, and it is the jump behind every color you have ever seen a solution show. Four such jumps carry almost all of practical chemistry, and this lesson prices each one.' },
    { kind: 'heading', text: 'The Orbital Ladder: Five Floors and the Rules of the House' },
    { kind: 'para', text: 'Picture a molecule as a small tower, and the electrons as tenants. Each tenant must live on one of the tower’s floors — the floors are the orbitals, the standing patterns quantum mechanics allows. The ground floor is the sigma floor, written σ: electrons there sit between two atoms, head-on, doing the day-to day work of holding the bond together. Above it lies the pi floor, written π, a floor built where two p orbitals meet side-on — the extra floor a double bond owns. On a landing between floors you find the lone pairs: electrons that belong to one atom and no bond. They have a shelf of their own, called n for non-bonding, and the shelf sits above π. And above all the occupied floors, the tower keeps two empty storeys that nobody lives in: π* and σ*, read as pi-star and sigma-star. The star is the name of the game — star floors are antibonding, rooms where an electron, if it ever moved in, would actively push the bond apart.' },
    { kind: 'para', text: 'Why should an empty floor matter to you? Because absorption is tenancy change. Shine light on the tower and a photon may lift one tenant from a full floor up to an empty one. It cannot park the tenant in an already-full room — one floor, one electron pair, and the house rules are strict. So the jumps that matter always run from an occupied floor (σ, π or n) up to an empty one (π* or σ*), and the photon’s energy must match the climb. That is the whole trade: gap size sets the fee, and the fee is carried by one whole photon — not half, not two, one. Give a tenant more energy than the climb needs and the spare has nowhere good to go; give less and the lift simply does not happen. The molecule is a picky customer, and its pickiness is what makes spectra readable.' },
    { kind: 'para', text: 'Now attach the exchange rate from 10.1: E = hc/λ, with h = 6.626 × 10⁻³⁴ J s and c = 2.998 × 10⁸ m s⁻¹. A wide gap demands a big photon, and a big photon is a short wavelength. A narrow gap accepts a small photon, a long wavelength. So every climb on the ladder has a wavelength address, and that address is what an ultraviolet-visible spectrometer records. The trick of this whole lesson is to keep two pictures glued together: the ladder picture, where jumps go floor to floor, and the spectrum picture, where jumps appear as bands at wavelengths. Once glued, you can read a spectrum backwards — from the wavelength where a molecule drinks most, to the size of the gap inside it, to the floors involved.' },
    { kind: 'para', text: 'One honest boundary before the census. The very widest gaps of all — the deep ultraviolet below about 150 nm — are also the jumps every molecule with σ electrons can make, and air itself is full of σ bonds. Oxygen and nitrogen drink there too, so the air goes opaque and ordinary instruments cannot see through it. Working below about 150 nm means pumping the air out and working in a vacuum, which is why practical ultraviolet-visible work starts above that wall. It also explains something you have quietly known all along: an alkane like hexane looks perfectly transparent, invisible to the ultraviolet lamps in a teaching lab. It is not silent. Its only tenants are σ electrons, and its only jumps are buried beyond the wall, at wavelengths no bench-top lamp reaches and no air transmits.' },
    { kind: 'heading', text: 'The Transition Census: Four Jumps, Four Prices' },
    { kind: 'para', text: 'Almost every electronic jump you will meet in a working lab is one of four, and the four differ only in which floors they connect. The census below is worth learning like a bus timetable, because it tells you where a molecule will drink before you ever run the spectrum. First jump: σ → σ*, ground floor to roof. It crosses the entire tower, so it is the widest gap on the ladder and demands the biggest photons — far-ultraviolet light below about 150 nm. Every molecule has σ electrons, so every molecule absorbs there somewhere; but the region sits beyond the air wall, out of everyday sight, which is exactly why molecules full of nothing but σ bonds pass as transparent. The widest gap is real, but it lives where nobody easy can watch.' },
    { kind: 'para', text: 'Second jump: n → σ*. A lone pair — an electron on the non-bonding shelf, already partway up the tower — makes the climb to the σ* roof. Because the shelf starts higher than the σ floor, the gap is narrower and the fee is smaller: bands in the neighborhood of 150–250 nm. This is the jump that lone pairs buy for a molecule. Hang an –OH, an –NH₂ or a halogen onto an otherwise dull chain, and you have installed lone pairs — new tenants on the n shelf — and the molecule gains an absorption it never had. Chemists reach for this jump when they want to understand why simple molecules with hetero atoms start drinking ultraviolet light that their hydrocarbon cousins ignore. It is the first sign that where electrons sit matters as much as how many there are.' },
    { kind: 'para', text: 'Third jump: π → π*, and with it the star of the census. A double bond’s π electrons climb to the empty π* floor — the shortest, most famous climb in organic chemistry. The reference point is ethene, the simplest alkene, with one bare C=C: it drinks hardest at λmax 165 nm. Convert that wavelength at the 10.1 exchange rate and one mole of those photons costs 725 kJ mol⁻¹ — bond-breaking scale, deep ultraviolet, far beyond your eye. Every C=C in every molecule you will ever meet owns this jump. The double bond is doing the absorbing, and it does the absorbing through its π electrons, so the double bond deserves the name chemists give such units — but the name arrives properly in a moment, after the fourth jump takes its place in the table.' },
    { kind: 'para', text: 'Fourth jump: n → π*, the cheapest climb in the whole census. A lone pair on the shelf hops sideways and up to the π* floor — a small gap, because the shelf and the π* landing pad sit close. Its home is the carbonyl, C=O: the oxygen owns lone pairs and the bond owns a π* floor, so the carbonyl offers the n → π* jump at about 285 nm, a photon worth 420 kJ mol⁻¹. Notice what the price says. Of the four jumps, this one needs the least energy and so drinks the longest wavelength — the weakest and the longest of the census, and the reason the carbonyl, not the C=C, is often the first thing an ultraviolet spectrum of an organic molecule admits to. Weakest is not worthless: the cheapest jump is the one nearest your measuring window, and chemistry leans on it constantly.' },
    { kind: 'para', text: 'Set the four in a line and a rule appears, the census’s quiet gift: the wider the gap, the deeper the ultraviolet; the narrower the gap, the closer the band drifts toward the visible. σ → σ* below about 150 nm; n → σ* near 150–250 nm; π → π* on ethene at 165 nm with 725 kJ mol⁻¹; n → π* on the carbonyl near 285 nm with 420 kJ mol⁻¹. Four floors, four fees, one ladder. And the rule carries a promise with it: anything that narrows those gaps further would march the bands toward longer wavelengths and into plain sight. That promise is the conjugation walk, and it is the best walk in this chapter — it ends at a carrot.' },
    { kind: 'heading', text: 'The Conjugation Walk: The Carrot Is the Spectrum' },
    { kind: 'para', text: 'Take two double bonds and instead of stacking them separately, chain them shoulder to shoulder: C=C–C=C, single bond between the doubles. Chemists call that arrangement conjugation — alternating double and single links, a ladder of π floors bolted together. Something wonderful happens to the tower. The π floors of the two units interact and split into a pair of new floors, one pushed a little below the old level and one a little above, and the gap from the highest occupied floor to the lowest empty floor SHRINKS. The tenants now have roomier arrangements and shorter climbs. A narrower gap is a cheaper photon, and a cheaper photon is a longer wavelength. Conjugation does not add tenants; it renovates the staircase.' },
    { kind: 'para', text: 'Now walk the ladder three rungs deep, and watch the price fall. Ethene, one bare C=C: λmax 165 nm, photon 725 kJ mol⁻¹, deep ultraviolet, invisible to any eye. Add the second double bond — 1,3-butadiene, two conjugated C=C: λmax moves out to 217 nm and the photon falls to 551 kJ mol⁻¹. The conjugation tax is real and countable: 725 − 551 = 174 kJ mol⁻¹ cheaper, a discount the second double bond hands out just for lining up. Keep chaining and the march continues rung by rung, each added conjugated C=C narrowing the gap a little more, until the biggest, boldest example on the shelf: β-carotene, the orange of the carrot, with ELEVEN conjugated double bonds. Its λmax has marched clean out of the ultraviolet to about 450 nm, where the photon is down to roughly 266 kJ mol⁻¹ — visible light, blue-country light, light your eye can see.' },
    { kind: 'para', text: 'Stop and look at the carrot, because the carrot IS the spectrum. β-carotene drinks near 450 nm; the light it refuses — the orange and red it lets pass — is the color the eye receives, and so the vegetable wears the complement of its own absorption. A molecule with one bare C=C does the same trick, but at 165 nm, and no eye can follow it there: to the eye it is simply colorless. Conjugation did not teach β-carotene a new kind of jump. It runs the same π → π* as ethene, on the same floors. Conjugation only narrowed the gap until the jump’s price fell from 725 down to about 266 kJ mol⁻¹, down out of the far ultraviolet into the visible window. Far-UV colorless became visibly colored, with nothing added but twelve more aligned double bonds and eleven rungs of walk. Lesson 10.6 will make the absorbed-versus-seen trade formal; here, take it as the walk’s receipts.' },
    { kind: 'para', text: 'The walk also teaches restraint, and the restraint is useful. The march from one double bond to two moves the band a long way — 52 nm in the walk — and the fall in price is steep. Marching on, each further conjugated C=C narrows the gap a little less dramatically; the rungs shorten as the ladder compresses. That is why the register of chromophores is full of small conjugated units with bands in the 200–300 nm country, and why truly deep color demands long chains — carotene’s eleven, not three. When you meet a molecule with intense color, you now know what to suspect: a long conjugated ladder. When you meet a colorless molecule with a carbonyl, you know that too: its cheapest jump, n → π* near 285 nm, is still short of the eye’s window. The ladder explains both, with one law.' },
    { kind: 'heading', text: 'Counting Chromophores: Beer-Lambert at the λmax' },
    { kind: 'para', text: 'So far the lesson has priced jumps. Now it counts them — and the counter is not new. Lesson 10.2 built the law that turns light-through-a-sample into concentration: the Beer-Lambert law, A = εbc. Absorbance A is what the meter logs. The path length b is the width of the cuvette, in cm, usually 1.00. The concentration c is what you usually want, in mol L⁻¹. And ε, the molar absorptivity in L mol⁻¹ cm⁻¹, is the molecule’s own drinking strength — how greedily one mole per litre of it drinks at a given wavelength. Ultraviolet-visible spectroscopy is Beer-Lambert counting pointed at chromophores: pick the wavelength, read the absorbance, and the concentration falls out of a division. The law did not change between lessons; only the tenants did. 10.2’s law is doing 10.4’s counting.' },
    { kind: 'para', text: 'One refinement matters enough to name, and it is the λmax. ε is not a fixed number per molecule — it varies with wavelength, because the band’s shape is part of the physics. An electronic jump never appears as a single razor line; the climb rides together with smaller wiggles (the vibrational tasters of 10.3, still very much alive), so the absorption smears into a band with a fattest point. The wavelength of that fattest point is the λmax, the band’s peak address. At the λmax the molecule drinks hardest, ε is largest, and — the practical prize — ε changes most slowly with a small slip in wavelength. So the counting convention is: set the instrument to the chromophore’s λmax, read A there, and divide by the ε quoted at that same λmax. Measure at a band’s shoulder and a small error in wavelength costs you a big error in ε; measure at the peak and the same slip costs nearly nothing.' },
    { kind: 'para', text: 'The full recipe is short enough to carry in a pocket. Identify the chromophore and pick its census band — a C=O’s n → π* near 285 nm, a conjugated C=C’s π → π* wherever the walk has carried it. Dilute the sample until the reading sits in the honest working window 10.2 mapped, where absorbance stays moderate and the law stays straight. Zero the instrument against the solvent, read A at the λmax, and compute c = A/(εb). The units cancel on inspection — L mol⁻¹ cm⁻¹ times cm times mol L⁻¹ leaves a pure number — which is the quiet way the law proves it has no loose ends. Every concentration you will ever read off a UV-vis spectrum walks this recipe, and every ε it borrows was itself measured at somebody’s λmax. The census names the band; Beer-Lambert counts it.' },
    { kind: 'heading', text: 'The Doorway: What This Lesson Deliberately Does Not Teach' },
    { kind: 'para', text: 'This lesson stops where it stops, on purpose. Behind the ladder there is a deeper register: why orbitals have these shapes and energies at all, why some jumps are allowed and others are forbidden by symmetry, why spectra carry fine structure with names like term symbols. That register belongs to the quantum-chemistry book, and the honest signpost points to its lesson qchem-the-dual-register. Trying to teach orbitals from wave mechanics, symmetry selection rules and term symbols here — in a lesson whose job is to price four jumps and count chromophores — would buy depth at the cost of the one thing a preview owes you: a working map you can carry tomorrow. The doorway stays a doorway. It is marked, it is real, and it will still be there when you want the machinery.' },
    { kind: 'para', text: 'What the preview buys you is already a working toolkit. You can read an ultraviolet-visible band’s address and translate it into a gap, and the gap into floors. You can look at a structure and name its chromophores — C=C running π → π*, C=O running n → π* — and predict which of the two an ordinary instrument will meet first. You can look at a conjugated chain and know, before any measurement, that the λmax marches red as the chain grows, and why a carrot is orange while hexane is invisible. And you can count any of it with Beer-Lambert at the λmax. Four jumps, one walk, one counting law: that is the census, and it is the register the next lessons — the characterisation census and the color ledger — will reach back for.' },
    { kind: 'para', text: 'Close the loop where it opened. The paper star blazed because a UV photon was big enough to promote an electron, and the promoted electron paid its fee back as visible light on the way down. The drinking step you now price exactly: the photon had to match a gap between floors, one of the census’s four jumps. The tonic glass glowed the same way. Nothing about the trick required magic — it required floors, gaps, and photons that match. That is the electronic preview: the biggest photons in ordinary chemistry, four priced jumps, and a walk that carries the deepest ultraviolet all the way out to a carrot’s orange. The exercises below run the prices and the counting; the quiz asks for the census itself.' },
    { kind: 'callout', tone: 'definition', title: 'The electronic transition, defined', text: 'An ELECTRONIC TRANSITION is the absorption of a photon whose energy matches the gap between an occupied molecular orbital (the bonding σ or π levels, or a non-bonding n pair) and an empty antibonding orbital (π* or σ*), promoting one electron from the lower floor to the upper one. The four census jumps, priced: σ → σ* spans the widest gap and lives in the far ultraviolet below about 150 nm; n → σ* runs near 150–250 nm; π → π* on ethene peaks at λmax 165 nm, a photon of 725 kJ mol⁻¹; n → π* on a carbonyl peaks near 285 nm, a photon of 420 kJ mol⁻¹ — the weakest and longest-wavelength jump of the four. In five-year-old words: the electrons live on floors, and the empty floors upstairs are the only rooms left to move into. A photon is the exact lift fee for one climb. Big climb, big fee, short wavelength. Small climb, small fee, long wavelength. The molecule will not pay a wrong-sized fee, and that pickiness is why spectra are so tellable.' },
    { kind: 'callout', tone: 'definition', title: 'Chromophore and auxochrome, defined', text: 'A CHROMOPHORE is the covalently bonded group that owns a molecule’s ultraviolet-visible absorption — the unit in which the absorbing electrons actually live. The two workhorses are the C=C chromophore, which absorbs through the π → π* jump (ethene, λmax 165 nm), and the C=O chromophore, which carries both π → π* and its signature n → π* jump near 285 nm. An AUXOCHROME is a saturated appendage carrying lone pairs — an –OH, –NH₂ or halogen-type neighbor — which shifts the chromophore’s band (and often deepens it) without itself owning the absorption. In five-year-old words: the chromophore is the singer; the auxochrome is the costume. The singer owns the song — the jump and its price. The costume changes how the song sits — nudging the band to a new wavelength address — but a costume never sings. When a spectrum surprises you, ask first which group owns the jump, and second what it is wearing.' },
    { kind: 'callout', tone: 'definition', title: 'Beer-Lambert counting at the λmax, defined', text: 'The BEER-LAMBERT LAW, A = εbc, converts the absorbance A a spectrometer reads into the concentration c of an absorber in solution, given the path length b in cm and the molar absorptivity ε in L mol⁻¹ cm⁻¹ — the absorber’s drinking strength at a stated wavelength. Because ε varies with wavelength, the law’s working convention is to measure at the λMAX, the peak of the absorption band, where ε is largest and least sensitive to a small wavelength slip; the concentration then reads straight out as c = A/(εb). The units cancel: L mol⁻¹ cm⁻¹ × cm × mol L⁻¹ is dimensionless, as an absorbance must be. In five-year-old words: the darker the drink, the more of the coloring stuff is in it — but you must compare glasses of the same width and check the color at its strongest point, where the reading is honest. The λmax is the strongest point, and 10.2’s law is the counter that 10.4 points at chromophores.' },
    { kind: 'terms', items: [
      { term: 'electronic transition', def: 'a photon-promoted jump of an electron from an occupied orbital (σ, π or n) to an empty antibonding one (π* or σ*); the whole photon’s energy must match the gap, and the four census jumps carry nearly all of practical UV-vis.' },
      { term: 'orbital floors (σ, π, n)', def: 'the tenant levels of a molecule: the σ bonding floor from head-on overlap, the π floor from side-on overlap in double bonds, and the n shelf where lone pairs sit above π but below the empty floors.' },
      { term: 'antibonding floors (π*, σ*)', def: 'the empty upper storeys, starred because occupancy works against the bond; absorption is possible only because these vacancies exist to receive the promoted electron.' },
      { term: 'σ → σ* transition', def: 'ground floor to roof — the widest gap of the census, living in the far UV below about 150 nm where air itself is opaque; why all-σ molecules like alkanes pass as transparent.' },
      { term: 'n → σ* transition', def: 'a lone pair climbing to the σ* roof at a discount: bands near 150–250 nm, opened whenever lone-pair tenants (–OH, –NH₂, halogen) are installed on an otherwise σ-only skeleton.' },
      { term: 'π → π* transition', def: 'the double bond’s own jump, π floor to π* floor; ethene, the bare C=C reference, peaks at λmax 165 nm — 725 kJ mol⁻¹ per mole of photons, deep ultraviolet.' },
      { term: 'n → π* transition', def: 'the carbonyl’s signature hop, lone pair to π* pad at about 285 nm and 420 kJ mol⁻¹ — the weakest and longest-wavelength jump of the census, and the nearest one to the working window.' },
      { term: 'chromophore', def: 'the absorption-owning unit of a molecule: C=C runs π → π*, C=O runs n → π*; name it first, because the band’s address belongs to it, not to the molecule as a whole.' },
      { term: 'auxochrome', def: 'a lone-pair-carrying appendage (–OH, –NH₂, halogen type) hooked onto a chromophore; it shifts the band’s wavelength address and often deepens it, but never becomes the absorber itself.' },
      { term: 'conjugation', def: 'double and single bonds chained shoulder to shoulder, so the π floors interact and split; each added conjugated C=C narrows the gap — ethene 165 nm to butadiene 217 nm (551 kJ mol⁻¹) to β-carotene’s eleven C=C near 450 nm (~266 kJ mol⁻¹, visible).' },
      { term: 'λmax', def: 'the wavelength of a band’s fattest point, where the chromophore drinks hardest and ε is steadiest; the only address at which honest Beer-Lambert counting is done.' },
      { term: 'Beer-Lambert counting', def: 'A = εbc with ε in L mol⁻¹ cm⁻¹, b in cm, c in mol L⁻¹ — read A at the λmax, then c = A/(εb); 10.2’s law doing 10.4’s counting on chromophores.' },
    ] },
    { kind: 'table', caption: 'the transition census — four jumps from floor to floor, priced in wavelength and photon energy (Pavia / OpenStax / LibreTexts registers)', head: ['transition', 'floors crossed', 'band address', 'photon price', 'who wears it'], rows: [
      ['σ → σ*', 'bonding floor → σ* roof', 'far UV, below about 150 nm', 'the widest gap — biggest photons', 'every σ-bonded molecule; beyond the air wall, so alkanes look transparent'],
      ['n → σ*', 'lone-pair shelf → σ* roof', 'about 150–250 nm', 'a discount for starting halfway up', 'molecules with lone pairs — –OH, –NH₂, halogen tenants'],
      ['π → π*', 'π floor → π* floor', 'ethene λmax 165 nm', '725 kJ mol⁻¹', 'the bare C=C chromophore, deep ultraviolet'],
      ['n → π*', 'lone-pair shelf → π* pad', 'carbonyl, about 285 nm', '420 kJ mol⁻¹', 'the C=O chromophore — the weakest, longest jump'],
      ['π → π*, conjugated', 'two C=C in a row', '1,3-butadiene λmax 217 nm', '551 kJ mol⁻¹', 'the walk’s second rung — 174 kJ mol⁻¹ cheaper than ethene'],
      ['π → π*, eleven C=C', 'β-carotene’s compressed ladder', 'about 450 nm — visible light', 'about 266 kJ mol⁻¹', 'the carrot itself — far-UV colorless become visibly colored'],
    ] },
    { kind: 'para', text: 'The first figure below the table draws the whole ladder, and it deserves a slow look before the ledger walk. Five floors run across the left: the σ ground floor at the bottom, the π floor above it, the n lone-pair shelf in the middle country, and the two empty storeys — π* and σ* — near the roof. Four priced jumps stand in the lane on the right, each drawn from its starting shelf to its landing floor with its census address beside it. Read the arrows top to bottom and you have read the lesson so far: the widest climb charges the deepest ultraviolet, and every step the starting tenant begins higher — σ to n to π — shortens the gap and lengthens the wave.' },
    { kind: 'figure', caption: 'the orbital ladder: σ and π floors with the n shelf between, empty π* and σ* storeys above, and the four census jumps priced in the lane on the right.', svg: fphys10N(680, 490, 'The orbital ladder: five floors from sigma at the bottom, pi, the lone pair shelf n, and empty pi star and sigma star storeys above; four priced jumps listed to the right, sigma to sigma star below about 150 nanometres, n to sigma star about 150 to 250, pi to pi star ethene 165 nanometres 725 kJ per mol, n to pi star about 285 nanometres 420 kJ per mol', [
      t10n(340, 24, 'the orbital ladder — four jumps, four prices', 15, f10N.ink, 'middle', '700'),
      l10n(70, 82, 70, 388, f10N.ink, 1.8),
      a10n(70, 130, 70, 92, f10N.ink, 1.8),
      t10n(70, 68, 'energy', 11, f10N.ink, 'middle'),
      l10n(90, 110, 330, 110, f10N.red, 4),
      t10n(94, 100, 'σ* — the empty roof', 11.5, f10N.red, 'start', '700'),
      l10n(90, 175, 330, 175, f10N.orange, 4),
      t10n(94, 165, 'π* — empty landing pad', 11.5, f10N.orange, 'start', '700'),
      l10n(90, 245, 330, 245, f10N.amber, 4),
      t10n(94, 235, 'n — the lone-pair shelf', 11.5, f10N.amber, 'start', '700'),
      l10n(90, 315, 330, 315, f10N.teal, 4),
      t10n(94, 305, 'π — the C=C floor', 11.5, f10N.tealInk, 'start', '700'),
      l10n(90, 385, 330, 385, f10N.green, 4),
      t10n(94, 375, 'σ — the bonded floor', 11.5, f10N.green, 'start', '700'),
      l10n(348, 136, 372, 136, f10N.red, 3), l10n(348, 104, 372, 104, f10N.red, 3), a10n(360, 136, 360, 106, f10N.red, 2.2),
      t10n(384, 112, 'σ → σ* · far UV, below ~150 nm', 12, f10N.red, 'start', '700'),
      t10n(384, 130, 'the widest gap — everything drinks there', 10.5, f10N.ink, 'start'),
      l10n(348, 211, 372, 211, f10N.amber, 3), l10n(348, 179, 372, 179, f10N.red, 3), a10n(360, 211, 360, 181, f10N.amber, 2.2),
      t10n(384, 187, 'n → σ* · about 150–250 nm', 12, f10N.amber, 'start', '700'),
      t10n(384, 205, 'a lone pair buys the roof at a discount', 10.5, f10N.ink, 'start'),
      l10n(348, 281, 372, 281, f10N.teal, 3), l10n(348, 249, 372, 249, f10N.orange, 3), a10n(360, 281, 360, 251, f10N.teal, 2.2),
      t10n(384, 257, 'π → π* · ethene λmax 165 nm', 12, f10N.tealInk, 'start', '700'),
      t10n(384, 275, '725 kJ mol⁻¹ — the C=C jump', 10.5, f10N.ink, 'start'),
      l10n(348, 361, 372, 361, f10N.orange, 3), l10n(348, 329, 372, 329, f10N.orange, 3), a10n(360, 361, 360, 331, f10N.orange, 2.2),
      t10n(384, 331, 'n → π* · ~285 nm · 420 kJ mol⁻¹', 12, f10N.orange, 'start', '700'),
      t10n(384, 349, 'the weakest, longest jump — the C=O mark', 10.5, f10N.ink, 'start'),
      b10n(40, 416, 600, 54, f10N.panel, f10N.teal, 8),
      t10n(340, 438, 'gap size is the price — wide gap, short wave, big photon', 12.5, f10N.ink, 'middle', '700'),
      t10n(340, 456, 'the ladder compresses under conjugation — the walk comes next', 11.5, f10N.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The second figure turns the census into money, because the prices deserve to be seen as prices. Four ledger boxes carry the four jumps in descending order of ambition: the σ → σ* jump that crosses the whole tower, the n → σ* jump the lone pairs buy at a discount, the π → π* jump of the C=C chromophore with ethene’s 165 nm and 725 kJ mol⁻¹, and the carbonyl’s n → π* mark near 285 nm and 420 kJ mol⁻¹. Beneath the ledger, four bars compare the gaps themselves, widest first, with the two priced jumps carrying their price pills. The bars fall as the boxes fall — and the falling direction is the chapter’s steering wheel: every chemistry that narrows gaps drives every band to the right, toward longer wavelengths and the visible.' },
    { kind: 'figure', caption: 'the transition census as a ledger and gap bars: four jumps from the widest (σ → σ*, far UV) to the narrowest (n → π*, ~285 nm), with the priced jumps carrying 725 and 420 kJ mol⁻¹.', svg: fphys10N(680, 480, 'The transition census ledger: four boxes for sigma to sigma star far UV below about 150 nanometres, n to sigma star about 150 to 250 nanometres, pi to pi star ethene 165 nanometres 725 kJ per mol, n to pi star carbonyl about 285 nanometres 420 kJ per mol; four gap bars widest to narrowest with price pills; verdict strip on cheapest jump longest wave', [
      t10n(340, 24, 'the transition census — four jumps priced like money', 15, f10N.ink, 'middle', '700'),
      b10n(40, 42, 600, 52, f10N.white, f10N.sep, 8),
      t10n(340, 62, 'σ → σ* — far UV, below about 150 nm', 13, f10N.ink, 'middle', '700'),
      t10n(340, 82, 'the widest gap: every σ bond drinks, air goes opaque', 11.5, f10N.tealInk, 'middle'),
      a10n(340, 98, 340, 110, f10N.ink, 2),
      b10n(40, 114, 600, 52, f10N.white, f10N.sep, 8),
      t10n(340, 134, 'n → σ* — about 150–250 nm', 13, f10N.ink, 'middle', '700'),
      t10n(340, 154, 'lone pairs open a cheaper route to the same roof', 11.5, f10N.tealInk, 'middle'),
      a10n(340, 170, 340, 182, f10N.ink, 2),
      b10n(40, 186, 600, 52, f10N.panel, f10N.amber, 8),
      t10n(340, 206, 'π → π* — the C=C chromophore, ethene λmax 165 nm', 13, f10N.ink, 'middle', '700'),
      t10n(340, 226, 'photon 725 kJ mol⁻¹ — bond-breaking scale', 11.5, f10N.tealInk, 'middle'),
      a10n(340, 242, 340, 254, f10N.ink, 2),
      b10n(40, 258, 600, 52, f10N.panel, f10N.teal, 8),
      t10n(340, 278, 'n → π* — the C=O chromophore, about 285 nm', 13, f10N.ink, 'middle', '700'),
      t10n(340, 298, 'photon 420 kJ mol⁻¹ — the weakest and longest', 11.5, f10N.tealInk, 'middle'),
      l10n(150, 322, 150, 402, f10N.ink, 1.5),
      b10n(150, 324, 300, 14, f10N.red, f10N.red, 4),
      t10n(144, 335, 'σ → σ*', 11.5, f10N.red, 'end', '700'),
      b10n(150, 344, 232, 14, f10N.amber, f10N.amber, 4),
      t10n(144, 355, 'n → σ*', 11.5, f10N.amber, 'end', '700'),
      b10n(150, 364, 172, 14, f10N.teal, f10N.teal, 4),
      t10n(144, 375, 'π → π*', 11.5, f10N.tealInk, 'end', '700'),
      t10n(330, 375, '725 kJ mol⁻¹', 11, f10N.ink, 'start', '700'),
      b10n(150, 384, 118, 14, f10N.orange, f10N.orange, 4),
      t10n(144, 395, 'n → π*', 11.5, f10N.orange, 'end', '700'),
      t10n(276, 395, '420 kJ mol⁻¹', 11, f10N.ink, 'start', '700'),
      t10n(150, 414, 'gap bars, widest first — wider gap means shorter λ, bigger photon', 10.5, f10N.tealInk, 'start'),
      b10n(40, 424, 600, 44, f10N.panel, f10N.amber, 8),
      t10n(340, 442, 'four jumps, four prices — the census is the map a UV-vis spectrum walks', 12, f10N.ink, 'middle', '700'),
      t10n(340, 458, 'cheapest jump is longest wave — the law the conjugation walk rides', 11, f10N.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The third figure is the walk itself, drawn on one honest wavelength scale from 100 to 500 nm so the march cannot cheat. Ethene stands at 165 nm, deep in the ultraviolet, wearing its 725 kJ mol⁻¹ price. Butadiene, two double bonds conjugated into one ladder, has moved to 217 nm at 551 kJ mol⁻¹ — the conjugation tax already paid. And β-carotene, eleven conjugated C=C units long, stands at about 450 nm with roughly 266 kJ mol⁻¹ — clean across the visible border, inside light your own eye carries. The falling-price arrow above the stations says the law out loud: 725, 551, 266, always down as the chain grows. This one figure is the reason a carrot is orange and hexane is nothing at all.' },
    { kind: 'figure', caption: 'the conjugation march on a true 100–500 nm scale: ethene 165 nm (725 kJ mol⁻¹), butadiene 217 nm (551), β-carotene ~450 nm (~266) — the price falls as the ladder grows.', svg: fphys10N(680, 478, 'The conjugation march on a wavelength scale from 100 to 500 nanometres: ethene at 165 nanometres below the axis priced 725 kJ per mol, 1,3-butadiene at 217 nanometres priced 551, beta-carotene at about 450 nanometres priced about 266 in visible light; a falling-price arrow from 725 to 551 to 266; verdict strip on the carrot law', [
      t10n(340, 24, 'the conjugation march — more C=C, smaller gap, redder light', 15, f10N.ink, 'middle', '700'),
      t10n(340, 108, 'prices fall: 725 → 551 → 266 kJ mol⁻¹', 12, f10N.amber, 'middle', '700'),
      a10n(200, 114, 480, 114, f10N.amber, 2),
      l10n(220, 90, 220, 320, f10N.faint, 1), l10n(360, 90, 360, 320, f10N.faint, 1), l10n(500, 90, 500, 320, f10N.faint, 1), l10n(640, 90, 640, 320, f10N.faint, 1),
      t10n(570, 130, 'β-carotene — eleven C=C', 12, f10N.tealInk, 'middle', '700'),
      t10n(570, 148, '~450 nm — visible light', 11.5, f10N.ink, 'middle', '700'),
      t10n(570, 166, '~266 kJ mol⁻¹', 11.5, f10N.ink, 'middle', '700'),
      l10n(570, 172, 570, 314, f10N.teal, 1.5, '5 4'),
      t10n(244, 240, '1,3-butadiene — two C=C', 12, f10N.tealInk, 'middle', '700'),
      t10n(244, 258, 'λmax 217 nm', 11.5, f10N.ink, 'middle', '700'),
      t10n(244, 276, '551 kJ mol⁻¹', 11.5, f10N.ink, 'middle', '700'),
      l10n(244, 282, 244, 314, f10N.teal, 1.5, '5 4'),
      l10n(80, 320, 640, 320, f10N.ink, 1.8),
      t10n(80, 306, '← shorter λ', 10.5, f10N.tealInk, 'middle'),
      t10n(636, 306, 'longer λ →', 10.5, f10N.tealInk, 'middle'),
      d10n(171, 320, f10N.teal, 5), d10n(244, 320, f10N.teal, 5), d10n(570, 320, f10N.teal, 5),
      t10n(100, 340, '100 nm', 10.5, f10N.ink, 'middle'), t10n(220, 340, '200 nm', 10.5, f10N.ink, 'middle'), t10n(360, 340, '300 nm', 10.5, f10N.ink, 'middle'), t10n(500, 340, '400 nm', 10.5, f10N.ink, 'middle'), t10n(632, 340, '500 nm', 10.5, f10N.ink, 'middle'),
      l10n(171, 326, 171, 350, f10N.teal, 1.5, '5 4'),
      t10n(171, 364, 'ethene — one C=C', 12, f10N.tealInk, 'middle', '700'),
      t10n(171, 382, 'λmax 165 nm', 11.5, f10N.ink, 'middle', '700'),
      t10n(171, 400, '725 kJ mol⁻¹', 11.5, f10N.ink, 'middle', '700'),
      b10n(40, 416, 600, 50, f10N.panel, f10N.teal, 8),
      t10n(340, 436, 'more conjugation = smaller gap = redder absorption', 12.5, f10N.ink, 'middle', '700'),
      t10n(340, 454, 'far-UV colorless becomes visibly colored — the carrot IS the spectrum', 11.5, f10N.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The fourth figure closes the lesson’s loop between floors and meters. On the left, an absorption band drawn the way instruments actually meet it: not a single line but a hill, rising and falling across a stretch of wavelengths, because the electronic climb rides with the smaller vibrational wiggles of 10.3. Its fattest point is marked with the dashed drop line and named — the λmax, the address at which ε is biggest and steadiest. On the right sits the counting law itself, A = εbc, with each symbol glossed in its own units and the cancellation shown. Put the halves together and the instrument’s routine appears: aim at the λmax, read A, divide by ε and b, and the concentration is yours.' },
    { kind: 'figure', caption: 'the absorption band and the counting law: a bell-shaped band with its λmax marked, and A = εbc glossed unit by unit — count at the fattest point of the band.', svg: fphys10N(680, 452, 'An absorption band sketch: absorbance on the vertical against wavelength, a bell-shaped band peaking at a dashed lambda max drop line; on the right a counting law panel with A equals epsilon b c and unit glosses; verdict strip on counting at the lambda max', [
      t10n(340, 24, 'the absorption band — counting at the λmax', 15, f10N.ink, 'middle', '700'),
      l10n(90, 100, 90, 340, f10N.ink, 1.8),
      l10n(90, 340, 380, 340, f10N.ink, 1.8),
      t10n(64, 104, 'A', 12, f10N.ink, 'middle', '700'),
      t10n(96, 358, 'shorter λ', 10.5, f10N.ink, 'middle'),
      t10n(374, 358, 'longer λ', 10.5, f10N.ink, 'middle'),
      t10n(235, 378, 'wavelength →', 11, f10N.ink, 'middle'),
      `<path d="M 110 332 C 150 300, 190 190, 250 142 C 310 190, 350 300, 372 326" stroke="${f10N.orange}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      l10n(250, 142, 250, 340, f10N.teal, 1.5, '5 4'),
      d10n(250, 142, f10N.teal, 4.5),
      t10n(250, 126, 'λmax', 12, f10N.tealInk, 'middle', '700'),
      t10n(180, 196, 'the band — the', 10.5, f10N.orange, 'middle'),
      t10n(180, 212, 'chromophore’s drink', 10.5, f10N.orange, 'middle'),
      b10n(420, 66, 222, 268, f10N.white, f10N.sep, 8),
      t10n(531, 98, 'A = ε b c', 16, f10N.ink, 'middle', '700'),
      t10n(440, 132, 'ε — molar absorptivity', 10.5, f10N.ink, 'start'),
      t10n(440, 150, 'in L mol⁻¹ cm⁻¹,', 10.5, f10N.ink, 'start'),
      t10n(440, 168, 'quoted at the λmax', 10.5, f10N.ink, 'start'),
      t10n(440, 196, 'b — path length, cm', 10.5, f10N.ink, 'start'),
      t10n(440, 224, 'c — concentration,', 10.5, f10N.ink, 'start'),
      t10n(440, 242, 'mol L⁻¹', 10.5, f10N.ink, 'start'),
      t10n(440, 270, 'units cancel:', 10.5, f10N.tealInk, 'start', '700'),
      t10n(440, 288, 'a pure number — A', 10.5, f10N.tealInk, 'start'),
      b10n(40, 392, 600, 44, f10N.panel, f10N.teal, 8),
      t10n(340, 410, '10.2’s law doing 10.4’s counting — read A at the λmax, then c = A/(εb)', 12, f10N.ink, 'middle', '700'),
      t10n(340, 426, 'at the peak a small wavelength slip costs almost nothing', 11, f10N.tealInk, 'middle'),
    ]) },
    { kind: 'exercises', title: 'Work the census', sets: [
      { level: 'L2', questions: [
        { q: 'Price the walk’s second rung. 1,3-butadiene — two C=C units conjugated into one ladder — drinks hardest at λmax 217 nm. Convert that wavelength into the energy of one photon, then into the price per mole, and finally say how much cheaper the conjugated jump is than ethene’s.',
          solution: 'Sol. Lay the converter out: E = hc/λ, with h = 6.626 × 10⁻³⁴ J s, c = 2.998 × 10⁸ m s⁻¹, and λ = 217 nm = 2.17 × 10⁻⁷ m. Now, multiply h and c once: 6.626 × 10⁻³⁴ × 2.998 × 10⁸ = 1.986 × 10⁻²⁵ J m, and divide by 2.17 × 10⁻⁷ m to get 9.15 × 10⁻¹⁹ J for one photon. So, scale to a mole: 9.15 × 10⁻¹⁹ J × 6.022 × 10²³ = 551,000 J — 551 kJ mol⁻¹, the price of the conjugated π → π* jump. So, pay the conjugation tax: ethene’s lone C=C costs 725 kJ mol⁻¹, and 725 − 551 = 174, so butadiene’s jump is 174 kJ mol⁻¹ cheaper — the discount the second conjugated double bond hands out for lining up. Hence, butadiene drinks at λmax 217 nm with photons of 9.15 × 10⁻¹⁹ J — 551 kJ mol⁻¹ per mole, 174 kJ mol⁻¹ cheaper than ethene.',
          answer: '217 nm → 9.15 × 10⁻¹⁹ J per photon = 551 kJ mol⁻¹ — 174 kJ mol⁻¹ cheaper than ethene’s 725',
          figures: [{ caption: 'the butadiene ledger: λmax 217 nm gives a photon of 9.15 × 10⁻¹⁹ J, 551 kJ mol⁻¹ per mole — the conjugation tax reads 725 − 551 = 174 kJ mol⁻¹ cheaper.', svg: fphys10N(640, 290, 'The butadiene ledger: box for lambda max 217 nanometres, box for photon energy 9.15 times ten to the minus nineteen joules, box for 551 kJ per mol per mole, and a teal verdict strip carrying the conjugation tax 725 minus 551 equals 174 kJ per mol cheaper', [
            t10n(320, 22, 'the butadiene ledger — pricing 217 nm', 14.5, f10N.ink, 'middle', '700'),
            b10n(40, 38, 560, 44, f10N.white, f10N.sep, 6),
            t10n(320, 58, 'λmax = 217 nm — two C=C, conjugated', 12.5, f10N.ink, 'middle', '700'),
            t10n(320, 74, 'the walk’s second rung', 11, f10N.tealInk, 'middle'),
            a10n(320, 86, 320, 96, f10N.ink, 2),
            b10n(40, 100, 560, 44, f10N.white, f10N.sep, 6),
            t10n(320, 120, 'E = hc/λ = 9.15 × 10⁻¹⁹ J per photon', 12.5, f10N.ink, 'middle', '700'),
            t10n(320, 136, '1.986 × 10⁻²⁵ J m ÷ 2.17 × 10⁻⁷ m', 11, f10N.tealInk, 'middle'),
            a10n(320, 148, 320, 158, f10N.ink, 2),
            b10n(40, 162, 560, 44, f10N.white, f10N.sep, 6),
            t10n(320, 182, 'per mole: × 6.022 × 10²³ = 551 kJ mol⁻¹', 12.5, f10N.ink, 'middle', '700'),
            t10n(320, 198, 'the photon price of the conjugated π → π* jump', 11, f10N.tealInk, 'middle'),
            a10n(320, 210, 320, 220, f10N.ink, 2),
            b10n(40, 224, 560, 44, f10N.panel, f10N.teal, 6),
            t10n(320, 244, 'the conjugation tax: 725 − 551 = 174 kJ mol⁻¹ cheaper', 12.5, f10N.ink, 'middle', '700'),
            t10n(320, 260, 'ethene’s price, discounted by one lined-up C=C', 11, f10N.tealInk, 'middle'),
          ]) }] },
        { q: 'Line the four census jumps up from the widest gap to the narrowest. For each, name the floors it crosses, the band address it owns, and — where the register prices it — the photon price. Then say which jump the far-UV wall hides from everyday instruments, and why.',
          solution: 'Sol. Start at the top of the ladder: σ → σ* runs from the bonded floor to the σ* roof — the widest gap of the census, living in the far ultraviolet below about 150 nm, where air itself drinks and goes opaque, so every-day instruments cannot watch it. Now, step down a floor: n → σ* sends a lone pair to the same roof for less, with bands near 150–250 nm. So, drop to the double bond: π → π* on the bare C=C of ethene peaks at λmax 165 nm, a photon of 725 kJ mol⁻¹. So, take the cheapest rung: n → π* on the carbonyl at about 285 nm — 420 kJ mol⁻¹, the weakest and longest-wavelength jump of the four, because the lone-pair shelf and the π* pad sit closest together. Hence, the census in order reads σ → σ* (below ~150 nm, the hidden widest gap), n → σ* (~150–250 nm), π → π* (165 nm, 725 kJ mol⁻¹), n → π* (~285 nm, 420 kJ mol⁻¹) — gap narrowing, wavelength stretching, price falling.',
          answer: 'widest to narrowest: σ → σ* < ~150 nm → n → σ* ~150–250 nm → π → π* 165 nm (725 kJ mol⁻¹) → n → π* ~285 nm (420 kJ mol⁻¹)' },
        { q: 'Ethene is the census’s reference point for the double bond. Take its λmax of 165 nm and run the converter yourself: find the energy of one photon in joules, then the price of a mole of photons, and confirm the register’s 725 kJ mol⁻¹.',
          solution: 'Sol. Convert the wavelength to meters first: 165 nm = 1.65 × 10⁻⁷ m, and the converter is E = hc/λ. Now, h × c = 6.626 × 10⁻³⁴ × 2.998 × 10⁸ = 1.986 × 10⁻²⁵ J m, and 1.986 × 10⁻²⁵ ÷ 1.65 × 10⁻⁷ gives 1.20 × 10⁻¹⁸ J for a single photon. So, scale to a mole: 1.20 × 10⁻¹⁸ J × 6.022 × 10²³ = 725,000 J — 725 kJ mol⁻¹, matching the register exactly. So, read the verdict: this is why the bare C=C lives in the deep ultraviolet — only a jump that wide charges 725 kJ mol⁻¹, and only conjugation’s discounts can walk that price down toward the visible, as the carrot proves. Hence, ethene’s π → π* jump drinks λmax 165 nm photons worth 1.20 × 10⁻¹⁸ J each — 725 kJ mol⁻¹ per mole, on the nose.',
          answer: '165 nm → 1.20 × 10⁻¹⁸ J per photon → 725 kJ mol⁻¹ per mole — the register confirmed' },
      ] },
      { level: 'L4', questions: [
        { q: 'Take the carrot’s number. β-carotene’s eleven conjugated C=C units carry its λmax to about 450 nm — visible light. Convert 450 nm into the energy of one photon, into the price per mole, and into the frequency of the wave, and set the price beside ethene’s.',
          solution: 'Sol. Take the station from the march: λ = 450 nm = 4.50 × 10⁻⁷ m, and the converter is E = hc/λ. Now, h × c = 6.626 × 10⁻³⁴ × 2.998 × 10⁸ = 1.986 × 10⁻²⁵ J m, and 1.986 × 10⁻²⁵ ÷ 4.50 × 10⁻⁷ = 4.414 × 10⁻¹⁹ J for one photon. So, scale to a mole: 4.414 × 10⁻¹⁹ J × 6.022 × 10²³ = 265,800 J — 265.8 kJ mol⁻¹, about 266 against the register, and far under ethene’s 725. So, flip to the wave ledger: ν = c/λ = 2.998 × 10⁸ ÷ 4.50 × 10⁻⁷ = 6.662 × 10¹⁴ Hz — 10.1’s triangle at the visible rung. Hence, the carrot drinks 450 nm light worth 4.414 × 10⁻¹⁹ J a photon — 265.8 kJ mol⁻¹, 6.662 × 10¹⁴ Hz — and that is why β-carotene is colored at all: eleven rungs of conjugation walked the price out of the far ultraviolet.',
          answer: '450 nm → 4.414 × 10⁻¹⁹ J per photon = 265.8 kJ mol⁻¹ at 6.662 × 10¹⁴ Hz — versus ethene’s 725',
          figures: [{ caption: 'the carotene converter: 450 nm gives 4.414 × 10⁻¹⁹ J per photon, 265.8 kJ mol⁻¹ per mole, at a frequency of 6.662 × 10¹⁴ Hz.', svg: fphys10N(640, 290, 'The carotene converter: box for 450 nanometres, box for photon energy 4.414 times ten to the minus nineteen joules, box for 265.8 kJ per mol, and a teal box for the frequency 6.662 times ten to the fourteen hertz', [
            t10n(320, 22, 'the carotene converter — 450 nm into energy and frequency', 14.5, f10N.ink, 'middle', '700'),
            b10n(40, 38, 560, 44, f10N.white, f10N.sep, 6),
            t10n(320, 58, 'λ = 450 nm — eleven conjugated C=C', 12.5, f10N.ink, 'middle', '700'),
            t10n(320, 74, 'visible light: the photon the carrot drinks', 11, f10N.tealInk, 'middle'),
            a10n(320, 86, 320, 96, f10N.ink, 2),
            b10n(40, 100, 560, 44, f10N.white, f10N.sep, 6),
            t10n(320, 120, 'E = hc/λ = 4.414 × 10⁻¹⁹ J per photon', 12.5, f10N.ink, 'middle', '700'),
            t10n(320, 136, '1.986 × 10⁻²⁵ J m ÷ 4.50 × 10⁻⁷ m', 11, f10N.tealInk, 'middle'),
            a10n(320, 148, 320, 158, f10N.ink, 2),
            b10n(40, 162, 560, 44, f10N.white, f10N.sep, 6),
            t10n(320, 182, 'per mole: × 6.022 × 10²³ = 265.8 kJ mol⁻¹', 12.5, f10N.ink, 'middle', '700'),
            t10n(320, 198, 'far under ethene’s 725 — the walk’s full discount', 11, f10N.tealInk, 'middle'),
            a10n(320, 210, 320, 220, f10N.ink, 2),
            b10n(40, 224, 560, 44, f10N.panel, f10N.teal, 6),
            t10n(320, 244, 'ν = c/λ = 6.662 × 10¹⁴ Hz', 12.5, f10N.ink, 'middle', '700'),
            t10n(320, 260, 'the wave ledger flip — 10.1’s triangle at work', 11, f10N.tealInk, 'middle'),
          ]) }] },
        { q: 'You are handed two clear solutions. One holds a molecule whose only unsaturation is a lone C=C; the other holds a carbonyl compound. Name the chromophore each solution owns, the census jump each runs with its address, and what hooking an –OH-type auxochrome alongside the chromophore would do to the band.',
          solution: 'Sol. Bottle one owns a C=C chromophore: the absorbing tenants are the π electrons, the jump they book is π → π*, and the bare reference price is ethene’s λmax 165 nm — 725 kJ mol⁻¹, deep ultraviolet. Now, bottle two owns a C=O chromophore: the oxygen brings lone-pair tenants, and the jump that marks carbonyls is n → π*, a shelf-to-pad hop at about 285 nm — 420 kJ mol⁻¹, the weakest and longest run of the census, the one an ordinary instrument meets first. So, dress the singer: an –OH-type auxochrome carries lone pairs of its own, and hung beside a chromophore it shifts the band’s wavelength address — often deepening the drink — while the chromophore still owns the jump, exactly as a costume never sings. Hence, C=C runs π → π* at 165 nm and C=O runs n → π* at ~285 nm; the auxochrome shifts the band but never becomes the absorber.',
          answer: 'C=C chromophore: π → π*, λmax 165 nm; C=O chromophore: n → π*, ~285 nm; an auxochrome shifts the band without owning the absorption' },
        { q: 'A carbonyl solution is to be counted by UV-vis. Explain why the counting wavelength must be the band’s λmax (about 285 nm for the n → π* jump), write the Beer-Lambert law in the form that solves for concentration, walk the unit cancellation, and say why the law’s honesty still depends on the working window 10.2 mapped.',
          solution: 'Sol. Choose the address first: ε varies with wavelength, because the electronic climb rides with the smaller vibrational wiggles and smears into a band — so the census is taken at the λmax, the carbonyl’s n → π* peak near 285 nm, where ε is largest and a small slip in wavelength costs the least. Now, write the counting form: A = εbc rearranged as c = A/(εb), with ε in L mol⁻¹ cm⁻¹, b in cm and c in mol L⁻¹. So, walk the units: L mol⁻¹ cm⁻¹ × cm × mol L⁻¹ cancels completely, leaving the pure number an absorbance must be — the law has no loose ends. So, honor the window: the straight-line promise holds in the moderate range 10.2 mapped, so dilute the sample until A sits honestly in the working window, zero against the solvent, and read. Hence, the recipe is: measure A at the λmax near 285 nm, then c = A/(εb) — 10.2’s law doing 10.4’s counting on the carbonyl’s cheapest jump.',
          answer: 'count at the λmax (~285 nm) because ε is steadiest there; c = A/(εb) with units cancelling to a pure number, inside 10.2’s working window' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The widest gap in the transition census belongs to —',
        options: ['σ → σ* — the far-UV jump below about 150 nm, where everything absorbs', 'n → σ* — the lone-pair jump near 150–250 nm', 'π → π* — the C=C jump at ethene’s 165 nm', 'n → π* — the carbonyl jump at about 285 nm', 'none — all four gaps are the same width'],
        answer: 0,
        explain: 'σ → σ* crosses from the bonded floor all the way to the σ* roof — the whole tower — so it is the widest gap and lives in the far UV below about 150 nm, option A. Option B starts halfway up the tower (a lone pair), so the gap is already narrower. Option C is the C=C jump at 165 nm, deep UV but not the deepest. Option D is the cheapest and longest jump of all. Option E denies the ladder: the four gaps differ exactly because the starting floors differ.' },
      { q: 'Ethene, the bare C=C reference chromophore, drinks hardest at —',
        options: ['about 285 nm, the carbonyl mark', '217 nm, the butadiene mark', 'about 450 nm, the carotene mark', '165 nm — a photon of 725 kJ mol⁻¹', 'about 150 nm, the far-UV wall'],
        answer: 3,
        explain: 'Ethene’s single unconjugated C=C runs π → π* with λmax 165 nm and a photon price of 725 kJ mol⁻¹, option D. Option A is the carbonyl’s n → π* address, and ethene owns no lone pairs. Option B is butadiene, whose second conjugated C=C has already discounted the jump to 551 kJ mol⁻¹. Option C is β-carotene’s eleven-C=C station, walked there by conjugation ethene never had. Option E is where the σ → σ* census hides beyond the air wall — not where a C=C peaks.' },
      { q: 'The weakest and longest-wavelength jump of the census is —',
        options: ['n → π* on a carbonyl, about 285 nm and 420 kJ mol⁻¹', 'σ → σ* below about 150 nm', 'n → σ* near 150–250 nm', 'π → π* on ethene at 165 nm', 'they all cost the same per photon'],
        answer: 0,
        explain: 'The n shelf and the π* pad sit closest together, so n → π* charges the least — about 285 nm, 420 kJ mol⁻¹ — making it the weakest and longest jump, option A. Option B is the widest, shortest, most expensive jump in the census. Option C crosses a wider gap than n → π* because the σ* roof sits higher than the π* pad. Option D costs 725 kJ mol⁻¹ at 165 nm, far steeper than 420 at 285. Option E is false by the whole ladder: different floors, different gaps, different prices.' },
      { q: 'One rung of the conjugation walk: 1,3-butadiene’s λmax and photon price read —',
        options: ['165 nm and 725 kJ mol⁻¹', '217 nm and 551 kJ mol⁻¹ — 174 kJ mol⁻¹ cheaper than ethene', 'about 450 nm and about 266 kJ mol⁻¹', 'about 285 nm and 420 kJ mol⁻¹', '217 nm but still 725 kJ mol⁻¹'],
        answer: 1,
        explain: 'Conjugating the second C=C into butadiene moves λmax to 217 nm and the photon falls to 551 kJ mol⁻¹ — the conjugation tax of 725 − 551 = 174 kJ mol⁻¹, option B. Option A is ethene’s bare C=C, one rung earlier on the walk. Option C is β-carotene’s eleven-C=C station, several rungs later. Option D is the carbonyl’s n → π* jump, a different chromophore altogether. Option E names the right wavelength but refuses the discount — and narrowing the gap is precisely what conjugation does.' },
      { q: 'UV-vis turns a solution’s drink into a concentration by —',
        options: ['weighing the photons a lamp emits', 'reading %T alone, no law needed', 'measuring at any wavelength — the law does not care', 'dividing the band’s λmax by the path length', 'Beer-Lambert counting: A = εbc, read at the λmax'],
        answer: 4,
        explain: 'The counting law is A = εbc, and because ε varies with wavelength it is read at the λmax where ε is largest and steadiest — then c = A/(εb) — option E. Option A weighs the wrong thing: the lamp’s output is not the sample’s absorption. Option B stops at raw transmission, which is not concentration until the logarithm and the law are applied. Option C ignores that ε changes with wavelength, so a shoulder reading is dishonest. Option D divides two addresses and gets no concentration at all — the law wants absorbance, not the peak’s wavelength.' },
    ] },
  ],
}
