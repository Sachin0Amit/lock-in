import type { Lesson } from '../../../src/data/library/types'

// Seat 10.6 · 'Light and Color: The Wave Ledger' · helper family P (f10P / g10P / fphys10P / *10p)
// — names disjoint from every sibling seat's family (10.1 owns f10K…/t10k…, 10.2
//   owns f10L…/t10l…, through 10.5), per the chapter contract in
//   docs/research/fphys-ch10-wip/SPEC_CORE.md. Engine truth:
//   pin_check_fphys10.py — 103/103 ALL GREEN before prose.

const f10P = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g10P = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys10P = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t10p = (x: number, y: number, s: string, size = 13, color = f10P.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g10P}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t10pp = (x: number, y: number, s: string, size = 13, color = f10P.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g10P}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l10p = (x1: number, y1: number, x2: number, y2: number, color = f10P.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b10p = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c10p = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a10p = (x1: number, y1: number, x2: number, y2: number, color = f10P.ink, w = 1.8, dash = ''): string =>
  l10p(x1, y1, x2, y2, color, w, dash) + c10p(x2, y2, 3.5, color)
export const d10p = (cx: number, cy: number, fill = f10P.orange, r = 4.5): string => c10p(cx, cy, r, fill)

/* Figure 1 geometry — the visible register as one bar on a 400–700 nm scale:
 * six proportional bands (violet and blue drawn neutral on the faint teal with
 * dark ink, green/yellow/orange/red as warm saturated fills with bold white
 * labels), edge ticks 400/450/500/570/590/620/700, a dashed sodium 589 marker
 * riding above the yellow band, end notes pricing both edges, and a teal
 * verdict strip carrying the two-end energies. */

/* Figure 2 geometry — the two-end walk as a ledger: a violet box (λ = 400 nm →
 * ν = 7.49 × 10¹⁴ Hz, E = 298.9 kJ mol⁻¹), a red box (λ = 700 nm → ν = 4.28 ×
 * 10¹⁴ Hz, E = 170.7 kJ mol⁻¹), a teal verdict strip reading about twice the
 * energy, and a footnote on the never-blinking triangle. */

/* Figure 3 geometry — the complement law in two side-by-side panels: left,
 * Cu²⁺(aq) drinks the red 600–700 band (170.7–203 kJ mol⁻¹) and the survivor
 * banks pale blue; right, the leaf drinks red and blue and the survivor banks
 * green; each panel a three-chip vertical ledger (drink → removal → survivor)
 * with a full-width amber verdict strip on the law. */

/* Figure 4 geometry — the absorption-vs-emission flip as twin electronic
 * staircases for sodium's 589 nm line: left, the flame absorbs (photon in,
 * electron climbs ground → excited, amber arrow); right, the lamp emits
 * (electron falls excited → ground, orange arrow, photon out); amber verdict
 * strip: one law, two directions. */

/* Solution figure S1 geometry — the converter walk as two three-chip rows with
 * arrows: 589 nm → 5.09 × 10¹⁴ Hz → 1.698 × 10⁴ cm⁻¹ and 450 nm → 6.662 ×
 * 10¹⁴ Hz → 2.222 × 10⁴ cm⁻¹, each row closed by a teal verdict strip. */

/* Solution figure S2 geometry — the complement ledger: three stacked boxes
 * (Cu²⁺ drinks 600–700 nm at 170.7–203 kJ mol⁻¹ → red removed, never reaches
 * the eye → the survivor banks pale blue), arrows between, teal verdict last. */

export const lessonFphys1006: Lesson = {
  id: 'pchem-light-waves-color',
  number: '10.6',
  title: 'Light and Color: The Wave Ledger',
  concepts: [
    'the wave triangle c = λν and its flipped ruler ν̄ = 1/λ in cm⁻¹ — one photon, two honest names',
    'the visible register 400–700 nm: violet 400–450, blue 450–500, green 500–570, yellow 570–590, orange 590–620, red 620–700',
    'the two-end walk: violet 400 nm → 7.49 × 10¹⁴ Hz and 298.9 kJ mol⁻¹; red 700 nm → 4.28 × 10¹⁴ Hz and 170.7 kJ mol⁻¹',
    'sodium’s 589 nm line = 5.09 × 10¹⁴ Hz = 1.698 × 10⁴ cm⁻¹ — the flame drinks it, the lamp pays it back',
    'the complement law: a thing’s color is the light it refuses — Cu²⁺(aq) drinks red 600–700 nm and banks pale blue',
    'chlorophyll drinks red and blue and banks green; the sodium lamp emits 589 nm; Rayleigh scatter ∝ 1/λ⁴ paints the sky',
    'the chapter close: every color you have ever seen is a Beer-Lambert subtraction riding an electronic transition',
  ],
  objectives: [
    'Run the wave triangle both ways — c = λν for frequency and ν̄ = 1/λ for wavenumber in cm⁻¹ — converting sodium’s 589 nm to 5.09 × 10¹⁴ Hz and 1.698 × 10⁴ cm⁻¹, and the blue edge 450 nm to 6.662 × 10¹⁴ Hz and 2.222 × 10⁴ cm⁻¹.',
    'Recite the visible register — violet 400–450, blue 450–500, green 500–570, yellow 570–590, orange 590–620, red 620–700 nm — and place any wavelength, including 589 and 450, on its correct band.',
    'Walk the two ends: violet 400 nm carries 298.9 kJ mol⁻¹ at 7.49 × 10¹⁴ Hz and red 700 nm carries 170.7 kJ mol⁻¹ at 4.28 × 10¹⁴ Hz — the eye’s one-octave window is also an energy ledger spanning about twice.',
    'Apply the complement law in both directions: given Cu²⁺(aq) drinks 600–700 nm, predict the pale blue survivor; given chlorophyll drinks red and blue, predict the green survivor; given a seen color, name the band that was refused.',
    'Distinguish absorption from emission through sodium’s one line — the flame absorbs 589 nm, the lamp emits it — and close the chapter: every color is a Beer-Lambert subtraction plus an electronic transition, with Rayleigh scatter ∝ 1/λ⁴ as the honest sky-blue exception.',
  ],
  prerequisites: ['pchem-electronic-preview'],
  sources: ['ncert-class-11-structure-of-atom', 'openstax-chemistry-2e', 'libretexts-spectroscopy-modules'],
  blocks: [
    { kind: 'para', text: 'Stand at the kitchen sink, fill a glass with water, and stir in half a spoonful of copper(II) sulfate. The blue crystals tumble under the surface, dissolve, and vanish — and the water turns a soft, pale blue, as if the glass had been quietly painted from the inside. Nobody added pigment. The solid crystals were blue, yes, but the solution reads a lighter, thinner blue than the powder ever did, and if you dilute it further the color fades again. Something in the water is choosing which light to keep. That choice — a drink here, a refusal there — is the whole story of color, and it can be priced down to the photon. This lesson closes the chapter by building the ledger that prices it: the wave triangle that converts any wavelength into a frequency and a wavenumber, the visible register from 400 to 700 nanometres walked end to end, the two-way trade of absorption and emission, and the complement law that says a thing’s color is the light it refuses. By the last quiz you will look at that pale beaker and see arithmetic.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-10-6-copper.webp', alt: 'a laboratory beaker of copper(II) sulfate solution glowing a soft pale blue on a bench, white light entering from one side', caption: 'the pale blue beaker — white light entered, the red band was drunk, and the survivor reached the eye.' },
    { kind: 'para', text: 'The photograph holds the question in one frame. White light from the room enters that beaker carrying every wavelength the eye can drink — the full 400 to 700 nanometre window — and the dissolved Cu²⁺ ions quietly drink one shelf of it. What they refuse keeps travelling, exits the far side, lands on your retina, and your brain files the survivor under pale blue. Nothing in that sentence needs paint or dye. Color, the chapter’s last claim, is bookkeeping: light goes in, bands are subtracted, and the remainder is what you see. The chapter has already built the two tools this ledger runs on. Lesson 10.2 built the subtraction engine — the Beer-Lambert law, counting exactly how much light a sample drinks on its way through. Lesson 10.4 built the reason certain bands get drunk at all — electronic transitions, the orbital jumps whose gaps price the photon. This lesson adds the last tool, the wave triangle, then walks the visible register band by band, meets sodium wearing one line two ways, states the complement law, and closes with the sentence every color you have ever seen obeys.' },
    { kind: 'heading', text: 'The Wave Triangle: One Photon, Two Rulers' },
    { kind: 'para', text: 'Begin where light begins behaving like something you can hold in your mind: ripples. Drop a stone in a pond and rings race outward — each ring a crest followed by a trough, the whole pattern repeating as it travels. Light does the same through empty space, only the pond is the universe and the ripples are electric and magnetic fields nudging each other along at a speed nothing else can match. Two numbers describe any ripple train. The wavelength, written λ and measured here in nanometres, is the distance from one crest to the next — the ripple’s length. The frequency, written ν and measured in hertz, counts how many crests pass a fixed point each second — the ripple’s arrival rate. The two are not free to choose separately. Long ripples saunter past a few at a time; short ripples crowd past in dense, hurried succession. Light ties them together with one of physics’ cleanest laws, and that law is the converter this whole lesson runs on.' },
    { kind: 'para', text: 'The law reads c = λν: the speed of light equals the wavelength times the frequency. Every color of light travels at the same speed — c = 2.998 × 10⁸ metres per second — so wavelength and frequency are two names for one photon, trading off against each other forever: long wavelength means low frequency, short wavelength means high frequency. Now run the walk the whole chapter keeps returning to. Sodium streetlights glow yellow at λ = 589 nm. Divide: ν = c/λ = 2.998 × 10⁸ ÷ 589 × 10⁻⁹ = 5.09 × 10¹⁴ hertz. Five hundred trillion crests arrive every second — that is what yellow is, counted honestly. The same walk prices any color you like: violet’s short ripples crowd through faster, red’s long ripples loaf through slower, and the triangle never has to be relearned. One speed, one law, every color in the window.' },
    { kind: 'para', text: 'Spectroscopy keeps a second ruler on the wall, and it is the one chemists actually quote on their charts: the wavenumber, written ν̄ and defined as one over the wavelength, ν̄ = 1/λ, reported in cm⁻¹ — reciprocal centimetres. Where frequency counts ripples per second, wavenumber counts ripples packed into one centimetre of travel. Sodium’s yellow line flips neatly: λ = 589 nm is 589 × 10⁻⁷ cm, so ν̄ = 1 ÷ (589 × 10⁻⁷) = 1.698 × 10⁴ cm⁻¹. Infrared and Raman spectra print their axes in exactly these units, which is why the flipped ruler earns its place: one glance at 1.698 × 10⁴ tells a spectroscopist where the line sits, and bigger wavenumber always means bigger photon. Two rulers, one photon — the triangle hands you whichever name the instrument in front of you prefers.' },
    { kind: 'para', text: 'Why carry both rulers? Because each answers a different question quickly. Frequency connects straight to photon energy — the faster the beat, the harder the punch — while wavenumber connects straight to spectra on paper, where positions are ruled off in centimetres. A wavelength you can picture with a pencil; a frequency you can feel in your bones; a wavenumber you can read off a chart. The exercises will run both conversions until they are reflexes, on sodium’s 589 and on the blue edge at 450 nm, which prices out to 6.662 × 10¹⁴ Hz and 2.222 × 10⁴ cm⁻¹. With the triangle in hand and the two rulers oiled, the register can finally be walked.' },
    { kind: 'callout', tone: 'definition', title: 'The wave triangle, defined', text: 'The WAVE TRIANGLE is the pair of statements that prices any wave of light: $c = \\lambda\\nu$ — the speed of light equals the wavelength times the frequency — and $\\bar{\\nu} = 1/\\lambda$ — the WAVENUMBER, quoted in cm⁻¹, is the wavelength flipped. Wavelength λ is the length of one ripple, measured in nanometres; frequency ν counts ripples arriving per second, measured in hertz; c is the one speed they share. Because every color travels at the same c, long λ forces slow ν and a small photon, while short λ forces fast ν and a big photon. In five-year-old words: light is the one pond where every ripple travels at the same fixed speed. Big lazy ripples arrive slowly — those are red. Tiny quick ripples hurry past — those are violet. The wavenumber just counts how many ripples fit in one centimetre instead of one second. Same wave, two counters, and you may use whichever counter the day needs.' },
    { kind: 'heading', text: 'The Visible Register: The Eye’s One-Octave Window' },
    { kind: 'para', text: 'Now the window itself. The eye drinks only one octave of the vast electromagnetic ladder the chapter opened with: wavelengths from 400 to 700 nanometres, the visible register. The register is carved into six working bands — violet 400–450, blue 450–500, green 500–570, yellow 570–590, orange 590–620, red 620–700 nanometres. Treat the boundaries as friendly bookkeeping rather than brick walls: a 585 nm light does not stop being greenish the instant it crosses 570, and no eye carries a ruler. The bands are agreed shelves, useful for naming where a line lives. What is not bookkeeping is the physics across the window. The triangle runs the same law from one end to the other, and the ends could not be more different: violet carries the biggest photon the eye can catch, red carries the smallest, and everything you have ever seen lives between those two prices. The table below is the chapter’s through-line register — six bands, honest edges, and the walk numbers pinned where they belong.' },
    { kind: 'table', caption: 'the visible register — six working bands from 400 to 700 nm, with the two-end walk and sodium’s line priced in place', head: ['band', 'wavelength range (nm)', 'what the band whispers'], rows: [
      ['violet', '400–450', 'the hottest end — 400 nm walks to 7.49 × 10¹⁴ Hz and 298.9 kJ mol⁻¹'],
      ['blue', '450–500', 'the converter practises here — 450 nm reads 6.662 × 10¹⁴ Hz and 2.222 × 10⁴ cm⁻¹'],
      ['green', '500–570', 'the leaf’s survivor band — chlorophyll drinks red and blue, green passes'],
      ['yellow', '570–590', 'sodium’s home — 589 nm reads 5.09 × 10¹⁴ Hz and 1.698 × 10⁴ cm⁻¹'],
      ['orange', '590–620', 'the sunset shelf — the long-path light just above sodium’s line'],
      ['red', '620–700', 'the lazy end — 700 nm walks to 4.28 × 10¹⁴ Hz and 170.7 kJ mol⁻¹'],
    ] },
    { kind: 'para', text: 'Walk the two ends and price them properly. The short end first: violet at 400 nm gives ν = c/λ = 2.998 × 10⁸ ÷ 400 × 10⁻⁹ = 7.49 × 10¹⁴ Hz, and the photon energy reads 298.9 kJ per mole of photons — enough push to drive real chemistry, which is why the ultraviolet just past this edge burns skin and bleaches dye. The long end: red at 700 nm gives ν = 2.998 × 10⁸ ÷ 700 × 10⁻⁹ = 4.28 × 10¹⁴ Hz and 170.7 kJ mol⁻¹ — a photon the eye still reads, but gently, the faintest push that survives as color. Now set the ends side by side: 298.9 against 170.7 is nearly a factor of two. The eye’s modest one-octave window is secretly a two-to-one energy spread, and every color between the ends is a photon priced by the same triangle that priced sodium’s yellow.' },
    { kind: 'para', text: 'The first figure lays the register out as a single bar, 400 to 700 nanometres, six bands wide, with sodium’s 589 nm line marked where it lives — the yellow band, one nanometre short of the orange border. Look at the bar left to right and you are watching photon energy drain away, ripple by lazier ripple, until the red end banks less than half its violet neighbor’s punch. The verdict strip carries the two-end walk in one line: 298.9 at the violet edge against 170.7 at the red edge, about double across a single window. Notice also what the drawing refuses to do — the violet and blue ends are drawn as plain neutral segments, because this lesson prices light with numbers, not with the very colors it is pricing. The bar is a ruler, not a rainbow.' },
    { kind: 'figure', caption: 'the visible register as one bar, 400 to 700 nm — six bands, sodium’s 589 nm marked in yellow, and the two-end energies 298.9 against 170.7 kJ mol⁻¹ banked in the verdict strip', svg: fphys10P(680, 300, 'The visible register as a horizontal bar from 400 to 700 nanometres: violet 400 to 450 and blue 450 to 500 drawn as neutral segments, green 500 to 570, yellow 570 to 590, orange 590 to 620 and red 620 to 700 as labeled bands, a dashed marker for sodium at 589 nanometres in the yellow band, end notes pricing violet at 298.9 and red at 170.7 kilojoules per mole, and a verdict strip about the one-octave window', [
      t10p(340, 26, 'the visible register — the eye’s one window, 400 to 700 nanometres', 15, f10P.ink, 'middle', '700'),
      b10p(80, 64, 93, 60, f10P.faint, f10P.faint, 0),
      b10p(173, 64, 94, 60, f10P.faint, f10P.faint, 0),
      b10p(267, 64, 131, 60, f10P.green, f10P.green, 0),
      b10p(398, 64, 37, 60, f10P.amber, f10P.amber, 0),
      b10p(435, 64, 56, 60, f10P.orange, f10P.orange, 0),
      b10p(491, 64, 149, 60, f10P.red, f10P.red, 0),
      l10p(80, 64, 640, 64, f10P.ink, 1.5),
      l10p(80, 124, 640, 124, f10P.ink, 1.5),
      t10p(126.5, 99, 'violet', 12, f10P.ink, 'middle', '700'),
      t10p(220, 99, 'blue', 12, f10P.ink, 'middle', '700'),
      t10pp(332.5, 99, 'green', 12.5, f10P.white, 'middle', '700'),
      t10pp(416.5, 99, 'yellow', 11, f10P.white, 'middle', '700'),
      t10pp(463, 99, 'orange', 11.5, f10P.white, 'middle', '700'),
      t10pp(565.5, 99, 'red', 12.5, f10P.white, 'middle', '700'),
      l10p(80, 124, 80, 132, f10P.ink, 1.2), l10p(173, 124, 173, 132, f10P.ink, 1.2), l10p(267, 124, 267, 132, f10P.ink, 1.2), l10p(398, 124, 398, 132, f10P.ink, 1.2), l10p(435, 124, 435, 132, f10P.ink, 1.2), l10p(491, 124, 491, 132, f10P.ink, 1.2), l10p(640, 124, 640, 132, f10P.ink, 1.2),
      t10p(80, 146, '400', 11, f10P.ink, 'middle'), t10p(173, 146, '450', 11, f10P.ink, 'middle'), t10p(267, 146, '500', 11, f10P.ink, 'middle'), t10p(398, 146, '570', 11, f10P.ink, 'middle'), t10p(435, 146, '590', 11, f10P.ink, 'middle'), t10p(491, 146, '620', 11, f10P.ink, 'middle'), t10p(640, 146, '700', 11, f10P.ink, 'middle'),
      t10p(360, 166, 'nanometres', 11, f10P.mid, 'middle'),
      l10p(433, 40, 433, 64, f10P.ink, 1.5, '6 4'),
      t10p(441, 52, 'sodium 589', 11, f10P.ink, 'start', '700'),
      t10p(80, 170, 'the hot end: violet 400 nm — 298.9 kJ mol⁻¹', 11.5, f10P.tealInk, 'start', '700'),
      t10p(640, 170, 'the lazy end: red 700 nm — 170.7 kJ mol⁻¹', 11.5, f10P.amber, 'end', '700'),
      b10p(40, 190, 600, 84, f10P.panel, f10P.teal, 8),
      t10p(340, 216, 'the eye’s whole window is one octave — 400 to 700 nm', 13, f10P.ink, 'middle', '700'),
      t10p(340, 240, 'violet 400 nm carries 298.9 kJ mol⁻¹; red 700 nm carries 170.7', 12, f10P.tealInk, 'middle'),
      t10p(340, 262, 'the window spans about twice the photon energy end to end', 12, f10P.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The second figure prices the two ends as a proper ledger — the chapter’s signature form, one last time. The violet box runs the triangle and banks 7.49 × 10¹⁴ Hz and 298.9 kJ mol⁻¹. The red box runs the identical triangle and banks 4.28 × 10¹⁴ Hz and 170.7. Nothing changed between the two rows except the wavelength; that is the entire point. One law, one fixed speed, two very different photons — and the eye, which drinks the whole spread without complaint, files it all under the single word light. When a ledger this clean closes, you can trust it: the same triangle will price sodium’s line, the leaf’s survivors, and the beaker’s refusal in the sections ahead.' },
    { kind: 'figure', caption: 'the two-end walk as a ledger — violet 400 nm banked at 7.49 × 10¹⁴ Hz and 298.9 kJ mol⁻¹, red 700 nm banked at 4.28 × 10¹⁴ Hz and 170.7, and a teal verdict: about twice the energy across one window', svg: fphys10P(680, 360, 'The two-end walk as a ledger: a violet box converting 400 nanometres to 7.49 times ten to the fourteenth hertz and 298.9 kilojoules per mole, a red box converting 700 nanometres to 4.28 times ten to the fourteenth hertz and 170.7 kilojoules per mole, and a teal verdict strip reading about twice the energy across one window', [
      t10p(340, 26, 'the two-end walk — violet and red priced in the same triangle', 15, f10P.ink, 'middle', '700'),
      b10p(40, 50, 600, 76, f10P.white, f10P.sep, 8),
      t10p(340, 76, 'violet end — λ = 400 nm → ν = c/λ = 7.49 × 10¹⁴ Hz', 13.5, f10P.ink, 'middle', '700'),
      t10p(340, 100, 'photon energy 298.9 kJ mol⁻¹ — the hottest ticket the eye can cash', 12, f10P.tealInk, 'middle'),
      a10p(340, 130, 340, 146, f10P.ink, 2),
      b10p(40, 150, 600, 76, f10P.white, f10P.sep, 8),
      t10p(340, 176, 'red end — λ = 700 nm → ν = c/λ = 4.28 × 10¹⁴ Hz', 13.5, f10P.ink, 'middle', '700'),
      t10p(340, 200, 'photon energy 170.7 kJ mol⁻¹ — the laziest ticket still read as light', 12, f10P.tealInk, 'middle'),
      a10p(340, 230, 340, 246, f10P.ink, 2),
      b10p(40, 250, 600, 76, f10P.panel, f10P.teal, 8),
      t10p(340, 276, 'the ledger verdict: 298.9 against 170.7 — about twice the energy', 13.5, f10P.ink, 'middle', '700'),
      t10p(340, 300, 'same speed, same triangle — only the wavelength changed', 12, f10P.tealInk, 'middle'),
      t10p(340, 344, 'wavelength up, frequency down, energy down — the triangle never blinks', 12, f10P.mid, 'middle'),
    ]) },
    { kind: 'heading', text: 'Drinking and Glowing: Absorption against Emission' },
    { kind: 'para', text: 'A ledger of bands, though, is only inventory. The register comes alive when something starts drinking from it — when a beaker, a leaf, or a cloud of hot vapor takes one band out of the passing light. The first direction is absorption, and you already own the picture. When light passes through a thing, the thing may drink one band of it: photons of a particular wavelength vanish from the beam, and their energy is lifted into the drinker. The register remembers the theft as a gap. White light enters; red 600–700 leaves the party; everything else passes on. Sodium demonstrates the drink in the classic flame test: hold a sodium salt in a flame with white light shining through, and the beam comes out missing exactly 589 nm — a dark line where yellow used to be, because the sodium atoms drank it. The band a flame absorbs is not chosen at random; the atom’s own energy ladder decides which photons it can swallow, as the chapter’s electronic-preview lesson established. Absorption is subtraction with a name.' },
    { kind: 'para', text: 'The second direction is emission, and sodium wears it on every street at night. Excite sodium atoms — the flame’s heat does it in the test, the lamp’s electric discharge does it in the street — and when the excited electrons fall back down their ladder, the atoms pay the energy back as light: the lamp emits 589 nm, the familiar warm yellow of the avenue. Same wavelength, same photon, opposite direction of travel. Absorption took the photon up into the atom; emission hands it back down. The two acts are one law run in two directions, and the ledger’s beauty is that the price never changes: 589 nm, 5.09 × 10¹⁴ Hz, 1.698 × 10⁴ cm⁻¹, whether the photon is being drunk or being paid. The flame writes the line as a dark bar; the lamp writes the same line as a bright bar. Same ink, same number, opposite sign.' },
    { kind: 'para', text: 'The third figure sets the two directions side by side, drawn as one electronic staircase climbed twice. On the left, the flame: a 589 nm photon arrives, the electron jumps from the ground level to the excited level, and the photon vanishes into the jump — absorption, the up direction. On the right, the lamp: the electron falls from the excited level back to the ground level, and the 589 nm photon leaves — emission, the down direction. Same steps, same price, opposite sign, which is exactly why a chemist can read a lamp and a flame with the same line.' },
    { kind: 'figure', caption: 'one line, two directions — the flame absorbs 589 nm as the electron climbs, the lamp emits 589 nm as the electron falls, and the price never changes', svg: fphys10P(680, 400, 'Two electronic staircases for sodium at 589 nanometres: on the left the flame absorbs, a photon arrives and the electron jumps from the ground level up to the excited level; on the right the lamp emits, the electron falls from the excited level down to the ground level and the 589 nanometre photon leaves; a verdict strip reads one law, two directions', [
      t10p(340, 26, 'one line, two directions — sodium at 589 nm', 15, f10P.ink, 'middle', '700'),
      b10p(40, 50, 290, 260, f10P.white, f10P.sep, 8),
      t10p(185, 76, 'the flame — absorption', 13.5, f10P.amber, 'middle', '700'),
      t10p(185, 96, 'the flame drinks a passing 589 nm photon', 11.5, f10P.ink, 'middle'),
      l10p(80, 150, 290, 150, f10P.ink, 2),
      l10p(80, 220, 290, 220, f10P.ink, 2),
      t10p(86, 144, 'excited', 10.5, f10P.ink, 'start'),
      t10p(86, 214, 'ground', 10.5, f10P.ink, 'start'),
      d10p(150, 220, f10P.orange, 6),
      a10p(150, 212, 150, 158, f10P.amber, 2.5),
      t10p(162, 185, '589 nm in', 11.5, f10P.amber, 'start', '700'),
      t10p(185, 250, 'the photon vanishes into the jump', 11, f10P.tealInk, 'middle'),
      b10p(350, 50, 290, 260, f10P.white, f10P.sep, 8),
      t10p(495, 76, 'the lamp — emission', 13.5, f10P.orange, 'middle', '700'),
      t10p(495, 96, 'the lamp hands a 589 nm photon back out', 11.5, f10P.ink, 'middle'),
      l10p(390, 150, 600, 150, f10P.ink, 2),
      l10p(390, 220, 600, 220, f10P.ink, 2),
      t10p(396, 144, 'excited', 10.5, f10P.ink, 'start'),
      t10p(396, 214, 'ground', 10.5, f10P.ink, 'start'),
      d10p(460, 150, f10P.orange, 6),
      a10p(460, 158, 460, 212, f10P.orange, 2.5),
      t10p(472, 185, '589 nm out', 11.5, f10P.orange, 'start', '700'),
      t10p(495, 250, 'the jump pays the photon back — same 589', 11, f10P.tealInk, 'middle'),
      b10p(40, 330, 600, 54, f10P.panel, f10P.amber, 8),
      t10p(340, 352, 'one law, two directions: the flame absorbs 589 nm, the lamp emits 589 nm', 13, f10P.ink, 'middle', '700'),
      t10p(340, 372, '5.09 × 10¹⁴ Hz of photon, drunk up or paid back down', 11.5, f10P.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Why does the same line serve both directions? Because both are the same staircase. A photon can only be drunk if its energy exactly matches a step the atom’s electrons can climb, and once that step is climbed, the fall back down pays out the same energy as light of the same color. There is no third outcome: a photon that does not match a step passes through untouched, and a photon that does match is taken whole. The flame’s dark 589 line and the streetlamp’s bright 589 glow are one sodium staircase read up or down — the first taste of the theme the chapter closes on: color is bookkeeping, and the books balance in both directions.' },
    { kind: 'heading', text: 'The Complement Law: The Survivor Paints the Color' },
    { kind: 'para', text: 'Now the law the whole lesson was built to state, and it begins in the opening beaker. White light offers Cu²⁺(aq) the entire register, 400 to 700 nanometres. The ion drinks one shelf — the deep-red band from 600 to 700 nanometres, photons worth 170.7 to 203 kJ mol⁻¹ — and refuses everything else. The refused light travels on, reaches the eye, and the brain names the survivor: pale blue. The complement law reads: a thing’s color is the complement of the light it drinks. You never see the photons that were eaten; you see the photons that survived the meal. Pale blue is not a possession of the solution — it is the shape of the hole the ion left in white light. The beaker looks the way it looks because of an absence, and the absence can be named to the nanometre.' },
    { kind: 'para', text: 'The law runs the living world too. A leaf is green because chlorophyll drinks two shelves at once — the red band 600–700 and the blue band 450–500 — and refuses the middle. Green, 500–570, passes the leaf by, reflects off its surface, and lands on the eye. The leaf does not make green light and does not own green paint; it is green because it drinks everything else. Run the law in reverse and it becomes a prediction machine, which is what makes it chemistry instead of trivia. Tell me what a thing drinks and I will name its color. Tell me its color and I will name the band it refused. The pale beaker confesses a red drinker. The summer hedge confesses a red-and-blue drinker. One law, read forward or backward, prices both.' },
    { kind: 'para', text: 'The fourth figure draws the law twice over, panel against panel. On the left, the copper ledger: the ion drinks red 600–700, the drink removes red from the passing light, and the survivor banks pale blue. On the right, the leaf ledger: chlorophyll drinks red and blue, the middle band passes through un-drunk, and the survivor banks green. Two drinkers, two different shelves refused, two colors the eye is allowed to see. The verdict strip underneath states the law that both panels obey: a thing’s color is the light it refuses to drink.' },
    { kind: 'callout', tone: 'definition', title: 'The complement law, defined', text: 'The COMPLEMENT LAW of color states: the color a thing shows is the complement of the color it absorbs. White light offers the whole visible register, 400–700 nm; the thing drinks its bands; the surviving wavelengths travel to the eye and are named as the thing’s color. Cu²⁺(aq) absorbs the red band 600–700 nm, so its complement — pale blue — survives to the eye. Chlorophyll absorbs red 600–700 and blue 450–500, so green 500–570 survives and the leaf reads green. The seen color is never the drunk color; the drunk band is precisely what the eye is not shown. In five-year-old words: color is not what a thing keeps; it is what a thing refuses. The light is a plate of snacks. The eater eats its favorite colors, and whatever is left on the plate is what you get to look at. You never see the snack that was eaten — only the snack that survived.' },
    { kind: 'figure', caption: 'the complement law in two panels — Cu²⁺(aq) drinks red 600–700 and banks pale blue; the leaf drinks red and blue and banks green; the eye always sees the survivor', svg: fphys10P(680, 410, 'The complement law in two panels: copper two plus solution drinks the red band 600 to 700 nanometres at 170.7 to 203 kilojoules per mole and the pale blue survivor reaches the eye; a leaf drinks red 600 to 700 and blue 450 to 500 and the green survivor 500 to 570 reaches the eye; a verdict strip reads color equals the light refused', [
      t10p(340, 26, 'the complement law — the survivor paints the color', 15, f10P.ink, 'middle', '700'),
      b10p(40, 50, 290, 270, f10P.white, f10P.sep, 8),
      t10p(185, 76, 'Cu²⁺(aq) — the pale blue beaker', 13, f10P.ink, 'middle', '700'),
      b10p(60, 92, 250, 54, f10P.panel, f10P.red, 8),
      t10p(185, 114, 'drinks red — the 600–700 nm band', 12.5, f10P.ink, 'middle', '700'),
      t10p(185, 134, 'photon energy 170.7–203 kJ mol⁻¹', 11.5, f10P.tealInk, 'middle'),
      a10p(185, 150, 185, 166, f10P.ink, 2),
      b10p(60, 170, 250, 54, f10P.white, f10P.sep, 8),
      t10p(185, 192, 'the red photons never reach the eye', 12, f10P.ink, 'middle', '700'),
      t10p(185, 212, 'a drink leaves no light behind', 11.5, f10P.tealInk, 'middle'),
      a10p(185, 228, 185, 244, f10P.ink, 2),
      b10p(60, 248, 250, 62, f10P.panel, f10P.teal, 8),
      t10p(185, 272, 'the survivor banks pale blue', 12.5, f10P.ink, 'middle', '700'),
      t10p(185, 294, 'what you see is the light it refused', 11.5, f10P.tealInk, 'middle'),
      b10p(350, 50, 290, 270, f10P.white, f10P.sep, 8),
      t10p(495, 76, 'a green leaf — chlorophyll at work', 13, f10P.ink, 'middle', '700'),
      b10p(360, 92, 250, 54, f10P.panel, f10P.red, 8),
      t10p(495, 114, 'drinks red 600–700 and blue 450–500', 12, f10P.ink, 'middle', '700'),
      t10p(495, 134, 'two shelves gone from the offering', 11.5, f10P.tealInk, 'middle'),
      a10p(495, 150, 495, 166, f10P.ink, 2),
      b10p(360, 170, 250, 54, f10P.white, f10P.sep, 8),
      t10p(495, 192, 'green 500–570 passes through un-drunk', 12, f10P.ink, 'middle', '700'),
      t10p(495, 212, 'and reflects off the leaf', 11.5, f10P.tealInk, 'middle'),
      a10p(495, 228, 495, 244, f10P.ink, 2),
      b10p(360, 248, 250, 62, f10P.panel, f10P.green, 8),
      t10p(495, 272, 'the survivor banks green', 12.5, f10P.ink, 'middle', '700'),
      t10p(495, 294, 'the leaf wears the light it refused', 11.5, f10P.tealInk, 'middle'),
      b10p(40, 330, 600, 60, f10P.panel, f10P.amber, 8),
      t10p(340, 354, 'the complement law: a thing’s color is the light it refuses', 13.5, f10P.ink, 'middle', '700'),
      t10p(340, 376, 'Cu²⁺ banks pale blue; the leaf banks green — the eye sees the survivor', 12, f10P.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Notice what the law demands of you: honesty about the drunk band, not the seen color. The amateur question is “why is it blue?” and the amateur answer is “because it is blue”. The ledger question is “what did it drink?” — and the answer, red 600–700, is the one that predicts, connects, and lasts. The law also guards against a tempting error: the color you see is never the color that was drunk. A red-drinking solution can never look red, because red is the one band the eye is not allowed to see there; a blue-looking solution is telling you about a drink on the opposite side of the register. Keep two columns in your notebook — drinks on the left, survivors on the right — and the complement law will not trip you once. It converts looking into pricing, which is the whole trade of this chapter.' },
    { kind: 'heading', text: 'Why the Sky Is Blue: The Scatter Tax' },
    { kind: 'para', text: 'One color in nature refuses to fit the drink-and-refuse story, and honesty requires the exception to be named. The sky is blue, but air does not drink blue light — it redirects it. Molecules of nitrogen and oxygen are far smaller than a wavelength of visible light, and such tiny scatterers bounce light with a strength that grows as one over the fourth power of the wavelength: Rayleigh scatter, ∝ 1/λ⁴. Short wavelengths are scattered hardest, so the violet-and-blue end of the register is flung across the whole dome of the sky while red photons run nearly straight through. The blue overhead is a redirect, not a drink, and the full account of scattering belongs to the physics book — an honest cross-reference, not re-taught here. What this ledger can still claim is the pattern: once again the short end of the register wins the visible show, and once again the win is priced by a power of the wavelength.' },
    { kind: 'para', text: 'The same tax explains the sunset, and the explanation doubles as a check on the law. Near the horizon, sunlight crosses a much longer slab of air than it does at noon; the short wavelengths are scattered out of the beam long before arrival, and what survives the long journey is the long end — orange and red, the lazy photons, the sunset shelf. Daytime sky and evening sky are one law read at two path lengths: scatter hard over a short path and blue fills the dome; scatter hard over a long path and blue is gone before you look. And sodium closes its cameo here, wearing both uniforms in the same paragraph: the streetlamp’s yellow at 589 nm is emission, the atom paying light back, while the flame test showed the same line as absorption, the atom drinking it up. One line, two directions, and a sky priced by 1/λ⁴ between them — the register’s whole cast on stage at once.' },
    { kind: 'heading', text: 'The Chapter Closes: Every Color Is a Subtraction' },
    { kind: 'para', text: 'Step back and read the chapter whole, because this lesson is its last page and the page is one sentence: every color you have ever seen is a Beer-Lambert subtraction riding an electronic transition. The subtraction is lesson 10.2’s law — how much light the sample drank, priced by path length and concentration, turning deeper color into bigger numbers. The transition is lesson 10.4’s register — which bands the sample was able to drink at all, priced by the gaps between orbitals. The wave triangle, built this lesson, converts between the three currencies — wavelength, frequency, wavenumber — so the whole ledger speaks one language. Run the closing inventory through it. Cu²⁺(aq)’s pale blue: a gap able to drink 600–700 nm, with Beer-Lambert deciding how pale. Chlorophyll’s green: gaps drinking red and blue, the middle band surviving. Sodium’s yellow: one atomic gap at 589 nm, worn two ways. One law chooses the bands, one law sets the depth, one triangle prices the ticket — and that is the entire machinery of color.' },
    { kind: 'callout', tone: 'definition', title: 'The electronic transition, defined', text: 'An ELECTRONIC TRANSITION is a photon-driven jump of an electron between orbitals, and the gap between the two orbitals prices the photon: only a wavelength whose photon energy matches the gap can be drunk, and the same wavelength is paid back as light when the electron falls. This is lesson 10.4’s register wearing color’s clothes — the bands that Cu²⁺(aq) and chlorophyll drink are electronic transitions, and the Beer-Lambert law of lesson 10.2 counts how deeply each band is drunk. In five-year-old words: the electron lives on a staircase. A photon that carries exactly the price of one step can lift the electron up — that is absorption. When the electron steps back down, it hands the price back out as light — that is emission. A photon with the wrong price passes by, ignored. Every color you have ever seen is one of these staircases being climbed or descended, with the leftovers named as color.' },
    { kind: 'para', text: 'The ledger, then, closes balanced, and it is worth reading the whole balance sheet once before the exercises drill it. You own the triangle, c = λν with ν̄ = 1/λ in cm⁻¹, run on sodium 589 to 5.09 × 10¹⁴ Hz and 1.698 × 10⁴ cm⁻¹, and on the blue edge 450 to 6.662 × 10¹⁴ Hz and 2.222 × 10⁴. You own the register, 400 to 700 in six priced bands, with the two-end walk banked: violet 298.9 kJ mol⁻¹ against red 170.7, about double. You own absorption and emission as one staircase climbed in two directions, priced identically both ways. You own the complement law — the survivor paints the color — from the beaker to the leaf. And you own the honest exception: Rayleigh scatter, ∝ 1/λ⁴, redirecting rather than drinking, the physics book’s chapter that this ledger only points at.' },
    { kind: 'para', text: 'And so back to the sink, one last time. The beaker sits in the window light, unremarkable, a little pale. You now know its whole secret account. White light offered 400 to 700 nanometres. A gap in the Cu²⁺ ion drank the red shelf at 170.7 to 203 kJ mol⁻¹, the Beer-Lambert engine set how deep the drink went, and the survivor crossed the glass and your eye filed it under pale blue. Nothing was painted. Everything was priced. That is the chapter’s parting gift, and it is a permanent one: you will never again see a color as a bare fact. You will see it as a ledger — a refusal with a wavelength, a survivor with a price — and you will know exactly how to read it.' },
    { kind: 'terms', items: [
      { term: 'wave triangle', def: 'the pricing pair c = λν and ν̄ = 1/λ: frequency is the fixed speed of light divided by wavelength, and the wavenumber is the wavelength flipped into cm⁻¹; every color in the lesson walks through it.' },
      { term: 'wavenumber (ν̄)', def: '1/λ quoted in cm⁻¹, spectroscopy’s favorite ruler; sodium yellow reads 1.698 × 10⁴ cm⁻¹ — bigger wavenumber, bigger photon.' },
      { term: 'visible register', def: 'the eye’s one-octave window, 400–700 nm, in six bands: violet 400–450, blue 450–500, green 500–570, yellow 570–590, orange 590–620, red 620–700.' },
      { term: 'absorption', def: 'a photon drunk: the wavelength vanishes from the passing light and its energy lifts an electron up a gap; the flame test absorbs sodium’s 589 nm line.' },
      { term: 'emission', def: 'a photon paid back: the electron falls down its gap and the wavelength leaves as light; the sodium lamp emits 589 nm at 5.09 × 10¹⁴ Hz — absorption’s down direction.' },
      { term: 'complement law', def: 'a thing’s color is the light it refuses to drink; the survivor reaches the eye and is named the color — Cu²⁺(aq) drinks red 600–700 nm and banks pale blue.' },
      { term: 'Rayleigh scatter', def: 'tiny air particles redirect short wavelengths hardest, strength ∝ 1/λ⁴ — the sky’s blue and the sunset’s red; a redirect, not a drink, and the physics book owns the full account.' },
    ] },
    { kind: 'exercises', title: 'Work the ledger', sets: [
      { level: 'L2', questions: [
        { q: 'Sodium streetlights glow yellow at 589 nm. Walk the converter: turn 589 nm into a frequency in hertz through c = λν, then into a wavenumber in cm⁻¹ through ν̄ = 1/λ, and say which ruler a spectroscopist would quote for the line.',
          solution: 'Sol. Lay the triangle on the table: c = λν with c = 2.998 × 10⁸ m s⁻¹ and λ = 589 nm = 589 × 10⁻⁹ m. Now, divide: ν = c/λ = 2.998 × 10⁸ ÷ 589 × 10⁻⁹ = 5.09 × 10¹⁴ Hz — five hundred trillion ripples arriving every second. So, flip to the second ruler: ν̄ = 1/λ = 1 ÷ (589 × 10⁻⁷ cm) = 1.698 × 10⁴ cm⁻¹, the same line counted per centimetre instead of per second. So, read the two names against each other: the wavenumber is the compact signature a spectroscopist quotes, because spectra are printed on cm⁻¹ axes and 1.698 × 10⁴ places the line at a glance. Hence, sodium’s 589 nm line prices at 5.09 × 10¹⁴ Hz by the frequency ruler and 1.698 × 10⁴ cm⁻¹ by the wavenumber ruler — one photon, two honest names.',
          answer: 'ν = 5.09 × 10¹⁴ Hz; ν̄ = 1.698 × 10⁴ cm⁻¹ — one 589 nm photon, two rulers',
          figures: [{ caption: 'the converter walk: 589 nm to 5.09 × 10¹⁴ Hz to 1.698 × 10⁴ cm⁻¹, and 450 nm to 6.662 × 10¹⁴ Hz to 2.222 × 10⁴ cm⁻¹ — one triangle, three rulers', svg: fphys10P(640, 330, 'The converter walk as two rows of three chips: sodium yellow 589 nanometres converts to a frequency of 5.09 times ten to the fourteenth hertz and a wavenumber of 1.698 times ten to the fourth reciprocal centimetres; blue 450 nanometres converts to 6.662 times ten to the fourteenth hertz and 2.222 times ten to the fourth reciprocal centimetres; each row closes with a teal verdict strip', [
            t10p(320, 24, 'the converter walk — one wavelength, three rulers', 14.5, f10P.ink, 'middle', '700'),
            b10p(40, 44, 180, 60, f10P.white, f10P.sep, 6),
            t10p(130, 68, '589 nm', 13, f10P.ink, 'middle', '700'),
            t10p(130, 88, 'sodium yellow', 11, f10P.mid, 'middle'),
            a10p(222, 74, 228, 74, f10P.ink, 2),
            b10p(230, 44, 180, 60, f10P.white, f10P.sep, 6),
            t10p(320, 68, '5.09 × 10¹⁴ Hz', 12.5, f10P.ink, 'middle', '700'),
            t10p(320, 88, 'frequency: c/λ', 11, f10P.tealInk, 'middle'),
            a10p(412, 74, 418, 74, f10P.ink, 2),
            b10p(420, 44, 180, 60, f10P.white, f10P.sep, 6),
            t10p(510, 68, '1.698 × 10⁴ cm⁻¹', 12.5, f10P.ink, 'middle', '700'),
            t10p(510, 88, 'wavenumber: 1/λ', 11, f10P.tealInk, 'middle'),
            b10p(40, 116, 560, 44, f10P.panel, f10P.teal, 6),
            t10p(320, 142, 'sodium’s line, priced in all three rulers — nm, Hz, cm⁻¹', 12.5, f10P.ink, 'middle', '700'),
            b10p(40, 176, 180, 60, f10P.white, f10P.sep, 6),
            t10p(130, 200, '450 nm', 13, f10P.ink, 'middle', '700'),
            t10p(130, 220, 'the blue edge', 11, f10P.mid, 'middle'),
            a10p(222, 206, 228, 206, f10P.ink, 2),
            b10p(230, 176, 180, 60, f10P.white, f10P.sep, 6),
            t10p(320, 200, '6.662 × 10¹⁴ Hz', 12.5, f10P.ink, 'middle', '700'),
            t10p(320, 220, 'frequency: c/λ', 11, f10P.tealInk, 'middle'),
            a10p(412, 206, 418, 206, f10P.ink, 2),
            b10p(420, 176, 180, 60, f10P.white, f10P.sep, 6),
            t10p(510, 200, '2.222 × 10⁴ cm⁻¹', 12.5, f10P.ink, 'middle', '700'),
            t10p(510, 220, 'wavenumber: 1/λ', 11, f10P.tealInk, 'middle'),
            b10p(40, 248, 560, 44, f10P.panel, f10P.teal, 6),
            t10p(320, 274, 'the same triangle prices the blue edge — 450 nm in, cm⁻¹ out', 12.5, f10P.ink, 'middle', '700'),
          ]) }] },
        { q: 'Walk the register’s two ends with the triangle. Compute the frequency and quote the molar photon energy at violet 400 nm and at red 700 nm, then state what the pair of answers says about the eye’s window.',
          solution: 'Sol. Take the short end first: λ = 400 nm = 400 × 10⁻⁹ m, so ν = c/λ = 2.998 × 10⁸ ÷ 400 × 10⁻⁹ = 7.49 × 10¹⁴ Hz, and the register prices that photon at 298.9 kJ mol⁻¹. Now, walk the long end: λ = 700 nm gives ν = 2.998 × 10⁸ ÷ 700 × 10⁻⁹ = 4.28 × 10¹⁴ Hz, photon energy 170.7 kJ mol⁻¹. So, set the ends side by side: 298.9 against 170.7 is about 1.75 — call it nearly double — so the eye’s one-octave window is also a two-to-one energy spread from red to violet. So, note the direction: wavelength fell, frequency rose, energy rose — the triangle ran the same law at both ends without being retaught. Hence, violet 400 nm carries 7.49 × 10¹⁴ Hz and 298.9 kJ mol⁻¹, red 700 nm carries 4.28 × 10¹⁴ Hz and 170.7 kJ mol⁻¹, and the window spans about twice the photon energy end to end.',
          answer: 'violet 400 nm: 7.49 × 10¹⁴ Hz, 298.9 kJ mol⁻¹; red 700 nm: 4.28 × 10¹⁴ Hz, 170.7 kJ mol⁻¹ — about twice the energy' },
        { q: 'A spectroscope reads a streetlamp’s strongest line at 589 nm and a second lamp’s line at 450 nm. Place each line in its register band, and give both lines’ wavenumbers in cm⁻¹.',
          solution: 'Sol. Place the first line: 589 nm falls between 570 and 590 — the yellow band, one nanometre shy of the orange border. Now, place the second: 450 nm opens the blue band at 450–500, sharing its edge with violet. So, price the pair by the flipped ruler: ν̄ = 1/λ gives 1 ÷ (589 × 10⁻⁷ cm) = 1.698 × 10⁴ cm⁻¹ for sodium yellow, and 1 ÷ (450 × 10⁻⁷ cm) = 2.222 × 10⁴ cm⁻¹ for the blue line. So, compare the two signatures: the blue line’s wavenumber beats the yellow’s — 2.222 against 1.698 × 10⁴ — because the shorter wavelength packs more ripples per centimetre and carries the bigger photon. Hence, 589 nm sits in the yellow band at 1.698 × 10⁴ cm⁻¹ and 450 nm sits at the blue band’s violet-side edge at 2.222 × 10⁴ cm⁻¹.',
          answer: '589 nm: yellow band, 1.698 × 10⁴ cm⁻¹; 450 nm: blue band’s violet-side edge, 2.222 × 10⁴ cm⁻¹' },
      ] },
      { level: 'L4', questions: [
        { q: 'The beaker from the opening photograph holds Cu²⁺(aq), which drinks the 600–700 nm band (photon energies 170.7–203 kJ mol⁻¹). Name the band’s color, name the color the eye banks, and state the law that connects the two.',
          solution: 'Sol. Name the drunk band first: 600–700 nm is the deep-red shelf of the register, photons worth 170.7–203 kJ mol⁻¹, and Cu²⁺(aq) swallows it whole. Now, subtract: white light offered every band from 400 to 700; remove red 600–700 and the remaining bands travel on — the survivor is the complement of red, which the eye reads as pale blue. So, state the law: a thing’s color is the light it refuses; the eye sees the survivor — absorption names the drunk band, the visible color names what is left. So, check the direction as a guard against error: had the ion drunk blue 450–500 instead, the survivor would sit on the red side and the beaker would blush — the pale blue we observe is the fingerprint of a red drinker, never of a blue one. Hence, Cu²⁺(aq) drinks the red band 600–700 nm at 170.7–203 kJ mol⁻¹, and by the complement law the eye banks the survivor: pale blue.',
          answer: 'drunk: red 600–700 nm (170.7–203 kJ mol⁻¹); banked: pale blue — the complement of the refused red',
          figures: [{ caption: 'the complement ledger: Cu²⁺(aq) drinks the red band 600–700 nm at 170.7–203 kJ mol⁻¹, the drink removes red from the light, and the eye banks the pale blue survivor', svg: fphys10P(640, 330, 'The complement ledger as three stacked boxes with arrows: copper two plus solution drinks the red band 600 to 700 nanometres at 170.7 to 203 kilojoules per mole; the drink removes red from the passing light so it never reaches the eye; the survivor banks pale blue and the eye sees the light that was never drunk', [
            t10p(320, 24, 'the complement ledger — what Cu²⁺ drinks, what the eye banks', 14.5, f10P.ink, 'middle', '700'),
            b10p(40, 44, 560, 64, f10P.white, f10P.sep, 6),
            t10p(320, 68, 'Cu²⁺(aq) drinks the red band — 600 to 700 nm', 13, f10P.ink, 'middle', '700'),
            t10p(320, 90, 'photon energies 170.7–203 kJ mol⁻¹, swallowed whole', 11.5, f10P.tealInk, 'middle'),
            a10p(320, 112, 320, 128, f10P.ink, 2),
            b10p(40, 132, 560, 64, f10P.white, f10P.sep, 6),
            t10p(320, 156, 'red refused means red removed — it never reaches the eye', 13, f10P.ink, 'middle', '700'),
            t10p(320, 178, 'the solution cannot store the drink; it can only refuse', 11.5, f10P.tealInk, 'middle'),
            a10p(320, 200, 320, 216, f10P.ink, 2),
            b10p(40, 220, 560, 64, f10P.panel, f10P.teal, 6),
            t10p(320, 244, 'the survivor banks pale blue — the complement of red', 13, f10P.ink, 'middle', '700'),
            t10p(320, 266, 'the eye sees the light that was never drunk', 11.5, f10P.tealInk, 'middle'),
          ]) }] },
        { q: 'A leaf looks green all summer. Walk the complement law through chlorophyll’s drinks — red 600–700 and blue 450–500 — to explain the green survivor, then predict what a leaf that drank everywhere except red would look like.',
          solution: 'Sol. List chlorophyll’s drinks: the red band 600–700 nm and the blue band 450–500 nm both vanish into the leaf’s chemistry. Now, subtract both from the white-light offering: the middle bands survive — green 500–570 rides through un-drunk, reflects off the leaf, and lands on the eye. So, read the law: the leaf’s color is not a color it makes or keeps; it is the light chlorophyll refuses, and the survivor banks green. So, run the reverse case: a leaf that drank every band except red would leave red 620–700 as its survivor, and the complement law predicts a red leaf — the autumn hedge, wearing the band it no longer drinks. Hence, chlorophyll’s red-and-blue drinks leave green 500–570 as the survivor the eye banks; a drink-everything-but-red leaf would bank red instead.',
          answer: 'chlorophyll drinks red 600–700 and blue 450–500, so green 500–570 survives and banks; drink-all-but-red would bank a red leaf' },
        { q: 'One sodium line, two machines: a flame test drinks 589 nm out of a passing beam, and a streetlamp emits 589 nm into the night. Price the line through the wave ledger, then explain why absorption and emission are one law in two directions.',
          solution: 'Sol. Price the line once: λ = 589 nm gives ν = c/λ = 5.09 × 10¹⁴ Hz and ν̄ = 1/λ = 1.698 × 10⁴ cm⁻¹ — the photon’s address, independent of which way it will travel. Now, run the flame: sodium atoms drink a 589 nm photon, the energy lifts an electron up its ladder, and the wavelength is removed from the passing beam — absorption, the up direction, written as a dark line. So, run the lamp: excited sodium atoms let the electron fall back down, and the fall pays the photon back at exactly 589 nm — emission, the down direction, written as bright yellow light. So, see the single law: the same gap prices the photon both ways, because the step up and the step down are the same step; the flame banks a subtraction where the lamp banks an addition. Hence, sodium’s line reads 5.09 × 10¹⁴ Hz and 1.698 × 10⁴ cm⁻¹, and absorption versus emission is one electronic transition run up or down the same staircase.',
          answer: '589 nm = 5.09 × 10¹⁴ Hz = 1.698 × 10⁴ cm⁻¹ — the flame drinks it up, the lamp pays it back down' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The wave triangle prices every photon. Which line states it correctly?',
        options: ['c = λν, and the wavenumber ν̄ = 1/λ quoted in cm⁻¹', 'c = ν/λ, and the wavenumber ν̄ = λ', 'c = λ + ν, and the wavenumber ν̄ = 1/λ quoted in hertz', 'c = λν only for red light; violet needs its own triangle', 'ν̄ = 1/λ quoted in nanometres, and frequency carries cm⁻¹'],
        answer: 0,
        explain: 'The triangle is c = λν — the fixed speed of light equals wavelength times frequency — and the wavenumber is the wavelength flipped, ν̄ = 1/λ quoted in cm⁻¹, so option A is the pinned pair. Option B inverts both statements: dividing frequency by wavelength produces no speed at all. Option C adds two unlike units and swaps the wavenumber’s unit into hertz, which belongs to frequency. Option D invents an exception no triangle has — one law prices violet and red alike. Option E swaps the two rulers’ units: wavenumber lives in cm⁻¹, frequency in hertz.' },
      { q: 'Walk the register’s violet end: a photon at 400 nm carries —',
        options: ['ν = 4.28 × 10¹⁴ Hz and 170.7 kJ mol⁻¹ — the red end’s numbers', 'ν = 5.09 × 10¹⁴ Hz and 1.698 × 10⁴ cm⁻¹ — sodium’s line', 'ν = 7.49 × 10¹⁴ Hz but only 170.7 kJ mol⁻¹', 'ν = 7.49 × 10¹⁴ Hz and 298.9 kJ mol⁻¹', 'a wavenumber of 2.222 × 10⁴ cm⁻¹ instead of any frequency'],
        answer: 3,
        explain: 'At λ = 400 nm the triangle gives ν = c/λ = 2.998 × 10⁸ ÷ 400 × 10⁻⁹ = 7.49 × 10¹⁴ Hz, and the register prices that photon at 298.9 kJ mol⁻¹ — option D, the two-end walk’s short end. Option A quotes the red end at 700 nm. Option B quotes sodium’s 589 nm line, the yellow band. Option C pairs violet’s frequency with red’s energy — frequency and energy climb together, never apart. Option E quotes the 450 nm wavenumber: the wrong line and the wrong ruler for this question.' },
      { q: 'Sodium’s streetlight line is 589 nm. Its full wave-ledger entry reads —',
        options: ['yellow band — but at 450–500 nm with ν = 6.662 × 10¹⁴ Hz', 'orange band, 590–620 nm, with ν = 5.09 × 10¹⁴ Hz', 'yellow band, 570–590 nm, but ν̄ = 2.222 × 10⁴ cm⁻¹', 'green band, 500–570 nm, with ν = 7.49 × 10¹⁴ Hz', 'yellow band, 570–590 nm, with ν = 5.09 × 10¹⁴ Hz and ν̄ = 1.698 × 10⁴ cm⁻¹'],
        answer: 4,
        explain: '589 nm sits between 570 and 590 — the yellow band, one nanometre shy of orange — and the walk prices it at ν = 5.09 × 10¹⁴ Hz and ν̄ = 1.698 × 10⁴ cm⁻¹, which is option E complete: band, frequency, and wavenumber all correct. Option A names the band wrongly and borrows the 450 nm frequency. Option B is one band off — 589 has not yet crossed 590. Option C places the band rightly but steals the blue line’s wavenumber. Option D files sodium under green with violet’s frequency.' },
      { q: 'A beaker of Cu²⁺(aq) glows pale blue. The complement law says —',
        options: ['the solution drinks red 600–700 nm; the pale blue survivor reaches the eye', 'the solution drinks blue 450–500 nm; the red survivor reaches the eye', 'the solution makes pale blue light and emits it', 'the solution reflects only violet photons and drinks nothing visible', 'the pale blue is the color of the photons the solution drank'],
        answer: 0,
        explain: 'Color is the light refused: Cu²⁺(aq) drinks the red band 600–700 nm, the complement survives the subtraction, and the eye banks pale blue — option A. Option B reverses the ledger: drinking blue would bank red, not blue. Option C confuses absorption with emission — the solution is not a lamp; it holds no excited atoms and emits nothing. Option D claims no visible drink at all, which would leave white light untouched and no color to see. Option E names the drunk photons as the seen color — but the drunk band is precisely what the eye is never shown.' },
      { q: 'The sky is blue. The wave ledger’s honest one-line account is —',
        options: ['the ocean’s color reflects upward and paints the sky', 'air scatters short wavelengths hardest — Rayleigh scatter ∝ 1/λ⁴, so the violet-and-blue end fills the dome', 'the sky emits blue photons it stored overnight', 'oxygen molecules are blue dye, and the air is simply full of them', 'Rayleigh scatter grows as λ⁴, so red is scattered hardest'],
        answer: 1,
        explain: 'Rayleigh scatter prices the redirect by 1/λ⁴: the shorter the wavelength, the harder the bounce, so the violet-and-blue end is thrown across the whole dome while red runs nearly straight — option B, with the full account honestly owned by the physics book. Option A fails on geometry: the blue is overhead, the ocean below. Option C treats the sky as a lamp, contradicting the emission register. Option D mistakes scatter for pigment — thin air holds no dye, and the color fades at altitude for a redirect reason. Option E flips the law: scatter weakens as wavelength grows, which is exactly why red survives long paths and sunsets run red.' },
    ] },
  ],
}
