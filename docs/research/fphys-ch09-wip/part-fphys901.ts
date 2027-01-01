import type { Lesson } from '../../../src/data/library/types'

// Seat 9.1 · 'Real Gases Again' · helper family A (f9A / g9A / fphys9A / *9a)
// — names disjoint from every sibling seat's family (9.2 owns f9B…/t9b…, 9.3
//   owns f9C…/t9c…, and so on to 9.10), per the chapter contract in
//   docs/research/fphys-ch09-wip/SPEC_CORE.md.
// Import note: the seat brief's '../../../../src' path climbs above the repo
// root (no src/ exists there); the three-level path below is the one every
// sibling part compiles with and resolves to src/data/library/types.

const f9A = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g9A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys9A = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t9a = (x: number, y: number, s: string, size = 13, color = f9A.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g9A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t9ap = (x: number, y: number, s: string, size = 13, color = f9A.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g9A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l9a = (x1: number, y1: number, x2: number, y2: number, color = f9A.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b9a = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c9a = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a9a = (x1: number, y1: number, x2: number, y2: number, color = f9A.ink, w = 1.8, dash = ''): string =>
  l9a(x1, y1, x2, y2, color, w, dash) + c9a(x2, y2, 3.5, color)
export const d9a = (cx: number, cy: number, fill = f9A.orange, r = 4.5): string => c9a(cx, cy, r, fill)

/* Figure 1 geometry — the Z story as curves: axes with pressure running right
 * and Z running up, the ideal line dashed flat at Z = 1, a typical gas curve
 * dipping below it (attractions) and climbing over later (repulsions) with an
 * open circle marking the climb-back crossing, a light-gas curve rising from
 * the start, and a two-row legend low in the empty plot corners. */

/* Figure 2 geometry — the carbon dioxide walk as a ledger: push box (12.745
 * bar), pull-tax box (0.915 bar, subtracted), verdict box (11.83 bar against
 * the ideal 12.47 bar), then a teal strip converting the gap into Z = 0.949. */

/* Figure 3 geometry — the isotherm family in three side-by-side panels: above
 * Tc smooth, just below Tc a short flat stretch, well below Tc a long one;
 * each panel carries its own mini-axes and a one-line note; a teal verdict
 * strip states the plateau-shrink law and the critical point. */

/* Figure 4 geometry — the critical-temperature register as six horizontal
 * bars on one 0–400 K scale with faint grid lines, value pills riding inside
 * the two long bars and beside the four short ones, a dashed 300 K walk
 * marker, and an amber verdict strip on the ceiling law. */

/* Solution figure S1 geometry — the walk ledger: four boxes (push 12.745,
 * pull tax 0.915, vdw 11.83, ideal 12.47) feeding a teal Z = 0.949 verdict. */

/* Solution figure S2 geometry — the critical walk: three boxes (Pc 73.8 bar,
 * Tc 304.0 K, Vc 0.1286 dm³) feeding a teal agrees-with-register verdict. */

export const lessonFphys901: Lesson = {
  id: 'pchem-real-gases-again',
  number: '9.1',
  title: 'Real Gases Again',
  concepts: [
    'the compressibility factor Z = PV/(nRT): the gas’s honesty score — 1 ideal, below 1 attractions, above 1 repulsions',
    'the van der Waals equation (P + an²/V²)(V − nb) = nRT — the pull tax and the size tax on the ideal law',
    'the a/b register: chlorine’s a 6.343 tops the pulls, helium’s 0.0346 bottoms it; ethane’s b 0.06499 owns the most room',
    'the carbon dioxide walk at 300 K and 2.0 L: 12.745 − 0.915 = 11.83 bar against the ideal 12.47 bar, Z = 0.949',
    'the Boyle temperature of CO₂ at about 1,027 K — the far-off day the two fees balance',
    'critical constants from a and b: Pc = a/(27b²) = 73.8 bar, Tc = 8a/(27Rb) = 304.0 K, Vc = 3b = 0.1286 dm³',
    'the liquefaction law: above Tc no pressure alone works — helium 5.3 K lowest, ammonia 405.5 K highest',
  ],
  objectives: [
    'Compute the compressibility factor Z = PV/(nRT) from a measured state and read its three verdicts — 1 ideal, below 1 attractions, above 1 repulsions — as the walk’s Z = 0.949 does.',
    'Write and read the van der Waals equation (P + an²/V²)(V − nb) = nRT, glossing a as the attraction fee in bar L² mol⁻² and b as the size fee in L mol⁻¹.',
    'Run the carbon dioxide walk at 300 K in 2.0 L: 12.745 bar of size-corrected push, 0.915 bar of pull tax, 11.83 bar real against 12.47 bar ideal.',
    'Derive the critical constants from a and b — Pc = a/(27b²), Tc = 8a/(27Rb), Vc = 3b — and check them against the quoted register of 73.9 bar and 304.1 K.',
    'Use the critical-temperature register (He 5.3 K lowest to NH₃ 405.5 K highest) and the Boyle temperature (CO₂ at about 1,027 K) to decide when cold, when squeeze, and when neither alone can liquefy a gas.',
  ],
  prerequisites: ['pchem-abnormal-register'],
  sources: ['ncert-class-11-states-of-matter', 'openstax-chemistry-2e', 'libretexts-vdw-a8'],
  blocks: [
    { kind: 'para', text: 'Pull a cold bottle of soda from the fridge and stand it on the table. Give it a minute. A soft fog climbs the glass, bead by bead, and the kitchen air did it without being asked. The fog is water vapour — the gas form of water — that drifted near the cold surface, lost its heat, and gave up its gas life to become liquid. The bottle is running a small experiment on the air, and the experiment has a rule. Cool a gas far enough and a squeeze can turn it into a liquid. Warm it too much and no squeeze in the world will do the job alone. That rule is the spine of this lesson. The lesson before this one watched real gases drift away from the ideal-gas law and banked a register of the drift. This lesson builds the machine that explains the drift — two corrections, one famous equation, one table of fees — and then pushes the machine to its limit, where liquid and gas stop being two things. Watch the fog again at the end. It will read differently.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-9-1-fog.webp', alt: 'a cold glass bottle lifted from a refrigerator, fine fog beads blooming across its surface in warm kitchen light', caption: 'fog on a cold bottle — the room’s water vapour cooled into surrender, the picture this lesson keeps returning to.' },
    { kind: 'para', text: 'The photograph holds the whole lesson in one frame. Fog beads on cold glass are gas molecules gathering into liquid — the surrender this chapter will price exactly. Before the surrender, though, the gas has to be honest about its own behaviour, and honesty has a number. The last lesson met gases that refuse to behave ideally: pushed gently, they press softer than the ideal law predicts; pushed hard, they press harder than it predicts. Here you meet the number that grades that refusal — the compressibility factor — and the machine that explains it — the van der Waals equation. The machine carries two fees. One fee prices the pull between molecules. The other prices the room the molecules occupy. Feed the machine a gas from the register table, a temperature and a volume, and it hands back the pressure a real bottle actually feels. Then we push the machine past its comfort, to the critical point, where the fog begins.' },
    { kind: 'heading', text: 'The Z Story: One Number, Three Verdicts' },
    { kind: 'para', text: 'Start inside the ideal gas, because the story is about leaving it. An ideal gas — the tidy textbook gas — rests on two generous assumptions. Its molecules are points, with no size worth counting. Its molecules never pull on each other; they only meet to bounce. Under those assumptions one law runs the show: pressure times volume equals moles times the gas constant times temperature. Written as PV = nRT, it earns its keep on every easy day. Most gases at room temperature and low pressure live close to that law, and the last lesson’s register said exactly how close. The trouble starts when you squeeze. A squeezed gas no longer has the luxury of ignoring its neighbours. Its molecules own room that cannot be squeezed out. Its molecules tug on each other as they pass. The ideal law knows none of this, so the drift begins — and this lesson gives the drift a name, a number, and a repair.' },
    { kind: 'para', text: 'Science grades the drift with one number. Take the pressure and volume a gas actually shows. Divide by what the ideal law promises at the same temperature and the same amount of gas. What you hold is the compressibility factor — Z for short — and the name is heavier than the idea. Z is a report card. Z equal to 1 and the gas behaved ideally; the card reads perfect. Z below 1 and the gas pushed softer than the law claimed — something stole push from the wall, and the thief is the pull between molecules. Z above 1 and the gas pushed harder than the law claimed — the molecules ran out of room and shoved back. One number, three verdicts, no ambiguity. Every section ahead is just this card being filled in, once for a walked state and once for a whole family of curves.' },
    { kind: 'para', text: 'Read the verdict like a coach, not a judge. A gas sitting below 1 is not failing; it is telling you its molecules attract. Every gas with a large pull fee — ammonia, water and chlorine in the register ahead — sags below 1 first when squeezed at ordinary temperatures. A gas sitting above 1 is telling you its molecules are crowded; the size side has taken over the story. And the verdict can flip as you squeeze. The same gas can start under the line, dragged there by pull, then climb over it once the packing is tight enough that refusals matter more than tugs. The lightest gases skip the sag altogether. Hydrogen’s pull fee reads 0.2453 against water’s 5.537 in the register — nearly nothing — so hydrogen’s curve climbs from the start. The sign of Z, read at any state, names the force that is winning there.' },
    { kind: 'para', text: 'How would you actually catch a factor in the wild? You would not need exotic gear. Weigh the gas so you know the moles. Read the gauge for the pressure, the thermometer for the temperature, and measure the bottle for the volume. Multiply, divide, and the factor falls out — one honest decimal. The whole apparatus of this lesson exists because that single division keeps refusing to land exactly on 1. The refusal is small — a few percent in a friendly bottle — but it is never nothing, and it always points somewhere. Point the refusal’s arrow at the forces, and you have turned a plain gauge reading into a story about molecules.' },
    { kind: 'para', text: 'Temperature is the quiet third character in the story. Warm a gas and its molecules rush; the tugs get less time to bite, and the sag shallows. Cool the gas and the tugs hold longer, and the sag deepens toward the surrender you saw on the bottle. Somewhere in between sits a temperature where pull and size balance almost perfectly — the Boyle temperature, which this lesson computes for carbon dioxide at about 1,027 K. The figure waiting under the table below draws the whole story as curves: the ideal line flat at Z = 1, a typical gas dipping under it and climbing over it, and a light gas rising from the start. Hold that picture. The next two sections build the machine that draws it, and the walk after that makes the machine sweat.' },
    { kind: 'heading', text: 'The Pull and the Size: Two Fees on the Ideal Law' },
    { kind: 'para', text: 'The repair begins with a confession: the ideal law forgot two things, and both can be priced. Picture a crowded bus. Every passenger owns a seat, and no squeezing removes the seats — the room the people themselves take up is simply gone to them. That is the size debt. And passengers who are friends lean toward each other as the bus brakes, softening every collision with the walls. That is the pull debt. A real gas is that bus. Its molecules own room — the size fee. Its molecules tug — the pull fee. The van der Waals equation, named for the physicist who first wrote it down, is nothing more than the ideal law with both debts priced and paid. Keep the bus in mind and every symbol in the equation will introduce itself politely.' },
    { kind: 'para', text: 'Here is the machine, quoted whole: (P + an²/V²)(V − nb) = nRT. Do not let the brackets frighten you; each one is a debt being settled. The second bracket carves the size fee out of the volume. n moles of molecules each occupy b litres of room, so the free room the gas can actually be squeezed into is V − nb, not V. The term added to P is the pull repair. Attractions drag incoming molecules back from the wall, so the wall records less push than the motion alone delivers; the term a n²/V² adds that stolen push back. The constant a prices the pull, and its units are bar L² mol⁻². The constant b prices the size, and its units are L mol⁻¹. Both constants come from experiment. Both sit in the register table below, ten gases long.' },
    { kind: 'para', text: 'Why the square in a n²/V²? Because pull is a two-molecule event. A molecule near the wall is tugged by the crowd behind it, and the strength of that tug grows with how many pullers sit nearby — one factor of n over V. The number of tugged molecules at the wall grows the same way — a second factor of n over V. Pullers times pulled gives the square, and the fee a converts the pair count into bar. Squeeze the gas and n over V rises, so the pull term climbs fast. That is exactly why real gases sag hardest in the squeezed middle of their range, and why the sag fades again at extreme packing, where refusals take over. The size fee needs no square. Room is room — nb litres of it — whatever the crowd.' },
    { kind: 'para', text: 'One mole makes the machine easy to read. Set n equal to 1 and the equation shrinks to (P + a/V²)(V − b) = RT — one pull fee spread over the square of the volume, one size fee carved from the volume. The register ahead lists a and b for ten gases, and the spread is wild. Chlorine’s a reads 6.343 bar L² mol⁻². Helium’s reads 0.0346 — nearly two hundred times smaller. Ethane’s b reads 0.06499 L mol⁻¹, the largest room in the table, while helium again tucks in smallest at 0.0238. Big, heavy, electron-rich molecules pull hard. Small, aloof ones barely pull at all. The fees are the gas’s personality, and the walk next puts one personality — carbon dioxide’s — through its paces.' },
    { kind: 'para', text: 'The register lets you play a game worth playing: match the fee to the personality. Compare ammonia with methane. Their size fees sit close — 0.03713 against 0.04301 — so their molecules claim similar room. But their pull fees do not match at all: 4.225 against 2.300, nearly double for ammonia. Same room, twice the grip. That gap is not decoration; it is why ammonia sags harder below 1 than methane does at the same squeeze. Read the table that way — pull against room, gas against gas — and every row stops being arithmetic and starts being character. The fees are the register’s whole language, and you now speak it.' },
    { kind: 'para', text: 'Notice what the machine does not claim, because honest tools know their edges. It does not say molecules are hard marbles with sharp walls; b is a bookkeeping room, a barrier size, not a billiard ball. It does not say the pull has one special cause; a bundles every tug — the faint universal drift and the strong grips alike — into one number. And it does not promise perfection at every extreme; a two-fee repair bends where a full theory would not. But at the temperatures and pressures where bottles live, the machine is startlingly good. Good enough, as the critical section will show, to predict where liquid and gas merge using nothing but a and b. That is the boldest trick a two-fee model can do, and the walk is the doorway to it.' },
    { kind: 'heading', text: 'The Table Walk: One Mole of Carbon Dioxide at 300 K' },
    { kind: 'para', text: 'Time to run the machine with the parking brake off. The state is ordinary and deliberate: one mole of carbon dioxide held at 300 K — a warm room — inside a 2.0 L bottle, with R = 0.08314 bar L mol⁻¹ K⁻¹ as the gas constant in bar-and-litre clothes. Carbon dioxide’s fees come straight from the register below: a = 3.658 bar L² mol⁻² and b = 0.04286 L mol⁻¹. Ask the ideal law first, because it is cheap. It counts the full 2.0 litres, ignores every tug, and reports P = RT/V, which works out to 12.47 bar. That is the promise. Now ask the machine what the bottle actually feels, and keep the two answers apart in your head — the gap between them is the whole lesson.' },
    { kind: 'para', text: 'The machine works in two moves, and the walk keeps them separate. Move one: correct the push. The molecules own 0.04286 litres per mole, so the free room inside the bottle shrinks, and RT spread over that shrunken room reads 12.745 bar. Notice the direction — carving out room makes the push bigger, because the same thermal shove now acts on less space. Move two: pay the pull. The attraction fee spread over the square of 2.0 litres reads a/V² = 3.658/4.0 = 0.915 bar, and this move points down, because the tug steals push from the wall. The verdict is the difference: 12.745 minus 0.915, which is 11.83 bar. Two moves, two fees, one honest pressure.' },
    { kind: 'para', text: 'Stand the two answers side by side, because the gap is the story. The ideal law promised 12.47 bar. The machine delivers 11.83 bar. The real gas pushes about 0.64 bar softer than the tidy prediction — roughly five percent softer. The reason is not mysterious. At 2.0 litres the carbon dioxide molecules sit close enough that their mutual tugs matter, and every tug eases the wall. The ideal law had no tugs to report, so it overshot. The machine priced both fees and landed close to what a real gauge would read. Softer push, one cause: pull. And the amount — 0.915 bar of it — is the pull fee doing exactly what its units promised it would do.' },
    { kind: 'para', text: 'Now collect the report card. The compressibility factor for this state is Z = PV/(nRT) — 11.83 times 2.0 on top, 0.08314 times 300 underneath — and it divides out to 0.949. Below 1: the verdict you can now predict before reading it. Attractions dominate this state. The temperature explains why the pull got its chance. Carbon dioxide’s Boyle temperature sits at a/(Rb), about 1,027 K — far above the walk’s 300 K. Below its Boyle temperature a gas sags first, because the tugs hold long enough to bite; our walk sits deep in sag country. Had the day been warmer than 1,027 K, the size side would have led instead and the factor would have climbed. The register below prices all ten gases. The walk just rode one row of it.' },
    { kind: 'heading', text: 'The Critical Register: Where Two States Merge' },
    { kind: 'para', text: 'Cool the walk’s bottle and watch the verdict move. Each temperature draws its own pressure-volume curve — an isotherm, the word’s Greek root meaning equal heat. Warm isotherms run smooth: squeeze and the pressure climbs, gently at first, then sharply, with no flat stretch anywhere. Cold isotherms grow a flat stretch — a plateau — where the pressure refuses to rise no matter how the volume shrinks. On that plateau the bottle holds two things at once: liquid pooling at the bottom and gas pressing above it. Squeezing does not raise the pressure there; it converts gas into liquid. The plateau is the fog on the cold bottle, drawn as a line. Everything this lesson has priced — pull, room, the sag below 1 — gathers at that plateau.' },
    { kind: 'para', text: 'Now warm the cold isotherms and the plateau does something remarkable: it shortens, from both ends at once. There is one temperature — the critical temperature, Tc — at which the plateau shrinks to a single point and then is gone. Above Tc the smooth curve returns and never comes back: above the critical temperature, no pressure alone can liquefy the gas. The pressure at that vanishing point is the critical pressure, Pc. The volume there is the critical volume, Vc. Three constants, one point on one curve, and every practical question about liquefying a gas hangs on them. This is the register the fog obeys, and the register the liquefaction section will climb.' },
    { kind: 'para', text: 'The van der Waals machine does something bold here: it predicts all three constants from the two fees. Turn the algebra crank and three formulas fall out. Pc = a/(27b²). Tc = 8a/(27Rb). Vc = 3b — the critical volume is just three size fees per mole, a pleasing little fact. Run carbon dioxide’s fees through the crank. Pc = 3.658 divided by 27 times b squared, which comes to 73.8 bar. Tc = 8a/(27Rb), which comes to 304.0 K. Vc = 3 × 0.04286 = 0.1286 dm³. Now check against the measured register: carbon dioxide’s quoted critical point reads 304.1 K and 73.9 bar. The machine, fed nothing but two fees, lands within a whisker of both. A two-fee repair just found the exact spot where liquid and gas stop being two things.' },
    { kind: 'para', text: 'Pause on what that agreement means, because it is the quiet triumph of the lesson. The register’s quoted values were measured on real apparatus — cold baths, pressure gauges, careful hands. The machine’s values came from two numbers read off a table. One agreement is luck. Two agreements — temperature and pressure both landing within a whisker — is structure. The tug that softens a wall reading at 300 K is the same tug that gathers molecules into liquid near the merge point; price it once, and the machine hands you both stories. That is why a and b are worth memorising: they fold a whole gas’s behaviour into two decimals.' },
    { kind: 'para', text: 'The register of critical temperatures across gases is a ladder, and the fourth figure below maps it as bars. Helium sits at the bottom: Tc = 5.3 K, the lowest in the register — five degrees above absolute zero, and no warm squeeze will ever liquefy it. Hydrogen climbs to 33.2 K. Nitrogen reaches 126.0 K and oxygen 154.3 K. Carbon dioxide stretches to 304.1 K, just above a warm room. Ammonia tops the six at 405.5 K — comfortably above any summer afternoon. Each ceiling is a liquefaction boundary. The ladder explains at a glance which gases need cryogenic cold and which surrender to a pump, and the last section walks it bar by bar.' },
    { kind: 'heading', text: 'Liquefaction: Cold First, Then Squeeze' },
    { kind: 'para', text: 'Everything now folds into one recipe, and it is the fog’s recipe: cold first, then squeeze. Below the critical temperature, pressure alone can push a gas into liquid — the plateau does the converting. Above the critical temperature, no pressure alone works: the molecules are too stirred, the tugs too brief, and the would-be liquid will not hold together. So the craft of liquefying a gas is the craft of getting under its ceiling first. Ammonia’s ceiling at 405.5 K sits above room temperature, so a squeeze on a warm day suffices — one reason ammonia moves through refrigeration machinery so willingly. Carbon dioxide’s ceiling at 304.1 K barely clears 300 K, so a warm-day squeeze still works — with almost no warmth to spare.' },
    { kind: 'para', text: 'The cold side of the ladder is harsher. Oxygen’s ceiling at 154.3 K and nitrogen’s at 126.0 K sit far below any winter day, so air must be chilled deep before pressure can squeeze it into liquid — which is exactly how the laboratory’s liquid nitrogen is made. Hydrogen at 33.2 K and helium at 5.3 K live at the bottom of the register. Their liquefaction is cryogenic engineering of the most demanding kind, and helium’s is the hardest of all — the lowest ceiling in the table. Above each ceiling, no compressor on earth helps. Below it, the squeeze is almost easy. The bars on the register map are not decoration; they are the boundaries of the possible.' },
    { kind: 'para', text: 'Why does warmth guard the ceiling? Think kinetic. Liquefaction needs molecules to linger near each other long enough for the pull to gather them into a collective hold. Heat feeds them speed, and speed shortens every visit. Above Tc the visits are too brief for any pressure-gathered crowd to congeal, so the squeeze alone loses its power. The two fees between them set where that boundary falls — which is why the machine could compute Tc from a and b alone. High-fee gases grip and surrender easily. Low-fee gases shrug and stay gaseous. The personality reading of the register and the liquefaction ladder are the same table read twice, once for force and once for temperature.' },
    { kind: 'para', text: 'Where should your practice go next? Two directions pay. First, run the walk yourself until the two moves — carve the room, pay the pull — feel like breathing; the exercises below hand you the same state with the numbers loose. Second, read the ceiling ladder until the order is yours: helium, hydrogen, nitrogen, oxygen, carbon dioxide, ammonia, from 5.3 K up to 405.5 K. The quiz will ask for verdicts — which force wins, which fee is biggest, which gas refuses every warm squeeze. If the fog on the bottle now feels like the bottom row of a priced table, this lesson has done its job.' },
    { kind: 'para', text: 'Look back at the fog with the lesson’s eyes. The water vapour in the kitchen air met a surface far cooler than the air itself; the vapour sat far below its own critical ceiling, deep in squeeze-able country, and the cold glass did the rest — gather, touch, surrender, bead. The lesson banked a number that grades gas honesty — Z, with its three verdicts. It banked a machine with two fees — the van der Waals equation. It walked one state — 11.83 bar against a promised 12.47, factor 0.949. It computed a crossing — the Boyle temperature near 1,027 K. And it mapped a ceiling register — from helium’s 5.3 K to ammonia’s 405.5 K. The lessons ahead on surfaces and liquids lean on these fees again, because the tug priced here is the same tug that builds everything wet and sticky in the chapters to come.' },
    { kind: 'callout', tone: 'definition', title: 'The compressibility factor, defined', text: 'The COMPRESSIBILITY FACTOR Z of a gas is the ratio of its measured pressure-volume product to the ideal-law prediction at the same temperature and amount: $Z = PV/(nRT)$. Z = 1 marks ideal behaviour. Z below 1 says intermolecular attractions dominate the state. Z above 1 says repulsions — molecules refusing to share room — dominate. In five-year-old words: Z is the gas’s honesty score. A perfect 1 means the gas behaved exactly like the tidy pretend gas in the textbook. Below 1 means the molecules leaned on each other as they passed, so pull made the gas softer to squeeze than promised. Above 1 means the molecules were packed too tight and shoved back harder than promised. The walk’s carbon dioxide scores 0.949 — a little soft, a little gripped, entirely honest about it.' },
    { kind: 'callout', tone: 'definition', title: 'The van der Waals equation, defined', text: 'The VAN DER WAALS EQUATION — (P + an²/V²)(V − nb) = nRT — is the ideal-gas law corrected for two real-gas debts. The constant a, the ATTRACTION FEE with units bar L² mol⁻², prices how hard the gas’s own molecules pull on one another; the added term a n²/V² reconstructs the push the pull steals from the walls. The constant b, the SIZE FEE with units L mol⁻¹, prices the room one mole of molecules occupies itself; V − nb is the free room left to squeeze. In five-year-old words: the ideal law forgot that bus passengers own seats and that friends lean on each other. The equation buys back both mistakes — nb seats carved out of the room, and a n²/V² of lean added back onto the push. Two fees, one equation, ten gases priced in the register below.' },
    { kind: 'callout', tone: 'definition', title: 'The critical constants, defined', text: 'The CRITICAL TEMPERATURE Tc of a gas is the highest temperature at which pressure alone can liquefy it; above Tc, no pressure, however large, suffices. The CRITICAL PRESSURE Pc is the pressure that just liquefies the gas at Tc, and the CRITICAL VOLUME Vc is the molar volume at that merged point. The van der Waals machine delivers all three from its fees: Pc = a/(27b²), Tc = 8a/(27Rb), Vc = 3b. In five-year-old words: Tc is the hottest day on which squeezing still works. On a hotter day the molecules are too jumpy to be gathered into a liquid, whatever the pump does. Below it, the pump wins. Each gas carries its own ceiling — helium’s is 5.3 K, ammonia’s is 405.5 K — and every liquefaction trick in industry lives under one of these ceilings.' },
    { kind: 'terms', items: [
      { term: 'compressibility factor (Z)', def: 'the honesty score Z = PV/(nRT): measured push against the ideal promise; 1 ideal, below 1 attractions, above 1 repulsions. The walk scored 0.949 — attractions in charge.' },
      { term: 'van der Waals equation', def: 'the ideal law wearing two corrections — (P + an²/V²)(V − nb) = nRT — with a pricing the pull and b pricing the room the molecules occupy.' },
      { term: 'attraction fee (a)', def: 'the pull price in bar L² mol⁻²; chlorine tops the register at 6.343 and helium bottoms it at 0.0346 — nearly two hundred times weaker a tug.' },
      { term: 'size fee (b)', def: 'the room price in L mol⁻¹; ethane owns the most at 0.06499 and helium the least at 0.0238, so ethane’s gas loses free room soonest.' },
      { term: 'Boyle temperature', def: 'the temperature a/(Rb) at which pull and size balance and the gas behaves nearly ideally across a wide pressure range; carbon dioxide’s reads about 1,027 K.' },
      { term: 'critical temperature (Tc)', def: 'the ceiling above which no pressure alone liquefies a gas; the machine gives Tc = 8a/(27Rb) — ammonia 405.5 K at the top, helium 5.3 K at the bottom.' },
      { term: 'critical pressure (Pc)', def: 'the squeeze that just liquefies the gas at Tc; the machine gives Pc = a/(27b²) — carbon dioxide’s comes to 73.8 bar against a quoted 73.9.' },
    ] },
    { kind: 'table', caption: 'the van der Waals register — attraction fee a and size fee b for ten gases (a in bar L² mol⁻², b in L mol⁻¹; LibreTexts A8)', head: ['gas', 'a (bar L² mol⁻²)', 'b (L mol⁻¹)', 'what the row whispers'], rows: [
      ['H₂', '0.2453', '0.02651', 'a light gas — almost no pull, so its Z climbs from the start'],
      ['He', '0.0346', '0.0238', 'the smallest fees of all — the nearest thing to ideal'],
      ['N₂', '1.370', '0.0387', 'a middle pull and a middle room — the everyday workhorse'],
      ['O₂', '1.382', '0.03186', 'a shade more pull than nitrogen, a shade less room'],
      ['CO₂', '3.658', '0.04286', 'our walk gas — a strong pull tax at 300 K'],
      ['CH₄', '2.300', '0.04301', 'a middling-strong pull with a roomy squeeze'],
      ['NH₃', '4.225', '0.03713', 'a big pull from a compact molecule — grippy'],
      ['C₂H₆', '5.570', '0.06499', 'the biggest size fee in the register — takes room'],
      ['Cl₂', '6.343', '0.05422', 'the biggest pull fee in the register — tugs hardest'],
      ['H₂O', '5.537', '0.03049', 'a huge pull from a small footprint — the fog maker'],
    ] },
    { kind: 'para', text: 'The first figure below the table draws the Z story you have just read, and it deserves a slow look before the ledger walk. The flat dashed line is the ideal promise: Z = 1, at every pressure. The deep curve is a typical gas at ordinary temperature — it dips below the line while attractions lead, bottoms out, then climbs above it once the molecules are packed tight enough for refusals to matter. The small circle marks the climb-back crossing. The shallow curve is a light gas with a tiny pull fee, hydrogen-like: it skips the dip and climbs from the start, because its size side owns the story early. Every curve meets the ideal line somewhere; the crossing is the Boyle-temperature idea made visible.' },
    { kind: 'figure', caption: 'the Z story as curves: the ideal line flat at Z = 1, a typical gas dipping below it (attractions) and climbing back over later (repulsions), and a light gas rising from the start.', svg: fphys9A(680, 400, 'The Z story: pressure on the horizontal, compressibility factor on the vertical; a dashed ideal line at Z equals 1, a typical gas curve dipping below the line and climbing back above it, a light gas curve rising from the start, and a two-row legend', [
      t9a(340, 26, 'the Z story — how the compression factor drifts off 1', 15, f9A.ink, 'middle', '700'),
      t9a(58, 54, 'Z', 13, f9A.ink, 'middle', '700'),
      l9a(70, 58, 70, 334, f9A.ink, 1.8),
      l9a(70, 334, 628, 334, f9A.ink, 1.8),
      l9a(70, 196, 620, 196, f9A.teal, 1.5, '7 5'),
      t9a(66, 200, 'Z = 1', 11.5, f9A.tealInk, 'end', '700'),
      t9a(66, 214, 'ideal line', 11, f9A.tealInk, 'end'),
      t9a(66, 290, '0.9', 11, f9A.ink, 'end'),
      t9a(66, 112, '1.1', 11, f9A.ink, 'end'),
      `<path d="M 90 196 C 150 226, 210 262, 280 260 C 370 258, 480 176, 606 112" stroke="${f9A.teal}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      `<path d="M 90 194 C 200 178, 380 148, 606 92" stroke="${f9A.amber}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      c9a(455, 196, 4.5, 'none', f9A.tealInk, 1.5),
      t9a(430, 175, 'above the line — repulsions win late', 11.5, f9A.amber, 'middle'),
      t9a(300, 296, 'below the line — attractions win first', 11.5, f9A.tealInk, 'middle'),
      l9a(96, 318, 140, 318, f9A.teal, 2.5),
      t9a(148, 322, 'a typical gas: dip, then climb', 11, f9A.ink, 'start'),
      l9a(430, 318, 474, 318, f9A.amber, 2.5),
      t9a(482, 322, 'a light gas climbs at once', 11, f9A.ink, 'start'),
      t9a(96, 352, 'low P', 11, f9A.ink, 'start'),
      t9a(600, 352, 'high P', 11, f9A.ink, 'end'),
      t9a(340, 374, 'pressure →', 12, f9A.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'The second figure is the walk’s ledger, drawn like money. The top bar collects the size-corrected push: RT spread over the carved-down room reads 12.745 bar. The middle bar pays the pull tax: a/V² at 2.0 litres is 0.915 bar, pointing down. The bottom bar banks the difference — 11.83 bar — beside the ideal promise of 12.47 bar, and the verdict strip converts the gap into the factor: Z = 0.949, below 1, attractions in charge. Read it top to bottom and you have read the whole van der Waals correction in one picture: carve the room, pay the pull, bank the honest pressure.' },
    { kind: 'figure', caption: 'the carbon dioxide walk as a ledger: 12.745 bar of size-corrected push, minus the 0.915 bar pull tax, lands on 11.83 bar against the ideal 12.47 bar — Z reads 0.949.', svg: fphys9A(680, 430, 'The carbon dioxide walk ledger: a box for the size-corrected push of 12.745 bar, a box for the pull tax of 0.915 bar subtracted, a box for the van der Waals pressure 11.83 bar against the ideal 12.47 bar, and a teal verdict strip with Z equals 0.949', [
      t9a(340, 26, 'the carbon dioxide walk — every bar of pressure accounted for', 15, f9A.ink, 'middle', '700'),
      b9a(40, 50, 600, 66, f9A.white, f9A.sep, 8),
      t9a(340, 74, 'push with the free volume: RT/(V − b) = 12.745 bar', 13.5, f9A.ink, 'middle', '700'),
      t9a(340, 98, 'the b carve-out shrinks the room, so the same push reads higher', 12, f9A.tealInk, 'middle'),
      a9a(340, 120, 340, 136, f9A.ink, 2),
      b9a(40, 140, 600, 66, f9A.white, f9A.sep, 8),
      t9a(340, 164, 'pay the pull tax: a/V² = 0.915 bar, subtracted', 13.5, f9A.ink, 'middle', '700'),
      t9a(340, 188, 'attractions drag each incoming molecule back, easing the wall hits', 12, f9A.tealInk, 'middle'),
      a9a(340, 210, 340, 226, f9A.ink, 2),
      b9a(40, 230, 600, 66, f9A.panel, f9A.amber, 8),
      t9a(340, 254, 'van der Waals pressure: 12.745 − 0.915 = 11.83 bar', 13.5, f9A.ink, 'middle', '700'),
      t9a(340, 278, 'the ideal law alone would have claimed 12.47 bar — the real gas pushes softer', 12, f9A.tealInk, 'middle'),
      a9a(340, 300, 340, 316, f9A.ink, 2),
      b9a(40, 320, 600, 66, f9A.panel, f9A.teal, 8),
      t9a(340, 344, 'compressibility factor: Z = PV/RT = 0.949 — below 1', 13.5, f9A.ink, 'middle', '700'),
      t9a(340, 368, 'attractions dominate this state — the pull tax is winning at 300 K', 12, f9A.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The third figure walks the isotherm family toward the critical point in three panels. The warm panel is smooth from end to end — squeeze all you like, the gas stays gas. The middle panel, just below the ceiling, grows a short flat stretch where liquid and gas share the bottle. The cold panel grows a long one: squeeze there and the pressure holds nearly still while gas converts to liquid. Warm the family and each plateau shortens; at Tc the last one collapses to a point — the critical point — and above it the panels go smooth forever. The verdict strip carries the law that the liquefaction section climbs: above Tc, no pressure alone liquefies the gas.' },
    { kind: 'figure', caption: 'the isotherm family: smooth above Tc, short plateaus just below it, long plateaus well below — the critical point is where the last plateau dies.', svg: fphys9A(680, 400, 'Three panels of pressure-volume isotherms: a smooth curve above the critical temperature, a curve with a short flat plateau just below it, and a curve with a long flat plateau well below it, with a verdict strip about the critical point', [
      t9a(340, 24, 'the isotherm family — pressure against volume as temperature climbs', 15, f9A.ink, 'middle', '700'),
      b9a(40, 44, 190, 250, f9A.white, f9A.sep, 8),
      t9a(135, 66, 'above Tc', 13, f9A.tealInk, 'middle', '700'),
      t9a(135, 84, 'smooth — always a gas', 11, f9A.ink, 'middle'),
      l9a(70, 100, 70, 258, f9A.ink, 1.5),
      l9a(70, 258, 205, 258, f9A.ink, 1.5),
      `<path d="M 80 112 C 105 150, 140 195, 196 240" stroke="${f9A.teal}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      t9a(146, 148, 'no flat stretch', 11, f9A.tealInk, 'start'),
      t9a(135, 278, 'the curve never levels', 11, f9A.ink, 'middle'),
      b9a(245, 44, 190, 250, f9A.white, f9A.sep, 8),
      t9a(340, 66, 'just below Tc', 13, f9A.amber, 'middle', '700'),
      t9a(340, 84, 'the plateau is short', 11, f9A.ink, 'middle'),
      l9a(275, 100, 275, 258, f9A.ink, 1.5),
      l9a(275, 258, 410, 258, f9A.ink, 1.5),
      `<path d="M 285 112 C 300 148, 315 182, 332 200 L 372 202 C 388 212, 400 224, 408 234" stroke="${f9A.amber}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      d9a(372, 202, f9A.amber, 5),
      t9a(340, 278, 'flat stretch = liquid + gas', 11, f9A.ink, 'middle'),
      b9a(450, 44, 190, 250, f9A.white, f9A.sep, 8),
      t9a(545, 66, 'well below Tc', 13, f9A.orange, 'middle', '700'),
      t9a(545, 84, 'the plateau runs long', 11, f9A.ink, 'middle'),
      l9a(480, 100, 480, 258, f9A.ink, 1.5),
      l9a(480, 258, 615, 258, f9A.ink, 1.5),
      `<path d="M 490 114 C 505 165, 520 215, 535 240 L 600 242 C 608 248, 612 254, 614 258" stroke="${f9A.orange}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      t9a(545, 278, 'a long, level squeeze', 11, f9A.ink, 'middle'),
      b9a(40, 312, 600, 58, f9A.panel, f9A.teal, 8),
      t9a(340, 334, 'climb the temperature and each plateau shrinks to a point — the critical point', 12.5, f9A.ink, 'middle', '700'),
      t9a(340, 356, 'above Tc, no pressure alone liquefies the gas — cold first, then squeeze', 12, f9A.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The fourth figure lines the ceilings up as bars on one temperature scale, with the walk’s 300 K marked on it. Helium’s bar is a sliver at 5.3 K. Hydrogen’s reaches 33.2 K. Nitrogen and oxygen stack at 126.0 and 154.3 K. Carbon dioxide stretches to 304.1 K, just past the walk’s marker, and ammonia runs furthest, to 405.5 K. Every bar is a boundary between squeeze-able and squeeze-proof. Gases whose bars end left of the marker — all four cryogenic ones — must be chilled before any pump can touch them. Gases whose bars cross it — carbon dioxide and ammonia — can be liquefied on a warm afternoon by squeeze alone.' },
    { kind: 'figure', caption: 'the critical-temperature register as bars: helium 5.3 K lowest, ammonia 405.5 K highest, carbon dioxide 304.1 K just past the walk’s 300 K marker.', svg: fphys9A(680, 430, 'The critical temperature register as horizontal bars for helium 5.3 K, hydrogen 33.2 K, nitrogen 126.0 K, oxygen 154.3 K, carbon dioxide 304.1 K and ammonia 405.5 K, on a 0 to 400 kelvin scale with a dashed marker at 300 K and a verdict strip on the ceiling law', [
      t9a(340, 26, 'the critical-temperature register — how hot is too hot to squeeze', 15, f9A.ink, 'middle', '700'),
      l9a(243, 58, 243, 300, f9A.faint, 1), l9a(366, 58, 366, 300, f9A.faint, 1), l9a(489, 58, 489, 300, f9A.faint, 1), l9a(612, 58, 612, 300, f9A.faint, 1),
      l9a(120, 58, 120, 300, f9A.ink, 1.8),
      t9a(489, 50, '300 K — our walk', 11, f9A.tealInk, 'middle'),
      l9a(489, 58, 489, 300, f9A.teal, 1.5, '6 4'),
      b9a(120, 65, 6.5, 18, f9A.teal, f9A.teal, 4), t9a(112, 78, 'He', 13, f9A.ink, 'end', '700'), t9a(134.5, 78, '5.3 K', 12, f9A.ink, 'start', '700'),
      b9a(120, 103, 40.8, 18, f9A.teal, f9A.teal, 4), t9a(112, 116, 'H₂', 13, f9A.ink, 'end', '700'), t9a(168.8, 116, '33.2 K', 12, f9A.ink, 'start', '700'),
      b9a(120, 141, 155, 18, f9A.mid, f9A.mid, 4), t9a(112, 154, 'N₂', 13, f9A.ink, 'end', '700'), t9a(283, 154, '126.0 K', 12, f9A.ink, 'start', '700'),
      b9a(120, 179, 189.8, 18, f9A.mid, f9A.mid, 4), t9a(112, 192, 'O₂', 13, f9A.ink, 'end', '700'), t9a(317.8, 192, '154.3 K', 12, f9A.ink, 'start', '700'),
      b9a(120, 217, 374, 18, f9A.amber, f9A.amber, 4), t9a(112, 230, 'CO₂', 13, f9A.ink, 'end', '700'), t9ap(486, 230, '304.1 K', 12, f9A.white, 'end', '700'),
      b9a(120, 255, 498.8, 18, f9A.red, f9A.red, 4), t9a(112, 268, 'NH₃', 13, f9A.ink, 'end', '700'), t9ap(610, 268, '405.5 K', 12, f9A.white, 'end', '700'),
      t9a(120, 322, '0 K', 11, f9A.ink, 'middle'), t9a(243, 322, '100 K', 11, f9A.ink, 'middle'), t9a(366, 322, '200 K', 11, f9A.ink, 'middle'), t9a(489, 322, '300 K', 11, f9A.ink, 'middle'), t9a(612, 322, '400 K', 11, f9A.ink, 'middle'),
      b9a(40, 346, 600, 60, f9A.panel, f9A.amber, 8),
      t9a(340, 370, 'every bar is a ceiling — cross its Tc and no pressure alone liquefies the gas', 12.5, f9A.ink, 'middle', '700'),
      t9a(340, 392, 'helium sits lowest at 5.3 K; ammonia highest at 405.5 K — warm-day squeezable', 12, f9A.tealInk, 'middle'),
    ]) },
    { kind: 'exercises', title: 'Work the register', sets: [
      { level: 'L2', questions: [
        { q: 'You are handed the walk one more time, with the numbers loose. One mole of CO₂ sits at 300 K in a 2.0 L bottle; the register prices its fees at a = 3.658 bar L² mol⁻² and b = 0.04286 L mol⁻¹, and R = 0.08314 bar L mol⁻¹ K⁻¹. Compute the van der Waals pressure and the ideal pressure, and say which one the bottle actually feels.',
          solution: 'Sol. Set the stage: the ideal law counts the full 2.0 litres and ignores every tug, so it claims P = RT/V, which is 0.08314 × 300 spread over 2.0 — 12.47 bar. Now, let the machine correct the push: the molecules own their b room, so the free volume shrinks to 2.0 − 0.04286, and RT over that carved-down room reads 12.745 bar — bigger, because the same shove acts on less space. So, pay the pull: a/V² = 3.658/4.0 = 0.915 bar, and this move points down, because the tugs steal push from the wall. So, take the difference: 12.745 − 0.915 = 11.83 bar, the pressure the bottle actually feels. Hence, the van der Waals pressure is 11.83 bar against the ideal 12.47 bar — the real gas pushes about 0.64 bar softer, and the pull tax is the reason.',
          answer: '11.83 bar by van der Waals against 12.47 bar ideal — the real gas pushes softer',
          figures: [{ caption: 'the carbon dioxide walk ledger: 12.745 bar push, 0.915 bar pull tax, 11.83 bar real pressure against 12.47 bar ideal — Z lands at 0.949.', svg: fphys9A(640, 310, 'Walk ledger: size-corrected push 12.745 bar, pull tax 0.915 bar subtracted, van der Waals pressure 11.83 bar, ideal comparison 12.47 bar, and a teal verdict strip reading Z equals 0.949 with attractions dominating', [
            t9a(320, 24, 'the walk ledger — from the free-volume push to Z below 1', 14.5, f9A.ink, 'middle', '700'),
            b9a(40, 44, 560, 44, f9A.white, f9A.sep, 6),
            t9a(320, 64, 'size-corrected push: RT/(V − b) = 12.745 bar', 12.5, f9A.ink, 'middle', '700'),
            t9a(320, 80, 'b carves the molecule-occupied room out of 2.0 L', 11, f9A.tealInk, 'middle'),
            b9a(40, 96, 560, 44, f9A.white, f9A.sep, 6),
            t9a(320, 116, 'pay the pull tax: a/V² = 0.915 bar — subtract', 12.5, f9A.ink, 'middle', '700'),
            t9a(320, 132, 'the attractions ease the push by 0.915 bar', 11, f9A.tealInk, 'middle'),
            b9a(40, 148, 560, 44, f9A.white, f9A.sep, 6),
            t9a(320, 168, 'van der Waals pressure: 12.745 − 0.915 = 11.83 bar', 12.5, f9A.ink, 'middle', '700'),
            t9a(320, 184, 'the honest pressure of this state', 11, f9A.tealInk, 'middle'),
            b9a(40, 200, 560, 44, f9A.white, f9A.sep, 6),
            t9a(320, 220, 'ideal-law comparison: RT/V = 12.47 bar', 12.5, f9A.ink, 'middle', '700'),
            t9a(320, 236, 'the real gas pushes 0.64 bar softer than the promise', 11, f9A.tealInk, 'middle'),
            b9a(40, 252, 560, 44, f9A.panel, f9A.teal, 6),
            t9a(320, 272, 'Z = PV/RT = 0.949 — below 1, so attractions dominate', 12.5, f9A.ink, 'middle', '700'),
            t9a(320, 288, 'the compression factor reads the winner', 11, f9A.tealInk, 'middle'),
          ]) }] },
        { q: 'Open the register table and read it like a price list. Which gas pays the biggest attraction fee, which pays the smallest, and which owns the most room per mole? Name each winner with its number, then say what each fate does to the gas’s Z at modest pressure.',
          solution: 'Sol. Scan the a column first: chlorine tops the register at a = 6.343 bar L² mol⁻², and helium sits at the bottom with a = 0.0346 bar L² mol⁻² — nearly no pull at all. Now, scan the b column: ethane owns the most room at b = 0.06499 L mol⁻¹, while helium again tucks in smallest at b = 0.0238 L mol⁻¹. So, connect the fees to the factor: below 1 the attractions govern, and a big a drags that sag earlier and deeper at modest pressure. So, chlorine’s huge fee pulls its Z under 1 quickly, while helium’s fee is so tiny that its size side wins instead and its Z climbs above 1 from the start. Hence, the biggest pull is chlorine at 6.343, the smallest is helium at 0.0346, the roomiest is ethane at 0.06499 — and the fees, not the thermometer alone, decide where each gas’s factor drifts.',
          answer: 'biggest a: Cl₂ (6.343 bar L² mol⁻²); smallest a: He (0.0346); largest b: C₂H₆ (0.06499 L mol⁻¹)' },
        { q: 'The walk’s bottle reads 11.83 bar at 2.0 L and 300 K for one mole. Turn that reading into the compressibility factor yourself, and say which force family runs the state.',
          solution: 'Sol. Lay the factor out: Z = PV/(nRT), with P = 11.83 bar, V = 2.0 L, n = 1 mol, R = 0.08314 bar L mol⁻¹ K⁻¹ and T = 300 K. Now, multiply the top: 11.83 × 2.0 = 23.66. So, divide by the ideal product: 0.08314 × 300 = 24.942, and 23.66 against 24.942 divides out to about 0.949. So, read the verdict: the factor sits below 1, and the law of the factor says Z below 1 means attractions dominate. Hence, Z = 0.949 — the pull family runs the state, exactly as the walk’s softer pressure promised.',
          answer: 'Z ≈ 0.949 — attractions dominate the state' },
      ] },
      { level: 'L4', questions: [
        { q: 'Trust the machine with the constants. From a = 3.658 bar L² mol⁻² and b = 0.04286 L mol⁻¹ for CO₂, with R = 0.08314 bar L mol⁻¹ K⁻¹, compute the critical pressure, the critical temperature and the critical volume — then set them beside the quoted register.',
          solution: 'Sol. Write the three exits of the van der Waals machine: Pc = a/(27b²), Tc = 8a/(27Rb) and Vc = 3b. Now, price the pressure: b² works out near 0.001837, times 27 nears 0.0496, and 3.658 over 0.0496 lands at 73.8 bar. So, price the temperature: 27 × R × b comes to about 0.0962, eight times a is 29.264, and the division lands at 304.0 K. So, price the volume: 3 × 0.04286 = 0.1286 dm³ — three size fees per mole, exactly as the formula promises. Hence, the machine predicts Pc = 73.8 bar, Tc = 304.0 K and Vc = 0.1286 dm³, sitting beside the quoted register of 73.9 bar and 304.1 K — the two agree, and the two-fee repair earns its keep.',
          answer: 'Pc 73.8 bar, Tc 304.0 K, Vc 0.1286 dm³ — versus the quoted 73.9 bar and 304.1 K',
          figures: [{ caption: 'the critical-constant walk: Pc 73.8 bar, Tc 304.0 K and Vc 0.1286 dm³ from a and b, matching the quoted register of 73.9 bar and 304.1 K.', svg: fphys9A(640, 310, 'Critical constant walk: box for Pc a over 27 b squared equals 73.8 bar, box for Tc 8a over 27 Rb equals 304.0 K, box for Vc 3b equals 0.1286 cubic decimetres, and a teal verdict strip showing prediction and register agree', [
            t9a(320, 24, 'the critical walk — a and b priced into Pc, Tc and Vc', 14.5, f9A.ink, 'middle', '700'),
            b9a(40, 44, 560, 44, f9A.white, f9A.sep, 6),
            t9a(320, 64, 'critical pressure: Pc = a/(27b²) = 73.8 bar', 12.5, f9A.ink, 'middle', '700'),
            t9a(320, 80, 'straight out of the machine’s fees', 11, f9A.tealInk, 'middle'),
            b9a(40, 96, 560, 44, f9A.white, f9A.sep, 6),
            t9a(320, 116, 'critical temperature: Tc = 8a/(27Rb) = 304.0 K', 12.5, f9A.ink, 'middle', '700'),
            t9a(320, 132, 'the machine predicts the quoted 304.1 K register', 11, f9A.tealInk, 'middle'),
            b9a(40, 148, 560, 44, f9A.white, f9A.sep, 6),
            t9a(320, 168, 'critical volume: Vc = 3b = 0.1286 dm³', 12.5, f9A.ink, 'middle', '700'),
            t9a(320, 184, 'three size fees per mole at the merge point', 11, f9A.tealInk, 'middle'),
            b9a(40, 200, 560, 44, f9A.panel, f9A.amber, 6),
            t9a(320, 220, 'register check: 73.9 bar and 304.1 K quoted', 12.5, f9A.ink, 'middle', '700'),
            t9a(320, 236, 'prediction against measurement — whisker-close', 11, f9A.tealInk, 'middle'),
            b9a(40, 252, 560, 44, f9A.panel, f9A.teal, 6),
            t9a(320, 272, '304.0 K and 73.8 bar predicted — 304.1 K and 73.9 bar quoted', 12.5, f9A.ink, 'middle', '700'),
            t9a(320, 288, 'the two-fee machine earns its keep', 11, f9A.tealInk, 'middle'),
          ]) }] },
        { q: 'The walk sat at 300 K, but the register whispers about a special temperature. Compute CO₂’s Boyle temperature from a and b, explain what the gas promises to do there, and say why 300 K sits on the attraction side instead.',
          solution: 'Sol. Name the special point first: the Boyle temperature reads a/(Rb) — the temperature at which a real gas behaves almost ideally across a wide stretch of pressures, the pull fee and the size fee holding each other in balance. Now, run the division: R × b = 0.08314 × 0.04286 comes to about 0.003563, and 3.658 over 0.003563 lands near 1,027 K. So, set the walk against it: 300 K sits far below 1,027 K, and below its Boyle temperature a gas sags first, because the tugs hold long enough to bite. So, the walk’s factor landing at 0.949 — under 1 — is exactly what 300 K promised. Hence, CO₂’s Boyle temperature is about 1,027 K; the walk’s 300 K lies deep below it, so attractions govern and the factor sags.',
          answer: 'Boyle temperature = a/(Rb) ≈ 1,027 K; 300 K lies far below it, so attractions win and Z = 0.949 < 1' },
        { q: 'A warm afternoon sits at 300 K. Walk the critical-temperature register and sort the six gases — He, H₂, N₂, O₂, CO₂ and NH₃ — into two piles: those a squeeze alone can liquefy that afternoon, and those no warm squeeze can touch. Give the reason in one line for each.',
          solution: 'Sol. Carry the law first: above Tc, no pressure alone liquefies a gas; below Tc, a squeeze works. Now, test each bar against 300 K: ammonia’s ceiling reads 405.5 K — above the afternoon, so a squeeze can do it. CO₂ reads 304.1 K — barely above 300 K, so a squeeze still works, with almost no warmth to spare. So, test the cold side: O₂ at 154.3 K and N₂ at 126.0 K fail, because the afternoon sits far above their ceilings. H₂ at 33.2 K fails worse, and He at 5.3 K fails worst of all — the lowest ceiling in the register and the most squeeze-proof gas on the list. Hence, at 300 K a squeeze alone liquefies ammonia and, just barely, carbon dioxide; oxygen, nitrogen, hydrogen and helium must be cooled under their ceilings before any pump helps.',
          answer: 'liquefiable by squeeze at 300 K: NH₃ (405.5 K) and CO₂ (304.1 K); not liquefiable: O₂ 154.3, N₂ 126.0, H₂ 33.2, He 5.3 K' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The van der Waals equation, written for n moles, reads —',
        options: ['(P + an²/V²)(V − nb) = nRT — pull added to the push, size carved from the room', '(P − an²/V²)(V + nb) = nRT — both signs flipped', '(P + an²/V²)(V + nb) = nRT — size added instead of carved', '(P − an²/V²)(V − nb) = nRT — pull subtracted instead of added', 'PV = nRT with a and b multiplying the whole law from outside'],
        answer: 0,
        explain: 'The machine adds the pull term to P (attractions steal push, so the repair adds it back) and subtracts nb from V (molecules occupy room), so option A is the pinned form. Option B flips both corrections and would praise crowding. Option C adds room back, letting molecules vanish. Option D subtracts the pull, pretending attractions stiffen walls. Option E welds a and b outside the law, which no correction does.' },
      { q: 'In our walk — 1 mol of CO₂ at 300 K in 2.0 L — the van der Waals pressure reads',
        options: ['12.47 bar, the ideal push', '11.83 bar, the pull tax paid', '12.745 bar, the size-corrected push alone', '0.915 bar, the pull tax alone', '13.66 bar, with the pull added on'],
        answer: 1,
        explain: 'The walk runs 12.745 (size-corrected push) minus 0.915 (pull tax) = 11.83 bar, so option B is right. Option A quotes the ideal law’s promise of 12.47 bar. Option C stops halfway, before the pull is paid. Option D is only the tax, not the pressure. Option E adds the tax instead of subtracting it — the sign of the correction is the whole point.' },
      { q: 'Which register pair belongs to carbon dioxide, our walk gas?',
        options: ['a 0.2453, b 0.02651', 'a 1.370, b 0.0387', 'a 4.225, b 0.03713', 'a 2.300, b 0.04301', 'a 3.658, b 0.04286'],
        answer: 4,
        explain: 'CO₂’s fees are a = 3.658 bar L² mol⁻² and b = 0.04286 L mol⁻¹, option E. Option A is hydrogen’s pair — the lightest pull. Option B is nitrogen’s. Option C is ammonia’s, the grippy one. Option D is methane’s. The walk used exactly 3.658 and 0.04286 to land 12.745 − 0.915 = 11.83 bar.' },
      { q: 'Which gas carries the lowest critical temperature in the register?',
        options: ['ammonia, at 405.5 K', 'carbon dioxide, at 304.1 K', 'oxygen, at 154.3 K', 'nitrogen, at 126.0 K', 'helium, at 5.3 K'],
        answer: 4,
        explain: 'Helium’s ceiling is 5.3 K — the lowest in the register and the hardest gas to liquefy, option E. Option A is the highest ceiling, not the lowest. Options B, C and D climb the middle of the ladder in descending order; each sits above helium, so none can be the floor. Above every one of these ceilings, no pressure alone liquefies the gas.' },
      { q: 'Our walk’s compressibility factor reads Z = 0.949. The state is governed by',
        options: ['repulsions, which would push Z above 1', 'ideal behaviour, which is Z = 1 exactly', 'attractions — Z below 1 means the pull dominates', 'the size fee alone, which sets the sign of Z', 'nothing — Z carries no force information'],
        answer: 2,
        explain: 'Z below 1 is the attractions verdict: the pull stole push from the wall, so option C is right. Option A describes Z above 1, the crowded regime. Option B is the perfect card, not 0.949. Option D is wrong because b alone never drags Z under 1 — carving room pushes the factor up, not down. Option E denies the very reading Z exists for.' },
    ] },
  ],
}
