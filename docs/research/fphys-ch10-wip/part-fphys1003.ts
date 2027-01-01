import type { Lesson } from '../../../src/data/library/types'

// Seat 10.3 · 'Rotational and Vibrational Tasters' · helper family M (f10M / g10M / fphys10M / *10m)
// — names disjoint from every sibling seat's family (10.2 owns f10L…/t10l…, 10.4
//   owns f10N…/t10n…), per the chapter contract in
//   docs/research/fphys-ch10-wip/SPEC_CORE.md.
// Import note: the three-level path below is the one every sibling part compiles
// with and resolves to src/data/library/types.

const f10M = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g10M = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys10M = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t10m = (x: number, y: number, s: string, size = 13, color = f10M.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g10M}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t10mp = (x: number, y: number, s: string, size = 13, color = f10M.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g10M}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l10m = (x1: number, y1: number, x2: number, y2: number, color = f10M.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b10m = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c10m = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a10m = (x1: number, y1: number, x2: number, y2: number, color = f10M.ink, w = 1.8, dash = ''): string =>
  l10m(x1, y1, x2, y2, color, w, dash) + c10m(x2, y2, 3.5, color)
export const d10m = (cx: number, cy: number, fill = f10M.orange, r = 4.5): string => c10m(cx, cy, r, fill)

/* Figure 1 geometry — the two-taster panel: left card a dumbbell of H and Cl on
 * a rod with a dashed rotation arc over the top, a wavy microwave photon coming
 * in from the upper left, a red center-of-mass dot, and two note lines under the
 * rod; right card the same pair joined by a red zigzag spring, a wavy infrared
 * photon from the upper right, a double-headed stretch arrow under the spring,
 * and two note lines; a teal verdict strip runs the full width below. */

/* Figure 2 geometry — the ladder and the comb side by side: left, four teal
 * rungs J = 0…3 spaced by J(J+1) with amber/red transition arrows between them
 * and B-multiple labels on the right of each rung; right, four even teal sticks
 * on a baseline at 2B, 4B, 6B, 8B with an amber dimension line marking one
 * equal gap; amber verdict strip across the bottom. */

/* Figure 3 geometry — the HCl rotational walk as a four-box ledger: reduced
 * mass box, moment-of-inertia box, rotational-constant box, then a teal verdict
 * box carrying the comb numbers and the register check; arrows chain the boxes. */

/* Figure 4 geometry — seesaw plus isotope bars: left card a beam balanced on an
 * amber fulcrum with the light H ball far out and the heavy Cl ball hugging the
 * pivot and a red center-of-mass dot; right card two horizontal bars, HCl long
 * in teal, DCl short in amber, with three note lines; amber verdict strip below. */

/* Solution figure S1 geometry — the CO walk ledger: four boxes (reduced mass,
 * moment of inertia, rotational constant) feeding a teal first-line verdict. */

/* Solution figure S2 geometry — the force-constant ledger: band-center box and
 * frequency box feeding a teal k = 516 N m⁻¹ verdict strip. */

export const lessonFphys1003: Lesson = {
  id: 'pchem-rotational-vibrational-tasters',
  number: '10.3',
  title: 'Rotational and Vibrational Tasters',
  concepts: [
    'the door-lock law: a molecule drinks a photon only when the drink changes its dipole — the selection rules name which jumps are allowed',
    'the rigid rotor: E_J = BJ(J+1) with B = h/(8π²cI) and I = μr² — microwave lines sit at 2B(J+1), equally spaced, and the spacing IS 2B',
    'the reduced-mass seesaw: μ = m₁m₂/(m₁+m₂) — the light partner rides far from the pivot, and swapping an isotope moves every line',
    'the hydrogen chloride rotational walk: μ 0.9801 amu → I 2.646 × 10⁻⁴⁷ kg m² → B 10.58 cm⁻¹ → lines 21.16 and 42.32 cm⁻¹, first line at λ ≈ 0.473 mm',
    'the quantum spring: ν̄ = (1/2πc)√(k/μ) with Δv = ±1 and a zero-point floor E₀ = ½hν — molecules never sit perfectly still',
    'the hydrogen chloride vibrational walk: ν̄ 2990 cm⁻¹ → ν 8.96 × 10¹³ Hz → k 516 N m⁻¹, and the deuterium shift down to 2144 cm⁻¹',
    'the homonuclear law and the band register: N₂ and O₂ stay silent, CO₂’s asymmetric stretch drinks at 2350 cm⁻¹, and O–H, C–H, C=O own fixed windows',
  ],
  objectives: [
    'Apply the door-lock selection rules — ΔJ = ±1 for spins and Δv = ±1 for stretches — to decide which photons a molecule may drink, and explain why N₂ and O₂ stay silent while CO₂’s asymmetric stretch drinks at 2350 cm⁻¹.',
    'Run the reduced-mass seesaw μ = m₁m₂/(m₁+m₂) and the rotor recipe I = μr², B = h/(8π²cI) to land hydrogen chloride’s B = 10.58 cm⁻¹ against the quoted register’s 10.59.',
    'Read the microwave comb: lines at 2B(J+1) — 21.16 and 42.32 cm⁻¹ for HCl with spacing 21.16 cm⁻¹ and a first line at λ ≈ 0.473 mm — and place any line by counting equal gaps.',
    'Weigh isotopes with light: the DCl probe, μ 1.945 × heavier, drops the constant to 5.44 cm⁻¹ and drags the stretch 2990 → 2144 cm⁻¹ by the 1/√μ law.',
    'Run the vibrational walk ν̄ = (1/2πc)√(k/μ) from the 2990 cm⁻¹ band to ν = 8.96 × 10¹³ Hz and k = 516 N m⁻¹, then read the band register — O–H 3200–3600, C–H 2850–3000, C=O 1650–1750 cm⁻¹ — like a price list.',
  ],
  prerequisites: ['pchem-em-register-read'],
  sources: ['libretexts-spectroscopy-modules', 'pavia-intro-spectroscopy', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'para', text: 'Twirl a pencil between your fingers. It spins, and it takes a definite push to make it spin faster — a lazy, heavy pencil takes more push than a light one. Now twirl a dumbbell, one light bead on one end and one heavy bead on the other, and notice something odd: the twirl does not pivot at the middle of the rod. It pivots at a point closer to the heavy bead, and the light bead swings around a longer circle. Molecules are those dumbbells. A hydrogen chloride molecule is one light hydrogen bead tied to one heavy chlorine bead, and in the gas phase every molecule spins end over end and its bond stretches and squeezes like a tiny spring — both at once, all day long. This lesson is about catching those two motions with light. Shine the right photon in, and the molecule drinks it — but only the right photon, and only for the right motion. The drink is a spectrum, and the spectrum is a scale that weighs the dumbbell and prices its spring.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-10-3-spring.webp', alt: 'a coiled metal spring stretched between two hands, one coil pulled outward so the gap between the hands widens, photographed against a plain bright background', caption: 'a spring between two hands — the picture this lesson keeps returning to, because a chemical bond behaves exactly like one.' },
    { kind: 'para', text: 'Hold the photograph for a moment, because it is the second half of the lesson in one frame. Two hands pull a coil apart, the coil stretches, and if the hands let go the spring snaps back and bounces — it wobbles. A chemical bond is that coil: two atoms joined by shared electrons that pull them together and push them apart, so the pair sits at a balance length and vibrates about it, forever. The first half of the lesson weighs the spinning dumbbell with microwave light. The second half prices the wobbling spring with infrared light. Two tasters, two windows of the electromagnetic ladder from the last lessons — and both tasters run on one shared rule about which photons a molecule is allowed to drink. That rule comes first, because without it nothing else makes sense.' },
    { kind: 'heading', text: 'The Door-Lock Rule: Which Photons a Molecule May Drink' },
    { kind: 'para', text: 'A molecule does not drink every photon it meets. Most photons pass straight through the gas as if it were not there; a chosen few vanish into the molecule and leave a dark line in the light. Why those few? Picture the molecule carrying a door with a very fussy lock. The lock opens only when the photon does a specific job: it must leave the molecule in a different state of motion than it found it. Not a slightly different state — a genuinely changed one. If the photon cannot change the molecule, the lock stays shut, the photon passes by, and the spectrum shows nothing. Chemists call the list of allowed changes the selection rules, and the whole of molecular spectroscopy is those rules read aloud.' },
    { kind: 'para', text: 'Here is the key the lock actually tests: the dipole. A dipole is a separated pair of charges — a little more positive here, a little more negative there — which every lopsided molecule carries. Hydrogen chloride has one: chlorine holds the shared electrons closer, so the chlorine end sits slightly negative and the hydrogen end slightly positive. When that lopsided dumbbell spins or stretches, the location of its charges sloshes back and forth. Sloshing charge grips light — an oscillating electric field in the molecule can couple to the oscillating electric field of a photon. So the deep version of the door rule is this: a molecule can drink a photon only if drinking it changes the molecule’s dipole situation. No change, no drink. The photon must be able to grab a handle, and the handle is charge that moves.' },
    { kind: 'para', text: 'The rules then get specific about how much each motion may change per photon. For the spinning dumbbell, one photon turns the rotation up or down by exactly one rung — the change in the rotation number J is plus or minus one. For the wobbling spring, one photon raises or lowers the vibration number v by exactly one as well. One photon, one rung: light is too polite to shove the molecule up a whole flight of stairs at a time. These two small rules — one rung of spin, one rung of wobble — are the door-locks for the two tasters ahead. Everything else in this lesson is what you find when you walk through each door and look at the ladder behind it.' },
    { kind: 'para', text: 'Notice what the rule does not say, because the exceptions teach as much as the law. It does not say every molecule has a dipole. A molecule made of two identical atoms — nitrogen, oxygen — has perfectly shared electrons and no dipole at all, and if stretching or spinning such a molecule never creates one, the lock has no keyhole: those molecules are invisible to this whole game. That silence is not a failure of the machine; it is the machine working perfectly, and later in this lesson it becomes a forensic tool. The rule also does not say the molecule must end up higher. A molecule already spinning fast can hand energy back out, and the door opens the other way. The rules count as doors in both directions; the spectra ahead will mostly show the upward drink, but the downward spill exists too.' },
    { kind: 'heading', text: 'The Rotational Taster: A Dumbbell, a Seesaw, a Ladder, a Comb' },
    { kind: 'para', text: 'Start with the spinning. The first figure below puts the two tasters side by side so you can hold both pictures at once: on the left, the hydrogen chloride dumbbell turning end over end under a microwave photon; on the right, the same pair joined by a spring, wobbling under an infrared photon. Look at the left card first. The rod is the bond, the beads are the atoms, and the red dot marks the point the molecule actually pivots about — the center of mass, which sits close to the heavy chlorine bead, not at the middle of the rod. Microwave light, the same rung of the electromagnetic ladder that warms nothing much but turns molecules, offers exactly the right-sized energy nudge to bump this spin from one rung to the next. The molecule drinks, and a line appears in the spectrum.' },
    { kind: 'figure', caption: 'the two tasters side by side: a hydrogen chloride dumbbell spinning under a microwave photon, and the same pair on a spring wobbling under an infrared photon — each motion has its own door and its own rung rule.', svg: fphys10M(680, 380, 'Two panels: on the left a hydrogen and chlorine dumbbell on a rod spins end over end, a dashed rotation arc above it and a wavy microwave photon arriving from the upper left, with a red dot marking the center of mass near the heavy chlorine bead; on the right the same two balls joined by a red zigzag spring that stretches and squeezes, a wavy infrared photon arriving from the upper right, and a double-headed stretch arrow below; a teal verdict strip reads that a molecule drinks only a photon that changes its dipole.', [
      t10m(340, 24, 'the two tasters — one dumbbell spins (microwave), one spring wobbles (infrared)', 15, f10M.ink, 'middle', '700'),
      b10m(30, 42, 305, 268, f10M.white, f10M.sep),
      t10m(182, 64, 'the rotational taster', 13, f10M.tealInk, 'middle', '700'),
      t10m(48, 84, 'microwave photon', 11, f10M.amber, 'start'),
      `<path d="M 48 96 q 9 -9 18 0 q 9 9 18 0 q 9 -9 18 0" stroke="${f10M.amber}" stroke-width="2" fill="none"/>`,
      t10m(185, 102, 'ΔJ = ±1 — one rung per photon', 11.5, f10M.amber, 'middle', '700'),
      `<path d="M 138 146 A 72 72 0 0 1 232 146" stroke="${f10M.amber}" stroke-width="2" fill="none" stroke-dasharray="5 4"/>`,
      a10m(232, 146, 246, 154, f10M.amber, 2),
      l10m(120, 180, 250, 180, f10M.ink, 4),
      c10m(120, 180, 14, f10M.mid),
      t10mp(120, 184, 'H', 11.5, f10M.white, 'middle', '700'),
      c10m(250, 180, 20, f10M.amber),
      t10mp(250, 184, 'Cl', 12, f10M.white, 'middle', '700'),
      d10m(225, 180, f10M.red, 5.5),
      t10m(198, 218, 'center of mass', 11, f10M.red, 'middle'),
      t10m(182, 244, 'rigid rotor: E_J = BJ(J+1)', 12, f10M.ink, 'middle', '700'),
      t10m(182, 264, 'line comb spacing = 2B', 11.5, f10M.tealInk, 'middle'),
      b10m(345, 42, 305, 268, f10M.white, f10M.sep),
      t10m(497, 64, 'the vibrational taster', 13, f10M.tealInk, 'middle', '700'),
      t10m(614, 84, 'infrared photon', 11, f10M.amber, 'end'),
      `<path d="M 560 92 q 9 -9 18 0 q 9 9 18 0 q 9 -9 18 0" stroke="${f10M.amber}" stroke-width="2" fill="none"/>`,
      t10m(497, 130, 'the bond as a spring', 11.5, f10M.red, 'middle', '700'),
      c10m(400, 180, 14, f10M.mid),
      t10mp(400, 184, 'H', 11.5, f10M.white, 'middle', '700'),
      c10m(592, 180, 20, f10M.amber),
      t10mp(592, 184, 'Cl', 12, f10M.white, 'middle', '700'),
      `<polyline points="414,180 432,164 450,196 468,164 486,196 504,164 522,196 540,164 558,196 572,180" stroke="${f10M.red}" stroke-width="2" fill="none"/>`,
      l10m(400, 216, 592, 216, f10M.red, 1.5),
      c10m(400, 216, 3, f10M.red),
      c10m(592, 216, 3, f10M.red),
      t10m(497, 236, 'stretches, squeezes — Δv = ±1', 11.5, f10M.tealInk, 'middle'),
      t10m(497, 264, 'one deep band: the fundamental', 12, f10M.ink, 'middle', '700'),
      t10m(497, 284, 'zero-point: E₀ = ½hν — never still', 11.5, f10M.tealInk, 'middle'),
      b10m(30, 326, 620, 38, f10M.panel, f10M.teal),
      t10m(340, 350, 'two tasters, two doors — a molecule drinks only a photon that changes its dipole', 12.5, f10M.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Before the ladder comes the weighing, and the weighing is a seesaw. The recipe that prices any dumbbell starts with its reduced mass, written μ, and the formula is μ = m₁m₂/(m₁+m₂) — the two atom masses multiplied, then divided by their sum. Read it as a seesaw bargain. If one bead is feather-light and the other a boulder, the product over the sum lands close to the light bead’s mass: the pair’s spinning character is dominated by flinging the light one around. If the two beads are twins, the formula halves one mass, which is exactly the see-saw balance of two equal riders. The reduced mass is the effective mass the dumbbell spins with — the single number that stands in for the pair. For hydrogen chloride the seesaw gives μ = 0.9801 amu, which converts to 1.628 × 10⁻²⁷ kg; the light hydrogen bead does almost all the travelling, and the number shows it.' },
    { kind: 'para', text: 'Now swing the seesaw out to its full length. Multiply the reduced mass by the square of the bond length r and you have the moment of inertia, I = μr² — the rotational laziness of the dumbbell, the quantity that says how hard it is to speed the spin up. The bond length enters squared, so a long dumbbell is enormously lazier than a short one: double the bond and you quadruple the laziness. This is why spectroscopy can measure bond lengths at all. The laziness depends on where the mass sits and how far out it rides, so a spectrum that pins down I has effectively weighed and measured the molecule with light. No ruler touches the bond; the ruler is the wavelength of the photon the molecule chose to drink. Chemists still quote bond lengths that were first read this way.' },
    { kind: 'para', text: 'The quantum ladder comes next, and it is not a free-spinning wheel. A molecule’s rotation is quantised: it may spin only at certain speeds, one per rung, and the rungs climb by a simple pattern. The energy of rung J reads E_J = BJ(J+1), where B is the rotational constant — the price tag for one unit of laziness. Look at the pattern: rung zero sits at zero, rung one at 2B, rung two at 6B, rung three at 12B. The gaps between rungs GROW as you climb — 2B, then 4B, then 6B — because the J(J+1) curve bends upward. A lazy molecule (large I) has a small B and a crowded, short ladder; a tight little molecule (small I) has a big B and a tall, airy one. One constant B, and the entire ladder is determined.' },
    { kind: 'para', text: 'Send in the photons and watch the doors open. The rule ΔJ = ±1 says each drink hops one rung, so the photon energies that vanish are exactly the rung gaps: 2B for the first hop, 4B for the second, 6B for the third. Each absorbed photon leaves a dark line, and the collection of lines — the second figure below draws it — has a striking shape. The rungs crowd together as they climb, but the LINE COMB they paint is perfectly even: lines at 2B(J+1) sit at 2B, 4B, 6B, 8B, each separated from its neighbour by the same gap. The spacing of the comb IS 2B, plain and constant. That is the free gift of the rigid rotor: one measured spacing hands you the rotational constant directly, with no fitting and no fuss. The ladder bends; the comb does not.' },
    { kind: 'figure', caption: 'the rotational ladder and its line comb: rungs at J(J+1) crowd upward as they climb, but the absorbed lines sit at 2B(J+1) with every gap equal — the spacing of the comb is 2B itself.', svg: fphys10M(680, 420, 'Two panels: on the left an energy ladder with four teal rungs labelled J equals 0, 1, 2 and 3 at spacings of zero, 2B, 6B and 12B, with transition arrows labelled 2B, 4B and 6B climbing between the rungs; on the right a baseline with four equal-height teal sticks labelled 2B, 4B, 6B and 8B, an amber dimension line marking one equal gap, and a note that hydrogen chloride gaps read 21.16 inverse centimetres; an amber verdict strip states that the ladder crowds but the comb stays even.', [
      t10m(340, 24, 'the ladder and the comb — crowded rungs, even lines', 15, f10M.ink, 'middle', '700'),
      t10m(56, 200, 'energy', 11.5, f10M.ink, 'middle'),
      l10m(90, 70, 90, 330, f10M.ink, 1.8),
      t10m(82, 84, 'J = 3', 11.5, f10M.ink, 'end', '700'),
      l10m(95, 80, 250, 80, f10M.teal, 2.5),
      t10m(258, 84, '12B', 11.5, f10M.tealInk, 'start', '700'),
      t10m(82, 204, 'J = 2', 11.5, f10M.ink, 'end', '700'),
      l10m(95, 200, 250, 200, f10M.teal, 2.5),
      t10m(258, 204, '6B', 11.5, f10M.tealInk, 'start', '700'),
      t10m(82, 284, 'J = 1', 11.5, f10M.ink, 'end', '700'),
      l10m(95, 280, 250, 280, f10M.teal, 2.5),
      t10m(258, 284, '2B', 11.5, f10M.tealInk, 'start', '700'),
      t10m(82, 324, 'J = 0', 11.5, f10M.ink, 'end', '700'),
      l10m(95, 320, 250, 320, f10M.teal, 2.5),
      t10m(258, 324, '0', 11.5, f10M.tealInk, 'start', '700'),
      a10m(160, 312, 160, 288, f10M.green, 2),
      t10m(172, 305, '2B', 11.5, f10M.green, 'start', '700'),
      a10m(160, 272, 160, 208, f10M.amber, 2),
      t10m(172, 245, '4B', 11.5, f10M.amber, 'start', '700'),
      a10m(160, 192, 160, 88, f10M.red, 2),
      t10m(172, 145, '6B', 11.5, f10M.red, 'start', '700'),
      l10m(380, 320, 640, 320, f10M.ink, 1.8),
      l10m(410, 320, 410, 190, f10M.teal, 3),
      l10m(470, 320, 470, 190, f10M.teal, 3),
      l10m(530, 320, 530, 190, f10M.teal, 3),
      l10m(590, 320, 590, 190, f10M.teal, 3),
      t10m(410, 340, '2B', 11.5, f10M.ink, 'middle', '700'),
      t10m(470, 340, '4B', 11.5, f10M.ink, 'middle', '700'),
      t10m(530, 340, '6B', 11.5, f10M.ink, 'middle', '700'),
      t10m(590, 340, '8B', 11.5, f10M.ink, 'middle', '700'),
      l10m(410, 155, 470, 155, f10M.amber, 1.5),
      l10m(410, 150, 410, 160, f10M.amber, 1.5),
      l10m(470, 150, 470, 160, f10M.amber, 1.5),
      t10m(440, 145, 'one spacing = 2B', 11.5, f10M.amber, 'middle', '700'),
      t10m(500, 122, 'HCl: gaps of 21.16 cm⁻¹', 11.5, f10M.tealInk, 'middle'),
      t10m(510, 364, 'wavenumber →', 12, f10M.ink, 'middle'),
      b10m(30, 380, 620, 34, f10M.panel, f10M.amber),
      t10m(340, 402, 'the ladder crowds upward, but the comb stays even — lines at ν̃ = 2B(J+1), every gap 2B', 12.5, f10M.ink, 'middle', '700'),
    ]) },
    { kind: 'heading', text: 'The Hydrogen Chloride Rotational Walk' },
    { kind: 'para', text: 'Time to run the whole machine on one real molecule, and the through-line molecule is hydrogen chloride. The walk has four steps — reduced mass, moment of inertia, rotational constant, line comb — and the third figure below lays them out as a ledger you can check line by line. Step one gathers the masses. Hydrogen reads 1.008 amu and chlorine reads 35.45, so the seesaw formula μ = m₁m₂/(m₁+m₂) gives (1.008 × 35.45)/(36.458), which works out to μ = 0.9801 amu. Convert to kilograms and the reduced mass is 1.628 × 10⁻²⁷ kg. Notice how close that sits to the hydrogen mass alone — the seesaw already told you the light bead does the running.' },
    { kind: 'para', text: 'Step two swings in the bond length. Microwave spectra of hydrogen chloride put the bond at r = 1.275 Å, and the moment of inertia follows from I = μr²: square the bond length to get about 1.626 × 10⁻²⁰ m², multiply by the reduced mass, and I lands at 2.646 × 10⁻⁴⁷ kg m². That tiny number is worth a pause. It says the entire spinning laziness of a real molecule is less than a billionth of a billionth of a billionth of a gram-metre-squared — and yet the spectrum pins it down to four figures. The rotational taster is a sensitive scale. Change the bond length by a hair and the comb moves; that is precisely why the method can read bond lengths at all.' },
    { kind: 'para', text: 'Step three converts laziness into a constant. The rotational constant is B = h/(8π²cI), with h the Planck constant from the earlier chapters and c the speed of light — feed in I = 2.646 × 10⁻⁴⁷ kg m² and the formula hands back B = 10.58 cm⁻¹. The units are wavenumbers, inverse centimetres, the spectroscopist’s favorite ruler from the register lesson: a larger wavenumber means a more energetic photon. And there is a quiet triumph waiting here. The quoted register for hydrogen chloride lists B ≈ 10.59 cm⁻¹, measured from careful spectra; our walk, fed nothing but two atomic masses and one bond length, landed at 10.58 — whisker-close. The rigid-rotor machine earns its keep on the very first run.' },
    { kind: 'para', text: 'Step four opens the comb. The lines sit at 2B(J+1), so the first drink is the zero-to-one hop at 2B = 21.16 cm⁻¹, the second is the one-to-two hop at 4B = 42.32 cm⁻¹, and every later line adds another 21.16. Convert the first line to wavelength and you find λ ≈ 0.473 mm — under half a millimetre, squarely on the microwave rung of the electromagnetic ladder. That number is the taster’s address: to weigh a spinning hydrogen chloride molecule you reach for microwave light, not visible light, not infrared. Each region of the ladder interrogates one motion, and the comb tells you which region owns the spin. The spacing is 21.16 cm⁻¹ everywhere — one number, handed to you by the gap between the first two lines, and it is B doubled.' },
    { kind: 'para', text: 'Stand back and admire what just happened, because it is the deepest trick in the chapter. Nobody measured the moment of inertia with instruments. Nobody weighed the molecule while it spun. A gas of hydrogen chloride sat in a beam of microwave light, the comb of dark lines appeared, and four steps of arithmetic turned the comb into a bond length. The ladder crowded upward, the comb stayed even, and the single spacing carried everything. This is spectroscopy’s bargain: the molecule does the measuring itself, every time it drinks a photon. The next section shows the bargain’s sharpest edge — change one bead of the dumbbell and watch the whole comb slide.' },
    { kind: 'figure', caption: 'the hydrogen chloride rotational walk as a ledger: reduced mass 0.9801 amu, moment of inertia 2.646 × 10⁻⁴⁷ kg m², constant B = 10.58 cm⁻¹, and the comb opening at 21.16 cm⁻¹ — with the quoted register reading 10.59, whisker-close.', svg: fphys10M(680, 430, 'A four-box walk ledger for hydrogen chloride: the first box gives the reduced mass 0.9801 amu equal to 1.628 times ten to the minus twenty-seventh kilograms with bond length 1.275 angstroms; the second box gives the moment of inertia 2.646 times ten to the minus forty-seventh kilograms metre squared; the third box gives the rotational constant 10.58 inverse centimetres; the teal verdict box gives the first line 21.16 and second line 42.32 inverse centimetres with spacing 21.16, the first line at about 0.473 millimetres, and a register check that the quoted constant reads about 10.59, whisker-close.', [
      t10m(340, 24, 'the hydrogen chloride rotational walk — μ to I to B to the comb', 15, f10M.ink, 'middle', '700'),
      b10m(40, 50, 600, 66, f10M.white, f10M.sep),
      t10m(340, 76, 'step one — reduced mass: μ = m₁m₂/(m₁+m₂) = 0.9801 amu', 13.5, f10M.ink, 'middle', '700'),
      t10m(340, 100, 'the walk converts: 0.9801 amu = 1.628 × 10⁻²⁷ kg, with bond r = 1.275 Å', 12, f10M.tealInk, 'middle'),
      a10m(340, 120, 340, 136, f10M.ink, 2),
      b10m(40, 140, 600, 66, f10M.white, f10M.sep),
      t10m(340, 166, 'step two — moment of inertia: I = μr² = 2.646 × 10⁻⁴⁷ kg m²', 13.5, f10M.ink, 'middle', '700'),
      t10m(340, 190, 'mass times lever-arm squared — the spin’s laziness, weighed by light alone', 12, f10M.tealInk, 'middle'),
      a10m(340, 210, 340, 226, f10M.ink, 2),
      b10m(40, 230, 600, 66, f10M.white, f10M.sep),
      t10m(340, 256, 'step three — rotational constant: B = h/(8π²cI) = 10.58 cm⁻¹', 13.5, f10M.ink, 'middle', '700'),
      t10m(340, 280, 'one number from one bond length — it fixes the whole ladder', 12, f10M.tealInk, 'middle'),
      a10m(340, 300, 340, 316, f10M.ink, 2),
      b10m(40, 320, 600, 78, f10M.panel, f10M.teal),
      t10m(340, 346, 'the comb: first line 2B = 21.16 cm⁻¹, second 4B = 42.32 cm⁻¹, every gap 21.16 cm⁻¹', 13, f10M.ink, 'middle', '700'),
      t10m(340, 368, 'first line at λ ≈ 0.473 mm — squarely on the microwave rung', 12, f10M.tealInk, 'middle'),
      t10m(340, 390, 'register check: quoted B ≈ 10.59 cm⁻¹ — whisker-close', 12, f10M.tealInk, 'middle', '700'),
    ]) },
    { kind: 'heading', text: 'The Isotope Probe: Swapping Hydrogen for Deuterium' },
    { kind: 'para', text: 'Now play the sharpest trick in the taster’s deck: swap the light bead. Deuterium is hydrogen’s heavy twin — same chemistry, nearly, but double the mass in the nucleus. Replace the hydrogen in hydrogen chloride with deuterium and the bond length barely moves, but the seesaw moves a lot. The reduced mass of DCl works out 1.945 times heavier than HCl’s: the light bead, which did almost all the travelling before, now travels with twice the luggage. The fourth figure below draws the seesaw with its riders and the two bars that come out of it. Nothing about the electronic bond changed; only the riders changed. The spectrum, though, will know instantly.' },
    { kind: 'figure', caption: 'the reduced-mass seesaw and the isotope bars: the light partner rides far from the pivot, and swapping hydrogen for deuterium drops the rotational constant from 10.58 to 5.44 cm⁻¹ — the quoted register reads 5.46.', svg: fphys10M(680, 420, 'Two panels: on the left a balance beam on an amber fulcrum with a small hydrogen ball far from the pivot and a large chlorine ball hugging it, a red dot marking the center of mass, and the reduced mass formula below; on the right two horizontal bars labelled HCl at 10.58 inverse centimetres in teal and DCl at 5.44 inverse centimetres in amber, with notes that the reduced mass grows 1.945 times, the quoted register reads 5.46, and the bond length barely changes; an amber verdict strip says swapping hydrogen for deuterium slides every line down, with the infrared band later falling from 2990 to 2144 inverse centimetres.', [
      t10m(340, 24, 'the reduced-mass seesaw — and what deuterium does to the constant', 15, f10M.ink, 'middle', '700'),
      b10m(30, 42, 320, 260, f10M.white, f10M.sep),
      t10m(190, 64, 'the reduced-mass seesaw', 13, f10M.tealInk, 'middle', '700'),
      t10m(170, 156, 'center of mass', 11.5, f10M.red, 'middle'),
      l10m(70, 180, 310, 180, f10M.ink, 4),
      `<path d="M 205 184 L 190 236 L 220 236 Z" fill="${f10M.panel2}" stroke="${f10M.amber}" stroke-width="2"/>`,
      c10m(100, 180, 12, f10M.mid),
      t10mp(100, 184, 'H', 11.5, f10M.white, 'middle', '700'),
      c10m(245, 180, 22, f10M.amber),
      t10mp(245, 184, 'Cl', 12, f10M.white, 'middle', '700'),
      d10m(205, 180, f10M.red, 6),
      t10m(190, 262, 'the light partner rides far; the heavy one hugs the pivot', 11.5, f10M.ink, 'middle'),
      t10m(190, 284, 'μ = m₁m₂/(m₁+m₂) prices the pair', 12, f10M.tealInk, 'middle', '700'),
      b10m(370, 42, 280, 260, f10M.white, f10M.sep),
      t10m(510, 64, 'the isotope probe', 13, f10M.tealInk, 'middle', '700'),
      t10m(400, 117, 'HCl', 12.5, f10M.ink, 'end', '700'),
      b10m(408, 100, 190, 24, f10M.teal, f10M.teal, 4),
      t10mp(418, 117, '10.58 cm⁻¹', 12, f10M.white, 'start', '700'),
      t10m(400, 169, 'DCl', 12.5, f10M.ink, 'end', '700'),
      b10m(408, 152, 98, 24, f10M.amber, f10M.amber, 4),
      t10m(516, 169, '5.44 cm⁻¹', 12, f10M.ink, 'start', '700'),
      t10m(510, 210, 'μ grows 1.945 × — I grows, B halves', 11.5, f10M.ink, 'middle'),
      t10m(510, 232, 'quoted register for DCl: 5.46 cm⁻¹', 11.5, f10M.tealInk, 'middle'),
      t10m(510, 254, 'same bond, heavier dumbbell', 11.5, f10M.mid, 'middle'),
      b10m(30, 318, 620, 44, f10M.panel, f10M.amber),
      t10m(340, 338, 'swap hydrogen for deuterium and every line slides down — B 10.58 → 5.44 cm⁻¹, gaps 21.16 → 10.88 cm⁻¹', 12.5, f10M.ink, 'middle', '700'),
      t10m(340, 354, 'the same swap later drags the infrared band 2990 → 2144 cm⁻¹ — one isotope, both tasters', 11.5, f10M.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Follow the arithmetic down the chain. Heavier reduced mass means bigger moment of inertia, I = μr² with an unchanged r — and a bigger laziness means a SMALLER rotational constant, because B = h/(8π²cI) divides by I. Divide HCl’s 10.58 by the mass ratio of 1.945 and DCl’s constant lands at 5.44 cm⁻¹, against a quoted register value of 5.46 — whisker-close again. Every line in the comb slides down with it: the first drink falls from 21.16 to about 10.88 cm⁻¹, and the gaps halve. The heavier dumbbell is the lazier dumbbell, and lazy things turn slowly with small steps between their rungs. One swap of one bead, and the whole ladder relocates.' },
    { kind: 'para', text: 'Here is why this trick matters more than it looks. Chemists can hardly see isotopes — deuterium and hydrogen behave almost identically in a test tube, and no balance weighs one atom inside a bond. But the rotational taster weighs them instantly, because the reduced mass is exactly the thing the comb measures. Spot a comb with gaps near 10.9 cm⁻¹ where hydrogen chloride showed 21.16, and you have found deuterium without touching the sample. Spectroscopy built this way discovered deuterium in the first place: a faint extra line in a molecular spectrum that no known molecule could explain. The isotope probe is the taster acting as a scale for particles too small for any pan.' },
    { kind: 'heading', text: 'The Vibrational Taster: Balls on a Spring' },
    { kind: 'para', text: 'Turn to the second taster, the one the spring photograph owns. A chemical bond is not a rigid rod — it is a spring with a stiffness all its own. The two atoms pull toward each other when stretched, push apart when squeezed, and so the pair wobbles endlessly about its balance length. Physicists call the stiffness the force constant, written k, in units of newtons per metre: a big k is a stiff, hard spring, a small k a floppy one. And just like the spinning ladder, the wobble is quantised. The molecule may sit only on certain vibrational rungs, one photon moves it one rung (the rule Δv = ±1), and the rungs are even — every gap is the same height, hν, where ν is the spring’s natural wobble frequency.' },
    { kind: 'para', text: 'The spring’s own frequency comes from Hooke’s law, and the spectroscopy form of it reads ν̄ = (1/2πc)√(k/μ). Read it slowly, because every piece is a character you have met. The wavenumber ν̄ — the band position the spectrometer prints, in cm⁻¹ — grows with the square root of the stiffness k: stiffer bond, faster wobble, higher band. It SHRINKS with the square root of the reduced mass μ: heavier beads, slower wobble, lower band. The same reduced-mass seesaw that priced the spinner prices the spring — light beads fling fast, heavy beads lumber. One formula ties the two tasters together, and it hands you a two-dial recipe: measure the band, then solve for either the stiffness or the mass if you know the other.' },
    { kind: 'para', text: 'One more subtlety, and it is the gentlest shock in quantum mechanics: the lowest rung is not the floor. A classical spring can be told to hold perfectly still, but a quantum spring cannot. Even at rung zero — frozen, absolute zero, no energy added anywhere — the molecule still wobbles with a leftover energy E₀ = ½hν, half a quantum of its own fundamental. This is the zero-point energy, and it means no molecule ever sits perfectly still, not even at the coldest temperature the universe allows. The wobble is not heating; it is built into the quantum floor. Every spectrum you will ever take is taken on molecules that are already moving.' },
    { kind: 'para', text: 'The selection rule Δv = ±1 gives the infrared spectrum its simplest shape: since rungs are evenly spaced and one photon hops one rung, every allowed upward drink has the SAME energy — the gap hν. So a pure quantum spring would show one line. Real bonds stretch a little from perfect springs at large stretch, which smears the line into a broad band centred at the spring’s frequency — the fundamental band, the one deep tone of the bond. That single band position is the taster’s whole output, and it is enough: it measures the spring. Where the microwave taster weighed the dumbbell, the infrared taster prices its spring. The next walk runs the machine on hydrogen chloride and pulls out a number you can hold.' },
    { kind: 'heading', text: 'The Hydrogen Chloride Vibrational Walk and the Deuterium Shift' },
    { kind: 'para', text: 'Shine infrared light through hydrogen chloride gas and one strong band appears, centred at ν̄ = 2990 cm⁻¹. That is the H–Cl spring announcing itself: the fundamental drink, rung zero to rung one. The walk from band to stiffness has three steps, and the first is a conversion you have practised. Wavenumber to frequency: multiply by the speed of light, ν = cν̄, with c = 2.998 × 10¹⁰ cm s⁻¹ working in centimetres. So ν = 2.998 × 10¹⁰ × 2990, and the spring wobbles at ν = 8.96 × 10¹³ Hz — eighty-nine trillion wobbles every second. Check it against the ladder lesson: the infrared rung carries photons around 10¹³ Hz, and our band sits right on the register. The taster and the ladder agree.' },
    { kind: 'para', text: 'Step two is Hooke’s law run backwards. The recipe ν̄ = (1/2πc)√(k/μ) rearranges to k = μ(2πcν̄)² — reduced mass times the square of the wobble’s angular frequency. Feed in μ = 1.628 × 10⁻²⁷ kg from the rotational walk (the same seesaw serves both tasters) and the wobble frequency, and the force constant lands at k = 516 N m⁻¹ — the quoted register value, and the walk hits it exactly. Five hundred and sixteen newtons per metre: pull a hydrogen chloride bond one metre from its balance and it fights back with a force that would lift a small truck. Chemical bonds are stiff springs. Not iron-bar stiff, but far from floppy — and now the stiffness is a measured number, not an adjective.' },
    { kind: 'para', text: 'Step three is the isotope shift, and the seesaw predicts it before any spectrometer runs. Swap hydrogen for deuterium and the reduced mass grows 1.945 times; the wavenumber shrinks as one over the square root of μ. Take the square root of 1.945 — about 1.395 — and divide: 2990 divided by 1.395 gives 2144 cm⁻¹. That is exactly where the D–Cl band is found. The spring is essentially the same spring (same bond, same stiffness), but the heavier beads lumber through the same wobble more slowly, so the tone drops — a bass note where the light version rang a soprano note. Notice the contrast with the rotational probe: there the constant halved outright; here it drops by the milder factor of the square root.' },
    { kind: 'para', text: 'Put the two tasters together and the isotope trick doubles in power. The microwave comb moved by the full mass factor; the infrared band moved by its square root; and BOTH moves are pure bookkeeping on the seesaw formula, with no new physics needed. A chemist handed an unknown hydrogen halide can weigh the beads from the comb and price the spring from the band, and the two answers must agree on μ — one number, two doors, one consistency check. That is the quiet theme of this whole lesson: the molecule is a self-reporting instrument, and every door it opens reports the same underlying weights. Now widen the lens from one bond to a whole laboratory of bonds, because the band position does something even more useful than weighing: it names the bond’s family.' },
    { kind: 'heading', text: 'The Homonuclear Law and the Band Register' },
    { kind: 'para', text: 'Go back to the door-lock rule, because it now explains a silence you have walked past all your life. Nitrogen and oxygen make up almost all of the air, and both are homonuclear — two identical atoms sharing electrons perfectly. Perfect sharing means no dipole: the pair is electrically symmetric end to end. Stretch the bond and each atom moves symmetrically, the sharing stays perfect, and no dipole ever appears; the lock has no keyhole and no photon can turn the key. So N₂ and O₂ are infrared-silent — they show no fundamental band at all, not a weak one, not a shifted one, nothing. The air is transparent to infrared because of symmetry, not because the bonds are weak. Their springs are stiff; their doors simply do not exist.' },
    { kind: 'para', text: 'Carbon dioxide shows the same law with a twist worth savouring. Its two oxygen arms grip the central carbon identically, and in the SYMMETRIC stretch — both arms lengthening and shortening together — the dipoles of the two arms cancel and the band stays silent. But in the ASYMMETRIC stretch, one arm lengthens while the other shortens, the molecule’s charges slosh from one end to the other, and the lock swings open. That asymmetric stretch drinks hard at 2350 cm⁻¹, one of the strongest bands in infrared work. Same molecule, same springs: one motion silent, one motion loud, and the difference is nothing but symmetry. When you meet infrared spectroscopy in the laboratory chapters, this idea — count whether the motion moves the dipole — will settle half the questions before any table is opened.' },
    { kind: 'para', text: 'For bonds that DO carry a dipole, the band positions sort into a remarkably tidy register, and chemists use it as a price list. Bonds to hydrogen — the lightest bead, wobbling fastest — ring highest: the O–H stretch sits at 3200–3600 cm⁻¹ and the C–H stretch at 2850–3000 cm⁻¹. Double bonds, stiff springs, ring lower: the C=O stretch owns 1650–1750 cm⁻¹, and it is usually the sharpest spike in the whole spectrum. The table below collects the register, our walked molecules included. Read a band’s position, and you can often name the family without seeing the molecule at all — which is exactly how an infrared spectrometer earns its bench space, and exactly what the exercises ask you to do.' },
    { kind: 'heading', text: 'What the Tasters Buy' },
    { kind: 'para', text: 'Collect the harvest. From a microwave comb you get the rotational constant B, and from B the moment of inertia, and from I the bond length — geometry weighed by light. From the comb’s slide under isotope substitution you get the reduced mass again from a different door, which is how deuterium was found. From an infrared band you get the force constant k — the stiffness of a bond priced in newtons per metre — and from its isotope shift a second reading of the same seesaw. From WHICH bands appear at all you get the symmetry verdict: homonuclear pairs silent, asymmetric motions loud. Two tasters, one door-lock rule, and out come bond lengths, isotope masses, spring stiffnesses and symmetry verdicts.' },
    { kind: 'para', text: 'And the tasters scale up beyond single small molecules, because every bond in every molecule rings in its register window. A chemist who knows that O–H owns 3200–3600, C–H owns 2850–3000 and C=O owns 1650–1750 can read an unknown’s spectrum like a guest list — who came to the party, and who stayed home. That laboratory skill is built on exactly the two machines you walked today: the spinning dumbbell and the wobbling spring, both priced by the same reduced-mass seesaw, both gated by the same door-lock rule. The next lesson climbs one more rung of the ladder, to photons energetic enough to jump ELECTRONS rather than motions — and the door-lock idea rides along.' },
    { kind: 'callout', tone: 'definition', title: 'The rigid rotor, defined', text: 'The RIGID ROTOR is the model of a molecule as two masses joined by a bond of fixed length r. Its reduced mass is μ = m₁m₂/(m₁+m₂), the seesaw price of the pair. Its moment of inertia is I = μr², the rotational laziness. Its allowed spins carry energies E_J = BJ(J+1), where the ROTATIONAL CONSTANT B = h/(8π²cI) sets the whole ladder from one number. The selection rule ΔJ = ±1 admits one-rung hops, so microwave lines appear at ν̃ = 2B(J+1): equally spaced, and the spacing IS 2B. For hydrogen chloride the walk gives μ = 0.9801 amu = 1.628 × 10⁻²⁷ kg, I = 2.646 × 10⁻⁴⁷ kg m², B = 10.58 cm⁻¹, first line 21.16 cm⁻¹. In five-year-old words: a molecule spins like a twirled baton, but only at certain speeds, one step at a time. The steps leave an even ladder of dark lines, and the space between the lines tells you how heavy the baton is and how long its rod.' },
    { kind: 'callout', tone: 'definition', title: 'The selection rules, defined', text: 'The SELECTION RULES are the door-lock law of spectroscopy: a molecule may drink a photon only if the drink changes its dipole situation, and the rules name how far each motion may jump per photon. For rotation the rule is ΔJ = ±1 — one rung of spin per photon. For vibration the rule is Δv = ±1 — one rung of wobble per photon. A motion that never changes the dipole is forbidden to drink: homonuclear pairs like N₂ and O₂ have no dipole to change and stay infrared-silent, while carbon dioxide’s asymmetric stretch at 2350 cm⁻¹ swings a dipole and drinks hard. In five-year-old words: the molecule’s door has a picky lock. The photon must actually change how the molecule’s charge is arranged — and it may only push the motion up or down one step, never two. No change, no entry; one step, welcome in.' },
    { kind: 'callout', tone: 'definition', title: 'The quantum spring, defined', text: 'The QUANTUM SPRING (harmonic oscillator) models a bond as two masses on a spring of stiffness k, the FORCE CONSTANT in N m⁻¹. The band position follows Hooke’s law: ν̄ = (1/2πc)√(k/μ) — stiff springs ring high, heavy reduced masses ring low, and μ is the same seesaw mass the rotor used. The rule Δv = ±1 with evenly spaced rungs gives one fundamental band per mode. The lowest rung still carries the ZERO-POINT ENERGY E₀ = ½hν, so the wobble never stops, even at absolute zero. The hydrogen chloride walk: ν̄ = 2990 cm⁻¹ → ν = 8.96 × 10¹³ Hz → k = 516 N m⁻¹; the deuterium shift runs 2990/1.395 = 2144 cm⁻¹ by the 1/√μ law. In five-year-old words: a bond is a spring that is never allowed to hold still. Photons can bounce it one step harder, and the tone of the bounce tells you how stiff the spring is and how heavy the balls are.' },
    { kind: 'callout', tone: 'warn', title: 'The silent-gas trap', text: 'N₂ and O₂ fill 99% of every breath of air, and neither shows a single IR band — no dipole change, no absorption, the door never opens. Do not hunt for their fundamentals in an IR spectrum; reach for Raman instead, whose rule needs polarizability, not a dipole. CO₂ shows ONE strong band at 2350 cm⁻¹, not the family its three atoms might suggest — the symmetric stretch keeps the dipole at zero and stays silent.' },
    { kind: 'terms', items: [
      { term: 'reduced mass (μ)', def: 'the seesaw price of a dumbbell, μ = m₁m₂/(m₁+m₂) — the effective mass that spins and wobbles; hydrogen chloride’s reads 0.9801 amu and DCl’s 1.945 × that.' },
      { term: 'moment of inertia (I)', def: 'the rotational laziness, I = μr²; hydrogen chloride’s is 2.646 × 10⁻⁴⁷ kg m² — weighed by the spacing of a microwave comb, no ruler needed.' },
      { term: 'rotational constant (B)', def: 'the ladder-price B = h/(8π²cI); hydrogen chloride’s is 10.58 cm⁻¹ against a quoted 10.59, and the comb spacing is 2B = 21.16 cm⁻¹.' },
      { term: 'selection rule', def: 'the door-lock law: only photon drinks that change the dipole are allowed, one rung per photon — ΔJ = ±1 for spins, Δv = ±1 for stretches.' },
      { term: 'line comb', def: 'the even stack of microwave lines at ν̃ = 2B(J+1) — 21.16, 42.32, … cm⁻¹ for HCl — whose equal gap IS 2B, the whole rotor ladder folded into one spacing.' },
      { term: 'force constant (k)', def: 'the stiffness of the bond-spring in N m⁻¹, priced by ν̄ = (1/2πc)√(k/μ); the walk lands hydrogen chloride at k = 516 N m⁻¹.' },
      { term: 'zero-point energy (E₀)', def: 'the leftover wobble E₀ = ½hν on the lowest rung — molecules never sit perfectly still, not even at absolute zero.' },
      { term: 'homonuclear silence', def: 'the symmetry verdict for N₂ and O₂: identical atoms share electrons perfectly, no dipole ever appears, and the infrared door never opens; CO₂’s symmetric stretch is silent for the same reason while its asymmetric stretch drinks at 2350 cm⁻¹.' },
    ] },
    { kind: 'table', caption: 'the band register — which bond families drink where (cm⁻¹; LibreTexts spectroscopy modules and Pavia, with our walked molecules included)', head: ['bond or motion', 'band (cm⁻¹)', 'door verdict', 'what the row whispers'], rows: [
      ['O–H stretch', '3200–3600', 'drinks', 'broad and strong — the alcohol and water giveaway'],
      ['C–H stretch', '2850–3000', 'drinks', 'carried by nearly every organic molecule in the building'],
      ['C=O stretch', '1650–1750', 'drinks', 'the sharp carbonyl spike — ketones, aldehydes, acids'],
      ['H–Cl stretch', '2990', 'drinks', 'our walked band — k = 516 N m⁻¹ behind the tone'],
      ['D–Cl stretch', '2144', 'drinks', 'the deuterium shift: same spring, heavier beads, 2990/1.395'],
      ['CO₂ asymmetric stretch', '2350', 'drinks', 'one arm lengthens as the other shortens — the dipole sloshes'],
      ['N₂ / O₂', 'no band', 'silent', 'homonuclear pairs — no dipole change, no keyhole, no drink'],
      ['CO₂ symmetric stretch', 'no band', 'silent', 'both arms move together — the two dipoles cancel exactly'],
    ] },
    { kind: 'para', text: 'The register table is the bridge from physics to practice, so read it once more the way a bench chemist does. The first three rows are the permanent residents — O–H, C–H and C=O own fixed windows no matter which molecule carries them, because a bond’s tone is set by its two beads and its stiffness, not by the rest of the skeleton. The next two rows are our walked molecules: hydrogen chloride at 2990 and its deuterium twin at 2144, the 1/√μ law printed as data. The last two rows are the silences, and the silences are information too — a missing band proves a symmetry, which is a fact no balance or thermometer can hand you. Every row, loud or silent, came from the same two machines: the seesaw and the lock.' },
    { kind: 'exercises', title: 'Work the tasters', sets: [
      { level: 'L2', questions: [
        { q: 'Carbon monoxide, the breath-sensor gas, steps onto the rotor. Its register entry reads μ = 6.861 amu and its bond length is r = 1.128 Å. Walk the full rotational recipe — reduced mass to kilograms, moment of inertia, rotational constant, first line — and say where the comb opens.',
          solution: 'Sol. Convert the seesaw price first: one amu is 1.6605 × 10⁻²⁷ kg, so μ = 6.861 amu ≈ 1.139 × 10⁻²⁶ kg. Now, square the lever arm: r = 1.128 Å = 1.128 × 10⁻¹⁰ m, so r² ≈ 1.272 × 10⁻²⁰ m². So, multiply seesaw by lever arm squared: I = μr² ≈ 1.139 × 10⁻²⁶ × 1.272 × 10⁻²⁰ ≈ 1.449 × 10⁻⁴⁶ kg m² — the same rigid-rotor recipe that weighed hydrogen chloride. So, feed the constant: B = h/(8π²cI) lands at 1.924 cm⁻¹, about a fifth of hydrogen chloride’s 10.58, because carbon monoxide is the heavier dumbbell and lazy things climb short ladders. Hence, the comb opens with a first line at 2B = 3.85 cm⁻¹ and every later gap 3.85 cm⁻¹ — the pinned walk from μ = 6.861 amu to the first microwave drink.',
          answer: 'I = 1.449 × 10⁻⁴⁶ kg m², B = 1.924 cm⁻¹, first line 2B = 3.85 cm⁻¹',
          figures: [{ caption: 'the carbon monoxide walk ledger: μ 6.861 amu with r 1.128 Å feeds I = 1.449 × 10⁻⁴⁶ kg m², then B = 1.924 cm⁻¹, and the teal verdict opens the comb at 2B = 3.85 cm⁻¹.', svg: fphys10M(640, 270, 'A four-box ledger for the carbon monoxide rotational walk: the first box gives the reduced mass 6.861 amu, about 1.139 times ten to the minus twenty-sixth kilograms, with bond length 1.128 angstroms; the second box gives the moment of inertia 1.449 times ten to the minus forty-sixth kilograms metre squared; the third box gives the rotational constant 1.924 inverse centimetres, about a fifth of hydrogen chloride; the teal verdict box gives the first line 2B equal to 3.85 inverse centimetres with every gap 3.85.', [
            t10m(320, 22, 'the carbon monoxide walk — μ to I to B to the first line', 14, f10M.ink, 'middle', '700'),
            b10m(40, 40, 560, 44, f10M.white, f10M.sep, 6),
            t10m(320, 60, 'reduced mass: μ = 6.861 amu ≈ 1.139 × 10⁻²⁶ kg', 12.5, f10M.ink, 'middle', '700'),
            t10m(320, 76, 'bond length r = 1.128 Å', 11, f10M.tealInk, 'middle'),
            b10m(40, 92, 560, 44, f10M.white, f10M.sep, 6),
            t10m(320, 112, 'moment of inertia: I = μr² = 1.449 × 10⁻⁴⁶ kg m²', 12.5, f10M.ink, 'middle', '700'),
            t10m(320, 128, 'the same rigid-rotor recipe that weighed HCl', 11, f10M.tealInk, 'middle'),
            b10m(40, 144, 560, 44, f10M.white, f10M.sep, 6),
            t10m(320, 164, 'rotational constant: B = h/(8π²cI) = 1.924 cm⁻¹', 12.5, f10M.ink, 'middle', '700'),
            t10m(320, 180, 'about a fifth of HCl’s 10.58 — the heavier dumbbell', 11, f10M.tealInk, 'middle'),
            b10m(40, 196, 560, 48, f10M.panel, f10M.teal, 6),
            t10m(320, 218, 'first line: 2B = 3.85 cm⁻¹ — and every gap 3.85 cm⁻¹', 12.5, f10M.ink, 'middle', '700'),
            t10m(320, 236, 'deep microwave — heaviness stretches the comb’s scale', 11, f10M.tealInk, 'middle'),
          ]) }] },
        { q: 'Swap the hydrogen in hydrogen chloride for deuterium: the reduced mass grows 1.945 times, the bond length barely moves. Predict DCl’s rotational constant and the spacing of its comb, then check yourself against the quoted register.',
          solution: 'Sol. Name the chain first: heavier μ makes a bigger I = μr², and B = h/(8π²cI) divides by I, so the constant falls by the full mass factor. Now, divide: B(DCl) = 10.58/1.945 = 5.44 cm⁻¹. So, slide the comb: the first line is 2B = 10.88 cm⁻¹ and every gap matches it — half of HCl’s 21.16 spacing, because the lazy dumbbell climbs a shorter, denser ladder. So, check the register: the quoted value for DCl reads 5.46 cm⁻¹, and our walk from the mass ratio alone landed at 5.44 — whisker-close, the same trick that matched HCl’s 10.58 against 10.59. Hence, DCl’s rotational constant is 5.44 cm⁻¹ with comb gaps of 10.88 cm⁻¹, and one isotope swap moved every line in the spectrum without touching the chemistry.',
          answer: 'B(DCl) = 10.58/1.945 = 5.44 cm⁻¹ (quoted 5.46); comb gaps 2B = 10.88 cm⁻¹' },
        { q: 'A microwave comb for hydrogen chloride shows a line at 63.48 cm⁻¹. Using only the walked comb — first line 21.16 cm⁻¹, equal gaps — work out which jump made it, and confirm the line formula ν̃ = 2B(J+1) agrees.',
          solution: 'Sol. The comb is even: the first line sits at 21.16 cm⁻¹ and every neighbour is 21.16 away, because the lines sit at 2B(J+1) with B = 10.58 cm⁻¹. Now, count the gaps: 63.48/21.16 = 3, so the line is the third stick of the comb. So, read the jump: stick three is 2B(J+1) with J+1 = 3, that is J = 2 climbing to J = 3 — the two-to-three hop, allowed because ΔJ = +1 obeys the door rule. So, confirm by the ladder: the energy gap is E(3) − E(2) = 12B − 6B = 6B = 6 × 10.58 = 63.48 cm⁻¹, exactly the observed position. Hence, the 63.48 cm⁻¹ line is the J = 2 → 3 drink at 6B — found by counting equal gaps, then confirmed by the ladder arithmetic, which is the whole rigid-rotor machine in one paragraph.',
          answer: 'the J = 2 → 3 jump at 6B = 63.48 cm⁻¹ — the third stick of the even comb' },
      ] },
      { level: 'L4', questions: [
        { q: 'The H–Cl spring is priced by its own band. Starting from the measured fundamental at ν̄ = 2990 cm⁻¹, run the vibrational walk: convert to frequency, then rearrange Hooke’s law ν̄ = (1/2πc)√(k/μ) with μ = 1.628 × 10⁻²⁷ kg to land the force constant.',
          solution: 'Sol. Convert the band to a wobble: ν = cν̄ with c = 2.998 × 10¹⁰ cm s⁻¹, so ν = 2.998 × 10¹⁰ × 2990 = 8.96 × 10¹³ Hz — right on the infrared rung’s 10¹³ Hz register. Now, rearrange the spring law: ν̄ = (1/2πc)√(k/μ) turns into k = μ(2πcν̄)², reduced mass times the squared angular wobble. So, feed the numbers: 2πcν̄ ≈ 5.63 × 10¹⁴ s⁻¹, its square ≈ 3.17 × 10²⁹ s⁻², and times μ = 1.628 × 10⁻²⁷ kg gives k ≈ 516 N m⁻¹ — a bond that fights back with real force when stretched. Hence, the force constant of the H–Cl spring is k = 516 N m⁻¹, the quoted register value, priced from nothing but a band position and the seesaw mass the rotational walk already handed over.',
          answer: 'ν = 8.96 × 10¹³ Hz and k = μ(2πcν̄)² = 516 N m⁻¹ — the quoted register value',
          figures: [{ caption: 'the force-constant walk ledger: the band center 2990 cm⁻¹ converts through ν = cν̄ = 8.96 × 10¹³ Hz into the teal verdict k = μ(2πcν̄)² = 516 N m⁻¹.', svg: fphys10M(640, 220, 'A three-box ledger for the force-constant walk: the first box gives the band center 2990 inverse centimetres, the hydrogen chloride stretch on the infrared rung; the second box gives the frequency 8.96 times ten to the thirteenth hertz by multiplying by the speed of light; the teal verdict box gives the force constant k = 516 newtons per metre, Hooke’s law run backwards.', [
            t10m(320, 22, 'the force-constant walk — band to frequency to spring stiffness', 14, f10M.ink, 'middle', '700'),
            b10m(40, 40, 560, 44, f10M.white, f10M.sep, 6),
            t10m(320, 60, 'band center: ν̄ = 2990 cm⁻¹ (the H–Cl stretch)', 12.5, f10M.ink, 'middle', '700'),
            t10m(320, 76, 'the infrared rung — 10¹³ Hz country', 11, f10M.tealInk, 'middle'),
            b10m(40, 92, 560, 44, f10M.white, f10M.sep, 6),
            t10m(320, 112, 'frequency: ν = cν̄ = 8.96 × 10¹³ Hz', 12.5, f10M.ink, 'middle', '700'),
            t10m(320, 128, 'c = 2.998 × 10¹⁰ cm s⁻¹ does the converting', 11, f10M.tealInk, 'middle'),
            b10m(40, 144, 560, 52, f10M.panel, f10M.teal, 6),
            t10m(320, 166, 'force constant: k = μ(2πcν̄)² = 516 N m⁻¹', 12.5, f10M.ink, 'middle', '700'),
            t10m(320, 186, 'Hooke’s law run backwards — the spectrum prices the spring', 11, f10M.tealInk, 'middle'),
          ]) }] },
        { q: 'Predict before you look: deuterium chloride’s fundamental band. Use the 1/√μ law — the reduced mass grows 1.945 times while the spring stiffness barely changes — and give the D–Cl band position, checking the walk’s own numbers as you go.',
          solution: 'Sol. State the law first: ν̄ = (1/2πc)√(k/μ), and with k unchanged the band scales as one over the square root of the reduced mass. Now, take the square root: √1.945 = 1.395, so the deuterium band should sit at 2990 divided by 1.395. So, divide: 2990/1.395 = 2144 cm⁻¹ — a bass note below the hydrogen soprano, dropped by the square root rather than the full factor because frequency grows with the SQUARE ROOT of mass, not the mass itself. So, notice the contrast: the rotational constant fell by the full 1.945, but the band fell only by 1.395 — two tasters, two powers of the same isotope swap. Hence, the D–Cl fundamental drinks at 2144 cm⁻¹, exactly where the shift register puts it, and the prediction needed nothing but the seesaw and a square root.',
          answer: 'D–Cl band at 2990/1.395 = 2144 cm⁻¹ — the 1/√μ law, milder than the rotor’s full-factor drop' },
        { q: 'An unknown liquid is scanned in an infrared spectrometer. It shows a broad band near 3300 cm⁻¹, a sharp strong spike near 1700 cm⁻¹, and a small cluster near 2950 cm⁻¹. Read the band register and name every family the liquid carries — and say why the air in the sample cell never appears at all.',
          solution: 'Sol. Take the bands one at a time against the register. Now, the broad band near 3300 cm⁻¹ falls inside the O–H window 3200–3600 cm⁻¹ — broadness is the alcohol or water giveaway, so the liquid carries O–H. So, the sharp spike near 1700 cm⁻¹ falls inside the C=O window 1650–1750 cm⁻¹, and a sharp strong carbonyl spike names ketone, aldehyde or acid character. So, the cluster near 2950 cm⁻¹ falls inside the C–H window 2850–3000 cm⁻¹ — carbon-hydrogen riders, present in nearly every organic molecule. So, the air stays invisible for a symmetry reason, not a weakness: N₂ and O₂ are homonuclear pairs with no dipole to change, so their door never opens at any wavenumber. Hence, the liquid carries O–H, C=O and C–H families — an acid-flavoured guest list read straight off the register — while the nitrogen and oxygen of the air remain bandless witnesses.',
          answer: 'broad 3300 = O–H (3200–3600); sharp 1700 = C=O (1650–1750); cluster 2950 = C–H (2850–3000); N₂/O₂ silent — homonuclear, no dipole change' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A microwave photon meets a molecule of hydrogen chloride. The door-lock rule says the drink succeeds only if —',
        options: ['the spin moves exactly one rung — ΔJ = ±1 — and the tumbling charges make the dipole change as it turns', 'the spin skips every other rung — ΔJ = ±2 — which would put the comb at 4B(J+1)', 'the vibration changes instead — Δv = ±1 — because microwave light is infrared in disguise', 'the molecule has no dipole to change, since spinning never moves charge', 'any jump is allowed — the rotational ladder carries no door rule at all'],
        answer: 0,
        explain: 'The pinned rotational rule is ΔJ = ±1 with a dipole change, so option A is the law. Option B doubles the step, which would space the comb at 4B(J+1) — but the observed comb is even at 2B(J+1), so ±2 is not what spectra show. Option C crosses the tasters: Δv = ±1 governs the infrared spring, and microwave photons are too small for vibrational rungs. Option D describes the homonuclear silence of N₂ and O₂ — but HCl is polar, its charges genuinely slosh as it tumbles, so its door stands open. Option E deletes the door rule, yet the ladder only ever shows one-rung lines, which is the rule made visible.' },
      { q: 'The equal spacing of a molecule’s microwave comb measures —',
        options: ['B itself — one spacing per constant', '3B — the J(J+1) growth times three', '2B — the spacing IS twice the rotational constant, 21.16 cm⁻¹ for HCl', '4B — the second line’s position, repeated forever', 'BJ(J+1) — the full ladder formula serving as a spacing'],
        answer: 2,
        explain: 'Lines sit at 2B(J+1), so neighbours differ by exactly 2B — option C, and for HCl that is 21.16 cm⁻¹ — double of 10.58, one full gap. Option A undercounts by two and would claim B = 21.16, mistaking the first line for the constant. Option B invents a factor from the J(J+1) curvature, which bends the ladder but never the comb. Option D mistakes the second line’s position for the universal gap — 42.32 is one line, not the spacing law. Option E confuses a level energy with a difference: BJ(J+1) prices rungs, and it is the DIFFERENCES that stack the comb.' },
      { q: 'Our walked rotational constant for hydrogen chloride reads —',
        options: ['21.16 cm⁻¹ — but that is the first line, 2B, not the constant', '5.44 cm⁻¹ — but that is deuterium’s DCl constant', '2990 cm⁻¹ — but that is the infrared stretch, the other taster', '2.646 × 10⁻⁴⁷ kg m² — but that is the moment of inertia I, with units to match', '10.58 cm⁻¹ — with the quoted register at 10.59, whisker-close'],
        answer: 4,
        explain: 'The walk lands B = h/(8π²cI) = 10.58 cm⁻¹ against the quoted 10.59, so option E is correct. Option A quotes the first comb line 2B = 21.16 cm⁻¹ — an output, not the constant. Option B is the isotope probe’s answer for DCl, one bead heavier. Option C belongs to the vibrational taster entirely. Option D is the moment of inertia in kg m² — the laziness that ENTERS the formula, not the constant that comes out; its units give it away.' },
      { q: 'Nitrogen and oxygen make up almost all of the air, yet the infrared band register lists nothing for them. The reason —',
        options: ['their bonds are too stiff, so their bands fall outside the 3200–3600 cm⁻¹ window', 'their bands hide underneath the C–H stretch at 2850–3000 cm⁻¹', 'homonuclear pairs carry no dipole, and symmetric stretching never creates one — no keyhole, no drink', 'their vibrations are too fast for any laboratory spectrometer to catch', 'they only drink microwave light and refuse infrared on principle'],
        answer: 2,
        explain: 'Identical atoms share electrons perfectly, so stretching them symmetrically never moves the dipole, and the door-lock law shuts the door entirely — option C, the homonuclear silence. Option A confuses stiffness with permission: stiff bonds ring at high wavenumbers, but stiffness never mutes a band. Option B invents a hiding place — C–H owns 2850–3000, and nothing about N₂ or O₂ falls there or anywhere. Option D is equipment-bashing; the spectrometer sees fine, there is simply no line to see. Option E misplaces the silence: microwave absence follows the same symmetry law, and these molecules drink nothing in either window.' },
      { q: 'Swap the hydrogen bead of HCl for deuterium and the two tasters respond —',
        options: ['both constants double — heavier beads mean stronger springs and faster spins', 'nothing moves — isotopes leave spectra untouched', 'B grows while the band falls — the seesaw tips one way only', 'both shrink — B drops 10.58 → 5.44 cm⁻¹ and the band falls 2990 → 2144 cm⁻¹, by the full factor and its square root', 'the band rises — a heavier spring wobbles faster, not slower'],
        answer: 3,
        explain: 'Heavier μ means bigger I and a smaller B (the full 1.945 factor: 10.58/1.945 = 5.44), and the band falls by only the square root (2990/1.395 = 2144), so option D names both moves correctly. Option A has the direction backwards — heavier dumbbells are lazier and lumber, not sprint. Option B is false in both windows: the isotope moved the comb (deuterium was FOUND this way) and the band. Option C gets half the story: B falls with everything else, because I = μr² grows and B divides by it. Option E inverts Hooke’s law — frequency grows with the square root of stiffness but SHRINKS with the square root of mass.' },
    ] },
  ],
}
