import type { Lesson } from '../../../src/data/library/types'

// Seat 11.5 · 'Vision' · helper family U (f11U / g11U / fphys11U / *11u)
// — names disjoint from every sibling seat's family (11.1 owns f11Q…/t11q…,
//   11.2 owns f11R…/t11r…, 11.3 owns f11S…/t11s…, 11.4 owns f11T…/t11t…),
//   per the chapter contract in docs/research/fphys-ch11-wip/SPEC_CORE.md.
// Import note: the three-level '../../../src' path is the one every sibling
// part compiles with and resolves to src/data/library/types.

const f11U = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g11U = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys11U = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t11u = (x: number, y: number, s: string, size = 13, color = f11U.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g11U}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t11up = (x: number, y: number, s: string, size = 13, color = f11U.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g11U}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l11u = (x1: number, y1: number, x2: number, y2: number, color = f11U.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b11u = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c11u = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a11u = (x1: number, y1: number, x2: number, y2: number, color = f11U.ink, w = 1.8, dash = ''): string =>
  l11u(x1, y1, x2, y2, color, w, dash) + c11u(x2, y2, 3.5, color)
export const d11u = (cx: number, cy: number, fill = f11U.orange, r = 4.5): string => c11u(cx, cy, r, fill)

/* Figure 1 geometry — the rhodopsin absorption bump: a smooth curve rising
 * from a flat baseline, peaking exactly over the 498 nm mark on a 400-600 nm
 * axis (2.7 units per nanometre from x=80), a dashed peak marker with a
 * light-disc '498 nm' badge, decade-free tick labels below, and a verdict
 * strip naming the price the peak implies. */

/* Figure 2 geometry — the cis-to-trans two-panel: the left panel draws a
 * bent bead chain with its kink, the right panel a straight bead chain, and
 * an arrow between the panels carries the 200 fs note. */

/* Figure 3 geometry — the speed contrast bars: two horizontal bars on a log
 * axis from 10⁻¹⁵ s to 10⁻⁶ s (53.3 units per decade from x=120), the shape
 * change at 200 fs against the fluorescence canon at 10⁻⁸ s, with the
 * 50,000× ratio labelled between them. */

/* Figure 4 geometry — the cone census: three vertical sticks rising from a
 * 400-600 nm axis at 420, 530 and 560 nm, each labelled with its owner
 * (S-cone, M-cone, L-cone). */

/* Solution figure S1 geometry — the 498 nm price walk ledger: three boxes
 * (498 nm measured → 3.99 × 10⁻¹⁹ J per photon → 240.2 kJ mol⁻¹ per mole)
 * feeding a teal verdict. */

/* Solution figure S2 geometry — the photon-count walk: a row of rod circles
 * each holding one photon dot, a bracket reading 5 to 14 rods, and the
 * 'one thought' verdict bar. */

export const lessonFphys1105: Lesson = {
  id: 'pchem-vision-register',
  number: '11.5',
  title: 'Vision',
  concepts: [
    'rhodopsin: the rod cell’s light-drinking protein, with retinal seated inside it as the coin pocket that catches the photon',
    'the absorption peak: rhodopsin drinks most eagerly at λmax = 498 nm, the green-blue heart of daylight',
    'the visual photon priced: a 498 nm photon carries 3.99 × 10⁻¹⁹ J, and a mole of them banks 240.2 kJ mol⁻¹',
    'the photoisomerization: 11-cis-retinal snaps to all-trans-retinal in about 200 femtoseconds — the first step of seeing',
    'the speed race: 200 fs against the 10⁻⁸ s fluorescence canon is a 50,000× victory — the shape change outruns every competing decay',
    'the threshold: 5 to 14 rods, each absorbing one photon, are enough for the eye to report a flash — rods signal single photons',
    'the cone census: L-cones peak near 560 nm, M-cones near 530 nm, S-cones near 420 nm — the three-family colour register',
  ],
  objectives: [
    'Name rhodopsin and retinal and say where the photon is caught: retinal is the coin pocket inside the rod’s light-drinking protein.',
    'Price the visual photon two ways: a 498 nm photon carries 3.99 × 10⁻¹⁹ J, and one mole of them carries 240.2 kJ mol⁻¹.',
    'Tell the photoisomerization story: 11-cis-retinal bends to all-trans-retinal in about 200 fs, the shape change that starts vision.',
    'Run the speed contrast: the 200 fs shape change beats the 10⁻⁸ s fluorescence decay by 50,000×, and say why winning that race is the whole trick.',
    'State the eye’s threshold — 5 to 14 rods each absorbing one photon — and read the cone census peaks at 560, 530 and 420 nm.',
  ],
  prerequisites: ['pchem-atmospheric-preview'],
  sources: ['pubmed-schoenlein-1991', 'pubmed-nathans-1990', 'webvision-phototransduction'],
  blocks: [
    { kind: 'para', text: 'Imagine a door with a very strange lock. It does not open for a key. It does not open for a password. It opens for one exact knock — one tap, one sound, one time — and no other knock in the world will do. Your eye owns billions of such doors. Each one opens for a single particle of light, and when it opens, you see. Not a flood of light. Not a steady lamp. One photon, one door, one tiny electrical whisper that your brain turns into a point of seeing. This is the lesson where photochemistry stops being a story about flasks and lamps and becomes the story of you, reading this page, right now.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-11-5-eye.webp', alt: 'an extreme close-up of a human eye with a warm amber-brown iris and a tiny bright window of daylight reflected in the pupil', caption: 'the eye up close — a window of daylight reflected in the pupil, the organ that turns single photons into whole worlds of sight.' },
    { kind: 'para', text: 'The photograph shows the instrument this lesson is about. That dark circle in the middle is the pupil, a window that lets light into the eye. The coloured ring around it is the iris, a curtain that widens the window in dim rooms and narrows it in bright sun. And behind the window, out of sight, sits a screen of cells called the retina — the place where light becomes signal. The whole lesson happens on that screen, inside cells too small to see without a microscope. Everything you will meet here — the coin pocket, the shape change, the unimaginable speed — happens between one photon arriving and one whisper leaving.' },
    { kind: 'para', text: 'Follow one photon on its journey to that screen. It leaves this page, crosses the air, and slips through the transparent window at the front of your eye. It passes the pupil, the gap the iris controls, and travels through the clear jelly that fills the eyeball. At the very back it reaches the retina, and there its journey ends: it is caught by a molecule waiting in a rod cell. The whole trip takes a tiny fraction of a second, and the last step — the catch — is the only one that matters for seeing. Every earlier step is just the road. The retina is the destination, and rhodopsin is the door it knocks on.' },
    { kind: 'heading', text: 'The Coin Pocket: Rhodopsin and Retinal' },
    { kind: 'para', text: 'Meet the machine. In the rod cells of your retina — the cells that work in dim light — there is a protein called rhodopsin. Say it slowly: rho-dop-sin. A protein is a big molecule built from smaller beads, folded into a precise shape, and this one is built to do a single job: drink light. Rhodopsin sits in the rod cell’s membrane like a tiny satellite dish, waiting. Its name comes from the Greek for rose-coloured sight, because the protein is tinted the colour of a rose — and that tint is the first clue that it contains something that eats light.' },
    { kind: 'para', text: 'Inside the protein, tucked into a pocket in its middle, sits a much smaller molecule called retinal. Retinal is the coin pocket of the eye. It is a chain of carbon atoms with a peculiar talent: it can absorb a photon of the right colour and, in doing so, change its shape. Think of it as a small key that lives inside a big lock. When the right photon arrives, the key twists. The twist is the beginning of every thing you have ever seen. No twist, no vision. The protein around it amplifies the twist into an electrical signal the nerve can carry — but the twist itself is pure photochemistry, and it belongs to this chapter.' },
    { kind: 'para', text: 'Why does the protein need a helper at all? Because a plain protein, built from the usual amino-acid beads, is almost colourless to visible light — it lets the photons pass like a clear window. To catch light, the cell must bolt on a small molecule whose electrons are arranged in long, loose chains that can drink a visible coin. Such a light-catching helper is called a chromophore — literally the colour-bearer — and retinal is one of the most famous chromophores in nature. The division of labour is tidy: the protein holds the chromophore in exactly the right position, and the chromophore does the drinking. Neither works alone, and together they make a detector.' },
    { kind: 'callout', tone: 'definition', title: 'Rhodopsin, defined', text: 'RHODOPSIN is the light-sensitive protein of the rod cells in the retina, a chain of amino acids folded around a small molecule of RETINAL seated in its pocket; when retinal absorbs a photon, the protein responds and starts the visual signal. Its absorption peaks at λmax = 498 nm. In five-year-old words: rhodopsin is the eye’s light-drinking machine, and retinal is the little coin pocket inside it that catches each piece of light.' },
    { kind: 'heading', text: 'The Peak at 498: Pricing the Photon' },
    { kind: 'para', text: 'Here is a question a chemist asks about any light-drinker: which colour does it drink best? Rhodopsin’s answer is precise. Its absorption — how eagerly it swallows light — rises to a maximum at a wavelength of 498 nm. That number comes from careful measurement: the 1990 study by Jeremy Nathans and his colleagues, published in the journal Biochemistry, mapped the pigment’s taste. And 498 nm is a lovely colour to think about. It is the green-blue part of daylight, the colour of a cool swimming pool, the colour your eye is most tuned to notice when the light grows dim.' },
    { kind: 'figure', caption: 'the rhodopsin absorption bump: a smooth curve peaking exactly at 498 nm on a wavelength axis, the colour the eye’s rods drink most eagerly', svg: fphys11U(680, 360, 'The rhodopsin absorption bump: a smooth curve rising from a flat baseline to a peak marked at 498 nanometres on an axis running from 400 to 600 nanometres, with a dashed peak marker, a light-disc badge reading 498 nanometres, tick labels at 400, 450, 500, 550 and 600, and a verdict strip naming the green-blue heart of daylight', [
      t11u(340, 26, 'the rhodopsin peak — the eye’s favourite colour', 15, f11U.ink, 'middle', '700'),
      l11u(80, 300, 620, 300, f11U.ink, 2),
      `<path d="M 80 296 C 170 294, 235 140, 345 122 C 455 140, 520 294, 620 296" stroke="${f11U.teal}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
      l11u(345, 122, 345, 300, f11U.amber, 1.6, '5 4'),
      c11u(345, 122, 5, f11U.amber),
      b11u(309, 78, 72, 26, f11U.white, f11U.amber, 13),
      t11u(345, 96, '498 nm', 11.5, f11U.ink, 'middle', '700'),
      t11u(80, 316, '400', 10.5, f11U.ink, 'middle'), t11u(215, 316, '450', 10.5, f11U.ink, 'middle'), t11u(350, 316, '500', 10.5, f11U.ink, 'middle'), t11u(485, 316, '550', 10.5, f11U.ink, 'middle'), t11u(620, 316, '600', 10.5, f11U.ink, 'middle'),
      t11u(350, 334, 'wavelength (nm)', 11, f11U.mid, 'middle'),
      b11u(40, 336, 600, 0.1, f11U.panel, f11U.panel, 0),
      t11u(340, 350, 'the curve drinks most eagerly at 498 nm — the green-blue of daylight', 11.5, f11U.tealInk, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Read the bump as a taste chart. Far left, at 400 nm, the curve hugs the floor — violet light barely interests rhodopsin. Climbing toward the middle, the curve rises, gently at first, then steeply. At exactly 498 nm it reaches its summit, marked by the dashed line and the small badge. Past the peak the curve falls away again, and by 600 nm, orange light, it is back near the floor. So the eye’s rods are connoisseurs with one favourite: green-blue. This is why the world looks grey-green in dim light, lit only by your rods. It is also why a navy-blue jacket nearly vanishes at dusk while a yellow one still shows — the yellow reflectance speaks to the cones, and the rods are waiting for their 498 nm.' },
    { kind: 'para', text: 'Notice what the peak is not saying. Rhodopsin does not refuse every other wavelength — it simply drinks them less eagerly, the curve dropping either side of the summit. A 450 nm photon still has a chance of being caught; a 550 nm photon still has a smaller one. The peak means maximum appetite, not a door bolted against all other colours. This is why dim-light vision is not tinted like a stained-glass window: the rods report a broad band of quiet arrivals, with the 498 nm coins arriving loudest of all. A detector with one favourite colour but many tolerated ones — that is a very sensible design for a cell that must work in whatever light the night offers.' },
    { kind: 'para', text: 'The rods and the cones divide the day between them. In bright light the cones rule, and their three families give you the whole coloured world. As the light fades, the cones go quiet and the rods take the shift. Rods cannot tell colours apart — they hold only the one rhodopsin tuning — but they are astonishingly sensitive, which is exactly what darkness demands. That is why the midnight garden looks like a photograph in shades of grey: your colour workers have gone to bed, and the monochrome watchers are on duty, waiting for green-blue coins that arrive one at a time.' },
    { kind: 'para', text: 'Why is the rod’s favourite set at 498 nm rather than somewhere else? The honest answer is that evolution tuned the detector to the light the world actually delivers. Recall lesson 10.6’s Rayleigh law: the sky scatters short wavelengths far more strongly than long ones, which is why the daytime sky is rich in exactly the green-blue region. A detector tuned near 498 nm drinks deeply from the light that surrounds it, and a detector that drinks deeply sees far in the dark. The tuning is not an accident of chemistry — it is a match between a pigment and a planet.' },
    { kind: 'para', text: 'Now price the coin. A single 498 nm photon carries energy E = hc/λ. Put in the constants — hc = 1.986 × 10⁻²⁵ J m — and divide by 498 × 10⁻⁹ m. The answer is 3.99 × 10⁻¹⁹ joules. That is almost nothing: a mosquito lifting a grain of sand does vastly more work. But chemistry never meets one photon at a time; it meets them by the mole. Multiply by Avogadro’s crowd, 6.022 × 10²³, and a mole of these visual coins banks 240.2 kJ mol⁻¹. That is real money — enough to twist a small molecule’s shape, which is exactly what the eye needs it to do. The photon is small, but its mole is mighty, and the retina works one coin at a time.' },
    { kind: 'para', text: 'Set the visual coin beside the thermal coin from lesson 11.1. There you met kT at body temperature’s neighbourhood — about 2.49 kJ mol⁻¹ of shared heat at 300 K, the energy a whole crowd of molecules jostles with. The visual einstein banks 240.2 kJ mol⁻¹, nearly a hundred times richer. That comparison is the whole difference between seeing and not seeing. Warmth cannot twist the retinal key — its coins are too small and too shared. Only a light coin carries the concentrated price. Vision is photochemistry precisely because the photon’s money arrives in one exact, twist-worthy packet.' },
    { kind: 'para', text: 'Say the comparison once more as a story, because numbers stick better with a scene. Imagine the pocket as a piggy bank that needs one large coin to click open. Thermal jostling is like a thousand bystanders each tossing a grain of sand at the bank — plenty of activity, no opening. The 498 nm photon is a single visitor dropping one coin worth a hundred grains at once. The bank clicks. Nothing about the piggy bank changed between the two attempts; only the packaging of the energy did. Concentration is the magic word, and light is nature’s way of concentrating energy into single, spendable coins.' },
    { kind: 'callout', tone: 'definition', title: 'The visual photon, defined', text: 'The VISUAL PHOTON at rhodopsin’s peak is a 498 nm photon carrying E = hc/λ = 3.99 × 10⁻¹⁹ J; one mole of such photons — one einstein at 498 nm — banks 240.2 kJ mol⁻¹. In five-year-old words: the piece of light your eye loves best is a tiny green-blue coin, worth almost nothing alone, worth a lot when the whole crowd arrives.' },
    { kind: 'heading', text: 'The Shape Change: Two Hundred Femtoseconds' },
    { kind: 'para', text: 'Here is the heart of the lesson. Retinal, the coin pocket, normally sits in a bent shape called 11-cis. The name is a chemist’s way of saying: at the eleventh bond along the chain, the chain kinks. The kink matters. It holds retinal in a strained, spring-loaded position inside the protein, like a bent branch waiting to snap back. When a 498 nm photon lands in the pocket, the chain straightens. The kink at the eleventh bond lets go, and the molecule becomes all-trans — a straight, relaxed chain. That snap from bent to straight is called a photoisomerization: a change of shape caused by light.' },
    { kind: 'figure', caption: 'the cis-to-trans snap: the bent 11-cis chain on the left, the straight all-trans chain on the right, and the 200 femtoseconds between them', svg: fphys11U(680, 340, 'The cis-to-trans two-panel: the left panel shows a bent bead chain labelled 11-cis retinal with its kink at the eleventh bond, the right panel shows a straight bead chain labelled all-trans retinal, and an arrow between the panels carries the note 200 femtoseconds', [
      t11u(340, 24, 'one photon, one snap — the shape change that starts vision', 14.5, f11U.ink, 'middle', '700'),
      b11u(40, 44, 295, 232, f11U.white, f11U.sep, 8),
      t11u(187, 68, '11-cis — the bent chain', 12.5, f11U.amber, 'middle', '700'),
      l11u(80, 180, 110, 148, f11U.ink, 2.2), l11u(110, 148, 140, 188, f11U.ink, 2.2), l11u(140, 188, 170, 148, f11U.ink, 2.2), l11u(170, 148, 200, 188, f11U.ink, 2.2), l11u(200, 188, 230, 148, f11U.ink, 2.2),
      c11u(80, 180, 7, f11U.amber), c11u(110, 148, 7, f11U.amber), c11u(140, 188, 7, f11U.amber), c11u(170, 148, 7, f11U.amber), c11u(200, 188, 7, f11U.amber), c11u(230, 148, 7, f11U.amber),
      t11u(187, 222, 'the kink at the 11th bond holds it spring-loaded', 11, f11U.ink, 'middle'),
      t11u(187, 244, 'bent, strained, waiting for its coin', 10.5, f11U.tealInk, 'middle'),
      a11u(322, 160, 358, 160, f11U.red, 2.2),
      t11u(340, 144, '200 fs', 11.5, f11U.red, 'middle', '700'),
      b11u(345, 44, 295, 232, f11U.white, f11U.sep, 8),
      t11u(492, 68, 'all-trans — the straight chain', 12.5, f11U.tealInk, 'middle', '700'),
      l11u(385, 168, 585, 168, f11U.ink, 2.2),
      c11u(385, 168, 7, f11U.teal), c11u(425, 168, 7, f11U.teal), c11u(465, 168, 7, f11U.teal), c11u(505, 168, 7, f11U.teal), c11u(545, 168, 7, f11U.teal), c11u(585, 168, 7, f11U.teal),
      t11u(492, 222, 'the kink is gone — the chain lies flat and relaxed', 11, f11U.ink, 'middle'),
      t11u(492, 244, 'straight, settled, its strain already spent', 10.5, f11U.tealInk, 'middle'),
      b11u(40, 292, 600, 42, f11U.panel, f11U.teal, 8),
      t11u(340, 310, 'the whole snap takes about 200 femtoseconds — while the protein is still deciding what happened', 11.5, f11U.ink, 'middle', '700'),
      t11u(340, 328, 'light becomes shape; shape becomes signal; signal becomes sight', 11, f11U.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Look at the two panels and let the snap become physical. On the left, the bent chain zigzags, each bead a carbon atom, the kink near the middle holding the whole thing under strain. On the right, the same beads lie in a straight, relaxed line. The arrow between them carries the astonishing number: 200 femtoseconds. A femtosecond is 10⁻¹⁵ seconds — a millionth of a billionth of a second. Light itself crosses only a few hundredths of a millimetre in that time. The measurement comes from a famous 1991 experiment: Schoenlein, Peteanu, Mathies and Shank fired a 35 fs pump pulse at 500 nm into retinal and watched the molecule straighten. Their paper, in the journal Science, timed the whole shape change at about 200 fs.' },
    { kind: 'para', text: 'Why is the speed such a big deal? Because the photon’s energy has other places it could go. An excited molecule can fluoresce, as you learned in the Jablonski lesson — it can breathe its energy back out as light in about 10⁻⁸ seconds. It can also leak the energy as heat. Every one of those exits takes time. The snap takes almost no time at all. So the shape change wins the race before any competitor has even laced its shoes. And a race won is a signal sent: the retinal is already straight and pressing on the protein while the energy exits are still at the starting line. That is the whole trick of vision, and the next figure prices it.' },
    { kind: 'para', text: 'What happens after the snap belongs mostly to the biology shelf, but the first step of it is worth naming here. The straightened retinal no longer fits the pocket it was folded into. Its new shape pushes against the protein around it, and the protein answers by changing its own shape — a shudder that runs through its folded chain. That shudder is the mechanical knock that starts the electrical whisper. So the order of events is a chain of shapes: light changes the little molecule, the little molecule changes the big one, and the big one changes the cell’s behaviour. Chemistry hands the baton to biology, and the handover happens in femtoseconds.' },
    { kind: 'para', text: 'How was the 200 femtoseconds measured? The trick is called pump and probe, and you can think of it as a camera with an impossibly fast shutter. A first flash — the pump — starts the snap. Then a second flash — the probe — arrives a known delay later and asks: is the retinal still bent, or already straight? Repeat the experiment at many delays, from a few femtoseconds up to long after the snap, and a picture builds up frame by frame. The Schoenlein team fired a 35 fs pump at 500 nm and read the answer at each delay: by about 200 fs, the molecule had already straightened. The measurement is a triumph of asking a very fast question very quickly.' },
    { kind: 'callout', tone: 'warn', title: 'The snap is not the moment you see', text: 'Do not confuse the first domino with the whole row falling. The 200 femtoseconds belong to the shape change alone — the very first photochemical step. The full act of seeing takes far longer: the protein must shudder, the cell must amplify the signal, the nerve must carry it, and the brain must interpret it. The lesson’s astonishing number is honest, but it is a starting gun, not a finish line. Say it carefully: the photoisomerization completes in about 200 fs; seeing itself is a slower story that begins there.' },
    { kind: 'callout', tone: 'definition', title: 'Photoisomerization, defined', text: 'PHOTOISOMERIZATION is a change of molecular shape caused by the absorption of light: in the eye, 11-cis-retinal straightens to all-trans-retinal in about 200 femtoseconds after absorbing a photon near 498 nm. In five-year-old words: light walks into the pocket, and the little key inside snaps from bent to straight — faster than anything else in the cell can even react.' },
    { kind: 'heading', text: 'The Speed Race: Fifty Thousand to One' },
    { kind: 'para', text: 'Put the two clocks side by side. The shape change: 200 fs, which is 2 × 10⁻¹³ s. The fluorescence canon from the Jablonski register: 10⁻⁸ s. Divide the slow by the fast: 10⁻⁸ ÷ (2 × 10⁻¹³) = 5 × 10⁴ — fifty thousand. The snap is fifty thousand times faster than the glow would be. Or say it the other way: in the time one excited molecule would need to breathe out a fluorescent photon, retinal could snap, relax, and snap again fifty thousand times. The comparison is not fair, and that unfairness is the point. Evolution built a detector whose first move outruns every way the energy could escape.' },
    { kind: 'figure', caption: 'the speed race: the 200 fs shape change against the 10⁻⁸ s fluorescence canon on one log ruler, fifty thousand to one', svg: fphys11U(680, 340, 'The speed contrast bars: two horizontal bars on a log time axis from 10 to the minus 15 seconds to 10 to the minus 6 seconds, a short bar for the 200 femtosecond shape change and a long bar for the 10 to the minus 8 second fluorescence canon, with a 50000 times ratio label between them', [
      t11u(340, 26, 'the speed race — the snap against the glow', 15, f11U.ink, 'middle', '700'),
      t11u(110, 96, 'the shape change', 12, f11U.ink, 'end', '700'),
      t11u(110, 114, '200 fs', 11, f11U.amber, 'end'),
      b11u(120, 84, 123, 20, f11U.amber, f11U.amber, 4),
      t11u(251, 99, '200 fs = 2 × 10⁻¹³ s', 11, f11U.amber, 'start', '700'),
      t11u(110, 176, 'the fluorescence canon', 12, f11U.ink, 'end', '700'),
      t11u(110, 194, 'the competing exit', 11, f11U.red, 'end'),
      b11u(120, 164, 373, 20, f11U.red, f11U.red, 4),
      t11u(501, 179, '10⁻⁸ s', 11, f11U.red, 'start', '700'),
      l11u(120, 216, 600, 216, f11U.ink, 1.4),
      t11u(120, 234, '10⁻¹⁵', 10.5, f11U.ink, 'middle'), t11u(280, 234, '10⁻¹²', 10.5, f11U.ink, 'middle'), t11u(440, 234, '10⁻⁹', 10.5, f11U.ink, 'middle'), t11u(600, 234, '10⁻⁶', 10.5, f11U.ink, 'middle'),
      t11u(360, 250, 'seconds — the log ruler squeezes nine powers of ten into one line', 10.5, f11U.mid, 'middle'),
      b11u(40, 262, 600, 42, f11U.panel, f11U.teal, 8),
      t11u(340, 280, 'the snap outruns the glow by 50,000× — the energy is spent on shape before light can leave', 11.5, f11U.ink, 'middle', '700'),
      t11u(340, 298, 'a race won is a signal sent — that is why vision works', 11, f11U.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The bars make the race visible. On a ruler where every tick is a thousand times the last, the shape change is a short stub near the left end, and the fluorescence canon stretches far to the right. Between them sits the ratio: fifty thousand to one. Think of what that means for the cell. A photon arrives, and the detector must decide what to do with its energy. If the molecule dithered — if it took the fluorescent route — the energy would leave as a useless glow and the cell would never know. Instead the snap happens first, every time, and the cell gets its message. Speed is not a luxury in photoreceptors. Speed is the mechanism.' },
    { kind: 'para', text: 'Run the thought experiment the other way. Suppose the snap were slow — suppose the shape change needed a full 10⁻⁸ s, the same as the fluorescent exit. Then the two paths would race neck and neck, and in many molecules the glow would win. Those photons would leave the eye as wasted light, and the dimmest scenes would simply fail to report themselves. Night vision would collapse first, because it lives on single coins that cannot afford to lose a race. The measured 50,000× margin is therefore not a decorative number. It is the safety margin that makes single-photon detection reliable rather than lucky.' },
    { kind: 'callout', tone: 'insight', title: 'Speed is the amplifier’s guarantee', text: 'Every detector needs its first step to be decisive. A camera pixel, a radio antenna, a rod cell — each must convert its arriving signal into something usable before the energy dribbles away. The retinal snap is nature’s version of a decisive first step: at 200 fs it is so much faster than every competing decay that essentially every absorbed photon becomes a signal. The 50,000× ratio is the size of that guarantee. When you meet any photochemical detector, physical or biological, ask the same question this lesson asked: how fast is the first step, and what does it beat?' },
    { kind: 'heading', text: 'The Threshold: Five to Fourteen Rods' },
    { kind: 'para', text: 'How dim a flash can you actually see? The answer was measured in 1942, in a famous experiment by Hecht, Schlaer and Pirenne, and it is one of the most beautiful results in biology. They flashed tiny bursts of light at volunteers in a dark room and lowered the intensity until the volunteers could no longer tell whether a flash had happened. The threshold landed at a startling place: between five and fourteen rods, each absorbing a single photon, are enough for the eye to report a flash. Not millions of photons. A handful. Each rod signals the absorption of one photon — one coin, one door, one whisper — and a small choir of those whispers is enough for the brain to say: light happened.' },
    { kind: 'para', text: 'Why a choir rather than a solo? Because any real detector is noisy. A single rod can occasionally signal without a photon — a random thermal jolt, a stray molecular event — and a brain that trusted one whisper would report flashes that never happened. Requiring several rods to agree at once filters that noise. Five to fourteen coincident whispers are vanishingly unlikely to be accidents, so the report is trustworthy. The threshold is therefore not a statement about the physics of one photon — one photon is always enough to twist one key — but a statement about the statistics of honest reporting.' },
    { kind: 'para', text: 'This threshold also explains a familiar experience: walking from bright sunshine into a dark cinema. For the first minute you see almost nothing. Then, slowly, the room reveals itself — seats, aisles, the glow of the exit sign. Your rods are not broken at the start; they are simply still reset from the bright light, their pockets empty of ready keys. As the minutes pass, more keys are re-bent, more pockets refill, and the choir grows. Patience in the dark is not a mood. It is retinal chemistry doing its slow maintenance while the fast snap waits for its next coin.' },
    { kind: 'figure', caption: 'the cone census: three stick heights at 420, 530 and 560 nm, the S, M and L families that share the daylight register', svg: fphys11U(680, 330, 'The cone census: three vertical sticks rising from a wavelength axis running from 400 to 600 nanometres, at 420 nanometres labelled S-cones, at 530 nanometres labelled M-cones, and at 560 nanometres labelled L-cones, with a verdict strip naming the three-family colour register', [
      t11u(340, 26, 'the cone census — three families, three peaks', 15, f11U.ink, 'middle', '700'),
      l11u(80, 290, 620, 290, f11U.ink, 2),
      b11u(127, 120, 14, 170, f11U.teal, f11U.teal, 5),
      t11u(134, 106, 'S ~420 nm', 11.5, f11U.tealInk, 'middle', '700'),
      b11u(424, 100, 14, 190, f11U.amber, f11U.amber, 5),
      t11u(431, 86, 'M ~530 nm', 11.5, f11U.amber, 'middle', '700'),
      b11u(505, 94, 14, 196, f11U.orange, f11U.orange, 5),
      t11u(512, 80, 'L ~560 nm', 11.5, f11U.orange, 'middle', '700'),
      t11u(134, 308, 'S-cones', 11, f11U.ink, 'middle', '700'), t11u(431, 308, 'M-cones', 11, f11U.ink, 'middle', '700'), t11u(512, 308, 'L-cones', 11, f11U.ink, 'middle', '700'),
      t11u(80, 292, '400', 10.5, f11U.ink, 'middle'), t11u(350, 292, '500', 10.5, f11U.ink, 'middle'), t11u(620, 292, '600', 10.5, f11U.ink, 'middle'),
      b11u(40, 318, 600, 0.1, f11U.panel, f11U.panel, 0),
    ]) },
    { kind: 'para', text: 'The rods own the night, but the day belongs to their cousins, the cones. The figure shows the census of human cones, and it is a census of three families. The S-cones peak near 420 nm, at the violet edge of sight. The M-cones peak near 530 nm, in the green. The L-cones peak near 560 nm, in the yellow-green. Each family is a different version of the same opsin protein, tuned to its own wavelength, and your brain compares the three families’ signals the way a cook compares three ingredients. From that comparison comes every colour you have ever named. The rods, with their 498 nm peak, sit apart — a fourth tuner built for dimness rather than for colour.' },
    { kind: 'para', text: 'Think about how three tuners make a whole rainbow of sensations. A pure 580 nm light arrives: it excites the L-family strongly, the M-family weakly, and the S-family barely at all. A pure 500 nm light arrives: now M and L answer more evenly. The brain never sees the wavelengths themselves — it sees only the three loudness readings, and from their pattern it manufactures the colour. That is why different spectral recipes can produce the same perceived colour: what matters is the triplet of responses, not the recipe of lights. The cone census is the palette; your brain is the painter.' },
    { kind: 'para', text: 'The three-family design also explains a limitation worth knowing. Because every colour you see is a triplet of three loudness readings, two different light recipes can land on the same triplet — and then they look identical, even though the lights themselves are different. A screen glowing with mixed red and green pixels can match a pure yellow lamp, though the physical spectra share almost nothing. Your eye is not a spectrometer. It is a comparing machine, and it compares exactly three signals. That is enough for every colour of daily life, and it is the honest reason colour displays can trick you with so little.' },
    { kind: 'para', text: 'One more piece of the mechanism deserves a bow before the chapter closes. The straightened all-trans retinal cannot simply snap back to its bent 11-cis shape on its own — the reverse reaction needs help. The cell carries out a slow chemical reset: it re-bends the key, recharges the pocket, and returns the rhodopsin to its waiting state. This is why a very bright flash leaves you briefly blind in that spot — the local rods have spent their keys and must reset before they can report again. The reset is chemistry too, and it reminds us that a detector is not just a catcher of light but a whole maintenance system around the catch.' },
    { kind: 'heading', text: 'Closing the Register' },
    { kind: 'para', text: 'Now the chapter’s whole register closes, and it closes on you. Light from this page enters your eye. A 498 nm photon — worth 3.99 × 10⁻¹⁹ J alone, 240.2 kJ mol⁻¹ by the mole — lands in a retinal pocket. The bent chain snaps straight in 200 fs, fifty thousand times faster than any glow could steal the energy. The protein feels the snap and starts an electrical whisper. The whisper becomes a nerve signal, the signal becomes a thought, and the thought is: I am reading a sentence. That is the photochemistry of vision — one photon, one door, one snap, one sight. The deep wiring of the brain belongs to the biology shelf, and the atmospheric light that delivers the photons belongs to the environmental book. What happens in between — the catch, the price, the snap — is chemistry, and now it is yours.' },
    { kind: 'table', caption: 'the vision register — the chapter’s pinned numbers gathered in one place', head: ['register entry', 'pinned value', 'what it means'], rows: [
      ['rhodopsin λmax', '498 nm', 'the green-blue wavelength the rods drink most eagerly'],
      ['the visual photon', '3.99 × 10⁻¹⁹ J', 'one coin at the peak — almost nothing alone'],
      ['the visual einstein', '240.2 kJ mol⁻¹', 'a mole of 498 nm coins — real, twist-worthy money'],
      ['the photoisomerization', '~200 fs', '11-cis snaps to all-trans — the first step of seeing'],
      ['the speed contrast', '50,000×', 'the snap outruns the 10⁻⁸ s fluorescence canon'],
      ['the seeing threshold', '5 to 14 rods', 'each absorbing one photon — the dimmest reportable flash'],
      ['the cone census', 'L ~560, M ~530, S ~420 nm', 'the three families behind every colour you name'],
    ] },
    { kind: 'para', text: 'Read the table as the chapter’s last will and testament. Every number in it was measured, not invented: the 498 nm peak by Nathans in 1990, the 200 fs snap by Schoenlein and his team in 1991, the five-to-fourteen rod threshold by Hecht, Schlaer and Pirenne in 1942, the cone peaks by the patient mapping summarized in Webvision. Together they say one thing in seven voices: seeing is a photochemical event, and it is astonishingly fast, astonishingly sensitive, and completely governed by the laws this chapter has taught. When you next stand under the night sky and notice a faint star, remember the choir of rods that made it possible — a handful of photons, a handful of snaps, one thought.' },
    { kind: 'para', text: 'Look back once over the whole chapter from this last landing. Lesson 11.1 gave the two laws that govern every photon’s arrival. Lesson 11.2 taught you to count what the light achieved per coin. Lesson 11.3 gave the staircase and its clocks. Lesson 11.4 showed the planet’s own photochemistry, the ozone shield that decides which coins ever reach the ground. And this lesson planted the same physics inside your own eye. Five lessons, one arc: light arrives, is priced, is counted, is timed, and finally is understood — by a molecule small enough to sit on the head of a pin, inside a cell small enough to hide behind a hair. The photochemistry of the flask and the photochemistry of the eye are one subject. That is the chapter’s real conclusion.' },
    { kind: 'terms', items: [
      { term: 'rhodopsin', def: 'the rod cell’s light-drinking protein, folded around retinal; its absorption peaks at λmax = 498 nm.' },
      { term: 'retinal', def: 'the small molecule seated in rhodopsin’s pocket — the eye’s coin pocket, which changes shape when it absorbs a photon.' },
      { term: '11-cis-retinal', def: 'the bent, spring-loaded shape of retinal before it meets light, kinked at the eleventh bond along its chain.' },
      { term: 'all-trans-retinal', def: 'the straight, relaxed shape retinal snaps into after absorbing a photon — the shape change that starts vision.' },
      { term: 'photoisomerization', def: 'a light-caused change of molecular shape; in the eye it completes in about 200 femtoseconds.' },
      { term: 'femtosecond (fs)', def: 'one 10⁻¹⁵ of a second — the timescale on which the retinal snap happens.' },
      { term: 'rod cells', def: 'the retina’s dim-light photoreceptors; 5 to 14 of them, each absorbing one photon, can report a flash.' },
      { term: 'cone cells (S, M, L)', def: 'the colour photoreceptors, peaking near 420, 530 and 560 nm respectively — the three-family colour register.' },
    ] },
    { kind: 'exercises', title: 'Watch the light work', sets: [
      { level: 'L3', questions: [
        { q: 'A 498 nm photon arrives in a retinal pocket. Price it two ways: the energy of the single photon in joules, and the bank of one mole of such photons in kJ mol⁻¹. Use hc = 1.986 × 10⁻²⁵ J m and Avogadro’s number 6.022 × 10²³ per mole.',
          solution: 'Sol. Price one coin with E = hc/λ: 1.986 × 10⁻²⁵ J m ÷ 498 × 10⁻⁹ m = 3.99 × 10⁻¹⁹ J. Now, bank the crowd: multiply by Avogadro’s number, 3.99 × 10⁻¹⁹ × 6.022 × 10²³ = 2.402 × 10⁵ J per mole. So, convert to kilojoules: 2.402 × 10⁵ J = 240.2 kJ mol⁻¹ — the visual einstein. Hence, one visual photon is worth 3.99 × 10⁻¹⁹ J alone and 240.2 kJ mol⁻¹ by the mole, the exact figures the chapter pins.',
          answer: 'E = 3.99 × 10⁻¹⁹ J per photon; one mole banks 240.2 kJ mol⁻¹',
          figures: [{ caption: 'the 498 nm price walk: 3.99 × 10⁻¹⁹ J per photon, banked to 240.2 kJ mol⁻¹ by the mole.', svg: fphys11U(640, 310, 'The 498 nanometre price walk ledger: a box for the measured wavelength 498 nanometres, a box for the single-photon price 3.99 times 10 to the minus 19 joules, a box for the mole bank 240.2 kilojoules per mole, and a teal verdict calling it the visual einstein', [
            t11u(320, 24, 'the visual photon — priced alone and by the mole', 14, f11U.ink, 'middle', '700'),
            b11u(40, 44, 560, 44, f11U.white, f11U.sep, 6),
            t11u(320, 64, 'the colour: λ = 498 nm — rhodopsin’s peak', 12, f11U.ink, 'middle', '700'),
            t11u(320, 80, 'the green-blue heart of daylight', 11, f11U.tealInk, 'middle'),
            a11u(320, 90, 320, 104, f11U.amber, 2),
            b11u(40, 106, 560, 44, f11U.white, f11U.sep, 6),
            t11u(320, 126, 'one coin: E = hc/λ = 3.99 × 10⁻¹⁹ J', 12, f11U.ink, 'middle', '700'),
            t11u(320, 142, '1.986 × 10⁻²⁵ ÷ 498 × 10⁻⁹ — almost nothing alone', 11, f11U.tealInk, 'middle'),
            a11u(320, 152, 320, 166, f11U.amber, 2),
            b11u(40, 168, 560, 44, f11U.white, f11U.sep, 6),
            t11u(320, 188, 'the crowd: 240.2 kJ mol⁻¹', 12, f11U.ink, 'middle', '700'),
            t11u(320, 204, '3.99 × 10⁻¹⁹ × 6.022 × 10²³ ÷ 1000 — the visual einstein', 11, f11U.tealInk, 'middle'),
            a11u(320, 214, 320, 228, f11U.amber, 2),
            b11u(40, 230, 560, 48, f11U.panel, f11U.teal, 6),
            t11u(320, 250, 'verdict: real money by the mole — enough to snap the pocket’s key', 12, f11U.ink, 'middle', '700'),
            t11u(320, 268, 'the same E = hc/λ law that priced every lamp in this chapter', 11, f11U.tealInk, 'middle'),
          ]) }] },
        { q: 'The retinal snap takes about 200 fs. The fluorescence canon from the Jablonski register is 10⁻⁸ s. By what factor does the snap outrun the glow? Show the division and say what winning that race does for the eye.',
          solution: 'Sol. Dress both clocks in seconds: the snap is 200 fs = 200 × 10⁻¹⁵ = 2 × 10⁻¹³ s, and the glow is 10⁻⁸ s. Now, divide the slow by the fast: 10⁻⁸ ÷ (2 × 10⁻¹³) = 0.5 × 10⁵ = 5 × 10⁴. So, read the factor in plain words: fifty thousand. Hence, the shape change spends the photon’s energy fifty thousand times sooner than any glow could steal it — the snap wins the race, the protein feels it, and the cell gets its signal instead of a useless breath of light.',
          answer: '10⁻⁸ ÷ (2 × 10⁻¹³) = 5 × 10⁴ — the snap outruns the glow by 50,000×, and that victory is the signal' },
        { q: 'Read the cone census: which family peaks nearest 420 nm, which nearest 530 nm, and which nearest 560 nm? Then say which family the rods resemble, given rhodopsin’s 498 nm peak sits between the M and L cone peaks.',
          solution: 'Sol. Match each peak to its owner: 420 nm belongs to the S-cones, 530 nm to the M-cones, and 560 nm to the L-cones. Now, place the rods on the same ruler: rhodopsin peaks at 498 nm, which sits between the M-cone’s 530 and nothing at all below it until the S-cone’s 420 — in fact 498 lies between S and M. So, say what the resemblance is: the rods are tuned near the middle of the daylight band, close kin to the M-family’s green, but they serve dimness while the cones serve colour. Hence, S owns 420, M owns 530, L owns 560, and the rods stand as a fourth tuner at 498 nm.',
          answer: 'S-cones ~420 nm, M-cones ~530 nm, L-cones ~560 nm; rhodopsin’s 498 nm sits between the S and M peaks — a fourth tuner built for dim light' },
      ] },
      { level: 'L5', questions: [
        { q: 'The Hecht–Schlaer–Pirenne threshold says 5 to 14 rods, each absorbing one photon, can report a flash. A dim flash delivers exactly 5 photons spread over 5 rods, and a dimmer one delivers 2 photons over 2 rods. Which flash can the eye honestly report, and why does the answer not violate the one-photon-per-rod law?',
          solution: 'Sol. Apply the threshold honestly: the eye needs between 5 and 14 rods each signaling one absorbed photon. Now, test the first flash: 5 photons over 5 rods is exactly 5 rods signaling — the bottom edge of the threshold, so the eye can report it, though barely. So, test the second: 2 photons over 2 rods gives only 2 signals, below the threshold of 5, so the flash goes unreported. Hence, the five-photon flash is seen and the two-photon flash is not — and no rod ever needs to absorb more than one photon, so the one-photon law stands untouched.',
          answer: 'the 5-photon flash (5 rods, one photon each) is reportable at the threshold’s edge; the 2-photon flash is not — the one-photon-per-rod law is never broken',
          figures: [{ caption: 'the photon-count walk: a row of rods each holding one photon, with the 5-to-14 threshold bracket and the one-thought verdict.', svg: fphys11U(640, 330, 'The photon-count walk diagram: a row of nine rod circles each holding one photon dot, a bracket beneath reading 5 to 14 rods, and a verdict bar reading one thought — the dimmest flash the eye can report', [
            t11u(320, 24, 'how few photons make a thought?', 14, f11U.ink, 'middle', '700'),
            c11u(120, 120, 16, f11U.panel, f11U.amber, 2), d11u(120, 120, f11U.amber, 5),
            c11u(180, 120, 16, f11U.panel, f11U.amber, 2), d11u(180, 120, f11U.amber, 5),
            c11u(240, 120, 16, f11U.panel, f11U.amber, 2), d11u(240, 120, f11U.amber, 5),
            c11u(300, 120, 16, f11U.panel, f11U.amber, 2), d11u(300, 120, f11U.amber, 5),
            c11u(360, 120, 16, f11U.panel, f11U.amber, 2), d11u(360, 120, f11U.amber, 5),
            c11u(420, 120, 16, f11U.panel, f11U.amber, 2), d11u(420, 120, f11U.amber, 5),
            c11u(480, 120, 16, f11U.panel, f11U.amber, 2), d11u(480, 120, f11U.amber, 5),
            c11u(540, 120, 16, f11U.panel, f11U.amber, 2), d11u(540, 120, f11U.amber, 5),
            c11u(600, 120, 16, f11U.panel, f11U.amber, 2), d11u(600, 120, f11U.amber, 5),
            t11u(360, 90, 'each rod drinks exactly one photon — one coin, one door', 11, f11U.tealInk, 'middle', '700'),
            l11u(104, 158, 104, 172, f11U.ink, 1.6), l11u(104, 172, 616, 172, f11U.ink, 1.6), l11u(616, 172, 616, 158, f11U.ink, 1.6),
            t11u(360, 192, 'the threshold: 5 to 14 rods signaling', 12, f11U.ink, 'middle', '700'),
            t11u(360, 212, 'below five whispers the brain reports nothing', 11, f11U.tealInk, 'middle'),
            b11u(40, 232, 560, 48, f11U.panel, f11U.teal, 6),
            t11u(320, 252, 'verdict: one thought from a handful of coins', 12, f11U.ink, 'middle', '700'),
            t11u(320, 270, 'the dimmest flash you can see is a choir, never a solo', 11, f11U.tealInk, 'middle'),
            b11u(40, 288, 560, 30, f11U.panel2, f11U.amber, 6),
            t11u(320, 308, 'Hecht, Schlaer and Pirenne measured this in 1942 — and it still astonishes', 11, f11U.ink, 'middle', '700'),
          ]) }] },
        { q: 'In one fluorescent lifetime of 10⁻⁸ s, how many 200 fs retinal snaps could happen one after another? Show the count and compare it with the chapter’s 50,000× speed ratio.',
          solution: 'Sol. Write the snap in seconds: 200 fs = 2 × 10⁻¹³ s. Now, divide the fluorescent wait by the snap time: 10⁻⁸ ÷ (2 × 10⁻¹³) = 5 × 10⁴ = 50,000 snaps. So, compare with the pinned ratio: the speed contrast of this lesson is exactly 50,000× — the same number seen from the other side. Hence, one fluorescent lifetime holds fifty thousand back-to-back snaps; the eye’s first move could complete fifty thousand times before a single glowing exit could finish once.',
          answer: '10⁻⁸ ÷ (2 × 10⁻¹³) = 50,000 snaps — the same 50,000× ratio counted out as events' },
        { q: 'The 300 nm einstein banks 399.2 kJ mol⁻¹ (lesson 11.1) and the visual 498 nm einstein banks 240.2 kJ mol⁻¹. Compute the ratio 240.2 ÷ 399.2, and explain in one sentence why the eye’s peak sits on the cheaper coin rather than the richer one.',
          solution: 'Sol. Take the ratio of the two banks: 240.2 ÷ 399.2 = 0.60 — the visual einstein is sixty percent of the 300 nm einstein. Now, recall lesson 11.4’s shield: ozone drinks the 200-310 nm band, so almost no 300 nm photons ever reach the ground where eyes live. So, weigh the two facts together: a 300 nm detector would wait for coins that the atmosphere confiscates, while 498 nm coins arrive in abundance whenever the sun is up. Hence, the eye tuned itself to the coin the sky actually delivers — sixty percent of the richer price, but reliably present — which is the honest photochemical answer.',
          answer: '240.2 ÷ 399.2 = 0.60 — the visual einstein is 60% of the 300 nm one, and the eye peaks there because ozone removes nearly all 300 nm photons before they reach the ground' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'Rhodopsin, the rod cell’s light-drinking protein, absorbs most eagerly at',
        options: ['498 nm', '400 nm', '530 nm', '560 nm', '600 nm'],
        answer: 0,
        explain: 'Nathans’ 1990 measurement pins rhodopsin’s λmax at 498 nm, option A — the green-blue heart of daylight. Option B is the violet edge where the curve hugs the floor. Option C is the M-cone’s peak, a different family. Option D is the L-cone’s peak. Option E is deep in the red-orange, where rhodopsin barely drinks at all.' },
      { q: 'A single 498 nm photon carries',
        options: ['240.2 kJ', '498 J', '6.022 × 10²³ J', '3.99 × 10⁻¹⁹ J', '2.49 kJ mol⁻¹'],
        answer: 3,
        explain: 'E = hc/λ at 498 nm gives 3.99 × 10⁻¹⁹ J, option D — the honest single-coin price. Option A is the mole bank 240.2 kJ mol⁻¹ dressed as a single photon’s worth. Option B is the bare wavelength number wearing joules it never earned. Option C is Avogadro’s count, not an energy. Option E is the thermal coin kT from lesson 11.1, a different register entirely.' },
      { q: 'The snap from 11-cis-retinal to all-trans-retinal takes about',
        options: ['10⁻⁸ s', '10⁻⁴ s', '200 femtoseconds', '10⁻¹⁵ s', 'one full second'],
        answer: 2,
        explain: 'The Schoenlein 1991 experiment timed the photoisomerization at about 200 fs, option C — the shape change that starts vision. Option A is the fluorescence canon the snap outruns. Option B sits in the phosphorescence band, the slowest glow of all. Option D is the absorption climb itself, even faster than the snap. Option E is a human timescale — on it, the snap happens ten trillion times over.' },
      { q: 'Why does the retinal snap beat every competing energy exit in the cell?',
        options: ['fluorescence needs two photons to happen', 'retinal is unable to fluoresce at all', 'the 498 nm photon is too weak to excite anything', 'the cell pumps retinal dry of energy first', 'the 200 fs isomerization outruns the 10⁻⁸ s decay by 50,000×'],
        answer: 4,
        explain: 'The honest mechanism is option E: the snap takes 200 fs while the fluorescent exit needs 10⁻⁸ s, a 50,000× victory — the energy is spent on shape before any glow can steal it. Option A invents a two-photon law for a one-photon process. Option B is false: retinal can decay by light, it simply loses the race. Option C contradicts the pinned 3.99 × 10⁻¹⁹ J coin. Option D describes no real mechanism — the pocket waits full, not empty.' },
      { q: 'The dimmest flash a human eye can honestly report is',
        options: ['about one million photons', 'a full einstein of photons', '5 to 14 rods each absorbing one photon', 'only ultraviolet photons', 'nothing at all — the eye needs a steady lamp'],
        answer: 2,
        explain: 'The Hecht–Schlaer–Pirenne threshold of 1942 lands at 5 to 14 rods each signaling one absorbed photon, option C — a choir, never a solo. Option A overstates the count by some five orders of magnitude. Option B welds the mole unit onto a handful of coins. Option D is backwards: the rods work at 498 nm, and UV never reaches the ground anyway. Option E denies the measured threshold outright.' },
    ] },
  ],
}
